import { spawn, spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { ROOT, fingerprint, sha256 } from './qa-agent/fingerprint.mjs';
import { SELECTOR, installBridge, call, waitFrame, seek, geometry } from './qa-agent/studio.mjs';
import { ensureStudio } from './qa-agent/studio-lifecycle.mjs';
import { buildCoverageMatrix, evaluateCoverageGate } from './qa-agent/coverage-gate.mjs';

function parseArgs(argv) {
  const opts = {
    video: null,
    composition: null,
    browser: 'dual',
    dualBrowser: true,
    chromiumOnly: false,
    scenes: null,
    frames: null,
    skipBrowser: false,
    skipAudio: false,
    reuseEvidence: false,
    force: false,
    timeoutMs: 240000,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--video' && argv[i + 1]) opts.video = Number(argv[++i]);
    else if (arg.startsWith('--video=')) opts.video = Number(arg.split('=')[1]);
    else if (arg === '--composition' && argv[i + 1]) opts.composition = argv[++i];
    else if (arg === '--browser' && argv[i + 1]) {
      opts.browser = argv[++i];
      opts.dualBrowser = opts.browser === 'dual';
    }
    else if (arg === '--dual-browser') opts.dualBrowser = true;
    else if (arg === '--chromium-only') { opts.dualBrowser = false; opts.chromiumOnly = true; opts.browser = 'chromium'; }
    else if (arg === '--scenes' && argv[i + 1]) opts.scenes = new Set(argv[++i].split(',').map((s) => s.trim()).filter(Boolean));
    else if (arg === '--frames' && argv[i + 1]) opts.frames = argv[++i].split(',').map((n) => Number(n.trim())).filter(Number.isFinite);
    else if (arg === '--skip-browser') opts.skipBrowser = true;
    else if (arg === '--skip-audio') opts.skipAudio = true;
    else if (arg === '--reuse-evidence') opts.reuseEvidence = true;
    else if (arg === '--force') opts.force = true;
    else if (arg === '--timeout-ms' && argv[i + 1]) opts.timeoutMs = Math.min(300000, Number(argv[++i]) || 240000);
    else if (/^\d+$/.test(arg) && opts.video === null) opts.video = Number(arg);
  }
  return opts;
}

async function exists(p) {
  try {
    await stat(p);
    return true;
  } catch {
    return false;
  }
}

async function verifyEpisodeSourceMap(page, videoNum) {
  const response = await page.request.get('http://localhost:3000/bundle.js.map');
  if (response.status() !== 200) {
    return { status: 'FAIL', reason: `HTTP ${response.status()} for bundle.js.map` };
  }
  const bytes = await response.body();
  const map = JSON.parse(bytes);
  const stale = [];
  let checkedCount = 0;
  for (let i = 0; i < map.sources.length; i++) {
    const source = map.sources[i];
    if (!source.startsWith('./src/')) continue;
    const relative = source.slice(2);
    const resolved = path.resolve(ROOT, relative);
    if (!resolved.startsWith(ROOT + path.sep)) continue;
    try {
      const localRaw = await readFile(resolved, 'utf8');
      const local = localRaw.replaceAll('\r\n', '\n');
      const served = map.sourcesContent[i].replaceAll('\r\n', '\n');
      checkedCount++;
      if (served !== local && !served.startsWith(local)) {
        stale.push(relative);
      }
    } catch {
      stale.push(relative);
    }
  }
  return {
    status: stale.length ? 'FAIL' : 'PASS',
    checkedFiles: checkedCount,
    sourceMapSha256: sha256(bytes).slice(0, 16),
    manifestMarker: `src/data/video${videoNum}Manifest.ts`,
    staleFiles: stale,
  };
}

function selectRepresentativeFrames(manifest, opts) {
  if (opts.frames && opts.frames.length) {
    return opts.frames.map((frame) => {
      const clip = manifest.clips.find((c) => frame >= c.startFrame && frame < c.endFrame);
      return { frame, clipId: clip?.id || 'EndScreen', reason: 'explicit' };
    });
  }
  const selected = [];
  const seen = new Set();
  const add = (frame, clipId, reason) => {
    const f = Math.max(0, Math.min(manifest.totalFrames - 1, frame));
    if (seen.has(f)) return;
    seen.add(f);
    selected.push({ frame: f, clipId, reason });
  };

  const clips = opts.scenes
    ? manifest.clips.filter((c) => opts.scenes.has(c.id))
    : manifest.clips;

  for (const clip of clips) {
    const mid = clip.startFrame + Math.floor(clip.durationFrames * 0.55);
    add(mid, clip.id, 'scene-representative');
  }
  if (!opts.scenes) {
    // Capture Opening Hook Protocol checkpoints (00:00.000..00:15.000) + EndScreen midpoint
    for (const sec of [0, 0.5, 1, 2, 3, 5, 10, 15]) {
      const f = Math.round(sec * (manifest.fps || 30));
      const clipAtF = manifest.clips.find((c) => f >= c.startFrame && f < c.endFrame);
      if (clipAtF) add(f, clipAtF.id, 'opening-hook');
    }
    add(manifest.narrationEndFrame + Math.floor((manifest.endScreenFrames || 270) / 2), 'EndScreen', 'endscreen');
  }
  return selected.sort((a, b) => a.frame - b.frame);
}

function evaluateFrameGeometry(measured, frameInfo, fps) {
  const issues = [];
  const warnings = [];
  if (frameInfo.frame === 0 && (!measured.objects?.length && !measured.texts?.length)) {
    issues.push({
      type: 'empty_opening_frame',
      clipId: frameInfo.clipId,
      frame: 0,
      timestampSec: 0,
      detail: 'Frame 0 has no visible objects or headline (violates Opening Hook Zero Dead Air)',
    });
  }
  if (measured.missingImages?.length) {
    issues.push({
      type: 'missing_image',
      clipId: frameInfo.clipId,
      frame: frameInfo.frame,
      timestampSec: +(frameInfo.frame / fps).toFixed(2),
      detail: `${measured.missingImages.length} broken image(s)`,
    });
  }
  if (measured.overlaps?.length) {
    issues.push({
      type: 'text_overlap',
      clipId: frameInfo.clipId,
      frame: frameInfo.frame,
      timestampSec: +(frameInfo.frame / fps).toFixed(2),
      detail: measured.overlaps.slice(0, 3).map(([a, b]) => `${a} <> ${b}`),
    });
  }
  if (measured.connectorIssues?.length) {
    issues.push({
      type: 'connector_geometry',
      clipId: frameInfo.clipId,
      frame: frameInfo.frame,
      timestampSec: +(frameInfo.frame / fps).toFixed(2),
      detail: measured.connectorIssues.slice(0, 3),
    });
  }
  if (measured.objectOverlaps?.length) {
    issues.push({
      type: 'object_overlap',
      clipId: frameInfo.clipId,
      frame: frameInfo.frame,
      timestampSec: +(frameInfo.frame / fps).toFixed(2),
      detail: measured.objectOverlaps.slice(0, 3).map(([a, b]) => `${a} <> ${b}`),
    });
  }
  if (measured.objectContentOverflows?.length) {
    issues.push({
      type: 'object_content_overflow',
      clipId: frameInfo.clipId,
      frame: frameInfo.frame,
      timestampSec: +(frameInfo.frame / fps).toFixed(2),
      detail: measured.objectContentOverflows.slice(0, 3).map((o) => o.id),
    });
  }
  if (measured.svgBadgeOverflows?.length) {
    issues.push({
      type: 'svg_badge_text_overflow',
      clipId: frameInfo.clipId,
      frame: frameInfo.frame,
      timestampSec: +(frameInfo.frame / fps).toFixed(2),
      detail: measured.svgBadgeOverflows.slice(0, 3),
    });
  }
  if (measured.badgeOverlaps?.length) {
    issues.push({
      type: 'badge_overlap',
      clipId: frameInfo.clipId,
      frame: frameInfo.frame,
      timestampSec: +(frameInfo.frame / fps).toFixed(2),
      detail: measured.badgeOverlaps.slice(0, 3),
    });
  }
  if (measured.panelOverlaps?.length) {
    issues.push({
      type: 'panel_overlap',
      clipId: frameInfo.clipId,
      frame: frameInfo.frame,
      timestampSec: +(frameInfo.frame / fps).toFixed(2),
      detail: measured.panelOverlaps.slice(0, 3),
    });
  }
  for (const t of measured.texts || []) {
    if (t.overflows?.length) {
      issues.push({
        type: 'text_overflow_clip',
        clipId: frameInfo.clipId,
        frame: frameInfo.frame,
        timestampSec: +(frameInfo.frame / fps).toFixed(2),
        text: t.text.slice(0, 40),
      });
    }
    const px360 = +(t.fontSize * (360 / 1920)).toFixed(2);
    const px390 = +(t.fontSize * (390 / 1920)).toFixed(2);
    if (t.fontSize < 22) {
      issues.push({
        type: 'mobile_readability_fail',
        clipId: frameInfo.clipId,
        frame: frameInfo.frame,
        timestampSec: +(frameInfo.frame / fps).toFixed(2),
        text: t.text.slice(0, 40),
        fontSize: t.fontSize,
        effective360px: px360,
        effective390px: px390,
      });
    } else if (t.fontSize < 24) {
      warnings.push({
        type: 'mobile_readability_warning',
        clipId: frameInfo.clipId,
        frame: frameInfo.frame,
        text: t.text.slice(0, 40),
        fontSize: t.fontSize,
        effective360px: px360,
      });
    }
    const r = t.rect;
    if (r.x < 94 || r.x + r.width > 1826 || r.y < 52 || r.y + r.height > 1028) {
      warnings.push({
        type: 'safe_zone_margin',
        clipId: frameInfo.clipId,
        frame: frameInfo.frame,
        text: t.text.slice(0, 40),
        rect: { x: Math.round(r.x), y: Math.round(r.y), r: Math.round(r.x + r.width), b: Math.round(r.y + r.height) },
      });
    }
    if (r.x + r.width > 1632 && r.y + r.height > 918) {
      warnings.push({
        type: 'youtube_duration_corner_risk',
        clipId: frameInfo.clipId,
        frame: frameInfo.frame,
        text: t.text.slice(0, 40),
      });
    }
  }
  return { issues, warnings };
}

async function buildContactSheets(page, outDir, capturedFrames, fps) {
  const sheetPaths = [];
  const perSheet = 16;
  for (let i = 0; i < capturedFrames.length; i += perSheet) {
    const chunk = capturedFrames.slice(i, i + perSheet);
    const sheetIdx = Math.floor(i / perSheet) + 1;
    const sheetName = capturedFrames.length <= perSheet ? 'contact-sheet.png' : `contact-sheet-${sheetIdx}.png`;
    const htmlPath = path.join(outDir, `contact-sheet-${sheetIdx}.html`);
    const tiles = chunk
      .map(
        (f) => `
      <div class="tile ${f.hasIssue ? 'fail' : ''}">
        <div class="meta">${f.clipId} | f${f.frame} (${(f.frame / fps).toFixed(1)}s)${f.hasIssue ? ' [FAIL]' : ''}</div>
        <img src="frames/${f.filename}" />
      </div>`
      )
      .join('');
    const html = `<!doctype html><html><head><style>
      body{margin:0;padding:12px;background:#0f172a;color:#e2e8f0;font:14px/1.3 "Segoe UI",Arial,sans-serif}
      .grid{display:grid;grid-template-columns:repeat(4,460px);gap:10px}
      .tile{background:#1e293b;border:1px solid #334155;border-radius:6px;padding:6px}
      .tile.fail{border:2px solid #ef4444;background:#2a161b}
      .meta{margin-bottom:4px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
      img{width:448px;height:252px;object-fit:cover;display:block;border-radius:4px}
    </style></head><body><div class="grid">${tiles}</div></body></html>`;
    await writeFile(htmlPath, html, 'utf8');
    const sheetPage = await page.context().newPage();
    try {
      await sheetPage.setViewportSize({ width: 1900, height: 1200 });
      await sheetPage.goto(pathToFileURL(htmlPath).href);
      const outPath = path.join(outDir, sheetName);
      await sheetPage.screenshot({ path: outPath, fullPage: true });
      sheetPaths.push(path.relative(ROOT, outPath).replaceAll('\\', '/'));
    } finally {
      await sheetPage.close();
    }
  }
  return sheetPaths;
}

function resolveChromeExecutable() {
  if (process.platform !== 'win32') return null;
  const candidates = [
    path.join(process.env['PROGRAMFILES'] || 'C:\\Program Files', 'Google\\Chrome\\Application\\chrome.exe'),
    path.join(process.env['PROGRAMFILES(X86)'] || 'C:\\Program Files (x86)', 'Google\\Chrome\\Application\\chrome.exe'),
    path.join(process.env['LOCALAPPDATA'] || '', 'Google\\Chrome\\Application\\chrome.exe'),
  ];
  return candidates.find((p) => {
    try {
      return existsSync(p);
    } catch {
      return false;
    }
  }) || null;
}

async function runChromeHeadedPass(manifest, compositionId, videoNum, revision, outDir, selectedFrames, deadline) {
  const runtimeErrors = [];
  const executablePath = resolveChromeExecutable();
  let browser;
  try {
    browser = await chromium.launch({
      ...(executablePath ? { executablePath } : { channel: 'chrome' }),
      headless: false,
      timeout: 30000,
    });
  } catch (err) {
    return {
      phase: 'B_CHROME_HEADED',
      browser: 'chrome',
      mode: 'headed',
      status: 'BLOCKED',
      executablePath: null,
      error: `Google Chrome Headed failed to launch: ${err.message}`,
    };
  }
  const context = await browser.newContext({ viewport: { width: 1600, height: 1100 }, deviceScaleFactor: 1 });
  await installBridge(context);
  const page = await context.newPage();
  page.on('pageerror', (e) => runtimeErrors.push({ type: 'pageerror', message: e.message }));
  page.on('console', (m) => {
    if (m.type() === 'error') runtimeErrors.push({ type: 'console', message: m.text() });
  });

  try {
    await page.goto(`http://localhost:3000/${compositionId}`, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForFunction(() => Boolean(window.__qaTools?.seek_to_frame), { timeout: 20000 });
    await page.evaluate(() => document.fonts.ready);
    await call(page, 'mute');

    const sourceMap = await verifyEpisodeSourceMap(page, videoNum);
    const transitionsDir = path.join(outDir, 'transitions');
    await mkdir(transitionsDir, { recursive: true });

    const transitionWindows = [];
    const transitionShots = [];
    const seenChapters = new Set();

    for (const fInfo of selectedFrames) {
      if (Date.now() > deadline - 5000) break;
      const clipObj = manifest.clips.find((c) => c.id === fInfo.clipId);
      const chKey = clipObj?.chapter || fInfo.clipId;
      if (seenChapters.has(chKey)) continue;
      seenChapters.add(chKey);

      const cueSec = clipObj?.cues?.[0]?.atSec ?? (clipObj ? clipObj.audioDurationSec * 0.45 : 0);
      const anchorF = clipObj
        ? Math.min(clipObj.endFrame - 14, clipObj.startFrame + Math.round((clipObj.leadInSec + cueSec) * manifest.fps))
        : fInfo.frame;
      const seqFrames = [
        Math.max(0, anchorF - 4),
        anchorF + 4,
        Math.min(manifest.totalFrames - 1, anchorF + 12),
      ];

      const seqFiles = [];
      for (const sf of seqFrames) {
        await seek(page, sf);
        const fname = `tr-${fInfo.clipId}-f${String(sf).padStart(5, '0')}.png`;
        const fpath = path.join(transitionsDir, fname);
        await page.locator(SELECTOR).screenshot({ path: fpath });
        seqFiles.push({ frame: sf, clipId: fInfo.clipId, filename: fname, hasIssue: false });
        transitionShots.push({ frame: sf, clipId: `${fInfo.clipId} (tr)`, filename: path.join('..', 'transitions', fname).replaceAll('\\', '/'), hasIssue: false });
      }

      // Live playback in visible Google Chrome Headed window
      await seek(page, seqFrames[0]);
      await call(page, 'play');
      await page.waitForTimeout(450);
      await call(page, 'pause');
      const afterState = await call(page, 'get_playback_state');

      transitionWindows.push({
        clipId: fInfo.clipId,
        chapter: chKey,
        frames: seqFrames,
        playbackAdvancedTo: afterState.currentFrame,
        status: afterState.currentFrame > seqFrames[0] ? 'PASS' : 'FAIL',
      });
    }

    // Build compact transition contact sheet
    let transitionSheets = [];
    if (transitionShots.length > 0) {
      const sheetPage = await context.newPage();
      try {
        await sheetPage.setViewportSize({ width: 1440, height: 960 });
        const cards = [];
        for (const shot of transitionShots.slice(0, 21)) {
          const absPath = path.join(outDir, 'frames', shot.filename);
          const dataUri = `data:image/png;base64,${(await readFile(absPath)).toString('base64')}`;
          cards.push(`<div class="card"><div class="lbl">${shot.clipId} | f${shot.frame}</div><img src="${dataUri}"/></div>`);
        }
        await sheetPage.setContent(`<!doctype html><html><body style="margin:0;background:#0d1322;padding:10px;font-family:Segoe UI,sans-serif;display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${cards.map((c) => c.replace('<div class="card">', '<div style="background:#172036;border:1px solid #304263;border-radius:6px;padding:6px">').replace('<div class="lbl">', '<div style="color:#c4f5ff;font-size:12px;font-weight:700;margin-bottom:4px">').replace('<img ', '<img style="width:100%;display:block;border-radius:4px" ')).join('')}</body></html>`, { waitUntil: 'load' });
        const sheetPath = path.join(outDir, 'transition-sheet-1.png');
        await sheetPage.screenshot({ path: sheetPath, fullPage: true });
        transitionSheets.push(path.relative(ROOT, sheetPath).replaceAll('\\', '/'));
      } finally {
        await sheetPage.close();
      }
    }

    return {
      phase: 'B_CHROME_HEADED',
      browser: 'chrome',
      mode: 'headed',
      executablePath,
      version: browser.version(),
      composition: compositionId,
      revision,
      sourceMap,
      runtimeErrors,
      inspectedScenes: transitionWindows.map((w) => w.clipId),
      transitionWindows,
      transitionSheets,
      status: runtimeErrors.length === 0 && sourceMap.status === 'PASS' && transitionWindows.length > 0 ? 'PASS' : 'FAIL',
    };
  } finally {
    await browser.close();
  }
}

async function runBrowserPass(browserKind, manifest, compositionId, videoNum, outDir, framesDir, selectedFrames, deadline) {
  const headed = browserKind === 'chrome';
  const chromePath = headed ? resolveChromeExecutable() : null;
  const runtimeErrors = [];
  const browser = await chromium.launch({
    ...(headed ? (chromePath ? { executablePath: chromePath } : { channel: 'chrome' }) : {}),
    headless: !headed,
    timeout: 30000,
  });
  const context = await browser.newContext({ viewport: { width: 1600, height: 1100 }, deviceScaleFactor: 1 });
  await installBridge(context);
  const page = await context.newPage();
  page.on('pageerror', (e) => runtimeErrors.push({ type: 'pageerror', message: e.message }));
  page.on('console', (m) => {
    if (m.type() === 'error') runtimeErrors.push({ type: 'console', message: m.text() });
  });
  page.on('response', (r) => {
    if (r.status() >= 400) runtimeErrors.push({ type: 'http', url: r.url(), status: r.status() });
  });
  page.on('requestfailed', (r) => {
    if (r.failure()?.errorText !== 'net::ERR_ABORTED') {
      runtimeErrors.push({ type: 'requestfailed', url: r.url(), message: r.failure()?.errorText });
    }
  });

  try {
    await page.goto(`http://localhost:3000/${compositionId}`, { waitUntil: 'networkidle', timeout: 45000 });
    await page.waitForFunction(() => Boolean(window.__qaTools?.seek_to_frame), { timeout: 20000 });
    await page.evaluate(() => document.fonts.ready);

    const state = await call(page, 'get_playback_state');
    const currentError = await call(page, 'get_current_error');
    if (currentError) {
      runtimeErrors.push({ type: 'studio_error', message: String(currentError) });
    }

    const sourceMap = await verifyEpisodeSourceMap(page, videoNum);

    // Check rendered fonts via CDP on a text-bearing node
    const cdp = await context.newCDPSession(page);
    await cdp.send('DOM.enable');
    await cdp.send('CSS.enable');
    const docNode = await cdp.send('DOM.getDocument');
    const fontNode = await cdp.send('DOM.querySelector', {
      nodeId: docNode.root.nodeId,
      selector: `${SELECTOR} [style*="font-family"], ${SELECTOR} [style*="background-clip"]`,
    });
    const platformFonts = fontNode.nodeId
      ? (await cdp.send('CSS.getPlatformFontsForNode', { nodeId: fontNode.nodeId })).fonts.map((f) => f.familyName)
      : [];

    // Check asset HTTP 200
    const serverStatic = (await page.evaluate(() => window.remotion_staticBase || '/public')).replace(/\/$/, '');
    const assetUrls = [...new Set([...manifest.clips.map((c) => c.src), ...Object.values(manifest.sfx || {})])];
    const missingHttpAssets = [];
    for (const rel of assetUrls) {
      const url = new URL(`${serverStatic}/${rel}`, 'http://localhost:3000').href;
      const res = await page.request.head(url);
      if (res.status() !== 200) missingHttpAssets.push({ asset: rel, status: res.status() });
    }

    await call(page, 'mute');
    const capturedFrames = [];
    const geometryFailures = [];
    const geometryWarnings = [];
    let budgetExhausted = false;

    for (const f of selectedFrames) {
      if (Date.now() > deadline) {
        budgetExhausted = true;
        break;
      }
      await seek(page, f.frame);
      const measured = await geometry(page);
      const { issues, warnings } = evaluateFrameGeometry(measured, f, manifest.fps);
      const filename = `frame-${String(f.frame).padStart(5, '0')}.png`;
      const shotPath = path.join(framesDir, filename);
      await page.locator(SELECTOR).screenshot({ path: shotPath });
      if (issues.length) {
        for (const iss of issues) {
          geometryFailures.push({
            ...iss,
            screenshot: path.relative(ROOT, shotPath).replaceAll('\\', '/'),
          });
        }
      }
      geometryWarnings.push(...warnings);
      capturedFrames.push({
        ...f,
        filename,
        hasIssue: issues.length > 0,
      });
    }

    // Targeted live playback checks around meaningful state transitions (1 window per chapter in scope)
    const motionChecks = [];
    const seenChapters = new Set();
    for (const fInfo of selectedFrames) {
      if (Date.now() > deadline - 8000) break;
      const clipObj = manifest.clips.find((c) => c.id === fInfo.clipId);
      const chKey = clipObj?.chapter || fInfo.clipId;
      if (seenChapters.has(chKey)) continue;
      seenChapters.add(chKey);
      const startF = clipObj
        ? clipObj.startFrame + Math.floor(clipObj.durationFrames * 0.45)
        : fInfo.frame;
      await seek(page, startF);
      await call(page, 'play');
      await page.waitForTimeout(550);
      await call(page, 'pause');
      const afterState = await call(page, 'get_playback_state');
      motionChecks.push({
        clipId: fInfo.clipId,
        chapter: chKey,
        startFrame: startF,
        endFrame: afterState.currentFrame,
        status: afterState.currentFrame > startF ? 'PASS' : 'FAIL',
      });
    }
    const motionCheck = motionChecks[0] || { status: 'NOT_CHECKED' };

    const contactSheets = await buildContactSheets(page, outDir, capturedFrames, manifest.fps);
    const openingFrames = capturedFrames.filter((f) => f.reason === 'opening-hook');
    let openingHookSheet = null;
    if (openingFrames.length > 0) {
      const ohHtml = path.join(outDir, 'opening-hook-sheet.html');
      const tiles = openingFrames
        .map(
          (f) => `<div class="tile ${f.hasIssue ? 'fail' : ''}"><div class="meta">${f.clipId} | f${f.frame} (${(f.frame / manifest.fps).toFixed(2)}s)${f.hasIssue ? ' [FAIL]' : ''}</div><img src="frames/${f.filename}" /></div>`
        )
        .join('');
      await writeFile(
        ohHtml,
        `<!doctype html><html><head><style>body{margin:0;padding:12px;background:#0f172a;color:#e2e8f0;font:14px/1.3 "Segoe UI",Arial,sans-serif}.grid{display:grid;grid-template-columns:repeat(4,460px);gap:10px}.tile{background:#1e293b;border:1px solid #334155;border-radius:6px;padding:6px}.tile.fail{border:2px solid #ef4444;background:#2a161b}.meta{margin-bottom:4px;font-weight:600}img{width:448px;height:252px;object-fit:cover;display:block;border-radius:4px}</style></head><body><div class="grid">${tiles}</div></body></html>`,
        'utf8'
      );
      const ohPage = await page.context().newPage();
      try {
        await ohPage.setViewportSize({ width: 1900, height: 680 });
        await ohPage.goto(pathToFileURL(ohHtml).href);
        const ohPath = path.join(outDir, 'opening-hook-sheet.png');
        await ohPage.screenshot({ path: ohPath, fullPage: true });
        openingHookSheet = path.relative(ROOT, ohPath).replaceAll('\\', '/');
      } finally {
        await ohPage.close();
      }
    }

    return {
      browser: browserKind,
      version: browser.version(),
      mode: headed ? 'headed' : 'headless',
      composition: state.currentContent?.compositionId || compositionId,
      framesChecked: capturedFrames.length,
      budgetExhausted,
      sourceMap,
      platformFonts: [...new Set(platformFonts)],
      missingHttpAssets,
      runtimeErrors,
      geometryFailures,
      geometryWarningCount: geometryWarnings.length,
      geometryWarningsSample: geometryWarnings.slice(0, 8),
      motionCheck,
      motionChecks,
      openingHookSheet,
      contactSheets,
    };
  } finally {
    await browser.close();
  }
}

async function main() {
  const startedAt = Date.now();
  const opts = parseArgs(process.argv.slice(2));
  if (!opts.video) {
    console.error('Usage: npm run qa -- --video <episodeNumber> [--browser chromium|chrome] [--dual-browser] [--scenes id1,id2] [--frames 0,400] [--reuse-evidence]');
    process.exit(2);
  }

  const deadline = startedAt + opts.timeoutMs;
  const manifestPath = path.join(ROOT, 'public', `video${opts.video}`, 'manifest.json');
  if (!(await exists(manifestPath))) {
    console.error(JSON.stringify({ status: 'BLOCKED', error: `Missing manifest: public/video${opts.video}/manifest.json` }, null, 2));
    process.exit(1);
  }
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  const compositionId = opts.composition || (Number(opts.video) === 42 ? 'Video42-FullMaster' : `video-${opts.video}`);
  const outDir = path.join(ROOT, 'out', 'qa', `video${opts.video}`);
  const framesDir = path.join(outDir, 'frames');
  await mkdir(framesDir, { recursive: true });
  const summaryPath = path.join(outDir, 'qa-summary.json');

  const fp = await fingerprint();

  if (opts.reuseEvidence && !opts.force && (await exists(summaryPath))) {
    const cached = JSON.parse(await readFile(summaryPath, 'utf8'));
    if (cached.revision === fp.revision && cached.status !== 'BLOCKED') {
      const reused = { ...cached, reusedEvidence: true, executionMs: Date.now() - startedAt };
      console.log(JSON.stringify(reused, null, 2));
      process.exit(reused.status === 'FAIL' ? 1 : 0);
    }
  }

  // 1. TypeScript check
  const tsc = spawnSync(process.execPath, ['node_modules/typescript/bin/tsc', '--noEmit'], {
    cwd: ROOT,
    encoding: 'utf8',
    timeout: 45000,
    windowsHide: true,
  });
  const tscResult = {
    status: tsc.status === 0 ? 'PASS' : 'FAIL',
    exitCode: tsc.status,
    errorSample: tsc.status === 0 ? null : (tsc.stdout || tsc.stderr).trim().slice(0, 600),
  };

  // 2. Python unified timing, audio, and SRT validator
  const pyArgs = ['scripts/qa_validate.py', '--video', String(opts.video)];
  if (opts.skipAudio) pyArgs.push('--skip-audio');
  const py = spawnSync('python', pyArgs, {
    cwd: ROOT,
    encoding: 'utf8',
    timeout: 60000,
    windowsHide: true,
  });
  let validatorResult;
  try {
    validatorResult = JSON.parse(py.stdout);
  } catch {
    validatorResult = {
      status: 'BLOCKED',
      exitCode: py.status,
      error: (py.stderr || py.stdout || 'Validator failed').trim().slice(0, 500),
    };
  }

  // 3. Mandatory Dual-Browser QA (Phase A: Chromium Headless, Phase B: Google Chrome Headed)
  let browserResults = [];
  let studioHandle = { startedByUs: false, reused: false, persistent: true, url: 'http://localhost:3000', pid: null };
  if (!opts.skipBrowser) {
    try {
      studioHandle = await ensureStudio(60000);
      const selectedFrames = selectRepresentativeFrames(manifest, opts);
      const runPhaseA = opts.dualBrowser || opts.browser === 'chromium';
      const runPhaseB = opts.dualBrowser || opts.browser === 'chrome';

      if (runPhaseA && Date.now() <= deadline) {
        const resA = await runBrowserPass('chromium', manifest, compositionId, opts.video, outDir, framesDir, selectedFrames, deadline);
        resA.phase = 'A_CHROMIUM_HEADLESS';
        browserResults.push(resA);
      }
      if (runPhaseB && Date.now() <= deadline) {
        const resB = await runChromeHeadedPass(manifest, compositionId, opts.video, fp.revision, outDir, selectedFrames, deadline);
        browserResults.push(resB);
      }
    } catch (err) {
      browserResults.push({ browser: opts.browser, status: 'BLOCKED', error: err.message });
    }
  }

  const hasFailure =
    tscResult.status === 'FAIL' ||
    validatorResult.status === 'FAIL' ||
    browserResults.some(
      (b) =>
        b.status === 'BLOCKED' ||
        b.sourceMap?.status === 'FAIL' ||
        b.missingHttpAssets?.length ||
        b.runtimeErrors?.length ||
        b.geometryFailures?.length ||
        b.motionCheck?.status === 'FAIL'
    );

  const hasBlocked =
    validatorResult.status === 'BLOCKED' ||
    browserResults.some((b) => b.status === 'BLOCKED' || b.budgetExhausted);

  const summary = {
    status: hasFailure ? 'FAIL' : hasBlocked ? 'INCOMPLETE' : 'PASS',
    episode: opts.video,
    composition: compositionId,
    revision: fp.revision,
    reusedEvidence: false,
    executionMs: Date.now() - startedAt,
    studio: {
      url: studioHandle.url,
      startedByUs: studioHandle.startedByUs,
      reused: studioHandle.reused,
      persistent: studioHandle.persistent,
    },
    checks: {
      typescript: tscResult,
      validator: {
        status: validatorResult.status,
        totalDurationSec: validatorResult.totalDurationSec,
        tsMirrorMatch: validatorResult.tsMirrorMatch,
        missingAssets: validatorResult.missingAssets,
        audio: validatorResult.audio,
        subtitles: validatorResult.subtitles,
        errors: validatorResult.errors?.slice(0, 10) || [],
        warnings: validatorResult.warnings?.slice(0, 10) || [],
      },
      browsers: browserResults,
    },
    notes: [
      'Technical audio analysis (FFmpeg ebur128 / wave) is not perceptual listening.',
      'Automated QA checks technical integrity, geometry, and timing; semantic/factual review remains with Agent 02.',
    ],
  };

  const requiredScenes = manifest.clips.map((c) => c.id);
  const coveragePath = path.join(ROOT, 'qa', `Video${opts.video}`, 'QA_COVERAGE.json');
  const existingCoverage = (await exists(coveragePath))
    ? JSON.parse(await readFile(coveragePath, 'utf8'))
    : null;
  const coverageDoc = buildCoverageMatrix(summary, existingCoverage, opts.scenes, requiredScenes);
  await mkdir(path.dirname(coveragePath), { recursive: true });
  await writeFile(coveragePath, JSON.stringify(coverageDoc, null, 2), 'utf8');
  summary.coverageGate = evaluateCoverageGate(summary, coverageDoc, requiredScenes);

  await writeFile(summaryPath, JSON.stringify(summary, null, 2), 'utf8');
  console.log(JSON.stringify(summary, null, 2));
  process.exit(summary.status === 'PASS' ? 0 : 1);
}

main().catch((err) => {
  console.error(JSON.stringify({ status: 'BLOCKED', error: err.message }));
  process.exit(1);
});

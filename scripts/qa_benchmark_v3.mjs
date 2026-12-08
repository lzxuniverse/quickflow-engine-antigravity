import { writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';
import { ensureStudio } from './qa-agent/studio-lifecycle.mjs';
import { ROOT } from './qa-agent/fingerprint.mjs';
import { call, installBridge, seek, waitFrame } from './qa-agent/studio.mjs';

const COMP_ID = 'Benchmark-UnifiedMotion-V3';
const URL = `http://localhost:3000/${COMP_ID}`;
const FRAMES = [45, 280, 454, 500, 610, 755];

async function runBrowserPass(label, launchOpts) {
  const browser = await chromium.launch(launchOpts);
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await installBridge(context);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(msg.text());
  });

  await page.goto(URL, { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForFunction(() => Boolean(window.__qaTools?.get_playback_state), { timeout: 20000 });
  await waitFrame(page, 0);

  const comp = await call(page, 'get_composition');
  const fontLoaded = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts].some((f) => f.family.includes('QuickFlowDisplay') && f.status === 'loaded');
  });

  const frameChecks = [];
  for (const f of FRAMES) {
    await seek(page, f);
    await page.waitForTimeout(180);
    const state = await call(page, 'get_playback_state');
    frameChecks.push({ target: f, actual: state.currentFrame });
  }

  await seek(page, 600);
  await page.waitForTimeout(150);
  await call(page, 'play');
  await page.waitForTimeout(850);
  const afterPlayState = await call(page, 'get_playback_state');
  await call(page, 'pause');

  await browser.close();
  return {
    label,
    durationInFrames: comp.durationInFrames,
    fps: comp.fps,
    durationDecimalSec: Number((comp.durationInFrames / comp.fps).toFixed(3)),
    durationTimecodeSSFF: `00:${Math.floor(comp.durationInFrames / comp.fps)}.${String(comp.durationInFrames % comp.fps).padStart(2, '0')}`,
    fontLoaded,
    frameChecks,
    playbackAdvancedFrom600To: afterPlayState.currentFrame,
    errors,
  };
}

async function main() {
  await ensureStudio({ root: ROOT });
  const phaseA = await runBrowserPass('Phase A: Chromium Headless', { headless: true });
  const phaseB = await runBrowserPass('Phase B: Google Chrome Headed', {
    channel: 'chrome',
    headless: false,
  });

  const report = {
    compositionId: COMP_ID,
    url: URL,
    timestamp: new Date().toISOString(),
    phaseA,
    phaseB,
  };
  const outPath = path.join(ROOT, 'out', 'benchmark', 'v3', 'qa-report.json');
  await writeFile(outPath, JSON.stringify(report, null, 2), 'utf8');
  console.log(JSON.stringify(report, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

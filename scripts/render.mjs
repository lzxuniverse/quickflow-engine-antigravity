import { spawn, spawnSync } from 'node:child_process';
import { mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { ROOT, fingerprint } from './qa-agent/fingerprint.mjs';

function parseArgs(argv) {
  const opts = {
    video: null,
    composition: null,
    crf: 18,
    freezePadSec: 0,
    allowUnverified: false,
    validateOnly: false,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--video' && argv[i + 1]) opts.video = Number(argv[++i]);
    else if (arg.startsWith('--video=')) opts.video = Number(arg.split('=')[1]);
    else if (arg === '--composition' && argv[i + 1]) opts.composition = argv[++i];
    else if (arg === '--crf' && argv[i + 1]) opts.crf = Number(argv[++i]) || 18;
    else if (arg === '--freeze-pad' && argv[i + 1]) opts.freezePadSec = Math.max(0, Number(argv[++i]) || 0);
    else if (arg.startsWith('--freeze-pad=')) opts.freezePadSec = Math.max(0, Number(arg.split('=')[1]) || 0);
    else if (arg === '--allow-unverified') opts.allowUnverified = true;
    else if (arg === '--validate-only') opts.validateOnly = true;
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

function isPidAlive(pid) {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

function findActiveRenderProcesses(compositionId) {
  if (process.platform !== 'win32') return [];
  const ps = spawnSync(
    'powershell',
    [
      '-NoProfile',
      '-Command',
      `Get-CimInstance Win32_Process | Where-Object { $_.ProcessId -ne $PID -and $_.Name -notmatch '^(powershell|pwsh)(\\.exe)?$' -and $_.CommandLine -match 'remotion.*render.*${compositionId}' } | Select-Object -ExpandProperty ProcessId`,
    ],
    { encoding: 'utf8', windowsHide: true, timeout: 8000 }
  );
  if (ps.status !== 0 || !ps.stdout) return [];
  return ps.stdout
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => Number(s))
    .filter((n) => Number.isInteger(n) && n > 0 && n !== process.pid);
}

function resolveTool(relPath, fallbackName) {
  const full = path.join(ROOT, relPath);
  return exists(full).then((ok) => (ok ? full : fallbackName));
}

const DEFAULT_FREEZE_PAD_SEC = 0;

async function applyFreezePadding(mp4Path, crf = 18, padSec = DEFAULT_FREEZE_PAD_SEC) {
  if (padSec <= 0) return;
  const ffmpeg = await resolveTool('.tools/ffmpeg/ffmpeg.exe', 'ffmpeg');
  const tmpPath = mp4Path.replace(/\.mp4$/i, '.padded.mp4');
  const padMs = padSec * 1000;
  console.log(`[render] Adding ${padSec}s silent freeze-frame head & tail for DaVinci Resolve transitions...`);
  const res = spawnSync(
    ffmpeg,
    [
      '-y',
      '-i', mp4Path,
      '-vf', `tpad=start_duration=${padSec}:start_mode=clone:stop_duration=${padSec}:stop_mode=clone`,
      '-af', `adelay=${padMs}|${padMs},apad=pad_dur=${padSec}`,
      '-c:v', 'libx264',
      '-crf', String(crf),
      '-preset', 'fast',
      '-pix_fmt', 'yuv420p',
      '-c:a', 'aac',
      '-b:a', '192k',
      '-movflags', '+faststart',
      tmpPath,
    ],
    { encoding: 'utf8', windowsHide: true, timeout: 300000 }
  );
  if (res.status !== 0) {
    throw new Error(`FFmpeg freeze padding failed: ${(res.stderr || '').slice(-400)}`);
  }
  await rm(mp4Path, { force: true });
  const { rename } = await import('node:fs/promises');
  await rename(tmpPath, mp4Path);
}

async function validateExport(mp4Path, manifest, padSec = DEFAULT_FREEZE_PAD_SEC) {
  const ffprobe = await resolveTool('.tools/ffmpeg/ffprobe.exe', 'ffprobe');
  const ffmpeg = await resolveTool('.tools/ffmpeg/ffmpeg.exe', 'ffmpeg');

  const probe = spawnSync(
    ffprobe,
    ['-v', 'error', '-show_format', '-show_streams', '-of', 'json', mp4Path],
    { encoding: 'utf8', windowsHide: true, timeout: 30000 }
  );
  if (probe.status !== 0) {
    return { status: 'FAIL', error: `ffprobe failed: ${(probe.stderr || '').trim().slice(0, 300)}` };
  }
  const info = JSON.parse(probe.stdout);
  const vStream = (info.streams || []).find((s) => s.codec_type === 'video');
  const aStream = (info.streams || []).find((s) => s.codec_type === 'audio');
  const durationSec = Number(info.format?.duration || 0);
  const expectedDur = manifest.totalDurationSec + padSec * 2;

  const issues = [];
  if (!vStream || vStream.codec_name !== 'h264') issues.push(`Expected H.264 video, got ${vStream?.codec_name}`);
  if (vStream && (vStream.width !== 1920 || vStream.height !== 1080)) {
    issues.push(`Expected 1920x1080, got ${vStream.width}x${vStream.height}`);
  }
  if (!aStream || aStream.codec_name !== 'aac') issues.push(`Expected AAC audio, got ${aStream?.codec_name}`);
  if (Math.abs(durationSec - expectedDur) > 0.3) {
    issues.push(`Duration ${durationSec.toFixed(2)}s differs from manifest ${expectedDur}s`);
  }

  console.log('[render] Measuring final MP4 loudness & true peak (FFmpeg ebur128)...');
  const ebur = spawnSync(
    ffmpeg,
    ['-hide_banner', '-nostats', '-i', mp4Path, '-af', 'ebur128=peak=true', '-f', 'null', '-'],
    { encoding: 'utf8', windowsHide: true, timeout: 120000 }
  );
  const lufsM = (ebur.stderr || '').match(/Integrated loudness:\s+I:\s+([-\d.]+)\s+LUFS/);
  const tpM = (ebur.stderr || '').match(/True peak:\s+Peak:\s+([-\d.]+)\s+dBFS/);
  const integratedLufs = lufsM ? Number(lufsM[1]) : null;
  const truePeakDbfs = tpM ? Number(tpM[1]) : null;

  if (integratedLufs !== null && (integratedLufs < -15.0 || integratedLufs > -13.0)) {
    issues.push(`Integrated loudness ${integratedLufs} LUFS outside -15 to -13 LUFS`);
  }
  if (truePeakDbfs !== null && truePeakDbfs > -1.0) {
    issues.push(`True peak ${truePeakDbfs} dBTP exceeds -1.0 dBTP`);
  }

  return {
    status: issues.length ? 'FAIL' : 'PASS',
    durationSec: +durationSec.toFixed(3),
    expectedDurationSec: expectedDur,
    videoCodec: vStream?.codec_name,
    resolution: vStream ? `${vStream.width}x${vStream.height}` : null,
    audioCodec: aStream?.codec_name,
    integratedLufs,
    truePeakDbfs,
    issues,
  };
}

async function assembleAndVerifyPackage(videoNum) {
  const pkgPath = path.join(ROOT, 'out', `Video${videoNum}-YouTube-Package.md`);
  const genScript = path.join(ROOT, 'scripts', `generate_youtube_package_v${videoNum}.py`);
  if (!(await exists(pkgPath)) && (await exists(genScript))) {
    console.log(`[render] Generating YouTube package via ${path.relative(ROOT, genScript)}...`);
    spawnSync('python', [genScript], { cwd: ROOT, stdio: 'inherit', windowsHide: true, timeout: 30000 });
  }

  const srtPath = path.join(ROOT, 'out', `Video${videoNum}-Captions.en.srt`);
  const thumbPng = path.join(ROOT, 'out', `Video${videoNum}-Thumbnail.png`);
  const thumbJpg = path.join(ROOT, 'out', `Video${videoNum}-Thumbnail.jpg`);
  const thumbPub = path.join(ROOT, 'public', `video${videoNum}`, 'thumbnail.png');
  const thumbnailPath = (await exists(thumbPng))
    ? thumbPng
    : (await exists(thumbJpg))
    ? thumbJpg
    : (await exists(thumbPub))
    ? thumbPub
    : null;

  const missing = [];
  if (!(await exists(srtPath))) missing.push(`out/Video${videoNum}-Captions.en.srt`);
  if (!thumbnailPath) missing.push(`out/Video${videoNum}-Thumbnail.png (or .jpg)`);
  if (!(await exists(pkgPath))) missing.push(`out/Video${videoNum}-YouTube-Package.md`);

  let thumbnailMeta = null;
  if (thumbnailPath) {
    const st = await stat(thumbnailPath);
    const ffprobe = await resolveTool('.tools/ffmpeg/ffprobe.exe', 'ffprobe');
    const tp = spawnSync(
      ffprobe,
      ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'json', thumbnailPath],
      { encoding: 'utf8', windowsHide: true, timeout: 15000 }
    );
    let width = null;
    let height = null;
    if (tp.status === 0 && tp.stdout) {
      try {
        const parsed = JSON.parse(tp.stdout);
        width = parsed.streams?.[0]?.width ?? null;
        height = parsed.streams?.[0]?.height ?? null;
      } catch {}
    }
    const aspectOk = width && height ? Math.abs(width / height - 16 / 9) < 0.02 : true;
    const minResOk = width && height ? width >= 1280 && height >= 720 : true;
    const sizeOk = st.size <= 2 * 1024 * 1024;
    if (!aspectOk) missing.push(`Thumbnail aspect ratio not 16:9 (${width}x${height})`);
    if (!minResOk) missing.push(`Thumbnail below 1280x720 (${width}x${height})`);
    if (!sizeOk) missing.push(`Thumbnail exceeds 2 MB YouTube limit (${(st.size / (1024 * 1024)).toFixed(2)} MB)`);
    thumbnailMeta = {
      width,
      height,
      preferred4K: width === 3840 && height === 2160,
      bytes: st.size,
      youtubeSizeOk: sizeOk,
    };
  }

  let hasTitle = false;
  let hasDescription = false;
  let hasQuiz = false;
  if (await exists(pkgPath)) {
    const text = await readFile(pkgPath, 'utf8');
    hasTitle = /FINAL TITLE/i.test(text);
    hasDescription = /FINAL DESCRIPTION/i.test(text);
    hasQuiz = /FINAL QUIZ/i.test(text);
    if (!hasTitle || !hasDescription || !hasQuiz) {
      missing.push('YouTube package missing FINAL TITLE / FINAL DESCRIPTION / FINAL QUIZ section');
    }
  }

  return {
    status: missing.length ? 'INCOMPLETE' : 'PASS',
    packageFile: (await exists(pkgPath)) ? path.relative(ROOT, pkgPath).replaceAll('\\', '/') : null,
    srtFile: (await exists(srtPath)) ? path.relative(ROOT, srtPath).replaceAll('\\', '/') : null,
    thumbnailFile: thumbnailPath ? path.relative(ROOT, thumbnailPath).replaceAll('\\', '/') : null,
    thumbnailMeta,
    sections: { title: hasTitle, description: hasDescription, quiz: hasQuiz },
    missing,
  };
}

async function main() {
  const startedAt = Date.now();
  const opts = parseArgs(process.argv.slice(2));
  if (!opts.video) {
    console.error('Usage: npm run render -- --video <episodeNumber> [--crf 18] [--validate-only] [--allow-unverified]');
    process.exit(2);
  }

  const manifestPath = path.join(ROOT, 'public', `video${opts.video}`, 'manifest.json');
  if (!(await exists(manifestPath))) {
    console.error(`[render] ERROR: Missing manifest public/video${opts.video}/manifest.json`);
    process.exit(1);
  }
  const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
  const compositionId = opts.composition || (Number(opts.video) === 42 ? 'Video42-FullMaster' : `video-${opts.video}`);
  const mp4Path = path.join(ROOT, 'out', `video-${opts.video}.mp4`);
  const renderDir = path.join(ROOT, 'out', 'render');
  await mkdir(renderDir, { recursive: true });

  const lockPath = path.join(renderDir, `video${opts.video}.lock`);
  const statusPath = path.join(renderDir, `video${opts.video}-render-status.json`);
  const deliveryPath = path.join(renderDir, `video${opts.video}-delivery.json`);

  // 1. Duplicate render process guard
  if (!opts.validateOnly) {
    if (await exists(lockPath)) {
      try {
        const lock = JSON.parse(await readFile(lockPath, 'utf8'));
        if (lock.pid && isPidAlive(lock.pid)) {
          console.error(`[render] BLOCKED: Lockfile active for PID ${lock.pid} (${lockPath}). Refusing duplicate render.`);
          process.exit(1);
        }
      } catch {}
    }
    const activePids = findActiveRenderProcesses(compositionId);
    if (activePids.length > 0) {
      console.error(`[render] BLOCKED: Active Remotion render process(es) detected for ${compositionId}: PID ${activePids.join(', ')}. Refusing duplicate render.`);
      process.exit(1);
    }
  }

  // 2. Approved revision verification
  console.log('[render] Verifying approved QA revision...');
  const fp = await fingerprint();
  const qaSummaryPath = path.join(ROOT, 'out', 'qa', `video${opts.video}`, 'qa-summary.json');
  let qaVerified = false;
  if (await exists(qaSummaryPath)) {
    const qaSummary = JSON.parse(await readFile(qaSummaryPath, 'utf8'));
    qaVerified = qaSummary.status === 'PASS' && qaSummary.revision === fp.revision;
    if (!qaVerified && !opts.allowUnverified) {
      console.error(`[render] BLOCKED: QA summary (${qaSummary.status}, rev=${qaSummary.revision?.slice(0, 12)}) does not match current revision (${fp.revision.slice(0, 12)}). Run: npm run qa -- --video ${opts.video}`);
      process.exit(1);
    }
  } else if (!opts.allowUnverified) {
    console.error(`[render] BLOCKED: No QA summary found at ${qaSummaryPath}. Run: npm run qa -- --video ${opts.video}`);
    process.exit(1);
  }

  if (!opts.validateOnly) {
    await writeFile(lockPath, JSON.stringify({ pid: process.pid, episode: opts.video, composition: compositionId, startedAt: new Date().toISOString() }, null, 2));
  }

  try {
    // 3. Remotion MP4 rendering with local progress reporting
    if (!opts.validateOnly) {
      console.log(`[render] Starting standalone render: ${compositionId} -> ${path.relative(ROOT, mp4Path)}`);
      await writeFile(statusPath, JSON.stringify({ phase: 'rendering', episode: opts.video, composition: compositionId, progressPct: 0, updatedAt: new Date().toISOString() }, null, 2));

      const remotionCli = path.join(ROOT, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
      const renderArgs = [remotionCli, 'render', 'src/index.ts', compositionId, path.relative(ROOT, mp4Path), '--codec=h264', `--crf=${opts.crf}`, '--audio-codec=aac'];
      const exitCode = await new Promise((resolve, reject) => {
        const child = spawn(process.execPath, renderArgs, { cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'], windowsHide: true });
        let lastWrite = 0;
        const handleChunk = (chunk, stream) => {
          stream.write(chunk);
          const text = chunk.toString();
          const m = text.match(/(\d+)\s*\/\s*(\d+)/);
          if (m && Date.now() - lastWrite > 2000) {
            lastWrite = Date.now();
            const cur = Number(m[1]);
            const tot = Number(m[2]) || manifest.totalFrames;
            writeFile(statusPath, JSON.stringify({
              phase: 'rendering',
              episode: opts.video,
              composition: compositionId,
              framesProcessed: cur,
              totalFrames: tot,
              progressPct: Math.min(100, Math.round((cur / tot) * 100)),
              updatedAt: new Date().toISOString(),
            }, null, 2)).catch(() => {});
          }
        };
        child.stdout.on('data', (c) => handleChunk(c, process.stdout));
        child.stderr.on('data', (c) => handleChunk(c, process.stderr));
        child.on('error', reject);
        child.on('close', resolve);
      });

      if (exitCode !== 0) {
        await writeFile(statusPath, JSON.stringify({ phase: 'failed', exitCode, updatedAt: new Date().toISOString() }, null, 2));
        console.error(`[render] FAILED: Remotion render exited with code ${exitCode}`);
        process.exit(exitCode || 1);
      }

      if (opts.freezePadSec > 0) {
        await applyFreezePadding(mp4Path, opts.crf, opts.freezePadSec);
      }
    } else if (!(await exists(mp4Path))) {
      console.error(`[render] ERROR: --validate-only specified but ${mp4Path} does not exist.`);
      process.exit(1);
    }

    // 4. FFmpeg / FFprobe export validation
    await writeFile(statusPath, JSON.stringify({ phase: 'validating', episode: opts.video, updatedAt: new Date().toISOString() }, null, 2));
    const exportValidation = await validateExport(mp4Path, manifest, opts.freezePadSec);

    // 5. YouTube package assembly & verification
    const youtubePackage = await assembleAndVerifyPackage(opts.video);

    // 6. Final delivery status
    const deliveryStatus =
      exportValidation.status !== 'PASS'
        ? 'FAILED'
        : youtubePackage.status !== 'PASS'
        ? 'DELIVERY_INCOMPLETE'
        : 'DELIVERY_READY';

    const delivery = {
      status: deliveryStatus,
      episode: opts.video,
      composition: compositionId,
      revision: fp.revision,
      qaVerified,
      mp4File: path.relative(ROOT, mp4Path).replaceAll('\\', '/'),
      exportValidation,
      youtubePackage,
      elapsedSec: +((Date.now() - startedAt) / 1000).toFixed(1),
      completedAt: new Date().toISOString(),
    };

    await writeFile(statusPath, JSON.stringify({ phase: 'completed', status: deliveryStatus, updatedAt: delivery.completedAt }, null, 2));
    await writeFile(deliveryPath, JSON.stringify(delivery, null, 2));
    console.log('\n=== QUICKFLOW FINAL DELIVERY STATUS ===');
    console.log(JSON.stringify(delivery, null, 2));
    process.exit(deliveryStatus === 'DELIVERY_READY' ? 0 : 1);
  } finally {
    if (!opts.validateOnly) {
      await rm(lockPath, { force: true }).catch(() => {});
    }
  }
}

main().catch((err) => {
  console.error(`[render] FATAL: ${err.message}`);
  process.exit(1);
});

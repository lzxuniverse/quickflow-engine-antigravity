import { spawn, spawnSync } from 'node:child_process';
import { mkdir, open, readFile, unlink } from 'node:fs/promises';
import net from 'node:net';
import path from 'node:path';
import { ROOT } from './fingerprint.mjs';

export const STUDIO_PORT = 3000;
export const STUDIO_URL = `http://localhost:${STUDIO_PORT}`;
const LOCK_PATH = path.join(ROOT, 'out', 'qa', '.studio-start.lock');
const LOCK_STALE_MS = 90000;

function isPidAlive(pid) {
  if (!Number.isInteger(pid) || pid <= 0) return false;
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
}

function checkTcpPort(host, port, timeoutMs = 800) {
  return new Promise((resolve) => {
    const socket = net.createConnection({ host, port });
    let settled = false;
    const done = (up) => {
      if (settled) return;
      settled = true;
      socket.destroy();
      resolve(up);
    };
    socket.setTimeout(timeoutMs);
    socket.once('connect', () => done(true));
    socket.once('timeout', () => done(false));
    socket.once('error', () => done(false));
  });
}

async function isPortListening(port = STUDIO_PORT) {
  const [v4, v6] = await Promise.all([
    checkTcpPort('127.0.0.1', port),
    checkTcpPort('::1', port),
  ]);
  return v4 || v6;
}

export async function isStudioHealthy(url = STUDIO_URL) {
  try {
    const [rootRes, mapRes] = await Promise.all([
      fetch(url, { signal: AbortSignal.timeout(2500) }),
      fetch(`${url}/bundle.js.map`, { signal: AbortSignal.timeout(2500) }),
    ]);
    return rootRes.ok && mapRes.ok;
  } catch {
    return false;
  }
}

async function acquireStartLock(deadline) {
  await mkdir(path.dirname(LOCK_PATH), { recursive: true });
  while (Date.now() < deadline) {
    try {
      const fh = await open(LOCK_PATH, 'wx');
      await fh.writeFile(JSON.stringify({ pid: process.pid, startedAt: Date.now() }), 'utf8');
      await fh.close();
      return true;
    } catch (err) {
      if (err?.code !== 'EEXIST') throw err;
      try {
        const raw = JSON.parse(await readFile(LOCK_PATH, 'utf8'));
        const expired = !raw?.startedAt || Date.now() - raw.startedAt > LOCK_STALE_MS;
        if (expired || !isPidAlive(raw?.pid)) {
          await unlink(LOCK_PATH).catch(() => {});
          continue;
        }
      } catch {
        await unlink(LOCK_PATH).catch(() => {});
        continue;
      }
      if (await isStudioHealthy()) return false;
      await new Promise((r) => setTimeout(r, 400));
    }
  }
  throw new Error('Timed out waiting for Remotion Studio startup lock');
}

async function releaseStartLock() {
  await unlink(LOCK_PATH).catch(() => {});
}

function killFailedProcess(pid) {
  if (!pid) return;
  try {
    if (process.platform === 'win32') {
      spawnSync('taskkill', ['/pid', String(pid), '/T', '/F'], { windowsHide: true });
    } else {
      process.kill(-pid, 'SIGKILL');
    }
  } catch {}
}

/**
 * Ensures a healthy, persistent Remotion Studio server is running on port 3000.
 * Never terminates a healthy server; only cleans up if a newly spawned server fails to boot.
 */
export async function ensureStudio(timeoutMs = 60000) {
  if (await isStudioHealthy()) {
    return { startedByUs: false, reused: true, persistent: true, url: STUDIO_URL, pid: null };
  }

  const deadline = Date.now() + timeoutMs;

  // If port 3000 is already occupied, wait briefly in case Studio is mid-boot before failing on conflict.
  if (await isPortListening(STUDIO_PORT)) {
    const graceEnd = Math.min(deadline, Date.now() + 8000);
    while (Date.now() < graceEnd) {
      if (await isStudioHealthy()) {
        return { startedByUs: false, reused: true, persistent: true, url: STUDIO_URL, pid: null };
      }
      await new Promise((r) => setTimeout(r, 500));
    }
    throw new Error(`Port ${STUDIO_PORT} is already in use by an unresponsive or non-Remotion process`);
  }

  const acquired = await acquireStartLock(deadline);
  if (!acquired || (await isStudioHealthy())) {
    return { startedByUs: false, reused: true, persistent: true, url: STUDIO_URL, pid: null };
  }

  let spawnedPid = null;
  let proc = null;
  let exitedEarly = false;
  let earlyCode = null;
  try {
    const remotionCli = path.join(ROOT, 'node_modules', '@remotion', 'cli', 'remotion-cli.js');
    if (process.platform === 'win32') {
      const esc = (s) => s.replaceAll("'", "''");
      const cmdLine = `"${process.execPath}" "${remotionCli}" studio src/index.ts --port=${STUDIO_PORT}`;
      const psCmd = `
        $r = Invoke-CimMethod -ClassName Win32_Process -MethodName Create -Arguments @{ CommandLine = '${esc(cmdLine)}'; CurrentDirectory = '${esc(ROOT)}' } -ErrorAction SilentlyContinue;
        if ($r -and $r.ReturnValue -eq 0 -and $r.ProcessId) { $r.ProcessId } else {
          $p = Start-Process -FilePath '${esc(process.execPath)}' -ArgumentList @('${esc(remotionCli)}','studio','src/index.ts','--port=${STUDIO_PORT}') -WorkingDirectory '${esc(ROOT)}' -WindowStyle Hidden -PassThru;
          $p.Id
        }
      `.replace(/\s+/g, ' ').trim();
      const res = spawnSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', psCmd], {
        cwd: ROOT,
        encoding: 'utf8',
        windowsHide: true,
        timeout: 15000,
      });
      const parsedPid = Number.parseInt((res.stdout || '').trim().split(/\r?\n/).pop() || '', 10);
      if (res.status !== 0 || !Number.isInteger(parsedPid) || parsedPid <= 0) {
        throw new Error(`Failed to launch detached Remotion Studio: ${(res.stderr || res.stdout || '').trim()}`);
      }
      spawnedPid = parsedPid;
    } else {
      proc = spawn(process.execPath, [remotionCli, 'studio', 'src/index.ts', `--port=${STUDIO_PORT}`], {
        cwd: ROOT,
        stdio: 'ignore',
        detached: true,
      });
      spawnedPid = proc.pid;
      proc.once('exit', (code) => {
        exitedEarly = true;
        earlyCode = code;
      });
      proc.unref();
    }

    while (Date.now() < deadline) {
      if (await isStudioHealthy()) {
        return { startedByUs: true, reused: false, persistent: true, url: STUDIO_URL, pid: spawnedPid };
      }
      if (exitedEarly) {
        throw new Error(`Remotion Studio exited prematurely with code ${earlyCode}`);
      }
      if (process.platform === 'win32' && !isPidAlive(spawnedPid)) {
        throw new Error(`Remotion Studio (PID ${spawnedPid}) exited before becoming healthy`);
      }
      await new Promise((r) => setTimeout(r, 600));
    }

    killFailedProcess(spawnedPid);
    throw new Error(`Remotion Studio failed to become healthy on ${STUDIO_URL} within ${timeoutMs}ms`);
  } catch (err) {
    if (spawnedPid && !(await isStudioHealthy())) {
      killFailedProcess(spawnedPid);
    }
    throw err;
  } finally {
    await releaseStartLock();
  }
}

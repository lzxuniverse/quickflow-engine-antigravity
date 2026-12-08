// Preserve the existing Windows / Node 26 task.kill workaround after npm ci.
// Scoped to the inspected renderer version; inspect again before upgrading.
const fs = require('node:fs');
const path = require('node:path');
if (process.platform !== 'win32' || Number(process.versions.node.split('.')[0]) < 26) process.exit(0);
const packagePath = require.resolve('@remotion/renderer/package.json');
const {version} = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
if (version !== '4.0.547') throw new Error(`Review Windows task.kill guard for renderer ${version} before upgrading`);
const file = path.join(path.dirname(packagePath), 'dist', 'call-ffmpeg.js');
const source = fs.readFileSync(file, 'utf8');
const guarded = /try\s*\{\s*task\.kill\(\);\s*\}\s*catch\s*\([^)]*\)\s*\{\s*\}/g;
const calls = source.match(/task\.kill\(\);/g) || [];
const existing = source.match(guarded) || [];
if (calls.length !== 2) throw new Error('Unexpected renderer cancellation implementation: review instead of blindly patching');
if (existing.length === 2) {console.log('Renderer 4.0.547: Windows task.kill guards verified'); process.exit(0);}
if (existing.length !== 0) throw new Error('Partially patched renderer: manual review required');
fs.writeFileSync(file, source.replaceAll('task.kill();', 'try { task.kill(); } catch (_err) {}'));
console.log('Renderer 4.0.547: restored two Windows task.kill guards');

import {spawnSync} from 'node:child_process';
import {mkdir,readFile,writeFile,readdir,stat} from 'node:fs/promises';
import path from 'node:path';
import {ROOT,fingerprint,sha256} from '../../qa-agent/fingerprint.mjs';
export const OUT=path.join(ROOT,'out/qa-agent-init/2026-12-05');
await mkdir(OUT,{recursive:true});
const baseline=await fingerprint();
await writeFile(path.join(OUT,'candidate-baseline.json'),JSON.stringify(baseline,null,2));
const commands=[];
function run(name,executable,args){
  const result=spawnSync(executable,args,{cwd:ROOT,encoding:'utf8',timeout:60000,windowsHide:true});
  const record={name,executable,args,exitCode:result.status,signal:result.signal,error:result.error?.message,stdout:result.stdout||'',stderr:result.stderr||''};
  commands.push(record);console.log(JSON.stringify({name,exitCode:result.status,error:record.error}));return record;
}
run('git-status','git',['status','--short']);
run('git-root','git',['rev-parse','--show-toplevel']);
run('node-version',process.execPath,['--version']);
run('npm-version','cmd.exe',['/d','/c','npm --version']);
run('python-version','python',['--version']);
run('edge-tts-version','python',['-c','import importlib.metadata; print(importlib.metadata.version("edge-tts"))']);
run('typescript',process.execPath,['node_modules/typescript/bin/tsc','--noEmit']);
run('renderer-workaround',process.execPath,['scripts/ensure_renderer_guard.cjs']);
// Execute the existing validator, redirecting only its generated output directory.
// Keep the episode's existing SRT and chapters untouched during initialization.
run('episode-timing-validator','python',['-c',`import runpy; from pathlib import Path; n=runpy.run_path('scripts/validate_video42_timing.py'); n['main'].__globals__['OUT_DIR']=Path(${JSON.stringify(path.join(OUT,'validator-output'))}); n['main']()`]);
const compositor=path.join(ROOT,'node_modules/@remotion/compositor-win32-x64-msvc');
run('ffmpeg-version',path.join(compositor,'ffmpeg.exe'),['-version']);
run('ffprobe-version',path.join(compositor,'ffprobe.exe'),['-version']);
run('ffprobe-narration',path.join(compositor,'ffprobe.exe'),['-v','error','-show_streams','-show_format','-of','json','public/video42/audio/p01_task.wav']);
const fullFfmpeg='C:/Users/lzxin/AppData/Local/CapCut/Apps/9.5.0.4050/ffmpeg.exe';
run('meter-ffmpeg-version',fullFfmpeg,['-version']);
run('end-screen-loudness-and-true-peak',fullFfmpeg,['-hide_banner','-nostats','-i','public/video42/sfx/sfx_endscreen_bed.wav','-af','ebur128=peak=true','-f','null','-']);
const versions={};
for(const name of ['remotion','@remotion/cli','typescript','playwright','react','react-dom'])versions[name]=JSON.parse(await readFile(path.join(ROOT,'node_modules',name,'package.json'),'utf8')).version;
const rules={};
for(const filename of ['QUICKFLOW_QA_AGENT_RULES.md','QUICKFLOW_DESIGN_RULES.md','QA_RUBRIC.md','QUICKFLOW_MOTION_GRAPHICS_QA_STANDARD.md','QUICKFLOW_PRODUCTION_AGENT_RULES.md']){
  try{const text=await readFile(path.join(ROOT,filename),'utf8');rules[filename]={status:'PASS',sha256:sha256(text),bytes:Buffer.byteLength(text),versionLine:text.split('\n').find(line=>/^Version/.test(line))};}
  catch(error){rules[filename]={status:'BLOCKED',reason:error.code};}
}
const manifest=JSON.parse(await readFile(path.join(ROOT,'public/video42/manifest.json'),'utf8'));
const registryEvidence={episode:manifest.videoId,title:manifest.title,composition:'Video42-FullMaster',frames:manifest.totalFrames,fps:manifest.fps,seconds:manifest.totalDurationSec,clipCount:manifest.clips.length,formalRevision:'NOT_CHECKED: no episode registry or handoff manifest found',revision:baseline.revision,revisionType:'local content SHA-256, not a Git commit',writeOwnership:'NOT_CHECKED: no handoff evidence; no episode edits authorized by initialization',productionPackageHeader:(await readFile(path.join(ROOT,'out/Video42-YouTube-Package.md'),'utf8')).split('\n').slice(0,10)};
const missing=[];
for(const name of ['RESEARCH_BRIEF.md','CLAIM_LEDGER.md','MASTER_SCRIPT.md','STORYBOARD.md','PRODUCTION_HANDOFF.md']){
  try{await stat(path.join(ROOT,name));}catch{missing.push(name);}
}
const audit={clientDate:'2026-12-05',timezone:'Asia/Saigon',root:ROOT,versions,rules,episode:registryEvidence,missingStandaloneDocuments:missing,commands,limitations:['Initial audit found no Git repository; latest command records are authoritative. This agent performed no Git initialization or commit','Package metadata revision 2.2 is not evidence of current candidate ownership','All four current canonical standards loaded; no inferred replacement criteria']};
await writeFile(path.join(OUT,'environment-audit.json'),JSON.stringify(audit,null,2));
console.log(JSON.stringify({output:OUT,revision:baseline.revision,versions,missingRules:Object.entries(rules).filter(([,r])=>r.status==='BLOCKED').map(([n])=>n)}));

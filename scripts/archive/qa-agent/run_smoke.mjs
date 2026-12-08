// Capability initialization/regression only. This does not certify an episode.
import {spawn} from 'node:child_process';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {ROOT} from '../../qa-agent/fingerprint.mjs';
const out=path.join(ROOT,'out/qa-agent-init/2026-12-05');await mkdir(out,{recursive:true});
const commands=[];
for(const args of [['scripts/archive/qa-agent/audit.mjs'],['scripts/archive/qa-agent/browser_smoke.mjs','chromium-headless'],['scripts/archive/qa-agent/browser_smoke.mjs','google-chrome-headed'],['scripts/archive/qa-agent/motion_smoke.mjs','chromium-headless'],['scripts/archive/qa-agent/motion_smoke.mjs','google-chrome-headed'],['scripts/archive/qa-agent/contact_sheets.mjs']]){
  const started=new Date().toISOString();console.log(`Running node ${args.join(' ')}`);
  const child=spawn(process.execPath,args,{cwd:ROOT,windowsHide:true,stdio:['ignore','pipe','pipe']});let stdout='',stderr='';
  child.stdout.on('data',data=>{stdout+=data;process.stdout.write(data);});child.stderr.on('data',data=>{stderr+=data;process.stderr.write(data);});
  const exitCode=await new Promise((resolve,reject)=>{child.on('error',reject);child.on('close',resolve);});
  commands.push({executable:process.execPath,args,started,finished:new Date().toISOString(),exitCode,stdout,stderr});
  await writeFile(path.join(out,'smoke-command-results.json'),JSON.stringify(commands,null,2));
  // Continue independent capabilities even if another browser/check fails.
}
if(commands.some(command=>command.exitCode!==0))process.exitCode=1;

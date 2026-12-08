import {createHash} from 'node:crypto';
import {readFile,readdir,stat} from 'node:fs/promises';
import path from 'node:path';
export const ROOT=path.resolve(import.meta.dirname,'../..');
export const sha256=value=>createHash('sha256').update(value).digest('hex');
export async function fingerprint(){
  const files=[];
  async function walk(relative){for(const entry of await readdir(path.join(ROOT,relative),{withFileTypes:true})){const p=path.join(relative,entry.name);if(entry.isDirectory())await walk(p);else files.push(p);}}
  for(const dir of ['src','public'])await walk(dir);
  for(const name of ['package.json','package-lock.json','tsconfig.json','generate_audio.py']){try{await stat(path.join(ROOT,name));files.push(name);}catch{}}
  const hashes={};
  for(const file of files.sort())hashes[file.replaceAll('\\','/')]=sha256(await readFile(path.join(ROOT,file)));
  return {algorithm:'SHA-256',revision:sha256(JSON.stringify(hashes)),fileCount:files.length,files:hashes};
}

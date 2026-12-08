import {chromium} from 'playwright';
import {readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const label=process.argv[2]||'baseline';
const out=path.resolve('out/qa-video42',label);
const report=JSON.parse(await readFile(path.join(out,'report.json'),'utf8'));
const manifest=JSON.parse(await readFile('public/video42/manifest.json','utf8'));
const browser=await chromium.launch();
const page=await browser.newPage({viewport:{width:1288,height:900}});
for(const ch of [...manifest.chapters,{chapter:'ENDSCREEN',startFrame:manifest.narrationEndFrame,endFrame:manifest.totalFrames}]){
  const all=report.shots.filter(s=>s.frame>=ch.startFrame&&s.frame<ch.endFrame);
  const shots=process.argv.includes('--all')?all:all.filter(s=>/-middle$|-end$/.test(s.name)||s.name.endsWith('-0')||s.name==='p01_task-start');
  for(let i=0;i<shots.length;i+=8){
    const chunk=shots.slice(i,i+8);
    const html=`<html><body style="margin:0;background:#101827;color:white;font:16px Arial"><h3>${ch.chapter}: ${label}</h3><div style="display:grid;grid-template-columns:repeat(2,640px);gap:8px">${chunk.map(s=>`<div><img width="640" src="${s.filename}"><div>${s.frame} / ${(s.frame/30).toFixed(2)}s — ${s.name}</div></div>`).join('')}</div></body></html>`;
    const filename=`sheet-${ch.chapter.replaceAll(' ','-')}-${i/8}`;
    await writeFile(path.join(out,`${filename}.html`),html);
    await page.goto(pathToFileURL(path.join(out,`${filename}.html`)).href);
    await page.screenshot({path:path.join(out,`${filename}.png`),fullPage:true});
    console.log(filename);
  }
}
await browser.close();

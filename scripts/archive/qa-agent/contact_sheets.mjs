import {chromium} from 'playwright';
import {readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
import path from 'node:path';
const base=path.resolve('out/qa-agent-init/2026-12-05');
const browsers=['chromium-headless','google-chrome-headed'];
const reports=await Promise.all(browsers.map(n=>readFile(path.join(base,n,'report.json'),'utf8').then(JSON.parse)));
const browser=await chromium.launch(),page=await browser.newPage({viewport:{width:1300,height:1000}});
async function capture(name,body){const html=`<!doctype html><html><body style="margin:0;padding:8px;background:#111827;color:white;font:17px Arial">${body}</body></html>`;const file=path.join(base,`${name}.html`);await writeFile(file,html);await page.goto(pathToFileURL(file).href);await page.screenshot({path:path.join(base,`${name}.png`),fullPage:true});}
try{
  for(let start=0;start<reports[0].frames.length;start+=4){
    const frames=reports[0].frames.slice(start,start+4);
    await capture(`review-${start/4}`,`<h2>Initialization smoke — current candidate, not episode approval</h2><div style="display:grid;grid-template-columns:640px 640px;gap:8px">${frames.flatMap(frame=>browsers.map((name,i)=>`<div>${name} ${reports[i].version} — frame ${frame.frame}<img width="640" src="${name}/${frame.screenshot}"></div>`)).join('')}</div>`);
  }
  await capture('review-mobile',`<h2>Actual video-image widths</h2><div style="display:grid;grid-template-columns:640px 640px;gap:12px">${[360,390].flatMap(width=>browsers.map(name=>`<div>${name}: ${width}px<br><img width="${width}" src="${name}/phone-${width}.png"></div>`)).join('')}</div>`);
  const motions=await Promise.all(browsers.map(n=>readFile(path.join(base,n,'motion/report.json'),'utf8').then(JSON.parse)));
  await capture('review-motion',`<h2>Samples captured while timeline was playing</h2><div style="display:grid;grid-template-columns:640px 640px;gap:8px">${motions[0].samples.flatMap((s,index)=>browsers.map((name,i)=>`<div>${name} — frames ${motions[i].samples[index].observedBefore}–${motions[i].samples[index].observedAfter}<img width="640" src="${name}/motion/${s.screenshot}"></div>`)).join('')}</div>`);
}finally{await browser.close();}
console.log(base);

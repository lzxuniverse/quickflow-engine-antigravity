import {chromium} from 'playwright';
import {readFile,writeFile,readdir} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';import path from 'node:path';
const label=process.argv[2]||'baseline-chromium';const out=path.resolve('qa/Video42',label);
const m=JSON.parse(await readFile('public/video42/manifest.json','utf8'));
const browser=await chromium.launch();const page=await browser.newPage({viewport:{width:1608,height:1000}});
const available=new Set(await readdir(out));
for(let i=0;i<m.clips.length;i+=3){
 const frames=m.clips.slice(i,i+3).flatMap(c=>[c.startFrame,c.startFrame+Math.floor(c.durationFrames/2),c.endFrame-1].map(f=>({frame:f,id:c.id})));
 const html='<body style="margin:0;background:#111827;color:white;font:16px Arial"><div style="display:grid;grid-template-columns:repeat(3,530px);gap:6px">'+frames.filter(s=>available.has(`frame-${String(s.frame).padStart(5,'0')}.png`)).map(s=>`<div>${s.id} f${s.frame}<img width="530" src="frame-${String(s.frame).padStart(5,'0')}.png"></div>`).join('')+'</div>';
 const target=path.join(out,`review-${i/3}.html`);await writeFile(target,html);await page.goto(pathToFileURL(target).href);await page.screenshot({path:target.replace('.html','.png'),fullPage:true});
}
await browser.close();

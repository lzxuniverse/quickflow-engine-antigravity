import {chromium} from 'playwright';
import {mkdir, readFile, writeFile} from 'node:fs/promises';
import path from 'node:path';

const manifest = JSON.parse(await readFile('public/video42/manifest.json','utf8'));
const label = process.argv[2] || 'latest';
const out = path.resolve('qa/Video42',label);
await mkdir(out,{recursive:true});
const browser = await chromium.launch({...(process.argv.includes('--headed')?{channel:'chrome'}:{}),headless:!process.argv.includes('--headed')});
const context = await browser.newContext({viewport:{width:1920,height:1400},deviceScaleFactor:1});
await context.addInitScript(() => {
  window.__qaTools={};
  Object.defineProperty(document,'modelContext',{configurable:true,value:{registerTool(tool){window.__qaTools[tool.name]=tool; return Promise.resolve();}}});
});
await context.tracing.start({screenshots:true,snapshots:true});
const page = await context.newPage();
const errors=[];
page.on('pageerror',e=>errors.push({type:'pageerror',message:e.message}));
page.on('console',m=>{if(m.type()==='error') errors.push({type:'console',message:m.text()});});
page.on('response',r=>{if(r.status()>=400) errors.push({type:'http',url:r.url(),status:r.status()});});
page.on('requestfailed',r=>{if(r.failure()?.errorText!=='net::ERR_ABORTED')errors.push({type:'request',url:r.url(),message:r.failure()?.errorText});});
const identity={version:browser.version(),mode:process.argv.includes('--headed')?'headed':'headless',channel:process.argv.includes('--headed')?'chrome':'managed chromium',viewport:{width:1920,height:1400}};
const results=[];
const shots=[];
const waitForFrame=async(target,atLeast=false)=>{
  const deadline=Date.now()+15000;
  while(Date.now()<deadline){
    const state=await page.evaluate(()=>window.__qaTools.get_playback_state.execute({}));
    if(atLeast?state.currentFrame>=target:state.currentFrame===target)return state;
    await page.waitForTimeout(80);
  }
  throw new Error(`Studio did not reach frame ${target}`);
};
try {
  await page.goto('http://localhost:3000/Video42-FullMaster',{waitUntil:'networkidle',timeout:60000});
  await page.waitForFunction(()=>window.__qaTools?.seek_to_frame);
  await page.evaluate(()=>document.fonts.ready);
  const {verifySourceMap}=await import('../../qa-agent/studio.mjs');
  identity.source=await verifySourceMap(page);
  identity.server=await page.evaluate(()=>({cwd:window.remotion_cwd,version:window.remotion_version}));
  await page.evaluate(()=>window.__qaTools.mute.execute({}));
  const samples=new Map();
  const add=(frame,name,screenshot=false)=>{
    frame=Math.max(0,Math.min(manifest.totalFrames-1,frame));
    const existing=samples.get(frame);
    samples.set(frame,{frame,name,screenshot:screenshot||existing?.screenshot});
  };
  for(const clip of manifest.clips){
    add(clip.startFrame,`${clip.id}-start`,true);
    add(clip.endFrame-1,`${clip.id}-end`,true);
    add(clip.startFrame+Math.floor(clip.durationFrames/2),`${clip.id}-middle`,true);
    for(const delta of [-6,-1,0,1,6,15])add(clip.startFrame+delta,`${clip.id}-boundary-${delta}`,true);
    for(const cue of clip.cues){
      const frame=clip.startFrame+Math.round(clip.leadInSec*30)+Math.round(cue.atSec*30);
      for(const delta of [-1,8,24,40,60]) if(frame+delta<clip.endFrame)add(frame+delta,`${clip.id}-${cue.id}-${delta}`,delta===24);
    }
  }
  for(const delta of [0,8,18,135,269])add(manifest.narrationEndFrame+delta,`endscreen-${delta}`,true);
  let i=0;
  for(const sample of [...samples.values()].filter(s=>!process.argv.includes('--header')||/-(start|middle|end)$/.test(s.name)||s.name.startsWith('endscreen')).sort((a,b)=>a.frame-b.frame)){
    await page.evaluate(frame=>window.__qaTools.seek_to_frame.execute({frame}),sample.frame);
    await waitForFrame(sample.frame);
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    const audit=await page.evaluate(()=>{
      const container=document.querySelector('.remotion-studio-composition-container');
      const root=[...container.querySelectorAll('div')].find(el=>el.style.width==='1920px'&&el.style.height==='1080px'&&el.style.backgroundColor);
      if(!root)throw new Error('Composition root not found');
      const rr=root.getBoundingClientRect(); const scale=rr.width/1920;
      const rect=r=>({x:+((r.x-rr.x)/scale).toFixed(2),y:+((r.y-rr.y)/scale).toFixed(2),w:+(r.width/scale).toFixed(2),h:+(r.height/scale).toFixed(2)});
      const visible=el=>{let opacity=1;for(let p=el;p&&p!==container;p=p.parentElement){const s=getComputedStyle(p);if(s.display==='none'||s.visibility==='hidden')return false;opacity*=Number(s.opacity);}return opacity>.12;};
      const texts=[];
      const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
      while(walker.nextNode()){
        const node=walker.currentNode;const text=node.textContent.trim();const el=node.parentElement;
        if(!text||!visible(el)||['STYLE','SCRIPT'].includes(el.tagName))continue;
        const range=document.createRange();range.selectNodeContents(node);
        const bounds=rect(range.getBoundingClientRect());
        if(!bounds.w||!bounds.h)continue;
        const fontSize=parseFloat(getComputedStyle(el).fontSize);
        const words=(text.match(/[\p{L}\p{N}]+(?:[â€™'._:/-][\p{L}\p{N}]+)*/gu)||[]).length;
        const containment=[];
        for(let p=el;p&&p!==root;p=p.parentElement){
          const css=getComputedStyle(p);const pr=rect(p.getBoundingClientRect());
          if((parseFloat(css.borderTopWidth)>0||css.overflow==='hidden')&&pr.w>0&&pr.h>0){
            if(bounds.x<pr.x-2||bounds.x+bounds.w>pr.x+pr.w+2||bounds.y<pr.y-2||bounds.y+bounds.h>pr.y+pr.h+2) containment.push({tag:p.tagName,rect:pr,overflow:css.overflow});
          }
        }
        texts.push({text,words,fontSize,rect:bounds,example:Boolean(el.closest('[data-text-role="example"]')),containment});
      }
      const overlaps=[];
      for(let a=0;a<texts.length;a++)for(let b=a+1;b<texts.length;b++){
        const x=texts[a].rect,y=texts[b].rect;
        const w=Math.min(x.x+x.w,y.x+y.w)-Math.max(x.x,y.x);
        const h=Math.min(x.y+x.h,y.y+y.h)-Math.max(x.y,y.y);
        if(w>4&&h>4)overlaps.push([texts[a].text,texts[b].text]);
      }
      const camera=root.querySelector('[data-qa="focus-camera"]');
      return {texts,overlaps,camera:camera?.style.transform||null};
    });
    results.push({...sample,...audit});
    if(sample.screenshot){
      const filename=`frame-${String(sample.frame).padStart(5,'0')}.png`;
      await page.locator('.remotion-studio-composition-container').screenshot({path:path.join(out,filename)});
      shots.push({...sample,filename});
    }
    if(++i%50===0)console.log(`Audited ${i}/${samples.size} frames`);
  }
  // Observe actual playback over chapter/clip transitions, not just static seeks.
  const playback=[];
  for(const clip of manifest.clips){
    const start=Math.max(0,clip.startFrame-8);
    await page.evaluate(frame=>window.__qaTools.seek_to_frame.execute({frame}),start);
    await waitForFrame(start);
    await page.evaluate(()=>window.__qaTools.play.execute({}));
    await waitForFrame(Math.min(manifest.totalFrames-1,clip.startFrame+24),true);
    await page.evaluate(()=>window.__qaTools.pause.execute({}));
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(r)));
    playback.push({boundary:clip.startFrame,observed:await page.evaluate(()=>window.__qaTools.get_playback_state.execute({}))});
  }
  await writeFile(path.join(out,'playback.json'),JSON.stringify(playback,null,2));
  // Reproduce the video canvas at actual phone widths, rather than shrinking Studio's menus.
  const mobile=[];
  for(const chapter of manifest.chapters){
    const frame=chapter.startFrame+Math.floor(chapter.durationFrames*.6);
    await page.evaluate(frame=>window.__qaTools.seek_to_frame.execute({frame}),frame);
    await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
    for(const width of [360,390]){
      const mobileStyle=await page.addStyleTag({content:`.remotion-studio-composition-container{width:${width}px!important;height:${width*1080/1920}px!important}.remotion-studio-composition-container>div{transform:scale(${width/1920})!important}`});
      const filename=`phone-${width}-${chapter.chapter.replaceAll(' ','-')}.png`;
      await page.locator('.remotion-studio-composition-container').screenshot({path:path.join(out,filename)});
      const rect=await page.locator('.remotion-studio-composition-container').boundingBox();
      mobile.push({frame,width,filename,actualRect:rect});
      await mobileStyle.evaluate(el=>el.remove());
    }
  }
  await writeFile(path.join(out,'mobile.json'),JSON.stringify(mobile,null,2));
  const uniqueOverlaps=[...new Set(results.flatMap(r=>r.overlaps.map(x=>x.join(' / '))))];
  const uniqueOverflow=[...new Set(results.flatMap(r=>r.texts.filter(t=>t.containment.length).map(t=>t.text)))];
  const longAnchors=[...new Set(results.flatMap(r=>r.texts.filter(t=>t.words>6&&!t.example).map(t=>`${t.words}: ${t.text}`)))];
  const belowFontFloor=[...new Set(results.flatMap(r=>r.texts.filter(t=>t.fontSize<18).map(t=>`${t.fontSize}: ${t.text}`)))];
  const summary={browserErrors:errors,uniqueOverlaps,uniqueOverflow,longAnchors,belowFontFloor};
  const passed=Object.values(summary).every(items=>items.length===0);
  await writeFile(path.join(out,'report.json'),JSON.stringify({label,identity,passed,summary,samples:results.length,results,shots,limits:['Visual inspection still required','Playback observed at 22 clip boundaries, not continuously for the full video','Playback muted; no audio audition','Timing validator checks measured manifest, not a new transcription']},null,2));
  const byChapter=[...manifest.chapters.map(ch=>({name:ch.chapter,start:ch.startFrame,end:ch.endFrame})),{name:'ENDSCREEN',start:manifest.narrationEndFrame,end:manifest.totalFrames}];
  for(const ch of byChapter){
    const selected=shots.filter(s=>s.frame>=ch.start&&s.frame<ch.end);
    const html=`<html><body style="margin:0;background:#101827;color:white;font:16px Arial"><h2>${ch.name} â€” ${label}</h2><div style="display:grid;grid-template-columns:repeat(3,640px);gap:8px">${selected.map(s=>`<div><img width="640" src="${s.filename}"><div>${s.frame} / ${(s.frame/30).toFixed(2)}s â€” ${s.name}</div></div>`).join('')}</div></body></html>`;
    await writeFile(path.join(out,`${ch.name.replaceAll(' ','-')}.html`),html);
  }
  console.log(JSON.stringify({out,passed,samples:results.length,shots:shots.length,...summary},null,2));
  if(!passed)process.exitCode=1;
} finally {
  await context.tracing.stop({path:path.join(out,'trace.zip')});
  await browser.close();
}

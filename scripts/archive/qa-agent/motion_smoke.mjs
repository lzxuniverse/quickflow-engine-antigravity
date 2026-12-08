import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {ROOT,fingerprint} from '../../qa-agent/fingerprint.mjs';
import {SELECTOR,installBridge,call,seek,waitFrame} from '../../qa-agent/studio.mjs';
const name=process.argv[2],headed=name==='google-chrome-headed';
if(!['google-chrome-headed','chromium-headless'].includes(name))throw new Error('Choose a verified browser');
const out=path.join(ROOT,'out/qa-agent-init/2026-12-05',name,'motion');await mkdir(out,{recursive:true});
const baseline=await fingerprint();
const browser=await chromium.launch({...(headed?{channel:'chrome'}:{}),headless:!headed});
const context=await browser.newContext({viewport:{width:1600,height:1100},deviceScaleFactor:1});await installBridge(context);
await context.tracing.start({screenshots:true,snapshots:true});
const page=await context.newPage(),samples=[];
try{
  await page.goto('http://localhost:3000/Video42-FullMaster',{waitUntil:'networkidle'});await page.waitForFunction(()=>Boolean(window.__qaTools?.seek_to_frame));await page.evaluate(()=>document.fonts.ready);
  await call(page,'mute');await seek(page,13507);await call(page,'play');
  for(const target of [13516,13535,13551,13569,13587,13605,13627]){
    await waitFrame(page,target,true);
    const before=await call(page,'get_playback_state');
    const packets=await page.locator(SELECTOR).evaluate(root=>[...root.querySelectorAll('svg g[transform]')].filter(g=>g.querySelector('circle[r="8"]')).map(g=>({transform:g.getAttribute('transform'),color:g.querySelector('circle[r="8"]').getAttribute('fill')})));
    const screenshot=`sample-${target}.png`;await page.locator(SELECTOR).screenshot({path:path.join(out,screenshot)});
    const after=await call(page,'get_playback_state');samples.push({target,observedBefore:before.currentFrame,observedAfter:after.currentFrame,playing:before.playing,packets,screenshot});
  }
  await call(page,'pause');const final=await fingerprint();
  const report={status:final.revision===baseline.revision?'PASS':'BLOCKED',browser:name,version:browser.version(),headless:!headed,revision:baseline.revision,samples,method:'Screenshots sampled during actual continuous preview playback, not static seeks',audio:'Muted; no audition',fullVideoPlayback:false};
  await writeFile(path.join(out,'report.json'),JSON.stringify(report,null,2));console.log(JSON.stringify({browser:name,status:report.status,samples:samples.length}));
}finally{await context.tracing.stop({path:path.join(out,'trace.zip')});await browser.close();}

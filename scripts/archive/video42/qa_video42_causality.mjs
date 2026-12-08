import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readFile,writeFile} from 'node:fs/promises';
const manifest=JSON.parse(await readFile('public/video42/manifest.json','utf8'));
const cue=(id,name)=>{const c=manifest.clips.find(c=>c.id===id);return c.startFrame+Math.round(c.leadInSec*30)+Math.round(c.cues.find(q=>q.id===name).atSec*30);};
const target=`qa/Video42/resume/causal-${process.argv.includes('--headed')?'chrome':'chromium'}`;
await (await import('node:fs/promises')).mkdir(target,{recursive:true});
const browser=await chromium.launch({...(process.argv.includes('--headed')?{channel:'chrome'}:{}),headless:!process.argv.includes('--headed')});
const context=await browser.newContext({viewport:{width:1600,height:1100}});
await context.addInitScript(()=>{window.__qaTools={};Object.defineProperty(document,'modelContext',{value:{registerTool(tool){window.__qaTools[tool.name]=tool;return Promise.resolve();}}});});
await context.tracing.start({screenshots:true,snapshots:true});
const page=await context.newPage();
const errors=[];
page.on('pageerror',e=>errors.push(e.message));
page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});
const windows=[
  ['callout-handoff',cue('c01_02_standard','no_cloud')-14,cue('c01_02_standard','no_cloud')+90],
  ['server-focus',cue('c02_02_servers','ordinary_software')-8,cue('c02_02_servers','ordinary_software')+80],
  ['file-reference-return',cue('c03_03_parallel_reads','file_reference')-8,cue('c03_03_parallel_reads','file_reference')+40],
  ['calendar-return',cue('c03_03_parallel_reads','meanwhile')-8,cue('c03_03_parallel_reads','meanwhile')+40],
  ['invoice-contents-return',cue('c03_04_read_and_reason','returns_contents')-8,cue('c03_04_read_and_reason','returns_contents')+40],
  ['draft-saved',cue('c03_05_prepare_draft','response_back')-8,cue('c03_05_prepare_draft','response_back')+40],
  ['reminder-closeup',cue('c03_06_answer','summarizes')-8,cue('c03_06_answer','summarizes')+40],
  ['approval-denied',cue('c05_01_approval','application_rule')-8,cue('c05_01_approval','application_rule')+40],
  ['wrong-server-denied',cue('c05_02_authorization','must_check')-8,cue('c05_02_authorization','must_check')+60],
  ['backend-focus',cue('c05_02_authorization','drive_boundary')-8,cue('c05_02_authorization','drive_boundary')+105],
  ['end-screen-entry',manifest.narrationEndFrame-8,manifest.narrationEndFrame+40],
];
const observed=[];
const checks=[];
try{
  await page.goto('http://localhost:3000/Video42-FullMaster',{waitUntil:'networkidle'});
  await page.waitForFunction(()=>window.__qaTools?.seek_to_frame);
  await page.evaluate(()=>window.__qaTools.mute.execute({}));
  const seek=async(frame)=>{
    await page.evaluate(frame=>window.__qaTools.seek_to_frame.execute({frame}),frame);
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
    return page.locator('.remotion-studio-composition-container').innerText();
  };
  const stateChecks=[
    ['file-reference','c03_03_parallel_reads','file_reference',30,'Found: Acme_4092.pdf'],
    ['invoice-content','c03_04_read_and_reason','returns_contents',28,'Returned: #4092'],
    ['draft-store','c03_05_prepare_draft','response_back',30,'Saved: draft-demo-01'],
    ['wrong-server','c05_02_authorization','must_check',48,'ACCESS DENIED'],
  ];
  for(const [name,id,key,travel,text] of stateChecks){
    const frame=cue(id,key);
    assert.ok(!(await seek(frame+travel-1)).includes(text),`${name}: result appeared before arrival`);
    assert.ok((await seek(frame+travel+1)).includes(text),`${name}: result missing after arrival`);
    checks.push({name,before:frame+travel-1,after:frame+travel+1,passed:true});
  }
  const cloudCue=cue('c01_02_standard','no_cloud');
  for(const delta of [-6,-1,0,8,24,60,85]){
    const text=await seek(cloudCue+delta);
    assert.ok(!(text.includes('ANALOGY: USB-C')&&text.includes('Mandatory “MCP Cloud”?')),'Cloud and USB-C callouts overlap');
  }
  checks.push({name:'callout-exclusivity',passed:true});
  for(const [name,start,end] of windows){
    await seek(start);
    await page.evaluate(()=>window.__qaTools.play.execute({}));
    const deadline=Date.now()+15000;
    let playbackFrame=start;
    while(playbackFrame<end&&Date.now()<deadline){
      await page.waitForTimeout(100);
      playbackFrame=(await page.evaluate(()=>window.__qaTools.get_playback_state.execute({}))).currentFrame;
    }
    assert.ok(playbackFrame>=end,`${name}: playback did not reach ${end}, stopped at ${playbackFrame}`);
    await page.evaluate(()=>window.__qaTools.pause.execute({}));
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(r)));
    const state=await page.evaluate(()=>window.__qaTools.get_playback_state.execute({}));
    assert.ok(state.currentFrame>=end,`${name}: preview did not stay at the observed frame`);
    await page.locator('.remotion-studio-composition-container').screenshot({path:`qa/Video42/resume/causal-${process.argv.includes('--headed')?'chrome':'chromium'}/motion-${name}.png`});
    observed.push({name,start,end,observedEnd:state.currentFrame,muted:state.muted});
    console.log(`Observed ${name}: ${start}–${state.currentFrame}`);
  }
  assert.deepEqual(errors,[]);
  await writeFile(`${target}/motion-report.json`,JSON.stringify({passed:true,checks,observed,errors,audioAudition:false,fullContinuousPlayback:false},null,2));
}finally{
  await context.tracing.stop({path:`${target}/motion-trace.zip`});
  await browser.close();
}

import assert from 'node:assert/strict';
import {chromium} from 'playwright';
import {mkdir,mkdtemp,readFile,writeFile} from 'node:fs/promises';
import path from 'node:path';
import {ROOT,fingerprint,sha256} from '../../qa-agent/fingerprint.mjs';
import {SELECTOR,installBridge,call,waitFrame,seek,geometry,verifySourceMap,detectorSelfTest,comparePng} from '../../qa-agent/studio.mjs';
const browserName=process.argv[2];
assert.ok(['chromium-headless','google-chrome-headed'].includes(browserName));
const headed=browserName==='google-chrome-headed';
const out=path.join(ROOT,'out/qa-agent-init/2026-12-05',browserName);
await mkdir(out,{recursive:true});
try{const previous=await readFile(path.join(out,'report.json'));await writeFile(path.join(out,`previous-attempt-${Date.now()}.json`),previous);}catch(error){if(error.code!=='ENOENT')throw error;}
const before=await fingerprint();
const manifest=JSON.parse(await readFile(path.join(ROOT,'public/video42/manifest.json'),'utf8'));
const frames=[0,400,1545,4204,7308,8981,11193,13477,13935,16050,17229];
let phase='actual-preview';
const events={console:[],http:[],requests:[],pageErrors:[]};
const report={browser:browserName,mode:headed?'headed':'headless',channel:headed?'chrome':'Playwright default managed Chromium headless shell',status:'NOT_CHECKED',composition:'Video42-FullMaster',viewport:{width:1600,height:1100},deviceScaleFactor:1,revision:before.revision,initializationOnly:true,episodeAcceptance:'NOT_CHECKED',audioAudition:'BLOCKED: no verified agent listening interface',fullContinuousPlayback:false,frames:[],mobile:[],playback:[],events};
report.harnessSha256={};for(const file of ['browser_smoke.mjs','studio.mjs','fingerprint.mjs'])report.harnessSha256[file]=sha256(await readFile(path.join(import.meta.dirname,file)));
let browser,context;
try{
  browser=await chromium.launch({...(headed?{channel:'chrome'}:{}),headless:!headed,timeout:30000});
  context=await browser.newContext({viewport:report.viewport,deviceScaleFactor:1});
  report.version=browser.version();
  report.launch={profileKind:'Fresh Playwright-launched temporary browser profile plus isolated nonpersistent BrowserContext',implementationEvidence:'Installed playwright-core coreBundle.js creates playwright_${browserName}dev_profile-* with mkdtemp when no userDataDir is supplied',headless:!headed,channel:headed?'chrome':'Playwright managed default'};
  const initialStorage=await context.storageState();assert.deepEqual(initialStorage,{cookies:[],origins:[]});report.launch.initialStorageEmpty=true;
  await installBridge(context);
  await context.tracing.start({screenshots:true,snapshots:true,sources:true});
  // Use our own page; Chrome may still navigate its initial first-run tab.
  const page=await context.newPage();
  page.on('console',m=>{if(['error','warning'].includes(m.type()))events.console.push({phase,type:m.type(),text:m.text()});});
  page.on('response',r=>{if(r.status()>=400)events.http.push({phase,url:r.url(),status:r.status()});});
  page.on('requestfailed',r=>events.requests.push({phase,url:r.url(),error:r.failure()?.errorText}));
  page.on('pageerror',e=>events.pageErrors.push({phase,error:e.message}));
  const cdp=await context.newCDPSession(page);await cdp.send('Network.enable');await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
  report.browserIdentity=await cdp.send('Browser.getVersion');
  try{report.launch.commandLine=await cdp.send('Browser.getBrowserCommandLine');}catch(error){report.launch.commandLineObservation={status:'NOT_CHECKED',reason:error.message};}
  if(headed){assert.ok(report.browserIdentity.product.startsWith('Chrome/'));assert.ok(!report.browserIdentity.userAgent.includes('HeadlessChrome'));}
  await page.goto('http://localhost:3000/Video42-FullMaster',{waitUntil:'networkidle',timeout:60000});
  await page.waitForFunction(()=>Boolean(window.__qaTools?.seek_to_frame));
  await page.evaluate(()=>document.fonts.ready);
  report.server=await page.evaluate(()=>({cwd:window.remotion_cwd,remotion:window.remotion_version,staticBase:window.remotion_staticBase,userAgent:navigator.userAgent}));
  assert.equal(path.resolve(report.server.cwd).toLowerCase(),ROOT.toLowerCase());
  const state=await call(page,'get_playback_state');assert.equal(state.currentContent.compositionId,report.composition);assert.equal(state.durationInFrames,manifest.totalFrames);assert.equal(state.fps,30);
  report.compositions=await call(page,'get_compositions');
  report.sourceBeforeReload=await verifySourceMap(page);
  const assets=[...new Set([...manifest.clips.map(c=>c.src),...Object.values(manifest.sfx),'video42/sfx/sfx_armor_chapter_lock.wav','video42/sfx/sfx_armor_clip_snap.wav','video42/sfx/sfx_endscreen_bed.wav'])];
  report.assets=[];
  for(const asset of assets){const url=new URL(`${report.server.staticBase.replace(/\/$/,'')}/${asset}`,'http://localhost:3000').href;const response=await page.request.head(url);assert.equal(response.status(),200,asset);report.assets.push({asset,url,status:response.status()});}
  await call(page,'mute');
  for(const frame of frames){
    await seek(page,frame);
    const measured=await geometry(page);
    assert.equal((await call(page,'get_playback_state')).currentFrame,frame);
    const active=manifest.clips.find(c=>frame>=c.startFrame&&frame<c.endFrame);
    if(active)assert.ok((await page.locator(SELECTOR).innerText()).includes(active.header),'Displayed header must match requested frame/clip');
    const filename=`frame-${String(frame).padStart(5,'0')}.png`;
    await page.locator(SELECTOR).screenshot({path:path.join(out,filename)});
    report.frames.push({frame,seconds:frame/30,activeClip:active?.id||'EndScreen',screenshot:filename,displayedFrameVerified:true,geometry:measured});
  }
  // Seek order regression, pixel-level repeatability within the same browser.
  await seek(page,4204);const firstGeometry=await geometry(page);const first=await page.locator(SELECTOR).screenshot();await seek(page,8981);await seek(page,4204);const repeatedGeometry=await geometry(page);const repeated=await page.locator(SELECTOR).screenshot();
  await writeFile(path.join(out,'determinism-first.png'),first);await writeFile(path.join(out,'determinism-repeated.png'),repeated);
  const visibleGeometry=value=>({texts:value.texts,overlaps:value.overlaps,missingImages:value.missingImages,camera:value.camera.filter(c=>c.rect.width>0&&c.rect.height>0)});
  const geometryEqual=JSON.stringify(visibleGeometry(firstGeometry))===JSON.stringify(visibleGeometry(repeatedGeometry));
  const pixels=await comparePng(page,first,repeated);
  report.seekOrderDeterminism={status:pixels.sameDimensions&&pixels.changedPixels===0?'PASS':'NOT_CHECKED',frame:4204,firstSha256:sha256(first),repeatedSha256:sha256(repeated),geometryEqual,pixels,note:'Initialization verifies exact seeking and identical visible geometry. Any decoded-pixel variation remains an unresolved episode engineering review signal, even if not visually distinguishable; no raster tolerance is used to certify determinism. Hidden zero-size suspended sequences are not visible pixels.'};
  await writeFile(path.join(out,'seek-order-geometry.json'),JSON.stringify({first:firstGeometry,repeated:repeatedGeometry},null,2));
  assert.ok(geometryEqual,'Exact seeking must reproduce the same visible composition geometry');
  report.geometryDetectorSelfTest=await detectorSelfTest(page);
  phase='synthetic-detector-self-test';
  await page.route('**/qa-agent-deliberately-missing-asset.txt',route=>route.fulfill({status:404,contentType:'text/plain',body:'QA synthetic missing-asset fixture'}));
  const fixtureResponse=page.waitForResponse(r=>r.url().endsWith('/qa-agent-deliberately-missing-asset.txt')&&r.status()===404);
  await page.evaluate(async()=>{console.error('QA_SYNTHETIC_CONSOLE_TEST');await fetch('/qa-agent-deliberately-missing-asset.txt');});
  await fixtureResponse;
  assert.ok(events.console.some(e=>e.phase===phase&&e.text.includes('QA_SYNTHETIC_CONSOLE_TEST')));
  assert.ok(events.http.some(e=>e.phase===phase&&e.status===404));
  report.consoleNetworkDetectorSelfTest={status:'PASS',synthetic404Detected:true,syntheticConsoleDetected:true};
  await page.unroute('**/qa-agent-deliberately-missing-asset.txt');
  phase='actual-preview';
  // Actual composition image widths, not the editor viewport width.
  for(const width of [360,390]){
    await seek(page,13935);
    const style=await page.addStyleTag({content:`${SELECTOR}{width:${width}px!important;height:${width*1080/1920}px!important}${SELECTOR}>div{transform:scale(${width/1920})!important}`});
    const box=await page.locator(SELECTOR).boundingBox();assert.ok(Math.abs(box.width-width)<.1);
    const filename=`phone-${width}.png`;await page.locator(SELECTOR).screenshot({path:path.join(out,filename)});
    report.mobile.push({width,actualRect:box,frame:13935,screenshot:filename});await style.evaluate(el=>el.remove());
  }
  // Reload and compare compiled originals against current disk sources again.
  await page.reload({waitUntil:'networkidle',timeout:60000});await page.waitForFunction(()=>Boolean(window.__qaTools?.seek_to_frame));await page.evaluate(()=>document.fonts.ready);
  report.sourceAfterReload=await verifySourceMap(page);
  await seek(page,400);await page.locator(SELECTOR).screenshot();
  assert.equal(report.sourceBeforeReload.sourceMapSha256,report.sourceAfterReload.sourceMapSha256,'Unexpected compiled revision change during smoke test');
  await cdp.send('DOM.enable');await cdp.send('CSS.enable');const documentNode=await cdp.send('DOM.getDocument');const node=await cdp.send('DOM.querySelector',{nodeId:documentNode.root.nodeId,selector:`${SELECTOR} [style*="background-clip"]`});assert.ok(node.nodeId,'Header font target must exist');report.actualFonts=await cdp.send('CSS.getPlatformFontsForNode',{nodeId:node.nodeId});assert.ok(report.actualFonts.fonts.length,'Actual rendered font must be observable');
  // Trusted user gesture enables normal audio playback; no autoplay/security flags.
  await seek(page,0);await page.locator(SELECTOR).click({position:{x:5,y:5}});await call(page,'unmute');await call(page,'set_volume',{volume:.15});
  for(const [name,start,end] of [['audio-playback',0,65],['reminder-transition',8949,9001],['backend-transition',13507,13627]]){
    await seek(page,start);
    const audioBefore=await page.evaluate(()=>[...document.querySelectorAll('audio')].map(a=>({src:a.currentSrc,currentTime:a.currentTime,paused:a.paused,muted:a.muted})));
    await call(page,'play');await waitFrame(page,end,true);
    const whilePlaying=await page.evaluate(()=>({contexts:window.__qaAudioContexts.map(c=>({state:c.state,currentTime:c.currentTime})),media:[...document.querySelectorAll('audio')].map(a=>({src:a.currentSrc,currentTime:a.currentTime,paused:a.paused,muted:a.muted,readyState:a.readyState,error:a.error?.message}))}));
    await call(page,'pause');
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(r)));
    const stopped=await call(page,'get_playback_state');assert.ok(stopped.currentFrame>=end);assert.equal(stopped.playing,false);
    report.playback.push({name,start,requestedEnd:end,observedEnd:stopped.currentFrame,muted:stopped.muted,audioBefore,whilePlaying});
  }
  report.audioPlayback=await page.evaluate(()=>({contexts:window.__qaAudioContexts.map(c=>({state:c.state,sampleRate:c.sampleRate,currentTime:c.currentTime})),starts:window.__qaAudioStarts,media:[...document.querySelectorAll('audio')].map(a=>({src:a.currentSrc,readyState:a.readyState,currentTime:a.currentTime,paused:a.paused,muted:a.muted,error:a.error?.message}))}));
  report.audioPlayback.status=report.playback.some(p=>!p.muted&&p.whilePlaying.media.some(a=>!a.paused&&!a.muted&&!a.error&&a.readyState>=2&&a.currentTime>(p.audioBefore.find(b=>b.src===a.src)?.currentTime??0)+.2))?'PASS':'NOT_CHECKED';
  report.audioPlayback.note='Technical playback evidence only; no agent audio audition claim';
  await page.locator(SELECTOR).screenshot({path:path.join(out,'after-playback.png')});
  const actualErrors=[...events.console.filter(e=>e.phase==='actual-preview'&&e.type==='error'),...events.http.filter(e=>e.phase==='actual-preview'),...events.requests.filter(e=>e.phase==='actual-preview'&&e.error!=='net::ERR_ABORTED'),...events.pageErrors];
  report.actualErrors=actualErrors;assert.deepEqual(actualErrors,[],'Actual preview errors must be investigated');
  const after=await fingerprint();assert.equal(after.revision,before.revision,'Candidate was modified during smoke test');
  report.finalRevision=after.revision;report.status='PASS';
}catch(error){report.status=browser?'FAIL':'BLOCKED';report.failure=error.stack;process.exitCode=1;}
finally{
  if(context)try{await context.tracing.stop({path:path.join(out,'trace.zip')});}catch(error){report.traceError=error.message;}
  if(browser)await browser.close();
  await writeFile(path.join(out,'report.json'),JSON.stringify(report,null,2));
  console.log(JSON.stringify({browser:browserName,status:report.status,version:report.version,frames:report.frames.length,mobile:report.mobile.length,playback:report.playback.length,audioPlayback:report.audioPlayback?.status,failure:report.failure,output:out},null,2));
}

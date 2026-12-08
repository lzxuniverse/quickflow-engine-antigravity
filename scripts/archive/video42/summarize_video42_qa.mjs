import {readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {chromium} from 'playwright';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
const base=path.resolve('out/qa-video42');
const report=JSON.parse(await readFile(path.join(base,'verified/report.json'),'utf8'));
const motion=JSON.parse(await readFile(path.join(base,'final/motion-report.json'),'utf8'));
const playback=JSON.parse(await readFile(path.join(base,'verified/playback.json'),'utf8'));
if(!report.passed||!motion.passed||playback.some(item=>item.observed.currentFrame<item.boundary+24))throw new Error('QA evidence is incomplete');
const sourceFiles=['src/brand/tokens.ts','src/components/video42/SceneFrame.tsx','src/components/video42/VisualPrimitives.tsx','src/scenes/video42/Chapter01_SharedStandard.tsx','src/scenes/video42/Chapter02_Architecture.tsx','src/scenes/video42/Chapter03_RequestTrace.tsx','src/scenes/video42/Chapter04_Primitives.tsx','src/scenes/video42/Chapter05_Permissions.tsx','src/scenes/video42/AuthorizationFocus.tsx','src/scenes/video42/Chapter06_Takeaway.tsx','src/scenes/video42/EndScreenLayout.tsx','src/timing/resolveCues.ts','public/video42/manifest.json','src/data/video42Manifest.ts','package-lock.json'];
const hashes={};for(const file of sourceFiles)hashes[file]=createHash('sha256').update(await readFile(file)).digest('hex');
const summary={
  video:42,composition:'Video42-FullMaster',preview:'http://localhost:3000/Video42-FullMaster',durationSeconds:578.8,
  status:'Preview visual/technical QA passed within the documented coverage',
  staticFrames:report.samples,screenshots:report.shots.length,chapterClipBoundariesPlayed:playback.length,
  criticalMotionWindowsPlayed:motion.observed.length,causalAndCalloutAssertions:motion.checks,
  issuesRemainingInSampledChecks:report.summary,
  checks:{typescript:'npx tsc --noEmit: passed',timing:'python scripts/validate_video42_timing.py: passed',manifestMirror:'matched',narrationFiles:'22 WAVs match manifest durations, 48 kHz stereo',phoneWidths:[360,390],endScreenBed:{durationSeconds:9,integratedLufs:-27,truePeakDbfs:-17.3,method:'FFmpeg ebur128=peak=true'},rendererGuard:'4.0.547, both task.kill calls protected'},
  fixes:['Fit overflowing badges; wrap resource caveats','Restore 700px stage and safe camera bounds','Separate nested Host columns and widen labeled connector gaps','Shorten visual anchors; preserve example objects','Wait for response packet arrival before updating facts, saved draft and access denial','Correct request/response packet direction and colors','Use larger server/backend and authorization focused views for phone readability','Increase draft close-up and blueprint typography','Keep USB-C/cloud callouts exclusive and give cloud card readable hold time','Keep end-screen background opaque','Fail on missing cues; validate manifest mirror, WAV metadata and caption intervals','Resolve Studio inert warning through React 19; pin Remotion 4.0.547 and preserve Windows workaround'],
  reviewAt:[{time:'01:20–01:28',reason:'USB-C/cloud handoff'},{time:'02:01–02:20',reason:'Server/backend focused view'},{time:'03:44–04:10',reason:'File and invoice response arrivals'},{time:'04:42–05:08',reason:'Saved draft and enlarged reminder payoff'},{time:'05:47–06:13',reason:'Permission badge and resource caveats'},{time:'07:27–07:44',reason:'Token denial and backend focused view'},{time:'08:53–09:08',reason:'Enlarged blueprint cards'},{time:'09:30–09:39',reason:'End screen'}],
  limits:['No full MP4 render was run','No audio audition','No continuous playback of the entire 9m38.8s video','Overall final mix loudness, encode quality and post-render synchronization remain unchecked','Cue provenance uses existing measured manifest; no new TTS transcription was generated','Sampled DOM checks and visual review do not prove every possible intermediate frame is defect-free'],
  evidence:{static:'verified/report.json',clipPlayback:'verified/playback.json',motion:'final/motion-report.json',trace:'verified/trace.zip',motionTrace:'final/motion-trace.zip'},sourceSha256:hashes,
};
await writeFile(path.join(base,'review-summary.json'),JSON.stringify(summary,null,2));
// Keep earlier runs as history, clearly mark their superseded playback checks.
for(const label of ['baseline','pass-1','pass-2','final']){
  const filename=path.join(base,label,'report.json');
  const historical=JSON.parse(await readFile(filename,'utf8'));
  historical.supersededBy='../verified/report.json';
  historical.playbackNote='Early playback waits did not prove frame advancement; use verified/playback.json and final/motion-report.json. Static captures remain historical evidence.';
  if(historical.limits)historical.limits=historical.limits.filter(item=>!item.startsWith('Playback observed'));
  await writeFile(filename,JSON.stringify(historical,null,2));
}
const frames=[0,2591,4204,7308,8981,10411,11193,13935,16050,17229];
const html=`<!doctype html><html><head><title>Video 42 QA review</title></head><body style="margin:0;padding:12px;background:#101827;color:white;font:18px Arial"><h1>Video #42 — Preview QA</h1><p>567 frames checked • 22 clip boundaries played • 11 critical motion windows • no MP4 render</p><div style="display:grid;grid-template-columns:repeat(2,640px);gap:12px">${frames.map(frame=>`<figure style="margin:0"><img width="640" src="verified/frame-${String(frame).padStart(5,'0')}.png"><figcaption>${Math.floor(frame/1800)}:${String(Math.floor(frame/30)%60).padStart(2,'0')} • frame ${frame}</figcaption></figure>`).join('')}</div><p>Audio audition and full continuous playback were not performed.</p></body></html>`;
await writeFile(path.join(base,'review.html'),html);
const browser=await chromium.launch();
try{const page=await browser.newPage({viewport:{width:1320,height:900}});await page.goto(pathToFileURL(path.join(base,'review.html')).href);await page.screenshot({path:path.join(base,'review.png'),fullPage:true});}finally{await browser.close();}
console.log(JSON.stringify({passed:true,summary:path.join(base,'review-summary.json'),review:path.join(base,'review.png')}));

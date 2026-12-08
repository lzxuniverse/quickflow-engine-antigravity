import {chromium} from 'playwright';
import {mkdir,writeFile} from 'node:fs/promises';
const out='out/qa-agent-init/2026-12-05';
await mkdir(out,{recursive:true});
for(const spec of [{name:'chromium-headless',options:{headless:true}},{name:'google-chrome-headed',options:{channel:'chrome',headless:false}}]){
  let browser;
  try{
    browser=await chromium.launch({...spec.options,timeout:30000});
    const context=await browser.newContext({viewport:{width:1600,height:1100}});
    await context.addInitScript(()=>{window.__qaTools={};Object.defineProperty(document,'modelContext',{configurable:true,value:{registerTool(tool){window.__qaTools[tool.name]=tool;return Promise.resolve();}}});});
    const page=await context.newPage();
    await page.goto('http://localhost:3000/Video42-FullMaster',{waitUntil:'networkidle',timeout:60000});
    await page.waitForFunction(()=>Boolean(window.__qaTools?.get_playback_state));
    const result=await page.evaluate(()=>{
      const key=Object.keys(window).find(k=>k.startsWith('webpackChunk'));
      window[key].push([[`qa-probe-${Date.now()}`],{},r=>{window.__qaRequire=r;}]);
      const ids=Object.keys(window.__qaRequire.m).filter(k=>/src\/(Root|scenes\/video42\/Chapter02)/.test(k));
      return {cwd:window.remotion_cwd,version:window.remotion_version,tools:Object.keys(window.__qaTools),moduleId:ids[0],moduleSample:ids.length?window.__qaRequire.m[ids[0]].toString().slice(-1500):null,player:window.__qaTools.get_playback_state.execute({})};
    });
    result.player=await page.evaluate(()=>window.__qaTools.get_playback_state.execute({}));
    result.browser=browser.version();
    result.userAgent=await page.evaluate(()=>navigator.userAgent);
    await writeFile(`${out}/${spec.name}-probe.json`,JSON.stringify(result,null,2));
    console.log(JSON.stringify({browser:spec.name,status:'PASS',version:result.browser,cwd:result.cwd,composition:result.player.currentContent,moduleSample:result.moduleSample},null,2));
  }catch(error){await writeFile(`${out}/${spec.name}-probe.json`,JSON.stringify({status:'BLOCKED',failure:error.stack},null,2));console.log(JSON.stringify({browser:spec.name,status:'BLOCKED',failure:error.message}));}
  finally{if(browser)await browser.close();}
}

// Reuses the Studio WebMCP bridge and composition geometry approach already in
// scripts/qa_video42_browser.mjs. No episode components are instrumented or edited.
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
import {ROOT,sha256} from './fingerprint.mjs';
export const SELECTOR='.remotion-studio-composition-container';
export async function comparePng(page,first,second){
  return page.evaluate(async({first,second})=>{
    const bitmap=async(data)=>createImageBitmap(new Blob([Uint8Array.from(atob(data),c=>c.charCodeAt(0))],{type:'image/png'}));
    const a=await bitmap(first),b=await bitmap(second);
    if(a.width!==b.width||a.height!==b.height)return {sameDimensions:false,first:[a.width,a.height],second:[b.width,b.height]};
    const pixels=image=>{const canvas=new OffscreenCanvas(image.width,image.height),ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(image,0,0);return ctx.getImageData(0,0,image.width,image.height).data;};
    const x=pixels(a),y=pixels(b);let changedPixels=0,absoluteDifference=0,maxDifference=0;
    for(let i=0;i<x.length;i+=4){let changed=false;for(let c=0;c<4;c++){const delta=Math.abs(x[i+c]-y[i+c]);absoluteDifference+=delta;maxDifference=Math.max(maxDifference,delta);if(delta)changed=true;}if(changed)changedPixels++;}
    return {sameDimensions:true,width:a.width,height:a.height,changedPixels,totalPixels:a.width*a.height,meanAbsoluteChannelDifference:absoluteDifference/x.length,maxChannelDifference:maxDifference};
  },{first:first.toString('base64'),second:second.toString('base64')});
}
export async function installBridge(context){
  await context.addInitScript(()=>{
    const allowed=new Set(['get_playback_state','get_compositions','get_composition','get_current_error','seek_to_frame','play','pause','mute','unmute','set_volume']);
    window.__qaTools={};
    Object.defineProperty(document,'modelContext',{configurable:true,value:{registerTool(tool){if(allowed.has(tool.name))window.__qaTools[tool.name]=tool;return Promise.resolve();}}});
    window.__qaAudioContexts=[];window.__qaAudioStarts=[];
    const Native=window.AudioContext;
    if(Native)window.AudioContext=new Proxy(Native,{construct(Target,args){
      const context=Reflect.construct(Target,args);window.__qaAudioContexts.push(context);
      const create=context.createBufferSource.bind(context);
      context.createBufferSource=(...params)=>{
        const source=create(...params);const start=source.start.bind(source);
        source.start=(...timing)=>{
          let peak=0;if(source.buffer){const data=source.buffer.getChannelData(0);for(let i=0;i<data.length;i+=32)peak=Math.max(peak,Math.abs(data[i]));}
          window.__qaAudioStarts.push({bufferDuration:source.buffer?.duration,peak,state:context.state,contextTime:context.currentTime});
          return start(...timing);
        };return source;
      };return context;
    }});
  });
}
export async function call(page,name,args={}){return page.evaluate(({name,args})=>window.__qaTools[name].execute(args),{name,args});}
export async function waitFrame(page,frame,atLeast=false){
  const deadline=Date.now()+20000;
  while(Date.now()<deadline){const state=await call(page,'get_playback_state');if(atLeast?state.currentFrame>=frame:state.currentFrame===frame)return state;await page.waitForTimeout(80);}
  throw new Error(`Timeline did not reach ${frame}`);
}
export async function seek(page,frame){
  await call(page,'seek_to_frame',{frame});await waitFrame(page,frame);
  await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
}
export async function verifySourceMap(page){
  const response=await page.request.get('http://localhost:3000/bundle.js.map');
  assert.equal(response.status(),200,'Studio must expose the source map used for revision verification');
  const bytes=await response.body();const map=JSON.parse(bytes);
  const matched=[];
  for(let i=0;i<map.sources.length;i++){
    const source=map.sources[i];if(!source.startsWith('./src/'))continue;
    const relative=source.slice(2);const resolved=path.resolve(ROOT,relative);
    assert.ok(resolved.startsWith(ROOT+path.sep));
    const localRaw=await readFile(resolved,'utf8');
    const local=localRaw.replaceAll('\r\n','\n');
    const served=map.sourcesContent[i].replaceAll('\r\n','\n');
    let verification='Exact normalized source bytes';
    if(served!==local){
      // Studio's loader appends React Refresh helpers to sourcesContent. Verify
      // every original byte first; never accept a marker instead of source bytes.
      assert.ok(served.startsWith(local),`Stale compiled source: ${relative}`);
      const trailer=served.slice(local.length);
      assert.ok(trailer.includes('$RefreshHelpers$')&&trailer.includes('registerExportsForReactRefresh'),`Unrecognized source-map trailer: ${relative}`);
      const marker=trailer.match(/remotion-source-sha256:([a-f0-9]{64})/);
      if(marker)assert.equal(marker[1],sha256(localRaw),`Source marker differs from actual raw source bytes: ${relative}`);
      verification='Every original source byte matched; recognized appended React Refresh loader code recorded';
    }
    matched.push({file:relative,rawSha256:sha256(localRaw),normalizedSha256:sha256(local),servedSha256:sha256(served),verification});
  }
  assert.ok(matched.some(f=>f.file==='src/Root.tsx'));
  assert.ok(matched.some(f=>f.file==='src/data/video42Manifest.ts'));
  return {status:'PASS',sourceMapSha256:sha256(bytes),normalization:'CRLF to LF only',matched};
}
export async function geometry(page){
  return page.evaluate(selector=>{
    const container=document.querySelector(selector);
    const root=[...container.querySelectorAll('div')].find(el=>el.style.width==='1920px'&&el.style.height==='1080px'&&el.style.backgroundColor);
    if(!root)throw new Error('No actual episode image');
    const bounds=root.getBoundingClientRect(),scale=bounds.width/1920;
    const rect=r=>({x:(r.x-bounds.x)/scale,y:(r.y-bounds.y)/scale,width:r.width/scale,height:r.height/scale});
    const isVisible=el=>{
      for(let p=el;p&&p!==container;p=p.parentElement){
        const s=getComputedStyle(p);
        if(s.display==='none'||s.visibility==='hidden'||Number(s.opacity)<=0.01)return false;
      }
      const r=el.getBoundingClientRect();
      return r.width>0&&r.height>0;
    };
    const boxOverlap=(a,b,tol=2)=>Math.min(a.x+a.width,b.x+b.width)-Math.max(a.x,b.x)>tol&&Math.min(a.y+a.height,b.y+b.height)-Math.max(a.y,b.y)>tol;

    const texts=[];const walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);
    while(walker.nextNode()){
      const node=walker.currentNode,text=node.textContent.trim(),element=node.parentElement;
      if(!text||['SCRIPT','STYLE'].includes(element.tagName))continue;
      let opacity=1,visible=true;for(let p=element;p&&p!==container;p=p.parentElement){const s=getComputedStyle(p);opacity*=Number(s.opacity);if(s.display==='none'||s.visibility==='hidden')visible=false;}
      if(!visible||opacity<.12)continue;
      const range=document.createRange();range.selectNodeContents(node);const area=rect(range.getBoundingClientRect());if(area.width<=0||area.height<=0)continue;
      const overflows=[];
      for(let p=element;p&&p!==root;p=p.parentElement){const style=getComputedStyle(p),r=rect(p.getBoundingClientRect());if((parseFloat(style.borderTopWidth)>0||style.overflow==='hidden')&&r.width&&r.height&&(area.x<r.x-2||area.x+area.width>r.x+r.width+2||area.y<r.y-2||area.y+area.height>r.y+r.height+2))overflows.push({tag:p.tagName,rect:r});}
      texts.push({text,fontSize:parseFloat(getComputedStyle(element).fontSize),rect:area,overflows});
    }
    const overlaps=[];for(let i=0;i<texts.length;i++)for(let j=i+1;j<texts.length;j++){
      if(boxOverlap(texts[i].rect,texts[j].rect,4))overlaps.push([texts[i].text,texts[j].text]);
    }

    const objects=[...root.querySelectorAll('[data-qa-object]')].filter(isVisible).map(el=>({id:el.getAttribute('data-qa-object'),el,rect:rect(el.getBoundingClientRect())}));
    const objectOverlaps=[];
    for(let i=0;i<objects.length;i++)for(let j=i+1;j<objects.length;j++){
      if(boxOverlap(objects[i].rect,objects[j].rect,4))objectOverlaps.push([objects[i].id,objects[j].id]);
    }

    const objectContentOverflows=[];
    for(const ob of objects){
      for(const child of ob.el.querySelectorAll('div, svg')){
        if(!isVisible(child))continue;
        const cr=rect(child.getBoundingClientRect());
        if(cr.x<ob.rect.x-4||cr.x+cr.width>ob.rect.x+ob.rect.width+4||cr.y<ob.rect.y-4||cr.y+cr.height>ob.rect.y+ob.rect.height+4){
          objectContentOverflows.push({id:ob.id,obRect:ob.rect,childRect:cr});
          break;
        }
      }
    }

    const svgBadgeOverflows=[];
    for(const g of root.querySelectorAll('svg g[data-qa-badge="true"]')){
      if(!isVisible(g))continue;
      const rects=[...g.querySelectorAll('rect')];
      const textEl=g.querySelector('text');
      if(rects.length&&textEl){
        const pillRect=rect(rects[rects.length-1].getBoundingClientRect());
        const textRect=rect(textEl.getBoundingClientRect());
        if(textRect.width>pillRect.width-14||textRect.x<pillRect.x+2||textRect.x+textRect.width>pillRect.x+pillRect.width-2){
          svgBadgeOverflows.push({text:textEl.textContent,textW:Math.round(textRect.width),pillW:Math.round(pillRect.width)});
        }
      }
    }

    const badges=[...root.querySelectorAll('[data-qa-badge="true"]')].filter(isVisible).map(el=>({
      text:el.textContent?.trim()||'',
      ownerObj:el.closest('[data-qa-object]')?.getAttribute('data-qa-object')||null,
      ownerPanel:Boolean(el.closest('[data-qa-panel]')),
      rect:rect(el.getBoundingClientRect()),
    }));
    const badgeOverlaps=[];
    for(let i=0;i<badges.length;i++){
      for(let j=i+1;j<badges.length;j++){
        if(boxOverlap(badges[i].rect,badges[j].rect,2))badgeOverlaps.push({type:'badge_vs_badge',a:badges[i].text,b:badges[j].text});
      }
      for(const ob of objects){
        if(badges[i].ownerObj===ob.id)continue;
        if(boxOverlap(badges[i].rect,ob.rect,2))badgeOverlaps.push({type:'badge_vs_object',badge:badges[i].text,object:ob.id});
      }
    }

    const panels=[...root.querySelectorAll('[data-qa-panel]')].filter(isVisible).map(el=>({text:el.textContent?.trim().slice(0,32)||'panel',rect:rect(el.getBoundingClientRect())}));
    const panelOverlaps=[];
    for(const p of panels){
      for(const ob of objects){
        if(boxOverlap(p.rect,ob.rect,2))panelOverlaps.push({type:'panel_vs_object',panel:p.text,object:ob.id});
      }
      for(const b of badges){
        if(b.ownerPanel)continue;
        if(boxOverlap(p.rect,b.rect,2))panelOverlaps.push({type:'panel_vs_badge',panel:p.text,badge:b.text});
      }
    }

    const connectorIssues=[];
    for(const conn of [...root.querySelectorAll('[data-qa-connector]')].filter(isVisible)){
      const cid=conn.getAttribute('data-qa-connector');
      const rev=Number(conn.getAttribute('data-qa-reveal')||'1');
      const hasPkt=conn.getAttribute('data-qa-has-packet')==='true';
      const isRevealed=conn.getAttribute('data-qa-revealed')==='true';
      if(hasPkt&&rev<0.95)connectorIssues.push({type:'premature_packet',id:cid,reveal:rev});
      if(isRevealed&&rev<0.95)connectorIssues.push({type:'premature_arrowhead',id:cid,reveal:rev});
      const xG=conn.querySelector('g[data-qa-mismatch-x="true"]');
      const badgeG=conn.querySelector('g[data-qa-badge="true"]');
      if(xG&&badgeG){
        const bx=Number(badgeG.getAttribute('data-qa-badge-cx')),by=Number(badgeG.getAttribute('data-qa-badge-cy'));
        const bw=Number(badgeG.getAttribute('data-qa-badge-w')),bh=Number(badgeG.getAttribute('data-qa-badge-h'));
        const br=(Number(badgeG.getAttribute('data-qa-badge-deg'))*Math.PI)/180;
        const xx=Number(xG.getAttribute('data-qa-x-cx')),xy=Number(xG.getAttribute('data-qa-x-cy'));
        const dx=xx-bx,dy=xy-by,ca=Math.cos(br),sa=Math.sin(br);
        const lx=dx*ca+dy*sa,ly=-dx*sa+dy*ca;
        if(Math.abs(lx)<bw/2+19&&Math.abs(ly)<bh/2+19){
          connectorIssues.push({type:'mismatch_x_overlaps_badge',id:cid});
        }
      }
      const pathEl=conn.querySelector('path');
      if(pathEl&&typeof pathEl.getTotalLength==='function'){
        const len=pathEl.getTotalLength();
        const svgRect=rect(conn.getBoundingClientRect());
        const sx=svgRect.width/1728,sy=svgRect.height/700;
        for(let s=0.04;s<=0.96;s+=0.04){
          const pt=pathEl.getPointAtLength(len*s);
          const px=svgRect.x+pt.x*sx,py=svgRect.y+pt.y*sy;
          for(const ob of objects){
            if(px>ob.rect.x+6&&px<ob.rect.x+ob.rect.width-6&&py>ob.rect.y+6&&py<ob.rect.y+ob.rect.height-6){
              connectorIssues.push({type:'connector_penetrates_object',id:cid,object:ob.id,s:+s.toFixed(2)});
              break;
            }
          }
        }
        const endpointData=(name)=>{const raw=conn.getAttribute(name==='from'?'data-qa-from':'data-qa-to')||'';const [x,y]=raw.split(',').map(Number);return {x,y};};
        const expectedFrom=endpointData('from'),expectedTo=endpointData('to');
        const actualStart=pathEl.getPointAtLength(0),actualEnd=pathEl.getPointAtLength(len);
        for(const [which,actual,expected] of [['from',actualStart,expectedFrom],['to',actualEnd,expectedTo]]){
          const ax=svgRect.x+actual.x*sx,ay=svgRect.y+actual.y*sy;
          const ex=svgRect.x+expected.x*sx,ey=svgRect.y+expected.y*sy;
          if(Math.hypot(ax-ex,ay-ey)>3)connectorIssues.push({type:'connector_dangling_endpoint',id:cid,which});
        }
        const badgeBoxes=[...root.querySelectorAll('[data-qa-badge="true"],[data-qa-panel]')].filter(isVisible).filter(el=>!conn.contains(el)).map(el=>rect(el.getBoundingClientRect()));
        for(let s=0.04;s<=0.96;s+=0.04){const pt=pathEl.getPointAtLength(len*s);const px=svgRect.x+pt.x*sx,py=svgRect.y+pt.y*sy;if(badgeBoxes.some(b=>px>b.x-8&&px<b.x+b.width+8&&py>b.y-8&&py<b.y+b.height+8)){connectorIssues.push({type:'connector_crosses_badge_or_panel',id:cid,s:+s.toFixed(2)});break;}}
      }
    }
    return {
      videoRect:rect(bounds),
      viewportVideoRect:{x:bounds.x,y:bounds.y,width:bounds.width,height:bounds.height},
      texts,
      overlaps,
      objectOverlaps,
      objectContentOverflows,
      svgBadgeOverflows,
      badgeOverlaps,
      panelOverlaps,
      connectorIssues,
      missingImages:[...root.querySelectorAll('img')].filter(i=>!i.complete||!i.naturalWidth).map(i=>i.src),
      camera:[...root.querySelectorAll('[data-qa="focus-camera"]')].map(el=>({transform:el.style.transform,rect:rect(el.getBoundingClientRect())}))
    };
  },SELECTOR);
}
export async function detectorSelfTest(page){
  await page.evaluate(selector=>{
    const root=[...document.querySelector(selector).querySelectorAll('div')].find(el=>el.style.width==='1920px'&&el.style.height==='1080px'&&el.style.backgroundColor);
    const fixture=document.createElement('div');fixture.dataset.qaFixture='true';fixture.style.cssText='position:absolute;left:200px;top:200px;width:100px;height:40px;border:2px solid red;overflow:hidden;z-index:9999';
    for(const text of ['QA_FIXTURE_OVERFLOW_AAAAA','QA_FIXTURE_OVERLAP_BBBBB']){const label=document.createElement('div');label.textContent=text;label.style.cssText='position:absolute;left:0;top:0;white-space:nowrap;font:30px Arial';fixture.append(label);}root.append(fixture);
  },SELECTOR);
  try{
    const measured=await geometry(page);
    assert.ok(measured.texts.some(t=>t.text.startsWith('QA_FIXTURE_')&&t.overflows.length),'Overflow/clipping detector must catch a known fixture');
    assert.ok(measured.overlaps.some(pair=>pair.every(t=>t.startsWith('QA_FIXTURE_'))),'Overlap detector must catch a known fixture');
    return {status:'PASS',fixture:'Temporary browser DOM only, removed after the test',overflowDetected:true,clippingDetected:true,overlapDetected:true};
  }finally{await page.locator('[data-qa-fixture]').evaluateAll(nodes=>nodes.forEach(n=>n.remove()));}
}

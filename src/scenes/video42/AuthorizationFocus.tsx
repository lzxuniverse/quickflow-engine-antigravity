import React from 'react';
import { TOKENS } from '../../brand/tokens';
import { V42_FIXTURE } from '../../data/video42';
import { SceneFrame } from '../../components/video42/SceneFrame';
import { DataLink, StatusBadge, VectorIcon } from '../../components/video42/VisualPrimitives';
import { getCueFrame, ManifestClip, progressFromCue, travelProgress } from '../../timing/resolveCues';

export const AuthorizationFocus: React.FC<{clip: ManifestClip; clips: ManifestClip[]; localFrame: number}> = ({clip, clips, localFrame}) => {
  const remote = progressFromCue(localFrame, clip, 'protected_remote', 18);
  const keycard = progressFromCue(localFrame, clip, 'limited_keycard', 18);
  const checking = progressFromCue(localFrame, clip, 'must_check', 18);
  const backendStart = getCueFrame(clip, 'drive_boundary');
  const backend = localFrame >= backendStart;
  const tokenValid = checking >= 1;
  const denied = localFrame >= getCueFrame(clip, 'must_check') + 48;
  const folderChecked = localFrame >= Math.max(backendStart + 86, getCueFrame(clip, 'exact_limits'));
  const card: React.CSSProperties = {position:'absolute',boxSizing:'border-box',padding:30,borderRadius:24,background:TOKENS.cardElevated,boxShadow:'0 12px 32px rgba(0,0,0,0.45)',display:'flex',flexDirection:'column',justifyContent:'space-between'};
  return <SceneFrame chapterLabel="CHAPTER 05 • PERMISSIONS AND LIMITS" header={clip.header} activeClip={clip} activeClipLocalFrame={localFrame} clips={clips} camera={{scale:1.04}} stageNote="MCP auth ≠ backend permissions">
    {!backend ? <>
      <div style={{position:'absolute',left:320,top:16}}><StatusBadge text="APP → MCP SERVER" tone="cyan" fontSize={32}/></div>
      <div style={{...card,left:140,top:220,width:350,height:260,border:`2.4px solid ${TOKENS.request}`}}>
        <VectorIcon kind="ai" size={64} color={TOKENS.request}/><div style={{fontSize:48,fontWeight:900,color:TOKENS.textWhite}}>AI App</div><div style={{fontSize:32}}>OAuth client</div>
      </div>
      <div style={{...card,left:920,top:104,width:600,height:240,border:`2.4px solid ${tokenValid?TOKENS.success:TOKENS.request}`}}>
        <div style={{display:'flex',alignItems:'center',gap:16}}><VectorIcon kind="server" size={48} color={TOKENS.request}/><div style={{fontSize:44,fontWeight:900,color:TOKENS.textWhite}}>Files MCP Server</div></div>
        <div style={{fontSize:30}}>Scope: {V42_FIXTURE.folderName}</div>
        <StatusBadge text={tokenValid?'TOKEN VALID':'CHECKING TOKEN'} tone={tokenValid?'success':'pending'} fontSize={28}/>
      </div>
      <div style={{...card,left:920,top:390,width:600,height:230,border:`2.4px solid ${denied?TOKENS.danger:TOKENS.border}`}}>
        <div style={{display:'flex',alignItems:'center',gap:16}}><VectorIcon kind="server" size={48} color={denied?TOKENS.danger:TOKENS.textSecondary}/><div style={{fontSize:42,fontWeight:900,color:TOKENS.textWhite}}>Unrelated Server</div></div>
        <StatusBadge text={denied?'✕ ACCESS DENIED':'DIFFERENT SERVER'} tone={denied?'danger':'neutral'} fontSize={28}/>
        <div style={{fontSize:28,color:denied?'#FECACA':TOKENS.textSecondary}}>{denied?'Wrong token audience':'Separate token audience'}</div>
      </div>
      <DataLink x1={490} y1={280} x2={920} y2={224} drawProgress={remote} requestPacket={travelProgress(localFrame,getCueFrame(clip,'protected_remote')+18,30)} showStandardPlugs/>
      <DataLink x1={490} y1={420} x2={920} y2={505} curveY={80} drawProgress={checking} requestPacket={travelProgress(localFrame,getCueFrame(clip,'must_check')+18,30)} color={TOKENS.danger} dashed showMismatchX={denied}/>
      {keycard>0.05&&<div style={{...card,left:540,top:282,width:330,height:130,padding:20,opacity:keycard,border:`2px solid ${TOKENS.request}`,flexDirection:'row',alignItems:'center',justifyContent:'flex-start',gap:14}}><VectorIcon kind="keycard" size={44} color={TOKENS.request}/><div><div style={{fontSize:30,fontWeight:800}}>Limited token</div><div style={{fontSize:26}}>Server + scopes</div></div></div>}
    </> : <>
      <div style={{position:'absolute',left:180,top:16}}><StatusBadge text="APP TOKEN CHECKED" tone="success" fontSize={28}/></div>
      <div style={{position:'absolute',left:970,top:16}}><StatusBadge text="SEPARATE BACKEND AUTH" tone="violet" fontSize={28}/></div>
      <div style={{...card,left:180,top:120,width:570,height:350,border:`2.4px solid ${TOKENS.request}`}}>
        <VectorIcon kind="server" size={64} color={TOKENS.request}/><div style={{fontSize:48,fontWeight:900,color:TOKENS.textWhite}}>Files MCP Server</div><div style={{fontSize:34}}>Requests folder access</div><StatusBadge text="TOKEN VALID" tone="success" fontSize={28}/>
      </div>
      <DataLink x1={750} y1={295} x2={1030} y2={295} drawProgress={travelProgress(localFrame,backendStart+8,18)} requestPacket={travelProgress(localFrame,backendStart+26,30)} responsePacket={travelProgress(localFrame,backendStart+56,30)} label="Backend auth" labelTone="violet"/>
      <div style={{...card,left:1030,top:120,width:520,height:350,border:`2.4px solid ${TOKENS.response}`}}>
        <VectorIcon kind="folder" size={64} color={TOKENS.response}/><div style={{fontSize:48,fontWeight:900,color:TOKENS.textWhite}}>Google Drive</div><div style={{fontSize:34}}>Backing file service</div><StatusBadge text={folderChecked?'FOLDER ACCESS':'CHECKING ACCESS'} tone="pending" fontSize={28}/>
      </div>
      {folderChecked&&<div style={{position:'absolute',left:0,right:0,top:534,display:'flex',justifyContent:'center'}}><StatusBadge text="Backend enforces folder access" tone="pending" fontSize={36}/></div>}
    </>}
  </SceneFrame>;
};

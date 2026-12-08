import React from 'react';
import { useCurrentFrame } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { SceneFrame } from '../../components/video42/SceneFrame';
import {
  AppTile,
  DataLink,
  StatusBadge,
  VectorIcon,
} from '../../components/video42/VisualPrimitives';
import {
  getChapterClips,
  progressFromCue,
  getCueFrame,
  travelProgress,
  resolveActiveClipInChapter,
} from '../../timing/resolveCues';

export const Chapter02_Architecture: React.FC = () => {
  const frame = useCurrentFrame();
  const clips = getChapterClips('CHAPTER 02');
  const { clip, clipIndex, localFrame } = resolveActiveClipInChapter(clips, frame);

  const isC1 = clipIndex === 0; // C2.1 Host, model, clients
  const isC2 = clipIndex === 1; // C2.2 Servers & existing systems
  const isC3 = clipIndex === 2; // C2.3 Messages & transports

  // C2.1 cues
  const pHost = isC1 ? progressFromCue(localFrame, clips[0], 'the_host', 16) : 1;
  const pModel = isC1 ? progressFromCue(localFrame, clips[0], 'the_model', 16) : 1;
  const pClients = isC1 ? progressFromCue(localFrame, clips[0], 'mcp_clients', 18) : 1;
  const pOneServer = isC1 ? progressFromCue(localFrame, clips[0], 'one_server', 20) : 1;
  const pNotSecondAI = isC1 ? progressFromCue(localFrame, clips[0], 'not_second_ai', 16) : 0;

  // C2.2 cues
  const pServer = isC2 ? progressFromCue(localFrame, clips[1], 'mcp_server', 16) : 0;
  const pOrdinary = isC2 ? progressFromCue(localFrame, clips[1], 'ordinary_software', 18) : 0;
  const pOneOrSeveral = isC2 ? progressFromCue(localFrame, clips[1], 'one_or_several', 18) : 0;
  const pNotAgent = isC2 ? progressFromCue(localFrame, clips[1], 'not_agent', 18) : 0;

  // C2.3 cues
  const pFormat = isC3 ? progressFromCue(localFrame, clips[2], 'structured_format', 18) : 0;
  const pStdio = isC3 ? progressFromCue(localFrame, clips[2], 'local_pipes', 18) : 0;
  const pHttp = isC3 ? progressFromCue(localFrame, clips[2], 'streamable_http', 18) : 0;
  const pLocalCloud = isC3 ? progressFromCue(localFrame, clips[2], 'local_calls_cloud', 18) : 0;

  // C2.3 renders dedicated Messages & Transports layout
  const camC23Scale = isC3 && (pStdio > 0.2 || pHttp > 0.2) ? 1.025 : 1.0;
  const camC23X = isC3 ? (pHttp > 0.2 && pLocalCloud < 0.2 ? -18 : pStdio > 0.2 ? 18 : 0) : 0;

  if (isC3) {
    return (
      <SceneFrame
        chapterLabel="CHAPTER 02 • HOST, CLIENTS AND SERVERS"
        header={clip.header}
        activeClip={clip}
        activeClipLocalFrame={localFrame}
        clips={clips}
        camera={{ scale: camC23Scale, translateX: camC23X }}
        stageNote="Transport ≠ data location"
      >
        {/* Top Layer: Structured Message Packet (JSON-RPC 2.0) */}
        <div
          style={{
            position: 'absolute',
            left: 260,
            top: 26,
            width: 1208,
            height: 152,
            opacity: pFormat,
            backgroundColor: TOKENS.cardElevated,
            border: `2.4px solid ${TOKENS.request}`,
            borderRadius: 20,
            padding: '18px 28px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 10px 30px rgba(0,0,0,0.45)',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ fontSize: 22, fontWeight: 800, color: TOKENS.request, letterSpacing: '0.08em' }}>
              SHARED MESSAGE FORMAT
            </div>
            <div style={{ fontSize: 30, fontWeight: 900, color: TOKENS.textWhite }}>
              Shared message structure
            </div>
          </div>

          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <StatusBadge text="Operation" tone="cyan" fontSize={23} />
            <StatusBadge text="Inputs" tone="cyan" fontSize={23} />
            <StatusBadge text="Request ID" tone="violet" fontSize={23} />
            <StatusBadge text="JSON-RPC 2.0" tone="neutral" fontSize={19} />
          </div>
        </div>

        {/* Bottom Left: Local Process Pipes (stdio) + optional cloud backend */}
        <div
          style={{
            position: 'absolute',
            left: 90,
            top: 222,
            width: 750,
            height: 400,
            opacity: Math.max(TOKENS.opacityReadableInactive, pStdio),
            backgroundColor: TOKENS.card,
            border: `2.4px solid ${pLocalCloud > 0.3 ? TOKENS.success : pStdio > 0.3 && pHttp < 0.3 ? TOKENS.request : TOKENS.border}`,
            borderRadius: 22,
            padding: '22px 26px',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <VectorIcon kind="laptop" size={38} color={TOKENS.request} />
              <div style={{ fontSize: 28, fontWeight: 800, color: TOKENS.textWhite }}>
                Local Process Pipes
              </div>
            </div>
            <StatusBadge text="stdio" tone="cyan" fontSize={22} />
          </div>

          {/* Laptop Inner Box */}
          <div
            style={{
              border: `1.8px dashed ${TOKENS.border}`,
              borderRadius: 16,
              padding: '22px 20px',
              backgroundColor: '#141D30',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ textAlign: 'center', width: 170 }}>
              <VectorIcon kind="ai" size={36} color={TOKENS.textPrimary} />
              <div style={{ fontSize: 22, fontWeight: 800, color: TOKENS.textWhite, marginTop: 6 }}>
                AI App
              </div>
            </div>

            <div style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ height: 4, backgroundColor: TOKENS.request, borderRadius: 4, margin: '0 14px' }} />
              <div style={{ fontSize: 19, fontWeight: 700, color: TOKENS.textPrimary, marginTop: 8 }}>
                Local Pipe (Same Machine)
              </div>
            </div>

            <div style={{ textAlign: 'center', width: 185 }}>
              <VectorIcon kind="server" size={36} color={TOKENS.request} />
              <div style={{ fontSize: 22, fontWeight: 800, color: TOKENS.textWhite, marginTop: 6 }}>
                Local Server
              </div>
            </div>
          </div>

          {/* Local server can still call a cloud service */}
          <div
            style={{
              marginTop: 22,
              opacity: pLocalCloud,
              backgroundColor: '#132333',
              border: `2px solid ${TOKENS.success}`,
              borderRadius: 14,
              padding: '14px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 700, color: TOKENS.textWhite }}>
              Local server → Cloud API
            </div>
            <VectorIcon kind="cloud" size={34} color={TOKENS.success} />
          </div>
        </div>

        {/* Bottom Right: Streamable HTTP over network */}
        <div
          style={{
            position: 'absolute',
            left: 888,
            top: 222,
            width: 750,
            height: 400,
            opacity: Math.max(TOKENS.opacityReadableInactive, pHttp),
            backgroundColor: TOKENS.card,
            border: `2.4px solid ${pHttp > 0.3 && pLocalCloud < 0.3 ? TOKENS.response : TOKENS.border}`,
            borderRadius: 22,
            padding: '22px 26px',
            boxSizing: 'border-box',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <VectorIcon kind="cloud" size={38} color={TOKENS.response} />
              <div style={{ fontSize: 28, fontWeight: 800, color: TOKENS.textWhite }}>
                Network Transport
              </div>
            </div>
            <StatusBadge text="Streamable HTTP" tone="violet" fontSize={22} />
          </div>

          <div
            style={{
              border: `1.8px solid ${TOKENS.borderSubtle}`,
              borderRadius: 16,
              padding: '22px 20px',
              backgroundColor: '#141D30',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ textAlign: 'center', width: 160 }}>
              <VectorIcon kind="ai" size={36} color={TOKENS.textPrimary} />
              <div style={{ fontSize: 22, fontWeight: 800, color: TOKENS.textWhite, marginTop: 6 }}>
                AI App
              </div>
            </div>

            <div style={{ flex: 1, textAlign: 'center' }}>
              <div style={{ height: 4, backgroundColor: TOKENS.response, borderRadius: 4, margin: '0 14px' }} />
              <div style={{ fontSize: 19, fontWeight: 700, color: '#DDD6FE', marginTop: 8 }}>
                HTTPS (Illustrated Remote Setup)
              </div>
            </div>

            <div style={{ textAlign: 'center', width: 195 }}>
              <VectorIcon kind="server" size={36} color={TOKENS.response} />
              <div style={{ fontSize: 22, fontWeight: 800, color: TOKENS.textWhite, marginTop: 6 }}>
                Remote Server
              </div>
            </div>
          </div>

          <div
            style={{
              marginTop: 22,
              backgroundColor: '#161F34',
              border: `1.6px solid ${TOKENS.border}`,
              borderRadius: 14,
              padding: '14px 20px',
              fontSize: 22,
              fontWeight: 600,
              color: TOKENS.textSecondary,
              textAlign: 'center',
            }}
          >
            Same protocol. Local or remote.
          </div>
        </div>
      </SceneFrame>
    );
  }

  // After the orientation, enlarge the actual server/backend relationship for phones.
  if (isC2 && pOrdinary > 0.05) {
    const returnToRoles = pNotAgent > 0.2;
    const extraBackend = pOneOrSeveral > 0.2 && !returnToRoles;
    return <SceneFrame chapterLabel="CHAPTER 02 • HOST, CLIENTS AND SERVERS" header={clip.header}
      activeClip={clip} activeClipLocalFrame={localFrame} clips={clips}
      camera={{scale:1.04}} stageNote="Host decides • Software executes">
      <div style={{position:'absolute',left:180,top:88,width:570,height:350,boxSizing:'border-box',padding:36,borderRadius:24,background:TOKENS.cardElevated,border:`2.4px solid ${TOKENS.request}`,boxShadow:'0 12px 32px rgba(0,0,0,0.45)',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
        <VectorIcon kind="server" size={64} color={TOKENS.request}/>
        <div style={{fontSize:48,fontWeight:900,color:TOKENS.textWhite}}>Files MCP Server</div>
        <div style={{fontSize:38,color:TOKENS.textPrimary}}>Exposes capabilities</div>
        <StatusBadge text="SHARED INTERFACE" tone="cyan" fontSize={26}/>
      </div>
      <DataLink x1={750} y1={258} x2={1010} y2={258} color={TOKENS.request}
        drawProgress={pOrdinary} requestPacket={travelProgress(localFrame,getCueFrame(clips[1],'ordinary_software')+18,30)}
        responsePacket={travelProgress(localFrame,getCueFrame(clips[1],'ordinary_software')+48,30)} label="Existing API"/>
      <div style={{position:'absolute',left:1010,top:88,width:540,height:350,boxSizing:'border-box',padding:36,borderRadius:24,background:TOKENS.cardElevated,border:`2.4px solid ${TOKENS.success}`,boxShadow:'0 12px 32px rgba(0,0,0,0.45)',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
        <VectorIcon kind="folder" size={64} color={TOKENS.success}/>
        <div style={{fontSize:48,fontWeight:900,color:TOKENS.textWhite}}>File Service</div>
        <div style={{fontSize:38,color:TOKENS.textPrimary}}>Runs the search</div>
        <StatusBadge text="BACKING SOFTWARE" tone="success" fontSize={26}/>
      </div>
      {extraBackend && <div style={{position:'absolute',left:1010,top:478,width:540,height:120,boxSizing:'border-box',padding:24,borderRadius:20,background:TOKENS.card,border:`2px dashed ${TOKENS.border}`,display:'flex',alignItems:'center',gap:20}}><VectorIcon kind="service" size={48}/><div style={{fontSize:34,fontWeight:800}}>Optional second backend</div></div>}
      {extraBackend && <DataLink x1={750} y1={360} x2={1010} y2={538} dashed color={TOKENS.textSecondary} drawProgress={pOneOrSeveral}/>}
      {returnToRoles && <div style={{position:'absolute',left:180,top:508,width:1370,display:'flex',gap:28,justifyContent:'center'}}><StatusBadge text="HOST: DECIDES" tone="violet" fontSize={32}/><StatusBadge text="MCP: CONNECTS" tone="cyan" fontSize={32}/><StatusBadge text="SOFTWARE: RUNS" tone="success" fontSize={32}/></div>}
    </SceneFrame>;
  }

  // C2.1 & initial C2.2 orientation view.
  const hostOpacity = isC1 ? pHost : pNotAgent > 0.3 ? 1 : TOKENS.opacityReadableInactive;
  const serverOpacity = isC2 ? 1 : pOneServer;
  const backendOpacity = isC2 ? pOrdinary : 0;

  const camScale =
    isC1 && pClients > 0.2
      ? 1.025
      : isC2 && pOrdinary > 0.2 && pNotAgent < 0.3
      ? 1.025
      : 1.0;
  const camX =
    isC1 && pClients > 0.2
      ? 18
      : isC2 && pOrdinary > 0.2 && pNotAgent < 0.3
      ? -18
      : 0;

  const activePacketT = (isC1 && pOneServer >= 1) || isC2 ? ((localFrame % 36) / 36) : undefined;

  return (
    <SceneFrame
      chapterLabel="CHAPTER 02 • HOST, CLIENTS AND SERVERS"
      header={clip.header}
      activeClip={clip}
      activeClipLocalFrame={localFrame}
      clips={clips}
      camera={{ scale: camScale, translateX: camX }}
      stageNote={
        isC2 && pNotAgent > 0.3
          ? 'Host decides • MCP connects • Software runs'
          : 'One client per server'
      }
    >
      {/* Left Boundary: AI APP / HOST */}
      <div
        style={{
          position: 'absolute',
          left: 74,
          top: 60,
          width: 550,
          height: 550,
          opacity: hostOpacity,
          backgroundColor: TOKENS.card,
          border: `3px solid ${isC1 || pNotAgent > 0.3 ? TOKENS.request : TOKENS.border}`,
          borderRadius: 24,
          padding: '22px 26px',
          boxSizing: 'border-box',
          boxShadow: '0 10px 0 #0E1525',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div style={{ fontSize: 28, fontWeight: 900, color: TOKENS.request, letterSpacing: '0.06em' }}>
            AI APP / HOST
          </div>
          {isC2 && pNotAgent > 0.3 && (
            <StatusBadge text="ORCHESTRATES" tone="violet" fontSize={20} />
          )}
        </div>

        {/* Left interior: Model + Conversation + Permissions */}
        <div
          style={{
            width: 306,
            display: 'flex',
            flexDirection: 'column',
            gap: 18,
            opacity: pModel,
          }}
        >
          <div
            style={{
              backgroundColor: '#15223B',
              border: `2px solid ${TOKENS.headlineStart}`,
              borderRadius: 16,
              padding: '18px 20px',
              display: 'flex',
              alignItems: 'center',
              gap: 14,
            }}
          >
            <VectorIcon kind="ai" size={44} color={TOKENS.headlineStart} />
            <div>
              <div style={{ fontSize: 27, fontWeight: 800, color: TOKENS.textWhite }}>AI Model</div>
              <div style={{ fontSize: 19, color: TOKENS.textSecondary }}>Reasons & proposes</div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#131C30',
              border: `1.6px solid ${TOKENS.border}`,
              borderRadius: 14,
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <VectorIcon kind="message" size={30} color={TOKENS.textPrimary} />
            <div style={{ fontSize: 22, fontWeight: 700, color: TOKENS.textPrimary }}>Conversation</div>
          </div>

          <div
            style={{
              backgroundColor: '#131C30',
              border: `1.6px solid ${TOKENS.border}`,
              borderRadius: 14,
              padding: '14px 18px',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <VectorIcon kind="shield" size={30} color={TOKENS.pending} />
            <div style={{ fontSize: 22, fontWeight: 700, color: TOKENS.textPrimary }}>Access & Policies</div>
          </div>
        </div>

        {/* Right wall inside HOST: 3 Dedicated MCP Client Ports (connector symbol, NOT brains!) */}
        <div
          style={{
            position: 'absolute',
            right: 18,
            top: 95,
            width: 150,
            display: 'flex',
            flexDirection: 'column',
            gap: 44,
            opacity: pClients,
          }}
        >
          {['Client 1', 'Client 2', 'Client 3'].map((label, idx) => (
            <div
              key={label}
              style={{
                height: 98,
                backgroundColor: '#111B2E',
                border: `2.2px solid ${
                  idx === 0 && isC1 && pClients > 0.3 ? TOKENS.request : TOKENS.border
                }`,
                borderRadius: 14,
                padding: '10px 14px',
                boxSizing: 'border-box',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <div style={{ fontSize: 22, fontWeight: 800, color: TOKENS.request }}>{label}</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: TOKENS.textSecondary }}>
                MCP Port
              </div>
            </div>
          ))}
        </div>

        {/* Explicit note when "not a second AI" is spoken */}
        {isC1 && pNotSecondAI > 0.15 && (
          <div style={{ position: 'absolute', left: 26, bottom: 18, opacity: pNotSecondAI }}>
            <StatusBadge text="CLIENTS = CONNECTOR PORTS" tone="cyan" fontSize={18} />
          </div>
        )}
      </div>

      {/* Middle Column: 3 MCP Servers */}
      {[
        { title: 'Files Server', y: 125, active: isC2 ? pServer > 0.1 : true },
        { title: 'Calendar Server', y: 268, active: isC2 ? pServer < 0.1 : pOneServer > 0.5 },
        { title: 'Draft Server', y: 410, active: isC2 ? pServer < 0.1 : pOneServer > 0.7 },
      ].map((srv, idx) => (
        <AppTile
          key={srv.title}
          x={840}
          y={srv.y}
          width={350}
          height={118}
          icon="server"
          title={srv.title}
          subtitle="MCP Server"
          accent={
            (isC2 && idx === 0 && pServer > 0.1) || (isC1 && idx === 0 && pOneServer > 0.2)
              ? TOKENS.request
              : TOKENS.border
          }
          opacity={serverOpacity * (isC2 && idx > 0 && pServer > 0.2 ? TOKENS.opacityReadableInactive : 1)}
        />
      ))}

      {/* Direct Client -> Server MCP Links */}
      {[0, 1, 2].map((idx) => (
        <DataLink
          key={`cs-link-${idx}`}
          x1={624}
          y1={184 + idx * 142}
          x2={840}
          y2={184 + idx * 142}
          drawProgress={idx === 0 ? pOneServer : Math.max(0, (pOneServer - 0.3) / 0.7)}
          requestPacket={idx === 0 ? activePacketT : undefined}
          color={TOKENS.request}
          showStandardPlugs={true}
          label={idx === 0 ? 'MCP' : undefined}
          opacity={isC2 && idx > 0 && pServer > 0.2 ? TOKENS.opacityReadableInactive : 1}
        />
      ))}

      {/* Right Column: Existing Underlying Services (Revealed in C2.2) */}
      {backendOpacity > 0.02 && (
        <>
          <AppTile
            x={1280}
            y={125}
            width={380}
            height={118}
            icon="folder"
            title="File Service"
            subtitle="Existing software / API"
            accent={TOKENS.success}
            opacity={backendOpacity}
          />
          <DataLink
            x1={1190}
            y1={184}
            x2={1280}
            y2={184}
            drawProgress={backendOpacity}
            color={TOKENS.success}
          />

          {/* Optional second backend branching from one server during "one service or several" */}
          {pOneOrSeveral > 0.1 && pNotAgent < 0.5 && (
            <>
              <AppTile
                x={1280}
                y={268}
                width={380}
                height={118}
                icon="service"
                title="Second Backend"
                subtitle="Optional additional service"
                accent={TOKENS.border}
                opacity={pOneOrSeveral * (1 - pNotAgent)}
              />
              <DataLink
                x1={1190}
                y1={204}
                x2={1280}
                y2={327}
                drawProgress={pOneOrSeveral}
                color={TOKENS.textSecondary}
                dashed={true}
                opacity={pOneOrSeveral * (1 - pNotAgent)}
              />
            </>
          )}

          {/* Normal Calendar & Draft backing services */}
          <AppTile
            x={1280}
            y={410}
            width={380}
            height={118}
            icon="calendar"
            title="Existing Systems"
            subtitle="APIs, schedules, local tools"
            accent={TOKENS.border}
            opacity={backendOpacity * TOKENS.opacityReadableInactive}
          />
        </>
      )}

      {/* Side-by-side clarification card at end of C2.2 ("not the agent") */}
      {isC2 && pNotAgent > 0.15 && (
        <div
          style={{
            position: 'absolute',
            left: 780,
            top: 556,
            width: 880,
            opacity: pNotAgent,
            display: 'flex',
            gap: 20,
            justifyContent: 'center',
          }}
        >
          <StatusBadge text="AI APP: DECIDES & ORCHESTRATES" tone="violet" fontSize={21} />
          <StatusBadge text="MCP: SHARED INTERFACE" tone="cyan" fontSize={21} />
        </div>
      )}
    </SceneFrame>
  );
};

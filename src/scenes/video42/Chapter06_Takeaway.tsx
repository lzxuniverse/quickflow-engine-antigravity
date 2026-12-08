import React from 'react';
import { Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { VIDEO42_MANIFEST } from '../../data/video42Manifest';
import { SceneFrame } from '../../components/video42/SceneFrame';
import {
  AppTile,
  DataLink,
  StatusBadge,
  VectorIcon,
} from '../../components/video42/VisualPrimitives';
import {
  getChapterClips,
  getCueFrame,
  progressFromCue,
  resolveActiveClipInChapter,
} from '../../timing/resolveCues';

export const Chapter06_Takeaway: React.FC = () => {
  const frame = useCurrentFrame();
  const clips = getChapterClips('CHAPTER 06');
  const { clip, clipIndex, localFrame } = resolveActiveClipInChapter(clips, frame);

  const isRecap = clipIndex === 0;
  const isResources = clipIndex === 1;
  const isNext = clipIndex === 2;

  // SFX 3 on C6.3 "next video"
  const sfxWhooshFrame =
    clips[0].durationFrames + clips[1].durationFrames + getCueFrame(clips[2], 'next_video');

  // C6.1 cues
  const pApp = isRecap ? progressFromCue(localFrame, clips[0], 'ai_application', 16) : 0;
  const pMcp = isRecap ? progressFromCue(localFrame, clips[0], 'mcp_standardizes', 16) : 0;
  const pExec = isRecap ? progressFromCue(localFrame, clips[0], 'tools_services', 16) : 0;
  const pNotBrain = isRecap ? progressFromCue(localFrame, clips[0], 'neither_brain', 16) : 0;

  // C6.2 cues
  const pReadOnly = isResources ? progressFromCue(localFrame, clips[1], 'read_only', 14) : 0;
  const pLimit = isResources ? progressFromCue(localFrame, clips[1], 'limit_connected', 14) : 0;
  const pReview = isResources ? progressFromCue(localFrame, clips[1], 'review_changes', 14) : 0;
  const pBlueprints = isResources ? progressFromCue(localFrame, clips[1], 'two_blueprints', 16) : 0;
  const pNotGuar = isResources ? progressFromCue(localFrame, clips[1], 'not_guarantees', 16) : 0;

  // C6.3 cues
  const pChallenge = isNext ? progressFromCue(localFrame, clips[2], 'another_challenge', 16) : 0;
  const pSame = isNext ? progressFromCue(localFrame, clips[2], 'sound_same', 16) : 0;
  const pWhich = isNext ? progressFromCue(localFrame, clips[2], 'which_one', 16) : 0;
  const pNextVid = isNext ? progressFromCue(localFrame, clips[2], 'next_video', 18) : 0;

  // Gentle cursor hesitation between the 2 overlapping tool cards in C6.3
  const cursorY = isNext && pWhich > 0.1
    ? interpolate(Math.sin(localFrame * 0.18), [-1, 1], [190, 380])
    : 280;

  // Bounded FocusCamera across C6.1..C6.3 & moving packet dots in C6.1
  const camScale =
    isRecap && pMcp > 0.2 && pNotBrain < 0.3
      ? 1.05
      : isResources && pBlueprints > 0.2
      ? 1.04
      : isNext && pWhich > 0.2
      ? 1.05
      : 1.0;
  const camX = isNext && pWhich > 0.2 ? -45 : 0;
  const recapReqPacket = isRecap && pMcp >= 1 ? ((localFrame % 32) / 32) : undefined;
  const recapResPacket = isRecap && pExec >= 1 ? ((localFrame % 42) / 42) : undefined;

  return (
    <SceneFrame
      chapterLabel="CHAPTER 06 • THE TAKEAWAY"
      header={clip.header}
      activeClip={clip}
      activeClipLocalFrame={localFrame}
      clips={clips}
      camera={{ scale: camScale, translateX: camX }}
      stageNote={
        isResources
          ? 'Blueprints in description'
          : isNext
          ? 'Next: Tool Selection'
          : 'Decide → Connect → Execute'
      }
    >
      {/* SFX 3: Restrained transition whoosh on C6.3 "next video" */}
      <Sequence from={sfxWhooshFrame} durationInFrames={24}>
        <Audio src={staticFile(VIDEO42_MANIFEST.sfx.transitionWhoosh)} volume={0.22} />
      </Sequence>

      {/* =================================================================
          C6.1: ONE DURABLE MENTAL MODEL (DECIDE • CONNECT • EXECUTE)
          ================================================================= */}
      {isRecap && (
        <>
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              top: 64,
              display: 'flex',
              justifyContent: 'center',
              gap: 24,
              opacity: Math.max(0.8, pMcp),
            }}
          >
            <StatusBadge text="MCP standardizes the interface." tone="cyan" fontSize={24} />
            <StatusBadge text="The app coordinates the workflow." tone="violet" fontSize={24} />
          </div>

          <AppTile
            x={80}
            y={210}
            width={430}
            height={240}
            icon="ai"
            title="1. DECIDE"
            subtitle="Coordinates workflow & policies"
            accent={pApp > 0.2 ? TOKENS.headlineStart : TOKENS.border}
            opacity={pApp > 0.05 ? 1 : 0.85}
            badge={pNotBrain > 0.2 ? { text: 'THE BRAIN / HOST', tone: 'violet' } : undefined}
          />

          <AppTile
            x={649}
            y={210}
            width={430}
            height={240}
            icon="menu"
            title="2. CONNECT"
            subtitle="Tools, context & prompts"
            accent={pMcp > 0.2 ? TOKENS.request : TOKENS.border}
            opacity={pMcp > 0.05 ? 1 : TOKENS.opacityReadableInactive}
            badge={pNotBrain > 0.2 ? { text: 'SHARED INTERFACE', tone: 'cyan' } : undefined}
          />

          <AppTile
            x={1218}
            y={210}
            width={430}
            height={240}
            icon="server"
            title="3. EXECUTE"
            subtitle="Runs tools & returns results"
            accent={pExec > 0.2 ? TOKENS.success : TOKENS.border}
            opacity={pExec > 0.05 ? 1 : TOKENS.opacityReadableInactive}
            badge={pExec > 0.5 ? { text: 'RETURNS RESULTS', tone: 'success' } : undefined}
          />

          <DataLink
            x1={510}
            y1={330}
            x2={649}
            y2={330}
            drawProgress={pMcp}
            requestPacket={recapReqPacket}
            color={TOKENS.request}
            showStandardPlugs={true}
          />
          <DataLink
            x1={1079}
            y1={330}
            x2={1218}
            y2={330}
            drawProgress={pExec}
            requestPacket={pExec >= 1 ? recapReqPacket : undefined}
            color={TOKENS.request}
            showStandardPlugs={true}
          />
          {/* Return Arc */}
          <DataLink
            x1={295}
            y1={450}
            x2={1433}
            y2={450}
            curveY={120}
            drawProgress={pExec}
            responsePacket={recapResPacket}
            color={TOKENS.response}
            label="Results return to host"
            labelTone="violet"
          />
        </>
      )}

      {/* =================================================================
          C6.2: TWO SUCCESSIVE VISUAL BEATS (3 Principles -> 2 Blueprints)
          ================================================================= */}
      {isResources && pBlueprints < 0.15 && (
        /* BEAT A: Enlarged 3 Principles (no 5-card clutter; completed stay readable!) */
        <div
          style={{
            position: 'absolute',
            left: 56,
            top: 76,
            width: 1616,
            height: 450,
            display: 'flex',
            gap: 30,
          }}
        >
          {[
            {
              num: '01',
              title: 'START READ-ONLY',
              desc: 'Read demo-invoices & calendar first',
              example: 'ALLOWED',
              tone: 'success' as const,
              icon: 'folder' as const,
              p: Math.max(pReadOnly, localFrame >= Math.round((clips[1]?.captions?.[0]?.startSec ?? 0) * 30) ? 1 : 0),
              active: localFrame >= Math.round((clips[1]?.captions?.[0]?.startSec ?? 0) * 30) && pLimit < 0.15,
              completed: pLimit >= 0.15,
            },
            {
              num: '02',
              title: 'LIMIT ACCESS',
              desc: 'Block unrelated folders & accounts',
              example: 'payroll-private REFUSED',
              tone: 'danger' as const,
              icon: 'shield' as const,
              p: pLimit,
              active: pLimit >= 0.15 && pReview < 0.15,
              completed: pReview >= 0.15,
            },
            {
              num: '03',
              title: 'REVIEW CHANGES',
              desc: 'Draft for #billing awaits approval',
              example: 'DRAFT — NOT SENT',
              tone: 'pending' as const,
              icon: 'draft' as const,
              p: pReview,
              active: pReview >= 0.15,
              completed: false,
            },
          ].map((rule) => (
            <div
              key={rule.num}
              style={{
                flex: 1,
                opacity: rule.active ? 1.0 : rule.completed ? 0.90 : 0.9,
                transform: `scale(${rule.active ? 1.02 : 1})`,
                backgroundColor: rule.active ? TOKENS.cardElevated : TOKENS.card,
                border: `2.6px solid ${
                  rule.active ? TOKENS.request : rule.completed ? TOKENS.success : TOKENS.border
                }`,
                borderRadius: 24,
                padding: '30px 28px',
                boxShadow: rule.active
                  ? `0 12px 32px rgba(0,0,0,0.45), 0 0 0 1.5px ${TOKENS.request}55`
                  : '0 8px 0 #0D1424',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
                  <div style={{ fontSize: 24, fontWeight: 900, color: TOKENS.request }}>{rule.num}</div>
                  <VectorIcon kind={rule.icon} size={42} color={TOKENS.textPrimary} />
                </div>
                <div style={{ fontSize: 34, fontWeight: 900, color: TOKENS.textWhite, lineHeight: 1.15 }}>
                  {rule.title}
                </div>
                <div style={{ fontSize: 32, fontWeight: 600, color: TOKENS.textPrimary, marginTop: 16, lineHeight: 1.38 }}>
                  {rule.desc}
                </div>
              </div>

              <div style={{ opacity: rule.p > 0.1 || rule.completed ? 1 : 0.9 }}>
                <StatusBadge text={rule.example} tone={rule.tone} fontSize={20} />
              </div>
            </div>
          ))}
        </div>
      )}

      {isResources && pBlueprints >= 0.15 && (
        /* BEAT B: Enlarged 2 Supporting Blueprint Cards with Sequential Short Anchors */
        <>
          <div
            style={{
              position: 'absolute',
              left: 64,
              top: 86,
              width: 1600,
              height: 440,
              display: 'flex',
              gap: 34,
            }}
          >
            <div
              style={{
                flex: 1,
                backgroundColor: TOKENS.cardElevated,
                border: `2.6px solid ${TOKENS.request}`,
                borderRadius: 24,
                padding: '32px 36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 12px 32px rgba(0,0,0,0.45)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <StatusBadge text="BLUEPRINT 1 • IN DESCRIPTION" tone="cyan" fontSize={20} />
                <VectorIcon kind="checklist" size={46} color={TOKENS.request} />
              </div>
              <div style={{ fontSize: 48, fontWeight: 900, color: TOKENS.textWhite }}>
                User Starter Rules
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { text: 'Read only what’s needed', show: pBlueprints >= 0.15 },
                  { text: 'Draft before sending', show: pBlueprints >= 0.45 },
                  { text: 'Confirm external changes', show: pBlueprints >= 0.75 },
                ].map((item) => (
                  <div
                    key={item.text}
                    style={{
                      opacity: item.show ? 1 : TOKENS.opacityReadableInactive,
                      fontSize: 32,
                      fontWeight: 700,
                      color: TOKENS.textPrimary,
                      backgroundColor: '#131D32',
                      border: `1.6px solid ${item.show ? TOKENS.request : TOKENS.border}`,
                      borderRadius: 12,
                      padding: '10px 18px',
                    }}
                  >
                    {item.text}
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                flex: 1,
                backgroundColor: TOKENS.cardElevated,
                border: `2.6px solid ${TOKENS.response}`,
                borderRadius: 24,
                padding: '32px 36px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 12px 32px rgba(0,0,0,0.45)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <StatusBadge text="BLUEPRINT 2 • IN DESCRIPTION" tone="violet" fontSize={20} />
                <VectorIcon kind="server" size={46} color={TOKENS.response} />
              </div>
              <div style={{ fontSize: 48, fontWeight: 900, color: TOKENS.textWhite }}>
                Builder Test Brief
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {[
                  { text: 'Isolated local sandbox', show: pBlueprints >= 0.30 },
                  { text: 'Read-only sample folder', show: pBlueprints >= 0.60 },
                  { text: 'No write tools', show: pBlueprints >= 0.85 },
                ].map((item) => (
                  <div
                    key={item.text}
                    style={{
                      opacity: item.show ? 1 : TOKENS.opacityReadableInactive,
                      fontSize: 32,
                      fontWeight: 700,
                      color: TOKENS.textPrimary,
                      backgroundColor: '#131D32',
                      border: `1.6px solid ${item.show ? TOKENS.response : TOKENS.border}`,
                      borderRadius: 12,
                      padding: '10px 18px',
                    }}
                  >
                    {item.text}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {pNotGuar > 0.1 && (
            <div
              style={{
                position: 'absolute',
                left: 0,
                right: 0,
                top: 566,
                display: 'flex',
                justifyContent: 'center',
                opacity: pNotGuar,
              }}
            >
              <StatusBadge
                text="GUIDANCE ≠ ENFORCED PERMISSION"
                tone="pending"
                fontSize={23}
              />
            </div>
          )}
        </>
      )}

      {/* =================================================================
          C6.3: BRIDGE TO NEXT QUESTION ("WHY AI PICKS THE WRONG TOOL")
          ================================================================= */}
      {isNext && (
        <>
          {/* Left: Model deciding */}
          <AppTile
            x={110}
            y={220}
            width={380}
            height={200}
            icon="ai"
            title="AI Model"
            subtitle="Choosing which tool to call"
            accent={TOKENS.headlineStart}
            opacity={pChallenge > 0.05 ? 1 : 0.85}
          />

          {/* Center-Right: Two overlapping tool cards + hesitating cursor */}
          <div
            style={{
              position: 'absolute',
              left: 710,
              top: 120,
              width: 560,
              opacity: pSame > 0.05 ? pSame : TOKENS.opacityReadableInactive,
              display: 'flex',
              flexDirection: 'column',
              gap: 32,
            }}
          >
            <div
              style={{
                backgroundColor: TOKENS.cardElevated,
                border: `2.4px solid ${pWhich > 0.2 && cursorY < 285 ? TOKENS.pending : TOKENS.border}`,
                borderRadius: 20,
                padding: '22px 26px',
              }}
            >
              <div style={{ fontSize: 32, fontWeight: 900, color: TOKENS.textWhite }}>
                search_customer_docs
              </div>
              <div style={{ fontSize: 28, color: TOKENS.textSecondary, marginTop: 6 }}>
                Find billing files and customer records
              </div>
            </div>

            <div
              style={{
                backgroundColor: TOKENS.cardElevated,
                border: `2.4px solid ${pWhich > 0.2 && cursorY >= 285 ? TOKENS.pending : TOKENS.border}`,
                borderRadius: 20,
                padding: '22px 26px',
              }}
            >
              <div style={{ fontSize: 32, fontWeight: 900, color: TOKENS.textWhite }}>
                find_invoice_records
              </div>
              <div style={{ fontSize: 28, color: TOKENS.textSecondary, marginTop: 6 }}>
                Find invoices and billing documents
              </div>
            </div>
          </div>

          {/* Hesitating pointer arrow */}
          {pWhich > 0.1 && (
            <DataLink
              x1={490}
              y1={320}
              x2={710}
              y2={cursorY}
              drawProgress={pWhich}
              color={TOKENS.pending}
              label="Which one?"
              labelTone="pending"
            />
          )}

          {/* Next Video Teaser Badge on Right */}
          {pNextVid > 0.05 && (
            <div
              style={{
                position: 'absolute',
                left: 1310,
                top: 165,
                width: 370,
                boxSizing: 'border-box',
                opacity: pNextVid,
                backgroundColor: '#131D32',
                border: `2.6px solid ${TOKENS.request}`,
                borderRadius: 22,
                padding: '24px 26px',
                boxShadow: '0 14px 36px rgba(0,0,0,0.55)',
              }}
            >
              <StatusBadge text="UP NEXT • MCP SERIES" tone="cyan" fontSize={18} />
              <div
                style={{
                  fontSize: 32,
                  fontWeight: 900,
                  color: TOKENS.textWhite,
                  marginTop: 14,
                  lineHeight: 1.2,
                }}
              >
                WHY AI PICKS THE WRONG TOOL
              </div>
              <div style={{ fontSize: 20, color: TOKENS.textSecondary, marginTop: 12 }}>
                Trace a wrong tool choice
              </div>
            </div>
          )}
        </>
      )}
    </SceneFrame>
  );
};

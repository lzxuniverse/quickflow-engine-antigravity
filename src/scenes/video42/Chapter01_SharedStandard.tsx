import React from 'react';
import { Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { VIDEO42_MANIFEST } from '../../data/video42Manifest';
import { SceneFrame } from '../../components/video42/SceneFrame';
import { StatusBadge, VectorIcon, IconKind } from '../../components/video42/VisualPrimitives';
import {
  getChapterClips,
  getCueFrame,
  progressFromCue,
  resolveActiveClipInChapter,
} from '../../timing/resolveCues';

const AI_APPS = ['AI App 1', 'AI App 2', 'AI App 3', 'AI App 4', 'AI App 5'];
const SERVICES: { label: string; icon: IconKind }[] = [
  { label: 'Files', icon: 'folder' },
  { label: 'Mail', icon: 'message' },
  { label: 'Calendar', icon: 'calendar' },
  { label: 'Chat', icon: 'draft' },
  { label: 'Database', icon: 'service' },
];

export const Chapter01_SharedStandard: React.FC = () => {
  const frame = useCurrentFrame();
  const clips = getChapterClips('CHAPTER 01');
  const { clip, clipIndex, localFrame } = resolveActiveClipInChapter(clips, frame);

  const isC1 = clipIndex === 0;
  const isC2 = clipIndex === 1;

  // C1.1 phrase anchors
  const pFourFive = isC1 ? progressFromCue(localFrame, clips[0], 'four_five', 18) : 1;
  const pTwenty = isC1 ? progressFromCue(localFrame, clips[0], 'twenty_bridges', 36) : 1;
  const pFiveMore = isC1 ? progressFromCue(localFrame, clips[0], 'five_more', 24) : 0;
  const pChangeOne = isC1 ? progressFromCue(localFrame, clips[0], 'change_one', 18) : 0;

  // C1.2 phrase anchors (demonstrating reuse!)
  const pClientSide = isC2 ? progressFromCue(localFrame, clips[1], 'client_side', 18) : 0;
  const pServerSide = isC2 ? progressFromCue(localFrame, clips[1], 'compatible_server', 18) : 0;
  const pAllFive = isC2 ? progressFromCue(localFrame, clips[1], 'all_five', 20) : 0;
  const pSecondApp = isC2 ? progressFromCue(localFrame, clips[1], 'second_app', 22) : 0;
  const pUsbc = isC2 ? progressFromCue(localFrame, clips[1], 'usbc', 16) : 0;
  const pNoCloud = isC2 ? progressFromCue(localFrame, clips[1], 'no_cloud', 18) : 0;

  // SFX 1 timing: C1.2 "USB-C"
  const sfxChimeFrame = clips[0].durationFrames + getCueFrame(clips[1], 'usbc');

  const leftX = 110;
  const leftW = 310;
  const rightX = 1308;
  const rightW = 310;

  const aiY = (idx: number) => 100 + idx * 108;
  const svcY = (idx: number) => 100 + idx * 108;

  const showFifthApp = isC1 && pFiveMore > 0.05;
  const activeAppCount = isC1 ? (showFifthApp ? 5 : 4) : 4;

  const visibleCount = isC1
    ? pFiveMore > 0.4
      ? 25
      : Math.round(pTwenty * 20)
    : 9;

  // Floating Callout Slot Exclusivity (>= 6 frames gap between USB-C exit & Cloud enter)
  const noCloudFrame = getCueFrame(clips[1], 'no_cloud');
  const usbcCardOpacity = isC2
    ? interpolate(pUsbc, [0, 1], [0, 1]) *
      interpolate(localFrame, [noCloudFrame - 12, noCloudFrame - 6], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  const cloudEntry = isC2
    ? interpolate(localFrame, [noCloudFrame, noCloudFrame + 14], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;
  const cloudXProgress = isC2 ? interpolate(localFrame, [noCloudFrame + 18, noCloudFrame + 34], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;
  const cloudFadeOut = isC2 ? interpolate(localFrame, [noCloudFrame + 68, noCloudFrame + 86], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }) : 0;
  const cloudOpacity = isC2 ? cloudEntry * cloudFadeOut : 0;

  const camScale =
    isC1 && pChangeOne > 0.1
      ? interpolate(pChangeOne, [0.1, 0.7], [1.0, 1.045], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
      : isC2 && pSecondApp > 0.1 && pUsbc < 0.2
      ? 1.04
      : 1.0;

  return (
    <SceneFrame
      chapterLabel="CHAPTER 01 • WHY A SHARED STANDARD?"
      header={clip.header}
      activeClip={clip}
      activeClipLocalFrame={localFrame}
      clips={clips}
      camera={{ scale: camScale }}
      stageNote="One client per server"
    >
      {/* SFX 1: Restrained interface-standard chime on C1.2 "USB-C" */}
      <Sequence from={sfxChimeFrame} durationInFrames={24}>
        <Audio src={staticFile(VIDEO42_MANIFEST.sfx.interfaceChime)} volume={0.22} />
      </Sequence>

      {/* Top Counter / Status Pill */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 12,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        {isC1 ? (
          <StatusBadge
            text={
              pChangeOne > 0.3
                ? '1 CHANGE → 4 BROKEN BRIDGES'
                : pFiveMore > 0.3
                ? '5 × 5 = 25 CUSTOM BRIDGES'
                : pTwenty < 1
                ? `BRIDGES SHOWN: ${visibleCount}/20`
                : '4 × 5 = 20 CUSTOM BRIDGES'
            }
            tone={pChangeOne > 0.3 ? 'pending' : 'danger'}
            fontSize={24}
          />
        ) : (
          <StatusBadge
            text={
              pSecondApp > 0.2
                ? 'REUSE EXISTING SERVERS'
                : pAllFive > 0.2
                ? '1 APP → 5 COMPATIBLE SERVERS'
                : 'STANDARDIZE BOTH SIDES'
            }
            tone={pSecondApp > 0.2 ? 'violet' : 'cyan'}
            fontSize={23}
          />
        )}
      </div>

      {/* SVG Integration Wires */}
      <svg
        width={1728}
        height={700}
        viewBox="0 0 1728 700"
        style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}
      >
        {/* C1.1: M x N Custom Bridges */}
        {isC1 &&
          Array.from({ length: activeAppCount }).map((_, i) =>
            SERVICES.map((_, j) => {
              const isNewApp = i === 4;
              const isChangedSvc = pChangeOne > 0.2 && j === 2 && i < 4;
              const idxLinear = i * 5 + j;
              const linkVisible = isNewApp
                ? pFiveMore > j * 0.14
                : pTwenty > idxLinear / 20;

              if (!linkVisible) return null;

              const stroke = isChangedSvc
                ? TOKENS.pending
                : isNewApp
                ? TOKENS.headlineStart
                : TOKENS.danger;

              const opacity =
                pChangeOne > 0.2
                  ? isChangedSvc
                    ? 0.95
                    : 0.2
                  : isNewApp
                  ? 0.9
                  : 0.55;

              return (
                <line
                  key={`mxn-${i}-${j}`}
                  x1={leftX + leftW}
                  y1={aiY(i) + 42}
                  x2={rightX}
                  y2={svcY(j) + 42}
                  stroke={stroke}
                  strokeWidth={isChangedSvc || isNewApp ? 4 : 2.2}
                  opacity={opacity}
                />
              );
            })
          )}

        {/* C1.2: Fan-out from AI App 1 to ALL 5 compatible servers (Direct links, NO central hub!) */}
        {isC2 &&
          SERVICES.map((_, j) => {
            const x1 = leftX + leftW + 10;
            const y1 = aiY(0) + 42;
            const x2 = rightX - 10;
            const y2 = svcY(j) + 42;
            const progress = Math.max(pClientSide * 0.4, pAllFive);
            const curX = x1 + (x2 - x1) * progress;
            const curY = y1 + (y2 - y1) * progress;

            return (
              <g key={`app1-svc-${j}`} opacity={pSecondApp > 0.2 ? 0.52 : 0.92}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={curX}
                  y2={curY}
                  stroke={TOKENS.request}
                  strokeWidth={3.4}
                />
                <rect x={x1 - 8} y={y1 - 9} width={16} height={18} rx={4} fill={TOKENS.request} />
                {progress > 0.92 && (
                  <rect x={x2 - 8} y={y2 - 9} width={16} height={18} rx={4} fill={TOKENS.request} />
                )}
              </g>
            );
          })}

        {/* C1.2: AI App 2 REUSING those exact same 5 server implementations! */}
        {isC2 &&
          pSecondApp > 0.05 &&
          SERVICES.map((_, j) => {
            const x1 = leftX + leftW + 10;
            const y1 = aiY(1) + 42;
            const x2 = rightX - 10;
            const y2 = svcY(j) + 42;
            const curX = x1 + (x2 - x1) * pSecondApp;
            const curY = y1 + (y2 - y1) * pSecondApp;

            return (
              <g key={`app2-svc-${j}`} opacity={0.95}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={curX}
                  y2={curY}
                  stroke={TOKENS.request}
                  strokeWidth={3.6}
                />
                <rect x={x1 - 8} y={y1 - 9} width={16} height={18} rx={4} fill={TOKENS.response} />
                {pSecondApp > 0.92 && (
                  <rect x={x2 - 8} y={y2 - 9} width={16} height={18} rx={4} fill={TOKENS.request} />
                )}
              </g>
            );
          })}
      </svg>

      {/* Left Column: AI Apps */}
      {AI_APPS.slice(0, activeAppCount).map((name, i) => {
        const isFifth = i === 4;
        const isActiveC2 =
          isC2 && ((i === 0 && pAllFive > 0.1) || (i === 1 && pSecondApp > 0.1));
        const opacity = isFifth
          ? pFiveMore
          : isC2 && i >= 2
          ? TOKENS.opacityReadableInactive
          : pFourFive;

        const borderColor = isC2
          ? i === 1 && pSecondApp > 0.2
            ? TOKENS.response
            : i === 0 && pClientSide > 0.2
            ? TOKENS.request
            : TOKENS.border
          : isFifth
          ? TOKENS.headlineStart
          : TOKENS.border;

        return (
          <div
            key={name}
            style={{
              position: 'absolute',
              left: leftX,
              top: aiY(i),
              width: leftW,
              height: 84,
              opacity,
              transform: `scale(${isActiveC2 ? 1.02 : 1})`,
              backgroundColor: isActiveC2 ? TOKENS.cardElevated : TOKENS.card,
              border: `2.2px solid ${borderColor}`,
              borderRadius: 16,
              padding: '0 20px',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: isActiveC2
                ? `0 12px 32px rgba(0,0,0,0.45), 0 0 0 1.5px ${borderColor}66`
                : '0 6px 0 #0D1424',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <VectorIcon kind="ai" size={34} color={TOKENS.textPrimary} />
              <div style={{ fontSize: 26, fontWeight: 800, color: TOKENS.textWhite }}>{name}</div>
            </div>
          </div>
        );
      })}

      {/* Right Column: Generic Services (Reused MCP Servers) */}
      {SERVICES.map((svc, j) => {
        const isChanged = isC1 && pChangeOne > 0.2 && j === 2;
        return (
          <div
            key={svc.label}
            style={{
              position: 'absolute',
              left: rightX,
              top: svcY(j),
              width: rightW,
              height: 84,
              opacity: pFourFive,
              backgroundColor: isC2 && pServerSide > 0.2 ? TOKENS.cardElevated : TOKENS.card,
              border: `2.2px solid ${
                isChanged
                  ? TOKENS.pending
                  : isC2 && pServerSide > 0.2
                  ? TOKENS.request
                  : TOKENS.border
              }`,
              borderRadius: 16,
              padding: '0 20px',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 6px 0 #0D1424',
            }}
          >
            {isC2 && pServerSide > 0.2 && (
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: TOKENS.canvas,
                  backgroundColor: TOKENS.request,
                  padding: '4px 10px',
                  borderRadius: 8,
                }}
              >
                SERVER
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <VectorIcon
                kind={svc.icon}
                size={34}
                color={isChanged ? TOKENS.pending : TOKENS.textPrimary}
              />
              <div style={{ fontSize: 26, fontWeight: 800, color: TOKENS.textWhite }}>
                {svc.label}
              </div>
            </div>
          </div>
        );
      })}

      {/* C1.1 Maintenance Label on changed service */}
      {isC1 && pChangeOne > 0.25 && (
        <div style={{ position: 'absolute', left: 720, top: 292, opacity: pChangeOne }}>
          <StatusBadge text="MAINTENANCE REQUIRED" tone="pending" fontSize={26} />
        </div>
      )}

      {/* C1.2 Protocol / Reuse label on direct links (when neither modal is up) */}
      {isC2 && pSecondApp > 0.25 && usbcCardOpacity < 0.1 && cloudOpacity < 0.1 && (
        <div
          style={{
            position: 'absolute',
            left: 635,
            top: 470,
            backgroundColor: '#111A2C',
            border: `2px solid ${TOKENS.response}`,
            borderRadius: 14,
            padding: '10px 24px',
            fontSize: 23,
            fontWeight: 800,
            color: TOKENS.textWhite,
            boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
          }}
        >
          Same servers. Another app.
        </div>
      )}

      {/* C1.2 Brief USB-C Analogy Card (unmounts >= 6 frames before Cloud card) */}
      {usbcCardOpacity > 0.02 && (
        <div
          style={{
            position: 'absolute',
            left: 590,
            top: 230,
            width: 548,
            opacity: usbcCardOpacity,
            backgroundColor: '#121D32',
            border: `2.5px solid ${TOKENS.request}`,
            borderRadius: 20,
            padding: '24px 30px',
            textAlign: 'center',
            boxShadow: '0 16px 40px rgba(0,0,0,0.65)',
          }}
        >
          <div style={{ fontSize: 20, fontWeight: 800, color: TOKENS.request, letterSpacing: '0.1em' }}>
            ANALOGY: USB-C
          </div>
          <div style={{ fontSize: 32, fontWeight: 900, color: TOKENS.textWhite, marginTop: 8 }}>
            Matching Interfaces on Both Sides
          </div>
          <div style={{ fontSize: 23, color: TOKENS.textSecondary, marginTop: 8 }}>
            Shared interface. No central machine.
          </div>
        </div>
      )}

      {/* C1.2 Hypothetical Central Cloud — Crossed Out & Removed */}
      {cloudOpacity > 0.02 && (
        <div
          style={{
            position: 'absolute',
            left: 654,
            top: 215,
            width: 420,
            height: 220,
            opacity: cloudOpacity,
            backgroundColor: 'rgba(20, 28, 46, 0.95)',
            border: `2.2px dashed ${TOKENS.danger}`,
            borderRadius: 22,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            boxShadow: '0 14px 36px rgba(0,0,0,0.6)',
          }}
        >
          <VectorIcon kind="cloud" size={64} color={TOKENS.textMuted} />
          <div style={{ fontSize: 26, fontWeight: 800, color: TOKENS.textSecondary }}>
            Mandatory “MCP Cloud”?
          </div>
          <StatusBadge text="NO CENTRAL BROKER REQUIRED" tone="danger" fontSize={19} />

          {cloudXProgress > 0.05 && (
            <svg
              width={420}
              height={220}
              style={{ position: 'absolute', left: 0, top: 0, pointerEvents: 'none' }}
            >
              <line
                x1={50}
                y1={36}
                x2={50 + 320 * cloudXProgress}
                y2={36 + 148 * cloudXProgress}
                stroke={TOKENS.danger}
                strokeWidth={7}
                strokeLinecap="round"
              />
              <line
                x1={370}
                y1={36}
                x2={370 - 320 * cloudXProgress}
                y2={36 + 148 * cloudXProgress}
                stroke={TOKENS.danger}
                strokeWidth={7}
                strokeLinecap="round"
              />
            </svg>
          )}
        </div>
      )}
    </SceneFrame>
  );
};

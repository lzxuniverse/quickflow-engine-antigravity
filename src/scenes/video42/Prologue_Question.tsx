import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { SceneFrame } from '../../components/video42/SceneFrame';
import { DataLink, StatusBadge, VectorIcon, IconKind } from '../../components/video42/VisualPrimitives';
import {
  getChapterClips,
  progressFromCue,
  resolveActiveClipInChapter,
} from '../../timing/resolveCues';

export const Prologue_Question: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const clips = getChapterClips('PROLOGUE');
  const { clip, clipIndex, localFrame } = resolveActiveClipInChapter(clips, frame);

  const isP1 = clipIndex === 0;
  const isP2 = clipIndex === 1;

  // P.1 semantic phrase anchors
  const p1Open = isP1 ? progressFromCue(localFrame, clips[0], 'one_request_open', 12) : 1;
  const p1Invoice = isP1 ? progressFromCue(localFrame, clips[0], 'find_invoice', 14) : 1;
  const p1Calendar = isP1 ? progressFromCue(localFrame, clips[0], 'check_calendar', 14) : 1;
  const p1Draft = isP1 ? progressFromCue(localFrame, clips[0], 'reminder_draft', 14) : 1;
  const p1Diff = isP1 ? progressFromCue(localFrame, clips[0], 'wired_differently', 16) : 1;

  // P.2 semantic phrase anchors (transition starts immediately as "MCP gives AI apps..." begins!)
  const p2SharedMorph = isP2
    ? interpolate(localFrame, [0, 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : 0;
  const p2Shared = isP2 ? progressFromCue(localFrame, clips[1], 'shared_interface', 14) : 0;
  const p2Discover = isP2 ? progressFromCue(localFrame, clips[1], 'discover', 16) : 0;
  const p2NotDecide = isP2 ? progressFromCue(localFrame, clips[1], 'does_not_decide', 16) : 0;
  const p2Policies = isP2 ? progressFromCue(localFrame, clips[1], 'enforces_policies', 16) : 0;

  const isShared = isP2 && p2SharedMorph > 0.35;
  const linkColor = isShared ? TOKENS.request : TOKENS.danger;

  const enterScale = spring({ frame: frame + 6, fps, config: { damping: 16, stiffness: 120 } });

  const camScale = isP2
    ? interpolate(p2NotDecide, [0, 1], [1.0, 1.045], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : 1.0;
  const camX = isP2
    ? interpolate(p2NotDecide, [0, 1], [0, 36], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })
    : 0;

  const discoverPacket =
    isP2 && (p2Discover > 0.15 || p2Shared > 0.2) && p2NotDecide < 0.7
      ? (localFrame % 36) / 36
      : undefined;

  const services: {
    icon: IconKind;
    serviceName: string;
    idleText: string;
    resultText: string;
    reveal: number;
    y: number;
    badge?: { text: string; tone: 'pending' | 'success' };
  }[] = [
    {
      icon: 'folder',
      serviceName: 'Files',
      idleText: 'Document & invoice storage',
      resultText: 'Invoice found: Acme #4092 • $2,400',
      reveal: p1Invoice,
      y: 74,
    },
    {
      icon: 'calendar',
      serviceName: 'Calendar',
      idleText: 'Schedule & availability',
      resultText: 'Opening found: Fri 14:00–14:30 (London)',
      reveal: p1Calendar,
      y: 262,
    },
    {
      icon: 'draft',
      serviceName: 'Draft Tool',
      idleText: 'Message draft store',
      resultText: 'Reminder prepared for review',
      reveal: p1Draft,
      y: 450,
      badge: { text: 'DRAFT — NOT SENT', tone: 'pending' },
    },
  ];

  return (
    <SceneFrame
      header={clip.header}
      activeClip={clip}
      activeClipLocalFrame={localFrame}
      clips={clips}
      camera={{ scale: camScale, translateX: camX }}
      showSubtleGrid={true}
      stageNote={
        isP2
          ? 'MCP: Model Context Protocol'
          : 'Illustrative example'
      }
    >
      {/* Left Central Generic AI App (Tighter, cleaner, immediately readable Request) */}
      <div
        style={{
          position: 'absolute',
          left: 88,
          top: 108,
          width: 494,
          height: 430,
          transform: `scale(${enterScale})`,
          backgroundColor: TOKENS.card,
          border: `2.6px solid ${p2NotDecide > 0.3 ? TOKENS.headlineStart : TOKENS.request}`,
          borderRadius: 24,
          padding: '26px 28px',
          boxSizing: 'border-box',
          boxShadow: '0 12px 32px rgba(0,0,0,0.45)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <VectorIcon kind="ai" size={46} color={TOKENS.request} />
            <div style={{ fontSize: 34, fontWeight: 900, color: TOKENS.textWhite }}>AI App</div>
          </div>
          {p2NotDecide > 0.25 && (
            <StatusBadge
              text={p2Policies > 0.25 ? 'DECIDES + POLICY' : 'DECIDES ACTIONS'}
              tone="violet"
              fontSize={18}
            />
          )}
        </div>

        {/* Immediately Readable User Request */}
        <div
          style={{
            opacity: Math.max(0.92, p1Open),
            backgroundColor: '#131D32',
            border: `2px solid ${TOKENS.request}`,
            borderRadius: 18,
            padding: '20px 22px',
          }}
        >
          <div style={{ fontSize: 18, fontWeight: 800, color: TOKENS.request, marginBottom: 8 }}>
            USER REQUEST
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, color: TOKENS.textWhite, lineHeight: 1.38 }}>
            Find invoice → Check calendar → Draft reminder
          </div>
        </div>

        {/* Policy / Decision Footer inside AI App (no clutter) */}
        <div
          style={{
            backgroundColor: '#16223A',
            border: `1.8px solid ${p2NotDecide > 0.3 ? TOKENS.headlineStart : TOKENS.borderSubtle}`,
            borderRadius: 14,
            padding: '14px 18px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <VectorIcon
            kind={p2Policies > 0.3 ? 'shield' : 'ai'}
            size={30}
            color={p2Policies > 0.3 ? TOKENS.pending : TOKENS.headlineStart}
          />
          <div style={{ fontSize: 22, fontWeight: 700, color: TOKENS.textPrimary }}>
            {p2Policies > 0.3
              ? 'Enforces app policies'
              : p2NotDecide > 0.3
              ? 'App decides actions'
              : 'Coordinates 3 services'}
          </div>
        </div>
      </div>

      {/* Right Column: Service Cards Visible Early (0.62) -> Activate & Reveal Results Progressively */}
      {services.map((svc) => {
        const resultActive = svc.reveal > 0.35;
        const activeOp = p2NotDecide > 0.3 ? 0.9 : resultActive ? 1.0 : 0.9;
        const borderAccent = isShared
          ? TOKENS.request
          : resultActive && svc.badge
          ? TOKENS.pending
          : resultActive
          ? TOKENS.success
          : TOKENS.border;

        return (
          <div
            key={svc.serviceName}
            style={{
              position: 'absolute',
              left: 1120,
              top: svc.y,
              width: 510,
              height: 152,
              opacity: activeOp,
              transform: `scale(${resultActive ? 1 : 0.98})`,
              backgroundColor: resultActive ? TOKENS.cardElevated : TOKENS.card,
              border: `2.4px solid ${borderAccent}`,
              borderRadius: 20,
              padding: '16px 22px',
              boxSizing: 'border-box',
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              boxShadow: resultActive ? '0 10px 24px rgba(0,0,0,0.4)' : '0 6px 0 #0D1424',
            }}
          >
            <div
              style={{
                width: 62,
                height: 62,
                borderRadius: 14,
                backgroundColor: '#131C30',
                border: `1.6px solid ${borderAccent}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <VectorIcon kind={svc.icon} size={36} color={TOKENS.textPrimary} />
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <div style={{ fontSize: 27, fontWeight: 900, color: TOKENS.textWhite }}>
                  {svc.serviceName}
                </div>
                {resultActive && svc.badge && (
                  <StatusBadge text={svc.badge.text} tone={svc.badge.tone} fontSize={18} />
                )}
              </div>
              <div
                style={{
                  fontSize: 20,
                  fontWeight: resultActive ? 700 : 600,
                  color: resultActive ? TOKENS.textPrimary : TOKENS.textSecondary,
                  marginTop: 6,
                }}
              >
                {resultActive ? svc.resultText : svc.idleText}
              </div>
            </div>
          </div>
        );
      })}

      {/* Connectors terminating cleanly at Service representations */}
      <DataLink
        x1={582}
        y1={226}
        x2={1120}
        y2={150}
        curveY={-22}
        drawProgress={p1Diff}
        color={linkColor}
        showStandardPlugs={isShared}
        showMismatchX={!isShared && p1Diff > 0.6}
        label={isShared ? 'MCP' : p1Diff > 0.7 ? 'Custom A' : undefined}
        labelTone={isShared ? 'cyan' : 'danger'}
        opacity={p2NotDecide > 0.3 ? 0.85 : 1}
      />
      <DataLink
        x1={582}
        y1={323}
        x2={1120}
        y2={338}
        drawProgress={p1Diff}
        requestPacket={discoverPacket}
        color={linkColor}
        showStandardPlugs={isShared}
        showMismatchX={!isShared && p1Diff > 0.6}
        label={
          p2Discover > 0.25
            ? 'MCP • Discover & Request'
            : isShared
            ? 'MCP Shared Interface'
            : p1Diff > 0.7
            ? 'Custom B'
            : undefined
        }
        labelTone={isShared ? 'cyan' : 'danger'}
      />
      <DataLink
        x1={582}
        y1={420}
        x2={1120}
        y2={526}
        curveY={22}
        drawProgress={p1Diff}
        color={linkColor}
        showStandardPlugs={isShared}
        showMismatchX={!isShared && p1Diff > 0.6}
        label={isShared ? 'MCP' : p1Diff > 0.7 ? 'Custom C' : undefined}
        labelTone={isShared ? 'cyan' : 'danger'}
        opacity={p2NotDecide > 0.3 ? 0.85 : 1}
      />

      {/* P.2 Discover Menu Icon */}
      {p2Discover > 0.05 && (
        <div
          style={{
            position: 'absolute',
            left: 680,
            top: 18,
            opacity: p2Discover,
            backgroundColor: '#131E34',
            border: `2px solid ${TOKENS.request}`,
            borderRadius: 14,
            padding: '10px 20px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            boxShadow: '0 8px 24px rgba(0,0,0,0.4)',
          }}
        >
          <VectorIcon kind="menu" size={28} color={TOKENS.request} />
          <div style={{ fontSize: 22, fontWeight: 800, color: TOKENS.textPrimary }}>
            Discover: “What can you do?”
          </div>
        </div>
      )}
    </SceneFrame>
  );
};

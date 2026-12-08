import React from 'react';
import { useCurrentFrame } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { V42_FIXTURE } from '../../data/video42';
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
  travelProgress,
  progressFromCue,
  resolveActiveClipInChapter,
} from '../../timing/resolveCues';

export const Chapter04_Primitives: React.FC = () => {
  const frame = useCurrentFrame();
  const clips = getChapterClips('CHAPTER 04');
  const { clip, clipIndex, localFrame } = resolveActiveClipInChapter(clips, frame);

  const isTools = clipIndex === 0;
  const isResources = clipIndex === 1;
  const isPrompts = clipIndex === 2;

  // C4.1 cues
  const tFlow = isTools ? progressFromCue(localFrame, clips[0], 'searching_preparing', 18) : 1;
  const tOwner = isTools ? progressFromCue(localFrame, clips[0], 'model_controlled', 16) : 1;
  const tPerms = isTools ? progressFromCue(localFrame, clips[0], 'permissions_apply', 16) : 1;

  // C4.2 cues
  const rDoc = isResources ? progressFromCue(localFrame, clips[1], 'a_document', 16) : 1;
  const rHost = isResources ? progressFromCue(localFrame, clips[1], 'host_decides', 16) : 1;
  const rCaveats = isResources ? progressFromCue(localFrame, clips[1], 'not_automatically', 16) : 0;

  // C4.3 cues
  const pInvoice = isPrompts ? progressFromCue(localFrame, clips[2], 'review_invoice', 16) : 0;
  const pGuidance = isPrompts ? progressFromCue(localFrame, clips[2], 'supplies_guidance', 16) : 0;
  const pNotEvery = isPrompts ? progressFromCue(localFrame, clips[2], 'not_every_server', 16) : 0;

  // Return to compact comparison at end of C4.3 ("not every server")
  if (isPrompts && pNotEvery > 0.25) {
    return (
      <SceneFrame
        chapterLabel="CHAPTER 04 • TOOLS, RESOURCES AND PROMPTS"
        header={clip.header}
        activeClip={clip}
        activeClipLocalFrame={localFrame}
        clips={clips}
        camera={{ scale: 1.0 }}
        stageNote="Servers expose what they support"
      >
        <div
          style={{
            position: 'absolute',
            left: 64,
            top: 46,
            width: 1600,
            height: 540,
            display: 'flex',
            gap: 28,
          }}
        >
          {[
            {
              icon: 'wrench' as const,
              title: 'TOOLS → ACTIONS',
              example: 'e.g. Find files, Prepare draft',
              owner: 'Usually model-selected',
              support: 'Supported: Yes',
              accent: TOKENS.request,
            },
            {
              icon: 'eye' as const,
              title: 'RESOURCES → CONTEXT',
              example: 'e.g. Attached invoice reference',
              owner: 'Application-controlled',
              support: 'Supported: Yes',
              accent: TOKENS.success,
            },
            {
              icon: 'prompt' as const,
              title: 'PROMPTS → INSTRUCTIONS',
              example: 'e.g. “Review an invoice”',
              owner: 'User-controlled',
              support: 'Optional / Varies by app',
              accent: TOKENS.response,
            },
          ].map((c) => (
            <div
              key={c.title}
              style={{
                flex: 1,
                backgroundColor: TOKENS.cardElevated,
                border: `2.4px solid ${c.accent}`,
                borderRadius: 22,
                padding: '26px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 10px 0 #0D1424',
              }}
            >
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 16 }}>
                  <VectorIcon kind={c.icon} size={42} color={c.accent} />
                  <div style={{ fontSize: 27, fontWeight: 900, color: TOKENS.textWhite }}>{c.title}</div>
                </div>
                <div style={{ fontSize: 22, fontWeight: 700, color: TOKENS.textPrimary, marginBottom: 14 }}>
                  {c.example}
                </div>
                <div style={{ fontSize: 20, color: TOKENS.textSecondary }}>{c.owner}</div>
              </div>
              <StatusBadge text={c.support} tone={c.support.includes('Optional') ? 'pending' : 'success'} fontSize={19} />
            </div>
          ))}
        </div>
      </SceneFrame>
    );
  }

  // =========================================================================
  // PROGRESSIVE FOCUSED DEMONSTRATION 1: TOOLS (Invoked Action -> Result)
  // =========================================================================
  if (isTools) {
    const flowStart = getCueFrame(clips[0], 'searching_preparing');
    const reqT = travelProgress(localFrame, flowStart + 18, 30);
    const resT = travelProgress(localFrame, flowStart + 48, 30);
    const resultReady = localFrame >= flowStart + 48;
    return (
      <SceneFrame
        chapterLabel="CHAPTER 04 • TOOLS, RESOURCES AND PROMPTS"
        header={clip.header}
        activeClip={clip}
        activeClipLocalFrame={localFrame}
        clips={clips}
        camera={{ scale: tOwner > 0.2 ? 1.035 : 1.0 }}
        stageNote="Tools = Actions • Model-selected"
      >
        <AppTile
          x={96}
          y={170}
          width={410}
          height={230}
          icon="ai"
          title="AI Model + Host"
          subtitle="Model selects • Host checks"
          accent={TOKENS.request}
          badge={tOwner > 0.2 ? { text: 'MODEL-CONTROLLED', tone: 'cyan' } : undefined}
          elevated
        />

        <DataLink
          x1={506}
          y1={285}
          x2={816}
          y2={285}
          drawProgress={tFlow}
          requestPacket={reqT}
          responsePacket={resT}
          showStandardPlugs={true}
          color={TOKENS.request}
          label="Invoke: Find files"
        />

        <AppTile
          x={816}
          y={170}
          width={430}
          height={230}
          icon="wrench"
          title="Tool Execution"
          subtitle={`Find files / Prepare draft`}
          accent={TOKENS.request}
          badge={tPerms > 0.2 ? { text: 'PERMISSIONS APPLY', tone: 'pending' } : undefined}
          elevated
        />

        <div
          style={{
            position: 'absolute',
            left: 1296,
            top: 170,
            width: 340,
            height: 230,
            opacity: resultReady ? 1 : TOKENS.opacityReadableInactive,
            backgroundColor: '#132138',
            border: `2.4px solid ${TOKENS.success}`,
            borderRadius: 20,
            padding: '24px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <StatusBadge text={resultReady ? 'TOOL RESULT' : 'AWAITING RESULT'} tone={resultReady ? 'success' : 'pending'} fontSize={20} />
          <div style={{ fontSize: 26, fontWeight: 900, color: TOKENS.textWhite }}>
            {resultReady ? V42_FIXTURE.fileName : 'Finding invoice…'}
          </div>
          <div style={{ fontSize: 20, color: TOKENS.textSecondary }}>
            {localFrame >= flowStart + 78 ? 'Result enters app context' : 'Server processes request'}
          </div>
        </div>
      </SceneFrame>
    );
  }

  // =========================================================================
  // PROGRESSIVE FOCUSED DEMONSTRATION 2: RESOURCES (Context Supplied to App)
  // =========================================================================
  if (isResources) {
    const readStart = getCueFrame(clips[1], 'a_document');
    const reqT = travelProgress(localFrame, readStart + 18, 30);
    const resT = travelProgress(localFrame, readStart + 48, 30);
    return (
      <SceneFrame
        chapterLabel="CHAPTER 04 • TOOLS, RESOURCES AND PROMPTS"
        header={clip.header}
        activeClip={clip}
        activeClipLocalFrame={localFrame}
        clips={clips}
        camera={{ scale: rHost > 0.2 ? 1.035 : 1.0 }}
        stageNote="Resource read ≠ tool call"
      >
        {/* Left: Concrete Contextual Document Resource (Reflowed vertically for 830px stage) */}
        <div
          style={{
            position: 'absolute',
            left: 84,
            top: 145,
            width: 520,
            height: 450,
            backgroundColor: TOKENS.cardElevated,
            border: `2.6px solid ${TOKENS.success}`,
            borderRadius: 24,
            padding: '28px 30px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: `0 12px 32px rgba(0,0,0,0.45)`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <VectorIcon kind="doc" size={40} color={TOKENS.success} />
              <div style={{ fontSize: 28, fontWeight: 900, color: TOKENS.textWhite }}>
                Invoice Resource
              </div>
            </div>
            <StatusBadge text="READ-ONLY" tone="success" fontSize={18} />
          </div>

          <div
            style={{
              backgroundColor: '#121B2E',
              border: `1.8px solid ${TOKENS.success}`,
              borderRadius: 16,
              padding: '22px 24px',
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 800, color: TOKENS.textSecondary }}>
              RESOURCE URI
            </div>
            <div style={{ fontSize: 23, fontWeight: 800, color: TOKENS.textWhite, marginTop: 8 }}>
              file:///invoices/Acme_4092.pdf
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#A7F3D0', marginTop: 10 }}>
              Invoice #4092 • $2,400 USD
            </div>
          </div>

          <div style={{ fontSize: 21, fontWeight: 700, color: TOKENS.textSecondary }}>
            Exposed by server
          </div>
        </div>

        <DataLink
          x1={864}
          y1={370}
          x2={604}
          y2={370}
          drawProgress={rDoc}
          requestPacket={reqT}
          responsePacket={resT}
          showStandardPlugs={true}
          color={TOKENS.request}
          label="resources/read"
          labelTone="cyan"
        />

        {/* Right: Progressive Visual Beats (Read resource -> Include context) */}
        <div
          style={{
            position: 'absolute',
            left: 864,
            top: 145,
            width: 770,
            height: 450,
            opacity: Math.max(0.9, rHost),
            backgroundColor: TOKENS.cardElevated,
            border: `2.6px solid ${TOKENS.request}`,
            borderRadius: 24,
            padding: '28px 30px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: `0 12px 32px rgba(0,0,0,0.45)`,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <VectorIcon kind="eye" size={40} color={TOKENS.success} />
              <div style={{ fontSize: 29, fontWeight: 900, color: TOKENS.textWhite }}>
                AI App Context
              </div>
            </div>
            <StatusBadge text="APP-CONTROLLED" tone="cyan" fontSize={19} />
          </div>

          <div style={{ display: 'flex', gap: 18 }}>
            <div
              style={{
                flex: 1,
                backgroundColor: '#131D32',
                border: `2px solid ${rDoc > 0.2 ? TOKENS.success : TOKENS.border}`,
                borderRadius: 16,
                padding: '18px 20px',
                opacity: Math.max(0.9, rDoc),
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 800, color: TOKENS.success }}>STEP 1</div>
              <div style={{ fontSize: 25, fontWeight: 900, color: TOKENS.textWhite, marginTop: 6 }}>
                Read resource
              </div>
              <div style={{ fontSize: 19, fontWeight: 700, color: TOKENS.textSecondary, marginTop: 6 }}>
                resources/read
              </div>
            </div>

            <div
              style={{
                flex: 1,
                backgroundColor: '#131D32',
                border: `2px solid ${rHost > 0.2 ? TOKENS.request : TOKENS.border}`,
                borderRadius: 16,
                padding: '18px 20px',
                opacity: Math.max(0.9, rHost),
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 800, color: TOKENS.request }}>STEP 2</div>
              <div style={{ fontSize: 25, fontWeight: 900, color: TOKENS.textWhite, marginTop: 6 }}>
                Include context
              </div>
              <div style={{ fontSize: 19, fontWeight: 700, color: TOKENS.textSecondary, marginTop: 6 }}>
                Selected by app
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
            <StatusBadge text="RESOURCE READ ≠ TOOL CALL" tone="neutral" fontSize={18} />
            <div style={{ display: 'flex', gap: 10, opacity: rCaveats }}>
              <StatusBadge text="Current?" tone="pending" fontSize={19} />
              <StatusBadge text="Trustworthy?" tone="pending" fontSize={19} />
              <StatusBadge text="Safe?" tone="pending" fontSize={19} />
            </div>
          </div>
        </div>
      </SceneFrame>
    );
  }

  // =========================================================================
  // PROGRESSIVE FOCUSED DEMONSTRATION 3: PROMPTS (Reusable Template Selected)
  // =========================================================================
  return (
    <SceneFrame
      chapterLabel="CHAPTER 04 • TOOLS, RESOURCES AND PROMPTS"
      header={clip.header}
      activeClip={clip}
      activeClipLocalFrame={localFrame}
      clips={clips}
      camera={{ scale: pGuidance > 0.2 ? 1.035 : 1.0 }}
      stageNote="Reusable templates • User-selected"
    >
      <AppTile
        x={110}
        y={165}
        width={480}
        height={240}
        icon="prompt"
        title="“Review an invoice”"
        subtitle="Reusable prompt template from server"
        accent={TOKENS.response}
        badge={pInvoice > 0.1 ? { text: 'USER-CONTROLLED SELECTION', tone: 'violet' } : undefined}
        elevated
      />

      <DataLink
        x1={870}
        y1={285}
        x2={590}
        y2={285}
        drawProgress={pGuidance}
        responsePacket={travelProgress(localFrame, getCueFrame(clips[2], 'supplies_guidance') + 18, 30)}
        showStandardPlugs={true}
        color={TOKENS.response}
        label="Supplies guidance"
        labelTone="violet"
      />

      <div
        style={{
          position: 'absolute',
          left: 870,
          top: 96,
          width: 760,
          height: 410,
          opacity: Math.max(0.9, pGuidance),
          backgroundColor: TOKENS.cardElevated,
          border: `2.6px solid ${TOKENS.response}`,
          borderRadius: 24,
          padding: '26px 30px',
          boxSizing: 'border-box',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          boxShadow: `0 12px 32px rgba(0,0,0,0.45)`,
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 900, color: TOKENS.textWhite }}>
          Template Supplies Structured Guidance
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            '1. Check invoice amount & due date',
            '2. Check Friday calendar opening',
            '3. Draft reminder for user review',
          ].map((step, idx) => {
            const activeStep = Math.min(2, Math.floor((localFrame / 140) % 3));
            const isHighlighted = pGuidance > 0.3 && activeStep === idx;
            return (
              <div
                key={step}
                style={{
                  backgroundColor: isHighlighted ? '#1C294A' : '#131D32',
                  border: `1.8px solid ${isHighlighted ? TOKENS.request : TOKENS.border}`,
                  borderRadius: 12,
                  padding: '12px 18px',
                  fontSize: 25,
                  fontWeight: 800,
                  color: isHighlighted ? TOKENS.textWhite : TOKENS.textPrimary,
                }}
              >
                {step}
              </div>
            );
          })}
        </div>
        <StatusBadge text="GUIDANCE ≠ GUARANTEED EXECUTION" tone="pending" fontSize={19} />
      </div>
    </SceneFrame>
  );
};

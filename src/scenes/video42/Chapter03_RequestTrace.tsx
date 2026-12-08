import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { V42_FIXTURE } from '../../data/video42';
import { SceneFrame } from '../../components/video42/SceneFrame';
import {
  DataLink,
  DetailOverlayCard,
  StatusBadge,
  VectorIcon,
} from '../../components/video42/VisualPrimitives';
import {
  getChapterClips,
  getCueFrame,
  progressFromCue,
  resolveActiveClipInChapter,
  travelProgress,
} from '../../timing/resolveCues';

export const Chapter03_RequestTrace: React.FC = () => {
  const frame = useCurrentFrame();
  const clips = getChapterClips('CHAPTER 03');
  const { clip, clipIndex, localFrame } = resolveActiveClipInChapter(clips, frame);

  const isDiscover = clipIndex === 0; // C3.1 Orientation Map + Tool Menu
  const isSelect = clipIndex === 1;   // C3.2 Focused Host Decision vs Client Send
  const isParallel = clipIndex === 2; // C3.3 Focused View A & B (Enlarged File + Calendar Lanes)
  const isRead = clipIndex === 3;     // C3.4 Focused View C (Read Invoice + Combine)
  const isDraft = clipIndex === 4;    // C3.5 Focused View D (Prepare Draft — NOT SENT)
  const isAnswer = clipIndex === 5;   // C3.6 Dedicated Result Payoff -> Brief Overview Return

  // Semantic cues
  const c1Example = isDiscover ? progressFromCue(localFrame, clips[0], 'our_example', 16) : 1;
  const c1Connected = isDiscover ? progressFromCue(localFrame, clips[0], 'already_connected', 16) : 1;
  const c1ToolListsStart = getCueFrame(clips[0], 'tool_lists');
  const c1Inputs = isDiscover ? progressFromCue(localFrame, clips[0], 'inputs_expects', 18) : 0;
  const c1NotUnlimited = isDiscover ? progressFromCue(localFrame, clips[0], 'not_unlimited', 16) : 0;

  const c2TwoActions = isSelect ? progressFromCue(localFrame, clips[1], 'two_actions', 16) : 0;
  const c2Policies = isSelect ? progressFromCue(localFrame, clips[1], 'applies_policies', 16) : 0;
  const c2ClientsSendStart = getCueFrame(clips[1], 'clients_send');
  const c2ModelChooses = isSelect ? progressFromCue(localFrame, clips[1], 'model_chooses', 16) : 0;
  const c2DraftWait = isSelect ? progressFromCue(localFrame, clips[1], 'draft_wait', 16) : 0;

  const c3Permitted = isParallel ? progressFromCue(localFrame, clips[2], 'permitted_folder', 16) : 0;
  const c3FileRefStart = getCueFrame(clips[2], 'file_reference');
  const c3FileRef = isParallel ? progressFromCue(localFrame, clips[2], 'file_reference', 24) : 0;
  const c3MeanwhileStart = getCueFrame(clips[2], 'meanwhile');
  const c3Meanwhile = isParallel ? progressFromCue(localFrame, clips[2], 'meanwhile', 24) : 0;
  const c3NotSameRead = isParallel ? progressFromCue(localFrame, clips[2], 'not_same_reading', 16) : 0;

  const c4AsksReadStart = getCueFrame(clips[3], 'asks_read');
  const c4ReturnsStart = getCueFrame(clips[3], 'returns_contents');
  const c4Returns = isRead ? progressFromCue(localFrame, clips[3], 'returns_contents', 22) : 0;
  const c4Calendar = isRead ? progressFromCue(localFrame, clips[3], 'interprets_calendar', 18) : 0;
  const c4TwoPm = isRead ? progressFromCue(localFrame, clips[3], 'two_pm', 16) : 0;
  const c4NotChecked = isRead ? progressFromCue(localFrame, clips[3], 'not_checked', 16) : 0;

  const c5OnlyNow = isDraft ? progressFromCue(localFrame, clips[4], 'only_now', 16) : 0;
  const c5Details = isDraft ? progressFromCue(localFrame, clips[4], 'returned_details', 16) : 0;
  const c5CustomDraftStart = getCueFrame(clips[4], 'custom_draft');
  const c5NotPost = isDraft ? progressFromCue(localFrame, clips[4], 'not_post_slack', 16) : 0;
  const c5RespStart = getCueFrame(clips[4], 'response_back');
  const c5Resp = isDraft ? progressFromCue(localFrame, clips[4], 'response_back', 22) : 0;

  const c6Summarizes = isAnswer ? progressFromCue(localFrame, clips[5], 'summarizes', 16) : 0;
  const c6Loop = isAnswer ? progressFromCue(localFrame, clips[5], 'complete_loop', 18) : 0;
  const c6NoGuarantee = isAnswer ? progressFromCue(localFrame, clips[5], 'does_not_guarantee', 18) : 0;

  // Derived facts (never shown early!)
  const invoiceAmountKnown = (isRead && localFrame >= c4ReturnsStart + 28) || isDraft || isAnswer;
  const fileFound = (isParallel && localFrame >= c3FileRefStart + 30) || isRead || isDraft || isAnswer;
  const calendarGapKnown = (isRead && c4TwoPm > 0.25) || isDraft || isAnswer;
  const draftUnlocked = (isDraft && c5OnlyNow > 0.1) || isAnswer;
  const draftSaved = (isDraft && localFrame >= c5RespStart + 30) || isAnswer;

  // =========================================================================
  // FOCUSED VIEW B: PARALLEL READS (C3.3 — Enlarged Files & Calendar Lanes)
  // =========================================================================
  if (isParallel) {
    const fileResPkt = travelProgress(localFrame, c3FileRefStart, 30);
    const calResPkt = travelProgress(localFrame, c3MeanwhileStart, 30);

    return (
      <SceneFrame
        chapterLabel="CHAPTER 03 • FOLLOW ONE REQUEST"
        header={clip.header}
        activeClip={clip}
        activeClipLocalFrame={localFrame}
        clips={clips}
        camera={{ scale: c3Meanwhile > 0.2 ? 1.03 : 1.0 }}
        stageNote="Two independent reads • Draft waits"
      >
        {/* Compact Left Spatial Anchor: HOST */}
        <div
          style={{
            position: 'absolute',
            left: 36,
            top: 70,
            width: 240,
            height: 430,
            backgroundColor: TOKENS.card,
            border: `2.4px solid ${TOKENS.border}`,
            borderRadius: 22,
            padding: '22px 18px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontSize: 24, fontWeight: 900, color: TOKENS.request }}>AI APP / HOST</div>
            <div style={{ fontSize: 19, color: TOKENS.textSecondary, marginTop: 8 }}>
              Awaiting both reads
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <div style={{ backgroundColor: '#111B2E', border: `2px solid ${TOKENS.request}`, borderRadius: 12, padding: '12px', textAlign: 'center', fontSize: 20, fontWeight: 800, color: TOKENS.request }}>
              Client 1 • Files
            </div>
            <div style={{ backgroundColor: '#111B2E', border: `2px solid ${TOKENS.request}`, borderRadius: 12, padding: '12px', textAlign: 'center', fontSize: 20, fontWeight: 800, color: TOKENS.request }}>
              Client 2 • Cal
            </div>
          </div>

          <StatusBadge text="DRAFT: WAITING" tone="pending" fontSize={18} />
        </div>

        {/* Connector Links (>= 210px span) */}
        <DataLink
          x1={276}
          y1={190}
          x2={510}
          y2={190}
          responsePacket={fileResPkt}
          showStandardPlugs={true}
          color={TOKENS.request}
          label="File Ref"
        />
        <DataLink
          x1={276}
          y1={420}
          x2={510}
          y2={420}
          responsePacket={calResPkt}
          showStandardPlugs={true}
          color={TOKENS.request}
          label="Events"
        />

        {/* Enlarged Lane A: Files MCP Server -> File Service */}
        <div
          style={{
            position: 'absolute',
            left: 510,
            top: 80,
            width: 1170,
            height: 205,
            backgroundColor: TOKENS.cardElevated,
            border: `2.6px solid ${c3Permitted > 0.2 ? TOKENS.request : TOKENS.border}`,
            borderRadius: 24,
            padding: '24px 32px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: `0 12px 32px rgba(0,0,0,0.45), 0 0 0 1.5px ${TOKENS.request}55`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, width: 390 }}>
            <VectorIcon kind="server" size={50} color={TOKENS.request} />
            <div>
              <div style={{ fontSize: 28, fontWeight: 900, color: TOKENS.textWhite }}>Files MCP Server</div>
              <div style={{ fontSize: 22, color: TOKENS.textPrimary, marginTop: 4 }}>
                Permitted: {V42_FIXTURE.folderName}
              </div>
            </div>
          </div>

          <div style={{ width: 64, height: 4, backgroundColor: TOKENS.request, borderRadius: 4 }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 18, flex: 1, justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <VectorIcon kind="folder" size={50} color={TOKENS.success} />
              <div>
                <div style={{ fontSize: 28, fontWeight: 900, color: TOKENS.textWhite }}>File Service</div>
                <div style={{ fontSize: 23, fontWeight: 700, color: fileFound ? '#A7F3D0' : TOKENS.textSecondary, marginTop: 4 }}>
                  {fileFound ? `Found: ${V42_FIXTURE.fileName} (${V42_FIXTURE.fileId})` : 'Searching permitted folder...'}
                </div>
              </div>
            </div>
            {c3NotSameRead > 0.2 && (
              <StatusBadge text="FILENAME ONLY • NOT READ YET" tone="pending" fontSize={19} />
            )}
          </div>
        </div>

        {/* Enlarged Lane B: Calendar MCP Server -> Calendar Service */}
        <div
          style={{
            position: 'absolute',
            left: 510,
            top: 315,
            width: 1170,
            height: 205,
            backgroundColor: TOKENS.cardElevated,
            border: `2.6px solid ${c3Meanwhile > 0.2 ? TOKENS.request : TOKENS.border}`,
            borderRadius: 24,
            padding: '24px 32px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: `0 12px 32px rgba(0,0,0,0.45), 0 0 0 1.5px ${TOKENS.request}55`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 18, width: 390 }}>
            <VectorIcon kind="server" size={50} color={TOKENS.request} />
            <div>
              <div style={{ fontSize: 28, fontWeight: 900, color: TOKENS.textWhite }}>Calendar Server</div>
              <div style={{ fontSize: 22, color: TOKENS.textPrimary, marginTop: 4 }}>
                Fri afternoon • {V42_FIXTURE.timezone}
              </div>
            </div>
          </div>

          <div style={{ width: 64, height: 4, backgroundColor: TOKENS.request, borderRadius: 4 }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: 18, flex: 1, justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <VectorIcon kind="calendar" size={50} color={TOKENS.textPrimary} />
              <div>
                <div style={{ fontSize: 28, fontWeight: 900, color: TOKENS.textWhite }}>Calendar Service</div>
                <div style={{ fontSize: 23, fontWeight: 700, color: c3Meanwhile > 0.4 ? TOKENS.textPrimary : TOKENS.textSecondary, marginTop: 4 }}>
                  {localFrame >= c3MeanwhileStart + 30 ? 'Busy: 13:00–14:00 & 14:30–16:00' : 'Checking events...'}
                </div>
              </div>
            </div>
            <StatusBadge text="READ-ONLY • NO BOOKING" tone="neutral" fontSize={19} />
          </div>
        </div>
      </SceneFrame>
    );
  }

  // =========================================================================
  // FOCUSED VIEW C: READ INVOICE & COMBINE IN HOST (C3.4)
  // =========================================================================
  if (isRead) {
    const readReqPkt = travelProgress(localFrame, c4AsksReadStart, 28);
    const readResPkt = travelProgress(localFrame, c4ReturnsStart, 28);

    return (
      <SceneFrame
        chapterLabel="CHAPTER 03 • FOLLOW ONE REQUEST"
        header={clip.header}
        activeClip={clip}
        activeClipLocalFrame={localFrame}
        clips={clips}
        camera={{ scale: c4Calendar > 0.2 && c4NotChecked < 0.3 ? 1.025 : 1.0, translateX: 0 }}
        stageNote="Read invoice • Check calendar"
      >
        {/* Enlarged Host Synthesis Card (Left) */}
        <div
          style={{
            position: 'absolute',
            left: 48,
            top: 64,
            width: 680,
            height: 510,
            backgroundColor: TOKENS.cardElevated,
            border: `2.6px solid ${TOKENS.headlineStart}`,
            borderRadius: 24,
            padding: '26px 30px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: `0 12px 32px rgba(0,0,0,0.45), 0 0 0 1.5px ${TOKENS.headlineStart}55`,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <VectorIcon kind="ai" size={40} color={TOKENS.headlineStart} />
              <div style={{ fontSize: 28, fontWeight: 900, color: TOKENS.textWhite }}>AI APP / HOST</div>
            </div>
            <StatusBadge text="COMBINING FACTS" tone="violet" fontSize={19} />
          </div>

          {/* Extracted Invoice Fact */}
          <div
            style={{
              backgroundColor: '#131D32',
              border: `2px solid ${invoiceAmountKnown ? TOKENS.success : TOKENS.border}`,
              borderRadius: 16,
              padding: '18px 22px',
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 800, color: TOKENS.textSecondary }}>FROM INVOICE FILE</div>
            <div style={{ fontSize: 48, fontWeight: 900, color: TOKENS.textWhite, marginTop: 6 }}>
              {invoiceAmountKnown
                ? `Invoice ${V42_FIXTURE.invoiceNumber}  •  ${V42_FIXTURE.invoiceAmount}`
                : 'Reading invoice…'}
            </div>
          </div>

          {/* Host Calendar Inference */}
          <div
            style={{
              opacity: c4Calendar > 0.1 ? 1 : TOKENS.opacityReadableInactive,
              backgroundColor: '#131D32',
              border: `2px solid ${calendarGapKnown ? TOKENS.request : TOKENS.border}`,
              borderRadius: 16,
              padding: '18px 22px',
            }}
          >
            <div style={{ fontSize: 28, fontWeight: 800, color: TOKENS.textSecondary }}>
              HOST: CALENDAR ANALYSIS
            </div>
            <div style={{ fontSize: 48, fontWeight: 800, color: TOKENS.textPrimary, marginTop: 6 }}>
              {calendarGapKnown ? V42_FIXTURE.freeSlot : 'Analyzing busy blocks...'}
            </div>
          </div>

          {/* Explicit Payment Status Caveat */}
          {c4NotChecked > 0.15 && (
            <StatusBadge text="PAYMENT STATUS NOT CHECKED" tone="pending" fontSize={30} />
          )}
        </div>

        {/* Connector Host -> Files Server (292px span for wide pill clearance) */}
        <DataLink
          x1={728}
          y1={240}
          x2={1020}
          y2={240}
          requestPacket={readReqPkt}
          responsePacket={readResPkt}
          showStandardPlugs={true}
          color={TOKENS.request}
          label="Read file"
        />

        {/* Focused Files Server & File Content Card (Right) */}
        <div
          style={{
            position: 'absolute',
            left: 1020,
            top: 110,
            width: 610,
            height: 290,
            backgroundColor: TOKENS.card,
            border: `2.6px solid ${invoiceAmountKnown ? TOKENS.success : TOKENS.request}`,
            borderRadius: 24,
            padding: '26px 28px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: '0 10px 0 #0D1424',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <VectorIcon kind="server" size={44} color={TOKENS.request} />
            <div>
              <div style={{ fontSize: 26, fontWeight: 900, color: TOKENS.textWhite }}>Files MCP Server</div>
              <div style={{ fontSize: 20, color: TOKENS.textSecondary }}>Second call: Read file contents</div>
            </div>
          </div>

          <div
            style={{
              backgroundColor: '#121B2E',
              border: `1.8px solid ${invoiceAmountKnown ? TOKENS.success : TOKENS.border}`,
              borderRadius: 16,
              padding: '18px 20px',
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 800, color: TOKENS.textWhite }}>
              {V42_FIXTURE.fileName}
            </div>
            <div style={{ fontSize: 40, fontWeight: 800, color: invoiceAmountKnown ? '#A7F3D0' : TOKENS.textMuted, marginTop: 6 }}>
              {invoiceAmountKnown ? 'Returned: #4092 • $2,400 USD' : 'Fetching file excerpt...'}
            </div>
          </div>
        </div>
      </SceneFrame>
    );
  }

  // =========================================================================
  // FOCUSED VIEW D: PREPARE DRAFT — NOT SENT (C3.5)
  // =========================================================================
  if (isDraft) {
    const draftReqPkt = travelProgress(localFrame, c5CustomDraftStart, 30);
    const draftResPkt = travelProgress(localFrame, c5RespStart, 30);

    return (
      <SceneFrame
        chapterLabel="CHAPTER 03 • FOLLOW ONE REQUEST"
        header={clip.header}
        activeClip={clip}
        activeClipLocalFrame={localFrame}
        clips={clips}
        camera={{ scale: c5NotPost > 0.2 && c5Resp < 0.4 ? 1.025 : 1.0, translateX: 0 }}
        stageNote="Draft unlocked • Slack NOT contacted"
      >
        {/* Left: Host sending combined inputs */}
        <div
          style={{
            position: 'absolute',
            left: 56,
            top: 84,
            width: 580,
            height: 460,
            backgroundColor: TOKENS.card,
            border: `2.6px solid ${TOKENS.request}`,
            borderRadius: 24,
            padding: '24px 28px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 26, fontWeight: 900, color: TOKENS.request }}>AI APP / HOST</div>
            <StatusBadge text="PREREQUISITES MET" tone="success" fontSize={18} />
          </div>

          <div
            style={{
              opacity: c5Details,
              backgroundColor: '#131D32',
              border: `1.8px solid ${TOKENS.border}`,
              borderRadius: 16,
              padding: '18px 20px',
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 800, color: TOKENS.textSecondary, marginBottom: 8 }}>
              RETURNED DETAILS PASSED TO DRAFT TOOL
            </div>
            <div data-text-role="example" style={{ fontSize: 32, fontWeight: 700, color: TOKENS.textWhite, lineHeight: 1.4 }}>
              {`“${V42_FIXTURE.draftText}”`}
            </div>
          </div>

          <div style={{ fontSize: 20, fontWeight: 700, color: TOKENS.textPrimary }}>
            Target suggestion: {V42_FIXTURE.draftChannel} (for human review)
          </div>
        </div>

        {/* Link Host -> Custom Draft Server (>= 210px) */}
        <DataLink
          x1={636}
          y1={310}
          x2={890}
          y2={310}
          requestPacket={draftReqPkt}
          responsePacket={draftResPkt}
          showStandardPlugs={true}
          color={TOKENS.request}
          label="Prepare draft"
        />

        {/* Right: Custom Draft Server -> Draft Store (Slack untouched!) */}
        <div
          style={{
            position: 'absolute',
            left: 890,
            top: 84,
            width: 780,
            height: 460,
            backgroundColor: TOKENS.cardElevated,
            border: `2.6px solid ${draftSaved ? TOKENS.success : TOKENS.request}`,
            borderRadius: 24,
            padding: '26px 30px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: `0 12px 32px rgba(0,0,0,0.45), 0 0 0 1.5px ${TOKENS.request}55`,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <VectorIcon kind="server" size={44} color={TOKENS.request} />
              <div>
                <div style={{ fontSize: 28, fontWeight: 900, color: TOKENS.textWhite }}>Custom Draft Server</div>
                <div style={{ fontSize: 20, color: TOKENS.textSecondary }}>Illustrative local/custom tool</div>
              </div>
            </div>
            <StatusBadge text="DRAFT — NOT SENT" tone="pending" fontSize={20} />
          </div>

          <div
            style={{
              backgroundColor: '#121B2E',
              border: `2px solid ${draftSaved ? TOKENS.success : TOKENS.border}`,
              borderRadius: 16,
              padding: '18px 22px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div>
              <div style={{ fontSize: 24, fontWeight: 800, color: TOKENS.textWhite }}>Draft Store</div>
              <div style={{ fontSize: 20, color: draftSaved ? '#A7F3D0' : TOKENS.textSecondary, marginTop: 4 }}>
                {draftSaved ? `Saved: ${V42_FIXTURE.draftId} (Ready for review)` : 'Saving reminder text...'}
              </div>
            </div>
            <VectorIcon kind="draft" size={40} color={draftSaved ? TOKENS.success : TOKENS.textPrimary} />
          </div>

          <div
            style={{
              opacity: c5NotPost > 0.15 ? 1 : TOKENS.opacityReadableInactive,
              backgroundColor: '#141B2B',
              border: `1.8px dashed ${TOKENS.border}`,
              borderRadius: 14,
              padding: '14px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <div style={{ fontSize: 21, fontWeight: 700, color: TOKENS.textSecondary }}>
              Slack ({V42_FIXTURE.draftChannel})
            </div>
            <StatusBadge text="NOT CONTACTED • NOT SENT" tone="neutral" fontSize={18} />
          </div>
        </div>
      </SceneFrame>
    );
  }

  // =========================================================================
  // DEDICATED RESULT PAYOFF & REMINDER CLOSE-UP (C3.6 before overview return)
  // =========================================================================
  if (isAnswer && c6Loop < 0.4) {
    const showReminderCloseup = c6Summarizes > 0.35;

    return (
      <SceneFrame
        chapterLabel="CHAPTER 03 • FOLLOW ONE REQUEST"
        header={clip.header}
        activeClip={clip}
        activeClipLocalFrame={localFrame}
        clips={clips}
        camera={{ scale: showReminderCloseup ? 1.03 : 1.0 }}
        stageNote="Illustrative example • Combined in host"
      >
        <div
          style={{
            position: 'absolute',
            left: 84,
            top: 32,
            width: 1560,
            height: 580,
            backgroundColor: TOKENS.cardElevated,
            border: `2.8px solid ${TOKENS.success}`,
            borderRadius: 26,
            padding: '28px 34px',
            boxSizing: 'border-box',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            boxShadow: `0 14px 36px rgba(0,0,0,0.5), 0 0 0 1.5px ${TOKENS.success}55`,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <VectorIcon kind="ai" size={40} color={TOKENS.success} />
              <div style={{ fontSize: 32, fontWeight: 900, color: TOKENS.textWhite }}>
                YOUR REMINDER IS READY
              </div>
            </div>
            <StatusBadge text="DRAFT — NOT SENT" tone="pending" fontSize={24} />
          </div>

          {!showReminderCloseup ? (
            /* Beat 1: Grounded Invoice & Calendar facts before focusing on the draft text */
            <div style={{ display: 'flex', gap: 26, flex: 1, alignItems: 'center' }}>
              <div
                style={{
                  flex: 1,
                  backgroundColor: '#131D32',
                  border: `2px solid ${TOKENS.request}`,
                  borderRadius: 20,
                  padding: '28px',
                }}
              >
                <div style={{ fontSize: 19, fontWeight: 800, color: TOKENS.request }}>1. INVOICE DETAILS</div>
                <div style={{ fontSize: 34, fontWeight: 900, color: TOKENS.textWhite, marginTop: 10 }}>
                  Acme {V42_FIXTURE.invoiceNumber} • {V42_FIXTURE.invoiceAmount}
                </div>
                <div style={{ fontSize: 22, color: '#FDE68A', fontWeight: 700, marginTop: 10 }}>
                  {V42_FIXTURE.fileName} (Payment status not checked)
                </div>
              </div>

              <div
                style={{
                  flex: 1,
                  backgroundColor: '#131D32',
                  border: `2px solid ${TOKENS.request}`,
                  borderRadius: 20,
                  padding: '28px',
                }}
              >
                <div style={{ fontSize: 19, fontWeight: 800, color: TOKENS.request }}>2. AVAILABLE TIME</div>
                <div style={{ fontSize: 34, fontWeight: 900, color: TOKENS.textWhite, marginTop: 10 }}>
                  {V42_FIXTURE.fridayDate} • 14:00–14:30
                </div>
                <div style={{ fontSize: 22, color: TOKENS.textPrimary, fontWeight: 700, marginTop: 10 }}>
                  Timezone: {V42_FIXTURE.timezone} (30-min opening)
                </div>
              </div>
            </div>
          ) : (
            /* Beat 2: Focused Reminder Close-Up with compact invoice/calendar context pills */
            <>
              <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
                <StatusBadge
                  text={`INVOICE: Acme ${V42_FIXTURE.invoiceNumber} • ${V42_FIXTURE.invoiceAmount}`}
                  tone="cyan"
                  fontSize={20}
                />
                <StatusBadge
                  text={`OPENING: ${V42_FIXTURE.fridayDate} • 14:00–14:30 (${V42_FIXTURE.timezone})`}
                  tone="cyan"
                  fontSize={20}
                />
                <StatusBadge text="PAYMENT STATUS NOT CHECKED" tone="neutral" fontSize={19} />
              </div>

              <div
                style={{
                  backgroundColor: '#121B2E',
                  border: `2.6px solid ${TOKENS.pending}`,
                  borderRadius: 20,
                  padding: '28px 34px',
                  boxShadow: `0 0 28px ${TOKENS.pending}26`,
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                  <div style={{ fontSize: 21, fontWeight: 800, color: TOKENS.pending }}>
                    REMINDER DRAFT FOR {V42_FIXTURE.draftChannel}
                  </div>
                  <StatusBadge text="READY FOR REVIEW" tone="success" fontSize={20} />
                </div>
                <div data-text-role="example" style={{ fontSize: 48, fontWeight: 800, color: TOKENS.textWhite, lineHeight: 1.44 }}>
                  “Please review Acme invoice #4092 for $2,400.
                  <br />I have a 30-minute opening Friday at 2 PM
                  <br />London time to discuss it.”
                </div>
              </div>
            </>
          )}
        </div>
      </SceneFrame>
    );
  }

  // =========================================================================
  // ORIENTATION MAP (C3.1, C3.2, and Brief End Overview of C3.6)
  // =========================================================================
  const lane1Req = isDiscover
    ? travelProgress(localFrame, c1ToolListsStart, 24)
    : isSelect
    ? travelProgress(localFrame, c2ClientsSendStart, 30)
    : undefined;
  const lane1Res = isDiscover ? travelProgress(localFrame, c1ToolListsStart + 28, 24) : undefined;
  const lane2Req = isDiscover
    ? travelProgress(localFrame, c1ToolListsStart + 4, 24)
    : isSelect
    ? travelProgress(localFrame, c2ClientsSendStart, 30)
    : undefined;
  const lane2Res = isDiscover ? travelProgress(localFrame, c1ToolListsStart + 32, 24) : undefined;
  const lane3Req = isDiscover ? travelProgress(localFrame, c1ToolListsStart + 8, 24) : undefined;
  const lane3Res = isDiscover ? travelProgress(localFrame, c1ToolListsStart + 36, 24) : undefined;

  const camScale = (isSelect && c2ModelChooses > 0.2 && c2DraftWait < 0.2) || (isDiscover && c1Inputs > 0.2) ? 1.03 : 1.0;
  const camX = 0;

  return (
    <SceneFrame
      chapterLabel="CHAPTER 03 • FOLLOW ONE REQUEST"
      header={clip.header}
      activeClip={clip}
      activeClipLocalFrame={localFrame}
      clips={clips}
      camera={{ scale: camScale, translateX: camX }}
      stageNote={
        isAnswer && c6NoGuarantee > 0.2
          ? 'Verify results before acting'
          : 'Illustrative request trace'
      }
    >
      {/* Left Host Orientation Container */}
      <div
        style={{
          position: 'absolute',
          left: 28,
          top: 28,
          width: 558,
          height: 592,
          backgroundColor: TOKENS.card,
          border: `3px solid ${isSelect || isAnswer ? TOKENS.request : TOKENS.border}`,
          borderRadius: 24,
          padding: '18px 22px',
          boxSizing: 'border-box',
          boxShadow: '0 10px 0 #0D1424',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
          <div style={{ fontSize: 25, fontWeight: 900, color: TOKENS.request, letterSpacing: '0.06em' }}>
            AI APP / HOST
          </div>
          {isSelect && c2Policies > 0.2 ? (
            <StatusBadge text="POLICY: ALLOWED" tone="success" fontSize={18} />
          ) : c1Connected > 0.3 ? (
            <StatusBadge text="CONNECTED" tone="cyan" fontSize={18} />
          ) : null}
        </div>

        <div style={{ width: 362, display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Concise summary after first introduction in C3.1 */}
          <div
            style={{
              opacity: c1Example,
              backgroundColor: '#131C30',
              border: `1.8px solid ${TOKENS.border}`,
              borderRadius: 14,
              padding: '12px 16px',
            }}
          >
            <div style={{ fontSize: 18, fontWeight: 800, color: TOKENS.textSecondary, marginBottom: 4 }}>
              USER REQUEST
            </div>
            {isDiscover ? (
              V42_FIXTURE.requestLines.map((line, i) => (
                <div key={i} data-text-role="example" style={{ fontSize: 20, fontWeight: 600, color: TOKENS.textWhite, lineHeight: 1.32 }}>
                  {line}
                </div>
              ))
            ) : (
              <div style={{ fontSize: 20, fontWeight: 700, color: TOKENS.textWhite, lineHeight: 1.35 }}>
                Find invoice → Check availability → Draft reminder
              </div>
            )}
          </div>

          <div
            style={{
              backgroundColor: '#16233E',
              border: `2.2px solid ${isSelect ? TOKENS.headlineStart : TOKENS.border}`,
              borderRadius: 16,
              padding: '14px 16px',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
              <VectorIcon kind="ai" size={34} color={TOKENS.headlineStart} />
              <div style={{ fontSize: 24, fontWeight: 800, color: TOKENS.textWhite }}>AI Model</div>
            </div>
            <div style={{ fontSize: 20, fontWeight: 600, color: TOKENS.textPrimary, lineHeight: 1.32 }}>
              {isDiscover && 'Chooses from tool menu'}
              {isSelect &&
                (c2TwoActions > 0.2
                  ? 'Two independent reads'
                  : 'Evaluates tool menu')}
              {isAnswer && 'Discover → Choose → Call → Return'}
            </div>
          </div>

          {isAnswer && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <StatusBadge text="INVOICE #4092 • $2,400" tone="success" fontSize={18} />
              <StatusBadge text="FRI 14:00–14:30 • DRAFT READY" tone="cyan" fontSize={18} />
              {c6NoGuarantee > 0.2 && (
                <StatusBadge text="STILL REQUIRES CHECKING" tone="pending" fontSize={18} />
              )}
            </div>
          )}
        </div>

        {/* 3 Client Ports */}
        <div
          style={{
            position: 'absolute',
            right: 16,
            top: 86,
            width: 124,
            display: 'flex',
            flexDirection: 'column',
            gap: 66,
          }}
        >
          {[
            { name: 'Client 1', sub: 'Files', active: isDiscover || isSelect || isAnswer },
            { name: 'Client 2', sub: 'Calendar', active: isDiscover || isSelect || isAnswer },
            { name: 'Client 3', sub: 'Draft', active: isDiscover || isAnswer },
          ].map((cp) => (
            <div
              key={cp.name}
              style={{
                height: 112,
                backgroundColor: '#10192B',
                border: `2.2px solid ${cp.active ? TOKENS.request : TOKENS.border}`,
                borderRadius: 14,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
              }}
            >
              <div style={{ fontSize: 21, fontWeight: 800, color: TOKENS.request }}>{cp.name}</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: TOKENS.textSecondary }}>{cp.sub}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Connector Links (>= 218px span) */}
      <DataLink
        x1={586}
        y1={142}
        x2={804}
        y2={142}
        drawProgress={c1Connected}
        requestPacket={lane1Req}
        responsePacket={lane1Res}
        showStandardPlugs={true}
        color={TOKENS.request}
        label={
          isDiscover && localFrame >= c1ToolListsStart
            ? 'tools/list'
            : isSelect && localFrame >= c2ClientsSendStart
            ? 'Find files'
            : undefined
        }
      />
      <DataLink
        x1={586}
        y1={320}
        x2={804}
        y2={320}
        drawProgress={c1Connected}
        requestPacket={lane2Req}
        responsePacket={lane2Res}
        showStandardPlugs={true}
        color={TOKENS.request}
        label={
          isDiscover && localFrame >= c1ToolListsStart
            ? 'tools/list'
            : isSelect && localFrame >= c2ClientsSendStart
            ? 'Calendar'
            : undefined
        }
      />
      <DataLink
        x1={586}
        y1={498}
        x2={804}
        y2={498}
        drawProgress={c1Connected}
        requestPacket={lane3Req}
        responsePacket={lane3Res}
        showStandardPlugs={true}
        color={isSelect ? TOKENS.pending : TOKENS.request}
        dashed={isSelect}
        opacity={isSelect ? TOKENS.opacityReadableInactive : 1}
        label={
          isDiscover && localFrame >= c1ToolListsStart
            ? 'tools/list'
            : isSelect && c2DraftWait > 0.2
            ? 'Waiting'
            : undefined
        }
        labelTone={isSelect ? 'pending' : 'cyan'}
      />

      {/* Compact Service Lanes */}
      {[
        { title: 'Files Server', sub: 'File Service', y: 64, badge: isAnswer ? 'READ #4092' : undefined, tone: 'success' as const },
        { title: 'Calendar Server', sub: 'Calendar Service', y: 242, badge: isAnswer ? 'FRI 14:00' : undefined, tone: 'cyan' as const },
        { title: 'Custom Draft Server', sub: 'Draft Store (Not Slack)', y: 420, badge: isSelect ? 'WAITING' : isAnswer ? 'DRAFT • NOT SENT' : undefined, tone: 'pending' as const },
      ].map((lane, idx) => (
        <div
          key={lane.title}
          style={{
            position: 'absolute',
            left: 804,
            top: lane.y,
            width: 890,
            height: 156,
            opacity: (isDiscover && c1Inputs > 0.05 && idx > 0) || (isSelect && c2ModelChooses > 0.05 && c2DraftWait < 0.6 && idx === 2) ? 0 : isSelect && idx === 2 ? TOKENS.opacityReadableInactive : 1,
            backgroundColor: TOKENS.card,
            border: `2.4px solid ${TOKENS.border}`,
            borderRadius: 20,
            padding: '16px 24px',
            boxSizing: 'border-box',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <VectorIcon kind="server" size={40} color={TOKENS.request} />
            <div>
              <div style={{ fontSize: 25, fontWeight: 800, color: TOKENS.textWhite }}>{lane.title}</div>
              <div style={{ fontSize: 20, color: TOKENS.textSecondary }}>{lane.sub}</div>
            </div>
          </div>
          {lane.badge && <StatusBadge text={lane.badge} tone={lane.tone} fontSize={18} />}
        </div>
      ))}

      {/* C3.1 Tool Menu Overlay */}
      {isDiscover && c1Inputs > 0.05 && (
        <DetailOverlayCard
          x={804}
          y={205}
          width={890}
          title="Discovered Tool Menu (Illustrative)"
          accent={TOKENS.request}
          badge={
            c1NotUnlimited > 0.25
              ? { text: 'AVAILABLE TOOLS ≠ UNLIMITED ACCESS', tone: 'pending' }
              : { text: 'tools/list', tone: 'cyan' }
          }
          opacity={c1Inputs}
        >
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {V42_FIXTURE.toolMenu.map((t, i) => (
              <div
                key={t.name}
                style={{
                  backgroundColor: i === 0 ? '#182846' : '#121B2E',
                  border: `1.8px solid ${i === 0 ? TOKENS.request : TOKENS.border}`,
                  borderRadius: 12,
                  padding: '12px 16px',
                }}
              >
                <div style={{ fontSize: 23, fontWeight: 800, color: TOKENS.textWhite }}>{t.name}</div>
                <div style={{ fontSize: 19, color: TOKENS.textSecondary, marginTop: 4 }}>
                  Inputs: {t.inputs}
                </div>
              </div>
            ))}
          </div>
        </DetailOverlayCard>
      )}

      {/* C3.2 Decision vs Protocol Split Overlay */}
      {isSelect && c2ModelChooses > 0.05 && c2DraftWait < 0.6 && (
        <DetailOverlayCard
          x={804}
          y={412}
          width={890}
          title="Decision vs. Connection"
          accent={TOKENS.response}
          opacity={
            c2ModelChooses *
            interpolate(c2DraftWait, [0.1, 0.6], [1, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            })
          }
        >
          <div style={{ display: 'flex', gap: 20 }}>
            <div style={{ flex: 1, backgroundColor: '#18223C', borderRadius: 12, padding: '12px 16px', border: `1.6px solid ${TOKENS.headlineStart}` }}>
              <div style={{ fontSize: 21, fontWeight: 800, color: TOKENS.textWhite }}>Model Proposes</div>
              <div style={{ fontSize: 20, color: TOKENS.textPrimary, marginTop: 4 }}>
                Find invoice + Check calendar
              </div>
            </div>
            <div style={{ flex: 1, backgroundColor: '#14233B', borderRadius: 12, padding: '12px 16px', border: `1.6px solid ${TOKENS.request}` }}>
              <div style={{ fontSize: 21, fontWeight: 800, color: TOKENS.textWhite }}>Clients Send</div>
              <div style={{ fontSize: 20, color: TOKENS.textPrimary, marginTop: 4 }}>
                Structured MCP requests over client-server ports
              </div>
            </div>
          </div>
        </DetailOverlayCard>
      )}
    </SceneFrame>
  );
};

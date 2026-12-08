import React from 'react';
import { Audio, Sequence, staticFile, useCurrentFrame, interpolate, Easing } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { useQuickFlowFonts } from '../../brand/fonts';
import { ChapterEyebrow, DisplayHeadline } from '../engine2/DisplayTypography';
import { OpticalStageGroup, computeAdaptiveScale } from '../engine2/OpticalLayout';
import { ManifestClipV1, V1_FPS, getCueFrameV1 } from '../../timing/resolveCuesV1';

export interface CameraTransformV1 {
  scale?: number; // Max ~1.12
  translateX?: number; // Bounded +/-110px
  translateY?: number; // Bounded +/-55px
}

interface SceneFrameV1Props {
  chapterLabel?: string;
  header: string;
  stageNote?: string;
  activeClip?: ManifestClipV1;
  activeClipLocalFrame?: number;
  clips?: ManifestClipV1[];
  camera?: CameraTransformV1;
  /** Direct shot-based camera transform for cinematic multi-shot framing (overrides cue auto-reset) */
  directCamera?: CameraTransformV1;
  showSubtleGrid?: boolean;
  takeaway?: React.ReactNode;
  maxCameraScale?: number;
  maxCameraPanX?: number;
  maxCameraPanY?: number;
  opticalStage?: {
    contentWidth: number;
    contentHeight: number;
    targetFill?: number;
    maxScale?: number;
    opticalBiasPx?: number;
  };
  children: React.ReactNode;
}

export const SceneFrameV1: React.FC<SceneFrameV1Props> = ({
  chapterLabel,
  header,
  stageNote,
  activeClip,
  activeClipLocalFrame = 0,
  clips = [],
  camera,
  directCamera,
  showSubtleGrid = false,
  takeaway,
  maxCameraScale = 1.07,
  maxCameraPanX = 65,
  maxCameraPanY = 35,
  opticalStage,
  children,
}) => {
  useQuickFlowFonts();
  const frame = useCurrentFrame();

  const latestCue = activeClip?.cues
    .filter((c) => c.atSec !== null && getCueFrameV1(activeClip, c.id) <= activeClipLocalFrame)
    .at(-1);
  const focusStart = activeClip && latestCue ? getCueFrameV1(activeClip, latestCue.id) : 0;
  const focusEase = interpolate(activeClipLocalFrame, [focusStart, focusStart + 24], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const nextCue = activeClip?.cues.find(
    (c) => c.atSec !== null && getCueFrameV1(activeClip, c.id) > activeClipLocalFrame
  );
  const focusRecovery =
    activeClip && nextCue
      ? interpolate(
          activeClipLocalFrame,
          [getCueFrameV1(activeClip, nextCue.id) - 18, getCueFrameV1(activeClip, nextCue.id)],
          [1, 0],
          { extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.4, 0, 0.2, 1) }
        )
      : 1;
  const settle = activeClip
    ? interpolate(
        activeClipLocalFrame,
        [Math.max(0, activeClip.durationFrames - 24), activeClip.durationFrames - 1],
        [1, 0],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
      )
    : 1;

  const camScale = directCamera
    ? Math.max(0.85, directCamera.scale ?? 1)
    : 1 + (Math.min(maxCameraScale, Math.max(1, camera?.scale ?? 1)) - 1) * focusEase * focusRecovery * settle;
  const camX = directCamera
    ? directCamera.translateX ?? 0
    : Math.max(-maxCameraPanX, Math.min(maxCameraPanX, camera?.translateX ?? 0)) * focusEase * focusRecovery * settle;
  const camY = directCamera
    ? directCamera.translateY ?? 0
    : Math.max(-maxCameraPanY, Math.min(maxCameraPanY, camera?.translateY ?? 0)) * focusEase * focusRecovery * settle;

  let offsetCursor = 0;
  const clipAudioItems = clips.map((clip, idx) => {
    const boundaryFrame = offsetCursor;
    const leadFrames = idx === 0 ? Math.max(10, Math.round(clip.leadInSec * V1_FPS)) : Math.round(clip.leadInSec * V1_FPS);
    const start = offsetCursor + leadFrames;
    const dur = Math.max(1, clip.durationFrames - leadFrames);
    offsetCursor += clip.durationFrames;
    return { clip, idx, boundaryFrame, start, dur };
  });

  const hudLockOpacity = interpolate(activeClipLocalFrame, [0, 6, 28], [0, 0.65, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const hudLockInset = interpolate(activeClipLocalFrame, [0, 14], [26, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Gentle, unhurried stage dissolve at clip/chapter boundaries (~0.6s outro + ~0.73s intro)
  // Frame 0 of the video (p01_task @ 0) stays 100% opaque for crisp thumbnail/opening frame.
  const isVeryFirstFrameWindow = activeClip?.id === 'p01_task';
  const stageInFade = isVeryFirstFrameWindow
    ? 1
    : interpolate(activeClipLocalFrame, [0, 22], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.bezier(0, 0, 0.2, 1),
      });
  const stageOutFade = activeClip
    ? interpolate(
        activeClipLocalFrame,
        [Math.max(0, activeClip.durationFrames - 18), activeClip.durationFrames - 1],
        [1, 0],
        {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.4, 0, 1, 1),
        }
      )
    : 1;
  const stageTransitionOpacity = Math.min(stageInFade, stageOutFade);
  const stageEnterOffsetY = isVeryFirstFrameWindow
    ? 0
    : interpolate(activeClipLocalFrame, [0, 22], [10, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: Easing.bezier(0, 0, 0.2, 1),
      });

  return (
    <div
      data-qa-frame={activeClip ? activeClip.startFrame + activeClipLocalFrame : frame}
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: TOKENS.canvas,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: TOKENS.fontSans,
        color: TOKENS.textPrimary,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 78% 68% at 50% 48%, rgba(34, 211, 238, 0.05) 0%, rgba(117, 99, 255, 0.04) 45%, rgba(11, 17, 32, 0.45) 100%)',
          pointerEvents: 'none',
        }}
      />

      {clips.length > 0 && (
        <Sequence from={0} durationInFrames={10}>
          <Audio src={staticFile('video1/sfx/sfx_armor_chapter_lock.wav')} volume={0.14} />
        </Sequence>
      )}

      {clipAudioItems.map(({ clip, idx, boundaryFrame, start, dur }) => (
        <React.Fragment key={clip.id}>
          {idx > 0 && (
            <Sequence from={Math.max(0, boundaryFrame - 9)} durationInFrames={8}>
              <Audio src={staticFile('video1/sfx/sfx_armor_clip_snap.wav')} volume={0.12} />
            </Sequence>
          )}
          <Sequence from={start} durationInFrames={dur}>
            <Audio src={staticFile(clip.src)} />
          </Sequence>
        </React.Fragment>
      ))}

      {hudLockOpacity > 0.01 && (
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            pointerEvents: 'none',
            zIndex: 60,
            opacity: hudLockOpacity,
          }}
        >
          <path
            d={`M ${48 - hudLockInset} ${96 - hudLockInset} L ${48 - hudLockInset} ${48 - hudLockInset} L ${96 - hudLockInset} ${48 - hudLockInset}`}
            fill="none"
            stroke={TOKENS.request}
            strokeWidth="3.5"
            strokeLinecap="square"
          />
          <path
            d={`M ${1824 + hudLockInset} ${48 - hudLockInset} L ${1872 + hudLockInset} ${48 - hudLockInset} L ${1872 + hudLockInset} ${96 - hudLockInset}`}
            fill="none"
            stroke={TOKENS.request}
            strokeWidth="3.5"
            strokeLinecap="square"
          />
          <path
            d={`M ${48 - hudLockInset} ${984 + hudLockInset} L ${48 - hudLockInset} ${1032 + hudLockInset} L ${96 - hudLockInset} ${1032 + hudLockInset}`}
            fill="none"
            stroke={TOKENS.request}
            strokeWidth="3.5"
            strokeLinecap="square"
          />
          <path
            d={`M ${1824 + hudLockInset} ${1032 + hudLockInset} L ${1872 + hudLockInset} ${1032 + hudLockInset} L ${1872 + hudLockInset} ${984 + hudLockInset}`}
            fill="none"
            stroke={TOKENS.request}
            strokeWidth="3.5"
            strokeLinecap="square"
          />
        </svg>
      )}

      {showSubtleGrid && (
        <svg
          width="1920"
          height="1080"
          style={{ position: 'absolute', left: 0, top: 0, opacity: 0.14, pointerEvents: 'none' }}
        >
          <defs>
            <pattern id="qf-grid-v1" width="96" height="96" patternUnits="userSpaceOnUse">
              <path d="M 96 0 L 0 0 0 96" fill="none" stroke={TOKENS.border} strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="1920" height="1080" fill="url(#qf-grid-v1)" />
        </svg>
      )}

      {/* ZONE 1: HEADER (Screen-Space, x: 96..1824, y: 54..152) */}
      <div
        style={{
          position: 'absolute',
          left: TOKENS.zones.header.x,
          top: 54,
          width: TOKENS.zones.header.width,
          height: 106,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 10,
          opacity: stageTransitionOpacity,
          zIndex: 20,
        }}
      >
        {chapterLabel && <ChapterEyebrow label={chapterLabel} />}
        <DisplayHeadline primary={header} size={58} />
      </div>

      {/* ZONE 2: MAIN STAGE (x: 96..1824, y: 168..868) */}
      <div
        style={{
          position: 'absolute',
          left: TOKENS.zones.stage.x,
          top: TOKENS.zones.stage.y,
          width: TOKENS.zones.stage.width,
          height: TOKENS.zones.stage.height,
          overflow: 'visible',
          opacity: stageTransitionOpacity,
          transform: `translateY(${stageEnterOffsetY.toFixed(2)}px)`,
          zIndex: 10,
        }}
      >
        <div
          data-qa="focus-camera"
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            transform: `translate3d(${camX}px, ${camY}px, 0) scale(${camScale})`,
            transformOrigin: '50% 50%',
          }}
        >
          {opticalStage ? (
            <OpticalStageGroup
              contentWidth={opticalStage.contentWidth}
              contentHeight={opticalStage.contentHeight}
              stageWidth={TOKENS.zones.stage.width}
              stageHeight={TOKENS.zones.stage.height}
              opticalBiasPx={opticalStage.opticalBiasPx ?? 14}
              scale={computeAdaptiveScale(
                { width: opticalStage.contentWidth, height: opticalStage.contentHeight },
                { width: TOKENS.zones.stage.width, height: TOKENS.zones.stage.height },
                opticalStage.targetFill ?? 0.9,
                opticalStage.maxScale ?? 1.15
              )}
            >
              {children}
            </OpticalStageGroup>
          ) : (
            children
          )}
        </div>

        {stageNote && (
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 6,
              textAlign: 'center',
              fontSize: 26,
              fontWeight: 700,
              color: TOKENS.textSecondary,
              letterSpacing: '0.04em',
              pointerEvents: 'none',
            }}
          >
            {stageNote}
          </div>
        )}
      </div>
      {takeaway && (
        <div
          style={{
            position: 'absolute',
            left: TOKENS.opticalZones.takeaway.x,
            top: TOKENS.opticalZones.takeaway.y,
            width: TOKENS.opticalZones.takeaway.width,
            height: TOKENS.opticalZones.takeaway.height,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: stageTransitionOpacity,
            zIndex: 25,
          }}
        >
          {takeaway}
        </div>
      )}
    </div>
  );
};

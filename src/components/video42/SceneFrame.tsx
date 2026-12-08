import React from 'react';
import { Audio, Sequence, staticFile, useCurrentFrame, interpolate, Easing } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { ManifestClip, V42_FPS, getCueFrame } from '../../timing/resolveCues';
import { OpticalStageGroup, computeAdaptiveScale } from '../engine2/OpticalLayout';

export interface CameraTransform {
  scale?: number; // Max ~1.12
  translateX?: number; // Bounded +/-120px
  translateY?: number; // Bounded +/-50px
}

interface SceneFrameProps {
  /** Chapter label badge (omit for Prologue per Section 4) */
  chapterLabel?: string;
  /** Short crisp single-idea header */
  header: string;
  /** Optional subtle footer note INSIDE stage bottom (never overlapping captions) */
  stageNote?: string;
  /** Current active clip for screen-space caption resolution */
  activeClip?: ManifestClip;
  /** Clip-local frame for activeClip */
  activeClipLocalFrame?: number;
  /** All clips in this chapter to mount their exact <Audio> sequences */
  clips?: ManifestClip[];
  /** Optional bounded camera transform applied ONLY to the world stage */
  camera?: CameraTransform;
  /** Optional subtle ambient circuit accent (OFF by default during detailed explanations) */
  showSubtleGrid?: boolean;
  /** Optional supporting takeaway rendered in the 82-91% canvas zone (y: 886..983) */
  takeaway?: React.ReactNode;
  /** Optional camera bounds override for cinematic focal close-ups (default 1.12) */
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

export const SceneFrame: React.FC<SceneFrameProps> = ({
  chapterLabel,
  header,
  stageNote,
  activeClip,
  activeClipLocalFrame = 0,
  clips = [],
  camera,
  showSubtleGrid = false,
  takeaway,
  maxCameraScale = 1.12,
  maxCameraPanX = 110,
  maxCameraPanY = 55,
  opticalStage,
  children,
}) => {
  const frame = useCurrentFrame();

  // Ease bounded focus changes at measured cues; recover at each clip milestone.
  const latestCue = activeClip?.cues.filter(c => c.atSec !== null && getCueFrame(activeClip, c.id) <= activeClipLocalFrame).at(-1);
  const focusStart = activeClip && latestCue ? getCueFrame(activeClip, latestCue.id) : 0;
  const focusEase = interpolate(activeClipLocalFrame, [focusStart, focusStart + 24], [0, 1], {
    extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const nextCue = activeClip?.cues.find(c => c.atSec !== null && getCueFrame(activeClip, c.id) > activeClipLocalFrame);
  const focusRecovery = activeClip && nextCue ? interpolate(activeClipLocalFrame, [getCueFrame(activeClip, nextCue.id) - 18, getCueFrame(activeClip, nextCue.id)], [1, 0], {extrapolateLeft:'clamp',extrapolateRight:'clamp',easing:Easing.bezier(0.4,0,0.2,1)}) : 1;
  const settle = activeClip ? interpolate(activeClipLocalFrame, [Math.max(0, activeClip.durationFrames - 24), activeClip.durationFrames - 1], [1, 0], {extrapolateLeft:'clamp',extrapolateRight:'clamp'}) : 1;
  const camScale = 1 + (Math.min(maxCameraScale, Math.max(1, camera?.scale ?? 1)) - 1) * focusEase * focusRecovery * settle;
  const camX = Math.max(-maxCameraPanX, Math.min(maxCameraPanX, camera?.translateX ?? 0)) * focusEase * focusRecovery * settle;
  const camY = Math.max(-maxCameraPanY, Math.min(maxCameraPanY, camera?.translateY ?? 0)) * focusEase * focusRecovery * settle;

  // Compute clip offsets within this chapter (for both voiceover and armor transition SFX)
  let offsetCursor = 0;
  const clipAudioItems = clips.map((clip, idx) => {
    const boundaryFrame = offsetCursor;
    const start = offsetCursor + Math.round(clip.leadInSec * V42_FPS);
    const dur = Math.max(1, clip.durationFrames - Math.round(clip.leadInSec * V42_FPS));
    offsetCursor += clip.durationFrames;
    return { clip, idx, boundaryFrame, start, dur };
  });

  // Subtle 10-frame HUD mechanical corner-bracket lock pulse on scene/clip transitions
  const hudLockOpacity = interpolate(activeClipLocalFrame, [0, 3, 12], [0, 0.72, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const hudLockInset = interpolate(activeClipLocalFrame, [0, 6], [22, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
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
      {/* Chapter/Scene Entry Armor Assembly SFX (0.58s heavy mechanical servo + titanium lock) */}
      {clips.length > 0 && (
        <Sequence from={0} durationInFrames={20}>
          <Audio src={staticFile('video42/sfx/sfx_armor_chapter_lock.wav')} volume={0.30} />
        </Sequence>
      )}

      {/* Voiceover + Intra-Chapter Clip-to-Clip Micro Armor Snap SFX */}
      {clipAudioItems.map(({ clip, idx, boundaryFrame, start, dur }) => (
        <React.Fragment key={clip.id}>
          {idx > 0 && (
            <Sequence from={Math.max(0, boundaryFrame - 4)} durationInFrames={10}>
              <Audio src={staticFile('video42/sfx/sfx_armor_clip_snap.wav')} volume={0.22} />
            </Sequence>
          )}
          <Sequence from={start} durationInFrames={dur}>
            <Audio src={staticFile(clip.src)} />
          </Sequence>
        </React.Fragment>
      ))}

      {/* Subtle Iron-Man HUD corner brackets locking in visually on scene/clip transitions */}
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
          {/* Top-Left */}
          <path
            d={`M ${48 - hudLockInset} ${96 - hudLockInset} L ${48 - hudLockInset} ${48 - hudLockInset} L ${96 - hudLockInset} ${48 - hudLockInset}`}
            fill="none"
            stroke={TOKENS.request}
            strokeWidth="3.5"
            strokeLinecap="square"
          />
          {/* Top-Right */}
          <path
            d={`M ${1824 + hudLockInset} ${48 - hudLockInset} L ${1872 + hudLockInset} ${48 - hudLockInset} L ${1872 + hudLockInset} ${96 - hudLockInset}`}
            fill="none"
            stroke={TOKENS.request}
            strokeWidth="3.5"
            strokeLinecap="square"
          />
          {/* Bottom-Left */}
          <path
            d={`M ${48 - hudLockInset} ${984 + hudLockInset} L ${48 - hudLockInset} ${1032 + hudLockInset} L ${96 - hudLockInset} ${1032 + hudLockInset}`}
            fill="none"
            stroke={TOKENS.request}
            strokeWidth="3.5"
            strokeLinecap="square"
          />
          {/* Bottom-Right */}
          <path
            d={`M ${1824 + hudLockInset} ${1032 + hudLockInset} L ${1872 + hudLockInset} ${1032 + hudLockInset} L ${1872 + hudLockInset} ${984 + hudLockInset}`}
            fill="none"
            stroke={TOKENS.request}
            strokeWidth="3.5"
            strokeLinecap="square"
          />
        </svg>
      )}

      {/* Subordinate subtle grid ONLY when explicitly enabled (transitions / openings) */}
      {showSubtleGrid && (
        <svg
          width="1920"
          height="1080"
          style={{ position: 'absolute', top: 0, left: 0, opacity: 0.14, pointerEvents: 'none' }}
        >
          <defs>
            <pattern id="v42-subtle-grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path
                d="M 80 0 L 0 0 0 80"
                fill="none"
                stroke={TOKENS.border}
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="1920" height="1080" fill="url(#v42-subtle-grid)" />
        </svg>
      )}

      {/* =====================================================================
          SCREEN-SPACE HEADER ZONE (x=96..1824, y=44..152) — Outside camera
          ===================================================================== */}
      <div
        style={{
          position: 'absolute',
          left: TOKENS.zones.header.x,
          top: 54,
          width: TOKENS.zones.header.width,
          height: 98,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 40,
          opacity: 1,
          backgroundColor: 'rgba(0,0,0,0.08)',
          pointerEvents: 'none',
        }}
      >
        {chapterLabel && (
          <div
            style={{
              position: 'absolute',
              top: 2,
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: '0.16em',
              color: TOKENS.request,
              textTransform: 'uppercase',
              marginBottom: 2,
              lineHeight: 1.2,
            }}
          >
            {chapterLabel}
          </div>
        )}
        <div
          style={{
            position: chapterLabel ? 'absolute' : undefined,
            top: chapterLabel ? 34 : undefined,
            width: '100%',
            fontFamily: TOKENS.fontHeading,
            fontSize: chapterLabel || header.length > 34 ? 54 : 62,
            fontWeight: 900,
            letterSpacing: '0.02em',
            lineHeight: chapterLabel ? 1 : 1.12,
            textAlign: 'center',
            backgroundImage: `linear-gradient(90deg, ${TOKENS.headlineStart} 0%, ${TOKENS.headlineEnd} 100%)`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            textTransform: 'uppercase',
          }}
        >
          {header}
        </div>
      </div>

      {/* =====================================================================
          MAIN WORLD STAGE ZONE (x=96..1824, y=168..868) — Bounded FocusCamera
          ===================================================================== */}
      <div
        style={{
          position: 'absolute',
          left: TOKENS.zones.stage.x,
          top: TOKENS.zones.stage.y,
          width: TOKENS.zones.stage.width,
          height: TOKENS.zones.stage.height,
          overflow: 'hidden',
          zIndex: 10,
        }}
      >
        <div
          data-qa="focus-camera"
          style={{
            width: '100%',
            height: '100%',
            position: 'relative',
            transform: `translate(${camX}px, ${camY}px) scale(${camScale})`,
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

        {/* Optional quiet stage note pinned to bottom edge of stage (above caption zone) */}
        {stageNote && (
          <div
            style={{
              position: 'absolute',
              bottom: 6,
              left: 0,
              right: 0,
              textAlign: 'center',
              fontSize: 32,
              fontWeight: 600,
              letterSpacing: '0.06em',
              color: TOKENS.textSecondary,
              pointerEvents: 'none',
            }}
          >
            {stageNote}
          </div>
        )}
      </div>

      {/* SUPPORTING TAKEAWAY ZONE (82-91% canvas height: y=886..983) */}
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
            zIndex: 25,
          }}
        >
          {takeaway}
        </div>
      )}

      {/* Zero hardcoded voiceover caption bars per Section 13 (SRT exported separately for YouTube CC) */}
    </div>
  );
};

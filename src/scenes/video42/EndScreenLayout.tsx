import React from 'react';
import { Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { VIDEO42_MANIFEST } from '../../data/video42Manifest';
import { TOKENS } from '../../brand/tokens';
import { StatusBadge } from '../../components/video42/VisualPrimitives';

/**
 * Separate 9-second End-Screen layout after C6.3.
 * Clean zones designed to stay clear of YouTube end-screen overlays & bottom-right duration UI.
 */
export const EndScreenLayout: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 18], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div
      data-qa-frame={VIDEO42_MANIFEST.narrationEndFrame + frame}
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: TOKENS.canvas,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: TOKENS.fontSans,
      }}
    >
      {/* Final signature mechanical lock-in into End Screen */}
      <Sequence from={0} durationInFrames={20}>
        <Audio src={staticFile('video42/sfx/sfx_armor_chapter_lock.wav')} volume={0.28} />
      </Sequence>

      {/* Subtle ambient synth/pulse bed (-27 LUFS) so there is zero dead silence */}
      <Sequence from={0} durationInFrames={270}>
        <Audio src={staticFile('video42/sfx/sfx_endscreen_bed.wav')} volume={1.0} />
      </Sequence>
      {/* Subtle perimeter border glow */}
      <svg
        width="1920"
        height="1080"
        style={{ position: 'absolute', left: 0, top: 0, opacity: 0.16, pointerEvents: 'none' }}
      >
        <defs>
          <pattern id="end-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 80 0 L 0 0 0 80" fill="none" stroke={TOKENS.border} strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="1920" height="1080" fill="url(#end-grid)" />
      </svg>

      {/* Top Brand Lockup */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 72,
          right: 110,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: fade,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <StatusBadge text="MCP SERIES" tone="cyan" fontSize={22} />
          <div style={{ fontSize: 30, fontWeight: 900, color: TOKENS.textWhite, letterSpacing: '0.06em' }}>
            QUICKFLOW
          </div>
        </div>
        <div style={{ fontSize: 24, fontWeight: 700, color: TOKENS.textSecondary }}>
          Blueprints and references in description
        </div>
      </div>

      {/* Left/Center Frame: Intentional clean zone for YouTube Next Video / Playlist */}
      <div
        style={{
          position: 'absolute',
          left: 140,
          top: 230,
          width: 960,
          height: 540,
          borderRadius: 24,
          border: `2px solid ${TOKENS.border}`,
          backgroundColor: TOKENS.card,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 18,
          opacity: fade,
          padding: 40,
          boxSizing: 'border-box',
        }}
      >
        <StatusBadge text="NEXT IN MCP SERIES" tone="cyan" fontSize={22} />
        <div
          style={{
            fontFamily: TOKENS.fontHeading,
            fontSize: 54,
            fontWeight: 900,
            textAlign: 'center',
            backgroundImage: `linear-gradient(90deg, ${TOKENS.headlineStart}, ${TOKENS.headlineEnd})`,
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          WHY AI PICKS THE WRONG TOOL
        </div>
      </div>

      {/* Right Frame: Intentional clean zone for YouTube Subscribe Element */}
      <div
        style={{
          position: 'absolute',
          right: 160,
          top: 300,
          width: 440,
          height: 360,
          borderRadius: 24,
          border: `2px solid ${TOKENS.border}`,
          backgroundColor: TOKENS.card,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 16,
          opacity: fade,
        }}
      >
        <div
          style={{
            width: 140,
            height: 140,
            borderRadius: '50%',
            border: `3px solid ${TOKENS.request}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 34,
            fontWeight: 900,
            color: TOKENS.textWhite,
          }}
        >
          QF
        </div>
        <div style={{ fontSize: 26, fontWeight: 800, color: TOKENS.textPrimary, textAlign: 'center', padding: '0 24px' }}>
          Understand how AI systems work.
        </div>
      </div>
    </div>
  );
};

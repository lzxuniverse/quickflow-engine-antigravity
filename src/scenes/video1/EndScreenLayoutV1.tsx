import React from 'react';
import { Audio, Sequence, interpolate, staticFile, useCurrentFrame } from 'remotion';
import { VIDEO1_MANIFEST } from '../../data/video1Manifest';
import { TOKENS } from '../../brand/tokens';
import { DisplayHeadline } from '../../components/engine2/DisplayTypography';
import { SmartBadge } from '../../components/engine2/SmartBadge';

export const EndScreenLayoutV1: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 18], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <div
      data-qa-frame={VIDEO1_MANIFEST.narrationEndFrame + frame}
      style={{
        width: 1920,
        height: 1080,
        backgroundColor: TOKENS.canvas,
        position: 'relative',
        overflow: 'hidden',
        fontFamily: TOKENS.fontSans,
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 78% 68% at 50% 48%, rgba(34, 211, 238, 0.06) 0%, rgba(117, 99, 255, 0.05) 45%, rgba(11, 17, 32, 0.5) 100%)',
          pointerEvents: 'none',
        }}
      />

      <Sequence from={0} durationInFrames={20}>
        <Audio src={staticFile('video1/sfx/sfx_armor_chapter_lock.wav')} volume={0.28} />
      </Sequence>

      <Sequence from={0} durationInFrames={270}>
        <Audio src={staticFile('video1/sfx/sfx_endscreen_bed.wav')} volume={1.0} />
      </Sequence>

      {/* Top Brand Lockup */}
      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 64,
          right: 110,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          opacity: fade,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
          <SmartBadge text="UNDER THE HOOD" tone="cyan" fontSize={24} />
          <div style={{ fontFamily: TOKENS.fontDisplay, fontSize: 32, fontWeight: 900, color: TOKENS.textWhite, letterSpacing: '0.06em' }}>
            LZX - QUICKFLOW
          </div>
        </div>
        <div style={{ fontFamily: TOKENS.fontDisplay, fontSize: 24, fontWeight: 900, color: TOKENS.textPrimary, letterSpacing: '0.06em' }}>
          HOW TECHNOLOGY REALLY WORKS
        </div>
      </div>

      {/* Left/Center Frame: Clean zone for YouTube Next Video / Playlist */}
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
          boxShadow: '0 16px 40px rgba(0,0,0,0.45)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 24,
          opacity: fade,
          padding: 40,
          boxSizing: 'border-box',
        }}
      >
        <SmartBadge text="BILLION-DOLLAR SYSTEMS" tone="cyan" fontSize={24} />
        <DisplayHeadline
          primary="HOW BOOKING SYSTEMS"
          secondary="PREVENT DOUBLE BOOKINGS"
          size={48}
          secondarySize={36}
        />
      </div>

      {/* Right Frame: Clean zone for YouTube Subscribe Element */}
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
          boxShadow: '0 16px 40px rgba(0,0,0,0.45)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 18,
          opacity: fade,
        }}
      >
        <div
          style={{
            width: 140,
            height: 140,
            borderRadius: '50%',
            border: `3px solid ${TOKENS.request}`,
            backgroundColor: '#121A2B',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: TOKENS.fontDisplay,
            fontSize: 42,
            fontWeight: 900,
            color: TOKENS.textPrimary,
          }}
        >
          QF
        </div>
        <div
          style={{
            fontFamily: TOKENS.fontDisplay,
            fontSize: 30,
            fontWeight: 900,
            color: TOKENS.textWhite,
            letterSpacing: '0.06em',
          }}
        >
          LZX - QUICKFLOW
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { BenchmarkFrame } from './BenchmarkFrame';

/**
 * Concept B — Cinematic Technology Explainer
 * Monumental central 10:00 TTL Chronometer & Redis Lease Core,
 * dramatic scale contrast, zero generic dashboard cards, and minimal high-impact typography.
 */
export const ConceptB_CinematicExplainer: React.FC = () => {
  const frame = useCurrentFrame();

  const pulse = 0.96 + 0.04 * Math.sin((frame % 75) / 75 * Math.PI * 2);
  const arcProgress = interpolate(frame % 180, [0, 180], [0.78, 0.58], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const pktLeft = (frame % 42) / 42;
  const pktRight = ((frame + 16) % 42) / 42;

  const cx = 864;
  const cy = 325;
  const mainR = 212;
  const mainCirc = 2 * Math.PI * mainR;

  // Quadratic curve from Left Payment Card (360, 290) -> Center Chronometer (618, 325)
  const q1X = (1 - pktLeft) * (1 - pktLeft) * 370 + 2 * (1 - pktLeft) * pktLeft * 490 + pktLeft * pktLeft * 612;
  const q1Y = (1 - pktLeft) * (1 - pktLeft) * 285 + 2 * (1 - pktLeft) * pktLeft * 255 + pktLeft * pktLeft * 315;

  // Quadratic curve from Center Chronometer (1116, 325) -> Right Database (1355, 290)
  const q2X = (1 - pktRight) * (1 - pktRight) * 1116 + 2 * (1 - pktRight) * pktRight * 1235 + pktRight * pktRight * 1355;
  const q2Y = (1 - pktRight) * (1 - pktRight) * 315 + 2 * (1 - pktRight) * pktRight * 255 + pktRight * pktRight * 285;

  return (
    <BenchmarkFrame
      header="SHORT-LIVED CHECKOUT HOLDS"
      conceptTag="CONCEPT B • CINEMATIC EXPLAINER"
      stageNote="A 10-minute memory lease absorbs slow human input without blocking the database"
    >
      <svg
        width="1728"
        height="700"
        viewBox="0 0 1728 700"
        style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}
      >
        <defs>
          <radialGradient id="cin-hero-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F59E0B" stopOpacity="0.32" />
            <stop offset="55%" stopColor="#7563FF" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#1D2636" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="cin-ring-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#22D3EE" />
          </linearGradient>
          <linearGradient id="cin-card-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#D946EF" />
          </linearGradient>
          <linearGradient id="cin-db-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="50%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>
          <filter id="cin-soft-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="16" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Monumental Atmospheric Halo Behind Central Hero */}
        <circle cx={cx} cy={cy} r={340 * pulse} fill="url(#cin-hero-glow)" />

        {/* 1. LEFT HERO SUBJECT: LARGE-SCALE CONTACTLESS CARD & HUMAN INPUT */}
        <g transform="translate(115, 165)">
          {/* Subtle backplate glow */}
          <ellipse cx="140" cy="135" rx="135" ry="95" fill="#22D3EE" opacity={0.09} filter="url(#cin-soft-glow)" />
          {/* Tilted Hero Credit Card */}
          <g transform="rotate(-7 140 120)">
            <rect
              x="20"
              y="32"
              width="245"
              height="156"
              rx="20"
              fill="url(#cin-card-grad)"
              stroke="#E0F2FE"
              strokeWidth="2.5"
            />
            {/* Metallic EMV Chip */}
            <rect x="46" y="72" width="44" height="34" rx="7" fill="#FBBF24" stroke="#FEF3C7" strokeWidth="1.5" />
            <line x1="46" y1="89" x2="90" y2="89" stroke="#B45309" strokeWidth="1.5" />
            <line x1="68" y1="72" x2="68" y2="106" stroke="#B45309" strokeWidth="1.5" />
            {/* Contactless Waves */}
            <path d="M 218 76 A 16 16 0 0 1 218 102" fill="none" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" />
            <path d="M 228 68 A 26 26 0 0 1 228 110" fill="none" stroke="#E0F2FE" strokeWidth="3" strokeLinecap="round" opacity={0.75} />
            {/* Masked Card Digits */}
            <text
              x="46"
              y="152"
              fill="#F8FAFC"
              fontFamily={TOKENS.fontMono}
              fontSize="26"
              fontWeight="700"
              letterSpacing="3"
            >
              •••• 4242
            </text>
          </g>
        </g>

        {/* 2. LOWER-LEFT CONTRAST: JAMMED DB LOCK (THE TRAP WE AVOIDED) */}
        <g transform="translate(135, 480)" opacity={0.9}>
          {/* Jammed Red DB Silhouette */}
          <ellipse cx="62" cy="86" rx="44" ry="15" fill="#450A0A" stroke={TOKENS.danger} strokeWidth="2" />
          <rect x="18" y="34" width="88" height="52" fill="#7F1D1D" />
          <ellipse cx="62" cy="34" rx="44" ry="15" fill="#991B1B" stroke="#FCA5A5" strokeWidth="2" />
          {/* Heavy Red Padlock Overlay */}
          <rect x="42" y="45" width="40" height="32" rx="6" fill="#EF4444" stroke="#FEE2E2" strokeWidth="2" />
          <path d="M 50 45 V 34 A 12 12 0 0 1 74 34 V 45" fill="none" stroke="#FEE2E2" strokeWidth="4" />
          {/* Crisp Diagonal Prohibition Slash */}
          <line x1="12" y1="100" x2="112" y2="12" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
        </g>

        {/* 3. CENTRAL MONUMENTAL SUBJECT: 10:00 TTL CHRONOMETER & REDIS CORE */}
        <g transform={`translate(${cx}, ${cy})`}>
          {/* Outer 60-Tick Precision Chronometer Ring */}
          {Array.from({ length: 60 }).map((_, i) => {
            const angle = (i / 60) * 360 - 90;
            const isMajor = i % 5 === 0;
            const active = i / 60 <= arcProgress;
            return (
              <line
                key={i}
                x1={Math.cos((angle * Math.PI) / 180) * (isMajor ? 240 : 244)}
                y1={Math.sin((angle * Math.PI) / 180) * (isMajor ? 240 : 244)}
                x2={Math.cos((angle * Math.PI) / 180) * 258}
                y2={Math.sin((angle * Math.PI) / 180) * 258}
                stroke={active ? (isMajor ? '#FDE68A' : '#F59E0B') : '#334155'}
                strokeWidth={isMajor ? 4 : 2}
                strokeLinecap="round"
              />
            );
          })}

          {/* Track Background Ring */}
          <circle cx="0" cy="0" r={mainR} fill="#121A2B" fillOpacity={0.85} stroke="#28354E" strokeWidth="22" />

          {/* Glowing 10:00 TTL Active Progress Arc */}
          <circle
            cx="0"
            cy="0"
            r={mainR}
            fill="none"
            stroke="url(#cin-ring-grad)"
            strokeWidth="22"
            strokeLinecap="round"
            strokeDasharray={`${mainCirc * arcProgress} ${mainCirc}`}
            transform="rotate(-90)"
            filter="url(#cin-soft-glow)"
          />

          {/* Inner Architectural Ring */}
          <circle cx="0" cy="0" r="168" fill="none" stroke="#7B93B8" strokeWidth="1.5" strokeDasharray="8 10" opacity={0.45} />

          {/* Sculpted Faceted Redis Diamond-Prism Backdrop */}
          <polygon
            points="0,-132 128,-46 128,46 0,132 -128,46 -128,-46"
            fill="#1B253B"
            stroke="#F59E0B"
            strokeWidth="2.2"
            strokeOpacity={0.65}
          />
        </g>

        {/* 4. RIGHT SUBJECT: PROTECTED EMERALD DATABASE */}
        <g transform="translate(1370, 175)">
          <ellipse cx="115" cy="135" rx="125" ry="95" fill="#10B981" opacity={0.12} filter="url(#cin-soft-glow)" />
          {/* Tall Sculpted Cylinder */}
          <ellipse cx="115" cy="210" rx="94" ry="34" fill="#064E3B" stroke="#34D399" strokeWidth="2.5" />
          <rect x="21" y="55" width="188" height="155" fill="url(#cin-db-grad)" />
          <path d="M 21 106 A 94 34 0 0 0 209 106" fill="none" stroke="#6EE7B7" strokeWidth="3" />
          <path d="M 21 158 A 94 34 0 0 0 209 158" fill="none" stroke="#6EE7B7" strokeWidth="3" />
          <ellipse cx="115" cy="55" rx="94" ry="34" fill="#34D399" stroke="#A7F3D0" strokeWidth="2.5" />
          <ellipse cx="115" cy="55" rx="54" ry="18" fill="#065F46" stroke="#A7F3D0" strokeWidth="1.5" opacity={0.75} />
        </g>

        {/* 5. SWEEPING CAUSAL ARCS */}
        {/* Left Card -> Center Chronometer */}
        <path
          d="M 370 285 Q 490 255 612 315"
          fill="none"
          stroke={TOKENS.request}
          strokeWidth="5"
          strokeLinecap="round"
        />
        <circle cx={q1X} cy={q1Y} r="9" fill="#E0F2FE" stroke={TOKENS.request} strokeWidth="3" />

        {/* Center Chronometer -> Right Database */}
        <path
          d="M 1116 315 Q 1235 255 1355 285"
          fill="none"
          stroke={TOKENS.success}
          strokeWidth="4.5"
          strokeDasharray="12 8"
          strokeLinecap="round"
        />
        <circle cx={q2X} cy={q2Y} r="8" fill="#A7F3D0" stroke={TOKENS.success} strokeWidth="3" />
      </svg>

      {/* MONUMENTAL TYPOGRAPHY (Clean, Minimal, High-Impact) */}

      {/* Central Hero 10:00 */}
      <div
        style={{
          position: 'absolute',
          left: cx - 180,
          top: cy - 86,
          width: 360,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fontDisplay,
            fontSize: 88,
            fontWeight: 900,
            lineHeight: 0.95,
            color: '#FDE68A',
            textShadow: '0 6px 28px rgba(245, 158, 11, 0.45)',
          }}
        >
          10:00
        </div>
        <div
          style={{
            fontFamily: TOKENS.fontDisplay,
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: '0.08em',
            color: TOKENS.textPrimary,
            marginTop: 10,
          }}
        >
          REDIS HOLD
        </div>
        <div
          style={{
            fontFamily: TOKENS.fontMono,
            fontSize: 24,
            fontWeight: 700,
            color: '#FBBF24',
            marginTop: 8,
          }}
        >
          SET NX PX
        </div>
      </div>

      {/* Left Label: Human Speed */}
      <div
        style={{
          position: 'absolute',
          left: 85,
          top: 375,
          width: 340,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fontDisplay,
            fontSize: 32,
            fontWeight: 900,
            color: TOKENS.textWhite,
          }}
        >
          HUMAN INPUT
        </div>
        <div
          style={{
            fontFamily: TOKENS.fontDisplay,
            fontSize: 26,
            fontWeight: 900,
            color: TOKENS.request,
            marginTop: 4,
          }}
        >
          2–5 MIN CHECKOUT
        </div>
      </div>

      {/* Lower-Left Contrast Text */}
      <div
        style={{
          position: 'absolute',
          left: 268,
          top: 508,
          width: 290,
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fontDisplay,
            fontSize: 26,
            fontWeight: 900,
            color: '#FCA5A5',
            lineHeight: 1.15,
          }}
        >
          5-MIN DB LOCK
        </div>
        <div
          style={{
            fontFamily: TOKENS.fontDisplay,
            fontSize: 24,
            fontWeight: 900,
            color: TOKENS.danger,
            marginTop: 4,
          }}
        >
          STALLS SYSTEM
        </div>
      </div>

      {/* Right Label: Protected DB */}
      <div
        style={{
          position: 'absolute',
          left: 1325,
          top: 425,
          width: 320,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fontDisplay,
            fontSize: 32,
            fontWeight: 900,
            color: '#A7F3D0',
          }}
        >
          DATABASE
        </div>
        <div
          style={{
            fontFamily: TOKENS.fontDisplay,
            fontSize: 26,
            fontWeight: 900,
            color: TOKENS.success,
            marginTop: 4,
          }}
        >
          UNLOCKED &amp; FAST
        </div>
      </div>

      {/* Arc Micro-Labels (Cleanly Clear of Strokes) */}
      <div
        style={{
          position: 'absolute',
          left: 430,
          top: 205,
          fontFamily: TOKENS.fontDisplay,
          fontSize: 24,
          fontWeight: 900,
          color: TOKENS.request,
          letterSpacing: '0.05em',
        }}
      >
        ACQUIRE
      </div>
      <div
        style={{
          position: 'absolute',
          left: 1155,
          top: 205,
          fontFamily: TOKENS.fontDisplay,
          fontSize: 24,
          fontWeight: 900,
          color: TOKENS.success,
          letterSpacing: '0.05em',
        }}
      >
        COMMIT
      </div>
    </BenchmarkFrame>
  );
};

import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { BenchmarkFrame } from './BenchmarkFrame';

/**
 * Concept A — Premium Isometric 3D
 * True 2:1 isometric diorama with sculpted multi-tier plinths, top-left lighting,
 * cast shadows, a monumental Redis Memory Vault + 10:00 TTL orbital ring,
 * and an explicit bypassed DB-lock warning track.
 */
const IsoPlinth: React.FC<{
  cx: number;
  cy: number;
  rx: number;
  ry: number;
  depth: number;
  accent: string;
  glowOpacity?: number;
}> = ({ cx, cy, rx, ry, depth, accent, glowOpacity = 0.25 }) => {
  const top = `${cx},${cy - ry} ${cx + rx},${cy} ${cx},${cy + ry} ${cx - rx},${cy}`;
  const left = `${cx - rx},${cy} ${cx},${cy + ry} ${cx},${cy + ry + depth} ${cx - rx},${cy + depth}`;
  const right = `${cx},${cy + ry} ${cx + rx},${cy} ${cx + rx},${cy + depth} ${cx},${cy + ry + depth}`;
  const shadow = `${cx},${cy - ry + depth + 18} ${cx + rx + 18},${cy + depth + 18} ${cx},${cy + ry + depth + 24} ${cx - rx - 10},${cy + depth + 18}`;

  return (
    <g>
      <polygon points={shadow} fill="#070C17" opacity={0.65} />
      <polygon points={left} fill="#151E34" stroke="#2D3E5E" strokeWidth={1.5} />
      <polygon points={right} fill="#0F1629" stroke="#253552" strokeWidth={1.5} />
      <polygon points={top} fill="#212D4A" stroke={accent} strokeWidth={2.2} strokeOpacity={0.75} />
      <polygon
        points={`${cx},${cy - ry + 10} ${cx + rx - 18},${cy} ${cx},${cy + ry - 10} ${cx - rx + 18},${cy}`}
        fill="none"
        stroke={accent}
        strokeWidth={1.2}
        strokeOpacity={glowOpacity}
      />
    </g>
  );
};

const PillBadge: React.FC<{
  x: number;
  y: number;
  text: string;
  bg: string;
  border: string;
  color: string;
  icon?: 'clock' | 'lock' | 'ban' | 'check';
}> = ({ x, y, text, bg, border, color, icon }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: 'translate(-50%, -50%)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 10,
      backgroundColor: bg,
      border: `2px solid ${border}`,
      borderRadius: 999,
      padding: '8px 20px',
      boxShadow: '0 10px 26px rgba(5, 10, 22, 0.55)',
      whiteSpace: 'nowrap',
    }}
  >
    {icon === 'clock' && (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="2.4" />
        <path d="M12 7v5.5l3.5 2" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    )}
    {icon === 'lock' && (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <rect x="5" y="11" width="14" height="10" rx="2.5" stroke={color} strokeWidth="2.3" />
        <path d="M8 11V8a4 4 0 0 1 8 0v3" stroke={color} strokeWidth="2.3" strokeLinecap="round" />
      </svg>
    )}
    {icon === 'ban' && (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="2.4" />
        <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    )}
    {icon === 'check' && (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9.5" stroke={color} strokeWidth="2.4" />
        <path d="M8 12.2l2.8 2.8 5.4-5.6" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )}
    <span
      style={{
        fontFamily: TOKENS.fontDisplay,
        fontSize: 24,
        fontWeight: 900,
        letterSpacing: '0.04em',
        color,
        textTransform: 'uppercase',
      }}
    >
      {text}
    </span>
  </div>
);

export const ConceptA_Isometric3D: React.FC = () => {
  const frame = useCurrentFrame();
  const hoverFloat = Math.sin((frame % 90) / 90 * Math.PI * 2) * 5;
  const pkt1 = (frame % 48) / 48;
  const pkt2 = ((frame + 24) % 48) / 48;
  const ttlSweep = interpolate(frame % 180, [0, 180], [0.82, 0.58], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Isometric conduit points (Guest Plinth -> Redis Plinth -> DB Plinth)
  const pGuestToRedis = { x1: 455, y1: 405, x2: 675, y2: 335 };
  const pRedisToDb = { x1: 1095, y1: 270, x2: 1295, y2: 225 };

  const dot1X = interpolate(pkt1, [0, 1], [pGuestToRedis.x1, pGuestToRedis.x2]);
  const dot1Y = interpolate(pkt1, [0, 1], [pGuestToRedis.y1, pGuestToRedis.y2]);
  const dot2X = interpolate(pkt2, [0, 1], [pGuestToRedis.x1, pGuestToRedis.x2]);
  const dot2Y = interpolate(pkt2, [0, 1], [pGuestToRedis.y1, pGuestToRedis.y2]);

  // Orbital ring arc math for 10:00 TTL
  const ringCircumference = 2 * Math.PI * 138;

  return (
    <BenchmarkFrame
      header="SHORT-LIVED CHECKOUT HOLDS"
      conceptTag="CONCEPT A • ISOMETRIC 3D"
      stageNote="Redis SET NX PX holds checkout in fast memory — keeping the database unlocked"
    >
      <svg
        width="1728"
        height="700"
        viewBox="0 0 1728 700"
        style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="iso-cyan-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#67E8F9" />
            <stop offset="100%" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient id="iso-amber-top" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FDE68A" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
          <linearGradient id="iso-amber-left" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D97706" />
            <stop offset="100%" stopColor="#92400E" />
          </linearGradient>
          <linearGradient id="iso-amber-right" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#B45309" />
            <stop offset="100%" stopColor="#78350F" />
          </linearGradient>
          <linearGradient id="iso-emerald-cyl" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="42%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#065F46" />
          </linearGradient>
          <linearGradient id="iso-card-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="55%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#A855F7" />
          </linearGradient>
          <filter id="iso-glow-amber" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="14" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id="iso-glow-cyan" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle Isometric Floor Reference Lines */}
        <g opacity={0.14} stroke="#7B93B8" strokeWidth={1}>
          <line x1="120" y1="540" x2="1580" y2="160" />
          <line x1="180" y1="620" x2="1650" y2="235" />
          <line x1="220" y1="310" x2="1480" y2="625" />
        </g>

        {/* 1. AVOIDED ANTI-PATTERN RAIL (Guest -> DB Direct Lock = Stall) */}
        <g opacity={0.85}>
          <path
            d="M 440 502 L 885 556 L 1365 388"
            fill="none"
            stroke={TOKENS.danger}
            strokeWidth={3.5}
            strokeDasharray="10 10"
            opacity={0.7}
          />
          {/* Red Barrier Octagon at Midpoint */}
          <g transform="translate(885, 556)">
            <polygon
              points="-24,-14 24,-14 34,0 24,14 -24,14 -34,0"
              fill="#3B0D14"
              stroke={TOKENS.danger}
              strokeWidth={2.5}
            />
            <path d="M -8 -7 L 8 7 M 8 -7 L -8 7" stroke="#FCA5A5" strokeWidth={3} strokeLinecap="round" />
          </g>
        </g>

        {/* 2. PLINTH 1: GUEST CHECKOUT RIG (Left-Front) */}
        <IsoPlinth cx={300} cy={450} rx={190} ry={95} depth={34} accent={TOKENS.request} />

        {/* Isometric Smartphone on Plinth 1 */}
        <g transform="translate(230, 290)">
          {/* Phone cast shadow */}
          <polygon points="10,165 135,120 175,148 52,194" fill="#070C17" opacity={0.65} />
          {/* Phone side thickness */}
          <polygon points="0,42 18,52 18,164 0,154" fill="#1E293B" stroke="#475569" strokeWidth={1.5} />
          <polygon points="18,164 144,116 144,126 18,174" fill="#0F172A" stroke="#334155" strokeWidth={1.5} />
          {/* Phone angled front face */}
          <polygon points="0,42 126,-6 144,4 18,52" fill="#64748B" />
          <polygon points="18,52 144,4 144,116 18,164" fill="#0F172A" stroke="#38BDF8" strokeWidth={2.2} />
          {/* Screen Glow */}
          <polygon points="27,57 135,16 135,107 27,148" fill="#13233F" />
          {/* Screen UI lines (isometric sheared) */}
          <polygon points="36,68 122,35 122,50 36,83" fill="#22D3EE" opacity={0.85} />
          <polygon points="36,92 108,64 108,76 36,104" fill="#9AB1D4" opacity={0.55} />
          <polygon points="36,114 96,91 96,105 36,128" fill="#F59E0B" opacity={0.9} />
        </g>

        {/* Floating 3D Contactless Payment Card above Phone */}
        <g transform={`translate(280, ${172 + hoverFloat})`}>
          {/* Card shadow */}
          <polygon points="25,95 145,52 175,78 55,120" fill="#070C17" opacity={0.35} />
          {/* Card body */}
          <polygon
            points="0,38 118,-6 164,28 46,72"
            fill="url(#iso-card-grad)"
            stroke="#E0F2FE"
            strokeWidth={2}
          />
          {/* Card thickness */}
          <polygon points="0,38 46,72 46,79 0,45" fill="#4338CA" />
          <polygon points="46,72 164,28 164,35 46,79" fill="#312E81" />
          {/* EMV Gold Chip */}
          <polygon points="32,35 52,27 64,36 44,44" fill="#FBBF24" stroke="#FEF3C7" strokeWidth={1} />
          {/* Card Stripe */}
          <polygon points="62,48 134,21 142,27 70,54" fill="#E0F2FE" opacity={0.85} />
        </g>

        {/* 3. PLINTH 2: HERO REDIS MEMORY VAULT (Center) */}
        <IsoPlinth cx={885} cy={355} rx={235} ry={118} depth={42} accent={TOKENS.pending} glowOpacity={0.5} />

        {/* Ambient Amber-Cyan Core Halo */}
        <ellipse cx={885} cy={295} rx={165} ry={85} fill="#F59E0B" opacity={0.14} filter="url(#iso-glow-amber)" />

        {/* Stacked Isometric Memory Blades (3 Layers) */}
        {[0, 1, 2].map((idx) => {
          const yOff = 285 - idx * 54;
          const isTop = idx === 2;
          return (
            <g key={idx} transform={`translate(885, ${yOff})`}>
              {/* Left Face */}
              <polygon
                points="-135,0 0,68 0,100 -135,32"
                fill="url(#iso-amber-left)"
                stroke="#FBBF24"
                strokeWidth={1.6}
              />
              {/* Right Face */}
              <polygon
                points="0,68 135,0 135,32 0,100"
                fill="url(#iso-amber-right)"
                stroke="#D97706"
                strokeWidth={1.6}
              />
              {/* Top Face */}
              <polygon
                points="0,-68 135,0 0,68 -135,0"
                fill={isTop ? 'url(#iso-amber-top)' : '#F59E0B'}
                stroke="#FEF3C7"
                strokeWidth={isTop ? 2.4 : 1.4}
                opacity={isTop ? 1 : 0.92}
              />
              {/* Glowing Side Status Slots */}
              <polygon points="-108,22 -72,40 -72,48 -108,30" fill="#FEF3C7" opacity={0.9} />
              <polygon points="-58,47 -22,65 -22,73 -58,55" fill="#22D3EE" opacity={0.9} />
              <polygon points="24,62 64,42 64,50 24,70" fill="#FDE68A" opacity={0.65} />
            </g>
          );
        })}

        {/* Isometric Orbital 10:00 TTL Countdown Ring around Top Blade */}
        <g transform="translate(885, 178) scale(1, 0.52)">
          <circle cx="0" cy="0" r="138" fill="none" stroke="#1E293B" strokeWidth="14" opacity={0.85} />
          <circle
            cx="0"
            cy="0"
            r="138"
            fill="none"
            stroke="#FBBF24"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${ringCircumference * ttlSweep} ${ringCircumference}`}
            transform="rotate(-90)"
          />
        </g>

        {/* 4. PLINTH 3: DATABASE TOWER (Right-Back, Decoupled & Free) */}
        <IsoPlinth cx={1435} cy={265} rx={175} ry={88} depth={32} accent={TOKENS.success} glowOpacity={0.4} />

        {/* Isometric Emerald Database Cylinder */}
        <g transform="translate(1435, 195)">
          <ellipse cx="0" cy="58" rx="86" ry="42" fill="#064E3B" stroke="#34D399" strokeWidth={2} />
          <rect x="-86" y="-65" width="172" height="123" fill="url(#iso-emerald-cyl)" />
          {/* Cylinder Platter Rings */}
          <path d="M -86 -20 A 86 42 0 0 0 86 -20" fill="none" stroke="#6EE7B7" strokeWidth={2.5} opacity={0.85} />
          <path d="M -86 20 A 86 42 0 0 0 86 20" fill="none" stroke="#6EE7B7" strokeWidth={2.5} opacity={0.85} />
          {/* Top Ellipse */}
          <ellipse cx="0" cy="-65" rx="86" ry="42" fill="#34D399" stroke="#A7F3D0" strokeWidth={2.5} />
          <ellipse cx="0" cy="-65" rx="52" ry="24" fill="#065F46" stroke="#6EE7B7" strokeWidth={1.5} opacity={0.7} />
        </g>

        {/* 5. ACTIVE ISOMETRIC CONDUITS & PACKET PULSES */}
        {/* Guest -> Redis Active Conduit */}
        <line
          x1={pGuestToRedis.x1}
          y1={pGuestToRedis.y1}
          x2={pGuestToRedis.x2}
          y2={pGuestToRedis.y2}
          stroke={TOKENS.request}
          strokeWidth={5}
          strokeLinecap="round"
          filter="url(#iso-glow-cyan)"
        />
        <circle cx={dot1X} cy={dot1Y} r={9} fill="#E0F2FE" stroke={TOKENS.request} strokeWidth={3} />
        <circle cx={dot2X} cy={dot2Y} r={7} fill="#FDE68A" stroke={TOKENS.pending} strokeWidth={2.5} />

        {/* Redis -> DB Final Commit Link (Dashed Emerald) */}
        <line
          x1={pRedisToDb.x1}
          y1={pRedisToDb.y1}
          x2={pRedisToDb.x2}
          y2={pRedisToDb.y2}
          stroke={TOKENS.success}
          strokeWidth={4}
          strokeDasharray="10 8"
          strokeLinecap="round"
        />
        <polygon points="1295,225 1276,220 1280,236" fill={TOKENS.success} />
      </svg>

      {/* Typography & Semantic Badges (All >= 24px for crisp 390px mobile legibility) */}

      {/* Guest Checkout Label */}
      <div
        style={{
          position: 'absolute',
          left: 130,
          top: 550,
          width: 340,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fontDisplay,
            fontSize: 30,
            fontWeight: 900,
            color: TOKENS.textWhite,
            letterSpacing: '0.03em',
          }}
        >
          GUEST CHECKOUT
        </div>
      </div>
      <PillBadge
        x={300}
        y={612}
        text="2–5 MIN INPUT"
        bg="#13233F"
        border={TOKENS.request}
        color={TOKENS.textPrimary}
        icon="clock"
      />

      {/* Hero Redis Label + 10:00 TTL */}
      <div
        style={{
          position: 'absolute',
          left: 735,
          top: 66,
          width: 300,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fontDisplay,
            fontSize: 48,
            fontWeight: 900,
            color: '#FDE68A',
            textShadow: '0 4px 18px rgba(245, 158, 11, 0.5)',
            lineHeight: 1,
          }}
        >
          10:00 TTL
        </div>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 705,
          top: 446,
          width: 360,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fontDisplay,
            fontSize: 32,
            fontWeight: 900,
            color: '#FDE68A',
            letterSpacing: '0.03em',
          }}
        >
          REDIS MEMORY HOLD
        </div>
      </div>
      <PillBadge
        x={885}
        y={502}
        text="SET NX PX"
        bg="#2B1C0E"
        border={TOKENS.pending}
        color="#FDE68A"
        icon="lock"
      />

      {/* Database Tower Label */}
      <div
        style={{
          position: 'absolute',
          left: 1265,
          top: 365,
          width: 340,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fontDisplay,
            fontSize: 30,
            fontWeight: 900,
            color: '#A7F3D0',
            letterSpacing: '0.03em',
          }}
        >
          PRIMARY DATABASE
        </div>
      </div>
      <PillBadge
        x={1435}
        y={426}
        text="UNLOCKED • FREE"
        bg="#082820"
        border={TOKENS.success}
        color="#6EE7B7"
        icon="check"
      />

      {/* Connector Pills */}
      <PillBadge
        x={548}
        y={330}
        text="FAST HOLD"
        bg="#11253B"
        border={TOKENS.request}
        color="#67E8F9"
      />
      <PillBadge
        x={1180}
        y={210}
        text="COMMIT ON PAY"
        bg="#0A2B22"
        border={TOKENS.success}
        color="#6EE7B7"
      />

      {/* Avoided Trap Pill */}
      <PillBadge
        x={885}
        y={604}
        text="NO 5-MIN DB LOCK (STALL)"
        bg="#2D0F18"
        border={TOKENS.danger}
        color="#FCA5A5"
        icon="ban"
      />
    </BenchmarkFrame>
  );
};

import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { BenchmarkFrame } from './BenchmarkFrame';

/**
 * Concept C — Professional Architecture Visualization (Mobile-First 3-Tier Hierarchy)
 * Uses BenchmarkFrame's shared OpticalStageGroup + computeAdaptiveScale,
 * enlarged 30-46px primary/secondary anchors, and reduced simultaneous text density
 * for clear readability at 360px and 390px video widths.
 */
const ArchPill: React.FC<{
  x: number;
  y: number;
  text: string;
  color: string;
  bg: string;
  border: string;
  fontSize?: number;
}> = ({ x, y, text, color, bg, border, fontSize = 30 }) => (
  <div
    style={{
      position: 'absolute',
      left: x,
      top: y,
      transform: 'translate(-50%, -50%)',
      backgroundColor: bg,
      border: `2.5px solid ${border}`,
      borderRadius: 999,
      padding: '8px 22px',
      fontFamily: TOKENS.fontDisplay,
      fontSize,
      fontWeight: 900,
      letterSpacing: '0.03em',
      color,
      whiteSpace: 'nowrap',
      boxShadow: '0 8px 20px rgba(7, 12, 23, 0.5)',
    }}
  >
    {text}
  </div>
);

export const ConceptC_ArchitectureViz: React.FC = () => {
  const frame = useCurrentFrame();
  const pkt1 = (frame % 44) / 44;
  const pkt2 = ((frame + 18) % 52) / 52;
  const ttlFill = interpolate(frame % 180, [0, 180], [0.78, 0.62], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Top-tier horizontal link: Guest (right edge x=385, y=205) -> Redis (left edge x=645, y=205)
  const p1X = interpolate(pkt1, [0, 1], [385, 645]);

  // Step-down orthogonal link: Redis (right edge x=1045, y=205) -> elbow (1185, 205) -> (1185, 445) -> DB (1285, 445)
  const stepPktX =
    pkt2 < 0.42
      ? interpolate(pkt2 / 0.42, [0, 1], [1045, 1185])
      : pkt2 < 0.78
      ? 1185
      : interpolate((pkt2 - 0.78) / 0.22, [0, 1], [1185, 1285]);
  const stepPktY =
    pkt2 < 0.42
      ? 205
      : pkt2 < 0.78
      ? interpolate((pkt2 - 0.42) / 0.36, [0, 1], [205, 445])
      : 445;

  const trafficX = interpolate((frame % 36) / 36, [0, 1], [1505, 1655]);

  return (
    <BenchmarkFrame
      header="SHORT-LIVED CHECKOUT HOLDS"
      conceptTag="CONCEPT C • ARCHITECTURE VIZ"
      stageNote="Fast holds in Redis keep primary database transactions short"
      opticalStage={{
        contentWidth: 1680,
        contentHeight: 610,
        targetFill: 0.96,
        maxScale: 1.04,
        opticalBiasPx: 4,
      }}
    >
      {/* Tier 1 & Tier 2 Left Rail Indicators */}
      <div
        style={{
          position: 'absolute',
          left: 16,
          top: 72,
          width: 7,
          height: 230,
          borderRadius: 4,
          background: `linear-gradient(180deg, ${TOKENS.request}, ${TOKENS.pending})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 36,
          top: 38,
          fontFamily: TOKENS.fontDisplay,
          fontSize: 30,
          fontWeight: 900,
          letterSpacing: '0.06em',
          color: TOKENS.request,
        }}
      >
        TIER 1 • FAST MEMORY
      </div>

      <div
        style={{
          position: 'absolute',
          left: 16,
          top: 378,
          width: 7,
          height: 210,
          borderRadius: 4,
          background: `linear-gradient(180deg, ${TOKENS.danger}, ${TOKENS.success})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 36,
          top: 344,
          fontFamily: TOKENS.fontDisplay,
          fontSize: 30,
          fontWeight: 900,
          letterSpacing: '0.06em',
          color: TOKENS.success,
        }}
      >
        TIER 2 • DATABASE
      </div>

      <svg
        width="1680"
        height="610"
        viewBox="0 0 1680 610"
        style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="arch-redis-bar" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#FDE68A" />
          </linearGradient>
          <linearGradient id="arch-db-cyl" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="50%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#065F46" />
          </linearGradient>
        </defs>

        <line x1="36" y1="326" x2="1655" y2="326" stroke="#7B93B8" strokeWidth="1.5" strokeDasharray="6 8" opacity={0.28} />

        {/* 1. GUEST CHECKOUT MODULE (x=75..385, y=95..295) */}
        <g transform="translate(75, 95)">
          <rect x="0" y="0" width="310" height="200" rx="20" fill="#152036" stroke={TOKENS.request} strokeWidth="3" />
          <rect x="0" y="0" width="310" height="36" rx="20" fill="#1E2D4A" />
          <rect x="0" y="18" width="310" height="18" fill="#1E2D4A" />
          <circle cx="24" cy="18" r="5" fill="#F87171" />
          <circle cx="42" cy="18" r="5" fill="#FBBF24" />
          <circle cx="60" cy="18" r="5" fill="#34D399" />

          {/* Clean Room + Timer Blocks */}
          <rect x="26" y="54" width="122" height="68" rx="10" fill="#132D46" stroke="#22D3EE" strokeWidth="2" />
          <text x="87" y="98" textAnchor="middle" fill="#C4F5FF" fontFamily={TOKENS.fontDisplay} fontSize="26" fontWeight="900">
            402
          </text>
          <rect x="164" y="54" width="120" height="68" rx="10" fill="#2B1F11" stroke={TOKENS.pending} strokeWidth="2" />
          <text x="224" y="98" textAnchor="middle" fill="#FDE68A" fontFamily={TOKENS.fontDisplay} fontSize="24" fontWeight="900">
            2–5M
          </text>

          <circle cx="310" cy="110" r="6" fill={TOKENS.request} />
          <circle cx="155" cy="200" r="6" fill={TOKENS.danger} />
        </g>

        {/* 2. REDIS MEMORY LEASE MODULE (x=645..1045, y=88..304) */}
        <g transform="translate(645, 88)">
          <rect x="0" y="0" width="400" height="216" rx="22" fill="#1D1916" stroke={TOKENS.pending} strokeWidth="3" />
          {/* Live 10:00 TTL Progress Track */}
          <rect x="24" y="142" width="352" height="28" rx="14" fill="#0F172A" stroke="#475569" strokeWidth="2" />
          <rect x="27" y="145" width={346 * ttlFill} height="22" rx="11" fill="url(#arch-redis-bar)" />

          <circle cx="0" cy="117" r="6" fill={TOKENS.request} />
          <circle cx="400" cy="117" r="6" fill={TOKENS.success} />
        </g>

        {/* 3. PRIMARY DATABASE CLUSTER (x=1285..1505, y=365..565) */}
        <g transform="translate(1285, 365)">
          <ellipse cx="110" cy="165" rx="95" ry="30" fill="#064E3B" stroke="#34D399" strokeWidth="2.5" />
          <rect x="15" y="42" width="190" height="123" fill="url(#arch-db-cyl)" />
          <path d="M 15 84 A 95 30 0 0 0 205 84" fill="none" stroke="#6EE7B7" strokeWidth="2.5" />
          <path d="M 15 126 A 95 30 0 0 0 205 126" fill="none" stroke="#6EE7B7" strokeWidth="2.5" />
          <ellipse cx="110" cy="42" rx="95" ry="30" fill="#34D399" stroke="#A7F3D0" strokeWidth="2.5" />
          <circle cx="0" cy="80" r="6" fill={TOKENS.success} />
        </g>

        {/* 4. ORTHOGONAL CONNECTORS */}
        {/* Guest -> Redis */}
        <line x1="385" y1="205" x2="645" y2="205" stroke={TOKENS.request} strokeWidth="5" />
        <polygon points="645,205 628,196 628,214" fill={TOKENS.request} />
        <circle cx={p1X} cy={205} r="8" fill="#E0F2FE" stroke={TOKENS.request} strokeWidth="3" />

        {/* Redis -> DB */}
        <path
          d="M 1045 205 L 1169 205 Q 1185 205 1185 221 L 1185 429 Q 1185 445 1201 445 L 1285 445"
          fill="none"
          stroke={TOKENS.success}
          strokeWidth="4.5"
          strokeDasharray="10 8"
        />
        <polygon points="1285,445 1268,436 1268,454" fill={TOKENS.success} />
        <circle cx={stepPktX} cy={stepPktY} r="8" fill="#A7F3D0" stroke={TOKENS.success} strokeWidth="3" />

        {/* Blocked Anti-Pattern Path (Guest Bottom -> DB, Blocked cleanly at x=760) */}
        <path
          d="M 230 295 L 230 474 Q 230 490 246 490 L 1285 490"
          fill="none"
          stroke={TOKENS.danger}
          strokeWidth="4"
          strokeDasharray="10 10"
          opacity={0.75}
        />
        <g transform="translate(760, 490)">
          <circle cx="0" cy="0" r="24" fill="#3B0D14" stroke={TOKENS.danger} strokeWidth="3" />
          <path d="M -9 -9 L 9 9 M 9 -9 L -9 9" stroke="#FCA5A5" strokeWidth="3.5" strokeLinecap="round" />
        </g>

        {/* DB Unblocked Parallel Traffic Lines */}
        {[425, 465, 505].map((ly, i) => (
          <g key={i}>
            <line x1="1505" y1={ly} x2="1650" y2={ly} stroke={TOKENS.success} strokeWidth="3.5" opacity={0.85} />
            <polygon points={`1655,${ly} 1641,${ly - 7} 1641,${ly + 7}`} fill={TOKENS.success} />
            <circle cx={trafficX} cy={ly} r="5.5" fill="#A7F3D0" />
          </g>
        ))}
      </svg>

      {/* PRIMARY & SECONDARY LABELS (30-46px for 360px/390px Readability) */}
      <div
        style={{
          position: 'absolute',
          left: 75,
          top: 240,
          width: 310,
          textAlign: 'center',
          fontFamily: TOKENS.fontDisplay,
          fontSize: 32,
          fontWeight: 900,
          color: TOKENS.textWhite,
        }}
      >
        GUEST CHECKOUT
      </div>

      <ArchPill x={515} y={160} text="SET NX PX" color="#67E8F9" bg="#11253B" border={TOKENS.request} fontSize={30} />

      <div
        style={{
          position: 'absolute',
          left: 645,
          top: 108,
          width: 400,
          textAlign: 'center',
          fontFamily: TOKENS.fontDisplay,
          fontSize: 34,
          fontWeight: 900,
          color: '#FDE68A',
        }}
      >
        REDIS HOLD
      </div>
      <div
        style={{
          position: 'absolute',
          left: 645,
          top: 162,
          width: 400,
          textAlign: 'center',
          fontFamily: TOKENS.fontDisplay,
          fontSize: 46,
          fontWeight: 900,
          color: '#FBBF24',
        }}
      >
        10:00 TTL
      </div>

      <ArchPill x={1315} y={300} text="COMMIT ON PAY" color="#6EE7B7" bg="#0A2B22" border={TOKENS.success} fontSize={30} />

      <ArchPill x={760} y={554} text="NO 5-MIN DB LOCK" color="#FCA5A5" bg="#2D0F18" border={TOKENS.danger} fontSize={32} />

      <div
        style={{
          position: 'absolute',
          left: 1245,
          top: 568,
          width: 300,
          textAlign: 'center',
          fontFamily: TOKENS.fontDisplay,
          fontSize: 32,
          fontWeight: 900,
          color: '#A7F3D0',
        }}
      >
        PRIMARY DB
      </div>

      <ArchPill x={1580} y={376} text="TRAFFIC OK" color="#6EE7B7" bg="#0A2B22" border={TOKENS.success} fontSize={30} />
    </BenchmarkFrame>
  );
};

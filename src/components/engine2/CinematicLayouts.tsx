import React from 'react';
import { useCurrentFrame } from 'remotion';
import { TOKENS } from '../../brand/tokens';

export type HeroRingTone = 'amber' | 'cyan' | 'violet' | 'success' | 'danger';

const RING_TONES: Record<HeroRingTone, { primary: string; secondary: string; text: string }> = {
  amber: { primary: '#F59E0B', secondary: '#22D3EE', text: '#FDE68A' },
  cyan: { primary: '#22D3EE', secondary: '#7563FF', text: '#C4F5FF' },
  violet: { primary: '#7563FF', secondary: '#D946EF', text: '#DDD6FE' },
  success: { primary: '#10B981', secondary: '#22D3EE', text: '#A7F3D0' },
  danger: { primary: '#EF4444', secondary: '#F59E0B', text: '#FECACA' },
};

/**
 * Concept B — Cinematic Hero Orbital Ring HUD
 * Monumental central focal widget for countdowns, thresholds, and hero metrics.
 */
export const HeroRingHUD: React.FC<{
  id: string;
  cx: number;
  cy: number;
  radius?: number;
  value: string;
  label: string;
  sublabel?: string;
  progress?: number;
  tone?: HeroRingTone;
  opacity?: number;
}> = ({
  id,
  cx,
  cy,
  radius = 185,
  value,
  label,
  sublabel,
  progress = 0.78,
  tone = 'amber',
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  if (opacity <= 0.01) return null;

  const t = RING_TONES[tone];
  const pulse = 0.97 + 0.03 * Math.sin(((frame % 75) / 75) * Math.PI * 2);
  const circ = 2 * Math.PI * radius;
  const clampedProgress = Math.max(0, Math.min(1, progress));
  const gradId = `hero-ring-${id}`;
  const size = radius * 2 + 120;
  const half = size / 2;

  return (
    <div
      data-qa-object={id}
      style={{
        position: 'absolute',
        left: cx - half,
        top: cy - half,
        width: size,
        height: size,
        opacity,
        pointerEvents: 'none',
      }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ overflow: 'visible' }}>
        <defs>
          <radialGradient id={`${gradId}-glow`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={t.primary} stopOpacity="0.28" />
            <stop offset="60%" stopColor={t.secondary} stopOpacity="0.10" />
            <stop offset="100%" stopColor={TOKENS.canvas} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${gradId}-stroke`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={t.text} />
            <stop offset="50%" stopColor={t.primary} />
            <stop offset="100%" stopColor={t.secondary} />
          </linearGradient>
        </defs>

        {/* Atmospheric Halo */}
        <circle cx={half} cy={half} r={(radius + 54) * pulse} fill={`url(#${gradId}-glow)`} />

        {/* Outer Tick Ring */}
        <circle
          cx={half}
          cy={half}
          r={radius + 20}
          fill="none"
          stroke={t.primary}
          strokeOpacity={0.28}
          strokeWidth={2}
          strokeDasharray="4 10"
          transform={`rotate(${(frame * 0.25) % 360} ${half} ${half})`}
        />

        {/* Track */}
        <circle cx={half} cy={half} r={radius} fill="#111A2E" fillOpacity={0.86} stroke="#283A5E" strokeWidth={14} />

        {/* Active Progress Arc */}
        <circle
          cx={half}
          cy={half}
          r={radius}
          fill="none"
          stroke={`url(#${gradId}-stroke)`}
          strokeWidth={14}
          strokeLinecap="round"
          strokeDasharray={`${circ * clampedProgress} ${circ}`}
          transform={`rotate(-90 ${half} ${half})`}
        />

        {/* Center Typography */}
        <text
          x={half}
          y={half - 10}
          textAnchor="middle"
          fill={t.text}
          fontFamily={TOKENS.fontDisplay}
          fontSize={Math.round(radius * 0.34)}
          fontWeight="900"
        >
          {value}
        </text>
        <text
          x={half}
          y={half + 32}
          textAnchor="middle"
          fill={TOKENS.textWhite}
          fontFamily={TOKENS.fontDisplay}
          fontSize={26}
          fontWeight="900"
          letterSpacing="2"
        >
          {label}
        </text>
        {sublabel && (
          <text
            x={half}
            y={half + 64}
            textAnchor="middle"
            fill={TOKENS.textSecondary}
            fontFamily={TOKENS.fontMono}
            fontSize={20}
            fontWeight="700"
          >
            {sublabel}
          </text>
        )}
      </svg>
    </div>
  );
};

/**
 * Concept C — Architectural Tier Lane Divider & Rail
 * Clean horizontal tier boundary for multi-layer system diagrams.
 */
export const TierLane: React.FC<{
  x?: number;
  y: number;
  width?: number;
  height: number;
  title: string;
  accent?: string;
  secondaryAccent?: string;
  showDividerBelow?: boolean;
  opacity?: number;
}> = ({
  x = 16,
  y,
  width = 1680,
  height,
  title,
  accent = TOKENS.request,
  secondaryAccent = TOKENS.pending,
  showDividerBelow = false,
  opacity = 1,
}) => {
  if (opacity <= 0.01) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        height,
        opacity,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          width: 7,
          height: height - 16,
          borderRadius: 4,
          background: `linear-gradient(180deg, ${accent}, ${secondaryAccent})`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: 22,
          top: 2,
          fontFamily: TOKENS.fontDisplay,
          fontSize: 26,
          fontWeight: 900,
          letterSpacing: '0.06em',
          color: accent,
          textTransform: 'uppercase',
        }}
      >
        {title}
      </div>
      {showDividerBelow && (
        <div
          style={{
            position: 'absolute',
            left: 22,
            right: 0,
            bottom: 0,
            borderBottom: '2px dashed #334668',
          }}
        />
      )}
    </div>
  );
};

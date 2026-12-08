import React from 'react';
import { TOKENS } from '../../brand/tokens';
import { BadgeTone, StatusBadge } from '../video42/VisualPrimitives';

export const LockIcon: React.FC<{ locked?: boolean; size?: number; color?: string }> = ({
  locked = true,
  size = 36,
  color = TOKENS.request,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <rect x="10" y="20" width="28" height="22" rx="4" stroke={color} strokeWidth="3" fill="#131C30" />
    {locked ? (
      <path
        d="M16 20V14C16 9.6 19.6 6 24 6C28.4 6 32 9.6 32 14V20"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
    ) : (
      <path
        d="M16 20V14C16 9.6 19.6 6 24 6C27.5 6 30.5 8.2 31.6 11.4"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
    )}
    <circle cx="24" cy="31" r="3" fill={color} />
  </svg>
);

export const UserIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 38,
  color = TOKENS.request,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="16" r="8" stroke={color} strokeWidth="2.8" fill="#131C30" />
    <path
      d="M9 40C9 32.8 15.7 28 24 28C32.3 28 39 32.8 39 40"
      stroke={color}
      strokeWidth="2.8"
      strokeLinecap="round"
    />
  </svg>
);

export const TimerIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 36,
  color = TOKENS.pending,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="24" cy="26" r="15" stroke={color} strokeWidth="2.8" fill="#131C30" />
    <path d="M18 7H30" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
    <path d="M24 26V17" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
    <path d="M24 26L30 30" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

export const KeyIcon: React.FC<{ size?: number; color?: string }> = ({
  size = 36,
  color = TOKENS.request,
}) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle cx="16" cy="24" r="8" stroke={color} strokeWidth="2.8" fill="#131C30" />
    <path d="M24 24H41M34 24V31M40 24V29" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
  </svg>
);

interface NodeCardProps {
  x: number;
  y: number;
  width: number;
  height: number;
  title: string;
  subtitle?: string;
  accent?: string;
  active?: boolean;
  opacity?: number;
  badge?: { text: string; tone: BadgeTone };
  icon?: React.ReactNode;
  children?: React.ReactNode;
}

export const NodeCard: React.FC<NodeCardProps> = ({
  x,
  y,
  width,
  height,
  title,
  subtitle,
  accent = TOKENS.border,
  active = false,
  opacity = 1,
  badge,
  icon,
  children,
}) => {
  const scale = active ? 1.015 : 1;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        minHeight: height,
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        backgroundColor: active ? TOKENS.cardElevated : TOKENS.card,
        border: `${active ? 2.4 : 1.8}px solid ${accent}`,
        borderRadius: 20,
        padding: '18px 22px',
        boxSizing: 'border-box',
        boxShadow: active
          ? `0 12px 32px rgba(0,0,0,0.45), 0 0 0 1.5px ${accent}55, 0 0 22px ${accent}33`
          : '0 8px 24px rgba(0,0,0,0.35)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-start',
        gap: 12,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
        {icon && (
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              backgroundColor: '#131C30',
              border: `1.5px solid ${accent}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
            }}
          >
            {icon}
          </div>
        )}
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ fontSize: 26, fontWeight: 900, color: TOKENS.textWhite, lineHeight: 1.15 }}>
            {title}
          </div>
          {subtitle && (
            <div style={{ fontSize: 20, fontWeight: 600, color: TOKENS.textSecondary, marginTop: 3, lineHeight: 1.2 }}>
              {subtitle}
            </div>
          )}
        </div>
      </div>
      {badge && (
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <StatusBadge text={badge.text} tone={badge.tone} fontSize={19} />
        </div>
      )}
      {children}
    </div>
  );
};

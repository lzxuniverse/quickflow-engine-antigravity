import React from 'react';
import { TOKENS } from '../../brand/tokens';
import { measureTextWidth } from './types';

export type SmartBadgeTone = 'cyan' | 'violet' | 'success' | 'pending' | 'danger' | 'neutral';
export type SmartBadgeIcon = 'check' | 'cross' | 'lock' | 'clock' | 'warn';

const TONES: Record<SmartBadgeTone, { bg: string; border: string; text: string }> = {
  cyan: { bg: '#10273D', border: TOKENS.request, text: TOKENS.textPrimary },
  violet: { bg: '#201B44', border: TOKENS.response, text: '#DDD6FE' },
  success: { bg: '#0E2D29', border: TOKENS.success, text: '#A7F3D0' },
  pending: { bg: '#302212', border: TOKENS.pending, text: '#FDE68A' },
  danger: { bg: '#351722', border: TOKENS.danger, text: '#FECACA' },
  neutral: { bg: '#162036', border: TOKENS.border, text: TOKENS.textSecondary },
};

const BadgeGlyph: React.FC<{ icon: SmartBadgeIcon; color: string }> = ({ icon, color }) => {
  switch (icon) {
    case 'check':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
          <path d="M5 12.5L9.5 17L19 7.5" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'cross':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
          <path d="M6 6L18 18M18 6L6 18" stroke={color} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'lock':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
          <rect x="5" y="11" width="14" height="10" rx="2" stroke={color} strokeWidth="2.4" />
          <path d="M8 11V8C8 5.8 9.8 4 12 4C14.2 4 16 5.8 16 8V11" stroke={color} strokeWidth="2.4" />
        </svg>
      );
    case 'clock':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
          <circle cx="12" cy="12" r="9" stroke={color} strokeWidth="2.4" />
          <path d="M12 7V12L15.5 14" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'warn':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0 }}>
          <path d="M12 4L21 20H3L12 4Z" stroke={color} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M12 10V14" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="12" cy="17" r="1.2" fill={color} />
        </svg>
      );
  }
};

export const SmartBadge: React.FC<{
  text: string;
  tone?: SmartBadgeTone;
  icon?: SmartBadgeIcon;
  fontSize?: number;
  maxWidth?: number;
  opacity?: number;
  style?: React.CSSProperties;
}> = ({
  text,
  tone = 'neutral',
  icon,
  fontSize = 26,
  maxWidth,
  opacity = 1,
  style,
}) => {
  if (opacity <= 0.01) return null;
  const c = TONES[tone];
  const baseFontSize = Math.max(24, fontSize);
  const iconSpace = icon ? 27 : 0;
  let padX = 20;
  let effectiveFontSize = baseFontSize;

  if (maxWidth && maxWidth > 0) {
    const estWidth = measureTextWidth(text, effectiveFontSize, 800, 0.03) + iconSpace + padX * 2 + 4;
    if (estWidth > maxWidth) {
      padX = 12;
      const availableForText = Math.max(60, maxWidth - iconSpace - padX * 2 - 4);
      const rawTextW = Math.max(1, measureTextWidth(text, effectiveFontSize, 800, 0.03));
      effectiveFontSize = Math.max(24, Math.floor(effectiveFontSize * (availableForText / rawTextW)));
      const fittedTextW = measureTextWidth(text, effectiveFontSize, 800, 0.03);
      const fittedWidth = fittedTextW + iconSpace + padX * 2 + 4;
      if (fittedWidth > maxWidth) {
        // Keep the canonical minimum readable size; wrap long labels instead of
        // silently shrinking below the mobile-readable floor or overflowing.
        padX = 8;
      }
    }
  }

  return (
    <div
      data-qa-badge="true"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 9,
        padding: `8px ${padX}px`,
        maxWidth,
        boxSizing: 'border-box',
        borderRadius: 10,
        backgroundColor: c.bg,
        border: `2px solid ${c.border}`,
        color: c.text,
        fontFamily: TOKENS.fontSans,
        fontSize: effectiveFontSize,
        fontWeight: 800,
        letterSpacing: '0.03em',
        lineHeight: 1.15,
        whiteSpace: maxWidth ? 'normal' : 'nowrap',
        textAlign: 'center',
        boxShadow: '0 6px 18px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.1)',
        opacity,
        ...style,
      }}
    >
      {icon && <BadgeGlyph icon={icon} color={c.text} />}
      <span>{text}</span>
    </div>
  );
};

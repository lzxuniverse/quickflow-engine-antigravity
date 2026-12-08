import React from 'react';
import { TOKENS } from '../../brand/tokens';

export const DisplayHeadline: React.FC<{
  primary: string;
  secondary?: string;
  size?: number;
  secondarySize?: number;
  align?: 'center' | 'left' | 'right';
  style?: React.CSSProperties;
}> = ({
  primary,
  secondary,
  size = 56,
  secondarySize = 36,
  align = 'center',
  style,
}) => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start',
      textAlign: align,
      ...style,
    }}
  >
    <div
      style={{
        fontFamily: TOKENS.fontDisplay,
        fontSize: size,
        fontWeight: 900,
        lineHeight: 1.04,
        letterSpacing: '0.02em',
        textTransform: 'uppercase',
        backgroundImage: `linear-gradient(90deg, ${TOKENS.headlineStart} 0%, ${TOKENS.headlineMid} 50%, ${TOKENS.headlineEnd} 100%)`,
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}
    >
      {primary}
    </div>
    {secondary && (
      <div
        style={{
          fontFamily: TOKENS.fontDisplay,
          fontSize: secondarySize,
          fontWeight: 900,
          lineHeight: 1.08,
          letterSpacing: '0.02em',
          textTransform: 'uppercase',
          color: TOKENS.textPrimary,
          marginTop: 14,
        }}
      >
        {secondary}
      </div>
    )}
  </div>
);

export const ChapterEyebrow: React.FC<{
  label: string;
  color?: string;
}> = ({ label, color = TOKENS.request }) => (
  <div
    style={{
      fontFamily: TOKENS.fontDisplay,
      fontSize: 26,
      fontWeight: 900,
      letterSpacing: '0.14em',
      color,
      textTransform: 'uppercase',
      lineHeight: 1.1,
    }}
  >
    {label}
  </div>
);

export const KineticAnchor: React.FC<{
  text: string;
  tone?: 'gradient' | 'cyan' | 'emerald' | 'amber' | 'danger';
  fontSize?: number;
  opacity?: number;
  scale?: number;
  style?: React.CSSProperties;
}> = ({
  text,
  tone = 'cyan',
  fontSize = 38,
  opacity = 1,
  scale = 1,
  style,
}) => {
  if (opacity <= 0.01) return null;
  const colorMap: Record<string, string> = {
    cyan: TOKENS.textPrimary,
    emerald: '#34D399',
    amber: '#FBBF24',
    danger: '#F87171',
  };
  const isGrad = tone === 'gradient';
  return (
    <div
      style={{
        fontFamily: TOKENS.fontDisplay,
        fontSize,
        fontWeight: 900,
        letterSpacing: '0.03em',
        textTransform: 'uppercase',
        lineHeight: 1.08,
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        ...(isGrad
          ? {
              backgroundImage: `linear-gradient(90deg, ${TOKENS.headlineStart} 0%, ${TOKENS.headlineMid} 50%, ${TOKENS.headlineEnd} 100%)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }
          : { color: colorMap[tone] ?? TOKENS.textPrimary }),
        ...style,
      }}
    >
      {text}
    </div>
  );
};

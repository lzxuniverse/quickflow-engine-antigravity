import React from 'react';
import { THEME } from '../types';

interface CodeCardProps {
  badge: string;
  title: string;
  code: string;
  width?: number;
  opacity?: number;
  scale?: number;
  active?: boolean;
}

export const CodeCard: React.FC<CodeCardProps> = ({
  badge,
  title,
  code,
  width = 960,
  opacity = 1,
  scale = 1,
  active = false,
}) => {
  return (
    <div
      style={{
        width,
        backgroundColor: THEME.cardBg,
        borderRadius: 18,
        border: `2px solid ${active ? THEME.activeFlow : THEME.accentViolet}`,
        boxShadow: active
          ? `0 0 40px rgba(34, 211, 238, 0.4), inset 0 0 20px rgba(117, 99, 255, 0.2)`
          : `0 16px 40px rgba(0,0,0,0.6)`,
        overflow: 'hidden',
        opacity,
        transform: `scale(${scale})`,
        transition: 'all 0.3s ease-out',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Top Header Bar */}
      <div
        style={{
          backgroundColor: '#131A2B',
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: `1px solid ${THEME.borderNormal}`,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {/* Traffic light dots */}
          <div style={{ display: 'flex', gap: 8 }}>
            <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FF5F56' }} />
            <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#FFBD2E' }} />
            <span style={{ width: 12, height: 12, borderRadius: '50%', backgroundColor: '#27C93F' }} />
          </div>
          <span
            style={{
              fontSize: 16,
              fontWeight: 800,
              color: '#FFFFFF',
              letterSpacing: '0.02em',
              marginLeft: 12,
            }}
          >
            {title}
          </span>
        </div>

        {/* Right Badge & Copy Button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              backgroundColor: `${THEME.accentViolet}33`,
              color: THEME.textPrimary,
              border: `1px solid ${THEME.accentViolet}`,
              fontSize: 12,
              fontWeight: 800,
              padding: '4px 14px',
              borderRadius: 9999,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            {badge}
          </div>
          <div
            style={{
              backgroundColor: `${THEME.activeFlow}22`,
              color: THEME.activeFlow,
              border: `1px solid ${THEME.activeFlow}88`,
              fontSize: 12,
              fontWeight: 700,
              padding: '4px 12px',
              borderRadius: 6,
              letterSpacing: '0.05em',
            }}
          >
            📋 COPY PROMPT
          </div>
        </div>
      </div>

      {/* Code Body - NO LINE NUMBERS COLUMN (Rule 9) */}
      <div
        style={{
          padding: '32px 36px',
          fontFamily: '"JetBrains Mono", Consolas, "Courier New", monospace',
          fontSize: 20,
          lineHeight: 1.6,
          color: THEME.textPrimary,
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          letterSpacing: '0.02em',
        }}
      >
        {code}
      </div>
    </div>
  );
};

import React from 'react';
import { THEME } from '../types';

interface HeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  opacity?: number;
  scale?: number;
}

export const Header: React.FC<HeaderProps> = ({
  badge = 'MCP SERIES',
  title,
  subtitle,
  opacity = 1,
  scale = 1,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        width: '100%',
        opacity,
        transform: `scale(${scale})`,
        transition: 'all 0.2s ease-out',
        marginBottom: 36,
      }}
    >
      {badge && (
        <div
          style={{
            backgroundColor: THEME.activeFlow,
            color: '#182238',
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: '0.15em',
            padding: '6px 20px',
            borderRadius: 9999,
            marginBottom: 16,
            textTransform: 'uppercase',
            boxShadow: '0 0 20px rgba(34, 211, 238, 0.4)',
          }}
        >
          {badge}
        </div>
      )}

      <h1
        style={{
          fontSize: 52,
          fontWeight: 900,
          margin: 0,
          letterSpacing: '-0.02em',
          textTransform: 'uppercase',
          background: `linear-gradient(90deg, ${THEME.headlineGradStart} 0%, ${THEME.headlineGradEnd} 100%)`,
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          lineHeight: 1.15,
          maxWidth: 1600,
        }}
      >
        {title}
      </h1>

      {subtitle && (
        <p
          style={{
            fontSize: 22,
            fontWeight: 500,
            color: THEME.textPrimary,
            margin: '12px 0 0 0',
            letterSpacing: '0.04em',
            maxWidth: 1200,
          }}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
};

import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { THEME } from '../types';

interface IsometricIDEProps {
  size?: number;
  isActive?: boolean;
  statusText?: string;
  subText?: string;
}

export const IsometricIDE: React.FC<IsometricIDEProps> = ({
  size = 220,
  isActive = true,
  statusText = 'DEVELOPER IDE / CLIENT',
  subText = 'MCP CLIENT INSTANCE',
}) => {
  const frame = useCurrentFrame();

  const glowColor = isActive ? THEME.headlineGradEnd : '#5A6F90';
  const rimStroke = isActive ? '#38BDF8' : '#2A3A5E';
  const cursorOpacity = Math.floor(frame / 8) % 2 === 0 ? 1 : 0.2;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        filter: isActive ? `drop-shadow(0 0 25px ${glowColor}55)` : 'none',
        transition: 'all 0.4s ease',
      }}
    >
      <svg
        width={size}
        height={size * 1.05}
        viewBox="0 0 200 210"
        style={{ overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="ideBgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E2A42" />
            <stop offset="100%" stopColor="#0E1626" />
          </linearGradient>

          <filter id="ideNeon">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* --- 3D TILTED TERMINAL WINDOW --- */}
        {/* Back drop shadow panel */}
        <polygon
          points="25,50 175,30 185,150 35,170"
          fill="#0B101A"
          opacity="0.8"
        />

        {/* Main Terminal Screen Panel */}
        <polygon
          points="20,40 170,20 180,140 30,160"
          fill="url(#ideBgGrad)"
          stroke={rimStroke}
          strokeWidth="1.8"
        />

        {/* Header Bar */}
        <polygon
          points="20,40 170,20 172,38 22,58"
          fill="#162238"
          stroke={rimStroke}
          strokeWidth="1"
        />

        {/* Window controls (Red/Yellow/Green dots) */}
        <circle cx="32" cy="48" r="3" fill="#EF4444" />
        <circle cx="42" cy="46" r="3" fill="#F59E0B" />
        <circle cx="52" cy="44" r="3" fill="#10B981" />

        {/* Code Lines in Terminal (Perspective aligned) */}
        {/* Line 1: import */}
        <line x1="35" y1="70" x2="90" y2="63" stroke="#D946EF" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="96" y1="62" x2="140" y2="57" stroke="#C4F5FF" strokeWidth="2.5" strokeLinecap="round" />

        {/* Line 2: function call */}
        <line x1="38" y1="86" x2="115" y2="78" stroke="#22D3EE" strokeWidth="2.5" strokeLinecap="round" />

        {/* Line 3: SQL query param */}
        <line x1="50" y1="102" x2="145" y2="92" stroke="#F59E0B" strokeWidth="2.5" strokeLinecap="round" />

        {/* Line 4: response awaiting */}
        <line x1="50" y1="118" x2="110" y2="111" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />

        {/* Blinking Prompt Cursor */}
        <rect
          x="115"
          y="106"
          width="4"
          height="10"
          fill="#22D3EE"
          opacity={cursorOpacity}
          transform="skewY(-7.5)"
          filter="url(#ideNeon)"
        />

        {/* Base Stand for 3D Monitor Look */}
        <polygon
          points="85,160 125,155 130,175 80,180"
          fill="#101826"
          stroke={rimStroke}
          strokeWidth="1"
        />
        <polygon
          points="60,180 150,170 160,188 70,198"
          fill="#141E30"
          stroke={rimStroke}
          strokeWidth="1"
        />
      </svg>

      {/* Label and Status */}
      <div
        style={{
          marginTop: 8,
          textAlign: 'center',
          backgroundColor: '#182238',
          border: `1.5px solid ${rimStroke}`,
          borderRadius: 8,
          padding: '6px 16px',
          boxShadow: `0 4px 15px rgba(0,0,0,0.4)`,
        }}
      >
        <div
          style={{
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: '0.08em',
            color: isActive ? THEME.textPrimary : THEME.textMuted,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
          }}
        >
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: '50%',
              backgroundColor: '#38BDF8',
              display: 'inline-block',
              boxShadow: `0 0 8px #38BDF8`,
            }}
          />
          {statusText}
        </div>
        <div
          style={{
            fontSize: 11,
            color: THEME.textMuted,
            fontFamily: 'monospace',
            marginTop: 2,
            letterSpacing: '0.05em',
          }}
        >
          {subText}
        </div>
      </div>
    </div>
  );
};

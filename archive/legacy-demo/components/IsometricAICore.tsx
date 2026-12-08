import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { THEME } from '../types';

interface IsometricAICoreProps {
  size?: number;
  isActive?: boolean;
  statusText?: string;
  subText?: string;
}

export const IsometricAICore: React.FC<IsometricAICoreProps> = ({
  size = 220,
  isActive = true,
  statusText = 'AI AGENT / CLIENT',
  subText = 'NL INTENT → SCHEMA REQ',
}) => {
  const frame = useCurrentFrame();

  const glowColor = isActive ? THEME.headlineGradStart : '#5A6F90';
  const pulseScale = interpolate(Math.sin(frame * 0.08), [-1, 1], [0.94, 1.06]);
  const rotationDeg = (frame * 1.5) % 360;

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
          <linearGradient id="cubeTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4A3485" />
            <stop offset="100%" stopColor="#2A1E4F" />
          </linearGradient>
          <linearGradient id="cubeLeftGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#251745" />
            <stop offset="100%" stopColor="#120A24" />
          </linearGradient>
          <linearGradient id="cubeRightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#35225E" />
            <stop offset="100%" stopColor="#1A0E33" />
          </linearGradient>

          <radialGradient id="nucleusGrad">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="50%" stopColor="#D946EF" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>

          <filter id="aiNeon">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Gyro Orbit Rings (rotating) */}
        <g transform={`rotate(${rotationDeg} 100 95)`}>
          <ellipse
            cx="100"
            cy="95"
            rx="82"
            ry="30"
            fill="none"
            stroke="#D946EF"
            strokeWidth="1.5"
            strokeDasharray="15 20"
            opacity="0.8"
            filter="url(#aiNeon)"
          />
          <circle cx="182" cy="95" r="4" fill="#22D3EE" />
        </g>
        <g transform={`rotate(${-rotationDeg * 1.2 + 45} 100 95)`}>
          <ellipse
            cx="100"
            cy="95"
            rx="85"
            ry="32"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="1.5"
            strokeDasharray="20 15"
            opacity="0.7"
            filter="url(#aiNeon)"
          />
          <circle cx="15" cy="95" r="4" fill="#D946EF" />
        </g>

        {/* Isometric Quantum Core Cube */}
        {/* Top Face */}
        <polygon
          points="100,50 145,75 100,100 55,75"
          fill="url(#cubeTopGrad)"
          stroke="#D946EF"
          strokeWidth="1.5"
        />
        {/* Left Face */}
        <polygon
          points="55,75 100,100 100,150 55,125"
          fill="url(#cubeLeftGrad)"
          stroke="#9333EA"
          strokeWidth="1.5"
        />
        {/* Right Face */}
        <polygon
          points="100,100 145,75 145,125 100,150"
          fill="url(#cubeRightGrad)"
          stroke="#9333EA"
          strokeWidth="1.5"
        />

        {/* Inner Glowing Nucleus */}
        <circle
          cx="100"
          cy="95"
          r={26 * pulseScale}
          fill="url(#nucleusGrad)"
          opacity="0.9"
          filter="url(#aiNeon)"
        />

        {/* Central Neural Node / Chip */}
        <polygon
          points="100,82 112,95 100,108 88,95"
          fill="#C4F5FF"
          stroke="#FFFFFF"
          strokeWidth="1.5"
          filter="url(#aiNeon)"
        />

        {/* Circuit traces on cube faces */}
        <line x1="100" y1="50" x2="100" y2="70" stroke="#22D3EE" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="75" y1="87" x2="75" y2="135" stroke="#D946EF" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="125" y1="87" x2="125" y2="135" stroke="#22D3EE" strokeWidth="1" strokeDasharray="3 3" />
      </svg>

      {/* Label and Status */}
      <div
        style={{
          marginTop: 8,
          textAlign: 'center',
          backgroundColor: '#182238',
          border: `1.5px solid ${isActive ? '#9333EA' : '#2A3A5E'}`,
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
            color: isActive ? '#E879F9' : THEME.textMuted,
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
              backgroundColor: '#D946EF',
              display: 'inline-block',
              boxShadow: `0 0 8px #D946EF`,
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

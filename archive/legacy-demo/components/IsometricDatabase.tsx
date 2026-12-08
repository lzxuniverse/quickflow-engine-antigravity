import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { THEME } from '../types';

interface IsometricDatabaseProps {
  size?: number;
  isActive?: boolean;
  isError?: boolean;
  statusText?: string;
  subText?: string;
}

export const IsometricDatabase: React.FC<IsometricDatabaseProps> = ({
  size = 220,
  isActive = true,
  isError = false,
  statusText = 'POSTGRES LIVE',
  subText = 'PORT: 5432 • READ-ONLY POOL',
}) => {
  const frame = useCurrentFrame();

  const glowColor = isError ? THEME.danger : isActive ? THEME.activeFlow : '#5A6F90';
  const ringColor = isError ? '#FF5555' : isActive ? '#22D3EE' : '#3A4C70';
  const diskFill = isError ? '#3B1824' : isActive ? '#1A2A44' : '#182030';
  const rimStroke = isError ? '#EF4444' : isActive ? '#38BDF8' : '#2A3A5E';

  // Laser scanner oscillating up and down
  const scanY = interpolate(Math.sin(frame * 0.08), [-1, 1], [40, 150]);
  const diskPulse = interpolate(Math.sin(frame * 0.1), [-1, 1], [0.85, 1]);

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
          <linearGradient id="dbBodyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="50%" stopColor={diskFill} />
            <stop offset="100%" stopColor="#0A0F1D" />
          </linearGradient>

          <linearGradient id="dbCapGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#2A3D63" />
            <stop offset="100%" stopColor="#131E33" />
          </linearGradient>

          <filter id="dbNeon">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* --- TIER 3 (BOTTOM CYLINDER) --- */}
        {/* Body */}
        <path
          d="M 30,135 L 30,165 A 70,22 0 0,0 170,165 L 170,135 Z"
          fill="url(#dbBodyGrad)"
          stroke={rimStroke}
          strokeWidth="1.5"
        />
        {/* Bottom Cap */}
        <ellipse
          cx="100"
          cy="165"
          rx="70"
          ry="22"
          fill="#0D1524"
          stroke={rimStroke}
          strokeWidth="1"
        />
        {/* Tier 3 glowing data ring */}
        <ellipse
          cx="100"
          cy="145"
          rx="68"
          ry="20"
          fill="none"
          stroke={ringColor}
          strokeWidth="2.5"
          opacity={diskPulse}
          filter="url(#dbNeon)"
        />

        {/* --- TIER 2 (MIDDLE CYLINDER) --- */}
        {/* Body */}
        <path
          d="M 30,85 L 30,120 A 70,22 0 0,0 170,120 L 170,85 Z"
          fill="url(#dbBodyGrad)"
          stroke={rimStroke}
          strokeWidth="1.5"
        />
        {/* Tier 2 glowing data ring */}
        <ellipse
          cx="100"
          cy="95"
          rx="68"
          ry="20"
          fill="none"
          stroke={ringColor}
          strokeWidth="2.5"
          opacity={diskPulse * 0.9}
          filter="url(#dbNeon)"
        />

        {/* --- TIER 1 (TOP CYLINDER) --- */}
        {/* Body */}
        <path
          d="M 30,35 L 30,70 A 70,22 0 0,0 170,70 L 170,35 Z"
          fill="url(#dbBodyGrad)"
          stroke={rimStroke}
          strokeWidth="1.5"
        />
        {/* Tier 1 glowing ring */}
        <ellipse
          cx="100"
          cy="48"
          rx="68"
          ry="20"
          fill="none"
          stroke={ringColor}
          strokeWidth="2.5"
          opacity={diskPulse}
          filter="url(#dbNeon)"
        />

        {/* Top Lid Surface */}
        <ellipse
          cx="100"
          cy="35"
          rx="70"
          ry="22"
          fill="url(#dbCapGrad)"
          stroke={rimStroke}
          strokeWidth="2"
        />
        {/* Top Lid Concentric Glow */}
        <ellipse
          cx="100"
          cy="35"
          rx="45"
          ry="14"
          fill="none"
          stroke={ringColor}
          strokeWidth="1.5"
          filter="url(#dbNeon)"
        />
        <circle cx="100" cy="35" r="5" fill={ringColor} />

        {/* Vertical Data Bus Lines on Cylinder Surface */}
        <line x1="50" y1="35" x2="50" y2="165" stroke={ringColor} strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
        <line x1="150" y1="35" x2="150" y2="165" stroke={ringColor} strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />

        {/* Laser Scanner Line (moving up and down) */}
        {isActive && (
          <g>
            <ellipse
              cx="100"
              cy={scanY}
              rx="69"
              ry="21"
              fill="none"
              stroke={isError ? '#EF4444' : '#10B981'}
              strokeWidth="2.5"
              filter="url(#dbNeon)"
            />
            <circle
              cx={32}
              cy={scanY}
              r="3.5"
              fill={isError ? '#EF4444' : '#10B981'}
            />
            <circle
              cx={168}
              cy={scanY}
              r="3.5"
              fill={isError ? '#EF4444' : '#10B981'}
            />
          </g>
        )}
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
            color: isError ? THEME.danger : THEME.textPrimary,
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
              backgroundColor: isError ? THEME.danger : THEME.success,
              display: 'inline-block',
              boxShadow: `0 0 8px ${isError ? THEME.danger : THEME.success}`,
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

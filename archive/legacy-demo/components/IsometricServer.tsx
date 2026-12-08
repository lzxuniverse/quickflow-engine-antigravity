import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { THEME } from '../types';

interface IsometricServerProps {
  size?: number;
  isActive?: boolean;
  statusText?: string;
  subText?: string;
}

export const IsometricServer: React.FC<IsometricServerProps> = ({
  size = 220,
  isActive = true,
  statusText = 'MCP SERVER GATEWAY',
  subText = 'JSON-RPC 2.0 • SCHEMA BOUND',
}) => {
  const frame = useCurrentFrame();

  const glowColor = isActive ? THEME.activeFlow : '#5A6F90';
  const rimStroke = isActive ? '#22D3EE' : '#2A3A5E';

  // Blinking LEDs
  const led1 = Math.floor(frame / 6) % 2 === 0;
  const led2 = Math.floor(frame / 9) % 2 === 0;
  const led3 = Math.floor(frame / 4) % 2 === 0;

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
          <linearGradient id="serverTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1E2D4A" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="serverFrontGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#152136" />
            <stop offset="100%" stopColor="#0B111D" />
          </linearGradient>
          <linearGradient id="serverSideGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#253556" />
            <stop offset="100%" stopColor="#131B2C" />
          </linearGradient>

          <filter id="srvNeon">
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* --- 3D ISOMETRIC CHASSIS --- */}
        {/* Top Surface */}
        <polygon
          points="100,30 165,65 100,100 35,65"
          fill="url(#serverTopGrad)"
          stroke={rimStroke}
          strokeWidth="1.5"
        />

        {/* Left/Front Face (Main Drive Bay) */}
        <polygon
          points="35,65 100,100 100,165 35,130"
          fill="url(#serverFrontGrad)"
          stroke={rimStroke}
          strokeWidth="1.5"
        />

        {/* Right/Side Face (I/O & Ports) */}
        <polygon
          points="100,100 165,65 165,130 100,165"
          fill="url(#serverSideGrad)"
          stroke={rimStroke}
          strokeWidth="1.5"
        />

        {/* Top Panel Cooling Grille / Hex Mesh */}
        <line x1="80" y1="55" x2="120" y2="75" stroke="#2A3A5E" strokeWidth="1" />
        <line x1="70" y1="60" x2="110" y2="80" stroke="#2A3A5E" strokeWidth="1" />
        <line x1="90" y1="50" x2="130" y2="70" stroke="#2A3A5E" strokeWidth="1" />

        {/* Front Panel Drive Bays (Tiered modular slots) */}
        {/* Drive Bay 1 */}
        <polygon
          points="42,75 92,102 92,112 42,85"
          fill="#1E2A42"
          stroke="#38BDF8"
          strokeWidth="1"
        />
        <circle cx="48" cy="80" r="2" fill={led1 ? '#22D3EE' : '#1E3A5F'} filter="url(#srvNeon)" />
        <circle cx="56" cy="84" r="2" fill={led2 ? '#10B981' : '#1E3A5F'} />

        {/* Drive Bay 2 */}
        <polygon
          points="42,90 92,117 92,127 42,100"
          fill="#1E2A42"
          stroke="#38BDF8"
          strokeWidth="1"
        />
        <circle cx="48" cy="95" r="2" fill={led3 ? '#22D3EE' : '#1E3A5F'} filter="url(#srvNeon)" />
        <circle cx="56" cy="99" r="2" fill={led1 ? '#F59E0B' : '#1E3A5F'} />

        {/* Drive Bay 3 */}
        <polygon
          points="42,105 92,132 92,142 42,115"
          fill="#1E2A42"
          stroke="#38BDF8"
          strokeWidth="1"
        />
        <circle cx="48" cy="110" r="2" fill={led2 ? '#10B981' : '#1E3A5F'} filter="url(#srvNeon)" />
        <circle cx="56" cy="114" r="2" fill={led3 ? '#22D3EE' : '#1E3A5F'} />

        {/* Side Panel Fiber Optic Bus / Ports */}
        <line x1="110" y1="115" x2="155" y2="90" stroke="#7563FF" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1="110" y1="130" x2="155" y2="105" stroke="#22D3EE" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="120" cy="120" r="3" fill="#D946EF" filter="url(#srvNeon)" />
        <circle cx="140" cy="110" r="3" fill="#22D3EE" filter="url(#srvNeon)" />

        {/* Glowing Chassis Corner Highlight */}
        <line x1="100" y1="100" x2="100" y2="165" stroke="#38BDF8" strokeWidth="2" filter="url(#srvNeon)" />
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
              backgroundColor: THEME.activeFlow,
              display: 'inline-block',
              boxShadow: `0 0 8px ${THEME.activeFlow}`,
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

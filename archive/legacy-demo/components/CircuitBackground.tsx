import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { THEME } from '../types';

export const CircuitBackground: React.FC<{
  spotlightTarget?: 'left' | 'center' | 'right' | 'all' | 'none';
}> = ({ spotlightTarget = 'none' }) => {
  const frame = useCurrentFrame();

  // Pulse animation for electric current along lines
  const pulseOffset = (frame * 6) % 600;
  const pulseOffsetReverse = 600 - ((frame * 5) % 600);
  const breathOpacity = interpolate(
    Math.sin(frame * 0.05),
    [-1, 1],
    [0.15, 0.35]
  );

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        backgroundColor: THEME.canvas,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {/* Background ambient radial gradients */}
      <div
        style={{
          position: 'absolute',
          top: -200,
          left: -200,
          width: 800,
          height: 800,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(117, 99, 255, 0.12) 0%, transparent 70%)`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: -200,
          right: -200,
          width: 900,
          height: 900,
          borderRadius: '50%',
          background: `radial-gradient(circle, rgba(34, 211, 238, 0.10) 0%, transparent 70%)`,
        }}
      />

      {/* Dynamic spotlight focus */}
      {spotlightTarget === 'left' && (
        <div
          style={{
            position: 'absolute',
            top: 250,
            left: 200,
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(34, 211, 238, 0.22) 0%, transparent 70%)',
            transition: 'all 0.5s ease',
          }}
        />
      )}
      {spotlightTarget === 'center' && (
        <div
          style={{
            position: 'absolute',
            top: 250,
            left: 710,
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(217, 70, 239, 0.22) 0%, transparent 70%)',
            transition: 'all 0.5s ease',
          }}
        />
      )}
      {spotlightTarget === 'right' && (
        <div
          style={{
            position: 'absolute',
            top: 250,
            right: 200,
            width: 500,
            height: 500,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(16, 185, 129, 0.22) 0%, transparent 70%)',
            transition: 'all 0.5s ease',
          }}
        />
      )}

      {/* Cyber Grid Pattern */}
      <svg
        width="100%"
        height="100%"
        style={{
          position: 'absolute',
          opacity: breathOpacity,
        }}
      >
        <defs>
          <pattern
            id="cyber-grid"
            width="60"
            height="60"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 60 0 L 0 0 0 60"
              fill="none"
              stroke="#2A3A5E"
              strokeWidth="0.8"
              strokeOpacity="0.6"
            />
            <circle cx="0" cy="0" r="1.5" fill="#22D3EE" fillOpacity="0.4" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cyber-grid)" />
      </svg>

      {/* Motherboard Circuit Wires running around screen and diagram edges */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        <defs>
          <linearGradient id="circuitGradCyan" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#7563FF" stopOpacity="0.8" />
          </linearGradient>
          <linearGradient id="circuitGradMagenta" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#D946EF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.8" />
          </linearGradient>
          <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Top circuit lines */}
        <path
          d="M 100,60 L 400,60 L 460,110 L 900,110 L 940,70 L 1400,70 L 1460,120 L 1820,120"
          fill="none"
          stroke="#2A3A5E"
          strokeWidth="2"
        />
        <path
          d="M 100,60 L 400,60 L 460,110 L 900,110 L 940,70 L 1400,70 L 1460,120 L 1820,120"
          fill="none"
          stroke="url(#circuitGradCyan)"
          strokeWidth="2.5"
          strokeDasharray="40 160"
          strokeDashoffset={pulseOffset}
          filter="url(#glowFilter)"
        />

        {/* Bottom circuit lines */}
        <path
          d="M 1820,1020 L 1500,1020 L 1440,970 L 1000,970 L 960,1010 L 500,1010 L 440,960 L 100,960"
          fill="none"
          stroke="#2A3A5E"
          strokeWidth="2"
        />
        <path
          d="M 1820,1020 L 1500,1020 L 1440,970 L 1000,970 L 960,1010 L 500,1010 L 440,960 L 100,960"
          fill="none"
          stroke="url(#circuitGradMagenta)"
          strokeWidth="2.5"
          strokeDasharray="50 150"
          strokeDashoffset={pulseOffsetReverse}
          filter="url(#glowFilter)"
        />

        {/* Left vertical circuit bus */}
        <path
          d="M 60,100 L 60,450 L 110,500 L 110,800 L 60,850 L 60,980"
          fill="none"
          stroke="#2A3A5E"
          strokeWidth="2"
        />
        <path
          d="M 60,100 L 60,450 L 110,500 L 110,800 L 60,850 L 60,980"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="2"
          strokeDasharray="30 170"
          strokeDashoffset={pulseOffset}
          filter="url(#glowFilter)"
        />

        {/* Right vertical circuit bus */}
        <path
          d="M 1860,100 L 1860,400 L 1810,450 L 1810,750 L 1860,800 L 1860,980"
          fill="none"
          stroke="#2A3A5E"
          strokeWidth="2"
        />
        <path
          d="M 1860,100 L 1860,400 L 1810,450 L 1810,750 L 1860,800 L 1860,980"
          fill="none"
          stroke="#D946EF"
          strokeWidth="2"
          strokeDasharray="35 165"
          strokeDashoffset={pulseOffsetReverse}
          filter="url(#glowFilter)"
        />

        {/* Circuit solder pads / junction dots */}
        <circle cx="100" cy="60" r="4" fill="#22D3EE" />
        <circle cx="460" cy="110" r="4" fill="#7563FF" />
        <circle cx="940" cy="70" r="4" fill="#22D3EE" />
        <circle cx="1460" cy="120" r="4" fill="#D946EF" />
        <circle cx="1820" cy="120" r="4" fill="#22D3EE" />

        <circle cx="100" cy="960" r="4" fill="#7563FF" />
        <circle cx="500" cy="1010" r="4" fill="#22D3EE" />
        <circle cx="1000" cy="970" r="4" fill="#D946EF" />
        <circle cx="1440" cy="970" r="4" fill="#22D3EE" />
        <circle cx="1820" cy="1020" r="4" fill="#10B981" />

        <circle cx="110" cy="500" r="4" fill="#22D3EE" />
        <circle cx="110" cy="800" r="4" fill="#7563FF" />
        <circle cx="1810" cy="450" r="4" fill="#D946EF" />
        <circle cx="1810" cy="750" r="4" fill="#22D3EE" />
      </svg>
    </div>
  );
};

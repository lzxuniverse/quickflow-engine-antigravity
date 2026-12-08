import React from 'react';
import { THEME } from '../types';

interface ConnectorProps {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  label?: string;
  progress?: number; // 0 to 1
  pulseOffset?: number; // animated offset
  color?: string;
  dashed?: boolean;
}

export const Connector: React.FC<ConnectorProps> = ({
  startX,
  startY,
  endX,
  endY,
  label,
  progress = 1,
  pulseOffset = 0,
  color = THEME.activeFlow,
  dashed = false,
}) => {
  // Calculate mid point
  const currentEndX = startX + (endX - startX) * progress;
  const currentEndY = startY + (endY - startY) * progress;
  const midX = (startX + endX) / 2;
  const midY = (startY + endY) / 2;

  // Particle position based on pulseOffset (0..1)
  const particleX = startX + (endX - startX) * pulseOffset;
  const particleY = startY + (endY - startY) * pulseOffset;

  return (
    <svg
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 5,
      }}
    >
      <defs>
        <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Background shadow line */}
      <line
        x1={startX}
        y1={startY}
        x2={currentEndX}
        y2={currentEndY}
        stroke="#000"
        strokeWidth="6"
        strokeOpacity="0.4"
      />

      {/* Main Connection line */}
      <line
        x1={startX}
        y1={startY}
        x2={currentEndX}
        y2={currentEndY}
        stroke={color}
        strokeWidth="3"
        strokeDasharray={dashed ? '8 6' : undefined}
        filter="url(#glow)"
      />

      {/* Glowing Energy Particle traveling along line */}
      {progress > 0.8 && (
        <circle
          cx={particleX}
          cy={particleY}
          r="6"
          fill="#FFFFFF"
          filter="url(#glow)"
        />
      )}

      {/* Label Badge */}
      {label && progress > 0.5 && (
        <g transform={`translate(${midX}, ${midY})`}>
          <rect
            x={-60}
            y={-14}
            width={120}
            height={28}
            rx={14}
            fill="#182238"
            stroke={color}
            strokeWidth="1.5"
          />
          <text
            x={0}
            y={4}
            fill={THEME.textPrimary}
            fontSize={12}
            fontWeight="bold"
            textAnchor="middle"
            fontFamily="sans-serif"
          >
            {label}
          </text>
        </g>
      )}
    </svg>
  );
};

import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { THEME } from '../types';

interface LiveDrawnArrowProps {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  controlYOffset?: number;
  startFrame?: number;
  drawDuration?: number;
  color?: string;
  glowColor?: string;
  label?: string;
  labelSub?: string;
  isDanger?: boolean;
}

export const LiveDrawnArrow: React.FC<LiveDrawnArrowProps> = ({
  startX,
  startY,
  endX,
  endY,
  controlYOffset = 0,
  startFrame = 0,
  drawDuration = 35,
  color = '#22D3EE',
  glowColor = '#22D3EE',
  label,
  labelSub,
  isDanger = false,
}) => {
  const frame = useCurrentFrame();

  // Draw progress from 0 to 1
  const progress = interpolate(
    frame,
    [startFrame, startFrame + drawDuration],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  if (progress <= 0) {
    return null; // Not started yet
  }

  // Calculate curve control points
  const midX = (startX + endX) / 2;
  const midY = (startY + endY) / 2 + controlYOffset;
  const pathD = `M ${startX} ${startY} Q ${midX} ${midY} ${endX} ${endY}`;

  // Approximate curve length
  const dx = endX - startX;
  const dy = endY - startY;
  const straightLength = Math.sqrt(dx * dx + dy * dy);
  const approxLength = straightLength * (1 + Math.abs(controlYOffset) / 500);

  // Stroke dashoffset for drawing effect
  const strokeOffset = approxLength * (1 - progress);

  // Current position of drawing tip (quadratic bezier point at t = progress)
  const t = progress;
  const currentX = (1 - t) * (1 - t) * startX + 2 * (1 - t) * t * midX + t * t * endX;
  const currentY = (1 - t) * (1 - t) * startY + 2 * (1 - t) * t * midY + t * t * endY;

  // Continuous flowing electrical pulse once drawn
  const isFullyDrawn = progress >= 0.99;
  const flowOffset = (frame * 5) % 60;

  const actualColor = isDanger ? THEME.danger : color;
  const actualGlow = isDanger ? THEME.danger : glowColor;

  return (
    <svg
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1920,
        height: 1080,
        pointerEvents: 'none',
        overflow: 'visible',
        zIndex: 5,
      }}
    >
      <defs>
        <filter id={`arrowGlow-${startX}-${startY}`} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3.5" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
        <marker
          id={`arrowHead-${startX}-${startY}`}
          markerWidth="10"
          markerHeight="7"
          refX="9"
          refY="3.5"
          orient="auto"
        >
          <polygon
            points="0 0, 10 3.5, 0 7"
            fill={actualColor}
          />
        </marker>
      </defs>

      {/* Background guide rail (faint) */}
      <path
        d={pathD}
        fill="none"
        stroke="#2A3A5E"
        strokeWidth="2"
        strokeDasharray="4 6"
        opacity="0.4"
      />

      {/* Main animated drawn line */}
      <path
        d={pathD}
        fill="none"
        stroke={actualColor}
        strokeWidth="3.5"
        strokeDasharray={approxLength}
        strokeDashoffset={strokeOffset}
        markerEnd={isFullyDrawn ? `url(#arrowHead-${startX}-${startY})` : undefined}
        filter={`url(#arrowGlow-${startX}-${startY})`}
      />

      {/* Continuous electrical energy pulses along the drawn wire */}
      {isFullyDrawn && (
        <path
          d={pathD}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          strokeDasharray="18 42"
          strokeDashoffset={-flowOffset}
          opacity="0.8"
        />
      )}

      {/* Glowing pen-tip / energy spark at the leading edge while drawing */}
      {!isFullyDrawn && (
        <g>
          <circle
            cx={currentX}
            cy={currentY}
            r="7"
            fill="#FFFFFF"
            filter={`url(#arrowGlow-${startX}-${startY})`}
          />
          <circle
            cx={currentX}
            cy={currentY}
            r="12"
            fill="none"
            stroke={actualGlow}
            strokeWidth="2"
            opacity="0.9"
          />
        </g>
      )}

      {/* Label Badge at midpoint when at least 50% drawn */}
      {label && progress > 0.5 && (
        <g
          transform={`translate(${midX}, ${midY - 24})`}
          style={{
            opacity: interpolate(progress, [0.5, 0.8], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <rect
            x="-110"
            y="-22"
            width="220"
            height={labelSub ? 44 : 32}
            rx="8"
            fill="#151E30"
            stroke={actualColor}
            strokeWidth="1.5"
            filter={`url(#arrowGlow-${startX}-${startY})`}
          />
          <text
            x="0"
            y={labelSub ? -3 : 0}
            textAnchor="middle"
            dominantBaseline="middle"
            fill={actualColor}
            fontSize="13"
            fontWeight="700"
            fontFamily="monospace"
            letterSpacing="0.05em"
          >
            {label}
          </text>
          {labelSub && (
            <text
              x="0"
              y="13"
              textAnchor="middle"
              dominantBaseline="middle"
              fill={THEME.textMuted}
              fontSize="10"
              fontFamily="monospace"
            >
              {labelSub}
            </text>
          )}
        </g>
      )}
    </svg>
  );
};

import React from 'react';
import { TOKENS } from '../../brand/tokens';

export type IconKind =
  | 'ai'
  | 'folder'
  | 'calendar'
  | 'draft'
  | 'message'
  | 'server'
  | 'service'
  | 'cloud'
  | 'laptop'
  | 'doc'
  | 'menu'
  | 'shield'
  | 'keycard'
  | 'checklist'
  | 'prompt'
  | 'wrench'
  | 'eye';

export const VectorIcon: React.FC<{
  kind: IconKind;
  size?: number;
  color?: string;
}> = ({ kind, size = 44, color = TOKENS.textPrimary }) => {
  switch (kind) {
    case 'ai':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect x="10" y="10" width="28" height="28" rx="7" stroke={color} strokeWidth="2.8" fill="#142038" />
          <path d="M24 15L26.5 21.5L33 24L26.5 26.5L24 33L21.5 26.5L15 24L21.5 21.5L24 15Z" fill={color} />
          <path d="M18 4V10M30 4V10M18 38V44M30 38V44M4 18H10M4 30H10M38 18H44M38 30H44" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );
    case 'folder':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <path d="M6 13C6 10.8 7.8 9 10 9H19L23 14H38C40.2 14 42 15.8 42 18V35C42 37.2 40.2 39 38 39H10C7.8 39 6 37.2 6 35V13Z" stroke={color} strokeWidth="2.8" fill="#142038" />
          <line x1="14" y1="24" x2="34" y2="24" stroke={color} strokeWidth="2.4" strokeLinecap="round" opacity="0.8" />
          <line x1="14" y1="30" x2="26" y2="30" stroke={color} strokeWidth="2.4" strokeLinecap="round" opacity="0.6" />
        </svg>
      );
    case 'calendar':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect x="7" y="10" width="34" height="31" rx="5" stroke={color} strokeWidth="2.8" fill="#142038" />
          <line x1="7" y1="19" x2="41" y2="19" stroke={color} strokeWidth="2.5" />
          <line x1="16" y1="6" x2="16" y2="13" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="32" y1="6" x2="32" y2="13" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
          <rect x="14" y="24" width="6" height="5" rx="1" fill={color} />
          <rect x="24" y="24" width="10" height="5" rx="1" fill={color} opacity="0.55" />
          <rect x="14" y="32" width="10" height="4" rx="1" fill={color} opacity="0.55" />
        </svg>
      );
    case 'draft':
    case 'message':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <path d="M8 12C8 9.8 9.8 8 12 8H36C38.2 8 40 9.8 40 12V30C40 32.2 38.2 34 36 34H20L11 41V34H12C9.8 34 8 32.2 8 30V12Z" stroke={color} strokeWidth="2.8" fill="#142038" />
          <line x1="15" y1="18" x2="33" y2="18" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="15" y1="25" x2="27" y2="25" stroke={color} strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'server':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="13" rx="3.5" stroke={color} strokeWidth="2.6" fill="#142038" />
          <rect x="8" y="27" width="32" height="13" rx="3.5" stroke={color} strokeWidth="2.6" fill="#142038" />
          <circle cx="15" cy="14.5" r="2.4" fill={color} />
          <circle cx="15" cy="33.5" r="2.4" fill={TOKENS.success} />
          <line x1="23" y1="14.5" x2="34" y2="14.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="23" y1="33.5" x2="34" y2="33.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
    case 'service':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <ellipse cx="24" cy="13" rx="14" ry="5" stroke={color} strokeWidth="2.6" fill="#142038" />
          <path d="M10 13V35C10 37.8 16.3 40 24 40C31.7 40 38 37.8 38 35V13" stroke={color} strokeWidth="2.6" />
          <path d="M10 24C10 26.8 16.3 29 24 29C31.7 29 38 26.8 38 24" stroke={color} strokeWidth="2.2" opacity="0.7" />
        </svg>
      );
    case 'cloud':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <path d="M15 36H34C38.4 36 42 32.6 42 28.4C42 24.5 39 21.3 35.1 20.9C33.8 14.7 28.4 10 22 10C14.8 10 9 15.8 9 23C9 23.4 9 23.8 9.1 24.2C6.7 25.4 5 27.9 5 30.8C5 33.7 7.4 36 10.3 36H15Z" stroke={color} strokeWidth="2.8" fill="#142038" />
        </svg>
      );
    case 'laptop':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect x="9" y="10" width="30" height="21" rx="3" stroke={color} strokeWidth="2.6" fill="#142038" />
          <path d="M4 35H44L41 39H7L4 35Z" stroke={color} strokeWidth="2.4" fill="#1C2A45" />
        </svg>
      );
    case 'doc':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <path d="M12 7H29L37 15V41H12V7Z" stroke={color} strokeWidth="2.6" fill="#142038" />
          <path d="M29 7V15H37" stroke={color} strokeWidth="2.4" />
          <line x1="17" y1="23" x2="31" y2="23" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="17" y1="30" x2="28" y2="30" stroke={color} strokeWidth="2.4" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'menu':
    case 'checklist':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect x="8" y="8" width="32" height="32" rx="5" stroke={color} strokeWidth="2.6" fill="#142038" />
          <circle cx="16" cy="17" r="2.2" fill={color} />
          <line x1="22" y1="17" x2="33" y2="17" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="16" cy="24" r="2.2" fill={color} />
          <line x1="22" y1="24" x2="33" y2="24" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="16" cy="31" r="2.2" fill={color} />
          <line x1="22" y1="31" x2="30" y2="31" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'shield':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <path d="M24 6L39 12V24C39 33.5 32.5 39.8 24 43C15.5 39.8 9 33.5 9 24V12L24 6Z" stroke={color} strokeWidth="2.8" fill="#1E2538" />
          <path d="M18 24L22.5 28.5L31 19" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'keycard':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect x="6" y="12" width="36" height="24" rx="4" stroke={color} strokeWidth="2.6" fill="#142038" />
          <rect x="11" y="18" width="8" height="6" rx="1.5" fill={color} />
          <line x1="24" y1="21" x2="36" y2="21" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
          <line x1="11" y1="30" x2="31" y2="30" stroke={color} strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
        </svg>
      );
    case 'wrench':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <path d="M29 9C24.5 9 21 12.5 21 17C21 18.2 21.3 19.3 21.8 20.3L10 32.1C8.8 33.3 8.8 35.3 10 36.5L11.5 38C12.7 39.2 14.7 39.2 15.9 38L27.7 26.2C28.7 26.7 29.8 27 31 27C35.5 27 39 23.5 39 19C39 17.5 38.6 16.1 37.9 14.9L32.8 20L28 15.2L33.1 10.1C31.9 9.4 30.5 9 29 9Z" stroke={color} strokeWidth="2.6" fill="#142038" strokeLinejoin="round" />
        </svg>
      );
    case 'eye':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <path d="M6 24C10.5 15.5 16.8 11.5 24 11.5C31.2 11.5 37.5 15.5 42 24C37.5 32.5 31.2 36.5 24 36.5C16.8 36.5 10.5 32.5 6 24Z" stroke={color} strokeWidth="2.8" fill="#142038" />
          <circle cx="24" cy="24" r="6" stroke={color} strokeWidth="2.8" />
          <circle cx="24" cy="24" r="2.2" fill={color} />
        </svg>
      );
    case 'prompt':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect x="7" y="9" width="34" height="30" rx="5" stroke={color} strokeWidth="2.6" fill="#142038" />
          <path d="M15 20L21 24.5L15 29" stroke={color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="24" y1="29" x2="34" y2="29" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      );
  }
};

export type BadgeTone = 'cyan' | 'violet' | 'success' | 'pending' | 'danger' | 'neutral';

const TONE_MAP: Record<BadgeTone, { bg: string; border: string; text: string }> = {
  cyan: { bg: 'rgba(34, 211, 238, 0.14)', border: TOKENS.request, text: TOKENS.textPrimary },
  violet: { bg: 'rgba(117, 99, 255, 0.18)', border: TOKENS.response, text: '#DDD6FE' },
  success: { bg: 'rgba(16, 185, 129, 0.16)', border: TOKENS.success, text: '#A7F3D0' },
  pending: { bg: 'rgba(245, 158, 11, 0.16)', border: TOKENS.pending, text: '#FDE68A' },
  danger: { bg: 'rgba(239, 68, 68, 0.18)', border: TOKENS.danger, text: '#FECACA' },
  neutral: { bg: '#162036', border: TOKENS.border, text: TOKENS.textSecondary },
};

export const StatusBadge: React.FC<{
  text: string;
  tone?: BadgeTone;
  fontSize?: number;
  style?: React.CSSProperties;
}> = ({ text, tone = 'neutral', fontSize = 22, style }) => {
  const c = TONE_MAP[tone];
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '6px 16px',
        borderRadius: 999,
        backgroundColor: c.bg,
        border: `1.8px solid ${c.border}`,
        color: c.text,
        fontSize: Math.max(20, fontSize),
        fontWeight: 800,
        letterSpacing: '0.04em',
        lineHeight: 1.15,
        whiteSpace: 'nowrap',
        ...style,
      }}
    >
      {text}
    </div>
  );
};

interface AppTileProps {
  x: number;
  y: number;
  width?: number;
  height?: number;
  icon: IconKind;
  title: string;
  subtitle?: string;
  accent?: string;
  opacity?: number;
  scale?: number;
  badge?: { text: string; tone: BadgeTone };
  elevated?: boolean;
}

/**
 * Crisp 2.5D isometric-finished card tile positioned by top-left (x, y) inside the 1728x700 Main Stage.
 */
export const AppTile: React.FC<AppTileProps> = ({
  x,
  y,
  width = 280,
  height = 132,
  icon,
  title,
  subtitle,
  accent = TOKENS.border,
  opacity = 1,
  scale = 1,
  badge,
  elevated = false,
}) => {
  const isHighlighted = accent !== TOKENS.border && opacity > 0.75;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        height,
        opacity,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
        backgroundColor: elevated ? TOKENS.cardElevated : TOKENS.card,
        border: `2.2px solid ${accent}`,
        borderRadius: 18,
        // Subtle 2.5D bevel base shadow
        boxShadow: isHighlighted
          ? `0 12px 32px rgba(0,0,0,0.45), 0 0 0 1.5px ${accent}66, 0 0 24px ${accent}44`
          : '0 8px 0 #0E1525, 0 10px 24px rgba(0,0,0,0.35)',
        padding: '16px 20px',
        boxSizing: 'border-box',
        display: 'flex',
        alignItems: 'center',
        gap: 16,
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 14,
          backgroundColor: '#131C30',
          border: `1.5px solid ${accent}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <VectorIcon kind={icon} size={40} color={isHighlighted ? accent : TOKENS.textPrimary} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, flex: 1 }}>
        <div
          style={{
            fontSize: 28,
            fontWeight: 800,
            color: TOKENS.textWhite,
            lineHeight: 1.15,
            letterSpacing: '0.01em',
          }}
        >
          {title}
        </div>
        {subtitle && (
          <div
            style={{
              fontSize: 21,
              fontWeight: 600,
              color: TOKENS.textSecondary,
              lineHeight: 1.2,
            }}
          >
            {subtitle}
          </div>
        )}
        {badge && (
          <div style={{ marginTop: 4 }}>
            <StatusBadge text={badge.text} tone={badge.tone} fontSize={18} />
          </div>
        )}
      </div>
    </div>
  );
};

interface DataLinkProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  curveY?: number;
  /** Line drawing progress 0..1 (draw link BEFORE sending packets!) */
  drawProgress?: number;
  /** Cyan Request packet travel 0..1 (start -> end) */
  requestPacket?: number;
  /** Violet Response packet travel 0..1 (end -> start) */
  responsePacket?: number;
  color?: string;
  dashed?: boolean;
  strokeWidth?: number;
  opacity?: number;
  label?: string;
  labelTone?: BadgeTone;
  /** Show matching standardized USB-C/MCP plug sockets on both ends */
  showStandardPlugs?: boolean;
  /** Show mismatched red X marker in middle */
  showMismatchX?: boolean;
}

export const DataLink: React.FC<DataLinkProps> = ({
  x1,
  y1,
  x2,
  y2,
  curveY = 0,
  drawProgress = 1,
  requestPacket,
  responsePacket,
  color = TOKENS.request,
  dashed = false,
  strokeWidth = 3.5,
  opacity = 1,
  label,
  labelTone = 'cyan',
  showStandardPlugs = false,
  showMismatchX = false,
}) => {
  if (drawProgress <= 0.001) return null;

  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2 + curveY;
  const d = `M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}`;

  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.sqrt(dx * dx + dy * dy) * (1 + Math.abs(curveY) / 400);

  const ptAt = (t: number) => ({
    x: (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * mx + t * t * x2,
    y: (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * my + t * t * y2,
  });

  const reqPt =
    requestPacket !== undefined && requestPacket > 0 && requestPacket < 1
      ? ptAt(requestPacket)
      : null;
  const resPt =
    responsePacket !== undefined && responsePacket > 0 && responsePacket < 1
      ? ptAt(1 - responsePacket)
      : null;

  const midPt = ptAt(0.5);
  const tone = TONE_MAP[labelTone];

  return (
    <svg
      data-qa="data-link"
      data-qa-start={`${x1},${y1}`}
      data-qa-end={`${x2},${y2}`}
      data-qa-progress={drawProgress}
      data-qa-request={requestPacket}
      data-qa-response={responsePacket}
      width={1728}
      height={700}
      viewBox="0 0 1728 700"
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        pointerEvents: 'none',
        overflow: 'visible',
        opacity,
      }}
    >
      {/* Main drawn line */}
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={dashed ? '10 8' : len}
        strokeDashoffset={dashed ? 0 : len * (1 - drawProgress)}
      />

      {/* Matching standardized MCP plug sockets */}
      {showStandardPlugs && drawProgress > 0.2 && (
        <>
          <rect
            x={x1 - 7}
            y={y1 - 9}
            width={16}
            height={18}
            rx={4}
            fill={TOKENS.request}
            stroke={TOKENS.canvas}
            strokeWidth={2}
          />
          {drawProgress > 0.92 && (
            <rect
              x={x2 - 9}
              y={y2 - 9}
              width={16}
              height={18}
              rx={4}
              fill={TOKENS.request}
              stroke={TOKENS.canvas}
              strokeWidth={2}
            />
          )}
        </>
      )}

      {/* Mismatch Red X */}
      {showMismatchX && drawProgress > 0.55 && (
        <g transform={`translate(${midPt.x}, ${midPt.y})`}>
          <circle r={16} fill="#2A121B" stroke={TOKENS.danger} strokeWidth={2.5} />
          <line x1={-6} y1={-6} x2={6} y2={6} stroke={TOKENS.danger} strokeWidth={3.2} strokeLinecap="round" />
          <line x1={6} y1={-6} x2={-6} y2={6} stroke={TOKENS.danger} strokeWidth={3.2} strokeLinecap="round" />
        </g>
      )}

      {/* Request Packet (Cyan -> Server) */}
      {reqPt && (
        <g transform={`translate(${reqPt.x}, ${reqPt.y})`}>
          <circle r={13} fill={TOKENS.request} opacity={0.32} />
          <circle r={8} fill={TOKENS.request} stroke="#FFFFFF" strokeWidth={2} />
        </g>
      )}

      {/* Response Packet (Violet -> Host) */}
      {resPt && (
        <g transform={`translate(${resPt.x}, ${resPt.y})`}>
          <circle r={13} fill={TOKENS.response} opacity={0.36} />
          <circle r={8} fill={TOKENS.response} stroke="#FFFFFF" strokeWidth={2} />
        </g>
      )}

      {/* Crisp midpoint label pill */}
      {label && drawProgress > 0.65 && (
        <g transform={`translate(${midPt.x}, ${midPt.y - 24})`}>
          <rect
            x={-(label.length * 5.8 + 18)}
            y={-18}
            width={label.length * 11.6 + 36}
            height={34}
            rx={10}
            fill="#11192A"
            stroke={tone.border}
            strokeWidth={1.8}
          />
          <text
            x={0}
            y={1}
            textAnchor="middle"
            dominantBaseline="middle"
            fill={tone.text}
            fontSize={20}
            fontWeight={800}
            fontFamily={TOKENS.fontSans}
          >
            {label}
          </text>
        </g>
      )}
    </svg>
  );
};

export const DetailOverlayCard: React.FC<{
  x: number;
  y: number;
  width: number;
  title: string;
  accent?: string;
  badge?: { text: string; tone: BadgeTone };
  opacity?: number;
  children: React.ReactNode;
}> = ({ x, y, width, title, accent = TOKENS.request, badge, opacity = 1, children }) => {
  if (opacity <= 0.01) return null;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        opacity,
        backgroundColor: '#131D31',
        border: `2.2px solid ${accent}`,
        borderRadius: 18,
        padding: '18px 24px',
        boxSizing: 'border-box',
        boxShadow: `0 14px 36px rgba(0, 0, 0, 0.55), 0 0 24px ${accent}33`,
        zIndex: 30,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 12,
          gap: 12,
        }}
      >
        <div
          style={{
            fontSize: 25,
            fontWeight: 800,
            color: TOKENS.textWhite,
            letterSpacing: '0.02em',
          }}
        >
          {title}
        </div>
        {badge && <StatusBadge text={badge.text} tone={badge.tone} fontSize={18} />}
      </div>
      {children}
    </div>
  );
};

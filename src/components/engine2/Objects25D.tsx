import React from 'react';
import { useCurrentFrame } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { SmartBadge, SmartBadgeIcon, SmartBadgeTone } from './SmartBadge';
import { ObjectSemanticState, Rect, measureTextWidth } from './types';

interface BaseObjectProps {
  id: string;
  bounds: Rect;
  label: string;
  sublabel?: string;
  state?: ObjectSemanticState;
  opacity?: number;
  scale?: number;
  badge?: { text: string; tone: SmartBadgeTone; icon?: SmartBadgeIcon };
}

const STATE_RING: Record<ObjectSemanticState, string | null> = {
  idle: null,
  active: TOKENS.request,
  success: TOKENS.success,
  waiting: TOKENS.pending,
  error: TOKENS.danger,
  locked: TOKENS.pending,
};

const ObjectShell: React.FC<
  BaseObjectProps & { children: React.ReactNode }
> = ({ id, bounds, label, sublabel, state = 'idle', opacity = 1, scale = 1, badge, children }) => {
  const frame = useCurrentFrame();
  if (opacity <= 0.01) return null;
  const ring = STATE_RING[state];
  const isHighlighted = state !== 'idle';
  const activeScale = state === 'active' ? 1.04 * scale : isHighlighted ? 1.02 * scale : scale;
  const floatY = isHighlighted ? Math.sin(((frame % 90) / 90) * Math.PI * 2) * 4 : 0;
  const pulseGlow = isHighlighted ? 0.55 + 0.35 * Math.sin(((frame % 60) / 60) * Math.PI * 2) : 0.25;

  const hasSubAndBadge = Boolean(sublabel && badge);
  const maxLabelFs = hasSubAndBadge ? 24 : 26;
  const maxSubFs = 22;
  const maxBadgeFs = hasSubAndBadge ? 22 : 23;

  const usableW = Math.max(120, bounds.width - 12);
  const rawLabelW = measureTextWidth(label, maxLabelFs, 900, 0.03);
  const labelFontSize = rawLabelW > usableW
    ? Math.max(22, Math.floor(maxLabelFs * (usableW / rawLabelW)))
    : maxLabelFs;

  const rawSubW = sublabel ? measureTextWidth(sublabel, maxSubFs, 700, 0) : 0;
  const subFontSize = sublabel && rawSubW > usableW
    ? Math.max(22, Math.floor(maxSubFs * (usableW / rawSubW)))
    : maxSubFs;

  const rawBadgeW = badge ? measureTextWidth(badge.text, maxBadgeFs, 800, 0.02) + (badge.icon ? 30 : 0) + 26 : 0;
  const badgeFontSize = badge && rawBadgeW > usableW
    ? Math.max(22, Math.floor(maxBadgeFs * (usableW / rawBadgeW)))
    : maxBadgeFs;

  // Fixed isometric plinth baseline so every object in a row aligns horizontally
  // and left/right sharp diamond corners match getAnchorPort (y = 0.42 * bounds.height).
  const plinthCenterY = Math.round(bounds.height * 0.42);
  const plinthRx = Math.round(bounds.width * 0.5);
  const plinthRy = Math.min(25, Math.max(18, Math.round(bounds.height * 0.088)));
  const plinthDepth = 10;
  const plinthBottomY = plinthCenterY + plinthRy + plinthDepth;
  const iconMaxH = plinthCenterY + 14;
  const iconScale = Math.min(1.0, Math.max(0.64, (iconMaxH - 6) / 168));

  const plinthAccent = ring ?? '#4A6496';
  const plinthTopFill = isHighlighted ? '#36508A' : '#182033';
  const plinthLeftFill = isHighlighted ? '#22355E' : '#111726';
  const plinthRightFill = isHighlighted ? '#162342' : '#0B0F1A';

  return (
    <div
      data-qa-object={id}
      style={{
        position: 'absolute',
        left: bounds.x,
        top: bounds.y,
        width: bounds.width,
        height: bounds.height,
        boxSizing: 'border-box',
        overflow: 'visible',
        opacity,
        transform: `scale(${activeScale})`,
        transformOrigin: 'center center',
      }}
    >
      {/* Active 3D Radial Spotlight Aura */}
      {ring && (
        <div
          style={{
            position: 'absolute',
            left: '2%',
            right: '2%',
            top: 0,
            height: plinthBottomY,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${ring}68 0%, ${ring}28 50%, transparent 74%)`,
            opacity: Math.min(1, pulseGlow + 0.15),
            pointerEvents: 'none',
          }}
        />
      )}

      {/* Full-Width 3D Isometric Diamond Plinth (corners exact at x=0 & x=bounds.width, y=plinthCenterY) */}
      <svg
        width={bounds.width}
        height={plinthBottomY + 10}
        viewBox={`0 0 ${bounds.width} ${plinthBottomY + 10}`}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          pointerEvents: 'none',
          overflow: 'visible',
        }}
      >
        {/* Cast Ground Shadow (contained within bounds) */}
        <polygon
          points={`${plinthRx},${plinthCenterY - plinthRy + 12} ${bounds.width},${plinthCenterY + 12} ${plinthRx},${plinthBottomY + 8} 0,${plinthCenterY + 12}`}
          fill="#060A14"
          opacity={isHighlighted ? 0.78 : 0.55}
        />
        {/* Left Extruded Face */}
        <polygon
          points={`0,${plinthCenterY} ${plinthRx},${plinthCenterY + plinthRy} ${plinthRx},${plinthBottomY} 0,${plinthCenterY + plinthDepth}`}
          fill={plinthLeftFill}
          stroke="#314773"
          strokeWidth="1.5"
        />
        {/* Right Extruded Face */}
        <polygon
          points={`${plinthRx},${plinthCenterY + plinthRy} ${bounds.width},${plinthCenterY} ${bounds.width},${plinthCenterY + plinthDepth} ${plinthRx},${plinthBottomY}`}
          fill={plinthRightFill}
          stroke="#253659"
          strokeWidth="1.5"
        />
        {/* Top Isometric Diamond */}
        <polygon
          points={`${plinthRx},${plinthCenterY - plinthRy} ${bounds.width},${plinthCenterY} ${plinthRx},${plinthCenterY + plinthRy} 0,${plinthCenterY}`}
          fill={plinthTopFill}
          stroke={plinthAccent}
          strokeWidth={isHighlighted ? 3.2 : 1.4}
          strokeOpacity={isHighlighted ? 1 : 0.45}
        />
        {/* Inner Animated Glowing Rim */}
        {ring && (
          <polygon
            points={`${plinthRx},${plinthCenterY - plinthRy + 8} ${bounds.width - 22},${plinthCenterY} ${plinthRx},${plinthCenterY + plinthRy - 8} 22,${plinthCenterY}`}
            fill="none"
            stroke={ring}
            strokeWidth="2.4"
            strokeOpacity={Math.min(1, pulseGlow + 0.2)}
          />
        )}
      </svg>

      {/* Large 3D Object Standing Proudly on the Plinth */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 0,
          height: iconMaxH,
          zIndex: 2,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          transform: `translateY(${floatY.toFixed(2)}px) scale(${iconScale.toFixed(3)})`,
          transformOrigin: 'center bottom',
          filter: isHighlighted
            ? `brightness(1.1) saturate(1.16) drop-shadow(0 12px 22px rgba(0,0,0,0.62)) drop-shadow(0 0 12px ${ring}66)`
            : 'brightness(0.78) saturate(0.8) drop-shadow(0 6px 12px rgba(0,0,0,0.42))',
          pointerEvents: 'none',
        }}
      >
        {children}
      </div>

      {/* Clean Label & Badge Anchored Below Plinth (8px clear gap below plinth bottom) */}
      <div
        style={{
          position: 'absolute',
          left: 4,
          right: 4,
          top: plinthBottomY + 8,
          zIndex: 3,
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: hasSubAndBadge ? 2 : 3,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fontDisplay,
            fontSize: labelFontSize,
            fontWeight: 900,
            color: isHighlighted ? TOKENS.textWhite : '#CBD5E1',
            letterSpacing: '0.03em',
            lineHeight: 1.16,
            textTransform: 'uppercase',
            whiteSpace: 'normal',
            overflowWrap: 'break-word',
            textShadow: '0 2px 10px rgba(5,10,22,0.9)',
          }}
        >
          {label}
        </div>
        {sublabel && (
          <div
            style={{
              fontFamily: TOKENS.fontSans,
              fontSize: subFontSize,
              fontWeight: 700,
              color: isHighlighted ? TOKENS.textPrimary : TOKENS.textSecondary,
              lineHeight: 1.15,
              whiteSpace: 'normal',
              overflowWrap: 'break-word',
            }}
          >
            {sublabel}
          </div>
        )}
        {badge && (
          <div style={{ marginTop: 2, maxWidth: '100%' }}>
            <SmartBadge text={badge.text} tone={badge.tone} icon={badge.icon} fontSize={badgeFontSize} maxWidth={bounds.width - 8} />
          </div>
        )}
      </div>
    </div>
  );
};

/* ============================================================================
 * 1. HUMAN CHARACTER (2.5D stylized person with device)
 * ========================================================================== */
export const HumanCharacter25D: React.FC<
  BaseObjectProps & { shirtColor?: string; hairColor?: string; device?: 'phone' | 'laptop' | 'none' }
> = ({ shirtColor = '#0EA5E9', hairColor = '#1E293B', device = 'phone', ...props }) => {
  const gradId = `hc-${props.id}`;
  return (
    <ObjectShell {...props}>
      <svg width={152} height={152} viewBox="0 0 140 140" fill="none">
        <defs>
          <radialGradient id={`${gradId}-skin`} cx="38%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#FFE8CC" />
            <stop offset="65%" stopColor="#FDBA74" />
            <stop offset="100%" stopColor="#EA8C55" />
          </radialGradient>
          <linearGradient id={`${gradId}-shirt`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={shirtColor} />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        {/* Ground Shadow */}
        <ellipse cx="70" cy="128" rx="48" ry="10" fill="#070B16" opacity="0.72" />
        {/* 3D Torso / Shoulders */}
        <path d="M28 122C28 91 45 78 70 78C95 78 112 91 112 122Z" fill={shirtColor} />
        <path d="M28 122C28 91 45 78 70 78C95 78 112 91 112 122Z" fill={`url(#${gradId}-shirt)`} />
        <path d="M70 78C95 78 112 91 112 122H70V78Z" fill="#000000" opacity="0.22" />
        {/* Collar & Highlight */}
        <path d="M56 78L70 93L84 78" fill="#F8FAFC" opacity="0.95" />
        {/* 3D Neck & Head */}
        <rect x="61" y="62" width="18" height="20" rx="6" fill="#F59E6C" />
        <circle cx="70" cy="45" r="25" fill={`url(#${gradId}-skin)`} stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
        {/* Hair */}
        <path d="M45 43C45 26 55 16 70 16C85 16 95 26 95 43C90 32 81 28 70 28C59 28 50 32 45 43Z" fill={hairColor} />
        {/* Eyes & Smile */}
        <circle cx="61.5" cy="46" r="2.8" fill="#0F172A" />
        <circle cx="78.5" cy="46" r="2.8" fill="#0F172A" />
        <path d="M63 55C66.5 58.5 73.5 58.5 77 55" stroke="#9A3412" strokeWidth="2.5" strokeLinecap="round" />
        {/* Held 3D Device */}
        {device === 'phone' && (
          <g transform="translate(86, 74) rotate(12)">
            <rect x="0" y="0" width="28" height="44" rx="6" fill="#0F172A" stroke="#38BDF8" strokeWidth="2.4" />
            <rect x="4" y="6" width="20" height="30" rx="3" fill="#22D3EE" opacity="0.9" />
          </g>
        )}
        {device === 'laptop' && (
          <g transform="translate(36, 94)">
            <rect x="6" y="0" width="56" height="32" rx="5" fill="#1E293B" stroke="#A78BFA" strokeWidth="2.4" />
            <rect x="10" y="4" width="48" height="24" rx="3" fill="#4C1D95" />
            <path d="M0 32H68L62 39H6L0 32Z" fill="#94A3B8" />
          </g>
        )}
      </svg>
    </ObjectShell>
  );
};

/* ============================================================================
 * 2. HOTEL BUILDING (Multi-story 2.5D isometric hotel)
 * ========================================================================== */
export const HotelBuilding25D: React.FC<BaseObjectProps> = (props) => (
  <ObjectShell {...props}>
    <svg width={150} height={140} viewBox="0 0 160 150" fill="none">
      <ellipse cx="80" cy="138" rx="64" ry="10" fill="#0B1120" opacity="0.65" />
      {/* Left front facade */}
      <polygon points="24,42 84,22 84,132 24,116" fill="#2563EB" />
      {/* Right side facade */}
      <polygon points="84,22 136,42 136,116 84,132" fill="#1E40AF" />
      {/* Roof */}
      <polygon points="24,42 84,22 136,42 84,58" fill="#60A5FA" />
      {/* Rooftop Sign */}
      <rect x="62" y="10" width="44" height="16" rx="4" fill="#0F172A" stroke="#FBBF24" strokeWidth="2" />
      <rect x="70" y="16" width="28" height="4" rx="2" fill="#FBBF24" />
      {/* Glowing Windows */}
      {[56, 76, 96].map((y) => (
        <g key={y}>
          <rect x="34" y={y} width="12" height="12" rx="2" fill="#FDE68A" />
          <rect x="54" y={y - 4} width="12" height="12" rx="2" fill="#FDE68A" />
          <rect x="96" y={y - 4} width="12" height="12" rx="2" fill="#93C5FD" opacity="0.85" />
          <rect x="114" y={y} width="12" height="12" rx="2" fill="#93C5FD" opacity="0.85" />
        </g>
      ))}
      {/* Entrance Awning */}
      <polygon points="66,110 84,116 102,110 84,104" fill="#F59E0B" />
      <rect x="74" y="114" width="20" height="18" rx="2" fill="#0F172A" />
    </svg>
  </ObjectShell>
);

/* ============================================================================
 * 3. HOTEL ROOM MINIATURE (Isometric 3D room cutaway with bed & lamp)
 * ========================================================================== */
export const HotelRoom25D: React.FC<BaseObjectProps & { roomNumber?: string }> = ({
  roomNumber = '402',
  ...props
}) => (
  <ObjectShell {...props}>
    <svg width={174} height={150} viewBox="0 0 170 145" fill="none">
      <ellipse cx="85" cy="134" rx="70" ry="10" fill="#070B16" opacity="0.72" />
      {/* Back Left & Right Walls with vivid contrast */}
      <polygon points="18,46 85,16 85,84 18,114" fill="#475569" stroke="#94A3B8" strokeWidth="1.5" />
      <polygon points="85,16 152,46 152,114 85,84" fill="#273652" stroke="#64748B" strokeWidth="1.5" />
      {/* Floor */}
      <polygon points="18,114 85,84 152,114 85,142" fill="#64748B" />
      {/* Rug */}
      <polygon points="46,114 85,96 124,114 85,131" fill="#14B8A6" opacity="0.9" />
      {/* Isometric 3D Bed */}
      <polygon points="42,88 78,72 110,86 74,102" fill="#FFFFFF" />
      <polygon points="42,88 74,102 74,116 42,102" fill="#CBD5E1" />
      <polygon points="74,102 110,86 110,100 74,116" fill="#94A3B8" />
      {/* Vivid Amber Blanket */}
      <polygon points="58,81 78,72 110,86 90,95" fill="#F59E0B" />
      {/* Pillow */}
      <polygon points="47,86 64,78 73,82 56,90" fill="#E0F2FE" />
      {/* Room Number Plaque on Wall */}
      <rect x="96" y="40" width="36" height="18" rx="4" fill="#0F172A" stroke="#34D399" strokeWidth="2.2" />
      <rect x="103" y="47" width="22" height="4" rx="2" fill="#34D399" />
      {/* Glowing Nightstand Lamp */}
      <circle cx="120" cy="76" r="10" fill="#FDE047" opacity="0.3" />
      <circle cx="120" cy="76" r="6.5" fill="#FDE047" />
      <rect x="118" y="82" width="4" height="10" fill="#CBD5E1" />
    </svg>
  </ObjectShell>
);

/* ============================================================================
 * 4. DATABASE CYLINDER (Stacked 3D dimensional cylinder)
 * ========================================================================== */
export const DatabaseCylinder25D: React.FC<
  BaseObjectProps & {
    colorScheme?: 'emerald' | 'blue' | 'amber' | 'coral' | 'violet';
    overlayIcon?: 'lock' | 'check' | 'cross' | 'none';
    versionLabel?: string;
  }
> = ({ colorScheme = 'blue', overlayIcon = 'none', versionLabel, ...props }) => {
  const m = TOKENS.materials[colorScheme];
  return (
    <ObjectShell {...props}>
      <svg width={132} height={140} viewBox="0 0 280 296" fill="none">
        <ellipse cx="140" cy="272" rx="96" ry="22" fill="#0B1120" opacity="0.65" />
        {/* Bottom Tier */}
        <path d="M48 188V240C48 256 89.2 270 140 270C190.8 270 232 256 232 240V188Z" fill={m.side} />
        <ellipse cx="140" cy="188" rx="92" ry="30" fill={m.front} />
        {/* Middle Tier */}
        <path d="M48 124V176C48 192 89.2 206 140 206C190.8 206 232 192 232 176V124Z" fill={m.side} />
        <ellipse cx="140" cy="124" rx="92" ry="30" fill={m.front} />
        {/* Top Tier */}
        <path d="M48 60V112C48 128 89.2 142 140 142C190.8 142 232 128 232 112V60Z" fill={m.front} />
        <ellipse cx="140" cy="60" rx="92" ry="30" fill={m.top} stroke={m.rim} strokeWidth="4" />
        {/* Glowing Status LEDs */}
        <circle cx="84" cy="104" r="7" fill="#FDE047" />
        <circle cx="84" cy="168" r="7" fill="#34D399" />
        <circle cx="84" cy="232" r="7" fill="#38BDF8" />
        <rect x="108" y="98" width="88" height="10" rx="5" fill="#FFFFFF" opacity="0.45" />
        <rect x="108" y="162" width="88" height="10" rx="5" fill="#FFFFFF" opacity="0.45" />
        <rect x="108" y="226" width="88" height="10" rx="5" fill="#FFFFFF" opacity="0.45" />
        {overlayIcon === 'lock' && (
          <g transform="translate(140, 172)">
            <rect x="-36" y="-8" width="72" height="56" rx="12" fill="#450A0A" stroke="#FEE2E2" strokeWidth="5" />
            <path d="M -20 -8 V -28 A 20 20 0 0 1 20 -28 V -8" fill="none" stroke="#FEE2E2" strokeWidth="7" />
          </g>
        )}
        {overlayIcon === 'check' && (
          <g transform="translate(140, 176)">
            <circle cx="0" cy="0" r="40" fill="#064E3B" stroke="#A7F3D0" strokeWidth="5" />
            <path d="M -18 2 L -4 16 L 20 -14" fill="none" stroke="#A7F3D0" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        )}
        {overlayIcon === 'cross' && (
          <g transform="translate(140, 176)">
            <circle cx="0" cy="0" r="40" fill="#450A0A" stroke="#FECACA" strokeWidth="5" />
            <path d="M -14 -14 L 14 14 M 14 -14 L -14 14" fill="none" stroke="#FECACA" strokeWidth="7" strokeLinecap="round" />
          </g>
        )}
        {versionLabel && (
          <g transform="translate(140, 60)">
            <text x="0" y="10" textAnchor="middle" fill="#0F172A" fontFamily={TOKENS.fontDisplay} fontSize="34" fontWeight="900">
              {versionLabel}
            </text>
          </g>
        )}
      </svg>
    </ObjectShell>
  );
};

/* ============================================================================
 * 5. SERVER RACK (Isometric 2.5D server cabinet)
 * ========================================================================== */
export const ServerRack25D: React.FC<
  BaseObjectProps & { accent?: string }
> = ({ accent = '#22D3EE', ...props }) => (
  <ObjectShell {...props}>
    <svg width={148} height={158} viewBox="0 0 136 148" fill="none">
      <ellipse cx="68" cy="138" rx="52" ry="10" fill="#070B16" opacity="0.72" />
      {/* Top face */}
      <polygon points="24,28 68,12 112,28 68,44" fill="#64748B" stroke="#94A3B8" strokeWidth="1.4" />
      {/* Left front face */}
      <polygon points="24,28 68,44 68,134 24,118" fill="#253552" stroke={accent} strokeWidth="2.2" />
      {/* Right side face */}
      <polygon points="68,44 112,28 112,118 68,134" fill="#131C30" stroke="#475569" strokeWidth="1.4" />
      {/* Glowing Server Blades on front */}
      {[46, 66, 86, 106].map((y, idx) => (
        <g key={y}>
          <polygon points={`29,${y} 63,${y + 11} 63,${y + 21} 29,${y + 10}`} fill="#3B4D70" />
          <circle cx="36" cy={y + 8} r="3.2" fill={idx === 0 ? accent : '#34D399'} />
        </g>
      ))}
    </svg>
  </ObjectShell>
);

/* ============================================================================
 * 6. PADLOCK (3D dimensional padlock with animated open/closed shackle)
 * ========================================================================== */
export const Padlock25D: React.FC<
  BaseObjectProps & { locked?: boolean }
> = ({ locked = true, ...props }) => {
  const m = locked ? TOKENS.materials.amber : TOKENS.materials.emerald;
  return (
    <ObjectShell {...props}>
      <svg width={116} height={124} viewBox="0 0 120 128" fill="none">
        <ellipse cx="60" cy="118" rx="38" ry="8" fill="#0B1120" opacity="0.65" />
        {/* Shackle */}
        {locked ? (
          <path d="M38 56V36C38 21 48 12 60 12C72 12 82 21 82 36V56" stroke="#CBD5E1" strokeWidth="11" strokeLinecap="round" />
        ) : (
          <path d="M38 56V36C38 21 48 12 60 12C71 12 79 19 81 30" stroke="#CBD5E1" strokeWidth="11" strokeLinecap="round" />
        )}
        {/* Body 3D */}
        <rect x="24" y="52" width="72" height="58" rx="12" fill={m.front} stroke={m.rim} strokeWidth="2.5" />
        <path d="M60 52H84C90.6 52 96 57.4 96 64V98C96 104.6 90.6 110 84 110H60V52Z" fill={m.side} opacity="0.65" />
        {/* Keyhole */}
        <circle cx="60" cy="76" r="7" fill="#0F172A" />
        <path d="M57 78L55 94H65L63 78Z" fill="#0F172A" />
      </svg>
    </ObjectShell>
  );
};

/* ============================================================================
 * 7. SMARTPHONE (Angled 2.5D smartphone)
 * ========================================================================== */
export const Smartphone25D: React.FC<BaseObjectProps & { accent?: string }> = ({
  accent = '#22D3EE',
  ...props
}) => (
  <ObjectShell {...props}>
    <svg width={116} height={128} viewBox="0 0 120 134" fill="none">
      <ellipse cx="60" cy="124" rx="36" ry="8" fill="#0B1120" opacity="0.6" />
      <rect x="30" y="14" width="60" height="104" rx="12" fill="#1E293B" stroke={accent} strokeWidth="2.5" />
      <rect x="36" y="24" width="48" height="78" rx="6" fill="#0F172A" />
      <rect x="42" y="34" width="36" height="22" rx="4" fill="#2563EB" opacity="0.85" />
      <rect x="42" y="64" width="36" height="12" rx="6" fill={accent} />
      <circle cx="60" cy="110" r="4" fill="#64748B" />
    </svg>
  </ObjectShell>
);

/* ============================================================================
 * 8. MEMORY CACHE / REDIS CHIP (Fast TTL memory module)
 * ========================================================================== */
export const MemoryCache25D: React.FC<BaseObjectProps & { ttlProgress?: number }> = ({
  ttlProgress = 0.75,
  ...props
}) => (
  <ObjectShell {...props}>
    <svg width={132} height={126} viewBox="0 0 140 132" fill="none">
      <ellipse cx="70" cy="122" rx="50" ry="9" fill="#0B1120" opacity="0.65" />
      {/* Pins */}
      {[34, 52, 70, 88, 106].map((x) => (
        <g key={x}>
          <rect x={x - 3} y="16" width="6" height="14" rx="2" fill="#FBBF24" />
          <rect x={x - 3} y="96" width="6" height="14" rx="2" fill="#FBBF24" />
        </g>
      ))}
      {/* Chip Body */}
      <rect x="24" y="26" width="92" height="74" rx="14" fill="#DC2626" stroke="#FCA5A5" strokeWidth="2.2" />
      <rect x="34" y="36" width="72" height="54" rx="8" fill="#1E293B" />
      {/* TTL Ring */}
      <circle cx="70" cy="63" r="18" stroke="#334155" strokeWidth="5" />
      <circle
        cx="70"
        cy="63"
        r="18"
        stroke="#FBBF24"
        strokeWidth="5"
        strokeDasharray={113}
        strokeDashoffset={113 * (1 - Math.max(0, Math.min(1, ttlProgress)))}
        strokeLinecap="round"
        transform="rotate(-90 70 63)"
      />
    </svg>
  </ObjectShell>
);

/* ============================================================================
 * 9. PAYMENT CARD & TERMINAL (3D tilted card + POS)
 * ========================================================================== */
export const PaymentCardTerminal25D: React.FC<BaseObjectProps> = (props) => (
  <ObjectShell {...props}>
    <svg width={136} height={124} viewBox="0 0 144 130" fill="none">
      <ellipse cx="72" cy="120" rx="52" ry="9" fill="#0B1120" opacity="0.65" />
      {/* Terminal */}
      <rect x="52" y="20" width="66" height="94" rx="10" fill="#1E293B" stroke="#94A3B8" strokeWidth="2" />
      <rect x="60" y="28" width="50" height="34" rx="5" fill="#0D9488" />
      <path d="M76 45L83 52L96 38" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* Tilted Credit Card */}
      <g transform="translate(18, 52) rotate(-14)">
        <rect x="0" y="0" width="74" height="46" rx="8" fill="#7C3AED" stroke="#DDD6FE" strokeWidth="2" />
        <rect x="0" y="10" width="74" height="9" fill="#1E1B4B" />
        <rect x="10" y="26" width="16" height="12" rx="3" fill="#FBBF24" />
      </g>
    </svg>
  </ObjectShell>
);

/* ============================================================================
 * 10. CLOUD / AI CORE / QUEUE PACKETS
 * ========================================================================== */
export const CloudCluster25D: React.FC<BaseObjectProps> = (props) => (
  <ObjectShell {...props}>
    <svg width={144} height={116} viewBox="0 0 150 120" fill="none">
      <ellipse cx="75" cy="110" rx="52" ry="8" fill="#0B1120" opacity="0.6" />
      <path
        d="M40 90H112C125 90 135 80 135 68C135 56 126 47 114 46C110 28 94 16 74 16C53 16 36 33 36 54C24 56 16 65 16 75C16 83 25 90 40 90Z"
        fill="#2563EB"
        stroke="#93C5FD"
        strokeWidth="2.5"
      />
    </svg>
  </ObjectShell>
);

export const AiProcessorCore25D: React.FC<BaseObjectProps> = (props) => (
  <ObjectShell {...props}>
    <svg width={126} height={126} viewBox="0 0 130 130" fill="none">
      <ellipse cx="65" cy="120" rx="44" ry="8" fill="#0B1120" opacity="0.6" />
      <rect x="28" y="28" width="74" height="74" rx="14" fill="#312E81" stroke="#A78BFA" strokeWidth="2.5" />
      <polygon points="65,42 84,65 65,88 46,65" fill="#22D3EE" opacity="0.9" />
    </svg>
  </ObjectShell>
);

export const OrderedQueuePackets25D: React.FC<BaseObjectProps> = (props) => (
  <ObjectShell {...props}>
    <svg width={144} height={110} viewBox="0 0 150 110" fill="none">
      <rect x="14" y="28" width="122" height="54" rx="12" fill="#1E293B" stroke="#7B93B8" strokeWidth="2" />
      <rect x="24" y="38" width="28" height="34" rx="6" fill="#22D3EE" />
      <rect x="61" y="38" width="28" height="34" rx="6" fill="#F59E0B" />
      <rect x="98" y="38" width="28" height="34" rx="6" fill="#7563FF" />
    </svg>
  </ObjectShell>
);

/* ============================================================================
 * 10B. BOOKING APP 2.5D (Unified Motion V4 hero mobile booking screen)
 * ========================================================================== */
export const BookingApp25D: React.FC<
  BaseObjectProps & {
    roomLabel?: string;
    statusText?: string;
    statusTone?: SmartBadgeTone;
  }
> = ({ roomLabel = 'ROOM 402', statusText = 'AVAILABLE', statusTone = 'cyan', ...props }) => {
  const toneMap: Record<SmartBadgeTone, { bg: string; border: string; text: string }> = {
    cyan: { bg: '#132D46', border: TOKENS.request, text: '#C4F5FF' },
    violet: { bg: '#1E1B4B', border: TOKENS.response, text: '#DDD6FE' },
    success: { bg: '#064E3B', border: TOKENS.success, text: '#6EE7B7' },
    pending: { bg: '#2B1F11', border: TOKENS.pending, text: '#FDE68A' },
    danger: { bg: '#351722', border: TOKENS.danger, text: '#FECACA' },
    neutral: { bg: '#162036', border: TOKENS.border, text: TOKENS.textSecondary },
  };
  const st = toneMap[statusTone];
  const roomFontSize = roomLabel.length > 8 ? 30 : 38;
  const statusFontSize = statusText.length > 9 ? 26 : 33;
  return (
    <ObjectShell {...props}>
      <svg width={160} height={166} viewBox="0 0 300 340" fill="none">
        <ellipse cx="150" cy="320" rx="104" ry="18" fill="#070C17" opacity="0.65" />
        <rect x="24" y="16" width="244" height="292" rx="36" fill="#1E293B" stroke="#475569" strokeWidth="4" />
        <rect x="36" y="16" width="240" height="284" rx="34" fill="#0F172A" stroke={TOKENS.request} strokeWidth="5" />
        <rect x="46" y="34" width="220" height="248" rx="24" fill="#13233E" />
        <rect x="128" y="46" width="56" height="8" rx="4" fill="#334155" />
        <rect x="54" y="76" width="204" height="82" rx="14" fill="#132D46" stroke="#22D3EE" strokeWidth="4" />
        <text x="156" y="128" textAnchor="middle" fill="#C4F5FF" fontFamily={TOKENS.fontDisplay} fontSize={roomFontSize} fontWeight="900">
          {roomLabel}
        </text>
        <rect x="54" y="176" width="204" height="82" rx="14" fill={st.bg} stroke={st.border} strokeWidth="4" />
        <text x="156" y="226" textAnchor="middle" fill={st.text} fontFamily={TOKENS.fontDisplay} fontSize={statusFontSize} fontWeight="900">
          {statusText}
        </text>
      </svg>
    </ObjectShell>
  );
};

/* ============================================================================
 * 10C. REDIS MEMORY VAULT 2.5D (Unified Motion V4 3-tier isometric vault + TTL ring)
 * ========================================================================== */
export const RedisVault25D: React.FC<
  BaseObjectProps & {
    activeHold?: boolean;
    ttlProgress?: number;
    ttlText?: string;
  }
> = ({ activeHold = true, ttlProgress = 0.85, ttlText, ...props }) => {
  const ringR = 64;
  const ringCirc = 2 * Math.PI * ringR;
  return (
    <ObjectShell {...props}>
      <svg width={174} height={162} viewBox="0 0 360 336" fill="none">
        <ellipse cx="180" cy="312" rx="132" ry="22" fill="#070C17" opacity="0.65" />
        {[0, 1, 2].map((idx) => {
          const yOff = 240 - idx * 48;
          return (
            <g key={idx} transform={`translate(180, ${yOff})`}>
              <polygon
                points="-132,0 0,48 0,76 -132,28"
                fill={activeHold ? '#B45309' : '#1E293B'}
                stroke={activeHold ? '#FBBF24' : '#475569'}
                strokeWidth="3"
              />
              <polygon
                points="0,48 132,0 132,28 0,76"
                fill={activeHold ? '#92400E' : '#0F172A'}
                stroke={activeHold ? '#D97706' : '#334155'}
                strokeWidth="3"
              />
              <polygon
                points="0,-48 132,0 0,48 -132,0"
                fill={activeHold ? '#F59E0B' : '#334155'}
                stroke={activeHold ? '#FEF3C7' : '#64748B'}
                strokeWidth="3.6"
              />
            </g>
          );
        })}
        {ttlText && (
          <g transform="translate(180, 74)">
            <circle cx="0" cy="0" r={ringR} fill="#121A2B" fillOpacity={0.95} stroke="#334155" strokeWidth="14" />
            <circle
              cx="0"
              cy="0"
              r={ringR}
              fill="none"
              stroke={activeHold ? '#FBBF24' : '#EF4444'}
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={`${ringCirc * Math.max(0, Math.min(1, ttlProgress))} ${ringCirc}`}
              transform="rotate(-90)"
            />
            <text x="0" y="15" textAnchor="middle" fill="#FDE68A" fontFamily={TOKENS.fontDisplay} fontSize="42" fontWeight="900">
              {ttlText}
            </text>
          </g>
        )}
      </svg>
    </ObjectShell>
  );
};

/* ============================================================================
 * 11. SUBORDINATE METADATA PANEL (Strict supporting role for SQL/status only)
 * ========================================================================== */
export const MetadataPanel: React.FC<{
  x: number;
  y: number;
  width: number;
  title: string;
  accent?: string;
  opacity?: number;
  children: React.ReactNode;
}> = ({ x, y, width, title, accent = TOKENS.border, opacity = 1, children }) => {
  if (opacity <= 0.01) return null;
  return (
    <div
      data-qa-panel="true"
      style={{
        position: 'absolute',
        left: x,
        top: y,
        width,
        opacity,
        backgroundColor: '#131C30',
        border: `1.8px solid ${accent}`,
        borderRadius: 16,
        padding: '14px 20px',
        boxSizing: 'border-box',
        boxShadow: '0 10px 28px rgba(0,0,0,0.45)',
      }}
    >
      <div
        style={{
          fontFamily: TOKENS.fontDisplay,
          fontSize: 24,
          fontWeight: 900,
          color: accent,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          marginBottom: 8,
        }}
      >
        {title}
      </div>
      {children}
    </div>
  );
};

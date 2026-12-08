// QuickFlow Engine 2.0 — Visual & Layout Design Tokens
// Authoritative Ruleset: E:\Media\remotion-quickflow\QUICKFLOW_DESIGN_RULES.md

export const TOKENS = {
  // Core Surfaces
  canvas: '#1D2636',
  card: '#182238',
  cardElevated: '#212D4A',
  cardDark: '#121A2B',
  border: '#7B93B8',
  borderSubtle: '#7B93B8',

  // Typography Colors
  textPrimary: '#C4F5FF',
  textWhite: '#F8FAFC',
  textSecondary: '#9AB1D4',
  textMuted: '#7B93B8',

  // Semantic Accents (NEVER reversed between chapters)
  headlineStart: '#D946EF', // Magenta
  headlineMid: '#7563FF',   // Blue Violet
  headlineEnd: '#22D3EE',   // Cyan
  request: '#22D3EE',       // Cyan packet -> toward server
  response: '#7563FF',      // Violet packet -> returning to host
  success: '#10B981',       // Emerald -> successful state only
  pending: '#F59E0B',       // Amber -> waiting / pending approval
  danger: '#EF4444',        // Red -> blocked / error / mismatch (always labeled)

  // Rich Coordinated 2.5D Object Material Palette
  materials: {
    blue: { top: '#60A5FA', front: '#2563EB', side: '#1D4ED8', rim: '#93C5FD' },
    teal: { top: '#2DD4BF', front: '#0D9488', side: '#0F766E', rim: '#5EEAD4' },
    emerald: { top: '#34D399', front: '#10B981', side: '#047857', rim: '#6EE7B7' },
    amber: { top: '#FBBF24', front: '#D97706', side: '#B45309', rim: '#FDE68A' },
    orange: { top: '#FB923C', front: '#EA580C', side: '#C2410C', rim: '#FDBA74' },
    coral: { top: '#F87171', front: '#DC2626', side: '#991B1B', rim: '#FCA5A5' },
    violet: { top: '#A78BFA', front: '#7C3AED', side: '#5B21B6', rim: '#DDD6FE' },
    slate: { top: '#475569', front: '#334155', side: '#1E293B', rim: '#94A3B8' },
    navy: { top: '#2E3D5E', front: '#212D4A', side: '#151E34', rim: '#7B93B8' },
  },

  // Opacity Grammar (Section 4: inactive 0.52-0.65, default 0.55)
  opacityActive: 1.0,
  opacityInactive: 0.55,
  opacityReadableInactive: 0.90,
  opacitySoftBg: 0.52,

  // Fonts (local bundled display font + deterministic system body/code stacks)
  fontDisplay: "'QuickFlowDisplay', 'Bahnschrift', 'Segoe UI', sans-serif",
  fontSans: "'Segoe UI', sans-serif",
  fontHeading: "'QuickFlowDisplay', 'Bahnschrift', 'Segoe UI', sans-serif",
  fontMono: "'Cascadia Code', monospace",

  // Typography Scale (readable on 360-390px phone preview)
  sizeHeader: 62,
  sizeSubHeader: 32,
  sizeNodeLabel: 34,
  sizeBody: 28,
  sizeBadge: 22,
  sizeCaption: 36,

  // Collision-free Canvas Zones (1920 x 1080)
  zones: {
    header: { x: 96, y: 44, width: 1728, height: 108 },
    stage: { x: 96, y: 168, width: 1728, height: 700 },
  },

  // Optical Composition Zones (flexible baselines: 5-17% header, 21-79% stage, 82-91% takeaway)
  opticalZones: {
    header: { x: 96, y: 54, width: 1728, height: 130 },
    primaryStage: { x: 96, y: 227, width: 1728, height: 626 },
    takeaway: { x: 96, y: 886, width: 1728, height: 97 },
    opticalCenterY: 540,
  },
} as const;

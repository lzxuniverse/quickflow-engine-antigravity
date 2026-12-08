export type PortSide = 'top' | 'right' | 'bottom' | 'left';

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface PortPoint {
  x: number;
  y: number;
  side: PortSide;
}

export type ObjectSemanticState = 'idle' | 'active' | 'success' | 'waiting' | 'error' | 'locked';

/**
 * Computes exact visible boundary attachment port for a 2.5D object.
 * offsetRatio in [-0.4, 0.4] shifts along the edge around the center (0).
 */
export function getAnchorPort(bounds: Rect, side: PortSide, offsetRatio = 0): PortPoint {
  const clamped = Math.max(-0.4, Math.min(0.4, offsetRatio));
  switch (side) {
    case 'top':
      return { x: bounds.x + bounds.width * (0.5 + clamped), y: bounds.y, side };
    case 'bottom':
      return { x: bounds.x + bounds.width * (0.5 + clamped), y: bounds.y + bounds.height, side };
    case 'left':
      return { x: bounds.x, y: bounds.y + Math.round(bounds.height * 0.42) + 7 + bounds.height * clamped, side };
    case 'right':
      return { x: bounds.x + bounds.width, y: bounds.y + Math.round(bounds.height * 0.42) + 7 + bounds.height * clamped, side };
  }
}

/**
 * Computes evenly distributed boundary ports along a single edge of an object.
 */
export function getMultiAnchorPorts(
  bounds: Rect,
  side: PortSide,
  count: number,
  spread = 0.44
): PortPoint[] {
  if (count <= 1) return [getAnchorPort(bounds, side, 0)];
  const half = Math.min(0.38, spread / 2);
  const ports: PortPoint[] = [];
  for (let i = 0; i < count; i++) {
    const ratio = -half + (2 * half * i) / (count - 1);
    ports.push(getAnchorPort(bounds, side, ratio));
  }
  return ports;
}

export function expandRect(r: Rect, pad: number): Rect {
  return {
    x: r.x - pad,
    y: r.y - pad,
    width: r.width + pad * 2,
    height: r.height + pad * 2,
  };
}

export function rectsOverlap(a: Rect, b: Rect, minGap = 0): boolean {
  return (
    a.x < b.x + b.width + minGap &&
    a.x + a.width + minGap > b.x &&
    a.y < b.y + b.height + minGap &&
    a.y + a.height + minGap > b.y
  );
}

/**
 * Deterministic content-aware text width estimator for Segoe UI / Display / Mono.
 * Used by SmartBadge, SmartConnector, and ObjectShell to size containers before render.
 */
export function measureTextWidth(
  text: string,
  fontSize: number,
  fontWeight = 700,
  letterSpacingEm = 0
): number {
  if (!text) return 0;
  const weightFactor = fontWeight >= 800 ? 1.07 : fontWeight >= 700 ? 1.03 : 1.0;
  let units = 0;
  for (const ch of text) {
    if ('MWGOQ@#%&'.includes(ch)) units += 0.86;
    else if ('ABCDEFHJKLPQRSTUVWXYZ'.includes(ch)) units += 0.68;
    else if ('mw'.includes(ch)) units += 0.78;
    else if ('ilI1!.,|\':; '.includes(ch)) units += 0.34;
    else if ('ftjr-()[]/'.includes(ch)) units += 0.42;
    else units += 0.58;
  }
  const tracking = Math.max(0, text.length - 1) * fontSize * letterSpacingEm;
  return units * fontSize * weightFactor + tracking;
}

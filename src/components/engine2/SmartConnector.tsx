import React from 'react';
import { useCurrentFrame } from 'remotion';
import { TOKENS } from '../../brand/tokens';
import { PortPoint, Rect, expandRect, measureTextWidth, rectsOverlap } from './types';
import { SmartBadgeTone } from './SmartBadge';

const LABEL_TONES: Record<SmartBadgeTone, { bg: string; border: string; text: string }> = {
  cyan: { bg: '#10273D', border: TOKENS.request, text: TOKENS.textPrimary },
  violet: { bg: '#201B44', border: TOKENS.response, text: '#DDD6FE' },
  success: { bg: '#0E2D29', border: TOKENS.success, text: '#A7F3D0' },
  pending: { bg: '#302212', border: TOKENS.pending, text: '#FDE68A' },
  danger: { bg: '#351722', border: TOKENS.danger, text: '#FECACA' },
  neutral: { bg: '#162036', border: TOKENS.border, text: TOKENS.textSecondary },
};

interface SmartConnectorProps {
  id: string;
  from: PortPoint;
  to: PortPoint;
  /** 'orthogonal' (default clean rounded elbow) | 'straight' | 'curved' */
  route?: 'orthogonal' | 'straight' | 'curved';
  /** Optional curve offset when route === 'curved' */
  curveY?: number;
  /** Optional obstacle boxes to route around when using orthogonal */
  obstacles?: Rect[];
  /** 0..1 reveal; <= 0.01 keeps connector completely hidden (no premature lines) */
  revealProgress?: number;
  /** 0..1 directional packet travel; ONLY shown once revealProgress >= 0.95 */
  packetProgress?: number;
  /** Reverse packet direction (e.g., response returning from `to` to `from`) */
  reversePacket?: boolean;
  color?: string;
  dashed?: boolean;
  strokeWidth?: number;
  label?: string;
  labelTone?: SmartBadgeTone;
  labelOffsetY?: number;
  showMismatchX?: boolean;
}

function portOut(pt: PortPoint, dist: number): { x: number; y: number } {
  switch (pt.side) {
    case 'left':
      return { x: pt.x - dist, y: pt.y };
    case 'right':
      return { x: pt.x + dist, y: pt.y };
    case 'top':
      return { x: pt.x, y: pt.y - dist };
    case 'bottom':
      return { x: pt.x, y: pt.y + dist };
  }
}

function segmentHitsRect(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  r: Rect
): boolean {
  // Exact segment/rect intersection (Liang–Barsky) so diagonal routes are not
  // rejected merely because their bounding box overlaps a neighbouring object.
  const dx = x2 - x1;
  const dy = y2 - y1;
  let t0 = 0;
  let t1 = 1;
  const clip = (p: number, q: number) => {
    if (Math.abs(p) < 1e-9) return q > 0;
    const t = q / p;
    if (p < 0) {
      if (t > t1) return false;
      if (t > t0) t0 = t;
    } else {
      if (t < t0) return false;
      if (t < t1) t1 = t;
    }
    return true;
  };
  return (
    clip(-dx, x1 - r.x) &&
    clip(dx, r.x + r.width - x1) &&
    clip(-dy, y1 - r.y) &&
    clip(dy, r.y + r.height - y1) &&
    t1 - t0 > 1e-6
  );
}

function pathHitsAnyObstacle(pts: { x: number; y: number }[], obstacles: Rect[], pad = 16): boolean {
  for (let i = 0; i < pts.length - 1; i++) {
    for (const ob of obstacles) {
      const x1 = pts[i].x, y1 = pts[i].y, x2 = pts[i + 1].x, y2 = pts[i + 1].y;
      const horizontal = Math.abs(y1 - y2) < 0.01;
      const vertical = Math.abs(x1 - x2) < 0.01;
      const expanded = expandRect(ob, pad);
      const hits = horizontal
        ? Math.max(x1, x2) > expanded.x && Math.min(x1, x2) < expanded.x + expanded.width && y1 > expanded.y && y1 < expanded.y + expanded.height
        : vertical
        ? Math.max(y1, y2) > expanded.y && Math.min(y1, y2) < expanded.y + expanded.height && x1 > expanded.x && x1 < expanded.x + expanded.width
        : segmentHitsRect(x1, y1, x2, y2, expanded);
      if (hits) {
        return true;
      }
    }
  }
  return false;
}

function simplifyCollinear(pts: { x: number; y: number }[]): { x: number; y: number }[] {
  if (pts.length <= 2) return pts;
  const out: { x: number; y: number }[] = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const prev = out[out.length - 1];
    const curr = pts[i];
    const next = pts[i + 1];
    const sameX = Math.abs(prev.x - curr.x) < 1 && Math.abs(curr.x - next.x) < 1;
    const sameY = Math.abs(prev.y - curr.y) < 1 && Math.abs(curr.y - next.y) < 1;
    if (!sameX && !sameY) out.push(curr);
  }
  out.push(pts[pts.length - 1]);
  return out;
}

function buildOrthogonalPoints(
  from: PortPoint,
  to: PortPoint,
  obstacles: Rect[] = []
): { x: number; y: number }[] {
  const stub = 18;
  const pStart = portOut(from, stub);
  const pEnd = portOut(to, stub);

  // Filter out obstacles that contain the port stubs (source/target objects) only for stub segments;
  // for interior routing, check all obstacles except we allow the stub to leave/enter the port.
  const horizPorts = from.side === 'left' || from.side === 'right';

  // Straight-line fast path if near-aligned AND obstacle-free (no mid-span jagged kinks)
  if (horizPorts && Math.abs(pEnd.y - pStart.y) <= 12) {
    const direct = [{ x: from.x, y: from.y }, { x: to.x, y: to.y }];
    if (!pathHitsAnyObstacle(direct, obstacles, 10)) {
      return direct;
    }
    // Route around blocking obstacle above or below
    const blockers = obstacles.filter((ob) =>
      segmentHitsRect(pStart.x, pStart.y, pEnd.x, pEnd.y, expandRect(ob, 16))
    );
    if (blockers.length > 0) {
      const topY = Math.min(...blockers.map((b) => b.y)) - 26;
      const botY = Math.max(...blockers.map((b) => b.y + b.height)) + 26;
      const detourY = topY >= 24 && Math.abs(pStart.y - topY) <= Math.abs(botY - pStart.y) ? topY : botY;
      return simplifyCollinear([
        { x: from.x, y: from.y },
        pStart,
        { x: pStart.x, y: detourY },
        { x: pEnd.x, y: detourY },
        pEnd,
        { x: to.x, y: to.y },
      ]);
    }

function pathHitsObstacles(
  pts: { x: number; y: number }[],
  obstacles: Rect[],
  from: PortPoint,
  to: PortPoint,
  pad = 8
): boolean {
  return pts.slice(1, -1).some((point, index) =>
    obstacles.some((obstacle) => {
      // Allow only the first/last object to be touched at its explicit port.
      const isEndpoint = index === 0 || index === pts.length - 3;
      const endpointObstacle = (index === 0 && obstacle === (from as unknown as Rect)) ||
        (index === pts.length - 3 && obstacle === (to as unknown as Rect));
      if (isEndpoint && endpointObstacle) return false;
      return point.x > obstacle.x - pad && point.x < obstacle.x + obstacle.width + pad &&
        point.y > obstacle.y - pad && point.y < obstacle.y + obstacle.height + pad;
    })
  );
}
  }

  if (!horizPorts && Math.abs(pEnd.x - pStart.x) <= 12) {
    const direct = [{ x: from.x, y: from.y }, { x: to.x, y: to.y }];
    if (!pathHitsAnyObstacle(direct, obstacles, 10)) {
      return direct;
    }
    const blockers = obstacles.filter((ob) =>
      segmentHitsRect(pStart.x, pStart.y, pEnd.x, pEnd.y, expandRect(ob, 16))
    );
    if (blockers.length > 0) {
      const leftX = Math.min(...blockers.map((b) => b.x)) - 26;
      const rightX = Math.max(...blockers.map((b) => b.x + b.width)) + 26;
      const detourX = leftX >= 24 && Math.abs(pStart.x - leftX) <= Math.abs(rightX - pStart.x) ? leftX : rightX;
      return simplifyCollinear([
        { x: from.x, y: from.y },
        pStart,
        { x: detourX, y: pStart.y },
        { x: detourX, y: pEnd.y },
        pEnd,
        { x: to.x, y: to.y },
      ]);
    }
  }

  if (horizPorts) {
    let midX = (pStart.x + pEnd.x) * 0.5;
    for (let iter = 0; iter < 4; iter++) {
      let nudged = false;
      for (const ob of obstacles) {
        const exp = expandRect(ob, 18);
        if (segmentHitsRect(midX, pStart.y, midX, pEnd.y, exp)) {
          const leftDist = Math.abs(midX - (exp.x - 10));
          const rightDist = Math.abs(midX - (exp.x + exp.width + 10));
          midX = leftDist < rightDist ? exp.x - 10 : exp.x + exp.width + 10;
          nudged = true;
        }
      }
      if (!nudged) break;
    }

    const candidate = [
      { x: from.x, y: from.y },
      pStart,
      { x: midX, y: pStart.y },
      { x: midX, y: pEnd.y },
      pEnd,
      { x: to.x, y: to.y },
    ];

    // Check if either horizontal leg hits an obstacle
    const leg1Hits = obstacles.filter((ob) =>
      segmentHitsRect(pStart.x, pStart.y, midX, pStart.y, expandRect(ob, 14))
    );
    if (leg1Hits.length > 0) {
      const topY = Math.min(...leg1Hits.map((b) => b.y)) - 24;
      const botY = Math.max(...leg1Hits.map((b) => b.y + b.height)) + 24;
      const detourY = topY >= 24 && Math.abs(pStart.y - topY) <= Math.abs(botY - pStart.y) ? topY : botY;
      return simplifyCollinear([
        { x: from.x, y: from.y },
        pStart,
        { x: pStart.x, y: detourY },
        { x: midX, y: detourY },
        { x: midX, y: pEnd.y },
        pEnd,
        { x: to.x, y: to.y },
      ]);
    }

    return simplifyCollinear(candidate);
  } else {
    let midY = (pStart.y + pEnd.y) * 0.5;
    for (let iter = 0; iter < 4; iter++) {
      let nudged = false;
      for (const ob of obstacles) {
        const exp = expandRect(ob, 18);
        if (segmentHitsRect(pStart.x, midY, pEnd.x, midY, exp)) {
          const topDist = Math.abs(midY - (exp.y - 10));
          const botDist = Math.abs(midY - (exp.y + exp.height + 10));
          midY = topDist < botDist ? exp.y - 10 : exp.y + exp.height + 10;
          nudged = true;
        }
      }
      if (!nudged) break;
    }
    return simplifyCollinear([
      { x: from.x, y: from.y },
      pStart,
      { x: pStart.x, y: midY },
      { x: pEnd.x, y: midY },
      pEnd,
      { x: to.x, y: to.y },
    ]);
  }
}

function pointsToRoundedSvgPath(pts: { x: number; y: number }[], radius = 14): string {
  if (pts.length <= 2) {
    return `M ${pts[0].x} ${pts[0].y} L ${pts[pts.length - 1].x} ${pts[pts.length - 1].y}`;
  }
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length - 1; i++) {
    const p0 = pts[i - 1];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const v1x = p1.x - p0.x;
    const v1y = p1.y - p0.y;
    const v2x = p2.x - p1.x;
    const v2y = p2.y - p1.y;
    const len1 = Math.hypot(v1x, v1y);
    const len2 = Math.hypot(v2x, v2y);
    const r = Math.min(radius, len1 / 2, len2 / 2);
    if (r < 2) {
      d += ` L ${p1.x} ${p1.y}`;
      continue;
    }
    const ax = p1.x - (v1x / len1) * r;
    const ay = p1.y - (v1y / len1) * r;
    const bx = p1.x + (v2x / len2) * r;
    const by = p1.y + (v2y / len2) * r;
    d += ` L ${ax} ${ay} Q ${p1.x} ${p1.y} ${bx} ${by}`;
  }
  const last = pts[pts.length - 1];
  d += ` L ${last.x} ${last.y}`;
  return d;
}

function samplePolyline(pts: { x: number; y: number }[], t: number): { x: number; y: number; angle: number } {
  const clamped = Math.max(0, Math.min(1, t));
  const segs: { x1: number; y1: number; x2: number; y2: number; len: number }[] = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const len = Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
    segs.push({ x1: pts[i].x, y1: pts[i].y, x2: pts[i + 1].x, y2: pts[i + 1].y, len });
    total += len;
  }
  if (total < 1) return { x: pts[0].x, y: pts[0].y, angle: 0 };
  let target = clamped * total;
  for (const s of segs) {
    if (target <= s.len || s === segs[segs.length - 1]) {
      const localT = s.len > 0 ? target / s.len : 0;
      return {
        x: s.x1 + (s.x2 - s.x1) * localT,
        y: s.y1 + (s.y2 - s.y1) * localT,
        angle: Math.atan2(s.y2 - s.y1, s.x2 - s.x1),
      };
    }
    target -= s.len;
  }
  return { x: pts[pts.length - 1].x, y: pts[pts.length - 1].y, angle: 0 };
}

function trimPathEndpoints(pts: { x: number; y: number }[], gap = 14): { x: number; y: number }[] {
  if (pts.length < 2) return pts;
  const out = pts.map((p) => ({ ...p }));
  // Trim start
  const dx0 = out[1].x - out[0].x;
  const dy0 = out[1].y - out[0].y;
  const len0 = Math.hypot(dx0, dy0);
  if (len0 > gap * 2.5) {
    out[0] = { x: out[0].x + (dx0 / len0) * gap, y: out[0].y + (dy0 / len0) * gap };
  }
  // Trim end
  const last = out.length - 1;
  const dx1 = out[last].x - out[last - 1].x;
  const dy1 = out[last].y - out[last - 1].y;
  const len1 = Math.hypot(dx1, dy1);
  if (len1 > gap * 2.5) {
    out[last] = { x: out[last].x - (dx1 / len1) * gap, y: out[last].y - (dy1 / len1) * gap };
  }
  return out;
}

export const SmartConnector: React.FC<SmartConnectorProps> = ({
  id,
  from,
  to,
  route = 'orthogonal',
  curveY = 0,
  obstacles = [],
  revealProgress = 0,
  packetProgress,
  reversePacket = false,
  color = TOKENS.request,
  dashed = false,
  strokeWidth = 3.5,
  label,
  labelTone = 'cyan',
  labelOffsetY = -42,
  showMismatchX = false,
}) => {
  const frame = useCurrentFrame();
  if (revealProgress <= 0.04) return null;

  // Straight and curved routes remain available only when they clear every
  // supplied obstacle; otherwise use the shared orthogonal obstacle router.
  const directPts = route === 'straight'
    ? [{ x: from.x, y: from.y }, { x: to.x, y: to.y }]
    : route === 'curved'
    ? [{ x: from.x, y: from.y }, { x: to.x, y: to.y }]
    : null;
  const endpointObstacles = obstacles.filter((obstacle) =>
    (from.x >= obstacle.x && from.x <= obstacle.x + obstacle.width && from.y >= obstacle.y && from.y <= obstacle.y + obstacle.height) ||
    (to.x >= obstacle.x && to.x <= obstacle.x + obstacle.width && to.y >= obstacle.y && to.y <= obstacle.y + obstacle.height)
  );
  const routingObstacles = obstacles.filter((obstacle) => !endpointObstacles.includes(obstacle));
  const directClear = directPts && !pathHitsAnyObstacle(directPts, routingObstacles, 4);
  const effectiveRoute = directClear ? route : 'orthogonal';
  const rawPts = directClear ? directPts! : buildOrthogonalPoints(from, to, routingObstacles);
  const pts = trimPathEndpoints(rawPts, 14);

  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2 + curveY;
  const d =
    effectiveRoute === 'curved'
      ? `M ${from.x} ${from.y} Q ${midX} ${midY} ${to.x} ${to.y}`
      : pointsToRoundedSvgPath(pts);

  const badgeW = label ? Math.max(112, Math.ceil(measureTextWidth(label, 22, 800) + 34)) : 0;
  const badgeH = 34;

  const normalizeAngleRad = (rad: number) => {
    let a = rad;
    while (a > Math.PI / 2) a -= Math.PI;
    while (a < -Math.PI / 2) a += Math.PI;
    return Math.abs(Math.cos(a)) < 0.25 ? 0 : a;
  };

  // Choose collision-free label position along path, rotated parallel to the line
  const initSample =
    effectiveRoute === 'curved'
      ? { x: 0.25 * from.x + 0.5 * midX + 0.25 * to.x, y: 0.25 * from.y + 0.5 * midY + 0.25 * to.y, angle: Math.atan2(to.y - from.y, to.x - from.x) }
      : samplePolyline(pts, 0.5);
  let labelAngleRad = normalizeAngleRad(initSample.angle);
  let labelCenter = {
    x: initSample.x + (labelOffsetY < 0 ? -1 : 1) * 32 * -Math.sin(labelAngleRad),
    y: initSample.y + (labelOffsetY < 0 ? -1 : 1) * 32 * Math.cos(labelAngleRad),
  };

  if (label && effectiveRoute !== 'curved') {
    const pathSamples: { x: number; y: number }[] = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const n = Math.max(1, Math.ceil(Math.hypot(b.x - a.x, b.y - a.y) / 4));
      for (let k = 0; k <= n; k++) pathSamples.push({ x: a.x + ((b.x - a.x) * k) / n, y: a.y + ((b.y - a.y) * k) / n });
    }
    const LINE_CLEAR = 11;
    const boxClear = (cx: number, cy: number, a: number) => {
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const halfW = Math.abs((badgeW / 2) * ca) + Math.abs((badgeH / 2) * sa);
      const halfH = Math.abs((badgeW / 2) * sa) + Math.abs((badgeH / 2) * ca);
      const box: Rect = { x: cx - halfW, y: cy - halfH, width: halfW * 2, height: halfH * 2 };
      if (box.x < 0 || box.y < 0 || box.x + box.width > 1728 || box.y + box.height > 700) return false;
      const hitLine = pathSamples.some((s) => {
        const dx = s.x - cx;
        const dy = s.y - cy;
        const lx = dx * ca + dy * sa;
        const ly = -dx * sa + dy * ca;
        return Math.abs(lx) < badgeW / 2 + LINE_CLEAR && Math.abs(ly) < badgeH / 2 + LINE_CLEAR;
      });
      if (hitLine) return false;
      if (showMismatchX) {
        const dxM = initSample.x - cx;
        const dyM = initSample.y - cy;
        const lxM = dxM * ca + dyM * sa;
        const lyM = -dxM * sa + dyM * ca;
        if (Math.abs(lxM) < badgeW / 2 + 24 && Math.abs(lyM) < badgeH / 2 + 25) return false;
      }
      return !obstacles.some((ob) => rectsOverlap(box, ob, 8));
    };
    const pref = labelOffsetY >= 0 ? 1 : -1;
    const ts = [0.5, 0.42, 0.58, 0.34, 0.66];
    outer: for (const t of ts) {
      for (const side of [pref, -pref]) {
        for (let mag = 28; mag <= 68; mag += 6) {
          const p = samplePolyline(pts, t);
          const a = normalizeAngleRad(p.angle);
          const nearVertical = Math.abs(Math.cos(p.angle)) < 0.35;
          const nx = -Math.sin(a);
          const ny = Math.cos(a);
          const cx = nearVertical ? p.x + side * (mag + badgeW / 2 - 20) : p.x + side * mag * nx;
          const cy = nearVertical ? p.y : p.y + side * mag * ny;
          if (boxClear(cx, cy, a)) {
            labelCenter = { x: cx, y: cy };
            labelAngleRad = a;
            break outer;
          }
        }
      }
    }
  }

  const labelAngleDeg = (labelAngleRad * 180) / Math.PI;
  // Always center the mismatch X marker at the exact midpoint of the connector path
  const mismatchPos = initSample;

  const tone = LABEL_TONES[labelTone];

  const isReady = revealProgress >= 0.95;
  // Uniform slow pixel speed across ALL connectors regardless of length or clip
  let pathLengthPx = 0;
  if (effectiveRoute === 'curved') {
    const p1 = { x: from.x, y: from.y };
    const p2 = { x: midX, y: midY };
    const p3 = { x: to.x, y: to.y };
    const steps = 12;
    let prev = p1;
    for (let i = 1; i <= steps; i++) {
      const t = i / steps;
      const cur = {
        x: (1 - t) * (1 - t) * p1.x + 2 * (1 - t) * t * p2.x + t * t * p3.x,
        y: (1 - t) * (1 - t) * p1.y + 2 * (1 - t) * t * p2.y + t * t * p3.y,
      };
      pathLengthPx += Math.hypot(cur.x - prev.x, cur.y - prev.y);
      prev = cur;
    }
  } else {
    for (let i = 0; i < pts.length - 1; i++) {
      pathLengthPx += Math.hypot(pts[i + 1].x - pts[i].x, pts[i + 1].y - pts[i].y);
    }
  }
  // Uniform slow speed + phase-locked tiers so parallel/symmetric branches stay synchronized
  const uniformCycleFrames =
    pathLengthPx <= 280 ? 96 : pathLengthPx <= 440 ? 144 : pathLengthPx <= 620 ? 192 : 240;
  const continuousT = (frame % uniformCycleFrames) / uniformCycleFrames;
  const showPacket = isReady && !showMismatchX && packetProgress !== -1;
  const rawPktT = continuousT;
  const pktT = reversePacket ? 1 - rawPktT : rawPktT;
  const pktPos =
    effectiveRoute === 'curved'
      ? {
          x: (1 - pktT) * (1 - pktT) * from.x + 2 * (1 - pktT) * pktT * midX + pktT * pktT * to.x,
          y: (1 - pktT) * (1 - pktT) * from.y + 2 * (1 - pktT) * pktT * midY + pktT * pktT * to.y,
        }
      : samplePolyline(pts, pktT);

  const maskId = `conn-mask-${id}`;

  const qaFrom = effectiveRoute === 'curved' ? from : pts[0];
  const qaTo = effectiveRoute === 'curved' ? to : pts[pts.length - 1];

  return (
    <svg
      width={1728}
      height={700}
      viewBox="0 0 1728 700"
      data-qa-connector={id}
      data-qa-reveal={revealProgress.toFixed(2)}
      data-qa-revealed={isReady ? 'true' : 'false'}
      data-qa-has-packet={showPacket ? 'true' : 'false'}
      data-qa-from={`${Math.round(qaFrom.x)},${Math.round(qaFrom.y)}`}
      data-qa-to={`${Math.round(qaTo.x)},${Math.round(qaTo.y)}`}
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        pointerEvents: 'none',
        zIndex: 8,
        overflow: 'visible',
      }}
    >
      {dashed && (
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse" x={-50} y={-50} width={1828} height={800}>
            <path
              d={d}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth={strokeWidth + 10}
              strokeLinecap="round"
              pathLength={100}
              strokeDasharray="100"
              strokeDashoffset={(1 - revealProgress) * 100}
            />
          </mask>
        </defs>
      )}

      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray={dashed ? '10 8' : '100'}
        pathLength={dashed ? undefined : 100}
        strokeDashoffset={dashed ? undefined : (1 - revealProgress) * 100}
        mask={dashed ? `url(#${maskId})` : undefined}
        opacity={dashed ? 0.85 : 0.92}
      />

      {/* Continuous flowing energy pulse along active connectors */}
      {isReady && !showMismatchX && !dashed && (
        <path
          d={d}
          fill="none"
          stroke="#FFFFFF"
          strokeWidth={Math.max(2, strokeWidth * 0.55)}
          strokeLinecap="round"
          strokeDasharray="10 26"
          strokeDashoffset={reversePacket ? frame * 0.85 : -frame * 0.85}
          opacity={0.42}
        />
      )}

      <circle data-qa-port="from" cx={from.x} cy={from.y} r={4} fill="transparent" />
      <circle data-qa-port="to" cx={to.x} cy={to.y} r={4} fill="transparent" />

      {/* Synchronized glowing packet */}
      {showPacket && (
        <g transform={`translate(${pktPos.x}, ${pktPos.y})`}>
          <circle r={11} fill={color} opacity={0.28} />
          <circle r={6} fill="#FFFFFF" stroke={color} strokeWidth={2.5} />
        </g>
      )}

      {/* Mismatch X marker (offset cleanly from label pill so they never collide) */}
      {showMismatchX && isReady && (
        <g
          data-qa-mismatch-x="true"
          data-qa-x-cx={mismatchPos.x.toFixed(1)}
          data-qa-x-cy={mismatchPos.y.toFixed(1)}
          transform={`translate(${mismatchPos.x}, ${mismatchPos.y})`}
        >
          <circle r={18} fill="#351722" stroke={TOKENS.danger} strokeWidth={2.5} />
          <path d="M -7 -7 L 7 7 M 7 -7 L -7 7" stroke={TOKENS.danger} strokeWidth={3} strokeLinecap="round" />
        </g>
      )}

      {/* Angled compact label pill aligned parallel to the connector */}
      {label && isReady && (
        <g
          data-qa-badge="true"
          data-qa-badge-cx={labelCenter.x.toFixed(1)}
          data-qa-badge-cy={labelCenter.y.toFixed(1)}
          data-qa-badge-w={badgeW}
          data-qa-badge-h={badgeH}
          data-qa-badge-deg={labelAngleDeg.toFixed(2)}
          transform={`translate(${labelCenter.x}, ${labelCenter.y}) rotate(${labelAngleDeg.toFixed(2)})`}
        >
          <rect
            x={-badgeW / 2 - 4}
            y={-badgeH / 2 - 3}
            width={badgeW + 8}
            height={badgeH + 6}
            rx={11}
            fill={TOKENS.canvas}
          />
          <rect
            x={-badgeW / 2}
            y={-badgeH / 2}
            width={badgeW}
            height={badgeH}
            rx={9}
            fill={tone.bg}
            stroke={tone.border}
            strokeWidth={1.8}
          />
          <text
            x={0}
            y={1}
            textAnchor="middle"
            dominantBaseline="middle"
            fill={tone.text}
            fontSize={22}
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

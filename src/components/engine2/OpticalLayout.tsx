import React from 'react';
import { Rect, rectsOverlap } from './types';

export interface OpticalBounds {
  width: number;
  height: number;
}

/**
 * Distributes horizontal columns evenly inside a stage width with consistent spacing.
 */
export function distributeHorizontalColumns(
  widths: number[],
  stageWidth = 1660,
  minGutter = 24
): number[] {
  const totalW = widths.reduce((acc, w) => acc + w, 0);
  const count = widths.length;
  if (count === 0) return [];
  if (count === 1) return [Math.round((stageWidth - widths[0]) / 2)];
  const gap = Math.max(minGutter, Math.floor((stageWidth - totalW) / (count + 1)));
  const used = totalW + gap * (count - 1);
  let cursor = Math.round((stageWidth - used) / 2);
  return widths.map((w) => {
    const x = cursor;
    cursor += w + gap;
    return x;
  });
}

/**
 * Resolves any pairwise collisions among stage Rects by nudging vertically or horizontally
 * while maintaining at least `minGutter` px clearance.
 */
export function resolveStageCollisions(rects: Rect[], minGutter = 24): Rect[] {
  const out = rects.map((r) => ({ ...r }));
  for (let i = 0; i < out.length; i++) {
    for (let j = i + 1; j < out.length; j++) {
      if (rectsOverlap(out[i], out[j], minGutter)) {
        const dyDown = out[i].y + out[i].height + minGutter - out[j].y;
        const dxRight = out[i].x + out[i].width + minGutter - out[j].x;
        if (dyDown <= dxRight && out[j].y + dyDown + out[j].height <= 626) {
          out[j].y += dyDown;
        } else {
          out[j].x += dxRight;
        }
      }
    }
  }
  return out;
}

/**
 * Computes an optical vertical offset inside a stage container so visual weight
 * centers naturally around the canvas optical center rather than riding high.
 */
export function computeOpticalOffsetY(
  contentHeight: number,
  stageHeight = 626,
  opticalBiasPx = 18
): number {
  const mathCenter = (stageHeight - contentHeight) / 2;
  return Math.round(mathCenter + opticalBiasPx);
}

/**
 * Computes an adaptive uniform scale factor so primary objects utilize
 * the target proportion of the available primary stage without crowding.
 */
export function computeAdaptiveScale(
  content: OpticalBounds,
  stage: OpticalBounds = { width: 1728, height: 626 },
  targetFill = 0.84,
  maxScale = 1.28
): number {
  const sx = (stage.width * targetFill) / Math.max(1, content.width);
  const sy = (stage.height * targetFill) / Math.max(1, content.height);
  return Math.min(maxScale, Math.max(0.85, Math.min(sx, sy)));
}

/**
 * Lightweight optical centering & adaptive scaling wrapper for stage compositions.
 * Complements SceneFrame / SceneFrameV1 without replacing them.
 */
export const OpticalStageGroup: React.FC<{
  contentWidth?: number;
  contentHeight?: number;
  stageWidth?: number;
  stageHeight?: number;
  opticalBiasPx?: number;
  scale?: number;
  children: React.ReactNode;
}> = ({
  contentWidth = 1728,
  contentHeight = 520,
  stageWidth = 1728,
  stageHeight = 626,
  opticalBiasPx = 14,
  scale = 1,
  children,
}) => {
  const offsetX = Math.round((stageWidth - contentWidth) / 2);
  const offsetY = computeOpticalOffsetY(contentHeight, stageHeight, opticalBiasPx);

  return (
    <div
      style={{
        position: 'absolute',
        left: offsetX,
        top: offsetY,
        width: contentWidth,
        height: contentHeight,
        transform: `scale(${scale})`,
        transformOrigin: '50% 50%',
      }}
    >
      {children}
    </div>
  );
};

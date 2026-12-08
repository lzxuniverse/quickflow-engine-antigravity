import { interpolate } from 'remotion';
import { VIDEO1_MANIFEST } from '../data/video1Manifest';

export type ManifestClipV1 = (typeof VIDEO1_MANIFEST.clips)[number];
export type ManifestChapterV1 = (typeof VIDEO1_MANIFEST.chapters)[number];

export const V1_FPS = VIDEO1_MANIFEST.fps;

export function getClipByIdV1(clipId: string): ManifestClipV1 {
  const found = VIDEO1_MANIFEST.clips.find((c) => c.id === clipId);
  if (!found) {
    throw new Error(`Unknown Video1 clip ID: ${clipId}`);
  }
  return found;
}

export function getChapterByNameV1(chapterName: string): ManifestChapterV1 {
  const found = VIDEO1_MANIFEST.chapters.find((ch) => ch.chapter === chapterName);
  if (!found) {
    throw new Error(`Unknown Video1 chapter: ${chapterName}`);
  }
  return found;
}

export function getChapterClipsV1(chapterName: string): ManifestClipV1[] {
  return VIDEO1_MANIFEST.clips.filter((c) => c.chapter === chapterName);
}

/**
 * Resolve exact clip-local frame for a verified phrase cue.
 * eventFrame = audioStartFrame + round(cueSec * fps)
 */
export function getCueFrameV1(clip: ManifestClipV1, cueId: string): number {
  const audioStartFrame = Math.round(clip.leadInSec * V1_FPS);
  const cue = clip.cues.find((c) => c.id === cueId);
  if (!cue || cue.atSec === null) {
    throw new Error(`Missing measured Video1 cue: ${clip.id}.${cueId}`);
  }
  return audioStartFrame + Math.round(cue.atSec * V1_FPS);
}

/**
 * Smooth 0 -> 1 progress starting at a verified cue frame over durationFrames.
 */
export function progressFromCueV1(
  localFrame: number,
  clip: ManifestClipV1,
  cueId: string,
  durationFrames = 14
): number {
  const start = getCueFrameV1(clip, cueId);
  return interpolate(localFrame, [start, start + durationFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}

/**
 * Deterministic packet progress synchronized to a narration cue.
 * Returns undefined until the cue's connector draw completes (start + drawDurationFrames),
 * preventing premature packets before narration cues.
 */
export function cuePacketProgressV1(
  localFrame: number,
  clip: ManifestClipV1,
  cueId: string,
  drawDurationFrames = 14,
  cycleFrames = 36
): number | undefined {
  const readyFrame = getCueFrameV1(clip, cueId) + drawDurationFrames;
  if (localFrame < readyFrame) return undefined;
  return ((localFrame - readyFrame) % cycleFrames) / cycleFrames;
}

/**
 * Returns true only once localFrame reaches the verified cue frame (+ optional offset).
 */
export function isCueActiveV1(
  localFrame: number,
  clip: ManifestClipV1,
  cueId: string,
  offsetFrames = 0
): boolean {
  return localFrame >= getCueFrameV1(clip, cueId) + offsetFrames;
}

/**
 * Given a chapter-local frame, returns the active clip and its clip-local frame.
 */
export function resolveActiveClipInChapterV1(
  clips: ManifestClipV1[],
  chapterLocalFrame: number
): { clip: ManifestClipV1; clipIndex: number; localFrame: number } {
  let cursor = 0;
  for (let i = 0; i < clips.length; i++) {
    const c = clips[i];
    if (chapterLocalFrame < cursor + c.durationFrames || i === clips.length - 1) {
      return {
        clip: c,
        clipIndex: i,
        localFrame: Math.max(0, chapterLocalFrame - cursor),
      };
    }
    cursor += c.durationFrames;
  }
  return { clip: clips[0], clipIndex: 0, localFrame: 0 };
}

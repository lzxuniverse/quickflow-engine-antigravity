import { interpolate } from 'remotion';
import { VIDEO42_MANIFEST } from '../data/video42Manifest';

export type ManifestClip = (typeof VIDEO42_MANIFEST.clips)[number];
export type ManifestChapter = (typeof VIDEO42_MANIFEST.chapters)[number];

export const V42_FPS = VIDEO42_MANIFEST.fps;

export function getClipById(clipId: string): ManifestClip {
  const found = VIDEO42_MANIFEST.clips.find((c) => c.id === clipId);
  if (!found) {
    throw new Error(`Unknown Video42 clip ID: ${clipId}`);
  }
  return found;
}

export function getChapterByName(chapterName: string): ManifestChapter {
  const found = VIDEO42_MANIFEST.chapters.find((ch) => ch.chapter === chapterName);
  if (!found) {
    throw new Error(`Unknown Video42 chapter: ${chapterName}`);
  }
  return found;
}

export function getChapterClips(chapterName: string): ManifestClip[] {
  return VIDEO42_MANIFEST.clips.filter((c) => c.chapter === chapterName);
}

/**
 * Resolve exact clip-local frame for a verified phrase cue.
 * eventFrame = audioStartFrame + round(cueSec * fps)
 */
export function getCueFrame(clip: ManifestClip, cueId: string): number {
  const audioStartFrame = Math.round(clip.leadInSec * V42_FPS);
  const cue = clip.cues.find((c) => c.id === cueId);
  if (!cue || cue.atSec === null) {
    throw new Error(`Missing measured Video42 cue: ${clip.id}.${cueId}`);
  }
  return audioStartFrame + Math.round(cue.atSec * V42_FPS);
}

/**
 * Smooth 0 -> 1 progress starting at a verified cue frame over durationFrames.
 */
export function progressFromCue(
  localFrame: number,
  clip: ManifestClip,
  cueId: string,
  durationFrames = 18
): number {
  const start = getCueFrame(clip, cueId);
  return interpolate(localFrame, [start, start + durationFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}

/**
 * Linear 0 -> 1 travel progress from startFrame over durationFrames.
 */
export function travelProgress(
  localFrame: number,
  startFrame: number,
  durationFrames = 26
): number {
  return interpolate(localFrame, [startFrame, startFrame + durationFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}

/**
 * Returns the currently active measured caption text for a clip-local frame.
 */
export function getActiveCaption(clip: ManifestClip, localFrame: number): string | null {
  const audioTimeSec = localFrame / V42_FPS - clip.leadInSec;
  if (audioTimeSec < -0.05 || audioTimeSec > clip.audioDurationSec + 0.12) {
    return null;
  }
  for (const seg of clip.captions) {
    if (audioTimeSec >= seg.startSec - 0.04 && audioTimeSec <= seg.endSec + 0.12) {
      return seg.text;
    }
  }
  return null;
}

/**
 * Given a chapter-local frame, returns the active clip and its clip-local frame.
 */
export function resolveActiveClipInChapter(
  clips: ManifestClip[],
  chapterLocalFrame: number
): { clip: ManifestClip; clipIndex: number; localFrame: number } {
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

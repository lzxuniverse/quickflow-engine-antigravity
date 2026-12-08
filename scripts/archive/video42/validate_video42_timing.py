import json
import hashlib
import math
import re
import wave
from pathlib import Path

ROOT = Path(r"E:\Media\remotion-quickflow")
MANIFEST_PATH = ROOT / "public" / "video42" / "manifest.json"
OUT_DIR = ROOT / "out"


def fmt_srt_time(sec: float) -> str:
    ms = int(round(max(0.0, sec) * 1000))
    hrs = ms // 3_600_000
    ms %= 3_600_000
    mins = ms // 60_000
    ms %= 60_000
    secs = ms // 1000
    ms %= 1000
    return f"{hrs:02d}:{mins:02d}:{secs:02d},{ms:03d}"


def fmt_yt_time(sec: float) -> str:
    total = int(round(max(0.0, sec)))
    mins = total // 60
    secs = total % 60
    return f"{mins:02d}:{secs:02d}"


def wrap_caption(text: str) -> str:
    # Preserve every word and measured interval. Two balanced lines avoid
    # platform-dependent long-line wrapping; >42 columns remain review flags.
    words = text.split()
    if len(text) <= 42 or len(words) < 2:
        return text
    protected = [m.span() for m in re.finditer(r'(?:two thousand four hundred dollars|twenty-four hundred dollars|invoice forty ninety-two|thirty.minute|two PM|Google Drive|Streamable HTTP|JSON.RPC)', text, re.IGNORECASE)]
    candidates = [i for i in range(1, len(words)) if not any(a < len(' '.join(words[:i])) + 1 < b for a, b in protected)]
    if not candidates:
        candidates = list(range(1, len(words)))
    fitting = [i for i in candidates if max(len(' '.join(words[:i])), len(' '.join(words[i:]))) <= 42]
    candidates = fitting or candidates
    linkers = {'a', 'an', 'the', 'to', 'for', 'of', 'in', 'on', 'and', 'or', 'not', 'two'}
    def cost(i):
        left, right = ' '.join(words[:i]), ' '.join(words[i:])
        return max(len(left), len(right)) + (12 if words[i-1].lower().strip(',.') in linkers else 0)
    split = min(candidates, key=cost)
    return " ".join(words[:split]) + "\n" + " ".join(words[split:])


def main():
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    fps = manifest["fps"]
    clips = manifest["clips"]

    errors = []
    unverified_cues = []
    total_words = 0

    mirror_path = ROOT / 'src' / 'data' / 'video42Manifest.ts'
    mirror_match = re.search(r'export const VIDEO42_MANIFEST\s*=\s*([\s\S]+)\s+as const;', mirror_path.read_text(encoding='utf-8'))
    if not mirror_match or json.loads(mirror_match.group(1)) != manifest:
        errors.append('TypeScript manifest differs from public/video42/manifest.json')
    if (manifest['width'], manifest['height'], fps) != (1920, 1080, 30):
        errors.append('Video42 must be 1920x1080 at 30 FPS')
    if manifest['endScreenFrames'] != 270:
        errors.append('End screen must be a separate 270 frames')

    if clips[0]['startFrame'] != 0:
        errors.append('Timeline must start at frame zero')
    if clips[-1]['endFrame'] != manifest['narrationEndFrame'] or manifest['totalFrames'] != manifest['narrationEndFrame'] + manifest['endScreenFrames']:
        errors.append('Narration/end-screen timeline does not agree')
    if abs(manifest['totalDurationSec'] - manifest['totalFrames'] / fps) > .001:
        errors.append('Runtime differs from integer timeline')

    for idx, clip in enumerate(clips):
        cid = clip["id"]
        dur = clip["audioDurationSec"]
        if dur is None or dur <= 0:
            errors.append(f"{cid}: missing or non-positive audioDurationSec")

        wav_path = ROOT / "public" / clip["src"]
        if not wav_path.exists():
            errors.append(f"{cid}: missing WAV file {wav_path}")
        else:
            with wave.open(str(wav_path), 'rb') as audio:
                actual_duration = audio.getnframes() / audio.getframerate()
                if abs(actual_duration - dur) > 1 / fps:
                    errors.append(f'{cid}: WAV duration differs from manifest')
                if audio.getframerate() != 48000 or audio.getnchannels() != 2:
                    errors.append(f'{cid}: narration must be 48kHz stereo')

        previous_caption_end = -1.0
        for caption in clip['captions']:
            if not (0 <= caption['startSec'] < caption['endSec'] <= dur + .05):
                errors.append(f'{cid}: invalid caption interval')
            if caption['startSec'] < previous_caption_end - .01:
                errors.append(f'{cid}: overlapping caption intervals')
            previous_caption_end = caption['endSec']
            if re.search(r'\bM\s+C\s+P\b', caption['text']):
                errors.append(f'{cid}: pronunciation alias leaked into captions')

        if ' '.join(seg['text'] for seg in clip['captions']) != ' '.join(clip['text'].split()):
            errors.append(f'{cid}: captions do not cover the exact clean script')
        if wav_path.exists() and hashlib.sha256(wav_path.read_bytes()).hexdigest()[:16] != clip['audioHash']:
            errors.append(f'{cid}: audio hash is stale')
        if clip['endFrame'] - clip['startFrame'] != clip['durationFrames']:
            errors.append(f'{cid}: clip frame span mismatch')
        if clip['durationFrames'] != math.ceil((clip['leadInSec'] + dur + clip['tailHoldSec']) * fps):
            errors.append(f'{cid}: lead/audio/tail frame formula mismatch')
        total_words += len(clip["text"].split())

        prev_t = -1.0
        for cue in clip["cues"]:
            if not cue["verified"] or cue["atSec"] is None:
                unverified_cues.append(f"{cid}.{cue['id']} ('{cue['phrase']}')")
            else:
                if cue["atSec"] < 0 or cue["atSec"] > dur:
                    errors.append(f"{cid}.{cue['id']}: cue time {cue['atSec']}s outside [0, {dur}]")
                if cue["atSec"] < prev_t:
                    errors.append(
                        f"{cid}.{cue['id']}: cue out of chronological order ({cue['atSec']}s < {prev_t}s)"
                    )
                prev_t = cue["atSec"]

        if idx > 0:
            prev = clips[idx - 1]
            if clip["startFrame"] != prev["endFrame"]:
                errors.append(f"{cid}: frame gap/overlap with previous clip")
            # Rule 6 Anti-Dead-Air check: intra-chapter pauses <= 0.55s
            if clip["chapter"] == prev["chapter"]:
                gap_sec = prev["tailHoldSec"] + clip["leadInSec"]
                if gap_sec > 0.55:
                    errors.append(f"{cid}: intra-chapter pause {gap_sec:.2f}s exceeds 0.55s limit")

    # Rule 1 Chapter Eyebrow Guard: sequential CHAPTER 01..09
    non_prologue = [ch["chapter"] for ch in manifest["chapters"] if ch["chapter"] != "PROLOGUE"]
    for i, ch_name in enumerate(non_prologue, start=1):
        expected = f"CHAPTER {i:02d}"
        if ch_name != expected:
            errors.append(f"Invalid chapter eyebrow '{ch_name}', expected '{expected}'")

    for ch in manifest['chapters']:
        members = [c for c in clips if c['chapter'] == ch['chapter']]
        if not members or ch['clipIds'] != [c['id'] for c in members] or ch['startFrame'] != members[0]['startFrame'] or ch['endFrame'] != members[-1]['endFrame'] or ch['durationFrames'] != ch['endFrame'] - ch['startFrame']:
            errors.append(f"{ch['chapter']}: chapter membership/offset mismatch")

    # Generate SRT captions from measured WordBoundary segments
    srt_lines = []
    srt_idx = 1
    for clip in clips:
        clip_start_sec = (clip["startFrame"] + math.floor(clip["leadInSec"] * fps + .5)) / fps
        for seg in clip["captions"]:
            s = clip_start_sec + seg["startSec"]
            e = clip_start_sec + seg["endSec"]
            srt_lines.append(f"{srt_idx}")
            srt_lines.append(f"{fmt_srt_time(s)} --> {fmt_srt_time(e)}")
            srt_lines.append(wrap_caption(seg["text"]))
            srt_lines.append("")
            srt_idx += 1

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    srt_path = OUT_DIR / "Video42-Captions.en.srt"
    srt_path.write_text("\n".join(srt_lines), encoding="utf-8")

    # Standalone previews use the same captions with chapter-local zero.
    caption_exports = []
    for chapter_index, ch in enumerate(manifest['chapters']):
        local_lines = []
        number = 1
        for clip in clips:
            if clip['chapter'] != ch['chapter']:
                continue
            offset = (clip['startFrame'] - ch['startFrame'] + math.floor(clip['leadInSec'] * fps + .5)) / fps
            for seg in clip['captions']:
                local_lines.extend([str(number), f"{fmt_srt_time(offset + seg['startSec'])} --> {fmt_srt_time(offset + seg['endSec'])}", wrap_caption(seg['text']), ''])
                number += 1
        name = 'Prologue' if chapter_index == 0 else f'Chapter{chapter_index:02d}'
        local_path = OUT_DIR / f'Video42-{name}-Captions.en.srt'
        local_path.write_text('\n'.join(local_lines), encoding='utf-8')
        caption_exports.append({'chapter': ch['chapter'], 'path': str(local_path.relative_to(ROOT)), 'cues': number - 1, 'globalOffsetFrames': ch['startFrame'], 'sha256': hashlib.sha256(local_path.read_bytes()).hexdigest()})
    (OUT_DIR / 'Video42-Caption-Index.json').write_text(json.dumps({'rounding': 'Math.round(leadInSec*fps), matching SceneFrame; measured segment seconds retained', 'chapters': caption_exports}, indent=2), encoding='utf-8')

    # Generate YouTube chapters from measured chapter boundaries
    chap_lines = []
    for ch in manifest["chapters"]:
        chap_lines.append(f"{fmt_yt_time(ch['startSec'])} {ch['title']}")
    chap_path = OUT_DIR / "video42-chapters.txt"
    chap_path.write_text("\n".join(chap_lines) + "\n", encoding="utf-8")

    narration_sec = sum(c["audioDurationSec"] for c in clips)
    total_sec = manifest["totalDurationSec"]
    avg_wpm = (total_words / narration_sec) * 60.0 if narration_sec > 0 else 0.0

    print("=== VIDEO #42 TIMING & CUE VALIDATION ===")
    print(f"Clips: {len(clips)} | Words: {total_words} | Avg WPM: {avg_wpm:.1f}")
    print(f"Pure narration: {narration_sec:.2f}s | Full runtime (+holds +endscreen): {total_sec:.2f}s ({fmt_yt_time(total_sec)})")
    print(f"SRT segments written: {srt_idx - 1} -> {srt_path}")
    print(f"Chapters written -> {chap_path}")
    print("\nChapters:")
    for line in chap_lines:
        print("  ", line)

    if unverified_cues:
        errors.append(f'{len(unverified_cues)} phrase cues are unverified')
        print("\nUNVERIFIED CUES:")
        for u in unverified_cues:
            print("  -", u)
    else:
        print("\nAll phrase cues marked verified in the measured manifest; WAV duration and TS mirror checked.")

    if errors:
        print("\nERRORS:")
        for e in errors:
            print("  !", e)
        raise SystemExit(1)


if __name__ == "__main__":
    main()

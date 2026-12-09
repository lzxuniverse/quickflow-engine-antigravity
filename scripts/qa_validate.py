"""
QuickFlow Engine 2.0 — Episode-Independent Audio, Timing & SRT QA Validator
Reuses project-local FFmpeg/FFprobe and manifest/SRT validation logic for any episode N.
"""

import argparse
import hashlib
import json
import math
import re
import shutil
import subprocess
import sys
import wave
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
TOOLS_FFMPEG = ROOT / ".tools" / "ffmpeg" / "ffmpeg.exe"
TOOLS_FFPROBE = ROOT / ".tools" / "ffmpeg" / "ffprobe.exe"


def resolve_bin(preferred: Path, name: str) -> str:
    if preferred.exists():
        return str(preferred)
    found = shutil.which(name)
    if found:
        return found
    raise FileNotFoundError(f"Could not locate {name} at {preferred} or on PATH.")


def parse_srt(text: str) -> list[dict]:
    def seconds(token: str) -> float:
        h, m, s, ms = map(int, re.split(r"[:,]", token))
        return h * 3600 + m * 60 + s + ms / 1000.0

    records = []
    previous_end = 0.0
    stripped = text.strip()
    if not stripped:
        raise AssertionError("SRT file is empty")
    for expected, block in enumerate(re.split(r"\n\s*\n", stripped), 1):
        lines = block.splitlines()
        if len(lines) < 3:
            raise AssertionError(f"Malformed SRT block #{expected}")
        if int(lines[0]) != expected:
            raise AssertionError(f"SRT index {lines[0]} != expected {expected}")
        match = re.fullmatch(
            r"(\d{2}:\d{2}:\d{2},\d{3}) --> (\d{2}:\d{2}:\d{2},\d{3})", lines[1]
        )
        if not match:
            raise AssertionError(f"Invalid SRT timestamp at block #{expected}")
        start, end = map(seconds, match.groups())
        if start < previous_end - 0.001 or end <= start:
            raise AssertionError(f"Invalid/overlapping SRT interval at block #{expected}")
        caption = "\n".join(lines[2:])
        if not caption:
            raise AssertionError(f"Empty caption at block #{expected}")
        if re.search(r"\bM\s+C\s+P\b", caption):
            raise AssertionError(f"Leaked TTS alias in SRT block #{expected}")
        records.append({"index": expected, "start": start, "end": end, "text": caption})
        previous_end = end
    return records


def measure_ebur128(ffmpeg: str, path: Path) -> dict:
    cmd = [
        ffmpeg,
        "-hide_banner",
        "-nostats",
        "-i",
        str(path),
        "-af",
        "ebur128=peak=true",
        "-f",
        "null",
        "-",
    ]
    res = subprocess.run(cmd, capture_output=True, text=True, timeout=15)
    if res.returncode != 0:
        return {"error": res.stderr.strip()[:200]}
    lufs_m = re.search(r"Integrated loudness:\s+I:\s+([-\d.]+)\s+LUFS", res.stderr)
    tp_m = re.search(r"True peak:\s+Peak:\s+([-\d.]+)\s+dBFS", res.stderr)
    return {
        "integratedLufs": float(lufs_m.group(1)) if lufs_m else None,
        "truePeakDbfs": float(tp_m.group(1)) if tp_m else None,
    }


def validate_episode(video_num: int, skip_audio: bool = False, min_duration_sec: float = 480.0) -> dict:
    manifest_path = ROOT / "public" / f"video{video_num}" / "manifest.json"
    if not manifest_path.exists():
        return {
            "status": "BLOCKED",
            "error": f"Manifest not found: {manifest_path.relative_to(ROOT)}",
        }

    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    fps = manifest.get("fps", 30)
    clips = manifest.get("clips", [])
    errors = []
    warnings = []

    # 1. Manifest & TS mirror integrity
    ts_mirror_path = ROOT / "src" / "data" / f"video{video_num}Manifest.ts"
    ts_mirror_ok = False
    if ts_mirror_path.exists():
        ts_text = ts_mirror_path.read_text(encoding="utf-8")
        mirror_match = re.search(
            rf"export const VIDEO{video_num}_MANIFEST\s*=\s*([\s\S]+?)\s+as const;",
            ts_text,
        )
        if mirror_match and json.loads(mirror_match.group(1)) == manifest:
            ts_mirror_ok = True
        else:
            errors.append(
                {
                    "domain": "manifest",
                    "file": str(ts_mirror_path.relative_to(ROOT)),
                    "message": "TypeScript manifest differs from manifest.json",
                }
            )
    else:
        warnings.append(
            {
                "domain": "manifest",
                "file": str(ts_mirror_path.relative_to(ROOT)),
                "message": "TS manifest mirror not found",
            }
        )

    if (manifest.get("width"), manifest.get("height"), fps) != (1920, 1080, 30):
        errors.append(
            {
                "domain": "composition",
                "message": f"Expected 1920x1080@30fps, got {manifest.get('width')}x{manifest.get('height')}@{fps}fps",
            }
        )
    if manifest.get("endScreenFrames") != 270:
        errors.append(
            {
                "domain": "timeline",
                "message": f"endScreenFrames={manifest.get('endScreenFrames')} (expected 270)",
            }
        )
    if not clips:
        errors.append({"domain": "timeline", "message": "No clips in manifest"})
    else:
        if clips[0].get("startFrame") != 0:
            errors.append({"domain": "timeline", "message": "Timeline does not start at frame 0"})
        if (
            clips[-1].get("endFrame") != manifest.get("narrationEndFrame")
            or manifest.get("totalFrames")
            != manifest.get("narrationEndFrame", 0) + manifest.get("endScreenFrames", 0)
        ):
            errors.append(
                {
                    "domain": "timeline",
                    "message": "narrationEndFrame / endScreenFrames / totalFrames mismatch",
                }
            )
        if abs(manifest.get("totalDurationSec", 0) - manifest.get("totalFrames", 0) / fps) > 0.001:
            errors.append({"domain": "timeline", "message": "totalDurationSec differs from integer timeline"})
        total_sec = manifest.get("totalFrames", 0) / fps
        if min_duration_sec > 0 and total_sec <= min_duration_sec:
            errors.append(
                {
                    "domain": "timeline",
                    "message": f"Duration {total_sec:.2f}s ({total_sec / 60:.2f}m) fails mandatory > {min_duration_sec:.0f}s (8-minute) duration gate",
                }
            )

    # 2. Asset existence & WAV duration/format
    missing_assets = []
    wav_targets = []
    for clip in clips:
        cid = clip["id"]
        dur = clip.get("audioDurationSec")
        if dur is None or dur <= 0:
            errors.append({"domain": "audio", "clipId": cid, "message": "Missing/non-positive audioDurationSec"})
        wav_path = ROOT / "public" / clip["src"]
        if not wav_path.exists():
            missing_assets.append(clip["src"])
            errors.append({"domain": "assets", "clipId": cid, "file": f"public/{clip['src']}", "message": "Missing WAV"})
        else:
            try:
                with wave.open(str(wav_path), "rb") as audio:
                    actual_dur = audio.getnframes() / audio.getframerate()
                    if dur and abs(actual_dur - dur) > 1.0 / fps:
                        errors.append(
                            {
                                "domain": "audio",
                                "clipId": cid,
                                "message": f"WAV duration {actual_dur:.3f}s differs from manifest {dur:.3f}s",
                            }
                        )
                    if audio.getframerate() != 48000 or audio.getnchannels() != 2:
                        errors.append(
                            {
                                "domain": "audio",
                                "clipId": cid,
                                "message": f"Expected 48kHz stereo, got {audio.getframerate()}Hz/{audio.getnchannels()}ch",
                            }
                        )
                wav_targets.append((cid, wav_path))
                lead_frames = round(clip.get("leadInSec", 0) * fps)
                speech_frames = int(-(-actual_dur * fps // 1))
                if lead_frames + speech_frames > clip.get("durationFrames", 0):
                    errors.append(
                        {
                            "domain": "audio",
                            "clipId": cid,
                            "message": f"Speech {lead_frames}+{speech_frames}f exceeds durationFrames {clip.get('durationFrames')} (overlaps next clip)",
                        }
                    )
            except Exception as exc:
                errors.append({"domain": "audio", "clipId": cid, "message": f"WAV read error: {exc}"})

    # 2b. Timeline-wide sequential narration non-overlap & SFX bleed check
    cursor_f = 0
    for clip in clips:
        cid = clip["id"]
        sf, ef, df = clip.get("startFrame"), clip.get("endFrame"), clip.get("durationFrames")
        if sf != cursor_f or ef != sf + df:
            errors.append(
                {
                    "domain": "audio",
                    "clipId": cid,
                    "message": f"Clip timeline overlap/gap: start={sf}, end={ef}, dur={df}, expectedStart={cursor_f}",
                }
            )
            break
        cursor_f = ef

    for sf_path in sorted((ROOT / "src" / "components").glob(f"video{video_num}/SceneFrame*.tsx")):
        sf_src = sf_path.read_text(encoding="utf-8")
        if "sfx_armor_chapter_lock" in sf_src and "idx === 0 ? Math.max(10" not in sf_src:
            errors.append(
                {
                    "domain": "audio",
                    "file": str(sf_path.relative_to(ROOT)),
                    "message": "Chapter lock SFX overlaps clip 0 narration (must finish before narration startFrame)",
                }
            )
        if re.search(r"boundaryFrame\s*-\s*4\)\}\s*durationInFrames=\{10\}", sf_src):
            errors.append(
                {
                    "domain": "audio",
                    "file": str(sf_path.relative_to(ROOT)),
                    "message": "Clip snap SFX at boundaryFrame - 4 (10f) bleeds into next clip narration",
                }
            )

    sfx_map = manifest.get("sfx", {})
    endscreen_bed_path = None
    for sfx_key, sfx_rel in sfx_map.items():
        sfx_path = ROOT / "public" / sfx_rel
        if not sfx_path.exists():
            missing_assets.append(sfx_rel)
            errors.append({"domain": "assets", "file": f"public/{sfx_rel}", "message": f"Missing SFX ({sfx_key})"})
        elif "endscreen" in sfx_key.lower() or "endscreen" in sfx_rel.lower():
            endscreen_bed_path = sfx_path
    if not endscreen_bed_path:
        fallback_bed = ROOT / "public" / f"video{video_num}" / "sfx" / "sfx_endscreen_bed.wav"
        if fallback_bed.exists():
            endscreen_bed_path = fallback_bed

    # 3. Audio loudness & true peak (technical metering only)
    audio_metrics = {
        "status": "NOT_CHECKED" if skip_audio else "PASS",
        "perceptualAudition": "NOT_CHECKED (technical FFmpeg/FFprobe metering only; not perceptual listening)",
        "clipCount": len(wav_targets),
        "maxTruePeakDbfs": None,
        "lufsRange": None,
        "endScreenBed": None,
        "clipOutliers": [],
    }
    if not skip_audio:
        try:
            ffmpeg = resolve_bin(TOOLS_FFMPEG, "ffmpeg")
            with ThreadPoolExecutor(max_workers=4) as pool:
                futures = {cid: pool.submit(measure_ebur128, ffmpeg, p) for cid, p in wav_targets}
                bed_future = pool.submit(measure_ebur128, ffmpeg, endscreen_bed_path) if endscreen_bed_path else None

                lufs_vals = []
                tp_vals = []
                for cid, fut in futures.items():
                    m = fut.result()
                    if "error" in m:
                        errors.append({"domain": "audio", "clipId": cid, "message": m["error"]})
                        continue
                    if m["integratedLufs"] is not None:
                        lufs_vals.append(m["integratedLufs"])
                    if m["truePeakDbfs"] is not None:
                        tp_vals.append(m["truePeakDbfs"])
                        if m["truePeakDbfs"] > -1.0:
                            errors.append(
                                {
                                    "domain": "audio",
                                    "clipId": cid,
                                    "message": f"True peak {m['truePeakDbfs']} dBTP exceeds -1.0 dBTP",
                                }
                            )
                if lufs_vals:
                    audio_metrics["lufsRange"] = [round(min(lufs_vals), 2), round(max(lufs_vals), 2)]
                if tp_vals:
                    audio_metrics["maxTruePeakDbfs"] = round(max(tp_vals), 2)

                if bed_future:
                    bm = bed_future.result()
                    audio_metrics["endScreenBed"] = bm
                    if bm.get("integratedLufs") is not None and not (-28.5 <= bm["integratedLufs"] <= -25.5):
                        warnings.append(
                            {
                                "domain": "audio",
                                "message": f"EndScreen bed {bm['integratedLufs']} LUFS outside -28 to -26 LUFS target",
                            }
                        )
                    if bm.get("truePeakDbfs") is not None and bm["truePeakDbfs"] > -1.0:
                        errors.append(
                            {
                                "domain": "audio",
                                "message": f"EndScreen bed true peak {bm['truePeakDbfs']} dBTP > -1.0 dBTP",
                            }
                        )
        except Exception as exc:
            audio_metrics["status"] = "BLOCKED"
            audio_metrics["error"] = str(exc)

    # 4. Subtitle integrity and timing
    srt_path = ROOT / "out" / f"Video{video_num}-Captions.en.srt"
    srt_result = {"status": "NOT_CHECKED", "file": str(srt_path.relative_to(ROOT))}
    if not srt_path.exists():
        srt_result["status"] = "FAIL"
        errors.append({"domain": "subtitles", "file": srt_result["file"], "message": "SRT file missing"})
    else:
        try:
            import math
            raw_bytes = srt_path.read_bytes()
            captions = parse_srt(raw_bytes.decode("utf-8-sig"))
            expected = []
            for clip in clips:
                clip_start_sec = (clip["startFrame"] + math.floor(clip["leadInSec"] * fps + 0.5)) / fps
                for seg in clip.get("captions", []):
                    expected.append((
                        clip_start_sec + seg["startSec"],
                        clip_start_sec + seg["endSec"],
                        seg["text"],
                        clip["id"],
                    ))
            if len(captions) != len(expected):
                errors.append(
                    {
                        "domain": "subtitles",
                        "file": srt_result["file"],
                        "message": f"SRT has {len(captions)} cues, manifest expects {len(expected)}",
                    }
                )
            else:
                mismatches = 0
                for actual, (exp_start, exp_end, exp_text, cid) in zip(captions, expected):
                    if abs(actual["start"] - exp_start) > 0.002 or abs(actual["end"] - exp_end) > 0.002:
                        mismatches += 1
                        if mismatches <= 5:
                            errors.append(
                                {
                                    "domain": "subtitles",
                                    "clipId": cid,
                                    "message": f"SRT cue #{actual['index']} timing mismatch",
                                }
                            )
                    if actual["text"].replace("\n", " ") != exp_text.replace("\n", " "):
                        mismatches += 1
                        if mismatches <= 5:
                            errors.append(
                                {
                                    "domain": "subtitles",
                                    "clipId": cid,
                                    "message": f"SRT cue #{actual['index']} text mismatch",
                                }
                            )
            review_flags = [
                {
                    "index": s["index"],
                    "dur": round(s["end"] - s["start"], 2),
                    "cps": round(len(s["text"]) / max(0.01, s["end"] - s["start"]), 1),
                    "maxLine": max(map(len, s["text"].splitlines())),
                }
                for s in captions
                if (s["end"] - s["start"]) > 7.0
                or (len(s["text"]) / max(0.01, s["end"] - s["start"])) > 20.0
                or max(map(len, s["text"].splitlines())) > 42
                or len(s["text"].splitlines()) > 2
            ]
            srt_result.update(
                {
                    "status": "FAIL" if any(e["domain"] == "subtitles" for e in errors) else "PASS",
                    "segments": len(captions),
                    "sha256": hashlib.sha256(raw_bytes).hexdigest()[:16],
                    "heuristicFlagCount": len(review_flags),
                    "heuristicFlagsSample": review_flags[:5],
                }
            )
        except Exception as exc:
            srt_result["status"] = "FAIL"
            errors.append({"domain": "subtitles", "file": srt_result["file"], "message": str(exc)})

    if any(e["domain"] == "audio" for e in errors) and audio_metrics["status"] == "PASS":
        audio_metrics["status"] = "FAIL"

    # 5. Opening Hook Audio Onset Check (enforced for video >= 2; informational for historical video 1)
    opening_hook = {"clip0Id": None, "leadInSec": None, "leadingSilenceSec": None, "status": "NOT_CHECKED"}
    if clips:
        c0 = clips[0]
        c0_lead = float(c0.get("leadInSec", 0) or 0)
        c0_wav = ROOT / "public" / c0["src"]
        leading_s = None
        if not skip_audio and c0_wav.exists():
            try:
                ffmpeg_bin = resolve_bin(TOOLS_FFMPEG, "ffmpeg")
                det = subprocess.run(
                    [ffmpeg_bin, "-hide_banner", "-nostats", "-i", str(c0_wav), "-af", "silencedetect=noise=-45dB:d=0.04", "-f", "null", "-"],
                    capture_output=True, text=True, timeout=15,
                )
                end_m = re.search(r"silence_start:\s*0(?:\.0+)?[\s\S]*?silence_end:\s*([\d.]+)", det.stderr)
                leading_s = round(float(end_m.group(1)), 4) if end_m else 0.0
            except Exception:
                leading_s = None
        oh_ok = True
        if video_num >= 2:
            if c0_lead > 0.001:
                oh_ok = False
                errors.append({"domain": "audio", "clipId": c0["id"], "message": f"Opening Hook requires clip 0 leadInSec=0 (got {c0_lead}s)"})
            if leading_s is not None and leading_s > 0.08:
                oh_ok = False
                errors.append({"domain": "audio", "clipId": c0["id"], "message": f"Opening Hook clip 0 has {leading_s:.3f}s unintended leading silence (> 0.080s)"})
        opening_hook = {
            "clip0Id": c0["id"],
            "leadInSec": c0_lead,
            "leadingSilenceSec": leading_s,
            "status": "PASS" if oh_ok else "FAIL",
        }

    overall = "FAIL" if errors else "PASS"
    return {
        "status": overall,
        "episode": video_num,
        "composition": "Video42-FullMaster" if video_num == 42 else f"video-{video_num}",
        "fps": fps,
        "totalFrames": manifest.get("totalFrames"),
        "totalDurationSec": manifest.get("totalDurationSec"),
        "tsMirrorMatch": ts_mirror_ok,
        "missingAssets": missing_assets,
        "openingHook": opening_hook,
        "audio": audio_metrics,
        "subtitles": srt_result,
        "errors": errors,
        "warnings": warnings,
    }


def main():
    parser = argparse.ArgumentParser(description="QuickFlow Unified Timing/Audio/SRT Validator")
    parser.add_argument("--video", type=int, required=True, help="Episode number (e.g. 42)")
    parser.add_argument("--skip-audio", action="store_true", help="Skip FFmpeg loudness/true-peak metering")
    parser.add_argument("--min-duration", type=float, default=480.0, help="Minimum full-episode duration in seconds (default 480s = 8m)")
    args = parser.parse_args()
    result = validate_episode(args.video, skip_audio=args.skip_audio, min_duration_sec=args.min_duration)
    print(json.dumps(result, indent=2))
    if result["status"] in ("FAIL", "BLOCKED"):
        sys.exit(1)


if __name__ == "__main__":
    main()

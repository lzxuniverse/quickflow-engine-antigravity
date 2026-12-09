"""
QuickFlow Engine 2.0 — Reusable Project-Local Audio QA Utility
Usable by Agent 01 (Antigravity) and Agent 02 (Cursor/Codex).
Measures duration, stream metadata, BS.1770 loudness (ebur128), loudnorm stats,
volumedetect, and silencedetect using project-local FFmpeg/FFprobe.
"""

import argparse
import json
import re
import shutil
import subprocess
import sys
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


def inspect_audio(target: Path, silence_noise: str = "-45dB", silence_min_s: float = 0.4) -> dict:
    ffmpeg = resolve_bin(TOOLS_FFMPEG, "ffmpeg")
    ffprobe = resolve_bin(TOOLS_FFPROBE, "ffprobe")

    probe_cmd = [
        ffprobe, "-v", "error",
        "-show_entries", "format=duration,bit_rate,size:stream=codec_name,sample_rate,channels",
        "-of", "json", str(target),
    ]
    pr = subprocess.run(probe_cmd, capture_output=True, text=True, check=True)
    probe_data = json.loads(pr.stdout)

    ebur_cmd = [ffmpeg, "-hide_banner", "-nostats", "-i", str(target), "-af", "ebur128=peak=true", "-f", "null", "-"]
    ebur = subprocess.run(ebur_cmd, capture_output=True, text=True, check=True)
    lufs_m = re.search(r"Integrated loudness:\s+I:\s+([-\d.]+)\s+LUFS", ebur.stderr)
    lra_m = re.search(r"Loudness range:\s+LRA:\s+([-\d.]+)\s+LU", ebur.stderr)
    tp_m = re.search(r"True peak:\s+Peak:\s+([-\d.]+)\s+dBFS", ebur.stderr)

    vol_cmd = [ffmpeg, "-hide_banner", "-nostats", "-i", str(target), "-af", "volumedetect", "-f", "null", "-"]
    vol = subprocess.run(vol_cmd, capture_output=True, text=True, check=True)
    mean_v = re.search(r"mean_volume:\s+([-\d.]+)\s+dB", vol.stderr)
    max_v = re.search(r"max_volume:\s+([-\d.]+)\s+dB", vol.stderr)

    sil_cmd = [
        ffmpeg, "-hide_banner", "-nostats", "-i", str(target),
        "-af", f"silencedetect=noise={silence_noise}:d={silence_min_s}", "-f", "null", "-",
    ]
    sil = subprocess.run(sil_cmd, capture_output=True, text=True, check=True)
    silences = []
    for m in re.finditer(r"silence_end:\s+([\d.]+)\s+\|\s+silence_duration:\s+([\d.]+)", sil.stderr):
        end_s = float(m.group(1))
        dur_s = float(m.group(2))
        silences.append({"startSec": round(end_s - dur_s, 3), "endSec": round(end_s, 3), "durationSec": round(dur_s, 3)})

    return {
        "file": str(target),
        "ffmpeg": ffmpeg,
        "ffprobe": ffprobe,
        "format": probe_data.get("format", {}),
        "streams": probe_data.get("streams", []),
        "integratedLufs": float(lufs_m.group(1)) if lufs_m else None,
        "loudnessRangeLu": float(lra_m.group(1)) if lra_m else None,
        "truePeakDbfs": float(tp_m.group(1)) if tp_m else None,
        "meanVolumeDb": float(mean_v.group(1)) if mean_v else None,
        "maxVolumeDb": float(max_v.group(1)) if max_v else None,
        "silenceIntervals": silences,
    }


def trim_leading_silence(target: Path, output: Path | None = None, noise_db: str = "-45dB", safety_preroll_s: float = 0.025) -> dict:
    """Detect and trim unintended leading silence without clipping the first phoneme."""
    ffmpeg = resolve_bin(TOOLS_FFMPEG, "ffmpeg")
    det = subprocess.run(
        [ffmpeg, "-hide_banner", "-nostats", "-i", str(target), "-af", f"silencedetect=noise={noise_db}:d=0.04", "-f", "null", "-"],
        capture_output=True, text=True, check=True,
    )
    end_m = re.search(r"silence_start:\s*0(?:\.0+)?[\s\S]*?silence_end:\s*([\d.]+)", det.stderr)
    leading_s = float(end_m.group(1)) if end_m else 0.0
    trim_s = max(0.0, leading_s - safety_preroll_s)
    out_path = output or target
    if trim_s > 0.03:
        tmp_path = out_path.with_suffix(".trimmed.wav")
        subprocess.run(
            [ffmpeg, "-y", "-hide_banner", "-loglevel", "error", "-ss", f"{trim_s:.4f}", "-i", str(target), "-ar", "48000", "-ac", "2", str(tmp_path)],
            check=True,
        )
        tmp_path.replace(out_path)
    return {"leadingSilenceBeforeSec": round(leading_s, 4), "trimmedSec": round(trim_s, 4), "output": str(out_path)}


def main():
    parser = argparse.ArgumentParser(description="QuickFlow Project-Local Audio QA Inspector")
    parser.add_argument("audio_path", help="Path to audio file (e.g., public/video42/audio/p01_task.wav)")
    parser.add_argument("--silence-noise", default="-45dB")
    parser.add_argument("--silence-min", type=float, default=0.4)
    parser.add_argument("--trim-leading", action="store_true", help="Trim unintended leading silence (keeps 25ms safety pre-roll)")
    args = parser.parse_args()

    target = Path(args.audio_path)
    if not target.is_absolute():
        target = ROOT / target
    if not target.exists():
        print(f"ERROR: File not found: {target}", file=sys.stderr)
        sys.exit(1)

    if args.trim_leading:
        report = trim_leading_silence(target, noise_db=args.silence_noise)
    else:
        report = inspect_audio(target, args.silence_noise, args.silence_min)
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()

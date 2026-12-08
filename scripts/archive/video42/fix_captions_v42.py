import asyncio
import json
import re
from pathlib import Path

import edge_tts

ROOT = Path(r"E:\Media\remotion-quickflow")
MANIFEST_PATH = ROOT / "public" / "video42" / "manifest.json"
TS_MANIFEST_PATH = ROOT / "src" / "data" / "video42Manifest.ts"
VOICE = "en-US-ChristopherNeural"


def norm_subtokens(word: str) -> list[str]:
    w = re.sub(r"\bMCP\b", "M C P", word)
    w = w.replace("’", "'").replace("“", '"').replace("”", '"').replace("—", " ")
    return re.findall(r"[a-zA-Z0-9]+(?:'[a-zA-Z]+)?", w.lower())


def align_clean_words_to_boundaries(clean_text: str, word_events: list[dict]) -> list[dict]:
    """
    Map every clean punctuated word from `clean_text` to exact WordBoundary startSec/endSec
    without altering the clean punctuation, hyphens, em-dashes, or abbreviations.
    """
    # Merge consecutive "M", "C", "P" WordBoundary events into one "MCP" event
    merged_wb = []
    i = 0
    while i < len(word_events):
        if (
            i + 2 < len(word_events)
            and word_events[i]["text"] == "M"
            and word_events[i + 1]["text"] == "C"
            and word_events[i + 2]["text"] == "P"
        ):
            merged_wb.append(
                {
                    "text": "MCP",
                    "startSec": word_events[i]["startSec"],
                    "endSec": word_events[i + 2]["endSec"],
                }
            )
            i += 3
        else:
            merged_wb.append(word_events[i])
            i += 1

    # Flatten WordBoundary into normalized subtokens with timestamps
    wb_flat: list[tuple[str, float, float]] = []
    for ev in merged_wb:
        toks = re.findall(r"[a-zA-Z0-9]+(?:'[a-zA-Z]+)?", ev["text"].lower())
        if not toks:
            continue
        for t in toks:
            wb_flat.append((t, ev["startSec"], ev["endSec"]))

    # Split clean_text on whitespace (keeping em-dash joined words intact or splitting on em-dash cleanly)
    # Note: replace "—" with " — " if attached so e.g. "draft—not" displays cleanly as "draft — not" or stays "draft—not"
    raw_words = clean_text.split()
    aligned = []
    wb_idx = 0

    for rw in raw_words:
        subs = re.findall(r"[a-zA-Z0-9]+(?:'[a-zA-Z]+)?", rw.replace("’", "'").lower())
        if not subs:
            if aligned:
                aligned[-1]["text"] += " " + rw
            continue

        start_s = None
        end_s = None
        # Match subtokens sequentially in wb_flat (allow small lookahead for TTS quirks)
        for sub in subs:
            found = False
            for look in range(wb_idx, min(len(wb_flat), wb_idx + 4)):
                if wb_flat[look][0].replace("'", "") == sub.replace("'", ""):
                    if start_s is None:
                        start_s = wb_flat[look][1]
                    end_s = wb_flat[look][2]
                    wb_idx = look + 1
                    found = True
                    break
            if not found and wb_idx < len(wb_flat):
                if start_s is None:
                    start_s = wb_flat[wb_idx][1]
                end_s = wb_flat[wb_idx][2]
                wb_idx += 1

        if start_s is None:
            start_s = aligned[-1]["endSec"] if aligned else 0.0
            end_s = start_s + 0.2

        aligned.append({"text": rw, "startSec": start_s, "endSec": end_s})

    return aligned


def build_natural_captions(clean_text: str, word_events: list[dict], duration_sec: float) -> list[dict]:
    aligned = align_clean_words_to_boundaries(clean_text, word_events)
    if not aligned:
        return [{"startSec": 0.0, "endSec": round(duration_sec, 3), "text": clean_text}]

    segments = []
    cur = []
    cur_len = 0

    for idx, w in enumerate(aligned):
        cur.append(w)
        cur_len += len(w["text"]) + 1
        txt = w["text"]

        ends_sentence = txt.endswith((".", "?", "!", ".”", "?”", "!”"))
        ends_clause = txt.endswith((",", ":", ";", "—"))
        next_len = len(aligned[idx + 1]["text"]) if idx + 1 < len(aligned) else 0

        # Always break at sentence end (unless super tiny 1-word fragment that can pair with a short sentence <= 38 chars total)
        if ends_sentence:
            # Check if previous words + this word is very short (e.g., "One request." + "Three apps.")
            # Actually breaking cleanly at sentence end is best; only merge two ultra-short adjacent sentences if total <= 42 chars
            segments.append(
                {
                    "startSec": round(cur[0]["startSec"], 3),
                    "endSec": round(cur[-1]["endSec"], 3),
                    "text": " ".join(x["text"] for x in cur),
                }
            )
            cur = []
            cur_len = 0
        elif (ends_clause and cur_len >= 42) or (cur_len + next_len >= 76) or len(cur) >= 12:
            segments.append(
                {
                    "startSec": round(cur[0]["startSec"], 3),
                    "endSec": round(cur[-1]["endSec"], 3),
                    "text": " ".join(x["text"] for x in cur),
                }
            )
            cur = []
            cur_len = 0

    if cur:
        segments.append(
            {
                "startSec": round(cur[0]["startSec"], 3),
                "endSec": round(min(duration_sec, cur[-1]["endSec"] + 0.1), 3),
                "text": " ".join(x["text"] for x in cur),
            }
        )

    # Post-pass: merge consecutive ultra-short complete sentences (e.g. "One request." + "Three apps.")
    # only if both are complete sentences AND combined length <= 40 chars
    merged = []
    for seg in segments:
        if (
            merged
            and len(merged[-1]["text"]) + 1 + len(seg["text"]) <= 38
            and merged[-1]["text"].endswith((".", "?", "!"))
            and seg["text"].endswith((".", "?", "!"))
        ):
            merged[-1] = {
                "startSec": merged[-1]["startSec"],
                "endSec": seg["endSec"],
                "text": merged[-1]["text"] + " " + seg["text"],
            }
        else:
            merged.append(seg)

    return merged


async def fetch_word_boundaries(spoken_text: str) -> list[dict]:
    comm = edge_tts.Communicate(spoken_text, VOICE, boundary="WordBoundary")
    word_events = []
    async for chunk in comm.stream():
        if chunk["type"] == "WordBoundary":
            start_s = chunk["offset"] / 10_000_000.0
            dur_s = chunk["duration"] / 10_000_000.0
            word_events.append(
                {
                    "text": chunk["text"],
                    "startSec": round(start_s, 3),
                    "endSec": round(start_s + dur_s, 3),
                }
            )
    return word_events


async def main():
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    for clip in manifest["clips"]:
        wb = await fetch_word_boundaries(clip["spokenText"])
        clip["captions"] = build_natural_captions(clip["text"], wb, clip["audioDurationSec"])
        print(f"[{clip['id']}] {len(clip['captions'])} caption segments")

    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")
    TS_MANIFEST_PATH.write_text(
        "// Auto-generated from public/video42/manifest.json — DO NOT EDIT MANUALLY\n"
        "export const VIDEO42_MANIFEST = "
        + json.dumps(manifest, indent=2, ensure_ascii=False)
        + " as const;\n",
        encoding="utf-8",
    )
    print("\nUpdated captions in manifest.json and video42Manifest.ts (audio files untouched).")


if __name__ == "__main__":
    asyncio.run(main())

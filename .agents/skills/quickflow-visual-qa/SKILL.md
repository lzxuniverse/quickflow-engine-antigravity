---
name: quickflow-visual-qa
description: >-
  Independent visual criticism, dual-browser inspection, mobile readability
  verification, and causal-motion QA methodology for LZX - QuickFlow Engine 2.0.
  Activate during Agent 01 pre-handoff self-QA and Agent 02 Fast QA passes.
---

# QuickFlow Visual QA

Automated `PASS` proves **syntax and bounding-box math**, not **visual craft or viewer comprehension**. Inspect actual pixels and ordered temporal transitions like an Executive Producer.

## 1. Two-Layer Visual Inspection Protocol

1. **Automated Pre-Check (Phase A — Chromium Headless):**
   - Run `npm run qa -- --video <N>` to verify TypeScript, duration `> 480s`, `ebur128` audio, SRT timing, `sourceMap` freshness, `mobile_readability_fail` (`< 22px`), `connector_penetrates_object`, `premature_packet`, and contact sheets (`contact-sheet-*.png`).

2. **Independent Visual & Temporal Inspection (Phase B — Actual Google Chrome Headed):**
   - Open `http://localhost:3000/<CompositionId>` in visible Google Chrome Headed (`channel: 'chrome', headless: false`) and inspect `transition-sheet-*.png` + live transition playback across every chapter.
   - **Never** treat a single static contact-sheet frame or an automated `playbackAdvancedTo > startF` probe as proof of smooth, causal motion.

## 2. Six-Point Aesthetic & Causal Checklist (Per Scene)

1. **Entity Recognizability:** Can a viewer immediately identify Alice, Bob, Hotel, Room 402, Database, Server, Lock, Redis, and Payment Terminal without reading tiny sublabels?
2. **Typography & Mobile Legibility (`360px` / `390px`):** Are headlines in chamfered `QuickFlowDisplay` (`Tektur-Black`) with Magenta–Violet–Cyan gradient? Are all labels/badges/metadata readable at `360×203` without zooming?
3. **Canvas Balance:** Is the `1728×700` stage balanced horizontally and vertically, with zero crowded clusters or awkward empty halves?
4. **Connector & Badge Hygiene:** Do all connectors attach cleanly to object boundary ports, avoid object interiors, stay hidden until cued, and keep strokes clear of badge interiors?
5. **State & Narration Consistency:** Does every badge, lock shackle, color, and label agree with the spoken narration at that exact frame (e.g., no `LOCK RELEASED` paired with `In Progress`)?
6. **Coverage Gate Discipline:** Record exact `scenesReviewed` across **all** `requiredScenes` in `qa/Video<N>/QA_COVERAGE.json` and run `node scripts/qa-agent/coverage-gate.mjs --video <N> --check`. Treat `QA_INCOMPLETE` as an intermediate state until mandatory coverage completes or the 5-minute budget expires.

## 3. Systemic Defect Triage
- If a defect appears in 2+ scenes (e.g., small badges, narrow cards, header overlap), fix it **once at the shared Engine level** (`src/components/engine2/` or `SceneFrameV1.tsx`) rather than patching scenes individually, then run targeted regression (`--scenes ...`).

---

## 4. Thumbnail Quality Gate (Engine 2.0 — 19 Mandatory Checks)

Distinguish **mandatory failures** (must fix before delivery) from subjective aesthetic preferences (do not regenerate endlessly once all mandatory gates pass):

1. Technical & narrative accuracy (no misleading claims or invented metrics).
2. Clear central visual concept (understandable even without reading headline).
3. Immediate visual recognition (crisp hero silhouette).
4. Strong curiosity gap (creates the question without spoiling the answer).
5. Headline readability when scaled down to **`320 × 180` pixels**.
6. Exact English spelling & punctuation.
7. Independently **center-aligned headline** per line.
8. Official brand typography (`Tektur-Black` / `QuickFlowDisplay`).
9. Official brand colors (`#1D2636` canvas identity + `#D946EF → #7563FF → #22D3EE` headline).
10. Unified **Stylized 3D Motion Graphics** aesthetic (no photorealistic stock-photo clash or flat slide/dashboard).
11. Consistent glass & metallic materials and lighting.
12. Clear visual hierarchy & foreground-background separation.
13. **Zero unnecessary badges or text** (no `UNDER THE HOOD`, `AI SERIES`, `MCP SERIES`, episode numbers, tagline, channel name, or subtitles).
14. No misleading visual representations.
15. No excessive neon/cyberpunk/visual clutter.
16. **YouTube duration overlay safe area clear** (bottom-right corner free of critical details).
17. Exact **`16:9` aspect ratio**.
18. High-resolution output (**`3840 × 2160` preferred**, minimum `1280 × 720`).
19. YouTube upload compatibility (**`<= 2 MB`** file size, `.png` or `.jpg`).

---

## 5. Opening Hook Quality Gate (`00:00–00:15`)

Inspect `out/qa/video<N>/opening-hook-sheet.png` (captured automatically by `npm run qa` at `00:00.000, 00:00.500, 00:01.000, 00:02.000, 00:03.000, 00:05.000, 00:10.000, 00:15.000`) **plus continuous opening playback** in Studio:

- **Automated Checks (Objective):**
  - `clip[0].leadInSec === 0` (`startFrame === 0`) for `video >= 2` and measured WAV leading silence `<= 80ms` (`qa_validate.py`).
  - Non-empty Frame 0 visual objects & headline (`qa.mjs`).
  - Correct SRT start time and zero un-trimmed leading dead air.
- **Editorial & Visual Checks (Subjective — must inspect pixels & playback):**
  - Immediate visual context & recognizable visual anchor at Frame 0 (no black/empty frame, no static thumbnail insert, no generic greeting).
  - Thumbnail-to-video & title-to-video promise consistency within `00:00–00:03`.
  - Sound-off autoplay comprehension across `00:00–00:05`.
  - Clear 3-beat narrative progression (Context & Tension → Consequence & Curiosity → Solution Promise) by `00:15.000`, no clipped first phoneme, and clean transition into Chapter 01.

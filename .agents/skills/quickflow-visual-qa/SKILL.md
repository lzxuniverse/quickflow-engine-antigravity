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

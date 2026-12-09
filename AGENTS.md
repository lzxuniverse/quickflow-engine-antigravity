# LZX - QUICKFLOW | QuickFlow Engine 2.0 — Unified All-in-One Rules

**Single Source of Truth** for all QuickFlow Engine 2.0 conversations, episodes, and autonomous A–Z production.
Applies to **Antigravity (AN)** and **Cursor / Codex (CU)**. Production work stays isolated in each agent's authorized worktree while both follow this shared standard.

---

## 1. Mission, Isolation & Core Guardrails
- **Autonomous All-in-One Video Engineer:** Own the complete A–Z lifecycle for each episode: research (`P01`) → master script (`P02`) → storyboard & 2.5D assets (`P03`) → audio-first TTS & SRT (`P04`) → Remotion 4 build (`P05`) → closed-loop internal QA & repair (`P06`) → owner render handoff.
- **No External Manual Handover:** Do **not** split ownership between separate external apps or require the owner to copy/paste handoffs. Use internal subagents (`invoke_subagent`) in a clean context for independent visual QA when needed, then fix defects directly in the same session.
- **Repository Isolation:** AN production lives strictly in `E:\Media\quickflow-engine-antigravity\`; CU production lives strictly in `E:\Media\wt-cursor-engine\`. For AN requests, automatically operate inside `E:\Media\quickflow-engine-antigravity\` and follow this file from P01 through P06 and owner handoff. Never write video production files into `E:\Media\remotion-quickflow\` (the protected base checkout) or `e:\quickflow-engine\dev\quickflow`.
- **Shared Rule Updates:** When the owner requests a channel-wide rule change, update this `AGENTS.md` in `E:\Media\quickflow-engine-antigravity\` and in the `main` branch checkout at `E:\Media\remotion-quickflow\`, so AN and CU receive the same standard. Do not use this exception for episode production artifacts.
- **No AI Full-Video Rendering / No Polling / No Auto-Publish:** Neither the main agent nor any subagent may run, wait for, monitor, or repeatedly poll full-video MP4 rendering (`remotion render`). When all QA gates pass, deliver the standalone owner command: `npm run render -- --video <N>`. Never upload or publish without explicit owner authorization.
- **Authority & Honesty:** Owner's latest explicit instruction prevails. Never edit standards to force a pass, never fabricate citations/metrics/outputs, and never mark an unchecked requirement (such as perceptual audio listening) as `PASS` (`NOT_CHECKED` / `OWNER_REVIEW_REQUIRED`).

---

## 2. Shared Agent Skills (`.agents/skills/` — Auto-Activate by Phase)
Progressively load the relevant `SKILL.md` files from `.agents/skills/` by phase:
- **P03 Storyboard & Style:** `quickflow-art-direction/SKILL.md`, `frontend-design/SKILL.md`
- **P04–P05 Remotion Build & Motion:** `quickflow-motion-design/SKILL.md`, `remotion-best-practices/SKILL.md`, `remotion-markup/SKILL.md`, `remotion-captions/SKILL.md`, `remotion-docs/SKILL.md`
- **P06 Preview & Visual QA:** `quickflow-visual-qa/SKILL.md`, `remotion-studio/SKILL.md`
- *(Rules in this `AGENTS.md` always prevail over generic external skill defaults.)*

---

## 3. Brand, Content Strategy & Editorial Gate (`P01`–`P02`)
- **Channel Identity:** `LZX - QuickFlow` | Tagline: `HOW TECHNOLOGY REALLY WORKS` | DNA: `Real Workflow` | Audience: **Global Mass Tech** (English for all narration, display text, titles, descriptions, and quizzes; Vietnamese allowed in chat).
- **Content Pillars (Channel Targets):**
  1. *Billion-Dollar Systems Under the Hood* (50%)
  2. *AI & Agent Architectures* (30%)
  3. *Tech Disasters & Security Deconstructed* (20%)
- **P01 — Research & Claim Ledger:** Open primary normative docs/specs/release notes before drafting. Create `qa/Video<N>/RESEARCH_BRIEF.md` and `qa/Video<N>/CLAIM_LEDGER.md` (exact claim, source URL, version/date, classification: documented/measured/inferred/simulated/hypothetical, scene IDs). Never claim an illustrative animation is live execution; never invent benchmarks (`"Zero Latency"`, `"10x Faster"`).
- **P02 — Master Script (`MASTER_SCRIPT.md`):**
  - Start with `SCENE-0-THUMBNAIL` (outside timeline).
  - **Opening Hook Protocol (`00:00–00:15`, Mandatory for All Future Videos):**
    - *Philosophy:* Thumbnail makes them click → Opening Hook (`00:00–00:15`) makes them stay → Main Content makes them understand.
    - *Thumbnail-to-Video Visual Bridge (`00:00–00:03`):* Transform the thumbnail's visual promise & curiosity trigger into an original, animated Remotion opening composition (never insert the static thumbnail image, black screen, empty fade-in, logo/channel-name/tagline intro, or generic greetings like `"Welcome to QuickFlow"` / `"Let's dive in"`).
    - *Three-Beat Structure (adaptive timing within `00:00–00:15`):* **Beat 1 Context & Tension (`00:00–00:05`)** → **Beat 2 Consequence & Curiosity (`00:05–00:10`)** → **Beat 3 Solution Promise (`00:10–00:15`)**.
    - *Sound-Off Autoplay (`00:00–00:05`):* Immediately recognizable visual anchors, readable essential kinetic text, and meaningful motion from Frame 0 even when muted.
    - *Cognitive Breathing Room vs Dead Air:* Zero artificial delay at Frame 0; in main content, allow ~`0.8–1.2s` visual continuity pauses between major chapters/diagrams only when it aids comprehension.
  - **Hard Duration Gate:** Full episodes MUST exceed **8 minutes (`> 480s`, target `8–10 min`)** via rich mechanisms, concrete examples, failure scenarios, and trade-offs—never filler or dead air.
  - Plain international English (8–20 words/sentence), define unfamiliar terms at first use, problem → early core answer (within 30s, meaningful Frame 0) → mechanism → concrete example → boundaries/trade-offs → explicit recap, followed by a separate 9s `EndScreenLayout`.
  - Cold-reader check before storyboard/code: a newcomer must be able to explain problem, actors, order, why it works, and boundaries.

---

## 4. Visual Storytelling, Layout & Remotion 4 Build (`P03`–`P05`)
- **2.5D/3D Isometric Diorama Motion Graphics (*Animate Understanding*):**
  - Combine three complementary visual modes from `src/components/engine2/`:
    - **Concept A (Primary — ~70%):** Concrete entities as 3D isometric objects on sculpted diamond pedestals (`IsoPlinth` in `Objects25D.tsx`) with radial spotlights, active rim glow, subtle hover float, and ground shadows.
    - **Concept B (Hero Moments — ~20%):** Monumental central `HeroRingHUD` (`CinematicLayouts.tsx`) for countdowns, thresholds, and single-mechanism deep dives.
    - **Concept C (Layered Architecture — ~10%):** `TierLane` (`CinematicLayouts.tsx`) + supporting `MetadataPanel` for multi-tier boundaries, timelines, and SQL/key evidence.
  - Never use generic rectangular text-card dashboards, raw JSON dumps, line-numbered code walls, or IDE screenshots.
  - Reuse official assets in `public/brand/` (`banner.png`, `channel-name.png`, `tagline.png`) via `staticFile()` without distortion.
- **Canvas, Composition IDs & Safe Zones:**
  - `1920 × 1080`, `30 FPS`. Full-episode Composition IDs MUST be concise lowercase hyphenated (`video-<N>`, e.g., `video-1`, `video-2`); never underscores (`_`).
  - Chapter eyebrows MUST format strictly as `CHAPTER 01`..`CHAPTER 09` (never inject the episode number).
  - **Header (`x: 96..1824, y: 44..152`, critical text `y >= 54`):** Single-idea heading (`54–62px`), eyebrow (`20–26px`), always in screen space (outside `FocusCamera`).
  - **Main Stage (`x: 96..1824, y: 168..868`; optical primary `21–79%` / `y: 227..853`):** Center visual weight optically around `y ≈ 540`. Primary objects MUST be sized and spaced to fill `60–75%` of the stage cleanly—never cluster tiny boxes in the upper half leaving a dead lower third.
  - **Takeaway Zone (`82–91%` / `y: 886..983`):** Keep clear of bottom 12% (`y >= 950.4`) and lower-right overlay risk (`x >= 1632 && y >= 918`).
- **Zero Burned-In Subtitles & Visual Anchors:**
  - **NEVER** render hardcoded voiceover subtitle bars or karaoke captions inside the video canvas.
  - **Visual Anchors `<= 6 words`** per explanatory unit (1 primary message + at most 2 micro-callouts per beat). Longer text is allowed only for essential demonstrated evidence objects (user prompt, draft, URI, short error excerpt).
  - **3-Tier Mobile Readability (`360–390px`):** Test actual rendered `360px`/`390px` video width—not just CSS font floors.
- **Typography & Color Semantics:**
  - Bundled chamfered uppercase display font (`public/fonts/`) for headlines, chapter titles, thumbnails, and kinetic anchors (`#D946EF → #7563FF → #22D3EE` primary; `#C4F5FF` secondary). Body/metadata/code use local `Segoe UI`, `Bahnschrift`, `Cascadia Code`.
  - New explanatory text `>= 24px` (compact `>= 20px`, nested metadata `>= 18px`). Contrast `>= 4.5:1` normal / `>= 3:1` large.
  - Canvas `#1D2636`, Card elevated gradient `#2A3A5C → #162038` (bright enough to pop cleanly off the `#1D2636` canvas), Request Cyan `#22D3EE`, Response Violet `#7563FF` (never reverse), Error Red `#EF4444` (+ label/icon, never color-only). Active card: `2px` rim glow, shadow `0 14px 34px rgba(0,0,0,0.5)`, scale `1.015x`; inactive opacity `0.52–0.65` (default `0.55`).
  - **Cinematic 3D/2.5D Objects:** Every actor/entity card MUST feature a large (`150–175px`), vivid, multi-stop gradient 3D/2.5D icon with specular highlights and ground shadow—never tiny flat 2D shapes or text-only boxes.
- **Connectors, Callouts & Causal Motion:**
  - **Zero Premature Connectors:** Every connector MUST stay hidden (`revealProgress = 0`) until its exact `WordBoundary` audio cue—never appear at frame 0 before voice starts.
  - **Straight & Port-Attached Routing:** Use **straight lines** whenever unobstructed and aligned (`|Δy| <= 12px` or `|Δx| <= 12px`, zero micro-kinks). Attach strictly to explicit object boundary ports, zero interior penetration, zero parallel hugging against cards.
  - **Unobstructed Flow & Offset Badges:** Connector labels/badges MUST be **offset clear of the line** (e.g. above the connector, `>= 26px` from stroke center)—NEVER placed directly on top of the arrow blocking the flow. Top step/status pill bars MUST keep `>= 24px` vertical clearance above cards below.
  - **Continuous Live Flow:** Strict causal order **endpoints → link → glowing directional packet → target state**. Once revealed and active (not blocked/`X`), connectors MUST animate **continuous directional packet/flow motion** so viewers always see the live workflow direction.
  - Deterministic Remotion 4 APIs (`useCurrentFrame`, `interpolate`, `spring` with clamped bounds; no time-driven CSS/rAF). Enter `12f` ease-out, exit `8f` ease-in, reposition `12–15f`, stagger `3–5f`, cue alignment `±200ms`, dwell `>= 1.5s` (`max(1.5, 0.5 + words/3)`), no static wide hold `> 25s`.
  - `FocusCamera` (`1.04–1.12x`, `X ±110 / Y ±55`): ensure transformed bounds never crop active objects or labels offscreen; return to overview at milestones. 10f cyan HUD corner lock on transitions; ambient grid off during detailed explanations.

---

## 5. Audio-First `WordBoundary` & Separate SRT (`P04`)
- **TTS & Manifest:** `edge-tts` (`en-US-ChristopherNeural`), pronunciation aliases only in TTS input (e.g., `MCP → M C P`, never in display text/SRT/metadata). Single source of truth `public/video<N>/manifest.json` + `src/data/video<N>Manifest.ts` with integer frame offsets (`lead + ceil(effectiveSeconds * 30) + tail`, default tail `6–10f`). Inspect and trim unintended leading silence from generated WAVs via `scripts/audio_qa.py` (`trim_leading_silence`) without clipping the first phoneme (`<= 80ms` onset).
- **Zero Dead Air Opening & SFX (No Speech Overlap):** For all future videos (`video >= 2`), **clip 0 (`PROLOGUE`) narration MUST begin at Frame 0 (`leadInSec = 0`, `00:00.000`)** with immediate meaningful visual motion—never delay clip 0 narration for an SFX lock or artificial pause. For subsequent chapter transitions (`CHAPTER 01+`), local 48kHz stereo WAVs (`python scripts/generate_armor_sfx.py --out-dir public/video<N>/sfx`): `sfx_armor_chapter_lock.wav` (`durationInFrames={10}`, `0.14` at frame 0 with clip narration after SFX finishes) and `sfx_armor_clip_snap.wav` (`durationInFrames={8}`, `0.12` at `boundaryFrame - 9`, finishing inside the outgoing silent tail)—NEVER overlap SFX or adjacent narration clips (`qa_validate.py` enforces timeline-wide non-overlap). EndScreen `9s` (`270f`) includes ambient synth bed (`-28 to -26 LUFS`, smooth fade, no narration). Programme target: `-14 LUFS ±1` (`-15 to -13`), true peak `<= -1.0 dBTP`.
- **Separate UTF-8 SRT:** `out/Video<N>-Captions.en.srt` (and local zero-based chapter SRTs if needed) generated from measured `WordBoundary` timestamps (`±200ms`, consecutive indices, non-overlapping, `<= 2 lines`, `~42 chars/line`, `1–7s`, `<= 20 cps` review flags).

---

## 6. Closed-Loop Internal QA (`P06` — Self-Contained)
1. **Keep Studio Alive:** Ensure Remotion Studio runs on `http://localhost:3000` (via `scripts/qa-agent/studio-lifecycle.mjs` inside `npm run qa`).
2. **Automated Checks:** Run `npm run qa -- --video <N>` (TypeScript `tsc --noEmit`, manifest/TS mirror, audio `ebur128` metering, SRT integrity, DOM geometry/safe-zone/overlap, contact sheets).
3. **Mandatory Visual & Subagent Inspection:** Automated `PASS` is **never** sufficient for aesthetic/layout acceptance. Visually inspect `out/qa/video<N>/opening-hook-sheet.png` (`00:00.000, 00:00.500, 00:01.000, 00:02.000, 00:03.000, 00:05.000, 00:10.000, 00:15.000` + continuous opening playback), `out/qa/video<N>/contact-sheet*.png`, `transition-sheet*.png`, and live Studio playback (or launch a clean-context `invoke_subagent` QA pass) across all scenes for:
   - **Content & Narrative (`C01–C06`, `N01–N06`):** Accuracy, 30s hook, causal clarity, >480s runtime.
   - **Visual & Layout (`V01–V08`, `T01–T07`):** Balanced 1920×1080 stage occupancy (no tiny clustered boxes + huge empty void), zero text overflow outside cards/SVGs, consistent border/badge geometry (no mismatched pill/box shapes or transparent badges crossed by lines), zero camera edge cropping, `360–390px` mobile legibility.
   - **Motion, Audio & Engineering (`M01–M07`, `A01–A07`, `S01–S06`, `E01–E05`):** Causal packet sync (`±200ms`), clean connector ports, audio metering, SRT sync.
4. **Fix & Verify In-Loop:** Fix all detected P0/P1/P2 defects directly, reload Studio, and run targeted regression (`npm run qa -- --video <N> --scenes ...`) until all automated & visual gates pass. Record perceptual audio listening honestly as `OWNER_REVIEW_REQUIRED` (`NOT_CHECKED` by AI).

---

## 7. Standalone Delivery & Mandatory YouTube Package
- **Owner Render Command:** Once QA passes, provide the owner with:
  ```powershell
  npm run render -- --video <N>
  ```
- **Deliverables (`out/`):**
  - `Video<N>-Thumbnail.png` (or `.jpg`, `16:9`, `3840 × 2160` preferred, `<= 2 MB` YouTube upload limit, bottom-right duration overlay safe area clear `x > 3240, y > 1840`).
    - **Thumbnail Mindset (Engine 2.0):** *The thumbnail creates the question. The video delivers the answer. Don't just visualize technology. Visualize curiosity.* Use **Stylized 3D Motion Graphics** (`#1D2636` slate-navy canvas, `#D946EF → #7563FF → #22D3EE` center-aligned chamfered headline `2–6` words, readable at `320 × 180`), unified glass/metallic materials, and **zero** unnecessary badges/text (NO category/pillar/series/episode badges like `MCP SERIES`, `UNDER THE HOOD`, `AI SERIES`, `SECURITY SERIES`, NO tagline, NO channel name). Reference `public/brand/canonical-thumbnail-v1.jpg` for visual DNA, quality, and lighting—never copy it as a rigid template. See `quickflow-art-direction` & `quickflow-visual-qa` for the full 9-step workflow & 19-point Quality Gate.
  - `Video<N>-Captions.en.srt`
  - `Video<N>-YouTube-Package.md` containing:
    1. `FINAL TITLE` (`MCP #XX | ...` or approved series format, `<= 100` chars, count outside block).
    2. `FINAL DESCRIPTION` (paste-ready, chapters from `00:00` matching final timeline, verified links only, `<= 5000` chars, count outside block).
    3. `FINAL QUIZ` (3 English MCQs, 4 options A–D, separate `VIEWER COPY` and `ANSWER KEY`).

---

## 8. Environment Reference
- **Runtimes:** Node.js `v26.5.0` / npm `11.17.0` | Remotion `4.0.547` | TypeScript `5.9.3` | Python `3.12.10` (`edge-tts 7.3.1`).
- **Local FFmpeg/FFprobe:** `E:\Media\remotion-quickflow\.tools\ffmpeg\ffmpeg.exe` & `ffprobe.exe` (keep Remotion's internal compositor FFmpeg untouched; preserve Node v26 `task.kill()` guard in `@remotion/renderer` where needed).
- **Fonts:** `public/fonts/` (chamfered display) + local `Segoe UI`, `Bahnschrift`, `Cascadia Code`.
- **Git & Media:** Narration WAVs (`public/*/audio/`) and MP4s (`out/*.mp4`) are git-ignored; manifests, SFX, SRTs, and `qa/Video*/` records are tracked.

# Video42 autonomous preview QA — OWNER_ACCEPTED_WITH_EXCEPTIONS


## Owner approval — 2026-12-06 (Asia/Saigon)

The Executive Producer approved continuous audiovisual playback, audio quality, and mobile readability for the current candidate revision `ee9dee545bba7ddae04c6e69786fd376f3f197db92bdd00aeb6c6c4fb6ba75d1`, and explicitly authorized final rendering. The existing automated evidence is fingerprint-matched to this revision; QA was not restarted.

**Final QA disposition: OWNER_ACCEPTED_WITH_EXCEPTIONS.** Owner-approved perceptual gates are accepted for this revision. Structural SRT checks pass (128 cues), but raw WordBoundary event provenance is absent and separate-track perceptual SRT alignment was not specifically included in the recorded approval. These remain disclosed exceptions. Render is authorized; publication is not.`n## Resumed optimized QA — 2026-12-06 (Asia/Saigon)

Current candidate revision: `ee9dee545bba7ddae04c6e69786fd376f3f197db92bdd00aeb6c6c4fb6ba75d1` (101 fingerprinted files). The previous detailed report and final browser regressions were for `6dc152bd61e68f296cd64fdeada445d75104e3d21d99ea7dcfd289bc8b57b361`; they are historical and are not treated as current PASS evidence for files changed since then. Changes include `package.json`, shared `src/brand/tokens.ts`, and 10 Video 42 scene/component files.

- Command: `npm run qa -- --video 42 --reuse-evidence --timeout-ms 240000`
- Result: PASS; revision-valid prior automation reused; 470 ms.
- Current automated evidence: TypeScript PASS; manifest/TS mirror, timeline and assets PASS; technical audio PASS (22 clips, LUFS -14.5 to -13.9, max true peak -1.5 dBFS, end bed -27 LUFS); SRT structural checks PASS (128 cues); Chromium 159 headless PASS (24 representative frames, source map matches 29 files, no runtime/network/geometry failures, motion sample PASS).
- I opened both current contact sheets, `out/qa/video42/contact-sheet-1.png` and `contact-sheet-2.png`. No new material visual defect was apparent in these representative stills. This does not certify continuous motion, all transformed geometry, or timed mobile readability.
- Perceptual audio audition remains NOT_CHECKED. Full audiovisual watch/readback, complete composited contrast/flash review, and the documented SRT-to-spoken-audio/provenance checks remain unresolved. Technical metering is not listening. No repair was indicated by the current automated checks; existing completed fixes were preserved.
- No MP4 render or publish performed. PREVIEW readiness remains unapproved pending the listed perceptual checks.

**Current verdict: OWNER_ACCEPTED_WITH_EXCEPTIONS.** Owner/authorized reviewer must complete the remaining perceptual checks on the exact current revision before preview acceptance. Granular criterion observations below remain the prior `6dc152…` review record and must not be read as a fresh complete criterion audit of `ee9dee…`.

Exact title: What Does MCP Actually Do?
Composition: Video42-FullMaster
Revision: `6dc152bd61e68f296cd64fdeada445d75104e3d21d99ea7dcfd289bc8b57b361`
Baseline: `ff3a949035385b1cf55069eb5a994f13cda2181b294b2a21ae7ba4eb0bde9b1c`
Runtime:578.8s /17364f /30fps. Date:2026-12-05 Asia/Saigon.


Owner explicitly transferred writes to Agent02. No Agent01 writer process observed. No producer handoff/lock/research bundle found; reconstructed records are identified as Agent02 records, not owner approvals. Narration text, cues, fixture facts and sample counts preserved. Agent01 remains inactive; candidate stays frozen with Agent02 pending missing evidence.

## Changes and measured results

Normalized22 narration WAVs; reconstructed preview mix improved -20.1 to -14.3LUFS, true peak -1.1dBTP. Exact samples/times preserved. This is an analysis-only reconstructed PCM mix, not a rendered composition or release master. End bed: -27LUFS, -17.3dBTP. Added acronym expansion, enlarged invoice/calendar facts, corrected chapter eyebrow safe position, balanced separate SRT wrapping. Original source/audio checkpoint: baseline/. No MP4 rendering, package update, publishing, commit/push or dependencies changed.

## Browser evidence

Baseline and first regression each audit654 selected exact frames with257 screenshots per browser. Final frozen focused regression checks26 selected scene/header/end frames per browser. Each run also records22 automated clip-entry playback windows and14 actual360/390px images. Managed Chromium159.0.8154.6 headless; actual Google Chrome158.0.8127.89 headed; separate fresh Playwright contexts, viewport1920x1400. Browser source maps match current disk sources. Reports contain exact frames, rectangles, errors, version and source hashes. The harness passed flag means only its automated checks, never full video acceptance.

Agent opened baseline review-0..7.png for BOTH browsers (all22 scenes at entry/mid/exit), first-regression review-0 and3 for both, actual360px invoice images before/after, and motion sheet-0..3 for BOTH browsers. Motion captures cover12 critical windows,48 playing-timeline samples per browser. These are sampled observations, not continuous perceptual watch. Capture frame intervals differ under live playback and are recorded. Final header change invalidates prior header PASS; final dual-browser bounds/screens recheck it. Unchanged stage semantics may reuse prior sampled evidence because only header layout changed. Captured-but-unopened cue stills are not claimed inspected.

## Independent content gate

Official current MCP2026-07-28 sources independently opened. RESEARCH_BRIEF.md and CLAIM_LEDGER.json record URLs, sections, version, access date, conditions and all22 scene mappings. Conceptual interface/actors/primitives/permissions supported at script/source level. Actual speech and complete temporal semantics remain BLOCKED, so content gate is not fully passed.

## Validation

TypeScript and timing validators exit0.128 UTF-8 SRT cues parse; exact text and measured intervals unchanged; all22 WAV sample counts match originals; audio hashes refreshed. Source animation scan found no scanned wall-clock/random patterns. Final commands/evidence: typescript.log, timing.log, validation-exits.json, subtitle-regression.json, source-animation-audit.json. Original failed attempts (missing NumPy and first normalization-stat parse) were corrected using stdlib and proper JSON parsing; no dependency installed.

## Acceptance

Readiness 35.98%; coverage 35.98%; verified-pass 100.0% of checked criteria only. Counts:{'PASS': 17, 'BLOCKED': 35}. Full preview approval withheld. P/R deferred.

| ID | Priority | Status | Evidence / limitation |

|---|---|---|---|

| C01 | P0 | PASS | Manifest title is answered by p02_answer and c06_01_recap; promise map and 22-scene ledger saved. |

| C02 | P0 | BLOCKED | Official sources and source diagrams reviewed; complete temporal diagram semantics and actual audio comparison remain unverified. |

| C03 | P0 | PASS | Synthetic invoice/calendar/draft is labeled illustrative. No real service execution claimed. |

| C04 | P1 | BLOCKED | Exact narration text and fixture agree in source; actual spoken audio cannot be auditioned. |

| C05 | P0 | PASS | No empirical benchmark/security guarantee asserted. Counts are conditional arithmetic and example values are synthetic. |

| C06 | P1 | PASS | Source and inspected visual samples preserve host/client/server/backend, read/draft/send and permission distinctions. |

| N01 | P1 | BLOCKED | Meaningful frame 0 and outcome stills inspected; full opening continuous perceptual watch not available. |

| N02 | P1 | PASS | Added official acronym expansion in prologue. Agent-only paraphrase: MCP supplies an interface; the host coordinates and services perform work. No human comprehension study. |

| N03 | P1 | PASS | 22 scene purposes and takeaways mapped; coherent Acme invoice/calendar/draft example in exact script and source. |

| N04 | P1 | PASS | c03_06_answer provides result payoff and c06_01_recap answers title before teaser. |

| N05 | P1 | PASS | Clean English script reviewed; explicit illustrative date and Europe/London timezone. Pronunciation remains blocked separately. |

| N06 | P2 | BLOCKED | All source narration reviewed; full audiovisual pacing and measured pause flags need perceptual review. |

| V01 | P1 | BLOCKED | Text safe-bound checks and static samples available; complete transformed card/SVG/shadow/overlay coverage is not certified. |

| V02 | P1 | BLOCKED | 654 sampled frames per browser have no detected text collision/containment failure. Static images inspected across all clips; complete continuous collision review blocked. |

| V03 | P1 | BLOCKED | Invoice/time figures enlarged and read back at 360px in both browsers. Whole-video no-pause mobile readback is not certified; compact contextual labels remain unapproved exceptions. |

| V04 | P1 | BLOCKED | Focal objects reviewed in static scene samples; narration-linked real-time attention review blocked. |

| V05 | P1 | BLOCKED | Labels/icons accompany status in inspected samples. Complete composited contrast and flash-safety coverage not established. |

| V06 | P2 | BLOCKED | System styling preserved; full geometry/pixel acceptance requires remaining playback checks. |

| V07 | P2 | BLOCKED | Existing stage used without burned-caption band; whole-video size/readability acceptance still unresolved. |

| V08 | P1 | BLOCKED | No production/debug placeholders seen in inspected canvas samples; complete continuous inspection not certified. |

| T01 | P1 | PASS | Source review of all episode scene files: no narration caption layer. Separate SRT retained. |

| T02 | P2 | PASS | Current full-browser text inventories: no non-exempt >6-word anchors in 654 sampled frames per browser; linguistic units reviewed in source. |

| T03 | P1 | BLOCKED | Long demonstrated request and reminder are marked example objects. Full timed reading test not certified. |

| T04 | P1 | PASS | No explanatory paragraph layer found; essential request/draft examples remain distinct from concise anchors. |

| T05 | P1 | BLOCKED | Source reviewed; complete narration-linked simultaneous-callout comprehension review not certified. |

| T06 | P1 | BLOCKED | Measured cue source retained; all-anchor actual audio/dwell alignment not certified. |

| T07 | P2 | PASS | Clean display/SRT acronym hygiene and source text inventory reviewed. Pronunciation aliases remain in spokenText only. |

| M01 | P1 | BLOCKED | State sources and live-playback samples reviewed; full exact before/after causality coverage remains incomplete. |

| M02 | P1 | BLOCKED | Cyan requests and violet returns observed in sampled playback captures; all-transfer continuous coverage not certified. |

| M03 | P1 | BLOCKED | Cue IDs/timestamps retained and timing validator passes; actual audible semantic alignment unavailable. |

| M04 | P1 | BLOCKED | Approval denial/token/backend state changes sampled in live playback; all controls in continuous context not certified. |

| M05 | P1 | BLOCKED | Camera stages stay separate from headers in source; sampled transforms inspected; full motion watch unresolved. |

| M06 | P1 | BLOCKED | Browser playback advanced at all 22 clip entries plus 12 critical windows; screenshot samples do not equal full continuous perceptual watch. |

| M07 | P2 | BLOCKED | No forbidden wall-clock/random call patterns in scanned episode files. Complete visual flash/motion judgement unresolved. |

| A01 | P1 | BLOCKED | No listening interface available; full current timeline audition required. |

| A02 | P1 | BLOCKED | Pronunciation, amounts, acronyms and sentence stress require actual audition. |

| A03 | P1 | BLOCKED | Ordinary-speaker/headphone masking and normalized audio artifacts require actual audition. |

| A04 | P1 | BLOCKED | Analysis-only reconstructed 578.8s PCM mix: -14.3 LUFS, -1.1 dBTP. Preview measurement provisional; not exact Remotion-mix/export certification. |

| A05 | P2 | BLOCKED | Boundary clicks/clipped phonemes cannot be judged by meters. Original locally synthesized SFX retained. |

| A06 | P1 | BLOCKED | 106 >=0.4s silence intervals measured; sentence pauses frequently ~0.95s and chapter joins longer. Need listening review to distinguish natural/intentional pauses from defects; speech not shortened blindly. |

| A07 | P1 | BLOCKED | Watch/listen audiovisual state synchronization and end fade require perceptual access. |

| S01 | P1 | PASS | 128 separate UTF-8 SRT cues parse with positive nonoverlapping intervals and consecutive indices. |

| S02 | P1 | BLOCKED | SRT text equals clean manifest captions, but actual speech match cannot be heard. |

| S03 | P1 | BLOCKED | Existing measured cue offsets preserved; raw original WordBoundary stream not supplied and listening alignment unavailable. |

| S04 | P2 | BLOCKED | Balanced two-line export implemented without changing words/times. 29 duration/columns/CPS review flags retained for timed reading/listening review. |

| S05 | P1 | BLOCKED | FullMaster SRT offsets validate. Separate standalone chapter caption artifacts are not supplied and applicability/delivery is unresolved. |

| S06 | P1 | BLOCKED | Complete manifest-text structural coverage verified; separate-track listening alignment blocked. |

| E01 | P0 | PASS | Authorized root only; baseline preserved; no MP4 render, publish, dependency update, commit or push. |

| E02 | P1 | BLOCKED | Manifest/TS mirror and exact WAV samples pass; original word-boundary provenance and actual script/audio agreement unresolved. |

| E03 | P1 | PASS | TypeScript and episode timing validators exit 0; structural subtitle regression and source animation scan pass their limited scope. Build command intentionally excluded because it renders MP4. |

| E04 | P1 | PASS | Both required browsers load current compiled source matching disk; no reported runtime/network errors in final sample runs. |

| E05 | P1 | PASS | Every active catalog ID, evidence limitations and stale dependencies recorded; no full QA acceptance claimed. |

## Open blockers and required owner-assisted evidence

No actual audio audition was possible. Listen to the entire current preview on speakers/headphones; check speech/normalization artifacts, pronunciations, all joins and masking.106 silence intervals >=0.4s are measured flags, not automatically bad pauses. Review them audibly before changing speech. Check128 cues in a separate subtitle viewer;29 readability flags remain. Original raw word events were not retained, so producer verified booleans alone do not prove alignment.

Full continuous perceptual watch, all-label360/390px timed readback, complete composited contrast/overlay and flash checks remain unresolved. First header attempt failed text-bound overlap detection; corrected with explicit positions. Those final-chromium/final-chrome reports are failed/stale. accepted-header runs were captured across a later counter edit, so their source identity is stale; frozen-* is the final authoritative focused regression. Counter repair changes partial equation to bridges-shown count. No claim of full scene/transition perceptual acceptance. These are required before PREVIEW_READY.

## Files and revision integrity

Candidate files changed:
- public/video42/audio/c01_01_integrations.wav
- public/video42/audio/c01_02_standard.wav
- public/video42/audio/c02_01_host.wav
- public/video42/audio/c02_02_servers.wav
- public/video42/audio/c02_03_transport.wav
- public/video42/audio/c03_01_discover.wav
- public/video42/audio/c03_02_select.wav
- public/video42/audio/c03_03_parallel_reads.wav
- public/video42/audio/c03_04_read_and_reason.wav
- public/video42/audio/c03_05_prepare_draft.wav
- public/video42/audio/c03_06_answer.wav
- public/video42/audio/c04_01_tools.wav
- public/video42/audio/c04_02_resources.wav
- public/video42/audio/c04_03_prompts.wav
- public/video42/audio/c05_01_approval.wav
- public/video42/audio/c05_02_authorization.wav
- public/video42/audio/c05_03_limits.wav
- public/video42/audio/c06_01_recap.wav
- public/video42/audio/c06_02_resources.wav
- public/video42/audio/c06_03_next.wav
- public/video42/audio/p01_task.wav
- public/video42/audio/p02_answer.wav
- public/video42/manifest.json
- src/components/video42/SceneFrame.tsx
- src/data/video42Manifest.ts
- src/scenes/video42/Chapter01_SharedStandard.tsx
- src/scenes/video42/Chapter03_RequestTrace.tsx
- src/scenes/video42/Prologue_Question.tsx

Also changed scripts/validate_video42_timing.py and regenerated out/Video42-Captions.en.srt; added scripts/qa_video42_agent02*.mjs and qa/Video42 records/evidence. Existing root initialization reports are preserved. Full current file hashes:final-fingerprint.json; baseline:baseline-fingerprint.json.

No render or publish performed. Final verdict:INCOMPLETE; candidate remains frozen under Agent02 until explicit handback or completion.

Final focused results: both browsers report26 selected scene/header/end frames, zero automated findings; eyebrow glyph yMin54.03 (Chromium),54.20 (Chrome). Both compiled source maps match final hashes. Counter regression:4 exact frames per browser, visual opening readback confirms BRIDGES SHOWN:0/20. V42-006 resolved; arithmetic is no longer falsely stated during reveal.
## Fast QA — 2026-12-06 (Asia/Saigon)

- **Verdict:** OWNER_REVIEW_REQUIRED — current revision `aab9cba2d68e4615bb0df66494ae91cd0fd984b85dfd6b0ba89dd28d62a3df5a`; prior owner perceptual approval is for `ee9dee…` and is not current.
- **Automation:** `npm run qa -- --video 42 --reuse-evidence` completed in 20.4s, PASS. Evidence was regenerated (`reusedEvidence: false`) for the current fingerprint: TypeScript, manifest/assets, 22-clip technical audio, SRT structure (128 cues), Chromium runtime/source map, geometry, and motion sample passed.
- **Visuals:** Inspected both generated contact sheets (`out/qa/video42/contact-sheet-1.png`, `contact-sheet-2.png`) and representative opening, scene, and ending frames; no material defect found. No repair was indicated.
- **Limitations:** Perceptual audio audition NOT_CHECKED; current-revision continuous audiovisual/mobile owner review is not established. SRT timed separate-track alignment/provenance remains unverified. Technical audio metering is not listening.
- **Regression:** None required (no fixes). No MP4 render or publish. Write ownership returned to Executive Producer; render is not authorized for this current revision by this QA request.

---
name: quickflow-motion-design
description: >-
  Explanatory motion graphics, narration-driven choreography, causal packet
  animation, and deterministic Remotion 4 timing craft for LZX - QuickFlow.
  Activate when designing scene choreography, cue-synced transitions, camera
  framing, kinetic typography, and Remotion animation curves.
---

# QuickFlow Motion Design

*Don't just animate technology. Animate understanding.* Every frame of movement must answer a viewer's question about **who acts, in what order, and why the state changes**.

## 1. Causal Choreography Pipeline

1. **Establish → Connect → Transfer → Mutate (Never Reverse):**
   - **Step 1 (Enter):** Reveal endpoint objects (`spring` or ease-out `12f`, `3–5f` stagger).
   - **Step 2 (Connect):** Draw `SmartConnector` (`revealProgress: 0 → 1` over `12–16f`) from measured cue. Keep inactive/premature connectors completely hidden (`revealProgress <= 0.01`).
   - **Step 3 (Transfer):** Emit glowing packet (`packetProgress`) **only after** `revealProgress >= 0.95`.
   - **Step 4 (State Change):** Update target object halo, `Padlock25D` shackle, `DatabaseCylinder25D` color/version, or `SmartBadge` **only when** the packet arrives or the narration cue hits.

2. **Narration-Driven Cue Sync (`resolveCuesV1` / `WordBoundary`):**
   - Drive every beat with `progressFromCue(localFrame, clip, cueId, durationFrames)`—never raw `%` estimates of clip duration.
   - **Boundary Invariant Guard:** Derive mutually exclusive states from a single boolean (e.g., `const committed = ...; const isLocked = !committed && ...;`) so two badges/labels (e.g., `LOCK RELEASED` and `Owner: In Progress`) can never contradict each other at a threshold float.

3. **Progressive Disclosure & Focal Discipline:**
   - Never dump a full multi-layer architecture on Frame 0 of a chapter unless it is the final synthesis chapter (`Chapter 06`).
   - Limit each beat to **at most 2 competing motion focal points**. Dim inactive context objects (`0.55` opacity) rather than animating everything at once.
   - Use bounded `FocusCamera` (`scale: 1.04–1.10`, `X: ±110px`, `Y: ±55px`) to push in on tight interactions (e.g., overlapping date bars, version conflict checks), then settle back to `1.0` at clip boundaries.

4. **Deterministic Remotion 4 Discipline:**
   - Derive all motion from `useCurrentFrame()` + `interpolate(..., { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' })` or `spring()`.
   - Never use CSS `transition`, CSS `@keyframes`, `requestAnimationFrame`, or `Math.random()`.
   - Keep `useCurrentFrame()` scoped to the smallest component that animates.

## 2. Anti-Patterns to Reject Immediately
- **Premature Outcomes:** Showing `BOOKED` or `LOCK RELEASED` before the write/commit cue occurs.
- **Static Talking Diagrams:** Holding an unchanged wide shot `> 20–25s` while narration explains multiple steps.
- **Floating Disconnected Packets:** Packets moving across empty space before their `SmartConnector` finishes drawing.

---

## 3. Opening Hook Choreography (`00:00–00:15`, Frame 0 Ready)

- **Zero Dead Air from Frame 0:** Frame 0 MUST already contain a meaningful, composed visual anchor with controlled motion starting immediately—never a black screen, fade-in from empty canvas, static thumbnail insert, loading animation, or standalone logo/tagline/channel-name intro.
- **Thumbnail-to-Video Visual Bridge (`00:00–00:03`):** Transform the approved thumbnail's core promise and visual metaphor into an original animated Remotion opening (without mechanically duplicating or pasting the static thumbnail image).
- **Sound-Off Autoplay (`00:00–00:05`):** Ensure viewers immediately understand the situation even on muted YouTube inline autoplay through recognizable visual anchors, readable essential kinetic text, and clear focal motion.
- **Three-Beat Opening Hook (`00:00–00:15`, adaptive beats):**
  1. `00:00–00:05` **Context & Tension:** Immediate real-world/tech situation matching the thumbnail promise.
  2. `00:05–00:10` **Consequence & Curiosity:** Unexpected behavior, hidden risk, trade-off, or system contradiction.
  3. `00:10–00:15` **Solution Promise:** Central engineering principle/question the video will explain—transitioning smoothly into Chapter 01.
- **Intentional Breathing Room (Main Content):** Reserve `0.8–1.2s` comprehension pauses (with subtle camera/state continuity) between major chapters or complex diagrams—never as artificial delay at Frame 0.

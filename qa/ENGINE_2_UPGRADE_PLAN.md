# QuickFlow Engine 2.0 — Reusable Visual Component Implementation Plan
**Status:** Proposed for Executive Producer Approval (Video #001 NOT rebuilt yet)

## 1. Signature Typography & Deterministic Local Font Loading
- **Verified Reference Direction:** Both Executive Producer typography reference images (`HOW LOCAL MCP WORKS / NO WEB SERVER NEEDED` and `CONNECT CLAUDE DESKTOP / TO LOCAL MCP`) define an **ultra-bold, uppercase, semi-condensed blocky geometric industrial display face with 45-degree chamfered (octagonal clipped) corners, thick uniform strokes, and tight clean tracking**:
  - **Line 1 (Primary):** Horizontal gradient `#D946EF → #7563FF → #22D3EE` on `#1D2636` canvas.
  - **Line 2 (Secondary):** Solid Ice Cyan `#C4F5FF`.
- **Target Font Family (SIL OFL 1.1 Commercial-Free):** Evaluate **Tektur** (800/900), **Chakra Petch** (700), and **Oxanium** (800) side-by-side against the reference images during implementation, selecting the closest octagonal-chamfered match.
- **Deterministic Loading (`src/brand/fonts.ts` + `public/fonts/`):**
  - Bundle `.woff2` files locally in `public/fonts/` (no unpinned CDN requests).
  - Register `@font-face` using `staticFile('fonts/...')` and gate initial render via `delayRender` / `document.fonts.load` + `continueRender` with error handling.
  - Apply consistently to all video headlines, chapter titles, thumbnail headlines, key visual anchor titles, kinetic typography, and major takeaways. Keep `Segoe UI`, `Bahnschrift`, and `Cascadia Code` for body text, metadata, and code.

## 2. Rich Coordinated Color System (`src/brand/tokens.ts`)
- Preserve `#1D2636` canvas, `#182238` / `#212D4A` surfaces, `#D946EF → #7563FF → #22D3EE` headline gradient, `#C4F5FF` Ice Cyan, and semantic Request (`#22D3EE`) / Response (`#7563FF`).
- Add coordinated 2.5D object material tokens (top/left/right isometric faces + subtle shadow + controlled rim highlight) across **Emerald**, **Amber**, **Orange**, **Coral/Red**, **Royal Blue**, **Teal**, and **Slate** so distinct entities (guests, smartphones, hotel rooms, servers, databases, padlocks, payment terminals) have immediate visual separation.

## 3. Shared 2.5D Object & Port Architecture (`src/components/engine2/`)
Every concrete entity implements a shared `SceneObjectBounds` + `getAnchorPort(side, offset?)` contract so connectors attach to exact visible outer boundaries under any scale/position:
1. **`Objects25D.tsx`** (pure lightweight SVG + CSS 2.5D, zero heavy WebGL/Three.js dependencies):
   - `HumanCharacter25D` (distinct guest/user silhouettes & shirt colors, e.g., Alice vs. Bob)
   - `Smartphone25D` (tilted screen with booking/checkout UI state)
   - `HotelBuilding25D` & `HotelRoom25D` (isometric room cutaway with bed, door/keycard, and availability state)
   - `DatabaseCylinder25D` (stacked 2.5D cylinder with active query/lock/constraint ring)
   - `ServerRack25D` (isometric rack with status LEDs and active/idle blades)
   - `Padlock25D` (dimensional padlock with animated shackle open/closed + owner tag)
   - `PaymentCardTerminal25D` (credit card + terminal with processing/approved/declined states)
   - `AiProcessorCore25D`, `CloudCluster25D`, `OrderedQueuePackets25D`, `NetworkNode25D`
   - Supporting `MetadataPanel` (compact, subordinate rectangular card strictly for SQL/parameters/status—never replacing objects).
2. **`SmartConnector.tsx`**:
   - Accepts `{ from: PortRef, to: PortRef, route: 'orthogonal' | 'straight' | 'curved', revealProgress, packetProgress, label, state }`.
   - Computes exact boundary attachment points (`x, y`) from object bounds + scale.
   - **Hidden when inactive/premature** (`revealProgress <= 0`).
   - **Zero interior penetration:** Routes orthogonally with rounded corners (`rx`) around registered obstacle bounding boxes (`obstacles: Rect[]`).
   - **Zero stroke-through-badge:** Splits/masks or offsets the midpoint label badge with guaranteed clearance (`>= 24px`) and enforces `>= 210px` horizontal span when carrying a badge.
   - **Synchronized causality:** Arrowhead and glowing directional packet render only after `revealProgress >= 0.95`.
3. **`SmartBadge.tsx` & `DisplayTypography.tsx`**:
   - `DisplayHeadline`, `ChapterEyebrow`, `KineticAnchor`, `TakeawayBanner` using the chamfered display font.
   - `SmartBadge` positioned relative to its parent object/connector with automatic collision-free anchoring.
4. **`StageLayout.tsx` & `MotionPrimitives.tsx`**:
   - Balanced 1920×1080 stage presets (Split-Comparison, 3-Tier Flow, Timeline-vs-Actors, Hub-Free Mesh) utilizing the full `1728 × 700` stage vertically and horizontally.
   - Progressive disclosure, lock acquisition/release, and bounded `FocusCamera` helpers.

## 4. Automated QA Geometry Extensions (`scripts/qa-agent/studio.mjs` & `scripts/qa.mjs`)
- Add `data-qa-object` and `data-qa-connector` attributes on shared 2.5D objects and `SmartConnector` paths so `studio.mjs` deterministically flags:
  - Connector endpoints not touching object boundary ports.
  - Connector SVG path segments intersecting any `data-qa-object` interior or `data-qa-badge` bounding box.
  - Premature packets (`packet` visible while `drawProgress < 0.95`).

---
name: quickflow-art-direction
description: >-
  Art direction and 2.5D visual design craft for LZX - QuickFlow Engine 2.0
  technology explainer videos. Activate during storyboard design, style-frame
  creation, visual object selection, typography, color composition, and
  1920x1080 stage layout (including 360px/390px mobile readability).
---

# QuickFlow Art Direction

Design every QuickFlow scene like a broadcast-grade technical explainer, **never** an animated SaaS admin dashboard.

## 1. Object-First Composition Method (Before Writing JSX)

1. **Map Entities to Physical/Visual Metaphors:**
   - Before placing a single box, list every actor in the narration and assign a recognizable 2.5D object from `src/components/engine2/Objects25D.tsx` (or build a new reusable 2.5D SVG object):
     - User / Customer → `HumanCharacter25D` (distinct shirt/hair/device)
     - Mobile App → `Smartphone25D`
     - Building / Physical Asset → `HotelBuilding25D`, `HotelRoom25D`
     - Database / Ledger → `DatabaseCylinder25D`
     - Compute / API Node → `ServerRack25D`, `CloudCluster25D`, `AiProcessorCore25D`
     - Gate / Mutex → `Padlock25D`
     - Cache / TTL Lease → `MemoryCache25D`
     - Payment → `PaymentCardTerminal25D`
     - Queue / Buffer → `OrderedQueuePackets25D`
   - **Rule of Thumb:** Rectangular `MetadataPanel`s are *supporting captions/SQL excerpts only*—never let rectangular cards outnumber or replace recognizable 2.5D objects.

2. **Balance the Optical Stage (`TOKENS.opticalZones` — `21–79%` primary stage, `82–91%` takeaway):**
   - Use `SceneFrame` / `SceneFrameV1` `opticalStage` prop (which wires `OpticalStageGroup` + `computeAdaptiveScale` from `src/components/engine2/OpticalLayout.tsx`) or `OpticalStageGroup` directly so actors center optically around `50%` canvas height (`y: 540`) without top-heavy cramping or dead lower-third space.
   - **3-Tier Mobile-First Hierarchy (`360–390px`):** Classify visible text into **PRIMARY** (headlines, critical states, takeaways — readable at `360px/390px`), **SECONDARY** (object names, action labels — readable during narration-driven focal close-ups), and **TERTIARY** (supporting technical details — hidden or subordinate when not needed).
   - **3-Column Flow:** Left (`x: 70..320`), Center (`x: 540..1080`), Right (`x: 1320..1660`), optically centered—avoid cramming all actors into `y < 350` or leaving the lower half dead.
   - **Scale for 360px Mobile First:** Every `1920px` element shrinks to `0.1875x` on a `360px` phone screen:
     - Object primary labels: `28–30px` (`QuickFlowDisplay` uppercase)
     - Sublabels, badges, connector pills, metadata text: `>= 24px` (`>= 4.5px` at 360px)
     - Date/timeline bars & hero callouts: `30–40px`
     - Keep sublabels ultra-short (`<= 16 chars`) or omit them when the 2.5D object + badge already communicates the role.

3. **Rich Coordinated Material Palette & Lighting:**
   - Anchor the canvas in `#1D2636` and primary headlines in `#D946EF → #7563FF → #22D3EE` (`Tektur-Black` / `QuickFlowDisplay`).
   - Differentiate objects using `TOKENS.materials` (emerald, amber, orange, coral, blue, teal, violet, slate) with consistent **top-left isometric lighting**, darker right/side faces, and soft ground shadows (`#0B1120`).
   - Reserve `#22D3EE` (Request), `#7563FF` (Response), `#10B981` (Success), `#F59E0B` (Waiting/Lock), and `#EF4444` (Blocked/Error + icon/text) strictly for semantic state clarity.

4. **Port-Attached Routing (`SmartConnector` + `getAnchorPort`):**
   - Always compute endpoints via `getAnchorPort(bounds, side, offsetRatio)` on the visible outer edge.
   - Pass `obstacles` when routing around neighboring objects; keep horizontal badge-bearing spans `>= 210px`.
   - Use `labelOffsetY` (`±22..26px`) on parallel links so midpoint pills never touch each other.

## 2. Anti-Patterns to Reject Immediately
- **Card Dashboard Syndrome:** 3+ identical rounded rectangles with text inside instead of 2.5D objects.
- **Tiny Mobile Text:** Any visible text `< 22px` (`< 4.13px` at 360px) or `< 24px` explanatory labels.
- **Line-Through-Label / Line-Through-Object:** Connectors crossing over badge text or penetrating an object's interior.
- **Decorative Neon Overload:** Unmotivated outer glows or background grids during dense explanations.

---

## 3. Cinematic Thumbnail Direction (QuickFlow Engine 2.0)

**The thumbnail creates the question. The video delivers the answer. Don't just visualize technology. Visualize curiosity.**

### A. Philosophy & Visual Identity
- A QuickFlow thumbnail is **never** a presentation slide, technical architecture diagram, software dashboard, coding tutorial cover, or summary of the video.
- Use **Premium Cinematic 3D Motion Graphics — Stylized Technology Visualization**: sculptural geometric objects, unified glass & metallic materials, refined cinematic lighting, controlled emissive edges, meaningful directional motion effects, strong spatial depth, and clear foreground-background separation.
- Translate physical objects (doors, buildings, vehicles, computers, locks, servers) into stylized motion-graphics symbols—never mix photorealistic real-world photos with digital 3D objects, and avoid generic cyberpunk, gaming-poster, or neon clutter.
- Preserve official brand tokens: `#1D2636` slate-navy canvas (localized lighting allowed), `#D946EF → #7563FF → #22D3EE` headline gradient, `#22D3EE` cyan & `#7563FF` violet accents, and `QuickFlowDisplay` (`Tektur-Black`).

### B. Headline & Zero-Badge Rules
- **Headline:** `2–6` words, curiosity-driven, plain Global Mass Tech English, complementary to (not repeating) the YouTube title, **center-aligned independently per line** relative to the full canvas, crisp at `320 × 180` mobile preview.
- **Zero Unnecessary Branding Elements:** NEVER display content pillar badges, category labels (`UNDER THE HOOD`, `AI SERIES`, `SECURITY SERIES`, `MCP SERIES`), episode numbers, brand tagline, channel name, explanatory subtitles, or decorative labels. Essential object-integrated text (e.g. `402` on a hotel door) is allowed only when central to the story.

### C. Canonical Reference & Autonomous 9-Step Workflow
- **Canonical Reference:** `public/brand/canonical-thumbnail-v1.jpg` (`ONE ROOM. TWO BOOKINGS?`). Preserve its visual DNA (materiality, lighting, curiosity gap, mobile legibility, zero clutter)—**never** reuse it as a rigid template (do not force doors, warning triangles, or symmetrical splits when another visual relationship—contrast, transformation, cause-and-effect, failure-and-recovery, hidden mechanism—fits the topic better).
- **Pre-Design Analysis:** Identify (1) central tech problem, (2) mass-audience hook, (3) strongest visual metaphor, (4) single hero object, (5) curiosity relationship, (6) what stays unrevealed until watching.
- **Autonomous Execution:** (1) Analyze final script → (2) Identify curiosity trigger → (3) Draft complementary title + headline → (4) Select visual metaphor → (5) Compose 3D motion-graphics frame → (6) Generate `16:9` (`3840 × 2160` preferred, `<= 2 MB`) → (7) Inspect at `320 × 180` → (8) Fix mandatory issues only → (9) Deliver final asset.

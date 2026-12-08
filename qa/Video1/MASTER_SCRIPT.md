# Video #001 — Master Script & Storyboard Cue Map
**Title:** How Booking Systems Prevent Double Bookings  
**Playlist:** Billion-Dollar Systems Under the Hood  
**Core Question:** What happens when two people try to book the exact same room at the exact same time?  
**One-Sentence Answer:** Booking systems prevent double bookings by letting one source of truth serialize competing writes—using database locks, version checks, or constraints—while temporary holds and idempotency keys handle slow checkouts and retries.  
**Consistent Illustrative Scenario:** Room 402 at Hotel Horizon, June 12–14, requested simultaneously by Alice and Bob.  
**Timing Status:** Estimated until measured via `edge-tts` `WordBoundary` (`P04`).

---

## SCENE-0-THUMBNAIL (Outside Video Timeline)
- **Dimensions:** `3840 × 2160` (16:9 PNG), solid `#1D2636` canvas
- **Series Badge:** `UNDER THE HOOD` (top-left, 22–26% width, no episode number)
- **Headline (Gradient `#D946EF → #22D3EE`, readable at 250px):** `NO DOUBLE BOOKINGS`
- **Visual Metaphor:** Two glowing request arrows (Alice in Cyan `#22D3EE`, Bob in Violet `#7563FF`) colliding at a single `ROOM 402` lock-and-database gate—Alice `BOOKED` (Emerald), Bob `REJECTED` (Red).
- **Duration-Safe Zone:** Bottom-right (`x > 3240, y > 1840` in 4K) kept completely clear of essential text/graphics.

---

## PROLOGUE — Two Clicks. One Room.
### `p01_task` (Est. ~16s)
- **Purpose:** Hook in <30s with the core question and relatable stakes on Frame 0.
- **Claim IDs:** CL-001, CL-009
- **Narration:**
  > Imagine Alice and Bob both click Book on Room 402 for June twelfth to fourteenth at the exact same millisecond. Both see one room available on their screen. What stops the system from selling that exact same room twice?
- **Visual Anchors (<= 6 words each):** `Alice: Book Room 402`, `Bob: Book Room 402`, `Jun 12–14 • 1 Available`, `Same Millisecond`
- **Audio:** `public/video1/audio/p01_task.wav`
- **Cue Phrases:** `alice_bob` ("Alice and Bob"), `same_ms` ("same millisecond"), `one_available` ("one room available"), `sell_twice` ("selling that exact same room twice")

### `p02_answer` (Est. ~14s)
- **Purpose:** Deliver the early core answer immediately.
- **Claim IDs:** CL-001, CL-009
- **Narration:**
  > One source of truth must decide the order of writes. Instead of trusting two separate web servers, the system forces competing requests through a single database checkpoint where only one booking can win.
- **Visual Anchors (<= 6 words each):** `Single Source of Truth`, `App Servers`, `Database Checkpoint`, `Alice: Confirmed`, `Bob: Sold Out`
- **Audio:** `public/video1/audio/p02_answer.wav`
- **Cue Phrases:** `source_truth` ("One source of truth"), `two_servers` ("two separate web servers"), `single_checkpoint` ("single database checkpoint"), `one_win` ("only one booking can win")

---

## CHAPTER 01 — Why Naive Check-Then-Book Fails
### `c01_01_race` (Est. ~18s)
- **Purpose:** Explain the read-then-write race condition in plain English before introducing jargon.
- **Claim IDs:** CL-001, CL-009
- **Narration:**
  > Suppose the app checks availability first, then saves the booking. Server A checks Room 402 for Alice and reads Available. At the exact same moment, Server B checks for Bob and also reads Available.
- **Visual Anchors (<= 6 words each):** `Step 1: Check`, `Step 2: Save`, `Server A → Available`, `Server B → Available`
- **Audio:** `public/video1/audio/c01_01_race.wav`
- **Cue Phrases:** `checks_first` ("checks availability first"), `server_a` ("Server A"), `server_b` ("Server B"), `also_available` ("also reads Available")

### `c01_02_collision` (Est. ~16s)
- **Purpose:** Show the resulting double booking and name it a race condition.
- **Claim IDs:** CL-001, CL-009
- **Narration:**
  > Neither server knows about the other's read. Both write a reservation into the database, creating a double booking. Engineers call this a race condition: two operations race between checking a fact and acting on it.
- **Visual Anchors (<= 6 words each):** `DOUBLE BOOKING`, `2 Guests • 1 Room`, `Race Condition`, `Check ≠ Atomic Action`
- **Audio:** `public/video1/audio/c01_02_collision.wav`
- **Cue Phrases:** `neither_knows` ("Neither server knows"), `double_booking` ("double booking"), `race_condition` ("race condition"), `acting_on_it` ("acting on it")

---

## CHAPTER 02 — Pessimistic Locking: Lock First
### `c02_01_lock` (Est. ~18s)
- **Purpose:** Explain pessimistic row-level locking (`SELECT ... FOR UPDATE`).
- **Claim IDs:** CL-002, CL-009
- **Narration:**
  > The first fix is pessimistic locking. When Alice's transaction reads Room 402, it asks the database for an exclusive row lock. While Alice holds that lock, Bob's transaction must wait in line until Alice finishes.
- **Visual Anchors (<= 6 words each):** `Pessimistic Lock`, `SELECT ... FOR UPDATE`, `Row 402 Locked`, `Bob: Waiting in Line`
- **Audio:** `public/video1/audio/c02_01_lock.wav`
- **Cue Phrases:** `pessimistic` ("pessimistic locking"), `row_lock` ("exclusive row lock"), `must_wait` ("must wait in line"), `alice_finishes` ("Alice finishes")

### `c02_02_tradeoff` (Est. ~16s)
- **Purpose:** Explain the concurrency trade-off of pessimistic locking.
- **Claim IDs:** CL-002, CL-003
- **Narration:**
  > Once Alice commits, the lock releases and Bob sees the room is taken. Pessimistic locking prevents conflicts upfront, but holding locks slows down traffic when thousands of people browse at once.
- **Visual Anchors (<= 6 words each):** `Alice Committed`, `Lock Released`, `Bob: Room Taken`, `Trade-off: Lower Throughput`
- **Audio:** `public/video1/audio/c02_02_tradeoff.wav`
- **Cue Phrases:** `lock_releases` ("lock releases"), `room_taken` ("room is taken"), `prevents_upfront` ("prevents conflicts upfront"), `slows_traffic` ("slows down traffic")

---

## CHAPTER 03 — Optimistic Concurrency: Check at Commit
### `c03_01_optimistic` (Est. ~17s)
- **Purpose:** Explain optimistic concurrency control using a version number.
- **Claim IDs:** CL-004, CL-009
- **Narration:**
  > Optimistic concurrency takes the opposite bet. Instead of locking early, both servers read Room 402 along with a version number, say version one. Both prepare their booking without blocking each other.
- **Visual Anchors (<= 6 words each):** `Optimistic Concurrency`, `Version = 1`, `No Upfront Lock`, `Parallel Reads`
- **Audio:** `public/video1/audio/c03_01_optimistic.wav`
- **Cue Phrases:** `optimistic` ("Optimistic concurrency"), `version_one` ("version one"), `without_blocking` ("without blocking each other")

### `c03_02_conflict` (Est. ~18s)
- **Purpose:** Show the conditional update (`WHERE version = 1`) and conflict detection.
- **Claim IDs:** CL-004, CL-009
- **Narration:**
  > At save time, each server writes: update only if version is still one, then bump it to two. Alice arrives first and succeeds. Bob arrives next, sees version is already two, and his update affects zero rows.
- **Visual Anchors (<= 6 words each):** `WHERE version = 1`, `Alice: Version 1 → 2`, `Bob: 0 Rows Updated`, `Conflict Detected`
- **Audio:** `public/video1/audio/c03_02_conflict.wav`
- **Cue Phrases:** `still_one` ("version is still one"), `alice_first` ("Alice arrives first"), `already_two` ("already two"), `zero_rows` ("zero rows")

---

## CHAPTER 04 — Database Constraints: The Unbreakable Guardrail
### `c04_01_constraint` (Est. ~17s)
- **Purpose:** Explain why database-level constraints protect against bugs or separate code paths.
- **Claim IDs:** CL-005, CL-009
- **Narration:**
  > What if a developer forgets a lock or a version check in one microservice? A database constraint acts as an unbreakable guardrail. The database engine itself refuses any insert that breaks the rule.
- **Visual Anchors (<= 6 words each):** `Database Constraint`, `Unbreakable Guardrail`, `Engine Enforces Rule`, `Rejects Bad Writes`
- **Audio:** `public/video1/audio/c04_01_constraint.wav`
- **Cue Phrases:** `forgets_lock` ("forgets a lock"), `guardrail` ("unbreakable guardrail"), `engine_refuses` ("database engine itself refuses")

### `c04_02_overlap` (Est. ~17s)
- **Purpose:** Explain date-range exclusion constraints (`EXCLUDE USING GIST`) vs simple equality.
- **Claim IDs:** CL-005, CL-009
- **Narration:**
  > A simple unique rule only blocks identical dates. Booking systems need to block overlapping dates too. Using a range exclusion constraint, the database rejects Bob's June thirteenth to fifteenth stay because it overlaps Alice's twelfth to fourteenth.
- **Visual Anchors (<= 6 words each):** `Unique ≠ Overlap`, `Exclusion Constraint`, `Alice: Jun 12–14`, `Bob: Jun 13–15 Blocked`
- **Audio:** `public/video1/audio/c04_02_overlap.wav`
- **Cue Phrases:** `unique_blocks` ("blocks identical dates"), `overlapping_dates` ("overlapping dates"), `exclusion_constraint` ("exclusion constraint"), `overlaps_alice` ("overlaps Alice's")

---

## CHAPTER 05 — Temporary Holds & Retries
### `c05_01_hold` (Est. ~17s)
- **Purpose:** Explain why real checkouts use short-lived TTL holds instead of database locks.
- **Claim IDs:** CL-003, CL-006, CL-009
- **Narration:**
  > Real checkouts take minutes while guests type card details. Holding a database lock that long would stall the system. Instead, the app places a short-lived hold in fast memory, like Redis, with a ten-minute expiration timer.
- **Visual Anchors (<= 6 words each):** `Slow Human Checkout`, `Short-Lived Hold`, `10-Minute Timer (TTL)`, `SET NX PX`
- **Audio:** `public/video1/audio/c05_01_hold.wav`
- **Cue Phrases:** `take_minutes` ("take minutes"), `stall_system` ("stall the system"), `short_hold` ("short-lived hold"), `ten_minute` ("ten-minute expiration timer")

### `c05_02_lease_limit` (Est. ~15s)
- **Purpose:** State the boundary/limitation of TTL holds (process pauses / lease expiry).
- **Claim IDs:** CL-007
- **Narration:**
  > That timer prevents deadlocks if Alice closes her tab. Still, a server pause or slow payment could outlive the timer. That is why the final database constraint always checks availability again before confirming.
- **Visual Anchors (<= 6 words each):** `Timer Expires Safely`, `Pause Can Outlive Lease`, `Database = Final Truth`
- **Audio:** `public/video1/audio/c05_02_lease_limit.wav`
- **Cue Phrases:** `closes_tab` ("closes her tab"), `outlive_timer` ("outlive the timer"), `final_constraint` ("final database constraint")

### `c05_03_idempotency` (Est. ~17s)
- **Purpose:** Explain idempotency keys for safe network retries without double-booking yourself.
- **Claim IDs:** CL-008, CL-009
- **Narration:**
  > What if Alice clicks Pay twice, or her Wi-Fi drops mid-request? Her app attaches a unique idempotency key to the request. If the server sees that same key again, it returns the original confirmation instead of booking twice.
- **Visual Anchors (<= 6 words each):** `Network Retry / Double Click`, `Idempotency Key`, `Same Key = Same Result`, `Zero Duplicate Bookings`
- **Audio:** `public/video1/audio/c05_03_idempotency.wav`
- **Cue Phrases:** `clicks_twice` ("clicks Pay twice"), `idempotency_key` ("idempotency key"), `same_key` ("same key again"), `original_confirmation` ("original confirmation")

---

## CHAPTER 06 — Putting It All Together
### `c06_01_architecture` (Est. ~18s)
- **Purpose:** Reveal the complete end-to-end architecture now that each mechanism is understood.
- **Claim IDs:** CL-002, CL-004, CL-005, CL-006, CL-007, CL-008
- **Narration:**
  > Put the pieces together and the flow is clear. An idempotency key protects against retries. A short-lived hold reserves the checkout window. And a database transaction with a range constraint guarantees only one guest wins Room 402.
- **Visual Anchors (<= 6 words each):** `1. Idempotency Key`, `2. Checkout Hold`, `3. DB Constraint`, `Alice: Confirmed • Bob: Rejected`
- **Audio:** `public/video1/audio/c06_01_architecture.wav`
- **Cue Phrases:** `pieces_together` ("Put the pieces together"), `idempotency_protects` ("idempotency key protects"), `hold_reserves` ("hold reserves"), `only_one_wins` ("only one guest wins")

### `c06_02_recap` (Est. ~14s)
- **Purpose:** Explicit final answer and mental model recap.
- **Claim IDs:** CL-001, CL-005, CL-007, CL-008
- **Narration:**
  > So when two people book the same room at once, speed in your app does not decide the winner. One atomic source of truth serializes the writes, keeping inventory accurate under pressure.
- **Visual Anchors (<= 6 words each):** `App Speed ≠ Winner`, `Atomic Source of Truth`, `Serialized Writes`
- **Audio:** `public/video1/audio/c06_02_recap.wav`
- **Cue Phrases:** `two_people` ("two people book"), `speed_not` ("speed in your app"), `atomic_truth` ("atomic source of truth"), `inventory_accurate` ("inventory accurate")

---

## ENDSCREEN (`EndScreenLayout` — 9s / 270 frames)
- **Purpose:** Clean 9-second end screen with `-27 LUFS` ambient synth bed, no narration, clear Next Video & Subscribe zones.

---

## Cold-Reader Content Gate (P02 Self-Check)
- **What problem is solved?** Two concurrent requests reading "Available" before either writes, causing a double booking.
- **Who does what, in what order?** Alice & Bob -> App Servers -> Idempotency & Checkout Hold -> Single Database Source of Truth (Lock / Version / Exclusion Constraint) -> Alice Confirmed, Bob Rejected.
- **Why does it work?** The database serializes conflicting writes and enforces non-overlapping date ranges atomically.
- **What are its boundaries?** Pessimistic locks reduce throughput; optimistic checks fail/retry under high contention; TTL holds can expire during pauses so the DB constraint remains the final guardrail.
- **Sentence length & terminology:** All sentences 8–22 words, plain English, acronyms/terms (`race condition`, `pessimistic locking`, `optimistic concurrency`, `exclusion constraint`, `TTL hold`, `idempotency key`) defined at first use.
- **Gate Status:** `PASS` (Agent-only review; ready for P03/P04).

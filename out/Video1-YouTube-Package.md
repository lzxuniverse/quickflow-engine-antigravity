# Video #001 — YouTube Upload Package (DRAFT — Pending QA & Standalone Render)
- **Episode ID:** `Video1` (`#001`)
- **Playlist:** Billion-Dollar Systems Under the Hood
- **Final Video Filename:** `Video1-FullMaster.mp4` (not yet rendered; owner runs `npm run render -- --video 1` after Agent 02 QA)
- **Measured Timeline Runtime:** `08:24.03` (`15121 frames @ 30fps`, including 9s EndScreen)
- **Metadata Revision:** `draft-engine2-v2`

---

## FINAL TITLE (DRAFT)
```text
How Booking Systems Prevent Double Bookings (Under the Hood)
```
Character count: 59 characters (within 55–75 target; 100 max).

---

## FINAL DESCRIPTION (DRAFT)
```text
What happens when two people try to book the exact same room at the exact same millisecond? Discover how real booking systems prevent double bookings by serializing writes through a single source of truth.

In this episode of Billion-Dollar Systems Under the Hood, we trace Alice and Bob's competing requests for Room 402—from naive check-then-book race conditions to pessimistic row locks, optimistic version checks, database range exclusion constraints, short-lived checkout holds, and idempotency keys.

Chapters:
00:00 PROLOGUE • Two Clicks. One Room.
00:36 CHAPTER 01 • Why naive check-then-book fails
01:46 CHAPTER 02 • Pessimistic locking: lock first
03:00 CHAPTER 03 • Optimistic concurrency: check at commit
04:18 CHAPTER 04 • Database constraints: the unbreakable guardrail
05:31 CHAPTER 05 • Temporary holds, leases and idempotency
07:04 CHAPTER 06 • Putting it all together

Primary References:
- PostgreSQL Explicit Locking & Transaction Isolation: https://www.postgresql.org/docs/current/explicit-locking.html
- PostgreSQL Range Types & Exclusion Constraints: https://www.postgresql.org/docs/current/rangetypes.html
- Martin Fowler, Patterns of Enterprise Application Architecture (Optimistic / Pessimistic Offline Lock): https://martinfowler.com/eaaCatalog/optimisticOfflineLock.html
- Redis Distributed Locks: https://redis.io/docs/latest/develop/use/patterns/distributed-locks/
- Martin Kleppmann, How to do distributed locking: https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html
- Stripe API Idempotent Requests: https://docs.stripe.com/api/idempotent_requests

#SystemDesign #Database #Concurrency #SoftwareEngineering #UnderTheHood
```
Character count: 1,590 characters (within 5,000 max).

---

## FINAL QUIZ — VIEWER COPY
**Q1.** Why does a naive "check availability first, then save booking" flow fail when Alice and Bob click Book at the same millisecond?
- A) The database deletes the first booking automatically
- B) Both servers read "Available" before either writes, so both insert a booking
- C) Web browsers block simultaneous clicks on the same room
- D) The network automatically merges both bookings into one

**Q2.** In optimistic concurrency control, how does the database detect a conflict at save time without holding an upfront row lock?
- A) It pauses all read queries for 10 minutes
- B) It checks a version number (`WHERE version = 1`); if another writer already incremented it, 0 rows update
- C) It asks the user to solve a verification prompt
- D) It rejects all requests from Server B permanently

**Q3.** Why do booking systems still need a final database constraint even when using a 10-minute checkout hold in fast memory (like Redis)?
- A) Memory holds only work for single-night stays
- B) A server pause or slow payment can outlive the hold timer, so the database constraint remains the final source of truth
- C) Memory holds automatically charge the user's card twice
- D) Databases cannot store date ranges without a memory hold

---

## FINAL QUIZ — ANSWER KEY
- **Q1: B** — In a check-then-act race condition, both concurrent reads observe the room as available before either write commits, causing both inserts to succeed unless serialized.
- **Q2: B** — Optimistic concurrency reads a version number and performs a conditional update (`WHERE version = old_version`). If another writer already bumped the version, zero rows match and the conflict is caught.
- **Q3: B** — Short-lived TTL holds protect user experience during slow checkouts and prevent deadlocks if a tab closes, but a pause or delay can outlive the timer; the database constraint enforces correctness at commit time.

---

## TAGS (Optional)
```text
system design, double booking, race condition, database locking, optimistic concurrency, exclusion constraint, idempotency key, redis lock, software architecture, quickflow
```

## Status & Limitations
- **Status:** `DRAFT` — Generated during `P06` self-QA. Final render (`npm run render -- --video 1`) and Agent 02 QA approval pending.

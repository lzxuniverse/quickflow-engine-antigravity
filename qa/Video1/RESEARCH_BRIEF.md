# Video #001 — Research Brief
**Topic:** How Booking Systems Prevent Double Bookings  
**Playlist / Pillar:** Billion-Dollar Systems Under the Hood  
**As-Of Date:** 2026-12-06 (Asia/Saigon)  
**Format:** Conceptual explainer (synthetic illustrative scenario: Room 402, June 12–14, Alice & Bob)

## 1. Central Question & One-Sentence Answer
- **Central Question:** What happens when two people try to book the exact same room at the exact same time?
- **One-Sentence Answer:** Booking systems prevent double bookings by letting a single source of truth serialize competing writes—using database locks, version checks, or constraints—while temporary holds and idempotency keys handle slow checkouts and network retries.

## 2. Audience & Learning Outcome
- **Audience:** Curious international mass-tech viewers, developers, founders, and managers. No prior database-internals expertise assumed.
- **Learning Outcome:** A viewer can explain why a naive "check availability, then book" flow causes double bookings under concurrency, how pessimistic locking, optimistic concurrency, and database exclusion constraints prevent overlapping reservations, and why real booking flows pair short-lived checkout holds and idempotency keys with a final database guardrail.

## 3. Scope & Non-Goals
- **In Scope:**
  - Read-then-write race conditions (check-then-act / lost update)
  - Pessimistic row-level locking (`SELECT ... FOR UPDATE`) and isolation behavior
  - Optimistic concurrency control (version-checked conditional updates)
  - Database-level exclusion constraints for non-overlapping date ranges (`EXCLUDE USING GIST` + `btree_gist`)
  - Short-lived checkout holds (`SET ... NX PX` + safe token-checked release) and lease-expiry caveats
  - Idempotency keys for safe retries on network timeouts / double-clicks
- **Non-Goals:**
  - Proprietary internal architecture of specific companies (Airbnb, Booking.com, Ticketmaster)
  - Full payment gateway PCI compliance or multi-region active-active consensus protocols (Paxos/Raft)
  - Live production database benchmark claims

## 4. Primary Sources & Version Matrix
| Topic | Source | Publisher | Version / Date | URL |
|---|---|---|---|---|
| Row-level locking (`SELECT ... FOR UPDATE`) & MVCC isolation | PostgreSQL Documentation: Explicit Locking & Transaction Isolation | PostgreSQL Global Development Group | PostgreSQL 17 (current stable docs, accessed 2026-12-06) | https://www.postgresql.org/docs/current/explicit-locking.html ; https://www.postgresql.org/docs/current/transaction-iso.html |
| Range exclusion constraints (`EXCLUDE USING GIST`, `btree_gist`) | PostgreSQL Documentation: Range Types & `btree_gist` | PostgreSQL Global Development Group | PostgreSQL 17 (accessed 2026-12-06) | https://www.postgresql.org/docs/current/rangetypes.html ; https://www.postgresql.org/docs/current/btree-gist.html |
| Optimistic vs. Pessimistic Offline Lock | *Patterns of Enterprise Application Architecture* | Martin Fowler | Reference catalog (accessed 2026-12-06) | https://martinfowler.com/eaaCatalog/optimisticOfflineLock.html ; https://martinfowler.com/eaaCatalog/pessimisticOfflineLock.html |
| Distributed TTL holds (`SET NX PX` + Lua release) | Redis Documentation: Distributed Locks with Redis | Redis Ltd. | Current docs (accessed 2026-12-06) | https://redis.io/docs/latest/develop/use/patterns/distributed-locks/ |
| Process pauses, lease expiry & fencing tokens | "How to do distributed locking" | Martin Kleppmann | 2016-02-08 (accessed 2026-12-06) | https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html |
| Idempotent requests & retry safety | Stripe API Documentation: Idempotent Requests | Stripe, Inc. | API v1 docs (accessed 2026-12-06) | https://docs.stripe.com/api/idempotent_requests |

## 5. Conflicts, Trade-offs & Uncertainty
- **Locks vs. Optimistic Checks:** Pessimistic locking blocks concurrent writers upfront, reducing wasted work under high contention at the cost of lower throughput and lock wait times. Optimistic concurrency maximizes read/write throughput when conflicts are rare, but forces losing writers to fail and retry at commit time.
- **Distributed Locks vs. Database Constraints:** As Martin Kleppmann notes, TTL-based distributed locks (like Redis `SET NX PX`) can expire during long process/GC pauses, allowing a second client to acquire the lock while the first client still believes it holds it. Therefore, temporary checkout holds improve user experience, but the database constraint/transaction remains the final correctness guardrail.
- **Illustrative Scenario Note:** Room 402, Alice, Bob, and the 10-minute checkout timer are synthetic illustrative examples used to explain documented concurrency mechanisms clearly.

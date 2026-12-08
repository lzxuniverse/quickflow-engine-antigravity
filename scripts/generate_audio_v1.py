import asyncio
import hashlib
import json
import math
import re
import subprocess
import wave
from pathlib import Path

import edge_tts

ROOT = Path(r"E:\Media\remotion-quickflow")
AUDIO_DIR = ROOT / "public" / "video1" / "audio"
RAW_DIR = AUDIO_DIR / "raw"
SFX_DIR = ROOT / "public" / "video1" / "sfx"
OUT_DIR = ROOT / "out"
MANIFEST_PATH = ROOT / "public" / "video1" / "manifest.json"
TS_MANIFEST_PATH = ROOT / "src" / "data" / "video1Manifest.ts"

FFMPEG = str(ROOT / ".tools" / "ffmpeg" / "ffmpeg.exe")
VOICE = "en-US-ChristopherNeural"
FPS = 30
END_SCREEN_HOLD_SEC = 9.0

CLIPS_SPEC = [
    {
        "id": "p01_task",
        "chapter": "PROLOGUE",
        "chapterTitle": "PROLOGUE • Two Clicks. One Room.",
        "header": "TWO CLICKS. ONE ROOM.",
        "leadInSec": 0.15,
        "tailHoldSec": 0.35,
        "text": "Two people. One last hotel room. Both tap Book at the exact same moment—and both screens say Confirmed. Alice is on her phone, and Bob is on his laptop, both reserving Room 402 at Hotel Horizon for June twelfth to fourteenth. If the system lets both through, two guests arrive for one room, risking refunds, compensation, and broken trust.",
        "cues": [
            [
                "alice_bob",
                "Alice is on her phone, and Bob"
            ],
            [
                "room_402",
                "Room 402"
            ],
            [
                "same_ms",
                "exact same moment"
            ],
            [
                "sell_twice",
                "lets both through"
            ]
        ]
    },
    {
        "id": "p02_answer",
        "chapter": "PROLOGUE",
        "chapterTitle": "PROLOGUE • Two Clicks. One Room.",
        "header": "CHECKING IS NOT RESERVING",
        "leadInSec": 0.0,
        "tailHoldSec": 0.4,
        "text": "Here is the catch: checking whether a room is free is never enough to reserve it safely. Separate servers can read the exact same availability before either one saves a booking. Let's trace how real booking systems decide who wins—and how they handle slow payments, retries, and timeouts.",
        "cues": [
            [
                "source_truth",
                "checking whether a room is free"
            ],
            [
                "web_servers",
                "Separate servers"
            ],
            [
                "single_checkpoint",
                "saves a booking"
            ],
            [
                "one_win",
                "decide who wins"
            ]
        ]
    },
    {
        "id": "c01_01_race",
        "chapter": "CHAPTER 01",
        "chapterTitle": "CHAPTER 01 • Why both customers think the room is free",
        "header": "WHY CHECK-THEN-BOOK FAILS",
        "leadInSec": 0.15,
        "tailHoldSec": 0.35,
        "text": "Suppose a simple booking app checks availability first, then saves the reservation. Server A asks the database about Room 402 for Alice and reads that it is free. At the same instant, Server B checks for Bob and gets the exact same answer: still free.",
        "cues": [
            [
                "checks_first",
                "checks availability first"
            ],
            [
                "server_a",
                "Server A"
            ],
            [
                "server_b",
                "Server B"
            ],
            [
                "also_available",
                "still free"
            ]
        ]
    },
    {
        "id": "c01_02_gap",
        "chapter": "CHAPTER 01",
        "chapterTitle": "CHAPTER 01 • Why both customers think the room is free",
        "header": "THE DANGER IN THE GAP",
        "leadInSec": 0.0,
        "tailHoldSec": 0.35,
        "text": "Even a brief pause between checking and saving—for example, five milliseconds while the app checks pricing or waits on a network call—is enough to break things. During that tiny window, the database has not changed yet, so both servers move ahead believing the room is theirs.",
        "cues": [
            [
                "five_ms",
                "five milliseconds"
            ],
            [
                "validates",
                "checks pricing"
            ],
            [
                "still_free",
                "not changed yet"
            ]
        ]
    },
    {
        "id": "c01_03_collision",
        "chapter": "CHAPTER 01",
        "chapterTitle": "CHAPTER 01 • Why both customers think the room is free",
        "header": "THE RACE CONDITION",
        "leadInSec": 0.0,
        "tailHoldSec": 0.35,
        "text": "Neither server knows the other one just checked. Both send a save request, and the database records two bookings for the same room. Two individually reasonable steps combine into a broken outcome—what engineers call a race condition, where operations race between checking a fact and acting on it.",
        "cues": [
            [
                "neither_knows",
                "Neither server knows"
            ],
            [
                "two_rows",
                "two bookings for the same room"
            ],
            [
                "race_condition",
                "race condition"
            ],
            [
                "acting_on_it",
                "acting on it"
            ]
        ]
    },
    {
        "id": "c01_04_isolation",
        "chapter": "CHAPTER 01",
        "chapterTitle": "CHAPTER 01 • Why both customers think the room is free",
        "header": "WHY DEFAULT ISOLATION ALLOWS IT",
        "leadInSec": 0.0,
        "tailHoldSec": 0.4,
        "text": "You might assume wrapping both steps in a database transaction fixes this automatically. In reality, it depends on the database engine and its isolation settings. Under common defaults like Read Committed, ordinary availability reads do not block competing writes—so until someone saves, both transactions still see Room 402 as free.",
        "cues": [
            [
                "wrap_transaction",
                "database transaction"
            ],
            [
                "read_committed",
                "Read Committed"
            ],
            [
                "never_block",
                "do not block competing writes"
            ],
            [
                "still_see",
                "still see Room 402"
            ]
        ]
    },
    {
        "id": "c02_01_lock",
        "chapter": "CHAPTER 02",
        "chapterTitle": "CHAPTER 02 • Alternative 1: Letting one customer go first",
        "header": "PESSIMISTIC LOCKING: LOCK FIRST",
        "leadInSec": 0.15,
        "tailHoldSec": 0.35,
        "text": "One strategy is to lock Room 402's inventory row the moment someone checks it. When Alice's transaction reads that room record, it asks the database for an exclusive row lock. Nobody else can modify or lock that room row until Alice finishes—a cautious approach engineers call pessimistic locking.",
        "cues": [
            [
                "pessimistic",
                "pessimistic locking"
            ],
            [
                "select_for_update",
                "inventory row"
            ],
            [
                "row_lock",
                "exclusive row lock"
            ],
            [
                "alice_finishes",
                "Alice finishes"
            ]
        ]
    },
    {
        "id": "c02_02_queue",
        "chapter": "CHAPTER 02",
        "chapterTitle": "CHAPTER 02 • Alternative 1: Letting one customer go first",
        "header": "SERIALIZING THE QUEUE",
        "leadInSec": 0.0,
        "tailHoldSec": 0.35,
        "text": "Think of it like a single-lane checkout line. Bob's transaction has to wait behind Alice's lock instead of rushing ahead. The moment Alice confirms her stay, the lock opens—Bob wakes up, sees Room 402 is already taken, and receives a clean Sold Out message.",
        "cues": [
            [
                "must_wait",
                "wait behind"
            ],
            [
                "lock_releases",
                "lock opens"
            ],
            [
                "room_taken",
                "already taken"
            ],
            [
                "cleanly_rejects",
                "clean Sold Out"
            ]
        ]
    },
    {
        "id": "c02_03_tradeoff",
        "chapter": "CHAPTER 02",
        "chapterTitle": "CHAPTER 02 • Alternative 1: Letting one customer go first",
        "header": "LOCKING TRADE-OFFS & DEADLOCKS",
        "leadInSec": 0.0,
        "tailHoldSec": 0.35,
        "text": "Upfront locking works well when many buyers compete for the same scarce room, because losers do not waste work retrying. Under heavy traffic, though, waiting lines can slow throughput. In a separate hypothetical two-room case—say Alice locks Room 402 then asks for Room 403 while Bob does the reverse—both freeze in a deadlock until the database aborts one.",
        "cues": [
            [
                "slows_traffic",
                "slow throughput"
            ],
            [
                "deadlock",
                "deadlock"
            ],
            [
                "aborts_one",
                "aborts one"
            ]
        ]
    },
    {
        "id": "c02_04_skip_locked",
        "chapter": "CHAPTER 02",
        "chapterTitle": "CHAPTER 02 • Alternative 1: Letting one customer go first",
        "header": "AVOIDING WAIT QUEUES: SKIP LOCKED",
        "leadInSec": 0.0,
        "tailHoldSec": 0.4,
        "text": "To avoid long waits, databases offer faster lock options. One option fails immediately if a row is locked instead of making Bob wait. Another, called Skip Locked, lets Bob jump past locked Room 402 to an open Room 403—useful only when equivalent rooms exist that still match his dates.",
        "cues": [
            [
                "nowait",
                "fails immediately"
            ],
            [
                "skip_locked",
                "Skip Locked"
            ],
            [
                "next_open",
                "open Room 403"
            ]
        ]
    },
    {
        "id": "c03_01_optimistic",
        "chapter": "CHAPTER 03",
        "chapterTitle": "CHAPTER 03 • Alternative 2: Catching conflicts at save time",
        "header": "OPTIMISTIC CONCURRENCY",
        "leadInSec": 0.15,
        "tailHoldSec": 0.35,
        "text": "An alternative strategy assumes collisions are rare and skips upfront locks completely. Instead of blocking Bob, the database attaches a version number—say, version one—to Room 402. Both Alice and Bob read the room freely at the same time, an approach called optimistic concurrency.",
        "cues": [
            [
                "optimistic",
                "optimistic concurrency"
            ],
            [
                "version_one",
                "version one"
            ],
            [
                "without_blocking",
                "freely at the same time"
            ]
        ]
    },
    {
        "id": "c03_02_conflict",
        "chapter": "CHAPTER 03",
        "chapterTitle": "CHAPTER 03 • Alternative 2: Catching conflicts at save time",
        "header": "VERIFY VERSION AT COMMIT",
        "leadInSec": 0.0,
        "tailHoldSec": 0.35,
        "text": "When it is time to save, each server asks the database to book the room only if it is still on version one, then bump it to version two. Alice arrives first and wins. Bob arrives next, sees the room has already moved to version two, and his update is rejected.",
        "cues": [
            [
                "still_one",
                "still on version one"
            ],
            [
                "alice_first",
                "Alice arrives first"
            ],
            [
                "already_two",
                "version two"
            ],
            [
                "zero_rows",
                "update is rejected"
            ]
        ]
    },
    {
        "id": "c03_03_retry",
        "chapter": "CHAPTER 03",
        "chapterTitle": "CHAPTER 03 • Alternative 2: Catching conflicts at save time",
        "header": "RETRY STORMS UNDER CONTENTION",
        "leadInSec": 0.0,
        "tailHoldSec": 0.35,
        "text": "That rejection tells Bob's server someone else saved first. If other rooms remain, his server can reload the new version and retry; for a single Room 402, Bob sees Sold Out. Optimistic checks scale well when reads outnumber writes—but under extreme flash-sale contention on one item, repeated retries can overload the database.",
        "cues": [
            [
                "signals_conflict",
                "saved first"
            ],
            [
                "can_retry",
                "and retry"
            ],
            [
                "flash_sale",
                "flash-sale contention"
            ],
            [
                "thrash",
                "overload the database"
            ]
        ]
    },
    {
        "id": "c03_04_serializable",
        "chapter": "CHAPTER 03",
        "chapterTitle": "CHAPTER 03 • Alternative 2: Catching conflicts at save time",
        "header": "SERIALIZABLE ISOLATION",
        "leadInSec": 0.0,
        "tailHoldSec": 0.4,
        "text": "Some databases also offer a strictest isolation level called Serializable. Rather than requiring manual version columns, the engine ensures concurrent transactions behave as if they ran one at a time—either by holding range locks or detecting conflicts and aborting one transaction so the application can safely retry or decline.",
        "cues": [
            [
                "serializable",
                "Serializable"
            ],
            [
                "tracks_deps",
                "one at a time"
            ],
            [
                "aborts_bob",
                "aborting one transaction"
            ]
        ]
    },
    {
        "id": "c04_01_constraint",
        "chapter": "CHAPTER 04",
        "chapterTitle": "CHAPTER 04 • The database's final line of defense",
        "header": "FINAL LINE OF DEFENSE",
        "leadInSec": 0.15,
        "tailHoldSec": 0.35,
        "text": "Suppose a developer ships a new microservice or admin script and forgets the lock or version check. Application code can be fragile. That is why engineers place strict rules—called database constraints—inside the storage engine itself, giving the database a final line of defense no matter which service writes.",
        "cues": [
            [
                "forgets_lock",
                "forgets the lock"
            ],
            [
                "guardrail",
                "database constraints"
            ],
            [
                "engine_refuses",
                "final line of defense"
            ]
        ]
    },
    {
        "id": "c04_02_unique_trap",
        "chapter": "CHAPTER 04",
        "chapterTitle": "CHAPTER 04 • The database's final line of defense",
        "header": "WHY UNIQUE CONSTRAINTS FAIL",
        "leadInSec": 0.0,
        "tailHoldSec": 0.35,
        "text": "Here is a subtle trap: a standard unique constraint only blocks identical values. Suppose Alice still books June twelfth to fifteenth, while in a hypothetical date variation Bob picks June thirteenth to fifteenth. Because their check-in dates differ, a basic unique rule lets both rows save—double-booking the night of June thirteenth.",
        "cues": [
            [
                "unique_trap",
                "unique constraint"
            ],
            [
                "alice_dates",
                "June twelfth to fifteenth"
            ],
            [
                "bob_dates",
                "June thirteenth to fifteenth"
            ],
            [
                "double_night",
                "night of June thirteenth"
            ]
        ]
    },
    {
        "id": "c04_03_exclusion",
        "chapter": "CHAPTER 04",
        "chapterTitle": "CHAPTER 04 • The database's final line of defense",
        "header": "RANGE EXCLUSION CONSTRAINTS",
        "leadInSec": 0.0,
        "tailHoldSec": 0.35,
        "text": "To catch overlapping stays, databases like PostgreSQL support range exclusion constraints. Instead of comparing single dates, the database checks two conditions together: is it the same room, and do the stay dates overlap? When Bob's stay overlaps Alice's, the engine rejects the booking automatically.",
        "cues": [
            [
                "exclusion",
                "range exclusion constraints"
            ],
            [
                "same_room",
                "same room"
            ],
            [
                "ranges_overlap",
                "stay dates overlap"
            ],
            [
                "blocks_insert",
                "rejects the booking"
            ]
        ]
    },
    {
        "id": "c04_04_multi_unit",
        "chapter": "CHAPTER 04",
        "chapterTitle": "CHAPTER 04 • The database's final line of defense",
        "header": "COUNTED POOLS VS NAMED ROOMS",
        "leadInSec": 0.0,
        "tailHoldSec": 0.4,
        "text": "Now suppose in a different hotel model, Horizon sells ten identical King rooms instead of a named Room 402. You cannot block dates on one fixed room number there. Instead, the database subtracts one atomically across every requested night while checking availability never drops below zero—and if even one night is sold out, the entire transaction rolls back.",
        "cues": [
            [
                "ten_rooms",
                "ten identical King rooms"
            ],
            [
                "check_constraint",
                "below zero"
            ],
            [
                "atomic_decrement",
                "every requested night"
            ]
        ]
    },
    {
        "id": "c05_01_hold",
        "chapter": "CHAPTER 05",
        "chapterTitle": "CHAPTER 05 • Handling real-world checkouts, retries and failures",
        "header": "SHORT-LIVED CHECKOUT HOLDS",
        "leadInSec": 0.15,
        "tailHoldSec": 0.35,
        "text": "Real checkouts take minutes while guests type card details or wait on a slow payment gateway. Holding a database row lock that long would stall other traffic. Instead, many platforms place a temporary hold in fast memory—such as Redis—giving Alice a ten-minute countdown without tying up the database.",
        "cues": [
            [
                "take_minutes",
                "take minutes"
            ],
            [
                "stall_system",
                "stall other traffic"
            ],
            [
                "short_hold",
                "temporary hold"
            ],
            [
                "ten_minute",
                "ten-minute countdown"
            ]
        ]
    },
    {
        "id": "c05_02_safe_release",
        "chapter": "CHAPTER 05",
        "chapterTitle": "CHAPTER 05 • Handling real-world checkouts, retries and failures",
        "header": "ATOMIC HOLD RELEASE",
        "leadInSec": 0.0,
        "tailHoldSec": 0.35,
        "text": "When creating that hold, the system stamps it with a unique ownership token for Alice. If she cancels, the store must verify her token and delete the hold in one single atomic step. Otherwise, if her hold expired between checking and deleting, Alice's cleanup could accidentally erase Bob's brand-new hold.",
        "cues": [
            [
                "set_nx",
                "creating that hold"
            ],
            [
                "random_token",
                "ownership token"
            ],
            [
                "lua_script",
                "one single atomic step"
            ]
        ]
    },
    {
        "id": "c05_03_lease_limit",
        "chapter": "CHAPTER 05",
        "chapterTitle": "CHAPTER 05 • Handling real-world checkouts, retries and failures",
        "header": "WHY TIMERS NEED A BACKUP",
        "leadInSec": 0.0,
        "tailHoldSec": 0.35,
        "text": "If Alice closes her browser tab, that ten-minute timer expires automatically instead of leaving the room stuck forever. Still, a paused server or slow payment response can outlive any timer. A temporary hold is only a coordination aid—it never replaces the database's final check before confirming.",
        "cues": [
            [
                "closes_tab",
                "closes her browser tab"
            ],
            [
                "outlive_lease",
                "outlive any timer"
            ],
            [
                "final_constraint",
                "final check"
            ]
        ]
    },
    {
        "id": "c05_04_idempotency",
        "chapter": "CHAPTER 05",
        "chapterTitle": "CHAPTER 05 • Handling real-world checkouts, retries and failures",
        "header": "IDEMPOTENCY KEYS FOR RETRIES",
        "leadInSec": 0.0,
        "tailHoldSec": 0.35,
        "text": "To survive double-clicks or network timeouts, the app attaches a unique idempotency key to Alice's checkout request. When properly enforced on the server, seeing that same key again returns her original result instead of charging her card twice. That prevents duplicate payments for Alice—while database rules still prevent Bob from booking the same room.",
        "cues": [
            [
                "clicks_twice",
                "double-clicks"
            ],
            [
                "idempotency_key",
                "idempotency key"
            ],
            [
                "same_key",
                "same key again"
            ],
            [
                "original_confirmation",
                "original result"
            ]
        ]
    },
    {
        "id": "c05_05_fencing",
        "chapter": "CHAPTER 05",
        "chapterTitle": "CHAPTER 05 • Handling real-world checkouts, retries and failures",
        "header": "FENCING TOKENS FOR ZOMBIE WRITES",
        "leadInSec": 0.0,
        "tailHoldSec": 0.4,
        "text": "Suppose Alice's server freezes after her hold expires, then wakes up late and tries to save anyway. A lock service can issue an ever-increasing fencing token—say, thirty-three for Alice and thirty-four for Bob. Provided the storage engine records the highest accepted token and rejects anything lower than thirty-four, stale writes fail safely.",
        "cues": [
            [
                "fencing_token",
                "fencing token"
            ],
            [
                "token_33",
                "thirty-three"
            ],
            [
                "token_34",
                "thirty-four"
            ]
        ]
    },
    {
        "id": "c06_01_architecture",
        "chapter": "CHAPTER 06",
        "chapterTitle": "CHAPTER 06 • The complete architecture & final outcome",
        "header": "THE COMPLETE BOOKING PIPELINE",
        "leadInSec": 0.15,
        "tailHoldSec": 0.35,
        "text": "Put the full workflow together and every stage has a clear job. Displayed availability lets Alice start checkout; an idempotency key protects retries; and a temporary hold reserves her payment window. Next, the gateway authorizes payment, the database confirms Room 402 atomically, and payment captures—or if capture fails after confirmation, or a late payment arrives after the hold expired, recovery cancels the booking or refunds the charge.",
        "cues": [
            [
                "layer_one",
                "idempotency key"
            ],
            [
                "layer_two",
                "temporary hold"
            ],
            [
                "layer_three",
                "confirms Room 402 atomically"
            ],
            [
                "only_one_wins",
                "cancels the booking"
            ]
        ]
    },
    {
        "id": "c06_02_choosing",
        "chapter": "CHAPTER 06",
        "chapterTitle": "CHAPTER 06 • The complete architecture & final outcome",
        "header": "CHOOSING THE RIGHT STRATEGY",
        "leadInSec": 0.0,
        "tailHoldSec": 0.35,
        "text": "In practice, no single design fits every booking platform. Teams often choose upfront locks for scarce high-collision items, version checks when browsing dwarfs bookings, and temporary holds paired with database constraints when human checkouts take minutes. Every choice trades off contention, latency, and recovery complexity.",
        "cues": [
            [
                "pessimistic_hot",
                "upfront locks"
            ],
            [
                "optimistic_reads",
                "version checks"
            ],
            [
                "safety_net",
                "database constraints"
            ]
        ]
    },
    {
        "id": "c06_03_ux_reality",
        "chapter": "CHAPTER 06",
        "chapterTitle": "CHAPTER 06 • The complete architecture & final outcome",
        "header": "CLEAR FEEDBACK AT CHECKOUT",
        "leadInSec": 0.0,
        "tailHoldSec": 0.35,
        "text": "Great platforms also turn these guarantees into honest user experience. They show Alice a live hold countdown while she pays, and re-check the database before charging Bob so he learns Room 402 is sold out upfront—backed by automatic refunds if a rare timing race slips through.",
        "cues": [
            [
                "live_countdown",
                "live hold countdown"
            ],
            [
                "before_payment",
                "before charging Bob"
            ]
        ]
    },
    {
        "id": "c06_04_recap",
        "chapter": "CHAPTER 06",
        "chapterTitle": "CHAPTER 06 • The complete architecture & final outcome",
        "header": "ONE ATOMIC SOURCE OF TRUTH",
        "leadInSec": 0.0,
        "tailHoldSec": 0.45,
        "text": "So when two people click Book at the exact same moment, which app server responds fastest does not decide who gets the room. One atomic source of truth makes the final call—confirming Alice and protecting Bob. But what happens when that same room is being sold across several different booking websites at once? That is a whole new synchronization problem.",
        "cues": [
            [
                "two_people",
                "two people click Book"
            ],
            [
                "speed_not",
                "responds fastest"
            ],
            [
                "atomic_truth",
                "One atomic source of truth"
            ],
            [
                "inventory_accurate",
                "booking websites at once"
            ]
        ]
    }
]

def to_spoken_text(clean_text: str) -> str:
    return clean_text


def norm_tokens(s: str) -> list[str]:
    s = s.replace("’", "'").replace("“", '"').replace("”", '"').replace("—", " ")
    return re.findall(r"[a-zA-Z0-9]+(?:'[a-zA-Z]+)?", s.lower())


def find_phrase_time(word_events: list[dict], phrase: str) -> tuple[float | None, bool]:
    phrase_toks = norm_tokens(phrase)
    if not phrase_toks or not word_events:
        return None, False

    flat: list[tuple[str, float]] = []
    for ev in word_events:
        for t in norm_tokens(ev["text"]):
            flat.append((t, ev["startSec"]))

    n = len(phrase_toks)
    for i in range(len(flat) - n + 1):
        if [flat[j][0] for j in range(i, i + n)] == phrase_toks:
            return round(flat[i][1], 3), True

    phrase_plain = [t.replace("'", "") for t in phrase_toks]
    for i in range(len(flat) - n + 1):
        if [flat[j][0].replace("'", "") for j in range(i, i + n)] == phrase_plain:
            return round(flat[i][1], 3), True

    return None, False


def build_caption_segments(clean_text: str, word_events: list[dict], duration_sec: float) -> list[dict]:
    if not word_events:
        return [{"startSec": 0.0, "endSec": round(duration_sec, 3), "text": clean_text}]

    display_words = [dict(w) for w in word_events]
    clean_chunks = clean_text.split()
    if len(clean_chunks) == len(display_words):
        for idx, ch in enumerate(clean_chunks):
            display_words[idx]["text"] = ch

    segments = []
    cur = []
    cur_len = 0
    total_w = len(display_words)
    for idx_w, w in enumerate(display_words):
        cur.append(w)
        cur_len += len(w["text"]) + 1
        ends_sentence = w["text"].endswith((".", "?", "!", ":", ";", ".”"))
        rem_to_end = 0
        rem_chars = 0
        for j in range(idx_w + 1, min(total_w, idx_w + 4)):
            rem_to_end += 1
            rem_chars += len(display_words[j]["text"]) + 1
            if display_words[j]["text"].endswith((".", "?", "!", ":", ";", ".”")):
                break
        else:
            rem_to_end = 99

        would_orphan = rem_to_end <= 2 and (cur_len + rem_chars) <= 84
        trailing_linker = w["text"].lower().rstrip(",.") in {
            "a", "an", "the", "to", "for", "of", "in", "on", "and", "or", "every", "its", "their", "one"
        }
        if (ends_sentence and len(cur) >= 5) or (
            not would_orphan
            and not trailing_linker
            and (cur_len >= 72 or len(cur) >= 12)
        ):
            segments.append(
                {
                    "startSec": round(cur[0]["startSec"], 3),
                    "endSec": round(cur[-1]["endSec"], 3),
                    "text": " ".join(x["text"] for x in cur),
                }
            )
            cur = []
            cur_len = 0
    if cur:
        segments.append(
            {
                "startSec": round(cur[0]["startSec"], 3),
                "endSec": round(min(duration_sec, cur[-1]["endSec"] + 0.1), 3),
                "text": " ".join(x["text"] for x in cur),
            }
        )
    return segments


def get_wav_duration(wav_path: Path) -> float:
    with wave.open(str(wav_path), "rb") as wf:
        return wf.getnframes() / float(wf.getframerate())


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def fmt_srt_time(sec: float) -> str:
    ms = int(round(max(0.0, sec) * 1000))
    hrs = ms // 3_600_000
    ms %= 3_600_000
    mins = ms // 60_000
    ms %= 60_000
    secs = ms // 1000
    ms %= 1000
    return f"{hrs:02d}:{mins:02d}:{secs:02d},{ms:03d}"


def fmt_yt_time(sec: float) -> str:
    total = int(round(max(0.0, sec)))
    mins = total // 60
    secs = total % 60
    return f"{mins:02d}:{secs:02d}"


def wrap_caption(text: str) -> str:
    words = text.split()
    if len(text) <= 42 or len(words) < 2:
        return text
    fitting = [
        i for i in range(1, len(words))
        if max(len(" ".join(words[:i])), len(" ".join(words[i:]))) <= 42
    ]
    candidates = fitting or list(range(1, len(words)))
    linkers = {"a", "an", "the", "to", "for", "of", "in", "on", "and", "or", "not"}
    def cost(i):
        left, right = " ".join(words[:i]), " ".join(words[i:])
        return max(len(left), len(right)) + (12 if words[i - 1].lower().strip(",.") in linkers else 0)
    split = min(candidates, key=cost)
    return " ".join(words[:split]) + "\n" + " ".join(words[split:])


async def generate_one_clip(spec: dict) -> dict:
    clip_id = spec["id"]
    clean_text = spec["text"]
    spoken_text = to_spoken_text(clean_text)

    mp3_path = RAW_DIR / f"{clip_id}.mp3"
    wav_path = AUDIO_DIR / f"{clip_id}.wav"

    comm = edge_tts.Communicate(spoken_text, VOICE, boundary="WordBoundary")
    audio_chunks = bytearray()
    word_events = []

    async for chunk in comm.stream():
        if chunk["type"] == "audio":
            audio_chunks.extend(chunk["data"])
        elif chunk["type"] == "WordBoundary":
            start_s = chunk["offset"] / 10_000_000.0
            dur_s = chunk["duration"] / 10_000_000.0
            word_events.append(
                {
                    "text": chunk["text"],
                    "startSec": round(start_s, 3),
                    "endSec": round(start_s + dur_s, 3),
                }
            )

    mp3_path.write_bytes(bytes(audio_chunks))

    cmd_ffmpeg = [
        FFMPEG,
        "-y",
        "-i",
        str(mp3_path),
        "-af",
        "loudnorm=I=-14:TP=-1.5:LRA=7",
        "-ar",
        "48000",
        "-ac",
        "2",
        "-c:a",
        "pcm_s16le",
        str(wav_path),
    ]
    subprocess.run(cmd_ffmpeg, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)

    audio_dur = round(get_wav_duration(wav_path), 3)
    audio_hash = sha256_file(wav_path)[:16]

    cues_out = []
    for cue_id, phrase in spec["cues"]:
        at_sec, verified = find_phrase_time(word_events, phrase)
        cues_out.append(
            {
                "id": cue_id,
                "phrase": phrase,
                "atSec": at_sec,
                "verified": verified,
            }
        )

    lead_in = spec["leadInSec"]
    tail_hold = spec["tailHoldSec"]
    total_sec = lead_in + audio_dur + tail_hold
    clip_frames = math.ceil(total_sec * FPS)

    captions = build_caption_segments(clean_text, word_events, audio_dur)

    unverified = [c["id"] for c in cues_out if not c["verified"]]
    status = "OK" if not unverified else f"UNVERIFIED: {unverified}"
    print(f"  [{clip_id}] {audio_dur:.2f}s ({clip_frames}f) | {len(cues_out)} cues -> {status}")

    return {
        "id": clip_id,
        "chapter": spec["chapter"],
        "chapterTitle": spec["chapterTitle"],
        "header": spec["header"],
        "src": f"video1/audio/{clip_id}.wav",
        "rawSrc": f"video1/audio/raw/{clip_id}.mp3",
        "text": clean_text,
        "spokenText": spoken_text,
        "audioDurationSec": audio_dur,
        "leadInSec": lead_in,
        "tailHoldSec": tail_hold,
        "durationFrames": clip_frames,
        "audioHash": audio_hash,
        "cues": cues_out,
        "captions": captions,
    }


async def main():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    SFX_DIR.mkdir(parents=True, exist_ok=True)
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    print(f"\nGenerating {len(CLIPS_SPEC)} narration clips with {VOICE} (WordBoundary alignment)...")
    clips_out = []
    global_frame = 0
    for spec in CLIPS_SPEC:
        clip = await generate_one_clip(spec)
        clip["startFrame"] = global_frame
        clip["endFrame"] = global_frame + clip["durationFrames"]
        global_frame = clip["endFrame"]
        clips_out.append(clip)

    end_screen_frames = math.ceil(END_SCREEN_HOLD_SEC * FPS)
    total_frames = global_frame + end_screen_frames

    chapters = []
    seen = {}
    for c in clips_out:
        ch = c["chapter"]
        if ch not in seen:
            entry = {
                "chapter": ch,
                "title": c["chapterTitle"],
                "startFrame": c["startFrame"],
                "endFrame": c["endFrame"],
                "clipIds": [c["id"]],
            }
            seen[ch] = entry
            chapters.append(entry)
        else:
            seen[ch]["endFrame"] = c["endFrame"]
            seen[ch]["clipIds"].append(c["id"])

    for ch in chapters:
        ch["durationFrames"] = ch["endFrame"] - ch["startFrame"]
        ch["startSec"] = round(ch["startFrame"] / FPS, 3)

    manifest = {
        "videoId": 1,
        "title": "How Booking Systems Prevent Double Bookings",
        "fps": FPS,
        "width": 1920,
        "height": 1080,
        "voice": VOICE,
        "totalAudioClips": len(clips_out),
        "narrationEndFrame": global_frame,
        "endScreenHoldSec": END_SCREEN_HOLD_SEC,
        "endScreenFrames": end_screen_frames,
        "totalFrames": total_frames,
        "totalDurationSec": round(total_frames / FPS, 3),
        "sfx": {
            "chapterLock": "video1/sfx/sfx_armor_chapter_lock.wav",
            "clipSnap": "video1/sfx/sfx_armor_clip_snap.wav",
            "endScreenBed": "video1/sfx/sfx_endscreen_bed.wav",
        },
        "chapters": chapters,
        "clips": clips_out,
    }

    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")

    TS_MANIFEST_PATH.parent.mkdir(parents=True, exist_ok=True)
    TS_MANIFEST_PATH.write_text(
        "// Auto-generated from public/video1/manifest.json — DO NOT EDIT MANUALLY\n"
        "export const VIDEO1_MANIFEST = "
        + json.dumps(manifest, indent=2, ensure_ascii=False)
        + " as const;\n",
        encoding="utf-8",
    )

    srt_blocks = []
    srt_idx = 1
    for c in clips_out:
        clip_start_sec = (c["startFrame"] + math.floor(c["leadInSec"] * FPS + 0.5)) / FPS
        for seg in c["captions"]:
            s_sec = clip_start_sec + seg["startSec"]
            e_sec = clip_start_sec + seg["endSec"]
            srt_blocks.append(
                f"{srt_idx}\n{fmt_srt_time(s_sec)} --> {fmt_srt_time(e_sec)}\n{wrap_caption(seg['text'])}"
            )
            srt_idx += 1

    srt_path = OUT_DIR / "Video1-Captions.en.srt"
    srt_path.write_text("\n\n".join(srt_blocks) + "\n", encoding="utf-8")

    yt_lines = []
    for ch in chapters:
        yt_lines.append(f"{fmt_yt_time(ch['startSec'])} {ch['title']}")
    chapters_path = OUT_DIR / "video1-chapters.txt"
    chapters_path.write_text("\n".join(yt_lines) + "\n", encoding="utf-8")

    mins = int(manifest["totalDurationSec"] // 60)
    secs = manifest["totalDurationSec"] % 60
    print(f"\nDONE! Total runtime: {mins}:{secs:05.2f} ({total_frames} frames @ {FPS}fps)")
    print("Saved:", MANIFEST_PATH)
    print("Saved:", TS_MANIFEST_PATH)
    print("Saved:", srt_path)
    print("Saved:", chapters_path)


if __name__ == "__main__":
    asyncio.run(main())

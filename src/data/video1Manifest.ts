// Auto-generated from public/video1/manifest.json — DO NOT EDIT MANUALLY
export const VIDEO1_MANIFEST = {
  "videoId": 1,
  "title": "How Booking Systems Prevent Double Bookings",
  "fps": 30,
  "width": 1920,
  "height": 1080,
  "voice": "en-US-ChristopherNeural",
  "totalAudioClips": 27,
  "narrationEndFrame": 17510,
  "endScreenHoldSec": 9.0,
  "endScreenFrames": 270,
  "totalFrames": 17780,
  "totalDurationSec": 592.667,
  "sfx": {
    "chapterLock": "video1/sfx/sfx_armor_chapter_lock.wav",
    "clipSnap": "video1/sfx/sfx_armor_clip_snap.wav",
    "endScreenBed": "video1/sfx/sfx_endscreen_bed.wav"
  },
  "chapters": [
    {
      "chapter": "PROLOGUE",
      "title": "PROLOGUE • Two Clicks. One Room.",
      "startFrame": 0,
      "endFrame": 1402,
      "clipIds": [
        "p01_task",
        "p02_answer"
      ],
      "durationFrames": 1402,
      "startSec": 0.0
    },
    {
      "chapter": "CHAPTER 01",
      "title": "CHAPTER 01 • Why both customers think the room is free",
      "startFrame": 1402,
      "endFrame": 3744,
      "clipIds": [
        "c01_01_race",
        "c01_02_gap",
        "c01_03_collision",
        "c01_04_isolation"
      ],
      "durationFrames": 2342,
      "startSec": 46.733
    },
    {
      "chapter": "CHAPTER 02",
      "title": "CHAPTER 02 • Alternative 1: Letting one customer go first",
      "startFrame": 3744,
      "endFrame": 6337,
      "clipIds": [
        "c02_01_lock",
        "c02_02_queue",
        "c02_03_tradeoff",
        "c02_04_skip_locked"
      ],
      "durationFrames": 2593,
      "startSec": 124.8
    },
    {
      "chapter": "CHAPTER 03",
      "title": "CHAPTER 03 • Alternative 2: Catching conflicts at save time",
      "startFrame": 6337,
      "endFrame": 8826,
      "clipIds": [
        "c03_01_optimistic",
        "c03_02_conflict",
        "c03_03_retry",
        "c03_04_serializable"
      ],
      "durationFrames": 2489,
      "startSec": 211.233
    },
    {
      "chapter": "CHAPTER 04",
      "title": "CHAPTER 04 • The database's final line of defense",
      "startFrame": 8826,
      "endFrame": 11472,
      "clipIds": [
        "c04_01_constraint",
        "c04_02_unique_trap",
        "c04_03_exclusion",
        "c04_04_multi_unit"
      ],
      "durationFrames": 2646,
      "startSec": 294.2
    },
    {
      "chapter": "CHAPTER 05",
      "title": "CHAPTER 05 • Handling real-world checkouts, retries and failures",
      "startFrame": 11472,
      "endFrame": 14696,
      "clipIds": [
        "c05_01_hold",
        "c05_02_safe_release",
        "c05_03_lease_limit",
        "c05_04_idempotency",
        "c05_05_fencing"
      ],
      "durationFrames": 3224,
      "startSec": 382.4
    },
    {
      "chapter": "CHAPTER 06",
      "title": "CHAPTER 06 • The complete architecture & final outcome",
      "startFrame": 14696,
      "endFrame": 17510,
      "clipIds": [
        "c06_01_architecture",
        "c06_02_choosing",
        "c06_03_ux_reality",
        "c06_04_recap"
      ],
      "durationFrames": 2814,
      "startSec": 489.867
    }
  ],
  "clips": [
    {
      "id": "p01_task",
      "chapter": "PROLOGUE",
      "chapterTitle": "PROLOGUE • Two Clicks. One Room.",
      "header": "TWO CLICKS. ONE ROOM.",
      "src": "video1/audio/p01_task.wav",
      "rawSrc": "video1/audio/raw/p01_task.mp3",
      "text": "Two people. One last hotel room. Both tap Book at the exact same moment—and both screens say Confirmed. Alice is on her phone, and Bob is on his laptop, both reserving Room 402 at Hotel Horizon for June twelfth to fourteenth. If the system lets both through, two guests arrive for one room, risking refunds, compensation, and broken trust.",
      "spokenText": "Two people. One last hotel room. Both tap Book at the exact same moment—and both screens say Confirmed. Alice is on her phone, and Bob is on his laptop, both reserving Room 402 at Hotel Horizon for June twelfth to fourteenth. If the system lets both through, two guests arrive for one room, risking refunds, compensation, and broken trust.",
      "audioDurationSec": 26.28,
      "leadInSec": 0.15,
      "tailHoldSec": 0.35,
      "durationFrames": 804,
      "audioHash": "5b9aceba31e0bef7",
      "cues": [
        {
          "id": "alice_bob",
          "phrase": "Alice is on her phone, and Bob",
          "atSec": 9.275,
          "verified": true
        },
        {
          "id": "room_402",
          "phrase": "Room 402",
          "atSec": 13.275,
          "verified": true
        },
        {
          "id": "same_ms",
          "phrase": "exact same moment",
          "atSec": 5.112,
          "verified": true
        },
        {
          "id": "sell_twice",
          "phrase": "lets both through",
          "atSec": 18.887,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 3.188,
          "text": "Two people. One last hotel room."
        },
        {
          "startSec": 4.05,
          "endSec": 7.737,
          "text": "Both tap Book at the exact same moment—and both screens say Confirmed."
        },
        {
          "startSec": 7.75,
          "endSec": 12.275,
          "text": "Alice is on her phone, and Bob is on his laptop, both"
        },
        {
          "startSec": 12.512,
          "endSec": 17.288,
          "text": "reserving Room 402 at Hotel Horizon for June twelfth to fourteenth."
        },
        {
          "startSec": 18.15,
          "endSec": 21.775,
          "text": "If the system lets both through, two guests arrive for one room,"
        },
        {
          "startSec": 22.038,
          "endSec": 25.4,
          "text": "risking refunds, compensation, and broken trust."
        }
      ],
      "startFrame": 0,
      "endFrame": 804
    },
    {
      "id": "p02_answer",
      "chapter": "PROLOGUE",
      "chapterTitle": "PROLOGUE • Two Clicks. One Room.",
      "header": "CHECKING IS NOT RESERVING",
      "src": "video1/audio/p02_answer.wav",
      "rawSrc": "video1/audio/raw/p02_answer.mp3",
      "text": "Here is the catch: checking whether a room is free is never enough to reserve it safely. Separate servers can read the exact same availability before either one saves a booking. Let's trace how real booking systems decide who wins—and how they handle slow payments, retries, and timeouts.",
      "spokenText": "Here is the catch: checking whether a room is free is never enough to reserve it safely. Separate servers can read the exact same availability before either one saves a booking. Let's trace how real booking systems decide who wins—and how they handle slow payments, retries, and timeouts.",
      "audioDurationSec": 19.512,
      "leadInSec": 0.0,
      "tailHoldSec": 0.4,
      "durationFrames": 598,
      "audioHash": "1b3a6ae81b2f6978",
      "cues": [
        {
          "id": "source_truth",
          "phrase": "checking whether a room is free",
          "atSec": 1.337,
          "verified": true
        },
        {
          "id": "web_servers",
          "phrase": "Separate servers",
          "atSec": 5.688,
          "verified": true
        },
        {
          "id": "single_checkpoint",
          "phrase": "saves a booking",
          "atSec": 9.637,
          "verified": true
        },
        {
          "id": "one_win",
          "phrase": "decide who wins",
          "atSec": 13.3,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 3.362,
          "text": "Here is the catch checking whether a room is free is never"
        },
        {
          "startSec": 3.375,
          "endSec": 7.925,
          "text": "enough to reserve it safely Separate servers can read the exact same"
        },
        {
          "startSec": 7.938,
          "endSec": 12.8,
          "text": "availability before either one saves a booking Let's trace how real booking"
        },
        {
          "startSec": 12.812,
          "endSec": 18.65,
          "text": "systems decide who wins and how they handle slow payments retries and timeouts"
        }
      ],
      "startFrame": 804,
      "endFrame": 1402
    },
    {
      "id": "c01_01_race",
      "chapter": "CHAPTER 01",
      "chapterTitle": "CHAPTER 01 • Why both customers think the room is free",
      "header": "WHY CHECK-THEN-BOOK FAILS",
      "src": "video1/audio/c01_01_race.wav",
      "rawSrc": "video1/audio/raw/c01_01_race.mp3",
      "text": "Suppose a simple booking app checks availability first, then saves the reservation. Server A asks the database about Room 402 for Alice and reads that it is free. At the same instant, Server B checks for Bob and gets the exact same answer: still free.",
      "spokenText": "Suppose a simple booking app checks availability first, then saves the reservation. Server A asks the database about Room 402 for Alice and reads that it is free. At the same instant, Server B checks for Bob and gets the exact same answer: still free.",
      "audioDurationSec": 18.048,
      "leadInSec": 0.15,
      "tailHoldSec": 0.35,
      "durationFrames": 557,
      "audioHash": "d25005a8b3b10b46",
      "cues": [
        {
          "id": "checks_first",
          "phrase": "checks availability first",
          "atSec": 1.663,
          "verified": true
        },
        {
          "id": "server_a",
          "phrase": "Server A",
          "atSec": 5.725,
          "verified": true
        },
        {
          "id": "server_b",
          "phrase": "Server B",
          "atSec": 13.012,
          "verified": true
        },
        {
          "id": "also_available",
          "phrase": "still free",
          "atSec": 16.413,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.862,
          "text": "Suppose a simple booking app checks availability first then saves the reservation"
        },
        {
          "startSec": 5.725,
          "endSec": 10.125,
          "text": "Server A asks the database about Room 402 for Alice and reads that"
        },
        {
          "startSec": 10.137,
          "endSec": 14.425,
          "text": "it is free At the same instant Server B checks for Bob"
        },
        {
          "startSec": 14.438,
          "endSec": 17.288,
          "text": "and gets the exact same answer still free"
        }
      ],
      "startFrame": 1402,
      "endFrame": 1959
    },
    {
      "id": "c01_02_gap",
      "chapter": "CHAPTER 01",
      "chapterTitle": "CHAPTER 01 • Why both customers think the room is free",
      "header": "THE DANGER IN THE GAP",
      "src": "video1/audio/c01_02_gap.wav",
      "rawSrc": "video1/audio/raw/c01_02_gap.mp3",
      "text": "Even a brief pause between checking and saving—for example, five milliseconds while the app checks pricing or waits on a network call—is enough to break things. During that tiny window, the database has not changed yet, so both servers move ahead believing the room is theirs.",
      "spokenText": "Even a brief pause between checking and saving—for example, five milliseconds while the app checks pricing or waits on a network call—is enough to break things. During that tiny window, the database has not changed yet, so both servers move ahead believing the room is theirs.",
      "audioDurationSec": 17.544,
      "leadInSec": 0.0,
      "tailHoldSec": 0.35,
      "durationFrames": 537,
      "audioHash": "e30988a72b5dbc91",
      "cues": [
        {
          "id": "five_ms",
          "phrase": "five milliseconds",
          "atSec": 3.913,
          "verified": true
        },
        {
          "id": "validates",
          "phrase": "checks pricing",
          "atSec": 5.438,
          "verified": true
        },
        {
          "id": "still_free",
          "phrase": "not changed yet",
          "atSec": 12.562,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.875,
          "text": "Even a brief pause between checking and saving for example five milliseconds"
        },
        {
          "startSec": 4.888,
          "endSec": 8.1,
          "text": "while the app checks pricing or waits on a network call is"
        },
        {
          "startSec": 8.113,
          "endSec": 12.787,
          "text": "enough to break things During that tiny window the database has not"
        },
        {
          "startSec": 12.8,
          "endSec": 16.675,
          "text": "changed yet so both servers move ahead believing the room is theirs"
        }
      ],
      "startFrame": 1959,
      "endFrame": 2496
    },
    {
      "id": "c01_03_collision",
      "chapter": "CHAPTER 01",
      "chapterTitle": "CHAPTER 01 • Why both customers think the room is free",
      "header": "THE RACE CONDITION",
      "src": "video1/audio/c01_03_collision.wav",
      "rawSrc": "video1/audio/raw/c01_03_collision.mp3",
      "text": "Neither server knows the other one just checked. Both send a save request, and the database records two bookings for the same room. Two individually reasonable steps combine into a broken outcome—what engineers call a race condition, where operations race between checking a fact and acting on it.",
      "spokenText": "Neither server knows the other one just checked. Both send a save request, and the database records two bookings for the same room. Two individually reasonable steps combine into a broken outcome—what engineers call a race condition, where operations race between checking a fact and acting on it.",
      "audioDurationSec": 18.816,
      "leadInSec": 0.0,
      "tailHoldSec": 0.35,
      "durationFrames": 575,
      "audioHash": "4c4470c3e6b0ba80",
      "cues": [
        {
          "id": "neither_knows",
          "phrase": "Neither server knows",
          "atSec": 0.1,
          "verified": true
        },
        {
          "id": "two_rows",
          "phrase": "two bookings for the same room",
          "atSec": 6.4,
          "verified": true
        },
        {
          "id": "race_condition",
          "phrase": "race condition",
          "atSec": 13.662,
          "verified": true
        },
        {
          "id": "acting_on_it",
          "phrase": "acting on it",
          "atSec": 17.25,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.4,
          "text": "Neither server knows the other one just checked Both send a save"
        },
        {
          "startSec": 4.412,
          "endSec": 9.087,
          "text": "request and the database records two bookings for the same room Two"
        },
        {
          "startSec": 9.1,
          "endSec": 13.312,
          "text": "individually reasonable steps combine into a broken outcome what engineers"
        },
        {
          "startSec": 13.325,
          "endSec": 17.587,
          "text": "call a race condition where operations race between checking a fact and acting"
        },
        {
          "startSec": 17.6,
          "endSec": 18.038,
          "text": "on it"
        }
      ],
      "startFrame": 2496,
      "endFrame": 3071
    },
    {
      "id": "c01_04_isolation",
      "chapter": "CHAPTER 01",
      "chapterTitle": "CHAPTER 01 • Why both customers think the room is free",
      "header": "WHY DEFAULT ISOLATION ALLOWS IT",
      "src": "video1/audio/c01_04_isolation.wav",
      "rawSrc": "video1/audio/raw/c01_04_isolation.mp3",
      "text": "You might assume wrapping both steps in a database transaction fixes this automatically. In reality, it depends on the database engine and its isolation settings. Under common defaults like Read Committed, ordinary availability reads do not block competing writes—so until someone saves, both transactions still see Room 402 as free.",
      "spokenText": "You might assume wrapping both steps in a database transaction fixes this automatically. In reality, it depends on the database engine and its isolation settings. Under common defaults like Read Committed, ordinary availability reads do not block competing writes—so until someone saves, both transactions still see Room 402 as free.",
      "audioDurationSec": 22.032,
      "leadInSec": 0.0,
      "tailHoldSec": 0.4,
      "durationFrames": 673,
      "audioHash": "516432a2024a4b31",
      "cues": [
        {
          "id": "wrap_transaction",
          "phrase": "database transaction",
          "atSec": 2.15,
          "verified": true
        },
        {
          "id": "read_committed",
          "phrase": "Read Committed",
          "atSec": 12.15,
          "verified": true
        },
        {
          "id": "never_block",
          "phrase": "do not block competing writes",
          "atSec": 14.562,
          "verified": true
        },
        {
          "id": "still_see",
          "phrase": "still see Room 402",
          "atSec": 18.962,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 3.95,
          "text": "You might assume wrapping both steps in a database transaction fixes this"
        },
        {
          "startSec": 3.962,
          "endSec": 9.288,
          "text": "automatically. In reality, it depends on the database engine and its isolation"
        },
        {
          "startSec": 9.3,
          "endSec": 14.212,
          "text": "settings. Under common defaults like Read Committed, ordinary availability"
        },
        {
          "startSec": 14.225,
          "endSec": 18.175,
          "text": "reads do not block competing writes—so until someone saves, both transactions"
        },
        {
          "startSec": 18.188,
          "endSec": 21.163,
          "text": "still see Room 402 as free."
        }
      ],
      "startFrame": 3071,
      "endFrame": 3744
    },
    {
      "id": "c02_01_lock",
      "chapter": "CHAPTER 02",
      "chapterTitle": "CHAPTER 02 • Alternative 1: Letting one customer go first",
      "header": "PESSIMISTIC LOCKING: LOCK FIRST",
      "src": "video1/audio/c02_01_lock.wav",
      "rawSrc": "video1/audio/raw/c02_01_lock.mp3",
      "text": "One strategy is to lock Room 402's inventory row the moment someone checks it. When Alice's transaction reads that room record, it asks the database for an exclusive row lock. Nobody else can modify or lock that room row until Alice finishes—a cautious approach engineers call pessimistic locking.",
      "spokenText": "One strategy is to lock Room 402's inventory row the moment someone checks it. When Alice's transaction reads that room record, it asks the database for an exclusive row lock. Nobody else can modify or lock that room row until Alice finishes—a cautious approach engineers call pessimistic locking.",
      "audioDurationSec": 20.52,
      "leadInSec": 0.15,
      "tailHoldSec": 0.35,
      "durationFrames": 631,
      "audioHash": "a5522b286293ba22",
      "cues": [
        {
          "id": "pessimistic",
          "phrase": "pessimistic locking",
          "atSec": 18.512,
          "verified": true
        },
        {
          "id": "select_for_update",
          "phrase": "inventory row",
          "atSec": 2.812,
          "verified": true
        },
        {
          "id": "row_lock",
          "phrase": "exclusive row lock",
          "atSec": 10.25,
          "verified": true
        },
        {
          "id": "alice_finishes",
          "phrase": "Alice finishes",
          "atSec": 15.475,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.512,
          "text": "One strategy is to lock Room 402's inventory row the moment someone"
        },
        {
          "startSec": 4.525,
          "endSec": 10.025,
          "text": "checks it When Alice's transaction reads that room record it asks the database"
        },
        {
          "startSec": 10.037,
          "endSec": 14.587,
          "text": "for an exclusive row lock Nobody else can modify or lock that"
        },
        {
          "startSec": 14.6,
          "endSec": 19.137,
          "text": "room row until Alice finishes a cautious approach engineers call pessimistic"
        },
        {
          "startSec": 19.15,
          "endSec": 19.75,
          "text": "locking"
        }
      ],
      "startFrame": 3744,
      "endFrame": 4375
    },
    {
      "id": "c02_02_queue",
      "chapter": "CHAPTER 02",
      "chapterTitle": "CHAPTER 02 • Alternative 1: Letting one customer go first",
      "header": "SERIALIZING THE QUEUE",
      "src": "video1/audio/c02_02_queue.wav",
      "rawSrc": "video1/audio/raw/c02_02_queue.mp3",
      "text": "Think of it like a single-lane checkout line. Bob's transaction has to wait behind Alice's lock instead of rushing ahead. The moment Alice confirms her stay, the lock opens—Bob wakes up, sees Room 402 is already taken, and receives a clean Sold Out message.",
      "spokenText": "Think of it like a single-lane checkout line. Bob's transaction has to wait behind Alice's lock instead of rushing ahead. The moment Alice confirms her stay, the lock opens—Bob wakes up, sees Room 402 is already taken, and receives a clean Sold Out message.",
      "audioDurationSec": 18.504,
      "leadInSec": 0.0,
      "tailHoldSec": 0.35,
      "durationFrames": 566,
      "audioHash": "69853ebf03d42ccd",
      "cues": [
        {
          "id": "must_wait",
          "phrase": "wait behind",
          "atSec": 4.713,
          "verified": true
        },
        {
          "id": "lock_releases",
          "phrase": "lock opens",
          "atSec": 10.588,
          "verified": true
        },
        {
          "id": "room_taken",
          "phrase": "already taken",
          "atSec": 14.475,
          "verified": true
        },
        {
          "id": "cleanly_rejects",
          "phrase": "clean Sold Out",
          "atSec": 16.212,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 2.388,
          "text": "Think of it like a single-lane checkout line."
        },
        {
          "startSec": 3.25,
          "endSec": 7.425,
          "text": "Bob's transaction has to wait behind Alice's lock instead of rushing ahead."
        },
        {
          "startSec": 8.287,
          "endSec": 12.487,
          "text": "The moment Alice confirms her stay, the lock opens—Bob wakes up, sees"
        },
        {
          "startSec": 12.75,
          "endSec": 17.637,
          "text": "Room 402 is already taken, and receives a clean Sold Out message."
        }
      ],
      "startFrame": 4375,
      "endFrame": 4941
    },
    {
      "id": "c02_03_tradeoff",
      "chapter": "CHAPTER 02",
      "chapterTitle": "CHAPTER 02 • Alternative 1: Letting one customer go first",
      "header": "LOCKING TRADE-OFFS & DEADLOCKS",
      "src": "video1/audio/c02_03_tradeoff.wav",
      "rawSrc": "video1/audio/raw/c02_03_tradeoff.mp3",
      "text": "Upfront locking works well when many buyers compete for the same scarce room, because losers do not waste work retrying. Under heavy traffic, though, waiting lines can slow throughput. In a separate hypothetical two-room case—say Alice locks Room 402 then asks for Room 403 while Bob does the reverse—both freeze in a deadlock until the database aborts one.",
      "spokenText": "Upfront locking works well when many buyers compete for the same scarce room, because losers do not waste work retrying. Under heavy traffic, though, waiting lines can slow throughput. In a separate hypothetical two-room case—say Alice locks Room 402 then asks for Room 403 while Bob does the reverse—both freeze in a deadlock until the database aborts one.",
      "audioDurationSec": 24.576,
      "leadInSec": 0.0,
      "tailHoldSec": 0.35,
      "durationFrames": 748,
      "audioHash": "a72bfe658156f293",
      "cues": [
        {
          "id": "slows_traffic",
          "phrase": "slow throughput",
          "atSec": 10.45,
          "verified": true
        },
        {
          "id": "deadlock",
          "phrase": "deadlock",
          "atSec": 21.587,
          "verified": true
        },
        {
          "id": "aborts_one",
          "phrase": "aborts one",
          "atSec": 22.988,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 3.775,
          "text": "Upfront locking works well when many buyers compete for the same scarce"
        },
        {
          "startSec": 3.788,
          "endSec": 6.775,
          "text": "room, because losers do not waste work retrying."
        },
        {
          "startSec": 7.638,
          "endSec": 11.4,
          "text": "Under heavy traffic, though, waiting lines can slow throughput."
        },
        {
          "startSec": 12.262,
          "endSec": 17.525,
          "text": "In a separate hypothetical two-room case—say Alice locks Room 402 then asks"
        },
        {
          "startSec": 17.538,
          "endSec": 22.112,
          "text": "for Room 403 while Bob does the reverse—both freeze in a deadlock"
        },
        {
          "startSec": 22.125,
          "endSec": 23.7,
          "text": "until the database aborts one."
        }
      ],
      "startFrame": 4941,
      "endFrame": 5689
    },
    {
      "id": "c02_04_skip_locked",
      "chapter": "CHAPTER 02",
      "chapterTitle": "CHAPTER 02 • Alternative 1: Letting one customer go first",
      "header": "AVOIDING WAIT QUEUES: SKIP LOCKED",
      "src": "video1/audio/c02_04_skip_locked.wav",
      "rawSrc": "video1/audio/raw/c02_04_skip_locked.mp3",
      "text": "To avoid long waits, databases offer faster lock options. One option fails immediately if a row is locked instead of making Bob wait. Another, called Skip Locked, lets Bob jump past locked Room 402 to an open Room 403—useful only when equivalent rooms exist that still match his dates.",
      "spokenText": "To avoid long waits, databases offer faster lock options. One option fails immediately if a row is locked instead of making Bob wait. Another, called Skip Locked, lets Bob jump past locked Room 402 to an open Room 403—useful only when equivalent rooms exist that still match his dates.",
      "audioDurationSec": 21.168,
      "leadInSec": 0.0,
      "tailHoldSec": 0.4,
      "durationFrames": 648,
      "audioHash": "e8bbe9bc93dd6cec",
      "cues": [
        {
          "id": "nowait",
          "phrase": "fails immediately",
          "atSec": 5.537,
          "verified": true
        },
        {
          "id": "skip_locked",
          "phrase": "Skip Locked",
          "atSec": 10.9,
          "verified": true
        },
        {
          "id": "next_open",
          "phrase": "open Room 403",
          "atSec": 14.85,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 5.912,
          "text": "To avoid long waits databases offer faster lock options One option fails"
        },
        {
          "startSec": 5.925,
          "endSec": 10.438,
          "text": "immediately if a row is locked instead of making Bob wait Another"
        },
        {
          "startSec": 10.6,
          "endSec": 15.162,
          "text": "called Skip Locked lets Bob jump past locked Room 402 to an open"
        },
        {
          "startSec": 15.175,
          "endSec": 20.3,
          "text": "Room 403 useful only when equivalent rooms exist that still match his dates"
        }
      ],
      "startFrame": 5689,
      "endFrame": 6337
    },
    {
      "id": "c03_01_optimistic",
      "chapter": "CHAPTER 03",
      "chapterTitle": "CHAPTER 03 • Alternative 2: Catching conflicts at save time",
      "header": "OPTIMISTIC CONCURRENCY",
      "src": "video1/audio/c03_01_optimistic.wav",
      "rawSrc": "video1/audio/raw/c03_01_optimistic.mp3",
      "text": "An alternative strategy assumes collisions are rare and skips upfront locks completely. Instead of blocking Bob, the database attaches a version number—say, version one—to Room 402. Both Alice and Bob read the room freely at the same time, an approach called optimistic concurrency.",
      "spokenText": "An alternative strategy assumes collisions are rare and skips upfront locks completely. Instead of blocking Bob, the database attaches a version number—say, version one—to Room 402. Both Alice and Bob read the room freely at the same time, an approach called optimistic concurrency.",
      "audioDurationSec": 20.16,
      "leadInSec": 0.15,
      "tailHoldSec": 0.35,
      "durationFrames": 620,
      "audioHash": "7168b8fe11940993",
      "cues": [
        {
          "id": "optimistic",
          "phrase": "optimistic concurrency",
          "atSec": 17.9,
          "verified": true
        },
        {
          "id": "version_one",
          "phrase": "version one",
          "atSec": 10.312,
          "verified": true
        },
        {
          "id": "without_blocking",
          "phrase": "freely at the same time",
          "atSec": 15.375,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.188,
          "text": "An alternative strategy assumes collisions are rare and skips upfront locks"
        },
        {
          "startSec": 4.2,
          "endSec": 9.262,
          "text": "completely Instead of blocking Bob the database attaches a version number"
        },
        {
          "startSec": 9.6,
          "endSec": 15.362,
          "text": "say version one to Room 402 Both Alice and Bob read the room"
        },
        {
          "startSec": 15.375,
          "endSec": 19.387,
          "text": "freely at the same time an approach called optimistic concurrency"
        }
      ],
      "startFrame": 6337,
      "endFrame": 6957
    },
    {
      "id": "c03_02_conflict",
      "chapter": "CHAPTER 03",
      "chapterTitle": "CHAPTER 03 • Alternative 2: Catching conflicts at save time",
      "header": "VERIFY VERSION AT COMMIT",
      "src": "video1/audio/c03_02_conflict.wav",
      "rawSrc": "video1/audio/raw/c03_02_conflict.mp3",
      "text": "When it is time to save, each server asks the database to book the room only if it is still on version one, then bump it to version two. Alice arrives first and wins. Bob arrives next, sees the room has already moved to version two, and his update is rejected.",
      "spokenText": "When it is time to save, each server asks the database to book the room only if it is still on version one, then bump it to version two. Alice arrives first and wins. Bob arrives next, sees the room has already moved to version two, and his update is rejected.",
      "audioDurationSec": 17.808,
      "leadInSec": 0.0,
      "tailHoldSec": 0.35,
      "durationFrames": 545,
      "audioHash": "c0f23c1a71020d81",
      "cues": [
        {
          "id": "still_one",
          "phrase": "still on version one",
          "atSec": 4.638,
          "verified": true
        },
        {
          "id": "alice_first",
          "phrase": "Alice arrives first",
          "atSec": 8.438,
          "verified": true
        },
        {
          "id": "already_two",
          "phrase": "version two",
          "atSec": 6.75,
          "verified": true
        },
        {
          "id": "zero_rows",
          "phrase": "update is rejected",
          "atSec": 15.75,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 3.575,
          "text": "When it is time to save, each server asks the database to book"
        },
        {
          "startSec": 3.587,
          "endSec": 6.5,
          "text": "the room only if it is still on version one, then bump"
        },
        {
          "startSec": 6.513,
          "endSec": 10.475,
          "text": "it to version two. Alice arrives first and wins."
        },
        {
          "startSec": 11.338,
          "endSec": 15.15,
          "text": "Bob arrives next, sees the room has already moved to version two,"
        },
        {
          "startSec": 15.425,
          "endSec": 16.938,
          "text": "and his update is rejected."
        }
      ],
      "startFrame": 6957,
      "endFrame": 7502
    },
    {
      "id": "c03_03_retry",
      "chapter": "CHAPTER 03",
      "chapterTitle": "CHAPTER 03 • Alternative 2: Catching conflicts at save time",
      "header": "RETRY STORMS UNDER CONTENTION",
      "src": "video1/audio/c03_03_retry.wav",
      "rawSrc": "video1/audio/raw/c03_03_retry.mp3",
      "text": "That rejection tells Bob's server someone else saved first. If other rooms remain, his server can reload the new version and retry; for a single Room 402, Bob sees Sold Out. Optimistic checks scale well when reads outnumber writes—but under extreme flash-sale contention on one item, repeated retries can overload the database.",
      "spokenText": "That rejection tells Bob's server someone else saved first. If other rooms remain, his server can reload the new version and retry; for a single Room 402, Bob sees Sold Out. Optimistic checks scale well when reads outnumber writes—but under extreme flash-sale contention on one item, repeated retries can overload the database.",
      "audioDurationSec": 22.992,
      "leadInSec": 0.0,
      "tailHoldSec": 0.35,
      "durationFrames": 701,
      "audioHash": "8ba6b84c313ddc5f",
      "cues": [
        {
          "id": "signals_conflict",
          "phrase": "saved first",
          "atSec": 2.6,
          "verified": true
        },
        {
          "id": "can_retry",
          "phrase": "and retry",
          "atSec": 7.713,
          "verified": true
        },
        {
          "id": "flash_sale",
          "phrase": "flash-sale contention",
          "atSec": 17.288,
          "verified": true
        },
        {
          "id": "thrash",
          "phrase": "overload the database",
          "atSec": 20.825,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 3.487,
          "text": "That rejection tells Bob's server someone else saved first."
        },
        {
          "startSec": 4.35,
          "endSec": 8.362,
          "text": "If other rooms remain, his server can reload the new version and retry;"
        },
        {
          "startSec": 8.7,
          "endSec": 13.588,
          "text": "for a single Room 402, Bob sees Sold Out."
        },
        {
          "startSec": 13.6,
          "endSec": 17.275,
          "text": "Optimistic checks scale well when reads outnumber writes—but under extreme"
        },
        {
          "startSec": 17.288,
          "endSec": 22.125,
          "text": "flash-sale contention on one item, repeated retries can overload the database."
        }
      ],
      "startFrame": 7502,
      "endFrame": 8203
    },
    {
      "id": "c03_04_serializable",
      "chapter": "CHAPTER 03",
      "chapterTitle": "CHAPTER 03 • Alternative 2: Catching conflicts at save time",
      "header": "SERIALIZABLE ISOLATION",
      "src": "video1/audio/c03_04_serializable.wav",
      "rawSrc": "video1/audio/raw/c03_04_serializable.mp3",
      "text": "Some databases also offer a strictest isolation level called Serializable. Rather than requiring manual version columns, the engine ensures concurrent transactions behave as if they ran one at a time—either by holding range locks or detecting conflicts and aborting one transaction so the application can safely retry or decline.",
      "spokenText": "Some databases also offer a strictest isolation level called Serializable. Rather than requiring manual version columns, the engine ensures concurrent transactions behave as if they ran one at a time—either by holding range locks or detecting conflicts and aborting one transaction so the application can safely retry or decline.",
      "audioDurationSec": 20.352,
      "leadInSec": 0.0,
      "tailHoldSec": 0.4,
      "durationFrames": 623,
      "audioHash": "81bbb65e86b54594",
      "cues": [
        {
          "id": "serializable",
          "phrase": "Serializable",
          "atSec": 3.812,
          "verified": true
        },
        {
          "id": "tracks_deps",
          "phrase": "one at a time",
          "atSec": 11.525,
          "verified": true
        },
        {
          "id": "aborts_bob",
          "phrase": "aborting one transaction",
          "atSec": 15.35,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.775,
          "text": "Some databases also offer a strictest isolation level called Serializable"
        },
        {
          "startSec": 5.638,
          "endSec": 9.65,
          "text": "Rather than requiring manual version columns the engine ensures concurrent"
        },
        {
          "startSec": 9.662,
          "endSec": 12.875,
          "text": "transactions behave as if they ran one at a time either by"
        },
        {
          "startSec": 12.887,
          "endSec": 16.675,
          "text": "holding range locks or detecting conflicts and aborting one transaction"
        },
        {
          "startSec": 16.688,
          "endSec": 19.587,
          "text": "so the application can safely retry or decline"
        }
      ],
      "startFrame": 8203,
      "endFrame": 8826
    },
    {
      "id": "c04_01_constraint",
      "chapter": "CHAPTER 04",
      "chapterTitle": "CHAPTER 04 • The database's final line of defense",
      "header": "FINAL LINE OF DEFENSE",
      "src": "video1/audio/c04_01_constraint.wav",
      "rawSrc": "video1/audio/raw/c04_01_constraint.mp3",
      "text": "Suppose a developer ships a new microservice or admin script and forgets the lock or version check. Application code can be fragile. That is why engineers place strict rules—called database constraints—inside the storage engine itself, giving the database a final line of defense no matter which service writes.",
      "spokenText": "Suppose a developer ships a new microservice or admin script and forgets the lock or version check. Application code can be fragile. That is why engineers place strict rules—called database constraints—inside the storage engine itself, giving the database a final line of defense no matter which service writes.",
      "audioDurationSec": 20.52,
      "leadInSec": 0.15,
      "tailHoldSec": 0.35,
      "durationFrames": 631,
      "audioHash": "3a9e89946065ed28",
      "cues": [
        {
          "id": "forgets_lock",
          "phrase": "forgets the lock",
          "atSec": 3.812,
          "verified": true
        },
        {
          "id": "guardrail",
          "phrase": "database constraints",
          "atSec": 12.338,
          "verified": true
        },
        {
          "id": "engine_refuses",
          "phrase": "final line of defense",
          "atSec": 16.825,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.225,
          "text": "Suppose a developer ships a new microservice or admin script and forgets"
        },
        {
          "startSec": 4.237,
          "endSec": 9.775,
          "text": "the lock or version check Application code can be fragile That is"
        },
        {
          "startSec": 9.787,
          "endSec": 14.775,
          "text": "why engineers place strict rules called database constraints inside the storage"
        },
        {
          "startSec": 14.787,
          "endSec": 18.525,
          "text": "engine itself giving the database a final line of defense no matter"
        },
        {
          "startSec": 18.538,
          "endSec": 19.75,
          "text": "which service writes"
        }
      ],
      "startFrame": 8826,
      "endFrame": 9457
    },
    {
      "id": "c04_02_unique_trap",
      "chapter": "CHAPTER 04",
      "chapterTitle": "CHAPTER 04 • The database's final line of defense",
      "header": "WHY UNIQUE CONSTRAINTS FAIL",
      "src": "video1/audio/c04_02_unique_trap.wav",
      "rawSrc": "video1/audio/raw/c04_02_unique_trap.mp3",
      "text": "Here is a subtle trap: a standard unique constraint only blocks identical values. Suppose Alice still books June twelfth to fifteenth, while in a hypothetical date variation Bob picks June thirteenth to fifteenth. Because their check-in dates differ, a basic unique rule lets both rows save—double-booking the night of June thirteenth.",
      "spokenText": "Here is a subtle trap: a standard unique constraint only blocks identical values. Suppose Alice still books June twelfth to fifteenth, while in a hypothetical date variation Bob picks June thirteenth to fifteenth. Because their check-in dates differ, a basic unique rule lets both rows save—double-booking the night of June thirteenth.",
      "audioDurationSec": 21.912,
      "leadInSec": 0.0,
      "tailHoldSec": 0.35,
      "durationFrames": 668,
      "audioHash": "ecfcbba0b05379f9",
      "cues": [
        {
          "id": "unique_trap",
          "phrase": "unique constraint",
          "atSec": 2.125,
          "verified": true
        },
        {
          "id": "alice_dates",
          "phrase": "June twelfth to fifteenth",
          "atSec": 7.275,
          "verified": true
        },
        {
          "id": "bob_dates",
          "phrase": "June thirteenth to fifteenth",
          "atSec": 11.625,
          "verified": true
        },
        {
          "id": "double_night",
          "phrase": "night of June thirteenth",
          "atSec": 19.663,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.2,
          "text": "Here is a subtle trap a standard unique constraint only blocks identical"
        },
        {
          "startSec": 4.213,
          "endSec": 10.062,
          "text": "values Suppose Alice still books June twelfth to fifteenth while in a hypothetical"
        },
        {
          "startSec": 10.075,
          "endSec": 15.225,
          "text": "date variation Bob picks June thirteenth to fifteenth Because their check-in"
        },
        {
          "startSec": 15.238,
          "endSec": 19.913,
          "text": "dates differ a basic unique rule lets both rows save double-booking the night"
        },
        {
          "startSec": 19.925,
          "endSec": 21.137,
          "text": "of June thirteenth"
        }
      ],
      "startFrame": 9457,
      "endFrame": 10125
    },
    {
      "id": "c04_03_exclusion",
      "chapter": "CHAPTER 04",
      "chapterTitle": "CHAPTER 04 • The database's final line of defense",
      "header": "RANGE EXCLUSION CONSTRAINTS",
      "src": "video1/audio/c04_03_exclusion.wav",
      "rawSrc": "video1/audio/raw/c04_03_exclusion.mp3",
      "text": "To catch overlapping stays, databases like PostgreSQL support range exclusion constraints. Instead of comparing single dates, the database checks two conditions together: is it the same room, and do the stay dates overlap? When Bob's stay overlaps Alice's, the engine rejects the booking automatically.",
      "spokenText": "To catch overlapping stays, databases like PostgreSQL support range exclusion constraints. Instead of comparing single dates, the database checks two conditions together: is it the same room, and do the stay dates overlap? When Bob's stay overlaps Alice's, the engine rejects the booking automatically.",
      "audioDurationSec": 20.544,
      "leadInSec": 0.0,
      "tailHoldSec": 0.35,
      "durationFrames": 627,
      "audioHash": "06a81e3d774e14ef",
      "cues": [
        {
          "id": "exclusion",
          "phrase": "range exclusion constraints",
          "atSec": 4.15,
          "verified": true
        },
        {
          "id": "same_room",
          "phrase": "same room",
          "atSec": 11.762,
          "verified": true
        },
        {
          "id": "ranges_overlap",
          "phrase": "stay dates overlap",
          "atSec": 13.037,
          "verified": true
        },
        {
          "id": "blocks_insert",
          "phrase": "rejects the booking",
          "atSec": 17.975,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 5.062,
          "text": "To catch overlapping stays, databases like PostgreSQL support range exclusion"
        },
        {
          "startSec": 5.075,
          "endSec": 10.062,
          "text": "constraints. Instead of comparing single dates, the database checks two"
        },
        {
          "startSec": 10.075,
          "endSec": 14.225,
          "text": "conditions together: is it the same room, and do the stay dates overlap?"
        },
        {
          "startSec": 15.088,
          "endSec": 19.675,
          "text": "When Bob's stay overlaps Alice's, the engine rejects the booking automatically."
        }
      ],
      "startFrame": 10125,
      "endFrame": 10752
    },
    {
      "id": "c04_04_multi_unit",
      "chapter": "CHAPTER 04",
      "chapterTitle": "CHAPTER 04 • The database's final line of defense",
      "header": "COUNTED POOLS VS NAMED ROOMS",
      "src": "video1/audio/c04_04_multi_unit.wav",
      "rawSrc": "video1/audio/raw/c04_04_multi_unit.mp3",
      "text": "Now suppose in a different hotel model, Horizon sells ten identical King rooms instead of a named Room 402. You cannot block dates on one fixed room number there. Instead, the database subtracts one atomically across every requested night while checking availability never drops below zero—and if even one night is sold out, the entire transaction rolls back.",
      "spokenText": "Now suppose in a different hotel model, Horizon sells ten identical King rooms instead of a named Room 402. You cannot block dates on one fixed room number there. Instead, the database subtracts one atomically across every requested night while checking availability never drops below zero—and if even one night is sold out, the entire transaction rolls back.",
      "audioDurationSec": 23.592,
      "leadInSec": 0.0,
      "tailHoldSec": 0.4,
      "durationFrames": 720,
      "audioHash": "6af54a49dbbd6cf4",
      "cues": [
        {
          "id": "ten_rooms",
          "phrase": "ten identical King rooms",
          "atSec": 3.35,
          "verified": true
        },
        {
          "id": "check_constraint",
          "phrase": "below zero",
          "atSec": 17.587,
          "verified": true
        },
        {
          "id": "atomic_decrement",
          "phrase": "every requested night",
          "atSec": 14.575,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.413,
          "text": "Now suppose in a different hotel model, Horizon sells ten identical King"
        },
        {
          "startSec": 4.425,
          "endSec": 7.812,
          "text": "rooms instead of a named Room 402."
        },
        {
          "startSec": 7.825,
          "endSec": 11.975,
          "text": "You cannot block dates on one fixed room number there."
        },
        {
          "startSec": 12.2,
          "endSec": 15.863,
          "text": "Instead, the database subtracts one atomically across every requested night"
        },
        {
          "startSec": 15.875,
          "endSec": 19.762,
          "text": "while checking availability never drops below zero—and if even one night"
        },
        {
          "startSec": 19.775,
          "endSec": 22.725,
          "text": "is sold out, the entire transaction rolls back."
        }
      ],
      "startFrame": 10752,
      "endFrame": 11472
    },
    {
      "id": "c05_01_hold",
      "chapter": "CHAPTER 05",
      "chapterTitle": "CHAPTER 05 • Handling real-world checkouts, retries and failures",
      "header": "SHORT-LIVED CHECKOUT HOLDS",
      "src": "video1/audio/c05_01_hold.wav",
      "rawSrc": "video1/audio/raw/c05_01_hold.mp3",
      "text": "Real checkouts take minutes while guests type card details or wait on a slow payment gateway. Holding a database row lock that long would stall other traffic. Instead, many platforms place a temporary hold in fast memory—such as Redis—giving Alice a ten-minute countdown without tying up the database.",
      "spokenText": "Real checkouts take minutes while guests type card details or wait on a slow payment gateway. Holding a database row lock that long would stall other traffic. Instead, many platforms place a temporary hold in fast memory—such as Redis—giving Alice a ten-minute countdown without tying up the database.",
      "audioDurationSec": 19.944,
      "leadInSec": 0.15,
      "tailHoldSec": 0.35,
      "durationFrames": 614,
      "audioHash": "64a761e049297d22",
      "cues": [
        {
          "id": "take_minutes",
          "phrase": "take minutes",
          "atSec": 1.0,
          "verified": true
        },
        {
          "id": "stall_system",
          "phrase": "stall other traffic",
          "atSec": 8.412,
          "verified": true
        },
        {
          "id": "short_hold",
          "phrase": "temporary hold",
          "atSec": 12.55,
          "verified": true
        },
        {
          "id": "ten_minute",
          "phrase": "ten-minute countdown",
          "atSec": 16.45,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.338,
          "text": "Real checkouts take minutes while guests type card details or wait on a slow"
        },
        {
          "startSec": 4.35,
          "endSec": 8.95,
          "text": "payment gateway Holding a database row lock that long would stall other"
        },
        {
          "startSec": 8.963,
          "endSec": 14.85,
          "text": "traffic Instead many platforms place a temporary hold in fast memory such"
        },
        {
          "startSec": 14.863,
          "endSec": 19.062,
          "text": "as Redis giving Alice a ten-minute countdown without tying up the database"
        }
      ],
      "startFrame": 11472,
      "endFrame": 12086
    },
    {
      "id": "c05_02_safe_release",
      "chapter": "CHAPTER 05",
      "chapterTitle": "CHAPTER 05 • Handling real-world checkouts, retries and failures",
      "header": "ATOMIC HOLD RELEASE",
      "src": "video1/audio/c05_02_safe_release.wav",
      "rawSrc": "video1/audio/raw/c05_02_safe_release.mp3",
      "text": "When creating that hold, the system stamps it with a unique ownership token for Alice. If she cancels, the store must verify her token and delete the hold in one single atomic step. Otherwise, if her hold expired between checking and deleting, Alice's cleanup could accidentally erase Bob's brand-new hold.",
      "spokenText": "When creating that hold, the system stamps it with a unique ownership token for Alice. If she cancels, the store must verify her token and delete the hold in one single atomic step. Otherwise, if her hold expired between checking and deleting, Alice's cleanup could accidentally erase Bob's brand-new hold.",
      "audioDurationSec": 20.28,
      "leadInSec": 0.0,
      "tailHoldSec": 0.35,
      "durationFrames": 619,
      "audioHash": "d2797372d0a7e919",
      "cues": [
        {
          "id": "set_nx",
          "phrase": "creating that hold",
          "atSec": 0.338,
          "verified": true
        },
        {
          "id": "random_token",
          "phrase": "ownership token",
          "atSec": 3.288,
          "verified": true
        },
        {
          "id": "lua_script",
          "phrase": "one single atomic step",
          "atSec": 9.838,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 3.775,
          "text": "When creating that hold, the system stamps it with a unique ownership"
        },
        {
          "startSec": 3.788,
          "endSec": 8.763,
          "text": "token for Alice. If she cancels, the store must verify her token"
        },
        {
          "startSec": 8.775,
          "endSec": 11.35,
          "text": "and delete the hold in one single atomic step."
        },
        {
          "startSec": 12.213,
          "endSec": 16.75,
          "text": "Otherwise, if her hold expired between checking and deleting, Alice's cleanup"
        },
        {
          "startSec": 16.762,
          "endSec": 19.412,
          "text": "could accidentally erase Bob's brand-new hold."
        }
      ],
      "startFrame": 12086,
      "endFrame": 12705
    },
    {
      "id": "c05_03_lease_limit",
      "chapter": "CHAPTER 05",
      "chapterTitle": "CHAPTER 05 • Handling real-world checkouts, retries and failures",
      "header": "WHY TIMERS NEED A BACKUP",
      "src": "video1/audio/c05_03_lease_limit.wav",
      "rawSrc": "video1/audio/raw/c05_03_lease_limit.mp3",
      "text": "If Alice closes her browser tab, that ten-minute timer expires automatically instead of leaving the room stuck forever. Still, a paused server or slow payment response can outlive any timer. A temporary hold is only a coordination aid—it never replaces the database's final check before confirming.",
      "spokenText": "If Alice closes her browser tab, that ten-minute timer expires automatically instead of leaving the room stuck forever. Still, a paused server or slow payment response can outlive any timer. A temporary hold is only a coordination aid—it never replaces the database's final check before confirming.",
      "audioDurationSec": 20.112,
      "leadInSec": 0.0,
      "tailHoldSec": 0.35,
      "durationFrames": 614,
      "audioHash": "5448177828b8693a",
      "cues": [
        {
          "id": "closes_tab",
          "phrase": "closes her browser tab",
          "atSec": 0.675,
          "verified": true
        },
        {
          "id": "outlive_lease",
          "phrase": "outlive any timer",
          "atSec": 10.925,
          "verified": true
        },
        {
          "id": "final_constraint",
          "phrase": "final check",
          "atSec": 17.575,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.65,
          "text": "If Alice closes her browser tab that ten-minute timer expires automatically"
        },
        {
          "startSec": 4.662,
          "endSec": 9.825,
          "text": "instead of leaving the room stuck forever Still a paused server or slow"
        },
        {
          "startSec": 9.838,
          "endSec": 15.175,
          "text": "payment response can outlive any timer A temporary hold is only a coordination"
        },
        {
          "startSec": 15.188,
          "endSec": 19.338,
          "text": "aid it never replaces the database's final check before confirming"
        }
      ],
      "startFrame": 12705,
      "endFrame": 13319
    },
    {
      "id": "c05_04_idempotency",
      "chapter": "CHAPTER 05",
      "chapterTitle": "CHAPTER 05 • Handling real-world checkouts, retries and failures",
      "header": "IDEMPOTENCY KEYS FOR RETRIES",
      "src": "video1/audio/c05_04_idempotency.wav",
      "rawSrc": "video1/audio/raw/c05_04_idempotency.mp3",
      "text": "To survive double-clicks or network timeouts, the app attaches a unique idempotency key to Alice's checkout request. When properly enforced on the server, seeing that same key again returns her original result instead of charging her card twice. That prevents duplicate payments for Alice—while database rules still prevent Bob from booking the same room.",
      "spokenText": "To survive double-clicks or network timeouts, the app attaches a unique idempotency key to Alice's checkout request. When properly enforced on the server, seeing that same key again returns her original result instead of charging her card twice. That prevents duplicate payments for Alice—while database rules still prevent Bob from booking the same room.",
      "audioDurationSec": 22.608,
      "leadInSec": 0.0,
      "tailHoldSec": 0.35,
      "durationFrames": 689,
      "audioHash": "5464a6144c929fd6",
      "cues": [
        {
          "id": "clicks_twice",
          "phrase": "double-clicks",
          "atSec": 0.787,
          "verified": true
        },
        {
          "id": "idempotency_key",
          "phrase": "idempotency key",
          "atSec": 4.25,
          "verified": true
        },
        {
          "id": "same_key",
          "phrase": "same key again",
          "atSec": 10.625,
          "verified": true
        },
        {
          "id": "original_confirmation",
          "phrase": "original result",
          "atSec": 12.1,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 5.013,
          "text": "To survive double-clicks or network timeouts the app attaches a unique idempotency"
        },
        {
          "startSec": 5.025,
          "endSec": 10.45,
          "text": "key to Alice's checkout request When properly enforced on the server seeing"
        },
        {
          "startSec": 10.463,
          "endSec": 14.012,
          "text": "that same key again returns her original result instead of charging her"
        },
        {
          "startSec": 14.025,
          "endSec": 19.438,
          "text": "card twice That prevents duplicate payments for Alice while database rules"
        },
        {
          "startSec": 19.45,
          "endSec": 21.837,
          "text": "still prevent Bob from booking the same room"
        }
      ],
      "startFrame": 13319,
      "endFrame": 14008
    },
    {
      "id": "c05_05_fencing",
      "chapter": "CHAPTER 05",
      "chapterTitle": "CHAPTER 05 • Handling real-world checkouts, retries and failures",
      "header": "FENCING TOKENS FOR ZOMBIE WRITES",
      "src": "video1/audio/c05_05_fencing.wav",
      "rawSrc": "video1/audio/raw/c05_05_fencing.mp3",
      "text": "Suppose Alice's server freezes after her hold expires, then wakes up late and tries to save anyway. A lock service can issue an ever-increasing fencing token—say, thirty-three for Alice and thirty-four for Bob. Provided the storage engine records the highest accepted token and rejects anything lower than thirty-four, stale writes fail safely.",
      "spokenText": "Suppose Alice's server freezes after her hold expires, then wakes up late and tries to save anyway. A lock service can issue an ever-increasing fencing token—say, thirty-three for Alice and thirty-four for Bob. Provided the storage engine records the highest accepted token and rejects anything lower than thirty-four, stale writes fail safely.",
      "audioDurationSec": 22.512,
      "leadInSec": 0.0,
      "tailHoldSec": 0.4,
      "durationFrames": 688,
      "audioHash": "b96cfa42ee6b716b",
      "cues": [
        {
          "id": "fencing_token",
          "phrase": "fencing token",
          "atSec": 9.25,
          "verified": true
        },
        {
          "id": "token_33",
          "phrase": "thirty-three",
          "atSec": 11.062,
          "verified": true
        },
        {
          "id": "token_34",
          "phrase": "thirty-four",
          "atSec": 12.463,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.625,
          "text": "Suppose Alice's server freezes after her hold expires then wakes up late"
        },
        {
          "startSec": 4.638,
          "endSec": 9.237,
          "text": "and tries to save anyway A lock service can issue an ever-increasing"
        },
        {
          "startSec": 9.25,
          "endSec": 14.938,
          "text": "fencing token say thirty-three for Alice and thirty-four for Bob Provided"
        },
        {
          "startSec": 14.95,
          "endSec": 18.65,
          "text": "the storage engine records the highest accepted token and rejects anything"
        },
        {
          "startSec": 18.663,
          "endSec": 21.737,
          "text": "lower than thirty-four stale writes fail safely"
        }
      ],
      "startFrame": 14008,
      "endFrame": 14696
    },
    {
      "id": "c06_01_architecture",
      "chapter": "CHAPTER 06",
      "chapterTitle": "CHAPTER 06 • The complete architecture & final outcome",
      "header": "THE COMPLETE BOOKING PIPELINE",
      "src": "video1/audio/c06_01_architecture.wav",
      "rawSrc": "video1/audio/raw/c06_01_architecture.mp3",
      "text": "Put the full workflow together and every stage has a clear job. Displayed availability lets Alice start checkout; an idempotency key protects retries; and a temporary hold reserves her payment window. Next, the gateway authorizes payment, the database confirms Room 402 atomically, and payment captures—or if capture fails after confirmation, or a late payment arrives after the hold expired, recovery cancels the booking or refunds the charge.",
      "spokenText": "Put the full workflow together and every stage has a clear job. Displayed availability lets Alice start checkout; an idempotency key protects retries; and a temporary hold reserves her payment window. Next, the gateway authorizes payment, the database confirms Room 402 atomically, and payment captures—or if capture fails after confirmation, or a late payment arrives after the hold expired, recovery cancels the booking or refunds the charge.",
      "audioDurationSec": 29.544,
      "leadInSec": 0.15,
      "tailHoldSec": 0.35,
      "durationFrames": 902,
      "audioHash": "4600d5d24909cebe",
      "cues": [
        {
          "id": "layer_one",
          "phrase": "idempotency key",
          "atSec": 7.475,
          "verified": true
        },
        {
          "id": "layer_two",
          "phrase": "temporary hold",
          "atSec": 10.175,
          "verified": true
        },
        {
          "id": "layer_three",
          "phrase": "confirms Room 402 atomically",
          "atSec": 16.625,
          "verified": true
        },
        {
          "id": "only_one_wins",
          "phrase": "cancels the booking",
          "atSec": 26.375,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 3.562,
          "text": "Put the full workflow together and every stage has a clear job."
        },
        {
          "startSec": 4.425,
          "endSec": 7.037,
          "text": "Displayed availability lets Alice start checkout;"
        },
        {
          "startSec": 7.338,
          "endSec": 9.638,
          "text": "an idempotency key protects retries;"
        },
        {
          "startSec": 9.95,
          "endSec": 12.412,
          "text": "and a temporary hold reserves her payment window."
        },
        {
          "startSec": 13.275,
          "endSec": 19.4,
          "text": "Next, the gateway authorizes payment, the database confirms Room 402 atomically,"
        },
        {
          "startSec": 19.413,
          "endSec": 24.037,
          "text": "and payment captures—or if capture fails after confirmation, or a late payment"
        },
        {
          "startSec": 24.05,
          "endSec": 28.675,
          "text": "arrives after the hold expired, recovery cancels the booking or refunds the charge."
        }
      ],
      "startFrame": 14696,
      "endFrame": 15598
    },
    {
      "id": "c06_02_choosing",
      "chapter": "CHAPTER 06",
      "chapterTitle": "CHAPTER 06 • The complete architecture & final outcome",
      "header": "CHOOSING THE RIGHT STRATEGY",
      "src": "video1/audio/c06_02_choosing.wav",
      "rawSrc": "video1/audio/raw/c06_02_choosing.mp3",
      "text": "In practice, no single design fits every booking platform. Teams often choose upfront locks for scarce high-collision items, version checks when browsing dwarfs bookings, and temporary holds paired with database constraints when human checkouts take minutes. Every choice trades off contention, latency, and recovery complexity.",
      "spokenText": "In practice, no single design fits every booking platform. Teams often choose upfront locks for scarce high-collision items, version checks when browsing dwarfs bookings, and temporary holds paired with database constraints when human checkouts take minutes. Every choice trades off contention, latency, and recovery complexity.",
      "audioDurationSec": 21.36,
      "leadInSec": 0.0,
      "tailHoldSec": 0.35,
      "durationFrames": 652,
      "audioHash": "191dd9456fc3874f",
      "cues": [
        {
          "id": "pessimistic_hot",
          "phrase": "upfront locks",
          "atSec": 5.675,
          "verified": true
        },
        {
          "id": "optimistic_reads",
          "phrase": "version checks",
          "atSec": 8.275,
          "verified": true
        },
        {
          "id": "safety_net",
          "phrase": "database constraints",
          "atSec": 12.325,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 3.725,
          "text": "In practice, no single design fits every booking platform."
        },
        {
          "startSec": 4.588,
          "endSec": 8.625,
          "text": "Teams often choose upfront locks for scarce high-collision items, version"
        },
        {
          "startSec": 8.637,
          "endSec": 12.812,
          "text": "checks when browsing dwarfs bookings, and temporary holds paired with database"
        },
        {
          "startSec": 12.825,
          "endSec": 15.2,
          "text": "constraints when human checkouts take minutes."
        },
        {
          "startSec": 16.062,
          "endSec": 20.488,
          "text": "Every choice trades off contention, latency, and recovery complexity."
        }
      ],
      "startFrame": 15598,
      "endFrame": 16250
    },
    {
      "id": "c06_03_ux_reality",
      "chapter": "CHAPTER 06",
      "chapterTitle": "CHAPTER 06 • The complete architecture & final outcome",
      "header": "CLEAR FEEDBACK AT CHECKOUT",
      "src": "video1/audio/c06_03_ux_reality.wav",
      "rawSrc": "video1/audio/raw/c06_03_ux_reality.mp3",
      "text": "Great platforms also turn these guarantees into honest user experience. They show Alice a live hold countdown while she pays, and re-check the database before charging Bob so he learns Room 402 is sold out upfront—backed by automatic refunds if a rare timing race slips through.",
      "spokenText": "Great platforms also turn these guarantees into honest user experience. They show Alice a live hold countdown while she pays, and re-check the database before charging Bob so he learns Room 402 is sold out upfront—backed by automatic refunds if a rare timing race slips through.",
      "audioDurationSec": 18.408,
      "leadInSec": 0.0,
      "tailHoldSec": 0.35,
      "durationFrames": 563,
      "audioHash": "87689de9f5145055",
      "cues": [
        {
          "id": "live_countdown",
          "phrase": "live hold countdown",
          "atSec": 6.263,
          "verified": true
        },
        {
          "id": "before_payment",
          "phrase": "before charging Bob",
          "atSec": 9.812,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.412,
          "text": "Great platforms also turn these guarantees into honest user experience."
        },
        {
          "startSec": 5.275,
          "endSec": 9.15,
          "text": "They show Alice a live hold countdown while she pays, and re-check"
        },
        {
          "startSec": 9.162,
          "endSec": 13.325,
          "text": "the database before charging Bob so he learns Room 402 is sold"
        },
        {
          "startSec": 13.338,
          "endSec": 17.538,
          "text": "out upfront—backed by automatic refunds if a rare timing race slips through."
        }
      ],
      "startFrame": 16250,
      "endFrame": 16813
    },
    {
      "id": "c06_04_recap",
      "chapter": "CHAPTER 06",
      "chapterTitle": "CHAPTER 06 • The complete architecture & final outcome",
      "header": "ONE ATOMIC SOURCE OF TRUTH",
      "src": "video1/audio/c06_04_recap.wav",
      "rawSrc": "video1/audio/raw/c06_04_recap.mp3",
      "text": "So when two people click Book at the exact same moment, which app server responds fastest does not decide who gets the room. One atomic source of truth makes the final call—confirming Alice and protecting Bob. But what happens when that same room is being sold across several different booking websites at once? That is a whole new synchronization problem.",
      "spokenText": "So when two people click Book at the exact same moment, which app server responds fastest does not decide who gets the room. One atomic source of truth makes the final call—confirming Alice and protecting Bob. But what happens when that same room is being sold across several different booking websites at once? That is a whole new synchronization problem.",
      "audioDurationSec": 22.752,
      "leadInSec": 0.0,
      "tailHoldSec": 0.45,
      "durationFrames": 697,
      "audioHash": "daaf1d2b3a139ee9",
      "cues": [
        {
          "id": "two_people",
          "phrase": "two people click Book",
          "atSec": 0.55,
          "verified": true
        },
        {
          "id": "speed_not",
          "phrase": "responds fastest",
          "atSec": 4.175,
          "verified": true
        },
        {
          "id": "atomic_truth",
          "phrase": "One atomic source of truth",
          "atSec": 7.812,
          "verified": true
        },
        {
          "id": "inventory_accurate",
          "phrase": "booking websites at once",
          "atSec": 17.225,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 3.575,
          "text": "So when two people click Book at the exact same moment which"
        },
        {
          "startSec": 3.587,
          "endSec": 8.5,
          "text": "app server responds fastest does not decide who gets the room One atomic"
        },
        {
          "startSec": 8.512,
          "endSec": 12.9,
          "text": "source of truth makes the final call confirming Alice and protecting Bob"
        },
        {
          "startSec": 13.762,
          "endSec": 16.888,
          "text": "But what happens when that same room is being sold across several"
        },
        {
          "startSec": 16.9,
          "endSec": 21.887,
          "text": "different booking websites at once That is a whole new synchronization problem"
        }
      ],
      "startFrame": 16813,
      "endFrame": 17510
    }
  ]
} as const;

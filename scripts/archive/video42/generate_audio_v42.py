import asyncio
import hashlib
import json
import math
import re
import struct
import subprocess
import wave
from pathlib import Path

import edge_tts

ROOT = Path(r"E:\Media\remotion-quickflow")
AUDIO_DIR = ROOT / "public" / "video42" / "audio"
RAW_DIR = AUDIO_DIR / "raw"
SFX_DIR = ROOT / "public" / "video42" / "sfx"
OUT_DIR = ROOT / "out"
MANIFEST_PATH = ROOT / "public" / "video42" / "manifest.json"

FFMPEG = r"C:\Users\lzxin\AppData\Local\CapCut\Apps\9.5.0.4050\ffmpeg.exe"
VOICE = "en-US-ChristopherNeural"
FPS = 30
END_SCREEN_HOLD_SEC = 9.0

CLIPS_SPEC = [
    # PROLOGUE
    {
        "id": "p01_task",
        "chapter": "PROLOGUE",
        "chapterTitle": "PROLOGUE • What does MCP actually do?",
        "header": "ONE REQUEST. THREE APPS.",
        "leadInSec": 0.15,
        "tailHoldSec": 0.35,
        "text": "One request. Three apps. How does an AI actually connect them? Imagine asking it to find an invoice, check your calendar, and prepare a reminder draft—not sent. Before MCP, those connections existed, just wired differently for every app.",
        "cues": [
            ("one_request_open", "One request"),
            ("find_invoice", "find an invoice"),
            ("check_calendar", "check your calendar"),
            ("reminder_draft", "reminder draft"),
            ("wired_differently", "wired differently"),
        ],
    },
    {
        "id": "p02_answer",
        "chapter": "PROLOGUE",
        "chapterTitle": "PROLOGUE • What does MCP actually do?",
        "header": "MCP = A SHARED INTERFACE",
        "leadInSec": 0.0,
        "tailHoldSec": 0.45,
        "text": "MCP gives AI apps and tools a shared interface: how to discover capabilities and request actions. It does not decide what to do. Your AI app still coordinates decisions and enforces its configured policies.",
        "cues": [
            ("shared_interface", "shared interface"),
            ("discover", "discover"),
            ("does_not_decide", "does not decide"),
            ("enforces_policies", "enforces its configured policies"),
        ],
    },
    # CHAPTER 01
    {
        "id": "c01_01_integrations",
        "chapter": "CHAPTER 01",
        "chapterTitle": "CHAPTER 01 • Why a shared standard?",
        "header": "THE INTEGRATION PROBLEM",
        "leadInSec": 0.2,
        "tailHoldSec": 0.4,
        "text": "Imagine four AI apps and five services. If every pair needs its own integration, that is twenty bridges to build and maintain. Add another AI app, and you need five more. Change one service, and several integrations may need updating. Copying information by hand is one workaround. Custom connectors are another. Neither automatically gives the whole ecosystem one shared language.",
        "cues": [
            ("four_five", "four AI apps and five services"),
            ("twenty_bridges", "twenty bridges"),
            ("five_more", "five more"),
            ("change_one", "Change one service"),
        ],
    },
    {
        "id": "c01_02_standard",
        "chapter": "CHAPTER 01",
        "chapterTitle": "CHAPTER 01 • Why a shared standard?",
        "header": "STANDARDIZE BOTH SIDES",
        "leadInSec": 0.0,
        "tailHoldSec": 0.5,
        "text": "Each AI app implements the client side, and each service exposes a compatible server. One AI app can reach all five servers. Then a second app reuses those exact same server implementations. Think of USB-C: matching interfaces, not one central machine. There is no mandatory MCP cloud.",
        "cues": [
            ("client_side", "client side"),
            ("compatible_server", "compatible server"),
            ("all_five", "all five servers"),
            ("second_app", "second app reuses"),
            ("usbc", "USB-C"),
            ("no_cloud", "no mandatory MCP cloud"),
        ],
    },
    # CHAPTER 02
    {
        "id": "c02_01_host",
        "chapter": "CHAPTER 02",
        "chapterTitle": "CHAPTER 02 • Host, clients and servers",
        "header": "THE AI APP IS THE HOST",
        "leadInSec": 0.2,
        "tailHoldSec": 0.4,
        "text": "The host is the AI application you use: a chat app, an assistant, or an AI workspace. It coordinates the model, the conversation, and access to connected services. Inside it, MCP clients handle communication with servers. Each client talks to one server. Think of the client as the connection component, not a second AI making decisions.",
        "cues": [
            ("the_host", "The host"),
            ("the_model", "the model"),
            ("mcp_clients", "MCP clients"),
            ("one_server", "one server"),
            ("not_second_ai", "not a second AI"),
        ],
    },
    {
        "id": "c02_02_servers",
        "chapter": "CHAPTER 02",
        "chapterTitle": "CHAPTER 02 • Host, clients and servers",
        "header": "SERVERS EXPOSE CAPABILITIES",
        "leadInSec": 0.0,
        "tailHoldSec": 0.4,
        "text": "An MCP server exposes capabilities through that shared interface. Behind it, ordinary software still does the work: searching files, checking schedules, or calling an existing API. One server might connect to one service or several. MCP is not the agent choosing a plan, and it does not replace the systems your apps already use.",
        "cues": [
            ("mcp_server", "MCP server"),
            ("ordinary_software", "ordinary software"),
            ("one_or_several", "one service or several"),
            ("not_agent", "not the agent"),
        ],
    },
    {
        "id": "c02_03_transport",
        "chapter": "CHAPTER 02",
        "chapterTitle": "CHAPTER 02 • Host, clients and servers",
        "header": "SAME MESSAGE RULES. DIFFERENT TRANSPORTS.",
        "leadInSec": 0.0,
        "tailHoldSec": 0.6,
        "text": "The requests use a structured message format called JSON-RPC. The connection can use local process pipes, called standard input and output, or Streamable HTTP over a network. That describes how the app reaches the MCP server, not where all the data must live. A local server can still call a cloud service. The useful idea is consistency across those connections.",
        "cues": [
            ("structured_format", "structured message format"),
            ("local_pipes", "local process pipes"),
            ("streamable_http", "Streamable HTTP"),
            ("local_calls_cloud", "local server can still call a cloud service"),
        ],
    },
    # CHAPTER 03
    {
        "id": "c03_01_discover",
        "chapter": "CHAPTER 03",
        "chapterTitle": "CHAPTER 03 • Follow one request",
        "header": "1. DISCOVER WHAT IS AVAILABLE",
        "leadInSec": 0.2,
        "tailHoldSec": 0.45,
        "text": "Here is our example: “Find the Acme invoice in my demo folder, check for a thirty-minute opening on Friday afternoon, and prepare a Slack reminder for review.” Assume the services are already connected. The app can request their tool lists, which describe what each tool does and the inputs it expects. That gives the model a menu of available actions, not unlimited access.",
        "cues": [
            ("our_example", "Here is our example"),
            ("already_connected", "already connected"),
            ("tool_lists", "tool lists"),
            ("inputs_expects", "inputs it expects"),
            ("not_unlimited", "not unlimited access"),
        ],
    },
    {
        "id": "c03_02_select",
        "chapter": "CHAPTER 03",
        "chapterTitle": "CHAPTER 03 • Follow one request",
        "header": "2. CHOOSE, THEN SEND",
        "leadInSec": 0.0,
        "tailHoldSec": 0.45,
        "text": "The model proposes two independent actions: find the invoice and check the calendar. The application applies its policies, then its clients send the corresponding MCP requests. Notice the split: the model chooses the tool and its arguments; the client handles the protocol message. The draft must wait. It needs the invoice details and the calendar result first.",
        "cues": [
            ("two_actions", "two independent actions"),
            ("applies_policies", "applies its policies"),
            ("clients_send", "clients send"),
            ("model_chooses", "model chooses"),
            ("draft_wait", "draft must wait"),
        ],
    },
    {
        "id": "c03_03_parallel_reads",
        "chapter": "CHAPTER 03",
        "chapterTitle": "CHAPTER 03 • Follow one request",
        "header": "3. THE SERVICES DO THE WORK",
        "leadInSec": 0.0,
        "tailHoldSec": 0.5,
        "text": "The file server checks the permitted folder and searches its backing service. It returns a matching file reference. Meanwhile, the calendar server retrieves the requested afternoon’s events in the user’s time zone. These jobs can happen in parallel. But finding a filename is not the same as reading an invoice, and an empty-looking calendar is not permission to book anything.",
        "cues": [
            ("permitted_folder", "permitted folder"),
            ("file_reference", "file reference"),
            ("meanwhile", "Meanwhile"),
            ("parallel", "parallel"),
            ("not_same_reading", "not the same as reading"),
        ],
    },
    {
        "id": "c03_04_read_and_reason",
        "chapter": "CHAPTER 03",
        "chapterTitle": "CHAPTER 03 • Follow one request",
        "header": "4. READ THE DETAILS",
        "leadInSec": 0.0,
        "tailHoldSec": 0.45,
        "text": "Back in the host, the model asks to read the matching file. A second tool call returns its contents: invoice forty ninety-two, for two thousand four hundred dollars. Separately, the app interprets the calendar events and identifies a thirty-minute opening at two PM. We now have enough information for a draft. We have not checked whether the invoice has actually been paid.",
        "cues": [
            ("asks_read", "asks to read"),
            ("returns_contents", "returns its contents"),
            ("interprets_calendar", "interprets the calendar events"),
            ("two_pm", "two PM"),
            ("not_checked", "not checked"),
        ],
    },
    {
        "id": "c03_05_prepare_draft",
        "chapter": "CHAPTER 03",
        "chapterTitle": "CHAPTER 03 • Follow one request",
        "header": "5. PREPARE DRAFT — NOT SENT",
        "leadInSec": 0.0,
        "tailHoldSec": 0.45,
        "text": "Only now does the app request a reminder draft, using those returned details. In this example, a custom draft tool saves text for review; it does not post to Slack. Its response comes back through the client, just like the earlier results. Creating a draft and sending a message are separate actions. The tool’s actual implementation determines what happens, not its friendly name.",
        "cues": [
            ("only_now", "Only now"),
            ("returned_details", "using those returned details"),
            ("custom_draft", "custom draft tool"),
            ("not_post_slack", "does not post to Slack"),
            ("response_back", "response comes back"),
        ],
    },
    {
        "id": "c03_06_answer",
        "chapter": "CHAPTER 03",
        "chapterTitle": "CHAPTER 03 • Follow one request",
        "header": "6. RESULTS BACK INTO THE ANSWER",
        "leadInSec": 0.0,
        "tailHoldSec": 0.85,
        "text": "The app passes the returned results to the model, which summarizes them for you: “I found the Acme invoice for twenty-four hundred dollars, identified a Friday opening, and prepared your reminder draft.” This is the complete loop: discover, choose, call, return, then decide what comes next. MCP carries the exchange. It does not guarantee that a source is accurate or that the model interprets it correctly.",
        "cues": [
            ("returned_results", "returned results"),
            ("summarizes", "summarizes"),
            ("complete_loop", "complete loop"),
            ("does_not_guarantee", "does not guarantee"),
        ],
    },
    # CHAPTER 04
    {
        "id": "c04_01_tools",
        "chapter": "CHAPTER 04",
        "chapterTitle": "CHAPTER 04 • Tools, resources and prompts",
        "header": "TOOLS: AVAILABLE ACTIONS",
        "leadInSec": 0.2,
        "tailHoldSec": 0.4,
        "text": "We have followed tools: functions that do something, such as searching files or preparing a draft. Tools are described as model-controlled because the model can select them while handling your request. That does not mean unrestricted authority. The host’s policies and the server’s permissions still apply, and some tools only read information while others can change it.",
        "cues": [
            ("tools", "tools"),
            ("searching_preparing", "searching files or preparing a draft"),
            ("model_controlled", "model-controlled"),
            ("permissions_apply", "permissions still apply"),
        ],
    },
    {
        "id": "c04_02_resources",
        "chapter": "CHAPTER 04",
        "chapterTitle": "CHAPTER 04 • Tools, resources and prompts",
        "header": "RESOURCES: CONTEXT TO READ",
        "leadInSec": 0.0,
        "tailHoldSec": 0.4,
        "text": "Resources provide context: a document, a database schema, or other information exposed by a server. The host decides how to make that context available, sometimes through user selection and sometimes automatically. Unlike a tool call, the focus is the information being supplied. A resource is not automatically current, trustworthy, or safe to share just because it is read-only.",
        "cues": [
            ("resources", "Resources"),
            ("a_document", "a document"),
            ("host_decides", "host decides"),
            ("not_automatically", "not automatically"),
        ],
    },
    {
        "id": "c04_03_prompts",
        "chapter": "CHAPTER 04",
        "chapterTitle": "CHAPTER 04 • Tools, resources and prompts",
        "header": "PROMPTS: REUSABLE INSTRUCTIONS",
        "leadInSec": 0.0,
        "tailHoldSec": 0.6,
        "text": "Prompts are reusable instruction templates offered by a server. You might choose “Review an invoice” rather than writing the same instructions every time. That is why prompts are described as user-controlled. Selecting one supplies guidance to the AI application. It does not magically execute a guaranteed workflow. Tools, resources, and prompts are supported capabilities; not every server or app exposes all three.",
        "cues": [
            ("prompts", "Prompts"),
            ("review_invoice", "Review an invoice"),
            ("supplies_guidance", "supplies guidance"),
            ("not_every_server", "not every server"),
        ],
    },
    # CHAPTER 05
    {
        "id": "c05_01_approval",
        "chapter": "CHAPTER 05",
        "chapterTitle": "CHAPTER 05 • Permissions and limits",
        "header": "WHO CAN DO WHAT?",
        "leadInSec": 0.2,
        "tailHoldSec": 0.45,
        "text": "So what stops an assistant from sending the wrong message? A well-designed app combines limited permissions, server-side checks, and approval policies. In our example, sending requires a separate review of the destination and exact text. That is an application rule, not a universal MCP pop-up. MCP also supports elicitation: a server can request more user input, such as which folder to use, when the client supports it.",
        "cues": [
            ("limited_permissions", "limited permissions"),
            ("sending_requires", "sending requires"),
            ("application_rule", "application rule"),
            ("elicitation", "elicitation"),
        ],
    },
    {
        "id": "c05_02_authorization",
        "chapter": "CHAPTER 05",
        "chapterTitle": "CHAPTER 05 • Permissions and limits",
        "header": "LIMITED ACCESS, NOT A MASTER KEY",
        "leadInSec": 0.0,
        "tailHoldSec": 0.45,
        "text": "For protected remote servers, MCP defines an OAuth-based authorization framework. Think of an access token as a limited keycard intended for a particular server, with allowed scopes. The server must check it. Its separate permission to reach Google Drive is another boundary. The exact limits depend on the service and setup. Connecting through MCP does not automatically restrict every tool to one folder or make every integration safe.",
        "cues": [
            ("protected_remote", "protected remote servers"),
            ("limited_keycard", "limited keycard"),
            ("must_check", "must check it"),
            ("drive_boundary", "Google Drive is another boundary"),
            ("exact_limits", "exact limits depend"),
        ],
    },
    {
        "id": "c05_03_limits",
        "chapter": "CHAPTER 05",
        "chapterTitle": "CHAPTER 05 • Permissions and limits",
        "header": "CONNECTION ≠ CORRECTNESS",
        "leadInSec": 0.0,
        "tailHoldSec": 0.65,
        "text": "There is one more boundary: correctness. A connected tool can return incomplete information, a document can contain misleading instructions, and a model can still choose the wrong action. Treat tool output as information to evaluate, not as authority to override your request. MCP makes the connection more consistent. Good tool design, permissions, and review determine how useful and dependable the complete system becomes.",
        "cues": [
            ("incomplete_info", "incomplete information"),
            ("misleading_instr", "misleading instructions"),
            ("wrong_action", "wrong action"),
            ("not_authority", "not as authority"),
            ("more_consistent", "more consistent"),
        ],
    },
    # CHAPTER 06
    {
        "id": "c06_01_recap",
        "chapter": "CHAPTER 06",
        "chapterTitle": "CHAPTER 06 • The takeaway and starter blueprints",
        "header": "DECIDE. CONNECT. EXECUTE.",
        "leadInSec": 0.2,
        "tailHoldSec": 0.45,
        "text": "So what does MCP actually do? MCP standardizes how AI applications discover and access tools, context, and prompt templates. The AI application still decides how to use them, under its policies and permissions. The underlying tools and services execute the work and return results. MCP is neither the brain nor a guarantee—it is the shared interface.",
        "cues": [
            ("mcp_standardizes", "MCP standardizes"),
            ("ai_application", "still decides"),
            ("tools_services", "tools and services"),
            ("neither_brain", "neither the brain"),
        ],
    },
    {
        "id": "c06_02_resources",
        "chapter": "CHAPTER 06",
        "chapterTitle": "CHAPTER 06 • The takeaway and starter blueprints",
        "header": "START SMALL. KEEP CONTROL.",
        "leadInSec": 0.0,
        "tailHoldSec": 0.55,
        "text": "If you want to try it, start with read-only access and sample files. Limit what is connected, and review changes before they happen. I have included two blueprints in the description: a starter instruction for everyday users, and a local test-server brief for builders. They are starting points, not security guarantees. Your app and server must enforce the real restrictions.",
        "cues": [
            ("read_only", "read-only access"),
            ("limit_connected", "Limit what is connected"),
            ("review_changes", "review changes"),
            ("two_blueprints", "two blueprints"),
            ("not_guarantees", "not security guarantees"),
        ],
    },
    {
        "id": "c06_03_next",
        "chapter": "CHAPTER 06",
        "chapterTitle": "CHAPTER 06 • The takeaway and starter blueprints",
        "header": "TOO MANY TOOLS?",
        "leadInSec": 0.0,
        "tailHoldSec": 0.5,
        "text": "But a shared interface creates another challenge: choosing between everything it connects. When several tools sound almost the same, how does an AI know which one to use? In the next video, we will trace a wrong tool choice and the designs that can help prevent it. Subscribe if you want to see that decision happen, step by step.",
        "cues": [
            ("another_challenge", "another challenge"),
            ("sound_same", "sound almost the same"),
            ("which_one", "which one"),
            ("next_video", "next video"),
        ],
    },
]


def to_spoken_text(clean_text: str) -> str:
    # Pronunciation aliases outside the clean display script
    spoken = re.sub(r"\bMCP\b", "M C P", clean_text)
    return spoken


def norm_tokens(s: str) -> list[str]:
    s = to_spoken_text(s)
    s = s.replace("’", "'").replace("“", '"').replace("”", '"').replace("—", " ")
    # Split hyphens so JSON-RPC, read-only, USB-C match cleanly regardless of TTS boundary splitting
    tokens = re.findall(r"[a-zA-Z0-9]+(?:'[a-zA-Z]+)?", s.lower())
    return tokens


def find_phrase_time(word_events: list[dict], phrase: str) -> tuple[float | None, bool]:
    phrase_toks = norm_tokens(phrase)
    if not phrase_toks or not word_events:
        return None, False

    # Flatten word events into normalized tokens carrying the parent event's start time
    flat: list[tuple[str, float]] = []
    for ev in word_events:
        ev_toks = norm_tokens(ev["text"])
        for t in ev_toks:
            flat.append((t, ev["startSec"]))

    n = len(phrase_toks)
    for i in range(len(flat) - n + 1):
        if [flat[j][0] for j in range(i, i + n)] == phrase_toks:
            return round(flat[i][1], 3), True

    # Fallback: fuzzy match ignoring apostrophe differences
    phrase_plain = [t.replace("'", "") for t in phrase_toks]
    for i in range(len(flat) - n + 1):
        if [flat[j][0].replace("'", "") for j in range(i, i + n)] == phrase_plain:
            return round(flat[i][1], 3), True

    return None, False


def build_caption_segments(clean_text: str, word_events: list[dict], duration_sec: float) -> list[dict]:
    """Build clean 1-to-2 line caption segments aligned to measured WordBoundary events."""
    if not word_events:
        return [{"startSec": 0.0, "endSec": round(duration_sec, 3), "text": clean_text}]

    # Merge "M", "C", "P" consecutive word tokens back into "MCP" for display
    display_words = []
    i = 0
    while i < len(word_events):
        if (
            i + 2 < len(word_events)
            and word_events[i]["text"] == "M"
            and word_events[i + 1]["text"] == "C"
            and word_events[i + 2]["text"] == "P"
        ):
            display_words.append(
                {
                    "text": "MCP",
                    "startSec": word_events[i]["startSec"],
                    "endSec": word_events[i + 2]["endSec"],
                }
            )
            i += 3
        else:
            display_words.append(word_events[i])
            i += 1

    # Restore clean punctuation by mapping clean_text words onto display_words
    clean_chunks = clean_text.split()
    if len(clean_chunks) == len(display_words):
        for idx, ch in enumerate(clean_chunks):
            display_words[idx]["text"] = ch

    # Group into natural ~10-13 word or ~76-char subtitle segments (max 2 lines),
    # avoiding 1-2 word orphan sentence endings or splitting right after trailing articles/numbers.
    segments = []
    cur = []
    cur_len = 0
    total_w = len(display_words)
    for idx_w, w in enumerate(display_words):
        cur.append(w)
        cur_len += len(w["text"]) + 1
        ends_sentence = w["text"].endswith((".", "?", "!", ":", ";", ".”"))
        # Look ahead: if 1-2 words remain to finish the sentence and fit comfortably in 2 lines (<= 95 chars), don't orphan them
        rem_to_end = 0
        rem_chars = 0
        for j in range(idx_w + 1, min(total_w, idx_w + 4)):
            rem_to_end += 1
            rem_chars += len(display_words[j]["text"]) + 1
            if display_words[j]["text"].endswith((".", "?", "!", ":", ";", ".”")):
                break
        else:
            rem_to_end = 99

        would_orphan = rem_to_end <= 2 and (cur_len + rem_chars) <= 95
        trailing_linker = w["text"].lower().rstrip(",.") in {
            "a", "an", "the", "to", "for", "of", "in", "on", "every", "its", "their", "one", "twenty-four"
        }
        if (ends_sentence and len(cur) >= 5) or (
            not would_orphan
            and not trailing_linker
            and (cur_len >= 76 or len(cur) >= 13)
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


def write_wav_stereo(path: Path, samples: list[float], rate: int = 48000):
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(rate)
        raw = bytearray()
        for s in samples:
            clamped = max(-1.0, min(1.0, s))
            val = int(clamped * 32767)
            raw.extend(struct.pack("<hh", val, val))
        wf.writeframes(bytes(raw))


def synthesize_sfx():
    """Synthesize 3 restrained, locally owned 48kHz stereo WAV SFX accents."""
    rate = 48000

    # 1. Interface chime (C1.2 USB-C): soft harmonic bell (C5 + G5 + C6)
    dur1 = 0.55
    s1 = []
    for i in range(int(rate * dur1)):
        t = i / rate
        env = math.exp(-t * 8.5) * min(1.0, t / 0.012)
        val = (
            0.45 * math.sin(2 * math.pi * 523.25 * t)
            + 0.30 * math.sin(2 * math.pi * 783.99 * t)
            + 0.15 * math.sin(2 * math.pi * 1046.50 * t)
        )
        s1.append(val * env * 0.45)
    write_wav_stereo(SFX_DIR / "sfx_interface_chime.wav", s1, rate)

    # 2. Approval hold tick (C5.1): quiet double tactile stop tick
    dur2 = 0.24
    s2 = []
    for i in range(int(rate * dur2)):
        t = i / rate
        p1 = math.exp(-t * 48.0) * math.sin(2 * math.pi * 680.0 * t)
        p2 = (
            math.exp(-(t - 0.075) * 55.0) * math.sin(2 * math.pi * 510.0 * (t - 0.075))
            if t >= 0.075
            else 0.0
        )
        s2.append((p1 * 0.45 + p2 * 0.35) * 0.5)
    write_wav_stereo(SFX_DIR / "sfx_approval_tick.wav", s2, rate)

    # 3. Transition whoosh (C6.3): gentle low-frequency harmonic sweep
    dur3 = 0.65
    s3 = []
    for i in range(int(rate * dur3)):
        t = i / rate
        norm = t / dur3
        env = math.sin(math.pi * norm) ** 1.6
        freq = 130.0 + 210.0 * (norm ** 1.4)
        val = 0.5 * math.sin(2 * math.pi * freq * t) + 0.25 * math.sin(2 * math.pi * (freq * 1.5) * t)
        s3.append(val * env * 0.32)
    write_wav_stereo(SFX_DIR / "sfx_transition_whoosh.wav", s3, rate)
    print("Synthesized 3 restrained local SFX files in", SFX_DIR)


def get_wav_duration(wav_path: Path) -> float:
    with wave.open(str(wav_path), "rb") as wf:
        return wf.getnframes() / float(wf.getframerate())


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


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

    # Deliberate conversion to 48kHz stereo PCM WAV (preserving raw MP3)
    cmd_ffmpeg = [
        FFMPEG,
        "-y",
        "-i",
        str(mp3_path),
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
        "src": f"video42/audio/{clip_id}.wav",
        "rawSrc": f"video42/audio/raw/{clip_id}.mp3",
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

    synthesize_sfx()

    print(f"\nGenerating 22 narration clips with {VOICE} (WordBoundary alignment)...")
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

    # Compute chapter boundaries cleanly from clips_out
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
        "videoId": 42,
        "title": "What Does MCP Actually Do?",
        "fps": FPS,
        "width": 1920,
        "height": 1080,
        "voice": VOICE,
        "totalAudioClips": len(clips_out),
        "narrationEndFrame": global_frame,
        "endScreenHoldSec": END_SCREEN_HOLD_SEC,
        "endScreenFrames": end_screen_frames,
        "totalFrames": total_frames,
        "totalDurationSec": round(total_frames / FPS, 2),
        "sfx": {
            "interfaceChime": "video42/sfx/sfx_interface_chime.wav",
            "approvalTick": "video42/sfx/sfx_approval_tick.wav",
            "transitionWhoosh": "video42/sfx/sfx_transition_whoosh.wav",
        },
        "chapters": chapters,
        "clips": clips_out,
    }

    MANIFEST_PATH.write_text(json.dumps(manifest, indent=2, ensure_ascii=False), encoding="utf-8")

    # Also write a TS importable copy so Remotion bundles manifest deterministically
    ts_manifest = ROOT / "src" / "data" / "video42Manifest.ts"
    ts_manifest.parent.mkdir(parents=True, exist_ok=True)
    ts_manifest.write_text(
        "// Auto-generated from public/video42/manifest.json — DO NOT EDIT MANUALLY\n"
        "export const VIDEO42_MANIFEST = "
        + json.dumps(manifest, indent=2, ensure_ascii=False)
        + " as const;\n",
        encoding="utf-8",
    )

    mins = int(manifest["totalDurationSec"] // 60)
    secs = manifest["totalDurationSec"] % 60
    print(f"\nDONE! Total runtime: {mins}:{secs:05.2f} ({total_frames} frames @ {FPS}fps)")
    print("Saved:", MANIFEST_PATH)
    print("Saved:", ts_manifest)


if __name__ == "__main__":
    asyncio.run(main())

// Auto-generated from public/video42/manifest.json — DO NOT EDIT MANUALLY
export const VIDEO42_MANIFEST = {
  "videoId": 42,
  "title": "What Does MCP Actually Do?",
  "fps": 30,
  "width": 1920,
  "height": 1080,
  "voice": "en-US-ChristopherNeural",
  "totalAudioClips": 22,
  "narrationEndFrame": 17094,
  "endScreenHoldSec": 9.0,
  "endScreenFrames": 270,
  "totalFrames": 17364,
  "totalDurationSec": 578.8,
  "sfx": {
    "interfaceChime": "video42/sfx/sfx_interface_chime.wav",
    "approvalTick": "video42/sfx/sfx_approval_tick.wav",
    "transitionWhoosh": "video42/sfx/sfx_transition_whoosh.wav"
  },
  "chapters": [
    {
      "chapter": "PROLOGUE",
      "title": "PROLOGUE • What does MCP actually do?",
      "startFrame": 0,
      "endFrame": 1089,
      "clipIds": [
        "p01_task",
        "p02_answer"
      ],
      "durationFrames": 1089,
      "startSec": 0.0
    },
    {
      "chapter": "CHAPTER 01",
      "title": "CHAPTER 01 • Why a shared standard?",
      "startFrame": 1089,
      "endFrame": 2674,
      "clipIds": [
        "c01_01_integrations",
        "c01_02_standard"
      ],
      "durationFrames": 1585,
      "startSec": 36.3
    },
    {
      "chapter": "CHAPTER 02",
      "title": "CHAPTER 02 • Host, clients and servers",
      "startFrame": 2674,
      "endFrame": 5023,
      "clipIds": [
        "c02_01_host",
        "c02_02_servers",
        "c02_03_transport"
      ],
      "durationFrames": 2349,
      "startSec": 89.133
    },
    {
      "chapter": "CHAPTER 03",
      "title": "CHAPTER 03 • Follow one request",
      "startFrame": 5023,
      "endFrame": 9712,
      "clipIds": [
        "c03_01_discover",
        "c03_02_select",
        "c03_03_parallel_reads",
        "c03_04_read_and_reason",
        "c03_05_prepare_draft",
        "c03_06_answer"
      ],
      "durationFrames": 4689,
      "startSec": 167.433
    },
    {
      "chapter": "CHAPTER 04",
      "title": "CHAPTER 04 • Tools, resources and prompts",
      "startFrame": 9712,
      "endFrame": 12092,
      "clipIds": [
        "c04_01_tools",
        "c04_02_resources",
        "c04_03_prompts"
      ],
      "durationFrames": 2380,
      "startSec": 323.733
    },
    {
      "chapter": "CHAPTER 05",
      "title": "CHAPTER 05 • Permissions and limits",
      "startFrame": 12092,
      "endFrame": 14821,
      "clipIds": [
        "c05_01_approval",
        "c05_02_authorization",
        "c05_03_limits"
      ],
      "durationFrames": 2729,
      "startSec": 403.067
    },
    {
      "chapter": "CHAPTER 06",
      "title": "CHAPTER 06 • The takeaway and starter blueprints",
      "startFrame": 14821,
      "endFrame": 17094,
      "clipIds": [
        "c06_01_recap",
        "c06_02_resources",
        "c06_03_next"
      ],
      "durationFrames": 2273,
      "startSec": 494.033
    }
  ],
  "clips": [
    {
      "id": "p01_task",
      "chapter": "PROLOGUE",
      "chapterTitle": "PROLOGUE • What does MCP actually do?",
      "header": "ONE REQUEST. THREE APPS.",
      "src": "video42/audio/p01_task.wav",
      "rawSrc": "video42/audio/raw/p01_task.mp3",
      "text": "One request. Three apps. How does an AI actually connect them? Imagine asking it to find an invoice, check your calendar, and prepare a reminder draft—not sent. Before MCP, those connections existed, just wired differently for every app.",
      "spokenText": "One request. Three apps. How does an AI actually connect them? Imagine asking it to find an invoice, check your calendar, and prepare a reminder draft—not sent. Before M C P, those connections existed, just wired differently for every app.",
      "audioDurationSec": 19.584,
      "leadInSec": 0.15,
      "tailHoldSec": 0.35,
      "durationFrames": 603,
      "audioHash": "1a245807af3c67f0",
      "cues": [
        {
          "id": "one_request_open",
          "phrase": "One request",
          "atSec": 0.1,
          "verified": true
        },
        {
          "id": "find_invoice",
          "phrase": "find an invoice",
          "atSec": 7.862,
          "verified": true
        },
        {
          "id": "check_calendar",
          "phrase": "check your calendar",
          "atSec": 9.05,
          "verified": true
        },
        {
          "id": "reminder_draft",
          "phrase": "reminder draft",
          "atSec": 10.787,
          "verified": true
        },
        {
          "id": "wired_differently",
          "phrase": "wired differently",
          "atSec": 16.925,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 7.65,
          "text": "One request. Three apps. How does an AI actually connect them? Imagine asking"
        },
        {
          "startSec": 7.662,
          "endSec": 12.7,
          "text": "it to find an invoice, check your calendar, and prepare a reminder draft—not sent."
        },
        {
          "startSec": 13.562,
          "endSec": 18.7,
          "text": "Before MCP, those connections existed, just wired differently for every app."
        }
      ],
      "startFrame": 0,
      "endFrame": 603
    },
    {
      "id": "p02_answer",
      "chapter": "PROLOGUE",
      "chapterTitle": "PROLOGUE • What does MCP actually do?",
      "header": "MCP = A SHARED INTERFACE",
      "src": "video42/audio/p02_answer.wav",
      "rawSrc": "video42/audio/raw/p02_answer.mp3",
      "text": "MCP gives AI apps and tools a shared interface: how to discover capabilities and request actions. It does not decide what to do. Your AI app still coordinates decisions and enforces its configured policies.",
      "spokenText": "M C P gives AI apps and tools a shared interface: how to discover capabilities and request actions. It does not decide what to do. Your AI app still coordinates decisions and enforces its configured policies.",
      "audioDurationSec": 15.72,
      "leadInSec": 0.0,
      "tailHoldSec": 0.45,
      "durationFrames": 486,
      "audioHash": "e3df2d1955e70e45",
      "cues": [
        {
          "id": "shared_interface",
          "phrase": "shared interface",
          "atSec": 2.763,
          "verified": true
        },
        {
          "id": "discover",
          "phrase": "discover",
          "atSec": 4.362,
          "verified": true
        },
        {
          "id": "does_not_decide",
          "phrase": "does not decide",
          "atSec": 7.825,
          "verified": true
        },
        {
          "id": "enforces_policies",
          "phrase": "enforces its configured policies",
          "atSec": 12.825,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 3.788,
          "text": "MCP gives AI apps and tools a shared interface:"
        },
        {
          "startSec": 4.1,
          "endSec": 6.825,
          "text": "how to discover capabilities and request actions."
        },
        {
          "startSec": 7.688,
          "endSec": 9.338,
          "text": "It does not decide what to do."
        },
        {
          "startSec": 10.2,
          "endSec": 14.85,
          "text": "Your AI app still coordinates decisions and enforces its configured policies."
        }
      ],
      "startFrame": 603,
      "endFrame": 1089
    },
    {
      "id": "c01_01_integrations",
      "chapter": "CHAPTER 01",
      "chapterTitle": "CHAPTER 01 • Why a shared standard?",
      "header": "THE INTEGRATION PROBLEM",
      "src": "video42/audio/c01_01_integrations.wav",
      "rawSrc": "video42/audio/raw/c01_01_integrations.mp3",
      "text": "Imagine four AI apps and five services. If every pair needs its own integration, that is twenty bridges to build and maintain. Add another AI app, and you need five more. Change one service, and several integrations may need updating. Copying information by hand is one workaround. Custom connectors are another. Neither automatically gives the whole ecosystem one shared language.",
      "spokenText": "Imagine four AI apps and five services. If every pair needs its own integration, that is twenty bridges to build and maintain. Add another AI app, and you need five more. Change one service, and several integrations may need updating. Copying information by hand is one workaround. Custom connectors are another. Neither automatically gives the whole ecosystem one shared language.",
      "audioDurationSec": 28.392,
      "leadInSec": 0.2,
      "tailHoldSec": 0.4,
      "durationFrames": 870,
      "audioHash": "cba8a0cecb0c5cd3",
      "cues": [
        {
          "id": "four_five",
          "phrase": "four AI apps and five services",
          "atSec": 0.675,
          "verified": true
        },
        {
          "id": "twenty_bridges",
          "phrase": "twenty bridges",
          "atSec": 6.688,
          "verified": true
        },
        {
          "id": "five_more",
          "phrase": "five more",
          "atSec": 11.537,
          "verified": true
        },
        {
          "id": "change_one",
          "phrase": "Change one service",
          "atSec": 13.2,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 3.075,
          "text": "Imagine four AI apps and five services."
        },
        {
          "startSec": 3.938,
          "endSec": 8.625,
          "text": "If every pair needs its own integration, that is twenty bridges to build and maintain."
        },
        {
          "startSec": 9.488,
          "endSec": 12.338,
          "text": "Add another AI app, and you need five more."
        },
        {
          "startSec": 13.2,
          "endSec": 16.938,
          "text": "Change one service, and several integrations may need updating."
        },
        {
          "startSec": 17.8,
          "endSec": 20.537,
          "text": "Copying information by hand is one workaround."
        },
        {
          "startSec": 21.4,
          "endSec": 26.312,
          "text": "Custom connectors are another. Neither automatically gives the whole ecosystem"
        },
        {
          "startSec": 26.325,
          "endSec": 27.625,
          "text": "one shared language."
        }
      ],
      "startFrame": 1089,
      "endFrame": 1959
    },
    {
      "id": "c01_02_standard",
      "chapter": "CHAPTER 01",
      "chapterTitle": "CHAPTER 01 • Why a shared standard?",
      "header": "STANDARDIZE BOTH SIDES",
      "src": "video42/audio/c01_02_standard.wav",
      "rawSrc": "video42/audio/raw/c01_02_standard.mp3",
      "text": "Each AI app implements the client side, and each service exposes a compatible server. One AI app can reach all five servers. Then a second app reuses those exact same server implementations. Think of USB-C: matching interfaces, not one central machine. There is no mandatory MCP cloud.",
      "spokenText": "Each AI app implements the client side, and each service exposes a compatible server. One AI app can reach all five servers. Then a second app reuses those exact same server implementations. Think of USB-C: matching interfaces, not one central machine. There is no mandatory M C P cloud.",
      "audioDurationSec": 23.328,
      "leadInSec": 0.0,
      "tailHoldSec": 0.5,
      "durationFrames": 715,
      "audioHash": "9f2fc30dfb33385c",
      "cues": [
        {
          "id": "client_side",
          "phrase": "client side",
          "atSec": 1.762,
          "verified": true
        },
        {
          "id": "compatible_server",
          "phrase": "compatible server",
          "atSec": 4.312,
          "verified": true
        },
        {
          "id": "all_five",
          "phrase": "all five servers",
          "atSec": 7.85,
          "verified": true
        },
        {
          "id": "second_app",
          "phrase": "second app reuses",
          "atSec": 10.25,
          "verified": true
        },
        {
          "id": "usbc",
          "phrase": "USB-C",
          "atSec": 15.125,
          "verified": true
        },
        {
          "id": "no_cloud",
          "phrase": "no mandatory MCP cloud",
          "atSec": 20.275,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 5.362,
          "text": "Each AI app implements the client side, and each service exposes a compatible server."
        },
        {
          "startSec": 6.225,
          "endSec": 9.05,
          "text": "One AI app can reach all five servers."
        },
        {
          "startSec": 9.912,
          "endSec": 13.875,
          "text": "Then a second app reuses those exact same server implementations."
        },
        {
          "startSec": 14.738,
          "endSec": 19.088,
          "text": "Think of USB-C: matching interfaces, not one central machine."
        },
        {
          "startSec": 19.95,
          "endSec": 22.45,
          "text": "There is no mandatory MCP cloud."
        }
      ],
      "startFrame": 1959,
      "endFrame": 2674
    },
    {
      "id": "c02_01_host",
      "chapter": "CHAPTER 02",
      "chapterTitle": "CHAPTER 02 • Host, clients and servers",
      "header": "THE AI APP IS THE HOST",
      "src": "video42/audio/c02_01_host.wav",
      "rawSrc": "video42/audio/raw/c02_01_host.mp3",
      "text": "The host is the AI application you use: a chat app, an assistant, or an AI workspace. It coordinates the model, the conversation, and access to connected services. Inside it, MCP clients handle communication with servers. Each client talks to one server. Think of the client as the connection component, not a second AI making decisions.",
      "spokenText": "The host is the AI application you use: a chat app, an assistant, or an AI workspace. It coordinates the model, the conversation, and access to connected services. Inside it, M C P clients handle communication with servers. Each client talks to one server. Think of the client as the connection component, not a second AI making decisions.",
      "audioDurationSec": 26.04,
      "leadInSec": 0.2,
      "tailHoldSec": 0.4,
      "durationFrames": 800,
      "audioHash": "04da871316079505",
      "cues": [
        {
          "id": "the_host",
          "phrase": "The host",
          "atSec": 0.1,
          "verified": true
        },
        {
          "id": "the_model",
          "phrase": "the model",
          "atSec": 8.037,
          "verified": true
        },
        {
          "id": "mcp_clients",
          "phrase": "MCP clients",
          "atSec": 13.688,
          "verified": true
        },
        {
          "id": "one_server",
          "phrase": "one server",
          "atSec": 18.863,
          "verified": true
        },
        {
          "id": "not_second_ai",
          "phrase": "not a second AI",
          "atSec": 22.925,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 2.587,
          "text": "The host is the AI application you use:"
        },
        {
          "startSec": 2.837,
          "endSec": 6.35,
          "text": "a chat app, an assistant, or an AI workspace."
        },
        {
          "startSec": 7.213,
          "endSec": 11.887,
          "text": "It coordinates the model, the conversation, and access to connected services."
        },
        {
          "startSec": 12.75,
          "endSec": 16.825,
          "text": "Inside it, MCP clients handle communication with servers."
        },
        {
          "startSec": 17.688,
          "endSec": 19.625,
          "text": "Each client talks to one server."
        },
        {
          "startSec": 20.488,
          "endSec": 25.163,
          "text": "Think of the client as the connection component, not a second AI making decisions."
        }
      ],
      "startFrame": 2674,
      "endFrame": 3474
    },
    {
      "id": "c02_02_servers",
      "chapter": "CHAPTER 02",
      "chapterTitle": "CHAPTER 02 • Host, clients and servers",
      "header": "SERVERS EXPOSE CAPABILITIES",
      "src": "video42/audio/c02_02_servers.wav",
      "rawSrc": "video42/audio/raw/c02_02_servers.mp3",
      "text": "An MCP server exposes capabilities through that shared interface. Behind it, ordinary software still does the work: searching files, checking schedules, or calling an existing API. One server might connect to one service or several. MCP is not the agent choosing a plan, and it does not replace the systems your apps already use.",
      "spokenText": "An M C P server exposes capabilities through that shared interface. Behind it, ordinary software still does the work: searching files, checking schedules, or calling an existing API. One server might connect to one service or several. M C P is not the agent choosing a plan, and it does not replace the systems your apps already use.",
      "audioDurationSec": 23.952,
      "leadInSec": 0.0,
      "tailHoldSec": 0.4,
      "durationFrames": 731,
      "audioHash": "f95b920662044212",
      "cues": [
        {
          "id": "mcp_server",
          "phrase": "MCP server",
          "atSec": 0.338,
          "verified": true
        },
        {
          "id": "ordinary_software",
          "phrase": "ordinary software",
          "atSec": 5.975,
          "verified": true
        },
        {
          "id": "one_or_several",
          "phrase": "one service or several",
          "atSec": 14.975,
          "verified": true
        },
        {
          "id": "not_agent",
          "phrase": "not the agent",
          "atSec": 18.337,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.35,
          "text": "An MCP server exposes capabilities through that shared interface."
        },
        {
          "startSec": 5.213,
          "endSec": 8.013,
          "text": "Behind it, ordinary software still does the work:"
        },
        {
          "startSec": 8.325,
          "endSec": 12.612,
          "text": "searching files, checking schedules, or calling an existing API."
        },
        {
          "startSec": 13.475,
          "endSec": 16.413,
          "text": "One server might connect to one service or several."
        },
        {
          "startSec": 17.275,
          "endSec": 21.162,
          "text": "MCP is not the agent choosing a plan, and it does not replace"
        },
        {
          "startSec": 21.175,
          "endSec": 23.075,
          "text": "the systems your apps already use."
        }
      ],
      "startFrame": 3474,
      "endFrame": 4205
    },
    {
      "id": "c02_03_transport",
      "chapter": "CHAPTER 02",
      "chapterTitle": "CHAPTER 02 • Host, clients and servers",
      "header": "SAME MESSAGE RULES. DIFFERENT TRANSPORTS.",
      "src": "video42/audio/c02_03_transport.wav",
      "rawSrc": "video42/audio/raw/c02_03_transport.mp3",
      "text": "The requests use a structured message format called JSON-RPC. The connection can use local process pipes, called standard input and output, or Streamable HTTP over a network. That describes how the app reaches the MCP server, not where all the data must live. A local server can still call a cloud service. The useful idea is consistency across those connections.",
      "spokenText": "The requests use a structured message format called JSON-RPC. The connection can use local process pipes, called standard input and output, or Streamable HTTP over a network. That describes how the app reaches the M C P server, not where all the data must live. A local server can still call a cloud service. The useful idea is consistency across those connections.",
      "audioDurationSec": 26.664,
      "leadInSec": 0.0,
      "tailHoldSec": 0.6,
      "durationFrames": 818,
      "audioHash": "3e7b050b6bfea5d9",
      "cues": [
        {
          "id": "structured_format",
          "phrase": "structured message format",
          "atSec": 1.113,
          "verified": true
        },
        {
          "id": "local_pipes",
          "phrase": "local process pipes",
          "atSec": 5.95,
          "verified": true
        },
        {
          "id": "streamable_http",
          "phrase": "Streamable HTTP",
          "atSec": 9.662,
          "verified": true
        },
        {
          "id": "local_calls_cloud",
          "phrase": "local server can still call a cloud service",
          "atSec": 18.988,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 3.987,
          "text": "The requests use a structured message format called JSON-RPC."
        },
        {
          "startSec": 4.85,
          "endSec": 9.263,
          "text": "The connection can use local process pipes, called standard input and output,"
        },
        {
          "startSec": 9.512,
          "endSec": 12.162,
          "text": "or Streamable HTTP over a network."
        },
        {
          "startSec": 13.025,
          "endSec": 18.012,
          "text": "That describes how the app reaches the MCP server, not where all the data must live."
        },
        {
          "startSec": 18.875,
          "endSec": 21.6,
          "text": "A local server can still call a cloud service."
        },
        {
          "startSec": 22.462,
          "endSec": 25.8,
          "text": "The useful idea is consistency across those connections."
        }
      ],
      "startFrame": 4205,
      "endFrame": 5023
    },
    {
      "id": "c03_01_discover",
      "chapter": "CHAPTER 03",
      "chapterTitle": "CHAPTER 03 • Follow one request",
      "header": "1. DISCOVER WHAT IS AVAILABLE",
      "src": "video42/audio/c03_01_discover.wav",
      "rawSrc": "video42/audio/raw/c03_01_discover.mp3",
      "text": "Here is our example: “Find the Acme invoice in my demo folder, check for a thirty-minute opening on Friday afternoon, and prepare a Slack reminder for review.” Assume the services are already connected. The app can request their tool lists, which describe what each tool does and the inputs it expects. That gives the model a menu of available actions, not unlimited access.",
      "spokenText": "Here is our example: “Find the Acme invoice in my demo folder, check for a thirty-minute opening on Friday afternoon, and prepare a Slack reminder for review.” Assume the services are already connected. The app can request their tool lists, which describe what each tool does and the inputs it expects. That gives the model a menu of available actions, not unlimited access.",
      "audioDurationSec": 24.72,
      "leadInSec": 0.2,
      "tailHoldSec": 0.45,
      "durationFrames": 762,
      "audioHash": "0a15809c66f48e8e",
      "cues": [
        {
          "id": "our_example",
          "phrase": "Here is our example",
          "atSec": 0.1,
          "verified": true
        },
        {
          "id": "already_connected",
          "phrase": "already connected",
          "atSec": 11.275,
          "verified": true
        },
        {
          "id": "tool_lists",
          "phrase": "tool lists",
          "atSec": 14.387,
          "verified": true
        },
        {
          "id": "inputs_expects",
          "phrase": "inputs it expects",
          "atSec": 17.4,
          "verified": true
        },
        {
          "id": "not_unlimited",
          "phrase": "not unlimited access",
          "atSec": 22.35,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.3,
          "text": "Here is our example: “Find the Acme invoice in my demo folder, check"
        },
        {
          "startSec": 4.312,
          "endSec": 9.0,
          "text": "for a thirty-minute opening on Friday afternoon, and prepare a Slack reminder for review.”"
        },
        {
          "startSec": 9.875,
          "endSec": 12.25,
          "text": "Assume the services are already connected."
        },
        {
          "startSec": 13.113,
          "endSec": 17.162,
          "text": "The app can request their tool lists, which describe what each tool does"
        },
        {
          "startSec": 17.175,
          "endSec": 18.637,
          "text": "and the inputs it expects."
        },
        {
          "startSec": 19.5,
          "endSec": 23.85,
          "text": "That gives the model a menu of available actions, not unlimited access."
        }
      ],
      "startFrame": 5023,
      "endFrame": 5785
    },
    {
      "id": "c03_02_select",
      "chapter": "CHAPTER 03",
      "chapterTitle": "CHAPTER 03 • Follow one request",
      "header": "2. CHOOSE, THEN SEND",
      "src": "video42/audio/c03_02_select.wav",
      "rawSrc": "video42/audio/raw/c03_02_select.mp3",
      "text": "The model proposes two independent actions: find the invoice and check the calendar. The application applies its policies, then its clients send the corresponding MCP requests. Notice the split: the model chooses the tool and its arguments; the client handles the protocol message. The draft must wait. It needs the invoice details and the calendar result first.",
      "spokenText": "The model proposes two independent actions: find the invoice and check the calendar. The application applies its policies, then its clients send the corresponding M C P requests. Notice the split: the model chooses the tool and its arguments; the client handles the protocol message. The draft must wait. It needs the invoice details and the calendar result first.",
      "audioDurationSec": 25.296,
      "leadInSec": 0.0,
      "tailHoldSec": 0.45,
      "durationFrames": 773,
      "audioHash": "2cf6f959fed6719e",
      "cues": [
        {
          "id": "two_actions",
          "phrase": "two independent actions",
          "atSec": 1.175,
          "verified": true
        },
        {
          "id": "applies_policies",
          "phrase": "applies its policies",
          "atSec": 6.537,
          "verified": true
        },
        {
          "id": "clients_send",
          "phrase": "clients send",
          "atSec": 8.325,
          "verified": true
        },
        {
          "id": "model_chooses",
          "phrase": "model chooses",
          "atSec": 13.55,
          "verified": true
        },
        {
          "id": "draft_wait",
          "phrase": "draft must wait",
          "atSec": 19.225,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 2.537,
          "text": "The model proposes two independent actions:"
        },
        {
          "startSec": 2.837,
          "endSec": 4.9,
          "text": "find the invoice and check the calendar."
        },
        {
          "startSec": 5.763,
          "endSec": 11.4,
          "text": "The application applies its policies, then its clients send the corresponding MCP requests."
        },
        {
          "startSec": 12.262,
          "endSec": 15.75,
          "text": "Notice the split: the model chooses the tool and its arguments;"
        },
        {
          "startSec": 15.975,
          "endSec": 18.212,
          "text": "the client handles the protocol message."
        },
        {
          "startSec": 19.075,
          "endSec": 24.425,
          "text": "The draft must wait. It needs the invoice details and the calendar result first."
        }
      ],
      "startFrame": 5785,
      "endFrame": 6558
    },
    {
      "id": "c03_03_parallel_reads",
      "chapter": "CHAPTER 03",
      "chapterTitle": "CHAPTER 03 • Follow one request",
      "header": "3. THE SERVICES DO THE WORK",
      "src": "video42/audio/c03_03_parallel_reads.wav",
      "rawSrc": "video42/audio/raw/c03_03_parallel_reads.mp3",
      "text": "The file server checks the permitted folder and searches its backing service. It returns a matching file reference. Meanwhile, the calendar server retrieves the requested afternoon’s events in the user’s time zone. These jobs can happen in parallel. But finding a filename is not the same as reading an invoice, and an empty-looking calendar is not permission to book anything.",
      "spokenText": "The file server checks the permitted folder and searches its backing service. It returns a matching file reference. Meanwhile, the calendar server retrieves the requested afternoon’s events in the user’s time zone. These jobs can happen in parallel. But finding a filename is not the same as reading an invoice, and an empty-looking calendar is not permission to book anything.",
      "audioDurationSec": 24.504,
      "leadInSec": 0.0,
      "tailHoldSec": 0.5,
      "durationFrames": 751,
      "audioHash": "8810728709eaea56",
      "cues": [
        {
          "id": "permitted_folder",
          "phrase": "permitted folder",
          "atSec": 1.475,
          "verified": true
        },
        {
          "id": "file_reference",
          "phrase": "file reference",
          "atSec": 6.138,
          "verified": true
        },
        {
          "id": "meanwhile",
          "phrase": "Meanwhile",
          "atSec": 8.037,
          "verified": true
        },
        {
          "id": "parallel",
          "phrase": "parallel",
          "atSec": 15.588,
          "verified": true
        },
        {
          "id": "not_same_reading",
          "phrase": "not the same as reading",
          "atSec": 18.462,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.162,
          "text": "The file server checks the permitted folder and searches its backing service."
        },
        {
          "startSec": 5.025,
          "endSec": 7.175,
          "text": "It returns a matching file reference."
        },
        {
          "startSec": 8.037,
          "endSec": 12.638,
          "text": "Meanwhile, the calendar server retrieves the requested afternoon’s events in the user’s"
        },
        {
          "startSec": 12.65,
          "endSec": 16.225,
          "text": "time zone. These jobs can happen in parallel."
        },
        {
          "startSec": 17.087,
          "endSec": 20.638,
          "text": "But finding a filename is not the same as reading an invoice, and"
        },
        {
          "startSec": 20.65,
          "endSec": 23.625,
          "text": "an empty-looking calendar is not permission to book anything."
        }
      ],
      "startFrame": 6558,
      "endFrame": 7309
    },
    {
      "id": "c03_04_read_and_reason",
      "chapter": "CHAPTER 03",
      "chapterTitle": "CHAPTER 03 • Follow one request",
      "header": "4. READ THE DETAILS",
      "src": "video42/audio/c03_04_read_and_reason.wav",
      "rawSrc": "video42/audio/raw/c03_04_read_and_reason.mp3",
      "text": "Back in the host, the model asks to read the matching file. A second tool call returns its contents: invoice forty ninety-two, for two thousand four hundred dollars. Separately, the app interprets the calendar events and identifies a thirty-minute opening at two PM. We now have enough information for a draft. We have not checked whether the invoice has actually been paid.",
      "spokenText": "Back in the host, the model asks to read the matching file. A second tool call returns its contents: invoice forty ninety-two, for two thousand four hundred dollars. Separately, the app interprets the calendar events and identifies a thirty-minute opening at two PM. We now have enough information for a draft. We have not checked whether the invoice has actually been paid.",
      "audioDurationSec": 25.2,
      "leadInSec": 0.0,
      "tailHoldSec": 0.45,
      "durationFrames": 770,
      "audioHash": "430b0e621269d136",
      "cues": [
        {
          "id": "asks_read",
          "phrase": "asks to read",
          "atSec": 1.788,
          "verified": true
        },
        {
          "id": "returns_contents",
          "phrase": "returns its contents",
          "atSec": 5.537,
          "verified": true
        },
        {
          "id": "interprets_calendar",
          "phrase": "interprets the calendar events",
          "atSec": 12.738,
          "verified": true
        },
        {
          "id": "two_pm",
          "phrase": "two PM",
          "atSec": 16.462,
          "verified": true
        },
        {
          "id": "not_checked",
          "phrase": "not checked",
          "atSec": 21.6,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 3.525,
          "text": "Back in the host, the model asks to read the matching file."
        },
        {
          "startSec": 4.388,
          "endSec": 6.75,
          "text": "A second tool call returns its contents:"
        },
        {
          "startSec": 7.025,
          "endSec": 10.612,
          "text": "invoice forty ninety-two, for two thousand four hundred dollars."
        },
        {
          "startSec": 11.475,
          "endSec": 15.888,
          "text": "Separately, the app interprets the calendar events and identifies a thirty-minute"
        },
        {
          "startSec": 15.9,
          "endSec": 20.438,
          "text": "opening at two PM. We now have enough information for a draft."
        },
        {
          "startSec": 21.3,
          "endSec": 24.325,
          "text": "We have not checked whether the invoice has actually been paid."
        }
      ],
      "startFrame": 7309,
      "endFrame": 8079
    },
    {
      "id": "c03_05_prepare_draft",
      "chapter": "CHAPTER 03",
      "chapterTitle": "CHAPTER 03 • Follow one request",
      "header": "5. PREPARE DRAFT — NOT SENT",
      "src": "video42/audio/c03_05_prepare_draft.wav",
      "rawSrc": "video42/audio/raw/c03_05_prepare_draft.mp3",
      "text": "Only now does the app request a reminder draft, using those returned details. In this example, a custom draft tool saves text for review; it does not post to Slack. Its response comes back through the client, just like the earlier results. Creating a draft and sending a message are separate actions. The tool’s actual implementation determines what happens, not its friendly name.",
      "spokenText": "Only now does the app request a reminder draft, using those returned details. In this example, a custom draft tool saves text for review; it does not post to Slack. Its response comes back through the client, just like the earlier results. Creating a draft and sending a message are separate actions. The tool’s actual implementation determines what happens, not its friendly name.",
      "audioDurationSec": 25.8,
      "leadInSec": 0.0,
      "tailHoldSec": 0.45,
      "durationFrames": 788,
      "audioHash": "5647ce5c627e8639",
      "cues": [
        {
          "id": "only_now",
          "phrase": "Only now",
          "atSec": 0.1,
          "verified": true
        },
        {
          "id": "returned_details",
          "phrase": "using those returned details",
          "atSec": 2.938,
          "verified": true
        },
        {
          "id": "custom_draft",
          "phrase": "custom draft tool",
          "atSec": 6.7,
          "verified": true
        },
        {
          "id": "not_post_slack",
          "phrase": "does not post to Slack",
          "atSec": 9.55,
          "verified": true
        },
        {
          "id": "response_back",
          "phrase": "response comes back",
          "atSec": 12.012,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.587,
          "text": "Only now does the app request a reminder draft, using those returned details."
        },
        {
          "startSec": 5.45,
          "endSec": 9.1,
          "text": "In this example, a custom draft tool saves text for review;"
        },
        {
          "startSec": 9.438,
          "endSec": 10.938,
          "text": "it does not post to Slack."
        },
        {
          "startSec": 11.8,
          "endSec": 15.675,
          "text": "Its response comes back through the client, just like the earlier results."
        },
        {
          "startSec": 16.538,
          "endSec": 19.688,
          "text": "Creating a draft and sending a message are separate actions."
        },
        {
          "startSec": 20.55,
          "endSec": 24.938,
          "text": "The tool’s actual implementation determines what happens, not its friendly name."
        }
      ],
      "startFrame": 8079,
      "endFrame": 8867
    },
    {
      "id": "c03_06_answer",
      "chapter": "CHAPTER 03",
      "chapterTitle": "CHAPTER 03 • Follow one request",
      "header": "6. RESULTS BACK INTO THE ANSWER",
      "src": "video42/audio/c03_06_answer.wav",
      "rawSrc": "video42/audio/raw/c03_06_answer.mp3",
      "text": "The app passes the returned results to the model, which summarizes them for you: “I found the Acme invoice for twenty-four hundred dollars, identified a Friday opening, and prepared your reminder draft.” This is the complete loop: discover, choose, call, return, then decide what comes next. MCP carries the exchange. It does not guarantee that a source is accurate or that the model interprets it correctly.",
      "spokenText": "The app passes the returned results to the model, which summarizes them for you: “I found the Acme invoice for twenty-four hundred dollars, identified a Friday opening, and prepared your reminder draft.” This is the complete loop: discover, choose, call, return, then decide what comes next. M C P carries the exchange. It does not guarantee that a source is accurate or that the model interprets it correctly.",
      "audioDurationSec": 27.312,
      "leadInSec": 0.0,
      "tailHoldSec": 0.85,
      "durationFrames": 845,
      "audioHash": "6d64caaa0801800a",
      "cues": [
        {
          "id": "returned_results",
          "phrase": "returned results",
          "atSec": 1.075,
          "verified": true
        },
        {
          "id": "summarizes",
          "phrase": "summarizes",
          "atSec": 2.987,
          "verified": true
        },
        {
          "id": "complete_loop",
          "phrase": "complete loop",
          "atSec": 12.5,
          "verified": true
        },
        {
          "id": "does_not_guarantee",
          "phrase": "does not guarantee",
          "atSec": 22.113,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.287,
          "text": "The app passes the returned results to the model, which summarizes them for you:"
        },
        {
          "startSec": 4.612,
          "endSec": 8.75,
          "text": "“I found the Acme invoice for twenty-four hundred dollars, identified a Friday"
        },
        {
          "startSec": 8.762,
          "endSec": 11.1,
          "text": "opening, and prepared your reminder draft.”"
        },
        {
          "startSec": 11.963,
          "endSec": 13.275,
          "text": "This is the complete loop:"
        },
        {
          "startSec": 13.537,
          "endSec": 18.062,
          "text": "discover, choose, call, return, then decide what comes next."
        },
        {
          "startSec": 18.925,
          "endSec": 24.413,
          "text": "MCP carries the exchange. It does not guarantee that a source is accurate"
        },
        {
          "startSec": 24.425,
          "endSec": 26.438,
          "text": "or that the model interprets it correctly."
        }
      ],
      "startFrame": 8867,
      "endFrame": 9712
    },
    {
      "id": "c04_01_tools",
      "chapter": "CHAPTER 04",
      "chapterTitle": "CHAPTER 04 • Tools, resources and prompts",
      "header": "TOOLS: AVAILABLE ACTIONS",
      "src": "video42/audio/c04_01_tools.wav",
      "rawSrc": "video42/audio/raw/c04_01_tools.mp3",
      "text": "We have followed tools: functions that do something, such as searching files or preparing a draft. Tools are described as model-controlled because the model can select them while handling your request. That does not mean unrestricted authority. The host’s policies and the server’s permissions still apply, and some tools only read information while others can change it.",
      "spokenText": "We have followed tools: functions that do something, such as searching files or preparing a draft. Tools are described as model-controlled because the model can select them while handling your request. That does not mean unrestricted authority. The host’s policies and the server’s permissions still apply, and some tools only read information while others can change it.",
      "audioDurationSec": 22.728,
      "leadInSec": 0.2,
      "tailHoldSec": 0.4,
      "durationFrames": 700,
      "audioHash": "7858e096b5b24355",
      "cues": [
        {
          "id": "tools",
          "phrase": "tools",
          "atSec": 0.85,
          "verified": true
        },
        {
          "id": "searching_preparing",
          "phrase": "searching files or preparing a draft",
          "atSec": 3.475,
          "verified": true
        },
        {
          "id": "model_controlled",
          "phrase": "model-controlled",
          "atSec": 7.575,
          "verified": true
        },
        {
          "id": "permissions_apply",
          "phrase": "permissions still apply",
          "atSec": 17.062,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.338,
          "text": "We have followed tools: functions that do something, such as searching files"
        },
        {
          "startSec": 4.35,
          "endSec": 9.162,
          "text": "or preparing a draft. Tools are described as model-controlled because the model"
        },
        {
          "startSec": 9.175,
          "endSec": 11.263,
          "text": "can select them while handling your request."
        },
        {
          "startSec": 12.125,
          "endSec": 14.363,
          "text": "That does not mean unrestricted authority."
        },
        {
          "startSec": 15.225,
          "endSec": 19.462,
          "text": "The host’s policies and the server’s permissions still apply, and some tools"
        },
        {
          "startSec": 19.475,
          "endSec": 21.863,
          "text": "only read information while others can change it."
        }
      ],
      "startFrame": 9712,
      "endFrame": 10412
    },
    {
      "id": "c04_02_resources",
      "chapter": "CHAPTER 04",
      "chapterTitle": "CHAPTER 04 • Tools, resources and prompts",
      "header": "RESOURCES: CONTEXT TO READ",
      "src": "video42/audio/c04_02_resources.wav",
      "rawSrc": "video42/audio/raw/c04_02_resources.mp3",
      "text": "Resources provide context: a document, a database schema, or other information exposed by a server. The host decides how to make that context available, sometimes through user selection and sometimes automatically. Unlike a tool call, the focus is the information being supplied. A resource is not automatically current, trustworthy, or safe to share just because it is read-only.",
      "spokenText": "Resources provide context: a document, a database schema, or other information exposed by a server. The host decides how to make that context available, sometimes through user selection and sometimes automatically. Unlike a tool call, the focus is the information being supplied. A resource is not automatically current, trustworthy, or safe to share just because it is read-only.",
      "audioDurationSec": 25.656,
      "leadInSec": 0.0,
      "tailHoldSec": 0.4,
      "durationFrames": 782,
      "audioHash": "221d572bd5a13354",
      "cues": [
        {
          "id": "resources",
          "phrase": "Resources",
          "atSec": 0.1,
          "verified": true
        },
        {
          "id": "a_document",
          "phrase": "a document",
          "atSec": 2.188,
          "verified": true
        },
        {
          "id": "host_decides",
          "phrase": "host decides",
          "atSec": 7.675,
          "verified": true
        },
        {
          "id": "not_automatically",
          "phrase": "not automatically",
          "atSec": 20.0,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 5.312,
          "text": "Resources provide context: a document, a database schema, or other information"
        },
        {
          "startSec": 5.325,
          "endSec": 10.213,
          "text": "exposed by a server. The host decides how to make that context available,"
        },
        {
          "startSec": 10.5,
          "endSec": 13.625,
          "text": "sometimes through user selection and sometimes automatically."
        },
        {
          "startSec": 14.488,
          "endSec": 18.325,
          "text": "Unlike a tool call, the focus is the information being supplied."
        },
        {
          "startSec": 19.188,
          "endSec": 23.55,
          "text": "A resource is not automatically current, trustworthy, or safe to share just"
        },
        {
          "startSec": 23.562,
          "endSec": 24.887,
          "text": "because it is read-only."
        }
      ],
      "startFrame": 10412,
      "endFrame": 11194
    },
    {
      "id": "c04_03_prompts",
      "chapter": "CHAPTER 04",
      "chapterTitle": "CHAPTER 04 • Tools, resources and prompts",
      "header": "PROMPTS: REUSABLE INSTRUCTIONS",
      "src": "video42/audio/c04_03_prompts.wav",
      "rawSrc": "video42/audio/raw/c04_03_prompts.mp3",
      "text": "Prompts are reusable instruction templates offered by a server. You might choose “Review an invoice” rather than writing the same instructions every time. That is why prompts are described as user-controlled. Selecting one supplies guidance to the AI application. It does not magically execute a guaranteed workflow. Tools, resources, and prompts are supported capabilities; not every server or app exposes all three.",
      "spokenText": "Prompts are reusable instruction templates offered by a server. You might choose “Review an invoice” rather than writing the same instructions every time. That is why prompts are described as user-controlled. Selecting one supplies guidance to the AI application. It does not magically execute a guaranteed workflow. Tools, resources, and prompts are supported capabilities; not every server or app exposes all three.",
      "audioDurationSec": 29.328,
      "leadInSec": 0.0,
      "tailHoldSec": 0.6,
      "durationFrames": 898,
      "audioHash": "e66a13e696421adb",
      "cues": [
        {
          "id": "prompts",
          "phrase": "Prompts",
          "atSec": 0.1,
          "verified": true
        },
        {
          "id": "review_invoice",
          "phrase": "Review an invoice",
          "atSec": 5.225,
          "verified": true
        },
        {
          "id": "supplies_guidance",
          "phrase": "supplies guidance",
          "atSec": 14.45,
          "verified": true
        },
        {
          "id": "not_every_server",
          "phrase": "not every server",
          "atSec": 25.637,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 3.288,
          "text": "Prompts are reusable instruction templates offered by a server."
        },
        {
          "startSec": 4.15,
          "endSec": 9.088,
          "text": "You might choose “Review an invoice” rather than writing the same instructions every time."
        },
        {
          "startSec": 9.95,
          "endSec": 12.725,
          "text": "That is why prompts are described as user-controlled."
        },
        {
          "startSec": 13.588,
          "endSec": 16.9,
          "text": "Selecting one supplies guidance to the AI application."
        },
        {
          "startSec": 17.762,
          "endSec": 20.738,
          "text": "It does not magically execute a guaranteed workflow."
        },
        {
          "startSec": 21.6,
          "endSec": 25.325,
          "text": "Tools, resources, and prompts are supported capabilities;"
        },
        {
          "startSec": 25.637,
          "endSec": 28.45,
          "text": "not every server or app exposes all three."
        }
      ],
      "startFrame": 11194,
      "endFrame": 12092
    },
    {
      "id": "c05_01_approval",
      "chapter": "CHAPTER 05",
      "chapterTitle": "CHAPTER 05 • Permissions and limits",
      "header": "WHO CAN DO WHAT?",
      "src": "video42/audio/c05_01_approval.wav",
      "rawSrc": "video42/audio/raw/c05_01_approval.mp3",
      "text": "So what stops an assistant from sending the wrong message? A well-designed app combines limited permissions, server-side checks, and approval policies. In our example, sending requires a separate review of the destination and exact text. That is an application rule, not a universal MCP pop-up. MCP also supports elicitation: a server can request more user input, such as which folder to use, when the client supports it.",
      "spokenText": "So what stops an assistant from sending the wrong message? A well-designed app combines limited permissions, server-side checks, and approval policies. In our example, sending requires a separate review of the destination and exact text. That is an application rule, not a universal M C P pop-up. M C P also supports elicitation: a server can request more user input, such as which folder to use, when the client supports it.",
      "audioDurationSec": 30.192,
      "leadInSec": 0.2,
      "tailHoldSec": 0.45,
      "durationFrames": 926,
      "audioHash": "eeeb182099ad67ed",
      "cues": [
        {
          "id": "limited_permissions",
          "phrase": "limited permissions",
          "atSec": 5.513,
          "verified": true
        },
        {
          "id": "sending_requires",
          "phrase": "sending requires",
          "atSec": 11.5,
          "verified": true
        },
        {
          "id": "application_rule",
          "phrase": "application rule",
          "atSec": 16.788,
          "verified": true
        },
        {
          "id": "elicitation",
          "phrase": "elicitation",
          "atSec": 22.812,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 3.025,
          "text": "So what stops an assistant from sending the wrong message?"
        },
        {
          "startSec": 3.888,
          "endSec": 9.45,
          "text": "A well-designed app combines limited permissions, server-side checks, and approval policies."
        },
        {
          "startSec": 10.312,
          "endSec": 15.387,
          "text": "In our example, sending requires a separate review of the destination and exact text."
        },
        {
          "startSec": 16.25,
          "endSec": 20.125,
          "text": "That is an application rule, not a universal MCP pop-up."
        },
        {
          "startSec": 20.988,
          "endSec": 26.65,
          "text": "MCP also supports elicitation: a server can request more user input, such as"
        },
        {
          "startSec": 26.663,
          "endSec": 29.312,
          "text": "which folder to use, when the client supports it."
        }
      ],
      "startFrame": 12092,
      "endFrame": 13018
    },
    {
      "id": "c05_02_authorization",
      "chapter": "CHAPTER 05",
      "chapterTitle": "CHAPTER 05 • Permissions and limits",
      "header": "LIMITED ACCESS, NOT A MASTER KEY",
      "src": "video42/audio/c05_02_authorization.wav",
      "rawSrc": "video42/audio/raw/c05_02_authorization.mp3",
      "text": "For protected remote servers, MCP defines an OAuth-based authorization framework. Think of an access token as a limited keycard intended for a particular server, with allowed scopes. The server must check it. Its separate permission to reach Google Drive is another boundary. The exact limits depend on the service and setup. Connecting through MCP does not automatically restrict every tool to one folder or make every integration safe.",
      "spokenText": "For protected remote servers, M C P defines an OAuth-based authorization framework. Think of an access token as a limited keycard intended for a particular server, with allowed scopes. The server must check it. Its separate permission to reach Google Drive is another boundary. The exact limits depend on the service and setup. Connecting through M C P does not automatically restrict every tool to one folder or make every integration safe.",
      "audioDurationSec": 30.144,
      "leadInSec": 0.0,
      "tailHoldSec": 0.45,
      "durationFrames": 918,
      "audioHash": "029dd8f91fef0097",
      "cues": [
        {
          "id": "protected_remote",
          "phrase": "protected remote servers",
          "atSec": 0.35,
          "verified": true
        },
        {
          "id": "limited_keycard",
          "phrase": "limited keycard",
          "atSec": 8.075,
          "verified": true
        },
        {
          "id": "must_check",
          "phrase": "must check it",
          "atSec": 13.45,
          "verified": true
        },
        {
          "id": "drive_boundary",
          "phrase": "Google Drive is another boundary",
          "atSec": 16.575,
          "verified": true
        },
        {
          "id": "exact_limits",
          "phrase": "exact limits depend",
          "atSec": 19.337,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 5.6,
          "text": "For protected remote servers, MCP defines an OAuth-based authorization framework."
        },
        {
          "startSec": 6.463,
          "endSec": 10.288,
          "text": "Think of an access token as a limited keycard intended for a particular"
        },
        {
          "startSec": 10.3,
          "endSec": 16.113,
          "text": "server, with allowed scopes. The server must check it. Its separate permission"
        },
        {
          "startSec": 16.125,
          "endSec": 21.275,
          "text": "to reach Google Drive is another boundary. The exact limits depend on the service"
        },
        {
          "startSec": 21.288,
          "endSec": 26.575,
          "text": "and setup. Connecting through MCP does not automatically restrict every tool"
        },
        {
          "startSec": 26.587,
          "endSec": 29.363,
          "text": "to one folder or make every integration safe."
        }
      ],
      "startFrame": 13018,
      "endFrame": 13936
    },
    {
      "id": "c05_03_limits",
      "chapter": "CHAPTER 05",
      "chapterTitle": "CHAPTER 05 • Permissions and limits",
      "header": "CONNECTION ≠ CORRECTNESS",
      "src": "video42/audio/c05_03_limits.wav",
      "rawSrc": "video42/audio/raw/c05_03_limits.mp3",
      "text": "There is one more boundary: correctness. A connected tool can return incomplete information, a document can contain misleading instructions, and a model can still choose the wrong action. Treat tool output as information to evaluate, not as authority to override your request. MCP makes the connection more consistent. Good tool design, permissions, and review determine how useful and dependable the complete system becomes.",
      "spokenText": "There is one more boundary: correctness. A connected tool can return incomplete information, a document can contain misleading instructions, and a model can still choose the wrong action. Treat tool output as information to evaluate, not as authority to override your request. M C P makes the connection more consistent. Good tool design, permissions, and review determine how useful and dependable the complete system becomes.",
      "audioDurationSec": 28.848,
      "leadInSec": 0.0,
      "tailHoldSec": 0.65,
      "durationFrames": 885,
      "audioHash": "1c442d09f7471933",
      "cues": [
        {
          "id": "incomplete_info",
          "phrase": "incomplete information",
          "atSec": 4.888,
          "verified": true
        },
        {
          "id": "misleading_instr",
          "phrase": "misleading instructions",
          "atSec": 7.537,
          "verified": true
        },
        {
          "id": "wrong_action",
          "phrase": "wrong action",
          "atSec": 10.55,
          "verified": true
        },
        {
          "id": "not_authority",
          "phrase": "not as authority",
          "atSec": 14.988,
          "verified": true
        },
        {
          "id": "more_consistent",
          "phrase": "more consistent",
          "atSec": 19.975,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 1.488,
          "text": "There is one more boundary:"
        },
        {
          "startSec": 1.75,
          "endSec": 6.938,
          "text": "correctness. A connected tool can return incomplete information, a document"
        },
        {
          "startSec": 6.95,
          "endSec": 11.325,
          "text": "can contain misleading instructions, and a model can still choose the wrong action."
        },
        {
          "startSec": 12.188,
          "endSec": 17.275,
          "text": "Treat tool output as information to evaluate, not as authority to override your request."
        },
        {
          "startSec": 18.137,
          "endSec": 20.925,
          "text": "MCP makes the connection more consistent."
        },
        {
          "startSec": 21.788,
          "endSec": 26.438,
          "text": "Good tool design, permissions, and review determine how useful and dependable"
        },
        {
          "startSec": 26.45,
          "endSec": 28.088,
          "text": "the complete system becomes."
        }
      ],
      "startFrame": 13936,
      "endFrame": 14821
    },
    {
      "id": "c06_01_recap",
      "chapter": "CHAPTER 06",
      "chapterTitle": "CHAPTER 06 • The takeaway and starter blueprints",
      "header": "DECIDE. CONNECT. EXECUTE.",
      "src": "video42/audio/c06_01_recap.wav",
      "rawSrc": "video42/audio/raw/c06_01_recap.mp3",
      "text": "So what does MCP actually do? MCP standardizes how AI applications discover and access tools, context, and prompt templates. The AI application still decides how to use them, under its policies and permissions. The underlying tools and services execute the work and return results. MCP is neither the brain nor a guarantee—it is the shared interface.",
      "spokenText": "So what does M C P actually do? M C P standardizes how AI applications discover and access tools, context, and prompt templates. The AI application still decides how to use them, under its policies and permissions. The underlying tools and services execute the work and return results. M C P is neither the brain nor a guarantee—it is the shared interface.",
      "audioDurationSec": 27.312,
      "leadInSec": 0.2,
      "tailHoldSec": 0.45,
      "durationFrames": 839,
      "audioHash": "3cbbac159ec69c09",
      "cues": [
        {
          "id": "mcp_standardizes",
          "phrase": "MCP standardizes",
          "atSec": 3.125,
          "verified": true
        },
        {
          "id": "ai_application",
          "phrase": "still decides",
          "atSec": 12.338,
          "verified": true
        },
        {
          "id": "tools_services",
          "phrase": "tools and services",
          "atSec": 17.625,
          "verified": true
        },
        {
          "id": "neither_brain",
          "phrase": "neither the brain",
          "atSec": 22.938,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 6.9,
          "text": "So what does MCP actually do? MCP standardizes how AI applications discover and"
        },
        {
          "startSec": 6.912,
          "endSec": 13.275,
          "text": "access tools, context, and prompt templates. The AI application still decides how"
        },
        {
          "startSec": 13.287,
          "endSec": 18.85,
          "text": "to use them, under its policies and permissions. The underlying tools and services"
        },
        {
          "startSec": 18.863,
          "endSec": 26.55,
          "text": "execute the work and return results. MCP is neither the brain nor a guarantee—it is the shared interface."
        }
      ],
      "startFrame": 14821,
      "endFrame": 15660
    },
    {
      "id": "c06_02_resources",
      "chapter": "CHAPTER 06",
      "chapterTitle": "CHAPTER 06 • The takeaway and starter blueprints",
      "header": "START SMALL. KEEP CONTROL.",
      "src": "video42/audio/c06_02_resources.wav",
      "rawSrc": "video42/audio/raw/c06_02_resources.mp3",
      "text": "If you want to try it, start with read-only access and sample files. Limit what is connected, and review changes before they happen. I have included two blueprints in the description: a starter instruction for everyday users, and a local test-server brief for builders. They are starting points, not security guarantees. Your app and server must enforce the real restrictions.",
      "spokenText": "If you want to try it, start with read-only access and sample files. Limit what is connected, and review changes before they happen. I have included two blueprints in the description: a starter instruction for everyday users, and a local test-server brief for builders. They are starting points, not security guarantees. Your app and server must enforce the real restrictions.",
      "audioDurationSec": 25.464,
      "leadInSec": 0.0,
      "tailHoldSec": 0.55,
      "durationFrames": 781,
      "audioHash": "57a7275a7e00e6ff",
      "cues": [
        {
          "id": "read_only",
          "phrase": "read-only access",
          "atSec": 1.85,
          "verified": true
        },
        {
          "id": "limit_connected",
          "phrase": "Limit what is connected",
          "atSec": 5.025,
          "verified": true
        },
        {
          "id": "review_changes",
          "phrase": "review changes",
          "atSec": 6.6,
          "verified": true
        },
        {
          "id": "two_blueprints",
          "phrase": "two blueprints",
          "atSec": 10.162,
          "verified": true
        },
        {
          "id": "not_guarantees",
          "phrase": "not security guarantees",
          "atSec": 19.025,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 4.162,
          "text": "If you want to try it, start with read-only access and sample files."
        },
        {
          "startSec": 5.025,
          "endSec": 8.45,
          "text": "Limit what is connected, and review changes before they happen."
        },
        {
          "startSec": 9.312,
          "endSec": 11.688,
          "text": "I have included two blueprints in the description:"
        },
        {
          "startSec": 12.0,
          "endSec": 16.75,
          "text": "a starter instruction for everyday users, and a local test-server brief for builders."
        },
        {
          "startSec": 17.613,
          "endSec": 20.675,
          "text": "They are starting points, not security guarantees."
        },
        {
          "startSec": 21.538,
          "endSec": 24.587,
          "text": "Your app and server must enforce the real restrictions."
        }
      ],
      "startFrame": 15660,
      "endFrame": 16441
    },
    {
      "id": "c06_03_next",
      "chapter": "CHAPTER 06",
      "chapterTitle": "CHAPTER 06 • The takeaway and starter blueprints",
      "header": "TOO MANY TOOLS?",
      "src": "video42/audio/c06_03_next.wav",
      "rawSrc": "video42/audio/raw/c06_03_next.mp3",
      "text": "But a shared interface creates another challenge: choosing between everything it connects. When several tools sound almost the same, how does an AI know which one to use? In the next video, we will trace a wrong tool choice and the designs that can help prevent it. Subscribe if you want to see that decision happen, step by step.",
      "spokenText": "But a shared interface creates another challenge: choosing between everything it connects. When several tools sound almost the same, how does an AI know which one to use? In the next video, we will trace a wrong tool choice and the designs that can help prevent it. Subscribe if you want to see that decision happen, step by step.",
      "audioDurationSec": 21.264,
      "leadInSec": 0.0,
      "tailHoldSec": 0.5,
      "durationFrames": 653,
      "audioHash": "b6ccb9285f94b778",
      "cues": [
        {
          "id": "another_challenge",
          "phrase": "another challenge",
          "atSec": 1.65,
          "verified": true
        },
        {
          "id": "sound_same",
          "phrase": "sound almost the same",
          "atSec": 6.588,
          "verified": true
        },
        {
          "id": "which_one",
          "phrase": "which one",
          "atSec": 9.262,
          "verified": true
        },
        {
          "id": "next_video",
          "phrase": "next video",
          "atSec": 11.387,
          "verified": true
        }
      ],
      "captions": [
        {
          "startSec": 0.1,
          "endSec": 2.538,
          "text": "But a shared interface creates another challenge:"
        },
        {
          "startSec": 2.8,
          "endSec": 4.725,
          "text": "choosing between everything it connects."
        },
        {
          "startSec": 5.588,
          "endSec": 9.462,
          "text": "When several tools sound almost the same, how does an AI know which"
        },
        {
          "startSec": 9.475,
          "endSec": 13.612,
          "text": "one to use? In the next video, we will trace a wrong tool"
        },
        {
          "startSec": 13.625,
          "endSec": 15.887,
          "text": "choice and the designs that can help prevent it."
        },
        {
          "startSec": 16.75,
          "endSec": 20.4,
          "text": "Subscribe if you want to see that decision happen, step by step."
        }
      ],
      "startFrame": 16441,
      "endFrame": 17094
    }
  ]
} as const;

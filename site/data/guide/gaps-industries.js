// Industry topics the employer interview cards found missing (2026-12-23): voice agents and contact centers, county human
// services, grant reports and program evaluation, federal contracting, shipment and delivery data, supplier risk and export
// controls, retail item and sales data, ecommerce platforms and product feeds, sales tax, VAT and e-invoicing, crypto and
// market data, connected TV ads, and capital project paperwork. Evidence and sources: research/52-gaps-industries-2026-12-23.md,
// working notes in research_notes/Missing industry topics/. Sections follow the study modes format of 2026-12-23: each block
// has a part (short with its ask, points, followups, trap, then deep) and a tier. Quick review reads the first four parts and
// check (three self-test questions); deep dive reads everything. Quick-review blocks carry the section's top tag and deep
// blocks are Less important, so "Only More important" leaves the quick review. Edit this file directly: nothing rebuilds it.
window.GUIDE = (window.GUIDE || []).concat([
  {
    "id": "gi-vo-loop",
    "title": "Voice agents: listen, think, speak, hand over",
    "roles": [
      "solutions",
      "data-ai",
      "analyst"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more",
      "analyst": "more"
    },
    "topics": [
      "voice",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "How a phone or app voice agent turns speech into a reply in about a second, takes turns, handles interruptions and slow tools, hands over to a person, and how you test it.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "How does a voice AI agent handle a phone call, and what is the hard part?",
        "p": "On each turn, streaming speech to text turns the caller's audio into words, a language model picks the reply or a tool call, and streaming text to speech speaks it (or one speech-to-speech model does all three). The hard part is timing: knowing when the caller is done, stopping when they talk over the agent, and replying about a second after they stop. When a person must take over, a warm transfer briefs them first.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "**Two designs.** A cascade (speech to text, a language model, text to speech) lets you pick each vendor, keep every transcript and check the text before it is spoken, while a speech-to-speech model gives more natural timing but less control.",
          "**Turn-taking.** Voice activity detection hears speech or silence, and end-of-turn detection decides the caller is done, by a fixed silence wait (Twilio says most defaults are around 500 ms) or by a model that also judges the words.",
          "**The time budget.** Twilio's guide of 2025-11-17 targets a median of 1,115 ms from the caller's last word to the first sound of the reply (upper limit 1,400 ms), with 350 ms for speech to text, 375 ms for the model's first token and 100 ms for the first audio.",
          "**Interruptions (barge-in).** When the caller talks over the agent, it stops speaking, drops the unsaid words and listens, though a short 'okay' should not count and a legal disclaimer may need interruptions turned off.",
          "**Handover and measurement.** Transfer warm, with a summary, and judge the agent on task success checked in the system of record, correct transfers and repeat calls, not on how good the transcript looks."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**Cascade or speech-to-speech model?** A cascade when control matters: a chosen voice, an audit transcript, text checked before speech, the customer's own model. Speech-to-speech when natural timing matters more than control and easy testing.",
          "**Where does the time go in one reply?** The silence wait that ends the turn, the final transcript, the model's first token, the first audio, and the network both ways. The turn wait and model usually cost most.",
          "**How do you make it faster?** Stream every stage, place the parts near each other and the phone network, use a fast model for the first sentence, and start a draft on an early end-of-turn guess.",
          "**What does the caller hear while a tool runs?** Silence, unless you plan for it: have the agent say what it is doing ('Let me pull up that order'), or play a sound. ElevenLabs offers both for tools.",
          "**Why does speech to text miss names and numbers?** Phone audio is narrowband (often 8 kHz), noisy and full of rare words. Add custom vocabulary, read key values back, and offer the keypad for long numbers."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: 'Make the agent wait longer so it never cuts the caller off.' A longer wait slows every reply and still fails when people pause to think. Right: end-of-turn detection that judges the words, not only the silence."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: 'Latency is the model's speed.' The caller feels the whole gap from their last word to the agent's first sound, turn wait and network included. Right: measure that gap on real calls, including the slow ones (p95)."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: 'Every transfer to a person is a failure.' Some calls must reach a person, such as a licensed task or an upset caller. Right: score whether it transferred when it should, to the right queue, with a summary."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: 'A low word error rate means the agent works.' One wrong digit in an account number breaks the task; ten wrong filler words do not. Right: check names, numbers and dates on their own, and measure task success."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "A **voice agent** is software that holds a spoken conversation, on a phone line or in an app, and can act: look up an order, book a time, take a payment step or pass the call to a person. **Speech to text** (STT, also called automatic speech recognition or ASR) turns audio into words; streaming versions send partial words while the caller speaks. **Text to speech** (TTS) turns the reply into audio; streaming versions start speaking from the first words. **Voice activity detection** (VAD) marks when someone is speaking. **End-of-turn detection**, also called endpointing, decides that they have finished. **Barge-in** is the caller speaking over the agent. A **speech-to-speech model** takes audio in and gives audio out, with no text step in between. A **warm transfer** briefs the person who takes over; a **cold** or blind transfer does not."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "ul": [
          "**ElevenLabs, Forward Deployed Engineer:** the job deploys its own voice and chat agents (ElevenAgents), and a customer case is reported (candidate reports only), so turn-taking, latency and transfers shape any design you draw.",
          "**NICE, AI Interactions Engineer CX:** the job designs, builds and tests AI agents, with dialog flows, intents, personas and prompts, and leads conversational design workshops. Expect voice and handover questions too (inferred, not in the posting).",
          "**Telnyx, Forward Deployed Engineer (GTM):** the posting says its agents run on Telnyx's own voice, messaging and AI APIs, so you build on the speech loop and the phone numbers yourself.",
          "**Kin Insurance, Revenue Operations Analyst (AI agents):** the job runs QA across AI phone agents that qualify callers and transfer them, and listens to call recordings; latency, interruptions and transfers are what you score.",
          "**Talkdesk, Associate Solutions Engineer:** candidates were asked about its Customer Experience Automation (CXA) AI agents in 2025 and in 2026, and the panel demo runs on a Talkdesk instance."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "**Audio in.** The call reaches the platform as a stream: over a phone line (a SIP trunk, or a provider such as Twilio) or over a WebSocket or WebRTC connection from an app.",
          "**Listen.** VAD marks speech and silence. Streaming speech to text sends partial transcripts while the caller talks, then a final one.",
          "**Decide the turn is over.** A silence timer (OpenAI's server VAD example waits for 500 ms of silence) or a turn model that also reads the words (Deepgram says its Flux model detects end of turn in about 260 ms). Some systems guess early: Deepgram's Flux sends EagerEndOfTurn so you can start a draft, and TurnResumed if the caller goes on, so you drop it.",
          "**Think.** The language model gets the instructions, the conversation so far and the new words. It streams a reply, or calls a tool such as an order lookup.",
          "**Fill the wait.** If a tool is slow, the agent says a short line or plays a sound instead of leaving silence.",
          "**Speak.** Text to speech starts on the first sentence, so the caller hears audio before the whole reply exists.",
          "**Keep listening.** If the caller speaks over the agent with more than 'okay' or 'mm-hm', the agent stops the audio, keeps in the history only what was actually spoken, and goes back to listening.",
          "**Hand over or end.** If the task needs a person, a transfer tool moves the call. On a SIP trunk, ElevenLabs offers a conference (the default) or SIP REFER (if the trunk allows it), both cold. Its warm transfer, where the person hears a summary first, needs a Twilio or Exotel number."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, the one-second budget",
        "tier": "less",
        "table": {
          "head": [
            "Stage (Twilio, 2025-11-17)",
            "Median target",
            "Upper limit",
            "What lowers it"
          ],
          "rows": [
            [
              "Speech to text",
              "350 ms",
              "500 ms",
              "Streaming, and a turn model instead of a fixed silence wait"
            ],
            [
              "Model, first token",
              "375 ms",
              "750 ms",
              "A smaller or faster model, a short prompt, prompt caching"
            ],
            [
              "Text to speech, first audio",
              "100 ms",
              "250 ms",
              "A low-latency voice, streamed over a WebSocket"
            ],
            [
              "Platform turn gap (the three, plus overhead)",
              "885 ms",
              "1,100 ms",
              "All parts in one region, near each other"
            ],
            [
              "Mouth to ear (adds the network and phone line)",
              "1,115 ms",
              "1,400 ms",
              "Servers close to the caller's carrier"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Reading the three stages as the whole budget. They add up to 350 + 375 + 100 = 825 ms; the platform target of 885 ms leaves about 60 ms for everything else inside it, and the network and phone line get about 230 ms. The gap starts when the caller stops speaking, so a fixed 500 ms silence wait uses almost half of the 1,115 ms before anything else happens.",
          "Testing only clean audio. Test on recorded calls and simulated callers, with phone audio, background noise, accents, people who pause in the middle of a sentence, and people who interrupt.",
          "Reporting only the median. Report p95 per stage and per tool, because the slow replies are the ones callers notice. Twilio calls its own targets 'starting benchmarks, not best-in-class'.",
          "Letting the agent read long lists, links or long numbers aloud. Speak short sentences, offer two or three choices, and read numbers in small groups.",
          "Keeping the unsaid part of an interrupted reply in the history, so the model thinks the caller heard it.",
          "A transfer that drops the context. Pass the reason, the details collected and a short summary, so the person does not start over.",
          "Trusting an AI grader of calls that nobody has checked. The subject \"Does the AI work? Test sets and graders\" covers how to build the test set and check the grader."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**What if the caller goes quiet?** A turn timeout prompts again ('Are you still there?'); ElevenLabs allows 1 to 30 seconds. After a set number of silent turns, end the call politely or transfer it."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a second example, the slow tool",
        "tier": "less",
        "p": "A made-up case. 1,000 test calls show a median mouth-to-ear gap of 1,050 ms, which meets Twilio's target, but a p95 of 2,300 ms. Split by stage, most slow replies include a calendar lookup of about 1.2 seconds. The fix: say 'Let me check the calendar' at once, run the lookup in parallel, cache the day's open times, and play a sound while a rare slow lookup runs. (ElevenLabs' soft timeout is for a slow model: one filler per turn after 0.5 to 8 seconds, 3 suggested.) ElevenLabs, for example, says its fastest voice models have a median latency of about 100 ms, not counting network and app time, so changing the voice would not have helped."
      },
      {
        "part": "deep",
        "h": "Deep dive: designing the conversation for voice",
        "tier": "less",
        "table": {
          "head": [
            "Piece",
            "What it is",
            "Voice rule of thumb"
          ],
          "rows": [
            [
              "Intent",
              "What the caller wants, such as 'reschedule'",
              "Keep a fallback intent for input that matches nothing, and send repeated misses to a person"
            ],
            [
              "Slot",
              "A value the task needs: a date, a policy number",
              "Ask for one value at a time; accept answers with extra words in them"
            ],
            [
              "Reprompt",
              "Asking again after silence or a miss",
              "Reword it and give an example; after a set number of misses, offer the keypad or a person"
            ],
            [
              "Confirmation",
              "Reading a value back before acting",
              "Confirm money, dates and anything hard to undo; confirm low-risk values in passing"
            ],
            [
              "Persona",
              "The agent's name, tone and limits",
              "One consistent voice; say it is an AI where the law requires it"
            ],
            [
              "Handover",
              "Moving the caller to a person",
              "Pass the intent, the slots and a summary, and tell the caller what happens next"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: voice is not chat",
        "tier": "less",
        "p": "A caller has no screen: no buttons, lists or links, and no way to scroll back. So keep each reply to one or two short sentences, offer at most three choices, and read key values back. Digits are often easier on the keypad (DTMF, the tones a phone sends) than by voice. Silence, crosstalk and interruptions do not happen in chat. Amazon Lex shows the classic design: an intent lists the slots it needs, the bot prompts for each required slot until it has a value, and every bot has a fallback intent for input it cannot match. Lex now adds an LLM option (assisted NLU) to understand more ways of saying the same thing. The duty to tell people that they are talking to an AI (EU AI Act, since 2026-08-02) is in the subject \"B2B SaaS: seats, usage and outcome prices\"."
      },
      {
        "part": "deep",
        "h": "Deep dive: testing and measuring a voice agent",
        "tier": "less",
        "table": {
          "head": [
            "Measure",
            "How it is counted",
            "Watch out"
          ],
          "rows": [
            [
              "Word error rate (WER)",
              "(substitutions + deletions + insertions) / words in the correct transcript",
              "Microsoft: about 5 to 10% is good, 20% acceptable, 30% or more poor; phone audio scores worse"
            ],
            [
              "Mouth-to-ear latency",
              "Caller's last word to the agent's first sound, at p50 and p95",
              "Measure on real phone calls, per stage and per tool"
            ],
            [
              "Task success",
              "Calls where the task was done, checked in the system of record",
              "A polite call that booked nothing is a failure"
            ],
            [
              "Transfer rate",
              "Calls handed to a person / calls the AI handled",
              "Amazon Connect calls it AI handoff rate; split it by intent and check each transfer was needed"
            ],
            [
              "False interruptions",
              "Times the agent stopped for a cough, noise or 'mm-hm'",
              "Tune the ignore words and the VAD settings, then test again"
            ],
            [
              "Repeat calls",
              "The same caller and issue again within a set window",
              "A caller who calls back was not helped, whatever the transcript says"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "By Twilio's latency guide, what median gap should a voice agent aim for, and where is it measured from?",
        "a": "About 1,115 ms, with an upper limit of 1,400 ms, measured from the moment the caller stops speaking to the first sound of the reply."
      },
      {
        "q": "How is voice activity detection different from end-of-turn detection?",
        "a": "Voice activity detection only marks speech or silence. End-of-turn detection decides the caller has finished, from a silence timer or a model that also reads the words."
      },
      {
        "q": "What does a warm transfer give the person taking over that a cold transfer does not?",
        "a": "A briefing before the caller joins: the agent's summary, the reason for the call and the details collected, so the caller does not start over."
      }
    ],
    "sources": [
      {
        "title": "Twilio: A Guide to Core Latency in AI Voice Agents (Cascaded Edition)",
        "url": "https://www.twilio.com/en-us/blog/developers/best-practices/guide-core-latency-ai-voice-agents",
        "why": "Median and upper latency targets per stage, the mouth-to-ear definition, and fixed endpointing defaults around 500 ms (vendor guide dated 2025-11-17; read 2026-12-23)."
      },
      {
        "title": "ElevenLabs docs: Conversation flow",
        "url": "https://elevenlabs.io/docs/eleven-agents/customization/conversation-flow",
        "why": "Turn timeout of 1 to 30 seconds, interruptions and when to turn them off, up to 300 ignore terms, soft timeout fillers of 0.5 to 8 seconds once per turn, turn eagerness (undated; read 2026-12-23)."
      },
      {
        "title": "ElevenLabs docs: Transfer to number",
        "url": "https://elevenlabs.io/docs/eleven-agents/customization/tools/system-tools/transfer-to-number",
        "why": "Conference, SIP REFER, cold and warm transfers, for phone calls only (undated; read 2026-12-23)."
      },
      {
        "title": "ElevenLabs docs: Latency optimization",
        "url": "https://elevenlabs.io/docs/eleven-api/guides/how-to/best-practices/latency-optimization",
        "why": "Median model latency of about 100 ms for its fastest voice models, not counting network and app time, and streaming advice (undated; read 2026-12-23)."
      },
      {
        "title": "Deepgram docs: Flux quickstart",
        "url": "https://developers.deepgram.com/docs/flux/quickstart",
        "why": "End-of-turn detection in about 260 ms, and the EndOfTurn, EagerEndOfTurn and TurnResumed events (read 2026-12-23)."
      },
      {
        "title": "OpenAI docs: Voice activity detection (VAD)",
        "url": "https://developers.openai.com/api/docs/guides/realtime-vad",
        "why": "Server VAD with a 500 ms silence example and a 0.5 threshold, semantic VAD, and interruption settings that apply to speech-to-speech sessions (read 2026-12-23)."
      },
      {
        "title": "Microsoft Learn: Test accuracy of a custom speech model",
        "url": "https://learn.microsoft.com/en-us/azure/ai-services/speech-service/how-to-custom-speech-evaluate-data",
        "why": "Word error rate formula, what 5 to 10%, 20% and 30% mean, and why call center audio (often 8 kHz) scores worse (updated 2026-12-16; read 2026-12-23)."
      },
      {
        "title": "Amazon Lex V2: core concepts",
        "url": "https://docs.aws.amazon.com/lexv2/latest/dg/how-it-works.html",
        "why": "Intents, slots, slot types, prompts for required slots, the fallback intent and assisted NLU (read 2026-12-23)."
      },
      {
        "title": "Telnyx release note: Warm transfers for Voice AI agents",
        "url": "https://telnyx.com/release-notes/warm-transfers-voice-ai",
        "why": "Telnyx assistants pass the conversation, intents and collected data on a warm transfer (2025-09-29; read 2026-12-23)."
      },
      {
        "title": "Amazon Connect: Metric definitions in Connect Customer",
        "url": "https://docs.aws.amazon.com/connect/latest/adminguide/metrics-definitions.html",
        "why": "AI handoff rate as AI handoffs over AI-involved contacts (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-vo-center",
    "title": "Contact centers: routing, queues and the numbers",
    "roles": [
      "solutions",
      "data-ai",
      "analyst",
      "support",
      "pm"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more",
      "analyst": "more",
      "support": "less",
      "pm": "less"
    },
    "topics": [
      "voice",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "What CCaaS, ACD and IVR mean, how a contact reaches the right person or AI agent, how service level, handle time, first contact resolution and containment are counted, and how the big vendors compete.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "How does a contact center route a call, and which numbers would you use to run it?",
        "p": "An IVR (the automated answering system), now often an AI agent, finds out what the caller wants, and the ACD (automatic call distributor) queues the contact for the best free agent with the right skills. CCaaS means a vendor runs all of it in the cloud, as NICE, Genesys, Five9, Talkdesk and Amazon Connect do. Managers steer by service level, abandonment, handle time, first contact resolution and, for AI agents, containment.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "**IVR versus ACD.** NICE's glossary draws the line: the IVR talks with callers (menus, speech, self-service), and the ACD 'is primarily responsible for routing and queue distribution'.",
          "**Skills-based routing.** Each agent has skills and levels, each contact needs certain skills, and the ACD sends the contact to a free agent who has them.",
          "**Queue numbers.** In Amazon Connect, service level X is the share of queued contacts that left the queue within X seconds (answered, abandoned or switched to a callback), and abandonment rate is contacts abandoned over contacts queued.",
          "**Handle time against resolution.** Average handle time (talk, hold and after-contact work) falls when agents rush, but first contact resolution (issues solved on the first contact) then drops, so read the two together.",
          "**Containment for AI agents.** NICE's own guidance counts a contact as contained only if the AI finished it without a person, the task was verified as done and the customer did not come back within a set window."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**What does CCaaS change for the buyer?** No phone switches or servers to run, agents anywhere, and AI as a feature, billed by use: Amazon Connect Customer charges $0.038 a voice minute, no seat fee (December 2026).",
          "**How do you cut handle time without hurting customers?** Cut hold and after-contact work first: pass the reason to the agent's screen, draft notes automatically, route to the right skill, and watch first contact resolution and repeat contacts.",
          "**What is quality management?** Scoring recorded or transcribed contacts against a form (greeting, verification, accuracy, compliance, resolution) and coaching from the results; AI can now score every contact, not a sample.",
          "**How do you score an AI agent's calls?** The same form as for people, plus AI checks: the right intent, required wording said, no invented facts, a transfer when needed to the right queue, and no repeat call.",
          "**How do the vendors compete now?** All sell channels, routing, workforce and quality tools, and AI agents. The new fight: AI agents that run on a rival's contact center, which NICE, Genesys and Talkdesk offer."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: 'Containment went up, so the AI agent got better.' A naive count also includes callers who gave up or called back later. Right: count it only when the task was verified as done and no repeat contact followed."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: 'Lower handle time is always better.' It also falls when agents rush or transfer early, and then repeat calls rise. Right: read it next to first contact resolution, transfer rate and CSAT, for the same intent and queue."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: 'Service level counts only answered calls.' In Amazon Connect, a contact that abandons or asks for a callback within X seconds also counts. Right: ask how each platform counts short abandons and callbacks before comparing two centers."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: 'Put an AI agent in front and routing is solved.' The AI finds the reason, but the ACD still needs queues, skills and enough staff. If no billing agent is free, better understanding only moves the wait."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "A **contact center** is the team and the system that answer customers by phone, chat, email and messaging. **CCaaS** (contact center as a service) is that system run by a vendor in the cloud, instead of equipment the company owns on its premises. Its main parts: the **IVR** (interactive voice response), the automated front door that greets, checks identity and collects the reason by keypad or speech, more and more often as an AI agent; the **ACD** (automatic call distributor), which queues contacts and sends each one to an agent; **queues**, ordered lists of waiting contacts, often one per skill or language; **routing**, the rules that pick the agent; **after-contact work** (ACW), the notes and outcome codes an agent enters after the customer leaves; **workforce management** (WFM), forecasting and scheduling; **quality management** (QM), scoring recorded contacts and coaching; and **analytics**, the reports and dashboards. Talkdesk sells WFM, recording, QM and coaching together as **workforce engagement management** (WEM)."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "ul": [
          "**Talkdesk, Associate Solutions Engineer:** the main test is a panel demo built on a Talkdesk instance for a made-up client, so IVR flows, queues, routing, WEM, average handle time and first contact resolution are the words of every demo. The posting names Amazon Connect, Genesys, NICE and Five9, and candidate reports (not confirmed) say the panel raised competitors.",
          "**NICE, AI Interactions Engineer CX:** the posting lists CCaaS, ACD and IVR integrations as an advantage, and NICE's Cognigy AI agents run in CXone or with a rival's contact center.",
          "**Kin Insurance, Revenue Operations Analyst (AI agents):** QA across AI phone agents, dashboards and A/B tests, built on contact center numbers such as transfers and handle time; the posting also names contact center systems among its bonus skills.",
          "**ElevenLabs and Telnyx, Forward Deployed Engineers:** their customers run contact centers, so a design has to fit the customer's queues, transfers and reports.",
          "**Also:** RainFocus (Client Care Analyst) measures its desk on handle times, and the Alarm.com Program Manager role advises on department KPIs; for its IT service desk, first contact resolution is a common one."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "**A customer calls** a number the platform owns, or one carried over from the old provider (ported in).",
          "**The IVR or AI agent answers:** it greets, checks identity, asks the reason, and solves what it can, such as an order status or a payment date.",
          "**If a person is needed, the ACD queues the contact** with what was learned: the reason, the skill needed, the language and any priority.",
          "**Routing picks the agent:** the longest idle agent with the skill, the best skill match, a preferred agent, or an AI-assisted match. Genesys lists all four methods, and it widens the pool ring by ring with bullseye routing when nobody in the first ring is free. Genesys Cloud's Best Available Skills, for example, takes the 100 agents who have been idle longest and picks the one with the highest average rating in the needed skills.",
          "**The agent handles it** with the customer's history on screen (a screen pop from the CRM), may put the caller on hold, and then does after-contact work: notes and a disposition code, the reason and outcome of the contact.",
          "**The platform keeps the recording and the transcript.** Quality management scores a sample, or every contact with AI, and supervisors coach from the results.",
          "**Analytics count the numbers per interval,** and workforce management compares real volume with the forecast and changes the schedule."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, one day in one queue",
        "tier": "less",
        "table": {
          "head": [
            "Measure",
            "How it is counted",
            "Made-up day",
            "Result"
          ],
          "rows": [
            [
              "AI containment, naive",
              "Ended without a person / calls the AI took",
              "6,200 / 10,000",
              "62%"
            ],
            [
              "AI containment, honest",
              "Done, verified, no repeat in 7 days / calls the AI took",
              "4,900 / 10,000",
              "49%"
            ],
            [
              "AI handoff rate",
              "Handed to a person / calls the AI took",
              "3,800 / 10,000",
              "38%"
            ],
            [
              "Abandonment rate",
              "Abandoned in queue / queued",
              "240 / 3,800",
              "6.3%"
            ],
            [
              "Service level, 30 seconds",
              "Left the queue within 30 s (2,900 answered, 90 abandoned) / queued",
              "2,990 / 3,800",
              "78.7%"
            ],
            [
              "Average handle time",
              "Talk + hold + after-contact work",
              "330 s + 45 s + 75 s",
              "450 s (7:30)"
            ],
            [
              "First contact resolution",
              "Solved on first contact / eligible first contacts",
              "(3,560 - 470) / 3,560",
              "86.8%"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Reporting naive containment. In the example, 400 callers gave up in the middle and 900 called back within seven days, so 62% is really 49%. Study the abandons on their own.",
          "Counting only answered calls in service level without saying so. In the example that gives 2,900 / 3,800 = 76.3%, not the 78.7% of Amazon Connect's definition, so two vendors' numbers are not comparable until you know how each counts abandons.",
          "Reporting one blended number. Split containment and handle time by intent, language and hour, as NICE's own page advises for containment.",
          "Scoring a handful of calls per agent each month and calling it quality. Score every contact automatically, and have people review a sample to check the scores.",
          "Treating the IVR as a menu to shorten. Its job is to find the reason and pass it on, so the agent does not ask again.",
          "Planning staff per day. Volume peaks inside the day, so forecasts and schedules work per interval."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**What is workforce management?** Forecasting contacts per interval, staffing and scheduling to match, and checking that agents follow the schedule (adherence). Occupancy, the share of time spent on contacts, shows whether people are overloaded."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: the vendors, from their own pages (December 2026)",
        "tier": "less",
        "table": {
          "head": [
            "Vendor",
            "What it sells, in its own words",
            "A fact to quote"
          ],
          "rows": [
            [
              "NICE",
              "CXone, which connects AI agents, routing and workforce management; Cognigy AI agents, in CXone or on Amazon Connect, Avaya and Genesys",
              "Gartner CCaaS Magic Quadrant Leader for the 11th year in a row"
            ],
            [
              "Genesys",
              "Genesys Cloud CX, an 'agentic AI CX platform'; standalone AI agents for any contact center",
              "A Leader in the 2026 Gartner CCaaS Magic Quadrant"
            ],
            [
              "Five9",
              "Engage, Orchestrate and Optimize, with Genius AI; Level AI is now part of Five9",
              "A Leader for the 9th time in 2026; runs 4,000+ contact centers"
            ],
            [
              "Talkdesk",
              "'CCaaS for people. CXA for AI.' AI Gateway brings its AI to any contact center, model or third-party agent",
              "A Leader in 2026; says it passed $100M of AI annual recurring revenue for CXA"
            ],
            [
              "Amazon Connect Customer",
              "The new name of Amazon Connect since 2026-04-28; billed per use, with AI self-service included",
              "Voice $0.038 a minute, no seat fee; 23 million+ customer interactions a day"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: Talkdesk and NICE products in a few lines",
        "tier": "less",
        "ul": [
          "**Talkdesk Autopilot:** virtual agents for self-service. **Navigator:** AI routing that replaces 'press 1 for sales' with one open question. **Copilot:** an assistant that listens during calls and guides the agent, sold on lower handle time.",
          "**Talkdesk Voyager:** long-running customer journeys for conversion and retention. **Data Cloud:** joins knowledge and channel data for the AI agents. **Insights:** AI analytics. Its menu also lists Agentic Outbound, Identity, Studio, Automation Flows and the CXA Operations Center.",
          "**Talkdesk WEM:** workforce management (including Verint Workforce Management for Talkdesk), interaction recording, quality management, coaching and knowledge management.",
          "**NICE CXone:** one platform that connects AI agents, routing and workforce management on shared customer data, so a contact that starts with an AI agent reaches a person with its history.",
          "**NICE Cognigy:** the AI agent platform NICE bought in 2025. Its voice product puts AI agents on phone lines through SIP trunks and speech providers, with transfers to contact centers, and its agents also run on Amazon Connect, Avaya and Genesys."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: QA of AI phone agents at scale",
        "tier": "less",
        "ul": [
          "**Score every call automatically** with a written rubric: qualified correctly, transferred to the right team, required phrases said (such as disclosures), facts correct, sentiment, handle time.",
          "**Listen to a planned sample,** not a random handful: every call with a failed transfer, a long silence, a caller asking twice for a person or negative sentiment, plus a random set per intent to check the automatic scores.",
          "**Calibrate.** Two reviewers score the same calls; where they disagree, fix the rubric before you trust the numbers. The subject \"Does the AI work? Test sets and graders\" covers checking graders.",
          "**Compare versions fairly.** When you test a new prompt, split callers at random, fix the measure in advance (qualified-transfer rate, repeat calls), and run long enough to cover every weekday. The subject \"A/B tests: design, pitfalls and the readout\" covers the test design.",
          "**When transfers drop, check in order:** did the prompt or the qualifying rules change, did the target queue's hours or staffing change, did the transfer itself fail (busy, no answer, SIP errors), or did the mix of callers change? Split by day, intent and agent version."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: using the numbers in a demo",
        "tier": "less",
        "tip": "Open with the client's numbers, not the product: the billing queue answers 76% of calls within 30 seconds, and 13% of callers call back within a week. Then show the one flow that moves those numbers, and the report that will prove it. The subject \"The mock demo\" covers the demo itself, and \"Objections, competitors and salespeople\" covers the question of why not a rival."
      }
    ],
    "check": [
      {
        "q": "What is the difference between an IVR and an ACD?",
        "a": "The IVR talks with the caller (menus, speech, self-service) to find the reason; the ACD routes the contact and runs the queues that lead to agents."
      },
      {
        "q": "Which parts of a contact make up average handle time?",
        "a": "Talk time, hold time and after-contact work, such as writing notes and choosing a disposition code."
      },
      {
        "q": "By NICE's guidance, when does a contact count as honestly contained?",
        "a": "When the AI finished it without a person, the task was verified as done, and the customer did not contact again within the set window."
      }
    ],
    "sources": [
      {
        "title": "Amazon Connect: Metric definitions in Connect Customer",
        "url": "https://docs.aws.amazon.com/connect/latest/adminguide/metrics-definitions.html",
        "why": "Average handle time, service level X, abandonment rate, average queue answer time, occupancy and AI handoff rate (read 2026-12-23)."
      },
      {
        "title": "NICE glossary: Automatic Call Distributor (ACD)",
        "url": "https://www.nice.com/glossary/what-is-contact-center-acd-automatic-call-distributor",
        "why": "The ACD against the IVR, routing methods and ACD metrics (last updated 2026-09-28; read 2026-12-23)."
      },
      {
        "title": "NICE glossary: First Contact Resolution (FCR)",
        "url": "https://www.nice.com/glossary/what-is-contact-center-first-contact-resolution-fcr",
        "why": "FCR formula, ways to decide an issue was resolved, and no universal benchmark (last updated 2026-09-22; read 2026-12-23)."
      },
      {
        "title": "NICE: Virtual Agent Containment Rate, Used Honestly",
        "url": "https://www.nice.com/ai-virtual-agent-platform/virtual-agent-containment-rate",
        "why": "Honest containment (contained, verified, no repeat contact), deflection, and splitting by intent, language and hour (undated; read 2026-12-23)."
      },
      {
        "title": "Genesys Cloud: Routing and evaluation methods",
        "url": "https://help.genesys.cloud/articles/acd-evaluation-routing-methods/",
        "why": "Standard, predictive, preferred agent, bullseye and conditional group routing, and Best Available Skills (read 2026-12-23)."
      },
      {
        "title": "Amazon Connect Customer product page",
        "url": "https://aws.amazon.com/products/connect/customer/",
        "why": "Prices per channel with AI included and no seat fee, and 23 million+ customer interactions a day (read 2026-12-23)."
      },
      {
        "title": "About Amazon: news on the Amazon Connect family of AI solutions",
        "url": "https://www.aboutamazon.com/news/aws/amazon-connect-ai-business-set",
        "why": "Amazon Connect renamed Amazon Connect Customer, announced 2026-04-28 (read 2026-12-23)."
      },
      {
        "title": "Talkdesk: Customer Experience Automation",
        "url": "https://www.talkdesk.com/customer-experience-automation/",
        "why": "Autopilot, Copilot, Voyager, Data Cloud and AI Gateway in Talkdesk's words; the home page adds the product menu, its 2026 Gartner claim and the AI revenue banner (read 2026-12-23)."
      },
      {
        "title": "Talkdesk: Quality Management",
        "url": "https://www.talkdesk.com/cloud-contact-center/wem/quality-management/",
        "why": "AI that evaluates every interaction, recording and speech analytics (read 2026-12-23)."
      },
      {
        "title": "Talkdesk: Workforce Engagement Management",
        "url": "https://www.talkdesk.com/cloud-contact-center/wem/",
        "why": "What WEM bundles: workforce management, recording, quality management, coaching, knowledge (read 2026-12-23)."
      },
      {
        "title": "Talkdesk: Navigator",
        "url": "https://www.talkdesk.com/cloud-contact-center/omnichannel-engagement/navigator/",
        "why": "AI routing in place of keypad menus, sold on fewer misroutes and lower handle time (read 2026-12-23)."
      },
      {
        "title": "NICE home page",
        "url": "https://www.nice.com/",
        "why": "CXone, Cognigy AI agents that also work with Amazon Connect, Avaya and Genesys, and the 11th year as a Gartner CCaaS Leader (read 2026-12-23)."
      },
      {
        "title": "Cognigy docs: Cognigy Voice",
        "url": "https://docs.cognigy.com/voice-gateway/",
        "why": "Voice AI agents on phone lines through SIP trunks and speech providers, with transfers to contact centers (read 2026-12-23)."
      },
      {
        "title": "Genesys home page",
        "url": "https://www.genesys.com/",
        "why": "Genesys Cloud CX, standalone AI agents for any contact center, Leader in the 2026 Gartner CCaaS report (read 2026-12-23)."
      },
      {
        "title": "Five9 home page",
        "url": "https://www.five9.com/",
        "why": "Product suite, Level AI now part of Five9, Leader for the 9th time, 4,000+ contact centers (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-vo-phone",
    "title": "Phone lines for software: SIP, recording, caller ID and texts",
    "roles": [
      "solutions",
      "analyst",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "more",
      "data-ai": "less"
    },
    "topics": [
      "voice",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "What SIP, SIP trunks and session border controllers do, how calls are recorded for compliance (SIPREC, trader turrets, Teams), and the US rules for signed caller ID and business texts, as of December 2026.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "How do calls get from the phone network into software like a contact center or a voice agent, and how are they recorded?",
        "p": "Software joins the phone network through SIP, which sets up, changes and ends calls, while RTP carries the audio. A SIP trunk links a contact center or voice agent to the public network, and a session border controller (SBC) guards that border. For compliance recording, the SBC can copy each call to a recorder with SIPREC, and Teams invites certified recorder bots, by default ending the call if the recorder fails.",
        "tier": "more"
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "**SIP is signaling only.** INVITE (with an SDP offer of codecs and an audio address), 200 OK and ACK set up the call and BYE ends it, while the audio flows separately as RTP, so a call can connect with no sound.",
          "**SIP trunks and numbers.** Origination brings calls from the public network to your system and termination sends your calls out (Twilio's terms), and moving numbers to a new provider (porting) takes 5 to 15 days for a standard US porting request at Twilio.",
          "**Session border controllers.** RFC 5853 describes SBCs as back-to-back user agents at the border between two networks: they hide the inside network, manage the media, fix mismatches between vendors, deal with NAT and control access.",
          "**SIPREC recording.** In SIPREC (RFC 7866), a recording client, often the SBC, opens its own session to the recording server and sends metadata plus a copy of each party's audio.",
          "**Teams compliance recording.** Teams invites a certified recorder (NICE's among them) to each call and, with Microsoft's defaults, cancels the call if the recorder cannot join and ends it if the recorder leaves."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**The call connects, but one side hears nothing. Where do you look?** At the media: a private IP address in the SDP, NAT, or a firewall blocking RTP. A packet capture confirms it; an SBC handling NAT usually fixes it.",
          "**Warm transfer over SIP: REFER or a conference?** REFER asks the other side to place the new call, and your platform drops out; a conference keeps it in the call to play a summary and keep recording.",
          "**Why record at the SBC with SIPREC instead of on each phone?** One copy point covers every phone and trunk behind it, and the metadata says who was on which call. RFC 7245 names call centers and financial trading as key uses.",
          "**What is a trader turret, and how is it recorded?** A trading desk console with many lines and speaker channels. The recorder gets call events from the turret system (computer telephony integration, CTI) and the audio over SIP and RTP.",
          "**The Teams recorder restarts during trading hours. What happens?** With Microsoft's defaults, new calls are cancelled and live calls end. Invite two recorder instances in parallel or pair a second recorder application, and alert on failures."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: 'SIP carries the voice.' SIP only sets up, changes and ends calls; SDP describes the media and RTP carries it. Right: with no audio, debug the media path (SDP addresses, NAT, firewalls), not the SIP messages."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: 'If the recorder fails, let calls go through unrecorded.' That leaves a gap in the required record, and Teams by default blocks such calls. Right: keep recording required and add redundancy (two recorders in parallel or a paired application)."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "less",
        "trap": "Wrong: 'A-level attestation means the call is safe.' It only says the signing provider knows the customer and verified their right to the number. The FCC found Lingo Telecom had A-attested 3,978 spoofed robocalls with a deepfake AI voice."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "less",
        "trap": "Wrong: 'Our brand is registered, so 10DLC is done.' Each campaign (the use case, sample messages, opt-in and opt-out) is registered too, and every sending number must be linked to an approved one. Right: check that link first."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "**SIP** (Session Initiation Protocol, RFC 3261) is the text protocol that phones, phone systems, contact centers and voice agents use to start, change and end calls. **SDP** (Session Description Protocol) is the part of a SIP message that lists the codecs and the address and port for the audio. **RTP** (Real-time Transport Protocol) carries the audio itself. A **SIP trunk** is a provider's connection between your SIP equipment and the public phone network (the PSTN). A **session border controller** (SBC) sits at the edge of a network and handles all the SIP and media that cross it. **SIPREC** (RFC 7866) is the standard way for a recording client to send a copy of a call to a recording server. A **trader turret** is a trading desk phone system with many lines on one console, including private lines to other firms and speaker channels. **STIR/SHAKEN** is the US framework in which the originating provider signs the caller ID with an attestation level. **10DLC** (10-digit long code) is the registration US carriers require for business texts from ordinary local numbers."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "ul": [
          "**NICE, Product Solution Consultant (Actimize compliance):** the posting names voice, SIPREC and SBC-based capture and Teams and Microsoft 365 recording, but NICE publishes no interview steps. Be ready to sketch recording for a trading floor and to explain what happens when a recorder fails (inferred in its card).",
          "**Telnyx, Forward Deployed Engineer (GTM):** Telnyx sells voice, messaging, numbers and AI to developers, its own agents run on those APIs, and the posting gives bonus points for telecom and CPaaS (communications platform as a service: voice and messaging APIs) experience. Candidate reports (not confirmed) mention SIP questions in Telnyx support interviews.",
          "**ElevenLabs, Forward Deployed Engineer:** phone agents connect through Twilio or the customer's SIP trunk, and transfers use a conference or SIP REFER, so customer designs often turn on the trunk.",
          "**Kin Insurance, Revenue Operations Analyst (AI agents):** the posting lists telephony infrastructure among its bonus skills, next to its calling and AI agent tools.",
          "**NICE, AI Interactions Engineer CX:** Cognigy's voice product connects AI agents to phone lines through SIP trunks and speech providers."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "**INVITE.** The caller's side sends an INVITE with an SDP offer: the codecs it can use and where to send its audio.",
          "**100 Trying, then 180 Ringing.** Provisional answers while the other phone rings.",
          "**200 OK, then ACK.** The other side answers with its own SDP (the chosen codec and its audio address), and the caller's side confirms with ACK.",
          "**RTP both ways.** Audio flows between the media addresses in the two SDPs, or through the SBC when it anchors the media.",
          "**Recording starts.** The SBC, acting as the SIPREC recording client, opens a separate SIP session to the recording server, with metadata (who, which call) and one audio stream per party.",
          "**Transfer, if needed.** A REFER asks one side to call a new party; a conference keeps the platform in the middle.",
          "**BYE, then 200 OK.** Either side ends the call, and the recording session ends with it."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, recording a trading floor",
        "tier": "less",
        "table": {
          "head": [
            "Calls from",
            "How they are captured",
            "If the recorder fails"
          ],
          "rows": [
            [
              "Teams calls and meetings",
              "A compliance recording policy on each trader's account invites a certified recorder bot (through the Graph API)",
              "With the defaults, new calls are cancelled and live calls end; in a meeting, only the recorded trader is kept out or removed. Invite two recorders (ConcurrentInvitationCount 2), or pair one"
            ],
            [
              "Teams call queues",
              "Compliance Recording for Call Queues records the calls agents answer",
              "The queue's own recording template decides: with RequiredBeforeCall and RequiredDuringCall turned on (both are optional), the call ends"
            ],
            [
              "Desk phones and SIP trunks",
              "The SBC acts as SIPREC client and sends metadata and a copy of each party's audio",
              "Set in the SBC: decide whether calls go on unrecorded, and how a gap raises an alert"
            ],
            [
              "Trader turrets",
              "The recorder takes call events from the turret platform (CTI) and the audio over SIP and RTP (Verint's documentation for IPC Unigy)",
              "Set by the turret and recorder vendors; test a failover before go-live"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Debugging a no-audio call in the SIP messages alone. Read the SDP addresses and check whether RTP flows both ways.",
          "Assuming any recorder works with Teams. Microsoft supports only certified compliance recording partners.",
          "Turning off required recording to stop dropped calls. That trades a visible problem for gaps in the record; fix the redundancy instead.",
          "Forgetting the notices. Teams shows its users that compliance recording is on and plays an audio notice to callers on phones, and this mode does not ask for consent.",
          "Treating attestation as proof that a call is wanted. It vouches for the number, not for the content.",
          "Planning a US texting launch without time for the 10DLC review. Every new campaign gets a manual review, so register well before the launch date.",
          "Starting a number transfer with details that do not match. A standard US porting request at Twilio takes 5 to 15 days, needs the customer's signed authorization, and is most often rejected because the name or address does not match the old provider's records."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**A new local number cannot text US customers. Why?** It is not linked to an approved 10DLC campaign. The case \"A third of the texts never arrive (Twilio)\" in the subject \"When a mobile app fails\" walks through the error this causes."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: checking the design",
        "tier": "less",
        "p": "Microsoft says compliance recording is tested with up to 750 users in a meeting, the recorder bots run on Windows virtual machines in Azure, and it is not supported for emergency calls (E911) or in Survivable Branch Appliance mode. A go-live test: place each type of call (Teams, call queue, desk phone, turret), stop one recorder instance and confirm that calls still connect and are recorded by the other, then check that each recording carries the right participants and call details."
      },
      {
        "part": "deep",
        "h": "Deep dive: US caller ID rules, as of December 2026",
        "tier": "less",
        "ul": [
          "**The levels, in the FCC's words:** A, full: the provider put the call onto an IP network, has a direct, authenticated relationship with the customer, and verified the customer's right to the number. B, partial: the first two, not the third. C, gateway: no relationship with the caller, such as an international gateway.",
          "**Own certificate:** under FCC rules effective 2025-09-18, a provider that uses a third party to sign its calls must still sign with its own certificate.",
          "**Robocall Mitigation Database:** providers may accept calls only from providers listed in it. A rule effective 2026-02-05 set a $10,000 base fine for false information and $1,000 for not updating within 10 business days. Providers must also recertify by March 1 each year, and the first deadline was March 1, 2026. A $100 filing fee was adopted, but the FCC fee schedule did not list it on 2026-12-18.",
          "**Proposed in 2026, adoption not confirmed:** in May 2026 (FCC 26-32) the FCC proposed stricter attestation rules, a ban on accepting unsigned SIP calls and checks on upstream providers; in July 2026 (FCC 26-49) it proposed stricter database filings and ways to keep bad actors out.",
          "**What A-level does not prove:** the FCC found that Lingo Telecom put A-level attestation on 3,978 spoofed robocalls carrying a deepfake AI voice, and its May 2026 notice (FCC 26-32) cites data that 48% of illegal calls are A-attested."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: US business texts (10DLC), as of December 2026",
        "tier": "less",
        "ul": [
          "**Who must register:** anyone sending app-to-person texts from 10DLC numbers to US phones (Twilio, page updated 2026-10-30). A brand cannot register directly with The Campaign Registry; it goes through a provider.",
          "**The order:** brand (the business and its tax ID), campaign (the use case, sample messages, opt-in and opt-out wording), the carriers' review, then linking each sending number to the campaign. Every new campaign has had a manual review since 2023-01-26 (Telnyx's guide).",
          "**If you skip it:** Twilio has blocked unregistered US 10DLC traffic since 2023-09-01, and Telnyx dates full blocking across carriers to 2025-02-03. Either way, an unregistered number cannot send business texts in December 2026.",
          "**Volume:** limits follow the brand type and its vetting score. At Twilio, a sole proprietor brand gets 1,000 message segments a day to T-Mobile (about 3,000 across carriers), a low-volume standard brand up to 2,000 a day to T-Mobile (about 6,000), and a standard brand more, by its Trust Score.",
          "**Other senders:** toll-free numbers and short codes are not 10DLC; they are separate sender types with their own approval rules."
        ]
      }
    ],
    "check": [
      {
        "q": "What do SIP, SDP and RTP each do in a phone call?",
        "a": "SIP sets up, changes and ends the call; SDP, carried inside SIP messages, lists the codecs and audio addresses; RTP carries the audio itself."
      },
      {
        "q": "On a SIP trunk, what is the difference between origination and termination?",
        "a": "Origination brings calls from the public phone network into your system; termination carries your system's calls out to the public network (Twilio's terms)."
      },
      {
        "q": "What does a session border controller do at the edge of a network?",
        "a": "As a back-to-back user agent, it hides the inside network, manages the media, fixes mismatches between vendors, handles NAT and controls access."
      }
    ],
    "sources": [
      {
        "title": "RFC 3261: SIP, Session Initiation Protocol",
        "url": "https://www.rfc-editor.org/info/rfc3261/",
        "why": "SIP as a signaling protocol, its requests and responses, SDP for the media and RTP for the audio (read 2026-12-23)."
      },
      {
        "title": "RFC 7245: An Architecture for Media Recording Using SIP",
        "url": "https://www.rfc-editor.org/info/rfc7245/",
        "why": "Recording client and server, recording metadata, which elements can be a recording client (an SBC can, a proxy cannot), and call centers and trading as users (read 2026-12-23)."
      },
      {
        "title": "RFC 7866: Session Recording Protocol (SIPREC)",
        "url": "https://www.rfc-editor.org/info/rfc7866/",
        "why": "The SIPREC protocol itself, published in 2016 (read 2026-12-23)."
      },
      {
        "title": "RFC 5853: Requirements from SIP Session Border Control Deployments",
        "url": "https://www.rfc-editor.org/info/rfc5853/",
        "why": "What SBCs are and do: topology hiding, media control, fixing mismatches, NAT, access control (read 2026-12-23)."
      },
      {
        "title": "Microsoft Learn: Teams compliance (policy-based) recording",
        "url": "https://learn.microsoft.com/en-us/microsoftteams/teams-recording-compliance",
        "why": "Certified recorders (NICE among them), call queues, notices, 750 users tested, limits such as E911 (updated 2026-11-12; read 2026-12-23)."
      },
      {
        "title": "Microsoft Learn: New-CsTeamsComplianceRecordingApplication",
        "url": "https://learn.microsoft.com/en-us/powershell/module/microsoftteams/new-csteamscompliancerecordingapplication",
        "why": "Recording required before and during calls by default, and resiliency with two concurrent invitations or a paired application (updated 2025-08-01; read 2026-12-23)."
      },
      {
        "title": "Microsoft Learn: Teams recording, convenience and compliance",
        "url": "https://learn.microsoft.com/en-us/microsoftteams/teams-recording-policy",
        "why": "How compliance recording differs from user-started recording, and that it does not ask for consent (updated 2026-11-17; read 2026-12-23)."
      },
      {
        "title": "Verint Verba docs: IPC Unigy",
        "url": "https://verbalabs.atlassian.net/wiki/spaces/v97/pages/18608790/IPC+Unigy",
        "why": "How a recorder captures trader turrets: CTI events plus SIP and RTP audio, and the session types it records (vendor documentation; read 2026-12-23)."
      },
      {
        "title": "NICE Actimize: Communication compliance",
        "url": "https://www.niceactimize.com/financial-markets-compliance/communication-compliance",
        "why": "Turrets, desk phones, mobile and Teams among the channels NICE captures, and NTR-X recording (read 2026-12-23)."
      },
      {
        "title": "Twilio docs: Elastic SIP Trunking",
        "url": "https://www.twilio.com/docs/sip-trunking",
        "why": "Origination and termination, and a trunk that ends at an IP-PBX or SBC (updated 2026-12-21; read 2026-12-23)."
      },
      {
        "title": "Twilio: United States porting guidelines",
        "url": "https://www.twilio.com/en-us/guidelines/us/porting",
        "why": "5 to 15 days for a standard port, the documents needed, and the most common rejection (read 2026-12-23)."
      },
      {
        "title": "FCC 26-32: Further Notice of Proposed Rulemaking on call authentication",
        "url": "https://docs.fcc.gov/public/attachments/FCC-26-32A1.txt",
        "why": "The A, B and C attestation definitions, the Lingo Telecom finding, the 48% figure, and the May 2026 proposals (released 2026-05-21; read 2026-12-23)."
      },
      {
        "title": "FCC 26-49: Further Notice of Proposed Rulemaking on the Robocall Mitigation Database",
        "url": "https://docs.fcc.gov/public/attachments/FCC-26-49A1.txt",
        "why": "Providers accept calls only from listed providers, and the July 2026 proposals (released 2026-07-23; read 2026-12-23)."
      },
      {
        "title": "Federal Register, 2026-01-06: Robocall Mitigation Database final rule",
        "url": "https://www.govinfo.gov/content/pkg/FR-2026-01-06/html/2026-00010.htm",
        "why": "Effective 2026-02-05 for most parts; fines, update deadline, recertification and fee (read 2026-12-23)."
      },
      {
        "title": "Federal Register, 2025-08-19: third-party authentication rules",
        "url": "https://www.govinfo.gov/content/pkg/FR-2025-08-19/html/2025-15809.htm",
        "why": "Providers must sign with their own certificate; rules effective 2025-09-18 (read 2026-12-23)."
      },
      {
        "title": "Twilio docs: A2P 10DLC",
        "url": "https://www.twilio.com/docs/messaging/compliance/a2p-10dlc",
        "why": "Who must register, brand and campaign, daily limits by brand type (updated 2026-10-30; read 2026-12-23)."
      },
      {
        "title": "Twilio changelog: full blocking of unregistered US A2P 10DLC traffic",
        "url": "https://www.twilio.com/en-us/changelog/-u-s--a2p-10dlc--full-blocking-of-traffic-sent-from-unregistered",
        "why": "Blocking since 2023-09-01 (read 2026-12-23)."
      },
      {
        "title": "Telnyx: What is 10DLC?",
        "url": "https://telnyx.com/resources/what-is-10dlc",
        "why": "Registration steps, manual campaign review since 2023-01-26, blocking from 2025-02-03, vetting scores (vendor guide updated 2026-09-29; read 2026-12-23)."
      },
      {
        "title": "The Campaign Registry",
        "url": "https://www.campaignregistry.com/",
        "why": "Brands register through a provider, not directly (read 2026-12-23)."
      },
      {
        "title": "ElevenLabs docs: Transfer to number",
        "url": "https://elevenlabs.io/docs/eleven-agents/customization/tools/system-tools/transfer-to-number",
        "why": "Conference transfer by default, and SIP REFER only on trunks that allow REFER (read 2026-12-23)."
      },
      {
        "title": "FCC DA 26-72: Robocall Mitigation Database effective dates",
        "url": "https://docs.fcc.gov/public/attachments/DA-26-72A1.txt",
        "why": "The first yearly recertification was due March 1, 2026, and the $100 fee was not yet in effect (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-hs-county",
    "title": "County human services: casework, records and sign-off",
    "roles": [
      "solutions",
      "analyst"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "less"
    },
    "topics": [
      "public-sector",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "How a Virginia county runs child and adult protective services and benefits, what a caseworker must record and by when, and who approves a new tool.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "What do you know about how a county human services team works day to day?",
        "tier": "more",
        "p": "In Virginia, the state sets rules and runs the case systems, while 120 local departments of social services investigate abuse and neglect, run foster care and decide benefits such as SNAP (food aid). Caseworkers work to set clocks: a finding within 45 days, and each entry in the state system within five business days. A note tool wins by giving time back, but the director, IT security, the county attorney and procurement must agree."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "**Two sides in one department:** benefits workers decide eligibility against federal clocks (SNAP within 30 days, or 7 for urgent cases; Medicaid, public health coverage, within 45 days, or 90 when disability is involved), while social workers investigate and support families.",
          "**The child protective clock:** each report gets a response priority (R1 within 24 hours, R2 within 48 hours, R3 within 40 work hours), a safety assessment entered within 24 hours of first real contact, and a founded or unfounded finding within 45 days, or a family assessment within 60 days.",
          "**The note is a legal record:** the narrative must sum up all the evidence behind the decision, it goes into the state child welfare system (OASIS, now with the COMPASS mobile app) within five business days, and courts, appeals and federal reviews read it later.",
          "**Many people say yes:** the director and program managers want the result, supervisors want to review every draft, county IT security and the county attorney check data handling, procurement picks the buying method, and the state agency joins if anything touches its system.",
          "**Adoption is the real risk:** caseloads are heavy and workers distrust extra steps, so measure time given back and note quality, the way Beam's Fairfax pilot reported admin time down 40 percent and note quality of 9 out of 10."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**What is the difference between CPS and APS?** Child protective services (CPS) covers children; adult protective services (APS) covers adults 60 or older, or 18 or older and incapacitated, and starts investigating within 24 hours.",
          "**What is a family assessment?** A track for lower-risk reports: the worker assesses the family's needs and offers services within 60 days, with no founded or unfounded finding and no entry in the central registry.",
          "**Who owns the case system?** The state. Virginia uses OASIS and the COMPASS app, and has planned a replacement since 2019 under federal child welfare system rules (CCWIS) that can pay half the cost.",
          "**Can an AI draft go straight into the record?** No. The worker owns the record and edits the draft first; Beam's Fairfax case study says workers review and refine drafts before finalizing them.",
          "**Who signs the contract?** The county's procurement office, under the Virginia Public Procurement Act; bigger buys need more steps, and in Loudoun an RFP award over $2,000,000 goes to the Board of Supervisors."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Saying the county will move casework into your tool. The legal record lives in the state system, OASIS and COMPASS. A note tool drafts text that the worker checks and enters there, so plan for that step, not a replacement."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Reporting only time saved. Supervisors also need notes that are complete and on time, because a thin or late narrative weakens a finding in court and shows up in state data checks. Report both, as the Fairfax pilot did."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Treating the director's yes as the finish line. A tool that holds client data also needs IT security, the county attorney and procurement. Put their reviews in the plan from the first week, or the rollout stalls after the pilot."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "County human services are the public offices that protect people and pay benefits. In Virginia, the state Department of Social Services (VDSS) supervises 120 local departments of social services, 5 regional offices and 31 community action agencies, which together serve nearly three million people with about 13,000 state and local staff. A local department has a benefits side, which decides eligibility for SNAP, Medicaid and TANF (Temporary Assistance for Needy Families, cash aid), and a services side: child protective services, foster care and adoption, and adult protective services. Behavioral health is run apart from it, by Community Services Boards. In Loudoun, a county department (Mental Health, Substance Abuse and Developmental Services) delivers the services, and the CSB advises the Board of Supervisors."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Beam sells AI note writing to these teams. Its Fairfax County pilot covered 38 practitioners in child protective services and foster care, and its posting calls US public sector or human services experience a big plus. A likely exercise, based on the posting, is a county team that rarely logs in after launch, or a steering call with an operational leader. A plan for either needs a caseworker's week, the records rules and the people who sign off. For Loudoun County's data analyst job this is background: the job sits in the quality assurance team of the county's mental health, substance abuse and developmental services department, and the posting asks for knowledge of federal and state laws and regulations."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step: a child abuse report",
        "tier": "less",
        "ol": [
          "**Report and track.** A report reaches the local department. A worker checks that it meets the rules for a CPS report and picks a track: an investigation, or a family assessment for lower risk.",
          "**Priority.** The department sets R1 (respond within 24 hours), R2 (within 48 hours) or R3 (within 40 work hours). The clock runs to the first face-to-face interview with the child.",
          "**Safety first.** At the first real contact, the worker judges whether the child is safe now and enters the safety assessment in the state system within 24 hours, and again whenever safety changes.",
          "**Gather evidence.** Interviews with the child, the caretakers and others, home visits and records. Each contact is documented; a face-to-face interview with the child is recorded as a worker visit.",
          "**Decide.** An investigation ends founded or unfounded within 45 days, up to 60 with written reasons, or 90 when police are investigating and both agree. A family assessment ends within 60 days with services, not a finding.",
          "**Write the narrative.** It sums up all the evidence behind the decision. Every entry must be in the state system within five business days.",
          "**Review and reuse.** Supervisors review the work, and the record later feeds federal reports, court hearings and appeals. Foster care adds a federal rule: caseworkers must see children in care monthly, and states must reach at least 95 percent of those visits."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, the sign-off map for a note tool",
        "tier": "less",
        "table": {
          "head": [
            "Who",
            "What they check",
            "What to bring"
          ],
          "rows": [
            [
              "Director and program managers",
              "Does it help workers meet the clocks and keep quality?",
              "Pilot numbers: time saved, note quality, worker confidence"
            ],
            [
              "Supervisors",
              "Can every draft be reviewed before it enters the record?",
              "The review step and a sample note"
            ],
            [
              "County IT security",
              "Where data is stored, encryption, who can see what, how long it is kept",
              "The vendor's written security answers"
            ],
            [
              "County attorney or privacy officer",
              "Consent to record, confidential records, use of client data to train models",
              "Contract terms on retention, deletion and model training"
            ],
            [
              "Procurement",
              "The buying method: small purchase, RFP, cooperative contract or sole source",
              "Price per user and any public contract already in place"
            ],
            [
              "State agency, if needed",
              "Anything that connects to OASIS or COMPASS",
              "How the note gets into the state system"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Calling every worker a social worker. Eligibility workers and protective services workers have different clocks, tools and supervisors.",
          "Promising that the tool decides anything. The worker and the supervisor decide founded or unfounded; the tool drafts text.",
          "Counting logins as adoption. A team can log in daily and still rewrite every draft; track notes finished on time and how much workers edit.",
          "Forgetting the state system. Every saving ends at the step where the note goes into OASIS or COMPASS; if that step is slow, the time saved shrinks.",
          "Mixing up the CSB and social services. Mental health and substance use services have their own body, contract and reporting."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**Is the CSB part of social services?** No. It is a separate local body for mental health, substance use and developmental services, run under a performance contract with the state behavioral health agency.",
          "**What changed for benefits workers in 2026?** Federal changes to SNAP and Medicaid add work for eligibility staff; \"Public sector in 2025 and 2026: shutdowns, cuts, new rules\" lists them with dates."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: what a child protective note must hold",
        "tier": "less",
        "ul": [
          "**What happened:** how, what led to it, where, any injury seen, how often, and any treatment.",
          "**The child:** age and development, the child's own account, any tests, and past reports.",
          "**The caretakers and the family:** who lives in the home, what each person said, and what helps or gets in the way at home and outside it.",
          "**Court and services:** court actions, referrals, and the supports offered.",
          "**Data quality:** the federal CCWIS rule makes the state monitor completeness, timeliness and accuracy, alert staff to problems and review data quality every two years, so a late or partial note shows up in state reports."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: how a Virginia county buys software",
        "tier": "less",
        "p": "Virginia public bodies buy under the Virginia Public Procurement Act: by default through competitive sealed bidding or competitive negotiation (an RFP), with simpler small purchase rules up to $200,000 for goods and nonprofessional services and up to $80,000 for professional services. Each county sets its own steps within that. In Loudoun, a purchasing card or purchase order covers up to $10,000, three written quotes cover $10,000 to $100,000 ($80,000 for professional services), and the Board of Supervisors approves RFP awards and cooperative contracts over $2,000,000 and sole source buys over $1,000,000. A cooperative contract is one that another public body already competed, which the county can use instead of running its own."
      }
    ],
    "check": [
      {
        "q": "How long does a Virginia CPS investigation have to reach a finding, and how does a family assessment end?",
        "a": "A founded or unfounded finding within 45 days, up to 60 with written reasons. A family assessment ends within 60 days with services and no finding."
      },
      {
        "q": "Where does the legal record of a Virginia child welfare case live, and by when must entries be made?",
        "a": "In the state system, OASIS with the COMPASS app, within five business days. A note tool only drafts text that the worker checks and enters."
      },
      {
        "q": "Besides the director, who must agree before a county rolls out a note tool?",
        "a": "IT security (where data is stored and who sees it), the county attorney (consent, confidential records, model training) and procurement (the buying method)."
      }
    ],
    "sources": [
      {
        "title": "Virginia Department of Social Services: About Us",
        "url": "https://www.dss.virginia.gov/general-info/about-us",
        "why": "120 local departments, 5 regional offices, 31 community action agencies, nearly three million people served, about 13,000 staff, and the programs (read 2026-12-23)."
      },
      {
        "title": "Code of Virginia section 63.2-1505: investigations",
        "url": "https://law.lis.virginia.gov/vacode/title63.2/chapter15/section63.2-1505/",
        "why": "Founded or unfounded within 45 days, extensions to 60 and 90 days, and entry in the statewide system (read 2026-12-23)."
      },
      {
        "title": "Code of Virginia section 63.2-1506: family assessments",
        "url": "https://law.lis.virginia.gov/vacode/title63.2/chapter15/section63.2-1506/",
        "why": "Family assessment within 60 days, with no disposition and no central registry entry (read 2026-12-23)."
      },
      {
        "title": "Code of Virginia section 63.2-1605: adult protective services",
        "url": "https://law.lis.virginia.gov/vacode/title63.2/chapter16/section63.2-1605/",
        "why": "Who APS covers and the 24-hour start of an investigation (read 2026-12-23)."
      },
      {
        "title": "VDSS Child Protective Services manual, section 4, March 2025 (PDF)",
        "url": "https://www.dss.virginia.gov/media/vdss/family-services/documents/protection-and-prevention-/cps-manuals/03-2025/March_2025__section_4_assessments_investigations.pdf",
        "why": "Response priorities R1 to R3, the 24-hour safety assessment, the narrative, the five-business-day rule, what to document, and OASIS and COMPASS (read 2026-12-23)."
      },
      {
        "title": "45 CFR 1355.52: CCWIS project requirements (eCFR)",
        "url": "https://www.ecfr.gov/current/title-45/section-1355.52",
        "why": "Data for federal reports, data quality monitoring, alerts and reviews every two years (read 2026-12-23)."
      },
      {
        "title": "VDSS semi-annual report on the CCWIS project, October 31, 2025 (RD707)",
        "url": "https://rga.lis.virginia.gov/Published/2025/RD707/PDF",
        "why": "Planning since state fiscal year 2019, 50 percent federal funding, COMPASS mobile, and the planned request for proposals (read 2026-12-23)."
      },
      {
        "title": "7 CFR 273.2: SNAP application processing (eCFR)",
        "url": "https://www.ecfr.gov/current/title-7/section-273.2",
        "why": "30-day normal and 7-day expedited processing (read 2026-12-23)."
      },
      {
        "title": "42 CFR 435.912: Medicaid timeliness (eCFR)",
        "url": "https://www.ecfr.gov/current/title-42/section-435.912",
        "why": "Eligibility decisions within 45 days, or 90 days when disability is involved (read 2026-12-23)."
      },
      {
        "title": "42 U.S.C. 624: monthly caseworker visits (Cornell LII)",
        "url": "https://www.law.cornell.edu/uscode/text/42/624",
        "why": "States must make at least 95 percent of monthly visits to children in foster care (read 2026-12-23)."
      },
      {
        "title": "Code of Virginia section 2.2-4303: methods of procurement",
        "url": "https://law.lis.virginia.gov/vacode/title2.2/chapter43/section2.2-4303/",
        "why": "Competitive sealed bidding or negotiation by default, small purchase limits of $200,000 and $80,000 (read 2026-12-23)."
      },
      {
        "title": "Loudoun County: Guide to Selling in Loudoun County",
        "url": "https://www.loudoun.gov/938/Guide-to-Selling-in-Loudoun-County",
        "why": "Card and quote thresholds, and the Board of Supervisors approval levels (read 2026-12-23)."
      },
      {
        "title": "Loudoun County: Mental Health, Substance Abuse and Developmental Services",
        "url": "https://www.loudoun.gov/mhsads",
        "why": "The CSB's advisory role and the services it covers (read 2026-12-23)."
      },
      {
        "title": "Beam: Fairfax County case study",
        "url": "https://beam.org/case-studies/fairfax-county-child-welfare-and-beam-case-study",
        "why": "The pilot's teams, documents and results, and workers reviewing drafts before finalizing (read 2026-12-23)."
      },
      {
        "title": "Beam: Customer Success Manager (US) posting",
        "url": "https://jobs.ashbyhq.com/beam-up/66ffad68-9106-4a5b-a6a6-278d51a1cae1",
        "why": "US public sector or human services experience is a big plus; steering calls and adoption work (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-gr-reports",
    "title": "Grant reporting: agreements, deliverables and funder numbers",
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "topics": [
      "public-sector",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Track grants and funding agreements so that every report, deadline and impact number traces to its source and nothing is counted twice.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "How would you build a system to track grants and report to funders?",
        "tier": "more",
        "p": "A grant is money for agreed work, so the tracker holds, for each funding agreement, what was promised, by when, what was spent and what was delivered. For federal money, the Uniform Guidance (the federal grants rule) asks for reports at least yearly and final reports within 120 days of the end date. When three funders share a project, an allocation table gives each its share, so nothing is counted twice."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "**One row per agreement:** funder, award number, amount, start and end dates (the period of performance), reporting schedule, and the measures promised.",
          "**Deliverables are their own table:** each report or product has a due date, an owner and a status, because one agreement has many of them.",
          "**Allocations join money to work:** a table that says which share of a project, its trees and its costs belongs to which agreement, so totals by funder add up to the project and nothing is counted twice.",
          "**Finance and fundraising stay the systems of record:** at American Forests, Unanet holds finance and Raiser's Edge holds donors and gifts, so the tracker keeps their IDs and a scheduled check flags every difference.",
          "**Impact numbers need fixed definitions:** \"trees planted\" must say planted where, in which period and checked how, before it goes on a public page for funders."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**How often do federal grantees report?** At least yearly and at most quarterly, for money (the SF-425 form) and progress; quarterly reports are due 30 days after the period, annual ones 90.",
          "**What happens at the end of a grant?** Closeout: all final reports are due within 120 days after the period of performance ends, and records are kept for 3 years from the final financial report.",
          "**Can one cost go on two grants?** Only split by a documented share of the benefit. No cost moves between awards to cover a shortfall, and a grantee's required match counts toward only one federal award.",
          "**Which ID ties the systems together?** One agreement ID used in the tracker, in finance and in fundraising. Funder names drift; IDs do not.",
          "**What changed in 2026?** On 2026-05-29 the budget office proposed turning the Uniform Guidance into one binding regulation, letting agencies end awards at their discretion; as of 2026-12-23 it is not final."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Summing trees across funders to get the total. If two agreements share a project, each one reports its allocated share, and the total comes from the project table. Adding the funders' reports together counts the shared trees twice."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Keeping a second copy of the money. The tracker should hold the agreement and the measures, and read spending from finance by ID. Two ledgers soon disagree, and then no report can be trusted."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Changing a definition in the middle of a grant. If \"planted\" moves from \"in the ground\" to \"delivered to a partner\", this year's number no longer compares with last year's report. Version the definition and note the date it changed."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "Grant reporting is how an organization proves to a funder that the money did what the agreement said. Each award sets a period of performance (the dates the work and spending must fall in), a budget, the measures to report and a reporting schedule. For federal money the rules are the Uniform Guidance, the federal grants rule in 2 CFR 200, revised in 2024: progress reports must relate the money spent to the award's goals, money is reported on the SF-425 form, an organization that spends $1,000,000 or more of federal awards in a year needs a single audit, and indirect costs can be charged at up to 15 percent of most direct costs without a negotiated rate. Private funders and corporate partners set their own terms, often with impact numbers for a public page."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "American Forests' Data Systems Administrator posting asks for a system of agreements, deliverables, deadlines and funding sources, tree allocations matched across funding agreements and planting projects, grant reports on demand, and an Impact Hub for funders, with Unanet for finance and Raiser's Edge for fundraising. Its hiring manager round is likely to ask for that design and for how you would reconcile the systems. Unanet calls itself an ERP and CRM platform built for government contractors and engineering firms; Raiser's Edge NXT is Blackbaud's fundraising database of donors, gifts, campaigns, funds and grants. For Loudoun County's analyst job this is background: the job reports outcomes and must follow federal and state rules."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step: build the tracker",
        "tier": "less",
        "ol": [
          "**Agreements table.** One row per funding agreement: agreement ID, funder, finance ID (from Unanet), gift or grant ID (from Raiser's Edge), amount, period of performance, reporting schedule, and limits such as place or purpose.",
          "**Deliverables table.** One row per promised item: agreement ID, what is due (a report, a count, a site visit), due date, owner, status and the date sent.",
          "**Projects table.** One row per planting project: site, partner, season, trees planned and trees planted, with how each count was checked.",
          "**Allocations table.** One row per pair of agreement and project, with the share of trees and dollars that agreement pays for. The shares of a project add up to 100 percent, and a check fails if they do not.",
          "**Reconcile on a schedule.** Each week or month, compare spending by agreement with finance, and gifts with fundraising, using the IDs. Send every difference to one named owner.",
          "**Report from the tables.** A funder report filters allocations by agreement and period. A public impact number sums projects, never funder reports.",
          "**Close out.** After the end date, lock the rows, file the final report on time (120 days for federal awards), and keep the records at least 3 years."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, one project and three funders (made-up numbers)",
        "tier": "less",
        "table": {
          "head": [
            "Agreement",
            "Share",
            "Trees",
            "Dollars"
          ],
          "rows": [
            [
              "Federal grant A",
              "50%",
              "5,000",
              "$100,000"
            ],
            [
              "Corporate partner B",
              "30%",
              "3,000",
              "$60,000"
            ],
            [
              "Foundation C",
              "20%",
              "2,000",
              "$40,000"
            ],
            [
              "Project total",
              "100%",
              "10,000",
              "$200,000"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "One big sheet with a column per funder. It breaks when a fourth funder joins; use an allocation table instead.",
          "Matching systems on names. \"USDA Forest Service\" and \"US Forest Service\" are the same funder; match on IDs.",
          "Reporting planned trees as planted. Keep planned, planted and checked as separate counts, each with a date.",
          "Moving a shortfall on one grant to another. The Uniform Guidance forbids shifting costs between awards to cover gaps.",
          "Building reports by hand. A report that is rebuilt from scratch each time cannot be checked; generate it from the tables."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**What do Violence Against Women Act grantees report?** Progress reports in the Justice Department's JustGrants system; July to December 2026 reports are due by 2027-01-30. Confidentiality is in \"Public sector rules: checks, records, access and security\"."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: the checks, in SQL",
        "tier": "less",
        "code": "-- Shares for each project must add up to 100 percent\nSELECT project_id, SUM(share_pct) AS total_share\nFROM allocations\nGROUP BY project_id\nHAVING SUM(share_pct) <> 100;\n\n-- Trees by agreement for one reporting period\nSELECT a.agreement_id, SUM(p.trees_planted * a.share_pct / 100.0) AS trees\nFROM allocations AS a\nJOIN projects AS p ON p.project_id = a.project_id\nWHERE p.planted_on BETWEEN '2026-01-01' AND '2026-06-30'\nGROUP BY a.agreement_id;"
      },
      {
        "part": "deep",
        "h": "Deep dive: the federal reporting clock",
        "tier": "less",
        "table": {
          "head": [
            "Report",
            "How often",
            "Due"
          ],
          "rows": [
            [
              "Financial report (SF-425)",
              "At least yearly, at most quarterly",
              "30 days after a quarter or half year; 90 days after a year"
            ],
            [
              "Performance report",
              "At least yearly, at most quarterly",
              "The same as the financial report"
            ],
            [
              "Final reports",
              "Once, at closeout",
              "120 days after the period of performance; a subrecipient owes its pass-through 90 days"
            ],
            [
              "Records",
              "Kept",
              "3 years from the final financial report, longer if an audit or claim is open"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "When are a federal grant's final reports due, and how long are its records kept?",
        "a": "All final reports within 120 days after the period of performance ends; records for 3 years from the final financial report, longer if an audit or claim is open."
      },
      {
        "q": "Three funders share one planting project. Where should the public tree total come from?",
        "a": "From the project table. Each funder reports only its allocated share, so adding up the funders' reports counts shared trees twice."
      },
      {
        "q": "Which systems stay the record for money and for gifts at American Forests, and what joins them to the tracker?",
        "a": "Unanet (finance) for money and Raiser's Edge (fundraising) for gifts; one shared agreement ID joins them, and a scheduled check flags every difference."
      }
    ],
    "sources": [
      {
        "title": "2 CFR 200.328: financial reporting (eCFR)",
        "url": "https://www.ecfr.gov/current/title-2/section-200.328",
        "why": "SF-425, frequency, the 30, 90 and 120 day deadlines (read 2026-12-23)."
      },
      {
        "title": "2 CFR 200.329: monitoring and reporting program performance (eCFR)",
        "url": "https://www.ecfr.gov/current/title-2/section-200.329",
        "why": "Performance reports at least yearly and at most quarterly, related to the award's goals (read 2026-12-23)."
      },
      {
        "title": "2 CFR 200.344: closeout (eCFR)",
        "url": "https://www.ecfr.gov/current/title-2/section-200.344",
        "why": "All reports within 120 days after the period of performance (read 2026-12-23)."
      },
      {
        "title": "2 CFR 200.334: record retention (eCFR)",
        "url": "https://www.ecfr.gov/current/title-2/section-200.334",
        "why": "Records kept 3 years from the final financial report (read 2026-12-23)."
      },
      {
        "title": "2 CFR 200.405: allocable costs (eCFR)",
        "url": "https://www.ecfr.gov/current/title-2/section-200.405",
        "why": "Shared costs split by benefit on a documented basis, and no shifting costs between awards (read 2026-12-23)."
      },
      {
        "title": "2 CFR 200.306: cost sharing (eCFR)",
        "url": "https://www.ecfr.gov/current/title-2/section-200.306",
        "why": "A match may not count for any other federal award (read 2026-12-23)."
      },
      {
        "title": "2 CFR 200.414: indirect costs (eCFR)",
        "url": "https://www.ecfr.gov/current/title-2/section-200.414",
        "why": "The de minimis rate of up to 15 percent (read 2026-12-23)."
      },
      {
        "title": "2 CFR 200.501: audit requirements (eCFR)",
        "url": "https://www.ecfr.gov/current/title-2/section-200.501",
        "why": "Single audit at $1,000,000 of federal awards spent in a year (read 2026-12-23)."
      },
      {
        "title": "Federal Register: proposed Regulation for Federal Financial Assistance, May 29, 2026",
        "url": "https://www.federalregister.gov/documents/2026/05/29/2026-10817/regulation-for-federal-financial-assistance",
        "why": "The proposal to make the Uniform Guidance a binding regulation; no final rule found as of December 2026 (read 2026-12-23)."
      },
      {
        "title": "American Forests: Data Systems Administrator posting",
        "url": "https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=f4cdd59b-bdcf-4e58-9e68-112518aa9a0a&ccId=19000101_000003&lang=en_US&jobId=9205323087549_45",
        "why": "Agreements, deliverables, deadlines, allocations across agreements and projects, grant reports, the Impact Hub, Unanet and Raiser's Edge (read 2026-12-23)."
      },
      {
        "title": "Blackbaud: Raiser's Edge NXT",
        "url": "https://www.blackbaud.com/products/blackbaud-raisers-edge-nxt",
        "why": "A fundraising CRM for donors, gifts, campaigns, funds and grants (read 2026-12-23)."
      },
      {
        "title": "Unanet: home page",
        "url": "https://unanet.com/",
        "why": "An ERP and CRM platform for government contractors and engineering firms (read 2026-12-23)."
      },
      {
        "title": "VAWA Measuring Effectiveness Initiative",
        "url": "https://www.vawamei.org/",
        "why": "OVW grantees file July to December 2026 reports in JustGrants by January 30, 2027 (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-gr-eval",
    "title": "Program evaluation: logic models, outcomes and PDSA cycles",
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "more",
      "solutions": "more"
    },
    "topics": [
      "public-sector",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Say whether a public program works: draw its logic model, pick process or outcome measures, and test changes in small PDSA cycles.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "How would you tell whether a public program is working?",
        "tier": "more",
        "p": "Start with a logic model, a one-page picture of how the program should work: inputs, activities, outputs such as people seen, then outcomes, the changes in people's lives. A process evaluation checks delivery, an outcome evaluation checks whether goals were met, and only an impact evaluation with a comparison group can show the program caused the change. Then test improvements in small Plan-Do-Study-Act (PDSA) cycles, each with a prediction written first."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "**Outputs are not outcomes:** 400 people screened is an output; fewer clients back in crisis within 30 days is an outcome.",
          "**Pick the evaluation by the question:** process (is it delivered as planned?), outcome (did results move toward the goal?), impact (did the program cause it, compared with a similar group without it?).",
          "**PDSA tests a change small first:** one team, one shift or two weeks, with a prediction written before the test and a measure read after it, then adopt, adapt or drop the change.",
          "**The state contract sets measures:** each Virginia Community Services Board signs a performance contract with the state behavioral health agency that must hold specific, measurable performance measures and report services, costs and people served.",
          "**Small counts need care:** a monthly rate built from 12 people swings by chance, so show counts with rates, compare longer periods, and hide very small cells, as \"Public sector data: rates, privacy and small counts\" explains."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**How do you know a change is an improvement?** Pick the measure and baseline before the change, then plot it for several weeks after (a run chart), instead of comparing one week before with one week after.",
          "**What is the difference between monitoring and evaluation?** Monitoring tracks the same measures every month to spot problems; an evaluation answers a set question at one point, with a design chosen for it.",
          "**Can an outcome evaluation prove the program worked?** No. It shows whether results moved; without a comparison, something else, such as a new policy or the season, may explain the change.",
          "**What is CQI?** Continuous quality improvement: a standing cycle of measuring, testing changes and keeping what works, instead of one-off reviews. Loudoun's posting names CQI projects.",
          "**The data come from a health record export. What first?** Check the definitions: one row per visit or per person, which date counts, and duplicates, before any rate is computed."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Reporting outputs as success. \"We served 1,200 people\" says the program was busy, not that anyone is better off. Pair each output with the outcome it is meant to move."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Claiming the program caused a change from a before and after comparison. Without a comparison group or a long series, a drop may come from the season, a policy or chance. Say \"results improved\" and name what else changed."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Running one PDSA cycle and calling the change proven. One small test shows that it can work in one place. Run more cycles, under different conditions, before spreading it."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "A logic model is a one-page picture of how a program is supposed to work: inputs (staff, partners, money), activities (what staff do), outputs (the products of those activities, such as sessions held or people screened), and outcomes in order, from short term to long term. The 2024 evaluation framework of the Centers for Disease Control and Prevention has six steps: assess the context, describe the program, focus the questions and design, gather credible evidence, generate and support conclusions, and act on findings. The design follows the question: formative, process (how well the program is delivered as planned), outcome (whether goals were met), impact (what happened compared with no program) or economic. Quality improvement uses the Model for Improvement: three questions (what are we trying to accomplish, how will we know a change is an improvement, what change can we make) and PDSA cycles to test changes."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Loudoun County's Data Analyst posting names program evaluation, continuous quality improvement (CQI) projects, process and outcome evaluations, and outcomes development, and its panel is likely to ask how you would show that a program improved client outcomes. The job sits in the quality assurance team of the county department that delivers mental health, substance use and developmental services. Its Community Services Board answers to a state performance contract with measurable performance measures, and Virginia's licensing rules require each provider to keep a quality improvement plan with measurable goals, reviewed at least every year. Beam's Customer Success Manager posting asks for measurable impact, for evidence built ahead of renewals, and for experiments that drop what does not work, so the same habits shape a pilot report: a baseline, a measure chosen up front, small tests, and honest words about cause."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step: evaluate one program",
        "tier": "less",
        "ol": [
          "**Write the question.** For example: does the crisis center's follow-up call reduce repeat crisis visits?",
          "**Draw the logic model.** Inputs (staff, a phone line), activity (a call within 2 days of discharge), output (calls made), short term outcome (clients reach their next appointment), longer term outcome (fewer repeat crisis visits).",
          "**Choose the design.** A process measure (share of clients called within 2 days) and an outcome measure (share back in crisis within 30 days). For cause, find a comparison, such as clients discharged before the calls began, and note what else changed.",
          "**Set the baseline and the data rules.** Which export, one row per person or per visit, which date counts, and how duplicates are removed.",
          "**Test changes with PDSA.** Plan: \"booking the call before discharge will raise reached clients from 60 to 80 percent.\" Do: try it on one shift for two weeks. Study: compare with the prediction. Act: adopt, adapt or drop it.",
          "**Report.** Counts with rates, the period, what changed, the limits, and the next test."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, PDSA cycles for follow-up calls (made-up numbers)",
        "tier": "less",
        "table": {
          "head": [
            "Cycle",
            "Change tested",
            "Prediction",
            "Result"
          ],
          "rows": [
            [
              "Baseline, 8 weeks",
              "No change",
              "None",
              "60% reached in 2 days (120 of 200)"
            ],
            [
              "PDSA 1: one shift, 2 weeks",
              "Book the call before discharge",
              "80% reached",
              "75% (15 of 20): adapt"
            ],
            [
              "PDSA 2: all shifts, 4 weeks",
              "The same, plus a text reminder",
              "80% reached",
              "82.5% (66 of 80): adopt"
            ],
            [
              "After 3 months",
              "Keep the change",
              "Fewer repeat visits",
              "Back in crisis in 30 days: 14% to 11%; no comparison group"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Picking the measure after seeing the data. Choose it, and the baseline, before the change.",
          "Changing definitions between periods. If \"reached\" means a call answered in one period and a voicemail in the next, the trend is not real.",
          "Trusting rates from tiny groups. 3 of 20 against 4 of 20 is not a real change; show counts and longer periods.",
          "Leaving staff and clients out. They know where the process breaks; IHI's guidance says to design changes with the people who use them.",
          "Treating CQI as a yearly report. The Virginia rule asks for a plan reviewed at least every year, but the cycles run all year."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**Who should help draw the logic model?** Program staff and the people served, because they know the steps; the evaluation framework of the Centers for Disease Control and Prevention asks evaluators to engage partners throughout."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: the CSB performance contract",
        "tier": "less",
        "p": "Under Code of Virginia section 37.2-508, each Community Services Board signs a performance contract with the Department of Behavioral Health and Developmental Services (DBHDS). The contract must contain specific, relevant and measurable performance measures, with benchmarks and monitoring, and the board must report its revenues, costs, services and the people it serves. A board that does not send the data can lose state funds, and the state can require a plan to fix problems. For a data analyst, the measures, the definitions and the deadlines come from the state as much as from the county."
      }
    ],
    "check": [
      {
        "q": "Which kind of evaluation can show that a program caused a change, and what does it need?",
        "a": "An impact evaluation. It compares results with a similar group that did not get the program, which helps rule out other causes, such as the season."
      },
      {
        "q": "What are the four steps of a PDSA cycle, and what is written before the test?",
        "a": "Plan, Do, Study, Act: plan the change, try it small, compare the result with the prediction, then adopt, adapt or drop it. The prediction comes first."
      },
      {
        "q": "What must a Virginia CSB's performance contract with the state contain?",
        "a": "Specific, measurable performance measures with benchmarks and monitoring, plus reports of revenues, costs, services and people served; a board that sends no data can lose state funds."
      }
    ],
    "sources": [
      {
        "title": "CDC: Program Evaluation Framework (2024)",
        "url": "https://www.cdc.gov/evaluation/php/evaluation-framework/index.html",
        "why": "The six steps, the standards and the cross-cutting actions such as engaging partners (read 2026-12-23)."
      },
      {
        "title": "CDC Action Guide, Step 2: Describe the program",
        "url": "https://www.cdc.gov/evaluation/php/evaluation-framework-action-guide/step-2-describe-the-program.html",
        "why": "Logic model parts: inputs, activities, outputs and short to long term outcomes (read 2026-12-23)."
      },
      {
        "title": "CDC Action Guide, Step 3: Focus the evaluation questions and design",
        "url": "https://www.cdc.gov/evaluation/php/evaluation-framework-action-guide/step-3-focus-the-evaluation-questions-and-design.html",
        "why": "Formative, process, outcome, impact and economic evaluations, and what each can show (read 2026-12-23)."
      },
      {
        "title": "IHI: Model for Improvement",
        "url": "https://www.ihi.org/library/model-for-improvement",
        "why": "The three questions, small tests and repeated PDSA cycles (read 2026-12-23)."
      },
      {
        "title": "IHI: Plan-Do-Study-Act worksheet",
        "url": "https://www.ihi.org/library/tools/plan-do-study-act-pdsa-worksheet",
        "why": "What each PDSA step holds, including the prediction (read 2026-12-23)."
      },
      {
        "title": "12VAC35-105-620: quality improvement program (Virginia Administrative Code)",
        "url": "https://law.lis.virginia.gov/admincode/title12/agency35/chapter105/section620/",
        "why": "A written quality improvement plan with measurable goals, reviewed at least once a year (read 2026-12-23)."
      },
      {
        "title": "Code of Virginia section 37.2-508: CSB performance contract",
        "url": "https://law.lis.virginia.gov/vacode/title37.2/chapter5/section37.2-508/",
        "why": "Measurable performance measures, reports of services, costs and people served, and loss of state funds (read 2026-12-23)."
      },
      {
        "title": "Loudoun County: Data Analyst posting",
        "url": "https://www.governmentjobs.com/careers/loudoun/jobs/5503455/data-analyst",
        "why": "Program evaluation, CQI projects, process and outcome evaluations, outcomes development (read 2026-12-23)."
      },
      {
        "title": "Loudoun County: Mental Health, Substance Abuse and Developmental Services",
        "url": "https://www.loudoun.gov/mhsads",
        "why": "The department and the CSB behind the job (read 2026-12-23)."
      },
      {
        "title": "Beam: Customer Success Manager (US) posting",
        "url": "https://jobs.ashbyhq.com/beam-up/66ffad68-9106-4a5b-a6a6-278d51a1cae1",
        "why": "Measurable impact, evidence built ahead of renewals, and experiments that drop what does not work (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-fed-vehicles",
    "title": "Federal contract vehicles and the September rush",
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    },
    "topics": [
      "public-sector",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Name the ways agencies buy (schedules, GWACs, agency IDIQs, BPAs, SBIR Phase III) and explain why so much buying lands in September.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "How do federal agencies buy software and services, and when?",
        "tier": "more",
        "p": "Federal agencies often buy through contract vehicles, existing contracts they order from without a full competition: the GSA Multiple Award Schedule, governmentwide IT contracts (GWACs) and agency IDIQs (contracts to place orders under). A place on a vehicle is a license to compete; money comes with each task order. Timing follows the budget year: in FY2025, 19 percent of federal contract dollars were obligated in September, so a pipeline must follow the buyer's calendar."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "**GSA's Multiple Award Schedule (MAS):** long-term contracts for commercial products and services, with prices GSA has found fair and reasonable, open to federal, state and local buyers.",
          "**GWACs are IT-only multiple-award IDIQs:** as of December 2026, GSA's include Alliant 2 and 3, Polaris, 8(a) STARS III and VETS 2; NIH's CIO-SP3 family sunset on 2026-10-29, and NASA's SEWP VI launched in November 2026.",
          "**A vehicle brings little money by itself:** the Missile Defense Agency's SHIELD IDIQ has a $151 billion ceiling shared by more than 2,400 holders, and a holder's first order can be $500.",
          "**SBIR Phase III is a sole source path:** an agency may award work that extends earlier SBIR research to the small business that did it, without further justification, paid with regular, non-SBIR money.",
          "**The September rush is real:** agencies obligate a large share of each year's contract money in its last quarter, so awards bunch from July to September, and a deal that misses September waits for the new year's money."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**What is the difference between a GWAC and the Schedule?** Both are pre-competed. A GWAC is an IDIQ for IT with its own pools of holders; the Schedule covers commercial products and services in 12 categories.",
          "**Why are NIH's IT contracts ending?** Executive Order 14240 (2025-03-20) had the budget office name GSA the executive agent for governmentwide IT contracts. NIH's CIO-SP3 family sunset on 2026-10-29; HHS orders under it end by 2028-12-31.",
          "**Do defense buyers always use a vehicle?** No. For software they often use a Commercial Solutions Opening or an Other Transaction, the default for software pathway programs since March 2025; \"Employer market: Onebrief\" shows one path.",
          "**Does a $151 billion ceiling mean big revenue?** No. USAspending shows Shift5 and Onebrief each with a $500 first order on SHIELD; the rest depends on winning orders.",
          "**What does the prime or subcontract role change?** A prime holds the contract and the customer; a subcontractor's revenue depends on the prime's order and terms, so record both the end agency and the prime."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Counting a vehicle award as a win in the forecast. A place on a multiple-award IDIQ, GWAC or schedule only lets you bid for orders. Track the vehicle as a stage or a field, and forecast the task orders."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Assuming money flows evenly through the year. Federal obligations bunch in the last quarter, and a continuing resolution slows new awards in the autumn. Build the forecast on the buyer's calendar, not twelve equal months."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Thinking a sole source award needs no paper trail. SBIR Phase III and Other Transaction follow-on production skip competition only because earlier work was competed, and, for Other Transactions, the prototype succeeded. Keep that chain in the CRM."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Treating vehicle names as permanent. NIH's CIO-SP3 contracts sunset on 2026-10-29, and NASA's SEWP V takes new orders only through 2027-01-31. Check a vehicle's status before it goes into a capture plan."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "A contract vehicle is a contract already in place that agencies can order from, so they do not run a full competition for each purchase. The main kinds are the GSA Multiple Award Schedule (also called the Federal Supply Schedule), with commercial products and services in 12 categories; GWACs, pre-competed multiple-award IDIQs for IT, such as Alliant 3 and Polaris; agency IDIQs, such as the Navy's SeaPort-NxG or the Missile Defense Agency's SHIELD; and blanket purchase agreements (BPAs), which set terms for repeat orders, often under a schedule. SBIR Phase III lets an agency buy work that grows out of earlier Small Business Innovation Research awards without a new competition. Defense buyers can also go around the vehicles with Commercial Solutions Openings and Other Transactions."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Shift5's Revenue Operations Specialist posting names federal sales cycles, CRM workflows for government business, and tools such as GovWin and TechnoMile. Its case, take-home or team panel is likely to ask how you would track a federal opportunity from capture to award, including the contract vehicle and the prime or subcontract role. USAspending lists Shift5 on the Navy's SeaPort-NxG and the Missile Defense Agency's SHIELD IDIQs, and an Air Force F-16 data bus security order of about $9.6 million under an IDIQ that started on 2025-09-26, in the last week of the fiscal year. For Onebrief's BI analyst, the same calendar drives when orders and renewals arrive; \"Employer market: Onebrief\" tells that company's story."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step: from vehicle to order",
        "tier": "less",
        "ol": [
          "**Get on a vehicle.** A company wins a place on a schedule, a GWAC or an agency IDIQ, sometimes with a minimum order as small as $500, or teams with a prime that holds one.",
          "**Find the need.** A program office has a need and money in that fiscal year; notices and forecasts appear on SAM.gov and in tools such as GovWin.",
          "**Compete the order.** The contracting officer asks the vehicle's holders for quotes or proposals, a shorter step than a full competition.",
          "**Award and obligate.** The agency signs the task order and obligates money (commits it legally). Only now is there contract revenue to plan.",
          "**Fund the next period.** Options, new orders and renewals need money from the next appropriation, which is why the buyer's fiscal year and any continuing resolution shape the pipeline.",
          "**Watch the public record.** The award appears in SAM.gov (which replaced FPDS.gov) and USAspending, where competitors and analysts can see it."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, where the dollars land in the year",
        "tier": "less",
        "table": {
          "head": [
            "Fiscal year",
            "September share",
            "July to September share"
          ],
          "rows": [
            [
              "FY2024 ($740.5 billion)",
              "17.6%",
              "35.6%"
            ],
            [
              "FY2025 ($778.9 billion)",
              "19.1%",
              "37.3%"
            ],
            [
              "An even spread, to compare",
              "8.3%",
              "25.0%"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Using the ceiling as the deal size. SHIELD's $151 billion is shared by more than 2,400 holders; model the orders you can win.",
          "Ignoring the vehicle's end date. A vehicle that stops taking orders ends the pipeline on it, as CIO-SP3 did on 2026-10-29.",
          "Forecasting October like September. The new year often starts on a continuing resolution, so new awards stay slow until the full-year law passes.",
          "Leaving the buying path out of the CRM. Record the vehicle, the order type and the competition path (open, set aside for small business, or sole source), because each has its own timeline."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**Are the buying rules changing?** Yes. The overhaul of the federal buying rules (FAR) under Executive Order 14275 (2025-04-15) runs on agency deviations; proposed rules followed on 2026-06-23 and 2026-09-18, none final as of 2026-12-23.",
          "**Is the SBIR program still in force?** Yes. It was reauthorized on 2026-04-13 through 2031-09-30.",
          "**What happens to CIO-SP3 orders that run past 2028?** HHS orders end by 2028-12-31, and GSA takes over other agencies' orders that run longer."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: reading the September numbers",
        "tier": "less",
        "p": "If spending were even, each month would hold about 8 percent of the year. September alone held about 19 percent of FY2025 contract obligations (figures from USAspending's monthly contract totals, read 2026-12-23). Part of the reason is the budget law itself: an agency may sign a contract for severable services (work delivered over time, such as support) that starts in one fiscal year and ends in the next, if it lasts no more than one year, and pay for all of it with the first year's money. So many 12-month periods start in September. October to December then starts slowly, often under a continuing resolution, as \"Public sector in 2025 and 2026: shutdowns, cuts, new rules\" explains for 2026 and 2027."
      },
      {
        "part": "deep",
        "h": "Deep dive: the posting's tools",
        "tier": "less",
        "p": "Shift5's posting also names TechnoMile, which describes itself as a government contracting platform that joins CRM, contract management, opportunity data and industrial security, and Usul, which describes itself as an AI platform for winning defense and government contracts. GovWin, SAM.gov, FPDS and USAspending are in \"Federal market data: SAM.gov, FPDS, USAspending and GovWin\"."
      }
    ],
    "check": [
      {
        "q": "Does a place on a multiple-award IDIQ bring revenue by itself?",
        "a": "No. It is a license to compete. Money comes with task orders won under it, and the guaranteed minimum can be as small as $500."
      },
      {
        "q": "About what share of FY2025 federal contract dollars was obligated in September, and from July to September?",
        "a": "About 19 percent in September alone and 37 percent from July to September, against about 8 and 25 percent if spending were even."
      },
      {
        "q": "Why check a vehicle's status before it goes into a 2027 capture plan?",
        "a": "Vehicles end: NIH's CIO-SP3 family sunset on 2026-10-29, and NASA's SEWP V takes new orders only through 2027-01-31."
      }
    ],
    "sources": [
      {
        "title": "GSA: Multiple Award Schedule",
        "url": "https://www.gsa.gov/buy-through-us/purchasing-programs/multiple-award-schedule",
        "why": "What MAS is, fair and reasonable prices, buyers at every level, 12 categories (read 2026-12-23)."
      },
      {
        "title": "GSA: Governmentwide Acquisition Contracts (updated November 10, 2026)",
        "url": "https://www.gsa.gov/technology/it-contract-vehicles-and-purchasing-programs/gwacs",
        "why": "GWACs as pre-competed multiple-award IDIQs for IT, and the current list (read 2026-12-23)."
      },
      {
        "title": "NITAAC: program sunset timeline (September 25, 2026)",
        "url": "https://nitaac.nih.gov/resources/news/important-reminder-nitaac-program-sunset-timeline",
        "why": "CIO-SP3 family sunset on October 29, 2026, orders end by December 31, 2028, GSA for non-HHS orders (read 2026-12-23)."
      },
      {
        "title": "NASA SEWP: home page",
        "url": "https://www.sewp.nasa.gov/",
        "why": "SEWP VI launched in November 2026; SEWP V takes new orders through January 31, 2027 (read 2026-12-23)."
      },
      {
        "title": "Executive Order 14240, Consolidating Procurement (Federal Register)",
        "url": "https://www.federalregister.gov/documents/2025/03/25/2025-05197/eliminating-waste-and-saving-taxpayer-dollars-by-consolidating-procurement",
        "why": "GSA as executive agent for governmentwide IT acquisition contracts (read 2026-12-23)."
      },
      {
        "title": "Executive Order 14275, Restoring Common Sense to Federal Procurement (Federal Register)",
        "url": "https://www.federalregister.gov/documents/2025/04/18/2025-06839/restoring-common-sense-to-federal-procurement",
        "why": "The FAR overhaul, with deviations until final rules (read 2026-12-23)."
      },
      {
        "title": "Federal Register: FAR overhaul proposed rule for Parts 16, 17 and 35, September 18, 2026",
        "url": "https://www.federalregister.gov/documents/2026/09/18/2026-19160/federal-acquisition-regulation-revolutionary-federal-acquisition-regulation-overhaul-parts-16-17-and",
        "why": "Formal proposed rules; a search of final rules in 48 CFR since June 2026 found none for the overhaul (read 2026-12-23)."
      },
      {
        "title": "Secretary of Defense memo, Directing Modern Software Acquisition to Maximize Lethality, March 6, 2025 (PDF)",
        "url": "https://arpa-h.gov/sites/default/files/2025-03/DoD%20-%20Acqusition%20Preference%20for%20OTs%20and%20CSOs%20-%203-6-2025.pdf",
        "why": "Commercial Solutions Openings and Other Transactions as the default for software pathway buys (read 2026-12-23)."
      },
      {
        "title": "15 U.S.C. 638: SBIR and STTR (Cornell LII)",
        "url": "https://www.law.cornell.edu/uscode/text/15/638",
        "why": "Phase III defined, sole source Phase III awards without further justification, program end date September 30, 2031 (read 2026-12-23)."
      },
      {
        "title": "SBA: news release on SBIR and STTR reauthorization, April 13, 2026",
        "url": "https://legacy.sba.gov/article/2026/04/13/administrator-loeffler-applauds-sbir-sttr-reauthorization",
        "why": "Reauthorization through September 30, 2031 (read 2026-12-23)."
      },
      {
        "title": "Missile Defense Agency: SHIELD IDIQ",
        "url": "https://www.mda.mil/business/shield-idiq.html",
        "why": "A $151 billion multiple-award IDIQ with more than 2,400 holders (read 2026-12-23)."
      },
      {
        "title": "USAspending API: spending over time endpoint",
        "url": "https://github.com/fedspendingtransparency/usaspending-api/blob/master/usaspending_api/api_contracts/contracts/v2/search/spending_over_time.md",
        "why": "Monthly contract obligations for FY2024 and FY2025, from which the September and July to September shares were computed (read 2026-12-23)."
      },
      {
        "title": "41 U.S.C. 3902: severable services contracts across fiscal years (Cornell LII)",
        "url": "https://www.law.cornell.edu/uscode/text/41/3902",
        "why": "Contracts of up to one year that cross fiscal years, paid from the first year's money (read 2026-12-23)."
      },
      {
        "title": "Shift5: Revenue Operations Specialist posting",
        "url": "https://job-boards.greenhouse.io/shift5/jobs/6261970004",
        "why": "Federal sales cycles, CRM workflows for government business, GovWin, TechnoMile and Usul (read 2026-12-23)."
      },
      {
        "title": "USAspending: Shift5 F-16 data bus security order",
        "url": "https://www.usaspending.gov/award/CONT_AWD_FA823225FB256_9700_FA823225DB011_9700/",
        "why": "About $9.6 million under an Air Force IDIQ, starting September 26, 2025 (read 2026-12-23)."
      },
      {
        "title": "USAspending: Shift5 SHIELD IDIQ award",
        "url": "https://www.usaspending.gov/award/CONT_IDV_HQ085926DF845_9700/",
        "why": "Ordering from December 29, 2025 to December 28, 2035, with full and open competition (read 2026-12-23)."
      },
      {
        "title": "USAspending: Shift5 SeaPort-NxG IDIQ award",
        "url": "https://www.usaspending.gov/award/CONT_IDV_N0017825D7816_9700/",
        "why": "Shift5's place on the Navy's SeaPort-NxG vehicle, with a $500 minimum order (read 2026-12-23)."
      },
      {
        "title": "TechnoMile: home page",
        "url": "https://www.technomile.com/",
        "why": "How TechnoMile describes its platform (read 2026-12-23)."
      },
      {
        "title": "Y Combinator: Usul",
        "url": "https://www.ycombinator.com/companies/usul",
        "why": "How Usul describes itself (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-fed-revenue",
    "title": "Government orders as revenue: options, funding, ARR and renewals",
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    },
    "topics": [
      "public-sector",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Turn federal orders into ARR and renewal dates: base and option periods, obligated against potential value, short orders, and why two ARR reports disagree.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "How do you turn federal orders into ARR and renewal dates?",
        "tier": "more",
        "p": "Each federal order runs for set dates, its period of performance, often a 12-month base plus options the government may buy, and has an obligated amount, the money legally committed. ARR (annual recurring revenue) comes from obligated, active periods: annualize each order and add an option only once it is exercised. Renewals fall on those end dates; they bunch around September and often leave gaps of days, so set a grace period before calling churn."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "**Three values per award:** obligated (committed by the agency), current award amount (base plus exercised options) and potential award amount (base plus all options); USAspending shows each.",
          "**Options are not revenue yet:** the government may decline them, so a 12-month base with one 12-month option is one year of ARR until the option is exercised.",
          "**Orders come in odd lengths:** a 1-month or 5-month order may bridge a gap or line up dates with the fiscal year, so annualize by days and flag short orders instead of treating each as lasting ARR.",
          "**Renewals follow the buyer's calendar:** a new order often starts days after the old one ends, so a rule that one lapsed day means churn overstates churn; set a grace period, such as 30 days, and write it down.",
          "**One definition, in the metrics catalog:** which orders count, how to annualize, the grace period, and how ARR ties to the revenue Finance recognizes."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**Is an IDIQ award ARR?** No. The IDIQ sets the ordering period and the ceiling; only task or delivery orders with obligated money become ARR.",
          "**When does an exercised option enter ARR?** When the government signs the change that exercises it and obligates the money, from the date the option period starts.",
          "**How do you annualize a 5-month order of $400,000?** From 2026-01-01 to 2026-05-31 is 151 days: $400,000 divided by 151, times 365, is about $967,000. Flag it as a possible bridge between longer orders.",
          "**Why do bookings and ARR differ?** Bookings count the order value when signed, such as a two-year order of $2.4 million; ARR counts the yearly rate of what is active, $1.2 million for that order.",
          "**Which ARR report does Finance sign?** Ask. Finance recognizes revenue under accounting rules, often month by month; ARR is a management number, so its definition and its owner belong in the metrics catalog."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Counting the potential award amount as ARR. Options are the government's choice. ARR comes from obligated, active periods; potential value belongs in a separate pipeline or backlog view."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Calling a short gap churn. A customer's new order often starts days after the old one ends, on a new contract number; without a grace period, that shows as churn plus new ARR. \"Employer market: Onebrief\" has a case."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Booking a multi-year order as one year of ARR. A $2.4 million order for two years is $1.2 million of ARR, not $2.4 million, even when the whole amount is obligated on day one."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "Selling software to government means selling through contracts with fixed periods. Each award has a period of performance (the dates the service runs), often a base period and options, which are extra periods the government may choose to buy on agreed terms. USAspending shows three amounts: the obligated amount, money the agency has legally committed; the current award amount, base plus exercised options; and the potential award amount, base plus all options. Its example: a $10 million base with three option years of $1 million each has a potential award amount of $13 million. An IDIQ adds a layer: the award sets an ordering period and a ceiling, and money arrives only with each order. ARR is the company's own yearly rate for active subscriptions, so the company must decide how each of these maps to it."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Onebrief's Business Intelligence Analyst posting asks for a metrics catalog, ARR and retention measures, and reconciling operating data with financial reporting. Its finance, product and sales talks are likely to ask why two reports show different ARR for one quarter, with follow-ups on booked against recognized revenue, contract start and end dates, and multi-year orders. Its revenue arrives as government orders, so the answer needs these rules; \"Employer market: Onebrief\" shows its real orders. Shift5's pipeline dashboard and forecast need the same definitions for federal deals."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step: from order to ARR",
        "tier": "less",
        "ol": [
          "**Load every order.** One row per order or option period: order ID, parent IDIQ if any, customer (command or agency), product and license count, start date, end date, obligated amount.",
          "**Keep only subscription lines.** Split out one-time items such as training or setup, which are revenue but not recurring.",
          "**Annualize each active line.** Obligated amount divided by the days in its period (counting the first and last day), times 365. A one-year order of $1.2 million is $1.2 million of ARR; a two-year order of $2.4 million is also $1.2 million a year.",
          "**Add options only when exercised.** An unexercised option stays in a pipeline or backlog view, with its date and the chance it is exercised.",
          "**Match renewals.** Link each new order to the one it replaces (same customer and product). If it starts within the grace period, it is a renewal, with expansion or contraction for any difference.",
          "**Reconcile with Finance.** For hosted subscriptions, a month's recognized revenue should equal each active line's daily rate times its days, plus one-time items. Licenses the customer runs itself may be recognized up front, so explain each difference."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, four orders as ARR lines (made-up numbers)",
        "tier": "less",
        "table": {
          "head": [
            "Order",
            "Period",
            "Obligated",
            "ARR line"
          ],
          "rows": [
            [
              "One-year licenses",
              "2026-01-15 to 2027-01-14",
              "$1.2 million",
              "$1.2 million while active"
            ],
            [
              "Two-year licenses",
              "2025-10-01 to 2027-09-30",
              "$2.4 million",
              "$1.2 million a year"
            ],
            [
              "Short order",
              "2026-01-01 to 2026-05-31, 151 days",
              "$0.4 million",
              "About $0.97 million annualized; flag as short"
            ],
            [
              "Base year with an option year",
              "2026-10-01 to 2027-09-30, option to 2028-09-30",
              "$0.8 million",
              "$0.8 million; the option is not counted yet"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Using the signed date as the start. Use the period of performance start; an order signed in September may start later.",
          "Mixing fiscal and calendar years. Government buyers think in October to September years; the company may report by calendar year. Label every chart.",
          "Calling every smaller renewal churn. A smaller renewal is contraction, a bigger one is expansion; keep both apart from customers who left.",
          "Ignoring deobligations. An agency can lower the obligated amount later, so refresh orders from the source instead of the first award notice.",
          "Leaving the definition in someone's head. Put the rules, the grace period and the owner in the metrics catalog, with the date each rule changed."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**What does a continuing resolution do to renewals?** The agency has money for only part of the year, so a renewal may come late or for a shorter period; in a shutdown, options generally cannot be exercised.",
          "**How does backlog differ from ARR?** Backlog is signed work not yet delivered, funded or not; ARR is the yearly rate of what is active now. \"Public sector money: taxes, budgets and contracts\" covers backlog."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: why two ARR reports disagree",
        "tier": "less",
        "table": {
          "head": [
            "Cause",
            "Report A",
            "Report B"
          ],
          "rows": [
            [
              "Bookings against ARR",
              "Counts the $2.4 million two-year order",
              "Counts $1.2 million a year"
            ],
            [
              "Options",
              "Counts potential value with options",
              "Counts obligated periods only"
            ],
            [
              "Gaps",
              "Drops a customer for a 9-day gap",
              "Keeps it with a 30-day grace period"
            ],
            [
              "Dates",
              "Uses the signed date",
              "Uses the period of performance start"
            ],
            [
              "Short orders",
              "Annualizes a 1-month order as lasting",
              "Flags it as a bridge"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "What three amounts does USAspending show for a contract award, and which one feeds ARR?",
        "a": "Obligated (money committed), current (base plus exercised options) and potential (base plus all options). ARR uses the obligated amounts of active periods."
      },
      {
        "q": "How do you annualize an order that does not run exactly one year?",
        "a": "Divide the obligated amount by the days in its period, counting both ends, then multiply by 365. Flag short orders as possible bridges."
      },
      {
        "q": "Why might two ARR reports disagree for the same quarter?",
        "a": "One may count bookings or potential value, use signed dates instead of period start dates, count a short order as lasting, or treat a short gap as churn."
      }
    ],
    "sources": [
      {
        "title": "USAspending glossary: Current Award Amount",
        "url": "https://www.usaspending.gov/?glossary=current-award-amount",
        "why": "Base plus exercised options (read 2026-12-23)."
      },
      {
        "title": "USAspending glossary: Potential Award Amount",
        "url": "https://www.usaspending.gov/?glossary=potential-award-amount",
        "why": "Base plus all options, with the $10 million and three option years example (read 2026-12-23)."
      },
      {
        "title": "USAspending glossary: Obligation",
        "url": "https://www.usaspending.gov/?glossary=obligation",
        "why": "What an obligation is, and the related outlay and deobligation entries (read 2026-12-23)."
      },
      {
        "title": "USAspending glossary: Period of Performance Potential End Date",
        "url": "https://www.usaspending.gov/?glossary=period-of-performance-potential-end-date",
        "why": "The end date if every option is exercised (read 2026-12-23)."
      },
      {
        "title": "Onebrief: Business Intelligence Analyst posting",
        "url": "https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f",
        "why": "Metrics catalog, ARR and retention, reconciling operating data with financial reporting (read 2026-12-23)."
      },
      {
        "title": "Microsoft: annual report 2026, Note 1 on revenue",
        "url": "https://www.microsoft.com/investor/reports/ar26/index.html",
        "why": "Cloud subscriptions are recognized evenly over the contract; distinct on-premises licenses when the software is made available. An example of the rule, not Onebrief's own policy (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-sh-tms",
    "title": "Freight records: tender, rating, invoice and audit exceptions",
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "topics": [
      "shipping",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Say how one shipment's records join from tender to payment in a TMS and at a freight audit and payment provider, and how audit exceptions and accruals work.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "tier": "more",
        "ask": "How does freight audit and payment work, and how would you accrue freight that has not been billed yet?",
        "p": "A TMS (transportation management system) holds each shipment's record, from the tender and contract rate to the carrier's invoice. A freight audit and payment provider matches each invoice to its shipment, checks every charge line against the expected cost within a tolerance, and pays what passes; the rest become audit exceptions. At month end, delivered freight with no approved invoice is accrued at its expected cost; the accrual is reversed once the invoice is approved."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "The records join on four IDs: your shipment or load ID, the carrier's PRO number, the bill of lading number and the carrier's invoice number.",
          "Rating prices a shipment from the contract in force on the ship date (the lane rate, that week's fuel surcharge and the agreed accessorials) and stores the result as the expected cost before the carrier bills.",
          "A tender has its own life: offered (EDI 204), accepted or declined (EDI 990), or expired with no answer, and then offered to the next carrier in the routing guide or sent to the spot market.",
          "Audit compares each line of the carrier's invoice (EDI 210) with the expected cost of the same charge type, within a tolerance in percent and in dollars, and checks the total too.",
          "Exceptions are worked by type (no matching shipment, rate variance, an unapproved accessorial, a duplicate, a balance due bill), and each ends in approval, a short pay with a dispute, or a rejection."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**What is the difference between rating and auditing?** Rating sets the expected cost before the carrier bills. Auditing checks the carrier's bill against it.",
          "**How do you accrue freight that moved but is not billed?** Take the month's delivered shipments with no approved invoice, price them at rated cost plus the lane's usual accessorials, book that in the month, and reverse it on approval.",
          "**The exception rate doubled this month. Where do you look?** At the exception types first: more rate variances suggest a contract rate missing or stale in the TMS; more unmatched invoices suggest a new carrier or a changed key format.",
          "**What would a weekly exception report show?** Invoices received, approved automatically and held, by carrier and exception type; the dollars on hold and how old they are; and the disputes still open.",
          "**How would you talk about a TMS you have not used?** Name the records it must hold (shipment, tender, rate, status, invoice, audit result), the keys that join them and the checks on each; every TMS has them."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Saying the audit checks the invoice total. A total can match while one line is too high and another too low. Audit compares each charge line with the expected cost of the same type, and the total too."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Treating the tolerance as harmless. A 2 percent tolerance passed on every invoice adds up over a year. Set a percent and a dollar limit, apply the stricter, and watch how many invoices pass only because of it."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Paying a balance due bill as if it were new. It is a second bill for a shipment already paid, often after a reweigh or a late accessorial. Match it to the first payment and pay only the proven difference."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "The subject \"Freight cost analysis\" says which system holds which record: the ERP (the company's main system for orders and accounting), the TMS, and the freight audit and payment provider. It also shows how to clean and match the keys that join them. This section is about the records themselves. A shipment (some systems call it a load) is the center. Around it hang a tender and its answer, a rate and the expected cost it produced, status events, the bill of lading, the carrier's invoice with its charge lines, the audit result, the payment and the general ledger coding. A freight audit and payment provider, such as Cass Information Systems, takes in the invoices (by EDI where it can), audits them, pays the carriers, and sends cost allocation and accrual files back into the company's accounting system."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Legrand's Logistics Analyst posting asks for work with TMS, ERP, and freight audit and payment data, for accrual analysis and for triaging billing issues, and the hiring manager interview is where Legrand confirms technical skills. A likely question there is how to accrue freight that moved but is not billed yet. Nebius's Logistics Planning Specialist also works in a TMS. If you can name the records, the keys and the exception types, you can talk about data in a system you have never opened."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "Shipment: an order becomes a shipment in the TMS, with origin, destination, dates, weight, pieces and mode.",
          "Rating: the TMS prices it from the contract rates in force on the ship date and stores the expected cost by charge type: linehaul, fuel and planned accessorials.",
          "Tender: the TMS offers the load to the first carrier in the routing guide (EDI 204). The carrier accepts or declines (EDI 990); no answer in the set time counts as expired, and the load goes to the next carrier.",
          "Execution: status messages (EDI 214) add pickup and delivery times, and the PRO number and the bill of lading number join the record.",
          "Invoice: the carrier bills by EDI 210, through a portal or on paper. The audit provider matches the invoice to the shipment by PRO, bill of lading or shipment ID.",
          "Audit: each charge line is compared with the expected cost of the same type, within the tolerance (Oracle Transportation Management, for example, applies the stricter of a percent and a dollar limit, and treats a blank tolerance as an exact match), and the invoice is checked against earlier invoices for duplicates and balance due bills (second bills for shipments already paid).",
          "Decision: an invoice that passes is approved for payment; one that fails becomes an audit exception and ends in approval, a short pay with a dispute, or a rejection.",
          "Payment and accounting: approved invoices are paid on the next payment run, with remittance details (EDI 820 is the standard message for a payment order and remittance advice), and coded to general ledger accounts. Delivered shipments still without an approved invoice go into the month's accrual file."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, one invoice",
        "tier": "less",
        "table": {
          "head": [
            "Charge",
            "Expected",
            "Invoiced",
            "Audit result"
          ],
          "rows": [
            [
              "Linehaul",
              "$1,200.00",
              "$1,200.00",
              "Pass"
            ],
            [
              "Fuel surcharge",
              "$312.00",
              "$318.00",
              "Pass: $6 is under the $6.24 limit"
            ],
            [
              "Detention, 2 hours",
              "none planned",
              "$150.00",
              "Exception: accessorial not approved"
            ],
            [
              "Total",
              "$1,512.00",
              "$1,668.00",
              "Hold the invoice; research the $150"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, the tolerance and the accrual",
        "tier": "less",
        "p": "The rule is 2 percent or $25, whichever is stricter. 2 percent of $312 is $6.24, which is stricter than $25, so the $6 fuel difference passes. The detention line has no expected cost, so it fails until someone shows that the wait was approved, for example from the driver's arrival and departure times. Now say the load was delivered June 28 and the invoice is still held on June 30. June gets an accrual of $1,512, the expected cost. In July, when the invoice is approved at $1,668, the accrual is reversed and the invoice is booked, so July shows only the $156 difference."
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Comparing spend across months with the expected cost instead of the audited invoices.",
          "Matching invoices to shipments on keys that were never cleaned, and calling everything left over an exception.",
          "Fixing exceptions one by one when one missing contract rate causes hundreds of them.",
          "Leaving accruals unreversed, so the cost counts twice once the invoice is booked.",
          "Letting accruals with no invoice sit for months. Check whether the load was cancelled, billed to another account, or is about to be billed late."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**Why not report freight spend from the TMS expected cost?** The invoice can add accessorials or a reweigh, or carry errors. Spend comes from the audited invoices, and the gap between the two is what the audit finds."
        ]
      }
    ],
    "check": [
      {
        "q": "Which four IDs join a shipment's records across the TMS, the audit provider and the carrier?",
        "a": "The shipment or load ID, the carrier's PRO number, the bill of lading number and the carrier's invoice number."
      },
      {
        "q": "Which EDI messages carry the tender, the carrier's answer, shipment status messages and the invoice?",
        "a": "EDI 204 offers the load, EDI 990 accepts or declines it, EDI 214 reports status, and EDI 210 is the carrier's invoice."
      },
      {
        "q": "What happens to an accrual for delivered, unbilled freight once the invoice is approved?",
        "a": "It is reversed and the approved invoice is booked, so the later month shows only the difference between the invoice and the accrued expected cost."
      }
    ],
    "sources": [
      {
        "title": "EDI transaction sets 204, 210, 211, 214, 820 and 990 (x12.org)",
        "url": "https://x12.org/products/transaction-sets",
        "why": "Names and purposes of the load tender, the response to a load tender, the shipment status message, the freight invoice and the remittance advice (read 2026-12-23)."
      },
      {
        "title": "Oracle Transportation Management: Invoice Approve Rule Manager",
        "url": "https://docs.oracle.com/en/cloud/saas/transportation/26b/otmol/settlement/auto_approve_rule_mgr/new_auto_approve_rule.htm",
        "why": "Invoice compared with the matched shipment at header and line level by cost type; percent and amount tolerances, the more restrictive one used; a blank tolerance means an exact match (read 2026-12-23)."
      },
      {
        "title": "Cass Information Systems: Freight Invoice Management",
        "url": "https://www.cassinfo.com/freight-audit-payment/services/freight-invoice-management/",
        "why": "What a freight audit and payment provider does: receives invoices (goal EDI), audits charges and duplicates, handles balance dues and corrected invoices, works exceptions, allocates costs, sends accrual files and pays carriers (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-sh-track",
    "title": "Shipment tracking: events, ETAs, dock slots and RMA returns",
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "topics": [
      "shipping",
      "industry"
    ],
    "order": 96,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Say where tracking data comes from and how far to trust an ETA, what a data center needs before a truck arrives, and how a failed part goes back under an RMA.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "tier": "more",
        "ask": "How do you track inbound hardware shipments, and how do you know an ETA is still good?",
        "p": "Tracking data comes from carrier status messages (EDI 214) or APIs, driver apps and devices in trucks. A visibility platform such as Project44 turns them into standard events per stop and a predicted ETA (estimated time of arrival), recalculated as events arrive, so an ETA is only as fresh as its last event. Before a data center delivery, the planner confirms the date so the dock slot is booked and security gets the pre-arrival details."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "Project44 reports events per stop, such as `ARRIVAL_AT_STOP`, `DEPARTURE_FROM_STOP` and `DELIVERY`, and derives a state from them: scheduled, in transit, at stop, completed.",
          "Tracking can fail before the truck moves: with no carrier, no equipment identifier (a driver's phone, vehicle ID, plate or device ID) or no pickup appointment window, Project44 marks the shipment as needing action and tracking cannot start.",
          "Ask two things about any ETA: whether it is the carrier's plan or a prediction, and when it was last calculated.",
          "Data centers expect announced freight: Equinix, for example, wants an inbound shipment order at least 24 hours ahead and can reject large unannounced loads.",
          "An RMA (return merchandise authorization) with advance replacement means two shipments: the replacement goes out first, and the failed part must go back within the vendor's window, for example 10 days from receipt of the replacement under Dell's warranty."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**The ETA slipped two weeks past the date the site needs the hardware. What do you do?** Confirm the new date and cause with the forwarder, tell the project managers what it does to the install date, and consider sending the blocking parts by a faster mode.",
          "**What goes in a security pre-arrival notice?** What the site needs to admit the truck: the booked slot, carrier, PO and tracking numbers, pallet count, and driver and vehicle details if asked; each site sets its list.",
          "**Why keep RMA shipments apart from new orders?** They come from failures, not plans; they carry the failed unit's serial and RMA numbers; and they can run on two clocks: a service deadline and a return deadline.",
          "**A shipment shows delivered, but the site has no record of it. What do you check?** The proof of delivery and address, the dock log for that slot, and whether the delivered event was entered by hand; then open a carrier claim if it is lost.",
          "**How would you measure tracking quality?** Share of shipments where tracking started, share with a delivery event, age of the last event on open shipments, and ETA error: predicted time 24 hours out minus actual arrival."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Trusting an ETA because the screen shows one. An ETA based on a departure five hours ago says nothing about now. Check the times of the last event and last calculation, and call the carrier if they are old."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Taking a delivered status as proof. A status can be entered by hand or added from a later event. Proof of delivery (a signature, a photo or the site's receiving record) is what settles a dispute."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Booking the dock slot on the first ETA and forgetting it. When the date moves, rebook the slot and resend the pre-arrival details; some sites turn away a truck that comes outside its slot."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Closing an RMA when the replacement arrives. With advance replacement the failed part still has to go back, and a missed return is billed."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "Tracking means knowing where each shipment is, when it will arrive and what has gone wrong, early enough to act. It joins three kinds of data: events (picked up, departed, arrived, delivered), positions (from a driver's phone, an ELD or another device) and plans (appointment windows and promised dates). A visibility platform such as Project44 collects these from many carriers and modes and puts them in one format, and the TMS shows them on each shipment. For ocean freight the events come from the shipping line: gate in at the origin terminal, loaded, departed, transshipment, discharged, gate out."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Nebius's Logistics Planning Specialist posting asks for working knowledge of a TMS, Project44, Jira or similar tools. It asks for shipment tracking on lanes such as Taiwan to Europe and Taiwan to the US and for handing confirmed deliveries to Transport Coordination for slot booking and security pre-arrival information, and it counts RMA (failed hardware sent back) as a source of demand. Its card's likely questions (inferred from the posting) include an ETA that slips two weeks past the date a site needs the hardware. The subject \"Delivery and capacity forecasts\" covers the rolling forecast and the kinds of gaps; this section covers the data behind each shipment."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "Set up the shipment for tracking: the carrier, identifiers (PRO, bill of lading, container or air waybill number, or the truck's plate), every stop with a full address, and the appointment windows.",
          "Tracking starts: the platform connects to the carrier's API or EDI 214 feed, an ELD or telematics provider, or a driver app. A missing field shows as an exception instead.",
          "Events arrive per stop: arrival, departure, loading, unloading, delivery. Each carries a time and a place.",
          "The ETA is recalculated as events and positions come in, and each estimate records when it was calculated. For ocean shipments, Project44 needs an event at the previous stop before it calculates a stop's ETA.",
          "Exceptions are raised: tracking failed, idle for too long, late against the appointment, a missed flight or sailing, a customs hold.",
          "Before arrival at a data center: the planner confirms the date, Transport Coordination books the dock slot, and site security gets the pre-arrival details. Equinix, for example, asks at least 24 hours ahead for the carrier, tracking numbers, expected date, size, weight, number of boxes or pallets and the cage number.",
          "On arrival: the site receives against the PO and the ASN (advance ship notice, the list of what is in the shipment), checks serial numbers, notes damage before signing, and records proof of delivery.",
          "For a failed part: a support ticket with the vendor and a diagnosis come first; NVIDIA, for example, starts an RMA only after its engineer confirms the entitlement and the need. The vendor gives an RMA number and ships the replacement (first, under advance replacement), and the failed part goes back with the RMA number, sometimes for failure analysis."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, an ETA that goes stale",
        "tier": "less",
        "table": {
          "head": [
            "Time",
            "Event",
            "ETA shown",
            "What it means"
          ],
          "rows": [
            [
              "Mon 06:00",
              "Flight landed in Chicago",
              "Wed 14:00",
              "Customs and the truck are still ahead"
            ],
            [
              "Tue 16:00",
              "Customs released",
              "Wed 14:00",
              "On plan"
            ],
            [
              "Wed 07:00",
              "Truck departed, 7 hours to drive",
              "Wed 14:00",
              "On plan for the 14:00 slot"
            ],
            [
              "Wed 12:00",
              "No event since 07:00",
              "Wed 14:00",
              "Stale: call the carrier now"
            ],
            [
              "Wed 12:20",
              "Carrier: breakdown, new time",
              "Thu 09:00",
              "Rebook the slot, resend pre-arrival, tell the project manager"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Keeping one date column. Keep the promised date, the predicted ETA and the actual arrival apart, or nobody can measure lateness.",
          "Measuring on-time delivery against the latest ETA. Measure it against the promised date or the date the site needed, or every late shipment looks on time.",
          "Reporting only tracked shipments. A shipment whose tracking never started is the riskiest one.",
          "Shipping to a data center without the inbound order, or without its number on the label. Equinix, for example, asks for its shipment order number on the label and can reject unscheduled freight.",
          "Sending back a failed drive without following the data rules. Dell's warranty, for example, makes the customer responsible for removing confidential data; follow the company's policy, or use the vendor's media retention option if the contract has one."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**Where does an ETA come from?** From the carrier's schedule or driver, or predicted by the visibility platform from position, distance and stop history. Treat a predicted ETA with an old calculation time as unknown."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: Project44 truckload events and exceptions",
        "tier": "less",
        "table": {
          "head": [
            "Name",
            "Kind",
            "What it tells you"
          ],
          "rows": [
            [
              "`TRACKING_START`",
              "Event",
              "Tracking has begun"
            ],
            [
              "`ARRIVAL_AT_STOP`",
              "Event",
              "Arrived at a stop"
            ],
            [
              "`DEPARTURE_FROM_STOP`",
              "Event",
              "Left a stop; the state becomes in transit"
            ],
            [
              "`DELIVERY`",
              "Event",
              "Delivered at the final stop"
            ],
            [
              "`MISSING_EQUIPMENT_IDENTIFIER`",
              "Exception",
              "No phone, vehicle, plate or device ID was given"
            ],
            [
              "`MISSING_APPOINTMENT_WINDOWS`",
              "Exception",
              "No pickup window, so tracking will not start"
            ],
            [
              "`TRACKING_FAILED`",
              "Exception",
              "Tracking could not be started or kept"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: how fresh an ELD position is",
        "tier": "less",
        "p": "By the federal ELD rule (section 395.26 of Title 49), an ELD records the date, time, location, engine hours, miles and the driver, vehicle and carrier identity at each change of duty status, and once an hour while the truck moves. During personal use, location is kept only to about a 10-mile radius. So a position from an ELD feed can be up to an hour old with nothing wrong; a driver app or a tracking device may report more often."
      }
    ],
    "check": [
      {
        "q": "Which setup gaps stop Project44 from starting to track a truckload?",
        "a": "A missing equipment identifier (driver phone, vehicle ID, plate or device ID), no pickup appointment window, or no carrier; each puts the shipment in an action required state."
      },
      {
        "q": "Under advance replacement, which part ships first, and what must the customer do then?",
        "a": "The replacement ships first; the failed part must then go back within the vendor's window, for example 10 days from receipt under Dell's warranty."
      },
      {
        "q": "How far ahead does Equinix want an inbound shipment order, and what can happen without one?",
        "a": "At least 24 hours ahead; large unannounced loads can be rejected."
      }
    ],
    "sources": [
      {
        "title": "project44 Developer Portal: FTL Visibility Guide for Shippers, Appendix",
        "url": "https://developers.project44.com/guides/shippers/visibility/ftl/appendix",
        "why": "Truckload event types, exception types (missing carrier, equipment identifier, appointment windows, tracking failed) and the states derived from events (read 2026-12-23)."
      },
      {
        "title": "project44 Developer Portal: ETE ETA (ocean)",
        "url": "https://developers.project44.com/guides/shippers/visibility/ocean/ete-eta-ocean",
        "why": "A stop's ETA sits on its arrival event, records when it was last calculated, and needs an event at the previous stop (read 2026-12-23)."
      },
      {
        "title": "eCFR: 49 CFR 395.26, ELD data automatically recorded",
        "url": "https://www.ecfr.gov/current/title-49/section-395.26",
        "why": "What an ELD records, the hourly intermediate recording while moving, and the 10-mile radius in personal use (current to 2026-12-22; read 2026-12-23)."
      },
      {
        "title": "Equinix Docs: Inbound Shipments to an IBX",
        "url": "https://docs.equinix.com/smart-hands/shipping-receiving/sh-inbound-shipments/",
        "why": "Schedule at least 24 hours ahead, the order fields, the label, the limits for unannounced shipments, storage times and RMA boxes (read 2026-12-23)."
      },
      {
        "title": "Dell: Limited Hardware Warranty (Rev. 06072018)",
        "url": "https://www.dell.com/en-us/legal/lp/art-limited-hardware-warranties",
        "why": "Replacement shipped before the original returns, return within 10 days or a charge, the customer removes confidential data (read 2026-12-23)."
      },
      {
        "title": "NVIDIA Enterprise Support: Support Details",
        "url": "https://docs.nvidia.com/enterprise-support-and-services-user-guide/support-details",
        "why": "An RMA starts from a support case after troubleshooting; advanced RMA with next business day or 4-hour options; approval before the cutoff time (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-sh-lastmile",
    "title": "Last-mile delivery platforms: quotes, dispatch, courier events and proof of delivery",
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "topics": [
      "shipping",
      "industry"
    ],
    "order": 97,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Explain how a platform such as Nash turns a delivery request into a delivered package, and place a support ticket on the step where it broke.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "tier": "more",
        "ask": "How does an order move through a delivery platform like Nash, and where do support tickets come from?",
        "p": "A last-mile platform takes a delivery request (addresses, package, time window and requirements), gets quotes from many delivery providers, and dispatches the job to one, chosen by the merchant or by a dispatch strategy. The courier's status events come back in one standard list and go to the merchant as webhooks. Proof of delivery, such as a photo, signature or PIN, closes the job, and most tickets trace back to one of these steps."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "In Nash an order holds the request and its quotes, a dispatched order becomes a job, and each attempt with a provider is a task, so a reassignment starts a new task on the same job.",
          "A dispatch strategy picks the provider: lowest price, a preferred order, the best reliability score (completion, cancellation and on-time rates) or a tuned balance, within limits such as a maximum fee, allowed providers, vehicle size or delivery radius.",
          "Providers send different subsets of statuses, so Nash guarantees seven in order, from `created` to `dropoff_complete`, and infers a missing one from a later status, which says that a step happened but not when.",
          "Requirements filter providers: one that cannot meet photo or signature proof, an age check or a barcode scan gives no quote and appears in the failed quotes with the reason.",
          "Webhooks go out through Svix: any 2xx answer counts as delivered, a failing message gets up to eight tries in all over about 27.5 hours, and a 410 answer turns the endpoint off."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**An order has no courier. Where do you look first?** Read the quotes and failed quotes: no provider covers the address, the requirements ruled them out, or every quote is over the fee cap (`NO_ELIGIBLE_PROVIDERS` or `NO_VALID_QUOTES`).",
          "**Nash shows the webhook as delivered, but the merchant's order did not update. What do you check?** The endpoint's attempts and response codes, whether the merchant answered 2xx before saving, its signature check, and whether it drops repeated or out-of-order events.",
          "**Why did the merchant get the same status twice?** Retries can resend an event, and a reassigned delivery's new task sends assigned, en route and arrived again, so track events per task and skip repeats.",
          "**A customer says the order never came. What settles it?** The job's proof of delivery: the photo, signature, PIN entry or barcode scan, with its time, and the courier's location.",
          "**A provider cancels after arriving at the store. What happens?** With reassign on failure set, Nash gets fresh quotes from the remaining providers and dispatches the next best as a new task; without it, someone reassigns the job by hand."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Assuming webhooks arrive once and in order. They can repeat and come out of order. Store each event's ID, skip repeats, and keep the latest state by the event's time, not by when the message arrived."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Reading a time off an inferred status. If a provider never sends `dropoff_arrived`, Nash adds it when `dropoff_complete` arrives, so the two times are nearly the same. Do not measure the wait at the door from it."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Answering \"no courier\" with \"the provider is down\". A rule can cause it: a requirement nobody meets, a fee cap under every quote, or an address outside the zones. Read the failed quotes first."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Answering 200 before saving the event. Any 2xx marks the webhook delivered, so Nash will not retry if the save then fails. Save first, then answer."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "Last-mile delivery is the final leg, from a store, restaurant or warehouse to the customer's door, often within hours. A delivery orchestration platform such as Nash sits between the merchant and many delivery providers: on-demand networks such as Uber and Roadie, regional couriers, and the merchant's own drivers. The merchant connects once, by API, by CSV upload or through a store platform such as Shopify, and Nash says it connects to more than 250 delivery providers."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Nash's Technical Support Specialist handles tickets on configuration, error patterns, API and webhook problems and account-specific behavior, and its card's likely questions (inferred from the posting and Nash's documentation) include orders with no courier and webhooks marked delivered that the merchant never processed. Nash's own documentation lists the common errors: no eligible providers, no valid quotes, failed autodispatch and duplicate external IDs. If you know the lifecycle, you can place a ticket on the right step in a minute. The subject \"APIs: pages, limits, retries and webhooks\" covers retries and signatures in general."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "Order: the merchant sends pickup and dropoff addresses, contacts, package details, a time window and requirements, and Nash validates them.",
          "Quotes: eligible providers return a price and estimated pickup and dropoff times. Providers that fail a requirement appear in the failed quotes with an error code.",
          "Dispatch: the merchant selects a quote, or autodispatch lets the dispatch strategy choose. A strategy can dispatch at creation, a set number of minutes before pickup, or when the merchant calls autodispatch.",
          "Courier events: the provider assigns a driver and reports pickup en route, pickup arrived, pickup complete, dropoff en route, dropoff arrived and dropoff complete, or ends with a failure reason such as customer unavailable or address not found.",
          "Webhooks: each change goes to the merchant's endpoint as a full copy of the job as it stood after the change, signed through Svix so the merchant can verify it. Svix retries after network errors, 5xx errors and some 4xx errors such as 408, 409 and 429.",
          "Proof of delivery: a photo by default, or a signature, a PIN code sent to the customer by SMS, a barcode scan, or an ID or age check, as the order requires.",
          "Recovery: if the provider cancels or runs late, the strategy can reassign the job to the next best provider as a new task."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, four tickets",
        "tier": "less",
        "table": {
          "head": [
            "Ticket",
            "First check",
            "Likely cause",
            "Next step"
          ],
          "rows": [
            [
              "No courier on an order",
              "The failed quotes",
              "An age check no provider meets, or the fee cap",
              "Raise the cap or add a provider that meets it"
            ],
            [
              "Two orders after a timeout",
              "Orders with the same external ID",
              "The client retried the create call",
              "Cancel the extra one; retry with the upsert by external ID"
            ],
            [
              "Order not updated after a webhook",
              "Endpoint attempts and the merchant's log",
              "2xx sent, then the save failed",
              "Replay the event; save before answering"
            ],
            [
              "Customer says not delivered",
              "Proof of delivery on the job",
              "Wrong door, or a dispute",
              "Share the photo or PIN record; claim with the provider"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Judging providers by price alone. Nash's reliability score counts completion, cancellation and on-time rates.",
          "Building logic on a status some providers never send, such as `started`. Build on the seven guaranteed ones.",
          "Treating a cancelled task as a cancelled job. A reassignment cancels one task and starts another on the same job.",
          "Testing against production. Use the sandbox and its simulated fleets, so that no real courier is sent.",
          "Asking a merchant to paste an API key or a signing secret into a ticket. Work from the request ID, the job ID and the logs."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**How would you test a fix without a real courier?** Use Nash's sandbox environment, with a simulated fleet that steps a job through its statuses, or with the endpoint that moves a test delivery to a chosen status."
        ]
      }
    ],
    "check": [
      {
        "q": "In Nash, what are an order, a job and a task?",
        "a": "An order holds the request and its quotes, a dispatched order becomes a job, and each attempt with one provider is a task."
      },
      {
        "q": "Which webhook response does Svix count as delivered, and which one turns the endpoint off?",
        "a": "Any 2xx response counts as delivered, even if the merchant's save fails afterwards; a 410 turns the endpoint off."
      },
      {
        "q": "What does an inferred status tell you, and what does it not?",
        "a": "That a step happened, because a later status showed it; not when it happened, so its time cannot measure a wait."
      }
    ],
    "sources": [
      {
        "title": "Nash Docs: How Nash works",
        "url": "https://docs.usenash.com/reference/how-nash-works",
        "why": "Order, quotes, dispatch, job, the status lifecycle, 250+ providers, reassignment as a new task, proof of delivery (read 2026-12-23)."
      },
      {
        "title": "Nash Docs: Dispatch strategies",
        "url": "https://docs.usenash.com/reference/dispatch-strategies",
        "why": "Selection by lowest price, preferred order, reliability or a balance; filters, fee caps, timing, fallbacks and autodispatch (read 2026-12-23)."
      },
      {
        "title": "Nash Docs: Delivery status",
        "url": "https://docs.usenash.com/reference/delivery-status",
        "why": "The normalized statuses, the terminal ones, the guaranteed order of seven and inferred statuses (read 2026-12-23)."
      },
      {
        "title": "Nash Docs: Order requirements",
        "url": "https://docs.usenash.com/api-reference/order/order-requirements",
        "why": "Photo, signature, PIN code, barcode and age checks; photo proof by default; providers that cannot meet a requirement appear in failed quotes (read 2026-12-23)."
      },
      {
        "title": "Nash Docs: Webhooks",
        "url": "https://docs.usenash.com/reference/webhooks",
        "why": "Svix signing, the retry schedule of eight tries over about 27.5 hours, 2xx as delivered, 410 disables, replay, payloads as snapshots (read 2026-12-23)."
      },
      {
        "title": "Nash Docs: API errors",
        "url": "https://docs.usenash.com/reference/errors",
        "why": "NO_ELIGIBLE_PROVIDERS, NO_VALID_QUOTES, AUTODISPATCH_FAILURE and ORDER_DUPLICATE_EXTERNAL_ID (read 2026-12-23)."
      },
      {
        "title": "Nash Docs: Report delivery state",
        "url": "https://docs.usenash.com/fleet/report-delivery-state",
        "why": "Failure codes such as customer unavailable and address not found, proof of delivery artifacts, and the fleet simulators for testing (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-tr-suppliers",
    "title": "Supplier risk: sub-tier suppliers, forced labor, sanctions and screening",
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "more",
      "dc-capacity": "more"
    },
    "topics": [
      "shipping",
      "industry"
    ],
    "order": 98,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Explain suppliers past the first tier, the US forced labor import rules, the main sanctions and export lists, and how a screening match is worked.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "tier": "more",
        "ask": "What is sub-tier supplier risk, and how would you screen suppliers for forced labor and sanctions?",
        "p": "Tier 1 suppliers sell to you directly; sub-tier suppliers sell to your suppliers, and much forced labor and sanctions risk sits there, beyond your contracts. Under the Uyghur Forced Labor Prevention Act (UFLPA), goods made wholly or partly in Xinjiang, or by an entity on the UFLPA Entity List, are presumed barred from US import. Screening checks every party and its owners against lists such as OFAC's SDN List and the BIS Entity List."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "Two ways out of a UFLPA hold: an applicability review shows by tracing that the law does not cover the goods, while an exception, for goods it does cover, needs clear and convincing evidence of no forced labor.",
          "A withhold release order (WRO), the older tool under the Tariff Act's ban on forced labor goods, lets CBP hold goods from a named producer or place; the importer can export or destroy them, or prove within 3 months that no forced labor was used.",
          "Under OFAC's 50 Percent Rule, a company owned 50 percent or more in total, directly or indirectly, by blocked persons is blocked even if no list names it, and control without that ownership does not count.",
          "BIS's own 50 percent rule for the Entity List, the Affiliates rule of September 29, 2025, is suspended until January 10, 2027 (as of December 2026).",
          "The Consolidated Screening List on trade.gov searches 13 lists from Commerce, State and Treasury at once with fuzzy name matching, but only the official list confirms a match."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**What is a sub-tier supplier, and how do you find one?** A supplier of your supplier, with no contract with you; you find it through bills of materials, supplier surveys, shipping and customs records, and ownership data.",
          "**The tier 1 supplier is clean, but its polysilicon may come from Xinjiang. Does UFLPA apply?** Yes: the presumption covers goods made wholly or in part there, so one input deep in the chain is enough.",
          "**What does an importer send after a UFLPA hold?** For an applicability review, documents tracing each tier to raw materials, with no input from Xinjiang or a listed entity. It can also export or destroy the goods.",
          "**A screening hit shows a similar name. What do you do?** Compare more identifiers with the official entry (address, country, registration number, owners); clear it in writing if they differ, and hold and escalate if it may be the same party.",
          "**What does Exiger do here?** It maps suppliers past tier 1 with its own data and screens them for forced labor, sanctions and ownership risk; in January 2026 it launched forcedlabor.ai, a free lookup tool."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Saying UFLPA covers only goods shipped from Xinjiang. It covers goods made wholly or in part there, wherever they are finished, and goods made by any entity on the UFLPA Entity List."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Clearing a supplier because the SDN List does not name it. Under OFAC's 50 Percent Rule, a company owned 50 percent or more by blocked persons is blocked too. Check the owners."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Blocking every fuzzy match. Most hits are other parties with similar names. Clear them with identifiers and a written reason, so that the same hit does not come back every week."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Mixing up the two entity lists. The UFLPA Entity List is a DHS list about imports made with forced labor; the BIS Entity List is a Commerce list about exports of items under the EAR (Export Administration Regulations)."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "Supplier risk work answers three questions about each supplier and the suppliers behind it: who they really are (names, addresses, owners), where the goods come from (each input back to the raw material), and whether any party is on a list that bars or limits the deal. Exiger describes supply chain mapping as following those relationships down to the fourth, fifth or nth tier. The lists come from different agencies and do different things, so a hit on one list does not tell you what another list says. For UFLPA the bar is high: an exception needs clear and convincing evidence, and CBP must report each one to Congress, and make it public, within 30 days."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Exiger sells an AI platform for supply chain, procurement, trade compliance and third-party risk, and its technical account management role works with clients whose data and questions use these words: sub-tier suppliers, forced labor screening, UFLPA. Candidate reports for other Exiger roles describe a phone screen that asks about industry knowledge, and its posting calls Exiger a two-time Leader in Gartner's Magic Quadrant for Supplier Risk Management. TTM Technologies' Procurement Buyer posting requires compliance with ITAR, EAR and OFAC, and Nebius's planning posting lists freight, customs and trade compliance as a bonus. The subject \"Security and identity\" explains third-party risk in general."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "Collect the parties: the supplier, its owners, its plants, and its own suppliers as far down as the data goes.",
          "Screen every name and address against the lists: the SDN List and the other OFAC lists, the BIS Entity List and the other export lists (the Consolidated Screening List holds them), the UFLPA Entity List, and CBP's withhold release orders and findings.",
          "Score the hits: fuzzy matching finds similar spellings and gives each one a score.",
          "Review each hit with more identifiers: address, country, registration number, ownership.",
          "Decide and record: clear a false match with the reason; on a true one, stop the deal or send it for a license or a legal review; escalate an unclear one.",
          "Add up ownership: count the direct and indirect shares of blocked owners for the 50 percent rule.",
          "Screen again when the lists or the supplier's data change. DHS last added entities to the UFLPA Entity List effective October 29, 2026."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, the 50 Percent Rule",
        "tier": "less",
        "table": {
          "head": [
            "Owner of Supplier X",
            "Share of X",
            "Blocked?",
            "Counts"
          ],
          "rows": [
            [
              "Person A, on the SDN List",
              "30%",
              "Yes",
              "30%"
            ],
            [
              "Company B, 60% owned by A",
              "25%",
              "Yes, by the rule",
              "25%"
            ],
            [
              "Company C, 25% owned by A",
              "45%",
              "No",
              "0%"
            ],
            [
              "Blocked ownership of X",
              "",
              "",
              "55%: X is blocked"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, why the numbers add up",
        "tier": "less",
        "p": "Company B is blocked itself, because A owns 60 percent of it, so B's 25 percent share of X counts in full. Company C is not blocked, because A owns only 25 percent of it, so none of C's share counts; OFAC's own examples work the same way. 30 plus 25 is 55 percent, so Supplier X is blocked although it is on no list. If A also sat on C's board, the answer would not change, because the rule counts ownership, not control."
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Screening only at onboarding. Lists change every few weeks; screen again on each change and on a schedule.",
          "Screening the supplier's name only. Screen its owners, plants and addresses too.",
          "Taking a supplier's signed statement as UFLPA proof. CBP asks for documents that trace the goods back to raw materials, not a statement.",
          "Clearing a hit without writing down why. An auditor or a regulator will ask.",
          "Thinking forced labor bans are only American. USTR's July 28, 2026 notice found that Canada, Ecuador, the European Union, Indonesia, Mexico and Pakistan have such import bans but do not enforce them well (the EU's applies only from December 14, 2027), and since July 24, 2026 the US has charged Section 301 tariffs on most goods from all 60 economies it investigated, none of which both has and enforces such a ban."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**Why do owners matter so much?** OFAC's 50 Percent Rule blocks companies that no list names, so you need the owners and their shares, not only the supplier's name."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: which list does what",
        "tier": "less",
        "table": {
          "head": [
            "List",
            "Kept by",
            "What it does"
          ],
          "rows": [
            [
              "SDN List (Specially Designated Nationals)",
              "Treasury, OFAC",
              "Blocks property; US persons may not deal with listed parties"
            ],
            [
              "Entity List",
              "Commerce, BIS",
              "License needed for items under the EAR, mostly reviewed with a presumption of denial"
            ],
            [
              "UFLPA Entity List",
              "DHS, for the Forced Labor Enforcement Task Force",
              "Goods made by listed entities are presumed barred from import"
            ],
            [
              "WROs and findings",
              "CBP",
              "A WRO holds goods from a named producer or place; after a finding, the goods can be seized"
            ],
            [
              "Consolidated Screening List",
              "trade.gov (Commerce)",
              "One search across 13 export screening lists"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "Under UFLPA, who must prove what, and to which standard?",
        "a": "The importer of record must show by clear and convincing evidence that the goods were not made with forced labor, after following the guidance and answering CBP fully."
      },
      {
        "q": "What does a withhold release order let CBP do, and what can the importer do?",
        "a": "CBP holds goods from a named producer or place; the importer can export or destroy them, or prove within 3 months that no forced labor was used."
      },
      {
        "q": "How many lists does the Consolidated Screening List search, and does a hit prove a match?",
        "a": "13 lists from Commerce, State and Treasury; a hit is only a possible match until more identifiers confirm it against the official list."
      }
    ],
    "sources": [
      {
        "title": "Public Law 117-78, Uyghur Forced Labor Prevention Act (govinfo)",
        "url": "https://www.govinfo.gov/content/pkg/PLAW-117publ78/html/PLAW-117publ78.htm",
        "why": "Section 3: the rebuttable presumption, the exception (guidance, complete answers, clear and convincing evidence) and the report to Congress within 30 days (read 2026-12-23)."
      },
      {
        "title": "CBP: Uyghur Forced Labor Prevention Act",
        "url": "https://www.cbp.gov/trade/forced-labor/UFLPA",
        "why": "How CBP applies the presumption, the evidence standard, and the UFLPA attachment to the notice of detention (page last modified 2026-09-14; read 2026-12-23)."
      },
      {
        "title": "DHS: UFLPA Entity List",
        "url": "https://www.dhs.gov/uflpa-entity-list",
        "why": "The lists by statute section and the newest additions effective October 29, 2026 (page updated 2026-10-28; read 2026-12-23)."
      },
      {
        "title": "eCFR: 19 CFR 12.43, proof of admissibility (with 12.42 and 12.44)",
        "url": "https://www.ecfr.gov/current/title-19/section-12.43",
        "why": "Withhold release, proof within 3 months, export before seizure, and seizure after a finding (current to 2026-12-21; read 2026-12-23)."
      },
      {
        "title": "OFAC: FAQ 401 on the 50 Percent Rule (released 2014-08-13)",
        "url": "https://ofac.treasury.gov/faqs/401",
        "why": "Entities owned 50 percent or more in the aggregate, directly or indirectly, by blocked persons are blocked; worked ownership examples (read 2026-12-23)."
      },
      {
        "title": "OFAC: FAQ 398 (released 2020-08-11)",
        "url": "https://ofac.treasury.gov/faqs/398",
        "why": "The 50 Percent Rule speaks only to ownership, not control (read 2026-12-23)."
      },
      {
        "title": "trade.gov: Consolidated Screening List",
        "url": "https://www.trade.gov/consolidated-screening-list",
        "why": "The 13 lists it joins, fuzzy name search and API, and what to do with a possible match (read 2026-12-23)."
      },
      {
        "title": "Federal Register: Extension of the Suspension of Expansion of End-User Controls for Affiliates of Certain Listed Entities, 91 FR 70789, November 9, 2026",
        "url": "https://www.federalregister.gov/documents/2026/11/09/2026-22793/extension-of-the-suspension-of-expansion-of-end-user-controls-for-affiliates-of-certain-listed",
        "why": "The BIS Affiliates rule (in force 2025-09-29, suspended from 2025-11-10) stays suspended until January 10, 2027 (read 2026-12-23)."
      },
      {
        "title": "Exiger: What your business should know about supply chain mapping",
        "url": "https://www.exiger.com/perspectives/what-your-business-should-know-about-supply-chain-mapping",
        "why": "Exiger's description of tiers down to the nth tier and the risks mapping finds (read 2026-12-23)."
      },
      {
        "title": "Exiger: Exiger unveils free AI tool for companies to find forced labor in their supply chains",
        "url": "https://www.exiger.com/perspectives/exiger-free-forced-labor-detection-tool",
        "why": "forcedlabor.ai, launched January 20, 2026, checks for state-sponsored forced labor, UFLPA risk and WRO exposure (read 2026-12-23)."
      },
      {
        "title": "Federal Register: USTR notice of actions in the Section 301 forced labor investigations, 91 FR 47318, July 28, 2026",
        "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies",
        "why": "Economies with forced labor import bans not yet enforced well, and the tariff rates tied to such bans (read 2026-12-23)."
      },
      {
        "title": "CBP: forced labor guidance for importers (June 2026)",
        "url": "https://www.cbp.gov/sites/default/files/2026-06/fld_importer_guidance_final_06092026_0.pdf",
        "why": "Applicability review against exception review, and the choice to export or destroy held goods (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-tr-export",
    "title": "Export controls and customs for GPU servers",
    "roles": [
      "dc-capacity",
      "solutions"
    ],
    "imp": {
      "dc-capacity": "more",
      "solutions": "less"
    },
    "topics": [
      "shipping",
      "industry"
    ],
    "order": 99,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Say when a GPU server shipment needs a US export license as of December 2026, what changed in 2025 and 2026, and what a planner checks before it ships and when it is imported.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "tier": "more",
        "ask": "Which rules apply when you ship GPU servers to a data center outside the US?",
        "p": "GPU servers stay under the US Export Administration Regulations (EAR) even when built abroad (chips are ECCN 3A090, servers 4A090). As of December 2026 a license is needed for China, Macau and other countries of concern, for five more like Malaysia unless the end user is headquartered in the US, and for companies based in China, Macau or other arms-embargoed countries. Customs is separate: the HTS code, value and country of origin set the duty."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "An ECCN (Export Control Classification Number) is an item's code on the Commerce Control List: 3A090 covers advanced chips by total processing performance (TPP), and 4A090 the computers and boards that contain them.",
          "As of December 2026 these items need a license to China, Macau and other countries of concern in Country Groups D:1, D:4 and D:5, to Indonesia, Malaysia, Singapore, Brazil and Thailand unless the consignee or end user is headquartered in the US (with monthly reports to BIS), and to the UAE unless the consignee and every end user are approved UAE entities.",
          "Headquarters count too: since November 19, 2026 a license is also needed when you know the items will go into a data center anywhere that gives companies headquartered in China, Macau or another arms-embargoed country (Country Group D:5) access to more than 12,000,000 aggregate TPP.",
          "BIS's Know Your Customer guidance: look for red flags, ask about them, do not cut off the flow of information (self-blinding), and if a red flag stays unexplained, drop the deal or give BIS the facts and wait.",
          "On the import side, the importer of record files the entry with reasonable care, and the country of origin is where the goods last went through a substantial transformation."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**Who decides the ECCN?** The exporter is responsible; the manufacturer usually publishes one and the company checks it, and for a server you ask for the whole system's ECCN, not only the chip's.",
          "**A GPU shipment is held. What do you ask first?** First who holds it: customs (import papers, duty, origin) or export compliance (a license); then which document they need, and a new date for the project managers.",
          "**What changed for the UAE in 2026?** Since July 10, 2026 the UAE is in Country Group A:5, and approved UAE entities listed by BIS need no license for these items; others still need one.",
          "**Can a license exception cover data center GPUs?** Not for new servers in practice: NAC and ACA exclude data center GPUs that meet 3A090.a. Narrow ones remain, such as RPL for one-for-one replacement of a failed part.",
          "**Who works out the import duty on a GPU server?** The importer of record is responsible, usually through a customs broker, from the HTS code, country of origin and value; US duties changed several times in 2026."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Saying US rules do not apply because the servers never touch the US. BIS says servers with a 3A090 chip stay under the EAR through the advanced computing foreign direct product rule, so Taiwan to Europe is a reexport."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Checking only where the truck goes. A shipment to a country that needs no license can still need one if the buyer, the end users or the users of the computing power are headquartered in China, Macau or arms-embargoed countries."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Quoting the AI Diffusion rule's country tiers as current. They were removed on November 19, 2026; the license rules for these items are in sections 742.6, 744.23 and 744.24 of the EAR."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Mixing up the ECCN and the HTS code. The ECCN decides the export license; the HTS code and the country of origin decide the import duty."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "Export controls decide who may receive certain goods, software and technology. For GPU servers the rules are the EAR (Title 15 of the Code of Federal Regulations, parts 730 to 774), run by BIS in the Department of Commerce. Each item has an ECCN, and the license need depends on the ECCN, the destination, the end user and the end use. Customs is the other side: the importing country decides whether the goods may enter and what duty they pay. Releasing controlled technology to a foreign person inside the US is a deemed export to that person's country; as of December 2026 the advanced computing license rules in section 742.6 of the EAR do not apply to deemed exports. The subject \"Lead times, stock and freight\" explains HTS codes and Incoterms, and \"Freight cost analysis\" explains customs holds and the entry fees."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Nebius's Logistics Planning Specialist posting tracks hardware shipments on lanes from Taiwan to EMEA and to the US, and lists exposure to GPU infrastructure and experience with freight, customs and trade compliance as a bonus; a related Nebius logistics project manager posting names export controls and licensing for GPU shipments. A planner must know why a shipment can wait for a license and what the compliance team will ask. TTM Technologies' Procurement Buyer posting requires compliance with ITAR, EAR and OFAC. Exiger's posting does not name export rules, though its platform covers trade compliance, so for solutions jobs this section is background."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "Before the shipment, get the ECCN of each line from the vendor (3A090 chips, 4A090 servers, other codes for network parts) and the HTS code for customs.",
          "Name every party: the buyer, the consignee, the end users, the forwarder and, for a data center, whose workloads will run there. Note each one's headquarters and ultimate parent.",
          "Screen every party on the Consolidated Screening List, and check owners for OFAC's 50 percent rule (BIS's own is suspended until January 10, 2027).",
          "Check the destination and the headquarters against 742.6(a)(6)(iii) (its Country Group D:1, D:4 and D:5 part leaves out countries also in A:5 or A:6), 744.23 and 744.24. If a license is needed, the shipment waits for it; record the license number and its conditions on the shipment.",
          "Look for red flags in the order: an unusual route, a freight forwarder as the final destination, vague delivery dates, a buyer that will not say how the items will be used.",
          "Prepare the documents: the commercial invoice and packing list with the ECCN, the license or the reason no license is needed, and the export filing in the country of export.",
          "On the import side, confirm the importer of record, the HTS code, the country of origin and the value, and ask the customs broker which special duties apply that day.",
          "Keep the classification, the screening results and the license with the shipment record."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, three orders",
        "tier": "less",
        "table": {
          "head": [
            "Order of servers with 3A090.a GPUs, built in Taiwan",
            "License?",
            "Why"
          ],
          "rows": [
            [
              "1. Data center in Finland, buyer headquartered in Germany",
              "No",
              "Finland is not on the license list; still screen every party"
            ],
            [
              "2. Data center in Malaysia, buyer headquartered in Singapore",
              "Yes",
              "Malaysia is one of the five countries; the buyer is not headquartered in the US"
            ],
            [
              "3. Data center in Finland renting over 12,000,000 aggregate TPP to a company headquartered in China",
              "Yes",
              "The data center rule in 744.24, since November 19, 2026; BIS reviews such license requests case by case"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Assuming a server built in Taiwan is outside US rules.",
          "Checking the country and not the headquarters of the buyer, the end users and the users of the computing power.",
          "Using License Exception NAC or ACA for data center GPUs that meet 3A090.a.",
          "Confusing export licensing (ECCN) with import duty (HTS code and country of origin).",
          "Quoting a tariff rate from memory. Check the current rate for the HTS code and the country of origin with the customs broker."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**What happened to the AI Diffusion rule?** It came out January 15, 2025 and was never enforced. The November 19, 2026 rule removed its country tiers and the October 2024 validated end user program for data centers.",
          "**Which duties apply to a server made in Taiwan and imported in December 2026?** Servers under HTS 8471.50 escape the Section 301 forced labor tariff. The 25 percent Section 232 duty covers few chips, such as H200, and spares large US AI data centers."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: export rule changes in 2025 and 2026, as of December 2026",
        "tier": "less",
        "table": {
          "head": [
            "Date",
            "Change",
            "State in December 2026"
          ],
          "rows": [
            [
              "January 15, 2025",
              "AI Diffusion rule: country tiers, a control on model weights",
              "Removed by the November 19, 2026 rule"
            ],
            [
              "September 29, 2025",
              "Affiliates rule: Entity List limits reach companies 50% owned by listed parties",
              "Suspended until January 10, 2027"
            ],
            [
              "January 15, 2026",
              "Case-by-case review for chips under set limits (about H200 class and below) to China and Macau, with conditions",
              "In force"
            ],
            [
              "July 10, 2026",
              "UAE moved to Country Group A:5; approved UAE entities need no license",
              "In force"
            ],
            [
              "November 19, 2026",
              "Data center rule 744.24 (remote access); old tiers removed; shipments already under way had until December 21, 2026",
              "In force; data centers already serving such companies must get a license within 90 days, by February 17, 2027"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: US import duties in 2026, as of December 2026",
        "tier": "less",
        "table": {
          "head": [
            "Measure",
            "Dates",
            "State in December 2026"
          ],
          "rows": [
            [
              "Emergency powers (IEEPA) tariffs",
              "Ended by the order of February 20, 2026, after the Supreme Court ruling that day",
              "Not in force"
            ],
            [
              "Section 122 import surcharge, 10%",
              "February 24 to July 24, 2026",
              "Expired"
            ],
            [
              "Section 232 duty of 25% on certain advanced chips",
              "Since January 15, 2026",
              "In force; only for chips in narrow performance ranges (such as H200), and not for US data centers with over 100 MW of new AI load or other listed uses"
            ],
            [
              "Section 301 forced labor tariffs: 10% or 12.5%, with Taiwan and the EU topped up to 10% including the normal duty",
              "Since July 24, 2026",
              "In force; servers (HTS 8471.50) and their parts (8473.30) are on the exempt list"
            ],
            [
              "Section 301 actions on \"structural excess capacity\" in manufacturing: additional duties on all products, with exceptions, of Bangladesh, Cambodia, China, the European Union, India, Indonesia, Japan, Malaysia, Singapore, South Korea, Switzerland, Taiwan, Thailand and Vietnam",
              "Proposed December 3, 2026",
              "Proposals with comments open, not in force; for Taiwan, hearing requests are due January 5, 2027. Confirm current duties with the customs broker"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "What do ECCNs 3A090 and 4A090 cover?",
        "a": "3A090 covers advanced chips, measured by total processing performance (TPP); 4A090 covers the computers and boards that contain them."
      },
      {
        "q": "Which five countries need a license for GPU servers unless the consignee or end user is headquartered in the US?",
        "a": "Indonesia, Malaysia, Singapore, Brazil and Thailand, as of December 2026."
      },
      {
        "q": "What decides the export license for a GPU server, and what decides its import duty?",
        "a": "The ECCN, destination, end user and end use decide the license; the HTS code, country of origin and value decide the duty."
      }
    ],
    "sources": [
      {
        "title": "eCFR: 15 CFR 742.6, regional stability license requirements and review policy",
        "url": "https://www.ecfr.gov/current/title-15/section-742.6",
        "why": "The license list for 3A090 and 4A090 items, the US headquarters exclusion, the UAE approved entities, the review policy for China and Macau, and the deemed export exclusion (current to 2026-12-22; read 2026-12-23)."
      },
      {
        "title": "Federal Register: Addressing Remote Access to Advanced Semiconductors, 91 FR 74970, November 19, 2026",
        "url": "https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors",
        "why": "The new 744.24 data center rule, the 12,000,000 aggregate TPP threshold, the 90 days for existing data centers, the removal of the AI Diffusion rule's remains, and the foreign direct product rule for servers (read 2026-12-23)."
      },
      {
        "title": "eCFR: 15 CFR part 732, supplement no. 3, Know Your Customer guidance and red flags",
        "url": "https://www.ecfr.gov/current/title-15/part-732",
        "why": "The steps for red flags and the list of red flags, with the affiliates duty stayed until January 10, 2027 (current to 2026-12-22; read 2026-12-23)."
      },
      {
        "title": "eCFR: 15 CFR 734.13, export and deemed export",
        "url": "https://www.ecfr.gov/current/title-15/section-734.13",
        "why": "A release of technology or source code to a foreign person in the US is a deemed export to the person's most recent country of citizenship or permanent residency (read 2026-12-23)."
      },
      {
        "title": "Federal Register: Enhanced Favorable Treatment for the United Arab Emirates, 91 FR 43034, July 14, 2026",
        "url": "https://www.federalregister.gov/documents/2026/07/14/2026-14132/enhanced-favorable-treatment-for-the-united-arab-emirates-under-the-export-administration",
        "why": "The UAE moved to Country Group A:5, effective July 10, 2026 (read 2026-12-23)."
      },
      {
        "title": "Federal Register: Revision to License Review Policy for Advanced Computing Commodities, 91 FR 1684, January 15, 2026",
        "url": "https://www.federalregister.gov/documents/2026/01/15/2026-00789/revision-to-license-review-policy-for-advanced-computing-commodities",
        "why": "Case-by-case review for less advanced chips to China and Macau, with conditions (read 2026-12-23)."
      },
      {
        "title": "19 U.S.C. 1484, entry of merchandise (govinfo)",
        "url": "https://www.govinfo.gov/content/pkg/USCODE-2023-title19/html/USCODE-2023-title19-chap4-subtitleIII-partIII-sec1484.htm",
        "why": "The importer of record, using reasonable care, files the declared value, classification and rate of duty (read 2026-12-23)."
      },
      {
        "title": "eCFR: 19 CFR 134.1, definitions for country of origin marking",
        "url": "https://www.ecfr.gov/current/title-19/section-134.1",
        "why": "Country of origin, and substantial transformation as what changes it (current to 2026-12-21; read 2026-12-23)."
      },
      {
        "title": "Federal Register: Proclamation 11002 on semiconductors, 91 FR 2443, January 20, 2026",
        "url": "https://www.federalregister.gov/documents/2026/01/20/2026-01052/adjusting-imports-of-semiconductors-semiconductor-manufacturing-equipment-and-their-derivative",
        "why": "The 25 percent duty on certain advanced chips from January 15, 2026, not applied to imports for US data centers and other listed uses (read 2026-12-23)."
      },
      {
        "title": "Federal Register: Imposing a Temporary Import Surcharge, 91 FR 9339, February 25, 2026",
        "url": "https://www.federalregister.gov/documents/2026/02/25/2026-03824/imposing-a-temporary-import-surcharge-to-address-fundamental-international-payments-problems",
        "why": "The Section 122 surcharge of 10 percent from February 24 to July 24, 2026 (read 2026-12-23)."
      },
      {
        "title": "Federal Register: Ending Certain Tariff Actions, 91 FR 9437, February 25, 2026",
        "url": "https://www.federalregister.gov/documents/2026/02/25/2026-03832/ending-certain-tariff-actions",
        "why": "The emergency powers (IEEPA) tariffs ended; Section 232 and 301 actions unaffected (read 2026-12-23)."
      },
      {
        "title": "Federal Register: USTR notice of actions in the Section 301 forced labor investigations, 91 FR 47318, July 28, 2026",
        "url": "https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies",
        "why": "The 10 and 12.5 percent tariffs from July 24, 2026, the cap for Taiwan and the EU, and the annex exemptions (read 2026-12-23)."
      },
      {
        "title": "Federal Register: USTR proposed Section 301 action on Taiwan, structural excess capacity in manufacturing, 91 FR 79022, December 3, 2026",
        "url": "https://www.federalregister.gov/documents/2026/12/03/2026-24558/notice-of-determination-and-request-for-comments-concerning-proposed-action-in-the-section-301",
        "why": "Taiwan's notice, one of 14 proposals published December 3, 2026 (2026-24542 to 2026-24559), each with additional duties on all products of the economy, with exceptions; proposals with comments open, not in force; hearing requests due January 5, 2027 (read 2026-12-23)."
      },
      {
        "title": "CBP: HTS codes exempt from the Section 301 forced labor tariff",
        "url": "https://content.govdelivery.com/attachments/USDHSCBP/2026/07/23/file_attachments/3723786/Forced%20Labor%20HTS%20LIST.pdf",
        "why": "Lists servers (8471.50) and their parts (8473.30) under heading 9903.05.86 (read 2026-12-23)."
      },
      {
        "title": "CBP: guidance on the Section 232 duty on advanced chips",
        "url": "https://content.govdelivery.com/accounts/USDHSCBP/bulletins/4047318",
        "why": "The two performance ranges the duty covers, and the 100 MW test for a US data center (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-rt-items",
    "title": "Store item data: barcodes, packs, prices and supplier EDI",
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "imp": {
      "solutions": "more",
      "bi-ae": "less"
    },
    "topics": [
      "commerce",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Lets you explain how a store's item file ties a barcode to a SKU, a supplier code, a case pack and a price, and how suppliers update it by EDI.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "tier": "more",
        "ask": "How does a store's item file work, and how do suppliers keep it up to date?",
        "p": "Registers look up each item by a scan code: usually the UPC, a 12-digit GTIN (Global Trade Item Number), or a 4 or 5 digit PLU code for loose produce. The item file ties that code to the store's SKU, the supplier's item code, the case pack, cost and price; price changes go out in batches with an effective date. Suppliers send item, cost and price updates by EDI, such as the X12 832 catalog."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "**GTIN lengths:** the UPC is the 12-digit GTIN scanned at North American registers, the EAN has 13 digits, a GTIN-14 names a case and is not meant for the register, and the last digit is always a check digit.",
          "**Three codes, three owners:** the brand creates the GTIN from its licensed GS1 Company Prefix, each store chain sets its own SKU, and the supplier's catalog has its own vendor item code.",
          "**Packs and units:** suppliers sell by the case and stores sell single units (eaches), so the item file holds the conversion, such as 1 case = 24 eaches, to turn case cost into unit cost.",
          "**Price batches:** a price change is a batch of items with new prices and an effective date, approved ahead and applied to every store on that date.",
          "**Supplier EDI:** the X12 832 carries items, costs and prices, the 850, 855, 856 and 810 carry the order, its acknowledgment, the ship notice and the invoice, and ECRS's Gateway module trades them for stores on CATAPULT."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**Why do UPCs come out wrong after a spreadsheet opens the file?** It reads the column as numbers, so the leading zero vanishes (012345678905 becomes 12345678905). Import the column as text, then check each code's length and check digit.",
          "**How do you find bad barcodes in a supplier file?** Pad every code to one length, recompute check digits, find one GTIN on two items or two GTINs on one item, and compare packs and costs with the last file.",
          "**What is the difference between a case GTIN and the UPC?** A GTIN-14 names a case for ordering, receiving and invoices, and GS1 says it is not meant for the register; the UPC names the unit the shopper buys.",
          "**What do you check after a supplier's 832 loads?** The item count against the file's count segment (CTT), a SKU and department on every new item, cost changes against the last file, and no cost above its shelf price."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"The UPC and the SKU are the same.\" Right: the UPC (a GTIN-12) is the brand's number, the same at every store; each store chain sets its own SKU, and the item file links the two."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: loading the case cost as the unit cost. Right: divide by the case pack; a case of 24 at $28.80 is $1.20 a unit, a 39.7% margin at $1.99, while $28.80 shows a loss on every sale."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: trusting the code list over the partner's guide. Right: the standard (version 004010) describes `UI` as an 11 digit UPC form, yet ECRS's 832 sample puts 12 digits after `UI`, so ask which form they expect."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: a new flavor or bigger pack can keep the old GTIN. Right: GS1 says each distinct option (size, flavor or packaging) needs its own GTIN; reusing one rings the wrong item and merges two products into one listing."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "An item file (also called the item master) is the table the registers and the back office read for every product a store sells. Each row holds the scan code, a description, a department, the store's SKU, the supplier and its item code, the pack and unit of measure, the cost and the shelf price. The scan code is usually a GTIN, a number a brand creates from the company prefix it licenses from GS1, the standards body behind barcodes. GS1 defines trade items as anything priced, ordered or invoiced in the supply chain, so a single can, a 6-pack and a case of 24 each get their own GTIN. Price changes are planned as batches. ECRS does not publish its own batch terms, but Oracle's store pricing guide, for one, moves a price change from Worksheet to Submitted, then Approved (sent to the stores) and Executed (the new price is in effect). Loose produce uses PLU codes from the International Federation for Produce Standards (IFPS), which name the commodity, variety, growing method and size."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "ECRS's posting says the Implementation Database Specialist collects, analyzes and formats each new customer's data to build its CATAPULT database, evaluates the data suppliers send, and helps suppliers and stores implement the Universal Product Database (UPD), a free ECRS-hosted database where suppliers keep item records, images, ingredients and nutrition facts. It asks for advanced Excel and for managing data sets through an API. ECRS publishes specifications and sample files for the 810, 832, 850, 855, 856 and 889 on its Ecosystem site, and its Gateway module trades these documents for stores on CATAPULT, ECRS's store software. The interview card expects questions on cleaning a supplier product file (UPCs, duplicates, units, price formats) and on UPC, SKU, vendor item code and case pack, plus spreadsheet traps such as lost leading zeros. The same codes matter at Productsup, whose channels reject missing or invalid GTINs, and at BaubleBar, where retailer sales reports must be matched to Shopify SKUs."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "The brand licenses a GS1 Company Prefix and assigns a GTIN to each product and each pack level: unit, inner pack and case.",
          "The supplier publishes item data: an X12 832 catalog, a spreadsheet, or records in ECRS's UPD.",
          "The store's item team maps each supplier item code to a store SKU and a scan code, and sets the department and other flags.",
          "They record the pack: the order unit (case), the selling unit (each) and the eaches per case, so the system can turn case cost into unit cost.",
          "Pricing builds a price batch with the items, the new prices and the effective date; it is reviewed, approved and sent to the stores.",
          "On the effective date the batch is applied: registers look up the scanned GTIN and charge the new price, and new shelf tags print for the changed items.",
          "Orders then run by EDI: the store's 850 purchase order, the supplier's 855 acknowledgment and 856 ship notice, and the 810 invoice, which the store matches against what it ordered and received."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example",
        "tier": "less",
        "code": "One item, as a supplier sends it and as the store loads it (made-up values)\n\nCatalog lines in an X12 832 (simplified)\nLIN*1*UP*012345678905*VC*SW-1204~   UPC with check digit, vendor item code\nPO4*24*12*OZ~                       24 units per case, each 12 oz\nCTP**INV*28.80~                     invoice price; this partner's guide says per case\n\nCheck digit for the 11 data digits 0 1 2 3 4 5 6 7 8 9 0\nweights start at the rightmost digit: 3, 1, 3, 1 and so on\n0x3 + 1x1 + 2x3 + 3x1 + 4x3 + 5x1 + 6x3 + 7x1 + 8x3 + 9x1 + 0x3 = 85\nthe next multiple of ten is 90, so the check digit is 90 - 85 = 5\n\nStore item file row\nUPC 012345678905 | SKU 400118 | vendor code SW-1204 | 24 EA per CA\ncase cost 28.80 | unit cost 28.80 / 24 = 1.20 | price 1.99 from 2027-01-05\nmargin (1.99 - 1.20) / 1.99 = 39.7%"
      },
      {
        "part": "deep",
        "h": "Deep dive: the EDI sets you will hear about",
        "tier": "less",
        "table": {
          "head": [
            "Set",
            "Name",
            "Sent by",
            "Carries"
          ],
          "rows": [
            [
              "832",
              "Price/Sales Catalog",
              "Supplier",
              "New and changed items, costs and prices"
            ],
            [
              "879",
              "Price Information",
              "Supplier or broker",
              "Price changes"
            ],
            [
              "888",
              "Item Maintenance",
              "Supplier",
              "Detailed product facts; the standard puts prices in the 879 instead"
            ],
            [
              "889",
              "Promotion Announcement",
              "Supplier",
              "Deals and promotions"
            ],
            [
              "852",
              "Product Activity Data",
              "Retailer or distributor",
              "Sales and stock by item and location"
            ],
            [
              "850",
              "Purchase Order",
              "Retailer",
              "The order"
            ],
            [
              "855",
              "Purchase Order Acknowledgment",
              "Supplier",
              "Accepts or changes the order"
            ],
            [
              "856",
              "Ship Notice/Manifest",
              "Supplier",
              "What shipped, and how it is packed"
            ],
            [
              "810",
              "Invoice",
              "Supplier",
              "The bill; ECRS's minimum required file"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Opening the file in a spreadsheet before setting barcode columns to text, which drops leading zeros and rounds long numbers.",
          "Comparing codes of different lengths: pad every GTIN to 14 digits with leading zeros before matching, so 012345678905 and 00012345678905 meet. Leading zeros do not change the check digit.",
          "Treating a pack change (24 to 18) as a description edit: it changes the cost of each unit.",
          "Mapping one GTIN to two store items, so a scan can ring the wrong item or price.",
          "Applying a price batch with the wrong effective date, or changing prices outside a batch so tags and registers disagree.",
          "Leaving out the organic PLU (the 4 digit code with a 9 in front), so organic produce can only ring at the conventional price.",
          "Mapping EDI qualifiers from the code list alone: in version 004010, `UP` is the 12 digit UPC with its check digit (1-5-5-1) and `UI` the 11 digit form without it (1-5-5), but a partner's sample can differ, so follow its guide."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**What is a PLU, and what does a 9 in front mean?** A 4 or 5 digit code for loose produce, assigned by the International Federation for Produce Standards (IFPS); a 9 in front of a 4 digit code means organic.",
          "**Why give a price change an effective date?** Shelf tags, ads and every store must switch together, so the batch is built and approved ahead, applied on the effective date, then checked at a register."
        ]
      }
    ],
    "check": [
      {
        "q": "Which GTIN is the UPC scanned at North American registers, and which GTIN names a case?",
        "a": "The UPC is a GTIN-12. A GTIN-14 names a case or other grouping, and GS1 says it is not meant for the register."
      },
      {
        "q": "A supplier's case of 12 costs $18.00. What is the unit cost, and the margin at a $2.49 shelf price?",
        "a": "$18.00 / 12 = $1.50 a unit, so the margin is (2.49 - 1.50) / 2.49 = 39.8%."
      },
      {
        "q": "Which EDI document carries a supplier's new items, costs and prices, and which one is the invoice?",
        "a": "The X12 832 price and sales catalog carries items, costs and prices; the 810 is the invoice, the minimum file ECRS asks of a supplier."
      }
    ],
    "sources": [
      {
        "title": "GS1 US: What is a GTIN?",
        "url": "https://www.gs1us.org/upcs-barcodes-prefixes/what-is-a-gtin",
        "why": "GTIN-8, 12, 13 and 14; GTIN-12 as UPC-A; GTIN-14 for groupings, not the register; SKU versus GTIN; a new GTIN for each option (read 2026-12-23)."
      },
      {
        "title": "GS1: How to calculate a check digit manually",
        "url": "https://www.gs1.org/services/how-calculate-check-digit-manually",
        "why": "Weights 3 and 1 from the right and the next multiple of ten (read 2026-12-23)."
      },
      {
        "title": "IFPS: PLU codes",
        "url": "https://www.ifpsglobal.com/plu-codes",
        "why": "PLU lengths and series, the 9 prefix for organic, no intelligence in the code, voluntary use (read 2026-12-23)."
      },
      {
        "title": "X12: Transaction sets",
        "url": "https://x12.org/products/transaction-sets",
        "why": "Names and purposes of 832, 852, 879, 888, 889, 850, 855, 856 and 810; the 888 sends no prices (read 2026-12-23)."
      },
      {
        "title": "ECRS Ecosystem",
        "url": "https://ecosystem.ecrs.com/",
        "why": "Published specifications (810, 832, 850, 855, 856, 889), invoices as the minimum file, the UPD, the onboarding steps (read 2026-12-23)."
      },
      {
        "title": "ECRS Ecosystem 832 Catalog Specification 2.0 (PDF)",
        "url": "https://ecosystem.ecrs.com/wp-content/uploads/sites/4/2026/01/ECRS-Ecosystem-832-Catalog-Specification-1.pdf",
        "why": "Segments of the 832 and the sample line with a 12 digit number after UI (read 2026-12-23)."
      },
      {
        "title": "ECRS: Ecosystem EDI Fast Track (2026-01-28)",
        "url": "https://www.ecrs.com/resources/library/p/ecrs-launches-ecosystem-edi-fast-track-to-accelerate-supplier-integration/",
        "why": "Gateway trades purchase orders, invoices, catalogs, promotions and ship notices; six week onboarding; 4,000+ CATAPULT locations (read 2026-12-23)."
      },
      {
        "title": "ECRS: Gateway reaches 100 supplier integrations (2024-12-19)",
        "url": "https://www.ecrs.com/resources/library/p/ecrs-expands-supply-chain-efficiency-with-gateway-edi-solution-reaching-100-supplier-integrations/",
        "why": "Gateway is a CATAPULT module that sends purchase orders and receives invoices (read 2026-12-23)."
      },
      {
        "title": "Stedi X12 004010 reference: element 235",
        "url": "https://www.stedi.com/edi/x12-004010/element/235",
        "why": "Qualifiers UP (1-5-5-1) and UI (1-5-5), VC, VN, SK; a reproduction of the standard by a vendor (read 2026-12-23)."
      },
      {
        "title": "Stedi X12 004010 reference: PO4 segment",
        "url": "https://www.stedi.com/edi/x12-004010/segment/PO4",
        "why": "Pack, size and unit fields, such as 24 packs of 12 oz (read 2026-12-23)."
      },
      {
        "title": "Oracle Pricing Cloud Service 16.0.029: price changes",
        "url": "https://docs.oracle.com/cd/E99185_01/rpcs/pdf/160029/html/user_guide/rpcsug-pricechange.htm",
        "why": "Price change states Worksheet, Submitted, Approved and Executed, and effective dates (read 2026-12-23)."
      },
      {
        "title": "ECRS posting: Implementation Database Specialist (row 89)",
        "url": "https://workforcenow.adp.com/mascsr/default/mdf/recruitment/recruitment.html?cid=cf3e7f5e-75e2-425c-b471-16a0b1f61090&ccId=19000101_000001&lang=en_US&jobId=9202758145264_37",
        "why": "Duties: build the CATAPULT database, evaluate supplier data, UPD, advanced Excel, data sets through an API (saved copy, read 2026-12-22) (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-rt-sales",
    "title": "Brand sales data: Shopify orders, sell-through, NetSuite and Klaviyo",
    "roles": [
      "bi-ae"
    ],
    "imp": {
      "bi-ae": "more"
    },
    "topics": [
      "commerce",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Lets you say what one row means in each source of a brand that sells online and through retailers, and join them without double counting.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "tier": "more",
        "ask": "Our sales data comes from Shopify, NetSuite, retailer reports and Klaviyo. How would you bring it together?",
        "p": "Each source has its own grain: Shopify has one row per order line, NetSuite holds wholesale orders, shipments and invoices, retailers report weekly sales by item and store, and Klaviyo logs marketing events per customer. Model each at its own grain, then join through a SKU to UPC product map, one reporting time zone and the customer's email. Keep sell-in, what the brand shipped to retailers, apart from sell-through, what shoppers bought."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "**Sell-in versus sell-through:** sell-in is the brand's wholesale shipments and invoices in NetSuite, sell-through is what the retailer then sold to shoppers, and Shopify's sell-through rate is units sold divided by units sold plus units still in stock.",
          "**Each source has its own grain:** a Shopify order line, a NetSuite transaction line, a retailer row per item, store and week, and a Klaviyo `Ordered Product` event per unit, since Klaviyo sets quantity 1 on each event.",
          "**Money means different things:** Klaviyo's `Placed Order` value includes shipping, taxes and tips and keeps cancelled and refunded orders, while Shopify's net sales are gross sales minus discounts and sales reversals, with gift cards counted only when spent.",
          "**Keys and clocks:** join on a cleaned SKU or UPC, link NetSuite fulfillments to their sales orders, and convert Shopify's UTC times to one reporting time zone before grouping by day.",
          "**Reversals land on the day processed:** Shopify's sales report puts a refund on the day it was processed, not the order date, so a model that moves refunds to the order date will not match it."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**Why is Klaviyo revenue higher than Shopify net sales?** `Placed Order` includes shipping, tax and tips, Klaviyo keeps cancelled and refunded orders, and partial refunds never fire `Refunded Order`; line up definitions first.",
          "**How would you model sell-through next to Shopify orders?** Keep separate facts at their own grain (direct order lines, retailer weekly sales) with shared product and date dimensions, and combine them only in a product, week and channel summary.",
          "**The retailer reports UPCs and Shopify has SKUs. How do you join?** Build a product map from Shopify variants (SKU and barcodes) to UPCs, test that each UPC maps to exactly one SKU, and list unmapped codes instead of dropping them.",
          "**When does a wholesale sale count as revenue in NetSuite?** When the invoice posts to an income account. Sales (Invoiced) also counts deferred revenue lines, so check the account type; Sales (Ordered) counts sales orders and return authorizations."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: adding wholesale sell-in and retailer sell-through to get total units sold. Right: the same unit counts twice, once when the brand invoices the retailer and again when a shopper buys it."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: joining Klaviyo `Ordered Product` events to Shopify order lines on order and SKU, and summing line amounts. Right: a 3-unit line has 3 events, so its amount counts 3 times; count events per line, or join at order level."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: grouping Shopify orders by the API's date. Right: Shopify's `DateTime` values are UTC (the `Z` at the end), so a 9 pm New York order lands on the next day; convert to the reporting time zone first."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: treating gift card sales as product sales. Right: Shopify's sales reports leave gift cards out when they are sold and count the products bought with them at full value, so gift card money counts once, when it is spent."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "Four systems hold one brand's sales. Shopify is the online store: orders, order lines, discounts, refunds, and products whose variants (one per size or color) carry the SKU. NetSuite is the ERP (enterprise resource planning system: the books and operations): wholesale sales orders from retailers, item fulfillments that record what shipped, and invoices that post revenue. Retailer reports carry sell-through, units sold and on hand by item, store and week, sent as files or as an X12 852 product activity report. Klaviyo is the email and text marketing tool: one profile per customer and events such as `Placed Order` and `Ordered Product` synced from Shopify."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "BaubleBar's posting counts experience with ecommerce, wholesale, inventory, supply chain and financial data as a plus, names NetSuite, Shopify, Amazon and Klaviyo, and mentions SFTP and file-based integrations; its stack is Fivetran, dbt, GitHub, Snowflake and Power BI. Its collegiate line was about half wholesale across more than 300 store doors, according to Glossy (2026-08-20). The rounds that matter are live SQL and data modeling, where you say what one row means and avoid duplicate rows, and the final round on shared metric definitions with business partners. The interview card suggests asking whether retailers send sell-through data and how it is modeled next to Shopify orders."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "Stage each source as it arrives: Shopify orders and lines from the API, NetSuite transactions from exports or saved searches, retailer files from SFTP, Klaviyo events from its API.",
          "Build the product map: one row per SKU with its UPC and style, from Shopify variants and NetSuite items; flag UPCs that map to no SKU or to two. In Admin API version 2026-10, the variant's single `barcode` field is deprecated in favor of a `barcodes` list.",
          "Fix the clock: convert Shopify's UTC timestamps to the reporting time zone, keep NetSuite's transaction date and the retailer's week ending date as given, and note each source's calendar.",
          "Model each fact at its own grain: direct order lines, wholesale invoice lines (sell-in), retailer item, store and week rows (sell-through and on hand), and marketing events.",
          "Join only through shared dimensions (product, date, channel, and customer email for Klaviyo), and summarize to product by week by channel before you compare channels.",
          "Check totals against each system's own report: Shopify net sales, NetSuite invoiced sales and the retailer's units, then explain the known gaps, such as refund timing, shipping and cancels."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example",
        "tier": "less",
        "table": {
          "head": [
            "Measure, November",
            "Units",
            "Source",
            "What it means"
          ],
          "rows": [
            [
              "Sell-in to Retailer A",
              "1,200",
              "NetSuite invoices",
              "Brand revenue at the wholesale price"
            ],
            [
              "Stock at Retailer A on November 1",
              "300",
              "Retailer report",
              "Units already on the shelf"
            ],
            [
              "Sell-through at Retailer A",
              "780",
              "Retailer report",
              "What shoppers bought there"
            ],
            [
              "Stock at Retailer A on November 30",
              "720",
              "Retailer report",
              "300 + 1,200 - 780"
            ],
            [
              "Direct orders",
              "350",
              "Shopify order lines",
              "Online sales, after cancels"
            ],
            [
              "Ordered Product events",
              "362",
              "Klaviyo",
              "Also counts 12 units in cancelled orders"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: the arithmetic",
        "tier": "less",
        "code": "sell-through rate at Retailer A = 780 / (780 + 720) = 52.0%\nunits the brand sold            = 1,200 (sell-in) + 350 (direct) = 1,550\nunits shoppers bought           = 780 (at Retailer A) + 350 (online) = 1,130\nwrong total                     = 1,200 + 780 + 350 = 2,330 (counts the units at Retailer A twice)\nKlaviyo minus Shopify           = 362 - 350 = 12 units in cancelled orders"
      },
      {
        "part": "deep",
        "h": "Deep dive: the summary in SQL",
        "tier": "less",
        "code": "-- One row per product, week and channel. Each input is summed up from its own finer grain.\n-- Sell-in stays out: it is a shipment to a retailer, not a sale to a shopper.\nselect product_id, week_end, 'direct' as channel, sum(units) as units_sold\nfrom fct_direct_order_lines\ngroup by product_id, week_end\nunion all\nselect product_id, week_end, 'store_' || retailer_id as channel, sum(units_sold) as units_sold\nfrom fct_retailer_sales_weekly\ngroup by product_id, week_end, retailer_id"
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Using Klaviyo revenue as sales revenue in a finance report.",
          "Joining on SKU without checking case and spaces: Shopify says the variant SKU is case sensitive, so `abc-1` and `ABC-1` are different SKUs.",
          "Counting a sales order as revenue before it is invoiced, or treating a return authorization (permission to return) as goods already back.",
          "Mixing a retailer's weeks with your calendar days without a date dimension that maps both: the retailer's week may end on another weekday.",
          "Moving refunds to the order date in one model and leaving them on the processed date in another, so two dashboards disagree.",
          "Treating Klaviyo `Ordered Product` events as order lines: Klaviyo sends one per unit, up to 100 per line.",
          "Looking for a returns column in Shopify's sales report: it is now called sales reversals, and a reversal lands on the day it was processed."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**How do you keep Klaviyo events from double counting?** Send an order or line id as `unique_id`: Klaviyo keeps only the first event per `unique_id`, profile and metric, and otherwise uses the event time to the second.",
          "**What does a high sell-through rate tell a buyer, and what does it hide?** Products sold quickly against the stock available. It can also mean the retailer ran short, so read it with units on hand and how many weeks of stock remain."
        ]
      }
    ],
    "check": [
      {
        "q": "What is the difference between sell-in and sell-through?",
        "a": "Sell-in is what the brand shipped and invoiced to a retailer, in NetSuite; sell-through is what that retailer then sold to shoppers, in its own report."
      },
      {
        "q": "A retailer sold 300 units and still has 200 in stock. What is the sell-through rate by Shopify's definition?",
        "a": "300 / (300 + 200) = 60%: units sold divided by units sold plus units still in stock."
      },
      {
        "q": "Why can't you group Shopify orders by the date in the API's timestamps?",
        "a": "Shopify's API gives times in UTC, so evening orders in US time zones fall on the next day; convert to the reporting time zone before grouping."
      }
    ],
    "sources": [
      {
        "title": "Shopify Help Center: Inventory reports",
        "url": "https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/inventory-reports",
        "why": "Sell-through rate formula; stock measured as On hand from 2026-10-01 (read 2026-12-23)."
      },
      {
        "title": "Shopify Help Center: Sales report",
        "url": "https://help.shopify.com/en/manual/reports-and-analytics/shopify-reports/report-types/default-reports/sales-report",
        "why": "Gross sales, discounts, sales reversals, net sales; reversals on the day processed; gift cards (read 2026-12-23)."
      },
      {
        "title": "Klaviyo Help Center: Shopify data reference",
        "url": "https://help.klaviyo.com/hc/en-us/articles/115005080447",
        "why": "Placed Order value, Ordered Product with quantity 1, full refunds only, Klaviyo does not subtract cancels and refunds (read 2026-12-23)."
      },
      {
        "title": "Klaviyo developers: Create Event",
        "url": "https://developers.klaviyo.com/en/reference/create_event",
        "why": "unique_id keeps the first event per profile and metric (read 2026-12-23)."
      },
      {
        "title": "NetSuite Help: Sales (Ordered) analytics",
        "url": "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_160613676371.html",
        "why": "Counts sales orders and return authorizations (read 2026-12-23)."
      },
      {
        "title": "NetSuite Help: Sales (Invoiced) analytics",
        "url": "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_160613422965.html",
        "why": "Counts posting lines on income, deferred revenue and unbilled receivable accounts (read 2026-12-23)."
      },
      {
        "title": "NetSuite Help: Item Fulfillment",
        "url": "https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_N3680777.html",
        "why": "Fulfillments record shipments against sales orders (read 2026-12-23)."
      },
      {
        "title": "Shopify GraphQL Admin API: DateTime",
        "url": "https://shopify.dev/docs/api/admin-graphql/latest/scalars/DateTime",
        "why": "ISO 8601 times in UTC (read 2026-12-23)."
      },
      {
        "title": "Shopify GraphQL Admin API: ProductVariant",
        "url": "https://shopify.dev/docs/api/admin-graphql/latest/objects/ProductVariant",
        "why": "SKU is case sensitive; barcode deprecated, barcodes list (read 2026-12-23)."
      },
      {
        "title": "X12: Transaction sets",
        "url": "https://x12.org/products/transaction-sets",
        "why": "The 852 product activity data set (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-ec-shopify",
    "title": "Shopify for partners: Admin API, apps, checkout, Functions, webhooks and Markets",
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "topics": [
      "commerce",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Lets you explain how a partner's app reads and changes a Shopify store, and where it can and cannot change checkout, as of December 2026.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "tier": "more",
        "ask": "How does a partner's app read and change a Shopify store, and how can it change checkout?",
        "p": "Apps read and write store data through the GraphQL Admin API, with a new dated version each quarter, each supported for at least 12 months. They add screens and tracking with app extensions, and change checkout logic with Shopify Functions, small programs Shopify runs during checkout. Webhooks report changes but can arrive twice or out of order, so apps deduplicate and run a reconciliation job. Shopify Markets sets currency, prices and language per buyer group."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "**Versions:** a new version named by year and month comes each quarter with at least 12 months of support, and calls to an unsupported version fall forward to the oldest supported one.",
          "**Limits:** GraphQL calls spend points from a leaky bucket sized by API and plan, paging stops at 25,000 objects, and big exports use a bulk operation that writes a JSONL file.",
          "**Checkout extensibility:** apps change checkout through checkout UI extensions, Functions, web pixels and payments extensions, and only Plus stores can add apps to the Information, Shipping and Payment steps.",
          "**Functions:** written in Rust (Shopify's preference), JavaScript or another language and compiled to WebAssembly (a compact, sandboxed code format), they run within tight limits (11 million instructions for carts up to 200 lines), and custom apps that use them need Plus.",
          "**Webhooks:** verify the `X-Shopify-Hmac-Sha256` signature, skip repeats by `X-Shopify-Webhook-Id`, order events by `X-Shopify-Triggered-At` or `updated_at`, and reconcile on a schedule."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**A partner's order sync misses orders. Where do you look?** Failed or slow webhook responses, repeats filtered too eagerly, the API version, and the reconciliation job: query orders by `updated_at` since the last good run and compare.",
          "**What is the difference between an app extension and a Function?** An extension adds interface or tracking, such as a checkout block or a pixel; a Function is logic Shopify calls during checkout, such as a discount or a delivery rule.",
          "**What does Markets decide, and how?** A market groups buyers by conditions such as country, and sets currency, price lists, languages, domains and product exclusions; nested markets inherit, and the most specific one applies.",
          "**What can a merchant without Plus change in checkout?** Logo, colors, public apps with Functions, and apps on the Thank you and Order status pages. Apps on Information, Shipping and Payment, and the Checkout Branding API, need Plus.",
          "**How do you pull a catalog of 2 million variants?** With a bulk operation (`bulkOperationRunQuery`) that writes a JSONL file and a webhook that says when it is done, instead of paging, which stops at 25,000 objects."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: webhooks arrive once and in order, so the app can rely on them alone. Right: Shopify says to ignore duplicates by `X-Shopify-Webhook-Id` and does not guarantee order, so run a reconciliation job by `updated_at`."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: pin an API version once and forget it. Right: each version is supported for at least 12 months, then calls fall forward to the oldest supported version, which can change field behavior without any error."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: any merchant can install a custom app that uses Functions. Right: only Shopify Plus stores can use custom apps that contain Function APIs. A public App Store app with Functions works on any plan."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: change checkout with Shopify Scripts or a script tag. Right: Scripts retired on 2026-06-30, and since the Fall '26 Edition apps can no longer create or update script tags; use Functions, checkout UI extensions and web pixels."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is: the parts of the platform",
        "tier": "less",
        "table": {
          "head": [
            "Part",
            "What it does",
            "Example"
          ],
          "rows": [
            [
              "GraphQL Admin API",
              "Reads and writes store data: products, orders, customers, inventory",
              "Query orders changed since the last sync"
            ],
            [
              "App extension",
              "Adds an app's interface or code inside Shopify's pages",
              "A gift note field at checkout; a block in the theme"
            ],
            [
              "Shopify Functions",
              "Logic Shopify runs during checkout",
              "A volume discount; hiding a delivery option"
            ],
            [
              "Web pixel",
              "Sends storefront and checkout events to analytics",
              "A purchase event to an ad platform"
            ],
            [
              "Webhook",
              "Tells the app that something changed",
              "An order was paid or updated"
            ],
            [
              "Markets",
              "Groups buyers and sets currency, prices, language and domain",
              "A Canada market in Canadian dollars with its own price list"
            ],
            [
              "Bulk operation",
              "Exports a large data set as one JSONL file",
              "A full catalog export"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Shopify's Partner Solutions Architect onboards cross-border commerce and tax partners and advises their engineers during the build, along a timeline to activation. The posting asks for a strong command of Shopify architecture, scalability and security, and deep expertise in APIs, integrations and data flows. According to the interview card, stand-in loops for Shopify's solutions roles asked about platform limitations and the performance of large integrations, and one candidate was turned down for lack of ecommerce experience. A partner's app touches each part: Markets for prices and currencies, Functions and checkout extensions for what the buyer sees and pays, and webhooks and the Admin API for orders."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step: a partner app's life",
        "tier": "less",
        "ol": [
          "The merchant installs the app and grants its access scopes, the data it may read or write.",
          "The app subscribes to webhooks in its `shopify.app.toml` file or through the API, with an HTTPS address, Google Cloud Pub/Sub or Amazon EventBridge as the destination.",
          "It loads history once with a bulk operation (up to five at once per shop since version `2026-01`), then keeps up with webhooks.",
          "Every few hours a reconciliation job queries records with `updated_at` after the last run and fixes anything a webhook missed.",
          "Checkout logic ships as Functions and interface as checkout UI extensions, both deployed as extensions of the app.",
          "Each quarter the team reads the API changelog, tests on the release candidate and moves the app's version forward. New versions come out at 5 pm UTC on the first day of January, April, July and October; on 2026-12-23 the latest stable version is `2026-10` and the release candidate is `2027-01`."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example",
        "tier": "less",
        "code": "# Reconciliation: orders changed since the last good sync (times are UTC)\nquery OrdersSince($cursor: String) {\n  orders(first: 100, after: $cursor, query: \"updated_at:>'2026-12-22T00:00:00Z'\") {\n    nodes { id name updatedAt displayFinancialStatus }\n    pageInfo { hasNextPage endCursor }\n  }\n}\n# Repeat with endCursor until hasNextPage is false.\n# Compare each id and updatedAt with the app's copy, and refetch what differs.\n# A webhook missed while the endpoint was down shows up here."
      },
      {
        "part": "deep",
        "h": "Deep dive: the partner program in a few lines",
        "tier": "less",
        "ul": [
          "Shopify paid partners more than $1 billion in 2025, according to BetaKit (2026-01-22).",
          "Since the Fall '26 Edition, partners earn from subscription revenue and online GMV (gross merchandise value: everything sold) for every business they bring to Shopify, on all plans, for four years.",
          "They can also earn the commission a business sets in Shop Campaigns, plus 0.3% from Shopify on every sale they drive through the Catalog API (early access).",
          "In January 2026 Shopify cut jobs in its partnerships division; BetaKit reported that the change supports a stronger focus on agentic commerce."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Doing slow work before answering a webhook, so Shopify times out and retries, or skipping the HMAC check.",
          "Paging through a whole catalog instead of using a bulk operation, and hitting the 25,000 object stop.",
          "Building checkout features that need Plus for merchants who are not on Plus.",
          "Targeting a market by its ID or handle in code: Shopify says they are not stable for targeting, so use market metafields instead.",
          "Leaving an app on a version that is about to lose support, so calls fall forward and behavior changes without an error.",
          "Writing a Function that outgrows its limits: 11 million instructions for carts up to 200 lines, a 256 KiB program and a 128 kB input."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**REST or GraphQL for a new app?** GraphQL. Shopify made REST legacy on 2024-10-01 and requires new public apps to use only GraphQL since 2025-04-01.",
          "**How do you keep an app working across API versions?** Pin a version, read each quarter's changelog, test on the release candidate, and upgrade well before the 12 months end, since unsupported calls fall forward without an error."
        ]
      }
    ],
    "check": [
      {
        "q": "Why does a Shopify app run a reconciliation job when it already receives webhooks?",
        "a": "Webhooks can arrive twice or out of order and can be missed while an endpoint is down, so a scheduled query by `updated_at` finds and fixes the gaps."
      },
      {
        "q": "What are Shopify Functions, and what are they written in?",
        "a": "Small programs Shopify runs during checkout for discounts, delivery and payment rules and cart checks, written in Rust, JavaScript or another language that compiles to WebAssembly."
      },
      {
        "q": "Since when must new public Shopify apps use GraphQL only, and what is the status of REST?",
        "a": "Since 2025-04-01; the REST Admin API has been legacy since 2024-10-01."
      }
    ],
    "sources": [
      {
        "title": "Shopify: About API versioning",
        "url": "https://shopify.dev/docs/api/usage/versioning",
        "why": "Quarterly versions at 5 pm UTC, 12 months of support, fall forward, the versions live on 2026-12-23 (read 2026-12-23)."
      },
      {
        "title": "Shopify: REST Admin API",
        "url": "https://shopify.dev/docs/api/admin-rest",
        "why": "REST legacy since 2024-10-01; GraphQL only for new public apps since 2025-04-01 (read 2026-12-23)."
      },
      {
        "title": "Shopify: API limits",
        "url": "https://shopify.dev/docs/api/usage/limits",
        "why": "Leaky bucket by API and plan; pagination stops at 25,000 objects (read 2026-12-23)."
      },
      {
        "title": "Shopify: Bulk operations, queries",
        "url": "https://shopify.dev/docs/apps/build/apis/graphql-admin/bulk-operations/queries",
        "why": "bulkOperationRunQuery, JSONL output, five at once per shop from 2026-01 (read 2026-12-23)."
      },
      {
        "title": "Shopify: Functions",
        "url": "https://shopify.dev/docs/apps/build/functions",
        "why": "WebAssembly, Rust and JavaScript, limits, Plus rule for custom apps (read 2026-12-23)."
      },
      {
        "title": "Shopify: Checkout apps",
        "url": "https://shopify.dev/docs/apps/build/checkout",
        "why": "Checkout UI extensions, Functions, web pixels and payments extensions (read 2026-12-23)."
      },
      {
        "title": "Shopify Help Center: Checkout upgrade",
        "url": "https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations",
        "why": "Which checkout pages and the branding API need Plus (read 2026-12-23)."
      },
      {
        "title": "Shopify Help Center: Script Editor",
        "url": "https://help.shopify.com/en/manual/apps/extensions-and-functions",
        "why": "Scripts retired on 2026-06-30 (read 2026-12-23)."
      },
      {
        "title": "Shopify: Webhooks",
        "url": "https://shopify.dev/docs/apps/build/webhooks",
        "why": "Headers, destinations, no ordering guarantee, reconciliation (read 2026-12-23)."
      },
      {
        "title": "Shopify: Markets",
        "url": "https://shopify.dev/docs/apps/build/markets",
        "why": "Buyer conditions, nested markets, price lists, web presences, IDs not stable for targeting (read 2026-12-23)."
      },
      {
        "title": "Shopify Editions: Fall '26",
        "url": "https://www.shopify.com/editions/fall2026",
        "why": "Script tags ended; partner earnings for four years; 0.3% on Catalog API sales (read 2026-12-23)."
      },
      {
        "title": "BetaKit: Shopify cuts jobs in its partnerships division (2026-01-22)",
        "url": "https://betakit.com/shopify-makes-more-job-cuts-this-time-targeting-partnerships-division/",
        "why": "Press, used for two dated facts: partner payouts in 2025 and the focus on agentic commerce (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-ec-feeds",
    "title": "Product feeds: Merchant Center rules, marketplace listings and PIM",
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "topics": [
      "commerce",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Lets you map a client's product data to a channel's spec and find why items are rejected, as a delivery consultant at Productsup does.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "tier": "more",
        "ask": "What does Google Merchant Center need in a product feed, and why do items get rejected?",
        "p": "A product feed lists each product variant in a channel's format, as a file or through an API. Google Merchant Center requires `id`, `title`, `description`, `link`, `image_link`, `availability` and `price`, and where they apply, brand, a GTIN or else an MPN (part number), and apparel attributes. Items are disapproved when the price differs from the landing page, the GTIN is invalid or images break the rules, like the 500 by 500 pixel minimum from 2027-01-31."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "**Required attributes:** every product needs `id`, `title`, `description`, `link`, `image_link`, `availability` and `price`, and US and Canada prices exclude tax.",
          "**GTIN rules:** send only real GTINs that pass GS1's rules and avoid the restricted ranges 02, 04 and 2, and set `identifier_exists` to `no` only for products that truly have none.",
          "**Price and stock must match the site:** Google compares the feed with the landing page and its structured data, may disapprove mismatches and can suspend the account after repeated ones.",
          "**Marketplaces:** Amazon accepts only `JSON_LISTINGS_FEED` for listings, Walmart allows no incorrect or missing product IDs, and TikTok Shop wants a GS1-registered identifier on each variation for most categories.",
          "**Where the data comes from:** the PIM holds product content, the ERP holds orders, stock and costs, EDI carries documents between companies, and the feed platform maps it all to each channel's spec."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**3,000 products were disapproved overnight. What do you do first?** Group the feedback by issue, find one change behind most of it (one feed rule, a currency, an image host), fix it at the source, resend and request a review.",
          "**The client has no GTINs for some products. Now what?** Ask the brand first; for custom or handmade items with none, set `identifier_exists` to `no` in Google and request exemptions where Walmart or Amazon offer them, never invented numbers.",
          "**Walmart shows the wrong photos on a listing. Why?** Its product ID matched an existing item with different content, for example a 12-pack listed under the 24-pack's ID. Set it up as a variant with its own ID.",
          "**What changed with the move to the Merchant API?** It replaced the Content API, whose sunset was 2026-08-18, splits into sub-APIs such as products, data sources and reports, and separates your product input from the processed product.",
          "**Why fix a rejected item in the feed rules and not in the channel's screen?** The next export overwrites the channel's copy, so the error comes back. Fix the source, or a rule in the feed platform, so every run is right."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: fill missing GTINs with made-up numbers so the feed passes. Right: Google disapproves incorrect GTINs, and Walmart says never to create a fake product ID. Get real ones from the brand, or mark the item as having none."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: send the price with sales tax for US shoppers. Right: Google's specification says prices for the US and Canada exclude taxes, so a tax-inclusive price also mismatches the landing page check."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: the new image minimum can wait. Right: Google enforces a 500 by 500 pixel minimum for all product images from 2027-01-31. Audit image sizes and any scaling rule now, since upscaled images and thumbnails are not allowed either."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: once the channel accepts the file, the products are live. Right: some channels answer at once and others send item feedback later, in batches; Productsup's Channel Feedback collects both, so check item status after processing."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "A product feed is structured product data for one channel: a CSV or XML file fetched on a schedule, or records pushed through an API. Each channel has a spec that names its attributes, which ones are required, and their formats and limits. Google Merchant Center is where sellers keep product data for Shopping ads, free listings and other Google surfaces; Amazon, Walmart and TikTok Shop are marketplaces with their own listing rules. Feed platforms such as Productsup import the client's data, map it to each spec, clean and enrich it with rules, export it, and read each channel's feedback. Google's limits include 50 characters for `id`, 150 for `title` and 5,000 for `description`; `brand` is required for new products except movies, books and music, `mpn` only when there is no GTIN, and `condition` when an item is used or refurbished. A GTIN must also not be a coupon code (98 to 99)."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Productsup's Delivery Consultant handles routine managed-service tickets, new channel setups and channel maintenance, mapping tasks and XSLT transformations, and the posting counts exposure to ERP, PIM or EDI systems as a strong plus. The interview card expects the hiring manager to ask how you would debug a rejected Google Shopping feed, and a likely practical task: map a messy CSV or XML file to Merchant Center's required attributes and flag gaps such as a missing GTIN or a small image. Productsup moves product data for more than 1,000 companies to more than 2,500 channels, and was named an approved Walmart Marketplace solution provider on 2026-09-01."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "Import: read the client's source, such as a PIM export, an ERP table, a CSV or XML file, or an API, and keep the raw copy.",
          "Map: match each source column to the channel's attribute, such as `sku` to `id` and `name` to `title`; Productsup's mapping suggests matches from past mappings and word similarity.",
          "Transform: fix formats with rules (price with currency, allowed availability values, units, fuller titles) and fill attributes from other fields; Productsup offers more than 250 ready-made rule boxes.",
          "Validate: check required attributes, lengths, GTIN check digits, image sizes and addresses before export.",
          "Export: send the feed on a schedule or by API, one version per channel and country.",
          "Read feedback: collect each channel's item statuses, group the errors, fix the cause, and send again."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example: one messy row mapped to Merchant Center",
        "tier": "less",
        "table": {
          "head": [
            "Client value",
            "Attribute",
            "Problem and fix"
          ],
          "rows": [
            [
              "`SKU-7781-BLU-M`",
              "`id`",
              "Fine; keep it the same on every run"
            ],
            [
              "`Linen Shirt`",
              "`title`",
              "Too thin: add brand, color and size, such as `Northfield Linen Shirt, Blue, M`"
            ],
            [
              "`45`",
              "`price`",
              "No currency: send `45.00 USD`, and match the landing page"
            ],
            [
              "`yes`",
              "`availability`",
              "Not an allowed value: map it to `in_stock`"
            ],
            [
              "`12345678905`",
              "`gtin`",
              "11 digits: a spreadsheet dropped the leading zero; pad to `012345678905` and confirm the check digit"
            ],
            [
              "`img/7781.jpg`, 400 by 400",
              "`image_link`",
              "Needs a full https address, and 500 by 500 or more from 2027-01-31"
            ],
            [
              "empty",
              "`brand`",
              "Required for new products: take it from the PIM"
            ],
            [
              "`Blue`, `M`",
              "`color`, `size`",
              "Required for US apparel, with `gender`, `age_group` and `item_group_id` for variants"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: PIM, ERP and EDI in plain words",
        "tier": "less",
        "table": {
          "head": [
            "System",
            "What it holds",
            "What the feed takes from it"
          ],
          "rows": [
            [
              "PIM",
              "Product content: names, descriptions, attributes, barcodes, size charts, images and videos",
              "Titles, descriptions, attributes and image links"
            ],
            [
              "ERP",
              "The company's operations and books: orders, stock, costs, prices and invoices",
              "Price and availability"
            ],
            [
              "EDI",
              "Standard documents exchanged between companies, such as the X12 832 catalog and the 850 purchase order",
              "Supplier item data coming in"
            ],
            [
              "GDSN",
              "A GS1-standard network of data pools that syncs product data from suppliers to retailers",
              "Supplier data that store chains expect"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Changing item ids between runs; OpenAI's feed guide, for one, asks for stable `item_id` values so updates land on the same product.",
          "Leaving `identifier_exists` as `no` on products that do have a GTIN, which Google may disapprove.",
          "Sending tax-inclusive or currency-less prices, or a sale price with wrong dates or time zone.",
          "Fixing errors in the channel's screen instead of in the feed rule.",
          "Building on the Content API for Shopping after its 2026-08-18 sunset.",
          "Using one feed for every channel: Amazon, Walmart and TikTok Shop each need their own category attributes and identifier rules.",
          "Switching off automatic item updates instead of fixing the cause: they are on by default and can correct price and availability from the page's structured data.",
          "Building an Amazon listings integration on XML or flat-file feeds, which Amazon has deprecated in favor of `JSON_LISTINGS_FEED`."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**What is the difference between a PIM and a DAM?** A PIM holds product information (attributes, descriptions, barcodes, sizes); a DAM (digital asset management system) holds media such as images and videos for all marketing use."
        ]
      }
    ],
    "check": [
      {
        "q": "Which attributes does Google Merchant Center require for every product?",
        "a": "`id`, `title`, `description`, `link`, `image_link`, `availability` and `price`; brand, GTIN or MPN, and apparel attributes are required only where they apply."
      },
      {
        "q": "What does Google do when the price in the feed differs from the landing page?",
        "a": "It may disapprove the item; repeated mismatches can lead to an account suspension, and automatic item updates, on by default, can correct price and availability from the page's markup."
      },
      {
        "q": "Which listings feed type does Amazon's Selling Partner API still support?",
        "a": "`JSON_LISTINGS_FEED` only; Amazon has deprecated its XML and flat-file listings feeds."
      }
    ],
    "sources": [
      {
        "title": "Google Merchant Center Help: Product data specification",
        "url": "https://support.google.com/merchants/answer/7052112",
        "why": "Required attributes, limits, GTIN rules and restricted ranges, US tax rule, apparel attributes, 500 by 500 images from 2027-01-31 (read 2026-12-23)."
      },
      {
        "title": "Google Merchant Center Help: Mismatched product price",
        "url": "https://support.google.com/merchants/answer/12159029",
        "why": "Causes, disapproval, possible suspension, fixes and review (read 2026-12-23)."
      },
      {
        "title": "Google Merchant Center Help: Automatic item updates",
        "url": "https://support.google.com/merchants/answer/12157888",
        "why": "On by default; updates price and availability from structured data; mismatch may disapprove instead (read 2026-12-23)."
      },
      {
        "title": "Google for Developers: Merchant API overview",
        "url": "https://developers.google.com/merchant/api/overview",
        "why": "Sub-APIs; product inputs and processed products; Content API sunset on 2026-08-18 (read 2026-12-23)."
      },
      {
        "title": "Amazon SP-API: Feed type values",
        "url": "https://developer-docs.amazon/sp-api/docs/feed-type-values",
        "why": "JSON_LISTINGS_FEED is the only listings feed; XML and flat file listings feeds deprecated (read 2026-12-23)."
      },
      {
        "title": "Walmart Marketplace Learn: Troubleshoot product ID errors (updated 2026-09-02)",
        "url": "https://marketplacelearn.walmart.com/guides/Item%20setup/Troubleshooting/Troubleshoot-product-ID-errors",
        "why": "No incorrect or missing product IDs, license from GS1 or request an exemption, wrong merges, never create a fake ID (read 2026-12-23)."
      },
      {
        "title": "TikTok Shop Seller University: How to add products (dated 2026-11-13)",
        "url": "https://seller-us.tiktok.com/university/essay?knowledge_id=6581713858676522&lang=en",
        "why": "A product identifier per variation, required for most categories, registered with GS1 (read 2026-12-23)."
      },
      {
        "title": "Productsup: Channel Feedback",
        "url": "https://www.productsup.com/channel-feedback/",
        "why": "Synchronous and asynchronous channel feedback in one view (read 2026-12-23)."
      },
      {
        "title": "Productsup: Supplier data onboarding",
        "url": "https://www.productsup.com/supplier-data-onboarding/",
        "why": "Mapping from past mappings and word similarity; 250+ rule boxes; PIM and ERP (read 2026-12-23)."
      },
      {
        "title": "Productsup glossary: PIM vs DAM",
        "url": "https://www.productsup.com/glossary/term/pim-vs-dam/",
        "why": "What a PIM and a DAM hold (read 2026-12-23)."
      },
      {
        "title": "Productsup glossary: GDSN data pool",
        "url": "https://www.productsup.com/glossary/term/gdsn-data-pool/",
        "why": "GDSN shares standard product data between suppliers and retailers (read 2026-12-23)."
      },
      {
        "title": "OpenAI developers: Commerce documentation (combined)",
        "url": "https://developers.openai.com/commerce/llms-full.txt",
        "why": "Feed guide asks for stable item_id values (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-ec-xslt",
    "title": "XSLT and XPath: turn one product feed into another",
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "topics": [
      "commerce",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Lets you write and check a small transform that turns a client's product XML into a channel's format, as a delivery consultant at Productsup does.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "tier": "more",
        "ask": "What is XSLT, and how would you use it to turn a client's product file into a channel's feed?",
        "p": "XSLT is a language that turns one XML document into another XML document, a CSV or plain text. I write one rule for each kind of node, not one loop over rows. XPath is the part that picks the nodes, such as `product[price > 100]`. For a product feed, one rule writes an item for each product, and small rules map each field. Then I check the output against the input before it goes live."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "**A rule for each node:** a template says what to write when its pattern matches, and `apply-templates` sends the children to their own rules.",
          "**XPath picks the nodes:** `/catalog/product` is a path, `@sku` is an attribute, `[price > 100]` is a filter, and a path without a `/` in front starts from the current node.",
          "**Namespaces:** Google's fields are in the `g:` namespace, and a path without that prefix finds nothing and gives no error.",
          "**Versions:** libxslt runs 1.0 and Saxon runs 3.0, so ask which engine runs the stylesheet before you use grouping, `replace()` or dates.",
          "**Check before it goes live:** count products in and out, compare one record by hand, test an empty value and an `&`, and compare with the old output."
        ]
      },
      {
        "part": "who",
        "h": "Who asks this",
        "tier": "more",
        "p": "Most likely the hiring manager for a delivery, implementation or integration job. Productsup's Delivery Consultant posting of 2026-12-22 asks for familiarity with XSLT, or for the aptitude to pick it up quickly. No interview report for that job was found, so prepare for a question and for a small file to transform."
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**A path returns nothing. What do you check first?** The namespace: look for `xmlns` at the top of the file. Then the spelling, the capital letters and the node where the path starts. None of these gives an error.",
          "**Which version of XSLT would you write?** I ask which engine runs it. If nobody knows, I write 1.0. libxslt runs it, and so does Saxon, in most cases with the same result.",
          "**How do you double-check a mapping before it goes live?** I count products in and out, compare one record by hand, test an empty value and an `&`, and compare the old output with the new one.",
          "**An export fails with \"XSL Transformation Failed\". What now?** Productsup's help names two causes: the XML structure changed, or the XSLT is invalid. I compare the stylesheet with today's XML.",
          "**What XSLT have you written, and how would you learn more this week?** If none in production, say so first. Name the small transform you built and how you checked it. Then name the next step: reading one of the team's stylesheets."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: `//price` finds nothing, so the client's file has no prices. Right: a name without a prefix means no namespace. Declare the file's namespace in the stylesheet with a prefix, and use that prefix in the path."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: `test=\"price\"` proves that the product has a price. Right: it is true for any `price` element, even an empty one. Test `normalize-space(price)`, which is false when there is no text."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: set a variable inside `choose` and read it later, as in Python. Right: it ends with the element that holds it, and it can't be changed. Put the whole `choose` inside one `variable`."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: `version=\"2.0\"` at the top lets any engine run `for-each-group`. Right: the engine decides. In a test, `xsltproc` printed `only 1.1 features are supported`, left out every group and still ended with exit code 0."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "XSLT (Extensible Stylesheet Language Transformations) is a language for turning one XML document into another document. The result can be XML, HTML or plain text, such as a CSV. An engine reads two files: the input and your stylesheet. It writes a new document and never changes the input. The stylesheet is XML too. XPath is the smaller language inside it, which picks nodes and computes values. A node is one piece of the file: an element, an attribute, a piece of text or a comment. If you write Python, the order of work is what feels new. A script loops over rows and builds each output line. A stylesheet is a list of rules, and each rule says what to write when the engine meets a certain kind of node."
      },
      {
        "part": "deep",
        "h": "Deep dive: what you know from Python and SQL, in XSLT 1.0",
        "tier": "less",
        "table": {
          "head": [
            "You know",
            "In XSLT 1.0",
            "Watch out"
          ],
          "rows": [
            [
              "`for row in rows`",
              "A template with `match=\"product\"`, or `xsl:for-each`",
              "Templates are the usual style; a loop is fine for a flat list"
            ],
            [
              "`row[\"price\"]`",
              "`<xsl:value-of select=\"price\"/>`",
              "The path starts from the current node"
            ],
            [
              "`f\"{price:.2f} USD\"`",
              "`concat(format-number(price, '0.00'), ' USD')`",
              "Text that is not a number becomes `NaN`"
            ],
            [
              "`if`, `elif`, `else`",
              "`xsl:choose` with `xsl:when` and `xsl:otherwise`",
              "`xsl:if` exists too, but it has no else"
            ],
            [
              "`label = \"new\"`",
              "`<xsl:variable name=\"label\" select=\"'new'\"/>`",
              "Read it as `$label`; it can't be changed, and text needs its own quotes"
            ],
            [
              "`def money(amount)`",
              "`<xsl:template name=\"money\">`, run by `xsl:call-template`",
              "The argument is an `xsl:param`, filled by `xsl:with-param`"
            ],
            [
              "A command-line argument",
              "An `xsl:param` at the top of the stylesheet",
              "`xsltproc --stringparam` fills it"
            ],
            [
              "`WHERE price < 100`",
              "`product[price &lt; 100]`",
              "Write `<` as `&lt;`, because the stylesheet is XML; `>` is fine"
            ],
            [
              "`COUNT(*)`, `SUM(price)`",
              "`count(//product)`, `sum(//price)`",
              "One bad price turns the whole sum into `NaN`"
            ],
            [
              "`ORDER BY price`",
              "`<xsl:sort select=\"price\" data-type=\"number\"/>`",
              "Without `data-type` it sorts as text, so 129.99 comes before 18"
            ],
            [
              "`GROUP BY brand`",
              "`xsl:key` with `generate-id()`",
              "2.0 has `xsl:for-each-group`, which is much shorter"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Productsup's posting of 2026-12-22 lists XSLT transformations next to new channel setups, channel maintenance and mapping tasks. Its help pages show two places for a stylesheet. On import, the setting \"Transform XML with XSLT\" changes a client's XML before the platform reads it. The help names nested product variants as a common use. On export, an XSL template changes the XML file after the platform has written it, for example to rename or restructure the tags for one channel. The platform takes XSLT 3.0 and older. Its own sample for BMEcat, a catalog format, is marked version 2.0 and starts with the identity template. When a stylesheet fails on export, the error log shows code 10370, \"XSL Transformation Failed\"."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "Read: the engine loads the input and the stylesheet as trees of nodes. Both must be well-formed XML, so every tag is closed and a plain `&` is written `&amp;`.",
          "Start: it begins at the top of the input and looks for a template whose `match` pattern fits.",
          "Choose: when two templates fit, the more specific one runs. A plain name such as `color` has priority 0, and a pattern with a path or a condition has 0.5. In a tie, `xsltproc` takes the last one in the file, but the 1.0 standard also lets an engine stop with an error.",
          "Write: inside a template, a tag without the `xsl:` prefix goes to the output as it is. An element with the prefix is an instruction.",
          "Fill in: `<xsl:value-of select=\"price\"/>` writes the text of a node. The path starts at the current node: the one that the template matched, or the one that `for-each` is on.",
          "Go on: `<xsl:apply-templates/>` sends the children to their own templates. With a `select`, only the chosen nodes go.",
          "Fall back: a node without a template gets a built-in rule, which goes on to its children and writes their text. So an empty stylesheet prints all the text of the file, without the tags.",
          "Save: `xsl:output` sets the format. In 1.0 it is `xml`, `html` or `text`. For a CSV, choose `text` and write the separators and line breaks yourself."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: the sample file",
        "tier": "less",
        "p": "Most examples below read this file, `products.xml`. It has 4 products and the usual problems: an `&` in a name, extra spaces, prices without 2 decimals, an empty color and an empty barcode. To follow along on a Mac, save it in a folder and open Terminal there. macOS has both tools built in: `xmllint` tests a path, and `xsltproc` runs a stylesheet."
      },
      {
        "part": "deep",
        "tier": "less",
        "code": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<catalog currency=\"USD\">\n  <product sku=\"A100\">\n    <name>Linen Shirt</name>\n    <details>Light shirt for summer.</details>\n    <price>45</price><stock>yes</stock><group>shirts</group>\n    <brand>Northfield</brand><barcode>614141000012</barcode>\n    <color>Blue</color>\n  </product>\n  <product sku=\"A200\">\n    <name>Salt &amp; Pepper Set</name>\n    <details>Two oak shakers.</details>\n    <price>12.5</price><stock>no</stock><group>kitchen</group>\n    <brand>Harbor</brand><barcode>614141000029</barcode>\n    <color/>\n  </product>\n  <product sku=\"A300\">\n    <name>  Rain   Jacket </name>\n    <details>Waterproof, with a hood.</details>\n    <price>129.99</price><stock>yes</stock><group>jackets</group>\n    <brand>Northfield</brand><barcode>614141000036</barcode>\n    <color>Black</color>\n  </product>\n  <product sku=\"A400\">\n    <name>Name Mug</name>\n    <details>Mug with a printed name.</details>\n    <price>18</price><stock>yes</stock><group>gifts</group>\n    <brand>Harbor</brand><barcode/>\n    <color>White</color>\n  </product>\n</catalog>"
      },
      {
        "part": "deep",
        "h": "Deep dive: XPath paths, tried on the sample file",
        "tier": "less",
        "table": {
          "head": [
            "Path",
            "What it picks",
            "Result"
          ],
          "rows": [
            [
              "`/catalog/product`",
              "Products directly under the root element",
              "4 products"
            ],
            [
              "`//product`",
              "Products at any depth",
              "4 products"
            ],
            [
              "`//product/@sku`",
              "An attribute of each product",
              "`A100`, `A200`, `A300`, `A400`"
            ],
            [
              "`//product[price > 100]/@sku`",
              "Only products that pass the filter",
              "`A300`"
            ],
            [
              "`//product[@sku = 'A200']/price`",
              "A filter on an attribute, then down to a child",
              "`12.5`"
            ],
            [
              "`//product[1]/@sku`",
              "The first product inside each parent",
              "`A100`"
            ],
            [
              "`//product[last()]/@sku`",
              "The last product inside each parent",
              "`A400`"
            ],
            [
              "`//product[1]/name/text()`",
              "The text inside an element",
              "`Linen Shirt`"
            ],
            [
              "`//price[. > 100]/../@sku`",
              "`.` is the node being tested, and `..` goes up to its parent",
              "`A300`"
            ],
            [
              "`//product[not(normalize-space(barcode))]/@sku`",
              "Products whose barcode is empty or missing",
              "`A400`"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "tier": "less",
        "ul": [
          "Test a path alone before you put it in a stylesheet: `xmllint --xpath \"//product[price > 100]/@sku\" products.xml`. It prints an attribute with its name, here `sku=\"A300\"`, and an element with its tags.",
          "A path that starts with `/` or `//` starts at the top of the file again, even inside a loop. In the rule for `product`, write `name`, not `//name`.",
          "The part in square brackets is called a predicate. `[1]` counts inside each parent, so `//product[1]` can return many products. `(//product)[1]` returns one.",
          "When a path picks several nodes, `value-of` in 1.0 writes only the first one."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: the XPath functions to know first",
        "tier": "less",
        "table": {
          "head": [
            "Use",
            "Example",
            "Result"
          ],
          "rows": [
            [
              "Join text",
              "`concat('45.00', ' ', 'USD')`",
              "`45.00 USD`"
            ],
            [
              "Cut at a separator",
              "`substring-before('45.00 USD', ' ')`",
              "`45.00`; without the separator the result is empty"
            ],
            [
              "Remove extra spaces",
              "`normalize-space(name)` on `A300`",
              "`Rain Jacket`"
            ],
            [
              "Swap single characters",
              "`translate('12,50', ',', '.')`",
              "`12.50`; it can't replace whole words"
            ],
            [
              "Format a number",
              "`format-number(45, '0.00')`",
              "`45.00`; in 1.0 it belongs to XSLT, so `xmllint` does not know it"
            ],
            [
              "Look for text",
              "`contains('Linen Shirt', 'shirt')`",
              "`false`, because capital letters count"
            ],
            [
              "Count nodes",
              "`count(//product)`",
              "`4`"
            ],
            [
              "Add numbers",
              "`sum(//price)`",
              "`205.49`"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "tier": "less",
        "p": "XPath 2.0 and later add `replace()`, `tokenize()`, `matches()`, `upper-case()`, `lower-case()`, `ends-with()`, `string-join()`, `distinct-values()`, `avg()` and `current-date()`. A 1.0 engine has none of them. `xmllint` stops at the first one with `function replace not found`."
      },
      {
        "part": "deep",
        "h": "Deep dive: a loop, a sort and a named template in one CSV example",
        "tier": "less",
        "p": "XSLT can also write plain text. This stylesheet makes a price list with the cheapest product first. `for-each` is the loop, and `sort` sets its order. `call-template` runs the template named `money`, like a function with one argument. `&#10;` is a line break."
      },
      {
        "part": "deep",
        "tier": "less",
        "code": "<xsl:stylesheet version=\"1.0\"\n    xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\">\n  <xsl:output method=\"text\"/>\n\n  <xsl:template match=\"/catalog\">\n    <xsl:text>sku;name;price&#10;</xsl:text>\n    <xsl:for-each select=\"product\">\n      <xsl:sort select=\"price\" data-type=\"number\"/>\n      <xsl:value-of select=\"concat(@sku, ';', normalize-space(name), ';')\"/>\n      <xsl:call-template name=\"money\">\n        <xsl:with-param name=\"amount\" select=\"price\"/>\n      </xsl:call-template>\n      <xsl:text>&#10;</xsl:text>\n    </xsl:for-each>\n  </xsl:template>\n\n  <xsl:template name=\"money\">\n    <xsl:param name=\"amount\"/>\n    <xsl:value-of select=\"format-number($amount, '0.00')\"/>\n    <xsl:text> USD</xsl:text>\n  </xsl:template>\n</xsl:stylesheet>"
      },
      {
        "part": "deep",
        "tier": "less",
        "p": "`xsltproc to-csv.xsl products.xml` writes:"
      },
      {
        "part": "deep",
        "tier": "less",
        "code": "sku;name;price\nA200;Salt & Pepper Set;12.50 USD\nA400;Name Mug;18.00 USD\nA100;Linen Shirt;45.00 USD\nA300;Rain Jacket;129.99 USD"
      },
      {
        "part": "deep",
        "h": "Deep dive: the identity template",
        "tier": "less",
        "p": "Many tasks change one thing and keep the rest: drop a field, rename a tag or fix a value. For those, start with the identity template. It copies every node and every attribute as it is. Then add one small template for each change. It runs in place of the copy, because its pattern is more specific."
      },
      {
        "part": "deep",
        "tier": "less",
        "code": "<xsl:stylesheet version=\"1.0\"\n    xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\">\n\n  <!-- Copy every attribute and node as it is -->\n  <xsl:template match=\"@*|node()\">\n    <xsl:copy>\n      <xsl:apply-templates select=\"@*|node()\"/>\n    </xsl:copy>\n  </xsl:template>\n\n  <!-- Then one small rule for each change -->\n  <xsl:template match=\"details\"/>\n  <xsl:template match=\"name\">\n    <title><xsl:apply-templates select=\"@*|node()\"/></title>\n  </xsl:template>\n</xsl:stylesheet>"
      },
      {
        "part": "deep",
        "tier": "less",
        "p": "On the sample file this drops every `details` element, renames `name` to `title` and keeps everything else. The `select` in the rename also keeps any attributes of `name`. Without the identity template, the built-in rules would keep only the text and lose every other tag. In XSLT 3.0 one line does the same job: `<xsl:mode on-no-match=\"shallow-copy\"/>`. That line was not run here, because it needs a 3.0 engine."
      },
      {
        "part": "deep",
        "h": "Deep dive: namespaces and the g: prefix",
        "tier": "less",
        "p": "A namespace is an address that keeps names apart, so Google's `price` is not the same name as a client's `price`. It looks like a web address, but it is only a name. A Google Shopping file declares it once, as `xmlns:g=\"http://base.google.com/ns/1.0\"`, and then writes `g:price`. In XPath 1.0 a name without a prefix means no namespace. So `//price` finds nothing in that file, and no error tells you. This small stylesheet shows it:"
      },
      {
        "part": "deep",
        "tier": "less",
        "code": "<xsl:stylesheet version=\"1.0\"\n    xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\"\n    xmlns:g=\"http://base.google.com/ns/1.0\">\n  <xsl:output method=\"text\"/>\n  <xsl:template match=\"/\">\n    <xsl:value-of select=\"count(//price)\"/>\n    <xsl:text> without the prefix, </xsl:text>\n    <xsl:value-of select=\"count(//g:price)\"/>\n    <xsl:text> with it&#10;</xsl:text>\n  </xsl:template>\n</xsl:stylesheet>"
      },
      {
        "part": "deep",
        "tier": "less",
        "ul": [
          "On the feed from the worked example it prints `0 without the prefix, 4 with it`.",
          "The address must match letter by letter. With `https` in place of `http`, both counts were 0, again without an error.",
          "The prefix is your choice. `shop:price` also found 4 when `xmlns:shop` had the same address.",
          "A prefix that the stylesheet does not declare stops the run. In a `select`, `xsltproc` says `Undefined namespace prefix`.",
          "Some files declare a namespace without a prefix, such as `<catalog xmlns=\"http://shop.example.com/ns\">`. Your path still needs one: declare `xmlns:s` with that address and write `//s:product`.",
          "An attribute without a prefix is in no namespace, so `@sku` works as it is.",
          "The prefix matters in your output too. In an RSS feed, Google ignores `price` without the `g:`. Only `title`, `link` and `description` work without it, because RSS defines them.",
          "To see what a file holds, try `//*[local-name()='price']`. It finds the name in any namespace, so keep it for checks.",
          "From 2.0, `xpath-default-namespace` sets the namespace for element names without a prefix. It was not run here."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: version 1.0 against 2.0 and 3.0",
        "tier": "less",
        "p": "The engine decides what you can use, not the version written in the stylesheet. libxslt runs 1.0 with some extensions. It is the engine in `xsltproc`, in Python's lxml and in PHP's XSL extension. Microsoft's .NET class `XslCompiledTransform` supports 1.0 too. Saxon runs 3.0, and it also runs 2.0 and 1.0 stylesheets. The version at the top still matters there: in a stylesheet marked 1.0, `value-of` writes only the first node on Saxon too. Saxon's help says that a 1.0 stylesheet gives the same result in most cases, but not all. In the table, the code in the 1.0 column was run with `xsltproc`. The last column comes from the W3C and Saxon pages and was not run."
      },
      {
        "part": "deep",
        "tier": "less",
        "table": {
          "head": [
            "Task",
            "In 1.0",
            "In 2.0 or 3.0"
          ],
          "rows": [
            [
              "Group products by brand",
              "`xsl:key` with `generate-id()`",
              "`xsl:for-each-group` (2.0)"
            ],
            [
              "Replace a word",
              "`str:replace()`, an extension in libxslt",
              "`replace()` (2.0)"
            ],
            [
              "Split `red,blue`",
              "`str:tokenize()`, an extension in libxslt",
              "`tokenize()` (2.0)"
            ],
            [
              "Format a date",
              "`substring()` and `concat()`",
              "`format-date()` (2.0)"
            ],
            [
              "Change to capital letters",
              "`translate()` with both alphabets",
              "`upper-case()` (2.0)"
            ],
            [
              "Write all 3 images of a product",
              "`xsl:for-each`; `value-of` writes only the first",
              "`value-of` writes all, with a space between, if the stylesheet is marked 2.0 or later"
            ],
            [
              "Copy whatever has no rule",
              "The identity template",
              "`xsl:mode` with `shallow-copy` (3.0)"
            ],
            [
              "Write several files in one run",
              "Not in the standard; `exsl:document`, an extension in libxslt",
              "`xsl:result-document` (2.0)"
            ],
            [
              "Read JSON",
              "Not in the standard",
              "`json-to-xml()` (3.0)"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: grouping in 1.0, to recognize when you see it",
        "tier": "less",
        "p": "Old stylesheets group with a trick called the Muenchian method. A key indexes the products by brand. The loop keeps a product only if it is the first one in its brand's list. The braces in `name=\"{brand}\"` write a value into an attribute."
      },
      {
        "part": "deep",
        "tier": "less",
        "code": "<xsl:stylesheet version=\"1.0\"\n    xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\">\n  <xsl:output indent=\"yes\"/>\n  <xsl:key name=\"by-brand\" match=\"product\" use=\"brand\"/>\n\n  <xsl:template match=\"/catalog\">\n    <brands>\n      <!-- Keep a product only if it is the first of its brand -->\n      <xsl:for-each select=\"product[generate-id() =\n                            generate-id(key('by-brand', brand)[1])]\">\n        <brand name=\"{brand}\"\n               products=\"{count(key('by-brand', brand))}\"/>\n      </xsl:for-each>\n    </brands>\n  </xsl:template>\n</xsl:stylesheet>"
      },
      {
        "part": "deep",
        "tier": "less",
        "p": "On the sample file it writes:"
      },
      {
        "part": "deep",
        "tier": "less",
        "code": "<?xml version=\"1.0\"?>\n<brands>\n  <brand name=\"Northfield\" products=\"2\"/>\n  <brand name=\"Harbor\" products=\"2\"/>\n</brands>"
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example: 4 products into a Google Shopping style feed",
        "tier": "less",
        "p": "The input is the sample file. The rules: write each price with 2 decimals and the currency. Map `yes` to `in_stock` and anything else to `out_of_stock`. Map the shop's groups to Google's category numbers: 212 is Shirts & Tops, 5598 is Coats & Jackets, and 676 is Salt & Pepper Shakers. Leave empty fields out. Flag a product without a GTIN, so that a person looks at it. Save this as `to-google.xsl`:"
      },
      {
        "part": "deep",
        "tier": "less",
        "code": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<xsl:stylesheet version=\"1.0\"\n    xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\"\n    xmlns:g=\"http://base.google.com/ns/1.0\">\n  <xsl:output method=\"xml\" encoding=\"UTF-8\" indent=\"yes\"/>\n  <xsl:param name=\"site\" select=\"'https://shop.example.com'\"/>\n\n  <!-- 1. The frame, written once -->\n  <xsl:template match=\"/catalog\">\n    <rss version=\"2.0\">\n      <channel>\n        <title>Example shop</title>\n        <link><xsl:value-of select=\"$site\"/></link>\n        <description>Product feed</description>\n        <xsl:apply-templates select=\"product\"/>\n      </channel>\n    </rss>\n  </xsl:template>\n\n  <!-- 2. One item per product -->\n  <xsl:template match=\"product\">\n    <xsl:variable name=\"category\">\n      <xsl:choose>\n        <xsl:when test=\"group = 'shirts'\">212</xsl:when>\n        <xsl:when test=\"group = 'jackets'\">5598</xsl:when>\n        <xsl:when test=\"group = 'kitchen'\">676</xsl:when>\n      </xsl:choose>\n    </xsl:variable>\n    <item>\n      <g:id><xsl:value-of select=\"@sku\"/></g:id>\n      <g:link>\n        <xsl:value-of select=\"concat($site, '/p/', @sku)\"/>\n      </g:link>\n      <g:image_link>\n        <xsl:value-of select=\"concat($site, '/img/', @sku, '.jpg')\"/>\n      </g:image_link>\n      <xsl:apply-templates select=\"name | details | price | stock\"/>\n      <xsl:apply-templates select=\"brand | barcode | color\"/>\n      <xsl:if test=\"$category != ''\">\n        <g:google_product_category>\n          <xsl:value-of select=\"$category\"/>\n        </g:google_product_category>\n      </xsl:if>\n      <xsl:if test=\"not(normalize-space(barcode))\">\n        <xsl:comment> CHECK: no GTIN </xsl:comment>\n      </xsl:if>\n    </item>\n  </xsl:template>\n\n  <!-- 3. One rule per field -->\n  <xsl:template match=\"name\">\n    <g:title><xsl:value-of select=\"normalize-space(.)\"/></g:title>\n  </xsl:template>\n  <xsl:template match=\"details\">\n    <g:description><xsl:value-of select=\".\"/></g:description>\n  </xsl:template>\n  <xsl:template match=\"price\">\n    <g:price>\n      <xsl:value-of select=\"format-number(., '0.00')\"/>\n      <xsl:text> </xsl:text>\n      <xsl:value-of select=\"/catalog/@currency\"/>\n    </g:price>\n  </xsl:template>\n  <xsl:template match=\"stock\">\n    <g:availability>\n      <xsl:choose>\n        <xsl:when test=\". = 'yes'\">in_stock</xsl:when>\n        <xsl:otherwise>out_of_stock</xsl:otherwise>\n      </xsl:choose>\n    </g:availability>\n  </xsl:template>\n  <xsl:template match=\"brand\">\n    <g:brand><xsl:value-of select=\".\"/></g:brand>\n  </xsl:template>\n  <xsl:template match=\"barcode\">\n    <g:gtin><xsl:value-of select=\".\"/></g:gtin>\n  </xsl:template>\n  <xsl:template match=\"color\">\n    <g:color><xsl:value-of select=\".\"/></g:color>\n  </xsl:template>\n\n  <!-- 4. An empty field writes nothing -->\n  <xsl:template match=\"product/*[not(normalize-space(.))]\"/>\n</xsl:stylesheet>"
      },
      {
        "part": "deep",
        "tier": "less",
        "p": "Run `xsltproc to-google.xsl products.xml > feed.xml`. The output is:"
      },
      {
        "part": "deep",
        "tier": "less",
        "code": "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<rss xmlns:g=\"http://base.google.com/ns/1.0\" version=\"2.0\">\n  <channel>\n    <title>Example shop</title>\n    <link>https://shop.example.com</link>\n    <description>Product feed</description>\n    <item>\n      <g:id>A100</g:id>\n      <g:link>https://shop.example.com/p/A100</g:link>\n      <g:image_link>https://shop.example.com/img/A100.jpg</g:image_link>\n      <g:title>Linen Shirt</g:title>\n      <g:description>Light shirt for summer.</g:description>\n      <g:price>45.00 USD</g:price>\n      <g:availability>in_stock</g:availability>\n      <g:brand>Northfield</g:brand>\n      <g:gtin>614141000012</g:gtin>\n      <g:color>Blue</g:color>\n      <g:google_product_category>212</g:google_product_category>\n    </item>\n    <item>\n      <g:id>A200</g:id>\n      <g:link>https://shop.example.com/p/A200</g:link>\n      <g:image_link>https://shop.example.com/img/A200.jpg</g:image_link>\n      <g:title>Salt &amp; Pepper Set</g:title>\n      <g:description>Two oak shakers.</g:description>\n      <g:price>12.50 USD</g:price>\n      <g:availability>out_of_stock</g:availability>\n      <g:brand>Harbor</g:brand>\n      <g:gtin>614141000029</g:gtin>\n      <g:google_product_category>676</g:google_product_category>\n    </item>\n    <item>\n      <g:id>A300</g:id>\n      <g:link>https://shop.example.com/p/A300</g:link>\n      <g:image_link>https://shop.example.com/img/A300.jpg</g:image_link>\n      <g:title>Rain Jacket</g:title>\n      <g:description>Waterproof, with a hood.</g:description>\n      <g:price>129.99 USD</g:price>\n      <g:availability>in_stock</g:availability>\n      <g:brand>Northfield</g:brand>\n      <g:gtin>614141000036</g:gtin>\n      <g:color>Black</g:color>\n      <g:google_product_category>5598</g:google_product_category>\n    </item>\n    <item>\n      <g:id>A400</g:id>\n      <g:link>https://shop.example.com/p/A400</g:link>\n      <g:image_link>https://shop.example.com/img/A400.jpg</g:image_link>\n      <g:title>Name Mug</g:title>\n      <g:description>Mug with a printed name.</g:description>\n      <g:price>18.00 USD</g:price>\n      <g:availability>in_stock</g:availability>\n      <g:brand>Harbor</g:brand>\n      <g:color>White</g:color>\n      <!-- CHECK: no GTIN -->\n    </item>\n  </channel>\n</rss>"
      },
      {
        "part": "deep",
        "tier": "less",
        "ul": [
          "The last template matches any empty field. Its pattern has a condition, so it wins over the plain `color` and `barcode` templates. That is why `A200` has no color and `A400` has no GTIN.",
          "The engine wrote `&amp;` in the title of `A200` by itself. Never escape by hand.",
          "`A400` has no category, because no `when` was true and there is no `otherwise`. That is allowed: the attribute is optional, and Google assigns a category itself.",
          "The flag is an XML comment, so it is not product data. `xsl:message` would write the note to the log instead.",
          "Don't answer a missing GTIN with `identifier_exists` set to `no`. Google wants that only for a product that truly has no identifiers: no GTIN, and no brand with a part number.",
          "The feed is short on purpose. For clothing, such as `A100` and `A300`, Google also requires size, gender and age group in the US."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: nested variants, one item per size",
        "tier": "less",
        "p": "Clients often put the sizes inside the product. Google wants each variant as its own product, with one shared `item_group_id`. This is the import case that Productsup's help names. The input:"
      },
      {
        "part": "deep",
        "tier": "less",
        "code": "<shop>\n  <product id=\"T1\">\n    <name>Tee</name>\n    <variant sku=\"T1-S\"><size>S</size><price>20</price></variant>\n    <variant sku=\"T1-L\"><size>L</size><price>22</price></variant>\n  </product>\n  <product id=\"M1\"><name>Mug</name><price>9</price></product>\n</shop>"
      },
      {
        "part": "deep",
        "tier": "less",
        "p": "The rule matches `variant`, and `..` goes up to the product for the shared fields:"
      },
      {
        "part": "deep",
        "tier": "less",
        "code": "<xsl:stylesheet version=\"1.0\"\n    xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\">\n  <xsl:output indent=\"yes\"/>\n\n  <xsl:template match=\"/shop\">\n    <products>\n      <xsl:apply-templates select=\"product/variant\"/>\n    </products>\n  </xsl:template>\n\n  <xsl:template match=\"variant\">\n    <product>\n      <id><xsl:value-of select=\"@sku\"/></id>\n      <item_group_id><xsl:value-of select=\"../@id\"/></item_group_id>\n      <title><xsl:value-of select=\"concat(../name, ', ', size)\"/></title>\n      <price><xsl:value-of select=\"price\"/></price>\n    </product>\n  </xsl:template>\n</xsl:stylesheet>"
      },
      {
        "part": "deep",
        "tier": "less",
        "p": "It writes `Tee, S` and `Tee, L`, and it also has a fault. The mug has no variant, so no path selects it and it is gone. The input has 3 things to sell and the output has 2, which a count shows at once. The fix is `select=\"product/variant | product[not(variant)]\"`, plus a template for `product`. Then the output has all 3."
      },
      {
        "part": "deep",
        "h": "Deep dive: an exercise: find 3 faults",
        "tier": "less",
        "p": "The goal is a CSV with the id, title and price of every product that has a GTIN. The right result has one line for `B10` and one for `B30`. The stylesheet runs without an error, and its output is wrong. Find the 3 faults before you open the heading \"Deep dive: the answer to the exercise\". The input:"
      },
      {
        "part": "deep",
        "tier": "less",
        "code": "<rss version=\"2.0\" xmlns:g=\"http://base.google.com/ns/1.0\">\n  <channel>\n    <item>\n      <g:id>B10</g:id><g:title>Canvas Bag</g:title>\n      <g:price>24.00 USD</g:price><g:gtin>614141000043</g:gtin>\n    </item>\n    <item>\n      <g:id>B20</g:id><g:title>Wool Hat</g:title>\n      <g:price>19.50 USD</g:price><g:gtin/>\n    </item>\n    <item>\n      <g:id>B30</g:id><g:title>Leather Belt</g:title>\n      <g:price>35.00 USD</g:price><g:gtin>614141000050</g:gtin>\n    </item>\n  </channel>\n</rss>"
      },
      {
        "part": "deep",
        "tier": "less",
        "p": "The stylesheet:"
      },
      {
        "part": "deep",
        "tier": "less",
        "code": "<xsl:stylesheet version=\"1.0\"\n    xmlns:xsl=\"http://www.w3.org/1999/XSL/Transform\"\n    xmlns:g=\"http://base.google.com/ns/1.0\">\n  <xsl:output method=\"text\"/>\n  <xsl:template match=\"/\">\n    <xsl:text>id;title;price&#10;</xsl:text>\n    <xsl:for-each select=\"//item\">\n      <xsl:if test=\"g:gtin\">\n        <xsl:value-of select=\"id\"/>\n        <xsl:text>;</xsl:text>\n        <xsl:value-of select=\"//g:title\"/>\n        <xsl:text>;</xsl:text>\n        <xsl:value-of select=\"substring-before(g:price, ' ')\"/>\n        <xsl:text>&#10;</xsl:text>\n      </xsl:if>\n    </xsl:for-each>\n  </xsl:template>\n</xsl:stylesheet>"
      },
      {
        "part": "deep",
        "tier": "less",
        "p": "What it writes:"
      },
      {
        "part": "deep",
        "tier": "less",
        "code": "id;title;price\n;Canvas Bag;24.00\n;Canvas Bag;19.50\n;Canvas Bag;35.00"
      },
      {
        "part": "deep",
        "h": "Deep dive: check a transform before it goes live",
        "tier": "less",
        "ol": [
          "Keep the old output. Save today's feed before you change the stylesheet.",
          "Check that the new file is well-formed. `xmllint --noout` prints nothing when it is.",
          "Count the products in and the items out. The two numbers must match, or you must be able to explain the difference.",
          "Compare one record by hand, field by field. Then look at the odd ones, such as the product without a GTIN.",
          "Run a small file of bad values: an empty price, a price of `12,50`, an `&` in a name and a stock value that nobody mapped.",
          "Search the output for `NaN` and for empty elements.",
          "Compare the old feed with the new one. Every changed line needs a reason.",
          "Try it where nothing is live. Productsup's help describes a sandbox project for tests, and says not to export from it to live channels."
        ]
      },
      {
        "part": "deep",
        "tier": "less",
        "code": "xmllint --noout feed.xml                                # no output: well-formed\nxmllint --xpath \"count(//product)\" products.xml         # 4\nxmllint --xpath \"count(//item)\" feed.xml                # 4\ngrep -c NaN feed.xml                                    # 0\nxmllint --xpath \"count(//*[not(node())])\" feed.xml      # 0 empty elements\ndiff old-feed.xml feed.xml                              # the lines that changed"
      },
      {
        "part": "deep",
        "tier": "less",
        "p": "The bad values are worth a minute. With the stylesheet of the worked example, `12,50` became `NaN USD`. The empty price left the whole `g:price` out, although Google requires it. A stock value of `Yes` with a capital letter became `out_of_stock`. The `&` came through correctly. None of the three faults gave an error."
      },
      {
        "part": "deep",
        "h": "Deep dive: if you have not used it in production, say so",
        "tier": "less",
        "p": "If you have not written XSLT in production, say so in your first sentence. One follow-up question would show it anyway. Then show how you learn. A model answer for that case: \"I haven't written XSLT in production. I learned it by building a small transform that turns a product file into a Google Shopping style feed. It formats the price, maps stock and category, and flags a product without a GTIN. My first path returned nothing, because I had left out the namespace. Now I count products in and out before I trust a result.\""
      },
      {
        "part": "deep",
        "tier": "less",
        "ul": [
          "Say only what is true for you. Type the worked example yourself, run it, break it and fix it before you use this answer.",
          "Name the fault that you really met, if it was not the namespace.",
          "Keep the input, the stylesheet, the output and the file of bad values ready to show.",
          "Say where your knowledge ends, for example that you have not used `for-each-group` or a 3.0 engine yet.",
          "Link it to what you do know: a filter in a path is like a `WHERE`, and a count in and out is the check you would run on any load."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Leaving out the prefix. The path finds nothing, and no error tells you.",
          "Writing `//title` inside a loop. It starts at the top again, so every row gets the first title of the file.",
          "Testing `test=\"barcode\"` to find products with a barcode. An empty element passes too.",
          "Forgetting the built-in rules. A stylesheet with one template for `name` still prints the text of every other field.",
          "Sorting prices as text, so 129.99 comes before 18.",
          "Escaping by hand. If the file holds `&amp;amp;`, the shop shows `Salt &amp; Pepper`.",
          "Trying to change a variable. Set it once, with the `choose` inside it.",
          "Copying a 2.0 example from the web into a 1.0 engine. Read the `version` in its first lines.",
          "Trusting a run because it gave no error. Most faults here are silent, so count and compare."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**Isn't XSLT deprecated?** In browsers, yes. MDN marks it so, and Chrome planned to stop it in version 158, on 2026-11-17. In a test on 2026-12-23, Chrome 159 no longer ran it. A platform runs its own engine: Productsup's help still lists XSLT 3.0 and older as supported.",
          "**`for-each` or `apply-templates`?** Both work. A loop is easy to read for a flat list. Rules are easier to extend when each field needs its own treatment.",
          "**Why not do it in Python?** On a platform that runs XSLT, the change is part of every import or export. Python fits better for a one-time cleanup or for joining several sources."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: the answer to the exercise",
        "tier": "less",
        "ol": [
          "`select=\"id\"` has no prefix, so it finds nothing and the first column is empty. Write `select=\"g:id\"`.",
          "`//g:title` starts at the top of the file again, so every line gets the first title. Write `select=\"g:title\"`.",
          "`test=\"g:gtin\"` is true for the empty `g:gtin` of `B20`, so its line should not be there. Write `test=\"normalize-space(g:gtin)\"`."
        ]
      },
      {
        "part": "deep",
        "tier": "less",
        "p": "With the 3 changes it writes:"
      },
      {
        "part": "deep",
        "tier": "less",
        "code": "id;title;price\nB10;Canvas Bag;24.00\nB30;Leather Belt;35.00"
      }
    ],
    "check": [
      {
        "q": "`//price` returns nothing on a Google Shopping feed that shows prices. Why, and what fixes it?",
        "a": "A name without a prefix means no namespace, and Google's elements are in one. Declare `xmlns:g` with Google's address and write `//g:price`."
      },
      {
        "q": "What does the identity template do, and when do you start with it?",
        "a": "It copies every node and attribute as it is. Start with it when most of the file stays the same, and add one small template for each change."
      },
      {
        "q": "What do you check before a changed stylesheet goes live?",
        "a": "Products in against items out, one record by hand, an empty value and an `&`, any `NaN`, and the old output against the new one."
      }
    ],
    "sources": [
      {
        "title": "W3C: XSL Transformations (XSLT) Version 1.0",
        "url": "https://www.w3.org/TR/xslt-10/",
        "why": "Templates, priorities, built-in rules, the identity transformation, variables, sorting and output methods (read 2026-12-23)."
      },
      {
        "title": "W3C: XML Path Language (XPath) Version 1.0",
        "url": "https://www.w3.org/TR/xpath-10/",
        "why": "Paths, predicates, a name without a prefix has no namespace, and the core functions (read 2026-12-23)."
      },
      {
        "title": "W3C: XSL Transformations (XSLT) Version 2.0 (Second Edition)",
        "url": "https://www.w3.org/TR/xslt20/",
        "why": "Grouping, dates, several output files, xpath-default-namespace, value-of writing every item, and what changed from 1.0 (read 2026-12-23)."
      },
      {
        "title": "W3C: XSL Transformations (XSLT) Version 3.0",
        "url": "https://www.w3.org/TR/xslt-30/",
        "why": "What version 3.0 adds, such as JSON and xsl:mode, and how it runs a stylesheet marked 1.0 (read 2026-12-23)."
      },
      {
        "title": "MDN: XSLT",
        "url": "https://developer.mozilla.org/en-US/docs/Web/XML/XSLT",
        "why": "What XSLT is; the input is not changed; marked as deprecated for the web (read 2026-12-23)."
      },
      {
        "title": "MDN: XPath functions",
        "url": "https://developer.mozilla.org/en-US/docs/Web/XML/XPath/Reference/Functions",
        "why": "The list of 1.0 functions, with the ones that XSLT adds (read 2026-12-23)."
      },
      {
        "title": "Saxon 13 documentation: What is Saxon?",
        "url": "https://www.saxonica.com/html/documentation13/about/whatis.html",
        "why": "Runs XSLT 3.0, and 2.0 and 1.0 stylesheets (read 2026-12-23)."
      },
      {
        "title": "Saxon 13 documentation: XSLT 1.0 conformance",
        "url": "https://www.saxonica.com/html/documentation13/conformance/xslt10.html",
        "why": "A stylesheet marked 1.0 gives the same result in most cases, but not all (read 2026-12-23)."
      },
      {
        "title": "W3C: XQuery 1.0 and XPath 2.0 Functions and Operators (Second Edition)",
        "url": "https://www.w3.org/TR/2010/REC-xpath-functions-20101214/",
        "why": "The functions that 2.0 added: replace(), tokenize(), upper-case() and the others (read 2026-12-23)."
      },
      {
        "title": "Saxon 13 documentation: xsl:mode",
        "url": "https://www.saxonica.com/html/documentation13/xsl-elements/mode.html",
        "why": "on-no-match shallow-copy is the identity template, new in 3.0 (read 2026-12-23)."
      },
      {
        "title": "GNOME: libxslt (mirror on GitHub)",
        "url": "https://github.com/GNOME/libxslt",
        "why": "Its xslt.h names version 1.0, and its project file says that it has most of the EXSLT functions (read 2026-12-23)."
      },
      {
        "title": "lxml: XPath and XSLT with lxml",
        "url": "https://lxml.de/xpathxslt.html",
        "why": "Python's lxml runs XPath 1.0 and XSLT 1.0 through libxml2 and libxslt (read 2026-12-23)."
      },
      {
        "title": "PHP manual: XSL",
        "url": "https://www.php.net/manual/en/book.xsl.php",
        "why": "PHP's XSL extension uses libxslt (read 2026-12-23)."
      },
      {
        "title": "Microsoft Learn: XslCompiledTransform class",
        "url": "https://learn.microsoft.com/en-us/dotnet/api/system.xml.xsl.xslcompiledtransform",
        "why": ".NET supports the XSLT 1.0 syntax (read 2026-12-23)."
      },
      {
        "title": "Grouping Using the Muenchian Method (jenitennison.com)",
        "url": "https://www.jenitennison.com/xslt/grouping/muenchian.html",
        "why": "The name of the 1.0 grouping method, with keys and generate-id() (read 2026-12-23)."
      },
      {
        "title": "Chrome for Developers: Removing XSLT for a more secure browser",
        "url": "https://developer.chrome.com/docs/web-platform/deprecating-xslt",
        "why": "The plan: off in version 158 on 2026-11-17, except with an origin trial or a company policy until version 176 (read 2026-12-23)."
      },
      {
        "title": "Google Merchant Center Help: RSS 2.0 specification",
        "url": "https://support.google.com/merchants/answer/14987622",
        "why": "The g: namespace, tags without the prefix are ignored, and an example item (read 2026-12-23)."
      },
      {
        "title": "Google Merchant Center Help: Product data specification",
        "url": "https://support.google.com/merchants/answer/7052112",
        "why": "Which attributes are required, also for clothing, and when identifier_exists is no (read 2026-12-23)."
      },
      {
        "title": "Google Merchant Center Help: Price",
        "url": "https://support.google.com/merchants/answer/6324371",
        "why": "Number, then the currency code, with at most 2 decimals (read 2026-12-23)."
      },
      {
        "title": "Google Merchant Center Help: Availability",
        "url": "https://support.google.com/merchants/answer/6324448",
        "why": "The allowed values, such as in_stock and out_of_stock (read 2026-12-23)."
      },
      {
        "title": "Google Merchant Center Help: Google product category",
        "url": "https://support.google.com/merchants/answer/6324436",
        "why": "Optional; Google assigns a category itself (read 2026-12-23)."
      },
      {
        "title": "Google: product taxonomy with numbers",
        "url": "https://www.google.com/basepages/producttype/taxonomy-with-ids.en-US.txt",
        "why": "Category numbers 212, 5598 and 676 (read 2026-12-23)."
      },
      {
        "title": "Google Merchant Center Help: Identifier exists",
        "url": "https://support.google.com/merchants/answer/6324478",
        "why": "Use no only when the product has no identifiers (read 2026-12-23)."
      },
      {
        "title": "Google Merchant Center Help: Item group ID",
        "url": "https://support.google.com/merchants/answer/6324507",
        "why": "Each variant is a separate product with the same item_group_id (read 2026-12-23)."
      },
      {
        "title": "Productsup help: Import your data, advanced settings",
        "url": "https://help.productsup.com/docs/help-center/import-data-feeds/import-your-data-into-productsup-advanced-settings",
        "why": "Transform XML with XSLT on import; versions 3.0 and older (read 2026-12-23)."
      },
      {
        "title": "Productsup help: Import XML files, advanced settings",
        "url": "https://help.productsup.com/docs/help-center/import-data-feeds/import-data-from-internal-systems/import-xml-files-advanced-settings",
        "why": "Nested product variants as a common XSLT use case (read 2026-12-23)."
      },
      {
        "title": "Productsup help: Create and update an export template",
        "url": "https://help.productsup.com/docs/export-template-management/export-templates/create-and-update-an-export-template",
        "why": "An XSL template runs on the XML file after it is created (read 2026-12-23)."
      },
      {
        "title": "Productsup help: Set up BMEcat exports",
        "url": "https://help.productsup.com/docs/help-center/export-data-feeds/special-export-setups/set-up-bmecat-2005-and-bmecat-1-2-exports",
        "why": "A sample stylesheet, version 2.0, that starts with the identity template (read 2026-12-23)."
      },
      {
        "title": "Productsup help: Error log codes and troubleshooting",
        "url": "https://help.productsup.com/docs/help-center/get-started/manage-your-organization-projects-and-sites/error-log-codes-and-troubleshooting-overview",
        "why": "Code 10370, XSL Transformation Failed, its causes and the check (read 2026-12-23)."
      },
      {
        "title": "Productsup help: Use your sandbox project for testing purposes",
        "url": "https://help.productsup.com/docs/help-center/best-practices/use-your-sandbox-project-for-testing-purposes",
        "why": "A place to test, with no exports to live channels (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-ec-agentic",
    "title": "Agentic commerce: UCP, ACP, AP2 and Shopify's agent tools",
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "topics": [
      "commerce",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Lets you explain in plain words how AI assistants find products, check out and pay, and what a merchant has to expose, as of December 2026.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "tier": "less",
        "ask": "What is agentic commerce, and what does a merchant need to sell through AI assistants?",
        "p": "Agentic commerce means an AI assistant finds, buys and pays for products for a shopper. The Universal Commerce Protocol (UCP), launched by Google in 2026, and OpenAI and Stripe's Agentic Commerce Protocol (ACP) both cover catalogs, carts, checkout and orders; the Agent Payments Protocol (AP2) records what the shopper approved. The merchant stays the merchant of record (the seller), so it needs accurate product data, an agent-ready checkout, payment token support and order updates."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "less",
        "ul": [
          "**UCP:** an open standard for catalog search, carts, identity linking, checkout and orders that works with MCP, A2A (Agent2Agent) and AP2, and that Google uses for checkout in AI Mode and Gemini with Google Pay.",
          "**ACP:** OpenAI and Stripe's checkout standard launched with ChatGPT's Instant Checkout on 2025-09-29, though OpenAI's commerce docs, read on 2026-12-23, describe feeds, browser checkout with ChatGPT Wallet and plugins without mentioning it.",
          "**AP2:** it records the shopper's approval as signed mandates, open (limits such as a budget, for an agent acting alone) or closed (one exact cart and amount).",
          "**Shopify:** Agentic Storefronts (Winter '26 Edition, 2025-12-10), on by default for eligible stores, list products in ChatGPT, Google AI Mode and Gemini, Microsoft Copilot and Meta, while developers use the Catalog API, Cart MCP and Checkout MCP.",
          "**What breaks:** feed prices and stock that drift from checkout, firewalls that block the assistant's browser, fraud rules that misread agent traffic, and payment credentials reused beyond the one approved purchase."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "less",
        "ul": [
          "**Who is the merchant of record when ChatGPT or Gemini checks out?** The merchant: ACP, Google and Shopify all say the business stays the merchant of record, taking payment through its own provider and owning fulfillment, returns and support.",
          "**How does the merchant get paid without seeing the card?** Through a token instead of the card number: with ChatGPT Wallet the merchant gets a network token and ties it to the card account with the Payment Account Reference (PAR).",
          "**UCP or ACP: which should a Shopify merchant build?** Usually neither by hand: Agentic Storefronts and Shopify Catalog connect the store to the AI channels, and orders arrive in the Shopify admin with channel or referrer attribution.",
          "**How does Productsup fit in?** Its AI channels (2026-03-22) publish client catalogs to platforms such as OpenAI and Perplexity, and AI Visibility (2026-07-08) is for product discoverability in ChatGPT, Gemini, Google AI Mode and Perplexity."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "less",
        "trap": "Wrong: the AI company becomes the seller, so returns and chargebacks are its problem. Right: in UCP, ACP and Shopify's agentic channels the merchant stays the merchant of record and handles payment, fulfillment, returns and support."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "less",
        "trap": "Wrong: once products are in product feeds, every assistant can sell them. Right: each AI platform decides which businesses take part, per ACP's site, and Shopify shows products in AI channels only if they qualify for Shopify Catalog."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "less",
        "trap": "Wrong: one approval lets the agent charge the card again later. Right: OpenAI's payment guide says not to reuse or save that credential for another purchase; for later buying, AP2 uses an open mandate with limits."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "less",
        "trap": "Wrong: new protocols make product feeds obsolete. Right: every channel still starts from product data: Google added conversational attributes to Merchant Center, OpenAI takes product feeds, and Shopify shares products through its catalog."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is: the three protocols",
        "tier": "less",
        "table": {
          "head": [
            "Protocol",
            "Started by",
            "Covers",
            "State on 2026-12-23"
          ],
          "rows": [
            [
              "UCP",
              "Google, 2026-01-11, with Shopify, Etsy, Wayfair, Target and Walmart",
              "Catalog, cart, identity linking (OAuth 2.0), checkout and orders, over REST or JSON-RPC",
              "Open standard; checkout in Google AI Mode, Gemini and, in the US, YouTube Ads; Shopify builds on it"
            ],
            [
              "ACP",
              "OpenAI and Stripe, 2025-09-29",
              "Checkout and payment credentials; since version 2026-04-17 also cart, product feed, orders, authentication and MCP",
              "Open source, in beta, maintained by OpenAI and Stripe; OpenAI's current commerce docs do not mention it"
            ],
            [
              "AP2",
              "Google, 2025-09-16",
              "Signed mandates that prove what the shopper approved",
              "Version 0.2 adds payments with no human present; given to the FIDO Alliance in April 2026; works with A2A and UCP"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Neither posting names agentic commerce, so it is tagged Less important: it is background for the hiring manager and for questions about where each company is going. Shopify cut jobs in its partnerships division in January 2026 to focus more on agentic commerce, and its Fall '26 Edition offers, in early access, commission on sales that developers drive through the Catalog API. Productsup's 2026 launches (AI channels, AI Enrich, AI Visibility, Productsup Kai and Productsup MCP) all aim at AI shopping; its AI channels publish catalogs to AI platforms in API, JSON or XML formats. A delivery consultant may be asked what an AI channel needs from a client's feed; a partner architect may be asked how a partner's product shows up when an agent buys."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step: one agent purchase",
        "tier": "less",
        "ol": [
          "Discover: the shopper asks an assistant, which searches product data from feeds, a catalog such as Shopify's Global Catalog, or the web.",
          "Negotiate: the agent and the business say what each supports; in Shopify's UCP setup the agent publishes a profile at a well-known address and gets a trust tier that sets its rate limits and tools.",
          "Cart: the agent builds a cart with the business's cart tool, and the business returns the total with tax and shipping.",
          "Consent: the shopper reviews the items, total and payment method and approves; under AP2 that approval becomes a signed mandate.",
          "Pay: a payment token, not the card number, goes to the merchant's payment provider, and the merchant accepts or declines.",
          "Complete or hand off: checkout completes inside the agent when the business allows it, or the agent returns a link to finish on the merchant's own checkout page (OpenAI's plugin guide calls it `continue_url`). On Shopify, an agent needs Shopify's permission to complete checkout itself.",
          "After the sale: order status, shipping, refunds and returns flow back to the agent, on Shopify through order webhooks in UCP format."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example: one Shopify store, two assistants",
        "tier": "less",
        "table": {
          "head": [
            "Step",
            "ChatGPT",
            "Google AI Mode or Gemini"
          ],
          "rows": [
            [
              "Where the merchant turns it on",
              "Shopify admin: Sales channels, then Agentic",
              "Shopify admin: Sales channels, then Agentic"
            ],
            [
              "Checkout",
              "The store's own checkout in ChatGPT's in-app browser, or in the chat when agentic checkout is on",
              "Shopify-powered agentic checkout tools, when the merchant turns them on"
            ],
            [
              "Payment",
              "The store checkout's own payment methods; ChatGPT Wallet can supply a card token (OpenAI, 2026-11-13)",
              "Google Pay on Google surfaces (Google, 2026-01-11)"
            ],
            [
              "Seller",
              "The merchant, as merchant of record",
              "The merchant, as merchant of record"
            ],
            [
              "Where the order lands",
              "Shopify admin, with channel or referrer attribution",
              "Shopify admin, with channel or referrer attribution"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Blocking the assistant's browser at the CDN or firewall, so purchases fail; OpenAI asks businesses to recognize its signed requests (Web Bot Auth).",
          "Letting the feed's price or stock drift from checkout, so the agent quotes one price and checkout charges another.",
          "Treating the payment token like a card on file and charging it again.",
          "Assuming one protocol has won: as of December 2026 Shopify supports UCP and ChatGPT, Google uses UCP, and OpenAI's own docs center on feeds, browser checkout and plugins.",
          "Quoting rollout dates as fact: in May 2026 Google promised UCP checkout in Canada and Australia in the coming months. On 2026-12-10 it said Shopify is expanding it to all eligible merchants there and in the US. Check the current state first."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**What does a merchant need for an AI channel?** Product data with stable ids, prices and stock that match checkout, a checkout agents can use (protocol, plugin or browser page), payment token acceptance, and order updates.",
          "**What is WebMCP?** Shopify's Fall '26 Edition describes it as structured tools that online stores register for agents to use."
        ]
      }
    ],
    "check": [
      {
        "q": "What does each of UCP, ACP and AP2 cover?",
        "a": "UCP covers catalog, cart, identity linking, checkout and orders; ACP covers checkout, payment credentials and, since April 2026, cart, feed and orders; AP2 records approval as signed mandates."
      },
      {
        "q": "What is the difference between an open and a closed AP2 mandate?",
        "a": "An open mandate holds the shopper's limits, such as item, budget and payment method, for an agent acting alone; a closed one binds an exact cart and amount."
      },
      {
        "q": "Where does a Shopify merchant see orders from AI channels, and what must its products qualify for first?",
        "a": "In the Shopify admin, with channel or referrer attribution; products must be eligible for Shopify Catalog before any AI channel shows them."
      }
    ],
    "sources": [
      {
        "title": "Google: New tech and tools for retailers to succeed in an agentic shopping era (2026-01-11)",
        "url": "https://blog.google/products/ads-commerce/agentic-commerce-ai-tools-protocol-retailers-platforms",
        "why": "UCP launch, co-developers and endorsers, checkout with Google Pay, retailers remain the seller of record, new Merchant Center attributes (read 2026-12-23)."
      },
      {
        "title": "Google: Shopping updates at Google Marketing Live (2026-05-20)",
        "url": "https://blog.google/products-and-platforms/products/shopping/shopping-updates-google-marketing-live",
        "why": "Universal Cart, merchant of record, Canada and Australia rollout, conversational attributes; the update of 2026-12-10 is the post \"UCP checkout expands across Google and more platforms\" (read 2026-12-23)."
      },
      {
        "title": "Universal Commerce Protocol",
        "url": "https://ucp.dev/",
        "why": "Open standard, capabilities, transports, MCP, A2A and AP2, merchant of record (read 2026-12-23)."
      },
      {
        "title": "Shopify: Build agents",
        "url": "https://shopify.dev/docs/agents",
        "why": "Shop MCP, Catalog API, Global and Storefront Catalog, permission to complete checkout (read 2026-12-23)."
      },
      {
        "title": "Shopify: UCP for agents",
        "url": "https://shopify.dev/docs/agents/ucp",
        "why": "Profiles at a well-known address, trust tiers, Cart, Checkout and Order MCP, order webhooks in UCP format (read 2026-12-23)."
      },
      {
        "title": "Shopify Help Center: Agentic storefronts",
        "url": "https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts",
        "why": "AI channels on 2026-12-23, on by default, checkout per channel, Catalog eligibility, Agentic plan, order attribution (read 2026-12-23)."
      },
      {
        "title": "Shopify News: Winter '26 Edition, Agentic Storefronts (2025-12-10)",
        "url": "https://www.shopify.com/news/winter-26-edition-agentic-storefronts",
        "why": "Launch, Shopify Catalog syndication, orders in the admin, merchant of record (read 2026-12-23)."
      },
      {
        "title": "Shopify Editions: Fall '26",
        "url": "https://www.shopify.com/editions/fall2026",
        "why": "UCP /buy and /ask, Google AI Mode and Gemini, Shop skill, WebMCP (read 2026-12-23)."
      },
      {
        "title": "Agentic Commerce Protocol",
        "url": "https://www.agenticcommerce.dev/",
        "why": "Open source, merchant of record, Shared Payment Token, each platform runs its own participation; the parts added in version 2026-04-17 are in its GitHub changelog (read 2026-12-23)."
      },
      {
        "title": "OpenAI: Buy it in ChatGPT (2025-09-29)",
        "url": "https://openai.com/index/buy-it-in-chatgpt/",
        "why": "Instant Checkout launch on ACP, built with Stripe, merchants as merchant of record (read 2026-12-23)."
      },
      {
        "title": "OpenAI: Introducing ChatGPT Wallet (2026-11-13)",
        "url": "https://openai.com/index/introducing-chatgpt-wallet/",
        "why": "Payment tokens from the networks, approval of each purchase, Web Bot Auth (read 2026-12-23)."
      },
      {
        "title": "OpenAI developers: Accept payments",
        "url": "https://developers.openai.com/commerce/guides/accept-payments",
        "why": "Network token and PAR; do not reuse the credential (read 2026-12-23)."
      },
      {
        "title": "Agent Payments Protocol (AP2)",
        "url": "https://ap2-protocol.org/",
        "why": "Checkout and payment mandates, open and closed (read 2026-12-23)."
      },
      {
        "title": "Google: AP2 goes to the FIDO Alliance (2026-04-28)",
        "url": "https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/",
        "why": "Version 0.2 with human-not-present payments; donation to FIDO (read 2026-12-23)."
      },
      {
        "title": "Productsup: AI channels (2026-03-22)",
        "url": "https://www.productsup.com/media/productsup-launches-AI-channels-to-power-product-discovery-in-AI/",
        "why": "Publishing catalogs to OpenAI and Perplexity in API, JSON or XML formats (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-tx-sales",
    "title": "US sales tax: nexus, rates and who files",
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "less"
    },
    "topics": [
      "commerce",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Say when a seller must collect a state's sales tax, how the rate is found, and who files and pays it.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "When does an online seller have to collect sales tax in a US state, and who files it?",
        "tier": "more",
        "p": "A seller must collect a state's sales tax once it has **nexus** there: physical presence or, since the Supreme Court's 2018 Wayfair decision, enough sales into the state, usually around $100,000 a year. More states now count only dollars, not orders. The rate is the buyer's local rate and depends on the product. The seller files returns and remits (pays over) the tax, unless a marketplace facilitator collected it."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "**Physical nexus** (an office, staff or stock in the state) always counts; **economic nexus** comes from sales into the state, such as Virginia's test of more than $100,000 or 200 or more separate sales a year.",
          "The order count is going away: Utah dropped its 200-sale test on 2025-07-01, Illinois on 2026-01-01 and Kentucky on 2026-08-01, so a small seller with many cheap orders may owe nothing there now.",
          "A **marketplace facilitator** (a platform that processes sales for other sellers, such as Shopify's Shop channel since 2025-01-01) collects and remits the tax on those sales instead of the seller.",
          "For a remote seller the rate is the buyer's local rate: in Virginia it is 5.3% in most localities, 6% in Northern Virginia, Central Virginia and Hampton Roads, 6.3% or 7% in a few others, and 1% on groceries everywhere (as of December 2026).",
          "A **tax engine** (software such as Shopify Tax, Avalara or Sovos) finds the rate and the product's taxability at checkout; filing is a separate service, and Shopify's own automated filing ends with sales through 2026-12-31."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**What did Wayfair overrule?** The physical presence rule of Quill (1992) and National Bellas Hess (1967): before 2018, a state could make a seller collect only if the seller was physically present there.",
          "**Who owes the tax if the seller does not collect it?** The buyer owes **use tax** (the same tax, paid by the buyer), and a seller that had nexus can be billed in an audit for what it failed to collect.",
          "**Why does a sale to a business often carry no tax?** The buyer gives an **exemption certificate**, for example to resell the goods; under the Streamlined Sales and Use Tax Agreement, a complete one obtained within 90 days protects the seller.",
          "**How do you check where a client has economic nexus?** Add up sales and orders per state over each state's lookback period (Kentucky uses the previous or current calendar year, Illinois a 12-month period) and compare with that state's test.",
          "**Does Shopify's Shop channel take the whole job off the merchant?** Shopify collects, files and remits on those sales under SC Commerce Services Inc. since 2025-01-01, but says the merchant might still need to report them."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Saying a seller owes tax only where it has an office or a warehouse. That physical presence rule was overruled by Wayfair on 2018-06-21; since then sales alone can create nexus, and each state sets its own test."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Counting orders from an old chart. A seller with $60,000 in 900 orders into Illinois met the 200-sale test in 2025, but since 2026-01-01 Illinois counts only sales of $100,000 or more, so it need not collect there."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Using one rate per state. Virginia alone has 5.3%, 6%, 6.3% and 7% by locality, and 1% on groceries, so a tax engine needs the full delivery address and the product's category, not just the state."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Treating collected tax as revenue. It is money owed to the state (a liability) from the moment it is collected until it is remitted, so it stays out of revenue and is paid over on the next return."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "**Sales tax** is a tax on retail sales that the seller collects from the buyer and pays over to the state; counties, cities and special districts can add their own rates. **Use tax** is its twin, owed by the buyer when a taxable purchase was not taxed. **Nexus** is the link with a state that lets the state make a seller collect: physical (an office, staff, stock in a warehouse) or economic (enough sales into the state). Sales tax is one kind of **indirect tax**, a tax on sales rather than on income. The others are VAT (value added tax), used across Europe and most other countries, and GST (goods and services tax), the name VAT goes by in countries such as Canada and Australia."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Shopify's Partner Solutions Architect onboards tax partners that offer 'tax calculation, filing/remittance, and compliance/fiscalization', and the card for the job expects craft interviews that walk an order from the Buy button to the tax being remitted. The posting puts cross-border and tax partners at the center of the job, so have your closest cross-border or tax project ready, and say what you have learned about the field since. Sovos sells this work as tax determination and filing (it is a certified service provider for US sales tax), so a Sovos interviewer may expect you to know what its customers buy, though its AI Growth Engineer posting is about e-invoices."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "Find nexus, state by state: physical presence, or sales over the state's economic test in its lookback period (Kentucky since 2026-08-01: $100,000 in the previous or current calendar year, no order count).",
          "Leave out sales made through a marketplace facilitator, which collects for them. Virginia says a seller that sells only through such marketplaces generally does not need to register.",
          "Register for a sales tax permit in each state with nexus before collecting there; the state sets how often the seller files (monthly, quarterly or yearly).",
          "At checkout, find the rate for the delivery address (state, county, city, special district) and the product's taxability: groceries, clothing, software and services are taxed differently from state to state.",
          "Skip the tax when a valid exemption certificate is on file for that buyer, and keep a copy.",
          "Collect the tax and keep it out of revenue: it is owed to the state.",
          "File the return for each period and remit the tax by its due date; keep the records and exemption certificates for audits."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, the nexus check",
        "tier": "less",
        "table": {
          "head": [
            "State",
            "Sales in the lookback period",
            "Test as of December 2026",
            "Must collect?"
          ],
          "rows": [
            [
              "Maryland",
              "Home state",
              "Office and stock there",
              "Yes (physical nexus)"
            ],
            [
              "Virginia",
              "$70,000 in 450 orders",
              "More than $100,000, or 200 or more sales",
              "Yes (200 or more sales)"
            ],
            [
              "Illinois",
              "$60,000 in 900 orders",
              "$100,000 only, since 2026-01-01",
              "No"
            ],
            [
              "Kentucky",
              "$40,000 in 350 orders",
              "$100,000 only, since 2026-08-01",
              "No"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: worked example, the tax on one order",
        "tier": "less",
        "p": "The same Maryland store sends one order to Arlington, Virginia: a $120 jacket and $50 of groceries. Tax = $120 x 6% (the Northern Virginia rate) + $50 x 1% (the grocery rate) = $7.20 + $0.50 = $7.70. The same order to a locality at the 5.3% rate pays $6.36 + $0.50 = $6.86. The store files Virginia returns for these sales. Its Illinois and Kentucky orders carry no tax from this store, and those buyers may owe use tax."
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Reading an old threshold chart: Utah, Illinois and Kentucky dropped the order count in 2025 and 2026, and some published charts still show it.",
          "Charging the seller's home rate on remote sales instead of the rate where the buyer receives the goods.",
          "Forgetting exemption certificates: in an audit, a tax-free sale without one becomes tax the seller pays itself.",
          "Assuming a tax engine also files: calculation and filing are separate products, and Shopify's automated filing stops after the December 2026 sales.",
          "Taxing marketplace sales twice: tax the marketplace already collected must not be charged again on the seller's own return."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**What is a certified service provider?** A company certified under the Streamlined agreement to do a seller's sales tax work, free to qualifying sellers in member states that pay it; Avalara, Sovos and TaxCloud are listed."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: Shopify's sales tax options as of December 2026",
        "tier": "less",
        "table": {
          "head": [
            "Option",
            "What it does",
            "Limits"
          ],
          "rows": [
            [
              "Shopify Tax",
              "Calculates tax at checkout for the US, the EU, the UK and Canada",
              "Calculation only; filing is separate"
            ],
            [
              "Automated filing",
              "Filed US returns for Shopify Tax users",
              "Closed to new users; the last returns cover sales through 2026-12-31 (in New York, the quarter to February 2027)"
            ],
            [
              "Shop channel",
              "Shopify collects, files and remits under SC Commerce Services Inc. (since 2025-01-01)",
              "The merchant may still need to report these sales"
            ],
            [
              "Sales tax managed by Shopify",
              "Eligible online US sales go through the Shop marketplace; free until $100,000 of total sales",
              "Early access for some stores opened after 2026-10-27; no in-person (POS) or B2B sales; customer exemptions not applied"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "What two kinds of nexus can make a seller collect a state's sales tax?",
        "a": "Physical nexus, from an office, staff or stock in the state, and economic nexus, from sales into the state above its threshold."
      },
      {
        "q": "What has Kentucky's economic nexus test been since 2026-08-01?",
        "a": "$100,000 of sales into Kentucky in the previous or current calendar year; the 200-transaction test was removed."
      },
      {
        "q": "How much sales tax does a $120 jacket shipped to Arlington, Virginia carry?",
        "a": "$7.20, at the 6% Northern Virginia rate; groceries in the same order would be taxed at 1%."
      }
    ],
    "sources": [
      {
        "title": "South Dakota v. Wayfair, Inc. (Supreme Court, 2018), Cornell Legal Information Institute",
        "url": "https://www.law.cornell.edu/supremecourt/text/17-494",
        "why": "Decided 2018-06-21; South Dakota's $100,000 or 200 test; Quill and National Bellas Hess overruled (read 2026-12-23)."
      },
      {
        "title": "Remote sellers and marketplace facilitators, Virginia Tax",
        "url": "https://www.tax.virginia.gov/remote-sellers-marketplace-facilitators-economic-nexus",
        "why": "Virginia's test of more than $100,000 or 200 or more sales, and the marketplace facilitator rules (read 2026-12-23)."
      },
      {
        "title": "Retail sales and use tax, Virginia Tax",
        "url": "https://www.tax.virginia.gov/retail-sales-and-use-tax",
        "why": "Rates by locality (5.3%, 6%, 6.3%, 7%) and 1% on groceries (read 2026-12-23)."
      },
      {
        "title": "Informational Bulletin FY 2026-12, Illinois Department of Revenue (December 2025)",
        "url": "https://tax.illinois.gov/research/publications/bulletins/fy-2026-12.html",
        "why": "The 200-transaction test removed on 2026-01-01; $100,000 in a 12-month lookback is the only test (read 2026-12-23)."
      },
      {
        "title": "Sales Tax Facts, Summer 2026, Kentucky Department of Revenue",
        "url": "https://revenue.ky.gov/News/Publications/Sales%20Tax%20Newsletters/Sales%20Tax%20Facts%20-%20Summer%202026.pdf",
        "why": "The 200-transaction test removed from KRS 139.340 and 139.450 on 2026-08-01; $100,000 unchanged (read 2026-12-23)."
      },
      {
        "title": "Out-of-state remote sellers, Utah State Tax Commission",
        "url": "https://tax.utah.gov/business/sales-tax/other-sales-tax/out-of-state-remote-sellers/",
        "why": "Utah's 200-transaction test removed on 2025-07-01 (read 2026-12-23)."
      },
      {
        "title": "Certified service providers, Streamlined Sales Tax Governing Board",
        "url": "https://www.streamlinedsalestax.org/certified-service-providers/certified-service-providers-about",
        "why": "What a certified service provider does, free to qualifying sellers, and the list with Avalara, Sovos and TaxCloud (read 2026-12-23)."
      },
      {
        "title": "Streamlined Sales and Use Tax Agreement, as amended through 2025-05-20",
        "url": "https://www.streamlinedsalestax.org/docs/default-source/agreement/ssuta/ssuta-as-amended-through-05-20-25-with-hyperlinks-and-compiler-notes-at-end.pdf",
        "why": "Section 317: a complete exemption certificate obtained within 90 days relieves the seller (read 2026-12-23)."
      },
      {
        "title": "Sales tax on the Shop channel, Shopify Help Center",
        "url": "https://help.shopify.com/en/manual/online-sales-channels/shop/sales-tax",
        "why": "Since 2025-01-01 Shopify collects, files and remits on Shop channel sales under SC Commerce Services Inc. (read 2026-12-23)."
      },
      {
        "title": "Sales tax managed by Shopify, Shopify Help Center",
        "url": "https://help.shopify.com/en/manual/taxes/us/managed-sales-tax",
        "why": "Early access for some stores opened after 2026-10-27, its limits and the $100,000 free tier (read 2026-12-23)."
      },
      {
        "title": "Filing sales tax returns after Shopify Tax automated filing ends, Shopify Help Center",
        "url": "https://help.shopify.com/en/manual/taxes/shopify-tax/automated-filing/filing-partners",
        "why": "Returns filed for sales through 2026-12-31, New York to February 2027; the timeline page says it is closed to new enrollment (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-tx-vat",
    "title": "VAT, duties and the merchant of record in cross-border selling",
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "less"
    },
    "topics": [
      "commerce",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Say who charges VAT on a cross-border order, who pays the duty and when, and what a merchant of record takes over from the merchant.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "How do VAT and duties work on a cross-border order, and what does a merchant of record change?",
        "tier": "more",
        "p": "**VAT** (value added tax) is charged along the chain, but businesses deduct what they paid, so only the consumer bears it. A cross-border order raises three questions: where the sale is taxed (usually the buyer's country), who must register there, and who pays the **duties** (customs taxes on imports). A **merchant of record**, like Global-e in Shopify Managed Markets, is the legal seller, so it charges and remits the tax and handles duties."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "To a business in another EU country, the seller usually charges no VAT: it checks the buyer's VAT number in VIES (the EU's online checker), writes 'reverse charge' on the invoice, and the buyer declares the VAT itself.",
          "To consumers in other EU countries, once such sales pass €10,000 a year in total, the seller charges each buyer's national VAT and can declare it all in one return through the **OSS** (One Stop Shop).",
          "Imported parcels of €150 or less can have their VAT charged at checkout through the **IOSS** (Import One Stop Shop); since 2026-07-01 the EU also charges a flat €3 customs duty per item category in such parcels, until 2028-07-01, and since 2026-11-01 a €2 handling fee per item on all distance sales.",
          "**DDP** (delivered duty paid) means the seller's side pays the duty and import tax before delivery, while **DAP** (delivered at place, which replaced DDU in 2010) leaves them to the buyer at the door.",
          "Low-value relief is ending: the US has suspended its $800 de minimis exemption for all countries since 2025-08-29, and the UK will charge duty on goods of £135 or less from October 2028."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**Who is the importer of record in Managed Markets?** Global-e's terms make Global-e the legal seller, merchant of record and exporter of record, and the shopper the importer of record, the party that answers to customs.",
          "**What does the merchant still own with a merchant of record?** Correct HS codes and countries of origin, EU returns, chargeback costs, and B2B orders, where Managed Markets does not apply and the merchant is its own merchant of record.",
          "**Why are duties at checkout only estimates?** Customs fixes the final amount at entry; Shopify calls them estimates, and adjusts DDP label costs afterwards. In Managed Markets, Global-e guarantees the amount.",
          "**What changed for parcels into the US in 2026?** The $800 exemption stayed suspended after the Supreme Court's 2026-02-20 tariff ruling; a customs (CBP) rule made it indefinite from 2026-06-24, and a 2025 law ends the exemption on 2027-07-01.",
          "**What is fiscalization?** Registering each sale, often each shop receipt, with the tax office as it happens; in Croatia the office returns a code (the JIR) printed on the receipt."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Saying cheap imports into the EU pay no VAT. The €22 VAT exemption ended on 2021-07-01; every import pays VAT, either at checkout through the IOSS (parcels up to €150) or at the door."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Calling a merchant of record a payment provider. A payment provider moves money while the merchant stays the seller; a merchant of record is the seller in law, so it registers for and remits the tax."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Collecting duties at checkout, then shipping DAP. The carrier asks the shopper for the duty again at the door. For orders whose duties were collected, Shopify sells the merchant only DDP labels."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Treating the €150 IOSS limit as fixed. On 2026-11-09 the Council agreed to remove it, and to make marketplaces the deemed supplier on all imported distance sales, from 2028-07-01; as of December 2026 the law is not yet adopted."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "VAT is charged on each sale in the chain. A business charges **output VAT** on its sales, deducts the **input VAT** it paid on its purchases, and pays the tax office the difference, so only the consumer bears the full tax. A **VAT number** identifies a registered business; EU sellers check a buyer's number in VIES. **Duties** are customs taxes on goods crossing a border, set by the goods' HS code (the international number for the type of goods), their origin and their value. An import usually pays both: the duty, and import VAT on the value including the duty. **Landed cost** is everything it takes to get goods to the buyer: price, shipping, insurance, duty and taxes. A **merchant of record** is the company named as the seller on the sale, which carries the tax duties that come with it."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Shopify's Partner Solutions Architect onboards the partners behind cross-border selling: merchants of record such as Global-e in Managed Markets, duty and landed cost providers, and tax partners. The card for the job calls cross-border commerce the core of the job, and expects a craft interview that walks an international order from Buy to remitted tax, with a merchant of record that wants to take over pricing and duties. For Sovos, VAT is the tax that its e-invoices carry and report, so a reverse charge invoice or a VAT total is everyday material, though its posting does not name VAT rules."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step (an order through Managed Markets)",
        "tier": "less",
        "ol": [
          "A shopper in France sees a price in euros. The merchant chose whether duties and taxes are built into the price or shown as a line at checkout.",
          "At checkout Global-e is the seller: it charges the shopper the price, French VAT (20%) and the duty, an amount Global-e guarantees. The merchant must use Shopify Payments.",
          "The merchant ships with a DDP label from a DDP-capable carrier, with each item's HS code and country of origin.",
          "At the border the carrier or its broker clears the parcel and pays the duty and import VAT from what was collected, so nothing is due at the door.",
          "Global-e pays the tax to the tax office or the broker; its terms promise this when the tax was paid at checkout or included in the price.",
          "Returns and chargebacks follow the contract: the merchant handles EU returns and bears chargeback costs, and an order cannot be edited once its label is printed or it is fulfilled."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, one parcel to France",
        "tier": "less",
        "p": "A US store sells one jacket for €100 before tax to a shopper in France, shipped as one parcel worth less than €150 (leave shipping aside to keep the numbers simple). Since 2026-07-01 the EU charges a flat €3 duty per item category in such a parcel, so €3 for the jacket; a jacket and a watch would pay €6 (two categories), five T-shirts €3 (one category). French VAT is 20%, charged at checkout through the IOSS. Since 2026-11-01 a €2 EU handling fee per item comes on top. Under DDP the seller also bills the duty and the fee, and VAT is due on both, because the shopper pays them at checkout: 20% of €105 = €21. Under DAP the seller bills only the €100, so the VAT is €20, and the shopper pays the €3 duty and the €2 fee at the door."
      },
      {
        "part": "deep",
        "h": "Deep dive: worked example, who pays what",
        "tier": "less",
        "table": {
          "head": [
            "Line",
            "DDP (duty paid)",
            "DAP (duty at the door)"
          ],
          "rows": [
            [
              "Shopper pays at checkout",
              "€126: price €100, duty €3, EU handling fee €2, VAT €21",
              "€120: price €100, VAT €20"
            ],
            [
              "Shopper pays at the door",
              "Nothing",
              "€3 duty and €2 EU handling fee, plus any carrier fee"
            ],
            [
              "Who settles with customs",
              "The seller's side, through the carrier or broker",
              "The shopper, through the carrier"
            ],
            [
              "What can go wrong",
              "The duty estimate is off, and the seller absorbs the gap",
              "The shopper refuses the parcel, and it comes back"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Charging your own country's VAT to EU consumers after cross-border sales pass €10,000 a year: the buyer's country's rate applies, declared through the OSS.",
          "Leaving HS codes or countries of origin blank: duty estimates go wrong, and under Managed Markets the merchant answers for them.",
          "Treating DDU as a current Incoterms rule: since 2010 the rule is DAP.",
          "Promising duty-inclusive prices on B2B orders through Managed Markets: B2B orders are outside it, and the merchant is its own merchant of record.",
          "Quoting the $800 US de minimis exemption as if it still applied: it has been suspended since 2025-08-29 and ends by law on 2027-07-01."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**What must a reverse charge invoice show?** The buyer's VAT number and the words 'reverse charge', under Articles 226(4) and 226(11a) of the EU VAT Directive.",
          "**Why did the US suspension survive the tariff ruling?** The Court held that IEEPA (the emergency powers law) does not authorize tariffs, without addressing de minimis, and Executive Order 14388 kept the suspension the same day.",
          "**Who pays for chargebacks with Global-e?** Under Global-e's Shopify terms, the merchant bears chargebacks and their costs, with some cover through Shopify Protect."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: low-value imports as of December 2026",
        "tier": "less",
        "table": {
          "head": [
            "Where",
            "Old relief",
            "As of December 2026",
            "Next"
          ],
          "rows": [
            [
              "US",
              "$800 de minimis",
              "Suspended for all countries since 2025-08-29; a CBP rule of 2026-06-24 keeps it suspended",
              "Ends by law on 2027-07-01"
            ],
            [
              "EU",
              "€22 VAT relief; €150 duty relief",
              "VAT on every import since 2021-07-01; flat €3 duty per item category since 2026-07-01; €2 handling fee per item since 2026-11-01",
              "Normal duties from 2028-07-01; IOSS limit to go (agreed, not adopted)"
            ],
            [
              "UK",
              "£135 duty relief",
              "Still in place",
              "Duty on goods of £135 or less from October 2028"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: fiscalization",
        "tier": "less",
        "p": "Some countries make each retail sale pass through the tax office as it happens. This is **fiscalization**. In Croatia the till sends each receipt to the Tax Administration, which returns a unique code (the JIR); the receipt shows it with the seller's own security code (the ZKI) and a QR code. Since 2026-01-01 Croatia's Fiskalizacija 2.0 also makes VAT-registered businesses issue and receive business invoices as e-invoices and fiscalize them. For a platform this is a country-by-country add-on, which is why the Shopify posting lists fiscalization among what tax partners provide. The section 'E-invoicing: formats, networks, clearance and the 2026 deadlines' covers the business invoice side."
      }
    ],
    "check": [
      {
        "q": "What changed for EU imports of €150 or less on 2026-07-01?",
        "a": "A flat €3 customs duty per item category now applies to such parcels, until normal duties replace it on 2028-07-01."
      },
      {
        "q": "What is the difference between DDP and DAP for the shopper?",
        "a": "Under DDP the seller's side pays duty and import tax, so nothing is due at the door; under DAP the shopper pays them on delivery."
      },
      {
        "q": "In Managed Markets, which orders leave the merchant as its own merchant of record?",
        "a": "B2B orders and free orders, which Managed Markets does not cover."
      }
    ],
    "sources": [
      {
        "title": "Cross-border VAT, Your Europe (European Union)",
        "url": "https://europa.eu/youreurope/business/finance-and-tax/vat/cross-border-vat/index_en.htm",
        "why": "Business buyers and the reverse charge, VIES checks, the €10,000 threshold and the OSS (read 2026-12-23)."
      },
      {
        "title": "VAT invoicing rules, European Commission",
        "url": "https://taxation-customs.ec.europa.eu/taxation/vat/vat-businesses/invoicing_en",
        "why": "What an invoice must show, including the buyer's VAT number and the reverse charge mention, Articles 226(4) and 226(11a) (read 2026-12-23)."
      },
      {
        "title": "Council Directive 2006/112/EC (the VAT Directive), consolidated text, EUR-Lex",
        "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006L0112-20250414",
        "why": "Articles 78 and 86: the taxable amount includes duties, so VAT is charged on a duty billed to the shopper and import VAT on the value with duty (read 2026-12-23)."
      },
      {
        "title": "VAT One Stop Shop portal, European Commission",
        "url": "https://vat-one-stop-shop.ec.europa.eu/index_en",
        "why": "The 2021-07-01 changes: €22 exemption removed, IOSS for parcels up to €150, OSS; its guides page holds the 2026-10-06 addendum on VAT for the €3 duty and the €2 fee (read 2026-12-23 as a search summary)."
      },
      {
        "title": "Guidance and legal text on the temporary flat duty for low-value imports, European Commission (2026-06-08, updated 2026-07-20)",
        "url": "https://taxation-customs.ec.europa.eu/news/guidance-and-legal-text-temporary-flat-fee-low-value-imports-which-will-apply-until-1-july-2028-2026-06-08_en",
        "why": "€3 per item category from 2026-07-01 to 2028-07-01, with examples; the €2 handling fee from 2026-11-01 is in Delegated Regulation (EU) 2026/2152 (read 2026-12-23)."
      },
      {
        "title": "Commission welcomes Council agreement removing the €150 IOSS threshold, European Commission (2026-11-09)",
        "url": "https://taxation-customs.ec.europa.eu/news/commission-welcomes-council-agreement-removing-eur150-threshold-vat-import-one-stop-shop-2026-11-09_en",
        "why": "General approach for 2028-07-01, not yet adopted (read 2026-12-23)."
      },
      {
        "title": "CBP Dec. 26-12, interim final rule on the de minimis suspension, Federal Register 91 FR 37789 (2026-06-24)",
        "url": "https://www.govinfo.gov/content/pkg/FR-2026-06-24/html/2026-12670.htm",
        "why": "Suspension dates, the 2026-02-20 ruling and Executive Order 14388, the rule's indefinite suspension for non-postal imports, and the 2027-07-01 end in law (read 2026-12-23)."
      },
      {
        "title": "Government backs high street with acceleration of cheap import reforms, GOV.UK (2026-06-23)",
        "url": "https://www.gov.uk/government/news/government-backs-high-street-with-acceleration-of-cheap-import-reforms-and-crackdown-on-dodgy-online-sellers",
        "why": "Customs duty on goods of £135 or less from October 2028 (read 2026-12-23)."
      },
      {
        "title": "Managed Markets, Shopify Help Center",
        "url": "https://help.shopify.com/en/manual/international/managed-markets",
        "why": "Global-e as merchant of record, who can use it, duties in prices (read 2026-12-23)."
      },
      {
        "title": "Managed Markets requirements and considerations, Shopify Help Center",
        "url": "https://help.shopify.com/en/manual/international/managed-markets/requirements-and-considerations",
        "why": "Shopify Payments required, B2B outside it, countries of origin, EU returns, order edits (read 2026-12-23)."
      },
      {
        "title": "Charging duties and import taxes, Shopify Help Center",
        "url": "https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties",
        "why": "Duties at checkout are estimates; line item or included in price; HS codes needed (read 2026-12-23)."
      },
      {
        "title": "DDP and DAP shipping labels, Shopify Help Center",
        "url": "https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/buying-labels/ddp-ddu",
        "why": "Which carriers can buy labels for duty-collected orders, and billed or credited adjustments (read 2026-12-23)."
      },
      {
        "title": "Global-e merchant terms for Shopify, version 3 (effective 2026-11-16)",
        "url": "https://s3.global-e.com/policies/shopify/ww-merchant-terms-v3.html",
        "why": "Global-e is legal seller, merchant of record and exporter of record; the shopper is importer of record; chargebacks (read 2026-12-23)."
      },
      {
        "title": "Incoterms rules history, International Chamber of Commerce",
        "url": "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-rules-history/",
        "why": "Incoterms 2010 removed DDU and added DAP (read 2026-12-23 as a search summary)."
      },
      {
        "title": "Fiscalization of receipts to consumers, Croatian Tax Administration",
        "url": "https://porezna-uprava.gov.hr/hr/fiskalizacija-racuna-u-krajnjoj-potrosnji-b2c-poslovanje/8033",
        "why": "The JIR returned by the Tax Administration, and the ZKI and QR code on each receipt (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-tx-einvoice",
    "title": "E-invoicing: formats, networks, clearance and the 2026 deadlines",
    "roles": [
      "data-ai",
      "solutions"
    ],
    "imp": {
      "data-ai": "more",
      "solutions": "less"
    },
    "topics": [
      "commerce",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Say what makes an invoice electronic, how UBL, CII, Factur-X and Peppol fit together, which countries require what as of December 2026, and where an invoice gets stuck.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "What is an e-invoice, and how do UBL, CII, Factur-X and Peppol fit together?",
        "tier": "more",
        "p": "An **e-invoice** is structured data, usually XML, that software can read; a PDF or a scan is not one. In the EU its content follows the EN 16931 standard, written in UBL or CII, and Factur-X wraps the CII file in a PDF. A network such as Peppol carries it between certified providers. Tax offices increasingly check each invoice first (the clearance model) or receive its data as it is issued (e-reporting)."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "UBL and CII carry the same EN 16931 business terms (seller, buyer, VAT numbers, lines, totals) in different XML; Peppol's invoice format, Peppol BIS Billing 3.0, uses UBL.",
          "Peppol has four corners (seller, seller's access point, buyer's access point, buyer), and the sending access point validates the invoice and finds where to deliver it through Peppol's directory services, the SML and the buyer's SMP.",
          "Three tax models: post-audit (invoices go from seller to buyer and are checked later: Germany, Belgium), clearance (the tax system checks each invoice first: Italy's SdI, Poland's KSeF, Mexico's CFDI) and e-reporting (the data goes to the tax office as invoices are issued: France).",
          "As of December 2026: Belgium requires B2B e-invoices over Peppol since 2026-01-01, Poland has phased in KSeF since 2026-02-01, with penalties only from 2028-01-01, every French company must receive since 2026-09-01, and Germany requires larger firms to issue from 2027-01-01.",
          "The EU's ViDA package (VAT in the Digital Age) makes e-invoices and near real-time reporting the rule for sales between EU countries from 2030-07-01."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**How is Factur-X different from a PDF invoice?** Factur-X is a PDF/A-3 file with the CII XML inside: people read the PDF, software reads the XML. Germany calls the same standard ZUGFeRD.",
          "**What is a Peppol access point?** A provider certified to send and receive Peppol documents for its clients; Sovos is one and also runs an SMP, which tells senders what a receiver accepts and where.",
          "**Can a large French company still email a PDF invoice to a French business?** No: since 2026-09-01 it must issue through a PA (plateforme agréée, a platform registered by the tax administration). Small firms must issue that way from 2027-09-01.",
          "**Are there penalties in France yet?** None for 2026 failures, even if found later, says the December 2026 guide; from 2027-01-01 the tax office will separate firms that acted from firms that did nothing.",
          "**What does a clearance rejection look like?** Italy's SdI sends a rejection notice (notifica di scarto) with a code, such as 00200 for a nonconforming format, and the invoice never reaches the buyer."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Calling a PDF sent by email an e-invoice. Under the new mandates it is not: Belgium says a PDF is no longer a valid B2B invoice since 2026-01-01, and Germany calls it an 'other invoice', allowed only during its transition."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Treating UBL, CII and Peppol as rival formats. UBL and CII are two XML syntaxes of one standard, EN 16931; Peppol is a network with its own rule set, and its invoice format uses UBL."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Saying ViDA already requires e-invoices everywhere in the EU. As of December 2026, ViDA lets each country require domestic e-invoices without the buyer's consent (since 2025-04-14); e-invoicing and reporting for sales between EU countries start on 2030-07-01."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Mixing up a rejection and a refusal. A platform or tax system rejects an invoice for a format or data error, which the seller fixes; a buyer refuses one for a business reason, such as a wrong price."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "An invoice asks for payment, and under VAT rules it is also the record that lets the buyer deduct the tax. EU law defines an **e-invoice** as one issued, sent and received in a structured electronic format that allows automatic processing. EN 16931 is the European standard for its content: a list of business terms, such as BT-1 (invoice number), BT-109 (total without VAT) and BT-110 (total VAT), with rules between them. Two XML syntaxes carry it: UBL (Universal Business Language, an OASIS standard, also ISO/IEC 19845) and CII (Cross Industry Invoice, from UN/CEFACT, the UN's trade standards body). Factur-X, the same standard as ZUGFeRD in Germany, is a PDF/A-3 file with CII inside, in profiles from MINIMUM to EXTENDED. Peppol is a network of certified providers plus document rules, run by OpenPeppol. An **ERP** (enterprise resource planning system) is the client's accounting and operations software, where the invoice data starts."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Sovos's AI Growth Engineer builds diagnostic agents that read run logs, ERP files and UBL, CII or Factur-X payloads to find where an invoice stopped and why, and checks client setups against the e-invoicing rules before go-live, testing with fictitious companies only. The card for the job expects the live interviews to ask how such an agent would trace a stuck invoice, and suggests showing that France's mandate went live on 2026-09-01. Sovos is a registered PA in France and a Peppol access point and SMP provider, and its Compliance Network became generally available in June 2026, so its support tickets come from these networks. For Shopify the topic is Less important: the posting names compliance and fiscalization for tax partners, but not e-invoice formats."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step (one invoice over Peppol)",
        "tier": "less",
        "ol": [
          "The seller's ERP exports the invoice in its own file format.",
          "The seller's provider maps it to EN 16931 in UBL (or CII) and validates it: first the XML schema, then the business rules, such as BR-CO-15 (total with VAT = total without VAT + total VAT).",
          "The sending access point looks up the buyer's identifier (a VAT or company number with its scheme) in the SML, Peppol's central lookup, which points to the buyer's SMP; the SMP says which documents the buyer accepts and at which access point.",
          "It sends the invoice over AS4 (the secure messaging protocol Peppol uses), signed with Peppol certificates, to the buyer's access point, which delivers it to the buyer's system.",
          "Where clearance applies, the invoice passes through the tax system first: Italy's SdI checks it and delivers it or sends a rejection, Poland's KSeF gives it a KSeF number, and in Mexico a certified provider (a PAC) stamps each CFDI with a digital seal (the Timbre Fiscal Digital) and a UUID.",
          "Where e-reporting applies, the provider also sends the tax data to the tax office as the invoice is issued (France, through the PA).",
          "Status messages travel back to the seller: delivered, rejected, refused, approved, paid."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example, a UBL invoice that will not send",
        "tier": "less",
        "code": "<Invoice xmlns=\"urn:oasis:names:specification:ubl:schema:xsd:Invoice-2\"\n  xmlns:cac=\"urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2\"\n  xmlns:cbc=\"urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2\">\n  <cbc:CustomizationID>urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0</cbc:CustomizationID>\n  <cbc:ProfileID>urn:fdc:peppol.eu:2017:poacc:billing:01:1.0</cbc:ProfileID>\n  <cbc:ID>INV-2026-0042</cbc:ID>\n  <cbc:IssueDate>2026-12-15</cbc:IssueDate>\n  <cbc:InvoiceTypeCode>380</cbc:InvoiceTypeCode>\n  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>\n  <!-- seller and buyer: names, VAT numbers, addresses -->\n  <cac:TaxTotal>\n    <cbc:TaxAmount currencyID=\"EUR\">200.00</cbc:TaxAmount>\n  </cac:TaxTotal>\n  <cac:LegalMonetaryTotal>\n    <cbc:LineExtensionAmount currencyID=\"EUR\">1000.00</cbc:LineExtensionAmount>\n    <cbc:TaxExclusiveAmount currencyID=\"EUR\">1000.00</cbc:TaxExclusiveAmount>\n    <cbc:TaxInclusiveAmount currencyID=\"EUR\">1250.00</cbc:TaxInclusiveAmount>\n    <cbc:PayableAmount currencyID=\"EUR\">1250.00</cbc:PayableAmount>\n  </cac:LegalMonetaryTotal>\n  <!-- invoice lines -->\n</Invoice>"
      },
      {
        "part": "deep",
        "h": "Deep dive: worked example, reading the failure",
        "tier": "less",
        "p": "The run log says the schema check passed and rule BR-CO-15 failed. `TaxInclusiveAmount` (BT-112, total with VAT) should equal `TaxExclusiveAmount` (BT-109) plus `TaxAmount` (BT-110): 1,000.00 + 200.00 = 1,200.00, not 1,250.00. The file never left the sender's side, so the fix is in the data: find whether the ERP export or the mapping added the extra 50.00 (for example a charge put into the total but not into the lines or the VAT), correct it there, validate again and send. A directory problem would show later, as a receiver not found; a tax office rejection later still, with its own code."
      },
      {
        "part": "deep",
        "h": "Deep dive: worked example, where an invoice can stop",
        "tier": "less",
        "table": {
          "head": [
            "Where it stops",
            "What the log shows",
            "First check"
          ],
          "rows": [
            [
              "Mapping from the ERP file",
              "A required field is empty, such as the buyer's VAT number",
              "Compare the ERP row with the mapped field"
            ],
            [
              "Validation at the sending access point",
              "A schema error, or a rule ID such as BR-CO-15",
              "Recompute the totals; read the field the rule names"
            ],
            [
              "Directory lookup",
              "Receiver not found, or document type not accepted",
              "The buyer's identifier and scheme, and its registration for this document"
            ],
            [
              "Tax system or platform",
              "A rejection with a code (Italy's scarto, a French platform's rejection)",
              "Map the code to its cause; fix it and send a new invoice"
            ],
            [
              "Buyer",
              "Refused",
              "A business dispute: pass it to the client"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Checking only the XML schema: a file can be valid XML and still break a business rule, such as totals that do not add up.",
          "Treating MINIMUM or BASIC WL Factur-X files as full e-invoices: Germany does not accept those two profiles as e-invoices, and France allows BASIC WL only until 2027-09-01.",
          "Sending a French invoice straight to the buyer: in France it goes through a PA, which finds the buyer's platform in the national directory by its SIREN (company number) or SIRET (site number).",
          "Calling every stuck invoice a format error: check in order the mapping, the rules, the directory lookup, the tax system's reply, then the buyer's status.",
          "Trusting an old date: France's start was first set for 2024-07-01 and moved by the 2024 finance law, and Poland postponed KSeF to 2026; read the tax office's own page."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**What is the fifth corner?** The tax office, when it receives the invoice data from the providers in a four-corner network; Belgium requires it from 2028, under a law published on 2026-12-21.",
          "**What are the French fines based on?** Each invoice not issued electronically (tax code article 1737) and each missing data transmission (article 1788 D); for receiving, a formal notice comes first."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: the dates, country by country (as of December 2026)",
        "tier": "less",
        "table": {
          "head": [
            "Country",
            "Model",
            "In force",
            "Next"
          ],
          "rows": [
            [
              "Germany",
              "Post-audit",
              "All must receive since 2025-01-01",
              "Issue for sales from 2027-01-01 (turnover above €800,000); all from 2028-01-01"
            ],
            [
              "Belgium",
              "Post-audit, over Peppol",
              "B2B since 2026-01-01",
              "E-reporting from 2028-01-01 (law published 2026-12-21)"
            ],
            [
              "Croatia",
              "Fiscalized e-invoices",
              "VAT-registered firms since 2026-01-01",
              "Other firms issue from 2027-01-01"
            ],
            [
              "Poland",
              "Clearance (KSeF)",
              "Receive since 2026-02-01; issue since 2026-02-01 (largest) or 2026-04-01",
              "Smallest sellers from 2027-01-01; penalties from 2028-01-01"
            ],
            [
              "France",
              "E-invoices through PAs, plus e-reporting",
              "All receive, large and mid-sized firms issue, since 2026-09-01",
              "Small firms issue from 2027-09-01"
            ],
            [
              "EU (ViDA)",
              "Rules for every country",
              "National mandates allowed since 2025-04-14",
              "Cross-border e-invoices and reporting from 2030-07-01"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: tracing a stuck invoice with an agent",
        "tier": "less",
        "ol": [
          "Start from the client's report: the invoice number, the buyer and the date.",
          "Read the run log for the last status reached: exported, mapped, validated, sent, delivered, cleared, rejected or refused.",
          "If a rule failed, read its ID and the field it names, then compare the payload with the ERP row.",
          "If the lookup failed, query the SMP for the buyer's identifier and document type.",
          "If a tax system or platform rejected it, map the code to a known cause and a runbook step (a written fix procedure).",
          "Propose the fix, test it on a document with fictitious companies, and let a person approve any resend to a tax office or a client."
        ]
      }
    ],
    "check": [
      {
        "q": "Since 2026-09-01, what must every French company be able to do, and which firms must also issue e-invoices?",
        "a": "Every company must be able to receive e-invoices; large and mid-sized companies must also issue them, and small firms follow on 2027-09-01."
      },
      {
        "q": "How does the clearance model differ from post-audit?",
        "a": "In clearance the tax system checks each invoice before it counts or reaches the buyer; in post-audit, invoices go straight to the buyer and are checked later."
      },
      {
        "q": "Under ViDA, what applies to invoices for sales between EU countries from 2030-07-01?",
        "a": "They must be issued within 10 days in the European standard, without needing the buyer's consent, and their data is reported to the tax office."
      }
    ],
    "sources": [
      {
        "title": "Navigating the eInvoicing standard documentation, European Commission",
        "url": "https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108931/Navigating+the+eInvoicing+standard+documentation",
        "why": "EN 16931: the semantic model and its two syntaxes, UBL and CII; Directive 2014/55/EU on public buyers (read 2026-12-23)."
      },
      {
        "title": "Commission Implementing Decision (EU) 2026/2692, EUR-Lex",
        "url": "https://eur-lex.europa.eu/eli/dec_impl/2026/2692/oj",
        "why": "EN 16931-1:2026 with CII and UBL syntaxes, in force 2026-12-29, transition 2027-10-01 to 2028-09-30 (read 2026-12-23)."
      },
      {
        "title": "Peppol Interoperability Framework, OpenPeppol",
        "url": "https://peppol.org/learn-more/peppol-interoperability-framework/",
        "why": "Four corners, access points, SML and SMP, validation by the sending access point, certificates (read 2026-12-23)."
      },
      {
        "title": "Peppol BIS Billing 3.0, OpenPeppol",
        "url": "https://docs.peppol.eu/poacc/billing/3.0/",
        "why": "EN 16931 bound to UBL; UBL Invoice and Credit Note syntaxes (read 2026-12-23)."
      },
      {
        "title": "Rule BR-CO-15, Peppol BIS Billing 3.0",
        "url": "https://docs.peppol.eu/poacc/billing/3.0/rules/ubl-tc434/BR-CO-15/",
        "why": "Total with VAT (BT-112) = total without VAT (BT-109) + total VAT (BT-110) (read 2026-12-23)."
      },
      {
        "title": "Factur-X, FNFE-MPE",
        "url": "https://fnfe-mpe.org/factur-x/factur-x_en/",
        "why": "PDF/A-3 with CII XML, profiles, same standard as ZUGFeRD, versions 1.10 and 2.6 from 2027-01-04, BASIC WL in France until 2027-09-01 (read 2026-12-23)."
      },
      {
        "title": "Facturation électronique: guide pratique de démarrage, DGFiP (December 2026)",
        "url": "https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/guide_pratique_facturation_electronique.pdf",
        "why": "France's dates, PAs, the directory, formats, e-reporting, no penalties for 2026, rejection versus refusal (read 2026-12-23)."
      },
      {
        "title": "Tout savoir sur la facturation électronique, economie.gouv.fr",
        "url": "https://www.economie.gouv.fr/tout-savoir-sur-la-facturation-electronique-pour-les-entreprises",
        "why": "France's original 2024-07-01 date, moved by the 2024 finance law (read 2026-12-23)."
      },
      {
        "title": "E-invoicing in Belgium, FPS Finance (einvoice.belgium.be)",
        "url": "https://einvoice.belgium.be/en/FAQ/general-questions-about-e-reporting",
        "why": "B2B e-invoicing over Peppol since 2026-01-01; e-reporting from 2028-01-01 is in a law published on 2026-12-21 (Belgian Chamber, file 56K1846) (read 2026-12-23)."
      },
      {
        "title": "Zakres obowiązkowego KSeF, Ministry of Finance (Poland)",
        "url": "https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/zakres-obowiazkowego-ksef/",
        "why": "KSeF dates: receive and largest issuers from 2026-02-01, others from 2026-04-01, smallest from 2027-01-01; penalties from 2028-01-01 are in the act Dz.U. 2026 item 1745 (read 2026-12-23)."
      },
      {
        "title": "FAQ E-Rechnung, Bundesministerium der Finanzen (Germany)",
        "url": "https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html",
        "why": "Receiving since 2025-01-01 and the accepted formats (read 2026-12-23 as search summaries, because the site blocked direct reading; the dates are confirmed in the law, the next source)."
      },
      {
        "title": "Umsatzsteuergesetz (German VAT act), section 27(38)",
        "url": "https://www.gesetze-im-internet.de/ustg_1980/__27.html",
        "why": "Paper and other formats allowed until 2026-12-31, or 2027-12-31 for sellers with turnover up to 800,000 euros the year before and for agreed EDI (read 2026-12-23)."
      },
      {
        "title": "VAT in the Digital Age (ViDA), European Commission",
        "url": "https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en",
        "why": "Adopted 2025-03-11; dates 2025-04-14, 2028-07-01, 2030-07-01 and 2035-01-01 (read 2026-12-23)."
      },
      {
        "title": "Council Directive (EU) 2025/516, EUR-Lex",
        "url": "https://eur-lex.europa.eu/eli/dir/2025/516/oj/eng",
        "why": "Invoices for intra-EU supplies within 10 days, in the European standard, without recipient acceptance, from 2030-07-01 (read 2026-12-23)."
      },
      {
        "title": "Technical specifications version 1.9 (English), Agenzia delle Entrate (Italy)",
        "url": "https://www.agenziaentrate.gov.it/portale/documents/d/guest/appendix-a-technical-specifications-vers-1-9",
        "why": "Checks by the SdI, the rejection receipt and its codes, such as 00200 (read 2026-12-23)."
      },
      {
        "title": "CFDI version 4.0, SAT (Mexico)",
        "url": "https://www.gob.mx/sat/prensa/el-sat-informa-sobre-el-avance-de-la-emision-de-cfdi-en-la-version-4-0-0012-2023?idiom=es",
        "why": "CFDI 4.0 the only valid version since 2023-04-01; stamping by a PAC is in articles 29 and 29 Bis of the federal tax code (Código Fiscal de la Federación) (read 2026-12-23)."
      },
      {
        "title": "eRačun issuers and receivers, Croatian Tax Administration",
        "url": "https://porezna-uprava.gov.hr/hr/izdavatelji-i-primatelji-eracuna-te-obveza-izdavanja-eracuna-azurirano-7-11-2025/8048",
        "why": "Fiskalizacija 2.0 from 2026-01-01; non-VAT firms issue from 2027-01-01 (read 2026-12-23)."
      },
      {
        "title": "E-invoicing models, Sovos documentation",
        "url": "https://docs.sovos.com/en/indirect-tax/indirect-tax-products/einvoicing/compliance-network/e-invoicing-models",
        "why": "Post-audit, clearance and e-reporting; four and five corners (read 2026-12-23)."
      },
      {
        "title": "Sovos registered as an approved platform (PA) in France, Sovos",
        "url": "https://sovos.com/blog/vat/sovos-registered-approved-platform-pa-france/",
        "why": "Registration confirmed by the tax administration on 2025-12-17, per Sovos (read 2026-12-23)."
      },
      {
        "title": "About Peppol, Sovos documentation",
        "url": "https://docs.sovos.com/en/e-invoicing/compliance-network/about-peppol",
        "why": "Sovos as a Peppol access point and SMP provider (read 2026-12-23)."
      },
      {
        "title": "Sovos launches Compliance Network, Sovos press release (June 2026)",
        "url": "https://sovos.com/press-releases/sovos-launches-compliance-network-to-address-unprecedented-wave-of-global-e-invoicing-mandates/",
        "why": "General availability of the Compliance Network (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-cr-basics",
    "title": "Crypto basics: keys, transfers, fees and finality",
    "roles": [
      "pm",
      "solutions"
    ],
    "imp": {
      "pm": "more",
      "solutions": "more"
    },
    "topics": [
      "crypto",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Explain what a wallet really holds, what happens between pressing send and a final transfer, and what the fee pays for.",
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What does a crypto wallet hold, and what happens when you send a transfer?",
        "p": "A wallet holds private keys, not coins: the balance lives on the blockchain, and the key signs each transfer. The signed transfer waits in a pool until a validator, a computer that adds blocks, includes it, and it pays for gas, the computing it uses, in the chain's own coin. On Ethereum the block is final about 15 minutes later, and no central party can undo it.",
        "tier": "more",
        "part": "short"
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "A private key is a secret number that signs transfers, and the address anyone can send to is derived from it.",
          "On Ethereum the account holds the balance, and a wallet is only the app or device that keeps the keys.",
          "An Ethereum fee is the gas used times the sum of the base fee and a tip, and the base fee is burned while the tip goes to the validator.",
          "Ethereum marks a block final after about 15 minutes, while a Bitcoin block never becomes formally final and only gets harder to change with each new block.",
          "A token such as USDC is a balance inside a smart contract, with its own number of decimals (6 for USDC), and moving it still costs gas in the chain's own coin."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**Can a transfer be reversed?** No central party can undo a final transfer. Only a new transfer back, signed by the receiver, fixes a mistake, which is why custodians use address books and approvals.",
          "**What is a nonce?** A counter in each Ethereum transaction from an account. It stops the same signed transaction from being replayed, and keeps an account's transactions in order.",
          "**Why does a transfer sit pending?** It waits in the pool of pending transactions until a validator includes it, and validators pick the ones that pay enough. A fee below the going rate waits longer.",
          "**How many confirmations are enough?** It depends on the chain and the amount. On Ethereum wait for finality, about 15 minutes; a custodian sets its own rule for each asset.",
          "**Is a stablecoin different on the chain?** No. USDC is an ordinary token contract. What makes it a payment stablecoin is its issuer and reserves, covered in the subject \"Fintech: payments, lending, identity and insurance\"."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"My coins are in my wallet.\" Right: the balance is on the blockchain, and the wallet holds the keys. Lose the keys and the coins are still there, but nobody can move them."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"The whole fee goes to whoever adds the block.\" Right: on Ethereum the base fee is burned, destroyed for good, and only the tip goes to the validator."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"Sent means done.\" Right: a transfer can wait, fail, or for a short time be dropped along with its block. Count it as done only by the rule for that chain, which on Ethereum is finality, about 15 minutes."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "A blockchain is a ledger that thousands of computers keep in copies and extend together, one block of transactions at a time. Each account on it is controlled by a private key: a secret number from which the public key, and then the address, are derived. On Ethereum the address is the last 20 bytes of a hash of the public key, written as 0x and 40 hexadecimal characters. Signing a transfer with the private key proves that the owner sent it, and the network checks the signature without ever seeing the key. Ethereum has two kinds of account: one controlled by a key, and a contract account controlled by its code. A smart contract is such a program, and a token like USDC is a table of balances kept inside one."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Coinbase's custody posting asks for working knowledge of institutional digital assets, custody, or asset lifecycle operations, and Dune's Solutions Engineer posting makes working knowledge of blockchain data a must-have: transactions, logs, tokens, DEXs and stablecoins, or clear evidence that you learn it fast (as of December 2026). At Coinbase you explain to clients why a transfer is pending or final. At Dune every table starts from these transactions. Both interviewers will notice at once if you say that a wallet holds coins."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "The wallet builds the transaction: from, to, the value in wei (1 ETH is 10 to the 18th wei), the account's nonce, a gas limit and the fees it will pay.",
          "The private key signs it, and the signed transaction gets its hash, the ID anyone can look up.",
          "It goes to the network and waits in the pool of pending transactions.",
          "A validator puts it into a block. The transfer runs, balances change, and the fee is charged.",
          "A new block can come every 12 seconds, one per slot. When validators holding two thirds of all staked ETH have voted in the epochs (groups of 32 slots) that follow, the block is finalized, about 15 minutes after it was added."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example",
        "tier": "less",
        "p": "A plain ETH transfer uses 21,000 units of gas. Say the base fee is 10 gwei and the tip is 2 gwei (a gwei is a billionth of an ETH). The fee is 21,000 times 12 gwei, which is 252,000 gwei or 0.000252 ETH. Of that, 210,000 gwei (0.00021 ETH) is burned and 42,000 gwei (0.000042 ETH) goes to the validator. A token transfer runs contract code, so it uses more gas than 21,000, and its fee is still paid in ETH, not in the token. So an ordinary address that holds USDC but no ETH cannot send the USDC by itself."
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Saying a wallet holds coins, or that a custodian moves coins into its own wallet.",
          "Treating a sent or pending transfer as complete.",
          "Mixing up the units: a gwei is 10 to the 9th wei, and an ETH is 10 to the 18th wei.",
          "Forgetting the fee coin: moving a token needs some of the chain's own coin for gas.",
          "Using one finality rule for every chain: Ethereum finalizes, while Bitcoin only gets safer with each block."
        ]
      },
      {
        "h": "Deep dive: more follow-up questions",
        "ul": [
          "**What does a transaction hash give you?** The ID of one transaction. Anyone can look it up on the chain to see the sender, the receiver, the amount, the fee and the block."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "part": "deep",
        "h": "Deep dive: Bitcoin and Ethereum side by side",
        "tier": "less",
        "table": {
          "head": [
            "",
            "Bitcoin",
            "Ethereum"
          ],
          "rows": [
            [
              "Who adds blocks",
              "Miners (proof of work)",
              "Validators (proof of stake)"
            ],
            [
              "How often",
              "About every 10 minutes: 2,016 blocks in two weeks",
              "A slot every 12 seconds"
            ],
            [
              "Final when",
              "Never formally; each new block makes a change harder",
              "Finalized after about 15 minutes"
            ],
            [
              "What holds value",
              "Unspent outputs of earlier transactions",
              "Account balances"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "Where does a crypto balance live, and what does a wallet keep?",
        "a": "The balance lives on the blockchain; the wallet keeps the private keys that sign transfers."
      },
      {
        "q": "A plain ETH transfer uses 21,000 gas at a 15 gwei base fee and a 1 gwei tip. What is the fee, and how much of it is burned?",
        "a": "21,000 times 16 gwei is 336,000 gwei, or 0.000336 ETH. The base fee part, 315,000 gwei (0.000315 ETH), is burned."
      },
      {
        "q": "Why can't an ordinary address that holds USDC but no ETH send the USDC by itself?",
        "a": "Every Ethereum transaction pays its gas fee in ETH, and the address has none to pay with."
      }
    ],
    "sources": [
      {
        "title": "ethereum.org: Ethereum accounts",
        "url": "https://ethereum.org/en/developers/docs/accounts/",
        "why": "Key-controlled and contract accounts, how the address is derived, and that an account is not a wallet (read 2026-12-23)."
      },
      {
        "title": "ethereum.org: transactions",
        "url": "https://ethereum.org/en/developers/docs/transactions/",
        "why": "Transaction fields, the nonce, wei, and the path from the pool to a finalized block (read 2026-12-23)."
      },
      {
        "title": "ethereum.org: gas and fees",
        "url": "https://ethereum.org/en/developers/docs/gas/",
        "why": "Fee formula, burned base fee, tip to the validator, 21,000 gas for a transfer, gwei (read 2026-12-23)."
      },
      {
        "title": "ethereum.org: proof of stake",
        "url": "https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/",
        "why": "12-second slots, checkpoints justified and finalized by two thirds of staked ETH (read 2026-12-23)."
      },
      {
        "title": "ethereum.org: single slot finality",
        "url": "https://ethereum.org/en/roadmap/single-slot-finality/",
        "why": "A block takes about 15 minutes to finalize; faster finality is still research (read 2026-12-23)."
      },
      {
        "title": "Bitcoin developer guide: block chain",
        "url": "https://developer.bitcoin.org/devguide/block_chain.html",
        "why": "2,016 blocks in about two weeks, and the cost of changing a block grows with each new block (read 2026-12-23)."
      },
      {
        "title": "Circle developer docs: USDC allowance guide",
        "url": "https://developers.circle.com/cpn/guides/transactions/grant-usdc-allowance-to-permit2",
        "why": "USDC has 6 decimals (read 2026-12-23)."
      },
      {
        "title": "Dune: Solutions Engineer posting",
        "url": "https://jobs.ashbyhq.com/dune/bdbaa819-db6e-46d7-9aab-cb2c824dacb5",
        "why": "The must-have list: transactions, logs, tokens, DEXs, stablecoins, SQL, Python and APIs (saved 2026-12-21)."
      }
    ]
  },
  {
    "id": "gi-cr-staking",
    "title": "Staking: validators, rewards, unbonding and slashing",
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "topics": [
      "crypto",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Explain how a staked asset earns, why it cannot move while staked, how long unstaking takes, and who bears a slashing loss.",
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How does staking work, and what should a custodian watch for?",
        "p": "Staking locks a proof of stake chain's coin so that a validator, a computer that proposes and checks blocks, can use it as a security deposit. The network pays rewards for honest work and slashes, or destroys, part of the stake for provable cheating. Staked coins cannot move until unstaked, which takes days or weeks, set by each chain. At Coinbase the client keeps ownership, though Coinbase may bear slashing losses.",
        "tier": "less",
        "part": "short"
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "less",
        "ul": [
          "An Ethereum validator needs at least 32 ETH, and since the Pectra upgrade of May 2025 one validator can hold up to 2,048 ETH.",
          "Unbonding periods vary by asset and are set by each protocol, such as 21 days for ATOM in Coinbase's Prime guide, and many staked assets, ATOM included, earn nothing while unbonding, though ETH keeps earning in the exit queue.",
          "Ethereum slashes provable cheating, such as proposing two blocks for one slot, with a first penalty of 1/4096 of the balance and removal from the validator set, while being offline costs only about the rewards missed.",
          "SEC staff said on 2025-05-29 that protocol staking, custodial staking included, is not an offer of securities, and on 2026-03-17 the Commission, with the CFTC, said the same of protocol staking as it described it.",
          "Clients can stake from a Prime Vault wallet, but Prime Custody's omnibus wallet cannot stake (as of 2026-12-23)."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "less",
        "ul": [
          "**Who owns staked assets at Coinbase?** The client. Coinbase's annual report says customers keep full ownership, but staked assets cannot be sold or transferred while they remain staked.",
          "**What should a client do before a delisting of a staked asset?** Start unstaking early. On a chain with 21 days of unbonding, a 30-day notice leaves little time for approvals and the withdrawal.",
          "**What is liquid staking?** A protocol gives a tradable receipt token for staked coins. SEC staff covered it on 2025-08-05, and the Commission's 2026-03-17 interpretation covers it too. Restaking is still left out.",
          "**Why do rewards vary?** They depend on how much is staked across the network, whether the validator is online, and, on Ethereum, the tips in the blocks it proposes.",
          "**How does Coinbase earn from staking?** It counts in subscriptions and services, now about half of Coinbase's net revenue. The subject \"Fintech: payments, lending, identity and insurance\" has the numbers."
        ]
      },
      {
        "h": "Trap",
        "trap": "Wrong: \"Staked ETH can be withdrawn any time.\" Right: a full exit waits in the exit queue, and so does a partial withdrawal, which keeps at least 32 ETH staked. Plan the unstake before any deadline.",
        "tier": "less",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Wrong: \"Slashing takes everything.\" Right: Ethereum first takes 1/4096 of the balance, then a little more over 36 days, and a lot only if many validators are slashed together. Offline time there costs only missed rewards.",
        "tier": "less",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "Proof of stake is the way chains such as Ethereum and Cosmos (ATOM) choose who adds blocks: instead of spending electricity, validators put up coins as a deposit. On Ethereum each validator is software run by a node operator with at least 32 ETH behind it. Validators take turns to propose blocks, one 12-second slot at a time, and vote on the blocks of others. Honest work earns rewards, provable cheating is slashed, and the coins stay locked while they back a validator. To get them back, the owner asks to exit, waits, and then withdraws: that wait is the unbonding period."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Coinbase's Help Center describes staking from Prime Vault and says that Prime Custody's omnibus wallet cannot stake, so staking decides which product fits a client, and unbonding decides how long a move takes. The custody posting does not name staking, so it is Less important for that job, but a work trial plan that forgets unbonding times can miss a deadline."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "The client chooses an asset and an amount in the Vault and approves the staking request.",
          "The custodian stakes the coins with a validator it runs or has chosen, and keeps the withdrawal keys.",
          "Rewards build up while the validator works, and are credited to the client.",
          "To unstake, the client asks for it. The validator exits or the delegation ends, and the chain's unbonding period runs. ATOM earns nothing meanwhile, but ETH keeps earning in the exit queue.",
          "When the period ends, the coins are free in the Vault and can be withdrawn or swept, through the usual approvals."
        ]
      },
      {
        "h": "Deep dive: a worked example",
        "p": "A client has 10,000 ATOM staked from Prime Vault and wants them on an exchange by 2027-01-31. Unbonding for ATOM takes 21 days in Coinbase's guide, so an unstake that starts on 2027-01-10 ends on the deadline itself, with no time left to move the coins. The Vault withdrawal still needs consensus approval, perhaps a video call, and a processing batch that usually takes two to three hours, and a request that misses a batch's cut-off waits for the next one. A safe plan starts on 2027-01-07, which frees the ATOM on 2027-01-28 and leaves three spare days. For those 21 days the ATOM earns nothing and cannot move.",
        "tier": "less",
        "part": "deep"
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Promising a date for staked assets without the unbonding period.",
          "Assuming Ethereum's exit time is fixed: it depends on the exit queue.",
          "Treating restaking like protocol staking: the SEC's March 2026 interpretation covers liquid staking but leaves restaking out.",
          "Calling slashing harmless, or certain and total: it is rare, usually small at first, and Coinbase's annual report says Coinbase may be responsible for such losses."
        ]
      }
    ],
    "check": [
      {
        "q": "Can a staked asset be sold or moved while it is staked?",
        "a": "No. It must be unstaked first, which can take days or weeks. Many assets earn nothing meanwhile, but ETH keeps earning in the exit queue."
      },
      {
        "q": "Which Coinbase Prime product can stake, Prime Vault or Prime Custody?",
        "a": "Prime Vault. Prime Custody's omnibus wallet does not stake, so clients stake through a segregated Vault wallet in the same portfolio."
      },
      {
        "q": "What gets an Ethereum validator slashed, and how big is the first penalty?",
        "a": "Provable cheating, such as proposing two blocks for one slot or casting contradictory votes. The first penalty is 1/4096 of its balance."
      }
    ],
    "sources": [
      {
        "title": "ethereum.org: proof of stake",
        "url": "https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/",
        "why": "32 ETH per validator, slots, proposing and voting (read 2026-12-23)."
      },
      {
        "title": "ethereum.org: proof of stake rewards and penalties",
        "url": "https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/",
        "why": "What gets slashed, the 1/4096 first penalty, the larger penalty when many are slashed, and penalties for missed votes (read 2026-12-23)."
      },
      {
        "title": "ethereum.org: staking withdrawals",
        "url": "https://ethereum.org/en/staking/withdrawals/",
        "why": "Withdrawals since 2023, Pectra's 2,048 ETH validators, exits that take a varying time (read 2026-12-23)."
      },
      {
        "title": "SEC Division of Corporation Finance: statement on certain protocol staking activities, 2025-05-29",
        "url": "https://www.sec.gov/newsroom/speeches-statements/statement-certain-protocol-staking-activities-052925",
        "why": "Solo, delegated and custodial staking are not offers of securities in the staff's view; liquid staking and restaking left out (read 2026-12-23)."
      },
      {
        "title": "SEC press release 2026-30: interpretation on crypto assets, 2026-03-17",
        "url": "https://www.sec.gov/newsroom/press-releases/2026-30-sec-clarifies-application-federal-securities-laws-crypto-assets",
        "why": "The Commission's interpretation, with the CFTC, that protocol staking as described involves no securities offering (read 2026-12-23)."
      },
      {
        "title": "SEC: Crypto@SEC",
        "url": "https://www.sec.gov/featured-topics/crypto-task-force/cryptosec",
        "why": "The liquid staking statement of 2025-08-05 and the list of 2025 and 2026 actions (page updated 2026-12-18, read 2026-12-23)."
      },
      {
        "title": "Coinbase Global, Form 10-K for 2025",
        "url": "https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm",
        "why": "Customers keep ownership, staked assets cannot move while staked, slashing losses Coinbase may bear (read 2026-12-23)."
      },
      {
        "title": "Coinbase Help Center: Prime staking, unbonding",
        "url": "https://help.coinbase.com/en/prime/staking/unbonding",
        "why": "Staked assets earn no rewards while bonding or unbonding; the periods vary by asset and are set by each protocol (read 2026-12-23)."
      },
      {
        "title": "Coinbase Help Center: staking ATOM on Prime",
        "url": "https://help.coinbase.com/en/prime/staking/atom",
        "why": "Unbonding period: 21 days (read 2026-12-23)."
      },
      {
        "title": "Coinbase Developer Platform: Prime staking lifecycle",
        "url": "https://docs.cdp.coinbase.com/prime/concepts/staking/staking-lifecycle",
        "why": "ETH rewards can continue in the exit queue; a partial withdrawal keeps at least 32 ETH staked (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-cr-onchain",
    "title": "Onchain data as rows: transactions, logs, transfers and DuneSQL",
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "topics": [
      "crypto",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Read a transaction, its event logs and its traces as table rows, turn raw token amounts into real ones, and write a DuneSQL query that stays fast.",
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How does onchain activity show up as data you can query?",
        "p": "Each onchain action lands in raw tables: one row per transaction, one per event a contract emits, such as a token Transfer, and one per internal call, the traces. Dune decodes those events into readable tables and builds curated ones such as tokens.transfers and dex.trades. DuneSQL, Dune's version of the Trino SQL engine, stores addresses as varbinary bytes, written 0x without quotes, and a big query should filter on block_date or block_time.",
        "tier": "more",
        "part": "short"
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "A token swap is one row in ethereum.transactions, several rows in ethereum.logs (each token Transfer, then the pool's Swap event) and more rows in ethereum.traces.",
          "In a log row, topic0 is the hash of the event's signature, topic1 to topic3 hold the indexed fields, and data holds the rest.",
          "Raw token amounts are whole numbers, so divide by 10 to the power of the token's decimals (6 for USDC) unless the table, such as tokens.transfers, already did.",
          "dex.trades turns decoded swap events of decentralized exchanges on Ethereum-style (EVM) chains into rows with both tokens and amount_usd; Solana trades sit in dex_solana.trades.",
          "A fast query filters on block_date or block_time first, adds a blockchain filter on cross-chain tables, selects only the needed columns, and prefers curated tables to raw logs."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**Why is an address not a string in DuneSQL?** Dune stores addresses, hashes and logs as varbinary bytes. A quoted address is text, so the comparison fails; write it as a bare 0x literal.",
          "**What is a trace?** An entry for one call inside a transaction, often called an internal transaction. It shows ETH moved by contracts, which neither the transaction row nor a standard log shows.",
          "**Why is my USDC total a million times too big?** You summed raw values from logs. Divide by 1e6, or use the amount column of tokens.transfers.",
          "**What does UINT256 solve?** Token amounts are 256-bit integers, far beyond BIGINT's 64 bits. UINT256 holds 0 to 2 to the 256th minus 1, so raw values do not overflow.",
          "**A customer says Dune is missing their transactions. What do you check?** The chain and the table, the date filter, the address bytes, whether the contract is decoded, and whether the activity sits in traces rather than logs."
        ]
      },
      {
        "h": "Trap",
        "trap": "Wrong: `WHERE \"from\" = '0xc8ebccc5f5689fa8659d83713341e5ad19349448'`. Right: the same address with no quotes, because addresses are varbinary. Keep the quotes around the column name \"from\", which is a SQL keyword.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Wrong: a query on tokens.transfers or dex.trades with no time filter. Right: add block_date or block_time and the blockchain, or the query reads every partition and runs slowly or times out.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Wrong: adding up swaps' Transfer logs to get DEX volume. Right: a token-for-token swap has at least two transfers, one per side, so the dollar sum counts it twice or more. Use dex.trades instead.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Wrong: reading topic1 as an address. Right: an indexed address is padded to 32 bytes, so the address is the last 20 bytes: `varbinary_substring(topic1, 13, 20)`.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "Dune copies each chain's raw data into tables. ethereum.blocks has one row per block. ethereum.transactions has one row per signed transaction, with \"from\", \"to\", the value in wei and the gas used. ethereum.logs has one row per event a contract emitted: contract_address is the contract, topic0 the hash of the event's signature (Keccak-256, Ethereum's hash function; for an ERC-20 Transfer it begins 0xddf252ad), topic1 to topic3 its indexed fields, and data the rest. ethereum.traces has one row per call, calls between contracts included. On top of these, Dune decodes events and calls for contracts whose interface (the ABI, the published list of functions and events) it knows, into tables such as erc20_ethereum.evt_Transfer, and builds curated tables such as tokens.transfers and dex.trades across many chains, with decimals applied and prices added. A decentralized exchange (DEX) is a smart contract that swaps tokens against a pool of them that it holds."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Dune's Solutions Engineer posting makes working knowledge of blockchain data a must-have: transactions, logs, tokens, DEXs and stablecoins, or clear evidence that you learn it fast, plus SQL, Python and APIs (as of 2026-12-21). The card's likely practical exercise is a DuneSQL query or dashboard, for example on stablecoin volume or DEX trades, or a missing-data complaint to debug. Each one needs you to know which table a fact lives in and how DuneSQL types it."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "A wallet sends a transaction to the USDC contract, calling transfer with Bob's address and 2500000. One row lands in ethereum.transactions: \"from\" is the sender, \"to\" is the USDC contract, and the ETH value is 0.",
          "The contract emits a Transfer event. One row lands in ethereum.logs: topic0 is the Transfer signature hash, topic1 the sender and topic2 Bob, each padded to 32 bytes, and data holds 2500000.",
          "Dune decodes it: one row in erc20_ethereum.evt_Transfer, with \"from\", \"to\" and value 2500000.",
          "The curated table adds meaning: one row in tokens.transfers with symbol USDC, amount 2.5 and amount_usd."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example",
        "tier": "less",
        "code": "-- USDC moved on Ethereum each day, last 30 full days and today (curated table)\nSELECT\n  block_date,\n  COUNT(*)    AS transfers,\n  SUM(amount) AS usdc_moved\nFROM tokens.transfers\nWHERE blockchain = 'ethereum'\n  AND block_date >= CURRENT_DATE - INTERVAL '30' DAY\n  AND contract_address = 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48\nGROUP BY block_date\nORDER BY block_date"
      },
      {
        "part": "deep",
        "h": "Deep dive: the same total from raw logs",
        "tier": "less",
        "code": "-- Decode by hand: Transfer events of the USDC contract\nSELECT\n  block_date,\n  SUM(varbinary_to_decimal(varbinary_ltrim(data))) / 1e6 AS usdc_moved\nFROM ethereum.logs\nWHERE block_date >= CURRENT_DATE - INTERVAL '30' DAY\n  AND contract_address = 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48\n  AND topic0 = 0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef\nGROUP BY block_date\nORDER BY block_date\n-- data holds the 32-byte amount; varbinary_ltrim drops its leading zero bytes\n-- 1e6 because USDC has 6 decimals\n-- the sender is varbinary_substring(topic1, 13, 20)"
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Quoting addresses or hashes as strings.",
          "No block_date or block_time filter on a large table.",
          "Forgetting decimals on raw values, or dividing a curated amount that already has them.",
          "Adding up both sides of a swap as volume.",
          "Looking in logs for ETH that a contract moved: it is in traces.",
          "Reading an indexed address from topic1 without dropping its 12 bytes of padding."
        ]
      },
      {
        "h": "Deep dive: more follow-up questions",
        "ul": [
          "**Decoded or curated table?** A decoded table, such as erc20_ethereum.evt_Transfer, is one contract event as columns. A curated table, like tokens.transfers, combines many across chains, applies decimals and adds prices."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "part": "deep",
        "h": "Deep dive: where each fact lives",
        "tier": "less",
        "table": {
          "head": [
            "Question",
            "Table",
            "Columns to know"
          ],
          "rows": [
            [
              "Who sent what, when?",
              "ethereum.transactions",
              "\"from\", \"to\", value, block_time"
            ],
            [
              "Which events did a contract emit?",
              "ethereum.logs",
              "contract_address, topic0 to topic3, data, tx_hash"
            ],
            [
              "ETH moved inside a transaction",
              "ethereum.traces",
              "\"from\", \"to\", value, type, success"
            ],
            [
              "Token movements, ready to add up",
              "tokens.transfers",
              "blockchain, block_date, contract_address, symbol, amount, amount_usd"
            ],
            [
              "Swaps on DEXs (EVM chains)",
              "dex.trades",
              "blockchain, project, block_month, block_time, amount_usd"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "Which Dune table shows ETH that a contract paid out inside a transaction?",
        "a": "ethereum.traces, the internal calls. Neither the transaction row nor a standard event log shows it."
      },
      {
        "q": "How do you write an address in a DuneSQL filter, and why?",
        "a": "As a bare 0x literal with no quotes, because Dune stores addresses as varbinary bytes, not text."
      },
      {
        "q": "A raw USDC Transfer value is 2500000. How much USDC is it?",
        "a": "2.5 USDC, because USDC has 6 decimals: divide the raw value by 1,000,000."
      }
    ],
    "sources": [
      {
        "title": "Dune docs: query engine overview",
        "url": "https://dune.com/docs/query-engine/overview",
        "why": "DuneSQL is a fork of Trino; varbinary addresses; UINT256 and INT256 (read 2026-12-23)."
      },
      {
        "title": "Dune docs: data types",
        "url": "https://dune.com/docs/query-engine/datatypes",
        "why": "Addresses, hashes, calldata and logs stored as varbinary; 0x literals without quotes; UINT256 and INT256 ranges (read 2026-12-23)."
      },
      {
        "title": "Dune docs: varbinary functions",
        "url": "https://dune.com/docs/query-engine/Functions-and-operators/varbinary",
        "why": "varbinary_to_uint256, varbinary_to_decimal, varbinary_ltrim and varbinary_substring, with a Transfer log example (read 2026-12-23)."
      },
      {
        "title": "Dune docs: writing efficient queries",
        "url": "https://dune.com/docs/query-engine/writing-efficient-queries",
        "why": "Time filters for partition pruning, blockchain filters, needed columns only, curated tables first (read 2026-12-23)."
      },
      {
        "title": "Dune docs: ethereum.logs and ethereum.traces",
        "url": "https://dune.com/docs/data-catalog/evm/ethereum/raw/logs",
        "why": "Log columns and topic0 as the event signature hash; traces as internal transactions (read 2026-12-23)."
      },
      {
        "title": "Dune docs: tokens.transfers",
        "url": "https://dune.com/docs/data-catalog/curated/token-transfers/overview",
        "why": "ERC-20 and native transfers, partitions by blockchain and block_date, amount and amount_usd, a large USDC transfer example (read 2026-12-23)."
      },
      {
        "title": "Dune docs: dex.trades",
        "url": "https://dune.com/docs/data-catalog/curated/dex-trades/overview",
        "why": "Built from each protocol's decoded swap events, amounts adjusted for decimals, amount_usd, partitions (read 2026-12-23)."
      },
      {
        "title": "EIP-20: token standard",
        "url": "https://eips.ethereum.org/EIPS/eip-20",
        "why": "The Transfer event and the optional decimals function (read 2026-12-23)."
      },
      {
        "title": "Solidity docs: contract ABI specification",
        "url": "https://docs.soliditylang.org/en/latest/abi-spec.html",
        "why": "topics[0] is the hash of the event signature, up to 3 indexed fields, addresses padded to 32 bytes (read 2026-12-23)."
      },
      {
        "title": "Circle: USDC contract addresses",
        "url": "https://developers.circle.com/stablecoins/usdc-contract-addresses",
        "why": "The USDC contract address on Ethereum (read 2026-12-23)."
      },
      {
        "title": "Uniswap v3 core: pool events",
        "url": "https://raw.githubusercontent.com/Uniswap/v3-core/main/contracts/interfaces/pool/IUniswapV3PoolEvents.sol",
        "why": "The Swap event with signed amounts for each side of the pool (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-cr-custody",
    "title": "Crypto custody for institutions: custodians, cold storage and approvals",
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "topics": [
      "crypto",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Explain who holds the keys, why most assets sit offline, how a withdrawal gets approved, and how Prime Vault differs from Prime Custody.",
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How does an institutional crypto custodian keep client assets safe?",
        "p": "A crypto custodian holds the private keys for its clients, because whoever holds the keys can move the coins. A qualified custodian, a regulated firm such as a bank or a state trust company, keeps each client's assets separate in its books, keeps most keys offline in cold storage, and moves assets only after a set number of people approve. Coinbase does this through Coinbase Custody Trust Company, a New York trust company.",
        "tier": "more",
        "part": "short"
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "The assets stay on the blockchain and the custodian holds the keys that sign transfers, so key storage and approval rules are the product.",
          "The SEC custody rule makes an investment adviser keep client assets with a qualified custodian, and on 2025-09-30 SEC staff said they would not recommend enforcement if advisers treat a state trust company as a bank for crypto, under conditions.",
          "Most keys sit offline in cold storage, and Coinbase's annual report for 2025 says it generally seeks to keep no more than 2% of custody assets in hot wallets, which stay online.",
          "In Coinbase Prime every withdrawal needs consensus approval by default, meaning a set number of the client's own approvers, and so does every address book change.",
          "Prime Vault keeps each client's assets in its own cold storage addresses and needs a sweep to the trading balance before a trade, while Prime Custody's omnibus wallet trades directly but does not stake."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**Multisig or MPC?** Multisig: several keys, and the chain checks, say, 2 of 3 signatures. MPC (multi-party computation): shares of one key sign together, and the chain sees one signature.",
          "**What does a SOC 1 Type II report tell a client?** An outside auditor tested, over months, the custodian's controls that feed the client's financial statements, such as how balances are recorded. The subject \"Security and identity\" covers SOC 2.",
          "**How can an omnibus wallet count as segregated?** It holds only client assets, with each client's share in the books at all times, as NYDFS's 2025 guidance requires; Coinbase calls it legally segregated, operationally commingled.",
          "**How long does a withdrawal from cold storage take?** Plan in hours. After approvals and any video call, Coinbase processes it in a batch, usually two to three hours from the batch start.",
          "**Did the rules change in 2026?** On 2026-10-01 the SEC proposed new custody rules that would cover how advisers hold crypto, and on 2026-12-08 rules for broker-dealers. As of 2026-12-23 both are still proposals."
        ]
      },
      {
        "h": "Trap",
        "trap": "Wrong: \"The custodian keeps the coins in its wallet.\" The coins never leave the blockchain. Right: the custodian keeps the keys, the approval rules and the books, and a transfer happens only when its keys sign one.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Wrong: \"Omnibus means the clients' assets are mixed up.\" Right: one address holds only client assets, with records of each client's share. The cost is practical: Prime Custody's omnibus wallet cannot stake.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Wrong: \"The SOC report proves the balances are right.\" Right: no SOC report proves a balance. SOC 1 covers controls behind financial reporting, such as how custody records are kept; SOC 2 covers security and availability.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Wrong: \"Any custodian will do for a fund.\" Right: \"qualified custodian\" is a legal status from the SEC custody rule. A state trust company qualifies through the Advisers Act's bank definition, under 2025 staff conditions for crypto.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "Custody of crypto means holding the private keys. A private key is a secret number that signs a transfer, and the blockchain accepts any transfer with a valid signature, so in practice the key is the asset. A custodian keeps the keys safe, signs only the transfers its client really approved, and keeps books that show each client's assets at all times. A qualified custodian is a firm that the SEC custody rule (Advisers Act rule 206(4)-2) accepts for holding an investment adviser's client assets: banks and savings associations, registered broker-dealers, futures commission merchants and some foreign financial institutions. The Advisers Act counts as a bank a trust company that does fiduciary business like a national bank's and is supervised by a state or federal banking authority. Coinbase Custody Trust Company is a New York State-chartered limited purpose trust company regulated by NYDFS, and Coinbase Prime's custody products, Prime Vault and Prime Custody, sit under it. For crypto, SEC staff said on 2025-09-30 that they would not recommend enforcement if an adviser treats a state trust company as a bank, under conditions such as written policies on private key management and a review of the custodian's controls report. NYDFS guidance of the same day lets a custodian use an omnibus wallet if the wallet holds only customer assets, the books record each customer's share, and the custodian never uses the assets for itself."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "The Custody Product Operations team at Coinbase keeps Prime Custody and Vault running and owns readiness for Vault launches (posting, as of 2026-12-22). The posting asks for working knowledge of institutional digital assets, custody, or asset lifecycle operations. Coinbase's own guide makes the work trial the final part of most panels, and plausible scenarios are a Vault launch plan or an asset change. Neither plan works unless you know where the keys sit, who approves a move, and how long a move out of cold storage takes."
      },
      {
        "h": "Deep dive: how it works, step by step",
        "ol": [
          "The client adds the destination to its address book. The change needs consensus approval, so no single user can add an address and send to it.",
          "A user requests the withdrawal. Prime gives it a transaction ID, and it waits as \"pending approval\".",
          "The client's approvers approve until the number in the client's policy is met. A policy can ask for more approvers for larger amounts, and Coinbase may also require a pre-withdrawal video call, which it reviews.",
          "Coinbase processes cold storage withdrawals in batches, usually in two to three hours from the batch start, and a request that misses a batch's cut-off goes into the next batch. Its 2025 annual report says several human approvers must agree before a private key is decrypted, and a geographically distributed team holds release authority for cold wallets.",
          "The signed transfer goes to the network, lands in a block and becomes final. The status moves to completed, and the client's balance and statement change."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: a worked example",
        "p": "A fund holds 500 ETH in Prime Vault and wants to sell 200 ETH by 4:00 PM New York time tomorrow. Vault assets cannot trade where they sit, so the 200 ETH must first be swept to the trading balance, and a sweep is a withdrawal from cold storage: consensus approval, perhaps a video call, then a processing batch that usually takes two to three hours from the batch start. So start the sweep today, so that a slow approver or a missed batch cut-off cannot sink the trade, check that enough approvers are reachable, and tell the client that the trade waits for the sweep. If the fund trades often, Prime Custody fits better: it trades directly, but its omnibus wallet does not stake, so ETH the fund wants to keep staked stays in a segregated Vault wallet.",
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: common mistakes",
        "ul": [
          "Promising a time for a move out of cold storage without counting the approvals, any video call and the batch. Processing usually takes two to three hours from the batch start, and a missed cut-off waits for the next batch.",
          "Waiting too long to escalate: the Help Center says to contact the account representative if processing runs past four hours.",
          "Forgetting that a new destination needs its own address book approval before the first withdrawal can go.",
          "Queuing several Vault withdrawals and approving only the later ones. Each Vault wallet's queue is first in, first out, so a transaction at the front that is neither approved nor canceled holds up the rest.",
          "Saying Prime Custody stakes. Its omnibus wallet does not; staking runs from a segregated Vault wallet in the same portfolio.",
          "Using \"qualified custodian\" for any custodian, or citing a SOC report as proof of balances."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "h": "Deep dive: more follow-up questions",
        "ul": [
          "**Why not keep one key per client on a server?** One key on a networked machine is one theft away from a total loss. Offline keys and several approvers remove that single point of failure.",
          "**Who supervises Coinbase Custody Trust Company?** The New York State Department of Financial Services (NYDFS). Coinbase's federal trust company got final conditional OCC approval in November 2026, and custody should move there over three years."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "part": "deep",
        "h": "Deep dive: hot, warm and cold storage",
        "tier": "less",
        "table": {
          "head": [
            "Tier",
            "Keys",
            "Used for",
            "A move needs"
          ],
          "rows": [
            [
              "Cold",
              "Offline",
              "Most assets, and Prime Vault",
              "Several approvers and release staff, so it is slowest"
            ],
            [
              "Warm (in some designs)",
              "Online, guarded",
              "A buffer that refills the hot wallet",
              "An administrator's approval"
            ],
            [
              "Hot",
              "Online",
              "Day-to-day withdrawals",
              "Automatic limits, so it is fastest"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: multisig, MPC and approval policies",
        "tier": "less",
        "table": {
          "head": [
            "Method",
            "What signs",
            "What the chain sees",
            "Example"
          ],
          "rows": [
            [
              "Multisig",
              "Several separate keys",
              "Several signatures, m of n, checked by the chain",
              "A Bitcoin 2 of 3 address"
            ],
            [
              "MPC",
              "Shares of one key, never joined",
              "One ordinary signature",
              "Prime Onchain Wallet: the key is born split 2 of 2 between Coinbase and mobile devices that end users control"
            ],
            [
              "Approval policy",
              "People in an app, before any key signs",
              "Nothing",
              "Consensus approval in Coinbase Prime"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "What must happen before a Coinbase Prime withdrawal can go to a new address?",
        "a": "The address must be added to the address book with consensus approval, and then the withdrawal itself needs consensus approval."
      },
      {
        "q": "Which Coinbase Prime product trades without a sweep, and what does it give up?",
        "a": "Prime Custody. Its omnibus wallet trades directly but does not stake, so staking needs a segregated Vault wallet."
      },
      {
        "q": "Who counts as a qualified custodian under the SEC custody rule?",
        "a": "Banks and savings associations (a supervised trust company counts as a bank), registered broker-dealers, futures commission merchants and certain foreign financial institutions."
      }
    ],
    "sources": [
      {
        "title": "Coinbase Global, Form 10-K for 2025",
        "url": "https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm",
        "why": "Hot and cold wallets, the aim of at most 2% of custody assets in hot wallets, several human approvers to decrypt a key, the cold wallet release team, and the custody company as a New York limited purpose trust company (read 2026-12-23)."
      },
      {
        "title": "Coinbase Developer Platform: Prime withdrawals",
        "url": "https://docs.cdp.coinbase.com/prime/concepts/transactions/withdrawals",
        "why": "Consensus approval by default, the address book and its approvals, and the withdrawal statuses (read 2026-12-23)."
      },
      {
        "title": "Coinbase Help Center: Prime Custody introduction",
        "url": "https://help.coinbase.com/en/prime/prime-custody/introduction",
        "why": "Coinbase Custody Trust Company is a New York-chartered trust company regulated by NYDFS; Vault needs a sweep before trading, while Prime Custody trades directly; the omnibus wallet (legally segregated, operationally commingled) does not stake, so clients stake through a segregated Vault wallet; withdrawal speeds comparable to Prime Trading (read 2026-12-23)."
      },
      {
        "title": "Coinbase Help Center: queueing multiple Prime Vault withdrawals",
        "url": "https://help.coinbase.com/en/prime/trading-and-funding/queueing-multiple-prime-vault-withdrawals",
        "why": "First in, first out for each Vault wallet; an initiated transaction at the front that is neither approved nor canceled blocks later ones; one security video call can cover every queued transaction (read 2026-12-23)."
      },
      {
        "title": "Coinbase Help Center: cold storage transaction FAQs",
        "url": "https://help.coinbase.com/en/prime/trading-and-funding/cold-storage-transaction-faqs",
        "why": "Cold storage withdrawals are processed in batches, usually two to three hours from the batch start, and delays can happen; contact the account representative after four hours; the client's consensus approval comes first, and a pre-withdrawal video call may be required; a request that misses a batch's cut-off goes into the next batch (read 2026-12-23)."
      },
      {
        "title": "17 CFR 275.206(4)-2, the custody rule (Cornell LII)",
        "url": "https://www.law.cornell.edu/cfr/text/17/275.206(4)-2",
        "why": "Who is a qualified custodian, separate accounts per client, and the internal control report when the custodian is related to the adviser (read 2026-12-23)."
      },
      {
        "title": "15 U.S.C. 80b-2, Advisers Act definitions (Cornell LII)",
        "url": "https://www.law.cornell.edu/uscode/text/15/80b-2",
        "why": "A supervised state trust company counts as a bank (read 2026-12-23)."
      },
      {
        "title": "SEC Division of Investment Management, no-action letter to Simpson Thacher, 2025-09-30",
        "url": "https://www.sec.gov/rules-regulations/no-action-interpretive-exemptive-letters/division-investment-management-staff-no-action-interpretive-letters/simpsonthacherbartlett093025",
        "why": "State trust companies as banks for crypto, and the conditions: key management policies, audited statements, a SOC 1 or SOC 2 type report, segregation (read 2026-12-23)."
      },
      {
        "title": "SEC proposed rule: Adviser and Regulated Fund Custody Rules; Crypto Custody Rules (File S7-2026-35)",
        "url": "https://www.sec.gov/rules-regulations/2026/10/s7-2026-35",
        "why": "Proposed 2026-10-01, comments due 2026-12-07; still listed as a proposal on Crypto@SEC, updated 2026-12-18 (read 2026-12-23)."
      },
      {
        "title": "NYDFS: updated guidance on custodial structures, 2025-09-30",
        "url": "https://www.dfs.ny.gov/industry-guidance/industry-letters/il20250930-updated-guidance-custodial-structures",
        "why": "Segregation on chain and in the books, omnibus wallets with only customer assets, no use for the custodian's own purposes (read 2026-12-23)."
      },
      {
        "title": "AICPA: SOC 1",
        "url": "https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-1",
        "why": "A SOC 1 report covers controls relevant to the user's internal control over financial reporting (read 2026-12-23)."
      },
      {
        "title": "Bitcoin developer guide: transactions",
        "url": "https://developer.bitcoin.org/devguide/transactions.html",
        "why": "m of n multisig, with a 2 of 3 example (read 2026-12-23)."
      },
      {
        "title": "NIST: threshold cryptography project",
        "url": "https://csrc.nist.gov/projects/threshold-cryptography",
        "why": "Threshold schemes use multi-party computation to spread trust across parties (page updated 2026-12-22, read 2026-12-23)."
      },
      {
        "title": "BitGo developer docs: custody starter architecture",
        "url": "https://developers.bitgo.com/docs/custody-starter-architecture-overview",
        "why": "Cold, standby and hot wallet tiers, and the sweeps and refills between them (no date on the page, read 2026-12-23)."
      },
      {
        "title": "Coinbase Help Center: how to secure your onchain wallet",
        "url": "https://help.coinbase.com/en/prime/onchain-wallet/how-to-secure-your-onchain-wallet",
        "why": "Keys are born split 2 of 2 between Coinbase and mobile devices that end users control, and are never exposed or assembled during generation or signing (read 2026-12-23)."
      },
      {
        "title": "OCC: conditional approval 1370, Coinbase's national trust bank",
        "url": "https://www.occ.gov/topics/charters-and-licensing/interpretations-and-decisions/2026/cd1370.pdf",
        "why": "Final conditional approval on 2026-11-06, and the plan to move the custody business over three years (read 2026-12-23)."
      },
      {
        "title": "SEC proposed rule: broker-dealer custody of tokenized and crypto assets",
        "url": "https://www.federalregister.gov/documents/2026/12/17/2026-25711/broker-dealer-financial-responsibility-rules-as-applied-to-tokenized-securities-and-non-security",
        "why": "The second custody proposal, dated 2026-12-08 (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-cr-assets",
    "title": "Asset changes at a custodian: migrations, disablements and delistings",
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "topics": [
      "crypto",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Plan a token migration, a pause or a delisting: what each client must do before the cut-off, who signs off, and what the notice says.",
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How would you run a token migration or a delisting for custody clients?",
        "p": "Run it like a small launch. Decide and record the change with Legal and Compliance, set each cut-off with its time zone, and tell every client early what to do in each product, since Prime Trading and Prime Vault can need different actions. In New York, the regulator, NYDFS, expects a written delisting policy and generally at least 30 days' written notice. Afterwards, check every balance, at the stated ratio for a migration.",
        "tier": "more",
        "part": "short"
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "A migration swaps the asset for a new one, a disablement pauses sends and receives, and a delisting ends support after a notice period.",
          "In the Aerodrome migration of November 2026, Prime Trading converted balances by itself, but Vault clients had to move their tokens to Prime Trading before November 2 to be converted, or withdraw AERO.",
          "Every cut-off needs its exact time and time zone; the text of Prime's ZetaChain notice gave only a date, 2026-12-07, for the end of deposits.",
          "NYDFS guidance of 2023-11-15 asks every New York virtual currency company, limited purpose trust companies included, for a delisting policy approved by its board and by NYDFS, generally at least 30 calendar days' written notice to customers, and notice to NYDFS at least 10 business days before customers hear.",
          "The Coinbase posting asks for named owners, decision records, required Legal and Compliance reviews and documented client communications for every change."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**What goes in a client notice?** What changes and why, each date, time and zone, what to do in each product, what happens if they do nothing, any ratio or fee, and a contact.",
          "**Why did Prime Vault not convert automatically?** The notice gave no reason, so do not guess. Say what clients had to do: move the tokens to Prime Trading before the cut-off to be converted, or withdraw AERO.",
          "**Is a trading suspension a delisting?** No. A suspension stops trading but can leave custody and withdrawals open, as with STG and PYR on Prime on 2026-11-20. A delisting ends support altogether, after notice.",
          "**What if the network itself shuts down?** Then the deadline is hard. When the Blast network wound down, Prime said that BLAST not moved off Coinbase before 2026-10-26 would not be accessible.",
          "**Who signs off?** The posting requires Legal and Compliance reviews. NYDFS wants the board, or its delegated committee, to approve the policy and give final approval of each delisting."
        ]
      },
      {
        "h": "Trap",
        "trap": "Wrong: one notice and one switch for everyone. Right: each product and entity may need its own action. In the Aerodrome migration, Prime Trading converted balances itself, while Vault clients had to act before the cut-off.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Wrong: \"Deposits stop on December 7.\" Right: give the exact time and zone, such as 2:00 PM ET (19:00 UTC), and say what the client must not do after it. Many clients run their systems in UTC.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Wrong: \"We can delist it next week.\" Right: New York's guidance generally expects at least 30 calendar days' written notice, with NYDFS told 10 business days before customers. Ask Legal which period applies, and plan back from it.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Wrong: forgetting the slow path. Right: moving assets out of cold storage needs approvals, any video call and a processing batch, so a Vault client's real cut-off comes well before the stated one. Say so in the notice.",
        "tier": "more",
        "part": "trap"
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "A custodian supports a fixed list of assets, and any of them can change under it. A token migration replaces an asset with a new one, on a new contract (the program on the blockchain that keeps the token's balances) or on a new chain, often at a fixed ratio. A disablement pauses sends and receives (Coinbase's words for withdrawals and deposits) for an asset or a network, for an upgrade or a fault. A trading suspension stops trading but can leave custody open. A delisting ends support: after a notice period, clients must withdraw or sell. A fork (a chain that splits in two) and an airdrop (free new tokens sent to holders) are a different case: Coinbase's annual report says it does not believe it must support any fork or airdrop."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Running custody asset migrations, disablements and delistings is a named duty of the Custody Product Operations team at Coinbase, with named owners, decision records, required Legal and Compliance reviews and documented client communications (posting, as of 2026-12-22). The card's likely work trial scenarios include a delisting or migration plan, and the panel will look for whether your plan reaches every client who must act, in time."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "Trigger: the issuer or the network announces a change, or a review finds a reason to end support.",
          "Decide and record: what changes, in which products and entities, and why. Legal and Compliance sign off, and the decision record names the owner.",
          "Set the times: cut-offs for trading, deposits and withdrawals, each with its zone, and the dates for conversion and for turning sends and receives back on.",
          "Notify: the regulator first where the rules require it, then clients, with what they must do in each product and what happens if they do nothing. Update the supported-asset list.",
          "Execute: pause sends and receives, convert or move balances, and turn them back on.",
          "Check and close: compare each client's balance before and after at the stated ratio, follow up with clients who did not act, and file the record."
        ]
      },
      {
        "h": "Deep dive: a worked example",
        "p": "On 2026-10-28 Coinbase Prime announced the Aerodrome (AERO) and Velodrome (VELO) migration for November 2 to 6, 2026. In Prime Trading the conversion was automatic: legacy AERO one for one, and about 0.044 new AERO per VELO, so 10,000 VELO became about 440 AERO, with sends and receives off during the conversion. Prime Vault did not convert: before November 2 a Vault client had to move AERO or VELO to Prime Trading to be converted, or withdraw AERO to a compatible self-custody wallet. Legacy AERO was delisted from the Vault that day, while VELO sends and receives stayed supported. A good plan therefore lists every Vault client holding either token, sends a notice with the November 2 cut-off, and checks approvers early, because each move out of the Vault needs consensus approval and a processing batch, and a request that misses a batch's cut-off waits for the next one. It also repeats the tax caution that the notice carried.",
        "tier": "less",
        "part": "deep"
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "One notice for all products, when Vault and Prime Trading need different actions.",
          "A cut-off with no time zone, or a date with no time.",
          "Not saying what happens to a client who does nothing.",
          "No decision record: who decided, on which facts, with which Legal and Compliance sign-offs.",
          "Skipping the after-check. The subject \"When two numbers disagree\" shows how to compare balances before and after.",
          "Giving Vault clients the same cut-off as everyone, with no time for approvals, a video call and the next processing batch."
        ]
      },
      {
        "h": "Deep dive: more follow-up questions",
        "ul": [
          "**How do you check readiness by entity?** List every entity and product that supports the asset, compare the list with the approved source, and plan the change for each one. The posting asks for entity-aware supported-asset data."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "part": "deep",
        "h": "Deep dive: five Prime notices from 2026, as patterns",
        "tier": "less",
        "table": {
          "head": [
            "Notice (2026)",
            "Kind",
            "What clients had to do"
          ],
          "rows": [
            [
              "Blast network, Oct 6",
              "The network shuts down",
              "Move BLAST off before Oct 26, or lose access"
            ],
            [
              "AERO and VELO, Oct 28",
              "Migration",
              "Vault: move to Trading before Nov 2, or withdraw AERO"
            ],
            [
              "STG and PYR, Nov 22",
              "Trading suspended",
              "Nothing urgent: funds stay reachable"
            ],
            [
              "ATOM, Nov 30",
              "Sends and receives paused",
              "Wait: both back on Dec 1"
            ],
            [
              "ZetaChain, Dec 4",
              "Migration, 1 for 1, no fees",
              "No deposits from Dec 7; withdraw before then to opt out"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "What is the difference between a disablement and a delisting?",
        "a": "A disablement pauses sends and receives for a while; a delisting ends support after a notice period, so clients must withdraw or sell."
      },
      {
        "q": "Under NYDFS's 2023 guidance, who must approve a company's delisting policy?",
        "a": "Its board, or a committee the board delegates to, and then NYDFS itself. Each delisting decision and its client messages must also be documented."
      },
      {
        "q": "Why should every cut-off in a client notice carry a time zone?",
        "a": "Clients run systems in different zones, often UTC, so a bare date invites deposits or moves on the wrong side of the cut-off."
      }
    ],
    "sources": [
      {
        "title": "Coinbase Prime status page: incident and notice history (RSS)",
        "url": "https://status.prime.coinbase.com/history.rss",
        "why": "The Blast, Aerodrome and Velodrome, STG and PYR, ATOM and ZetaChain notices of October to December 2026, with their dates, ratios and Vault instructions (read 2026-12-23)."
      },
      {
        "title": "NYDFS: guidance on listing and delisting of virtual currencies, 2023-11-15",
        "url": "https://www.dfs.ny.gov/industry_guidance/industry_letters/il20231115_listing_virtual_currencies",
        "why": "Who it covers (BitLicensees and New York limited purpose trust companies), the delisting policy, 30 calendar days' notice and notice to NYDFS first (read 2026-12-23)."
      },
      {
        "title": "Coinbase careers: Specialist, Custody Product Operations",
        "url": "https://www.coinbase.com/careers/positions/8477722?gh_jid=8477722",
        "why": "The team's duties: migrations, disablements and delistings with owners, decision records, checkpoints and client communications; entity-aware supported-asset data (saved 2026-12-22)."
      },
      {
        "title": "Coinbase Global, Form 10-K for 2025",
        "url": "https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm",
        "why": "Listing and delisting reviews, and no duty to support forks or airdrops (read 2026-12-23)."
      },
      {
        "title": "Coinbase Help Center: cold storage transaction FAQs",
        "url": "https://help.coinbase.com/en/prime/trading-and-funding/cold-storage-transaction-faqs",
        "why": "Cold storage withdrawals are processed in batches, usually two to three hours from the batch start; the client's consensus approval and any video call come first; a request that misses a batch's cut-off goes into the next batch (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-mk-book",
    "title": "How an order book changes: orders, matches and MBO events",
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "topics": [
      "crypto",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Explain how a matching engine fills orders, at which price a trade prints, and how each step shows up as MBO records.",
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How does an exchange match orders, and what does that look like in the data?",
        "p": "A matching engine fills an incoming order against the best resting orders on the other side: best price first, then the oldest order at that price. The trade prints at the resting order's price, and whatever is left of a limit order rests in the book. In Databento's MBO (market by order) data, trade and fill records describe the match; the cancel or modify records that follow change the book.",
        "tier": "more",
        "part": "short"
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "A limit order sets the worst price you accept and may rest in the book, while a market order takes the best price now and its price is not guaranteed.",
          "Better prices fill first and, at one price, the oldest order first (FIFO, first in, first out), and raising an order's size or changing its price sends it to the back of the line.",
          "A trade prints at the resting order's price, with the incoming order as the aggressor (the taker) and the resting one as the maker.",
          "One order can fill in pieces against several resting orders and price levels, and each piece is its own trade.",
          "In MBO data only add, modify, cancel and clear records change the book, and a trade record's side is the aggressor's side."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**Why did a market order fill worse than the price on screen?** The best offer had less size than the order, so the rest filled at the next levels, or the price moved before the order arrived.",
          "**What does post only mean?** A limit order that must rest: if any part would fill at once, the whole order is rejected, and if it fills later it pays the maker fee.",
          "**Why is the book crossed, with the best bid above the best offer?** Before an open, orders can sit without matching, and Databento's CME notes say books can be locked or crossed then. Otherwise, read at F_LAST, then check for halts or gaps.",
          "**How do I rebuild the book from MBO?** From a snapshot, apply adds, modifies and cancels by order ID, skip trades and fills, and read the book at F_LAST, the flag on an event's last record.",
          "**What is an aggressor?** The incoming order that crossed the spread and caused the trade. In Databento's records its side is the trade's side."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"The trade happens at the incoming order's price.\" Right: it happens at the resting order's price. An incoming sell limited at 80 against a resting buy at 100 trades at 100."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: taking size out of the book on every trade and fill record. Right: those records describe the match, and the cancel or modify that comes with them removes the size. Applying both removes it twice."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"A limit order always fills.\" Right: it fills only at its price or better, so it may never fill. A market order fills, but at a price nobody promised."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"First come, first served everywhere.\" Right: CME runs FIFO for many products but pro rata or a mix for others, so two orders at one price can get different shares of a fill."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "An order book lists, for one instrument, the resting buy orders (bids) and sell orders (asks or offers), sorted by price; the subject \"Employer market: Databento\" names its parts. The matching engine is the exchange's program that takes each new order and either matches it against the book or adds it to the book. A limit order names a price and may wait; a market order takes what is there. An immediate-or-cancel order fills what it can at once and cancels the rest. When an order crosses the spread, it trades against the best resting orders on the other side until it is filled or nothing at its price is left."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Databento's L1 posting prefers familiarity with financial trading and market data, and the first-line work is API use, onboarding, integration and billing (as of 2026-12-23). Customers ask why their rebuilt book does not match, why a trade carries a side, or why a trade's price differs from their order's. You can answer only if you know how matching works and which records it leaves behind."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "An order arrives. The engine compares its price with the best price on the other side.",
          "If it does not cross, a limit order joins the book at its price, behind the orders already there.",
          "If it crosses, it trades with the first resting order in line at the best price, at that order's price, for the smaller of the two sizes.",
          "It keeps going through the line at that price, oldest first, then on to the next price level, as far as its limit allows.",
          "What is left either rests as a new bid or offer (a limit order) or is cancelled (a market order once the book runs out, or an immediate-or-cancel order).",
          "Every step goes out in the feed: the trade, the fills of the resting orders and the changes to the book, with F_LAST on the last record of the event."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example",
        "tier": "less",
        "table": {
          "head": [
            "Fill",
            "Against",
            "Price",
            "Size"
          ],
          "rows": [
            [
              "1",
              "Order A, the only ask at 100.75",
              "100.75",
              "4"
            ],
            [
              "2",
              "Order B, first in line at 101.00",
              "101.00",
              "3"
            ],
            [
              "3",
              "Order C, next at 101.00, which keeps 2 of its 5",
              "101.00",
              "3"
            ],
            [
              "Total",
              "A buy limit order for 10 at 101.00; the best ask is now 101.00 for 2 (order C)",
              "Average 100.90",
              "10"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: reading the example as records",
        "tier": "less",
        "p": "The average price is 4 at 100.75 plus 6 at 101.00, divided by 10: 1,009 / 10 = 100.90. The buyer was the aggressor, so the trade records carry side B (buy). Orders A and B leave the book, order C stays with 2, and the best bid does not change. In MBO data the event shows as trade and fill records followed by the cancels or modifies that take out A, B and 3 of C, and only the last record of the event carries F_LAST. The exact pattern after a fill differs by venue, so check the dataset's notes before writing book code."
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Taking the incoming order's price as the trade price.",
          "Forgetting the line: an order at the best price still waits behind older orders at that price.",
          "Applying trade and fill records to the book as well as the cancels that follow.",
          "Reading the book in the middle of an event, before the record with F_LAST.",
          "Treating a modify as harmless: a bigger size or a new price loses the order's place in line.",
          "Assuming every venue sends the same records after a fill."
        ]
      },
      {
        "h": "Deep dive: more follow-up questions",
        "ul": [
          "**Why does the spread matter for a market order?** A market buy pays the best offer and a market sell gets the best bid, so a wide gap between them costs more to cross."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "part": "deep",
        "h": "Deep dive: MBO actions at a glance",
        "tier": "less",
        "table": {
          "head": [
            "Action",
            "Meaning",
            "Changes the book?"
          ],
          "rows": [
            [
              "A",
              "Add: a new resting order",
              "Yes"
            ],
            [
              "M",
              "Modify: a new price or size",
              "Yes; a bigger size or new price loses priority"
            ],
            [
              "C",
              "Cancel: all or part of an order removed",
              "Yes"
            ],
            [
              "R",
              "Clear: empty the book",
              "Yes"
            ],
            [
              "T",
              "Trade: the aggressor traded",
              "No"
            ],
            [
              "F",
              "Fill: a resting order was filled",
              "No"
            ],
            [
              "N",
              "None: no action on the book",
              "No"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "A resting sell at 50.25 meets an incoming buy limited at 50.50. At what price do they trade?",
        "a": "At 50.25, the resting order's price; the incoming buy is the aggressor."
      },
      {
        "q": "Which MBO actions change the book?",
        "a": "Add, modify, cancel and clear. Trade, fill and none records do not."
      },
      {
        "q": "Under CME's FIFO matching, what makes a resting order lose its place in line?",
        "a": "Raising its size, or changing its price or account number, sends it to the back of the line."
      }
    ],
    "sources": [
      {
        "title": "SEC investor bulletin: Trading Basics (Pub. No. 141)",
        "url": "https://www.sec.gov/files/investor/alerts/trading101basics.pdf",
        "why": "Market, limit and stop orders, immediate-or-cancel, and why a market order's price is not guaranteed (read 2026-12-23)."
      },
      {
        "title": "FINRA: order types",
        "url": "https://www.finra.org/investors/investing/investment-products/stocks/order-types",
        "why": "Market orders fill at or near the current bid or ask (read 2026-12-23)."
      },
      {
        "title": "Coinbase Developer Platform: Exchange matching engine",
        "url": "https://docs.cdp.coinbase.com/exchange/concepts/matching-engine",
        "why": "Price-time priority, trades at the resting order's price with the 100 and 80 example, partial fills (read 2026-12-23)."
      },
      {
        "title": "CME Group client wiki: supported matching algorithms",
        "url": "https://cmegroupclientsite.atlassian.net/wiki/spaces/EPICSANDBOX/pages/457218479/Supported+Matching+Algorithms",
        "why": "FIFO by price and time, losing priority on a size increase or price change, pro rata (updated 2025-02-11, read 2026-12-23)."
      },
      {
        "title": "Databento docs: MBO schema",
        "url": "https://databento.com/docs/schemas/mbo",
        "why": "Record fields, the actions A, C, M, R, T, F and N, and side as the aggressor's side for trades (read 2026-12-23)."
      },
      {
        "title": "Databento docs: common fields, enums and types",
        "url": "https://databento.com/docs/conventions/common-fields-enums-types",
        "why": "Trade, fill and none actions do not change the book; the F_LAST flag (read 2026-12-23)."
      },
      {
        "title": "Databento docs: GLBX.MDP3 dataset",
        "url": "https://databento.com/docs/datasets/glbx-mdp3",
        "why": "Books can be locked or crossed before the open (read 2026-12-23)."
      },
      {
        "title": "Coinbase Help Center: understanding the order types",
        "url": "https://help.coinbase.com/en/coinbase/trading-and-funding/advanced-trade/order-types",
        "why": "Post only: the order rests on the book and is charged maker fees if filled; if any part would execute at once, the whole order is rejected (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-mk-data",
    "title": "Market data in practice: schemas, live and historical access, timestamps and prices",
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "topics": [
      "crypto",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Pick the right schema for a customer's question, explain how live and historical access differ, and read Databento's timestamps, prices and flags without mistakes.",
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How would you choose a market data schema for a customer, and what should they know about the records?",
        "p": "Pick the smallest schema (record shape) that answers the question, because history is billed by size: daily bars for daily prices, trades for every print, BBO for the best bid and offer each second or minute, and MBO (every order) only to rebuild the book. Live sessions can replay the last 24 hours. Sort by ts_recv, Databento's capture time, and read prices as integers in units of 1e-9.",
        "tier": "more",
        "part": "short"
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "MBP-1 keeps every change at the top of the book, which for thousands of option contracts is enormous, so most of Databento's options users take BBO each second or minute.",
          "TBBO gives each trade with the quote just before it and BBO one quote per second or minute, and neither can be built from the other.",
          "A streamed request is charged on every pull, while a batch job is charged once and its files can be downloaded again free for 30 days.",
          "Sort by ts_recv, Databento's hardware capture time, accurate to under a microsecond: it never goes backwards for a symbol, while the venue's ts_event can. Keep the original order of records that share a ts_recv.",
          "Prices are 64-bit integers in units of 1e-9, so 5,000.25 is stored as 5000250000000, and the largest 64-bit value means no price."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**A customer wants daily closes for 10 years. Which schema?** OHLCV daily bars (ohlcv-1d): one small bar a day. Each bar covers a UTC day, not the exchange session; official settlement prices are in the statistics schema.",
          "**Can a live client catch up after a disconnect?** Within limits: intraday replay starts from any time in the last 24 hours, and an MBO session can start with a book snapshot. Older gaps come from history.",
          "**What is a slow reader?** A client that reads slower than data arrives. By default, MBP and BBO subscriptions skip records and send an error; MBO and trades only get a warning and lag.",
          "**How do I know a day's data is complete?** Check the dataset's condition for that date: available, degraded (it may have gaps or errors), pending (not ready yet) or missing.",
          "**Why do ts_event and ts_recv differ?** ts_event is the matching engine's time, by the venue's clock; ts_recv is Databento's capture time. The gap is network, venue processing and any venue clock error."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: sorting a merged file by ts_event. Right: sort by ts_recv, Databento's index time, which never goes backwards for a symbol; ts_event can. Use a stable sort, because records can share a ts_recv."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: `if flags == 128`. Right: flags is a set of bits, so test the bit, `flags & 128`. One record can carry F_LAST (128) together with other flags, such as F_TOB (64)."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: dividing prices by 100, or reading the largest value as a huge price. Right: divide the integer by 1,000,000,000 (1e9), and read the largest 64-bit integer as no price at all."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"The live feed dropped, so the data is lost.\" Right: reconnect and replay from the last time you processed, if it is within the last 24 hours, or fill the gap from history."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "A schema is the shape of the records you ask for. Databento builds all of them from the same feeds, at different levels of detail: L3, every order (MBO); L2, the top 10 price levels (MBP-10); L1, the top of the book and the trades (MBP-1, TBBO, BBO and trades); and L0, summaries such as OHLCV bars. Other L0 schemas add instrument definitions (symbol, expiration, tick size, strike), statistics (such as open interest and official settlement prices) and status messages (such as halts and auctions). Every record starts with the same header: rtype (the kind of record), publisher, instrument ID and ts_event. The subject \"Employer market: Databento\" defines the order book and the main schemas; the work here is choosing and reading them."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Databento's L1 engineers are the first contact for API use, onboarding, API keys, integration and billing (posting, as of 2026-12-23), and the docs FAQ shows what customers ask: which schema, streaming or batch, pricing and credits, and how MBP-1, TBBO and BBO differ. A wrong schema is both a wrong answer and a bigger bill, so this is what a live technical round would most likely test."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "Restate the request: which instruments, which dates, and what the customer will compute.",
          "Pick the smallest schema that answers it, and the dataset that carries those instruments, such as GLBX.MDP3 for CME futures.",
          "Check the dataset's condition for those dates, and the cost before sending: the portal gives a quote, and the API has a cost estimate (metadata.get_cost).",
          "Choose delivery: stream a request under about 5 GB, and use a batch job for a larger one or one that will be downloaded again. A stream is charged on each pull, but not for data a dropped connection never sent.",
          "Explain the fields the customer will meet: which timestamp to sort by, how prices scale (a calendar spread's price can be negative), and which flags matter.",
          "For live use, a session subscribes to one dataset with a schema, the symbols and their symbol type (stype_in). Say how to recover from a drop: replay within 24 hours, or history."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example",
        "tier": "less",
        "table": {
          "head": [
            "Customer's question",
            "Schema",
            "Why"
          ],
          "rows": [
            [
              "Daily closes for 10 years",
              "ohlcv-1d",
              "One bar per UTC day, the smallest; official settlements are in statistics"
            ],
            [
              "Every trade, to measure volume",
              "trades",
              "Every print, no quotes"
            ],
            [
              "Was each fill fair against the quote?",
              "tbbo",
              "Each trade with the quote just before it"
            ],
            [
              "The spread through the day for 500 option contracts",
              "bbo-1s or bbo-1m",
              "MBP-1 is huge for options; most options users choose BBO"
            ],
            [
              "Depth for a trading model",
              "mbp-10",
              "The top 10 levels on each side"
            ],
            [
              "Queue position at one price",
              "mbo",
              "Only order-level data shows each order in line"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Suggesting MBO by default: it is the largest schema and rarely needed.",
          "Streaming a large request that the customer will pull again: each pull is charged.",
          "Comparing ts_event across venues as if their clocks agreed: some venues give only milliseconds.",
          "Debugging the customer's code before checking whether the date is degraded or pending.",
          "Testing flags for equality instead of with a bit mask.",
          "Ignoring a slow live client: MBP and BBO subscriptions skip records, while MBO and trades fall further behind."
        ]
      },
      {
        "h": "Deep dive: more follow-up questions",
        "ul": [
          "**Why is the MBP-1 file for options so big?** Options books change all the time across thousands of contracts, and MBP-1 keeps every change. BBO each second or minute is usually enough, and far smaller.",
          "**How many live sessions can a team open?** 10 at once per dataset, or 50 on the Plus and Unlimited plans, and at most 5 new connections a second from one IP address."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "part": "deep",
        "h": "Deep dive: first-line errors, cause and first check",
        "tier": "less",
        "table": {
          "head": [
            "Error",
            "Likely cause",
            "First check"
          ],
          "rows": [
            [
              "401",
              "Wrong user name or API key",
              "Which key is in use, and whether it was deactivated"
            ],
            [
              "402",
              "A problem with payment information",
              "The billing page"
            ],
            [
              "403",
              "The key lacks permission",
              "The key's permissions"
            ],
            [
              "404",
              "No such resource, or a symbol that does not exist",
              "The symbol, its stype_in and the dates"
            ],
            [
              "206",
              "Some symbols did not resolve",
              "symbology.resolve for the same symbols and dates"
            ],
            [
              "429",
              "Over a rate limit, which counts per team",
              "Wait as the Retry-After header says, then slow down"
            ],
            [
              "503 or 504",
              "The gateway is offline, overloaded or timed out",
              "The status page, then retry with backoff"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "Which schema answers whether each fill was fair against the quote just before it?",
        "a": "TBBO: every trade with the best bid and offer just before it."
      },
      {
        "q": "How is a price of 101.5 stored in Databento's records?",
        "a": "As the integer 101500000000, since one unit is 1e-9; divide by 1,000,000,000 to read it."
      },
      {
        "q": "When is a batch job better than a streamed request?",
        "a": "For a large request, over about 5 GB, or data the customer will pull again: a batch is charged once, and downloads are free for 30 days."
      }
    ],
    "sources": [
      {
        "title": "Databento docs: schemas and data formats",
        "url": "https://databento.com/docs/schemas",
        "why": "Each schema and its level, L0 to L3, and the reference schemas (read 2026-12-23)."
      },
      {
        "title": "Databento FAQ: MBP-1 vs TBBO vs BBO",
        "url": "https://databento.com/docs/faqs/difference-between-mbp-and-tbbo",
        "why": "Book-update, trade and time space; most options users use BBO; neither BBO nor TBBO can be made from the other (read 2026-12-23)."
      },
      {
        "title": "Databento FAQ: streaming vs batch download",
        "url": "https://databento.com/docs/faqs/streaming-vs-batch-download",
        "why": "Streaming under 5 GB, batch above, charges per pull, free downloads again for 30 days (read 2026-12-23)."
      },
      {
        "title": "Databento FAQ: usage-based pricing and data credits",
        "url": "https://databento.com/docs/faqs/usage-pricing-and-data-credits",
        "why": "Metered by uncompressed binary size; CSV and JSON at no extra charge; quotes in the portal (read 2026-12-23)."
      },
      {
        "title": "Databento docs: common fields, enums and types",
        "url": "https://databento.com/docs/conventions/common-fields-enums-types",
        "why": "ts_event and ts_recv, sorting by ts_recv, fixed-point prices, undefined values, flags as bits (read 2026-12-23)."
      },
      {
        "title": "Databento docs: timestamping guide",
        "url": "https://databento.com/docs/architecture/timestamping-guide",
        "why": "Hardware ts_recv under a microsecond against UTC; venue timestamps not guaranteed, some in milliseconds (read 2026-12-23)."
      },
      {
        "title": "Databento docs: live API reference",
        "url": "https://databento.com/docs/api-live",
        "why": "Sessions per dataset, intraday replay within 24 hours, MBO snapshots, session and connection limits, slow readers (read 2026-12-23)."
      },
      {
        "title": "Databento docs: historical API errors and rate limits",
        "url": "https://databento.com/docs/api-historical/basics/errors",
        "why": "HTTP status codes 206, 401 to 404, 429 and 5xx; rate limits per team with Retry-After (read 2026-12-23)."
      },
      {
        "title": "Databento docs: metadata.get_dataset_condition",
        "url": "https://databento.com/docs/api-historical/metadata/metadata-get-dataset-condition",
        "why": "available, degraded, pending and missing (read 2026-12-23)."
      },
      {
        "title": "Databento: Technical Support Engineer (L1) posting",
        "url": "https://job-boards.greenhouse.io/databento/jobs/7676362",
        "why": "First contact for API use, onboarding, authentication, integration and billing; market data familiarity preferred (saved 2026-12-23)."
      },
      {
        "title": "Databento docs: OHLCV schema",
        "url": "https://databento.com/docs/schemas/ohlcv",
        "why": "Daily bars follow UTC dates and can differ from official settlement prices (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-mk-symbols",
    "title": "Symbols in practice: raw symbols, parents, continuous contracts and instrument IDs",
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "topics": [
      "crypto",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Turn what a customer types, such as ES or ESH7, into the right request, and explain why a symbol returns nothing or the wrong contract.",
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How do symbols work in Databento's data, and why do most no-data tickets happen?",
        "p": "Databento accepts four symbol types, chosen by the stype_in field: the venue's raw symbol (ESH7), a numeric instrument ID, a parent for a whole product (ES.FUT) and a continuous symbol that follows a rule (ES.c.0). Most no-data tickets are a symbol of the wrong type, a contract outside its listed dates, or an instrument ID from another day. The free symbology.resolve call shows what each symbol mapped to on each date.",
        "tier": "more",
        "part": "short"
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "A CME future's raw symbol is product, month code and year, so ESH7 is the E-mini S&P 500 (ES) for March 2027, and some newer listings use two-digit years such as NGN25.",
          "ES.FUT asks for every ES future and futures spread, while ES.c.0, ES.n.0 and ES.v.0 pick one contract a day by nearest expiry, or by the previous day's open interest or volume, with prices not adjusted at rolls.",
          "An instrument ID is unique only within a day and some publishers remap IDs daily, so map IDs to symbols per date.",
          "A product is the parent, an instrument is one tradable contract or share, and a listing is an instrument on one venue, so AAPL on Nasdaq and on NYSE Arca are two listings.",
          "A dataset ID names the venue and feed, such as GLBX.MDP3 for CME Globex, so ask for each instrument in the dataset that carries it."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**A customer asks for ES and gets nothing. Why?** ES is not a raw symbol on CME. Ask for ES.FUT with stype_in parent, a contract such as ESH7 with raw_symbol, or ES.c.0 with stype_in continuous.",
          "**Why did ESZ6 stop returning data?** Its trading ended on 2026-12-18, the third Friday of December, by CME's rule. Later dates need the next contract, ESH7, or a continuous symbol.",
          "**How do I see what a symbol mapped to?** Call symbology.resolve with the symbols, stype_in, stype_out and dates; it is free. Status 0 is OK, 1 is partly resolved, 2 is not found.",
          "**How do I get every contract's expiry?** Request the definition schema for the parent, such as ES.FUT. Each record gives the expiration, the tick size and, for options, the strike.",
          "**Why does a continuous series jump at a roll?** ES.c.0 switches from one contract to the next, and the old prices are not adjusted, so the price gap between the two contracts shows as a jump."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: one request with ES.c.0 and ESH7 together. Right: a request has a single stype_in, so the continuous and the raw symbol cannot both resolve. Split them by symbol type."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"ES.c.0 is one price series.\" Right: it is a rule that picks a contract each day. The prices are that contract's, not adjusted, so a strategy tested on it sees a false jump at every roll."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: treating a 206 answer as success. Right: 206 means some symbols did not resolve. Tell the customer which ones and why, such as dates before the contract was listed."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: asking a futures dataset for a stock. Right: each dataset carries one venue's feed: CME futures in GLBX.MDP3, Nasdaq stocks in XNAS.ITCH, US equity options in OPRA.PILLAR."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "Symbology is the mapping between the names people use and the IDs in the data; the subject \"Employer market: Databento\" defines it. In practice there are four symbol types (stype): raw_symbol, the venue's own name; instrument_id, the number in every record; parent, a whole product such as ES.FUT or ES.OPT; and continuous, a rule such as ES.c.0. A futures contract is an agreement to buy or sell at a set date, so a product has one contract per delivery month, and the front month is the nearest. CME's month codes run F, G, H, J, K, M, N, Q, U, V, X, Z for January to December. An option gives the right, not the duty, to buy (a call) or sell (a put) at a set strike price, so one product can have thousands of instruments."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "The Databento card's practice case begins with a symbol that returns nothing, and the docs FAQ lists product versus instrument versus listing among the questions customers ask. A first-line engineer who can resolve a symbol, explain an expiry and name the right symbol type closes these tickets without escalating them."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "Read the request: dataset, schema, symbols, stype_in, start and end.",
          "Check the form: is each symbol a raw symbol, a parent, a continuous symbol or an ID, and does stype_in match it?",
          "Run symbology.resolve for the same symbols and dates, and read the status and the mapping for each date.",
          "Check the dates against the contract's life: was it listed yet, or already expired? The definition schema gives the expiration.",
          "Check the dataset: does it carry that venue and asset class, and is its condition available for those dates?",
          "Reply with the corrected request and the reason, and suggest a docs fix if the same mistake keeps coming back."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example",
        "tier": "less",
        "table": {
          "head": [
            "Request for ES trades on 2026-12-21",
            "What happens",
            "Fix"
          ],
          "rows": [
            [
              "ES, stype_in raw_symbol",
              "No data, or an error: ES is not a CME raw symbol",
              "ES.FUT with stype_in parent, or ESH7"
            ],
            [
              "ESZ6, raw_symbol",
              "Nothing: ESZ6 stopped trading on 2026-12-18, the third Friday of December",
              "ESH7, the next contract"
            ],
            [
              "ES.c.0, raw_symbol",
              "No data, or an error: the wrong symbol type",
              "stype_in continuous"
            ],
            [
              "ES.c.0, continuous",
              "Trades of ESH7, the nearest expiry that day",
              "None needed"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Mixing symbol types in one request.",
          "Forgetting expiries and rolls when a date range spans months.",
          "Treating ES.c.0 as one contract, or its prices as adjusted.",
          "Keying stored data by instrument ID alone.",
          "Guessing a raw symbol instead of resolving it: some products use two-digit years.",
          "Asking a futures dataset for options or stocks."
        ]
      },
      {
        "h": "Deep dive: more follow-up questions",
        "ul": [
          "**What is open interest?** The number of contracts still open, not yet closed out or delivered. ES.n.0 picks the contract that had the most at the previous day's close.",
          "**Which ES contract trades the most?** Pull ohlcv-1d for ES.FUT and sort by volume, or let ES.v.0 pick it from the previous day's volume."
        ],
        "tier": "less",
        "part": "deep"
      },
      {
        "part": "deep",
        "h": "Deep dive: the four symbol types",
        "tier": "less",
        "table": {
          "head": [
            "stype",
            "Example",
            "Means"
          ],
          "rows": [
            [
              "raw_symbol",
              "ESH7",
              "One contract, by the venue's own name"
            ],
            [
              "instrument_id",
              "The number in every record",
              "One instrument, on one day"
            ],
            [
              "parent",
              "ES.FUT, ES.OPT",
              "Every future, or every option, of a product, spreads included"
            ],
            [
              "continuous",
              "ES.c.0, ES.n.0, ES.v.0",
              "The contract a rule picks each day: by expiry, or by the previous day's open interest or volume; rank 1, 2 and up are the next ones"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "What do the H and the 7 in ESH7 mean?",
        "a": "H is the month code for March, and 7 is the year, 2027."
      },
      {
        "q": "Which stype_in does ES.c.0 need, and which contract does it pick?",
        "a": "stype_in continuous. Each day it picks the ES contract with the nearest expiry."
      },
      {
        "q": "A symbology.resolve call returns status 1. What does that mean, and what do you tell the customer?",
        "a": "Some symbols, or some dates, did not resolve. Read the partial and not_found lists, then give the reason, such as dates before a contract was listed."
      }
    ],
    "sources": [
      {
        "title": "Databento docs: symbology",
        "url": "https://databento.com/docs/conventions/symbology",
        "why": "The symbol types, parent and continuous formats, unadjusted continuous prices, daily remapping and reuse, symbology.resolve and its status codes (read 2026-12-23)."
      },
      {
        "title": "Databento FAQ: instruments and products",
        "url": "https://databento.com/docs/faqs/instruments-and-products",
        "why": "Product, instrument and listing, with examples (read 2026-12-23)."
      },
      {
        "title": "Databento docs: venues and datasets",
        "url": "https://databento.com/docs/datasets",
        "why": "Dataset IDs such as GLBX.MDP3, XNAS.ITCH and OPRA.PILLAR (read 2026-12-23)."
      },
      {
        "title": "Databento docs: GLBX.MDP3 dataset",
        "url": "https://databento.com/docs/datasets/glbx-mdp3",
        "why": "CME raw symbol format, one-digit and two-digit years (read 2026-12-23)."
      },
      {
        "title": "Databento docs: futures introduction",
        "url": "https://databento.com/docs/examples/futures/futures-introduction",
        "why": "Definitions give expirations, parent symbols fetch all expiries, continuous symbols, ranking contracts by daily volume (read 2026-12-23)."
      },
      {
        "title": "CME Group: E-mini S&P 500 futures contract specs",
        "url": "https://www.cmegroup.com/markets/equities/sp/e-mini-sandp500.contractSpecs.html",
        "why": "Trading terminates at 9:30 a.m. ET on the third Friday of the contract month, so ESZ6 stopped trading on 2026-12-18, the third Friday of December 2026 (the page timed out for automated reads on 2026-12-23; the rule was checked in a browser that day)."
      },
      {
        "title": "CFTC glossary",
        "url": "https://www.cftc.gov/LearnAndProtect/AdvisoriesAndArticles/CFTCGlossary/index.htm",
        "why": "Futures contract, delivery month, front month, open interest, option, put, strike price (read 2026-12-23)."
      },
      {
        "title": "Databento docs: historical API errors",
        "url": "https://databento.com/docs/api-historical/basics/errors",
        "why": "206 when symbols resolve only in part; 404 for a symbol that does not exist (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-ctv-vast",
    "title": "VAST video ads: the response, the events, and what replaced VPAID",
    "roles": [
      "analyst",
      "support",
      "data-ai"
    ],
    "imp": {
      "analyst": "more",
      "support": "more",
      "data-ai": "less"
    },
    "topics": [
      "ctv",
      "industry"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Read a VAST response, name its tracking events in order, and say what SIMID, Open Measurement and VMAP do now that VPAID is deprecated.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "What is VAST, and what should a video player do with it during an ad?",
        "tier": "more",
        "p": "VAST (Video Ad Serving Template) is the IAB Tech Lab XML that tells a video player which file to play and which URLs to call as the ad plays. The player calls every impression URL when the ad starts to show, then start, firstQuartile, midpoint, thirdQuartile and complete, each once. VPAID, the old way to run ad code in the player, is deprecated: SIMID now runs interactive ads, and Open Measurement runs verification."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "Each tracking element is a URL the player must call at the right moment, and ad servers and measurement vendors count those calls for billing, so a missing or doubled call costs someone money.",
          "Quartiles measure play, not clock time: firstQuartile means the ad played continuously for 25 percent of its length at normal speed, midpoint 50, thirdQuartile 75, and complete 100.",
          "With a chain of Wrappers, the player calls the impression URLs of the InLine ad and of every Wrapper before it at the same moment; a delay between them makes the ad servers' counts differ.",
          "SIMID (Secure Interactive Media Interface Definition) runs the interactive layer in a sandboxed frame and Open Measurement lets verification vendors measure viewability, but unlike VPAID neither one plays the video.",
          "VMAP (Video Multiple Ad Playlist) is a separate XML that says where the breaks go (start, a time such as 00:10:00, a percent, or end) and which VAST to fetch for each."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**Is creativeView the same as an impression?** No. The impression means at least part of the ad was shown; creativeView means one creative part of the ad was viewed, and VAST warns not to confuse them.",
          "**What does the player do with the reply to a tracking call?** Nothing. VAST only requires that the call is sent; the reply is usually a 200 with a 1x1 image, and the count lives in the vendor's report.",
          "**Three ads play in one pod. How many impressions count?** Three, one per ad. Each Ad in the pod has its own Impression URLs and events, called when that ad starts.",
          "**What is UniversalAdId for?** The creative's ID in a registry such as Ad-ID, the same in every ad server, so systems can follow one creative and a stitcher can cache its transcode.",
          "**What did VAST 4.4.1 change on 2026-12-17?** Only the schema: an optional HTMLResource lets the SIMID creative's HTML travel inline in the response. Responses still declare version 4.4, and the specification is unchanged."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"Start fired, so the impression counted.\" They are separate URLs. Each Wrapper in the chain adds its own impression URL, and all must be called together; if one is missed, that ad server counts fewer impressions."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"VPAID makes TV ads interactive.\" VPAID is deprecated: VAST 4.1 (2018) began retiring it and VAST 4.2 (2019) added SIMID instead. Interactive ads use SIMID; verification uses Open Measurement scripts under AdVerifications."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"Midpoint fires 15 seconds after start.\" Quartiles count play time at normal speed. If a 30-second ad buffers for 4 seconds, midpoint fires at 15 seconds of play, about 19 seconds after start."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "A VAST response is one XML document. Its root, VAST, gives the version, such as 4.2. Inside sit one or more Ad elements. An Ad holds either an InLine, the ad itself, or a Wrapper, which points to another ad server through VASTAdTagURI. An InLine carries AdSystem (who served it), AdTitle, AdServingId (an ID for this one serving), one or more Impression URLs, an Error URL, and Creatives. A Linear creative (a video ad that takes over the screen) holds its Duration, TrackingEvents, VideoClicks and MediaFiles: one MediaFile per encoding (type, size, bitrate) and, since VAST 4, a Mezzanine source file for stitching servers and an InteractiveCreativeFile for SIMID. AdVerifications lists the Open Measurement scripts. The subject \"Ad tech: the auction, the impression and two counts that disagree\" explains InLine against Wrapper and the error codes; this text adds the events, the newer files and what replaced VPAID."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Testlio's Measurement Operations posting asks for checks of analytics and measurement across web, mobile and connected TV, and Testlio sells checks of video and ad tracking. Its stakeholder round can ask for the expected order of video events, and a call that fires twice or out of order is exactly the defect you would file. OpenX's Support Engineer II posting lists familiarity with OpenRTB, video standards (VAST) and CTV integrations as a plus, and the role supports partners across web, mobile, video and CTV, so a ticket can start with a VAST response that will not play. Comcast's FreeWheel sells ad platforms built on premium video, and its data engineer posting centers on streaming pipelines, which at such a company carry ad events like these. Checking analytics events in general (names, parameters, spelling) is its own topic; this text covers only the ad events."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "The app or its ad library builds the ad request URL and fills its macros, such as [TIMESTAMP], [CACHEBUSTING], the device ad ID and the app bundle.",
          "The ad server answers with VAST. If it is a Wrapper, the player follows VASTAdTagURI to the next server and keeps that Wrapper's tracking URLs. VAST 4 requires players to accept only five Wrappers; past that, a player may stop and report error 302.",
          "The player picks a MediaFile it can play: the right type, size and bitrate for the device and the network.",
          "When the ad starts to show, the player calls all Impression URLs (the InLine's and every Wrapper's) at once, and start.",
          "As play passes 25, 50 and 75 percent of the Duration, it calls firstQuartile, midpoint and thirdQuartile, then complete at the end. Pause, resume, mute, unmute and skip fire only when the viewer does them.",
          "If anything fails, it calls the Error URL with [ERRORCODE] replaced by the code, such as 401 (file not found) or 405 (file found but could not play), and moves to the next ad.",
          "If AdVerifications is present and the player supports Open Measurement, the verification scripts run beside the video and report viewability to their vendors."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example",
        "tier": "less",
        "code": "<VAST version=\"4.2\" xmlns=\"http://www.iab.com/VAST\">\n  <Ad id=\"20001\">\n    <InLine>\n      <AdSystem>ExampleAdServer</AdSystem>\n      <Error><![CDATA[https://ads.example.com/err?code=[ERRORCODE]]]></Error>\n      <Impression><![CDATA[https://ads.example.com/imp?cb=[CACHEBUSTING]]]></Impression>\n      <AdServingId>a8f3c2</AdServingId>\n      <AdTitle>Spring sale 30s</AdTitle>\n      <Creatives>\n        <Creative id=\"5480\">\n          <Linear>\n            <TrackingEvents>\n              <Tracking event=\"start\"><![CDATA[https://ads.example.com/t?e=start]]></Tracking>\n              <Tracking event=\"firstQuartile\"><![CDATA[https://ads.example.com/t?e=q1]]></Tracking>\n              <Tracking event=\"midpoint\"><![CDATA[https://ads.example.com/t?e=mid]]></Tracking>\n              <Tracking event=\"thirdQuartile\"><![CDATA[https://ads.example.com/t?e=q3]]></Tracking>\n              <Tracking event=\"complete\"><![CDATA[https://ads.example.com/t?e=done]]></Tracking>\n            </TrackingEvents>\n            <Duration>00:00:30</Duration>\n            <MediaFiles>\n              <MediaFile delivery=\"progressive\" type=\"video/mp4\" width=\"1920\" height=\"1080\"><![CDATA[https://cdn.example.com/spring_1080.mp4]]></MediaFile>\n              <MediaFile delivery=\"progressive\" type=\"video/mp4\" width=\"1280\" height=\"720\"><![CDATA[https://cdn.example.com/spring_720.mp4]]></MediaFile>\n              <MediaFile delivery=\"progressive\" type=\"video/mp4\" width=\"640\" height=\"360\"><![CDATA[https://cdn.example.com/spring_360.mp4]]></MediaFile>\n            </MediaFiles>\n          </Linear>\n          <UniversalAdId idRegistry=\"ad-id.org\">EXMP1234000H</UniversalAdId>\n        </Creative>\n      </Creatives>\n    </InLine>\n  </Ad>\n</VAST>"
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Calling the impression URLs one after another, or only the first one: VAST asks for all of them at the same time, or the ad servers disagree.",
          "Firing quartiles by the clock instead of by play time, so a buffering ad reports midpoint too early.",
          "Firing start or complete again after a replay, a return from the home screen or the remote's back button, which doubles counts that advertisers pay for.",
          "Not calling the Error URL when an ad fails, so the failure looks like a normal no-show. Send the code.",
          "Leaving a macro unreplaced: a literal [TIMESTAMP] or [CACHEBUSTING] in the call means the player skipped the step, and caches may merge repeated calls.",
          "Reading a 200 reply as proof that the event counted: the reply only acknowledges the call."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**Why does a response carry an Impression of about:blank?** It is the placeholder when there is nothing to track, and VAST says the player should not call it.",
          "**What is AdServingId?** A required ID for one serving of the ad, added in VAST 4.1, so every system in the chain can compare data about the same impression."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: the events of that ad, in time order",
        "tier": "less",
        "table": {
          "head": [
            "Play time",
            "Call",
            "What it means"
          ],
          "rows": [
            [
              "0 s",
              "Impression, then start",
              "The ad started to show and play"
            ],
            [
              "7.5 s",
              "firstQuartile",
              "25 percent played at normal speed"
            ],
            [
              "15 s",
              "midpoint",
              "50 percent"
            ],
            [
              "22.5 s",
              "thirdQuartile",
              "75 percent"
            ],
            [
              "30 s",
              "complete",
              "100 percent; no later call for this play"
            ],
            [
              "Any time",
              "pause, resume, mute, skip",
              "Only when the viewer does it"
            ],
            [
              "On failure",
              "Error, with a code",
              "Instead of the events still to come"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: what each VAST 4 release added",
        "tier": "less",
        "table": {
          "head": [
            "Version",
            "Published",
            "What it added"
          ],
          "rows": [
            [
              "4.0",
              "January 2016",
              "Separate video and interactive files, the Mezzanine file for stitching, UniversalAdId, AdVerifications"
            ],
            [
              "4.1",
              "2018",
              "AdServingId, first steps to retire VPAID, audio ads merged in, ad request macros, the loaded event"
            ],
            [
              "4.2",
              "2019",
              "SIMID support (error 902), several UniversalAdId values, error 206 for a shortened live break"
            ],
            [
              "4.3",
              "December 2022",
              "Macros moved to a registry on GitHub; inline data for the interactive file"
            ],
            [
              "4.4",
              "July 17, 2026",
              "CTV formats as NonLinear ads (pause, screensaver, overlay, squeezeback, in-scene), AdCOM signals, a QR code extension"
            ],
            [
              "4.4.1",
              "December 17, 2026",
              "Schema only: inline SIMID HTML allowed; responses still say 4.4"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: SIMID, Open Measurement and VMAP side by side",
        "tier": "less",
        "table": {
          "head": [
            "Standard",
            "What it does",
            "Where VAST names it"
          ],
          "rows": [
            [
              "SIMID 1.2",
              "Interactive layer in a sandboxed frame; the player keeps control of the video",
              "InteractiveCreativeFile with apiFramework SIMID"
            ],
            [
              "Open Measurement (OM SDK)",
              "Verification vendors' scripts measure viewability and check delivery",
              "AdVerifications, one Verification per vendor"
            ],
            [
              "VMAP 1.0.1",
              "Schedules the breaks: time, type, which VAST to fetch",
              "A separate playlist that points to or holds VAST"
            ],
            [
              "VPAID (deprecated)",
              "Ad code that also ran the video",
              "MediaFile with apiFramework VPAID; error 901"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "What must happen to the impression URLs of an InLine ad and of the Wrappers that led to it?",
        "a": "The player calls all of them at the same moment, when the ad starts to show, so every ad server counts the same impression."
      },
      {
        "q": "When does each quartile event fire for a linear ad?",
        "a": "After 25, 50 and 75 percent of the ad has played continuously at normal speed, so buffering and pauses delay them; complete fires at 100 percent."
      },
      {
        "q": "What replaced VPAID, and for which two jobs?",
        "a": "SIMID for interactive ads, which run in a sandboxed frame while the player keeps the video, and Open Measurement for verification such as viewability."
      }
    ],
    "sources": [
      {
        "title": "IAB Tech Lab: VAST",
        "url": "https://iabtechlab.com/standards/vast/",
        "why": "Versions and dates, and the move from VPAID to SIMID and Open Measurement (read 2026-12-23; page updated 2026-12-17)."
      },
      {
        "title": "IAB Tech Lab: VAST 4.4 specification",
        "url": "https://github.com/InteractiveAdvertisingBureau/VAST4.x/blob/main/4.4.md",
        "why": "Tracking event definitions, impressions called together, about:blank, the five-Wrapper limit, creativeView against impression, error codes (read 2026-12-23)."
      },
      {
        "title": "IAB Tech Lab: VAST 4.x release notes",
        "url": "https://github.com/InteractiveAdvertisingBureau/vast/blob/master/VAST_4.x_release_notes.md",
        "why": "VAST 4.4 published July 17, 2026; 4.4.1 a schema-only update of December 17, 2026; what 4.1 to 4.3 added (read 2026-12-23)."
      },
      {
        "title": "IAB Tech Lab: VAST 4.x macros",
        "url": "https://github.com/InteractiveAdvertisingBureau/vast/blob/master/VAST_4.x_macros.md",
        "why": "TIMESTAMP, CACHEBUSTING, ERRORCODE and the device macros (read 2026-12-23)."
      },
      {
        "title": "IAB Tech Lab: VAST CTV Addendum 2024",
        "url": "https://github.com/InteractiveAdvertisingBureau/vast/blob/master/VAST_CTV_Addendum_2024.md",
        "why": "VAST 4.2 deprecated VPAID; UniversalAdId, Open Measurement and SIMID guidance for CTV (read 2026-12-23)."
      },
      {
        "title": "IAB Tech Lab: SIMID",
        "url": "https://iabtechlab.com/standards/simid/",
        "why": "The sandboxed interactive layer and version 1.2 (read 2026-12-23; page updated 2024-01-03)."
      },
      {
        "title": "IAB Tech Lab: Open Measurement SDK",
        "url": "https://iabtechlab.com/standards/open-measurement-sdk/",
        "why": "Verification for CTV, mobile and web video, with a November 2026 release for CTV ad formats (read 2026-12-23; page updated 2026-11-10)."
      },
      {
        "title": "IAB Tech Lab: VMAP",
        "url": "https://iabtechlab.com/standards-old/video-multiple-ad-playlist-vmap/",
        "why": "The ad break playlist, version 1.0.1, and its schema on GitHub (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-ctv-pods",
    "title": "TV ad breaks: pods in OpenRTB 2.6, server-side insertion and device signals",
    "roles": [
      "support",
      "analyst",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "analyst": "less",
      "data-ai": "less"
    },
    "topics": [
      "ctv",
      "industry"
    ],
    "order": 96,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Explain how an exchange sells a whole TV ad break, what server-side ad insertion changes for counting and tracking, and which device and seller checks a CTV request carries.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "How is a connected TV ad break sold and delivered?",
        "tier": "more",
        "p": "On TV, ads play in breaks, and OpenRTB 2.6 lets an exchange sell a whole break as an ad pod: fixed slots, a total number of seconds to fill, or both. With server-side ad insertion (SSAI), a server stitches the ads into the stream, so tracking calls may come from the server, not the TV. The request also carries the device's ad ID, a limit tracking flag and the app's store details."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "Slots of one pod share a `podid`: a structured pod sends each slot as its own impression with a position (`slotinpod`), and a dynamic pod sends a total time (`poddur`), a most-ads count (`maxseq`) and a floor per second (`mincpmpersec`).",
          "Live TV breaks need exact lengths, so a request can list the allowed durations in `rqddurs`, such as 15 and 30 seconds, instead of a minimum and a maximum.",
          "`imp.ssai` tells buyers who stitches and who tracks: 0 unknown, 1 all on the device, 2 stitched on the server but tracked by the device, 3 all on the server.",
          "A stitching server must forward the viewer's address and device in the X-Device-IP and X-Device-User-Agent headers; without them every call comes from a few server addresses and looks like invalid traffic.",
          "app-ads.txt covers CTV app stores too: the store listing names the developer's website, where buyers read which sellers may sell the app's ads."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**Who decides which ads fill a dynamic pod?** The seller builds the final pod: it may take none to all of a buyer's bids, mix buyers, and remove repeats by advertiser, category or creative (`poddedupe`).",
          "**What does `slotinpod` mean in a bid?** The bid is eligible only for that position, such as first or last; in a request, the field marks a slot position the seller can guarantee.",
          "**Why do SSAI counts differ from device counts?** A server may count an impression when it sends the stitched stream, while the IAB and Media Rating Council guidelines require counting started by the client.",
          "**What is a mezzanine file?** The high-quality source video, added in VAST 4. The stitcher transcodes it to match the stream; a creative not yet transcoded is skipped with error 407.",
          "**What is RIDA, and what if the viewer limits tracking?** Roku's resettable ID for advertising, sent with the limit flag on ad requests; when tracking is limited, Roku gives a temporary ID that expires after 30 days."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"With SSAI the device never calls anything.\" Many setups stitch on the server but fire beacons from the device (`imp.ssai` 2), and Roku requires its ad framework to fire beacons on the device even with SSAI."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"A dynamic pod is several ad requests.\" It is one request for one break, with a total time, a most-ads count and a floor per second; the seller then assembles the pod from the bids."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "less",
        "trap": "Wrong: treating an ID type as free text. Google Ad Manager's ID types are case-sensitive, such as `rida` for Roku and `tvOS` for Apple TV; a wrong case can leave the ID unrecognized."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "A TV ad break works like a commercial break on cable: several ads in a row. OpenRTB, the IAB standard for bid requests, added pod bidding in version 2.6. A structured pod is a set of fixed slots, each sent as its own impression with the same `podid` and a position, `slotinpod`: 1 first, -1 last, 2 first or last, 0 any. A dynamic pod is one impression that says how many seconds to fill and how many ads at most. A hybrid pod mixes both. Server-side ad insertion is a way to deliver the ads: instead of the player pausing the show and fetching each ad, a stitching server cuts the ads into the stream itself, so even a simple TV player shows them smoothly. The subject \"Ad tech: the auction, the impression and two counts that disagree\" explains ads.txt itself."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "OpenX's Support Engineer II posting lists familiarity with OpenRTB, video standards (VAST) and CTV integrations as a plus. A CTV ticket at an exchange is often a pod that fills badly or a count that differs between the stitcher and the buyer. Comcast's FreeWheel sells ad platforms built on premium video, and its data engineer posting is about streaming pipelines that would carry these pod and impression events. For Testlio, knowing the SSAI mode tells you where the beacons should come from before you report one missing."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "The TV app starts a session with the stitching server and gets the stream's playlist (an HLS or DASH manifest) from it.",
          "At a break marker, the stitcher asks the ad server or exchange for ads and forwards X-Device-IP, X-Device-User-Agent and the device ad ID; for programmatic demand this is one OpenRTB request with the pod fields.",
          "Buyers bid, the seller builds the pod, and the ad server returns VAST with the ads in order by their sequence attribute.",
          "The stitcher fetches each ad's mezzanine file or best MediaFile, transcodes it to the stream's format once, and caches it by UniversalAdId.",
          "It rewrites the playlist so the ad segments sit where the break was; the player just plays.",
          "Tracking happens one of two ways: the server calls the beacons as it delivers the ad segments, or it hands the device a list of beacons with times and the device calls them as it plays.",
          "Verification with Open Measurement needs code on the device, so tracking from the server alone limits what third parties can measure."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example",
        "tier": "less",
        "code": "{\n  \"imp\": [{\n    \"id\": \"1\",\n    \"video\": {\n      \"mimes\": [\"video/mp4\"],\n      \"w\": 1920, \"h\": 1080,\n      \"plcmt\": 1,\n      \"podid\": \"break-2\",\n      \"podseq\": 0,\n      \"poddur\": 120,\n      \"maxseq\": 4,\n      \"rqddurs\": [15, 30],\n      \"mincpmpersec\": 0.5\n    },\n    \"ssai\": 2\n  }],\n  \"app\": { \"bundle\": \"com.example.tvapp\", \"content\": { \"livestream\": 1 } },\n  \"device\": { \"devicetype\": 3, \"ifa\": \"00000000-1111-2222-3333-444444444444\", \"lmt\": 0 }\n}\n\ndevicetype 3 is a connected TV in AdCOM; plcmt 1 is instream.\nFloor for a 30-second ad: 0.50 x 30 = 15.00 CPM\nFloor for a 15-second ad: 0.50 x 15 = 7.50 CPM\nFilling 120 seconds with at most 4 ads:\n  30 + 30 + 30 + 30 = 120 seconds, full\n  30 + 30 + 30 + 15 = 105 seconds, 15 left for a promo"
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Counting a pod as one impression: each ad in it has its own impression and events.",
          "Sending the old `sequence` field: OpenRTB 2.6 replaced it with `slotinpod`.",
          "A stitcher that drops X-Device-IP and X-Device-User-Agent, so verification vendors see a few server addresses and filter the traffic as invalid.",
          "Mixing up the app bundle and the store ID: CTV stores use their own IDs, and app-ads.txt checks follow the store listing, so a wrong one makes the seller look unauthorized.",
          "Playing the same advertiser twice in one break: the request can say how the seller removes repeats (`poddedupe`, still provisional: by advertiser domain, content category, creative ID or video file)."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**Does a Chromecast have its own ad ID?** No. Google Ad Manager says to send the ID of the phone or computer that casts.",
          "**What does `content.livestream` tell a buyer?** 1 means a scheduled broadcast (linear TV), 0 means video the viewer started, such as video on demand; scheduled breaks are where exact durations in `rqddurs` matter most."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: device ad IDs by platform",
        "tier": "less",
        "table": {
          "head": [
            "Platform",
            "Ad ID",
            "Ad Manager ID type",
            "Note"
          ],
          "rows": [
            [
              "Roku",
              "RIDA",
              "rida",
              "Temporary ID for 30 days when tracking is limited"
            ],
            [
              "Amazon Fire TV",
              "AFAI",
              "afai",
              "Amazon's advertising ID"
            ],
            [
              "Apple TV",
              "IDFA",
              "tvOS",
              "Mind the case"
            ],
            [
              "Samsung, LG, Vizio",
              "TIFA, LGUDID, VIDA",
              "tifa, lgudid, vida",
              "The TV makers' own IDs"
            ],
            [
              "Chromecast",
              "None of its own",
              "The casting device's type",
              "Send the phone's or computer's ID"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "How does a structured pod differ from a dynamic pod in an OpenRTB 2.6 request?",
        "a": "A structured pod sends each fixed slot as its own impression; a dynamic pod is one impression with a total time, a most-ads count and a floor per second."
      },
      {
        "q": "What does an `imp.ssai` value of 2 tell a buyer?",
        "a": "The ads are stitched into the stream on the server, but the device fires the tracking calls."
      },
      {
        "q": "Why must a stitching server forward X-Device-IP and X-Device-User-Agent?",
        "a": "So ad servers and verification vendors see the viewer's real address and device; without them, calls come from a few server addresses and look like invalid traffic."
      }
    ],
    "sources": [
      {
        "title": "IAB Tech Lab: OpenRTB 2.6 specification",
        "url": "https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md",
        "why": "Pod fields (podid, podseq, slotinpod, poddur, maxseq, rqddurs, mincpmpersec, poddedupe), imp.ssai, content.livestream, sequence deprecated (read 2026-12-23)."
      },
      {
        "title": "IAB Tech Lab: OpenRTB 2.x implementation guide",
        "url": "https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/implementation.md",
        "why": "Structured, dynamic and hybrid pods; the seller builds the final pod (read 2026-12-23)."
      },
      {
        "title": "IAB Tech Lab: AdCOM 1.0",
        "url": "https://github.com/InteractiveAdvertisingBureau/AdCOM/blob/main/AdCOM%20v1.0%20FINAL.md",
        "why": "Lists for slot position in a pod, pod sequence and device type 3, connected TV (read 2026-12-23)."
      },
      {
        "title": "IAB Tech Lab: VAST 4.4 specification",
        "url": "https://github.com/InteractiveAdvertisingBureau/VAST4.x/blob/main/4.4.md",
        "why": "SSAI: mezzanine transcoding and error 407, the X-Device headers, counting started by the client (read 2026-12-23)."
      },
      {
        "title": "Google Ad Manager Help: device IDs for CTV",
        "url": "https://support.google.com/admanager/answer/6238701",
        "why": "Case-sensitive ID types per platform; Chromecast sends the casting device's ID (read 2026-12-23; undated)."
      },
      {
        "title": "Roku: ad requirements",
        "url": "https://developer.roku.com/dev/docs/ad-requirements",
        "why": "Beacons fired on the device through Roku's ad framework, also for SSAI; RIDA and the limit flag; the 30-day temporary ID (read 2026-12-23)."
      },
      {
        "title": "IAB Tech Lab: app-ads.txt specification",
        "url": "https://github.com/InteractiveAdvertisingBureau/Supply-Chain-Validation/blob/main/app-ads.txt.md",
        "why": "Mobile and CTV app stores, store listing tags, how buyers crawl app-ads.txt (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-ctv-test",
    "title": "Testing ads on Roku, Fire TV, Apple TV and Chromecast",
    "roles": [
      "analyst",
      "support"
    ],
    "imp": {
      "analyst": "more",
      "support": "more"
    },
    "topics": [
      "ctv",
      "industry"
    ],
    "order": 97,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Get a test build onto each TV device, see its ad calls, and check the request, the response and the beacons in order.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "How would you test a TV app's ad events on Roku, Fire TV, Apple TV and Chromecast?",
        "tier": "more",
        "p": "Each platform has its own way in: Roku sideloads in developer mode, Fire TV uses ADB (Android Debug Bridge), Apple TV pairs with Xcode, and a Chromecast receiver is debugged from Chrome. A proxy such as Charles reads HTTPS only where the app trusts its certificate; on a Roku, the ad framework's debug output is simpler. Then check the ad request, the VAST response, and the beacons in order with no repeats."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "Roku: turn on developer mode with a button sequence on the remote, then upload the app's zip in a browser at the TV's address; only one sideloaded app runs at a time.",
          "Fire TV with Fire OS: turn on ADB Debugging and Apps from Unknown Sources under Developer Options, then run `adb connect` with the TV's address and port 5555.",
          "Apple TV: pair it with Xcode's Device Hub on a Mac; Charles's guide adds a proxy through a configuration profile (supervised devices only) and a trusted root certificate.",
          "Chromecast: register the device's serial number and the receiver app in the Cast Developer Console under one account, cast to it, then open chrome://inspect, or the device's IP on port 9222, to get Chrome's developer tools on the receiver.",
          "Android apps, Fire OS included, trust a user-added certificate only if the app's network security config allows it, which usually only debug builds do; an app with certificate pinning normally refuses a proxy."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**The proxy shows the app's calls but no ad beacons. What next?** Check whether the stream uses SSAI with server-side tracking. If so, the beacons leave the stitcher, so ask for its beacon log and compare it with what played.",
          "**Where do you see a Roku app's ad calls?** In the debug console (port 8085), once the app turns on the ad framework's debug output, which logs each tracker. Whether it prints the ad XML is not confirmed.",
          "**The app pins its certificate and nothing decrypts. What do you do?** You cannot fix pinning from the device. Ask the app team for a test build that trusts the proxy, and note it in the test report.",
          "**What does a duplicate start look like?** Two start calls for one ad play, often after pause and resume, the Home button or a return from the background; file it with both timestamps.",
          "**How do you check every slot of a pod?** Play the whole break and look for one impression, one start and one complete per ad, in order, each with that ad's own IDs."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"With the Charles certificate on the TV you see everything.\" Android apps must opt in, usually debug builds; pinned apps normally refuse a proxy; Roku's guide needs your own certificate on the player and the server's key."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: reporting a missing beacon after watching only the proxy. With SSAI the server may fire it, and on Roku the ad framework sends it; find out the tracking mode first, then check the server log or debug console."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"The ad worked on my phone, so the TV app is fine.\" A TV app is a separate build with its own player and ad code; Roku even requires its own ad framework. Test each device."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "CTV ad testing checks that each ad break in a TV app plays and reports correctly: the ad request leaves with the right details, the VAST response parses, the right video plays, and the tracking calls (often called beacons) fire at the right moments, once each. It differs from phone testing in three ways: each platform has its own way to install a test build, a proxy works only on some of them, and the remote's buttons (pause, back, home) create their own events. Analytics tagging in general and Charles Proxy setup in depth are separate topics; this text covers what TV ad testing adds."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Testlio's Data Quality Analyst posting asks for checks of analytics and measurement across web, mobile and connected TV, with Charles Proxy, Postman and browser tools, and it asks candidates to bring a test device such as a Chromecast, iPhone or Android phone. Testlio's analytics testing page sells checks of video and ad tracking and geotargeted livestream ad tests, and a Testlio case study for a large broadcast media company covers more than 20 apps on Roku, Apple TV and mobile. The hiring manager round can follow an iPhone video event check with the same question on a Roku or Chromecast, so have an answer for each device. At OpenX, the role supports partners across web, mobile, video and CTV and reproduces issues with proxy tools such as Charles."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "Get the build on the device. Roku: press Home three times, Up twice, then Right, Left, Right, Left, Right on the remote, accept the license, set a password, and upload the zip at the TV's IP address as user rokudev. Fire OS: ADB. Fire TV devices with Vega OS: Amazon's Vega developer tools (Amazon announced Vega 2.0 on October 29, 2026). Apple TV: pair with Xcode, which shows Developer Settings on the TV, since tvOS has no Developer Mode. Chromecast: register the device and the receiver.",
          "Choose how to see the calls: a proxy where the app trusts it (a debug Fire OS build, or an Apple TV with Charles's profile and its root certificate set to full trust in Settings), the Roku debug console, Chrome's developer tools for a Chromecast receiver, or the device log (`adb logcat`, the Xcode console).",
          "Play to the break and capture the ad request. Check that the macros are replaced: time, cache buster, device ad ID and limit flag, app bundle, break position.",
          "Open the VAST response: count the Wrappers, check that a MediaFile fits the device, and note each Ad's sequence in a pod.",
          "Watch the beacons for each ad: the impressions together, then start, firstQuartile, midpoint, thirdQuartile and complete, each once and in order.",
          "Press the remote's buttons during an ad: pause, resume, back, home. Each should fire its own event or none, and never a second start.",
          "Force failures where the test plan allows: drop the network or block the video file, and check that the Error URL is called with a code.",
          "Write each defect with the device, OS and app versions, the call itself and its time."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example",
        "tier": "less",
        "table": {
          "head": [
            "Play time",
            "Call seen",
            "Result"
          ],
          "rows": [
            [
              "0.0 s",
              "3 impression calls (InLine and 2 Wrappers)",
              "Pass: all within a second"
            ],
            [
              "0.0 s",
              "start",
              "Pass"
            ],
            [
              "7.5 s",
              "firstQuartile",
              "Pass"
            ],
            [
              "15.0 s",
              "No call",
              "Defect: midpoint missing"
            ],
            [
              "22.5 s",
              "thirdQuartile",
              "Pass"
            ],
            [
              "30.0 s",
              "complete",
              "Pass"
            ],
            [
              "30.0 s",
              "complete again",
              "Defect: duplicate"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Testing only the first ad of a pod, so a broken second slot goes unseen.",
          "Skipping the remote's Home and Back buttons and the return from the background, where events most often repeat or drop.",
          "Not clearing state between runs: a frequency cap (a limit on how often one viewer sees an ad) or a cached response can mean no ad on the second run, which looks like a bug.",
          "Filing a defect without the call itself, its time, or the device and app versions.",
          "Calling a release build broken because nothing decrypts, when the build simply does not trust the proxy (since Android 7, apps trust user-added certificates only if they opt in); ask for a debug build first."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**What goes in the defect?** The device, OS and app version, the time, the full call URL or payload, the expected and actual result, and steps that reproduce it."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: the four devices side by side",
        "tier": "less",
        "table": {
          "head": [
            "Device",
            "Test build",
            "See the ad calls",
            "Proxy for HTTPS?"
          ],
          "rows": [
            [
              "Roku",
              "Developer mode, sideload a zip",
              "Debug console with the ad framework's debug output",
              "Not simply: Roku's guide captures on the network and decrypts with your own certificate authority and the server's key"
            ],
            [
              "Fire TV (Fire OS)",
              "ADB over the network",
              "A proxy the build trusts, or `adb logcat`",
              "Yes, for a debug build that trusts user certificates"
            ],
            [
              "Apple TV",
              "Pair with Xcode's Device Hub",
              "A proxy, or the Xcode console",
              "Yes, with a proxy profile (supervised devices only) and a trusted root"
            ],
            [
              "Chromecast",
              "Register the device and the receiver",
              "Chrome developer tools through chrome://inspect",
              "Not in Google's guide; use the developer tools"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "What does Roku's developer mode let a tester do, and what is its limit?",
        "a": "Sideload a test build: upload the app's zip in a browser at the TV's address as user rokudev. Only one sideloaded app runs at a time."
      },
      {
        "q": "How do you reach Chrome's developer tools on a Chromecast receiver?",
        "a": "Register the device's serial number and the receiver app under one Cast developer account, cast to it, then open chrome://inspect or the device's address on port 9222."
      },
      {
        "q": "Which remote buttons should you press during an ad, and what should happen?",
        "a": "Pause, resume, back and home. Each should fire its own event or none, and never a second start or complete."
      }
    ],
    "sources": [
      {
        "title": "Roku: developer setup",
        "url": "https://developer.roku.com/dev/docs/developer-setup",
        "why": "The remote sequence for developer mode, the rokudev user, one sideloaded app at a time (read 2026-12-23)."
      },
      {
        "title": "Roku: capturing and decrypting SSL packets",
        "url": "https://developer.roku.com/dev/docs/capturing-and-decrypting-ssl-packets",
        "why": "Roku's capture methods work on the network (a DD-WRT router, Wireshark, Charles listed as optional), and decryption needs your own certificate authority and the server's private key (read 2026-12-23; page updated about September 2026)."
      },
      {
        "title": "Roku: certification tests",
        "url": "https://developer.roku.com/dev/docs/cert-tests",
        "why": "Ad framework debug mode in the debug console, which shows the tracker calls (read 2026-12-23)."
      },
      {
        "title": "Amazon: connect to Fire TV through ADB",
        "url": "https://developer.amazon.com/docs/fire-tv/connecting-adb-to-device.html",
        "why": "Developer Options, ADB Debugging, Apps from Unknown Sources, adb connect on port 5555 (read 2026-12-23; page dated 2022-06-28)."
      },
      {
        "title": "Amazon: Vega 2.0 general availability",
        "url": "https://developer.amazon.com/apps-and-games/blogs/2026/10/vega-2-0-sdk-launch",
        "why": "Vega OS 2.0 on all Vega-powered Fire TV devices, with Vega Developer Tools (post of 2026-10-29, read 2026-12-23)."
      },
      {
        "title": "Android Developers: network security configuration",
        "url": "https://developer.android.com/privacy-and-security/security-config",
        "why": "Apps targeting Android 7 and later trust only system certificates unless they opt in; debug-overrides apply only to debuggable builds (read 2026-12-23)."
      },
      {
        "title": "Apple Developer: enabling Developer Mode on a device",
        "url": "https://developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device",
        "why": "tvOS has no Developer Mode; pairing the Apple TV in Xcode's Device Hub shows Developer Settings on it (read 2026-12-23)."
      },
      {
        "title": "Apple Developer: GlobalHTTPProxy payload",
        "url": "https://developer.apple.com/documentation/devicemanagement/globalhttpproxy",
        "why": "Available on tvOS 9 and later; requires supervision on iOS, tvOS and visionOS (read 2026-12-23)."
      },
      {
        "title": "Google Cast: debugging with the remote debugger",
        "url": "https://developers.google.com/cast/docs/debugging/remote_debugger",
        "why": "Register the device and app, then chrome://inspect or port 9222 (read 2026-12-23; undated)."
      },
      {
        "title": "Charles: SSL certificates",
        "url": "https://www.charlesproxy.com/documentation/using-charles/ssl-certificates/",
        "why": "Vendor steps for an Apple TV profile with a proxy and the Charles root, and the Android 7 opt-in (read 2026-12-23; Charles 5.2.4)."
      },
      {
        "title": "Testlio: analytics testing",
        "url": "https://www.testlio.com/solutions/analytics-testing",
        "why": "Testlio checks video and ad tracking and tests geotargeted livestream ads, with Charles Proxy among its tools (read 2026-12-23)."
      },
      {
        "title": "Testlio: media and entertainment data quality case study",
        "url": "https://testlio.com/customers/big-6-media-data-quality-testing/",
        "why": "Analytics checks on more than 20 apps on Roku, Apple TV and mobile for a broadcast media company (read 2026-12-23; undated)."
      }
    ]
  },
  {
    "id": "gi-cap-changes",
    "title": "Change documents at Holder: SCO, PCCO and Procore's tiers",
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "topics": [
      "capital"
    ],
    "order": 95,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Map Holder's change document names to Procore's, say which document changes a contract and gets billed, and read a change log by count, value and age.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "What is the difference between a PCO, a COR, an SCO and a PCCO?",
        "tier": "more",
        "p": "A potential change order (PCO) prices a possible change, and a change order request (COR) bundles PCOs for the owner's approval. The prime contract change order (PCCO) is the signed change to what the owner owes Holder. The subcontractor change order (SCO), Procore's commitment change order, changes what Holder owes a subcontractor. Only those two change a contract sum, and Procore's tier setting decides whether the COR step exists."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "Procore's prime contract side has 1, 2 or 3 tiers: with 1 tier you create the PCCO directly; with 2 tiers, the default, potential change orders (PCOs) are grouped into a PCCO; with 3 tiers PCOs go into a COR, and approved CORs are grouped into a PCCO.",
          "The subcontract side mirrors it: 1 tier, the default for commitments, is the commitment change order alone; 2 and 3 tiers add commitment potential change orders (CPCOs) and CORs before it.",
          "The tier setting is chosen before the first change order and cannot be changed later, except that commitments may go from 2 to 3 tiers; going down means deleting every change order.",
          "Holder's cost manager posting sets a rhythm: verify subcontractor change item logs and ticket work weekly, roll them into SCOs monthly, submit CORs in sequence, and issue SCOs and PCCOs on time for billing.",
          "Holder keeps its own app, HELIX, in sync with Procore and its cost dashboards; it is not Procore Helix, an earlier name for Procore's AI, now called Procore AI."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**Why use 3 tiers?** When the owner signs one combined change order for each month's approved changes. Otherwise Procore recommends 2 tiers and calls 3 tiers uncommon.",
          "**The owner approved a PCCO. What happens on the subcontract side?** Issue the matching SCO, so cost and revenue move together. In Procore both can start from one change event, or, on projects without change events, from the PCCO.",
          "**What is change backlog aging?** How long open changes have waited since they were raised. Holder's senior engineer posting tracks the change backlog by quantity, magnitude and aging.",
          "**What is a back charge?** A charge to a subcontractor for work done on its behalf, such as repairing damage it caused; Procore records one as a change event too.",
          "**Where do approved changes show on the pay application?** Usually on separate lines at the end of the schedule of values or on their own sheet, as AIA's G703 instructions say; the G702 shows their net total."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"A COR is the change order.\" A COR bundles PCOs and asks for approval. The owner's contract sum changes only with the approved PCCO, and a subcontract only with its SCO."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: issuing the PCCO and forgetting the SCO. The owner pays Holder, but the subcontractor cannot bill the work, and the cost report shows a margin that is not real until the SCO adds the cost."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"HELIX is Procore's AI.\" Holder's HELIX is Holder's own project app; Procore Helix, an earlier name for Procore's AI, is a different product. Ask which one a question means."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "A change on a construction job has two sides. Upstream, the owner pays the general contractor under the prime contract. Downstream, the general contractor pays each subcontractor under a subcontract, which Procore calls a commitment. A change event records that something changed (an owner request, a design error, a site condition) and might cost money. A potential change order (PCO) prices it for the owner; a commitment potential change order (CPCO) prices it for the subcontractor. A change order request (COR) bundles PCOs for the owner's approval. The approved documents are the prime contract change order (PCCO) upstream and the commitment change order downstream, which Holder calls the subcontractor change order (SCO). The subject \"Change orders and cost reports\" walks through the steps from event to signature; this text adds the names and the tiers."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Holder's Project Controls Engineer posting for its Manassas, Virginia project lists as its first duty to collect, analyze and respond to potential changes received from subcontractors. A Holder project cost manager posting names the documents: change order requests (CORs), subcontractor change orders (SCOs) and PCCOs, kept in step with HELIX, Procore and cost dashboards. The technical interview can ask for the difference between a PCO, a COR, an SCO and a PCCO, and Holder's senior engineer posting measures the change backlog by quantity, magnitude and aging."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "A subcontractor sends a potential change with its price. Log it the same day as a change event with a cost code.",
          "Check it against the subcontract scope, the drawings and the contract's rates and markups, and ask for backup such as tickets or quotes. Procore can send a request for quote (RFQ) to the subcontractor from the change event.",
          "Price the owner side as a PCO, with the markup the prime contract allows.",
          "On a 3-tier project, add the PCO to the next COR and submit CORs in number order with their backup.",
          "When the owner signs, the PCCO changes the contract sum, and Procore lists it for the next owner invoice.",
          "Issue the matching SCO, so the subcontractor's commitment rises and it can bill the work. In Procore it can come from the same change event or, on projects without the Change Events tool, from the PCCO or the PCO.",
          "Each week, update the change log with count, value and age; each month, check that HELIX, Procore and the cost report agree."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example",
        "tier": "less",
        "ul": [
          "PC-011, owner-added outlets, $7,900: the PCCO is signed, but there is still no SCO after 35 days. The owner can be billed and the subcontractor cannot. Issue the SCO this week.",
          "PC-014, ductwork reroute, $48,200: in COR 6, sent to the owner 21 days ago. It is the largest open value, so ask the owner's team for a decision date.",
          "PC-015, extra conduit, $12,600: priced 9 days ago, not yet in a COR. Add it to COR 7, in sequence.",
          "PC-009, damaged drywall, minus $3,100: a back charge logged 44 days ago, still without the subcontractor's sign-off. Send the photos and set a date.",
          "The backlog: 4 items, net $65,600 ($68,700 of additions less the $3,100 back charge), the oldest 44 days. Report it by count, value and age."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Trying to change the tier setting after the first change order: Procore does not allow it, apart from commitments going from 2 to 3 tiers.",
          "Mixing cost and revenue: the SCO is cost, the PCCO is revenue, and the markup is the difference between them.",
          "Submitting CORs out of order or without backup, so the owner's reviewer sends them back and the backlog ages.",
          "Letting HELIX, Procore and the cost report drift apart, so each shows a different open total.",
          "Pricing a change without its time impact; the subject \"Change orders and cost reports\" covers time as well as cost."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**Can the owner approve change orders inside Procore?** Yes, if the project gives the owner's users that permission, and only when the tool uses the 2- or 3-tier setting."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: Holder's words and Procore's words",
        "tier": "less",
        "table": {
          "head": [
            "Holder's postings say",
            "Procore's standard name",
            "What it does"
          ],
          "rows": [
            [
              "Potential change",
              "Change event, then PCO or CPCO",
              "Records a possible change and prices it"
            ],
            [
              "COR",
              "Change order request (3 tiers only)",
              "Bundles PCOs for the owner's approval"
            ],
            [
              "SCO",
              "Commitment change order",
              "Changes a subcontract's value"
            ],
            [
              "PCCO",
              "Prime contract change order",
              "Changes the owner's contract sum"
            ],
            [
              "Subcontractor change item log",
              "No standard name; ask",
              "Weekly list of field items and tickets before an SCO"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "Which signed document changes what the owner owes Holder, and which changes what Holder owes a subcontractor?",
        "a": "The prime contract change order (PCCO) changes the owner's contract sum; the subcontractor change order (SCO), Procore's commitment change order, changes the subcontract."
      },
      {
        "q": "Can a project lower its change order tiers after the first change order?",
        "a": "No, not without deleting every change order. Commitments may only go up, from 2 tiers to 3."
      },
      {
        "q": "How should a weekly change log be reported?",
        "a": "By the count, value and age of the open items, naming the oldest and the largest, the way Holder's senior engineer posting measures quantity, magnitude and aging."
      }
    ],
    "sources": [
      {
        "title": "Holder Construction: Project Controls - Engineer (Manassas, VA)",
        "url": "https://job-boards.greenhouse.io/holderconstruction/jobs/4320899009",
        "why": "First duty: potential changes from subcontractors; MEP manifest billing; subcontractor cash flows and owner billing (read 2026-12-23 through Greenhouse's job API; updated 2026-12-02)."
      },
      {
        "title": "Holder Construction: Project Cost Manager (Richmond, VA)",
        "url": "https://job-boards.greenhouse.io/holderconstruction/jobs/4183583009",
        "why": "CORs, Subcontractor Change Orders, SCOs and PCCOs, sequential COR submissions, HELIX and Procore kept in sync (read 2026-12-23; updated 2026-12-07)."
      },
      {
        "title": "Holder Construction: Project Controls Senior Engineer (Manassas, VA)",
        "url": "https://job-boards.greenhouse.io/holderconstruction/jobs/4320905009",
        "why": "Change backlog measured by quantity, magnitude and aging (read 2026-12-23)."
      },
      {
        "title": "Procore: what are the different change order tiers?",
        "url": "https://support.procore.com/faq/what-are-the-different-change-order-tiers",
        "why": "1, 2 and 3 tiers per tool, 2 tiers the default, 3 tiers uncommon, when 2 tiers is recommended, no change after the first change order (read 2026-12-23)."
      },
      {
        "title": "Procore: configure the number of commitment change order tiers",
        "url": "https://support.procore.com/products/online/user-guide/project-level/commitments/tutorials/configure-the-number-of-commitment-change-order-tiers",
        "why": "1 tier is the Commitments default; tiers may go from 2 to 3, never down without deleting all change orders (read 2026-12-23)."
      },
      {
        "title": "Procore: what is a change event?",
        "url": "https://support.procore.com/faq/what-is-a-change-event",
        "why": "Change events, back charges, RFQs to subcontractors, then potential change orders (read 2026-12-23)."
      },
      {
        "title": "Procore: at what tier can an upstream collaborator approve a change order?",
        "url": "https://support.procore.com/faq/at-what-tier-can-an-owner-approve-a-change-order",
        "why": "An owner's users can approve change orders in Procore only with the 2- or 3-tier setting (read 2026-12-23)."
      },
      {
        "title": "Procore: create a commitment change order from a prime contract change order",
        "url": "https://support.procore.com/products/online/user-guide/project-level/prime-contracts/tutorials/create-a-commitment-change-order-from-a-prime-contract-change-order",
        "why": "Creating the subcontract side from the PCCO or PCO, on projects without the Change Events tool (read 2026-12-23)."
      },
      {
        "title": "AIA Contract Documents: instructions for G703",
        "url": "https://help.aiacontracts.com/hc/en-us/articles/1500009308302-instructions-g703-1992-continuation-sheet",
        "why": "Change orders are usually listed separately on the continuation sheet (read 2026-12-23)."
      },
      {
        "title": "Procore: Groundbreak 2026 announcements",
        "url": "https://www.procore.com/blog/groundbreak-2026-putting-the-future-of-construction-to-work",
        "why": "The current name, Procore AI; Helix is an earlier name (read 2026-12-23)."
      }
    ]
  },
  {
    "id": "gi-cap-mep",
    "title": "Billing MEP equipment before it is installed: stored materials, G702 and G703",
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "topics": [
      "capital"
    ],
    "order": 96,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Check a mechanical, electrical or plumbing subcontractor's bill for equipment that is delivered or stored but not installed, and know what to ask Holder about its MEP manifest.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "How would you check that MEP billing matches what was delivered?",
        "tier": "more",
        "p": "If the contract allows it, MEP (mechanical, electrical and plumbing) equipment such as switchgear can be billed once delivered or stored, before installation. On AIA forms that is stored materials, column F of the G703, which moves to work completed when the item is installed. Check each billed item against delivery records, storage proof and the schedule of values, and ask what Holder's MEP manifest lists, since public sources do not define it."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "G703 columns: C scheduled value, D work completed on earlier applications, E work completed this period, F materials presently stored (not in D or E), G total completed and stored (D plus E plus F), H balance to finish (C minus G), and I retainage when it varies by line.",
          "Payment does not take an item out of column F; it moves to E only when it is built into the project, so at any time each item's value sits in one of D, E or F.",
          "On federal fixed-price construction contracts, FAR 52.232-5 lets progress payments include material delivered on the site, and material elsewhere only if the contract allows it and the contractor shows title; private contracts set their own rules.",
          "Procore's owner invoice has a Materials Presently Stored column that it can fill from the subcontractor invoices, so a wrong subcontractor line flows into the owner's bill.",
          "Retainage can be held at a different rate on stored materials than on work: the 1992 G702 splits line 5 into completed work and stored material, and Procore has separate work and materials retainage fields."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**What proof backs a stored materials line?** What the contract asks for: evidence of title for off-site material under FAR 52.232-5, and commonly delivery tickets, location photos, the supplier's invoice and insurance.",
          "**A generator billed as stored is installed this month. How do the columns move?** Its value leaves F and enters E. G stays the same, because G already counted it.",
          "**The bill shows more stored value than the manifest shows on site. What do you do?** Hold the difference and ask for proof. Paying early for equipment that is not there, or is damaged, is the risk this check exists for.",
          "**Why would MEP subcontractors want stored equipment paid?** They pay their suppliers long before the equipment is set, and billing on delivery evens out their cash flow, which Holder's posting asks the engineer to understand.",
          "**Who certifies the owner's pay application?** On AIA contracts the architect reviews G702 and G703 and certifies the amount due, and may certify less, initialing each changed figure, when a line is not supported."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"The owner paid for the stored equipment, so take it out of column F.\" AIA's instructions say payment does not reduce F; the value moves to E only when the item is installed."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: giving a confident definition of \"manifest billing\" in the interview. Say how you read it (billing checked against a list of delivered MEP equipment) and ask what Holder's manifest tracks."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: counting an installed item in both F and E in the same month. It belongs in one column per period, or G overstates the work by its full value."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "A pay application is the contractor's monthly bill against the schedule of values. On AIA forms, G702 (the Application and Certificate for Payment) is the cover sheet: the original contract sum, the net change by change orders, the total completed and stored to date, retainage, what was paid before and the current payment due. G703 (the continuation sheet) has one row per line of the schedule of values, with the columns in the key points. Stored materials are items bought for the job and delivered or stored but not yet installed. Holder's postings call one duty \"MEP manifest billing\". No public source defines the phrase (as of December 2026). A manifest usually means a list of what was shipped, so this text uses the closest documented practice, billing for stored materials checked against delivery records, and lists what to ask."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Holder's Project Controls Engineer posting for its Manassas, Virginia project and its Cost Engineer posting in Bristow both ask the engineer to review, update and ensure the accuracy of MEP manifest billing, and to gain exposure to subcontractor cash flows and owner billing. The Holder interview can ask how you would check that MEP billing matches what was delivered. The subject \"The owner's side of capital projects\" says to check retainage and stored materials on each pay application; this text shows how the columns work and how to test them against deliveries."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "Get the subcontractor's pay application for the period (G702 and G703, or its Procore invoice) and the manifest or delivery log.",
          "For each stored materials line, match the items to delivery tickets, the purchase order and the schedule of values line: tag, quantity and unit price.",
          "Confirm where each item is: on site in a protected place, or off site where the contract allows it, with title and insurance.",
          "Check that items installed since the last application moved from F to E, and that nothing sits in both.",
          "Apply retainage as the contract sets it, for work and for stored materials.",
          "Roll the checked values into the owner's pay application, and flag differences before the architect certifies.",
          "File the backup with the application, so an audit can trace every stored dollar to a delivery."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example",
        "tier": "less",
        "table": {
          "head": [
            "Column",
            "Amount",
            "How you get it"
          ],
          "rows": [
            [
              "C Scheduled value",
              "$2,400,000",
              "4 switchgear lineups at $600,000"
            ],
            [
              "D Previous work",
              "$0",
              "Month 1 was stored only"
            ],
            [
              "E This period",
              "$600,000",
              "1 lineup installed, moved out of F"
            ],
            [
              "F Stored now",
              "$1,200,000",
              "Manifest: 3 delivered, 1 installed, so 2 stored"
            ],
            [
              "G Completed and stored",
              "$1,800,000",
              "D plus E plus F, 75 percent of C"
            ],
            [
              "H Balance to finish",
              "$600,000",
              "C minus G"
            ],
            [
              "Retainage at 5 percent",
              "$90,000",
              "5 percent of G, with one rate"
            ],
            [
              "Sub's bill shows F of $1,800,000",
              "Wrong by $600,000",
              "The installed lineup stayed in F"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Accepting stored quantities without matching them to delivery records or the manifest.",
          "Leaving installed items in column F, or dropping them from both F and E.",
          "Paying for equipment stored off site when the contract does not allow it, or without title, insurance and proof that it will be used on this contract.",
          "Changing the original schedule of values lines to absorb change orders instead of adding change order lines.",
          "Fixing the owner's invoice but not the subcontractor's: Procore fills the owner's stored materials from the subcontractor invoices, so the two records stop matching."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**Where do change orders go on the G703?** Usually on separate lines at the end of the schedule or on their own sheet, so the original schedule of values stays as signed."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: what to ask Holder about the MEP manifest",
        "tier": "less",
        "ul": [
          "What does it list: equipment tags, quantities, purchase order lines, delivery dates, storage locations, installed dates?",
          "Who keeps it: the MEP subcontractor, the field team or project controls?",
          "When may an item be billed: on delivery to the site, in storage off the site with title, or only when it is set in place?",
          "How does it tie to the schedule of values, to Procore and to HELIX?",
          "Is it the owner's requirement for billing backup, or Holder's own control? The posting also asks the engineer to follow owner requirements for receiving and submitting information."
        ]
      }
    ],
    "check": [
      {
        "q": "What do G703 columns D, E and F hold?",
        "a": "D is work completed on earlier applications, E is work completed this period, and F is materials stored but not yet installed."
      },
      {
        "q": "How is column G found, and what does dividing it by C give?",
        "a": "G is D plus E plus F, the total completed and stored to date; divided by the scheduled value in C, it gives the percent complete."
      },
      {
        "q": "In Procore, where does an owner invoice's stored materials amount come from?",
        "a": "From the related subcontractor invoices, so an error on a subcontractor's stored line flows into the owner's bill unless it is fixed at the source."
      }
    ],
    "sources": [
      {
        "title": "AIA Contract Documents: instructions for G703",
        "url": "https://help.aiacontracts.com/hc/en-us/articles/1500009308302-instructions-g703-1992-continuation-sheet",
        "why": "Columns C to I; payment does not reduce column F; stored items move to E when incorporated; change orders listed separately (read 2026-12-23)."
      },
      {
        "title": "AIA Contract Documents: instructions for G702",
        "url": "https://help.aiacontracts.com/hc/en-us/articles/1500009308242-instructions-g702-1992-application-and-certificate-for-payment",
        "why": "What G702 totals; the contractor signs and notarizes it; the architect certifies and may certify less (read 2026-12-23)."
      },
      {
        "title": "AIA Contract Documents: G702 1992 form preview",
        "url": "https://aiacontracts.com/samples/aia-g702-1992-pay-application-sample.pdf",
        "why": "Line 5 split into completed work and stored material (partial sample, read 2026-12-23)."
      },
      {
        "title": "FAR 52.232-5, Payments under fixed-price construction contracts",
        "url": "https://www.acquisition.gov/far/52.232-5",
        "why": "Material delivered on the site may count; material elsewhere only if the contract allows it and title is shown (clause of May 2014; page at FAC 2026-01, effective 2026-03-13; read 2026-12-23)."
      },
      {
        "title": "Procore: create an owner invoice",
        "url": "https://support.procore.com/products/online/user-guide/project-level/prime-contracts/tutorials/create-an-owner-invoice",
        "why": "Materials Presently Stored filled from subcontractor invoices; separate work and materials retainage; approved change orders added to the invoice (read 2026-12-23)."
      },
      {
        "title": "Holder Construction: Project Controls - Engineer (Manassas, VA)",
        "url": "https://job-boards.greenhouse.io/holderconstruction/jobs/4320899009",
        "why": "MEP manifest billing and owner requirements for information (read 2026-12-23)."
      },
      {
        "title": "Holder Construction: Cost Engineer (Bristow, VA)",
        "url": "https://job-boards.greenhouse.io/holderconstruction/jobs/4469392009",
        "why": "The same MEP manifest billing duty (read 2026-12-23; first published 2026-11-03)."
      }
    ]
  },
  {
    "id": "gi-cap-workplace",
    "title": "Office occupancy, desk ratios and move readiness",
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "topics": [
      "capital"
    ],
    "order": 97,
    "from": "research/52-gaps-industries-2026-12-23.md",
    "sub": "Show whether an office floor is used enough from badge or booking data, set desk ratios from the peak as well as the average, and say what must be true before people move in.",
    "blocks": [
      {
        "part": "short",
        "h": "Short answer",
        "ask": "How would you show whether an office floor is used enough?",
        "tier": "more",
        "p": "Occupancy is who is there; utilization compares it with capacity. Count the unique people present each day from badge or desk booking data over several normal weeks, divide by the seats, and report the average and the peak, because seats must cover the busiest day. Then compare with the company's target and recommend an action per floor: keep, consolidate, or add team days and desk booking."
      },
      {
        "part": "points",
        "h": "Key points",
        "tier": "more",
        "ul": [
          "Three numbers per floor: seats (desks and offices), assigned people, and people present each day, from badge entries counted once per person per day, desk bookings, or a walk-through count.",
          "Report the average and the peak separately, and plan any desk cut only after team days or booking lower the peak.",
          "A desk sharing ratio is assigned people per desk: 160 people on 120 desks is 1.33 to 1, which works only while the busiest day stays at 120 people or fewer.",
          "A public benchmark, as of December 2026: under the federal USE IT Act of January 2025, capacity is usable square feet divided by 150, utilization is average daily occupancy divided by capacity, and a building under 60 percent for 2 years in a row leads the federal property agency (GSA) and the budget office (OMB) to take steps to cut the underused space.",
          "Badge data has limits: it counts entries, not time at a desk, and visitors, tailgating and holidays skew it."
        ]
      },
      {
        "part": "followups",
        "h": "Follow-up questions",
        "tier": "more",
        "ul": [
          "**Average use is 48 percent. Can we give up a floor?** Not on the average alone. Check the peak days and which teams come in together; if Tuesday reaches 85 percent, set team days or desk booking first, then consolidate.",
          "**How do corporate real estate, capital projects and workplace services usually split the work?** Real estate owns leases and the portfolio, capital projects plans and builds the space, and workplace services runs it day to day; ask how Hilton draws the lines.",
          "**What goes in a move plan?** A stacking plan of who sits where, an after-hours schedule, labeled crates and desks, the IT and phone cutover, furniture, badges, signs and first-day support.",
          "**What must be true before people move into a renovated space?** The occupancy permit (in Fairfax County, the Non-RUP), working life safety and building systems, furniture, tested IT and badges, and a plan for handing the space over.",
          "**How would you show it on a dashboard?** One row per floor and week: seats, assigned, average present, peak present, sharing ratio, and the suggested action."
        ]
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: using assigned headcount as occupancy. Assigned is who belongs to the floor; occupancy is who is there. A floor with 100 desks and 100 assigned people but 40 present a day is 40 percent occupied, not full."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: sizing seats to the average. If the average is 50 and Tuesdays bring 72, a 50-desk floor fails every Tuesday. Plan for the peak, then lower the peak with team days."
      },
      {
        "part": "trap",
        "h": "Trap",
        "tier": "more",
        "trap": "Wrong: \"Construction is done, so people can move in.\" They need the certificate of occupancy first, plus working life safety systems and tested IT; handing the space over to Workplace Services is a separate step with its own list."
      },
      {
        "part": "deep",
        "h": "Deep dive: what it is",
        "tier": "less",
        "p": "Occupancy is how full or empty a space is with people, measured once it is built and furnished; the General Services Administration (GSA) uses the word that way. Utilization compares occupancy with capacity, which can be counted in seats or, in federal rules, in square feet per person. The site's general term \"utilization\" (the share of capacity in use, as in a queue) still applies; this text is about offices. A desk sharing ratio is people assigned per desk. Move management is the planning and running of a move into a new or renovated space, and move readiness is the check that the space is legally and practically ready for it. Since April 2025, the budget office (OMB) caps newly acquired federal office space at 150 usable square feet per person, with exceptions. GSA gives its own offices of more than 50 assigned people one desk for every 1.2 of them."
      },
      {
        "part": "deep",
        "h": "Deep dive: why the job needs it",
        "tier": "less",
        "p": "Hilton's Associate, Global Capital Projects posting in McLean, Virginia lists occupancy and utilization analysis and project dashboards among its duties, and names move readiness and handing the space over to local Workplace Services as part of tracking, reporting and closeout. The role sits in Corporate Real Estate and Capital Investments and partners with Workplace Services, Corporate Real Estate and project teams. The hiring manager can ask how you would show that a floor is used enough, and what has to be true before people move into a renovated space. The subject \"The owner's side of capital projects\" covers closeout and the punch list; this text adds the occupancy numbers and the move."
      },
      {
        "part": "deep",
        "h": "Deep dive: how it works, step by step",
        "tier": "less",
        "ol": [
          "List the seats per floor from the floor plans: desks, offices and their types.",
          "Get the assigned headcount per floor from HR.",
          "Collect daily presence for 4 to 8 normal weeks: badge entries counted once per person per day, desk booking check-ins, or walk-through counts at set times.",
          "For each day, divide the people present by the seats. Take the average and the peak, and leave out holidays.",
          "Compare with the company's target. As a public benchmark, the USE IT Act treats a building under 60 percent of capacity as underused.",
          "Recommend an action per floor (keep, consolidate, restack, or add booking and team days) and show the numbers on the dashboard."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: a worked example",
        "tier": "less",
        "table": {
          "head": [
            "Measure",
            "Value",
            "How"
          ],
          "rows": [
            [
              "Desks",
              "120",
              "Floor plan"
            ],
            [
              "Assigned people",
              "160",
              "HR list"
            ],
            [
              "Present Monday to Friday",
              "70, 112, 118, 104, 46",
              "Unique badge entries per day"
            ],
            [
              "Average present",
              "90",
              "450 divided by 5"
            ],
            [
              "Average use",
              "75 percent",
              "90 divided by 120"
            ],
            [
              "Peak use (Wednesday)",
              "98 percent",
              "118 divided by 120"
            ],
            [
              "Desk sharing ratio",
              "1.33 to 1",
              "160 divided by 120"
            ],
            [
              "Cut to 100 desks?",
              "No",
              "Wednesday would be 18 desks short"
            ]
          ]
        }
      },
      {
        "part": "deep",
        "h": "Deep dive: common mistakes",
        "tier": "less",
        "ul": [
          "Counting badge swipes instead of people: one person can swipe many times a day.",
          "Measuring in a week with a holiday or a storm, then planning on it.",
          "Comparing floors measured in different units, desks on one and square feet on another.",
          "Reporting only the average, so the busy days surprise everyone after the cut.",
          "Booking movers before the inspections pass and the certificate of occupancy is issued.",
          "Handing off without a list: open punch items with dates, warranties and manuals, vendor contacts, the furniture inventory, badges and keys, and who answers the first week's requests."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: more follow-up questions",
        "tier": "less",
        "ul": [
          "**What is a certificate of occupancy?** The local government's approval that a space may be used for its purpose; in Fairfax County each business needs a Non-RUP before it occupies a commercial space.",
          "**What limits badge data?** It counts entries, not time at a desk; tailgating, visitors and holidays skew it, and the Government Accountability Office found agencies mixing badge swipes, network logins and self-reports."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: move readiness and handing the space over, step by step",
        "tier": "less",
        "ol": [
          "The certificate of occupancy is issued, or a temporary one; in Fairfax County, the Non-RUP.",
          "Life safety works: fire alarm, sprinklers, exits and exit signs, accepted by the inspectors.",
          "Building systems run: heating, cooling, lights, power and water.",
          "Furniture is installed and checked against the plan, and punch list items that block work are closed.",
          "IT is ready: network, Wi-Fi, phones, printers and meeting room equipment tested, and desks labeled.",
          "Access and signs: badges work for the new space, and room signs and wayfinding are up.",
          "The move itself: stacking plan, labeled crates, an after-hours schedule, building rules such as elevator booking, and the movers' insurance.",
          "Handing the space over to Workplace Services: as-built drawings, warranties and manuals, open items with dates, vendor contacts, the furniture inventory, and support in the first week."
        ]
      },
      {
        "part": "deep",
        "h": "Deep dive: GSA's proposed telework factor (2024), before the 150 square feet cap",
        "tier": "less",
        "table": {
          "head": [
            "Telework days a week",
            "Mobility factor",
            "Usable sq ft per person"
          ],
          "rows": [
            [
              "0",
              "1.00",
              "180"
            ],
            [
              "1",
              "0.80",
              "144"
            ],
            [
              "2",
              "0.60",
              "108"
            ],
            [
              "3",
              "0.40",
              "72"
            ],
            [
              "4",
              "0.20",
              "36"
            ]
          ]
        }
      }
    ],
    "check": [
      {
        "q": "Why report the peak day as well as the average when sizing an office floor?",
        "a": "Seats must cover the busiest day; a floor sized to the average runs short whenever attendance peaks, unless team days spread people out."
      },
      {
        "q": "Under the USE IT Act, how are a federal building's capacity and utilization worked out?",
        "a": "Capacity is usable square feet divided by 150; utilization is average daily occupancy divided by capacity, and under 60 percent for 2 years flags underuse."
      },
      {
        "q": "What four things, at least, must be in place before staff move into a renovated space?",
        "a": "Any four of: the occupancy permit, accepted life safety systems, working building systems, installed furniture, tested IT, working badges, and a plan for handing the space over to Workplace Services."
      }
    ],
    "sources": [
      {
        "title": "Hilton: Associate, Global Capital Projects (job 235031)",
        "url": "https://efet.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/235031",
        "why": "Occupancy and utilization analysis, project dashboards, partners, move readiness and the handoff to local Workplace Services (posted 2026-12-22; read 2026-12-23 in the saved copy)."
      },
      {
        "title": "GAO-26-108089: further consolidating DOT office space",
        "url": "https://files.gao.gov/reports/GAO-26-108089/index.html",
        "why": "USE IT Act of January 2025: capacity at 150 usable square feet per person, utilization as average occupancy over capacity, the 60 percent threshold, badge swipe and timecard data (report of 2026-07-15; read 2026-12-23)."
      },
      {
        "title": "GAO-23-106200: federal buildings remain underutilized",
        "url": "https://www.gao.gov/products/gao-23-106200",
        "why": "Agencies measured attendance with badge swipes, network logins, self-reports or guards (2023; seen through a search summary 2026-12-23)."
      },
      {
        "title": "GSA: our approach to occupancy",
        "url": "https://www.gsa.gov/system/files/our-approach-to-occupancy.pdf",
        "why": "Utilization rate as planned square feet per person, occupancy as how full a built space is, the mobility factor table, card swipe data (slides proposing the factor, file dated 2024-11-14; read 2026-12-23)."
      },
      {
        "title": "Fairfax County: occupying commercial space",
        "url": "https://www.fairfaxcounty.gov/topics/commercial-business-locations-occupying-commercial-space",
        "why": "Each commercial tenant needs a Non-Residential Use Permit before occupying space; it is not transferable (read 2026-12-23; undated)."
      },
      {
        "title": "GSA order OAS 7005.1B: internal space allocation",
        "url": "https://www.gsa.gov/directives/files?file=2026-06%2FOAS+7005.1B%2C+Internal+Space+Allocation%2C+Design%2C+and+Management+Policy.pdf",
        "why": "One desk per 1.2 assigned employees in GSA's own offices of more than 50 people; the 150 square feet cap and its exceptions under OMB memo M-25-25 (read 2026-12-23)."
      }
    ]
  }
]);

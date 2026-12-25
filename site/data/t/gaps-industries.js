// Term cards for the industry topics of research/52-gaps-industries-2026-12-23.md. Each was checked to have no card yet.
// Cards marked local link only inside their own topics, because the word means something else elsewhere.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "ivr",
    "term": "IVR",
    "full": "interactive voice response",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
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
    "match": [
      "IVR",
      "interactive voice response"
    ],
    "short": "The automated front door of a phone line: it greets callers, checks who they are, finds out why they call (by keypad or speech) and handles simple requests before any person is involved.",
    "ex": "The IVR asks for the policy number, hears a billing question and passes both to the billing queue.",
    "vs": "The ACD queues and routes contacts; the IVR talks with the caller. An AI agent is more and more the IVR's conversational form.",
    "test": "Q: A caller gives the reason to the IVR and then repeats it to the agent. What failed? A: The IVR's data did not reach the agent's screen with the call.",
    "see": [
      "acd",
      "containment-rate"
    ],
    "from": [
      "gaps-industries-2026-12-23:ivr"
    ]
  },
  {
    "id": "acd",
    "term": "ACD",
    "full": "automatic call distributor",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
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
    "match": [
      "ACD",
      "automatic call distributor",
      "automatic call distribution"
    ],
    "short": "The part of a contact center platform that receives contacts, puts them in queues and sends each one to an agent by rules such as longest idle, skills or priority.",
    "ex": "The ACD holds a Spanish-language billing call until an agent with both skills is free.",
    "vs": "The IVR collects the reason; the ACD decides who gets the contact and when.",
    "test": "Q: Which part do you change to put callers with an urgent claim ahead of others? A: The ACD's routing priority for that queue.",
    "see": [
      "ivr",
      "skills-based-routing"
    ],
    "from": [
      "gaps-industries-2026-12-23:acd"
    ]
  },
  {
    "id": "ccaas",
    "term": "CCaaS",
    "full": "contact center as a service",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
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
    "match": [
      "CCaaS",
      "contact center as a service",
      "contact centre as a service"
    ],
    "short": "A contact center platform that a vendor runs in the cloud: phone lines, IVR, routing, recording, workforce and quality tools and reports, bought by subscription or by use.",
    "ex": "NICE CXone, Genesys Cloud, Five9, Talkdesk and Amazon Connect Customer are CCaaS platforms.",
    "vs": "An on-premises contact center runs on equipment the company owns. CPaaS (communications platform as a service), such as Telnyx or Twilio, sells voice and messaging APIs to build with, not a finished contact center.",
    "test": "Q: Give two reasons a company moves from on-premises to CCaaS. A: Changes without hardware projects, and agents who can work from anywhere; AI features also arrive from the vendor.",
    "see": [
      "acd",
      "ivr"
    ],
    "from": [
      "gaps-industries-2026-12-23:ccaas"
    ]
  },
  {
    "id": "skills-based-routing",
    "term": "Skills-based routing",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    },
    "match": [
      "skills-based routing",
      "skill-based routing",
      "skills based routing"
    ],
    "short": "Routing that sends each contact to an agent with the skills it needs (a language, a product, a license), often preferring the best-rated agent among those who are free.",
    "ex": "Genesys Cloud's Best Available Skills looks at the 100 agents idle longest and picks the one with the highest average rating in the needed skills.",
    "vs": "Longest-idle routing ignores skills; bullseye routing starts with the best-matched agents and widens the pool over time.",
    "test": "Q: Callers wait while agents sit idle. Likely cause? A: Skill rules too narrow, so the idle agents lack a required skill; widen the pool after a set wait.",
    "see": [
      "acd"
    ],
    "from": [
      "gaps-industries-2026-12-23:skills-based-routing"
    ]
  },
  {
    "id": "average-handle-time",
    "term": "Average handle time (AHT)",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions",
      "analyst",
      "support"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "more",
      "support": "more"
    },
    "match": [
      "average handle time",
      "AHT",
      "handle time"
    ],
    "short": "The average time an agent spends on one contact from start to finish: talk time plus hold time plus after-contact work (the notes and codes after the customer leaves).",
    "ex": "330 seconds of talk, 45 of hold and 75 of after-contact work give an AHT of 450 seconds, or 7:30.",
    "vs": "Average speed of answer (in Amazon Connect, average queue answer time) is the wait before an agent picks up; handle time starts when the agent does.",
    "test": "Q: AHT fell 15% while repeat calls rose. Good news? A: No: agents are probably rushing or transferring early; check first contact resolution and transfers.",
    "see": [
      "first-contact-resolution",
      "contact-center-service-level"
    ],
    "from": [
      "gaps-industries-2026-12-23:average-handle-time"
    ]
  },
  {
    "id": "first-contact-resolution",
    "term": "First contact resolution (FCR)",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions",
      "analyst",
      "data-ai",
      "pm"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "more",
      "data-ai": "more",
      "pm": "more"
    },
    "match": [
      "first contact resolution",
      "first call resolution",
      "FCR"
    ],
    "short": "The share of issues solved on the first contact, with no further contact for the same reason: resolved first contacts divided by eligible first contacts, times 100.",
    "ex": "3,560 answered calls, of which 470 came back within 7 days about the same issue: FCR = 3,090 / 3,560 = 86.8%.",
    "vs": "Containment rate is the share an AI agent finishes without a person; FCR asks whether the issue stayed solved, whoever handled it.",
    "test": "Q: How do you decide a contact was resolved? A: Choose one method and keep it: a repeat-contact window, disposition codes, the customer's confirmation, or a mix (NICE lists these).",
    "see": [
      "average-handle-time",
      "containment-rate"
    ],
    "from": [
      "gaps-industries-2026-12-23:first-contact-resolution"
    ]
  },
  {
    "id": "containment-rate",
    "term": "Containment rate",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": true,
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
    "match": [
      "containment rate",
      "AI containment",
      "self-service containment",
      "containment"
    ],
    "short": "The share of contacts an IVR or AI agent finishes without a person. Counted honestly: only contacts whose task was done and verified, with no repeat contact within a set window.",
    "ex": "6,200 of 10,000 calls ended without a person, but 1,300 of those callers gave up or called back, so honest containment is 49%, not 62%.",
    "vs": "Deflection counts every contact that never reached a person, including those that gave up; NICE says the two share arithmetic but reward opposite behavior.",
    "test": "Q: Containment rose from 55% to 70% after the IVR stopped offering an agent. Better? A: Not proven: check abandons, repeat calls and CSAT, because callers may simply be trapped.",
    "see": [
      "ivr",
      "first-contact-resolution",
      "csat"
    ],
    "from": [
      "gaps-industries-2026-12-23:containment-rate"
    ]
  },
  {
    "id": "contact-center-service-level",
    "term": "Service level (contact center)",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions",
      "analyst"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "more"
    },
    "match": [
      "service level"
    ],
    "short": "The share of contacts answered, or otherwise out of the queue, within a target time, such as 80% in 20 seconds; each platform counts abandons and callbacks its own way.",
    "ex": "Amazon Connect's service level at 30 seconds counts contacts removed from the queue within 30 seconds, whether answered, abandoned or switched to a callback.",
    "vs": "A service level agreement (SLA) is a contract term; a contact center's service level is a queue measure for each interval that may feed one.",
    "test": "Q: Two contact centers both report 80/20. Same performance? A: Not necessarily: ask how each one counts short abandons and callbacks.",
    "see": [
      "service-level-agreement",
      "acd"
    ],
    "from": [
      "gaps-industries-2026-12-23:contact-center-service-level"
    ]
  },
  {
    "id": "workforce-management",
    "term": "Workforce management (WFM)",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions",
      "analyst"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "more"
    },
    "match": [
      "workforce management",
      "WFM",
      "workforce engagement management",
      "WEM"
    ],
    "short": "Forecasting how many contacts arrive in each interval, working out how many agents are needed, building schedules, and tracking during the day whether agents follow them (adherence).",
    "ex": "The forecast says 600 calls between 9 and 10 on Monday morning, so WFM schedules enough agents to meet the service level target.",
    "vs": "Workforce engagement management (WEM) is the wider bundle: WFM plus recording, quality management and coaching, as Talkdesk sells it.",
    "test": "Q: Service level misses only on Monday mornings. Where do you look first? A: The WFM forecast and schedule for those intervals.",
    "see": [
      "contact-center-qm",
      "contact-center-service-level"
    ],
    "from": [
      "gaps-industries-2026-12-23:workforce-management"
    ]
  },
  {
    "id": "contact-center-qm",
    "term": "Quality management (contact center)",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions",
      "analyst"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "more"
    },
    "match": [
      "quality management",
      "QA scorecard",
      "call scoring"
    ],
    "short": "Scoring recorded or transcribed contacts against a form (greeting, verification, accuracy, compliance, resolution) and coaching from the results; AI now scores every contact instead of a sample.",
    "ex": "Every AI agent call is scored for correct qualification, the right transfer and the required disclosure, and reviewers listen to the flagged ones.",
    "vs": "Workforce management plans who works when; quality management judges how well each contact went.",
    "test": "Q: Why have people review a sample when AI scores every call? A: To check the AI scores against human judgment, and to fix the form where they disagree.",
    "see": [
      "workforce-management"
    ],
    "from": [
      "gaps-industries-2026-12-23:contact-center-qm"
    ]
  },
  {
    "id": "barge-in",
    "term": "Barge-in",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": true,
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
    "match": [
      "barge-in",
      "barge in",
      "interrupt",
      "interruption"
    ],
    "short": "The caller speaking over a voice agent or IVR prompt; the system stops talking, drops the rest of its reply and listens.",
    "ex": "Halfway through a list of open times, the caller says 'Tuesday works', and the agent stops and books Tuesday.",
    "vs": "End-of-turn detection decides when the caller is done; barge-in handling deals with the caller starting while the agent is still speaking.",
    "test": "Q: The agent stops every time the caller coughs. What do you tune? A: The voice activity and interruption settings, and the list of sounds or words that should not count.",
    "see": [
      "end-of-turn-detection",
      "voice-activity-detection"
    ],
    "from": [
      "gaps-industries-2026-12-23:barge-in"
    ]
  },
  {
    "id": "end-of-turn-detection",
    "term": "End-of-turn detection",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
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
    "match": [
      "end-of-turn detection",
      "end of turn detection",
      "endpointing",
      "turn detection"
    ],
    "short": "Deciding that the caller has finished speaking so the agent can reply, with a fixed silence timer or with a model that also judges whether the words sound finished.",
    "ex": "Deepgram says its Flux model detects end of turn in about 260 ms, and can send an early guess that it takes back if the caller keeps talking.",
    "vs": "Voice activity detection only says whether someone is speaking right now; end-of-turn detection decides whether they are done.",
    "test": "Q: Why not simply wait for 1.5 seconds of silence? A: Every reply would start 1.5 seconds late, and callers who pause longer would still be cut off.",
    "see": [
      "voice-activity-detection",
      "barge-in"
    ],
    "from": [
      "gaps-industries-2026-12-23:end-of-turn-detection"
    ]
  },
  {
    "id": "voice-activity-detection",
    "term": "Voice activity detection (VAD)",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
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
    "match": [
      "voice activity detection",
      "VAD"
    ],
    "short": "Detecting, moment by moment, whether the audio holds speech or only silence and noise; voice agents use it to start listening, notice interruptions and time the end of a turn.",
    "ex": "OpenAI's server VAD example treats 500 ms of silence as the end of speech, with a threshold of 0.5 for what counts as speech.",
    "vs": "Semantic VAD, in OpenAI's terms, also uses the words, so 'I want to, um' is not taken as finished.",
    "test": "Q: A TV in the background keeps triggering the agent. Which setting first? A: A higher VAD threshold or noise suppression, then test again on noisy calls.",
    "see": [
      "end-of-turn-detection"
    ],
    "from": [
      "gaps-industries-2026-12-23:voice-activity-detection"
    ]
  },
  {
    "id": "word-error-rate",
    "term": "Word error rate (WER)",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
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
    "match": [
      "word error rate",
      "WER"
    ],
    "short": "The share of words that speech to text gets wrong: substitutions plus deletions plus insertions, divided by the number of words in the correct transcript, times 100.",
    "ex": "A 50-word reference with 3 substitutions, 1 deletion and 1 insertion gives a WER of 5 / 50 = 10%.",
    "vs": "Task success asks whether the call reached its goal; a low WER can still miss the one digit that matters.",
    "test": "Q: What does Microsoft call a good WER? A: About 5 to 10%; 20% is acceptable and 30% or more is poor, and phone audio usually scores worse.",
    "see": [],
    "from": [
      "gaps-industries-2026-12-23:word-error-rate"
    ]
  },
  {
    "id": "speech-to-speech-model",
    "term": "Speech-to-speech model",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    },
    "match": [
      "speech-to-speech model",
      "speech-to-speech",
      "cascaded pipeline",
      "cascade pipeline"
    ],
    "short": "One model that takes the caller's audio in and gives spoken audio out, instead of a cascade of speech to text, a text model and text to speech.",
    "ex": "In OpenAI's Realtime API, the settings that let the model handle interruptions on its own apply only to speech-to-speech sessions.",
    "vs": "A cascade lets you choose each part, check the text and pick any voice; a speech-to-speech model gives more natural timing with less control.",
    "test": "Q: A bank wants every reply checked against a list of banned phrases before it is spoken. Which design? A: A cascade, because the reply exists as text before it is spoken.",
    "see": [
      "barge-in",
      "end-of-turn-detection"
    ],
    "from": [
      "gaps-industries-2026-12-23:speech-to-speech-model"
    ]
  },
  {
    "id": "warm-transfer",
    "term": "Warm transfer",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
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
    "match": [
      "warm transfer",
      "cold transfer",
      "blind transfer"
    ],
    "short": "Handing a live call to a person after briefing them: the person hears a summary or gets the details first, then the caller joins.",
    "ex": "In ElevenLabs' warm transfer the operator hears the agent's summary before the caller is connected; Telnyx passes the conversation and collected data to the next agent.",
    "vs": "A cold (blind) transfer connects the caller with no briefing. Over SIP, REFER hands the call to the far side, while a conference keeps the platform in the call.",
    "test": "Q: Customers complain after transfers although the transfer rate looks fine. Why? A: The context is lost and they repeat everything; pass the reason and the collected details with the call.",
    "see": [
      "sip",
      "acd"
    ],
    "from": [
      "gaps-industries-2026-12-23:warm-transfer"
    ]
  },
  {
    "id": "nlu",
    "term": "NLU",
    "full": "natural language understanding",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
    "roles": [
      "data-ai",
      "solutions"
    ],
    "imp": {
      "data-ai": "more",
      "solutions": "more"
    },
    "match": [
      "NLU",
      "natural language understanding"
    ],
    "short": "The part of a bot that maps what a person said to an intent (what they want) and slots (the values the task needs, such as a date).",
    "ex": "'Can I move my Tuesday appointment to Friday?' maps to the intent reschedule, with the slots old date Tuesday and new date Friday.",
    "vs": "Classic NLU picks from intents you defined; an LLM agent can reason more freely. Platforms such as Cognigy and Amazon Lex now mix the two.",
    "test": "Q: What should happen when no intent matches? A: A fallback: rephrase or offer choices, and after repeated misses hand over to a person.",
    "see": [
      "ivr"
    ],
    "from": [
      "gaps-industries-2026-12-23:nlu"
    ]
  },
  {
    "id": "sip",
    "term": "SIP",
    "full": "Session Initiation Protocol",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": true,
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
    "match": [
      "SIP",
      "Session Initiation Protocol"
    ],
    "short": "The signaling protocol (RFC 3261) that sets up, changes and ends calls between phones, phone systems, contact centers and voice agents; the audio travels separately as RTP.",
    "ex": "INVITE starts a call, 180 Ringing and 200 OK answer it, ACK confirms, BYE ends it, and REFER asks for a transfer.",
    "vs": "SIP is to a call what HTTP requests are to a web page: messages about the session, not the media itself.",
    "test": "Q: The call connects but nobody hears anything. SIP or RTP? A: RTP: check the media addresses in the SDP, NAT and firewalls.",
    "see": [
      "rtp",
      "sip-trunk",
      "http"
    ],
    "from": [
      "gaps-industries-2026-12-23:sip"
    ]
  },
  {
    "id": "sip-trunk",
    "term": "SIP trunk",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions",
      "analyst"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "more"
    },
    "match": [
      "SIP trunk",
      "SIP trunking",
      "Elastic SIP Trunking"
    ],
    "short": "A provider's connection between your SIP equipment (a phone system, SBC, contact center or voice agent platform) and the public phone network, for calls in and out.",
    "ex": "Twilio calls the incoming direction origination (calls from the public network to your number) and the outgoing direction termination.",
    "vs": "A phone number is an address on the public network; the trunk is the connection that carries its calls to your system.",
    "test": "Q: An ElevenLabs phone agent must transfer with SIP REFER. What must the trunk support? A: REFER; otherwise use a conference transfer.",
    "see": [
      "sip",
      "session-border-controller"
    ],
    "from": [
      "gaps-industries-2026-12-23:sip-trunk"
    ]
  },
  {
    "id": "rtp",
    "term": "RTP",
    "full": "Real-time Transport Protocol",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "RTP",
      "Real-time Transport Protocol"
    ],
    "short": "The protocol that carries the audio and video of a call in small timed packets, usually over UDP, while SIP handles the signaling.",
    "ex": "Each side's SDP gives the address and port where it wants to receive RTP.",
    "vs": "SIP sets up the call and RTP carries what is said; SRTP is RTP with encryption.",
    "test": "Q: Audio flows one way only. Name one cause. A: NAT or a firewall blocking RTP in one direction, or a private address in the SDP.",
    "see": [
      "sip"
    ],
    "from": [
      "gaps-industries-2026-12-23:rtp"
    ]
  },
  {
    "id": "session-border-controller",
    "term": "Session border controller (SBC)",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "session border controller",
      "SBC"
    ],
    "short": "A device or service at the edge of a voice network that handles every SIP call and its media crossing the border: it hides the inside network, fixes mismatches between vendors, deals with NAT and blocks unwanted traffic.",
    "ex": "The broker's two SBCs connect 2,000 desk phones to the carrier and send a copy of each call to the recorder with SIPREC.",
    "vs": "A SIP proxy only forwards signaling; an SBC is a back-to-back user agent that ends and re-creates each call, so it can reach the media.",
    "test": "Q: Why can an SBC be a SIPREC recording client when a SIP proxy cannot? A: The SBC handles the media; a proxy never sees the audio.",
    "see": [
      "siprec",
      "sip-trunk"
    ],
    "from": [
      "gaps-industries-2026-12-23:session-border-controller"
    ]
  },
  {
    "id": "siprec",
    "term": "SIPREC",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "SIPREC"
    ],
    "short": "The IETF standard (RFC 7866, 2016) for sending a live copy of a call to a recording server: the recording client opens its own SIP session to the server with metadata and each party's audio.",
    "ex": "An SBC acting as recording client sends the recorder two audio streams, trader and counterparty, plus who was on the call.",
    "vs": "Recording on each phone needs software everywhere; SIPREC records at one point in the network, such as the SBC.",
    "test": "Q: What does SIPREC send besides the audio? A: Recording metadata: the participants and the call the streams belong to.",
    "see": [
      "session-border-controller",
      "teams-compliance-recording"
    ],
    "from": [
      "gaps-industries-2026-12-23:siprec"
    ]
  },
  {
    "id": "teams-compliance-recording",
    "term": "Teams compliance recording",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "Teams compliance recording",
      "compliance recording",
      "policy-based recording"
    ],
    "short": "Microsoft Teams recording done by a certified third-party recorder. An admin turns it on by policy for chosen users' calls and meetings, or separately for a call queue.",
    "ex": "A bank assigns the policy to every trader, and a certified recorder such as NICE's joins each of their calls.",
    "vs": "Convenience recording is started by a user in the meeting; compliance recording is forced by policy and captured by the third-party system.",
    "test": "Q: By default, what happens if the recorder cannot join a call? A: The call is cancelled; if the recorder drops during a call, the call ends.",
    "see": [
      "siprec"
    ],
    "from": [
      "gaps-industries-2026-12-23:teams-compliance-recording"
    ]
  },
  {
    "id": "trader-turret",
    "term": "Trader turret",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "trader turret",
      "trading turret",
      "turret"
    ],
    "short": "A trading desk phone system that puts many lines, private lines to other firms and loudspeaker channels on one console for each trader.",
    "ex": "Verint's recorder for IPC Unigy takes call events from the turret system and records line, speaker and conference sessions.",
    "vs": "A desk phone carries one or two calls; a turret carries many at once, so recorders capture it from the turret platform rather than phone by phone.",
    "test": "Q: Name the two feeds a turret recorder needs. A: Call events (CTI: who is on which line) and the audio itself (over SIP and RTP).",
    "see": [
      "siprec"
    ],
    "from": [
      "gaps-industries-2026-12-23:trader-turret"
    ]
  },
  {
    "id": "stir-shaken",
    "term": "STIR/SHAKEN",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions",
      "analyst"
    ],
    "imp": {
      "solutions": "less",
      "analyst": "less"
    },
    "match": [
      "STIR/SHAKEN",
      "STIR-SHAKEN",
      "caller ID attestation",
      "A-level attestation"
    ],
    "short": "The US framework in which the originating provider digitally signs a call's caller ID with an attestation level: A (knows the customer and their right to the number), B (knows the customer only) or C (gateway).",
    "ex": "A provider signs its own customer's call from that customer's verified number with A-level attestation.",
    "vs": "Attestation vouches for the number, not for the content: the FCC found A-level attestation on 3,978 spoofed robocalls with a deepfake voice (Lingo Telecom).",
    "test": "Q: A provider knows its customer but has not verified the customer's right to the number shown. Which level? A: B, partial attestation.",
    "see": [
      "sip"
    ],
    "from": [
      "gaps-industries-2026-12-23:stir-shaken"
    ]
  },
  {
    "id": "10dlc",
    "term": "10DLC",
    "full": "10-digit long code",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "match": [
      "10DLC",
      "A2P 10DLC"
    ],
    "short": "The US registration that business texts from ordinary 10-digit numbers need: a brand and a campaign registered through a provider with The Campaign Registry, and each number linked to an approved campaign.",
    "ex": "A clinic registers its brand, then an appointment-reminder campaign with sample messages and opt-in wording, then links its local number.",
    "vs": "Toll-free numbers and short codes are separate sender types with their own approval rules.",
    "test": "Q: The brand is approved, but texts are blocked with error 30034. Why? A: The sending number is not linked to an approved campaign.",
    "see": [
      "stir-shaken"
    ],
    "from": [
      "gaps-industries-2026-12-23:10dlc"
    ]
  },
  {
    "id": "ai-handover",
    "term": "Handover to a person",
    "full": "Handover (handoff) from an AI agent to a person",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": true,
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
    "match": [
      "handover",
      "handoff",
      "hand-off",
      "AI handoff rate"
    ],
    "short": "Moving a call or chat from an AI agent to a person, best with the reason and a short summary, so the customer does not repeat anything.",
    "ex": "Amazon Connect reports an AI handoff rate: the contacts an AI agent handed to a person, divided by the contacts it took part in.",
    "vs": "A warm transfer passes the context along with the call; a cold transfer moves the call alone. Containment counts the opposite: contacts the AI finished with no handover.",
    "test": "The AI took a caller's account number, then the caller asked for a person. What makes the handover good? The person gets the reason and the account number, so the caller repeats nothing.",
    "see": [
      "warm-transfer",
      "containment-rate"
    ],
    "from": [
      "gaps-industries-2026-12-23:ai-handover"
    ]
  },
  {
    "id": "robocall-mitigation-database",
    "term": "Robocall Mitigation Database",
    "full": "Robocall Mitigation Database (RMD)",
    "topic": "voice",
    "topics": [
      "voice",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions",
      "analyst",
      "data-ai"
    ],
    "imp": {
      "solutions": "less",
      "analyst": "less",
      "data-ai": "less"
    },
    "match": [
      "Robocall Mitigation Database"
    ],
    "short": "The FCC's public list where voice providers file how they verify calls and fight illegal robocalls. Other providers may accept calls only from providers listed in it.",
    "ex": "Before a new carrier sends calls to US numbers, it files in the database and keeps the filing current.",
    "vs": "STIR/SHAKEN is the technical signature on each call; the database is where a provider reports what it does about robocalls.",
    "test": "A carrier is not in the database and sends you calls. What must you do? Refuse them: providers may accept calls directly only from providers listed there.",
    "see": [],
    "from": [
      "gaps-industries-2026-12-23:robocall-mitigation-database"
    ]
  },
  {
    "id": "ldss",
    "term": "LDSS",
    "full": "local department of social services",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "solutions",
      "analyst"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "less"
    },
    "match": [
      "LDSS",
      "local department of social services",
      "local departments of social services"
    ],
    "short": "A city's or county's social services office. In Virginia, 120 of them run child and adult protective services, foster care and benefits under rules set by the state Department of Social Services.",
    "ex": "A note tool for Virginia caseworkers is bought by the county, but its users work in the local department of social services.",
    "vs": "The state agency writes the rules and runs the statewide systems; the local department does the casework. The Community Services Board, for mental health, is a separate body.",
    "test": "Who does a CPS investigation in Virginia, the state or the locality? The local department of social services, with the state's rules and system.",
    "see": [
      "community-services-board",
      "child-protective-services"
    ],
    "from": [
      "gaps-industries-2026-12-23:ldss"
    ]
  },
  {
    "id": "child-protective-services",
    "term": "CPS",
    "full": "child protective services",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions",
      "analyst"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "less"
    },
    "match": [
      "CPS",
      "child protective services"
    ],
    "short": "The service that takes reports of child abuse or neglect, checks the child's safety, and either investigates (founded or unfounded) or does a family assessment that ends with services.",
    "ex": "In Virginia, a CPS report gets a response priority: R1 within 24 hours, R2 within 48 hours, R3 within 40 work hours.",
    "vs": "Foster care looks after children already placed away from home; adult protective services covers adults.",
    "test": "What are Virginia's two CPS tracks? An investigation with a finding within 45 days, or a family assessment within 60 days with no finding.",
    "see": [
      "adult-protective-services",
      "ldss"
    ],
    "from": [
      "gaps-industries-2026-12-23:child-protective-services"
    ]
  },
  {
    "id": "adult-protective-services",
    "term": "APS",
    "full": "adult protective services",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions",
      "analyst"
    ],
    "imp": {
      "solutions": "more",
      "analyst": "less"
    },
    "match": [
      "APS",
      "adult protective services"
    ],
    "short": "The service that investigates abuse, neglect or exploitation of adults 60 or older, or adults 18 or older who are incapacitated. In Virginia it must start an investigation within 24 hours of a report.",
    "ex": "A bank reports that an older client's account is being drained, and APS opens an investigation within 24 hours.",
    "vs": "CPS covers children; APS covers older or incapacitated adults, and its records are confidential and exempt from public records requests.",
    "test": "Who can APS help in Virginia? Adults 60 or older, or 18 or older and incapacitated.",
    "see": [
      "child-protective-services"
    ],
    "from": [
      "gaps-industries-2026-12-23:adult-protective-services"
    ]
  },
  {
    "id": "ccwis",
    "term": "CCWIS",
    "full": "Comprehensive Child Welfare Information System",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "match": [
      "CCWIS",
      "Comprehensive Child Welfare Information System"
    ],
    "short": "A state child welfare case system built to the federal rule in 45 CFR 1355.52. It must hold the data for federal reports, check its own data quality, and can get 50 percent federal funding.",
    "ex": "Virginia has planned a CCWIS since state fiscal year 2019 to replace OASIS; its COMPASS mobile app came first.",
    "vs": "A county's note tool is not a CCWIS: it drafts text that ends up in the state system.",
    "test": "Why does a CCWIS care about late entries? The federal rule requires complete, timely and accurate data, with automated checks and reviews every two years.",
    "see": [
      "child-protective-services"
    ],
    "from": [
      "gaps-industries-2026-12-23:ccwis"
    ]
  },
  {
    "id": "community-services-board",
    "term": "CSB",
    "full": "Community Services Board",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "local": true,
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "more",
      "solutions": "less"
    },
    "match": [
      "CSB",
      "Community Services Board",
      "community services boards"
    ],
    "short": "A Virginia local body for mental health, substance use and developmental services. Each CSB has a performance contract with the state behavioral health agency, with measurable performance measures and reports.",
    "ex": "In Loudoun, a county department delivers the services and the CSB advises the Board of Supervisors.",
    "vs": "The local department of social services runs child welfare and benefits; the CSB runs behavioral health. They share clients but not systems or rules.",
    "test": "Where do a CSB's reporting definitions come from? Its performance contract with the state behavioral health agency, under Code of Virginia section 37.2-508.",
    "see": [
      "ldss",
      "cqi"
    ],
    "from": [
      "gaps-industries-2026-12-23:community-services-board"
    ]
  },
  {
    "id": "uniform-guidance",
    "term": "Uniform Guidance",
    "full": "2 CFR 200, the federal grants rule",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "more",
      "analyst": "less"
    },
    "match": [
      "Uniform Guidance",
      "2 CFR 200",
      "2 CFR part 200"
    ],
    "short": "The federal rule for grants and cooperative agreements: allowable costs, reports, records, audits and closeout. The 2024 revision applies; a May 2026 proposal to make it a binding regulation is not final.",
    "ex": "Under the Uniform Guidance, a recipient's final reports are due within 120 days after the period of performance ends (90 for a subrecipient).",
    "vs": "The FAR governs federal contracts, which buy goods and services; the Uniform Guidance governs grants, which support a public purpose.",
    "test": "When does a nonprofit need a single audit? When it spends $1,000,000 or more of federal awards in a year.",
    "see": [
      "cost-sharing",
      "period-of-performance",
      "public-grant"
    ],
    "from": [
      "gaps-industries-2026-12-23:uniform-guidance"
    ]
  },
  {
    "id": "cost-sharing",
    "term": "Cost sharing",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "data-ai",
      "analyst"
    ],
    "imp": {
      "data-ai": "less",
      "analyst": "less"
    },
    "match": [
      "cost sharing",
      "cost share",
      "matching funds",
      "matching contribution"
    ],
    "short": "The part of a project's cost that the grantee or a partner pays, often required by the funder. A contribution counted as match for one federal award cannot be counted for another.",
    "ex": "A city's in-kind labor (work given instead of cash) that matches one federal tree grant cannot also match a second federal grant.",
    "vs": "Allocation splits a shared cost between awards by benefit; cost sharing is money or work the grantee adds on top of an award.",
    "test": "Can the same volunteer hours count as match on two federal awards? No: 2 CFR 200.306 forbids counting them for any other federal award.",
    "see": [
      "uniform-guidance"
    ],
    "from": [
      "gaps-industries-2026-12-23:cost-sharing"
    ],
    "local": true
  },
  {
    "id": "logic-model",
    "term": "Logic model",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "more",
      "solutions": "less"
    },
    "match": [
      "logic model",
      "logic models"
    ],
    "short": "A one-page picture of how a program should work: inputs, activities, outputs, then short, middle and long term outcomes, read as if-then steps.",
    "ex": "If staff call clients within 2 days of discharge, then more keep their next appointment, then fewer come back in crisis.",
    "vs": "Outputs count what the program does; outcomes are changes for the people it serves.",
    "test": "Is \"400 people screened\" an output or an outcome? An output: it counts activity, not change.",
    "see": [
      "outcome-measure",
      "process-evaluation"
    ],
    "from": [
      "gaps-industries-2026-12-23:logic-model"
    ]
  },
  {
    "id": "process-evaluation",
    "term": "Process evaluation",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "more",
      "solutions": "less"
    },
    "match": [
      "process evaluation",
      "process evaluations",
      "implementation evaluation"
    ],
    "short": "An evaluation of how well a program is delivered as planned: whom it reaches, how much and how faithfully, before or alongside asking whether outcomes changed.",
    "ex": "Before asking whether follow-up calls cut repeat crisis visits, check what share of clients were called within 2 days.",
    "vs": "An outcome evaluation checks whether goals were met; an impact evaluation compares with what would have happened without the program, and only it supports a claim of cause.",
    "test": "Results did not improve. What do you check first? Whether the program was delivered as planned, which is a process question.",
    "see": [
      "logic-model",
      "pdsa-cycle",
      "outcome-measure"
    ],
    "from": [
      "gaps-industries-2026-12-23:process-evaluation"
    ],
    "local": true
  },
  {
    "id": "pdsa-cycle",
    "term": "PDSA cycle",
    "full": "Plan-Do-Study-Act cycle",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "solutions"
    ],
    "imp": {
      "analyst": "more",
      "solutions": "more"
    },
    "match": [
      "PDSA",
      "PDSA cycle",
      "Plan-Do-Study-Act",
      "plan-do-study-act"
    ],
    "short": "A small, fast test of one change: plan it with a prediction, do it on a small scale, study the result against the prediction, and act by adopting, adapting or dropping it.",
    "ex": "Book the follow-up call before discharge on one shift for two weeks, predicting 80 percent reached; 75 percent came back, so adapt and test again.",
    "vs": "A PDSA cycle tests one change; continuous quality improvement is the standing program that runs many cycles.",
    "test": "One PDSA cycle worked on one shift. Roll it out everywhere? Not yet: run more cycles under different conditions first.",
    "see": [
      "cqi",
      "process-evaluation"
    ],
    "from": [
      "gaps-industries-2026-12-23:pdsa-cycle"
    ]
  },
  {
    "id": "cqi",
    "term": "CQI",
    "full": "continuous quality improvement",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "more"
    },
    "match": [
      "CQI",
      "continuous quality improvement"
    ],
    "short": "A standing way of working in which a team keeps measuring its service, tests changes in small cycles and keeps what works, instead of a one-off review.",
    "ex": "Loudoun's data analyst posting names Continuous Quality Improvement projects next to process and outcome evaluations.",
    "vs": "Quality assurance checks work against a standard; CQI tries to raise the standard over time.",
    "test": "What must a Virginia provider's quality improvement plan hold? Measurable goals and objectives, reviewed and updated at least once a year.",
    "see": [
      "pdsa-cycle"
    ],
    "from": [
      "gaps-industries-2026-12-23:cqi"
    ]
  },
  {
    "id": "contract-vehicle",
    "term": "Contract vehicle",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    },
    "match": [
      "contract vehicle",
      "contract vehicles",
      "acquisition vehicle"
    ],
    "short": "An existing contract, such as a GSA schedule, a GWAC or an agency IDIQ, that agencies order from so they do not run a full competition for each purchase.",
    "ex": "Shift5 holds a place on the Navy's SeaPort-NxG vehicle; work comes through orders competed among the holders.",
    "vs": "A vehicle is the path; a task order is the sale. Winning a vehicle brings little money by itself.",
    "test": "Should a vehicle award count as closed-won revenue? No: record it as a vehicle won and forecast the orders under it.",
    "see": [
      "idiq",
      "gwac",
      "gsa-schedule",
      "task-order"
    ],
    "from": [
      "gaps-industries-2026-12-23:contract-vehicle"
    ]
  },
  {
    "id": "gsa-schedule",
    "term": "GSA schedule",
    "full": "Multiple Award Schedule (MAS), also called the Federal Supply Schedule",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "local": true,
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    },
    "match": [
      "GSA schedule",
      "Multiple Award Schedule",
      "Federal Supply Schedule",
      "MAS"
    ],
    "short": "GSA's long-term contracts for commercial products and services, with prices GSA has found fair and reasonable, which federal, state and local buyers can order from.",
    "ex": "An agency that needs a commercial analytics tool asks several schedule holders for quotes instead of running a full competition.",
    "vs": "A GWAC is for IT services and solutions with set pools of holders; the schedule covers commercial products and services in 12 categories.",
    "test": "Is a schedule contract a sale? No: it lets the holder take orders, and each order is the sale.",
    "see": [
      "gwac",
      "contract-vehicle"
    ],
    "from": [
      "gaps-industries-2026-12-23:gsa-schedule"
    ]
  },
  {
    "id": "gwac",
    "term": "GWAC",
    "full": "governmentwide acquisition contract",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    },
    "match": [
      "GWAC",
      "governmentwide acquisition contract",
      "government-wide acquisition contract"
    ],
    "short": "A pre-competed, multiple-award IDIQ for IT that any federal agency can order from. Since Executive Order 14240 (2025), GSA is the executive agent; GSA's include Alliant 3, Polaris, 8(a) STARS III and VETS 2.",
    "ex": "NIH's CIO-SP3 GWACs sunset on 2026-10-29, and orders awarded since 2026-06-08 may not run past 2028-12-31.",
    "vs": "An agency IDIQ serves one agency's needs; a GWAC serves every agency, for IT only.",
    "test": "A capture plan for 2027 names CIO-SP3 as the vehicle. Problem? Yes: it sunset on 2026-10-29, so pick a live vehicle.",
    "see": [
      "contract-vehicle",
      "idiq",
      "gsa-schedule"
    ],
    "from": [
      "gaps-industries-2026-12-23:gwac"
    ]
  },
  {
    "id": "bpa",
    "term": "BPA",
    "full": "blanket purchase agreement",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "local": true,
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "less"
    },
    "match": [
      "BPA",
      "blanket purchase agreement"
    ],
    "short": "An agreement that sets prices and terms for repeat purchases, often under a GSA schedule, so an agency can place orders (called calls) quickly without negotiating each time.",
    "ex": "An agency sets up a BPA with three schedule holders for analytics licenses, then places calls as offices need them.",
    "vs": "Like an IDIQ, a BPA brings money only when an order is placed under it.",
    "test": "Does setting up a BPA add revenue? No: only the calls placed under it do.",
    "see": [
      "gsa-schedule",
      "task-order"
    ],
    "from": [
      "gaps-industries-2026-12-23:bpa"
    ]
  },
  {
    "id": "sbir-phase-iii",
    "term": "SBIR Phase III",
    "full": "Small Business Innovation Research, third phase",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "local": true,
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less"
    },
    "match": [
      "SBIR Phase III",
      "SBIR III",
      "Phase III award",
      "Phase III awards"
    ],
    "short": "Work that derives from, extends or completes earlier SBIR research, paid with regular, non-SBIR money. Agencies may award it, including sole source, to the small business that developed the technology without further justification.",
    "ex": "A company that built a planning tool under Phase I and II research awards can later sell licenses to another command as Phase III, without a new competition.",
    "vs": "Phases I and II are research awards paid from SBIR budgets; Phase III is the follow-on, paid from the agency's regular money.",
    "test": "Is the SBIR program in force as of December 2026? Yes: it was reauthorized on 2026-04-13 through 2031-09-30.",
    "see": [
      "contract-vehicle",
      "other-transaction"
    ],
    "from": [
      "gaps-industries-2026-12-23:sbir-phase-iii"
    ]
  },
  {
    "id": "task-order",
    "term": "Task order",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    },
    "match": [
      "task order",
      "task orders",
      "delivery order",
      "delivery orders"
    ],
    "short": "An order placed under an IDIQ, a GWAC or another vehicle: a task order buys services, a delivery order buys supplies. Each has its own period of performance and obligated amount.",
    "ex": "Shift5's F-16 data bus security work is a delivery order of about $9.6 million under an Air Force IDIQ.",
    "vs": "The vehicle sets the terms and the ceiling; the order is the actual purchase.",
    "test": "Where is the revenue in an IDIQ? In its task and delivery orders.",
    "see": [
      "idiq",
      "contract-vehicle"
    ],
    "from": [
      "gaps-industries-2026-12-23:task-order"
    ]
  },
  {
    "id": "year-end-spending",
    "term": "Year-end spending",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "local": true,
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less"
    },
    "match": [
      "year-end spending",
      "year-end buying",
      "September rush"
    ],
    "short": "The bunching of federal obligations at the end of the fiscal year: in FY2025 about 19 percent of contract dollars were obligated in September and 37 percent from July to September (USAspending).",
    "ex": "Shift5's F-16 data bus security order started on 2025-09-26, in the last week of the federal fiscal year.",
    "vs": "A company's own seasonality follows its quarters; federal year-end spending follows the government's October to September year.",
    "test": "A federal deal slips past September 30. What happens? It moves to the new year's money, which often starts under a continuing resolution.",
    "see": [
      "fiscal-year",
      "continuing-resolution"
    ],
    "from": [
      "gaps-industries-2026-12-23:year-end-spending"
    ]
  },
  {
    "id": "option-period",
    "term": "Option period",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    },
    "match": [
      "option period",
      "option periods",
      "option year",
      "option years"
    ],
    "short": "An extra period of a contract, priced up front, that the government may choose to buy. Until a signed change exercises it, it is potential value, not revenue.",
    "ex": "A license order with a 12-month base period and one 12-month option period can run two years, but only the base year is bought at first.",
    "vs": "The current award amount includes exercised options; the potential award amount includes all options.",
    "test": "Does an unexercised option year count in ARR? No: keep it in a pipeline or backlog view until it is exercised.",
    "see": [
      "period-of-performance",
      "obligated-amount"
    ],
    "from": [
      "gaps-industries-2026-12-23:option-period"
    ]
  },
  {
    "id": "obligated-amount",
    "term": "Obligated amount",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    },
    "match": [
      "obligated amount",
      "obligated funds",
      "funded value",
      "amount obligated"
    ],
    "short": "Money an agency has legally committed on an award by signing it or adding funds. It is what the contractor can be paid for, unlike the ceiling or the potential value.",
    "ex": "An order shows $800,000 obligated for its base year and a potential award amount of $1.6 million with its option year.",
    "vs": "Obligated is committed; an outlay is money actually paid; the potential award amount includes options that may never be bought.",
    "test": "A competitor's IDIQ has a $500 million ceiling and $2 million obligated. What is its contract money so far? At most the $2 million obligated.",
    "see": [
      "option-period",
      "idiq",
      "book-to-bill"
    ],
    "from": [
      "gaps-industries-2026-12-23:obligated-amount"
    ]
  },
  {
    "id": "period-of-performance",
    "term": "Period of performance",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "roles": [
      "analyst",
      "bi-ae",
      "data-ai"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more",
      "data-ai": "more"
    },
    "match": [
      "period of performance",
      "periods of performance"
    ],
    "short": "The dates within which a grant's or a contract's work and spending must fall. Reports, closeout and renewals all count from its end date.",
    "ex": "A license order with a period of performance from 2026-01-15 to 2027-01-14 counts as active ARR only between those dates.",
    "vs": "An IDIQ's ordering period is when orders may be placed; each order then has its own period of performance.",
    "test": "Which date starts ARR for a federal order, the signed date or the period of performance start? The period of performance start.",
    "see": [
      "option-period",
      "uniform-guidance"
    ],
    "from": [
      "gaps-industries-2026-12-23:period-of-performance"
    ]
  },
  {
    "id": "renewal-grace-period",
    "term": "Renewal grace period",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "local": true,
    "roles": [
      "analyst",
      "bi-ae"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "more"
    },
    "match": [
      "grace period"
    ],
    "short": "The number of days a metric allows between a contract's end and its renewal before it counts the customer as lost.",
    "ex": "With a 30-day grace period, an order that ends on September 30 and is renewed on October 9 counts as a renewal, not as churn plus new ARR.",
    "vs": "Churn is revenue actually lost; the grace period only decides when a lapse in the data becomes a loss. Write it into the metric definition.",
    "test": "A federal order ends September 30 and the follow-on starts October 20. With a 30-day grace period, is it churn? No: it is a renewal.",
    "see": [
      "arr",
      "churn"
    ],
    "from": [
      "gaps-industries-2026-12-23:renewal-grace-period"
    ]
  },
  {
    "id": "public-professional-services",
    "term": "Professional services (public buying)",
    "topic": "public-sector",
    "topics": [
      "public-sector",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions",
      "analyst"
    ],
    "imp": {
      "solutions": "less",
      "analyst": "less"
    },
    "match": [
      "professional services",
      "nonprofessional services"
    ],
    "short": "In Virginia's procurement law, work done by contractors in listed professions: accounting, actuarial services, architecture, geology, land surveying, landscape architecture, law, dentistry, medicine, optometry, pharmacy and professional engineering.",
    "ex": "Software implementation is not on the list, so it is a nonprofessional service, with a higher small purchase limit.",
    "vs": "In software sales, professional services means the vendor team that sets up the product for a fee. In public buying it is a legal category.",
    "test": "A county hires a firm to set up its case management software. Is that professional services under Virginia law? No: only the listed professions count, so it is a nonprofessional service.",
    "see": [],
    "from": [
      "gaps-industries-2026-12-23:public-professional-services"
    ]
  },
  {
    "id": "tms",
    "term": "TMS",
    "full": "transportation management system",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "match": [
      "TMS",
      "transportation management system"
    ],
    "short": "Software that plans freight moves: it prices each shipment from the contract rates, tenders it to a carrier, records the carrier's status messages and often settles the carrier's invoice.",
    "ex": "Legrand's Logistics Analyst posting asks for work with TMS, ERP and freight audit and payment data.",
    "vs": "A WMS (warehouse management system) runs the work inside a warehouse; a TMS runs the moves between places, and a visibility platform watches them.",
    "test": "What does the TMS hold before the carrier bills? The expected cost from rating, which the audit later compares with the invoice.",
    "see": [
      "freight-audit",
      "audit-exception",
      "tender-acceptance"
    ],
    "from": [
      "gaps-industries-2026-12-23:tms"
    ]
  },
  {
    "id": "audit-exception",
    "term": "Audit exception",
    "full": "",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "match": [
      "audit exception",
      "invoice exception"
    ],
    "short": "An invoice that fails an automatic check, such as no matching shipment, a rate outside the tolerance, an accessorial nobody approved or a duplicate, and waits for a person before it is paid.",
    "ex": "A carrier bills $150 of detention that the shipment record does not show, so the invoice goes to the exception queue.",
    "vs": "The exception is the hold on your side; a dispute is what you send the carrier when a charge is wrong.",
    "test": "Exceptions doubled this month. Fix them one by one? No: sort them by type first, because one missing or old contract rate in the TMS can cause hundreds.",
    "see": [
      "freight-audit",
      "tms",
      "accessorial",
      "freight-accrual"
    ],
    "from": [
      "gaps-industries-2026-12-23:audit-exception"
    ]
  },
  {
    "id": "freight-accrual",
    "term": "Freight accrual",
    "full": "",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "match": [
      "freight accrual",
      "accrued freight"
    ],
    "short": "The cost of freight that moved in a month but has no approved invoice yet, booked in that month at its expected cost and reversed when the invoice is approved.",
    "ex": "A load delivered June 28 at a rated $1,512, with its invoice still in audit on June 30, is accrued in June.",
    "vs": "Accounts payable holds approved invoices to pay; the accrual covers freight not yet billed or still in audit.",
    "test": "What happens if the accrual is never reversed? The cost counts twice once the invoice is booked.",
    "see": [
      "tms",
      "audit-exception",
      "freight-audit"
    ],
    "from": [
      "gaps-industries-2026-12-23:freight-accrual"
    ]
  },
  {
    "id": "visibility-platform",
    "term": "Visibility platform",
    "full": "real-time transportation visibility, such as Project44",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "match": [
      "visibility platform",
      "Project44"
    ],
    "short": "A service that collects tracking data from many carriers and modes (APIs, EDI 214 messages, ELDs, driver apps) and gives each shipment standard events and a predicted ETA.",
    "ex": "Nebius's planning posting collects ETAs, tracking milestones and delays from its TMS, Project44 and Jira.",
    "vs": "A TMS plans and pays for freight; a visibility platform watches it move and warns when it runs late.",
    "test": "Tracking never started on a load. What do you check first? The setup: the carrier, an equipment identifier such as a driver's phone or plate number, and the pickup appointment window.",
    "see": [
      "tms",
      "tracking-milestone",
      "predicted-eta",
      "eld"
    ],
    "from": [
      "gaps-industries-2026-12-23:visibility-platform"
    ]
  },
  {
    "id": "tracking-milestone",
    "term": "Tracking milestone",
    "full": "a shipment event",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "match": [
      "tracking milestone",
      "shipment milestone",
      "shipment event"
    ],
    "short": "A reported step in a shipment's journey, such as picked up, departed, arrived at a stop or delivered, with its time and place.",
    "ex": "Project44 reports `ARRIVAL_AT_STOP` and `DEPARTURE_FROM_STOP` for each stop of a truckload.",
    "vs": "A project milestone is a planned point in a schedule; a tracking milestone is something that happened to a shipment.",
    "test": "Why does the time of the last tracking milestone matter? An ETA is only as fresh as the last event behind it.",
    "see": [
      "predicted-eta",
      "visibility-platform",
      "milestone"
    ],
    "from": [
      "gaps-industries-2026-12-23:tracking-milestone"
    ]
  },
  {
    "id": "predicted-eta",
    "term": "Predicted ETA",
    "full": "predicted estimated time of arrival",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "match": [
      "predicted ETA",
      "carrier ETA"
    ],
    "short": "An arrival time that a visibility platform calculates from the latest events and positions and recalculates as they change, as opposed to the carrier's planned time.",
    "ex": "Project44 puts a stop's ETA on its arrival event and records when the estimate was last calculated.",
    "vs": "The promised date is what the vendor committed to; the predicted ETA is today's best guess; the actual arrival is what happened. Keep all three.",
    "test": "An ETA has not changed in a day and no new events came in. Is the shipment on time? Unknown: the ETA is stale until a new event or a call confirms it.",
    "see": [
      "tracking-milestone",
      "visibility-platform"
    ],
    "from": [
      "gaps-industries-2026-12-23:predicted-eta"
    ]
  },
  {
    "id": "eld",
    "term": "ELD",
    "full": "electronic logging device",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "match": [
      "ELD",
      "electronic logging device"
    ],
    "short": "The device a US truck uses to record the driver's hours. By rule it records location at each change of duty status and once an hour while the truck moves, so tracking can use it as one source of position.",
    "ex": "A truck's last ELD position is 50 minutes old; under the hourly rule that can be normal.",
    "vs": "Telematics is any data feed from a vehicle; the ELD is the one the hours of service rules require.",
    "test": "Why can a position from an ELD be an hour old with nothing wrong? The rule asks for one entry an hour while moving, plus one at each change of duty status.",
    "see": [
      "visibility-platform",
      "tracking-milestone"
    ],
    "from": [
      "gaps-industries-2026-12-23:eld"
    ]
  },
  {
    "id": "dock-appointment",
    "term": "Dock appointment",
    "full": "slot booking at the receiving dock",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "match": [
      "dock appointment",
      "slot booking",
      "delivery appointment",
      "dock slot"
    ],
    "short": "A booked time window at a receiving dock for one delivery. Sites such as data centers can refuse or delay a truck that comes without one, so it moves whenever the delivery date moves.",
    "ex": "Nebius hands confirmed deliveries to Transport Coordination for slot booking and security pre-arrival information.",
    "vs": "A pickup appointment is at the shipper's dock; a dock appointment usually means the receiving end. The pre-arrival notice tells site security who and what is coming.",
    "test": "The ETA moves from Tuesday to Thursday. What else must move? The dock appointment and the pre-arrival details sent to site security.",
    "see": [
      "predicted-eta",
      "proof-of-delivery"
    ],
    "from": [
      "gaps-industries-2026-12-23:dock-appointment"
    ]
  },
  {
    "id": "advance-replacement",
    "term": "Advance replacement",
    "full": "advanced RMA",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "match": [
      "advance replacement",
      "advanced RMA",
      "advance exchange"
    ],
    "short": "A support or warranty option in which the vendor ships the replacement part before the failed part comes back. The failed part must then be returned within the vendor's window, or the vendor bills for it.",
    "ex": "Dell may ship a replacement first, and it may charge for the part or suspend support if the original is not back within 10 days of receipt.",
    "vs": "In a standard RMA the failed part goes back first, and the vendor repairs or replaces it afterwards.",
    "test": "The replacement is installed. Is the RMA closed? Not until the failed part is back with the vendor under its RMA number.",
    "see": [
      "rma",
      "fru"
    ],
    "from": [
      "gaps-industries-2026-12-23:advance-replacement"
    ]
  },
  {
    "id": "proof-of-delivery",
    "term": "Proof of delivery",
    "full": "",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "support",
      "dc-capacity"
    ],
    "imp": {
      "support": "more",
      "dc-capacity": "less"
    },
    "match": [
      "proof of delivery",
      "proof of pickup"
    ],
    "short": "The evidence that a delivery happened: a signature, a photo at the door, a PIN code the customer gives the courier, or a barcode scan, with its time and place.",
    "ex": "Nash asks for a photo by default and can require a signature, a PIN code sent by SMS, or a barcode scan.",
    "vs": "A delivered status is an event in the data; proof of delivery is the evidence behind it.",
    "test": "A customer says the package never came. What do you pull first? The proof of delivery on the job: the photo, signature or PIN record, its time and the courier's location.",
    "see": [
      "dispatch-strategy",
      "dock-appointment"
    ],
    "from": [
      "gaps-industries-2026-12-23:proof-of-delivery"
    ]
  },
  {
    "id": "dispatch-strategy",
    "term": "Dispatch strategy",
    "full": "and autodispatch",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "dispatch strategy",
      "autodispatch",
      "auto-dispatch"
    ],
    "short": "A delivery platform's reusable rules that choose which provider gets a job (lowest price, a preferred order, reliability or a blend) and when it is sent. Autodispatch lets the rules pick the quote without a person.",
    "ex": "With autodispatch on, one Nash call creates the job and dispatches it at the lowest price, within a fee cap.",
    "vs": "Selecting a quote by hand picks one provider for one order; a dispatch strategy applies the same rules to every order it covers.",
    "test": "Orders under one strategy get no courier while others do. What do you check first? The strategy's limits (fee cap, allowed providers, vehicle size, radius) and the failed quotes.",
    "see": [
      "proof-of-delivery",
      "webhook",
      "idempotency-key"
    ],
    "from": [
      "gaps-industries-2026-12-23:dispatch-strategy"
    ]
  },
  {
    "id": "sub-tier-supplier",
    "term": "Sub-tier supplier",
    "full": "a tier 2 to n-tier supplier",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "more",
      "dc-capacity": "less"
    },
    "match": [
      "sub-tier supplier",
      "tier 2 supplier",
      "tier-2 supplier",
      "n-tier supplier",
      "lower-tier supplier"
    ],
    "short": "A supplier of your supplier (tier 2) or further down (tier 3 to the nth tier), with which you have no contract. Much forced labor, sanctions and single-source risk sits there.",
    "ex": "For a server, the assembler is tier 1, the maker of its power supplies is tier 2, and the maker of their capacitors is tier 3.",
    "vs": "A tier 1 supplier bills you directly; a sub-tier supplier bills your supplier.",
    "test": "How do you find sub-tier suppliers? Bills of materials, supplier surveys, shipping and customs records, and ownership data.",
    "see": [
      "third-party-risk",
      "uflpa"
    ],
    "from": [
      "gaps-industries-2026-12-23:sub-tier-supplier"
    ]
  },
  {
    "id": "uflpa",
    "term": "UFLPA",
    "full": "Uyghur Forced Labor Prevention Act",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "more",
      "dc-capacity": "more"
    },
    "match": [
      "UFLPA",
      "Uyghur Forced Labor Prevention Act",
      "UFLPA Entity List"
    ],
    "short": "A 2021 US law: goods made wholly or in part in Xinjiang, or by an entity on the UFLPA Entity List, are presumed made with forced labor and may not be imported unless the importer proves otherwise by clear and convincing evidence.",
    "ex": "DHS added BGI Genomics, MGI Tech and Shenzhen BGI Technology to the UFLPA Entity List effective October 29, 2026.",
    "vs": "A withhold release order names a producer or a place and is issued case by case; the UFLPA presumption applies by law and needs clear and convincing evidence to overcome.",
    "test": "Solar panels are finished in Vietnam with polysilicon from Xinjiang. Does UFLPA apply? Yes: made in part in Xinjiang is enough.",
    "see": [
      "withhold-release-order",
      "sub-tier-supplier",
      "importer-of-record",
      "cbp-detention"
    ],
    "from": [
      "gaps-industries-2026-12-23:uflpa"
    ]
  },
  {
    "id": "withhold-release-order",
    "term": "Withhold release order",
    "full": "WRO",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "more",
      "dc-capacity": "more"
    },
    "match": [
      "withhold release order",
      "WRO"
    ],
    "short": "A CBP order to hold imports of goods it has reason to believe were made with forced labor by a named producer or in a named place, under the Tariff Act's ban on forced labor goods (19 U.S.C. 1307).",
    "ex": "Goods held under a WRO can be exported or destroyed, or released if the importer proves within 3 months that no forced labor was used.",
    "vs": "A finding is stronger: CBP can seize the goods. The UFLPA presumption needs no order for each producer.",
    "test": "What can an importer do with goods held under a WRO? Export or destroy them, or submit proof of admissibility, within 3 months of import.",
    "see": [
      "uflpa",
      "cbp-detention"
    ],
    "from": [
      "gaps-industries-2026-12-23:withhold-release-order"
    ]
  },
  {
    "id": "cbp-detention",
    "term": "Notice of detention",
    "full": "a CBP hold on imported goods",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "less",
      "dc-capacity": "more"
    },
    "match": [
      "notice of detention",
      "CBP detention"
    ],
    "short": "CBP's notice that it is holding an import while it decides whether the goods may enter. It gives the reason and what information would help, such as UFLPA tracing documents.",
    "ex": "With a UFLPA hold, CBP sends an attachment to the notice of detention that lists what the importer can submit.",
    "vs": "Truck or container detention is a fee for waiting time; a CBP detention is a customs hold on the goods.",
    "test": "Goods are held under UFLPA. What are the importer's choices? Export or destroy them, trace every input to show UFLPA does not apply (an applicability review), or ask for an exception with clear and convincing evidence of no forced labor.",
    "see": [
      "uflpa",
      "withhold-release-order",
      "demurrage"
    ],
    "from": [
      "gaps-industries-2026-12-23:cbp-detention"
    ]
  },
  {
    "id": "sdn-list",
    "term": "SDN List",
    "full": "Specially Designated Nationals and Blocked Persons List",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "more",
      "dc-capacity": "more"
    },
    "match": [
      "SDN List",
      "Specially Designated Nationals",
      "OFAC"
    ],
    "short": "OFAC's list of people and companies whose property is blocked. US persons generally may not deal with them, and companies they own 50 percent or more in total are blocked too.",
    "ex": "A supplier's parent company appears on the SDN List, so the supplier's ownership is checked before any order.",
    "vs": "The BIS Entity List limits exports of items under the EAR to a party; the SDN List blocks almost any dealing with it.",
    "test": "A supplier is not on the SDN List, but a listed person owns 60 percent of it. Is it safe? No: under the 50 Percent Rule it is blocked.",
    "see": [
      "ofac-sdn-list",
      "fifty-percent-rule",
      "entity-list",
      "consolidated-screening-list"
    ],
    "from": [
      "gaps-industries-2026-12-23:sdn-list"
    ]
  },
  {
    "id": "fifty-percent-rule",
    "term": "50 Percent Rule",
    "full": "OFAC's ownership rule, and BIS's Affiliates rule",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "more",
      "dc-capacity": "more"
    },
    "match": [
      "50 Percent Rule",
      "50 percent rule",
      "Affiliates rule"
    ],
    "short": "OFAC's rule that a company owned 50 percent or more in total, directly or indirectly, by blocked persons is blocked too. BIS's similar Affiliates rule for its Entity List is suspended until January 10, 2027.",
    "ex": "A blocked person owns 30 percent of a supplier directly and 25 percent through a company it owns 60 percent of: 55 percent, so the supplier is blocked.",
    "vs": "Ownership counts, control does not: a company that a blocked person controls but owns less than 50 percent of is not blocked by the rule, though OFAC may still designate it.",
    "test": "Two blocked persons own 25 percent each of a company. Is it blocked? Yes: together they own 50 percent.",
    "see": [
      "sdn-list",
      "entity-list"
    ],
    "from": [
      "gaps-industries-2026-12-23:fifty-percent-rule"
    ]
  },
  {
    "id": "entity-list",
    "term": "Entity List",
    "full": "the BIS Entity List, supplement no. 4 to EAR part 744",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "more",
      "dc-capacity": "more"
    },
    "match": [
      "Entity List",
      "BIS Entity List"
    ],
    "short": "A Commerce Department (BIS) list of foreign companies, people and groups that need a license for items subject to the EAR. Most entries are reviewed with a presumption of denial.",
    "ex": "Before GPU servers ship, the consignee, the end user and the forwarder are all screened against the Entity List.",
    "vs": "The UFLPA Entity List is a DHS list about imports made with forced labor; the BIS Entity List is about exports.",
    "test": "A supplier is on the UFLPA Entity List but not on the BIS list. Can you import its goods? They are presumed barred. Can you sell to it? The UFLPA list does not decide that; check the export rules.",
    "see": [
      "fifty-percent-rule",
      "uflpa",
      "ear",
      "consolidated-screening-list"
    ],
    "from": [
      "gaps-industries-2026-12-23:entity-list"
    ]
  },
  {
    "id": "consolidated-screening-list",
    "term": "Consolidated Screening List",
    "full": "CSL, at trade.gov",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "more",
      "dc-capacity": "more"
    },
    "match": [
      "Consolidated Screening List",
      "restricted party screening",
      "denied party screening"
    ],
    "short": "A US government search on trade.gov that joins 13 export screening lists from Commerce, State and Treasury, with fuzzy name matching and an API.",
    "ex": "A buyer's name scores high against an Entity List entry, so its address and registration number are compared before any decision.",
    "vs": "The Consolidated Screening List finds possible matches; the official list and its Federal Register entry decide.",
    "test": "Is a hit on the list a reason to block the deal? Not alone: confirm it against the official list with more identifiers. A true match can mean a ban, a license need or more review.",
    "see": [
      "sdn-list",
      "entity-list"
    ],
    "from": [
      "gaps-industries-2026-12-23:consolidated-screening-list"
    ]
  },
  {
    "id": "ear",
    "term": "EAR",
    "full": "Export Administration Regulations",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity",
      "solutions"
    ],
    "imp": {
      "dc-capacity": "more",
      "solutions": "less"
    },
    "match": [
      "EAR",
      "Export Administration Regulations"
    ],
    "short": "The Commerce Department's export rules, run by BIS, for commercial and dual-use items, software and technology, GPU chips and servers among them; they sit in Title 15 of the Code of Federal Regulations, parts 730 to 774.",
    "ex": "A GPU server built in Taiwan and shipped to Europe is still subject to the EAR through the advanced computing foreign direct product rule.",
    "vs": "ITAR (State Department) covers defense articles; the EAR covers commercial and dual-use items.",
    "test": "Who classifies an item under the EAR? The exporter, often starting from the ECCN the manufacturer publishes.",
    "see": [
      "eccn",
      "itar",
      "deemed-export",
      "entity-list"
    ],
    "from": [
      "gaps-industries-2026-12-23:ear"
    ]
  },
  {
    "id": "eccn",
    "term": "ECCN",
    "full": "Export Control Classification Number",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity",
      "solutions"
    ],
    "imp": {
      "dc-capacity": "more",
      "solutions": "less"
    },
    "match": [
      "ECCN",
      "Export Control Classification Number",
      "3A090",
      "4A090"
    ],
    "short": "The five-character code of an item on the Commerce Control List. With the destination, the end user and the end use, it decides whether an export license is needed.",
    "ex": "Advanced GPUs are 3A090; servers and boards that contain them are 4A090.",
    "vs": "The HTS code is for customs duty; the ECCN is for export licensing. One item can have both.",
    "test": "An item subject to the EAR fits no ECCN. What is it? EAR99: usually exportable without a license, except to embargoed places, listed parties or prohibited end uses.",
    "see": [
      "ear",
      "hts"
    ],
    "from": [
      "gaps-industries-2026-12-23:eccn"
    ]
  },
  {
    "id": "deemed-export",
    "term": "Deemed export",
    "full": "",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "match": [
      "deemed export",
      "deemed reexport"
    ],
    "short": "Releasing controlled technology or source code to a foreign person inside the US. The EAR treats it as an export to that person's most recent country of citizenship or permanent residency.",
    "ex": "Showing controlled chip design data to a visiting foreign engineer in a US lab can be a deemed export.",
    "vs": "Shipping hardware is an export of the item; a deemed export is about technology or source code, not hardware.",
    "test": "Do the advanced computing license rules in section 742.6 of the EAR cover deemed exports? No: as of December 2026 they exclude them, though other controls can apply.",
    "see": [
      "ear",
      "eccn"
    ],
    "from": [
      "gaps-industries-2026-12-23:deemed-export"
    ]
  },
  {
    "id": "country-of-origin",
    "term": "Country of origin",
    "full": "",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity",
      "solutions"
    ],
    "imp": {
      "dc-capacity": "more",
      "solutions": "less"
    },
    "match": [
      "country of origin",
      "substantial transformation"
    ],
    "short": "For US customs, the country where goods were made. If work was done in several countries, it is the last one where a substantial transformation turned them into a new and different article.",
    "ex": "Boards made in Taiwan that are relabeled and repacked in Vietnam are still a product of Taiwan.",
    "vs": "The country of export is where the shipment left from; it can differ from the country of origin.",
    "test": "Why does origin matter in December 2026? Duty rates such as the Section 301 tariffs in force since July 24, 2026 depend on it, and so does the UFLPA question.",
    "see": [
      "hts",
      "importer-of-record"
    ],
    "from": [
      "gaps-industries-2026-12-23:country-of-origin"
    ]
  },
  {
    "id": "section-301",
    "term": "Section 301 tariffs",
    "full": "duties under Section 301 of the Trade Act of 1974",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "roles": [
      "dc-capacity",
      "solutions"
    ],
    "imp": {
      "dc-capacity": "more",
      "solutions": "less"
    },
    "match": [
      "Section 301"
    ],
    "short": "Extra US import duties that USTR (the US Trade Representative) sets after investigating another economy's practices. Two sets are in force: on goods from China since 2018, and since July 24, 2026 on most goods from 60 economies that lack an enforced ban on imports made with forced labor.",
    "ex": "Since July 24, 2026 goods from Taiwan pay their normal duty plus a Section 301 duty that brings a lower total up to 10 percent. The exemption list includes servers (HTS 8471.50).",
    "vs": "A Section 232 duty is set by product for national security, such as the 25 percent on certain advanced chips since January 15, 2026 (chips for large US AI data centers are exempt); a Section 301 duty answers another economy's practices and is set by country.",
    "test": "Does a Section 301 duty depend on the HTS code or on the country of origin? Both: the country decides whether it applies and at what rate, and the HTS code decides whether an annex exempts the product.",
    "see": [
      "country-of-origin",
      "hts"
    ],
    "from": [
      "gaps-industries-2026-12-23:section-301"
    ]
  },
  {
    "id": "truck-detention",
    "term": "Detention (trucking)",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "local": true,
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "match": [
      "detention",
      "detention charge"
    ],
    "short": "A charge for keeping a truck and driver waiting past the free time at a pickup or delivery, often 2 hours. It reaches the invoice as an accessorial.",
    "ex": "A carrier bills $150 for 2 hours of waiting at the dock. No one planned it, so the audit holds the line until the wait is shown.",
    "vs": "In ocean freight, detention is a charge for keeping a container too long. In trucking it pays for the waiting time of the truck and driver.",
    "test": "Why does an unplanned detention charge fail a freight audit? It has no expected cost, so someone must show the wait happened and was approved, for example from the arrival and departure times.",
    "see": [
      "accessorial",
      "freight-audit"
    ],
    "from": [
      "gaps-industries-2026-12-23:truck-detention"
    ]
  },
  {
    "id": "supply-lead-time",
    "term": "Lead time (buying)",
    "topic": "shipping",
    "topics": [
      "shipping",
      "industry"
    ],
    "local": true,
    "roles": [
      "dc-capacity",
      "solutions"
    ],
    "imp": {
      "dc-capacity": "less",
      "solutions": "less"
    },
    "match": [
      "lead time",
      "lead times"
    ],
    "short": "The time from placing an order with a supplier to having the goods on site: making them, checking them, shipping them and clearing customs.",
    "ex": "A server rack quoted at 14 weeks, plus 2 weeks of freight and customs, has a lead time of 16 weeks.",
    "vs": "On a software delivery board, lead time runs from when a request is added to when it is done. In buying it runs from the order to the delivery.",
    "test": "An order needs an export license that takes 6 weeks. What happens to its lead time? It grows by the wait, unless the license is already in place when the order is made.",
    "see": [],
    "from": [
      "gaps-industries-2026-12-23:supply-lead-time"
    ]
  },
  {
    "id": "gtin",
    "term": "GTIN",
    "full": "Global Trade Item Number",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "imp": {
      "solutions": "more",
      "bi-ae": "less"
    },
    "match": [
      "GTIN",
      "GTIN-8",
      "GTIN-12",
      "GTIN-13",
      "GTIN-14",
      "Global Trade Item Number"
    ],
    "short": "The GS1 number that identifies a product or a pack everywhere it is sold: 8, 12, 13 or 14 digits, with a check digit at the end.",
    "ex": "The UPC 012345678905 on a can is a GTIN-12; the case of 24 cans has its own GTIN-14.",
    "vs": "A GTIN is the brand's number and the same at every store; a SKU is one seller's own code for the item.",
    "test": "Can a GTIN-14 be scanned at the register? GS1 says it names a case or other grouping and is not meant for the register.",
    "see": [
      "upc",
      "sku",
      "check-digit",
      "gs1-company-prefix"
    ],
    "from": [
      "gaps-industries-2026-12-23:gtin"
    ]
  },
  {
    "id": "upc",
    "term": "UPC",
    "full": "Universal Product Code",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "imp": {
      "solutions": "more",
      "bi-ae": "more"
    },
    "match": [
      "UPC",
      "UPC-A",
      "Universal Product Code"
    ],
    "short": "The 12-digit barcode number (a GTIN-12) printed on products sold in North America and scanned at the register.",
    "ex": "012345678905: the brand's company prefix, its item number, then the check digit 5.",
    "vs": "A UPC is the 12-digit GTIN; an EAN is the 13-digit GTIN-13; a PLU is a 4 or 5 digit code for loose produce.",
    "test": "A file shows UPCs with 11 digits. What happened? Usually a spreadsheet dropped the leading zero: pad to 12 and check the last digit.",
    "see": [
      "gtin",
      "check-digit",
      "plu"
    ],
    "from": [
      "gaps-industries-2026-12-23:upc"
    ]
  },
  {
    "id": "sku",
    "term": "SKU",
    "full": "stock keeping unit",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "imp": {
      "solutions": "more",
      "bi-ae": "more"
    },
    "match": [
      "SKU",
      "stock keeping unit",
      "seller SKU",
      "variant SKU"
    ],
    "short": "A seller's own code for one item it sells, such as one size and color; every brand and store makes up its own.",
    "ex": "A brand's Shopify variant SKU and a retailer's item number can both point to the same UPC.",
    "vs": "A SKU is internal and differs by seller; a GTIN is global and the same everywhere.",
    "test": "In Shopify, are `abc-1` and `ABC-1` the same SKU? No: Shopify says the variant SKU is case sensitive.",
    "see": [
      "gtin",
      "upc"
    ],
    "from": [
      "gaps-industries-2026-12-23:sku"
    ]
  },
  {
    "id": "plu",
    "term": "PLU code",
    "full": "price look-up code",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "PLU",
      "PLU code",
      "price look-up code"
    ],
    "short": "A 4 or 5 digit code on loose produce, assigned by IFPS, that names the commodity, variety, growing method and size.",
    "ex": "A 4 digit code for a conventional fruit gets a 9 in front for the organic version.",
    "vs": "A PLU is typed or looked up for loose produce; a UPC is scanned from a package.",
    "test": "Do PLU digits hold the price? No: IFPS says the code has no intelligence built in; the store's item file holds the price.",
    "see": [
      "upc",
      "price-batch"
    ],
    "from": [
      "gaps-industries-2026-12-23:plu"
    ]
  },
  {
    "id": "check-digit",
    "term": "Check digit",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "imp": {
      "solutions": "more",
      "bi-ae": "less"
    },
    "match": [
      "check digit",
      "check digits"
    ],
    "short": "The last digit of a code such as a GTIN or an NPI, computed from the others, so most typing and reading errors are caught when the code is checked.",
    "ex": "For 0 1 2 3 4 5 6 7 8 9 0, weights 3 and 1 from the right give 85; 90 minus 85 makes the check digit 5.",
    "vs": "A check digit catches typing errors; it does not prove that the number was licensed from GS1.",
    "test": "Do leading zeros change a GTIN's check digit? No: the weights start at the right, and zeros add nothing.",
    "see": [
      "gtin",
      "upc"
    ],
    "from": [
      "gaps-industries-2026-12-23:check-digit"
    ]
  },
  {
    "id": "gs1-company-prefix",
    "term": "GS1 Company Prefix",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "GS1 Company Prefix",
      "company prefix"
    ],
    "short": "The number block a brand licenses from GS1; it builds every GTIN for its products and packs from it.",
    "ex": "A brand numbers its unit, inner pack and case from the same prefix.",
    "vs": "The prefix is licensed by the brand; a store's own SKUs need no license.",
    "test": "Where should a new brand get its UPCs? From GS1: Walmart tells sellers to license a GTIN from GS1 and never create a fake one.",
    "see": [
      "gtin"
    ],
    "from": [
      "gaps-industries-2026-12-23:gs1-company-prefix"
    ]
  },
  {
    "id": "case-pack",
    "term": "Case pack and unit of measure",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "case pack",
      "inner pack",
      "unit of measure",
      "units of measure",
      "UOM",
      "eaches"
    ],
    "short": "How many sellable units come in a case (and in any inner pack), and the units goods are ordered and sold in, such as CA for case and EA for each.",
    "ex": "24 cans per case at $28.80 a case is $1.20 a can.",
    "vs": "The case pack converts quantities and costs; a price batch changes the selling price.",
    "test": "A supplier changes the pack from 24 to 18 at the same case cost. What changes? The cost of each unit rises from $1.20 to $1.60.",
    "see": [
      "price-batch",
      "x12-retail-sets"
    ],
    "from": [
      "gaps-industries-2026-12-23:case-pack"
    ]
  },
  {
    "id": "price-batch",
    "term": "Price batch",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "price batch",
      "price batches",
      "price change batch"
    ],
    "short": "A planned set of price changes with an effective date that is approved and then applied to the stores together.",
    "ex": "A batch for 2027-01-05 reprices 340 items for a new ad, and registers and shelf tags switch that morning.",
    "vs": "A price batch is the store's own change to what shoppers pay; a supplier's EDI price update changes what the store pays.",
    "test": "Why not edit prices one by one at noon? Tags, ads and registers would disagree; a batch switches them together on the effective date.",
    "see": [
      "case-pack",
      "plu"
    ],
    "from": [
      "gaps-industries-2026-12-23:price-batch"
    ]
  },
  {
    "id": "edi",
    "term": "EDI",
    "full": "electronic data interchange",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "imp": {
      "solutions": "more",
      "bi-ae": "less"
    },
    "match": [
      "EDI",
      "electronic data interchange"
    ],
    "short": "Businesses exchanging standard documents, such as orders, ship notices, invoices and catalogs, computer to computer in a fixed format instead of by email or spreadsheet.",
    "ex": "A supplier's system sends an invoice that the store's system reads without anyone retyping it.",
    "vs": "EDI sends fixed-format business documents between companies; an API is a live request and answer between systems.",
    "test": "What does ECRS require at minimum from a supplier joining its Ecosystem? Invoices, the 810 document.",
    "see": [
      "x12-retail-sets",
      "x12-transactions"
    ],
    "from": [
      "gaps-industries-2026-12-23:edi"
    ]
  },
  {
    "id": "x12-retail-sets",
    "term": "X12 sets for item and sales data",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "imp": {
      "solutions": "more",
      "bi-ae": "less"
    },
    "match": [
      "X12 832",
      "X12 852",
      "X12 846",
      "X12 850",
      "X12 855",
      "X12 856",
      "X12 810",
      "X12 879",
      "X12 888",
      "X12 889"
    ],
    "short": "The numbered documents suppliers and stores trade: 832 catalog, 879 price change, 888 item maintenance, 852 sales and stock report, 850 order, 855 acknowledgment, 856 ship notice, 810 invoice.",
    "ex": "A supplier sends an 832 with new items and costs; the store later sends an 850 and receives an 856 and an 810.",
    "vs": "The same standard also defines the health care claim sets, such as the 837, which have their own card.",
    "test": "Which set carries a store's sales and stock back to the supplier? The 852, product activity data.",
    "see": [
      "edi",
      "x12-transactions"
    ],
    "from": [
      "gaps-industries-2026-12-23:x12-retail-sets"
    ]
  },
  {
    "id": "sell-through",
    "term": "Sell-through",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "bi-ae"
    ],
    "imp": {
      "bi-ae": "more"
    },
    "match": [
      "sell-through",
      "sell-through rate",
      "sell-in"
    ],
    "short": "What a retailer sold to shoppers, often as a rate: units sold divided by units sold plus units still in stock, as Shopify defines it.",
    "ex": "780 sold and 720 left gives 780 / 1,500 = 52%.",
    "vs": "Sell-in is what the brand shipped and invoiced to the retailer; sell-through is what shoppers then bought.",
    "test": "Can you add sell-in and sell-through for total units? No: the same unit would count twice.",
    "see": [
      "wholesale-channel"
    ],
    "from": [
      "gaps-industries-2026-12-23:sell-through"
    ]
  },
  {
    "id": "wholesale-channel",
    "term": "Wholesale",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "bi-ae",
      "solutions"
    ],
    "imp": {
      "bi-ae": "more",
      "solutions": "less"
    },
    "match": [
      "wholesale",
      "wholesale order",
      "wholesale price",
      "wholesale channel"
    ],
    "short": "Selling in bulk to a business that resells, at a price below what the end buyer pays.",
    "ex": "A brand invoices a store chain for 1,200 necklaces at the wholesale price; the chain sells them to shoppers at its own price.",
    "vs": "Wholesale revenue is the brand's sell-in; direct-to-consumer sales come from the brand's own store.",
    "test": "Where does a brand record a wholesale order? In its ERP, at BaubleBar NetSuite: a sales order, then a fulfillment and an invoice.",
    "see": [
      "sell-through",
      "erp"
    ],
    "from": [
      "gaps-industries-2026-12-23:wholesale-channel"
    ]
  },
  {
    "id": "klaviyo-order-events",
    "term": "Placed Order and Ordered Product",
    "full": "Klaviyo's Shopify order metrics",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "bi-ae"
    ],
    "imp": {
      "bi-ae": "more"
    },
    "match": [
      "Placed Order",
      "Ordered Product",
      "Refunded Order",
      "Cancelled Order"
    ],
    "short": "Klaviyo events synced from Shopify: one Placed Order per order, valued with shipping, tax and tips after discounts, and one Ordered Product per unit bought.",
    "ex": "An order of 3 earrings and 1 necklace makes 1 Placed Order and 4 Ordered Product events.",
    "vs": "Shopify's net sales leave out shipping and tax and subtract refunds; Klaviyo's revenue does not subtract cancelled or refunded orders.",
    "test": "Does a partial refund fire Refunded Order? No: Klaviyo fires it only for full refunds.",
    "see": [
      "sell-through"
    ],
    "from": [
      "gaps-industries-2026-12-23:klaviyo-order-events"
    ]
  },
  {
    "id": "admin-graphql-api",
    "term": "GraphQL Admin API",
    "full": "Shopify's main API for apps",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "GraphQL Admin API",
      "Admin GraphQL API",
      "Admin API"
    ],
    "short": "Shopify's main API for apps to read and write a store's products, orders, customers and inventory, with a new dated version each quarter.",
    "ex": "`2026-10` is the latest stable version on 2026-12-23, and `2027-01` is the release candidate.",
    "vs": "The REST Admin API is legacy since 2024-10-01, and new public apps must use GraphQL since 2025-04-01.",
    "test": "What happens to calls to an unsupported version? They fall forward to the oldest supported version.",
    "see": [
      "graphql",
      "api-versioning",
      "shopify-functions"
    ],
    "from": [
      "gaps-industries-2026-12-23:admin-graphql-api"
    ]
  },
  {
    "id": "app-extension",
    "term": "App extension",
    "full": "Shopify",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "app extension",
      "app extensions",
      "checkout UI extension",
      "theme app extension",
      "web pixel extension",
      "web pixel"
    ],
    "short": "A piece of an app that Shopify runs inside its own pages, such as a checkout UI block, a theme block or a web pixel that reports events.",
    "ex": "A gift note field added to checkout by a checkout UI extension.",
    "vs": "An extension adds interface or tracking; a Shopify Function adds logic, such as a discount rule.",
    "test": "What replaces script tags since Shopify's Fall '26 Edition? Theme app extensions or web pixels.",
    "see": [
      "shopify-functions",
      "checkout-extensibility"
    ],
    "from": [
      "gaps-industries-2026-12-23:app-extension"
    ]
  },
  {
    "id": "shopify-functions",
    "term": "Shopify Functions",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "Shopify Functions",
      "Shopify Function",
      "Function API",
      "Function APIs"
    ],
    "short": "Small programs, written in Rust, JavaScript or another language that compiles to WebAssembly, that Shopify runs during checkout for discounts, delivery and payment rules and cart checks.",
    "ex": "A Function hides cash on delivery for orders over $500.",
    "vs": "Functions took over from Shopify Scripts, which retired on 2026-06-30; merchants now use apps that provide functions.",
    "test": "Can a store without Plus use a custom app with Functions? No: only Plus; public App Store apps with Functions work on any plan.",
    "see": [
      "app-extension",
      "checkout-extensibility"
    ],
    "from": [
      "gaps-industries-2026-12-23:shopify-functions"
    ]
  },
  {
    "id": "checkout-extensibility",
    "term": "Checkout extensibility",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "checkout extensibility"
    ],
    "short": "Shopify's supported way to change checkout: checkout UI extensions, Functions, web pixels, payments extensions and the branding API, with some parts only on Plus.",
    "ex": "A store without Plus can add apps to the Thank you and Order status pages, but not to the Information, Shipping and Payment steps.",
    "vs": "Checkout extensibility works through app extensions and Functions; Scripts retired on 2026-06-30, and apps can no longer create or update script tags.",
    "test": "Which plan does the Checkout Branding API need? Shopify Plus.",
    "see": [
      "app-extension",
      "shopify-functions"
    ],
    "from": [
      "gaps-industries-2026-12-23:checkout-extensibility"
    ]
  },
  {
    "id": "shopify-markets",
    "term": "Shopify Markets",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "Shopify Markets"
    ],
    "short": "Shopify's model for selling to groups of buyers, picked by conditions such as country, that sets the currency, price lists, languages and domains for each.",
    "ex": "A Canada market prices in Canadian dollars with its own price list and its own subfolder of the store.",
    "vs": "A market is chosen by the buyer's conditions; its ID or handle is not stable enough to target in code.",
    "test": "Two markets match a buyer. Which applies? The most specific one; nested markets inherit from their parent.",
    "see": [
      "admin-graphql-api"
    ],
    "from": [
      "gaps-industries-2026-12-23:shopify-markets"
    ]
  },
  {
    "id": "merchant-center",
    "term": "Google Merchant Center",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "Merchant Center",
      "Google Merchant Center"
    ],
    "short": "Where sellers keep product data for Google Shopping ads, free listings and other Google surfaces, and see which items are disapproved and why.",
    "ex": "An item is disapproved for a mismatched price after the site ended a sale but the feed kept the sale price.",
    "vs": "Merchant Center holds the product data; Google Ads runs the campaigns that use it.",
    "test": "Which attributes does every product need? id, title, description, link, image_link, availability and price.",
    "see": [
      "merchant-api",
      "gtin",
      "pim"
    ],
    "from": [
      "gaps-industries-2026-12-23:merchant-center"
    ]
  },
  {
    "id": "merchant-api",
    "term": "Merchant API",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "Merchant API",
      "Content API for Shopping"
    ],
    "short": "Google's API for Merchant Center, split into sub-APIs for accounts, data sources, products, inventories, reports and notifications; it replaced the Content API for Shopping, whose sunset was 2026-08-18.",
    "ex": "An integration inserts product inputs, then reads the processed products with their approval status.",
    "vs": "The Merchant API is the current API; the Content API for Shopping is retired, so old integrations must move.",
    "test": "Can a new integration use the Content API for Shopping in December 2026? No: it reached its sunset on 2026-08-18.",
    "see": [
      "merchant-center"
    ],
    "from": [
      "gaps-industries-2026-12-23:merchant-api"
    ]
  },
  {
    "id": "pim",
    "term": "PIM",
    "full": "product information management",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "PIM",
      "product information management"
    ],
    "short": "The system that holds a company's product content in one place: names, descriptions, attributes, barcodes, size charts, images and videos, for every channel.",
    "ex": "The feed takes titles and attributes from the PIM, and price and stock from the ERP.",
    "vs": "A PIM holds product information; a DAM (digital asset management system) holds media for all marketing; an ERP runs orders, stock and money.",
    "test": "A title is wrong on every channel. Where do you fix it? In the PIM or in the feed rules, not in each channel.",
    "see": [
      "erp",
      "gdsn",
      "merchant-center"
    ],
    "from": [
      "gaps-industries-2026-12-23:pim"
    ]
  },
  {
    "id": "xslt",
    "term": "XSLT",
    "full": "Extensible Stylesheet Language Transformations",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "XSLT",
      "XSL template"
    ],
    "short": "A language for turning one XML document into another document: XML, HTML or plain text such as a CSV. You write a rule for each kind of node.",
    "ex": "A stylesheet reads a client's `products.xml` and writes a Google Shopping style feed with one `item` for each product.",
    "vs": "XPath picks the nodes; XSLT uses XPath and writes the output.",
    "test": "Where does Productsup run it? On import, before the platform reads the XML, and on export, after the XML file is written.",
    "see": [
      "xpath",
      "template-rule",
      "identity-template",
      "merchant-center"
    ],
    "from": [
      "gaps-industries-2026-12-23:xslt"
    ]
  },
  {
    "id": "xpath",
    "term": "XPath",
    "full": "XML Path Language",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "XPath"
    ],
    "short": "The language that picks nodes in an XML document and computes values from them. XSLT uses it in `select` and `test`.",
    "ex": "`//product[price > 100]/@sku` gives the `sku` of every product that costs more than 100.",
    "vs": "SQL picks rows from tables; XPath picks nodes from a tree, so a path can go down to a child or up to a parent.",
    "test": "What does `//price` find in a Google Shopping feed? Nothing, because those elements are in the `g:` namespace.",
    "see": [
      "xslt",
      "xpath-predicate",
      "xml-namespace"
    ],
    "from": [
      "gaps-industries-2026-12-23:xpath"
    ]
  },
  {
    "id": "template-rule",
    "term": "Template rule (XSLT)",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "template rule"
    ],
    "short": "The building block of an XSLT stylesheet: a pattern that says which nodes it is for, and what to write when the engine meets one.",
    "ex": "`<xsl:template match=\"price\">` writes one `g:price` element for each price.",
    "vs": "A named template runs when it is called by name, like a function. A template rule runs when a node matches its pattern.",
    "test": "What happens to a node that no rule matches? A built-in rule goes on to its children and writes their text.",
    "see": [
      "xslt",
      "identity-template",
      "current-node"
    ],
    "from": [
      "gaps-industries-2026-12-23:template-rule"
    ]
  },
  {
    "id": "identity-template",
    "term": "Identity template",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "identity template",
      "identity transform",
      "identity transformation"
    ],
    "short": "A template that copies every node and attribute as it is. You add one more template for each thing that should change.",
    "ex": "The identity template plus an empty template for `cost` writes the same file without the costs.",
    "vs": "The built-in rules keep only the text; the identity template keeps the tags and attributes too.",
    "test": "When do you start with it? When most of the file stays the same and a few things change.",
    "see": [
      "template-rule",
      "xslt"
    ],
    "from": [
      "gaps-industries-2026-12-23:identity-template"
    ]
  },
  {
    "id": "xml-namespace",
    "term": "XML namespace",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "XML namespace",
      "namespace prefix"
    ],
    "short": "An address that keeps element names from different sources apart. A file declares it once with a short prefix, such as `g:` for Google's product attributes.",
    "ex": "`xmlns:g=\"http://base.google.com/ns/1.0\"` at the top of the file, then `<g:price>45.00 USD</g:price>`.",
    "vs": "A Linux or Kubernetes namespace separates processes or workloads; an XML namespace separates names in a file.",
    "test": "A path finds nothing and shows no error. Check first whether the elements are in a namespace that your stylesheet did not declare.",
    "see": [
      "xpath",
      "merchant-center"
    ],
    "from": [
      "gaps-industries-2026-12-23:xml-namespace"
    ]
  },
  {
    "id": "current-node",
    "term": "Current node (XSLT)",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "current node",
      "context node"
    ],
    "short": "The node that the stylesheet is working on. A path without a slash at the start begins there.",
    "ex": "In the template for `product`, `price` means the price of this product, and `//price` means every price in the file.",
    "vs": "XPath says context node. Inside square brackets that is the node being tested, and `current()` still gives the node of the template.",
    "test": "Every row shows the title of the first product. Look for a `//` inside the loop.",
    "see": [
      "xpath",
      "template-rule"
    ],
    "from": [
      "gaps-industries-2026-12-23:current-node"
    ]
  },
  {
    "id": "xpath-predicate",
    "term": "Predicate (XPath)",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "predicate",
      "XPath predicate"
    ],
    "short": "A condition in square brackets after a step of a path. Only the nodes that pass it are picked.",
    "ex": "`product[@sku = 'A200']` tests an attribute, `product[1]` a position, and `product[not(variant)]` picks products that have no variant.",
    "vs": "A SQL predicate filters rows in a `WHERE`; an XPath predicate filters nodes at one step of a path.",
    "test": "What does `//product[1]` return in a file with 12 `category` elements that each hold products? The first product of each one, so 12.",
    "see": [
      "xpath",
      "current-node"
    ],
    "from": [
      "gaps-industries-2026-12-23:xpath-predicate"
    ]
  },
  {
    "id": "xslt-engine",
    "term": "XSLT engine",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "XSLT engine",
      "Saxon",
      "libxslt",
      "xsltproc"
    ],
    "short": "The program that runs a stylesheet. It decides which version of XSLT you can use, whatever the stylesheet says at the top.",
    "ex": "`xsltproc` on a Mac uses libxslt, which runs 1.0. Saxon runs 3.0, and also 2.0 and 1.0 stylesheets.",
    "vs": "The stylesheet is your code; the engine runs it, as a database runs a SQL file.",
    "test": "`replace()` fails on your laptop and works on the platform. Why? Your engine is 1.0, and `replace()` came with 2.0.",
    "see": [
      "xslt",
      "xpath"
    ],
    "from": [
      "gaps-industries-2026-12-23:xslt-engine"
    ]
  },
  {
    "id": "erp",
    "term": "ERP",
    "full": "enterprise resource planning",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions",
      "bi-ae"
    ],
    "imp": {
      "solutions": "more",
      "bi-ae": "more"
    },
    "match": [
      "ERP",
      "enterprise resource planning"
    ],
    "short": "The system that runs a company's operations and books: orders, purchasing, stock, costs, invoices and the general ledger.",
    "ex": "NetSuite, SAP and Oracle sell ERPs; at a brand, wholesale orders and invoices live there.",
    "vs": "An ERP is the record of orders and money; a PIM is the record of product content; a CRM is the record of customers and deals.",
    "test": "Where would the feed get a product's current stock? From the ERP or the inventory system, not the PIM.",
    "see": [
      "pim",
      "edi"
    ],
    "from": [
      "gaps-industries-2026-12-23:erp"
    ]
  },
  {
    "id": "gdsn",
    "term": "GDSN",
    "full": "Global Data Synchronization Network",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "GDSN",
      "Global Data Synchronization Network",
      "data pool",
      "data pools"
    ],
    "short": "A GS1-standard network of data pools where suppliers publish product data once and the retailers connected to it receive the same data.",
    "ex": "A supplier updates a cereal's allergens in its data pool, and the retailers that carry it get the change.",
    "vs": "GDSN shares item facts between companies; EDI sends business documents such as orders and invoices.",
    "test": "Which key ties a GDSN record to the product? The GTIN.",
    "see": [
      "gtin",
      "pim",
      "edi"
    ],
    "from": [
      "gaps-industries-2026-12-23:gdsn"
    ]
  },
  {
    "id": "ucp",
    "term": "UCP",
    "full": "Universal Commerce Protocol",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "match": [
      "UCP",
      "Universal Commerce Protocol"
    ],
    "short": "An open standard, launched by Google on 2026-01-11 with Shopify, Etsy, Wayfair, Target and Walmart, for agents to search catalogs, build carts, check out and follow orders.",
    "ex": "In Shopify's UCP setup an agent publishes a profile at a well-known address and gets a trust tier.",
    "vs": "UCP covers the whole purchase; AP2 covers proof of the shopper's payment approval and plugs into UCP.",
    "test": "Who is the seller when an agent checks out through UCP? The business, which stays the merchant of record.",
    "see": [
      "acp",
      "ap2",
      "mcp"
    ],
    "from": [
      "gaps-industries-2026-12-23:ucp"
    ]
  },
  {
    "id": "acp",
    "term": "ACP",
    "full": "Agentic Commerce Protocol",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "match": [
      "ACP",
      "Agentic Commerce Protocol"
    ],
    "short": "An open-source checkout standard from OpenAI and Stripe, launched with ChatGPT's Instant Checkout on 2025-09-29, with Stripe's Shared Payment Token as the first payment method.",
    "ex": "A business publishes ACP checkout endpoints so a compatible agent can start a checkout and pass a payment token.",
    "vs": "ACP began with checkout and added carts, feeds, orders and sign-in on 2026-04-17, so it now overlaps with UCP, which Google launched.",
    "test": "Does implementing ACP list your products in ChatGPT? No: each AI platform runs its own process for which businesses take part.",
    "see": [
      "ucp",
      "network-token"
    ],
    "from": [
      "gaps-industries-2026-12-23:acp"
    ]
  },
  {
    "id": "ap2",
    "term": "AP2",
    "full": "Agent Payments Protocol",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "match": [
      "AP2",
      "Agent Payments Protocol",
      "checkout mandate",
      "payment mandate"
    ],
    "short": "An open protocol, started by Google in 2025 and given to the FIDO Alliance in 2026, that records a shopper's approval as signed mandates that merchants and payment networks can check.",
    "ex": "Open mandates: buy these shoes under $90 this week with my Visa. Closed mandates: this cart, $84.99, now.",
    "vs": "AP2 proves what was approved; a network token hides the card number.",
    "test": "Which mandate fits an agent acting alone later? An open one, holding the shopper's limits.",
    "see": [
      "ucp",
      "network-token"
    ],
    "from": [
      "gaps-industries-2026-12-23:ap2"
    ]
  },
  {
    "id": "shopify-catalog",
    "term": "Shopify Catalog",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "match": [
      "Shopify Catalog",
      "Global Catalog",
      "Storefront Catalog",
      "Catalog API"
    ],
    "short": "Shopify's structured index of merchants' products that feeds AI channels; agents search it through the Catalog API or catalog MCP servers.",
    "ex": "A store's products must be eligible for Shopify Catalog before any AI channel shows them.",
    "vs": "Shopify Catalog is for finding products; Cart MCP and Checkout MCP build carts and checkouts.",
    "test": "How do partners earn on Catalog API sales? 0.3% from Shopify on each sale they drive (Fall '26 Edition, early access).",
    "see": [
      "checkout-mcp",
      "agentic-storefronts"
    ],
    "from": [
      "gaps-industries-2026-12-23:shopify-catalog"
    ]
  },
  {
    "id": "checkout-mcp",
    "term": "Checkout MCP",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "match": [
      "Checkout MCP",
      "Cart MCP",
      "Order MCP",
      "Shop MCP"
    ],
    "short": "Shopify's MCP servers for agents: Cart MCP builds carts, Checkout MCP turns them into checkouts and completes purchases when the agent has permission, and Order MCP reads orders.",
    "ex": "Without Shop sign-in, the buyer reviews and pays on the merchant's checkout page; with it, the agent can finish after the buyer confirms.",
    "vs": "Shop MCP is a hosted server any agent can use without an API key; agent builders can also build on UCP directly.",
    "test": "Can any agent complete checkout itself? Only with Shopify's permission; otherwise the buyer finishes on the merchant's checkout.",
    "see": [
      "shopify-catalog",
      "mcp",
      "ucp"
    ],
    "from": [
      "gaps-industries-2026-12-23:checkout-mcp"
    ]
  },
  {
    "id": "agentic-storefronts",
    "term": "Agentic Storefronts",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "match": [
      "Agentic Storefronts",
      "agentic storefront",
      "Agentic plan",
      "agentic checkout"
    ],
    "short": "Shopify's feature, announced in the Winter '26 Edition (2025-12-10), that lists a store's products in AI channels such as ChatGPT, Google AI Mode and Gemini, Microsoft Copilot and Meta.",
    "ex": "Orders from AI channels show in the Shopify admin with channel or referrer attribution.",
    "vs": "Agentic Storefronts is the merchant's switch in the admin; the Catalog API and the MCP servers are what developers build with.",
    "test": "Is it on by default? Yes, for eligible stores; on the Agentic plan, agentic checkout starts switched off.",
    "see": [
      "shopify-catalog",
      "checkout-mcp"
    ],
    "from": [
      "gaps-industries-2026-12-23:agentic-storefronts"
    ]
  },
  {
    "id": "network-token",
    "term": "Network token",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "match": [
      "network token",
      "payment token"
    ],
    "short": "A stand-in for a card number, supplied through the card network, that a merchant can charge without seeing the real card; agents pay with one.",
    "ex": "With ChatGPT Wallet the merchant receives a network token instead of the full card number, and ties it to the card account with the Payment Account Reference (PAR).",
    "vs": "A network token hides the card; an AP2 mandate proves what the shopper approved.",
    "test": "Can the merchant reuse the token for another order? No: OpenAI's guide says the shopper approved only that transaction.",
    "see": [
      "ap2",
      "acp"
    ],
    "from": [
      "gaps-industries-2026-12-23:network-token"
    ]
  },
  {
    "id": "sales-tax-nexus",
    "term": "Nexus",
    "full": "sales tax nexus",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "less"
    },
    "match": [
      "nexus",
      "economic nexus",
      "physical nexus",
      "sales tax nexus"
    ],
    "short": "The link between a seller and a state that lets the state make the seller collect its sales tax: physical (an office, staff or stock there) or economic (sales into the state above its threshold).",
    "ex": "The store has economic nexus in Virginia: it sold to Virginia buyers in 450 orders last year, and Virginia's test is 200 or more.",
    "vs": "Physical nexus comes from being in the state; economic nexus, allowed since the Wayfair decision of 2018-06-21, comes from sales alone. Nexus is not registration: a seller with nexus must still register before it collects.",
    "test": "Does a seller with $60,000 of sales in 900 orders into Illinois have economic nexus in December 2026? No: since 2026-01-01 Illinois counts only sales of $100,000 or more.",
    "see": [
      "marketplace-facilitator",
      "use-tax"
    ],
    "from": [
      "gaps-industries-2026-12-23:sales-tax-nexus"
    ]
  },
  {
    "id": "marketplace-facilitator",
    "term": "Marketplace facilitator",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "less"
    },
    "match": [
      "marketplace facilitator",
      "marketplace provider"
    ],
    "short": "A platform that processes sales for other sellers and must, by state law, collect and remit the sales tax on those sales itself.",
    "ex": "Since 2025-01-01 Shopify collects, files and remits the tax on Shop channel sales, reported under SC Commerce Services Inc.",
    "vs": "A marketplace facilitator collects the tax on other sellers' sales; a merchant of record goes further and is the legal seller of each order.",
    "test": "A seller sells into Virginia only through marketplace facilitators. Must it register there? Virginia says generally not, since the facilitators collect for those sales.",
    "see": [
      "sales-tax-nexus",
      "merchant-of-record"
    ],
    "from": [
      "gaps-industries-2026-12-23:marketplace-facilitator"
    ]
  },
  {
    "id": "exemption-certificate",
    "term": "Exemption certificate",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "less"
    },
    "match": [
      "exemption certificate",
      "resale certificate"
    ],
    "short": "A form a buyer gives the seller to buy without sales tax, for example because it will resell the goods or is a tax-exempt body.",
    "ex": "The wholesaler keeps a blanket exemption certificate on file for each reseller that buys from it every month.",
    "vs": "An exemption certificate removes the tax for one buyer; a product exemption (such as groceries in some states) applies to every buyer.",
    "test": "Under the Streamlined agreement, when does a certificate protect the seller? When a complete one is obtained within 90 days of the sale, unless the seller knew it was materially false.",
    "see": [
      "use-tax"
    ],
    "from": [
      "gaps-industries-2026-12-23:exemption-certificate"
    ]
  },
  {
    "id": "use-tax",
    "term": "Use tax",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "less"
    },
    "match": [
      "use tax"
    ],
    "short": "The twin of sales tax: owed by the buyer to its own state when the seller did not tax a taxable purchase.",
    "ex": "The Illinois buyer owes use tax on an order from a remote seller that had no Illinois nexus and charged no tax.",
    "vs": "Sales tax is collected by the seller at the sale; use tax is paid by the buyer later, usually at the same rate, so the state gets the same amount either way.",
    "test": "Who pays when an out-of-state seller with no nexus charges no tax? The buyer, as use tax to its own state.",
    "see": [
      "sales-tax-nexus",
      "exemption-certificate"
    ],
    "from": [
      "gaps-industries-2026-12-23:use-tax"
    ]
  },
  {
    "id": "vat",
    "term": "VAT",
    "full": "value added tax",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "more"
    },
    "match": [
      "VAT",
      "value added tax",
      "value-added tax"
    ],
    "short": "A tax on consumption charged at every step of the chain; each business deducts the VAT it paid on its purchases, so only the final consumer bears the full tax.",
    "ex": "The French shopper pays €20 of VAT on a €100 jacket, at France's 20% standard rate.",
    "vs": "US sales tax is charged once, on the retail sale; VAT is charged on every sale, with credits in between. GST is VAT's name in Canada, Australia and some other countries.",
    "test": "A business sells €1,000 plus €200 VAT and paid €120 of VAT on its purchases. What does it pay the tax office? €80: output VAT minus input VAT.",
    "see": [
      "reverse-charge",
      "vat-one-stop-shop"
    ],
    "from": [
      "gaps-industries-2026-12-23:vat"
    ]
  },
  {
    "id": "reverse-charge",
    "term": "Reverse charge",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "less"
    },
    "match": [
      "reverse charge",
      "reverse-charge"
    ],
    "short": "The EU rule that makes a business buyer, not the seller, declare the VAT on certain cross-border sales, so the seller's invoice shows no VAT.",
    "ex": "The Irish software firm invoices its German business client without VAT and writes reverse charge on the invoice.",
    "vs": "Under the reverse charge the buyer declares the VAT; under the One Stop Shop the seller charges each consumer's VAT and declares it in one return.",
    "test": "What must a reverse charge invoice show? The buyer's VAT number and the words reverse charge (Articles 226(4) and 226(11a) of the VAT Directive).",
    "see": [
      "vat",
      "vat-one-stop-shop"
    ],
    "from": [
      "gaps-industries-2026-12-23:reverse-charge"
    ]
  },
  {
    "id": "vat-one-stop-shop",
    "term": "OSS and IOSS",
    "full": "One Stop Shop and Import One Stop Shop",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "more",
      "data-ai": "less"
    },
    "match": [
      "OSS",
      "IOSS",
      "One Stop Shop",
      "Import One Stop Shop"
    ],
    "short": "EU portals that let a seller declare VAT on cross-border sales to consumers in one return: OSS for sales within the EU above €10,000 a year, IOSS for imported parcels of €150 or less.",
    "ex": "With the IOSS, the US store charges the French shopper's VAT at checkout, so the parcel clears customs without a VAT bill at the door.",
    "vs": "OSS and IOSS are for sales to consumers; sales to businesses with a VAT number use the reverse charge instead.",
    "test": "What happens to the IOSS €150 limit? On 2026-11-09 the Council agreed to remove it from 2028-07-01; as of December 2026 the law is not yet adopted.",
    "see": [
      "vat",
      "reverse-charge",
      "de-minimis"
    ],
    "from": [
      "gaps-industries-2026-12-23:vat-one-stop-shop"
    ]
  },
  {
    "id": "merchant-of-record",
    "term": "Merchant of record",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "merchant of record",
      "merchants of record"
    ],
    "short": "The company named as the seller on a sale: it takes the payment, charges and remits the tax, and answers to tax offices for that sale.",
    "ex": "In Shopify Managed Markets, Global-e is the merchant of record, so the US merchant needs no VAT registration in Germany.",
    "vs": "A payment processor moves money while the merchant stays the seller; a marketplace facilitator collects tax for other sellers; a merchant of record is the seller itself.",
    "test": "Who is the merchant of record for B2B orders in Managed Markets? The merchant itself: B2B orders are not covered.",
    "see": [
      "importer-of-record",
      "marketplace-facilitator",
      "landed-cost"
    ],
    "from": [
      "gaps-industries-2026-12-23:merchant-of-record"
    ]
  },
  {
    "id": "importer-of-record",
    "term": "Importer of record",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "importer of record",
      "importers of record",
      "exporter of record"
    ],
    "short": "The party that answers to customs for an import: it declares the goods and owes the duty and import taxes, whoever actually pays them.",
    "ex": "Under Global-e's Shopify terms, the shopper is the importer of record and Global-e is the exporter of record.",
    "vs": "The exporter of record answers for the export from the seller's country; the importer of record answers for the import into the buyer's country.",
    "test": "Does DDP shipping always make the seller the importer of record? No: DDP says who pays the duty, and the contract and customs rules say who is importer; Global-e's terms make the shopper the importer.",
    "see": [
      "merchant-of-record",
      "incoterms",
      "landed-cost"
    ],
    "from": [
      "gaps-industries-2026-12-23:importer-of-record"
    ]
  },
  {
    "id": "de-minimis",
    "term": "De minimis (customs)",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "more",
      "dc-capacity": "less"
    },
    "match": [
      "de minimis"
    ],
    "short": "A value below which imports enter without duty or tax. The US $800 limit has been suspended for all countries since 2025-08-29 and ends by law on 2027-07-01.",
    "ex": "Since 2025-08-29 a $40 parcel from Canada to the US no longer enters free on its value alone: it needs a customs entry and pays any duty its goods owe, and Canada Post labels bought in Shopify for it must be DDP.",
    "vs": "The US limit was $800; the EU's were €22 for VAT (gone since 2021-07-01) and €150 for duty (a flat €3 per item category since 2026-07-01); the UK's is £135 until October 2028.",
    "test": "Did the Supreme Court's 2026-02-20 tariff ruling bring back the $800 exemption? No: an executive order the same day kept the suspension, and two CBP rules made it indefinite, from 2026-06-24 and, for international mail, from 2026-07-24.",
    "see": [
      "landed-cost",
      "incoterms",
      "hts"
    ],
    "from": [
      "gaps-industries-2026-12-23:de-minimis"
    ]
  },
  {
    "id": "landed-cost",
    "term": "Landed cost",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "imp": {
      "solutions": "more",
      "dc-capacity": "less"
    },
    "match": [
      "landed cost"
    ],
    "short": "The full cost of getting goods to the buyer: the price plus shipping, insurance, duties, taxes and fees.",
    "ex": "Before shipping, the shopper's landed cost for the €100 jacket is €126: the price, the €3 duty, the €2 EU handling fee and €21 of VAT on all three, all paid at checkout under DDP.",
    "vs": "The price is what the seller asks; the landed cost is what the buyer ends up paying. Buyers use the same idea to compare suppliers, as the topic 'Freight cost analysis' shows.",
    "test": "Why show duties at checkout? So the shopper pays the full landed cost up front and gets no bill at the door.",
    "see": [
      "de-minimis",
      "incoterms",
      "hts",
      "merchant-of-record"
    ],
    "from": [
      "gaps-industries-2026-12-23:landed-cost"
    ]
  },
  {
    "id": "fiscalization",
    "term": "Fiscalization",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "fiscalization",
      "fiscalisation",
      "Fiskalizacija"
    ],
    "short": "A rule that each sale, often each shop receipt, is registered with the tax office as it happens; the tax office returns a code for the receipt.",
    "ex": "In Croatia the till sends each receipt to the Tax Administration, which returns a JIR code that is printed on the receipt with a QR code.",
    "vs": "Fiscalization covers sales receipts, mostly to consumers; e-invoicing mandates cover invoices between businesses, though Croatia's Fiskalizacija 2.0 now does both.",
    "test": "What does a fiscalized receipt in Croatia carry? The JIR from the tax office, the seller's ZKI security code and a QR code.",
    "see": [
      "e-invoice",
      "invoice-clearance"
    ],
    "from": [
      "gaps-industries-2026-12-23:fiscalization"
    ]
  },
  {
    "id": "e-invoice",
    "term": "E-invoice",
    "full": "electronic invoice",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "data-ai",
      "solutions"
    ],
    "imp": {
      "data-ai": "more",
      "solutions": "less"
    },
    "match": [
      "e-invoice",
      "e-invoicing",
      "electronic invoice",
      "structured invoice"
    ],
    "short": "An invoice issued, sent and received in a structured format, usually XML, that software can process automatically; a plain PDF or a scan is not one.",
    "ex": "The Belgian supplier sends a Peppol BIS invoice in UBL; since 2026-01-01 a PDF by email is no longer a valid B2B invoice in Belgium.",
    "vs": "A PDF is a picture of an invoice for people; an e-invoice is data for software. Factur-X is both: a PDF with the XML inside.",
    "test": "Is a PDF emailed to a German business an e-invoice? No: Germany calls it an other invoice, allowed only during its transition, which ends on 2026-12-31, or on 2027-12-31 for firms with turnover up to €800,000.",
    "see": [
      "en-16931",
      "ubl",
      "peppol"
    ],
    "from": [
      "gaps-industries-2026-12-23:e-invoice"
    ]
  },
  {
    "id": "en-16931",
    "term": "EN 16931",
    "full": "European standard on electronic invoicing",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "more"
    },
    "match": [
      "EN 16931",
      "EN16931"
    ],
    "short": "The European standard for the content of an e-invoice: a list of business terms (such as BT-1, the invoice number) and rules between them, written in UBL or CII.",
    "ex": "Rule BR-CO-15 says the total with VAT (BT-112) must equal the total without VAT (BT-109) plus the total VAT (BT-110).",
    "vs": "EN 16931 defines what an invoice contains; UBL and CII are the XML syntaxes that carry it; Peppol BIS Billing 3.0 adds Peppol's own rules on top.",
    "test": "What does Implementing Decision (EU) 2026/2692 change? It publishes the 2026 edition of the standard, in force 2026-12-29, with a transition from 2027-10-01 to 2028-09-30.",
    "see": [
      "ubl",
      "cii",
      "e-invoice"
    ],
    "from": [
      "gaps-industries-2026-12-23:en-16931"
    ]
  },
  {
    "id": "ubl",
    "term": "UBL",
    "full": "Universal Business Language",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "more"
    },
    "match": [
      "UBL"
    ],
    "short": "An OASIS XML standard for business documents, also ISO/IEC 19845; one of the two syntaxes allowed for EN 16931 e-invoices, and the one Peppol uses.",
    "ex": "The access point validated the UBL invoice against Peppol BIS Billing 3.0 before sending it.",
    "vs": "UBL and CII carry the same EN 16931 content in different XML; Factur-X uses CII, Peppol uses UBL.",
    "test": "Which syntax does Peppol BIS Billing 3.0 list? UBL, for the Invoice and the Credit Note.",
    "see": [
      "cii",
      "en-16931",
      "peppol"
    ],
    "from": [
      "gaps-industries-2026-12-23:ubl"
    ]
  },
  {
    "id": "cii",
    "term": "CII",
    "full": "Cross Industry Invoice",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "more"
    },
    "match": [
      "CII",
      "Cross Industry Invoice"
    ],
    "short": "The UN/CEFACT XML syntax for invoices: the second syntax allowed for EN 16931, and the XML inside every Factur-X and ZUGFeRD file.",
    "ex": "The diagnostic agent takes the CII XML out of the Factur-X PDF and checks its totals.",
    "vs": "CII and UBL carry the same EN 16931 content; CII comes from the UN's trade standards body, UBL from OASIS.",
    "test": "A German supplier sends a ZUGFeRD invoice. Which XML is inside? CII.",
    "see": [
      "ubl",
      "factur-x",
      "en-16931"
    ],
    "from": [
      "gaps-industries-2026-12-23:cii"
    ]
  },
  {
    "id": "factur-x",
    "term": "Factur-X",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "more"
    },
    "match": [
      "Factur-X",
      "ZUGFeRD"
    ],
    "short": "A hybrid e-invoice: a PDF/A-3 file that people can read, with the CII XML inside for software. Germany calls the same standard ZUGFeRD.",
    "ex": "France accepts three formats in its mandate: UBL, CII and Factur-X.",
    "vs": "A plain PDF has no data inside. Factur-X carries the invoice data, but its MINIMUM and BASIC WL profiles are too thin to count as e-invoices in Germany.",
    "test": "Which versions come next? Factur-X 1.10 and ZUGFeRD 2.6, published 2026-12-08 and meant to apply from 2027-01-04.",
    "see": [
      "cii",
      "e-invoice"
    ],
    "from": [
      "gaps-industries-2026-12-23:factur-x"
    ]
  },
  {
    "id": "peppol",
    "term": "Peppol",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "more"
    },
    "match": [
      "Peppol",
      "Peppol access point",
      "Peppol BIS"
    ],
    "short": "A network for e-invoices and other business documents, run by OpenPeppol: certified access points exchange documents for their clients, using a shared directory and shared rules.",
    "ex": "Belgium's B2B e-invoices have travelled over Peppol since 2026-01-01.",
    "vs": "Peppol is the network and its rule set; UBL is the XML it carries; EN 16931 is the content standard underneath.",
    "test": "Name the four corners. Seller, seller's access point, buyer's access point, buyer; a tax office that receives the data is the fifth corner.",
    "see": [
      "ubl",
      "en-16931",
      "e-invoice"
    ],
    "from": [
      "gaps-industries-2026-12-23:peppol"
    ]
  },
  {
    "id": "invoice-clearance",
    "term": "Clearance model",
    "full": "invoice clearance",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "more"
    },
    "match": [
      "clearance model",
      "invoice clearance"
    ],
    "short": "An e-invoicing model in which the tax system checks each invoice before it counts or reaches the buyer, as in Italy's SdI, Poland's KSeF and Mexico's CFDI.",
    "ex": "In Italy the SdI checks every e-invoice and sends a rejection notice with a code when one fails.",
    "vs": "Post-audit: invoices are checked later, in audits. Clearance: checked first. E-reporting: the data goes to the tax office without waiting for approval. Clearance and e-reporting are both called continuous transaction controls (CTC).",
    "test": "Is Germany a clearance country as of December 2026? No, it is post-audit: invoices go straight from seller to buyer.",
    "see": [
      "e-reporting",
      "e-invoice",
      "fiscalization"
    ],
    "from": [
      "gaps-industries-2026-12-23:invoice-clearance"
    ]
  },
  {
    "id": "e-reporting",
    "term": "E-reporting",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "more"
    },
    "match": [
      "e-reporting"
    ],
    "short": "A model in which invoice or transaction data goes to the tax office as invoices are issued, without the tax office approving each one first.",
    "ex": "In France, sales to consumers and to foreign buyers, and some payment data, are e-reported through the company's PA.",
    "vs": "Clearance waits for the tax system's check; e-reporting just sends the data.",
    "test": "Does Belgium require e-reporting as of December 2026? Not yet: a law published on 2026-12-21 requires it from 2028-01-01.",
    "see": [
      "invoice-clearance",
      "plateforme-agreee"
    ],
    "from": [
      "gaps-industries-2026-12-23:e-reporting"
    ]
  },
  {
    "id": "vida",
    "term": "ViDA",
    "full": "VAT in the Digital Age",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "more"
    },
    "match": [
      "ViDA",
      "VAT in the Digital Age"
    ],
    "short": "The EU's 2025 package of VAT laws that makes e-invoices and near real-time reporting the rule for sales between EU countries from 2030-07-01.",
    "ex": "Under ViDA, the invoice for a sale to another EU country must be issued within 10 days, in the European standard, and its data reported.",
    "vs": "National mandates (Belgium, Poland, France) cover sales inside one country now; ViDA adds the cross-border layer in 2030 and aligns the older national systems by 2035-01-01.",
    "test": "What could EU countries do from 2025-04-14? Require domestic e-invoices without the buyer's consent.",
    "see": [
      "e-invoice",
      "e-reporting",
      "en-16931"
    ],
    "from": [
      "gaps-industries-2026-12-23:vida"
    ]
  },
  {
    "id": "plateforme-agreee",
    "term": "PA (France)",
    "full": "plateforme agréée, a platform registered by the French tax administration",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "more"
    },
    "match": [
      "plateforme agréée",
      "plateformes agréées"
    ],
    "short": "In France, a platform registered by the tax administration that sends, receives and reports e-invoices for companies; invoices in scope must go through one.",
    "ex": "Sovos says the tax administration confirmed it as a PA on 2025-12-17.",
    "vs": "A PA, formerly called a PDP, carries and reports the invoices; the tax administration runs the national directory that tells PAs where each buyer receives.",
    "test": "Can a French company send a domestic B2B e-invoice straight to its buyer? No: it goes through a PA, which routes it using the national directory.",
    "see": [
      "e-reporting",
      "e-invoice"
    ],
    "from": [
      "gaps-industries-2026-12-23:plateforme-agreee"
    ]
  },
  {
    "id": "certified-service-provider",
    "term": "Certified service provider",
    "full": "Certified service provider (CSP), US sales tax",
    "topic": "commerce",
    "topics": [
      "commerce",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions",
      "data-ai"
    ],
    "imp": {
      "solutions": "less",
      "data-ai": "less"
    },
    "match": [
      "certified service provider"
    ],
    "short": "A company certified under the Streamlined Sales and Use Tax Agreement to do a seller's sales tax work in the member states: working out the tax, filing the returns and paying the states.",
    "ex": "Avalara, Sovos and TaxCloud are certified; the member states pay for the service for sellers that qualify.",
    "vs": "Not a merchant of record: the seller stays the seller, and the certified provider only does its sales tax work.",
    "test": "A small brand sells into 20 Streamlined states. Who could file its sales tax returns for free? A certified service provider, if the brand qualifies.",
    "see": [],
    "from": [
      "gaps-industries-2026-12-23:certified-service-provider"
    ]
  },
  {
    "id": "blockchain-address",
    "term": "Blockchain address",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "pm",
      "solutions"
    ],
    "imp": {
      "pm": "more",
      "solutions": "more"
    },
    "match": [
      "blockchain address",
      "wallet address",
      "deposit address"
    ],
    "short": "The public name of an account on a blockchain, derived from its key; on Ethereum, 0x and 40 hexadecimal characters.",
    "ex": "Prime's address book lists the blockchain addresses a client may withdraw to.",
    "vs": "Anyone can send to an address, but only the private key behind it can send from it. An address is not a wallet: the wallet is the app or device that keeps the keys.",
    "test": "Can you move funds out of an address if you know only the address? No: sending needs its private key.",
    "see": [
      "crypto-wallet",
      "withdrawal-address-book"
    ],
    "from": [
      "gaps-industries-2026-12-23:blockchain-address"
    ]
  },
  {
    "id": "crypto-wallet",
    "term": "Crypto wallet",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "pm",
      "solutions"
    ],
    "imp": {
      "pm": "more",
      "solutions": "more"
    },
    "match": [
      "crypto wallet",
      "self-custodial wallet",
      "self-custody wallet"
    ],
    "short": "An app or device that keeps private keys and signs transactions; the coins themselves stay on the blockchain.",
    "ex": "A client who withdraws from Prime Vault to a self-custodial wallet holds the keys from then on.",
    "vs": "A custodian holds keys for its clients; a self-custodial wallet means the owner holds them. Neither holds coins.",
    "test": "If a wallet app is deleted, are the coins gone? No: they stay on the chain, and whoever has the keys can still move them.",
    "see": [
      "blockchain-address",
      "cold-storage"
    ],
    "from": [
      "gaps-industries-2026-12-23:crypto-wallet"
    ]
  },
  {
    "id": "cold-storage",
    "term": "Cold storage",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "cold storage",
      "cold wallet",
      "hot wallet",
      "warm wallet"
    ],
    "short": "Keeping private keys offline, away from any networked computer, for most of a custodian's assets; a hot wallet stays online for fast withdrawals.",
    "ex": "Coinbase says it generally seeks to keep no more than 2% of custody assets in hot wallets (annual report for 2025).",
    "vs": "Cold is safest and slowest, hot is fastest and most exposed, and in some designs a warm or standby wallet refills the hot one.",
    "test": "Why does a Prime Vault withdrawal take hours, not minutes? The client's approvers must reach consensus, a video call may be needed, and cold storage withdrawals are processed in batches, usually in two to three hours.",
    "see": [
      "qualified-custodian",
      "consensus-approval"
    ],
    "from": [
      "gaps-industries-2026-12-23:cold-storage"
    ]
  },
  {
    "id": "gas-fee",
    "term": "Gas fee",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "pm",
      "solutions"
    ],
    "imp": {
      "pm": "more",
      "solutions": "more"
    },
    "match": [
      "gas fee",
      "gas price",
      "gwei",
      "priority fee"
    ],
    "short": "The fee for an Ethereum transaction: the units of gas used times the sum of the base fee and a tip, paid in ETH.",
    "ex": "A plain ETH transfer uses 21,000 gas; at a 10 gwei base fee and a 2 gwei tip it costs 0.000252 ETH.",
    "vs": "The base fee is burned, and the tip (priority fee) goes to the validator. A gwei is a billionth of an ETH.",
    "test": "Can an ordinary address that holds only USDC send it? Not by itself: the fee must be paid in ETH.",
    "see": [
      "finality"
    ],
    "from": [
      "gaps-industries-2026-12-23:gas-fee"
    ]
  },
  {
    "id": "finality",
    "term": "Finality",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "pm",
      "solutions"
    ],
    "imp": {
      "pm": "more",
      "solutions": "more"
    },
    "match": [
      "finality"
    ],
    "short": "The point after which a blockchain transaction cannot be reversed; Ethereum finalizes a block in about 15 minutes.",
    "ex": "A custodian credits a deposit only once the block that holds it meets its rule for that chain, on Ethereum finality.",
    "vs": "Confirmations are blocks built on top; finality is a formal mark. Bitcoin has only confirmations, each of which makes a change harder.",
    "test": "Is a transaction in the newest Ethereum block final? Not yet: finality takes about 15 minutes.",
    "see": [
      "gas-fee"
    ],
    "from": [
      "gaps-industries-2026-12-23:finality"
    ]
  },
  {
    "id": "crypto-staking",
    "term": "Staking",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "match": [
      "staking",
      "staked",
      "proof of stake"
    ],
    "short": "Locking a proof of stake coin behind a validator, which uses it as a security deposit; the network pays rewards and can slash it for cheating.",
    "ex": "Prime Vault clients can stake ETH from their Vault wallet.",
    "vs": "Liquid staking adds a receipt token that can be traded; with plain protocol staking the coins cannot move until they are unstaked.",
    "test": "Can staked ETH be sold right away? No: it must be unstaked first, and the request waits in Ethereum's exit queue.",
    "see": [
      "unbonding-period",
      "slashing"
    ],
    "from": [
      "gaps-industries-2026-12-23:crypto-staking"
    ]
  },
  {
    "id": "unbonding-period",
    "term": "Unbonding period",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "match": [
      "unbonding",
      "unbonding period",
      "unstaking"
    ],
    "short": "The wait between asking to unstake and getting the coins back; 21 days for ATOM in Coinbase's Prime guide.",
    "ex": "To have ATOM out of the Vault by January 31, start unstaking by January 7: 21 days of unbonding, then approvals and a processing batch, with three spare days.",
    "vs": "Ethereum's exit wait depends on a queue and changes with demand; Cosmos (ATOM) has a fixed unbonding period.",
    "test": "Does a staked asset earn rewards while unbonding? Often not: ATOM earns nothing, but ETH keeps earning in the exit queue.",
    "see": [
      "crypto-staking"
    ],
    "from": [
      "gaps-industries-2026-12-23:unbonding-period"
    ]
  },
  {
    "id": "slashing",
    "term": "Slashing",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "less"
    },
    "match": [
      "slashing",
      "slashed"
    ],
    "short": "A penalty that destroys part of a validator's stake, mainly for provable cheating, such as proposing two blocks for one slot.",
    "ex": "On Ethereum the first penalty is 1/4096 of the validator's balance, and more if many validators are slashed in the same period.",
    "vs": "On Ethereum, being offline is not slashing: it costs about the missed rewards. Cosmos does slash for long downtime, by 0.01 percent.",
    "test": "Who may bear a slashing loss for Coinbase's customers? Coinbase's annual report says Coinbase may be responsible.",
    "see": [
      "crypto-staking"
    ],
    "from": [
      "gaps-industries-2026-12-23:slashing"
    ]
  },
  {
    "id": "qualified-custodian",
    "term": "Qualified custodian",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "qualified custodian",
      "custody rule"
    ],
    "short": "A firm the SEC custody rule accepts for holding an investment adviser's client assets: banks, registered broker-dealers, futures commission merchants and some foreign institutions.",
    "ex": "Coinbase Custody Trust Company, a New York trust company, is the qualified custodian for Prime Vault and Prime Custody.",
    "vs": "Any firm can hold assets, but only a qualified custodian meets the custody rule. A state trust company counts through the Advisers Act's definition of a bank, for crypto under the SEC staff's conditions of 2025.",
    "test": "Is a crypto exchange a qualified custodian because it holds coins? No: the status comes from the rule's list.",
    "see": [
      "trust-company",
      "omnibus-wallet"
    ],
    "from": [
      "gaps-industries-2026-12-23:qualified-custodian"
    ]
  },
  {
    "id": "trust-company",
    "term": "Limited purpose trust company",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "limited purpose trust company",
      "trust company",
      "trust charter"
    ],
    "short": "A trust company chartered for a limited purpose, such as crypto custody; in New York, NYDFS charters and supervises them.",
    "ex": "Coinbase Custody Trust Company is a New York State-chartered limited purpose trust company.",
    "vs": "A national trust bank is chartered by the OCC instead; the topic \"Fintech: payments, lending, identity and insurance\" covers Coinbase's federal charter.",
    "test": "Which regulator supervises a New York limited purpose trust company? NYDFS.",
    "see": [
      "qualified-custodian"
    ],
    "from": [
      "gaps-industries-2026-12-23:trust-company"
    ]
  },
  {
    "id": "consensus-approval",
    "term": "Consensus approval",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "consensus approval",
      "approval quorum",
      "approval policy"
    ],
    "short": "Coinbase Prime's rule that a set number of a client's approvers must approve a withdrawal or an address book change before it goes.",
    "ex": "By default every Prime withdrawal needs consensus approval in the Prime app.",
    "vs": "Approval happens among people before any key signs; multisig and MPC are about how the keys then sign.",
    "test": "Can one Prime user add a new address and withdraw to it alone? No: the address book change also needs consensus approval.",
    "see": [
      "withdrawal-address-book",
      "multisig",
      "mpc-wallet"
    ],
    "from": [
      "gaps-industries-2026-12-23:consensus-approval"
    ]
  },
  {
    "id": "multisig",
    "term": "Multisig",
    "full": "multi-signature",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "multisig",
      "multi-signature"
    ],
    "short": "An address that needs m of n separate keys to sign, with the blockchain itself checking the signatures, such as 2 of 3.",
    "ex": "A Bitcoin 2 of 3 multisig address can move funds when any two of its three key holders sign.",
    "vs": "MPC splits one key into shares, and the chain sees one ordinary signature; multisig shows several signatures on the chain.",
    "test": "Can the chain tell multisig from MPC? Yes: multisig records several signatures, MPC only one.",
    "see": [
      "mpc-wallet"
    ],
    "from": [
      "gaps-industries-2026-12-23:multisig"
    ]
  },
  {
    "id": "mpc-wallet",
    "term": "MPC wallet",
    "full": "multi-party computation",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "MPC",
      "MPC wallet",
      "threshold signature"
    ],
    "short": "A wallet whose key is split into shares held by different parties, which sign together without ever joining the key; the chain sees one normal signature.",
    "ex": "Coinbase's Prime Onchain Wallet splits its key 2 of 2 between Coinbase and mobile devices that its users control, and never assembles it.",
    "vs": "Multisig uses several whole keys and leaves several signatures on the chain.",
    "test": "Can one share holder move the funds alone? No: the agreed number of shares must sign together.",
    "see": [
      "multisig",
      "consensus-approval"
    ],
    "from": [
      "gaps-industries-2026-12-23:mpc-wallet"
    ]
  },
  {
    "id": "withdrawal-address-book",
    "term": "Address book (withdrawals)",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "address book",
      "address allowlist",
      "withdrawal allowlist"
    ],
    "short": "The list of approved addresses a client may withdraw to; in Coinbase Prime, adding one needs consensus approval.",
    "ex": "The fund's new exchange address must be in the address book before the first withdrawal to it.",
    "vs": "An IP allowlist limits where requests may come from; an address book limits where funds may go.",
    "test": "Why approve address changes on their own? So no single user can add an address and send funds to it.",
    "see": [
      "consensus-approval",
      "ip-allowlist"
    ],
    "from": [
      "gaps-industries-2026-12-23:withdrawal-address-book"
    ]
  },
  {
    "id": "omnibus-wallet",
    "term": "Omnibus wallet",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "omnibus wallet",
      "segregated wallet"
    ],
    "short": "One onchain address that holds many clients' assets, with the custodian's books recording each client's share; a segregated wallet holds one client's.",
    "ex": "Prime Custody uses an omnibus wallet, so clients trade without a sweep, but that wallet cannot stake.",
    "vs": "Segregated means one client per address, as in Prime Vault. Coinbase calls Prime Custody's omnibus wallet legally segregated, operationally commingled, and NYDFS's 2025 guidance says such a wallet may hold only client assets.",
    "test": "Does omnibus mean mixed with the custodian's own assets? No: only client assets, with a record of each share.",
    "see": [
      "prime-vault",
      "qualified-custodian"
    ],
    "from": [
      "gaps-industries-2026-12-23:omnibus-wallet"
    ]
  },
  {
    "id": "prime-vault",
    "term": "Prime Vault",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "Prime Vault",
      "Prime Custody"
    ],
    "short": "Coinbase Prime's custody-only product: assets in cold storage that can be staked, and that must be swept to the trading balance before a trade.",
    "ex": "To sell out of Prime Vault by 4:00 PM tomorrow, start the sweep today.",
    "vs": "Prime Custody lets clients trade directly, with withdrawal speeds comparable to Prime Trading, but its omnibus wallet does not stake.",
    "test": "Which product lets a client trade without a sweep? Prime Custody.",
    "see": [
      "omnibus-wallet",
      "cold-storage"
    ],
    "from": [
      "gaps-industries-2026-12-23:prime-vault"
    ]
  },
  {
    "id": "token-migration",
    "term": "Token migration",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "token migration",
      "asset migration"
    ],
    "short": "Replacing a token with a new one, on a new contract or chain, usually at a fixed ratio; the custodian converts balances or tells clients what to do before a cut-off.",
    "ex": "In November 2026 Prime Trading converted VELO to new AERO at about 0.044 each, but Prime Vault balances did not convert.",
    "vs": "A delisting ends support; a migration keeps support but swaps the asset.",
    "test": "What did a Vault client have to do in the AERO migration? Move the tokens to Prime Trading before November 2 to have them converted, or withdraw the AERO.",
    "see": [
      "asset-delisting",
      "prime-vault"
    ],
    "from": [
      "gaps-industries-2026-12-23:token-migration"
    ]
  },
  {
    "id": "asset-delisting",
    "term": "Delisting (crypto asset)",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "delisting",
      "delist",
      "delisted"
    ],
    "short": "Ending a platform's support for an asset after a notice period, so clients must withdraw or sell it.",
    "ex": "NYDFS generally expects at least 30 calendar days' written notice to customers before a delisting.",
    "vs": "A trading suspension stops trading but can leave custody and withdrawals open.",
    "test": "In New York, who hears first, the customers or NYDFS? NYDFS, at least 10 business days before the customers.",
    "see": [
      "token-migration",
      "asset-disablement"
    ],
    "from": [
      "gaps-industries-2026-12-23:asset-delisting"
    ]
  },
  {
    "id": "asset-disablement",
    "term": "Disablement (sends and receives)",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "disablement",
      "sends and receives"
    ],
    "short": "A pause of deposits and withdrawals for an asset or a network, for an upgrade or a fault; the balances stay where they are.",
    "ex": "Prime paused ATOM sends and receives on 2026-11-30 and turned them back on the next day.",
    "vs": "A disablement is temporary; a delisting ends support.",
    "test": "Does a disablement move client balances? No: it only stops assets moving in or out.",
    "see": [
      "asset-delisting"
    ],
    "from": [
      "gaps-industries-2026-12-23:asset-disablement"
    ]
  },
  {
    "id": "smart-contract",
    "term": "Smart contract",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions",
      "pm"
    ],
    "imp": {
      "solutions": "more",
      "pm": "more"
    },
    "match": [
      "smart contract",
      "contract account"
    ],
    "short": "A program stored on a blockchain that keeps state and runs when a transaction calls it; a token is a smart contract that keeps balances.",
    "ex": "USDC on Ethereum is the contract at 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48.",
    "vs": "A key-controlled account is run by whoever holds its key; a contract account is run by its code.",
    "test": "Can a smart contract start a transaction by itself? No: it acts only when a transaction from a key-controlled account calls it.",
    "see": [
      "erc-20"
    ],
    "from": [
      "gaps-industries-2026-12-23:smart-contract"
    ]
  },
  {
    "id": "erc-20",
    "term": "ERC-20",
    "full": "Ethereum Request for Comments 20",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "ERC-20",
      "ERC20"
    ],
    "short": "The standard interface for interchangeable tokens on Ethereum, with functions such as transfer and the Transfer event that every move emits.",
    "ex": "USDC is an ERC-20 token with 6 decimals.",
    "vs": "ETH is the chain's own coin, not an ERC-20 token; ETH that contracts move shows in traces, not in Transfer logs.",
    "test": "Which event does every ERC-20 move emit? Transfer, with from, to and value.",
    "see": [
      "token-decimals",
      "topic0"
    ],
    "from": [
      "gaps-industries-2026-12-23:erc-20"
    ]
  },
  {
    "id": "token-decimals",
    "term": "Token decimals",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "token decimals",
      "raw amount"
    ],
    "short": "How many decimal places a token's whole-number amounts hide; divide a raw amount by 10 to that power.",
    "ex": "USDC has 6 decimals, so a raw 2500000 is 2.5 USDC.",
    "vs": "Curated tables such as tokens.transfers already apply decimals in their amount column; raw logs do not.",
    "test": "A raw USDC value is 1000000. How many USDC is that? 1.",
    "see": [
      "erc-20"
    ],
    "from": [
      "gaps-industries-2026-12-23:token-decimals"
    ]
  },
  {
    "id": "topic0",
    "term": "topic0",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "topic0",
      "event signature"
    ],
    "short": "The first topic of an Ethereum log: the Keccak hash of the event's signature, which names the type of event.",
    "ex": "ERC-20 Transfer logs have topic0 0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef.",
    "vs": "topic1 to topic3 hold the indexed fields, such as padded addresses, and data holds the rest.",
    "test": "How do you find all ERC-20 transfers in raw logs? Filter topic0 on the Transfer hash and keep rows with no topic3, because NFT (ERC-721) transfers share the hash.",
    "see": [
      "varbinary"
    ],
    "from": [
      "gaps-industries-2026-12-23:topic0"
    ]
  },
  {
    "id": "internal-transaction",
    "term": "Internal transaction (trace)",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "internal transaction"
    ],
    "short": "A call made inside a transaction, such as one contract calling another; Dune's traces tables have one row per call, ETH that contracts moved included.",
    "ex": "ETH that a contract pays out to a user appears in ethereum.traces, not in ethereum.logs.",
    "vs": "A transaction is signed with a key; an internal transaction is a call it set off, with no signature of its own.",
    "test": "Where do you look for ETH that a contract paid out? In ethereum.traces.",
    "see": [
      "smart-contract"
    ],
    "from": [
      "gaps-industries-2026-12-23:internal-transaction"
    ]
  },
  {
    "id": "varbinary",
    "term": "varbinary",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "varbinary"
    ],
    "short": "A SQL type for raw bytes; DuneSQL stores addresses, hashes, calldata and logs as varbinary, written as 0x literals without quotes.",
    "ex": "WHERE contract_address = 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48",
    "vs": "varchar is text, so an address in quotes is text and does not equal the bytes.",
    "test": "How do you get the address out of topic1? varbinary_substring(topic1, 13, 20): the last 20 of its 32 bytes.",
    "see": [
      "dunesql",
      "uint256"
    ],
    "from": [
      "gaps-industries-2026-12-23:varbinary"
    ]
  },
  {
    "id": "uint256",
    "term": "UINT256",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "UINT256",
      "INT256"
    ],
    "short": "DuneSQL's 256-bit integer types: UINT256 from 0 to 2 to the 256th minus 1, and INT256 signed; they hold raw token amounts that overflow BIGINT.",
    "ex": "varbinary_to_uint256(data) turns a Transfer log's 32-byte amount into a number.",
    "vs": "BIGINT has 64 bits, and Trino's DECIMAL holds at most 38 digits; a UINT256 value can have 78.",
    "test": "Why not cast raw token amounts to BIGINT? They can be larger than 64 bits and overflow.",
    "see": [
      "varbinary"
    ],
    "from": [
      "gaps-industries-2026-12-23:uint256"
    ]
  },
  {
    "id": "dunesql",
    "term": "DuneSQL",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "DuneSQL"
    ],
    "short": "Dune's query engine and SQL dialect, a fork of Trino with blockchain types such as varbinary addresses and UINT256.",
    "ex": "A DuneSQL query on tokens.transfers should filter on blockchain and block_date.",
    "vs": "It is Trino SQL plus Dune's types and functions, and Dune's partitions make time filters essential.",
    "test": "Which filter matters most for speed? A time filter on block_date or block_time.",
    "see": [
      "varbinary",
      "curated-table"
    ],
    "from": [
      "gaps-industries-2026-12-23:dunesql"
    ]
  },
  {
    "id": "dex",
    "term": "DEX",
    "full": "decentralized exchange",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "DEX",
      "decentralized exchange",
      "DEX trade"
    ],
    "short": "An exchange run by smart contracts, where users usually swap tokens against a pool of tokens (an automated market maker) instead of an order book.",
    "ex": "dex.trades has one row per decoded swap event from protocols such as Uniswap and Curve.",
    "vs": "A centralized exchange matches orders in an order book on its own servers; a pool prices each swap from its token balances on the chain.",
    "test": "Is a DEX swap one Transfer log? Usually no: one for each ERC-20 token, plus the pool's Swap event. Native ETH, which Uniswap v4 pools accept, makes no Transfer log.",
    "see": [
      "order-book",
      "curated-table"
    ],
    "from": [
      "gaps-industries-2026-12-23:dex"
    ]
  },
  {
    "id": "curated-table",
    "term": "Curated table (Dune)",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "match": [
      "curated table"
    ],
    "short": "A Dune table built from decoded data across many chains and protocols, with decimals applied and prices added, such as tokens.transfers and dex.trades.",
    "ex": "tokens.transfers gives amount and amount_usd ready to add up.",
    "vs": "A raw table is copied from the chain, a decoded table is one contract's events as columns, and a curated table combines and cleans many.",
    "test": "Which is the better start for USDC volume, raw logs or tokens.transfers? tokens.transfers, with blockchain and block_date filters.",
    "see": [
      "dunesql"
    ],
    "from": [
      "gaps-industries-2026-12-23:curated-table"
    ]
  },
  {
    "id": "limit-order",
    "term": "Limit order",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "limit order",
      "resting order"
    ],
    "short": "An order to buy or sell at a set price or better; what does not fill at once can rest in the book.",
    "ex": "A buy limit order for 10 at 101.00 fills against asks up to 101.00, and any rest waits as a bid.",
    "vs": "A market order takes the best price now and never rests, so its price is not guaranteed.",
    "test": "Does a limit order always fill? No: only at its price or better.",
    "see": [
      "market-order",
      "order-book"
    ],
    "from": [
      "gaps-industries-2026-12-23:limit-order"
    ]
  },
  {
    "id": "market-order",
    "term": "Market order",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "market order"
    ],
    "short": "An order to buy or sell at once at the best price available; it fills fast, but the price is not guaranteed.",
    "ex": "A market buy for more than the best offer's size fills the rest at higher prices.",
    "vs": "A limit order caps the price but may not fill.",
    "test": "Why did a market buy fill above the quoted offer? The offer had less size than the order, or the price moved first.",
    "see": [
      "limit-order",
      "bid-ask-spread"
    ],
    "from": [
      "gaps-industries-2026-12-23:market-order"
    ]
  },
  {
    "id": "best-bid-offer",
    "term": "BBO",
    "full": "best bid and offer",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "BBO",
      "best bid and offer",
      "best bid",
      "best offer",
      "top of book"
    ],
    "short": "The highest bid and the lowest ask in the book at one moment; Databento's BBO schema gives it each second or minute.",
    "ex": "Most of Databento's options users take bbo-1s or bbo-1m instead of MBP-1.",
    "vs": "MBP-1 records every change at the top of the book, BBO samples it on a clock, and TBBO gives it only at trades.",
    "test": "Can you build BBO from TBBO? No: TBBO only has quotes at trades.",
    "see": [
      "mbp",
      "tbbo",
      "bid-ask-spread"
    ],
    "from": [
      "gaps-industries-2026-12-23:best-bid-offer"
    ]
  },
  {
    "id": "bid-ask-spread",
    "term": "Bid-ask spread",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "bid-ask spread",
      "bid/ask spread",
      "quoted spread"
    ],
    "short": "The gap between the best ask and the best bid; a market order pays it to trade at once.",
    "ex": "With the best bid at 99.50 and the best ask at 100.00, the spread is 0.50.",
    "vs": "A calendar spread is something else: a trade between two expiries of one future, whose price can be negative.",
    "test": "Which schema shows the spread through a day for many options at low cost? BBO each second or minute.",
    "see": [
      "best-bid-offer"
    ],
    "from": [
      "gaps-industries-2026-12-23:bid-ask-spread"
    ]
  },
  {
    "id": "price-time-priority",
    "term": "Price-time priority",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "price-time priority",
      "time priority",
      "pro rata matching"
    ],
    "short": "The matching rule that fills better prices first and, at one price, older orders first (FIFO).",
    "ex": "CME's FIFO uses price and time only, and a bigger size or a new price sends an order to the back.",
    "vs": "Pro rata matching splits a fill at one price by order size instead of by time.",
    "test": "Two orders rest at the best price. Which fills first under FIFO? The older one.",
    "see": [
      "limit-order",
      "maker-taker"
    ],
    "from": [
      "gaps-industries-2026-12-23:price-time-priority"
    ]
  },
  {
    "id": "maker-taker",
    "term": "Maker and taker",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "maker order",
      "taker order",
      "maker fee",
      "taker fee",
      "aggressor"
    ],
    "short": "The maker's order was resting in the book; the taker's, the aggressor's, arrived and traded against it. Exchanges often charge them different fees.",
    "ex": "An incoming sell meets a resting buy at 100: the seller is the taker, and the trade prints at 100.",
    "vs": "A post only order is rejected rather than take liquidity, so that it stays the maker.",
    "test": "Which side does a Databento trade record carry? The aggressor's.",
    "see": [
      "price-time-priority"
    ],
    "from": [
      "gaps-industries-2026-12-23:maker-taker"
    ]
  },
  {
    "id": "mbp",
    "term": "MBP",
    "full": "market by price",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "MBP",
      "MBP-1",
      "MBP-10",
      "market by price"
    ],
    "short": "Order book data added up by price level: MBP-10 has the top 10 levels (L2), and MBP-1 every change at the top of the book (L1).",
    "ex": "MBP-1 for thousands of option contracts is enormous, and BBO is usually enough.",
    "vs": "MBO has every order; MBP has only the total size at each price.",
    "test": "Can you see an order's place in line with MBP-10? No: only MBO shows each order.",
    "see": [
      "market-by-order",
      "best-bid-offer"
    ],
    "from": [
      "gaps-industries-2026-12-23:mbp"
    ]
  },
  {
    "id": "tbbo",
    "term": "TBBO",
    "full": "trades with the best bid and offer",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "TBBO"
    ],
    "short": "Databento's schema of every trade with the best bid and offer just before it; a subset of MBP-1.",
    "ex": "To check whether each fill was fair against the quote, request tbbo.",
    "vs": "BBO samples the quote on a clock; TBBO only at trades, so its quote can be stale for quiet contracts.",
    "test": "Why can TBBO's quote be old? It only updates at trades.",
    "see": [
      "best-bid-offer",
      "mbp"
    ],
    "from": [
      "gaps-industries-2026-12-23:tbbo"
    ]
  },
  {
    "id": "ohlcv-bar",
    "term": "OHLCV bar",
    "full": "open, high, low, close and volume",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "OHLCV",
      "OHLCV bar",
      "ohlcv-1d"
    ],
    "short": "A summary of trades over one second, minute, hour or day: the open, high, low and close prices and the volume.",
    "ex": "Ten years of daily closes for ES: ohlcv-1d.",
    "vs": "Bars hold trade prices only, with no bid or ask.",
    "test": "Which schema is smallest for a daily price chart? ohlcv-1d.",
    "see": [
      "mbp"
    ],
    "from": [
      "gaps-industries-2026-12-23:ohlcv-bar"
    ]
  },
  {
    "id": "futures-contract",
    "term": "Futures contract",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "futures contract",
      "contract month",
      "front month"
    ],
    "short": "An agreement to buy or sell something at a set later date; each product lists one contract per delivery month, and the nearest is the front month.",
    "ex": "ESZ6 expired on 2026-12-18, so ESH7 became the front month.",
    "vs": "An option gives a right, not a duty; a future binds both sides.",
    "test": "What does H mean in ESH7? March.",
    "see": [
      "continuous-contract",
      "symbology"
    ],
    "from": [
      "gaps-industries-2026-12-23:futures-contract"
    ]
  },
  {
    "id": "options-contract",
    "term": "Options contract",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "options contract",
      "call option",
      "put option"
    ],
    "short": "A contract that gives the right, not the duty, to buy (a call) or sell (a put) at a set strike price by a set date.",
    "ex": "One options product can have thousands of instruments, one for each strike, expiry and type.",
    "vs": "A future binds both sides to trade at expiry.",
    "test": "Why is options market data so large? Thousands of contracts, each with its own book.",
    "see": [
      "futures-contract"
    ],
    "from": [
      "gaps-industries-2026-12-23:options-contract"
    ]
  },
  {
    "id": "continuous-contract",
    "term": "Continuous contract symbol",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "continuous contract",
      "continuous symbol"
    ],
    "short": "A Databento symbol, such as ES.c.0, that picks one contract each day by a rule: nearest expiry (c), or the previous day's highest open interest (n) or volume (v).",
    "ex": "On 2026-12-21, ES.c.0 mapped to ESH7.",
    "vs": "A parent symbol (ES.FUT) asks for every contract at once, a continuous symbol for one at a time. Prices are not adjusted at a roll.",
    "test": "Why does ES.c.0 jump at a roll? It switches contracts, and the old prices are not adjusted.",
    "see": [
      "futures-contract",
      "symbology",
      "open-interest"
    ],
    "from": [
      "gaps-industries-2026-12-23:continuous-contract"
    ]
  },
  {
    "id": "open-interest",
    "term": "Open interest",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "open interest"
    ],
    "short": "The number of futures or options contracts still open: not yet closed out or delivered.",
    "ex": "ES.n.0 picks the ES contract with the most open interest at the previous day's close.",
    "vs": "Volume counts contracts traded in a period; open interest counts positions still open.",
    "test": "Can open interest fall on a busy day? Yes, if traders close more positions than they open.",
    "see": [
      "continuous-contract"
    ],
    "from": [
      "gaps-industries-2026-12-23:open-interest"
    ]
  },
  {
    "id": "stype-in",
    "term": "stype_in",
    "full": "input symbol type",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "stype_in",
      "raw_symbol"
    ],
    "short": "The request field that says what kind of symbols you sent: raw_symbol, instrument_id, parent or continuous.",
    "ex": "ES.c.0 needs stype_in continuous, and ES.FUT needs parent.",
    "vs": "stype_out is the type you want back, as in symbology.resolve.",
    "test": "Can one request mix ES.c.0 and ESH7? No: a request has one stype_in.",
    "see": [
      "symbology",
      "continuous-contract"
    ],
    "from": [
      "gaps-industries-2026-12-23:stype-in"
    ]
  },
  {
    "id": "ts-event-recv",
    "term": "ts_event and ts_recv",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": false,
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "match": [
      "ts_event",
      "ts_recv",
      "ts_in_delta"
    ],
    "short": "Databento's two main timestamps: ts_event, when the venue's matching engine got the event, and ts_recv, when Databento's capture server got the packet.",
    "ex": "Sort merged data by ts_recv, which never goes backwards for a symbol; use a stable sort, because records can share one.",
    "vs": "ts_in_delta is how long before ts_recv the venue sent the message.",
    "test": "Which timestamp can go backwards? ts_event, because the venues' clocks are not adjusted.",
    "see": [
      "market-by-order"
    ],
    "from": [
      "gaps-industries-2026-12-23:ts-event-recv"
    ]
  },
  {
    "id": "crypto-private-key",
    "term": "Private key (crypto)",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "pm",
      "solutions"
    ],
    "imp": {
      "pm": "more",
      "solutions": "more"
    },
    "match": [
      "private key"
    ],
    "short": "The secret number that controls a crypto address. It signs each transfer, and whoever holds it can move the assets.",
    "ex": "A custodian keeps its clients' keys offline and needs several people to approve before a key signs a transfer.",
    "vs": "An SSH private key signs you in to a server. A crypto private key moves money, and no one can reset it.",
    "test": "A client who keeps their own wallet lost the key. Can support recover the coins? No: only that key can sign for the address, and a blockchain has no password reset.",
    "see": [],
    "from": [
      "gaps-industries-2026-12-23:crypto-private-key"
    ]
  },
  {
    "id": "evm-event-log",
    "term": "Event log (Ethereum)",
    "topic": "crypto",
    "topics": [
      "crypto",
      "industry"
    ],
    "local": true,
    "roles": [
      "solutions",
      "pm"
    ],
    "imp": {
      "solutions": "more",
      "pm": "less"
    },
    "match": [
      "event log"
    ],
    "short": "An entry that a smart contract writes when something happens, such as a token transfer. It is stored with the transaction, and tools find it by contract address and by its topics.",
    "ex": "A USDC transfer writes a Transfer event: the sender and the receiver are topics, and the raw amount is the data.",
    "vs": "A trace shows each call inside a transaction. A log shows only what a contract chose to write.",
    "test": "Why does a plain ETH transfer leave no event log? No contract writes one: the move is in the transaction itself, or in a trace if a contract sent the ETH.",
    "see": [],
    "from": [
      "gaps-industries-2026-12-23:evm-event-log"
    ]
  },
  {
    "id": "connected-tv",
    "term": "Connected TV (CTV)",
    "topic": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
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
    "match": [
      "connected TV",
      "CTV",
      "connected television"
    ],
    "short": "Video watched through an app on an internet-connected TV: a smart TV, or a device such as Roku, Fire TV, Apple TV or Chromecast plugged into one.",
    "ex": "Testlio's posting asks for analytics and measurement checks across web, mobile and connected TV.",
    "vs": "OTT (over the top) means video sent over the internet instead of cable or satellite; CTV names the TV screen it plays on.",
    "test": "Does a Chromecast have its own advertising ID? No. Google Ad Manager says to send the ID of the phone or computer that casts to it.",
    "see": [
      "vast",
      "ssai",
      "ad-pod",
      "device-ad-id"
    ],
    "from": [
      "gaps-industries-2026-12-23:connected-tv"
    ]
  },
  {
    "id": "vast",
    "term": "VAST",
    "full": "Video Ad Serving Template",
    "topic": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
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
    "match": [
      "VAST",
      "VAST response",
      "VAST tag",
      "VAST XML"
    ],
    "short": "The IAB Tech Lab XML an ad server returns to a video player: which video file to play, and which URLs to call for the impression, each tracking event, clicks and errors.",
    "ex": "The VAST response held one InLine ad with five tracking events and two video files.",
    "vs": "VMAP schedules where the ad breaks go in a video; VAST describes the ads inside one break.",
    "test": "The response is a Wrapper. What does the player do? It follows VASTAdTagURI to the next ad server (VAST 4 players must accept five Wrappers in a chain) and fires every Wrapper's tracking URLs as well as the InLine ad's.",
    "see": [
      "vmap",
      "quartile-events",
      "vpaid",
      "reporting-discrepancy"
    ],
    "from": [
      "gaps-industries-2026-12-23:vast"
    ]
  },
  {
    "id": "vpaid",
    "term": "VPAID",
    "full": "Video Player-Ad Interface Definition",
    "topic": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
    "roles": [
      "support",
      "analyst"
    ],
    "imp": {
      "support": "more",
      "analyst": "less"
    },
    "match": [
      "VPAID"
    ],
    "short": "An older IAB interface that let an ad run its own code inside the video player. It is deprecated: VAST 4.1 (2018) took the first steps, and SIMID (VAST 4.2, 2019) and Open Measurement replace it.",
    "ex": "The CTV player rejected the ad because its only MediaFile was a VPAID script.",
    "vs": "SIMID runs only the interactive layer, in a sandbox, and leaves the video to the player; VPAID ran the video too.",
    "test": "Which VAST error code means a VPAID error? 901; a failing SIMID interactive file gives 902.",
    "see": [
      "simid",
      "open-measurement",
      "vast"
    ],
    "from": [
      "gaps-industries-2026-12-23:vpaid"
    ]
  },
  {
    "id": "simid",
    "term": "SIMID",
    "full": "Secure Interactive Media Interface Definition",
    "topic": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
    "roles": [
      "support",
      "analyst"
    ],
    "imp": {
      "support": "more",
      "analyst": "less"
    },
    "match": [
      "SIMID"
    ],
    "short": "The IAB Tech Lab standard for interactive video ads: the interactive part runs in a sandboxed frame over the video, and the publisher's player keeps control of playback.",
    "ex": "The end card with a QR code ran as a SIMID creative listed in the InteractiveCreativeFile.",
    "vs": "Open Measurement measures the ad; SIMID makes it interactive. Neither one plays the video.",
    "test": "Can a SIMID creative pause the show by itself? No. It can only ask, and the player decides, because the creative cannot reach the player directly.",
    "see": [
      "vpaid",
      "open-measurement",
      "vast"
    ],
    "from": [
      "gaps-industries-2026-12-23:simid"
    ]
  },
  {
    "id": "open-measurement",
    "term": "Open Measurement (OM SDK)",
    "topic": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
    "roles": [
      "support",
      "analyst"
    ],
    "imp": {
      "support": "more",
      "analyst": "less"
    },
    "match": [
      "Open Measurement",
      "OM SDK",
      "OMID"
    ],
    "short": "IAB Tech Lab's software kit that apps and players build in, so verification vendors' scripts can measure viewability and check delivery; VAST lists those scripts under AdVerifications.",
    "ex": "The Android TV app included the OM SDK, so the verification vendor could measure the ad on screen.",
    "vs": "VPAID-based verification ran the vendor's code inside the ad; with Open Measurement it runs beside the ad through the SDK.",
    "test": "Why is server-only SSAI tracking hard to verify? The verification scripts run on the device through the SDK, so beacons fired only from a server give them nothing to measure.",
    "see": [
      "vast",
      "vpaid",
      "ssai",
      "invalid-traffic"
    ],
    "from": [
      "gaps-industries-2026-12-23:open-measurement"
    ]
  },
  {
    "id": "vmap",
    "term": "VMAP",
    "full": "Video Multiple Ad Playlist",
    "topic": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
    "roles": [
      "support",
      "analyst"
    ],
    "imp": {
      "support": "more",
      "analyst": "less"
    },
    "match": [
      "VMAP"
    ],
    "short": "An IAB XML playlist of the ad breaks in one video: when each break starts (start, a time, a percent or end), its type, and which VAST to fetch or play for it.",
    "ex": "The VMAP had a pre-roll at start, mid-rolls at 00:10:00 and 00:20:00, and a post-roll at end.",
    "vs": "VAST describes the ads; VMAP only says where the breaks go and where to get their ads.",
    "test": "A content owner does not control the player but must set the break times. Which file helps? VMAP, which was made for that case.",
    "see": [
      "vast",
      "ad-pod"
    ],
    "from": [
      "gaps-industries-2026-12-23:vmap"
    ]
  },
  {
    "id": "ad-pod",
    "term": "Ad pod",
    "topic": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "data-ai": "less"
    },
    "match": [
      "ad pod",
      "ad pods",
      "pod bidding"
    ],
    "short": "A group of ads played one after another in one break, like a TV commercial break. OpenRTB 2.6 sells a pod as fixed slots (structured), a total time (dynamic) or both (hybrid).",
    "ex": "The 120-second dynamic pod took four 30-second ads from three buyers.",
    "vs": "An ad buffet in VAST is a set of standalone ads the player may pick from; a pod plays in its set order.",
    "test": "In a dynamic pod with mincpmpersec 0.50, what is the floor for a 30-second ad? 0.50 times 30, a 15.00 CPM.",
    "see": [
      "ssai",
      "vast",
      "ssp"
    ],
    "from": [
      "gaps-industries-2026-12-23:ad-pod"
    ]
  },
  {
    "id": "ssai",
    "term": "SSAI",
    "full": "server-side ad insertion",
    "topic": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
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
    "match": [
      "SSAI",
      "server-side ad insertion",
      "ad stitching",
      "stitching server",
      "CSAI"
    ],
    "short": "A server stitches the ads into the video stream itself, so the device plays one continuous stream; the tracking calls may then come from the server or from the device.",
    "ex": "With SSAI, the Roku app still fired the quartile beacons itself, as Roku requires.",
    "vs": "In client-side ad insertion (CSAI) the player pauses the show, fetches each ad and fires the beacons itself.",
    "test": "Third-party counts are low and come from a few data center addresses. What is the first check? Whether the stitcher sends the X-Device-IP and X-Device-User-Agent headers.",
    "see": [
      "mezzanine-file",
      "ad-pod",
      "open-measurement",
      "invalid-traffic"
    ],
    "from": [
      "gaps-industries-2026-12-23:ssai"
    ]
  },
  {
    "id": "quartile-events",
    "term": "Quartile events (VAST)",
    "topic": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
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
    "match": [
      "quartile events",
      "quartile event",
      "quartile beacons",
      "firstQuartile",
      "thirdQuartile"
    ],
    "short": "The VAST tracking calls at 25, 50 and 75 percent of an ad played continuously at normal speed (firstQuartile, midpoint, thirdQuartile), between start and complete.",
    "ex": "A 30-second ad fires firstQuartile at 7.5 seconds of play and midpoint at 15.",
    "vs": "A progress event fires at an offset you choose, such as 00:00:15; quartiles are fixed shares of the length.",
    "test": "An ad buffers for 4 seconds after start. When does midpoint fire for a 30-second ad? At 15 seconds of play, about 19 seconds after start.",
    "see": [
      "vast",
      "reporting-discrepancy"
    ],
    "from": [
      "gaps-industries-2026-12-23:quartile-events"
    ]
  },
  {
    "id": "device-ad-id",
    "term": "Device advertising ID",
    "topic": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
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
    "match": [
      "advertising ID",
      "advertising IDs",
      "IFA",
      "RIDA",
      "AFAI",
      "IDFA",
      "identifier for advertising"
    ],
    "short": "A resettable ID that a device's system gives apps for ads, such as Roku's RIDA, Amazon's AFAI or Apple's IDFA. OpenRTB sends it as device.ifa, and device.lmt says the user limited ad tracking.",
    "ex": "When the viewer limited tracking, the Roku app sent a temporary RIDA that expires after 30 days.",
    "vs": "A cookie belongs to one browser; an advertising ID belongs to the device, and the user can reset it.",
    "test": "Which ID does a Chromecast send? None of its own: Google Ad Manager says to send the casting phone's or computer's ID.",
    "see": [
      "connected-tv",
      "app-ads-txt"
    ],
    "from": [
      "gaps-industries-2026-12-23:device-ad-id"
    ]
  },
  {
    "id": "mezzanine-file",
    "term": "Mezzanine file",
    "topic": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "more",
      "data-ai": "less"
    },
    "match": [
      "mezzanine file",
      "mezzanine files"
    ],
    "short": "The high-quality source video of an ad, listed in VAST 4 and later, that a stitching server transcodes to match the stream before it can stitch the ad in.",
    "ex": "The stitcher had never seen the creative, so it skipped it with error 407 and transcoded the mezzanine file for next time.",
    "vs": "A normal MediaFile is ready to play on a device; the mezzanine file is the master copy for transcoding.",
    "test": "Why does a new creative miss its first SSAI breaks? Its mezzanine file is still being transcoded, so the stitcher skips it (error 407) until it is ready.",
    "see": [
      "ssai",
      "vast"
    ],
    "from": [
      "gaps-industries-2026-12-23:mezzanine-file"
    ]
  },
  {
    "id": "app-ads-txt",
    "term": "app-ads.txt",
    "topic": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
    "roles": [
      "support",
      "data-ai"
    ],
    "imp": {
      "support": "less",
      "data-ai": "less"
    },
    "match": [
      "app-ads.txt"
    ],
    "short": "A file on an app developer's website listing the ad sellers allowed to sell the app's ads. Buyers find the website through the app store listing, CTV app stores included.",
    "ex": "The CTV app's store page named the developer's site, and its app-ads.txt listed the exchange as a direct seller.",
    "vs": "ads.txt does the same for websites, on the site's own domain.",
    "test": "A buyer marks a CTV app's inventory unauthorized. What do you check first? That the store listing's developer URL points to the right site, and that its app-ads.txt lists the seller's account ID.",
    "see": [
      "ssp",
      "dsp",
      "device-ad-id"
    ],
    "from": [
      "gaps-industries-2026-12-23:app-ads-txt"
    ]
  },
  {
    "id": "prime-contract-change-order",
    "term": "Prime contract change order (PCCO)",
    "topic": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "prime contract change order",
      "prime contract change orders",
      "PCCO"
    ],
    "short": "The approved change to the owner's contract with the general contractor. It raises or lowers the contract sum, and the change can then be billed to the owner.",
    "ex": "The owner signed PCCO 12 for $40,000, and it went on the next owner pay application.",
    "vs": "A change order request (COR) asks for approval; the PCCO is the approved change.",
    "test": "In Procore's 2-tier setting, what goes into a PCCO? One or more potential change orders (PCOs).",
    "see": [
      "subcontractor-change-order",
      "change-order-request",
      "change-order",
      "change-event"
    ],
    "from": [
      "gaps-industries-2026-12-23:prime-contract-change-order"
    ]
  },
  {
    "id": "subcontractor-change-order",
    "term": "Subcontractor change order (SCO)",
    "topic": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "subcontractor change order",
      "subcontractor change orders",
      "SCO",
      "commitment change order",
      "commitment change orders"
    ],
    "short": "The approved change to a subcontract, so the subcontractor can bill the work. Holder calls it an SCO; Procore's standard name is a commitment change order.",
    "ex": "After the owner signed the PCCO, the project team issued an SCO for the subcontractor's $34,000.",
    "vs": "The PCCO changes what the owner pays the general contractor; the SCO changes what the general contractor pays the subcontractor.",
    "test": "The PCCO is signed but the subcontractor cannot bill. What is missing? The SCO for its share.",
    "see": [
      "prime-contract-change-order",
      "change-order",
      "back-charge"
    ],
    "from": [
      "gaps-industries-2026-12-23:subcontractor-change-order"
    ]
  },
  {
    "id": "change-order-request",
    "term": "Change order request (COR)",
    "topic": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "change order request",
      "change order requests"
    ],
    "short": "A request that bundles one or more potential change orders and asks the owner to approve them; in Procore it exists only with the 3-tier setting.",
    "ex": "COR 6 bundled three PCOs for the ductwork reroute and went to the owner with the backup.",
    "vs": "A potential change order (PCO) prices one change; a COR asks for approval of a group.",
    "test": "Does a COR change the contract sum? No. Only the approved prime contract change order does.",
    "see": [
      "prime-contract-change-order",
      "change-event",
      "change-order-tiers"
    ],
    "from": [
      "gaps-industries-2026-12-23:change-order-request"
    ]
  },
  {
    "id": "change-order-tiers",
    "term": "Change order tiers (Procore)",
    "topic": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "change order tiers",
      "change order tier"
    ],
    "short": "Procore's setting for how many steps a change takes: 1 tier is the change order alone, 2 tiers group potential change orders into it, and 3 tiers add a change order request in between.",
    "ex": "The project used 3 tiers on the prime contract because the owner signs one combined change order a month.",
    "vs": "The setting is per tool, so the prime contract and the commitments can differ.",
    "test": "Can you lower the tiers mid-project? Not without deleting every change order; commitments may only go up, from 2 to 3.",
    "see": [
      "change-order-request",
      "prime-contract-change-order",
      "subcontractor-change-order"
    ],
    "from": [
      "gaps-industries-2026-12-23:change-order-tiers"
    ]
  },
  {
    "id": "schedule-of-values",
    "term": "Schedule of values (SOV)",
    "topic": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "schedule of values",
      "schedules of values",
      "SOV"
    ],
    "short": "The contract price split into lines of work with a value each, agreed before the first payment; every pay application bills progress against those lines.",
    "ex": "The switchgear line in the schedule of values was $2,400,000.",
    "vs": "A budget is the contractor's own cost plan; the schedule of values is what the owner agreed to pay, line by line.",
    "test": "Where do change orders go? Usually on separate lines at the end of the schedule or on their own sheet, not inside the original lines.",
    "see": [
      "pay-application",
      "stored-materials",
      "retainage"
    ],
    "from": [
      "gaps-industries-2026-12-23:schedule-of-values"
    ]
  },
  {
    "id": "pay-application",
    "term": "Pay application (G702 and G703)",
    "topic": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "pay application",
      "pay applications",
      "pay app",
      "G702",
      "G703",
      "Application and Certificate for Payment"
    ],
    "short": "A contractor's monthly request for payment. On AIA forms, G702 is the cover sheet with the totals, retainage and amount due, and G703 the continuation sheet with a row per line of the schedule of values.",
    "ex": "The G703 showed $1,800,000 completed and stored on the switchgear line, 75 percent of its value.",
    "vs": "An invoice asks for a sum; a pay application shows progress on every contract line and is certified by the architect before the owner pays.",
    "test": "Which G703 column holds equipment delivered but not installed? Column F, materials presently stored.",
    "see": [
      "schedule-of-values",
      "stored-materials",
      "retainage"
    ],
    "from": [
      "gaps-industries-2026-12-23:pay-application"
    ]
  },
  {
    "id": "stored-materials",
    "term": "Stored materials",
    "topic": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "stored materials",
      "stored material",
      "materials presently stored"
    ],
    "short": "Materials or equipment delivered or stored for the job but not yet built in. A pay application can bill them in their own column, and they move to work completed when installed.",
    "ex": "Two switchgear lineups on site but not yet set were billed as stored materials, $1,200,000.",
    "vs": "Work completed is installed; stored materials are paid early, so they need proof that they exist, are protected and belong to the job.",
    "test": "On a federal fixed-price construction contract, can equipment stored off the site be paid? Only if the contract allows it and the contractor shows title and that it will be used on the job (FAR 52.232-5).",
    "see": [
      "pay-application",
      "manifest-billing",
      "retainage"
    ],
    "from": [
      "gaps-industries-2026-12-23:stored-materials"
    ]
  },
  {
    "id": "manifest-billing",
    "term": "MEP manifest billing",
    "topic": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "manifest billing",
      "MEP manifest"
    ],
    "short": "A duty in Holder's 2026 project controls postings that public sources do not define. Read it as billing for MEP equipment checked against a list of what was delivered, and ask what the manifest tracks.",
    "ex": "The engineer matched each stored switchgear lineup on the pay application to a line of the MEP manifest.",
    "vs": "Billing for stored materials is the documented practice on AIA forms; the manifest would be the list that billing is checked against.",
    "test": "What do you ask Holder? What the manifest lists, who updates it, and when an item may be billed: on delivery, in storage with title, or only when installed.",
    "see": [
      "stored-materials",
      "pay-application",
      "mep"
    ],
    "from": [
      "gaps-industries-2026-12-23:manifest-billing"
    ]
  },
  {
    "id": "mep",
    "term": "MEP",
    "full": "mechanical, electrical and plumbing",
    "topic": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "MEP",
      "mechanical, electrical and plumbing"
    ],
    "short": "The building systems trades: mechanical (heating, cooling, ventilation), electrical (power, lighting) and plumbing (water, drains). Fire protection is often grouped with them.",
    "ex": "Holder's Manassas posting asks the engineer to keep MEP manifest billing accurate.",
    "vs": "Structural and architectural work is the building itself; MEP is the systems inside it.",
    "test": "Why might MEP equipment be billed before it is installed? Large items such as generators and switchgear arrive long before they are set, and a contract can allow billing them as stored materials.",
    "see": [
      "stored-materials",
      "manifest-billing"
    ],
    "from": [
      "gaps-industries-2026-12-23:mep"
    ]
  },
  {
    "id": "space-utilization",
    "term": "Space utilization (offices)",
    "topic": "capital",
    "topics": [
      "capital"
    ],
    "local": true,
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "space utilization",
      "desk utilization",
      "office utilization",
      "office occupancy",
      "desk occupancy",
      "utilization"
    ],
    "short": "How fully an office is used: people present, from badge or booking data, compared with seats or with a capacity in square feet. Report the average and the peak.",
    "ex": "Floor 3 averaged 90 people on 120 desks, 75 percent, but Wednesday reached 118.",
    "vs": "The general term utilization is capacity in use, such as a queue's load; for offices, occupancy is how full a space is, and utilization compares it with capacity.",
    "test": "Under the federal USE IT Act, what is a building's capacity? Its usable square feet divided by 150.",
    "see": [
      "utilization",
      "desk-sharing-ratio"
    ],
    "from": [
      "gaps-industries-2026-12-23:space-utilization"
    ]
  },
  {
    "id": "desk-sharing-ratio",
    "term": "Desk sharing ratio",
    "topic": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "desk sharing ratio",
      "desk-sharing ratio",
      "desk ratio",
      "desk ratios",
      "sharing ratio"
    ],
    "short": "Assigned people per desk on a floor, such as 160 people on 120 desks, 1.33 to 1. It works only while the busiest day stays under the number of desks.",
    "ex": "With most staff in the office three days a week, the team set a sharing ratio of 1.4 to 1.",
    "vs": "Occupancy counts who is present; the sharing ratio counts who is assigned.",
    "test": "200 assigned, a peak day of 146 present, 150 desks. Can you go to 1.5 to 1, about 133 desks? Not until the peak falls below 133, for example with team days.",
    "see": [
      "space-utilization"
    ],
    "from": [
      "gaps-industries-2026-12-23:desk-sharing-ratio"
    ]
  },
  {
    "id": "move-management",
    "term": "Move management",
    "topic": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "move management",
      "move readiness"
    ],
    "short": "Planning and running the move of people into a new or renovated space: who moves where and when, IT and furniture, and the checks that the space is ready, ending with a handoff to the team that runs it.",
    "ex": "Hilton's posting puts move readiness and the handoff to local Workplace Services in the project team's closeout work.",
    "vs": "Closeout finishes the construction contract; move management gets people working in the space.",
    "test": "What must be in hand before move day in Fairfax County? The tenant's Non-Residential Use Permit, which serves as the certificate of occupancy.",
    "see": [
      "certificate-of-occupancy",
      "stacking-plan"
    ],
    "from": [
      "gaps-industries-2026-12-23:move-management"
    ]
  },
  {
    "id": "certificate-of-occupancy",
    "term": "Certificate of occupancy",
    "topic": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "certificate of occupancy",
      "certificates of occupancy",
      "Non-RUP",
      "Non-Residential Use Permit"
    ],
    "short": "The local government's approval that a building or space may be used for its purpose. In Fairfax County, Virginia, the Non-Residential Use Permit (Non-RUP) plays this role, and each commercial tenant needs one before occupying space.",
    "ex": "Movers were booked only after the county issued the Non-RUP for the renovated floor.",
    "vs": "A building permit allows construction to start; a certificate of occupancy allows people to use the finished space.",
    "test": "Can the next tenant use the last tenant's Non-RUP? No. It is not transferable and ends when the tenant leaves the space.",
    "see": [
      "move-management"
    ],
    "from": [
      "gaps-industries-2026-12-23:certificate-of-occupancy"
    ]
  },
  {
    "id": "stacking-plan",
    "term": "Stacking plan",
    "topic": "capital",
    "topics": [
      "capital"
    ],
    "roles": [
      "pm"
    ],
    "imp": {
      "pm": "more"
    },
    "match": [
      "stacking plan",
      "stacking plans"
    ],
    "short": "A drawing or table of which teams sit on which floor of a building, with their headcount and seats; the base of a move plan.",
    "ex": "The stacking plan moved Finance to floor 4 to free floor 2 for the renovation.",
    "vs": "A floor plan shows one floor's layout; a stacking plan shows the whole building, floor by floor.",
    "test": "Why update the stacking plan after a utilization study? Teams with low peaks can share a floor, which frees space without a new lease.",
    "see": [
      "move-management",
      "desk-sharing-ratio"
    ],
    "from": [
      "gaps-industries-2026-12-23:stacking-plan"
    ]
  },
  {
    "id": "vast-error-codes",
    "term": "VAST error codes",
    "topic": "ctv",
    "topics": [
      "ctv",
      "industry"
    ],
    "local": true,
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
    "match": [
      "VAST error code",
      "VAST error codes",
      "error 302",
      "error 407",
      "302",
      "401",
      "405",
      "407"
    ],
    "short": "The numbers a video player puts in the ad's Error URL when an ad fails: the 300s are wrapper problems, the 400s are problems with the video file.",
    "ex": "302: too many wrappers in a row. 401: the video file was not found. 405: the file was found but could not play. 407: the high-quality source file is still being downloaded, so the ad is skipped for now.",
    "vs": "An HTTP 401 means you are not signed in; a VAST 401 means the video file was not found. Check which system wrote the number.",
    "test": "A player reports VAST error 405. Was the video file missing? No: the player found it but could not play it.",
    "see": [],
    "from": [
      "gaps-industries-2026-12-23:vast-error-codes"
    ]
  },
  {
    "id": "route-planning",
    "term": "Route planning",
    "topic": "shipping",
    "match": [
      "route planning",
      "route optimization",
      "vehicle routing problem",
      "vehicle routing"
    ],
    "short": "Deciding which vehicle visits which stops, and in which sequence, usually so that the total distance or cost is as low as possible.",
    "more": "Testing every sequence works only up to about a dozen stops: from a fixed start, 10 stops have 3,628,800 possible sequences, but 20 stops about 2.4 billion billion. So software looks for a good plan, and may stop before it has proved that no better one exists. A real plan also has limits: the load of each vehicle, the time windows of the customers, and the working hours and breaks of the drivers. When the total load is more than all vehicles can carry at once, some drive twice, or stops are left out.",
    "ex": "Six stops need 180 boxes, and one van holds 100. So the plan needs two vans or two trips, for example with 100 and 80 boxes. A computer that tests one billion sequences per second would need about 77 years for 20 stops.",
    "vs": "The traveling salesman problem (TSP) is the case with one vehicle. Route planning usually has several vehicles, with limits: the vehicle routing problem (VRP). A routing guide is something else, often the shipper's ordered list of carriers for each lane (from one place to another).",
    "test": "Routing software sometimes returns a plan that is good but not the best, as Google says of its OR-Tools.",
    "see": [
      "dispatch-strategy",
      "routing-guide",
      "tms",
      "big-o"
    ],
    "topics": [
      "shipping"
    ],
    "roles": [
      "dc-capacity",
      "support"
    ],
    "from": [
      "missing-concepts-2026-12-24:route-planning"
    ],
    "imp": {
      "dc-capacity": "more",
      "support": "less"
    }
  }
]);

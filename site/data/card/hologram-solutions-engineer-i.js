// Written by tools/card-digest.js from career-data/interview-prep/hologram-solutions-engineer-i.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["hologram-solutions-engineer-i"] = {
 "first": [
  "takehome",
  "method",
  "patterns"
 ],
 "market": "market-hologram",
 "short": [
  "What decides this loop: whether you can get a customer's devices online and keep them there: SIM provisioning, device configuration, connectivity troubleshooting from logs, API responses and device configs, Level 2 escalations, runbooks and Help Center articles, and AI-driven support tooling (as of 2026-12-11).",
  "The take-home comes second, right after a 15-minute intro with the hiring manager, and takes 45 to 60 minutes (as of 2026-12-11). Its content is not public; no reports either way. Expect it to look like the job [inferred from JD].",
  "The one case to practice: \"A customer's tracker shows as connected but sends no data.\" Follow Hologram's own order: SIM state in the dashboard, coverage and radio technology, roaming, the APN, an SMS test (SMS does not use the APN, so it proves the device is registered), a data test, the SIM in an unlocked phone, the status page, then modem diagnostics with AT commands (as of 2026-12-23, date read). A zero-byte session means the device attached but passed no data; a wrong APN is one cause, and many of them in a row can mean a device stuck reconnecting (as of 2026-12-23, date read).",
  "Biggest gap: hands-on cellular networks, IoT devices, radio access technologies (RATs), eUICC, TCP/IP, UDP and MQTT (report 163). Honest answer: \"I have not deployed cellular devices. I have debugged data systems from logs and API responses, and I have learned how a Hologram SIM connects: profile, APN, registration, data session.\"",
  "Your strongest card: AI tooling in real support work, which the posting requires (as of 2026-12-11): [Efficiency] Support processing time at Volvo Cars (GPT classifier, 90%).",
  "Why Hologram: Conductor (April 2026) switches eUICC profiles over the air with rules-based failover, and 2G and 3G networks are shutting down across 2025 and 2026, so many fleets must move."
 ],
 "steps": {
  "rows": [
   [
    "Hiring Manager Intro",
    "15 min; platform not stated",
    "Hiring manager",
    "Motivation, customer-facing work, fit"
   ],
   [
    "Take-Home Technical Assessment",
    "45 to 60 min; platform and tasks not stated",
    "No live person",
    "Troubleshooting and a written answer [inferred from JD]"
   ],
   [
    "Peer Technical Interview",
    "60 min",
    "Solutions engineers (peers)",
    "Connectivity, protocols, scripting, SQL, APIs"
   ],
   [
    "Cross-Team Interview",
    "30 min",
    "Another team (not named)",
    "Working with product, engineering and sales"
   ],
   [
    "Area Leadership Interview",
    "60 min",
    "Leader of the area (not named)",
    "Escalations, onboarding, priorities"
   ],
   [
    "Executive Interview",
    "30 min",
    "An executive (not named)",
    "Values and motivation"
   ]
  ]
 },
 "ask": [
  "Your product page offers Conductor for early access, and an older guide still calls it alpha. How much of onboarding is now setting up profile policies and failover, and how does the team learn it?",
  "With 2G and 3G shutting down in 2025 and 2026, how many escalations are migrations of older devices?",
  "Which AI-driven support tools does the team run today, and what should a new solutions engineer improve first?",
  "Of your Level 2 escalations, how many turn out to be device or firmware problems rather than SIM or carrier problems?",
  "How do you measure a successful onboarding: time to the first data session, devices live, or tickets in the first 90 days?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "takehome"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "method",
    "patterns"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tcp",
    "ip"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "market-hologram"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "messages"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "api",
    "api-fault"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "sql",
    "scripts",
    "code-data"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tam-account"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "reply",
    "explain"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "rounds-solutions"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "why"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pm-implement"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "incident"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rag",
    "aieval"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "net-tools",
    "dns",
    "http"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "leader",
    "stories",
    "limit",
    "questions"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "objections"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-ai"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-how"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "discovery"
   ]
  }
 ]
};

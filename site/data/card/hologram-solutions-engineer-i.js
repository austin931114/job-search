// Written by tools/card-digest.js from career-data/interview-prep/hologram-solutions-engineer-i.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["hologram-solutions-engineer-i"] = {
 "id": "hologram-solutions-engineer-i",
 "employer": "Hologram",
 "title": "Solutions Engineer I",
 "tracker": 163,
 "score": "3.8",
 "status": "Applied",
 "job": "solutions",
 "line": "six printed steps: a 15-minute hiring manager intro, a 45 to 60 minute take-home, a 60-minute peer technical interview, a 30-minute cross-team interview, a 60-minute area leadership interview and a 30-minute executive interview, with no recruiter screen printed and time to offer not reported (as of 2026-12-11).",
 "risk": "the posting asks for hands-on cellular networks, IoT devices, radio access technologies, eUICC, TCP/IP, UDP and MQTT, which you have not used (report 163), and the take-home and the 60-minute peer technical interview come right after the 15-minute intro.",
 "first": [
  "takehome",
  "method",
  "patterns"
 ],
 "short": [
  "What decides this loop: whether you can get a customer's devices online and keep them there: SIM provisioning, device configuration, connectivity troubleshooting from logs, API responses and device configs, Level 2 escalations, runbooks and Help Center articles, and AI-driven support tooling (as of 2026-12-11).",
  "The take-home comes second, right after a 15-minute intro with the hiring manager, and takes 45 to 60 minutes (as of 2026-12-11). Its content is not public; no reports either way. Expect it to look like the job [inferred from JD].",
  "The one case to practice: \"A customer's tracker shows as connected but sends no data.\" Follow Hologram's own order: SIM state in the dashboard, coverage and radio technology, roaming, the APN, an SMS test (SMS does not use the APN, so it proves the device is registered), a data test, the SIM in an unlocked phone, the status page, then modem diagnostics with AT commands (as of 2026-12-23, date read). A zero-byte session means the device attached but passed no data; a wrong APN is one cause, and many of them in a row can mean a device stuck reconnecting (as of 2026-12-23, date read).",
  "Biggest gap: hands-on cellular networks, IoT devices, radio access technologies (RATs), eUICC, TCP/IP, UDP and MQTT (report 163). Honest answer: \"I have not deployed cellular devices. I have debugged data systems from logs and API responses, and I have learned how a Hologram SIM connects: profile, APN, registration, data session.\"",
  "Your strongest card: AI tooling in real support work, which the posting requires (as of 2026-12-11): [Efficiency] Support processing time at Volvo Cars (GPT classifier, 90%).",
  "Why Hologram: Conductor (April 2026) switches eUICC profiles over the air with rules-based failover, and 2G and 3G networks are shutting down across 2025 and 2026, so many fleets must move."
 ],
 "steps": {
  "lead": "Typical: the six steps printed on the posting, with no recruiter screen printed (as of 2026-12-11). Time to offer is not reported. Earlier Solutions Engineer I postings printed other loops, one with a CEO interview, a reference check and a background check (dates not shown, as of 2026-12-23, date read); the current posting names none of these. Hologram's sales postings add an email Q&A with the CEO; this loop does not (as of 2026-12-23).",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
  ],
  "notes": []
 },
 "ask": [
  "Your Conductor guide still calls Conductor alpha, with SGP.32 SIMs in limited supply. How much of onboarding is now setting up profile policies and failover, and how does the team learn it?",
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
   ],
   "why": "step 2 of 6."
  },
  {
   "tier": "more",
   "ids": [
    "method",
    "patterns"
   ],
   "why": "the core of the peer technical round."
  },
  {
   "tier": "more",
   "ids": [
    "tcp",
    "ip"
   ],
   "why": "TCP/IP and UDP are named requirements."
  },
  {
   "tier": "more",
   "ids": [
    "messages"
   ],
   "why": "has MQTT, under AWS IoT Core."
  },
  {
   "tier": "more",
   "ids": [
    "api",
    "api-fault"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "sql",
    "scripts",
    "code-data"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "AI tooling in support is a named requirement."
  },
  {
   "tier": "more",
   "ids": [
    "onboarding"
   ],
   "why": "first order to production."
  },
  {
   "tier": "more",
   "ids": [
    "writing",
    "reply",
    "explain"
   ],
   "why": "runbooks, Help Center articles, customer replies."
  },
  {
   "tier": "more",
   "ids": [
    "rounds-solutions"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "hire-manager"
   ],
   "why": "the 15-minute hiring manager intro, step 1 of 6."
  },
  {
   "tier": "more",
   "ids": [
    "pm-implement"
   ],
   "why": "onboarding from first order to production is named; an onboarding plan."
  },
  {
   "tier": "less",
   "ids": [
    "incident"
   ],
   "why": "a fleet outage case; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "rag",
    "aieval"
   ],
   "why": "for the AI support tooling."
  },
  {
   "tier": "less",
   "ids": [
    "net-tools",
    "dns",
    "http"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "leader",
    "stories",
    "why",
    "limit",
    "questions"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "objections"
   ],
   "why": "the role is post-sales and the printed loop has no sales step, but the cross-team interview's team is not named, so a customer objection or a handoff with Sales could still come up; no reports either way (as of 2026-12-11)."
  },
  {
   "tier": "less",
   "ids": [
    "oa-ai"
   ],
   "why": "the posting does not say whether AI tools are allowed in the take-home; ask."
  },
  {
   "tier": "less",
   "ids": [
    "ind-how"
   ],
   "why": "for \"why IoT connectivity now?\" in the executive round."
  },
  {
   "tier": "less",
   "ids": [
    "demo"
   ],
   "why": "no step is named a demo, but the posting lists the steps by name and length only and does not rule one out (as of 2026-12-11); the peer technical or area leadership interview could ask you to walk through your take-home or show how you would set up a customer's devices [inferred]."
  }
 ],
 "missing": [
  "Cellular IoT basics: SIM identifiers (ICCID, IMSI, IMEI), network registration and the data session, the APN, roaming and multi-carrier profiles, radio technologies (2G, 3G, LTE Cat-1, LTE-M, NB-IoT) and the network shutdowns, eUICC and SGP.32, and AT commands to query a modem. A word search of the site finds no \"eUICC\", \"LTE-M\", \"NB-IoT\" or \"roaming\".",
  "MQTT on unreliable links: brokers, topics, QoS levels, keep-alive and reconnects (the site covers MQTT only inside AWS IoT Core)."
 ],
 "market": "market-hologram"
};

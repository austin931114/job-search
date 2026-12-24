// Written by tools/card-digest.js from career-data/interview-prep/deepgram-people-ai-operations-specialist.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["deepgram-people-ai-operations-specialist"] = {
 "first": [
  "project",
  "ai-tools",
  "agents"
 ],
 "short": [
  "The evidence is thin. Deepgram publishes no steps for this role, and nobody has reported a People, HR or People-tools interview there ( to). The steps below come from Deepgram's one published process (a Singapore solutions engineer, 2026-12-02) and from 14 Glassdoor search summaries for other roles ( to). How sure: Medium on what the interviews ask, because the employer states it; Low on the steps.",
  "What decides it: the walk-through. All 35 Deepgram postings tell candidates to expect to \"walk us through a workflow you built\" and to say where they drew the line between AI and their own judgment (as of 2026-12-23). Prepare 5 minutes on the Proptimal agent: what the model may do, what a person approves, what the deterministic engine computes, and how you measured cost. Keep it consistent with the tool you described on the application form.",
  "The four operating principles are named as what you are judged on (as of 2026-12-23): Compress before you communicate, Resist entropy, Solve the category, Work at the frontier. Have one short true story for each (see Values).",
  "The case to practice [inferred from JD]: the first People workflow you would automate, for example new-hire questions answered by an agent over the policy documents, with a hand-off to a person; how you would measure time saved; and how you would keep employee data safe (permissions, logs, no personal data in prompts).",
  "Biggest gap: the People tools (Ashby, BambooHR, Lattice, Pave, Carta) and the identity stack (Okta, Google Workspace) are new to you. Honest answer: \"I haven't used them. I connect systems through their APIs, so I'd start with what each tool sends and stores.\" The posting says the tools can be learned on the job.",
  "Why us, and one warning: Deepgram runs itself as an agentic company and asks every hire to build their own agents. With OfOne bought, an agreement to buy Daily, a Singapore office and 35 open postings, onboarding volume is the likely pain [inferred]. Five of the six 2026 reports seen describe slow or no follow-up, so ask for the timeline in the first call [candidate reports only].",
  "Corrected on 2026-12-23 (review): the card counted four of five; a search summary on 2026-12-23 added an October 2026 Marketing report of a rejection more than two weeks after the second round."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter screen",
    "A call; length not reported",
    "A recruiter",
    "Experience, motivation and logistics (Singapore process); background and interest in the role (revenue operations analyst, January 2026)"
   ],
   [
    "Hiring manager",
    "Not reported for this role; the Singapore process has a talk on technical depth and customer impact",
    "Probably the Director of People Operations, the role's stated partner [inferred from JD]",
    "Which People workflow you would automate first, how you would measure it, where a person must approve [inferred from JD]"
   ],
   [
    "Walk-through of a workflow you built",
    "Stated in every posting; format and length not reported; it may be live on your screen [inferred]",
    "Not reported",
    "Your build, and where you drew the line between AI and your own judgment"
   ],
   [
    "Practical exercise or take-home",
    "Not reported for this role. Singapore: a practical assessment with discovery, solution design and a short hands-on exercise. Engineering: a take-home to build a basic app, then a 2.5-hour virtual onsite (about 2024), or a take-home and then a 90-minute demo adding features (undated)",
    "Not reported",
    "A small build, or the design of an automation [inferred from JD]"
   ],
   [
    "Panel or final round",
    "Not reported for this role. Singapore: a cross-functional panel, then a live demo and architecture walk-through of a past win. Sales: the COO and a presentation. Customer success (2021 to 2024): senior leadership and a churn case review, or a final panel presentation",
    "Possibly Talent, IT, Security and Finance, the groups the posting names [inferred from JD]",
    "The four principles, work across teams, care with employee data"
   ]
  ]
 },
 "ask": [
  "Which People workflow costs the team the most time today, recruiting in Ashby and Metaview or onboarding, and which one should the first agent take on?",
  "With OfOne joining, Daily on the way and a new Singapore office in 2026, how many new hires and countries must the onboarding experience cover in its first year?",
  "Anthropic's case study describes a shared deepgram/agents repository of skills and human sign-off on every production change. Will People automations live in that repository and go through the same review?",
  "Which employee data may an agent read, and which actions always need a person's approval, such as offers, pay in Pave or equity in Carta?",
  "How will you judge the first 90 days: hours saved, fewer questions reaching the People team, or new-hire survey scores?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "project"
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
    "agents"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "mcp-build"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "why-that"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "discovery"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ai-biz"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ipaas"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "rag"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "aieval"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-access"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-live"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dash"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "metrics"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "vague"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "reply"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "signin"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "access-life"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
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
    "recruiter"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "takehome"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "leader"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "limit"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "aicost"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "gov"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-voice"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-revops"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "questions"
   ]
  }
 ]
};

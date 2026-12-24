// Written by tools/card-digest.js from career-data/interview-prep/deepgram-people-ai-operations-specialist.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["deepgram-people-ai-operations-specialist"] = {
 "id": "deepgram-people-ai-operations-specialist",
 "employer": "Deepgram",
 "title": "People AI Operations Specialist",
 "tracker": 158,
 "score": "4.2",
 "status": "Applied",
 "job": "ai-eng",
 "line": "(inferred) a recruiter screen, a hiring manager talk, a practical exercise, a cross-functional panel and a live demo of a past win, as in Deepgram's Singapore process (2026-12-02), with the walk-through of a workflow you built that every posting promises; time to offer 22 days on average for all Deepgram roles [candidate reports only].",
 "risk": "no one has reported a People interview at Deepgram and its People tools are new to you, so the walk-through of the Proptimal agent has to carry the loop; and follow-up is often slow, so ask for the timeline in the first call.",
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
  "lead": "Typical: not published for this role, and timing not reported for it (as of 2026-12-23). Glassdoor gives an average of 22 days for all Deepgram roles (search summary, 2026-12-23) [candidate reports only]. A third-party guide for engineering roles says 3 to 5 weeks (published 2026-05-06, updated 2026-07-12; aggregator, not counted). No report covers this title or any People role, so every step below comes from nearby roles: the Singapore Senior Pre-Sales Solutions Engineer process that Deepgram prints in that posting (2026-12-02;; an earlier repo note recorded the same pattern,) and Glassdoor search summaries for engineering, sales and customer success loops [candidate reports only]. The shape for this role is inferred from the posting.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
  ],
  "notes": [
   "Online test: none reported by name for any Deepgram role. One engineering candidate described a coding task with six conflicting test cases (date not shown) [candidate reports only]; it may have been a test or a take-home.",
   "The careers page gives no steps, only a warning about fake recruiters; real recruiting mail comes only from an @deepgram.com address.",
   "Posting check: still listed on 2026-12-23 in the People department, remote in the US, pay unchanged."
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
   ],
   "why": "every posting says to expect a walk-through of a workflow you built."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "the posting's AI-first block asks you to verify and stand behind what an agent produces, and to say where AI stopped and your judgment began."
  },
  {
   "tier": "more",
   "ids": [
    "agents"
   ],
   "why": "agents that answer, gather, start processes and complete defined actions, with human-in-the-loop controls and escalation paths."
  },
  {
   "tier": "more",
   "ids": [
    "why-that"
   ],
   "why": "the walk-through will ask why each choice, what broke and what you would change [inferred from JD]."
  },
  {
   "tier": "more",
   "ids": [
    "demo"
   ],
   "why": "the walk-through may be live; Deepgram's one published process ends with a live demo of a past win, and an engineering loop had a 90-minute demo adding features."
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ],
   "why": "the four principles are what you are judged on, and difficult stakeholders is a reported question."
  },
  {
   "tier": "more",
   "ids": [
    "ai-biz"
   ],
   "why": "picking high-impact uses, measuring time saved, and safeguards for sensitive workflows are all named duties."
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "REST APIs, webhooks and JSON are required."
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
   ],
   "why": "connecting People tools through APIs, webhooks and platforms such as Zapier, Workato or n8n is named; its deeper text covers Zapier, Make and n8n."
  },
  {
   "tier": "more",
   "ids": [
    "ipaas"
   ],
   "why": "the People tools the posting names (Ashby, BambooHR, Lattice, Pave and Carta), what each holds, how a hire's record moves between them through APIs and webhooks, and onboarding and offboarding as one flow."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "working Python is required, and a light hands-on task is possible [inferred from JD]."
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ],
   "why": "working SQL is required."
  },
  {
   "tier": "more",
   "ids": [
    "rag"
   ],
   "why": "internal knowledge bases are named, and an agent over policy documents must respect who may see what."
  },
  {
   "tier": "more",
   "ids": [
    "aieval"
   ],
   "why": "you must verify what an agent produces and measure quality and consistency."
  },
  {
   "tier": "more",
   "ids": [
    "design-access"
   ],
   "why": "access controls and security work with IT and Security are named."
  },
  {
   "tier": "more",
   "ids": [
    "design-live"
   ],
   "why": "turning successful prototypes into production tools with Engineering and IT is named."
  },
  {
   "tier": "more",
   "ids": [
    "dash"
   ],
   "why": "people analytics and dashboards are named."
  },
  {
   "tier": "more",
   "ids": [
    "metrics"
   ],
   "why": "ARR per employee is the posting's example; define it so two people get the same number."
  },
  {
   "tier": "more",
   "ids": [
    "vague"
   ],
   "why": "the role turns messy People processes into workflows and asks for comfort with ambiguity."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "explaining technical trade-offs to non-technical partners is required."
  },
  {
   "tier": "more",
   "ids": [
    "writing"
   ],
   "why": "documenting what you build so others can maintain it is named; its help-article and runbook parts fit."
  },
  {
   "tier": "more",
   "ids": [
    "signin"
   ],
   "why": "Okta and Google Workspace are in the stack the posting lists as a plus, and onboarding and access controls are named duties; its SCIM part covers creating and removing accounts for joiners and leavers. Moved down on 2026-12-23 (review), because the posting lists the identity stack only as a plus."
  },
  {
   "tier": "more",
   "ids": [
    "access-life"
   ],
   "why": "onboarding is a named duty : accounts from the HR record on day one, and the leaver's last day, with the laptop and data handover."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "Ashby, BambooHR, Lattice, Pave, Carta and the identity stack are named and not in your CV; its Google Workspace part covers Apps Script, a plus in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "hire-fit"
   ],
   "why": "People is a new domain for you, and the role asks 1 to 3 years."
  },
  {
   "tier": "more",
   "ids": [
    "recruiter"
   ],
   "why": "Deepgram's one published process starts with a recruiter screen on experience, motivation and logistics, and most reported Deepgram loops start with a recruiter."
  },
  {
   "tier": "more",
   "ids": [
    "hire-intro"
   ],
   "why": "background and experience were asked in a January 2026 Deepgram screen."
  },
  {
   "tier": "more",
   "ids": [
    "why"
   ],
   "why": "interest in the role was asked in the same screen."
  },
  {
   "tier": "more",
   "ids": [
    "hire-manager"
   ],
   "why": "the published process and the sales and customer success loops have a manager talk; here, probably the Director of People Operations [inferred from JD]."
  },
  {
   "tier": "less",
   "ids": [
    "takehome"
   ],
   "why": "engineering loops had take-homes; no reports either way for this role."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "not named in the posting; one engineering task had six conflicting test cases; no reports either way for this role."
  },
  {
   "tier": "less",
   "ids": [
    "leader"
   ],
   "why": "sales loops met the COO and customer success loops senior leadership; no reports either way for this role."
  },
  {
   "tier": "less",
   "ids": [
    "limit"
   ],
   "why": "questions on the People tools will pass what you know; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "aicost"
   ],
   "why": "not named, but it backs the prompt caching number in your walk-through; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "aidata"
   ],
   "why": "people analytics that an AI tool reads; not named; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "gov"
   ],
   "why": "written for public data, but its personal data rules and its hiding of small counts apply to people dashboards, which must protect employee data; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ],
   "why": "Deepgram sells API services and the posting's example metric is ARR per employee; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-revops"
   ],
   "why": "written for sales operations; its part on a small live change during a walkthrough fits [inferred]; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "hire-follow"
   ],
   "why": "five 2026 reports describe slow or no follow-up."
  }
 ],
 "missing": [
  "Interview notes (Metaview): what the tool holds and how it fits beside the applicant tracking system; no match for Metaview. Narrowed on 2026-12-23: Integration platforms: iPaaS, managed ELT and system flows (`ipaas`) now covers the other people systems (Ashby, BambooHR as the HRIS, Lattice, Pave and Carta): what each holds and how a hire's record moves between them through APIs and webhooks.",
  "First-week tasks and a new hire's policy questions as steps of the onboarding workflow. Narrowed on 2026-12-23: `ipaas` now treats onboarding and offboarding as one workflow (one trigger per event, one ID through every system, the BambooHR termination as the leaver's trigger), and Access lifecycle: joiners, movers and leavers (`access-life`) covers accounts from the HR record, the laptop and the reverse on the last day.",
  "A Slack app or bot that asks a person to approve before it acts (slash commands, buttons, events): no match for Slack app, Slack bot or slash command anywhere in site/data."
 ]
};

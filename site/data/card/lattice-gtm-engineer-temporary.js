// Written by tools/card-digest.js from career-data/interview-prep/lattice-gtm-engineer-temporary.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["lattice-gtm-engineer-temporary"] = {
 "id": "lattice-gtm-engineer-temporary",
 "employer": "Lattice",
 "title": "GTM Engineer (Temporary)",
 "tracker": 178,
 "score": "3.1",
 "status": "Applied",
 "job": "gtm",
 "line": "Lattice prints no steps for this role; engineering reports describe a phone screen, a take-home and an onsite of about 5 hours (2026), and a 2017 loop had a values interview [candidate reports only]; expect a recruiter screen, the hiring manager, maybe a build exercise, then a panel (inferred).",
 "risk": "the posting asks for 4 to 7 years in RevOps, Sales Ops or GTM systems and hands-on Salesforce, which you do not have (report 178), and the seat is a six-month contract whose conversion is not promised (as of 2026-12-23).",
 "first": [
  "agents",
  "salesops",
  "crm-data"
 ],
 "short": [
  "What decides this loop: whether you can both set an AI roadmap for Sales, Marketing and Customer Success and personally build the tools: weekly forecasting risk analysis, executive business review generation, pipeline health and inspection, revenue summaries and anomaly detection, using LLM workflows, APIs, SQL, Python and Salesforce data (as of 2026-12-23).",
  "It is revenue operations with AI, not lead generation: the posting names no Clay, enrichment, lead scoring or outbound (as of 2026-12-23). Learn the numbers a sales leader watches: pipeline, coverage, forecast categories, win rate, slipped deals and net revenue retention.",
  "The one case to practice: \"Build a weekly forecast risk summary for the head of sales.\" Pull Salesforce opportunities (stage, amount, close date, forecast category, last activity, stage history); flag risk with rules (close date pushed twice, no activity in 14 days, stuck in a stage); compute every number in SQL or Python; let the model only write the narrative and cite the deals; check the totals against the official forecast; post it every Monday; measure hours saved and how often leaders open it [inferred from JD].",
  "Biggest gap: 4 to 7 years in RevOps, Sales Ops or GTM systems, plus Salesforce (report 178). Honest answer: \"My years are in AI and data engineering, not revenue operations. I build the workflows this role describes, agents with human approval, cached prompts and reporting, and I would learn the sales process and Salesforce setup from the RevOps team in the first weeks.\"",
  "The form asked for an agentic use case in 255 characters and a rating of your own AI fluency (as of 2026-12-23;; report 178). Expect to be asked for the full story behind your use case: answer as you did on the form (see report 178).",
  "AI rules for candidates: you may use AI to prepare, practice and research, but not to generate answers during live interviews, to have someone interview in your place, or to misrepresent your experience; Lattice may use AI notetakers in interviews, and people, never AI, make the hiring decisions (as of 2026-12-23)."
 ],
 "steps": {
  "lead": "Typical: no steps printed for this role (as of 2026-12-23). A 2026 engineering loop had a phone screen, a take-home and an onsite of about 5 hours (as of 2026-04-27) [candidate reports only, 1 of 8]; a 2025 engineering loop took about 2 weeks (as of 2025-02) [candidate reports only, 1 of 8]; a 2025 marketing candidate called the process lengthy (as of 2025-03) [candidate reports only, 1 of 8]. A prep site estimates about 4 rounds (as of 2026-12-23, date read). Messages come only from Lattice email, Greenhouse or ModernLoop (as of 2026-12-23).",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter screen",
    "Phone or video; length not reported",
    "Recruiter",
    "Background, contract terms, SaaS experience"
   ],
   [
    "Hiring manager",
    "Video; length not reported",
    "Probably a revenue operations leader [inferred]",
    "GTM knowledge, roadmap thinking, building"
   ],
   [
    "Take-home or build (possible)",
    "2026 engineering loop: a take-home build",
    "Not reported",
    "Hands-on building"
   ],
   [
    "Panel or onsite",
    "2026 engineering loop: about 5 hours",
    "Partners such as RevOps, Finance, Data and GTM leaders [inferred from JD]",
    "Stakeholders, data, delivery"
   ],
   [
    "Values",
    "A values interview in 2017; values on interviewer scorecards in 2021",
    "Not reported",
    "Fit with the four values"
   ]
  ],
  "notes": []
 },
 "ask": [
  "The same role was posted about six months ago. What happened, and what would make this contract convert?",
  "After the move away from HRIS and payroll to focus on the Talent Suite and AI, which revenue numbers are least trusted today?",
  "Which workflow should be live in the first 60 days, and who is its first user?",
  "Which AI platforms are approved for internal builds, and will GTM tools connect through Lattice's own MCP work?",
  "After six months, how will you judge success: hours saved, forecast accuracy, or how many leaders use the tools?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "agents"
   ],
   "why": "AI agents and copilots are named."
  },
  {
   "tier": "more",
   "ids": [
    "salesops"
   ],
   "why": "forecast risk and pipeline inspection."
  },
  {
   "tier": "more",
   "ids": [
    "crm-data"
   ],
   "why": "Salesforce data that people trust."
  },
  {
   "tier": "more",
   "ids": [
    "metrics"
   ],
   "why": "GTM metrics across Sales, Marketing and CS."
  },
  {
   "tier": "more",
   "ids": [
    "rounds-revops"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "aieval",
    "ai-tools"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "sql",
    "code-data",
    "api"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "design-connect",
    "messages"
   ],
   "why": "integrations and workflow orchestration tools are named among the things you would build."
  },
  {
   "tier": "more",
   "ids": [
    "dash",
    "bizcase",
    "reconcile",
    "quality"
   ],
   "why": "executive KPI reporting and anomaly detection."
  },
  {
   "tier": "more",
   "ids": [
    "takehome"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "vague",
    "project",
    "pm-people"
   ],
   "why": "roadmaps, priorities and alignment."
  },
  {
   "tier": "more",
   "ids": [
    "ai-biz"
   ],
   "why": "the posting names choosing use cases by business impact and defining success measures."
  },
  {
   "tier": "more",
   "ids": [
    "hire-agency"
   ],
   "why": "a six-month contract at $68 to $75 an hour that may convert: the hourly rate and the conversion."
  },
  {
   "tier": "more",
   "ids": [
    "crm-admin"
   ],
   "why": "Salesforce objects, reports, Flow and APIs, Gong call data, and automating the forecast call and the executive business review; hands-on Salesforce is required."
  },
  {
   "tier": "more",
   "ids": [
    "routing"
   ],
   "why": "territory and rep performance insights are named."
  },
  {
   "tier": "more",
   "ids": [
    "looker"
   ],
   "why": "the first two of the example BI tools in the posting."
  },
  {
   "tier": "less",
   "ids": [
    "gtm-build"
   ],
   "why": "the sheet's core topic, but the posting names none of it; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "ops-case"
   ],
   "why": "the common case in this job family; the posting names none."
  },
  {
   "tier": "less",
   "ids": [
    "rag",
    "aicost"
   ],
   "why": "not named in the posting; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "stories",
    "why",
    "questions"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ],
   "why": "a 2025 recruiter screen asked about SaaS experience; NRR and seat prices."
  },
  {
   "tier": "less",
   "ids": [
    "hire-fit"
   ],
   "why": "your years are in AI and data engineering, not revenue operations."
  },
  {
   "tier": "less",
   "ids": [
    "bi-other"
   ],
   "why": "Hex and Sigma are two of the four example tools in the posting; Looker and Tableau come first."
  }
 ],
 "missing": [
  "Salesforce's own opportunity history: the stage, amount and close date changes it records, and how to read them through the API.",
  "Who attends the weekly forecast call, and what each person brings to it."
 ]
};

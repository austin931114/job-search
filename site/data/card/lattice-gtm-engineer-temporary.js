// Written by tools/card-digest.js from career-data/interview-prep/lattice-gtm-engineer-temporary.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["lattice-gtm-engineer-temporary"] = {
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
  "rows": [
   [
    "Recruiter screen",
    "Phone or video; length not reported",
    "Recruiter",
    "Background, contract terms, SaaS experience"
   ],
   [
    "Hiring manager",
    "Not reported",
    "Probably a revenue operations leader [inferred]",
    "GTM knowledge, roadmap thinking, building",
    "Not reported"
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
  ]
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
   ]
  },
  {
   "tier": "more",
   "ids": [
    "salesops"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "crm-data"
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
    "rounds-revops"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "aieval",
    "ai-tools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "sql",
    "code-data",
    "api"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-connect",
    "messages"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dash",
    "bizcase",
    "reconcile",
    "quality"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "takehome"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "vague",
    "project",
    "pm-people"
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
    "hire-agency"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "crm-admin"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "routing"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "looker"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "gtm-build"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ops-case"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rag",
    "aicost"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "stories",
    "why",
    "questions"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ]
  }
 ]
};

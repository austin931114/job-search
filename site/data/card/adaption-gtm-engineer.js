// Written by tools/card-digest.js from career-data/interview-prep/adaption-gtm-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["adaption-gtm-engineer"] = {
 "first": [
  "gtm-build",
  "worktools",
  "project"
 ],
 "short": [
  "The evidence is the thinnest in this set: no candidate report exists for Adaption on Glassdoor, Blind, Reddit or Mandarin sites, and no posting on its Ashby board (10 at the first read on 2026-12-23, 9 later that day) describes interview steps, a take-home, a trial, references or an assessment (two searches and two full reads of the board, 2026-12-23). Every round below is inferred from the posting [inferred from JD].",
  "What decides it: proof that you build and ship. The postings say Adaption looks past the usual signs of experience and cares most about what you have built and the impact it had (as of 2026-12-23). Bring one data pipeline and one agent that you can explain down to the tables and the checks.",
  "The case to practice: score accounts from first-party signals (trial sign-ups, dataset uploads, AutoScientist runs) and third-party signals (funding, hiring of ML staff), route the best ones to a next step, and say how you would know within a week that the play works [inferred from JD].",
  "The biggest gap: no GTM (go-to-market: how a company finds and wins customers), RevOps, Clay or CRM work, and no sales numbers, while the job is measured in meetings booked, pipeline created and hours saved (as of 2026-12-22). Honest answer: say so, show that the engineering half is strong (Python, SQL, PostgreSQL, REST APIs, a tool-calling agent with human approval, an MCP server, Claude Code), and try Clay's free tier before any interview.",
  "For \"why us\": AutoScientist launched on 2026-05-13 and was free for its first 30 days, so trial and product signals are likely the richest scoring input, and as the only open GTM posting you would build the sales data stack from the start (as of 2026-12-23) [inferred from source 4 and source 9]."
 ],
 "steps": {
  "rows": [
   [
    "Application review",
    "Ashby form; six basic fields, no essays",
    "not reported",
    "What you have built"
   ],
   [
    "Intro call",
    "not reported",
    "A recruiter, a founder or a GTM lead",
    "Motivation, pace, fit",
    "Not reported"
   ],
   [
    "Deep dive on what you built",
    "not reported",
    "not reported",
    "Pipelines and agents you shipped",
    "Not reported"
   ],
   [
    "Practical exercise",
    "not reported; perhaps an enrichment and scoring design, a small build in Python or Clay, or a live build with Claude Code",
    "not reported",
    "The GTM data stack and AI-native building",
    "Not reported"
   ],
   [
    "Team and values talks, possibly an SF visit",
    "not reported",
    "The team; a founding hire at a small startup often meets the CEO",
    "The How We Work values",
    "Not reported"
   ],
   [
    "References",
    "not reported",
    "not reported",
    "not reported",
    "Not reported"
   ]
  ]
 },
 "ask": [
  "AutoScientist launched in May 2026 with a free 30-day period. Which trial signals best predict a paying account today, and are they in a CRM yet?",
  "The site shows results for Medical, Enterprise, Technology and Finance. Which segment and which buyer (ML lead, data team, CTO) comes first?",
  "Earlier listings showed a Founding GTM Lead and a Head of GTM. Who leads GTM now, and who would I report to?",
  "What is in the GTM stack today (CRM, Clay, a warehouse, Supabase or Postgres), and what should work in my first 30 days?",
  "How will you judge this role at 90 days: meetings booked, pipeline created or hours saved?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "gtm-build"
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
    "project"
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
    "model"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "quality"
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
    "agents"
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
    "mcp-build"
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
    "sql"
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
    "salesops"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "stats"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ai-biz"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "why"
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
    "takehome"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "aieval"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "hire-offer"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "langs"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "discovery"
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
    "ind-saas"
   ]
  }
 ]
};

// Written by tools/card-digest.js from career-data/interview-prep/adaption-gtm-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["adaption-gtm-engineer"] = {
 "id": "adaption-gtm-engineer",
 "employer": "Adaption",
 "title": "GTM Engineer",
 "tracker": 93,
 "score": "3.5",
 "status": "Applied",
 "job": "gtm",
 "line": "Not reported; a likely loop is an intro call, a deep dive on what you built, a practical GTM build or design, then team and values talks, perhaps with a founder and an SF visit (inferred); time to offer unknown.",
 "risk": "the job is judged on meetings booked and pipeline created and you have no GTM, Clay or CRM work, so build a small enrichment and scoring demo on public data before the first call and be ready to walk through it.",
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
  "lead": "Typical: not reported. No source gives the number of rounds, a take-home, a paid trial or the time to offer; no posting on the Ashby board, read in full twice on 2026-12-23 (10 postings, then 9), describes steps, a take-home, a trial, references or an assessment, and the GTM Engineer posting was still listed at the second read. The application was an Ashby form with six basic fields and no essays (applied 2026-12-22).",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
    "Motivation, pace, fit"
   ],
   [
    "Deep dive on what you built",
    "not reported",
    "not reported",
    "Pipelines and agents you shipped"
   ],
   [
    "Practical exercise",
    "not reported; perhaps an enrichment and scoring design, a small build in Python or Clay, or a live build with Claude Code",
    "not reported",
    "The GTM data stack and AI-native building"
   ],
   [
    "Team and values talks, possibly an SF visit",
    "not reported",
    "The team; a founding hire at a small startup often meets the CEO",
    "The How We Work values"
   ],
   [
    "References",
    "not reported",
    "not reported",
    "not reported"
   ]
  ],
  "notes": []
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
   ],
   "why": "the core of the job: enrich, score, route and measure; it also explains how a build in Clay is shaped, with tables, waterfalls, credits and Claygent, the tool the posting names."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "the posting asks for deep Clay fluency, and Clay is not on your CV; it shows how to answer for a tool you have not used."
  },
  {
   "tier": "more",
   "ids": [
    "project"
   ],
   "why": "Adaption cares most about what you built and its impact."
  },
  {
   "tier": "more",
   "ids": [
    "crm-data"
   ],
   "why": "one clean source of truth for every account."
  },
  {
   "tier": "more",
   "ids": [
    "model"
   ],
   "why": "the posting asks you to design clean data models."
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ],
   "why": "the posting asks you to notice when a number looks wrong."
  },
  {
   "tier": "more",
   "ids": [
    "routing"
   ],
   "why": "route the right people to the right next step."
  },
  {
   "tier": "more",
   "ids": [
    "agents"
   ],
   "why": "agents for sellers, and when a person must take over."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "Claude Code, agents and MCP every day; it explains how MCP works and how to work with a coding agent such as Claude Code."
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "APIs and webhooks are named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ],
   "why": "SQL is required."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "Python or TypeScript on real account data."
  },
  {
   "tier": "more",
   "ids": [
    "salesops"
   ],
   "why": "meetings booked and pipeline created are the scorecard."
  },
  {
   "tier": "more",
   "ids": [
    "stats"
   ],
   "why": "the posting asks for experiments on every play; test each one against a holdout group."
  },
  {
   "tier": "more",
   "ids": [
    "ai-biz"
   ],
   "why": "the posting measures the work in hours saved and asks you to know when automation should step aside for a human; this covers when an LLM is the wrong tool, ranking use cases by value and risk, and measuring a rollout."
  },
  {
   "tier": "less",
   "ids": [
    "hire-fit"
   ],
   "why": "why a GTM role after data and AI engineering; give the pull toward GTM, the parts you have built, and a reason to stay."
  },
  {
   "tier": "less",
   "ids": [
    "why"
   ],
   "why": "one thing about Adaption you looked up, such as the AutoScientist launch."
  },
  {
   "tier": "less",
   "ids": [
    "leader"
   ],
   "why": "a founding hire often meets the CEO [inferred from JD]."
  },
  {
   "tier": "less",
   "ids": [
    "takehome"
   ],
   "why": "a practical exercise is likely [inferred from JD]."
  },
  {
   "tier": "less",
   "ids": [
    "aieval"
   ],
   "why": "check account research before sellers use it."
  },
  {
   "tier": "less",
   "ids": [
    "hire-offer"
   ],
   "why": "pay is not posted, and a seed-stage startup's offer may include stock options [inferred]; this shows how to compare offers on one year of cash and why to value startup options at zero."
  },
  {
   "tier": "less",
   "ids": [
    "langs"
   ],
   "why": "TypeScript is named only as an alternative to Python, which you use; have an honest answer ready if asked."
  },
  {
   "tier": "less",
   "ids": [
    "demo"
   ],
   "why": "no reports either way; the posting names no demo, and the job builds tools for sellers rather than selling."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "no reports either way; the posting asks for SQL plus Python or TypeScript but names no puzzle round."
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ],
   "why": "no reports either way, and the posting names no pricing or retention topic; it explains why AI agents now do research and outreach that once needed more sales seats, and how software prices moved to usage and outcomes, which can help with why Adaption."
  }
 ],
 "missing": [
  "A Claude Code skill, and an MCP server built to give sellers account research: the main text of ai-tools, AI coding agents at work, covers how Claude Code works, how to check its code and the risks of outside MCP servers, and its MCP term and quiz questions cover what a server offers and how it answers a bad tool call, but nothing shows how to write a skill or build a server; the site has no match for Claude Code skills.",
  "Scoring accounts on product use in a self-serve trial (dataset uploads, runs, sign-ups): gtm-build covers intent signals and lead scoring, and onboarding uses product use in a health score, but nothing scores trial accounts on product use; no match for product-led or product-qualified."
 ]
};

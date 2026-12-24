// Written by tools/card-digest.js from career-data/interview-prep/singlestore-support-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["singlestore-support-engineer"] = {
 "first": [
  "db-slow",
  "db-server",
  "method"
 ],
 "short": [
  "What decides this job: the posting says it leans further toward engineering than typical support: database internals, memory allocators, Linux host configuration and SQL query behavior (as of 2026-12-23). The rounds test that with sample tickets, live troubleshooting and a role play (2017 to 2023) [candidate reports only].",
  "The one exercise to practice: explore an unfamiliar system out loud. Support candidates got situations meant to be unfamiliar, worked through with the interviewer, and one 2019 interview ran on servers SingleStore provided; 2024 to 2026 engineering candidates got an unknown code base on a remote machine [candidate reports only]. Find the logs, grep the error, read the config, check memory, disk I/O and network, and say what each check rules out.",
  "The database chain to rehearse [inferred from JD]: a query got slow after a big load; read the plan; rows move between leaves, so why; which shard key stops that, at what cost; the customer cannot change the schema this week.",
  "Biggest gaps: no support title against \"4+ years\", and MySQL and database internals. Answer: \"My titles were engineering, but I built support tooling and debugged data problems for users. I have run PostgreSQL and SQL Server in production, and I have studied how SingleStore splits data across leaves and why a bad shard key causes skew.\"",
  "Decide on the hours first: the job is remote in the US at $90,000 to $130,000 base, Monday to Friday, 9 AM to 6 PM Pacific, which is noon to 9 PM Eastern (as of 2026-12-23). Earlier SingleStore support postings had an on-call rotation that could include weekends and holidays (as of 2026-04-09, when the last one was removed); the current one does not mention on-call. Ask in the first call.",
  "No timed algorithm test is reported for support (2017 to 2023), but one candidate wrote a Lua script to find an error across several log files [candidate reports only]. No reports either way since 2023; ask the recruiter.",
  "Why SingleStore: Vector Capital's growth buyout closed on 2025-10-16 and CEO Raj Verma stayed; cloud is more than 35% of ARR, and its net new ARR grew more than 80% (as of 2025-09-04). Support sits on the front line of a product that is moving to the cloud and to AI features."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter call, or the hiring manager",
    "Call",
    "Recruiter or hiring manager",
    "Support years, hours, on-call, pay"
   ],
   [
    "Take-home or sample tickets",
    "By email (2017); with specific instructions (2023); length not reported",
    "None during the work",
    "Written answers, reading a cluster report"
   ],
   [
    "Technical rounds, 2 to 3",
    "Video [inferred]; once on servers SingleStore provided (2019)",
    "Support engineers",
    "Databases, Linux, performance tuning, distributed systems"
   ],
   [
    "Customer simulation or role play",
    "Its own round or inside a technical round",
    "Support engineers",
    "Calm, facts, updates, no guessing"
   ],
   [
    "Hiring manager",
    "Phone or video",
    "Support manager",
    "Ownership, depth on the posting's must-haves"
   ],
   [
    "Vice president, maybe",
    "Video",
    "A vice president",
    "Fit"
   ]
  ]
 },
 "ask": [
  "Earlier support postings mentioned an on-call rotation that can include weekends and holidays. Is this seat on one, how often, and how is it paid or given back?",
  "The hours are 9 to 6 Pacific. How does the US team split coverage with other regions, and is an earlier start possible on Eastern time?",
  "Cloud is more than a third of ARR. What share of tickets comes from Helios versus Self-Managed, and how many customers run the Kubernetes Operator?",
  "When does a ticket go to query performance engineering or the infrastructure SREs, and what must a bug report hold before they accept it?",
  "Since version 10 and the AI features shipped, what new tickets has the team seen, and how does a new engineer learn internals such as memory allocation in the first 90 days?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "db-slow",
    "db-server"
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
    "method",
    "code-read"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "load",
    "linux-logs",
    "disk",
    "net-tools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "k8s",
    "k8s-bad",
    "process"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "reply",
    "roleplay",
    "rounds-support"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "takehome",
    "scripts"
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
    "db-choose"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-saas"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "db-products"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "incident",
    "explain",
    "aws-core",
    "survive"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "db-copies",
    "db-change",
    "db-locks",
    "db-connect"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "k8s-self"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "stream",
    "linux-net",
    "linux-inside"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "angry",
    "design-cloud",
    "design-blocks",
    "recruiter",
    "stories",
    "questions",
    "hire-pay",
    "limit"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ]
  }
 ]
};

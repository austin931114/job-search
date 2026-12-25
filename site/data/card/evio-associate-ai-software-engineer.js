// Written by tools/card-digest.js from career-data/interview-prep/evio-associate-ai-software-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["evio-associate-ai-software-engineer"] = {
 "first": [
  "code-data",
  "sql",
  "api"
 ],
 "short": [
  "What decides this loop [inferred from JD]: practical, checked work, not puzzles. The posting asks for Python REST APIs on Lambda behind API Gateway, parameterized read-only SQL validated against expected results, unit and integration tests for missing data and error responses, allowed and denied access tests at the API, and AI workflows tested against known answers (as of 2026-12-17). How Evio tests coding is not reported; no reports either way.",
  "The one thing to practice [inferred from JD]: a small Python endpoint that takes a drug code and a date, runs a parameterized SQL query, and returns the price in effect with its source and effective date as JSON. Write tests for a good call, a missing drug, a date with no price, a bad parameter, a caller with the wrong role (403) and a caller with no sign-in (401).",
  "AI in this job means tools and their tests: connecting approved APIs to enterprise AI tools, checking that answers contain only approved data fields, and reviewing code from Codex before it goes to review (as of 2026-12-17). Have one example of each from your own work.",
  "Biggest gap: no healthcare data or PHI work, and no API Gateway or Redshift in production (report 049). Honest answer: say so, then show the habits the posting asks for: synthetic or approved non-PHI data in AI tests and PHI only in approved AWS environments (as of 2026-12-17), and only the data a task needs, which is HIPAA's minimum necessary standard.",
  "Why us: Evio is owned by six Blue Cross plans and works on the cost of specialty drugs (as of 2026-12-23). Blue Cross Blue Shield of Michigan says its biosimilar work with Evio moved about 99% of members on Humira and Stelara to biosimilars and saved $80 million in 2025 (as of 2026-02-17). The posting's drug pricing tools, with sources and effective dates, serve that work (as of 2026-12-17)."
 ],
 "steps": {
  "rows": [
   [
    "Application review",
    "Automated or AI-assisted tools may help review applications and detect fraud, with people involved; review in the first week of January",
    "Recruiting team",
    "Fit to the posting"
   ],
   [
    "Recruiter or HR call",
    "Phone or video, never text only; length not reported",
    "Recruiter or HR",
    "Fit, level, timing"
   ],
   [
    "Technical round",
    "Not reported: platform, length, and live or take-home are unknown",
    "Engineers; Technology is led by a Head of Technology",
    "Not reported; the posting points to Python, SQL, APIs and tests",
    "Not reported"
   ],
   [
    "Final or leader round",
    "Not reported",
    "Not reported",
    "Not reported",
    "Not reported"
   ],
   [
    "Online test or take-home",
    "Not reported",
    "",
    "",
    "Not reported"
   ]
  ]
 },
 "ask": [
  "For the drug reference and pricing tools, where do the prices and effective dates come from, and how do you test that an answer shows the right source and date?",
  "When you test AI-assisted workflows against known answers, who writes the known answers, and what result stops a release?",
  "Which enterprise AI tools do the approved APIs feed, and who keeps the list of approved data fields?",
  "How does a prototype get from GitHub into AWS here: which automated checks run, and who reviews the Terraform?",
  "Direct contracting with drug makers is growing. Which data will the team build for next: contracts, rebates or claims?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "code-data"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-build"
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
    "api"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "lambda",
    "lambda-ship",
    "apigw"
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
    "health"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "hc-payment"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "signin",
    "iam"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "http"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools",
    "code-read"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "watch"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "terraform",
    "pipeline",
    "git"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "project",
    "why"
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
    "warehouse",
    "hosting"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "langs",
    "frontend"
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
    "rounds-ai"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "tests",
    "code-puzzle",
    "rag",
    "agents"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "stories",
    "questions"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-health"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "recruiter"
   ]
  }
 ]
};

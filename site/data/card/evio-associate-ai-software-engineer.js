// Written by tools/card-digest.js from career-data/interview-prep/evio-associate-ai-software-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["evio-associate-ai-software-engineer"] = {
 "id": "evio-associate-ai-software-engineer",
 "employer": "Evio",
 "title": "Associate AI Software Engineer",
 "tracker": 49,
 "score": "3.7",
 "status": "Applied",
 "job": "ai-eng",
 "line": "application review (AI-assisted tools, with people involved) in the first week of January, then a recruiter or HR call by phone or video, then a technical round on Python, SQL, APIs and tests [inferred from JD]; the number of rounds, any test and the time to offer are not reported.",
 "risk": "no healthcare data or PHI work, and no API Gateway or Redshift in production (report 049).",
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
  "lead": "Typical: not published, and no candidate report exists for Evio Pharmacy Solutions (as of 2026-12-23). The Glassdoor employer page \"EVIO\" holds a sales manager report from Andheri, India (interview in 2019) and project engineer reports from India, so it is another company; Evio's team page lists no VP either. Time to offer: not reported. Applications close January 4 and are reviewed in the first week of January. The steps below come from Evio's own postings.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
    "Not reported; the posting points to Python, SQL, APIs and tests"
   ],
   [
    "Final or leader round",
    "Not reported",
    "Not reported",
    "Not reported"
   ],
   [
    "Online test or take-home",
    "Not reported",
    "",
    ""
   ]
  ],
  "notes": []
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
   ],
   "why": "a practical Python task is the likeliest coding format [inferred from JD]."
  },
  {
   "tier": "more",
   "ids": [
    "code-build"
   ],
   "why": "the practice endpoint as a build: FastAPI with an ORM, a 404 for an unknown id, and fakes for a provider or a model call in tests."
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ],
   "why": "joins and filters, parameterized and read-only, checked against expected results."
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "Python REST APIs, and approved APIs connected to AI tools."
  },
  {
   "tier": "more",
   "ids": [
    "lambda",
    "apigw"
   ],
   "why": "the serverless stack the posting names."
  },
  {
   "tier": "more",
   "ids": [
    "aieval"
   ],
   "why": "known-answer tests for AI workflows."
  },
  {
   "tier": "more",
   "ids": [
    "health"
   ],
   "why": "PHI, minimum necessary, HL7 and FHIR."
  },
  {
   "tier": "more",
   "ids": [
    "hc-payment"
   ],
   "why": "the posting's drug reference and pricing tools: NDC and HCPCS codes, medical against pharmacy benefit, rebates, and the price in effect on a date."
  },
  {
   "tier": "more",
   "ids": [
    "signin",
    "iam"
   ],
   "why": "role-based access, tested allowed and denied."
  },
  {
   "tier": "more",
   "ids": [
    "http"
   ],
   "why": "HTTP, REST and JSON are named; 401 against 403."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools",
    "code-read"
   ],
   "why": "Codex output checked before review."
  },
  {
   "tier": "more",
   "ids": [
    "watch"
   ],
   "why": "logs and monitoring to find failures."
  },
  {
   "tier": "more",
   "ids": [
    "terraform",
    "pipeline",
    "git"
   ],
   "why": "GitHub, automated checks and reviewed Terraform."
  },
  {
   "tier": "more",
   "ids": [
    "project",
    "hire-manager"
   ],
   "why": "the posting asks you to explain technical choices."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "API Gateway and Redshift."
  },
  {
   "tier": "less",
   "ids": [
    "warehouse",
    "hosting"
   ],
   "why": "Redshift and S3 are named, but the work is read-only queries and files."
  },
  {
   "tier": "less",
   "ids": [
    "langs"
   ],
   "why": "TypeScript is a plus, not required."
  },
  {
   "tier": "less",
   "ids": [
    "hire-fit"
   ],
   "why": "an early-career title."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-ai"
   ],
   "why": "how such loops run elsewhere; no Evio reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "tests",
    "code-puzzle",
    "rag",
    "agents"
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
    "ind-health"
   ],
   "why": "for \"why Evio\": health plans and who pays whom; Evio is owned by six Blue Cross plans."
  },
  {
   "tier": "less",
   "ids": [
    "ai-biz"
   ],
   "why": "who may use what data in AI tools, for the approved data fields."
  },
  {
   "tier": "less",
   "ids": [
    "hire-intro"
   ],
   "why": "the one-minute pitch for the recruiter call."
  }
 ],
 "missing": [
  "Test design for an API: integration tests for missing data, error responses and allowed and denied access, and how to fake a database in a test. Narrowed on 2026-12-23: Online tests (`tests`) now has a part on tests and edge cases as the follow-up (name the cases first, write one parametrized pytest test, pass fakes for the clock), Build a small program in stages (`code-build`) tests a provider and a model call through fakes, and pytest basics appear inside the AI engineer guide, but no subject covers tests for an API or a fake database."
 ]
};

// Written by tools/card-digest.js from career-data/interview-prep/navy-federal-technology-product-analyst.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["navy-federal-technology-product-analyst"] = {
 "first": [
  "sql",
  "code-data",
  "quality"
 ],
 "short": [
  "The posting is open, and it stops taking applications at the end of 2027-01-05, Eastern time: the job feed's end time is 2027-01-06 05:00 UTC, and the job page says \"Apply Before 01/06/2027, 12:00 AM\" (as of 2026-12-23). The posting adds that it may close early or stay open longer at the hiring team's choice. Your application from 2026-12-22 is already in. The job is half business analyst, half hands-on engineer for Enterprise Data Governance: requirements from data stewards, plus Python and SQL code for data quality, metadata, lineage and automation (as of 2026-12-22).",
  "What decides it: a recruiter screen, then interviews with the hiring manager and team, often a panel of three or four that mixes technical and behavioral questions (as of 2026-12-23;; 2025 reports in) [candidate reports only, 3 of 7].",
  "Practice this: write SQL that finds duplicate and orphan member records, turn it into a data quality rule with a threshold, and explain to a data steward in plain words what fails and who fixes it.",
  "Biggest gaps (report 086): the posting says typically 5 to 8 years, and names Ataccama, Alation, Collibra, Unity Catalog, Erwin and Hackolade. Honest answer: give your years as they are, show the governance work inside your pipeline jobs (validation, standard definitions, lineage of a broken number), and say which tools you have not used.",
  "Rule for every round: Navy Federal asks candidates to avoid AI tools or other outside help during interviews (as of 2026-12-23).",
  "\"Why us\": the job protects \"sensitive and Navy Federal member data\" and makes it trustworthy for more than 15 million members (as of 2026-12-22;; as of 2026-05)."
 ],
 "steps": {
  "rows": [
   [
    "Online assessment",
    "Only if the posting needs one; the link comes after you apply and must be done before the application counts",
    "Nobody",
    "Not reported for technical jobs"
   ],
   [
    "Recruiter screen",
    "Phone",
    "Talent Acquisition recruiter",
    "Qualifications, years, interest"
   ],
   [
    "Team or hiring manager interview",
    "Microsoft Teams video or phone",
    "Hiring manager or one team member",
    "Your projects, Python and SQL"
   ],
   [
    "Panel",
    "Teams or on site in Vienna; \"multiple rounds\" possible",
    "Hiring manager and team; 3 or 4 people in reports",
    "Technical and behavioral, mixed"
   ],
   [
    "Offer and background check",
    "Verbal offer, then a letter by email; check of employment, education, criminal and credit history",
    "Recruiter, onboarding team",
    "Not a test"
   ]
  ]
 },
 "ask": [
  "Which tools are live today: Ataccama for data quality, and which catalog (Alation, Collibra or Unity Catalog)?",
  "How is a typical week split between hands-on Python and SQL work and requirements and steward work?",
  "Which data domains come first for lineage and quality rules, and who are their stewards?",
  "How does the team show that governance helps the business, for example fewer data incidents or faster access requests?",
  "How does Enterprise Data Governance work with the AI Center for Enablement on data for AI tools?"
 ],
 "study": [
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
    "quality"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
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
    "discovery"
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
    "pm-agile"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "api",
    "git",
    "pipeline"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-read"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "warehouse"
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
    "worktools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-fin"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "recruiter"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-how"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "azure"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "pm-techbasics"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-analyst"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ai-tools"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "reconcile",
    "db-choose"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "dbt",
    "stream"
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
    "why"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-start"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "questions"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "hire-checks"
   ]
  }
 ]
};

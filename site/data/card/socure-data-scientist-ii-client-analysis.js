// Written by tools/card-digest.js from career-data/interview-prep/socure-data-scientist-ii-client-analysis.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["socure-data-scientist-ii-client-analysis"] = {
 "first": [
  "sql",
  "code-puzzle",
  "ml-basics",
  "fraud-score"
 ],
 "short": [
  "Evidence is medium for Socure data scientist loops and none for Client Analysis. The pattern: recruiter call, a live SQL and Python screen, hiring manager, take-home, a panel where you present it, then a VP; about 4 to 6 rounds over 2 to 5 weeks; several candidates were ghosted (as of 2026-12-23) [candidate reports only].",
  "Timed algorithm risk: in 3 reports from 2024 to 2025 the live screen paired SQL with an easy-to-medium or medium Python problem; in February 2025 it was one LeetCode-medium problem plus PySpark plus SQL, and in January 2025 a Senior Data Scientist was tested on PySpark without notice in a round billed as Python and SQL (search summaries, as of 2026-12-23) [candidate reports only]. Ask the recruiter what the screen covers, on which platform, whether PySpark is in scope, and the take-home's time limit (no data scientist report gives one); then practice window-function SQL and one medium Python problem a day.",
  "What decides it: explaining how Socure's fraud and identity models perform on a client's own data, to bank risk teams and to Socure's sales staff. The team sits in the Commercial department, works with Sales, Solution Consultants, Account Managers and Technical Account Managers before and after a sale, and pays a $75,000 commission on top of base (as of 2026-12-23).",
  "The one exercise: a client readout. Score a client's past applications; table the fraud caught and good customers flagged at review rates of 1, 3 and 5 percent; pick a threshold and say what it trades; explain AUC and what it hides; end on one slide [inferred from JD]. Socure's marketing states results this way, for example 98 percent of fraud in the riskiest 5 percent with a false reject rate under 1 percent for DocV Omega, its document check (as of 2026-12-23).",
  "Biggest gap: fraud and identity experience is strongly preferred, and backtesting, threshold tuning, SHAP, Databricks and Snowflake are not on your CV (as of 2026-12-22). Say so, then bridge with measured classifiers (62 to 71 percent), the CrowdStrike threat classifier, and Spark ETL on Azure, and show you can read a score band table.",
  "For \"why us\": ARR was $364 million at Q2 2026, up 63 percent, with net dollar retention of 133 percent; an August 2026 round valued Socure at $5.2 billion; it bought Fravity (now RiskOS_Agents) and Qlarifi, and customers doubled to more than 6,000 by Q3 2026 (as of 2026-10-15). Compete to win is a value, and this team supplies the numbers for head-to-head deals.",
  "Logistics: hybrid on Tuesday and Wednesday at a hub (the Washington, DC hub is in Tysons, Virginia), travel up to about 30 percent, $130,000 to $155,000 base outside New York and San Francisco (as of 2026-12-22); ask for the range at the recruiter screen and keep your number the same as on the form (check the tracker note; The pay question, Virginia's pay law and market pay)."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter call",
    "About 30 minutes (a guide's estimate)",
    "A recruiter",
    "Projects you owned, impact, ambiguity, AI use; hub and travel"
   ],
   [
    "Technical screen",
    "Live, about 60 minutes (a guide's estimate); platform not named",
    "A data scientist",
    "Two window-function SQL questions, one medium Python problem, PySpark at times"
   ],
   [
    "Hiring manager",
    "Length not reported",
    "The hiring manager",
    "Fit, ML basics, past work"
   ],
   [
    "Take-home",
    "Length not reported for data scientists; a guide budgets 3 to 6 hours (its own estimate)",
    "Done alone",
    "Compare classification models; prepare data; business case; slides"
   ],
   [
    "Panel presentation",
    "A panel of four (May 2024)",
    "Team members, or the hiring manager, a VP and a senior data lead; sales staff possible [inferred]",
    "Defend your approach"
   ],
   [
    "VP or leader",
    "Length not reported",
    "A VP",
    "Plain explanations; ML cases in a \"behavioral\" final (November 2025 in a summary, not re-read)"
   ]
  ]
 },
 "ask": [
  "Walk me through a typical prospect analysis: what the client sends, how long from file to readout, and who presents it?",
  "Which result moves a deal most: fraud caught at the same approval rate, fewer manual reviews, or dollars saved? How do you handle a client whose fraud labels are weak?",
  "How is the $75,000 commission earned: new deals supported, renewals or upsell?",
  "With RiskOS_Agents and Qlarifi's data in the platform, what new client analyses will the team run in 2027?",
  "This team posted roles in 2025, mid-2026 and now. Is this seat new or a backfill, and what would a strong first six months look like?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "sql",
    "sql-more"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-puzzle"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "stream"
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
    "ml-basics"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "credit"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "stats-basics"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "takehome",
    "takehome-data",
    "explain"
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
    "id-fraud"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "fraud-score"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "warehouse",
    "pipes",
    "dash",
    "agents"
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
    "pilot",
    "bizcase",
    "quality",
    "ai-tools",
    "roleplay",
    "leader",
    "hire-pay",
    "hire-checks",
    "stories"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "legacy-move"
   ]
  }
 ]
};

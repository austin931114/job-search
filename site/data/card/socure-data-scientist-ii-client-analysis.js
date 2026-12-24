// Written by tools/card-digest.js from career-data/interview-prep/socure-data-scientist-ii-client-analysis.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["socure-data-scientist-ii-client-analysis"] = {
 "id": "socure-data-scientist-ii-client-analysis",
 "employer": "Socure",
 "title": "Data Scientist II, Client Analysis",
 "tracker": 77,
 "score": "3.6",
 "status": "Applied",
 "job": "data-sci",
 "line": "recruiter call, a live SQL and Python screen with a medium Python problem (PySpark in two 2025 reports), hiring manager, a take-home that compares classification models (length not reported for data scientists), a panel where you present it, then a VP; about 4 to 6 rounds over 2 to 5 weeks.",
 "risk": "the live screen had an easy-to-medium or medium Python problem in 3 reports from 2024 to 2025, and once tested PySpark without warning (January 2025), which makes it a timed algorithm test in practice.",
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
  "lead": "Typical: a February 2025 referral called it a standard four-round process, starting with an HR call and a technical round and ending with the hiring manager; summaries put it at 2 to 4 weeks; a Senior Data Scientist was promised a reply within 72 hours and got none (January 2025); an Associate Machine Learning Engineer's process took 4 days (August 2025); a guide lists six unconfirmed stages (search summaries, as of 2026-12-23) [candidate reports only]. Socure's application form asks for consent to identity verification and to keeping contact data for 5 years, so expect an identity check during hiring (as of 2026-12-22).",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
  ],
  "notes": []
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
   ],
   "why": "window-function questions in two 2024 screens."
  },
  {
   "tier": "more",
   "ids": [
    "code-puzzle"
   ],
   "why": "a LeetCode-medium problem in February 2025 and medium Python in 2024; your weak spot."
  },
  {
   "tier": "more",
   "ids": [
    "stream"
   ],
   "why": "PySpark in January and February 2025; Spark and Databricks in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "pandas-style tasks the PracHub guide suggests."
  },
  {
   "tier": "more",
   "ids": [
    "ml-basics"
   ],
   "why": "AUC and regression questions, precision, recall and splits, and reading SHAP output, which the posting names, to explain one applicant's score."
  },
  {
   "tier": "more",
   "ids": [
    "credit"
   ],
   "why": "cutoffs and review bands, the posting's threshold tuning."
  },
  {
   "tier": "more",
   "ids": [
    "stats-basics"
   ],
   "why": "p-value questions."
  },
  {
   "tier": "more",
   "ids": [
    "takehome",
    "takehome-data",
    "explain"
   ],
   "why": "the take-home and panel; \"explain AUC to a non-technical person\" was asked."
  },
  {
   "tier": "more",
   "ids": [
    "ind-fin"
   ],
   "why": "\"What do you know about our industry?\", KYC and CIP, synthetic identity fraud, and fraud capture at a review rate (added 2026-12-23)."
  },
  {
   "tier": "more",
   "ids": [
    "id-fraud"
   ],
   "why": "identity verification and fraud prevention, strongly preferred in the posting: how document checks work, and first-party fraud."
  },
  {
   "tier": "more",
   "ids": [
    "fraud-score"
   ],
   "why": "score band tables, KS and Gini, and retro study design, the client work behind the posting's backtesting."
  },
  {
   "tier": "more",
   "ids": [
    "warehouse",
    "pipes",
    "dash",
    "agents"
   ],
   "why": "Snowflake and Redshift, Airflow and SFTP files, dashboards, and LLM and agent workflows are all named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "looker"
   ],
   "why": "Tableau and Looker are named for visualization."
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
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "legacy-move"
   ],
   "why": "only its patient matching part: matching rules and scores, blocking and the two errors, the method behind entity resolution."
  }
 ],
 "missing": [
  "Graph analytics, named in the posting. The site covers only link analysis: grouping applications that share a phone, email, address, device or SSN."
 ]
};

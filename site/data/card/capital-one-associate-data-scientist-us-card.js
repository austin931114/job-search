// Written by tools/card-digest.js from career-data/interview-prep/capital-one-associate-data-scientist-us-card.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["capital-one-associate-data-scientist-us-card"] = {
 "first": [
  "code-data",
  "stats-basics",
  "bizcase"
 ],
 "short": [
  "What decides it: the Power Day, a virtual day of three or four interviews back to back, 45 to 60 minutes each in a March 2026 report. In the three 2026 data science reports (an intern, a data scientist with no level given, and one headed Data Science Manager) it was a business case, a technical round, a statistics role play and job fit; two October 2025 loops filed as data scientist, one an analyst job by its author's account and the other probably one, had two cases, a behavioral round and a defense of the data challenge, and one more had a product round and two cases [candidate reports only, 6 read in full]. The technical round comes in three kinds: live SQL, Python and machine learning questions, a code review, or a defense of your data challenge. Capital One's own pages confirm a Power Day on Zoom with one or two job fit interviews for everyone, and list behavioral and case interviews among the others it may hold (read 2026-12-23). Corrected on 2026-12-23 (review): of the five reports cited here before, only two had this four-part mix, and, read in full on 2026-12-23, is a third; the analyst loops had no role play.",
  "The test to practice: the data science online test that candidates report is CodeSignal, 90 minutes, four tasks in Python notebooks scored by hidden tests, on data cleaning and merging in pandas, summary statistics, feature preparation and a basic model, which in one report had to reach a set score (topics only) [candidate reports only, 4 read in full, all 2026]. It is not the 70-minute test of four data structures and algorithms questions that Capital One describes for its AI and machine learning engineering track. Practice pandas under a timer, and take the test soon after the link comes: in an October 2025 analyst loop the link was valid for one week [candidate reports only].",
  "Three things to drill for Power Day [candidate reports only]. Cases: every 2025 and 2026 report that describes its case includes arithmetic, from mental math to several calculations and a cost comparison, and in one the interviewer pointed out a calculator slip. Technical: in a March 2026 report the round was live SQL (window functions, joins), Python data wrangling, and at least two \"how\" follow-ups on a model the candidate named, XGBoost: first missing values, then overfitting; in a May 2026 intern loop it was a code review of scikit-learn style classes with fit and transform, their tests and a shell script. Role play: explain to a non-technical partner why a model that did well on validation data did worse after launch, or what an A/B test, a p-value and a regression table mean.",
  "Biggest gap: no credit card work, and no Databricks or PySpark named in your CV (as of 2026-12-18). Honest answer: \"I have built Spark ETL pipelines and used SparkSQL, not Databricks. I have not worked on cards, so I studied how card revenue, losses and fraud trade-offs work.\" Say the last part only after you study it.",
  "For \"why us\": Capital One is moving its cards onto the Discover network it bought in 2025, a product at a time. Debit was nearly done by January 2026; new Savor, Quicksilver and VentureOne cards began on the network in early 2026, while Venture X, business and co-branded cards stay off it for now (as of 2026-03-03); and on 2026-10-20 Capital One gave no date for moving existing cards and said it would not be a \"big bang\" like debit. That changes the data that fraud and authorization models learn from, and this team builds models for marketing, acquisitions, underwriting and fraud (as of 2026-12-17). Corrected on 2026-12-23 (review): the Q1 2027 date belongs to converting Discover's own card accounts onto Capital One's systems, not to moving the whole card base, and no source read in full gives \"all new cards by the end of Q3 2026\".",
  "Before the recruiter call, decide whether three office days a week in McLean work for you. The posting lists McLean only and is tagged Not Remote, and the careers site and FAQ say hybrid associates are in the office three days a week (read 2026-12-23). The posting was still open on 2026-12-23 with the same pay, now shown as posted 2026-12-21 and closing to applications on December 26, 2026."
 ],
 "steps": {
  "rows": [
   [
    "Online assessment (before or after step 2)",
    "Reported for data science: CodeSignal, 90 minutes, four Python notebook tasks, hidden tests (4 reports, 2026). An October 2025 analyst loop had a test of 70 minutes and 15 questions, with a link valid for one week after the recruiter's email. The FAQ names a Virtual Job Tryout of 20 to 45 minutes; the general page an hour-long virtual exam for some jobs",
    "No one",
    "Data work in pandas, summary statistics, a basic model"
   ],
   [
    "Recruiter screen",
    "Phone; 15 to 20 minutes in one 2026 report",
    "A recruiter",
    "Background, logistics, next steps; no technical questions in one report"
   ],
   [
    "Hiring manager call or mini-case",
    "A 30-minute phone interview with the hiring manager (a May 2026 intern had it about 8 days after the test); mini-cases take about 30 minutes, on video",
    "The hiring manager",
    "Fit, your experience and recent projects and how they work, maybe the team; a short case"
   ],
   [
    "Data Science Challenge (take-home)",
    "Done before Power Day, then presented there; about 9 days and a 20-page deck in one report. The reports read in full that describe one are analyst loops; no 2026 data science report had one",
    "No one, then interviewers",
    "Data work, written communication, predictive modeling"
   ],
   [
    "Power Day",
    "Virtual, on Zoom with video on; three or four interviews back to back, 45 to 60 minutes each in a 2026 report",
    "Several interviewers, not described in the reports; one candidate was later matched to the team of a case interviewer",
    "For data science: a business case with arithmetic, a technical round (live SQL, Python and machine learning, or a code review), a statistics role play, job fit. Analyst loops: two cases, behavioral, a data challenge defense"
   ],
   [
    "Team matching",
    "After Power Day; a short get-to-know-you call",
    "An interested team",
    "Fit with a team"
   ]
  ]
 },
 "ask": [
  "\"New cards are moving onto the Discover network a product at a time. How is US Card data science handling the change in transaction data for fraud and authorization models?\"",
  "\"The posting covers marketing, acquisitions, underwriting and fraud. Which of these is this seat in, and what decision does the team's main model drive?\"",
  "\"Do you model in Databricks and PySpark today? What do validation and model risk review look like before a model goes live?\"",
  "For the recruiter: \"Which assessment applies here: the CodeSignal notebook, the take-home Data Science Challenge, or both? And is the technical round live SQL and Python, a code review, or a defense of the challenge?\"",
  "\"I have read that team matching follows Power Day. How does matching work for this requisition?\""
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
    "stats",
    "stats-basics"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "bizcase"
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
    "sql",
    "sql-more"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "oa-code"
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
    "ind-fin"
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
    "explain"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "takehome",
    "takehome-data"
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
    "stories"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "scripts"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "oa-start"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tests"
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
    "stream"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "aws-core"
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
    "payments"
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
    "code-puzzle"
   ]
  }
 ]
};

// Written by tools/card-digest.js from career-data/interview-prep/affirm-analyst-risk-analytics.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["affirm-analyst-risk-analytics"] = {
 "first": [
  "sql",
  "code-data",
  "metrics"
 ],
 "short": [
  "Expect live SQL and Python. Reports for nearby analyst titles describe SQL at about LeetCode-medium level with the hiring manager (April 2024), one SQL and one Python problem with the hiring manager plus a SQL-only onsite round (Credit Analyst, 2023), a phone screen on Python and SQL (Credit Risk Analyst, early 2024), simple pandas tasks done live with the hiring manager (Senior Analyst, 2024), phone screens on SQL and on SQL and Python (Data Science and Analytics, July to September 2025), an online test of mostly SQL (2025), and a 24-hour take-home in Python (date not shown) [candidate reports only]. None is for Trust and Safety, so every fraud question below is inferred from the posting [inferred from JD].",
  "The steps differ by loop: a recruiter or HR screen; sometimes an online SQL test and a separate behavioral round with HR; a hiring manager round on SQL, pandas, product metrics, or documentation and experimentation (Toronto, July 2025); a case or a take-home of 24 to 48 hours that you present; and a panel, once 4 interviews in one day (2023 to May 2026) [candidate reports only].",
  "What decides it: SQL plus fraud judgment, explained in plain words to product partners [inferred from JD].",
  "Practice three things: a SQL funnel (application, identity check, approval, loan) with conversion by cohort and segment; choosing a cutoff on a fraud score with precision, recall, false positive rate, approval rate and fraud loss [inferred from JD]; and a metrics question, such as the five metrics you would track for a new in-app feature (Data Analyst; April 2025 in two search summaries, May 2026 in a third) [candidate reports only].",
  "The biggest gap: no payments or fraud work, which the posting lists first, and no online experiment named on the CV (as of 2026-12-22). Honest answer: say fraud is new, then show the nearest work: classifiers you improved and measured (patent classification from 62 to 71 percent accuracy), a Llama-based threat classifier at CrowdStrike, and your statistics training.",
  "For \"why us\": Affirm reported that a transformer-based underwriting model lifted end-to-end conversion 3.4 percent with credit losses flat (2026-11-05), and this posting asks you to improve identity and fraud conversion with experiments and model cutoffs (as of 2026-12-22).",
  "This is one of your two Affirm applications allowed until 2027-01-21 unless you say yes to more (as of 2026-12-22)."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter or HR screen",
    "A call of about 30 minutes, about 15 of them talk, once on Zoom (2024 forum posts)",
    "Recruiter or HR",
    "Your introduction, why Affirm, how much you know about Affirm, pay expectations; HR may describe the analytics teams (2024)"
   ],
   [
    "Online test",
    "Mostly SQL; platform, length and number of tasks not reported; in one loop (Data Analyst, April 2025 in two search summaries) it came second, before the hiring manager",
    "none reported",
    "SQL"
   ],
   [
    "Behavioral round with HR",
    "Separate from the screen in the 2025 loop and in a Toronto loop (date not shown); length not reported",
    "HR",
    "Priorities, stakeholders, fit"
   ],
   [
    "Hiring manager",
    "SQL at about LeetCode medium (April 2024); one SQL and one Python problem (Credit Analyst, 2023); simple pandas tasks done live and a probability question (Senior Analyst, 2024); product engagement and in-app metrics (2025); documentation and experimentation, before a SQL round (Toronto, July 2025); length not reported",
    "The hiring manager; here likely Trust and Safety analytics",
    "SQL, Python, metrics, experiments; for this team, a fraud or identity scenario"
   ],
   [
    "SQL and Python round",
    "A phone screen on Python and SQL (early 2024); a SQL-only onsite round (2023); phone screens on SQL with CTEs and window functions, and on SQL and Python (July to September 2025); whiteboard SQL for a Credit Risk Analyst (date not shown); no analyst report names a platform",
    "not reported",
    "SQL and Python"
   ],
   [
    "Case and take-home",
    "A metrics or risk case; take-homes of 24 hours (Python in a Jupyter notebook, then a short presentation; date not shown) or 48 hours (SQL plus data analysis, June 2024; and after the hiring manager round, Senior Analyst, 2024)",
    "An analytics manager in one Toronto case",
    "Metric sense and analysis; a recommendation you defend"
   ],
   [
    "Panel",
    "Virtual, after the take-home (Data Analyst; May 2026 in one search summary, 2025 in another); 4 interviews in one day, with a use case presented (December 2024)",
    "Partners named in the posting: ML, Product, Engineering, data engineering",
    "Collaboration; presenting a use case"
   ]
  ]
 },
 "ask": [
  "The posting mentions tiered cutoffs for proprietary fraud models. How are cutoffs set and reviewed today, and by which segments?",
  "The fiscal Q1 2027 letter says a transformer underwriting model lifted conversion 3.4 percent with flat losses. Is fraud scoring moving the same way, and how do analysts work with ML on it?",
  "Which new product or market needs fraud and identity strategy first: the Affirm Card, with 6.0 million cardholders and a new Card risk model, Affirm Edge, or new partners such as AliExpress?",
  "In identity verification experiments, which metric settles the trade-off between conversion and fraud loss?",
  "The posting asks for availability during high-intensity moments. What do those look like: fraud attacks, peak shopping seasons, launches?"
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
    "code-data"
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
    "stats"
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
    "takehome",
    "takehome-data"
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
    "fraud-score"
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
    "oa-code"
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
    "ml-basics",
    "ml-live"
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
    "stories"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "payments"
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
    "dash"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "products"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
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
    "rounds-analyst"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "reconcile"
   ]
  }
 ]
};

// Written by tools/card-digest.js from career-data/interview-prep/affirm-analyst-risk-analytics.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["affirm-analyst-risk-analytics"] = {
 "id": "affirm-analyst-risk-analytics",
 "employer": "Affirm",
 "title": "Analyst (Risk & Analytics)",
 "tracker": 87,
 "score": "3.6",
 "status": "Applied",
 "job": "data-analyst",
 "line": "a recruiter or HR screen; in some loops a mostly SQL online test and a separate HR behavioral round; a hiring manager round with live SQL, pandas or a metrics case; a 24 to 48 hour take-home that you present; a panel, once 4 interviews in one day; about 4 weeks to offer [candidate reports only].",
 "risk": "No payments or fraud experience, which the posting lists first: say so plainly, then show your measured classifier work, and practice a fraud score cutoff and an identity check funnel in SQL before the hiring manager round.",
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
  "lead": "Typical: about 4 to 5 steps after the application, in an order that differs by loop. Glassdoor shows about 27 days to hire for Affirm data analyst roles, from 4 interviews, with difficulty 3.5 out of 5; 28 days on its Analyst page, from 7 interviews, where a phone interview (38 percent) and a group panel (25 percent) are the commonest stages; and 28 days on the Senior Risk Analyst page, from one interview. For Affirm as a whole it shows 21 days on one page and 26 on another. A Data Analyst review dated April 2025 took 4 weeks, and reviews with no role stated give about 2 to 7 weeks (all search summaries, the pages were not seen) [candidate reports only]. Corrected on 2026-12-23 (review): the data analyst figure was marked unverified with no count; a later search summary gives its count, and the company-wide figure differs by page. One Analyst report (Toronto, October 2025) called the process tedious, with long waits between steps [candidate reports only]. The steps come from nearby Affirm titles (Analyst, Data Analyst, Senior Risk Analyst, Credit Analyst, Credit Risk Analyst and fraud-titled roles), not from Trust and Safety.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
  ],
  "notes": []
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
    "sql"
   ],
   "why": "live SQL is the most reported item: about LeetCode medium with the hiring manager (2024), a SQL-only onsite round (2023), SQL phone screens with CTEs and window functions (2025), whiteboard SQL and an online test of mostly SQL [candidate reports only]; it includes a signup funnel query and approval rate by channel and month."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "Python problems are reported with the hiring manager (2023), simple pandas tasks done live with the hiring manager (2024), Python in phone screens (2024 and 2025), and a 24-hour take-home in Python in a Jupyter notebook [candidate reports only]; fluent Python is required."
  },
  {
   "tier": "more",
   "ids": [
    "metrics"
   ],
   "why": "the 2025 hiring manager asked for five metrics for a new in-app feature, and a Toronto case asked for metrics of company health and user engagement [candidate reports only]; you would define and own success metrics."
  },
  {
   "tier": "more",
   "ids": [
    "stats"
   ],
   "why": "the posting's online experiments, and a hiring manager round on documentation and experimentation (Toronto, July 2025) [candidate reports only]."
  },
  {
   "tier": "more",
   "ids": [
    "bizcase"
   ],
   "why": "the reported metric cases, a small case with the hiring manager (2024), and a probability question that came down to an expected value (2024), which its expected value case covers [candidate reports only]; plus a loan application funnel and a drop in approvals to break down by step and segment."
  },
  {
   "tier": "more",
   "ids": [
    "takehome"
   ],
   "why": "take-homes of 24 to 48 hours are reported, and they are presented [candidate reports only]."
  },
  {
   "tier": "more",
   "ids": [
    "credit"
   ],
   "why": "covers this posting's tiered fraud cutoffs and what a cutoff trades away."
  },
  {
   "tier": "more",
   "ids": [
    "ind-fin"
   ],
   "why": "the posting names fraud, identity and payment processing; this explains synthetic identity and account takeover, why much synthetic fraud is booked as credit loss, how a pay-over-time lender earns, and score cutoffs with precision and recall."
  },
  {
   "tier": "more",
   "ids": [
    "oa-code"
   ],
   "why": "a 2025 loop had an online test of mostly SQL, platform not named [candidate reports only]; its part on SQL in a timed test, where the output must match exactly, applies to any platform."
  },
  {
   "tier": "more",
   "ids": [
    "oa-start"
   ],
   "why": "the 2025 online test is reported without its platform or length [candidate reports only]; ask which test it is and its rules before you start."
  },
  {
   "tier": "more",
   "ids": [
    "ml"
   ],
   "why": "precision and recall for fraud model cutoffs, and what to monitor while fraud labels are still arriving."
  },
  {
   "tier": "more",
   "ids": [
    "code-puzzle"
   ],
   "why": "Python problems are reported but their kind is not [candidate reports only], and a prep site says data analyst candidates got list manipulation questions [prep-site retelling]; practice small functions on lists and dictionaries."
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ],
   "why": "the posting names collaboration, influence and juggling priorities, and a risk-role candidate was asked about several priorities and keeping stakeholders informed [candidate reports only]; have a true story for each, and for No fine print and It's on us."
  },
  {
   "tier": "more",
   "ids": [
    "payments"
   ],
   "why": "payment processing basics are in the posting; its deeper reading, Ecommerce basics, explains where a drop in checkout conversion points."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "the posting asks you to explain findings to technical and non-technical audiences."
  },
  {
   "tier": "more",
   "ids": [
    "dash"
   ],
   "why": "the posting asks for actionable dashboards and reports."
  },
  {
   "tier": "more",
   "ids": [
    "products"
   ],
   "why": "the posting asks you to understand how the product works; this covers Affirm's checkout and money flow."
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ],
   "why": "the posting asks you to help data engineering maintain the pipelines for core datasets."
  },
  {
   "tier": "less",
   "ids": [
    "why"
   ],
   "why": "2024 HR screens asked why Affirm and how much you know about it [candidate reports only]; use the transformer underwriting result as the fact you looked up."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-analyst"
   ],
   "why": "the site's own notes on analyst loops, Affirm included."
  },
  {
   "tier": "less",
   "ids": [
    "reconcile"
   ],
   "why": "fraud counts that differ between sources."
  }
 ],
 "missing": [
  "Step-up verification, and the identity check as a step in the application funnel: ind-fin and credit cover synthetic identity, account takeover, identity checks and score cutoffs, and bizcase covers the other funnel steps, but nothing covers step-up checks or where the identity check sits in a lender's funnel.",
  "How a lender confirms fraud and counts the loss: ind-fin explains why much synthetic fraud is booked as credit loss and the fraud and dispute ratio that card networks watch, ml covers labels that arrive months late, stats prices a missed fraud loss, and products explains a dispute from the merchant's side, but nothing walks through how a lender labels confirmed fraud and counts its loss."
 ]
};

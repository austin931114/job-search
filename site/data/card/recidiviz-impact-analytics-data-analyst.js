// Written by tools/card-digest.js from career-data/interview-prep/recidiviz-impact-analytics-data-analyst.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["recidiviz-impact-analytics-data-analyst"] = {
 "first": [
  "sql",
  "code-data",
  "stats-basics"
 ],
 "market": "market-recidiviz",
 "short": [
  "Recidiviz's own order, which it says varies by role (candidates get some or all of the stages): a 30-minute intro call with people operations; a technical stage (a 45-minute technical interview, or a take-home project with a follow-up interview); then 3 to 4 video experience interviews, with a decision within a few days after each stage (as of 2026-12-23). For this job the form says the technical part is live coding in SQL and Python with pandas, so it comes after the intro call, not first (as of 2026-12-23).",
  "What decides it: correct data work done live, then careful impact claims. The job builds statistical models in Python and SQL that measure past impact and estimate future impact, defines usage and impact metrics in Recidiviz's aggregated metrics framework and Looker, and helps design experimental and quasi-experimental rollouts; the one-year goal is a model of Recidiviz's impact over the next several years (as of 2026-12-18).",
  "The one exercise, in SQL and then in pandas: \"For people released in a given year, what share returned to prison within 12 months?\" Define a return, leave out people released too recently to have 12 months of follow-up, handle people with several releases, and check the denominator; in pandas, check row counts after every merge [inferred from JD].",
  "Biggest gap and answer: pandas is not on your CV, and forecasting and causal inference are missing (as of 2026-12-18). Say: \"My daily tools are Python, SQL and Spark, and pandas uses the same group, join and reshape steps. For impact, I would compare states that launched with states that had not launched yet, check that their trends matched before launch, and report a range, not one number.\"",
  "Values: the careers page lists five guiding principles, \"Assume good intent\", \"Be a person\", \"If you find a problem, you fix it\", \"Creatively unstick yourself\" and \"Grow from failure\" (as of 2026-12-23); the team page names three core values: humility, transparency and collaboration (as of 2026-12-23). Interviews use structured questions, objective grading, several decision makers and no trick questions (as of 2026-12-23).",
  "Pay is a fixed $97,000, and Recidiviz does not negotiate offers (as of 2026-12-18). Do not plan a counteroffer.",
  "Why Recidiviz: it works with 19 state corrections departments that hold almost 1 in 2 people in US prisons and on supervision (as of 2026-12-23), and says its tools have helped more than 350,000 people earn release, early discharge or lighter supervision sooner, up from 250,000 a year earlier (as of 2026-12-17); Fast Company named it a 2026 Most Innovative Company, not-for-profit category (as of 2026-03-24)."
 ],
 "steps": {
  "rows": [
   [
    "Introduction",
    "30-minute call",
    "A member of the people operations team",
    "Fit, the fixed pay, remote work, logistics [inferred]"
   ],
   [
    "Technical interview",
    "45 minutes, or a take-home project; for this job, live coding in SQL and pandas",
    "Not reported",
    "SQL on large data; pandas analysis and charts"
   ],
   [
    "Follow-up interview",
    "After a take-home project, per the careers page; length not reported",
    "Not reported",
    "Likely your take-home, explained [inferred]"
   ],
   [
    "Experience interviews",
    "3 to 4 video interviews; structured questions, objective grading",
    "Several decision makers",
    "Past work, values, working with government partners"
   ],
   [
    "Decision",
    "Within a few days after each stage; an answer within a week after interviews",
    "No meeting",
    "Not applicable"
   ]
  ]
 },
 "ask": [
  "\"Which impact numbers do you report today, such as people home sooner, life years or costs avoided, and how is the counterfactual built for each?\"",
  "\"When a tool launches in states at different times, how do you use that for quasi-experimental analysis, and what data limits do partners set?\"",
  "\"How does an analyst add a new metric to the aggregated metrics framework and Looker, and who reviews it?\"",
  "\"What happens when an impact estimate comes out lower than funders or a state partner hoped?\"",
  "\"Do any state partners require a background or fingerprint check for analysts who see their data, and is this job's technical step live coding, a take-home, or both?\""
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
    "stats",
    "stats-basics"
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
    "gov"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-gov"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "market-recidiviz"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "quality",
    "pipes"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "model",
    "looker",
    "warehouse",
    "gcp"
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
    "project",
    "stories",
    "rounds-analyst",
    "recruiter",
    "why"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "takehome",
    "reconcile",
    "dash",
    "limit",
    "questions",
    "hire-pay"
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

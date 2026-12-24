// Written by tools/card-digest.js from career-data/interview-prep/recidiviz-impact-analytics-data-analyst.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["recidiviz-impact-analytics-data-analyst"] = {
 "id": "recidiviz-impact-analytics-data-analyst",
 "employer": "Recidiviz",
 "title": "Impact Analytics Data Analyst",
 "tracker": 35,
 "score": "3.6",
 "status": "Applied",
 "job": "data-analyst",
 "line": "a 30-minute people operations call, then a 45-minute technical interview or a take-home with a follow-up (for this job, live SQL and pandas coding), then 3 to 4 video experience interviews; one June 2026 analyst counted seven one-on-one interviews; data analyst hiring averages about 42 days.",
 "risk": "live coding in SQL and pandas is stated on the form, pandas is not named on your CV, and live coding is your weaker format.",
 "first": [
  "sql",
  "code-data",
  "time-to-event",
  "stats"
 ],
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
  "lead": "Typical: the June 2026 Policy/Data Analyst counted seven interviews, all one-on-one, two of them live technical rounds in SQL and Python; rated difficult; no offer (as of 2026-06) [candidate reports only]. Glassdoor's figures: data analyst hiring is Recidiviz's slowest, about 42 days; 23 days on average across 17 interviews for all roles; 58.8% positive experiences; difficulty 3.24 of 5 (as of 2026-12-23) [candidate reports only]. A third-party guide says 3 to 5 weeks (as of 2026).",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
  ],
  "notes": []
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
   ],
   "why": "live coding, stated on the form; joins, windows and date logic on people and events."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "live pandas, stated on the form; groupby, merge, reshape and a quick chart."
  },
  {
   "tier": "more",
   "ids": [
    "stats",
    "stats-basics"
   ],
   "why": "experimental rollouts, difference in differences and parallel trends."
  },
  {
   "tier": "more",
   "ids": [
    "time-to-event"
   ],
   "why": "the share of a release year that returned within 12 months, people still being followed, and rollouts that reached states at different times."
  },
  {
   "tier": "more",
   "ids": [
    "metrics"
   ],
   "why": "usage and impact metrics, denominators and cohorts."
  },
  {
   "tier": "more",
   "ids": [
    "gov"
   ],
   "why": "government data and its limits."
  },
  {
   "tier": "more",
   "ids": [
    "ind-gov"
   ],
   "why": "its Recidiviz facts (agency revenue plus philanthropy, the Bureau of Prisons and New York City's jails added in 2026, no AI that classifies people, First Step Act time credits) for \"What do you know about our industry?\" (added to the site 2026-12-23)."
  },
  {
   "tier": "more",
   "ids": [
    "market-recidiviz"
   ],
   "why": "how Recidiviz earns from agencies and gifts, and criminal justice data basics: admissions, releases, revocations, early discharge and sentence dates."
  },
  {
   "tier": "more",
   "ids": [
    "quality",
    "pipes"
   ],
   "why": "inspecting source data closely; automated tracking workflows; the ETL case."
  },
  {
   "tier": "more",
   "ids": [
    "model",
    "looker",
    "warehouse",
    "gcp"
   ],
   "why": "all named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "funders and government staff."
  },
  {
   "tier": "more",
   "ids": [
    "project",
    "stories",
    "rounds-analyst",
    "recruiter",
    "why"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "takehome",
    "reconcile",
    "dash",
    "limit",
    "questions",
    "offer"
   ],
   "why": "(fixed pay)."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "unlikely, but not ruled out. The form names SQL and pandas, and the careers page rules out trick questions; no source rules out a small Python function."
  }
 ],
 "missing": [
  "Causal inference for staggered rollouts: event-study regressions and synthetic control. The site covers difference in differences, parallel trends, and comparing groups by time since their own launch.",
  "Counterfactual impact estimates with ranges (people home sooner, life years, costs avoided).",
  "Bias in risk tools: checking a score for unequal error rates across groups."
 ],
 "market": "market-recidiviz"
};

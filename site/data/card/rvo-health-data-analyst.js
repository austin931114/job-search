// Written by tools/card-digest.js from career-data/interview-prep/rvo-health-data-analyst.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["rvo-health-data-analyst"] = {
 "id": "rvo-health-data-analyst",
 "employer": "RVO Health",
 "title": "Data Analyst (Optum Perks)",
 "tracker": 50,
 "score": "3.5",
 "status": "Applied",
 "job": "data-analyst",
 "line": "recruiter call, hiring manager, team interview, a technical interview rated average, then an executive interview, about 5 rounds (1 analyst report, April 2026); a June 2026 marketing candidate's 4 rounds took over a month; one round may be in person in Charlotte, NC.",
 "risk": "the strategic half of the job (experiments, decision engines, LTV, retention and churn) is missing from your CV, and the hiring manager and executive rounds are where it will be tested.",
 "first": [
  "sql",
  "stats",
  "metrics"
 ],
 "short": [
  "What decides it: the posting says \"you won't be a ticket-taker\". The Optum Perks analyst builds single-source-of-truth reporting and models in dbt or a semantic layer, and also designs decision engines, reviews on-site tests and experiments, and owns LTV, retention and churn (as of 2026-12-18). Show both halves: trusted data, then decisions made with it.",
  "The steps: recruiter, hiring manager, team, a technical interview the candidate rated average, then an executive (as of 2026-04) [candidate reports only]. The form says the process may include an in-person interview and asks whether you can come to an office in Charlotte, NC (as of 2026-12-23). Ask early whether that trip is required and paid.",
  "The one exercise: SQL for monthly cohort retention of Optum Perks users. Define \"retained\" first (a second fill, a return visit), build cohorts by first-use month, and check that cohort sizes add up to the total. Then read an A/B test of a coupon page and say ship or not, with reasons [inferred from JD].",
  "Biggest gap and answer: experiments and unit economics (as of 2026-12-18). Say: \"I have not run product experiments. I have built and checked the data that decisions rest on. To read a test, I fix one main metric in advance, size the sample from the smallest change worth acting on, watch guardrail metrics, and do not stop early because the result looks good.\"",
  "How Optum Perks earns money: the card is free to users, and each time a discount card is used, the pharmacy pays the company that arranged the discount (as of 2026-12-23); the card draws on the price negotiations of Optum Rx, a pharmacy benefit manager (as of 2026-12-23). So LTV here rests on repeat fills, not subscriptions [inferred].",
  "Values: use the exact names: \"Ask why first.\", \"Pave new roads.\", \"No one's an island.\", \"Act with conviction.\" and \"Tend the soil.\" (as of 2026-12-23). Have one story for each.",
  "Pay, place and timing: $70,000 to $95,000 by location, so the low end is under your $80,000 floor and the top under your usual target; the posting is tagged both \"Remote- US\" and \"#LI-Hybrid\"; RVO plans to fill the job by 2027-02-18 (as of 2026-12-23). Ask for the Northern Virginia band and whether the job is fully remote at the first call.",
  "Why RVO Health: consumer health at scale (Healthline Media, Healthgrades, Optum Perks; over 40 million people a month, as RVO's own pages and this posting say as of 2026-12-23) and a push into AI, such as the Healthline AI agent launched on 2026-06-04 (as of 2026-06-04)."
 ],
 "steps": {
  "lead": "Typical: about 4 to 5 rounds; a marketing candidate's process took about four rounds over more than a month and felt a little long (as of 2026-06), and a Senior UX Researcher had interviews cancelled several times before hearing that someone else was hired (as of 2023-07) [candidate reports only]. Dataford, an aggregator, rates RVO Health interviews 5.1 out of 10 for difficulty from 40 reports (as of 2026). RVO plans to fill this job by 2027-02-18 (as of 2026-12-18).",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter call",
    "Phone; length not reported",
    "Recruiter",
    "Background, pay, remote or hybrid, the Charlotte trip, start date"
   ],
   [
    "Hiring manager",
    "Not reported",
    "Likely the Optum Perks analytics lead [inferred]",
    "One project end to end; how you would set up retention and LTV"
   ],
   [
    "Team interview",
    "Not reported",
    "Other data staff and partners [inferred]",
    "Tracking with engineers; one source of truth"
   ],
   [
    "Technical interview",
    "Rated average; length and platform not reported",
    "Not reported",
    "SQL, and probably a metrics or experiment case [inferred from JD]"
   ],
   [
    "Executive interview",
    "Not reported",
    "A business leader [inferred]",
    "A finding turned into a recommendation; values"
   ]
  ],
  "notes": []
 },
 "ask": [
  "\"Which decisions would this analyst own first at Optum Perks: offer logic, on-site tests, or retention?\"",
  "\"How are retention, churn and LTV defined for a free card user who may fill once a year, and who agreed those definitions?\"",
  "\"What is the stack (warehouse, dbt, LookML or another semantic layer), and who owns the models?\"",
  "\"How do experiments run here: the tool, typical sample sizes, guardrail metrics, and who reviews the read-out?\"",
  "\"Is the in-person interview in Charlotte required, is travel covered, and what is the pay band for a remote hire in Northern Virginia?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "sql",
    "sql-more"
   ],
   "why": "2+ years of advanced SQL is the first requirement; cohorts, windows and ratios."
  },
  {
   "tier": "more",
   "ids": [
    "stats"
   ],
   "why": "test design, sample size, guardrails and holdouts; the main gap."
  },
  {
   "tier": "more",
   "ids": [
    "metrics"
   ],
   "why": "LTV, retention, churn and cohorts."
  },
  {
   "tier": "more",
   "ids": [
    "model",
    "dbt"
   ],
   "why": "models in dbt or a semantic layer; dbt is partial on your CV."
  },
  {
   "tier": "more",
   "ids": [
    "bizcase"
   ],
   "why": "the likely executive question."
  },
  {
   "tier": "more",
   "ids": [
    "leader"
   ],
   "why": "the executive round."
  },
  {
   "tier": "more",
   "ids": [
    "rounds-analyst",
    "recruiter",
    "why",
    "project",
    "stories"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "ind-health"
   ],
   "why": "a ready RVO Health sentence for \"What do you know about our industry?\", and the consumer health privacy laws beyond HIPAA, such as Washington's My Health My Data Act (added to the site 2026-12-23)."
  },
  {
   "tier": "more",
   "ids": [
    "hc-plans"
   ],
   "why": "how Optum Perks earns per fill through the pharmacy benefit manager, and the funnel and per-fill numbers behind LTV."
  },
  {
   "tier": "more",
   "ids": [
    "events"
   ],
   "why": "the posting asks you to set up tracking upstream: what to log, who owns the spec, how events are tested."
  },
  {
   "tier": "more",
   "ids": [
    "privacy-laws"
   ],
   "why": "what consumer health privacy laws require of marketing data from health sites and apps."
  },
  {
   "tier": "more",
   "ids": [
    "looker",
    "warehouse",
    "code-data",
    "aidata",
    "ai-tools"
   ],
   "why": "LookML and Tableau, BigQuery or Snowflake, Python or R, and AI assistants whose work you check are all named in the posting."
  },
  {
   "tier": "less",
   "ids": [
    "dash",
    "quality",
    "reconcile",
    "explain",
    "vague",
    "takehome",
    "health",
    "hire-pay",
    "hire-fit",
    "questions"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "attribution"
   ],
   "why": "the attribution part of marketing analytics for RVO's brands."
  }
 ],
 "missing": [
  "Health content and marketing analytics, the core of RVO's brands: search traffic, and conversion from an article to a coupon. The site covers the steps from a drug search to a fill.",
  "Decision engines, a named duty: rules or models that pick an offer, and how to prove they work."
 ]
};

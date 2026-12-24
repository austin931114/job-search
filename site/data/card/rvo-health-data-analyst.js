// Written by tools/card-digest.js from career-data/interview-prep/rvo-health-data-analyst.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["rvo-health-data-analyst"] = {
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
  ]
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
    "metrics"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "model",
    "dbt"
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
    "leader"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "rounds-analyst",
    "recruiter",
    "why",
    "project",
    "stories"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-health"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "hc-plans"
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
    "privacy-laws"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "looker",
    "warehouse",
    "code-data",
    "ai-tools"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "dash",
    "reconcile",
    "explain",
    "vague",
    "takehome",
    "health",
    "hire-pay",
    "questions"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "attribution"
   ]
  }
 ]
};

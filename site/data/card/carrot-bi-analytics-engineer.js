// Written by tools/card-digest.js from career-data/interview-prep/carrot-bi-analytics-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["carrot-bi-analytics-engineer"] = {
 "first": [
  "sql",
  "model",
  "dash"
 ],
 "short": [
  "The loop is Carrot's own word: a 30-minute recruiter screen, a 45-minute hiring manager interview, 45-minute cross-functional panel interviews, and a 60-minute performance task (as of 2026-11-19). Carrot prints a separate loop on each posting, and this is the only one of its 10 open postings with a performance task (read 2026-12-23). What each round asks is [inferred from JD]: no candidate report exists for a BI job at Carrot, in English or Mandarin (as of 2026-12-23).",
  "The task to practice: 60 minutes of SQL with joins, CTEs and window functions on a table shaped like members or claims, then a small chart and a short written summary [inferred from JD]. First ask whether it is live or take-home, which tools it uses, and whether AI is allowed; the posting's note on AI welcomes careful use of it. For a sales enablement job at Carrot, the step after the hiring manager call was a take-home with two days to finish it (January 2026) [candidate reports only, 1].",
  "What decides it: SQL with joins, CTEs and window functions, a BI tool, basic statistics, and clear explanations for non-technical people are the posting's must-haves; correct, reusable SQL models and dashboards that leaders trust are its main duties. Corrected on 2026-12-23 (review): this line called all of them must-haves; the models and dashboards are duties.",
  "Biggest gap: dbt and healthcare data, both nice to have; Tableau is the only BI tool named in your CV (as of 2026-12-21). Honest answer: \"I have not used dbt. I already write tested, documented SQL with data quality checks, which is the core of what dbt does, so I expect to learn it fast.\"",
  "For \"why us\": BI serves a mission of wider access to fertility and family-building care, at a time when Carrot is adding AI products on its data: Carrot Intelligence in April 2026 and the Good Answers agent on 2026-12-01.",
  "Follow up politely after each step: two of three Glassdoor reports for other Carrot jobs end badly, one with silence after the candidate followed up (January 2026) and one with a sour ending (July 2025) [candidate reports only, 2 of 3]."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter screen",
    "30 minutes",
    "A recruiter",
    "Mission fit, remote setup, pay [inferred from JD]"
   ],
   [
    "Hiring manager interview",
    "45 minutes",
    "The hiring manager",
    "Data models you built, dashboards leaders used, how you check a metric [inferred from JD]"
   ],
   [
    "Cross-functional panel interviews",
    "45 minutes",
    "Partners from teams that use reports [inferred from JD]",
    "Conflicting requests, metric definitions, urgent analysis [inferred from JD]"
   ],
   [
    "Performance task",
    "60 minutes; live or take-home not stated",
    "Not reported",
    "SQL, a chart or small dashboard, a short summary [inferred from JD]"
   ],
   [
    "Possible: an executive talk or a hiring manager wrap-up",
    "Not in this posting; 30 and 15 minutes in Carrot's Sr. Data Engineer loop, and a 15-minute wrap-up in its People Systems and Payroll Analyst loop",
    "A leader, or the hiring manager",
    "Fit, and your questions [inferred from JD]"
   ]
  ]
 },
 "ask": [
  "For the recruiter: \"What does the 60-minute performance task look like: SQL, a dashboard or a write-up? Which tools, and may I use AI, as your note on AI encourages?\"",
  "\"Your Sr. Data Engineer posting names Snowflake, dbt and Prefect. Which BI tool does this team use, and who owns the dbt models, BI or Data Engineering?\"",
  "\"Carrot Intelligence and the Global Price Monitoring System run on claims data. Does BI report on them, and how is de-identified data handled in dashboards?\"",
  "\"Carrot now cites more than 1,500 employer and health plan customers. Which recurring customer reports take the most BI time?\"",
  "\"How will you measure Good Answers, which launched this month?\""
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
    "model"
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
    "metrics"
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
    "quality"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "takehome"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "why"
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
    "dbt"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "looker"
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
    "health"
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
    "hr-data"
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
    "worktools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "powerbi"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "git"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "reconcile"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-ai"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-data"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "warehouse"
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
    "gov"
   ]
  }
 ]
};

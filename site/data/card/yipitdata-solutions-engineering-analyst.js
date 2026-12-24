// Written by tools/card-digest.js from career-data/interview-prep/yipitdata-solutions-engineering-analyst.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["yipitdata-solutions-engineering-analyst"] = {
 "first": [
  "excel",
  "sql",
  "reconcile"
 ],
 "market": "market-yipitdata",
 "short": [
  "What the job is: the title says Solutions Engineering Analyst, but the text hires \"a Data Validation Analyst (Junior Sales Engineer)\" for the GTM Data Validation team in the Corporate practice, to support new-logo sales. You help prospects \"gain trust in our data, methodologies, and product outputs\" and \"Troubleshoot data quality issues to overcome skepticism\" (as of 2026-12-23).",
  "What decides it: the data exercise. No one has reported this title's loop. A March 2026 data specialist loop had a screening interview, a take-home, one technical interview and two HR interviews; 2020 and 2021 loops had a short case or task, then a week-long take-home, and one candidate called the live review \"basically a case study\" (search summaries, as of 2026-12-23) [candidate reports only]. Defend your method before your results (an earlier search excerpt says a different method led to a no; not re-read).",
  "The one exercise to practice: take a public retailer's reported quarterly sales and a made-up panel estimate, and show the gap, its likely causes (panel coverage, who is missing from the panel, calendar shifts) and how you would explain it to a buyer in two minutes (report 060, section F) [inferred from JD].",
  "Recording and AI: a 2026 candidate wrote that the recruiter had not said the interview would be \"recorded and transcribed using a 3rd party AI tool\", and another reviewer said take-home answers were marked wrong and flagged as up to 80 percent AI-written though no AI was used (search summaries, as of 2026-12-23) [candidate reports only]. Ask at the start of each call whether it is recorded, and ask for the take-home's time limit and AI rule in writing.",
  "Biggest gap and the answer: no sales engineering work and no alternative data work (report 060, section B). Say alternative data is new, then show how you learn a data domain by building checks on it: the lost rows in the Proptimal extraction pipeline ([Data Accuracy] in the story bank: 40 rows to all 301) and the KPI dashboards for Aden ([Reporting]).",
  "References and pay: the form says reference calls with former managers are \"a final step in the hiring process\", so line up two or three people now (as of 2026-12-23). The posted base is one figure, \"anticipated to be $125K\" (as of 2026-12-23); the form also asked for your minimum salary, so give the same number at the screen (check the tracker note), and keep your why-this-role and why-now story the same as on the form.",
  "Best \"why us\" fact: on 2026-10-27 YipitData published a pre-IPO analysis of Anthropic's business spend, and on 2026-05-12 it announced an Ulta Beauty partnership (as of 2026-12-23). Its latest named raise is the Carlyle-led Series E of \"up to $475 million\", announced 2021-12-06 (older source, still the latest round found), so do not call it recent funding. In August 2026 Reuters reported that YipitData had hired Goldman Sachs to explore a sale at $2.5 billion to $3 billion; no deal was announced as of 2026-12-23."
 ],
 "steps": {
  "rows": [
   [
    "Application questions",
    "Why this role at YipitData; why now; minimum salary; employment gaps; New York State tax withholding; reference calls",
    "None",
    "Motivation, pay"
   ],
   [
    "Recruiter or HR screen",
    "A screening interview first (Data Specialist, March 2026); a one-hour video information session in a 2021 loop",
    "Recruiter or HR",
    "The \"why\" answers, pay, background"
   ],
   [
    "Short case or task (older loops)",
    "A one-hour case called \"somewhat easy\" (September 2020); a short screening assignment (2021)",
    "Not reported",
    "Analysis"
   ],
   [
    "Take-home",
    "About a week (2020 and 2021 loops); one in the March 2026 loop, length not given; data on a public company; SQL, Google Sheets or Excel, and Python in a 2025 data analyst loop",
    "None",
    "Analysis and method"
   ],
   [
    "Live review of the take-home",
    "\"basically a case study\": explain the trends, forecast the company's results; topics named include missing data and estimating billings by segment",
    "The team; once a brief case with the VP of product",
    "Method, business sense"
   ],
   [
    "Behavioral rounds",
    "Two HR interviews in the March 2026 loop; past projects where data analysis had real impact",
    "Team members",
    "Ownership, impact"
   ],
   [
    "Reference calls",
    "You arrange calls with former managers and others",
    "Your references",
    "Your track record"
   ]
  ]
 },
 "ask": [
  "\"When a prospect doubts the data, what is the most common doubt, and which analysis settles it most often?\"",
  "\"How does the GTM Data Validation team split a deal with the Account Executive and the Data Product team? Is there a team target or quota?\"",
  "\"Which Corporate categories have the thinnest coverage today, and how do you scope a deal there?\"",
  "\"What tools does the validation work use day to day: Excel or Google Sheets, SQL, Python, or the Insight Agent?\"",
  "\"What would a strong first 90 days look like, and how big is the team now that it is expanding?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "excel",
    "sql",
    "worktools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "reconcile",
    "quality"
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
    "bizcase",
    "stats-basics"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "discovery",
    "objections",
    "explain"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "rounds-analyst",
    "rounds-solutions"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "why",
    "recruiter"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-saas"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "market-yipitdata"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tam-account"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "metrics",
    "pilot",
    "code-data",
    "ai-tools",
    "hire-pay",
    "hire-checks"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "stories",
    "project",
    "questions",
    "dash",
    "vague",
    "reply"
   ]
  }
 ]
};

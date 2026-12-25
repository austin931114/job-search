// Written by tools/card-digest.js from career-data/interview-prep/coresite-data-center-capacity-analyst.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["coresite-data-center-capacity-analyst"] = {
 "first": [
  "dc-capacity",
  "dc-power"
 ],
 "short": [
  "What decides this loop: a few conversations, not a coding test. Reports for other CoreSite roles in 2025 and 2026 describe 2 to 4 conversational rounds (a recruiter, the hiring manager, then a team interview, a panel or an on-site day) and no algorithm round. The follow-ups they describe are conversation only: no report mentions chains of why or what-if questions, code, a numbers exercise or a whiteboard (as of 2026-12-23; [candidate reports only]). The evidence for this job is thin: no report exists for a capacity, inventory or analyst role, so every step below is borrowed from other roles.",
  "The one test to practice: a dashboard or table task on space and power data. Glassdoor shows a skills test in 10% of stage mentions across all CoreSite roles, but no report says what it holds (as of 2026-12-23). The guess comes from what the posting names: capacity and inventory dashboards, Tableau or Power BI, and inventory software. Excel is not named, but a quick table task may use it [inferred from JD].",
  "Biggest gap: AutoCAD and Revit, the first skill the posting lists, and no inventory tool by name (DCIM, data center infrastructure management software) (as of 2026-12-15). Honest answer: you have not used them; you keep records accurate with SQL Server and PostgreSQL data models, Great Expectations checks and automated ETL; then ask whether the drawing work means updating existing drawings or drafting new ones.",
  "Say the basics out loud: one CoreSite question page on Glassdoor is titled as several questions about data centers (role, round and date not shown; [candidate reports only]), so the domain questions now have thin candidate support, not just the posting. CoreSite prices colocation on space, power, connectivity and services; power comes either as a flat rate on the committed kW or metered on the kWh used; redundancy comes as N+1, 2N and 2N+1. Corrected on 2026-12-23 (review): the card said CoreSite sells capacity in kW and bills energy in kWh, but its pricing blog (read 2026-12-23) gives flat-rate and metered power as two kinds of plan. For the business side (who pays whom from the cloud to the landlord, why power limits growth, and what Virginia changes on January 1, 2027), study `ind-dc`.",
  "\"Why us\" fact: CoreSite's segment revenue rose 17.4% to $313 million in Q3 2026, and American Tower's 2026 plan includes about $695 million of data center development (as of 2026-10-27). Use it: accurate space and power records are what let new capacity be sold [inferred from JD]. Candidates report being asked what they know about CoreSite ( [candidate reports only]), so give this in the one-minute form of `ind-how`: how CoreSite earns its money, this number with its date, one change, and where your work fits.",
  "Plan your follow-ups: 2 of the 3 reports read in full describe no reply after the last round (the researcher counted 3 of the 4 recent reports), and CoreSite's own replies admit slow steps (as of 2026-12-23; [candidate reports only])."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter screen",
    "Phone; length not reported",
    "A recruiter",
    "Your resume, and what you know about CoreSite"
   ],
   [
    "Hiring manager",
    "Often a video call; length not reported",
    "The hiring manager (after a team member, in one 2026 report)",
    "Past projects; stakeholders with competing priorities"
   ],
   [
    "Skills or online test",
    "Not reported for an analyst. Across all roles: skills test 10%, IQ test 2%, personality test 1% of stage mentions",
    "Not reported",
    "Likely a dashboard or data task, in Tableau, Power BI or Excel [inferred from JD]"
   ],
   [
    "Take-home",
    "Not reported",
    "Not reported",
    "Not reported",
    "Not reported"
   ],
   [
    "Team interview, panel or on-site day",
    "One panel with the whole team (Salesforce Developer, Apr 2026), or a day on campus meeting several departments (Program Manager, Nov 2025)",
    "Team members and other departments",
    "Broad questions; in one 2026 panel the candidate felt expected to steer"
   ],
   [
    "Offer checks",
    "A background check and, where the law allows, a 5-panel drug test after the offer letter is signed",
    "HR",
    "Offer conditions"
   ]
  ]
 },
 "ask": [
  "The posting ties this role to the Data Center Intelligence program. Is that the same data customers see in CoreINSITE (power, circuits, temperature), and what does the program measure first?",
  "With about $695 million of data center development planned for 2026, how do new halls such as DE3 and NY3 enter the space and power inventory before they go live?",
  "Which inventory or DCIM tool holds the records today, and how are its records kept in step with the AutoCAD and Revit drawings?",
  "How is a highly utilized electrical device flagged today (an alarm, a report or a manual review), and who acts on the flag?",
  "Product, Sales Engineering and General Management all use these dashboards. Which decision does each group make from them, and which report is hardest to keep current?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "dc-capacity"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dc-power"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-dc"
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
    "ship-data"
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
    "powerbi"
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
    "reconcile"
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
    "pm-people"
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
    "recruiter"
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
    "ind-how"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "excel"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-dc"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "dc-build"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-build"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "pm-capital"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ai-tools"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "questions"
   ]
  }
 ]
};

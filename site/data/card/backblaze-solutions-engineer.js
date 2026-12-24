// Written by tools/card-digest.js from career-data/interview-prep/backblaze-solutions-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["backblaze-solutions-engineer"] = {
 "first": [
  "pilot",
  "stories",
  "discovery"
 ],
 "short": [
  "What decides this loop: one proof of concept you ran, told well, including what went wrong. The posting names four conversations and says they will ask you to walk through a PoC, including a result the customer did not hope for and how you reported it, plus a technical problem you dug into yourself and how you work with customers and Account Executives (as of 2026-11-18); both reqs still say so on 2026-12-23. Backblaze writes the failure into the question, so expect what went wrong, what you told the customer and what you changed [inferred from].",
  "The one thing to practice: the Proptimal extraction fix told as a PoC. Success criterion: every row read. Test: a 300-unit rent roll and a 22-page file. Result, reported plainly: 40 of 301 rows at first, then all 301, and 87 seconds down to 29. For the result the customer did not hope for, use only a case you really remember; never invent one.",
  "Biggest gap: cv.md has no vendor PoC and no pre-sales title. Honest answer: \"I have not run a vendor PoC. I have run tests for clients that proved or disproved a fix, and I reported the numbers plainly, including the bad ones.\" Then tell the story.",
  "Why Backblaze: B2 revenue grew 47% in Q3 2026 and B2 ARR 53%; three of four large deals were for AI workloads; the CEO describes Backblaze's role as \"the capacity tier for AI infrastructure companies and AI builders\" (as of 2026-11-02). This seat focuses on AI and application storage customers.",
  "No coding round, demo, presentation, panel or take-home is named, while Backblaze's AE, AI Specialist, customer success and marketing loops each name a panel, so the SE loop is probably conversations only [inferred from]. The posting names programming fluency, so be ready to describe a test script you wrote. The role reports to the SE Manager, or to the VP of Solutions Engineering until the manager is hired, and both seats are open (as of 2026-12-23), so your hiring manager may change during the process [inferred from].",
  "Ask before you answer: a 2020 Backblaze post says the SE manager then looked first for \"the ability to ask the right questions\", and that SEs need not be programmers but should read code and possibly write scripts; the current posting repeats these traits.",
  "Where the evidence is thin: no candidate report exists for any Backblaze SE, sales or customer success role in two searches, in English or Mandarin; the reports seen are company-wide Glassdoor summaries, mostly for software engineers. Which conversation covers which topic is [inferred from JD]."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter screen",
    "not reported for the SE; an older Backblaze post on engineer hiring says 30 minutes",
    "Recruiter",
    "not reported; likely why Backblaze, why SE, which req fits, pay and travel [inferred from JD]"
   ],
   [
    "Hiring manager",
    "not reported",
    "The SE Manager, or the VP of Solutions Engineering until the manager is hired (both seats open)",
    "The PoC walkthrough and how you work with AEs [inferred from JD]"
   ],
   [
    "Principal solutions architect",
    "not reported",
    "The principal solutions architect",
    "Technical depth: where storage sits in an AI data pipeline [inferred from JD]"
   ],
   [
    "Solutions Engineering team member",
    "not reported",
    "A member of the SE team",
    "Daily work: hands-on tests, write-ups, customer channels [inferred from JD]"
   ]
  ]
 },
 "ask": [
  "Reqs 342 and 370 share one text and have different bands. What separates them, and which fits my background?",
  "With the VP of Solutions Engineering posted on December 11 and the manager seat open, who is my hiring manager in this loop, and who would I report to on day one?",
  "The VP posting splits presales into enterprise, strategic, AI Builder, NeoCloud and partner. Which of those does this seat cover?",
  "Q3 had four large agreements, three for AI workloads. What does a typical AI builder proof of concept measure, and does the team reuse a standard test harness?",
  "The manager posting mentions Gong reviews and Salesforce pipeline. How is an SE's work measured: technical wins, PoC conversion, or something else?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "pilot"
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
    "discovery"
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
    "objections"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "rounds-solutions"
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
    "code-data"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "hosting"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "objstore"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "cloud-cost"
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
    "tam-account"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "angry"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "aws-core"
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
    "gpu"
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
    "pipes"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "recruiter"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "stream"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "hire-leaving"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "code-read"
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

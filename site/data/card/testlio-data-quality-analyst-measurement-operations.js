// Written by tools/card-digest.js from career-data/interview-prep/testlio-data-quality-analyst-measurement-operations.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["testlio-data-quality-analyst-measurement-operations"] = {
 "first": [
  "proxy-debug",
  "quality",
  "browser"
 ],
 "short": [
  "Read the terms first. The form and posting describe an hourly contractor seat: paid weekly in USD through PayPal or Payoneer; contractors pay their own taxes and get no benefits; you supply your own 2023 or newer MacBook plus a test device such as a Chromecast, iPhone or Android phone; the contract runs through 2027-12-31 with a possible extension; and \"This is a future opportunity: we're building a pool of candidates for upcoming openings\" (as of 2026-12-23). Pay is not posted, and the form asks an hourly rate.",
  "What that means for you: you look for salaried jobs at $80,000 base or more, which is $38.46 an hour at 2,080 hours (as of 2026-12-23). A contractor also pays self-employment tax (15.3%, both halves of Social Security and Medicare) and their own health insurance, so a rate that matches your floor must be clearly above $38.46. The posting's benefits list (flexible paid time off, stock options, a learning stipend) seems to describe employees and conflicts with the form; ask which apply.",
  "What decides it, if you go on: proving that analytics events fire as specified on web, mobile and connected TV. The posting asks you to \"Inspect network traffic and API calls with Charles Proxy, Postman, and browser dev tools\", find \"gaps, duplicates, and anomalies\" in logs and session data and \"trace each one to its root cause\", and write bug reports \"an engineer can reproduce without follow-up questions\" (as of 2026-12-17).",
  "How Testlio tests: six printed steps over \"3-4 weeks\", with no test listed. But two 2025 reports for other roles had tests early: a testing task due in 24 hours, then \"gorilla\" logic, reading and personality tests (likely TestGorilla) with a required score, before the later interviews (as of 2025-10-09); and a proctored multi-step exam before any interview, which Testlio called an unrelated skills exercise (as of 2025-02) [candidate reports only].",
  "The one exercise to practice: the iPhone \"video start\" check through Charles Proxy. Put the phone on the same Wi-Fi with the Mac as its proxy, install and trust the Charles root certificate, turn on SSL proxying for the analytics host, play a video, filter the calls, and check the event name, its parameters and that it fires once; then write the defect (title; device, OS and app version; steps; expected against actual; the request as evidence; how often; the metric affected) [inferred from JD]. Testlio's own example defect: a \"Video_Start\" call that arrived as \"video_start\" and undercounted unique viewers (undated page, read 2026-12-23).",
  "Biggest gap: no analytics tagging, measurement or streaming media work, and no Charles Proxy or network traffic reading, in your CV; Postman and other test tools are there (as of 2026-12-23). Answer with the lost-rows story: a count that looked wrong (40 rows read where there were 301), traced to its cause.",
  "Why Testlio: its analytics testing service checks event, video and ad tracking with Charles Proxy, Adobe, Segment and Amplitude, and its case study for a \"Big-6\" broadcaster covers 12,000 data calls each run and 150 data issues found in a quarter across 20+ apps on mobile, Roku and Apple TV (as of 2026-12-23, page undated)."
 ],
 "steps": {
  "rows": [
   [
    "Application",
    "Greenhouse form: hourly rate, equipment, contractor terms",
    "Nobody",
    "Fit, terms"
   ],
   [
    "Recruiter interview",
    "Not stated",
    "A recruiter",
    "Rate, terms, equipment, US hours"
   ],
   [
    "Hiring manager interview",
    "Not stated",
    "Probably the Testlio manager of the Dedicated to Client team",
    "Testing skill, root cause, bug reports"
   ],
   [
    "Stakeholder interview",
    "Not stated",
    "Probably the client's Measurement Operations people",
    "Fit with the client team"
   ],
   [
    "Reference checks",
    "Not stated",
    "Your references",
    "Track record"
   ],
   [
    "Offer and background check",
    "Not stated",
    "Not stated",
    "Final checks"
   ]
  ]
 },
 "ask": [
  "How are hours set and paid, is there a weekly minimum or cap, and do any of the listed benefits (paid time off, stock options, the learning stipend) apply to contractors?",
  "How many openings do you expect in the pool, and when? Can the contract convert to employment?",
  "How is the work split between Testlio and the client's Measurement Operations team: who writes the tracking specification, who triages defects, and who signs off a release?",
  "Which platforms take most of the time: web, iOS, Android, or connected TV such as Roku, Apple TV or Chromecast?",
  "Which analytics tools and debuggers does the client use, and does a parser already check calls automatically?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "quality",
    "reconcile"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "browser",
    "http"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "api",
    "api-fault"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tls"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "mobile"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-ad"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "reply",
    "method"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "scripts",
    "ai-tools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "hire-agency"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "oa-start",
    "oa-code-other",
    "oa-self"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "proxy-debug"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-ctv"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "sql",
    "code-data"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "patterns"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "dash",
    "metrics",
    "stats-basics"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "tests",
    "oa-speed"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "stories",
    "why"
   ]
  }
 ]
};

// Written by tools/card-digest.js from career-data/interview-prep/testlio-data-quality-analyst-measurement-operations.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["testlio-data-quality-analyst-measurement-operations"] = {
 "id": "testlio-data-quality-analyst-measurement-operations",
 "employer": "Testlio",
 "title": "Data Quality Analyst, Measurement Operations",
 "tracker": 166,
 "score": "3.3",
 "status": "Applied",
 "job": "data-analyst",
 "line": "printed in the posting: application, recruiter interview, hiring manager interview, stakeholder interview, reference checks, then offer and background check, which \"typically takes 3-4 weeks\"; no test is listed for this role, though two 2025 reports for other Testlio roles had online tests before the interviews.",
 "risk": "this is an hourly contractor seat in a candidate pool, not a salaried job: weekly pay through PayPal or Payoneer, your own taxes, no benefits, your own MacBook and test device, through 2027-12-31, with pay not posted, so it may not meet your $80,000 salaried floor at all (as of 2026-12-23).",
 "first": [
  "proxy-debug",
  "events",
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
  "lead": "Typical: \"our interview process typically takes 3-4 weeks to complete\"; reports for other roles run from 1 week (developer, 2025) to 2+ months (testing manager, May 2024) (as of 2026-12-23) [candidate reports only].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
  ],
  "notes": []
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
   ],
   "why": "gaps, duplicates and undercounts."
  },
  {
   "tier": "more",
   "ids": [
    "browser",
    "http"
   ],
   "why": "the network panel, and reading requests and payloads."
  },
  {
   "tier": "more",
   "ids": [
    "api",
    "api-fault"
   ],
   "why": "Postman and reading calls and responses."
  },
  {
   "tier": "more",
   "ids": [
    "tls"
   ],
   "why": "a proxy needs a trusted root certificate to read HTTPS; the \"Certificate pinning\" term explains why a pinned app hides its traffic."
  },
  {
   "tier": "more",
   "ids": [
    "mobile"
   ],
   "why": "iPhone and Android testing."
  },
  {
   "tier": "more",
   "ids": [
    "adtech"
   ],
   "why": "media measurement and counts that disagree."
  },
  {
   "tier": "more",
   "ids": [
    "writing",
    "method"
   ],
   "why": "reproducible bug reports, and the root cause, not the symptom."
  },
  {
   "tier": "more",
   "ids": [
    "scripts",
    "ai-tools"
   ],
   "why": "raw logs and session data, and AI in testing."
  },
  {
   "tier": "more",
   "ids": [
    "hire-agency"
   ],
   "why": "hourly contractor terms; its \"1099 contract\" term covers self-employment tax and insurance."
  },
  {
   "tier": "more",
   "ids": [
    "oa-start",
    "oa-code-other",
    "oa-self"
   ],
   "why": "two 2025 reports for other Testlio roles had tests before the interviews, including likely TestGorilla logic, reading and personality tests."
  },
  {
   "tier": "more",
   "ids": [
    "proxy-debug"
   ],
   "why": "Charles Proxy setup on iPhone and Android, which the posting requires."
  },
  {
   "tier": "more",
   "ids": [
    "events"
   ],
   "why": "tracking specs and proving each event fires as specified, the core duty."
  },
  {
   "tier": "more",
   "ids": [
    "ind-ctv"
   ],
   "why": "connected TV is named in the posting: getting a test build onto Roku, Fire TV, Apple TV and Chromecast, and checking the ad calls in order."
  },
  {
   "tier": "less",
   "ids": [
    "sql",
    "code-data"
   ],
   "why": "finding duplicates in session data at scale."
  },
  {
   "tier": "less",
   "ids": [
    "patterns"
   ],
   "why": "events that fire only sometimes."
  },
  {
   "tier": "less",
   "ids": [
    "dash",
    "metrics",
    "stats-basics"
   ],
   "why": "what a dashboard drop means."
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
   ],
   "why": "an hourly rate is asked."
  },
  {
   "tier": "less",
   "ids": [
    "tests",
    "oa-speed"
   ],
   "why": "no reports either way for this role; the 2025 logic and reading tests were likely TestGorilla's."
  },
  {
   "tier": "less",
   "ids": [
    "stories",
    "why"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "ind-ad"
   ],
   "why": "CTV ad prices, unmeasured CTV spend and video viewability, for \"What do you know about our industry?\" at a media client (added to the site 2026-12-23)."
  }
 ],
 "missing": [
  "The full order of events in a video session around the ads: session start, content start, progress, pause, buffering and complete. The site covers the order of ad events, and checks only that a start comes before its complete.",
  "Media analytics platforms: Adobe's media analytics and Nielsen. An outside reference: Adobe's \"Test 1: standard playback\" validation page.",
  "Contractor pay through payment platforms such as PayPal and Payoneer. The site covers W2, 1099 and self-employment tax."
 ]
};

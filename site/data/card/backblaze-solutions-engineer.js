// Written by tools/card-digest.js from career-data/interview-prep/backblaze-solutions-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["backblaze-solutions-engineer"] = {
 "id": "backblaze-solutions-engineer",
 "employer": "Backblaze",
 "title": "Solutions Engineer",
 "tracker": 8,
 "score": "4.3",
 "status": "Applied",
 "job": "solutions",
 "line": "employer posting: four conversations, a recruiter screen, the hiring manager, the principal solutions architect, then a member of the Solutions Engineering team, built around a proof of concept you ran; no coding round, demo, panel or take-home is named; time to offer not published (2 weeks to 2 months across all roles on Glassdoor [candidate reports only]).",
 "risk": "your CV shows no vendor proof of concept, so a vague answer to the PoC walkthrough and its unwelcome result can sink the hiring manager round; tell the extraction fix as a PoC with its success test and numbers, and name a bad result only if it really happened.",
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
  "lead": "Typical: 4 conversations (as of 2026-11-18, unchanged on 2026-12-23). Time: about 25 days on average across all Backblaze roles on Glassdoor (as of 2026-10;; seen once in a search summary, and not found again in two searches on 2026-12-23) [candidate reports only]; 2 weeks to 2 months in Glassdoor reports, mostly for software engineers, dates mostly not shown [candidate reports only]; about two rounds and a reply within a week on Comparably, date not shown [candidate reports only]. The sources disagree, none is for an SE role, and all were seen in search summaries.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
  ],
  "notes": [
   "The posting names who you meet and three topics: a PoC you ran (with the unwelcome result), a technical problem you dug into, and how you work with customers and AEs. Length and platform of each conversation: not reported.",
   "Other Backblaze postings print a panel, a take-home or a presentation when the employer wants one: AE Neocloud UK (a pursuit walkthrough, including one that stalled, talks with the Sales Engineer and the Field CTO, then a panel); the AI Specialist and Executive Program Lead (your own 90-day plan for the role, then a panel; corrected on 2026-12-23 (review): the posting asks for the plan but does not call it a presentation); customer success roles (talent acquisition intro, hiring manager, panel, final); an account-based marketing role (take-home and panel) (as of 2026-12-23). The SE Manager loop, for comparison: recruiter, VP of Solutions Engineering, principal solutions architect, and a sales manager from the AE team.",
   "Backblaze publishes no hiring guide or candidate FAQ: the careers page links only to the job board, the postings carry the interview sections, and the blog's hiring posts that show a date are from 2016 to 2020 ( to).",
   "Glassdoor statistics across all roles: about 71% positive across 17 interviews, difficulty about 2.7 of 5, a presentation in about 9% of reported processes; unverified, seen in a search snippet (as of 2026-10) [candidate reports only]. Checked on 2026-12-23 (review): a search summary of another Glassdoor page showed 79% positive and the same 2.7 difficulty, so treat the share as uncertain."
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
   ],
   "why": "the posting's interview section is built around a PoC you ran."
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ],
   "why": "the result the customer did not hope for, and how you reported it; Backblaze builds the failure into the question."
  },
  {
   "tier": "more",
   "ids": [
    "discovery"
   ],
   "why": "you join discovery with the AE from the first call, and a 2020 Backblaze post names asking the right questions as the SE manager's top criterion; its page also explains MEDDPICC."
  },
  {
   "tier": "more",
   "ids": [
    "hire-manager"
   ],
   "why": "the posting names a hiring manager conversation, and its topics are a PoC you ran and how you work with AEs."
  },
  {
   "tier": "more",
   "ids": [
    "objections"
   ],
   "why": "the interview asks how you work with Account Executives, and the posting compares cost with AWS and Google."
  },
  {
   "tier": "more",
   "ids": [
    "tech-talk"
   ],
   "why": "the principal solutions architect will ask how compute, storage and networking fit together."
  },
  {
   "tier": "more",
   "ids": [
    "project"
   ],
   "why": "a technical problem you dug into yourself."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "programming fluency to script tests is required, so be ready to describe a test script out loud."
  },
  {
   "tier": "more",
   "ids": [
    "hosting"
   ],
   "why": "the S3 API is a plus in the posting; this covers presigned URLs and multipart uploads."
  },
  {
   "tier": "more",
   "ids": [
    "objstore"
   ],
   "why": "B2 is sold as S3-compatible, and the S3 API is a plus; it shows how to point an S3 SDK or CLI at another store, what breaks, and how to test it in ten minutes."
  },
  {
   "tier": "more",
   "ids": [
    "cloud-cost"
   ],
   "why": "the posting compares Backblaze's cost with AWS and Google; its storage and egress part works out a B2 bill against an Amazon S3 bill."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "a technical result for an engineer or an executive."
  },
  {
   "tier": "more",
   "ids": [
    "onboarding"
   ],
   "why": "the posting names adoption and expansion after the sale."
  },
  {
   "tier": "more",
   "ids": [
    "advise"
   ],
   "why": "the posting asks you to carry gaps and requests to Product with evidence."
  },
  {
   "tier": "more",
   "ids": [
    "aws-core"
   ],
   "why": "the posting names AWS among the clouds that count, and compares Backblaze's cost with AWS and Google."
  },
  {
   "tier": "more",
   "ids": [
    "ind-dc"
   ],
   "why": "the posting names AI infrastructure providers, neoclouds, GPU workloads and CoreWeave; it covers who pays whom among clouds, neoclouds and data centers, and why power and memory limit growth in 2026."
  },
  {
   "tier": "more",
   "ids": [
    "gpu"
   ],
   "why": "the posting names GPU workloads and lists checkpointing as a plus; its storage part covers checkpoints and the read and write speeds a GPU cluster needs."
  },
  {
   "tier": "more",
   "ids": [
    "ind-saas"
   ],
   "why": "the posting names expansion after the sale and prices Backblaze against AWS and Google; it explains usage pricing and net revenue retention, which Backblaze reports for B2 (115% in Q3 2026)."
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ],
   "why": "the posting asks how Backblaze fits into a customer's AI data pipeline."
  },
  {
   "tier": "more",
   "ids": [
    "recruiter"
   ],
   "why": "the posting names a recruiter screen as the first of the four conversations."
  },
  {
   "tier": "more",
   "ids": [
    "hire-fit"
   ],
   "why": "the posting says a sales background is not required, and the report's red-flag questions include why you, when you have not held a Solutions Engineer title."
  },
  {
   "tier": "more",
   "ids": [
    "rounds-solutions"
   ],
   "why": "it names Backblaze's four conversations and the missing demo round."
  },
  {
   "tier": "less",
   "ids": [
    "why"
   ],
   "why": "for the recruiter and the hiring manager."
  },
  {
   "tier": "less",
   "ids": [
    "stream"
   ],
   "why": "your Spark platform is the pipeline you can draw."
  },
  {
   "tier": "less",
   "ids": [
    "hire-leaving"
   ],
   "why": "the report lists why your last full-time role ended as a red-flag question."
  },
  {
   "tier": "less",
   "ids": [
    "code-read"
   ],
   "why": "the current posting asks for scripting, and a 2020 Backblaze post adds reading code; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "demo"
   ],
   "why": "the posting says the job is not demos and hand-offs and names no demo round, though Glassdoor shows a presentation in about 9% of processes across all roles (unverified); read it if the recruiter adds one."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "the employer prints four conversations and none is a coding round, but the posting names programming fluency and one company-wide report (role not shown) had an interviewer focused on Python; no reports either way for this role."
  }
 ],
 "missing": [
  "Object storage in AI training and inference pipelines (how training data moves from object storage to the GPU servers, and where model artifacts live): the posting asks where a storage layer sits; GPU clusters: health, fabrics and sharing now covers checkpoints and the read and write speeds a GPU cluster's storage needs, but no subject covers where object storage sits in the pipeline, the site mentions model artifacts only in passing, and `ind-dc` covers who pays whom among clouds and neoclouds, not the pipeline.",
  "A fair storage throughput test (object sizes, parallel requests, part size, time to first byte against total time, cost per TB): PoCs and benchmarks are the core duty, and no subject covers a storage benchmark."
 ]
};

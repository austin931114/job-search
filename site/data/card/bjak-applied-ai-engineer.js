// Written by tools/card-digest.js from career-data/interview-prep/bjak-applied-ai-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["bjak-applied-ai-engineer"] = {
 "id": "bjak-applied-ai-engineer",
 "employer": "BJAK",
 "title": "Applied AI Engineer",
 "tracker": 62,
 "score": "3.8",
 "status": "Applied",
 "job": "ai-eng",
 "line": "posting: an online assessment or practical task, a technical interview, then a CEO or final round, with an offer within 1 week for strong candidates; reports for other roles add a timed TestGorilla test, live coding and system design, and an HR call before or after the test, over 2 to 4 weeks [candidate reports only].",
 "risk": "the timed online test comes first and decides most outcomes, and HR may undersell it, so practice timed Python problems on heaps and graphs plus ML and PyTorch basics with no AI help, and take the test in a long, quiet slot the day the link arrives.",
 "first": [
  "code-puzzle",
  "ml",
  "oa-code-other"
 ],
 "short": [
  "The first step decides most outcomes: an online assessment or a practical task, and BJAK says candidates who finish assessments quickly are prioritized (as of 2026-12-23). HR may undersell it: HR told one AI Engineer the home assessment was very easy and might take 30 minutes, and the candidate found it random and difficult (review dated 2025-11-19); and a product designer got a 3-day task right after being shortlisted, before any conversation, with the clock running from the moment the email was sent (review dated 2026-04-25) [candidate reports only]. Answer the link the day it arrives, and treat any length HR quotes as a minimum [inferred from]. Reports for AI roles describe a timed, proctored test, named as TestGorilla in at least 2 of them, with LeetCode-style problems plus AI, ML and PyTorch questions [candidate reports only, 5 reports] (as of 2025 to 2026; to). Corrected on 2026-12-23 (review): the report of a test sent right after shortlisting is a product designer's, not an AI role's, and the 30-minute quote comes from the same AI Engineer as the November 2025 min-heap report.",
  "Practice for that test: easy to medium problems in Python on arrays, hashing, heaps and graphs (breadth-first search, shortest path), timed, out loud and with no AI help; then ML and PyTorch basics [inferred from candidate reports]. The test looks generic: in one computer vision test only about 10 questions were on computer vision (June 2026 in one summary) [candidate reports only], so keep agent design for the technical interview [inferred].",
  "The technical call: live coding and system design, and maybe your own code on screen (one candidate had to explain the async functions in their project; role and date not shown) [candidate reports only]; be ready for a Node.js question (see the technical interview). Bring the Proptimal agent: the model proposes edits, a deterministic engine computes every number, a person approves, and prompt caching cut uncached prompt tokens 69% per turn.",
  "Biggest gap: evaluations. cv.md shows measured results but names no evaluation framework. Honest answer: say how you measured (patent classification accuracy from 62% to 71%; every row of a rent roll read, 40 rows before and all 301 after), then how you would build a test set from real KYC or support cases, with a number that stops a launch.",
  "Why BJAK: BJAK's own pages say it serves more than 9 million users (no date shown; as of 2026-12-23); in December 2025 the founder told Bloomberg about 7 million users, 16 insurers, profit since 2019, Europe next and an IPO within two years (as of 2025-12-16); and this role builds the AI agents of the new AI Neobank app (as of 2026-12-23). Say \"more than 9 million users, by your own site\". Corrected on 2026-12-23 (review): the card gave Bloomberg's 7 million as the current count.",
  "Where the evidence is thin: every candidate report is for another title or region, read as a Glassdoor search summary except one page of 3 product designer reports read in full; a second search found no US report and 0 Mandarin posts; BJAK's careers page has no hiring guide or candidate FAQ; nothing public says what the CEO round asks; and reports describe no feedback, missed interviews and unclear next steps [candidate reports only]. Expect silence or a late test link."
 ],
 "steps": {
  "lead": "Typical: 3 rounds after the application, and for strong candidates BJAK aims to finish and make an offer within 1 week from the start of interviews (as of 2026-12-21). It can take longer: a US product designer (interviewed October 2025, review dated 2025-12-11) had 4 rounds over 3 weeks, an HR call, a 3-day design task, then rounds with an executive director and the chairman, and got a verbal offer that was withdrawn a day later when the job was canceled; another product designer took 4 weeks (October 2025); and an AI and ML candidate who came through a recruiter reported about 2 weeks and no offer (August 2025 in one summary) [candidate reports only]. Corrected on 2026-12-23 (review): the card said the US product designer got no offer. The same steps are printed on at least 1,319 of BJAK's 1,543 postings (as of 2026-12-23), including your other BJAK application (row 76, card bjak-applied-ai-engineer-ai-finance-agent.md).",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Online assessment or practical task",
    "Timed and proctored, often on TestGorilla: 2 LeetCode-style problems; or 1 hard problem in 45 minutes; or about 3 hours with system design and AI and ML multiple choice. Screen share plus a phone camera on keyboard and monitor (date not shown). For a product designer, a 3-day task arrived right after shortlisting, timed from the email (2026-04-25)",
    "Nobody live (one report says AI-proctored)",
    "Coding (heaps, graphs), ML, PyTorch, system design"
   ],
   [
    "Technical interview",
    "Live coding and a system design talk; one candidate opened their own project code",
    "Engineers (titles not reported)",
    "Coding, design, depth on your own work; one AI and ML candidate was asked about Node.js (August 2025 in one summary)"
   ],
   [
    "CEO or final round",
    "not reported",
    "A CEO; which one is unclear (see below). A US product designer's last rounds were with an executive director and the chairman (October 2025)",
    "none found"
   ],
   [
    "HR or recruiter call",
    "Not printed in the posting. Product designers: before the task (October 2025) or after it (2026-04-25). AI roles: HR made the first contact on LinkedIn and sent the test (2025-11-19); one AI Engineer's HR interview, booked after the test, never took place (date not shown)",
    "HR",
    "Behavioral and past-experience questions (one 2026 report); efficiency and overtime (one 2026 product designer)"
   ]
  ],
  "notes": []
 },
 "ask": [
  "The first step is an online assessment or a practical task. Which one does this role use, how long is it, and may I use AI coding tools in it?",
  "Your US board lists an open CEO seat for AI Neobank. Who runs the final round for this role, and who would I report to day to day?",
  "The posting names onboarding, KYC and risk review. For US users, which of these workflows is live today, and which would this hire take first?",
  "How do you test an agent before it touches KYC or payments? Is there an evaluation set and a human review step today?",
  "The founder told Bloomberg about Spain, Germany and an IPO within two years. Where does the US neobank sit in that plan, and does it run with a US bank partner?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "code-puzzle"
   ],
   "why": "heaps and graphs came up in AI test reports; it covers heaps and breadth-first search, and its topic \"When the coding round is a puzzle\" walks through Dijkstra's method with a heap."
  },
  {
   "tier": "more",
   "ids": [
    "ml"
   ],
   "why": "ML questions came up in three AI test reports and PyTorch in two, one dated November 2025 [candidate reports only]. Its longer text \"PyTorch basics for an LLM application engineer\" covers tensors, the training loop, eval mode and no_grad (site text added 2026-12-23)."
  },
  {
   "tier": "more",
   "ids": [
    "oa-code-other"
   ],
   "why": "candidate reports name TestGorilla; its topic \"TestGorilla: short tests where a skip counts as wrong\" covers no going back, webcam snapshots and one display."
  },
  {
   "tier": "more",
   "ids": [
    "oa-start"
   ],
   "why": "HR once quoted far too short a length, and a product designer's clock started when the email was sent [candidate reports only]; it covers what to ask, the setup the day before, and the time per item."
  },
  {
   "tier": "more",
   "ids": [
    "tests"
   ],
   "why": "the first step is a timed test, and fast finishers go first."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "the posting asks for strong practical coding in Python, and the first step may be a practical task."
  },
  {
   "tier": "more",
   "ids": [
    "oa-ai"
   ],
   "why": "candidates describe a proctored test (screen share, a phone camera, in one report AI proctoring), and the AI rule for this test is not reported; ask for it in writing."
  },
  {
   "tier": "more",
   "ids": [
    "agents"
   ],
   "why": "agents with tool calls and guardrails for KYC and support are the job."
  },
  {
   "tier": "more",
   "ids": [
    "aieval"
   ],
   "why": "evaluations are named in the posting and are your main gap."
  },
  {
   "tier": "more",
   "ids": [
    "rag"
   ],
   "why": "retrieval is named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "design-how"
   ],
   "why": "the posting asks you to design around accuracy, latency, cost and trust, and candidates describe a system design talk."
  },
  {
   "tier": "more",
   "ids": [
    "design-live"
   ],
   "why": "the posting rules out people who see AI as demos rather than working systems."
  },
  {
   "tier": "more",
   "ids": [
    "project"
   ],
   "why": "the technical call may open your own code."
  },
  {
   "tier": "more",
   "ids": [
    "aicost"
   ],
   "why": "the posting names latency and cost; the study sheet marks it More important for BJAK."
  },
  {
   "tier": "more",
   "ids": [
    "ind-fin"
   ],
   "why": "the posting names KYC, risk review and payments for a neobank app; it covers what KYC and anti-money laundering rules ask of a bank, what identity and document checks cost, and an audit trail for each decision. Its sample answer has a sentence for BJAK with the same figure as BJAK's own pages, more than 9 million users (checked 2026-12-23)."
  },
  {
   "tier": "more",
   "ids": [
    "langs"
   ],
   "why": "TypeScript and JavaScript are named in the posting, and cv.md lists Next.js and React but not the languages; answer at your true level."
  },
  {
   "tier": "more",
   "ids": [
    "leader"
   ],
   "why": "the last round is with a CEO."
  },
  {
   "tier": "more",
   "ids": [
    "recruiter"
   ],
   "why": "one 2026 report describes an HR call with behavioral and past-experience questions, before or after the test [candidate reports only]."
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ],
   "why": "the behavioral questions in that HR call; give each story your own part and a number."
  },
  {
   "tier": "more",
   "ids": [
    "takehome"
   ],
   "why": "the first step may be a practical task instead of a test."
  },
  {
   "tier": "more",
   "ids": [
    "rounds-ai"
   ],
   "why": "it has a row on BJAK's printed steps."
  },
  {
   "tier": "less",
   "ids": [
    "why-that"
   ],
   "why": "defend the design of your own agent."
  },
  {
   "tier": "less",
   "ids": [
    "limit"
   ],
   "why": "for KYC and banking questions beyond your experience."
  },
  {
   "tier": "less",
   "ids": [
    "ai-tools"
   ],
   "why": "ask the rules before the test."
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
   ],
   "why": "no US posting shows pay, and the report says it may be below US norms; ask for the range first."
  },
  {
   "tier": "less",
   "ids": [
    "hire-checks"
   ],
   "why": "a US product designer's verbal offer was withdrawn a day later when the job was canceled (October 2025) [candidate reports only]; get any offer in writing (added 2026-12-23 in the review)."
  },
  {
   "tier": "less",
   "ids": [
    "hire-follow"
   ],
   "why": "reports describe silence after tests, no feedback and a booked HR call that never took place [candidate reports only]; follow up at set times without pestering (added 2026-12-23 in the review)."
  }
 ],
 "missing": [
  "Sanctions screening, and how a KYC review agent splits the work between automatic checks and a person: the posting names KYC and risk review; `ind-fin` now covers customer identification, anti-money laundering reports, the cost of identity and document checks, and an audit trail for each decision, but no subject covers sanctions screening or the review flow itself. (Narrowed on 2026-12-23.)",
  "A test that uses your phone as a second camera on your keyboard and monitor while you share your screen (how to set it up, since the site's test station advice keeps the phone off the desk): candidates describe this setup for BJAK, and `oa-ai` and `oa-start` cover webcams, one monitor and closed apps but not a phone camera. (Narrowed on 2026-12-23; the weighted shortest path item was removed, since `code-puzzle` now covers it.)"
 ]
};

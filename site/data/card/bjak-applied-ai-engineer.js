// Written by tools/card-digest.js from career-data/interview-prep/bjak-applied-ai-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["bjak-applied-ai-engineer"] = {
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
  ]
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
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ml",
    "ml-basics",
    "ml-train"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "oa-code-other"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "oa-start"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tests"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-data",
    "code-build"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "oa-ai"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "agents"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "aieval"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "rag"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-how"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-live"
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
    "aicost"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-fin"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "id-fraud"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "langs"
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
    "recruiter"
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
    "takehome"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "rounds-ai"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "why-that"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "limit"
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
    "hire-pay"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "hire-checks"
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

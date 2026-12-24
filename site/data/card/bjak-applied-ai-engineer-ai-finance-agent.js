// Written by tools/card-digest.js from career-data/interview-prep/bjak-applied-ai-engineer-ai-finance-agent.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["bjak-applied-ai-engineer-ai-finance-agent"] = {
 "first": [
  "code-puzzle",
  "ml",
  "oa-code-other"
 ],
 "short": [
  "The first step decides most outcomes: an online assessment or a practical task, and BJAK says candidates who finish assessments quickly are prioritized (as of 2026-12-23). HR may undersell it: HR told one AI Engineer the home assessment was very easy and might take 30 minutes, and the candidate found it random and difficult (review dated 2025-11-19); and a product designer got a 3-day task right after being shortlisted, before any conversation, with the clock running from the moment the email was sent (review dated 2026-04-25) [candidate reports only]. Answer the link the day it arrives, and treat any length HR quotes as a minimum [inferred from]. Reports for AI roles describe a timed, proctored test, named as TestGorilla in at least 2 of them, with LeetCode-style problems plus AI, ML and PyTorch questions [candidate reports only, 5 reports] (as of 2025 to 2026; to). Practice easy to medium Python problems on hashing, heaps and graphs, timed and with no AI help [inferred from candidate reports]. The test looks generic (in one computer vision test only about 10 questions were on computer vision; June 2026 in one summary) [candidate reports only], so keep finance agent design for the technical interview [inferred]. Corrected on 2026-12-23 (review): the report of a test sent right after shortlisting is a product designer's, not an AI role's, and the 30-minute quote comes from the same AI Engineer as the November 2025 min-heap report.",
  "What is different from the general Applied AI Engineer posting (row 62): this team builds the AI Finance Agent, not the AI Neobank app; its workflows add claims, renewals, payments and internal tools, while row 62 names KYC, risk review and document handling; it asks you to design evaluation, monitoring and fallback flows and to prototype with users or operators before you ship; it prefers Python and backend systems; it adds privacy and failure modes to the constraints and insurance to the plus list; and it has no section called The Bar (as of 2026-12-21).",
  "The technical call: live coding, system design and maybe your own code on screen (role and date not shown) [candidate reports only]; be ready for a Node.js question (see the technical interview). Lead with finance: the Proptimal financial modeling agent (the model proposes edits, a deterministic engine computes every number, a person approves) and the formula-driven Excel export checked against IronCalc (cv.md).",
  "Biggest gap: evaluation, accuracy, latency, cost and privacy are only partly shown. cv.md has prompt caching (69% fewer uncached prompt tokens per turn), measured accuracy (62% to 71%) and local LLMs for secure inference, but no evaluation framework. Honest answer: describe the measurements, then the test set and fallback you would build for a claims or renewal agent.",
  "Why BJAK: BJAK's own pages say it serves more than 9 million users (no date shown; as of 2026-12-23); in December 2025 the founder told Bloomberg about 7 million users, 16 insurer partners, profit since 2019, and plans for Europe and an IPO (as of 2025-12-16); and a US AI Finance business is being built: the board lists a CEO - AI Finance seat and 9 AI Finance Agent roles (as of 2026-12-23). Say \"more than 9 million users, by your own site\". Corrected on 2026-12-23 (review): the card gave Bloomberg's 7 million as the current count.",
  "Where the evidence is thin: all reports are for other titles or regions, read as Glassdoor search summaries except one page of 3 product designer reports read in full; a second search found no US report and 0 Mandarin posts; BJAK's careers page has no hiring guide or candidate FAQ; nothing public says what the CEO round asks; reports describe no feedback, missed interviews and unclear next steps [candidate reports only]. This is your second BJAK application, so BJAK may treat both as one candidacy [inferred from and]."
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
  "The role covers claims, renewals and payments. Is the AI Finance Agent for consumers, for your operations team, or both, and which workflow comes first?",
  "The posting asks for fallback flows. When the agent is unsure today, does it hand over to a rule engine or to a person?",
  "BJAK says it serves more than 9 million users, with 16 insurer partners. Will the Finance Agent use that insurance data, such as renewal dates, and what consent rules apply in the US?",
  "The US board lists a CEO for AI Finance and nine AI Finance Agent roles. How big will the US team be, and how does it work across time zones with the Malaysian headquarters?",
  "I applied to both the Applied AI Engineer and the AI Finance Agent postings. Are they one process, and which team fits a background in LLM agents for financial modeling?"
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
    "takehome"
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
    "aieval",
    "ai-live"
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
    "api"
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
    "payments"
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
    "ai-tools"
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

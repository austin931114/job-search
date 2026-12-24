// Written by tools/card-digest.js from career-data/interview-prep/nice-ai-interactions-engineer-cx.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["nice-ai-interactions-engineer-cx"] = {
 "id": "nice-ai-interactions-engineer-cx",
 "employer": "NICE",
 "title": "AI Interactions Engineer, CX",
 "tracker": 65,
 "score": "4.1",
 "status": "Applied",
 "job": "ai-eng",
 "line": "no published steps; NiCE and Cognigy reports for other roles show 3 to 4 steps: a recruiter screen, a call of about 30 minutes with a manager or VP, sometimes a test or a take-home task, then a panel (candidate reports only; time to offer not reported for this title).",
 "risk": "no contact center (CCaaS, ACD or IVR) work and no conversation designer title, for a posting that asks for 3+ years of conversational or UX design.",
 "first": [
  "agents",
  "aieval",
  "discovery"
 ],
 "short": [
  "No published steps. Reports for NiCE and Cognigy roles show a recruiter screen, a call of about 30 minutes with a manager or VP, sometimes a test (aptitude or numeracy in older engineering reports) or a take-home task (Cognigy), then a panel (2017 to 2026); Glassdoor's averages are 12 days to hire across NiCE and 6 days across 39 software engineer interviews (date not shown; read 2026-12-23 as a search summary) [candidate reports only].",
  "What decides it: can you design, build and test an AI agent conversation for a customer (intents and journeys, a persona, prompts, testing, multimodal experiences), and can you lead a design workshop (as of 2026-12-21). Voice flows and the handover to a person are likely parts of that work [inferred from JD].",
  "The one case to practice: in 20 minutes, design a virtual agent for one use case (for example, a customer who wants to change a delivery date): intents, the happy path, two failure paths, the handover to a human agent, and how you would test it. Then present it as you would in a customer workshop [inferred from JD].",
  "Biggest gap: no CCaaS, ACD or IVR work and no conversation designer title (report 065). Honest answer: you have built LLM agents with a person in the loop and measured them, and you have learned how Cognigy builds agents and the contact center words (see Gaps).",
  "For \"why NiCE\": AI annual recurring revenue grew 46% to $392 million (as of 2026-11-04), and on the results call the CEO said that within AI, Cognigy \"continues to be the key growth driver\" (the transcript spells it \"NICE Cognitive\"; as of 2026-11-04).",
  "If pay comes up: give the same number you gave on the form (see `private/status-cleanup-2026-12-23/pay-answers-by-employer.md`, which is not in git). The posted range is $102,080 to $125,280 a year, and the role may also be eligible for an annual bonus (as of 2026-12-23)."
 ],
 "steps": {
  "lead": "Typical: 3 to 4 steps in NiCE and Cognigy reports (2017 to 2026); Glassdoor's averages are 12 days to hire across NiCE and 6 days across 39 software engineer interviews (date not shown; read 2026-12-23 as a search summary) [candidate reports only]. Dataford gives 5 rounds over about 4 to 6 weeks for a NiCE AI Engineer (a prep site, not checked against reports).",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter screen",
    "Phone or video",
    "Recruiter",
    "Background, remote work, pay"
   ],
   [
    "Manager or leader call",
    "About 30 minutes, virtual (one 2026 report)",
    "Hiring manager or a VP",
    "Why NiCE, your view of AI's future, your hardest task"
   ],
   [
    "Test or take-home",
    "Older NiCE engineering reports: an aptitude (verbal and quantitative) or numeracy test. Cognigy: a take-home technical task after the first interview",
    "None",
    "Reasoning; building something that works"
   ],
   [
    "Technical panel or presentation",
    "Panel; 14% of NiCE software engineer interviews include a presentation (aggregate)",
    "Team members; Professional Services leads [inferred from JD]",
    "Technical depth, presenting"
   ],
   [
    "Final round",
    "HR and director rounds in one Pune report; not reported for US roles",
    "",
    ""
   ]
  ],
  "notes": []
 },
 "ask": [
  "Next-generation Cognigy builds agents from reusable skills and personas. Does Professional Services keep a library of skills that it reuses across customers?",
  "How do you test an agent before go-live today: the Cognigy Simulator, decision tracing, or your own test sets from transcripts?",
  "What share of your projects are voice and what share chat, and are customers using the speech-to-speech models yet?",
  "For customers on Amazon Connect or Genesys rather than CXone, how does the handover to a human agent work?",
  "How is a delivery judged: containment, customer satisfaction, or time to go-live? One of your telecom stories cites 95% AI containment."
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "agents"
   ],
   "why": "the job is to design, build, test and refine AI agents."
  },
  {
   "tier": "more",
   "ids": [
    "aieval"
   ],
   "why": "testing and refining agents is named."
  },
  {
   "tier": "more",
   "ids": [
    "discovery"
   ],
   "why": "design workshops and turning business goals into solutions are named."
  },
  {
   "tier": "more",
   "ids": [
    "demo"
   ],
   "why": "a design exercise or presentation is likely."
  },
  {
   "tier": "more",
   "ids": [
    "rag"
   ],
   "why": "Cognigy agents answer from knowledge stores."
  },
  {
   "tier": "more",
   "ids": [
    "onboarding"
   ],
   "why": "customer and partner onboarding is named."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "you consult for customers and partners who are not engineers."
  },
  {
   "tier": "more",
   "ids": [
    "project"
   ],
   "why": "one agent told end to end."
  },
  {
   "tier": "more",
   "ids": [
    "ind-saas"
   ],
   "why": "a reported NiCE leader call asked why NiCE and your view of AI's future; NICE is in its customer experience row."
  },
  {
   "tier": "less",
   "ids": [
    "writing"
   ],
   "why": "dialog scripts and prompts are written work."
  },
  {
   "tier": "less",
   "ids": [
    "roleplay"
   ],
   "why": "a workshop run with the panel as the customer."
  },
  {
   "tier": "less",
   "ids": [
    "pilot"
   ],
   "why": "delivery projects often start small."
  },
  {
   "tier": "less",
   "ids": [
    "ml"
   ],
   "why": "precision and recall help when you tune intents."
  },
  {
   "tier": "less",
   "ids": [
    "api",
    "aicost"
   ],
   "why": "back-end calls and model choice."
  },
  {
   "tier": "less",
   "ids": [
    "ai-biz"
   ],
   "why": "when an LLM is the wrong tool, for the \"when would you use an LLM instead\" follow-up, and how to rank a customer's use cases."
  },
  {
   "tier": "less",
   "ids": [
    "oa-speed"
   ],
   "why": "older NiCE engineering reports had an aptitude or numeracy test."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-ai"
   ],
   "why": "its row for this job says no process is printed, and no NiCE rule on AI tools was found, so ask the recruiter."
  },
  {
   "tier": "less",
   "ids": [
    "hire-fit"
   ],
   "why": "no conversation designer title (report 065)."
  }
 ],
 "missing": [
  "Conversation design for voice and chat (intents, slots, reprompts, confirmations, personas, handover to a person): the core of the posting; no subject covers it.",
  "Contact center basics (CCaaS, ACD, IVR, routing, containment): preferred in the posting; no subject explains them (keyword check, 2026-12-23: contact center software appears only as one customer experience row in B2B SaaS: seats, usage and outcome prices).",
  "Cognigy and CXone basics: the platform this team builds on."
 ]
};

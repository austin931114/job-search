// Written by tools/card-digest.js from career-data/interview-prep/nice-ai-interactions-engineer-cx.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["nice-ai-interactions-engineer-cx"] = {
 "first": [
  "agents",
  "ind-voice",
  "aieval",
  "discovery"
 ],
 "short": [
  "No published steps. Reports for NiCE and Cognigy roles show a recruiter screen, a call of about 30 minutes with a manager or VP, sometimes a test (aptitude or numeracy in older engineering reports) or a take-home task (Cognigy), then a panel (2017 to 2026); Glassdoor's averages are 12 days to hire across NiCE and 6 days across 39 software engineer interviews (date not shown; read 2026-12-23 as a search summary) [candidate reports only].",
  "What decides it: can you design, build and test an AI agent conversation for a customer (intents and journeys, a persona, prompts, testing, multimodal experiences), and can you lead a design workshop (as of 2026-12-21). Voice flows and the handover to a person are likely parts of that work [inferred from JD].",
  "The one case to practice: in 20 minutes, design a virtual agent for one use case (for example, a customer who wants to change a delivery date): intents, the happy path, two failure paths, the handover to a human agent, and how you would test it. Then present it as you would in a customer workshop [inferred from JD].",
  "Biggest gap: no CCaaS, ACD or IVR work and no conversation designer title (report 065). Honest answer: you have built LLM agents with a person in the loop and measured them, and you have learned how Cognigy builds agents and the contact center words (see Gaps).",
  "For \"why NiCE\": AI annual recurring revenue grew 46% to $392 million (as of 2026-11-04), and on the results call the CEO said that within AI, Cognigy \"continues to be the key growth driver\" (the transcript spells it \"NICE Cognitive\"; as of 2026-11-04).",
  "If pay comes up: give the same number you gave on the form (see `private/career-profile/pay-answers-by-employer.md`, which is not in git). The posted range is $102,080 to $125,280 a year, and the role may also be eligible for an annual bonus (as of 2026-12-23)."
 ],
 "steps": {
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
  ]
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
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-voice"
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
    "discovery"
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
    "tam-account"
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
    "project"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-saas"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "reply"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "roleplay"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "pilot"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ml-basics"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "api",
    "aicost"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ai-biz"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-speed"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-ai"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "why"
   ]
  }
 ]
};

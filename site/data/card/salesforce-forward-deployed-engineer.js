// Written by tools/card-digest.js from career-data/interview-prep/salesforce-forward-deployed-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["salesforce-forward-deployed-engineer"] = {
 "first": [
  "rounds-fde",
  "agents",
  "aieval"
 ],
 "short": [
  "What decides it: one AI system you built, told three levels deep (the design, how you measured quality, what broke and what you changed), and how you handle a customer. A December 2025 FDE thread says the technical round is mostly communication and behavioral questions on your AI work (as of 2025-12-11; not re-read: blocked); a 2025 FDE final was \"mostly about how do i collect requirements\" (as of 2025-10-21) [candidate reports only].",
  "In person before any offer: Salesforce's \"How we hire\" page requires an interview at a Salesforce office before an offer, with no exceptions listed (a line added between 2026-08-19 and 2026-09-07; read 2026-12-23). A December 2026 FDE review says the final round was on site, with a demo and a project (as of 2026-12-11; not re-read: blocked) [candidate reports only].",
  "Online test: expect a timed HackerRank test before the technical rounds (as of 2026-12-23). An FDE candidate who took it in August 2026 called it relatively easy, in four parts: an easy coding question, an email to a customer, multiple-choice system design and AI-assisted coding; its length is not reported (as of 2026-12-16; not re-read: blocked) [candidate reports only].",
  "Level and pay: the title says Mid/Senior; the requisition asks for \"3+ years (6-10 years for Senior levels)\", and one base band covers both, $88,970 to $287,910 ($97,860 to $316,750 in the DC metro), most of it above $150,000 (as of 2026-12-23). A 2025 FDE candidate says there was little room to negotiate, and that the offer started one level below their current one (as of 2025-10-21; level part not re-read: blocked) [candidate reports only]. Ask the recruiter which level they have in mind and which part of the band applies in Virginia.",
  "The one exercise to practice: a requirements walk-through for a vague customer ask (your first five questions, how you confirm the success metric, how you write it back), plus the reported scenario of a client who insists on a different large language model than the one you proposed (as of 2025-10-21) [candidate reports only].",
  "Biggest gap and the answer: you have not built on Salesforce, and in two 2026 reports the final interviewer wanted prior Salesforce experience (as of 2026-08-27 and 2026-12-16; not re-read: blocked) [candidate reports only]. Say so, then map its building blocks (Agentforce topics, instructions and actions, Agent Script, Apex and Flow, Data 360) to agent work you have shipped: tools, approval steps, evaluation [inferred from JD].",
  "Best \"why us\" fact: Salesforce started its FDE team in April 2025 with a goal of 1,000 FDEs, in pods of one Deployment Strategist and two FDEs that stay about three months with a client (as of 2025-11-19); in September 2026 it named FDE one of four \"hot\" AI roles (as of 2026-09-18).",
  "Limits to check: open until 2027-03-31; travel about 25%, inside your 30% limit; \"Office - Flexible\" means about three office days a week under Salesforce's hybrid guidelines (as of 2026-12-23 and 2024-07-09). Ask how the travel is spread and what that means for Virginia - Remote."
 ],
 "steps": {
  "rows": [
   [
    "Resume screen",
    "An automated tool helps recruiters; opt-out form; humans decide",
    "Recruiter",
    "Fit to the posting"
   ],
   [
    "Recruiter call",
    "Google Meet, camera on; 15 to 30 minutes",
    "Recruiter",
    "Background, interest in customer work, why Salesforce"
   ],
   [
    "Hiring manager",
    "30 to 45 minutes",
    "FDE hiring manager",
    "One AI delivery end to end"
   ],
   [
    "HackerRank",
    "Asynchronous, timed; length not given; four parts in a 2026 report",
    "None",
    "Coding, a customer email, design basics, AI-assisted coding"
   ],
   [
    "Technical round or rounds",
    "About one hour; a lead FDE in 2026",
    "Engineers, a lead FDE",
    "Your RAG or agent work, AI and Salesforce concepts"
   ],
   [
    "Final round",
    "Not reported; prep guides say a panel",
    "Not reported",
    "Requirements (2025); Salesforce experience (2026)"
   ],
   [
    "On-site at a Salesforce office (may be step 6)",
    "Required before any offer; half a day for engineers, travel paid",
    "Not stated for FDE",
    "A demo and a project in one December 2026 report"
   ]
  ]
 },
 "ask": [
  "\"How are pods staffed now, and how many accounts does a mid-level FDE carry at once?\"",
  "\"For someone in Northern Virginia, is the 25% travel on-site weeks at one customer, or a few days a month? What does Office - Flexible mean for Virginia - Remote?\"",
  "\"How much of a typical build is in Agentforce Builder and Agent Script, and how much is Apex, Flow or outside code?\"",
  "\"How do you judge an engagement a success: the customer's own KPI, Agentic Work Units, or agents in production?\"",
  "\"Is onboarding still Ready in Six, and what separates a mid-level FDE from a senior one at review time?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "rounds-fde"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "agents",
    "aieval"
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
    "discovery",
    "vague"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "oa-code",
    "tests",
    "code-puzzle",
    "code-ai"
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
    "oa-ai"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-data",
    "design-connect"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pipes",
    "warehouse",
    "api",
    "model",
    "dash",
    "worktools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "rag",
    "stories"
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
    "crm-admin"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "limit",
    "design-defend",
    "aicost",
    "explain",
    "objections"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "why",
    "recruiter",
    "questions",
    "hire-pay",
    "hire-offer"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ipaas"
   ]
  }
 ]
};

// Written by tools/card-digest.js from career-data/interview-prep/armorcode-forward-deployed-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["armorcode-forward-deployed-engineer"] = {
 "first": [
  "code-data",
  "api",
  "sql"
 ],
 "short": [
  "The evidence is thin. After two searches, nobody has reported an FDE or solutions loop at ArmorCode (as of 2026-12-23). Reports for other roles describe 3 to 5 rounds, mostly technical, plus HR; a task in the last technical round; and a round with the CEO, reported in 2024 and again in 2026. Engineering loops in India add a coding test first, a system design round and a database round with the CTO [candidate reports only], so ask the recruiter whether the FDE loop uses that test. Everything about the FDE rounds below is inferred from the posting.",
  "What decides it: a hands-on build. Expect to pull data from a REST API, clean the JSON, remove duplicates and push the result somewhere, plus a design talk about an AI agent and how you would check its answers [inferred from JD]. The posting asks for Python or JavaScript, REST APIs, JSON, webhooks, SQL and building with LLMs (as of 2026-11-30).",
  "The one test to practice: a short Python script against a paginated API with auth and rate limits, said out loud, then the same data sent on as tickets through a webhook [inferred from JD].",
  "Biggest gap: the posting asks for 7 or more years in a customer-facing technical role, and the CV shows 4+ years in all. The form asks it as a required Yes or No question: give the same answer you gave on the form (see `private/career-profile/pay-answers-by-employer.md`, which is not in git). Honest answer: \"I have 4+ years in all, and I have worked with clients as a solution engineer since October 2024. What I can show is the work itself: LLM agents, API integrations and production code built for clients, plus security data work at CrowdStrike.\"",
  "Why us: on 2026-03-03 ArmorCode raised $16M, partly to scale customer success with more solution architects and AI security specialists. Its Anya Agents (2026-05-19) run inside the platform or outside it through APIs and MCP, and customers can build their own : that is the agent work this job does.",
  "Travel is up to 25% and pay is not posted. Some candidates report slow or missing replies from HR [candidate reports only], so polite follow-ups after each round are normal here."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter screen",
    "A call; candidates came through a recruiter (2024) or a referral (2026); length not reported",
    "A recruiter",
    "Background; for this job, the years question [inferred from JD]"
   ],
   [
    "Online test",
    "Not reported for customer-facing roles; engineering loops in India report a coding test first",
    "None",
    "Coding; data structures and algorithms in engineering loops"
   ],
   [
    "Hiring manager screen",
    "An informal call (director of customer success, March 2026), then a third-party consultant",
    "The hiring manager; an outside consultant",
    "Fit and customer work"
   ],
   [
    "Technical rounds",
    "4 technical rounds then HR (support engineer, March 2024); problem solving, system design and a project discussion with an engineering manager (engineer, probably Team Lead, Gurgaon, October 2024); a system design round after the coding test (engineering, India)",
    "Engineers; an engineering manager",
    "AppSec, operating systems, networking, Linux, APIs, deadlocks, microservices; for FDE, an integration exercise and AppSec concepts [inferred from JD]"
   ],
   [
    "Take-home",
    "A task given in the last technical round (2024); its content is unknown",
    "",
    "Building something that works"
   ],
   [
    "Panel or final round",
    "A CEO round (2024 and 2026); a CTO round on databases in engineering loops; a final onsite with a director and a senior QA manager (October 2024); HR came last in the 2024 support loop; a customer scenario is plausible [inferred from JD]",
    "The CEO, or the CTO or a director for engineers; HR",
    "Leadership fit, values, judgment; databases for engineers"
   ]
  ]
 },
 "ask": [
  "The March 2026 funding is partly for more solution architects and AI security specialists. How many FDEs are there today, and where does the FDE line sit next to Solutions Architects and Customer Success Engineers?",
  "Anya Agents can run outside the platform through APIs and MCP, and customers can build their own. On a typical engagement, how much FDE time goes to customer-specific agents versus integrations and reporting?",
  "The posting says field builds that several customers need become product features. What is the path for that, and what was the last field build that became one?",
  "FDE code runs against customer security data and may use AI coding tools. What review and data-handling rules apply, and which AI tools are approved?",
  "Success is measured partly by time to first value. What is today's baseline for a strategic deployment, and what usually slows it down?"
 ],
 "study": [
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
    "api"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "vuln"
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
    "ai-biz"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "websec"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pipeline"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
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
    "angry"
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
    "leader"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "risk"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "vague"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-access"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools",
    "code-ai"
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
    "ind-sec"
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
    "stories"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-fde"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-start"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-code"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "db-locks"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "os"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "design-defend"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "browser"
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
    "questions"
   ]
  }
 ]
};

// Written by tools/card-digest.js from career-data/interview-prep/telnyx-forward-deployed-engineer-gtm-revops.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["telnyx-forward-deployed-engineer-gtm-revops"] = {
 "id": "telnyx-forward-deployed-engineer-gtm-revops",
 "employer": "Telnyx",
 "title": "Forward Deployed Engineer, GTM (RevOps)",
 "tracker": 156,
 "score": "4.2",
 "status": "Applied",
 "job": "fde",
 "line": "not published; other Telnyx roles report a recruiter call, one practical technical step (an assessment, an at-home test or take-home, or live coding), a team interview and a manager talk; a May 2026 engineering loop had recruiter, technical and team-fit rounds; about 3 to 4 steps over about 4 weeks [candidate reports only].",
 "risk": "the posting text never says remote, though Telnyx says each listing states remote, hybrid or office; US remote rests on the Greenhouse office tag \"United States - Remote\" and Built In's \"In-Office or Remote\", and Telnyx's US offices are in Chicago, Denver and San Francisco, so confirm remote US on the first call; an office-only answer ends it (as of 2026-12-23).",
 "first": [
  "agents",
  "api",
  "design-blocks",
  "rounds-fde"
 ],
 "short": [
  "Confirm remote first. The posting lists \"United States; Brazil; London, United Kingdom; Canada; Dublin, Ireland\" and never says remote, though Telnyx's careers page says each listing states whether a job is remote, hybrid or office based; US remote rests on the Greenhouse office tag \"United States - Remote\" and Built In's \"In-Office or Remote\" (as of 2026-12-23). No closing date is posted (posted 2026-12-21); it asks for 3+ years, with no level in the title.",
  "Pay is not posted. Get the band on the first call: one November 2026 review says the recruiter named no target range and the offer range came in 30% below the figure discussed [candidate reports only] (dated 2026-11-23; not re-read: blocked). If the band sits mostly above $150,000, your ceiling rule applies.",
  "What decides it: proof that you ship agents that act safely. The posting asks for production multi-step agents \"that call tools and manage state\", third-party APIs with \"auth, rate limits, retries, data normalization\", Docker, Kubernetes and CI/CD for your own services, and an engineer who owns incidents and ties the work to revenue (as of 2026-12-21).",
  "How Telnyx tests: no report covers this RevOps role, but other roles report practical work: an assessment, then the team and the manager on the same day (support, 2025); a phone screen, then an at-home technical test; a full coding project on a bug Telnyx had (Dublin, 2024); and a recruiter, technical and team-fit loop where system design ran longest (software engineer, May 2026) [candidate reports only] (search summaries, 2026-12-23). No timed online coding test is reported.",
  "The one exercise to practice: a small FastAPI service with one agent loop: read a lead, call an enrichment API with backoff that honors Retry-After, upsert into a mock CRM by external ID (so a retry updates the record instead of making a second one), draft an email that goes out only after a person approves, log every step, and score it on 10 to 20 test leads [inferred from JD].",
  "Biggest gap: no Salesforce, HubSpot, Apollo or Lusha, no RevOps tooling, no telecom, and no pipeline or revenue numbers (as of 2026-12-23); all are bonus points, not requirements. Say: \"I have not run a CRM. I build what sits around one: pipelines from OAuth REST APIs, a tool-calling agent with human approval, an MCP server. I would learn Salesforce's objects and API limits in week one.\"",
  "Why Telnyx: the GTM agents \"run on Telnyx's own voice, messaging, and AI APIs\", so you would be an internal customer of what Telnyx shipped this month, such as an open-source Telnyx Agent CLI for Claude Code, Codex and Cursor (2026-12-11) and Agent Skills on the Telnyx MCP server (2026-12-16) (as of 2026-12-23)."
 ],
 "steps": {
  "lead": "Typical: 3 to 4 steps over about 4 weeks in several reports on other Telnyx roles (two sales loops took 2 weeks); Telnyx publishes no steps (search summaries, 2026-12-23) [candidate reports only].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Application",
    "Greenhouse form: salary expectations with currency, primary work location, work authorization, sponsorship, an OFAC sanctioned-country question",
    "Nobody",
    "Fit on paper"
   ],
   [
    "Recruiter call",
    "First in most reports; one 2024 candidate went straight to a technical interview",
    "A recruiter",
    "Background, logistics"
   ],
   [
    "Technical step",
    "An assessment (support, 2025), an at-home test, a take-home on a real Telnyx problem, or live coding with API design and monitoring",
    "Engineers",
    "Practical code, APIs, operations"
   ],
   [
    "System design",
    "The longest round of a May 2026 software engineer loop",
    "Engineers",
    "Design"
   ],
   [
    "Team and manager talk",
    "A team interview, then a brief talk with the team's manager (2025)",
    "Team, manager",
    "Past work, plans, work ethic"
   ]
  ],
  "notes": []
 },
 "ask": [
  "For the recruiter: is this role fully remote in the US, and is there travel to Chicago, Denver or San Francisco?",
  "Which GTM workflow is the most manual today, and what would you want shipped in my first 30 days?",
  "Which agent actions need a person's approval today, and how are outbound volume, spend and audit logs controlled?",
  "How do you measure an agent's impact on pipeline, and who owns attribution in Salesforce?",
  "What is the agent stack now: framework, model routing across Claude, GPT and open models, Telnyx Inference, and the evaluation harness?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "rounds-fde"
   ],
   "why": "the likely shape of the loop."
  },
  {
   "tier": "more",
   "ids": [
    "agents"
   ],
   "why": "agents trusted to act, not only suggest."
  },
  {
   "tier": "more",
   "ids": [
    "ind-voice"
   ],
   "why": "the posting's agents run on Telnyx's own voice and messaging APIs: the speech loop, SIP trunks, signed caller ID and the rules for business texts."
  },
  {
   "tier": "more",
   "ids": [
    "mcp-build"
   ],
   "why": "MCP servers are named among the posting's nice-to-haves."
  },
  {
   "tier": "more",
   "ids": [
    "api",
    "design-blocks"
   ],
   "why": "rate limits, retries, and sends that are safe to repeat."
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
   ],
   "why": "its CRM topic covers integration users, writes by external ID, Salesforce's API limits and Bulk API 2.0."
  },
  {
   "tier": "more",
   "ids": [
    "aieval",
    "ai-live"
   ],
   "why": "evaluation, A/B tests and model comparisons."
  },
  {
   "tier": "more",
   "ids": [
    "gtm-build"
   ],
   "why": "the workflows the agents run."
  },
  {
   "tier": "more",
   "ids": [
    "code-data",
    "takehome",
    "project"
   ],
   "why": "take-homes, live coding, and your past work."
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ],
   "why": "\"strong SQL\" is required."
  },
  {
   "tier": "more",
   "ids": [
    "crm-data",
    "routing"
   ],
   "why": "connecting the CRM and routing meetings are named duties."
  },
  {
   "tier": "more",
   "ids": [
    "hire-pay"
   ],
   "why": "pay is not posted, so ask for the band before you name a number."
  },
  {
   "tier": "more",
   "ids": [
    "docker",
    "k8s",
    "pipeline",
    "monitoring",
    "incident"
   ],
   "why": "you deploy and watch your own services with Docker, Kubernetes and CI/CD, and investigate your own incidents."
  },
  {
   "tier": "more",
   "ids": [
    "stats",
    "worktools"
   ],
   "why": "running A/B tests is a named duty, and Salesforce, HubSpot, Apollo and Lusha are named tools."
  },
  {
   "tier": "less",
   "ids": [
    "postmortem"
   ],
   "why": "the review after an incident; not named in the posting."
  },
  {
   "tier": "less",
   "ids": [
    "aicost",
    "signin",
    "messages"
   ],
   "why": "token budgets, API auth and async work."
  },
  {
   "tier": "less",
   "ids": [
    "salesops"
   ],
   "why": "the words of a sales pipeline."
  },
  {
   "tier": "less",
   "ids": [
    "oa-ai"
   ],
   "why": "no report says whether AI tools are allowed in the technical step; ask for the rule in writing."
  },
  {
   "tier": "less",
   "ids": [
    "hire-fit",
    "hire-auth",
    "why",
    "questions"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "no reports either way for this role, and no Telnyx report seen mentions a timed puzzle test, so give it an hour or two."
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ],
   "why": "usage pricing (Twilio's price per text) and the EU AI Act duty to tell callers they are talking to an AI."
  }
 ],
 "missing": [
  "A Slack bot: slash commands, buttons and events. The posting names Slack bots as a bonus; the site covers agents and MCP servers."
 ]
};

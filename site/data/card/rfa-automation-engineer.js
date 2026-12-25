// Written by tools/card-digest.js from career-data/interview-prep/rfa-automation-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["rfa-automation-engineer"] = {
 "first": [
  "agents",
  "scripts",
  "patch",
  "it-desk"
 ],
 "market": "market-rfa",
 "short": [
  "Right company first: RFA is Richard Fleischman & Associates, a managed IT and security services provider (MSP) for financial firms, founded in 1989 (as of 2026-08-04). Glassdoor's \"RFA Engineering\" is an unrelated Iowa company; ignore its reviews (as of 2026-12-23).",
  "No interview report exists for this RFA, or for its owner Titan, in any source that could be read (as of 2026-12-23). Every step and question below is inferred. Ask the recruiter for each round, any hands-on test, and the rules on AI tools. RFA's job board says AI tools may help with parts of hiring and that people make the final decisions (as of 2026-12-23).",
  "Context that will shape the questions: Titan, an AI holding company that raised $74 million in a round led by General Catalyst, bought RFA as its first acquisition in August 2025 (as of 2025-08-13). In August 2026 RFA relaunched as an AI-native MSP: AI agents gather diagnostics and act on repetitive ticket work, while engineers check the diagnosis and decide the action (as of 2026-08-04). This job builds that kind of automation across RMM tools (remote monitoring and management of client machines), PSA tools (tickets and billing), security and cloud tools (as of 2026-11-11).",
  "What likely decides it: safe automation at scale for regulated clients: scripts that are safe to run twice, staged rollout with rollback, and AI with a person in the loop [inferred from JD].",
  "The one exercise: talk through pushing an automated vulnerability fix to 500 machines across many client tenants: a pilot group and rings, how you spot a bad rollout, how you roll back, and who approves the change for a regulated client; then where an AI agent may propose the fix and what stops it from running alone [inferred from JD].",
  "Biggest gap: 3 to 5 years in an MSP, RMM tools (NinjaOne, ConnectWise Automate), Intune, Windows scripting, SOAR (security playbook automation) and RPA (workflow automation) tools are required and not on your CV (as of 2026-12-22). Answer: \"I have not worked in an MSP. I have built the same kind of flows in code,\" then the Volvo Cars GPT support classifier (cut processing time 90 percent), the tool-calling agent with human approval at Proptimal, MCP and RAG, and Azure with Terraform and GitHub Actions. Learn RMM, PSA, Intune and PowerShell basics first, and claim only what you have actually learned.",
  "For \"why us\": RFA says it serves 700+ financial firms (as of 2026-12-23), and its 2026 platform puts AI agents in front of ticket work with engineers checking them, the same pattern as your human-in-the-loop agent.",
  "Open practical points: pay is not posted, so ask for the range at the recruiter screen and give a number inside it (The pay question, Virginia's pay law and market pay); the duties include client on-site meetings, with place and frequency not stated; RFA's U.S. offices are in New York, Boston, Connecticut, San Francisco, Raleigh and Miami, none in Northern Virginia (as of 2026-12-23)."
 ],
 "steps": {
  "rows": [
   [
    "Application screen",
    "Lever; AI tools may assist; people make final decisions",
    "Not applicable",
    "Your CV against the posting's tool list"
   ],
   [
    "Recruiter screen",
    "Not reported",
    "A recruiter",
    "MSP background, scripting, pay, on-site meetings",
    "Not reported"
   ],
   [
    "Hiring manager",
    "Not reported",
    "Likely an automation lead; the CTO's group runs engineering",
    "Automation design, AI guardrails",
    "Not reported"
   ],
   [
    "Technical talk or exercise",
    "Not reported; could be a PowerShell script, an RMM policy, a SOAR playbook or an AI triage design",
    "Engineers",
    "Safe automation at scale",
    "Not reported"
   ],
   [
    "Senior leader or client-facing talk",
    "Not reported",
    "A senior leader",
    "Client communication, judgment",
    "Not reported"
   ]
  ]
 },
 "ask": [
  "How does the Automation team split work with the engineers who build Titan's agentic core? Would I build on that platform, on the RMM and PSA tools, or both?",
  "Which RMM and PSA tools are standard across clients today, and is a move to one stack under way?",
  "How does an automated fix get approved and rolled out for regulated clients: pilot groups, a change board, rollback?",
  "How will this role be measured in its first six months: tickets removed, time to resolve, patch compliance, the 40 percent fewer tickets claim?",
  "What do client on-site meetings mean for a remote U.S. hire, and how do hand-offs work with the service desk and SOC teams in Quezon City and India?"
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
    "mcp-build"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "scripts"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "it-desk"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "azure"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "release"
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
    "ai-tools"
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
    "worktools"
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
    "ind-sec"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "patch"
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
    "windows"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ipaas"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "market-rfa"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "incident",
    "monitoring",
    "git",
    "pipeline",
    "code-read",
    "open",
    "tcp",
    "dns",
    "boot",
    "sql",
    "excel"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "signin",
    "websec",
    "aieval",
    "design-access",
    "os",
    "discovery",
    "why",
    "hire-pay",
    "stories"
   ]
  }
 ]
};

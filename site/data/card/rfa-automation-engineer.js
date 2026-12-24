// Written by tools/card-digest.js from career-data/interview-prep/rfa-automation-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["rfa-automation-engineer"] = {
 "id": "rfa-automation-engineer",
 "employer": "RFA",
 "title": "Automation Engineer",
 "tracker": 149,
 "score": "3.4",
 "status": "Applied",
 "job": "devops",
 "line": "unknown. RFA's job board says AI tools may help review applications and resumes, with people making the final decisions; the rest is a guess from the posting, not from any RFA source: a recruiter, a hiring manager, a technical talk that may include a scripting or automation design exercise, then a senior leader. Ask the recruiter for every step.",
 "risk": "most of the required tool list (MSP years, RMM, Intune, Windows scripting, SOAR, RPA tools) is not on your CV, and nothing is known about how RFA tests it.",
 "first": [
  "agents",
  "scripts",
  "patch",
  "it-desk"
 ],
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
  "lead": "Typical number of rounds and time to offer: no reports either way (as of 2026-12-23). The Lever form had no custom questions (as of 2026-12-23). Every step after the first is [inferred from JD].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
    "MSP background, scripting, pay, on-site meetings"
   ],
   [
    "Hiring manager",
    "Not reported",
    "Likely an automation lead; the CTO's group runs engineering",
    "Automation design, AI guardrails"
   ],
   [
    "Technical talk or exercise",
    "Not reported; could be a PowerShell script, an RMM policy, a SOAR playbook or an AI triage design",
    "Engineers",
    "Safe automation at scale"
   ],
   [
    "Senior leader or client-facing talk",
    "Not reported",
    "A senior leader",
    "Client communication, judgment"
   ]
  ],
  "notes": []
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
   ],
   "why": "AI ticket triage with a person in the loop."
  },
  {
   "tier": "more",
   "ids": [
    "mcp-build"
   ],
   "why": "the posting names the Model Context Protocol among the AI skills it wants."
  },
  {
   "tier": "more",
   "ids": [
    "scripts"
   ],
   "why": "scripts that fail safely."
  },
  {
   "tier": "more",
   "ids": [
    "it-desk"
   ],
   "why": "Windows, tickets, and change steps with ITIL words and the change advisory board; its deeper reading covers Microsoft 365, Entra ID and Intune."
  },
  {
   "tier": "more",
   "ids": [
    "azure"
   ],
   "why": "Azure is required."
  },
  {
   "tier": "more",
   "ids": [
    "release"
   ],
   "why": "staged rollout for fixes pushed to client machines."
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "PSA, RMM and documentation tools joined through APIs and webhooks."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "daily AI use and review of AI-written code are required."
  },
  {
   "tier": "more",
   "ids": [
    "ai-biz"
   ],
   "why": "responsible AI and guardrails are required; this subject covers when an LLM is the wrong tool and which reviews a risky use needs."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "how to answer for RMM, SOAR and Rewst; its deeper reading covers Power Automate and Copilot Studio."
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
   ],
   "why": "its deeper reading covers no-code automation in Zapier, Make and n8n."
  },
  {
   "tier": "more",
   "ids": [
    "ind-sec"
   ],
   "why": "it does not name RFA, but covers which flaws to fix first (CISA's KEV list of exploited flaws) and fixing findings by their due date."
  },
  {
   "tier": "more",
   "ids": [
    "patch"
   ],
   "why": "patching and automated remediation on client machines are named; rings, pilot groups, compliance reports and rollback."
  },
  {
   "tier": "more",
   "ids": [
    "vuln"
   ],
   "why": "reviewing known vulnerabilities and automating the fixes is a named duty: which findings to fix first, and why two scanners disagree."
  },
  {
   "tier": "more",
   "ids": [
    "windows"
   ],
   "why": "PowerShell is required; remoting, error handling, scripts that are safe to run twice, and logging."
  },
  {
   "tier": "more",
   "ids": [
    "ipaas"
   ],
   "why": "Rewst, Azure Logic Apps and Microsoft Graph, named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "market-rfa"
   ],
   "why": "how an MSP for investment firms earns its fee, Regulation S-P, the rivals, and RMM, PSA and IT Glue in plain words."
  },
  {
   "tier": "more",
   "ids": [
    "incident",
    "monitoring",
    "git",
    "pipeline",
    "code-read",
    "net-short",
    "dns",
    "linux-short",
    "sql",
    "excel"
   ],
   "why": "incident response playbooks, RMM monitors, version control and CI/CD for scripts, review of AI-written code, networking and DNS, Linux servers, and data analysis in Excel or SQL are all named in the posting."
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
    "hire-fit",
    "hire-pay",
    "stories"
   ],
   "why": "."
  }
 ],
 "missing": [
  "How an MSP runs many client tenants in practice. The site only defines a tenant.",
  "Intune scripts and app deployment. The site covers enrollment, compliance policies and Remote Help.",
  "SOAR playbook design: Microsoft Sentinel playbooks, Tines and Cortex XSOAR; enrich, triage, contain, open a ticket."
 ],
 "market": "market-rfa"
};

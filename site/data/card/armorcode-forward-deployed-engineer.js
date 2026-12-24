// Written by tools/card-digest.js from career-data/interview-prep/armorcode-forward-deployed-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["armorcode-forward-deployed-engineer"] = {
 "id": "armorcode-forward-deployed-engineer",
 "employer": "ArmorCode",
 "title": "Forward Deployed Engineer (US)",
 "tracker": 140,
 "score": "3.4",
 "status": "Applied",
 "job": "fde",
 "line": "no FDE or solutions report; other roles [candidate reports only]: a recruiter or hiring manager call, 2 to 4 technical rounds (engineering loops in India open with a coding test), a task in the last technical round, a CEO round (CTO or director for engineers), then HR; about 26 days on average, 3 weeks to 3 months.",
 "risk": "the posting asks for 7 or more years in a customer-facing technical role and the CV shows 4+ years in all, so the first call may stop there; answer the years question the same way as on the form, then move straight to the agent and API builds and the CrowdStrike security data work.",
 "first": [
  "code-data",
  "api",
  "sql"
 ],
 "short": [
  "The evidence is thin. After two searches, nobody has reported an FDE or solutions loop at ArmorCode (as of 2026-12-23). Reports for other roles describe 3 to 5 rounds, mostly technical, plus HR; a task in the last technical round; and a round with the CEO, reported in 2024 and again in 2026. Engineering loops in India add a coding test first, a system design round and a database round with the CTO [candidate reports only], so ask the recruiter whether the FDE loop uses that test. Everything about the FDE rounds below is inferred from the posting.",
  "What decides it: a hands-on build. Expect to pull data from a REST API, clean the JSON, remove duplicates and push the result somewhere, plus a design talk about an AI agent and how you would check its answers [inferred from JD]. The posting asks for Python or JavaScript, REST APIs, JSON, webhooks, SQL and building with LLMs (as of 2026-11-30).",
  "The one test to practice: a short Python script against a paginated API with auth and rate limits, said out loud, then the same data sent on as tickets through a webhook [inferred from JD].",
  "Biggest gap: the posting asks for 7 or more years in a customer-facing technical role, and the CV shows 4+ years in all. The form asks it as a required Yes or No question: give the same answer you gave on the form (see `private/status-cleanup-2026-12-23/pay-answers-by-employer.md`, which is not in git). Honest answer: \"I have 4+ years in all, and I have worked with clients as a solution engineer since October 2024. What I can show is the work itself: LLM agents, API integrations and production code built for clients, plus security data work at CrowdStrike.\"",
  "Why us: on 2026-03-03 ArmorCode raised $16M, partly to scale customer success with more solution architects and AI security specialists. Its Anya Agents (2026-05-19) run inside the platform or outside it through APIs and MCP, and customers can build their own : that is the agent work this job does.",
  "Travel is up to 25% and pay is not posted. Some candidates report slow or missing replies from HR [candidate reports only], so polite follow-ups after each round are normal here."
 ],
 "steps": {
  "lead": "Typical: 4 to 5 rounds [inferred from JD and candidate reports]. Time: Glassdoor's overall average is 26 days, and single reports range from 3 weeks to 3 months; the 3-month process was for a Team Lead role, probably the October 2024 Gurgaon loop that came through a recruiter and ended with an onsite with a director and a senior QA manager, and no offer [candidate reports only]. A prep site says about 2 to 4 weeks [prep-site retelling]. The steps come from reports for a customer support engineer, a security engineer, an engineer and a director of customer success, 2024 to 2026, plus engineering loops in India [candidate reports only]. Likely loop: a recruiter or hiring manager screen; 2 or 3 technical rounds (an API integration or scripting exercise, AppSec and DevSecOps concepts, maybe an AI agent design); a take-home or live build in the last technical round; a customer-facing scenario such as a workshop or CISO readout; a leadership or CEO round; then HR [inferred from JD and candidate reports].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
  ],
  "notes": []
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
    "code-data"
   ],
   "why": "the likely build exercise on scanner findings."
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "REST APIs, JSON and webhooks are required."
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ],
   "why": "SQL is required with the APIs."
  },
  {
   "tier": "more",
   "ids": [
    "agents"
   ],
   "why": "triage assistants and remediation workflows are named duties."
  },
  {
   "tier": "more",
   "ids": [
    "aieval"
   ],
   "why": "judgment about AI limits and checking outputs is required."
  },
  {
   "tier": "more",
   "ids": [
    "ai-biz"
   ],
   "why": "building customer-specific AI use cases and protecting customer data when using AI tools are named; when an LLM is the wrong tool, and what a risky use needs reviewed."
  },
  {
   "tier": "more",
   "ids": [
    "websec"
   ],
   "why": "application security is required; the common web app flaws that AppSec scanners find."
  },
  {
   "tier": "more",
   "ids": [
    "pipeline"
   ],
   "why": "CI/CD pipelines and DevSecOps are named; its DevSecOps topic covers SAST, DAST and dependency scanning."
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
   ],
   "why": "keeping findings and Jira or ServiceNow tickets in step."
  },
  {
   "tier": "more",
   "ids": [
    "takehome"
   ],
   "why": "a task came in the last technical round in 2024, and the posting asks for tested, documented code."
  },
  {
   "tier": "more",
   "ids": [
    "advise"
   ],
   "why": "choosing between custom code, configuration and a product change, and turning field builds into product features, are named duties."
  },
  {
   "tier": "more",
   "ids": [
    "hire-manager"
   ],
   "why": "an informal hiring manager call came first in the March 2026 director of customer success loop; walk through one integration or agent build in depth and say why this team."
  },
  {
   "tier": "more",
   "ids": [
    "leader"
   ],
   "why": "a CEO round is reported in 2024 and 2026."
  },
  {
   "tier": "more",
   "ids": [
    "risk"
   ],
   "why": "executive readouts and presenting to CISOs."
  },
  {
   "tier": "more",
   "ids": [
    "vague"
   ],
   "why": "scoping in ambiguous settings with little oversight is required."
  },
  {
   "tier": "more",
   "ids": [
    "design-access"
   ],
   "why": "protecting customer data in every build is a named duty."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "the posting expects AI coding tools, with every line reviewed."
  },
  {
   "tier": "more",
   "ids": [
    "onboarding"
   ],
   "why": "time to first value, CSAT or NPS and net revenue retention are the success measures."
  },
  {
   "tier": "more",
   "ids": [
    "tam-account"
   ],
   "why": "supporting renewals, executive readouts and customer health are named; its account at risk, business review and presentation topics fit; no reports either way."
  },
  {
   "tier": "more",
   "ids": [
    "ind-sec"
   ],
   "why": "renewals, remediation SLAs, net revenue retention and presenting to a CISO are named; it gives ArmorCode's pitch in one sentence, the NRR and remediation SLA formulas, and how to rank flaws (KEV first, then exposed or critical systems, then CVSS), which it marks More important for ArmorCode; no reports either way."
  },
  {
   "tier": "more",
   "ids": [
    "ind-saas",
    "ind-sec"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ],
   "why": "the posting names the 5H values; tell stories that show them."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "Jira, ServiceNow and Jenkins are named and none is in your CV; it explains Jira issues, workflows and JQL, and how to answer about a tool you have not used."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-fde"
   ],
   "why": "how FDE loops run elsewhere, since ArmorCode has no FDE report."
  },
  {
   "tier": "less",
   "ids": [
    "oa-start"
   ],
   "why": "ArmorCode engineering loops in India start with a coding test; none is reported for customer-facing roles, and the posting names no test."
  },
  {
   "tier": "less",
   "ids": [
    "oa-code"
   ],
   "why": "the same engineering coding test; its platform is not named."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle",
    "code-data"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "db-locks"
   ],
   "why": "engineering loops report a database round with the CTO, and a prep site lists transactions under high concurrency; the posting names only SQL."
  },
  {
   "tier": "less",
   "ids": [
    "os"
   ],
   "why": "a January 2025 engineering round asked about deadlocks and circular wait, and a 2024 support loop asked operating system questions; its guide gives the four conditions for a deadlock."
  },
  {
   "tier": "less",
   "ids": [
    "design-defend"
   ],
   "why": "an engineering loop asked why microservices matter; it has the question on one application against microservices."
  },
  {
   "tier": "less",
   "ids": [
    "browser"
   ],
   "why": "inspecting an API call in Chrome's developer tools was asked in a 2024 support loop."
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
   ],
   "why": "pay is not posted and the form did not ask; ask for the range first."
  },
  {
   "tier": "less",
   "ids": [
    "hire-follow"
   ],
   "why": "candidates report slow or missing replies from HR, and one 2026 process ended with no formal response."
  }
 ],
 "missing": [
  "ASPM and CSPM: what an application security posture platform does with findings from many scanners (remove duplicates, link each finding to an asset and an owner, rank by business context), and what cloud posture tools check. The `pipeline` subject's DevSecOps topic covers SAST, DAST, dependency and container scanning from GitLab's side, and `ind-sec` gives ArmorCode's pitch in one sentence; no page mentions ASPM or CSPM.",
  "EPSS (the chance a flaw will be exploited) and where it fits beside KEV and CVSS when ranking findings. Narrowed 2026-12-23: `ind-sec` now covers CVSS, CISA's KEV catalog with its due dates, remediation SLAs by severity, and a practice question on ranking 2,000 findings; no page mentions EPSS."
 ]
};

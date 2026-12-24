// Written by tools/card-digest.js from career-data/interview-prep/vcluster-labs-people-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["vcluster-labs-people-engineer"] = {
 "id": "vcluster-labs-people-engineer",
 "employer": "vCluster Labs",
 "title": "People Engineer (AI Engineer for HR)",
 "tracker": 64,
 "score": "4.1",
 "status": "Applied",
 "job": "ai-eng",
 "line": "application review, a talent screen, a 45-minute deep dive with the hiring manager, a panel of 1:1s with standardized questions, \"The Challenge\" (a work sample, presentation or technical assessment), then an executive interview and the offer; \"decisions made in days, not months\".",
 "risk": "The Challenge's format for this role is not published, and the role's systems (Ashby, Rippling, Cloudflare Workers, TypeScript, people analytics) are new to you.",
 "first": [
  "takehome",
  "agents",
  "project"
 ],
 "short": [
  "**Where the intel comes from.** Everything about this role comes from vCluster's own pages. The only public candidate report is a 2022 senior software engineer interview under the old Loft Labs name, posted in January 2025 [candidate reports only]. Loft Labs became vCluster Labs in a post by CEO Lukas Gentele on 2025-08-15 (as of 2025-08-15).",
  "**Six published steps:** Application Review (\"prior work examples\"); Talent Screening with a Talent Partner; Department Screening, \"a 45-minute deep dive\" with the hiring manager; Panel Interview, 1:1s with standardized questions, one area of expertise each; The Challenge, \"a work sample, presentation or technical assessment\" depending on the role; Executive Interview & Offer (as of 2026-12-23).",
  "**The one exercise:** The Challenge. Prepare a 10-minute demo of something you shipped, best the Proptimal agent with human approval, plus a one-page design for the HR answer bot the posting describes: grounded in the handbook, handing off to a ticket, never showing someone else's pay or leave (as of 2026-12-17) [inferred from JD]. No AI rule is published, so ask whether AI tools are allowed in it.",
  "**What decides it:** shipped work. The posting cares \"more about what you have shipped than the title you held\" (as of 2026-12-17), and vCluster's engineering postings say its structured interviews look for \"High Agency\" people who find problems and solve them on their own (as of 2026-12-23).",
  "**Biggest gap and the answer:** Ashby, Rippling, Carta, TypeScript and Cloudflare Workers are not in your CV, and no HR or forecasting model is named in it (as of 2026-12-21). Say so, then map your OAuth REST integrations, webhooks and AWS Lambda work and your statistics degree to the job. Before the panel, build one small Cloudflare Worker that receives a webhook, and name it only once it exists.",
  "**Kubernetes basics anyway.** The company builds on Kubernetes, and its one public report asked how the kubelet and the API server work (older source, 2022, the only public report) [candidate reports only]. Know pods, nodes, the kubelet, the API server and what a virtual cluster is, in plain words.",
  "**Owner flags:** full-time and remote in the United States; $90K to $130K plus equity and a bonus; \"2+ years building automations and internal tools\"; no travel, hours or level stated; still listed (as of 2026-12-23).",
  "**Best \"why us\" fact:** vCluster's software runs \"over 100,000 GPUs and 1 million CPUs across 50+ AI clouds and Fortune 500 companies\", and the People team is building agents instead of adding headcount to every people workflow (as of 2026-12-17). The company had 43 open jobs on 2026-12-23, so hiring automation matters now."
 ],
 "steps": {
  "lead": "Typical: at least 5 conversations (the panel is a series of 1:1s) plus The Challenge; \"decisions made in days, not months\" (as of 2026-12-23). Older Loft Labs pages described a shorter process, a 20-minute first interview and then one deep interview with a senior staff member; the current page replaced it (undated). Time to offer: no report gives a number.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Application Review",
    "Resume, track record, \"prior work examples\"",
    "Recruiting",
    "Skills and experience"
   ],
   [
    "Talent Screening",
    "A first conversation; Ashby scorecards",
    "A Talent Partner",
    "Background, reasons for a move, culture and mission"
   ],
   [
    "Department Screening",
    "\"a 45-minute deep dive\"",
    "The hiring manager",
    "The role's criteria and team goals; decides whether you advance"
   ],
   [
    "Panel Interview",
    "A series of 1:1s with standardized questions",
    "Future teammates, one area each",
    "One area of expertise per interviewer"
   ],
   [
    "The Challenge",
    "\"a work sample, presentation or technical assessment\", by role; length not published",
    "Not stated",
    "\"your skills in action\""
   ],
   [
    "Executive Interview & Offer",
    "A conversation, then a debrief and an offer from the Talent Partner",
    "A member of the executive team",
    "Fit and judgment"
   ]
  ],
  "notes": []
 },
 "ask": [
  "\"Of the six areas in the posting, which should be working in the first 90 days: the HR answer bot, onboarding, candidate pages or dashboards?\"",
  "\"What do the candidate pages on Cloudflare Workers do today, and what breaks or takes manual work most often?\"",
  "\"Who decides what an agent or an MCP connection may read, such as pay, equity in Carta or performance notes, and will the new security team review these tools?\"",
  "\"With people in more than 20 countries, perhaps some through employer-of-record providers, how should the HR bot answer questions whose answer depends on the country?\"",
  "\"With 40+ open roles, which hiring numbers does leadership watch each week, and how much do you trust the Ashby data today?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "project"
   ],
   "why": "review checks prior work, and the hiring manager runs a 45-minute deep dive."
  },
  {
   "tier": "more",
   "ids": [
    "code-data",
    "ai-tools"
   ],
   "why": "production-quality Python, and building with AI by hand, are named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "takehome"
   ],
   "why": "The Challenge; its work task topic lists vCluster's Challenge."
  },
  {
   "tier": "more",
   "ids": [
    "agents",
    "rag",
    "aieval"
   ],
   "why": "the HR answer agent, grounded \"in our handbook and policies\", and knowing where LLM workflows break."
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "Ashby, Rippling and Slack integrations and webhook triggers."
  },
  {
   "tier": "more",
   "ids": [
    "design-access",
    "iam"
   ],
   "why": "access controls and privacy for pay, performance and personal data."
  },
  {
   "tier": "more",
   "ids": [
    "pipes",
    "quality"
   ],
   "why": "\"one clean, reliable data layer\"."
  },
  {
   "tier": "more",
   "ids": [
    "dash",
    "metrics",
    "stats-basics"
   ],
   "why": "weekly dashboards, and a useful forecast versus a misleading one."
  },
  {
   "tier": "more",
   "ids": [
    "stories",
    "leader"
   ],
   "why": "the structured panel and the executive interview."
  },
  {
   "tier": "more",
   "ids": [
    "k8s"
   ],
   "why": "the one report asked how the kubelet and the API server work."
  },
  {
   "tier": "more",
   "ids": [
    "ind-saas"
   ],
   "why": "it names vCluster Labs among developer software companies and among the employers where AI laws matter more; its rules topic covers GDPR and data processing agreements, the EU AI Act's rules for AI in hiring, and Colorado's 2027 law on automated employment decisions, which all bear on an HR agent (added to the site 2026-12-23)."
  },
  {
   "tier": "more",
   "ids": [
    "access-life"
   ],
   "why": "the employee lifecycle from offer to offboarding, with Rippling and Ashby feeding accounts."
  },
  {
   "tier": "more",
   "ids": [
    "ipaas"
   ],
   "why": "one hire moving from Ashby to the HR system and Carta, and the webhooks behind it."
  },
  {
   "tier": "more",
   "ids": [
    "hr-data"
   ],
   "why": "recruiting funnel and headcount numbers for the weekly dashboards."
  },
  {
   "tier": "more",
   "ids": [
    "privacy-laws"
   ],
   "why": "employee data across 20+ countries, works councils, and what an employer of record is."
  },
  {
   "tier": "more",
   "ids": [
    "mcp-build"
   ],
   "why": "the MCP connections to Ashby, Rippling, Carta and Notion that the posting names."
  },
  {
   "tier": "more",
   "ids": [
    "design-blocks"
   ],
   "why": "webhooks are named in the posting; a webhook that fires twice must not do its work twice. No reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "signin",
    "langs",
    "discovery"
   ],
   "why": "no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "why",
    "questions",
    "hire-leaving"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "no reports either way; The Challenge may be a technical assessment of unknown kind."
  }
 ],
 "missing": [
  "Building on Cloudflare Workers.",
  "A Slack bot with ticket hand-off (Jira Service Management or Zendesk).",
  "Attrition and time-to-fill forecasting with small data."
 ]
};

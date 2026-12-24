// Written by tools/card-digest.js from career-data/interview-prep/vcluster-labs-people-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["vcluster-labs-people-engineer"] = {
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
  ]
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
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-data",
    "ai-tools"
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
    "agents",
    "rag",
    "aieval"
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
    "design-access",
    "iam"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pipes",
    "quality"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dash",
    "metrics",
    "stats-basics"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "stories",
    "leader"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "k8s"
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
    "access-life"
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
    "hr-data"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "privacy-laws"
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
    "design-blocks"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "signin",
    "langs",
    "discovery"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "why",
    "questions",
    "hire-leaving"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ]
  }
 ]
};

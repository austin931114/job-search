// Written by tools/card-digest.js from career-data/interview-prep/openx-support-engineer-ii.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["openx-support-engineer-ii"] = {
 "first": [
  "ind-ad",
  "reconcile",
  "sql"
 ],
 "short": [
  "What decides this job [inferred from JD]: taking a partner's complaint (missing revenue, a deal that does not deliver, a page with no bids) to root cause on your own with SQL, browser developer tools and HTTP, then writing an email that needs little review (as of 2026-12-23).",
  "No OpenX support interview has been published; the 8 reports found in search summaries are engineering, so every step here is inferred (as of 2026-12-23; to). Ask the recruiter for the steps, any exercise, and the hours.",
  "The one exercise to practice: \"A publisher's report shows 15% fewer impressions than their ad server.\" Agree on the metric and time zone, compare by day, ad unit and demand partner in SQL, then check filtered traffic, timeouts and where each system counts; then answer \"the time zones match\" and \"you cannot get their logs\" [inferred from JD]. The `ind-ad` topic works this case.",
  "Second exercise: \"A deal is not delivering.\" Check the deal ID setup in the buyer's DSP, the deal floor against the bids, the allowed buyer seats (`wseat`), `private_auction`, and the blocks (`bcat`, `badv`) (as of 2026-12-23).",
  "Biggest gap and the answer: the posting asks for 3 to 5 years of technical support, support engineering or technical operations, and 2 or more years facing customers (as of 2026-12-23). Say: \"My titles were engineering, but I built support tooling and chased wrong numbers to their cause. Ad tech is new; I have studied the OpenRTB auction, Prebid and deals.\" On pay, ask for the range at the recruiter screen and give a number inside the posted base, $89,000 to $105,000, plus bonus and equity (as of 2026-12-23).",
  "The posting bans \"AI slop\" in code and customer answers (as of 2026-12-23): have one story of AI output you checked.",
  "Why OpenX: a new CEO, Robert Horler, since 2026-11-02, and a new Global Head of Customer Success Engineering asked to build discrepancy and reporting tools (as of 2026-12-23). This seat helps build them."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter screen",
    "Call; length not reported",
    "Recruiter",
    "Support years, ad tech, pay, hours"
   ],
   [
    "Hiring manager",
    "Video call",
    "A Support Engineering manager",
    "Queue work against SLAs, a hard case, tools you built"
   ],
   [
    "Technical round, maybe two",
    "Video call; live SQL or browser work not reported",
    "Support engineers or solutions architects [inferred]",
    "SQL, discrepancies, HTTP, developer tools, ad tech"
   ],
   [
    "Partner email or mock call",
    "Not reported",
    "Not reported",
    "Writing and calls with partners",
    "Not reported"
   ],
   [
    "Final",
    "Not reported",
    "A senior leader [inferred]",
    "Values, ownership, learning speed",
    "Not reported"
   ]
  ]
 },
 "ask": [
  "The new Global Head will be measured by net revenue and cloud cost. How is Support Engineering measured today, and will that change?",
  "That posting names gaps in discrepancy and reporting tools. What do you use today, and what would you build first?",
  "How does the queue split between publisher integrations (Prebid, OpenRTB, VAST and CTV) and buyer work such as OpenXSelect deals? Have OpenXBuild and OpenX IQ brought new tickets?",
  "What hours does the US remote engineer keep, and is there weekend or incident duty?",
  "Your docs list an MCP server with a \"Troubleshoot a Deal\" skill. How are AI-written answers checked before they reach a partner? Spares: what changes under the new CEO; how this seat differs from the 2025 buy-side one."
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "ind-ad"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-ctv"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "reconcile",
    "sql"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "browser",
    "http",
    "api-fault"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-read"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "proxy-debug"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "method",
    "rounds-support"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "reply",
    "roleplay"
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
    "scripts",
    "ai-tools",
    "dash",
    "warehouse",
    "worktools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "open",
    "dns",
    "tcp"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "gcp"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "langs"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "incident",
    "angry",
    "recruiter",
    "stories",
    "questions",
    "hire-pay"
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

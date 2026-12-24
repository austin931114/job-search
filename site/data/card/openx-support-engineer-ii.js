// Written by tools/card-digest.js from career-data/interview-prep/openx-support-engineer-ii.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["openx-support-engineer-ii"] = {
 "id": "openx-support-engineer-ii",
 "employer": "OpenX",
 "title": "Support Engineer II",
 "tracker": 48,
 "score": "3.6",
 "status": "Applied",
 "job": "support",
 "line": "inferred: recruiter, hiring manager, one or two technical rounds, perhaps a partner email or mock call, then a senior leader; about 4 to 5 remote conversations, time to offer unknown.",
 "risk": "the posting asks for 3 to 5 years of technical support, support engineering or technical operations, and working knowledge of programmatic ads; you have neither a support title nor ad tech work.",
 "first": [
  "adtech",
  "reconcile",
  "sql"
 ],
 "short": [
  "What decides this job [inferred from JD]: taking a partner's complaint (missing revenue, a deal that does not deliver, a page with no bids) to root cause on your own with SQL, browser developer tools and HTTP, then writing an email that needs little review (as of 2026-12-23).",
  "No OpenX support interview has been published; the 8 reports found in search summaries are engineering, so every step here is inferred (as of 2026-12-23; to). Ask the recruiter for the steps, any exercise, and the hours.",
  "The one exercise to practice: \"A publisher's report shows 15% fewer impressions than their ad server.\" Agree on the metric and time zone, compare by day, ad unit and demand partner in SQL, then check filtered traffic, timeouts and where each system counts; then answer \"the time zones match\" and \"you cannot get their logs\" [inferred from JD]. The `adtech` subject works this case.",
  "Second exercise: \"A deal is not delivering.\" Check the deal ID setup in the buyer's DSP, the deal floor against the bids, the allowed buyer seats (`wseat`), `private_auction`, and the blocks (`bcat`, `badv`) (as of 2026-12-23).",
  "Biggest gap and the answer: the posting asks for 3 to 5 years of technical support, support engineering or technical operations, and 2 or more years facing customers (as of 2026-12-23). Say: \"My titles were engineering, but I built support tooling and chased wrong numbers to their cause. Ad tech is new; I have studied the OpenRTB auction, Prebid and deals.\" On pay, ask for the range at the recruiter screen and give a number inside the posted base, $89,000 to $105,000, plus bonus and equity (as of 2026-12-23).",
  "The posting bans \"AI slop\" in code and customer answers (as of 2026-12-23): have one story of AI output you checked.",
  "Why OpenX: a new CEO, Robert Horler, since 2026-11-02, and a new Global Head of Customer Success Engineering asked to build discrepancy and reporting tools (as of 2026-12-23). This seat helps build them."
 ],
 "steps": {
  "lead": "Typical [inferred]: 4 to 5 remote conversations, time to offer unknown. The only loops on record are engineering: recruiter, manager, one technical round (February 2026); HR, hiring manager, a technical round with coding, 3 weeks (Krakow, February 2025) (as of 2026-12-23) [candidate reports only]. Not re-read: Glassdoor's average for all roles is 20 days from 87 interviews (as of 2026-12-10).",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
    "Writing and calls with partners"
   ],
   [
    "Final",
    "Not reported",
    "A senior leader [inferred]",
    "Values, ownership, learning speed"
   ]
  ],
  "notes": []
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
    "adtech"
   ],
   "why": "the auction, OpenRTB fields, Prebid, the discrepancy case. The site now tags its ads.txt, sellers.json and VAST part Less important (as of 2026-12-23); read it anyway, because this posting names VAST and CTV and OpenX's docs list ads.txt."
  },
  {
   "tier": "more",
   "ids": [
    "ind-ctv"
   ],
   "why": "the posting names VAST and CTV integrations: the response and its events, ad pods, server-side insertion, and testing on TV devices."
  },
  {
   "tier": "more",
   "ids": [
    "reconcile",
    "sql"
   ],
   "why": "discrepancies and custom reports."
  },
  {
   "tier": "more",
   "ids": [
    "browser",
    "http",
    "api-fault"
   ],
   "why": "reproducing issues, response codes, timeouts."
  },
  {
   "tier": "more",
   "ids": [
    "code-read"
   ],
   "why": "reading and changing scripts on your own is a required skill."
  },
  {
   "tier": "more",
   "ids": [
    "proxy-debug"
   ],
   "why": "Charles and editing JavaScript and the DOM are named in the posting; SSL proxying, DOM change breakpoints and the Console's frame context."
  },
  {
   "tier": "more",
   "ids": [
    "method",
    "rounds-support"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "writing",
    "reply",
    "roleplay"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "hire-fit"
   ],
   "why": "engineering titles for a seat that asks for 3 to 5 years of support work."
  },
  {
   "tier": "more",
   "ids": [
    "ind-ad"
   ],
   "why": "the guide's OpenX line, the 2026 Google remedies, the CEO change and OpenX's lawsuit (stay neutral), plus fee, ad quality and CTV numbers, for \"What do you know about our industry?\" (added to the site 2026-12-23)."
  },
  {
   "tier": "more",
   "ids": [
    "scripts",
    "ai-tools",
    "dash",
    "warehouse",
    "worktools"
   ],
   "why": "scripts for reporting needs, AI tools that speed up troubleshooting, dashboards that save time, BigQuery, and Salesforce, Jira and Charles are all named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "net-short"
   ],
   "why": "basic TCP/IP is named in the posting, and networking came up in 11 of 15 support accounts elsewhere."
  },
  {
   "tier": "more",
   "ids": [
    "gcp"
   ],
   "why": "the posting asks for BigQuery, Logs Explorer and Cloud Storage; this gives BigQuery and Cloud Storage next to the AWS services you know."
  },
  {
   "tier": "less",
   "ids": [
    "langs"
   ],
   "why": "its JavaScript part (the event loop and promises); the posting asks for one language, and Python counts."
  },
  {
   "tier": "less",
   "ids": [
    "linux-short"
   ],
   "why": "shell scripting is named, Linux itself is not."
  },
  {
   "tier": "less",
   "ids": [
    "incident",
    "angry",
    "recruiter",
    "why",
    "stories",
    "questions",
    "offer",
    "hire-pay"
   ],
   "why": "(the pay question)."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "no reports either way; the posting asks for scripts, not algorithms."
  }
 ],
 "missing": [
  "Why a deal does not deliver. A deal has an ID, a floor in CPM and a list of allowed buyer seats; bcat and badv block categories and advertiser domains (as of 2026-12-23). The site names only a deal's place in the bid request and floors.",
  "Ad quality and invalid traffic controls, which the posting requires: how an exchange filters invalid traffic and screens creatives.",
  "Looker Studio (two lines on the site) and GCP Logs Explorer (named once)."
 ]
};

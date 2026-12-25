// Written by tools/card-digest.js from career-data/interview-prep/dune-solutions-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["dune-solutions-engineer"] = {
 "first": [
  "sql",
  "ind-crypto",
  "warehouse",
  "api"
 ],
 "short": [
  "The evidence is thin. No report exists for any Dune go-to-market role. Two Dune reports with steps exist, both apparently for engineering and seen only as search summaries. A senior software engineer (Oct 2024) had four calls: an intro with the engineering lead, pair programming, system design, then the founders, with no recruiters at any point, over about three weeks. A French-language review (role and date not shown) went from an initial screening to the engineering manager, a couple of technical rounds, then the CEO or CTO ([candidate reports only]). So plan for a short screening call first and a leadership call last. Otherwise the steps below for this role are [inferred from JD].",
  "What likely decides it [inferred from JD]: a hands-on exercise that matches the job, such as a DuneSQL query, a dashboard, a demo or a coverage statement for an institutional use case, or a mock call such as onboarding a bank to a BigQuery datashare or debugging a missing-data complaint (as of 2026-12-21).",
  "The one thing to practice: DuneSQL style. DuneSQL is a fork of Trino tuned for blockchain analytics; addresses and hashes are stored as varbinary (raw bytes, not text), and UINT256 and INT256 are supported. Efficient queries filter on block_time or block_date, add a blockchain filter on cross-chain tables such as dex.trades, select only the needed columns, prefer curated tables over raw logs and traces, and LIMIT exploratory queries (docs read 2026-12-23). Practice from the docs and with the site's SQL topics. Do not count on a free Dune account: the free plan became a 14-day trial on 2026-09-10, after which running queries needs a paid plan; since Oct 2026 a trial needs a card, and since Nov 2026 it lasts 7 days with a hold for the plan amount (changelog read 2026-12-23); any account would be one you create yourself.",
  "Biggest gap: onchain data. Your CV has a crypto AI agent on real-time market data APIs, but no onchain tables such as transactions, logs or DEX trades (as of 2026-12-21). Honest answer: say so, then show what you have learned since applying: how a transaction, its logs and a token transfer relate, and what a DEX trade and a stablecoin transfer look like as rows. For why banks, asset managers and regulators want this data, and the stablecoin law that takes effect on January 18, 2027, study `ind-fin`.",
  "\"Why us\" fact: after Dune let about a quarter of its staff go in May 2026, CEO Fredrik Haga said it is refocusing on core data products and a high-touch service for institutions; he named its AI investments as one reason for the cuts and called AI a core part of Dune's data products, with Dune MCP letting teams and agents build dashboards without writing SQL (as of 2026-05-14). The posting asks the SE to build AI tools that the whole GTM team uses. Corrected on 2026-12-23 (review): this line said AI tools such as Dune MCP are at the center of the refocus; the article names core data products and service for institutions as the refocus, and ties AI to the cuts."
 ],
 "steps": {
  "rows": [
   [
    "Screening call",
    "In 1 of the 2 reports with steps: an initial screening, run by someone not named; the 2024 engineering candidate met no recruiters or HR at any point",
    "Not reported",
    "Not reported"
   ],
   [
    "Intro call [inferred from JD]",
    "A video call; length not reported",
    "The Solutions Engineering Lead, the stated manager",
    "Agency, communication, why Dune"
   ],
   [
    "Online test",
    "Not reported",
    "Not reported",
    "Not reported",
    "Not reported"
   ],
   [
    "Practical exercise [inferred from JD]",
    "A DuneSQL query, a dashboard, a demo, a coverage statement, or a mock customer call",
    "Likely the SE Lead or senior SEs",
    "SQL, Python, APIs, onchain data, clear explanation"
   ],
   [
    "Take-home",
    "Not reported",
    "Not reported",
    "Not reported",
    "Not reported"
   ],
   [
    "Talks with the team [inferred from JD]",
    "Not reported",
    "Account Executives, Customer Success, Engineering or Product",
    "Working across groups",
    "Not reported"
   ],
   [
    "Founder call",
    "Not reported for this role; both reports with steps end with leadership: the founders (2024) or the CEO or CTO (French-language review)",
    "A founder, the CEO or the CTO",
    "Why onchain finance; ambition"
   ]
  ]
 },
 "ask": [
  "After the May 2026 refocus on institutions and high-touch service, how does the SE team split its time between new deals and existing accounts?",
  "Market Data Feeds launched in October 2026. How does a feeds trial differ from a datashare trial, and what proves success?",
  "When a bank onboards to a Snowflake or BigQuery datashare, what breaks first: access, freshness or coverage?",
  "Which AI tools has the GTM team built on Dune MCP or the CLI, and what should a new SE build first?",
  "How are coverage statements produced and checked before they reach a regulator or a bank?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "sql",
    "sql-more"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-crypto"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "warehouse"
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
    "code-data"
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
    "quality"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "api-fault"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "discovery"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-fin"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "reply"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pilot"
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
    "angry"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "gcp"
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
    "dbt"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "leader"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "reconcile"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "recruiter"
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
    "code-puzzle"
   ]
  }
 ]
};

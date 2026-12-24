// Written by tools/card-digest.js from career-data/interview-prep/dune-solutions-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["dune-solutions-engineer"] = {
 "id": "dune-solutions-engineer",
 "employer": "Dune",
 "title": "Solutions Engineer",
 "tracker": 59,
 "score": "4.2",
 "status": "Applied",
 "job": "solutions",
 "line": "two engineering reports show a screening call or none, the engineering lead or manager, technical rounds (pair programming, system design), then a last call with the founders or the CEO or CTO, about three weeks in 2024 [candidate reports only]; for this job, expect the Solutions Engineering Lead and a practical exercise before that last call (inferred).",
 "risk": "no report exists for a Dune go-to-market role, and onchain data, a must-have in the posting, is the gap in your CV, so a hands-on DuneSQL or datashare exercise could expose it unless you practice from Dune's docs first.",
 "first": [
  "sql",
  "warehouse",
  "api"
 ],
 "short": [
  "The evidence is thin. No report exists for any Dune go-to-market role. Two Dune reports with steps exist, both apparently for engineering and seen only as search summaries. A senior software engineer (Oct 2024) had four calls: an intro with the engineering lead, pair programming, system design, then the founders, with no recruiters at any point, over about three weeks. A French-language review (role and date not shown) went from an initial screening to the engineering manager, a couple of technical rounds, then the CEO or CTO ([candidate reports only]). So plan for a short screening call first and a leadership call last. Otherwise the steps below for this role are [inferred from JD].",
  "What likely decides it [inferred from JD]: a hands-on exercise that matches the job, such as a DuneSQL query, a dashboard, a demo or a coverage statement for an institutional use case, or a mock call such as onboarding a bank to a BigQuery datashare or debugging a missing-data complaint (as of 2026-12-21).",
  "The one thing to practice: DuneSQL style. DuneSQL is a fork of Trino tuned for blockchain analytics; addresses and hashes are stored as varbinary (raw bytes, not text), and UINT256 and INT256 are supported. Efficient queries filter on block_time or block_date, add a blockchain filter on cross-chain tables such as dex.trades, select only the needed columns, prefer curated tables over raw logs and traces, and LIMIT exploratory queries (docs read 2026-12-23). Practice from the docs and with the site's SQL subjects. Do not count on a free Dune account: the free plan became a 14-day trial on 2026-09-10, after which running queries needs a paid plan; since Oct 2026 a trial needs a card, and since Nov 2026 it lasts 7 days with a hold for the plan amount (changelog read 2026-12-23); any account would be one you create yourself.",
  "Biggest gap: onchain data. Your CV has a crypto AI agent on real-time market data APIs, but no onchain tables such as transactions, logs or DEX trades (as of 2026-12-21). Honest answer: say so, then show what you have learned since applying: how a transaction, its logs and a token transfer relate, and what a DEX trade and a stablecoin transfer look like as rows. For why banks, asset managers and regulators want this data, and the stablecoin law that takes effect on January 18, 2027, study `ind-fin`.",
  "\"Why us\" fact: after Dune let about a quarter of its staff go in May 2026, CEO Fredrik Haga said it is refocusing on core data products and a high-touch service for institutions; he named its AI investments as one reason for the cuts and called AI a core part of Dune's data products, with Dune MCP letting teams and agents build dashboards without writing SQL (as of 2026-05-14). The posting asks the SE to build AI tools that the whole GTM team uses. Corrected on 2026-12-23 (review): this line said AI tools such as Dune MCP are at the center of the refocus; the article names core data products and service for institutions as the refocus, and ties AI to the cuts."
 ],
 "steps": {
  "lead": "Typical: not reported for this role. Of the two Dune reports with steps, the 2024 software engineer's took about three weeks and the French-language one gives no length ([candidate reports only]). A prep site claims 4 to 6 weeks, with a recruiter screen, the hiring manager, an assessment, a panel of 3 to 4 and a founder round, but it shows no sources and its page is gone, so treat that as unverified ( [prep-site retelling]). An early 2026 report, role not shown, says only: applied online, negative experience, no offer ( [candidate reports only]). Checked on 2026-12-23 (review): search summaries date it January 2026 in one case and March 2026 in another, so the month is not settled. Dune's Ashby board and careers page describe no process, and Dune publishes no hiring or interview prep page (as of 2026-12-23). The application had a required question on blockchain data (applied 2026-12-22).",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
    "Not reported"
   ],
   [
    "Talks with the team [inferred from JD]",
    "Not reported",
    "Account Executives, Customer Success, Engineering or Product",
    "Working across groups"
   ],
   [
    "Founder call",
    "Not reported for this role; both reports with steps end with leadership: the founders (2024) or the CEO or CTO (French-language review)",
    "A founder, the CEO or the CTO",
    "Why onchain finance; ambition"
   ]
  ],
  "notes": [
   "The 2024 engineering report also mentions a question on CRUD APIs ( [candidate reports only]).",
   "Likely steps for this role [inferred from JD]: (1) possibly a short screening call, as in the French-language report; (2) a call with the Solutions Engineering Lead; (3) a practical exercise that matches the job; (4) talks with Account Executives, Customer Success, Engineering or Product, the groups the role works with; (5) a final with a founder, the CEO or the CTO, as in both reports with steps.",
   "Two copies of an October 2025 Dune \"Blockchain Data Solutions Engineer\" posting describe no interview process. A search summary claimed one Dune listing mentions an \"AI interview\" in the application, but neither copy nor your posting does, so treat that as unverified."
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
    "sql"
   ],
   "why": "joins, groupings and window functions you can trust; DuneSQL is Trino SQL."
  },
  {
   "tier": "more",
   "ids": [
    "warehouse"
   ],
   "why": "why a query is slow or costly in Snowflake or BigQuery, where datashares land; the same thinking as Dune's partition filters."
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "the API is one of the three delivery channels."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "working Python is a must-have; for a hands-on exercise."
  },
  {
   "tier": "more",
   "ids": [
    "onboarding"
   ],
   "why": "getting customers from contract to production is half the job."
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ],
   "why": "missing-data complaints and freshness checks."
  },
  {
   "tier": "more",
   "ids": [
    "api-fault"
   ],
   "why": "delivery issues to investigate with Engineering."
  },
  {
   "tier": "more",
   "ids": [
    "demo"
   ],
   "why": "queries, dashboards and demos that prove a use case."
  },
  {
   "tier": "more",
   "ids": [
    "ind-fin"
   ],
   "why": "Dune's customers include banks, asset managers, trading firms and regulators; the posting names stablecoin payments, tokenized assets, trading and compliance as use cases and prefers experience with financial institutions. This has a Dune row and covers the GENIUS Act on payment stablecoins, which takes effect on January 18, 2027."
  },
  {
   "tier": "more",
   "ids": [
    "writing"
   ],
   "why": "clear writing is a must-have, coverage statements and long-form guides are duties, and its longer text now covers help articles, runbooks and READMEs."
  },
  {
   "tier": "more",
   "ids": [
    "pilot"
   ],
   "why": "trials and POCs with senior SEs and Account Executives."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "fluent AI tool use is a must-have, and the GTM team is AI first."
  },
  {
   "tier": "more",
   "ids": [
    "aidata"
   ],
   "why": "the posting asks you to build AI tools the GTM team uses, and Dune Agent writes DuneSQL that you will check."
  },
  {
   "tier": "more",
   "ids": [
    "advise"
   ],
   "why": "feedback to Product as clear, prioritized themes, which the posting names, and a customer request beyond what a trial covers."
  },
  {
   "tier": "more",
   "ids": [
    "gcp"
   ],
   "why": "BigQuery is a datashare target the posting names; this covers Google Cloud access (projects, IAM, service accounts)."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "the honest answer for Snowflake, Databricks and dbt, named in the posting and not in your CV."
  },
  {
   "tier": "more",
   "ids": [
    "dbt"
   ],
   "why": "a nice-to-have, and Dune has a dbt connector."
  },
  {
   "tier": "more",
   "ids": [
    "leader"
   ],
   "why": "the founder call; both Dune reports with steps end with a founder, the CEO or the CTO."
  },
  {
   "tier": "less",
   "ids": [
    "reconcile"
   ],
   "why": "when a customer's figure differs from Dune's."
  },
  {
   "tier": "less",
   "ids": [
    "discovery"
   ],
   "why": "the first call with an institution."
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ],
   "why": "it does not name Dune, but it explains credit and usage prices, which Dune brought to its self-serve plans in Feb 2026, and what a buyer's security and legal teams ask before signing; the posting names neither, and there are no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "hire-intro"
   ],
   "why": "for the screening call that opens one of the two reports with steps, and for the intro call."
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
   ],
   "why": "pay is not posted, so ask for the range first."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "no reports either way for this role; the posting names SQL, Python and APIs, and the two Dune reports with steps, both apparently for engineers, describe pair programming, system design and technical rounds."
  }
 ],
 "missing": [
  "Onchain data basics: how a blockchain transaction, its event logs and traces, token transfers, DEX trades and stablecoin transfers appear as table rows. Narrowed on 2026-12-23: `ind-fin` has a one-line entry for Dune (onchain data from 130-plus chains as SQL tables, sold by subscription, API, datashares and feeds) and a payment stablecoin term, but nothing shows what onchain records look like as rows, and Ethereum is not mentioned.",
  "DuneSQL as a dialect: Trino SQL with addresses and hashes as varbinary, UINT256 and INT256 types, and block_time or block_date filters on curated tables such as dex.trades. Trino appears on the site only as an engine name in two term entries, and varbinary nowhere.",
  "Data delivery by warehouse share: how a customer receives data as a Snowflake, BigQuery or Databricks share (Delta Sharing) or in S3, and what to check when a share is stale or missing rows. Google Cloud for an AWS person now covers BigQuery and Google Cloud access, and Warehouses: speed and cost has one table line on Snowflake's Secure Data Sharing, but no subject explains how a customer receives a share or what to check in one; the Dune entry in `ind-fin` only names them."
 ]
};

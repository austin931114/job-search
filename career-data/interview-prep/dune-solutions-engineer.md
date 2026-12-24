# Interview Intel: Dune, Solutions Engineer

**URL:** https://jobs.ashbyhq.com/dune/bdbaa819-db6e-46d7-9aab-cb2c824dacb5
**Legitimacy:** High Confidence
**Report:** [059](../reports/059-dune-2026-12-21.md)
**Tracker:** #59, score 4.2/5, status Applied (as of 2026-12-23); applied 2026-12-22, in the "Top 10 tonight" batch the owner approved in chat
**Researched:** 2026-12-23
**Sources:** 0 Glassdoor reviews read in full and 3 read as search summaries (2 from the first search, and 1 French-language review with steps from a second search on 2026-12-23); 0 Blind posts and 0 Reddit threads (one combined search on 2026-12-23 found none) and 0 LeetCode Discuss posts (not searched); 0 1point3acres or other Mandarin posts (searched 2026-12-23; none found, and 1point3acres refuses direct reads); 0 other candidate reports; 9 employer pages and docs, the posting included (no hiring or interview prep page found), plus 3 old posting copies; 2 news, 1 Databricks press release, plus 1 prep site not counted as a candidate report; 3 local research files (3 candidate reports in all: 1 dated 2026, 1 from 2024, and 1 undated that is probably from 2026, judging only by its review number)
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed (of the two Dune reports with steps, one starts with a screening call and one describes no recruiters)
**Evidence strength:** Weak: no candidate report exists for any Dune go-to-market role; the two reports with steps are both apparently for engineering (a software engineer, Oct 2024, and a French-language review, role and date not shown) and were seen only as search summaries, so this card rests mostly on the posting.
**Process in one line:** two engineering reports show a screening call or none, the engineering lead or manager, technical rounds (pair programming, system design), then a last call with the founders or the CEO or CTO, about three weeks in 2024 [candidate reports only]; for this job, expect the Solutions Engineering Lead and a practical exercise before that last call (inferred).
**Study first:** [SQL](../../site/subject.html?id=sql), [Warehouses: speed and cost](../../site/subject.html?id=warehouse), [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api)
**Biggest risk:** no report exists for a Dune go-to-market role, and onchain data, a must-have in the posting, is the gap in your CV, so a hands-on DuneSQL or datashare exercise could expose it unless you practice from Dune's docs first.

## The 15-minute version (More important)

- The evidence is thin. No report exists for any Dune go-to-market role. Two Dune reports with steps exist, both apparently for engineering and seen only as search summaries. A senior software engineer (Oct 2024) had four calls: an intro with the engineering lead, pair programming, system design, then the founders, with no recruiters at any point, over about three weeks [12]. A French-language review (role and date not shown) went from an initial screening to the engineering manager, a couple of technical rounds, then the CEO or CTO [16] ([candidate reports only]). So plan for a short screening call first and a leadership call last. Otherwise the steps below for this role are [inferred from JD].
- What likely decides it [inferred from JD]: a hands-on exercise that matches the job, such as a DuneSQL query, a dashboard, a demo or a coverage statement for an institutional use case, or a mock call such as onboarding a bank to a BigQuery datashare or debugging a missing-data complaint (as of 2026-12-21; [1] [2]).
- The one thing to practice: DuneSQL style. DuneSQL is a fork of Trino tuned for blockchain analytics; addresses and hashes are stored as varbinary (raw bytes, not text), and UINT256 and INT256 are supported [10]. Efficient queries filter on block_time or block_date, add a blockchain filter on cross-chain tables such as dex.trades, select only the needed columns, prefer curated tables over raw logs and traces, and LIMIT exploratory queries (docs read 2026-12-23; [11]). Practice from the docs and with the site's SQL subjects. Do not count on a free Dune account: the free plan became a 14-day trial on 2026-09-10, after which running queries needs a paid plan; since Oct 2026 a trial needs a card, and since Nov 2026 it lasts 7 days with a hold for the plan amount (changelog read 2026-12-23; [9]); any account would be one you create yourself.
- Biggest gap: onchain data. Your CV has a crypto AI agent on real-time market data APIs, but no onchain tables such as transactions, logs or DEX trades (as of 2026-12-21; [2]). Honest answer: say so, then show what you have learned since applying: how a transaction, its logs and a token transfer relate, and what a DEX trade and a stablecoin transfer look like as rows [2]. For why banks, asset managers and regulators want this data, and the stablecoin law that takes effect on January 18, 2027, study `ind-fin`.
- "Why us" fact: after Dune let about a quarter of its staff go in May 2026, CEO Fredrik Haga said it is refocusing on core data products and a high-touch service for institutions; he named its AI investments as one reason for the cuts and called AI a core part of Dune's data products, with Dune MCP letting teams and agents build dashboards without writing SQL (as of 2026-05-14; [6]). The posting asks the SE to build AI tools that the whole GTM team uses [1]. Corrected on 2026-12-23 (review): this line said AI tools such as Dune MCP are at the center of the refocus; the article names core data products and service for institutions as the refocus, and ties AI to the cuts [6].

## Interview steps, in order (More important)

Typical: not reported for this role. Of the two Dune reports with steps, the 2024 software engineer's took about three weeks [12] and the French-language one gives no length [16] ([candidate reports only]). A prep site claims 4 to 6 weeks, with a recruiter screen, the hiring manager, an assessment, a panel of 3 to 4 and a founder round, but it shows no sources and its page is gone, so treat that as unverified ([18] [prep-site retelling]). An early 2026 report, role not shown, says only: applied online, negative experience, no offer ([13] [candidate reports only]). Checked on 2026-12-23 (review): search summaries date it January 2026 in one case and March 2026 in another, so the month is not settled. Dune's Ashby board and careers page describe no process, and Dune publishes no hiring or interview prep page (as of 2026-12-23; [3] [4] [20]). The application had a required question on blockchain data (applied 2026-12-22; [2]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Screening call | In 1 of the 2 reports with steps: an initial screening, run by someone not named [16]; the 2024 engineering candidate met no recruiters or HR at any point [12] | Not reported | Not reported | [12] [16] candidate reports |
| 2 | Intro call [inferred from JD] | A video call; length not reported | The Solutions Engineering Lead, the stated manager | Agency, communication, why Dune | [1] |
| 3 | Online test | Not reported | Not reported | Not reported | none found |
| 4 | Practical exercise [inferred from JD] | A DuneSQL query, a dashboard, a demo, a coverage statement, or a mock customer call | Likely the SE Lead or senior SEs | SQL, Python, APIs, onchain data, clear explanation | [1] [2]; the engineering loops used pair programming and system design [12], or a couple of technical rounds [16] |
| 5 | Take-home | Not reported | Not reported | Not reported | none found |
| 6 | Talks with the team [inferred from JD] | Not reported | Account Executives, Customer Success, Engineering or Product | Working across groups | [1] |
| 7 | Founder call | Not reported for this role; both reports with steps end with leadership: the founders (2024) or the CEO or CTO (French-language review) | A founder, the CEO or the CTO | Why onchain finance; ambition | [12] [16] candidate reports |

- The 2024 engineering report also mentions a question on CRUD APIs ([12] [candidate reports only]).
- Likely steps for this role [inferred from JD]: (1) possibly a short screening call, as in the French-language report [16]; (2) a call with the Solutions Engineering Lead; (3) a practical exercise that matches the job; (4) talks with Account Executives, Customer Success, Engineering or Product, the groups the role works with; (5) a final with a founder, the CEO or the CTO, as in both reports with steps [12] [16].
- Two copies of an October 2025 Dune "Blockchain Data Solutions Engineer" posting describe no interview process. A search summary claimed one Dune listing mentions an "AI interview" in the application, but neither copy nor your posting does, so treat that as unverified ([19] [20]).

## What each round tests, and how to prepare (More important)

### Intro call with the Solutions Engineering Lead (More important)
- What the posting asks for (as of 2026-12-21; [1]): agency, owning a problem to the end without being asked; clear writing and calls with engineers and business people; working SQL, Python and APIs; blockchain data (transactions, logs, tokens, DEXs, stablecoins) or proof you learn it fast; fluent use of AI tools such as Claude, Cursor or Amp. Nice to have: cloud warehouses, dbt or pipelines, and work with financial institutions.
- Likely questions [inferred from JD]: a problem you drove to the end without being asked; how you use AI tools and check what they produce; how you would learn onchain data in your first weeks. A prep site adds that the hiring manager probes how you handle ambiguity, because Dune runs small teams with little process ([18] [prep-site retelling; unverified]).
- Follow-up depth: not reported (none found, as of 2026-12-23; [20]).
- A strong answer: the Aden solution engineer work (a backend API and data pipelines), Spark ETL from OAuth REST APIs, and the crypto market data agent, each told with what you built and how you checked it (as of 2026-12-21; [2]).

### Practical exercise (More important)
- The format is unknown. Plausible tasks [inferred from JD]: a DuneSQL query or dashboard on stablecoin volume or DEX trades; a coverage statement for a bank's use case; a mock call that onboards a bank to a BigQuery datashare, or debugs a missing-data complaint [1] [2]. The evaluation suggests writing one Dune query on stablecoin volume to show [2].
- Delivery facts to use: customers get data through the API, datashares and data feeds (as of 2026-12-21; [1]). A datashare puts Dune's curated tables into Snowflake, BigQuery or Databricks, or lets the customer's engine read them through Dune's Iceberg catalog. The posting also names S3, but Dune's docs say the S3 export carries only a customer's own tables, and that the offer it belongs to (dbt Connector + Datashare) is closed to new customers (read 2026-12-23; [23]); the Databricks datashare uses Delta Sharing, which Databricks has called OpenSharing since 2026-06-10 ([22]), and applies changes every five minutes by default (as of Oct 2026; [9]); the dbt connector runs customers' dbt projects on Dune's warehouse (as of 2025-11-19; [8]).
- More DuneSQL advice from the docs: put time filters in join conditions, use CTEs, avoid large sorts, use materialized views and incremental queries, and check EXPLAIN ANALYZE for full scans (read 2026-12-23; [11]). Query views and materialized views exist [10].
- Follow-up depth: not reported. The 2024 engineering summary names its pair programming and system design rounds, and the French-language review "a couple of technical rounds", but neither says how far they pushed ([12] [16] [candidate reports only]).
- A strong answer [inferred from JD]: say your plan, filter on time first, use a curated table, check the result against a second source, and end with what you would tell the customer.

### Talks with Account Executives, Customer Success, Engineering and Product (More important)
- No reports either way, but the posting names this work: running trials and POCs with senior SEs and Account Executives, closing the loop on data issues with Engineering, and bringing structured customer feedback to Product as clear, prioritized themes (as of 2026-12-21; [1]).
- Likely topics [inferred from JD]: how you split a deal with an Account Executive, how you close the loop on a data issue with Engineering, how you bring feedback to Product, and what you do when a customer asks for more than a trial covers.
- Follow-up depth: not reported.
- An earlier Dune solutions role (Solutions Architect, Sim IDX, removed 2025-07-21) listed technical discovery calls, quick prototypes, security and architecture reviews with customer engineers, and tracking engagements in HubSpot [14].
- A strong answer: one piece of feedback you took to a product team, with the evidence behind it and what changed; the subject Consulting, scope, and feedback to the product team covers the method.

### Founder call (More important)
- Both Dune reports with steps end with leadership: the founders in the 2024 engineering loop [12], and the CEO or CTO in the French-language review [16] ([candidate reports only, 2 of 2]). Changed on 2026-12-23 from Less important, because a second report now shows this round. Checked on 2026-12-23 (review): the CTO is co-founder Mats Olsen, so both reports end with a founder [21]. Prepare a short "why onchain finance" answer tied to the institutional customers: banks, asset managers, regulators and government agencies (as of 2026-12-21; [1]).
- Follow-up depth: not reported; neither report shows a question from this round.

### Screening call, online test and take-home (Less important)
- Screening call: the French-language review starts with an initial screening, run by someone not named [16], while the 2024 engineering candidate met no recruiters or HR at any point [12] ([candidate reports only, 1 of 2 each]). Changed on 2026-12-23: this card said the one Dune report with steps had no recruiter screen; with a second report, that is not settled. If a screener calls, keep it short: why Dune, your blockchain data experience (give the same answer you gave on the form; it is recorded in report 059's status line, not in the tracker), and which rounds come next.
- Online test and take-home: no reports either way; none is reported at Dune, and the posting names neither [1]. Ask what the exercise is.
- Follow-up depth: not reported.

## Values and the behavioral round (Less important)

- Four values on the careers page: Create Customer Magic; Change The Game; One Team, One Dream; Sense of Urgency (as of 2026-12-23; [4]).
- The posting adds being ambitious while staying humble and lighthearted, and asks for someone who drives problems to the end (as of 2026-12-21; [1]).
- No scoring method is published (as of 2026-12-23; [4] [20]). A 2023 Dune blog post defines each level by the competencies expected, with frameworks for Engineering, Product and People, and says they still had to be built into recruiting; it names no go-to-market framework, and whether recruiting uses it now is unknown (2023-02-07; [17]).
- Stories to have ready [inferred from JD]:
  - Create Customer Magic, rescuing a customer's data problem: "[Data Accuracy] Lost rows in the Proptimal extraction pipeline".
  - Sense of Urgency, automating your own repetitive work: "[Automation] Validation automation at Stampin' Up!".
  - One Team, One Dream, helping people outside your own team: "[Community] Guiding the Aden/Hive open-source project".
  - Learning a new domain fast (blockchain data): no story-bank entry is written for this yet; the crypto market data agent in your CV is the nearest true example.

## Company facts (Less important)

- More important: what it sells, and to whom. Dune's mission is to make onchain finance observable. It delivers structured datasets (stablecoins, real-world assets, tokens, lending, trading) from 130+ chains to 1,000+ organizations, including Visa, WisdomTree, FINRA, the IMF, Bloomberg, Standard Chartered, Coinbase, Forbes and the Financial Times (as of 2026-12-21; [1]). Products, as the site's menu names them: Data Hub, Datashare, Market Data Feeds, AI Agents, the dbt Connector, and APIs and Connectors (as of 2026-12-23; [5]), and the Sim API for real-time multichain wallet and DeFi data across 60+ chains (as of 2025-11-19; [8]).
- More important: size and ownership. Founded in 2018 in Oslo by Fredrik Haga (now CEO) and a co-founder, Mats Olsen (now CTO; one profile calls him president) ([5] [21]); 50+ employees; $80 million raised; a Series B in 2022 at a $1 billion valuation, when Dune had 16 employees (as of 2026-12-23; [5] [6]). The posting says about 50 people and a Series B in February 2022 led by Coatue and Union Square Ventures [1]; The Block put that round at $69.42 million [6].
- More important: the team. Solutions Engineering is the technical bridge between customers and Dune data: it wins the technical decision before signature, owns the technical relationship, gets customers to production, grows accounts and brings feedback to Product. Its customers are banks, asset managers, trading firms, regulators, government agencies, exchanges, DeFi protocols and data providers. The SE reports to the Solutions Engineering Lead, works with Account Executives, Customer Success, Engineering and Product, and sits in a GTM team that calls itself AI first (as of 2026-12-21; [1]).
- News: DuneCon25 (2025-11-19) brought the dbt connector, a datashare expansion, Analytics API updates and the Sim API, with over 1 million users [8]. On 2026-05-14 Dune let about a quarter of its staff go; the CEO said it stays well capitalized [6]. On 2026-10-22 Market Data Feeds launched: spot trades from 200+ onchain venues on 12 networks about one second after execution, plus perpetuals from Hyperliquid and Lighter, for hedge funds, asset managers, market makers and brokers; Haga put onchain trading at about a quarter of spot crypto volume [7].
- Changelog highlights (read 2026-12-23; [9]): credit-based pricing for self-serve plans and Dune MCP (Feb 2026); the Dune CLI and agent skills, and stablecoin research with Visa (Mar 2026); a prediction markets dataset (May 2026); real-world assets and Hyperliquid data (Jul 2026); a Markets hub and SOC 2 Type II (Nov 2026); Dune Agent, which writes and runs DuneSQL and charts the answer, and Dune Agent for Slack (Dec 2026).
- Named users of the delivery products: RWA.xyz (Databricks), BitGo and Artemis (datashare), Farcaster (Sim API) (as of 2025-11-19; [8]).
- Trials: new signups have had a 14-day trial since Jul 2026; teams on the free plan moved onto it on 2026-09-10, and when it ends the account is view-only, so running queries needs a paid plan; from Oct 2026 trials start with a chosen plan and a card, and skipping the card gives view-only access with no trial; since Nov 2026 a trial lasts 7 days, and adding a card places a hold for the plan amount (changelog read 2026-12-23; [9]). The evaluation's advice to practice in the free query editor is out of date [2]. Checked on 2026-12-23 (review): this was confirmed on the changelog page itself, not only in a summary.
- Hiring and pay: the Ashby board listed three jobs on 2026-12-23: Head of Product (published 2026-10-19), Demand Gen Associate and this Solutions Engineer role (both 2026-12-21) [3]. Pay is not posted; the posting says salary and equity are in the top 25% of companies in the space (as of 2026-12-21; [1]).

## Five questions to ask (More important)

1. After the May 2026 refocus on institutions and high-touch service, how does the SE team split its time between new deals and existing accounts? [the refocus [6]; the two halves of the job in the posting [1]]
2. Market Data Feeds launched in October 2026. How does a feeds trial differ from a datashare trial, and what proves success? [the launch [7]; trials in the changelog [9]]
3. When a bank onboards to a Snowflake or BigQuery datashare, what breaks first: access, freshness or coverage? [the delivery channels [1]; the Databricks refresh default [9]]
4. Which AI tools has the GTM team built on Dune MCP or the CLI, and what should a new SE build first? [the AI-first GTM team [1]; the MCP and CLI launches [9]]
5. How are coverage statements produced and checked before they reach a regulator or a bank? [coverage statements in the duties [1]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Solutions engineer](../../site/prepare.html?job=solutions)

In order of importance:
- More important: [SQL](../../site/subject.html?id=sql) `sql`: joins, groupings and window functions you can trust; DuneSQL is Trino SQL.
- More important: [Warehouses: speed and cost](../../site/subject.html?id=warehouse) `warehouse`: why a query is slow or costly in Snowflake or BigQuery, where datashares land; the same thinking as Dune's partition filters.
- More important: [Snowflake beyond SQL: Cortex, Streamlit and data shares](../../site/subject.html?id=snowflake-more) `snowflake-more`: how a customer receives Dune's tables by share in Snowflake, BigQuery or Databricks, or as files, and what to check when a share is stale or missing rows ([1]).
- More important: [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api) `api`: the API is one of the three delivery channels.
- More important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: working Python is a must-have; for a hands-on exercise.
- More important: [Onboarding and customer success](../../site/subject.html?id=onboarding) `onboarding`: getting customers from contract to production is half the job.
- More important: [Data quality](../../site/subject.html?id=quality) `quality`: missing-data complaints and freshness checks.
- More important: [An API call fails, or is slow](../../site/subject.html?id=api-fault) `api-fault`: delivery issues to investigate with Engineering.
- More important: [The mock demo](../../site/subject.html?id=demo) `demo`: queries, dashboards and demos that prove a use case.
- More important: [Fintech: payments, lending, identity and insurance](../../site/subject.html?id=ind-fin) `ind-fin`: Dune's customers include banks, asset managers, trading firms and regulators; the posting names stablecoin payments, tokenized assets, trading and compliance as use cases and prefers experience with financial institutions. This has a Dune row and covers the GENIUS Act on payment stablecoins, which takes effect on January 18, 2027.
- More important: [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing`: clear writing is a must-have, coverage statements and long-form guides are duties, and its longer text now covers help articles, runbooks and READMEs.
- More important: [Proof of concept, business case and questionnaires](../../site/subject.html?id=pilot) `pilot`: trials and POCs with senior SEs and Account Executives.
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: fluent AI tool use is a must-have, and the GTM team is AI first.
- More important: [Data for AI tools, and AI-written SQL](../../site/subject.html?id=aidata) `aidata`: the posting asks you to build AI tools the GTM team uses, and Dune Agent writes DuneSQL that you will check.
- More important: [Consulting, scope, and feedback to the product team](../../site/subject.html?id=advise) `advise`: feedback to Product as clear, prioritized themes, which the posting names, and a customer request beyond what a trial covers.
- More important: [Google Cloud for an AWS person](../../site/subject.html?id=gcp) `gcp`: BigQuery is a datashare target the posting names; this covers Google Cloud access (projects, IAM, service accounts).
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: the honest answer for Snowflake, Databricks and dbt, named in the posting and not in your CV.
- More important: [dbt](../../site/subject.html?id=dbt) `dbt`: a nice-to-have, and Dune has a dbt connector.
- More important: [The talk with a founder or a senior leader](../../site/subject.html?id=leader) `leader`: the founder call; both Dune reports with steps end with a founder, the CEO or the CTO.
- Less important: [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`: when a customer's figure differs from Dune's.
- Less important: [Discovery: what does the customer need?](../../site/subject.html?id=discovery) `discovery`: the first call with an institution.
- Less important: [B2B SaaS: seats, usage and outcome prices](../../site/subject.html?id=ind-saas) `ind-saas`: it does not name Dune, but it explains credit and usage prices, which Dune brought to its self-serve plans in Feb 2026, and what a buyer's security and legal teams ask before signing; the posting names neither, and there are no reports either way.
- Less important: [Tell me about yourself](../../site/subject.html?id=hire-intro) `hire-intro`: for the screening call that opens one of the two reports with steps, and for the intro call.
- Less important: [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay`: pay is not posted, so ask for the range first.
- Less important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: no reports either way for this role; the posting names SQL, Python and APIs, and the two Dune reports with steps, both apparently for engineers, describe pair programming, system design and technical rounds.

Missing from the site:
- Onchain data basics: how a blockchain transaction, its event logs and traces, token transfers, DEX trades and stablecoin transfers appear as table rows. Narrowed on 2026-12-23: `ind-fin` has a one-line entry for Dune (onchain data from 130-plus chains as SQL tables, sold by subscription, API, datashares and feeds) and a payment stablecoin term, but nothing shows what onchain records look like as rows, and Ethereum is not mentioned.
- DuneSQL as a dialect: Trino SQL with addresses and hashes as varbinary, UINT256 and INT256 types, and block_time or block_date filters on curated tables such as dex.trades. Trino appears on the site only as an engine name in two term entries, and varbinary nowhere.

## Gaps and how to answer them (Less important)

From the evaluation report (as of 2026-12-21; [2]):
- Blockchain data (required, partial): "My crypto work is an AI agent on real-time market data APIs, with an MCP server and RAG. I have not worked with onchain tables yet; here is what I have learned so far." The application asked a required question on blockchain data: give the same answer you gave on the form (it is recorded in report 059's status line, not in the tracker).
- Cloud data warehouses, dbt and pipelines (nice to have, partial): BigQuery, Azure Synapse and Spark ETL are in your CV; Snowflake, Databricks and dbt are not. Say so; the method is in Tools in the posting that you have not used.
- Financial institutions (nice to have, missing): Proptimal is real estate finance software, not a bank or a fund; say that plainly.
- Location and travel: the posting prefers NYC or London and has quarterly offsites (as of 2026-12-21; [1]). Ask whether the city preference matters for a remote US East hire.
- Pay is not posted: ask for the range early (see The pay question, Virginia's pay law and market pay).

## Sources (Can skip)

1. Dune, "Solutions Engineer" (Ashby job bdbaa819-db6e-46d7-9aab-cb2c824dacb5), https://jobs.ashbyhq.com/dune/bdbaa819-db6e-46d7-9aab-cb2c824dacb5, published 2026-12-21, read 2026-12-21; saved copy `career-data/jds/059-2026-12-21_dune_solutions-engineer.md`. employer page
2. Evaluation report 059, `career-data/reports/059-dune-2026-12-21.md`, 2026-12-21 (status line updated 2026-12-22). local file
3. Ashby public job board API, Dune, https://api.ashbyhq.com/posting-api/job-board/dune, read 2026-12-23. employer page
4. Dune, careers and values, https://dune.com/careers, read 2026-12-23. employer page
5. Dune, "About", https://dune.com/about, read 2026-12-23. employer page
6. The Block, "Crypto data firm Dune cuts 25% of staff citing AI efficiencies", https://www.theblock.co/post/401322/crypto-data-firm-dune-cuts-25-of-staff-citing-ai-efficiencies, published 2026-05-14, read 2026-12-23. news
7. The Block, "Dune launches onchain trading data feeds as tokenized markets expand", https://theblock.co/news/business/2026-10-22-dune-onchain-trading-data-feeds-421889, published 2026-10-22, read 2026-12-23. news
8. Dune blog, "DuneCon25: becoming the onchain data platform", https://dune.com/blog/dunecon25-becoming-the-onchain-data-platform, published 2025-11-19, read 2026-12-23. employer page
9. Dune docs, changelog, https://dune.com/docs/changelog, entries Nov 2025 to Dec 2026, read 2026-12-23; read in full again 2026-12-23 as https://dune.com/docs/changelog.md, since the page returned 404 to a direct fetch (the trial entries of Jul, Aug, Oct and Nov 2026). docs (employer page)
10. Dune docs, query engine overview (DuneSQL), https://dune.com/docs/query-engine/overview, no date shown, read 2026-12-23. docs (employer page)
11. Dune docs, writing efficient queries, https://dune.com/docs/query-engine/writing-efficient-queries, no date shown, read 2026-12-23. docs (employer page)
12. Glassdoor, Dune Analytics senior software engineer review (Oct 2024; applied online, no offer, a positive experience), https://www.glassdoor.com/Interview/Dune-Analytics-Interview-E6746061-RVW92252915.htm, seen as a search summary 2026-12-23. candidate report (search summary)
13. Glassdoor, Dune Analytics review (early 2026: January in one search summary, March in another), https://www.glassdoor.co.nz/Interview/Dune-Analytics-Interview-E6746061-RVW103124789.htm, seen 2026-12-23. Corrected on 2026-12-23: the first pass also listed the fr.glassdoor.ch address here, but the second pass found that one is a separate review, with steps, now [16]. candidate report (search summary)
14. Built In, Dune "Solutions Architect (SIM IDX)" posting, removed 2025-07-21, https://builtin.com/job/sales-solutions-engineer-crypto/6201210, read 2026-12-23. old posting copy
15. Research notes for this card, `research_notes/Employer interview cards Acquia to ELLKAY/group-6-coresite-dataiku-dune-ecrs-ellkay.md`, 2026-12-23. local file
16. Glassdoor, Dune Analytics French-language review RVW103966990 (steps: an initial screening, the engineering manager, a couple of technical rounds, the CEO or CTO; no questions shown), https://fr.glassdoor.ch/Entretien/Dune-Analytics-Entretien-E6746061-RVW103966990.htm (also at https://www.glassdoor.it/Colloquio/Dune-Analytics-Colloquio-E6746061-RVW103966990.htm), role and date not shown (probably 2026, judging only by its review number), seen 2026-12-23. candidate report (search summary)
17. Dune blog, "Levelling Frameworks at Dune", https://dune.com/blog/levelling-frameworks-at-dune, published 2023-02-07, read 2026-12-23. employer page (old)
18. resumegeni, "How to Apply to Dune", https://resumegeni.com/companies/dune/how-to-apply, date not shown, seen 2026-12-23 as a search summary (the page returns HTTP 410 Gone; no sources shown). prep site (not counted as a candidate report; unverified)
19. Copies of Dune's October 2025 "Blockchain Data Solutions Engineer" posting, https://web3.career/i/1YTO3MTM (shown as about 1 year old) and https://simplify.jobs/p/3a08faca-43c0-4ad0-8644-609204301b7b/Blockchain-Data-Solutions-Engineer (posted 2025-10-06, marked inactive), both read 2026-12-23; neither describes an interview process. old posting copies
20. Second-pass research notes, `research_notes/Employer interview cards Acquia to ELLKAY/pass-2-group-6-coresite-dataiku-dune-ecrs-ellkay.md`, 2026-12-23 (reported questions, follow-up depth, the Mandarin search and the employer prep page search). local file
21. RootData, Dune project page (team: Fredrik Haga, Co-Founder and CEO; Mats Olsen, Co-Founder and CTO), https://www.rootdata.com/projects/detail/Dune?k=MjIyMQ%3D%3D, latest update shown 2026-12-19, read 2026-12-23; Wellfound, Dune Analytics listing on a job page (founders: Mats Julian Olsen, CTO, and Fredrik Haga, CEO), https://wellfound.com/jobs/4874261-head-of-product, seen as a search summary 2026-12-23; CryptoSlate, https://cryptoslate.com/companies/dune/, calls him co-founder and president (search summary, 2026-12-23). other
22. Databricks, "Databricks Announces OpenSharing, a New Open Standard for Sharing of Data and AI Assets Across Platforms and Organizations", https://www.databricks.com/company/newsroom/press-releases/databricks-announces-opensharing, 2026-06-10, read 2026-12-23; Databricks' documentation, updated 2026-12-18, uses the new name, https://docs.databricks.com/aws/en/delta-sharing/. other
23. Dune Docs, Datashare Overview, https://dune.com/docs/datashare/datashare, and S3 Datashare, https://dune.com/docs/datashare/datashare-s3, undated, read 2026-12-23. employer page

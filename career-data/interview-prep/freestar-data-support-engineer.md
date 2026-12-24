# Interview Intel: Freestar, Data Support Engineer

**URL:** https://freestar.io/careers/?gh_jid=8989841002
**Legitimacy:** High Confidence
**Report:** [045](../reports/045-freestar-2026-12-18.md)
**Tracker:** #45, score 4.2/5, status Applied (as of 2026-12-23)
**Researched:** 2026-12-23
**Sources:** 4 Glassdoor reviews (read as search summaries), 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts, 0 other candidate reports, 5 employer pages, 12 news and other (4 candidate reports in all, 3 of them from 2025 or 2026)
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech
**Evidence strength:** Weak: Freestar publishes no interview steps; 4 Glassdoor reports read as search summaries, none for a data role; the posting is very specific about the skills, and the technical points come from Prebid, Google and Airflow documentation. Mandarin sources searched 2026-12-23, none found.
**Process in one line:** HR screen, written assignment and final interview, 3 steps over about 4 weeks [candidate reports only, one marketing report, March 2025]; for this job also the Culture Index Survey the form asks about, and most likely a SQL or technical round [inferred from JD].
**Study first:** [When two numbers disagree](../../site/subject.html?id=reconcile), [SQL](../../site/subject.html?id=sql), [Warehouses and Snowflake: speed, cost and sharing](../../site/subject.html?id=warehouse)
**Biggest risk:** Airflow, finance reconciliation and ad tech are new on paper (report 045), and no source says how SQL is tested, so prepare for a live SQL exercise.

## The 15-minute version (More important)

- What decides this loop [inferred from JD]: can you take a revenue number in a dashboard, trace it back to raw feeds and pipeline jobs, find why it is wrong, late or disputed, and write up what is confirmed and what is not. Advanced SQL, ideally in BigQuery, is the first requirement (as of 2026-12-16; [1]).
- Is there a SQL test? No source says. The posting's list (window functions, deduplication, join grain and fan-out, cost-aware querying of partitioned tables) is specific enough to prepare for a live SQL exercise, as report 045 also judged [inferred from JD].
- The one case to practice: "Yesterday's revenue in our dashboard is 4% below a partner's report." Align date range, time zone, currency and the revenue definition; compare at the lowest shared grain; check that day's pipeline run; look for duplicates and fan-out; then write it up. Google says gaps of up to 20% are common for third-party ad tags (as of 2026-12-23, date read; [10]).
- Biggest gaps: Airflow, finance reconciliation and ad tech (report 045). Honest answer: Airflow is new on paper but you read and debug Python pipeline code; ad tech is listed as "can be learned on the job" (as of 2026-12-16; [1]); reconciliation is the same root cause method with money attached.
- Know the news: Stagwell bought Freestar on 2026-10-23 and announced it on 2026-10-26, kept all employees and leaders, and plans to use Freestar's inventory and data to help train its agentic "Media Machine" ([5], [19]). Trustworthy data is now worth even more.
- The application asked whether you completed the Culture Index Survey (as of 2026-12-18; [18]). It is a self-report survey of work traits, not a test of ability (as of 2026-12-23, date read; [13]); answer it honestly, nothing to study.

## Interview steps, in order (More important)

Typical: 3 steps (screen, written assignment, final interview), about 4 weeks, from one marketing report (March 2025; [14]) [candidate reports only, 1 of 4]. No report covers a data role; the steps below come from marketing, account manager and screening reports, the form, and the posting.

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | HR screen | Call; described as relaxed (2025) and friendly (2026) | HR or recruiter | Background and fit | [14] [15] candidate reports |
| 2 | Culture Index Survey | Online self-report survey; when it comes is not reported | None | Work traits | [18] form question (as of 2026-12-18); [13] |
| 3 | Technical or SQL round | Not reported | Not reported | Not reported | No source; see the round notes |
| 4 | Written assignment | Reported for a marketing role, between the screen and the final (2025) | | Not reported for data roles | [14] candidate report |
| 5 | Final interview | Reported for a marketing role (2025) | Not reported | Not reported | [14] candidate report |

## What each round tests, and how to prepare (More important)

### HR screen (More important)
- What they probe: background and fit. Reported as relaxed (marketing, 2025; [14]) and friendly, with an automated rejection later (2026; [15]) [candidate reports only, 2 of 4].
- Likely questions [inferred from JD]: Why data support after engineering work? How do you work in a fully remote team across countries? What have you done in BigQuery?
- Follow-up depth: not reported.
- What a strong answer shows: "I like finding out why a number is wrong and explaining it" in one sentence, then one example with a count. If pay comes up, give the same number you gave on the form (see question 10 in the private copy of draft 045, `private/application-drafts/045-freestar-2026-12-18.md`, which is not in git).

### Technical or SQL round (More important)
- What they probe [inferred from JD]: BigQuery SQL; Python to read and debug Airflow DAGs and to pull APIs; Zendesk and Jira tickets on revenue discrepancies, mapping gaps and partner feed differences; monitoring Airflow DAGs and Dataflow jobs; month-end revenue share, payout and invoice reconciliation; Claude Code with output checked before any number is shared (as of 2026-12-16; [1]).
- Likely questions [inferred from JD]:
  - Remove duplicate partner rows and keep the latest row per key.
  - A join of impressions to partner line items doubled revenue. Why, and how do you prove it?
  - Running total and day-over-day change of revenue per publisher.
  - This daily query scans the whole table. How do you cut its cost?
  - One SSP's revenue for yesterday is missing. Is it our DAG or their feed?
- Follow-up depth: not reported. Prepare each answer three levels deep: how you detect it, how you fix it, and how you prove the total is right.
- What a strong answer shows:
  - Grain first: "one row per what?" before any join; count rows before and after the join to catch fan-out.
  - BigQuery cost: filter on the partition column. Functions, arithmetic, subqueries or an OR with another column on the partition column stop pruning; "require partition filter" blocks unfiltered queries; a dry run shows bytes before running ([11]).
  - Airflow: each DAG run covers a data interval; catchup is off by default; a backfill re-runs past dates; clearing a failed task re-runs it ([12]). Do backfills with Engineering, as the posting says (as of 2026-12-16; [1]).
  - Stories that fit: [Data Accuracy] Lost rows in the Proptimal extraction pipeline; [Performance] Warehouse performance at Yatta Ops; [Standards] Normalized CVE database at CrowdStrike (BigQuery).

### Ad tech basics, for any round (More important, basics only)
- The posting lists ad tech as nice to have and learnable on the job (as of 2026-12-16; [1]), but every ticket in this job is about ad revenue, so learn the flow:
  - Header bidding: the page asks several demand partners for bids before the ad server is called; bids that arrive before a timeout go to the ad server as key-values; matching line items let the ad server weigh them against other demand and pick the winner ([7]).
  - Prebid sends the price as key-values (hb_pb is the main one). If the price granularity does not match the line items, no line item matches the bid; a setup can need thousands of line items ([8], [9]).
  - Discrepancies: different counting and invalid traffic filtering, latency, a server failing to log, ad blockers, passbacks, frequency caps. First align the date range, time zone and line items, and compare day by day ([10]).
- Follow-up depth: not reported.

### Written assignment or final interview (Less important)
- Reported for a marketing role only (2025; [14]) [candidate reports only, 1 of 4]. For a data role, a written task would most likely be a root cause write-up [inferred from JD]: what happened, what is confirmed, what is not, the fix, and how to stop it recurring.
- Follow-up depth: not reported.

### Culture Index Survey (Less important)
- A self-report survey of work traits used in hiring; it does not measure cognitive ability (as of 2026-12-23, date read; [13]). Freestar's use of it shows only in the form question (as of 2026-12-18; [18]).
- Follow-up depth: not applicable; it is a survey, not an interview.

## Values and the behavioral round (Less important)

- Stated values: Publisher First, Above and Beyond, and We Not Me (as of 2026-12-23; [20]). The careers page adds weekly catch-ups and monthly all-hands in a fully remote company (as of 2026-12-23; [3]).
- Style: not reported for any role.
- Stories to have ready:
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: root cause proven with counts.
  - [Automation] Validation automation at Stampin' Up!: catching problems before stakeholders do.
  - [Agentic] Human-in-the-loop LLM agent at Proptimal: AI output checked before anyone relies on it.
  - [Reporting] KPI dashboards for Aden: a BI tool and numbers that trace back to a query.

## Company facts (Less important; first three bullets More important)

- (More important) What it sells: monetization for publishers (header bidding and programmatic ads); more than 1,000 publishers and nearly a billion ad requests a day (as of 2026-10-26; [5]). Fully remote, 170+ employees in over 10 countries (as of 2026-12-23; [3]); the Who We Are page says 195+ team members (as of 2026-12-23; [20]).
- (More important) The team: Data Support Engineering explains how revenue and performance data are produced, reported and reconciled, and finds why a number is wrong, late or disputed, for Finance, Engineering, Customer Success, Yield, Demand and Product. Tools named: Zendesk, Jira, Airflow, Dataflow, BigQuery, Python, Claude Code (as of 2026-12-16; [1]).
- (More important) Ownership: Stagwell acquired Freestar (legal name Publisher First, Inc.) on 2026-10-23 and announced it on 2026-10-26, to build up its owned media business ([5], [6]). The press said the price was not disclosed, but Stagwell's quarterly filing gives $50.0 million ($30.0 million in Stagwell shares and $20.0 million in cash), plus up to $60.0 million more if earnings targets are met and a share of earnings above those targets (10-Q filed 2026-10-29; [19]). All employees and the leadership team stay; CEO Kurt Donnell said publishers keep the same account, yield and support people ([5], [6]).
- Product: pubOS (2026-02-26) has a custom Prebid wrapper, an AI yield optimization engine and unified analytics at its core, plus a partner marketplace and managed services that include support engineers ([4]).
- Employee reviews: Glassdoor shows about 3.8 of 5 from about 76 reviews (search snapshots range from 3.6 to 3.9); a February 2025 review complained of repeated layoffs. No layoff news was found (as of 2026-12-23, read as a search summary; [17]).

## Five questions to ask (More important)

1. After the Stagwell deal, will Freestar's revenue data feed Stagwell's Media Machine, and does that change what DSE checks, or how fast? [5]
2. Which discrepancies take the team the most time today: partner feeds against our numbers, mapping gaps, or late pipeline runs? [1]
3. pubOS has unified analytics. Does DSE own the lineage behind those numbers, and where is it documented? [1], [4]
4. At month end, which reconciliations does DSE run with Finance, and what size of gap is accepted with a partner? [1], [10]
5. How does the team use Claude Code day to day, and what is the rule for checking a number before it goes to Finance? [1]

## Site topics to study for this job (More important)

Study sheet for the job family: [Support engineer at a software company](../../site/prepare.html?job=support). For the SQL side, also: [Data analyst](../../site/prepare.html?job=data-analyst)

In order of importance:
- More important: [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`: the heart of the job.
- More important: [SQL](../../site/subject.html?id=sql) `sql` and [SQL follow-ups: broken queries, speed and self joins](../../site/subject.html?id=sql-more) `sql-more`: window functions, deduplication, join grain and fan-out.
- More important: [Warehouses and Snowflake: speed, cost and sharing](../../site/subject.html?id=warehouse) `warehouse`: BigQuery partitions and bytes scanned.
- More important: [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes) `pipes`: Airflow runs, late rows and backfills.
- More important: [Data quality and event tracking](../../site/subject.html?id=quality) `quality`: validating data before stakeholders find problems.
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method`: root cause investigation.
- More important: [Read and repair code you did not write](../../site/subject.html?id=code-read) `code-read` and [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: reading DAG code and Python scripts.
- More important: [Write to a customer: first reply, updates, handover](../../site/subject.html?id=reply) `reply` and [Explain it in plain words, and train a customer](../../site/subject.html?id=explain) `explain`: root cause write-ups for non-technical readers.
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: Claude Code with checked output is required.
- More important: [Data modeling](../../site/subject.html?id=model) `model`, [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api) `api` and [Tableau, Looker and other BI tools](../../site/subject.html?id=looker) `looker`: data modeling, third-party API pulls and a BI tool are named.
- More important: [Ad tech: the auction, the fees and the 2026 rules](../../site/subject.html?id=ind-ad) `ind-ad`: the posting names ad tech, and every ticket is about ad revenue; for "why Freestar": who keeps how much of an ad dollar, the Google case and the Stagwell deal.
- More important: [Employer market: Freestar](../../site/subject.html?id=market-freestar) `market-freestar`: how the revenue share and the month-end money flow work, from partner estimates to the publisher payout; month-end reconciliation is a named duty.
- More important: [Google Cloud for an AWS person](../../site/subject.html?id=gcp) `gcp`: BigQuery and Dataflow are named.
- More important: [dbt](../../site/subject.html?id=dbt) `dbt`: dbt-style data modeling is named as a nice-to-have.
- Less important: [Support interviews, round by round](../../site/subject.html?id=rounds-support) `rounds-support`, [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`, [Why this job, why them, and why you?](../../site/subject.html?id=why) `why` and [Your questions at the end, and the follow-up](../../site/subject.html?id=questions) `questions`; no reports either way.
- Less important: [Work style surveys, simulations and games](../../site/subject.html?id=oa-self) `oa-self`: the Culture Index Survey that the application asked about.
- Less important: [Technical basics for TPM interviews](../../site/subject.html?id=pm-techbasics) `pm-techbasics`: only its data governance part fits: an owner, a catalog entry and checks before a new source goes live, and one line on lineage.
- Can skip: none. No source shows a round that leaves a topic out.

Missing from the site:
- Data lineage as a duty: a current map of how each number moves from a partner's raw feed to the final revenue. The site gives lineage a few lines.
- A worked month-end reconciliation with partners, step by step from each partner's estimate to its final invoice and the publisher payout. The site teaches the method on other data.

## Gaps and how to answer them (Less important)

- Advanced SQL depth: practice five patterns aloud: ROW_NUMBER to deduplicate, row counts before and after a join, SUM OVER for running totals, LAG for day-over-day change, and a partition filter in BigQuery (report 045).
- Airflow and Dataflow: "Airflow is new on paper. I have built Spark pipelines and run services with logs and metrics, and I read Python pipeline code. I would check the run state, the task log and row counts by load date."
- Finance reconciliation: "Same date range, time zone, currency and definition first, then compare at the lowest shared grain and put a figure on each cause."
- Ad tech: "Not yet. I have read how header bidding, key-values and line items work, and why ad servers disagree by a few percent."

## Sources (Can skip)

1. Freestar (Greenhouse), "Data Support Engineer", https://freestar.io/careers/?gh_jid=8989841002, first published 2026-12-16, updated 2026-12-23, read 2026-12-23 (saved copy in career-data/jds/). employer page
2. Freestar, Greenhouse job list, https://boards-api.greenhouse.io/v1/boards/freestar/jobs?content=true, read 2026-12-23. employer page
3. Freestar, "Careers", https://freestar.com/careers/, read 2026-12-23. employer page
4. Freestar, blog post introducing pubOS, https://freestar.com/introducing-pubos-a-toolkit-for-the-future-of-publishing-in-the-ai-age/, 2026-02-26, read 2026-12-23. employer page
5. AdExchanger, Stagwell acquires publisher monetization network Freestar, https://www.adexchanger.com/agencies/stagwell-acquires-publisher-monetization-network-freestar/, 2026-10-26, read 2026-12-23. news
6. Axios, article on Stagwell buying Freestar, https://www.axios.com/2026/10/26/stagwell-publisher-ad-tech-freestar, 2026-10-26, read as a search summary 2026-12-23. news
7. Prebid, "Introduction to Header Bidding", https://docs.prebid.org/overview/intro-to-header-bidding.html, read 2026-12-23. other
8. Prebid, "Prebid.js and Ad Server Key Values", https://docs.prebid.org/features/adServerKvps.html, read as a search summary 2026-12-23. other
9. Prebid, "Line Item Considerations", https://docs.prebid.org/adops/line-item-creation.html, read as a search summary 2026-12-23. other
10. Google Ad Manager Help, "Investigate report discrepancies", https://support.google.com/admanager/answer/6160380?hl=en, read 2026-12-23. other
11. Google Cloud, BigQuery documentation on querying partitioned tables, https://docs.cloud.google.com/bigquery/docs/querying-partitioned-tables, read 2026-12-23. other
12. Apache Airflow documentation (version 3.4.1), DAG runs, https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html, read 2026-12-23. other
13. Fingerprint For Success, blog post on the Culture Index, https://fingerprintforsuccess.com/blog/culture-index, read as a search summary 2026-12-23. other
14. Glassdoor, Freestar interview review (marketing, New York), https://www.glassdoor.com/Interview/Freestar-Interview-E1918852-RVW101431340.htm, 2025-03, read as a search summary 2026-12-23. candidate report
15. Glassdoor (French site), Freestar interview reviews (an HR screen in April 2026; a yield analyst in 2021), https://www.glassdoor.fr/Entretien/Freestar-Entretien-E1918852-RVW43353267.htm, read as a search summary 2026-12-23. candidate report
16. Glassdoor, Freestar interview review (account manager, no steps shown), https://www.glassdoor.co.in/Interview/Freestar-Interview-E1918852-RVW45167296.htm, 2025-03, read as a search summary 2026-12-23. candidate report
17. Glassdoor, Freestar employee reviews, https://www.glassdoor.com/Reviews/Employee-Review-Freestar-E1918852-RVW94956616.htm, read as a search summary 2026-12-23. other
18. This repository, evaluation report 045 (application form questions read from Greenhouse's form API on 2026-12-18), ../reports/045-freestar-2026-12-18.md. other
19. Stagwell Inc., Form 10-Q for the quarter ended September 30, 2026, note 1, "Recent Development", https://www.sec.gov/Archives/edgar/data/0000876883/000087688326000033/stgw-20260930.htm, filed 2026-10-29, read 2026-12-23. other
20. Freestar, "Who We Are", https://freestar.com/who-we-are/, read 2026-12-23. employer page

Searches with no result: no Glassdoor report for a data role at Freestar; a 1point3acres search covering Freestar found no thread about it (2026-12-23). Separate Zhihu and Xiaohongshu searches were not run in the first pass because the shared web search budget ran out. A second pass on 2026-12-23 ran them (Zhihu: Freestar 面试; Xiaohongshu: Freestar 面经 面试) and two 1point3acres searches of its own (Freestar 面经; Freestar interview questions), and 1point3acres has no Freestar company page: no interview post found. Zhihu returned only pages on the STAR answer method (details in [research_notes/Employer cards ElevenLabs to Oddball/g10-gap-fill-b.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20cards%20ElevenLabs%20to%20Oddball/g10-gap-fill-b.md)).

# Interview Intel: Vantage Data Centers, Data Infrastructure and Systems Specialist, NA

**URL:** https://vantagedc.wd1.myworkdayjobs.com/Vantage/job/Denver-Colorado/Data-Infrastructure-and-Systems-Specialist--NA_R25648
**Legitimacy:** High Confidence
**Report:** [003](../reports/003-vantage-data-centers-2026-12-15.md)
**Tracker:** #3, score 4.2/5, status Applied (as of 2026-12-23); applied on a date the tracker does not state, likely 2026-12-15, confirmed 2026-12-17 ([16])
**Researched:** 2026-12-23
**Sources:** 12 Glassdoor reviews (interview reports across roles, read as search summaries; none for a data role), 0 Blind posts (not searched), 0 Reddit threads (searched; none returned), 0 LeetCode Discuss posts (searched), 0 1point3acres or other Mandarin posts (searched with "面经"), 0 other candidate reports (Indeed's regional pages, each from fewer than 10 interviews, were read but not counted), 8 employer pages, 6 news and other (about 12 candidate reports in all, 3 of them from 2025 or 2026); plus 2 repository files. Blind was not searched.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Medium: about 12 Glassdoor reports agree that Vantage builds its behavioral rounds on its four values, and one analyst report gives the full sequence; none is for a data role, and the case study's content is unknown.
**Process in one line:** an HR screen, the hiring manager, a technical interview with a case study, then three competency-based behavioral interviews on the values, over several months (1 analyst report); other roles report 3 to 4 conversations, and some candidates heard nothing after interviews.
**Study first:** [SQL](../../site/subject.html?id=sql), [Facility data: BMS, SCADA, meters and design phases](../../site/subject.html?id=dc-data), [When two numbers disagree](../../site/subject.html?id=reconcile)
**Biggest risk:** the 3+ years on PostgreSQL, MySQL, MariaDB or SQL Server is partial on your CV, and the recruiter screen can end on that question.

## The 15-minute version (More important)

- What decides it: keeping power meter data correct from the building systems to each customer's monthly bill. That means SQL on large volumes of interval meter data, tracing a wrong number back through site meters, BMS and Ignition, the acquisition layers and PostgreSQL or SQL Server/Historian, approved fills for missing readings, safe schema changes through Liquibase and CI/CD, and mock bill checks for new buildings (as of 2026-12-15; [1]).
- The steps: the closest report, an analyst, had an HR screen, a manager interview, a technical interview with a case study, then three competency-based behavioral interviews (CBBI) over several months (September 2024; [10]) [candidate reports only]. The case content is not reported.
- The one exercise: "Find the missing 15-minute readings for each meter in a billing month, then total each customer's energy." Build the expected list of intervals (generate_series in PostgreSQL), anti-join it to the readings, handle duplicates and the daylight saving days in March and November, and mark every filled value for the audit [inferred from JD].
- Biggest gap and answer: the database years are partial, Go and Java are missing, and Liquibase and Azure DevOps are partial (as of 2026-12-15; [2]). Give the dated history plainly, then go to depth: the SQL Server ETL and 20% warehouse gain at Yatta Ops, the validation checks, the lost-rows fix ([2]). Then: "I have not written Go or Java; C# is my nearest typed language. For schema changes I have used Alembic, which works like Liquibase: an ordered list of changes and a table that records which ones ran."
- Values, by their names: Trust, Accountability, Respect and Agility (as of 2026-12-23; [3]). The posting adds "We operate with No Ego and No Arrogance" (as of 2026-12-15; [1]). Reported questions ask for a time you showed one value to solve a problem ([10]) [candidate reports only].
- Site, pay and status: still open and taking applications on 2026-12-23, posted 2026-12-15; based in Denver (CO11), Ashburn VA (VA11), New Albany OH or Santa Clara CA, 3 days a week on site; $110,000 to $115,000 base plus bonus on Colorado data, which may vary by location (as of 2026-12-23; [1] [17]). Ask whether the job can be based at Ashburn (VA11) and what the Virginia range is.
- Why Vantage: 40 campuses in 26 markets (as of 2026-12-23; [5]), and a $2 billion, 192 MW Stafford County campus (VA4) whose first building is due in late 2027 (as of 2025-11-06; [6]). Every new building needs its meters mapped and mock bills checked before billing starts, which is this job [inferred].

## Interview steps, in order (More important)

Typical: 3 to 4 conversations for most roles; several months for the analyst; one Critical Facility Engineer's process took 1 day. Several candidates heard nothing after interviews; in March 2025 Vantage told one it would improve its communication (as of 2026-12-23; [9] [10]) [candidate reports only]. No algorithm round is reported for any Vantage role ([2] [9]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | HR or recruiter screen | Phone; length not reported | HR or a recruiter | Background, site, pay, database years | [9] [10] [candidate reports only] |
| 2 | Hiring manager | Not reported | Likely a Business Operations or Utility Billing manager [inferred] | How you find a wrong bill; the monthly cycle | [10]; [inferred from JD] |
| 3 | Technical interview with a case study | Not reported | Not reported | SQL on meter data, tracing faults, a schema change [inferred from JD] | [10] [candidate reports only] |
| 4 | Three CBBI interviews | Behavioral; in one July 2024 loop, 4 people, 45 minutes per conversation | Several interviewers | The four values | [10] [candidate reports only] |

## What each round tests, and how to prepare (More important)

### HR or recruiter screen (More important)
- Reported: a recruiter call about the company and the role, then routine questions (Critical Facility Engineer, year not visible; [10]); questions on data center experience and knowledge (a corporate role, as of 2025-03; [10]); follow-ups: not reported [candidate reports only].
- Likely [inferred from JD]: years on PostgreSQL or SQL Server; Go or Java; 3 days on site and which site.
- Your angle: ask about Ashburn (VA11) and the Virginia pay here (questions 1 and 2 below). Offer a live SQL exercise if the years question stalls the call, as report 003 suggests (as of 2026-12-15; [2]).

### Hiring manager (More important)
- No reports for this team. Likely [inferred from JD]: "A customer's bill jumped 40% this month. Find out why." Follow-ups: a tag mapping change in BMS or Ignition; a replaced meter; an acquisition outage and a later backfill; a real rise in load; how you prove which one it is. "How do you keep the monthly billing cycle on time?"
- Your angle: [Data Accuracy] Lost rows in the Proptimal extraction pipeline (counts compared with the source before trusting a report); [Automation] Validation automation at Stampin' Up! (checks on every load; validation time cut 50%).

### Technical interview and case study (More important)
- Reported: a case study whose content is not described (analyst, September 2024; [10]); a Denver technical round in 2025 asked how you would handle a specific situation and was not difficult (as of 2025; [10]) [candidate reports only].
- The case is likely a data or process problem from the job, such as matching meter data to a utility bill or onboarding a new building's meters [inferred from JD].
- Chains to prepare [inferred from JD]:
  - Missing readings and monthly totals (above). Follow-ups: interval energy versus a cumulative register; meter multipliers; time zones; peak demand as the highest 15-minute value; tying the total to the utility's invoice.
  - "Verify a mock bill for a new building." Report 003's four steps: every meter tag maps to the right customer and table; intervals are complete for the period; charges are recomputed independently; a line-by-line comparison logs each difference (as of 2026-12-15; [2]).
  - "Add a column to a large billing table with Liquibase." Follow-ups: what a changeset is; how the DATABASECHANGELOG table knows what ran; what the lock table prevents; contexts that keep a change out of production (as of 2026-08-12; [15]); rollback; editing a changeset that already ran (its checksum no longer matches the one Liquibase stored, so the next update stops with a validation error; [18]).
  - "This query on a year of interval data is slow." Follow-ups: read the plan; an index on meter and time; monthly partitions; summary tables.
  - "A scheduled job loads yesterday's readings." Follow-ups: safe to run twice; late rows; logging and alerts; what cron does differently from your shell.

### Behavioral interviews, CBBI (More important)
- Reported: "Tell me about a time you showed trust, agility, respect or accountability to solve a problem"; your most successful goal; how you would respond to problems with others; how you helped a former employer enter a new market; a 2021 list of teamwork, accountability, negotiation and achievements; follow-ups: not reported (years mostly not visible; [9] [10]) [candidate reports only].
- Three rounds may each ask about every value, so have two stories per value [inferred].

## Values and the behavioral round (More important)

Vantage's careers page names four values; meanings are paraphrased (as of 2026-12-23; [3]):
- Trust (assume positive intent, communicate honestly, act with integrity): not in the story bank yet: a time you told someone plainly that a number was wrong.
- Accountability (take ownership, follow through, own mistakes, look for solutions, ask for feedback): [Data Accuracy] Lost rows in the Proptimal extraction pipeline (40 rows read became all 301).
- Respect (share ideas freely, treat others as you want to be treated, welcome different views): [Community] Guiding the Aden/Hive open-source project (feedback to outside contributors).
- Agility (adapt quickly, embrace new ideas, keep learning, be resourceful): [Agentic] Human-in-the-loop LLM agent at Proptimal (a new kind of tool; a deterministic engine computes every number).
- No Ego and No Arrogance, from the posting (as of 2026-12-15; [1]): not in the story bank yet: a time you asked for help or gave someone else the credit.


## Company facts (Less important; the first three bullets More important)

- (More important) What it does: builds and runs large data center campuses that power, cool, protect and connect the technology of hyperscalers, cloud providers and large companies in North America, EMEA and Asia Pacific (as of 2026-12-15; [1]); 40 campuses in 26 markets (as of 2026-12-23; [5]). Sureel Choksi is President and CEO (as of 2026-12-23; [4]).
- (More important) The team: the job supports Utility Billing in Business Operations, part of Vantage Operations. Business Operations keeps operating standards and customer leases and produces monthly customer electricity bills and regular reports; the job works with the DBA and Global Software Development teams, and with Construction and Automation Systems on new buildings (as of 2026-12-15; [1]).
- (More important) Northern Virginia: the Ashburn VA1 campus has 6 data centers and 206 MW of critical IT load (as of 2026-12-23; [8]). VA11, at 45200 Vantage Data Plaza in Sterling, was built in 2019 with 32 MW, an on-site substation and two Dominion Energy feeds (older source, 2024, still true as site facts; [13]). Stafford County (VA4): $2 billion, 192 MW, 82 acres, three data centers of about 929,000 square feet, the first building due in late 2027, closed-loop chilled water with liquid-to-liquid cooling through CDUs, and a LEED Silver target; Virginia then totals 782 MW across four campuses and about $8 billion (as of 2025-11-06; [6]).
- Money and growth: a $2 billion five-year revolving credit facility for early-stage North American development, and more than $40 billion raised in 2026 (as of 2026-09-16; [11]). Frontier, a $25 billion, 1.4 GW campus in Shackelford County, Texas, was announced on 2025-08-19 ([12]). Recent news: community funding in Ohio and Texas in December 2026, and a new CISO named on 2026-11-04 (as of 2026-12-23; [7]).
- Two tools in the posting: Ignition is server software that connects plant equipment to SQL databases for SCADA, alarms and reports, built on OPC UA, MQTT, SQL and Python (as of 2026-12-23; [14]). Liquibase lists schema changes as ordered changesets in a changelog, records what ran in the DATABASECHANGELOG table, and blocks two deployments at once with a lock table (as of 2026-08-12; [15]).

## Five questions to ask (More important)

1. "Could the job be based at the Ashburn campus (VA11)?" ([1] [2])
2. "Does the pay range differ for Virginia, since the posted $110,000 to $115,000 uses Colorado data?" ([1])
3. "Where does meter data break most often today: at the site, in BMS or Ignition, in the acquisition layer, or in the database?" ([1])
4. "Walk me through a monthly billing cycle: when readings close, when statements go out, and how mock bills are checked for a new building." ([1])
5. "How is Liquibase used here: who writes the changesets, how do they reach production through Azure DevOps, and how is a rollback done?" ([1])

Spare: "How much of the automation is in Go or Java today, and what would you want done in the first 90 days?" ([1])

## Site topics to study for this job (More important)

Study sheet for the job family: [Data engineer](../../site/prepare.html?job=data-eng), plus the data center subjects below.

- More important: [SQL](../../site/subject.html?id=sql) `sql` and [SQL follow-ups: broken queries, speed and self joins](../../site/subject.html?id=sql-more) `sql-more`: interval data, totals and gaps.
- More important: [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile` and [Data quality](../../site/subject.html?id=quality) `quality`: a bill against the readings; complete, unique, in-range data.
- More important: [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes) `pipes`: loads that can run twice, late rows.
- More important: [Moves, upgrades and table changes](../../site/subject.html?id=db-change) `db-change` and [Slow queries, plans and indexes](../../site/subject.html?id=db-slow) `db-slow`: changes with a way back; a year of interval data.
- More important: [Data fixes and database releases: SQL Server, Liquibase, Power BI](../../site/subject.html?id=db-release) `db-release`: Liquibase changesets, the tracking and lock tables, contexts, rollback and checksums, and a database release through a pipeline.
- More important: [Log files and small scripts](../../site/subject.html?id=scripts) `scripts` and [How to search for a fault, out loud](../../site/subject.html?id=method) `method`: Python and Bash jobs that fail safely; root cause across layers.
- More important: [Excel](../../site/subject.html?id=excel) `excel`: intermediate to advanced Excel is required.
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools` and [Languages in the posting that you do not use yet](../../site/subject.html?id=langs) `langs`: Liquibase and Azure DevOps; Go basics.
- More important: [Power and cooling](../../site/subject.html?id=dc-power) `dc-power` and [Data center and colocation basics](../../site/subject.html?id=dc-basics) `dc-basics`: where meters sit between the utility and the rack; how customers pay for power.
- More important: [Facility data: BMS, SCADA, meters and design phases](../../site/subject.html?id=dc-data) `dc-data`: interval meter data and its gaps, meter tags, Ignition and historians, and the checks before a bill goes out.
- More important: [Cloud, data centers and chips](../../site/subject.html?id=ind-dc) `ind-dc`: the guide's Vantage line (meter readings turned into monthly power bills) and Dominion's GS-5 minimum demand charges from 2027, which bill reserved power even when it goes unused, for "What do you know about our industry?" (added to the site 2026-12-23).
- More important: [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories` (three CBBI rounds), [Walk me through your project](../../site/subject.html?id=project) `project`, [The recruiter call](../../site/subject.html?id=recruiter) `recruiter`, [Why this job, and why them?](../../site/subject.html?id=why) `why`.
- More important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`, [Monitoring, targets and alerts](../../site/subject.html?id=monitoring) `monitoring`, [Pipelines: build, test, release](../../site/subject.html?id=pipeline) `pipeline`, [Git](../../site/subject.html?id=git) `git`, [Azure operations](../../site/subject.html?id=azure) `azure`, [Lead an incident](../../site/subject.html?id=incident) `incident`, [After the incident](../../site/subject.html?id=postmortem) `postmortem` and [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing`: Python, watching the data pipelines, CI/CD and GitHub, Azure Data Lake, critical incidents and their root causes, and CoreDB documentation are all named in the posting.
- Less important: [Capacity planning](../../site/subject.html?id=dc-capacity) `dc-capacity` (flat-rate versus metered power pricing); [Data center construction and commissioning](../../site/subject.html?id=dc-build) `dc-build` (billing readiness); [Data center interviews](../../site/subject.html?id=rounds-dc) `rounds-dc`; [Analytics and BI interviews, round by round](../../site/subject.html?id=rounds-data) `rounds-data`; [The server under the database](../../site/subject.html?id=db-server) `db-server`; [Locks and transactions](../../site/subject.html?id=db-locks) `db-locks`; [Connections: refused, timed out, too many](../../site/subject.html?id=db-connect) `db-connect`; [Data modeling](../../site/subject.html?id=model) `model`; [Logs and scheduled jobs](../../site/subject.html?id=linux-logs) `linux-logs`; [Explain it in plain words](../../site/subject.html?id=explain) `explain`; [When the questions go deeper than you know](../../site/subject.html?id=limit) `limit`; [Your questions to them](../../site/subject.html?id=questions) `questions`; [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay`.
- Less important: [Technical basics for TPM interviews](../../site/subject.html?id=pm-techbasics) `pm-techbasics`: only its data governance part fits: an owner, a catalog entry and checks before a new source goes live, and one line on lineage.
- Can skip: none; no source shows a round that leaves out a posting topic.

Missing from the site:
- The colocation provider's side of billing: the monthly cycle, the customer's statement, and mock bills when a new customer is commissioned. The site teaches how meter readings become a bill, the mock bill check before release, flat-rate against metered pricing, and what Dominion bills a large site.
- Tracing data lineage from a source meter tag to the bill, to find a gap or a wrong mapping. Named in the posting; the site gives lineage a few lines.

## Gaps and how to answer them (Less important)

- 3+ years on the named databases (critical, partial; as of 2026-12-15; [2]): the 15-minute answer; do not stretch the dates.
- Go or Java (missing; as of 2026-12-15; [2]): say no plainly, name C#, and walk through Python and Bash automation in depth; never list Go or Java on the CV. Read the Go basics on the languages page.
- Liquibase and Azure DevOps (partial; as of 2026-12-15; [2]): map Alembic migration files to Liquibase changelogs, and GitHub Actions to Azure DevOps pipelines.
- BMS, Ignition, Historian and billing (missing; as of 2026-12-15; [2]): "I have not worked with building systems. I would first trace one meter tag from the device to the bill, because every billing fault sits somewhere on that path."
- On site: 3 days a week, with occasional lifting of up to 25 pounds, standing, stairs and kneeling (as of 2026-12-15; [1]).

## Sources (Can skip)

1. Vantage Data Centers on Workday, "Data Infrastructure and Systems Specialist, NA" (R25648), https://vantagedc.wd1.myworkdayjobs.com/Vantage/job/Denver-Colorado/Data-Infrastructure-and-Systems-Specialist--NA_R25648, posted and read 2026-12-15 ([saved copy](../jds/003-2026-12-15_vantage-data-centers_data-infrastructure-and-systems-specialist-na_09b7e88ad13e0f11.md)). employer page
2. Evaluation report 003, [../reports/003-vantage-data-centers-2026-12-15.md](../reports/003-vantage-data-centers-2026-12-15.md), 2026-12-15 (location check, CV gaps, mock bill steps). repository file
3. Vantage Data Centers, Careers, https://vantage-dc.com/company/careers, accessed 2026-12-23. employer page
4. Vantage Data Centers, Leadership, https://vantage-dc.com/company/leadership/, accessed 2026-12-23. employer page
5. Vantage Data Centers, Data center locations, https://vantage-dc.com/data-center-locations, accessed 2026-12-23. employer page
6. Vantage Data Centers, Vantage invests $2B in the Fredericksburg, Virginia region, https://vantage-dc.com/news/vantage-data-centers-invests-2b-in-fredericksburg-virginia-region-to-deliver-fourth-campus-in-the-commonwealth/, 2025-11-06. employer page
7. Vantage Data Centers, News, https://vantage-dc.com/news/, accessed 2026-12-23. employer page
8. Vantage Data Centers, Ashburn VA1, https://vantage-dc.com/data-centers/ashburn-i, accessed 2026-12-23 as a search summary. employer page
9. Glassdoor, Vantage interview reviews (CBBI; Atlanta three interviews; reported questions; Frankfurt facilities role), https://www.glassdoor.com/Interview/Vantage-Data-Centers-Interview-E676007-RVW77957351.htm, search summary, 2026-12-23. candidate reports
10. Glassdoor, more Vantage reviews (analyst sequence, September 2024; July 2024 CBBI loop, 4 people, 45 minutes per conversation; Denver 2025; March 2025; 2026 project manager; value questions), https://www.glassdoor.com/Interview/Vantage-Data-Centers-Interview-E676007-RVW102963771.htm, with RVW100361042 and RVW90677957, search summaries, 2026-12-23. candidate reports
11. w.media, Vantage closes a US$2 billion finance facility, https://w.media/vantage-data-centers-closes-us-2-billion-finance-facility-for-early-stage-buildouts/, 2026-09-16. news
12. Business Wire, Vantage unveils plans for Frontier in Texas, https://www.businesswire.com/news/home/20250819333311/en/Vantage-Data-Centers-Unveils-Plans-for-%E2%80%9CFrontier%E2%80%9D-a-25B-Mega-campus-in-Texas-to-Meet-Unprecedented-AI-Demand, 2025-08-19, title and search summary. news
13. Data Center Frontier, tour of Vantage VA11 in Sterling, https://www.datacenterfrontier.com/site-selection/article/55040689/dcf-tours-vantage-data-centers-va11-sterling-virginia, 2024-05-21, older source. news
14. Inductive Automation, Ignition, https://inductiveautomation.com/ignition/, accessed 2026-12-23. other
15. Liquibase docs, Introduction to Liquibase, https://docs.liquibase.com/concepts/introduction-to-liquibase.html, updated 2026-08-12. other
16. Tracker row #3, [../data/applications.md](../data/applications.md), accessed 2026-12-23. repository file
17. Vantage Data Centers, Workday job record for R25648 (JSON), read 2026-12-23: posted 2026-12-15, taking applications, primary location Denver (CO11) with VA11, OH11 and CA11, pay and on-site text as in [1], https://vantagedc.wd1.myworkdayjobs.com/wday/cxs/vantagedc/Vantage/job/Data-Infrastructure-and-Systems-Specialist--NA_R25648. employer page
18. Liquibase docs, What is a Changeset checksum? (Community 5.0.5 user guide), https://docs.liquibase.com/community/user-guide-5-0-5/what-is-a-changeset-checksum, updated 2026-08-12, read 2026-12-23. other

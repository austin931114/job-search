# Vantage Data Centers, Data Infrastructure and Systems Specialist, NA (tracker #3): research notes for the interview card

Researched 2026-12-23 for `career-data/interview-prep/vantage-data-centers-data-infrastructure-systems-specialist.md`.

Inputs read: evaluation report `career-data/reports/003-vantage-data-centers-2026-12-15.md`, the saved posting `career-data/jds/003-2026-12-15_vantage-data-centers_data-infrastructure-and-systems-specialist-na_09b7e88ad13e0f11.md`, the site files `site/data/behavioral.js` and `site/data/guide/dc-capacity.js`, and the earlier repo note `research_notes/job-search-2026-12-15/A1-datacenter-operators-a.md`.

Method limits, read these first:
- Vantage's careers, leadership and news pages were read on 2026-12-23. The Virginia economic development release about the Stafford campus returned 403.
- Glassdoor answers automated reads with HTTP 403, so the Glassdoor reports below were read as one search-result summary. It covers many roles and years; only one report is dated (2021).
- The run's shared web search budget ran out before Reddit, Blind and 1point3acres (一亩三分地, "Vantage Data Centers 面经", "Vantage Data Centers 面试") could be searched. Those count as zero, which means "not searched", not "nothing exists".
- Quotes are kept to one short phrase per source; everything else is paraphrased.

Card facts: tracker #3, score 4.2/5, status Applied (owner confirmed 2026-12-17; likely applied 2026-12-15), legitimacy High Confidence, requisition R25648, URL https://vantagedc.wd1.myworkdayjobs.com/Vantage/job/Denver-Colorado/Data-Infrastructure-and-Systems-Specialist--NA_R25648 (as of 2026-12-17; [report 003](../../career-data/reports/003-vantage-data-centers-2026-12-15.md); `career-data/data/applications.md`). Suggested study sheet: `site/prepare.html?job=data-eng`, plus the data center subjects listed in section 8.

## 1. What are the interview steps, in order, and how long do they take?

### Takeaway
Vantage publishes no interview steps. Glassdoor reports across roles describe a recruiter or HR talk, the hiring manager, sometimes a technical screen, and team or partner interviews, with competency-based behavioral questions and no algorithm rounds. Plan for about 3 to 4 conversations; time to offer has no reports either way.

### Cited Findings
- The careers page describes no hiring process; it lists open jobs and the co-op, apprenticeship and internship programs (as of 2026-12-23; [Vantage careers](https://vantage-dc.com/company/careers)).
- Glassdoor reports, read as one search summary [candidate reports only] (as of 2026-12-23; [Glassdoor Vantage interview reviews](https://www.glassdoor.com/Interview/Vantage-Data-Centers-Interview-E676007-RVW77957351.htm); other reviews in the results include [RVW100361042](https://www.glassdoor.com/Interview/Vantage-Data-Centers-Interview-E676007-RVW100361042.htm) and [RVW102963771](https://www.glassdoor.com/Interview/Vantage-Data-Centers-Interview-E676007-RVW102963771.htm)):
  - Candidates describe competency-based behavioral interview (CBBI) questions.
  - Atlanta (role not named): three scheduled interviews, with the hiring manager, a technical screen, and a construction manager who asked the most CBBI questions.
  - Some reports: a recruiter screen, then manager and team interviews. Some report poor communication or little feedback.
- The evaluation report's own search found Glassdoor reviews describing an HR chat, a hiring manager talk, sometimes a technical screen, and questions about past work; none mention algorithm rounds; not confirmed for this role [candidate reports only] (as of 2026-12-15; [report 003](../../career-data/reports/003-vantage-data-centers-2026-12-15.md), section A).
- The posting says applications stay open for at least a week and the team keeps the job open until it finds the right person; it invites people who do not meet every requirement to apply anyway (as of 2026-12-15; [Vantage posting](https://vantagedc.wd1.myworkdayjobs.com/Vantage/job/Denver-Colorado/Data-Infrastructure-and-Systems-Specialist--NA_R25648); saved copy in `career-data/jds/`).
- Card review, 2026-12-23: the Workday job record (JSON) still accepts applications; posted 2026-12-15; primary location Denver (CO11) with VA11, OH11 and CA11; the same $110,000 to $115,000 base plus bonus on Colorado data and 3 days a week on site ([Workday job record](https://vantagedc.wd1.myworkdayjobs.com/wday/cxs/vantagedc/Vantage/job/Data-Infrastructure-and-Systems-Specialist--NA_R25648)).
- The study site already says Vantage publishes no interview stages (as of 2026-12-16; `site/data/guide/dc-capacity.js`).

### Inferences
- Likely shape: recruiter, the hiring manager from Business Operations or Utility Billing, a technical screen (SQL, data checks, maybe Python), and a talk with a partner team (DBA, Global Software Development, Site Operations or Automation), with CBBI questions throughout.
- A take-home or live SQL test: no reports either way. Ask the recruiter.

### Gaps
- No report for this job or any Vantage data role.
- No time-to-offer figure.

## 2. What does each round test?

### Takeaway
The job keeps power meter data correct from the building systems to the customer's monthly bill. Expect SQL on interval meter data, tracing a wrong number back through the layers (site, BMS and Ignition, acquisition, database), safe schema changes with Liquibase, automation in Python and Bash, and the monthly billing cycle with mock bill checks. The candidate matches SQL, Python, Bash and validation; Go or Java, Liquibase, Azure DevOps, BMS, Ignition and billing are gaps.

### Cited Findings
From the posting, paraphrased (as of 2026-12-15; [Vantage posting](https://vantagedc.wd1.myworkdayjobs.com/Vantage/job/Denver-Colorado/Data-Infrastructure-and-Systems-Specialist--NA_R25648)):
- The team: the job supports the Utility Billing team in Business Operations, part of Vantage Operations. Business Operations keeps operating standards, maintains customer leases, produces monthly customer electricity bills and regular reports, and supports operational effectiveness. The job makes energy metering and billing data reliable, accurate, traceable and automated across North American sites.
- Database work: help design tables, views, stored procedures and functions for reports and other systems, with the DBA and Global Software Development (GSD) teams; help with approved schema changes and deployments through change management and CI/CD, including Liquibase where it applies; keep version-controlled documentation for CoreDB; support access requests under DBA rules.
- Data work: complex SQL on large volumes of interval meter data for reports, validation, reconciliation and troubleshooting; trace data lineage from the source meter tags to find gaps, wrong mappings and processing faults; watch the pipelines from site meters and BMS/Ignition through the acquisition layers into PostgreSQL and Microsoft SQL Server/Historian; fill or correct missing, corrupt or inconsistent readings by approved interpolation, and automate error handling; find root causes across the site, BMS, acquisition and database layers; review meter anomalies in Ignition and keep the data needed for audits.
- Automation: services and tools in Python, Golang, Java, Bash and SQL for billing, sustainability tracking and scheduled jobs; tools for statement generation and reconciliation; GitHub-hosted tools, including Azure Data Lake links.
- Billing: support monthly billing cycles (statements, data validation, sample or mock bill checks, accuracy review, invoices); act as a main technical contact for mock bill checks during commissioning.
- New buildings: configuration uploads, database provisioning requests, data validation and billing readiness; end-to-end mock billing tests with Construction and Automation Systems; help make metering data usable and billable at commissioning.
- Requirements: a quantitative bachelor's or equivalent; 3 to 6 years supporting production databases or data systems, including 3+ years in PostgreSQL, MySQL, MariaDB or SQL Server; intermediate to advanced SQL and Excel; Python and Bash, with experience in Golang and/or Java; GitHub, Azure DevOps, Azure Data Lake, CI/CD and database change tools such as Liquibase; clear communication with technical and non-technical people.
- Work setting: Denver, Ashburn VA, New Albany OH or Santa Clara CA, with 3 days a week on site and 2 flexible; occasionally lifting up to 25 pounds; pay $110,000 to $115,000 base plus a bonus, based on Colorado data, which may differ elsewhere (as of 2026-12-15; posting).
- The evaluation report's gaps: the 3+ years on those exact databases is partial; Golang and Java are missing; Azure DevOps and Liquibase are partial (Alembic and GitHub Actions are the nearest experience); BMS, Ignition, Historian and billing are missing (as of 2026-12-15; [report 003](../../career-data/reports/003-vantage-data-centers-2026-12-15.md), section B).

### Inferences
- Recruiter: the site (confirm Ashburn), 3 days on site, the years on PostgreSQL or SQL Server, and Go or Java.
- Hiring manager: how you would find why a bill or a meter reading is wrong; how you keep monthly billing on time; how you check a mock bill for a new building.
- Technical: SQL on interval readings (gaps, duplicates, totals per customer), a stored procedure or view, a schema change with a way back, and Python or Bash automation that fails safely.
- Partner team: how you work with DBAs who own access, and with Automation or Site Operations who own the meters.

### Gaps
- No source describes Vantage's billing system, its CoreDB, or how Historian is used.

## 3. Reported questions and follow-up depth

### Takeaway
The questions candidates report from Vantage are behavioral and general (a most successful goal, how you respond to problems with others, teamwork, accountability) plus equipment questions for a technical facilities role. No report records the depth of follow-ups. For this job, prepare the SQL and data tracing chains below, built from the posting.

### Cited Findings
Read as one Glassdoor search summary [candidate reports only] (as of 2026-12-23; [Glassdoor Vantage interview reviews](https://www.glassdoor.com/Interview/Vantage-Data-Centers-Interview-E676007-RVW77957351.htm)):
- Asked to describe your most successful goal.
- Asked how you would respond if there are problems with others.
- A 2021 review lists the topics as teamwork, accountability for your work, negotiation, and achievements.
- A technical facilities role in Frankfurt was asked about experience with UPS systems, cooling systems and medium voltage.
- Follow-up depth: not recorded in any report read.

### Inferences
Likely questions with follow-ups [inferred from JD]:
1. "Find the missing 15-minute readings for each meter in a billing month." Follow-ups: build the expected interval list (for example with `generate_series` in PostgreSQL) and anti-join it to the readings; duplicates; the daylight saving changes in March and November; a meter that resets or rolls over; how many missing intervals you may fill under the approved rules, and how you mark filled values for the audit.
2. "Total each customer's energy for the month." Follow-ups: interval energy versus a cumulative meter register; meter multipliers; time zones; peak demand as the highest 15-minute value; how you tie the total back to the utility's invoice.
3. "A customer's bill jumped 40% this month. Find out why." Follow-ups: a tag mapping change in BMS or Ignition; a replaced meter; an outage in the acquisition layer and a later backfill; a real rise in load; how you prove which one it is.
4. "How would you verify a mock bill for a new building?" Follow-ups: the evaluation report's four steps (every meter tag maps to the right customer and table; intervals are complete for the period; charges recomputed independently; line-by-line comparison with each difference logged) (as of 2026-12-15; [report 003](../../career-data/reports/003-vantage-data-centers-2026-12-15.md), Gap 5).
5. "Add a column to a large billing table with Liquibase." Follow-ups: what a changeset is; how the DATABASECHANGELOG table knows what already ran; what the lock table prevents; how contexts keep a change out of production; rollback; what happens if someone edits a changeset that has already run (check the Liquibase docs on checksums).
6. "This query on a year of interval data is slow." Follow-ups: read the plan; an index on meter and time; partitioning by month; summary tables.
7. "Write a scheduled job that loads yesterday's readings." Follow-ups: safe to run twice; late rows; logging and alerts; what cron does differently from your shell.
8. "Have you used Go or Java?" Follow-ups: say no plainly, name C# as the nearest typed language, and show depth in Python and Bash (the report's advice; as of 2026-12-15; report 003, Gap 2).
9. Behavioral, in the reported style: your most successful goal; a problem with a colleague; a time you owned a mistake.

### Gaps
- None beyond those above.

## 4. What are Vantage's stated values, and what does the behavioral round look for?

### Takeaway
Vantage names four values on its careers page: Trust, Accountability, Respect and Agility. The posting adds a culture line: "We operate with No Ego and No Arrogance." Candidates report competency-based behavioral questions, so prepare STAR stories for each value.

### Cited Findings
- Values as named on the careers page (shown in capitals there), with its meanings paraphrased: TRUST (assume positive intent, communicate honestly, act with integrity); ACCOUNTABILITY (take ownership, follow through, own mistakes, look for solutions, ask for feedback); RESPECT (share ideas freely, treat others as you want to be treated, welcome different views); AGILITY (adapt quickly, embrace new ideas, keep learning, be resourceful) (as of 2026-12-23; [Vantage careers](https://vantage-dc.com/company/careers)).
- The careers page does not contain the No Ego line; the posting does, with lines about building each other up and enjoying the work (as of 2026-12-15; [Vantage posting](https://vantagedc.wd1.myworkdayjobs.com/Vantage/job/Denver-Colorado/Data-Infrastructure-and-Systems-Specialist--NA_R25648)).
- Candidates describe competency-based behavioral questions [candidate reports only] (see section 3).
- The study site already lists the same four values and the No Ego line (the line from another Vantage posting, Senior Procurement Analyst R24371) (as of 2026-12-16; `site/data/behavioral.js`; `site/data/guide/dc-capacity.js`).

### Inferences
Story to value map (the candidate picks the stories; report 003 section F lists candidates):
- Trust: telling someone honestly that a number was wrong.
- Accountability: a fault you found in your own pipeline and how you fixed it (the lost-rows story fits).
- Respect: working with a team that owned a system you needed, such as DBAs or site staff.
- Agility: learning a new tool or domain quickly.
- No Ego: a time you asked for help or credited someone else.

### Gaps
- No report lists the exact behavioral questions for an office or data role.

## 5. Company facts, news from 2025 and 2026, and the team

### Takeaway
Vantage builds and runs large data center campuses for hyperscalers, cloud providers and big companies across North America, EMEA and Asia Pacific: 41 campuses with 9 GW of combined power. It raised more than $40 billion in 2026, including a $2 billion development credit facility in September, and in 2025 announced Frontier, a $25 billion, 1.4 GW campus in Texas. In Northern Virginia it runs the Ashburn VA1 campus (where the VA11 building sits) and announced a $2 billion campus in Stafford County in November 2025. The job sits in Business Operations, supporting Utility Billing.

### Cited Findings
- What it does: powers, cools, protects and connects the technology of large cloud providers, hyperscalers and enterprises, building and operating in North America, EMEA and Asia Pacific (as of 2026-12-15; posting).
- Size: 41 campuses on five continents with 9 GW of combined power (as of 2026-09-16; [w.media](https://w.media/vantage-data-centers-closes-us-2-billion-finance-facility-for-early-stage-buildouts/)).
- Financing: a $2 billion five-year revolving credit facility for early-stage development across North America, backed at first by three development assets, with Evercore and Wells Fargo Securities as lead arrangers; more than $40 billion of capital raised so far in 2026; a July report said Vantage was weighing a sale of its Malaysian sites, which it has not confirmed (as of 2026-09-16; [w.media](https://w.media/vantage-data-centers-closes-us-2-billion-finance-facility-for-early-stage-buildouts/)). January 2026: a £200 million addition to its £600 million EMEA asset-backed securitization, plus a new £54 million class B tranche (as of 2026-01-15; [Business Wire](https://www.businesswire.com/news/home/20260115777091/en/Vantage-Data-Centers-Completes-%C2%A3200M-Tap-of-Existing-%C2%A3600M-Industry-First-EMEA-Data-Center-Asset-Backed-Securitization-ABS-and-Adds-New-%C2%A354M-Class-B-Tranche), title). A search summary also lists a $300 million investment from Aware Super for Asia Pacific and a $2.4 billion Ares facility for North America in 2026; not checked against Vantage's releases.
- Frontier: a $25 billion, 1.4 GW campus in Shackelford County, Texas, announced August 19, 2025, with the first building due in the second half of 2026 (as of 2025-08-19; [Business Wire](https://www.businesswire.com/news/home/20250819333311/en/Vantage-Data-Centers-Unveils-Plans-for-%E2%80%9CFrontier%E2%80%9D-a-25B-Mega-campus-in-Texas-to-Meet-Unprecedented-AI-Demand), title and search summary).
- Northern Virginia: Vantage's own site lists the Ashburn VA1 campus at 6 data centers, 206 MW of critical IT load and 1.7 million square feet (as of 2026-12-23; [Vantage Ashburn VA1](https://vantage-dc.com/data-centers/ashburn-i), search summary). VA11 is at 45200 Vantage Data Plaza, Sterling: built in 2019, 32 MW, two stories, with an on-site substation, two power feeds from Dominion Energy and N+1 electrical redundancy, on a 52-acre campus built in flexible 3 MW and 4 MW modules (older source, 2024, still true as site facts; [Data Center Frontier](https://www.datacenterfrontier.com/site-selection/article/55040689/dcf-tours-vantage-data-centers-va11-sterling-virginia), 2024-05-21). The posting's Workday record lists VA11 as an extra location (as of 2026-12-15; [report 003](../../career-data/reports/003-vantage-data-centers-2026-12-15.md), location check). A $2 billion VA4 campus in Stafford County (three data centers on 82 acres) was announced in November 2025 (as of 2025-11; report 003, section D, from the [VEDP release](https://vedp.org/press-release/2025-11/vantage-stafford), which returned 403 today).
- Leadership: Sureel Choksi is President and CEO; the global team also lists a President for North America, a global CFO, a CIO, a global Chief People Officer and a Chief Product Officer; an older executive list on the same page is out of date (as of 2026-12-23; [Vantage leadership](https://vantage-dc.com/company/leadership/)). A new Chief Information Security Officer was named on November 4, 2026 (as of 2026-12-23; [Vantage news](https://vantage-dc.com/news/)).
- Recent news items: $10.75 million more in community funding around Millersport, Ohio (December 17, 2026); a housing program in Abilene, Texas with United Way, Oracle, OpenAI and Crusoe (December 8, 2026); about $350,000 for West Central Texas communities (December 3, 2026); $27 million with Oracle for an adult community center in Port Washington, Wisconsin (November 20, 2026); a Colorado River water initiative (September 22, 2026); a statement on growth in Texas (August 10, 2026) (as of 2026-12-23; [Vantage news](https://vantage-dc.com/news/)).
- Two tools in the posting:
  - Ignition (Inductive Automation): server software that connects plant equipment and SQL databases, used for SCADA, industrial IoT, operator screens, alarms and reports, and built on OPC UA, MQTT, SQL and Python (as of 2026-12-23; [Inductive Automation, Ignition](https://inductiveautomation.com/ignition/)).
  - Liquibase: a tool for database schema changes; a changelog file (SQL, XML, JSON or YAML) lists changesets in order; the DATABASECHANGELOG table records which changesets ran, so only new ones run; the DATABASECHANGELOGLOCK table stops two deployments at once; contexts and labels control when and where a change runs (as of 2026-08-12, the page's last update; [Liquibase docs](https://docs.liquibase.com/concepts/introduction-to-liquibase.html)).

### Inferences
- Each new building and campus needs meters mapped, data flowing and mock bills checked before customers are billed. With Frontier, Stafford and other campuses under way, this team's onboarding work will grow.
- The December news pairs Vantage with Oracle and OpenAI in Texas and Wisconsin communities, which suggests large AI campuses for those customers; no source read says so directly.

### Gaps
- The VEDP release could not be read; the Stafford facts rest on report 003.
- No source describes the Utility Billing team's size or tools.

## 6. Does this job need US citizenship or a clearance?

### Takeaway
No. The posting says nothing about citizenship, clearances or sponsorship.

### Cited Findings
- The posting has no sponsorship, citizenship or clearance language (as of 2026-12-15; [report 003](../../career-data/reports/003-vantage-data-centers-2026-12-15.md), Work authorization and Dealbreaker gate).

### Inferences
- Site access at a data center usually involves a background check and badge rules; no source read says what Vantage requires for this job.

### Gaps
- No source on Vantage's pre-hire checks.

## 7. Five questions to ask the interviewer

### Takeaway
Ask how meter data flows today and where it breaks, how the monthly cycle and mock bills run, how Liquibase is used, which site the job is based at (and its pay), and what the first 90 days look like.

### Cited Findings
These rest on the posting's data flow (site meters, BMS and Ignition, acquisition, PostgreSQL and SQL Server/Historian), its billing and commissioning duties, its Liquibase and Azure DevOps lines, its four sites and Colorado-based pay, and its Go or Java line (all cited above).

### Inferences
1. "Where does meter data break most often today: at the site, in BMS or Ignition, in the acquisition layer, or in the database?"
2. "Walk me through a monthly billing cycle: when readings close, when statements go out, and how mock bills are checked for a new building."
3. "How is Liquibase used here: who writes the changesets, how do they reach production through Azure DevOps, and how is a rollback done?"
4. "Could the job be based at the Ashburn campus, and does the pay range differ for Virginia?"
5. "How much of the automation is in Go or Java today, and what would you want done in the first 90 days?"

### Gaps
- None beyond those above.

## 8. Which site topics should be studied, and what is missing?

### Takeaway
Study SQL, reconciliation, data quality, pipelines, safe schema changes and slow queries first, then power basics so you can follow a meter from the utility feed to the rack. The site has nothing on Liquibase, Ignition, Historian, BMS meter tags, interval meter data or utility billing.

### Cited Findings
- Site coverage counts in `site/data/` (counted 2026-12-23 in this session): "Liquibase" 0 hits; "Ignition" 0; "Historian" 0; "SCADA" 0; "interval meter" 0; "billing cycle" 0; "utility bill" 1; "BMS" 1; "Golang" 0; "Azure DevOps" 0; "Flyway" 0; "Alembic" 0; "metered power" 9 (`guide/dc-capacity.js` and `t/capacity.js`); "stored procedure" 8; "commissioning" and "PUE" are covered.
- Subject goals, from `site/data/subjects.js` (as of 2026-12-23): `db-change` plans a move with a way back and changes a big table while it is in use; `dc-power` follows power from the utility to the rack; `scripts` writes a script that fails safely.

### Inferences
Ordered by importance:
- More important: `sql` (interval data, totals, gaps); `reconcile` (a bill against the readings); `quality` (complete, unique, in range); `pipes` (loads that can run twice, late rows); `db-change` (Liquibase-style changes with a way back); `db-slow` (a year of interval data); `scripts` (Python and Bash jobs that fail safely); `method` (root cause across layers, out loud); `excel` (intermediate to advanced Excel is required); `dc-power` (where meters sit between the utility and the rack); `dc-basics` (colocation and how customers pay for power); `stories`; `project`; `recruiter`; `why`.
- Less important: `rounds-data` and `rounds-dc` (no Vantage data reports; facility interviews use CBBI questions); `db-server`; `db-locks`; `db-connect`; `pipeline` and `git` (GitHub, Azure DevOps, CI/CD); `model`; `linux-logs` (scheduled jobs); `monitoring` (watching pipelines end to end); `incident` and `postmortem` (urgent metering issues); `dc-build` (commissioning and billing readiness); `dc-capacity`; `code-data`; `explain` (findings for non-technical people); `writing` (CoreDB documentation); `limit` (Go, Java, BMS questions); `questions`; `offer`.
- Can skip: none with evidence.
- Not on the site yet: Liquibase and database change management (changelogs, changesets, the tracking and lock tables, contexts, rollback, checksums); Ignition and SCADA basics (tags, OPC UA, MQTT) and historian databases; BMS meter tags and point mapping; interval meter data (15-minute intervals, cumulative registers, meter multipliers, energy versus demand, daylight saving gaps, interpolation rules and audit trails); utility billing at a colocation provider (monthly cycle, statements, mock bill verification); Go basics for a Python and SQL developer; Azure DevOps pipelines for database releases.

### Gaps
- None beyond the missing topics.

## 9. Risks for this candidate

### Takeaway
No hard blocker. The risks are the 3 days on site (fine at Ashburn, which still needs confirming), the 3+ years on specific databases, Go or Java, Liquibase and Azure DevOps, a new billing domain, and occasional lifting.

### Cited Findings
- The header says Denver; the body lists Ashburn among four hybrid sites with 3 days on site; the Workday record lists VA11 (as of 2026-12-15; [report 003](../../career-data/reports/003-vantage-data-centers-2026-12-15.md), location note).
- The 3+ years in PostgreSQL, MySQL, MariaDB or SQL Server is partial on the CV; Golang and Java are missing; Liquibase and Azure DevOps are partial; BMS, Ignition, Historian and billing are missing (as of 2026-12-15; report 003, section B).
- Occasional lifting of up to 25 pounds, plus standing, climbing stairs and kneeling (as of 2026-12-15; posting).
- Pay is $110,000 to $115,000 base plus a bonus, on Colorado data; the Virginia figure is not stated (as of 2026-12-15; posting; report 003, section D).
- No citizenship or clearance wording (as of 2026-12-15; report 003).

### Inferences
- No timed algorithm test is reported for any Vantage role; no reports either way for a SQL test.
- The years question can end a screen early; give the dated history honestly, then go straight to depth, as the report advises.

### Gaps
- No source on how strictly the 3+ years rule is applied.

## Coverage

- Candidate reports counted: Glassdoor about 6 interview reports summarized in one search summary (1 dated 2021; the rest undated; none for a data role), plus the evaluation report's earlier Glassdoor read (2026-12-15). Blind 0, Reddit 0, Indeed 0, LeetCode Discuss 0, 1point3acres 0 (not searched: the web search budget ran out). From 2025 or 2026: 0 confirmed (years not visible).
- Employer pages: 5 (the posting, the careers page, the leadership page, the news page, the Ashburn VA1 page as a search summary).
- News and other sources: 4 (w.media, Business Wire x2 as titles and search summaries, Data Center Frontier 2024), plus 2 tool pages (Inductive Automation, Liquibase docs) and the VEDP release known only through report 003.
- Where intel is sparse: everything about this job's rounds; any data role at Vantage; the billing system, CoreDB and Historian setup; time to offer.
- Disagreement with the study site: none. The site's Vantage facts (the four values from the careers page; no published interview stages; the No Ego line from a Vantage posting) match what was read today.
- Missing site topics: Liquibase and change management; Ignition, SCADA and historians; BMS meter tags; interval meter data; colocation utility billing and mock bills; Go basics; Azure DevOps for database releases.
- Topics marked skippable: none.

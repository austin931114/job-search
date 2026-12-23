# Woolpert, Business Intelligence Developer (tracker #66): research notes for the interview card

Researched 2026-12-23 for `career-data/interview-prep/woolpert-business-intelligence-developer.md`.

Inputs read: evaluation report `career-data/reports/066-woolpert-2026-12-22.md`, the saved posting `career-data/jds/066-2026-12-22_woolpert_business-intelligence-developer.md`, the site files `site/data/interview/bi-patterns.js`, `bi-topics-1.js`, `bi-topics-3.js` and `bi-sources.js`, and the earlier repo note `research_notes/Data and AI interview verification/coverage-ae-de.md`.

Method limits, read these first:
- Woolpert's careers, about and news pages were read on 2026-12-23. Its leadership page and one news release returned 404.
- Glassdoor answers automated reads with HTTP 403, so the Glassdoor reports below were read as one search-result summary. That summary gave months for two reports and no years for the rest.
- The run's shared web search budget ran out before Reddit, Blind and 1point3acres (一亩三分地, "Woolpert 面经", "Woolpert 面试") could be searched. Those count as zero, which means "not searched", not "nothing exists".
- Quotes are kept to one short phrase per source; everything else is paraphrased.
- The salary the owner gave on the form is in the tracker note and the report; it is not repeated here.

Card facts: tracker #66, score 3.6/5, status Applied (2026-12-22), legitimacy High Confidence, URL https://job-boards.greenhouse.io/woolpert/jobs/4541376009 (as of 2026-12-22; [report 066](../../career-data/reports/066-woolpert-2026-12-22.md)). Suggested study sheet: `site/prepare.html?job=analytics-eng` (BI developer work; `data-analyst` is the second choice).

## 1. What are the interview steps, in order, and how long do they take?

### Takeaway
Woolpert publishes no hiring steps. Glassdoor reports for other roles describe a short process: an HR or recruiter screen, then the hiring manager, then team members or leaders, about 3 rounds, with Glassdoor's average at 22 days. No report exists for a BI or data role. The application includes a CLEAR identity check through Greenhouse, which is an identity check, not a background check.

### Cited Findings
- The careers page describes no hiring steps, interviews, background checks or identity checks; it links to openings on Greenhouse (as of 2026-12-23; [Woolpert careers](https://woolpert.com/careers/)).
- Glassdoor reports, read as one search summary [candidate reports only] (as of 2026-12-23; [Glassdoor Woolpert interview reviews](https://www.glassdoor.co.uk/Interview/Woolpert-Interview-E260096-RVW101888582.htm); other reviews in the results include [RVW102810113](https://www.glassdoor.sg/Interview/Woolpert-Interview-E260096-RVW102810113.htm) and [RVW25502073](https://www.glassdoor.com/Interview/Woolpert-Interview-E260096-RVW25502073.htm)):
  - December 2025, Cloud Infrastructure Engineer: came through an employee referral; the process took 2 weeks; rated positive.
  - January 2026, an environmental health and safety (EHS) role: three rounds, first a high-level talk with someone from HR, then a member of the EHS team, then the EHS director.
  - An older report: recruiter screen, hiring manager screen, then interviews with peers or leaders, over 6 weeks; the candidate called the process standard but found some interviewers condescending and the firm behind the times.
  - Interns: Glassdoor lists a phone interview, a one-on-one interview, a drug test and a background check as common stages, from only three interviews.
  - Glassdoor's average across Woolpert is about 22 days.
- The application form asks applicants to acknowledge a privacy notice and that, if selected, a CLEAR identity check is required before an offer; Woolpert says it uses CLEAR to protect candidates and the company from impersonation and fraud (as of 2026-12-23; [Woolpert posting](https://job-boards.greenhouse.io/woolpert/jobs/4541376009), form read through Greenhouse's public API; [report 066](../../career-data/reports/066-woolpert-2026-12-22.md), Risk Summary).
- How the Greenhouse CLEAR check works for candidates: a government-issued ID such as a passport and a selfie go straight to CLEAR, not to Greenhouse; the check must be finished within 14 days of the email or 10 days of starting; Greenhouse passes the result and key identifiers to the employer and keeps name, email, phone, IP address and the result, but no ID images or selfies; CLEAR "does not screen, score, or influence hiring decisions"; a free MyGreenhouse account is needed; data can be deleted through CLEAR's data request page (as of 2026-10-30, the page's last update; [Greenhouse, CLEAR FAQ for candidates](https://support.greenhouse.io/hc/en-us/articles/40497797083419-CLEAR-FAQ-for-candidates)).
- Greenhouse and CLEAR announced the partnership in June 2025; the check covers documents, a face match and device signals, not watchlists or criminal records (as of 2026-12-23; [Greenhouse newsroom](https://www.greenhouse.com/uk/newsroom/greenhouse-and-clear-announce-partnership-to-enable-candidate-verification); [Greenhouse, Security and Privacy FAQ](https://support.greenhouse.io/hc/en-us/articles/44505045713819-Identity-verification-with-CLEAR-Security-Privacy-FAQ), search summary).
- The earlier repo note found no interview report for this Woolpert job and inferred this order from the posting: SQL, then Power BI modeling and DAX, then why a dashboard does not match finance, then a walkthrough of a report you built; a live build is possible but rarely reported (as of 2026-12-22; [coverage-ae-de.md](../Data%20and%20AI%20interview%20verification/coverage-ae-de.md), lines 102 and 119).

### Inferences
- Likely shape: recruiter or HR screen, the hiring manager (the Director of Data Analytics, per the posting), then one or two technical or team interviews, about 3 to 4 rounds over 2 to 6 weeks. The CLEAR check can come at any point before an offer.
- A Power BI skills test or a live build is possible; no reports either way (the evaluation report flags it as possible).
- The CLEAR step needs the owner in person: a MyGreenhouse account, a government ID and a selfie. Under the house rules, the owner does this, not an assistant.

### Gaps
- No report for any Woolpert data, BI or analytics role.
- Whether Woolpert still runs drug tests or background checks for salaried remote hires is not stated anywhere read.

## 2. What does each round test?

### Takeaway
The posting is a Power BI developer job on top of Snowflake: semantic models and DAX, SQL and stored procedures, running the Power BI service (workspaces, deployment pipelines, row-level security, refresh schedules), and checking numbers against finance. The candidate is strong on SQL, modeling and data quality, and has no Power BI or DAX, so expect the technical round to probe exactly that.

### Cited Findings
From the posting, paraphrased (as of 2026-12-22; [Woolpert posting](https://job-boards.greenhouse.io/woolpert/jobs/4541376009); saved copy in `career-data/jds/`):
- The job sits on the Data Analytics team and reports to the Director of Data Analytics. It "Owns the semantic layer and reports", works with Data Engineering on model design, and turns needs from BI analysts and business users into reports. It is mid-level: work of growing complexity under moderate supervision.
- Duties: build and improve dashboards, reports and BI apps; build Power BI semantic models on curated data from Data Engineering; write and tune SQL queries and stored procedures; fix data quality, security and performance issues; run the Power BI service (workspaces, deployment pipelines, row-level security, refresh schedules) and help people adopt reports; validate and reconcile delivered data; document definitions and designs under governance standards; support report users; apply privacy and security practices; guide newer developers; take part in code reviews and sprint planning.
- Required: 3+ years of BI or data work; SQL and reports; Power BI report and model building; DAX, M code (Power Query), model relationships, shared measures and workspaces; semantic models with star schemas, hierarchies, aggregations and tuning; Snowflake or a similar cloud warehouse; fixing refresh and performance problems; role-based and row-level security; financial reporting with Finance and operations (general ledger, budgets, forecasts, project profitability); strong DAX (complex measures, calculated columns, time intelligence, RLS, tuning); ETL and ELT ideas; clear writing; Excel.
- Preferred: a master's degree; 5 years; Azure, AWS, Snowflake or Databricks; reporting in professional services, engineering, geospatial or architecture firms; the Microsoft Power BI Data Analyst (PL-300) or Azure Data Engineer certification; Python or R; version control, CI/CD and Agile; geospatial or project-based financial data; Microsoft Fabric (Lakehouse, Data Warehouse, Dataflows Gen2, Notebooks, Semantic Models); CI/CD for Power BI with Azure DevOps; metadata, lineage and master data; Azure Data Factory, Storage, Key Vault and Functions; APIs.
- The evaluation report: Power BI and DAX are required and missing from the CV; row-level security and finance reporting are partial; SQL, star schemas, Snowflake-like warehouses and data quality are strong. Its interview plan: a star schema for project profitability, why a dashboard does not match the finance report, how row-level security works, and Power BI basics (measures versus calculated columns, Power Query, semantic models, time intelligence) (as of 2026-12-22; [report 066](../../career-data/reports/066-woolpert-2026-12-22.md), sections B and F).

### Inferences
- Recruiter or HR: remote work, pay inside $75,400 to $94,300, start date, and the honest Power BI answer (Tableau and SQL now; Power BI is new; how fast you are learning it).
- Hiring manager: a report you built end to end; how you work with Finance; how you keep definitions in one semantic model.
- Technical: DAX (measure versus calculated column, CALCULATE, filter context, time intelligence), a star schema, SQL and a stored procedure, row-level security, a failed refresh, a slow report, and a reconciliation case.
- Team: code reviews, sprints, documentation, and supporting report users.

### Gaps
- No source says which Woolpert systems feed the reports (the ERP or project accounting system, timekeeping, CRM).

## 3. Reported questions and follow-up depth

### Takeaway
No Woolpert report found names a question, for any role, and none records follow-up depth. The list below is built from the posting and labeled. Because Power BI is the candidate's gap, the follow-ups on DAX and row-level security matter most.

### Cited Findings
- The Glassdoor summary lists process steps and timing only, with no question wording [candidate reports only] (as of 2026-12-23; [Glassdoor Woolpert interview reviews](https://www.glassdoor.co.uk/Interview/Woolpert-Interview-E260096-RVW101888582.htm), search summary).
- The site's BI pages already use this posting for three likely areas: reconciling numbers, measures versus calculated columns, and refresh schedules (as of 2026-12-23; `site/data/interview/bi-patterns.js`, `bi-topics-1.js`, `bi-topics-3.js`).

### Inferences
Likely questions with follow-ups [inferred from JD]:
1. "What is the difference between a measure and a calculated column?" Follow-ups: row context versus filter context; why a margin percentage must be a measure; what CALCULATE changes; why calculated columns cost memory.
2. "Build a year-to-date revenue measure and a same-period-last-year comparison." Follow-ups: why time intelligence needs a proper date table marked as one; fiscal years that do not start in January; what happens with a missing month.
3. "Design a star schema for project profitability." Follow-ups: the grain of the fact table (hours, costs and billings per project per day or week); dimensions (project, client, employee, office, market, date); a project manager who changes mid-project (slowly changing dimension); budget at month grain against actuals at day grain.
4. "Set up row-level security so each office manager sees only their office." Follow-ups: static roles versus a security table with USERPRINCIPALNAME(); how you test it with "view as"; which workspace roles are not limited by RLS (check Microsoft's RLS page before the interview); RLS on a model shared by many reports.
5. "The project profitability dashboard does not match the general ledger. Find out why." Follow-ups: posting period versus work date; accruals and journal entries made by hand; overhead allocation; currency; filters and refresh time; compare row by row and put a dollar figure on each cause.
6. "Last night's refresh failed. Walk me through it." Follow-ups: the gateway and credentials; a Snowflake warehouse that was suspended or out of credits; a column renamed upstream; refresh time limits; incremental refresh partitions.
7. "A report takes 30 seconds to load. What do you do?" Follow-ups: Performance Analyzer; DAX Studio; high-cardinality columns; import versus DirectQuery against Snowflake; aggregation tables.
8. "How do you move a report from development to production?" Follow-ups: deployment pipeline stages; rules that switch the data source per stage; version control for Power BI files; Azure DevOps releases.

### Gaps
- No source on whether Woolpert gives a live Power BI build, a take-home, or questions only.

## 4. What are Woolpert's stated values, and what does the behavioral round look for?

### Takeaway
Woolpert's about page names six values: Supportive, Focused, Progressive, Industry Leading, High Performing and Balanced. Its careers pages stress flexibility (Freedom to Work) and ownership (the Principal Program). No report describes behavioral questions, so prepare plain stories about supporting teammates, learning a new tool fast, and balancing several requests.

### Cited Findings
- Values as named and defined on the about page: Supportive (respecting, trusting, developing and investing in one another), Focused (aligned with the company's mission, vision and strategy), Progressive (solving problems by joining design excellence with new geospatial services), Industry Leading (people who excel in their industries), High Performing (financial success; yearly and long-term goals) and Balanced (weighing short- and long-term effects on clients, staff and company results) (as of 2026-12-23; [Woolpert about](https://woolpert.com/about/); round 1 found only two definitions, and the review on 2026-12-23 found all six).
- Careers page: the Freedom to Work program lets staff choose where they work, from an office to home or on the move; the Principal Program gives staff who lead and innovate the chance to own shares in the firm; the culture is shown through staff stories about teamwork and learning (as of 2026-12-23; [Woolpert careers](https://woolpert.com/careers/)).
- Posting: certified as a Great Place to Work; flexible paid time off; career development across industries (as of 2026-12-22; [Woolpert posting](https://job-boards.greenhouse.io/woolpert/jobs/4541376009)).
- One older candidate found some interviewers condescending [candidate reports only] (year not visible; Glassdoor summary in section 1).

### Inferences
Story to value map (the candidate picks the stories):
- Supportive: helping a teammate or a report user, or a code review that taught someone something.
- Focused: finishing one deliverable under several competing requests.
- Progressive: learning a new tool fast (the Power BI answer belongs here).
- High Performing: a measurable result, such as a faster warehouse or less time spent on validation.
- Balanced: a trade-off between short- and long-term effects, such as cost against quality.

### Gaps
- No report lists Woolpert behavioral questions.

## 5. Company facts, news from 2025 and 2026, and the team

### Takeaway
Woolpert is a global architecture, engineering and geospatial firm founded in 1911, with 3,500+ staff in 75+ locations, based in the Dayton, Ohio area. It has bought firms at a steady pace: Bluesky International and Dawood Engineering in 2025, UMC Architects in April 2026, and B-Global Tech (data centers) in November 2026. Staff can become owners through the Principal Program. The BI developer sits on the Data Analytics team, which serves Finance and operations.

### Cited Findings
- What it does: architecture, engineering, geospatial, data and technology, and planning and consulting; industries include aviation, cities, corporate and institutional, data centers and advanced manufacturing, defense, healthcare, maritime, national governments, surface transportation, and water, energy and resources; 3,500+ staff; 75+ locations; founded 1911 (as of 2026-12-23; [Woolpert about](https://woolpert.com/about/)). The news page calls it a top 50 Engineering News-Record design firm, a top 10 Building Design+Construction firm, and a top 100 geospatial company worldwide (as of 2026-12-23; [Woolpert news](https://woolpert.com/news/)).
- Ownership: the about page does not say who owns the firm; the careers page says staff can earn shares through the Principal Program (as of 2026-12-23; [Woolpert careers](https://woolpert.com/careers/)).
- Base: the posting's location data names Dayton, Ohio (as of 2026-12-22; posting); a Dayton Daily News headline about the 2025 Bluesky deal calls it Beavercreek's Woolpert (headline only, date not read; [Dayton Daily News](https://www.daytondailynews.com/local/beavercreeks-woolpert-acquires-british-aerial-mapping-firm/QM5KYCUHF5COLKNLZZY6QFYX7Q)).
- Acquisitions:
  - May 13, 2025: Bluesky International, the largest aerial survey firm in the UK (aerial images, lidar and 3D mapping), a main supplier of aerial photos and height data to the UK government (as of 2025-05-13; [GeoWeek News](https://www.geoweeknews.com/articles/woolpert-acquires-bluesky-international/); [Mergr](https://mergr.com/transaction/woolpert-acquires-bluesky-international), search summary).
  - July 22, 2025: Dawood Engineering of Harrisburg, Pennsylvania, 33 years old, a lead engineering and survey consultant to the Pennsylvania Department of Transportation and the Pennsylvania Turnpike (as of 2025-07-22; [Woolpert release](https://woolpert.com/news/woolpert-acquires-dawood-award-winning-pennsylvania-based-infrastructure-and-geospatial-firm/); [Mergr](https://mergr.com/transaction/woolpert-acquires-dawood-engineering), search summary).
  - April 21, 2026: UMC Architects, a UK architecture firm known for industrial, logistics and large redevelopment work (as of 2026-04-21; [PR Newswire release](https://tools.prnewswire.com/en-us/live/20813/release/20260421EN38614), search summary).
  - November 17, 2026: B-Global Tech, which widens Woolpert's global data center practice; on December 10, 2026, B-Global Tech was hired for an independent design review of a new modular AI data center for Hitachi (as of 2026-12-23; [Woolpert news](https://woolpert.com/news/), titles read).
  - Undated in the sources read: Murphy Geospatial of Ireland, about 400 staff in six offices in Ireland and the UK, described as private and family-owned (as of 2026-12-23; [Woolpert about](https://woolpert.com/about/); [Geospatial World](https://geospatialworld.net/news/woolpert-ireland-murphy-geospatial/), search summary); and Greenbox Architecture (a [DCD headline](https://datacenterdynamics.com/en/news/woolpert-acquires-greenbox-architecture), not read).
- Leadership news: a new leader for growth strategy in Europe (December 7, 2026) and a new Executive Vice President of Infrastructure (August 27, 2026); no CEO change appears on the first news page (as of 2026-12-23; [Woolpert news](https://woolpert.com/news/)).
- Federal work: the about page lists defense and national government industries; it names past federal clients only for firms Woolpert bought, not current Woolpert clients (as of 2026-12-23; [Woolpert about](https://woolpert.com/about/)).
- The team: Data Analytics, under the Director of Data Analytics; works with Data Engineering (which supplies curated data), BI analysts, and Finance and operations staff (as of 2026-12-22; posting).

### Inferences
- Many acquisitions mean many source systems and charts of accounts, which explains the stress on reconciliation, governance and project profitability reports.
- An engineering firm earns money by project, so most finance reports will be about project hours, costs, billings, margins and backlog.

### Gaps
- The CEO was not verified: the leadership page returned 404.
- No source names Woolpert's ERP or project accounting system.

## 6. Does this job need US citizenship or a clearance?

### Takeaway
No. The posting has no citizenship or clearance line; it only says Woolpert cannot sponsor visas and applicants must already be allowed to work. The CLEAR step is an identity check, not a clearance and not a background check.

### Cited Findings
- No visa sponsorship; applicants must already be authorized to work; no citizenship or clearance line (as of 2026-12-22; [Woolpert posting](https://job-boards.greenhouse.io/woolpert/jobs/4541376009); [report 066](../../career-data/reports/066-woolpert-2026-12-22.md), gates).
- CLEAR checks identity only and does not screen candidates or affect hiring decisions (as of 2026-10-30; [Greenhouse, CLEAR FAQ for candidates](https://support.greenhouse.io/hc/en-us/articles/40497797083419-CLEAR-FAQ-for-candidates)).

### Inferences
- Woolpert does defense and national government work, but this internal BI job reports on the firm's own finance and operations data, so a clearance is unlikely to matter. Some project data for defense clients could be restricted; ask if it comes up.

### Gaps
- None beyond those above.

## 7. Five questions to ask the interviewer

### Takeaway
Ask who uses the reports, where the stack is going (Snowflake, Power BI, Fabric), how project numbers are matched to the ledger, how acquired firms' data is brought in, and how releases work.

### Cited Findings
These rest on the posting (report users, Snowflake, Fabric, GL and project profitability, deployment pipelines, Azure DevOps, sprints and code reviews) and the news page and acquisition releases (all cited above).

### Inferences
1. "Who uses these reports most today: project managers, Finance, executives or clients, and which report matters most to them?"
2. "Is the stack Snowflake plus Power BI today, and how far along is any move to Microsoft Fabric?"
3. "When a project profitability report and the general ledger disagree, which system wins, and who signs off on the fix?"
4. "How is data from recent acquisitions such as Bluesky, Dawood, UMC and B-Global Tech brought into reporting: one shared model, separate workspaces, or still separate systems?"
5. "How do sprints, code reviews and deployment pipelines work here, and is Azure DevOps used to release Power BI changes?"

### Gaps
- None beyond those above.

## 8. Which site topics should be studied, and what is missing?

### Takeaway
Power BI comes first, because the posting requires it and the CV lacks it. Then data modeling, SQL, reconciliation and data quality. The site has no geospatial basics, no project financial reporting for engineering firms, and little on Power BI deployment pipelines, Azure DevOps or DAX time intelligence.

### Cited Findings
- Site coverage counts in `site/data/` (counted 2026-12-23 with a script in this session): "geospatial" 0 hits; "Esri" 0; "lidar" 0; "coordinate system" 0; "project profitability" 0; "general ledger" 10; "deployment pipelines" 4 (in `bi-sources.js`, `bi-topics-3.js` and `q/deploy.js`); "PBIP" 5; "Azure DevOps" 0; "time intelligence" 1; "calculation group" 0; "Tabular Editor" 0; "Fabric" 13; "star schema" 33; "Snowflake" over 400.
- The `powerbi` subject promises: build a star in Power BI, and explain filter context and row-level security (as of 2026-12-23; `site/data/subjects.js`).

### Inferences
Ordered by importance:
- More important: `powerbi` (DAX, Power Query, semantic models, RLS, the service); `model` (star schema, project profitability); `sql` (queries and stored procedures); `reconcile` (dashboard against the ledger); `quality` (validation); `warehouse` (Snowflake); `dash` (report design); `limit` (honest answers when Power BI questions go deeper than you know); `rounds-data`; `project` (a report you built); `stories`; `recruiter`; `why`.
- Less important: `db-slow` (SQL tuning); `pipeline` and `git` (CI/CD for Power BI is preferred); `metrics` (finance measures); `looker` (Tableau, the BI tool you know, for comparisons); `excel` (required, but rarely the focus of a BI developer round; no reports either way); `explain` (supporting report users); `writing` (documentation); `takehome` and `tests` (no reports either way; a Power BI test is possible); `questions`; `offer`.
- Can skip: none with evidence.
- Not on the site yet: Power BI deployment pipelines and CI/CD with Azure DevOps; DAX time intelligence and date tables in depth; Microsoft Fabric parts named in the posting (Lakehouse, Data Warehouse, Dataflows Gen2, Notebooks); project financial reporting for engineering firms (project profitability, utilization, backlog, work in progress, budget against actual); geospatial data basics for a BI developer (what lidar, map layers and coordinate systems are, and how Esri tools fit).

### Gaps
- None beyond the missing topics.

## 9. Risks for this candidate

### Takeaway
No hard blocker. The main risk is that Power BI and DAX are required and missing. Others: pay tops out at $94,300, the CLEAR identity step, and older reports of drug tests and background checks.

### Cited Findings
- Power BI and DAX are required and not in the CV; row-level security and finance reporting are partial (as of 2026-12-22; [report 066](../../career-data/reports/066-woolpert-2026-12-22.md), section B).
- Pay is $75,400 to $94,300, which includes the $80,000 floor but tops out under the owner's $100,000 target (as of 2026-12-22; report 066, section D).
- The CLEAR identity check is part of the application (as of 2026-12-22; report 066).
- Interns reported a drug test and a background check, from a sample of three [candidate reports only] (year not visible; Glassdoor summary in section 1).
- No citizenship or clearance wording (as of 2026-12-22; posting).

### Inferences
- Honest framing for the gap: strong SQL, star schemas and data quality, Tableau dashboards, and Power BI study under way. Do not claim DAX experience.
- Remote with flexible hours under Freedom to Work, so no on-site need is stated; the posting's location data names Dayton, Ohio.

### Gaps
- No source on Woolpert's checks before an offer for salaried remote staff, beyond CLEAR.

## Coverage

- Candidate reports counted: Glassdoor 4 interview reports read as one search summary (December 2025 Cloud Infrastructure Engineer; January 2026 EHS role; 1 older report; 1 intern summary from 3 interviews) plus Glassdoor's 22-day average. None is for a BI or data role. Blind 0, Reddit 0, Indeed 0, LeetCode Discuss 0, 1point3acres 0 (not searched: the web search budget ran out). From 2025 or 2026: 2.
- Employer pages: 4 (the posting, the about page, the careers page, the news page), plus Greenhouse's CLEAR pages for candidates (2, vendor pages).
- News and other sources: 7 (GeoWeek News, Mergr x2, the Woolpert Dawood release, the PR Newswire UMC release, Geospatial World, the Dayton Daily News headline), mostly read as search summaries; the DCD Greenbox headline was not read.
- Where intel is sparse: everything about this job's rounds; whether a Power BI test is used; the CEO; the source systems behind the reports.
- Disagreement with the study site: none. The site's Woolpert lines (it runs the Power BI service, with workspaces, deployment pipelines, row-level security and refresh schedules; data validation and reconciliation; measures and calculated columns; refresh schedules) match the posting. The earlier repo note's inferred order (SQL, Power BI and DAX, reconciliation, a report walkthrough) is consistent with this research and is still unconfirmed by any report.
- Missing site topics: Power BI deployment pipelines with Azure DevOps; DAX time intelligence in depth; Fabric parts in the posting; project financial reporting for engineering firms; geospatial basics.
- Topics marked skippable: none.

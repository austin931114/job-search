# Interview Intel: Woolpert, Business Intelligence Developer

**URL:** https://job-boards.greenhouse.io/woolpert/jobs/4541376009
**Legitimacy:** High Confidence
**Report:** [066](../reports/066-woolpert-2026-12-22.md)
**Tracker:** #66, score 3.6/5, status Applied (as of 2026-12-23); applied 2026-12-22 ([16])
**Researched:** 2026-12-23
**Sources:** 8 Glassdoor reviews (interview reports for other roles, read as search summaries, one by title only; none for a BI or data role), 0 Blind posts (not searched), 0 Reddit threads (searched; none returned), 0 LeetCode Discuss posts (searched), 0 1point3acres or other Mandarin posts (searched with "面经"), 0 other candidate reports (Indeed searched; none found), 7 employer pages, 6 news and other (8 candidate reports in all, 2 of them from 2025 or 2026); plus 2 repository files. Blind was not searched.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: Woolpert publishes no hiring steps and no BI or data interview report exists, so the process comes from other roles and the content from the posting.
**Process in one line:** other roles describe an HR or recruiter screen, then the hiring manager, then team members or leaders, about 3 rounds in about 22 days on average; for this job expect the Director of Data Analytics and a technical round on Power BI, SQL and reconciliation (inferred), plus a CLEAR identity check before any offer.
**Study first:** [Power BI](../../site/subject.html?id=powerbi), [Data modeling](../../site/subject.html?id=model), [When two numbers disagree](../../site/subject.html?id=reconcile)
**Biggest risk:** Power BI and DAX are required, and neither is on your CV.

## The 15-minute version (More important)

- What decides it: a Power BI developer (3+ years required) on Snowflake or a similar cloud warehouse who owns the semantic layer and reports for the Data Analytics team: semantic models and DAX, SQL and stored procedures, running the Power BI service (workspaces, deployment pipelines, row-level security, refresh schedules), and numbers that reconcile with Finance (general ledger, budgets, forecasts, project profitability) (as of 2026-12-22; [1]).
- Process: no report exists for a BI role. Other roles describe an HR or recruiter screen, the hiring manager, then team members or leaders, about 3 rounds, about 22 days on average (as of 2026-12-23; [8]) [candidate reports only]. Older engineering and geospatial reports put a general round first and a technical or panel round second (older sources, 2021 and 2023; [9] [10]).
- The one exercise: "The project profitability dashboard does not match the general ledger." Check posting period against work date, journal entries and accruals made by hand, overhead allocation, filters and refresh time; then compare row by row and put a dollar figure on each cause [inferred from JD].
- Biggest gap and answer: Power BI and DAX (required, missing; as of 2026-12-22; [2]). Say: "Power BI is new to me. The model underneath is the part I know: star schemas, a clear grain, one definition per measure, and totals tested against finance. The DAX I would learn first is measures, filter context and CALCULATE, on top of a proper date table." Do not claim DAX you have not written.
- CLEAR: the form says that, if you are selected, a CLEAR identity check is required before any offer (as of 2026-12-23; [1]). Greenhouse's FAQ says CLEAR checks identity only and does not screen, score or influence hiring decisions; it needs a free MyGreenhouse account, a government ID and a selfie, finished within 14 days of the email, or 10 days after you start it (as of 2026-10-30; [7]). Those steps are yours to do.
- Values, by their names: Supportive, Focused, Progressive, Industry Leading, High Performing and Balanced (as of 2026-12-23; [3]).
- Pay and setting: remote in the US, posted at $75,400 to $94,300, so the top is under your usual target (as of 2026-12-23; [1]). If pay comes up, stay inside the range and match the salary you gave on the form (check the tracker note, [16]).
- Why Woolpert: a 1911 architecture, engineering and geospatial firm with 3,500+ staff in 75+ locations (as of 2026-12-23; [3]), No. 36 on ENR's 2026 Top 500 Design Firms under President and CEO Neil Churman (as of 2026-04-24; [12]), and growing by acquisition, from Bluesky and Dawood in 2025 to UMC Architects and B-Global Tech in 2026 ([5] [13] [14] [15]). Many acquired firms mean many source systems, which is why reconciliation and governance sit at the center of this job [inferred].

## Interview steps, in order (More important)

Typical: about 3 rounds; about 22 days on average across Woolpert; one older report took 6 weeks, and a December 2025 referral took 2 weeks (as of 2026-12-23; [8]) [candidate reports only].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | HR or recruiter screen | Phone or video; length not reported | HR or a recruiter | Background, remote work, pay, start date | [8] [candidate reports only] |
| 2 | Hiring manager | Not reported | The Director of Data Analytics, the job's manager | A report you built; work with Finance; one semantic model | [1]; [8] |
| 3 | Technical or team interview | Not reported; a live Power BI build or test: no reports either way | Team members or leaders | DAX, star schema, SQL, row-level security, refresh, reconciliation | [8] [9] [10]; [inferred from JD] |
| 4 | CLEAR identity check | Online, through MyGreenhouse, if you are selected, before any offer; within 14 days of the email, or 10 days after you start it | No interviewer | Identity only | [1] [2] [7] |

Interns reported a drug test and a background check, from a sample of three interviews (year not visible; [8]) [candidate reports only]; whether that applies to salaried remote hires is not stated.

## What each round tests, and how to prepare (More important)

### HR or recruiter screen (More important)
- Reported: a high-level talk with HR first (January 2026, an environmental health and safety role); another candidate was asked whether the job is a stepping stone; follow-ups: not reported (as of 2026-01, the stepping-stone report undated; [8]) [candidate reports only].
- Likely [inferred from JD]: remote work, pay, start date, and your Power BI experience.
- Your angle: if pay comes up, give a number inside the posted range of $75,400 to $94,300 (as of 2026-12-23; [1]) that matches the salary you gave on the form (check the tracker note, [16]); see [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay). Answer the stepping-stone question with what you want to build over a few years: Snowflake and Power BI reporting that Finance and operations trust.

### Hiring manager, Director of Data Analytics (More important)
- Reported for other roles: "Tell me about a recent project completion", and which past experience makes you a fit (Civil Engineer in Training, February 2023); follow-ups: not reported (older source, 2023; [10]) [candidate reports only].
- Likely [inferred from JD]: "Walk me through a report you built end to end." Follow-ups: who used it; how you agreed definitions; how you checked the numbers against finance. "How do you keep one definition of revenue across many reports?"
- Your angle: [Reporting] KPI dashboards for Aden; [Performance] Warehouse performance at Yatta Ops (20% faster warehouse, SQL Server ETL); [Finance] Excel export for a financial modeling platform (verified against a separate recalculation).

### Technical round (More important)
- No reports for a BI role. Woolpert's Africa office asks data analysts about past tools, a SQL total of sales by category, and how they clean raw data, per an aggregator (as of 2026-12-23; [11]); a different office, and not a candidate report.
- Chains to prepare [inferred from JD]:
  - "Measure or calculated column?" Follow-ups: row context versus filter context; why a margin percentage must be a measure; what CALCULATE changes; why calculated columns cost memory.
  - "Year-to-date revenue and the same period last year." Follow-ups: a date table marked as one; a fiscal year that does not start in January; a missing month.
  - "A star schema for project profitability." Follow-ups: the fact grain (hours, costs and billings per project per day or week); dimensions (project, client, employee, office, date); a project manager who changes mid-project; budget by month against actuals by day.
  - "Each office manager sees only their office." Follow-ups: static roles versus a security table with USERPRINCIPALNAME(); testing with "view as"; which workspace roles row-level security does not limit (read Microsoft's page first).
  - "Last night's refresh failed" and "the report takes 30 seconds". Follow-ups: gateway and credentials; a suspended Snowflake warehouse; a column renamed upstream; Performance Analyzer; import versus DirectQuery; aggregation tables.
  - "Move a report from development to production." Follow-ups: deployment pipeline stages; rules that switch the data source per stage; version control for Power BI files; Azure DevOps releases.

### Team or panel (Less important)
- Likely [inferred from JD]: code reviews, sprint planning, documentation under governance standards, supporting report users and guiding newer developers (as of 2026-12-22; [1]).
- Your angle: [Community] Guiding the Aden/Hive open-source project (you reviewed community pull requests and set CI/CD practices).

## Values and the behavioral round (Less important)

Woolpert's about page names and defines six values (as of 2026-12-23; [3]):
- Supportive (respecting, trusting, developing and investing in one another): [Community] Guiding the Aden/Hive open-source project.
- Focused (aligned with the company's mission, vision and strategy, and knowing how you contribute): not in the story bank yet: a week when requests competed, the rule you used and who you told.
- Progressive (joining design excellence with new geospatial services): learning a new tool fast; your Power BI answer belongs here.
- Industry Leading (people who excel in their fields) and High Performing (financial success and meeting yearly and long-term goals): a measured result, such as [Automation] Validation automation at Stampin' Up! (validation time cut 50%) or the 20% warehouse gain.
- Balanced (weighing short- and long-term effects on clients, staff and company results): a trade-off you made between cost and quality, such as [Cost] Prompt caching at Proptimal (prompt tokens cut 69% per agent turn).

The careers page offers Freedom to Work (staff choose where they work) and the Principal Program (staff who lead and innovate can own shares) (as of 2026-12-23; [4]). The posting adds Great Place to Work certification and flexible paid time off (as of 2026-12-22; [1]). One older candidate found some interviewers condescending and the firm behind the times (year not visible; [8]) [candidate reports only]. No report lists Woolpert's behavioral questions.

## Company facts (Less important; the first three bullets More important)

- (More important) What it is: an architecture, engineering, geospatial, data and technology, and planning and consulting firm serving aviation, cities, corporate and institutional clients, data centers and advanced manufacturing, defense, healthcare, maritime, national governments, surface transportation, and water, energy and resources; founded 1911 (as of 2026-12-23; [3]). The posting's location data names Dayton, Ohio (as of 2026-12-22; [1]).
- (More important) The team: Data Analytics, under the Director of Data Analytics. The job owns the semantic layer and reports, takes curated data from Data Engineering, and turns needs from BI analysts and business users into reports, at mid-level with moderate supervision (as of 2026-12-22; [1]).
- (More important) Leaders and growth: Neil Churman, president since early 2024, became CEO on 2025-01-23 (as of 2025-01-23; [6]) and is still President and CEO (as of 2026-12-23; [12] [17]). Acquisitions: Bluesky International, the UK's largest aerial survey firm (aerial images, lidar, 3D mapping), on 2025-05-13 ([13]); Dawood Engineering of Harrisburg, Pennsylvania, on 2025-07-22 ([14]); UMC Architects of the UK on 2026-04-21 ([15]); B-Global Tech, for data centers, on 2026-11-17, which on 2026-12-10 was hired for an independent design review of a modular AI data center for Hitachi (as of 2026-12-23; [5]).
- Work authorization: Woolpert does not sponsor visas, and applicants must already be allowed to work (as of 2026-12-23; [1] [2]).

## Five questions to ask (More important)

1. "Who uses these reports most today, project managers, Finance, executives or clients, and which report matters most to them?" ([1])
2. "Is the stack Snowflake plus Power BI today, and how far along is any move to Microsoft Fabric?" ([1])
3. "When a project profitability report and the general ledger disagree, which system wins, and who signs off on the fix?" ([1])
4. "How is data from recent acquisitions such as Bluesky, Dawood, UMC and B-Global Tech brought into reporting: one shared model, separate workspaces, or still separate systems?" ([5] [13] [14] [15])
5. "How do sprints, code reviews and deployment pipelines work here, and is Azure DevOps used to release Power BI changes?" ([1])

## Site topics to study for this job (More important)

Study sheet for the job family: [Analytics engineer or BI engineer](../../site/prepare.html?job=analytics-eng); [Data analyst](../../site/prepare.html?job=data-analyst) is the second choice.

- More important: [Power BI](../../site/subject.html?id=powerbi) `powerbi`: DAX, Power Query, semantic models, row-level security, the service; required and missing; how Power BI content moves from development to production, with a rule per stage for the data source, and from Azure DevOps through the REST APIs or the Power BI automation tools extension ([18]).
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: how to talk about Power BI honestly.
- More important: [Data modeling](../../site/subject.html?id=model) `model`: star schemas, hierarchies and grain; project profitability.
- More important: [SQL](../../site/subject.html?id=sql) `sql` and [SQL follow-ups: broken queries, speed and self joins](../../site/subject.html?id=sql-more) `sql-more`: queries and stored procedures.
- More important: [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile` and [Data quality and event tracking](../../site/subject.html?id=quality) `quality`: reports against the ledger; validation duties.
- More important: [Warehouses and Snowflake: speed, cost and sharing](../../site/subject.html?id=warehouse) `warehouse` (Snowflake) and [Improve a dashboard](../../site/subject.html?id=dash) `dash`.
- More important: [When the questions go deeper than you know](../../site/subject.html?id=limit) `limit`: DAX questions past what you know.
- More important: [Analytics and BI interviews, round by round](../../site/subject.html?id=rounds-data) `rounds-data`, [Walk me through your project](../../site/subject.html?id=project) `project`, [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`, [The recruiter call: tell me about yourself](../../site/subject.html?id=recruiter) `recruiter` and [Why this job, why them, and why you?](../../site/subject.html?id=why) `why`.
- More important: [Construction and engineering](../../site/subject.html?id=ind-build) `ind-build`: the guide's Woolpert line, its data center growth through B-Global Tech, and what backlog and margins mean for builders, for "What do you know about our industry?" (added to the site 2026-12-23).
- More important: [Employer market: Woolpert](../../site/subject.html?id=market-woolpert) `market-woolpert`: how a design and mapping firm wins and bills work, staff utilization and the net multiplier, and the mapping words (lidar, map layers, coordinate systems, Esri).
- More important: [Slow queries, plans and indexes](../../site/subject.html?id=db-slow) `db-slow`, [Excel](../../site/subject.html?id=excel) `excel`, [Azure operations](../../site/subject.html?id=azure) `azure`, [Pipelines: build, test, release](../../site/subject.html?id=pipeline) `pipeline`, [Git](../../site/subject.html?id=git) `git`, [Explain it in plain words, and train a customer](../../site/subject.html?id=explain) `explain` and [Write to a customer: first reply, updates, handover](../../site/subject.html?id=reply) `reply`: fast queries, Excel, Azure Data Factory, CI/CD and version control, work with business stakeholders, and documentation are all named in the posting.
- Less important: [Metric definitions and SaaS numbers](../../site/subject.html?id=metrics) `metrics`, [Tableau, Looker and other BI tools](../../site/subject.html?id=looker) `looker` (named only as an alternative to Power BI), [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome`, [Online tests](../../site/subject.html?id=tests) `tests` (a Power BI test is possible; no reports either way), [From the offer to your first day](../../site/subject.html?id=hire-checks) `hire-checks` (CLEAR and any background check), [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay` and [Your questions at the end, and the follow-up](../../site/subject.html?id=questions) `questions`.
- Less important: [Technical basics for TPM interviews](../../site/subject.html?id=pm-techbasics) `pm-techbasics`: only its data governance part fits: an owner, a catalog entry and checks before a new source goes live, and one line on lineage.
- Can skip: none; no source shows a round that leaves out a posting topic.

Missing from the site:
- Microsoft Fabric parts named in the posting beyond OneLake, lakehouses and Direct Lake: Data Warehouse, Dataflows Gen2, Notebooks.
- Data governance standards applied to Power BI: owners, certified semantic models, sensitivity labels and who may publish. Named in the posting; the site covers row-level security.

## Gaps and how to answer them (Less important)

- Power BI and DAX (required, missing; as of 2026-12-22; [2]): the 15-minute answer, then study measures, filter context, CALCULATE, date tables and row-level security on the Power BI page.
- Row-level security and finance reporting (partial; as of 2026-12-22; [2]): "I have limited what each user sees with filtered views and roles in SQL; in Power BI the same rule lives in a role on the model." For finance, use the Excel export story, where every number traced to a formula.
- A data or BI certification, such as Power BI Data Analyst Associate (exam PL-300), and Microsoft Fabric (preferred, missing; as of 2026-12-23; [1]): say you do not hold them yet; do not claim them.

## Sources (Can skip)

1. Woolpert on Greenhouse, "Business Intelligence Developer", https://job-boards.greenhouse.io/woolpert/jobs/4541376009, read 2026-12-22, and again 2026-12-23 through Greenhouse's public API: still open, text, pay and form unchanged ([saved copy](../jds/066-2026-12-22_woolpert_business-intelligence-developer.md)). employer page
2. Evaluation report 066, [../reports/066-woolpert-2026-12-22.md](../reports/066-woolpert-2026-12-22.md), 2026-12-22 (form steps, CV match). repository file
3. Woolpert, About, https://woolpert.com/about/, accessed 2026-12-23. employer page
4. Woolpert, Careers, https://woolpert.com/careers/, accessed 2026-12-23. employer page
5. Woolpert, News, https://woolpert.com/news/, accessed 2026-12-23 (titles read). employer page
6. Woolpert, Woolpert appoints Neil Churman as chief executive officer, https://woolpert.com/news/woolpert-appoints-neil-churman-as-chief-executive-officer/, 2025-01-23. employer page
7. Greenhouse, CLEAR FAQ for candidates, https://support.greenhouse.io/hc/en-us/articles/40497797083419-CLEAR-FAQ-for-candidates, updated 2026-10-30; partnership announced June 2025 at https://www.greenhouse.com/uk/newsroom/greenhouse-and-clear-announce-partnership-to-enable-candidate-verification. other
8. Glassdoor, Woolpert interview reviews (December 2025 cloud engineer; January 2026 EHS role; an older 6-week process; interns; a stepping-stone question; 22-day average), https://www.glassdoor.co.uk/Interview/Woolpert-Interview-E260096-RVW101888582.htm, with RVW102810113 and RVW25502073, search summaries, 2026-12-23. candidate reports
9. Glassdoor, review RVW42034748 (Geospatial Analyst, February 2021), https://www.glassdoor.com/Interview/Woolpert-Interview-E260096-RVW42034748.htm, older source, search summary. candidate report
10. Glassdoor, Woolpert Civil Engineer in Training interviews (February 2023), https://www.glassdoor.ca/Interview/Woolpert-Civil-Engineer-In-Training-Interview-Questions-EI_IE260096.0,8_KO9,35.htm, older source, search summary. candidate report
11. Dataford, Woolpert Africa Data Analyst guide (aggregator, a different office), https://dataford.io/interview-guides/woolpert-africa/data-analyst, search summary, 2026-12-23. other
12. Amerisurv, Woolpert on ENR's 2026 Top 500 Design Firms, https://amerisurv.com/?p=24647, 2026-04-24. news
13. GeoWeek News, Woolpert acquires Bluesky International, https://www.geoweeknews.com/articles/woolpert-acquires-bluesky-international/, 2025-05-13. news
14. Woolpert, Woolpert acquires Dawood, https://woolpert.com/news/woolpert-acquires-dawood-award-winning-pennsylvania-based-infrastructure-and-geospatial-firm/, 2025-07-22. employer page
15. PR Newswire, Woolpert acquires UMC Architects, https://tools.prnewswire.com/en-us/live/20813/release/20260421EN38614, 2026-04-21, search summary. news
16. Tracker row #66, [../data/applications.md](../data/applications.md), accessed 2026-12-23. repository file
17. Woolpert, Leadership, https://woolpert.com/about/leadership/, accessed 2026-12-23. employer page
18. Microsoft Learn, Automate your deployment pipeline with Fabric APIs, https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/pipeline-automation, read 2026-12-23. other

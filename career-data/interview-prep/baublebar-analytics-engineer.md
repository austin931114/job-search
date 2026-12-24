# Interview Intel: BaubleBar, Analytics Engineer - Remote

**URL:** https://boards.greenhouse.io/baublebar/jobs/8303479
**Legitimacy:** High Confidence (employer's Greenhouse board, posted pay), but the posting is two months old: first published 2026-10-20 and still live on 2026-12-23, so the seat may be close to filled ([2] [12]).
**Report:** [061](../reports/061-baublebar-2026-12-21.md)
**Tracker:** #61, score 4.1/5, status Applied (as of 2026-12-23); applied 2026-12-22 in the owner-approved "Top 10 tonight" batch from the 2026-12-21 list
**Researched:** 2026-12-23
**Sources:** 3 Glassdoor reviews (read as search summaries, none read in full; all for non-data roles, 2 older and 1 undated), 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts (searched 2026-12-23; none found, and these sites refuse direct reads), 0 other candidate reports, 3 employer pages (a careers page returned an error), 8 news and other (1 news article, 2 interview statistics pages, 1 employee ratings page, 2 company profiles, 1 job site, 1 prep site seen as a search summary), plus the local evaluation report (3 candidate reports in all, 0 of them for a data role or dated 2025 or 2026)
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech
**Evidence strength:** Weak: no candidate report exists for an analytics or data role at BaubleBar in English or Mandarin, the posting prints no steps, BaubleBar publishes no hiring page, and the three reports seen are summaries for other roles.
**Process in one line:** not published (the posting prints no steps); company-wide reports suggest an HR or recruiter phone screen, then one-on-one interviews [candidate reports only]; a hiring manager round with analytics leadership and some SQL test are likely (inferred); about a week to 25 days across all roles on Indeed and Glassdoor [candidate reports only].
**Study first:** [SQL](../../site/subject.html?id=sql), [Data modeling](../../site/subject.html?id=model), [When two numbers disagree](../../site/subject.html?id=reconcile)
**Biggest risk:** the posting has been open since 2026-10-20, so the seat may fill before a loop starts, and it puts SQL first, so a SQL test on grain and duplicates is likely [inferred from JD]; at the first call ask where the process stands and whether there is a SQL test, and practice timed window-function and deduplication queries now.

## The 15-minute version (More important)

- What decides this loop [inferred from JD]: SQL. The posting names excellent SQL as the most important technical qualification and asks you to reason about grain, relationships, cardinality, duplication, nulls and unexpected results (as of 2026-10-20; [1]). Practice deduplication with window functions and a fact table at the right grain (orders, order lines, wholesale shipments, returns), and say out loud what one row means [inferred from JD].
- Whether there is a SQL test or a take-home: not reported; no source says. Ask the recruiter for the steps, and whether there is a SQL test or take-home, how long it is, in which tool, and whether AI help is allowed. The evaluation report expects a live SQL exercise; that is the evaluator's guess, not a reported step ([12]).
- Biggest gap: dbt, Snowflake, Fivetran and Power BI are not in cv.md, and the posting says the exact stack is not required ([1] [12]). Honest answer: "I have not used dbt or Snowflake in a job. I built the same layers with Spark ETL into Azure Synapse, SQL Server and BigQuery, with Great Expectations checks; here is how dbt models, tests and refs map onto that work."
- Why BaubleBar: Glossy reported that the collegiate line grew from 12 schools to 25 with collegiate revenue up more than 50% for the year to date, that the collegiate business splits about evenly between BaubleBar's own channels and wholesale (300+ wholesale doors), and that a July 2026 rebuild of parts of the site backend added analytics on how customers discover collections and what they buy together (as of 2026-08-20; [4]). That means new event data and new wholesale partners, the source-to-report work this posting describes [inferred from [4] and [1]]. Corrected on 2026-12-23 (review): the even split and the 300+ doors describe the collegiate business only, not all of BaubleBar's sales ([4]).
- Where the evidence is thin: no data-role report in two searches, in English or Mandarin ([16]), and no BaubleBar hiring page ([15]); company-wide statistics only, seen in search snippets ([5] [7]); the steps below are inferred from the posting, and the recruiter call is the only way to learn whether there is a SQL test or a take-home [inferred]. The posting is two months old, so the process may be late or near its end [inferred from [2]].

## Interview steps, in order (More important)

Typical: not reported for data roles. Company-wide statistics, unverified, seen in a search snippet: Glassdoor counts 54 interviews, about 25 days on average, with a one-on-one interview the most common stage and a phone interview next ([5]); Indeed counts 12 interviews, medium difficulty, a favorable experience, about a week ([7]) (as of 2026) [candidate reports only]. Both sites refused direct reads on 2026-12-23, so these figures could not be checked again. One job site shows a modeled four-stage, 14-day process but says it has no verified reports for BaubleBar, so it is not evidence ([11]). An Assistant Designer report, date not shown, says the process took about 4 weeks, which fits the Glassdoor average [candidate reports only] ([13]). A prep site says its BaubleBar guide is built from 59 reports but lists only Software Engineer and UX/UI Designer roles; its dates conflict and it could not be opened, so it is not evidence for this role ([14]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter or HR phone screen | Phone, in older reports for other roles [candidate reports only, 2023 and earlier]; length not reported | HR or a recruiter | not reported; likely pay, core hours, why BaubleBar [inferred from JD] | [6] candidate reports, older, other roles |
| 2 | Online test | not reported | not reported | not reported | none found |
| 3 | Hiring manager and technical interviews | One-on-one is the most common stage company-wide (unverified) [candidate reports only, 2026 statistics]; format not reported | Likely analytics leadership, whom the role works closely with [inferred from JD] | SQL, data modeling, data quality, Git [inferred from JD] | [1] employer page; [5] statistics |
| 4 | SQL exercise or take-home | not reported; ask the recruiter | not reported | not reported | none found |
| 5 | Final round | not reported for data roles | Older reports for other roles met the co-founders, the COO and the CTO [candidate reports only, 2023 and earlier] | not reported | [6] candidate reports |

- The older Glassdoor reports describe an HR phone screen, then in-person rounds; a 2023 New York design candidate got a sample project instead of a formal interview [candidate reports only, 2023 source] ([6]). None of this is for a data role, and this role is remote ([1]).

## What each round tests, and how to prepare (More important)

### Recruiter or HR screen (Less important)
- What they probe: not reported. The application form asked for a target salary and whether you can work core hours of 9:00 am to 6:00 pm Eastern ([1] [12]). Likely: why BaubleBar, the remote setup, pay [inferred from JD].
- Follow-up depth: none found (no data-role report in two searches).
- What a strong answer shows: for pay, give the same number you gave on the form (see `private/career-profile/pay-answers-by-employer.md`, which is not in git); the posted starting range is $105,000 to $115,000 ([1]). Then ask for the steps and whether there is a SQL test or a take-home.

### SQL and data modeling (More important)
- What they probe [inferred from JD]: joins, CTEs, aggregations, window functions, conditional logic and multi-step transformations; grain, relationships, cardinality, duplication, nulls and unexpected results; staging, intermediate, dimensional, fact and reporting layers; refactoring models as needs change (as of 2026-10-20; [1]).
- Likely questions [inferred from JD]:
  - Remove duplicate orders and keep the latest version of each one with a window function.
  - Design a fact table for order lines and wholesale shipments. What does one row mean?
  - A join doubled a revenue total. Why, and how do you prove it?
  - A product's price or category changes. How do you keep history (a slowly changing dimension)?
- Follow-up depth: none found (no data-role report in two searches).
- What a strong answer shows:
  - The grain said first and the total checked at the end.
  - Warehouse work with a number: data warehouse performance up 20% and automated ETL for SQL Server at Yatta Ops (cv.md).
  - Modeling a messy source into one clean form: the normalized CVE database in BigQuery at CrowdStrike (cv.md).

### Data quality, Git and AI-ready data (More important)
- What they probe [inferred from JD]: data-quality tests and documentation; discrepancies between reports and source systems; tracing data through source, transformation and reporting layers; failed transformations and scheduled jobs; lasting fixes instead of manual workarounds; Git branches, commits, pull requests, reviews and deployment; checking upstream and downstream dependencies before changing a model; metadata, descriptions and semantic context for Snowflake Cortex AI ([1]).
- Likely questions [inferred from JD]:
  - A Power BI total does not match NetSuite or Shopify. How do you find the cause?
  - How do you change a model that other models and reports depend on?
  - What would you add to a table so that an AI tool answers questions about it correctly?
- Follow-up depth: none found (no data-role report in two searches).
- What a strong answer shows:
  - Checks that run on every load: parallel validation scripts and Great Expectations checks that cut validation time 50% at Stampin' Up! (cv.md; [12]).
  - A trace to the root cause: the lost-rows fix, 40 of 301 rows read at first, then all 301 (cv.md; [12]).
  - Code review habits: pull request reviews and CI/CD practices on an 11,000+ star open-source project (cv.md; [12]).

### Final or leader round (More important)
- Tagged More important on 2026-12-23 (it was Less important): the round is not reported for data roles, but the posting names its likely topic, business partnership on shared metric definitions (no reports either way).
- What it asks: not reported for data roles. Older reports for other roles describe in-person rounds, sometimes with the co-founders, the COO and the CTO [candidate reports only, 2023 and earlier] ([6]).
- Likely focus [inferred from JD]: business partnership, meaning consistent metric definitions across E-Commerce, Wholesale, Merchandising, Marketing, Supply Chain, Operations and Finance ([1]).
- Follow-up depth: none found (no data-role report in two searches).
- What a strong answer shows: a short "why us" built on the collegiate and wholesale growth ([4]), and one example of turning a business question into a data structure.

## Values and the behavioral round (Less important)

- Stated values: no named values page found. The posting calls the brand's outlook "unabashedly optimistic" ([1]); the About page tagline is "Wear Your Story" (as of 2026-12-23; [3]). Other BaubleBar postings say the business values teamwork, efficiency and fun (as of 2026-12-23; [2]).
- Traits this posting asks for: strong attention to detail and commitment to data accuracy; curiosity about how business processes create data; learning new tools and domains quickly; breaking complex problems into logical, testable steps ([1]).
- Style of the behavioral round: not reported.
- Employee ratings, not interview reports: Comparably shows a culture score of 2.5 of 5 from 11 employees, who called the pace extremely fast and were unhappy with pay ([8]); Glassdoor rates career opportunities 3.2 of 5 from 101 reviews (as of 2026-12; [5]).
- Stories to have ready:
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: tracing a wrong number to its cause.
  - [Performance] Warehouse performance at Yatta Ops: SQL and warehouse work, with the 20%.
  - [Automation] Validation automation at Stampin' Up!: tests that replaced manual checks.
  - [Standards] Normalized CVE database at CrowdStrike: modeling a messy source.
  - [Reporting] KPI dashboards for Aden: reports built on your own pipelines.

## Company facts (Less important; first three bullets More important)

- (More important) What it sells: accessories sold direct to consumers and at 8,500+ retail stores worldwide; founded in 2010 per the posting (two other sources say 2011) ([1] [10]). Lines include SUGARFIX, a line made for every budget and sold at all Target stores; a Fan Shop with licenses such as Disney, NFL, MLB and college teams; and a first kids' store, BaubleBar Bead Factory at FAO Schwarz (as of 2026-12-23; [3]).
- (More important) The team: the Data Analytics team, working closely with analytics leadership; an early-to-mid-career seat asking about 2 to 4 years; it supports BI and self-service analytics on Fivetran, dbt, GitHub, Snowflake and Power BI (as of 2026-10-20; [1]).
- (More important) Growth: the collegiate line launched in February 2025 with 12 schools and now has 25; it sells through 300+ wholesale doors, including campus bookstores, Fanatics, Dick's Sporting Goods and Rally House; 30+ retail locations added in 2026; 18+ months of collegiate data; an affiliate network of about 5,000 people; licensing with Disney since 2020 (as of 2026-08-20; [4]).
- Ownership: co-founders Daniella Yacobovsky and Amy Jain; privately held, and it declined to share current revenue ([4]); about $38.8M of funding from Accel, Burch Creative Capital and Greycroft, per one aggregator ([9]).
- Hiring: 14 open roles on 2026-12-23, three of them remote (this one, an Assistant Controller and a Senior Merchandising Planner); the other 11 are in New York City, 5 of them labeled hybrid and 6 labeled only NYC (as of 2026-12-23; [2]). Corrected on 2026-12-23 (review): the card said two remote roles, but the Senior Merchandising Planner posting is remote too ([2]).
- 2025 and 2026 news on tariffs, layoffs, funding or leadership changes: none found (as of 2026-12-23).

## Five questions to ask (More important)

1. Glossy reported that you rebuilt parts of the site backend in July with new analytics on discovery and baskets. Does that event data land in Snowflake through Fivetran, and does this team model it? [the July rebuild, [4]; the stack, [1]]
2. Collegiate sales are about half wholesale, through 300+ doors. Do retail partners send sell-through data, and how is it modeled next to Shopify orders? [the wholesale split, [4]; helpful platforms, [1]]
3. The posting mentions metadata for Snowflake Cortex AI. Which Cortex feature do you use, and who asks it questions today? [the AI-ready data duty, [1]]
4. Across E-Commerce, Wholesale and Finance, which metric is hardest to keep consistent right now? [consistent metric definitions, [1]]
5. For the recruiter: what are the steps, and is there a SQL test or a take-home? How long is it, in which tool, and may I use AI help? [no source reports the steps, [1] [12]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Analytics engineer or BI engineer](../../site/prepare.html?job=analytics-eng)

No report covers this role, so the tags follow the job description: a subject the posting names is More important, any other is Less important (no reports either way).

In order of importance:
- More important: [SQL](../../site/subject.html?id=sql) `sql` and [SQL follow-ups: broken queries, speed and self joins](../../site/subject.html?id=sql-more) `sql-more`: the posting's most important skill, with grain and duplication named.
- More important: [Data modeling](../../site/subject.html?id=model) `model`: staging to reporting layers; its topics include a retail sales star and a daily inventory snapshot.
- More important: [Retail item data, EDI and sell-through](../../site/subject.html?id=ind-retail) `ind-retail`: the posting lists NetSuite, Shopify and Klaviyo data as helpful: what one row means in each, sell-through, and joining them without double counting.
- More important: [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`: discrepancies between reports and source systems.
- More important: [Data quality](../../site/subject.html?id=quality) `quality`: tests and documentation are a listed duty.
- More important: [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes) `pipes`: the posting names failed transformations and scheduled jobs.
- More important: [Integration platforms: iPaaS, managed ELT and system flows](../../site/subject.html?id=ipaas) `ipaas`: Fivetran is in the stack; it covers managed ELT into Snowflake: connectors, initial and incremental syncs, sync frequency, schema changes, deleted rows and a full reload.
- More important: [Read and repair code you did not write](../../site/subject.html?id=code-read) `code-read`: the posting asks you to refactor existing SQL and models and troubleshoot failed transformations.
- More important: [Git](../../site/subject.html?id=git) `git`: practical Git is a required qualification, and branches, pull requests and reviews are a listed duty.
- More important: [dbt](../../site/subject.html?id=dbt) `dbt`: in the stack and the team's standards, and not in cv.md.
- More important: [Warehouses: speed and cost](../../site/subject.html?id=warehouse) `warehouse`: Snowflake is the warehouse in the stack.
- More important: [Metric definitions and SaaS numbers](../../site/subject.html?id=metrics) `metrics`: the posting asks for consistent definitions of key business metrics across seven teams.
- More important: [Data for AI tools, and AI-written SQL](../../site/subject.html?id=aidata) `aidata`: the posting asks for metadata and semantic context for Snowflake Cortex AI.
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: dbt, Snowflake, Fivetran and Power BI are not in cv.md, and the posting says the exact stack is not required.
- More important: [Power BI](../../site/subject.html?id=powerbi) `powerbi`: Power BI is the BI tool in the stack.
- More important: [Analytics and BI interviews, round by round](../../site/subject.html?id=rounds-data) `rounds-data`: what these rounds usually ask, since BaubleBar prints no steps.
- More important: [Connect two systems](../../site/subject.html?id=design-connect) `design-connect`: its topic on files and SFTP covers nightly file feeds, which the posting lists as helpful.
- More important: [Payment networks](../../site/subject.html?id=payments) `payments`: read its deeper part, Ecommerce basics (an order from cart to refund, conversion rate, average order value); the posting lists e-commerce data and Shopify as helpful.
- More important: [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api) `api`: APIs are on the posting's helpful list.
- More important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: Python and semi-structured data are on the posting's helpful list.
- Less important: [The hiring manager screen](../../site/subject.html?id=hire-manager) `hire-manager`: the role works closely with analytics leadership, so a hiring manager round is likely; walk through one modeling project in depth (no reports either way; added 2026-12-23, review).
- Less important: [Business cases: why did this number move?](../../site/subject.html?id=bizcase) `bizcase`: for business partners who ask why a number changed.
- Less important: [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome`: only if the recruiter names a take-home.
- Less important: [Before any online test: the rules, the setup and the pace](../../site/subject.html?id=oa-start) `oa-start`: if the recruiter names a timed SQL test, ask which one it is, how long, and whether AI help is allowed (no reports either way; added 2026-12-23, review).
- Less important: [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit`: the report reads the seat as a little junior for you; have a true reason this seat fits.
- Less important: [Other BI tools: Domo, Hex, Sigma and ThoughtSpot](../../site/subject.html?id=bi-other) `bi-other`: Sigma is one of the example tools in the posting; Power BI is the one in the stack.

Missing from the site: none.

## Gaps and how to answer them (Less important)

- dbt, Snowflake, Fivetran and Power BI (missing, but not required; [12]): say so plainly, show you know what each does, and point to the same layers in your Spark, Synapse, SQL Server and BigQuery work. Tableau and dashboards are in cv.md instead of Power BI.
- Retail, e-commerce and supply chain data (partial; [12]): your M.Eng. in Industrial Engineering and Operations Research, but no retail data job in cv.md. Say that, and show curiosity about how orders, shipments and returns create data.
- A likely SQL test (risk in the report; [12]): practice timed SQL with window functions and deduplication; say the grain first.
- A two-month-old posting (risk in the report; [12]): ask where the process stands at the first call.
- Level: the report reads the seat as a little junior for you, which helps your odds; lead with SQL, modeling and data quality, and keep AI work to one or two lines tied to the Cortex metadata duty ([12]).

## Sources (Can skip)

1. BaubleBar, "Analytics Engineer - Remote", Greenhouse, https://boards.greenhouse.io/baublebar/jobs/8303479, first published 2026-10-20, read 2026-12-23 (saved in career-data/jds/). Employer page.
2. BaubleBar, Greenhouse board API with posting text (14 jobs), https://boards-api.greenhouse.io/v1/boards/baublebar/jobs?content=true, read 2026-12-23. Employer page.
3. BaubleBar, About Us, https://www.baublebar.com/pages/about-us, read 2026-12-23. Employer page.
4. Glossy, "How BaubleBar is turning college fandom into a year-round growth engine", https://www.glossy.co/fashion/fashion-brands-college-fandom-baublebar-collegiate/, 2026-08-20, read 2026-12-23. News.
5. Glassdoor, BaubleBar interviews, https://www.glassdoor.com/Interview/BaubleBar-Interview-Questions-E760268.htm, 2026, read as a search summary 2026-12-23. Statistics and employee ratings.
6. Glassdoor, BaubleBar interviews in New York City, https://www.glassdoor.com/Interview/BaubleBar-New-York-City-Interview-Questions-EI_IE760268.0,9_IL.10,23_IM615.htm, 2023 and earlier, read as search summaries 2026-12-23. Candidate reports.
7. Indeed, BaubleBar interviews, https://www.indeed.com/cmp/Baublebar/interviews, 2026, read as a search summary 2026-12-23. Statistics.
8. Comparably, BaubleBar culture, https://www.comparably.com/uk-UK/companies/baublebar, undated, read as a search summary 2026-12-23. Employee ratings.
9. Tracxn, BaubleBar profile, https://tracxn.com/d/companies/baublebar/__IYGDyJUz9sE3Ag684vUQgBSkL41_Q5mxwjoj31ElK0I, 2026, read as a search summary 2026-12-23. Company profile.
10. Crunchbase, Daniella Yacobovsky (co-founder), https://www.crunchbase.com/person/daniella-yacobovsky, undated, read as a search summary 2026-12-23; founding year 2011 per two other sources in the same search. Company profile.
11. The Anti-Job Board, BaubleBar, https://www.theantijobboard.com/startups/companies/baublebar, 2026-09, read as a search summary 2026-12-23 (a modeled process, no verified reports). Job site.
12. Local: career-data/reports/061-baublebar-2026-12-21.md (2026-12-21), read 2026-12-23. Local file.
13. Glassdoor, BaubleBar interview review RVW101409197 (Assistant Designer), https://www.glassdoor.co.in/Interview/BaubleBar-Interview-E760268-RVW101409197.htm, date not shown, read as a search summary 2026-12-23. Candidate report.
14. Dataford, BaubleBar company guide (a prep site that retells candidate reports), https://dataford.io/interview-guides/baublebar, date not shown, read as a search summary 2026-12-23; direct reads were refused (HTTP 429) twice. Prep site, unverified.
15. BaubleBar, careers URL, https://www.baublebar.com/pages/careers, returned HTTP 404 on 2026-12-23. Employer page (error).
16. Mandarin search results, 2026-12-23, about other companies, for example https://www.1point3acres.com/bbs/thread-566321-1-1.html and https://juejin.cn/post/7146151385707315213, read as search summaries. No BaubleBar post found.

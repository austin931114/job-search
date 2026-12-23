# Interview Intel: Onebrief, Business Intelligence Analyst

**URL:** https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f
**Legitimacy:** High Confidence
**Report:** [078](../reports/078-onebrief-2026-12-22.md)
**Tracker:** #78, score 3.7/5, status Applied (as of 2026-12-23); applied 2026-12-22 ([25])
**Researched:** 2026-12-23
**Sources:** 8 Glassdoor reviews (interview reports for engineering or unnamed roles, read as search summaries; 2 may repeat others), 0 Blind posts (searched; the company page returned 404), 0 Reddit threads (searched; none returned), 0 LeetCode Discuss posts (searched), 0 1point3acres or other Mandarin posts (searched with "面经"), 1 other candidate report (Jointaro, May 2025, probably the same person as one Glassdoor report), 4 employer pages, 15 news and other (about 9 candidate reports in all, at least 3 of them from 2025 or 2026); plus 2 repository files. Indeed was not searched. No report covers a BI, data or business role at Onebrief.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: Onebrief publishes no hiring steps, and every candidate report is for an engineering role, so the rounds for this job come from the posting.
**Process in one line:** engineers report a recruiter call on role and pay, sometimes a first call on fit, then live coding in CoderPad; for this job expect a recruiter screen, the Business Operations hiring manager, a SQL or data exercise, and talks with partner teams, about 4 to 5 rounds (inferred; time to offer not reported).
**Study first:** [SQL](../../site/subject.html?id=sql), [Metric definitions and SaaS numbers](../../site/subject.html?id=metrics), [Data for AI tools, and AI-written SQL](../../site/subject.html?id=aidata)
**Biggest risk:** no report says what the technical step for this job is, and the only Onebrief reports describe live CoderPad coding that included algorithm questions, so ask the recruiter before you study anything else.

## The 15-minute version (More important)

- What decides it: whether you can own a company-wide metrics catalog in which every number traces to its source: SQL that others can review, bad data caught before leaders see it, SaaS and finance metrics that match the finance reports, and AI-written SQL that you check against the data. The six-month goals are a versioned catalog with a pipeline map, no conflicting definitions, and automated checks (as of 2026-12-22; [1]).
- The process for this job is unknown. Engineering candidates had a recruiter call on the role and pay, then live coding in CoderPad; one first round was mostly a check of personality fit (as of 2026-12-23; [7] [8]) [candidate reports only]. Ask the recruiter what the technical step is and whether AI assistants are allowed in it, because the job itself expects them ([1]).
- The one exercise: 45 minutes of SQL in a plain editor. Write monthly active users per customer organization with the change from last month (a CTE and a window function), then debug a query whose totals are too high (a join that repeats rows), then say how you would check an AI-written version against raw row counts [inferred from JD].
- Biggest gap: ARR, retention and unit economics are required, and your CV shows no SaaS metrics work (as of 2026-12-22; [1] [2]). Say: "I have not owned SaaS finance metrics. I build numbers from source tables and tie them to an independent total, as with the Excel export I verified against a separate recalculation engine. For a contract business I would define ARR from contract dates first and reconcile it to what Finance books."
- Clearance: only preferred. There is no citizenship line, and the form notes that not all roles need a clearance (as of 2026-12-22; [1] [2]). You are a U.S. person under the export rules, but you cannot hold a clearance (as of 2026-12-23; [20] [23]), so answer the clearance question with a plain no. Postings that say "U.S. citizen required" or need a clearance stay closed to you.
- Why Onebrief: the Army chose its planning software for Next Generation Command and Control (NGC2) work in 2026, after a $200 million Series D at a $2.15 billion valuation and the purchase of the simulation startup Battle Road Digital in January (as of 2026-10-20; [12] [13]). Fast growth plus an acquisition is why teams count "active user" and "ARR" in different ways, which this job exists to fix [inferred].
- Work setting: all-remote, with company-wide meetings, all-hands and team offsites, and office use optional (as of 2025-12-09; [5]). No schedule for in-person events is published, so ask how often the company meets.

## Interview steps, in order (More important)

Typical [inferred from JD]: about 4 to 5 rounds; time to offer for business roles is not reported. One engineering candidate was rejected at the coding step after about a week (as of 2026-12-23; [7]) [candidate reports only]. A 2022 report of a meeting with the CEO, then a 90-minute technical interview with the CTO of that time, is history: the company was far smaller, and a new CTO joined in February 2026 (older source, 2022; [7] [17]). A prep site that describes an opening online test of 2 or 3 coding problems cites no candidate, so it is not used ([24]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter call | Phone or video; length not reported | Recruiter | The role and pay; for you also remote work and the clearance question | Engineering reports [7] [candidate reports only]; the form's clearance question [2] |
| 2 | Fit call (some loops) | Video; length not reported | Not reported | Personality fit; situational questions | [8] [9] [candidate reports only] |
| 3 | Technical step | Engineers: live coding in CoderPad. This job: not reported; live SQL or a take-home, no reports either way | Not reported | For this job: SQL, data quality and metrics [inferred from JD] | [7] [10]; [1] |
| 4 | Hiring manager | Not reported | Business Operations, the job's department | Your plan for the metrics catalog; scoping vague questions | [inferred from JD] [1] |
| 5 | Partner-team talks | Not reported | Product, Engineering, Finance, Customer Relations or Sales, the posting's partners | ARR and retention definitions; pricing and packaging analysis | [inferred from JD] [1] |

## What each round tests, and how to prepare (More important)

### Recruiter call (More important)
- What they probe: the role and your pay expectations (as of 2026-12-23; [7]) [candidate reports only].
- Reported (2 engineering reports, 2025 or 2026): the role and pay; your experience with testing; follow-ups: not reported ([7] [9]) [candidate reports only].
- Likely [inferred from JD]: Why defense software? Do you hold an active clearance? Which SQL dialects and BI tools have you used? How do you use AI assistants for SQL, and how do you check them?
- Your angle: the pay is posted ($126,000 to $154,000 plus equity), and the form asked no salary question (as of 2026-12-22; [1] [25]), so stay inside the range. For "testing", answer with data tests: row counts, uniqueness, reconciliation to finance totals, checks in the pipeline. On clearance: "I am a permanent resident, so I am a U.S. person for export control. I cannot hold a security clearance. Does any part of this job need classified access?"

### Fit or situational round (Less important)
- Reported: a first round that mostly checked personality fit; situational questions with no feedback afterward; follow-ups: not reported (years not visible; [8] [9]) [candidate reports only].
- Prepare a two-minute "why Onebrief" and two stories from the values section.

### Technical step (More important)
- Reported for engineers (live rounds): find and fix the bug in a short function that checks whether two words are anagrams (Full Stack Developer, in CoderPad); turn numbers from an array into their written form (Senior Software Engineer, May 2025), which the candidate called vague and unrelated to the job; follow-ups: not reported (as of 2025-05-01; [7] [10]) [candidate reports only].
- For this job: no reports either way. The posting names SQL with joins, aggregations, window functions and CTEs, plus reading, debugging and speeding up queries that others wrote (as of 2026-12-22; [1]).
- Chains to prepare [inferred from JD]:
  - "Monthly active users per customer organization, with the change from last month." Follow-ups: what counts as active; a user in two units counted twice; proving the total matches the raw table by row counts and one customer traced by hand.
  - "Here is someone else's query, and the totals look high." Follow-ups: the grain of each table; a join that repeats rows; a WHERE filter that turns a LEFT JOIN into an inner join; the test you would add so it cannot happen again.
  - "An AI assistant wrote this SQL. Would you ship it?" Follow-ups: which parts you check by hand; which sample you compare it with; which data you never paste into a tool.
- Algorithm risk: if this step copies the engineering format, a small algorithm question is possible; no reports either way. Practice one easy string or array function out loud.

### Hiring manager, Business Operations (More important)
- No reports. Likely [inferred from JD]: "How would you build our metrics catalog?" Follow-ups: who owns each definition, how lineage is recorded, how versions change, which checks run automatically and who gets the alert. "Tell me about a time you told a leader the data could not support a conclusion." "Product asks a vague question. Scope it."
- Your angle: turn the posting's six-month list ([1]) into a plan: list the most requested metrics, write one definition each with an owner, map each to its source tables, add tests, then publish self-serve versions.

### Finance, Product or Sales talks (More important)
- No reports. Likely [inferred from JD]: "Two reports show different ARR for the same quarter. Why?" Follow-ups: booked versus recognized revenue; contract start and end dates; multi-year orders; which report Finance signs; where the agreed definition is recorded. "How would you measure feature adoption for pricing and packaging?" Follow-ups: per seat versus per unit; cohorts by contract start; cohort profit when cost data is thin.
- Context: revenue comes through government purchase orders, enterprise contracts and an IDIQ (see Company facts), so ARR will likely mean contract periods and license counts per unit [inferred].

## Values and the behavioral round (More important)

- Onebrief's own site publishes no values list (as of 2026-12-23; [3]). Its own Internal Events Manager posting described the culture as taking ownership, seeking excellence and playing to win, with the seriousness and camaraderie of an Olympic team (as of 2025-12-09; [5]). The CEO's January 2026 post gives the mission as making military command "superhuman" (as of 2026-01-23; [4]).
- Built In's culture page, which may be company-written, lists documented operating principles and defined values without naming them, says Onebrief values initiative, open communication and teammates who step in to help, and describes a low-ego, team-driven culture with open debate (as of 2026-11-30; [6]).
- What the round likely looks for [inferred from JD]: ownership without being told; candor about what the data can support, since the posting asks for transparent caveats and a plain word when data cannot support a conclusion ([1]); accuracy under time pressure; a real reason to want defense work. Employee reviews praise a "one team one fight" culture, while some describe fading trust and urgent requests from other time zones (years not visible; [11]) [employee reviews only].
- Stories to have ready:
  - Ownership and accuracy: [Data Accuracy] Lost rows in the Proptimal extraction pipeline.
  - Checks on every load: [Automation] Validation automation at Stampin' Up!
  - AI output you verify: [Agentic] Human-in-the-loop LLM agent at Proptimal (the model proposes, a deterministic engine computes every number) and [Finance] Excel export for a financial modeling platform.
  - Self-serve reporting: [Reporting] KPI dashboards for Aden.
  - Not in the story bank yet: a time you told someone the data could not support the claim they wanted.
- Do not invent a military link. A plain reason works: planning software that saves staff hours, and the data that proves it.

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells: collaboration and AI workflow software for military planning, joining planning, collaboration, simulation and AI in one place; founded 2019; valued at more than $2 billion (as of 2026-12-22; [1]). Products: the Onebrief platform, Onebrief AI and Onebrief Connect, with pages for the Army, Navy, Marine Corps, Air Force, Space Force and Special Operations Forces (as of 2026-01-23; [4]).
- (More important) The team: Business Operations; partners are Product, Engineering, Finance, Customer Relations and Sales; some staff work remotely and others beside customers in operational settings (as of 2026-12-22; [1]). Offices in Orlando, Seattle, New York, the Bay Area and DC are optional (as of 2025-12-09; [5]).
- (More important) Leaders and money: Grant Demaree is co-founder and CEO (as of 2026-10-20; [13]). On 2026-01-13 Onebrief raised a $200 million Series D at $2.15 billion after the money, led by Battery Ventures and Sapphire Ventures, and bought Battle Road Digital, whose AtomEngine the Army chose as the core of its Next Generation Constructive simulation program; Onebrief plans to run it on the NIPR, SIPR, JWICS and coalition networks (as of 2026-01-23; [4] [12]). A new CTO, formerly of Google and Meta, joined in February 2026 to grow the AI features (as of 2026-02-04; [17]).
- Earlier money: total funding reached $103 million in January 2025, after revenue grew fourfold in 2024 and the team passed 100 people (as of 2025-01-28; [19]); a $20 million Series C extension at a $1.1 billion valuation followed in June 2025 (as of 2025-06-18; [18]).
- Contracts: an Air Force IDIQ (FA440723D0003), single award, ceiling $16.5 million (raised from $7.5 million), about $12.5 million obligated, ordering period 2023-09-20 to 2028-09-20, for licenses for Air Combat Command across the NIPR, CUI, SIPR and JWICS networks and for Air Mobility Command (as of 2026-12-23; [15]). An Army Forces Command purchase order of up to $7,462,493 (as of 2026-03; [16]). An Army enterprise contract in September 2026, whose ceiling the Army raised weeks later to support NGC2 (no amount is public), then an NGC2 award for I Corps after about a year of trials with the 4th Infantry Division (as of 2026-10-23; [13] [14]).

## Five questions to ask (More important)

1. "Which metric definitions conflict most today, such as active users, deployments or ARR, and who signs off on the final definition in the catalog?" ([1])
2. "How do you count usage from deployments on classified or cut-off networks, where tracking data may never reach the warehouse?" ([4] [15])
3. "How do purchase orders, enterprise contracts and orders under the Air Force IDIQ turn into ARR and renewals in finance reporting, and where does that matching break today?" ([13] [15] [16])
4. "What is the stack today (warehouse, BI tool, event tracking), and which AI assistants are approved for internal data? May I use one in the technical round?" ([1])
5. "Beyond the catalog, what would make the first six months a success, and how does this role work with Finance and Sales on pricing and packaging?" ([1])

Spare: "How often does the company meet in person, and how much travel does that mean for this role?" ([5])

## Site topics to study for this job (More important)

Study sheet for the job family: [Analytics engineer or BI engineer](../../site/prepare.html?job=analytics-eng) (the site files this title there); the [Data analyst](../../site/prepare.html?job=data-analyst) sheet is the second choice.

- More important: [SQL](../../site/subject.html?id=sql) `sql`: window functions, CTEs and other people's queries are minimum qualifications.
- More important: [Metric definitions and SaaS numbers](../../site/subject.html?id=metrics) `metrics`: ARR, retention, churn and cohorts, the required gap.
- More important: [Data quality](../../site/subject.html?id=quality) `quality`: duplicates, schema drift and broken joins caught early.
- More important: [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`: usage data against finance reports.
- More important: [Data for AI tools, and AI-written SQL](../../site/subject.html?id=aidata) `aidata`: checked AI-written SQL is required; the site's study sheet already flags Onebrief here.
- More important: [Read and repair code you did not write](../../site/subject.html?id=code-read) `code-read`: debugging others' queries is required, and an engineering loop asked for a live bug fix.
- More important: [Data modeling](../../site/subject.html?id=model) `model`: a catalog needs a clear grain for every table.
- More important: [Break down a vague problem](../../site/subject.html?id=vague) `vague`: vague questions into precise scopes is a minimum qualification.
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: how you use and check AI, and asking the rule for the interview.
- More important: [Work authorization and citizenship](../../site/subject.html?id=hire-auth) `hire-auth`: the clearance question and the term "U.S. person".
- More important: [Analytics and BI interviews, round by round](../../site/subject.html?id=rounds-data) `rounds-data`, [The recruiter call](../../site/subject.html?id=recruiter) `recruiter`, [Why this job, and why them?](../../site/subject.html?id=why) `why`, [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`.
- Less important: [Improve a dashboard](../../site/subject.html?id=dash) `dash` (self-serve dashboards); [Tableau and Looker](../../site/subject.html?id=looker) `looker` and [Power BI](../../site/subject.html?id=powerbi) `powerbi` (named only as examples); [dbt](../../site/subject.html?id=dbt) `dbt` (shared definitions; not named); [Warehouses: speed and cost](../../site/subject.html?id=warehouse) `warehouse` (PostgreSQL, Snowflake or BigQuery preferred); [Slow queries, plans and indexes](../../site/subject.html?id=db-slow) `db-slow`; [Business cases: why did this number move?](../../site/subject.html?id=bizcase) `bizcase`; [Growth operations at a government contractor](../../site/subject.html?id=growth-ops) `growth-ops` (what an IDIQ is); [Explain it in plain words](../../site/subject.html?id=explain) `explain`; [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing` (documentation is required); [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome` (no reports either way); [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle` (in engineering loops; no reports either way for this job); [Your questions to them](../../site/subject.html?id=questions) `questions`.
- Can skip: none. No source shows a round that leaves out a topic this posting names.

Missing from the site:
- Defense planning basics (staff planning, combatant commands, NGC2, the NIPR, SIPR and JWICS networks): the product and its customers.
- Metrics catalog and lineage design (versioned definitions, owners, source-to-report maps): the first six-month goal.
- Pricing and packaging analytics (feature adoption, depth of use, cohort profit): a named duty.
- Product event tracking (what to log, who owns the spec, how events are tested): closing tracking gaps is a named duty.
- Government contracts to ARR (purchase orders, enterprise licenses and IDIQ orders as revenue and renewals): the site explains an IDIQ, not the revenue side.

## Gaps and how to answer them (Less important)

- SaaS metrics (required, partial): use the answer in the 15-minute version; learn ARR, gross and net revenue retention and cohorts on the Metric definitions page first.
- Clearance (preferred, missing): "A green card holder is a U.S. person under the ITAR (22 CFR 120.62) and is not a foreign person under the EAR (15 CFR 772.1), so the deemed export rule does not apply (BIS FAQ A.6). Clearances are separate: the NISPOM keeps non-citizens out of classified work except for rare Limited Access Authorizations (32 CFR 117.10(k))" (as of 2026-12-23; [20] [21] [22] [23]). Work inside the classified deployments is closed to you; this job's internal business data normally needs no clearance [inferred].
- Defense domain (preferred, missing): "I have not worked in defense. I learn a domain by tracing one record from source to report, and here I would start with how a deployment becomes a license, a contract line and a usage count."
- Level: the pay is above your usual target, so the bar may be higher (as of 2026-12-22; [2]). Lead with the warehouse, data quality and verified-export results.
- Live coding: you are weaker at algorithm puzzles, so say your plan out loud, write the simple version first, and test it on a tiny example.

## Sources (Can skip)

1. Onebrief on Ashby, "Business Intelligence Analyst", https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f, published 2026-12-17, read 2026-12-22 ([saved copy](../jds/078-2026-12-22_onebrief_business-intelligence-analyst.md)). employer page
2. Evaluation report 078, [../reports/078-onebrief-2026-12-22.md](../reports/078-onebrief-2026-12-22.md), 2026-12-22 (form answers, CV match). repository file
3. Onebrief, Careers, https://onebrief.com/careers, accessed 2026-12-23. employer page
4. Onebrief blog, "Grant's Take" (Series D and Battle Road), https://onebrief.com/content-hub/onebrief-acquires-battle-road-blog, 2026-01-23. employer page
5. Built In, Onebrief "Internal Events Manager" posting, https://builtin.com/job/internal-events-manager/7633423, removed 2025-12-09. employer page
6. Built In Charlotte, Onebrief culture and values, https://builtincharlotte.com/company/onebrief/faq/culture-values, updated 2026-11-30. other
7. Glassdoor, Onebrief interview questions (engineering reports, 2022 to 2026), https://www.glassdoor.ca/Interview/Onebrief-Interview-Questions-E4302037.htm, accessed 2026-12-23 as search summaries. candidate reports
8. Glassdoor, review RVW91942850, https://www.glassdoor.com/Interview/Onebrief-Interview-E4302037-RVW91942850.htm, year not visible, search summary. candidate report
9. Glassdoor, reviews RVW97625325 and RVW102973850, https://www.glassdoor.ca/Interview/Onebrief-Interview-E4302037-RVW97625325.htm and https://www.glassdoor.co.nz/Interview/Onebrief-Interview-E4302037-RVW102973850.htm, search summaries. candidate reports
10. Jointaro, Onebrief Senior Software Engineer, Austin, May 2025, https://www.jointaro.com/interviews/companies/onebrief/experiences/senior-software-engineer-austin-texas-may-1-2025-no-offer-negative-8d8b13d6/, 2025-05-01, search summary. candidate report
11. Glassdoor, Onebrief employee review answers, https://www.glassdoor.com/FAQ/Onebrief-Question-FAQ200099-E4302037.htm, accessed 2026-12-23 as a search summary. other
12. SiliconANGLE, Onebrief raises $200M at a $2.15B valuation and acquires Battle Road Digital, https://siliconangle.com/2026/01/13/onebrief-raises-200m-2-15b-valuation-acquires-battle-road-digital, 2026-01-13. news
13. Intelligence Community News, Onebrief secures Army NGC2 contract, https://intelligencecommunitynews.com/onebrief-secures-army-ngc2-contract/, 2026-10-20. news
14. The Defense Post, Onebrief software for the US Army's NGC2, https://thedefensepost.com/2026/10/23/onebrief-software-us-army-ngc2/, 2026-10-23. news
15. HigherGov, Air Force IDIQ FA440723D0003, https://www.highergov.com/idv/FA440723D0003, accessed 2026-12-23. other
16. HigherGov, Army Forces Command purchase order W56ZLW26P0006, https://www.highergov.com/contract/W56ZLW26P0006/, 2026-03, search summary. other
17. Built In, Onebrief hires a CTO, https://builtin.com/articles/onebrief-hires-cto-20260204, 2026-02-04. news
18. Built In, Onebrief raises a $20M Series C extension at a $1B valuation, https://builtin.com/articles/onebrief-raises-20m-series-c-extension-1b-valuation-20250618, 2025-06-18. news
19. Business Wire, Onebrief raises a total of $103M, https://www.businesswire.com/news/home/20250128923350/en/Onebrief-Raises-Total-of-103M-to-Transform-Military-Staffs, 2025-01-28, search summary. news
20. eCFR, 22 CFR 120.62, ITAR "U.S. person", https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-22?part=120&section=120.62, accessed 2026-12-23. other
21. eCFR, 15 CFR 772.1, EAR "foreign person", https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-15?subtitle=B&chapter=VII&subchapter=C&part=772&section=772.1, accessed 2026-12-23. other
22. BIS, Deemed Export FAQs, answer A.6, https://www.bis.gov/media/documents/deemed-exports-faqs.pdf, older source (before 2013), read 2026-12-23; kept because its answer matches the current 772.1 text. other
23. eCFR, 32 CFR 117.10, NISPOM rules for non-U.S. citizens, https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-32?subtitle=A&chapter=I&subchapter=D&part=117&section=117.10, accessed 2026-12-23. other
24. MyInternships, Onebrief interview prep (cites no candidate; not counted as a report), https://myinternships.in/interview-prep/onebrief, accessed 2026-12-23 as a search summary. other
25. Tracker row #78, [../data/applications.md](../data/applications.md), accessed 2026-12-23. repository file

# Interview Intel: Onebrief, Business Intelligence Analyst

**URL:** https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f
**Legitimacy:** High Confidence
**Report:** [078](../reports/078-onebrief-2026-12-22.md)
**Tracker:** #78, score 3.7/5, status Applied (as of 2026-12-23); applied 2026-12-22 ([22])
**Researched:** 2026-12-23
**Sources:** 8 Glassdoor reviews (engineering or unnamed roles, read as search summaries; 2 may repeat others), 0 Blind posts (searched; company page 404), 0 Reddit threads (searched), 0 LeetCode Discuss posts (searched), 0 1point3acres or other Mandarin posts (searched with "面经"), 1 other candidate report (Jointaro, May 2025), 4 employer pages, 12 news and other (about 9 candidate reports in all, at least 3 of them from 2025 or 2026); plus 2 repository files. Indeed was not searched. No report covers a BI, data or business role at Onebrief.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: Onebrief publishes no hiring steps, and every candidate report is for an engineering role, so the rounds for this job come from the posting.
**Process in one line:** engineers report a recruiter call, sometimes a fit call, then live coding in CoderPad; for this job expect a recruiter screen, the Business Operations hiring manager, a SQL or data exercise, and partner-team talks, about 4 to 5 rounds (inferred; time to offer not reported).
**Study first:** [SQL](../../site/subject.html?id=sql), [Metric definitions and SaaS numbers](../../site/subject.html?id=metrics), [Data for AI tools, and AI-written SQL](../../site/subject.html?id=aidata)
**Biggest risk:** no report says what this job's technical step is, and the only Onebrief reports describe live CoderPad coding with algorithm questions, so ask the recruiter before you study anything else.

## The 15-minute version (More important)

- What decides it: whether you can own a metrics catalog in which every number traces to its source: reviewable SQL, bad data caught early, SaaS metrics that match finance reports, and AI-written SQL checked against the data. Six-month goals: a versioned catalog, a pipeline map, no conflicting definitions, automated checks (as of 2026-12-22; [1]).
- The process for this job is unknown. Engineering candidates had a recruiter call on role and pay, then live coding in CoderPad (reports from 2022 to 2026, most years not shown; [7]) [candidate reports only]. Ask what the technical step is and whether AI assistants are allowed in it, since the job expects them (as of 2026-12-22; [1]).
- The one exercise: 45 minutes of SQL in a plain editor: monthly active users per customer organization with the change from last month (a CTE and a window function), a query whose totals are too high (a join that repeats rows), and how you would check an AI-written version [inferred from JD].
- Biggest gap: ARR, retention and unit economics are required, and your CV shows no SaaS metrics work (as of 2026-12-22; [1] [2]). Say: "I have not owned SaaS finance metrics. I build numbers from source tables and tie them to an independent total, as with the Excel export I verified against a separate recalculation engine. For a contract business I would define ARR from contract dates first and reconcile it to what Finance books."
- Clearance: only preferred, with no citizenship line; the form asks whether you hold an active clearance and notes that not all roles need one (as of 2026-12-23; [1] [2]). Do not raise it yourself. If the job turns out to need a clearance or U.S. citizenship, settle it at the first call (see [Work authorization and citizenship](../../site/subject.html?id=hire-auth) `hire-auth`), and ask whether any part of the work touches classified networks.
- Why Onebrief: the Army chose its planning software for Next Generation Command and Control (NGC2) work in 2026, after a $200 million Series D at a $2.15 billion valuation and the purchase of the simulation startup Battle Road Digital in January (as of 2026-10-23; [12] [13] [14]). Fast growth plus an acquisition is why teams count "active user" and "ARR" differently, which this job fixes [inferred].
- Work setting and pay: all-remote, with company-wide meetings, all-hands and team offsites; office use is optional (as of 2025-12-09; [5]). Ask how often people meet in person. Pay is $126,000 to $154,000 plus equity, above your usual target, so expect a higher bar (as of 2026-12-23; [1] [2]).

## Interview steps, in order (More important)

Typical [inferred from JD]: about 4 to 5 rounds; time to offer for business roles is not reported. One engineering candidate was rejected at the coding step after about a week (undated; [7]), and a May 2025 Senior Software Engineer process took about two weeks, with no offer (as of 2025-05; [7] [10]) [candidate reports only]. A 2022 report of a CEO meeting and a 90-minute CTO interview is history: the company was far smaller then (older source, 2022; [7]) [candidate reports only].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter call | Phone or video; length not reported | Recruiter | Role and pay; for you also remote work and the clearance question | [7] [candidate reports only]; form [2] |
| 2 | Fit call (some loops) | Video; length not reported | Not reported | Personality fit; situational questions | [8] [9] [candidate reports only] |
| 3 | Technical step | Engineers: live coding in CoderPad. This job: not reported (live SQL or a take-home, no reports either way) | Not reported | SQL, data quality and metrics [inferred from JD] | [7] [10] [candidate reports only]; [1] |
| 4 | Hiring manager | Not reported | Business Operations, the job's department | Your catalog plan; scoping vague questions | [inferred from JD] [1] |
| 5 | Partner-team talks | Not reported | Product, Engineering, Finance, Customer Relations or Sales | ARR and retention definitions; pricing and packaging | [inferred from JD] [1] |

## What each round tests, and how to prepare (More important)

### Recruiter call (More important)
- Reported (2 engineering reports, 2025 or 2026): the role and pay expectations; your experience with testing; follow-ups: not reported (as of 2026-12-23; [7] [9]) [candidate reports only].
- Likely [inferred from JD]: Why defense software? An active clearance? Which SQL dialects and BI tools? How do you check AI-written SQL?
- Your angle: pay is posted ($126,000 to $154,000 plus equity) and the form asked no salary question (as of 2026-12-22; [1] [22]); stay inside the range. For "testing", talk about data tests: row counts, uniqueness, totals tied to finance. If asked about clearance, use the 15-minute line, then ask: "Does any part of this job need classified access?"

### Fit or situational round (Less important)
- Reported: a first round that mostly checked personality fit, and situational questions with no feedback; follow-ups: not reported (years not visible; [8] [9]) [candidate reports only]. Have a two-minute "why Onebrief" and two values stories ready.

### Technical step (More important)
- Reported for engineers (live rounds): fix the bug in a short function that checks whether two words are anagrams (Full Stack Developer, CoderPad; year not visible; [7]); turn numbers from an array into written form, which the candidate called unrelated to the job (as of 2025-05-01; [10]); follow-ups: not reported [candidate reports only].
- For this job: no reports either way. The posting names joins, aggregations, window functions and CTEs, plus reading, debugging and speeding up other people's queries (as of 2026-12-22; [1]).
- Chains to prepare [inferred from JD]:
  - "Monthly active users per customer organization, with the change from last month." Follow-ups: what counts as active; a user in two units counted twice; proving the total by row counts and one customer traced by hand.
  - "Someone else's query gives totals that look high." Follow-ups: the grain of each table; a join that repeats rows; a WHERE filter that turns a LEFT JOIN into an inner join; the test you would add.
  - "An AI assistant wrote this SQL. Would you ship it?" Follow-ups: what you check by hand; which data you never paste into a tool.
- If this step copies the engineering format, a small algorithm question is possible; no reports either way. Practice one easy string function out loud.

### Hiring manager, Business Operations (More important)
- No reports. Likely [inferred from JD]: "How would you build our metrics catalog?" Follow-ups: who owns each definition, how lineage is recorded, how versions change, which checks run automatically. "When did you tell a leader the data could not support a conclusion?" "Scope this vague question from Product."
- Your angle: turn the six-month list ([1]) into a plan: the most requested metrics first, one definition and owner each, mapped to source tables, tested, then self-serve.

### Finance, Product or Sales talks (More important)
- No reports. Likely [inferred from JD]: "Two reports show different ARR for one quarter. Why?" Follow-ups: booked versus recognized revenue; contract start and end dates; multi-year orders; which report Finance signs; where the agreed definition lives. "How would you measure feature adoption for pricing and packaging?" Follow-ups: per seat versus per unit; cohorts by contract start; cohort profit when cost data is thin.
- Context: revenue comes through purchase orders, enterprise contracts and an IDIQ, so ARR likely rests on contract periods and license counts [inferred].

## Values and the behavioral round (More important)

- Onebrief's own site publishes no values list (as of 2026-12-23; [3]). Its own Internal Events Manager posting described taking ownership, seeking excellence and playing to win, with the seriousness and camaraderie of an Olympic team (as of 2025-12-09; [5]). The CEO's January 2026 post gives the mission as making military command "superhuman" (as of 2026-01-23; [4]).
- Built In's culture page, which may be company-written, mentions operating principles without naming them and describes a low-ego, team-driven culture with open debate (as of 2026-11-30; [6]).
- What the round likely looks for [inferred from JD]: ownership without being told; candor about what the data can support (the posting asks for transparent caveats); accuracy under time pressure; a real reason to want defense work ([1]). Employee reviews praise a "one team one fight" culture; some describe fading trust and urgent requests from other time zones (years not visible; [11]) [employee reviews only].
- Stories: ownership and accuracy, [Data Accuracy] Lost rows in the Proptimal extraction pipeline; checks on every load, [Automation] Validation automation at Stampin' Up!; AI output you verify, [Agentic] Human-in-the-loop LLM agent at Proptimal and [Finance] Excel export for a financial modeling platform; self-serve reporting, [Reporting] KPI dashboards for Aden. Not in the story bank yet: a time you told someone the data could not support the claim they wanted.
- Do not invent a military link: planning software that saves staff hours, and the data that proves it, is reason enough.

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells: collaboration and AI workflow software for military planning, joining planning, collaboration, simulation and AI; founded 2019; valued at more than $2 billion (as of 2026-12-22; [1]). Products: the Onebrief platform, Onebrief AI and Onebrief Connect (as of 2026-01-23; [4]).
- (More important) The team: Business Operations, partnering with Product, Engineering, Finance, Customer Relations and Sales; some staff work remotely and others beside customers in operational settings (as of 2026-12-22; [1]). Offices in Orlando, Seattle, New York, the Bay Area and DC are optional (as of 2025-12-09; [5]).
- (More important) Leaders and money: Grant Demaree is co-founder and CEO (as of 2026-10-20; [13]). On 2026-01-13 it raised a $200 million Series D at $2.15 billion after the money, led by Battery Ventures and Sapphire Ventures, and bought Battle Road Digital, whose AtomEngine simulation the Army chose for its Next Generation Constructive program and which Onebrief plans to run on classified and coalition networks too (as of 2026-01-23; [4] [12]). A new CTO, formerly of Google and Meta, joined in February 2026 to grow the AI features (as of 2026-02-04; [17]).
- Contracts: an Air Force IDIQ (FA440723D0003) with a $16.5 million ceiling, about $12.5 million obligated, ordering from 2023-09-20 to 2028-09-20, for licenses across the NIPR, CUI, SIPR and JWICS networks (as of 2026-12-23; [15]). An Army Forces Command purchase order of up to $7,462,493 (as of 2026-03; [16]). An Army enterprise contract in September 2026, whose ceiling the Army raised weeks later for NGC2 (no amount is public), then an NGC2 award for I Corps after about a year of trials with the 4th Infantry Division (as of 2026-10-23; [13] [14]).

## Five questions to ask (More important)

1. "Which metric definitions conflict most today, such as active users, deployments or ARR, and who signs off on the final definition?" ([1])
2. "How do you count usage from deployments on classified or cut-off networks, where tracking data may never reach the warehouse?" ([4] [15])
3. "How do purchase orders, enterprise contracts and orders under the Air Force IDIQ become ARR and renewals in finance reporting, and where does that matching break?" ([13] [15] [16])
4. "What is the stack (warehouse, BI tool, event tracking), and which AI assistants are approved for internal data? May I use one in the technical round?" ([1])
5. "Beyond the catalog, what would make the first six months a success, and how does this role support pricing and packaging?" ([1])

## Site topics to study for this job (More important)

Study sheet for the job family: [Analytics engineer or BI engineer](../../site/prepare.html?job=analytics-eng); [Data analyst](../../site/prepare.html?job=data-analyst) is the second choice.

- More important: [SQL](../../site/subject.html?id=sql) `sql`: window functions, CTEs and other people's queries are required.
- More important: [Metric definitions and SaaS numbers](../../site/subject.html?id=metrics) `metrics`: ARR, retention and cohorts, the required gap.
- More important: [Data quality](../../site/subject.html?id=quality) `quality` and [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`: bad data caught early; usage tied to finance reports.
- More important: [Data for AI tools, and AI-written SQL](../../site/subject.html?id=aidata) `aidata`: checked AI-written SQL is required; the study sheet already flags Onebrief here.
- More important: [Read and repair code you did not write](../../site/subject.html?id=code-read) `code-read`: debugging others' queries is required; an engineering loop asked for a live bug fix.
- More important: [Data modeling](../../site/subject.html?id=model) `model` and [Break down a vague problem](../../site/subject.html?id=vague) `vague`: a catalog needs a clear grain, and scoping vague questions is required.
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools` and [Work authorization and citizenship](../../site/subject.html?id=hire-auth) `hire-auth`: the AI rule to ask about, and the clearance question.
- More important: [Analytics and BI interviews, round by round](../../site/subject.html?id=rounds-data) `rounds-data`, [The recruiter call](../../site/subject.html?id=recruiter) `recruiter`, [Why this job, and why them?](../../site/subject.html?id=why) `why`, [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`.
- More important: [Public sector: budgets, contracts and deadlines](../../site/subject.html?id=ind-gov) `ind-gov`: its Onebrief facts (the Series D, authorizations up to Top Secret, the Army NGC2 contract, FedRAMP and CMMC) and how federal money, backlog and book-to-bill work (added to the site 2026-12-23).
- Less important: [Improve a dashboard](../../site/subject.html?id=dash) `dash`; [Tableau and Looker](../../site/subject.html?id=looker) `looker`, [Power BI](../../site/subject.html?id=powerbi) `powerbi` and [dbt](../../site/subject.html?id=dbt) `dbt` (examples or not named); [Warehouses: speed and cost](../../site/subject.html?id=warehouse) `warehouse`; [Slow queries, plans and indexes](../../site/subject.html?id=db-slow) `db-slow`; [Business cases: why did this number move?](../../site/subject.html?id=bizcase) `bizcase`; [Growth operations at a government contractor](../../site/subject.html?id=growth-ops) `growth-ops` (what an IDIQ is); [Explain it in plain words](../../site/subject.html?id=explain) `explain`; [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing`; [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome` (no reports either way); [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle` (engineering loops only so far); [Your questions to them](../../site/subject.html?id=questions) `questions`.
- Can skip: none; no source shows a round that leaves out a posting topic.

Missing from the site:
- Defense planning basics (staff planning, NGC2, the NIPR, SIPR and JWICS networks): the product and its users.
- Metrics catalog and lineage design (versioned definitions, owners, source-to-report maps): the first six-month goal.
- Pricing and packaging analytics (feature adoption, depth of use, cohort profit): a named duty.
- Product event tracking (what to log, who owns the spec, how events are tested): a named duty.
- Government contracts as revenue: how orders and licenses become ARR and renewals. `ind-gov` now explains backlog, funded backlog and book-to-bill (topic "Public sector money: taxes, budgets and contracts"), and `growth-ops` explains an IDIQ.

## Gaps and how to answer them (Less important)

- SaaS metrics (required, partial; as of 2026-12-22; [2]): use the 15-minute answer; learn ARR, gross and net revenue retention and cohorts first.
- Clearance (preferred, missing; as of 2026-12-22; [2]): "A green card holder is a U.S. person under the ITAR (22 CFR 120.62) and is not a foreign person under the EAR (15 CFR 772.1), so the deemed export rule does not apply (BIS FAQ A.6). Clearances are separate: the NISPOM keeps non-citizens out of classified work except for rare Limited Access Authorizations (32 CFR 117.10(k))" (as of 2026-12-23; [18] [19] [20] [21]). Work inside the classified deployments is closed to you; internal business data normally needs no clearance [inferred].
- Defense domain (preferred, missing; as of 2026-12-22; [2]): "I have not worked in defense. I learn a domain by tracing one record from source to report; here, how a deployment becomes a license, a contract line and a usage count."
- Level: the pay is above your usual target, so the bar may be higher (as of 2026-12-22; [2]). In live coding, say your plan, write the simple version, and test it on a tiny example.

## Sources (Can skip)

1. Onebrief on Ashby, "Business Intelligence Analyst", https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f, published 2026-12-17, read 2026-12-22 ([saved copy](../jds/078-2026-12-22_onebrief_business-intelligence-analyst.md)). employer page
2. Evaluation report 078, [../reports/078-onebrief-2026-12-22.md](../reports/078-onebrief-2026-12-22.md), 2026-12-22. repository file
3. Onebrief, Careers, https://onebrief.com/careers, accessed 2026-12-23. employer page
4. Onebrief blog, "Grant's Take", https://onebrief.com/content-hub/onebrief-acquires-battle-road-blog, 2026-01-23. employer page
5. Built In, Onebrief "Internal Events Manager" posting, https://builtin.com/job/internal-events-manager/7633423, removed 2025-12-09. employer page
6. Built In Charlotte, Onebrief culture and values, https://builtincharlotte.com/company/onebrief/faq/culture-values, updated 2026-11-30. other
7. Glassdoor, Onebrief interview questions (engineering, 2022 to 2026), https://www.glassdoor.ca/Interview/Onebrief-Interview-Questions-E4302037.htm, search summaries, 2026-12-23. candidate reports
8. Glassdoor, review RVW91942850, https://www.glassdoor.com/Interview/Onebrief-Interview-E4302037-RVW91942850.htm, search summary. candidate report
9. Glassdoor, reviews RVW97625325 and RVW102973850, https://www.glassdoor.ca/Interview/Onebrief-Interview-E4302037-RVW97625325.htm and https://www.glassdoor.co.nz/Interview/Onebrief-Interview-E4302037-RVW102973850.htm, search summaries. candidate reports
10. Jointaro, Onebrief Senior Software Engineer, May 2025, https://www.jointaro.com/interviews/companies/onebrief/experiences/senior-software-engineer-austin-texas-may-1-2025-no-offer-negative-8d8b13d6/, search summary. candidate report
11. Glassdoor, Onebrief employee review answers, https://www.glassdoor.com/FAQ/Onebrief-Question-FAQ200099-E4302037.htm, search summary. other
12. SiliconANGLE, Onebrief raises $200M and acquires Battle Road Digital, https://siliconangle.com/2026/01/13/onebrief-raises-200m-2-15b-valuation-acquires-battle-road-digital, 2026-01-13. news
13. Intelligence Community News, Onebrief secures Army NGC2 contract, https://intelligencecommunitynews.com/onebrief-secures-army-ngc2-contract/, 2026-10-20. news
14. The Defense Post, Onebrief software for the Army's NGC2, https://thedefensepost.com/2026/10/23/onebrief-software-us-army-ngc2/, 2026-10-23. news
15. HigherGov, Air Force IDIQ FA440723D0003, https://www.highergov.com/idv/FA440723D0003, accessed 2026-12-23. other
16. HigherGov, Army purchase order W56ZLW26P0006, https://www.highergov.com/contract/W56ZLW26P0006/, 2026-03, search summary. other
17. Built In, Onebrief hires a CTO, https://builtin.com/articles/onebrief-hires-cto-20260204, 2026-02-04. news
18. eCFR, 22 CFR 120.62, https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-22?part=120&section=120.62, accessed 2026-12-23. other
19. eCFR, 15 CFR 772.1, https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-15?subtitle=B&chapter=VII&subchapter=C&part=772&section=772.1, accessed 2026-12-23. other
20. BIS, Deemed Export FAQs, answer A.6, https://www.bis.gov/media/documents/deemed-exports-faqs.pdf, older source (before 2013), read 2026-12-23; kept because it matches the current 772.1 text. other
21. eCFR, 32 CFR 117.10, https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-32?subtitle=A&chapter=I&subchapter=D&part=117&section=117.10, accessed 2026-12-23. other
22. Tracker row #78, [../data/applications.md](../data/applications.md), accessed 2026-12-23. repository file

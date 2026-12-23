# What data analyst type interviews test in the US (2025 and 2026), and what the practice site should change

Research run of 2026-12-23. Scope: Data Analyst (RVO Health, Recidiviz impact analytics), Senior or Risk Data Analyst (Affirm Risk and Analytics, Freddie Mac credit risk, Capital One), Statistical and Data Specialist (Fairfax County, public sector), Technology Product Analyst (Navy Federal), AI Business Analyst (ELLKAY ePMO), workforce analytics (Hilton), BI Analyst (Onebrief).

How to read the evidence labels used below:

- **Official**: an employer, government or vendor page, read directly on the date given.
- **Posting**: the job posting or application form, as recorded in the owner's evaluation reports in `career-data/reports/` (repo files).
- **Search extract**: a Glassdoor review seen only through a search engine's summary. Glassdoor answered every direct read with HTTP 403 and, in the built-in browser, a "Humans only" bot check, which was not bypassed. Reddit was refused by both tools, and 1point3acres hides details behind a login. So these extracts are second hand, and two extracts may describe the same review.
- **Blind**: a teamblind.com thread read directly.
- **Aggregator**: Interview Query, Dataford, PracHub, DataLemur. Prep sites, not employers. Used only where nothing better exists.
- **Older**: evidence dated before 2025 is marked as such.
- Confidence: **High** (official or several independent sources agree), **Medium** (a few reports agree, or one official source), **Low** (one report, an aggregator, or a search extract only).

No question text from any real test or interview is reproduced here. Case and test content is described by type only.

## (1) Rounds per role type, with counts and sources

### Takeaway

Across these seven role types, SQL plus a business case plus behavioral questions is the common core. What differs is the first test. Capital One uses a timed online data test, Recidiviz has live SQL and pandas coding for the impact analytics job after a 30-minute intro call with people operations (its careers page lets other roles do a take-home with a follow-up interview instead; corrected 2026-12-23), and Affirm gives a SQL round and then a case. Fairfax County uses a structured panel that may include a written or performance exercise, Hilton starts some analyst hiring with a one-way video, and Navy Federal runs panel interviews with behavioral, hypothetical and opinion questions. Counts are small (1 to 9 accounts per employer) because the big report sites block automated reading.

### Cited Findings

**A. Data Analyst (RVO Health, Recidiviz impact analytics), plus general data analyst evidence**

- Recidiviz's process, which it says varies by role: a 30 minute intro call with people operations, then a 45 minute technical interview *or* a take-home project followed by a follow-up interview, then 3 to 4 video "experience interviews". It uses structured questions and objective criteria, with several decision makers at each stage. Official, read 2026-12-23. Confidence High. [Recidiviz careers](https://www.recidiviz.org/careers)
- The Recidiviz Impact Analytics Data Analyst application form says the role "will have technical live coding interviews in SQL & Python (Pandas library)". It also asks for statistical models, usage and impact metrics in Looker, and help designing "experimental and quasi-experimental rollouts". Posting. Confidence High. `career-data/reports/035-recidiviz-2026-12-18.md`
- Recidiviz reports: one data analyst says the assignment felt vague, with no guidance or feedback. Another describes seven interviews, two of them live SQL and Python. Data analyst hiring averaged about 42 days. Search extract, 2 reports. Confidence Low. [Glassdoor Recidiviz](https://www.glassdoor.com/Interview/Recidiviz-Interview-Questions-E4767885.htm)
- RVO Health: one analyst review from April 2026 lists a recruiter call, the hiring manager, a team interview, a technical interview of "average" difficulty, and an executive interview. The application form asks whether you can come to Charlotte, NC for an in-person interview. The posting names 2+ years of advanced SQL, BigQuery, dbt or semantic layers, experiments and on-site tests, and "LTV, retention, and churn". 1 report plus the posting. Confidence Low for the rounds, High for the posting. `career-data/reports/050-rvo-health-2026-12-18.md`, [Glassdoor RVO Health review](https://www.glassdoor.com/Interview/RVO-Health-Interview-E7975232-RVW103531738.htm)
- General: Interview Query says SQL is the question type asked most often, and that on-site loops cover SQL, statistics, analytics cases and behavioral questions in 3 to 5 hour-long interviews. Aggregator, search extract only (a direct read got HTTP 429). Confidence Low. [Interview Query data analyst questions](https://www.interviewquery.com/p/data-analyst-interview-questions)

Ranked parts for this role type: (1) live SQL (Recidiviz: 2 of 2 sources; RVO: technical round in 1 of 1 report), (2) live Python with pandas (Recidiviz says so outright), (3) interviews about you and your work (Recidiviz 3 to 4; RVO hiring manager, team and executive), (4) take-home with a follow-up (Recidiviz, as an alternative to the live round), (5) metrics, experiments and LTV questions (RVO and Recidiviz postings; no report yet).

**B. Senior or Risk Data Analyst (Capital One, Affirm, Freddie Mac)**

Capital One, official:

- The Virtual Job Tryout (VJT) arrives by email and takes 20 to 45 minutes on average. Its modules include "Work Your Business Case", "Manage Relationships", "Tell Us Your Story" and "Describe Your Approach". Interviews are virtual, on Zoom. Official, read 2026-12-23. Confidence High. [Capital One FAQ](https://www.capitalonecareers.com/faq)
- Business analyst hiring: a mini case of about 30 minutes, then a virtual Power Day with two or three more cases, a product strategy talk, and one or two behavioral interviews. Some positions add an hour-long virtual knowledge exam. Official, confirmed on 2026-12-16 in research note 11 (written for students and early-career hiring). Confidence High for BA, Medium for data analyst titles. [What to expect](https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101), `research/11-analyst-hiring.md`
- CodeSignal's Data Analytics Assessment (DAA) framework, which matches what Capital One candidates describe: 15 tasks, made up of 1 SQL task of 10 to 20 lines and 14 quiz tasks in 6 groups. The time limit is 70 minutes, and candidates are "not necessarily expected to complete all tasks". The quiz tasks run on data files and are meant to be tool agnostic ("Google Sheets, Microsoft Excel, R, or Python"). Scores run from 600 to 850. Official vendor paper, published August 2021 (Older). Confidence High for the format, Medium that Capital One still uses this exact version. [CodeSignal DAA framework (PDF)](https://discover.codesignal.com/rs/659-AFH-023/images/Data-Analytics-Skills-Evaluation-Framework-CodeSignal-Skills-Evaluation-Lab-Short.pdf)

Capital One, candidate accounts for Data Analyst and Senior Data Analyst, 2021 to 2025. These come from Glassdoor search extracts and two Blind threads, and they may overlap.

| Part | Accounts that name it | Notes |
|---|---|---|
| Online test | 5 | 3 describe a test with 1 SQL question and 14 other questions. One calls it a proctored CodeSignal test with 14 "data manipulation" questions, one says the 14 were statistics questions solved in Excel, and one Plano candidate calls them Excel multiple choice. 1 Blind reply says CodeSignal, 70 minutes, for a Senior Data Analyst (2021 to 2023, Older). 1 older account remembers a HackerRank test with 2 SQL and 2 Python questions. |
| Take-home "data challenge" | 5 or more | Python, about 10 days, "merge/clean your dataset and make a recommendation". It is then discussed or presented on Power Day. |
| Power Day of 4 rounds: 2 business cases, 1 behavioral, 1 data challenge | 4 | One says each round is 45 minutes with 10 minute breaks. The Blind post of Feb 7, 2025 lists 2 cases, 1 technical data challenge and 1 behavioral. |
| Cases are the hardest or most heavily weighted part | 2 to 3 | "More emphasis put on the case studies". The site's BI guide also records a McLean candidate who failed the final case, not SQL (`site/data/interview/bi-topics-4.js`). |
| Statistics, probability or card knowledge inside a round | 3 | A hypothesis testing scenario; probability and weighted average questions with charts; one round on debit and credit cards. |
| "Prepare Python-based analysis, not just database work" | 1 | |
| "Not as technical as I expected" (entry level) | 1 | |

Sources: [Glassdoor Capital One Data Analyst](https://static.glassdoor.com.br/Interview/Capital-One-Data-Analyst-Interview-Questions-EI_IE3736.0,11_KO12,24_IP4.htm), [Glassdoor Capital One Senior Data Analyst](https://static.glassdoor.at/Interview/Capital-One-Senior-Data-Analyst-Interview-Questions-EI_IE3736.0,11_KO12,31_IP3.htm), [Glassdoor review RVW98877306](https://www.glassdoor.co.uk/Interview/Capital-One-Interview-E3736-RVW98877306.htm) (search extracts that drew on several reviews; these are example pages the searches returned, and no single statement can be tied to one of them); [Blind: Power Day Senior Data Analyst, Feb 2025](https://www.teamblind.com/post/capital-one-power-day-senior-data-analyst-tfhixyvg); [Blind: CodeSignal for data analyst](https://www.teamblind.com/post/has-anyone-attempted-code-signal-assessment-for-data-analyst-position-at-capital-one-spwo1lm1). Confidence Medium. The pattern repeats across accounts and matches the vendor paper.

Affirm, 9 candidate accounts from Glassdoor search extracts and 1point3acres, 2016 to 2025. Only 3 are dated 2024 or 2025.

| Account | Year | What it names |
|---|---|---|
| Sr Risk Analyst | not shown | Recruiter, hiring manager, a "LeetCode medium" SQL round, then a case study |
| Analyst | 2025 | Hiring manager interview with SQL questions, a growth analytics case, a take-home |
| Analyst | 2024 | A case study over two days with a slide deck, then a rejection |
| Credit Risk Analyst (1point3acres) | Jan to Mar 2024 | Technical phone screen on Python and SQL (details behind a login) |
| Case content | not shown | Choose metrics that show a company's health, and how to measure them |
| Behavioral | not shown | Juggling priorities and keeping stakeholders informed |
| Analytics | 2018 (Older) | 24 hour exercise in Python, SQL or R, then a half day on site |
| Analytics | 2017 (Older) | Analysis of several datasets and a short presentation |
| Analytics | 2016 (Older) | On-site day opened with an analysis in Python |

Totals: case study 4 of 9; take-home or timed exercise 4 of 9; Python named 4 of 9; SQL named 3 of 9; presentation or slides 2 of 9. Sources: [Glassdoor Affirm Sr Risk Analyst](https://www.glassdoor.co.uk/Interview/Affirm-Sr-Risk-Analyst-Interview-Questions-EI_IE823564.0,6_KO7,22.htm) and [Glassdoor Affirm review RVW92265702](https://www.glassdoor.com/Interview/Affirm-Interview-E823564-RVW92265702.htm) (search extracts across several reviews; example pages only); [1point3acres Affirm credit risk](https://www.1point3acres.com/interview/thread/1036537) (read directly, details locked). Confidence Low to Medium.

- The Affirm Analyst (Risk & Analytics) posting is on the Trust and Safety team. It covers fraud and identity conversion, frameworks for tiered cutoffs on fraud ML models, experiments, metrics and dashboards, and asks for fluent SQL and Python. Posting. Confidence High. `career-data/reports/087-affirm-2026-12-22.md`

Freddie Mac:

- The process is a Talent Advisor screen, then a series of interviews with the hiring leader and team: technical questions, specific examples, and behavioral questions tied to values and competencies. Official, confirmed 2026-12-16. Confidence High. [Freddie Mac recruitment process](https://careers.freddiemac.com/us/en/blogarticle/understanding-freddie-macs-recruitment-process)
- 2025 reports, all for roles next to the data analyst one: live SQL and Python on beginner data manipulation (Senior Quantitative Analyst, April 2025); logistic regression, machine learning and SQL (Quantitative Analytics, September 2025); how you clean and prepare data (intern, April 2025). No 2025 report for the data analyst title was found. Search extract, 3 reports. Confidence Low. [Glassdoor Freddie Mac review RVW96564125](https://www.glassdoor.co.in/Interview/Freddie-Mac-Interview-E1585-RVW96564125.htm) (an example page the search returned)

Ranked parts for this role type: (1) business or analytics case (Capital One: 2 of 4 Power Day rounds in 4 accounts; Affirm: 4 of 9), (2) SQL, live or in a timed test (Capital One: 5 test accounts; Affirm: 3 of 9; Freddie Mac: 2 of 3), (3) take-home data challenge, then a discussion or presentation (Capital One: 5 or more; Affirm: 4 of 9), (4) behavioral (Capital One: 4; Freddie Mac: official), (5) Python data work (Affirm: 4 of 9; Capital One: data challenge), (6) statistics inside cases (Capital One: 3 accounts).

**C. Statistical and Data Specialist (Fairfax County) and the public sector in Northern Virginia**

- Fairfax County's steps. An HR analyst and the hiring supervisor screen applications against minimum and preferred qualifications in 10 business days. Supplemental answers "must be substantiated in your application". The Referred List "usually includes 10 to 15 applications". At least half of the list plus one must be interviewed. Interviews are "usually conducted by a panel of three or more people". Some processes include "a job-related exercise, written test, oral exam, performance test, and/or assessment center". References are checked before an offer and a background check comes after. The process ends in 6 to 8 weeks. The page describes a Referred List for each posting and says nothing about a standing eligibility list or how long a list lasts. Official, read 2026-12-23. Confidence High. [Fairfax hiring process overview](https://www.fairfaxcounty.gov/hr/hiring-process-overview)
- Posting 26-01265 says "Panel Interview and may include exercise", and names Excel, SPSS, Power BI, ArcGIS, survey software, grant reporting, and data quality and governance. Official, confirmed 2026-12-16. Confidence High. [Posting](https://www.governmentjobs.com/careers/fairfaxcounty/jobs/5450585/statistical-and-data-specialist-ii)
- Fairfax County Glassdoor reports, all roles, 2011 to 2026: three-person panels asking in turn; a timed writing exercise after the panel (1 account); a written part and a database entry test after the panel (1); payroll calculations for a payroll role (1); questions handed out before the interview, either as a set of seven to review or 15 minutes before the start (2). Search extract. Confidence Low to Medium. [Glassdoor Fairfax County](https://www.glassdoor.com/Interview/Fairfax-County-Virginia-Interview-Questions-E253855.htm)
- Arlington County runs a merit system with "multiple rounds of interviews", tries to keep hiring panels diverse, and takes 1 to 3 months. Official, read 2026-12-23. Confidence High. [Arlington application FAQ](https://www.arlingtonva.us/Government/Careers/3-Job-Seeker-Resources/Application-Tips-and-Frequently-Asked-Questions-FAQs). Its postings can list a written or oral test and a one-way video interview. Search extract. Confidence Low.
- Prince William County: reviews describe panels of about three after a phone screen, with reports from May and June 2025. Search extract. Confidence Low. [Glassdoor Prince William County](https://www.glassdoor.ca/Interview/Prince-William-County-Virginia-Interview-Questions-E144688.htm)
- Structured interviews, as OPM describes them: the same questions in the same order, a common rating scale, and panels. Official, confirmed 2026-12-16. [OPM structured interviews](https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/)
- Eligibility lists exist elsewhere. Montgomery County, Maryland fills vacancies from an eligible list until it expires. Search extract of an official page. Confidence Low. [Montgomery County candidate rating](https://www.montgomerycountymd.gov/HR/Recruitment/candidate-rating.html)

Ranked parts: (1) screening of the application and supplemental answers (official, every hire), (2) structured panel of three or more (official, usual), (3) behavioral and situational questions, sometimes handed out minutes before (2 accounts), (4) a written, performance or data exercise ("some processes"; 3 accounts), (5) references and background.

**D. Technology Product Analyst (Navy Federal)**

- Navy Federal's steps. Some positions require an assessment, which "will be noted in the job posting" and must be done before the application counts as complete. The recruiting team checks minimum qualifications. The business unit's hiring team decides "who will make up the interview panel". "Some roles may include multiple rounds of interviews". Interviews are by phone, Microsoft Teams video or in person. Official, read in the built-in browser 2026-12-23. This replaces the search-snippet version in note 11. Confidence High. [Navy Federal careers FAQ](https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/faqs)
- Navy Federal's interview guidance: "We may also ask a mix of opinion-based, hypothetical and behavioral-style questions". It recommends the STAR method and an elevator pitch, asks candidates to know the mission and values, and says "Avoid using AI tools or other external assistance". Official, read 2026-12-23. Confidence High. [Navy Federal interview guidance](https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/interview-guidance)
- Postings: 32243 asks for user stories and acceptance criteria, agile, reports and dashboards, and says "An assessment may be required" (`research/11-analyst-hiring.md`). 33203, the one applied to, is in Enterprise Data Governance: Python and SQL, pipelines, APIs, Azure or Databricks, data quality, and requirements with business units and data stewards (`career-data/reports/086-navy-federal-2026-12-22.md`).
- Glassdoor reports for analyst roles close to this one, some from 2011 to 2014 (Older): a 2 hour phone interview, then two assignments done on the spot in person (1); a recruiter, a team member on video, then a final round with 4 team members (1); a 45 minute interview with several team members and situational questions (1); "why Navy Federal" (several). Search extract. Confidence Low. [Glassdoor Navy Federal review RVW71555372](https://www.glassdoor.com/Interview/Navy-Federal-Credit-Union-Interview-E7281-RVW71555372.htm) (an example page the search returned)

Ranked parts: (1) panel interviews with behavioral, hypothetical and opinion questions (official), (2) an assessment if the posting lists one (official), (3) recruiter screen (official), (4) a technical talk on Python, SQL and data quality (posting topics; format unknown), (5) an on-the-spot work task (1 older account).

**E. AI Business Analyst (ELLKAY ePMO)**

- The posting: AI workflows in Asana (AI Studio, rules) for project intake, risk flags and executive reporting; requirements and process mapping; portfolio dashboards; baselines and time saved; data quality rules; Power BI and Excel preferred. Posting. `career-data/reports/063-ellkay-2026-12-21.md`
- No business analyst interview report for ELLKAY was found. Glassdoor rates its interviews across all roles as 100% positive with difficulty 4 of 5 (small sample), and one 2024 review was asked about project management methods. Search extract. Confidence Low. [Glassdoor ELLKAY](https://www.glassdoor.co.in/Interview/ELLKAY-Interview-Questions-E280682.htm)
- A hiring-side BA interview guide (OfferZen, March 20, 2026) lists four stages: a screening call; technical skills (INVEST user stories, clear acceptance criteria, BPMN, flowcharts and swimlanes, AS-IS versus TO-BE, Scrum events, Kanban); assessments and cases (an on-site case, a take-home, a client role play with a whiteboard); and a final round on soft skills. It does not mention SQL, UAT or Jira. Official guide from a hiring platform, read 2026-12-23. Confidence Medium. [OfferZen BA interview guide](https://docs.offerzen.com/en/articles/14133944-interview-guide-for-business-analysts)

Ranked parts (general BA evidence, not ELLKAY's own): (1) screening, (2) requirements, user stories and process maps, (3) a case, take-home or role play, (4) the final round on stakeholders and persuasion.

**F. Workforce analytics (Hilton, Analyst, Workforce Insights & Analytics)**

- The posting: weekly and monthly workforce and recruiting reports, dashboards, data audits, ad hoc requests and report automation. Required: Excel with pivot tables and VLOOKUP. Preferred: Power BI or Tableau; SQL, Power Query, Alteryx; workforce metrics (headcount, turnover, forecasting). No coding test is mentioned. Posting. Confidence High. `career-data/reports/068-hilton-2026-12-22.md`
- About 7 Hilton analyst reports, mostly 2023 and 2024 (Older): a HireVue one-way video (3 accounts, with 5 or 6 questions, 30 seconds to 1 minute to prepare and 2 minutes to answer); a 20 minute recruiter screen, then a 30 minute behavioral talk with the manager (1); a phone screen on pay, duties and team (1); for the LAUNCH analytics rotation, a case with data and a PowerPoint, and a "Superday" on Teams (1 or 2); a database marketing analyst asked about SQL experience and one function (May 2024, 1). None is for workforce or people analytics. Search extract. Confidence Low. [Glassdoor Hilton LAUNCH analytics](https://www.glassdoor.co.in/Interview/Hilton-LAUNCH-Program-Analytics-Previous-Rotational-Analyst-Interview-Questions-EI_IE330.0,6_KO7,59.htm), [Glassdoor Hilton review RVW94745026](https://www.glassdoor.sg/Interview/Hilton-Interview-E330-RVW94745026.htm) (example pages the searches returned)

Ranked parts: (1) one-way video (3 of about 7), (2) recruiter screen (2), (3) hiring manager, behavioral (1 or more), (4) questions on SQL and tools (1), (5) a case with slides (1, rotation program only).

**G. BI Analyst (Onebrief)**

- The posting: own the metrics catalog and data lineage; close instrumentation gaps; answer ad hoc questions; turn repeat requests into SQL models and dashboards; analyze pricing and packaging. It asks for complex SQL (joins, window functions, CTEs, tuning), SaaS and finance metrics (ARR, retention, unit economics), and AI assistants for SQL "with verification". Posting. Confidence High. `career-data/reports/078-onebrief-2026-12-22.md`
- Onebrief reports: a recruiter screen, then a coding interview, and a rejection at the coding step. The role is not stated and is probably engineering. The process took about a week, and one 2026 report says "Difficult". Search extract. Confidence Low. [Glassdoor Onebrief](https://www.glassdoor.com/Interview/Onebrief-Interview-E4302037-RVW63560344.htm) (an example page the search returned)
- For BI titles in general, the site already counts SQL in 43 of 46 postings and ten published take-home grading guides (research note 32). `site/data/paths.js`, `site/data/interview/bi-topics-4.js`

### Inferences

- For every role type except the public sector and Hilton, plan on a SQL round, live or timed, before anything else. For Capital One, Affirm and Recidiviz, add Python data work.
- Business cases decide the result at Capital One more than SQL does: 3 accounts say so, and the site already records one McLean candidate who failed the final case.
- The public sector gate is the written application and the panel, not a coding test. Expect questions to be read the same way to every candidate, sometimes handed out shortly before, and possibly a written or data exercise.
- Navy Federal's page asks candidates not to use AI tools in interviews, while Onebrief's posting wants AI-written SQL that you check. The site's `ai-tools` subject should say that the rules differ by employer.
- Hilton's analyst hiring may start with a recorded video, so practicing short timed spoken answers is useful there.

### Gaps

- No Glassdoor, Reddit or 1point3acres page could be read directly, so every count of candidate reports here is small and second hand. Counts such as "4 of 9" are counts of distinct accounts in search extracts, not of whole report pages.
- No report was found for these exact jobs: Hilton workforce analytics, ELLKAY AI BA, Onebrief BI analyst, Navy Federal Technology Product Analyst, Freddie Mac data analyst (2025), or Fairfax Statistical and Data Specialist.
- Capital One does not say publicly that it uses CodeSignal's DAA. The match rests on candidate accounts. The DAA paper is from 2021, and a prep site says CodeSignal now also sells an "AI-assisted" version ([PracHub](https://prachub.com/resources/codesignal-data-analytics-assessment-csv-tasks-coding-and-practice), aggregator, not verified).
- Prince William County's process for analyst jobs is unknown beyond panel reports. The owner's PWC "IT Analyst" job is an Oracle HCM reporting and testing role (`career-data/reports/107-prince-william-county-2026-12-22.md`).

## (2) Topic frequency table

### Takeaway

Inside SQL screens, the counted evidence says "split a metric by a dimension" and "divide one total by another" make up most questions (19 of 30 in one count). Ranking comes next, and time windows such as running totals and period change are rare. Excel matters most for Hilton and Fairfax, and as the tool for Capital One's timed quiz. Statistics stays at the level of reading a test: p-values, t-tests and confidence intervals. Experiment design matters for RVO, Affirm and Recidiviz. BA interviews test user stories, acceptance criteria and process maps.

### Cited Findings

**Topic frequency across the evidence gathered (the counts are of sources or accounts, not of all interviews)**

| Topic | Evidence and count | Role types where it matters | Confidence |
|---|---|---|---|
| SQL: breakdown (GROUP BY a dimension, often by date) | 12 of 30 SQL questions in 11 interviews ([LearnSQL](https://learnsql.com/blog/sql-metrics-real-interviews)) | All | Medium (small, Bay Area tech sample) |
| SQL: ratio (rate, share, conversion) | 7 of 30 (LearnSQL) | All, Affirm (conversion) | Medium |
| SQL: single KPI | 4 of 30 (LearnSQL) | All | Medium |
| SQL: rank or top N per group (ROW_NUMBER, RANK) | 4 of 30 (LearnSQL); window functions in the DAA SQL list ([CodeSignal](https://discover.codesignal.com/rs/659-AFH-023/images/Data-Analytics-Skills-Evaluation-Framework-CodeSignal-Skills-Evaluation-Lab-Short.pdf)) | All | Medium |
| SQL: running total, moving average, change from last period (LAG) | 1 + 1 + 1 of 30 (LearnSQL); "window aggregate functions" in the DAA list | All | Medium (rarer than prep sites suggest) |
| Joins and grain (no double counting) | 4 of 14 DAA quiz tasks are merges or joins, plus joins in the SQL task (CodeSignal); LearnSQL's author says breakdown and ratio questions test joining without inflating totals | All | High |
| Conditional aggregation (CASE inside SUM or COUNT) | 2 of 14 DAA quiz tasks; IF and CASE in the DAA SQL list (CodeSignal) | Capital One, all | Medium |
| Missing values and NULLs | "handling missing values" in DAA quiz group 3 (CodeSignal) | All | Medium |
| Retention, cohort, LTV, churn | RVO posting ("LTV, retention, and churn"); Onebrief posting (retention); not counted by LearnSQL | RVO, Onebrief | Low |
| Funnel conversion | Affirm posting (fraud and identity conversion); Affirm 2025 growth analytics case (1) | Affirm, RVO | Low |
| Dedup, latest row per key | DAA "ensuring each row of data has appropriate identifiers" (CodeSignal); no report | All | Low |
| Self join | Only in prep material for Freddie Mac ([DataLemur](https://datalemur.com/blog/freddie-mac-sql-interview-questions), practice questions, not real ones) | Freddie Mac | Low |
| "LeetCode medium" SQL | Affirm (1 account); Capital One "1 SQL leet code question" (1) | Affirm, Capital One | Low |
| Python with pandas, live or take-home | Recidiviz form (stated); Capital One data challenge (5 or more accounts name it, 2 say it is in Python); Affirm (4 of 9 name Python); Freddie Mac 2025 (1) | Recidiviz, Capital One, Affirm, Freddie Mac | Medium to High |
| Excel: pivot tables and VLOOKUP | Hilton posting (required); one Glassdoor question page on an Excel interview with cleaning, pivots, VLOOKUP or INDEX-MATCH, conditional formatting and charts ([Glassdoor question](https://www.glassdoor.com/Interview/Excel-focused-interview-testing-data-analysis-skills-through-practical-problems-data-cleaning-pivot-tables-VLOOKUP-INDEX-QTN_8583568.htm), employer unknown) | Hilton, Fairfax | Medium |
| Excel used to answer a timed quiz | Capital One (2 accounts); DAA designed for spreadsheets or code (CodeSignal) | Capital One | Medium |
| Power Query | Hilton (preferred) | Hilton | Low |
| Business case with arithmetic, ending in a recommendation | Capital One official; Power Day 2 of 4 rounds (4 accounts); Affirm 4 of 9; VJT "Work Your Business Case" (official) | Capital One, Affirm | High |
| Metric definition and a metrics catalog | Recidiviz form (usage and impact metrics); Onebrief posting (metrics catalog, lineage) | Recidiviz, Onebrief | Medium |
| "Why did this number move?" | Capital One cases (official case format, 4 Power Day accounts); Affirm cases (4 of 9); the site's BI guide cites more employers (`site/data/interview/bi-topics-4.js`) | All | Medium |
| A/B test design and reading | RVO, Affirm, Recidiviz postings; Capital One hypothesis testing scenario (1); 7% of 2,585 data analyst ads name A/B testing (`site/data/interview/bi-topics-4.js`) | RVO, Affirm, Recidiviz | Medium |
| Basic inference (t-test, p-value) | 2 of 14 DAA quiz tasks; "basic statistical inference (e.g., t-tests and p-values)" (CodeSignal); 38% of 2,585 data analyst ads name statistics (site note 32) | All | High |
| Regression | Freddie Mac quant: logistic regression (1, 2025) | Freddie Mac, Affirm (model cutoffs) | Low |
| Market sizing | No report among the targets | none | Low (absence) |
| User stories, acceptance criteria | OfferZen guide; Navy Federal 32243 posting; Salesforce BA training ([Trailhead](https://trailhead.salesforce.com/content/learn/modules/user-story-creation/construct-a-user-story)) | ELLKAY, Navy Federal | Medium |
| Process maps (BPMN, swimlanes, AS-IS and TO-BE) | OfferZen guide; ELLKAY posting (process mapping) | ELLKAY | Medium |
| Agile events, Kanban | OfferZen guide; Navy Federal 32243 (agile) | ELLKAY, Navy Federal | Medium |
| UAT, Jira | No interview source found; Jira is in the Cisco posting in note 11 only | ELLKAY, Navy Federal | Low |
| Structured panel, behavioral, situational | Fairfax official; Navy Federal official; OPM | Fairfax, Navy Federal | High |
| Written or performance exercise | Fairfax official ("some processes"); 3 Fairfax accounts | Fairfax | Medium |
| One-way recorded video | Hilton (3 accounts); Arlington postings (search extract); Capital One FAQ (Customer Care only) | Hilton | Low to Medium |

**SQL patterns, in detail**

- In 11 data analyst interviews with SQL screens (November 2023 to April 2025; MAANG 4, Big Tech 2, Tech 2, Cybersecurity 1, Startup 1, FinTech 1; "Bay Area"), 30 SQL questions were counted: breakdown 12 (40%), ratio 7 (23%), KPI 4, rank 4, running total 1, moving average 1, percent change 1. Retention, funnels, dedup, self joins and NULL handling were not counted as patterns. [LearnSQL](https://learnsql.com/blog/sql-metrics-real-interviews)
- The DAA's SQL task expects selecting, filtering and sorting; aggregate and count functions; IF and CASE; string functions; subqueries; inner, left, right and outer joins; window functions and window aggregate functions. It leaves out "complex queries" and JSON or XML. Expected time is 15 to 25 minutes. [CodeSignal DAA](https://discover.codesignal.com/rs/659-AFH-023/images/Data-Analytics-Skills-Evaluation-Framework-CodeSignal-Skills-Evaluation-Lab-Short.pdf)
- No source counts dedup, date bucketing, self joins or NULL traps separately. They are common in prep material but not measured.

**Excel tests, in detail**

- Among the target employers, only Capital One's online test is both timed and open to spreadsheets: 70 minutes, data files, and candidates who solved the quiz in Excel. Fairfax says a selection "may include" a performance test, and one Fairfax account mentions a database entry test. No evidence of a timed Excel test was found for Hilton, Navy Federal, Affirm, RVO, Recidiviz, Onebrief or ELLKAY. Sources as in section 1.
- Vendors sell timed Excel tests (for example Kenexa Prove It and TestDome) and describe them as covering VLOOKUP, pivot tables and formulas ([JobTestPrep](https://www.jobtestprep.com/kenexa-excel-test), [TestDome](https://www.testdome.com/tests/microsoft-excel-test/132), [Indeed for employers](https://www.indeed.com/hire/c/info/proficiency-in-excel)). Who uses them for these jobs is unknown. Confidence Low.

**Metrics and product cases, in detail**

- Capital One says the case answer is a recommendation with reasons, and that the process matters as much as the answer (official, note 11). Candidates describe probability and weighted averages with charts inside the cases (1 account).
- Affirm's cases ask which metrics show a company's health, or pose a growth analytics problem (2 accounts).
- Guardrail metrics and sizing are not named in any report found for these employers. The experiment literature calls the main decision metric the Overall Evaluation Criterion ([Kohavi et al. 2009](https://ai.stanford.edu/~ronnyk/2009controlledExperimentsOnTheWebSurvey.pdf), p. 149).

**Statistics, in detail**

- The DAA expects "basic statistical concepts" (min, max, average, median, percentages, ratios) and "basic statistical inference (e.g., t-tests and p-values)". It leaves out "complex statistical analyses or machine learning algorithms". [CodeSignal DAA](https://discover.codesignal.com/rs/659-AFH-023/images/Data-Analytics-Skills-Evaluation-Framework-CodeSignal-Skills-Evaluation-Lab-Short.pdf)
- Sample size: n = 16 x sigma squared / delta squared per variant, at 95% confidence and 80% power. For 90% power, use 21 instead of 16. Filtering out users who never saw the change lowers the variance. [Kohavi et al. 2009](https://ai.stanford.edu/~ronnyk/2009controlledExperimentsOnTheWebSurvey.pdf), pp. 151 to 152.
- Chi-square test: SciPy's `chi2_contingency` is a "Chi-square test of independence of variables in a contingency table" of observed counts. It is commonly used only when observed and expected counts per cell are at least 5, and the Yates correction applies to 2 x 2 tables. [SciPy docs](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.chi2_contingency.html)

**Pandas, in detail**

- `pandas.merge(validate=...)` checks that merge keys are unique ("one_to_one", "one_to_many", "many_to_one"). `indicator=True` adds a `_merge` column with "left_only", "right_only" or "both". [pandas docs](https://pandas.pydata.org/docs/reference/api/pandas.merge.html)
- A prep site describes pandas screens as 45 to 60 minutes built around groupby, merge and anti-joins, with a focus on join cardinality and clear denominators. Aggregator. Confidence Low. [PracHub](https://prachub.com/resources/pandas-interview-questions-for-data-analysts-joins-groupby-and-messy-data)

**Public sector, in detail**: see section 1, part C. **BA topics, in detail**: see section 1, part E.

### Inferences

- The SQL depth needed for these jobs is "correct totals at the right grain", not puzzle speed. That fits an owner who is weak at LeetCode, except for Affirm's reported "LeetCode medium" SQL round.
- Statistics depth: interpret a p-value and a confidence interval, choose between a t-test and a chi-square test, and know roughly how sample size grows. Deeper experiment design (power, guardrails, quasi-experiments) matters only for RVO, Affirm and Recidiviz.
- Pandas matters about as much as SQL at Recidiviz, and as the tool of the take-home at Capital One.

### Gaps

- No source counts SQL patterns for banks, government or HR analytics. The only counted sample (LearnSQL) is Bay Area tech.
- No 2025 or 2026 source says how often analyst interviews include an Excel test. Vendor pages are not evidence of use.
- The BLS JOLTS definitions page does not say what the separations rate is divided by, so a turnover-rate formula is not verified here ([BLS JOLTS definitions](https://www.bls.gov/jlt/jltdef.htm)).
- Interview Query's claim that SQL comes up "85% of the time" could not be read directly (HTTP 429).

## (3) Gaps on the site

### Takeaway

The site is already strong on SQL (39 quiz questions and 16 exercises, including cohort retention, dedup, sessions and gaps-and-islands), on business case arithmetic, and on reading a test. The biggest gaps are: a timed online-test simulation; pandas drills tagged for analysts; experiment design (sample size, choosing the test); funnel cases; fintech fraud and risk; public sector panel and written exercises; BA craft (stories, acceptance criteria, process maps); hands-on Excel; and workforce (HR) metrics.

### Cited Findings

What the site holds now (repo files, counted 2026-12-23):

- The `data-analyst` family has the rounds recruiter, SQL or Excel test (more: sql, excel; less: tests, reconcile, code-data), numbers and tools (more: reconcile, dash, stats, powerbi; less: metrics, looker, model, quality, aidata), business case (more: bizcase, metrics, stats; less: payments, credit, gov, explain), take-home (more: takehome, reconcile, dash; less: quality, stats) and final. Its `sure` line says "No count of reports". `site/data/paths.js`
- Question counts: `q/sql.js` 39, `q/stats.js` 13, `q/case.js` 12, `q/excel.js` 9, `q/metrics.js` 8, `q/saas.js` 8, `q/dashboards.js` 9, `q/bi.js` 19, `q/analysis.js` 7 (5 of them about cabinets, kW, freight and power), `q/delivery.js` 10 (Scrum, Kanban, waterfall), `q/ba.js` 4 (1 on Scrum, 3 on NCUA interest rate risk), `q/govdata.js` 4. `site/data/q/`
- Exercises: 16 SQL exercises (`scen/sql.js`, including next-month retention by cohort, duplicates, 7-day rolling average and sessions), 4 written business cases (`scen/case.js`), and about 33 BI items (`scen/bi-ae.js`, including "Paid conversion fell", "Read a test before the launch meeting", "Total a messy file without pandas" and "Two hours for a take-home"). The 16 script exercises in `scen/script.js` are tagged only for support, devops and solutions, none for analyst.
- Study guide `guide/analyst.js` has 12 sections: ana-sql, ana-stats, ana-excel, ana-bi, ana-case, ana-pay, ana-credit, ana-sales, ana-ba, ana-gov, ana-hiring, ana-behav.
- Keyword counts across `site/data` (q, scen, guide, interview, t): "funnel" 1 file (sales funnel only); "BPMN" 0; "swimlane" 0; "process map", "as-is" or "to-be" 0; "elicit" 0; power or minimum detectable effect only in the terms file `t/stats.js`; "chi-square" 1 file (`interview/bi-topics-4.js`); multiple testing 0; quasi-experiment or difference-in-differences 0; "headcount" 1; turnover or attrition 1 file; HireVue 0; median or percentile in SQL items 0; "conditional formatting" 1 file; "KSA" 0.

### Inferences

The list of additions:

ADD | tests (new section "Data analytics online test") | A 70-minute mock in the DAA shape: one small table with 6 quick questions (cleaning, basic statistics, totals), one SQL task of 10 to 20 lines, then 3 to 5 linked tables with 8 questions (4 merges, 2 conditional totals, 2 on a t-test or p-value). Answer in a spreadsheet or pandas, with a note that finishing everything is not expected and scores run 600 to 850 | [CodeSignal DAA](https://discover.codesignal.com/rs/659-AFH-023/images/Data-Analytics-Skills-Evaluation-Framework-CodeSignal-Skills-Evaluation-Lab-Short.pdf); 5 Capital One test accounts (section 1) | More important

ADD | code-data | Six pandas drills with tested answers, tagged for analyst: a groupby ratio with the right denominator; merge with `validate` and row counts before and after; an anti-join with `indicator`; the latest row per id; monthly buckets; missing versus zero | Recidiviz form ("SQL & Python (Pandas library)"); Capital One Python data challenge; Affirm 4 of 9 name Python; no analyst-tagged script exercise exists | More important

ADD | stats | Experiment design: sample size per group (16 x sigma squared / delta squared, 80% power), what happens when the effect halves; choosing a t-test for means versus a chi-square test for counts; one primary metric plus guardrails; several metrics at once; analyzing only exposed users | [Kohavi et al. 2009](https://ai.stanford.edu/~ronnyk/2009controlledExperimentsOnTheWebSurvey.pdf); [SciPy](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.chi2_contingency.html); RVO, Affirm and Recidiviz postings; the site has no quiz item on power or on choosing a test | More important for RVO, Affirm, Recidiviz; Less important for Fairfax, Hilton

ADD | bizcase | A funnel case and a funnel SQL exercise: step conversion, overall conversion, the step that broke, and a "the number dropped" tree that starts with data checks. Plus one case on "which three metrics show this business is healthy" | LearnSQL (ratio plus breakdown are 19 of 30); Affirm cases (4 of 9); Affirm posting (conversion); "funnel" appears once on the site | More important

ADD | new subject `risk` (fintech fraud and credit risk), or a new part of `credit` | Approval rate versus fraud loss when the cutoff moves; precision and recall at a threshold; tiered cutoffs; chargebacks; loss by vintage for short loans | Affirm posting (tiered cutoffs on fraud models, experiments); Capital One card round (1 account); the `credit` subject covers mortgages only | More important for Affirm; Can skip for Fairfax, Hilton, ELLKAY

ADD | gov | Public sector panel practice: questions handed out 10 to 15 minutes before; answers scored against a written guide; a 20 to 30 minute written exercise (turn a table into a memo for a board, with small cells suppressed); an Excel performance task; SPSS and ArcGIS basics as Less important | [Fairfax hiring overview](https://www.fairfaxcounty.gov/hr/hiring-process-overview); Fairfax accounts (timed writing exercise, questions in advance, data entry test); [OPM](https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/); `q/govdata.js` has 4 questions and no written exercise | More important (the Fairfax application is in progress)

ADD | pm-agile (or a new subject `ba-craft`) | Turn a vague request into 3 user stories with INVEST checks and Given, When, Then acceptance criteria; an AS-IS and TO-BE swimlane map; a UAT plan with traceability; elicitation questions; Jira basics (epic, story, workflow) | [OfferZen](https://docs.offerzen.com/en/articles/14133944-interview-guide-for-business-analysts); ELLKAY posting (process mapping); Navy Federal 32243 (stories and acceptance criteria); 0 site hits for BPMN, swimlanes or process maps | More important for ELLKAY and Navy Federal; Can skip for pure data analyst jobs

ADD | excel | A timed, hands-on workbook (30 minutes): clean numbers stored as text and dates; SUMIFS and COUNTIFS; XLOOKUP with a not-found value; a pivot by month with percent of total; conditional formatting to flag outliers; a chart choice; Power Query append | Hilton posting (pivots and VLOOKUP required, Power Query preferred); Fairfax posting (Excel); Capital One quiz done in Excel; Glassdoor Excel interview question page; the site has 9 multiple-choice questions and no workbook task | More important for Hilton and Fairfax

ADD | metrics (new part "Workforce and recruiting metrics") | Headcount at a date versus average headcount; separations split into quits, layoffs and discharges, and other separations; the turnover rate and its denominator; time to fill; offer acceptance; requisition aging; small-group privacy | Hilton posting (headcount, turnover, forecasting); [BLS JOLTS definitions](https://www.bls.gov/jlt/jltdef.htm); "headcount" has 1 hit on the site | More important for Hilton

ADD | takehome | Presenting a take-home: 5 slides in 10 minutes (question, answer, evidence, caveats, recommendation), then a list of follow-up questions to defend against | Capital One data challenge round on Power Day (4 accounts); Affirm slides (2 of 9); Hilton case with PowerPoint (1); Recidiviz take-home plus follow-up (official) | More important

ADD | rounds-analyst (ana-hiring) | Per employer stages with counts from this note: Capital One (VJT or online test, data challenge, Power Day), Affirm, Recidiviz, RVO, Freddie Mac, Navy Federal (assessment in the posting, panel, no AI tools), Fairfax and Arlington (panel, exercises), Hilton (one-way video) | this note, section 1 | More important

ADD | tests (one-way video) | A recorded-answer drill: 5 to 6 questions, 30 to 60 seconds to prepare, 2 minutes to answer | Hilton (3 accounts); Arlington postings (search extract) | Less important

ADD | ai-tools | Say that employers differ: Navy Federal asks candidates not to use AI tools in interviews, while Onebrief's posting wants AI-assisted SQL that you check | [Navy Federal guidance](https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/interview-guidance); Onebrief posting | Less important

ADD | sql | Three or four items on patterns the site lacks: funnel step conversion; "within 7 days of signup" joins; median with `percentile_cont`; a pivot made with SUM(CASE ...) | LearnSQL; DAA conditional aggregation; 0 median or percentile items, no product funnel | Less important (SQL is already well covered)

ADD | stats | Reading a logistic regression output (odds, probability, and where the cutoff sits) | Freddie Mac quant report 2025 (1); Affirm posting (model cutoffs) | Less important

### Gaps

- Whether `q/analysis.js` (5 of 7 questions about data centers) feeds the analyst Excel page by design. The `excel` subject takes `all: 'excel analysis'`, so data center items show up for analysts.
- Whether the BI guide's `stats` topic (bi-topics-4) already covers power and guardrails in its longer text. The keyword count found "guardrail" in it, but no quiz item tests these topics.

## (4) Tag changes

### Takeaway

Promote `code-data` and `tests` in the analyst test round, add BA craft to the analyst and business operations families for product and BA titles, give the public sector its own round, and mark the NCUA questions and the payment network economics as Can skip for these jobs.

### Cited Findings

- Current lists are as quoted in section 3 from `site/data/paths.js`.
- ELLKAY's "AI Business Analyst" matches the `bizops` family through the pattern "ai business". Navy Federal's "Technology Product Analyst" matches `data-analyst` through "product ... analyst". Hilton, Affirm, Recidiviz, RVO, Freddie Mac and Fairfax titles also match `data-analyst`, and Onebrief's "Business Intelligence Analyst" matches `analytics-eng`. Prince William County's "IT Analyst" matches `support` through "\bIT (support|technician|analyst|specialist)". `site/data/paths.js`
- In `bizops`, `salesops` is in "more" for the take-home and technical rounds. `site/data/paths.js`

### Inferences

TAG | data-analyst / test | code-data | less | more, why: "Recidiviz says live SQL and pandas; Capital One's data challenge is in Python" | Recidiviz form; Capital One accounts

TAG | data-analyst / test | tests | less | more, why: "Capital One: 1 SQL task and 14 quiz tasks in 70 minutes; Navy Federal lists any assessment in the posting" | CodeSignal DAA; Navy Federal FAQ

TAG | data-analyst / test | excel | more | more (keep), add why: "Hilton requires pivot tables and VLOOKUP; Fairfax names Excel" | Hilton and Fairfax postings

TAG | data-analyst / tech | pm-agile | none | less, why: "For product and technology analyst titles: user stories and acceptance criteria" | Navy Federal 32243 posting

TAG | data-analyst / tech | stats | more | more (keep), add why: "Basic inference only: t-tests and p-values (CodeSignal); experiment design for RVO, Affirm, Recidiviz" | CodeSignal DAA; postings

TAG | data-analyst / case | credit | less | less (keep), why changed to "For mortgage lenders (Freddie Mac)"; add the new `risk` subject as less, why "For fintech fraud and credit (Affirm)" | Affirm posting

TAG | data-analyst / case | payments | less | Can skip unless the job is at a card network | The tracker shows the Capital One senior payments job skipped; no current target asks about network economics

TAG | data-analyst / (new round "Structured panel and written exercise", public sector) | gov | less (in case) | more, together with stories, writing and explain; excel as less | Fairfax hiring overview; Fairfax accounts

TAG | data-analyst / takehome | explain | none | more, why: "You present it: Capital One's data challenge round, Affirm's slides" | Capital One and Affirm accounts

TAG | data-analyst / final | stories | more (kind final) | more (keep), add why: "Navy Federal asks opinion, hypothetical and behavioral questions and suggests STAR" | Navy Federal guidance

TAG | bizops / tech | pm-agile | none | more, why: "Business analyst titles: stories, acceptance criteria, process maps" | OfferZen; ELLKAY posting

TAG | bizops / tech and takehome | salesops | more | less, why: "Only for sales or revenue operations titles" | ELLKAY posting has no sales content

TAG | bizops / case | pm-agile | less | more for AI and business analyst titles | OfferZen (case, take-home, role play on requirements)

TAG | analytics-eng / tools | aidata | less | more if the posting names AI-written SQL (Onebrief) | Onebrief posting

TAG | data-analyst / tech | pm-agile items from `q/ba.js` on NCUA interest rate risk (3 of 4) | none (they reach the `pm-agile` subject through `all: 'delivery ba'`) | Can skip for Navy Federal 33203 | The posting is data governance; Navy Federal's guidance names behavioral, hypothetical and opinion questions, not regulation

TAG | data-analyst / sure line | (text) | "No count of reports" | Replace with the counts in section 1 of this note | this note

### Gaps

- Whether the PWC IT Analyst job (Oracle HCM reports, testing and tier-3 support) should route to `support` or to `bizops` ("applications analyst"). That is a design choice for the owner. Nothing about PWC's analyst interviews was found.

## (5) Practice item ideas (original, by type)

### Takeaway

Fifteen new items, each built on one checked fact. They cover the timed test, pandas, experiment design, funnels, fraud cutoffs, public sector exercises, BA craft, Excel and workforce metrics.

### Cited Findings

P1. Type: timed mock test (70 minutes, data files plus one SQL box). Item: a made-up loan or orders dataset; 6 single-table questions, 1 SQL task, 8 questions across 3 tables, 2 of them a t-test reading. Fact: the DAA has 1 SQL task and 14 quiz tasks, 70 minutes at most, with no expectation of finishing, and scores from 600 to 850. Source: [CodeSignal DAA framework](https://discover.codesignal.com/rs/659-AFH-023/images/Data-Analytics-Skills-Evaluation-Framework-CodeSignal-Skills-Evaluation-Lab-Short.pdf)

P2. Type: multiple choice, "which test fits". Item: three result tables (approved or declined counts by page version; average basket value per user in two groups; a 2 x 2 table with one cell expecting 3). Pick a chi-square test, a two-sample t-test, or "the cell counts are too small for this test". Fact: `chi2_contingency` tests independence in a table of observed counts; it is commonly used only when expected counts are at least 5; Yates correction applies to 2 x 2 tables. Source: [SciPy docs](https://docs.scipy.org/doc/scipy/reference/generated/scipy.stats.chi2_contingency.html)

P3. Type: calculation. Item: standard deviation 0.3 and an effect to detect of 0.01. Find the users per group, then the number when the effect halves, then the number for 90% power. Fact: n = 16 x sigma squared / delta squared per variant (95% confidence, 80% power); use 21 for 90% power; halving delta multiplies n by 4. Source: [Kohavi et al. 2009, p. 152](https://ai.stanford.edu/~ronnyk/2009controlledExperimentsOnTheWebSurvey.pdf)

P4. Type: judgment. Item: a checkout change was tested on all site visitors, and most never reached checkout. Which group should the analysis use, and why? Fact: filtering out users who were not exposed lowers the variance of the main metric and makes the test more powerful. Source: [Kohavi et al. 2009, p. 151](https://ai.stanford.edu/~ronnyk/2009controlledExperimentsOnTheWebSurvey.pdf)

P5. Type: pandas exercise with a tested answer. Item: join orders to a product list that secretly holds one product twice; catch it with `validate="many_to_one"`, then list orders with no product using `indicator=True`, then report row counts before and after. Fact: `validate` checks that keys are unique; `indicator` adds `_merge` with "left_only", "right_only" or "both". Source: [pandas.merge docs](https://pandas.pydata.org/docs/reference/api/pandas.merge.html)

P6. Type: SQL and pandas pair. Item: monthly approval rate by channel, where the trap is a denominator taken after a join that duplicates applications. Write it once in SQL with SUM(CASE ...) and once in pandas. Fact: conditional aggregation is 2 of the 14 DAA quiz tasks, and merges are 4. Source: [CodeSignal DAA framework](https://discover.codesignal.com/rs/659-AFH-023/images/Data-Analytics-Skills-Evaluation-Framework-CodeSignal-Skills-Evaluation-Lab-Short.pdf)

P7. Type: SQL exercise. Item: an events table (visit, application, approval, first payment); compute users at each step, step conversion and overall conversion, and find the step that fell this week. Fact: in 30 SQL questions from 11 data analyst interviews, breakdown (12) and ratio (7) questions were the most common. Source: [LearnSQL](https://learnsql.com/blog/sql-metrics-real-interviews)

P8. Type: ordering. Item: put six steps of "approvals fell 8% this week" in order: confirm the definition and the data load; split by segment to check for a mix shift; find the funnel step; look for outside causes; size the effect; recommend and name a risk. Fact: Capital One wants a recommendation with reasons, and says the process matters as much as the answer. Source: [Capital One case tips](https://www.capitalonecareers.com/7-tips-to-ace-your-case-interview-101) (checked 2026-12-16 in note 11)

P9. Type: presentation drill. Item: a two-hour practice take-home, then 5 slides in 10 minutes, then 8 follow-up questions to answer out loud (why this cleaning rule, what if the data is late, what would change the recommendation). Fact: Recidiviz's technical stage can be a take-home project followed by a follow-up interview. Source: [Recidiviz careers](https://www.recidiviz.org/careers)

P10. Type: judgment with a table (fintech risk). Item: score bands with applications, approvals, fraud rate and good customers declined; choose one cutoff, or two tiers with extra checks in the middle, under a fraud-loss limit; compute precision and recall at the chosen cutoff. Fact: Affirm's Risk & Analytics posting describes frameworks for tiered cutoffs on fraud ML models, plus experiments. Source: posting as recorded in `career-data/reports/087-affirm-2026-12-22.md`

P11. Type: timed written exercise (public sector, 25 minutes). Item: a table of client counts by ZIP code and year, some cells below 5; write a 150-word memo for a board member that suppresses small cells, states the denominator and gives one recommendation. Fact: Fairfax says some selections include a job-related exercise, written test, oral exam, performance test and/or assessment center, and that panels usually have three or more people. Source: [Fairfax hiring process overview](https://www.fairfaxcounty.gov/hr/hiring-process-overview)

P12. Type: structured panel simulation. Item: 6 questions shown 15 minutes before the start; answer each in 2 to 3 minutes; score yourself 1 to 5 against anchors written in advance (for example, "names their own actions and a measured result"). Fact: structured interviews ask every candidate the same questions in the same order and rate them on a common scale, often with a panel. Source: [OPM structured interviews](https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/)

P13. Type: BA writing exercise. Item: a request to automate project intake. Write 3 user stories, check each against INVEST, give each at least one pass-or-fail criterion in Given, When, Then form, and sketch the AS-IS and TO-BE process in 3 swimlanes. Fact: OfferZen's BA guide lists INVEST stories, acceptance criteria, BPMN, flowcharts, swimlanes and AS-IS versus TO-BE as technical interview topics; Salesforce says every user story should have at least one acceptance criterion, and that vague criteria leave no way to tell when a story is done. Sources: [OfferZen](https://docs.offerzen.com/en/articles/14133944-interview-guide-for-business-analysts), [Salesforce Trailhead](https://trailhead.salesforce.com/content/learn/modules/user-story-creation/construct-a-user-story)

P14. Type: multiple choice plus calculation (workforce metrics). Item: classify six exits (a retirement, a resignation, a layoff, a firing for cause, a transfer to another site, an end of season) and compute the month's voluntary and total turnover from a given average headcount, stating the denominator used. Fact: BLS JOLTS counts quits as voluntary separations, layoffs and discharges as involuntary separations started by the employer, and retirements and transfers to other locations as other separations. Source: [BLS JOLTS definitions](https://www.bls.gov/jlt/jltdef.htm)

P15. Type: timed Excel workbook (30 minutes). Item: an HR requisition export; clean IDs stored as text, look up the department with a not-found message, SUMIFS open requisitions by month and department, a pivot with percent of column total, and conditional formatting for requisitions older than 60 days. Fact: VLOOKUP defaults to approximate match unless the last argument is FALSE, which is why lookups on IDs return wrong rows (already sourced on the site), and Hilton's posting requires pivot tables and VLOOKUP. Sources: [Microsoft VLOOKUP](https://support.microsoft.com/en-us/excel/functions/vlookup-function); `career-data/reports/068-hilton-2026-12-22.md`

### Inferences

- P1, P5, P7, P10, P11 and P15 are exercises, so they belong in `site/data/scen/` with tested answers. P2, P3 and P14 fit the quiz files (`q/stats.js`, a new `q/workforce.js` or `q/metrics.js`). P8 fits `scen/rank.js`, and P9, P12 and P13 fit `scen/write.js` or a new drill page.
- Under AGENTS.md, each new item needs a subject; after adding them, run `node tools/subject-picks.js` and then `node check-data.js`.

### Gaps

- P14's turnover denominator is a company choice; the BLS page read here does not state the JOLTS rate formula, so the item should ask the learner to state the denominator rather than assert one.
- P10's numbers must be invented and checked by hand. No public Affirm data was used.

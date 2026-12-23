# Onebrief, Business Intelligence Analyst (tracker #78): research notes for the interview card

Researched 2026-12-23 for `career-data/interview-prep/onebrief-business-intelligence-analyst.md`.

Inputs read: evaluation report `career-data/reports/078-onebrief-2026-12-22.md`, the saved posting `career-data/jds/078-2026-12-22_onebrief_business-intelligence-analyst.md`, the site files `site/data/guide/analyst.js` and `site/data/interview/bi-*.js`, and the earlier repo note `research_notes/Data and AI interview verification/coverage-analyst.md`.

Method limits, read these first:
- Glassdoor answers automated reads with HTTP 403, so every Glassdoor report below was read as a search-result summary, not the full page. Years are often not visible.
- The run's shared web search budget ran out before Reddit, Blind and 1point3acres (一亩三分地, "Onebrief 面经", "Onebrief 面试") could be searched. Those sources count as zero here. Zero means "not searched", not "nothing exists".
- Onebrief's careers page publishes no hiring process and no values list, so the process for this BI job rests on engineering reports and the posting.
- Quotes are kept to one short phrase per source; everything else is paraphrased.

Card facts: tracker #78, score 3.7/5, status Applied (2026-12-22), legitimacy High Confidence, URL https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f (as of 2026-12-22; [report 078](../../career-data/reports/078-onebrief-2026-12-22.md)). Suggested study sheet: `site/prepare.html?job=data-analyst` (`analytics-eng` is the second choice).

## 1. What are the interview steps, in order, and how long do they take?

### Takeaway
No candidate report exists for this BI analyst job or any Onebrief data job. Onebrief engineering candidates describe a recruiter call about the role and pay, then a live coding round, sometimes after a culture-fit first round; one rejection came about a week in. For the BI job, plan on a recruiter screen, a hiring manager talk in Business Operations, a SQL or metrics exercise, and talks with partner teams (Finance, Product, Engineering). That order is an inference.

### Cited Findings
- The careers page names no hiring steps and no values; it only links to the Ashby job board (as of 2026-12-23; [Onebrief careers](https://onebrief.com/careers)).
- The job: Business Intelligence Analyst, remote in the United States, $126,000 to $154,000 plus equity, first published 2026-12-17, in the Business Operations department (as of 2026-12-22; [Onebrief posting](https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f); saved copy in `career-data/jds/`).
- Engineering candidates: a recruiter call on the role and pay expectations, then a coding interview; one candidate was rejected at the coding step after about a week, and one 2026 report rated the process difficult [candidate reports only] (as of 2026; [Glassdoor Onebrief interviews](https://www.glassdoor.ca/Interview/Onebrief-Interview-Questions-E4302037.htm), read as a search summary; also in [coverage-analyst.md](../Data%20and%20AI%20interview%20verification/coverage-analyst.md), line 121).
- Another candidate said the first round was mainly a check of personality fit [candidate reports only] (year not visible; [Glassdoor RVW91942850](https://www.glassdoor.com/Interview/Onebrief-Interview-E4302037-RVW91942850.htm), search summary).
- A 2022 candidate had a 30-minute meeting with the CEO about general background, then a 90-minute technical interview with the CTO of that time [candidate reports only] (older source, 2022; the company was far smaller and has had a new CTO since February 2026, so this is history, not the current process; [Glassdoor Onebrief interviews](https://www.glassdoor.ca/Interview/Onebrief-Interview-Questions-E4302037.htm), search summary).
- Complaints in the reports: algorithm questions with little link to the daily job (a Senior Software Engineer), situational questions with no feedback afterward, and a fast rejection with no reason given [candidate reports only] (years not visible; [Glassdoor RVW97625325](https://www.glassdoor.ca/Interview/Onebrief-Interview-E4302037-RVW97625325.htm), [Glassdoor RVW102973850](https://www.glassdoor.co.nz/Interview/Onebrief-Interview-E4302037-RVW102973850.htm), search summaries).
- The evaluation report predicted a likely SQL test and listed this prep: SQL with window functions and CTEs, a metrics catalog design, a data error you caught, and definitions of ARR, net revenue retention, churn and cohorts (as of 2026-12-22; [report 078](../../career-data/reports/078-onebrief-2026-12-22.md), section F).

### Inferences
- Likely shape for this BI job: recruiter screen (pay, remote, the clearance question), hiring manager (Business Operations), a SQL or data exercise (live or take-home; no reports either way), and one or two talks with partner teams, about 4 to 5 rounds in all. This follows the posting's partner list and the usual analytics process, not Onebrief reports.
- Engineering rounds used CoderPad. A BI SQL round may use the same tool. Ask the recruiter what the technical step is and whether AI assistants are allowed in it, since the job itself expects them.
- Time to offer for business roles: no reports either way.

### Gaps
- No Onebrief report for any BI, analyst, finance or operations role.
- No published time-to-offer figure; Glassdoor's summary numbers (count, difficulty, days) could not be read.

## 2. What does each round test?

### Takeaway
The posting is specific, so it is the best map of what will be tested: correct and reviewable SQL, catching bad data before anyone else sees it, SaaS and finance metrics that match finance reports, AI-written SQL that you check, and turning vague questions into a clear scope. Its six-month success list tells you what the hiring manager will ask you to plan.

### Cited Findings
All from the posting, paraphrased (as of 2026-12-22; [Onebrief posting](https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f)):
- Duties: own the company-wide metrics catalog and data lineage, so every figure can be traced to its source; close gaps in product tracking with Engineering, Product, Finance and Customer Relations; be the main data partner for Product and Business Operations, and say plainly when the data cannot support a conclusion; replace manual pulls with reusable SQL models, shared definitions and clean dashboards; lead pricing and packaging analysis (feature adoption, depth of use, profit by customer cohort).
- Minimums: 2+ years as a BI analyst, data analyst or analytics engineer in fast-growing SaaS or data-heavy work; SQL with joins, aggregations, window functions and CTEs, plus reading, debugging and speeding up other people's queries; catching duplicates, schema drift, broken joins and conflicting metric definitions early; SaaS and finance metrics (ARR, retention, unit economics, resource use) and matching operational data to financial reports; regular use of AI assistants such as Claude or ChatGPT for SQL, with the discipline to "verify every output" against the data; turning vague business questions into precise analysis plans.
- Preferred: PostgreSQL, Snowflake or BigQuery; Looker, Tableau or Power BI; finance modeling; charts made with AI tools and checked for accuracy; defense, federal or dual-use experience, or the ability to get and keep a US government security clearance.
- First six months: a versioned metrics catalog and a map of the data pipelines from end to end; no conflicting definitions, with automatic validation checks; fewer ad hoc requests because people can serve themselves; fixed tracking gaps; a name for fast, careful, error-free delivery with clear caveats.

### Inferences
- Recruiter screen: remote work across time zones, pay inside the posted range, the clearance question (answer honestly: no active clearance), and why defense software.
- Hiring manager: how you would build the metrics catalog (definitions, owners, lineage, tests, versions), and how you handle a stakeholder who wants a number the data cannot support.
- Technical: live SQL with window functions and CTEs, a broken query written by someone else, and possibly AI-written SQL to review. A take-home is possible; no reports either way.
- Finance or Product talk: ARR and retention definitions, matching usage data to finance reports, and pricing and packaging analysis.

### Gaps
- No source says which BI tool Onebrief uses today or whether the SQL round allows AI help.

## 3. Reported questions and follow-up depth

### Takeaway
The only reported Onebrief questions come from engineering rounds, and none of the summaries say how deep the follow-ups went. For the BI job there are no reports either way, so the list below is built from the posting and labeled as such.

### Cited Findings
- Full Stack Developer, live CoderPad round: find and fix the bug in a short function that checks whether two words are anagrams. Follow-ups not reported [candidate reports only] (year not visible; [Glassdoor Onebrief interviews](https://www.glassdoor.ca/Interview/Onebrief-Interview-Questions-E4302037.htm), search summary).
- Senior Software Engineer: an algorithm task on turning numbers from an array into their written string form; the candidate called the algorithm questions vague and unrelated to the job. Follow-ups not reported [candidate reports only] (year not visible; same source).
- 2022 CEO meeting: mostly general background questions [candidate reports only] (older source, 2022; same source).
- Situational questions were reported without examples [candidate reports only] (same source).

### Inferences
Likely questions for this job, each with the follow-up chain to prepare [inferred from JD]:
1. "Write a query for monthly active users per customer organization, with the change from last month." Follow-ups: what counts as active; how you avoid counting a user twice when they belong to two units; how you prove the total matches the raw table (row counts, a hand trace of one customer).
2. "Two reports show different ARR for the same quarter. Find out why." Follow-ups: booked versus recognized revenue; contract start and end dates; multi-year task orders; which report Finance signs; how you record the agreed definition in the catalog.
3. "Here is a query someone else wrote, and the totals look high. Debug it." Follow-ups: the grain of each table; a join that repeats rows; a filter in WHERE that turns a LEFT JOIN into an inner join; what test you would add so it cannot happen again.
4. "An AI assistant wrote this SQL. Would you ship it?" Follow-ups: which parts you check by hand; what sample you compare it with; what data you never paste into a tool.
5. "How would you build our metrics catalog?" Follow-ups: who owns each definition; how lineage is recorded; how versions change; which checks run automatically and who gets the alert.
6. "How would you measure feature adoption to inform pricing and packaging?" Follow-ups: per seat versus per unit counts; cohorts by contract start; how you would show cohort profit when cost data is thin.
7. "Tell me about a time you caught a data error before it reached leadership." Follow-ups: how you found it; what you told people; what check you added.

### Gaps
- Follow-up depth for any Onebrief round is not reported in any source read.

## 4. What are Onebrief's stated values, and what does the behavioral round look for?

### Takeaway
Onebrief publishes no values list on its own site. What it does publish (the careers page, the posting and the CEO's posts) stresses mission, trust and candor. Third-party profiles describe ownership without waiting for permission, low ego and open debate. Prepare stories about ownership, about telling people when the data cannot support a claim, and a plain reason for wanting to work on military planning software.

### Cited Findings
- Careers page: the settings Onebrief builds for demand "trust, clarity, and collaboration"; no formal values list (as of 2026-12-23; [Onebrief careers](https://onebrief.com/careers)).
- The posting's header stresses consequential work and dedicated people, and describes a distributed team of builders from military, operations and technology backgrounds (as of 2026-12-22; [Onebrief posting](https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f)).
- Onebrief's January 2026 blog post "Grant's Take" (Grant Demaree is the CEO, see section 5) states the mission as to "make military command superhuman" (as of 2026-01-23; [Onebrief blog, Grant's Take](https://onebrief.com/content-hub/onebrief-acquires-battle-road-blog)).
- Built In's culture page (updated 2026-11-30) describes a builder culture around a shared mission, a high degree of ownership, a "low-ego, team-driven culture", mistakes treated as chances to learn, and open debate; it says Onebrief has documented operating principles but does not list them (as of 2026-11-30; [Built In Charlotte, Onebrief culture](https://builtincharlotte.com/company/onebrief/faq/culture-values)). Built In profiles are partly written by the company, so they are not neutral.
- A search summary said Onebrief is fully remote with a company-wide in-person week each October, and that a Built In page names a "seek truth from facts" principle. The Built In page fetched today showed neither, so both are unverified (as of 2026-12-23; [Built In, Onebrief culture](https://builtin.com/company/onebrief/faq/culture-values), search summary).
- Glassdoor employee reviews, read only as a search summary, are mixed: some praise a "one team one fight" culture, others say trust has faded, and some say work-life balance is hard at times, including urgent tasks from teammates in other time zones [employee reviews only] (years not visible; [Glassdoor Onebrief review answers](https://www.glassdoor.com/FAQ/Onebrief-Question-FAQ200099-E4302037.htm); one positive review in the results is [RVW103266000](https://www.glassdoor.com/Reviews/Employee-Review-Onebrief-E4302037-RVW103266000.htm), search summaries).

### Inferences
- The behavioral round will likely look for ownership (moving work forward without being told), direct communication, accuracy under time pressure, and a real reason to want defense work. The posting's stress on clear caveats points to a story where you told a leader that the data could not support a conclusion.
- Do not invent a military link. A plain reason works better: planning software that saves staff hours, and the data work behind proving that.

### Gaps
- The documented operating principles are not public. No report describes Onebrief's behavioral questions for a business role.

## 5. Company facts, news from 2025 and 2026, and the team

### Takeaway
Onebrief sells AI-assisted planning and collaboration software to military staffs, mostly US Department of Defense units. It grew fast: about a $650 million valuation in early 2025, $1.1 billion in June 2025, and $2.15 billion after a $200 million Series D in January 2026, when it also bought the simulation startup Battle Road Digital. In 2026 it won Army work tied to the Next Generation Command and Control (NGC2) program. The BI analyst sits in Business Operations.

### Cited Findings
- What it sells: collaboration and AI workflow software for military planning and coordination, joining planning, collaboration, simulation and AI in one place; founded 2019; investors include General Catalyst, Battery Ventures, Insight Partners, Sapphire Ventures and Human Capital; valued at more than $2 billion (as of 2026-12-22; [Onebrief posting](https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f)).
- Onebrief calls its platform an "operating system for modern command" that replaces static documents, spreadsheets and email chains, and aims to cut plan preparation from days or weeks to hours or minutes (as of 2026-01-13; [SiliconANGLE](https://siliconangle.com/2026/01/13/onebrief-raises-200m-2-15b-valuation-acquires-battle-road-digital)).
- Products named on its site: the Onebrief platform, Onebrief AI and Onebrief Connect, with solution pages for the Army, Navy, Marine Corps, Air Force, Space Force and Special Operations Forces (as of 2026-01-23; [Onebrief blog](https://onebrief.com/content-hub/onebrief-acquires-battle-road-blog)). A February 2026 article names its AI Assist features (as of 2026-02-04; [Built In](https://builtin.com/articles/onebrief-hires-cto-20260204)).
- Customers, per a third-party summary of the January 2025 release: Geographic Combatant Commands covering 85% of the Earth's surface, the Joint Staff, and allies (as of 2025-01; [Multiples.vc](https://multiples.vc/private-comps/onebrief), third party, search summary). Onebrief's own pages read today give no customer list.
- August 2024: a $53 million raise and IL5 accreditation (older source, 2024, still true as company history; [Business Wire](https://www.businesswire.com/news/home/20240821391951/en), search summary).
- January 2025: a Series C brought total funding to $103 million, after revenue grew fourfold in 2024 and the team passed 100 people (as of 2025-01-28; [Business Wire](https://www.businesswire.com/news/home/20250128923350/en/Onebrief-Raises-Total-of-103M-to-Transform-Military-Staffs), search summary; the page returned 403). Axios put that round at about a $650 million valuation, led by General Catalyst (as of 2025-06-16; [Axios Pro](https://www.axios.com/pro/enterprise-software-deals/2025/06/16/defense-tech-startup-onebrief-doubles-valuation), search summary).
- June 2025: a $20 million Series C extension led by Battery Ventures at a $1.1 billion valuation (as of 2025-06-18; [Built In](https://builtin.com/articles/onebrief-raises-20m-series-c-extension-1b-valuation-20250618)).
- January 13, 2026: a $200 million Series D (new and existing shares) at a $2.15 billion valuation after the money, led by Battery Ventures and Sapphire Ventures, with Salesforce Ventures new and General Catalyst and Insight Partners adding; staff could sell up to 20% of their vested shares, the second year of such an offer; the money goes to Battle Road, AI agent workflows, and systems for a large-scale war between major powers (as of 2026-01-23; [Onebrief blog](https://onebrief.com/content-hub/onebrief-acquires-battle-road-blog); [SiliconANGLE](https://siliconangle.com/2026/01/13/onebrief-raises-200m-2-15b-valuation-acquires-battle-road-digital)). Axios rounded the valuation to $2 billion (as of 2026-01-13; [Axios](https://axios.com/2026/01/13/onebrief-demaree-battleroad-seriesd-ai), search summary).
- Acquisition: Battle Road Digital, a Boise, Idaho startup founded in 2021 that makes the AtomEngine simulation platform, which the Army picked as the core simulation engine of its Next Generation Constructive program; Onebrief plans to run it on NIPR, SIPR, JWICS and coalition networks (as of 2026-01-23; [Onebrief blog](https://onebrief.com/content-hub/onebrief-acquires-battle-road-blog); [SiliconANGLE](https://siliconangle.com/2026/01/13/onebrief-raises-200m-2-15b-valuation-acquires-battle-road-digital)). The price was not disclosed; one data vendor lists about $4 million, unconfirmed (as of 2026-01; [CB Insights](https://www.cbinsights.com/company/onebrief/financials), search summary).
- Leaders: Grant Demaree is co-founder and CEO (as of 2026-10-20; [Intelligence Community News](https://intelligencecommunitynews.com/onebrief-secures-army-ngc2-contract/)). Cory Ondrejka, formerly of Google and Meta, became CTO in February 2026 to grow the AI features and bring in Battle Road's tools (as of 2026-02-04; [Built In](https://builtin.com/articles/onebrief-hires-cto-20260204)).
- 2026 Army work: an Army Forces Command purchase order for collaboration licenses worth up to $7,462,493 (as of 2026-03; [HigherGov W56ZLW26P0006](https://www.highergov.com/contract/W56ZLW26P0006/), search summary); a wider partnership with Second Front Systems to deploy its software (as of 2026-05-18; [Built In headline](https://builtin.com/articles/onebrief-secondfront-expanded-partnership-20260518)); joined the Army's NGC2 program (as of 2026-06-30; [The Defense Post headline](https://thedefensepost.com/2026/06/30/onebrief-us-armys-command-control/)); an enterprise contract in September 2026 whose ceiling the Army later raised to support NGC2, then an NGC2 award for I Corps after about a year of trials with the 4th Infantry Division (the Ivy Sting exercises, Ivy Mass, and Project Convergence Capstone 6 in July) (as of 2026-10-20; [Intelligence Community News](https://intelligencecommunitynews.com/onebrief-secures-army-ngc2-contract/); [The Defense Post](https://thedefensepost.com/2026/10/23/onebrief-software-us-army-ngc2/), 2026-10-23). The Army gave first-year NGC2 contracts worth $93.6 million in total to nine companies on October 14, 2026 (as of 2026-10; [SAMSearch](https://samsearch.co/government-contracting-news/army-awards-936-million-across-nine-ngc2-application-developers-220879), search summary). One search summary claimed a five-year $20 million IDIQ contract in September 2026; the article read today gives no amount, so that figure is unconfirmed.
- Size: 100+ staff in January 2025 (Business Wire summary above); Built In lists 350 staff, undated (as of 2026; [Built In Chicago profile](https://builtinchicago.org/company/onebrief), search summary). Revenue is not public; third-party estimates conflict ($19 million disclosed with the January 2025 round per Multiples.vc, $42 million per ZoomInfo) (as of 2026; [Multiples.vc](https://multiples.vc/private-comps/onebrief), [ZoomInfo](https://www.zoominfo.com/c/onebrief/537567490), search summaries).
- The team: Business Operations; partners are Product, Business Operations, Engineering, Finance, Customer Relations and Sales; some staff work remotely and others work beside customers in operational settings around the world (as of 2026-12-22; [Onebrief posting](https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f)).
- A search for Onebrief news from November and December 2026 found nothing new (as of 2026-12-23; search run in this session).

### Inferences
- Revenue comes from government licenses and contracts (purchase orders, enterprise contracts, task orders). ARR and retention at Onebrief will likely mean contract periods, renewals and license counts per unit, which is why the posting asks you to match usage data with finance reports.
- Fast growth plus an acquisition explains the metrics catalog job: teams likely define "active user", "deployment" and "ARR" in different ways.

### Gaps
- No public customer count, revenue figure or BI stack. Headcount figures conflict.

## 6. Does this job need US citizenship or a clearance?

### Takeaway
No. The posting has no citizenship line and no clearance requirement; clearance eligibility is only preferred, and the form notes that not every role needs one. The risk is softer: product usage data from classified networks may be out of reach without a clearance, and cleared candidates may be favored.

### Cited Findings
- No citizenship or clearance requirement; under Preferred, the ability to get and keep a US government security clearance; the form asks whether you hold an active clearance and notes that not all roles need one (as of 2026-12-22; [report 078](../../career-data/reports/078-onebrief-2026-12-22.md), Work Auth line; [Onebrief posting](https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f)).
- The form answers on file: authorized to work, no sponsorship, no active clearance (as of 2026-12-22; [report 078](../../career-data/reports/078-onebrief-2026-12-22.md), Status line).
- Onebrief plans to run Battle Road on classified networks (SIPR, JWICS) as well as NIPR and coalition networks (as of 2026-01-23; [Onebrief blog](https://onebrief.com/content-hub/onebrief-acquires-battle-road-blog)).

### Inferences
- The BI job works on internal business data (product usage, operations, finance), which normally needs no clearance. Usage data from deployments on classified or cut-off networks may never reach the company's data stack. Ask how those deployments are counted.
- Export rules often treat green card holders as US persons, but this run could not check that (the eCFR site blocked automated reading). Do not rely on it without checking.

### Gaps
- No Onebrief statement on export-controlled data access for business staff.

## 7. Five questions to ask the interviewer

### Takeaway
Ask about the metric definitions in conflict, usage counting on classified networks, how contracts become ARR, the stack and the AI tool rules, and what success means beyond the catalog.

### Cited Findings
Each question rests on a sourced fact above: the metrics catalog and conflicting definitions (posting), classified-network deployments (Onebrief blog, January 2026), Army purchase orders and enterprise contracts (HigherGov; Intelligence Community News), AI assistants at work (posting), and the six-month success list (posting).

### Inferences
1. "Which metric definitions conflict most today, for example active users, deployments or ARR, and who signs off on the final definition in the catalog?"
2. "How do you count usage from deployments on classified or cut-off networks, where tracking data may not reach the warehouse?"
3. "How do licenses, enterprise contracts and task orders turn into ARR and renewals in finance reporting, and where does that matching break today?"
4. "What is the stack today (warehouse, BI tool, event tracking), and which AI assistants are approved for work on internal data?"
5. "Beyond the catalog, what would make the first six months a success, and how does this role work with Finance and Sales on pricing and packaging?"

### Gaps
- None beyond those listed above.

## 8. Which site topics should be studied, and what is missing?

### Takeaway
Study SQL, metric definitions and SaaS numbers, data quality, reconciliation and AI-written SQL first. The site has no defense planning terms, no pricing and packaging analytics, no metrics catalog or lineage design, and no product event tracking topic.

### Cited Findings
- Site coverage counts in `site/data/` (counted 2026-12-23 with a script in this session): "metrics catalog" 0 hits; "data lineage" 2 (only `t/pipelines.js`); "event tracking" 0; "instrumentation" 3 (monitoring files, not product analytics); "feature adoption" 0; "unit economics" 3; "military" 2 (only `behavioral.js`, other employers); "window function" 97; "net revenue retention" 11; "semantic layer" 53.
- The site already uses Onebrief's posting as evidence for window functions, AI-assisted SQL with checking, metric definitions and ARR (as of 2026-12-23; `site/data/guide/analyst.js`, `site/data/interview/bi-patterns.js`, `site/data/interview/bi-topics-1.js`, `site/data/interview/bi-topics-4.js`).

### Inferences
Ordered by importance (subject ids from `site/data/subjects.js`):
- More important: `sql` (window functions, CTEs, other people's queries); `metrics` (ARR, retention, churn, cohorts); `quality` (duplicates, schema drift, broken joins); `reconcile` (usage data against finance reports); `aidata` (AI-written SQL and checking it); `model` (a catalog needs clear grain); `vague` (a vague question into a scope); `rounds-data`; `stories` (an error you caught, a number you refused); `recruiter`; `why`.
- Less important: `dash` (self-serve dashboards); `looker` and `powerbi` (the posting names Looker, Tableau or Power BI as examples only); `dbt` (shared definitions); `warehouse` (PostgreSQL, Snowflake or BigQuery are preferred); `db-slow` (speeding up other people's queries); `bizcase`; `explain`; `writing` (documentation is part of the job); `ai-tools` (the rule for AI in the interview is unknown, so ask); `takehome` (no reports either way); `project`; `questions`; `offer`; `stats` (cohorts only).
- Can skip: none with evidence. Topics not listed are simply outside the posting.
- Not on the site yet: defense planning basics (military staff planning, operational plans, combatant commands, NGC2, the network names NIPR, SIPR and JWICS, IL5); pricing and packaging analytics (feature adoption, depth of use, cohort profit); metrics catalog and lineage design; product event tracking; how government contracts (purchase orders, enterprise licenses, task orders) map to ARR and renewals.

### Gaps
- No source names Onebrief's BI tool.

## 9. Risks for this candidate

### Takeaway
No hard blocker. The risks are a preferred clearance the candidate cannot get, missing SaaS finance metrics, a pay band that implies a higher bar, and an unknown technical format that may include live coding.

### Cited Findings
- Clearance eligibility is preferred; the candidate cannot hold one (as of 2026-12-22; [Onebrief posting](https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f); [brief](_brief.md)).
- The CV has no SaaS metrics experience (ARR, retention) (as of 2026-12-22; [report 078](../../career-data/reports/078-onebrief-2026-12-22.md), section B).
- Pay is $126,000 to $154,000 plus equity, above the owner's usual target (as of 2026-12-22; [report 078](../../career-data/reports/078-onebrief-2026-12-22.md), section D).
- Engineering candidates faced live coding in CoderPad, including algorithm questions [candidate reports only] (years mostly not visible; [Glassdoor Onebrief interviews](https://www.glassdoor.ca/Interview/Onebrief-Interview-Questions-E4302037.htm)).
- Employee reviews mention time-zone pressure and work-life balance strain [employee reviews only] (years not visible; [Glassdoor Onebrief review answers](https://www.glassdoor.com/FAQ/Onebrief-Question-FAQ200099-E4302037.htm), search summary).

### Inferences
- If the BI technical round copies the engineering format, a timed algorithm question is possible; no reports either way for BI. Ask the recruiter early.
- Fully remote, so no on-site need is stated; the October in-person week is unverified.

### Gaps
- No evidence on whether cleared candidates are favored for this job in practice.

## Coverage

- Candidate reports counted: Glassdoor about 6 interview reports, all for engineering or unnamed roles, read as search summaries (1 from 2022; 1 from 2026 per the earlier repo note; the rest undated). Glassdoor employee reviews: several, read as one search summary, years not visible. Blind 0, Reddit 0, LeetCode Discuss 0, Indeed 0, 1point3acres 0 (not searched: the web search budget ran out). Reports from 2025 or 2026: at least 1.
- Employer pages: 3 (careers page, the posting, the January 2026 CEO post).
- News and other sources: 12 news items (SiliconANGLE; Built In articles x3; The Defense Post x2; Intelligence Community News; Axios x2; Business Wire x2 as search summaries; HigherGov), plus SAMSearch (a contracting news site), Built In profile pages x3, and third-party data pages (Multiples.vc, ZoomInfo, CB Insights) used only where marked.
- Where intel is sparse: everything about the BI process (rounds, test format, AI rules, time to offer), the BI stack, and Onebrief's internal operating principles.
- Disagreement with the study site: none found. The site's Onebrief claims (window functions, AI-assisted SQL with checking, metric definitions, ARR and retention) match the posting. One caution for writers: the site says Onebrief expects AI tools for SQL; that is about the job, not the interview, and no source says AI is allowed in the interview.
- Missing site topics: defense planning terms; pricing and packaging analytics; metrics catalog and lineage design; product event tracking; government contracts to ARR.
- Topics marked skippable: none. Every listed topic stays because the posting needs it or because there are no reports either way.

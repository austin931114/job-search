# Onebrief, Business Intelligence Analyst (tracker #78): research notes for the interview card

Researched 2026-12-23 for `career-data/interview-prep/onebrief-business-intelligence-analyst.md`.

Inputs read: evaluation report `career-data/reports/078-onebrief-2026-12-22.md`, the saved posting `career-data/jds/078-2026-12-22_onebrief_business-intelligence-analyst.md`, the site files `site/data/guide/analyst.js` and `site/data/interview/bi-*.js`, and the earlier repo note `research_notes/Data and AI interview verification/coverage-analyst.md`.

Method limits, read these first:
- Glassdoor answers automated reads with HTTP 403, so every Glassdoor report below was read as a search-result extract, not the full page. Years are often not visible in the extract.
- The run's shared web search budget ran out before Reddit, Blind and 1point3acres (一亩三分地, "Onebrief 面经", "Onebrief 面试") could be searched. Those sources count as zero here. Zero means "not searched", not "nothing exists".
- Onebrief's own careers page publishes no hiring process and no values list, so the process for this BI role rests on engineering reports and the posting.

Card facts from the tracker and report: tracker #78, score 3.7/5, status Applied (2026-12-22), legitimacy High Confidence, URL https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f (as of 2026-12-22; [report 078](../../career-data/reports/078-onebrief-2026-12-22.md)).

## 1. What are the interview steps, in order, and how long do they take?

### Takeaway
No candidate report exists for this BI analyst job or any Onebrief data job. Onebrief engineering candidates describe a recruiter call about the role and pay, then a live coding round, sometimes after a culture-fit first round; one rejection came about a week in. For the BI job, plan on a recruiter screen, a hiring manager talk in Business Operations, a SQL or metrics exercise, and talks with the teams the JD names (Product, Finance, Engineering), but treat that order as an inference.

### Cited Findings
- Onebrief's careers page names no hiring steps and no values; it only links to the Ashby job board (as of 2026-12-23; [Onebrief careers](https://onebrief.com/careers)).
- The job: Business Intelligence Analyst, "United States, Remote", $126,000 to $154,000 plus equity, published on Ashby 2026-12-17, in the Business Operations department (as of 2026-12-22; [Onebrief posting](https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f); saved copy `career-data/jds/078-2026-12-22_onebrief_business-intelligence-analyst.md`).
- Engineering candidates: a recruiter call covering the role and pay expectations, then a coding interview; one candidate was rejected at the coding step, the process took about a week, and one 2026 report rated it "Difficult" [candidate reports only] (as of 2026; [Glassdoor Onebrief interviews](https://www.glassdoor.ca/Interview/Onebrief-Interview-Questions-E4302037.htm), read as search extract; also summarized in [coverage-analyst.md](../Data%20and%20AI%20interview%20verification/coverage-analyst.md), line 121).
- Another candidate said the first round was mainly a personality-fit check [candidate reports only] (year not visible; [Glassdoor review RVW91942850](https://www.glassdoor.com/Interview/Onebrief-Interview-E4302037-RVW91942850.htm), search extract).
- A 2022 candidate (Winter Garden, FL) had a 30-minute meeting with the CEO on general background, then a 90-minute technical interview with the CTO [candidate reports only] (older source, 2022; the company was much smaller then and has a new CTO since February 2026, so read it as history, not the current process; [Glassdoor Onebrief interviews](https://www.glassdoor.ca/Interview/Onebrief-Interview-Questions-E4302037.htm), search extract).
- Complaints in the reports: algorithm questions with little relevance to the day-to-day job (Senior Software Engineer), "random situational questions" with no feedback, and a quick rejection with no explanation [candidate reports only] (years not visible; [Glassdoor RVW97625325](https://www.glassdoor.ca/Interview/Onebrief-Interview-E4302037-RVW97625325.htm), [RVW102973850](https://www.glassdoor.co.nz/Interview/Onebrief-Interview-E4302037-RVW102973850.htm), search extracts).
- The evaluation report predicted a "likely SQL test" and listed SQL with window functions and CTEs, a metrics catalog design, a caught data error, and ARR, net revenue retention, churn and cohort definitions as the prep list (as of 2026-12-22; [report 078](../../career-data/reports/078-onebrief-2026-12-22.md), section F).

### Inferences
- Likely shape for this BI job: recruiter screen (pay, remote, clearance question), hiring manager (Business Operations), a SQL or data exercise (live or take-home; no reports either way), and one or two cross-functional talks (Finance, Product or Engineering), about 4 to 5 rounds. This follows the JD's partner list and the analytics archetype, not Onebrief reports.
- Engineering rounds used CoderPad. A BI SQL round may use the same tool. Ask the recruiter what the technical step is and whether AI assistants are allowed in it, because the JD asks for "fluent, disciplined use of AI assistants" at work.
- Time to offer for non-engineering roles: no reports either way. The one engineering rejection came within a week.

### Gaps
- No Onebrief report for any BI, analyst, finance or operations role.
- No published time-to-offer figure, and the Glassdoor summary numbers (count, difficulty, days) could not be read.
- Reddit, Blind and 1point3acres were not searched (search budget used up).

## 2. What does each round test?

### Takeaway
The posting is unusually specific, so it is the best map of what will be tested: SQL that is correct and reviewable, catching bad data before stakeholders see it, SaaS and finance metrics reconciled to finance reports, AI-written SQL that you verify, and turning vague questions into scoped analyses. The "Indicators of Success" list tells you what the hiring manager will ask you to plan.

### Cited Findings
All from the posting (as of 2026-12-22; [Onebrief posting](https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f)):
- Duties: own the "enterprise metrics catalog and data lineage" so "every number has a clear, auditable origin"; close instrumentation gaps with Engineering, Product, Finance and Customer Relations; act as the primary data partner for Product and Business Operations, "communicating clearly when current data cannot support a conclusion"; replace manual pulls with "automated, reusable SQL models, semantic definitions, and clean dashboards"; drive "pricing and packaging analytics" (feature adoption, usage intensity, customer cohort profitability).
- Minimum qualifications: 2+ years as a BI analyst, data analyst or analytics engineer in "high-growth SaaS, technology, or data-intensive" work; SQL with "joins, aggregations, window functions, and CTEs" plus "reading, debugging, and optimizing queries written by others"; catching "duplicates, schema drift, broken joins, and conflicting metric definitions before they reach stakeholders"; "ARR, retention, unit economics, or resource utilization" and the ability "to reconcile operational data against financial reporting"; AI assistants "such as Claude or ChatGPT" for SQL, "paired with the rigor to verify every output against underlying data"; turning "vague business questions into precise analytical scopes".
- Preferred: PostgreSQL, Snowflake or BigQuery; Looker, Tableau or Power BI; finance modeling; LLM-made visualizations checked for accuracy; defense, federal or dual-use experience "or eligibility to obtain and maintain a U.S. government security clearance".
- First six months: a "versioned, company-wide Metrics Catalog and end-to-end data pipeline map"; no conflicting metric definitions, with "automated validation checks"; fewer ad hoc requests through self-serve queries and dashboards; fixed instrumentation gaps; a reputation for "fast turnaround, transparent caveats, and zero-defect data delivery".

### Inferences
- Recruiter screen: remote work across time zones, pay inside $126,000 to $154,000, the clearance question (answer honestly: no active clearance), and why defense software.
- Hiring manager: how you would build the metrics catalog (definitions, owners, lineage, tests, versions) and how you handle a stakeholder who wants a number the data cannot support.
- Technical: live SQL with window functions and CTEs, reviewing someone else's broken query, and possibly reviewing AI-written SQL. A take-home is possible; no reports either way.
- Finance or Product talk: ARR and retention definitions, reconciling usage data to finance reports, pricing and packaging analysis.

### Gaps
- No report says which BI tool Onebrief uses today or whether the SQL round allows AI help.

## 3. Reported questions and follow-up depth

### Takeaway
The only reported Onebrief questions are from engineering rounds, and none of the extracts say how deep the follow-ups went. For the BI job there are no reports either way, so the list below is built from the posting and labeled as such.

### Cited Findings
- Full Stack Developer, live CoderPad round: find and fix the bug in a short string-checking function (an anagram check). Follow-ups not reported [candidate reports only] (year not visible; [Glassdoor Onebrief interviews](https://www.glassdoor.ca/Interview/Onebrief-Interview-Questions-E4302037.htm), search extract).
- Senior Software Engineer: an algorithm question on turning numbers from an array into their string form; the candidate called the algorithm questions vague and unrelated to the job. Follow-ups not reported [candidate reports only] (year not visible; same source).
- 2022 CEO meeting: "mostly general background questions" [candidate reports only] (older source, 2022; same source).
- Situational questions were reported without examples [candidate reports only] (same source).

### Inferences
Likely questions for this job, each with the follow-up chain to prepare [inferred from JD]:
1. "Write a query for monthly active users per customer organization, with the change from last month." Follow-ups: what counts as active; how you avoid counting a user twice when they belong to two units; how you prove the total matches the raw table (row counts, a hand trace).
2. "Two reports show different ARR for the same quarter. Find out why." Follow-ups: booked versus recognized revenue; contract start and end dates; multi-year task orders; which report finance signs; how you document the agreed definition in the catalog.
3. "Here is a query someone else wrote, and the totals look high. Debug it." Follow-ups: the grain of each table; a join that repeats rows; a filter in WHERE that turns a LEFT JOIN into an INNER JOIN; how you would add a test so it cannot happen again.
4. "An AI assistant wrote this SQL. Would you ship it?" Follow-ups: which parts you check by hand; what sample you compare it to; what you never paste into a tool.
5. "How would you build our metrics catalog?" Follow-ups: who owns each definition; how lineage is recorded; how versions change; which checks run automatically and who gets the alert.
6. "How would you measure feature adoption to inform pricing and packaging?" Follow-ups: per-seat versus per-unit counts; cohorts by contract start; how you would show cohort profitability with cost data you may not have.
7. "Tell me about a time you caught a data error before it reached leadership." Follow-ups: how you found it; what you told people; what check you added.

### Gaps
- Follow-up depth for any Onebrief round is not reported anywhere read.

## 4. What are Onebrief's stated values, and what does the behavioral round look for?

### Takeaway
Onebrief does not publish a values list on its own site. What it does publish (the posting tagline, the careers page and the CEO's posts) stresses mission, trust and candor. Third-party profiles describe ownership without waiting for permission, low ego and open debate. Prepare stories about ownership, telling people when the data cannot support a claim, and why you want to work on military planning software.

### Cited Findings
- Posting tagline: "Consequential Work. Dedicated People." It describes "a distributed team of builders from military, operational, and technology backgrounds" (as of 2026-12-22; [Onebrief posting](https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f)).
- Careers page: the environments Onebrief builds for demand "trust, clarity, and collaboration"; there is no formal values list (as of 2026-12-23; [Onebrief careers](https://onebrief.com/careers)).
- Stated mission in the CEO's blog post: "make military command superhuman" (as of 2026-01-23; [Onebrief blog, Grant's Take](https://onebrief.com/content-hub/onebrief-acquires-battle-road-blog)).
- Built In profile (updated 2026-11-30): "a builder culture grounded in a shared mission", "a high degree of ownership", "low-ego, team-driven culture", "Mistakes are treated as learning opportunities", "open, transparent debate"; it says Onebrief has "Documented operating principles" but does not list them (as of 2026-11-30; [Built In Charlotte, Onebrief culture](https://builtincharlotte.com/company/onebrief/faq/culture-values)). Built In profiles are partly company-supplied, so they are not neutral.
- A Built In search extract said Onebrief is fully remote with a company-wide in-person week each October and cited a "seek truth from facts" principle. The Built In page fetched today did not show either, so both are unverified (as of 2026-12-23; [Built In, Onebrief culture](https://builtin.com/company/onebrief/faq/culture-values), search extract).
- Employee reviews: praise for a "one team one fight" culture, and complaints that trust has faded and that work-life balance is hard at times, including urgent requests from teammates in other time zones [employee reviews only] (2026 and undated; [Glassdoor employee review RVW103266000](https://www.glassdoor.com/Reviews/Employee-Review-Onebrief-E4302037-RVW103266000.htm), search extracts).

### Inferences
- The behavioral round will likely look for ownership (moving work forward without being told), direct communication, accuracy under time pressure, and a real reason to want defense work. The posting's "transparent caveats" and "high-truth" wording points to a story where you told a leader that the data could not support a conclusion.
- Do not invent a military connection. A plain reason (planning software that saves staff hours, and the data side of that) is safer.

### Gaps
- The "Documented operating principles" are not public. No report describes Onebrief's behavioral questions for a business role.

## 5. Company facts, news from 2025 and 2026, and the team

### Takeaway
Onebrief sells AI-assisted planning and collaboration software to military staffs, mostly US Department of Defense units. It grew fast: about $650 million valuation in early 2025, $1.1 billion in June 2025, and $2.15 billion after a $200 million Series D in January 2026, when it also bought the wargaming startup Battle Road Digital. In 2026 it won Army work tied to the Next Generation Command and Control (NGC2) program. The BI analyst sits in Business Operations.

### Cited Findings
- What it sells: "collaboration and AI-powered workflow software for military planning and operational coordination", bringing "planning, collaboration, simulation, and AI into one connected environment"; founded 2019; investors include General Catalyst, Battery Ventures, Insight Partners, Sapphire Ventures and Human Capital; "Valued at more than $2 billion" (as of 2026-12-22; [Onebrief posting](https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f)).
- It calls the platform an "operating system for modern command" that replaces static documents, spreadsheets and email chains, aiming to cut plan preparation from "days or weeks" to "hours or minutes" (as of 2026-01-13; [SiliconANGLE](https://siliconangle.com/2026/01/13/onebrief-raises-200m-2-15b-valuation-acquires-battle-road-digital)).
- Products named on its site: the Onebrief platform, Onebrief AI and Onebrief Connect; solution pages for the Army, Navy, Marine Corps, Air Force, Space Force and Special Operations Forces (as of 2026-01-23; [Onebrief blog](https://onebrief.com/content-hub/onebrief-acquires-battle-road-blog)). A February 2026 article names its "AI Assist" capabilities (as of 2026-02-04; [Built In](https://builtin.com/articles/onebrief-hires-cto-20260204)).
- Customers, per a third-party summary of the January 2025 release: Geographic Combatant Commands covering 85% of the Earth's surface, the Joint Staff, and allies (as of 2025-01; [Multiples.vc](https://multiples.vc/private-comps/onebrief), third party, search extract). Onebrief's own pages read today name no customer list.
- August 2024: a $53 million raise and IL5 accreditation (older source, 2024, still true as company history; [Business Wire, Aug 21, 2024](https://www.businesswire.com/news/home/20240821391951/en), search extract).
- January 2025: a Series C brought total capital to $103 million, after 4x revenue growth in 2024 and a team of 100+ (as of 2025-01-28; [Business Wire](https://www.businesswire.com/news/home/20250128923350/en/Onebrief-Raises-Total-of-103M-to-Transform-Military-Staffs), search extract; the page itself returned 403). Axios put that round's valuation at about $650 million in a deal led by General Catalyst (as of 2025-06-16; [Axios Pro](https://www.axios.com/pro/enterprise-software-deals/2025/06/16/defense-tech-startup-onebrief-doubles-valuation), search extract).
- June 2025: a $20 million Series C extension led by Battery Ventures at a $1.1 billion valuation (as of 2025-06-18; [Built In](https://builtin.com/articles/onebrief-raises-20m-series-c-extension-1b-valuation-20250618)).
- January 13, 2026: a $200 million Series D (primary and secondary) at a $2.15 billion post-money valuation, led by Battery Ventures and Sapphire Ventures, with Salesforce Ventures new and General Catalyst and Insight Partners adding; employees could sell up to 20% of vested shares at the preferred price, the second year of such a tender offer; the money goes to Battle Road, "agentic AI workflows", and infrastructure for "great power conflict" (as of 2026-01-23; [Onebrief blog](https://onebrief.com/content-hub/onebrief-acquires-battle-road-blog); [SiliconANGLE](https://siliconangle.com/2026/01/13/onebrief-raises-200m-2-15b-valuation-acquires-battle-road-digital)). Axios rounded the valuation to $2 billion (as of 2026-01-13; [Axios](https://axios.com/2026/01/13/onebrief-demaree-battleroad-seriesd-ai), search extract).
- Acquisition: Battle Road Digital, a Boise, Idaho startup founded in 2021, maker of the AtomEngine simulation platform; the Army picked it as "the core simulation engine of its Next Generation Constructive (NGC) program"; Onebrief plans to run it on NIPR, SIPR, JWICS and coalition networks (as of 2026-01-23; [Onebrief blog](https://onebrief.com/content-hub/onebrief-acquires-battle-road-blog); [SiliconANGLE](https://siliconangle.com/2026/01/13/onebrief-raises-200m-2-15b-valuation-acquires-battle-road-digital)). The price was not disclosed; one data vendor lists about $4 million, which is unconfirmed (as of 2026-01; [CB Insights](https://www.cbinsights.com/company/onebrief/financials), search extract).
- Leadership: Grant Demaree is co-founder and CEO (as of 2026-10-20; [Intelligence Community News](https://intelligencecommunitynews.com/onebrief-secures-army-ngc2-contract/)). Cory Ondrejka, formerly of Google and Meta, became CTO in February 2026 to expand AI features and integrate Battle Road's tools (as of 2026-02-04; [Built In](https://builtin.com/articles/onebrief-hires-cto-20260204)).
- 2026 Army work: a purchase order from Army Forces Command for "Enhanced Collaboration Licenses" worth up to $7,462,493 (as of 2026-03; [HigherGov W56ZLW26P0006](https://www.highergov.com/contract/W56ZLW26P0006/), search extract); an expanded partnership with Second Front Systems to deploy its software (as of 2026-05-18; [Built In headline](https://builtin.com/articles/onebrief-secondfront-expanded-partnership-20260518)); joined the Army's NGC2 program (as of 2026-06-30; [The Defense Post headline](https://thedefensepost.com/2026/06/30/onebrief-us-armys-command-control/)); an enterprise contract in September 2026 whose ceiling the Army later raised to support NGC2, then an NGC2 award for I Corps after about a year of prototyping with the 4th Infantry Division (Ivy Sting exercises, Ivy Mass, Project Convergence Capstone 6 in July) (as of 2026-10-20; [Intelligence Community News](https://intelligencecommunitynews.com/onebrief-secures-army-ngc2-contract/); [The Defense Post, Oct 23, 2026](https://thedefensepost.com/2026/10/23/onebrief-software-us-army-ngc2/)). The Army gave initial one-year NGC2 contracts totaling $93.6 million to nine companies on October 14, 2026 (as of 2026-10; [SAMSearch](https://samsearch.co/government-contracting-news/army-awards-936-million-across-nine-ngc2-application-developers-220879), search extract). One search extract claimed a five-year $20 million IDIQ as prime in September 2026; the article read today gives no amount, so that figure is unconfirmed.
- Size: 100+ employees in January 2025 (Business Wire extract above); Built In lists 350 total employees, undated (as of 2026; [Built In Chicago profile](https://builtinchicago.org/company/onebrief), search extract). Revenue is not public; third-party estimates conflict ($19 million disclosed with the January 2025 round per Multiples.vc, $42 million per ZoomInfo) (as of 2026; [Multiples.vc](https://multiples.vc/private-comps/onebrief), [ZoomInfo](https://www.zoominfo.com/c/onebrief/537567490), search extracts).
- The team: Business Operations; partners are Product, Business Operations, Engineering, Finance, Customer Relations and Sales; "Some team members work remotely, while others work directly alongside customers in operational environments around the world" (as of 2026-12-22; [Onebrief posting](https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f)).
- A search for Onebrief news from November and December 2026 found nothing new (as of 2026-12-23; search run in this session).

### Inferences
- Revenue comes from government licenses and contracts (purchase orders, enterprise contracts, task orders). ARR and retention at Onebrief will likely mean contract periods, renewals and license counts per unit, which is why the posting asks you to reconcile usage data with finance reports.
- Fast growth plus an acquisition explains the metrics catalog job: different teams likely define "active user", "deployment" and "ARR" differently.

### Gaps
- No public customer count, revenue figure or BI stack. Headcount figures conflict.

## 6. Does this job need US citizenship or a clearance?

### Takeaway
No. The posting has no citizenship line and no clearance requirement; clearance eligibility is only a preferred qualification, and the form says "Not all roles require clearance". The risk is softer: some product usage data from classified networks may be out of reach for staff without a clearance, and cleared candidates may be preferred.

### Cited Findings
- Posting: no citizenship or clearance requirement; under Preferred, "eligibility to obtain and maintain a U.S. government security clearance"; the form asks whether you hold an active clearance and notes "Not all roles require clearance" (as of 2026-12-22; [report 078](../../career-data/reports/078-onebrief-2026-12-22.md), Work Auth line; [Onebrief posting](https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f)).
- The owner answered the form: authorized Yes, sponsorship No, no active clearance (as of 2026-12-22; [report 078](../../career-data/reports/078-onebrief-2026-12-22.md), Status line).
- Onebrief plans to run Battle Road on classified networks (SIPR, JWICS) as well as NIPR and coalition networks (as of 2026-01-23; [Onebrief blog](https://onebrief.com/content-hub/onebrief-acquires-battle-road-blog)).

### Inferences
- The BI job works on internal business data (product usage, operations, finance), which normally does not need a clearance. Usage data from deployments on classified or disconnected networks may not flow back to the commercial data stack. Ask how those deployments are counted.
- Export-control rules often treat green card holders as US persons, but this was not verified in this run (the eCFR site blocked automated reading). Do not rely on it without checking.

### Gaps
- No Onebrief statement on export-controlled data access for business staff.

## 7. Five questions to ask the interviewer

### Takeaway
Ask about the metric definitions in conflict, usage counting on classified networks, how contracts become ARR, the stack and AI tool rules, and what success means beyond the catalog.

### Cited Findings
Each question rests on a sourced fact above: the metrics catalog and conflicting definitions (posting), classified-network deployments (Onebrief blog, January 2026), Army purchase orders and enterprise contracts (HigherGov; Intelligence Community News), AI assistants at work (posting), and the six-month indicators (posting).

### Inferences
1. "Which metric definitions conflict most today, for example active users, deployments or ARR, and who signs off on the final definition in the catalog?"
2. "How do you count usage from deployments on classified or disconnected networks, where telemetry may not reach the warehouse?"
3. "How do licenses, enterprise contracts and task orders turn into ARR and renewals in finance reporting, and where does that reconciliation break today?"
4. "What is the stack today (warehouse, BI tool, event tracking), and which AI assistants are approved for work on internal data?"
5. "Beyond the catalog, what would make the first six months a success, and how does this role work with Finance and Sales on pricing and packaging decisions?"

### Gaps
- None beyond those listed above.

## 8. Which site topics should be studied, and what is missing?

### Takeaway
Study SQL, metric definitions and SaaS numbers, data quality, reconciliation, and AI-written SQL first. The site has no defense planning terms, no pricing and packaging analytics, no metrics catalog or lineage design, and no event tracking topic.

### Cited Findings
- Site coverage counts in `site/data/` (counted 2026-12-23 with a script in this session): "metrics catalog" 0 hits; "data lineage" 2 hits (only `t/pipelines.js`); "event tracking" 0; "instrumentation" 3 (observability files, not product analytics); "feature adoption" 0; "unit economics" 3; "military" 2 (only `behavioral.js`, other employers); "window function" 97; "net revenue retention" 11; "semantic layer" 53.
- The site already uses Onebrief's posting as evidence for window functions, AI-assisted SQL with verification, metric definitions and ARR (as of 2026-12-23; `site/data/guide/analyst.js`, `site/data/interview/bi-patterns.js`, `site/data/interview/bi-topics-1.js`, `site/data/interview/bi-topics-4.js`).

### Inferences
Ordered by importance (subject ids from the site list):
- More important: `sql` (window functions, CTEs, debugging others' queries); `metrics` (ARR, retention, churn, cohorts); `quality` (duplicates, schema drift, broken joins); `reconcile` (usage data against finance reports); `aidata` (AI-written SQL and checking it); `model` (a catalog needs clean models and grain); `vague` (turning a vague question into a scope); `rounds-data`; `stories` (caught an error, said no to a number); `recruiter`; `why`.
- Less important: `dash` (self-serve dashboards); `looker` and `powerbi` (the BI tool is not named; the posting prefers Looker, Tableau or Power BI); `dbt` (semantic definitions); `warehouse` (PostgreSQL, Snowflake or BigQuery are preferred); `db-slow` (optimizing others' queries); `bizcase`; `explain`; `writing` (documentation is a stated skill); `ai-tools` (the rule for AI in the interview is unknown, so ask); `takehome` (no reports either way); `project`; `questions`; `offer`; `stats` (cohorts; light).
- Can skip: none with evidence. The topics not listed above are simply outside the posting.
- Not on the site yet: defense planning basics (military staff planning, operational plans, combatant commands, NGC2, classified network names NIPR, SIPR and JWICS, IL5); pricing and packaging analytics (feature adoption, usage intensity, cohort profitability); metrics catalog and lineage design; product event tracking and instrumentation; how government contracts (purchase orders, enterprise licenses, task orders) map to ARR and renewals.

### Gaps
- The study site does not say which BI tool Onebrief uses, because no source does.

## 9. Risks for this candidate

### Takeaway
No hard blocker. The risks are a preferred clearance the candidate cannot get, missing SaaS finance metrics, a pay band that implies a higher bar, and an unknown technical format that may include live coding.

### Cited Findings
- Clearance eligibility is preferred; the candidate cannot hold one (as of 2026-12-22; [Onebrief posting](https://jobs.ashbyhq.com/onebrief/250263de-521e-440a-bc42-7722f75dd75f); [brief](_brief.md)).
- The CV has no SaaS metrics experience (ARR, retention) (as of 2026-12-22; [report 078](../../career-data/reports/078-onebrief-2026-12-22.md), section B).
- Pay is $126,000 to $154,000 plus equity, above the owner's usual target (as of 2026-12-22; [report 078](../../career-data/reports/078-onebrief-2026-12-22.md), section D).
- Engineering candidates faced live coding in CoderPad, including algorithm questions [candidate reports only] (years mostly not visible; [Glassdoor Onebrief interviews](https://www.glassdoor.ca/Interview/Onebrief-Interview-Questions-E4302037.htm)).
- Employee reviews mention time-zone pressure and work-life balance strain [employee reviews only] (2026 and undated; [Glassdoor employee review RVW103266000](https://www.glassdoor.com/Reviews/Employee-Review-Onebrief-E4302037-RVW103266000.htm), search extracts).

### Inferences
- If the BI technical round copies the engineering format, a timed algorithm question is possible; no reports either way for BI. Ask the recruiter early.
- Fully remote, so no on-site requirement is stated; the in-person October week is unverified.

### Gaps
- No evidence on whether cleared candidates are favored for this job in practice.

## Coverage

- Candidate reports counted: Glassdoor about 6 interview reports, all for engineering or unnamed roles, read as search extracts (1 dated 2022; 1 dated 2026 per the earlier repo note; the rest undated). Glassdoor employee reviews: 2 or more (one 2026). Blind 0, Reddit 0, LeetCode Discuss 0, Indeed 0, 1point3acres 0 (not searched: the web search budget ran out). Reports from 2025 or 2026: at least 1 interview report, plus employee reviews.
- Employer pages: 3 (careers page, the posting, the January 2026 CEO blog post).
- News and other sources: 12 news items (SiliconANGLE; Built In articles x3; The Defense Post x2; Intelligence Community News; Axios x2; Business Wire x2 as search extracts; HigherGov), plus SAMSearch (a contract news aggregator), 3 Built In profile pages, and third-party data pages (Multiples.vc, ZoomInfo, CB Insights) used only where marked.
- Where intel is sparse: everything about the BI process (rounds, test format, AI rules, time to offer), the BI stack, and Onebrief's internal values document.
- Disagreement with the study site: none found. The site's Onebrief claims (window functions, AI-assisted SQL with verification, metric definitions, ARR and retention) match the posting. One caution for writers: the site says Onebrief "expects you to use" AI tools for SQL; that is about the job, not the interview, and no source says AI is allowed in the interview.
- Missing site topics: defense planning terms; pricing and packaging analytics; metrics catalog and lineage design; product event tracking; government contracts to ARR.
- Topics marked skippable: none. Every listed topic is kept because the posting needs it or because there are no reports either way.

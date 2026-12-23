# Interview Intel: Coinbase, Data Analytics Engineer

**URL:** https://www.coinbase.com/careers/positions/8447396?gh_jid=8447396
**Legitimacy:** High Confidence
**Report:** [051](../reports/051-coinbase-dae-2026-12-18.md)
**Tracker:** #51, score 4.0/5, status Applied (as of 2026-12-23); applied 2026-12-18, in the owner-approved batch 1 of that day ([2] [16])
**Researched:** 2026-12-23 (second pass the same day; reviewed the same day)
**Sources:** 2 Glassdoor reviews, 2 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 8 1point3acres data science and data analyst threads (2021 to early 2025, titles and summaries only; none for data roles among 99 recent Coinbase posts), 4 other candidate reports, 7 employer pages, 4 news and other (17 candidate reports in all, counting 1 more 1point3acres thread, a late-2026 software engineer onsite; 8 of them from 2025 or 2026). Glassdoor refused every direct read, so its 2 Coinbase reviews (role or date not shown) were read as search summaries. The two Blind posts and the three PracHub reports were read in full; 1point3acres shows only titles and short summaries without a sign-in; one prep-site retelling was read as a search summary by an earlier run. The Blind posts show only a month and day, but their page data dates them 2026-07-25 (Senior) and 2026-01-31 (Manager) (checked 2026-12-23). Reddit could not be searched. coinbase.com refused direct reads, so its pages were read through Wayback Machine copies.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Medium: Coinbase publishes its six-stage hiring process (2024 guide, still linked in December 2026), 3 recent reports cover nearby analytics engineering and software roles, and two 2025 data scientist reports, read in full, show the questions and follow-ups of Coinbase's data interviewers; none is for this title or team.
**Process in one line:** employer guide (2024): application review, a recruiter screen (possibly run by AI first), a 30-minute reasoning and culture test, a SQL and Python screen [candidate reports only], up to four 1:1 final rounds, then a work trial or live coding (which path this IT role takes is not known) and an offer review; about 60 days on average.
**Study first:** [SQL](../../site/subject.html?id=sql), [Data modeling](../../site/subject.html?id=model), [Practical code on messy data](../../site/subject.html?id=code-data)
**Biggest risk:** The posting was gone from Coinbase's job board on 2026-12-23, so the role may be filled or paused; if a recruiter writes, first confirm it is open, then expect the dbt and Airflow gap to be probed, so build the small dbt practice project and say plainly what you have and have not run.

## The 15-minute version (More important)

- Posting status: Greenhouse returned "not found" (HTTP 404) for job 8447396 on 2026-12-23, while it listed 218 other Coinbase jobs ([3]). Watch for a reply or a reposting. Checked again on 2026-12-23 (review, about 16:10): still 404, Greenhouse's own job page for it sends you back to the board with an error, and none of the 216 jobs then listed is a Data Analytics Engineer ([3]). coinbase.com refuses automated reads, so its careers page could not be checked.
- The evidence is thin for this exact seat. No report exists for this title or for IT's Governance and Analytics team, in English or Mandarin (1point3acres has none for data roles among 99 recent Coinbase posts; [22]). The nearest are analytics engineering reports from 2026 (July and January) at higher levels (Senior and Manager), so this lower band may be easier ([12] [13]), and two 2025 data scientist reports that show how Coinbase's data interviewers work ([17] [18]) [candidate reports only]. Coinbase's own six stages are the frame ([4]).
- What decides it: SQL, data modeling and two Python questions. A Senior Analytics Engineer had a screen of 4 SQL and 2 Python questions, then four finals: technical execution, a domain round, a round titled Foundational and a design presentation built as slides (posted 2026-07-25; [12]) [candidate reports only]. Corrected on 2026-12-23 (review): the card left out the Foundational round, which the post lists; what it covered is not reported. Practice SQL with window functions on messy data with duplicates, and practical Python (dictionaries, pandas merges and groupby) before algorithm puzzles.
- How Coinbase's data interviewers push (2025 data scientist and data analyst reports) [candidate reports only]:
  - CoderPad SQL: a 2025 data scientist wrote SQL in CoderPad, a plain shared editor, and the first follow-up asked how to define retention (from the first trade or the first login); the candidate says the interviewer cared most about clear reasoning ([17]). Define every metric before you write the query.
  - A/B test cases: an October 2025 interviewer asked why a 20% lift shrank to 2% when the test was rerun, and what data to check, and the candidate got stuck there ([18]). A March 2025 candidate covered selection bias, users learning over time and a result that is not significant in the answer, and the interviewer cared more about reasoning than formulas ([17]). The posting names no experiments, so give these less time than SQL and modeling.
  - Corrected on 2026-12-23 (review): the March 2025 report lists selection bias, learning and a non-significant result as the candidate's own answer points, not as follow-up questions, and it does not say that code mattered more than the numbers ([17], read again in full).
  - The live Python round: explore a given dataset, build a model and evaluate it ([18]). A data analyst's 60-minute SQL and Python screen surprised the candidate with a Python function to write ([20]). Be ready to write a small function while you talk.
- The biggest gap: no production dbt or Airflow (critical, missing; [2]). Honest answer: "My pipelines were Spark jobs and scripted ETL, not dbt or Airflow. The ideas carry over: layered models, tests, scheduling and loads that can rerun safely." Report 051 suggests a small dbt practice project first; if you build it, present it as practice ([2]).
- For "why us": the team builds the governed data layer IT and EE leadership use, so that every leadership number can be traced and trusted (as of 2026-12-18; [1]). That is your Great Expectations work (validation time cut 50%) and the lost-rows fix (40 rows read to all 301). The recruiter may also ask about your crypto experience or interest ([4]); your crypto market data agent is the only crypto work on your CV, so say that plainly.
- Application limit: the posting allows at most 3 applications within a 6-month period (as of 2026-12-18; [1]), and every one of the 216 Coinbase postings open on 2026-12-23 says the same ([3]); this was your first, and the custody role your second ([16]). Other Coinbase card: [Specialist, Custody Product Operations](coinbase-custody-product-operations-specialist.md).

## Interview steps, in order (More important)

Typical: 5 to 6 stages after the application review; Coinbase says about 60 days (about 8 to 9 weeks) on average, and the order may vary by role (2024 guide, still linked 2026-12-14; [4] [7]). A Senior Analytics Engineer got a verbal offer almost three weeks after the final round ([12]), and a 2025 Senior Data Scientist's loop took about four weeks in all ([17]) [candidate reports only]. No report covers this title, so rows 3 and 4 come from analytics engineering reports, with data scientist and data analyst reports added.

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter screen, possibly AI-run first | A call. A 2025 Coinbase posting said an AI tool runs first screens for some roles, with a recruiter reviewing the answers. A Senior Analytics Engineer's first screen was run by AI | Recruiter, or an AI interviewer first | Your experience, the mission, the tenets, crypto interest; the recruiter shares level and pay | [4] [2024 source]; [8]; [12] [candidate reports only] |
| 2 | Online assessment | About 30 minutes, from an outside vendor Coinbase does not name: logical, spatial, verbal and math reasoning, plus culture fit. A May 2026 software engineer report: 50 reasoning questions in 15 minutes, not meant to be finished. A 2025 data analyst took it before the HR call; a Singapore data scientist had culture and numerical tests first. CodeSignal is only for Product, Engineering and Design | No one (online) | Reasoning and culture fit | [4] [2024 source]; [14] [20] [25] [candidate reports only] |
| 3 | Technical screen | Senior Analytics Engineer: 4 SQL and 2 Python questions; the Python felt like LeetCode easy to medium and medium; no platform named. Senior Data Scientist (March 2025): 2 SQL questions on CoderPad. Data Analyst (early 2025): 60 minutes of SQL and Python by phone | Not reported | SQL and Python | [12] [17] [20] [candidate reports only] |
| 4 | Final rounds | Coinbase: up to four 1:1s on Google Meet, often back to back, each focus shared in advance. Senior (IC5): Tech Execution, a Domain round and a Systems Design Presentation (about 25 minutes of slides, then about 20 minutes of questions). Manager: a SQL round and a Data Modeling round with a screen-share. Data scientists (2025): SQL, live Python, an A/B test case, a product case, a hiring manager round and team fit | A panel of 1:1 interviewers | SQL, modeling, design, tenets | [4]; [12] [13] [17] [18] [candidate reports only] |
| 5 | Work trial | Non-engineering roles get a scenario, prepare a solution and present it to the same panel in a 30-minute call (10 to 15 minutes presenting). Engineering roles do live coding instead. Which path this IT data role takes is not known | The same panel | Solving and presenting | [4] [2024 source] |
| 6 | Offer review | The panel meets; no unanimous vote is needed, but every risk raised must be addressed. The CEO (Brian Armstrong) or COO (Emilie Choi) reviews every offer; a 2023 post called that a temporary guardrail, and whether it still applies is unknown | No one | Not a round | [4]; [15] |

Changed on 2026-12-23, from new reports [candidate reports only]:
- Rows 1 and 2 have no fixed order. A 2025 data analyst passed the assessments before the HR call ([20]), and a Singapore data scientist took the tests before the phone screen ([25]); Coinbase says the order varies by role ([4]).
- Row 3 said no platform was named. A 2025 data scientist's SQL screen ran on CoderPad ([17]); no report names the platform for analytics engineering.
- Row 4 gives Coinbase's own "often back to back". A late-2026 software engineer's four rounds were spread over more than one day, and Coinbase stopped after the first two ([23]) [engineering]. So the days can vary, and any round can end the loop.

## What each round tests, and how to prepare (More important)

### Recruiter screen (More important)
- What they probe: your experience and the role, how the mission resonates with you, your fit with the tenets, and your crypto experience or interest; the recruiter shares level and pay (2024 guide; [4]).
- Reported for a 2025 Senior Data Scientist: 30 minutes by phone on background, motivation and past data projects, and how you work on vague problems with no standard answer; no technical questions (March 2025; [17]) [candidate reports only].
- The application form required you to accept that Coinbase may use AI tools in hiring (as of 2026-12-18; [2]). Expect a possible AI-run first screen ([8] [12]).
- Likely [inferred from JD]: "Walk me through a dbt project you built"; how you structure an Airflow job with retries and backfills (report 051's listed risks; [2]); the quarterly in-person sessions.
- Pay: the form had no salary question. Report 051 suggests saying "within your posted range" if asked; the owner decides ([2]).
- Follow-up depth: not reported.
- A strong answer: one minute on production ETL into cloud warehouses (Spark into Azure Synapse at Stampin' Up!, automated SQL Server ETL at Yatta Ops with a 20% warehouse performance gain), then one honest sentence on crypto and on dbt.

### Online assessment (More important)
- A short reasoning and culture test from a vendor; scored against internal benchmarks ([4]). One 2026 report describes it as more questions than anyone can finish ([14]); a 2025 data analyst passed it before the HR call ([20]) [candidate reports only]. Topics only: logical, spatial, verbal and math reasoning, and culture fit.
- Follow-up depth: not reported (a timed test).
- Prepare: one timed reasoning practice set, so the speed does not surprise you. Ask the recruiter which test comes.

### SQL and Python technical screen (More important)
- Reported: 4 SQL and 2 Python questions at Senior level ([12]); at Manager level, complex queries, tuning them, and practical data problems ([13]) [candidate reports only, 2 reports]. A prep-site retelling, read as a search summary, describes a Coinbase data engineer SQL round about reconciling messy data with duplicates, and a Python round that felt hard in 35 to 40 minutes ([15]) [candidate reports only].
- Reported for nearby data roles [candidate reports only]: SQL on CoderPad with 2 questions, the share of users who passed a trade-count threshold in a recent window (time filters, grouping, distinct counts, the right denominator) and 7-day retention from a users table and a trades table (Senior Data Scientist, March 2025; [17]); a 60-minute phone screen on SQL and Python where a Python function to write came as a surprise, the software gave trouble, and the candidate did not pass (Data Analyst, early 2025; [20]); SQL at medium level, with window functions (role and date not shown; [24]).
- The posting asks for SQL "for complex transformations and query optimization" and Python for scripting and automation ([1]).
- Follow-up depth: for the data scientist, one clarifying follow-up on how to define retention (from the first trade or the first login); the SQL was not very hard, but the interviewer wanted clear reasoning, and code rather than numbers ([17]) [candidate reports only]. For analytics engineering, not reported.
- A strong answer: remove duplicates with a window function and say how you checked the total; explain a slow query's plan; in Python, read, join and count a messy file while talking. Tie it to [Data Accuracy] Lost rows in the Proptimal extraction pipeline (compare record counts against the source) and [Performance] Warehouse performance at Yatta Ops.

### Final rounds: SQL and live Python (More important)
- Reported for a Data Scientist onsite (October 2025, rated hard by the site) [candidate reports only]: SQL, a running total, then a three-part question on a transactions table (adoption and transaction rates, time from adoption to first transaction, transactions outside the user's first region); live Python, exploring a given dataset, then a statistical model, its evaluation and improvements ([18]). A 2024 data scientist worked in a Jupyter notebook from exploration to model ([21]). The Manager analytics engineering finals had a SQL round ([13]).
- Follow-up depth: the second SQL question grew over three parts, and the Python round ran in several stages (exploration, model, evaluation, improvements), with code and numbers expected ([18]) [candidate reports only].
- For this seat [inferred from JD]: expect the exploration and the checks more than the model. Say what you check first (row counts, duplicates, nulls, date ranges) and why.

### Data modeling and design presentation (More important)
- Reported: a Manager-level modeling round asked for tables built for speed and for analysts, and also so that LLMs can answer business questions from them, discussed while sharing a screen ([13]) [candidate reports only]. The Senior design round was a prepared slide deck, not a live whiteboard ([12]) [candidate reports only].
- Likely [inferred from JD]: a star schema for an IT or employee domain (a fact table at a clear grain, conformed dimensions, a slowly changing dimension); dbt model layers and tests; a leadership metric traced back to its source; documenting a data flow nobody wrote down.
- Follow-up depth: in the Manager modeling round the trade-offs were discussed while the candidate shared a screen ([13]), and the Senior design presentation gave about 20 minutes of questions after about 25 minutes of slides ([12]) [candidate reports only]. How deep the questions went is not reported.
- A strong answer: report 051's worked example, a fact table at a clear grain with an employee dimension that keeps history (type 2), tied to the Yatta Ops warehouse work without claiming schema names your CV does not show ([2]).

### Hiring manager 1:1 (More important)
- Reported for a 2025 Senior Data Scientist: a time data changed a decision, how you handle poor data quality, and how you prioritize unclear requests; then a team-fit talk (March 2025; [17]) [candidate reports only].
- Follow-up depth: not reported; the questions were open ([17]).
- A strong answer: [Data Accuracy] Lost rows in the Proptimal extraction pipeline for poor data quality, and [Leadership] Technical lead and product owner at Proptimal for unclear requests turned into specs.

### Experiments and product cases (Less important)
- Reported only for data scientists [candidate reports only]: an A/B test to raise new users' first-trade rate (March 2025; [17]); an A/B test of personalized emails to raise conversion, with success metrics and sample size (October 2025; [18]); a product case on falling retail trading volume during high BTC volatility, answered in four layers: market, user, product, and compliance and risk ([17]). Case themes in Mandarin data science threads: the Super Bowl, a revenue drop and wallets ([21]). PracHub's data scientist guide puts about 40% of its questions on analytics and experiments ([19]) [prep-site retelling].
- Follow-up depth: several "why" and "what if" questions. In March 2025: selection bias, users learning over time, and what to do when the result is not significant, with little interest in formulas ([17]). In October 2025: why a large first lift shrank on rerun, and what data to check; the candidate got stuck there ([18]). In a 2021 senior screen the interviewer kept pressing on A/B testing ([21]) [2021 source].
- Why Less important: the posting names business metrics but no experiments, and no analytics engineering report mentions a case. Still, define each metric before you compute it, which the SQL follow-up also tested [inferred from JD].

### Work trial or engineering path (Less important)
- Which path this role takes is the open question: a work trial presentation, or the engineering path with live coding ([4]).
- Follow-up depth: in a work trial, about 10 to 15 minutes of presenting leaves the rest of the 30-minute call for questions ([4]) [2024 source]. How hard the panel pushes is not reported.
- If it is the engineering path: since March 2026 Coinbase's engineering loops look for AI use at every stage, with an "AI Fluency" rubric of Usage, Application and Understanding Limits (privacy, security, human judgment). Rounds: debugging in a real code base with AI tools, system design with AI, and a behavioral round that asks how you use AI at work. Coinbase says it added no rounds (2026-07-13; [5]). A May 2026 software engineer had one CodeSignal problem and an AI-assisted coding round judged on prompting, checking output and choosing what to keep ([14]); a late-2026 software engineer's onsite had a round titled "AI Enhanced Domain" ([23]) [candidate reports only].

## Values and the behavioral round (More important)

- The 10 cultural tenets (Mission and Culture page, as of 2026-12-14; [6]): Clear communication; Efficient execution; Act like an owner; Continuous learning; Top Talent; Championship team; Customer focus; Repeatable innovation; Positive energy; Mission first (the mission is to increase economic freedom in the world, with no unrelated political activism at work).
- The careers page adds three themes: apolitical, remote-first but not remote-only, and a championship team that rewards outperformance (as of 2026-12-14; [7]).
- What the round looks for: the recruiter screen checks tenet fit ([4]); the engineering behavioral round now asks directly how you use AI at work ([5]); every posting asks for responsible generative AI use with human oversight ([1]). Short, direct answers fit Clear communication.
- Stories to have ready:
  - [Automation] Validation automation at Stampin' Up!: tests and data quality (Efficient execution).
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: fixed at the source (Act like an owner).
  - [Agentic] Human-in-the-loop LLM agent at Proptimal: AI with a human check (Understanding Limits).
  - [Community] Guiding the Aden/Hive open-source project: pull requests and CI/CD.
- Practice the tenets on the site: [Coinbase values and prompts](../../site/behavioral.html?role=bi-ae&employer=coinbase).

## Company facts (Less important)

- (More important) What it sells: retail trading, Coinbase One, staking and USDC rewards; for institutions, Prime (trading, financing, custody, staking), the Exchange and a Derivatives Exchange; for developers, payments, wallets and stablecoins (as of 2026-12-14; [6]). The posting calls Coinbase one place to trade crypto, equities, derivatives and prediction markets (as of 2026-12-18; [1]).
- (More important) The team: Governance and Analytics, inside IT. It loads source data into tested, version-controlled Snowflake tables with dbt and Airflow, and prepares the datasets behind Hex, Looker or Tableau. Remote US with quarterly in-person sessions; base $117,385 to $138,100 plus equity and bonus eligibility (as of 2026-12-18; [1]). The posting does not spell out EE; report 051 guesses employee experience ([2]).
- (More important) Q3 2026 (released 2026-10-29): revenue $1.22 billion, flat on the quarter and down 35% on the year; net income $719 million, mostly from a $715 million gain on crypto held for investment; prediction markets above $200 million in annualized revenue (as of 2026-10-30; [9]).
- Layoffs: on 2026-05-05 Coinbase said it would cut about 14% of staff (roughly 700), cap management at five layers and hire in small AI-native teams (read as search summaries; [10]).
- 2025 acquisitions: Deribit for about $2.9 billion (May), Liquifi (July) and Vector.fun (November, its ninth deal of 2025); none found in 2026 (read as search summaries; [11]).
- A 2026-07-14 disruption degraded transfers and other services for about 50 minutes; the postmortem blamed a misconfigured network component (posted 2026-07-21; [4], blog sidebar).
- AI-written code rose from 5.7% of merged code in Q1 2025 to over 50% in Q4 2025, with people reviewing everything (2026-07-13; [5]).

## Five questions to ask (More important)

1. Is this role still open? I could not find it on the job board on 2026-12-23. [the 404; [3]]
2. The posting says every leadership number must be traceable and tested. Which source systems would I own first, and what tests or freshness checks must a number pass before a leadership forum sees it? [the team's purpose; [1]]
3. Does this IT data role take the engineering path, with CodeSignal and the AI-assisted rounds, or the SQL screen and a work trial? [the two paths; [4] [5]]
4. Is the team preparing Snowflake models for AI agents or LLM questions? [the modeling round on tables for LLM use; [13]]
5. With management capped at five layers since May 2026, how is Governance and Analytics organized, and who sets its priorities? [the May 2026 restructuring; [10]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Analytics engineer or BI engineer](../../site/prepare.html?job=analytics-eng)

In order of importance:
- More important: [SQL](../../site/subject.html?id=sql) `sql`: 4 SQL questions in the reported screen, plus a SQL final round.
- More important: [Metric definitions and SaaS numbers](../../site/subject.html?id=metrics) `metrics`: the posting names business metrics, and a 2025 data scientist's first SQL follow-up was how to define retention ([17]).
- More important: [Data modeling](../../site/subject.html?id=model) `model`: star schemas are named; a modeling round is reported.
- More important: [dbt](../../site/subject.html?id=dbt) `dbt`: named in the posting, and your biggest gap.
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: dbt, Airflow and Snowflake are named, and all three are gaps.
- More important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: the two Python questions, the duplicates round and the live Python round on a dataset ([18]).
- More important: [Data quality](../../site/subject.html?id=quality) `quality`: tests and monitoring checks are a listed duty, and poor data quality came up in a hiring manager round ([17]).
- More important: [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`: every leadership number must be traceable, and data issues fixed at the source.
- More important: [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes) `pipes`: Airflow, retries and backfills.
- More important: [Warehouses: speed and cost](../../site/subject.html?id=warehouse) `warehouse`: Snowflake, a partial gap.
- More important: [How to answer a design question](../../site/subject.html?id=design-how) `design-how`: the design presentation round.
- More important: [Data for AI tools, and AI-written SQL](../../site/subject.html?id=aidata) `aidata`: a Manager modeling round asked for tables that LLMs can query ([13]).
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: responsible generative AI with human oversight is required; the AI questions and the AI-assisted round.
- More important: [Git](../../site/subject.html?id=git) `git`: GitHub pull requests and CI/CD are required.
- More important: [Tableau and Looker](../../site/subject.html?id=looker) `looker`: Looker and Tableau are named; you prepare the datasets behind them.
- More important: [What do you know about our industry?](../../site/subject.html?id=ind-how) `ind-how`: Coinbase's guide says the recruiter asks about your crypto experience or interest ([4]); have a one-minute answer on how Coinbase earns money.
- More important: [Fintech: payments, lending, identity and insurance](../../site/subject.html?id=ind-fin) `ind-fin`: the content for that answer. It explains how Coinbase earns money from trading, USDC and staking, sums up the GENIUS Act's stablecoin rules, and has a practice answer on how much crypto this job needs; it does not explain how crypto itself works.
- More important: [Online tests](../../site/subject.html?id=tests) `tests`: the reasoning assessment that every candidate takes; one timed practice set is the preparation.
- More important: [Speed reasoning tests: CCAT, Wonderlic, PI and SHL](../../site/subject.html?id=oa-speed) `oa-speed`: a 2026 report gave 50 reasoning questions in 15 minutes ([14]), the pace of a CCAT, though no source names the vendor.
- More important: [Before any online test: the rules, the setup and the pace](../../site/subject.html?id=oa-start) `oa-start`: ask which test comes and set up the computer the day before; a 2025 data analyst had trouble with the software in the SQL and Python screen ([20]).
- More important: [CoderPad, Karat, Codility and TestGorilla](../../site/subject.html?id=oa-code-other) `oa-code-other`: CoderPad is the only platform named for a Coinbase data SQL screen (a 2025 data scientist; [17]).
- More important: [Recorded video and AI interviewers](../../site/subject.html?id=oa-video) `oa-video`: a Senior Analytics Engineer's first screen was run by AI ([12]), and a 2025 Coinbase posting said an AI tool runs first screens for some roles ([8]).
- More important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: the Senior screen's Python felt like LeetCode easy to medium ([12]); practice practical data code first.
- Less important: [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome`: the work trial, if this role gets one.
- Less important: [Analytics and BI interviews, round by round](../../site/subject.html?id=rounds-data) `rounds-data`: how these loops usually run.
- Less important: [Statistics and experiments](../../site/subject.html?id=stats) `stats`: A/B tests came up in both 2025 data scientist reports ([17] [18]), but the posting names no experiments and no analytics engineering report has one.
- Less important: [Business cases: why did this number move?](../../site/subject.html?id=bizcase) `bizcase`: the BTC volatility case and the revenue drop theme are data scientist cases ([17] [21]); the posting names none.

Missing from the site (checked again on 2026-12-23 against site/data, including the 22 subjects and the 9 industry subjects added that day):
- Crypto basics for the recruiter's crypto question, narrowed on 2026-12-23: `ind-fin` now explains how Coinbase earns money from trading, USDC and staking, the GENIUS Act, and how much crypto this job needs. Still missing: how an exchange matches trades, what a wallet and an onchain transfer are, and how staking works: no subject explains them (`payments` covers card networks only).
- Hex, one of the three BI tools the posting names: no subject (`looker` covers Tableau and Looker only; "hex" elsewhere means hex encoding). Low priority.

## Gaps and how to answer them (Less important)

- dbt or Airflow (critical, missing; [2]): "I have not run dbt or Airflow in production. My pipelines were Spark jobs and scripted ETL with Great Expectations checks. The patterns are the same: layered models, tests, scheduling and loads that can rerun."
- Snowflake or Databricks (critical, partial; [2]): "My cloud warehouses were Azure Synapse and BigQuery, and I improved warehouse performance 20% at Yatta Ops. Snowflake is new to me."
- Star and snowflake schemas (critical, partial; [2]): walk through one worked example (fact at a clear grain, conformed dimensions, history kept for employees), and say your CV lists data modeling but does not name a star schema.
- Documenting source system data flows (critical, partial; [2]): use [Leadership] Technical lead and product owner at Proptimal (turned requirements into specs) and the CI/CD practices you set on the open-source project.

## Sources (Can skip)

1. Coinbase, "Data Analytics Engineer" posting (Req P79048), https://www.coinbase.com/careers/positions/8447396?gh_jid=8447396; saved copy ../jds/051-2026-12-18_coinbase_data-analytics-engineer.md (2026-12-18), read 2026-12-23. employer page
2. Evaluation report 051, ../reports/051-coinbase-dae-2026-12-18.md, 2026-12-18 (includes the application form's AI acknowledgment), read 2026-12-23. local file
3. Greenhouse job board API, Coinbase: https://boards-api.greenhouse.io/v1/boards/coinbase/jobs (218 jobs listed) and https://boards-api.greenhouse.io/v1/boards/coinbase/jobs/8447396 (HTTP 404), read 2026-12-23. employer page
4. Coinbase blog, "How to interview at Coinbase", https://www.coinbase.com/blog/how-to-interview-at-coinbase, 2024-03-19, read through the Wayback copy https://web.archive.org/web/20260726031724/https://www.coinbase.com/en-ca/blog/how-to-interview-at-coinbase (captured 2026-07-26; its sidebar lists the 2026-07-21 postmortem), read 2026-12-23. A second search on 2026-12-23 found no newer or role-specific Coinbase prep page. employer page
5. Coinbase blog, "Interviewing Engineers in the AI Era: Lessons from a Year of Rebuilding", https://www.coinbase.com/blog/interviewing-engineers-in-the-ai-era-lessons-from-a-year-of-rebuilding, 2026-07-13, read through the Wayback copy https://web.archive.org/web/20261108043727/https://www.coinbase.com/en-ca/blog/interviewing-engineers-in-the-ai-era-lessons-from-a-year-of-rebuilding (captured 2026-11-08), read 2026-12-23. employer page
6. Coinbase, Mission and Culture page, https://www.coinbase.com/mission, read through the Wayback copy https://web.archive.org/web/20261214030122/https://www.coinbase.com/en-ca/mission (captured 2026-12-14), read 2026-12-23. employer page
7. Coinbase, careers page, https://www.coinbase.com/careers, read through the Wayback copy https://web.archive.org/web/20261214131919/https://www.coinbase.com/en-ca/careers (captured 2026-12-14), read 2026-12-23. employer page
8. Built In Colorado, copy of Coinbase's "Senior Associate, Custody Product Operations" posting (2025; it disclosed AI-run first screens and allowed up to four applications in 30 days), https://www.builtincolorado.com/job/senior-associate-custody-product-operations/7706112, removed 2025-11-24, read 2026-12-23. employer page (copy)
9. The Block, "Coinbase Q3 net income jumps 66% as prediction markets gain traction", https://theblock.co/news/business/2026-10-30-coinbase-q3-net-income-jumps-432189, 2026-10-30, read 2026-12-23. news
10. The Block, "Coinbase cuts 14% of staff as it navigates downturn, shifts to AI-native operations", https://www.theblock.co/news/business/2026-05-05-coinbase-cuts-staff-400023, 2026-05-05, read as a search summary 2026-12-23; consistent with Fortune, https://fortune.com/2026/05/05/coinbase-layoffs-14-of-employees-ai-tech-ai-job-anxiety-crypto/, and SiliconANGLE, https://siliconangle.com/2026/05/05/coinbase-cuts-staff-14-citing-crypto-market-downturn-ai-adoption/. news
11. Coinbase 2025 acquisitions, search summaries read 2026-12-23: The Block on Deribit, https://www.theblock.co/news/business/2025-05-08-coinbase-agrees-to-acquire-crypto-derivatives-exchange-deribit-in-record-2-9-billion-deal-353657 (2025-05-08); Fortune on Liquifi, https://fortune.com/crypto/2025/07/02/coinbase-liquifi-acquisition-mergers-acquisitions-crypto-industry/ (2025-07-02); Fortune on Vector.fun, https://fortune.com/2025/11/21/coinbase-buys-solana-vector-fun-acquisition-spree/ (2025-11-21). news
12. Blind, "Coinbase final interviews for a Senior Analytics Engineer role", https://www.teamblind.com/post/coinbase-final-11-interviews-senior-analytics-engineer-role-gxrds7o5, dated Jul 25 with no year shown (an earlier run recorded 2026), read in full 2026-12-23. candidate report
13. Blind, onsite interviews for Coinbase Manager, Analytics Engineering, https://www.teamblind.com/post/need-guidance-on-onsite-interviews-for-coinbase-manager-analytics-engineering-role-c81n6bf2, dated Jan 31 with no year shown (an earlier run recorded January 2026), read in full 2026-12-23. candidate report
14. PracHub, "Coinbase Software Engineer interview with CodeSignal and an AI coding round", https://prachub.com/interview-experiences/coinbase-software-engineer-interview-with-codesignal-and-an-ai-coding-round-30211, interview May 2026, published 2026-12-03, read in full 2026-12-23. candidate report
15. Local research: ../../research/13-data-ai-engineer-hiring.md (2026-12-16); ../../research/32-bi-analytics-engineer-interviews-2026-12-22.md; ../../research_notes/Data and AI interview verification/coverage-ae-de.md (2026-12-23; it cites algo.monster, https://algo.monster/ai-coding-interview/coinbase, DataInterview, https://www.datainterview.com/blog/coinbase-data-engineer-interview, and Interview Query, https://www.interviewquery.com/interview-guides/coinbase-data-engineer, read as search summaries); ../../research_notes/Employer values verification C/voter2-coinbase-blog-tenets.md (2026-12-16, the 2023 guardrail post). local file
16. Tracker, ../data/applications.md, rows 51 and 138 (Notes column), read 2026-12-23. local file
17. PracHub, "Coinbase Senior Data Scientist interview experience: SQL, A/B test design and a BTC volatility case", https://prachub.com/interview-experiences/coinbase-senior-data-scientist-interview-experience-sql-a-b-test-design-and-a-btc-volatility-case, interview March 2025, posted 2026-08-25, a first-person account edited by the site, read in full 2026-12-23. candidate report
18. PracHub, "Coinbase Data Scientist interview experience: case study, SQL and a live Python EDA round", https://prachub.com/interview-experiences/coinbase-data-scientist-interview-experience-case-study-sql-and-a-live-python-eda-round, interview October 2025, posted 2026-08-25, edited by the site, read in full 2026-12-23. candidate report
19. PracHub, "Coinbase Data Scientist Interview Guide 2026", https://prachub.com/interview-guide/coinbase-data-scientist-interview-guide, updated 2026-11-26 (8 undated reports, 58 questions: about 40% analytics and experiments, 24% SQL and Python, 17% statistics, 9% behavioral, 7% coding, 3% machine learning), read in full 2026-12-23. news and other (prep site)
20. 1point3acres, two Coinbase Data Analyst threads, January to March 2025: assessments and HR screen, https://www.1point3acres.com/interview/thread/1117851, and a SQL and Python phone screen, https://www.1point3acres.com/interview/thread/1121750; summaries read 2026-12-23, details behind a sign-in. candidate report (Mandarin site)
21. 1point3acres, six older Coinbase data science threads: https://www.1point3acres.com/interview/thread/1049187, https://www.1point3acres.com/interview/thread/1060580 and https://www.1point3acres.com/interview/thread/1082319 (2024), https://www.1point3acres.com/interview/thread/1058182 (2023), https://www.1point3acres.com/interview/thread/801220 and https://www.1point3acres.com/interview/thread/708285 (2021); summaries read 2026-12-23, forum copies seen only as search summaries; plus forum tag pages seen as a search summary (the case themes; dates not shown). candidate report (Mandarin site)
22. 1point3acres, Coinbase interview list, https://www.1point3acres.com/interview/company/coinbase and its pages 2 to 4 (29 pages in all; pages 1 to 4 hold 99 entries posted 2025-09-30 to 2026-12-21, none labeled a data or operations role), listing read 2026-12-23. candidate report list (Mandarin site)
23. 1point3acres, Coinbase Senior Software Engineer, https://www.1point3acres.com/interview/thread/1201296, October to December 2026, posted 2026-12-21; summary read 2026-12-23, its forum copy seen as a search summary. candidate report (Mandarin site)
24. Glassdoor, Coinbase review on SQL at medium level with window functions, https://www.glassdoor.com/Interview/Coinbase-Interview-E779622-RVW96274942.htm, role and date not shown, read as a search summary 2026-12-23. candidate report
25. Glassdoor, Coinbase Data Scientist in Singapore (culture and numerical tests, a phone screen, a case and an onsite; explain an A/B test), https://www.glassdoor.co.in/Interview/Coinbase-Interview-E779622-RVW90693820.htm or https://static.glassdoor.ca/Interview/Coinbase-Interview-E779622-RVW91036820.htm (the summary did not say which), date not shown, read as a search summary 2026-12-23. candidate report

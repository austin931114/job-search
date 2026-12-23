# Interview Intel: Socure, Data Scientist II, Client Analysis

**URL:** https://jobs.ashbyhq.com/socure/095be3e2-8fbc-49c6-84cb-1d765d0a8576
**Legitimacy:** High Confidence
**Report:** [077](../reports/077-socure-2026-12-22.md)
**Tracker:** #77, score 3.6/5, status Applied (as of 2026-12-23); applied 2026-12-22 ([19])
**Researched:** 2026-12-23
**Sources:** 15 Glassdoor reviews (read in full 2026-12-23: 9 data scientist, 4 senior data scientist, 1 Associate Machine Learning Engineer, 1 Senior Data Engineer), 0 Blind posts (searched: 16 posts, none about interviews; [9]), 0 Reddit threads (searched; not reachable), 0 LeetCode Discuss posts (searched: one unanswered question), 0 1point3acres or other Mandarin posts (searched "Socure 面经"), 1 other candidate report (a PracHub summary, October 2026), 6 employer pages, 8 news and other (16 candidate reports in all, 7 of them from 2025 or 2026; none names Client Analysis); plus 5 repository files. Indeed showed no results.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Medium: 15 Glassdoor reviews of Socure data science loops from 2020 to 2026, read in full, agree on one pattern, but none names Client Analysis.
**Process in one line:** recruiter call, a live SQL and Python screen with a medium Python problem (PySpark in two 2025 reports), hiring manager, a take-home that compares classification models or models fraud-like data (length not reported for data scientists), a panel where you present it, then a VP; about 4 to 6 rounds over 2 to 5 weeks.
**Study first:** [SQL](../../site/subject.html?id=sql), [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle), [Machine learning basics](../../site/subject.html?id=ml)
**Biggest risk:** the live screen had an easy-to-medium or medium Python problem in 5 reports from 2024 to 2025, and once tested PySpark without warning (January 2025), which makes it a timed algorithm test in practice.

## The 15-minute version (More important)

- Evidence is medium for Socure data scientist loops and none for Client Analysis. The pattern: recruiter call, a live SQL and Python screen, hiring manager, take-home, a panel where you present it, then a VP; about 4 to 6 rounds over 2 to 5 weeks; several candidates were ghosted (as of 2026-12-23; [7] [11]) [candidate reports only].
- Timed algorithm risk: in 5 reports from 2024 to 2025 the live screen paired SQL with an easy-to-medium or medium Python problem; in February 2025 it was one LeetCode-medium problem plus PySpark plus SQL, and in January 2025 a Senior Data Scientist was tested on PySpark without notice in a round billed as Python and SQL (as of 2025-03-22; [7]) [candidate reports only]. Ask the recruiter what the screen covers, on which platform, whether PySpark is in scope, and the take-home's time limit (no data scientist report gives one); then practice window-function SQL and one medium Python problem a day.
- What decides it: explaining how Socure's fraud and identity models perform on a client's own data, to bank risk teams and to Socure's sales staff. The team sits in the Commercial department, works with Sales, Solution Consultants, Account Managers and Technical Account Managers before and after a sale, and pays a $75,000 commission on top of base (as of 2026-12-23; [1] [2] [17]).
- The one exercise: a client readout. Score a client's past applications; table the fraud caught and good customers flagged at review rates of 1, 3 and 5 percent; pick a threshold and say what it trades; explain AUC and what it hides; end on one slide [inferred from JD]. Socure's marketing states results this way, for example 98 percent of fraud in the riskiest 5 percent with a false reject rate under 1 percent for DocV Omega, its document check (as of 2026-12-23; [14]).
- Biggest gap: fraud and identity experience is strongly preferred, and backtesting, threshold tuning, SHAP, Databricks and Snowflake are not on your CV (as of 2026-12-22; [18]). Say so, then bridge with measured classifiers (62 to 71 percent), the CrowdStrike threat classifier, and Spark ETL on Azure, and show you can read a score band table.
- For "why us": ARR was $364 million at Q2 2026, up 63 percent, with net dollar retention of 133 percent; an August 2026 round valued Socure at $5.2 billion; it bought Fravity (now RiskOS_Agents) and Qlarifi, and customers doubled to more than 6,000 by Q3 2026 (as of 2026-10-15; [4] [5] [13]). Compete to win is a value, and this team supplies the numbers for head-to-head deals ([3]).
- Logistics: hybrid on Tuesday and Wednesday at a hub (the Washington, DC hub is in Tysons, Virginia), travel up to about 30 percent, $130,000 to $155,000 base outside New York and San Francisco (as of 2026-12-22; [1] [18]); ask for the range at the recruiter screen and keep your number the same as on the form (check the tracker note; [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay)).

## Interview steps, in order (More important)

Typical: a February 2025 referral called it a standard four-round process: HR call, a technical round, the hiring manager, then a take-home presented to a panel; in the newest data scientist report (September 2026) the hiring manager came right after the recruiter, with a project promised to those who passed; a guide lists six stages, all unconfirmed; Glassdoor's average for data scientists is 26 days (10 reports); a Senior Data Scientist was promised a reply within 72 hours and got none (January 2025); an Associate Machine Learning Engineer's process took 4 days (August 2025) (as of 2026-12-23; [7] [8] [11]) [candidate reports only]. Socure's application form asks for consent to identity verification and to keeping contact data for 5 years, so expect an identity check during hiring (as of 2026-12-22; [18]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter call | About 30 minutes (a guide's estimate) | A recruiter | Projects you owned, impact, ambiguity, AI use; hub and travel; a basic ML question (May 2024) | [7] [11] [candidate reports only]; length [12] |
| 2 | Technical screen | Live, about 60 minutes (a guide's estimate); platform not named | A data scientist | Two window-function SQL questions, one medium Python problem, PySpark at times | [7] [candidate reports only]; length [12] |
| 3 | Hiring manager | Length not reported | The hiring manager | Fit, ML basics, past work | [7] [candidate reports only] |
| 4 | Take-home | Length not reported for data scientists; a guide budgets 3 to 6 hours (its own estimate) | Done alone | Compare classification models, or model a fraud-like data set and justify the metrics; prepare data; business case; slides | [7] [11] [candidate reports only] |
| 5 | Panel presentation | Panels of 4 (May 2024) and 5 (January 2024) | Data scientists; the hiring manager, a VP and a senior data lead (February 2025); sales staff possible [inferred] | Defend your approach and reasoning | [7] [candidate reports only] |
| 6 | VP or leader | Length not reported | A VP | Explaining work to non-technical people (May 2024); billed as behavioral, it became ML case studies (June 2025) | [7] [candidate reports only] |

## What each round tests, and how to prepare (More important)

### Recruiter call (Less important)
- Reported (1 summary, October 2026): end-to-end projects you owned, quantified impact, ambiguous problems, trade-offs, and how you use AI in daily work; follow-ups not reported (as of 2026-10; [11]) [candidate reports only].
- Likely [inferred from JD]: you must live near a hub; 30 percent travel; the commission; why client-facing data science ([1]).
- Ask: the screen's topics and platform, whether PySpark is in scope, and the take-home's time limit and AI rule.

### Technical screen: SQL, Python and maybe PySpark (More important)
- Reported (4 reports, 2024 to 2025): two SQL ranking questions and an easy-to-medium Python question (April 2024); two PARTITION BY questions (May 2024); PySpark without notice (January 2025); one LeetCode-medium problem, PySpark questions and SQL, then a hiring manager (November 2025) (as of 2025-11; [7]) [candidate reports only]. A guide adds pandas-style tasks: removing duplicates, running totals, period-over-period change, cohort retention ([11]) [candidate reports only].
- Follow-up depth: not recorded for the live rounds.
- Prepare: ROW_NUMBER, RANK, LAG and running sums over PARTITION BY; one medium Python problem in 25 minutes, talking as you go; PySpark DataFrame basics (select, filter, groupBy, join, a window).

### Statistics and ML questions (More important)
- Reported (2022 to 2025, undated): define AUC for a person without a technical background; explain a p-value; linear against logistic regression (as of 2026-12-23; [7]) [candidate reports only].
- Likely [inferred from JD]: precision and recall at a cutoff; train, holdout and out-of-time tests; threshold tuning; SHAP output explained to a fraud manager ([1]).
- A chain to practice [inferred from JD]: "AUC is 0.85 on the client's file. Is that good?", then "What does the client see at their review rate?", then "Why might it drop next quarter?", then "Show it on one slide."

### Hiring manager (Less important)
- Reported: a hiring manager after the technical round (November 2025) and a behavioral round with a team lead (May 2024); no question text (as of 2025-11; [7]) [candidate reports only].
- Likely [inferred from JD]: a data story you presented to executives; a client whose fraud labels are weak; working with Sales on a deadline ([1]).

### Take-home (More important)
- Reported: compare classification models, prepare the data, build a presentation and a short business case; billed at 2 hours but about 3 to do well; another candidate got no feedback; a senior candidate's had Python, R and shell questions (undated; as of 2026-12-23; [7]) [candidate reports only].
- Prepare: plan 3 hours plus slides; ask whether 2 hours is a hard limit and whether AI tools are allowed; check every number twice (Details matter is a value; [3]); end with the business case in the client's terms.

### Panel presentation (More important)
- Reported (1 report, May 2024): a panel of four heard the take-home and asked about approach and thought process (as of 2024-05; [7]) [candidate reports only]. This is the only recorded follow-up depth.
- The team is in Commercial, so sales staff may join [inferred]; ask who sits on it ([2]).

### VP or leader (Less important)
- Reported: a VP final (May 2024); a November 2025 final billed as behavioral became ML case studies, then no feedback for four weeks (as of 2025-11; [7]) [candidate reports only]. Keep ML case answers ready even for a "behavioral" final.

## Values and the behavioral round (Less important)

Socure's eight values, with each meaning in short (careers page updated 2026-12-12, read 2026-12-23; [3]):
- Impact more than effort: count fraud stopped and customers won, not hours.
- Never stop learning: learn faster than fraudsters do.
- Act like the owner: own your outcomes and the company's.
- Compete to win: expect to win every head-to-head.
- Customer obsessed: make the customer's fraud team the hero.
- Collaborate selflessly: help each other a lot.
- Be candid: debate openly and early.
- Details matter: in regulated industries a fraction of a point is worth millions.

The posting warns that people who want predictability or a narrow scope will not fit (as of 2026-12-22; [1]). No report says which values are scored; the October 2026 recruiter focused on ownership, impact and AI use ([11]) [candidate reports only].

Stories from your story bank ([22]):
- Impact more than effort, Compete to win: [Fine-Tuning] Patent classification, 62 to 71 percent against a baseline.
- Customer obsessed: [Efficiency] Volvo Cars support classifier (cut 90 percent).
- Details matter, Be candid: [Data Accuracy] Lost rows in the Proptimal pipeline.
- Never stop learning: [Standards] CrowdStrike threat data, your bridge to fraud.
- Act like the owner: [Automation] Validation automation (cut 50 percent); the posting asks for tools that speed up analysis ([1]).

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells: identity verification and fraud scores, document verification (DocV Omega), and the RiskOS decision platform (the former Effectiv), plus RiskOS_Agents from Fravity (as of 2026-10-15; [4] [13]). More than 6,000 customers at Q3 2026, after 3,000+ joined through channel partners; new customers included Binance.US, SoFi, Circle and Stellar; 180 public sector organizations (as of 2026-10-15; [13]).
- (More important) The team: Data Science, Client Analysis, listed under the Commercial department while Socure's other data scientist jobs sit under AI and Data (as of 2026-12-23; [2]). It analyzes customer data sets, explains how Socure's models perform, helps customers build risk policies, tells data stories before and after a sale, automates analysis and sometimes builds models. Named tools: PySpark, pandas, H2O, SHAP, SQL, Redshift, Snowflake, Databricks, EMR, Airflow, SFTP and PGP files, webhooks, Tableau, Looker; and backtesting, out-of-time analysis, threshold tuning and model and rule QA (as of 2026-12-22; [1]). The team posted roles at least three times: a senior one (removed 2025-07-28), a DS II (removed 2026-06-17) and this one (as of 2026-12-23; [17]).
- (More important) Growth: Q2 2026 ARR $364 million, up 63 percent, net dollar retention 133 percent; an August 2026 investment at a $5.2 billion valuation led by Summit Partners with Goldman Sachs Alternatives, Wells Fargo, Docusign and others, mixing new capital with an employee share tender; Socure gave no size, and two outlets report $156 million (as of 2026-08-27; [4] [15]). Q3 2026: $42.7 million new bookings, $34.2 million renewed across 75 customers, logo churn 0.4 percent, tracking toward about $450 million ARR at year end (as of 2026-10-15; [13]).
- Deals: Qlarifi, a real-time buy now, pay later credit database, used with the Identity Graph and RiskOS to spot loan stacking and first-party fraud (2025-12-05; [5]); Effectiv for $136 million (agreed 2024-10-24; older source, still true; [6]).
- Layoffs: about 13 percent in mid-2022 and another cut in January 2023 (older sources; [16]); none found for 2025 or 2026 (as of 2026-12-23; [20]).
- How results are sold: a card issuer re-ran a year of data against its legacy vendor, and one study covered 8.5 million records (search summary; as of 2026-12-23; [14]). SentiLink's public retrostudy guide shows the same method ([10]).
- Leader: Johnny Ayers, founder and CEO; Socure was founded in 2012 (as of 2026-12-23; [3]).

## Five questions to ask (More important)

1. Walk me through a typical prospect analysis: what the client sends, how long from file to readout, and who presents it? [the posting's SFTP and reporting tools; [1]]
2. Which result moves a deal most: fraud caught at the same approval rate, fewer manual reviews, or dollars saved? How do you handle a client whose fraud labels are weak? [[1]]
3. How is the $75,000 commission earned: new deals supported, renewals or upsell? [[1]]
4. With RiskOS_Agents and Qlarifi's data in the platform, what new client analyses will the team run in 2027? [[4] [5]]
5. This team posted roles in 2025, mid-2026 and now. Is this seat new or a backfill, and what would a strong first six months look like? [[17]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Data scientist](../../site/prepare.html?job=data-sci)

- More important: [SQL](../../site/subject.html?id=sql) `sql`: window-function questions in two 2024 screens ([7]).
- More important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: a LeetCode-medium problem in November 2025 ([7]); your weak spot.
- More important: [Spark, Kafka and Hadoop](../../site/subject.html?id=stream) `stream`: PySpark in January and November 2025 ([7]); Spark and Databricks in the posting ([1]).
- More important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: pandas-style tasks ([11]).
- More important: [Machine learning basics](../../site/subject.html?id=ml) `ml`: AUC and regression questions; precision, recall and splits.
- More important: [Credit and fraud risk](../../site/subject.html?id=credit) `credit`: cutoffs and review bands, the posting's threshold tuning.
- More important: [Statistics and experiments](../../site/subject.html?id=stats) `stats`: p-value questions.
- More important: [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome` and [Explain it in plain words](../../site/subject.html?id=explain) `explain`: the take-home and panel; "explain AUC to a non-technical person" was asked ([7]).
- More important: [Fintech: payments, lending, identity and insurance](../../site/subject.html?id=ind-fin) `ind-fin`: Socure's line and numbers for "What do you know about our industry?", KYC and CIP, synthetic identity fraud, and fraud capture at a review rate with a retro study answer (added to the site 2026-12-23).
- Less important: [Proof of concept, business case and questionnaires](../../site/subject.html?id=pilot) `pilot` (close to a client readout); [Business cases: why did this number move?](../../site/subject.html?id=bizcase) `bizcase`; [Tableau and Looker](../../site/subject.html?id=looker) `looker` and [Improve a dashboard](../../site/subject.html?id=dash) `dash`; [Warehouses: speed and cost](../../site/subject.html?id=warehouse) `warehouse` (Snowflake, Redshift); [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes) `pipes` (Airflow, SFTP files, weekly reports); [Data quality](../../site/subject.html?id=quality) `quality`; [Agents that act, and their limits](../../site/subject.html?id=agents) `agents` (agentic workflows in the posting); [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools` (asked by the recruiter, [11]); [The interviewer plays the customer](../../site/subject.html?id=roleplay) `roleplay` (no reports either way of a mock client); [The talk with a founder or a senior leader](../../site/subject.html?id=leader) `leader` (the VP final); [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay` (the pay question; the posted range differs by hub, [1]); [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`.
- Can skip: none. No source shows a round that leaves a topic out.

Missing from the site:
- Identity verification basics: `ind-fin` now covers KYC and CIP ("Fintech rules: what each one changes in your work") and synthetic identity fraud against identity theft (a term card); how document verification works, and first-party fraud (only named), are still missing ([21]).
- Fraud score evaluation: fraud caught in the riskiest X percent is now in `ind-fin` (the fraud capture rate in "Lending, identity and insurance: how they make money"), and a practice question in the [industry guide](../../site/interview.html?guide=industry) works out the false positive rate at a 5 percent review rate; KS, Gini and score band tables are still missing ([21]).
- Retro study and backtest design: `ind-fin` now gives scoring as of the application date (a follow-up in "Lending, identity and insurance: how they make money") and defines out-of-time tests in a few words; label quality and seasoning, and rejected applications, are still missing.
- SHAP and model explanations for clients: `ind-fin` defines SHAP only in a few words ("each input's share of a score") and says how to get reason codes from a model, the inputs that pushed the score down most in plain words ("Fintech rules: what each one changes in your work"); reading SHAP output and explaining it to a client are still missing ([21]).
- Graph analytics and entity resolution, both named in the posting ([1]): the site has no graph analytics, and entity resolution basics only as matching the records of one person or company across two business systems, in "Prove that two systems agree: matching and reconciliation" (`design-connect`).

## Gaps and how to answer them (Less important)

- Identity verification and fraud prevention (strongly preferred; missing; [18]): "This is new to me. The closest work is a Llama threat classifier and a CVE database at CrowdStrike."
- Unsupervised learning (required with supervised; partial, no clustering on the CV; [18]): say what you have shipped (supervised classifiers) and what you have not, then how you would use clustering on a client file.
- Databricks and Snowflake (missing; [18]): Spark ETL on Azure, BigQuery and Synapse are the nearest.
- Backtesting, threshold tuning and SHAP (partial; [18]): learn the out-of-time split and a score band table first.
- Travel up to about 30 percent and two office days in Tysons: ask how the travel is spread across the year ([1]).

## Sources (Can skip)

1. Socure on Ashby, "Data Scientist II, Client Analysis", https://jobs.ashbyhq.com/socure/095be3e2-8fbc-49c6-84cb-1d765d0a8576, published 2026-12-22 per the Ashby API (the saved copy says 2026-12-21), read 2026-12-23 ([saved copy](../jds/077-2026-12-22_socure_data-scientist-ii-client-analysis.md)). employer page
2. Socure job board API, https://api.ashbyhq.com/posting-api/job-board/socure?includeCompensation=true, accessed 2026-12-23 (departments, pay). employer page
3. Socure, Careers, https://www.socure.com/careers, updated 2026-12-12, accessed 2026-12-23. employer page
4. Socure, growth investment and Fravity acquisition, https://www.socure.com/resources/news-and-press/strategic-growth-investment-fravity-acquisition, 2026-08-27. employer page
5. Socure, "Socure acquires Qlarifi", https://www.socure.com/news-and-press/socure-acquires-qlarifi, 2025-12-05. employer page
6. Socure, Effectiv acquisition, https://www.socure.com/news-and-press/socure-to-acquire-effectiv-for-136m, 2024-10-24 (older). employer page
7. Glassdoor, Socure interviews, data scientist and other reports read as search summaries, https://www.glassdoor.com/Interview/Socure-Interview-Questions-E1627708.htm, accessed 2026-12-23; result pages included https://www.glassdoor.com/Interview/Socure-Interview-E1627708-RVW42595760.htm, https://www.glassdoor.com.au/Interview/Socure-Interview-E1627708-RVW92174355.htm, https://www.glassdoor.ca/Interview/Socure-Interview-E1627708-RVW104045412.htm and https://www.glassdoor.com/Interview/Socure-Interview-E1627708-RVW92433930.htm; page mapping not confirmed. candidate reports
8. Glassdoor, Socure Associate Machine Learning Engineer (August 2025), https://www.glassdoor.ca/Interview/Socure-Associate-Machine-Learning-Engineer-Interview-Questions-EI_IE1627708.0,6_KO7,42.htm, search summary. candidate report
9. Blind, Socure interview page, https://www.teamblind.com/company/Socure/posts/socure-interview, accessed 2026-12-23. other
10. SentiLink, "What goes into a SentiLink retrostudy", https://www.sentilink.com/resources/blog/what-goes-into-a-sentilink-retrostudy, 2026-05-05 (a competitor's method guide). other
11. PracHub, Socure data scientist guide, https://prachub.com/interview-guide/socure-data-scientist-interview-questions-guide-2026, updated 2026-09-24 (stages unconfirmed; one October 2026 candidate summary counted). candidate report
12. Nora, Socure data scientist guide (Big Data R&D team; cites no reports), https://interview.norahq.com/interview-guides/socure-data-scientist-interview-guide-2026, 2026-07-25. other
13. ID Tech, Socure Q3 2026 bookings, https://idtechwire.com/socure-reports-42-7-million-in-q3-bookings-as-customer-count-doubles/, 2026-10-15. news
14. ID Tech on DocV Omega results, https://idtechwire.com/socure-reports-docv-omega-fraud-detection-results/, and Socure's blog on beating a legacy vendor, https://www.socure.com/blog/outperform-fraud-detection-improvements, search summaries 2026-12-23. news
15. Crunchbase News, https://news.crunchbase.com/venture/socure-raises-acquires-agentic-ai-startup-fravity/, and FinSMEs, https://www.finsmes.com/2026/08/socure-raises-156m-acquires-fravity.html, August 2026, search summaries. news
16. Biometric Update, 2022 and 2023 layoffs (older), https://www.biometricupdate.com/202206/staffing-investments-continue-apace-at-digital-id-firms-but-cuts-also-announced and https://www.biometricupdate.com/202301/socure-slashes-workforce. news
17. Built In copies of earlier Client Analysis postings, https://builtin.com/job/data-scientist-ii-client-analysis/9186299 (removed 2026-06-17) and https://builtin.com/job/senior-data-scientist-client-analysis/7188612 (removed 2025-07-28). other
18. Evaluation report 077, [../reports/077-socure-2026-12-22.md](../reports/077-socure-2026-12-22.md), 2026-12-22. repository file
19. Tracker row #77, [../data/applications.md](../data/applications.md), accessed 2026-12-23. repository file
20. Research notes, `research_notes/Employer cards Onebrief to vCluster/socure.md` and `socure-followup.md`, 2026-12-23. repository file
21. Site data, `site/data/subjects.js` and a search of `site/data/` for fraud and model terms, 2026-12-23. repository file
22. Story bank, [story-bank.md](story-bank.md), accessed 2026-12-23. repository file

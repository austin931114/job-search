# Interview Intel: Socure, Data Scientist II, Client Analysis

**URL:** https://jobs.ashbyhq.com/socure/095be3e2-8fbc-49c6-84cb-1d765d0a8576
**Legitimacy:** High Confidence
**Report:** [077](../reports/077-socure-2026-12-22.md)
**Tracker:** #77, score 3.6/5, status Applied (as of 2026-12-23); applied 2026-12-22 ([19])
**Researched:** 2026-12-23
**Sources:** 10 to 14 Glassdoor reviews (all search summaries, 2026-12-23; some may repeat one review), 0 Blind posts (searched: 16 posts, none about interviews; [9]), 0 Reddit threads (searched; not reachable), 0 LeetCode Discuss posts (searched: one unanswered question), 0 1point3acres or other Mandarin posts (searched "Socure 面经"), 1 other candidate report (a PracHub summary, October 2026), 6 employer pages, 8 news and other (11 to 15 candidate reports in all, 4 to 5 of them from 2025 or 2026; none names Client Analysis); plus 5 repository files. Indeed showed no results.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Medium: search summaries of Socure data scientist loops from 2024 to 2026 agree on one pattern, but none names Client Analysis.
**Process in one line:** recruiter call, a live SQL and Python screen with a medium Python problem (PySpark in two 2025 reports), hiring manager, a take-home that compares classification models (length not reported for data scientists), a panel where you present it, then a VP; about 4 to 6 rounds over 2 to 5 weeks.
**Study first:** [SQL](../../site/subject.html?id=sql), [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle), [Machine learning basics: trees, metrics and an ML system](../../site/subject.html?id=ml-basics), [Fraud score evaluation and retro studies](../../site/subject.html?id=fraud-score)
**Biggest risk:** the live screen had an easy-to-medium or medium Python problem in 3 reports from 2024 to 2025, and once tested PySpark without warning (January 2025), which makes it a timed algorithm test in practice.

## The 15-minute version (More important)

- Evidence is medium for Socure data scientist loops and none for Client Analysis. The pattern: recruiter call, a live SQL and Python screen, hiring manager, take-home, a panel where you present it, then a VP; about 4 to 6 rounds over 2 to 5 weeks; several candidates were ghosted (as of 2026-12-23; [7] [11]) [candidate reports only].
- Timed algorithm risk: in 3 reports from 2024 to 2025 the live screen paired SQL with an easy-to-medium or medium Python problem; in February 2025 it was one LeetCode-medium problem plus PySpark plus SQL, and in January 2025 a Senior Data Scientist was tested on PySpark without notice in a round billed as Python and SQL (search summaries, as of 2026-12-23; [7]) [candidate reports only]. Ask the recruiter what the screen covers, on which platform, whether PySpark is in scope, and the take-home's time limit (no data scientist report gives one); then practice window-function SQL and one medium Python problem a day.
- What decides it: explaining how Socure's fraud and identity models perform on a client's own data, to bank risk teams and to Socure's sales staff. The team sits in the Commercial department, works with Sales, Solution Consultants, Account Managers and Technical Account Managers before and after a sale, and pays a $75,000 commission on top of base (as of 2026-12-23; [1] [2] [17]).
- The one exercise: a client readout. Score a client's past applications; table the fraud caught and good customers flagged at review rates of 1, 3 and 5 percent; pick a threshold and say what it trades; explain AUC and what it hides; end on one slide [inferred from JD]. Socure's marketing states results this way, for example 98 percent of fraud in the riskiest 5 percent with a false reject rate under 1 percent for DocV Omega, its document check (as of 2026-12-23; [14]).
- Biggest gap: fraud and identity experience is strongly preferred, and backtesting, threshold tuning, SHAP, Databricks and Snowflake are not on your CV (as of 2026-12-22; [18]). Say so, then bridge with measured classifiers (62 to 71 percent), the CrowdStrike threat classifier, and Spark ETL on Azure, and show you can read a score band table.
- For "why us": ARR was $364 million at Q2 2026, up 63 percent, with net dollar retention of 133 percent; an August 2026 round valued Socure at $5.2 billion; it bought Fravity (now RiskOS_Agents) and Qlarifi, and customers doubled to more than 6,000 by Q3 2026 (as of 2026-10-15; [4] [5] [13]). Compete to win is a value, and this team supplies the numbers for head-to-head deals ([3]).
- Logistics: hybrid on Tuesday and Wednesday at a hub (the Washington, DC hub is in Tysons, Virginia), travel up to about 30 percent, $130,000 to $155,000 base outside New York and San Francisco (as of 2026-12-22; [1] [18]); ask for the range at the recruiter screen and keep your number the same as on the form (check the tracker note; [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay)).

## Interview steps, in order (More important)

Typical: a February 2025 referral called it a standard four-round process, starting with an HR call and a technical round and ending with the hiring manager; summaries put it at 2 to 4 weeks; a Senior Data Scientist was promised a reply within 72 hours and got none (January 2025); an Associate Machine Learning Engineer's process took 4 days (August 2025); a guide lists six unconfirmed stages (search summaries, as of 2026-12-23; [7] [8] [11]) [candidate reports only]. Socure's application form asks for consent to identity verification and to keeping contact data for 5 years, so expect an identity check during hiring (as of 2026-12-22; [18]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter call | About 30 minutes (a guide's estimate) | A recruiter | Projects you owned, impact, ambiguity, AI use; hub and travel | [7] [11] [candidate reports only]; length [12] |
| 2 | Technical screen | Live, about 60 minutes (a guide's estimate); platform not named | A data scientist | Two window-function SQL questions, one medium Python problem, PySpark at times | [7] [candidate reports only]; length [12] |
| 3 | Hiring manager | Length not reported | The hiring manager | Fit, ML basics, past work | [7] [candidate reports only] |
| 4 | Take-home | Length not reported for data scientists; a guide budgets 3 to 6 hours (its own estimate) | Done alone | Compare classification models; prepare data; business case; slides | [7] [11] [candidate reports only] |
| 5 | Panel presentation | A panel of four (May 2024) | Team members, or the hiring manager, a VP and a senior data lead; sales staff possible [inferred] | Defend your approach | [7] [candidate reports only] |
| 6 | VP or leader | Length not reported | A VP | Plain explanations; ML cases in a "behavioral" final (November 2025 in a summary, not re-read) | [7] [candidate reports only] |

## What each round tests, and how to prepare (More important)

### Recruiter call (Less important)
- Reported: end-to-end projects you owned, quantified impact, ambiguous problems, trade-offs, and how you use AI in daily work (PracHub, October 2026; [11]) [candidate reports only].
- Likely [inferred from JD]: you must live near a hub; 30 percent travel; the commission; why client-facing data science ([1]).

### Technical screen: SQL, Python and maybe PySpark (More important)
- Reported (4 reports, 2024 to 2025): two PARTITION BY SQL questions and one medium Python problem with a data scientist (May 2024); two SQL ranking questions and LeetCode easy-to-medium Python (July 2024); PySpark without notice in a round billed as Python and SQL, and the candidate did not pass (Senior Data Scientist, January 2025); one LeetCode-medium problem, PySpark and SQL (February 2025) (search summaries, as of 2026-12-23; [7]) [candidate reports only]. The PracHub guide suggests pandas-style practice (duplicates, running totals); that is its advice, not a report ([11]).
- Follow-up depth: not recorded for the live rounds.
- Prepare: ROW_NUMBER, RANK, LAG and running sums over PARTITION BY; one medium Python problem in 25 minutes, talking as you go; PySpark DataFrame basics (select, filter, groupBy, join, a window).

### Statistics and ML questions (More important)
- Reported: define AUC for a person without a technical background (October 2024); questions drawn from your CV and projects; a p-value, and linear against logistic regression (February 2022, older) (search summaries, as of 2026-12-23; [7]) [candidate reports only].
- Likely [inferred from JD]: precision and recall at a cutoff; train, holdout and out-of-time tests; threshold tuning; SHAP output explained to a fraud manager ([1]).
- A chain to practice [inferred from JD]: "AUC is 0.85 on the client's file. Is that good?", then "What does the client see at their review rate?", then "Why might it drop next quarter?", then "Show it on one slide."

### Hiring manager (Less important)
- Reported: the hiring manager after the technical round, on background and fit (February 2025); a behavioral round with a lead on the best and worst jobs you have had (May 2024) (search summaries, as of 2026-12-23; [7]) [candidate reports only].
- Likely [inferred from JD]: a data story you presented to executives; a client whose fraud labels are weak; working with Sales on a deadline ([1]).

### Take-home (More important)
- Reported: evaluate classification models, with code, data preparation, a business case and a presentation; no data scientist report gives its length (search summaries, as of 2026-12-23; [7]) [candidate reports only]. Other roles: Python, R and shell questions (Senior Data Scientist, undated); a coding project billed at 2 hours, which the candidate thought would take most people about 3, with no feedback (Senior Data Engineer, 2021, older).
- Prepare: ask for the time limit and whether AI tools are allowed; the PracHub guide budgets 3 to 6 hours, its own estimate ([11]); check every number twice (Details matter is a value; [3]); end with the business case in the client's terms.

### Panel presentation (More important)
- Reported: a panel of four asked about approach and thought process (May 2024), the only recorded follow-up depth; another panel had the hiring manager, a VP and a senior data lead (undated) (search summaries, as of 2026-12-23; [7]) [candidate reports only].
- The team is in Commercial, so sales staff may join [inferred]; ask who sits on it ([2]).

### VP or leader (Less important)
- Reported: a VP final (May 2024); a final billed as behavioral became ML case studies, then no reply after four weeks (November 2025 in a search summary; not re-read) (as of 2026-12-23; [7]) [candidate reports only]. Keep ML case answers ready even for a "behavioral" final.

## Values and the behavioral round (Less important)

Socure's eight values (careers page updated 2026-12-12, read 2026-12-23; [3]):
- Impact more than effort: count fraud stopped and customers won, not hours.
- Never stop learning: learn faster than fraudsters do.
- Act like the owner: own your outcomes and the company's.
- Compete to win: expect to win every head-to-head.
- Customer obsessed: make the customer's fraud team the hero.
- Collaborate selflessly: help each other a lot.
- Be candid: debate openly and early.
- Details matter: in regulated industries a fraction of a point is worth millions.

The posting warns that people who want predictability or a narrow scope will not fit (as of 2026-12-22; [1]). No report says which values are scored.

Stories from your story bank ([22]):
- Impact more than effort, Compete to win: [Fine-Tuning] Patent classification, 62 to 71 percent against a baseline.
- Customer obsessed: [Efficiency] Volvo Cars support classifier (cut 90 percent).
- Details matter, Be candid: [Data Accuracy] Lost rows in the Proptimal pipeline.
- Never stop learning: [Standards] CrowdStrike threat data, your bridge to fraud.
- Act like the owner: [Automation] Validation automation (cut 50 percent).

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells: identity verification and fraud scores, document verification (DocV Omega), and the RiskOS decision platform (the former Effectiv), plus RiskOS_Agents from Fravity (as of 2026-10-15; [4] [13]). New customers in 2026 included Binance.US, SoFi, Circle and Stellar; 180 public sector organizations use it (as of 2026-10-15; [13]).
- (More important) The team: Data Science, Client Analysis, listed under the Commercial department while Socure's other data scientist jobs sit under AI and Data (as of 2026-12-23; [2]). It analyzes client data sets, helps clients build risk policies, automates analysis and sometimes builds models. Named tools include PySpark, pandas, H2O, SHAP, Snowflake, Databricks, Airflow, SFTP files and Tableau, plus backtesting, out-of-time analysis and threshold tuning (as of 2026-12-22; [1]). The team posted roles at least three times: a senior one (removed 2025-11-24), a DS II (removed 2026-06-17) and this one (as of 2026-12-23; [17]).
- (More important) Growth: the August 2026 investment at a $5.2 billion valuation was led by Summit Partners with Goldman Sachs Alternatives, Wells Fargo, Docusign and others, mixing new capital with an employee share tender; Socure gave no size, and two outlets report $156 million (as of 2026-08-27; [4] [15]). Q3 2026: $42.7 million new bookings, $34.2 million renewed across 75 customers, logo churn 0.4 percent, tracking toward about $450 million ARR at year end (as of 2026-10-15; [13]).
- Deals: Qlarifi, buy now, pay later credit data used to spot loan stacking and first-party fraud (2025-12-05; [5]); Effectiv for $136 million (agreed 2024-10-24; older source; [6]).
- Layoffs: about 13 percent in mid-2022 and another cut in January 2023 (older sources; [16]); none found for 2025 or 2026 (as of 2026-12-23; [20]).
- How results are sold: a card issuer re-ran a year of data against its legacy vendor (search summary; as of 2026-12-23; [14]); SentiLink's retrostudy guide shows the same method ([10]).
- Leader: Johnny Ayers, founder and CEO; Socure was founded in 2012 (as of 2026-12-23; [3]).

## Five questions to ask (More important)

1. Walk me through a typical prospect analysis: what the client sends, how long from file to readout, and who presents it? [[1]]
2. Which result moves a deal most: fraud caught at the same approval rate, fewer manual reviews, or dollars saved? How do you handle a client whose fraud labels are weak? [[1]]
3. How is the $75,000 commission earned: new deals supported, renewals or upsell? [[1]]
4. With RiskOS_Agents and Qlarifi's data in the platform, what new client analyses will the team run in 2027? [[4] [5]]
5. This team posted roles in 2025, mid-2026 and now. Is this seat new or a backfill, and what would a strong first six months look like? [[17]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Data scientist](../../site/prepare.html?job=data-sci)

- More important: [SQL](../../site/subject.html?id=sql) `sql` and [SQL follow-ups: broken queries, speed and self joins](../../site/subject.html?id=sql-more) `sql-more`: window-function questions in two 2024 screens ([7]).
- More important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: a LeetCode-medium problem in February 2025 and medium Python in 2024 ([7]); your weak spot.
- More important: [Spark and Kafka](../../site/subject.html?id=stream) `stream`: PySpark in January and February 2025 ([7]); Spark and Databricks in the posting ([1]).
- More important: [Practical code on messy data](../../site/subject.html?id=code-data) `code-data`: pandas-style tasks the PracHub guide suggests ([11]).
- More important: [Machine learning basics: trees, metrics and an ML system](../../site/subject.html?id=ml-basics) `ml-basics`: AUC and regression questions, precision, recall and splits, and reading SHAP output, which the posting names, to explain one applicant's score.
- More important: [Credit and fraud risk](../../site/subject.html?id=credit) `credit`: cutoffs and review bands, the posting's threshold tuning.
- More important: [Statistics questions: p-values, spread, regression and time to event](../../site/subject.html?id=stats-basics) `stats-basics`: p-value questions.
- More important: [Take-home work and trial days](../../site/subject.html?id=takehome) `takehome`, [A data take-home: layout, loading and the review call](../../site/subject.html?id=takehome-data) `takehome-data` and [Explain it in plain words, and train a customer](../../site/subject.html?id=explain) `explain`: the take-home and panel; "explain AUC to a non-technical person" was asked ([7]).
- More important: [Fintech: payments, lending, identity and insurance](../../site/subject.html?id=ind-fin) `ind-fin`: "What do you know about our industry?", KYC and CIP, synthetic identity fraud, and fraud capture at a review rate (added 2026-12-23).
- More important: [Identity fraud and verification checks](../../site/subject.html?id=id-fraud) `id-fraud`: identity verification and fraud prevention, strongly preferred in the posting: how document checks work, and first-party fraud.
- More important: [Fraud score evaluation and retro studies](../../site/subject.html?id=fraud-score) `fraud-score`: score band tables, KS and Gini, and retro study design, the client work behind the posting's backtesting.
- More important: [Warehouses and Snowflake: speed, cost and sharing](../../site/subject.html?id=warehouse) `warehouse`, [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes) `pipes`, [Improve a dashboard](../../site/subject.html?id=dash) `dash` and [Agents that act, and their limits](../../site/subject.html?id=agents) `agents`: Snowflake and Redshift, Airflow and SFTP files, dashboards, and LLM and agent workflows are all named in the posting.
- More important: [Tableau, Looker and other BI tools](../../site/subject.html?id=looker) `looker`: Tableau and Looker are named for visualization.
- Less important: [Proof of concept, business case and questionnaires](../../site/subject.html?id=pilot) `pilot`, [Business cases](../../site/subject.html?id=bizcase) `bizcase`, [Data quality and event tracking](../../site/subject.html?id=quality) `quality`, [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools` (asked by the recruiter, [11]), [The interviewer plays the customer](../../site/subject.html?id=roleplay) `roleplay` (no reports either way of a mock client), [The talk with a founder or a senior leader](../../site/subject.html?id=leader) `leader` (the VP final), [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay` (the range differs by hub, [1]), [From the offer to your first day](../../site/subject.html?id=hire-checks) `hire-checks` (the form asks consent to an identity check, [18]), [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`.
- Less important: [Moving data off a legacy system](../../site/subject.html?id=legacy-move) `legacy-move`: only its patient matching part: matching rules and scores, blocking and the two errors, the method behind entity resolution.
- Can skip: none. No source shows a round that leaves a topic out.

Missing from the site:
- Graph analytics, named in the posting ([1]). The site covers only link analysis: grouping applications that share a phone, email, address, device or SSN.

## Gaps and how to answer them (Less important)

- Identity verification and fraud prevention (strongly preferred; missing; [18]): "This is new to me. The closest work is a Llama threat classifier and a CVE database at CrowdStrike."
- Unsupervised learning (required; partial, no clustering on the CV; [18]): say what you shipped (supervised classifiers), then how you would cluster a client file.
- Databricks and Snowflake (missing), backtesting, threshold tuning and SHAP (partial; [18]): Spark ETL on Azure is the nearest; learn the out-of-time split and a score band table first.

## Sources (Can skip)

1. Socure on Ashby, "Data Scientist II, Client Analysis", https://jobs.ashbyhq.com/socure/095be3e2-8fbc-49c6-84cb-1d765d0a8576, published 2026-12-22 per the Ashby API (the saved copy says 2026-12-21), read 2026-12-23 ([saved copy](../jds/077-2026-12-22_socure_data-scientist-ii-client-analysis.md)). employer page
2. Socure job board API, https://api.ashbyhq.com/posting-api/job-board/socure?includeCompensation=true, accessed 2026-12-23 (departments, pay). employer page
3. Socure, Careers, https://www.socure.com/careers, updated 2026-12-12, accessed 2026-12-23. employer page
4. Socure, growth investment and Fravity acquisition, https://www.socure.com/resources/news-and-press/strategic-growth-investment-fravity-acquisition, 2026-08-27. employer page
5. Socure, "Socure acquires Qlarifi", https://www.socure.com/news-and-press/socure-acquires-qlarifi, 2025-12-05. employer page
6. Socure, Effectiv acquisition, https://www.socure.com/news-and-press/socure-to-acquire-effectiv-for-136m, 2024-10-24 (older). employer page
7. Glassdoor, Socure interviews, data scientist and other reports read as search summaries, https://www.glassdoor.com/Interview/Socure-Interview-Questions-E1627708.htm, accessed 2026-12-23; result pages included https://www.glassdoor.com/Interview/Socure-Interview-E1627708-RVW42595760.htm, https://www.glassdoor.com.au/Interview/Socure-Interview-E1627708-RVW92174355.htm, https://www.glassdoor.ca/Interview/Socure-Interview-E1627708-RVW104045412.htm and https://www.glassdoor.com/Interview/Socure-Interview-E1627708-RVW92433930.htm; on review (search summaries, 2026-12-23) the four-round report is a February 2025 referral (RVW95445992) and the 2-hour take-home a 2021 Senior Data Engineer review (RVW46636777); page mapping otherwise not confirmed. candidate reports
8. Glassdoor, Socure Associate Machine Learning Engineer (August 2025), https://www.glassdoor.ca/Interview/Socure-Associate-Machine-Learning-Engineer-Interview-Questions-EI_IE1627708.0,6_KO7,42.htm, search summary. candidate report
9. Blind, Socure interview page, https://www.teamblind.com/company/Socure/posts/socure-interview, accessed 2026-12-23. other
10. SentiLink, "What goes into a SentiLink retrostudy", https://www.sentilink.com/resources/blog/what-goes-into-a-sentilink-retrostudy, 2026-05-05 (a competitor's method guide). other
11. PracHub, Socure data scientist guide, https://prachub.com/interview-guide/socure-data-scientist-interview-questions-guide-2026, updated 2026-09-24 (stages unconfirmed; one October 2026 candidate summary counted). candidate report
12. Nora, Socure data scientist guide (Big Data R&D team; cites no reports), https://interview.norahq.com/interview-guides/socure-data-scientist-interview-guide-2026, 2026-07-25. other
13. ID Tech, Socure Q3 2026 bookings, https://idtechwire.com/socure-reports-42-7-million-in-q3-bookings-as-customer-count-doubles/, 2026-10-15. news
14. ID Tech on DocV Omega results, https://idtechwire.com/socure-reports-docv-omega-fraud-detection-results/ (read 2026-12-23), and Socure's blog on beating a legacy vendor, https://www.socure.com/blog/outperform-fraud-detection-improvements (search summary, 2026-12-23). news
15. Crunchbase News, https://news.crunchbase.com/venture/socure-raises-acquires-agentic-ai-startup-fravity/, and FinSMEs, https://www.finsmes.com/2026/08/socure-raises-156m-acquires-fravity.html, August 2026, search summaries. news
16. Biometric Update, 2022 and 2023 layoffs (older), https://www.biometricupdate.com/202206/staffing-investments-continue-apace-at-digital-id-firms-but-cuts-also-announced and https://www.biometricupdate.com/202301/socure-slashes-workforce. news
17. Built In copies of earlier Client Analysis postings, https://builtin.com/job/data-scientist-ii-client-analysis/9186299 (removed 2026-06-17) and https://builtin.com/job/senior-data-scientist-client-analysis/7188612 (removed 2025-11-24; remote US, $160K to $180K). other
18. Evaluation report 077, [../reports/077-socure-2026-12-22.md](../reports/077-socure-2026-12-22.md), 2026-12-22. repository file
19. Tracker row #77, [../data/applications.md](../data/applications.md), accessed 2026-12-23. repository file
20. Research notes, [`research_notes/Employer cards Onebrief to vCluster/socure.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20cards%20Onebrief%20to%20vCluster/socure.md) and `socure-followup.md`, 2026-12-23. repository file
21. Site data, `site/data/subjects.js` and a search of `site/data/` for fraud and model terms, 2026-12-23. repository file
22. Story bank, [story-bank.md](story-bank.md), accessed 2026-12-23. repository file

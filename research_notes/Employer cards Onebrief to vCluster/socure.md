# Socure: Data Scientist II, Client Analysis (tracker #77)

Researched 2026-12-23 for the card `career-data/interview-prep/socure-data-scientist-ii-client-analysis.md`. Inputs read: evaluation report `career-data/reports/077-socure-2026-12-22.md` (score 3.6, Apply, legitimacy High Confidence, status Applied 2026-12-22), job description `career-data/jds/077-2026-12-22_socure_data-scientist-ii-client-analysis.md`. The study site (`site/data/`) says nothing about Socure (grep, 2026-12-23).

Research limits: Glassdoor's Socure pages sit behind a sign-in wall (I did not sign in), so every Glassdoor detail below comes from search-engine snippets and is marked `[candidate reports only]`. No report found is for the Client Analysis team itself; all are for Socure data scientist roles in general. The shared web search budget ran out partway through, so 1point3acres (Mandarin) was not searched.

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
Reports from 2024 to 2026 describe 4 to 6 rounds over about 2 to 5 weeks: recruiter call, a live SQL and Python screen, a hiring manager talk, a take-home analysis, a panel where you present the take-home, and a final talk with a VP or leader. Several candidates were ghosted.

### Cited Findings
- The posting is live on Socure's Ashby board, published 2026-12-22 per the Ashby API (the evaluation report read 2026-12-21), department "Commercial", primary location "Hub - New York", hybrid two days a week (Tuesday and Wednesday) at a hub (as of 2026-12-23; [Ashby API](https://api.ashbyhq.com/posting-api/job-board/socure), [posting](https://jobs.ashbyhq.com/socure/095be3e2-8fbc-49c6-84cb-1d765d0a8576)).
- A Glassdoor reviewer says Socure follows "a standard four-round interview process" starting with an HR call `[candidate reports only]`; review dated 2025-02-28, a referral (dated on review, 2026-12-23; search run 2026-12-23; [Glassdoor](https://www.glassdoor.com/Interview/Socure-Interview-Questions-E1627708.htm)).
- May 2024 report: technical interview with a data scientist, behavioral with a lead, a panel of four where the candidate presented a take-home, then a final interview with a VP `[candidate reports only]` (older source; search snippet from a result set of Socure review pages such as [RVW42595760](https://www.glassdoor.com/Interview/Socure-Interview-E1627708-RVW42595760.htm) and [RVW92174355](https://www.glassdoor.com.au/Interview/Socure-Interview-E1627708-RVW92174355.htm); which page holds this review is not confirmed).
- June 2025 report (review dated 2025-06-13; corrected from November 2025 on review, 2026-12-23): the last round was billed as behavioral but became ML case studies; no feedback after four weeks `[candidate reports only]` ([Glassdoor](https://www.glassdoor.com/Interview/Socure-Interview-Questions-E1627708.htm), snippet).
- Glassdoor snippets put the data scientist process at about 2 to 4 weeks; several candidates said they were ghosted after strong interviews, others praised the interviewers `[candidate reports only]` (reports dated 2022 to 2025 per the search summary; [Glassdoor](https://www.glassdoor.com/Interview/Socure-Interview-Questions-E1627708.htm)).
- PracHub's guide lists six stages (HR screen, technical screen, hiring manager, take-home, panel presentation, leadership call), all marked unconfirmed, built from 5 candidate summaries dated 2024-07, 2024-10, 2025-01, 2025-02 and 2026-10 (updated 2026-09-24; [PracHub](https://prachub.com/interview-guide/socure-data-scientist-interview-questions-guide-2026)).
- Nora's guide, written for the Big Data R&D team (not Client Analysis), gives recruiter screen about 30 minutes, SQL and Python screen about 60 minutes, ML and graph deep dive about 60 minutes, behavioral about 45 minutes, "4 to 5 rounds over roughly 3 to 5 weeks"; it cites no candidate reports (2026-07-25; [Nora](https://interview.norahq.com/interview-guides/socure-data-scientist-interview-guide-2026)).

### Inferences
- Likely order for this job: recruiter call, then SQL and Python screen, then hiring manager, then take-home, then panel with a take-home presentation (possibly with Sales or Solution Consultant staff, since the team sits in the Commercial department), then a VP or leadership call. About 5 rounds, 3 to 5 weeks.
- Socure's application asked for identity-verification consent and a 5-year contact data consent (report status line, 2026-12-22). Expect Socure to verify the candidate's identity during hiring.

### Gaps
- No report names the Client Analysis team, its take-home, or whether a GTM leader joins the panel. Test platform for the SQL and Python screen: not named in any source.

## 2. What each round tests

### Takeaway
SQL with window functions, a medium Python problem (sometimes PySpark), ML and statistics basics (AUC, p-values, regression), a take-home that compares classification models and ends in a business case, and the ability to present and defend it.

### Cited Findings
- Technical screen: two SQL questions using window functions (PARTITION BY, ranking) and one medium Python programming problem `[candidate reports only]` ([Glassdoor](https://www.glassdoor.com/Interview/Socure-Interview-Questions-E1627708.htm), snippets).
- January 2025 report (Senior Data Scientist, review dated 2025-03-22): the first technical round was billed as Python and SQL, but PySpark was also tested without warning `[candidate reports only]` (read in full on review, 2026-12-23).
- ML and statistics: AUC, p-values, linear versus logistic regression `[candidate reports only]` (snippets).
- Take-home: compare classification models, preprocess the data, build a presentation, and write a short business case `[candidate reports only]` (snippet). A senior candidate's take-home had Python, R and shell scripting questions `[candidate reports only]` (snippet). PracHub cites a 3 to 6 hour window, marked unconfirmed ([PracHub](https://prachub.com/interview-guide/socure-data-scientist-interview-questions-guide-2026)).
- Panel: the candidate presented the take-home and "was asked variety of questions on my approach and thought process" `[candidate reports only]` (May 2024 snippet).
- The posting's own tools list: PySpark, Pandas, H2O, SHAP; SQL, Redshift, Snowflake, S3; Databricks, Spark, EMR; Airflow, SFTP/PGP files, webhooks, automated daily and weekly reports; backtesting, train, holdout and out-of-time analysis, performance monitoring, threshold tuning, model and rule QA; Tableau, Looker; clustering, graph analytics, explainability, LLM and agentic workflows (posted 2026-12-22; [posting](https://jobs.ashbyhq.com/socure/095be3e2-8fbc-49c6-84cb-1d765d0a8576)).
- Duties: analyze large customer data sets, "explain how our models perform", help customers "build optimal risk management policies", build data stories for pre and post sales, automate analysis, sometimes build ML models (same posting).

### Inferences
- For Client Analysis, the take-home and panel are likely to look like a customer readout: score a client's historical applications, show fraud caught at a given approve or review rate, and recommend thresholds. This is inferred from the posting, not reported.
- Socure's own marketing states results as fraud captured in the riskiest slice of applications, for example 85% of fraud in the riskiest 3% for one model (search snippet; [Socure](https://www.socure.com/onboard-more-good-customers-with-unmatched-fraud-detection)) and 98% of fraud in the riskiest 5% with a false reject rate under 1% for DocV Omega (search snippet; [ID Tech](https://idtechwire.com/socure-reports-docv-omega-fraud-detection-results/)). Learn to read and build that kind of table.

### Gaps
- No report shows whether the Client Analysis loop keeps the general data science technical screen. No reports either way; keep SQL and Python on the list.

## 3. Reported questions and follow-up depth

### Takeaway
The reported questions are standard (window-function SQL, a medium Python problem, AUC, p-values, regression), but rounds have drifted beyond what was announced: PySpark in a SQL and Python screen, ML cases in a "behavioral" final. Follow-up depth is reported only for the take-home panel, which probed approach and reasoning.

### Cited Findings
- SQL: window functions with PARTITION BY and ranking; multi-step joins `[candidate reports only]` (Glassdoor snippets).
- Python: a medium, LeetCode-style problem `[candidate reports only]`; PracHub suggests practicing pandas-style tasks (deduplication, running totals, period-over-period comparison, cohort retention), which is the guide's own advice, not a candidate report (corrected on review, 2026-12-23; [PracHub](https://prachub.com/interview-guide/socure-data-scientist-interview-questions-guide-2026)).
- ML and statistics: explain AUC to a person without a technical background; what a p-value means; linear versus logistic regression `[candidate reports only]` (Glassdoor snippets).
- Final round, June 2025: ML case studies instead of behavioral questions `[candidate reports only]`.
- Recruiter, October 2026 (PracHub summary): asked about end-to-end projects the candidate owned, quantified impact, ambiguous problems, trade-offs, and how the candidate uses AI in daily work `[candidate reports only]`.
- Follow-up depth: the take-home panel asked "a variety of questions" on approach and thought process (May 2024). No other source records follow-ups.

### Inferences
- Likely questions `[inferred from JD]`: Show a bank that your model catches more fraud at the same approve rate. Design a retro study for a prospect: which data, which labels, how to score as of the application date, how to keep an out-of-time test. Pick a threshold for a client and explain what it trades. Explain SHAP output to a fraud manager. Automate a weekly client report from SFTP files.
- Prepare each with two follow-ups: "how would you know your labels are wrong" and "what would you tell the client's risk team to change".

### Gaps
- 1point3acres ("Socure 面经", "Socure 面试") not searched: the shared search budget ran out. Blind: one 2021 to 2022 thread found, about outlook and pay, no interview content ([Blind](https://www.teamblind.com/post/hows-socures-outlook-hbsd5chu)); not counted.

## 4. Values and the behavioral round

### Takeaway
Eight values on Socure's careers page. Reports describe a behavioral round with a team lead and a final with a VP, and the October 2026 recruiter focused on ownership, impact and AI use.

### Cited Findings
- Socure's values, with its one-line meanings (page updated 2026-12-12, read 2026-12-23; [Socure careers](https://www.socure.com/careers)):
  - Impact more than effort: "We count the fraud stopped and customers won, not the hours logged."
  - Never stop learning: "Fraudsters learn every week. We learn faster."
  - Act like the owner: "Every Socurean owns their outcomes, and the company's."
  - Compete to win: "We go into every head-to-head expecting to win, because second place solves nothing."
  - Customer obsessed: "Our customers fight fraud for a living. We make them the heroes of their companies."
  - Collaborate selflessly: "We help each other, a lot. It's how great things get built, and why this is fun."
  - Be candid: "We debate openly and early, so the best idea wins."
  - Details matter: "In regulated industries, a fraction of a point is worth millions of dollars. We sweat it."
- The posting says: "If you want predictability or narrow scope, this won't be your place" and asks for people who "thrive in a remote startup work environment" and hold themselves accountable (posted 2026-12-22).

### Inferences
- "Compete to win" and "head-to-head" fit this team's work: retro studies against a client's current vendor. A story about beating a baseline with numbers fits.
- "Details matter" suggests checking every number in the take-home twice.

### Gaps
- No report says which values the behavioral round scores.

## 5. Company facts, news 2025 to 2026, and the team

### Takeaway
Socure sells identity verification and fraud scores plus the RiskOS decision platform. In 2025 and 2026 it bought Qlarifi (BNPL credit data) and Fravity (AI agents for fraud operations), raised money at a $5.2 billion valuation, and doubled its customer count. The Client Analysis team is a customer-facing data science group in the Commercial department, paid partly by incentive bonus.

### Cited Findings
- Founded in 2012 by Johnny Ayers, who is founder and CEO (as of 2026-12-23; [Socure careers](https://www.socure.com/careers); Q3 release 2026-10-15 via [ID Tech](https://idtechwire.com/socure-reports-42-7-million-in-q3-bookings-as-customer-count-doubles/)).
- 2026-08-27: growth investment at a $5.2 billion valuation led by Summit Partners with Goldman Sachs Alternatives, Wells Fargo, Docusign and others, mixing new capital with an employee share tender; Socure did not give the size; acquired Fravity, an agentic platform for fraud, risk and compliance operations, now sold as RiskOS_Agents; Q2 2026 ARR $364 million, up 63% a year, net dollar retention 133%; more than 3,000 customers in 190+ countries; Effectiv is now RiskOS ([Socure](https://www.socure.com/resources/news-and-press/strategic-growth-investment-fravity-acquisition)). Crunchbase News and FinSMEs report the round at $156 million (search snippets; [Crunchbase News](https://news.crunchbase.com/venture/socure-raises-acquires-agentic-ai-startup-fravity/), [FinSMEs](https://www.finsmes.com/2026/08/socure-raises-156m-acquires-fravity.html)).
- 2026-10-15, Q3 2026: $42.7 million new bookings; $34.2 million renewed across 75 customers; logo churn 0.4%; more than 6,000 customers (doubled, with 3,000+ added through channel partners); tracking toward about $450 million ARR by year end; DocV Omega and international phone and email risk scores launched; new customers include Binance.US, SoFi, Circle and Stellar; 180 public sector organizations ([ID Tech](https://idtechwire.com/socure-reports-42-7-million-in-q3-bookings-as-customer-count-doubles/)).
- 2025-12-05: acquired Qlarifi, a real-time BNPL consumer credit database founded by former Klarna and Zip leaders; terms not disclosed; combined with the Identity Graph and RiskOS to spot loan stacking and first-party fraud ([Socure](https://www.socure.com/news-and-press/socure-acquires-qlarifi)).
- Older, still true: agreed 2024-10-24 to buy Effectiv, a real-time risk decisioning company, for $136 million (search snippet; [Socure](https://www.socure.com/news-and-press/socure-to-acquire-effectiv-for-136m)).
- Layoffs: 69 people (about 13%) in mid-2022, a total of 104 reported by November 2022, and another cut in January 2023 (older sources; search snippets; [Biometric Update 2022](https://www.biometricupdate.com/202206/staffing-investments-continue-apace-at-digital-id-firms-but-cuts-also-announced), [Biometric Update 2023](https://www.biometricupdate.com/202301/socure-slashes-workforce)). No 2025 or 2026 layoff report was found.
- The team: "Data Science, Client Analysis"; works with Sales, Solution Consultants, Account Managers and Technical Account Managers before and after a sale; pays a base of $130,000 to $155,000 outside New York and San Francisco plus equity and a $75,000 incentive bonus; travel up to about 30%; hubs in New York City, San Francisco, Seattle, Miami and Washington, DC, with the DC hub address in Tysons, Virginia (posted 2026-12-22; [posting](https://jobs.ashbyhq.com/socure/095be3e2-8fbc-49c6-84cb-1d765d0a8576); `career-data/jds/077-...md`).
- Ashby lists this job under the "Commercial" department, while Socure's other data scientist jobs sit under "AI and Data" (as of 2026-12-23; [Ashby API](https://api.ashbyhq.com/posting-api/job-board/socure)).
- Positioning in the posting: "building the trust infrastructure for the agentic economy" (posted 2026-12-22).

### Inferences
- The team's core product for clients is likely the retro study: score a prospect's past applications and show lift over its current vendor. Socure's case studies describe this kind of comparison (a card issuer re-ran the previous year's data against its legacy vendor; an 8.5-million-record study) (search snippets; [Socure blog](https://www.socure.com/blog/outperform-fraud-detection-improvements)). SentiLink's public retrostudy guide is a good method reference (2026-05-05; [SentiLink](https://www.sentilink.com/resources/blog/what-goes-into-a-sentilink-retrostudy)).

### Gaps
- Team size, manager's background and how the incentive bonus is earned: not public.

## 6. Five questions to ask

### Takeaway
Ask how retro studies run, which metric wins deals, how the bonus works, and what RiskOS_Agents and Qlarifi change for client analysis.

### Cited Findings
- Grounding: the posting's model evaluation list and incentive bonus, the Fravity and Qlarifi deals, and the channel-partner growth (cited above).

### Inferences
1. Walk me through a typical prospect analysis: what data the client sends, how long from file to readout, and who presents it.
2. Which result moves a deal most: fraud caught at the same approve rate, fewer manual reviews, or dollars saved? How do you handle a client whose fraud labels are weak?
3. How is the $75,000 incentive earned: new deals supported, renewals, upsell?
4. With RiskOS_Agents (Fravity) and Qlarifi's BNPL data now in the platform, what new analyses will the team run for clients in 2027?
5. What does the stack look like day to day (Databricks, Snowflake, Redshift), and which recurring reports would I automate first?

### Gaps
- None.

## 7. Site topics to study, in order, and topics the site lacks

### Takeaway
Machine learning basics, Credit and fraud risk, SQL and practical Python first. The site lacks fraud score evaluation, retro study design, KYC basics and SHAP.

### Cited Findings
- The site's Credit and fraud risk section covers score cutoffs, review bands, precision and recall, and vintages, tagged "More important if the job is on a fraud or lending risk team" (read 2026-12-23; `site/data/guide/analyst.js`, `ana-credit`).
- Grep of `site/data/` (2026-12-23): "AUC" appears 7 times and "out of time" 9 times, but there is no text on SHAP, backtesting, KYC, synthetic identity or first-party fraud.

### Inferences
- More important: `ml` (precision, recall, overfitting, splits; AUC reported); `credit` (threshold and cutoff trade-offs; the posting's "threshold tuning"); `sql` (window functions reported); `code-data` (pandas-style tasks suggested by the PracHub guide); `takehome` (take-home reported); `stats` (p-values and regression reported); `explain` (explain AUC to a non-technical person reported); `code-puzzle` (a medium LeetCode-style Python problem was reported, and algorithms are the candidate's weak spot); `stream` (PySpark tested in a 2025 report; Databricks and Spark in the posting).
- Less important: `pilot` (proof of concept and business case, close to a retro study), `bizcase`, `leader` (VP final), `project`, `stories`, `why`, `questions`, `dash` and `looker` (Tableau and Looker in the posting), `quality` (automated data quality tests in the posting), `pipes` (Airflow, SFTP files), `api` (webhook data), `aidata` and `agents` (LLM and agentic workflows in the posting).
- Not on the list: networking, cloud operations and system design subjects. The posting does not ask for them; no reports either way.
- Not on the site yet: identity verification, KYC and CIP basics; fraud types (synthetic identity, identity theft, first-party fraud); fraud score evaluation (fraud captured in the riskiest X%, false positive rate at a fixed approve rate, KS, AUC and Gini, score band tables, out-of-time backtests); retro study design (as-of scoring, labels and seasoning, rejected applications); SHAP explanations; graph analytics and entity resolution basics.

### Gaps
- None.

## 8. Risks for this candidate

### Takeaway
The posting has no citizenship or clearance requirement. The risks are a live SQL and Python screen that can widen to PySpark, a take-home plus panel presentation, hybrid office days and travel, and ghosting.

### Cited Findings
- No clearance or citizenship line (report, 2026-12-22).
- Hybrid: Tuesday and Wednesday at a hub; the nearest is Tysons, Virginia; travel up to about 30% (report and posting, 2026-12-22).
- A medium Python problem and a PySpark surprise in the technical screen; a final that turned into ML case studies; ghosting `[candidate reports only]` (section 1 and 2 sources).
- Fraud and identity experience is "strongly preferred" (posting, 2026-12-22).

### Inferences
- The candidate's weak spot (algorithm puzzles) shows up as the medium Python problem; ask the recruiter what the screen covers and whether PySpark is in scope.
- "Data Scientist II" is mid level; no senior bar.

### Gaps
- Whether the Client Analysis loop includes a role-play with a mock client: no reports either way.

## Coverage

### Takeaway
9 candidate reports used, 3 of them from 2025 or 2026, none for the Client Analysis team. Process facts rest on general data scientist reports and two third-party guides.

### Cited Findings
- Glassdoor (search snippets only): 8 reports. 2025: 2 (final round, dated November 2025 here but June 2025 on review; 2025 PySpark screen). 2024: 1 (May 2024 panel and VP). Undated (2022 to 2025): 5 (four-round HR-first, two SQL plus Python, AUC and p-value, senior take-home, take-home comparing classification models).
- Review, 2026-12-23: the reviews were then read in full. Dates now known: the ML-case final is June 2025; the four-round report is February 2025; the PySpark screen is January 2025 (Senior Data Scientist); AUC is October 2024; p-value and regression is February 2022; the senior take-home with Python, R and shell questions is 2020. A newer data scientist review (September 2026) has recruiter, hiring manager, then a take-home promised to those who pass. See the review file in `research_notes/Employer cards Onebrief to vCluster review/`.
- PracHub: 1 report with content from 2026-10; 4 more outcome-only summaries (2024-07, 2024-10, 2025-01, 2025-02) not counted separately because they may repeat Glassdoor reports.
- Third-party guides, not counted as reports: PracHub (2026-09-24), Nora (2026-07-25, Big Data R&D team).
- Blind: 1 thread (2021 to 2022), no interview content, not counted. Reddit, LeetCode Discuss, Indeed: none found. 1point3acres: not searched (search budget exhausted).
- Employer pages: 3 (careers page, the posting, the Ashby board API). News and press: 8 (Socure's Fravity release, Qlarifi release and Effectiv release; ID Tech on Q3 2026; Crunchbase News; FinSMEs; Biometric Update 2022 and 2023).

### Inferences
- Intel is sparse for this exact team. The evaluation report's plan (precision, recall, ROC, thresholds; a SQL and a Python exercise) agrees with the candidate reports. The site has nothing on Socure, so no conflict.
- Missing site topics: listed in section 7.

### Gaps
- Needed next: 1point3acres search; any report naming "Client Analysis".

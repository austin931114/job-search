# The second research run, 2026-12-22

The output of the run behind [note 32](../../research/32-bi-analytics-engineer-interviews-2026-12-22.md), step 2. 109 agents searched from five directions, opened 27 sources and took 115 statements from them. The 25 most important ones went to three checkers each, who tried to prove them wrong. 24 held, none fell, and one could not be checked. The 24 are merged into 12 findings here.

**The question, in short:** what do candidates, hiring managers and employers report about interviews for analytics engineers, BI engineers, BI developers, BI analysts and data analysts? Which rounds are there, what is each one judged on, and what is missing from a study list made of tools?

**Read this first.** None of the 24 confirmed statements is a candidate's own report. They come from seven pages by five publishers: Monzo and Amazon (employer pages), MeetAssist (a vendor's own counts), KORE1 (a recruiting firm) and one newsletter with interviews of hiring managers. The links to those interviews go to the newsletter's archive, with the date of the interview after the #, because their own addresses name the guests.

## What held

### 1. Confidence: high

The largest gap in a SQL-and-tools study list is the talking rounds: behavioral questions, one or two of your own projects explained in depth, and a pretend meeting with a stakeholder. Monzo, Amazon and a former Vercel manager each give at least one of these its own round or a fixed place in every interview.

- **Evidence:** Basis: two employer pages and one former hiring manager (three independent sources). Monzo (UK bank, analytics engineer, May 25, 2026): a 45-minute call on one or two end-to-end projects covers the problem, impact, trade-offs, how the work was used and what you learned, with your own part kept apart from the team's. A later one-hour behavioral round is as long as the case study. Together they take 1 h 45 min of 3 h 15 min live (my arithmetic), though the page does not say projects are the only topic of the first call. Amazon (BI engineer, undated page live in December 2026, same wording since at least December 2023): each interviewer typically asks two or three behavioral questions on its Leadership Principles. Over five interviews that is about 10 to 15 (arithmetic, not Amazon's figure). Vercel (US, analytics engineer, article of April 8, 2026, years not stated): one of four stages was a stakeholder interview run by an analyst or business partner. It tested how you take a request, ask questions and explain trade-offs.
- **Vote:** 3-0 on each of the 4 merged claims
- https://monzo.com/blog/interviewing-for-analytics-engineering-at-monzo
- https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer
- https://getthedataoffer.substack.com/archive#interview-2026-04-08

### 2. Confidence: medium

Interviewers say people pass for how they reason through an unclear problem, not for a perfect answer. They look for the right questions first, assumptions said out loud, trade-offs compared, and a way forward even when things are uncertain.

- **Evidence:** Basis: one employer page and one former hiring manager (two independent sources). Monzo (UK, analytics engineer, May 25, 2026) calls its one-hour case study a collaborative discussion and says how you think matters more than a perfect answer. It wants you to clarify the problem, state assumptions, work in steps, discuss risks, link to customer or business impact, and be comfortable with uncertainty. It does not say what the case is about. Its behavioral round looks for outcomes, your own contribution and reflection, and it says examples that did not go perfectly are often the most insightful. A former senior analytics engineering manager at Vercel (US, April 8, 2026, paraphrased by the author) uses one deliberately vague problem, plays the stakeholder and adds 'what if' questions. People stand out by reasoning about trade-offs out loud, asking the right questions and sketching a way forward. The article lists no rejection reasons, but it hints at three weaknesses: freezing, hiding AI use, and accepting an AI answer without question. Limit: this is what interviewers say they value, not proof of how anyone was scored.
- **Vote:** 3-0 on each of the 4 merged claims
- https://monzo.com/blog/interviewing-for-analytics-engineering-at-monzo
- https://getthedataoffer.substack.com/archive#interview-2026-04-08

### 3. Confidence: high

There is no standard loop. The two analytics engineer loops confirmed here list no separate live SQL round, while Amazon's BI engineer loop starts with an online SQL assessment and ends with five interviews. No loop for a BI developer, BI analyst, data analyst or product analyst was confirmed.

- **Evidence:** Basis: two employer pages and one former manager. Monzo (UK, May 25, 2026): recruiter call 30 minutes, project call 45, take-home with one week, case study 1 hour, behavioral 1 hour. That is 3 h 15 min live plus the take-home, and a June 2026 advert matches. Lead and Staff adverts show three one-hour final sessions instead of two. Vercel (US, article of April 8, 2026): recruiter screen that checks basic SQL and Python, short VP talk, hiring manager, stakeholder interview. Amazon BI engineer (undated, live December 2026): online assessment in three parts (SQL Challenge, Working with SQL, Work Styles), one or two 60-minute technical phone screens, then five 55-minute interviews, or 4 h 35 min for that last step. Amazon sends some people straight from the assessment to the five interviews. The page allows seven days for the assessment but gives no time limit, question count or platform (read directly, not voted on). Limits: these are stated processes. Candidate posts and search summaries seen by the checkers put Amazon loops anywhere from 3 to 7 rounds, and one unconfirmed Glassdoor summary mentions live SQL debugging at Monzo.
- **Vote:** 3-0 on both merged claims; the Vercel stage list was read in the article, not voted on separately
- https://monzo.com/blog/interviewing-for-analytics-engineering-at-monzo
- https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer
- https://getthedataoffer.substack.com/archive#interview-2026-04-08

### 4. Confidence: medium

Spotting and explaining what is wrong is a test of its own, separate from writing data tests. It shows up as homework with planted errors, reports whose numbers are wrong or missing, code to correct, and printed measures whose result you must predict.

- **Evidence:** Basis: one hiring manager, one vendor count, one recruiter and one older employer video. They are independent of each other, but each is limited on its own. The director of data and analytics at Trust & Will (US, August 7, 2026) gives analysts and data scientists homework with planted faults, such as broken joins in generated data. The director does not mark the code, and watches whether people notice. MeetAssist (vendor count, 68 interviews that touched Power BI, February to November 2026): testing and troubleshooting is the largest of nine topic groups by number of different questions, 23 of 145. Of those, 14 describe a report with missing, wrong or differing numbers, and nearly all of these ask for the cause. That does not make it the most asked topic: none of the 23 is in the page's top 20, and 19 were last asked on just four dates. KORE1 (US recruiter, October 13, 2026) builds its Power BI hour on predicting a result, explaining the cause, then fixing it. Amazon's BI engineer video (uploaded June 2022, older) says scripting can mean reviewing code for errors.
- **Vote:** 3-0 on each of the 4 merged claims
- https://getthedataoffer.substack.com/archive#interview-2026-08-07
- https://meetassist.io/interview-questions/power-bi
- https://www.kore1.com/power-bi-developer-interview-questions/
- https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer
- https://www.youtube.com/watch?v=Jy_kUcZf0Mg

### 5. Confidence: medium

There is no shared rule on using AI in these interviews, so ask before each round. Where AI is allowed or assumed, the people quoted look for the same thing: whether you check and challenge its output.

- **Evidence:** Basis: two hiring managers in one newsletter and one recruiter, plus one employer policy and one survey that I read directly (not voted on). Not allowed live: Monzo's AI guide (UK, July 30, 2024, older, but linked from its June 2026 analytics engineer advert) says AI may refine but not replace your own work, and asks candidates not to use it live in the interview. Assumed: The Trust & Will director (US, August 7, 2026) expects most people to use AI on analyst homework, so faults are planted to see who checks. Tested: The former Vercel manager (US, April 8, 2026) looks for people who push back on an AI answer, notice when it does not fit, and reason from first principles. The article calls pretending not to use AI the wrong instinct. Split by task: KORE1 (US recruiter, October 13, 2026) tells employers to allow AI tools on a Power BI build task but not on code-reading questions. That is advice for one role, not a count of what employers do. Survey: of the recruiters and hiring leaders CoderPad asked for its 2026 report (tech hiring in general), 34% do not allow AI, 29% allow it with limits, 17% allow it broadly and 20% decide case by case.
- **Vote:** 3-0 on each of the 3 merged claims
- https://getthedataoffer.substack.com/archive#interview-2026-04-08
- https://getthedataoffer.substack.com/archive#interview-2026-08-07
- https://www.kore1.com/power-bi-developer-interview-questions/
- https://monzo.com/blog/the-ultimate-guide-on-using-ai-to-ace-an-interview-at-monzo
- https://coderpad.io/survey-reports/coderpad-state-of-tech-hiring-2026

### 6. Confidence: medium

Whether you get a take-home depends on the employer and the role, so ask instead of assuming. Monzo gives analytics engineers one, a Trust & Will director gives one to analysts and data scientists but not to most roles, and a former Vercel manager used none.

- **Evidence:** Basis: one employer page and two hiring managers. Monzo (UK, May 25, 2026) allows one week and does not say how many hours to spend. The Trust & Will director (US, August 7, 2026) sets homework for analysts and data scientists, while engineers talk through scenarios on a shared drawing board. The article does not mention analytics engineers or BI developers. The former Vercel manager (US, April 8, 2026) says they do not use take-homes, SQL puzzles or query-improvement tasks. That is their own practice: another Vercel hiring manager in the same newsletter mentions a technical take-home, 'if there is one'. Read directly, not voted on: The head of data and analytics at GLDN (US, August 10, 2026) plans an open-ended take-home for final-round analysts and wants to see how well they use AI.
- **Vote:** 3-0 on each of the 3 merged claims
- https://monzo.com/blog/interviewing-for-analytics-engineering-at-monzo
- https://getthedataoffer.substack.com/archive#interview-2026-08-07
- https://getthedataoffer.substack.com/archive#interview-2026-04-08
- https://getthedataoffer.substack.com/archive#interview-2026-08-10
- https://getthedataoffer.substack.com/archive#interview-2026-08-17

### 7. Confidence: medium

For Amazon BI engineer jobs, SQL preparation has to go past writing queries. Amazon tells candidates to know how filter conditions change joins, and to be ready to talk about tuning, composite keys, temp tables, ETL strategies, star and snowflake schemas, and modeling data for fast dashboards.

- **Evidence:** Basis: one employer page (undated, live December 22, 2026), partly echoed by one candidate post. The text sits in a collapsed section called 'SQL and Basic scripting', which a simple page fetch misses. Amazon's wording is soft: there 'may' be conceptual talk about tuning, composite keys and temp tables, and candidates should 'familiarize' themselves with ETL and optimization. So this shows what to prepare, not how often it is asked. One anonymous Blind post (BI engineer L5, September 14, 2025, offer reported) mentions follow-up questions on query speed, but the page marks that post as flagged by the community. This is also the only confirmed evidence on SQL tuning or warehouse design. Nothing confirmed covers Snowflake, BigQuery, Redshift or Databricks costs.
- **Vote:** 3-0
- https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer
- https://www.teamblind.com/post/amazon-business-intelligence-engineer-bie-l5-interview-2025-jdr2idmd

### 8. Confidence: medium

Amazon also tests basic statistics on business problems and may ask one simple scripting question, in any language. Outside Amazon, the confirmed evidence for statistics in these interviews is thin.

- **Evidence:** Basis: one employer page and its video. The page (BI engineer, undated, live December 2026) says candidates should understand basic statistics and apply them to business problems, and that they may get 'a basic coding/scripting question'. The video on that page (uploaded June 2022, older) adds distribution, outliers, significance, regression and A/B testing. It says scripting, most often Python or R, can mean finding errors or writing pseudo-code, and that how you think counts more than exact technical detail. Elsewhere the signal is weak: a question on designing an A/B test came up in 1 of 186 data analyst interviews in MeetAssist's vendor count. Job adverts ask for it more: of 2,585 data analyst postings, 38% name statistics and 7% name A/B testing (InterviewStack, May 2026, not limited to the US, read directly, not voted on).
- **Vote:** 3-0
- https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer
- https://www.youtube.com/watch?v=Jy_kUcZf0Mg
- https://meetassist.io/interview-questions/data-analyst
- https://interviewstack.io/blog/data-analyst-skills-companies-want-2026

### 9. Confidence: low

In one vendor's count of data analyst interviews, SQL reached far more interviews than Excel, Python or machine learning, and about one call in five included writing code. No single question was common, which favors practicing topics over memorizing question lists.

- **Evidence:** Basis: one vendor count. MeetAssist covers 186 recorded interviews with 104 candidates, November 2025 to November 2026, country not stated. Writing code came up in 38 of 186 (20%). The most repeated question, a concept check on join types, came up in 9 (5%). Counted by different questions, three areas look large next to SQL (133): Python, machine learning and AI (136), statistics and business analytics (128), and Excel and Office (83). Together those three are 32% of 1,098. Counted by interviews, SQL is far ahead: SQL 67, Excel 24, Python 23, machine learning 22. The site gives no interview count for statistics. Use the interview counts to plan study time. Limits: the vendor sells a hidden AI helper for live interviews, and its users are the whole sample. It counts calls, not full loops. It drops tests and leaves out questions about a candidate's own resume, so it probably understates live coding and project talks. One checker also inferred that the set includes BI developer interviews.
- **Vote:** 3-0 on both merged claims
- https://meetassist.io/interview-questions/data-analyst
- https://meetassist.io/interview-questions/sql
- https://meetassist.io/interview-questions/excel
- https://meetassist.io/interview-questions/python
- https://meetassist.io/interview-questions/machine-learning

### 10. Confidence: low

In the same vendor's count of interviews that touched Power BI, questions about concepts, tools and scenarios dominated, and writing DAX was rare. Connecting and moving data came up about as often as dashboards.

- **Evidence:** Basis: the same vendor as the data analyst count, with overlapping interviews, so it is not a second source. MeetAssist covers 68 recorded interviews with 41 candidates, February to November 2026, mostly for BI developer (28), data analyst (19) and data engineer (12) roles. Dashboards came up in 18 of 68 (26%), and Fabric and data integration in 17 (25%). That second group is a bundle: connection modes, data from other systems, moving from Tableau, and which logic belongs in the warehouse or dbt. Fabric, Direct Lake or OneLake by name reached at most 6 of 68 (9%), so do not give Fabric a quarter of your time. Writing code came up in 3 of 68 (4%), always DAX, and tests are left out, so the true share may be higher. Of 145 different questions, 50 were concepts, 45 tools, 33 scenarios and only 4 code writing. The two most repeated questions, both basic concept checks, reached 7 of 68 (10%), and 115 were asked once. Slow reports came up in at least 6 interviews and row-level security in at least 5.
- **Vote:** 3-0 on two merged claims, 2-1 on the claim that no single question was common
- https://meetassist.io/interview-questions/power-bi

### 11. Confidence: low

One US recruiting firm tells employers to test Power BI developers by reading, not typing: show printed DAX measures and Power Query steps, and have the candidate predict the result, explain the cause, then fix it.

- **Evidence:** Basis: one recruiter's advice to employers (KORE1, US, October 13, 2026). It is not a candidate report, and nothing shows that clients use it. The plan is 60 minutes: 5 on a sketch of the data model, listening for questions about grain and relationship direction; 25 on DAX; 15 on Power Query steps and errors; 10 on a slow measure and incremental refresh; 5 for the candidate's own questions, which also count. It assumes a separate SQL screen came first. Modeling, security and requirements are in another KORE1 guide. The guide says most interviews ask one Power Query question at most, with no count behind it. Answers that would end the interview early or cost points: patching a wrong ratio total with a calculated column, making every relationship two-way, ignoring privacy levels without mentioning the gateway, and buying something before measuring a slow report. Not knowing when DAX variables are worked out is fatal only for a lead. KORE1's own hiring guide (updated September 4, 2026) also recommends a live screen where candidates write three measures in Power BI Desktop, so practice both.
- **Vote:** 3-0 on each of the 3 merged claims
- https://www.kore1.com/power-bi-developer-interview-questions/
- https://www.kore1.com/hire-power-bi-developers-2026/

### 12. Confidence: low

No confirmed source reports algorithm-style coding for analytics engineer, BI or analyst jobs. That is thin evidence, not proof it never happens. The one coding warning that was confirmed is about plain Python for senior and staff engineers.

- **Evidence:** Basis: two employer pages, two hiring managers and one vendor count, none of which set out to measure this. Monzo (UK, analytics engineer, 2026) lists no coding round. Amazon (BI engineer) promises no brain teasers and mentions only a basic scripting question, though its page links to a sample coding question. The former Vercel manager (2026) uses no SQL puzzles. MeetAssist's 38 of 186 data analyst calls with code writing do not separate SQL from algorithms. The Trust & Will director (US, August 7, 2026) counted 35 or more technical interviews with senior and staff engineers in a year. Six people finished a 45-minute basic Python task with AI allowed for syntax. Twenty-nine went straight to pandas and froze when asked for plain loops. That is one person's tally, about engineers, with no employer named, so it should not raise the weight of Python for analyst or BI jobs. No report by company and year was confirmed.
- **Vote:** 3-0 on each of the 6 merged claims
- https://monzo.com/blog/interviewing-for-analytics-engineering-at-monzo
- https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer
- https://getthedataoffer.substack.com/archive#interview-2026-04-08
- https://meetassist.io/interview-questions/data-analyst
- https://getthedataoffer.substack.com/archive#interview-2026-08-07

## What could not be checked

MeetAssist prints that data quality came up in 48% of 186 data analyst interviews, ahead of SQL with 34%. The checkers for this one failed, so it had one reading and not three. On the site it carries the vendor's name.

## Limits

- **Weak sources.** MeetAssist sells a hidden AI helper for live interviews, and nobody outside can check its counts. KORE1 earns a fee when clients hire. The newsletter's author sells interview coaching and used to work at Vercel.
- **One flagged post.** The Blind report on an Amazon loop (September 14, 2025) is marked as flagged by the community, and a commenter reported it as spam. The site's list of sources says so.
- **Dates.** Amazon's page has no date, and much of its wording is at least three years old. Its video is from June 2022. Monzo's AI guide is from July 2024. The vendor counts change every month.
- **Countries.** Monzo is in the UK. KORE1, Vercel, Trust & Will and GLDN are in the US, and the Amazon page is from its US site. MeetAssist names no country.
- **Not confirmed either way:** how live SQL rounds run and why people fail them, study methods that lead to offers, live data modeling as a round of its own, product metric cases, warehouse cost, Airflow, Git, and any return to interviews on site.

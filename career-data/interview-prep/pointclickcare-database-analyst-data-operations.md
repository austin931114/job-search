# Interview Intel: PointClickCare, Database Analyst, Data Operations (SQL Server)

**URL:** https://jobs.lever.co/pointclickcare/e4bde500-bef3-4e53-a52e-f4caf5e1b754
**Legitimacy:** High Confidence
**Report:** [157](../reports/157-pointclickcare-2026-12-23.md)
**Tracker:** #157, score 4.0/5, status Applied (as of 2026-12-23); applied 2026-12-23 ([2] [3])
**Researched:** 2026-12-23
**Sources:** about 14 Glassdoor reviews (read only as search summaries; Glassdoor blocks direct reading), 0 Blind posts (not searched), 0 Reddit threads (searched, nothing found), 0 LeetCode Discuss posts (not searched), 0 1point3acres or other Mandarin posts ("PointClickCare 面经" searched once; only English Glassdoor pages came back), 0 other candidate reports (two Interview Query guides are third-party summaries and are not counted), 6 employer pages, 8 news and other (about 14 candidate reports in all, 4 of them from 2025 or 2026, all for software, co-op or other roles; the Database Analyst reports are from 2016 to 2017 or undated). Not searched: Indeed. Also 4 local files and checks.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: the Database Analyst reports are from 2016 to 2017 or undated, the 4 reports from 2025 or 2026 are for other roles, and PointClickCare prints no process for this job.
**Process in one line:** not published; Database Analyst reports describe an HR phone screen, a SQL test and a hiring manager round on past work, and recent reports for other roles describe 3 to 4 rounds ending with a director or manager talk; Glassdoor estimates about 20 days on average [candidate reports only].
**Study first:** [SQL](../../site/subject.html?id=sql), [Database changes: fixes, table changes, releases, upgrades and moves](../../site/subject.html?id=db-change), [Locks and transactions](../../site/subject.html?id=db-locks), [Data quality and event tracking](../../site/subject.html?id=quality)
**Biggest risk:** two required screening questions ask your years writing SQL in Microsoft SQL Server (less than 3, or 3+) and whether you have changed live production data with SQL scripts; your CV names SQL Server at one employer, and the core of the job (transaction-safe production data fixes) is not described in your CV, so a SQL test will decide it (as of 2026-12-23; [1] [2] [20]).

## The 15-minute version (More important)

- What decides it: safe production data changes in SQL Server. The posting asks for set-based inserts, updates and deletes across many related tables, transactions and error handling so a failed change rolls back cleanly, backups and validation before and after, and batches for large changes; also tracing screens to tables, and understanding any script, "whether from a teammate, Git, or an AI tool" (as of 2026-12-22; [1]).
- How they test: every Database Analyst report found includes a SQL test: SQL written from the database diagrams provided, "tricky" SQL functions, keys in live coding; tests in 2016 and 2017 added SSIS and SSRS; a 2023 Junior DBA interview was half behavioral and half SQL coding (as of 2026-12-23; [15] [16]) [candidate reports only; older]. Whether today's test is timed, a take-home or live: no current reports.
- The one exercise to practice: a SQL Server data fix, by hand, until it is automatic: count the target rows; copy them into a backup table with `SELECT INTO`; `SET XACT_ABORT ON`, then `BEGIN TRY` and `BEGIN TRAN`; make the change with `OUTPUT deleted.*, inserted.*` into an audit table; compare the row count with your scope check and roll back on a mismatch; `COMMIT`; in `BEGIN CATCH`, roll back if `@@TRANCOUNT > 0`, then `THROW`. For a large change, run the same inside a `TOP (n)` batch loop that commits each batch until no rows are left.
- Why each line matters: with `XACT_ABORT ON` a run-time error rolls back the whole transaction, while the default `OFF` can roll back only the failing statement and let earlier changes commit; `THROW` honors the setting and `RAISERROR` does not (as of 2026-09-21; [11]). `TRY...CATCH` does not catch compile errors ([12]). Rows returned by `OUTPUT` are not proof the change committed (as of 2026-11-02; [13]).
- Biggest gap: SQL Server appears at one employer (Yatta Ops: ETL pipelines and a 20% warehouse performance gain), and data-fix scripts, healthcare data and formal on-call are not in your CV (as of 2026-12-23; [2]). When asked about SQL Server years or live production changes (both required form questions; [20]), be specific about where you wrote it and what you built, keep it consistent with your application, and let the test prove the rest.
- Why PointClickCare: the team calls itself "a small, experienced team: many of us have spent more than a decade here" and keeps Senior Care and Senior Living customers' data "accurate and moving" ([1]); the company says more than 30,000 provider organizations trust it ([4]) and launched AI products in 2026 such as Advisor Suite (2026-06-02) ([7]). Pay is posted at $84,300 to $105,400, "Remote - US", with a shared on-call rotation (as of 2026-12-22; [1]).

## Interview steps, in order (More important)

Typical: 3 to 4 rounds; Glassdoor estimates about 20 days on average from few reviews, a 2025 co-op process took about 3 weeks, and one 2024 candidate reached a sixth round (as of 2026-12-23; [17]) [candidate reports only].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Application | Lever form with two required questions: years writing SQL in SQL Server (less than 3, or 3+), and whether you have changed live production data with SQL scripts (yes or no); hCaptcha | Nobody | SQL Server depth | [1] [2] [20] |
| 2 | HR phone screen | Phone; basic SQL questions in one report | A recruiter | Background, basic SQL | [15] [candidate reports only] |
| 3 | SQL test | Written SQL from database diagrams, functions, keys; older tests also SSIS, SSRS and VB.net | Not stated | Hand-written SQL | [15] [candidate reports only; older] |
| 4 | Hiring manager | Past work; in one report the SQL task sat in this round | Probably a Data Operations manager | Past database work, reasoning | [15] [16] [candidate reports only] |
| 5 | Director talk | 30 minutes (software role, August 2025) | A director | Fit | [17] [candidate reports only] |

## What each round tests, and how to prepare (More important)

### HR phone screen (More important)
- Reported: basic SQL questions in a phone round (Database Analyst, undated); depth not described ([15]) [candidate reports only].
- Likely questions [inferred from JD]: your SQL Server years; the on-call rotation; start date. Pay is posted ([1]).
- Your angle: on SQL Server years, be specific (where you wrote it and what you built) and keep it consistent with your application; ask how often on-call comes around.

### SQL test (More important)
- Reported: a "Technical Assessment Test (SQL, SSIS, SSRS, VB.net)" (2016 to 2017); a SQL test, then a task to write SQL from the database diagrams provided and to create an SSIS package (undated); SQL functions called tricky, with interviewers watching how the candidate solved problems (2017); primary and foreign keys during live coding (undated) ([15]) [candidate reports only; older].
- Likely prompt [inferred from JD]: "Write the script to fix these rows across three related tables." Likely chain: how you confirm scope first; why set-based and not a cursor; where the backup goes; what happens if the second `UPDATE` fails; how you prove it worked (counts and spot checks).
- Likely prompt [inferred from JD]: "This change touches 2 million rows. How do you run it?" Likely chain: `TOP (n)` batches; why (log growth, blocking users); restarting without changing rows twice; when to run it.
- Likely prompt [inferred from JD]: "Here is a script from an AI tool. What does it change?" Likely chain: read it line by line; find the missing `WHERE`, a join that multiplies rows, or no transaction.
- The pattern to practice (a made-up schema):

```sql
DECLARE @expected int = (SELECT COUNT(*) FROM dbo.Resident WHERE FacilityId = 42 AND UnitId = 7);
SELECT * INTO dbo.bak_Resident_UnitFix FROM dbo.Resident WHERE FacilityId = 42 AND UnitId = 7;

SET XACT_ABORT ON;
BEGIN TRY
  BEGIN TRAN;
  UPDATE r SET r.UnitId = 8
  OUTPUT deleted.ResidentId, deleted.UnitId, inserted.UnitId
    INTO dbo.audit_UnitFix (ResidentId, OldUnitId, NewUnitId)
  FROM dbo.Resident AS r
  WHERE r.FacilityId = 42 AND r.UnitId = 7;
  IF @@ROWCOUNT <> @expected
  BEGIN
    ROLLBACK;
    THROW 50001, 'Changed rows differ from the scope check', 1;
  END
  COMMIT;
END TRY
BEGIN CATCH
  IF @@TRANCOUNT > 0 ROLLBACK;
  THROW;
END CATCH;
```

- For a large change, loop `UPDATE TOP (1000) ...` with the same `WHERE`, committing each batch, until `@@ROWCOUNT` is 0; rows already fixed no longer match, so a restart picks up where it stopped [inferred from JD].
- Facts behind it: `TRY...CATCH` catches errors above severity 10 that do not close the connection, not compile errors, and `XACT_STATE()` returns 1 (can commit), -1 (must roll back) or 0 (no transaction) (as of 2026-10-19; [12]). The `OUTPUT ... INTO` target cannot have enabled triggers, foreign keys or CHECK constraints (as of 2026-11-02; [13]).
- Your angle: say each step aloud as you write it; the 2017 report says they watch how you solve problems ([15]) [candidate reports only; older].

### Hiring manager (More important)
- Reported: one undated report put the diagram-to-SQL task in the hiring manager round; a 2023 Junior DBA candidate advised preparing database management project examples ([15] [16]) [candidate reports only].
- Likely question [inferred from JD]: "A Support Analyst asks for a data change, but you think the real fix is in the product. What do you say?" Likely chain: how you explain the risk; who decides; how you write it up. The posting asks you to "explain the tradeoffs, including when a data change isn't the right answer" ([1]).
- Likely question [inferred from JD]: "How do you find which table a screen reads from?" Likely chain: the data dictionary; naming patterns; a test record you trace; SQL Server Profiler or Extended Events (SQL Server's tracing tools); asking the team.
- Your angle: [Data Accuracy] Lost rows in the Proptimal extraction pipeline (a root cause found: rows read went from 40 to all 301) and [Performance] Warehouse performance at Yatta Ops (SQL Server, 20%).

### Director or team talk (Less important)
- Reported (software role, August 2025): the fourth round was a 30-minute talk with a director ([17]) [candidate reports only].
- Likely question [inferred from JD]: "Tell me about a production problem you fixed under pressure." Likely chain: what you checked first; how you kept people informed; what you changed afterward.
- Your angle: a production fix from the Kubernetes clusters you ran, told as an on-call story.

## Values and the behavioral round (Less important)

- PointClickCare's own pages state a mission, not a named list of values: "Our mission is to help every provider deliver exceptional care", with "20+ years of independent, founder-led innovation" (as of 2026-12-23; [4] [5]).
- The posting's behavioral bar: every change affects customers and their residents; keep people informed with clear notes, realistic due dates and timely updates; document your work for a shared library of solutions (as of 2026-12-22; [1]). Half of a 2023 Junior DBA interview was behavioral ([16]) [candidate reports only].
- Stories to have ready (story bank): [Data Accuracy] Lost rows in the Proptimal extraction pipeline; [Automation] Validation automation at Stampin' Up!; [Performance] Warehouse performance at Yatta Ops; [Leadership] Technical lead and product owner at Proptimal. Add a time you stopped or reshaped a change because it was the wrong fix, if you have one.

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells: the electronic health record (EHR) for skilled nursing and senior living, plus care-transition networks for hospitals and payers; more than 30,000 provider organizations, 400+ integration partners, and "independent" (as of 2026-12-23; [4]).
- (More important) The team: Data Operations, in Professional Services, runs the data imports and changes behind new customer implementations and resolves escalated cases after Support analysts, taking requests from Support Analysts and Project Managers (as of 2026-12-22; [1]).
- (More important) Leaders: co-founder Dave Wessinger became CEO on 2021-09-01, and his brother and co-founder Mike Wessinger became Executive Chair (as of 2026-12-23; [6] [8]).
- Skilled nursing data: facilities report resident assessments in the CMS Minimum Data Set (MDS 3.0), which also drives Medicare payment under the Patient Driven Payment Model (PDPM); CMS posted draft MDS data specifications V3.11.0 on 2026-10-06, for use from 2027-10-01, and asked vendors to review them (as of 2026-12-23; [14]).
- 2026 news: Discharge Intel (HIMSS26, March); Advisor Suite, AI workflow automation for skilled nursing (2026-06-02); Vox Advantage ambient AI documentation (2026-08-12); a VA contract for its Audacious Inquiry unit on veterans' care transitions (2026-12-09) (as of 2026-12-23; [7]).
- Size: Revelio Labs estimates about 2,827 employees in June 2026, down 4.0% in a year (as of 2026-12-23; [9]); TrueUp lists about 1,500 and no layoffs on record as of December 2026 ([21]). Anonymous reviews from November 2025, January 2026 and October 2026 mention layoffs ([10] [21]) [employee reports only]; no official announcement was found (searched 2026-12-23).

## Five questions to ask (More important)

1. What share of the work is implementation imports and what share is escalated fixes, and how is it assigned? [[1]]
2. What does peer review look like for a higher-risk script, and what counts as higher risk? [the posting asks for peer review "on higher-risk scripts"; [1]]
3. How does the on-call rotation work: how often, what hours, and what usually pages you? [[1]]
4. Which AI tools does the team use for investigation and scripting, and what are the rules for running AI-written SQL? [[1]]
5. What is in the library of standard solutions today, and which common requests do you want automated? [[1]]
- Spare: how do the new AI products, such as Advisor Suite, change the data requests you get? [[7]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Data analyst](../../site/prepare.html?job=data-analyst) (its "SQL, Excel or data test" round fits), plus the database interview guide at `site/interview.html?guide=db` ([18]).

- More important: [SQL](../../site/subject.html?id=sql) `sql` and [SQL follow-ups: broken queries, speed and self joins](../../site/subject.html?id=sql-more) `sql-more`: hand-written SQL from a schema, with joins, functions and keys.
- More important: [Locks and transactions](../../site/subject.html?id=db-locks) `db-locks`: transactions, rollback and blocking during big changes; the database guide covers SQL Server isolation levels.
- More important: [Database changes: fixes, table changes, releases, upgrades and moves](../../site/subject.html?id=db-change) `db-change`: SQL Server fix scripts that roll back on error, keep backup and audit rows, and run in batches, and large changes.
- More important: [Data quality and event tracking](../../site/subject.html?id=quality) `quality` and [When two numbers disagree](../../site/subject.html?id=reconcile) `reconcile`: validating before and after.
- More important: [Data pipelines: load, schedule, repair](../../site/subject.html?id=pipes) `pipes`: imports for implementations, half-finished loads, reruns that are safe to repeat.
- More important: [Data modeling](../../site/subject.html?id=model) `model`: tracing screens to tables in a large schema.
- More important: [Read and repair code you did not write](../../site/subject.html?id=code-read) `code-read` and [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: scripts from teammates, Git or AI tools.
- More important: [Explain it in plain words, and train a customer](../../site/subject.html?id=explain) `explain`, [Angry customers, and saying no](../../site/subject.html?id=angry) `angry` and [Write to a customer: first reply, updates, handover](../../site/subject.html?id=reply) `reply`: the consultant role, notes, due dates and updates.
- More important: [Healthcare data and privacy rules](../../site/subject.html?id=health) `health`: patient data in tickets and logs.
- More important: [Healthcare: who pays whom, health data and the 2027 deadlines](../../site/subject.html?id=ind-health) `ind-health`: the EHR, clinical and billing data rules behind what the posting prefers; skilled nursing is in Health plans, networks and the numbers behind them.
- More important: [Health plans, networks and the numbers behind them](../../site/subject.html?id=hc-plans) `hc-plans`: skilled nursing and senior living data, which the posting prefers: residents, census, MDS 3.0 and PDPM.
- More important: [Online tests](../../site/subject.html?id=tests) `tests`: a SQL test is in every database report found.
- More important: [Lead an incident](../../site/subject.html?id=incident) `incident`: taking part in the shared on-call rotation is a named duty.
- More important: [Git](../../site/subject.html?id=git) `git` and [Log files, scripts and SRE coding tasks](../../site/subject.html?id=scripts) `scripts`: Git, and scripting in Bash or PowerShell, are preferred in the posting.
- Less important: [Before any online test: the rules, the setup and the pace](../../site/subject.html?id=oa-start) `oa-start` and [CodeSignal and HackerRank](../../site/subject.html?id=oa-code) `oa-code`: in case the SQL test arrives as a timed online test; no reports either way on its platform.
- Less important: [After the incident](../../site/subject.html?id=postmortem) `postmortem`: the review after a bad on-call night; not named in the posting.
- Less important: [Slow queries, plans and indexes](../../site/subject.html?id=db-slow) `db-slow` and [The server under the database](../../site/subject.html?id=db-server) `db-server`: a slow fix script, and the server under it.
- Less important: [Keeping a customer: onboarding, accounts at risk, renewals](../../site/subject.html?id=tam-account) `tam-account`: imports for new customers.
- Less important: [Analytics and BI interviews, round by round](../../site/subject.html?id=rounds-data) `rounds-data`, [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories` and [Why this job, why them, and why you?](../../site/subject.html?id=why) `why`.
- Less important: [Power BI](../../site/subject.html?id=powerbi) `powerbi`: only its paragraph on older Microsoft tools, which says what SSIS and SSRS are; old tests named them.
- Can skip: none (no reports either way).

Missing from the site: none.

## Gaps and how to answer them (Less important)

- Advanced SQL in SQL Server (required; partial; [2]): ETL pipelines for SQL Server and a 20% warehouse gain at Yatta Ops, and SQL across 4+ years; the transaction pattern above fills the rest.
- Careful production data changes (required; partial; [2]): Great Expectations checks and validation automation at Stampin' Up!, and pull request reviews on Aden/Hive; no production data-fix work is named, so say what you would do and show it.
- Mapping screens to tables (required; partial; [2]): data modeling and warehousing; walk through the trace with a test record.
- Healthcare data (preferred; missing; [2]): learn the words (resident, census, MDS, PDPM) and say how you would handle patient data in a ticket.
- Imports during implementations (preferred; partial; [2]): the PDF and spreadsheet extraction pipeline and Spark ETL from REST APIs.
- On-call (preferred; partial; [2]): you ran Kubernetes clusters with high availability, logging and metrics, but no formal rotation; say so.

## Sources (Can skip)

1. PointClickCare, "Database Analyst, Data Operations (SQL Server)" posting, Lever job e4bde500-bef3-4e53-a52e-f4caf5e1b754, https://jobs.lever.co/pointclickcare/e4bde500-bef3-4e53-a52e-f4caf5e1b754, created 2026-12-22, read 2026-12-23; saved copy ../jds/157-2026-12-23_pointclickcare_database-analyst-data-operations.md. employer page
2. Evaluation report 157, ../reports/157-pointclickcare-2026-12-23.md, 2026-12-23, read 2026-12-23. local file
3. Tracker, ../data/applications.md, row 157, read 2026-12-23. local file
4. PointClickCare, About, https://pointclickcare.com/about/, read 2026-12-23. employer page
5. PointClickCare, Life at PointClickCare, https://pointclickcare.com/life-at-pointclickcare/, read 2026-12-23. employer page
6. PointClickCare, Board of directors, https://pointclickcare.com/company/board-of-directors/, read 2026-12-23. employer page
7. PointClickCare, Press releases (https://pointclickcare.com/press-releases/) and company news (https://pointclickcare.com/press-releases/company-news/), entries from 2026-03 to 2026-12-09, read 2026-12-23. employer page
8. BetaKit, "Dave Wessinger takes over as PointClickCare CEO as brother and co-founder Mike becomes Executive Chair", https://betakit.com/dave-wessinger-takes-over-as-pointclickcare-ceo-as-brother-and-co-founder-mike-becomes-executive-chair/, 2021, read 2026-12-23 (older source, kept for the date; the board page confirms the roles). news
9. Revelio Labs, PointClickCare employees, https://www.reveliolabs.com/companies/pointclickcare/employees, 2026-06, read 2026-12-23. other
10. Glassdoor, PointClickCare employee review mentioning layoffs, https://www.glassdoor.ca/Reviews/Employee-Review-PointClickCare-E452666-RVW101335094.htm, read as a search summary 2026-12-23. other (employee report)
11. Microsoft Learn, "SET XACT_ABORT (Transact-SQL)", https://learn.microsoft.com/en-us/sql/t-sql/statements/set-xact-abort-transact-sql, updated 2026-09-21, read 2026-12-23. other (vendor documentation)
12. Microsoft Learn, "TRY...CATCH (Transact-SQL)", https://learn.microsoft.com/en-us/sql/t-sql/language-elements/try-catch-transact-sql, updated 2026-10-19, read 2026-12-23. other (vendor documentation)
13. Microsoft Learn, "OUTPUT clause (Transact-SQL)", https://learn.microsoft.com/en-us/sql/t-sql/queries/output-clause-transact-sql, updated 2026-11-02, read 2026-12-23. other (vendor documentation)
14. CMS, "Minimum Data Set (MDS) 3.0 Technical Information", https://www.cms.gov/medicare/quality/nursing-home-improvement/minimum-data-set-technical-information, entries to 2026-10, read 2026-12-23. other (agency)
15. Glassdoor, PointClickCare Database Analyst interview questions, https://www.glassdoor.co.nz/Interview/PointClickCare-Database-Analyst-Interview-Questions-EI_IE452666.0,14_KO15,31.htm (2016 to 2017 and undated), and review https://www.glassdoor.com/Interview/PointClickCare-Interview-E452666-RVW9701854.htm (2017), read as search summaries 2026-12-23, so the review behind each summary is not confirmed. candidate reports (older)
16. Glassdoor, PointClickCare Jr Database Administrator interview questions, https://www.glassdoor.co.in/Interview/PointClickCare-Jr-Database-Administrator-Interview-Questions-EI_IE452666.0,14_KO15,40.htm, 2023-08, read as a search summary 2026-12-23. candidate report
17. Glassdoor, PointClickCare Senior Developer interview questions (https://www.glassdoor.ie/Interview/PointClickCare-Senior-Developer-Interview-Questions-EI_IE452666.0,14_KO15,31.htm) and company interview page (https://www.glassdoor.co.in/Interview/PointClickCare-Interview-Questions-E452666.htm), reports from 2024 to 2026, read as search summaries 2026-12-23. candidate reports
18. Study site data: `site/data/paths.js` (sheet `data-analyst`), the database guide files `site/data/interview/db-*.js`, and the line on older Microsoft tools in `site/data/interview/bi-topics-3.js`, read 2026-12-23. local file
19. Search of the study site's data files (site/data/) for XACT_ABORT, TRY...CATCH, THROW, TRANCOUNT, OUTPUT, TOP (, lock escalation, SELECT INTO, skilled nursing, PDPM, Minimum Data Set, SSIS and SSRS, 2026-12-23. local check
20. PointClickCare Lever application page for this job, https://jobs.lever.co/pointclickcare/e4bde500-bef3-4e53-a52e-f4caf5e1b754/apply, read 2026-12-23 (two required questions and hCaptcha). employer page
21. Search summary, 2026-12-23: TrueUp, https://www.trueup.io/co/pointclickcare/layoffs and https://www.trueup.io/co/pointclickcare (no layoffs on record as of December 2026; about 1,500 employees), and a Glassdoor employee review dated October 2026 that claims frequent layoffs, https://www.glassdoor.com/Reviews/Employee-Review-PointClickCare-E452666-RVW106128106.htm (anonymous; not re-read). other

Searches with no result (2026-12-23): no Database Analyst report from 2025 or 2026; no report on whether the SQL test is timed, a take-home or live, or whether AI tools are allowed in it; no official layoff announcement; "PointClickCare 面经" found no posts.

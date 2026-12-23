# PointClickCare, Database Analyst, Data Operations (SQL Server) (tracker #157): research notes for the interview card

Researched 2026-12-23 for the card `career-data/interview-prep/pointclickcare-database-analyst-data-operations.md`. Inputs read: evaluation report `career-data/reports/157-pointclickcare-2026-12-23.md`, JD file `career-data/jds/157-2026-12-23_pointclickcare_database-analyst-data-operations.md`, the shared brief, `site/data/subjects.js`, `site/data/paths.js` (study sheets `data-analyst` and `data-eng`), the database guide files `site/data/interview/db-*.js`, and a grep of `site/data/` (the site says nothing about PointClickCare). Repo notes that mention PointClickCare: `research_notes/Posting skill gaps interview questions/healthcare-and-adtech.md` (no PointClickCare HIPAA question found).

- Posting: Lever job e4bde500-bef3-4e53-a52e-f4caf5e1b754, Professional Services, Data Operations team; "Remote - US"; $84,300 to $105,400; created 2026-12-22; shared on-call rotation; no clearance or citizenship wording. A required screening question asks "How many years of experience do you have writing SQL in Microsoft SQL Server?" (Less than 3 years, or 3+ years). A second required question asks whether you have made changes to live production data with SQL scripts (inserts, updates, deletes), Yes or No; the apply page also has hCaptcha (read 2026-12-23; [apply page](https://jobs.lever.co/pointclickcare/e4bde500-bef3-4e53-a52e-f4caf5e1b754/apply)). A second Lever copy is for Remote or Mississauga with a CAD range (as of 2026-12-23; [posting](https://jobs.lever.co/pointclickcare/e4bde500-bef3-4e53-a52e-f4caf5e1b754), report 157).
- Legitimacy: High Confidence (report 157).

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
PointClickCare prints no interview process for this job. Database Analyst reports, all from 2016 to 2017 or undated, describe an HR phone screen, a technical SQL test (once with SSIS and SSRS), and a hiring manager round on past work. Recent reports for other roles (2025 and 2026) describe 3 to 4 rounds ending with a director or manager talk, and Glassdoor's average for the company is about 20 days. Expect a SQL exercise: no current report confirms it for this team, but every database report found has one.

### Cited Findings
- The careers and life pages do not describe the process; they link to listings and to a recruitment scam warning (as of 2026-12-23; [Life at PointClickCare](https://pointclickcare.com/life-at-pointclickcare/)).
- Database Analyst (2016 to 2017): an HR phone screen, then a "Technical Assessment Test (SQL, SSIS, SSRS, VB.net)", then an in-person round [candidate reports only; older] ([Glassdoor Database Analyst page](https://www.glassdoor.co.nz/Interview/PointClickCare-Database-Analyst-Interview-Questions-EI_IE452666.0,14_KO15,31.htm), search summary).
- Database Analyst (undated): a SQL test, then a hiring manager interview with a task to write SQL from the database diagrams provided and to create an SSIS package [candidate reports only] (same page, search summary).
- Database Analyst (2017): knowledge of SQL functions was tested; called tricky; the interviewers looked at how the candidate solved problems [candidate reports only; older] ([Glassdoor RVW9701854](https://www.glassdoor.com/Interview/PointClickCare-Interview-E452666-RVW9701854.htm), search summary; the ID behind each summary is not confirmed because Glassdoor blocks direct reading).
- Junior Database Administrator, Toronto, August 2023, through a university, about 3 days: half behavioral questions, half SQL coding; advice to prepare database management project examples [candidate reports only] ([Glassdoor Jr DBA page](https://www.glassdoor.co.in/Interview/PointClickCare-Jr-Database-Administrator-Interview-Questions-EI_IE452666.0,14_KO15,40.htm), search summary).
- Software roles, recent: August 2025, rounds 2 and 3 were standard software interviews (coding, experience, databases, domain, system design) and round 4 a 30-minute talk with a director; Senior Developer, Mississauga, March 2026, through a recruiter, where the hiring manager interview ran long and left little time for coding; a co-op process in October 2025 took about 3 weeks [candidate reports only] ([Glassdoor Senior Developer page](https://www.glassdoor.ie/Interview/PointClickCare-Senior-Developer-Interview-Questions-EI_IE452666.0,14_KO15,31.htm), [Glassdoor company page](https://www.glassdoor.co.in/Interview/PointClickCare-Interview-Questions-E452666.htm), search summaries).
- Glassdoor estimates the company's hiring process at about 20 days on average, from few reviews (as of 2026-12-23; Glassdoor search summary). One 2024 candidate felt their time was wasted after a sixth round [candidate reports only].

### Inferences
- Likely loop for this seat: recruiter screen (the SQL Server years question, on-call, start date), hiring manager from Data Operations (past data-change work, consulting style), a SQL exercise or live SQL on a schema (data fix with a transaction and a backup, or a query from an ER diagram), then a team or director talk. Three to four steps, about 3 to 4 weeks.

### Gaps
- No Database Analyst report from 2025 or 2026. Whether the SQL exercise is a timed online test, a take-home or live: no current reports.

## 2. What each round tests (reports counted in Coverage)

### Takeaway
Reports test SQL by hand on a schema (joins, functions, keys) and past database work; the JD raises the bar to safe production data changes in SQL Server: set-based changes across many related tables, transactions and error handling that roll back cleanly, backups and validation before and after, batching, tracing screens to tables, explaining risk to non-technical people, and reading any script (including AI-written ones) well enough to explain it.

### Cited Findings
- JD required skills: "Advanced SQL in Microsoft SQL Server: writing set-based inserts, updates, and deletes across many related tables; using transactions and error handling so a failed change rolls back cleanly; backing up affected data and validating results before and after; and breaking large changes into batches"; "you can trace how the application's screens map to its tables, and the reverse"; "you confirm the scope of every change before you run it, and you understand any script, whether from a teammate, Git, or an AI tool, well enough to explain what it changes and why"; "Experience explaining technical options and risks to people who aren't technical" (as of 2026-12-22; [posting](https://jobs.lever.co/pointclickcare/e4bde500-bef3-4e53-a52e-f4caf5e1b754)).
- JD duties: take requests from Support Analysts and Project Managers; "act as a consultant: understand what the requester is trying to achieve, recommend the best approach, and explain the tradeoffs, including when a data change isn't the right answer"; "ask for a peer review on higher-risk scripts"; "clear notes, realistic due dates, and timely updates"; "Use the team's AI tools"; "shared on-call rotation" (same source).
- JD preferred: healthcare data "such as EHR, clinical, or billing data, especially in long-term or post-acute care"; data conversions or imports during implementations; production support including on-call; Git; Bash or PowerShell (same source).
- Reported SQL content: writing SQL from database diagrams; SQL functions; primary and foreign keys in live coding; SSIS packages and SSRS in older tests [candidate reports only] (Glassdoor pages in section 1).
- A third-party guide for PointClickCare data analysts lists SQL, Python and product metrics as topics [third-party summary, not candidate reports] ([Interview Query](https://interviewquery.com/interview-guides/pointclickcare-data-analyst)).

### Inferences
- The most likely technical prompt is a data fix: "These residents were imported with the wrong unit. Fix it safely." The grader will look for scope check first (SELECT before UPDATE), a backup of affected rows, a transaction with error handling, row counts before and after, and a rollback plan.
- SSIS and SSRS appeared in tests in 2016 and 2017; the 2026 JD does not name them. Know what they are; do not spend long on them.

### Gaps
- No report says whether AI tools are allowed in the SQL exercise. No report covers the on-call part.

## 3. Reported questions and follow-up depth

### Takeaway
Reported questions are hands-on SQL from a schema, SQL functions, keys, and past database projects. The 2017 report says interviewers watched how the candidate solved problems, which suggests follow-ups on reasoning rather than right answers alone. 1point3acres and other Mandarin sources had nothing on PointClickCare; the Mandarin search returned only the English Glassdoor pages.

### Cited Findings
- Write SQL from the database diagrams provided, and create an SSIS package (Database Analyst, undated). Depth: a written task followed by a hiring manager round [candidate reports only] (Glassdoor search summary).
- SQL functions, "tricky"; interviewers interested in how problems were solved (Database Analyst, 2017). Depth: reasoning probed [candidate reports only; older] (Glassdoor search summary).
- Basic SQL questions in a phone round (Database Analyst, undated) [candidate reports only] (Glassdoor search summary).
- Primary keys and foreign keys during live coding (role undated) [candidate reports only] (Glassdoor search summary).
- Database management project examples, with half the interview behavioral (Junior DBA, 2023). Depth: not described [candidate reports only] (Glassdoor search summary).
- A question on tracking performance and building KPI strategies (Analyst, undated) [candidate reports only] (Glassdoor search summary).
- Mandarin sources: "PointClickCare 面经" searched once (2026-12-23); only English Glassdoor pages came back.

### Inferences (questions [inferred from JD], with likely follow-up chains)
- "Write the script to fix these rows across three related tables." Likely chain: how you confirm scope first; why set-based and not a cursor; where the backup goes; what happens if the second UPDATE fails (transaction, `SET XACT_ABORT ON`, `TRY...CATCH`, rollback); how you prove it worked (counts and spot checks) [inferred from JD].
- "This change touches 2 million rows. How do you run it?" Likely chain: batches with `TOP (n)` in a loop; why (log growth, lock escalation, blocking users); how to restart after a failure without doing rows twice; when to run it [inferred from JD].
- "A Support Analyst asks for a data change, but you think the real fix is in the product. What do you say?" Likely chain: how you explain the risk, who decides, how you write it up [inferred from JD].
- "Here is a script from an AI tool. What does it change?" Likely chain: read it line by line; find the missing `WHERE`, a join that multiplies rows, or no transaction [inferred from JD].
- "How do you find which table a screen reads from?" Likely chain: data dictionary, naming, tracing with a test record, SQL Server Profiler or Extended Events, asking the team [inferred from JD].
- "Tell me about a production problem you fixed under pressure." Likely chain: what you checked first, how you communicated, what you changed after [inferred from JD and the on-call duty].

### Gaps
- No reported follow-up chain for this team.

## 4. SQL Server facts to know for a safe data fix

### Takeaway
The JD's "transactions and error handling so a failed change rolls back cleanly" has a precise SQL Server meaning: `SET XACT_ABORT ON` plus `BEGIN TRY ... BEGIN CATCH`, a check of `XACT_STATE()` or `@@TRANCOUNT` before `ROLLBACK`, and `THROW` to re-raise. Microsoft's current pages give the details below.

### Cited Findings
- `SET XACT_ABORT ON`: a run-time error rolls back the whole transaction. With the default `OFF`, some errors roll back only the failing statement and the transaction continues, so earlier changes can be committed. Compile errors are not affected. `THROW` honors the setting; `RAISERROR` does not (as of 2026-09-21; [Microsoft Learn: SET XACT_ABORT](https://learn.microsoft.com/en-us/sql/t-sql/statements/set-xact-abort-transact-sql)).
- `TRY...CATCH`: catches errors with severity above 10 that do not close the connection; it does not catch compile errors, or object-name resolution errors at the same level; a `TRY` block cannot span batches; `ERROR_NUMBER()`, `ERROR_MESSAGE()`, `ERROR_LINE()` and related functions work in the `CATCH` block; `XACT_STATE()` returns 1 (committable), -1 (uncommittable, must roll back) or 0 (no transaction) (as of 2026-10-19; [Microsoft Learn: TRY...CATCH](https://learn.microsoft.com/en-us/sql/t-sql/language-elements/try-catch-transact-sql)).
- `OUTPUT` clause: `INSERTED` and `DELETED` prefixes return changed rows, and `OUTPUT ... INTO` a table can keep a copy of what changed; the output target cannot have enabled triggers, foreign keys or CHECK constraints; rows can reach the client even if the statement then fails and rolls back, so the output is not proof the change committed (as of 2026-11-02; [Microsoft Learn: OUTPUT clause](https://learn.microsoft.com/en-us/sql/t-sql/queries/output-clause-transact-sql)).

### Inferences
- A pattern worth practicing until it is automatic: count the target rows; copy them into a backup table; `SET XACT_ABORT ON; BEGIN TRY; BEGIN TRAN;` the changes, with `OUTPUT` into an audit table; compare counts to the expected number and roll back if they differ; `COMMIT;` then `END TRY BEGIN CATCH IF @@TRANCOUNT > 0 ROLLBACK; THROW; END CATCH`. For large changes, the same inside a batch loop.

### Gaps
- None for these facts.

## 5. Values and the behavioral round

### Takeaway
PointClickCare's own pages state a mission, "help every provider deliver exceptional care", but no named list of values was found on the about or life pages. The JD's behavioral bar is care with customer data, a consultant's attitude toward requesters, clear updates, continuous improvement and on-call duty.

### Cited Findings
- Mission: "Our mission is to help every provider deliver exceptional care"; "20+ years of independent, founder-led innovation" (as of 2026-12-23; [PointClickCare about](https://pointclickcare.com/about/)).
- No named values on the about page or the life page (as of 2026-12-23; [about](https://pointclickcare.com/about/), [life](https://pointclickcare.com/life-at-pointclickcare/)). A Built In page mentions "People, Passion, Performance" values, but the page is a machine-written summary that PointClickCare has not reviewed; treat it as unverified ([Built In culture page](https://builtin.com/company/pointclickcare/faq/culture-values)). A 2020 press release described the culture as a family where everyone looks out for one another (older).
- JD behaviors: "knowing every change affects customers and their residents"; "keep them informed with clear notes, realistic due dates, and timely updates"; "document your work, contribute to a library of standard solutions" (as of 2026-12-22; [posting](https://jobs.lever.co/pointclickcare/e4bde500-bef3-4e53-a52e-f4caf5e1b754)).
- Half of a 2023 Junior DBA interview was behavioral [candidate reports only] (Glassdoor search summary).

### Inferences
- Stories to have: a data change you stopped or reshaped because it was the wrong fix; a mistake in data you caught before it reached users; a time you explained a technical risk to a non-technical person; an on-call or production problem.

### Gaps
- No report describes the behavioral questions in detail.

## 6. Company facts, news from 2025 and 2026, and the team

### Takeaway
PointClickCare, a founder-led company that calls itself "independent", with a main office in Mississauga, Ontario (its Lever board lists Mississauga roles), sells the leading electronic health record (EHR) for skilled nursing and senior living, plus care-transition networks for hospitals and payers. Its 2026 news is mostly AI products (Discharge Intel, Advisor Suite, Vox Advantage ambient documentation), two board appointments, awards and a VA contract for its Audacious Inquiry unit. Headcount estimates point to a small decline, and anonymous reviews mention layoffs in late 2025 and early 2026. The Data Operations team is small and senior, inside Professional Services.

### Cited Findings
- Scale and mission: more than 30,000 provider organizations (the page's wording; corrected on review, 2026-12-23); about 700M network patient visits; 400+ integration partners; "independent" (as of 2026-12-23; [PointClickCare about](https://pointclickcare.com/about/)).
- Leaders: Dave Wessinger, co-founder, became CEO on 2021-09-01, and his brother and co-founder Mike Wessinger became Executive Chair ([BetaKit](https://betakit.com/dave-wessinger-takes-over-as-pointclickcare-ceo-as-brother-and-co-founder-mike-becomes-executive-chair/); [board page](https://pointclickcare.com/company/board-of-directors/)). A new Chief Product and Technology Officer was appointed in September 2025 (name left out).
- Acquisitions: Collective Medical (2020 to 2021; [BioWorld](https://www.bioworld.com/articles/502791-acquisition-of-collective-medical-boosts-pointclickcares-upward-climb)); Audacious Inquiry (closed 2022-03-15; [Business Wire](https://www.businesswire.com/news/home/20220315006305/en/PointClickCare-Technologies-Completes-Acquisition-of-Audacious-Inquiry)); American HealthTech (January 2024; [HIT Consultant](https://hitconsultant.net/2024/01/18/pointclickcare-acquires-american-healthtech-expands-senior-care-reach)).
- 2026 news (company press releases, as of 2026-12-23; [press releases](https://pointclickcare.com/press-releases/), [company news](https://pointclickcare.com/press-releases/company-news/)): Discharge Intel launched at HIMSS26 (March); a next-generation EHR for practice groups with Ambient Scribe and AI patient summaries (March); a referral management partnership with AIDA Healthcare (2026-04-16); Canada's Best Managed Companies for a 13th year (2026-05-14); a board appointment of a technology veteran (2026-05-28); Advisor Suite, "AI-Native Workflow Automation Solutions for Skilled Nursing" (2026-06-02; also covered by [LeadingAge](https://leadingage.org/cast-members-in-the-news-46/)); AI-informed SNF discharge planning (2026-06-08); a study using its EHR data with Medicare claims on shingles vaccination and dementia risk (2026-06-24); Vox Advantage, ambient AI documentation (2026-08-12); Canada's Top Growing Companies for the eighth year (2026-09-25; [release](https://pointclickcare.com/press-releases/pointclickcare-named-one-of-canadas-top-growing-companies-for-eighth-consecutive-year/)); a board appointment of a technology and AI veteran (2026-10-15); co-development with The Springs Living (2026-10-20); a VA contract for Audacious Inquiry on veterans' care transitions (2026-12-09).
- Headcount: Revelio Labs estimates about 2,827 employees in June 2026, down 4.0% in a year (corrected on review, 2026-12-23); TrueUp lists about 1,500 and no layoffs on record as of December 2026 (search summary, 2026-12-23); the earlier 1,298 to 1,557 range was not found on review (as of 2026-12-23; [Revelio Labs](https://www.reveliolabs.com/companies/pointclickcare/employees)). Anonymous employee reviews from November 2025 and January 2026 mention layoffs [employee reports only] ([Glassdoor employee review](https://www.glassdoor.ca/Reviews/Employee-Review-PointClickCare-E452666-RVW101335094.htm), search summary). An October 2026 employee review also claims frequent layoffs [employee reports only] (search summary, 2026-12-23; not re-read). No official layoff announcement was found.
- The team (JD): "The Data Operations team keeps PointClickCare's Senior Care and Senior Living customers' data accurate and moving"; it runs the data imports and changes behind new customer implementations and resolves escalated cases after Support analysts; "We're a small, experienced team: many of us have spent more than a decade here" (as of 2026-12-22; [posting](https://jobs.lever.co/pointclickcare/e4bde500-bef3-4e53-a52e-f4caf5e1b754)).
- Industry data: skilled nursing facilities report resident assessments in the CMS Minimum Data Set (MDS 3.0), which also drives Medicare payment under the Patient Driven Payment Model (PDPM). CMS's technical page posted draft MDS data specifications V3.11.0 on 2026-10-06 for use from 2027-10-01, asking vendors to review them, and the prior final V3.10.2 on 2025-08-19 (both corrected on review, 2026-12-23), and a PDPM grouper V2.5000 with an FY2027 ICD code file (as of 2026-10; [CMS MDS 3.0 Technical Information](https://www.cms.gov/medicare/quality/nursing-home-improvement/minimum-data-set-technical-information)).

### Inferences
- The AI product push and the JD's "Use the team's AI tools to speed up investigation and scripting" go together: expect a question on how you check AI-written SQL.

### Gaps
- No public revenue. Data Operations headcount is not stated. Headquarters address not on the about page (Mississauga from other sources).

## 7. Five questions to ask

1. "What share of the work is implementation imports and what share is escalated fixes, and how is it assigned?" (JD.)
2. "What does the peer review look like for a higher-risk script, and what counts as higher risk?" (JD.)
3. "How does the on-call rotation work: how often, what hours, and what typically pages you?" (JD.)
4. "Which AI tools does the team use for investigation and scripting, and what are the rules for running AI-written SQL?" (JD.)
5. "What is in the library of standard solutions today, and which common requests are you trying to automate?" (JD.)
- Spare: "How do the new AI products, such as Advisor Suite, change the data requests you get?" ([press releases](https://pointclickcare.com/press-releases/)).

## 8. Site topics to study, and topics the site does not have

Study sheet: `site/prepare.html?job=data-analyst` (Data analyst; its "SQL, Excel or data test" round fits), with the database guide `site/interview.html?guide=db`.

More important, in order:
- `sql` (SQL): hand-written SQL from a schema, joins, functions and keys.
- `db-locks` (Locks and transactions): transactions, rollback, blocking during big changes; the database guide covers SQL Server isolation levels.
- `db-change` (Moves, upgrades and table changes): large changes and batches.
- `quality` (Data quality) and `reconcile` (When two numbers disagree): validate before and after.
- `pipes` (Data pipelines: load, schedule, repair): imports for implementations, half-finished loads, idempotent reruns.
- `model` (Data modeling): trace screens to tables in a complex schema.
- `code-read` (Read and repair code you did not write): scripts from teammates, Git or AI tools.
- `explain` (Explain it in plain words) and `advise` (Consulting, scope, and feedback to the product team): the consultant role.
- `reply` (First reply, updates and handover): notes, due dates and updates.
- `health` (Healthcare data and privacy rules): patient data in tickets and logs.
- `tests` (Online tests): a SQL test appears in every database report found.
- `aidata` (Data for AI tools, and AI-written SQL).

Less important:
- `incident` and `postmortem`: shared on-call.
- `db-slow` (Slow queries, plans and indexes), `db-server` (The server under the database).
- `git`, `scripts` (Bash or PowerShell): preferred skills.
- `onboarding` (Onboarding and customer success): implementations.
- `rounds-data`, `stories`, `why`.

Can skip: none. No report shows that a PointClickCare round leaves any of these out.

Missing from the site (grep of `site/data/`, 2026-12-23):
- SQL Server error handling for data fixes: `SET XACT_ABORT`, `TRY...CATCH`, `THROW`, `XACT_STATE()` and `@@TRANCOUNT`. None appears; the database guide's rollback text is not SQL Server specific.
- Backing up rows before a change and auditing it: `SELECT INTO` a holding table, `OUTPUT deleted.* INTO`, before and after counts. None appears.
- Batched large updates and deletes in SQL Server (`TOP (n)` loops, log growth, lock escalation). The site's batch text covers loads, not SQL Server change scripts.
- Skilled nursing and senior living data: residents, census, MDS 3.0 assessments, PDPM billing, long-term and post-acute care. None of "skilled nursing", "PDPM" or "Minimum Data Set" appears.
- SSIS and SSRS: one mention in `interview/bi-topics-3.js`; no topic.

## 9. Risks for this candidate

- Two required screening questions ask how many years you have written SQL in Microsoft SQL Server (less than 3, or 3+) and whether you have changed live production data with SQL scripts; the CV names SQL Server at one employer only (report 157). Answer it the same way in interviews as on the form.
- Production data-fix scripts with transactions, backups and batches are not described in the CV (report 157).
- No healthcare or EHR data experience (report 157).
- Shared on-call rotation (JD).
- A SQL exercise is likely [candidate reports only, older]; no current report says whether it is timed.
- Anonymous reviews mention layoffs in late 2025 and early 2026 [employee reports only].

## Coverage

- Candidate reports counted: Glassdoor about 14 distinct interview reports seen only as search-result summaries (2026: 2; 2025: 2; 2024: 1; 2023: 1; 2017: 1 or 2; 2016: 1; undated: about 6). Of these, 4 are from 2025 or 2026, all for software, co-op or other roles. The Database Analyst reports are all from 2016 to 2017 or undated. Interview Query guides (2) are third-party summaries, not counted as reports. On review (2026-12-23) none of the Glassdoor interview claims could be re-read under the fetch rules, so their dates and details (including the August 2025 director talk and the primary and foreign keys question) are not re-read: blocked; see the review file in `research_notes/Employer cards Onebrief to vCluster review/`.
- Mandarin sources: "PointClickCare 面经" searched once; only English Glassdoor pages came back.
- Not searched or not found: Reddit (searched, nothing), Blind, LeetCode Discuss, Indeed (not searched separately).
- Employer pages read: about, life at PointClickCare, press releases (page 1), board of directors, the posting.
- Other sources: BetaKit, Business Wire, HIT Consultant, LeadingAge, Revelio Labs, Microsoft Learn (three pages), CMS MDS 3.0 technical page.
- Sparse: any 2025 or 2026 report for a database or data operations role; the SQL exercise format; on-call details.
- Missing site topics: SQL Server error handling for data fixes; backing up and auditing changed rows; batched large changes in SQL Server; skilled nursing data (MDS, PDPM); SSIS and SSRS.

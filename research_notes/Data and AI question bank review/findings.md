# Review of the data, analytics and AI question bank work (2026-12-23)

**What was checked.** The work that the session "Question bank audit for data and AI" added to the site on 2026-12-23, summed up in [research/46](../../research/46-question-bank-data-ai-2026-12-23.md): the four interview guides `?guide=analytics`, `?guide=coding`, `?guide=dataeng` and `?guide=aieng`; the quiz items `dai-ex-01` to `dai-ex-12`, `dai-bi-01` to `dai-bi-16` and `ana-py-01` to `ana-py-03`; the chart exercises `ana-m07` and `ana-m08`; the 14 follow-ups and 16 sources it added to the BI guide; the Python and pandas tier on the analyst role; the exercises on the subject `code-puzzle`; and the links from subjects and job families.

**How.** Six reviewers each took one part and tried to prove each claim wrong before accepting it. Every SQL answer was run in PostgreSQL 16.14, SQLite 3.54 and DuckDB 2.0.1 on small made-up tables, with NULL, tie, duplicate and empty cases added. Every Python answer was run in Python 3.14.2, and the pandas code in pandas 3.1.2 and again in 2.2.2, in scratch environments outside the repository. PySpark could not run here (no working Java), so that code keeps its label "checked against the docs, not run". Facts were checked against the vendors' own pages as they stood in December 2026, and the Claude facts against Anthropic's current documentation. The coordinator re-ran a sample of the fixes, checked where the follow-up chains and subjects sit on the study sheets, and opened the pages in a browser with a scratch answer log outside the repository.

**Verdicts.** Correct; Wrong, fixed; Outdated, fixed; Imprecise, fixed; Added (coverage that was missing); Tag changed; Left open (with the reason); Not verifiable. Each row is one claim, or one group of like claims such as the numbers of one worked example.

**Drill numbers.** The page numbers each guide's practice drills from 1. In the six reviewers' tables below, a drill number such as `p14` counts from p0, so it is the drill shown as 15 on the page. The coordinator's brief told the reviewers to count that way, which was a mistake. The research notes now use the page's numbers: see "Drill pointers". The coordinator's own table uses the page's numbers.

## Counts

| Part | Claims | Correct | Wrong | Outdated | Imprecise | Fixed | Added | Tag changed | Left open | Not verifiable |
|---|---|---|---|---|---|---|---|---|---|---|
| SQL in the coding guide | 166 | 126 | 2 | 1 | 29 | 32 | 5 | 1 | 2 | 0 |
| Python, pandas and puzzles in the coding guide | 162 | 115 | 6 | 15 | 20 | 41 | 3 | 0 | 0 | 3 |
| Statistics, tests and cases (analytics guide) | 146 | 95 | 7 | 5 | 28 | 40 | 3 | 2 | 5 | 1 |
| Data engineering guide | 140 | 111 | 3 | 6 | 10 | 19 | 6 | 0 | 3 | 1 |
| Applied AI engineering guide | 128 | 79 | 4 | 9 | 20 | 33 | 3 | 7 | 6 | 0 |
| Excel, Power BI and Tableau items | 64 | 46 | 0 | 6 | 5 | 11 | 4 | 0 | 3 | 0 |
| Coordinator: placement, counts, spot checks | 37 | 22 | 2 | 0 | 4 | 6 | 7 | 1 | 1 | 0 |
| **Total** | **843** | **594** | **24** | **42** | **116** | **182** | **31** | **11** | **20** | **5** |

"Fixed" is Wrong, Outdated and Imprecise together: every one of them was fixed. A row can group several numbers from one worked example; every number in such a row was recomputed. The drill pointers in the research notes were checked separately (see "Drill pointers").

Of the 20 left open, the coordinator closed 5 afterwards: the posting count in the coding guide's footer, the coding guide's source count in research/46, the stale drill pointer for SQL-015 in coverage-sql.md, the research/46 line about "fixed rules", and the dated drill and source counts in site-changes-2026-12-23.md. The other 15 keep their reasons in the tables, and the ones for the owner or for other sessions are in [research/46, section 11](../../research/46-question-bank-data-ai-2026-12-23.md#11-review-2026-12-23).

## Coordinator: placement, counts and spot checks

The coordinator's rows check what the audit left and where it sits on the site, and re-run a sample of the reviewers' riskiest fixes. The first rows check research/46 as the audit left it; its section 5 now gives the counts after the review. Drill numbers in this table are the page's numbers.

| Claim | Where | Source | Verdict | Fix |
|---|---|---|---|---|
| The four guides have 152 topics: analytics 41, coding 38, dataeng 34, aieng 39 | research/46-question-bank-data-ai-2026-12-23.md:196-202 | counted by loading site/data in Node | Correct | |
| They have 256 drills: 63, 87, 54, 52 | research/46:196-202 | counted | Correct | |
| They cite 515 sources: 87, 157, 133, 138 | research/46:196-202 | counted | Correct | |
| Topic tags: 95 More important, 57 Less important, 0 Can skip (19/22, 24/14, 24/10, 28/11) | research/46:237-243 | counted | Correct | |
| Drill tags: More 24, 37, 41, 43; Less 39, 50, 13, 9 | research/46:244 | counted | Correct | |
| Every topic has a chain of 2 to 4 follow-ups | research/46:204 | counted: 13 topics have 2, 62 have 3, 77 have 4 | Correct | |
| Every model answer is 75 to 225 words | research/46:204 | counted: 97 to 204 words | Correct | |
| Excel quiz: 7 items More important for analyst, all 12 Less for bi-ae | research/46:245 | site/data/q/excel.js imp fields | Correct | True for the 12 items checked; the BI reviewer then added dai-ex-13 (More for analyst) and dai-ex-14 (Less), so research/46 now says 8 of 14 |
| BI quiz: 6 items More important for bi-ae, all 16 Less for analyst | research/46:246 | site/data/q/bi.js imp fields | Correct | |
| Python quiz ana-py-01 to 03 and exercises ana-m07, ana-m08: Less important for analyst | research/46:247 | imp fields | Correct | |
| All 152 follow-up chains sit in the Read part of a subject page, none under "More, if there is time" | site/data/subjects.js (read fields) | every new topic is in exactly one subject's read field; subject.html draws read items in Read with the "What they ask next" table open | Correct | |
| More important chains are easy to find from the study sheets of roles analyst, bi-ae and data-ai | site/data/paths.js | every subject that holds a More important new topic is on at least one sheet of those roles; 13 of them are on a sheet as More important | Correct | |
| The study sheet minutes count the chains | tools/subject-picks.js weigh() | a More important topic counts all its words but "Go deeper", chains included; picks.js was up to date | Correct | |
| "Only More important" hides the Less important topics on a subject page | site/subject.html?id=stats | clicked in the browser pane: 8 More shown, 9 Less hidden | Correct | |
| SQL-071 (data-ai): DELETE, TRUNCATE and DROP only in support items | site/data/q/databases.js db-59 | research_notes/Data AI interview question bank/coverage-sql.md:462 | Added | db-59 now has role data-ai, tagged Less important (one Visa big data engineer row) |
| SQL-071 (data-ai): index basics only in support items | site/data/t/databases.js db-index | coverage-sql.md:462 | Added | term card db-index now has role data-ai, Less important |
| SQL-079 (analyst): the time zone SQL is only in sol-sql-07 and bi#p46 (drill 47 on the page) | site/data/q/sql.js sol-sql-07 | coverage-sql.md:463; answer run in PostgreSQL 16 (date_trunc with a zone) | Added | sol-sql-07 now has role analyst, Less important (one eBay screen row) |
| SQL-081 (analyst): first cancellation never followed by a return is worked best in dai-sql-s07 | site/data/scen/sql.js dai-sql-s07 | coverage-sql.md:464; model answer run in SQLite 3.54, gives the stated 50.0 and 75.0 | Added | dai-sql-s07 now has role analyst, Less important |
| BI-090 and BI-091 lack bi-ae: their best items are analytics#ba-leaders and analytics#ba-push | site/data/interview/analytics-sources.js:18 | coverage-bi-ba.md:802, 837, 838 | Added | the analytics guide now lists role bi-ae, so it shows in the bi-ae guide row on interview.html |
| DE-043 (data-ai): the metric definition checklist is only in bi#semantic and ae-des-02 | site/data/scen/bi-ae.js ae-des-02 | coverage-data-engineering.md:399 | Added | ae-des-02 now has role data-ai, Less important |
| DE-067 (data-ai): dashboard charts only in bi#dashboard and ae-des-03 | site/data/scen/bi-ae.js ae-des-03 | coverage-data-engineering.md:400 | Added | ae-des-03 now has role data-ai, Less important |
| "Python is required in only 3 of 13 analyst postings" (the analyst Python tier is Less important) | site/roles/analyst.js:118; research/46:229 | job-postings-depth.md:150 (named in 6 of 13, required in 3: 035, 077, 087); python-coding.md:227 (the 2 analyst rows are online tests) | Correct | Left at Less important: postings name it, but no live analyst Python round was reported |
| The ai-eng "Design an AI system" sheet listed the subject aicost (it holds the streaming chatbot, storage and cost chains aieng#d-stream, d-store, d-cost, all More important) as Less important | site/data/paths.js:301 | research_notes/Data AI interview question bank/ai-llm.md:167 (LLM system design in 9 of 26 candidate reports, RAG in 8, evals in 8; RAG and evals are More on this sheet) | Tag changed | aicost moved to More important on the ai-eng design round, with that reason; the tech round keeps it Less, with its BJAK note |
| "About 25 subjects gained links to the new guide topics" | research/46-question-bank-data-ai-2026-12-23.md:228; research_notes/Data AI interview question bank/site-changes-2026-12-23.md:39 | counted in site/data/subjects.js at the end of the review: 31 subjects link the four guides; 28 existed when the session began (git 22e85f2~1), plus ai-biz and two subjects other sessions added that day (oa-gov, program-sense) | Imprecise, fixed | Both files now give the count of 31 and how it splits |
| New review lists link the guides from the rounds of 6 job families: analytics-eng, data-analyst, data-eng, data-sci, ai-eng and swe | research/46:228 | site/data/paths.js review fields | Correct | |
| Subject `credit` is Less, with no reason, on the data scientist case round, though its topic analytics#c-card is More for Capital One | site/data/paths.js:281 (data-sci, case) | stats-cases.md:48, 144-147 (ST-025, ST-121 to ST-124: all Capital One data scientist rows) | Imprecise, fixed | Kept Less, with the reason "More important for Capital One and other card lenders: all 5 card portfolio cases ... come from Capital One data scientist rounds" |
| SQL reviewer fixes re-run by the coordinator: share of month (`1.0 *`), `COUNT(DISTINCT) OVER`, `DISTINCT ON`, MERGE with a duplicated source key | coding#dates next 1, coding#dates breaks 2, coding#latest, coding#latest breaks 2 | run in PostgreSQL 16.14, SQLite 3.54, DuckDB 2.0.1 | Correct | PG and SQLite give 0 without 1.0 and reject DISTINCT in a window, DuckDB allows it; DuckDB DISTINCT ON keeps loan 4; PG MERGE fails only for a key already in the target |
| After the analytics review moved ba-leaders and ba-push to More, the subjects that hold them (`leader`, `pm-people`) were Less or absent on the analyst-side sheets | site/data/paths.js (data-analyst final, analytics-eng final, bizops manager and final) | postings 041, 087, 196 (manage multiple priorities), 050, 087, 196 (explain findings to leaders), 164 (executive summaries, negotiating priorities), read in career-data/jds; rows BI-090, BI-091, BI-120, BI-124, BI-125, BI-144, BI-149 | Imprecise, fixed | `leader` More with a reason on the data-analyst and bizops final rounds, Less with a reason on analytics-eng; `pm-people` Less with a reason naming the More topic (it is 20 minutes of mostly program questions) |
| Analytics reviewer fixes re-run by the coordinator: chi-square with and without continuity correction, churn payback, regression standard error | analytics#ab-defend, analytics#c-churn, analytics#st-regression | SciPy 1.18.1 and a closed-form check | Correct | p 0.0535 with correction, 0.0495 without (z 1.964); $91.93 by month 12, paid back in month 18; SE 0.13 gives R-squared about 0.038, SE 0.30 about 0.010 |
| "39 US job postings read the same week" | site/data/interview/coding-sources.js:33 footer | research_notes/Data AI interview question bank/job-postings-depth.md:3 (44 postings, each read in full on 2026-12-23) | Wrong, fixed | "44 saved job postings read in full the same day" |
| Meta's data engineer screen: "5 questions in about 25 minutes" | research_notes/Data AI interview question bank/sql.md:245 | https://www.aced.io/guides/meta-data-engineer-interview ("60 minutes in CoderPad", five questions in each half, three correct in each half) | Imprecise, fixed | Two halves of 5 SQL and 5 Python questions, about 25 minutes each, as research/46:300 already says |
| Dataeng reviewer facts re-checked by the coordinator: ZooKeeper gone in Kafka 4.0; share groups production ready in 4.2; KIP-848 GA with consumer opt-in; Snowflake Kafka connector v4 uses only Snowpipe Streaming and is the one recommended | dataeng#kafka next 5, dataeng#sfchange more 5 (dataeng-topics-3.js:71) | Apache Kafka 4.0.0 post (2025-03-18) and 4.2.0 post (2026-02-17); docs.snowflake.com user-guide/kafka-connector/migrate-v3-to-v4 ("Snowpipe Streaming only") and kafka-connector-overview ("Use ... (v4) for all new implementations") | Correct | |
| Drill numbers: the coordinator's brief told reviewers to count drills from p0, but the page numbers them from 1 (site/interview.js:219), so pointers the reviewers wrote into notes were one too low, and pointers written earlier in the day were already stale | research/46 and the coverage notes (about 139 pointers) | node load of each guide's G.practice; for example DE-004 pointed at "three days in a row" instead of drill 41 on cumulative snapshots | Wrong, fixed | A helper rechecked every pointer against the drill each line means; see "Drill pointers" below. In the reviewers' tables below, drill numbers still count from p0 |
| "Exponent" still names the prep site in the data engineering bank | research_notes/Data AI interview question bank/data-engineering.md:125, 131, 139 | site/data/sites.js:12 ("Aced, formerly Exponent"); the links already go to aced.io | Imprecise, fixed after the review | Old name of the same vendor. All 15 mentions now say Aced, and the first one says it was formerly called Exponent; the links are unchanged. See "Fixes after the review" |
| AI reviewer's Claude sampling fix: API version 2026-10-21 takes no temperature, top_p or top_k; on 2023-06-01, Claude 4.7 and later take only temperature 1 and top_p 0.99, and never both | aieng#b-sampling; the same rule in follow-ups of aieng#e-halluc and aieng#d-stream and in drill 11 on the page | https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration (Sampling parameters table) and https://platform.claude.com/docs/en/api/migration-2026-10-21 ("returns a 400 error, even at the parameter's default value") | Correct | |
| AI reviewer's additions: the EEOC vote of 2026-12-08 to rescind the four-fifths rule, effective 30 days after publication; NIST's draft SI RMF 2.0 of 2026-12-09, comments until 2027-02-08 | aieng#ps-govern, aieng drill 40 on the page, aieng-sources.js eeoc_ugesp and nist_page | eeoc.gov press release 12-08-2026 ("voted 2-1 to approve a final rule rescinding the selection standards"; recordkeeping kept); nist.gov/itl/ai-risk-management-framework | Correct | The rule rescinds the selection standards, not the recordkeeping parts |
| AI reviewer's MCP facts: 2026-07-28 is the current version; no initialize handshake or sessions; version and capabilities in each request; `server/discover`; roots, sampling and logging deprecated, removal no earlier than 2027-07-28 | aieng#a-frame more 3 and 4 (aieng-topics-1.js:112-113) | modelcontextprotocol.io specification/versioning ("The current protocol version is 2026-07-28"), 2026-07-28/changelog and 2026-07-28/deprecated ("Earliest removal") | Correct | |

## Drill pointers

**How it was checked.** The page numbers drills from 1: drill N is `G.practice[N-1]`, shown as "N." with the anchors `#q-N` and `#a-N` (`site/interview.js`). Each pointer was loaded against the current practice files in `site/data/interview/` (analytics 64 drills, coding 88, dataeng 56, aieng 52, bi 49, db 51) and read against the bank row or sentence it supports. The first coverage passes used the 0-based labels of the inventory (`IP analytics#p0` and so on), and this afternoon's reviewers counted from 0 too, so nearly every pointer was one too low. Only numbers were changed, with the Edit tool, one small edit at a time.

**Scope.** The seven files in the brief, plus (as the coordinator asked) the `bi#` and `db#` pointers in them, plus the drill numbers in `coverage-ai-llm.md`. `research/46` is `research/46-question-bank-data-ai-2026-12-23.md`; the other files are in `research_notes/Data AI interview question bank/`.

**Line numbers** are as of writing. The coordinator is editing research/46, so its lines after 199 have moved since my edits: my lines 215, 252, 254, 262, 303 and 374 are now 217, 254, 256, 266, 307 and 378. Rows marked "new text by coordinator" are pointers written after my pass; I checked them and changed nothing.

**Notation.** `x#pN -> pM` means the number was changed from N to M. "(plain)" marks a drill number written without the guide prefix, where the sentence makes the guide clear.

| Pointer | File:line | Row | Drill it names now (page number and first words) | Verdict |
|---|---|---|---|---|
| `analytics p18 -> p19` | research/46:124 | Topic 1, business cases | p19: A gym has 2,000 members at $40 a month, with... | Off by one (fixed) |
| `analytics p22 -> p23` | research/46:124 | Topic 1, business cases | p23: A $2 million machine lasts 5 years. What mus... | Off by one (fixed) |
| `analytics p56 -> p57` | research/46:124 | Topic 1, business cases | p57: Riders pay $20 a trip, the platform keeps 20... | Off by one (fixed) |
| `analytics p60 -> p61` | research/46:124 | Topic 1, business cases | p61: A park has 20,000 season pass holders who vi... | Off by one (fixed) |
| `analytics p63 -> p64` | research/46:124 | Topic 1, business cases | p64: A database bug skips a $2 admin fee on 3% of... | Off by one (fixed) |
| `coding p40 -> p41` | research/46:127 | Topic 2, AI-assisted coding (PY-079) | p41: A corridor a.S.A.E: you start at S, the key... | Off by one (fixed) |
| `coding p87 -> p88` | research/46:127 | Topic 2, AI-assisted coding (PY-079) | p88: Stored names: data.csv, sales.csv, notes.txt... | Off by one (fixed) |
| `coding p87 -> p88` | research/46:127 | Topic 2, AI-assisted coding (PY-079) | p88: Stored names: data.csv, sales.csv, notes.txt... | Off by one (fixed) |
| `coding p66 -> p67` | research/46:128 | Topic 2, AI-assisted coding | p67: A robot at (1, 0) faces north on a 5 by 5 gr... | Off by one (fixed) |
| `coding p69 -> p70` | research/46:128 | Topic 2, AI-assisted coding | p70: Owners by path prefix: everything lead; api/... | Off by one (fixed) |
| `coding p72 -> p73` | research/46:128 | Topic 2, AI-assisted coding | p73: Tasks: build needs fetch, test needs build,... | Off by one (fixed) |
| `coding p74 -> p75` | research/46:128 | Topic 2, AI-assisted coding | p75: Hand A is AS, AD, KC, KD and one unknown car... | Off by one (fixed) |
| `coding p0 -> p1` | research/46:138 | Topic 4, SQL joins | p1: Table a has keys 1, 1, 2 and NULL; table b h... | Off by one (fixed) |
| `coding p1 -> p2` | research/46:138 | Topic 4, SQL joins | p2: On the same tables, a left join gives 5 rows... | Off by one (fixed) |
| `coding p5 -> p6` | research/46:138 | Topic 4, SQL joins | p6: In a left join, the condition b.status = 'pa... | Off by one (fixed) |
| `coding p43 -> p44` | research/46:146 | Topic 6, practical builds | p44: The limit is 2 requests per 10 seconds. Requ... | Off by one (fixed) |
| `coding p54 -> p55` | research/46:146 | Topic 6, practical builds | p55: In an async generator that streams to a clie... | Off by one (fixed) |
| `coding p65 -> p66` | research/46:146 | Topic 6, practical builds | p66: A refund call times out, and the client retr... | Off by one (fixed) |
| `coding p76 -> p77` | research/46:146 | Topic 6, practical builds | p77: A job service has 2 workers and a 0.35-secon... | Off by one (fixed) |
| `aieng p20 (plain)` | research/46:150 | Topic 7, agents (AI-034) | p20: When would you use MCP instead of plain func... | Correct |
| `coding p15 -> p16` | research/46:154 | Topic 8 (SQL-042) | p16: Find customers who used all three payment ty... | Off by one (fixed) |
| `aieng p24 (plain)` | research/46:158 | Topic 9, RAG (AI-067) | p24: Keyword search returns D1, D2, D3. Vector se... | Correct |
| `aieng p45 (plain)` | research/46:171 | Topic 11, LLM design (AI-016) | p45: Plan the rate limits for 50 app servers that... | Correct |
| `aieng p46 (plain)` | research/46:171 | Topic 11, LLM design (AI-016) | p46: A stream breaks after 300 tokens of a 600-to... | Correct |
| `analytics p39 -> p40` | research/46:175 | Topic 12, statistics | p40: Describe ARIMA and a random forest in two or... | Off by one (fixed) |
| `analytics p40 -> p41` | research/46:175 | Topic 12, statistics | p41: What is the derivative of x to the power x? | Off by one (fixed) |
| `analytics p54 -> p55` | research/46:175 | Topic 12, statistics | p55: A function rises for x below -1 and above 1,... | Off by one (fixed) |
| `coding p87 -> p88` | research/46:186 | Topic 15, algorithms (PY-079) | p88: Stored names: data.csv, sales.csv, notes.txt... | Off by one (fixed) |
| `coding p10 -> p11` | research/46:187 | Topic 15, algorithms | p11: Write the Gray code for 2 bits as numbers. | Off by one (fixed) |
| `coding p11 -> p12` | research/46:187 | Topic 15, algorithms | p12: What do 13 & 1, 13 >> 1, 13 & (13 - 1) and (... | Off by one (fixed) |
| `coding p40 -> p41` | research/46:187 | Topic 15, algorithms | p41: A corridor a.S.A.E: you start at S, the key... | Off by one (fixed) |
| `coding p44 -> p45` | research/46:187 | Topic 15, algorithms | p45: List every way to split 'aab' into palindrom... | Off by one (fixed) |
| `coding p47 -> p48` | research/46:187 | Topic 15, algorithms | p48: Every number appears twice except one: 4, 1,... | Off by one (fixed) |
| `coding p48 -> p49` | research/46:187 | Topic 15, algorithms | p49: Search a matrix whose sorted rows continue o... | Off by one (fixed) |
| `coding p53 -> p54` | research/46:187 | Topic 15, algorithms | p54: What does @functools.cache do, and what happ... | Off by one (fixed) |
| `coding p56 -> p57` | research/46:187 | Topic 15, algorithms | p57: Hubs 0 to 9 sit on a ring, each linked to it... | Off by one (fixed) |
| `coding p75 -> p76` | research/46:187 | Topic 15, algorithms | p76: Code the true fewest transfers for balances... | Off by one (fixed) |
| `coding p87 -> p88` | research/46:187 | Topic 15, algorithms | p88: Stored names: data.csv, sales.csv, notes.txt... | Off by one (fixed) |
| `analytics#p64` | research/46:204 | Section 5 intro (new text by coordinator) | p64: A database bug skips a $2 admin fee on 3% of... | Correct |
| `coding#p88` | research/46:204 | Section 5 intro (new text by coordinator) | p88: Stored names: data.csv, sales.csv, notes.txt... | Correct |
| `dataeng#p55` | research/46:204 | Section 5 intro (new text by coordinator) | p55: In plain Python, count ride requests in each... | Correct |
| `dataeng#p56` | research/46:204 | Section 5 intro (new text by coordinator) | p56: Which indexes does a type 2 customer dimensi... | Correct |
| `dataeng p54 -> p55` | research/46:217 | Section 5, drills added to dataeng | p55: In plain Python, count ride requests in each... | Off by one (fixed) |
| `dataeng p55 -> p56` | research/46:217 | Section 5, drills added to dataeng | p56: Which indexes does a type 2 customer dimensi... | Off by one (fixed) |
| `analytics p63 -> p64` | research/46:254 | Section 6, analytics review | p64: A database bug skips a $2 admin fee on 3% of... | Off by one (fixed) |
| `dataeng p54 -> p55` | research/46:256 | Section 6, dataeng review | p55: In plain Python, count ride requests in each... | Off by one (fixed) |
| `dataeng p55 -> p56` | research/46:256 | Section 6, dataeng review | p56: Which indexes does a type 2 customer dimensi... | Off by one (fixed) |
| `coding p88 (plain)` | research/46:258 | Section 6, coding review (new text by coordinator) | p88: Stored names: data.csv, sales.csv, notes.txt... | Correct |
| `aieng p15 (plain)` | research/46:266 | Section 6, aieng review | p15: Enabled users 400, active users 140. What is... | Correct |
| `aieng p20 (plain)` | research/46:266 | Section 6, aieng review | p20: When would you use MCP instead of plain func... | Correct |
| `aieng p26 (plain)` | research/46:266 | Section 6, aieng review | p26: Your judge model prefers the first of two an... | Correct |
| `aieng#p48` | research/46:307 | Section 7 (AI-015) | p48: A take-home: a speech-to-text tool transcrib... | Correct |
| `coding#p87 -> p88` | research/46:378 | Section 9 (PY-079) | p88: Stored names: data.csv, sales.csv, notes.txt... | Off by one (fixed) |
| `aieng#p15` | research/46:474 | Section 11, tags changed (new text by coordinator) | p15: Enabled users 400, active users 140. What is... | Correct |
| `aieng p20 (plain)` | research/46:474 | Section 11, tags changed (new text by coordinator) | p20: When would you use MCP instead of plain func... | Correct |
| `aieng p26 (plain)` | research/46:474 | Section 11, tags changed (new text by coordinator) | p26: Your judge model prefers the first of two an... | Correct |
| `aieng p22 (plain)` | research/46:484 | Section 11, aieng r-fresh (new text by coordinator) | p22: Your RAG bot quotes a 2023 policy that a 202... | Correct |
| `coding#p0 -> p1` | coverage-python-coding.md:453 | Section 5 intro: the 49 drills | p1: Table a has keys 1, 1, 2 and NULL; table b h... | Off by one (fixed) |
| `coding#p48 -> p49` | coverage-python-coding.md:453 | Section 5 intro: the 49 drills | p49: Search a matrix whose sorted rows continue o... | Off by one (fixed) |
| `coding#p43 -> p44` | coverage-python-coding.md:464 | PY-005 | p44: The limit is 2 requests per 10 seconds. Requ... | Off by one (fixed) |
| `coding#p34 -> p35` | coverage-python-coding.md:468 | PY-011 | p35: Find the nearest of 3 known points for each... | Off by one (fixed) |
| `coding#p35 -> p36` | coverage-python-coding.md:468 | PY-011 | p36: A 3-point moving average of 1, 2, 3, 4, 5 in... | Off by one (fixed) |
| `coding#p10 -> p11` | coverage-python-coding.md:470 | PY-021 | p11: Write the Gray code for 2 bits as numbers. | Off by one (fixed) |
| `coding#p11 -> p12` | coverage-python-coding.md:470 | PY-021 | p12: What do 13 & 1, 13 >> 1, 13 & (13 - 1) and (... | Off by one (fixed) |
| `coding#p47 -> p48` | coverage-python-coding.md:470 | PY-021 | p48: Every number appears twice except one: 4, 1,... | Off by one (fixed) |
| `coding#p44 -> p45` | coverage-python-coding.md:471 | PY-022 | p45: List every way to split 'aab' into palindrom... | Off by one (fixed) |
| `coding#p30 -> p31` | coverage-python-coding.md:473 | PY-024 | p31: Meetings run 0 to 30, 5 to 10 and 15 to 20.... | Off by one (fixed) |
| `coding#p48 -> p49` | coverage-python-coding.md:474 | PY-025 | p49: Search a matrix whose sorted rows continue o... | Off by one (fixed) |
| `coding#p33 -> p34` | coverage-python-coding.md:482 | PY-049 | p34: Flatten a list nested to any depth, such as... | Off by one (fixed) |
| `coding#p4 -> p5` | coverage-python-coding.md:483 | PY-051 | p5: Table a has keys 1 and 4, and table b has 1... | Off by one (fixed) |
| `coding#p17 -> p18` | coverage-python-coding.md:484 | PY-052 | p18: Return each customer's latest loan, where tw... | Off by one (fixed) |
| `coding#p36 -> p37` | coverage-python-coding.md:487 | PY-056 | p37: pandas: orders.merge(customers, on='customer... | Off by one (fixed) |
| `coding#p37 -> p38` | coverage-python-coding.md:487 | PY-056 | p38: pandas: why did the order with no segment va... | Off by one (fixed) |
| `coding#p27 -> p28` | coverage-python-coding.md:488 | PY-062 | p28: The largest sum of 2 numbers in a row in -5,... | Off by one (fixed) |
| `coding#p31 -> p32` | coverage-python-coding.md:491 | PY-068 | p32: An LRU cache with capacity 2: put 1, put 2,... | Off by one (fixed) |
| `coding#p42 -> p43` | coverage-python-coding.md:491 | PY-068 | p43: In an LRU cache built from a dict and a doub... | Off by one (fixed) |
| `coding#p39 -> p40` | coverage-python-coding.md:492 | PY-069 | p40: Tasks A, A, A, A, A, B, B, C, D with a coold... | Off by one (fixed) |
| `coding#p41 -> p42` | coverage-python-coding.md:493 | PY-070 | p42: Balances are +4, +3, -3, -2 and -2. How many... | Off by one (fixed) |
| `coding#p28 -> p29` | coverage-python-coding.md:495 | PY-073 | p29: Container with most water for heights 1, 8,... | Off by one (fixed) |
| `coding#p40 -> p41` | coverage-python-coding.md:496 | PY-080 | p41: A corridor a.S.A.E: you start at S, the key... | Off by one (fixed) |
| `coding#p34 -> p35` | coverage-python-coding.md:566 | PY-011 | p35: Find the nearest of 3 known points for each... | Off by one (fixed) |
| `coding p49 -> p50` | coverage-python-coding.md:584 | Section 6 intro: drills added | p50: Does COUNT(1) ever give a different number f... | Off by one (fixed) |
| `coding p76 -> p77` | coverage-python-coding.md:584 | Section 6 intro: drills added | p77: A job service has 2 workers and a 0.35-secon... | Off by one (fixed) |
| `coding#p70 -> p71` | coverage-python-coding.md:605 | PY-011 | p71: Write "nearest of 3 known points" as one lin... | Off by one (fixed) |
| `coding#p34 -> p35` | coverage-python-coding.md:605 | PY-011 | p35: Find the nearest of 3 known points for each... | Off by one (fixed) |
| `coding#p76 -> p77` | coverage-python-coding.md:606 | PY-012 | p77: A job service has 2 workers and a 0.35-secon... | Off by one (fixed) |
| `coding#p65 -> p66` | coverage-python-coding.md:607 | PY-014 | p66: A refund call times out, and the client retr... | Off by one (fixed) |
| `coding#p64 -> p65` | coverage-python-coding.md:608 | PY-015 | p65: A card type allows 16 digits that start with... | Off by one (fixed) |
| `coding#p53 -> p54` | coverage-python-coding.md:609 | PY-027 | p54: What does @functools.cache do, and what happ... | Off by one (fixed) |
| `coding#p65 -> p66` | coverage-python-coding.md:611 | PY-029 | p66: A refund call times out, and the client retr... | Off by one (fixed) |
| `coding#p71 -> p72` | coverage-python-coding.md:616 | PY-055 | p72: A Parquet file has 8 rows in row groups of 5... | Off by one (fixed) |
| `coding#p63 -> p64` | coverage-python-coding.md:618 | PY-059 | p64: Events: b1 checkout, b2 return, b1 return, b... | Off by one (fixed) |
| `coding#p61 -> p62` | coverage-python-coding.md:618 | PY-059 | p62: You flag returns whose previous event for th... | Off by one (fixed) |
| `coding#p52 -> p53` | coverage-python-coding.md:619 | PY-060 | p53: A child class has its own __init__ and never... | Off by one (fixed) |
| `coding#p66 -> p67` | coverage-python-coding.md:621 | PY-064 | p67: A robot at (1, 0) faces north on a 5 by 5 gr... | Off by one (fixed) |
| `coding#p75 -> p76` | coverage-python-coding.md:623 | PY-070 | p76: Code the true fewest transfers for balances... | Off by one (fixed) |
| `coding#p41 -> p42` | coverage-python-coding.md:623 | PY-070 | p42: Balances are +4, +3, -3, -2 and -2. How many... | Off by one (fixed) |
| `coding#p56 -> p57` | coverage-python-coding.md:625 | PY-075 | p57: Hubs 0 to 9 sit on a ring, each linked to it... | Off by one (fixed) |
| `coding#p69 -> p70` | coverage-python-coding.md:626 | PY-076 | p70: Owners by path prefix: everything lead; api/... | Off by one (fixed) |
| `coding#p72 -> p73` | coverage-python-coding.md:628 | PY-078 | p73: Tasks: build needs fetch, test needs build,... | Off by one (fixed) |
| `coding#p40 -> p41` | coverage-python-coding.md:629 | PY-079 | p41: A corridor a.S.A.E: you start at S, the key... | Off by one (fixed) |
| `coding#p87 -> p88` | coverage-python-coding.md:629 | PY-079 | p88: Stored names: data.csv, sales.csv, notes.txt... | Off by one (fixed) |
| `coding#p55 -> p56` | coverage-python-coding.md:631 | PY-083 | p56: Get the SHA-256 checksum of a 2 GB file with... | Off by one (fixed) |
| `coding#p67 -> p68` | coverage-python-coding.md:632 | PY-084 | p68: Log lines: 0 user 4 login ok; 1 payment fail... | Off by one (fixed) |
| `coding#p68 -> p69` | coverage-python-coding.md:633 | PY-085 | p69: A courier earns $20 an hour until 14:00, the... | Off by one (fixed) |
| `coding#p68 -> p69` | coverage-python-coding.md:634 | PY-086 | p69: A courier earns $20 an hour until 14:00, the... | Off by one (fixed) |
| `coding#p73 -> p74` | coverage-python-coding.md:635 | PY-087 | p74: crm-1 has the email Ana@Example.com; shop-7... | Off by one (fixed) |
| `coding#p74 -> p75` | coverage-python-coding.md:636 | PY-088 | p75: Hand A is AS, AD, KC, KD and one unknown car... | Off by one (fixed) |
| `coding#p57 -> p58` | coverage-python-coding.md:638 | PY-092 | p58: You add a progress field to a job's response... | Off by one (fixed) |
| `coding#p54 -> p55` | coverage-python-coding.md:640 | PY-094 | p55: In an async generator that streams to a clie... | Off by one (fixed) |
| `coding p56 -> p57` | coverage-python-coding.md:647 | PY-075 | p57: Hubs 0 to 9 sit on a ring, each linked to it... | Off by one (fixed) |
| `coding#p40 -> p41` | coverage-python-coding.md:657 | PY-079 | p41: A corridor a.S.A.E: you start at S, the key... | Off by one (fixed) |
| `coding#p55 -> p56` | coverage-python-coding.md:669 | PY-083 | p56: Get the SHA-256 checksum of a 2 GB file with... | Off by one (fixed) |
| `coding p71 -> p72` | coverage-python-coding.md:673 | Section 6 checks (PY-055) | p72: A Parquet file has 8 rows in row groups of 5... | Off by one (fixed) |
| `coding#p87 -> p88` | coverage-python-coding.md:681 | PY-079 | p88: Stored names: data.csv, sales.csv, notes.txt... | Off by one (fixed) |
| `bi#p47` | coverage-sql.md:13 | Notation note at the top | p47: Your daily totals differ from another team,... (by the inventory count it meant the max(day) drill, now p48) | Left open |
| `db#p27 -> p28` | coverage-sql.md:29 | SQL-010 | p28: ROW_NUMBER, RANK, DENSE_RANK: which one give... | Off by one (fixed) |
| `db#p27 -> p28` | coverage-sql.md:29 | SQL-010 | p28: ROW_NUMBER, RANK, DENSE_RANK: which one give... | Off by one (fixed) |
| `bi#p6 -> p7` | coverage-sql.md:52 | SQL-033 | p7: Can you add up twelve months of active users... | Off by one (fixed) |
| `bi#p47 -> p48` | coverage-sql.md:70 | SQL-051 | p48: WHERE event_date = (SELECT max(day) FROM job... | Off by one (fixed) |
| `db#p26 -> p27` | coverage-sql.md:82 | SQL-063 | p27: Write a query for emails that appear more th... | Off by one (fixed) |
| `db#p27 -> p28` | coverage-sql.md:85 | SQL-066 | p28: ROW_NUMBER, RANK, DENSE_RANK: which one give... | Off by one (fixed) |
| `db#p27 -> p28` | coverage-sql.md:85 | SQL-066 | p28: ROW_NUMBER, RANK, DENSE_RANK: which one give... | Off by one (fixed) |
| `db#p0 -> p1` | coverage-sql.md:90 | SQL-071 | p1: What is an index, in one sentence? | Off by one (fixed) |
| `bi#p47 -> p48` | coverage-sql.md:97 | SQL-078 | p48: WHERE event_date = (SELECT max(day) FROM job... | Off by one (fixed) |
| `bi#p47 -> p48` | coverage-sql.md:97 | SQL-078 | p48: WHERE event_date = (SELECT max(day) FROM job... | Off by one (fixed) |
| `bi#p47 -> p48` | coverage-sql.md:97 | SQL-078 | p48: WHERE event_date = (SELECT max(day) FROM job... | Off by one (fixed) |
| `bi#p46 -> p47` | coverage-sql.md:98 | SQL-079 | p47: Your daily totals differ from another team,... | Off by one (fixed) |
| `bi#p46 -> p47` | coverage-sql.md:98 | SQL-079 | p47: Your daily totals differ from another team,... | Off by one (fixed) |
| `db#p27 -> p28` | coverage-sql.md:257 | Gap 7, sql-window-rank (SQL-010, SQL-066) | p28: ROW_NUMBER, RANK, DENSE_RANK: which one give... | Off by one (fixed) |
| `coding#p15` | coverage-sql.md:405 | Section 5 note on notation | p15: Which HTTP responses should a client retry? | Correct |
| `coding#p5 -> p6` | coverage-sql.md:412 | SQL-004 | p6: In a left join, the condition b.status = 'pa... | Off by one (fixed) |
| `coding#p16 -> p17` | coverage-sql.md:414 | SQL-010 | p17: Return the third highest salary, or NULL if... | Off by one (fixed) |
| `coding#p19 -> p20` | coverage-sql.md:416 | SQL-015 | p20: A user logged in on 1, 2, 2 and 3 December.... | Off by one (fixed) |
| `dataeng#p33 -> p40` | coverage-sql.md:416 | SQL-015 | p40: Find users who logged in on three days in a... | Stale (fixed) |
| `coding#p18 -> p19` | coverage-sql.md:420 | SQL-033 | p19: Why can't you write COUNT(DISTINCT user_id)... | Off by one (fixed) |
| `dataeng#p4 -> p5` | coverage-sql.md:420 | SQL-033 | p5: Daily active users were 2, 2 and 2. Is the t... | Off by one (fixed) |
| `coding#p25 -> p26` | coverage-sql.md:421 | SQL-035 | p26: In PostgreSQL, a CTE is used twice in one qu... | Off by one (fixed) |
| `coding#p15 -> p16` | coverage-sql.md:425 | SQL-042 | p16: Find customers who used all three payment ty... | Off by one (fixed) |
| `coding#p24 -> p25` | coverage-sql.md:428 | SQL-053 | p25: A table's columns are qty, then store_id. IN... | Off by one (fixed) |
| `coding#p20 -> p21` | coverage-sql.md:429 | SQL-054 | p21: In PostgreSQL, pull the host out of 'HTTP://... | Off by one (fixed) |
| `coding#p21 -> p22` | coverage-sql.md:430 | SQL-055 | p22: Turn 'plan=pro/seats=3' into rows of key and... | Off by one (fixed) |
| `coding#p6 -> p7` | coverage-sql.md:430 | SQL-055 | p7: In PostgreSQL, what do split_part('a/b/c', '... | Off by one (fixed) |
| `coding#p22 -> p23` | coverage-sql.md:436 | SQL-073 | p23: Stock is 10. Orders of 4, 5, 3, 1 and 2 arri... | Off by one (fixed) |
| `coding#p0 -> p1` | coverage-sql.md:443 | SQL-007 | p1: Table a has keys 1, 1, 2 and NULL; table b h... | Off by one (fixed) |
| `coding#p1 -> p2` | coverage-sql.md:443 | SQL-007 | p2: On the same tables, a left join gives 5 rows... | Off by one (fixed) |
| `coding#p1 -> p2` | coverage-sql.md:443 | SQL-007 | p2: On the same tables, a left join gives 5 rows... | Off by one (fixed) |
| `bi#p46 -> p47` | coverage-sql.md:463 | SQL-079 | p47: Your daily totals differ from another team,... | Off by one (fixed) |
| `bi#p5` | coverage-stats-cases.md:14 | Notation note at the top | p5: A session has 20 kWh and three fee lines. Yo... (only an example of "a practice question") | Correct |
| `bi#p5 -> p6` | coverage-stats-cases.md:113 | ST-094 | p6: Fees are $100 in one city and $300 in anothe... | Off by one (fixed) |
| `analytics#p0 -> p1` | coverage-stats-cases.md:357 | Section 5 note on drill names | p1: A product sells for $30 and costs $18 to mak... | Off by one (fixed) |
| `analytics#p53 -> p54` | coverage-stats-cases.md:357 | Section 5 note on drill names | p54: Split the epic "members can manage their car... | Off by one (fixed) |
| `analytics#p30 -> p31` | coverage-stats-cases.md:367 | ST-006 | p31: 400 of 2,000 users clicked. Give a 95% inter... | Off by one (fixed) |
| `analytics#p49 -> p50` | coverage-stats-cases.md:367 | ST-006 | p50: Conversion is 12.0% in control and 13.5% in... | Off by one (fixed) |
| `analytics#p9 -> p10` | coverage-stats-cases.md:368 | ST-007 | p10: A new fraud rule is declared better, but in... | Off by one (fixed) |
| `analytics#p4 -> p5` | coverage-stats-cases.md:369 | ST-008 | p5: Spend per user has a standard deviation of $... | Off by one (fixed) |
| `analytics#p5 -> p6` | coverage-stats-cases.md:369 | ST-008 | p6: Delivery times are bell-shaped with an avera... | Off by one (fixed) |
| `analytics#p8 -> p9` | coverage-stats-cases.md:371 | ST-010 | p9: Which SAS procedure makes a table of frequen... | Off by one (fixed) |
| `analytics#p14 -> p15` | coverage-stats-cases.md:374 | ST-014 | p15: 2% of loan applications are fraud. A model f... | Off by one (fixed) |
| `analytics#p43 -> p44` | coverage-stats-cases.md:374 | ST-014 | p44: The flagged applications from the loan quest... | Off by one (fixed) |
| `analytics#p44 -> p45` | coverage-stats-cases.md:375 | ST-015 | p45: A $5 coupon goes to 1,000 riders, each using... | Off by one (fixed) |
| `analytics#p15 -> p16` | coverage-stats-cases.md:376 | ST-016 | p16: 500 users each convert with a 4% chance, ind... | Off by one (fixed) |
| `analytics#p16 -> p17` | coverage-stats-cases.md:377 | ST-017 | p17: You invest $100,000 now and get $60,000 at t... | Off by one (fixed) |
| `analytics#p17 -> p18` | coverage-stats-cases.md:378 | ST-018 | p18: You roll a four-sided die (1 to 4) and may r... | Off by one (fixed) |
| `analytics#p35 -> p36` | coverage-stats-cases.md:386 | ST-027 | p36: One input has an R-squared of 0.8 when regre... | Off by one (fixed) |
| `analytics#p40 -> p41` | coverage-stats-cases.md:388 | ST-029 | p41: What is the derivative of x to the power x? | Off by one (fixed) |
| `analytics#p39 -> p40` | coverage-stats-cases.md:389 | ST-032 | p40: Describe ARIMA and a random forest in two or... | Off by one (fixed) |
| `analytics#p47 -> p48` | coverage-stats-cases.md:403 | ST-056 | p48: Treatment converts 20% of new users and 30%... | Off by one (fixed) |
| `analytics#p18 -> p19` | coverage-stats-cases.md:430 | ST-101 | p19: A gym has 2,000 members at $40 a month, with... | Off by one (fixed) |
| `analytics#p22 -> p23` | coverage-stats-cases.md:431 | ST-102 | p23: A $2 million machine lasts 5 years. What mus... | Off by one (fixed) |
| `analytics#p51 -> p52` | coverage-stats-cases.md:443 | ST-122 | p52: A transactor spends $6,000 a year at 2% inte... | Off by one (fixed) |
| `analytics#p39 -> p40` | coverage-stats-cases.md:510 | ST-032 | p40: Describe ARIMA and a random forest in two or... | Off by one (fixed) |
| `analytics#p40 -> p41` | coverage-stats-cases.md:511 | ST-029 | p41: What is the derivative of x to the power x? | Off by one (fixed) |
| `analytics#p52 -> p53` | coverage-stats-cases.md:513 | ST-094 | p53: Overall renewal fell from 74% to 66% though... | Off by one (fixed) |
| `analytics p14 -> p15` | coverage-stats-cases.md:541 | Section 5 number checks | p15: 2% of loan applications are fraud. A model f... | Off by one (fixed) |
| `analytics p16 -> p17` | coverage-stats-cases.md:541 | Section 5 number checks | p17: You invest $100,000 now and get $60,000 at t... | Off by one (fixed) |
| `analytics p20 -> p21` | coverage-stats-cases.md:541 | Section 5 number checks | p21: In a default model, the coefficient on "has... | Off by one (fixed) |
| `analytics p21 -> p22` | coverage-stats-cases.md:541 | Section 5 number checks | p22: A 50/50 test came out 10,300 against 9,700 u... | Off by one (fixed) |
| `analytics p22 -> p23` | coverage-stats-cases.md:541 | Section 5 number checks | p23: A $2 million machine lasts 5 years. What mus... | Off by one (fixed) |
| `analytics p30 -> p31` | coverage-stats-cases.md:541 | Section 5 number checks | p31: 400 of 2,000 users clicked. Give a 95% inter... | Off by one (fixed) |
| `analytics p43 -> p44` | coverage-stats-cases.md:541 | Section 5 number checks | p44: The flagged applications from the loan quest... | Off by one (fixed) |
| `analytics p44 -> p45` | coverage-stats-cases.md:541 | Section 5 number checks | p45: A $5 coupon goes to 1,000 riders, each using... | Off by one (fixed) |
| `analytics p45 -> p46` | coverage-stats-cases.md:541 | Section 5 number checks | p46: Base conversion is 10% and you want to detec... | Off by one (fixed) |
| `analytics p47 -> p48` | coverage-stats-cases.md:541 | Section 5 number checks | p48: Treatment converts 20% of new users and 30%... | Off by one (fixed) |
| `analytics p48 -> p49` | coverage-stats-cases.md:541 | Section 5 number checks | p49: Two default rates are 10% and 15%. What odds... | Off by one (fixed) |
| `analytics p49 -> p50` | coverage-stats-cases.md:541 | Section 5 number checks | p50: Conversion is 12.0% in control and 13.5% in... | Off by one (fixed) |
| `analytics#p54 -> p55` | coverage-stats-cases.md:550 | Section 6 intro: seven new drills | p55: A function rises for x below -1 and above 1,... | Off by one (fixed) |
| `analytics#p60 -> p61` | coverage-stats-cases.md:550 | Section 6 intro: seven new drills | p61: A park has 20,000 season pass holders who vi... | Off by one (fixed) |
| `analytics#p54 -> p55` | coverage-stats-cases.md:580 | ST-029 | p55: A function rises for x below -1 and above 1,... | Off by one (fixed) |
| `analytics#p40 -> p41` | coverage-stats-cases.md:580 | ST-029 | p41: What is the derivative of x to the power x? | Off by one (fixed) |
| `analytics#p39 -> p40` | coverage-stats-cases.md:581 | ST-032 | p40: Describe ARIMA and a random forest in two or... | Off by one (fixed) |
| `analytics#p55 -> p56` | coverage-stats-cases.md:587 | ST-094 | p56: A bar chart shows three regions with 50%, 30... | Off by one (fixed) |
| `analytics#p59 -> p60` | coverage-stats-cases.md:588 | ST-099 | p60: A new sandwich costs $4 in ingredients and a... | Off by one (fixed) |
| `analytics#p60 -> p61` | coverage-stats-cases.md:590 | ST-107 | p61: A park has 20,000 season pass holders who vi... | Off by one (fixed) |
| `analytics#p56 -> p57` | coverage-stats-cases.md:591 | ST-108 | p57: Riders pay $20 a trip, the platform keeps 20... | Off by one (fixed) |
| `analytics#p58 -> p59` | coverage-stats-cases.md:592 | ST-111 | p59: Keeping a show is worth $6M over the next ye... | Off by one (fixed) |
| `analytics#p57 -> p58` | coverage-stats-cases.md:593 | ST-114 | p58: A grocery order: an $80 basket at a 20% marg... | Off by one (fixed) |
| `analytics p54 -> p55` | coverage-stats-cases.md:620 | Section 6 number checks | p55: A function rises for x below -1 and above 1,... | Off by one (fixed) |
| `analytics p60 -> p61` | coverage-stats-cases.md:620 | Section 6 number checks | p61: A park has 20,000 season pass holders who vi... | Off by one (fixed) |
| `db#p13` | coverage-data-engineering.md:12 | Notation note at the top | p13: What are RPO and RTO? (by the inventory count it meant OLTP and OLAP, now p14) | Left open |
| `db#p13 -> p14` | coverage-data-engineering.md:33 | DE-015 | p14: What is the difference between OLTP and OLAP... | Off by one (fixed) |
| `db#p13 -> p14` | coverage-data-engineering.md:76 | DE-058 | p14: What is the difference between OLTP and OLAP... | Off by one (fixed) |
| `dataeng#p0` | coverage-data-engineering.md:258 | Section 5 note on drill numbering | none (no p0 on the page) | Left open |
| `dataeng#p45` | coverage-data-engineering.md:258 | Section 5 note on drill numbering | p45: One Spark task runs for an hour while 199 fi... (the line means the last of 46 old drills, now p52) | Left open |
| `dataeng#p0 -> p1` | coverage-data-engineering.md:258 | Section 5 note on drill numbering | p1: What is the grain of a fact table? | Off by one (fixed) |
| `dataeng#p53 -> p54` | coverage-data-engineering.md:258 | Section 5 note on drill numbering | p54: A sale arrived before its customer and got a... | Off by one (fixed) |
| `dataeng#p0 -> p1` | coverage-data-engineering.md:267 | DE-002 | p1: What is the grain of a fact table? | Off by one (fixed) |
| `dataeng#p1 -> p2` | coverage-data-engineering.md:267 | DE-002 | p2: Name Kimball's four design steps, in order. | Off by one (fixed) |
| `dataeng#p11 -> p12` | coverage-data-engineering.md:268 | DE-003 | p12: What are the medallion layers? | Off by one (fixed) |
| `dataeng#p40 -> p41` | coverage-data-engineering.md:269 | DE-004 | p41: Why can corrections be expensive in a cumula... | Off by one (fixed) |
| `dataeng#p11 -> p12` | coverage-data-engineering.md:273 | DE-010 | p12: What are the medallion layers? | Off by one (fixed) |
| `dataeng#p30 -> p31` | coverage-data-engineering.md:273 | DE-010 | p31: Why keep bronze columns as strings or semi-s... | Off by one (fixed) |
| `dataeng#p12 -> p13` | coverage-data-engineering.md:274 | DE-012 | p13: A sensor waits up to three hours for a file.... | Off by one (fixed) |
| `dataeng#p22 -> p23` | coverage-data-engineering.md:274 | DE-012 | p23: DAG B must run after DAG A has refreshed a t... | Off by one (fixed) |
| `dataeng#p31 -> p32` | coverage-data-engineering.md:277 | DE-018 | p32: 600 million events a day is how many a secon... | Off by one (fixed) |
| `dataeng#p48 -> p49` | coverage-data-engineering.md:283 | DE-026 | p49: Top 10 titles, where a view needs 80% watche... | Off by one (fixed) |
| `dataeng#p38 -> p39` | coverage-data-engineering.md:284 | DE-029 | p39: Build March's MRR bridge from a monthly snap... | Off by one (fixed) |
| `dataeng#p17 -> p18` | coverage-data-engineering.md:287 | DE-032 | p18: You keep a listing's price history. Why also... | Off by one (fixed) |
| `dataeng#p47 -> p48` | coverage-data-engineering.md:289 | DE-036 | p48: Why not partition a 300 GB Databricks table... | Off by one (fixed) |
| `dataeng#p4 -> p5` | coverage-data-engineering.md:290 | DE-039 | p5: Daily active users were 2, 2 and 2. Is the t... | Off by one (fixed) |
| `dataeng#p46 -> p47` | coverage-data-engineering.md:294 | DE-047 | p47: Hourly, daily and weekly active users, refre... | Off by one (fixed) |
| `dataeng#p29 -> p30` | coverage-data-engineering.md:296 | DE-051 | p30: What is Schema Registry's default compatibil... | Off by one (fixed) |
| `dataeng#p23 -> p24` | coverage-data-engineering.md:297 | DE-052 | p24: In the Airflow 3 Task SDK, what does retry_e... | Off by one (fixed) |
| `dataeng#p8 -> p9` | coverage-data-engineering.md:299 | DE-055 | p9: What does a Snowflake stream store? | Off by one (fixed) |
| `dataeng#p43 -> p44` | coverage-data-engineering.md:299 | DE-055 | p44: A task's MERGE reads a Snowflake stream, but... | Off by one (fixed) |
| `dataeng#p49 -> p50` | coverage-data-engineering.md:302 | DE-062 | p50: The reviewer says your take-home would not s... | Off by one (fixed) |
| `dataeng#p24 -> p25` | coverage-data-engineering.md:306 | DE-069 | p25: The freshness check passes, but the dashboar... | Off by one (fixed) |
| `dataeng#p51 -> p52` | coverage-data-engineering.md:306 | DE-069 | p52: A volume check compares today with yesterday... | Off by one (fixed) |
| `dataeng#p52 -> p53` | coverage-data-engineering.md:382 | DE-068 | p53: A star in Snowflake loads every 5 minutes. T... | Off by one (fixed) |
| `dataeng#p53 -> p54` | coverage-data-engineering.md:382 | DE-068 | p54: A sale arrived before its customer and got a... | Off by one (fixed) |
| `bi#p10 -> p11` | coverage-bi-ba.md:50 | BI-076 | p11: Someone moves a slicer in Power BI. Which ch... | Off by one (fixed) |
| `bi#p28 -> p29` | coverage-bi-ba.md:55 | BI-081 | p29: What does ALLSELECTED keep that ALL throws a... | Off by one (fixed) |
| `bi#p37 -> p38` | coverage-bi-ba.md:67 | BI-093 | p38: The dashboard shows exactly twice finance's... | Off by one (fixed) |
| `bi#p26 -> p27` | coverage-bi-ba.md:72 | BI-098 | p27: A table shows the right price per kWh for ea... | Off by one (fixed) |
| `bi#p39 -> p40` | coverage-bi-ba.md:109 | BI-135 | p40: Every test is green, and revenue is 36% too... | Off by one (fixed) |
| `bi#p39 -> p40` | coverage-bi-ba.md:111 | BI-137 | p40: Every test is green, and revenue is 36% too... | Off by one (fixed) |
| `bi#p38 -> p39` | coverage-bi-ba.md:117 | BI-143 | p39: Two reports differ by 1%. When is it safe to... | Off by one (fixed) |
| `bi#p26 -> p27` | coverage-bi-ba.md:122 | BI-148 | p27: A table shows the right price per kWh for ea... | Off by one (fixed) |
| `bi#p28 -> p29` | coverage-bi-ba.md:122 | BI-148 | p29: What does ALLSELECTED keep that ALL throws a... | Off by one (fixed) |
| `bi#p12 -> p13` | coverage-bi-ba.md:124 | BI-150 | p13: What does a single number on a dashboard nee... | Off by one (fixed) |
| `analytics#p42 -> p43` | coverage-bi-ba.md:691 | BI-156 | p43: Definition of Ready and Definition of Done:... | Off by one (fixed) |
| `analytics#p11 -> p12` | coverage-bi-ba.md:693 | BI-158 | p12: Put these Jira levels in order from the top:... | Off by one (fixed) |
| `coding#p87 -> p88` | site-changes-2026-12-23.md:60 | PY-079 | p88: Stored names: data.csv, sales.csv, notes.txt... | Off by one (fixed) |
| `aieng p44 (plain)` | coverage-ai-llm.md:429 | Part 5 intro: the aieng guide | p44: Design an eval for an agent that books meeti... | Correct |
| `coding p34 -> p35` | coverage-ai-llm.md:430 | Part 5 intro: the coding guide | p35: Find the nearest of 3 known points for each... | Off by one (fixed) |
| `aieng p45 (plain)` | coverage-ai-llm.md:446 | AI-016 | p45: Plan the rate limits for 50 app servers that... | Correct |
| `aieng p46 (plain)` | coverage-ai-llm.md:446 | AI-016 | p46: A stream breaks after 300 tokens of a 600-to... | Correct |
| `aieng p20 (plain)` | coverage-ai-llm.md:451 | AI-034 | p20: When would you use MCP instead of plain func... | Correct |
| `aieng p44 (plain)` | coverage-ai-llm.md:454 | AI-048 | p44: Design an eval for an agent that books meeti... | Correct |
| `aieng p16 (plain)` | coverage-ai-llm.md:456 | AI-050 | p16: In a prompt, why wrap the examples in tags s... | Correct |
| `aieng p32 (plain)` | coverage-ai-llm.md:458 | AI-065 | p32: Your input safety check adds 400 ms before r... | Correct |
| `aieng p45 (plain)` | coverage-ai-llm.md:458 | AI-065 | p45: Plan the rate limits for 50 app servers that... | Correct |
| `aieng p24 (plain)` | coverage-ai-llm.md:460 | AI-067 | p24: Keyword search returns D1, D2, D3. Vector se... | Correct |
| `aieng p52 (plain)` | coverage-ai-llm.md:465 | AI-103 | p52: Give a success metric, a guardrail and a cos... | Correct |
| `aieng p44 (plain)` | coverage-ai-llm.md:470 | AI-116 | p44: Design an eval for an agent that books meeti... | Correct |
| `aieng p36 (plain)` | coverage-ai-llm.md:473 | AI-046 | p36: One token's attention scores over two tokens... | Correct |
| `aieng p49 (plain)` | coverage-ai-llm.md:473 | AI-046 | p49: Explain, with numbers, why attention cost gr... | Correct |
| `aieng p40 (plain)` | coverage-ai-llm.md:476 | AI-111 | p40: A screen passes 45 of 150 applicants from gr... | Correct |
| `aieng p45 (plain)` | coverage-ai-llm.md:481 | AI-096 | p45: Plan the rate limits for 50 app servers that... | Correct |
| `aieng p33 (plain)` | coverage-ai-llm.md:482 | AI-104 | p33: An interviewer says LLM calls are slow, vary... | Correct |
| `aieng p36 (plain)` | coverage-ai-llm.md:484 | AI-054 | p36: One token's attention scores over two tokens... | Correct |
| `aieng p49 (plain)` | coverage-ai-llm.md:484 | AI-054 | p49: Explain, with numbers, why attention cost gr... | Correct |
| `coding p34 -> p35` | coverage-ai-llm.md:486 | AI-058 | p35: Find the nearest of 3 known points for each... | Off by one (fixed) |
| `aieng p49 (plain)` | coverage-ai-llm.md:487 | AI-086 | p49: Explain, with numbers, why attention cost gr... | Correct |
| `aieng p50 (plain)` | coverage-ai-llm.md:489 | AI-052 | p50: An 8-billion-parameter model is served at 16... | Correct |
| `aieng p49 (plain)` | coverage-ai-llm.md:492 | AI-085 | p49: Explain, with numbers, why attention cost gr... | Correct |
| `aieng p33 (plain)` | coverage-ai-llm.md:627 | AI-104 | p33: An interviewer says LLM calls are slow, vary... | Correct |
| `aieng p45 (plain)` | coverage-ai-llm.md:681 | Part 5.4 facts: rate limits | p45: Plan the rate limits for 50 app servers that... | Correct |
| `aieng p46 (plain)` | coverage-ai-llm.md:683 | Part 5.4 facts: broken stream | p46: A stream breaks after 300 tokens of a 600-to... | Correct |
| `aieng p30 (plain)` | coverage-ai-llm.md:698 | Part 5.4 facts: prices | p30: A 6,000-token fixed prompt goes out 100,000... | Correct |
| `aieng p45 (plain)` | coverage-ai-llm.md:703 | Part 5.4 facts: rate limits | p45: Plan the rate limits for 50 app servers that... | Correct |
| `aieng p11 (plain)` | coverage-ai-llm.md:717 | Part 5.4 facts: sampling | p11: Does temperature 0 make answers correct? | Correct |
| `aieng p30 (plain)` | coverage-ai-llm.md:723 | Part 5.4 facts: drill numbers | p30: A 6,000-token fixed prompt goes out 100,000... | Correct |
| `aieng p24 (plain)` | coverage-ai-llm.md:723 | Part 5.4 facts: drill numbers | p24: Keyword search returns D1, D2, D3. Vector se... | Correct |
| `aieng p8 (plain)` | coverage-ai-llm.md:723 | Part 5.4 facts: drill numbers | p8: An agent passes a task 75% of the time. What... | Correct |
| `aieng p36 (plain)` | coverage-ai-llm.md:723 | Part 5.4 facts: drill numbers | p36: One token's attention scores over two tokens... | Correct |
| `aieng p40 (plain)` | coverage-ai-llm.md:723 | Part 5.4 facts: drill numbers | p40: A screen passes 45 of 150 applicants from gr... | Correct |
| `aieng p38 (plain)` | coverage-ai-llm.md:735 | Part 6 intro: two new drills | p38: In a project deep dive: you deployed one AI... | Correct |
| `aieng p48 (plain)` | coverage-ai-llm.md:735 | Part 6 intro: two new drills | p48: A take-home: a speech-to-text tool transcrib... | Correct |
| `aieng p44 (plain)` | coverage-ai-llm.md:737 | Part 6 note on drill numbers | p44: Design an eval for an agent that books meeti... | Correct |
| `aieng p48 (plain)` | coverage-ai-llm.md:761 | AI-015 | p48: A take-home: a speech-to-text tool transcrib... | Correct |
| `aieng p38 (plain)` | coverage-ai-llm.md:768 | AI-017 | p38: In a project deep dive: you deployed one AI... | Correct |
| `aieng p50 (plain)` | coverage-ai-llm.md:778 | AI-052 | p50: An 8-billion-parameter model is served at 16... | Correct |
| `aieng p48 (plain)` | coverage-ai-llm.md:792 | Part 6.4 checks: OpenAI speech-to-text | p48: A take-home: a speech-to-text tool transcrib... | Correct |

### Counts

- Pointer occurrences checked: 284. Written with a guide prefix: 175 (analytics 38, coding 72, dataeng 32, aieng 2, bi 21, db 10). Plain numbers: 109 (analytics 23, coding 33, dataeng 4, aieng 49).
- Off by one (fixed): 221.
- Stale (fixed): 1 (coverage-sql.md:416, SQL-015: `dataeng#p33` became `dataeng#p40`, "Find users who logged in on three days in a row").
- Correct: 58. Of these, 39 are the aieng numbers in coverage-ai-llm.md that the aieng reviewer had already rewritten, 9 are pointers the coordinator added to research/46 after my pass, 8 are research/46 aieng numbers, and 2 are notation examples (coverage-sql.md:405 and coverage-stats-cases.md:14).
- Left open: 4 (listed below).
- Numbers changed in the notes: 222.
- By file: research/46 57 (40 fixed, 17 correct); coverage-python-coding.md 58 (all fixed); coverage-sql.md 33 (30 off by one, 1 stale, 1 correct, 1 left open); coverage-stats-cases.md 51 (50 fixed, 1 correct); coverage-data-engineering.md 31 (28 fixed, 3 left open); coverage-bi-ba.md 12 (all fixed); site-changes-2026-12-23.md 1 (fixed); coverage-ai-llm.md 41 (2 fixed, 39 correct).

### Left open

- **coverage-data-engineering.md:258, `dataeng#p0` and `dataeng#p45`.** The sentence "Drills were first cited as dataeng#p0 to dataeng#p45, as in inventory-after.txt" records the old 0-based labels, so it is history, not a pointer. Left as it is, as the coordinator asked. By page numbers there is no p0, and the last old drill is now p52.
- **coverage-sql.md:13, `bi#p47`.** The notation note says practice items are "numbered as in the inventory". Every `bi#` and `db#` pointer in the file now uses page numbers, so the words need to change (for example to "numbered as the page shows them"). The example number itself can stay, since any drill number works as an example. A number change alone cannot fix it.
- **coverage-data-engineering.md:12, `db#p13`.** The note says db practice items are cited "by the inventory number (db#p13)". Lines 33 and 76 now cite the OLTP and OLAP drill by its page number, db#p14. The words need to change, for example to "by the number the page shows (db#p14)".

### Wording notes (the numbers are fixed; a few words are now slightly off)

- coverage-stats-cases.md:357: "Drills are named analytics#p1 to analytics#p54 in file order, as in the inventory's IP lines." The inventory's IP lines count from p0, so "as in the inventory's IP lines" should go or become "as the page numbers them".
- coverage-data-engineering.md:258: "the current list of 54" is now 56 drills, since p55 and p56 were added later. The range p1 to p54 is still right for the drills that section cites.

### Not checked

- research_notes/Data and AI interview verification/coverage-ai-eng.md, as the coordinator said.
- The question bank files (ai-llm.md, sql.md, python-coding.md, stats-cases.md, data-engineering.md, bi-ba-employers.md), counts-and-top-topics.md and job-postings-depth.md: searched, and they hold no drill numbers. research/ holds no other drill pointers. The `p50` and `p95` at coverage-ai-llm.md:258 and 366 are latency percentiles, not drills.

### Coordinator, afterwards

The two notation lines (coverage-sql.md:13 and coverage-data-engineering.md:12), the line at coverage-stats-cases.md:357 and the count of 54 at coverage-data-engineering.md:258 are reworded to say that drills carry the page's numbers. The history sentence at coverage-data-engineering.md:258, which records the old labels dataeng#p0 to dataeng#p45, stays as it is. Ten pointers from this table were picked at random and loaded again: each names the drill the table gives.

## SQL in the coding guide (reviewer "sql")

Every SQL query, snippet and stated result in my topics (having, fanout, dates, nth, latest, speed, islands, selfjoin, debug, strings, state, history, reconcile), the 26 SQL drills (p0 to p6, p15 to p25, p49 to p51, p58 to p62) and the SQL lines of coding-review.js was rebuilt on small made-up tables and run in PostgreSQL 16 (scratch server), SQLite 3.54 and DuckDB 2.0.1 (Python package), with edge cases added (NULL keys and values, ties, duplicate keys, empty groups, missing days). Paths are repo-relative; line numbers are after my edits. Item ids follow the guide: `coding#having more 2` is the second `more` block of that topic, `p15` is drill 15 of `G.practice` counted from 0.

| Claim | Where | Source | Verdict | Fix |
|---|---|---|---|---|
| The department query returns only North (East grew 16% with 2 of 3 met, West met exactly half, North 2 of 2) | site/data/interview/coding-topics-1.js:17-37 coding#having more 1 | run in PostgreSQL 16, SQLite 3.54, DuckDB 2.0.1 | Correct | |
| Company growth 8.78% as a ratio of totals; the mean of department rates is 8.60% | site/data/interview/coding-topics-1.js:41 coding#having more 2 | recomputed; run in 3 engines | Correct | |
| `COUNT(*) FILTER (WHERE ...)` named as PostgreSQL's only | site/data/interview/coding-topics-1.js:40 coding#having more 2 | run in SQLite 3.54 and DuckDB 2.0.1 (both accept); https://www.sqlite.org/releaselog/3_30_0.html | Imprecise, fixed | "PostgreSQL, SQLite and DuckDB also have it (tested)" |
| "FILTER ... is PostgreSQL's way to write a conditional count" | site/data/interview/coding-topics-1.js:75 coding#having deep 2 | same | Imprecise, fixed | Names the three engines that ran it |
| `1/2` is 0 in SQLite and PostgreSQL; `1.0 * 1 / 2` is 0.5 | site/data/interview/coding-topics-1.js:42 coding#having more 2 | run in PG16, SQLite; DuckDB 2.0.1 gives 0.5; Microsoft Learn divide; MySQL 8.4 arithmetic; Snowflake arithmetic; BigQuery operators | Imprecise, fixed | Adds SQL Server 0; DuckDB, MySQL, Snowflake, BigQuery 0.5, with 4 new sources |
| `COUNT(*) = 3` passes a customer who paid once by card and twice by gift card | site/data/interview/coding-topics-1.js:49 coding#having breaks 3; site/data/interview/coding-practice.js:43 p15 | run in 3 engines | Correct | |
| Bridge table: department totals add to 1,055 while the company sold 805 | site/data/interview/coding-topics-1.js:59 coding#having next 1 | run in 3 engines | Correct | |
| New West employee with no sales: LEFT JOIN and COALESCE take West from 0.5 to 0.33 | site/data/interview/coding-topics-1.js:63 coding#having next 3 | run in 3 engines | Correct | |
| Positive growth too: add `AND SUM(p.this_yr) > SUM(p.last_yr)` to the HAVING, in the same pass | site/data/interview/coding-topics-1.js:61 coding#having next 2 | run in 3 engines (North still returned) | Correct | |
| Owned only by user 7: GROUP BY/HAVING and NOT EXISTS both give a and d | site/data/interview/coding-topics-1.js:65 coding#having next 4 | run in 3 engines | Correct | |
| Except for count, aggregates return null on no rows | site/data/interview/coding-topics-1.js:74 coding#having deep 1; site/data/interview/coding-topics-1.js:226 coding#nth more 3; site/data/interview/coding-review.js:16 | https://www.postgresql.org/docs/current/functions-aggregate.html | Correct | |
| Aggregation is the most common tag, 24 of 87 | site/data/interview/coding-topics-1.js:14 coding#having why; site/data/interview/coding-review.js:6 | research_notes/Data AI interview question bank/sql.md tags recounted | Correct | |
| SQL named in 9 of 13 analyst, 5 of 5 BI, 8 of 8 data engineer postings | site/data/interview/coding-review.js:6 | research_notes/Data AI interview question bank/job-postings-depth.md:139, 172, 200 | Correct | |
| Four join counts 4, 5, 6, 7; `COUNT(*)` 5, `COUNT(1)` 5, `COUNT(b.k)` 4 | site/data/interview/coding-topics-1.js:81-91 coding#fanout more 1; site/data/interview/coding-practice.js:12, 14, 113 p0, p1, p49 | run in 3 engines | Correct | |
| ON or WHERE: inner 3 and 3; left join right-table filter 4 against 3; left-table filter in ON 4 against 1 in WHERE | site/data/interview/coding-topics-1.js:92-100 coding#fanout more 2; site/data/interview/coding-review.js:10; site/data/interview/coding-practice.js:22 p5 | run in 3 engines | Correct | |
| PostgreSQL manual: placement "matters a lot with outer joins" | site/data/interview/coding-topics-1.js:99 | https://www.postgresql.org/docs/current/queries-table-expressions.html | Correct | |
| Composite key: one-column join gives 6 rows and revenue 32 instead of 3 and 16 | site/data/interview/coding-topics-1.js:101 coding#fanout more 3 | run in 3 engines | Correct | |
| Promotions: national plus store promotion makes 3 sales 4 rows; one per sale brings it back to 3 | site/data/interview/coding-topics-1.js:117 coding#fanout next 1 | run in 3 engines | Correct | |
| Full join count 4 + 1 + 2 = 7 | site/data/interview/coding-topics-1.js:123 coding#fanout next 4 | run in 3 engines | Correct | |
| "9 involve NULLs" (reads as 9 of the 17 join questions) | site/data/interview/coding-topics-1.js:78 coding#fanout why | research_notes/Data AI interview question bank/sql.md: sql-nulls is on 9 rows, but only SQL-007, 021, 030 of the 17 sql-joins rows carry it | Imprecise, fixed | "NULL handling is tagged on 9" |
| `IS NOT DISTINCT FROM` gives 5 rows; "SQLite writes it `a.k IS b.k`" | site/data/interview/coding-topics-1.js:132 coding#fanout deep 1 | run: PG16, SQLite 3.54, DuckDB 2.0.1 all accept it (5 rows); https://www.sqlite.org/releaselog/3_39_0.html | Imprecise, fixed | Names all three; `IS` kept as SQLite's short form |
| A semi-join with EXISTS cannot fan out | site/data/interview/coding-topics-1.js:133 coding#fanout deep 2 | run in 3 engines (3 rows); PG functions-subquery | Correct | |
| Rolling 7-day distinct users 2,2,3,3,3,3,3,4,5; daily counts add to 5, only 3 users | site/data/interview/coding-topics-1.js:139-152 coding#dates more 1 | run in PG16 and DuckDB; SQLite with a recursive CTE | Correct | |
| PG16 error "DISTINCT is not implemented for window functions" | site/data/interview/coding-topics-1.js:150 | run in PG16 (SQLite says "DISTINCT is not supported for window functions") | Correct | |
| SQLite's manual: window functions cannot use DISTINCT | site/data/interview/coding-topics-1.js:152 | https://www.sqlite.org/windowfunctions.html | Correct | |
| "join each day to the 7 days before it ... a window function cannot count distinct values" | site/data/interview/coding-topics-1.js:137 coding#dates what | the query joins the 7 days ending on the day; DuckDB 2.0.1 accepts COUNT(DISTINCT) OVER (tested); Snowflake COUNT docs | Imprecise, fixed | "the 7 days that end on it"; "in PostgreSQL and SQLite" |
| `COUNT(DISTINCT ...) OVER` is an error in PostgreSQL and SQLite | site/data/interview/coding-topics-1.js:174 coding#dates breaks 2 | run; Microsoft Learn OVER clause; MySQL 8.4 window function restrictions; DuckDB 2.0 window docs; Snowflake COUNT docs | Correct | Added SQL Server and MySQL reject it, DuckDB and Snowflake allow it, and DuckDB's RANGE frame is right only on days with events (tested) |
| Spoken answer: PostgreSQL and SQLite both reject DISTINCT inside a window aggregate | site/data/interview/coding-topics-1.js:194 coding#dates a | run | Correct | |
| Clock-in pairs: 7.5 h, night shift 8 h on its start day, two ins in a row listed | site/data/interview/coding-topics-1.js:153-167 coding#dates more 2 | run in SQLite 3.54 and PG16 | Correct | |
| ISODOW Monday 1 to Sunday 7, DOW Sunday 0 to Saturday 6 | site/data/interview/coding-topics-1.js:169 coding#dates more 3; site/data/interview/coding-topics-1.js:181 | https://www.postgresql.org/docs/current/functions-datetime.html | Correct | |
| 2 November 2026 is the first working day and had 10.26% of November | site/data/interview/coding-topics-1.js:169 coding#dates more 3 | run (1 November 2026 is a Sunday) | Correct | |
| Share of month: `amount / SUM(amount) OVER (PARTITION BY month)` | site/data/interview/coding-topics-1.js:185 coding#dates next 1 | run: whole-number amounts gave 0 in PG16 and SQLite | Wrong, fixed | `1.0 * amount / ...`, with the reason |
| 3-day rolling average on 4 December: 60 on raw rows, 50 gap-filled | site/data/interview/coding-topics-1.js:187 coding#dates next 2 | run in PG16 | Correct | |
| RANGE INTERVAL '2 days' "for sums and averages ... skips missing days correctly: 150" | site/data/interview/coding-topics-1.js:200 coding#dates deep 1 | run in PG16 and DuckDB: SUM 150, but AVG 75, not the gap-filled 50 | Imprecise, fixed | Sum right; average divides by days with rows; DuckDB named |
| Default frame runs to the current row's last peer | site/data/interview/coding-topics-1.js:201 coding#dates deep 2 | PG sql-expressions; SQLite windowfunctions; Microsoft Learn OVER; DuckDB window docs | Correct | |
| Dates are 15 of 87, third most common | site/data/interview/coding-topics-1.js:136 coding#dates why | research_notes/Data AI interview question bank/sql.md recount | Correct | |
| ROW_NUMBER, RANK, DENSE_RANK on 100, 90, 90, 80 | site/data/interview/coding-topics-1.js:207; site/data/interview/coding-practice.js:18 p3 | run in 3 engines | Correct | |
| Third highest 80 by all three methods; 5th highest NULL, NULL, no rows | site/data/interview/coding-topics-1.js:210-224; site/data/interview/coding-practice.js:45 p16 | run in 3 engines | Correct | |
| ROW_NUMBER gives 90 as third; `RANK() = 3` gives 0 rows; OFFSET without DISTINCT gives 90 | site/data/interview/coding-topics-1.js:232-235 coding#nth breaks | run in 3 engines | Correct | |
| Second highest per department; tied projects p1 and p2 | site/data/interview/coding-topics-1.js:243-246 coding#nth next 1-3 | run in 3 engines | Correct | |
| A NULL salary changes the answer by engine | site/data/interview/coding-topics-1.js:249 coding#nth next 4 (new) | run: PG16 DENSE_RANK and OFFSET give 90, SQLite and DuckDB 80, correlated count 80 everywhere; PG sql-select (NULLS FIRST is the DESC default) | Added | New follow-up |
| "`ROW_NUMBER() <= 3` returns exactly 3 but drops a tie at random" | site/data/interview/coding-topics-1.js:259 coding#nth deep 1 | run: fewer rows give fewer; tie order is unspecified, not random | Imprecise, fixed | "at most 3 ... which tied row stays is not fixed" |
| Latest loan per customer: 7 to 2, 8 to 4, 9 to 5 | site/data/interview/coding-topics-1.js:265-274 coding#latest more 1 | run in 3 engines | Correct | |
| "-- PostgreSQL only" for DISTINCT ON | site/data/interview/coding-topics-1.js:276 | run in DuckDB 2.0.1 (works); PG sql-select: an extension of the standard | Imprecise, fixed | "PostgreSQL and DuckDB only" |
| Both queries "tested in SQLite and PostgreSQL 16" | site/data/interview/coding-topics-1.js:280 | run: SQLite 3.54 rejects DISTINCT ON | Wrong, fixed | Names PG16 and DuckDB 2.0.1; says SQLite has no DISTINCT ON |
| A join to MAX(opened_at) returns loans 3 and 4 | site/data/interview/coding-topics-1.js:280 | run in 3 engines | Correct | |
| PG16 raw-batch MERGE error "MERGE command cannot affect row a second time" | site/data/interview/coding-topics-1.js:295; site/data/interview/coding-practice.js:59-60 p23 | run in PG16 | Correct | |
| PG manual: the join must give at most one source row per target row | site/data/interview/coding-topics-1.js:295; site/data/interview/coding-topics-1.js:330 coding#latest deep 2 | https://www.postgresql.org/docs/current/sql-merge.html | Correct | |
| Snowflake errors by default on a target row matched twice | site/data/interview/coding-topics-1.js:295 | https://docs.snowflake.com/en/sql-reference/sql/merge (ERROR_ON_NONDETERMINISTIC_MERGE, default TRUE) | Correct | |
| DuckDB on the same MERGE | site/data/interview/coding-topics-1.js:295 coding#latest more 2 | run in DuckDB 2.0.1: no error, older row kept (also on the manual's own example); https://duckdb.org/docs/2.0/sql/statements/merge_into says it should fail | Added | Note and source duck-merge; the clash with the manual is stated |
| Deduped MERGE gives Ashburn, Vienna, Fairfax; a late older row is skipped; SQLite ON CONFLICT gives the same 3 rows | site/data/interview/coding-topics-1.js:281-295 coding#latest more 2; site/data/interview/coding-topics-1.js:320 coding#latest next 4 | run in PG16, DuckDB, SQLite | Correct | |
| "Do the same to a new batch before a MERGE, or the MERGE fails" | site/data/interview/coding-topics-1.js:263 coding#latest what | run: PG fails only when the key is already in the target; a new key is inserted twice or hits the primary key; DuckDB keeps one row | Imprecise, fixed | Names the three outcomes |
| "One key twice in the source is an error in PostgreSQL and, by default, in Snowflake" | site/data/interview/coding-topics-1.js:303 coding#latest breaks 2 | run in PG16; Snowflake MERGE docs (each source copy of a new row is inserted) | Imprecise, fixed | Limited to keys already in the target; new keys inserted twice |
| DISTINCT ON is "a PostgreSQL form" | site/data/interview/coding-topics-1.js:310 coding#latest checks | run in DuckDB 2.0.1; PG sql-select | Imprecise, fixed | "a PostgreSQL extension, also in DuckDB" |
| "The batch has two rows for one key. What does your MERGE do?" answered "It fails" | site/data/interview/coding-topics-1.js:318 coding#latest next 3 | run in PG16 and DuckDB | Imprecise, fixed | Both cases and DuckDB |
| p23: two rows for one key "stops with" the error | site/data/interview/coding-practice.js:59-60 p23 | run in PG16 | Imprecise, fixed | Adds the new-key case |
| Deleting duplicates keeps ids 1, 3, 4; active follows 3 | site/data/interview/coding-topics-1.js:314-316 coding#latest next 1-2 | run in 3 engines | Correct | |
| A MERGE can delete with `WHEN MATCHED AND ... THEN DELETE` | site/data/interview/coding-topics-1.js:331 coding#latest deep 3 | run in PG16 (closed account deleted, others updated or inserted); PG sql-merge | Correct | |
| QUALIFY for the latest row | site/data/interview/coding-topics-1.js:329 coding#latest deep 1 (new); terms gain sql-qualify | run: DuckDB 2.0.1 returns 2, 4, 5; PG16 and SQLite syntax errors; Snowflake QUALIFY docs; BigQuery query syntax; Spark SQL SELECT 4.2.0 has QUALIFY, 4.1.0 does not | Added | For warehouse and Spark jobs; sources sf-qualify, spark-select |
| Three scans and one scan give the same rows | site/data/interview/coding-topics-1.js:337-349 coding#speed more 1 | run in 3 engines | Correct | |
| PG16 plans: CTE used once folded (HashAggregate), used twice two CTE Scans, correlated subquery a SubPlan, pre-aggregated join a Hash Right Join; same results | site/data/interview/coding-topics-1.js:350-362 coding#speed more 2; site/data/interview/coding-practice.js:63 p25 | run EXPLAIN (COSTS OFF) in PG16; EXCEPT of the two results is empty | Correct | |
| A CTE is folded when used once, not when used more than once, unless MATERIALIZED or NOT MATERIALIZED | site/data/interview/coding-topics-1.js:362, site/data/interview/coding-topics-1.js:377, site/data/interview/coding-topics-1.js:381 | https://www.postgresql.org/docs/current/queries-with.html | Correct | |
| A subplan can run again for each outer row | site/data/interview/coding-topics-1.js:362 | https://www.postgresql.org/docs/current/using-explain.html | Correct | |
| EXPLAIN ANALYZE runs the statement; wrap changes in BEGIN and ROLLBACK | site/data/interview/coding-topics-1.js:364, site/data/interview/coding-topics-1.js:372 | using-explain.html | Correct | |
| UNION removes duplicates at the cost of a sort or hash; UNION ALL keeps them | site/data/interview/coding-topics-1.js:365 | run in PG16: UNION plan HashAggregate over Append, 70 rows; UNION ALL plain Append, 2,000 rows | Correct | |
| A correlated subquery is fine when the outer side is small and indexed, or as EXISTS, which can stop at the first match | site/data/interview/coding-topics-1.js:383 coding#speed next 2 | https://www.postgresql.org/docs/current/functions-subquery.html (EXISTS runs only until one row is found) | Correct | |
| GROUP BY returns one row per group; a window keeps every row | site/data/interview/coding-topics-1.js:385 coding#speed next 3 | https://www.postgresql.org/docs/current/tutorial-window.html | Correct | |
| UNION ALL is faster because UNION removes duplicates | site/data/interview/coding-topics-1.js:387 coding#speed next 4 | run in PG16 (plans above) | Correct | |
| An outer WHERE is pushed into a folded CTE; the plan shows the filter on the aggregate | site/data/interview/coding-topics-1.js:396 coding#speed deep 1 | run EXPLAIN in PG16 (HashAggregate with the filter); PG queries-with (folding allows joint optimization) | Correct | |
| Optimization 7 of 87, CTE or subquery 6 | site/data/interview/coding-topics-1.js:334 coding#speed why | research_notes/Data AI interview question bank/sql.md recount | Correct | |
| "Amazon's data engineer screen asked how you optimize a query (SQL-016)" | site/data/interview/coding-topics-1.js:334 coding#speed why | research_notes/Data AI interview question bank/sql.md SQL-016: "Technical interview (elimination round)" | Imprecise, fixed | "elimination round" |
| Date minus ROW_NUMBER finds user 1 (1 to 3 Dec) only with DISTINCT; user 3 has two runs | site/data/interview/coding-topics-2.js:22 coding#islands more 1; site/data/interview/coding-practice.js:51 p19 | run in PG16, SQLite, DuckDB | Correct | |
| DENSE_RANK variant needs COUNT(DISTINCT day); interval merge 70 minutes, not 98; touching intervals give 20 | coding#islands breaks 2, more 3, next 3 | run in 3 engines | Correct | |
| date_trunc('week') of 23 and 27 December 2026 is Monday 21 December; three consecutive weeks found | coding#islands next 1 | run in PG16; PG functions-datetime (ISO weeks start Monday) | Correct | |
| Gaps and islands 5 of 87, all data engineer | site/data/interview/coding-topics-2.js:6 coding#islands why; site/data/interview/coding-review.js:22 | research_notes/Data AI interview question bank/sql.md: SQL-015, 036, 043, 048, 057, all Data Engineer | Correct | Less important kept; the text says More for data engineers |
| Sessions: a new session after more than 30 minutes, numbered by a running SUM of LAG flags | site/data/interview/coding-topics-2.js:61 coding#islands next 2 | run in PG16, SQLite, DuckDB (1, 1, 2, 2, 3 and 1, 2) | Correct | |
| The LAG version gives the same runs; the longest streak is the largest run per user | site/data/interview/coding-topics-2.js:74 coding#islands deep 1; site/data/interview/coding-topics-2.js:65 coding#islands next 4 | run in PG16 and DuckDB (same 3 runs; longest 3, 2, 3) | Correct | |
| Self join: left join 5 rows, inner 4; Dee earns more than Bo; depth 2 for Dee and Eli; EXISTS counts 2 | coding#selfjoin more 1, next 1-3 | run in 3 engines | Correct | |
| Self joins 4 of 87 | site/data/interview/coding-topics-2.js:77 coding#selfjoin why | research_notes/Data AI interview question bank/sql.md: SQL-012, 020, 023, 067 | Correct | |
| "A recursive CTE with no stop ... two people managing each other, never ends" | site/data/interview/coding-topics-2.js:105 coding#selfjoin breaks 3 | run in PG16: from the top boss it ends and drops the pair with no error; walking up from one of them loops (stopped by a depth limit) | Imprecise, fixed | Both cases; keeps the depth limit |
| Broken daily active users query gives one day with 4; fixed gives 2 and 2 | coding#debug more 1 | run in PG16, SQLite 3.54, DuckDB 2.0.1 | Correct | |
| Partition pruning: ts filter and CAST around dt read 3 partitions; dt = DATE reads 1; both read 1 | site/data/interview/coding-topics-2.js:145-151 coding#debug more 2; site/data/interview/coding-practice.js:115 p50 | run EXPLAIN in PG16 | Correct | |
| PG manual: a partition is skipped only when it cannot hold matching rows | site/data/interview/coding-topics-2.js:179 coding#debug more 5 | https://www.postgresql.org/docs/current/ddl-partitioning.html | Correct | |
| WHERE "cannot use aggregates or SELECT aliases" | site/data/interview/coding-topics-2.js:157 coding#debug more 3 | run: PG16 errors; SQLite 3.54 and DuckDB 2.0.1 accept; PG sql-select; MySQL 8.4 problems-with-alias | Imprecise, fixed | "in PostgreSQL and MySQL not the SELECT aliases" |
| "Using a SELECT alias in WHERE. WHERE runs before SELECT." | site/data/interview/coding-topics-2.js:186 coding#debug breaks 3 | same | Imprecise, fixed | Names engines that reject and accept it |
| INSERT ... SELECT errors (type, too many expressions, NOT NULL) and the column-list fix | site/data/interview/coding-topics-2.js:162-175 coding#debug more 4 | run in PG16 (exact error texts) | Correct | |
| "Columns left out get their defaults" | site/data/interview/coding-topics-2.js:176 coding#debug more 4 | run: PG16 fills trailing defaults; SQLite 3.54 and DuckDB 2.0.1 reject fewer values than columns; PG sql-insert | Imprecise, fixed | "In PostgreSQL ..."; the others reject it |
| Silent swap puts 30 in store_id and 1 in qty | site/data/interview/coding-topics-2.js:184 coding#debug breaks 1; site/data/interview/coding-practice.js:61 p24 | run in 3 engines | Correct | |
| Hive: dynamic partition columns last, in PARTITION() order | site/data/interview/coding-topics-2.js:178 coding#debug more 5 | https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DML | Correct | |
| Hive 3.0.0 (HIVE-19083): PARTITION() may be left out | site/data/interview/coding-topics-2.js:178 coding#debug more 5 | LanguageManual DML | Correct | |
| INSERT OVERWRITE replaces, INSERT INTO appends | site/data/interview/coding-topics-2.js:178 coding#debug more 5 | LanguageManual DML | Correct | |
| Strict mode needs at least one static partition | site/data/interview/coding-topics-2.js:178 coding#debug more 5 | LanguageManual DML (hive.exec.dynamic.partition.mode, default strict) | Correct | |
| Hive prunes with partition predicates in WHERE or a join's ON | site/data/interview/coding-topics-2.js:179 coding#debug more 5 | LanguageManual Select | Correct | |
| EXPLAIN DEPENDENCY lists the input partitions | site/data/interview/coding-topics-2.js:179 coding#debug more 5 | LanguageManual Explain | Correct | |
| Debugging 3 of 87, query order 3 more | site/data/interview/coding-topics-2.js:126 coding#debug why | research_notes/Data AI interview question bank/sql.md: new:sql-debug SQL-051, 053, 080; sql-explain-order SQL-004, 052, 079 | Correct | |
| coding#debug tagged Less important | site/data/interview/coding-topics-2.js:125 | research_notes/Data AI interview question bank/sql.md:180 ("a common task type in its own right, for analysts as well as data engineers"); the 6 rows span analyst (079, 080), BI engineer (004), data engineer (051, 052, 053); research_notes/Data AI interview question bank/job-postings-depth.md:40, 175 | Tag changed | Less to More important, reason in why; p50 was already More |
| Key=value pairs: pro 2 events and 8 seats, free 1 event | site/data/interview/coding-topics-2.js:213-231 coding#strings more 1; site/data/interview/coding-practice.js:55 p21 | run in PG16; SQLite json_each | Correct | |
| string_to_table, unnest and regexp_split_to_table each give 7 pairs; SQLite json_each and a recursive CTE give 7 | site/data/interview/coding-topics-2.js:220 coding#strings more 1; site/data/interview/coding-topics-2.js:266 coding#strings next 2 | run in PG16 and SQLite 3.54 | Correct | |
| Host, path and query from 4 URLs | site/data/interview/coding-topics-2.js:232 coding#strings more 2 | run in PG16 | Correct | |
| `split_part(url, '/', 3)` gives an empty host with no scheme; the regex gives shop.example.com | site/data/interview/coding-practice.js:53 p20 | run in PG16 | Correct | |
| `split_part('a\|b\|c', '\|', -1)` is c | site/data/interview/coding-practice.js:24 p6 | run in PG16; PG 14 release notes | Correct | |
| By database: SQLite has no regex capture | site/data/interview/coding-topics-2.js:248 coding#strings more 3 | run: the sqlite3 3.54 shell has regexp and regexpi (match only); Python's SQLite 3.51.3 has none | Correct | |
| Snowflake SPLIT_TO_TABLE gives one row per piece with LATERAL or TABLE(); PARSE_URL returns scheme, host, path, query and parameters | site/data/interview/coding-topics-2.js:251 coding#strings more 4 | https://docs.snowflake.com/en/sql-reference/functions/split_to_table; https://docs.snowflake.com/en/sql-reference/functions/parse_url | Correct | |
| A missing key gives NULL from MAX(CASE ...), and COUNT(column) skips it | site/data/interview/coding-topics-2.js:265 coding#strings next 1 | run in PG16 (the free plan row) | Correct | |
| PostgreSQL 15 added regexp_substr and friends | site/data/interview/coding-topics-2.js:280 coding#strings deep 1 | PG 15 release notes (regexp_count, regexp_instr, regexp_like, regexp_substr) | Correct | |
| String parsing 2 of 87 (SQL-054, 055) | site/data/interview/coding-topics-2.js:210 | research_notes/Data AI interview question bank/sql.md | Correct | |
| Stock walk: filled 6, filled 1, skipped 1, filled 0, skipped 0; a running total wrongly skips 3, 4, 5 | site/data/interview/coding-topics-2.js:286 coding#state more 1; site/data/interview/coding-practice.js:57 p22 | run in SQLite, PG16, DuckDB and a Python loop | Correct | |
| A recursive CTE repeats its second part until a step returns nothing | site/data/interview/coding-topics-2.js:317 coding#state more 3 | https://www.postgresql.org/docs/current/queries-with.html | Correct | |
| "Then `SUM(qty) OVER (ORDER BY time)` is right" for a running balance | site/data/interview/coding-topics-2.js:332 coding#state next 2 | run in PG16, SQLite, DuckDB: two rows at the same time both got 3; with the id, 7 then 3 | Imprecise, fixed | `ORDER BY time, id`, with the reason |
| One procedural question (SQL-073) | site/data/interview/coding-topics-2.js:283 | research_notes/Data AI interview question bank/sql.md | Correct | |
| 9.80 (average 11.00) and 8 (11.27) are below the three sales before; first three not judged | site/data/interview/coding-topics-5.js:14-29 coding#history more 1; site/data/interview/coding-practice.js:132 p58 | run in 3 engines | Correct | |
| 10% rule: the right frame flags 9.80 (cut 9.90); a CURRENT ROW frame averages 10.70 and misses it | coding#history breaks 1; site/data/interview/coding-practice.js:134 p59 | run in 3 engines | Correct | |
| RANGE 7 days to 1 day preceding gives 60 on 9 December | site/data/interview/coding-topics-5.js:32 coding#history more 2 | run in PG16 and DuckDB | Correct | |
| Days with sales flag 3 products, empty days as 0 flag 4; dairy 2, bakery and produce 1; rnk <= 2 returns all three | site/data/interview/coding-topics-5.js:35-53 coding#history more 3, next 2-3; p60 | run in PG16 and DuckDB | Correct | |
| `SUM(revenue) / (date - MIN(day))` equals the spine averages | site/data/interview/coding-topics-5.js:66 coding#history more 5 | run in PG16: 10, 10, 5, 40, 10 both ways | Correct | |
| dbt singular test: a select returning failing rows, saved in tests, passes on none | site/data/interview/coding-topics-5.js:67 coding#history more 5, checks 3, next 4 | https://docs.getdbt.com/docs/build/data-tests | Correct | |
| LAG rule flags events 3, 4 and 7; `<>` misses event 4; ordering by ts only is not fixed | site/data/interview/coding-topics-5.js:54-65 coding#history more 4; site/data/interview/coding-practice.js:138 p61 | run in 3 engines | Correct | |
| Share of broken copies: North 2 of 3, South 1 of 2 | coding#history more 5 | run in 3 engines | Correct | |
| "8 of 87 ... Four are in Rolling distinct users ..." | site/data/interview/coding-topics-5.js:11 coding#history why | research_notes/Data AI interview question bank/sql.md: the 8 are SQL-002, 006, 011, 013, 040, 045, 047, 061; the dates topic holds 2, not 4 | Imprecise, fixed | Names all 8 rows and where each is taught |
| Comparing a row with its own past is 8 of 87 | site/data/interview/coding-review.js:46 | same set | Correct | |
| Dedupe then FULL OUTER JOIN: t1 to t3 match, t4 10 cents apart, t5 only theirs | site/data/interview/coding-topics-5.js:102-118 coding#reconcile more 1 | run in 3 engines | Correct | |
| Summing copies gives t1 2,000 against 1,000 and t2 2,500 against 5,000 | site/data/interview/coding-topics-5.js:118, coding#reconcile next 1; site/data/interview/coding-practice.js:140 p62 | run in 3 engines | Correct | |
| Raw sums 4,700 and 6,490, deduped 3,700 and 3,990, gap 290 | site/data/interview/coding-topics-5.js:122 coding#reconcile more 2 | run in 3 engines | Correct | |
| `WHERE a.amount <> b.amount` drops t5 | coding#reconcile breaks 3 | run in 3 engines | Correct | |
| 0.1 + 0.2 = 0.3 false in float8, true in numeric | site/data/interview/coding-topics-5.js:121 coding#reconcile more 2; site/data/interview/coding-practice.js:117 p51 | run in PG16 and DuckDB; https://www.postgresql.org/docs/current/datatype-numeric.html | Correct | |
| Reconciling is 3 of 87 (SQL-060, 062, 037) | site/data/interview/coding-topics-5.js:99 | research_notes/Data AI interview question bank/sql.md | Correct | |
| Receipt matcher: r2-t1 and r1-t2 one to one; the Amazon pair 0.55, then 0.50, goes to review; the 13-day and Uber charges unmatched | site/data/interview/coding-topics-5.js:160 coding#reconcile more 4 | run in Python 3.14.2 (0.545 and 0.495 before rounding) | Correct | |
| NOT IN against a NULL returns 0 rows, NOT EXISTS 1 | site/data/interview/coding-practice.js:20 p4 | run in 3 engines; PG functions-subquery | Correct | |
| `SELECT 1/2` is 0 in PostgreSQL and SQLite | site/data/interview/coding-practice.js:16 p2 | run | Correct | Added the engines that give 0.5 |
| "Why can't you write COUNT(DISTINCT user_id) OVER (ORDER BY day ROWS 6 PRECEDING)?" | site/data/interview/coding-practice.js:49-50 p18 | run; Snowflake COUNT docs | Imprecise, fixed | DuckDB and Snowflake allow it, and ROWS 6 PRECEDING is 7 rows, not 7 days |
| A MERGE with two source rows for a key fails "in PostgreSQL and, by default, in Snowflake" | site/data/interview/coding-review.js:18 | run in PG16 and DuckDB; Snowflake MERGE docs | Imprecise, fixed | Key already in the target; a new key is inserted twice; DuckDB kept one row |
| "A window function cannot count distinct users" | site/data/interview/coding-review.js:19-20 | as for coding#dates breaks 2 | Imprecise, fixed | Title starts "In PostgreSQL"; SQL Server and MySQL added; "ending on it" |
| `1/2` is 0 in PostgreSQL and SQLite | site/data/interview/coding-review.js:12 | as for coding#having more 2 | Imprecise, fixed | Adds SQL Server, DuckDB, MySQL, Snowflake, BigQuery |
| "COUNT(*) = 3 also passes a customer who paid three times by card (tested)" | site/data/interview/coding-review.js:14 | the tested case was once by card and twice by gift card | Imprecise, fixed | Now the tested case |
| An Amazon BIE candidate was asked the four join counts | site/data/interview/coding-review.js:8 | research_notes/Data AI interview question bank/sql.md SQL-007 | Correct | |
| "Tested" means SQLite 3.54 and PostgreSQL 16 | site/data/interview/coding-sources.js:33 footer | several notes now cite DuckDB 2.0.1 runs | Imprecise, fixed | Footer also names DuckDB 2.0.1 |
| Eleven new official sources for the dialect notes | site/data/interview/coding-sources.js:137-147 | each page fetched | Added | sf-count, sf-qualify, ms-divide, ms-over, mysql-alias, mysql-window, mysql-div, sf-arith, bq-ops, duck-merge, spark-select |
| SQL-004 (move WHERE into ON) Covered | research_notes/Data AI interview question bank/coverage-sql.md:23, 412 | coding#fanout ON/WHERE table and next 3; p5 | Correct | |
| SQL-007 (four join counts, COUNT(1)) Covered | research_notes/Data AI interview question bank/coverage-sql.md:536 | coding#fanout; p0, p1, p49 | Correct | |
| SQL-013 (below the three before, then a dashboard) Covered | research_notes/Data AI interview question bank/coverage-sql.md:537 | coding#history, next 1; p58, p59 | Correct | |
| SQL-016 (GROUP BY against windows, optimizing) Covered | research_notes/Data AI interview question bank/coverage-sql.md:35 | coding#speed next 3; bi#speed; q sql-04 | Correct | |
| SQL-035 (fewer scans) Covered | research_notes/Data AI interview question bank/coverage-sql.md:421 | coding#speed; p25 | Correct | |
| SQL-040 (today against own earlier average, top 5 with ties) Covered | research_notes/Data AI interview question bank/coverage-sql.md:539 | coding#history more 3, next 2-3; p60 | Correct | |
| SQL-045 (return after checkout rule) Covered | research_notes/Data AI interview question bank/coverage-sql.md:540 | coding#history more 4, next 4; p61 | Correct | |
| SQL-051 (Hive daily active users) Covered | research_notes/Data AI interview question bank/coverage-sql.md:541 | coding#debug four faults; p50 | Correct | |
| SQL-052 (which rows a query returns) Covered | research_notes/Data AI interview question bank/coverage-sql.md:71 | q sql-06, sql-12, sql-16, sql-18, dai-sql-08, dai-sql-09 | Correct | |
| SQL-060 (reconciliation round) Covered | research_notes/Data AI interview question bank/coverage-sql.md:79 | coding#reconcile with the finance follow-up | Correct | |
| SQL-071 (subquery, CTE, correlated subquery) Covered | research_notes/Data AI interview question bank/coverage-sql.md:90, 435 | coding#speed | Correct | Role tag left to the coordinator |
| SQL-079 (join types, query order, time zones) Covered | research_notes/Data AI interview question bank/coverage-sql.md:98 | coding#debug order table; coding#dates next 3; q sol-sql-07, ae-sql-06 | Correct | Role tag left to the coordinator |
| SQL-080 (lost rows; store and national promotions) Covered, but the national join condition was not written | research_notes/Data AI interview question bank/coverage-sql.md:99, 437 | coding#fanout next 1-2; coding#debug | Added | Next 1 now gives `(p.store_id = s.store_id OR p.store_id IS NULL)` (tested, 4 rows) |
| SQL-081 (first cancellation never followed) Covered | research_notes/Data AI interview question bank/coverage-sql.md:100 | scen dai-sql-s07 | Correct | Role tag left to the coordinator |
| SQL bank of 86 scored rows: 52/31/3, then 79/7/0, then 86/0/0 | research/46-question-bank-data-ai-2026-12-23.md:85, research/46-question-bank-data-ai-2026-12-23.md:99; research_notes/Data AI interview question bank/coverage-sql.md:110, 458, 532 | recounted from coverage-sql.md section 1 and the change tables | Correct | |
| Topic 4 joins: 33 rows, 23 Covered before, 32 now, 1 not scored (SQL-044) | research/46-question-bank-data-ai-2026-12-23.md:110, research/46-question-bank-data-ai-2026-12-23.md:137 | recounted | Correct | |
| Topic 8 totals: 27 rows, 20 before, 27 now | research/46-question-bank-data-ai-2026-12-23.md:114, research/46-question-bank-data-ai-2026-12-23.md:153 | recounted | Correct | |
| Dates 22 and window functions 18, all Covered | research/46-question-bank-data-ai-2026-12-23.md:190, research/46-question-bank-data-ai-2026-12-23.md:313; research_notes/Data AI interview question bank/counts-and-top-topics.md:84 | recounted (windows 12 Covered before) | Correct | |
| Topic 22 titled "(ranking, LAG, running totals)" but counts only sql-window-rank and sql-window-lag | research_notes/Data AI interview question bank/counts-and-top-topics.md:84 | research_notes/Data AI interview question bank/sql.md: the 4 sql-running-total rows (SQL-034, 037, 077, 086) are not counted | Imprecise, fixed | Title says the running total rows are not counted |
| Joins follow-up chain | research/46-question-bank-data-ai-2026-12-23.md:139 | research_notes/Data AI interview question bank/sql.md Key question 2, chains 2 and 6 | Correct | |
| Totals follow-up chain | research/46-question-bank-data-ai-2026-12-23.md:155 | research_notes/Data AI interview question bank/sql.md Key question 2, chain 1 and other follow-ups | Correct | |
| "9 of 13 analyst postings and every BI and data engineer posting" name SQL | research/46-question-bank-data-ai-2026-12-23.md:17, research/46-question-bank-data-ai-2026-12-23.md:324 | research_notes/Data AI interview question bank/job-postings-depth.md:130, 139, 172, 200 | Correct | |
| SQL rows by role: 55 data engineer, 11 data analyst, 14 BI | research/46-question-bank-data-ai-2026-12-23.md:66, research/46-question-bank-data-ai-2026-12-23.md:324, research/46-question-bank-data-ai-2026-12-23.md:332, research/46-question-bank-data-ai-2026-12-23.md:338 | recounted roles in research_notes/Data AI interview question bank/sql.md (the India BIE intern SQL-020 is under Mixed) | Correct | |
| PostgreSQL 19 came out on 2026-11-19 and has no QUALIFY | research_notes/Data AI interview question bank/coverage-sql.md:391 | https://www.postgresql.org/docs/release/ ("November 19, 2026: PostgreSQL 19 Released!"); current sql-select has no QUALIFY | Correct | |
| "Section 4, items 1 to 3, still stand" | research_notes/Data AI interview question bank/coverage-sql.md:526 | site/data/guide/data-ai.js (question-level count now given), site/data/guide/analyst.js (windows More important; alias "in PostgreSQL"); research/46-question-bank-data-ai-2026-12-23.md:268 | Outdated, fixed | Dated: all three were changed later that day |
| "Snowflake-only syntax (QUALIFY, FLATTEN, MERGE)" | research_notes/Data AI interview question bank/sql.md:18 | BigQuery, DuckDB and Spark 4.2 have QUALIFY; PostgreSQL 15 added MERGE | Imprecise, fixed | "Snowflake syntax such as ...; QUALIFY and MERGE also exist in other engines" |
| data-ai.js: QUALIFY in "Spark 4.2 and later" | site/data/guide/data-ai.js (Check yourself) | Spark SQL SELECT manual: in 4.2.0 and 4.3.0, not in 4.1.0 | Correct | Not my file; no change needed |
| The coding guide cites 157 sources | research/46-question-bank-data-ai-2026-12-23.md:199 | node check-data.js now reports 170 (my 11 new and others' additions) | Left open | The coordinator updates the count when all reviewers finish |
| "39 US job postings read the same week" | site/data/interview/coding-sources.js:33 footer | research_notes/Data AI interview question bank/job-postings-depth.md:3 says 44 postings | Left open | Not a SQL fact; for the coordinator or the python reviewer |

Counts
- Claims checked: 166
- Correct: 126
- Wrong: 2 (all fixed)
- Outdated: 1 (fixed)
- Imprecise: 29 (all fixed)
- Fixed in total: 32
- Added: 5
- Tag changed: 1
- Left open: 2
- Not verifiable: 0

## Python, pandas and puzzles in the coding guide (reviewer "python")

Run with Python 3.14.2 (`/usr/local/bin/python3` and a 3.14 venv with pytest 9.2.0, pydantic 2.14.4, FastAPI 0.168.4, Starlette 1.11.2, SQLModel 0.0.51, httpx 0.29.0, sortedcontainers 2.4.0, matplotlib 3.11.2); pandas 3.1.2, NumPy 2.5.5 and pyarrow 27.0.0 in the shared venv (Python 3.12.12); pandas 2.2.2, NumPy 1.26.4 and pyarrow 14.0.2 in a comparison venv. Every code block was extracted from the data files and run as written, with made-up data where the guide does not show it.

| Claim | Where | Source | Verdict | Fix |
|---|---|---|---|---|
| Top 2 products: `[('oil', 9), ('jam', 6)]`; `most_frequent` gives `['tea','jam']` and `[]` | site/data/interview/coding-topics-2.js:349 coding#plain more 0 | Run, Python 3.14.2, 6 made-up orders | Correct | |
| Top 2 per region appends one (units, product) per order, so a product with two orders in a region can fill both places (West gave `['oil', 'oil']`) | coding-topics-2.js:367 coding#plain more 0, next 2 | Run, Python 3.14.2 | Wrong, fixed | Total per region and product first with `defaultdict(Counter)`, then sort; same output on the example |
| `most_common` lists equal counts in the order first seen | coding-topics-2.js:378 coding#plain | docs.python.org/3/library/collections.html | Correct | |
| Dicts keep insertion order, and updating a key does not move it | coding-topics-2.js:383 coding#plain | docs.python.org/3/library/stdtypes.html (dict) | Correct | |
| Rollout: lift 2 points, z 2.02, p 0.043 ship; errors 1% to 2% stopped; 200 per group p 0.52 | coding-topics-2.js:413 coding#plain more 3 | Run, Python 3.14.2 (p 0.523) | Correct | |
| ETL: 6 lines give 2 rows and 2 bad lines with numbers; `props.geo.country` is US; a rerun writes an identical file; folder holds only `part.jsonl` | coding-topics-2.js:454 coding#etl more 0 | Run, Python 3.14.2 | Correct | |
| ETL: "one bad line" never stops the load | coding-topics-2.js:454 coding#etl more 0, breaks 1 | Run: a valid JSON line that is not an object (`null`, `[1, 2]`) raised AttributeError in `flatten` | Imprecise, fixed | Added an `isinstance(obj, dict)` check that records "not an object" |
| `json.loads` raises `JSONDecodeError`, a subclass of `ValueError` | coding-topics-2.js etl more 1 | Run; docs.python.org/3/library/json.html | Correct | |
| `json_normalize` joins nested names with a dot by default | coding-topics-2.js etl more 1 | Run, pandas 3.1.2 (`a.b.c`); pandas json_normalize docs (sep='.') | Correct | |
| 100,000-row file totals 450,000; `tail` right with a 16-byte block; 2-line file asked for 5 gives both | coding-topics-2.js:525 coding#bigfile more 0 | Run, Python 3.14.2 (also UTF-8 across blocks, CRLF, no final newline, empty file) | Correct | |
| `tail(path, 0)` | coding-topics-2.js:540 coding#bigfile more 0 | Run: `[-0:]` returned every line of the last block | Wrong, fixed | Return `[]` when n <= 0; note says so |
| `itertools.batched` is 3.12 and later, last batch may be shorter | coding-topics-2.js bigfile more 1 | docs.python.org/3/library/itertools.html; run | Correct | |
| Text mode seeks from the end only with offset zero | coding-topics-2.js bigfile more 1 | Run: `UnsupportedOperation: can't do nonzero end-relative seeks`; io docs | Correct | |
| `read_csv(chunksize=)` returns an iterator of DataFrames | coding-topics-2.js bigfile more 1 | Run, pandas 3.1.2 (TextFileReader) | Correct | |
| `sum(g)` gave 6 then 0; generator object under 1 KB | coding-topics-2.js bigfile breaks 3, next 3 | Run: 6, 0; `sys.getsizeof` 264 bytes | Correct | |
| Parquet: 8 texts in 2 row groups, batches of 3 give 3, 3, 2; 4 kept; SHA-1 is 20 bytes | coding-topics-2.js bigfile next 4 | Run, pyarrow 14.0.2 and 27.0.0 | Correct | Label now names both versions |
| Retry code: 5 items in 5 calls, waits 2.0 then random; page loop raises; 404 raises at once | coding-topics-2.js:593 coding#api more 0 | Run, Python 3.14.2, fake server | Correct | |
| Retry code honors `Retry-After` | coding-topics-2.js:593 coding#api more 0 | RFC 9110 10.2.3 (HTTP-date or delay-seconds); run: a date raised ValueError from `float()` | Wrong, fixed | New `wait_for` reads seconds or an HTTP date, falls back to jitter; tested 30 s ahead, past date, garbage |
| 429 means too many requests and MAY carry Retry-After | coding-topics-2.js coding#api more 1 | RFC 6585 section 4 | Correct | |
| Retry-After is a number of seconds or a date | coding-topics-2.js coding#api more 1 | RFC 9110 10.2.3; MDN | Correct | |
| Merge check: MergeError text, `_merge` both 4 and left_only 1, 150 = 150, 2026-09 reindexed to 0; without the check 6 rows and 170 | coding-topics-2.js:676 coding#pandas more 0 | Run, pandas 3.1.2 and 2.2.2 | Correct | Title now says tested in both. pandas 3.1.2 adds the repeated keys after the same first line; noted |
| `groupby('segment')` drops the missing key; `dropna=False` keeps it; transform share keeps one row per order | coding-topics-2.js coding#pandas more 0, 1 | Run, pandas 3.1.2 and 2.2.2 | Correct | |
| `validate` options and `indicator` values `left_only`, `right_only`, `both` | coding-topics-2.js coding#pandas more 1 | pandas 3.1.2 merge docs | Correct | |
| `pivot_table` `fill_value` applies after aggregation; default `aggfunc` mean; `observed` default True since 3.0 | coding-topics-2.js coding#pandas more 1 | pandas 3.1.2 pivot_table docs ("Changed in version 3.0.0") | Correct | |
| `Series.mode` returns ties sorted (jam, tea) | coding-topics-2.js coding#pandas more 1, p38 | pandas 3.1.2 docs ("in sorted order"); run in 3.1.2 and 2.2.2 | Correct | |
| pandas 3.0 (January 2026): `str` dtype by default, copy on write, chained assignment stops working | coding-topics-2.js:703 coding#pandas more 1 | pandas whatsnew v3.0.0 (January 21, 2026) | Correct | |
| Example `df[df.x > 0]['y'] = 1` "stops working" in pandas 3 | coding-topics-2.js:703 coding#pandas more 1 | Run: it never worked, also not in 2.2.2 (SettingWithCopyWarning, no change) | Imprecise, fixed | Example is now `df['y'][df.x > 0] = 1`: changed df in 2.2.2, nothing in 3.1.2 with `ChainedAssignmentError`; `.loc` works in both |
| "They were not run in pandas 3 itself" | coding-topics-2.js:703 coding#pandas more 1 | Rerun in pandas 3.1.2 | Outdated, fixed | Now says run in 3.1.2 and 2.2.2, same numbers, `str` columns |
| Allocation: east 0.75, west 0.455 x 200 about 91, raw plan all 10 to east, cap 4 gives west 4, north 4, east 2 | coding-topics-2.js:705 coding#pandas more 2 | Run, pandas 3.1.2 and 2.2.2 | Correct | Label updated |
| pandas groupby: analyst 2/2/3.0, engineer 3/2/5.0 | coding-topics-2.js:728 coding#pandas more 3 | Run, pandas 3.1.2 and 2.2.2 | Correct | Label updated |
| PySpark columns `count(1)`, `count(years)`, `avg(years)`; `count(expr('*'))` counts every row, `count(col)` skips nulls | coding-topics-2.js:728 coding#pandas more 3, p83 | PySpark 4.3.0 functions.count docs examples | Correct | Kept "checked against the docs, not run": no working Java on this Mac |
| Template outputs: two sum [2, 3], [0, 1], None; anagram groups; subarrays 3 | coding-topics-3.js:12 coding#hashmap more 0, p26, p45 | Run, Python 3.14.2; subarray count matched brute force on 3,000 random lists | Correct | |
| Sorted map floor 1030 / None, range 1030 and 1100; SortedDict agrees | coding-topics-3.js coding#hashmap more 3, p81 | Run, Python 3.14.2 with sortedcontainers 2.4.0 | Correct | |
| Lock demo: opposite orders, A times out and B finishes; one order, both finish; same on 5 runs | coding-topics-3.js coding#hashmap more 3, p80 | Run 5 times: {A: False, B: True} 0.6 s; both True 0.2 s | Correct | |
| Deadlock's four conditions; `acquire(timeout=)` returns False | coding-topics-3.js coding#hashmap more 2 | OSTEP ch. 32; threading docs | Correct | |
| `bisect` search O(log n) but list insert O(n) | coding-topics-3.js coding#hashmap more 3 | bisect docs | Correct | |
| Two-hop recommendations (di 2, ed 1; empty for a user who follows nobody); library events 1 and 3 | coding-topics-3.js coding#hashmap next 2, 4; p63 | Run on a rebuilt graph, Python 3.14.2 | Correct | |
| `max_water` 49, `pair_sum_sorted` (0, 4), `is_palindrome` True for 'Top spot!' and '' | coding-topics-3.js coding#twoptr more 0, p12, p28 | Run; water matched every pair on 3,000 random lists | Correct | |
| Remove duplicates in place from [1,1,2,3,3,3,5] leaves 4 values | coding-topics-3.js coding#twoptr next | Run | Correct | |
| `max_sum_k` 8 and -7, agreed with slow version on 2,000 lists; `longest_unique` 3, 1, 2, 0; `most_in_window` 4; shortest run sum >= 7 is 2 | coding-topics-3.js coding#window more 0, next; p27 | Run, Python 3.14.2 | Correct | |
| Merge [[1,7],[8,10],[15,18]]; rooms 2 and 1 | coding-topics-3.js coding#intervals more 0, p29, p30 | Run; rooms matched a sweep on 3,000 random cases | Correct | |
| `free_slots` | coding-topics-3.js:276 coding#intervals more 0 | Run: a meeting from 18 to 19 in a 9 to 17 day gave a free slot from 9 to 18 | Wrong, fixed | Cap the slot at day end and stop once the day is full; matched a half-hour brute force on 5,000 cases |
| Free slots "on the example" (example not shown) | coding-topics-3.js coding#intervals next 2 | Run on rebuilt busy times | Imprecise, fixed | Answer now gives the busy times and the 16 to 18 case |
| SQL driving blocks 98 raw minutes to 70 | coding-topics-3.js coding#intervals next 3 | coding#islands note says the same | Correct | Number owned by the sql reviewer |
| top k per group [2, 1]; `least_time` 8, 13, 5; merge sorted lists | coding-topics-3.js coding#heap more 0, p39 | Run; `least_time` matched a heap simulation on 5,000 random cases | Correct | |
| `nlargest`/`nsmallest` best for small n, `min`/`max` for n of 1; `heap[0]` smallest; max-heap functions added in 3.14 | coding-topics-3.js coding#heap more 1, p9 | heapq docs (Python 3.15.3 docs: "Added in version 3.14") | Correct | |
| Recall at 3 is 0.75 with the money-back miss | coding-topics-3.js coding#heap more 2, p79 | Run on 6 rebuilt articles: 0.75 | Correct | |
| Recall at 1 was 0.25 | coding-topics-3.js:381 coding#heap more 2 | Depends on the 6 articles, which are not shown; my rebuilt set gave 0.5 | Not verifiable | Data not in the repo; left as is |
| Running median 5, 3.5, 5, 3.5 | coding-topics-3.js coding#heap next 3 | Run | Correct | |
| k most frequent words "a and b on the example" (not shown) | coding-topics-3.js coding#heap next 4 | Run | Imprecise, fixed | Words now given: b, a, c, a, b, d |
| BFS grid 7; keys corridor 8 and -1; state must include keys | coding-topics-3.js coding#bfs more 0, next 3, p40 | Run; BFS without keys in the state returned -1 on the corridor | Correct | |
| Cost O(rows x cols x 2^keys) | coding-topics-3.js coding#bfs more 0 | Each (cell, key set) is queued once | Correct | |
| `course_order` [0,1,2,3], loop gives []; Kahn's method same order; `CycleError` | coding-topics-3.js coding#bfs more 1, p46 | Run; graphlib docs | Correct | |
| Islands 2 "for the 3 by 3 example" (not shown) | coding-topics-3.js coding#bfs next 1 | Run | Imprecise, fixed | Grid now given |
| Components: 2 for 5 nodes with edges 0-1, 1-2, 3-4 | coding-topics-3.js coding#bfs next 2 | Worked out | Correct | |
| `palindrome_splits('aab')`, 'aaaa' has 8; `combo_sum` [[2,2,3],[7]]; 8 subsets; recursion limit 1000 | coding-topics-3.js coding#backtrack more 0, next; p44 | Run, Python 3.14.2 | Correct | |
| Climbing 25 steps: 242,785 calls plain, 26 cached, 23 hits; a list raises TypeError | coding-topics-3.js coding#backtrack next 4, p53 | Run, Python 3.14.2 (`CacheInfo(hits=23, misses=26)`) | Correct | |
| Tree: depth 4, levels 1; 2, 3; 4, 5, 6; 7; LCA "2 for nodes 4 and 7 on the example" | coding-topics-3.js coding#tree more 0, next 2 | Run: the LCA depends on where 7 hangs (4, 2 or 1); the tree was not shown | Imprecise, fixed | Note now gives the tree shape (7 under 5), which gives depth 4, those levels and LCA 2 |
| 5,000-node chain raises RecursionError; queue version handles it; bounds catch a 6 under the 3 of a 5 | coding-topics-3.js coding#tree more 0, breaks 1 | Run, Python 3.14.2 | Correct | |
| Settle: Cy pays Ann 50, Bo pays Di 10; greedy makes 4 on [4,3,-3,-2,-2], 3 are enough | coding-topics-3.js coding#greedy more 0, p32, p41 | Run, Python 3.14.2 | Correct | |
| `fewest_transfers` gives 3 and agrees with a subset count on 300 random cases | coding-topics-3.js coding#greedy more 1, p75 | Run: 300 of 300 agreed with a bitmask DP of zero-sum groups | Correct | |
| Coins: {1,5,10,25} 63 gives 6 both ways; {1,3,4} 6 gives 3 against 2 | coding-topics-3.js coding#greedy more 2 | Worked out | Correct | |
| LRU dry run (put 1, put 2, get 1, put 3, get 2 gives -1) | coding-topics-3.js coding#lru more 0, next 2, p31 | Run | Correct | |
| OrderedDict and linked versions agree on 2,000 random steps, answers and key order | coding-topics-3.js coding#lru more 1, p42 | Run: 20 caches x 100 steps, capacities 0 to 4 | Correct | |
| TTL: there at 9, gone at 10 | coding-topics-3.js coding#lru more 2 | Run with a fake clock | Correct | |
| OrderedDict docs name LRU caches as a use; `move_to_end`, `popitem(last=False)` | coding-topics-3.js coding#lru more 0 | collections docs ("suitable for implementing various kinds of LRU caches") | Correct | |
| `time.monotonic` cannot go backward; `lru_cache` needs hashable arguments | coding-topics-3.js coding#lru more 2, next 4 | time and functools docs | Correct | |
| Fixed window allows 4, sliding log 2 for requests at 9, 9.5, 10, 10.5; bucket 3 then refuse, 1 at time 1, half token at 0.5 fails, 3 after quiet | coding-topics-3.js coding#ratelimit more 0, next 1, p43 | Run with a fake clock | Correct | |
| Bank: top spenders a(30), c(30); a 100 at time 6, 70 at time 7; failed transfer of 500 changes nothing | coding-topics-4.js:10 coding#classes more 0, next 1 | Run, Python 3.14.2 | Correct | |
| Rules as data: ('block', ['big_charge', 'risky_country']); missing amount allowed; `=>` caught by `validate` | coding-topics-4.js coding#classes more 1 | Run | Correct | |
| Inheritance: maps and coffee tied; missing `super().__init__` gives AttributeError; missing `put` gives TypeError; dict and SQLite storage agree | coding-topics-4.js coding#classes more 2, p52 | Run, Python 3.14.2; abc docs | Correct | |
| Card types: 2221 and 2720 Southpay, 2721 None, 12 digits starting with 4 None | coding-topics-4.js coding#classes more 3, p64 | Run | Correct | |
| Rule parser: `and` binds tighter; errors raise ValueError; 500 random rules agree with Python and/or | coding-topics-4.js coding#classes more 5, p77 | Run: 500 of 500 agreed with `eval` of the same text | Correct | |
| Store levels: ttl 5 set at 2 there at 6, gone at 7, out of `scan`; delete missing returns False | coding-topics-4.js:252 coding#stages more 0 | Run | Correct | |
| Store: `ts + ttl if ttl else None` | coding-topics-4.js:259 coding#stages more 0 | Run: a ttl of 0 never expired | Imprecise, fixed | `None if ttl is None else ts + ttl`; a ttl of 0 now expires at once |
| Repo bugs: 5 tests, 4 fail, 2 with the same ValueError; after A, 2 fail and "total twice" passes because both calls return 0; after B and C, 0 fail | coding-topics-4.js:320 coding#debugrepo more 0 | Run with pytest 9.2.0 on 5 rebuilt tests: 4 failed, then 2, then 0, as stated | Correct | |
| "pytest is not installed on the test machine" | coding-topics-4.js:347 coding#debugrepo more 0 | pytest 9.2.0 installed and run | Outdated, fixed | Note now says the results came from pytest 9.2.0 |
| Watch list: `str(w)` sends "0", which is truthy in JavaScript; `bool(w)` fixes it | coding-topics-4.js coding#debugrepo more 2, p84 | Run: SQLite + Python, page logic in Node 20.20.2; MDN truthy | Correct | |
| Review: three calls give {'x': 10.0}, then x and y, then {} | coding-topics-4.js coding#review more 0 | Run | Correct | |
| Parametrized tests block runs as shown | coding-topics-4.js:512 coding#tests more 0 | Run with pytest 9.2.0: NameError, `max_sum_k` and `slow_max_sum_k` were never imported or defined | Wrong, fixed | Added the import and a 3-line slow version; 8 tests pass |
| Tests "run in plain Python, since pytest is not installed" | coding-topics-4.js coding#tests more 0 | pytest 9.2.0 | Outdated, fixed | Now "tested with pytest 9.2.0 on Python 3.14" |
| `parametrize` runs one test per row; `tmp_path` gives a `pathlib.Path` folder per test | coding-topics-4.js coding#tests more 0, 2 | pytest docs | Correct | |
| Canva replaced its CS fundamentals screen with AI-assisted coding for backend and frontend roles; tools Copilot, Cursor, Claude; looks for clarifying questions and fixing AI code; quote "This isn't about letting AI do all the work." | coding-topics-4.js:453 coding#airound why, more 3 | canva.dev post, June 11, 2025 | Correct | |
| AngelList interview ships to production | coding-topics-4.js:453 coding#airound why | AngelList blog, May 15, 2026: take-home, Claude assistant provided, PR merged to main | Imprecise, fixed | Says take-home, Claude provided, PR to production; source title now dated (was "not reread here") |
| Elicit "does not say whether AI tools are allowed" | coding-topics-4.js:453 coding#airound why | Elicit post of January 11, 2024 encourages coding assistants in moderation | Imprecise, fixed | Added that post as `elicit-ai` and one sentence |
| Job service: pending x4; then running, running, pending, cancelled; end done, failed (timed out), failed (refused), cancelled; cancel while running; unknown id None | coding-topics-5.js:197 coding#service more 0, p76 | Run, Python 3.14.2 | Correct | |
| Job service re-raises the worker's own cancellation | coding-topics-5.js:241 coding#service more 0 | Run: a job cancelled and its worker stopped at the same moment left the worker running; asyncio docs (`Task.cancelling()` tells the cases apart) | Wrong, fixed | Added `or asyncio.current_task().cancelling()`; worker now stops; note says so |
| Event loop keeps only weak references to tasks; `asyncio.timeout` cancels and raises TimeoutError; re-raise CancelledError after clean-up | coding-topics-5.js coding#service more 0, 1, breaks; p54 | asyncio-task docs (3.15.3 docs) | Correct | |
| `asyncio.Queue` with `task_done` and `join` | coding-topics-5.js coding#service more 0 | asyncio-queue docs | Correct | |
| Stream log: model sent one, model sent two, model call closed, client left: cancelled, cleaned up | coding-topics-5.js:255 coding#service more 1 | Run, Python 3.14.2 | Correct | |
| SSE type `text/event-stream`, each message ends with a blank line | coding-topics-5.js coding#service more 1 | MDN SSE; run | Correct | |
| FastAPI block "checked against the docs, not run; FastAPI is not installed here" | coding-topics-5.js:265 coding#service more 2 | Run with FastAPI 0.168.4, Starlette 1.11.2, uvicorn 0.58.0: id, status, 404; a client that closed after 3 chunks left the same clean-up log | Outdated, fixed | Label and note now say tested, with the result |
| FastAPI docs: a generator can only be cancelled at an `await`; `request.is_disconnected()` | coding-topics-5.js coding#service more 2 | fastapi.tiangolo.com custom-response ("An async task can only be cancelled when it reaches an await"); Starlette docs | Correct | |
| (missing) FastAPI's built-in SSE class | coding-topics-5.js coding#service more 2 | FastAPI SSE tutorial: `EventSourceResponse`, added in 0.135.0, 15-second keep-alive ping, `Cache-Control: no-cache`; run under uvicorn | Added | One sentence and source `fa-sse` |
| http.server: client read 3 and closed, next write went through, the one after raised BrokenPipeError (3 runs); not for production | coding-topics-5.js:302 coding#service more 4 | Run 3 times, Python 3.14.2 (server wrote 4, then BrokenPipeError); http.server docs warning | Correct | |
| Pydantic: old request gets 'normal'; required field gives `missing`; extra fields ignored by default | coding-topics-5.js:338 coding#apibuild more 0, p57 | Run, pydantic 2.14.4; pydantic models docs | Correct | Label was pydantic 2.5.3 on 3.12.4; now 2.14.4 on 3.14 |
| Refunds: k1 2,000; repeat same answer; k2 4,000; k3 refused; k1 with another amount refused | coding-topics-5.js coding#apibuild more 1, next 1, p65 | Run, Python 3.14.2 | Correct | |
| Stripe saves status and body, returns them on retry, errors on different parameters, removes keys after 24 hours | coding-topics-5.js:379 coding#apibuild more 1 | docs.stripe.com/api/idempotent_requests: true "for API v1"; API v2 finishes failed work on retry | Imprecise, fixed | Says API v1, and one sentence on v2 |
| AIP-180: no new required request fields, default keeps old behavior, rename is remove and add | coding-topics-5.js coding#apibuild more 0, p57 | google.aip.dev/180 | Correct | |
| SQLite refused a second insert of the same key | coding-topics-5.js coding#apibuild more 2 | Run (IntegrityError: UNIQUE constraint failed) | Correct | |
| FastAPI with SQLModel "checked against the docs, not run" | coding-topics-5.js:382 coding#apibuild more 2 | Run, FastAPI 0.168.4 and SQLModel 0.0.51 with TestClient: table model, session dependency, add/commit/refresh, get and 404 | Outdated, fixed | Label now says tested, with the result |
| `importlib.metadata.version('pydantic')` returned '2.5.3' | coding-topics-5.js:383 coding#apibuild more 2 | Run: '2.14.4' | Outdated, fixed | Now '2.14.4' |
| Scheduler: fetch, build, docs, test, lint; a cycle and a missing dependency never become ready; duplicate name raises | coding-topics-5.js coding#aitasks more 1, p72 | Run, Python 3.14.2 | Correct | Note now says a smaller priority number runs first and docs had priority -1 (it said "a higher priority") |
| `graphlib` raises ValueError when a node is added after `prepare()` | coding-topics-5.js coding#aitasks more 1, breaks, next 0, p72 | Run ("Nodes cannot be added after a call to prepare()"); graphlib docs ("Raises ValueError if called after prepare()") | Correct | |
| Union-find joins crm-1, shop-7, help-3; email-only dict misses help-3 | coding-topics-5.js coding#aitasks more 2, p73 | Run, Python 3.14.2 | Correct | |
| hand_key block "tested, with `from collections import Counter`" but the block lacked the import | coding-topics-5.js:500 coding#aitasks more 3 | Run: NameError without it | Imprecise, fixed | Import added to the block; note shortened |
| Poker: two pair lost to trips; wheel lost to 6-high straight; equal hands tie; K-K-Q-J-9 beat K-K-Q-J-8; A wins with 4 of 43 | coding-topics-5.js coding#aitasks more 3, next 3, p74 | Run, Python 3.14.2 | Correct | |
| Log search gives lines 1 and 4 for payment and failed | coding-topics-5.js coding#aitasks more 3, next 2, p67 | Run | Correct | |
| Logger: debug dropped, info and error to both handlers, warning dropped after ERROR, ValueError, KeyError | coding-topics-5.js coding#aitasks more 4, p85 | Run; logging docs (levels 10 to 50) | Correct | |
| "AI-allowed coding rounds are 34 of 100 Python questions" | coding-topics-5.js:417 coding#aitasks why | python-coding.md: 36 rows tagged ai-assisted-coding, 2 of them format-only (PY-008, PY-017) | Imprecise, fixed | "36 of 100 ..., and 34 of them name the task"; now matches coding#airound |
| Robot ends at (2, 1) facing east; book events 1 and 3; card prefix 2221 to 2720; courier $25 and $165; reviewers cy, dee, lead | coding-practice.js p63, p64, p66, p68, p69 | Run, Python 3.14.2 | Correct | |
| Parser: `a > 1 or b > 2 and c > 3` gives any of [a > 1, all of [b > 2, c > 3]] | coding-practice.js p77 | Run with the coding#classes parser block | Correct | |
| Receipts one to one: r2 to the 2 December charge, r1 to the other | coding-practice.js p78 | Run with the coding#reconcile block (sql-owned, not edited) | Correct | |
| Floor of 1050 is 1030; smoothed 0.75 against 0.76; z 2.02, p 0.043, and p 0.52 at 200 a group | coding-practice.js p81, p82, p86 | Run | Correct | |
| Deadlock fixed by one lock order; watch list bug in the API's "0" | coding-practice.js p80, p84 | Run earlier (lock demo 5 runs; Node render) | Correct | |
| Nearest point by broadcasting and as a linear layer (W = 2X, b = minus squared length): 2 and 1 | coding-practice.js p34, p70 | Run, NumPy 2.5.5 and 1.26.4; 500 random cases agree with a loop | Outdated, fixed | Labels said NumPy 1.26.4 on Python 3.12.4 only |
| Moving average 2, 3, 4 | coding-practice.js p35 | Run, NumPy 2.5.5 and 1.26.4 | Outdated, fixed | Same label fix |
| merge validate m:1 error; groupby drops missing keys; mode gives jam and tea; size 3 and count 2 | coding-practice.js p36, p37, p38, p83 | Run, pandas 3.1.2 and 2.2.2; mode dtype `str` in 3.1.2, `object` in 2.2.2 | Outdated, fixed | Labels said pandas 2.2.2 with pandas 3 options switched on; now both versions; p83 PySpark part marked not run |
| iter_batches(3) on 8 rows in groups of 5 gives 3, 3, 2 | coding-practice.js p71; coding-topics-2.js:580 | Run, pyarrow 27.0.0 and 14.0.2 | Outdated, fixed | Labels now name both versions |
| SortedDict agrees with the bisect map "on Python 3.12.4" | coding-topics-3.js:91 coding#hashmap | Run with sortedcontainers 2.4.0 on Python 3.14.2 | Outdated, fixed | Python version in the label |
| Header and footer: pandas 2.2.2, NumPy 1.26.4, pyarrow 14.0.2, pydantic 2.5.3 in Python 3.12.4; "not in pandas 3 itself"; lead says FastAPI lines not run | coding-practice.js:1-3; coding-sources.js:18, 33 | What was run in this review | Outdated, fixed | Now: Python 3.14.2 with pytest 9.2.0, pydantic 2.14.4, FastAPI 0.168.4, SQLModel 0.0.51; pandas 3.1.2 and 2.2.2; only PySpark not run |
| PY-079 suffix part: "the site has no suffix or trie item" | coverage-python-coding.md; research/46 section 4 | PracHub listing (Meta, onsite; longest shared suffix with tie rules) | Added | New drill p87 (Less important): a backward trie with the best name at each node; 1,000 random cases agree with a full check; says the only evidence is one senior-level listing; source `p-meta-maze` |
| PY-002 drawing step not taught | coding-topics-5.js coding#apibuild next 2 | c-stripe-swe report (Nov 2026: drawing the route, reading docs, checking took the most time); Matplotlib 3.11.2 quick start | Added | Follow-up now covers the output step: subplots, plot, savefig, a check, and a text map; run with matplotlib 3.11.2; source `mpl-quick` |
| "Dict and string tasks are 12 ... and hash map tasks 8 more" | coding-topics-2.js:342 coding#plain why; coding-topics-3.js:8 coding#hashmap why; coding-review.js:24 | python-coding.md tags: PY-045 has both tags, so 19 distinct rows, not 20 | Imprecise, fixed | "12 ... and hash map tasks 8, with one question in both" |
| Retry "429, 5xx and timeouts" | coding-topics-2.js:589 coding#api what; coding-review.js:28 | RFC 9110 15.6.2: 501 means the server does not support the request, so a retry cannot pass; the code's set is 429, 500, 502, 503, 504 | Imprecise, fixed | Now lists 429, 500, 502, 503, 504; review line adds 501 to the no list |
| Other `why` counts: ETL 4, big files 3, API 6, pointers and windows 2, intervals 4, heap 7, BFS 8, greedy 2, LRU 3, OOP 15, builds 15, repo debugging 10, review 4, testing 5, services 7, app changes 6 | coding-topics-2 to 5 why lines | python-coding.md tag counts and the rows listed; every PY id named matches the bank's employer | Correct | |
| Topic tags: More for heap, BFS, LRU, classes, stages, debugrepo, airound, tests, service, apibuild, aitasks, plain, etl, api, pandas, hashmap; Less for bigfile, twoptr, window, intervals, backtrack, tree, greedy, ratelimit, review | coding-topics-2 to 5 imp | Row counts above; LRU is the most repeated named SWE problem (python-coding.md) | Correct | No tag changed |
| "Only 2 postings name data structures and algorithms, and none prints a coding test" | coding-review.js:44 | job-postings-depth.md:409 (096 and 057) | Correct | |
| Heap 7, BFS 8, repo debugging 10, AI-assisted 36, small services 7; LRU at Shopify, Amazon, Oracle; `time.monotonic` cannot go backward | coding-review.js:32-48 | python-coding.md; Python time docs | Correct | |
| Canva: clarifying questions; find and fix issues in AI code; own tools (Copilot, Cursor, Claude); replaces CS fundamentals for backend and frontend; airport control example | coding-topics-4.js:453; coding-topics-5.js:190; coding-review.js:40; research/46 section 7 | canva.dev post, June 11, 2025 | Correct | |
| Capital One Power Day (Claude in CodeSignal, bug fix then refund feature, card case with changing rules) and the second loop (CodeSignal 600, case, agentic final, reasoning-setting warning) | research/46 section 7; coding#airound, coding#debugrepo | Both PracHub reports read | Correct | |
| "2 candidate reports ... one is from 2026-11" | research/46:283 | Both reports are from November 2026 | Imprecise, fixed | "both are from 2026-11" |
| Shopify: "an easy AI-allowed format" | research/46:286 | Hello Interview page: no difficulty rating; problems "aren't algorithmically hard"; own IDE and AI tools; push to a branch | Imprecise, fixed | Says the design is the test, not that it is easy |
| Coinbase: CodeSignal with one simple problem, AI round graded on prompting, checking and choosing what to keep | research/46:288 | PracHub report, May 2026 | Correct | |
| Meta AI engineer: AI-native round of linked problems, AI suggestions often misleading | research/46:289 | PracHub report (reported Aug 2026) | Correct | |
| AngelList take-home with Claude, then a pull request | research/46:287 | AngelList blog, May 15, 2026 | Correct | |
| "39 rows" of AI-assisted coding | research/46:17, 22, 108; counts-and-top-topics.md:64 | 36 Python rows plus AI-026, AI-118, AI-119 | Correct | |
| "36 of 37 scored rows Covered", PY-079 Shallow | research/46 section 4 item 2 and table | counts file; after the new drill p87 | Outdated, fixed | All 37 Covered; table rows 2, 6, 15 and the totals now 586 Covered, 8 Shallow; Python bank 93/0/0 |
| "34 of the 36 rows with this tag in the Python bank are software engineer rows" | research/46:129; python-coding.md:193 | python-coding.md roles: 32 name a software engineer title; PY-034 and PY-041 are AI engineers; PY-096 and PY-097 are open to several engineering roles | Imprecise, fixed | Gives 32, 2 and 2 |
| Section 8: practical code 30 and AI-assisted 39 rows; algorithm puzzles 24; 21 AI and ML rows in the Python bank | research/46 section 8 | counts-and-top-topics.md | Correct | |
| "What was run": pandas 2.2.2 with pandas 3 options; FastAPI and SQLModel not run | research/46 section 5 | This review's runs | Outdated, fixed | Names the versions run; only PySpark and the Snowflake items stay not run |
| PY-079 listed 2026-04-25 | python-coding.md:93 | The page now shows only "Last updated: May 23, 2026"; its seniority comes from the linked interview report | Not verifiable | Left as is |
| sef-s01 match_payment: (A18, A21), None, (A21, A25); look before store; 1.25 billion pairs for 50,000 | site/data/scen/solution-rounds.js:888 | Run, Python 3.14.2; 50,000 x 49,999 / 2 = 1,249,975,000; the site's 4 checks pass on the model | Correct | Fits code-puzzle |
| sef-s05 busy: [(9, 15), (18, 20)], [(9, 17)], []; needs max | solution-rounds.js:1100 | Run; 5 checks pass on the model | Correct | Fits |
| sef-s15 fewest: 5, -1, 6, 4, 10, 8; BFS by steps would cost 7 on the wet row | solution-rounds.js:1568 | Run; heapq docs | Correct | Fits |
| sef-s16 busiest: Park 4, then Mall, Pier, Zoo at 2 by name; heap pays off only for small k | solution-rounds.js:1598 | Run; heapq docs (nsmallest suits small n) | Correct | Fits |
| sef-s17 fill: 80, 0, 0; greedy by value per kilogram gives 70; loop the weight downward | solution-rounds.js:1626 | Run | Correct | Fits |
| sef-s18 crates: 2, 3, 1, 0; middle parcel counted once | solution-rounds.js:1653 | Run, plus [1, 9, 5] and [4, 4, 4] | Correct | Fits |
| sef-s19 groups: sorted letters as the key; order kept by the dict | solution-rounds.js:1680 | Run | Correct | Fits |
| sef-b05: the stack version says 7 for the square below; moving (1, 0) last gives 1 there and 9 to the right; deque with popleft fixes it | solution-rounds.js:1735 | Run: 7; 1 and 9; fixed BFS gives 1, 1 and 5 | Correct | Fits |
| Sample of Covered rows: PY-003, PY-004, PY-005, PY-007, PY-010, PY-024, PY-033, PY-047, PY-062, PY-069, PY-072, PY-084, PY-087, PY-092 | coverage-python-coding.md:462-492, 604-638 | Opened each named item (debugrepo, stages, classes, ratelimit and p43, review, intervals and p30, greedy, window and p27, heap and p39, bfs, aitasks and p67, p73, apibuild and p57); their code was run here | Correct | 14 rows checked |
| PY-052 Covered by "coding#p17 (the SQL version)" | coverage-python-coding.md:484 | p17 is the latest loan per customer (ROW_NUMBER, top 1); top N per group in SQL is coding#nth next 0 | Imprecise, fixed | Names coding#nth next 0 and p17 |
| PY-067: "Union-find is named, not coded" | coverage-python-coding.md:490 | coding#aitasks more 2 codes union-find (run) | Outdated, fixed | Points to coding#aitasks |
| Retry "429 and the 5xx errors, plus timeouts" | coding-practice.js p14 | RFC 9110 15.6.2 (501: the server does not support the request) | Imprecise, fixed | 429, 500, 502, 503, 504 and timeouts; not 400, 404 or 501 |
| Drills p7 to p13: most_common ties first seen; set lookup; heap[0] smallest, max-heap functions added in 3.14; Gray code 0, 1, 3, 2; bit tricks 1, 6, 12, 3; palindrome; generator 6 then 0 | coding-practice.js p7-p13 | Run, Python 3.14.2; heapq and collections docs | Correct | |
| Drills p26 to p33 and p39 to p57: two sum, anagrams, window, intervals, heaps, BFS and keys, backtracking, tree, greedy, LRU, rate limits, classes, tests, services, idempotency, ring hops | coding-practice.js p26-p57 | Run, Python 3.14.2 (and pytest, pydantic where used) | Correct | |
| p79: recall at 3 is 0.75; word overlap gives the refund articles 0 | coding-practice.js p79; coding#heap more 2 | Run on 6 rebuilt articles | Correct | The recall at 1 of 0.25 in the topic depends on articles not shown | 
| ana-py-01: February store 0, January web 100; ana-py-02: A 0.67, B 1.0; ana-py-03: mode gives store and web | site/data/q/python.js:852, 887, 922 | Run, pandas 3.1.2 and 2.2.2 (same answers; distractors also checked: option 0 gives 5 rows, sum/len gives A 0.4, max gives 'web') | Correct | |
| PY-080 tagged ai-assisted-coding ("AI allowed") | python-coding.md:94 | PracHub listing (Meta, onsite, updated May 23, 2026) does not say AI was allowed and does not link the AI-enabled report that PY-079's listing links | Not verifiable | Left as is; if dropped, the tag has 35 rows |
| Rate limiting: 429, which MAY include Retry-After | coding-topics-3.js coding#ratelimit more, next 2 | RFC 6585 section 4 | Correct | |
| Greedy fails for coins 1, 3 and 4 | coding-review.js phrases | 6 = 4 + 1 + 1 by greedy, 3 + 3 is best (worked) | Correct | |
| "AI-assisted coding rounds (39 rows, almost all software engineer)" | research/46:17 | 32 of the 39 rows name a software engineer title (Python bank roles; AI-026 is an AI engineer, AI-118 and AI-119 are open to several roles) | Imprecise, fixed | "39 rows, 32 of them for software engineer titles" |

### Counts

- Claims checked: 162 rows.
- Correct: 115.
- Wrong, fixed: 6 (free_slots after hours; top 2 per region listing one product twice; `tail(path, 0)`; Retry-After as a date; the tests block that could not run; the job service swallowing its own stop).
- Outdated, fixed: 15 (mostly version labels: pandas 2.2.2 only, NumPy 1.26.4, pyarrow 14.0.2, pydantic 2.5.3, FastAPI and SQLModel "not run"; research/46 "What was run"; coverage totals).
- Imprecise, fixed: 20.
- Added: 3 (drill p87 for PY-079; the drawing step in a coding#apibuild follow-up for PY-002; FastAPI's EventSourceResponse).
- Tag changed: 0.
- Left open: 0.
- Not verifiable: 3 (recall at 1 of 0.25 without its articles; PY-079's listing date; PY-080's "AI allowed").
- Rows rescored: PY-002 and PY-079, Shallow to Covered. Python bank 93/0/0; all banks 586 Covered, 8 Shallow, 0 Missing.
- New source keys: elicit-ai, fa-sse, p-meta-maze, mpl-quick. New drill: p87 (the 88th).
- Not run: PySpark (no working Java on this computer).

## Statistics, tests and cases (reviewer "analytics")

Reviewer: analytics. Date: 2026-12-23. The scripts and outputs (recompute.py, new_numbers.py, sim_regression.py, chisq_vs_z.out, sql/, cfpb/, pages/) were in a scratch folder outside the repository and are not kept. Item ids count from 0 (p0 is the first drill).

| Claim | Where | Source | Verdict | Fix |
|---|---|---|---|---|
| Break-even 12,000 units at a $15 margin; 16,000 lamps for a $60,000 target | site/data/interview/analytics-topics-1.js:23 c-breakeven | recompute.py | Correct | |
| Year 1 profit $120,000; Year 2 with new rent needs 23,000 units | analytics-topics-1.js:33 c-breakeven | recompute.py | Correct | |
| Best price table: $24 gives $135,000, beating $20 ($106,000), $28 ($105,000), $32 ($50,000) | analytics-topics-1.js:33 c-breakeven | recompute.py | Correct | |
| Dividing fixed cost by price gives the wrong 7,500; a $10 cost gives 12,857 | analytics-topics-1.js c-breakeven next | recompute.py | Correct | |
| Rows ST-090, ST-091, ST-100 and ST-117 ask break-even | analytics-topics-1.js:17 c-breakeven why | stats-cases.md ST-117 (a fee bug cost and benefit) | Imprecise, fixed | ST-117 removed from the list |
| Capital One case numbers are read aloud, as how the round works | analytics-topics-1.js:34 c-breakeven; analytics-topics-4.js:217, 241, 245 rd-capone; analytics-review.js:7 | ST-091 (one aced.io report, 2026-06); Capital One BA page | Imprecise, fixed | Now "one candidate reported"; the employer page only says think out loud and keep track of numbers |
| Capital One quote: "thinking out loud, asking clarifying questions and staying organized" | analytics-topics-1.js:34 | capitalonecareers.com cracking the business analyst interview | Correct | |
| Deal loses $4,000 a month (new margin $44,000, lost $18,000 against today) | analytics-topics-1.js:67 c-cannibal | recompute.py | Correct | |
| Volume multiples: 30% off $100/$60 needs 4x; 10% off 1.33x; 25% off $80/$50 3x | analytics-topics-1.js c-cannibal more | recompute.py (old margin / new margin) | Correct | |
| Burgers: keep both $44,000, replace $30,500, gap $13,500; full cost $9.25; 40% margin price $15.42; switch share 37.5%; 9,231 to break even; $11.50 | analytics-topics-1.js c-cannibal | recompute.py | Correct | |
| "If only new customers get it, only they need to cover it" | analytics-topics-1.js:86 c-cannibal breaks | Unit economics: no existing margin is lost | Imprecise, fixed | Volume rule does not apply; each truly new sale still adds the smaller margin |
| 30% off a rental for new renters: "only the new rentals need to cover it" | analytics-topics-1.js:101 c-cannibal next | Same | Imprecise, fixed | "each truly new rental still adds $10" |
| Capital recovery factor 0.1175 (10%, 20 years); $6.87M a year for a $50M farm with $1M running cost | analytics-topics-1.js:112 c-return | Penn State EME 460 Eq. 1-6; recompute.py | Correct | |
| Output needed: 171,825 MWh at $40, 196,371 at $35, 229,099 at $30 (p50) | analytics-topics-1.js:113, 118; analytics-practice.js:114 p50 | recompute.py | Correct | |
| 30-year life: $6.30M a year, 157,599 MWh at $40; simple payback 8.5 years; $45.82 at 150,000 MWh | analytics-topics-1.js c-return | recompute.py | Correct | |
| NPV rule: positive NPV is feasible, pick the highest; eNPV A $14,545 against B $5,455 | analytics-topics-1.js c-return | Penn State EME 801; recompute.py | Correct | |
| p16 NPV about $4,130; p22 about $501,000 a year (CRF 0.2505) | analytics-practice.js:44 p16, :56 p22 | recompute.py | Correct | |
| psu-crf link on e-education.psu.edu | analytics-sources.js:82 | 301 redirect to courses.ems.psu.edu | Outdated, fixed | New URL |
| Voucher cases: exactly $50 gives -$5; $70 gives +$8; regulars -$37.50; 1,000 vouchers -$5,650; break-even regular share 17.6% | analytics-topics-1.js:153 c-deals | recompute.py | Correct | |
| p37 -$2.50 (site keeps 40% of $25); p38 2,500 sign-ups | analytics-practice.js:86 p37, :88 p38 | recompute.py | Correct | |
| Mulch promotion gain $54,000, break-even share 5.6%; loyalty card $164,000 | analytics-topics-1.js c-deals | recompute.py | Correct | |
| Expected values: renew $2M, new $3.8M with SD about $8.3M; tie chance 29%; mix 68 against 60 | analytics-topics-1.js:189 c-ev | recompute.py | Correct | |
| Capacity: 40,000 and 52,000 a week; ride trip $2.30 to the platform, driver $28.13 an hour, 62.5% use | analytics-topics-1.js:244 c-capacity | recompute.py | Correct | |
| Grocery order $4.20; minimum basket $73.64; 23,810 orders for $100,000 | analytics-topics-1.js c-capacity | recompute.py | Correct | |
| p24 23 agents for 1,100 calls | analytics-practice.js:60 p24 | recompute.py | Correct | |
| Income statement: gross 67, operating 15, net 9; 10% lower revenue cuts operating profit 45% | analytics-topics-1.js:285 c-income | SEC beginners' guide; recompute.py | Correct | |
| Season pass: $49.5M, $18.75 a visit, +$2 spend gives $1.2M | analytics-topics-1.js c-income | recompute.py | Correct | |
| p25 gross $6M, operating $2.5M, net $1.5M | analytics-practice.js:62 p25 | SEC beginners' guide | Correct | |
| Revolver $280 a year, transactor no interest; portfolio $50.4M | analytics-topics-1.js:324 c-card | recompute.py | Correct | |
| Ratios and correlation 0.995 in the limit example | analytics-topics-1.js:331 c-card | recompute.py | Correct | |
| Test size about 13,500 accounts per group from the rule of 16 (exact formula 14,190) | analytics-topics-1.js:332 c-card | recompute.py; Evan Miller | Correct | Rule named in the text |
| CFPB: interest is the main revenue; interchange 1.8% of purchases; rewards 1.6 cents a dollar; revolvers pay almost all interest and three-fourths of fees, earn under 30% of rewards | analytics-topics-1.js:314 c-card | CFPB 2023 credit card market report (pdftotext) | Imprecise, fixed | Now says "in its 2023 report"; the December 2025 report repeats 1.6% but gives no new interchange or revolver figures |
| p26 -$16; p51 1% reward rate | analytics-practice.js:64 p26, :116 p51 | recompute.py | Correct | |
| LTV $200 at $10 and 5% churn; 1.7 times the cost; channels $333 and $143 | analytics-topics-1.js:362 c-churn | recompute.py | Correct | |
| "The cost is paid back after 12 months" | analytics-topics-1.js:381 c-churn a | recompute.py: a cohort with 5% monthly churn earns $91.93 of $120 by month 12; payback month 17.9 | Wrong, fixed | One customer who stays: 12 months; a cohort: about 18 months (worked out) |
| p6 $250; p46 churn must fall below 4.5% | analytics-practice.js:22 p6, :106 p46 | recompute.py | Correct | |
| Rule of 16: 2 x (1.96 + 0.84)^2 = 15.68; z values for alpha 0.05 two-sided and 80% power | analytics-topics-2.js:22 ab-design | Evan Miller; Penn State STAT 509 L8 | Correct | |
| 14,400 per group at 10% and 1 point; 7.2 days; 78,400 at 2% | analytics-topics-2.js:22 ab-design | recompute.py | Correct | |
| MDE 1.2 points at 10,000 per group, 0.6 at 40,000; power at half the MDE about 29% | analytics-topics-2.js:30 ab-design | recompute.py (29.3%, unpooled 28.7%) | Correct | |
| MDE definition | analytics-topics-2.js ab-design | Evan Miller calculator page | Correct | |
| A flat result means "probably smaller than about 1 point" | analytics-topics-2.js:30 ab-design | new_numbers.py: interval top can reach 1.39 points | Imprecise, fixed | Report the interval; its top can be about 1.4 points (tested) |
| "Statistics or experiments appear in 5 of the 13 analyst postings" | analytics-topics-2.js:9 ab-design why | job-postings-depth.md rows: statistics 020, 035, 041, 042, 050; experiments 035, 050, 087 | Wrong, fixed | 6 of 13, postings named |
| ab-design cites google-auc but its `s` list lacked it | analytics-topics-2.js ab-design s | check script | Imprecise, fixed | Added to `s` |
| p19 7,600 per group; p45 about 45,000 at 80/20; p27 1.33 times for 75/25 | analytics-practice.js:50, 104, 66 | Penn State STAT 509 L8 (AR+1)^2/AR; recompute.py | Correct | |
| SRM: 50,600/49,400 gives 14.4, p 0.00015; 50,150/49,850 gives 0.9; p21 10,300/9,700 gives 18 | analytics-topics-2.js:75 ab-pitfalls; analytics-practice.js:54 p21 | SciPy chisquare | Correct | |
| Microsoft finds SRM in about 6% of tests; alarm at p below 0.0005 | analytics-topics-2.js:72 | Microsoft Research SRM article | Correct | |
| Peeking: checking after every visitor up to 150 gave false wins 26.1% of the time | analytics-topics-2.js:69 | Evan Miller, How not to run an A/B test | Correct | |
| 20 metrics give 64%, 12 give 46%, 10 give 40% false-win chance | analytics-topics-2.js:70, 96; analytics-practice.js:74 p31; analytics-review.js:15 | 1 - 0.95^k needs independence | Imprecise, fixed | Added "if independent; metrics that move together give less" |
| p3 Bonferroni "want a 5% chance": 0.01 each | analytics-practice.js:16 p3 | Penn State STAT 200 L6 | Imprecise, fixed | "at most a 5% chance"; keeps the overall chance at or below 5% |
| Unequal split totals: 4, 6.25, 11.1, 5.33 against 4 | analytics-topics-2.js:112 ab-strat | Penn State STAT 509 L8 | Correct | |
| Stratification gets hard with many covariates, especially small trials | analytics-topics-2.js ab-strat | Kang et al., PMC2267325 | Correct | |
| Design effect 1 + (m - 1) x ICC: 1.98; p28 1.95 | analytics-topics-2.js:149, 176; analytics-practice.js:68 p28 | Rutterford et al., PMC4521133 | Correct | |
| ICC from the ANOVA example: MSB 4.58, MSW 2.5, ICC 0.14 | analytics-topics-2.js:156 ab-network | recompute.py | Correct | |
| Switchback tests and carryover | analytics-topics-2.js ab-network | Bojinov, Simchi-Levi, Zhao, arXiv 2009.00148 | Correct | |
| Novelty and primacy effects estimator | analytics-topics-2.js ab-network | Sadeghi et al., arXiv 2102.12893 | Correct | |
| South segment interval -3.6 to +1.6 points; overall 1.4 | analytics-topics-2.js:189 ab-readout | recompute.py | Correct | |
| Readout SQL with sum(orders_after > 0) runs everywhere | analytics-topics-2.js:194 ab-readout | PostgreSQL 16: "function sum(boolean) does not exist" | Wrong, fixed | case when form; same result in SQLite, DuckDB and PostgreSQL (tested) |
| Drop users who saw both versions | analytics-topics-2.js:194 ab-readout note | Standard intention-to-treat practice | Imprecise, fixed | Safe only if few and balanced; otherwise keep each in the first group assigned |
| p47 Simpson's paradox from a broken split | analytics-practice.js:108 p47 | recompute.py | Correct | |
| Difference in differences 4; $48,000 a week; p29 3 orders | analytics-topics-2.js:228; analytics-practice.js:70 p29 | Columbia Public Health DiD page | Correct | |
| Parallel trends: "there is no statistical test for it" | analytics-topics-2.js:229 ab-did | Columbia page; pre-trend checks exist | Imprecise, fixed | "no statistical test can prove it" |
| 8% against 9%: z 1.96, p 0.0495; interval 0.00 to 2.0 points; lift 12.5% | analytics-topics-2.js ab-defend; analytics-topics-3.js:20, 40 st-pvalue | statsmodels; recompute.py | Correct | |
| On a 2 x 2 table chi-square equals z squared | analytics-topics-2.js:260, 281 ab-defend; analytics-practice.js:84 p36 | SciPy chi2_contingency default correction=True: 3.73, p 0.0535 | Imprecise, fixed | Only without the continuity correction; next row notes SciPy's default (tested) |
| "Row ST-0xx" before a list of rows | topics-1:271, 358; topics-2:256; topics-3:50, 196, 273; topics-4:93, 176, 283 | Grammar | Imprecise, fixed | "Rows" |
| p-value and confidence interval meanings; "not a 95% chance the new version is better" | analytics-topics-3.js:9, 23, 37 st-pvalue; analytics-review.js:16 | ASA statement 2016, principles 2 and 5; Penn State STAT 500 L5 (95% of intervals contain the true value) and L6 | Correct | |
| Type I and II errors; p9 | analytics-topics-3.js st-errors; analytics-practice.js:28 | Penn State STAT 500 L6 | Correct | |
| One-sample t = 2.0, one-sided p 0.023 | analytics-topics-3.js:91 st-tests | SciPy t distribution; Penn State STAT 500 L6 one-mean t-test | Correct | |
| Two sets: SD 0.76 and 7.3 (sample) | analytics-topics-3.js:124 st-sd | recompute.py | Correct | |
| CLT: 30 is enough whatever the shape | analytics-topics-3.js:129 st-sd | Penn State STAT 414 L27 | Imprecise, fixed | Needs finite variance; 25 to 30 for skewed data, far more for very skewed |
| MAD and IQR resist extremes | analytics-topics-3.js st-sd | NIST handbook 1.3.5.6 | Correct | |
| p4 $2; p5 about 95%; p33 mean $145,000, median $50,000 | analytics-practice.js:18, 20, 78 | Penn State STAT 200; recompute.py | Correct | |
| Regression table: tenure SE 0.30 with R-squared 0.04 | analytics-topics-3.js:163 st-regression | sim_regression.py: SE 0.30 implies R-squared 0.01; SE 0.13 gives 0.038 | Wrong, fixed | SE 0.13; p still below 0.001 |
| Treatment p 0.012; interval $0.54 to $4.26 | analytics-topics-3.js:165 | statsmodels | Correct | |
| Coefficient p-value "says whether it could be noise" | analytics-topics-3.js:158 st-regression what; analytics-review.js:17 | Penn State STAT 500 L6 (a p-value assumes the null is true); ASA statement 2016 | Imprecise, fixed | How often an estimate this far from zero would appear if the true coefficient were zero |
| "spent $2.40 more"; "the $2.40 is the effect" | analytics-topics-3.js:183 st-regression a | Estimate, not a fixed value | Imprecise, fixed | "on average"; "estimates the effect of the page itself" |
| VIF above 4 worth a look, above 10 serious; p35 VIF 5 | analytics-topics-3.js:169; analytics-practice.js:82 | Penn State STAT 501 L12 | Correct | |
| VIF remedy "drop or combine inputs" | analytics-topics-3.js:169 | Penn State STAT 501 L12 names removing predictors and more data | Left open | Combining correlated inputs into one index is standard practice, but not on that page |
| c - 1 indicator columns, reference group, piecewise linear; p13 3 columns | analytics-topics-3.js st-regression; analytics-practice.js:36 | Penn State STAT 501 L8 | Correct | |
| ST-022 and ST-023 Shallow: no worked plan for flight delays | analytics-topics-3.js:190 st-regression next | stats-cases.md ST-022, ST-023 | Added | Next row: outcome, chi-square, ANOVA, regression, residuals, a tested recommendation |
| Logistic: exp(0.25) 1.284; 2% to 2.55%; p20 6.9%; p48 odds ratio 1.59, coefficient 0.46; p2 odds | analytics-topics-3.js:205 st-logistic; analytics-practice.js:14, 52, 110 | Penn State STAT 501 L13 | Correct | |
| "A stricter cutoff raises precision and lowers recall" | analytics-topics-3.js:228 st-logistic next | Google ML Crash Course: "tends to", "often" | Imprecise, fixed | "usually raises" |
| AUC 0.5 is random ranking; p12 precision 60%, recall 75% | analytics-practice.js:80 p34, :34 p12 | Google ML Crash Course ROC and AUC | Correct | |
| Bayes: fraud flag 15%; 1% false alarms 48%; second check 62% | analytics-topics-3.js:242, 265 st-bayes; analytics-practice.js:100 p43 | new_numbers.py | Imprecise, fixed | Added: assumes the second check's mistakes do not depend on the first's |
| p14 14%; p15 mean 20, variance 19.2; p44 about 2% (exact 1.8%) | analytics-practice.js:40, 42, 102 | SciPy binom | Correct | |
| Binomial mean np and variance np(1 - p) | analytics-topics-3.js:236 st-bayes what | Penn State STAT 414 | Imprecise, fixed | Added: n independent events with the same chance p |
| ST-014 "tagged with consulting firms" | analytics-topics-3.js:235 st-bayes why | stats-cases.md ST-014: Accenture, Deloitte, Goldman Sachs and 2 more | Imprecise, fixed | Names the firms; Goldman Sachs is a bank |
| Dice: 4.25 with one re-roll, 4.67 with two; p17 3.0 | analytics-topics-3.js:247; analytics-practice.js:46 | recompute.py | Correct | |
| p40 derivative of x^x is 6.77 at 2 | analytics-practice.js:92 p40 | numeric check | Correct | |
| Correlation SQL runs in SQLite, DuckDB and PostgreSQL | analytics-topics-3.js:284 st-causal | DuckDB and PostgreSQL: syntax error at "both"; PostgreSQL has no round(double, int) | Wrong, fixed | CTE renamed xy, round dropped; 0.99056 in all three = Python (tested) |
| Old note: r = 0.9843 | analytics-topics-3.js:284 | No data given to reproduce it | Not verifiable | Replaced by a tested example |
| SQL Server AVG of whole numbers returns a whole number | analytics-topics-3.js:284 note | Microsoft Learn AVG, return types | Correct | Added to the note |
| One point moves r from 0.73 to -0.96; correlations of averages overstate; five reasons for a link | analytics-topics-3.js:283 st-causal | Penn State STAT 501 L1 | Correct | |
| p32 feature users retain better: not causal | analytics-practice.js:76 p32 | Penn State STAT 501 L1 | Correct | |
| Credit report disputes investigated within 30 days | analytics-topics-4.js:26 pr-success | CFPB Ask CFPB dispute page | Correct | cfpb-dispute added to `s` |
| Drop split by traffic source, 12.6% example | analytics-topics-4.js:62, 79 pr-drop | recompute.py | Correct | |
| Change explained by each segment's rate | analytics-topics-4.js:65 pr-drop | Mix shift arithmetic | Imprecise, fixed | Added: holds only while traffic shares stay the same |
| p52 renewal 74% to 66% from the mix | analytics-practice.js:118 p52 | recompute.py | Correct | |
| ana-m07: Bayes off a bar chart (16.5, 15, 9; 37%) | site/data/scen/mc.js:1940 ana-m07 | recompute.py | Correct | |
| ana-m08: weighted average 1,171 to 1,020, mix 1,230, simple average 1,200 | site/data/scen/mc.js:2010 ana-m08 | recompute.py | Correct | |
| p55 to p62 product and case numbers | analytics-practice.js:126 to 140 | recompute.py | Correct | |
| Capital One: 30-minute mini case for BA, PM, finance and campus roles; 2 to 3 more cases; Data Science Challenge | analytics-topics-4.js:220, 221, 223 rd-capone | Capital One What to expect page; BA page | Correct | |
| Capital One wants a recommendation, no single right answer | analytics-review.js:12 | Capital One 4 tips page | Correct | |
| Fairfax: about 10 business days; 10 to 15 names, half plus one interviewed; panel of 3 or more; 6 to 8 weeks | analytics-topics-4.js:255 rd-gov | fairfaxcounty.gov hiring process overview | Correct | |
| "Government interviews are structured" | analytics-topics-4.js:252 rd-gov | OPM structured interviews page | Imprecise, fixed | "usually structured" |
| p8 PROC FREQ, TABLES a*b, CHISQ | analytics-topics-4.js:260; analytics-practice.js:26 | SAS 9.4 TABLES statement | Correct | |
| Take-home rows ST-030, ST-127, ST-128 | analytics-topics-4.js:283 rd-takehome | stats-cases.md | Correct | |
| Navy Federal asks for user stories | analytics-topics-5.js:11 ba-story why | Posting 164: "executable requirements and acceptance criteria" | Imprecise, fixed | Wording now matches the posting |
| Card, Conversation, Confirmation cited to the user stories page | analytics-topics-5.js:14; analytics-sources.js:86, 87 | Agile Alliance Three C's page (Ron Jeffries, 2001) | Imprecise, fixed | New source aa-3c; aa-story retitled |
| INVEST (Bill Wake, 2003); Given, When, Then; p10 | analytics-topics-5.js:23; analytics-practice.js:30 | Agile Alliance glossary | Correct | |
| p42 Definition of Ready and Done | analytics-practice.js:96 p42 | Agile Alliance DoR; Scrum Guide 2020 | Correct | |
| Jira levels epic, story/task/bug, subtask; "work types" | analytics-topics-5.js:89 ba-jira; analytics-practice.js:32 p11 | Atlassian work type hierarchy page | Correct | |
| Scrum: three accountabilities, no business analyst | analytics-topics-5.js:146 ba-scrum | Scrum Guide 2020 | Correct | |
| Refinement listed among the events | analytics-topics-5.js:149 ba-scrum; research_notes/.../coverage-bi-ba.md:384 | Scrum Guide 2020: an ongoing activity | Wrong, fixed | "an ongoing activity, not an event" in both |
| Sprints one month or less; velocity 30 x 0.8 = 24 | analytics-topics-5.js:155, 175 | Scrum Guide 2020 | Correct | |
| PI Planning typically 2 days, every 8 to 12 weeks | analytics-topics-5.js:156, 172 | SAFe PI Planning page, updated 15 March 2026 | Correct | |
| "PI" never explained; "Program Increment" in a coverage answer | analytics-topics-5.js:146; coverage-bi-ba.md:380 | SAFe What's new in 6.0: renamed Planning Interval | Outdated, fixed | Term explained, source safe-int added; coverage text updated |
| UAT exit: critical and high defects resolved | analytics-topics-5.js:186 ba-uat | University of Arkansas UAT exit criteria | Correct | |
| p41 a new button in UAT is a change request | analytics-practice.js:94 | UAT practice | Correct | |
| "Doing the biggest request first costs $124,000"; best order $102,000 | analytics-topics-5.js:227 ba-push | recompute.py: biggest first then the rest gives $122,000 or $124,000 | Imprecise, fixed | "doing them biggest first": $124,000 is the whole biggest-first order |
| Power BI Pro 8 scheduled refreshes a day | analytics-topics-5.js:234 | Microsoft Learn refresh page | Correct | |
| ba-push tagged Less important | analytics-topics-5.js:218 | Postings 041, 087, 196 ask to manage multiple priorities; BI-033 (Affirm); rows BI-120, BI-144, BI-091 | Tag changed | More important, reasons in `why` |
| ba-leaders tagged Less important | analytics-topics-5.js:302 | 8 of 13 analyst postings (020, 035, 041, 050, 068, 077, 087, 196) ask to present findings; rows BI-124, BI-125, BI-090, BI-149 | Tag changed | More important, reasons in `why` |
| ba-epic, ba-uat, ba-notready, ba-process Less important | analytics-topics-5.js | Rows only from MeetAssist; no analyst posting names them in job-postings-depth.md | Correct | |
| ba-scrum and ba-jira Less important | analytics-topics-5.js:89, 144 | Navy Federal BA posting 164 names Scrum, SAFe and backlog | Left open | Owner decides whether BA applications make them More |
| ba-process: 40 of 4,800 minutes; difference of 3.5 days | analytics-topics-5.js ba-process | recompute.py | Correct | |
| ST-117 (fee bug cost and benefit) marked Covered by ana-cs-04 and ana-c01, idea level only | analytics-practice.js:142 p63 | stats-cases.md ST-117 | Added | Drill p63: $24,000 a month, 2.5-month payback (checked in python3), refunds and commission risks |
| Coverage sample: ST-090, ST-091, ST-095, ST-098, ST-099, ST-100, ST-101, ST-103, ST-020, ST-021, ST-024, ST-025 | coverage-stats-cases.md | Named site items read against each row and its follow-ups | Correct | |
| ST-022 and ST-023 named items | coverage-stats-cases.md:381, 382 | New st-regression row | Added | Mention of the new follow-up |
| "44 rows, almost all Capital One" | research/46-question-bank-data-ai-2026-12-23.md:17 | stats-cases.md and bi-ba-employers.md: 41 of 44 | Correct | |
| Capital One 48 of 128 rows in the statistics bank, 26 in the BI bank | research/46...md:23 | Row counts | Correct | |
| 47 scored Capital One rows, 6 Covered before, all 47 now; 31 of 125 before | research/46...md:95 | coverage-stats-cases.md first and last tables | Correct | |
| "the other 2 describe Power Day rounds" | research/46...md:123 | coverage-stats-cases.md:12: ST-113 (Capital One) and ST-128 (Prosper) | Wrong, fixed | Names both rows; p63 added to the Where list |
| 16 data analyst rows; 90, 48 and 5 rows; 54 BI and 9 AE rows | research/46...md section 8 | counts-and-top-topics.md role table | Correct | |
| Less list: "every ba topic except ba-story"; table counts 19 and 22 | research/46...md:252, 257 | This review's tag changes | Outdated, fixed | Note with new counts (21 and 20 topics, 25 and 39 drills); list updated |
| Guide table: 63 drills, 87 sources, roles analyst and data-ai | research/46...md:198 | check-data.js | Outdated, fixed | 64, 89, analyst, data-ai, bi-ae |
| Navy Federal "bars AI" and "wants STAR answers" | research/46...md:294, 305 | Navy Federal interview guidance: "Avoid using AI tools"; STAR is a "TOP TIP" | Imprecise, fixed | "asks candidates to avoid AI tools"; "suggests STAR answers" |
| Capital One data scientist role play: "read model output aloud" | research/46...md:298 | ST-020, ST-021 | Imprecise, fixed | Explain model output to a business partner with no statistics |
| Senior analyst Power Day sourced to stats-cases | research/46...md:296 | Row BI-024 is in bi-ba-employers.md | Imprecise, fixed | Source and row named |
| Capital One BA process; data analyst test of 70 minutes, 15 tasks, 1 SQL | research/46...md:293, 295 | Capital One BA and tips pages; CodeSignal data analytics framework | Correct | |
| Fairfax and OPM facts | research/46...md:305 | Employer pages | Correct | |
| Freddie Mac link: recruitment process blog article | research/46...md:444, 487 | Page shows no text; values and competencies page lists them | Outdated, fixed | Link to the competencies page |
| site-changes-2026-12-23.md still says 63 drills, 87 sources | research_notes/Data AI interview question bank/site-changes-2026-12-23.md:9 | check-data.js | Left open | Coordinator's dated snapshot; other guides' rows are also old there |
| Word "leading indicator" opens a card defined as "preventive work" | analytics-topics-1.js:354 c-card; analytics-topics-4.js:51 pr-success; card in site/data/t/cost.js | Card written for program management | Left open | Term cards are not mine to edit; the guide uses it as an early signal |
| Word "dashboard" opens power-bi | analytics guide | Coordinator's term-links baseline | Left open | Already on the coordinator's list |
| analyst.js and data-ai.js statistics claims (16 x variance rule, interval with zero) | site/data/guide/analyst.js:37 | Evan Miller | Correct | No errors found in a targeted scan |
| Old wording in private/ | private/ | Search for every changed phrase | Correct | No hits |

### Counts

- Claims checked: 146 rows (some rows group several numbers from one worked example; every number in them was recomputed)
- Correct: 95
- Wrong: 7 (all fixed)
- Outdated: 5 (all fixed)
- Imprecise: 28 (all fixed)
- Fixed: 40
- Added: 3 (st-regression follow-up for ST-022 and ST-023, drill p63 for ST-117, the coverage note for both)
- Tag changed: 2 (ba-push, ba-leaders, Less to More)
- Left open: 5 (VIF "combine" remedy, ba-scrum and ba-jira tags, the coordinator's site-changes snapshot, two term card links)
- Not verifiable: 1 (old r = 0.9843)

## Data engineering guide (reviewer "dataeng")

| Claim | Where | Source | Verdict | Fix |
|---|---|---|---|---|
| Match rate city 1 is 0.83 and city 2 0.67; trips 2 and 10 Civic, trip 6 Model 3 | site/data/interview/dataeng-topics-1.js:72-73 dataeng#rides more | run in SQLite 3.54, PostgreSQL 16, DuckDB 2.0.1 | Correct | |
| Top two drivers city 1: driver 10 with 3 trips $60, driver 11 with 2 trips $38 | dataeng-topics-1.js:87 dataeng#rides next | run in SQLite 3.54, PostgreSQL 16, DuckDB 2.0.1 | Correct | |
| Half-open price join gives 4 rows (paid 100/130/72/130); BETWEEN gives 5 | dataeng-topics-1.js:103-109 dataeng#bookings more | run in SQLite 3.54, PostgreSQL 16, DuckDB 2.0.1 | Correct | |
| LAG labels new/upgrade/flat and downgrade; MRR bridge 40 + 20 + 10 - 0 - 10 = 60 | dataeng-topics-1.js:143-144 dataeng#subs more; dataeng-practice.js:85 p38 | run in SQLite 3.54, PostgreSQL 16, DuckDB 2.0.1 | Correct | |
| ROWS frame over a gap gives 7,429 / 7,571 / 7,286 against 7,500 with a date range | dataeng-topics-1.js:177-181 dataeng#fitness; dataeng-practice.js:44 p18 | run in SQLite 3.54 (julianday range), PostgreSQL 16 and DuckDB 2.0.1 (interval range) | Correct | |
| Shipment fan-out 26 against 16; fill rates 1.0, 1.0, 0.5; W1 10 units $182, W2 5 units $125 | dataeng-topics-1.js:217 dataeng#supply more | run in SQLite 3.54, PostgreSQL 16, DuckDB 2.0.1 | Correct | |
| Bridge: naive 167, weighted 137, per rider 33/38/52/14; share test returns no rows | dataeng-topics-1.js:250-253 dataeng#bridge; dataeng-practice.js:40 p3 | run in SQLite 3.54, PostgreSQL 16, DuckDB 2.0.1 | Correct | |
| Fastest gate pass XYZ9 120 s; prior-day crossing excluded; missing exit skipped | dataeng-topics-1.js:285 dataeng#sqlmodel more | run in SQLite 3.54; PostgreSQL 16 and DuckDB 2.0.1 with extract(epoch) | Correct | |
| Three days in a row: user a run of 3, user c run of 4 | dataeng-topics-1.js:292,305 dataeng#sqlmodel; dataeng-practice.js:87 p39 | run in SQLite 3.54, PostgreSQL 16, DuckDB 2.0.1 (date minus integer) | Correct | |
| Type 2 in two steps: first run six rows (three old, three new), second run still six | dataeng-topics-1.js:356-360 dataeng#scd2 more | run in SQLite 3.54 (is not), PostgreSQL 16 and DuckDB 2.0.1 (is distinct from) | Correct | |
| Null-safe compare needed: plain <> misses a null to 1 change | dataeng-topics-1.js:359 dataeng#scd2; dataeng-practice.js p19 | run in SQLite 3.54, PostgreSQL 16, DuckDB 2.0.1 (5 rows with <>) | Correct | |
| Late change splits Herndon; new key 7 for Reston; Herndon 65 to 40, Reston 110 to 135, Vienna 30 | dataeng-topics-1.js:365 dataeng#scd2; dataeng-practice.js:83 p37 | run in SQLite 3.54, PostgreSQL 16, DuckDB 2.0.1 | Correct | |
| Placeholders: 4 facts worth 140, one placeholder; step 0 turns Unknown 60 into Fairfax 60, one version; without it 60 stays under Unknown | dataeng-topics-1.js:373 dataeng#scd2 more; dataeng-practice.js:115 p53 | run in SQLite 3.54 and DuckDB 2.0.1; PostgreSQL 16 rejects the untyped literals in SELECT DISTINCT | Correct | Labeled SQLite already; noted that PostgreSQL needs typed literals (left as is, dialect named) |
| Cumulative snapshot: p1 5 units $50, p2 1 unit $15, p3 5 units $40; rerun gives same rows | dataeng-topics-1.js:405 dataeng#cumulative more | run in SQLite 3.54, PostgreSQL 16, DuckDB 2.0.1, run twice | Correct | |
| Delete then insert by day gives 2 rows $50 after two runs; plain insert gives 6 rows $160 | dataeng-topics-2.js:14 dataeng#daily more | run in SQLite 3.54, PostgreSQL 16, DuckDB 2.0.1 | Correct | |
| CDC apply: id 1 12, id 2 b2 22, id 3 30, id 4 41; rerun same; SQLite needs `and true` before ON CONFLICT | dataeng-topics-2.js:53 dataeng#cdc more; dataeng-practice.js:91 p41 | run in SQLite 3.54, PostgreSQL 16, DuckDB 2.0.1, run twice | Correct | |
| Volume check: 430 against same-weekday 1,010 gives 0.43, alert; without weekday the usual is 868 | dataeng-topics-2.js:166-169 dataeng#monitor; dataeng-practice.js:56,111 p24 p51 | run in SQLite 3.54, PostgreSQL 16, DuckDB 2.0.1; recomputed (4 x 1,010 + 300) / 5 | Correct | |
| Salting in two steps gives the same total, 36; GROUP BY 2 rows against window 10 rows | dataeng-topics-3.js:169-171 dataeng#spark more; dataeng-practice.js:97 p44 | run in SQLite 3.54, PostgreSQL 16, DuckDB 2.0.1 | Correct | |
| Distinct counts: 2, 2, 2 per day; 3 over three days; sum of dailies 6 | dataeng-topics-4.js:58 dataeng#active more; dataeng-practice.js p4 | run in SQLite 3.54, PostgreSQL 16, DuckDB 2.0.1 | Correct | |
| Sessions with 30 minute gap: u1 two sessions of 3 and 2 events, duplicate dropped | dataeng-topics-4.js:98 dataeng#clicks more | run in SQLite 3.54 (julianday); PostgreSQL 16 and DuckDB 2.0.1 with interval | Correct | Code is SQLite dialect; title says tested |
| Trending: Drama T2 3, T1 2; Comedy T9 1; 79% view left out; DENSE_RANK | dataeng-topics-4.js:205 dataeng#trending; dataeng-practice.js:105 p48 | run in SQLite 3.54, PostgreSQL 16, DuckDB 2.0.1 | Correct | |
| Document table: v3 run picks docs 1, 2, 4; doc 5 goes to review; 'v10' sorts before 'v9' as text | dataeng-topics-4.js:240 dataeng#docs more; dataeng-practice.js:78 p35 | run in SQLite 3.54, PostgreSQL 16, DuckDB 2.0.1 | Correct | |
| 50M events a day is about 580 a second, 50 GB a day, about 36 TB in two years | dataeng-topics-4.js:14-20 dataeng#answer | recomputed: 579/s; 36.5 TB | Correct | |
| 600M a day is about 7,000 a second, 600 GB a day, about 440 TB in two years | dataeng-topics-4.js:129-135 dataeng#retention; dataeng-practice.js:70 p31 | recomputed: 6,944/s; 438 TB | Correct | |
| Document sizing 80,400 s about 22 worker hours, 3 workers, 6 for peaks; backfill 1,100 hours, 50 workers about a day | dataeng-topics-4.js:251-253 dataeng#docs | recomputed: 22.3 h; 1,117 h / 50 = 22 h | Correct | |
| CSV loader sends bad rows to rejects instead of stopping the run | site/data/interview/dataeng-topics-4.js:324 dataeng#thload more 1 | run in Python 3.14.2 with SQLite: order_id "A7" raised ValueError, a short row raised TypeError | Wrong, fixed | parse() now catches a non-numeric order_id and a short row; stated results (3 good, 2 rejects, 2 orders worth $36.50, order 3 $16.50) rerun from the site code and unchanged |
| Loader test table: 3 and 2 rows both runs; rejects line 3 and line 6; rerun keeps 2 rejects | dataeng-topics-4.js:325-330 dataeng#thload more 2 | run in Python 3.14.2 | Correct | |
| explode gives 2 rows, explode_outer 4 rows and keeps all 3 orders | dataeng-topics-4.js:332-333 dataeng#thload more 4 | run in plain Python 3.14.2 | Correct | |
| PySpark nested JSON reader and pytest test (DDL schema, PERMISSIVE, _corrupt_record with cache(), explode_outer, assertDataFrameEqual) | dataeng-topics-4.js:335-336 dataeng#thload more 5-6 | Not run: /usr/bin/java is JDK 14 x86_64 ("Bad CPU type"); checked against spark_readjson, spark_json, spark_migr, spark_assert pages | Not verifiable (no Java 17 or 21 on this Mac) | Kept "checked against the docs, not run" label |
| dbt incremental model: first run builds all; lookback rows merge on unique_key, no duplicates; append_new_columns leaves old rows null; full refresh rebuilds | dataeng-topics-3.js:107-110 dataeng#dbtinc a and more 1 | run in dbt-core 1.12.8 with dbt-duckdb 1.12.0 (DuckDB dialect copy of the Snowflake model) | Correct | Snowflake syntax (dateadd, to_date, DBT_INTERNAL_DEST) matches docs.getdbt.com example |
| Adapter strategy table: Snowflake and Databricks all five; Postgres, Redshift no insert_overwrite; BigQuery no append, delete+insert; Spark no delete+insert | dataeng-topics-3.js:111-116 dataeng#dbtinc more 2 | https://docs.getdbt.com/docs/build/incremental-strategy (updated Dec 22, 2026, dbt v2 and v1 Latest) | Correct | |
| is_incremental conditions; no unique_key means append on most adapters; on_schema_change values, ignore default, none backfill; full_refresh config beats the flag | dataeng-topics-3.js:107,118-124 dataeng#dbtinc | https://docs.getdbt.com/docs/build/incremental-models | Correct | |
| Airflow best practices: no INSERT on rerun, use UPSERT, read partition by data_interval_start, never now() in a task | dataeng-topics-2.js:20 dataeng#daily more 3 | https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html (3.4.1) | Correct | |
| Airflow 3 backfill CLI and UI; reprocess none, failed, completed; own max active runs | dataeng-topics-2.js:21 dataeng#daily more 4 | https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html | Correct | |
| `from airflow.sdk import DAG, Asset`; a list of assets needs all updated; & (and) and the pipe sign (or) combine them; asset updated only when the task succeeds | dataeng-topics-2.js:89-90 dataeng#airflow a, more 1 | https://airflow.apache.org/docs/apache-airflow/stable/authoring-and-scheduling/asset-scheduling.html | Correct | |
| ExternalTaskSensor page suggests one DAG when two depend on each other | dataeng-topics-2.js:89-90 dataeng#airflow | https://airflow.apache.org/docs/apache-airflow-providers-standard/stable/sensors/external_task_sensor.html | Correct | |
| retry_delay default 300 s; retry_exponential_backoff a float, 0 means constant; max_retry_delay optional | dataeng-topics-2.js:91-98 dataeng#airflow more 2-3; dataeng-practice.js p23 | https://airflow.apache.org/docs/task-sdk/stable/api.html (Task SDK 1.4.1) | Correct | |
| Sensor poke is the default and holds a slot; reschedule frees it; timeout from first try; soft_fail skips | dataeng-topics-2.js:100 dataeng#airflow more 4; dataeng-practice.js p12 | https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/sensors.html | Correct | |
| Callbacks do not run when a task is marked by hand in the UI or CLI | dataeng-topics-2.js:101 dataeng#airflow more 4 | https://airflow.apache.org/docs/apache-airflow/stable/administration-and-deployment/logging-monitoring/callbacks.html ("only invoked ... by a worker") | Correct | |
| Deadline Alerts new in 3.1, experimental; 15 minutes after queued | dataeng-topics-2.js:102 dataeng#airflow more 4 | https://airflow.apache.org/docs/apache-airflow/stable/howto/deadline-alerts.html (3.4.1 still says experimental) | Correct | |
| AirflowFailException fails without retrying | dataeng-topics-2.js:118 dataeng#airflow next 1 | https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html | Correct | |
| Current releases named in source titles: Spark 4.3.0, Airflow 3.4.1, Task SDK 1.4.1, Kafka 4.4 | dataeng-sources.js:128-164 | https://spark.apache.org/downloads.html (4.3.0, Oct 30, 2026); airflow stable docs 3.4.1; https://kafka.apache.org/community/downloads/ (4.4.0, Oct 22, 2026) | Correct | |
| Micro-partitions 50 to 500 MB uncompressed; metadata ranges; pruning | dataeng-topics-3.js:14,38 dataeng#snowflake a, checks | https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions | Correct | |
| Clustering key: multi-terabyte tables, 3 or 4 columns, lower cardinality first, date of a timestamp, reclustering uses credits; smaller depth better | dataeng-topics-3.js:24 dataeng#snowflake more 3; dataeng-practice.js p26 | https://docs.snowflake.com/en/user-guide/tables-clustering-keys; micropartitions page ("The smaller the average depth, the better clustered") | Correct | |
| Credits per hour 1, 2, 4, 8, 16 for first generation standard warehouses; per second with 60 s minimum; larger not faster for small queries | dataeng-topics-3.js:25-28 dataeng#snowflake more 4-5 | https://docs.snowflake.com/en/user-guide/warehouses-overview (Gen2 "currently are not the default") | Correct | |
| Query profile shows partitions scanned against total, bytes spilled local and remote, exploding joins | dataeng-topics-3.js:16-22 dataeng#snowflake more 1-2; dataeng-practice.js p42 | https://docs.snowflake.com/en/user-guide/ui-query-profile | Correct | |
| Each size up doubles compute; multi-cluster warehouse for queuing | dataeng-topics-3.js:46 dataeng#snowflake next 2 | https://docs.snowflake.com/en/user-guide/warehouses-considerations | Correct | |
| Search optimization service for selective lookups, extra storage and compute, Enterprise edition | dataeng-topics-3.js:47 dataeng#snowflake next 3 | https://docs.snowflake.com/en/user-guide/search-optimization-service | Correct | |
| Task schedule written '5 MINUTE' | dataeng-topics-3.js:58 dataeng#sfchange more 1; dataeng-topics-1.js:374 dataeng#scd2 more; coverage-data-engineering.md:191 | https://docs.snowflake.com/en/sql-reference/sql/create-task (syntax '<num> { HOURS or MINUTES or SECONDS }', examples '5 MINUTES') | Imprecise, fixed | Changed to '5 MINUTES' in all three places |
| Stream stores an offset; METADATA$ACTION and ISUPDATE; DML commit moves offset, SELECT does not; stale after retention, extended up to 14 days by default; explicit transaction | dataeng-topics-3.js:55,58,87,95 dataeng#sfchange; dataeng-practice.js p8 p43 | https://docs.snowflake.com/en/user-guide/streams-intro | Correct | |
| Tasks created suspended; WHEN with OR of two SYSTEM$STREAM_HAS_DATA; child AFTER has no schedule; CALL body | dataeng-topics-3.js:55; dataeng-topics-1.js:374 dataeng#scd2 more; dataeng-practice.js p52 | https://docs.snowflake.com/en/sql-reference/sql/create-task | Correct | |
| A skipped root stops the graph; SYSTEM$TASK_DEPENDENTS_ENABLE resumes the graph | dataeng-topics-1.js:374 dataeng#scd2 more | https://docs.snowflake.com/en/user-guide/tasks-graphs | Correct | |
| Dynamic table target lag at least 60 s, a goal not a guarantee; WAREHOUSE required | dataeng-topics-3.js:70 dataeng#sfchange more 4; dataeng-sources.js:111 | https://docs.snowflake.com/en/sql-reference/sql/create-dynamic-table; https://docs.snowflake.com/en/user-guide/dynamic-tables-about ("actual lag can exceed the target") | Correct | |
| Time Travel 1 day default, up to 90 days on Enterprise for permanent objects, Fail-safe 7 days; error outside retention | dataeng-topics-3.js:61-66 dataeng#sfchange more 2-3; dataeng-practice.js p9 | https://docs.snowflake.com/en/user-guide/data-time-travel | Correct | |
| Snowpipe: event notifications or REST, no guaranteed order, 14 days of load metadata by path and name | dataeng-topics-3.js:68,96 dataeng#sfchange more 4, next 2 | https://docs.snowflake.com/en/user-guide/data-load-snowpipe-intro | Correct | |
| Tasks in a cloned schema or database start suspended; clones share storage | dataeng-topics-3.js:69 dataeng#sfchange more 4 | https://docs.snowflake.com/en/user-guide/object-clone | Correct | |
| Direct share within one region, listing across regions; provider pays storage and reader accounts, consumer pays compute | dataeng-topics-3.js:69,97 dataeng#sfchange more 4, next 3 | https://docs.snowflake.com/en/user-guide/data-sharing-intro | Correct | |
| "The Kafka connector can use Snowpipe or Snowpipe Streaming" | dataeng-topics-3.js:71 dataeng#sfchange more 5 | https://docs.snowflake.com/en/user-guide/kafka-connector/migrate-v3-to-v4 ("v4 uses only the high-performance architecture"); classic overview says v3 is planned for deprecation | Outdated, fixed | Now says v4, recommended for new work, uses only Snowpipe Streaming; v3 could also load files. New source sf_kafka4 |
| SHOW GRANTS forms; TO USER leaves out PUBLIC; INCLUDE HIERARCHY on TO ROLE | dataeng-topics-3.js:72,75-76 dataeng#sfchange more 6-7 | https://docs.snowflake.com/en/sql-reference/sql/show-grants | Correct | |
| REVOKE: ON ALL covers existing tables; revoking FUTURE keeps existing grants; RESTRICT default fails if re-granted, CASCADE removes dependents | dataeng-topics-3.js:72,78,90 dataeng#sfchange; dataeng-practice.js p33 | https://docs.snowflake.com/en/sql-reference/sql/revoke-privilege | Correct | |
| PUBLIC granted to every user and role; privileges pass up the hierarchy; secondary roles authorize all but CREATE | dataeng-topics-3.js:75-76 dataeng#sfchange more 7 | https://docs.snowflake.com/en/user-guide/security-access-control-overview | Correct | |
| Ownership cannot be revoked, only moved with GRANT OWNERSHIP | dataeng-topics-3.js:76 dataeng#sfchange more 7 | https://docs.snowflake.com/en/sql-reference/sql/grant-ownership ("it cannot be revoked") | Correct | |
| A future grant also reaches a table rebuilt with CREATE OR REPLACE | dataeng-topics-3.js:77 dataeng#sfchange more 7; dataeng-practice.js p33 | https://docs.snowflake.com/en/sql-reference/sql/create-table (without COPY GRANTS the new table inherits future grants) | Correct | |
| AQE on by default since 3.2; broadcast 10 MB, -1 off; shuffle.partitions 200; skew over 5 x median and 256 MB, in sort merge joins | dataeng-topics-3.js:153,165,168 dataeng#spark; dataeng-practice.js p6 p27; dataeng-review.js:17 | https://spark.apache.org/docs/latest/sql-performance-tuning.html (4.3.0) | Correct | |
| Hint priority BROADCAST, MERGE, SHUFFLE_HASH, SHUFFLE_REPLICATE_NL; a hint is not a guarantee | dataeng-topics-3.js:164 dataeng#spark more 3 | https://spark.apache.org/docs/latest/sql-ref-syntax-qry-select-hints.html (4.3.0) | Correct | |
| Join selection order and the rule without an equality condition | dataeng-topics-3.js:156-162 dataeng#spark more 1-2 | SparkStrategies.scala on branch-4.3 (matches); master adds an unreleased broadcast range join rule | Correct | Source spark_join_src moved from master to branch-4.3 so the cited file matches the 4.3 release |
| A window with no PARTITION BY moves all data to one partition, with a logged warning | dataeng-topics-3.js:171 dataeng#spark more 5 | WindowExecBase.scala on master ("No Partition Defined for Window operation!") | Correct | |
| repartition always shuffles all data; coalesce lowers partitions after a filter | dataeng-topics-3.js:189 dataeng#spark next 3 | https://spark.apache.org/docs/latest/rdd-programming-guide.html (4.3.0) | Correct | |
| Spark uses Hadoop client libraries for HDFS and YARN and can be deployed on YARN | dataeng-topics-3.js:190 dataeng#spark next 4; dataeng-practice.js p14 | https://spark.apache.org/docs/latest/ (4.3.0) | Correct | |
| Kafka consumer defaults: auto commit true every 5,000 ms; latest; 300000 ms; read_uncommitted | dataeng-topics-3.js:209-213 dataeng#kafka more 3 | https://kafka.apache.org/44/configuration/consumer-configs/ | Correct | |
| Retention 7 days, retention.bytes -1 | dataeng-topics-3.js:217 dataeng#kafka more 5; dataeng-topics-4.js:143 dataeng#retention | https://kafka.apache.org/44/configuration/topic-configs/ | Correct | |
| Idempotent producer id and sequence number; at most once, at least once; exactly once Kafka to Kafka; outside database stores offset with output | dataeng-topics-3.js:198-207 dataeng#kafka; dataeng-practice.js p28 p45 | https://kafka.apache.org/44/design/design/ | Correct | |
| records-lag-max is the largest lag in records for any partition, from the current position | dataeng-topics-3.js:216 dataeng#kafka more 5 | https://kafka.apache.org/44/operations/monitoring/ | Correct | |
| Adding partitions changes where keys go | dataeng-topics-3.js:235 dataeng#kafka next 2 | https://kafka.apache.org/44/operations/basic-kafka-operations/ | Correct | |
| Replication factor commonly 3; same key, same partition; order kept within a partition | dataeng-topics-3.js:198,237 dataeng#kafka; dataeng-practice.js p7 | https://kafka.apache.org/44/getting-started/introduction/ | Correct | |
| Kafka 4 changes missing from a More important topic | dataeng-topics-3.js:238 dataeng#kafka next 5 | https://kafka.apache.org/blog/2025/03/18/apache-kafka-4.0.0-release-announcement/; https://kafka.apache.org/blog/2026/02/17/apache-kafka-4.2.0-release-announcement/; kafka_cons (group.protocol default classic); kafka_design (share groups) | Added | New next row: KRaft only since 4.0, new consumer group protocol is opt-in, share groups production ready since 4.2. New sources kafka_40, kafka_42 |
| Review idea: "Kafka's exactly-once needs transactions end to end" | dataeng-review.js:19 | kafka_design (transactions cover Kafka to Kafka; other systems store the offset with the output) | Imprecise, fixed | Now: transactions give exactly once only Kafka to Kafka; into another database, store the offset in the same transaction as the output |
| Schema Registry: BACKWARD default, consumers first; FORWARD producers first; FULL either; _TRANSITIVE checks all versions; delete or add with default keeps BACKWARD | dataeng-topics-2.js:207-213 dataeng#contracts; dataeng-practice.js:65 p29; dataeng-review.js:23 | https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html | Correct | |
| dbt contracts: name and data_type for every column, preflight check, Snowflake enforces only not_null | dataeng-topics-2.js:214 dataeng#contracts more 3 | https://docs.getdbt.com/docs/mesh/govern/model-contracts | Correct | |
| "A breaking change to a contracted model raises an error" | dataeng-topics-2.js:214 dataeng#contracts more 3 | same page: breaking changes are found "when comparing to a previous project state"; removing an unversioned contracted model only warns | Imprecise, fixed | Now says the contract error comes when dbt compares with an earlier state, as in a CI run against production |
| dbt severity error by default; error_if and warn_if default !=0; singular test; store_failures; four generic tests | dataeng-topics-2.js:176 dataeng#monitor; dataeng-practice.js p13; dataeng-review.js:22 | https://docs.getdbt.com/reference/resource-configs/severity; https://docs.getdbt.com/docs/build/data-tests | Correct | |
| GX Core 1.25: checkpoint the primary way to validate in production; actions send alerts; Data Docs | dataeng-topics-2.js:176 dataeng#monitor; dataeng-sources.js:173 | https://docs.greatexpectations.io/docs/core/introduction/gx_overview/ (Version 1.25.0) | Correct | |
| Debezium gains of log-based capture and the first snapshot | dataeng-topics-2.js:60 dataeng#cdc more 3 | https://debezium.io/documentation/reference/stable/features.html (3.8) | Correct | |
| Temporal activity retry defaults 1 s, 2.0, 100 x, unlimited, none; workflows no retry | dataeng-topics-2.js:243-249 dataeng#temporal | https://docs.temporal.io/encyclopedia/retry-policies | Correct | |
| Signals, queries, updates | dataeng-topics-2.js:251-255 dataeng#temporal more 3 | https://docs.temporal.io/encyclopedia/workflow-message-passing | Correct | |
| Saga: register the undo before the step, undo safe to run twice, reverse order | dataeng-topics-2.js:258 dataeng#temporal more 4 | https://docs.temporal.io/design-patterns/saga-pattern | Correct | |
| Medallion is a best practice, not a requirement; bronze as string, VARIANT or binary | dataeng-topics-3.js:255 dataeng#lakehouse more 2; dataeng-practice.js p11 p30; dataeng-review.js:24 | https://docs.databricks.com/aws/en/lakehouse/medallion | Correct | |
| Databricks: do not partition under 1 TB, at least 1 GB per partition, prefer liquid clustering | dataeng-topics-1.js:326 dataeng#scale more 2; dataeng#lakehouse next 4; dataeng-practice.js p47; dataeng-review.js:25 | https://docs.databricks.com/aws/en/tables/partitions | Correct | |
| Lakehouse combines lake and warehouse; Delta Lake a storage layer with ACID transactions and schema enforcement | dataeng-topics-3.js:263,281 dataeng#lakehouse | https://docs.databricks.com/aws/en/lakehouse/ | Correct | |
| Two years of daily partitions is 730; by 500 cities 365,000 | dataeng-topics-1.js:328 dataeng#scale more 2 | recomputed | Correct | |
| Snowflake HLL average error about 1.6%; daily states to monthly 1.3 s against about 2.5 minutes | dataeng-topics-4.js:55,78 dataeng#active; dataeng-practice.js p46; dataeng-review.js:12 | https://docs.snowflake.com/en/user-guide/querying-approximate-cardinality (1.62338%; 1.3 s against 2 m 29 s) | Correct | |
| HLL_ACCUMULATE, HLL_COMBINE, HLL_ESTIMATE, HLL_EXPORT, HLL_IMPORT roles | dataeng-topics-4.js:64 dataeng#active more 2 | same page | Correct | |
| Watermark: data inside it counted, later data may or may not be; state cleaned only in append or update mode | dataeng-topics-4.js:206 dataeng#trending more 2; dataeng-practice.js:49 p21 | https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html (4.3.0) | Correct | |
| Textract: synchronous for single pages near real time, asynchronous for multipage; confidence and PRINTED or HANDWRITING | dataeng-topics-4.js:255-256 dataeng#docs more 5 | https://docs.aws.amazon.com/textract/latest/dg/how-it-works.html; https://docs.aws.amazon.com/textract/latest/dg/how-it-works-lines-words.html | Correct | |
| ADF: pipeline, activity, Copy activity, linked service, triggers; Fabric Data Factory is the next generation; page updated November 26, 2026 | dataeng-topics-3.js:137,142 dataeng#dbtinc; dataeng-practice.js p15; dataeng-sources.js:183 | https://learn.microsoft.com/en-us/azure/data-factory/introduction (updated_at 2026-11-26) | Correct | |
| S3 lifecycle: transition actions (such as a cheaper class after 30 days) and expiration actions that delete | dataeng-topics-4.js:143 dataeng#retention more 3 | https://docs.aws.amazon.com/AmazonS3/latest/userguide/object-lifecycle-mgmt.html | Correct | |
| The 17 topic titles named in the guide's text all exist | dataeng-topics-*.js | grep of title fields in site/data/interview/*.js | Correct | |
| data-ai.js parts "How Spark runs a job", "Spark tuning defaults", "Structured Streaming", Kafka table, "Delta Lake on Databricks", "Lakehouse building blocks" (read only) | site/data/guide/data-ai.js dai-pipe, dai-strm, dai-cloud | spark tuning and streaming pages (4.3.0); PySpark upgrade guide (Arrow UDFs default in 4.2); real-time-mode page (4.1.0); kafka 4.4 configs; Databricks delta/history, delta/update-schema, ldp pages | Correct | No wrong facts found; not edited (file belongs to another session) |
| Tag: dataeng#spark More important | dataeng-topics-3.js:149 dataeng#spark | DE-014, DE-027, DE-028, DE-048 (L4 phone and preliminary screens, a 2026 Amazon round); job-postings-depth.md: Spark in 5 of 8 data engineer postings, required in 3 (005, 160, 173); owner rule: More important when the posting names it | Correct | Kept More important for data engineers. "Awareness" in job-postings-depth is a depth level, and the topic stays at the level those screens asked |
| Spark and Kafka have one tag on a page shared with bi-ae | dataeng-topics-3.js:150,196 dataeng#spark and dataeng#kafka why | job-postings-depth.md BI family table (5 postings, neither named); bi-ba-employers.md has no Spark or Kafka row | Imprecise, fixed | Each why now says the topic is Less important for analytics engineer and BI interviews |
| Tag: dataeng#kafka More important | dataeng-topics-3.js:195 dataeng#kafka | DE-023, DE-025, DE-037, DE-051, DE-070 (streaming design rounds); bank gaps note: no US report asks Kafka internals directly; postings: 4 of 8, required in 2 (005, 173); job-postings-depth suggests Less important unless applying to 005 or 173 | Left open (kept More important) | Owner rule tags by the posting when evidence is thin, and the topic carries the delivery and lag answers those design rounds need. Owner may prefer Less important |
| Bookings why: follow-ups stated as asked | dataeng-topics-1.js:97 dataeng#bookings why | DE-032 ("vendor does not say which follow-ups were reported"), DE-033 | Imprecise, fixed | Now says the vendor lists them, and the second report asked for SQL on your own design |
| Supply chain why: grain, keys and split shipments stated as asked | dataeng-topics-1.js:211 dataeng#supply why | DE-016 ("Vendor lists: ...") | Imprecise, fixed | Now says the prep vendor lists those follow-ups |
| Type 2 why: late records and surrogate keys stated as asked | dataeng-topics-1.js:353 dataeng#scd2 why | DE-017 ("Vendor lists: ...") | Imprecise, fixed | Now says the prep vendor lists them as follow-ups |
| Daily load why: late data "in Meta's events to dashboards round (DE-065)" | dataeng-topics-2.js:8 dataeng#daily why | DE-065 (follow-ups "Not shown") | Wrong, fixed | Late data now cited to DE-070 only; DE-065 named as the same kind of load with no follow-ups shown |
| Why lines of the other 26 topics against their bank rows (DE-001 to DE-074 as cited) | dataeng-topics-1.js to -4.js why fields | data-engineering.md rows, read for every DE id the why lines cite | Correct | Wording matches the rows, except the five fixed in the rows above and below |
| Bridge why: "a named follow-up ... inside Amazon's supply chain prompt (DE-016)" | dataeng-topics-1.js:247 dataeng#bridge why | DE-016 ("Vendor lists: ... one order shipped from several warehouses") | Imprecise, fixed | Now says the prep vendor lists it |
| Vendor named "Exponent" for aced.io pages | dataeng-sources.js:52-54,76; dataeng-topics-2.js:129 dataeng#flaky why | https://www.aced.io/blog/top-data-engineering-interview-questions (title "Aced (formerly Exponent)") | Outdated, fixed | Now "Aced (formerly Exponent)". Same old name in site/data/guide/posting-skills.js, site/data/interview/bi-sources.js, site/data/sites.js (not my files) |
| Meta screen: "a screen of about 5 questions in about 25 minutes, with at least 3 right in each half" | research/46-question-bank-data-ai-2026-12-23.md:293 (section 7) | https://www.aced.io/guides/meta-data-engineer-interview (60 minutes: 5 SQL in 25, 5 Python in 25, 3 of 5 in each); sql.md:124 (Jointaro, 3 and 3) | Imprecise, fixed | Now: a 60-minute screen in two halves of 5 questions each, 3 right in each half; one 2025 candidate reported 3 of each. Same wording in sql.md:245 (not my file, listed) |
| Netflix: an online test asking for a star schema, then queries on it; 2 DataDriven rows | research/46 section 7, Netflix row | DE-029, DE-030 | Correct | |
| Take-home employers: Hinge Health, Uplight, Datadog, Machina Labs, Torqata, 5 Glassdoor snippets, topics as listed | research/46 section 7, take-home row | DE-059 to DE-063 | Correct | |
| Data engineering bank: 71 scored; 21/50/0 before, 64/7/0 after the first fill, 71/0/0 final | research/46 section 3 table | recomputed from coverage-data-engineering.md sections 1, 5 and 6 | Correct | |
| "Data models had 5 of 23 rows Covered before" | research/46 section 3 | counts-and-top-topics.md topic 17; recomputed: 22 DE rows (4 Covered) plus SQL-056 (Covered) | Correct | |
| Topic 10, pipelines: 27 rows, 10 Covered before, 26 Covered now, 1 not scored | research/46 section 4 table | recomputed: 26 DE rows with its tags (DE-040 not scored) plus PY-063 (new:pyspark) | Correct | |
| Topic 10: idempotency "comes up inside designs, not as its own question" | research/46:163 | DE-050 (asked directly with CDC in a 2026 Amazon round); data-engineering.md:228 "Asked directly at mid level (DE-050)" | Wrong, fixed | Now says mostly inside designs, and once directly (DE-050) |
| Topic ids named in sections 4 and 8 exist (answer, airflow, cumulative, kafka, ... thload, threview; coding#etl, plain, fanout, latest, speed, dates) | research/46 sections 4 and 8 | dataeng-topics-*.js, coding-topics-*.js | Correct | |
| Section 8: "Data engineer (131 rows)", "55 data engineer rows in the SQL bank", "27 and 23" | research/46 section 8 | sql.md roles recounted (55); counts-and-top-topics.md (131; topics 10 and 17) | Correct | DE bank role split (66) differs from a plain role-text count (67) by one row; within the note's own caveat |
| Section 6: dataeng topics 24 More, 10 Less; drills 41 More, 13 Less; the 10 Less important topic ids | research/46 section 6 | counted in dataeng-topics-*.js and dataeng-practice.js | Correct | |
| Section 5: dataeng 34 topics, 54 drills, 133 sources; totals 256 and 515 | research/46:200,202,446 | counted after this review: 56 drills, 145 sources (node check-data.js agrees) | Outdated, fixed | dataeng 56 and 145; totals set to the sum of the four rows as they now stand (259 and 529, the analytics row had also changed); a line lists the 12 sources and 2 drills added. site-changes-2026-12-23.md:11 keeps the first-built 133 (not edited) |
| Section 6: dataeng drills 41 More, 13 Less after the new drills | research/46:254 | counted: 42 More, 14 Less | Added | A short note: no dataeng tag changed, why spark and kafka stay More, and the two new drills |
| "a chain of 2 to 4 follow-ups" for every topic | research/46:204 | counted: dataeng kafka now 5 (this review), analytics has one topic with 5 | Outdated, fixed | Now "2 to 5 follow-ups (most have 3 or 4)" |
| Section 10: "dataeng: Spark (17), dbt (7), Kafka (6), ..." with Snowflake uncounted | research/46:445 | counted by site in dataeng-sources.js: Snowflake 30, Spark 17 plus 2 source files, Airflow 9, Kafka 8, dbt 7, Kimball 7 | Imprecise, fixed | Now in order with counts: Snowflake 31, Spark 19, Airflow 9, Kafka 8, dbt 7, Kimball 7, Databricks 7, AWS 6, Temporal 4, plus PostgreSQL |
| Coverage section 5: drill numbers from the 46-drill version (14 links wrong now) | coverage-data-engineering.md:258-306 | dataeng-practice.js, each link read against the drill text | Outdated, fixed | DE-004 p40, 010 p30, 012 p22, 018 p31, 026 p48, 029 p38, 032 p17, 036 p47, 047 p46, 051 p29, 052 p23, 055 p43, 062 p49, 069 p24 and p51; note added |
| Coverage section 6: "34 topics and 53 drills"; DE-068 dataeng#p51, p52 | coverage-data-engineering.md:372,382 | dataeng-practice.js | Outdated, fixed | "then had ... 53 drills (54 since)"; DE-068 now p52, p53 |
| coverage-sql.md SQL-015 cites dataeng#p33 (now the REVOKE drill) | research_notes/Data AI interview question bank/coverage-sql.md:416 | dataeng-practice.js p39 is the three-days-in-a-row drill | Left open | Another reviewer's file; should read dataeng#p39. SQL-033's dataeng#p4 is right |
| Coverage DE-003 (medallion model for retail, Staff) Covered | dataeng-topics-3.js dataeng#lakehouse (retail layers table, next 3), dataeng-topics-1.js dataeng#supply next 3, p11 | DE-003 (no follow-ups listed) | Correct | Layers, checks between layers and gold facts are named; depth fits a row with no follow-ups |
| Coverage DE-007 (lakehouse against warehouse, when to pick each) Covered | dataeng#lakehouse a, more 2 table | DE-007 | Correct | |
| Coverage DE-010 (medallion architecture) Covered | dataeng#lakehouse, p11, p30 | DE-010 | Correct | |
| Coverage DE-011 ("What is Delta Lake?") Covered, but the dataeng answer named no log or versions | dataeng-topics-3.js:281 dataeng#lakehouse next 1 | DE-011; https://docs.databricks.com/aws/en/delta/ (updated 2026-11-17); https://docs.databricks.com/aws/en/delta/history (updated 2026-12-15) | Added | Next 1 now has the transaction log, a version per change, time travel, the Databricks default, and names the part Delta Lake on Databricks (Cloud data platforms). Sources dbx_delta, dbx_hist |
| Coverage DE-012 (two dependent nightly jobs, asked at Databricks) Covered for Airflow only | dataeng-topics-2.js dataeng#airflow next 5 | DE-012; https://docs.databricks.com/aws/en/jobs/run-if (updated 2026-11-13); https://docs.databricks.com/aws/en/jobs/trigger-table-update (updated 2026-11-06) | Added | New follow-up: the same in Lakeflow Jobs (task dependency with the All succeeded default, table update trigger with a wait, Run Job task). Sources dbx_dep, dbx_trig |
| Coverage DE-017 (type 2 customer dimension) Covered; vendor-listed follow-up "indexes" not taught | dataeng-practice.js p55 (new) | DE-017; run in PostgreSQL 16.14; https://docs.aws.amazon.com/redshift/latest/dg/c_unsupported-postgresql-features.html; https://docs.snowflake.com/en/sql-reference/sql/create-index | Added | Drill p55, Less important (vendor list only): partial unique index on current rows (second current row refused, tested), lookup index; Redshift and Snowflake differences |
| Coverage DE-027 (Spark skew and partitioning, Uber L4) Covered | dataeng-topics-3.js dataeng#spark more 2-3, next 2-3 | DE-027 | Correct | AQE skew rule, salting, shuffle partitions and repartition against coalesce are there |
| Coverage DE-028 (broadcast joins, narrow and wide, Netflix L4 phone screen) Covered | dataeng#spark a, more 0 and 5, next 1 | DE-028 | Correct | |
| Coverage DE-048 (Spark join types incl. broadcast nested loop; GROUP BY against window) Covered | dataeng#spark more 0, 1 and 4 | DE-048 | Correct | |
| Coverage DE-037 (15 minute window count from a stream, Meta L5 ETL part) Covered only with Spark code | dataeng-practice.js p54 (new); dataeng-topics-4.js dataeng#trending more 1 | DE-037; run in Python 3.14.2 | Added | Drill p54, More important: plain Python tumbling window with a 5 minute watermark, late events set aside, flush at the end (4, 1, 2 windows, tested) |
| Coverage DE-055 (Snowflake time travel, stream and task in one query) Covered | dataeng#sfchange, p8, p43 | DE-055 | Correct | |
| Coverage DE-056 (what is a dbt incremental model) Covered | dataeng-topics-3.js dataeng#dbtinc | DE-056; dbt run in dbt-core 1.12.8 with dbt-duckdb (earlier row) | Correct | |
| Coverage DE-057 (your experience with dbt incremental models) Covered | dataeng#dbtinc q, next 3 | DE-057 | Correct | The story itself must be the owner's own |
| Coverage DE-070 (real time ad clicks: batch against streaming, idempotency, late data) Covered | dataeng-topics-4.js dataeng#clicks more 2, next 2 | DE-070 | Correct | |
| Vendor called "Exponent" in the DE bank (15 mentions) | research_notes/Data AI interview question bank/data-engineering.md:125-235 | https://www.aced.io/blog/top-data-engineering-interview-questions | Imprecise, fixed after the review | Naming only: the site is now Aced (formerly Exponent). Renamed at the coordinator's request; the 10 aced.io links are unchanged |

### Counts

- Claims checked: 140
- Correct: 111
- Wrong: 3 (all fixed)
- Outdated: 6 (all fixed)
- Imprecise: 10 (all fixed)
- Fixed in total: 19
- Added: 6 (2 drills, 2 follow-ups, 1 deeper follow-up answer, 1 note in research/46)
- Tag changed: 0
- Left open: 3 (the kafka tag kept More important for the owner to confirm; a stale drill link in coverage-sql.md, another reviewer's file; the old vendor name in the DE bank)
- Not verifiable: 1 (the PySpark code: no Java 17 or 21 on this machine, so it stays "checked against the docs, not run")

## Applied AI engineering guide (reviewer "aieng")

Drill numbers in this file count from p0 (G.practice[i] is pi); the page shows number i + 1, and the repo files edited in this review use the page numbers (pi + 1).

Paths are repo-relative; a bare aieng-*.js name means site/data/interview/aieng-*.js. Line numbers are as of the end of the review. Code was run in a scratch folder outside the repository (python3 -I 3.14.2, sqlite3 3.54, PostgreSQL 16, DuckDB 2.0.1). Anthropic facts come from the Claude docs tools, read 2026-12-23.

| Claim | Where | Source | Verdict | Fix |
|---|---|---|---|---|
| Agent runs SQL: error rate per tool and step-limit runs, outputs `get_claim\|5\|3\|60.0` ... `r2\|u7\|3`, "(tested in sqlite3)" | site/data/interview/aieng-topics-1.js:149 a-state ex | run in sqlite3 3.54, PostgreSQL 16, DuckDB 2.0.1 | Correct | |
| Tool loop with fake model prints `Claim C-104 is open for $1200.` and `[True, False]` | aieng-topics-1.js:296 a-loop ex | run with python3 -I | Correct | |
| Chunking with overlap, RRF `['A', 'D', 'B'] 0.032266`, recall at 3 and 4 `0.5 0.833`; B before E on a tie | aieng-topics-2.js:59-61 r-defend ex | run; heapq.nlargest is stable like sorted | Correct | |
| BM25 top documents `[('refunds', 2.845), ('giftcards', 2.058), ('delivery', 1.928)]` | aieng-topics-2.js:68 r-defend more 4 | run, and recomputed by hand | Correct | |
| Judge agreement 0.8, luck 0.575, kappa 0.53 | aieng-topics-2.js:294 e-judge ex | run; recomputed | Correct | |
| Regression gate `old 3 of 3`, `new 1 of 3`, broke refund-01 and json-01 | aieng-topics-2.js:331 e-regress ex | run | Correct | |
| Two-proportion z test 400/2000 vs 460/2000 gives (2.31, 0.021) | aieng-topics-2.js:373 e-online ex | run; statsmodels 0.15 proportions_ztest z=2.309, p=0.0209 | Correct | |
| Compaction function: 36 words, keeps `['user', 'assistant']`, returns the same list under budget | aieng-topics-3.js:101 d-store ex | run | Correct | |
| asyncio SSE server: leaver gets 2 words, job-1 cancelled, job-2 done, 7 words, bad move rejected | aieng-topics-3.js:145 d-live ex | run 6 times, same output each time | Correct | |
| Caching cost $850.0 vs $284.32 a day, TTFT 1300 vs 1050 ms | aieng-topics-3.js:221 d-cost ex | run; recomputed with Sonnet 5.6 prices (pricing page) | Correct | Writes are also billed at the hit price in the formula, a $0.17 overcount; harmless in a worst case |
| Sonnet 5.6 list prices: input $2, 5-minute write $2.50, hit $0.10, output $10 | aieng-topics-3.js:221 d-cost ex comment | https://platform.claude.com/docs/en/about-claude/pricing | Correct | |
| NDCG at 3: 0.84 (4.0 of 4.762) and 1.0 | aieng-topics-3.js:303 d-recsys ex | run; recomputed | Correct | |
| Greedy `['A', 'x', '<end>']` p 0.20; beam `['B', 'z', '<end>'] 0.36` | aieng-topics-3.js:384 b-sampling ex | run; traced by hand | Correct | |
| Attention outputs `[[1.203, 1.0], ...]` and causal `[[1.0, 0.0], [0.33, 0.67], ...]` | aieng-topics-3.js:461 b-transformer ex | run; row 1 recomputed by hand | Correct | |
| Current Claude models (Fable 5.2, Opus 5.6, Sonnet 5.6, Haiku 5.5): 1M context, 128,000 output tokens | aieng-topics-3.js:342 b-tokens table | https://platform.claude.com/docs/en/about-claude/models/overview | Correct | |
| 1M tokens is about 555,000 words on the tokenizer since Opus 4.7, about 750,000 on older models | aieng-topics-3.js:343 b-tokens table | models overview | Correct | |
| "token counting endpoint gives the exact number for a request" | aieng-topics-3.js:349 b-tokens more 2 | https://platform.claude.com/docs/en/build-with-claude/token-counting ("The token count is an estimate") | Imprecise, fixed | Now "gives a close estimate ... and the usage numbers in the reply give the real count" |
| Sampling rules: 2026-10-21 takes no temperature, top_p or top_k; 2023-06-01 on 4.7+ only temperature 1 and top_p 0.99; both together a 400 on every model | aieng-topics-3.js:389 b-sampling more 1 | https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration | Correct | |
| "some current models no longer accept these settings" | aieng-topics-3.js:373 b-sampling why | thinking configuration page: all current models are 4.7 or later | Imprecise, fixed | "current Claude models no longer let you change these settings [[c_sampling]]" |
| "Some current models do not accept a temperature setting at all" | aieng-topics-2.js:433 e-halluc next 1 | thinking configuration page | Imprecise, fixed | Now: newest API version takes none, the older one only the default of 1 |
| "Some current models no longer accept the setting at all" | aieng-practice.js:30 p10 | thinking configuration page | Imprecise, fixed | Same wording fix |
| "some current models reject temperature outright" (playground) | aieng-topics-3.js:48 d-stream next 4 | thinking configuration page | Imprecise, fixed | Same fix; also fixed the copy in research_notes/Data AI interview question bank/coverage-ai-llm.md:600 |
| Same wording in the temperature term card, also[0].ex: "some newer models do not accept a temperature at all" | site/data/t/aiml.js:1271 | thinking configuration page | Left open | Term card: not mine to edit; listed for the owner. Left after the review too: a merged card shows its main wording only, so the site never shows this one |
| Temperature card ex: a policy bot "runs at a low temperature, such as 0 to 0.2" | site/data/t/aiml.js:1243 | thinking configuration page | Imprecise, fixed after the review | Not settable on current Claude models (the card's own test field says so). The example now starts "On a model that accepts a temperature" and adds that some newer models, such as Claude models from Opus 4.7 on, take only the default, so the request leaves temperature out |
| Temperature and top-p cards: test and vs fields (only default on 4.7+, none on 2026-10-21, both together a 400) | site/data/t/aiml.js:1244-1245, 1292 | thinking configuration page | Correct | |
| ml-24: lower the temperature; caveat that Claude models from Opus 4.7 on take only the default | site/data/q/aiml.js:642 ml-24 | thinking configuration page | Correct | No edit needed |
| dai-llm temperature row and 60-second answer (only default from Opus 4.7, 400 on 2026-10-21, Sonnet 4.6 still takes lower values, both together a 400) | site/data/guide/data-ai.js:147 dai-llm | thinking configuration page | Correct | Not mine to edit; nothing to list |
| 429 table: retry-after; `enforced_spend_limit_reached` has no retry-after; `ramp_limit_exceeded`; raise traffic one step a minute | aieng-topics-3.js:17-19 d-stream table | https://platform.claude.com/docs/en/api/rate-limits | Correct | |
| 529 on Claude, 503 on OpenAI mean overloaded | aieng-topics-3.js:20 d-stream table | api/errors (529 overloaded_error); OpenAI error-codes page (503 model temporarily overloaded) | Correct | |
| Mid-stream error event; keep partial; on 4.6+ ask to continue; structured outputs or strict tools: resend; tool use and thinking blocks not partly recoverable | aieng-topics-3.js:21, 27 d-stream | https://platform.claude.com/docs/en/build-with-claude/streaming | Correct | |
| Rate limits per minute in RPM, ITPM, OTPM, token bucket that refills continuously | aieng-topics-3.js:24 d-stream more 1 | rate-limits page | Correct | |
| Server-side fallback covers refusals only; rate limit, overload or server error come back as usual | aieng-topics-3.js:25 d-stream more 2; aieng-review.js:27 | https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/server-side-fallback | Correct | |
| Cache reads do not count toward the input token limit | aieng-topics-3.js:26; aieng-practice.js:102 p44 | rate-limits page (cache-aware ITPM) | Correct | |
| p44: ramp limit 429 `ramp_limit_exceeded` when moving traffic to a fallback model | aieng-practice.js:102 p44 | rate-limits page (each model has its own ramp limit) | Correct | |
| p45: on retry continue on Claude 4.6+, resend with structured outputs or strict tools | aieng-practice.js:104 p45 | streaming page | Correct | |
| OpenAI also has daily limits; retry-after on both 429 and 503 | aieng-topics-3.js:47 d-stream next 3 | https://developers.openai.com/api/docs/guides/rate-limits | Correct | |
| SDK retries connection errors, timeouts, 408, 409, 429, 5xx with backoff and follows retry-after | aieng-topics-1.js:223 a-fail more | https://platform.claude.com/docs/en/api/errors (Retries) | Correct | |
| MCP: one client per server; tools, resources, prompts; stdio local, HTTP remote; JSON-RPC 2.0 | aieng-topics-1.js:111 a-frame more 2 | https://modelcontextprotocol.io/docs/learn/architecture | Correct | |
| MCP 2026-07-28 is current; stateless, no initialize handshake or session, version and capabilities per request, `server/discover` | aieng-topics-1.js:112 a-frame more 3 | https://modelcontextprotocol.io/specification/2026-07-28/changelog; /specification/versioning | Correct | |
| MCP 2026-07-28 deprecates roots, sampling and logging; 12 months' notice, removal no earlier than 2027-07-28 | aieng-topics-1.js:113 a-frame more 4 | /specification/2026-07-28/deprecated and changelog | Correct | |
| LangGraph: Postgres saver for production, SQLite for local work; in-memory lost on restart | aieng-topics-1.js:130 a-frame next | https://docs.langchain.com/oss/python/langgraph/checkpointers | Correct | |
| MCP token passthrough; ask only for the scopes a task needs | aieng-topics-1.js:131 a-frame next | https://modelcontextprotocol.io/docs/tutorials/security/security_best_practices | Correct | Spec lets clients ask for all `scopes_supported` when a 401 names none; "only what you need" is the recommended design |
| Anthropic's agents guide: frameworks hide prompts, start with direct API calls | aieng-topics-1.js:110 a-frame more 1 | https://www.anthropic.com/engineering/building-effective-agents | Imprecise, fixed | Added that the post dates from December 2024 and now carries a note that much of its tooling has changed |
| Workflows vs agents; five workflows; routing to smaller models; agents trade cost and speed; sandbox testing | aieng-topics-1.js:29-32, 89; aieng-practice.js:10 p0; aieng-review.js:9 | building-effective-agents | Correct | |
| Tool description is "by far the most important factor" | aieng-topics-1.js:70 a-design more | https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools | Correct | |
| Tool definition: name, description, JSON Schema input | aieng-practice.js:12 p1 | define-tools | Correct | |
| One tool_result per tool_use, is_error on failure; results first, matched by id; tool runner in the SDKs | aieng-topics-1.js:221, 298, 301, 302 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls; tool-runner (beta) | Correct | |
| Parallel calls: both results in the next message with call ids, cited to handle-tool-calls | aieng-topics-1.js:321 a-loop next 2 | https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use | Imprecise, fixed | Now "in one user message ... before any text", cited to a new source c_parallel (added to aieng-sources.js) |
| Direct injection defense: "rules that do not depend on the prompt staying secret [[c_inject]]" | aieng-topics-1.js:255 a-secure table | mitigate-jailbreaks has no such advice; reduce-prompt-leak says no method is foolproof | Imprecise, fixed | Now "no secrets in the prompt, since no method fully stops a prompt from leaking [[c_leak]]"; new source c_leak |
| Indirect injection: untrusted text only in tool results, labeled with its source | aieng-topics-1.js:256 a-secure table | mitigate-jailbreaks | Correct | |
| Retained data never used for training without express permission; ZDR options | aieng-topics-1.js:263 a-secure more | https://platform.claude.com/docs/en/manage-claude/api-and-data-retention | Correct | |
| Claude Code caps a tool response at 25,000 tokens by default; search_contacts over list_contacts | aieng-practice.js:46 p17; aieng-topics-1.js:71 | https://www.anthropic.com/engineering/writing-tools-for-agents | Correct | |
| PromptLayer "its agent design round grades ..." and "PromptLayer grades whether it works" | aieng-topics-1.js:58, 209, 291, 322; aieng-topics-2.js:242; aieng-topics-3.js:216 | https://blog.promptlayer.com/the-agentic-system-design-interview-how-to-evaluate-ai-engineers/ (advice to hiring teams) | Imprecise, fixed | Now "PromptLayer's guide for interviewers"; source title says "advice for interviewers"; same fix in ai-llm.md:255 |
| Elicit round: interviewer plays PM; the four changes stated as the tasks | aieng-topics-3.js:134 d-live why | https://elicit.com/blog/how-to-hire-ai-engineers ("examples of topics we might hit upon") | Imprecise, fixed | Now "Its example topics: ..." |
| "Expect new requests in the middle of the round [[elicit]]" | aieng-topics-3.js:150 d-live more 1 | Elicit post never says requirements change | Imprecise, fixed | Now "one change request after another: ... the post lists several example changes"; bank row AI-114 follow-up "Requirements change during the round" reworded (ai-llm.md:138) |
| Elicit's rounds test async programming, defensive coding and distributed systems because LLM calls are slow and fail | aieng-practice.js:76 p32; aieng-topics-4.js:78 | Elicit post (also lists scaling and performance) | Correct | |
| FastAPI 0.135.0 SSE: yield with EventSourceResponse, 15 s keep-alive comment, X-Accel-Buffering: no | aieng-topics-3.js:151 d-live more 2 | https://fastapi.tiangolo.com/tutorial/server-sent-events/ | Correct | |
| Starlette `await request.is_disconnected()` | aieng-topics-3.js:151; aieng-sources.js st_req | https://starlette.dev/requests/ | Outdated, fixed | Old GitHub URL (encode/starlette) now redirects to Kludex/starlette; source now points at the docs site starlette.dev |
| Presidio warns automated detection cannot find all sensitive data | aieng-topics-1.js:262 a-secure more | https://presidio.dataprivacystack.org/ | Outdated, fixed | Fact correct; the source URL now 301-redirects, so aieng-sources.js presidio points at the new site |
| "Azure AI Search" uses RRF for hybrid queries, small k such as 60 works best; ranks text with BM25 | aieng-topics-2.js:64, 69; aieng-review.js:17; aieng-sources.js az_rrf | https://learn.microsoft.com/en-us/azure/search/hybrid-search-ranking; /azure/search/whats-new (renamed Foundry IQ, November 2026) | Outdated, fixed | Facts correct; renamed to "Foundry IQ (Azure AI Search)" in the text and the source title (another session then tuned the wording) |
| Contextual retrieval: 50 to 100 tokens of context before indexing; 49% fewer failed retrievals, 67% with reranking | aieng-topics-2.js:65 r-defend more 2 | https://www.anthropic.com/research/contextual-retrieval | Imprecise, fixed | 49% needs contextual BM25 too (35% with embeddings alone): now says both indexes and gives the 35% |
| p42: "add a line of context to each chunk before embedding, which ... cut failed retrievals by 49%" | aieng-practice.js:98 p42 | contextual retrieval post | Imprecise, fixed | Now "before embedding and keyword indexing" |
| Under 200,000 tokens (about 500 pages) put the whole knowledge base in the prompt, with caching | aieng-topics-2.js:24; aieng-topics-3.js:366 (about 400 tokens a page) | contextual retrieval post | Correct | |
| Graders: code fastest and most reliable, "human grading the slowest", test a model grader before scaling | aieng-topics-2.js:255 e-offline more | https://platform.claude.com/docs/en/test-and-evaluate/develop-tests | Imprecise, fixed | Now "human grading the most flexible but slow and expensive" |
| Judge tips: detailed rubric, clear verdict or 1 to 5, let it reason first | aieng-topics-2.js:301 e-judge more | develop-tests (grader with thinking on) | Correct | |
| Compaction: server summary at a threshold or on demand; "the docs advise keeping the recent turns word for word" | aieng-topics-3.js:106 d-store more 1 | https://platform.claude.com/docs/en/build-with-claude/compaction (beta; no such advice) | Imprecise, fixed | Now "(in beta)" and "write your own summarizer, which lets you keep the most recent turns word for word" |
| Context guide: choose what to keep; clearing tool results is the lightest compaction; notes outside the window; sub-agents | aieng-topics-3.js:107; aieng-topics-1.js:182 | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | Correct | |
| Everything counts against the window, thinking included; context rot | aieng-topics-3.js:108, 344, 348; aieng-practice.js:34 p12 | https://platform.claude.com/docs/en/build-with-claude/context-windows | Correct | |
| 600 images or PDF pages per request on 1M models, 100 on 200K models | aieng-topics-3.js:187 d-docs | context-windows page | Correct | |
| Batches half price, most within an hour, results kept 29 days | aieng-topics-3.js:190 d-docs; aieng-practice.js:72 p30 | https://platform.claude.com/docs/en/build-with-claude/batch-processing | Correct | |
| Latency page: fastest model that does the job, stream, keep max_tokens to need (it cuts off) | aieng-topics-3.js:229 d-cost more | https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-latency | Correct | |
| Anthropic has no embedding model; docs point to Voyage AI | aieng-topics-3.js:422 b-embed | https://platform.claude.com/docs/en/build-with-claude/embeddings | Correct | |
| Prompting: long documents near the top; 3 to 5 varied examples in `<example>` tags; if a colleague is confused, so is the model | aieng-topics-4.js:90, 93, 127, 140; aieng-practice.js:40 p15 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices | Correct | |
| Prompting overview: success criteria and tests before you start; latency or cost may be fixed by another model | aieng-topics-3.js:538; aieng-topics-4.js:128 | https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/overview | Correct | |
| Hallucination levers: allow "I don't know", quotes first on long documents, withdraw claims without a quote, compare several runs | aieng-topics-2.js:106, 176, 194, 409-411, 417 | https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations | Correct | |
| Prompt caching reuses a processed prefix; cached part cheaper and faster | aieng-topics-2.js:215, 232; aieng-topics-3.js:501, 505 | https://platform.claude.com/docs/en/build-with-claude/prompt-caching | Correct | |
| Design guide (not mine): "all four models in the current lineup accept 1 million tokens" | relayed in the hand-over note data-ai-qbank-files-2026-12-23.md:40 (design#t-rag) | models overview | Correct | Holds; design guide not edited |
| Design guide (not mine): Haiku 5.5 "from $0.10 and $0.50", for prompts up to 100,000 tokens, more above | relayed in the hand-over note :41 (design#t-modelcost) | pricing page ($0.50 / $2.50 above 100,000) | Correct | Holds; design guide not edited |
| Structured outputs: the app "still has to handle refusals" | aieng-topics-1.js:72 a-design more | https://developers.openai.com/api/docs/guides/structured-outputs ("still needs to handle refusals, incomplete responses, and API errors") | Imprecise, fixed | Adds replies cut off at the token limit, and API errors |
| A model upgrade can change outputs ("switch model snapshots") | aieng-topics-2.js:337 e-regress more | https://developers.openai.com/api/docs/guides/model-optimization | Correct | Fact holds; reworded to "a newer dated version of the model" because "snapshots" opened the DB snapshot term card |
| OpenAI self-serve fine-tuning shut down on 2026-12-15; existing models run until their base models shut down | aieng-topics-3.js:537, 558; aieng-review.js:35; aieng-sources.js o_optim | model-optimization page | Correct | |
| Copilot Studio: low-code tool for agents and workflows, connected to company data, published to users' channels | aieng-topics-4.js:168 ps-intake more | https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio (updated 2026-12-21) | Correct | |
| `Task.cancel()` only asks; CancelledError at the next await; re-raise after clean-up | aieng-topics-3.js:152 d-live more | https://docs.python.org/3/library/asyncio-task.html | Correct | |
| Made-up ROI sums: 2,000 hours and $120,000 a year; $180,000 of licenses against $900,000 or $300,000 | aieng-topics-4.js:167 ps-intake, :202 ps-rollout | recomputed | Correct | |
| Drill sums: p7 (42%, 98%), p14 (35%), p22 (5 chunks), p23 (D1 0.0325, D3 0.0323), p29 ($1,200, $60), p35 (0.88), p39 (0.67) | aieng-practice.js:23, 37, 55, 57, 69, 81, 89 | recomputed by hand | Correct | |
| OWASP ids LLM01:2025 and LLM08:2025 | aieng-sources.js:158, 161 owasp01, owasp08 | https://genai.owasp.org/llm-top-10/ (presents the 2025 list; a 2026 list is linked with no status or date) | Correct | Kept the 2025 ids; owner may switch once OWASP marks the 2026 list final |
| Four-fifths rule given as the current US federal screen | aieng-topics-4.js:236 ps-govern more 2, :252 ps-govern a; aieng-practice.js:90 p39 | https://www.eeoc.gov/newsroom/eeoc-approves-final-rule-rescinding-uniform-guidelines-employee-selection-procedures (vote of 2026-12-08) | Outdated, fixed | Adds the vote to rescind and that it takes effect 30 days after Federal Register publication; new source eeoc_ugesp |
| Same four-fifths statement in the coverage file | research_notes/Data AI interview question bank/coverage-ai-llm.md:267 | EEOC release | Outdated, fixed | Adds the vote and the effective date rule |
| Same four-fifths fact in files I may not edit | site/data/t/oatests.js:623-630 (Bias audit card, opens on this page); site/data/interview/oa-topics-2.js:345; oa-practice.js:68; research_notes/Online assessments and screening tests/personality-and-game-tests.md:21 | EEOC release | Left open | Not my files; listed. The HireVue lines report a vendor's claim and stay true |
| NIST page: RMF 1.0 and AI 600-1 only | aieng-topics-4.js:235 ps-govern more 1; aieng-sources.js:195 nist_page | https://www.nist.gov/itl/ai-risk-management-framework (draft SI RMF 2.0 of 2026-12-09, comments until 2027-02-08) | Outdated, fixed | Adds the draft and its new name; source title updated |
| AI-019 and AI-077: scaling the store, read replicas not named | aieng-topics-2.js:234 r-design next 4 | https://learn.microsoft.com/en-us/azure/search/search-capacity-planning; https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-query | Added | Follow-up on replicas, partitions, splitting by tenant and changing the embedding model; sources az_cap, az_vquery; coverage-ai-llm.md:447, 461 updated |
| AI-110: efficiency on your own GPUs, tokens per second not named | aieng-topics-3.js:249 d-cost next 4 | https://developer.nvidia.com/blog/llm-benchmarking-fundamental-concepts/ (TTFT, time between tokens, system tokens per second; throughput levels off near the largest batch) | Added | New follow-up, source nv_bench; coverage-ai-llm.md:468 updated |
| AI-110: GPU use (utilization) on your own servers | coverage-ai-llm.md:468 | no primary source read for a utilization measure | Left open | A model-team topic; the new follow-up covers speed and throughput |
| Coverage sample: AI-004 RAG end to end; AI-082 RAG over company documents, stale and duplicate files | aieng-topics-2.js r-design, r-defend, r-fresh (near-duplicates removed at ingestion, line 120) | ai-llm.md rows and follow-ups | Correct | Answered at depth |
| Coverage sample: AI-006 a looping agent; AI-071 a tool call fails or times out | aieng-topics-1.js a-fail; aieng-practice.js:13 p2 | ai-llm.md | Correct | |
| Coverage sample: AI-013 where to store the data, which database; AI-021 define agentic, which framework | aieng-topics-1.js a-state (PostgreSQL checkpoints), a-define, a-frame | ai-llm.md | Correct | |
| Coverage sample: AI-036, AI-091, AI-098, AI-117 agent design cases, with prompts per step and token cost | aieng-topics-1.js a-design, a-fail, a-secure; aieng-topics-3.js d-cost; aieng-topics-4.js ps-prompt | ai-llm.md | Correct | |
| Coverage sample: AI-014, AI-039, AI-068, AI-070 evals, recall at k, hallucination and stale documents | aieng-topics-2.js e-offline, e-regress, r-explain, r-defend, e-halluc, r-fresh | ai-llm.md | Correct | |
| Coverage sample: AI-016, AI-059 streaming at scale, fallback, load balancer, storage; AI-065 latency under load | aieng-topics-3.js d-stream, d-lb, d-store, d-cost; aieng-practice.js p31, p44, p45 | ai-llm.md | Correct | AI-019 and AI-110 were thin: rows above |
| d-recsys and design#t-mlsystem did not link each other | aieng-topics-3.js:295 d-recsys see | design guide (the solutions session added the link back) | Added | `see: "design#t-mlsystem"` |
| e-judge tagged Less important | aieng-topics-2.js:281 e-judge | job-postings-depth.md (evals: deep for applied AI); owner rule of 2026-12-23 | Tag changed | Less to More; why says a missing report is not proof, so the postings set the tag |
| e-regress tagged Less important | aieng-topics-2.js:324 e-regress | job-postings-depth.md (a target posting names it) | Tag changed | Less to More |
| e-online tagged Less important | aieng-topics-2.js:360 e-online | job-postings-depth.md (Kin asks for A/B tests; Twilio names offline and online evals) | Tag changed | Less to More; 2 bank rows, but the postings name it |
| r-access tagged Less important | aieng-topics-2.js:130 r-access | job-postings-depth.md (4 of 7 AI engineer postings; 3 of 5 AI business postings) | Tag changed | Less to More; why gives the counts; source depth added |
| ps-rollout tagged Less important | aieng-topics-4.js:189 ps-rollout | job-postings-depth.md (3 of 5 AI business postings ask for rollout and adoption) | Tag changed | Less to More; why says no question-level report is a limit of the search |
| Drills p14 (adoption rate), p19 (MCP), p25 (judge position bias) tagged Less | aieng-practice.js:37, 49, 61 | their topics' evidence; the postings list MCP under agents | Tag changed | Less to More (page numbers 15, 20, 26) |
| Review card "An LLM judge is a model too" tagged Less | aieng-review.js:22 | as e-judge | Tag changed | Less to More |
| Less kept: d-lb, d-docs, d-recsys; drills p22, p23, p34, p37, p47, p49 | aieng-topics-3.js:53, 176, 290; aieng-practice.js:55, 57, 79, 85, 107, 111 | ai-llm.md (1 or 2 rows each); job-postings-depth.md does not name them | Correct | Thin evidence and no posting names them, so Less by the owner's rule |
| b-kv and b-lab (lab-only) tagged Less important | aieng-topics-3.js:491, 563 | brief; ai-llm.md (13 lab-only rows) | Correct | Stay Less, not Can skip |
| r-fresh is Less while its drill p21 (a replaced policy) is More | aieng-topics-2.js:93; aieng-practice.js:53 | ai-llm.md (AI-070 asks it; AI-082's list names it) | Left open | Judgment for the owner: 3 rows touch stale documents, no posting names it |
| Drill pointers `p43`, `p44` for rate limits and a broken stream | research/46-question-bank-data-ai-2026-12-23.md:171 | aieng-practice.js | Wrong, fixed | Now `p45`, `p46` (page numbers; first fixed to p44, p45 counted from 0) |
| Other aieng drill pointers counted from 0 | research/46-question-bank-data-ai-2026-12-23.md:150, 158, 262, 303 | coordinator's correction: the page counts from 1 | Wrong, fixed | Now `p20`, `p24`, `p15`/`p20`/`p26`, `aieng#p48`; each checked against the drill text |
| 38 aieng drill numbers on 29 lines, old numbers counted from 0 (some from before two drills were added) | coverage-ai-llm.md:429-792 | aieng-practice.js | Wrong, fixed | All rewritten as page numbers and checked against the drill text; note at line 737 rewritten |
| Sierra and Distyl row: "a streaming take-home"; "aced.io candidate reports" | research/46-question-bank-data-ai-2026-12-23.md:303 | ai-llm.md (Sierra on aced.io, Distyl on PracHub) | Imprecise, fixed | Now speech-to-text, drill aieng#p48, "2 candidate reports, read directly: aced.io (Sierra) and PracHub (Distyl)" |
| Capital One LLM core team source "Prep vendor and candidate rows" | research/46-question-bank-data-ai-2026-12-23.md:299 | ai-llm.md AI-051 to AI-054 | Imprecise, fixed | Now "1 candidate report, read directly (a PracHub repost of an Interview Query report; rows AI-051 to AI-054)" |
| Section 6 listed e-judge, e-regress, e-online, r-access, ps-rollout as Less | research/46-question-bank-data-ai-2026-12-23.md:260-262 | tag changes above | Outdated, fixed | Six Less topics now; new paragraph gives the moves and counts (33 More, 6 Less topics; 46 More, 6 Less drills) |
| Section 8 item 5: rollout and adoption | research/46-question-bank-data-ai-2026-12-23.md:363 | job-postings-depth.md | Outdated, fixed | Now More important, `aieng#ps-rollout` |
| Section 9: design guide links and Haiku 5.5 price still to do | research/46-question-bank-data-ai-2026-12-23.md:388 | design guide; pricing page | Outdated, fixed | Now "done on 2026-12-23", with both Haiku 5.5 price levels |
| Sections 3 and 4 AI counts: 114 scored; 51/37/26 to 91/21/2 to 106/8/0; 13 lab only; counts per tag | research/46-question-bank-data-ai-2026-12-23.md sections 3, 4 | recount (aieng/topics_count.py over ai-llm.md and coverage-ai-llm.md) | Correct | |
| "85 of 116 counted AI rows report no follow-up" | research/46 section 3 | recount over ai-llm.md | Correct | |
| GPU batching asked only in Anthropic rows; no US report names LLM-as-judge or prompt injection | research/46 sections 3 and 8 | ai-llm.md | Correct | |
| Outline claims on b-lab, b-kv, d-cost; section 8 item ids and tags | research/46 sections 4 and 8 | aieng topic files | Correct | |
| Bank cites the Point72 recommender row as AI-031 | research_notes/Data AI interview question bank/ai-llm.md:289, 291 | ai-llm.md:55-56 (AI-031 is Morgan Stanley; AI-032 is Point72) | Wrong, fixed | Now AI-032 |
| Cache minimums: 512 tokens on Opus 5.6, largest minimum 4,096 | coverage-ai-llm.md:414 | https://platform.claude.com/docs/en/build-with-claude/prompt-caching (table) | Correct | |
| PromptLayer framing, two more copies | research_notes/Data and AI interview verification/coverage-ai-eng.md:231, 307 | PromptLayer post (advice to interviewers) | Imprecise, fixed | Now "PromptLayer's guide for interviewers ..." |
| "glue", "unit tests", "Guardrails", "its guardrails", "sliding window" opened unrelated term cards (AWS Glue, dbt unit test, Foundry guardrails, Flink windows) | aieng-topics-1.js:126 a-frame; aieng-topics-2.js:276 e-offline; aieng-topics-3.js:330 d-recsys; aieng-practice.js:108 p47, :116 p51 | site/gloss.js; cards in site/data/t/ | Imprecise, fixed | Reworded: "connection code", "graded by running tests on them", "guardrail metrics" (twice), "short windows of audio that overlap a little" |
| "429" opens the Azure TPM quota card | aieng-topics-1.js:223; aieng-topics-3.js:42, 47; aieng-practice.js:102 | site/data/t/llm.js:1070 tpm-quota (Azure quota per subscription, region and deployment) | Left open | The status code must stay; card not mine to edit |
| "prompt injection" opens the indirect prompt injection card | aieng-topics-1.js:250, 251, 281; aieng-review.js:13 | site/data/t/llm.js:539 | Correct | The card fits the topic |

### Counts

Each row is one claim or one group of like claims (some rows group several drills, lines or bank rows).

- Claims checked: 128 rows
- Correct: 79
- Wrong: 4 (all fixed)
- Outdated: 9 (all fixed)
- Imprecise: 20 (all fixed)
- Fixed: 33 (4 Wrong, 9 Outdated, 20 Imprecise)
- Added: 3 (two follow-ups for coverage, one cross-link)
- Tag changed: 7 rows (5 topics, 3 drills, 1 review card moved from Less to More important)
- Left open: 6 (2 temperature card lines, four-fifths copies in files I may not edit, GPU use for AI-110, r-fresh against its drill, the 429 card)
- Not verifiable: 0

## Excel, Power BI and Tableau items (reviewer "bi")

| Claim | Where | Source | Verdict | Fix |
|---|---|---|---|---|
| "In most regions a new standard warehouse is now Gen2 by default, and Gen2 has its own rates" | site/data/interview/bi-topics-1.js:175 (bi#speed) | https://docs.snowflake.com/en/user-guide/warehouses-gen2 ; https://docs.snowflake.com/en/release-notes/bcr-bundles/2026_03_bundle (Generally enabled since 10.21, June 12-18, 2026) ; BCR-2250 | Correct | None. Gen2 is the default wherever it is available (all but 5 regions; X5LARGE and X6LARGE stay Gen1). The warehouse overview page still says Gen2 is not the default: that page is stale, the bundle is generally enabled. |
| VLOOKUP counts the column number from the range's first column; FALSE for exact; an inserted column moves the result | site/data/q/excel.js dai-ex-01 | https://support.microsoft.com/en-us/office/vlookup-function-0bbc8083-26fe-4963-8ab8-93a18ad188a1 | Correct | |
| Nonnumeric fields go to Rows and numeric fields to Values by default; the four areas | excel.js dai-ex-02 | Microsoft "Use the Field List to arrange fields in a PivotTable" | Correct | |
| Values shows Sum for numbers and Count when Excel reads the column as text | excel.js dai-ex-03 | Microsoft "Create a PivotTable to analyze worksheet data" | Correct | |
| XLOOKUP search_mode 2 is a binary search that needs ascending data; not in Excel 2016 or 2019 | excel.js dai-ex-04 | https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929 | Correct | |
| Growing COUNTIF flags rows 4 and 6; the fixed range flags 2, 4 and 6 | excel.js dai-ex-05 | COUNTIF page; tested in LibreOffice Calc 25.8 | Correct | |
| Trace Precedents (Formulas, Formula Auditing); black arrow and sheet icon for another sheet or workbook, which must be open | excel.js dai-ex-06 | Microsoft "Display the relationships between formulas and cells" | Correct | |
| FILTER with * gives 26, with + gives 24 and 26; XLOOKUP on the product alone gives 24 | excel.js dai-ex-07 | FILTER page; tested in LibreOffice Calc 25.8 | Correct | |
| "In older versions, add a helper column that joins the two keys" | excel.js dai-ex-07 e | Microsoft "Guidelines and examples of array formulas" (Ctrl+Shift+Enter in Excel 2019 and earlier); INDEX/MATCH tested in LibreOffice (26) | Imprecise, fixed | Now gives the no-helper route for Excel 2019 and older: INDEX with MATCH on the multiplied tests, entered with Ctrl+Shift+Enter, or a helper column |
| COUNT 4, COUNTIF 3, COUNTIFS 2; COUNTA 5 | excel.js dai-ex-08 | COUNT and COUNTIFS pages | Correct | |
| ISNUMBER is FALSE for a text date; COUNT against COUNTA; 1 January 1900 is serial 1 | excel.js dai-ex-09 | https://support.microsoft.com/en-us/office/convert-dates-stored-as-text-to-dates-8df7663e-98e6-4295-96e4-32a67ec0a680 | Correct | |
| "use the Error Checking button's convert option" for any text date | excel.js dai-ex-09 e | same page: Error Checking flags text dates with two-digit years (Convert XX to 20XX); DATEVALUE for the others | Imprecise, fixed | Now: the convert offer is for two-digit years; DATEVALUE in a helper column for the rest |
| Power Query reruns its Applied Steps on refresh; query before PivotTable; Enable background refresh; Refresh All is Ctrl+Alt+F5 | excel.js dai-ex-10 | Microsoft "About Power Query in Excel"; "Refresh an external data connection in Excel" | Correct | |
| Report Connections on the Slicer tab; web: Slicer Settings, PivotTable Connections; same data source only; double-click for details | excel.js dai-ex-11 | https://support.microsoft.com/en-us/office/use-slicers-to-filter-data-249f966b-a9d5-4b0f-b31a-12651785d29d ; xl-details page | Correct | |
| A calculated field works on sums: 12 x 25 = 300, real revenue 90; SUMX measure | excel.js dai-ex-12 | "Calculate values in a PivotTable"; "Measures in Power Pivot" | Correct | |
| 150, 30 and 180; context transition; REMOVEFILTERS for percent of total | site/data/q/bi.js dai-bi-01 | https://learn.microsoft.com/en-us/dax/calculate-function-dax (2026-08-04) | Correct | |
| Calculation group button in Model view; Discourage implicit measures must be on; precedence | bi.js dai-bi-02 | https://learn.microsoft.com/en-us/power-bi/transform-model/calculation-groups (2026-05-21; TMDL view also works) | Correct | |
| SAMEPERIODLASTYEAR; partial month -68.06% against +10% with the HasSales pattern | bi.js dai-bi-03 | SAMEPERIODLASTYEAR page (2026-01-22); recomputed | Correct | |
| RANKX: descending by default, Skip leaves gaps after ties, BLANK ranks as 0 | bi.js dai-bi-04 | RANKX page (2026-01-13) | Correct | |
| Remove top rows, then Promote headers; types change after; duplicate names get a dot and a number | bi.js dai-bi-05 | https://learn.microsoft.com/en-us/power-query/table-promote-demote-headers | Correct | |
| Many-to-many at a higher grain; 550, 300 and 850 against 550 | bi.js dai-bi-06 | Microsoft many-to-many guidance (2026-12-16); recomputed | Correct | |
| Four cardinalities; one-to-many is a LEFT OUTER JOIN from the many side with a blank row; limited relationships | bi.js dai-bi-07 | https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand (2026-10-07) | Correct | |
| Dynamic RLS most common; security groups; Test as role; RLS limits only Viewers | bi.js dai-bi-08 | https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security (2026-11-24) | Correct | |
| Dimension filters, no LOOKUPVALUE, one role per user, groups, Performance Analyzer with View as, unexpected values | bi.js dai-bi-09 | https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance (2026-12-16) | Correct | |
| Direct Lake on SQL falls back for views, SQL security and guardrails; OneLake never; framing; no gateway | bi.js dai-bi-10 | https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview (2026-12-17) | Correct | |
| "Direct Lake needs a Fabric capacity (an F SKU)" | bi.js dai-bi-10 e | same page: its capacity table includes P SKUs; https://learn.microsoft.com/en-us/power-bi/support/premium-migration-overview (P SKUs end at their agreement term) | Imprecise, fixed | Now also names an older Premium (P) capacity until its subscription ends |
| Partitions; republishing removes them; 2 hours on Pro, 5 on Premium; RangeStart and RangeEnd; folding | bi.js dai-bi-11 | https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview (2026-07-01); incremental-refresh-xmla | Correct | |
| Partition refresh "On Premium, Premium Per User or Embedded" | bi.js dai-bi-11 e; site/data/interview/bi-topics-3.js:175 (bi#service next) | https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-premium-connect-tools (2026-12-16: Fabric capacities use the endpoint too); P SKU retirement | Imprecise, fixed | Both now say "On a Fabric or Premium capacity, Premium Per User or Embedded" |
| Names must match; every source needs a connection; user list; not a domain controller; standard mode recommended | bi.js dai-bi-12 | service-gateway-data-sources (2026-09-24); service-gateway-install (2026-08-10) | Correct | |
| Format > Edit interactions; visuals cross-filter by default; saved with the report; Select all is no filter | bi.js dai-bi-13 | service-reports-visual-interactions (2026-11-20); power-bi-visualization-slicers (2026-11-17) | Correct | |
| LOOKUP with -1; 2026 is -10%, 2025 is 20%, 2024 null; Tableau's example uses ZN | bi.js dai-bi-14 | Tableau table calculation functions; vds_table_calcs_custom.html; recomputed | Correct | |
| Field parameter: Modeling > New parameter > Fields; no implicit measures | bi.js dai-bi-15 | power-bi-field-parameters (2026-11-20) | Correct | |
| Join repeats rows across levels of detail; relationships keep levels; no FIXED needed; multi-fact since 2024.2 | bi.js dai-bi-16 | https://help.tableau.com/current/pro/desktop/en-us/datasource_relationships_learnmorepage.htm | Correct | |
| Four powerbi follow-ups: row or filter context, MTD with TOTALMTD or DATESMTD, fixed or dynamic RLS, measure or calculated field | bi-topics-3.js:72-79 | CALCULATE, TOTALMTD and DATESMTD pages (2026-01-22), Fabric RLS page, Excel calculated field and Power Pivot pages | Correct | |
| Service follow-ups: gateway setup, personal or standard, composite model and Dual | bi-topics-3.js:170-177 | gateway install, data sources and on-premises pages; desktop-storage-mode (2026-05-21); desktop-composite-models (2026-09-16) | Correct | |
| Tableau follow-ups: main tool, YoY formula, a year filter blanks the growth, modeling | bi-topics-3.js:230-237 | vds_table_calcs_custom.html (same formula); order_of_operations.htm; Table Calculation Types page ("hiding the column keeps the calculation intact") | Correct | |
| Dashboard follow-ups: two slicers that disagree; an Excel executive dashboard | bi-topics-3.js:363-366 | pbi-interact, pbi-slicers, xl-slicers, xl-details pages | Correct | |
| 16 sources added on 2026-12-23 resolve and their titles fit | site/data/interview/bi-sources.js:353-368 | each page fetched on 2026-12-23 | Correct | 15 of 16 as written |
| pbi-storage title "Manage storage mode in Power BI Desktop" | bi-sources.js:360 | the page is now titled "Table Storage Mode in Power BI Semantic Models" (2026-05-21) | Imprecise, fixed | Title updated |
| Excel tags: dai-ex-01 to 06 and 10 More for analyst (rows with 3 to 6 interviews); 07, 08, 09, 11, 12 Less (2 or 1); all Less for bi-ae | site/data/q/excel.js imp fields | bi-ba-employers.md rows BI-083, 103, 104, 106 to 110, 112, 113, 140 | Correct | |
| BI tags: dai-bi-01, 07, 08, 12, 16 More for bi-ae (BI-075 3, BI-080 2 plus 1, BI-072 4, BI-077 3, BI-071 4 interviews); others Less | site/data/q/bi.js imp fields | bi-ba-employers.md | Correct | |
| dai-bi-03 More for bi-ae although BI-084 has 1 plus 1 interviews | bi.js dai-bi-03 | job-postings-depth.md:39 (posting 066 names DAX time intelligence) | Correct | Kept; a judgment the owner may revisit |
| All 16 dai-bi items Less for analyst | bi.js; research/46:246 | job-postings-depth.md analyst table (a BI tool "working in one tool", 7 of 13) | Correct | |
| Rows BI-077, BI-084, BI-099, BI-100 Covered (gateway; YoY and MTD; Direct Lake and composite; one partition) | coverage-bi-ba.md section 6 | read the bank rows and dai-bi-03, 10, 11, 12 and the bi#powerbi and bi#service follow-ups | Correct | |
| Rows BI-082, BI-083 Covered (calculation groups; measure or calculated field) | coverage-bi-ba.md section 6 | dai-bi-02, dai-ex-12, bi#powerbi follow-up | Correct | |
| Excel rows BI-103, 104, 106, 108, 109, 110, 112, 113 Covered | coverage-bi-ba.md section 6 | dai-ex-01 to 04, 06 to 10 against each row's follow-ups | Correct | |
| BI-141 Covered (Tableau YoY formula; a year filter blanks it) | coverage-bi-ba.md section 6 | dai-bi-14; bi#tableau follow-ups | Correct | |
| BI-148 Covered, but the bank's "hidden visual filters" were not named | site/data/interview/bi-topics-3.js:364 (bi#dashboard next) | https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-report-filter (2026-11-20) | Added | One sentence: check each visual's filters; a hidden filter still applies. Source pbi-filters added |
| BI-102 Shallow: no answer to "a Tableau visual Power BI lacks" | bi-topics-3.js:238 (bi#tableau next) | https://help.tableau.com/current/pro/desktop/en-us/buildexamples_boxplot.htm ; https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualizations-overview (2026-12-19, no box plot) | Added | Follow-up on the box plot; sources tab-box, pbi-visuals, pbi-custom |
| BI-107 Shallow: blank IDs when flagging duplicates | site/data/q/excel.js dai-ex-13 | COUNTIFS page (empty criteria counts as 0); tested in LibreOffice Calc | Added | dai-ex-13: IF(A2="", "", growing COUNTIF), COUNTBLANK; More for analyst like dai-ex-05 |
| BI-140 Shallow: no anomaly flag in the Excel dashboard | excel.js dai-ex-14; bi-topics-3.js:366 (bi#dashboard next) | Microsoft conditional formatting page (formula must return True or False); tested in LibreOffice Calc | Added | dai-ex-14 (variance column, `=ABS($D2)>10%`); one sentence in the follow-up; source xl-cf |
| Solutions session's Excel list: text to columns, date rewrites, conditional formatting, MINIFS and MAXIFS, a short macro | site/data/q/excel.js ops-ex-02 to ops-ex-06 | read each item | Correct | Already covered; nothing added |
| "A BI tool is named in 7 of 13 analyst postings and Excel in 4" | research/46:327 | job-postings-depth.md analyst table | Correct | Range now dai-ex-01 to dai-ex-14 |
| Excel quiz tags: 7 More for analyst, all Less for bi-ae | research/46:245 | excel.js imp fields | Correct | Extended for the 2 new items: 8 More for analyst, 6 Less for both |
| "Excel had 2 of 11 scored rows Covered, and requirements and Agile 7 of 21"; 55 of 160 rows not scored (35, 12, 8) | research/46:98 | coverage-bi-ba.md first-pass topic table and "Rows not scored" | Correct | |
| Totals 581 Covered, 13 Shallow; BI 102/3/0 | research/46:1, 5, 79, 90, 91 | the 3 rows closed in this review | Outdated, fixed | 584 Covered, 10 Shallow; BI 105/0/0 |
| Topic 3 "29 of 31, BI-102 and BI-140 open"; Excel "has BI-107 Shallow" | research/46:109, 131 to 134, 190 | this review | Outdated, fixed | 31 of 31 Covered; Excel Covered, naming dai-ex-13 and dai-ex-14 |
| "13 scored rows are still open", with a Single BI rows group | research/46:367, 373 | this review | Outdated, fixed | 10 rows in 2 groups; the BI group removed |
| Same totals and topic rows | research_notes/Data AI interview question bank/counts-and-top-topics.md:14, 15, 65, 88 | this review | Outdated, fixed | BI 105/0/0; All 584/10/0; topic 3 31/0; Excel 11/0 |
| "Still open (13 scored rows)" with BI 3 rows | research_notes/.../site-changes-2026-12-23.md:47, 61 to 64 | this review | Outdated, fixed | 10 rows; the BI rows marked closed |
| Final counts 102 Covered, 3 Shallow; 3 rows open; topic tags excel, dashboard, tableau | research_notes/.../coverage-bi-ba.md section 6 | this review | Outdated, fixed | 105/0/0; rows marked Covered; section 7 added with sources |
| "Tableau", "dashboard" and "DAX" open the Power BI term card | analyst and bi-ae pages, such as dai-bi-14 to 16, dai-ex-11, dai-ex-14 and bi#tableau | site/data/t power-bi card match list | Left open | Term cards are outside this review |
| "semantic model" opens the semantic-layer card | bi-ae pages, such as dai-bi-10 and dai-bi-15 | site/data/t semantic-layer card | Left open | Term cards are outside this review |
| "they say 'fixed rules' instead of 'static RLS'" | research/46:382 | HEAD of bi.js (dai-bi-08, dai-bi-09) and bi-topics-3.js say "static RLS" again; the esd card is now local, so "static" opens no card there | Left open | Another session's change; the coordinator should update this line |

### Counts

- Claims checked: 64
- Correct: 46
- Wrong: 0
- Outdated: 6 (all fixed; they went out of date when this review closed 3 rows)
- Imprecise: 5 (all fixed)
- Fixed: 11
- Added: 4 (BI-102, BI-107, BI-140, and a line for BI-148)
- Tag changed: 0
- Left open: 3 (term cards and one line in research/46 that another session's change outdated)
- Not verifiable: 0

## Words that open the wrong term card

Found in the review, when nothing here was changed. After the other reviews had finished, the coordinator asked for them to be fixed in the term data (`site/data/t`); "Fixes after the review" below says what changed. One word, "glue", needs `site/gloss.js` and went to the fast-prep session.

- Analytics guide (role analyst) and coding guide: "DuckDB" opens `athena-duckdb`, the Athena engine card. The text means the local DuckDB database used to test SQL.
- Credit and fraud risk subject: "lagging indicators" opens `leading-indicator`, which defines leading indicators as "the preventive work that drives results", with a program example. In a card portfolio case they are early signs of losses, such as early delinquency.
- Coding guide (role data-ai):
  - "sliding window" and "sliding windows" open `flink-window` (stream windows). The text means the array pattern with two pointers.
  - "unit test" opens `dbt-unit-test`. The text means a Python test.
  - "429" opens `tpm-quota` (a model deployment's token rate). The text means any HTTP API that limits requests. The same in the AI guide.
  - "join condition" opens `cross-join`, and "outer joins" opens `left-join`.
  - "upsert" opens `delta-merge` (Delta Lake MERGE) where the text means a plain SQL MERGE or INSERT ... ON CONFLICT.
  - "step log" opens `emr-step` (an EMR cluster step).
  - "side by side" opens `parallel-run` (running the old and new systems together). The text means next to each other. The same in the data engineering and AI guides.
- Data engineering guide (role data-ai):
  - "at-least-once" opens `exactly-once-semantics`, while "at least once" opens `at-least-once`.
  - "snapshot" opens `db-snapshot` (a storage backup) where the text means a dbt or table snapshot.
  - "dag" opens `dbt-dag` in Airflow passages.
  - "action on failure" opens `emr-step`.
  - "dbt tests" opens `dbt-build` rather than `dbt-data-test`.
  - "join condition" opens `cross-join`.
  - "azure data factory" opens `microsoft-fabric`.
  - "variant" opens `snowflake-flatten` (the FLATTEN function, not the VARIANT type).
- AI engineering guide (role data-ai):
  - "guardrails" opens `foundry-guardrails` (an Azure product card) for the general idea.
  - "glue" (in "glue code") opens `glue`, the AWS Glue card.
  - "unit test" opens `dbt-unit-test`.
  - "prompt injection" opens `indirect-prompt-injection`.
- BI guide (role bi-ae), confirmed from the BI reviewer's list: "Tableau" and "DAX" open `power-bi`; "semantic model" opens `semantic-layer`.
- No longer wrong: "static" no longer opens the ESD card on the BI pages, so "static RLS" is safe to write. "operator" no longer opens `account-hierarchy` on the coding guide. "dashboard" no longer opens `power-bi`, and "leading indicator" opens no card on the analytics guide.

## Fixes after the review

Made on 2026-12-23, at the coordinator's request, after the other reviews of these files had finished. Before each card change went in, a copy of the card choice in `site/gloss.js` ran over every interview guide, study guide section, quiz question and subject page, to list every place where a word would open a different card. The pages were then checked in the browser (interview guides for the analyst, data and AI, and BI roles; the study guides for support and data and AI; the credit subject). `node tools/subject-picks.js`, `node check-data.js` (no problems) and `node tests/serve-test.js` (51 passed) ran after the changes.

| Item | File | Change |
|---|---|---|
| Temperature card example | site/data/t/aiml.js (temperature, ex) | Now starts "On a model that accepts a temperature", keeps 0 to 0.2 for a policy bot, and adds that some newer models, such as Claude models from Opus 4.7 on, take only the default, so the request leaves temperature out. The merged wording under also is not shown on the site and was left. |
| Prep site name | research_notes/Data AI interview question bank/data-engineering.md | All 15 mentions of Exponent now say Aced, and the first says "Aced was formerly called Exponent". The 10 aced.io links are unchanged. |
| Words that open the wrong card | site/data/t (13 files) | The card changes below. |

Card changes (spellings are what a card's match list catches):

- `athena-duckdb` (analytics.js): made local, so "DuckDB" opens it only on pages about Athena and analytics on AWS.
- `cross-join` (analytics.js): "join condition" removed.
- `exactly-once-semantics` (streaming.js): "at-least-once" removed, so it opens the `at-least-once` card, as "at least once" did.
- `flink-window` (streaming.js): "sliding window" and "sliding windows" removed. On the coding guide they now open `sliding-window`, the array pattern.
- `dbt-unit-test` (dbt.js): made local, with the BI rounds topic added. "Unit test" opens it on dbt pages and the BI guide; on the coding guide it opens the general `unit-test` card, and on the AI, AI tools, DevOps and online test pages it opens no card.
- `dbt-dag` (dbt.js): BI rounds topic added, so the BI guide's "DAG" line keeps the dbt card.
- `dbt-data-test` (dbt.js): "dbt tests" added; it opened `dbt-build`.
- `airflow-dag` (pipelines.js): "DAG" and "directed acyclic graph" added, so the Airflow passages of the data engineering and data and AI pages open the Airflow card. dbt passages still open `dbt-dag`.
- `tpm-quota` (llm.js): "429" removed. Subject pages now open the `http-429` card; the coding and AI guides open no card for it.
- `foundry-guardrails` (llm.js): "guardrails" replaced by "Foundry guardrails", so the general idea opens no Azure card.
- `left-join` (sql.js): "outer join" removed.
- `delta-merge` (cloud.js): "upsert" removed; "upsert" now opens the general `upsert` card.
- `microsoft-fabric` (cloud.js): "Azure Data Factory" and "Azure Synapse" removed. They are separate Azure services, and one of the places was the owner's own work history.
- `snowflake-flatten` (cloud.js): "VARIANT" removed, so the Databricks and Delta Lake VARIANT type no longer opens the Snowflake FLATTEN card. In the 5 Snowflake passages that lost a link, "FLATTEN" still opens the same card.
- `emr-step` (bigdata.js): made local, so "step log" and "action on failure" open it only on Hadoop and EMR pages.
- `db-snapshot` (databases.js): made local, so "snapshot" opens it only on database pages. Elsewhere it had opened for dbt snapshots, Lambda SnapStart, virtual machine and etcd snapshots, Entra access reviews and memory snapshots.
- `parallel-run` (design.js): "side by side" removed.
- `power-bi` (analysis.js): "Tableau" and "DAX" removed. Its short text still says that DAX is its formula language and that Tableau is a similar tool.
- `semantic-layer` (metrics.js): keeps "semantic model". Its more text now ends with what a Power BI semantic model is: called a dataset until 2023, it holds the tables, relationships and DAX measures that its reports read (Microsoft Learn, "New name for Power BI datasets").
- `leading-indicator` (cost.js): the short text and the example now cover lending too: the share of accounts 30 or more days late at month 3 (leading) against the loss at month 12 (lagging), next to the program example. The credit case uses that pair.

Left as they were:

- "prompt injection" keeps `indirect-prompt-injection`. Its comparison field already explains direct injection, and most passages mean instructions hidden in content.
- "glue" in "glue code" (AI guide) and "Shell to glue commands together" (support scripts) still opens the AWS Glue card. `site/gloss.js` lets every spelling that is not all capitals start with either case, so "Glue" also catches "glue", and the card needs "Glue" on many support pages. Sent to the fast-prep session, which is editing `site/*.js`.
- "IT Glue", an IT documentation product named on an employer card shown on the data and AI pages, opens the AWS Glue card. It needs its own card or spelling.

Costs of the changes:

- On the data engineering guide, "unit test" in the dbt incremental model topic and "unit tests" in "The topic dbt tests, unit tests and contracts" no longer open a card, because the dbt card is now local.
- The BI rounds topic on `dbt-dag` and `dbt-unit-test` also lists both cards among the terms of the subject "Analytics and BI interviews, round by round" (`rounds-data` in site/data/picks.js). Ten other cards carry that topic for the same reason, so they can open on the BI guide.

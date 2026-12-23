# 37. Data, analytics and AI prep: checked, corrected and tagged by evidence, 2026-12-23

Mostly yes, after the fixes. Six checks on 2026-12-23 tested about 1,460 to 1,510 claims in the analyst, BI and analytics engineering, data engineering and AI engineering material, and five workers then fixed 77 facts (in 154 places), replaced 58 sources, added 171 practice items and 15 topics, and set 739 tags where a role had none (17 more tags changed value). The tags now follow counted evidence: SQL, practical code on messy data, your own project, business cases, data modeling and reconciling numbers are More important across the family, agents, evals and RAG are More important for AI engineer jobs, and algorithm puzzles are More important only for software engineer II jobs. Every More important part of the four data and AI study guides now has a "Say it in 60 seconds" answer and a Key terms line, and every section opens with an "In one minute" box. Still open: 118 data and AI items and parts of the BI guides that no check reached, three Palantir pages to read in a browser, untagged cards and old links in files of other sessions, and practice formats no one built yet, such as a timed online test mock and a timed Excel workbook.

**To study, you don't need this note. Open [the start page](../site/index.html)** and choose the job and the round. The ten topics to start with are in [Study these 10 topics first](#study-these-10-topics-first).

## Totals

| Measure | Total | What is in it |
|---|---|---|
| Claims checked | about 1,460 to 1,510 | Analyst files about 200; BI and analytics engineering files about 470; data and AI quiz, term and LLM files roughly 250 to 300 (220 named one by one); the seven other data and AI guide sections 537 |
| Facts fixed | 77 | Analyst 13, BI and analytics engineering 17, data and AI engineering 44, coordinator 3. They were changed in 154 places. On top of that, 5 date stamps (a check date or an edition) were added to facts that were right |
| Sources replaced | 58 | Analyst 19, BI and analytics engineering 30, data and AI 8, coordinator 1 |
| Topics added | 15 | 1 new subject (rounds-ai), 1 new guide section (ai-rnd), 7 new study sheet rounds, 6 topics added to role pages |
| Items added | 171 | 84 quiz questions, 31 exercises (2 calculation, 6 SQL, 16 pandas, 7 Python scripts), 56 term cards |
| Tags added (no tag for that role before) | 739 | 687 on quiz questions, exercises and term cards; 45 in study sheet rounds; 7 on role pages |
| Tags changed (a different value before) | 17 | 1 quiz question (ait-10); 14 in study sheet rounds; 2 role page topic tiers |
| "Say it in 60 seconds" answers | 66 | 16 analyst, 17 BI and analytics engineering, 28 data and AI, 5 AI and software engineer rounds |
| Key terms lines | 67 | 16 analyst, 17 BI and analytics engineering, 28 data and AI, 6 AI and software engineer rounds |

### How the totals were counted

- **A fact counts once** even when it was fixed in several files. The tables in [Every fact fixed](#every-fact-fixed) give one row per fact and name every place. The four logs hold 154 fix lines: analyst 26, BI 23, data and AI 80, coordinator 25.
- **Facts fixed by two workers** count once, in the area where they were first found. QUALIFY engines, ROWS frames and ties, dbt freshness and dbt contracts were fixed by both the BI and the data and AI workers, and count under BI. The Tableau top N fact, fixed by the BI and the analyst workers, counts under BI.
- **Date stamps** count apart from facts: 5 lines only added a check date or an edition to a fact that was already right.
- **llm-06** counts as a source, not a fact: its advice stood, and only the page named for it changed.
- **Round numbers.** Three checks gave estimates: about 200 claims (analyst), about 470 distinct claims in about 570 statements (BI), and roughly 250 to 300 claims with 220 named one by one (data and AI). The 537 claims are in the seven data and AI guide sections that the data and AI fact check did not reach (dai-sql, dai-mod, dai-pipe, dai-dbt, dai-strm, dai-cloud, dai-ops), so they add to its claims and do not overlap them. Not counted: about 15 single facts that the data and AI worker re-checked before copying them into quiz and term files, and the facts behind new items, which each worker checked while writing.
- **Sources.** The logs count in different ways: the analyst log by fix line (19 rows, a few of which change 2 or 3 links), the BI log by URL (30 URLs in 21 rows, leaving out 3 explanations that now name a second page and 3 items marked "our advice"), and the data and AI log by link (5 links, 1 page named in an explanation, 2 redirecting links in new items). So 58 is close, not exact.
- **Tags added and tags changed.** A tag is added when the item, round or role page had no value for that role before, and changed when it had another value. The four worker logs head these lists "Tags changed" (analyst 109, BI 228, data and AI 117, AI engineering 42), but every one had no value for that role before, so here they are tags added. Tags that new items carry from the start are not counted; those items count under items added.
- **Study sheet tags.** A subject that a round did not list before counts as added. A subject that moved between More important and Less important counts as changed. gov moved from the case round (Less important) to the new public sector panel round (More important) and counts as one change. project in the ai-eng final round had Less important from the round's kind and now has More important, so it counts as changed.
- **60-second answers and Key terms lines** were counted in the four guide files on 2026-12-23 with a read-only script. The analyst, BI and AI rounds logs describe theirs as new. The data and AI log says every More important part has both after its rewrite but gives no count of what was there before, so its 28 may include a few older ones.

### Per check

| Check or worker | Scope | Claims checked | Facts fixed | Items added | Tags |
|---|---|---|---|---|---|
| Analyst fact check ([facts-analyst.md](../research_notes/Data%20and%20AI%20interview%20verification/facts-analyst.md)) | guide/analyst.js (12 sections), 11 quiz files (103 items), 11 term files (84 cards), 4 scen/case.js items | about 200 (103 OK lines, 8 FIX, 14 SOURCE); 84 URLs tested, 81 answered HTTP 200 and 3 refuse scripts | proposed 8 (6 wrong, 2 outdated); no wrong answer key; no dead link | none (a check) | none |
| BI and analytics engineering fact check ([facts-bi-ae.md](../research_notes/Data%20and%20AI%20interview%20verification/facts-bi-ae.md)) | guide/bi-ae.js; interview/bi-topics-1 to bi-topics-4, bi-patterns, bi-review; quiz and term files dbt, modeling, pipelines, sql, birounds, aidata; scen/bi-ae.js and scen/sql.js | about 470 distinct claims (about 570 statements); 322 URLs, 291 answered HTTP 200 and 31 HTTP 403 from sites that block bots | proposed 19 (13 wrong, 6 outdated) and 16 SOURCE lines; 1 unsure; no dead link | none | none |
| Data and AI fact check ([facts-data-ai.md](../research_notes/Data%20and%20AI%20interview%20verification/facts-data-ai.md)) | 173 of 305 items: guide sections dai-llm and dai-py; all of q and t llm, evals, python, livecoding; part of aitools, aiml, dsml and the data-ai exercises | roughly 250 to 300 (220 named); 108 URLs, 106 answered HTTP 200 and 2 are token scopes, not sources | proposed 6 (1 wrong, 4 outdated, 1 wording) and 6 sources; 3 Palantir pages unreadable by tools | none | none |
| Analyst coverage ([coverage-analyst.md](../research_notes/Data%20and%20AI%20interview%20verification/coverage-analyst.md)) | 7 analyst role types | process pages of Capital One, Recidiviz, Navy Federal, Fairfax County and Freddie Mac; about 30 candidate accounts (1 to 9 per employer); the target postings | none | proposed 15 ADD lines | proposed 16 TAG lines |
| Analytics, BI and data engineer coverage ([coverage-ae-de.md](../research_notes/Data%20and%20AI%20interview%20verification/coverage-ae-de.md)) | 9 target jobs (8 saved posting texts) | 26 analytics engineer reports (from note 32), 11 data engineer sources, employer pages | none | proposed 10 ADD lines | proposed 17 TAG lines |
| AI and software engineer coverage ([coverage-ai-eng.md](../research_notes/Data%20and%20AI%20interview%20verification/coverage-ai-eng.md)) | the ai-eng and swe study sheets | 30 AI engineer reports, 30 software engineer II reports, 11 target postings, employer rules on AI tools | none | proposed 19 ADD lines | proposed 30 TAG lines |
| Analyst worker ([changes-analyst.md](../research_notes/Data%20and%20AI%20interview%20verification/changes-analyst.md)) | guide/analyst.js, roles/analyst.js, analyst quiz, term and scenario files, research/11 | applied the analyst check | 26 fix rows: 13 facts, 5 date stamps, and the analyst places of the top N fact | 45 quiz, 2 exercises, 25 terms | 109 item tags added; role page: 1 tier changed, 6 study times, 6 "who" lines, 1 name |
| BI worker ([changes-bi-ae.md](../research_notes/Data%20and%20AI%20interview%20verification/changes-bi-ae.md)) | BI, analytics engineering and SQL files | re-checked every claim it rewrote | 23 fix rows: 17 facts | 12 quiz, 6 exercises, 5 terms | 228 data-ai item tags added; 0 bi-ae tags changed |
| Data and AI worker ([changes-data-ai.md](../research_notes/Data%20and%20AI%20interview%20verification/changes-data-ai.md)) | guide/data-ai.js; LLM, Python, pandas, streaming and operations files; research/13 | 537 in the seven unreached guide sections (478 OK, 18 OK after an earlier fix, 40 fixed, 1 unsure), plus about 15 re-checked | 80 fix lines: 44 facts, plus 4 facts counted under BI | 12 quiz, 16 exercises, 16 terms | 117 item tags added; role page: 1 tier changed, 1 topic added |
| AI engineering worker ([changes-ai-eng.md](../research_notes/Data%20and%20AI%20interview%20verification/changes-ai-eng.md)) | AI engineer and software engineer practice | 2 facts re-checked, plus the source of every new item | 0 | 15 quiz, 7 exercises, 10 terms, 1 guide section | 42 item tags added |
| Coordinator ([changes-coordinator.md](../research_notes/Data%20and%20AI%20interview%20verification/changes-coordinator.md)) | paths.js, subjects.js, topics.js, role pages, and files whose worker had finished | none counted | 25 places: 3 new facts, further places of 12 facts in the area tables, and 1 date stamp | 1 subject, 7 study sheet rounds, 5 role page topics | 191 item tags added, 1 changed; 45 study sheet tags added, 14 changed; 6 role page tiers added |

## Every fact fixed

One row per fact. "Coordinator" in a row means the coordinator changed that place after the worker had finished. Item ids are those in `site/data/`.

### Analyst

| File and item or section | What it said | What it says now | Source |
|---|---|---|---|
| q/ba.js ba-05; t/ba.js nev (ex); guide/analyst.js ana-ba (NCUA interest rate risk) | Moderate risk is post-shock NEV 4% to 7% "with" sensitivity 40% to 65%, read as both at once; the guide named no letter or date | Since NCUA Supervisory Letter 22-01 (September 2022), each measure gets its own class and the worse class applies, so the thresholds are joined by "or" (Moderate: NEV 4% to 7% or sensitivity 40% to 65%); checked 2026-12-23 | [NCUA letter](https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0) |
| q/ba.js ba-04 | Navy Federal "runs asset liability models in a vendor system such as QRM" | Navy Federal's System Analyst posting 34692, closed in December 2026, named the QRM system; the rule is 12 CFR 741.3, for credit unions over $50 million | [12 CFR 741.3](https://www.ecfr.gov/current/title-12/chapter-VII/subchapter-A/part-741/subpart-A/section-741.3) |
| guide/analyst.js ana-excel (Common trap); t/analysis.js pivot-table (more) and the analyst-prep PivotTable card (vs), coordinator | The guide: "A PivotTable does not change when the data changes until you refresh it." The cards: it "does not update until you refresh it" | In most Excel versions it does not change until you refresh it; newer Microsoft 365 builds add Auto Refresh for PivotTables built on data in the same workbook (Insider program only, as of December 2026) | [Refresh PivotTable data](https://support.microsoft.com/en-us/excel/refresh-pivottable-data) |
| guide/analyst.js ana-sales (RPO row); research/11-analyst-hiring.md (dated correction) | Cisco reported $31.5 billion of remaining performance obligations at the end of fiscal 2022 | Cisco reported $46.7 billion at the end of fiscal 2026 (July 25, 2026), up 7% from a year earlier. The old figure is still in t/salesops.js and media.js (see [Still open](#still-open)) | [Cisco fiscal 2026 results (PDF)](https://s21.q4cdn.com/812015656/files/doc_news/CISCO-REPORTS-FOURTH-QUARTER-AND-FISCAL-YEAR-2026-EARNINGS-2026.pdf) |
| q/dashboards.js ae-dash-06 (named in the explanation; the source field keeps the WCAG page, which backs the answer); guide/bi-ae.js (2 places) and interview/bi-topics-3.js, coordinator | About 1 in 12 men have some form of color blindness (the BI guide places: "has a color vision deficiency") | About 1 in 12 men of Northern European ancestry have red-green color vision deficiency, so never let color alone carry the meaning | [MedlinePlus](https://medlineplus.gov/genetics/condition/color-vision-deficiency/) |
| t/stats.js regression (ex) | A slope of 2.1 on income means each extra $1,000 goes with 2.1 more units | If income is measured in thousands of dollars, each extra $1,000 goes with 2.1 more units of the outcome on average, holding the other inputs fixed | [Duke regression notes](https://people.duke.edu/~rnau/regintro.htm) |
| guide/analyst.js ana-bi (Tableau row-level security cell); t/bi.js rls (more) | "User filters or row-level policies"; the card named no Tableau options | User filters, a filter on a security field in the data, or data policies on virtual connections (these need Data Management) | [Tableau row-level security options](https://help.tableau.com/current/online/en-us/rls_options_overview.htm) |
| research/11-analyst-hiring.md (Fairfax, structured interviews); guide/analyst.js ana-behav now links the deck | OPM recommends STAR to candidates | OPM's structured interview training tells question writers to use the STAR model (Situation or Task, Action, Result) | [OPM structured interviews deck (PDF)](https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/structured-interviews.pdf) |
| guide/analyst.js ana-pay (Regulation II); q/payments.js Regulation II item, t/payments.js two lines and roles/analyst.js background (date added), coordinator; research/11 | A law firm summary says the ruling waits for the mandate; the cards said "pending its mandate" | The Eighth Circuit (Corner Post v. Board of Governors, No. 25-3000) affirmed the vacatur and sent the rule back to the Fed; it takes effect only when the mandate issues, 7 days after the 45-day rehearing deadline or after an order denying rehearing; no report of a petition or a mandate was found on 2026-12-23; the Fed's 2023 proposal is still not final | [Court opinion (PDF)](https://ecf.ca8.uscourts.gov/opndir/26/10/253000P.pdf), [Fed proposal](https://www.federalreserve.gov/apps/proposals/FR-0000-0095-01/details) |
| guide/analyst.js ana-credit; research/11 | About 56 million loans "per the July 2026 user guide" | The figure is on the dataset page, which is updated each quarter | [Freddie Mac dataset page](https://www.freddiemac.com/research/datasets/sf-loanlevel-dataset) |
| q/stats.js st-07 | "Agencies report median household income", cited to a NIST page that does not say so | Ends "which is why the Census Bureau's yearly income report leads with median household income" | [Census P60-289](https://www.census.gov/library/publications/2026/demo/p60-289.html) |
| guide/analyst.js ana-hiring (Navy Federal); research/11 (summary, verification status); roles/analyst.js background (coordinator) and plan step nf | "Not confirmed", from search snippets; posting 34692 probably closed; "the posting says an assessment may be required" | Read directly on 2026-12-23: any assessment is named in the posting, the hiring team picks the panel, several rounds are possible, the questions are opinion, hypothetical and behavioral, STAR and an elevator pitch are advised, and candidates should avoid AI tools; 34692 is closed | [Navy Federal FAQ](https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/faqs), [interview guidance](https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/interview-guidance) |
| roles/analyst.js plan step sql | "Do the 6 SQL exercises" | 11 SQL exercises | the site's own count |

Date stamps added to facts that were right (not counted as facts fixed):

| File and item | What was added | Source |
|---|---|---|
| q/ba.js ba-06 | "(NCUA, checked 2026-12-23)" on the S component date | [NCUA letter](https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0) |
| guide/analyst.js ana-credit (loan limit); q/credit.js cr-15; roles/analyst.js background (coordinator) | "(FHFA, announced 2026-11-24; checked 2026-12-23)" and "FHFA sets a new limit each November" | [FHFA 2027 limit](https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027) |
| q/bi.js ae-bi-09 | "(Microsoft page updated 2026-05-06, checked 2026-12-23)" on the refresh schedule facts | [Scheduled refresh](https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh) |
| q/dashboards.js ae-dash-08 | "(Microsoft page updated 2026-11-20, checked 2026-12-23)" on the 30 days of usage metrics | [Usage metrics](https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-modern-usage-metrics) |
| q/govdata.js gv-04 | Names the 2025 edition of the Census testing instructions, and says the Census Bureau publishes one for each data year | [ACS testing instructions (PDF)](https://www2.census.gov/programs-surveys/acs/tech_docs/statistical_testing/2025_Instructions_for_Stat_Testing_ACS.pdf) |

### BI and analytics engineering

| File and item or section | What it said | What it says now | Source |
|---|---|---|---|
| q/dbt.js dbt-09 (e); t/dbt.js dbt-contract (test); guide/data-ai.js dai-dbt (Tests and contracts), data and AI worker | Contracts do not work on ephemeral or materialized view models, with no word on incremental or Python models | Contracts work on table and view models, and on incremental models with on_schema_change set to append_new_columns or fail; they do not work on ephemeral, materialized view or Python models | [dbt model contracts](https://docs.getdbt.com/docs/mesh/govern/model-contracts) |
| interview/bi-topics-2.js topics:dbt deep[7] | The certification guide still covers dbt Core 1.11 | The exam page lists dbt 1.11 as its supported version and its newest study guide file is labeled 1.12, so the exam still tests dbt v1 | [dbt certification exam](https://www.getdbt.com/certifications/analytics-engineer-certification-exam) |
| t/pipelines.js dq-freshness (more); guide/data-ai.js dai-pipe and dai-dbt (freshness), data and AI worker; research/13-data-ai-engineer-hiring.md (dated correction) | `dbt freshness` given as the command; the guide said the docs recommend it over the legacy `dbt source freshness` | On dbt v1, run `dbt source freshness`; dbt v2 adds `dbt freshness`, which checks sources and models, and calls the old command legacy | [dbt freshness command](https://docs.getdbt.com/reference/commands/freshness) |
| q/aidata.js ae-aid-01 (e); t/aidata.js mixed-grain (ex); guide/bi-ae.js ae-aid ("A total that was exactly double"); interview/bi-topics-4.js topics:ai deep[0] | The assistant's totals were exactly double | Two totals came out exactly 2.00 times too high, and a third 1.94 times | [Snowflake mixed grain cookbook](https://docs.snowflake.com/en/developer-guide/cortex-ai-cookbook/mixed-grain-and-verified-queries) |
| interview/bi-topics-4.js topics:ai deep[5] | Power BI Q&A is retired in December 2026 | Microsoft's Q&A page now says it goes away in February 2027, later than first announced (a Fabric page still says December 2026; the item follows the Q&A page) | [Q&A in Power BI](https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-intro) |
| t/sql.js sql-qualify (more, ex); interview/bi-topics-1.js topics:sql deep[2]; guide/data-ai.js dai-sql (Logical order of evaluation: prose, code comment, 60-second answer, Check yourself), data and AI worker; research/13 (dated correction) | QUALIFY in Snowflake, BigQuery and Databricks only; the example had no table alias, so it failed on Redshift | Snowflake, BigQuery, Databricks SQL (Runtime 10.4 LTS and above), Amazon Redshift (give the table an alias when QUALIFY follows FROM) and DuckDB; not PostgreSQL (still missing in version 19) or SQLite. Another session later added open-source Spark SQL 4.2.0 and later | [Redshift QUALIFY](https://docs.aws.amazon.com/redshift/latest/dg/r_QUALIFY_clause.html), [DuckDB QUALIFY](https://duckdb.org/docs/2.0/sql/query_syntax/qualify.html), [Spark 4.2.0 QUALIFY](https://spark.apache.org/docs/4.2.0/sql-ref-syntax-qry-select-qualify.html) |
| scen/sql.js dai-sql-s04 (notes) | `DISTINCT ON` is PostgreSQL only | An extension to standard SQL that DuckDB also has, so check before you use it on another warehouse | [PostgreSQL SELECT](https://www.postgresql.org/docs/current/sql-select.html) |
| scen/sql.js dai-sql-s06 (notes, checks, model); guide/data-ai.js dai-sql (ROWS row), data and AI worker | Use a ROWS frame so that tied events stay together (backwards); "Ties are not pulled in" | The default RANGE frame gives tied rows the same running total, so events in the same minute land in the same session; ROWS takes tied rows one at a time, in no fixed order unless the ORDER BY has a unique tiebreaker. The model's ROWS frame was removed and re-run on SQLite and PostgreSQL with the same expected rows | [PostgreSQL window frames](https://www.postgresql.org/docs/current/sql-expressions.html) |
| t/sql.js data-migration-validation (more) | A sample hash built with `id::text` and `email` joined by the `||` operator | Uses `concat_ws` with a separator, and explains that `||` with a NULL email drops the whole row from the hash | [PostgreSQL aggregate functions](https://www.postgresql.org/docs/current/functions-aggregate.html) |
| t/sql.js explain (also, example) | After an index is added, the plan shows Index Scan | Usually Index Scan, or Bitmap Index Scan when few rows match; on a tiny table, or when many rows match, PostgreSQL may keep Seq Scan | [Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html) |
| interview/bi-topics-3.js topics:powerbi (DirectQuery row) | A DirectQuery timeout of 225 seconds, from the refresh page | A query can return at most 1 million rows, and the service stops a query after 4 minutes (the refresh page still says 225 seconds; the item follows the DirectQuery page) | [DirectQuery in Power BI](https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about) |
| interview/bi-patterns.js q-service-3 | Test as role uses your own identity | Pick a real person under "Now viewing as"; Test as role does not work for a DirectQuery model with single sign-on, so sign in as a real Viewer | [Row-level security in the service](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security) |
| interview/bi-topics-3.js topics:service deep[2] | Formula.Firewall errors come from privacy levels | Two kinds: a query that reads a data source and also uses another query, and a query that combines sources whose privacy levels cannot be used together | [Power Query privacy firewall](https://learn.microsoft.com/en-us/power-query/data-privacy-firewall) |
| interview/bi-topics-3.js topics:service deep[6] | SSRS is the current on-premises report server | Starting with SQL Server 2025, Microsoft puts on-premises reporting under Power BI Report Server | [SQL Server reporting](https://learn.microsoft.com/en-us/sql/reporting-services/create-deploy-and-manage-mobile-and-paginated-reports?view=sql-server-ver17) |
| interview/bi-patterns.js q-tableau-2; interview/bi-topics-3.js topics:tableau deep[0] (the unsure line); q/bi.js ae-bi-10 and t/bi.js context-filter (more), analyst worker | Tableau applies the top N filter before ordinary dimension filters | Top N and the other dimension filter are applied at the same step, each on all the rows; a context filter runs before them, and FIXED is worked out after context filters and before dimension filters. The fix, a context filter, is unchanged. The page's text and its diagram do not agree; the items follow the text | [Tableau order of operations](https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm) |
| scen/bi-ae.js ae-des-06 (checks, model) | Removing repeated loads in staging is given as dbt's rule | Marked as our advice, because dbt's staging guide does not list it | [dbt staging guide](https://docs.getdbt.com/best-practices/how-we-structure/2-staging) |
| scen/bi-ae.js ae-cal-03 (why) | "The function around event_date stops BigQuery from skipping days", which reads as if every function does | format_date stops it, because it is not on BigQuery's short list of functions that still let it skip partitions | [BigQuery partitioned tables](https://docs.cloud.google.com/bigquery/docs/querying-partitioned-tables) |

### Data and AI engineering

LLM and AI services:

| File and item or section | What it said | What it says now | Source |
|---|---|---|---|
| guide/data-ai.js dai-llm (Temperature row); t/aiml.js temperature (test and the data-ai example); t/aiml.js top-p (test); q/aiml.js ml-24 (e) | Temperature is a setting you can always change; "An extraction job runs at temperature 0" | Some newer models accept only the default: Claude models from Opus 4.7 on take only the default, Claude API version 2026-10-21 returns a 400 error if temperature, top_p or top_k is sent, and OpenAI reasoning models can also return a 400 error. Where it works, 0 is still not fully deterministic, so an extraction job checks every answer against a schema | [Claude API migration 2026-10-21](https://platform.claude.com/docs/en/api/migration-2026-10-21), [OpenAI reasoning guide](https://developers.openai.com/api/docs/guides/reasoning) |
| t/aiml.js bedrock-token-quotas (more) | Bedrock reserves input plus max_tokens, "then corrects to actual use" | At the end of a request Bedrock charges the input tokens, the cache write tokens, and the output tokens times the model's burndown rate; Claude models count each output token as several tokens of quota | [Bedrock token burndown](https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html) |
| t/dsml.js llm-mesh (ex) | The example used the model id gpt-4o | A placeholder model id, with "Use a model id that your connection lists, because model names change often" (OpenAI shuts gpt-4o down on 2027-01-14) | [OpenAI deprecations](https://developers.openai.com/api/docs/deprecations) |
| scen/design.js dai-des-s05 (checks) | "Content filters on input and output" | "Foundry guardrails, formerly called content filters, on input and output" | [Foundry guardrails](https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview) |
| guide/data-ai.js dai-llm (chunk step); q/llm.js llm-08 (e); t/llm.js llm-token (ex) | text-embedding-3-small takes exactly 8,191 tokens | About 8,000 input tokens: 8,191 in the Azure docs and 8,192 in OpenAI's guide, as of December 2026 (the two pages disagree by one) | [Azure chunking](https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents), [OpenAI embeddings](https://developers.openai.com/api/docs/guides/embeddings) |
| t/llm.js mcp (more); q/llm.js llm-13 (e) | Only that sampling and roots are deprecated in protocol version 2026-07-28; llm-13 named no version | Version 2026-07-28 is stateless: no initialize handshake or sessions, the version and client capabilities travel in _meta, and every server must answer server/discover; roots, sampling and logging are deprecated, and elicitation remains | [MCP changelog](https://modelcontextprotocol.io/specification/2026-07-28/changelog), [MCP architecture](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture) |
| t/llm.js mcp (test); guide/data-ai.js dai-llm (Agents and tool use) | No rule on how MCP errors come back | An unknown tool or a malformed request is a protocol error; a bad argument, such as a date in the wrong format, comes back as a tool result with isError: true, so the model can correct its call; version 2025-06-18 still listed invalid arguments as protocol errors | [MCP tools](https://modelcontextprotocol.io/specification/2026-07-28/server/tools) |
| q/aiml.js ml-21 (e) | Named the Bedrock error only as ValidationException, citing a Claude API page | "A 400 validation error (ValidationException in the API reference; the Bedrock troubleshooting page lists it as ValidationError)" | [Bedrock error codes](https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html) |

Spark, Kafka and Flink:

| File and item or section | What it said | What it says now | Source |
|---|---|---|---|
| guide/data-ai.js dai-strm (Python UDFs); q/streaming.js strm-06 (e and two wrong options); t/streaming.js pandas-udf (more, vs, test) | A plain Python UDF pickles rows between the JVM and Python and runs one row at a time, so the cost is serialization | A plain Python UDF calls your function once per row. Older Spark versions pickled each row; since Spark 4.2 plain Python UDFs move data with Arrow by default, but the call per row remains. Pandas UDFs call your function once per batch | [PySpark upgrade guide](https://spark.apache.org/docs/latest/api/python/migration_guide/pyspark_upgrade.html), [Arrow and pandas](https://spark.apache.org/docs/latest/api/python/tutorial/sql/arrow_pandas.html) |
| guide/data-ai.js dai-strm (the Continuous row, and a new Real-time row); q/streaming.js strm-10 (a wrong option); t/streaming.js streaming-trigger (more) | Continuous: experimental, low latency, at-least-once | Continuous is experimental and now legacy (about 1 ms, at-least-once, map-like queries only). Real-time mode, in Spark 4.1 and later, gives millisecond latency with exactly-once processing for a subset of queries, and the docs recommend it over Continuous | [Spark real-time mode](https://spark.apache.org/docs/latest/streaming/real-time-mode.html) |
| guide/data-ai.js dai-strm (3 places: the consumer line, the partitions line, a Common trap); q/streaming.js strm-12 (e) | A group uses at most one consumer per partition, so consumers beyond the partition count sit idle | True for a classic consumer group; share groups, production-ready since Kafka 4.2, can give one partition to several consumers | [Kafka design](https://kafka.apache.org/44/design/design/), [Kafka 4.2 release](https://kafka.apache.org/blog/2026/02/17/apache-kafka-4.2.0-release-announcement/) |
| guide/data-ai.js dai-strm; t/streaming.js spark-lazy-evaluation (more) | Each action recomputes from the source unless you cache | Each action may recompute its input from the source; Spark keeps some shuffle output on its own, but persist what you reuse | [RDD programming guide](https://spark.apache.org/docs/latest/rdd-programming-guide.html) |
| guide/data-ai.js dai-strm; t/streaming.js batch-vs-streaming (more) | Flink runs bounded jobs in BATCH mode, "which is more efficient" | Flink can run a bounded job in BATCH mode, but you have to choose it (BATCH, or AUTOMATIC, which looks at whether the sources are bounded), because the default is STREAMING | [Flink execution mode](https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/execution_mode/) |
| guide/data-ai.js dai-strm | Skew settings 5.0 and 256 MB, "over both" | A partition counts as skewed only if it is over 5 times the median partition size and also over 256 MB | [Spark SQL tuning](https://spark.apache.org/docs/latest/sql-performance-tuning.html) |
| guide/data-ai.js dai-strm | "Outer joins require both" | An outer join needs an event-time constraint and a watermark on the other input (the right side for a left outer join); with watermarks on both sides Spark can also clean all the state | [Structured Streaming APIs](https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html) |
| guide/data-ai.js dai-strm | "Sliding: overlapping, one event in several windows" | Sliding windows have a fixed size and overlap when the slide is shorter than the size, so one event can fall in several windows | [Flink windows](https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/) |
| guide/data-ai.js dai-strm (Common trap; Check yourself answer) | For skew on a join or group key: confirm AQE skew join is on, or broadcast the small side | AQE can split a skewed sort-merge join partition but not a hot group-by key; spread that key instead, for example by salting it and aggregating in two steps | [Spark SQL tuning](https://spark.apache.org/docs/latest/sql-performance-tuning.html) |
| guide/data-ai.js dai-strm (Batch or streaming) | In BATCH mode, Flink recovers by rerunning failed stages | Flink recovers without checkpoints: it goes back to the last stage whose results are still saved and reruns only the failed tasks and the tasks that feed them | [Flink execution mode](https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/execution_mode/) |

Azure:

| File and item or section | What it said | What it says now | Source |
|---|---|---|---|
| guide/data-ai.js dai-ops (In one minute) | Azure Policy decides what resources may look like | It can also block chosen actions or callers | [Azure Policy](https://learn.microsoft.com/en-us/azure/governance/policy/overview) |
| guide/data-ai.js dai-ops (In one minute); t/ops.js azure-budget (more) | Budgets never stop resources | Budgets never stop resources on their own, but a budget's action group can start automation, such as a runbook that stops VMs | [Budget scenario](https://learn.microsoft.com/en-us/azure/cost-management-billing/manage/cost-management-budget-scenario), [Create budgets](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets) |
| guide/data-ai.js dai-ops (In one minute); q/ops.js ops-09 (e and a wrong option); t/ops.js azure-budget (more) | Cost data arrives 8 to 24 hours late | Usually 8 to 24 hours, up to 72 hours on pay-as-you-go accounts, and budgets are checked every 24 hours | [Cost data timing](https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/understand-cost-mgt-data) |
| guide/data-ai.js dai-ops (Resource hierarchy and access); t/ops.js azure-resource-group (more) | Every resource sits in exactly one resource group | A resource can be in only one resource group, but a few resource types live at subscription, management group or tenant scope instead | [Resource Manager overview](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/overview) |
| guide/data-ai.js dai-ops (Resource hierarchy and access) | Azure Resource Manager authenticates and authorizes every request | Every control plane (management) request; data plane requests, such as reading a blob, go to the service's own endpoint | [Control plane and data plane](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/control-plane-and-data-plane) |
| guide/data-ai.js dai-ops (Identity and secrets); t/ops.js azure-key-vault (more) | Callers are authorized by Azure RBAC or by access policies, as equals | Callers authenticate with Microsoft Entra ID and are authorized by Azure RBAC (recommended, and the default for new vaults since Key Vault API version 2026-02-01) or by legacy access policies | [Key Vault RBAC](https://learn.microsoft.com/en-us/azure/key-vault/general/rbac-access-policy), [Key Vault default access](https://learn.microsoft.com/en-us/azure/key-vault/general/access-control-default) |
| guide/data-ai.js dai-ops (Reliability and cost) | Soft delete keeps deleted backup data for 14 more days | Soft delete is always on in Azure public regions; it keeps deleted backup data 14 days by default at no cost, and you can extend that to 180 days | [Backup secure by default](https://learn.microsoft.com/en-us/azure/backup/secure-by-default) |

Warehouses and lakes:

| File and item or section | What it said | What it says now | Source |
|---|---|---|---|
| guide/data-ai.js dai-cloud (Snowflake) | A dynamic table keeps a query within a target lag, such as 10 minutes | It refreshes to meet the target lag, which is best effort, so actual lag can be longer | [Dynamic table target lag](https://docs.snowflake.com/en/user-guide/dynamic-tables-target-lag) |
| guide/data-ai.js dai-cloud (Databricks and Delta; Check yourself); t/cloud.js delta-vacuum and q/cloud.js cloud-06, coordinator | Time travel past the deleted file retention is blocked in Databricks Runtime 18.0 and above | Time travel to a version older than delta.deletedFileRetentionDuration (7 days by default) is blocked in Runtime 18.0 and above, and on Unity Catalog managed tables from Runtime 12.2 LTS | [Delta table history](https://docs.databricks.com/aws/en/delta/history) |
| guide/data-ai.js dai-cloud (File formats and lake layout); t/cloud.js avro and q/cloud.js cloud-11 (e), coordinator | Avro is the dominant format in event streaming such as Kafka (no source says so) | Avro is row-based and works well with message buses such as Kafka; it was the original default format of Confluent Schema Registry, which also supports Protobuf and JSON Schema | [ADLS best practices](https://learn.microsoft.com/en-us/azure/storage/blobs/data-lake-storage-best-practices), [Confluent formats](https://docs.confluent.io/platform/current/schema-registry/fundamentals/serdes-develop/index.html) |
| guide/data-ai.js dai-pipe and dai-cloud (schema changes) | Delta rejects a new column or a type mismatch on write unless schema evolution (mergeSchema) is on | A type Databricks cannot cast safely fails the write; an INSERT with an extra column fails unless schema evolution is on; MERGE with INSERT * or UPDATE SET * ignores extra source columns | [Schema enforcement](https://docs.databricks.com/aws/en/tables/schema-enforcement) |

SQL:

| File and item or section | What it said | What it says now | Source |
|---|---|---|---|
| guide/data-ai.js dai-sql (In one minute, the frame table with the Redshift frame rule, a Common trap, the default frame line, the 60-second answer); t/sql.js sql-last-value (test and more), coordinator | LAST_VALUE with only ORDER BY returns the current row, on every engine | In PostgreSQL and SQLite it returns the current row's value, or its last peer's when rows tie; Snowflake reads the whole partition when no frame is written; Amazon Redshift has no default frame here and needs a ROWS frame whenever an aggregate or LAST_VALUE has ORDER BY | [PostgreSQL window functions](https://www.postgresql.org/docs/current/functions-window.html), [Snowflake LAST_VALUE](https://docs.snowflake.com/en/sql-reference/functions/last_value), [Redshift window functions](https://docs.aws.amazon.com/redshift/latest/dg/c_Window_functions.html) |
| guide/data-ai.js dai-sql (Aggregation patterns) | The FILTER clause works in PostgreSQL and SQLite | PostgreSQL, SQLite, DuckDB and Databricks SQL | [DuckDB FILTER](https://duckdb.org/docs/2.0/sql/query_syntax/filter.html), [Databricks count](https://docs.databricks.com/aws/en/sql/language-manual/functions/count), [SQLite aggregates](https://sqlite.org/lang_aggfunc.html) |
| guide/data-ai.js dai-sql (Aggregation patterns, percent of total) | amt / SUM(amt) OVER (PARTITION BY g) | amt * 1.0 / SUM(amt) OVER (PARTITION BY g), because with an integer amt PostgreSQL, Redshift and SQLite turn every share below 100 percent into 0 | [PostgreSQL math](https://www.postgresql.org/docs/current/functions-math.html), [Redshift numeric computations](https://docs.aws.amazon.com/redshift/latest/dg/r_numeric_computations201.html) |
| guide/data-ai.js dai-sql (Set operations and CTEs); t/sql.js union-all (more), coordinator | INTERSECT and EXCEPT keep duplicates when written with ALL | PostgreSQL keeps them with INTERSECT ALL and EXCEPT ALL, but Snowflake, BigQuery, Amazon Redshift and SQLite have no ALL form of these two; BigQuery makes you write UNION ALL or UNION DISTINCT, and INTERSECT DISTINCT or EXCEPT DISTINCT | [PostgreSQL set operations](https://www.postgresql.org/docs/current/queries-union.html), [BigQuery query syntax](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax), [Redshift UNION](https://docs.aws.amazon.com/redshift/latest/dg/r_UNION.html), [Snowflake set operators](https://docs.snowflake.com/en/sql-reference/operators-query) |
| guide/data-ai.js dai-sql (Set operations and CTEs); t/sql.js sql-recursive-cte (more) and q/sql.js dai-sql-15 (the question now starts "In PostgreSQL"), coordinator | On a graph with a cycle, UNION discards repeated rows and can end the loop, on any engine | True in PostgreSQL and SQLite. BigQuery and Redshift allow only UNION ALL in a recursive CTE and Snowflake's docs say to use it, so there a depth limit or a path check stops a cycle; a runaway loop stops with an error after 500 iterations in BigQuery, past max_recursion_rows in Redshift, and only at the statement timeout in Snowflake | [PostgreSQL WITH](https://www.postgresql.org/docs/current/queries-with.html), [BigQuery recursive CTEs](https://docs.cloud.google.com/bigquery/docs/recursive-ctes), [Redshift WITH](https://docs.aws.amazon.com/redshift/latest/dg/r_WITH_clause.html), [Snowflake WITH](https://docs.snowflake.com/en/sql-reference/constructs/with) |
| guide/data-ai.js dai-sql (Check yourself) | Each test becomes x <> NULL, so the condition is never true | NOT IN compares x with every value using <> and joins the tests with AND; the test against the NULL is NULL, so the whole condition is false or NULL, never true, and you get no rows | [PostgreSQL subquery expressions](https://www.postgresql.org/docs/current/functions-subquery.html) |
| guide/data-ai.js dai-sql (Logical order of evaluation, code comment) | The example is said to run on BigQuery, although it has no WHERE, GROUP BY or HAVING | Adds "If BigQuery asks for WHERE, GROUP BY or HAVING with QUALIFY, add WHERE TRUE." The current BigQuery page states no such rule, so this stays unsure | [BigQuery query syntax](https://docs.cloud.google.com/bigquery/docs/reference/standard-sql/query-syntax) |

Modeling, pipelines, dbt and pandas:

| File and item or section | What it said | What it says now | Source |
|---|---|---|---|
| guide/data-ai.js dai-mod (Slowly changing dimensions: the code comments and the 60-second answer) | The point-in-time lookup: valid_from on or before the event date, and the event date before valid_to | Adds that this assumes each valid_to is the next version's valid_from and the current row has a far-future valid_to such as 9999-12-31; if the current row has valid_to NULL, as in a default dbt snapshot, end with (event_date < valid_to OR valid_to IS NULL) | [dbt snapshots](https://docs.getdbt.com/docs/build/snapshots), [Kimball design tip 107](https://www.kimballgroup.com/2008/11/design-tip-107-using-the-sql-merge-statement-for-slowly-changing-dimension-processing/) |
| guide/data-ai.js dai-pipe (Scheduling); t/pipelines.js airflow-backfill (more), coordinator | `--reprocess-behavior` chooses none, failed or completed runs | none gives only dates with no run yet, failed adds dates whose run failed, and completed gives every date except one whose run is still running or queued (Airflow 3.4.1) | [Airflow backfill](https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html) |
| guide/data-ai.js dai-pipe (Tasks, sensors, trigger rules); t/pipelines.js airflow-depends-on-past (short and ex), coordinator | depends_on_past runs a task only if the same task succeeded in the previous DAG run | Succeeded or was skipped | [Airflow Task SDK](https://airflow.apache.org/docs/task-sdk/stable/api.html) |
| guide/data-ai.js dai-dbt (In one minute) | Slim CI builds only what changed | Slim CI builds the changed models and the models downstream of them | [dbt CI](https://docs.getdbt.com/docs/deploy/continuous-integration), [graph operators](https://docs.getdbt.com/reference/node-selection/graph-operators) |
| guide/data-ai.js dai-dbt (Models, ref, source, and the DAG, 2 places); t/dbt.js dbt-ref (more), coordinator | ref() compiles to the full object name in the target schema | In the database for the current environment, because a custom schema is not the target schema | [dbt ref](https://docs.getdbt.com/reference/dbt-jinja-functions/ref), [custom schemas](https://docs.getdbt.com/docs/build/custom-schemas) |
| guide/data-ai.js dai-dbt (dbt v1, dbt v2, and the dbt platform, 2 places) | The dbt docs name two release tracks, and v1 is the original Python-based track | The docs name two major versions, v1 and v2; on the dbt platform each has its own release tracks, such as v2 Stable; v1 is the original Python-based version and is still supported | [Release tracks](https://docs.getdbt.com/docs/dbt-versions/dbt-release-tracks), [dbt introduction](https://docs.getdbt.com/docs/introduction) |
| guide/data-ai.js dai-dbt (dbt v1, dbt v2, and the dbt platform) | "dbt v2 is the current default install, written in Rust", with no date or source | dbt v2 is a rewrite in Rust; v2.0 came out on 2026-09-14, and python -m pip install dbt now installs v2 (dbt docs, checked 2026-12-23) | [dbt versions](https://docs.getdbt.com/docs/dbt-versions), [Upgrading to v2](https://docs.getdbt.com/docs/dbt-versions/dbt-upgrade/upgrading-to-v2) |
| guide/data-ai.js dai-py (pandas at screen level) | No note on categorical keys | Adds groupby(..., observed=True) for categorical keys | [pandas groupby](https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.groupby.html) |

Four more facts that the data and AI worker fixed in guide/data-ai.js and research/13 (QUALIFY engines, ROWS frames and ties, dbt freshness, dbt contracts) are in the BI table, with their data and AI places named there.

### Coordinator

| File and item or section | What it said | What it says now | Source |
|---|---|---|---|
| roles/analyst.js tierNotes (more) | "About 2 hours 10 minutes" | "About 3 hours 10 minutes": the More important topics now add up to 190 minutes (see [Still open](#still-open) on the plan steps) | the site's own count |
| roles/bi-ae.js scenarioHow; subjects.js code-data link | The model answers "were run in SQLite or Python on the rows shown"; "Scripts to write, with tested answers" | SQL was run in SQLite and plain Python was run, while most pandas answers were checked against the pandas docs, and each explanation says which; "with checked answers" | [changes-data-ai.md](../research_notes/Data%20and%20AI%20interview%20verification/changes-data-ai.md) (pandas is not installed on the computer that wrote them) |
| roles/analyst.js salesops topic (who) and plan step cs | "Cisco, sales operations"; "Cisco: sales operations" | "Clipboard, Kin, Leidos"; "Sales and revenue operations: Clipboard, Kin, Leidos", with a link to the revenue operations guide (interview.html?guide=revops), because the Cisco posting is closed | the tracker |

### Sources replaced

Grouped by kind. "Where" names each item.

| Old link | New link | Why | Where |
|---|---|---|---|
| capitalonecareers.com 7 tips case page | [4 tips page](https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students) | The old page redirects to the shorter page, which still backs the claims | q/case.js cs-02; scen/case.js ana-c01; research/11 |
| docs.getdbt.com .../resource-properties/freshness | [.../resource-configs/freshness](https://docs.getdbt.com/reference/resource-configs/freshness) | Redirects | q/case.js ae-case-04; interview/bi-sources.js dbt-fresh; q/pipelines.js pipe-13 |
| support.microsoft.com/en-us/office/... pages with long ids (XLOOKUP, VLOOKUP, SUMIFS, PivotTables overview, FORECAST.ETS, IFERROR) | support.microsoft.com/en-us/excel/... pages, for example [XLOOKUP](https://support.microsoft.com/en-us/excel/functions/xlookup-function) | Redirects that may lapse | q/excel.js ae-ex-01; q/analysis.js dcc-an-01, dcc-an-02, dcc-an-04, dcc-an-05, an-10; interview/bi-sources.js xl-xlookup, xl-vlookup, xl-sumifs |
| NIST measures of location page | [Census P60-289](https://www.census.gov/library/publications/2026/demo/p60-289.html) | The NIST page does not back the claim | q/stats.js st-07 |
| NCUA letter | [12 CFR 741.3](https://www.ecfr.gov/current/title-12/chapter-VII/subchapter-A/part-741/subpart-A/section-741.3) | The letter is guidance; the rule is in the CFR (ba-05 and ba-06 keep the letter) | q/ba.js ba-04 |
| HHS de-identification page | [45 CFR 164.514](https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.514) | HHS refuses scripts; the rule text is stable | q/govdata.js gv-03 |
| A newsletter interview, a training company blog, a vendor blog | [Microsoft dashboard design tips](https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips); [Capital One business analyst page](https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev); none ("basis": "original") | Weak sources. ae-case-01 cites Capital One because check-data.js needs a URL on every quiz item; ana-c04 is plain arithmetic | q/metrics.js ae-met-08; q/case.js ae-case-01; scen/case.js ana-c04 |
| docs.stripe.com/radar/risk-evaluation | [Transaction risk prevention](https://docs.stripe.com/radar/transaction-risk-prevention) | Redirects | q/credit.js ana-cr-03; guide/analyst.js ana-credit |
| microsoft.com/en-us/research/uploads/prod/... metric pitfalls PDF | [wp-content/uploads/... PDF](https://www.microsoft.com/en-us/research/wp-content/uploads/2020/08/2017-08-KDDMetricInterpretationPitfalls.pdf) | Redirects | q/stats.js ana-st-05, ana-st-06; q/case.js ana-cs-02 |
| A law firm summary; the Freddie Mac user guide; the OPM web page | [Court opinion](https://ecf.ca8.uscourts.gov/opndir/26/10/253000P.pdf) and [Fed proposal](https://www.federalreserve.gov/apps/proposals/FR-0000-0095-01/details); [dataset page](https://www.freddiemac.com/research/datasets/sf-loanlevel-dataset); [OPM deck](https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/structured-interviews.pdf) | Each claim is in the newer source, not the old one | guide/analyst.js ana-pay, ana-credit, ana-behav; q/payments.js Regulation II item (coordinator); research/11 |
| dbt certificate study guide PDF (79 MB); docs.getdbt.com/docs/dbt-versions/core | [Exam page](https://www.getdbt.com/certifications/analytics-engineer-certification-exam) (the PDF stays as key dbt-exam-guide); [dbt versions](https://docs.getdbt.com/docs/dbt-versions) | The exam page states the supported version; the versions page moved | interview/bi-sources.js dbt-exam, dbt-versions |
| Fabric semantic model best practices; Databricks /metric-views/; the Power BI refresh page | [Q&A in Power BI](https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-intro) (new key pbi-qna); [metric views](https://docs.databricks.com/aws/en/uc-semantics/metric-views); [DirectQuery](https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about) (new key pbi-dq) | The first redirects to another page; the second moved; the third does not hold the DirectQuery limits | interview/bi-sources.js fab-agent (removed), dbx-metric; guide/bi-ae.js ae-met; topics:ai deep[5]; topics:powerbi |
| none | [Looker primary key error](https://docs.cloud.google.com/looker/docs/best-practices/error-non-unique-primary-key-computing-sum) (lk-pkerror); [Redshift QUALIFY](https://docs.aws.amazon.com/redshift/latest/dg/r_QUALIFY_clause.html) (rs-qualify) | New keys for facts that had no source | topics:looker; topics:sql deep[2] |
| cloud.google.com/bigquery/docs/... | docs.cloud.google.com/bigquery/docs/... (same paths), and [partitioned tables](https://docs.cloud.google.com/bigquery/docs/querying-partitioned-tables) for ae-cal-03 | The host moved | interview/bi-sources.js bq-cost, bq-part, bq-clust, bq-compute, bq-prune; q/cloud.js ae-cloud-02; scen/bi-ae.js ae-cal-03 |
| docs.delta.io/latest/delta-constraints.html; Kimball technique pages without the last slash | [docs.delta.io/delta-constraints/](https://docs.delta.io/delta-constraints/); the same Kimball pages with the slash | Tidy-ups (all answered HTTP 200) | q/pipelines.js pipe-15; q/modeling.js mod-02, mod-03, mod-05, mod-06, mod-08, mod-09, mod-11, mod-12, mod-13 |
| modelcontextprotocol.io/docs/learn/architecture; the Claude API context windows page; the classic Foundry quota page | [MCP 2026-07-28 architecture](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture); [Bedrock error codes](https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html); [Foundry quota](https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/quota) | A redirect that also pins the version; a page about the Claude API error, not Bedrock's; a classic portal page with a current version | q/llm.js llm-13; q/aiml.js ml-21; scen/debug.js dai-dbg-s06 |
| docs.python.org/3/library/stdtypes.html and /exceptions.html | [docs.python.org/3/builtins/stdtypes.html](https://docs.python.org/3/builtins/stdtypes.html#str.strip) and [/builtins/exceptions.html](https://docs.python.org/3/builtins/exceptions.html#RecursionError) | Redirects | q/livecoding.js lc-05, lc-19; scen/pandas.js pd-11, pd-12 |
| Second pages named in the text, the source field kept | [dbt v1.8 upgrade guide](https://docs.getdbt.com/docs/dbt-versions/dbt-upgrade/upgrading-to-v1.8); [dbt data tests](https://docs.getdbt.com/docs/build/data-tests); [Snowflake LAST_VALUE](https://docs.snowflake.com/en/sql-reference/functions/last_value); [Create a hybrid query](https://learn.microsoft.com/en-us/azure/search/hybrid-search-how-to-query); MedlinePlus | A quiz item holds one source field, so the explanation names the page that backs a claim | q/dbt.js dbt-08; q/sql.js ae-sql-02, dai-sql-03; q/llm.js llm-06; q/dashboards.js ae-dash-06 |

Three more items keep their links and now mark "(our advice)" on the part their page does not back: q/aidata.js ae-aid-03 and ae-aid-08, and t/aidata.js verified-query.

## Coverage by role type

The counts below are of reports, accounts or postings, as the three coverage notes gathered them on 2026-12-23. Glassdoor, Reddit, LeetCode and 1point3acres refused automated reading, so most candidate accounts were read as search summaries or reposts, and small counts are hints, not rates. "How sure" uses the coverage notes' labels: High, Medium or Low. The owner is weak at algorithm puzzles, so the practical coding rounds (SQL, pandas, debugging and small take-homes) get their own lines in each group.

### Data analyst jobs

Data Analyst (RVO Health, Recidiviz), Senior or Risk Data Analyst (Capital One, Affirm, Freddie Mac), Statistical and Data Specialist (Fairfax County), Technology Product Analyst (Navy Federal) and AI Business Analyst (ELLKAY), plus workforce analytics (Hilton) and a BI analyst job (Onebrief), which the same check covered. Most of these titles open the data analyst study sheet; the AI Business Analyst title opens the business operations sheet, and the BI Analyst title the analytics engineer sheet ([coverage-analyst.md](../research_notes/Data%20and%20AI%20interview%20verification/coverage-analyst.md)).

**What interviews test.** SQL, a business case and behavioral questions are the common core; what differs is the gate in front of them.

- **Data Analyst.** Recidiviz prints a 30-minute intro call, then a 45-minute technical interview or a take-home with a follow-up, then 3 to 4 experience interviews, and its application form says the technical rounds are live SQL and Python with pandas ([Recidiviz careers](https://www.recidiviz.org/careers); High). RVO Health: 1 report (Low); its posting names LTV, retention, churn and experiments (High).
- **Senior or Risk Data Analyst.** Capital One prints a Virtual Job Tryout of 20 to 45 minutes ([FAQ](https://www.capitalonecareers.com/faq)) and, for business analysts, a mini case and then a Power Day with two or three more cases (High for business analysts, Medium for data analyst titles). Candidate accounts name an online test 5 times, a take-home data challenge 5 or more times (Python, about 10 days), a Power Day of 4 rounds (2 cases, 1 behavioral, 1 data challenge) 4 times, and say the cases weigh most 2 to 3 times (Medium). The test matches CodeSignal's Data Analytics Assessment framework: 1 SQL task and 14 quiz tasks on data files in 70 minutes, with no need to finish ([CodeSignal framework (PDF)](https://discover.codesignal.com/rs/659-AFH-023/images/Data-Analytics-Skills-Evaluation-Framework-CodeSignal-Skills-Evaluation-Lab-Short.pdf), 2021; High for the format, Medium that Capital One uses this version). Affirm: 9 accounts, only 3 from 2024 or 2025: a case 4, a take-home or timed exercise 4, Python 4, SQL 3, slides 2 (Low to Medium); its Risk and Analytics posting names tiered cutoffs on fraud models. Freddie Mac prints a screen and then interviews with technical, example and behavioral questions ([Freddie Mac](https://careers.freddiemac.com/us/en/blogarticle/understanding-freddie-macs-recruitment-process); High); 3 reports from 2025 are for nearby roles (Low).
- **Statistical and Data Specialist.** Fairfax County prints a screening in 10 business days, a Referred List of usually 10 to 15 applications, a panel of three or more, and in some processes an exercise, written test or performance test ([Fairfax hiring overview](https://www.fairfaxcounty.gov/hr/hiring-process-overview); High). Its posting says "Panel Interview and may include exercise". Accounts for other county jobs: a timed writing exercise 1, a written part and a data entry test 1, questions handed out before the interview 2 (Low to Medium).
- **Technology Product Analyst.** Navy Federal's [FAQ](https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/faqs) and [interview guidance](https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/interview-guidance), read directly: any assessment is named in the posting, the hiring team picks the panel, several rounds are possible, the questions are opinion, hypothetical and behavioral, STAR and an elevator pitch are advised, and candidates should avoid AI tools (High). A related posting names user stories and acceptance criteria.
- **AI Business Analyst.** No ELLKAY report was found. A hiring platform's guide to business analyst interviews ([OfferZen, 2026-03-20](https://docs.offerzen.com/en/articles/14133944-interview-guide-for-business-analysts); Medium) lists a screen, technical skills (user stories, acceptance criteria, BPMN, swimlanes, AS-IS and TO-BE maps, Scrum, Kanban), a case or role play, and a final round.
- **Hilton and Onebrief.** Hilton's posting requires Excel with pivot tables and VLOOKUP, and 3 of about 7 older accounts describe a one-way recorded video (Low). Onebrief's posting asks for a metrics catalog, complex SQL, and AI-written SQL that you check (High for the posting).
- **Topics.** In one count of 30 SQL questions from 11 analyst interviews ([LearnSQL](https://learnsql.com/blog/sql-metrics-real-interviews); Bay Area tech; Medium), 12 split a metric by a dimension, 7 divided one total by another, 4 asked for a single KPI, 4 ranked, and 1 each asked for a running total, a moving average and a percent change. In the assessment framework, 4 of 14 quiz tasks are merges or joins, 2 conditional totals and 2 basic inference (High). Statistics is named in 38% of 2,585 data analyst ads and A/B testing in 7% (research note 32).
- **How sure:** Low to Medium. There are 1 to 9 accounts per employer, and no report was found for the exact Hilton, ELLKAY, Onebrief, Navy Federal, Fairfax or 2025 Freddie Mac data analyst jobs.

**Practical coding rounds.**

- SQL: live or timed in every process except the public sector and Hilton. The depth asked is correct totals at the right grain, not puzzle speed; a "LeetCode medium" SQL round appears once at Affirm and once at Capital One.
- pandas and Python: live at Recidiviz, the tool of Capital One's take-home, and named in 4 of 9 Affirm accounts.
- Small take-homes: Capital One's data challenge (5 or more accounts), Affirm (4 of 9) and Recidiviz (the alternative to the live round), each followed by a discussion or a presentation.
- Timed Excel: only Capital One's test is both timed and open to spreadsheets; Fairfax "may include" a performance test.

**What the site had.** Strong SQL (39 quiz questions and 16 exercises) and case arithmetic. Statistics had 13 questions, cases 12, Excel 9, business analysis 4 (3 of them on NCUA rules) and public sector data 4. No Python exercise was tagged for analysts. "Funnel" appeared once (a sales funnel), and BPMN, swimlanes, process maps, one-way video and SQL medians appeared nowhere. Analyst tags were set on only 18 quiz questions (12 More important, 6 Less important), and the study sheet said "No count of reports".

**What was added.** 45 quiz questions, 2 calculation exercises and 25 term cards; 3 pandas exercises tagged More important for analysts (pd-14 to pd-16); new guide parts Joins and grain, How to work a live SQL question, Designing a test, Model and measures, Fintech fraud and credit cutoffs, Requirements in practice, and The Fairfax panel and exercise; a rewritten ana-hiring section with Rules that differ by employer (AI tools, cases, panels, recorded video); the public sector panel round on the data analyst sheet; the metrics topic on the role page; and Navy Federal's process read directly.

**What was cut or tagged Can skip.** Payment network economics (q/payments.js and t/payments.js, and both ana-pay parts): no current target job asks about it. NCUA interest rate risk (ba-04 to ba-06, nev, alm): Can skip unless the job is in asset liability management. Mortgage credit risk transfer and capital rules (cr-04, cr-07 to cr-13, crt, model-risk): asked nowhere. The posting details part of ana-sales.

### BI and analytics engineer jobs

Carrot (BI analytics engineer), BaubleBar and Elastic (analytics engineer), Coinbase (data analytics engineer) and Woolpert (BI developer) ([coverage-ae-de.md](../research_notes/Data%20and%20AI%20interview%20verification/coverage-ae-de.md)).

**What interviews test.**

- Of 26 candidate reports in research note 32: SQL 11, Python or coding 7 (3 of them puzzle-like or hard), data modeling 7, a business case or KPI work 6, a timed test 3, a take-home 1 (Medium). SQL is in 43 of 46 postings, dbt in 16 of 21 analytics engineer postings, and Python in 81% of analytics engineer and 48% of BI postings (High).
- Carrot prints its steps: recruiter 30 minutes, hiring manager 45, panel interviews 45, and a 60-minute performance task ([Carrot posting](https://job-boards.greenhouse.io/carrotfertility/jobs/6144245004); High). BaubleBar's posting calls SQL the most important skill and names grain, cardinality, duplication and nulls ([BaubleBar posting](https://boards.greenhouse.io/baublebar/jobs/8303479); High).
- Coinbase's 2024 page prints a 30-minute cognitive and culture test ([Coinbase](https://www.coinbase.com/blog/how-to-interview-at-coinbase); High for 2024); a senior analytics engineer account from July 2026 had 4 SQL and 2 Python questions in the technical screen (Medium).
- Woolpert's posting asks for Power BI models, DAX, Power Query, row-level security, SQL and reconciling (High).
- How sure: Medium. Most report rows are single reports, and no report was found for Carrot, BaubleBar, Elastic or Woolpert themselves.

**Practical coding rounds.**

- SQL: the first technical round. Four task patterns recur: join and aggregate at the right grain, window functions (top N, LAG, running totals), the latest row per key, and reconciling two numbers, with query speed as a follow-up.
- Python: plain dictionaries and loops come first; a manager in research note 32 saw 29 of more than 35 people reach for pandas on a basic task and get stuck. pandas is named in 0 of the 8 saved postings.
- Debugging: named in 6 of 8 saved postings.
- Timed task or take-home: Carrot's 60-minute task, 3 timed tests and 1 take-home in 26 reports.

**What the site had.** 227 quiz questions for the role, all tagged (119 More important, 103 Less important, 5 Can skip). Pandas appeared in only two quiz questions (py-13, py-14), and the analytics engineer sheet had no test round.

**What was added.** 6 SQL exercises (ae-sql-s01 to s06: an SCD type 2 lookup on the change day, a MERGE change feed, a signup funnel, gaps and islands, a date spine, a fan-out), 3 SQL quiz questions, 9 Snowflake questions and 5 Snowflake cards; the 16 pandas exercises and 8 pandas cards of the data and AI worker; the round "Timed test or performance task" on the analytics engineer sheet; code-data raised to More important in its SQL round for analytics engineer titles.

**What was cut or tagged Can skip.** No bi-ae tag changed. The vendor's benchmark numbers in the ae-aid section are Can skip.

### Data engineer jobs

FreeWheel (data engineer 2), EverHealth, Elliott Davis (associate data engineer) and Bold Orange (Snowflake data engineer) ([coverage-ae-de.md](../research_notes/Data%20and%20AI%20interview%20verification/coverage-ae-de.md)).

**What interviews test.**

- Over 11 data engineer sources, most read as summaries (Low): live SQL 6, a Python data task or live coding 6, behavioral or project talk 6 or more, data modeling 3, pipeline or system design 3, an online test 3 (Comcast on HackerRank, FreeWheel in 2017 on HackerRank, Capital One on CodeSignal with mostly algorithm questions), a take-home 3, Spark 1 or 2, and a separate debugging round 0.
- Amazon's prep page for data roles says there are no brain teasers and asks for SQL, ETL, data modeling and one scripting language ([Amazon](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/university/data)). Meta's data engineer screen is described as 5 SQL and 5 Python questions in CoderPad (Low to Medium).
- What the 8 saved postings name: SQL 8, data modeling 8, data quality 8, Python 7, debugging 6, optimizing 6, dbt 6, Snowflake 6, window functions 3, Airflow 3, streaming 3, JSON 3, reconciling 2, pandas 0, Hadoop 0 (High for what the postings say).
- Snowflake data engineer: Bold Orange's posting asks for Snowpipe, Streams and Tasks, RBAC, cost tuning and SnowPro Core (or earning it within 90 days), and bans AI in its interviews ([posting](https://jobs.lever.co/bold-orange/187d856b-a86c-4cb9-9763-cefe867dc87c); High). Prep guides agree on streams and tasks, clustering cost, warehouse cost, Snowpipe against COPY, dynamic tables and the Query Profile (Medium); the SnowPro Core COF-C03 domain weights were mostly not read (Low).
- AI rules on the coding sites: CoderPad and HackerRank let the employer switch an AI helper on and keep the log ([CoderPad](https://coderpad.io/resources/docs/interview/pads/interview-ai-assist/), [HackerRank](https://www.hackerrank.com/release/jan-2026); High), and CodeSignal has sold AI-assisted assessments since 2025-05-28 (Medium). Coinbase's engineering loop runs repo-based debugging and an AI-assisted assessment ([Coinbase, 2026-07-13](https://www.coinbase.com/blog/interviewing-engineers-in-the-ai-era-lessons-from-a-year-of-rebuilding), read through summaries; Medium).
- How sure: Low for the round counts, High for the postings.

**Practical coding rounds.**

- SQL: first in 6 of 11, and in Amazon's page.
- Python: 6 of 11; Meta's Python is plain data structures; no source names pandas directly, but CoderPad preloads pandas and HackerRank runs data questions in notebooks.
- Debugging: 6 of 8 postings name it; no data engineer report has a separate debugging round, while Coinbase runs one for engineering titles.
- Online tests with algorithm puzzles: 3 of 11; this is the one place in data engineer loops where a little puzzle practice pays.
- Take-homes: 3 of 11 (Hugging Face, Tuva Health, Capital One's data challenge).

**What the site had.** 139 quiz questions for role data-ai, none tagged; 1 script exercise (ae-s01); no data engineer test round.

**What was added.** 16 pandas exercises (pd-01 to pd-16, in the new file scen/pandas.js), 6 Python quiz questions and 8 pandas cards; the round "Online test" on the data engineer sheet; data-ai tags on 228 BI-owned items and 117 items of the data and AI files; 9 Snowflake questions and 5 cards; the reconcile topic on the data-ai role page; dbt, pipes and code-read raised in their rounds.

**What was cut or tagged Can skip.** Hadoop stays out of role data-ai (0 of 8 postings). Can skip for data-ai: Airflow 3 version details (pipe-03, pipe-09, airflow-timetable, airflow-deadline-alert; Airflow is in 3 of 8 postings), OpenLineage (pipe-openlineage, 0 of 122 saved postings), ADLS (cloud-16, adls-hierarchical-namespace), junk dimensions and bridges on history (mod-08, mod-13, junk-dimension), dbt microbatch, hard deletes and secret variables (dbt-04, dbt-14, dbt-microbatch, dbt-hard-deletes), recursive CTEs (dai-sql-15, sql-recursive-cte), NTILE (sql-ntile), Kafka and Flink operations (kraft, kafka-transactions, kafka-log-compaction, flink-savepoint), Azure networking and reliability cards (network-security-group, azure-private-endpoint, azure-service-endpoint, azure-resource-health, dai-availability-zone, azure-budget), glue-crawler and iterator-age, and py-04. Streaming in the technical round moved from More important to Less important (3 of 8 postings name it; More important if the posting names Kafka, Spark or streaming).

### AI engineer jobs

Applied AI Engineer (BJAK), Associate AI Engineer (Navy Federal, Optum, and Micron's AI Product Engineer), AI Growth Engineer (Sovos), Enterprise AI Enablement Engineer (QTS, Crane) and People Engineer as an AI engineer for HR (vCluster Labs) ([coverage-ai-eng.md](../research_notes/Data%20and%20AI%20interview%20verification/coverage-ai-eng.md)).

**What interviews test.**

- 30 AI engineer reports, 29 filed in 2026 (9 from aced.io, 21 from PracHub, 18 of those reposts): project deep dive 17, behavioral or hiring manager 16, recruiter 15, AI system design 13, practical coding 10, puzzle 8 (3 of them at big tech), classic ML 7, online test 6, take-home 6, evals 6, debugging 4, ML coding 1; AI tools allowed in 8 (Medium).
- By employer type: AI startups (8 reports) gave a take-home in 5 and allowed AI tools in 5; banks, health care and enterprise employers (17) gave an online test in 5 and a take-home in 1.
- Topics: agents and tool calling in 14 reports (and in 9 of the 13 AI design rounds), RAG 7, evals 6; in the 11 target postings, RAG 8, agents 8, evals 6, SQL 5, guardrails 4, data structures and algorithms 3, MCP 3, cost 2. Transformer internals came up in 6 reports and in 0 postings.
- Employers' own pages (High): BJAK prints "Online assessment or practical task", a technical interview and a final round ([BJAK posting](https://jobs.ashbyhq.com/bjakcareer/a88550fb-d5ce-4ecf-ba8a-9583629a02d7)); Sovos prints a pre-employment assessment, a video interview, a recruiter and live interviews ([Sovos posting](https://recruit.hirebridge.com/v3/Jobs/JobDetails.aspx?cid=6875&jid=613322&locvalue=1170); the test is probably an aptitude test, an inference); vCluster prints six steps, including a 45-minute deep dive and "The Challenge", a work sample, presentation or technical assessment ([vCluster careers](https://www.vcluster.com/careers)); Navy Federal's posting says an assessment may be required and the interview stage usually takes 2 to 3 weeks ([job 34618](https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/job/34618)); UnitedHealth Group says some positions require an online assessment and recorded answers are reviewed by a person ([UHG hiring process](https://www.unitedhealthgroup.com/careers/en/hiring-process.html)). Micron and NICE print no stages, and no interview report was found for the enablement titles.
- How sure: Medium for the round counts; none of the 11 target employers is in the sample of 30.

**Practical coding rounds.**

- Practical coding or a take-home: 15 of 30. The tasks: API or async integration 5, an agent or LLM app build 3, extending or fixing existing code 4, cleaning, matching or analyzing data 3, an ML model 2, chunking and ranking documents 1.
- Debugging existing code or logs: 4 of 30.
- Puzzles: 8 of 30, 3 of them at big tech.
- Take-homes: 6 of 30, 5 at AI startups; 2 of the 6 were agent builds.

**What the site had.** Role data-ai showed only the llm and python items of the AI and coding sets: evals, AI tools, live coding and the AI design questions were in other roles. No item had a data-ai tag, the llm topic was Less important, the role had no script exercise, the ai-eng sheet had no online test or project round, and the People Engineer title opened no study sheet.

**What was added.** 7 Python script exercises (dai-code-s01 to s07, in the new file scen/code.js: an eval harness, retries with an idempotency key, async calls under a limit, pagination, an AI-written patch, a webhook review, a chat token budget); 15 quiz questions and 10 cards on evals, agent safety, MCP and two classic algorithms; 5 LLM quiz questions and 6 LLM cards; the guide section ai-rnd and the subject rounds-ai; the rounds "Online test or practical task" and "Deep dive into your own project" on the ai-eng sheet; four Less important topics (AI system design, evals, live coding, AI tools) and the llm topic at More important on the data-ai role page; the evals, AI tools and AI design items brought into role data-ai with 42 tags; the People Engineer title now opens the ai-eng sheet.

**What was cut or tagged Can skip.** Transformer internals (6 reports, 0 postings) got no subject. SageMaker and Bedrock details in q/aiml.js are Can skip for data-ai (0 of 11 postings name Bedrock). Foundry project and deployment details and prompt shields are Can skip. The cost topic moved from More important to Less important in the technical round (More important for BJAK).

### Software engineer II or L2 jobs

Twilio (L2), Lumen (Software Engineer II) and Appian (Software Engineer II) ([coverage-ai-eng.md](../research_notes/Data%20and%20AI%20interview%20verification/coverage-ai-eng.md)).

**What interviews test.**

- 30 reports for Software Engineer II, L2 or plain Software Engineer at mid-level US employers, 27 from 2026: behavioral or values 20, practical coding 17, a puzzle 14 (level stated in 7: easy 2, easy to medium 1, medium 3, medium to hard 1, hard 0), an online test 13 (HackerRank 4, CodeSignal 2), recruiter 11, system design 11, hiring manager 10, debugging existing code 9, code review 3, take-home 1; AI tools allowed in 12, all from May 2026 or later, and banned in 3 (Medium).
- Employers' own pages: Twilio prints six steps, says "Tests and live interviews may use HackerRank" and recommends STAR ([Twilio](https://www.twilio.com/en-us/careers/candidate-resources)); Lumen uses a Vervoe skills assessment for some roles ([Lumen FAQ](https://jobs.lumen.com/global/en/faq)); Appian's 2024 blog prints a recruiter call, interviews with a technical assessment depending on the role, and a values interview ([Appian](https://careers.appian.com/blog/talent-acquisition/experienced-hire-interviewing-at-appian-what-to-expect-and-how-to-succeed)). (High; Appian's page is older.)
- How sure: Medium. Only 3 reports are for Twilio, 1 for Lumen and none for Appian. Lumen's AI-native Software Engineer II title opens the ai-eng sheet; Appian's Cloud Operations title opens the devops sheet.

**Practical coding rounds.**

- Practical coding: 17 of 30, as small features, API integration from documentation (3) and object-oriented design while requirements change (4); an AI assistant was in 7 of them.
- Debugging existing code: 9 of 30 (failing tests in an existing project), with an AI assistant in 4; code review 3.
- Puzzles: 14 of 30, at medium level where stated, never hard alone. This is the one job type where algorithm puzzles are More important.
- Take-homes: 1 of 30 (7 days, AI allowed).

**What the site had.** No online test round and no round on existing code on the swe sheet; algorithm practice only in q/livecoding.js, outside role data-ai.

**What was added.** The rounds "Online test" and "Debug or review code that exists" on the swe sheet; the guide part Software engineer II loops in ai-rnd; two algorithm quiz questions (lc-20 on a heap, lc-21 on breadth-first search) and a heap card; code-read as a More important subject of the new round; the AI patch and webhook review exercises (dai-code-s05, dai-code-s06).

**What was cut or tagged Can skip.** Nothing was tagged Can skip for this sheet. The take-home round now says "Rare at this level: 1 of 30 reports".

## Every added topic and item

### Subjects, guide sections, study sheet rounds and role page topics

| Kind | Name (id) | File | Tags | Evidence |
|---|---|---|---|---|
| Subject | AI and software engineer interviews, and the rules on AI tools (rounds-ai) | site/data/subjects.js | More important in the recruiter rounds of the ai-eng and swe sheets | coverage-ai-eng.md |
| Guide section | AI and software engineer interviews: the rounds and the rules on AI tools (ai-rnd) | site/data/guide/ai-rounds.js (new file), role data-ai | 5 parts More important, 1 Less important (listed below the table) | 30 AI engineer reports, 30 software engineer II reports, employers' own pages |
| Study sheet round | Public sector: structured panel and written exercise (data-analyst, panel) | site/data/paths.js | More: gov, stories, explain; Less: writing, excel, reconcile | Fairfax County's hiring overview; 2 accounts of questions handed out before the interview |
| Study sheet round | Timed test or performance task (analytics-eng, test) | site/data/paths.js | More: sql, tests; Less: code-data, reconcile, excel | a timed test in 3 of 26 reports; Carrot's 60-minute task |
| Study sheet round | Online test (data-eng, test) | site/data/paths.js | More: sql, code-data, tests; Less: code-puzzle | a HackerRank or CodeSignal test in 3 of 11 reports |
| Study sheet round | Online test or practical task (ai-eng, test) | site/data/paths.js | More: tests, code-data; Less: code-puzzle (More if the test is timed puzzles, as at Lumen), sql | an online test in 6 of 30 reports; BJAK, Navy Federal, Lumen |
| Study sheet round | Deep dive into your own project (ai-eng, project) | site/data/paths.js | More: project, design-defend, aieval; Less: stories, explain, limit | 17 of 30 reports, the most common round; vCluster's 45-minute deep dive |
| Study sheet round | Online test (swe, test) | site/data/paths.js | More: tests, code-puzzle; Less: code-data, sql | 13 of 30 reports (HackerRank 4, CodeSignal 2); Twilio may use HackerRank; Lumen uses Vervoe |
| Study sheet round | Debug or review code that exists (swe, existing) | site/data/paths.js | More: code-read; Less: git, ai-tools, api-fault | debugging existing code in 9 of 30 reports, code review in 3 |
| Role page topic | Metric definitions and workforce numbers (metrics), analyst | site/roles/analyst.js | Less important, 15 minutes, "Recidiviz, Onebrief, Hilton" | Recidiviz form, Onebrief metrics catalog, Hilton workforce metrics |
| Role page topic | When two numbers disagree (reconcile), data-ai | site/roles/data-ai.js | More important, 30 minutes | Coinbase data engineer SQL round as reconciliation; Woolpert and Elliott Davis postings |
| Role page topics (4) | AI system design: assistants, agents and cost (design); evals; livecoding; aitools; all data-ai | site/roles/data-ai.js | Less important each, with a who note ("AI engineer jobs", "AI engineer and software jobs", "Every role: ask before each round") | 82 data-ai quiz items (36 of them More important) sat on topics the role page did not list, so its quiz could not offer them |

The six parts of ai-rnd: Applied AI engineer loops: what comes up (More important); Software engineer II loops: what comes up (More important); What the target employers print about their process (More important); The rules on AI tools, employer by employer (More important, a table of 15 rows); What to ask the recruiter (More important); How sure these counts are (Less important).

Parts added inside existing guide sections, which are not counted as topics: in guide/analyst.js, Joins and grain and How to work a live SQL question (ana-sql), Designing a test (ana-stats), Model and measures (ana-bi), and Core credit measures and Fintech fraud and credit cutoffs (ana-credit). Also in guide/analyst.js, ana-excel was split into three parts, ana-ba gained Requirements in practice, ana-gov now has three tagged parts (The Fairfax panel and exercise; Rates, small counts and privacy; Survey estimates), and ana-hiring was rewritten into The common core, Employer by employer, and Rules that differ by employer. In guide/data-ai.js, the Spark trigger table gained a row for Real-time mode, and dai-strm gained a version line. Role page labels: roles/analyst.js gained the scenario labels "Work out the numbers" (calc) and "Write the Python" (script); roles/data-ai.js gained "Write the Python" (script).

### Quiz questions (84)

| File | Ids | Count | Tags | What they cover |
|---|---|---|---|---|
| q/stats.js | ana-st-01 to ana-st-08 | 8 | analyst: More 03, 08; Less the rest | sample size and power, a chi-square or a t-test, small expected counts, 20 metrics at once, a guardrail that got worse, analyzing only exposed users, a confidence interval against a decision threshold |
| q/excel.js | ana-ex-01 to ana-ex-06 | 6 | analyst: More 02, 04, 05; Less 01, 03, 06 | XLOOKUP for tiers, SUMIFS with a cell, mixed references, a PivotTable on a fixed range, numbers stored as text, Power Query for 3.6 million rows |
| q/case.js | ana-cs-01 to ana-cs-06 | 6 | analyst: More 01, 02, 04, 06; Less 03, 05 | the funnel step that broke, a drop at an app release, sizing, the net value of a fraud rule, a short-loan lender's health, a pooled rate against an average of rates |
| q/ba.js | ana-ba-01 to ana-ba-08 | 8 | analyst: More 01 to 04; Less 05 to 08 | Given, When, Then; INVEST; BPMN; the as-is map; UAT; a traceability matrix; MoSCoW; a testable requirement for an AI feature |
| q/govdata.js | ana-gv-01 to ana-gv-06 | 6 | analyst: More 01, 05, 06; Less 02 to 04 | rates per 1,000 residents, complementary suppression, Safe Harbor, the ACS difference test, the Fairfax panel, answering a structured panel |
| q/credit.js | ana-cr-01 to ana-cr-04 | 4 | analyst: Less | profit at three score cutoffs, precision and recall, tiered cutoffs, vintages at the same age |
| q/metrics.js | ana-met-01 to ana-met-04 | 4 | analyst: More 02; Less 01, 03, 04 | open and closed funnels, cohort retention, JOLTS separations, a turnover rate |
| q/delivery.js | ana-dl-01 to ana-dl-03 | 3 | analyst: Less | refinement, the artifact commitments, the Sprint Review (Scrum Guide, November 2020 edition) |
| q/sql.js | ae-sql-05 to ae-sql-07 | 3 | analyst More and bi-ae More on all three; data-ai More 05, 07, Less 06 | a NULL fee in a sum, BETWEEN on a timestamp, an inner join that drops a region |
| q/cloud.js | snow-01 to snow-09 | 9 | data-ai: More 01 to 04, 06, 07; Less 05, 08, 09. bi-ae: Less 01 to 03, 06, 07; Can skip 04, 05, 08, 09 | a MERGE with two source rows, COPY FORCE, FLATTEN OUTER, stream rows for an update, a stale stream, the 60-second billing minimum, USAGE and future grants, Snowpipe and a reused file name, a task that starts suspended |
| q/python.js | py-15 to py-20 | 6 | data-ai and bi-ae: More 15, 16, 18, 19; Less 17, 20 | merge with indicator and validate, groupby dropping missing keys, min_count, pivot_table's default mean, keep_default_na, Copy-on-Write |
| q/llm.js | llm-21 to llm-25 | 5 | data-ai: Less | batch APIs, prompt caching on two providers, the Responses API, adaptive thinking, vector index types in Azure AI Search |
| q/aiml.js | ml-31 | 1 | data-ai and support: Less | ROC AUC against average precision at a 0.5 percent fraud rate |
| q/evals.js | ev-12 to ev-19 | 8 | data-ai: More all but ev-17 (Less); solutions Less on ev-12 to ev-15 | a judge's true positive rate, error analysis first, pass or fail checks, a regression case from a real failure, position bias, verbosity and self-enhancement bias, recall at 5, mean reciprocal rank |
| q/aitools.js | ait-12 to ait-16 | 5 | data-ai: More 12 to 14; Less 15, 16; solutions Less on 13, 14 | one call, a workflow or an agent; the lethal trifecta; excessive agency; MCP tool annotations are hints; bad MCP input comes back as a tool result |
| q/livecoding.js | lc-20, lc-21 | 2 | data-ai and solutions: Less | a heap for the k slowest requests, breadth-first search on a grid |

### Exercises (31)

| File | Ids | Count | Tags | What they cover |
|---|---|---|---|---|
| scen/calc.js | ana-k01, ana-k02 | 2 | analyst: Less ana-k01, More ana-k02 | users and days for an A/B test; the step rates of a loan funnel |
| scen/sql.js | ae-sql-s01 to ae-sql-s06 | 6 | s01: bi-ae and data-ai More, analyst Less; s02: data-ai More, bi-ae Less; s03: all three More; s04: all three Less; s05: analyst and bi-ae More, data-ai Less; s06: all three More | an SCD type 2 owner on the close day, a MERGE change feed, a signup funnel in one query, gaps and islands, a date spine with zeros, totals without fan-out |
| scen/pandas.js (new file) | pd-01 to pd-16 | 16 | data-ai and bi-ae: More pd-01, 03 to 07, 09 to 13; Less pd-02, pd-08; pd-14 to pd-16 data-ai Less, bi-ae More, analyst More | groupby and missing keys, min_count, empty merge keys, a merge check before a load, pivot_table, explode, "N/A" as an answer, pandas 3 datetime units, a failing test across three files, merge_asof, three plain Python debugs (a 0% discount, "Refund " with a space, a UTC date), monthly revenue, top 2 per region, week over week |
| scen/code.js (new file) | dai-code-s01 to dai-code-s07 | 7 | data-ai: More s01 to s05; Less s06, s07; solutions Less s01 to s06 | an eval harness, a retry with one idempotency key, async calls with at most 5 in flight, pagination, an AI-written patch that breaks 1.10, a webhook review, a chat under a token budget |

The SQL models were run on PostgreSQL 16 and, where it has the syntax, SQLite. The 7 scripts in scen/code.js ran on Python 3.14.2 and 3.9.6. pd-11 to pd-13 ran on Python 3.14.2, and the failing test text of pd-09 was run; the other pandas answers were checked against the pandas docs, because pandas is not installed on the computer that wrote them, and each explanation says which.

### Term cards (56)

| File | Ids | Tags | What they cover |
|---|---|---|---|
| t/stats.js | oec, guardrail-metric, chi-square-test, two-sample-t-test, multiple-testing, triggered-filtering | analyst: More chi-square-test, two-sample-t-test; Less the rest | experiment design terms |
| t/excel.js | mixed-reference, excel-table, numbers-stored-as-text | analyst: More excel-table, numbers-stored-as-text; Less mixed-reference | spreadsheet traps |
| t/case.js | sizing-estimate | analyst: Less | sizing |
| t/ba.js | given-when-then, invest, bpmn, as-is-to-be, traceability-matrix, moscow | analyst: More the first four; Less traceability-matrix, moscow | requirements craft |
| t/govdata.js | rate-per-population, complementary-suppression, structured-interview | analyst: More rate-per-population, structured-interview; Less complementary-suppression | public sector data and panels |
| t/credit.js | score-cutoff, precision-recall | analyst: Less | fraud and credit cutoffs |
| t/metrics.js | funnel-conversion, cohort-retention, separations, turnover-rate | analyst: More funnel-conversion, cohort-retention; Less separations, turnover-rate | funnels, retention and workforce numbers |
| t/cloud.js | snowflake-nondeterministic-merge, snowflake-load-metadata, snowflake-task, snowflake-future-grant, snowflake-access-control | data-ai: More all but snowflake-task (Less); bi-ae: Less, snowflake-task Can skip | Snowflake loading, tasks and grants |
| t/python.js | pandas-merge-indicator, pandas-pivot-table, pandas-na-values, pandas-explode, pandas-merge-asof, pandas-drop-duplicates, pandas-min-count, pandas-datetime-unit | data-ai and bi-ae: More the first six; Less pandas-min-count, pandas-datetime-unit | the pandas functions of the exercises |
| t/llm.js | message-batches, responses-api, adaptive-thinking, hnsw, ivf-index, exhaustive-knn | data-ai: Less (message-batches also solutions Less) | batch APIs, the Responses API, adaptive thinking, vector indexes |
| t/aiml.js | roc-auc, pr-auc | data-ai: Less | the two curve summaries and when each misleads |
| t/evals.js | error-analysis, tpr-tnr, judge-bias, recall-at-k, mean-reciprocal-rank, eval-harness | data-ai: More; solutions Less on error-analysis, tpr-tnr, eval-harness | evals |
| t/aitools.js | lethal-trifecta, excessive-agency, tool-annotation | data-ai: More lethal-trifecta, excessive-agency; Less tool-annotation | agent safety |
| t/livecoding.js | heap | data-ai and solutions: Less | heaps |

One card was extended rather than added: t/llm.js prompt-caching now says OpenAI caches by default while Claude caching is opt-in. The analyst worker also corrected four card texts (regression, nev, rls, context-filter; see [Every fact fixed](#every-fact-fixed)).

## Every tag change

Tags added and tags changed are kept apart. A tag is added when the item, round or topic had no value for that role before; it is changed when it had another value. Ids are given in short form: "st-01, 02" means st-01 and st-02. Tags on the 171 new items are in [Every added topic and item](#every-added-topic-and-item) and are not repeated here.

### Tags added on quiz questions, exercises and term cards (687)

**Analyst worker: 109 tags for role analyst** (62 quiz questions, 43 term cards, 4 exercises; 6 of the quiz questions and 5 of the cards also gained the role).

| File | More important | Less important | Can skip | Evidence |
|---|---|---|---|---|
| q/stats.js | st-01, 02, 04, 05, 07 | st-03, 06, 08, 09, 10, ae-st-03 | | reading a result is in the assessment framework and Capital One accounts; the rest goes beyond basic inference |
| q/excel.js | ex-01, 02, 04, 07 | ex-05, 06, 08, ae-ex-01, ae-ex-02 | | Hilton and Fairfax postings |
| q/bi.js | bi-01, 03 | bi-02, 04 to 08 | | model and measures; tool depth beyond the postings |
| q/case.js | cs-01 to 05, ae-case-01, ae-case-04 | cs-06 to 08, ae-case-03 | | Capital One and Affirm cases |
| q/credit.js | | cr-01, 02, 03, 05, 06, 14, 15 | cr-04, cr-07 to cr-13 | Freddie Mac jobs only; credit risk transfer, capital and model risk asked by no posting or account |
| q/ba.js | | ba-02 | ba-04 to 06 | Scrum basics; NCUA rules, job 34692 closed |
| q/govdata.js | gv-01 | gv-02 to 04 | | Fairfax hiring process |
| scen/case.js | ana-c01 | ana-c03, ana-c04 | ana-c02 | Capital One case format; payments Can skip |
| t/stats.js | p-value, confidence-interval, simpsons-paradox | type-i-error, power, confounder, sample-ratio-mismatch, regression | | as the quiz |
| t/excel.js | absolute-reference | index-match | | as the quiz |
| t/case.js | break-even, unit-economics, mix-shift, metric-tree | mece | | as the quiz |
| t/ba.js | user-story | product-backlog | nev, alm | as the quiz |
| t/govdata.js | referred-list | margin-of-error, acs, small-cell, de-identification | | as the quiz |
| t/credit.js | | ltv, dti, fico, vintage, roll-rate, pd-lgd-ead, cecl | crt, model-risk | as the quiz |
| t/metrics.js | metric-definition, ratio-metric | | | metric definitions at Recidiviz and Onebrief |
| t/bi.js | fact-table, dimension-table, measure | calculate, filter-context, lod, rls, power-query | | as the quiz |

**BI worker: 228 tags for role data-ai** (97 More important, 114 Less important, 17 Can skip). 142 copy the item's bi-ae tag, 69 were judged item by item, and 17 follow the reconcile rule of coverage-ae-de.md, which also added the role.

| File | More important | Less important | Can skip | Evidence |
|---|---|---|---|---|
| q/cloud.js | cloud-01 to 05 | cloud-06 to 15 | cloud-16 | Snowflake in 6 of 8 target postings; in 122 saved postings, Delta Lake 0, Athena 1, Glue 2, BigQuery 7, ADLS 1 |
| q/dbt.js | dbt-05 to 08, 13 | dbt-01 to 03, 09 to 12 | dbt-04, 14 | copied from bi-ae |
| q/modeling.js | mod-01 to 04 | mod-05 to 07, 09 to 12, 14 | mod-08, 13 | copied from bi-ae |
| q/pipelines.js | pipe-01, 12, 13 | pipe-02, 04 to 08, 10, 11, 14, 15 | pipe-03, 09 | Airflow 3 version details; Airflow in 3 of 8 postings |
| q/reconcile.js | ae-rec-01 to 10 | | | a Coinbase data engineer SQL round was a reconciliation; Woolpert and Elliott Davis postings |
| q/sql.js | dai-sql-01, 07, 08, 09; sql-04, 06, 12, 17, 18 | sql-07, 16; dai-sql-03, 05, 10, 11, 13, 14 | dai-sql-15 | live SQL first in data engineer loops |
| scen/sql.js | dai-sql-s01 to s04 | dai-sql-s05 to s07 | | as the quiz |
| t/cloud.js | snowflake-virtual-warehouse, snowflake-multi-cluster-warehouse, snowflake-micro-partition, snowflake-clustering-key, snowflake-time-travel, snowflake-stream, snowflake-flatten | snowflake-zero-copy-clone, snowflake-result-cache, snowflake-dynamic-table, snowpipe, delta-lake, delta-transaction-log, delta-vacuum, delta-optimize, delta-merge, delta-schema-evolution, liquid-clustering, medallion-architecture, unity-catalog, auto-loader, lakeflow-pipelines, apache-iceberg, avro, microsoft-fabric, bigquery-partitioned-table, bigquery-clustered-table | adls-hierarchical-namespace | as q/cloud.js; Avro Less, not Can skip, because 3 of 8 postings name streaming |
| t/dbt.js | dbt-model, dbt-ref, dbt-source, dbt-dag, dbt-staging-layer, dbt-materialization, dbt-incremental-model, dbt-data-test, dbt-unit-test, dbt-build | dbt-ephemeral, dbt-unique-key, dbt-incremental-strategy, dbt-full-refresh, dbt-on-schema-change, dbt-contract, dbt-snapshot, dbt-graph-operators, dbt-slim-ci, dbt-jinja-macro, dbt-versions | dbt-microbatch, dbt-hard-deletes | copied from bi-ae; dbt in 6 of 8 postings |
| t/modeling.js | star-schema, dimensional-four-step, fact-grain, transaction-fact-table, additive-fact, semi-additive-fact, non-additive-fact, surrogate-key, natural-key, date-dimension, conformed-dimension, slowly-changing-dimension, scd-type-2 | periodic-snapshot-fact, accumulating-snapshot-fact, factless-fact-table, degenerate-dimension, role-playing-dimension, bus-matrix, snowflake-dimension, bridge-table, late-arriving-fact, snapshot-type-2-columns | junk-dimension | modeling words in 8 of 8 postings |
| t/pipelines.js | pipe-idempotency, pipe-elt, pipe-cdc, dq-checks, dq-freshness | airflow-dag, airflow-sensor, airflow-deferrable, airflow-data-interval, airflow-catchup, airflow-backfill, airflow-depends-on-past, airflow-trigger-rule, airflow-xcom, airflow-pool, airflow-asset, airflow-task-mapping, pipe-high-watermark, pipe-schema-evolution, dq-severity, dq-write-audit-publish, dq-expectations, dq-delta-constraint | airflow-timetable, airflow-deadline-alert, pipe-openlineage | data quality in 8 of 8 postings; OpenLineage in 0 of 122 saved postings |
| t/reconcile.js | system-of-record, reconciliation, cut-off-rule, gross-net-amount, as-reported-restated, variance-bridge, reconcile-tolerance | | | the reconcile rule |
| t/sql.js | left-join, count-star, having, window-function, row-number, sql-partition-by, sql-rank, dense-rank, sql-lag-lead, sql-logical-order, sql-anti-join, join-fan-out, three-valued-logic, sql-coalesce, conditional-aggregation | union-all, sql-window-frame, sql-rows-frame, sql-range-frame, sql-last-value, sql-qualify, sql-semi-join, sql-null-ordering, gaps-and-islands | sql-ntile, sql-recursive-cte | as q/sql.js |

**Data and AI worker: 117 tags** (115 for role data-ai, 2 for role analyst). The 24 q/aiml.js and 19 q/livecoding.js items also gained role data-ai, and the 2 cards role analyst.

| File | More important | Less important | Can skip | Evidence |
|---|---|---|---|---|
| q/llm.js | llm-01, 02, 04, 07 to 12, 14, 15, 17 | llm-03, 13, 16, 18 to 20 | llm-05, 06 | RAG and agents each in 8 of 11 target AI postings; llm-15 raised from the proposed Less, because it tests which half of a RAG pipeline to fix |
| q/aiml.js | | ml-01 to 05, 18, 21, 22, 24, 25, 27, 28 | ml-07 to 09, 11 to 14, 20, 23, 26, 29, 30 | general ML Less; SageMaker and Bedrock product items Can skip (0 of 11 postings name Bedrock) |
| q/livecoding.js | lc-01, 05, 07, 08, 10 to 14 | lc-02 to 04, 06, 09, 15 to 19 | | practical coding in 10 of 30 AI reports; puzzles More only before an online test |
| q/streaming.js | | strm-01 to 04, 06 to 18 | | streaming in 3 of 8 target postings |
| q/ops.js | | ops-01 to 10 | | the dai-ops section tiers |
| q/python.js | py-01, 06, 08, 11, 13 | py-02, 03, 05, 07, 09, 10, 12, 14 | py-04 | Python in 7 of 8 postings and 6 of 11 data engineer reports |
| scen/debug.js | dai-dbg-s01, s02, s05 | dai-dbg-s03, s04, s06 | | a wrong number, duplicates, late data or a failed load comes up in 3 data engineer reports; 429 errors are in a Less part |
| scen/design.js | dai-des-s01, s02, s04, s05 | dai-des-s03 | | warehouse and pipeline design rounds; RAG in 8 of 11 postings; the streaming design is Less like the streaming topic |
| t/aiml.js | | ml-precision, ml-recall (role analyst) | | the analyst guide now uses precision and recall |

**AI engineering worker: 42 tags for role data-ai**, copied from the solutions or support value where one existed, and judged for the 7 eval cards that had none.

| File | More important | Less important | Evidence |
|---|---|---|---|
| q/evals.js | ev-01, 02, 04, 06, 08, 10 | ev-03, 05, 07, 09, 11 | copied from solutions |
| q/design.js | design-16, 28 to 33, 48 | design-18, 34 | copied from solutions; agents in 9 of 13 AI design rounds |
| q/aitools.js | ait-01 to 05, 09, 11 | ait-06, 08, 10 | copied from support |
| t/evals.js | eval-set, grader, rubric, outcome-check, regression-set | pass-at-k, passing-on | judged: the base of every eval talk; pass^k notation is a detail |
| t/aitools.js | ai-agent, ai-overreliance, log-redaction | package-hallucination | copied from support |

**Coordinator: 191 tags**, in three rounds.

| Round | File | Role | More important | Less important | Can skip | Evidence |
|---|---|---|---|---|---|---|
| 1 | t/saas.js, t/cs.js, t/design.js | analyst | churn | customer-cohort, user-acceptance-test | | so the analyst guide's terms open for analysts (star gained the role with no tag) |
| 1 | q/sql.js | analyst | sql-01, 02, 04, 05, 06, 08, 09, 10, 11, 15; dai-sql-08, 09 | sql-07, 13, 14 | | SQL in every analyst process; values copied from bi-ae |
| 1 | q/payments.js, t/payments.js | analyst | | | pay-01 to 08; interchange, four-party, reg-ii, authorization | no current target job asks about card network economics |
| 1 | q/design.js | data-ai, bi-ae, analyst | design-53 (all three roles) | | | take-homes in 6 of 30 AI reports and in the analyst and analytics engineer processes |
| 2 | scen/rank.js | data-ai | dai-rk-s01 | dai-rk-s02 | | live SQL in 6 of 11 data engineer and 11 of 26 analytics engineer reports; evals talk in 6 of 30 AI reports |
| 3 | t/python.js | data-ai | py-hash-lookup, py-counter, py-defaultdict, py-mutable-default, py-csv-dictreader, py-json-load, py-aware-datetime, pytest-parametrize, pandas-merge-validate, pandas-groupby-agg | py-deque, py-sort-stability, py-generator, py-groupby, py-late-binding, py-shallow-copy, py-try-else-finally, py-logging, pytest-fixture, pandas-nullable-int, pandas-copy-on-write, py-gil | | Python in 6 of 11 data engineer reports and 7 of 8 postings |
| 3 | t/streaming.js, t/bigdata.js | data-ai | batch-vs-streaming | spark-lazy-evaluation, spark-shuffle, spark-stage, spark-shuffle-partitions, adaptive-query-execution, spark-broadcast-join, spark-cache, dai-spark-coalesce, pandas-udf, structured-streaming, streaming-trigger, streaming-output-mode, stream-watermark, streaming-checkpoint, exactly-once-semantics, kafka-partition, kafka-offset-commit, kafka-consumer-group, kafka-consumer-lag, kafka-acks, idempotent-producer, event-time, flink-window, kinesis-shard, spark-data-skew | kraft, kafka-transactions, kafka-log-compaction, flink-savepoint | the Less stream tier of the data engineer sheet; Kafka and Flink operations Can skip |
| 3 | t/llm.js | data-ai | llm-token, context-window, system-prompt, structured-outputs, rag-chunking, hybrid-search, security-trimming, tool-use, agentic-loop, indirect-prompt-injection, human-approval, least-privilege-agent, llm-as-judge | prompt-caching, bm25, rrf, semantic-ranker, parallel-tool-calls, mcp, groundedness-evaluator, retrieval-evaluator, continuous-evaluation, agent-tracing, microsoft-foundry, foundry-agent-service, tpm-quota, keyless-auth | prompt-shields, foundry-guardrails, foundry-project, foundry-deployment-type | RAG in 8 of 11 target AI postings; agents in 9 of 13 AI design rounds; Azure product plumbing Can skip |
| 3 | t/aiml.js | data-ai | embedding, rag, fine-tuning, hallucination | temperature | | as t/llm.js |
| 3 | t/analytics.js | data-ai | | redshift-distribution-style, athena, parquet, driver-vs-executor | glue-crawler, iterator-age | |
| 3 | t/ops.js | data-ai | | azure-resource-manager, azure-management-group, azure-resource-group, azure-rbac, azure-policy, managed-identity, entra-service-principal, azure-key-vault, log-analytics-workspace, azure-action-group, azure-activity-log, arm-what-if | network-security-group, azure-private-endpoint, azure-service-endpoint, azure-resource-health, dai-availability-zone, azure-budget | the dai-ops section tiers |
| 3 | t/support.js, q/bigdata.js | data-ai | | blameless; bd-07 | | |
| 3 | q/delivery.js, q/analysis.js | analyst | | deliv-02, 04; dcc-an-02 | | follow their topic tiers |
| 3 | t/databases.js, t/vendors.js, t/delivery.js | analyst | sql-join, sql-null, acceptance-criteria | definition-of-done | | SQL in every analyst process; delivery items follow their topic tier |
| 3 | t/sql.js, t/cs.js, t/modeling.js, t/analysis.js | analyst | coalesce, left-join, group-by, having, window-function, row-number, cte; star; star-schema, fact-grain; xlookup, sumifs, pivot | sql-lag-lead; arr; slowly-changing-dimension | | SQL, Excel lookup and pivot, grain and STAR cards are More important: SQL in every analyst process, Excel for Hilton and Fairfax |
| 3 | scen/judge.js, scen/mc.js, scen/rank.js, scen/sql.js, scen/write.js | analyst | ana-j01, j02; ana-m02, m05; ana-r01; ana-q01, q02, q03, q05; ana-w02 | ana-j03; ana-m01, m03, m04; ana-r02; ana-q04, q06; ana-w01 | ana-m06 | follow their topic tiers |

### Tags added in study sheet rounds (45, all in site/data/paths.js)

| Family | Round | Added |
|---|---|---|
| data-analyst (7) | tech | pm-agile Less (product and technology analyst titles; Navy Federal posting 32243) |
| | panel (new) | stories, explain More; writing, excel, reconcile Less |
| | takehome | explain More (Capital One's data challenge is discussed on Power Day; Affirm slides 2 of 9) |
| analytics-eng (6) | test (new) | sql, tests More; code-data, reconcile, excel Less |
| | sql | code-read Less (finding errors in code; BaubleBar posting) |
| data-eng (4) | test (new) | sql, code-data, tests More; code-puzzle Less |
| bizops (1) | tech | pm-agile More (business analyst titles; OfferZen guide; ELLKAY posting) |
| ai-eng (15) | test (new) | tests, code-data More; code-puzzle, sql Less |
| | project (new) | project, design-defend, aieval More; stories, explain, limit Less |
| | tech | discovery Less (customer-facing AI titles, NICE); pm-agile Less (Micron asks for user stories) |
| | code | ai-tools More (ask first: Twilio and Navy Federal ban it, other employers build it in); api-fault Less (Handshake and Ramp reports) |
| | recruiter | rounds-ai More |
| swe (12) | test (new) | tests, code-puzzle More; code-data, sql Less |
| | code | api Less (3 of 30; Twilio messaging L2) |
| | existing (new) | code-read More; git, ai-tools, api-fault Less |
| | web | tcp, net-tools Less (More for Appian Customer Networking, packet capture) |
| | recruiter | rounds-ai More |

### Tags added on role pages (7)

| File | Topic or scenario type | Added | Evidence |
|---|---|---|---|
| roles/analyst.js | metrics (new topic) | Less important | Recidiviz, Onebrief, Hilton |
| roles/data-ai.js | reconcile (new topic) | More important | Coinbase, Woolpert, Elliott Davis |
| roles/data-ai.js | design, evals, livecoding, aitools (new topics) | Less important each | 82 data-ai quiz items had no topic on the page |
| roles/data-ai.js | scenario type script ("Write the Python") | More important | 23 Python exercises showed under a generic label with no tier |

### Tags changed (17)

| File | Item, round or topic | Old | New | Evidence |
|---|---|---|---|---|
| q/aitools.js | ait-10 (an agent must never show one customer another's orders), data-ai | Less | More | agents in 14 of 30 AI reports and 9 of 13 AI design rounds |
| paths.js | data-analyst test: tests | Less | More | 5 Capital One test accounts; Navy Federal names tests in postings |
| paths.js | data-analyst test: code-data | Less | More | Recidiviz live SQL and pandas; Affirm Python 4 of 9 |
| paths.js | data-analyst case: payments | Less | Can skip | no current target asks about card network economics |
| paths.js | data-analyst gov: from the case round to the new panel round | Less | More | Fairfax hiring overview |
| paths.js | analytics-eng sql: code-data | Less | More (for analytics engineer titles; Less for BI) | Python in 81% of analytics engineer postings; 7 of 26 reports |
| paths.js | data-eng sqlpy: code-read | Less | More | 6 of 8 postings name debugging; Coinbase repo-based debugging |
| paths.js | data-eng sqlpy: reconcile | Less | More | Coinbase reconciliation round; Woolpert and Elliott Davis |
| paths.js | data-eng tech: dbt | Less | More "if the posting names it: 6 of 8 do" | posting counts |
| paths.js | data-eng tech: stream | More | Less ("More important if the posting names Kafka, Spark or streaming: 3 of 8 do") | posting counts |
| paths.js | data-eng takehome: pipes | Less | More | take-home guides check reruns first |
| paths.js | data-eng takehome: code-data | Less | More | data engineer take-homes are Python and SQL builds |
| paths.js | ai-eng tech: aicost | More | Less (More for BJAK) | cost or latency in 2 of 30 reports |
| paths.js | ai-eng takehome: agents | Less | More | 2 of 6 take-homes were agent builds |
| paths.js | ai-eng final: project | Less (from the round's kind) | More | 17 of 30 reports |
| roles/analyst.js | topic case | Less | More (40 minutes, "Capital One, Affirm") | cases are 2 of 4 Power Day rounds in 4 accounts and in 4 of 9 Affirm accounts |
| roles/data-ai.js | topic llm | Less | More | RAG and agents each in 8 of 11 target AI postings |

Edits that are not counted as tags: the study times, who lines and one name on roles/analyst.js (stats 35 to 45 minutes, excel 20 to 30, credit 50 to 60 and renamed "Credit and fraud risk", ba 25 to 35, govdata 20 to 30; who lines for case, credit, payments, salesops, ba and govdata); reasons added in paths.js without a change of value (data-analyst credit; analytics-eng aidata; data-eng warehouse; bizops case pm-agile; ai-eng ml, aidata, code-puzzle, agents and design-blocks; swe code-puzzle and ai-tools); the new sure lines of five study sheets; the data analyst test round renamed "SQL, Excel or data test"; the ai-eng match pattern for "people engineer"; and the swe take-home text "Rare at this level: 1 of 30 reports". The business operations sheet keeps salesops More important on purpose, because it also covers sales and revenue operations titles; the analyst coverage note had proposed Less.

## Ease of study

Counted in the four study guide files on 2026-12-23 with a read-only script.

| Guide file | Sections | Sections with "In one minute" | Tagged parts (More, Less, Can skip) | "Say it in 60 seconds" answers | Key terms lines | More important parts missing either |
|---|---|---|---|---|---|---|
| site/data/guide/analyst.js | 12 | 12 | 37 (16, 15, 6) | 16 | 16 | none |
| site/data/guide/bi-ae.js | 8 | 8 (the section summary, shown as "In one minute") | 30 (15, 14, 1) | 17 | 17 | none |
| site/data/guide/data-ai.js | 9 | 9 | 60 (28, 28, 4) | 28 | 28 | none |
| site/data/guide/ai-rounds.js | 1 | 1 | 6 (5, 1, 0) | 5 | 6 | none |
| All four | 30 | 30 | 133 (64, 58, 11) | 66 | 67 | none |

- **Every More important part has both.** All 64 More important parts have a "Say it in 60 seconds" answer and a Key terms line, and every one of the 30 sections opens with an "In one minute" box. In guide/bi-ae.js, the sections ae-saas and ae-look each also have one 60-second answer, although all their parts are Less important (they keep the tiers of the BI interview guide, with the reason to move them up). In guide/ai-rounds.js, the Less important part How sure these counts are has a Key terms line and no 60-second answer.
- **Untagged blocks.** The "Check yourself" quizzes at the end of 10 analyst sections carry no tag, nor do the advice blocks "Some homework is broken on purpose" and "Weak answers" (ae-rec, ae-dash) and "How to say it" (ae-aid) in guide/bi-ae.js. They are practice and advice inside tagged sections, not study parts.
- **Length of the spoken answers.** 124 to 141 words in guide/analyst.js, 118 to 144 in guide/bi-ae.js, and 81 to 123 in guide/ai-rounds.js, as the logs record; the data and AI log gives no word counts. In guide/analyst.js and guide/bi-ae.js, answers about the owner's own work are marked as made-up examples to replace with a real story.
- **Long or unclear texts rewritten, as the change logs record.**
  - guide/analyst.js: every content heading has a tier and an Evidence line; ana-excel was split into three parts; ana-hiring was rewritten around The common core, Employer by employer (each with its source, read date and how sure), and Rules that differ by employer; the Quiz me counts were updated.
  - guide/bi-ae.js: each "In one minute" became a one-sheet of five or six labeled lines; each "Why this comes up" paragraph became an Evidence line (14 in all); LookML, DAX, MetricFlow, Unity Catalog, bullet chart and derived table are now explained where they appear; "A rate, with numbers" was folded into What you may add up.
  - guide/data-ai.js: the "In one minute" lists are shorter, terms are explained where they first appear, long paragraphs are split, each Common trap sits in the part it belongs to, and the quiz buttons no longer show question counts, which went stale as items were added.
  - guide/ai-rounds.js: every heading has a tier and an Evidence line that says how sure the count is.
- **Two problems remain** (see [Still open](#still-open)): in guide/bi-ae.js the Evidence and Key terms lines look like body text, because site/sections.js has no small or muted style for data blocks; and the analyst log counts 36 tagged parts (14 Less important) where the file now has 37 (15 Less important). The More important count, 16, is the same in both.

## Study these 10 topics first

All ten are More important in the rounds named. The counts come from the three coverage notes.

1. [SQL](../site/subject.html?id=sql). More important in the test and SQL rounds of the data analyst, analytics engineer and data engineer sheets (Less important for AI and software engineer jobs). SQL is in 8 of 8 saved analytics and data engineer postings and 43 of 46 analytics postings, live SQL comes first in 6 of 11 data engineer and 11 of 26 analytics engineer reports, and every analyst process except the public sector and Hilton has a SQL round or test.
2. [Practical code on messy data](../site/subject.html?id=code-data). More important in at least one test or coding round on each of the five study sheets of this family (data analyst, analytics engineer, data engineer, AI engineer, software engineer). Python is in 7 of 8 postings and 6 of 11 data engineer reports, Recidiviz runs live pandas, and practical coding is in 10 of 30 AI engineer and 17 of 30 software engineer II reports.
3. [Walk me through your project](../site/subject.html?id=project). More important in the project rounds of the analytics engineer and AI engineer sheets. It is the most common AI engineer round (17 of 30 reports), and vCluster prints a 45-minute deep dive.
4. [Business cases: why did this number move?](../site/subject.html?id=bizcase). More important in the case rounds. Cases are 2 of 4 Power Day rounds in 4 Capital One accounts and appear in 4 of 9 Affirm accounts; a case or KPI round is in 6 of 26 analytics engineer reports.
5. [Data modeling](../site/subject.html?id=model). More important in the analytics engineer SQL and tools rounds and the data engineer technical round. Modeling words are in 8 of 8 saved postings, modeling is in 7 of 26 analytics engineer reports, and Amazon data engineer accounts call it the main filter (Low).
6. [When two numbers disagree](../site/subject.html?id=reconcile). More important in the analytics engineer SQL, case and take-home rounds and the data engineer SQL and Python round. Reconciling is named in 13 of 46 analytics postings and in the Woolpert and Elliott Davis postings, and one Coinbase data engineer SQL round was a reconciliation (Low).
7. [Statistics and experiments](../site/subject.html?id=stats). More important in the data analyst technical and case rounds. Basic inference is 2 of 14 tasks in the assessment framework that Capital One candidates describe, statistics is named in 38% of 2,585 data analyst ads, and A/B tests are in the RVO Health, Affirm and Recidiviz postings.
8. [Agents that act, and their limits](../site/subject.html?id=agents). More important in the AI engineer technical, design and take-home rounds. Agents come up in 14 of 30 AI engineer reports, 9 of 13 AI design rounds and 8 of 11 target postings.
9. [Does the AI work? Test sets and graders](../site/subject.html?id=aieval). More important in the AI engineer project, technical, design and take-home rounds. Evals come up in 6 of 30 reports and 6 of 11 postings, and the Navy Federal and Twilio postings ask for evaluation datasets and harnesses.
10. [Assistants over documents (RAG)](../site/subject.html?id=rag). More important in the AI engineer technical and design rounds. RAG comes up in 7 of 30 reports and 8 of 11 postings.

Runners-up:

- [Online tests](../site/subject.html?id=tests): More important in every test round; an online test is in 13 of 30 software engineer II, 6 of 30 AI engineer and 3 of 11 data engineer reports, 5 Capital One accounts and 3 of 26 analytics engineer reports.
- [Take-home work and trial days](../site/subject.html?id=takehome): More important in the take-home rounds; 6 of 30 AI engineer reports (5 of 8 at AI startups), Capital One's data challenge (5 or more accounts) and Affirm (4 of 9), but 1 of 30 software engineer II reports.
- [Read and repair code you did not write](../site/subject.html?id=code-read): More important in the coding rounds of the data engineer, AI engineer and software engineer sheets; 6 of 8 postings name debugging, and debugging existing code is in 9 of 30 software engineer II and 4 of 30 AI engineer reports.
- [Metric definitions and SaaS numbers](../site/subject.html?id=metrics): More important in the analyst and analytics engineer case rounds; Recidiviz, Onebrief and Hilton name metrics, and ratios and breakdowns are 19 of 30 counted SQL questions.
- [dbt](../site/subject.html?id=dbt): More important in the analytics engineer tools round and the data engineer technical round when the posting names it; dbt is in 6 of 8 saved postings and 16 of 21 analytics engineer postings.
- [Algorithm puzzles and small functions](../site/subject.html?id=code-puzzle): for software engineer II jobs only, where it is More important in the test and coding rounds (puzzles in 14 of 30 reports, at medium level, never hard alone); Less important elsewhere (8 of 30 AI engineer reports, 3 of them at big tech).

Which ten to pick depends on the round: the study sheets on [the start page](../site/index.html) give the order for each round.

## Still open

Everything here comes from the "Needs the coordinator" lists that changes-coordinator.md does not record as done, the coverage ADD lines that no log records as done, and the gaps of the fact checks. Rows 14 and 30 also hold things found on the site while writing this note. "Owner" is the person whose job search this is.

| # | What is open | Where | What to do |
|---|---|---|---|
| 1 | The Palantir quotes behind lc-08, lc-10 and lc-12 were drawn on the page by a script, so no tool could read them; the answer logic was checked, the quotes were not | q/livecoding.js | Owner: open the three Palantir careers pages in a browser and compare the quotes |
| 2 | Unsure whether BigQuery wants WHERE, GROUP BY or HAVING next to QUALIFY; the current BigQuery page states no such rule, so the guide hedges with "add WHERE TRUE" | guide/data-ai.js dai-sql (Logical order of evaluation) | Settle it with a BigQuery run or a page that states the rule, then keep or drop the hedge |
| 3 | q/spark.js (35 items) has no data-ai role | site/data/q/spark.js | The question bank session for this family plans the role tags once this note exists |
| 4 | sef-s03 (one person written three ways), sef-s04 (two exports that don't fit together) and sef-s08 (compare two files larger than memory) fit data roles but carry only solutions and devops | scen/solution-rounds.js | The solutions session's file: add data-ai and bi-ae (coverage-ae-de.md proposes More for sef-s03 and sef-s04) |
| 5 | sup-s15 ("Get all pages, and wait when the API asks you to") fits AI engineers but has no data-ai | scen/script.js | The support session's file: add data-ai |
| 6 | Redirecting links: the classic Foundry quota page (key d_az_aoai), docs.python.org/3/library/exceptions.html, and docs.python.org/3/library/stdtypes.html | interview/support-sources.js line 154; q/scripts.js lines 1031 and 1432; q/livecoding.js lc-infra-01 and lc-infra-05 | The support session's items: use https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/quota and the /3/builtins/ pages |
| 7 | Old links in media.js: the 7 tips Capital One page (line 1082), the /office/ XLOOKUP and PivotTables pages (lines 1801 and 1807), the old Delta constraints page (line 1407); and the media lists for ana-pay, ana-credit and ana-behav lack the court opinion, the dataset page and the OPM deck | site/data/media.js | No owner named in the logs: replace and add the links given in [Sources replaced](#sources-replaced) |
| 8 | Cisco's RPO is still the fiscal 2022 figure, $31.5 billion | t/salesops.js line 93; media.js line 1145 (title and link) | The solutions session's files: use $46.7 billion at the end of fiscal 2026 and the fiscal 2026 results |
| 9 | ae-j03 still cites a training company's blog post | scen/bi-ae.js line 1250 | Replace it, as was done for ae-case-01 |
| 10 | Untagged cards: 40 analyst cards in t/salesops.js; in t/hiring.js, 20 cards for analyst and bi-ae and 17 for data-ai | t/salesops.js (the solutions session's file); t/hiring.js (shared) | Tag them by their topic tiers |
| 11 | The Evidence and Key terms lines in guide/bi-ae.js look like body text | site/sections.js | Add a small, muted block style for data blocks and a plain callout for "Say it in 60 seconds", as in support.js |
| 12 | Role data-ai serves the data engineer, AI engineer and software engineer sheets, so one item cannot be More important on one sheet and Less important on another | site/roles/data-ai.js, site/data/paths.js | Owner: decide whether to split the role. With it, decide whether the llm plan step moves to More important (the llm topic already is); moving it changes tierNotes.more, "About 5 hours 20 minutes" |
| 13 | The payments topic shows "Card network jobs only" instead of a Can skip label, because guide.html shows no label for a topic tier of skip | site/roles/analyst.js; site/guide.html | Add a label for skip, then set the topic tier to skip |
| 14 | The analyst study plan lags its topics: plan steps stats 35 and excel 20 minutes against topics of 45 and 30; the More important plan steps add up to 130 minutes while tierNotes says "About 3 hours 10 minutes", the total of the More important topics (190); found while writing this note, the plan step co ("Capital One: cases and payment networks") is still Less important though the case topic is now More, and the plan step fm still says "mortgage credit risk" | site/roles/analyst.js | Align the plan steps with the topics |
| 15 | Existing delivery items name no edition | q/delivery.js, t/delivery.js | Name the Scrum Guide November 2020 edition and the Kanban Guide 2025 edition, as the new items do |
| 16 | Format limits: check-data.js cannot mark a quiz item original (so ae-case-01 cites Capital One); a quiz item holds one source (dbt-08, ae-sql-02 and dai-sql-03 name a second page in the text); term cards have no source field (dbt-unit-test's source is the dbt v1.8 upgrade guide) | check-data.js; the quiz and term formats | Allow "basis": "original" on quiz items and a second source field |
| 17 | pd-09, pd-11, pd-12 and pd-13 keep their own subfolders of ~/practice, while the page's setup note names only ~/practice | scen/pandas.js | Left on purpose: each holds a test file, and in a shared folder `python3 -m unittest` would also run other items' tests (changes-coordinator.md) |
| 18 | ev-18, ev-19 and the cards recall-at-k and mean-reciprocal-rank are picked only by aieval | site/data/subjects.js | Add them to rag by id, then run `node tools/subject-picks.js` and `node check-data.js` |
| 19 | No card for "context rot" | t/llm.js | Add one; dai-code-s07 explains the idea without the term |
| 20 | Navy Federal's interview guidance page rendered only its title in the AI engineering check, so the "avoid AI tools" quote in ai-rnd rests on the analyst coverage check, which read it in the built-in browser; the coverage note's Micron line could say that the AI notice is in Micron's job postings | guide/ai-rounds.js; coverage-ai-eng.md | Recheck the page in a browser |
| 21 | Analyst ADD lines not done: a 70-minute online test mock in the shape of the assessment framework (More); a one-way video drill (Less); a written memo exercise for the public sector panel (More); a timed 30-minute Excel workbook (More for Hilton and Fairfax); presenting a take-home in 5 slides (More); SQL items for "within 7 days of signup" and a median with percentile_cont (Less); reading a logistic regression output (Less); a workforce metrics guide part (More for Hilton; only quiz items, cards and a Less topic exist) | coverage-analyst.md, section 3 | Not assigned. The other pandas drills of the ADD line (a ratio with the right denominator, merge with validate, an anti-join, missing against zero) exist as pd items for data-ai and bi-ae and could also be tagged for analyst |
| 22 | Analytics and data engineer ADD lines not done: a combined modeling exercise (design the tables, then SQL and Python on your own model; More for data engineers); a data engineer take-home practice (Less); a backfill exercise (the CDC exercise exists as ae-sql-s02); a conditional aggregation exercise; Snowflake QUALIFY dedupe, clustering cost and a SnowPro Core domain map (the official weights were not read); a short section and a judge exercise on AI rules for data roles (More; ai-rnd covers AI and software engineer loops only) | coverage-ae-de.md, section 3 | Not assigned |
| 23 | AI and software engineer ADD lines not done: AI design with streaming and fallbacks (Less); a timed puzzle set (the heap and breadth-first search items exist); three software engineer design prompts (Less; More for Twilio); an AI take-home brief (More for BJAK and vCluster); 6 classic ML items (Less; only ml-31 and two cards were added); no log records an update of the se guide's online test part, which named only AWS, Scale AI and Palantir tests | coverage-ai-eng.md, section 3 | Not assigned |
| 24 | Not reached by any check, data and AI: 118 items (dai-dbg-s01 to s04, dai-des-s01 to s04, dai-rk-s01; ait-02, 05, 08, 09, 11 and the cards ai-agent and log-redaction; 22 q/aiml.js items and 48 t/aiml.js cards; q/dsml.js ds-01, 02, 04 to 06, 08 to 11 and 23 t/dsml.js cards), plus the Bedrock error message quoted in t/llm.js context-window | facts-data-ai.md; changes-data-ai.md | A later fact check; most of them are Less important or Can skip for data-ai |
| 25 | Not reached, BI: statistics claims (topics:stats, ae-c02, ae-m01, bi-review symptoms[12]), interview/bi-scenarios.js, most of interview/bi-practice.js (4 entries checked), the Mandarin fields, Kimball claims in ae-m04 and ae-des-01, Stripe NRR in ae-cal-02, IRS cash and accrual, the SEC date in topics:saas, dbt staging names, custom schema names, graph operators, exposures and the dbt_utils list. The rounds material (q/birounds.js, t/birounds.js, ae-rnd, ae-how, and the walkthrough, live and take-home topics) was left out by design | facts-bi-ae.md | A later fact check |
| 26 | Not reached, analyst: Capital One's 10-K (sec.gov answered HTTP 403), the Eighth Circuit docket (so the mandate date is inferred), Power BI prices | facts-analyst.md; changes-analyst.md | Recheck the mandate before relying on the Regulation II date |
| 27 | Four pages refuse scripts but load in a browser: cs-06 (Wharton), ana-met-03 and ana-met-04 (BLS), ae-dash-06 (W3C) | the items named | Owner: open them in a browser once |
| 28 | Snowflake's own pages disagree on whether Gen2 is now the default warehouse generation; the site follows the Gen2 page, and the safe answer is "check the GENERATION of the warehouse you create" | interview/bi-topics-1.js topics:speed | Watch the Snowflake pages; no fix proposed |
| 29 | check-data.js problems in other sessions' files: the last data and AI run reported 2 (data/guide/changes.js is not listed in data/files.js; no subject for linux#kernel) | check-data.js | The sessions that own those files |
| 30 | Done on the site, but in no log of this check: behavioral.js now says the Navy Federal pages were read directly on 2026-12-23, and all 50 q/salesops.js items carry an analyst tag (the analyst log had asked for 20) | site/data/behavioral.js; site/data/q/salesops.js | Nothing; changed by another session |

### Where the logs or the sources disagree

- **Analyst guide parts:** the analyst log counts 36 tagged parts (16 More, 14 Less, 6 Can skip); the file has 37 (16, 15, 6).
- **PivotTable card:** facts-analyst.md places it in t/excel.js; it is in t/analysis.js, where the coordinator fixed it.
- **"Tags changed" against tags added:** the four worker logs call their 496 tag additions "tags changed"; none had a value for that role before.
- **Payments:** the analyst coverage note proposes Can skip for the topic; the role page keeps it Less important with "Card network jobs only" (row 13), while the case round of the data analyst sheet now has payments at Can skip.
- **Round designs:** the coordinator's new rounds differ in detail from the coverage proposals. Data engineer test: proposed More for code-puzzle and sql and Less for code-data and tests; set More for sql, code-data and tests and Less for code-puzzle. Analytics engineer timed task: proposed More for sql, reconcile and takehome; set More for sql and tests. AI engineer project round: proposed More for project, aieval, rag and agents; set More for project, design-defend and aieval. Software engineer existing code round: proposed More for code-read and ai-tools; set More for code-read only.
- **Kept against a proposal:** salesops stays More important on the business operations sheet, against the analyst coverage proposal of Less, because that sheet also covers sales and revenue operations titles; llm-15 was raised to More important against a proposed Less.
- **Vendor pages:** Power BI's refresh page says DirectQuery stops at 225 seconds, while the DirectQuery page says 4 minutes; a Fabric page still says Q&A retires in December 2026, while the Q&A page says February 2027; Tableau's order of operations text and its diagram disagree on top N; Azure gives the embedding limit as 8,191 tokens and OpenAI as 8,192; Snowflake's pages disagree on Gen2 (row 28). In each case the site follows the page about the feature itself.
- **check-data.js results** differ by run time, because other sessions were adding files: the analyst worker's last run had 1 problem, the BI worker's 14, the data and AI worker's 2, and the AI engineering worker's "No problems found". None of the problems was in this check's files.
- **Study time:** roles/analyst.js tierNotes says about 3 hours 10 minutes (the More important topics, 190 minutes) while its More important plan steps add up to 130 minutes (row 14).
- **60-second answers:** the data and AI log does not say how many existed before its rewrite, so its 28 may include some older ones.

<!-- NEXT -->

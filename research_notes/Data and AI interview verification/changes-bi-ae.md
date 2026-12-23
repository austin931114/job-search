# Changes to the BI and analytics engineer files, 2026-12-23

Worker: the BI, analytics engineering and SQL files. Input: `facts-bi-ae.md` and `coverage-ae-de.md` in this folder. Every SQL model answer added here was run on PostgreSQL 16, and on SQLite 3.54 where SQLite has the syntax (it has no MERGE); Snowflake-only syntax was checked against docs.snowflake.com. The scratch PostgreSQL server used for this has been stopped. Nothing was committed by hand: the repository's sync hook commits the files.

## Facts fixed

Format: file | item id | old claim | new claim | source URL

- q/dbt.js | dbt-09 (e, last sentence) | Contracts do not work on ephemeral or materialized view models, with no word on incremental or Python models | "Contracts work on table and view models, and on incremental models with `on_schema_change` set to `append_new_columns` or `fail`. They do not work on ephemeral, materialized view or Python models." | https://docs.getdbt.com/docs/mesh/govern/model-contracts
- t/dbt.js | dbt-contract (test) | Ephemeral and materialized view models cannot have contracts | "Ephemeral, materialized view and Python models cannot have contracts." (the file has no Mandarin fields for it) | https://docs.getdbt.com/docs/mesh/govern/model-contracts
- interview/bi-topics-2.js | topics:dbt deep[7] | The certification guide still covers dbt Core 1.11 | "The certification exam page lists dbt 1.11 as its supported version, and its newest study guide file is labeled 1.12, so the exam still tests dbt v1. [[dbt-exam dbt-exam-guide]]" | https://www.getdbt.com/certifications/analytics-engineer-certification-exam
- t/pipelines.js | dq-freshness (more) | `dbt freshness` given as the command, although it exists only in dbt v2 | "On dbt v1 releases, run `dbt source freshness`. In dbt v2, the docs recommend `dbt freshness`, which checks sources and models, and call `dbt source freshness` a legacy command that checks sources only." | https://docs.getdbt.com/reference/commands/freshness
- q/aidata.js | ae-aid-01 (e) | The assistant's totals were exactly double | Two totals came out exactly 2.00 times too high, and a third 1.94 times | https://docs.snowflake.com/en/developer-guide/cortex-ai-cookbook/mixed-grain-and-verified-queries
- t/aidata.js | mixed-grain (ex) | Same overstatement | "Two of the assistant's totals came out exactly 2.00 times too high." | same page
- guide/bi-ae.js | ae-aid, part "A total that was exactly double" | Same overstatement | "Two of the assistant's totals came out exactly 2.00 times too high, and \"nothing in the answers signals a problem\"." | same page
- interview/bi-topics-4.js | topics:ai deep[0] | Same overstatement | "Two of the assistant's totals came out exactly 2.00 times too high, and a third 1.94 times." | same page
- interview/bi-topics-4.js | topics:ai deep[5] | Q&A is retired in December 2026 | "Microsoft's Q&A page now says it goes away in February 2027, later than the December 2026 first announced. [[pbi-qna]]" | https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-intro
- t/sql.js | sql-qualify (more, ex) | Engine list without Amazon Redshift and DuckDB; the example had no table alias, so it fails on Redshift | Snowflake, BigQuery, Databricks SQL (Runtime 10.4 LTS and above), Amazon Redshift and DuckDB, not PostgreSQL (still missing in version 19) or SQLite; in Redshift give the table an alias; ex is now `SELECT * FROM raw r QUALIFY ...` | https://docs.aws.amazon.com/redshift/latest/dg/r_QUALIFY_clause.html
- scen/sql.js | dai-sql-s04 (notes) | `DISTINCT ON` is PostgreSQL only | "It is an extension to standard SQL that DuckDB also has, so check before you use it on another warehouse." | https://www.postgresql.org/docs/current/sql-select.html
- scen/sql.js | dai-sql-s06 (notes, checks[4], model) | Advised a ROWS frame so that tied events stay together, which is backwards | The default RANGE frame gives events in the same minute the same running total, so they land in the same session; ROWS needs a unique tiebreaker in both window ORDER BYs. The model's explicit ROWS frame was removed; re-run on SQLite and PostgreSQL, the expected rows are unchanged | https://www.postgresql.org/docs/current/sql-expressions.html
- t/sql.js | data-migration-validation (more) | Sample hash `md5(string_agg(id::text || email, ',' ORDER BY id))`, which drops every row with a NULL email | Uses `concat_ws('|', id, email)` and explains why `||` with NULL drops the row | https://www.postgresql.org/docs/current/functions-aggregate.html
- t/sql.js | explain (also[0].ex) | After an index is added, the plan shows Index Scan | Usually Index Scan or Bitmap Index Scan if few rows match; on a tiny table, or when many rows match, PostgreSQL may keep Seq Scan | https://www.postgresql.org/docs/current/using-explain.html
- interview/bi-topics-3.js | topics:powerbi more[2].rows[1][2] | DirectQuery timeout of 225 seconds, from the refresh page | "A query can return at most 1 million rows, and the service stops a query after 4 minutes [[pbi-dq]]" | https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about
- interview/bi-patterns.js | q-service-3 detail[0] | Test as role uses your own identity | Pick a real person under "Now viewing as"; Test as role does not work for a DirectQuery model with single sign-on, so sign in as a real Viewer | https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security
- interview/bi-topics-3.js | topics:service deep[2] | Formula.Firewall errors come from privacy levels | Two kinds: a query that reads a data source and also uses another query, and a query that combines sources whose privacy levels cannot be used together | https://learn.microsoft.com/en-us/power-query/data-privacy-firewall
- interview/bi-topics-3.js | topics:service deep[6] | SSRS as the current on-premises report server | "Starting with SQL Server 2025, Microsoft puts on-premises reporting under Power BI Report Server instead." | https://learn.microsoft.com/en-us/sql/reporting-services/create-deploy-and-manage-mobile-and-paginated-reports?view=sql-server-ver17
- interview/bi-patterns.js | q-tableau-2 (a, detail[0]) | Tableau applies the top N filter first | Top N and the city filter are applied at the same step, each on all the rows; the fix, a context filter, is unchanged | https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm
- interview/bi-topics-3.js | topics:tableau deep[0] (the UNSURE line) | "context filters, then sets, top N and FIXED, then dimension filters" | "context filters, then sets and `FIXED`, then dimension filters, which include top N filters (Tableau applies the two at the same step)", the safe wording that the facts file proposes, from the page text | https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm
- interview/bi-topics-1.js | topics:sql deep[2] (optional addition) | QUALIFY in Snowflake and DuckDB | Adds Amazon Redshift, with its table alias rule [[rs-qualify]] | https://docs.aws.amazon.com/redshift/latest/dg/r_QUALIFY_clause.html
- scen/bi-ae.js | ae-des-06 (checks[2], model point 3) | Removing repeated loads in staging given as dbt's rule | Marked as our advice, because dbt's staging guide does not list it | https://docs.getdbt.com/best-practices/how-we-structure/2-staging
- scen/bi-ae.js | ae-cal-03 parts[0].why | "The function around `event_date` stops BigQuery from skipping days" (true here, but reads as if every function does) | `format_date` stops it, because it is not on BigQuery's short list of functions that still let it skip partitions | https://docs.cloud.google.com/bigquery/docs/querying-partitioned-tables

Searched all my files for the old wording of every fix (contracts, `dbt freshness`, "exactly double", the Q&A date, QUALIFY lists, DISTINCT ON, ROWS frames, `||` hashes, Index Scan, 225 seconds, Test as role, Formula.Firewall, SSRS, top N order). The hits outside my files are under Needs the coordinator. research/32-bi-analytics-engineer-interviews-2026-12-22.md contains none of the corrected claims, so it has no correction note.

## Sources replaced

Format: file | item id | old URL | new URL

- interview/bi-sources.js | dbt-exam | https://www.getdbt.com/dbt-assets/certifications/dbt-certificate-study-guide-version-1-12 (a 79 MB PDF) | https://www.getdbt.com/certifications/analytics-engineer-certification-exam; the PDF stays as the new key dbt-exam-guide
- interview/bi-sources.js | dbt-versions | https://docs.getdbt.com/docs/dbt-versions/core | https://docs.getdbt.com/docs/dbt-versions
- interview/bi-sources.js | dbt-fresh | https://docs.getdbt.com/reference/resource-properties/freshness | https://docs.getdbt.com/reference/resource-configs/freshness
- q/pipelines.js | pipe-13 (s) | https://docs.getdbt.com/reference/resource-properties/freshness | https://docs.getdbt.com/reference/resource-configs/freshness
- interview/bi-sources.js | fab-agent, used by topics:ai deep[5] | https://learn.microsoft.com/en-us/fabric/data-science/semantic-model-best-practices (now redirects to another page) | removed; new key pbi-qna, https://learn.microsoft.com/en-us/power-bi/natural-language/q-and-a-intro
- interview/bi-sources.js | dbx-metric | https://docs.databricks.com/aws/en/metric-views/ | https://docs.databricks.com/aws/en/uc-semantics/metric-views
- guide/bi-ae.js | ae-met sources[5] | https://docs.databricks.com/aws/en/metric-views/ | https://docs.databricks.com/aws/en/uc-semantics/metric-views
- interview/bi-sources.js | new key pbi-dq, used by topics:powerbi more[2] in place of pbi-refresh | (pbi-refresh) | https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about
- interview/bi-sources.js | new key lk-pkerror, added to topics:looker s | none | https://docs.cloud.google.com/looker/docs/best-practices/error-non-unique-primary-key-computing-sum
- interview/bi-sources.js | new key rs-qualify, used by topics:sql deep[2] | none | https://docs.aws.amazon.com/redshift/latest/dg/r_QUALIFY_clause.html
- interview/bi-sources.js | xl-xlookup, xl-vlookup, xl-sumifs | https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929 and the matching VLOOKUP and SUMIFS pages | https://support.microsoft.com/en-us/excel/functions/xlookup-function, .../vlookup-function, .../sumifs-function
- scen/bi-ae.js | ae-cal-03 (src) | https://cloud.google.com/bigquery/docs/best-practices-costs | https://docs.cloud.google.com/bigquery/docs/querying-partitioned-tables
- interview/bi-sources.js | bq-cost, bq-part, bq-clust, bq-compute, bq-prune (tidy-up) | https://cloud.google.com/bigquery/docs/... | https://docs.cloud.google.com/bigquery/docs/... (same paths)
- q/cloud.js | ae-cloud-02 (s, tidy-up) | https://cloud.google.com/bigquery/docs/best-practices-costs | https://docs.cloud.google.com/bigquery/docs/best-practices-costs
- q/pipelines.js | pipe-15 (s, tidy-up) | https://docs.delta.io/latest/delta-constraints.html | https://docs.delta.io/delta-constraints/
- q/modeling.js | mod-02, mod-03, mod-05, mod-06, mod-08, mod-09, mod-11, mod-12, mod-13 (s, tidy-up) | Kimball technique URLs without the trailing slash | the same URLs with the trailing slash (all 9 answered 200)
- q/dbt.js | dbt-08 (e) | the unit-tests page no longer says unit tests came in v1.8 | s kept; the explanation now names dbt's v1.8 upgrade guide, https://docs.getdbt.com/docs/dbt-versions/dbt-upgrade/upgrading-to-v1.8
- q/sql.js | ae-sql-02 (e) | no dbt source for the `unique` test sentence | s kept; the explanation now names dbt's data tests page, https://docs.getdbt.com/docs/build/data-tests
- q/sql.js | dai-sql-03 (e) | no source for the Snowflake LAST_VALUE sentence | s kept; the explanation now names Snowflake's LAST_VALUE page, https://docs.snowflake.com/en/sql-reference/functions/last_value
- q/aidata.js and t/aidata.js | ae-aid-03 (e), ae-aid-08 (e), verified-query (test) | weak support, same URLs | URLs kept; the parts that the Snowflake pages do not back are marked "(our advice)"
- interview/bi-sources.js | checked date | 2026-12-22 | 2026-12-23

## Items added

Format: file | id | topic | roles and imp | one-line description | source URL

- scen/sql.js | ae-sql-s01 | sql, modeling | bi-ae more, data-ai more, analyst less | Credit each deal to the owner on the day it closed, from an SCD type 2 table (half-open ranges, open end, Unassigned) | https://docs.getdbt.com/docs/build/snapshots
- scen/sql.js | ae-sql-s02 | sql, pipelines | data-ai more, bi-ae less | Apply a change feed with MERGE when a key repeats (keep the newest change, guard on the timestamp, DELETE, UPDATE and INSERT clauses) | https://docs.snowflake.com/en/sql-reference/sql/merge
- scen/sql.js | ae-sql-s03 | sql | analyst more, bi-ae more, data-ai more | A signup funnel in one query (one row per user with step flags, then rates with NULLIF) | https://www.postgresql.org/docs/current/functions-conditional.html
- scen/sql.js | ae-sql-s04 | sql | bi-ae less, data-ai less, analyst less | Turn daily device status into periods (gaps and islands, and what a missing day does) | https://www.postgresql.org/docs/current/functions-window.html
- scen/sql.js | ae-sql-s05 | sql | analyst more, bi-ae more, data-ai less | Signups per plan for every day, with zeros (a date spine, with the SQLite and Snowflake versions) | https://www.postgresql.org/docs/current/functions-srf.html
- scen/sql.js | ae-sql-s06 | sql | analyst more, bi-ae more, data-ai more | Spend and conversions per campaign without double counting (total each child table before the join) | https://www.postgresql.org/docs/current/queries-table-expressions.html
- q/sql.js | ae-sql-05 | sql | analyst more, bi-ae more, data-ai more | A total of amount plus fee is too low, because a NULL fee makes the sum skip the row | https://www.postgresql.org/docs/current/sql-expressions.html
- q/sql.js | ae-sql-06 | sql | analyst more, bi-ae more, data-ai less | March revenue misses the last day, because BETWEEN with a date stops at midnight on a timestamp | https://www.postgresql.org/docs/current/functions-comparison.html
- q/sql.js | ae-sql-07 | sql | analyst more, bi-ae more, data-ai more | Revenue by region is too low, because an inner join drops orders with an unknown or missing region | https://www.postgresql.org/docs/current/queries-table-expressions.html
- q/cloud.js | snow-01 | cloud | data-ai more, bi-ae less | MERGE with two source rows for one target row fails by default (ERROR_ON_NONDETERMINISTIC_MERGE) | https://docs.snowflake.com/en/sql-reference/sql/merge
- q/cloud.js | snow-02 | cloud | data-ai more, bi-ae less | A COPY INTO rerun skips loaded files; FORCE = TRUE loads them again and duplicates rows | https://docs.snowflake.com/en/sql-reference/sql/copy-into-table
- q/cloud.js | snow-03 | cloud | data-ai more, bi-ae less | LATERAL FLATTEN drops an order with an empty array unless OUTER => TRUE | https://docs.snowflake.com/en/sql-reference/functions/flatten
- q/cloud.js | snow-04 | cloud | data-ai more, bi-ae skip | A standard stream shows one update as a DELETE row and an INSERT row | https://docs.snowflake.com/en/user-guide/streams-intro
- q/cloud.js | snow-05 | cloud | data-ai less, bi-ae skip | A stream goes stale when nothing reads it within the retention period and its 14-day extension | https://docs.snowflake.com/en/user-guide/streams-intro
- q/cloud.js | snow-06 | cloud | data-ai more, bi-ae less | 30 short resumes a day cost about 0.5 credits, because of the 60-second minimum | https://docs.snowflake.com/en/user-guide/cost-understanding-compute
- q/cloud.js | snow-07 | cloud | data-ai more, bi-ae less | Reading a table needs USAGE on the database and schema; ON ALL covers only existing tables, ON FUTURE the new ones | https://docs.snowflake.com/en/user-guide/security-access-control-overview
- q/cloud.js | snow-08 | cloud | data-ai less, bi-ae skip | Snowpipe skips a fixed file uploaded again under the same name | https://docs.snowflake.com/en/user-guide/data-load-snowpipe-intro
- q/cloud.js | snow-09 | cloud | data-ai less, bi-ae skip | A new task has no runs, because a task starts suspended until ALTER TASK ... RESUME | https://docs.snowflake.com/en/user-guide/tasks-intro
- t/cloud.js | snowflake-nondeterministic-merge (term) | cloud | data-ai more, bi-ae less | Several source rows matching one target row | https://docs.snowflake.com/en/sql-reference/sql/merge
- t/cloud.js | snowflake-load-metadata (term) | cloud | data-ai more, bi-ae less | COPY INTO's record of loaded files, 64 days, FORCE and LOAD_UNCERTAIN_FILES | https://docs.snowflake.com/en/sql-reference/sql/copy-into-table
- t/cloud.js | snowflake-task (term) | cloud | data-ai less, bi-ae skip | Scheduled SQL inside Snowflake; starts suspended; WHEN skips empty runs | https://docs.snowflake.com/en/user-guide/tasks-intro
- t/cloud.js | snowflake-future-grant (term) | cloud | data-ai more, bi-ae less | Grants on objects created later; the schema's future grants win over the database's | https://docs.snowflake.com/en/user-guide/security-access-control-overview
- t/cloud.js | snowflake-access-control (term) | cloud | data-ai more, bi-ae less | Roles, the role hierarchy, the system roles, and SELECT plus USAGE | https://docs.snowflake.com/en/user-guide/security-access-control-overview

The Snowflake items cover only what the Bold Orange style postings name (Snowpipe, Streams and Tasks, roles and grants, cost tuning). None covers dynamic tables, which no target posting names. Not added: more "wrong total" questions beyond the three above, because sql-02, sql-06, sql-09, dai-sql-08, dai-sql-09 and the debugging exercises in scen/bi-ae.js already practice COUNT(*) after a LEFT JOIN, NOT IN with NULL, integer division, a WHERE filter that undoes a LEFT JOIN, and fan-out.

## Tags changed

Format: file | item id | role | old | new | evidence. All are data-ai tags on items that had none; no bi-ae tag changed, and no imp in an interview guide file changed. 142 copy the item's bi-ae tag, 69 were judged item by item, and 17 come from the reconcile line of coverage-ae-de.md. The new items above carry their own tags.

- q/dbt.js | dbt-01 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/dbt.js | dbt-02 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/dbt.js | dbt-03 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/dbt.js | dbt-04 | data-ai | none | skip | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/dbt.js | dbt-05 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/dbt.js | dbt-06 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/dbt.js | dbt-07 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/dbt.js | dbt-08 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/dbt.js | dbt-09 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/dbt.js | dbt-10 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/dbt.js | dbt-11 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/dbt.js | dbt-12 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/dbt.js | dbt-13 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/dbt.js | dbt-14 | data-ai | none | skip | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-model | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-ref | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-source | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-dag | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-staging-layer | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-materialization | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-ephemeral | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-incremental-model | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-unique-key | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-incremental-strategy | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-microbatch | data-ai | none | skip | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-full-refresh | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-on-schema-change | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-data-test | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-unit-test | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-contract | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-snapshot | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-hard-deletes | data-ai | none | skip | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-build | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-graph-operators | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-slim-ci | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-jinja-macro | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/dbt.js | dbt-versions | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/modeling.js | mod-01 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/modeling.js | mod-02 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/modeling.js | mod-03 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/modeling.js | mod-04 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/modeling.js | mod-05 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/modeling.js | mod-06 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/modeling.js | mod-07 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/modeling.js | mod-08 | data-ai | none | skip | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/modeling.js | mod-09 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/modeling.js | mod-10 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/modeling.js | mod-11 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/modeling.js | mod-12 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/modeling.js | mod-13 | data-ai | none | skip | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/modeling.js | mod-14 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | star-schema | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | dimensional-four-step | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | fact-grain | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | transaction-fact-table | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | periodic-snapshot-fact | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | accumulating-snapshot-fact | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | factless-fact-table | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | additive-fact | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | semi-additive-fact | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | non-additive-fact | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | surrogate-key | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | natural-key | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | date-dimension | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | degenerate-dimension | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | junk-dimension | data-ai | none | skip | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | role-playing-dimension | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | conformed-dimension | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | bus-matrix | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | snowflake-dimension | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | bridge-table | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | slowly-changing-dimension | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | scd-type-2 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | late-arriving-fact | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/modeling.js | snapshot-type-2-columns | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/pipelines.js | pipe-01 | data-ai | none | more | Reruns that do not duplicate rows; data engineer take-home guides check reruns first (coverage-ae-de). Same as its bi-ae tag
- q/pipelines.js | pipe-02 | data-ai | none | less | Backfills that use the run date instead of the clock; same as its bi-ae tag
- q/pipelines.js | pipe-03 | data-ai | none | skip | coverage-ae-de: Can skip, Airflow 3 version details; Airflow is named by 3 of 8 target postings, each time as one option
- q/pipelines.js | pipe-04 | data-ai | none | less | coverage-ae-de: Less, Airflow and Databricks specifics
- q/pipelines.js | pipe-05 | data-ai | none | less | coverage-ae-de: Less, Airflow and Databricks specifics
- q/pipelines.js | pipe-06 | data-ai | none | less | coverage-ae-de: Less, Airflow and Databricks specifics
- q/pipelines.js | pipe-07 | data-ai | none | less | coverage-ae-de: Less, Airflow and Databricks specifics
- q/pipelines.js | pipe-08 | data-ai | none | less | coverage-ae-de: Less, Airflow and Databricks specifics
- q/pipelines.js | pipe-09 | data-ai | none | skip | coverage-ae-de: Can skip, Airflow 3 version details; Airflow is named by 3 of 8 target postings, each time as one option
- q/pipelines.js | pipe-10 | data-ai | none | less | dbt configuration detail; same as its bi-ae tag
- q/pipelines.js | pipe-11 | data-ai | none | less | dbt configuration detail; same as its bi-ae tag
- q/pipelines.js | pipe-12 | data-ai | none | more | A check that catches a silent failure; same as its bi-ae tag
- q/pipelines.js | pipe-13 | data-ai | none | more | Source freshness, a check that catches a silent failure; same as its bi-ae tag
- q/pipelines.js | pipe-14 | data-ai | none | less | coverage-ae-de: Less, Airflow and Databricks specifics
- q/pipelines.js | pipe-15 | data-ai | none | less | coverage-ae-de: Less, Airflow and Databricks specifics
- t/pipelines.js | airflow-dag | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/pipelines.js | airflow-sensor | data-ai | none | less | Airflow is named by 3 of 8 target postings, each time as one option (coverage-ae-de)
- t/pipelines.js | airflow-deferrable | data-ai | none | less | Airflow is named by 3 of 8 target postings, each time as one option (coverage-ae-de)
- t/pipelines.js | airflow-data-interval | data-ai | none | less | Airflow is named by 3 of 8 target postings, each time as one option (coverage-ae-de)
- t/pipelines.js | airflow-timetable | data-ai | none | skip | Airflow version detail, like pipe-03 and pipe-09
- t/pipelines.js | airflow-catchup | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/pipelines.js | airflow-backfill | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/pipelines.js | airflow-depends-on-past | data-ai | none | less | Airflow is named by 3 of 8 target postings, each time as one option (coverage-ae-de)
- t/pipelines.js | airflow-trigger-rule | data-ai | none | less | Airflow is named by 3 of 8 target postings, each time as one option (coverage-ae-de)
- t/pipelines.js | airflow-xcom | data-ai | none | less | Airflow is named by 3 of 8 target postings, each time as one option (coverage-ae-de)
- t/pipelines.js | airflow-pool | data-ai | none | less | Airflow is named by 3 of 8 target postings, each time as one option (coverage-ae-de)
- t/pipelines.js | airflow-asset | data-ai | none | less | Airflow is named by 3 of 8 target postings, each time as one option (coverage-ae-de)
- t/pipelines.js | airflow-task-mapping | data-ai | none | less | Airflow is named by 3 of 8 target postings, each time as one option (coverage-ae-de)
- t/pipelines.js | airflow-deadline-alert | data-ai | none | skip | Airflow 3 detail, like pipe-03 and pipe-09
- t/pipelines.js | pipe-idempotency | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/pipelines.js | pipe-high-watermark | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/pipelines.js | pipe-elt | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/pipelines.js | pipe-cdc | data-ai | none | more | Change feeds: Bold Orange names Streams and Tasks, and snow-01 and ae-sql-s02 practice applying one with MERGE
- t/pipelines.js | pipe-schema-evolution | data-ai | none | less | One detail of loading; no target posting names it
- t/pipelines.js | pipe-openlineage | data-ai | none | skip | OpenLineage is in 0 of 122 saved postings
- t/pipelines.js | dq-checks | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/pipelines.js | dq-severity | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/pipelines.js | dq-freshness | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/pipelines.js | dq-write-audit-publish | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/pipelines.js | dq-expectations | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/pipelines.js | dq-delta-constraint | data-ai | none | less | Delta Lake specifics: Delta Lake is in 0 of 122 saved postings, and only FreeWheel puts Databricks first
- q/sql.js | sql-07 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/sql.js | dai-sql-01 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/sql.js | dai-sql-03 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/sql.js | sql-04 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/sql.js | dai-sql-05 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/sql.js | sql-06 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/sql.js | dai-sql-07 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/sql.js | dai-sql-08 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/sql.js | dai-sql-09 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/sql.js | dai-sql-10 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/sql.js | dai-sql-11 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/sql.js | sql-12 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/sql.js | dai-sql-13 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/sql.js | dai-sql-14 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/sql.js | dai-sql-15 | data-ai | none | skip | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/sql.js | sql-16 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/sql.js | sql-17 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/sql.js | sql-18 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | left-join | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | count-star | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | having | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | window-function | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | row-number | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | union-all | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | sql-partition-by | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | sql-window-frame | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | sql-rows-frame | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | sql-range-frame | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | sql-rank | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | dense-rank | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | sql-ntile | data-ai | none | skip | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | sql-lag-lead | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | sql-last-value | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | sql-qualify | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | sql-logical-order | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | sql-anti-join | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | sql-semi-join | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | join-fan-out | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | three-valued-logic | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | sql-coalesce | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | sql-null-ordering | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | conditional-aggregation | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | gaps-and-islands | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/sql.js | sql-recursive-cte | data-ai | none | skip | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- q/reconcile.js | ae-rec-01 | data-ai | none (role data-ai added) | more | coverage-ae-de: add data-ai, More; a Coinbase data engineer SQL round was a reconciliation, and the Woolpert and Elliott Davis postings name reconciling
- q/reconcile.js | ae-rec-02 | data-ai | none (role data-ai added) | more | coverage-ae-de: add data-ai, More; a Coinbase data engineer SQL round was a reconciliation, and the Woolpert and Elliott Davis postings name reconciling
- q/reconcile.js | ae-rec-03 | data-ai | none (role data-ai added) | more | coverage-ae-de: add data-ai, More; a Coinbase data engineer SQL round was a reconciliation, and the Woolpert and Elliott Davis postings name reconciling
- q/reconcile.js | ae-rec-04 | data-ai | none (role data-ai added) | more | coverage-ae-de: add data-ai, More; a Coinbase data engineer SQL round was a reconciliation, and the Woolpert and Elliott Davis postings name reconciling
- q/reconcile.js | ae-rec-05 | data-ai | none (role data-ai added) | more | coverage-ae-de: add data-ai, More; a Coinbase data engineer SQL round was a reconciliation, and the Woolpert and Elliott Davis postings name reconciling
- q/reconcile.js | ae-rec-06 | data-ai | none (role data-ai added) | more | coverage-ae-de: add data-ai, More; a Coinbase data engineer SQL round was a reconciliation, and the Woolpert and Elliott Davis postings name reconciling
- q/reconcile.js | ae-rec-07 | data-ai | none (role data-ai added) | more | coverage-ae-de: add data-ai, More; a Coinbase data engineer SQL round was a reconciliation, and the Woolpert and Elliott Davis postings name reconciling
- q/reconcile.js | ae-rec-08 | data-ai | none (role data-ai added) | more | coverage-ae-de: add data-ai, More; a Coinbase data engineer SQL round was a reconciliation, and the Woolpert and Elliott Davis postings name reconciling
- q/reconcile.js | ae-rec-09 | data-ai | none (role data-ai added) | more | coverage-ae-de: add data-ai, More; a Coinbase data engineer SQL round was a reconciliation, and the Woolpert and Elliott Davis postings name reconciling
- q/reconcile.js | ae-rec-10 | data-ai | none (role data-ai added) | more | coverage-ae-de: add data-ai, More; a Coinbase data engineer SQL round was a reconciliation, and the Woolpert and Elliott Davis postings name reconciling
- t/reconcile.js | system-of-record | data-ai | none (role data-ai added) | more | coverage-ae-de: add data-ai, More; a Coinbase data engineer SQL round was a reconciliation, and the Woolpert and Elliott Davis postings name reconciling
- t/reconcile.js | reconciliation | data-ai | none (role data-ai added) | more | coverage-ae-de: add data-ai, More; a Coinbase data engineer SQL round was a reconciliation, and the Woolpert and Elliott Davis postings name reconciling
- t/reconcile.js | cut-off-rule | data-ai | none (role data-ai added) | more | coverage-ae-de: add data-ai, More; a Coinbase data engineer SQL round was a reconciliation, and the Woolpert and Elliott Davis postings name reconciling
- t/reconcile.js | gross-net-amount | data-ai | none (role data-ai added) | more | coverage-ae-de: add data-ai, More; a Coinbase data engineer SQL round was a reconciliation, and the Woolpert and Elliott Davis postings name reconciling
- t/reconcile.js | as-reported-restated | data-ai | none (role data-ai added) | more | coverage-ae-de: add data-ai, More; a Coinbase data engineer SQL round was a reconciliation, and the Woolpert and Elliott Davis postings name reconciling
- t/reconcile.js | variance-bridge | data-ai | none (role data-ai added) | more | coverage-ae-de: add data-ai, More; a Coinbase data engineer SQL round was a reconciliation, and the Woolpert and Elliott Davis postings name reconciling
- t/reconcile.js | reconcile-tolerance | data-ai | none (role data-ai added) | more | coverage-ae-de: add data-ai, More; a Coinbase data engineer SQL round was a reconciliation, and the Woolpert and Elliott Davis postings name reconciling
- q/cloud.js | cloud-01 | data-ai | none | more | coverage-ae-de: cloud-01 to cloud-05 More; Snowflake is in 6 of 8 target postings
- q/cloud.js | cloud-02 | data-ai | none | more | coverage-ae-de: cloud-01 to cloud-05 More; Snowflake is in 6 of 8 target postings
- q/cloud.js | cloud-03 | data-ai | none | more | coverage-ae-de: cloud-01 to cloud-05 More; Snowflake is in 6 of 8 target postings
- q/cloud.js | cloud-04 | data-ai | none | more | coverage-ae-de: cloud-01 to cloud-05 More; Snowflake is in 6 of 8 target postings
- q/cloud.js | cloud-05 | data-ai | none | more | coverage-ae-de: cloud-01 to cloud-05 More; Snowflake is in 6 of 8 target postings
- q/cloud.js | cloud-06 | data-ai | none | less | Delta Lake and Databricks specifics: Delta Lake is in 0 of 122 saved postings, and only FreeWheel puts Databricks first
- q/cloud.js | cloud-07 | data-ai | none | less | Delta Lake and Databricks specifics: Delta Lake is in 0 of 122 saved postings, and only FreeWheel puts Databricks first
- q/cloud.js | cloud-08 | data-ai | none | less | Delta Lake and Databricks specifics: Delta Lake is in 0 of 122 saved postings, and only FreeWheel puts Databricks first
- q/cloud.js | cloud-09 | data-ai | none | less | Delta Lake and Databricks specifics: Delta Lake is in 0 of 122 saved postings, and only FreeWheel puts Databricks first
- q/cloud.js | cloud-10 | data-ai | none | less | Delta Lake and Databricks specifics: Delta Lake is in 0 of 122 saved postings, and only FreeWheel puts Databricks first
- q/cloud.js | cloud-11 | data-ai | none | less | Avro is in 0 and Parquet in 1 of 122 saved postings
- q/cloud.js | cloud-12 | data-ai | none | less | Athena is in 1 of 122 saved postings
- q/cloud.js | cloud-13 | data-ai | none | less | Athena is in 1 of 122 saved postings
- q/cloud.js | cloud-14 | data-ai | none | less | Glue is in 2 of 122 saved postings
- q/cloud.js | cloud-15 | data-ai | none | less | BigQuery is in 7 of 122 saved postings; same as its bi-ae tag
- q/cloud.js | cloud-16 | data-ai | none | skip | ADLS is in 1 of 122 saved postings
- t/cloud.js | snowflake-virtual-warehouse | data-ai | none | more | Set to More, not the copied bi-ae Less, to match cloud-01 and cloud-02 (data-ai More); Snowflake is in 6 of 8 target postings
- t/cloud.js | snowflake-multi-cluster-warehouse | data-ai | none | more | Snowflake is in 6 of 8 target postings, and Bold Orange asks for cost tuning; cloud-01 is More
- t/cloud.js | snowflake-micro-partition | data-ai | none | more | Set to More, not the copied bi-ae Less, to match cloud-04 (data-ai More); Snowflake is in 6 of 8 target postings
- t/cloud.js | snowflake-clustering-key | data-ai | none | more | Set to More, not the copied bi-ae Less, to match cloud-04 (data-ai More); Snowflake is in 6 of 8 target postings
- t/cloud.js | snowflake-time-travel | data-ai | none | more | Snowflake is in 6 of 8 target postings; cloud-03 is More
- t/cloud.js | snowflake-zero-copy-clone | data-ai | none | less | A Snowflake detail that no target posting names
- t/cloud.js | snowflake-result-cache | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/cloud.js | snowflake-stream | data-ai | none | more | Bold Orange names Streams and Tasks; cloud-05 is More
- t/cloud.js | snowflake-dynamic-table | data-ai | none | less | No target posting names dynamic tables
- t/cloud.js | snowpipe | data-ai | none | less | Snowpipe is in 1 of 122 saved postings (Bold Orange)
- t/cloud.js | snowflake-flatten | data-ai | none | more | Semi-structured JSON is in 3 of 8 target postings
- t/cloud.js | delta-lake | data-ai | none | less | Databricks specifics: Delta Lake is in 0 of 122 saved postings, and only FreeWheel puts Databricks first
- t/cloud.js | delta-transaction-log | data-ai | none | less | Databricks specifics: Delta Lake is in 0 of 122 saved postings, and only FreeWheel puts Databricks first
- t/cloud.js | delta-vacuum | data-ai | none | less | Databricks specifics: Delta Lake is in 0 of 122 saved postings, and only FreeWheel puts Databricks first
- t/cloud.js | delta-optimize | data-ai | none | less | Databricks specifics: Delta Lake is in 0 of 122 saved postings, and only FreeWheel puts Databricks first
- t/cloud.js | delta-merge | data-ai | none | less | Databricks specifics: Delta Lake is in 0 of 122 saved postings, and only FreeWheel puts Databricks first
- t/cloud.js | delta-schema-evolution | data-ai | none | less | Databricks specifics: Delta Lake is in 0 of 122 saved postings, and only FreeWheel puts Databricks first
- t/cloud.js | liquid-clustering | data-ai | none | less | Databricks specifics: Delta Lake is in 0 of 122 saved postings, and only FreeWheel puts Databricks first
- t/cloud.js | medallion-architecture | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/cloud.js | unity-catalog | data-ai | none | less | Databricks specifics: Delta Lake is in 0 of 122 saved postings, and only FreeWheel puts Databricks first
- t/cloud.js | auto-loader | data-ai | none | less | Databricks specifics: Delta Lake is in 0 of 122 saved postings, and only FreeWheel puts Databricks first
- t/cloud.js | lakeflow-pipelines | data-ai | none | less | Databricks specifics: Delta Lake is in 0 of 122 saved postings, and only FreeWheel puts Databricks first
- t/cloud.js | apache-iceberg | data-ai | none | less | Iceberg is in 1 of 122 saved postings
- t/cloud.js | avro | data-ai | none | less | Avro is in 0 of 122 saved postings; Less rather than Can skip because 3 of 8 target postings name streaming
- t/cloud.js | adls-hierarchical-namespace | data-ai | none | skip | ADLS is in 1 of 122 saved postings
- t/cloud.js | microsoft-fabric | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/cloud.js | bigquery-partitioned-table | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- t/cloud.js | bigquery-clustered-table | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- scen/sql.js | dai-sql-s01 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- scen/sql.js | dai-sql-s02 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- scen/sql.js | dai-sql-s03 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- scen/sql.js | dai-sql-s04 | data-ai | none | more | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- scen/sql.js | dai-sql-s05 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- scen/sql.js | dai-sql-s06 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one
- scen/sql.js | dai-sql-s07 | data-ai | none | less | Copied its bi-ae tag, as coverage-ae-de proposes for items that have one

## Guide changes

All in site/data/guide/bi-ae.js. That file draws its sections from data blocks, not from html strings as in support.js, so the support.js pattern was carried over with the blocks that sections.js can draw: a `tier` on each heading (it shows the More important, Less important or Can skip tag), the section's `summary` (shown as "In one minute"), a tip callout headed "Say it in 60 seconds", and paragraphs that start with **Evidence:** and **Key terms:**. Each "Why this comes up" paragraph became the Evidence line of the first part. The spoken answers are 118 to 144 words, and the four about the owner's own work are marked "(A made-up example: tell your own.)".

- ae-rnd | "In one minute" rewritten as a one-sheet with six labeled lines; tiers on 8 parts (5 More, 3 Less); 5 Evidence lines; 5 spoken answers (a live SQL question, a take-home walkthrough, how you use AI tools, a stakeholder request, one project) with 5 Key terms lines
- ae-how | one-sheet with five labeled lines; tiers on 2 parts (1 More, 1 Less); spoken answer: questions to ask the recruiter about the technical round, with Key terms
- ae-rec | one-sheet with five labeled lines; "Why this comes up" moved into an Evidence line; tiers on 4 parts (all More); 4 spoken answers (first steps, causes of a higher total, the comparison query, the bridge an hour before the meeting) with Key terms
- ae-met | one-sheet with five labeled lines; tiers on 3 parts (2 More, 1 Less); "A rate, with numbers" folded into the part "What you may add up"; table cells now explain LookML, DAX, MetricFlow and Unity Catalog; 2 spoken answers (defining a metric, why you cannot average rates) with Key terms
- ae-dash | one-sheet with six labeled lines; tiers on 3 parts (2 More, 1 Less); "bullet chart" explained; 2 spoken answers (critique a dashboard, a dashboard you built) with Key terms
- ae-saas | one-sheet with five labeled lines; tiers on 4 parts (all Less, as in the interview guide, with the reason to move it up); 1 spoken answer (is 5% growth healthy) with Key terms
- ae-look | one-sheet with six labeled lines; tiers on 2 parts (both Less, as in the interview guide); the row-filter point added to the list with `access_filter`; "derived table" explained; 1 spoken answer (a total that grows when a field is added) with Key terms
- ae-aid | one-sheet with five labeled lines; tiers on 4 parts (1 More, 2 Less, 1 Can skip for the vendor's benchmark numbers); 1 spoken answer (checking a query that an assistant wrote) with Key terms

Totals for the guide: 30 parts tagged (15 More, 14 Less, 1 Can skip), 17 spoken answers, 17 Key terms lines, 14 Evidence lines, 8 summaries rewritten.

## Needs the coordinator

- q/bi.js | ae-bi-10 | still says "The top 3 was picked before the city filter ran" (an option) and "Tableau applies top N filters before ordinary dimension filters" (e). Tableau's order of operations page says top N and dimension filters are applied at the same step, each on all the rows; the fix (a context filter) does not change. Same fix as q-tableau-2.
- guide/data-ai.js | contracts line "Not for ephemeral or materialized view." leaves out Python models (https://docs.getdbt.com/docs/mesh/govern/model-contracts). Its QUALIFY engine list leaves out Amazon Redshift and DuckDB: incomplete, not wrong.
- Redirect tidy-ups in files that are not mine: q/case.js cites https://docs.getdbt.com/reference/resource-properties/freshness (now .../resource-configs/freshness); media.js, q/excel.js and q/analysis.js cite old https://support.microsoft.com/en-us/office/... pages (now .../en-us/excel/functions/...); media.js cites https://docs.delta.io/latest/delta-constraints.html (now https://docs.delta.io/delta-constraints/).
- A quiz item has one source field. dbt-08, ae-sql-02 and dai-sql-03 now name their second page in the explanation. If the format gets a second source field, add those three URLs (listed under Sources replaced).
- t/dbt.js | dbt-unit-test | the short text "available from dbt v1.8" is right, but terms have no source field; its source is https://docs.getdbt.com/docs/dbt-versions/dbt-upgrade/upgrading-to-v1.8.
- sections.js | data blocks have no small or muted style, so the Evidence and Key terms lines in guide/bi-ae.js look like body text (they start with a bold label). A block such as `{ "note": "..." }` drawn as `<p class="small muted">`, and a plain callout for "Say it in 60 seconds", would match support.js. sections.js is not in my list.
- roles/data-ai.js | has no topic reconcile, but q/reconcile.js and t/reconcile.js now carry role data-ai with imp more (coverage-ae-de's reconcile line). Add the topic if the data-ai pages should offer it.
- Subjects: nothing to change by hand. picks.js gives every new item a subject: ae-sql-s01 to s06 and ae-sql-05 to 07 go to sql (ae-sql-s01 also to model, ae-sql-s02 to pipes), and the 9 snow questions and 5 terms go to warehouse. I checked this with a script, because check-data.js skips its subject checks while other problems exist.

## Totals

- Lines of facts-bi-ae.md applied: 38 (all 19 FIX lines, all 16 SOURCE lines, the UNSURE line on topics:tableau deep[0], the ae-des-06 note and the optional QUALIFY addition). The facts worker checked about 470 distinct claims; I re-checked the ones I rewrote against the cited pages.
- Facts fixed: 23 (the 19 FIX lines, plus topics:tableau deep[0], topics:sql deep[2], ae-des-06 and ae-cal-03).
- Sources replaced: 21 rows covering 30 URLs: every needed replacement and every optional tidy-up in the facts file, plus the same host move for ae-cloud-02. They include 5 new source keys in bi-sources.js (dbt-exam-guide, pbi-qna, pbi-dq, lk-pkerror, rs-qualify) and the removal of fab-agent. Also, 3 explanations now name a second page, and 3 items mark the part their page does not back as our advice.
- Items added: 23. scen/sql.js 6 exercises, q/cloud.js 9 questions, q/sql.js 3 questions, t/cloud.js 5 terms.
- Terms added: 5.
- Tags changed: 228 data-ai tags in 13 files (142 copied from bi-ae, 69 judged, 17 by the reconcile rule). 0 bi-ae tags changed. 0 interview guide imp values changed.
- Guide: 8 sections reworked, as counted under Guide changes.
- Final check: `node tools/subject-picks.js` wrote picks.js and `--check` says it is up to date. `node check-data.js` reports 14 problems, all in another worker's dcc-* guide sections (links to missing subjects, and sections that belong to no subject). None is in my files. An earlier run showed 38, also all from other workers' unfinished itsupport, it-*, pm-* and dcc-* work.

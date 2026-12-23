# How well the study site covers the reported SQL questions (2026-12-23)

This note scores the practice site against the SQL question bank in `sql.md` (87 rows, SQL-001 to SQL-087). It looks at the items for the roles analyst, bi-ae and data-ai, plus the two interview guides the SQL subject page reads from (`bi` and `db`). Nothing on the site was changed.

## How the scores were given

- **Covered**: a site item asks or explains the same skill with the same twist, and its answer goes as deep as the row asks, including the follow-ups the row reports. A few items together may cover a row when each one is a worked example, not only a definition.
- **Shallow**: the site has the topic (a term card, a definition question, a guide paragraph, an easier exercise), but not the worked case the row asks for, or the reported follow-ups go unanswered.
- **Missing**: no site item teaches the skill.
- **Follow-ups**: where a row reports none, the follow-up chain for its first topic tag in `sql.md` (Key question 2) was used. Only the chain steps that twist the same opening were applied. Steps that are separate openings in other rows (for example, overlapping intervals for a consecutive-logins row) are scored on those rows.
- **Not scored**: SQL-044 describes only the format of a round (five tables, time pressure), so it has no score. SQL-020 is from India, outside the US, but is scored because it reports a follow-up.
- **Role**: analyst titles (data, business and product analyst) map to `analyst`. BI engineer and analytics engineer titles map to `bi-ae`. Data engineer titles map to `data-ai`. The last column names the role when the best item is not tagged for it. "none" means the best item carries the role's tag.
- **Item names**: a plain id such as `sql-04` or `dai-sql-s02` is a quiz question (`site/data/q/`) or a scenario or exercise (`site/data/scen/`). `term:x` is a term card. `guide:x` is a study guide section. `bi#...` and `db#...` are items of those interview guides: topics such as `bi#sql`, questions such as `bi#q-sql-1`, cases such as `db#s-revenue`, and practice items such as `bi#p47` (numbered as the page shows them, from 1. The first pass counted from 0, as the inventory does; a review on 2026-12-23 renumbered them).
- **Subjects**: the SUB lines of the inventory leave out the subject group `db` ("SQL and databases"). The SQL subject is `sql` in that group, and query plans are `db-slow`. Both ids come from `site/data/subjects.js`.

## 1. Row by row

| Q-ID | Topic tag | Site items checked (ids) | Score | What is missing | Role tag missing on |
|---|---|---|---|---|---|
| SQL-001 | sql-aggregation-having; new:sql-set-logic; sql-joins | ae-q02, ae-rec-04, term:full-outer-join, sql-12, term:conditional-aggregation | Covered | Minor: no worked case that turns the three groups (only mobile, only desktop, both) into shares. The steps are each worked: one row per user on each side, a FULL JOIN, a CASE. | none |
| SQL-002 | sql-window-lag; sql-dates-rolling | dai-sql-10, dai-sql-s06, term:sql-lag-lead, guide:dai-sql | Shallow | No exercise pairs each clock-in with the next clock-out (LEAD over two event types), handles a missing clock-out or a shift past midnight, and then sums hours per day. | none |
| SQL-003 | sql-joins; sql-fanout | ae-sql-01, term:composite-key, bi#sql, ae-mod-03, dai-sql-09, sql-18 | Covered | Minor: no item plants a join on one column of a two-column key as the bug, but composite keys and fan-out are each worked, and sql-18 shows a second method (EXISTS). | none |
| SQL-004 | sql-joins; sql-explain-order | dai-sql-08, term:left-join, guide:dai-sql (Joins), guide:ana-sql | Shallow | Every item teaches the outer-join case, where the filter must move into ON. None gives the answer expected here: for an inner join, a condition in ON or in WHERE returns the same rows. | none |
| SQL-005 | sql-window-rank; sql-cte-subquery | sql-04, ana-q03, dai-sql-s02, term:cte, sql-14, guide:dai-sql | Covered | Nothing for the reported follow-up (the CTEs written as subqueries). A method with no window function is missing, as noted under SQL-010 and SQL-020. | none |
| SQL-006 | sql-aggregation-having; sql-fanout; sql-dates-rolling | dai-sql-07, dai-sql-14, ae-sql-s03, ana-q04, dai-sql-09, term:bridge-table, mod-13 | Shallow | No multi-step case: the share of a group's members who meet a target, kept with HAVING on a ratio, then compared with a company-wide figure and with last year. The reported follow-up (an employee in several departments) appears only as a term card and a quiz tagged Can skip. | none |
| SQL-007 | sql-joins; sql-nulls; sql-fanout | term:inner-join, db#joins, ae-sql-07, term:sql-null, sql-02, sql-08 | Shallow | No exercise asks for the row counts of INNER, LEFT, RIGHT and FULL joins on keys that repeat and hold NULLs. COUNT(*) against COUNT(1) is not on the site, and RIGHT JOIN appears only in a term card. | bi-ae (the row-count rule is in db#joins, a support guide) |
| SQL-008 | sql-aggregation-having; sql-dates-rolling | dai-rk-s01, dai-sql-s02, ana-q01, ae-sql-06, ae-cal-03 | Covered | Nothing. | none |
| SQL-009 | sql-dedup-latest | db#grouping, sup-db-s2, dai-sql-s04, guide:dai-sql (Aggregation patterns) | Covered | Minor: the DELETE examples keep the newest row. Keeping the smallest id is the same pattern with ORDER BY id. | bi-ae (db#grouping and sup-db-s2 are support only) |
| SQL-010 | sql-window-rank | db#p28, dai-sql-01, sql-05, ana-q05 | Shallow | No Nth-highest exercise covering DENSE_RANK = N, the answer when fewer than N distinct values exist (NULL), or a method with no window function. | bi-ae (db#p28 is support) |
| SQL-011 | sql-window-lag; sql-dates-rolling | ana-q04, dai-sql-s03, sql-10 | Covered | Nothing. | none |
| SQL-012 | sql-self-join; sql-nulls | guide:ana-sql (Joins and grain), ana-q06, term:sql-null | Shallow | No employee-and-manager self join: e.manager_id joined to m.id, with a LEFT join so the person at the top (no manager) stays in the result. | bi-ae (only analyst items show a self join) |
| SQL-013 | sql-window-lag; sql-nulls | dai-sql-11, dai-sql-s05, term:sql-rows-frame, bi#dashboard, ae-des-03 | Shallow | No frame that leaves out the current row (ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING). No rule to skip products with fewer than three earlier sales. No answer to the reported follow-up on showing flagged sales in a dashboard. | none |
| SQL-014 | sql-window-rank; sql-joins; new:sql-set-logic | sql-05, dai-sql-01, sql-12, bi#q-speed-2, dai-sql-08, dai-sql-09 | Covered | Nothing. | none |
| SQL-015 | sql-gaps-islands | sql-16, ae-sql-s04, term:gaps-and-islands | Shallow | The opening is worked, but no item handles two logins on one day (one row per user and day first, or DENSE_RANK) or keeps only runs of N days or more. | none |
| SQL-016 | sql-optimization; sql-window-rank | guide:dai-sql, sql-04, bi#speed, bi#q-speed-1, db#plans, db#indexes, guide:dai-cloud, cloud-04 | Covered | Nothing in content. The query-level answer (read the plan, filter early, fewer columns, total before joining, no function around a filtered column) is in bi#speed and the db guide. The data-ai guide covers only table layout and warehouse size. | data-ai (bi#speed is bi-ae, the db guide is support) |
| SQL-017 | sql-joins; sql-aggregation-having | term:sql-semi-join, guide:dai-sql (Joins), dai-sql-s07, sql-18 | Covered | Nothing. | none |
| SQL-018 | new:sql-security-grants | snow-07, term:snowflake-access-control, term:snowflake-future-grant | Shallow | Giving rights is covered (USAGE plus SELECT, future grants). Taking them away is not: REVOKE, listing who holds what, granting to roles only, and access that survives a revoke because it comes through another role. | none |
| SQL-019 | sql-aggregation-having | ae-sql-s03, term:conditional-aggregation, dai-sql-14 | Covered | Nothing. | none |
| SQL-020 | sql-window-rank; sql-self-join | dai-sql-s03 (notes), guide:dai-sql, ana-q06 | Shallow | One note says a self join on month numbers breaks across years. Nothing answers the reported follow-up, "why a window function and not a self join": one pass over the table, no join that multiplies on repeated keys, and a self join for running totals grows with the square of the rows. | none |
| SQL-021 | sql-joins; sql-nulls; sql-dates-rolling | dai-sql-s01, dai-sql-08, db#joins, ae-sql-s01, guide:dai-sql (NULL semantics) | Covered | Minor: no example compares a nullable return date with a due date, though ae-sql-s01 handles an empty end date the same way. | none |
| SQL-022 | sql-aggregation-having; sql-joins | guide:dai-sql (NULL semantics, COUNT DISTINCT), dai-sql-09, ae-q03 | Covered | Nothing. | none |
| SQL-023 | sql-self-join | ana-q06, guide:ana-sql, term:sql-semi-join | Shallow | No self join or EXISTS on the same table that matches on the day and requires a different person (b.user_id <> a.user_id), counted with COUNT(DISTINCT). | data-ai (the self join items are analyst only) |
| SQL-024 | sql-aggregation-having | guide:dai-sql, sql-08, ae-rec-07 | Covered | Nothing. | none |
| SQL-025 | sql-aggregation-having; sql-dates-rolling | dai-sql-07, ae-sql-06, guide:dai-sql, dai-rk-s01 | Covered | Minor: "last week" (the last 7 days or the last calendar week) is not raised as a question to ask. dai-rk-s01 does this for "last month". | none |
| SQL-026 | new:sql-set-logic; sql-optimization | sql-12, term:union-all, bi#q-speed-2, bi#speed | Covered | Nothing in content. Only the bi guide says that UNION costs an extra step to remove repeats. | data-ai (bi#q-speed-2 is bi-ae) |
| SQL-027 | sql-aggregation-having; sql-window-rank | dai-sql-s02, dai-sql-13, dai-rk-s01 | Covered | Nothing. | none |
| SQL-028 | sql-dates-rolling; new:sql-share-of-total | sql-17, guide:dai-sql (Percent of total), term:date-dimension | Shallow | Share of total is worked. Finding the first and last working day of each month (from a calendar with a holiday flag, or by leaving out weekends) is not. | none |
| SQL-029 | sql-aggregation-having; sql-window-rank | dai-sql-09, dai-sql-s02, ae-sql-s01, guide:dai-sql | Covered | Minor: no example takes a duration between two timestamps when the end is still empty (a book still out). | none |
| SQL-030 | sql-nulls; sql-joins | sql-15, guide:dai-sql (NULL semantics), dai-sql-s04 | Covered | Nothing. | none |
| SQL-031 | sql-pivot; sql-nulls | dai-sql-14, ae-sql-s03, term:conditional-aggregation, sql-09 | Covered | Nothing. | none |
| SQL-032 | sql-aggregation-having | guide:dai-mod (How measures aggregate), term:non-additive-fact, ae-sql-s06, bi#sql | Covered | Nothing. | none |
| SQL-033 | sql-retention-cohort; sql-dates-rolling | dai-sql-s07, ae-rec-07, bi#p7 | Shallow | Cohort retention is worked. Active-user counts are not: COUNT(DISTINCT user) per day, week and month, and a rolling 7-day count of distinct users, which PostgreSQL cannot do with a window aggregate. | none |
| SQL-034 | sql-running-total | sql-07, ae-sql-03, guide:dai-sql (frames), term:sql-rows-frame | Covered | Nothing. | none |
| SQL-035 | sql-optimization; sql-cte-subquery | ae-sql-04, term:cte, term:conditional-aggregation, bi#speed | Shallow | No rewrite exercise that turns several CTEs, each scanning the same big table, into one pass with conditional aggregation. Whether a CTE runs once or once per use is given only for PostgreSQL (term:cte). | data-ai (ae-sql-04 and term:cte are not tagged data-ai) |
| SQL-036 | sql-gaps-islands | sql-16, ae-sql-s04 | Shallow | Islands are worked on days only. Not on weeks: bucket to the week start, decide what a full week is, number the weeks, then total the rentals per run and rank. | none |
| SQL-037 | sql-joins; sql-running-total | ae-q02, guide:dai-sql (Reconcile two numbers), sql-07 | Shallow | No case checks a cumulative table against the running sum of a daily table, or builds today's cumulative rows from yesterday's cumulative table FULL OUTER JOIN today's daily rows. | none |
| SQL-038 | sql-dedup-latest | dai-sql-s04, guide:dai-sql (Deduplicate) | Covered | Minor: counting the current connections after the latest-event step is one more GROUP BY and is not shown. | none |
| SQL-039 | sql-aggregation-having; new:sql-anti-join | sql-18, ana-q02, dai-sql-s01, ae-sql-02 | Shallow | Anti-joins are worked only between two tables. Not "owned by this user and nobody else": NOT EXISTS on the same table with another owner, or HAVING COUNT(DISTINCT owner) = 1 with the chosen owner. | none |
| SQL-040 | sql-cte-subquery; sql-aggregation-having; sql-window-rank | dai-rk-s01, dai-sql-s02, ae-sql-s06 | Shallow | No case compares an item's value today with its own average on earlier days (and decides whether days with no sales count as 0), then counts per group and ranks. | none |
| SQL-041 | sql-aggregation-having; sql-dates-rolling | ae-sql-s05, guide:dai-sql, sql-13 | Covered | Nothing. | none |
| SQL-042 | sql-aggregation-having; sql-joins | ana-q06, dai-sql-07 | Shallow | Customers who used all three payment types (HAVING COUNT(DISTINCT type) = 3) and the spend of the people a user invited (a self join on the inviter's id) are not worked. | data-ai (the only self join is analyst) |
| SQL-043 | sql-gaps-islands | dai-sql-s06, dai-sql-10, term:gaps-and-islands | Covered | Nothing. | none |
| SQL-044 | sql-joins | none | Not scored | Format only: a five-table problem under time pressure. | n/a |
| SQL-045 | new:sql-data-validation; sql-aggregation-having | ae-sql-07, term:dq-checks, guide:dai-pipe (Data quality checks), ae-sql-02 | Shallow | No check of an order rule between events: find returns whose previous event for the same copy is not a checkout (LAG per copy), then report the count and the share. | none |
| SQL-046 | sql-window-rank | dai-sql-s02, ana-q05, dai-rk-s01 | Covered | Nothing. | none |
| SQL-047 | sql-window-lag; sql-nulls | dai-sql-10, dai-sql-s06, term:sql-lag-lead, guide:dai-sql | Covered | Minor: worked with LAG, not LEAD. The edge rules (NULL at the end of the order, a fixed tiebreaker) are the same. | none |
| SQL-048 | sql-gaps-islands | sql-16, ae-sql-s04 | Shallow | The reported follow-ups are not answered: several impressions on one day (one row per day first), and runs longer than 7 days (keep runs of at least 7, list each user once). | none |
| SQL-049 | sql-optimization | guide:dai-cloud, cloud-04, guide:dai-mod (Slowly changing dimensions), bi#scd | Shallow | No cumulative table design (one row per user with first and last booking, updated from each day's rows). No answer on how to partition or cluster it, or how to defend the SCD choice when the interviewer pushes back. | none |
| SQL-050 | sql-joins | dai-sql-08, dai-sql-09, ae-sql-07 | Covered | Nothing. | none |
| SQL-051 | new:sql-debug; sql-dates-rolling | ae-des-05, ae-cal-03, bi#p48, cloud-04, cloud-13 | Shallow | No "find every problem" exercise on a daily-active-users query over a partitioned table: a plain filter on the partition column, COUNT(DISTINCT user), NULL user ids, the day boundary. | data-ai (the debug-a-query items are bi-ae) |
| SQL-052 | sql-explain-order; sql-joins | sql-06, dai-sql-08, dai-sql-09, sql-12, sql-16, sql-18 | Covered | Nothing. | none |
| SQL-053 | new:sql-debug | guide:dai-cloud (Delta Lake on Databricks), guide:dai-pipe | Shallow | Only Delta's rules for a failing write are given. Missing: why an INSERT ... SELECT fails (columns matched by position, count, types, partition columns last in Hive, NOT NULL), and how to find it step by step. | none |
| SQL-054 | new:sql-strings | guide:sol-sql (regex in Python only) | Missing | No SQL string function anywhere on the site (split_part, a regex substring, Snowflake PARSE_URL) to take the host, path or query out of a URL. | n/a |
| SQL-055 | new:sql-strings; sql-aggregation-having | term:snowflake-flatten | Missing | Nothing splits a delimited string into rows or parses key=value pairs before an aggregate. FLATTEN expands arrays but is not shown with a split. | n/a |
| SQL-056 | new:sql-scd-history | dai-des-s01, ae-sql-s01, ae-des-01, guide:dai-mod | Covered | Nothing. | none |
| SQL-057 | sql-gaps-islands | lc-16 | Shallow | Merging overlapping intervals is taught in Python only. The SQL form is missing: a running MAX of earlier end times, a flag where a new block starts, and a running SUM to number the blocks. | none |
| SQL-058 | sql-window-rank; sql-aggregation-having | dai-sql-s02, ana-q05, dai-sql-01 | Covered | Nothing. | none |
| SQL-059 | new:sql-set-logic; new:sql-anti-join; sql-window-rank | sql-12, sql-18, dai-sql-s02 | Covered | Nothing. | none |
| SQL-060 | new:sql-reconcile | ae-rec-01 to ae-rec-10, guide:dai-sql (Reconcile two numbers), bi#reconcile, ae-q02 | Covered | Nothing. | none |
| SQL-061 | sql-dates-rolling | dai-sql-11, dai-sql-s05 | Covered | Nothing. | none |
| SQL-062 | new:sql-reconcile; sql-dedup-latest; sql-joins | ae-q02, ae-rec-04, ae-rec-05, dai-sql-s04, guide:dai-sql | Shallow | Every reconcile item sums the repeated rows on one side. None has copied rows on both sides that must be deduplicated (keep one with ROW_NUMBER), not summed, before the FULL OUTER JOIN. The money edge cases are not listed: refunds, cents and rounding, currency, posting date. | none |
| SQL-063 | sql-dedup-latest | ae-sql-02, db#p27, db#grouping | Covered | Minor: returning the whole duplicate rows (COUNT(*) OVER (PARTITION BY key) > 1), not just the keys, is not shown. | data-ai (ae-sql-02 is bi-ae, the db items are support) |
| SQL-064 | sql-aggregation-having; sql-optimization | bi#speed, db#indexes, db#plans | Covered | Nothing in content. | data-ai (bi-ae and support guides) |
| SQL-065 | sql-merge-upsert; sql-optimization | ae-sql-s02, snow-01, cloud-09, dai-des-s01, guide:dai-pipe | Shallow | Upserts with MERGE are worked. Updating a history table is not written out (close the current row, insert the new one), and nothing says how to make that MERGE cheap on a big table. | none |
| SQL-066 | sql-window-rank | db#p28, dai-sql-01 | Shallow | Same gap as SQL-010: no second-highest exercise with ties, an empty result, and a method with no window function. | data-ai (db#p28 is support) |
| SQL-067 | sql-self-join | ana-q06, guide:ana-sql | Shallow | Same gap as SQL-012. | data-ai (analyst items only) |
| SQL-068 | sql-cte-subquery; new:sql-semi-join | term:sql-semi-join, sql-18, sql-12 | Covered | Nothing. | none |
| SQL-069 | new:sql-anti-join; sql-nulls | sql-18, sql-06, dai-sql-s01 | Covered | Nothing. | none |
| SQL-070 | sql-pivot | term:conditional-aggregation, dai-sql-14 | Covered | Minor: no modulo example (MOD or %), which is trivial. | none |
| SQL-071 | sql-cte-subquery; sql-optimization | sql-14, term:cte, db#indexes, db#p1, db-59 | Shallow | A correlated subquery (one that refers to the outer row) is named in one note but never set against a CTE and a plain subquery. Indexes, and DELETE against TRUNCATE against DROP (db-59), are only in support items. | data-ai (the db guide and db-59 are support) |
| SQL-072 | sql-cte-subquery | ana-q01, ana-q03, ae-sql-04 | Covered | Nothing. | none |
| SQL-073 | new:sql-procedural | none | Missing | Nothing teaches processing rows in order while carrying a state forward (accept a request only if enough remains), whether with a recursive CTE, a loop in a procedure, or the test's own format. | n/a |
| SQL-074 | sql-window-rank; sql-dates-rolling | ana-q05, dai-sql-s02, dai-rk-s01 | Covered | Nothing. | none |
| SQL-075 | sql-aggregation-having | ana-q01, ana-q03, dai-sql-07 | Covered | Nothing. | none |
| SQL-076 | new:sql-anti-join | ana-q02, sql-06 | Covered | Nothing. | none |
| SQL-077 | new:sql-date-spine; sql-running-total | ae-sql-s05, sql-07, ae-sql-03 | Covered | Minor: if "running counts" means a running count of distinct customers, that is not shown (count each customer in their first month, then take a running SUM). | none |
| SQL-078 | sql-dedup-latest; sql-aggregation-having | ana-q03, ana-q01, bi#p48 | Covered | Minor: the form `WHERE month = (SELECT MAX(month) ...)` appears only in bi#p48. | analyst (bi#p48 is bi-ae) |
| SQL-079 | sql-joins; sql-explain-order; sql-dates-rolling; sql-funnel | guide:ana-sql, guide:dai-sql (Logical order), ae-sql-s03, sol-sql-07, bi#p47, ae-sql-06 | Covered | Nothing in content. | analyst (the time zone items sol-sql-07 and bi#p47 are not analyst) |
| SQL-080 | new:sql-debug; sql-joins; sql-dates-rolling | ae-sql-07, dai-sql-08, ae-sql-06, ae-des-05, guide:ana-sql (How to work a live SQL question) | Shallow | Finding row loss from joins and dates, and explaining it, are covered. The reported rewrite for store and national promotions is not: a promotion with no store applies to every store, and a sale must not match twice. | none |
| SQL-081 | sql-retention-cohort; sql-dedup-latest | dai-sql-s07, ana-q03, ana-q02 | Covered | Nothing in content. | analyst (dai-sql-s07 is data-ai and bi-ae) |
| SQL-082 | sql-aggregation-having | ae-sql-s03, guide:dai-sql, guide:ana-sql | Covered | Nothing. | none |
| SQL-083 | sql-window-rank; sql-nulls | ae-sql-s06, ae-sql-05, dai-sql-13, bi#sql (Rates) | Covered | Nothing in content. | analyst (dai-sql-13 and bi#sql are not analyst) |
| SQL-084 | sql-dedup-latest | ana-q03, sol-sql-05 | Covered | Nothing. | none |
| SQL-085 | sql-aggregation-having | ana-q03, ana-q06, sql-09 | Covered | Minor: putting an amount into bands with CASE is shown only in ae-q03, for bi-ae. | none |
| SQL-086 | sql-running-total | guide:ana-sql (Window functions), sql-07, ae-sql-03 | Covered | Nothing. | none |
| SQL-087 | sql-aggregation-having; sql-dates-rolling | ae-sql-s05, guide:dai-sql | Covered | Nothing. | none |

## 2. Counts

Overall, out of 86 scored rows: **52 Covered, 31 Shallow, 3 Missing**. SQL-044 is not scored.

In 19 rows, the best item is not tagged for the row's role: 11 data-ai rows, 4 bi-ae rows and 4 analyst rows. For data-ai, most of the gap is query tuning and spoken database questions that exist only in the bi-ae and support guides.

By topic tag. A row with several tags counts under each one, as in `sql.md`. SQL-044 is left out.

| Topic tag | Rows scored | Covered | Shallow | Missing |
|---|---|---|---|---|
| sql-aggregation-having | 24 | 18 | 5 | 1 |
| sql-joins | 16 | 10 | 6 | 0 |
| sql-dates-rolling | 15 | 9 | 6 | 0 |
| sql-window-rank | 14 | 10 | 4 | 0 |
| sql-nulls | 9 | 6 | 3 | 0 |
| sql-dedup-latest | 7 | 6 | 1 | 0 |
| sql-optimization | 7 | 3 | 4 | 0 |
| sql-cte-subquery | 6 | 3 | 3 | 0 |
| sql-gaps-islands | 5 | 1 | 4 | 0 |
| sql-self-join | 4 | 0 | 4 | 0 |
| sql-window-lag | 4 | 2 | 2 | 0 |
| sql-running-total | 4 | 3 | 1 | 0 |
| new:sql-set-logic | 4 | 4 | 0 | 0 |
| new:sql-anti-join | 4 | 3 | 1 | 0 |
| sql-fanout | 3 | 1 | 2 | 0 |
| sql-explain-order | 3 | 2 | 1 | 0 |
| new:sql-debug | 3 | 0 | 3 | 0 |
| sql-pivot | 2 | 2 | 0 | 0 |
| sql-retention-cohort | 2 | 1 | 1 | 0 |
| new:sql-strings | 2 | 0 | 0 | 2 |
| new:sql-reconcile | 2 | 1 | 1 | 0 |
| sql-merge-upsert | 1 | 0 | 1 | 0 |
| sql-funnel | 1 | 1 | 0 | 0 |
| new:sql-scd-history | 1 | 1 | 0 | 0 |
| new:sql-date-spine | 1 | 1 | 0 | 0 |
| new:sql-semi-join | 1 | 1 | 0 | 0 |
| new:sql-procedural | 1 | 0 | 0 | 1 |
| new:sql-security-grants | 1 | 0 | 1 | 0 |
| new:sql-share-of-total | 1 | 0 | 1 | 0 |
| new:sql-data-validation | 1 | 0 | 1 | 0 |

## 3. Gaps, ranked

Topic tags are ordered by Missing plus Shallow rows. Ties go to the tag with more Missing rows, then by name. Many rows carry several tags, so a later tag can point back to an earlier plan instead of repeating it.

When any of these items is added, give it a subject, then run `node tools/subject-picks.js` and `node check-data.js`, as `AGENTS.md` says.

| Rank | Topic tag | Missing + Shallow | Rows |
|---|---|---|---|
| 1 | sql-aggregation-having | 6 | SQL-006, SQL-039, SQL-040, SQL-042, SQL-045, SQL-055 |
| 2 | sql-dates-rolling | 6 | SQL-002, SQL-006, SQL-028, SQL-033, SQL-051, SQL-080 |
| 3 | sql-joins | 6 | SQL-004, SQL-007, SQL-037, SQL-042, SQL-062, SQL-080 |
| 4 | sql-gaps-islands | 4 | SQL-015, SQL-036, SQL-048, SQL-057 |
| 5 | sql-optimization | 4 | SQL-035, SQL-049, SQL-065, SQL-071 |
| 6 | sql-self-join | 4 | SQL-012, SQL-020, SQL-023, SQL-067 |
| 7 | sql-window-rank | 4 | SQL-010, SQL-020, SQL-040, SQL-066 |
| 8 | new:sql-debug | 3 | SQL-051, SQL-053, SQL-080 |
| 9 | sql-cte-subquery | 3 | SQL-035, SQL-040, SQL-071 |
| 10 | sql-nulls | 3 | SQL-007, SQL-012, SQL-013 |
| 11 | new:sql-strings | 2 (both Missing) | SQL-054, SQL-055 |
| 12 | sql-fanout | 2 | SQL-006, SQL-007 |
| 13 | sql-window-lag | 2 | SQL-002, SQL-013 |
| 14 | new:sql-procedural | 1 (Missing) | SQL-073 |
| 15 to 24 | new:sql-anti-join, new:sql-data-validation, new:sql-reconcile, new:sql-security-grants, new:sql-share-of-total, sql-dedup-latest, sql-explain-order, sql-merge-upsert, sql-retention-cohort, sql-running-total | 1 each | see each entry |

### 1. sql-aggregation-having (SQL-006, SQL-039, SQL-040, SQL-042; SQL-045 and SQL-055 are under data validation and strings)

- **Opening (SQL-006):** Which departments have more than half of their employees above their quarterly target?
  Answer: Total sales per employee and quarter first, and turn "met the target" into 1.0 or 0.0. Then group by department and keep `HAVING AVG(met) > 0.5`, or `SUM(met) > COUNT(*) / 2.0` so that whole-number division cannot cut the half.
- **Follow-up 1 (SQL-006):** Keep only the departments whose sales growth over last year is below the company average.
  Answer: Compute each department's growth from its totals, (this year minus last year) divided by last year, and the company's growth from company totals, in separate CTEs. Then compare. Say which "average" you mean, because the mean of department growth rates is not the company's growth rate.
- **Follow-up 2 (SQL-006):** What changes if an employee can belong to several departments?
  Answer: The link is now many-to-many, so that employee's sales count in every department, and the department totals no longer add up to the company total. Agree whether each department gets full credit or a share. Then check the sum against the company total.
- **Follow-up 3 (SQL-039 and SQL-042, the same skill):** Which customers used all three payment types? Which values does only this user own?
  Answer: `GROUP BY customer_id HAVING COUNT(DISTINCT payment_type) = 3`, with the 3 read from the payment type table and not typed in. For the second: `GROUP BY value HAVING COUNT(DISTINCT owner_id) = 1 AND MIN(owner_id) = :chosen`, or `NOT EXISTS` on the same table with `owner_id <> :chosen`.
- **Where:** A new exercise in `site/data/scen/sql.js` (the next `ae-sql-s` id), with roles analyst, bi-ae and data-ai, and SQL-040's "today against its own earlier average" as a second exercise. Subject `sql`.

### 2. sql-dates-rolling (SQL-002, SQL-028, SQL-033; SQL-006, SQL-051 and SQL-080 are under aggregation, debug and joins)

- **Opening (SQL-033):** Daily, weekly and monthly active users from an events table.
  Answer: `COUNT(DISTINCT user_id)` for each `date_trunc('day' | 'week' | 'month', event_at)`, after converting to the business time zone. Never add up daily counts to get a week, because the same person is counted on several days (ae-rec-07 explains why).
- **Follow-up 1 (SQL-033):** Show a rolling 7-day active user count for every day.
  Answer: PostgreSQL rejects DISTINCT inside a window aggregate. Join a date spine to the events with `e.event_date > d.day - 7 AND e.event_date <= d.day`, then take `COUNT(DISTINCT user_id)` for each `d.day`.
- **Follow-up 2 (SQL-028):** Show each day's share of the month's sales on the first and last working day of each month.
  Answer: The share is `day_sales / SUM(day_sales) OVER (PARTITION BY month)`. Working days come from a calendar table with a holiday flag, or from `EXTRACT(ISODOW FROM d) < 6` when holidays do not matter. Keep the MIN and MAX working day of each month.
- **Follow-up 3 (SQL-002):** Hours worked per day from clock-in and clock-out rows.
  Answer: For each employee in time order, take `LEAD(event_time)` and `LEAD(event_type)`. For each "in" whose next row is "out", the hours are the difference. List an "in" with no "out" instead of guessing, and agree whether a shift past midnight is split at midnight or counted on its start day.
- **Where:** A new exercise in `site/data/scen/sql.js` for rolling active users (analyst, bi-ae, data-ai), and a quiz in `site/data/q/sql.js` for working days. Subject `sql`. The active-user definition also fits subject `metrics`.

### 3. sql-joins (SQL-004, SQL-007, SQL-080; SQL-037, SQL-042 and SQL-062 are under running totals, aggregation and reconcile)

- **Opening (SQL-007):** Table a has keys 1, 1, 2 and NULL. Table b has 1, 2, 2, 3 and NULL. How many rows do INNER, LEFT, RIGHT and FULL joins on the key return?
  Answer: Each key value gives left count times right count, and NULL never equals NULL, so the NULL rows never match. INNER returns 4 (two for key 1, two for key 2). LEFT adds a's NULL row: 5. RIGHT adds b's 3 and NULL: 6. FULL adds all three: 7.
- **Follow-up 1 (SQL-004):** Can this condition move from WHERE into ON?
  Answer: For an inner join, yes, and the rows are the same. For an outer join, no. A test on the optional side in WHERE removes the unmatched rows, and a test on the kept side in ON removes no rows at all.
- **Follow-up 2 (SQL-007):** COUNT(*) or COUNT(1)?
  Answer: They give the same count, because the constant 1 is never NULL. Only `COUNT(column)` skips NULLs.
- **Follow-up 3 (SQL-080):** National promotions have no store_id. Rewrite the join so that they apply to every store.
  Answer: Join `ON (p.store_id = s.store_id OR p.store_id IS NULL)` together with the date range, or `UNION ALL` a store join and a national join. Then decide which promotion wins when both match one sale, and check the row count so that no sale is counted twice.
- **Where:** Three quiz items in `site/data/q/sql.js`: row counts with NULL keys, ON against WHERE for inner and outer joins, and COUNT(1). Add the promotion rewrite to ae-sql-07's explanation or as a new exercise. Subject `sql`.

### 4. sql-gaps-islands (SQL-015, SQL-036, SQL-048, SQL-057)

- **Opening (SQL-048, SQL-015):** Users with impressions (or logins) on 7 or more consecutive days.
  Answer: Make one row per user and day with `SELECT DISTINCT`. Then `day - ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY day)` stays the same inside a run. Group by user and that value, keep `HAVING COUNT(*) >= 7`, and return `DISTINCT user_id`.
- **Follow-up 1 (SQL-048):** A user has several impressions on one day.
  Answer: Without the DISTINCT step, the row number goes up twice on that day and the run breaks. `DENSE_RANK()` over the day also works, because repeats share a number.
- **Follow-up 2 (SQL-048):** Runs longer than 7 days.
  Answer: `>= 7` keeps them. A user with two such runs appears twice unless you select distinct users, so say which output is wanted.
- **Follow-up 3 (SQL-036):** Consecutive full weeks instead of days.
  Answer: Bucket each row to its week start, keep only the weeks that meet the "full week" rule, and number the weeks: (week_start minus a fixed Monday) / 7 minus ROW_NUMBER() is constant inside a run. Then total per run and rank.
- **Separate exercise (SQL-057):** Merge overlapping intervals to get the total unique driving time.
  Answer: Order by start. A new block starts when the start is later than `MAX(end_time) OVER (PARTITION BY driver ORDER BY start_time ROWS BETWEEN UNBOUNDED PRECEDING AND 1 PRECEDING)`. A running SUM of that flag numbers the blocks, and the total is the sum of MAX(end) minus MIN(start) per block.
- **Where:** Add a repeated day to the exhibit of sql-16, or write a new quiz beside it. Write a new SQL exercise in `site/data/scen/sql.js` for interval merging (data-ai), and link it from lc-16. Subject `sql`.

### 5. sql-optimization (SQL-035, SQL-049, SQL-065, SQL-071)

- **Opening (SQL-035):** This report has three CTEs that each scan the same events table. Make it scan the table once.
  Answer: Filter the partition column once. Then compute all the measures in one GROUP BY with conditional aggregation (`SUM(CASE WHEN ... THEN 1 ELSE 0 END)` or `FILTER`), and compare the new result with the old one before you replace it.
- **Follow-up 1 (SQL-035):** Does a CTE run once, or each time you use it?
  Answer: It depends on the engine. PostgreSQL folds a CTE used once into the main query and computes a CTE used more than once only once, and `MATERIALIZED` or `NOT MATERIALIZED` overrides that. Elsewhere, read the plan or the query profile.
- **Follow-up 2 (SQL-071):** Subquery, CTE or correlated subquery?
  Answer: A subquery in FROM and a CTE are the same logic, but the CTE has a name and can be read more than once. A correlated subquery refers to the outer row, so logically it runs once per outer row. Use it for EXISTS tests, and rewrite a slow correlated scalar subquery as a join to a table you totaled first.
- **Follow-up 3 (SQL-049, SQL-065):** How would you make the table and its daily update cheaper?
  Answer: Partition or cluster the table on the column most queries filter by (often the date) and the update's key. Deduplicate the batch first, and limit the target side of the MERGE to the keys or recent partitions it can touch, so the engine can skip the rest.
- **Where:** A data-ai version of the bi#speed table, either as a section of guide:dai-sql or as a new exercise in `site/data/scen/sql.js`. A quiz on correlated subqueries in `site/data/q/sql.js`, and a data-ai copy of db-59 (DELETE, TRUNCATE, DROP). Subjects `warehouse` (table layout, MERGE cost) and `sql` (subquery kinds).

### 6. sql-self-join (SQL-012, SQL-020, SQL-023, SQL-067)

- **Opening (SQL-012, SQL-067):** List each employee with their manager's name, from one table.
  Answer: `FROM employees e LEFT JOIN employees m ON m.id = e.manager_id`, with an alias on each copy.
- **Follow-up 1 (the bank's chain for SQL-012):** The CEO has no manager. Is the CEO in your result?
  Answer: Only with a LEFT join. An inner join drops the person whose manager_id is NULL.
- **Follow-up 2 (SQL-020):** Why did you use a window function and not a self join?
  Answer: A window function reads the table once and keeps every row. A self join for "the row before" relies on matching keys, so it breaks across years or missing months. A self join for running totals matches each row with all earlier rows, so it grows with the square of the row count.
- **Related task (SQL-023):** Count the people who checked out a book on a day when someone else returned one.
  Answer: `EXISTS (SELECT 1 FROM loans r WHERE r.returned_on = c.checked_out_on AND r.user_id <> c.user_id)`, then `COUNT(DISTINCT c.user_id)`.
- **Where:** A new exercise in `site/data/scen/sql.js` with roles analyst, bi-ae and data-ai, and a sentence on SQL-020 in the notes of dai-sql-s03. Subject `sql`.

### 7. sql-window-rank (SQL-010, SQL-066; SQL-020 and SQL-040 are under self join and aggregation)

- **Opening (SQL-010, SQL-066):** Find the third (or second) highest salary.
  Answer: First ask whether ties count as one place. Then use `DENSE_RANK() OVER (ORDER BY salary DESC) = 3` in a subquery or CTE, which gives the third highest value.
- **Follow-up 1 (SQL-046, the bank's tie chain):** Should two people tied at the top count as one place or two?
  Answer: DENSE_RANK counts distinct values, so "third highest salary" exists after a tie. RANK counts people, so after a two-way tie for first there is no rank 2.
- **Follow-up 2 (the LeetCode form of SQL-066):** There are only two distinct salaries.
  Answer: Return NULL, not an empty result: `SELECT MAX(salary) FROM (...) t WHERE dr = 3` gives NULL when no row matches.
- **Follow-up 3 (SQL-010, SQL-005 "any other solution"):** Without a window function.
  Answer: `SELECT DISTINCT salary FROM emp ORDER BY salary DESC LIMIT 1 OFFSET 2`, or the salary that has exactly two distinct salaries above it (a correlated COUNT).
- **Where:** Turn db#p28 into a quiz in `site/data/q/sql.js` with roles analyst, bi-ae and data-ai, with the NULL case and the method without a window function. Subject `sql`.

### 8. new:sql-debug (SQL-051, SQL-053, SQL-080)

- **Opening (SQL-051):** This daily-active-users query over a partitioned events table is slow and gives wrong numbers. Find the problems.
  Answer: Read it clause by clause and test it on a few rows. Typical faults: a function around the partition column stops the engine from skipping partitions, `COUNT(*)` counts events instead of users, NULL user ids get counted, and the day boundary uses the wrong time zone.
- **Follow-up 1 (SQL-080):** The result has far fewer rows than expected. Find the bug and explain it to someone who did not write it.
  Answer: Count the rows after each join and filter to find the step that loses them. The usual causes are an inner join to a table that lacks some keys, a WHERE on the right table of a LEFT JOIN, and a date filter that drops the last day. Say each cause and its effect in one sentence.
- **Follow-up 2 (SQL-053):** An INSERT ... SELECT fails. Fix it step by step.
  Answer: Run the SELECT alone first. INSERT matches columns by position unless you list them, so compare the count, order and types with the target's columns. In a Hive dynamic-partition insert, the partition columns go last, in the order of the PARTITION clause. Then check NOT NULL and other constraints.
- **Where:** A new exercise of type debug in `site/data/scen/sql.js` for data-ai, modeled on ae-des-05, and a quiz on INSERT ... SELECT in `site/data/q/sql.js`. Subject `sql`. Reading unfamiliar code also fits `code-read`.

### 9. sql-cte-subquery (SQL-035, SQL-040, SQL-071)

- **Opening (SQL-040):** Top 5 departments by the number of products whose revenue today is at least twice their average daily revenue on earlier days.
  Answer: CTE 1 totals revenue per product and day. CTE 2 averages each product's earlier days; first decide whether a day with no sales counts as 0, which needs a date spine. CTE 3 keeps products where today is at least twice that average. Then count per department and rank, keeping ties.
- **Follow-ups (SQL-071, SQL-035):** The same as optimization follow-ups 1 and 2 above.
- **Where:** A new exercise in `site/data/scen/sql.js` (data-ai, bi-ae). Subject `sql`.

### 10. sql-nulls (SQL-013; SQL-007 and SQL-012 are under joins and self join)

- **Opening (SQL-013):** Flag each sale whose price is below the average of that product's previous three sales.
  Answer: `AVG(price) OVER (PARTITION BY product_id ORDER BY sold_at, sale_id ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING)` leaves out the current sale. Also take `COUNT(*)` over the same frame and flag only where it is 3. The first sale has an empty frame, so its average is NULL and the comparison is unknown, not false.
- **Follow-up 1 (SQL-013):** How would you show this in a dashboard, and with which metrics?
  Answer: One headline number, the share of sales flagged this week against last week. Below it, a table by product with the flagged count and the revenue gap (average minus price), and a trend line. Put the flag's definition on the page.
- **Where:** A new quiz in `site/data/q/sql.js` next to dai-sql-11, with roles analyst, bi-ae and data-ai. Answer the dashboard follow-up in bi#dashboard or in ae-des-03's checks. Subjects `sql` and `dash`.

### 11. new:sql-strings (SQL-054, SQL-055, both Missing)

No follow-ups are reported for these rows. The two below are the natural next steps.

- **Opening (SQL-054):** Pull the host and path out of a full URL column.
  Answer: In PostgreSQL, `split_part(url, '/', 3)` gives the host of `https://host/path`, and `substring(url from '^https?://([^/?#]+)')` does the same with a regular expression. Snowflake has `PARSE_URL`, and BigQuery has `NET.HOST`.
- **Follow-up 1:** Some URLs have no scheme, some have upper case, and some carry a query string.
  Answer: Apply `lower()` first, make the scheme optional in the pattern, and cut at the first `?` or `#`. Then count the rows your pattern failed to match, rather than trusting it.
- **Follow-up 2 (SQL-055):** A column holds `k1=v1|k2=v2`. Total one key's values by another key.
  Answer: Split to rows (PostgreSQL `unnest(string_to_array(col, '|'))`, Snowflake `SPLIT_TO_TABLE` or `FLATTEN(SPLIT(col, '|'))`). Then take `split_part(pair, '=', 1)` as the key and `split_part(pair, '=', 2)` as the value, and turn them back into one row per event with `MAX(CASE WHEN key = 'k1' THEN value END)` before you aggregate.
- **Where:** One quiz and one exercise in `site/data/q/sql.js` and `site/data/scen/sql.js`, tagged data-ai, and a "see also" from term:snowflake-flatten. Subject `sql`.

### 12. sql-fanout (SQL-006, SQL-007)

The plan is aggregation follow-up 2 (an employee in several departments) and the joins opening (row counts with repeated keys).

### 13. sql-window-lag (SQL-002, SQL-013)

The plan is dates follow-up 3 (clock-in and clock-out with LEAD) and the sql-nulls opening (a frame that ends before the current row).

### 14. new:sql-procedural (SQL-073, Missing)

No follow-up is reported. The row is a test item, so the example below uses another subject.

- **Opening:** Orders arrive in time order and are filled from limited stock. Fill an order only if enough stock remains; otherwise skip it and go on. Return each order's status.
  Answer: A running total does not work, because a skipped order must not use up stock. Walk the orders in order while carrying the stock left: a recursive CTE over the order number, or a loop in a procedure or in the test's own language.
- **Follow-up 1:** Can a window function do it?
  Answer: Only if nothing is skipped (fill orders until the running total passes the stock, then stop). Once later decisions depend on earlier skips, each step needs the result of the one before.
- **Follow-up 2:** Two orders arrive at the same time.
  Answer: Break the tie with a stable key, such as the order id, and say so.
- **Where:** A new exercise in `site/data/scen/sql.js` with role analyst. The recursive CTE quiz dai-sql-15 is tagged Can skip for data-ai and bi-ae and is not tagged for analyst; an analyst copy would support it. Subjects `sql` and `tests`.

### 15. new:sql-anti-join (SQL-039)

The plan is aggregation follow-up 3 (owned by this user and nobody else).

### 16. new:sql-data-validation (SQL-045)

- **Opening (SQL-045):** A book may be returned only while it is checked out. Find the rows that break the rule.
  Answer: For each copy, in time order with the event id as tiebreaker, take `LAG(event_type)`. A return whose previous event is not a checkout, or that has no previous event, breaks the rule, and so do two checkouts in a row.
- **Follow-up 1 (SQL-045 reports joins with counts and percentages, and NULLs):** What share of copies has a broken history, by branch?
  Answer: Flag each copy once (`MAX` of the row flag). LEFT JOIN from the copies table, so copies with no events stay in the base, and divide with `100.0 *`.
- **Follow-up 2:** How do you stop it from coming back?
  Answer: Save the query as a data test that returns the bad rows (a dbt singular test), so the build fails when any appear.
- **Where:** A new exercise in `site/data/scen/sql.js` (data-ai, bi-ae). Subject `quality`.

### 17. new:sql-reconcile (SQL-062)

- **Opening (SQL-062):** Both payment sources hold duplicate rows. Reconcile them by transaction.
  Answer: First decide whether the repeats are copies (same id and same values, so keep one with `ROW_NUMBER`) or real separate entries (so sum them). Bring each side to one row per id, FULL OUTER JOIN on the id, COALESCE the ids, and list only-left, only-right and different amounts.
- **Follow-up 1 (SQL-062 reports correctness and edge cases in financial data):** What can still go wrong with money?
  Answer: Refunds and chargebacks as negative rows, amounts kept in cents so that float rounding does not create gaps, currency, the posting date against the event date at a month edge, and a tolerance agreed in advance (ae-rec-10).
- **Follow-up 2 (SQL-060):** How do you explain the mismatches to finance?
  Answer: As a variance bridge, with one line per cause and an amount, adding up to the total gap (bi#reconcile already teaches this).
- **Where:** Add copied rows on both sides to ae-q02, or write a data-ai twin of it in `site/data/scen/sql.js`. Subject `reconcile`.

### 18. new:sql-security-grants (SQL-018)

No follow-up is reported, because the row is a test item. These are the natural next steps.

- **Opening:** A role holds rights it should not have. Remove them safely.
  Answer: List what the role holds (`SHOW GRANTS TO ROLE r` in Snowflake, or `information_schema.role_table_grants` in PostgreSQL). REVOKE the extra privileges from the role, not from each user, and test with a user of that role that the access is gone.
- **Follow-up 1:** After the revoke, the user can still read the table.
  Answer: The right comes another way: another role the user holds or inherits, a grant to PUBLIC, ownership of the object, or a future grant that applies again to new tables. Find every path and remove the one that should not exist.
- **Follow-up 2:** How do you stop this from happening again?
  Answer: Grant only to roles, keep the grants in code (the dbt `grants` config, or Terraform), and review them on a schedule.
- **Where:** A companion quiz to snow-07 in `site/data/q/cloud.js` (data-ai). Subject `warehouse`.

### 19. new:sql-share-of-total (SQL-028)

The plan is dates follow-up 2.

### 20. sql-dedup-latest (SQL-062)

The plan is the reconcile opening.

### 21. sql-explain-order (SQL-004)

The plan is joins follow-up 1.

### 22. sql-merge-upsert (SQL-065)

- **Opening (SQL-065):** Update a history table (one row per version) from today's changes.
  Answer: Reduce the batch to one row per key and skip changes older than the current row. For a changed key, close the current row (set valid_to to the change time and the current flag to false) and insert a new current row; a new key gets its first row. A MERGE cannot both update and insert for one source row, so run an UPDATE and an INSERT in one transaction, or feed each changed key to the MERGE twice, once with a NULL merge key so it inserts.
- **Follow-up 1 (SQL-065 reports that interviewers cared about optimization):** Make it cheap on a large table.
  Answer: Compare only current rows, only for the keys in the batch. Let the engine skip partitions or clusters by putting the key or date in the join condition, and compare a hash of the tracked columns instead of each column.
- **Follow-up 2 (SQL-049):** The interviewer asks "are you sure?" about your history design.
  Answer: Restate which questions need history as it was (type 2) and which need only the current value (type 1), per column, and what each choice costs in rows and joins (guide:dai-mod has the material).
- **Where:** A new exercise in `site/data/scen/sql.js` after ae-sql-s02 (data-ai, bi-ae). Subjects `pipes` and `model`.

### 23. sql-retention-cohort (SQL-033)

The plan is the dates opening and follow-up 1.

### 24. sql-running-total (SQL-037)

- **Opening (SQL-037):** Check a cumulative metric table against the daily table it should come from.
  Answer: Compute `SUM(daily_value) OVER (PARTITION BY id ORDER BY day)`, FULL OUTER JOIN it to the cumulative table on id and day, and list the days where only one side has a row or the values differ.
- **Follow-up 1 (SQL-049, the cumulative design in the same report family):** Build today's cumulative rows from yesterday's.
  Answer: FULL OUTER JOIN yesterday's cumulative rows to today's daily rows on the key, COALESCE the key, add `COALESCE(yesterday.total, 0) + COALESCE(today.total, 0)`, and keep first_seen as `COALESCE(yesterday.first_seen, today's date)`. Rerunning a day must replace that day, not add to it.
- **Where:** A new exercise in `site/data/scen/sql.js` (data-ai). Subjects `sql` and `pipes`.

## 4. Site items that look wrong or out of date

1. **guide:dai-sql, "Window functions and frames", evidence line.** It says window functions are named by more sources than any other SQL task. In the question-level bank, aggregation at the right grain (24 rows), joins (17) and date filters (15) come before ranking (14), and LAG has 4. The guide counts a different kind of source (postings and reports that name topics), so this is out of step rather than false. Add the question-level count. Source: `sql.md`, Key question 1.
2. **guide:ana-sql, "Window functions" tagged Less important.** The analyst and product analyst rows of the bank include window tasks: top category per region (SQL-074), each customer's latest loan (SQL-084), a running percent paid off (SQL-086) and the first cancellation per user (SQL-081). That is 4 of 15 analyst rows. More important fits the evidence better. Source: `sql.md`.
3. **guide:ana-sql, "In one minute".** "That is why WHERE cannot use an alias" holds in standard SQL and PostgreSQL, but not everywhere: DuckDB documents column aliases in WHERE, GROUP BY and HAVING. guide:dai-sql already words it as "in PostgreSQL no SELECT aliases". Add the same words here. Source: [DuckDB, Friendly SQL](https://duckdb.org/docs/2.0/sql/dialect/friendly_sql.html).
4. **Checked and still right:** guide:dai-sql and term:sql-qualify say PostgreSQL 19 still has no QUALIFY. PostgreSQL 19 came out on 2026-11-19, and a search turned up no QUALIFY in its release material. The QUALIFY patch was still in the commitfest in mid 2026. Sources: [PostgreSQL 19 release notes](https://www.postgresql.org/docs/19/release-19.html), [commitfest entry 6378](https://commitfest.postgresql.org/patch/6378/).

## 5. After the new guides (2026-12-23)

Second pass, made the same day after three interview guides were added:

- `coding`, "SQL and Python rounds for data and AI roles", with roles analyst, bi-ae and data-ai. Its SQL group has the topics having, fanout, dates, nth, latest, speed, islands, selfjoin, debug, strings and state, plus 49 drills.
- `dataeng`, "Data engineer interviews", with roles data-ai and bi-ae.
- `analytics`, "Statistics, tests, metrics and cases", with roles analyst and data-ai.

Every row scored Shallow or Missing above was scored again with the same strict rules. For each one I read the opening question, model answer, follow-ups (`next`), worked examples (`more`) and deeper notes (`deep`) of the new topics and drills that could answer it.

The other site files that changed since the first pass were checked as well: `guide/data-ai.js`, `guide/analyst.js`, `t/sql.js`, `q/sql.js`, the bi and db guides, and the new scenarios. Their SQL changes are dialect notes, or items for support, PM and data center roles, so they changed no score.

No item that a Covered row relied on was removed, so all 52 Covered rows stay Covered. In the new guide items, `coding#p15` means drill 15 of the coding guide, and `dataeng#active` means the topic active of the data engineer guide. The analytics guide has no SQL beyond a correlation query, so it changed no score.

### 5.1 Rows whose score changed

| Q-ID | Before | After | Items that now answer it |
|---|---|---|---|
| SQL-002 | Shallow | Covered | coding#dates: clock-in and clock-out pairs with LEAD; a missing clock-out is listed; a night shift counts on its start day. dataeng#sqlmodel: entry and exit reads paired the same way. |
| SQL-004 | Shallow | Covered | coding#fanout: the ON or WHERE table (the same rows for an inner join), and the follow-up "Can this WHERE condition move into ON?". coding#p6. |
| SQL-006 | Shallow | Covered | coding#having: the opening question, with both years in one pass and company growth as a ratio of totals, not an average of rates. Its follow-up: an employee in two departments, a bridge, credit rules. |
| SQL-010 | Shallow | Covered | coding#nth: DENSE_RANK; MAX gives NULL when there are too few values; two methods with no window function. coding#p17. |
| SQL-012 | Shallow | Covered | coding#selfjoin: the LEFT self join keeps the top boss (5 rows against 4). |
| SQL-015 | Shallow | Covered | coding#islands: one row per user and day first, then runs of N days or more. coding#p20, dataeng#sqlmodel, dataeng#p40. |
| SQL-020 | Shallow | Covered | dataeng#sqlmodel, follow-up "Why LEAD and not a self join?". coding#speed, follow-up "GROUP BY or a window function?". |
| SQL-023 | Shallow | Covered | coding#selfjoin follow-up: EXISTS on the same loans table, a return by a different user on the same day, then a distinct count. |
| SQL-028 | Shallow | Covered | coding#dates: working days from a calendar table or ISODOW. Its follow-up: each day's share on the first and last working day. |
| SQL-033 | Shallow | Covered | coding#dates: rolling 7-day distinct users from a date spine, with DISTINCT rejected in a window (tested). coding#p19. dataeng#active: hourly, daily and weekly actives, exact or HyperLogLog. dataeng#cumulative: monthly actives from the last active date. dataeng#p5. Retention is still dai-sql-s07. |
| SQL-035 | Shallow | Covered | coding#speed: three scans become one pass with conditional aggregation, and PostgreSQL plans show a CTE folded once or computed once. coding#p26. |
| SQL-036 | Shallow | Covered | coding#islands, follow-up "Runs of whole weeks": the week start, one row per user and week, week number minus row number. |
| SQL-037 | Shallow | Covered | dataeng#cumulative: today's snapshot is yesterday's FULL OUTER JOIN today's rows, with COALESCE and a rerun that replaces the day. Together with guide:dai-sql (Reconcile two numbers) and sql-07. |
| SQL-039 | Shallow | Covered | coding#having follow-up: `HAVING COUNT(DISTINCT owner_id) = 1 AND MIN(owner_id) = 7`, or NOT EXISTS, tested. |
| SQL-042 | Shallow | Covered | coding#having break and coding#p16: COUNT(DISTINCT payment_type) against the payment type table, and why COUNT(*) = 3 is wrong. coding#selfjoin: a parent id in the same table, the shape of the inviter question. Minor: no item uses the inviter wording. |
| SQL-048 | Shallow | Covered | coding#islands: repeated days, runs of N days or more, and DISTINCT users when one user has two runs. |
| SQL-049 | Shallow | Covered | dataeng#cumulative: first and last dates, safe to rerun, the cost of corrections. dataeng#scale and dataeng#snowflake: partitioning, clustering and pruning. dataeng#scd2, follow-up "Which columns are type 2?". |
| SQL-053 | Shallow | Covered | coding#debug: INSERT ... SELECT matches by position; four tested errors; Hive dynamic partition rules. coding#p25: a silent column swap. |
| SQL-054 | Missing | Covered | coding#strings: host, path and query with a regular expression, with a missing scheme and upper case; Snowflake PARSE_URL. coding#p21. |
| SQL-055 | Missing | Covered | coding#strings: string_to_table and split_part, then a pivot back with MAX(CASE) before aggregating; keys in any order or missing. coding#p22, coding#p7. |
| SQL-057 | Shallow | Covered | coding#islands: merging intervals in SQL, with a running MAX of earlier ends, a new-block flag and a running SUM (70 minutes, not 98). |
| SQL-065 | Shallow | Covered | dataeng#cumulative: updating a cumulative history table from one day of data and yesterday's snapshot. coding#latest: dedup the batch, MERGE only newer rows. dataeng#scd2: the two-step type 2 load. |
| SQL-066 | Shallow | Covered | coding#nth. |
| SQL-067 | Shallow | Covered | coding#selfjoin. |
| SQL-071 | Shallow | Covered | coding#speed: a CTE against a correlated subquery, with plans, and when a correlated subquery is fine. Role note: index basics and DELETE, TRUNCATE and DROP are still only in support items (db guide, db-59, term:db-index). |
| SQL-073 | Missing | Covered | coding#state: a recursive CTE carries the stock left, and a running total is shown to be wrong; follow-up on blocks of seats. coding#p23. |
| SQL-080 | Shallow | Covered | coding#fanout follow-ups: a sale inside a national and a store promotion matches twice, so keep one per sale with store promotions first; a five-table query that lost rows. coding#debug: the date bug, and explaining each fault. Minor: the join condition for a promotion with no store (`OR p.store_id IS NULL`) is not written out. |

### 5.2 Rows still Shallow

| Q-ID | Topic tag | What is still missing | Where to add it | Subject |
|---|---|---|---|---|
| SQL-007 | sql-joins; sql-nulls; sql-fanout | Narrowed. The four join counts, COUNT(*) against COUNT(column) and RIGHT JOIN are now in coding#fanout, coding#p1 and coding#p2. Only COUNT(1) is left: it gives the same count as COUNT(*), because the constant 1 is never NULL, and only COUNT(column) skips NULLs. | One sentence in coding#fanout or coding#p2. | sql |
| SQL-013 | sql-window-lag; sql-nulls | Unchanged. No frame that leaves out the current row (`ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING`) and requires 3 earlier rows. No answer to the dashboard follow-up. The only `1 PRECEDING` frame is in the interval merge of coding#islands. | A drill in `coding-practice.js`, or a quiz next to dai-sql-11 in `site/data/q/sql.js`. Put the dashboard answer in bi#dashboard. Section 3, item 10, has the questions and answers. | sql, dash |
| SQL-018 | new:sql-security-grants | Unchanged. No SQL REVOKE in any data item, nothing on listing who holds what, and nothing on access that survives a revoke through another role, PUBLIC, ownership or a future grant. | A quiz beside snow-07 in `site/data/q/cloud.js`. Section 3, item 18. | warehouse |
| SQL-040 | sql-cte-subquery; sql-aggregation-having; sql-window-rank | Unchanged. No case compares an item's revenue today with its own average on earlier days, with a decision on whether days with no sales count as 0, then counts per department and takes the top 5 with ties. | A follow-up under coding#having, or an exercise in `site/data/scen/sql.js`. Section 3, item 9. | sql |
| SQL-045 | new:sql-data-validation; sql-aggregation-having | Unchanged. No check of an order rule between events: a return whose previous event for the same copy (LAG) is not a checkout, then the share by branch, then a saved data test. | An exercise in `site/data/scen/sql.js`, or a follow-up under dataeng#monitor. Section 3, item 16. | quality |
| SQL-051 | new:sql-debug; sql-dates-rolling | Narrowed. coding#debug now fixes the day boundary, COUNT(*) against COUNT(DISTINCT) and NULL users in a broken daily active users query. The partition fault is still missing: a filter on the event timestamp, or a function around the partition column, makes Hive read every partition. The fix is a range on the partition column itself. Pruning is taught in general (dataeng#scale, cloud-04), but not as a bug in a query. | A fourth fault in the daily active users example of coding#debug. | sql |
| SQL-062 | new:sql-reconcile; sql-dedup-latest; sql-joins | Unchanged. No case has copied rows on both sides that must be deduplicated with ROW_NUMBER, not summed, before the FULL OUTER JOIN. The money edge cases are not listed: refunds as negative rows, cents against floats, currency, posting date at a month edge, a tolerance agreed in advance. | A follow-up under coding#latest, or a data-ai twin of ae-q02 in `site/data/scen/sql.js`. Section 3, item 17. | reconcile |

### 5.3 Counts after

Overall, out of 86 scored rows (SQL-044 is still not scored):

| | Covered | Shallow | Missing |
|---|---|---|---|
| Before (sections 1 and 2) | 52 | 31 | 3 |
| After the new guides | 79 | 7 | 0 |

The role tag column also shrank. Before, the best item was not tagged for the row's role in 19 rows. Now that happens in 3:

- **SQL-071 (data-ai):** index basics and DELETE, TRUNCATE and DROP are still only in support items.
- **SQL-079 (analyst):** the analyst-tagged follow-up in coding#dates gives the rule (convert to the business time zone, then take the date). The SQL for it is still only in sol-sql-07 and bi#p47.
- **SQL-081 (analyst):** the first-event-then-never-followed case is still worked best in dai-sql-s07, which is data-ai and bi-ae.

The other 16 rows now have a coding or dataeng item with the role's tag: 007, 009, 010, 012, 016, 023, 026, 035, 042, 051, 063, 064, 066, 067, 078 and 083.

By topic tag. A row with several tags counts under each one, as in section 2.

| Topic tag | Rows scored | Covered before | Covered after | Shallow before | Shallow after | Missing before | Missing after |
|---|---|---|---|---|---|---|---|
| sql-aggregation-having | 24 | 18 | 22 | 5 | 2 | 1 | 0 |
| sql-joins | 16 | 10 | 14 | 6 | 2 | 0 | 0 |
| sql-dates-rolling | 15 | 9 | 14 | 6 | 1 | 0 | 0 |
| sql-window-rank | 14 | 10 | 13 | 4 | 1 | 0 | 0 |
| sql-nulls | 9 | 6 | 7 | 3 | 2 | 0 | 0 |
| sql-dedup-latest | 7 | 6 | 6 | 1 | 1 | 0 | 0 |
| sql-optimization | 7 | 3 | 7 | 4 | 0 | 0 | 0 |
| sql-cte-subquery | 6 | 3 | 5 | 3 | 1 | 0 | 0 |
| sql-gaps-islands | 5 | 1 | 5 | 4 | 0 | 0 | 0 |
| new:sql-anti-join | 4 | 3 | 4 | 1 | 0 | 0 | 0 |
| new:sql-set-logic | 4 | 4 | 4 | 0 | 0 | 0 | 0 |
| sql-running-total | 4 | 3 | 4 | 1 | 0 | 0 | 0 |
| sql-self-join | 4 | 0 | 4 | 4 | 0 | 0 | 0 |
| sql-window-lag | 4 | 2 | 3 | 2 | 1 | 0 | 0 |
| new:sql-debug | 3 | 0 | 2 | 3 | 1 | 0 | 0 |
| sql-explain-order | 3 | 2 | 3 | 1 | 0 | 0 | 0 |
| sql-fanout | 3 | 1 | 2 | 2 | 1 | 0 | 0 |
| new:sql-reconcile | 2 | 1 | 1 | 1 | 1 | 0 | 0 |
| new:sql-strings | 2 | 0 | 2 | 0 | 0 | 2 | 0 |
| sql-pivot | 2 | 2 | 2 | 0 | 0 | 0 | 0 |
| sql-retention-cohort | 2 | 1 | 2 | 1 | 0 | 0 | 0 |
| new:sql-data-validation | 1 | 0 | 0 | 1 | 1 | 0 | 0 |
| new:sql-date-spine | 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| new:sql-procedural | 1 | 0 | 1 | 0 | 0 | 1 | 0 |
| new:sql-scd-history | 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| new:sql-security-grants | 1 | 0 | 0 | 1 | 1 | 0 | 0 |
| new:sql-semi-join | 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| new:sql-share-of-total | 1 | 0 | 1 | 1 | 0 | 0 | 0 |
| sql-funnel | 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| sql-merge-upsert | 1 | 0 | 1 | 1 | 0 | 0 | 0 |

### 5.4 Gaps that remain, ranked

The tags are ordered by Shallow plus Missing rows after the new guides, and ties go by name. The seven rows in 5.2 are the whole list of work; a row with several tags shows up under each of them.

| Rank | Topic tag | Shallow + Missing | Rows |
|---|---|---|---|
| 1 | sql-aggregation-having | 2 | SQL-040, SQL-045 |
| 2 | sql-joins | 2 | SQL-007, SQL-062 |
| 3 | sql-nulls | 2 | SQL-007, SQL-013 |
| 4 to 13 | new:sql-data-validation, new:sql-debug, new:sql-reconcile, new:sql-security-grants, sql-cte-subquery, sql-dates-rolling, sql-dedup-latest, sql-fanout, sql-window-lag, sql-window-rank | 1 each | SQL-045, SQL-051, SQL-062, SQL-018, SQL-040, SQL-051, SQL-062, SQL-007, SQL-013, SQL-040 |

Suggested order of work, by what each row is worth:

1. **SQL-062.** A senior data engineer round about reconciling money; the follow-up asks about financial edge cases.
2. **SQL-040.** A recent Meta data engineer screen, from December 2026.
3. **SQL-013.** An Amazon BIE onsite question, with a dashboard follow-up.
4. **SQL-045.** A Meta data engineer screen.
5. **SQL-051 and SQL-007.** One sentence each.
6. **SQL-018.** A test item.

### 5.5 Noticed while checking

- **coding#debug, Hive note.** It says dynamic partition columns must come last in the SELECT, in the PARTITION() order, and that "Hive 3.0 and later relax this". The Hive manual says the partition columns must come last. From Hive 3.0.0 (HIVE-19083) you may leave out the PARTITION() clause, and Hive builds the partition spec itself. The column order rule is not dropped. Better wording: "From Hive 3.0 you may leave out the PARTITION() clause; the partition columns still come last." Source: [Hive Language Manual, DML](https://cwiki.apache.org/confluence/display/Hive/LanguageManual+DML).
- **Section 4, items 1 to 3, still stood when this section was written.** The evidence line in guide:dai-sql, the Less important tag on window functions in guide:ana-sql, and the alias sentence in guide:ana-sql were not changed since the first pass. Later the same day all three were changed: guide:dai-sql now gives the question-level count (14 of 87), guide:ana-sql tags window functions More important, and its alias sentence says "in PostgreSQL".

## 6. Final, after the second pass (2026-12-23)

The coding guide had a second pass and now has 38 topics and 77 drills, with the new file `coding-topics-5.js`. The 7 rows that section 5 left Shallow were scored again against the files as they are now, with the same rules. No item that a Covered row relied on was removed (checked: the coding and dataeng topics named in section 5 and snow-07 are all still there).

**Final counts, out of 86 scored rows (SQL-044 is not scored): 86 Covered, 0 Shallow, 0 Missing.** Before any new guide: 52, 31 and 3. After section 5: 79, 7 and 0. SQL-018 was scored last, after `dataeng#sfchange` gained the REVOKE material.

| ID | Section 5 | Final | Item |
|---|---|---|---|
| SQL-007 | Shallow | Covered | coding#fanout (COUNT(1) = 5 beside COUNT(*) and COUNT(b.k), tested), and the new COUNT(1) drill in coding-practice.js |
| SQL-013 | Shallow | Covered | coding#history (ROWS BETWEEN 3 PRECEDING AND 1 PRECEDING, judged only when the frame count is 3, NULL for an empty frame; follow-up on the dashboard) |
| SQL-018 | Shallow | Covered | dataeng#sfchange (SHOW GRANTS ON TABLE, TO ROLE, OF ROLE, TO USER and SHOW FUTURE GRANTS; REVOKE on all tables and on future tables, then a test as a user with only that role; why someone can still read after a REVOKE: another role, PUBLIC, ownership, a future grant; a drill), and the same case as a practice item in dataeng-practice.js |
| SQL-040 | Shallow | Covered | coding#history (today against the product's own earlier average, empty days as 0 or not, top 5 departments with RANK and ties) |
| SQL-045 | Shallow | Covered | coding#history (LAG per copy, IS DISTINCT FROM for the first event, share by branch from the copies table, saved as a dbt singular test) |
| SQL-051 | Shallow | Covered | coding#debug (the fourth fault: a filter on ts, or a function around the partition column, reads every partition; tested with EXPLAIN) |
| SQL-062 | Shallow | Covered | coding#reconcile (one row per id with ROW_NUMBER on both sides, then a FULL OUTER JOIN with a status; refunds, cents, currency, month edge, tolerance) |

Still not Covered: none. SQL-018 was the last row. `dataeng#sfchange` now teaches taking rights away and finding the path that still gives access. It is tagged for data-ai, the row's role. Keeping grants in code is the only part of section 3, item 18 that it does not cover. That was a natural next step, not a reported follow-up, so it does not count against the score.

Also fixed in the second pass: the Hive wording in coding#debug noted in 5.5. It now says that from Hive 3.0.0 the PARTITION() clause may be left out and the partition columns still come last, which matches the Hive manual.

The role tag notes in 5.3 still stand. No new item in the coding or dataeng guides covers time zone conversion syntax (AT TIME ZONE), TRUNCATE, or what an index is, so 3 rows still have their best item outside their role:

- SQL-071 (data-ai)
- SQL-079 (analyst)
- SQL-081 (analyst)

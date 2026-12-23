# Fact-check of the BI and analytics engineer role and its guide

On 2026-12-22, four AI reviewers who had not written the material each took one part and tried to prove it wrong. They compared it with the cited pages, and they ran the SQL, the Python and the dbt projects (dbt 1.12.8 and 2.0.20 with DuckDB, PostgreSQL 16, SQLite). They came back with 81 points. A few were found by two of them. The writer checked each one again, on the live page or by running it, before changing the text. All 81 are corrected.

| Part | Points | Of these, plainly wrong |
|---|---|---|
| SQL, dbt, star schemas, data checks, two numbers that disagree, light Python | 22 | 5 |
| Power BI, Tableau, Looker, metrics, dashboards, subscription numbers | 17 | 0 |
| Interview rounds, take-homes, business cases, statistics, the practice exercises, hiring stages | 21 | 4 |
| All 105 quiz questions, answered without the key, and the 49 quick questions | 21 | 2 |

**The blind quiz.** The fourth reviewer answered all 105 quiz questions before seeing the answers, 104 with high confidence and one with medium. All 105 matched the key. Eight questions had a setup that was unclear, or a second option that could be defended. They are reworded.

**What was run, and what was only read.** SQL, Python, dbt and the arithmetic were run. DAX, Tableau, Looker, Snowflake, BigQuery and Airflow were compared with their documentation. Nobody ran them. LookML passed a parser, which checks its form and not its results.

**What nobody could check.** Pages that refuse automated readers: Glassdoor, PracHub and Blind. The reports from there are marked on the site.

Each line says what the text said first, and what it says now.

## Wrong statements

1. **Replacing whole days on Snowflake.** Said that `insert_overwrite` replaces whole partitions. On Snowflake it replaces the whole table, so a model that selects only recent days would lose its history. On Spark and Databricks it does so when `partition_by` is not set.
2. **A ticket sales model.** One row was "a ticket sold", and refunds were extra rows with the same ticket. That breaks its own unique test. Now one row is a sale or a refund, and how full a show is comes from a count of 1 and -1.
3. **Three loads with a three-day lookback.** Said 12 rows and 194 kWh. The test had run one load twice. Three loads give 10 rows and 166 kWh.
4. **Microbatch in dbt.** Said that one day is the default batch. There is no default: dbt refuses to build the model without `batch_size`.
5. **Why a typo is type 1.** Said "a correction was never true". It is the misspelled name that was never right.
6. **A month cut in another time zone.** Said that it is off by its first and last evening. The UTC month gains the last evening of the month before, and loses its own last evening.
7. **A Looker total that grows with a new field.** Blamed a missing primary key. Without a key, Looker usually hides the measures. The common cause is a `relationship` that is wrong, or missing and then read as `many_to_one`.
8. **A join with `BETWEEN` and an empty end date.** Said that the total becomes $26. That needs a far-future date in place of the empty one. With the empty date, the current rows match nothing and the total is $15.
9. **How one person prepared.** Printed the author's advice to readers as what the author did. Now it says what happened: an AI assistant was allowed, the SQL was written without it, and it helped with Python syntax.
10. **Another person's practice.** Said one practice site. It was two.
11. **The date of an employer's AI rules.** Said May 2026. The page says July 10, 2025.

## Misleading, out of date, or true only sometimes

**SQL, dbt and pipelines**

- A failed test does not stop the run. dbt skips what depends on it and builds the rest, and the bad table itself is already there.
- `{% if execute %}` does not protect data: `dbt compile` still runs the statement inside it.
- `max(loaded_at)` is null on an empty table, so nothing ever loads. The filter now has a `coalesce`.
- Airflow 3 does not fill in missed dates by default. Airflow 2 does.
- `LAST_VALUE` on Snowflake covers the whole window by default. In most other databases it stops at the current row and its ties.
- A running total takes in tied rows only when no frame is written, and Redshift asks for a frame.
- The check strategy of a snapshot records the run time, unless you give it `updated_at`.
- dbt's own advice is to clean data before a snapshot, in an ephemeral or staging model.
- Dashboards cannot read an ephemeral model at all.
- A type 3 column usually keeps one step of history, not always.
- With type 2, look at how the table stores the end date before you leave it out of the join.
- A model without a key repeats rows only if the same rows are loaded again.
- Intermediate models often keep the grain. Changing it is one of three uses.
- `LIMIT` and the cost of a query: true for BigQuery's on-demand price, not for capacity.
- Snowflake's credits per hour are those of first-generation warehouses. New ones are Gen2 in most regions, with other rates.

**Numbers that disagree**

- A time zone moves sales on every day. Only the orders that one side is missing gather at the edges of the month.
- `SUM(DISTINCT ...)` looks right for each station in the example, by luck. The grand total shows the fault.
- A repeated session raised revenue as well as energy, and the exercise named only the energy.
- Check nulls in the filtered column too, not only in the join key.

**Power BI, Tableau, Looker and metrics**

- "Test as role" uses the tester's own identity when a rule asks who is signed in.
- A new manager needs a place in the security group as well as a row in the table.
- Hourly refresh needs Premium or Fabric. Shared capacity allows 8 a day.
- Tableau can reload a recent period in an incremental refresh since version 2024.2.
- A calculated column is stored in Import mode, not in DirectQuery.
- Steps that do not fold can also run in the Power BI service.
- SSAS is the product for a company's own server. The engine is called Analysis Services.
- Month-end balances can be added across stations, not across months.
- Five movements explain recurring revenue in one currency. With several, exchange rates are the sixth.
- A context filter runs before the other filters in the view, and after extract and data source filters.

**Rounds and hiring stages**

- Capital One's official stages now include the online test and the day with two or three more cases.
- incident.io's skills interview has a made-up case as well as the take-home. Its technical call is about past work, with the questions published in advance.
- GitLab's page was edited in October 2026, but its hiring steps read the same as in March 2023. It does not say what the calls cover.
- GitLab's AI rule for take-homes is stricter than its rule for technical assessments.
- "Timed SQL comes first in nearly every story" was three stories of six.
- One of the six people does not report an offer, so the title no longer says so.
- Amazon does give a length for its phone screen, and a live code link.
- Glassdoor was not left out. It was read as search summaries, and the start page now says that.

## Sources that did not carry the sentence

Temp tables are on Amazon's page and not in its video. A tax publication stood behind deferred revenue, and a page without the formula behind yearly recurring revenue; both now cite a page that says it. Kimball's page on additive facts replaces the one on snapshots. dbt recommends wide tables more broadly than the text said. The rule on leaving out test rows is our advice. Power BI's usage report covers 30 days, not a quarter. Microsoft's reason for putting a security rule on a dimension is speed. The prep company's list of scores is about take-homes. Amazon's page does not say that its online assessment is timed. incident.io's page does not name an audience, and it asks for a recommendation. The share of ads that ask for SQL now has its date.

## Quiz questions that were reworded

Two options could be defended, or the setup did not fit: the key of the fees table, the best place for a shared rule, the top 3 filter in Tableau, active drivers by month (a chart has no total row), late data in Looker, row access in Looker, orders that only one report has, and false alarms from 200 checks. One SQL exercise now also accepts `USING`.

## The 45 older questions with new options

45 of the 122 older questions that this role shows had a right option that was clearly the longest. They have new options, with the same ids, order and right answers. A fifth reviewer answered them without the key: all 45 matched. The review also found ten wordings to correct, some of them older than this change:

- An explanation read a small p-value as "the effect is unlikely to be zero". It says that such data would be unusual if the true effect were zero.
- "Splitting jobs hides the cycle" was false. dbt builds one graph for the whole project, so every job stops with "Found a cycle", even with `--select`. Run again to confirm, on dbt 1.12.8.
- For stopping a test early, "the threshold itself is fine" was wrong. Repeated looks need a stricter limit than 0.05.
- Two questions did not name a database, and the answer depends on it: `LAST_VALUE` without a frame (Snowflake covers the whole window), and a bare column next to `MAX` (SQLite accepts it, PostgreSQL rejects it). Both now say PostgreSQL.
- A filter with `>=` doubles the last day only if the column holds a date. The example now uses a date.
- A second option could be defended for keeping an old address: storing it on each transaction. The question now asks for the design of the dimension.
- Equal row counts do not prove that no rows are missing.
- Three smaller ones: what a coverage table gets one row for, a reason that said "again" before the first mention, and a discount rate that did not say which sales it divides by.

Three options that nobody would pick were replaced, and words such as "always" and "only" were taken out of wrong options where they gave the answer away.

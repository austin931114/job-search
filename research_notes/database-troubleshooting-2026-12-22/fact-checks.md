# Fact checks behind `research/22-database-troubleshooting-2026-12-22.md`

Checked on 2026-12-22, in four ways:

1. **Votes.** A research run picked 25 claims from the pages it read. Three separate AI agents each tried to disprove every claim from its source. A claim fails if two of them succeed. **All 25 held:** 24 by three votes and one by two.
2. **Full read.** Five other AI agents each took a part of the finished guide and tried to prove it wrong, using the cited pages and their own PostgreSQL servers. They reported **84 problems**: 18 in the introduction and topics 1 to 3, 12 in topics 4 to 7, 20 in topics 8 to 10, 18 in topics 11 to 14, and 16 in topics 15 and 16 and the extra scenarios. Each one was checked again against its page or in a test before the guide was corrected.
3. **Tests.** Every PostgreSQL query and Python snippet in the guide was run on PostgreSQL 16.15 with made-up data.
4. **Scripts.** They ran every SQL block again on the final text, compared the numbers and setting names in cited sentences with the saved pages, and opened every link in the guide. All of them worked except three Glassdoor pages, which block automated readers.

## Corrections that matter most

These would have been wrong in an interview, or unsafe in a real case.

| Where | What the draft said | What the guide says now |
|---|---|---|
| 1. Method | The session query hid other users' sessions from an ordinary login, so a busy server could look idle. | Run it as a role with `pg_monitor`. |
| 2. Plans | The export in scenario 2 "outgrew its memory" last month, but its data had passed that size long before. | A memory setting was lost in a move to a new server. |
| 3. Indexes | "`LIKE 'smith%'` can use a normal index." | In PostgreSQL, only if the database uses the C locale. Otherwise it needs `text_pattern_ops`. |
| 3. Indexes | "Drop an invalid index and try again." | First check that it isn't still being built. |
| 4. Statistics | "A nightly load that adds 5% never triggers the refresh." | Changes add up, so the second or third load triggers it. |
| 5. N+1 | `joinedload` looked twice as slow as `selectinload`. That was the cost of its first run. | Medians of 20 runs: about the same. |
| 6. Locks | MongoDB retries write conflicts for you. | Only outside a transaction. Inside one, a conflict aborts it. |
| 8. Vacuum | The query for old transactions missed the session that caused the problem. | It now checks `backend_xid` and `backend_xmin`. |
| 9. Isolation | Scenario 9 charged credits after the model call, so a user with too few credits still got an answer. | Reserve the credits before the call. |
| 10. Pools | In scenario 10, the model call was shorter than the wait for a connection, so the errors could not happen as told. | 40-second calls against a 30-second wait. |
| 11. Timeouts | "A server-wide `statement_timeout` breaks the nightly backup." | `pg_dump` turns the timeout off for itself. Index builds, migrations and reports do break. |
| 12. Lag | "Not sent" means the primary is overloaded. | A slow network shows up there too. In the test, 62 MB waited under "not sent". |
| 13. Failover | In scenario 13, a connection pool stayed broken for 15 minutes. A SQLAlchemy pool recovers after one failure. | The app used one connection and never opened a new one. |
| 13. Failover | MongoDB's default write concern always protects confirmed writes. | Not with one primary, one secondary and an arbiter. |
| 14. Restores | "On most managed services, a restore creates a new database." | Supabase replaces the live one, and Atlas wipes the cluster you restore into. |
| 14. Restores | The command that copied a table back could stop halfway and still report success. | Dump to a file, then load it in one transaction. |
| 15. Storage | "RDS storage can never be made smaller." | Not in place, but a blue/green deployment can do it. |
| 16. Engines | The fix for a hot DynamoDB key was a new key, which means moving all the data. | Adding a number to the date is the quick fix. |
| Scenario 21 | `SHOW LOCKS` finds who is blocking a Snowflake load. | Only with `IN ACCOUNT`. Without it, you see your own locks. |
| Scenario 25 | A better index always fixes the slow list. | The planner can ignore it. The research run's writer found this, and a second test confirmed it. |

One posting count was also wrong. A keyword search had counted "replicate customer issues" as database replication, so replication went from 10 roles to 9.

## The 25 claims that were voted on

They cover hiring pages, slow queries, statistics and N+1. The other topics rest on official documentation and the full read above.

| Claim | Votes that it holds | Source |
|---|---|---|
| GitLab's support interview includes a 90-minute technical session with live broken systems and customer scenarios, over SSH from your own terminal. | 3 of 3 | [link](https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/hiring/interviewing/customer-support-interviewing.md) |
| GitLab names PostgreSQL as one of four things to review, next to Linux, SSH and Git. It doesn't say which database topics come up. | 3 of 3 | [link](https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/hiring/interviewing/customer-support-interviewing.md) |
| Percona's application form for its MongoDB support role has 19 questions. Six need written technical answers, and none is a coding problem. (Read on a copy of the posting. The guide links to Percona's own page.) | 3 of 3 | [link](https://freehire.me/jobs/mongodb-database-support-engineer-remote-percona-ri4go7vc) |
| The same Percona role asks for query optimization, index tuning, backups, replica sets and sharding. It doesn't name locks, isolation levels or connection pools. | 2 of 3 | [link](https://freehire.me/jobs/mongodb-database-support-engineer-remote-percona-ri4go7vc) |
| Supabase's database support posting names autovacuum, WAL growth, long-running transactions and table bloat. They are fit criteria, not hard requirements. | 3 of 3 | [link](https://builtin.com/job/database-support-engineer-amer/8020793) |
| The same Supabase posting lists fast SQL and query optimization. It doesn't name EXPLAIN plans, indexes, statistics or N+1. | 3 of 3 | [link](https://builtin.com/job/database-support-engineer-amer/8020793) |
| In a PostgreSQL plan, the most important check is usually whether estimated rows are close to actual rows. Cost and time use different units. | 3 of 3 | [link](https://www.postgresql.org/docs/19/using-explain.html) |
| PostgreSQL's `EXPLAIN ANALYZE` really runs the statement. Roll back afterwards if it changes data. | 3 of 3 | [link](https://www.postgresql.org/docs/19/using-explain.html) |
| When a plan step runs more than once, its time and rows are averages per run. Multiply by `loops`. | 3 of 3 | [link](https://www.postgresql.org/docs/19/using-explain.html) |
| A condition on a column that isn't in the index shows as `Filter`, not `Index Cond`. It lowers the rows returned, not the rows visited. | 3 of 3 | [link](https://www.postgresql.org/docs/19/using-explain.html) |
| In MySQL's `EXPLAIN`, `ALL` means a full table scan, and it's last in the manual's list of access types from best to worst. | 3 of 3 | [link](https://dev.mysql.com/doc/refman/8.4/en/explain-output.html) |
| In MySQL's `EXPLAIN`, an empty `possible_keys` means no index fits the query. | 3 of 3 | [link](https://dev.mysql.com/doc/refman/8.4/en/explain-output.html) |
| For InnoDB, `rows` is an estimate. `rows` times `filtered` gives the rows passed to the next table. | 3 of 3 | [link](https://dev.mysql.com/doc/refman/8.4/en/explain-output.html) |
| Missing statistics can give MySQL a worse join plan. The manual calls the rows column an educated guess. | 3 of 3 | [link](https://dev.mysql.com/doc/refman/8.4/en/explain-output.html) |
| In PostgreSQL, columns that go together are a common cause of bad plans, because the planner treats conditions as independent. | 3 of 3 | [link](https://www.postgresql.org/docs/19/planner-stats.html) |
| PostgreSQL's row estimates come from statistics that `ANALYZE` updates, and they are always approximate. | 3 of 3 | [link](https://www.postgresql.org/docs/19/planner-stats.html) |
| `pg_stat_statements` has to be loaded at server start, so turning it on needs a restart. | 3 of 3 | [link](https://www.postgresql.org/docs/19/pgstatstatements.html) |
| `pg_stat_statements` groups queries that differ only in their constant values. | 3 of 3 | [link](https://www.postgresql.org/docs/19/pgstatstatements.html) |
| The documentation's own example ranks statements by total time. | 3 of 3 | [link](https://www.postgresql.org/docs/19/pgstatstatements.html) |
| Sentry says that running queries in a loop can be many times slower than one query, and that it often happens with ORMs. | 3 of 3 | [link](https://docs.sentry.io/product/issues/issue-details/performance-issues/n-one-queries) |
| Sentry's example: a page with ten books and their authors runs 11 queries. | 3 of 3 | [link](https://docs.sentry.io/product/issues/issue-details/performance-issues/n-one-queries) |
| In Django, `select_related` turns those 11 queries into one. | 3 of 3 | [link](https://docs.sentry.io/product/issues/issue-details/performance-issues/n-one-queries) |
| MySQL's first step for a badly planned join is `ANALYZE TABLE`. `FORCE INDEX` comes after that. | 3 of 3 | [link](https://dev.mysql.com/doc/refman/8.4/en/analyze-table.html) |
| For InnoDB, `ANALYZE TABLE` samples each index, so it's fast but not exact, and two runs can differ. | 3 of 3 | [link](https://dev.mysql.com/doc/refman/8.4/en/analyze-table.html) |
| MySQL's manual says to run `ANALYZE TABLE` after big changes to indexed columns. | 3 of 3 | [link](https://dev.mysql.com/doc/refman/8.4/en/analyze-table.html) |

The claim with two votes: one agent pointed out that the application form on the same page does touch read concern, which is close to isolation levels. The guide says so in topic 9.

## What the tests showed

| Test | Result |
|---|---|
| A server-wide `statement_timeout` of 20 ms | `pg_dump` finished. A normal query and `CREATE INDEX` were cancelled |
| A lock timeout during an `UPDATE` of 1,000 rows | It fired after 899 rows |
| Network limited to 2 MB per second | 62 MB showed as "not sent", under 2 MB as "sent, not received" |
| Replay blocked, primary quiet | `replay_lag` showed 3.2 seconds after 12 seconds |
| Primary crashes while changes are received but not replayed | The promoted replica had all 30 rows |
| Server restart with 5 pooled connections | SQLAlchemy failed 1 of 12 requests, and none with `pool_pre_ping=True` |
| Old server goes silent without closing | The `pool_pre_ping` check itself was still waiting after 20 seconds |
| Dump cut off halfway, piped into `psql` | 938 of 1,500 rows, no primary key, and exit code 0 |
| New `(account_id, created_at DESC)` index on 2 million rows | Used when each account held 1% of the rows or less, ignored at 2% and 5% |
| 20 requests with a slow call, pool of 15 | 5 failed while holding the connection. All 20 worked when they released it first |

## What was not checked

- MySQL, MongoDB, Snowflake, DynamoDB and RDS behavior was compared with documentation only. None of it was run.
- The three Glassdoor pages were seen only as search summaries.
- The importance tags are judgments. No source measures how often a topic is asked.

## Posting counts

`posting-counts.csv` in this folder lists the 25 support roles, with an example link and a 1 or 0 for each topic. The counts come from public job boards on 2026-12-22.

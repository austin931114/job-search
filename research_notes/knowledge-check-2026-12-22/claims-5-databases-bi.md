# Checked claims, part 5: databases, BI and analytics engineering

Date of the check: 2026-12-22. 389 claims checked on a page. F numbers point to findings_5.jsonl, in the order of its lines.

| id | claim in short | holds / wrong / outdated / unclear | source link |
|---|---|---|---|
| db#t-slowcase | pg_stat_statements is loaded at server start and keeps 5,000 statements | holds | https://www.postgresql.org/docs/current/pgstatstatements.html |
| db#t-slowcase | Performance Insights ended July 31, 2026, Database Insights replaces it | holds | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Database-Insights.html |
| db#t-slowcase | AWS names four likely causes when nothing changed | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/PostgreSQL.InitialTroubleshooting.html |
| db#t-slowcase | GitLab and PostHog interview with realistic cases | holds | https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/ https://posthog.com/handbook/people/hiring-process/support-hiring |
| db/drill 3 | pg_monitor is needed to read other users' statements | holds | https://www.postgresql.org/docs/current/pgstatstatements.html |
| db/drill 4 | many NULLs in a unique column in PostgreSQL, one in SQL Server | holds | https://www.postgresql.org/docs/current/ddl-constraints.html https://learn.microsoft.com/en-us/sql/relational-databases/tables/unique-constraints-and-check-constraints?view=sql-server-ver16 |
| db/drill 8 | a materialized view is stale until it is refreshed in PostgreSQL | holds | https://www.postgresql.org/docs/current/rules-materializedviews.html |
| db#t-dbtypes | AWS lists the database question in its early-career advice | holds | https://aws.amazon.com/blogs/training-and-certification/landing-your-early-cloud-career-role-blog-2-solidifying-your-technical-toolkit-for-your-interview/ |
| db#t-parts | 8 KB pages, 8 pages make an extent in SQL Server | holds | https://learn.microsoft.com/en-us/sql/relational-databases/pages-and-extents-architecture-guide?view=sql-server-ver16 |
| db#t-pool | max_connections is typically 100 and needs a restart | holds | https://www.postgresql.org/docs/current/runtime-config-connection.html |
| db#t-pool | three connections are kept for superusers | holds | https://www.postgresql.org/docs/current/runtime-config-connection.html |
| db#t-pool | MySQL's default is 151 connections (same in 9.7) | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/server-system-variables.html https://docs.oracle.com/cd/E17952_01/mysql-9.7-en/server-system-variables.html |
| db#t-pool | QueuePool size 5, overflow 10, timeout 30 s, pre_ping and recycle | holds | https://docs.sqlalchemy.org/en/21/core/pooling.html https://docs.sqlalchemy.org/en/21/errors.html |
| db#t-pool | PgBouncer transaction mode breaks SET and LISTEN | holds | https://www.pgbouncer.org/features.html |
| db#t-pool | RDS Proxy pins a client that uses SET | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy-pinning.html |
| db#t-pool | .NET keeps one pool per exact connection string | holds | https://learn.microsoft.com/en-us/sql/connect/ado-net/sql-server-connection-pooling |
| db#t-plans | work_mem is 4 MB per sort or hash step, a hash may use twice that | holds | https://www.postgresql.org/docs/current/runtime-config-resource.html |
| db#t-plans | times are per loop, sending rows to the client is not included | holds | https://www.postgresql.org/docs/current/using-explain.html |
| db#t-plans | MySQL shows a full scan as type: ALL | outdated since 9.5 (F1) | https://docs.oracle.com/cd/E17952_01/mysql-9.7-relnotes-en/news-9-5-0.html https://raw.githubusercontent.com/mysql/mysql-server/mysql-9.7.0/sql/sys_vars.cc |
| db/command 3 | EXPLAIN ANALYZE runs the statement in MySQL too | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/explain.html |
| db#t-indexes | leading column rule; skip scan from version 18 only pays with few leading values | holds | https://www.postgresql.org/docs/current/indexes-multicolumn.html |
| db#t-indexes | a covering index works well only if vacuum keeps up (19 also lets scans set the all-visible bit, vacuum still matters) | holds | https://www.postgresql.org/docs/current/indexes-index-only-scans.html https://www.postgresql.org/docs/current/routine-vacuuming.html https://www.postgresql.org/docs/19/release-19.html |
| db#t-indexes | CREATE INDEX blocks writes in PostgreSQL; CONCURRENTLY can leave an invalid index and cannot run in a transaction | holds | https://www.postgresql.org/docs/current/sql-createindex.html |
| db#t-indexes | a text column compared with a number stops the index in MySQL | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/type-conversion.html |
| db/idea 4 | index order: equality, sort, range | holds | https://www.mongodb.com/docs/manual/tutorial/equality-sort-range-guideline/ |
| db#t-blocking | pg_blocking_pids lists soft blocks too | holds | https://www.postgresql.org/docs/current/functions-info.html |
| db#t-blocking | an InnoDB row wait ends after 50 s with error 1205 (same in 9.7) | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-parameters.html |
| db#t-blocking | lock_wait_timeout is one year by default (same in 9.7) | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/server-system-variables.html https://docs.oracle.com/cd/E17952_01/mysql-9.7-en/server-system-variables.html |
| db/command 2 | ANALYZE does not block reads or writes; TRUNCATE locks everyone out; a deadlock aborts one side | holds | https://www.postgresql.org/docs/current/explicit-locking.html |
| db#t-cantconnect | runbook AWSSupport-TroubleshootConnectivityToRDS exists and checks the path | holds | https://repost.aws/knowledge-center/rds-cannot-connect |
| db#t-replica | max_slot_wal_keep_size has no limit by default | holds | https://www.postgresql.org/docs/current/runtime-config-replication.html |
| db#t-replica | pg_rewind copies only what differs | holds | https://www.postgresql.org/docs/current/app-pgrewind.html |
| db#t-replica | logical replication does not copy schema changes | holds | https://www.postgresql.org/docs/current/logical-replication-restrictions.html |
| db#t-migrate | the ID counters (sequences) must be checked after a move. PostgreSQL 19 can publish sequences, but ongoing changes still do not follow; ALTER SUBSCRIPTION ... REFRESH SEQUENCES copies them again | holds | https://www.postgresql.org/docs/current/logical-replication-restrictions.html https://www.postgresql.org/docs/19/release-19.html |
| db#t-replica | MongoDB: majority vote, first sync, then oplog | holds | https://www.mongodb.com/docs/manual/core/replica-set-elections/ https://www.mongodb.com/docs/manual/core/replica-set-sync/ |
| db#t-lag | 30 s delay, then conflict with recovery | holds | https://www.postgresql.org/docs/current/runtime-config-replication.html https://www.postgresql.org/docs/current/hot-standby.html |
| db#t-lag | hot_standby_feedback can hold back vacuum on the primary | holds | https://www.postgresql.org/docs/current/hot-standby.html |
| db#t-lag | sent, flush and replay positions | holds | https://www.postgresql.org/docs/current/warm-standby.html |
| db#t-lag | Seconds_Behind_Source can be 0 on a slow network, NULL when stopped | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/show-replica-status.html |
| db#t-lag | a table without a useful index is read in full on the MySQL replica | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/replication-features-row-searches.html |
| db#t-lag | Aurora lag is well under 100 ms | holds | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Replication.html |
| db#t-backup | RDS uploads logs every five minutes; the restore is a new instance | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html |
| db#t-backup | a restored RDS copy gets the default groups unless you choose | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html |
| db#t-backup | a restored copy loads data in the background | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html |
| db#t-backup | RDS keeps backups up to 35 days | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html |
| db#t-backup | GitLab's dumps had been failing in 2017 | holds | https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/ |
| db#t-backup | a quick estimate is a red flag for one interviewer | holds | an interviewer's public list for database administrators, 2019 (no link: the address holds a private person's handle) |
| db#t-migrate | DMS creates tables and primary keys, little else | holds | https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Troubleshooting.html https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html |
| db#t-migrate | LOBs are cut at 32 KB by default | holds | https://docs.aws.amazon.com/dms/latest/userguide/CHAP_BestPractices.html |
| db#t-migrate | CDCLatencySource and CDCLatencyTarget | holds | https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Troubleshooting_Latency.html |
| db#t-migrate | DMS waits for the commit before it sends a transaction | holds | https://repost.aws/knowledge-center/dms-high-source-latency |
| db#t-migrate | MySQL source: binlog_format ROW and automatic backups | holds | https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.MySQL.html |
| db#t-migrate | a slot stays behind on a PostgreSQL source | holds | https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Source.PostgreSQL.html |
| db#t-migrate | DMS can mean Developer and Mobile Services | holds | https://atoz.amazon/en-us/jobs/job/10604685 (the area's full name) https://aws.amazon.com/jp/careers/teams/supportengineering/ (DMS as the name of a support area) |
| db#t-migrate | the AWS posting names migrations | holds | https://www.amazon.jobs/en/jobs/10629585/cloud-support-engineer-databases |
| db#t-joins | a WHERE filter cancels a left join (also run) | holds | https://www.postgresql.org/docs/current/queries-table-expressions.html |
| db#t-joins | NOT IN with one NULL returns nothing (also run) | holds | https://www.postgresql.org/docs/current/functions-subquery.html |
| db#t-grouping | WHERE before, HAVING after grouping (also run) | holds | https://www.postgresql.org/docs/current/tutorial-agg.html |
| db#t-acid | DynamoDB transactions fail on conflict and must be retried | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html |
| db#t-acid | Redis MULTI and EXEC do not undo | holds | https://redis.io/docs/latest/develop/using-commands/transactions/ |
| db#t-keys | a foreign key creates no index on the child table in PostgreSQL | holds | https://www.postgresql.org/docs/current/ddl-constraints.html |
| db#t-keys | Snowflake does not enforce primary keys on standard tables | holds | https://docs.snowflake.com/en/sql-reference/constraints-overview |
| db#t-wal | a checkpoint every 5 minutes or about 1 GB of WAL | holds | https://www.postgresql.org/docs/current/wal-configuration.html |
| db#t-wal | innodb_force_recovery 4 and up can damage data | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/forcing-innodb-recovery.html |
| db#t-wal | SQL Server has three recovery models | holds | https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/recovery-models-sql-server?view=sql-server-ver16 |
| db#t-stats | autoanalyze at about 10% | holds | https://www.postgresql.org/docs/current/runtime-config-vacuum.html |
| db#t-stats | a generic plan is possible after five runs | holds | https://www.postgresql.org/docs/current/sql-prepare.html |
| db#t-deadlock | 1205 undoes the statement, 1213 the transaction (same in 9.7) | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-error-handling.html |
| db#t-deadlock | SHOW ENGINE INNODB STATUS shows only the latest deadlock | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-deadlocks-handling.html |
| db#t-deadlock | an update without an index locks every row it reads in InnoDB | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-locks-set.html |
| db#t-isolation | Read Committed is the default in PostgreSQL, SQL Server and Oracle | holds | https://www.postgresql.org/docs/current/transaction-iso.html https://learn.microsoft.com/en-us/sql/t-sql/statements/set-transaction-isolation-level-transact-sql?view=sql-server-ver16 https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-concurrency-and-consistency.html |
| db#t-isolation | Repeatable Read is the default in MySQL, one snapshot for plain reads | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-transaction-isolation-levels.html |
| db#t-isolation | PostgreSQL's Repeatable Read fails with 40001, MySQL updates the newest version | holds | https://www.postgresql.org/docs/current/transaction-iso.html https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-consistent-read.html |
| db#t-isolation | only Serializable catches two doctors who both sign off (write skew) | misleading: true in PostgreSQL, false in Oracle (F2) | https://docs.oracle.com/en/database/oracle/oracle-database/19/adfns/sql-processing-for-application-developers.html https://www.postgresql.org/docs/current/transaction-iso.html |
| db#t-isolation | DynamoDB reads are eventually consistent by default | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html |
| db#t-vacuum | 20% of the table, cap of 100 million dead rows from version 18 | holds | https://www.postgresql.org/docs/current/runtime-config-vacuum.html |
| db#t-vacuum | space is not returned, VACUUM FULL blocks, writes stop near wraparound | holds | https://www.postgresql.org/docs/current/routine-vacuuming.html |
| db#t-vacuum | REPACK (CONCURRENTLY) in version 19 | holds | https://www.postgresql.org/docs/current/sql-repack.html |
| db#t-login | pg_hba.conf: the first match wins, a reload is needed | holds | https://www.postgresql.org/docs/current/auth-pg-hba-conf.html |
| db#t-login | rds.force_ssl is 1 from version 15 | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/PostgreSQL.Concepts.General.SSL.html |
| db#t-login | 18456 state 8 is a wrong password, hidden from the client | holds | https://learn.microsoft.com/en-us/sql/relational-databases/errors-events/mssqlserver-18456-database-engine-error?view=sql-server-ver16 |
| db#t-timeouts | PostgreSQL's query timeouts are off by default; a lock wait counts toward the statement timeout | holds | https://www.postgresql.org/docs/current/runtime-config-client.html |
| db#t-timeouts | server has gone away: idle too long or packet too large; 8 hours | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/gone-away.html |
| db#t-bigresult | 9,001 bytes in a VPC, 1,500 over an internet gateway or VPN | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/network_mtu.html |
| db#t-bigresult | a NAT gateway forgets a connection after 350 seconds | holds | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html |
| db#t-bigresult | Redshift documents the hang | holds | https://docs.aws.amazon.com/redshift/latest/mgmt/troubleshooting-connections.html |
| db#t-failover | 60 to 120 seconds, Java DNS cache of 60 seconds or less | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html |
| db#t-failover | a single standby is synchronous and not readable | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html |
| db#t-failover | Aurora fails over in under a minute as a rule | holds | https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html |
| db#t-failover | MongoDB election within 12 seconds, rollback unless a majority confirmed | holds | https://www.mongodb.com/docs/manual/core/replica-set-elections/ https://www.mongodb.com/docs/manual/core/replica-set-rollbacks/ |
| db#t-corrupt | restore first, REPAIR_ALLOW_DATA_LOSS last | holds | https://learn.microsoft.com/en-us/sql/t-sql/database-console-commands/dbcc-checkdb-transact-sql?view=sql-server-ver16 |
| db#t-corrupt | pg_amcheck needs the amcheck extension | holds | https://www.postgresql.org/docs/current/app-pgamcheck.html |
| db#t-corrupt | an interviewer asks about causes of corruption | holds | https://joeydantoni.com/2021/05/19/senior-sql-server-dba-job-interview-questions-2021/ |
| db#t-upgrade | RDS blockers, ANALYZE, ALTER EXTENSION UPDATE, a snapshot only if backups are on | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.PostgreSQL.MajorVersion.Process.html |
| db#t-upgrade | pg_upgrade --check; statistics are carried over from version 18 | holds | https://www.postgresql.org/docs/current/pgupgrade.html |
| db#t-upgrade | a blue/green switch takes under a minute | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments-overview.html |
| db#t-ddl | a constant default needs no rewrite; NOT VALID, then VALIDATE with a weaker lock | holds | https://www.postgresql.org/docs/current/sql-altertable.html |
| db#t-ddl | MySQL's ALTER TABLE commits what came before | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/implicit-commit.html |
| db#t-ddl | GitLab's database engineers review migrations | holds | https://handbook.gitlab.com/job-description-library/engineering/infrastructure/database-reliability-engineer/ |
| db#t-disk | RDS storage cannot shrink in place, blue/green can | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.ModifyingExisting.html https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/blue-green-deployments-creating.html |
| db#t-disk | autoscaling has a maximum and waits between increases | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.Autoscaling.html |
| db#t-iostat | gp3 under 400 GiB has a fixed 3,000 IOPS, 12,000 from 400 GiB | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Storage.html |
| db#t-iostat | BurstBalance for smaller gp2 volumes | holds | https://repost.aws/knowledge-center/rds-latency-ebs-iops-bottleneck |
| db#t-iostat | iostat -y, aqu-sz, percent util on SSD | holds | https://man7.org/linux/man-pages/man1/iostat.1.html |
| db#t-iostat | vmstat r, b, wa, st | holds | https://man7.org/linux/man-pages/man8/vmstat.8.html |
| db#t-memory | Out of memory: Killed process | holds | https://www.postgresql.org/docs/current/kernel-resources.html |
| db#t-memory | some swap on RDS is normal | holds | https://repost.aws/knowledge-center/troubleshoot-rds-swap-memory |
| db#t-names | tempdb is created at every start and holds the version store | holds | https://learn.microsoft.com/en-us/sql/relational-databases/databases/tempdb-database?view=sql-server-ver16 |
| db#t-names | Oracle: a switchover loses nothing, a failover is for a dead primary; AWR | holds | https://docs.oracle.com/en/database/oracle/oracle-database/19/sbydb/introduction-to-oracle-data-guard-concepts.html https://docs.oracle.com/en/database/oracle/oracle-database/19/tgdba/gathering-database-statistics.html |
| db#t-nosql | a Query or Scan returns at most 1 MB | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.Pagination.html |
| db#t-nosql | about 1,000 writes per second per partition | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html |
| db#t-nosql | the throttling reason names table, index or key range | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/throttling-diagnosing-workflow.html |
| db#t-nosql | a Redis primary without disk comes back empty | holds | https://redis.io/docs/latest/operate/oss_and_stack/management/replication/ |
| db#t-nosql | a MongoDB member too old for the oplog needs a resync | holds | https://www.mongodb.com/docs/manual/tutorial/resync-replica-set-member/ |
| db#t-cpu | SQL Server: CPU time against total time; sqlservr first | holds | https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/troubleshoot-slow-running-queries https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/troubleshoot-high-cpu-usage-issues |
| db/pattern sometimes/some-slow | lock waits can be logged (on by default since version 19) | holds | https://www.postgresql.org/docs/current/runtime-config-logging.html |
| db/idea 15 | "I don't know" is better than faking | holds | https://www.red-gate.com/blog/database-devops/overcome-the-top-3-mistakes-in-preparing-for-a-dba-interview/ |
| bi/idea 3 | Amazon: write the requirements first and keep asking questions | holds | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer |
| bi/idea 5 | the grain is "the pivotal step" | holds | https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/ |
| bi#t-star | four design steps | holds | https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/four-4-step-design-process/ |
| bi#t-star | surrogate keys; the date dimension is the exception | holds | https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/dimension-surrogate-key/ |
| bi#t-star | additive, semi-additive, non-additive | holds | https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/additive-semi-additive-non-additive-fact/ |
| bi#t-star | periodic, accumulating and factless facts | holds | https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/periodic-snapshot-fact-table/ https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/accumulating-snapshot-fact-table/ https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/factless-fact-table/ |
| bi#t-star | conformed dimensions, drilling across, bus matrix | holds | https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/conformed-dimension/ https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/enterprise-data-warehouse-bus-matrix/ |
| bi#t-star | late-arriving dimension rows | holds | https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/late-arriving-dimension/ |
| bi#t-star | 1,440 or 86,400 rows for time of day; YYYYMMDD keys | holds | https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-dimension-tables |
| bi#t-star | GitLab's analytics engineer page asks for Kimball | holds | https://handbook.gitlab.com/job-description-library/marketing/enterprise-data/analytics-engineer/ |
| bi#t-sql | the default frame ends at the last tied row (also run) | holds | https://www.postgresql.org/docs/current/functions-window.html |
| bi#t-sql | Snowflake's LAST_VALUE covers the whole window | holds | https://docs.snowflake.com/en/sql-reference/functions/last_value |
| bi#t-sql | a Redshift running total needs a frame | holds | https://docs.aws.amazon.com/redshift/latest/dg/r_WF_SUM.html |
| bi#t-sql | Redshift keys are not enforced, DISTINCT may repeat | holds | https://docs.aws.amazon.com/redshift/latest/dg/t_Defining_constraints.html |
| bi#t-sql | QUALIFY filters after window functions | holds | https://docs.snowflake.com/en/sql-reference/constructs/qualify |
| bi#t-sql | Amazon names composite keys and temp tables | holds | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer |
| bi#t-reconcile | the clocks changed on November 1, 2026 | holds | https://www.nist.gov/pml/time-and-frequency-division/popular-links/daylight-saving-time-dst |
| bi#t-saas | cash and accrual methods | holds | https://www.irs.gov/publications/p538 |
| bi#t-semantic | five metric types; simple metrics replaced measures in 1.12; entity types | holds | https://docs.getdbt.com/docs/build/metrics-overview https://docs.getdbt.com/docs/build/semantic-models |
| bi#t-semantic | Snowflake semantic views and Cortex Agents; Databricks metric views | holds | https://docs.snowflake.com/en/user-guide/views-semantic/overview https://docs.databricks.com/aws/en/metric-views/ |
| bi#t-dbt | v2.0 came out on September 14, 2026 | holds | https://docs.getdbt.com/docs/dbt-versions/core |
| bi#t-dbt | the certification covers Core 1.11 | holds | https://www.getdbt.com/dbt-assets/certifications/dbt-certificate-study-guide-version-1-12 |
| bi#t-dbt | five materializations, view is the default, __dbt__cte__, Python models only table or incremental | holds | https://docs.getdbt.com/docs/build/materializations |
| bi#t-dbt | a custom schema gets the target schema in front | holds | https://docs.getdbt.com/docs/build/custom-schemas |
| bi#t-dbt | staging without joins; 4 to 6 inputs; about 10 marts | holds | https://docs.getdbt.com/best-practices/how-we-structure/2-staging https://docs.getdbt.com/best-practices/how-we-structure/3-intermediate https://docs.getdbt.com/best-practices/how-we-structure/4-marts |
| bi#t-dbt | slim CI command and defer | holds | https://docs.getdbt.com/best-practices/best-practice-workflows https://docs.getdbt.com/reference/node-selection/state-selection |
| bi#t-dbt | dbt build order and skipping | holds | https://docs.getdbt.com/reference/commands/build |
| bi#t-dbt | dbt retry does nothing after a success | holds | https://docs.getdbt.com/reference/commands/retry |
| bi#t-dbttests | four generic tests; arguments from 1.10.5 and required in v2; dbt_test__audit | holds | https://docs.getdbt.com/docs/build/data-tests |
| bi#t-dbttests | warn_if and error_if need severity error | holds | https://docs.getdbt.com/reference/resource-configs/severity |
| bi#t-dbttests | unit tests for SQL models only, in development and CI; --empty | holds | https://docs.getdbt.com/docs/build/unit-tests |
| bi#t-dbttests | contract rules, order ignored, views have no constraints | holds | https://docs.getdbt.com/docs/mesh/govern/model-contracts |
| bi#t-dbttests | dbt_utils test names | holds | https://github.com/dbt-labs/dbt-utils |
| bi#t-quality | dbt freshness is recommended, dbt source freshness is legacy | holds | https://docs.getdbt.com/reference/resource-properties/freshness |
| bi#t-quality | 72% and 24% in the dbt Labs survey | holds | https://www.getdbt.com/resources/state-of-analytics-engineering-2026 |
| bi#t-quality | Snowflake metric functions and expectations; Databricks keeps the row by default | holds | https://docs.snowflake.com/en/user-guide/data-quality-intro https://docs.databricks.com/aws/en/ldp/expectations |
| bi#t-code | 29 people went straight to pandas | holds | https://getthedataoffer.substack.com/archive#interview-2026-08-07 (the newsletter's archive and the date of the interview, because the interview's own address names the guest; the same in the rows below) |
| bi#t-code | Airflow 3: catchup is off; Airflow 2: on | holds | https://airflow.apache.org/docs/apache-airflow/stable/installation/upgrading_to_airflow3.html https://airflow.apache.org/docs/apache-airflow/2.11.0/core-concepts/dag-run.html |
| bi#t-code | use an upsert, never read the latest data | holds | https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html |
| bi#t-code | csv.DictReader gives text (also run) | holds | https://docs.python.org/3/library/csv.html |
| bi#t-code | dbt CI builds changed models in a temporary schema | holds | https://docs.getdbt.com/docs/deploy/continuous-integration |
| bi#t-powerbi | 8 and 48 refreshes, 2 and 5 hours, 1 million rows, 225 seconds | holds | https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data |
| bi#t-powerbi | 10 times smaller, 1 GB | holds | https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction |
| bi#t-powerbi | date table rules; the calendar-based kind is recommended | holds | https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables |
| bi#t-powerbi | RLS limits only Viewers | holds | https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security |
| bi#t-powerbi | RLS on a dimension, only along active relationships | holds | https://learn.microsoft.com/en-us/power-bi/guidance/rls-guidance |
| bi#t-powerbi | PL-300 weights since April 20, 2026 | holds | https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/pl-300 |
| bi#t-powerbi | CALCULATE replaces a filter, KEEPFILTERS keeps both, context transition | holds | https://learn.microsoft.com/en-us/dax/calculate-function-dax |
| bi#t-powerbi | ALL() clears every filter; ALLSELECTED | holds | https://learn.microsoft.com/en-us/dax/all-function-dax https://learn.microsoft.com/en-us/dax/allselected-function-dax |
| bi#t-powerbi | variables cut the query time by about half | holds | https://learn.microsoft.com/en-us/dax/best-practices/dax-variables |
| bi#t-powerbi | Direct Lake needs Fabric capacity | holds | https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview |
| bi/pattern tools/q-powerbi-1 | a calculated column is stored in Import, not in DirectQuery | holds | https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-calculated-columns |
| bi#t-dashboard | one screen, a pie under 8 slices, 3 or 4 digits, no 3D | holds | https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards-design-tips |
| bi#t-dashboard | contrast 4.5 and 3 to 1 | holds | https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html |
| bi#t-dashboard | two or three views | holds | https://help.tableau.com/current/pro/desktop/en-us/dashboards_best_practices.htm |
| bi#t-dashboard | chart choices, Z-layout, neutral base | holds | https://help.tableau.com/current/blueprint/en-us/bp_visual_best_practices.htm |
| bi#t-dashboard | 1 in 12 men | holds | https://www.nei.nih.gov/eye-health-information/eye-conditions-and-diseases/color-blindness |
| bi#t-case | Capital One: people lose track of numbers; 30 minutes | holds | https://www.capitalonecareers.com/cracking-the-business-analyst-interview-students-101-cdev https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101 |
| bi#t-walkthrough | Amazon: five interviews, two or three behavioral questions each | holds | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer |
| bi#t-walkthrough | Monzo: 45 minutes and one hour, quotes | holds | https://monzo.com/blog/interviewing-for-analytics-engineering-at-monzo |
| bi#t-walkthrough | Booz Allen, Deloitte and Peraton wording | holds | https://www.boozallen.com/careers/candidate-resources.html https://www.deloitte.com/us/en/careers/join-deloitte/recruiting-tips.html https://www.careers.peraton.com/experienced-professionals |
| bi#t-walkthrough | four levels, stories you already have, printed resumes | holds | https://getthedataoffer.substack.com/archive#interview-2026-03-25 https://getthedataoffer.substack.com/p/data-interviews-secrets-revealed https://getthedataoffer.substack.com/archive#interview-2026-08-10 |
| bi#t-live | AI rules of GitLab, Datadog, Anthropic, Elastic, Monzo and Toast | holds | https://about.gitlab.com/jobs/ai-interview-process/ https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/ https://www.anthropic.com/candidate-ai-guidance https://www.elastic.co/blog/ai-guidelines-interview-process https://monzo.com/blog/the-ultimate-guide-on-using-ai-to-ace-an-interview-at-monzo https://builtin.com/job/senior-analytics-engineer-product-analytics/13775226 |
| bi#t-live | BAE, Deloitte and ICF rule out AI in interviews | holds | https://jobs.baesystems.com/global/en/faq https://www.deloitte.com/us/en/careers/join-deloitte/recruiting-tips/using-ai-tools-in-recruitment-process.html https://builtin.com/job/senior-data-analyst-databricks-remote-usa/9847035 |
| bi#t-live | CoderPad 34, 46 and 20%; Karat 62% | holds | https://coderpad.io/survey-reports/coderpad-state-of-tech-hiring-2026 https://read.futureproofds.com/p/how-ai-is-changing-data-science-interviews |
| bi#t-live | 10-minute and 50-minute Power BI tests | holds | https://www.testgorilla.com/test-library/software-skills-tests/power-bi-test/ https://mettl.com/en/test/powerbi-assessment-test/ |
| bi#t-takehome | Amazon: seven days, two SQL parts, the page names no time limit (read in the page's raw data) | holds | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer |
| bi#t-speed | $6.25 per TiB, the first TiB is free | holds | https://cloud.google.com/bigquery/pricing |
| bi#t-speed | LIMIT saves nothing unless clustered; dry run; a limit on bytes billed | holds | https://cloud.google.com/bigquery/docs/best-practices-costs |
| bi#t-speed | 10 GB per partition, 64 MB for clustering | holds | https://cloud.google.com/bigquery/docs/partitioned-tables https://cloud.google.com/bigquery/docs/clustered-tables |
| bi#t-speed | credits per size, 60 seconds minimum | holds | https://docs.snowflake.com/en/user-guide/warehouses-overview |
| bi#t-speed | Gen2 is the default in most regions | holds | https://docs.snowflake.com/en/user-guide/warehouses-gen2 |
| bi#t-speed | 50 to 500 MB, no pruning with a subquery | holds | https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions |
| bi#t-speed | 24 hours, up to 31 days, exact text | holds | https://docs.snowflake.com/en/user-guide/querying-persisted-results |
| bi#t-speed | four problems in the query profile | holds | https://docs.snowflake.com/en/user-guide/ui-snowsight-activity |
| bi#t-scd | types 1, 2, 3 and three extra columns | holds | https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-1/ https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-2/ https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-3/ |
| bi#t-scd | a Kimball example ends the old row one day earlier | holds | https://www.kimballgroup.com/2008/11/design-tip-107-using-the-sql-merge-statement-for-slowly-changing-dimension-processing/ |
| bi#t-scd | a Power BI refresh gives type 1 | holds | https://learn.microsoft.com/en-us/power-bi/guidance/star-schema |
| bi#t-saas | Stripe: past due counts, metered is left out, LTV formula | holds | https://docs.stripe.com/billing/subscriptions/analytics |
| bi#t-saas | GRR is never above 100%, NRR can be | holds | https://stripe.com/resources/more/net-revenue-retention |
| bi#t-saas | standards for ARR, GRR, NRR and CAC | holds | https://www.saasmetricsboard.com/ |
| bi#t-saas | SEC guidance in effect since February 25, 2020 | unclear (the site refuses automated reading) | https://www.sec.gov/rules-regulations/2020/01/commission-guidance-managements-discussion-analysis-financial-condition-results-operations |
| bi#t-incremental | strategies per database, incremental_predicates | holds | https://docs.getdbt.com/docs/build/incremental-strategy |
| bi#t-incremental | insert_overwrite replaces the whole table on Snowflake, and without partition_by on Spark and Databricks | holds | https://docs.getdbt.com/reference/resource-configs/snowflake-merge-behavior https://docs.getdbt.com/reference/resource-configs/spark-configs https://docs.getdbt.com/reference/resource-configs/databricks-configs |
| bi#t-incremental | is_incremental, null keys, repeats, on_schema_change | holds | https://docs.getdbt.com/docs/build/incremental-models |
| bi#t-incremental | microbatch settings | holds | https://docs.getdbt.com/docs/build/incremental-microbatch |
| bi#t-snapshots | hard_deletes options | holds | https://docs.getdbt.com/reference/resource-configs/hard-deletes |
| bi#t-snapshots | full refresh is ignored, hourly to daily, dbt_valid_to_current | holds | https://docs.getdbt.com/docs/build/snapshots |
| bi#t-macros | run_query also runs in compile and docs generate | holds | https://docs.getdbt.com/reference/dbt-jinja-functions/run_query |
| bi#t-service | 25 groups; 2 to 10 stages; badges; gateways; 30 days; four failures | holds | https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-create-distribute-apps https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-onprem https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-modern-usage-metrics https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-scheduled-refresh |
| bi#t-service | folding rules and View Native Query | holds | https://learn.microsoft.com/en-us/power-query/query-folding-basics https://learn.microsoft.com/en-us/power-query/query-folding-examples |
| bi#t-service | VLOOKUP and XLOOKUP defaults | holds | https://support.microsoft.com/en-us/office/vlookup-function-0bbc8083-26fe-4963-8ab8-93a18ad188a1 https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929 |
| bi#t-tableau | FIXED ignores all but three kinds of filter | holds | https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_lod.htm |
| bi#t-tableau | order of operations | holds | https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm |
| bi#t-tableau | recent-period refresh since 2024.2 | holds | https://help.tableau.com/current/pro/desktop/en-us/extracting_refresh.htm |
| bi#t-tableau | more than 1,000 marks | holds | https://help.tableau.com/current/pro/desktop/en-us/accessibility_best_practice.htm |
| bi#t-tableau | relationships first; security field; slow dashboards | holds | https://help.tableau.com/current/pro/desktop/en-us/datasource_relationships_learnmorepage.htm https://help.tableau.com/current/pro/desktop/en-us/publish_userfilters.htm https://help.tableau.com/current/pro/desktop/en-us/performance_tips.htm |
| bi#t-looker | cache one hour, up to 10 minutes at zero | holds | https://docs.cloud.google.com/looker/docs/caching-and-datagroups |
| bi#t-looker | many_to_one and left_outer are the defaults | holds | https://docs.cloud.google.com/looker/docs/reference/param-explore-join-relationship https://docs.cloud.google.com/looker/docs/reference/param-explore-join-type |
| bi#t-looker | 124.84 against 223.44; a key on both sides | holds | https://docs.cloud.google.com/looker/docs/best-practices/understanding-symmetric-aggregates https://docs.cloud.google.com/looker/docs/reference/param-field-primary-key |
| bi/symptom 19 | no primary key, no measures from that view | holds | https://docs.cloud.google.com/looker/docs/best-practices/how-to-use-the-relationship-parameter-correctly |
| bi#t-looker | filters not for type number; access_filter per Explore; aggregate awareness; derived tables | holds | https://docs.cloud.google.com/looker/docs/reference/param-measure-types https://docs.cloud.google.com/looker/docs/reference/param-explore-access-filter https://docs.cloud.google.com/looker/docs/aggregate_awareness https://docs.cloud.google.com/looker/docs/derived-tables |
| bi#t-stats | 16 x variance / change squared; 26.1% | holds | https://www.evanmiller.org/how-not-to-run-an-ab-test.html |
| bi#t-stats | 6% wrong split, p below 0.0005 | holds | https://www.microsoft.com/en-us/research/articles/diagnosing-sample-ratio-mismatch-in-a-b-testing/ |
| bi#t-stats | 1.5 and 3 times the middle half; one point bends a line | holds | https://www.itl.nist.gov/div898/handbook/prc/section1/prc16.htm https://www.itl.nist.gov/div898/handbook/pmd/section1/pmd141.htm |
| bi#t-stats | what a p-value is not | holds | https://www.amstat.org/asa/files/pdfs/P-ValueStatement.pdf |
| bi#t-ai | 5 to 10 tables, 100,000 tokens, ten questions | holds | https://docs.snowflake.com/en/user-guide/views-semantic/best-practices-modeling |
| bi#t-ai | 2.00 times, 1 of 4, 0 of 4, 4 of 4 | holds | https://docs.snowflake.com/en/developer-guide/cortex-ai-cookbook/mixed-grain-and-verified-queries |
| bi#t-ai | 90.0, 84.1, 98.2, 100 and 64.5% | holds | https://docs.getdbt.com/blog/semantic-layer-vs-text-to-sql-2026 |
| bi#t-ai | Copilot quote; Q&A retires in December 2026 | holds | https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-prepare-data-ai https://learn.microsoft.com/en-us/fabric/data-science/semantic-model-best-practices |
| db#t-blocking | a plain CREATE INDEX stops writes but not reads | misleading: true in PostgreSQL, false in MySQL (F3) | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-online-ddl-operations.html https://www.postgresql.org/docs/current/sql-createindex.html https://learn.microsoft.com/en-us/sql/t-sql/statements/create-index-transact-sql?view=sql-server-ver16 |
| db#t-lag | ReplicaLag can show up to 5 minutes without writes | misleading: only on RDS for PostgreSQL (F4) | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.Monitoring.html https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PostgreSQL.Replication.ReadReplicas.html |
| db/drill 6 | an empty text is not NULL | misleading: Oracle treats it as NULL (F5) | https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Nulls.html https://www.postgresql.org/docs/current/functions-comparison.html |
| bi#t-looker | a wrong key or relationship gives wrong totals with no error | misleading: a key that repeats gives an error (F6) | https://docs.cloud.google.com/looker/docs/best-practices/how-to-use-the-relationship-parameter-correctly https://docs.cloud.google.com/looker/docs/best-practices/error-non-unique-primary-key-computing-sum |
| db/symptom 18 | an open transaction that used the table blocks an ALTER TABLE in MySQL | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/metadata-locking.html |
| db/command 4 | sys.innodb_lock_waits gives the command that ends the blocker | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/sys-innodb-lock-waits.html |
| db#t-blocking | sys.schema_table_lock_waits shows a waiting ALTER TABLE | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/sys-schema-table-lock-waits.html |
| db/symptom 21 | log_reuse_wait_desc says what the SQL Server log is waiting for | holds | https://learn.microsoft.com/en-us/sql/relational-databases/logs/troubleshoot-a-full-transaction-log-sql-server-error-9002?view=sql-server-ver16 |
| db#t-blocking | Microsoft calls the first session the head blocker | holds | https://learn.microsoft.com/en-us/troubleshoot/sql/database-engine/performance/understand-resolve-blocking |
| db/command 3 | sys.dm_exec_requests has blocking_session_id | holds | https://learn.microsoft.com/en-us/sql/relational-databases/system-dynamic-management-objects/sys-dm-exec-requests-transact-sql?view=sql-server-ver16 |
| db/command 4 | db.currentOp() lists running operations (MongoDB now recommends $currentOp) | holds | https://www.mongodb.com/docs/manual/reference/method/db.currentop/ |
| db/command 2 | pg_cancel_backend cancels the current query only | holds | https://www.postgresql.org/docs/current/functions-admin.html |
| db/command 1 | pg_size_pretty accepts the difference of two log positions | holds | https://www.postgresql.org/docs/current/functions-admin.html |
| db/command 3 | rs.printSecondaryReplicationInfo() shows the lag of each member | holds | https://www.mongodb.com/docs/manual/troubleshooting/replication-lag/ |
| db/command 3 | free: read "available", not "free" | holds | https://man7.org/linux/man-pages/man1/free.1.html |
| db/drill 2 | TRUNCATE locks everyone out and can be rolled back in PostgreSQL | holds | https://www.postgresql.org/docs/current/sql-truncate.html |
| db/drill 8 | Snowflake keeps a materialized view current by itself | holds | https://docs.snowflake.com/en/user-guide/views-materialized |
| db/drill 1 | MySQL needs the right PROCESS to see other users' sessions | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/show-processlist.html |
| db/drill 3 | sys.statement_analysis starts with the most total time | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/sys-statement-analysis.html |
| db#t-cpu | Enhanced Monitoring for the CPU use on RDS | holds | https://repost.aws/knowledge-center/rds-instance-high-cpu |
| db#t-indexes | every InnoDB secondary index holds the primary key | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-index-types.html |
| db#t-indexes | SQL Server: one clustered index per table, without one it is a heap | holds | https://learn.microsoft.com/en-us/sql/relational-databases/indexes/clustered-and-nonclustered-indexes-described?view=sql-server-ver16 |
| db#t-replica | logical replication works between different major versions | holds | https://www.postgresql.org/docs/current/logical-replication.html |
| db#t-replica | a tool compares MySQL tables in small pieces | holds | https://docs.percona.com/percona-toolkit/pt-table-checksum.html |
| db#t-replica | MySQL needs the binary log and a different server ID for each server | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/replication-howto.html |
| db#t-replica | pg_basebackup has an option that writes the replica's settings | holds | https://www.postgresql.org/docs/current/app-pgbasebackup.html |
| db#t-backup | a base backup plus log restores the whole server, not one table | holds | https://www.postgresql.org/docs/current/continuous-archiving.html |
| db#t-backup | Oracle's tool is RMAN | holds | https://docs.oracle.com/en/database/oracle/oracle-database/19/bradv/getting-started-rman.html |
| db#t-backup | pg_dump makes a consistent copy while people work | holds | https://www.postgresql.org/docs/current/app-pgdump.html |
| db#t-acid | MySQL has a setting that trades safety for speed | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/mysql-acid.html |
| db#t-wal | MongoDB: the journal and the oplog are separate | holds | https://www.mongodb.com/docs/manual/core/journaling/ https://www.mongodb.com/docs/manual/core/replica-set-oplog/ |
| db#t-wal | MySQL recovers by itself when it starts | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-recovery.html |
| db#t-stats | run ANALYZE after a restore from a dump | holds | https://www.postgresql.org/docs/current/backup-dump.html |
| db#t-nplus1 | N+1 and selectinload in SQLAlchemy | holds | https://docs.sqlalchemy.org/en/21/orm/queryguide/relationships.html |
| db#t-login | a MySQL account is a user plus a host | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/connection-access.html |
| db#t-bigresult | tracepath finds the largest packet on the way | holds | https://man7.org/linux/man-pages/man8/tracepath.8.html |
| db#t-failover | PostgreSQL itself does not notice that the primary is dead | holds | https://www.postgresql.org/docs/current/warm-standby-failover.html |
| db#t-window | DISTINCT ON is a shorter way in PostgreSQL | holds | https://www.postgresql.org/docs/current/sql-select.html |
| db#t-names | InnoDB: undo log, cleaned by purge | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-purge-configuration.html |
| db#t-nosql | MongoDB: COLLSCAN and explain("executionStats") | holds | https://www.mongodb.com/docs/manual/tutorial/analyze-query-plan/ |
| db#t-nosql | Redis runs one command at a time | holds | https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/latency/ |
| db#t-migrate | DMS data validation compares each row | holds | https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Validating.html |
| bi#t-sql | a temp table is dropped at the end of the session | holds | https://www.postgresql.org/docs/current/sql-createtable.html |
| db/drill 10 | a sum over no rows is NULL, not 0 | holds | https://www.postgresql.org/docs/current/functions-aggregate.html |
| bi#t-star | degenerate dimension: an ID such as an invoice number | holds | https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/degenerate-dimension/ |
| bi#t-star | three kinds of fact table with rows | holds | https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-fact-tables |
| bi#t-dbt | ref() creates the dependency | holds | https://docs.getdbt.com/reference/dbt-jinja-functions/ref |
| bi#t-dbt | exposures list dashboards, and you can run what feeds one | holds | https://docs.getdbt.com/docs/build/exposures |
| bi#t-code | a dictionary is a hash table | holds | https://docs.python.org/3/faq/design.html |
| bi#t-code | git revert adds a new commit | holds | https://git-scm.com/docs/git-revert |
| bi#t-powerbi | SUMX works row by row; DIVIDE returns blank for zero | holds | https://learn.microsoft.com/en-us/dax/sumx-function-dax https://learn.microsoft.com/en-us/dax/best-practices/dax-divide-function-operator |
| bi#t-powerbi | RELATED follows many to one; SAMEPERIODLASTYEAR shifts one year back | holds | https://learn.microsoft.com/en-us/dax/related-function-dax https://learn.microsoft.com/en-us/dax/sameperiodlastyear-function-dax |
| bi#t-powerbi | RangeStart and RangeEnd are reserved, case-sensitive names | holds | https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview |
| bi#t-powerbi | CROSSFILTER in one measure instead of two-way filters | holds | https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering |
| bi#t-dashboard | color must not be the only signal | holds | https://www.w3.org/WAI/WCAG22/Understanding/use-of-color.html |
| bi#t-live | Booz Allen: camera on, and it may take your picture | holds | https://www.boozallen.com/careers/candidate-resources/application-faqs.html |
| bi#t-service | most reports should show their charts in under 10 seconds; the mistake is often in the old report | holds | https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-migration-create-validate-content |
| bi#t-service | OneLake: one copy of the data | holds | https://learn.microsoft.com/en-us/fabric/onelake/onelake-overview |
| bi#t-service | Formula.Firewall errors come from privacy rules | holds | https://learn.microsoft.com/en-us/power-query/data-privacy-firewall |
| bi#t-service | PBIP saves the model and the report as text files | holds | https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-overview |
| bi#t-tableau | table calculations: every dimension is partitioning or addressing | holds | https://help.tableau.com/current/pro/desktop/en-us/calculations_tablecalculations.htm |
| db/pattern sometimes/some-login | on RDS the log shows the address of each failed login | misleading: true for PostgreSQL, not for MySQL's default (F7) | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/error-log-priority-based-filtering.html https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_LogAccess.Concepts.PostgreSQL.overview.parameter-groups.html https://aws.amazon.com/blogs/database/best-practices-for-configuring-parameters-for-amazon-rds-for-mysql-part-3-parameters-related-to-security-operational-manageability-and-connectivity-timeout/ |
| db/idea 1 | a session is either running or waiting, and the view shows for what | holds | https://www.postgresql.org/docs/current/monitoring-stats.html |
| db/idea 3 | estimated rows against actual rows in a plan | holds | https://www.postgresql.org/docs/current/using-explain.html |
| db/idea 5 | pg_blocking_pids and "idle in transaction" | holds | https://www.postgresql.org/docs/current/functions-info.html https://www.postgresql.org/docs/current/monitoring-stats.html |
| db/idea 7 | timed out is the network, refused is no listener, a password error means that the network works | holds | https://www.postgresql.org/docs/current/server-start.html https://www.postgresql.org/docs/current/client-authentication-problems.html |
| db/idea 12 | the counters of sequences do not come along in logical replication | holds | https://www.postgresql.org/docs/current/logical-replication-restrictions.html |
| db/idea 13 | refresh the statistics after an upgrade; RDS asks for it up to version 17 and recommends it from 18 | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_UpgradeDBInstance.PostgreSQL.MajorVersion.Process.html |
| db/idea 16 | one NULL in the list empties NOT IN | holds | https://www.postgresql.org/docs/current/functions-subquery.html |
| db/idea 17 | retry the whole transaction after a deadlock | holds | https://www.postgresql.org/docs/current/mvcc-serialization-failure-handling.html |
| db/idea 18 | PostgreSQL needs its WAL files after a crash | holds | https://www.postgresql.org/docs/current/wal-intro.html |
| db/symptom 5 | "Connection refused" means that no server answers on that port | holds | https://www.postgresql.org/docs/current/server-start.html |
| db/symptom 6 | "password authentication failed": the server's log can say more | holds | https://www.postgresql.org/docs/current/client-authentication-problems.html |
| db/symptom 7 | error text "remaining connection slots are reserved" | holds | https://raw.githubusercontent.com/postgres/postgres/REL_19_STABLE/src/backend/utils/init/postinit.c |
| db/symptom 8 | error text "QueuePool limit ... reached" | holds | https://docs.sqlalchemy.org/en/21/errors.html https://raw.githubusercontent.com/sqlalchemy/sqlalchemy/main/lib/sqlalchemy/pool/impl.py |
| db/symptom 9 | statement_timeout stops the whole statement | holds | https://www.postgresql.org/docs/current/runtime-config-client.html |
| db/symptom 13 | error text "duplicate key value violates unique constraint" | holds | https://raw.githubusercontent.com/postgres/postgres/REL_19_STABLE/src/backend/access/nbtree/nbtinsert.c |
| db/symptom 14 | error text "no pg_hba.conf entry for host", and pg_hba_file_rules | holds | https://raw.githubusercontent.com/postgres/postgres/REL_19_STABLE/src/backend/libpq/auth.c https://www.postgresql.org/docs/current/auth-pg-hba-conf.html |
| db/symptom 15 | error text "permission denied for table", and \\dp | holds | https://raw.githubusercontent.com/postgres/postgres/REL_19_STABLE/src/backend/catalog/aclchk.c https://www.postgresql.org/docs/current/ddl-priv.html |
| db/symptom 16 | error text "cannot execute INSERT in a read-only transaction" | holds | https://raw.githubusercontent.com/postgres/postgres/REL_19_STABLE/src/backend/tcop/utility.c https://www.postgresql.org/docs/current/hot-standby.html |
| db/symptom 17 | MySQL 1205 is a lock wait timeout, 1213 a deadlock, 1040 too many connections, 1060 a repeated column name | holds | https://docs.oracle.com/cd/E17952_01/mysql-errors-8.4-en/server-error-reference.html |
| db/symptom 22 | error text "invalid page in block", and pg_amcheck needs the amcheck extension | holds | https://raw.githubusercontent.com/postgres/postgres/REL_19_STABLE/src/backend/storage/buffer/bufmgr.c https://www.postgresql.org/docs/current/app-pgamcheck.html |
| db#t-lag | error text "canceling statement due to conflict with recovery" | holds | https://raw.githubusercontent.com/postgres/postgres/REL_19_STABLE/src/backend/tcop/postgres.c |
| db/drill 5 | date(created_at) cannot use a normal index on created_at | holds | https://www.postgresql.org/docs/current/indexes-expressional.html |
| db/drill 9 | dense_rank has no gaps, so rank 2 is the second highest | holds | https://www.postgresql.org/docs/current/functions-window.html |
| db/drill 12 | coalesce returns the first value that is not NULL | holds | https://www.postgresql.org/docs/current/functions-conditional.html |
| db/drill 13 | a dump can be loaded into a newer version | holds | https://www.postgresql.org/docs/current/backup-dump.html |
| db/pattern half/half-migration | a failed index build without blocking leaves an invalid index and cannot be in a transaction | holds | https://www.postgresql.org/docs/current/sql-createindex.html |
| db/pattern half/half-order | after 1205 InnoDB undoes only the statement | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-error-handling.html |
| db/pattern sometimes/some-morning | MySQL closes a quiet connection after 8 hours, a NAT gateway after 350 seconds | holds | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/server-system-variables.html |
| bi/practice 9 | four tests come with dbt | holds | https://docs.getdbt.com/docs/build/data-tests |
| bi/practice 3 | COUNT(column) skips nulls | holds | https://www.postgresql.org/docs/current/functions-aggregate.html |
| bi/pattern tools/q-powerbi-1 | DAX columns usually compress less well than Power Query columns | holds | https://learn.microsoft.com/en-us/power-bi/guidance/import-modeling-data-reduction |
| bi#t-tableau | FIXED ignores every filter except extract, data source and context filters | holds | https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_lod.htm |
| bi#t-tableau | since 2024.2 an incremental refresh can reload a recent period | holds | https://help.tableau.com/current/pro/desktop/en-us/extracting_refresh.htm |
| bi#t-live | of recruiters and hiring leaders, 34% ban AI, 46% allow it, 20% decide each time | holds | https://coderpad.io/survey-reports/coderpad-state-of-tech-hiring-2026 |
| bi#t-incremental | microbatch: lookback is 1 batch by default | holds | https://docs.getdbt.com/docs/build/incremental-microbatch |
| bi#t-incremental | which strategies each dbt adapter has | holds | https://docs.getdbt.com/docs/build/incremental-strategy |
| bi#t-powerbi | the date table must be marked only for classic time intelligence | holds | https://learn.microsoft.com/en-us/power-bi/guidance/model-date-tables |
| db/idea 11 | RPO is the data you can lose, RTO the time you can be down | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel13-bp01.html |
| db/idea 13 | refresh the statistics after a big load | holds | https://www.postgresql.org/docs/current/planner-stats.html |
| db/symptom 2 | order pg_stat_statements by total time when the CPU is full | holds | https://repost.aws/knowledge-center/rds-aurora-postgresql-high-cpu |
| db/symptom 12 | pg_replication_slots has slot_name, active and restart_lsn | holds | https://www.postgresql.org/docs/current/view-pg-replication-slots.html |
| db/symptom 22 | data pages have checksums | holds | https://www.postgresql.org/docs/current/checksums.html |
| db/command 1 | pg_isready needs no password | holds | https://www.postgresql.org/docs/current/app-pg-isready.html |
| db/command 3 | sslmode=require encrypts the connection | holds | https://www.postgresql.org/docs/current/libpq-ssl.html |
| db/command 2 | EXPLAIN ANALYZE runs the statement; put a write between BEGIN and ROLLBACK | holds | https://www.postgresql.org/docs/current/sql-explain.html |
| db/command 1 | FreeStorageSpace is the RDS metric for free disk | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-metrics.html |
| db/command 2 | psql -1 with ON_ERROR_STOP loads all or nothing | holds | https://www.postgresql.org/docs/current/app-psql.html |
| db/drill 10 | filter (where ...) or sum(case ...) | holds | https://www.postgresql.org/docs/current/sql-expressions.html |
| db/drill 11 | date_trunc and current_date - 29 give 30 days | holds | https://www.postgresql.org/docs/current/functions-datetime.html |
| db/drill 7 | DML is insert, update and delete | holds | https://www.postgresql.org/docs/current/dml.html |
| db/drill 9 | UNION removes duplicates, UNION ALL keeps them | holds | https://www.postgresql.org/docs/current/queries-union.html |
| db/drill 10 | a trigger runs by itself when a row changes | holds | https://www.postgresql.org/docs/current/trigger-definition.html |
| db/drill 11 | procedures: CALL in PostgreSQL and MySQL, EXEC in SQL Server | holds | https://www.postgresql.org/docs/current/xproc.html https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/call.html https://learn.microsoft.com/en-us/sql/t-sql/language-elements/execute-transact-sql |
| db/drill 12 | partitioning is inside one database, sharding is over several servers | holds | https://www.postgresql.org/docs/current/ddl-partitioning.html https://www.mongodb.com/docs/manual/sharding/ |
| db/drill 8 | pg_settings and its column source | holds | https://www.postgresql.org/docs/current/view-pg-settings.html |
| db#t-parts | one process per connection in PostgreSQL, a thread in MySQL | holds | https://www.postgresql.org/docs/current/tutorial-arch.html https://repost.aws/knowledge-center/low-freeable-memory-rds-mysql-mariadb |
| db#t-parts | the parser checks the SQL first | holds | https://www.postgresql.org/docs/current/query-path.html https://www.postgresql.org/docs/current/overview.html |
| db#t-dbtypes | start from the questions; a DynamoDB scan reads and bills the whole table | holds | https://docs.aws.amazon.com/decision-guides/latest/decision-guides/databases-on-aws-how-to-choose.html https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-query-scan.html |
| db#t-plans | MySQL: Using filesort and Using temporary mean extra work | holds | https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/explain-output.html |
| db#t-blocking | a long SELECT does not block an UPDATE in PostgreSQL | holds | https://www.postgresql.org/docs/current/mvcc-intro.html |
| db#t-pool | RDS Proxy shares database connections between many clients | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html |
| db#t-backup | a restore drill starts with the two targets | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel09-bp04.html |
| db#t-keys | normalizing means that each fact is stored once | holds | https://learn.microsoft.com/en-us/previous-versions/troubleshoot/microsoft-365/microsoft-365-apps/access/database-normalization-description |
| db#t-stats | after a restore from a dump there may be no statistics | holds | https://www.postgresql.org/docs/current/upgrading.html https://www.postgresql.org/docs/current/backup-dump.html |
| db#t-failover | read replicas on RDS are asynchronous | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html |
| db#t-names | SQL Server: Query Store and the transaction log | holds | https://learn.microsoft.com/en-us/sql/relational-databases/performance/monitoring-performance-by-using-the-query-store?view=sql-server-ver16 https://learn.microsoft.com/en-us/sql/relational-databases/logs/the-transaction-log-sql-server?view=sql-server-ver16 |
| db#t-nosql | Snowflake: a query can wait in a queue | holds | https://docs.snowflake.com/en/user-guide/performance-query-warehouse-queue |
| db#t-nosql | DynamoDB: a hot key range needs a key that spreads the writes | holds | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/throttling-key-range-limit-exceeded-mitigation.html |
| bi/idea 12 | two managers describe a round in which they play the stakeholder | holds | https://getthedataoffer.substack.com/archive#interview-2026-04-08 https://getthedataoffer.substack.com/archive#interview-2026-03-25 |
| bi/idea 16 | Amazon: be ready to talk about a dashboard | holds | https://static.jobs.production.amazon-jobs.brightspot.cloud/bf/5d/07e4c33e47d6bbe40ddfb4754170/transcript-amazon-prep-video-business-intelligence-engineer.docx |
| bi/symptom 12 | the direction of a relationship decides which table is filtered | holds | https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand |
| bi/symptom 20 | Performance Analyzer shows the time of each visual | holds | https://learn.microsoft.com/en-us/power-bi/create-reports/performance-analyzer |
| bi#t-star | role-playing dimension: one dimension used several times | holds | https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/role-playing-dimension/ |
| bi#t-semantic | MetricFlow turns metric definitions into SQL; Looker and Power BI use measures | holds | https://docs.getdbt.com/docs/build/about-metricflow https://docs.cloud.google.com/looker/docs/lookml-terms-and-concepts https://learn.microsoft.com/en-us/dax/dax-overview |
| bi#t-semantic | LookML holds the business rules in code | holds | https://docs.cloud.google.com/looker/docs/what-is-lookml |
| bi#t-dbt | a model is a SELECT statement, a source is a declared raw table | holds | https://docs.getdbt.com/docs/introduction https://docs.getdbt.com/docs/build/sources |
| bi#t-code | Airflow: catchup or a backfill fills in missed dates | holds | https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html |
| bi#t-powerbi | a recruiter's guide marks down "I would just add a calculated column" | holds | https://www.kore1.com/power-bi-developer-interview-questions/ |
| bi#t-powerbi | Import keeps a copy, DirectQuery asks the source | holds | https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand |
| bi#t-powerbi | TOTALYTD gives the year to date | holds | https://learn.microsoft.com/en-us/dax/totalytd-function-dax |
| bi#t-case | a prep company's list of what panels score | holds | https://www.aced.io/blog/data-analyst-case-study-interview |
| bi#t-walkthrough | five questions in every data analyst interview; a walkthrough takes 10 to 15 minutes | holds | https://www.kore1.com/data-analyst-interview-questions-2026/ https://www.analyticsengineering.com/guides/analytics-engineering-interview-kit |
| bi#t-live | 30 to 60 minutes of live SQL | holds | https://getthedataoffer.substack.com/p/what-interviewers-are-actually-looking |
| bi#t-live | a former Meta manager gives a coding task without AI | holds | https://getthedataoffer.substack.com/archive#interview-2026-08-17 |
| bi#t-live | explaining out loud under time pressure helped one engineer | holds | a data engineer's personal blog (no link: the address names a private person) |
| bi#t-takehome | Carrot: a 60-minute performance task; incident.io: a write-up with numbers | holds | https://job-boards.greenhouse.io/carrotfertility/jobs/6144245004 https://incident.io/blog/our-data-interview-process |
| bi#t-speed | BigQuery advises against reading and writing the same data again and again | holds | https://cloud.google.com/bigquery/docs/best-practices-performance-compute |
| bi#t-saas | ARR is usually MRR x 12; the parts of MRR; deferred revenue | holds | https://stripe.com/resources/more/what-is-arr-and-how-do-you-calculate-it https://stripe.com/resources/more/what-is-monthly-recurring-revenue https://stripe.com/resources/more/bookings-vs-arr-explained-what-each-is-and-how-businesses-should-use-both |
| bi#t-macros | Jinja is the template language that dbt runs over SQL | holds | https://docs.getdbt.com/docs/build/jinja-macros |
| bi#t-service | Fabric is the wider platform; SSRS prints, SSIS loads, SSAS holds models | holds | https://learn.microsoft.com/en-us/fabric/fundamentals/microsoft-fabric-overview https://learn.microsoft.com/en-us/sql/reporting-services/create-deploy-and-manage-mobile-and-paginated-reports https://learn.microsoft.com/en-us/sql/integration-services/sql-server-integration-services https://learn.microsoft.com/en-us/analysis-services/analysis-services-overview |
| bi#t-service | SUMIFS takes the sum range first, then pairs of range and rule | holds | https://support.microsoft.com/en-us/office/sumifs-function-c9e748f5-7ea7-455d-9406-611cebce642b |
| bi#t-tableau | an extract is a saved copy | holds | https://help.tableau.com/current/pro/desktop/en-us/extracting_data.htm |
| bi#t-looker | a dimension group makes date, week and month from one time column; two ways to refer to a field | holds | https://docs.cloud.google.com/looker/docs/reference/param-field-dimension-group https://docs.cloud.google.com/looker/docs/sql-and-referring-to-lookml |
| bi#t-ai | approved example queries for Snowflake's assistant | holds | https://docs.snowflake.com/en/user-guide/views-semantic/verified-query-repository |
| bi/practice 28 | KEEPFILTERS keeps both filters | holds | https://learn.microsoft.com/en-us/dax/keepfilters-function-dax |
| db/drill 12 | coalesce leaves an empty text empty | misleading: Oracle treats it as NULL (F8) | https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Nulls.html |
| db#t-grouping | number the rows inside each email to find the copies | holds | https://www.postgresql.org/docs/current/tutorial-window.html |
| db#t-nplus1 | GitLab's support looks for N+1 behavior in slow database cases | holds | https://handbook.gitlab.com/handbook/support/workflows/investigate_db_perf_issues/ |
| db#t-disk | an RDS instance without storage may stop being available, status storage-full | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html |
| bi#t-reconcile | two reports that do not agree are a standard interview task | holds | https://www.kore1.com/bi-analyst-interview-questions/ |

## Queries and code that I ran (Python 3.12, SQLite 3.53.1, tables that I made up)

All of these gave the result that the text prints.

- bi#t-sql, bi#t-star, practice tasks: 9 fee lines add up to $53; 110 kWh becomes 150 when the fee lines are joined first; stations S1 60 kWh and $32, S2 35 and $15, S3 15 and $6; rates 0.5333, 0.4286 and 0.4000, total 0.4818, plain average 0.454; SUM(DISTINCT kwh) 100 instead of 110; drivers 2 + 3 give 3 people.
- LEFT JOIN with the filter in WHERE keeps 1 station, in ON keeps 3; NOT IN with a null gives 0 rows, NOT EXISTS 2; last_value with the default frame; running total with ties; LAG across a missing month; RANK gives 2 rows where ROW_NUMBER gives 1; the reconcile query with FULL OUTER JOIN.
- bi#t-scd: type 2 $25 and $28, type 1 $10 and $43, no dates $74, BETWEEN on both ends $26 instead of $21, BETWEEN with an empty end date $15.
- bi#t-saas: GRR 92%, NRR 97%, the query that labels MRR changes, LTV $5,000.
- bi#t-speed: $12.50, $1.25 and about 2 cents. bi#t-case: 300 + 570 = 870, and 92.0% to 87.5%.
- bi#t-stats: mean 18.33, median 17.5, limit 42.5, line 4.525 + 0.235x, sample sizes 3,600, 14,400 and 57,600, p-values of the split test.
- bi#t-code: the four patterns, the function with two faults (3.33 and 18.33), DictReader and float('').
- db drills 1 to 12, db#t-joins (2, 0, 0; count(*) gives 1; 120 becomes 170; 3 x 4 = 12 rows), db#t-grouping (100 * 1 / 3 = 33; the delete keeps one of all rows without an email), rank, dense_rank and lag, UNION against UNION ALL.

## Looked wrong or loose, left alone on purpose

- `db.currentOp()`: works, although MongoDB now prefers the `$currentOp` stage.
- NIST's own quartile method would give 50.6 instead of 42.5 for the outlier limit. The text uses the usual interpolation.
- "Checks that this user may use the table" before planning: PostgreSQL checks the rights when it starts to run the plan. No reader is misled.
- The table row for Repeatable Read ("one picture of the data") fits MySQL and PostgreSQL, which the row names. SQL Server uses locks there instead.
- "Turn on the log for lock waits": on by default since PostgreSQL 19, still right for every older version.
- "PostgreSQL's own limits are all off by default": right for the query, lock and idle limits that the topic is about.
- "A dropped table is dropped on every copy": not with PostgreSQL's logical replication, but the text means ordinary replicas.
- "The automatic refresh waits for about 10%" (db#t-stats): PostgreSQL's rule, as the link says. SQL Server starts earlier on big tables: about 45,000 changed rows for a table with 2 million rows.
- "ANALYZE takes seconds and doesn't block reads or writes" (db#t-stats, spoken answer): right for PostgreSQL, whose command and links the topic uses. In MySQL it is `ANALYZE TABLE`, and that takes a read lock while it runs.
- "A temp table lasts until your session ends": right for PostgreSQL, which the link names. BigQuery deletes temporary tables after 24 hours.

## Which parts I did not reach

- I read the whole file, both halves. The text names 440 pages. 418 of them have at least one row in the table. The other 22 are listed in the next section, and I did not check the text against them.
- A page that is named in several places has one or two rows, not one for each place. For the other places, a script compared the numbers, quotes and code words of each sentence with its page, and I looked through the misses by hand. They have no row of their own.
- Advice marked "our advice", made-up examples and spoken answers were read for wrong facts only.
- For most products I read only the current pages. Where a sentence is about an older version, I trusted the version note on the current page.

## What I could not check, and why

- Pages that refuse automated reading, left alone: sec.gov (so the date February 25, 2020 is not confirmed), federalregister.gov, prachub.com (3 links), dice.com, discover.codesignal.com. dev.mysql.com also refuses, so I used Oracle's own copy of the same manual at docs.oracle.com.
- Pages that need a browser to show their text: jobs.navyfederal.org (2 links), jobs.ashbyhq.com.
- Candidate reports on glassdoor.com and teamblind.com: not opened. The text already marks them as candidate reports.
- The text's own counts (46 postings, 17 take-homes, ten grading guides): I can only see that the numbers agree with each other.
- Results marked "tested" that need other programs: dbt 1.12.8, MetricFlow, DuckDB, PostgreSQL, MySQL and DMS. Nothing was installed or started. DAX, Tableau and Looker formulas were compared with the documentation, not run.
- One link in the text goes to a personal GitHub repository. It was downloaded once with the other links and not used as a source, so the Microsoft candidate report in db#t-parts is not confirmed.

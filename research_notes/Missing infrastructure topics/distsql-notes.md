# distsql: notes for the lead

Section: "Distributed SQL internals: shards, Raft, distributed plans and clocks" (`drafts/distsql.json`). Validator: OK (5 questions, 8 terms, 2 exercises, quick review 662 words, deep dive 1998 words, 15 minutes).

## Sources opened (all read 2026-12-23)

YugabyteDB docs, "stable" = v2026.1 STS (the version selector also shows v2025.2 LTS, v2025.1, v2024.2):

- https://docs.yugabyte.com/stable/architecture/docdb-sharding/sharding/ : hash space 0x0000 to 0xFFFF, at most 64K tablets, range tables start with one tablet, drawbacks of each.
- https://docs.yugabyte.com/stable/architecture/docdb-sharding/tablet-splitting/ : three splitting phases and their defaults (1 and 128 MiB, 24 and 10 GiB, then 100 GiB); presplit, manual, automatic.
- https://docs.yugabyte.com/stable/architecture/docdb-replication/replication/ : tablet peers form a Raft group; majority commit; RF 3 or 4 gives fault tolerance 1, RF 5 gives 2; zone outage RTO 3 seconds; follower reads.
- https://docs.yugabyte.com/stable/architecture/transactions/single-row-transactions/ : leader leases; a new leader waits for the old lease; no reliance on synchronized clocks, only bounded drift.
- https://docs.yugabyte.com/stable/reference/configuration/yb-tserver/ : `max_clock_skew_usec` 500000; `raft_heartbeat_interval_ms` 500; `leader_failure_max_missed_heartbeat_periods` 6 (failure timeout = the product); `leader_lease_duration_ms` 2000; `follower_unavailable_considered_failed_sec` 900.
- https://docs.yugabyte.com/stable/deploy/manual-deployment/system-config/ : a YB-TServer or YB-Master shuts down when skew exceeds `--max_clock_skew_usec`; chrony preferred; ClockBound on AWS and GCP; `chronyc tracking`, `chronyc sources`.
- https://docs.yugabyte.com/stable/architecture/transactions/transactions-overview/ : HLC (physical plus logical part), exchanged on every RPC, MVCC with hybrid timestamps.
- https://docs.yugabyte.com/stable/architecture/transactions/read-restart-error/ : `ERROR:  Query error: Restart read required`, the (T1, T1 + skew] window, when it is retried internally, remedies.
- https://docs.yugabyte.com/stable/architecture/transactions/distributed-txns/ : provisional records in IntentsDB, transaction status tablet.
- https://docs.yugabyte.com/stable/architecture/docdb-replication/async-replication/ : xCluster one and two directions, typically subsecond lag, modes, last writer wins.
- https://docs.yugabyte.com/stable/architecture/docdb-replication/read-replicas/ : observers, no Raft vote, writes redirected.
- https://docs.yugabyte.com/stable/explore/going-beyond-sql/follower-reads-ysql/ : `yb_read_from_followers`, read-only transactions, `yb_follower_read_staleness_ms` 30000.
- https://docs.yugabyte.com/stable/explore/multi-region-deployments/row-level-geo-partitioning/ : one line on geo-partitioning.
- https://docs.yugabyte.com/stable/admin/yb-admin/ : `list_tablets` (max-tablets default 10, 0 = all, leaders only unless `include_followers`; columns Tablet-UUID, Range, Leader-IP, Leader-UUID), `list_all_masters`, `split_tablet`, `master_leader_stepdown`.
- https://docs.yugabyte.com/stable/reference/configuration/yugabyted/ : `yugabyted status`, `collect_logs`.
- https://docs.yugabyte.com/stable/reference/configuration/default-ports/ : master web UI 7000 (only port used in the text).
- https://docs.yugabyte.com/stable/architecture/ : query and storage layers, DocDB on RocksDB, master and tserver roles.
- https://docs.yugabyte.com/stable/api/ysql/pg15-features/ : based on PostgreSQL 15 since v2025.1.
- https://docs.yugabyte.com/stable/api/ycql/ : YCQL has its roots in CQL.
- https://docs.yugabyte.com/stable/api/ysql/the-sql-language/statements/ddl_create_table/ : `PRIMARY KEY ((a, b) HASH, c DESC)`, first column hashed by default, range columns ascending by default.
- https://docs.yugabyte.com/stable/architecture/query-layer/join-strategies/ : YB Batched Nested Loop Join, `yb_bnl_batch_size` default 1024.
- https://docs.yugabyte.com/stable/explore/query-1-performance/explain-analyze/ : `EXPLAIN (ANALYZE, DIST)` storage lines.
- https://docs.yugabyte.com/stable/releases/ybdb-releases/ : v2026.1 STS June 29, 2026; v2025.2 LTS December 11, 2025; v2025.1 STS July 23, 2025; v2024.2 LTS December 9, 2024.

SingleStore docs:

- https://docs.singlestore.com/cloud/query-data/query-plan-operations : operators and the three sample plans quoted (Repartition, Broadcast, MergeJoin).
- https://docs.singlestore.com/cloud/reference/sql-reference/data-manipulation-language-dml/explain : top operator runs last.
- https://docs.singlestore.com/cloud/reference/sql-reference/data-manipulation-language-dml/profile : metrics; the orders and customer example used in exercise s2 and the ANALYZE TABLE result.
- https://docs.singlestore.com/cloud/create-a-database/optimizing-table-data-structures/shard-keys (modified September 16, 2025) : shard key rules, local joins, keyless sharding, reference tables.
- https://docs.singlestore.com/cloud/create-a-database/other-schema-concepts : reference tables replicated from the master aggregator, a few million rows at most, primary key required.
- https://docs.singlestore.com/cloud/create-a-database/understanding-shard-key-selection : use a reference table for small, rarely changing tables.
- https://docs.singlestore.com/cloud/create-a-database/choosing-a-table-storage-type : columnstore is the default, also called Universal Storage; rowstore in memory.
- https://docs.singlestore.com/cloud/create-a-database/detecting-and-resolving-data-skew (modified July 10, 2026) : TABLE_STATISTICS, the 10% guide, recreate and reload.
- https://docs.singlestore.com/cloud/reference/sql-reference/data-definition-language-ddl/create-table : `CREATE [ROWSTORE] [REFERENCE | TEMPORARY | GLOBAL TEMPORARY] TABLE`, keyless sharding default.
- https://docs.singlestore.com/db/v10/introduction/distributed-architecture/cluster-components/ (modified March 25, 2026) : one master aggregator, child aggregators, leaves, partitions, typical 5:1 ratio.
- https://docs.singlestore.com/db/v10/introduction/distributed-architecture/high-availability/ and the managing-high-availability page (modified October 1, 2026) : availability groups, redundancy 2, paired mode.
- https://docs.singlestore.com/cloud/query-data/query-tuning/workload-profiling/mv-activities (modified March 5, 2026) and the MV_PROCESSLIST reference (modified February 27, 2026).
- https://docs.singlestore.com/db/v10/release-notes/singlestore-memsql/10-release-notes : `MV_MEMORY_USAGE` is new in version 10.

Raft:

- https://raft.github.io/ : what Raft is; 5 servers tolerate 2 failures.
- https://raft.github.io/raft.pdf (extended paper), sections 5.1 to 5.3 and 8: terms, majority votes, commit once a majority has the entry, randomized election timeouts, reads and leases that rely on bounded clock skew.

## What the site already had (not repeated)

- `db-copies`: single-primary replication, lag, failover, quorums in Cassandra's form (W + R > RF), consistent hashing, Redis hash slots. Terms `read-write-quorum`, `consistent-hashing`, `asynchronous-replication`, `synchronous-replication`, `read-replica`.
- `db-slow`: reading PostgreSQL and MySQL plans on one server, join types. Term `explain`.
- `db-choose`: OLTP and OLAP, rows and columns; term `mongodb-shard-key` (match "shard key", so the new terms avoid that spelling).
- `db-locks`: isolation levels, including Repeatable Read; terms `isolation-level`, `transaction`.
- `stream`: Spark shuffle, broadcast joins, skew and salting; KRaft (term `kraft`).
- `warehouse`: Redshift leader and compute nodes and distribution styles.
- Linux: term `ntp` (NTP and chrony) and the `sc-clock` case.

## What this section adds

Tablets and hash or range sharding, tablet splitting, one Raft group per tablet with leader, followers, heartbeats and leases, what each replication factor survives, hybrid logical clocks, the max clock skew setting and server shutdown, the read restart error and its retries, provisional records, stretched cluster against xCluster against read replicas, follower reads, geo-partitioning in one line, yb-admin and yugabyted. For SingleStore: aggregators and leaves, partitions, shard keys and skew, reference tables, keyless sharding, columnstore and rowstore, EXPLAIN and PROFILE with Gather, Repartition, Broadcast and MergeJoin, paired-leaf HA, TABLE_STATISTICS and MV_ACTIVITIES. Worked example: the documented plans read as a customers and orders join, with three fixes.

Tiers: support More (Yugabyte #7 and SingleStore #11 postings and cards); data-ai Less (no open data posting names distributed SQL). New subject `distsql` in group `db`; sheets support/tech and support/live (More), data-eng/design (Less).

## Left out, and why

- CDC, YugabyteDB Anywhere and Aeon, SingleStore pipelines, memory allocators beyond one line, the Kubernetes operators: outside the index item; the cards list them separately.
- DocDB storage internals (RocksDB compaction) beyond one line.
- Port lists: only port 7000, which a live check uses.

## Could not confirm

- The list of pages on the YB-Master and YB-TServer web UIs: not found in the docs read, so the text names only the master page on port 7000.
- The default sharding of YSQL tables when no HASH or ASC is given is confirmed only as "the first column is the hash column" (CREATE TABLE page); the sharding page does not state it, so the text does not rely on it.
- The Yugabyte card says v2026.1 was released 2026-06-26; YugabyteDB's releases page says June 29, 2026. The draft uses the releases page. The card is not a site file, so this is not in `changesToExisting`.
- `REBALANCE PARTITIONS ... FORCE` exact syntax was not checked, so the HA part does not show the command.

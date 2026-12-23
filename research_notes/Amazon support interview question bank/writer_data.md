# Hand-over: data and AI follow-up chains (writer "data"), 2026-12-23

Written for research/43 (the Amazon question gap audit), for the Big Data, Analytics, Databases and AI/ML profiles of the AWS Support Engineer II technical interviews. These profiles are second priority, so most items are tagged Less important. No site text mentions the candidate, a recruiter, the online assessment or another candidate's work.

## Files

- `site/data/guide/support-chains-data.js`: 5 guide sections, 15 chains, 41 follow-ups. Each section starts with an "In one minute" list and a "Read first" line that links the existing texts by their titles (subject.html, guide.html and interview.html links). Each chain is one h3 with a tag, an opening question, a "Say it in 60 seconds" answer, 2 or 3 follow-ups in `details.model` boxes (with the setting, command or metric where there is one), a Key terms line and a Sources line. The html is in JavaScript template strings, not JSON strings; the checkers load the file with `vm`, so that works.
- `site/data/q/chains-data.js`: 12 quiz questions, chdata-01 to chdata-12, all written as symptoms to diagnose, each wrong option with its reason, one https primary source each.
- `site/data/subjects.js`: 4 one-line edits (below).
- `site/data/picks.js`: rebuilt with `node tools/subject-picks.js`.

## Sections and chains

### sup-ch-hadoop: "Follow-up chains: Hadoop and MapReduce" (order 11.1, topic hadoop, shown by subject stream)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| What is big data? | What is big data, and what are the three Vs? | 2 (why not a bigger server; where support meets each life cycle step) | Can skip | B171 |
| Walk me through a MapReduce job | How does a MapReduce word count work, step by step? | 2 (how many maps and reduces, default 1 reducer, 0.95 or 1.75; when a combiner is wrong) | Less important | B175 |
| MapReduce 1 against MapReduce 2 (YARN) | What changed between MapReduce 1 and MapReduce 2? | 3 (old programs on YARN, mapred against mapreduce API; job stuck in ACCEPTED, maximum-am-resource-percent 10 percent; find a failed attempt's log) | Less important | B175 |
| Data locality and the shuffle | What is data locality, and what happens in the shuffle? | 2 (locality on EMR with S3, Spark levels, spark.locality.wait 3s, node-locality-delay 40; the shuffle in detail: 100 MB buffer, 0.80 spill, local dirs, 10-way merge, 5 parallel copies) | Less important | B177 |
| A MapReduce job is slow, or one reducer has run for hours | A job on EMR is stuck in the reduce phase for hours. What do you do? | 3 (only one reducer, the default; slow start 0.05, task timeout 600000 ms, speculative execution does not fix skew; prove skew with counters) | Less important | B176 |

### sup-ch-spark: "Follow-up chains: Spark APIs and Kafka" (order 11.2, topics spark and streaming, shown by subject stream)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| RDD, DataFrame and Dataset | What is the difference between an RDD, a DataFrame and a Dataset? | 3 (encoders and memory, Kryo for RDDs; Spark Connect has no RDD or SparkContext; when an RDD still fits) | Less important | B165 |
| Kafka's architecture, and a broker that fails | Explain Kafka's architecture. What happens when a broker fails? | 3 (follower leaves the ISR, MSK metrics, RF 3 and minISR at most RF minus 1; unclean leader election off since 0.11.0.0, OfflinePartitionsCount; disk full, KafkaDataLogsDiskUsed at 85 percent) | Less important | B180 |
| ZooKeeper against KRaft, and split brain | What is KRaft, and how does Kafka avoid split brain? | 3 (3 or 5 controllers, 4 survive only 1 failure, combined mode not for critical clusters; epochs, one vote per epoch, FENCED_LEADER_EPOCH, KIP-380 broker epoch; MSK: KRaft from 3.7.x, UpdateClusterKafkaVersion migration, ActiveControllerCount) | Less important | B180 |

### sup-ch-dw: "Follow-up chains: warehouses, lake tables and Lake Formation" (order 11.3, topic analytics, shown by subject warehouse)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| A data warehouse against a database | What is the difference between a data warehouse and a database? | 3 (Redshift keys are informational, DISTINCT can return duplicates; DELETE marks rows, automatic VACUUM DELETE pauses under load; Aurora zero-ETL) | Less important | B182 |
| Copy on write against merge on read | What is the difference between copy on write and merge on read? | 3 (Athena _ro against _rt; snapshot reads slow because compaction does not run, hoodie.compact.inline; Iceberg write.*.mode defaults and format version 2) | Less important | B170 |
| Lake Formation blocks a query that IAM allows | IAM allows the user, but the Athena query fails. Why? | 3 (IAMAllowedPrincipals default grant explains one table working; exact errors: storage descriptor, DATA_LOCATION_ACCESS, Illegal combination; direct S3 access is not blocked, Lake Formation throttling) | More important (DEA-C01 task 4.2.4, exam_guides_data_ai.md) | B188 |

### sup-ch-db: "Follow-up chains: DELETE, TRUNCATE and keys" (order 11.4, topic databases, shown by subject db-choose)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| DELETE against TRUNCATE | What is the difference between DELETE and TRUNCATE? | 3 (TRUNCATE refused by a foreign key, CASCADE; space after DELETE, VACUUM against VACUUM FULL; a hung TRUNCATE waits for ACCESS EXCLUSIVE, pg_blocking_pids, lock_timeout) | Less important | B196 |
| Primary, unique and foreign keys | What are primary, unique and foreign keys? | 3 (two NULLs in a unique column, NULLS NOT DISTINCT; ON DELETE choices, NO ACTION against RESTRICT, MySQL indexes FKs; SQLSTATE 23503, 23505, 23502) | Less important | B196 |

### sup-ch-ml: "Follow-up chains: SageMaker endpoints" (order 11.5, topic aiml, shown by subject ml)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| A SageMaker endpoint fails to start | The endpoint goes to Failed. How do you troubleshoot it? | 3 (model still loading: ContainerStartupHealthCheckTimeoutInSeconds and ModelDataDownloadTimeoutInSeconds, 60 to 3600; works with docker run but not on SageMaker: serve, 8080, 250 ms, 60 s, read-only /opt/ml/model, exec form ENTRYPOINT, network isolation; access denied: execution role, iam:PassRole) | More important (container contract row in exam_guides_data_ai.md) | B201 |
| The endpoint is InService, but calls fail or are slow | The endpoint is InService, but calls fail. What do you check? | 2 (6 MB body and 60 s limits, Asynchronous Inference 1 GB and one hour, socket timeout 70 s; ModelLatency against OverheadLatency) | Less important | B201 |

Not repeated, linked instead: Spark: how a job runs and why it fails; Hadoop, YARN, Hive and HBase; Batch and streaming: Spark, Kafka, and Flink (acks, min.insync.replicas); Analytics; Which kind of database, and why; Keys, rules and normalization (the PostgreSQL FK index); Blocking: one session holds up the others; Vacuum, bloat and transactions that never end; AI and machine learning (/ping, log group).

## Quiz questions

All have roles ["support"], `from: ["chains-data:<id>"]`, and t equal to the first topic.

| id | topic | imp | symptom | picked by subject |
|---|---|---|---|---|
| chdata-01 | hadoop | less | one reducer of 200 runs for hours, 40 times the input records | stream (all) |
| chdata-02 | hadoop | less | 800 maps, 1 reducer, nothing sets the count | stream (all) |
| chdata-03 | analytics | less | Athena orders_ro shows yesterday's prices on a Hudi MoR table | warehouse (rest) |
| chdata-04 | analytics | less | Redshift SELECT DISTINCT returns duplicate primary keys | warehouse (rest) |
| chdata-05 | analytics | more | one table works, the next fails: IAMAllowedPrincipals | warehouse (rest) |
| chdata-06 | streaming | less | MSK RF 3 and minISR 3, producers fail during an upgrade | stream (all) |
| chdata-07 | streaming | less | 4 KRaft controllers survive only 1 failure | stream (all) |
| chdata-08 | databases | less | MySQL TRUNCATE inside a transaction, then ROLLBACK | db-locks (find: transaction) |
| chdata-09 | databases | less | PostgreSQL TRUNCATE refused by a foreign key | db-choose (rest) |
| chdata-10 | aiml | more | 30 GB model, endpoint Failed while loading | ml (all) |
| chdata-11 | aiml | less | ModelError 424 from InvokeEndpoint | ml (all) |
| chdata-12 | spark | less | RDD code fails on Spark Connect | stream (all) |

No `q` list edits were needed: every question is picked by a subject's all, rest or find.

## Subject edits (site/data/subjects.js, one line each)

- stream: deeper `'dai-strm sup-bd'` became `'dai-strm sup-bd sup-ch-hadoop sup-ch-spark'`
- warehouse: deeper `'dai-cloud sup-an'` became `'dai-cloud sup-an sup-ch-dw'`
- db-choose: deeper `'sup-db'` became `'sup-db sup-ch-db'`
- ml: deeper `'sol-dsml psk-torch'` became `'sol-dsml psk-torch sup-ch-ml'`

## Facts checked, with sources

Hadoop and MapReduce
- One map per input split; maps usually follow the number of blocks; reduces default 1 (`mapreduce.job.reduces`); 0.95 or 1.75 times nodes times containers; 0 reduces means no sort. hadoop.apache.org/docs/stable/.../MapReduceTutorial.html and mapred-default.xml
- `mapreduce.task.io.sort.mb` 100, `mapreduce.map.sort.spill.percent` 0.80, `mapreduce.task.io.sort.factor` 10, `mapreduce.reduce.shuffle.parallelcopies` 5, `mapreduce.job.reduce.slowstart.completedmaps` 0.05, `mapreduce.task.timeout` 600000, map and reduce maxattempts 4, speculative execution true, `mapreduce.map.output.compress` false, `mapreduce.cluster.local.dir` holds intermediate data. mapred-default.xml
- `mapred job -status`, `-counter`, `-list-attempt-ids`, `-logs`. hadoop.apache.org/docs/stable/.../MapredCommands.html
- MR1: single master JobTracker, one TaskTracker per node; `mapred.tasktracker.map.tasks.maximum` and reduce maximum default 2. hadoop.apache.org/docs/r1.2.1/mapred_tutorial.html and cluster_setup.html
- YARN splits resource management from job scheduling and monitoring: ResourceManager, per-application ApplicationMaster, NodeManager. hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YARN.html
- Old mapred API binary compatible; mapreduce API source compatible (recompile). MapReduce_Compatibility_Hadoop1_Hadoop2.html
- `maximum-am-resource-percent` default 10 percent, limits concurrent active applications; `node-locality-delay` 40; free resources can go to a queue beyond its capacity. hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html
- "Hardware failure is the norm rather than the exception"; computation near the data is more efficient. hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html
- Three Vs (volume, variety, velocity) and the life cycle collect, store, process and analyze, consume and visualize. aws.amazon.com/what-is/big-data/
- ResourceManager UI on port 8088 of the primary node. docs.aws.amazon.com/emr/latest/ManagementGuide/emr-web-interfaces.html; S3 storage on EMR: emr-plan-file-systems.html

Spark
- Spark SQL uses structure information to optimize; Dataset added in 1.6, Scala and Java only; DataFrame is Dataset[Row]. spark.apache.org/docs/latest/sql-programming-guide.html
- Encoders allow filter, sort and hash without deserializing. sql-getting-started.html
- Kryo recommended over Java serialization; locality levels; `spark.locality.wait` 3s. tuning.html, configuration.html
- Quick start recommends Dataset over RDD. quick-start.html
- Spark Connect does not support RDD or SparkContext. spark-connect-overview.html

Kafka, ZooKeeper and MSK
- Leader and followers, ISR, `replica.lag.time.max.ms`, committed means all ISR have it, N minus 1 failures tolerated, unclean election off by default since 0.11.0.0. kafka.apache.org/44/design/design/
- 3 or 5 controllers, majority needed, combined mode not for critical deployments. kafka.apache.org/44/operations/kraft/
- 4.0 is KRaft only; migrate before upgrading. kafka.apache.org/44/getting-started/upgrade/
- Epoch per election, one vote per voter per epoch, majority, FENCED_LEADER_EPOCH. KIP-595 (cwiki)
- Broker epoch to reject outdated control requests. KIP-380 (cwiki)
- ZooKeeper needs a majority. zookeeper.apache.org/doc/r3.9.3/zookeeperAdmin.html
- MSK KRaft from 3.7.x, controllers at no extra cost and managed, migration with UpdateClusterKafkaVersion, `--zookeeper` removed in 3.0, ActiveControllerCount. docs.aws.amazon.com/msk/latest/developerguide/kraft-intro.html and metrics-details.html
- RF at least 3, minISR at most RF minus 1, minISR equal to RF can block producing during a rolling update, one broker offline at a time, KafkaDataLogsDiskUsed alarm at 85 percent, consuming does not remove messages, retention settings. docs.aws.amazon.com/msk/latest/developerguide/bestpractices.html

Warehouses, lake tables, Lake Formation
- Redshift columnar, 1 MB blocks; constraints informational, planner trusts them, DISTINCT can return duplicates, NOT NULL enforced; COPY for bulk loads; DELETE marks rows, automatic VACUUM DELETE based on deleted rows, runs at low load and pauses at high load. docs.aws.amazon.com/redshift/latest/dg/ c_columnar_storage_disk_mem_mgmnt.html, t_Defining_constraints.html, t_Updating_tables_with_DML_commands.html, t_Reclaiming_storage_space202.html
- Aurora zero-ETL to Redshift in near real time. docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/zero-etl.html
- Hudi CoW and MoR, read optimized queries see only compacted data; compaction async by default, `hoodie.compact.inline`. hudi.apache.org/docs/table_types and /compaction
- Athena `_ro` and `_rt` tables for MoR. docs.aws.amazon.com/athena/latest/ug/querying-hudi.html and querying-hudi-merge-on-read-create-table-examples.html
- Iceberg write.delete/update/merge.mode default copy-on-write; MoR needs format v2; format-version default 2 since 1.4.0. iceberg.apache.org/docs/latest/configuration/
- Lake Formation and IAM both checked; lakeformation:GetDataAccess; registered location role vends credentials. lf-permissions-overview.html
- Default Super to IAMAllowedPrincipals and "Use only IAM access control". change-settings.html
- DATA_LOCATION_ACCESS error; Illegal combination with IAMAllowedPrincipals. docs.aws.amazon.com/lake-formation/latest/dg/troubleshooting.html
- Direct S3 access is not blocked. access-control-underlying-data.html
- "Required table storage descriptor is not populated": DESCRIBE and SELECT; cross-account DESCRIBE on the original in account A and SELECT on the resource link in account B; HIVE_CANNOT_OPEN_SPLIT with AWSLakeFormationException Rate exceeded; timeouts from Glue or Lake Formation throttling, check CloudTrail. docs.aws.amazon.com/athena/latest/ug/troubleshooting-athena.html

Databases
- PostgreSQL TRUNCATE: no scan, reclaims space at once, ACCESS EXCLUSIVE, refuses with FK references unless truncated together or CASCADE, no ON DELETE triggers, transaction-safe. postgresql.org/docs/current/sql-truncate.html
- ACCESS EXCLUSIVE conflicts with every mode including ACCESS SHARE. explicit-locking.html
- VACUUM marks space reusable, usually not returned; VACUUM FULL returns it with ACCESS EXCLUSIVE. routine-vacuuming.html
- `lock_timeout` 0 disables. runtime-config-client.html
- PK unique and not null, one per table; unique constraint creates a unique B-tree index; NULLs not equal by default, NULLS NOT DISTINCT; ON DELETE choices, NO ACTION can be deferred and RESTRICT cannot. ddl-constraints.html
- 23503 foreign_key_violation, 23505 unique_violation, 23502 not_null_violation. errcodes-appendix.html (fetched this session)
- MySQL TRUNCATE drops and re-creates, implicit commit, cannot roll back, fails with FKs from other tables (same table allowed), resets AUTO_INCREMENT, no ON DELETE triggers. dev.mysql.com/doc/refman/8.4/en/truncate-table.html
- MySQL needs and creates the FK index. create-table-foreign-keys.html

SageMaker
- `docker run image serve`, port 8080, /invocations and /ping, accept connections within 250 ms, answer within 60 s, /opt/ml/model read-only, tar.gz, exec form ENTRYPOINT, SIGKILL 30 s after SIGTERM. docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html
- ContainerStartupHealthCheckTimeoutInSeconds and ModelDataDownloadTimeoutInSeconds 60 to 3600. API_ProductionVariant.html
- EndpointStatus Failed and FailureReason; only DeleteEndpoint on a Failed endpoint. API_DescribeEndpoint.html
- Execution role reads model artifacts and the image; iam:PassRole; EnableNetworkIsolation blocks all inbound and outbound calls. API_CreateModel.html (fetched this session)
- ModelError 424 with OriginalStatusCode, OriginalMessage, LogStreamArn; ModelNotReadyException 429; ValidationError 400; body limit 6 MB; socket timeout 70 s for 50 to 60 s models. API_runtime_InvokeEndpoint.html
- ModelLatency and OverheadLatency in microseconds, Invocation4XXErrors, Invocation5XXErrors, InvocationModelErrors, InvocationsPerInstance. monitoring-cloudwatch.html
- Asynchronous Inference: 1 GB, up to one hour, S3 input and output. async-inference.html

Removed while writing because no source confirmed it: a Redshift UPDATE being a delete plus an insert (the vacuum page does not say it), and the order in which SageMaker gets the artifact and the image.

## Existing site facts that look wrong

None found in the texts these chains link to. Two small notes:
- sup-ml says "GET /ping". The SageMaker page says GET for health checks in one place and "accept POST requests to /invocations and /ping" in another. That is an inconsistency in the AWS page, not a site error.
- The blocking topic in the db interview guide says that new queries queue behind a waiting ALTER TABLE, and cites PostgreSQL pages. I did not repeat that for TRUNCATE, because the PostgreSQL TRUNCATE and locking pages do not state the queue order themselves.

## Checks

- `node tools/subject-picks.js`: "Wrote site/data/picks.js: 198 subjects, 1112 places, 170 KB."
- Every chdata question is picked by a subject (table above). The four sections show on their subject pages: stream 21 follow-ups, warehouse 9, db-choose 6, ml 5. Tested in the browser with a scratch answer log on port 8391, with no console errors. The test server is stopped, and no answers were written.
- `node check-data.js`, last lines:

```
Note: study map: 198 subjects, 23 job families, 143 study sheets. On no sheet: db-server

9 problems:
  data/guide/changes.js: not listed in data/files.js, so no page loads it
  data/interview/aieng-review.js: not listed in data/files.js, so no page loads it
  data/interview/aieng-sources.js: not listed in data/files.js, so no page loads it
  data/interview/aieng-topics-1.js: not listed in data/files.js, so no page loads it
  data/interview/analytics-review.js: not listed in data/files.js, so no page loads it
  data/interview/analytics-sources.js: not listed in data/files.js, so no page loads it
  data/interview/analytics-topics-1.js: not listed in data/files.js, so no page loads it
  data/interview/dataeng-review.js: not listed in data/files.js, so no page loads it
  data/interview/dataeng-sources.js: not listed in data/files.js, so no page loads it
```

All 9 are new files from other sessions that are not yet in `data/files.js`. None is mine. Because check-data skips the subject-map checks while any problem exists, I also ran a scratch copy of check-data that treats only that rule as a note. It printed "No problems found." So my files, my subject lines and picks.js pass every other check.

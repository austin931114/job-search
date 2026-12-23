# AWS core services, databases and the data profiles (AI and ML, Analytics, Big Data, Spark, Hadoop): verification of the support prep, 2026-12-23

Scope: `site/data/guide/support.js` sections sup-core, sup-db, sup-bd, sup-an, sup-ml, sup-spark and sup-hadoop; quiz and term files aws-core and cloud (owned), and support-role items in databases, bigdata, spark, hadoop, streaming, analytics, aiml and llm (shared); the database interview guide `site/data/interview/db-*.js`; `research/05-test-focus-and-relearning.md` and `research/22-database-troubleshooting-2026-12-22.md`. No private findings came up, so nothing went to `reports/`.

Counts for this run:

| What | Count |
|---|---|
| Claims checked against a primary source | 45 (31 against pages fetched in this run, 14 against vendor defaults the site already cites) |
| Facts fixed (wrong, outdated or incomplete) | 9, in 7 files |
| Other fixes | 3 (a positional reference, a stale question count, a missing correction note) |
| New facts added | 20 new bullets or table rows (sup-core 4, sup-an 6, sup-db 4, sup-ml 4, sup-bd 1, sup-spark 1) and 8 bullets extended with new facts |
| Guide topics (h3) given a tier tag | 22 new (sup-core 6, sup-db 4, sup-bd 3, sup-an 5, sup-ml 4); sup-spark and sup-hadoop already had 12 |
| Quiz items given a support tag | 90 new (64 More important, 26 Less important); 0 existing tags changed |
| "Say it in 60 seconds" answers and "Key terms:" lines | 23 of each, one for every More important topic in the 7 sections |
| `node check-data.js` | 15 problems, all "interview devops: source ... is not used" in another session's files; none in this slice |

## Which claims in this slice were wrong or outdated?

### Takeaway
Most numbers were right: Spark defaults, Kinesis shard limits, RDS and Aurora failover times, DynamoDB partition limits, EMR HDFS replication and the Lambda timeout all match the current docs. The fixes are about things AWS changed in 2026: EC2 now has an attached EBS status check, EBS has Multi-AZ volumes, Bedrock enables most models on first use, and the Performance Insights dashboard gave way to CloudWatch Database Insights (with two different dates in AWS's own pages). Research note 05 still read as if the test skipped the profiles, which the owner's own test disproved.

### Cited Findings
Verified as correct, no change needed:
- Lambda's maximum timeout is now 1,800 seconds (30 minutes), with 5,400 seconds for some Lambda Managed Instances invocations, so the term card's "up to 1,800 seconds" is current ([Lambda quotas](https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html)).
- A provisioned Kinesis shard takes up to 1 MB/s or 1,000 records/s of writes and serves 2 MB/s of reads, 5 GetRecords calls per second; retention is 24 hours by default and up to 8,760 hours ([Kinesis quotas](https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html)).
- `spark.sql.shuffle.partitions` is 200, `autoBroadcastJoinThreshold` 10 MB, AQE on by default since 3.2.0, skew factor 5 and threshold 256 MB, `maxPartitionBytes` 128 MB ([Spark SQL tuning](https://spark.apache.org/docs/latest/sql-performance-tuning.html)).
- RDS Multi-AZ failover is typically 60 to 120 seconds, the standby cannot serve reads, and the DNS record moves to the standby ([RDS failover](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html)).
- Aurora restores service by promoting a replica "typically in less than 60 seconds, and often less than 30"; with no replica it recreates the writer, typically in under 10 minutes ([Aurora high availability](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html)).
- A DynamoDB partition serves at most 3,000 read units and 1,000 write units per second, and throttling exceptions carry reasons such as `TableWriteKeyRangeThroughputExceeded` ([DynamoDB throttling](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/throttling-diagnosing-workflow.html)).
- EMR sets `dfs.replication` to 1 below four core nodes, 2 below ten, 3 otherwise ([EMR HDFS configuration](https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-hdfs-config.html)); S3A is the default S3 connector from EMR 7.10.0 ([EMR S3A](https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-s3a-migrate.html)).
- Athena powered by DuckDB is a preview engine that bills for compute and uses DuckDB SQL ([Athena DuckDB](https://docs.aws.amazon.com/athena/latest/ug/use-duckdb.html)).
- Bedrock: 429 is a quota, 503 is capacity, 403 is access, 400 is a bad request ([Bedrock error codes](https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html)).
- Trusted Advisor gives all checks and the API to Business Support+, Enterprise and Unified Operations; Basic gets service limit checks and selected security and fault tolerance checks; Developer and Business Support end on 2027-01-01 ([Trusted Advisor](https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html)).
- OpenSearch: red means a primary shard and its replicas are unassigned, and automated snapshots fail while red; writes are blocked when `JVMMemoryPressure` stays over 92% for 30 minutes and unblocked at 88% or lower for five minutes; writes can fail below the smaller of 20% or 20 GiB free; 1,000 shards per node by default ([OpenSearch troubleshooting](https://docs.aws.amazon.com/opensearch-service/latest/developerguide/handling-errors.html)).
- STS: role sessions last 3,600 seconds by default, from 900 seconds up to the role's maximum of 1 to 12 hours; role chaining caps a session at one hour ([AssumeRole](https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html)).
- S3: Standard-IA and One Zone-IA have a 30-day minimum and 128 KB minimum billable size; Glacier Instant Retrieval and Flexible Retrieval 90 days; Deep Archive 180 days; Intelligent-Tiering has no minimum duration ([S3 storage classes](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html)).
- gp3 reaches 80,000 IOPS and 2,000 MiB/s ([EBS volume types](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volume-types.html)).

Fixed in place:

| File and item | Old claim | New claim | Primary source |
|---|---|---|---|
| support.js sup-ml, Bedrock errors | "Most models are enabled on first use in 2026" | In commercial Regions most models are enabled on first use; the first call to a third-party model needs AWS Marketplace permissions and a valid payment method; an IAM policy or SCP that denies the model still blocks it | [Bedrock model access](https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html) |
| support.js sup-db, High CPU | Database Insights "replaced Performance Insights, which ended on 2026-07-31" | It replaced the Performance Insights dashboard in mid-2026, and the Performance Insights API still works | [Performance Insights overview](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.Overview.html) (AWS pages give both 2026-06-30 and 2026-07-31) |
| db-topics-4.js line 44 | "replaced Performance Insights ... in July 2026" | "replaced the Performance Insights dashboard ... in mid-2026, and the Performance Insights API still works" | same |
| research/22 line 287 | "AWS ended it on 2026-07-31" | dashboard replaced in mid-2026, both dates noted, API still works | same |
| support.js sup-core, EC2 status checks | two checks only | adds the attached EBS check on Nitro instances (wait, replace the volume, or stop and start) | [EC2 status checks](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html) |
| t/aws-core.js `status-check` | "The two main ones are the system status check ... and the instance status check" | every instance gets both; Nitro instances also get the attached EBS check (`StatusCheckFailed_AttachedEBS`) | same |
| t/aws-core.js `ebs` (more) | "A volume lives in one Availability Zone" | adds Multi-AZ volumes (gp3 or io2, chosen at creation, synchronous copy, manual failover) | [EBS Multi-AZ volumes](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-multi-az-volumes.html) |
| t/aws-core.js `ebs` (test) | "EBS volumes are bound to one Availability Zone" | same, with the Multi-AZ exception | same |
| t/aws-core.js `availability-zone` (test) | "EBS volumes and subnets are zonal" | same, with the Multi-AZ exception | same |

Other fixes: sup-spark said "See the skew fixes above", now "See the skew fixes in Joins and skew" (house rule on naming topics by title); the sup-an quiz button said 22 questions, the topic has 30; research/05 now starts with the 2026-12-17 correction that already heads `reports/AWS support test focus and relearning.md`, and says its session table is a record, not study advice.

### Inferences
- The Performance Insights change is a wording fix more than a date fix. Customers will still say "Performance Insights", and the API still answers, so "ended" overstated it.
- The attached EBS check matters in a ticket: a third failing check with healthy system and instance checks points at storage, not the host or the guest.

### Gaps
- The IAM policy evaluation page returned no text, so the permission-layer bullet (SCP, permissions boundary, session policy) rests on the AssumeRole page and on standard IAM behavior, not on a fresh read of that page.
- Hadoop, YARN and Hive defaults (block size, safe mode 99.9%, disk health 90%, application master share 10%), the database isolation defaults, MySQL `lock_wait_timeout` and PostgreSQL standby delay were checked against well-known defaults that the site already cites, not refetched.
- Not changed, because not clearly wrong: `q/databases.js` (item near line 838) and `t/databases.js` (term near line 1534) say Performance Insights ended on July 31, 2026. Listed below for the coordinator.

## What do the online assessment and the interviews test for these profiles, and does the site match?

### Takeaway
For the Big Data profile the evidence is consistent: Spark internals and Hadoop architecture, asked in detail. That is the owner's own report of the assessment and four to five candidate reports. Analytics reports name warehousing and streaming. No candidate report names AI and ML questions; only postings do. The site covers almost everything reported. The gaps were RDD versus DataFrame versus Dataset (added), Elasticsearch or OpenSearch memory (added), and Kerberos, Presto and ZooKeeper, which only postings mention (left out, Can skip level evidence).

### Cited Findings
- The posting for job 10624392 asks for troubleshooting in at least three of Compute, Storage, Networking, CDN, Databases, DevOps, Big Data and Analytics, Security or Application Development, and prefers AI and ML, Well-Architected, scripting and CI/CD; it says nothing about the assessment ([posting 10624392](https://atoz.amazon/en-us/jobs/job/10624392)).
- The owner reports that the assessment went deep on the chosen profiles, with many detailed Spark and Hadoop questions, and asked networking topics the pages lacked (`AGENTS.md`, and the correction at the top of `reports/AWS support test focus and relearning.md` in this repository).
- A Blind report for the analytics profile lists the stages (assessment, phone screen, loop of 4) and the study list: SQL and NoSQL, networking and Linux basics, data warehousing, real-time streaming and debugging failed streaming jobs ([Blind, analytics, 2022](https://www.teamblind.com/post/aws-cloud-support-engineer-analytics-pszokhou)).
- A Blind report for big data describes about 3 technical and 2 Leadership Principle interviews without naming topics ([Blind, big data, 2021](https://www.teamblind.com/post/aws-cloud-support-engineer-big-data-interview-tipstricks-help-ss2nwv2e)).
- Prepfully lists big data and warehousing (Redshift, ETL, Elasticsearch JVM memory, Kafka and Kinesis) and databases (tuning, deadlocks, keys, normalization, clustered and non-clustered indexes, NULL); it lists no ML topics ([Prepfully, 2024](https://prepfully.com/interview-guides/aws-cloud-support-engineer)).
- Glassdoor reports collected for research 05 cover transformations and actions, driver and executors, repartition and coalesce, HDFS, YARN and Hive bucketing (`research/05-test-focus-and-relearning.md`). Search snippets of other Glassdoor reports (2020 and 2024) add HDFS and YARN job submission, RDD versus DataFrame versus Dataset, YARN monitoring, and Spark with EMR; those pages returned HTTP 403, so only the snippets were read.

Coverage, by what is asked:

| Area asked | Sources | Site |
|---|---|---|
| Spark execution, shuffles, partitions, repartition and coalesce, joins, skew, memory errors | 6 (owner's test, research 05 Glassdoor, 3 Glassdoor snippets, postings) | yes (sup-spark, 42 questions) |
| RDD versus DataFrame versus Dataset | 1 (Glassdoor snippet) | added (sup-spark, Worth knowing) |
| HDFS, YARN, NameNode failover, job submission | 5 (owner's test, research 05, 2 snippets, postings) | yes (sup-hadoop, 20 questions) |
| Hive partitions and buckets | 2 | yes |
| EMR nodes, steps, logs, Spot | 2 (snippet, postings) | yes; failures and cluster termination expanded (sup-bd) |
| HBase, Presto, ZooKeeper, Kerberos | postings only | partial (HBase hot-spotting); others no |
| Warehousing (Redshift) and ETL | 2 (Blind analytics, Prepfully) | yes (sup-an Redshift, WLM added) |
| Streaming: Kinesis, Kafka, failed stream jobs | 2 | yes (sup-an Kinesis with numbers; Kafka in sup-hadoop and q/streaming) |
| Elasticsearch or OpenSearch JVM memory | 1 (Prepfully) | added (sup-an OpenSearch) |
| SQL, NoSQL, tuning, deadlocks, indexes | 2 | yes (sup-db and the db interview guide) |
| AI and ML: SageMaker, Bedrock | 2 postings, 0 candidate reports | yes (sup-ml) |
| AWS core troubleshooting: IAM, VPC, EC2, load balancers | posting basic qualifications | yes (sup-core) |

Tags added, by evidence (no existing tag changed):

| Where | New tags | Reason |
|---|---|---|
| sup-spark, sup-hadoop | none (already More for the 8 core topics) | strongest evidence: owner's test and 5 to 6 reports |
| sup-bd | EMR nodes and storage: More; When an EMR step or cluster fails: More; Spark, YARN and Hive: a reminder: Less | the reminder repeats sup-spark and sup-hadoop, so it points there instead of being studied twice |
| sup-an | Redshift, Athena and Glue, Kinesis and Firehose: More; OpenSearch: Less; Leave these: Skip | 2 sources each for warehousing and streaming; 1 for OpenSearch |
| sup-ml | Model basics, SageMaker, Bedrock: More; RAG, fine-tuning and terms: Less | profile chosen and posting prefers AI and ML, but no interview reports, so concept trivia stays Less |
| sup-db | RDS and Aurora, Cannot connect or slow, DynamoDB: More; Worth knowing (DMS, SQL basics): Less | 2 sources; SQL depth lives in the db interview guide |
| sup-core | VPC traffic, Permissions, EC2 and EBS, Errors customers bring: More; Worth knowing: Less; Leave these: Skip | basic qualifications plus the Deployment and Web interviews the owner faces next |
| q/aws-core (27) | 19 More, 8 Less | Less: /28 subnet sizing, gp2 burst, durability and deletes, CloudFront 502, long Lambda jobs, shared responsibility, RPO, disaster recovery strategy |
| q/bigdata (16) | 15 More, 1 Less | Less: why a cluster ended by itself (bd-15) |
| q/analytics (20 untagged) | 15 More, 5 Less | Less: Redshift disk full, WLM, crawler new column, Firehose delay, Spectrum |
| q/aiml (24) | 13 More, 11 Less | More: overfitting, precision and recall, imbalanced accuracy and the SageMaker and Bedrock errors; Less: splits, learning rate, regression, LLM concepts |
| q/llm llm-02, q/streaming strm-18, q/cloud cloud-13 | Less, More, More | llm-02 is a design question; strm-18 is the Kinesis hot key; cloud-13 is Athena partitions and Parquet |

Top 5 to study first in this slice:
1. Spark: How a job runs, Shuffles, Joins and skew, Memory errors, Reading the Spark UI. The assessment went deepest here, and every big data report asks it.
2. HDFS, YARN and Hive. Same evidence; the NameNode, ACCEPTED applications and missing partitions are the usual questions.
3. Permissions: IAM, temporary credentials and S3 403. It comes up in every support area, including the Deployment and Web interviews.
4. RDS and DynamoDB: cannot connect, failover and hot partitions. Databases are in the basic qualifications and in both analytics reports.
5. Load balancer 502, 503 and 504 and VPC traffic. Web and deployment tickets start here.

### Inferences
- With the assessment behind the owner and the interviews centered on Deployment or Web and Mobile, the data profiles matter most for a retake or a data-profile loop. That is why the role-level tiers for analytics and aiml can stay Less important for now.
- The analytics reports and Prepfully read like the same small set of topics, so the 2-source rows are weaker than they look.

### Gaps
- No candidate report of AI and ML profile questions was found; the More tags in sup-ml rest on the profile choice and the posting.
- Glassdoor pages could not be opened; their snippets were not read in context.
- Kerberos on EMR, Presto or Trino, ZooKeeper and Amazon MSK are not covered; only postings mention them.
- Term cards (`t/aws-core.js` 85, `t/analytics.js` 67, `t/aiml.js` 62, `t/bigdata.js` 31) still have no support tags.

## Is each More important topic easy to study: a 60-second answer, a Key terms line and a one-sheet summary?

### Takeaway
Yes, now. Before this run, sup-spark and sup-hadoop had tiers but no spoken answers or key terms, and the other five sections had neither tiers nor answers. Every one of the 23 More important topics in the seven sections now ends with a "Say it in 60 seconds" callout (a question and a spoken answer of about 120 to 150 words) and a "Key terms:" line that explains each term in a few words. Each section keeps its "In one minute" summary at the top, and sup-bd and sup-core gained one line each so the summary names every More important topic.

### Cited Findings
- The callout format copies the one already used in `site/data/guide/support-interviews.js` (label "Say it in 60 seconds", a bold question, an answer paragraph), and check-data passes it.
- Counts per section after the edits: sup-spark 5, sup-hadoop 3, sup-bd 2, sup-an 3, sup-ml 3, sup-db 3, sup-core 4 answers and key-term lines; tags, lists and callouts are balanced in every section (checked with a script).
- The answers reuse only facts that are cited above or already in the section, for example the Kinesis limits ([Kinesis quotas](https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html)) and the Aurora failover times ([Aurora high availability](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html)).

### Inferences
- The answers name other topics by title (for example "Joins and skew"), so they still make sense on a subject page where the order differs.

### Gaps
- The answers were not timed aloud; a few may run past 60 seconds at a slow pace.
- `site/data/picks.js` is out of date after these edits (`node tools/subject-picks.js --check` says so), so reading times on subject pages are stale until it is regenerated.

## Shared file changes for the coordinator

1. Run `node tools/subject-picks.js`, then `node check-data.js`. This slice changed guide sections and quiz tags, so `site/data/picks.js` is out of date. I did not write it, because it is a shared file.
2. `site/data/subjects.js`, subject `stream` (group `data`): move `sup-hadoop` from `deeper` to `read`, so it reads `read: 'sup-spark sup-hadoop', deeper: 'dai-strm sup-bd'`. Why: the assessment asked detailed Hadoop questions, and Glassdoor reports ask HDFS and YARN architecture, so Hadoop is not optional reading for this role.
3. `site/data/subjects.js`, new subject in group `data`, after `warehouse`: `{ id: 'aws-data', name: 'Athena, Glue, Kinesis and OpenSearch', can: 'Say why an Athena query scans too much or misses new data, why one Kinesis shard throttles, and what a red OpenSearch domain means.', read: 'sup-an', topics: 'analytics streaming cloud', find: 'Athena|Glue|crawler|bookmark|Kinesis|Firehose|\\bshard|OpenSearch|Spectrum' }`, and change `warehouse` to `deeper: 'dai-cloud'`. Why: today sup-an is only deeper reading under a warehouse subject whose main text is about Snowflake, BigQuery and Redshift speed, so a support candidate does not find Athena, Kinesis or OpenSearch there. It also needs a place on the support study sheet for the data profiles in `site/data/paths.js`. Expect check-data to flag the new subject until paths.js and picks.js agree.
4. `site/roles/support.js`: no tier change proposed. Keep `analytics`, `aiml` and `aws-core` at Less important while the interviews are Deployment or Web and Mobile. If the owner prepares a retake or a data-profile loop, raise `analytics` and `aiml` to More important (evidence: the owner's assessment report).
5. Not edited, outside this slice or not clearly wrong:
   - `site/data/q/databases.js` (item near line 838) and `site/data/t/databases.js` (term near line 1534) say Performance Insights ended on July 31, 2026. Suggest: "replaced the Performance Insights dashboard in mid-2026; the Performance Insights API still works" ([Performance Insights overview](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.Overview.html)).
   - `site/data/interview/linux-topics-2.js` (near line 276, linux family) speaks of "the two checks". Still right for system and instance checks; it could mention the attached EBS check on Nitro instances.
   - `site/data/q/cloud.js` and `site/data/t/cloud.js`: the 19 quiz items and 30 terms for data-ai and bi-ae were not reviewed; only cloud-13 got a support tag.
6. check-data reports 15 problems, all "interview devops: source ... is not used" (az-akspools, az-acr, az-wid, az-pipe, az-armconn, az-bicep, az-k8smon, ps-getsvc, ps-winevent, ps-tnc, ps-nettcp, ps-pipe, ps-auto, ps-exec, win-ssh). They belong to the devops guide session, not this slice.

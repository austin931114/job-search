// Quiz questions for gaps found by the Amazon question gap audit, 2026-12-23 (research/43). Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
// This file holds the data profiles: Hadoop, Spark, Kafka, lake tables, Redshift, Lake Formation, keys and TRUNCATE, SageMaker endpoints.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    id: 'chdata-01',
    t: 'hadoop',
    topics: ['hadoop'],
    roles: ['support'],
    imp: { support: 'less' },
    q: 'A MapReduce job on EMR has 200 reduce tasks. 199 finished in about 5 minutes. The last one has run for 3 hours and still reports progress, and its Reduce input records counter is 40 times that of the others. What is the most likely cause?',
    o: [
      'One key, or a few keys, have far more records than the rest, and the partitioner sends them all to that reducer',
      'mapreduce.task.timeout is set too high, so YARN does not kill the task',
      'The job has too few map tasks for its input',
      'The HDFS replication factor is too low, so the reducer cannot read its input'
    ],
    a: [0],
    e: 'This is skew. The partitioner sends every record with the same key to the same reducer, so a hot key (often a null, an empty string or a default ID) makes one reducer do most of the work. The counters prove it. Fix it in the data: filter the bad key, or split a hot key with a salt and add up the parts in a second step.',
    w: [
      '',
      'The timeout only kills a task that reports no progress. This one reports progress, and a lower timeout would not make its input smaller.',
      'The number of map tasks does not decide how keys are spread across reducers. The other 199 reducers finished quickly.',
      'Reducers read map output from the nodes\' local disks, not from HDFS blocks, and a missing copy would cause errors, not a huge input.'
    ],
    s: 'https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html',
    from: ['chains-data:chdata-01']
  },
  {
    id: 'chdata-02',
    t: 'hadoop',
    topics: ['hadoop'],
    roles: ['support'],
    imp: { support: 'less' },
    q: 'A MapReduce job groups 2 TB of logs by user. It runs with 800 map tasks but only 1 reduce task, which takes hours. The job code and its settings never mention the number of reducers. Why only one?',
    o: [
      'The default for mapreduce.job.reduces is 1, so the job must set the number itself',
      'YARN gives each job only one container for reducers',
      'The input is stored as one file, so only one reducer can read it',
      'The combiner merged all reducers into one'
    ],
    a: [0],
    e: 'The number of map tasks follows the input splits, but the number of reduce tasks is the job\'s choice, and the default is 1. Set it with -D mapreduce.job.reduces=N or job.setNumReduceTasks(N). The MapReduce tutorial suggests 0.95 or 1.75 times the number of containers the cluster can run at once.',
    w: [
      '',
      'YARN gives a job as many containers as it asks for and the queue allows. This job asked for only one reducer.',
      'Reducers do not read the input files; they fetch map output. And 800 map tasks show that the input was split.',
      'A combiner runs on the map side to send less data. It does not change the number of reduce tasks.'
    ],
    s: 'https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/mapred-default.xml',
    from: ['chains-data:chdata-02']
  },
  {
    id: 'chdata-03',
    t: 'analytics',
    topics: ['analytics'],
    roles: ['support'],
    imp: { support: 'less' },
    q: 'A streaming job on EMR updates a Hudi merge-on-read table on S3 every few minutes. In Athena, an analyst queries orders_ro and sees prices from yesterday, although the job wrote new prices an hour ago. What explains it?',
    o: [
      'The _ro table is the read optimized view: it reads only compacted base files, so it misses changes since the last compaction',
      'In a copy-on-write table, readers see old values until the next day',
      'Athena cannot read Hudi tables, so it shows a cached copy',
      'The S3 bucket has versioning turned on, and Athena reads the old object versions'
    ],
    a: [0],
    e: 'Athena shows a Hudi merge-on-read table as two tables. The _ro table reads only the base files, so it is fast but not current. The _rt table is the snapshot view: it merges the log files and shows the latest data. Query _rt, or run compaction more often.',
    w: [
      '',
      'The table here is merge on read. And in copy on write, the write rewrites the file, so readers see the new values as soon as the commit finishes.',
      'Athena can query Hudi tables of both types. That is why the table names have the _ro and _rt suffixes.',
      'Athena reads the current files that the table points to. S3 versioning keeps old versions for recovery; queries do not read them.'
    ],
    s: 'https://docs.aws.amazon.com/athena/latest/ug/querying-hudi.html',
    from: ['chains-data:chdata-03']
  },
  {
    id: 'chdata-04',
    t: 'analytics',
    topics: ['analytics'],
    roles: ['support'],
    imp: { support: 'less' },
    q: 'In Amazon Redshift, the customers table declares customer_id as its PRIMARY KEY. A customer reports that SELECT DISTINCT customer_id FROM customers returns some IDs twice. What is the cause?',
    o: [
      'Redshift does not enforce primary keys, the load inserted duplicates, and the planner trusted the declared key',
      'DISTINCT is ignored on a sort key column',
      'The table needs VACUUM before DISTINCT can work',
      'Redshift returned a cached result from before the last load'
    ],
    a: [0],
    e: 'In Redshift, primary key, unique and foreign key constraints are informational: Redshift does not check them, but the query planner assumes they are true. If the data breaks them, some queries give wrong results, even SELECT DISTINCT. Remove the duplicates, make the load remove them, and declare a key only when the load guarantees it.',
    w: [
      '',
      'Sort keys only decide how rows are stored. DISTINCT works on any column.',
      'VACUUM removes deleted rows and sorts. Duplicates are real rows, and vacuum does not remove them.',
      'A cached result is reused only when the data has not changed, so it would not show rows that no longer exist.'
    ],
    s: 'https://docs.aws.amazon.com/redshift/latest/dg/t_Defining_constraints.html',
    from: ['chains-data:chdata-04']
  },
  {
    id: 'chdata-05',
    t: 'analytics',
    topics: ['analytics'],
    roles: ['support'],
    imp: { support: 'more' },
    q: 'An engineer\'s IAM policy allows Athena, Glue and S3 on the data lake bucket. In Athena, the table sales works, but the table returns in the same database and bucket fails with an access error. An admin set up Lake Formation for some tables last month. What is the most likely reason?',
    o: [
      'Lake Formation controls returns now, and the engineer has no grant on it',
      'The S3 bucket policy blocks the returns folder, while it still allows sales',
      'The Athena workgroup allows queries on sales, and blocks queries on returns',
      'The Glue crawler has not run on returns yet, so Athena can\'t read the table'
    ],
    a: [0],
    e: 'Lake Formation starts with a Super grant to IAMAllowedPrincipals on existing tables, which keeps the old IAM-only behavior. The table sales still has that grant. Once an admin revokes it, as on returns, the table needs Lake Formation grants: SELECT to read and DESCRIBE to see it. Check the data permissions on both tables in the Lake Formation console, and the user\'s lakeformation:GetDataAccess permission.',
    w: [
      '',
      'The change we know of is Lake Formation, not the bucket policy. For a registered location Lake Formation also hands out the S3 access itself, so check its grants first.',
      'Workgroups set query limits and result locations. They do not grant access table by table.',
      'A table without a crawl would be missing or have no partitions. It would not fail with an access error.'
    ],
    s: 'https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html',
    from: ['chains-data:chdata-05']
  },
  {
    id: 'chdata-06',
    t: 'streaming',
    topics: ['streaming'],
    roles: ['support'],
    imp: { support: 'less' },
    q: 'An Amazon MSK cluster has 3 brokers. Its topics use replication factor 3 and min.insync.replicas 3. During a Kafka version upgrade, producers that use acks=all start to get errors, then recover. Why?',
    o: [
      'MSK updates one broker at a time, so each partition has only 2 in-sync copies for a while, fewer than min.insync.replicas',
      'The upgrade deletes and re-creates the topics',
      'acks=all always needs every broker in the cluster to be online, whatever min.insync.replicas says',
      'Consumers stop reading during an upgrade, so producers are blocked'
    ],
    a: [0],
    e: 'During a rolling update, one broker is offline, so one copy of each of its partitions is missing from the in-sync replicas. With min.insync.replicas equal to the replication factor, acks=all writes are refused until the broker returns. MSK advises a replication factor of at least 3 and min.insync.replicas of at most the replication factor minus 1.',
    w: [
      '',
      'An upgrade keeps the topics and their data. The brokers restart one by one.',
      'acks=all waits for the current in-sync replicas. min.insync.replicas sets how small that set may be before writes are refused.',
      'Producers and consumers are independent. A slow consumer does not block a producer.'
    ],
    s: 'https://docs.aws.amazon.com/msk/latest/developerguide/bestpractices.html',
    from: ['chains-data:chdata-06']
  },
  {
    id: 'chdata-07',
    t: 'streaming',
    topics: ['streaming'],
    roles: ['support'],
    imp: { support: 'less' },
    q: 'A team runs a self-managed Kafka cluster in KRaft mode with 4 controllers, "for extra safety". How many controllers can fail while the cluster can still elect a leader?',
    o: ['1', '2', '3', '0'],
    a: [0],
    e: 'The controllers need a majority to elect a leader. A majority of 4 is 3, so only 1 may fail, the same as with 3 controllers. That is why the Kafka docs advise 3 or 5 controllers: 3 survive 1 failure, 5 survive 2.',
    w: [
      '',
      'With 2 of 4 down, 2 are left, and 2 is not a majority of 4.',
      'With 3 down, only 1 is left, far from a majority.',
      'One failure still leaves 3 of 4, which is a majority.'
    ],
    s: 'https://kafka.apache.org/44/operations/kraft/',
    from: ['chains-data:chdata-07']
  },
  {
    id: 'chdata-08',
    t: 'databases',
    topics: ['databases'],
    roles: ['support'],
    imp: { support: 'less' },
    q: 'On MySQL 8.4, a developer runs START TRANSACTION, then TRUNCATE TABLE orders_staging, then ROLLBACK. What is the result?',
    o: [
      'The rows are gone: TRUNCATE causes an implicit commit, so it cannot be rolled back',
      'The rows come back, because the TRUNCATE was inside a transaction',
      'MySQL refuses the TRUNCATE inside a transaction and keeps the rows',
      'Only the AUTO_INCREMENT counter is rolled back'
    ],
    a: [0],
    e: 'In MySQL, TRUNCATE TABLE drops and re-creates the table and causes an implicit commit, so a later ROLLBACK cannot undo it. It also resets AUTO_INCREMENT. In PostgreSQL the same steps would bring the rows back, because TRUNCATE there is part of the transaction. Use DELETE when you may need to roll back.',
    w: [
      '',
      'That is how PostgreSQL behaves. MySQL commits at the TRUNCATE.',
      'MySQL runs it. It commits the open transaction first, without an error.',
      'The counter is reset by the TRUNCATE and is not restored either.'
    ],
    s: 'https://dev.mysql.com/doc/refman/8.4/en/truncate-table.html',
    from: ['chains-data:chdata-08']
  },
  {
    id: 'chdata-09',
    t: 'databases',
    topics: ['databases'],
    roles: ['support'],
    imp: { support: 'less' },
    q: 'In PostgreSQL, TRUNCATE TABLE customers fails with an error that the table orders refers to it with a foreign key. Which statement is true?',
    o: [
      'TRUNCATE customers, orders works, and so does TRUNCATE customers CASCADE, but both empty orders as well',
      'TRUNCATE customers CASCADE empties customers and sets orders.customer_id to NULL',
      'PostgreSQL never allows TRUNCATE on a table that has a primary key',
      'Dropping the index on orders.customer_id lets the TRUNCATE run'
    ],
    a: [0],
    e: 'PostgreSQL refuses to truncate a table that other tables reference, unless those tables are truncated in the same command, or CASCADE is used, which truncates them too. If the goal is to remove only some customers, use DELETE, which follows each foreign key\'s ON DELETE rule.',
    w: [
      '',
      'CASCADE in TRUNCATE empties every table that references this one. Setting the column to NULL is the ON DELETE SET NULL rule, which only DELETE follows.',
      'Tables with a primary key can be truncated. The problem is the other table that references this one.',
      'The foreign key constraint blocks it, not the index. Dropping an index does not remove the constraint.'
    ],
    s: 'https://www.postgresql.org/docs/current/sql-truncate.html',
    from: ['chains-data:chdata-09']
  },
  {
    id: 'chdata-10',
    t: 'aiml',
    topics: ['aiml'],
    roles: ['support'],
    imp: { support: 'more' },
    q: 'A new SageMaker endpoint with a 30 GB model goes to Failed. The container log shows the model still loading when the endpoint failed, and the container answers /ping with 200 only after the model has loaded. What is the best fix?',
    o: [
      'Raise ContainerStartupHealthCheckTimeoutInSeconds, then create the endpoint again',
      'Make /ping return 200 at once, before the model is loaded',
      'Call UpdateEndpoint on the failed endpoint with a larger instance type and more memory',
      'Raise the InvokeEndpoint body limit above 25 MB'
    ],
    a: [0],
    e: 'The container must pass its health check within a time limit after it starts. For a large model, raise the start-up health check timeout, and if needed the model download timeout (ModelDataDownloadTimeoutInSeconds), in the endpoint configuration; each allows 60 to 3600 seconds. A Failed endpoint cannot be updated, so delete it and create it again.',
    w: [
      '',
      'The endpoint would reach InService, but calls would fail until the model loads, and a broken model would look healthy.',
      'The only action allowed on a Failed endpoint is to delete it.',
      'The body limit is about requests to a running endpoint. It has nothing to do with start-up.'
    ],
    s: 'https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ProductionVariant.html',
    from: ['chains-data:chdata-10']
  },
  {
    id: 'chdata-11',
    t: 'aiml',
    topics: ['aiml'],
    roles: ['support'],
    imp: { support: 'less' },
    q: 'An app calls InvokeEndpoint on an InService SageMaker endpoint and gets ModelError with HTTP status 424. What does that tell you, and where do you look next?',
    o: [
      'The container answered with an error; read OriginalStatusCode and OriginalMessage in the error and the container\'s log stream named in LogStreamArn',
      'The request body was over 25 MB',
      'The endpoint is still starting and the model is not loaded yet',
      'The caller\'s IAM policy does not allow sagemaker:InvokeEndpoint'
    ],
    a: [0],
    e: 'ModelError means the request reached the container, and the container itself returned an error. The error carries the container\'s own status code and message, and the ARN of its log stream in CloudWatch. So the problem is in the model code or its input format, not in SageMaker.',
    w: [
      '',
      'A body over the limit is refused before it reaches the container, with ValidationError (400).',
      'A model that is not ready gives ModelNotReadyException (429), for example on a serverless endpoint that is still starting.',
      'An IAM denial is refused before the request reaches the container, with an access denied error.'
    ],
    s: 'https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpoint.html',
    from: ['chains-data:chdata-11']
  },
  {
    id: 'chdata-12',
    t: 'spark',
    topics: ['spark'],
    roles: ['support'],
    imp: { support: 'less' },
    q: 'A team moves a PySpark job to Spark Connect. The DataFrame steps work, but the steps that use sc.parallelize and df.rdd.map fail. Why?',
    o: [
      'Spark Connect does not support the RDD API or SparkContext, so those steps must be rewritten with DataFrame operations',
      'Spark Connect needs the typed Dataset API in Python',
      'RDDs only work when the data is stored in HDFS',
      'Spark Connect turns off the Catalyst optimizer, so RDD plans cannot be built'
    ],
    a: [0],
    e: 'With Spark Connect, a thin client sends DataFrame plans to a remote Spark server. The client has no SparkContext and no RDD API. Rewrite those steps with DataFrame operations or built-in functions, which the Spark docs recommend anyway, because the optimizer can then plan them.',
    w: [
      '',
      'Python has no typed Dataset API at all. It exists only in Scala and Java.',
      'RDDs can read from any source Spark supports, such as S3. The storage is not the problem.',
      'Spark Connect sends plans that the server optimizes as usual. The RDD API is simply not part of the client.'
    ],
    s: 'https://spark.apache.org/docs/latest/spark-connect-overview.html',
    from: ['chains-data:chdata-12']
  }
]);

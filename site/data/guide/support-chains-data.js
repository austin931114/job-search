// Follow-up chains for the Amazon Support Engineer II technical interviews (opening question, deeper follow-ups, short answers). Written 2026-12-23; the research note is research/43.
// This file holds the data profiles: Hadoop and MapReduce, Spark APIs and Kafka, warehouses and lake tables, keys and TRUNCATE, SageMaker endpoints.
// Every fact was checked against the source named in the chain's Sources line.
window.GUIDE = (window.GUIDE || []).concat([
  {
    id: 'sup-ch-hadoop',
    title: 'Follow-up chains: Hadoop and MapReduce',
    roles: ['support'],
    topics: ['hadoop'],
    order: 11.1,
    from: 'support-chains-data:sup-ch-hadoop',
    sub: 'Five questions an interviewer opens with, and the follow-ups that go deeper: MapReduce steps, MapReduce 1 against YARN, data locality, the shuffle, and a stuck reducer.',
    when: 'About 25 minutes, out loud',
    tag: '<span class="tag src-advice">Documented</span>',
    sources: 14,
    drill: true,
    blocks: [
      {
        h: "Short answer",
        ask: "What is big data, and what are the three Vs?",
        p: "Big data is data that an ordinary database on one server can't handle well, so many machines share the work. The three Vs describe it. Volume is the amount, from terabytes to petabytes. Variety means many sources and formats, such as tables, logs, JSON and images. Velocity means that the data must be collected and processed within short windows, sometimes in real time. On AWS, for example, Kinesis collects it, S3 stores it, EMR or Glue processes it, and Athena or Redshift answers questions about it.",
        tier: "less",
        part: "short"
      },
      {
        h: "Key points",
        ul: [
          "Volume: the amount, from terabytes to petabytes.",
          "Variety: many sources and formats, such as tables, logs, JSON and images.",
          "Velocity: collected and processed within short windows, sometimes in real time.",
          "So the data and the work are spread across many ordinary machines, not one bigger server.",
          "Four steps: collect, store, process and analyze, consume. In a case, I ask which step fails."
        ],
        tier: "less",
        part: "points"
      },
      {
        h: "Follow-up questions",
        ul: [
          "**Why not just buy a bigger database server?** One server has a limit on disk, memory and CPU, and making it bigger gets expensive and then stops. Big data systems use many ordinary machines instead. One of them is always failing, so HDFS keeps copies of each block, and the frameworks try failed tasks again.",
          "**How does a MapReduce job work, step by step?** The framework cuts the input into splits and starts one map task for each. A map task writes out pairs of a key and a value. In the shuffle, all pairs with the same key go to the same reducer, sorted by key. The reducer puts the values together and writes the result.",
          "**What is data locality, and what happens in the shuffle?** Data locality means running a task on the machine that already holds its data. The shuffle is the opposite: every reducer needs its keys from every map task, so the data must cross the network. That often makes it the slowest part of a job. On EMR with the data in S3, no machine holds the input, so every read crosses the network.",
          "**A MapReduce job has been stuck in the reduce phase for hours. What do you do?** I compare its reduce tasks in the ResourceManager UI. If all but one finished in minutes, it is almost always skew: one key has far more records than the rest, and the counters of that reducer prove it. If all are slow, I look at the cluster: too few containers, a full queue, or too few reducers."
        ],
        tier: "less",
        part: "followups"
      },
      {
        h: "Trap",
        trap: "Calling any big file big data. If a database on one server handles it well, it isn't.",
        tier: "less",
        part: "trap"
      },
      {
        h: "Trap",
        trap: "Adding reducers when one key has most of the records. All records of a key go to the same reducer, so that one stays slow.",
        tier: "less",
        part: "trap"
      }
    ],
    html: `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>In a technical round, the interviewer asks one plain question, then keeps asking "why" or "what if" until you stop. Each chain below gives the spoken answer first, then the follow-ups in the order they go deeper.</li>
            <li>MapReduce runs in fixed steps: split the input, map, shuffle and sort, reduce. Hadoop 2 moved the scheduling out of MapReduce and into YARN.</li>
            <li><b>Data locality</b> means running a task on the machine that already holds its data. On EMR with the data in Amazon S3, no machine holds the data, so every read crosses the network.</li>
            <li>One reducer that runs for hours after the others finished is almost always <b>skew</b>: one key has far more records than the rest. The task counters prove it.</li>
            <li>Big data itself takes one short answer: more data than one server can handle, so many machines share the work.</li>
          </ul>
        </div>
        <p class="small"><b>Read first:</b> the topics <a href="subject.html?id=hadoop">Hadoop, YARN, Hive and HBase</a> and <a href="subject.html?id=stream">Spark and Kafka</a>, and in them the texts <a href="guide.html#sup-hadoop">Hadoop, YARN, Hive and HBase</a> (HDFS, YARN and Hive) and <a href="guide.html#sup-spark">Spark: how a job runs and why it fails</a> (stages, shuffles, skew and memory). This text does not explain those again. It adds the deeper levels.</p>
      </div>

      <div class="card" data-imp="skip">
        <h3 style="margin-top:0">What is big data? <span class="tier tier-skip">Can skip</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>What is big data, and what are the three Vs?</b></p>
          <p>Big data means data that an ordinary database on one server cannot handle well. AWS describes it by three Vs. Volume is the amount, from terabytes to petabytes. Variety means many sources and formats, such as tables, logs, JSON and images. Velocity means the data must be collected and processed within short windows, sometimes in real time. The life cycle has four steps: collect, store, process and analyze, then consume, for example in dashboards. On AWS, that could be Kinesis or MSK to collect, Amazon S3 to store, EMR or Glue to process, and Athena, Redshift or QuickSight to analyze and show the results.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Why not just buy a bigger database server?"</summary>
          <p>One server has a limit on disk, memory and CPU, and making it bigger (scaling up) gets expensive and then stops. Big data systems scale out: they spread the data and the work across many ordinary machines. With many machines, one of them is always failing, so the design expects it. The HDFS design document says that hardware failure is "the norm rather than the exception". That is why HDFS keeps copies of each block and the frameworks retry failed tasks.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Where does a support engineer meet each step?"</summary>
          <p>Collect: a Kinesis stream or an MSK topic falls behind. Store: an S3 prefix gets throttled, or an HDFS disk fills. Process: an EMR step or a Glue job fails or runs slowly. Analyze: an Athena or Redshift query is slow or denied. A good first question in any case is "which step of the pipeline fails, and what changed there?"</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>scale up</b> (make one machine bigger), <b>scale out</b> (add more machines and split the work), <b>data lake</b> (one store, usually S3, that keeps raw and processed data in open file formats), <b>pipeline</b> (the chain of jobs that moves data from the source to the report).</p>
        <p class="small muted">Sources: <a href="https://aws.amazon.com/what-is/big-data/" target="_blank" rel="noopener">AWS: What is big data?</a>, <a href="https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html" target="_blank" rel="noopener">HDFS Architecture</a></p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">Walk me through a MapReduce job <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>How does a MapReduce word count work, step by step?</b></p>
          <p>A MapReduce job has two kinds of tasks, map and reduce. First the framework cuts the input files into pieces called input splits, and it starts one map task for each split. For a word count, each map task reads its lines and writes out one pair for each word: the word and the number 1. Next comes the shuffle. A partitioner picks a reducer for each pair from a hash of the key, so the same word always goes to the same reducer. Each reducer fetches its part from every map task, and the framework sorts the pairs by key, so all the 1s for one word arrive together. The reduce task adds them up and writes each word and its total to the output folder. An optional combiner does the same adding on the map side first, so fewer pairs cross the network.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "How many map tasks and reduce tasks does a job get?"</summary>
          <p>Map tasks follow the input: one per input split, so the number is usually set by the total input size, about one per HDFS block. Reduce tasks are your choice, and the default (<code>mapreduce.job.reduces</code>) is 1. The MapReduce tutorial suggests 0.95 or 1.75 times the number of containers the cluster can run at once. With 0.95, all reducers start at the same time. With 1.75, the fast machines run a second round, which balances the load better. With 0 reducers, map output is written straight to the output and nothing is sorted. Check: <code>mapred job -status &lt;job-id&gt;</code> prints the progress and all counters.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "When is a combiner wrong?"</summary>
          <p>A combiner runs the reduce logic on part of the data, on the map side. That only works when the operation gives the same answer when it is done in pieces, such as a sum, a count or a maximum. An average is the classic trap: the average of several averages is not the overall average. The fix is to have the combiner pass on a sum and a count, and let the reducer divide at the end.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>input split</b> (the piece of input that one map task reads), <b>partitioner</b> (the code that chooses the reducer for each key, by default a hash of the key), <b>shuffle</b> (copying each reducer's part of the map output to it, with merging and sorting), <b>combiner</b> (a small local reduce on map output, to send less data), <b>counter</b> (a number the framework keeps for each task, such as records read).</p>
        <p class="small muted">Sources: <a href="https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html" target="_blank" rel="noopener">MapReduce Tutorial</a>, <a href="https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/mapred-default.xml" target="_blank" rel="noopener">mapred-default.xml</a>, <a href="https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapredCommands.html" target="_blank" rel="noopener">MapReduce commands</a></p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">MapReduce 1 against MapReduce 2 (YARN) <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>What changed between MapReduce 1 and MapReduce 2?</b></p>
          <p>In Hadoop 1, one master process for the whole cluster, the JobTracker, did two jobs: it handed out the resources, and it tracked every task of every job. Each worker ran a TaskTracker with a fixed number of map slots and a fixed number of reduce slots, two of each by default. So the JobTracker was a single busy point, and a free reduce slot could not run a map task. Hadoop 2 split those two jobs. YARN's ResourceManager only hands out resources for the whole cluster. Each application gets its own ApplicationMaster, which asks for containers and tracks its own tasks. Each worker runs a NodeManager that starts and watches the containers. So MapReduce became one application on YARN, next to Spark and others. That is also why an EMR cluster can run MapReduce, Spark and Hive jobs side by side.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Does an old MapReduce program still run on YARN?"</summary>
          <p>Mostly yes. A program written against the old <code>org.apache.hadoop.mapred</code> API runs on Hadoop 2 without being compiled again. A program written against the newer <code>org.apache.hadoop.mapreduce</code> API from Hadoop 1 is source compatible, so it must be compiled again against the Hadoop 2 libraries. The cluster settings also changed names: the old slot settings no longer exist, because YARN gives out containers by memory and CPU instead of slots.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "A job sits in the ACCEPTED state and never starts. Why?"</summary>
          <p>ACCEPTED means YARN has the application but has not yet started its ApplicationMaster. Usually there is no room: the queue is at its limit, the cluster has no free memory, or the share of resources that may run ApplicationMasters is used up. In the Capacity Scheduler that share is <code>yarn.scheduler.capacity.maximum-am-resource-percent</code>, 10 percent by default, and it limits how many applications can run at once. Check: the ResourceManager UI (port 8088 on the EMR primary node) shows the queue's used capacity and the running applications. Fix: wait or end idle applications, add task nodes, or raise the queue limits. Note that a queue can borrow free capacity beyond its own share, so a queue that looked fine yesterday may be full today because another team is busy.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "A task failed. How do you find out why?"</summary>
          <p>Find the failed attempt, then read its own log, because the job's summary only says that it failed. List them with <code>mapred job -list-attempt-ids &lt;job-id&gt; REDUCE failed</code> (or MAP), then print one with <code>mapred job -logs &lt;job-id&gt; &lt;attempt-id&gt;</code>. The same logs are behind the links in the ResourceManager UI. A task is tried 4 times by default (<code>mapreduce.map.maxattempts</code> and <code>mapreduce.reduce.maxattempts</code>). When one task fails 4 times, the whole job fails.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>JobTracker</b> (the Hadoop 1 master that scheduled and tracked all tasks), <b>slot</b> (a fixed place to run one map or one reduce task in Hadoop 1), <b>ResourceManager</b> (the YARN master that hands out cluster resources), <b>ApplicationMaster</b> (one per application; it asks for containers and tracks its tasks), <b>container</b> (a share of memory and CPU on one worker), <b>NodeManager</b> (the YARN agent on each worker).</p>
        <p class="small muted">Sources: <a href="https://hadoop.apache.org/docs/r1.2.1/mapred_tutorial.html" target="_blank" rel="noopener">Hadoop 1.2.1 MapReduce Tutorial</a>, <a href="https://hadoop.apache.org/docs/r1.2.1/cluster_setup.html" target="_blank" rel="noopener">Hadoop 1.2.1 Cluster Setup</a>, <a href="https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YARN.html" target="_blank" rel="noopener">Apache Hadoop YARN</a>, <a href="https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduce_Compatibility_Hadoop1_Hadoop2.html" target="_blank" rel="noopener">MapReduce compatibility, Hadoop 1 and 2</a>, <a href="https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html" target="_blank" rel="noopener">Capacity Scheduler</a>, <a href="https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapredCommands.html" target="_blank" rel="noopener">MapReduce commands</a>, <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-web-interfaces.html" target="_blank" rel="noopener">EMR: web interfaces</a></p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">Data locality and the shuffle <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>What is data locality, and what happens in the shuffle?</b></p>
          <p>Data locality means running the work where the data already is. In a classic Hadoop cluster, HDFS keeps its blocks on the same machines that run the tasks. When YARN places a map task, it tries first a machine that holds a copy of that block, which is node-local. Then it tries a machine in the same rack, which is rack-local, and only then any machine. Sending a small program to the data is cheaper than sending a big block across the network. The shuffle is the opposite case: it is the step that must move data. Every reducer needs its keys from every map task, so the shuffle copies map output across the network, then merges and sorts it. That is why the shuffle is often the slowest and most fragile part of a job, in MapReduce and in Spark.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "On EMR the data is in S3. Does locality still matter?"</summary>
          <p>For the input, mostly no. S3 is not on the cluster's machines, so no task is node-local to S3 data, and every read crosses the network. That is the trade EMR makes: storage and compute are separate, so you can shut the cluster down and keep the data. Locality still matters for data in the cluster's own HDFS and for the shuffle, which writes to the nodes' local disks. Spark has its own levels (PROCESS_LOCAL, NODE_LOCAL, NO_PREF, RACK_LOCAL, ANY), and <code>spark.locality.wait</code> (3 seconds by default) is how long it waits for a better level before it takes a worse one. YARN's Capacity Scheduler does the same with <code>node-locality-delay</code>: it skips 40 chances by default before it accepts a rack-local container.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Walk me through the shuffle in detail. Where does it break?"</summary>
          <p>On the map side, output goes into a memory buffer, 100 MB by default (<code>mapreduce.task.io.sort.mb</code>). When it is 80 percent full, a thread sorts it and spills it to a file on the node's local disk (<code>mapreduce.cluster.local.dir</code>), not to HDFS. At the end, the spill files are merged, 10 at a time by default. On the reduce side, each reducer fetches its part from every map with 5 parallel copies by default, merges, and runs the reduce. It breaks in three common ways. A local disk fills up with spill files. A node dies, and the map output on its disk is gone with it, so those maps must run again. Or one reducer gets far more data than the others (skew). Turning on <code>mapreduce.map.output.compress</code> (off by default) cuts the network traffic.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>node-local</b> (the task runs on a machine that holds its data), <b>rack-local</b> (same rack, so the data crosses one switch), <b>spill</b> (writing the sorted buffer to local disk when it fills), <b>local disk</b> (the node's own disk, used for temporary data; it is not HDFS and not S3), <b>locality wait</b> (how long a scheduler waits for a better placement).</p>
        <p class="small muted">Sources: <a href="https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html" target="_blank" rel="noopener">HDFS Architecture</a>, <a href="https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html" target="_blank" rel="noopener">Capacity Scheduler</a>, <a href="https://spark.apache.org/docs/latest/tuning.html" target="_blank" rel="noopener">Spark: Tuning (data locality)</a>, <a href="https://spark.apache.org/docs/latest/configuration.html" target="_blank" rel="noopener">Spark configuration</a>, <a href="https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/mapred-default.xml" target="_blank" rel="noopener">mapred-default.xml</a>, <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-file-systems.html" target="_blank" rel="noopener">EMR: file systems</a></p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">A MapReduce job is slow, or one reducer has run for hours <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>A customer's MapReduce job on EMR is stuck in the reduce phase for hours. What do you do?</b></p>
          <p>First I find out whether the whole job is slow or only one task. In the ResourceManager UI, port 8088 on the EMR primary node, I open the job and compare its reduce tasks. If all reducers but one finished in minutes, it is almost always skew. One key, or a few keys, have far more records than the rest, and the partitioner sends all of them to the same reducer. The counters prove it: that reducer's input records and shuffle bytes are many times larger than the others'. If every task is slow, I look at the cluster instead: too few containers, a full queue, or too few reducers. The fix for skew is in the data: filter bad keys such as nulls or a default value, split a hot key with a random suffix (a salt) and add up the parts in a second step, or use a combiner so less data reaches the reducer.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "The job ran with only one reducer. Why?"</summary>
          <p>The default number of reduce tasks (<code>mapreduce.job.reduces</code>) is 1. If the code or the job settings never change it, every key goes to one task, which then does all the reduce work alone. Set it on the command line with <code>-D mapreduce.job.reduces=N</code> or in the code with <code>job.setNumReduceTasks(N)</code>. Check: the job page lists the number of reduce tasks.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "The reducer shows little progress for a long time. Is it stuck?"</summary>
          <p>Maybe not. Reducers start early, after 5 percent of the maps are done (<code>mapreduce.job.reduce.slowstart.completedmaps</code> is 0.05), and then wait in the shuffle for the rest of the map output. A reducer that waits for one slow map looks stuck, so check the slowest map too. A task that reports no progress at all is killed after <code>mapreduce.task.timeout</code>, 600,000 ms (10 minutes) by default. So a reducer that has run for hours is still reporting progress: it is working, just on too much data. Speculative execution is on by default and starts a copy of a slow task on another node. It does not help with skew, because the copy gets the same huge input.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "How do you prove it is skew, with numbers?"</summary>
          <p>Compare the counters of the slow reducer with a normal one: Reduce input records, Reduce input groups, and Reduce shuffle bytes. Skew looks like one task with 20 or 50 times the records of the median task. Then find the hot key in the data itself, for example with a count by key on a sample, and look for nulls, empty strings or a default ID. <code>mapred job -counter &lt;job-id&gt; &lt;group&gt; &lt;counter&gt;</code> prints one counter for the whole job; the per-task numbers are on the task pages of the UI.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>skew</b> (some keys have far more data than others, so one task does most of the work), <b>salt</b> (a random suffix added to a hot key so its records spread over several reducers), <b>slow start</b> (reducers start before all maps finish, to begin copying early), <b>speculative execution</b> (running a second copy of a slow task and keeping the first one to finish), <b>task timeout</b> (how long a task may report no progress before it is killed).</p>
        <p class="small muted">Sources: <a href="https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/mapred-default.xml" target="_blank" rel="noopener">mapred-default.xml</a>, <a href="https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html" target="_blank" rel="noopener">MapReduce Tutorial</a>, <a href="https://hadoop.apache.org/docs/stable/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapredCommands.html" target="_blank" rel="noopener">MapReduce commands</a>, <a href="https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-web-interfaces.html" target="_blank" rel="noopener">EMR: web interfaces</a></p>
      </div>
`
  },
  {
    id: 'sup-ch-spark',
    title: 'Follow-up chains: Spark APIs and Kafka',
    roles: ['support'],
    topics: ['spark', 'streaming'],
    order: 11.2,
    from: 'support-chains-data:sup-ch-spark',
    sub: 'RDD against DataFrame against Dataset, how Kafka keeps messages when a broker fails, and how KRaft replaced ZooKeeper and stops split brain.',
    when: 'About 20 minutes, out loud',
    tag: '<span class="tag src-advice">Documented</span>',
    sources: 14,
    drill: true,
    blocks: [
      {
        h: "Short answer",
        ask: "What is the difference between an RDD, a DataFrame and a Dataset?",
        p: "All three are data spread across the cluster. An RDD is the low-level one. It holds any objects, and Spark can't look inside them, so it runs my code exactly as written. A DataFrame is a table with named columns. Spark knows its structure, so it can plan the work and read only the columns it needs. A Dataset is the typed version: the compiler checks the type of each row. It exists only in Scala and Java, so in Python I use DataFrames.",
        tier: "more",
        part: "short"
      },
      {
        h: "Key points",
        ul: [
          "RDD: any objects, changed with `map` and `filter`. Spark can't see inside them.",
          "DataFrame: named columns and a schema, so the optimizer can plan the work.",
          "Dataset: typed rows, checked when the code is compiled. Scala and Java only.",
          "In Scala, a DataFrame is a Dataset of Row.",
          "The usual choice is a DataFrame. An RDD is for data without a structure."
        ],
        tier: "more",
        part: "points"
      },
      {
        h: "Follow-up questions",
        ul: [
          "**Why does a DataFrame often use less memory than an RDD of objects?** An RDD stores each record as a full object. DataFrames and Datasets use encoders, which write records in a compact binary format. Spark can filter and sort that format without turning it back into objects.",
          "**So when is an RDD still the right choice?** When the data has no structure yet, such as raw text that needs its own parsing, or when I must control how records are placed in partitions. As soon as it has columns, I turn it into a DataFrame.",
          "**A team moves its job to Spark Connect, and the RDD code fails. Why?** Spark Connect separates the client from the cluster and sends DataFrame operations as plans. It doesn't support the RDD API. So code such as `df.rdd.map` must be rewritten with DataFrame operations.",
          "**Explain the Kafka architecture. What happens when a broker fails?** A topic is split into partitions, and each partition has copies on several servers, the brokers. One copy is the leader, which takes the writes, and the others follow it. If a broker fails, a copy that is up to date becomes the new leader, so no committed message is lost.",
          "**How does Kafka avoid split brain?** Split brain means that two nodes both believe they lead. In Kafka, the controller needs a majority of the votes, and each new leader gets a higher number, called an epoch. Requests that carry an older number are refused, so an old leader that comes back can do no harm."
        ],
        tier: "more",
        part: "followups"
      },
      {
        h: "Trap",
        trap: "Saying that you use Datasets in Python. The typed API exists only in Scala and Java.",
        tier: "more",
        part: "trap"
      }
    ],
    html: `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>An RDD is Spark's low-level API: a collection of objects that Spark cannot look inside. DataFrames and Datasets carry a schema, so Spark's optimizer can plan the work.</li>
            <li>Python has RDDs and DataFrames. The typed Dataset API exists only in Scala and Java.</li>
            <li>Kafka keeps each partition on several brokers. One copy is the leader and the others copy it. Consumers only see messages that every in-sync copy has.</li>
            <li>Kafka 4.0 and later run only in KRaft mode, without ZooKeeper. A majority of the controllers must be alive.</li>
            <li>Split brain is stopped by epochs: each new leader gets a higher number, and requests that carry an old number are refused.</li>
          </ul>
        </div>
        <p class="small"><b>Read first:</b> the topic <a href="subject.html?id=stream">Spark and Kafka</a>, and in it <a href="guide.html#sup-spark">Spark: how a job runs and why it fails</a> (one line on the three APIs) and <a href="interview.html?guide=dataeng#t-kafka">Kafka: partitions, consumer groups, lag and delivery</a> (acks, min.insync.replicas, idempotence and consumer groups). This text does not explain those again.</p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">RDD, DataFrame and Dataset <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>What is the difference between an RDD, a DataFrame and a Dataset?</b></p>
          <p>All three describe a collection of data spread across the cluster. An RDD, a resilient distributed dataset, is the oldest and lowest level. It holds any objects, and you change it with functions such as map and filter. Spark cannot see inside those objects or functions, so it runs them exactly as written. A DataFrame is a table with named columns and a schema. Because Spark SQL knows the structure of the data and of the operations, its optimizer can plan the work: for example, read only the needed columns and push a filter down to the file reader. A Dataset, added in Spark 1.6, is the typed version: it keeps the optimizer and adds compile-time types and lambda functions. It exists only in Scala and Java. In Scala, a DataFrame is simply a Dataset of Row. In Python I use DataFrames, and an RDD only when I need low-level control.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Why does a DataFrame often use less memory than an RDD of objects?"</summary>
          <p>An RDD of Java or Python objects stores each record as a full object, with its overhead, and must turn it into bytes (serialize it) to send it over the network. Datasets and DataFrames use encoders instead. Encoders write records in a compact binary format, and Spark can filter, sort and hash that format without turning the bytes back into objects. For RDDs, the Spark tuning guide recommends the Kryo serializer over the default Java serialization, because it is faster and more compact.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "A team moves its job to Spark Connect, and the RDD code fails. Why?"</summary>
          <p>Spark Connect separates the client from the Spark cluster, and the client sends DataFrame operations as plans. It does not support the RDD API or SparkContext. So code such as <code>sc.parallelize</code> or <code>df.rdd.map</code> must be rewritten with DataFrame operations or built-in functions. The Spark quick start already recommends Datasets and DataFrames over RDDs, because they perform better.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "So when is an RDD still the right choice?"</summary>
          <p>When the data has no structure yet, such as raw text or binary records that need custom parsing, or when you need low-level control of how records are placed in partitions. Even then, the usual advice is to turn the data into a DataFrame as soon as it has columns, so the optimizer can help with the rest of the job.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>RDD</b> (resilient distributed dataset: Spark's low-level collection of objects, rebuilt from its lineage if a part is lost), <b>schema</b> (the column names and types), <b>optimizer</b> (the part of Spark SQL, called Catalyst, that rewrites a query plan to run faster), <b>encoder</b> (turns typed records into Spark's compact binary format), <b>serialization</b> (turning an object into bytes to store or send it), <b>Spark Connect</b> (a client and server design where a thin client sends plans to a remote Spark).</p>
        <p class="small muted">Sources: <a href="https://spark.apache.org/docs/latest/sql-programming-guide.html" target="_blank" rel="noopener">Spark SQL guide</a>, <a href="https://spark.apache.org/docs/latest/sql-getting-started.html" target="_blank" rel="noopener">Spark SQL: getting started</a>, <a href="https://spark.apache.org/docs/latest/tuning.html" target="_blank" rel="noopener">Spark: Tuning</a>, <a href="https://spark.apache.org/docs/latest/quick-start.html" target="_blank" rel="noopener">Spark quick start</a>, <a href="https://spark.apache.org/docs/latest/spark-connect-overview.html" target="_blank" rel="noopener">Spark Connect overview</a></p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">Kafka's architecture, and a broker that fails <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>Explain Kafka's architecture. What happens when a broker fails?</b></p>
          <p>Kafka stores messages in topics. A topic is split into partitions, and each partition is an ordered log. Each partition has copies, called replicas, on several brokers, which are the Kafka servers. One replica is the leader: producers write to it and consumers read from it. The others are followers that copy the leader. The leader keeps a list of the followers that are up to date, the in-sync replicas or ISR. A message is committed when every in-sync replica has it, and consumers only see committed messages. If a broker fails, the controller picks a new leader for each of its partitions from the ISR, so no committed message is lost. With a replication factor of N, Kafka can lose N minus 1 brokers and still keep its committed messages. On Amazon MSK, AWS runs the brokers, but these rules are the same.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "A follower falls behind. What happens, and what do you see on MSK?"</summary>
          <p>A follower that has not caught up with the leader for <code>replica.lag.time.max.ms</code> is removed from the ISR. The partition still works, but with fewer safe copies. On MSK, the free default metrics show it: <code>UnderReplicatedPartitions</code> counts partitions with missing in-sync copies, and <code>UnderMinIsrPartitionCount</code> counts partitions with fewer in-sync copies than <code>min.insync.replicas</code>; producers that use <code>acks=all</code> get errors for those. MSK updates brokers one at a time, so its advice is a replication factor of at least 3 and min.insync.replicas of at most the replication factor minus 1. With both set to 3, producing can stop during a rolling update, because one copy is always offline then.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Every in-sync copy is gone. Only an out-of-date copy is left. What then?"</summary>
          <p>By default, Kafka waits. Unclean leader election is off by default (since version 0.11.0.0), so an out-of-date replica may not become leader, and the partition stays offline until an in-sync replica comes back. MSK shows this as <code>OfflinePartitionsCount</code> above 0. If you turn unclean election on, the partition comes back sooner, but the messages that only the lost replicas had are gone, even committed ones. It is a choice between availability and not losing data.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "A broker's disk is almost full on MSK. What do you do?"</summary>
          <p>Reading messages does not delete them; only the retention settings do. MSK advises an alarm on <code>KafkaDataLogsDiskUsed</code> at 85 percent. Then: add storage (by hand or with automatic scaling), shorten retention for the topic (<code>retention.ms</code> or <code>retention.bytes</code>) or for the cluster, or delete topics nobody uses.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>broker</b> (one Kafka server), <b>partition</b> (one ordered log inside a topic; ordering holds only within it), <b>replica</b> (one copy of a partition on one broker), <b>ISR</b> (in-sync replicas: the copies that are up to date with the leader), <b>committed</b> (stored by every in-sync replica, so consumers may read it), <b>unclean leader election</b> (letting an out-of-date copy become leader, at the cost of lost messages).</p>
        <p class="small muted">Sources: <a href="https://kafka.apache.org/44/design/design/" target="_blank" rel="noopener">Kafka design: replication</a>, <a href="https://docs.aws.amazon.com/msk/latest/developerguide/metrics-details.html" target="_blank" rel="noopener">MSK: metrics</a>, <a href="https://docs.aws.amazon.com/msk/latest/developerguide/bestpractices.html" target="_blank" rel="noopener">MSK: best practices for Standard brokers</a></p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">ZooKeeper against KRaft, and split brain <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>Kafka used ZooKeeper. What is KRaft, and how does Kafka avoid split brain?</b></p>
          <p>A Kafka cluster needs a place for its metadata: which topics and partitions exist, and which broker leads each partition. One node acts as the active controller and makes those decisions. In the old design, the metadata lived in ZooKeeper, a separate cluster, and ZooKeeper also chose the controller. KRaft moves this into Kafka itself. A small group of controller nodes keeps the metadata as a log and agrees on it with a protocol based on Raft. Kafka 4.0 supports only KRaft, so a ZooKeeper cluster must be migrated to KRaft on a 3.x version before it can upgrade to 4.0. Split brain means two nodes both believe they are the leader and both make decisions. Both designs prevent it in the same way: a leader needs a majority, each new leader gets a higher epoch number, and requests that carry an old epoch are refused.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "How many controllers do you run, and why an odd number?"</summary>
          <p>The Kafka docs advise 3 or 5 controllers. A majority must be alive for the cluster to work, so 3 controllers survive 1 failure, and 5 survive 2. Four controllers need 3 for a majority, so they also survive only 1 failure: the fourth adds cost and no safety. ZooKeeper works the same way, which is why it was also run with an odd number of servers. Running controllers inside the broker processes (combined mode) is not recommended for critical clusters.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Walk me through how an old leader is stopped."</summary>
          <p>In KRaft, each election raises the epoch by one. Each voter votes at most once per epoch, and a candidate needs votes from a majority. A leader that is cut off cannot reach a majority, and as soon as it sees a higher epoch it steps down. Requests that carry the old epoch are answered with an error (FENCED_LEADER_EPOCH), so they change nothing. In ZooKeeper mode, the controller epoch played the same role, and KIP-380 added a broker epoch, so a restarted broker could reject control requests that were meant for its earlier life.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "What changes for a customer on Amazon MSK?"</summary>
          <p>MSK supports KRaft from Kafka 3.7.x. The controllers come at no extra cost, and MSK sets them up, watches them and replaces them; the customer does not reach them directly. An existing ZooKeeper cluster can be moved to KRaft with the <code>UpdateClusterKafkaVersion</code> API. Clients and tools must use <code>--bootstrap-server</code>, because the <code>--zookeeper</code> option was removed in Kafka 3.0. For health, watch <code>ActiveControllerCount</code>: only one controller per cluster should be active at a time.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>metadata</b> (data about the cluster itself: topics, partitions, leaders, settings), <b>controller</b> (the node that makes the cluster's decisions, such as choosing a new partition leader), <b>KRaft</b> (Kafka's own Raft-based metadata quorum, which replaced ZooKeeper), <b>quorum</b> (a majority of voters that must agree), <b>epoch</b> (a number that rises with each new leader, so old leaders can be recognized), <b>split brain</b> (two nodes act as leader at the same time).</p>
        <p class="small muted">Sources: <a href="https://kafka.apache.org/44/operations/kraft/" target="_blank" rel="noopener">Kafka: KRaft operations</a>, <a href="https://kafka.apache.org/44/getting-started/upgrade/" target="_blank" rel="noopener">Kafka: upgrading</a>, <a href="https://cwiki.apache.org/confluence/display/KAFKA/KIP-595%3A+A+Raft+Protocol+for+the+Metadata+Quorum" target="_blank" rel="noopener">KIP-595</a>, <a href="https://cwiki.apache.org/confluence/display/KAFKA/KIP-380:+Detect+outdated+control+requests+and+bounced+brokers+using+broker+generation" target="_blank" rel="noopener">KIP-380</a>, <a href="https://zookeeper.apache.org/doc/r3.9.3/zookeeperAdmin.html" target="_blank" rel="noopener">ZooKeeper Administrator's Guide</a>, <a href="https://docs.aws.amazon.com/msk/latest/developerguide/metadata-management.html#kraft-intro" target="_blank" rel="noopener">MSK: metadata management</a>, <a href="https://docs.aws.amazon.com/msk/latest/developerguide/metrics-details.html" target="_blank" rel="noopener">MSK: metrics</a></p>
      </div>
`
  },
  {
    id: 'sup-ch-dw',
    title: 'Follow-up chains: warehouses, lake tables and Lake Formation',
    roles: ['support'],
    topics: ['analytics'],
    order: 11.3,
    from: 'support-chains-data:sup-ch-dw',
    sub: 'A warehouse against a database on Redshift, copy on write against merge on read in Hudi and Iceberg, and a Lake Formation grant that blocks a query IAM allows.',
    when: 'About 25 minutes, out loud',
    tag: '<span class="tag src-advice">Documented</span>',
    sources: 15,
    drill: true,
    blocks: [
      {
        h: "Short answer",
        ask: "What is the difference between a data warehouse and a database?",
        p: "A database behind an app, an OLTP system, handles many small reads and writes: one order, one customer. It stores each row together and answers in milliseconds. A data warehouse, an OLAP system, answers big questions over history, such as sales by region for three years. Such a query reads a few columns across millions of rows, so a warehouse like Redshift stores each column separately. I keep the app on its database, and copy the data into the warehouse for reports.",
        tier: "more",
        part: "short"
      },
      {
        h: "Key points",
        ul: [
          "Database (OLTP): many small reads and writes. Each row is stored together.",
          "Warehouse (OLAP): big questions over history. Each column is stored apart.",
          "So a query in a warehouse reads only the columns that it needs, across millions of rows.",
          "A warehouse is loaded in bulk, such as with `COPY` from S3. Many single-row inserts are slow there.",
          "Both together: the app keeps its database, and the reports run on a copy in the warehouse."
        ],
        tier: "more",
        part: "points"
      },
      {
        h: "Follow-up questions",
        ul: [
          "**The Redshift table has a primary key, but a query returns duplicate IDs. How?** Redshift doesn't enforce primary, unique or foreign keys. It enforces only `NOT NULL`. I find the duplicates with `GROUP BY id HAVING COUNT(*) > 1`, remove them, and make the load remove them, for example through a staging table.",
          "**After a big DELETE, the table is not smaller and not faster. Why?** A `DELETE` in Redshift only marks the rows. The space comes back when `VACUUM` runs. Redshift does that by itself when the load is low, so on a busy cluster it can take long. After a very large delete, I run `VACUUM DELETE ONLY` on the table.",
          "**They want reports on live app data, without writing an ETL job. What do you suggest?** An Aurora zero-ETL integration with Redshift. Aurora sends its changes to Redshift by itself, in near real time. The reports run on Redshift, so they don't slow the app.",
          "**What is the difference between copy on write and merge on read?** Two ways in which a lake table, such as Hudi or Iceberg, changes rows in files. Copy on write rewrites the whole file: slow writes, fast reads. Merge on read writes the change to a small extra file: fast writes, but slower reads until a compaction job puts the files together.",
          "**IAM allows the query, but Lake Formation blocks it. Why?** With Lake Formation, a query must pass both. IAM says that the user may call Athena and Glue. Lake Formation says which tables, columns and rows the user may read. So I check its grants on that table, `SELECT` and `DESCRIBE`, and that the user's policy allows `lakeformation:GetDataAccess`."
        ],
        tier: "more",
        part: "followups"
      },
      {
        h: "Trap",
        trap: "Running the yearly sales report on the app's own database. It reads millions of rows, and the small orders wait.",
        tier: "more",
        part: "trap"
      },
      {
        h: "Trap",
        trap: "Trusting a primary key in Redshift. It isn't enforced, but the planner believes it, so duplicates can give wrong results.",
        tier: "more",
        part: "trap"
      }
    ],
    html: `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>A database behind an app (OLTP) handles many small reads and writes. A warehouse (OLAP) reads a few columns across millions of rows. Redshift stores data by column for that reason.</li>
            <li>Redshift does not enforce primary, unique or foreign keys, but its planner trusts them. Bad data plus a declared key can give wrong answers.</li>
            <li>Copy on write rewrites a file when a row changes: slow writes, fast reads. Merge on read writes the change to a side file: fast writes, slower reads until compaction.</li>
            <li>With Lake Formation, a query must pass both IAM and Lake Formation. A missing Lake Formation grant fails a query that IAM allows.</li>
            <li>Some tables still use only IAM, through the default grant to IAMAllowedPrincipals. That is why one table works and the next one fails.</li>
          </ul>
        </div>
        <p class="small"><b>Read first:</b> the topic <a href="subject.html?id=warehouse">Warehouses and Snowflake: speed, cost and sharing</a>, and in it <a href="guide.html#sup-an">Analytics</a> (Redshift, Athena, Glue and Kinesis). For the kinds of database, read <a href="interview.html?guide=db#t-dbtypes">Which kind of database, and why</a> in the topic <a href="subject.html?id=db-choose">How a database works, and which kind to choose</a>. This text does not explain those again.</p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">A data warehouse against a database <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>What is the difference between a data warehouse and a database?</b></p>
          <p>A database behind an app, an OLTP system, handles many small reads and writes: one order, one customer. It stores each row together, keeps the data correct with constraints and transactions, and answers in milliseconds. A data warehouse, an OLAP system, answers big questions over history, such as sales by region for three years. Such a query reads a few columns across millions of rows. So a warehouse like Amazon Redshift stores each column separately, in 1 MB blocks, compresses it, and spreads the work across nodes. A query then reads only the columns it needs. You load a warehouse in bulk, with COPY from S3, not with many single-row INSERTs, which are slow there. So I keep the app on a database such as Aurora or RDS, and copy the data into the warehouse for reports.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "The Redshift table has a primary key, but a query returns duplicate IDs. How?"</summary>
          <p>In Redshift, primary key, unique and foreign key constraints are informational only: Redshift does not enforce them. But the query planner trusts them, so if the data breaks them, some queries give wrong results; even <code>SELECT DISTINCT</code> can return duplicates. NOT NULL is the one constraint it does enforce. Check: <code>SELECT id, COUNT(*) FROM t GROUP BY id HAVING COUNT(*) &gt; 1</code>. Fix: remove the duplicates, and make the load remove them, for example through a staging table. Declare a key only when the load guarantees it.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "After a big DELETE, the table is not smaller and not faster. Why?"</summary>
          <p>A Redshift DELETE only marks rows as deleted. The space comes back when VACUUM runs. Redshift runs VACUUM DELETE on its own in the background, based on the number of deleted rows; it runs when the load is low and pauses when the load is high. So on a busy cluster the space can stay used for a long time, and after a very large delete you can run <code>VACUUM DELETE ONLY</code> on that table yourself.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "They want reports on live app data, without writing an ETL job. What do you suggest?"</summary>
          <p>An Aurora zero-ETL integration with Redshift. Aurora sends its changes to Redshift on its own, so the data appears there in near real time, and nobody builds or runs a pipeline. The app keeps writing to Aurora, and the reports run on Redshift, so heavy reports do not slow the app.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>OLTP</b> (online transaction processing: many small, fast reads and writes), <b>OLAP</b> (online analytical processing: big reads over history), <b>columnar storage</b> (each column stored on its own, so a query reads only its columns), <b>informational constraint</b> (a key the planner uses but the database does not check), <b>VACUUM</b> (the job that removes deleted rows and gives the space back), <b>zero-ETL</b> (AWS copies the changes for you, with no pipeline to build).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/redshift/latest/dg/c_columnar_storage_disk_mem_mgmnt.html" target="_blank" rel="noopener">Redshift: columnar storage</a>, <a href="https://docs.aws.amazon.com/redshift/latest/dg/t_Defining_constraints.html" target="_blank" rel="noopener">Redshift: table constraints</a>, <a href="https://docs.aws.amazon.com/redshift/latest/dg/t_Updating_tables_with_DML_commands.html" target="_blank" rel="noopener">Redshift: updating tables</a>, <a href="https://docs.aws.amazon.com/redshift/latest/dg/t_Reclaiming_storage_space202.html" target="_blank" rel="noopener">Redshift: vacuuming tables</a>, <a href="https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/zero-etl.html" target="_blank" rel="noopener">Aurora zero-ETL integrations</a></p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">Copy on write against merge on read <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>What is the difference between copy on write and merge on read?</b></p>
          <p>They are two ways for a lake table format, such as Apache Hudi or Apache Iceberg, to change rows that sit in files on S3. A Parquet file cannot be edited in place. Copy on write rewrites the whole file that holds a changed row, at write time. Writes take longer and cost more, but every file is clean, so reads are fast and simple. Merge on read writes the change to a small extra file instead: a log file in Hudi, a delete file in Iceberg. The reader merges it with the base file at query time. Writes are fast, but reads cost more until a compaction job folds the changes into new base files. I pick copy on write for tables that are read much more than they change, and merge on read for streaming or frequent small updates. EMR can write both formats, and Athena can read both.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "In Athena, a Hudi merge-on-read table shows yesterday's values. Why?"</summary>
          <p>Athena shows a Hudi merge-on-read table as two tables. The table with the <code>_ro</code> suffix is read optimized: it reads only the compacted base files, so it misses every change since the last compaction. The table with the <code>_rt</code> suffix is the snapshot view: it merges the log files and shows the latest data. So the analyst is probably querying <code>_ro</code>. Fix: query <code>_rt</code>, or run compaction more often if <code>_ro</code> must be fresher.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Snapshot reads of the table get slower every day. What do you check?"</summary>
          <p>Whether compaction runs. If it does not, the log files pile up, and each read has to merge more of them. In Hudi, compaction runs as a separate (asynchronous) job by default; to run it as part of each write from Spark, set <code>hoodie.compact.inline=true</code>. Check the table's <code>.hoodie</code> folder for completed compaction commits, and count the log files per file group. The same idea applies to Iceberg: merge-on-read tables need a regular job that rewrites the data files.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "How do you choose the mode in Iceberg?"</summary>
          <p>With three table settings: <code>write.delete.mode</code>, <code>write.update.mode</code> and <code>write.merge.mode</code>. All three default to copy-on-write. Merge-on-read needs table format version 2 or later; since Iceberg 1.4.0, new tables are version 2 by default. So a table can, for example, use merge on read for deletes and copy on write for updates.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>table format</b> (Hudi, Iceberg or Delta Lake: a layer over plain files that adds updates, deletes and snapshots), <b>base file</b> (a Parquet file with the table's rows), <b>log file or delete file</b> (a small file that lists changes to a base file), <b>compaction</b> (merging those changes into new base files), <b>read optimized query</b> (reads only the base files: fast but not current), <b>snapshot query</b> (merges the changes: current but slower).</p>
        <p class="small muted">Sources: <a href="https://hudi.apache.org/docs/table_types" target="_blank" rel="noopener">Hudi: table types</a>, <a href="https://hudi.apache.org/docs/compaction" target="_blank" rel="noopener">Hudi: compaction</a>, <a href="https://docs.aws.amazon.com/athena/latest/ug/querying-hudi.html" target="_blank" rel="noopener">Athena: querying Hudi</a>, <a href="https://docs.aws.amazon.com/athena/latest/ug/querying-hudi-merge-on-read-create-table-examples.html" target="_blank" rel="noopener">Athena: Hudi merge-on-read examples</a>, <a href="https://iceberg.apache.org/docs/latest/configuration/" target="_blank" rel="noopener">Iceberg: configuration</a></p>
      </div>

      <div class="card" data-imp="more">
        <h3 style="margin-top:0">Lake Formation blocks a query that IAM allows <span class="tier tier-more">More important</span></h3>
        <p class="small muted"><b>More important.</b> The AWS data engineer exam guide lists managing permissions through Lake Formation (task 4.2.4), and it is a common cause of Athena failures.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>IAM allows the user, but the Athena query on a Lake Formation table fails. Why?</b></p>
          <p>With Lake Formation, a query must pass two checks: IAM and Lake Formation. IAM says the user may call Athena and Glue. Lake Formation says which databases, tables, columns and rows the user may read. Lake Formation also hands out the S3 access: for a registered S3 location, it gives the query engine temporary credentials through the role named when the location was registered. So when IAM allows everything and the query still fails, I check the Lake Formation grants for that user or role on that table: SELECT to read it and DESCRIBE to see it. I also check that the user's IAM policy allows <code>lakeformation:GetDataAccess</code>, because without it Lake Formation cannot hand out the credentials. CloudTrail shows which call was denied.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "The same user can read one table but not another in the same database. Why?"</summary>
          <p>Lake Formation starts with settings that keep the old behavior: existing tables have a Super grant to the group IAMAllowedPrincipals, and new ones get "Use only IAM access control". For such a table, IAM alone decides. Once an admin revokes that grant, or turns the default off for new tables, the table needs real Lake Formation grants. So the table that works still uses only IAM, and the table that fails uses Lake Formation, and the user has no grant on it. Check: in the Lake Formation console, look at the data permissions for IAMAllowedPrincipals on both tables.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "What do the exact errors tell you?"</summary>
          <p>"Required table storage descriptor is not populated" in Athena means the user lacks permission on the table: grant DESCRIBE and SELECT. Across accounts, with a resource link in account B to a table in account A, the role needs DESCRIBE on the original table in account A and SELECT on the resource link in account B. "Insufficient Lake Formation permissions on" an S3 location comes from creating or changing a table or crawler there: the principal also needs DATA_LOCATION_ACCESS on that location. "Illegal combination" means someone tried to share a table that still has grants to IAMAllowedPrincipals; revoke those first.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "Does Lake Formation stop someone who reads the S3 files directly?"</summary>
          <p>No. Lake Formation controls access through the engines that ask it, such as Athena, Redshift Spectrum, Glue and EMR. If an IAM or bucket policy gives a user <code>s3:GetObject</code> on the bucket, that user can still download the files. So remove broad S3 permissions too. A related case: Athena queries that time out or fail with <code>HIVE_CANNOT_OPEN_SPLIT</code> and "AWSLakeFormationException: Rate exceeded" are being throttled by Lake Formation or Glue; CloudTrail shows the throttled calls.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>Lake Formation grant</b> (a permission such as SELECT or DESCRIBE on a database, table or column, given to a user or role), <b>registered location</b> (an S3 path that Lake Formation manages and hands out credentials for), <b>IAMAllowedPrincipals</b> (a group that stands for "anyone IAM allows"; a grant to it means IAM alone decides), <b>resource link</b> (a pointer in one account to a database or table in another), <b>DATA_LOCATION_ACCESS</b> (permission to create tables that point to a registered S3 location).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/lf-permissions-overview.html" target="_blank" rel="noopener">Lake Formation: permissions overview</a>, <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/change-settings.html" target="_blank" rel="noopener">Lake Formation: default settings</a>, <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/troubleshooting.html" target="_blank" rel="noopener">Lake Formation: troubleshooting</a>, <a href="https://docs.aws.amazon.com/lake-formation/latest/dg/access-control-underlying-data.html" target="_blank" rel="noopener">Lake Formation: underlying data access</a>, <a href="https://docs.aws.amazon.com/athena/latest/ug/troubleshooting-athena.html" target="_blank" rel="noopener">Athena: troubleshooting</a></p>
      </div>
`
  },
  {
    id: 'sup-ch-db',
    title: 'Follow-up chains: DELETE, TRUNCATE and keys',
    roles: ['support'],
    topics: ['databases'],
    order: 11.4,
    from: 'support-chains-data:sup-ch-db',
    sub: 'DELETE against TRUNCATE in PostgreSQL and MySQL, and primary, unique and foreign keys, with the errors and locks behind them.',
    when: 'About 15 minutes, out loud',
    tag: '<span class="tag src-advice">Documented</span>',
    sources: 8,
    drill: true,
    html: `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>DELETE removes chosen rows one by one and fires row triggers. TRUNCATE empties the whole table at once and is much faster.</li>
            <li>TRUNCATE differs by engine. In PostgreSQL it can be rolled back inside a transaction. In MySQL it commits at once and cannot be rolled back.</li>
            <li>Both engines refuse TRUNCATE on a table that other tables point to with foreign keys, unless you empty those too.</li>
            <li>A primary key is unique and not null, one per table. A unique key forbids duplicates but usually allows nulls. A foreign key says the value must exist in another table.</li>
          </ul>
        </div>
        <p class="small"><b>Read first:</b> the topic <a href="subject.html?id=db-choose">How a database works, and which kind to choose</a>, and in it <a href="interview.html?guide=db#t-keys">Keys, rules and normalization</a> (normalization, and why a foreign key needs an index in PostgreSQL). For locks, read <a href="interview.html?guide=db#t-blocking">Blocking: one session holds up the others</a> and <a href="interview.html?guide=db#t-vacuum">Vacuum, bloat and transactions that never end</a> in the topic <a href="subject.html?id=db-locks">Locks and transactions</a>. This text does not explain those again.</p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">DELETE against TRUNCATE <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>What is the difference between DELETE and TRUNCATE?</b></p>
          <p>DELETE removes the rows that match a WHERE clause, one row at a time. It fires the row triggers, it can be rolled back, and other sessions can keep reading the table while it runs. TRUNCATE empties the whole table at once. It does not scan the rows, so it is much faster, and in PostgreSQL it gives the disk space back right away. But it needs a stronger lock, and the details differ by engine. In PostgreSQL, TRUNCATE takes an ACCESS EXCLUSIVE lock, which blocks even a SELECT, and it can be rolled back inside a transaction. In MySQL, TRUNCATE drops and re-creates the table, it commits at once, so it cannot be rolled back, and it resets the AUTO_INCREMENT counter. Neither fires ON DELETE triggers. So for some rows I use DELETE, and to empty a staging table every night I use TRUNCATE.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "TRUNCATE fails because of a foreign key. Why, and what are the options?"</summary>
          <p>Emptying a parent table would leave child rows pointing at nothing. PostgreSQL refuses TRUNCATE on a table that other tables reference, unless those tables are truncated in the same command or you add CASCADE, which empties them too. Use CASCADE only if you really mean to empty the child tables. MySQL (InnoDB) refuses TRUNCATE if a foreign key in another table references it; a foreign key inside the same table is allowed. The other option is DELETE, which checks each row against the foreign keys and follows their ON DELETE rules.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "We deleted half the rows in PostgreSQL. The table takes the same space. Why?"</summary>
          <p>A DELETE leaves the old row versions in place, because other transactions may still need them. VACUUM, usually autovacuum, later marks that space as free for new rows in the same table, but it normally does not give it back to the operating system. VACUUM FULL rewrites the table and returns the space, but it takes an ACCESS EXCLUSIVE lock for the whole time and can be slow. If the goal is an empty table, TRUNCATE returns the space at once. Vacuum, bloat and transactions that never end explains what stops vacuum.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "A TRUNCATE on a busy table has hung for minutes. What is happening?"</summary>
          <p>It is waiting for its lock. ACCESS EXCLUSIVE conflicts with every other lock, even the light lock that a plain SELECT holds, so one long query or one open transaction that touched the table keeps it waiting. Check: <code>pg_stat_activity</code> with <code>pg_blocking_pids(pid)</code> shows who it waits for. Set <code>lock_timeout</code> before such a command, so it gives up instead of waiting; the default is 0, which means it waits forever. Blocking: one session holds up the others shows how to follow the chain.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>ACCESS EXCLUSIVE</b> (PostgreSQL's strongest table lock; nobody else can even read the table), <b>implicit commit</b> (MySQL commits the open transaction by itself before and after some statements, such as TRUNCATE), <b>AUTO_INCREMENT</b> (MySQL's counter that numbers new rows), <b>CASCADE</b> (also act on the tables that depend on this one), <b>lock_timeout</b> (how long a statement may wait for a lock before it fails).</p>
        <p class="small muted">Sources: <a href="https://www.postgresql.org/docs/current/sql-truncate.html" target="_blank" rel="noopener">PostgreSQL: TRUNCATE</a>, <a href="https://www.postgresql.org/docs/current/explicit-locking.html" target="_blank" rel="noopener">PostgreSQL: explicit locking</a>, <a href="https://www.postgresql.org/docs/current/routine-vacuuming.html" target="_blank" rel="noopener">PostgreSQL: routine vacuuming</a>, <a href="https://www.postgresql.org/docs/current/runtime-config-client.html" target="_blank" rel="noopener">PostgreSQL: client settings (lock_timeout)</a>, <a href="https://dev.mysql.com/doc/refman/8.4/en/truncate-table.html" target="_blank" rel="noopener">MySQL 8.4: TRUNCATE TABLE</a></p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">Primary, unique and foreign keys <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>What are primary, unique and foreign keys?</b></p>
          <p>A primary key names each row. Its columns must be unique and not null, and a table has at most one. A unique constraint also forbids duplicates, but a table can have several, and the columns may be null. A foreign key says that a value in this table must exist in another table, usually as that table's primary key. So an order's customer_id must match a real customer. The database checks it on every insert and update. When a parent row is deleted, the foreign key's ON DELETE rule decides what happens: refuse, delete the children too, or set their column to null. In PostgreSQL, a primary key and a unique constraint each create a unique B-tree index by themselves. The column that holds the foreign key gets no index by itself, which Keys, rules and normalization explains.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Two rows have NULL in a unique column. Is that a duplicate?"</summary>
          <p>In PostgreSQL, not by default: null means "unknown", and two unknowns are not treated as equal, so both rows are allowed. If you want at most one null, declare the constraint with <code>NULLS NOT DISTINCT</code>. A primary key avoids the question, because its columns may not be null at all.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "What are the ON DELETE choices, and which is the default?"</summary>
          <p>NO ACTION is the default: the delete fails if child rows still exist. RESTRICT also refuses; the difference is that NO ACTION allows the check to be deferred until later in the transaction, and RESTRICT does not. CASCADE deletes the child rows too. SET NULL and SET DEFAULT change the child's column instead. In MySQL (InnoDB), a foreign key needs an index on the referencing columns, and MySQL creates one if it is missing; PostgreSQL does not.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "The app's log shows SQLSTATE 23503 and 23505. What do they mean?"</summary>
          <p>Both are PostgreSQL error codes in class 23, integrity constraint violations. 23503 is foreign_key_violation: the app inserted a child with a parent that does not exist, or deleted a parent that still has children. 23505 is unique_violation: the app inserted a value that already exists, often a retry of an insert that had already worked. 23502 is not_null_violation. The error text names the constraint, which tells you the table and columns.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>constraint</b> (a rule the database checks on every change), <b>B-tree index</b> (the default sorted index that makes lookups fast and checks uniqueness), <b>referencing column</b> (the child's column that holds the foreign key), <b>deferred check</b> (a check that runs at commit instead of after each statement), <b>SQLSTATE</b> (a standard five-character error code).</p>
        <p class="small muted">Sources: <a href="https://www.postgresql.org/docs/current/ddl-constraints.html" target="_blank" rel="noopener">PostgreSQL: constraints</a>, <a href="https://www.postgresql.org/docs/current/errcodes-appendix.html" target="_blank" rel="noopener">PostgreSQL: error codes</a>, <a href="https://dev.mysql.com/doc/refman/8.4/en/create-table-foreign-keys.html" target="_blank" rel="noopener">MySQL 8.4: foreign keys</a></p>
      </div>
`
  },
  {
    id: 'sup-ch-ml',
    title: 'Follow-up chains: SageMaker endpoints',
    roles: ['support'],
    topics: ['aiml'],
    order: 11.5,
    from: 'support-chains-data:sup-ch-ml',
    sub: 'An endpoint that fails to start, and an endpoint that is InService but whose calls fail or are slow.',
    when: 'About 15 minutes, out loud',
    tag: '<span class="tag src-advice">Documented</span>',
    sources: 7,
    drill: true,
    html: `
      <div class="card">
        <div class="callout">
          <span class="label">In one minute</span>
          <ul>
            <li>An endpoint fails to start when one step fails: the role cannot read the model or the image, the container does not follow SageMaker's contract, or the health check does not pass in time.</li>
            <li>DescribeEndpoint gives the FailureReason. The container's own logs are in CloudWatch.</li>
            <li>A Failed endpoint cannot be updated. Delete it and create it again.</li>
            <li>InService only means the health check passed. A failing call names its cause: ModelError (424) is the container, ValidationError (400) is the request, ModelNotReadyException (429) is a model that is not loaded yet.</li>
            <li>Real-time calls have limits: a 25 MB body and 60 seconds to answer. For more, use Asynchronous Inference.</li>
          </ul>
        </div>
        <p class="small"><b>Read first:</b> the topic <a href="subject.html?id=ml-basics">Machine learning basics: trees, overfitting and metrics</a>, and in it <a href="guide.html#sup-ml">AI and machine learning</a>, which explains the one-level answer: the /ping health check and where the endpoint's logs are. This text adds the deeper levels.</p>
      </div>

      <div class="card" data-imp="more">
        <h3 style="margin-top:0">A SageMaker endpoint fails to start <span class="tier tier-more">More important</span></h3>
        <p class="small muted"><b>More important.</b> The container contract and endpoint failures sit in the AI and machine learning area, and the questions in that profile go deep.</p>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>A customer's SageMaker endpoint goes to Failed. How do you troubleshoot it?</b></p>
          <p>Creating an endpoint takes several steps. SageMaker starts the instances, gets the model artifact from S3 and the container image from ECR, starts the container with the argument serve, and then calls its health check. If any step fails, the endpoint ends in Failed. First I run DescribeEndpoint and read the FailureReason, which often names the step. Then I open the container's logs in CloudWatch. The usual causes are: the execution role cannot read the artifact in S3 or pull the image from ECR; the model file is not a tar.gz archive; the container does not answer on port 8080; or the model loads too slowly, so the health check does not pass in time. A Failed endpoint cannot be updated: the only allowed action is to delete it, then create it again after the fix.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "The log shows the model still loading when the endpoint failed. What do you change?"</summary>
          <p>The container must pass its health check within a time limit after it starts, and a large model may need longer. Raise the limits in the endpoint configuration's production variant: <code>ContainerStartupHealthCheckTimeoutInSeconds</code> for the health check and <code>ModelDataDownloadTimeoutInSeconds</code> for the download, each from 60 to 3600 seconds. Do not make /ping answer 200 before the model is loaded: the endpoint then reaches InService, but the first calls fail, and a broken model is hidden.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "The container works with docker run on a laptop, but not on SageMaker. Why?"</summary>
          <p>SageMaker runs it in a stricter way. It starts the image as <code>docker run image serve</code>, so the entry point must handle the argument serve. The server must listen on port 8080, accept connections within 250 ms, and answer /invocations within 60 seconds. The model is copied to <code>/opt/ml/model</code>, which is read-only, so code that writes there fails. Use the exec form of ENTRYPOINT, so the server process gets the stop signal (SIGTERM) and can shut down; SageMaker sends SIGKILL 30 seconds later. If the model has network isolation turned on, the container cannot make any outbound call, so a download at start-up, for example of weights from the internet, fails.</p>
        </details>
        <details class="model"><summary>Follow-up 3: "FailureReason says access denied. Which role, and to what?"</summary>
          <p>The model's execution role. SageMaker assumes it to read the model artifacts and the Docker image, so it needs <code>s3:GetObject</code> on the artifact (and the KMS key if the bucket is encrypted with one) and permission to pull from the ECR repository. The person who creates the model also needs <code>iam:PassRole</code> for that role. If the inference code calls other AWS services, those permissions go on the same role.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>endpoint</b> (a hosted model that answers HTTPS calls), <b>production variant</b> (one model and instance setup behind an endpoint), <b>model artifact</b> (the tar.gz file with the trained model, in S3), <b>container contract</b> (the rules SageMaker expects a container to follow: port, paths, timeouts), <b>execution role</b> (the IAM role SageMaker assumes for the model), <b>network isolation</b> (the container can make no network calls at all).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html" target="_blank" rel="noopener">SageMaker: custom inference code for hosting</a>, <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_ProductionVariant.html" target="_blank" rel="noopener">SageMaker API: ProductionVariant</a>, <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_DescribeEndpoint.html" target="_blank" rel="noopener">SageMaker API: DescribeEndpoint</a>, <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_CreateModel.html" target="_blank" rel="noopener">SageMaker API: CreateModel</a></p>
      </div>

      <div class="card" data-imp="less">
        <h3 style="margin-top:0">The endpoint is InService, but calls fail or are slow <span class="tier tier-less">Less important</span></h3>
        <div class="callout">
          <span class="label">Say it in 60 seconds</span>
          <p><b>The endpoint is InService, but the application's calls fail. What do you check?</b></p>
          <p>InService only means the health check passed. Now I read the exact error the caller got from InvokeEndpoint. A ModelError, HTTP 424, means the container itself answered with an error; the error includes the container's original status code and message and a link to its log stream. A ValidationError, 400, means the request was wrong, for example a body over 25 MB. A ModelNotReadyException, 429, means the model is not ready yet, for example a serverless endpoint that is still starting, or a multi-model endpoint that is still loading the model. Then I look at the CloudWatch metrics in the AWS/SageMaker namespace: Invocation4XXErrors and Invocation5XXErrors, InvocationModelErrors, and ModelLatency against OverheadLatency, to see whether the time goes to the model or to SageMaker.</p>
        </div>
        <details class="model"><summary>Follow-up 1: "Big requests fail, and slow ones time out after about a minute."</summary>
          <p>Those are the limits of real-time inference: the request body may be at most 25 MB, and the container must answer within 60 seconds. For bigger or slower work, use Asynchronous Inference: the input goes to S3, payloads can be up to 1 GB, processing can take up to one hour, and the result is written to S3. For a whole file of records with no one waiting, batch transform fits better. If a model needs 50 to 60 seconds, AWS advises setting the SDK's socket timeout to 70 seconds, so the client does not give up first.</p>
        </details>
        <details class="model"><summary>Follow-up 2: "Latency doubled after a deploy. Is it SageMaker or the model?"</summary>
          <p>Compare two metrics, both in microseconds. ModelLatency is the time the container took to answer, as SageMaker sees it. OverheadLatency is the time SageMaker added around it. If ModelLatency grew, the new model or its code is slower, or the instance is overloaded: check InvocationsPerInstance and the instance's CPU and memory. If only OverheadLatency grew, the problem is outside the model, and that is a case for AWS.</p>
        </details>
        <p class="small"><b>Key terms:</b> <b>InvokeEndpoint</b> (the API call that sends one request to a real-time endpoint), <b>ModelError</b> (the container returned an error; HTTP 424), <b>Asynchronous Inference</b> (requests queued through S3, for large or slow jobs), <b>ModelLatency</b> (time spent in the container), <b>OverheadLatency</b> (time SageMaker adds), <b>multi-model endpoint</b> (one endpoint that loads many models on demand).</p>
        <p class="small muted">Sources: <a href="https://docs.aws.amazon.com/sagemaker/latest/APIReference/API_runtime_InvokeEndpoint.html" target="_blank" rel="noopener">SageMaker API: InvokeEndpoint</a>, <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/monitoring-cloudwatch.html" target="_blank" rel="noopener">SageMaker: CloudWatch metrics</a>, <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/async-inference.html" target="_blank" rel="noopener">SageMaker: Asynchronous Inference</a>, <a href="https://docs.aws.amazon.com/sagemaker/latest/dg/your-algorithms-inference-code.html" target="_blank" rel="noopener">SageMaker: custom inference code for hosting</a></p>
      </div>
`
  }
]);

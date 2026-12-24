// Databases interview guide, part 7: a question that AWS account manager and cloud interviews ask and the guide didn't
// answer in one place yet: how to scale a relational database. Written 2026-12-23.
// Which report asks what: research/56-more-questions-aws-support-2026-12-23.md. Every AWS fact was read on the linked page that day.
(function () {
  var G = window.INTERVIEW.db;
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    x5_rtam: { t: "Glassdoor: an Amazon technical account manager question page, undated (seen in search results only)", g: "How employers interview", u: "https://www.glassdoor.com/Interview/1-Tell-about-yourself-2-Why-AWS-and-why-do-you-think-you-fit-for-the-TAM-role-3-Most-challenging-task-performed-w-QTN_4165528.htm" },
    x5_r38271: { t: "PracHub: Zendesk cloud engineer, story reported July 2026 (second-hand)", g: "How employers interview", u: "https://prachub.com/interview-experiences/zendesk-cloud-platform-engineer-interview-with-kubernetes-troubleshooting-and-rds-failover-38271" },
    x5_modify: { t: "RDS: what each change does, and when it needs downtime", g: "AWS", u: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ModifyInstance.Settings.html" },
    x5_best: { t: "RDS: best practices", g: "AWS", u: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_BestPractices.html" },
    x5_multiaz: { t: "RDS: Multi-AZ with one or two standbys", g: "AWS", u: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html" },
    x5_limits: { t: "RDS: quotas", g: "AWS", u: "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Limits.html" },
    x5_cache: { t: "ElastiCache: what to cache", g: "AWS", u: "https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/elasticache-use-cases.html" },
    x5_aurora: { t: "Aurora: performance and scaling", g: "AWS", u: "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Managing.Performance.html" },
    x5_limitless: { t: "Aurora PostgreSQL Limitless Database", g: "AWS", u: "https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/limitless.html" }
  });
  G.topics = (G.topics || []).concat([
    { id: "scaledb", group: "copies", imp: "more", title: "Scale a relational database, step by step",
      terms: ["read-replica", "connection-pooling", "rds-proxy", "cache-aside", "shard", "multi-az"],
      what: "A relational database keeps its data on one primary server that takes every write. So you can't simply add more of the same servers, as you do with web servers. You take work away from it first, then make it bigger, then add copies for reading. Splitting the data over several servers comes last, because it's the hardest step to undo.",
      why: "More important: an undated Amazon technical account manager report asks whether a relational database can be scaled, and how. A cloud engineer candidate at Zendesk had to explain what the writer and the reader of an RDS database do (July 2026). [[x5_rtam x5_r38271]]",
      table: { head: ["Step", "What it helps with", "What it costs"],
        rows: [
          ["1. Fix the slowest queries and add missing indexes", "CPU and disk, often a lot", "An engineer's time, and a little slower writes"],
          ["2. Share connections: a pool, or RDS Proxy", "Too many connections, for example from Lambda [[rds_proxy]]", "One more part between the app and the database"],
          ["3. Cache what is read often and changes seldom", "Reads that repeat [[x5_cache]]", "Users may see old data for a while"],
          ["4. A bigger instance", "Everything, including writes", "A short downtime, and a higher bill [[x5_modify]]"],
          ["5. Read replicas", "Many reads, and reports [[rds_rr]]", "The app must send reads there, and they can be a little behind"],
          ["6. Split the data: by service, or by customer (sharding)", "More writes than one server can take", "Joins and transactions across the parts get hard"]
        ] },
      breaks: [
        "**You add replicas, but the problem is writes.** Every write still goes to the primary, and each replica has to repeat it. Replicas help only with reads. [[rds_rr]]",
        "**You count on the standby.** With one Multi-AZ standby, the second server only waits for a failure. It answers no queries. A Multi-AZ cluster with two standbys can answer reads. [[x5_multiaz]]",
        "**You expect replicas to come by themselves.** RDS doesn't add read replicas when the load grows. Somebody has to create them, up to 15 for each primary. [[rds_rr x5_limits]]",
        "**A user saves something and doesn't see it.** The page read from a replica that was a moment behind. The topic Replication lag explains what to do."
      ],
      checks: [
        "`CPUUtilization` high, and a few queries take most of the time: start with step 1.",
        "`DatabaseConnections` near the limit, and most of them idle: step 2.",
        "`ReadIOPS` high all the time: the data in use doesn't fit in memory. More memory helps, so step 4. [[x5_best]]",
        "Many reads, few writes: steps 3 and 5. Many writes: write in bigger batches first, then steps 4 and 6. After step 6, every query has to know where its data is."
      ],
      q: "Can you scale a relational database? How would you do it for a customer who is growing fast?",
      a: "Yes, but not the way you scale web servers, because one server takes all the writes. So I go step by step, from cheap to hard. First I measure: is it the CPU, the memory, the disk or the number of connections? Are these reads or writes? Often a few slow queries cause most of the load, and an index fixes them. Next I look at connections. If many small clients open their own, a pool or RDS Proxy lets them share a few. Then I'd put a cache in front of data that's read all the time and rarely changes. If that isn't enough, I take a bigger instance. That's simple, and it helps with writes too, but it needs a short downtime, and there's a biggest size. For a lot of reading, I add read replicas and send the reports there. The app has to know that a replica can be a little behind. Only when the writes are too many for the biggest server would I split the data, for example by customer. That's the last step, because joins across the parts get hard. And I'd tell the customer at which number we take the next step.",
      basis: "know",
      short: "Yes, but one server takes all the writes, so I go from cheap to hard. I measure first: CPU, memory, disk or connections, reads or writes? Then I fix the slow queries, share connections through a pool, and cache what is read often. Next comes a bigger instance, with a short downtime. For many reads, I add read replicas. Splitting the data over several servers is the last step, for too many writes.",
      points: [
        "Measure first: CPU, memory, disk or connections, and reads or writes.",
        "Fix the slow queries, share connections, and cache what is read often.",
        "A bigger instance helps with everything, but needs a short downtime.",
        "Read replicas help only with reads, and they can be a little behind.",
        "Splitting the data is the last step, for more writes than one server can take."
      ],
      next: [
        { q: "What is the difference between a read replica and a Multi-AZ standby?",
          a: "A replica is for reading. It gets the changes a moment later, and the app can query it. A standby is for failures. It has every confirmed write, and with one standby, nobody can query it. Many customers need both. [[rds_rr x5_multiaz]]" },
        { q: "How do you make the change to a bigger instance less painful?",
          a: "Do it in the maintenance window, tell the users, and test the app's reconnect before. With Multi-AZ, the interruption is much shorter, because the standby takes over. A blue/green deployment is another way. [[x5_modify rds_bg]]" },
        { q: "What does Aurora change?",
          a: "Up to 15 replicas read the same storage as the writer, so they're usually less than 100 milliseconds behind. The storage grows by itself. There's still one writer. For very many writes, Aurora PostgreSQL has Limitless Database, which splits the data for you. [[x5_aurora x5_limitless]]" },
        { q: "When would you move to DynamoDB instead?",
          a: "When the app always asks the same few questions by a key, and needs very many writes. If it needs joins and reports, a relational database is still the better place." }
      ] }
  ]);
})();

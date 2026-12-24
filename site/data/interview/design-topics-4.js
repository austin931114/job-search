// Solution design interview guide, part 3d: cloud, data and going live, and showing your work.
(function () {
  var G = window.INTERVIEW.design;
  G.topics = G.topics.concat([
    {
      id: "app",
      group: "cloud",
      imp: "more",
      title: "A web app that stays up: the standard cloud picture",
      why: "It rests on architect roles. One prep site lists 17 design questions for them, and about nine are about a web or cloud app that has to grow or stay up [[qlist_sa]]. Most of our architect reports do not say what the system was, and only two name such an app [[accounts]]. The word \"scalable\" is in 28% of the 269 postings, often in a general sense. High availability, resilience or disaster recovery is in 3% [[postings]]. For a forward deployed or implementation role, treat this topic as less important.",
      what: "Copies of the app in two zones behind a load balancer, a managed database with a standby, files outside the servers, slow work on a queue. Learn to draw this one picture from memory, and to say what each box is for.",
      terms: ["load-balancer", "availability-zone", "stateless-app", "asg", "multi-az", "cdn"],
      table: {
        head: ["They say", "You add", "What it asks of you"],
        rows: [
          ["\"One server may die\"", "Two or more copies behind a load balancer", "No user data in a server's memory"],
          ["\"A whole data center may fail\"", "Copies in a second zone, and a standby database there", "You pay for a second database"],
          ["\"The launch is on TV\"", "More copies before it starts, pages served from near the users", "A load test, and a plan for the database"],
          ["\"Users upload 2 GB videos\"", "Upload straight to storage, with a signed link", "Check the file after it arrives"],
          ["\"The report takes two minutes\"", "A queue and workers", "The screen says \"we are on it\""]
        ]
      },
      more: [
        "The words are from AWS. The topic One picture, three clouds has the names at Azure and Google Cloud. Say the part first and the product second."
      ],
      ex: {
        label: "Worked scenario: the city marathon opens at noon",
        code: "30,000 places. 60,000 people in the first ten minutes, 5 pages each.\n60,000 x 5 / 600 seconds = 500 requests a second on average. The first\nminutes are worse. If half of the people come in the first two: 1,250.\n\nBrowser --> CDN (pictures, start page)\n   |\n   +--> Load balancer --+--> App, zone A --+--> Database, zone A\n                        |                  |        | copies each change\n                        +--> App, zone B --+    Standby, zone B\n                                           |\n                                           +--> Queue --> Workers --> email\n\nSERVERS    One handles 100 a second in a test. Plan with 65.\n           1,250 / 65 = 20 in each zone, so that one zone can carry it all.\n           A waiting page that lets people in evenly: only 8 in each zone.\nTHE RULE   Never sell place 30,001. One update in the database takes a\n           place only if one is left, and holds it for 10 minutes.\n           Nobody pays? It goes back. Each request has its own number,\n           so a retry does not take a second place.\nBEFORE     Start all servers at 11:30. Do not wait for the rush.",
        note: "The hard part is not the requests. It is the rule about the last place."
      },
      breaks: [
        "**A zone fails.** The load balancer sends everyone to the other one. That works only if it is already big enough.",
        "**The database fails over.** Connections break for a minute or two. The app must connect again and retry what is safe to repeat.",
        "**More app servers make it worse.** All of them open connections to one database. Limit the connections with a pool or a proxy. Then find the slow query. Add a read copy or a cache only after that.",
        "**A release breaks the site.** Go back to the last version first, and look for the cause after that."
      ],
      checks: [
        "Kubernetes and microservices for an app with 50 users.",
        "\"It scales automatically\", without saying what triggers it and how long it takes.",
        "Sessions or uploaded files on the server's own disk.",
        "Three zones and one database without a standby."
      ],
      next: [
        { q: "How many servers do you need?", a: "I test one. If it handles 100 requests a second, I plan with 65, because a full server gets slow. For a peak of 1,250 that is twenty, and twenty more in the other zone, so that I can lose one." },
        { q: "Why not serverless?", a: "It fits well when the load comes and goes and each piece of work is short. Here I would look at the start-up time and at the number of database connections." },
        { q: "What do you leave out for 200 users?", a: "The second region, the cache and the separate services. I keep the backup, the standby if an hour of downtime hurts, and an alert." },
        { q: "Traffic doubled, and so did the bill. Is that normal?", a: "Only if the cost per user stayed flat, so I check that first. Then I look for what grows faster than the users: servers sized for the peak all day, logs nobody reads, data copied between zones, and model calls that could come from a cache." },
        { q: "Which of those can you fix this week without risk?", a: "Scaling down at night, servers sized from a month of real use, shorter log retention, and old files moved to a cheaper storage class. Jobs that can restart run on machines that may be taken back for a lower price. A commitment for the steady base comes later, and the budget alert and the cost per customer stay." }
      ],
      q: "Draw a web app that stays up when something fails.",
      a: "I start with a user and follow one request. The browser gets pictures and static pages from a CDN, which is close to the user. Everything else goes to a load balancer. Behind it run at least two copies of the app, in two zones, so that one can fail and most users notice nothing. The app keeps nothing in its own memory. Sessions and data go to a managed database, which has a standby in the second zone. Files go to object storage. Slow work, such as sending emails, goes on a queue, so the user does not wait. If one server fails, the load balancer stops sending to it. If the database fails, the standby takes over, usually in a minute or two, and the app connects again. I watch errors, response time and the queue. For 200 users I would make this much smaller, so I would first ask about the numbers, and about what an hour of downtime costs.",
      short: "Static pages and pictures come from a CDN near the user. The rest goes to a load balancer and at least two copies of the app in two zones, which keep nothing in memory. Data goes to a managed database with a standby in the second zone, files to object storage, slow work to a queue. If a server fails, the load balancer skips it, and if the database fails, the standby takes over.",
      points: ["**Two zones.** At least two copies of the app behind a load balancer, so one can fail.", "**Nothing in memory.** Sessions and data go to a managed database with a standby in the second zone.", "**Off the servers.** Files in object storage, and slow work, such as emails, on a queue.", "**When parts fail.** The load balancer skips a failed server, and the standby takes over, usually in a minute or two.", "**Size it first.** Ask for the numbers and what an hour of downtime costs, because 200 users need much less."],
      basis: "sample",
      deep: [
        "**Failover in numbers.** In Amazon RDS with one standby, the switch typically takes 60 to 120 seconds, and longer after a large transaction [[rds_failover]]. The kind with two readable standbys typically needs less than 35 seconds [[rds_cluster]]. The name of the database stays, but every connection has to be opened again.",
        "**Enough before the failure.** AWS calls it static stability: run enough servers in the other zones already, and do not count on starting new ones during an outage [[aws_static]].",
        "**Scale to a target.** You choose a metric and a target value, and servers are added or removed to stay near it. New ones need time to warm up [[asg_target]]. For a known rush, add them before.",
        "**One very popular record.** A copy near the users answers most reads. For writes, spread the record over several keys and add them up [[ddb_hot]], because one key has a limit. In DynamoDB it is 1,000 writes a second for one partition, if an item has up to 1 KB [[ddb_part]].",
        "**Large uploads.** A presigned link can last up to 7 days, but it ends earlier if the credentials behind it expire [[s3_presign]]. Large files go up in parts, up to 10,000 of them, and a failed part is sent again on its own [[s3_mpu]].",
        "**Nines in time.** 99.9% allows 8 hours 45 minutes of downtime a year, and 99.99% allows 52 minutes. Three parts of 99.99% in a row give 99.97% [[aws_avail]].",
        "**Read copies.** They follow a little behind the main database [[rds_replica]]. Send a user to the main one right after they saved something."
      ],
      s: "qlist_sa elb rds_failover aws_static",
      own: "an app or a service you ran in a cloud: its parts, and the one that failed first.",
      see: "incident#t-res-area web#t-rds-conn db#t-replica web#t-waf"
    },
    {
      id: "clouds",
      group: "cloud",
      imp: "less",
      title: "One picture, three clouds: the names at AWS, Azure and Google",
      why: "23% of the 269 postings name AWS, Azure or Google Cloud, and almost all of those name more than one [[postings]]. We found no report that asks for a list of names. The names are from Google's own comparison page [[gcp_map]]. In the question bank of 2026-12-23, a Microsoft cloud solution architect was asked to pick one Microsoft service and say how to use it, and chose Microsoft Fabric, in one report seen only in a search summary [[qb3_ms_csa]]. Databricks' prep guide for field engineers lists questions on cloud and platform architecture [[qb3_dbx_prep]].",
      what: "The parts are the same, and the names are not. Learn one column well. For the other two, know enough to follow the conversation.",
      terms: ["secrets-manager", "cognito-pools", "cdn"],
      table: {
        head: ["The part", "AWS", "Azure", "Google Cloud"],
        rows: [
          ["Load balancer", "Elastic Load Balancing", "Load Balancer, Application Gateway, Front Door", "Cloud Load Balancing"],
          ["Copies near the users (CDN)", "CloudFront", "Front Door", "Cloud CDN"],
          ["Files", "S3", "Blob Storage", "Cloud Storage"],
          ["Managed SQL database", "RDS, Aurora", "SQL Database, Database for PostgreSQL", "Cloud SQL"],
          ["Key-value or document store", "DynamoDB", "Cosmos DB", "Firestore"],
          ["Queue or messages", "SQS, SNS, EventBridge", "Service Bus, Queue Storage", "Pub/Sub, Cloud Tasks"],
          ["Code without a server", "Lambda", "Functions", "Cloud Run functions"],
          ["Containers without a server", "Fargate", "Container Apps", "Cloud Run"],
          ["Sign-in for your users", "Cognito", "Entra External ID", "Identity Platform"],
          ["Passwords and keys", "Secrets Manager", "Key Vault", "Secret Manager"],
          ["Numbers and logs", "CloudWatch", "Azure Monitor", "Cloud Monitoring, Cloud Logging"],
          ["Models by API", "Bedrock", "Foundry", "Model Garden, in Gemini Enterprise Agent Platform (Vertex AI until April 2026) [[g_agentplat]]"]
        ]
      },
      ex: {
        label: "Worked scenario: \"we are on Azure\"",
        code: "You learned the picture with AWS names. The customer uses Azure.\n\nSAY        \"First I say what each box has to do. Then I use your names.\"\n\n           web requests    a load balancer     Application Gateway\n           the app         containers          Container Apps\n           slow work       a queue             Service Bus\n           orders          a SQL database      Azure SQL Database\n           photos          object storage      Blob Storage\n\nBE HONEST  \"I have run this on AWS. On Azure I know the parts, not every\n           limit. I would check two things today: how long a message\n           can stay in the queue, and how large it can be.\"",
        note: "Two limits that you would check sound better than ten product names. Say \"I have run this\" only if it is true. Otherwise say what you really ran, and where."
      },
      breaks: [
        "**You name a product that they do not use.** \"That is the AWS name. What do you use for queues?\" One sentence, and go on.",
        "**The parts are not exact twins.** The limits differ: message size, how long a function may run, how a lock works. Check the one that your design needs."
      ],
      checks: [
        "Ten product names in the first minute.",
        "\"I only know AWS\", and then silence.",
        "Moving a customer to your favorite cloud without a reason."
      ],
      next: [
        { q: "Which cloud would you choose for us?", a: "The one your team already runs, unless something is missing there. Your people, your contracts and your security rules are worth more than small differences." },
        { q: "Should we use two clouds, to be safe?", a: "Rarely. You pay in skills and in data that moves between them. First I would use two zones, and a tested backup in a second region." },
        { q: "A data platform says that it runs in your cloud account. What runs where?", a: "Two parts. The control plane, with the web app and the vendor's services, runs in the vendor's account. The machines that read the data run in your account, or in the vendor's for serverless. The data stays in your storage, except in a serverless workspace, which keeps it in storage the vendor manages [[qb3_dbxarch]]. I ask which part sees the data, and whether the two talk over a private link [[privatelink]]." },
        { q: "Pick one Microsoft service and say how you would use it.", a: "Microsoft Fabric, for a customer with data in many places. One storage layer, OneLake, sits under pipelines with many connectors, Spark, a warehouse and Power BI. Shortcuts read data in S3 without copying it [[qb3_fabric]]. I would build one report end to end, and size the capacity from a month of their use." }
      ],
      q: "We are on a cloud that you have not used much. Is that a problem?",
      a: "Less than it looks, if I am careful. The boxes in this design are the same everywhere: something that spreads the requests, containers for the app, a queue for slow work, a SQL database for the orders and a store for files. So I draw it with those words first, and then I write your product names under them. What I know well is one cloud, where I have run systems like this. What I do not know by heart on yours is the limits: how long a message can wait, how large it can be, and how a worker keeps it while it is busy. I would look those up today, because two of them can change the design. I would also ask your team two things: which of these services do you already run, and is there one that you had trouble with? I would not suggest a move to another cloud. Your people know this one, and that is worth more than any small difference between the products.",
      short: "Less than it looks, if I am careful. The boxes are the same everywhere, so I draw them in plain words and write your product names under them. What I don't know by heart is your cloud's limits, such as how long a message can wait, so I would look those up today. I would ask which services your team already runs, and I would not suggest a move.",
      points: ["**Same parts.** Something that spreads requests, containers, a queue, a SQL database and a file store exist everywhere.", "**Words first.** Draw the parts in plain words, then write their product names under them.", "**Check the limits.** Look up how long a message can wait and how large it can be, because limits can change the design.", "**Ask the team.** Which services they already run, and which one gave them trouble.", "**No move.** Their people know this cloud, and that is worth more than small differences."],
      basis: "sample",
      deep: [
        "**Where the parts differ most.** Queues. One kind hands a message to one worker, another kind sends a copy to everyone who listens, and some do both. Ask \"who should get it?\" before you pick a name.",
        "**Sign-in is two different things.** Rights for your engineers inside the cloud account, and accounts for the users of your app. Each cloud has separate products for the two.",
        "**A second cloud as a safety net.** It helps only if the data is already there and someone practices the switch. Ask what an hour of downtime costs before you offer it."
      ],
      s: "gcp_map",
      own: "the cloud you know best, one system you ran there, and two parts you have used in another cloud."
    },
    {
      id: "recovery",
      group: "cloud",
      imp: "less",
      title: "Disaster recovery: how much may you lose, how long may it take?",
      why: "Disaster recovery is named in 2 of the 269 postings, and in the parts of the reports that we can read, no question is about recovery alone [[postings accounts]]. One prep guide for Amazon architects says that candidates were asked about recovery targets and about several regions [[amazonguide]]. For that round, treat this topic as important.",
      what: "Two numbers decide the design: how much data you may lose (RPO), and how long you may be down (RTO). Small numbers cost real money. So the business chooses, not you.",
      terms: ["rpo", "rto", "pilot-light", "warm-standby", "failover"],
      table: {
        head: ["Way", "What waits in the other region", "Data lost", "Back in"],
        rows: [
          ["Backup and restore", "Only the copies", "Hours, or about 5 minutes with continuous backups", "Up to 24 hours"],
          ["Pilot light", "The data runs. The servers are off", "Minutes", "Tens of minutes"],
          ["Warm standby", "A small version that works", "Seconds", "Minutes"],
          ["Active in both", "Everything", "Near zero", "Near zero"]
        ]
      },
      more: [
        "The four ways and their ranges are from AWS [[aws_dr]]. The 5 minutes are from the Amazon RDS guide [[rds_pitr]]. How to choose the two numbers is on a page of its own [[aws_drobj]]."
      ],
      ex: {
        label: "Worked scenario: the wrong 40,000 leases",
        code: "A property manager has 900 buildings. Thursday, 10:40: a script deletes\n40,000 leases. The standby database deletes them too, at the same moment.\n\nSO        A standby helps when a machine dies.\n          It does not help when the data is wrong.\n\n10:52     Stop the script. Stop the nightly export, so it does not\n          spread the hole to other systems.\n11:05     Restore a copy as it was at 10:39, next to the live database.\n12:10     Copy the 40,000 leases back. Keep today's other changes.\n12:30     Compare: number of leases, sum of rents, 20 leases by hand.\n\nCHOICE    Rent system: lose at most 5 minutes, back within 4 hours.\n          Old reports: lose a day, back tomorrow. That is much cheaper.",
        note: "Two systems, two answers. One number for the whole company is a sign that nobody asked."
      },
      breaks: [
        "**The backup does not restore.** Nobody ever tried. Restore one every quarter, with a clock running.",
        "**The other region has the data, but not the rest.** Secrets, certificates, network rules and limits are missing. Build both from the same scripts.",
        "**Nobody dares to switch.** Write down who decides, and after how many minutes.",
        "**Going back is harder than going over.** New data was written on the other side. Plan the way home too."
      ],
      checks: [
        "\"We have backups\", without how long a restore takes.",
        "\"Active in both regions\" for an internal tool.",
        "Mixing up the two numbers. RPO is about data, RTO is about time."
      ],
      next: [
        { q: "The customer wants zero loss and zero downtime.", a: "Zero loss means that each write is saved in both regions before the user sees \"saved\". Some databases can do that, and every write gets slower. I show the price of each step and ask which part needs it. Usually it is the orders, and not the reports." },
        { q: "How do you test it?", a: "Twice a year we switch over on a planned day, and the team uses the system from there. A plan that nobody tried is only a hope." }
      ],
      q: "What happens if the whole region goes down?",
      a: "That depends on two numbers, so I ask for them first. How much data can you lose, and how long can you be down? If the answer is \"a day is fine\", I keep backups in a second region and rebuild from scripts. That is cheap, and it takes hours. If it is \"under an hour\", the data is copied to the second region all the time, and the servers there are ready to start. If it is minutes, a small version is always running there and only has to grow. Running fully in both places is the most expensive and the hardest, because two sides can change the same record. I would not offer that first. When it happens, one named person decides, and then we point the address of the site to the second region. And one thing people forget: copying is not a backup. If someone deletes the wrong records, the copy deletes them too. So I also keep backups that let me go back to a point in time. Then we test a restore, with a clock.",
      short: "Two numbers decide, so I ask first: how much data can you lose, and how long can you be down? A day means backups in a second region and a rebuild from scripts. Under an hour means data copied all the time and servers ready to start, and minutes means a small version always running there. Copying is not a backup, so I keep point-in-time backups too, and test a restore with a clock.",
      points: ["**Two numbers.** How much data they may lose, and how long they may be down.", "**Match the cost.** Backups for a day, constant copies for an hour, a small running version for minutes.", "**Not offered first.** Running fully in both places is the most expensive and hardest, since both sides can change the same record.", "**One person decides.** Then we point the site's address to the second region.", "**Copies are not backups.** Keep backups to a point in time, and test a restore with a clock."],
      basis: "sample",
      deep: [
        "**Pilot light or warm standby?** The first can't answer requests until you do something. The second can handle traffic at once, only less of it [[aws_dr]].",
        "**Copying is not enough.** AWS says it plainly: \"Continuous replication copies corruption and deletion to the recovery site as faithfully as it copies good data\" [[aws_dr]].",
        "**Zone or region?** A standby in a second zone has every saved change, because Amazon RDS copies each write before it counts [[rds_multiaz]]. A copy in a second region is further away and usually runs a little behind.",
        "**A sum that helps to choose.** Loss for each hour x hours saved x chance of the event in a year. If the second region costs more than that, say so."
      ],
      s: "aws_dr aws_drobj",
      own: "a restore you did or saw, and how long it took.",
      see: "incident#t-res-dr incident#t-res-area db#t-backup db#t-failover"
    },
    {
      id: "migrate",
      group: "cloud",
      imp: "less",
      title: "Replace an old system: move, check, switch, and a way back",
      why: "A migration or a cutover is in 9% of the 269 postings, and in 18% of those for implementation roles. One of 16 exercises starts from the files of an old banking system, and in the parts that we can read, no interview report is built around it [[postings accounts]]. For an implementation role, learn it earlier. A prep site lists a question credited to HP on which cloud services you would put first in a migration [[qb3_prep_se]].",
      what: "Do not switch and hope. Copy the data, run both side by side, compare them, switch in small steps, and keep a way back until you are sure.",
      terms: ["cutover", "parallel-run", "strangler-fig", "rollback", "user-acceptance-test"],
      table: {
        head: ["Way to switch", "Good when", "Price"],
        rows: [
          ["All at once, on a weekend", "You can't cut it into pieces, and some hours of downtime are fine", "All the risk in one night"],
          ["Both at the same time for some weeks", "Money or law: the numbers must match", "Double work for the team"],
          ["Piece by piece", "The old system has parts that you can cut out", "Slow, and you need a switch in front"]
        ]
      },
      ex: {
        label: "Worked scenario: a weekend for 3 million orders",
        code: "A medical supply company replaces a 15-year-old order system.\n3 million orders, 80,000 customers. The new system takes 200 records a second.\n\nAT ONCE?  One order touches stock, bills and delivery, so we can't cut it\n          into pieces. And a weekend without new orders is fine for them.\n\nCOPY      3,080,000 / 200 = 4.3 hours, if an order with its lines is one\n          record. Copy closed orders in the weeks before.\n          On the weekend only what changed is left: some minutes.\n\nREHEARSE  Twice, with real data. Write down every minute and every error.\n\nFRIDAY    18:00  the old system becomes read-only\n          18:30  copy what is new\n          19:30  compare: number of orders, sum per month, 50 by hand\n          21:00  GO OR NO-GO, decided by one named person\n\nMONDAY    8:00   the new system opens. The customer agreed to a weekend\n                 without new orders.\n\nWAY BACK  Until Monday, 8:00: open the old one again. Nothing is lost.\n          After that: a job copies new orders and all changes back into\n          the old one for two weeks. People can only read there.",
        note: "\"Until when can we go back, and what do we lose then?\" is the best question in a migration."
      },
      breaks: [
        "**The data is dirtier than anyone said.** Load a sample in week one. Then decide what to fix, what to drop and what to leave in the archive.",
        "**The numbers do not match.** Find one order that differs and follow it. Often it is a time zone, a rounding rule or a deleted record.",
        "**Someone still uses the old system.** Make it read-only and look at who tries to write.",
        "**The one person who knows it leaves.** Record two hours with them now."
      ],
      checks: [
        "No rehearsal.",
        "A way back that nobody has tried.",
        "Rebuilding every old feature. Ask which screens people opened last month."
      ],
      next: [
        { q: "How do you replace it piece by piece?", a: "I put a small layer in front of it. It sends one kind of request to the new system and the rest to the old one. When a piece works, the next one moves. That works only if we can change the old system, and both need the same data while they run together." },
        { q: "What do you compare?", a: "Counts, sums for each month, and some records field by field. Then the team does one normal day in the new system." },
        { q: "Forty applications must leave the data center this year. Which go first?", a: "First the ground that every application needs: the accounts, the network link to the data center, sign-in and logging. Then a map of which application calls which. The first wave is a few small, well-known applications that few others call, often moved as they are [[aws_7r]]. The big, linked ones go in later waves." }
      ],
      q: "We want to replace our old system. How would you do it?",
      a: "First I would ask what hurts today, and which date is fixed. Then I look at the data early, because old data is always worse than people think. I load a sample in the first week and count what does not fit. For the switch itself I would not move everything in one night, if we can avoid it. Closed orders hardly change, so I copy them in the weeks before. New and changed ones follow every few minutes. Then I run both systems side by side and compare: the number of orders, the sum for each month, and fifty orders by hand. We rehearse the real weekend twice. On the day itself, one named person decides go or no-go, from a list we agreed on before. And I always know the way back: until when can we return to the old system, and what would we lose? After the switch, people can only read in the old system. A job copies new orders and changes into it for two weeks, so that we can still go back.",
      short: "First I ask what hurts and which date is fixed, and load a data sample in week one, because old data is always worse than people think. Closed orders move in the weeks before, and new and changed ones follow every few minutes. Then both systems run side by side, and we compare counts, monthly sums and fifty orders by hand. One named person decides go or no-go, and I always keep a way back.",
      points: ["**Ask first.** What hurts today, and which date is fixed.", "**Data early.** Load a sample in the first week and count what does not fit.", "**Move in steps.** Closed orders in the weeks before, new and changed ones every few minutes.", "**Compare side by side.** Order counts, monthly sums and fifty orders by hand, and rehearse twice.", "**A way back.** One person decides go or no-go, and new orders are copied back for two weeks."],
      basis: "sample",
      deep: [
        "**Seven choices for each application.** AWS lists retire, retain, rehost, relocate, repurchase, replatform and refactor. For large migrations it advises against refactoring on the way: move first, modernize after [[aws_7r]].",
        "**Piece by piece has a name.** In the strangler fig pattern, features are taken out one after the other until the old system can go [[strangler]].",
        "**Copying while people work.** A tool such as AWS DMS copies the data and then follows the changes. It is not real time: the delay can grow to several minutes or longer, and there is no promise [[dms_cdc]]. Wait until it has caught up before you switch.",
        "**Automatic checks.** DMS can compare each row and report the ones that differ. It can't check a table that has neither a primary key nor a unique index [[dms_val]]."
      ],
      s: "aws_7r strangler dms_cdc",
      own: "an old tool or script you replaced, and how you checked that nothing was lost.",
      see: "db#t-migrate db#t-upgrade"
    },
    {
      id: "datamodel",
      group: "cloud",
      imp: "less",
      title: "The tables behind an app: keys, links and one rule",
      why: "SQL or data modeling is in 20% of the 269 postings, and in 39% of those for implementation roles [[postings]]. Two of our 16 exercises need a data model [[accounts]]. For an implementation role, treat this topic as more important.",
      what: "When they ask how you store it, draw three to five tables. Each has a key, a link to the others, and one rule that the database itself enforces. Then name the two questions that must be fast.",
      terms: ["primary-key", "foreign-key", "db-index", "normalization"],
      table: {
        head: ["Decide", "Say", "If you skip it"],
        rows: [
          ["What is one row?", "\"One row is one loan of one tool\"", "Counts that nobody can explain"],
          ["The key", "Our own ID, which never changes", "An email as the key, and then people change it"],
          ["The link", "`loan.tool_id` points to `tool.id`, and the database checks it", "Loans for tools that do not exist"],
          ["The rule", "One open loan for each tool, as a unique index", "Two people come for the same drill"],
          ["Time", "When it happened, in UTC. Never write over it", "No answer to \"since when?\""],
          ["Two common questions", "\"What is free today?\" \"What does this member have?\" Each gets an index", "The page gets slow in month six"]
        ]
      },
      ex: {
        label: "Worked scenario: a library that lends tools",
        code: "tool      id, name, branch_id, state (ok or broken)\nmember    id, name, email, joined_at\nloan      id, tool_id --> tool, member_id --> member,\n          taken_at, due_at, returned_at (empty = still out)\n\nRULE      A tool can't be out twice. A unique index on tool_id, only for\n          rows where returned_at is empty. A second loan fails at once.\nQUESTION  What is free today?       state is ok, and no open loan\nQUESTION  What does Mia have now?   an index on member_id\nHISTORY   A return fills in a time. It never deletes the row.\nREPORT    \"Which tools does nobody want?\" runs at night, on a copy.",
        note: "Say the rule out loud. A check in the app alone fails when two people click in the same second. PostgreSQL calls such a rule a partial unique index [[pg_partial]]."
      },
      breaks: [
        "**The key changes.** A member gets a new email address, and every link breaks. Use your own ID, and keep the email as a normal field.",
        "**One field holds a list.** \"drill, saw, ladder\" in one field can't be counted or checked. Make it rows in a small table.",
        "**A report slows down the app.** Sums over two years run on a copy, or in a warehouse at night.",
        "**A new field is needed next month.** Add it as optional, fill it, and only then require it."
      ],
      checks: [
        "Twelve tables before the first question.",
        "\"We store it as JSON, so we are flexible.\" Fine for a note. Not for money or places.",
        "Deleting rows, so that nobody can say what happened."
      ],
      next: [
        { q: "How do you store a price?", a: "As whole cents or a decimal type, with the currency. And I copy the price into the order, because the price of the product will change." },
        { q: "Where do the photos go?", a: "In file storage. The table keeps the address of the file, its size, and who uploaded it." },
        { q: "When would you store the same fact twice?", a: "When a page is read all day and needs a large sum each time. Then I keep the finished sum, and I say who updates it and when." }
      ],
      q: "How would you store this? Sketch the tables.",
      a: "I start with what one row means. For a library that lends tools, I need three tables, plus a small list of branches: tools, members and loans. One row in the loans table is one loan of one tool: which tool, which member, when it was taken, when it is due, and when it came back. That last field is empty while the tool is out. Each table has its own ID that never changes, and the loan points to the other two. Then the one rule that must hold: a tool can't be out twice. I do not leave that to the app, because two people can click in the same second. The database gets a unique rule on the tool for all loans that are still open, so the second one fails. Next, the two questions that people ask all day. What is free now? What does this member have? Each gets an index. I never delete a loan, because next year someone will ask which tools nobody wants. That report runs on a copy at night, so that it does not slow down the desk.",
      short: "I start with what one row means. For a tool library: tools, members and loans, and one row in loans is one loan of one tool, with its dates. Each table has an ID that never changes, and a loan points to the other two. The database enforces that a tool can't be out twice, and the two common questions, what is free and what a member has, each get an index.",
      points: ["**What one row means.** One loan of one tool: which tool, which member, taken, due and returned.", "**Stable keys.** Each table has its own ID that never changes, and the loan points to the other two.", "**A database rule.** A unique rule on the tool for open loans, so a tool can't be out twice.", "**Fast questions.** What is free now, and what a member has, each with an index.", "**Keep history.** Never delete a loan, and run reports on a copy at night, so the desk stays fast."],
      basis: "sample",
      deep: [
        "**An index is not free.** Reads get faster, and each write has a little more to do. Add one for a question that you know, not for every column.",
        "**The order of columns in an index matters.** An index on member and then date answers \"the loans of this member, newest first\". It hardly helps with \"all loans from Tuesday\".",
        "**Two people, one row.** At PostgreSQL's usual setting, both can read \"free\" at the same moment [[pg_iso]]. A unique rule, or one update that checks and changes, closes that gap.",
        "**Several customers in one table.** The customer's ID is part of every table and comes first in each index. Then one customer's questions stay fast while the others grow."
      ],
      s: "pg_partial pg_iso accounts",
      own: "the tables of one thing you built, and the rule you forgot at first.",
      see: "db#t-keys db#t-indexes db#t-isolation"
    },
    {
      id: "pipeline",
      group: "cloud",
      imp: "less",
      title: "A data pipeline: one row, three layers, tests, late data",
      why: "Data pipelines or data architecture are in 5 of our 56 reports and exercises [[accounts a_labelbox]]. SQL or data modeling is in 20% of the 269 postings, and in 39% of those for implementation roles [[postings]]. On Blind, a commenter with a Databricks tag says that its design round asks about data engineering as well [[b_dbx]]. In the question bank of 2026-12-23, a Snowflake sales engineer was asked how to get data into Snowflake, seen only in a search summary [[qb3_snow_se]], and Databricks' prep guide for field engineers asks about pipelines for analytics and for machine learning [[qb3_dbx_prep]]. The machine learning half is in A machine learning system: features, training, serving and drift. At a data company, such as Databricks, Snowflake or Labelbox, treat this topic as more important.",
      what: "Say what one row means. Keep the raw data, clean it in a second step, and build the tables people ask for in a third. Test each load, and make it safe to run again.",
      terms: ["fact-grain", "medallion-architecture", "pipe-idempotency", "airflow-backfill", "join-fan-out"],
      table: {
        head: ["Step", "Decide", "If you skip it"],
        rows: [
          ["1. One row (the grain)", "\"One row is one payment\"", "Sums count things twice"],
          ["2. Raw layer", "Keep it as it came, with date and source", "You can't repair last month"],
          ["3. Clean layer", "Types, time zones, one row for each ID", "Each report cleans in its own way"],
          ["4. Ready layer", "Tables named after the questions", "Everyone writes their own sums"],
          ["5. Tests", "Unique, not empty, known values, total matches the source", "The customer finds the error first"],
          ["6. Run again", "Replace one day as a whole", "A second run doubles the day"]
        ]
      },
      ex: {
        label: "Worked scenario: sixty laundromats, every morning at seven",
        code: "\"We want sales by store, every morning.\"   60 stores x 900 = 54,000 a day\n\nMachines ----(when online)-----+\nCard company --(file, 3 a.m.)--+--> RAW --> CLEAN --> READY --> dashboard\nList of stores --(sheet)-------+     |        |         |\n                                as it came  one row   sales by store\n                                + source    for each  and day\n                                            payment\n\nONE ROW    One payment. Not one wash: a customer can pay for three at once.\nLATE       A machine without network sends up to 3 days later. So build\n           again every day that got new rows since the last run.\nTIME       A day ends at midnight in the store's own time zone.\nTESTS      Payment ID is unique. Store exists. Card payments per store =\n           card file, for days that are more than 3 days old, both cut\n           at the hour when the card company's day ends. For the last\n           3 days, show the difference and do not stop.\nTEST FAILS Keep the old number of that store, show \"as of Tuesday\",\n           tell someone. The other 59 go on.",
        note: "54,000 rows a day is small. One warehouse and SQL are enough. Saying \"I would not use Spark here\" is a good answer."
      },
      breaks: [
        "**The source changes a column.** The load stops at the test, not at the customer. Raw is saved, so you fix the step and run it again.",
        "**Two reports show different sales.** One counts the day of payment, the other the day of washing. Agree on one definition and put it in the ready layer.",
        "**A join doubles the sales.** One order, two payments: its total appears twice. Bring both sides to the same row first.",
        "**You find an error from March.** Fix the code and build March again from raw."
      ],
      checks: [
        "Tools first: \"Kafka, Spark, Airflow\", before anyone knows the size.",
        "No word on tests.",
        "\"Real time\" for a report that people read at seven in the morning."
      ],
      next: [
        { q: "It is 100 times bigger now. What changes?", a: "5 million rows a day is still fine for one warehouse. I load only what is new and split the big table by day. I look at other tools when the nightly run no longer fits in the night." },
        { q: "How do you know that the numbers are right?", a: "I compare with something I did not build: the card company's own total, per store and day. For complete days, a difference above half a percent holds back that store. The others go on, and the report says so. For the last three days I only show it, because some machines are still offline." },
        { q: "How would you model it?", a: "One table with payments, small tables for store, machine and day. New questions then need a new query, not a new load." },
        { q: "The customer drops files into cloud storage every hour. How do they get into Snowflake?", a: "Four ways in. COPY INTO loads a batch of files with a warehouse you run. Snowpipe loads files as they arrive, without a warehouse of yours, usually within minutes. Snowpipe Streaming writes rows with no files at all. Or a partner tool such as Fivetran does the loading [[qb3_snowload fivetran]]." },
        { q: "When would you pick each?", a: "Hourly files: Snowpipe, or one COPY INTO each hour if they want to steer the cost. Rows that must show up within seconds: Snowpipe Streaming. Data from many apps: a partner tool. If the data already sits in another Snowflake account in the same region, it can be shared, with nothing copied [[qb3_snowshare]]." },
        { q: "The load ran, and nothing came in. Why?", a: "Often the files were loaded before. Snowflake keeps 64 days of load history for each table and does not load the same file twice [[qb3_snowmeta]]. Or the stage points at the wrong folder. The support case The load runs and loads nothing (Snowflake) walks through the checks." }
      ],
      q: "Design a pipeline for our daily sales report.",
      a: "I start at the end: who reads it, when, and what do they do with it? Say the store managers look at seven in the morning. So a nightly run is enough. Next I ask what one row is. I would take one payment, because everything else can be added up from it. Then three layers. The first keeps the data exactly as it came, so I can always start again. The second cleans it: one row for each payment ID, no test entries. The third has the tables people ask for, such as sales by store and day. Between them I run tests: the ID is unique, the store exists, and for complete days the card payments match the card company's file. If a test fails for one store, its old number stays, the report says so, and someone gets a message. Some machines send their data days later, so each night I build again every day that got new rows. And because each run replaces whole days, I can start it twice without doubling anything.",
      short: "I start at the end: if store managers look at seven in the morning, a nightly run is enough. One row is one payment. Three layers: raw data as it came, a clean layer with one row per payment ID, and ready tables such as sales by store and day. Tests run between them, each night rebuilds every day with new rows, and replacing whole days means a second run doubles nothing.",
      points: ["**Start at the end.** Who reads it, when, and what they do with it decides the schedule.", "**One row.** One payment, because everything else can be added up from it.", "**Three layers.** Raw as it came, clean with one row for each payment ID, and ready tables.", "**Tests between layers.** The ID is unique, the store exists, and for complete days card payments match the card company's file.", "**Late data, safe reruns.** Rebuild every day that got new rows, replacing whole days, so nothing doubles."],
      basis: "sample",
      deep: [
        "**Names you will hear.** Databricks calls the three layers bronze, silver and gold. Together they are the medallion architecture [[medallion]].",
        "**One row first.** Kimball: the grain must be declared before choosing dimensions or facts, and it is \"a binding contract on the design\" [[kimball]].",
        "**Tests that come with dbt.** `unique`, `not_null`, `accepted_values` and `relationships` [[dbt_tests]]. Add one of your own: today's row count compared with the last 14 days.",
        "**Safe to run again.** Airflow's advice: no plain insert in a task that may run twice, and read a fixed slice of data and not \"the latest\" [[airflow]].",
        "**Fill in the past.** Give the job a date as its input. Then 90 old days are 90 runs of the same code.",
        "**Two dates for each row.** When it happened and when it arrived. Without the second one you can't explain why Tuesday's number changed on Friday."
      ],
      s: "kimball medallion dbt_tests airflow qb3_snowload",
      own: "a pipeline you built: one row, the layers, and the test that caught something.",
      see: "design#t-mlsystem dataeng#t-lakehouse"
    },
    {
      id: "debug",
      group: "cloud",
      imp: "more",
      title: "Find the fault in a design: who, since when, what changed, one record",
      why: "In 8 of our 56 reports and exercises the candidate gets a system that somebody else built, and all 8 are for forward deployed roles, one of them shared with solutions engineers [[accounts]]. One candidate's account of a Cohere interview names a round \"System Design Debugging\" [[gaij_cohere]]. Troubleshooting is in 27% of the 269 postings, and in 57% of those for implementation roles [[postings]].",
      what: "They show you a drawing or a story, and something is wrong. Do not guess. Ask who is affected and since when, follow one record through the system, and split the path in half.",
      terms: ["request-id", "trace", "golden-signals", "root-cause"],
      table: {
        head: ["Ask", "One answer points here", "The other answer points here"],
        rows: [
          ["Everyone, or some?", "Everyone: a shared part, a release", "Some: their data, settings or rights"],
          ["Always, or now and then?", "Always: a setting, a key, a bad record", "Now and then: load, timing, one bad server"],
          ["Since when?", "A clear time: what changed then?", "Slowly: growth, a full disk, a missing index"],
          ["Slow, or wrong?", "Slow: which step takes the time?", "Wrong: what is the last step where it is still right?"]
        ]
      },
      more: [
        "**More than one fault.** Some rounds hand you a system with several problems in it. List them all first, one line each. Then sort them by damage: money, privacy and lost data come before slow and ugly. Repair the pattern and not only the one case, and add the test that would have caught it.",
        "What you tell the customer during an outage is in the guide on incidents. It is on this site under the role Cloud support engineer."
      ],
      ex: {
        label: "Worked scenario: one store misses orders since Tuesday",
        code: "Shop --webhook--> Receiver --> Queue --> Worker --> Database --> Report\n\nWHO        One store of 38. So no shared part is down. Look for what is\n           different about this store.\nSINCE      Tuesday, about 14:00. Orders from before are there.\nCHANGED    Our side: nothing. Their side: \"We started to sell gift cards.\"\n           The missing orders all contain a gift card.\n\nFOLLOW ONE ORDER, number 88213\n  Receiver log     200, Tuesday 14:06            arrived\n  Queue            empty                         was taken\n  Database         no row                        lost in between\n  Dead letters     412 messages                  FOUND\n  Error            \"currency is empty\"\n\nNOW        Ask the store: are gift cards always in its own currency?\n           If yes, accept the empty field with that currency.\n           Run the 412 again. Count: 412 orders appear. Tell the store.\nFOR GOOD   Alert on the first dead letter, not on day three.\n           Keep dead letters for 14 days. On Amazon SQS the usual time\n           is 4 days, and then they are gone.",
        note: "The missing alert is the real fault. An empty field happens. That 412 messages waited for three days and nobody knew is the design error. How long a queue keeps a message is a setting, so look it up [[sqs_msg]]."
      },
      breaks: [
        "**You can't see their system.** Ask for one example: ID, time, what they expected. One example beats ten opinions.",
        "**The logs say nothing.** That is a finding. Add the ID to the log, and reproduce it with a test order.",
        "**It is only slow.** Take the time of each step for one request. The longest step is your work, not the one you know best.",
        "**It went away on its own.** Say so, and keep looking for what changed. Otherwise it comes back at night."
      ],
      checks: [
        "\"Restart it\" as the first idea, before you saved the logs.",
        "Changing three things at once.",
        "Naming a cause before the first question.",
        "Stopping at the fix, without asking why nobody noticed."
      ],
      next: [
        { q: "What would you watch in this system?", a: "How long it takes, how much comes in, how many errors, and how full it is. Here also: the age of the oldest message, dead letters, and orders per store against last week." },
        { q: "The average is fine, but customers complain.", a: "Then I look at the slowest one percent, and I split it by customer. An average hides one customer who has a bad day." },
        { q: "How do you follow one request?", a: "It gets an ID at the front door. Every part writes that ID in its log and passes it on." },
        { q: "One service does not pass the ID on. Now?", a: "The trail stops there, so I join on what I have: the time, the customer and the order number. Then I fix that service first, because the next fault will cross it too." },
        { q: "You found the step that failed. How do you confirm the cause?", a: "I make it fail again on purpose, with the same input on a test copy, and then show that the fix makes it pass. A cause I can't reproduce is still a guess, and I say so." }
      ],
      q: "A customer says that some orders are missing. Walk me through it.",
      a: "I ask three things first. Is it all orders or some? Since when? And can you give me one order number? Say it is one store, since Tuesday afternoon. That already tells me that no shared part is down. Then I follow that one order through the system. Did it arrive? Yes, the receiver answered with 200. Is it still waiting in the queue? No. Is it in the database? No. So it was lost between those two. I look at the messages that failed, and there it is, with 411 others: the currency field is empty. On Tuesday the store started to sell gift cards. Now I do two things. I repair it today: I ask the store which currency is right, accept these orders, run them again, count them, and tell the store. And I ask why nobody noticed for three days. So I add an alert on the first failed message, and a nightly comparison of orders per store. That second part is the one I would show to my own team.",
      short: "I ask three things: all orders or some, since when, and one order number. Say it is one store since Tuesday, so no shared part is down. I follow that order: it arrived, left the queue, and never reached the database, and the failed messages show 411 more with an empty currency field. I repair them today, then add an alert on the first failed message and a nightly comparison of orders per store.",
      points: ["**Three questions.** All orders or some, since when, and one order number.", "**Narrow it down.** One store since Tuesday means that no shared part is down.", "**Follow one record.** It arrived and left the queue, but is not in the database: lost in between.", "**Repair today.** Ask the store for the right currency, run the orders again, count them, and tell the store.", "**Fix the gap.** An alert on the first failed message, and a nightly comparison of orders per store."],
      basis: "sample",
      deep: [
        "**Four numbers for any service.** Google calls them the golden signals: latency, traffic, errors and saturation, which means how full the service is [[sre_monitor]].",
        "**Alert on what the user feels.** \"Checkout fails\" is a symptom. \"Disk at 80%\" is a possible cause. Google separates the two [[sre_monitor]]. Wake people for the first. Put the second on a list, unless the disk will be full within hours.",
        "**A trace** is the path of one request through all parts, with the time of each step [[otel]].",
        "**Half and half.** With eight steps, checking the middle first finds the fault in three looks and not in eight.",
        "**Google's order.** Its book on running services suggests: take the report, sort by how bad it is, examine, guess, test, repair. First stop the damage, and only then look for the cause [[sre_trouble]].",
        "**Averages lie.** 99 requests at 100 milliseconds and one at 10 seconds give an average of about 200. It looks fine, and one in a hundred waits ten seconds.",
        "**Agents too.** For an AI agent, log each step, each tool call and why it stopped. One post about a Google interview, perhaps second-hand, names agents that get stuck or run in circles as a topic [[b_google2]]."
      ],
      s: "accounts sre_monitor sre_trouble otel",
      own: "a fault you found: the first clue, the wrong idea you dropped, and what you changed after.",
      see: "se#t-unfamiliar web#t-api-slow web#t-web-perf web#t-xray incident#t-inc-lead"
    },
    {
      id: "production",
      group: "cloud",
      imp: "more",
      title: "From a demo to real use: what is still missing?",
      why: "Four of our 16 employer exercises ask what real use would need or what you would improve, and in four more the candidate's own text has a part about it [[accounts]]. Diagrid grades \"Future production considerations (scalability, resiliency, security, etc.)\" [[diagrid]]. A prep site's guide to the Google forward deployed interview lists how you would plug a foundation model into a customer's production pipeline [[qb3_aced_gfde]].",
      what: "After an exercise they ask what it would need before real people use it. Have a fixed list in your head: rights, keys, repeats, tests, an alarm, limits, a way back, the next customer. Then name the two or three that matter most here.",
      terms: ["secrets-manager", "eval-set", "rate-limit", "on-call"],
      table: {
        head: ["Ask yourself", "In the demo", "Before real use"],
        rows: [
          ["Who may see and do what?", "One test account", "Sign-in, roles, and a check on the server each time"],
          ["Where are the keys?", "In a file on my laptop", "In a secret store. One key for each customer, changed on a date"],
          ["What if a step runs twice, or stops halfway?", "I start again by hand", "A key for each record, retries, and a list of the ones that failed"],
          ["How do we know that it is right?", "I looked at it", "A test set, and a comparison with the source every night"],
          ["Who finds out when it breaks?", "I see it on my screen", "An alert that reaches a named person, and a page that says what to do"],
          ["How much, and what does it cost?", "Ten records", "Their real numbers, the rate limits, a monthly budget with an alert"],
          ["How do we go back?", "Delete it and start again", "A switch, the old way kept open, a backup that someone has restored once"],
          ["What about the next customer?", "Names in the code", "Names and rules in settings"]
        ]
      },
      more: [
        "Do not read out the whole list. Two items with a reason sound like experience. Eight items without one sound like a checklist."
      ],
      ex: {
        label: "Worked scenario: the zoo's medicine plan",
        code: "You built it in four hours. An assistant reads the vet's notes and fills in\nthe medicine plan for the keepers. It worked with 12 animals.\n\nWHAT CAN HURT MOST?   A wrong dose. So these come first:\n1  A vet signs in and approves each plan. Without a yes, no keeper sees it.\n2  The highest dose for each animal is a rule in code, not in the prompt.\n3  A test set: 80 old notes with the plan that the vets wrote.\n\nWHAT CAN GET LOST?\n4  The service is down at 6:00: the vet confirms yesterday's plan, or writes\n   today's by hand. No old plan without a yes.\n5  An alert goes to the vet on duty and to a named person who can fix it.\n\nWHAT WE NEED FOR 900 ANIMALS\n6  Sign-in for all keepers, with the zoo's accounts. They can only read.\n7  The key for the AI service moves from my laptop to a secret store.\n\nNOT YET   A second region. A nicer page. A way to change the plan by voice.",
        note: "Sort by damage. The \"not yet\" list is part of the answer, because it shows that you can leave things out."
      },
      breaks: [
        "**You list everything, and nothing is first.** Ask yourself what would hurt a person, lose money or lose data. That comes first.",
        "**The demo becomes the product by accident.** People start to use it on Monday. Write \"test only\" on the page, and agree on what has to be done before the first real user.",
        "**The bill surprises them.** One loop over all records can call a paid service a million times. Set a limit for each day and an alert at half of it."
      ],
      checks: [
        "\"I would make it scalable and secure\", with no example.",
        "Kubernetes and a second region for 14 users.",
        "\"It is ready.\" An exercise of four hours never is.",
        "A list without an order."
      ],
      next: [
        { q: "You have two weeks before the pilot. What do you do first?", a: "The approval by a vet and the dose limits, because a mistake there can hurt an animal. Then the test set. The nicer page waits." },
        { q: "How do you know when it is good enough?", a: "We write it down before we start: 78 of 80 old notes right, and the other two never wrong in the animal, the medicine or the dose. Then two weeks in which the vets change less than one plan in ten." },
        { q: "What would you do with one more day?", a: "I would run the 80 old notes. I showed you 12 that work, and I want to see the ones that do not." },
        { q: "Their nightly pipeline already runs. Where does the model step go?", a: "As its own step after cleaning and before anyone uses the results, writing to a new column. The old outputs stay. I run it beside the current step, compare a sample, then switch it on for one team, with a setting to switch it off. It gets its own share of the model's rate limit, so it can't block live users." },
        { q: "Some model answers come back empty or in the wrong shape. What happens to the run?", a: "Each answer is checked against a schema. A bad one is tried once more, then written to a side table for review, and the run goes on. The run fails only if the share of bad answers passes a limit we agreed on." },
        { q: "The model provider is down at 2 a.m. Then?", a: "The step waits and retries for a while, then marks those rows as not scored, and the rest of the pipeline finishes. The morning report says how many rows have no score, and a later run fills them in." }
      ],
      q: "This is a demo. What would it need before we can use it for real?",
      a: "I start with what can hurt most. Here that is a wrong dose. So before anything else, a vet signs in and approves each plan, and the highest dose for each animal is a fixed rule in the code, not an instruction to the model. Second, I need proof that it works. You have old notes with plans that your vets wrote. I would take eighty of them, run them, and count what is wrong. Third, what happens when it fails. If the service is down in the morning, the vet on duty gets a message, and confirms yesterday's plan or writes today's by hand. Without that yes, no keeper uses an old plan. Then the normal things for real use: sign-in for all keepers with your own accounts, the key in a safe place and not on my laptop, and a daily limit on what it may cost. What I would not do yet is a second region or a nicer page. My estimate is about two weeks of work for the first three, and I would start with one building of the zoo.",
      short: "First what can hurt most, a wrong dose: a vet approves each plan, and the highest dose for each animal is a fixed rule in code. Then proof: run eighty old notes against the vets' plans, and count what is wrong. If the service is down, the vet on duty gets a message and confirms yesterday's plan or writes today's by hand. Then sign-in, the key in a safe place, and a daily cost limit.",
      points: ["**Worst harm first.** Here a wrong dose, so a vet approves each plan.", "**Rules in code.** The highest dose for each animal is a fixed rule, not an instruction to the model.", "**Proof.** Run eighty old notes with plans the vets wrote, and count what is wrong.", "**When it fails.** The vet on duty gets a message and confirms yesterday's plan or writes today's.", "**The basics.** Sign-in with their own accounts, the key in a safe place, and a daily cost limit."],
      basis: "sample",
      deep: [
        "**Three groups.** What can hurt someone, what can get lost, what the size needs. Most lists of twenty items fall into these three, and the order is already right.",
        "**Every call to another system** gets a longest waiting time, a number of tries and a plan for \"no answer\". This is the gap that reviewers find most easily in a demo.",
        "**Put it in the README.** Many exercises want something handed in, and a part called \"What I would do next\" with three lines and a reason for each is quick to write. Eight of our 56 reports and exercises name a README, a note, a message or a recording [[accounts]].",
        "**Good enough is a number.** Agree on it with the customer before the pilot. Otherwise each new mistake starts the discussion again."
      ],
      s: "diagrid accounts",
      own: "a prototype of yours that real people started to use, and the first thing you had to add.",
      see: "incident#t-pre-launch devops#t-alert devops#t-cisecret"
    },
    {
      id: "golive",
      group: "cloud",
      imp: "more",
      title: "Go live: small steps, a number to watch, a way back, a handover",
      why: "A proof of concept or a pilot is in 53% of the 269 postings. Onboarding or going live is in 19%, but in half of those for implementation roles and in 35% for forward deployed ones [[postings]]. In the reports with a design round it is named only twice [[accounts]]. A design without a launch plan sounds like someone who never launched one.",
      what: "Start with a few users. Agree on the number that says \"go on\" and the one that says \"go back\". Practice going back. Then teach the team that will run it.",
      terms: ["shadow-run", "customer-pilot", "canary-deployment", "rollback", "slo", "runbook", "hypercare"],
      table: {
        head: ["Step", "Who sees it", "Go on when"],
        rows: [
          ["1. In the shadow", "Nobody. You compare with the old way", "You can explain every difference"],
          ["2. Pilot", "One team, two weeks", "The number is reached, no serious error"],
          ["3. A part", "5 to 20% of the users", "Errors are no higher than before"],
          ["4. Everyone", "All, on a quiet day", "The team is ready to answer questions"],
          ["5. Handover", "The customer's own team", "They solved a practice problem without you"]
        ]
      },
      ex: {
        label: "Worked scenario: an app for 320 elevator technicians",
        code: "TODAY     Paper form, typed in the next day. 2 of 10 have an error.\nTARGET    8 of 10 jobs closed on the phone, on the same day\n\nWEEK 1-2  Pilot: 12 technicians in one city. The paper form stays.\n          Day 3: 5 of 12 can't save. They are in basements, no network.\n          Fix: save on the phone, send later.\nWEEK 4    Same 12. 9 of 10 jobs closed on the same day. Go on.\nWEEK 5    Two more cities, 60 people\nWEEK 7    Everyone\n\nGO BACK   One job is lost for good, or more than 2 of 10 are wrong, as on\n          paper today. One switch for each city.\n          The paper form is valid until week 10.\nWATCH     Jobs closed per city and day, phones that did not report since\n          yesterday, calls to the office\nHANDOVER  Five common problems, one page each, tried out by their own team",
        note: "The basement problem hit 5 people and not 130. That is what a pilot is for."
      },
      breaks: [
        "**The pilot is a success because you sat next to them.** Leave for the second week.",
        "**Going back is not possible, because the data changed.** Change the database in three steps: add the new part, fill both parts for some weeks, and remove the old one last.",
        "**Everything is green, and nobody uses it.** Watch use as well: how many people, how often.",
        "**You are the only one who can repair it.** No handover without a page for each common problem, and one practice."
      ],
      checks: [
        "\"Then we go live\", as one line at the end.",
        "A pilot without a number.",
        "A launch on Friday afternoon, when nobody works on Saturday."
      ],
      next: [
        { q: "What stops the launch?", a: "Two or three things we wrote down before: a wrong payment, a leak, or an error rate above the old one. Everything else goes on a list." },
        { q: "On day two the error rate is above the old one. What happens?", a: "We do what we wrote down before: stop the rollout where it is, look at the errors, and roll back if we can't explain them within the hour we agreed on. Nobody has to argue about it on the day." },
        { q: "How do you go back, if you must?", a: "The way we tested before the launch: the old path stays ready, a setting sends traffic back to it, and records written in the new system meanwhile are copied back or replayed. A way back that nobody tried is only a hope." },
        { q: "The customer wants everyone on day one.", a: "I ask what the date is for. Then I offer the date for one part: the biggest site on that day, the rest two weeks later." },
        { q: "What is in the handover?", a: "What it does, who to call, the five common problems with the steps, how to switch it off, and how to see that it works." }
      ],
      q: "How would you launch this?",
      a: "Not for everybody at once. I start with one team that wants it, about ten people, for two weeks. Before that we agree on one number that says it works, for example eight of ten jobs closed on the same day. We also agree on what would make us stop. The old way stays open during that time. After the pilot I fix what we learned, then go to a larger group, then to all. At each step I compare errors and use with the step before. I can switch it off for one group in a minute, and I have tried that before. What do I watch? The number we agreed on, the errors, and how many people really use it, because a system can be healthy and empty. At the end, I hand it over. Their team gets one page for each of the common problems, and they solve one without me. If they can do that, we are done.",
      short: "Not for everybody at once. I start with one team, about ten people, for two weeks, with one number agreed before, such as eight of ten jobs closed the same day, and what would make us stop. The old way stays open, and I can switch the new one off for one group in a minute. Then a larger group, then all, and I hand over when their team solves a common problem without me.",
      points: ["**Small pilot.** One team that wants it, about ten people, for two weeks.", "**Agreed numbers.** One number that says it works, and what would make us stop.", "**A way back.** The old way stays open, and switching the new one off for one group takes a minute.", "**Watch use too.** The agreed number, the errors, and how many people really use it.", "**Handover.** One page for each common problem, and their team solves one without me."],
      basis: "sample",
      deep: [
        "**Canary.** Google defines it as a partial and time-limited release of a change, plus a judgment. If 5% of the users get a version that fails 20% of the time, only 1% of all requests fail [[sre_canary]]. So compare the new group with the old one. In the total you may not see it.",
        "**Blue/green.** Two equal environments with different versions. You move the traffic over, and back if needed [[bluegreen]].",
        "**Decide on \"back\" before.** AWS tells teams to plan before the change how to return to a known good state [[aws_undo]]. Write down when going back is required, and add a name: who decides.",
        "**A runbook** is a written process for one result, with the steps in order [[runbook]].",
        "**Target or contract?** An SLO is your own target. An SLA is a contract with consequences, for example money back [[sre_slo]]. Promise less than you measure.",
        "**How many people in a pilot?** A problem that hits 1 in 10 shows up among 12 people with a chance of 72%, and among 30 with 96%."
      ],
      s: "sre_canary aws_undo runbook",
      own: "something you launched: who saw it first, what you watched, and what you fixed.",
      see: "se#t-pilot incident#t-pre-launch incident#t-pre-docs devops#t-rollout"
    },
    {
      id: "productize",
      group: "cloud",
      imp: "more",
      title: "One customer or many: settings, not a copy of the code",
      why: "It rests on what two employers print. Cassi wants you to \"tell a one-off from a missing platform feature\", and Coframe wants to know how the design would work for other customers [[cassi coframe]]. No candidate report names it, but of most reports we can read only the first part [[accounts]]. It is also a good point to raise yourself in the last five minutes.",
      what: "The first customer gets a working solution. Before the third one, put the differences in settings. Otherwise you own a different product for each customer.",
      terms: ["feature-flag", "tenant", "api-versioning"],
      table: {
        head: ["What is different", "Where it goes", "Example"],
        rows: [
          ["Names of fields", "A map for each customer", "`tel` and `phone_1` both become `phone`"],
          ["Numbers and rules", "A setting with a default", "Remind after 3 days, or after 7"],
          ["One extra step", "A hook at a fixed place", "\"After import, call this address\""],
          ["A different process", "Say no, or make it its own project", "\"Our orders have no customer\""]
        ]
      },
      ex: {
        label: "Worked scenario: the third flower wholesaler",
        code: "Customer 1   built in three weeks. Field names are in the code.\nCustomer 2   \"nearly the same\": a copy of the code, 40 lines changed\nCustomer 3   signs next month. Sales has eight more in talks.\n\nSTOP. List what is different between 1, 2 and 3:\n   9   field names                   --> a map\n   3   rules (cutoff time, units)    --> settings\n   1   file instead of an API        --> a second way in, same steps after it\n   1   approval by the owner         --> a hook\n\nPLAN   Two weeks: one code base, three settings files.\n       Customers 1 and 2 move over, one after the other.\n       Customer 3 takes three days, not three weeks.",
        note: "Customer 2 looked cheap: a copy and 40 lines. The bill comes later. With eleven copies, each fix is made, tested and released eleven times."
      },
      breaks: [
        "**Too many settings.** After 60 of them, nobody knows which ones work together. Give each a default, a check and an owner.",
        "**A fix for one customer breaks another.** Keep one test file for each customer and run them all.",
        "**You make it general too early.** With one customer you are guessing. Write it simply, and keep the field names in one place."
      ],
      checks: [
        "\"If customer is X\" in the middle of the code.",
        "A platform for a thousand customers when you have one.",
        "Promising a special version to win a deal, without asking the product team."
      ],
      next: [
        { q: "A big customer pays for a special feature.", a: "I ask if two others would use it. If yes, it goes into the product. If not, it becomes a hook outside, with its own price and owner." },
        { q: "How do you add customer 20 quickly?", a: "A checklist, a test with their own sample file, and a report of the fields that did not match. The goal is that a colleague can do it without me." },
        { q: "Customer 20 has a field you have never seen. Code or setting?", a: "A setting, if the product already knows that kind of field and only the name or the place differs. Code, if it needs new behavior. Then I ask whether others will need it too, before it goes into the product." },
        { q: "Ten customers later, the settings are a mess. What now?", a: "I look for settings that every customer sets the same way and make them the default, and for settings nobody uses and remove them. Each setting that stays gets an owner and a test." }
      ],
      q: "How would this work for the next ten customers?",
      a: "For the first one I would build it simply, but I would keep everything that belongs to that customer in one place: the field names, the rules, the addresses. With the second and third, I list what is really different. Usually most of it is names and numbers. Those become settings, with a default and a check. If a customer needs one extra step, I give them a fixed place where it can be added, and the core stays the same. If the whole process is different, I say so. Then it is another product, not a setting. What I avoid is a copy of the code for each customer, because then every fix has to be made ten times. I would also keep one sample file from each customer and test all of them before every release. The number I watch is how many days a new customer takes. If it goes from fifteen to three, the work was worth it.",
      short: "For the first customer I build simply, but keep everything that belongs to them in one place: field names, rules, addresses. With the second and third, I list what really differs, usually names and numbers, and those become settings with a default and a check. One extra step gets a fixed place, and a different process is another product. I avoid a copy of the code for each customer.",
      points: ["**One place.** Keep the first customer's field names, rules and addresses together.", "**Settings.** Names and numbers that differ become settings, each with a default and a check.", "**A fixed hook.** One extra step goes in at a fixed place, and the core stays the same.", "**No copies.** A copy of the code for each customer means every fix is made ten times.", "**Test and measure.** Test each customer's sample file before every release, and watch how many days a new customer takes."],
      basis: "sample",
      deep: [
        "**When to do it.** Many teams wait for the third case. With one you can't tell what is special, and with ten it is too late to change cheaply. This is a rule of thumb, not a law.",
        "**The cost of copies.** Ten copies and one security fix are ten changes, ten tests and ten releases.",
        "**Settings are data.** Keep versions of them, so that you can see who changed what on Tuesday, and go back.",
        "**Tenants.** All customers in one system also means that their data must stay apart. See the topic \"Many customers, one product\" in this guide."
      ],
      s: "cassi coframe",
      own: "something you built once and then again for someone else, and what you changed.",
      see: "se#t-fit"
    },
    {
      id: "defense",
      group: "show",
      imp: "more",
      title: "Present and defend: the debrief and the mock customer call",
      why: "A presentation or a defense is in 12 of our 56 reports and exercises. Demos or presentations are in 54% of the 269 postings [[accounts postings]].",
      what: "You show a design or a take-home, and they question it. Start with the recommendation, show one real case, name two options you rejected, and answer \"why\" in two sentences.",
      terms: ["take-home", "mock-discovery", "trade-off"],
      table: {
        head: ["Format", "Who listens", "What they want to hear"],
        rows: [
          ["Debrief: you explain for 20 to 25 minutes, then questions", "Engineers", "What, why, what broke, what you would improve"],
          ["Mock customer call, 45 minutes", "Someone plays the CTO, someone the product lead", "Their problem, a short demo, answers for both"],
          ["Demo of an agent, 20 to 30 minutes", "Engineers and sales", "It works, it fails well, and what it is worth"],
          ["Panel, 60 to 90 minutes", "Several people with different jobs", "One story, at the right depth for each"]
        ]
      },
      more: [
        "The lengths in the table are from Algolia (debrief and call), Diagrid (demo) and GitLab (panel) [[algolianext diagrid gitlabpanel gitlabcand]]. Who listens to a debrief or a demo is our guess. Ask about your own round.",
        "**What you hand in counts too.** 8 of 56 name a README, a note, a message to the customer or a recording [[accounts]]. One page is enough: what it does, how to start it in three commands, two choices with the reason, how you checked it, what is missing, and where an AI tool helped."
      ],
      ex: {
        label: "Worked scenario: twenty minutes, planned",
        code: " 0 to  2   Their problem in their words, and the number that should move\n 2 to  4   \"I recommend X, because Y. It costs Z.\"\n 4 to 12   One real case from start to end. Then one that goes wrong.\n12 to 16   Two choices: what I took, what I did not take, and why\n16 to 18   What is missing, and what I would do in the next two weeks\n18 to 20   \"I suggest this next step. What worries you most?\"\n\nONE DESIGN, THREE LISTENERS\n  Engineer         \"Each order has a key, so a repeat does nothing.\"\n  Head of finance  \"Nobody is charged twice, even if the line drops.\"\n  Shift manager    \"If the light is red, press this. Nothing is lost.\"\n\nBEFORE   Say it out loud twice, with a clock. Take screenshots of the demo.",
        note: "Ask at the start: \"Should I speak to you as colleagues or as the customer?\" One candidate for OpenAI was told one thing and then asked for the other [[accounts]]."
      },
      breaks: [
        "**The demo fails.** \"Here is the same step from this morning.\" Show the screenshot, go on, and explain it at the end.",
        "**A question you can't answer.** \"I don't know. I would check X. My guess is Y, because Z.\" Then stop.",
        "**They attack a choice.** Say what is right about their point first. Then your reason. Then what would change your mind.",
        "**You run late.** Decide before which part you drop. Never drop the next step."
      ],
      checks: [
        "Ten minutes about the company and your own path.",
        "A tour through every feature.",
        "\"The AI chose that setting.\"",
        "Defending every choice to the end. Two honest weak points make the rest believable."
      ],
      next: [
        { q: "What would you do with one more week?", a: "The thing that worries me most, not the thing that is most fun. Here: rights for each user, because without them only one team can use it." },
        { q: "Why did you not use X?", a: "X is better when you have many teams. Here there is one, and X needs someone to run it. If a second team joins, I would look at it again." },
        { q: "A second team joins next month. Do you switch to X now?", a: "Not before they arrive. I make the switch easy: keep the part that X would replace behind one interface, and write down what would tell us it is time. If the second team is certain and the date is fixed, I start the move a few weeks before." },
        { q: "What would the move cost?", a: "I count it in days: setting up X, moving the data, running both side by side for a week, and training. Then I compare that with what one more team on the simple version would cost us." },
        { q: "What is the weakest part?", a: "The test. I had only thirty questions. I would ask your team for a hundred real ones before more people use it." }
      ],
      q: "Walk us through what you built.",
      a: "Your support team answers the same forty questions every day, and it takes them three hours. I built an assistant that answers from your own help pages, with a link to each source. I recommend starting with your internal team and not with customers. Let me show you one question from start to end. You see the answer, and here the page it comes from. Now one that it can't answer: it says so, and opens a ticket. Two choices were important. I search by keyword as well as by meaning, because your product codes have to match exactly. And I did not let it change orders, because one wrong change costs more than it saves. What is missing? Rights for each user, and a bigger test: I had only thirty questions. With one more week I would do those two. As a next step, I suggest two weeks with five of your people. What worries you most about this?",
      short: "Your support team answers the same forty questions every day, so I built an assistant that answers from your help pages, links each source, and says when it can't answer. I recommend starting with your internal team, five people for two weeks. Two choices mattered: it searches by keyword as well as meaning, because product codes must match exactly, and it can't change orders. Rights for each user and a bigger test are still missing.",
      points: ["**Recommendation first.** The problem, what I built, and where to start.", "**One real case.** One question from start to end, and one that it can't answer.", "**Two choices.** Keyword and meaning search, and no changes to orders, each with its reason.", "**What is missing.** Rights for each user, and a bigger test than thirty questions.", "**A next step.** Two weeks with five of their people, then ask what worries them most."],
      basis: "sample",
      deep: [
        "**What Algolia says about its debrief.** You explain what you built, the reasons, the problems and trade-offs, and what you would improve. Then they \"challenge some of your choices\" [[algolianext]]. AI tools are welcome, but you must be able to explain every setting [[algolia]].",
        "**What Diagrid grades.** The use of the framework, the possible business value, a clear presentation, the quality of the code and what production would need. Extra credit: showing a failure and the recovery, and talking about trade-offs [[diagrid]].",
        "**Reports of what went wrong.** Too much context before the recommendation (Palantir) [[a_pal2]]. A talk that ran over and was too much about sales for a technical panel, after advice to do it that way (Datadog) [[p_datadog]].",
        "**A report of what went right.** An accepted candidate at Cognition says that the hard part was not the code but \"all the why questions\", in front of people at different levels [[a_cognition]].",
        "**What seemed to count at OpenAI.** One forward deployed candidate thinks that much of it was whether they could explain their decisions and tie them to customer needs [[a_openai2]].",
        "**Speed.** 130 to 150 words a minute is a calm pace. Twenty minutes are about 2,800 words, and less with a demo."
      ],
      s: "algolianext diagrid gitlabpanel a_cognition",
      own: "one project you can present in ten minutes, with two rejected options and one weak point.",
      see: "se#t-present se#t-takehome"
    },
    {
      id: "verify",
      group: "show",
      imp: "more",
      title: "Show that it works: normal, forbidden, twice, broken",
      why: "Two employers that publish their exercises give it a place of its own. WorkOS plans 10 minutes to clarify, 35 to build and 15 to verify [[workos_live]]. It assesses \"the work and reasoning you can demonstrate, not just completion\" [[workos_live]]. Cassi has a part called \"Prove it\", and its scoring rows ask: \"Did you verify what you shipped\" [[cassi]]. No candidate report names it as a topic, so this tag rests on what employers print.",
      what: "\"It works\" is a claim. Show it: the normal case, a case that must be refused, the same thing twice, and one broken part. Then say what you did not test.",
      terms: ["happy-path", "outcome-check", "idempotent", "unit-test"],
      table: {
        head: ["Check", "How", "It proves"],
        rows: [
          ["Normal", "Real-looking data, and compare with the source", "The number is right, not only the page"],
          ["Forbidden", "Sign in as another company or a normal user", "The rule is in the server, not in the button"],
          ["Twice", "Click two times, send the same event again", "No double charge, no double email"],
          ["Broken", "Turn off the other system", "A clear message, and nothing half done"],
          ["Log", "Find your own test in the log", "Someone can explain it next week"],
          ["Not tested", "Say it out loud", "You know the limits of your work"]
        ]
      },
      ex: {
        label: "Worked scenario: the last ten minutes of a live build",
        code: "You built an export of invoices. Only managers of a company may use it.\n\n1  Manager of Birch Co, export    200, 312 rows. The database says 312.\n2  Normal user of Birch Co        403, no file\n3  Manager of Birch Co asks for\n   the export of Oak Ltd          404, and nothing about Oak Ltd in the text\n4  Two clicks                     one file, the same link\n5  Storage switched off           \"Try again later\", no empty file\n6  The log                        who, which company, how many rows, result\n\nSAY    \"Tested: these six, with 312 test invoices. Not tested: more than\n        10,000 rows, and what happens when the sign-in runs out in the\n        middle. I would do the large export first, because the real\n        Birch Co has 90,000 invoices.\"",
        note: "Only ten minutes? Do 1, 3 and the last line. A right number, a closed door, an honest limit."
      },
      breaks: [
        "**A check fails in front of them.** Good. \"This is what the check is for.\" Say what you think it is, fix it if it takes two minutes, or write it down.",
        "**You have no time left.** Stop building ten minutes early. A small thing that is shown beats a large one that is claimed.",
        "**An AI tool wrote the code.** Read it line by line, run the forbidden case yourself, and check that each function it calls really exists."
      ],
      checks: [
        "Only the normal case, with one record.",
        "Hiding the button and calling it security.",
        "Tests written by the same AI in the same minute, as the only proof.",
        "\"It should work.\""
      ],
      next: [
        { q: "An AI tool wrote this part. How do you know that it is right?", a: "I read it until I could explain each line. Then I ran the cases where I know the answer, and the one that must fail. The tool is fast. The responsibility is mine." },
        { q: "What would you automate first?", a: "The forbidden case. It is the one that nobody tries by hand again after a change, and the one that hurts most." },
        { q: "What would that test look like?", a: "Two test customers. Customer A asks for a record of customer B, and must get \"not found\", in the API and in an export. It runs on every change, so it fails before a release, not after." },
        { q: "The tests pass, and you still worry. Why?", a: "Because tests check only what I thought of. So I also watch real use for a week: errors, slow requests and the cases people correct by hand. What I find there becomes the next test." },
        { q: "How does the customer check it?", a: "With their own ten cases, and results they wrote down before. If those pass, they believe it." }
      ],
      q: "How do you know that it works?",
      a: "I tried to break it. First the normal case: with my test data, a manager exports the invoices and gets 312 rows. I counted in the database, and it is also 312. Second, what must not work. A normal user gets a clear \"no\". A manager from another company gets \"not found\", and that check happens on the server and not in the button. Third, I clicked twice, and there is still only one file. Fourth, I switched off the storage. The user sees a message, and nothing is left half done. And I can find all of this in the log, with the person and the time. What have I not tested? Very large exports, and a sign-in that runs out in the middle. I would do the large export first, because the real customer has 90,000 invoices. If I had to give it to you today, I would allow one month at a time, and say so on the page.",
      short: "I tried to break it, starting with the normal case: a manager exports 312 rows, and the database also has 312. What must not work: a normal user gets a clear no, and another company's manager gets \"not found\", checked on the server. Clicking twice still gives one file, and with the storage off, nothing is left half done. I have not tested very large exports, and I would do that first.",
      points: ["**Normal case.** Compare with the source: 312 rows exported, and 312 in the database.", "**Forbidden case.** Another company gets \"not found\", checked on the server, not in the button.", "**Twice.** Clicking two times still gives only one file.", "**Broken part.** Switch off the storage: a clear message, and nothing half done.", "**Say what is untested.** Very large exports and a sign-in that runs out, the large export first."],
      basis: "sample",
      deep: [
        "**403 or 404?** 403 says \"it is there, but not for you\". 404 says nothing. Between two companies, 404 gives away less. The HTTP standard allows it for exactly this reason [[rfc9110]].",
        "**Compare with the source.** \"The page loads\" proves nothing about the number on it. Count on both sides.",
        "**Rules on AI help differ.** WorkOS and Algolia welcome AI tools in their exercises [[workos algolia]]. Others limit them: Anthropic says no in take-homes and in live interviews, unless they tell you otherwise [[anthropicai]]. Ask before you start, and say what you used.",
        "**Clean is not finished.** Ambit warns in its case that clean data is not the same as complete data [[ambit]]. Ask what should be there and is not."
      ],
      s: "workos cassi rfc9110",
      own: "a check of yours that found a real error before anyone else did.",
      see: "se#t-aicoding se#t-coding"
    },
    {
      id: "ownproject",
      group: "show",
      imp: "more",
      title: "Your own project as a design answer",
      why: "Own projects are the subject in 8 of our 42 reports with a design round, and 18 of the 69 reports we read on aced.io mention them [[accounts]]. It is also the one round that you can write in advance.",
      what: "\"Tell me about something you built\" is a design round where you know all the answers. Tell it like a design: the need, one record from start to end, one choice, what broke, one number.",
      terms: ["problem-statement", "starting-value", "trade-off"],
      table: {
        head: ["Part", "One or two sentences", "Often missing"],
        rows: [
          ["The need", "Who had which problem", "A person. Not \"the business\""],
          ["The picture", "Three to five boxes, one record goes through", "Where it starts and where it ends"],
          ["Your part", "\"I built the import and the tests\"", "\"I\", and not only \"we\""],
          ["A choice", "What you took, and what you did not take", "The second option"],
          ["What broke", "One real fault and what you changed", "Almost everybody leaves it out"],
          ["The result", "One number, before and after", "The \"before\""],
          ["Today", "What you would do differently", "A real answer"]
        ]
      },
      ex: {
        label: "Worked scenario: a small project, told well",
        code: "NEED      A food bank had 11 pickup sites. Volunteers typed the stock into\n          11 sheets. The truck left with the wrong boxes twice a week.\n\nPICTURE   11 sheets --> nightly import --> one table --> list for the driver\n\nMY PART   The import and the checks. A colleague made the list.\n\nCHOICE    I kept the sheets. A new app would be cleaner, but the volunteers\n          change every week, and they know sheets.\n\nBROKE     One site renamed a column. For two days its stock was zero.\n          Since then the import stops for that site and writes to me.\n\nRESULT    Wrong boxes went from twice a week to once a month.\n\nTODAY     I would agree on the column names with the sites first.",
        note: "An invented example. Small is fine. A small project with a real fault beats a big one without any."
      },
      breaks: [
        "**\"What exactly did you do?\"** Have one sentence ready with \"I\", and one part that you can explain down to the last line.",
        "**The project is confidential.** Change the names and the exact numbers, and say that you did. Keep the technical part true.",
        "**They change it.** \"Now it is 100 times bigger.\" That is a gift. Say which part breaks first."
      ],
      checks: [
        "A list of tools.",
        "Five minutes about the company before the first box.",
        "Numbers that you can't explain. \"How did you measure that?\" is the next question.",
        "A project without a fault."
      ],
      next: [
        { q: "Why did you not use a standard tool?", a: "We looked at two. The first could not read the old format, and the second cost more than the time it saved. Today I would check again." },
        { q: "What would you do differently?", a: "I would talk to the people who type the data in before I write the import. I learned about the renamed columns in week three. I could have asked in week one." },
        { q: "What did you change after the renamed columns?", a: "The import now checks the file's columns against what it expects before it loads a single row, and stops with a clear message when they differ. A renamed column became a two-minute fix instead of a bad morning." },
        { q: "How did you know the numbers were right after that?", a: "I compared the totals with the source system every day for two weeks, by count and by sum. When they matched, the users stopped checking by hand, and that was the real sign." }
      ],
      q: "Tell me about a system you built.",
      a: "A food bank had eleven pickup sites, and each one kept its stock in its own sheet. Twice a week the truck left with the wrong boxes. I built an import that reads the eleven sheets each night, checks them, and puts them in one table. A colleague made the list for the driver from it. The main choice was to keep the sheets. A proper app would have been cleaner, but the volunteers change every week, and they all know how to use a sheet. What broke? In the third week, one site renamed a column, and for two days its stock looked like zero. Since then, the import stops for that one site and sends me a message. Wrong boxes went from twice a week to about once a month. If I did it again, I would agree on the column names with the sites first. Would you like to see the checks, or how we changed the driver's list?",
      short: "A food bank's eleven sites each kept stock in their own sheet, and twice a week the truck left with the wrong boxes. I built a nightly import that checks the sheets and puts them in one table. I kept the sheets, because the volunteers change every week and all know them. When one site renamed a column, I made the import stop for that site; overall, wrong boxes fell to about once a month.",
      points: ["**The need.** Eleven sheets, and the truck left with the wrong boxes twice a week.", "**My part.** A nightly import that reads, checks and combines the eleven sheets into one table.", "**One choice.** Keep the sheets, because the volunteers change every week and all know them.", "**What broke.** A renamed column made one site's stock look like zero, so the import now stops for that site.", "**One number.** Wrong boxes went from twice a week to about once a month."],
      basis: "sample",
      deep: [
        "**Three lengths.** One minute (the answer above), five minutes with the drawing, and twenty with the details. Practice the first two out loud.",
        "**Five questions they will ask.** Why this way? What if it fails? How did you know that it was right? What was hard with the people? What would you do for 100 times the size?",
        "**Pick two.** One with an AI or data system, and one where another team or a customer said no at first.",
        "**A drawing on paper.** Draw it from memory in two minutes. If you can't, pick another project."
      ],
      s: "accounts",
      own: "your best project in these seven lines, and then said out loud in one minute.",
      see: "se#t-manager se#t-stories se#t-present"
    }
  ]);
})();

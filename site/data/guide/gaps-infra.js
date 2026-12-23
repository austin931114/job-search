// Study guide sections for infrastructure and operations topics that the interview cards of 2026-12-23 found missing from the site
// (the "Missing from the site" lists in career-data/interview-prep/ and the three indexes there). Written 2026-12-23; sources, tags and
// what was left out are in research/49-gaps-infra-2026-12-23.md. Every section is data blocks with the same parts in the same order,
// named by each block's part: short, points, who, followups, trap (one block per trap), then deep (what it is, why the job needs it,
// how it works, a worked example, common mistakes, then more parts with their own tier). Sources are the sources list.
// Tags follow the owner's rule of 2026-12-23: More important when a round of an open application tests it or, with thin evidence,
// when an open posting names it; Less important otherwise; Can skip only with evidence. imp and the "who" block give the tag per role.
window.GUIDE = (window.GUIDE || []).concat([
  {
   "id": "ginf-cloudcost",
   "title": "Cloud and storage cost: allocation, showback and chargeback, shared clusters, and commitments",
   "roles": [
    "analyst",
    "devops",
    "solutions",
    "data-ai"
   ],
   "topics": [
    "aws-core",
    "saas"
   ],
   "imp": {
    "analyst": "more",
    "devops": "more",
    "solutions": "more",
    "data-ai": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#cloudcost",
   "sub": "How to split a cloud bill and explain it: tags and their coverage, a shared Kubernetes cluster, Savings Plans and Reserved Instances, month-end accruals, anomaly alerts, a driver-based forecast, and storage egress. For FinOps analyst, DevOps and storage solutions interviews.",
   "when": "About 15 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "p": "**How would you allocate our cloud bill to products and teams, including a shared Kubernetes cluster and our Savings Plans?** I allocate on amortized cost, so a prepaid commitment lands in the months it covers. Tags and account rules assign most of the bill to an owner, and I report the untagged share as a number and work it down. A shared cluster is split per pod by the larger of request and use, with idle capacity shown or spread by a written rule. Showback reports the result; chargeback also books it. Then I track commitment coverage and utilization, anomalies, and a driver-based forecast."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "The invoice is cash basis: an All Upfront Savings Plan is billed in full in the month you buy it. The amortized view spreads the fee over the hours of the term, so allocate on amortized cost and reconcile to the invoice.",
      "Tag coverage is a number: untagged cost divided by total cost. The FinOps Foundation calls under 10 percent untagged a first goal. A tag added today does not tag yesterday's usage, so old gaps need account rules.",
      "A shared cluster is split hour by hour: each pod pays for the larger of the CPU and memory it reserved and used. Idle capacity is spread or shown on its own line.",
      "Commitments go on the steady base. Coverage is the share of eligible usage the plans cover; utilization is the share of the commitment used. An hour's unused commitment is lost."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Analyst: More important, Acquia Cloud Financial Analyst: the posting is this topic (allocation, commitments, anomaly detection, accruals, a driver-based forecast, cost to serve, CloudZero and Cost Explorer), and the card expects the hiring manager and a case to test it. DevOps: More important, Inovalon Cloud Operations Engineer: the posting names cost efficiency, and the card's technical round expects a question on lowering the AWS bill without hurting reliability. Solutions engineer: More important, Backblaze Solutions Engineer: Backblaze sells B2 on predictable pricing and free egress, at a fraction of what AWS or Google charge, so the storage and egress part is what its rounds will use. The allocation parts are deeper detail for this role. Data and AI: Less important, Twilio names inference cost optimization and Bold Orange and Boomi name Snowflake cost; none names allocation, showback or commitments."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**Showback or chargeback?** Same numbers. Showback reports cost to the owners; chargeback also moves it in the books. The FinOps Foundation says neither is more mature, and chargeback depends on the accounting policy.",
      "**Which Savings Plan fits EKS worker nodes?** A Compute Savings Plan, which follows EC2 usage across family, size and Region and also covers Fargate and Lambda, for up to 66 percent off. An EC2 Instance Savings Plan gives up to 72 percent but fixes one family in one Region.",
      "**How do you close the month before the invoice comes?** Accrue from the daily cost data by owner, then true up when the invoice is issued. Invoices usually arrive 3 to 12 days after month end.",
      "**An anomaly alert fires. Then what?** Read its ranked root causes (service, account, Region, usage type), find the owner, ask what changed, then fix it or mark it expected and update the forecast.",
      "**How would you forecast next year?** Unit cost times volume: cost per customer or per transaction times the growth plan, plus roadmap items such as a new Region or an AI feature, minus savings already planned.",
      "**How do you cut the bill without hurting reliability?** Remove waste first, such as idle resources and oversized requests, then commit to the steady base. Keep the redundancy the service level needs, and watch error rates after each change."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**We will tag everything now, so last quarter gets fixed.** Tags count from the time a resource gets them. A backfill can apply a key's activation to up to 12 past months, but costs from before the tag stay untagged."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Buy a Savings Plan for all of today's usage to get the biggest discount.** Commitments are hourly and unused hours are lost. Commit to the steady floor, in steps, and check utilization after each purchase."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Split the cluster by pod requests.** Requests alone let a pod that bursts above its request ride free. AWS and the OpenCost specification both charge the larger of request and use."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Cost Categories split charges will show up in our CUR export.** Split charge results appear only on the cost categories page, not in Cost Explorer or the Cost and Usage Report, so repeat the split in your own model."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "Cost allocation turns one cloud bill into costs per product, team or customer. The inputs are the provider's line items (on AWS, the Cost and Usage Report, delivered through Data Exports as CUR 2.0 or in the FOCUS format), tags and the account structure, and usage data from shared platforms such as Kubernetes. The outputs are a showback report, chargeback entries in the books, unit costs such as cost per customer, and a forecast. FinOps (cloud financial operations) is the practice around this; the FinOps Foundation's framework lists allocation, anomaly management, forecasting and rate optimization (paying less per unit through commitments) among its capabilities."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "Acquia's Cloud Financial Analyst posting lists allocation, commitments, anomaly detection and optimization; month-end accruals for AWS, GCP and Snowflake; allocating usage-based costs on the first business day of the month; a forecast from usage, customer growth and roadmap drivers; Reserved Instance and Savings Plan reporting; cost to serve by customer; and CloudZero and AWS Cost Explorer by name. Its card expects the hiring manager to probe accruals, allocation and forecasts, and a case such as a cost rise or a shared cluster. Inovalon names cost efficiency. Backblaze sells storage on price and free egress against AWS."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "Get the line items: a CUR 2.0 export (or FOCUS 1.2 with AWS columns) to S3, queried with SQL. Cost Explorer is fine for views, but allocation needs line items.",
      "Pick the cost view: amortized (or net amortized, after discounts) for allocation; the invoice's cash view only to reconcile to the bill.",
      "Assign direct costs with activated cost allocation tags, then with Cost Categories rules for accounts that belong to one owner.",
      "Measure what is left: untagged cost over total cost, every month, with the largest untagged services and accounts named.",
      "Split shared platforms: for EKS and ECS, turn on split cost allocation data, which adds pod or task rows to the CUR priced from the instance's amortized cost. For other shared costs, choose a proportional, fixed or even split and write the rule down.",
      "Publish showback to every owner, and chargeback entries where finance wants them.",
      "Close the month: accrue from the daily data, then true up when the invoice is issued.",
      "Run the loop each month: anomalies, commitment coverage and utilization, unit costs, and the forecast."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, november's $100,000 bill, split across three products and a shared EKS cluster",
     "tier": "more",
     "p": "November 2026, amortized view, $100,000 in all. Tagged directly to a product: Search $28,000, Billing $18,000, Mobile $12,000. The shared EKS cluster: $30,000. Untagged: $12,000. Tag coverage is 88 percent by cost, so 12 percent is untagged, above the FinOps first goal of under 10 percent. The cluster figure includes $7,200 for a 1-year All Upfront Compute Savings Plan bought in September for $87,600, a commitment of $10 an hour for the 8,760 hours of a 365-day year. September's invoice carried all $87,600 and November's carries none of it; the amortized view gives November its 720 hours, $7,200. Split cost allocation data divides the cluster: the search namespace $12,000, billing $6,000, mobile $2,000, shared platform tools such as monitoring and ingress $3,000, and unused node capacity $7,000. The written rule spreads that $10,000 of platform and idle cost by each product's share of the cluster's workload cost: 60, 30 and 10 percent. The untagged $12,000 stays on its own line, with owners to chase, instead of hiding inside every team's total. Unit cost: Billing has 400 paying customers, so its cloud cost to serve is $27,000 / 400 = $67.50 per customer a month, or 22.5 percent of a $300 plan."
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Allocating on the invoice view, so the month a commitment is bought looks terrible and the other months look cheap.",
      "Spreading untagged cost silently into every team, which hides the tagging problem.",
      "Splitting a cluster by requests only, or by node count, so bursting pods ride free.",
      "Reporting Savings Plan utilization without coverage: a plan can be fully used while most eligible usage still pays on-demand rates."
     ]
    },
    {
     "part": "deep",
     "h": "The showback table from the example",
     "tier": "more",
     "table": {
      "head": [
       "Owner",
       "Direct and cluster",
       "Shared and idle",
       "Total"
      ],
      "rows": [
       [
        "Search",
        "$40,000",
        "$6,000",
        "$46,000"
       ],
       [
        "Billing",
        "$24,000",
        "$3,000",
        "$27,000"
       ],
       [
        "Mobile",
        "$14,000",
        "$1,000",
        "$15,000"
       ],
       [
        "Unallocated (untagged)",
        "$12,000",
        "none",
        "$12,000"
       ],
       [
        "Total",
        "$90,000",
        "$10,000",
        "$100,000"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Tags: coverage and how to raise it",
     "tier": "more",
     "ul": [
      "Measure by spend, not by resource count: the FinOps KPI is untagged cost divided by total cost, times 100.",
      "User-defined tag keys must be activated in the management account (or a standalone account). A new key can take up to 24 hours to appear, and keys are case sensitive, so `Product` and `product` are two keys.",
      "A backfill applies a key's activation to the current month and up to 12 earlier months, one request at a time, at most once every 24 hours. It does not add tags to past usage.",
      "Where tags cannot reach, Cost Categories rules can match by account, service, charge type or tag, with Is absent for a missing tag and a default value. A category applies from the start of the current month.",
      "Make the engineers who build resources own the tags: put required tags in the templates and review the largest untagged lines in the monthly cost review."
     ]
    },
    {
     "part": "deep",
     "h": "Shared clusters: requests, use and idle",
     "tier": "more",
     "p": "AWS split cost allocation data works per hour. Each pod or task gets the larger of the CPU and memory it reserved and used, with CPU and memory weighted 9 to 1 (from Fargate's prices), and pays its share of the instance's amortized cost. Capacity no pod used becomes unused cost, given to the pods in proportion but kept apart from their split cost, so you can spread it or show it. It covers EKS, ECS and AWS PCS, GPUs on EKS included; turn it on in Cost Management preferences and include it in the CUR export. The OpenCost specification uses the same rule, max(request, usage), defines idle as cluster asset cost minus workload cost, and spreads shared costs evenly, proportionally or by a custom metric such as bytes of egress. CloudZero counts an instance as fully used when its pods used or requested 75 percent or more of it on average; the rest goes to an Idle bucket."
    },
    {
     "part": "deep",
     "h": "Commitments: Savings Plans and Reserved Instances",
     "tier": "more",
     "table": {
      "head": [
       "Type",
       "Discount up to",
       "What it covers",
       "Term"
      ],
      "rows": [
       [
        "Compute Savings Plan",
        "66%",
        "EC2 of any family, size, Region, OS or tenancy, plus Fargate and Lambda",
        "1 or 3 years"
       ],
       [
        "EC2 Instance Savings Plan",
        "72%",
        "One instance family in one Region",
        "1 or 3 years"
       ],
       [
        "Database Savings Plan",
        "35%",
        "Aurora, RDS, DynamoDB, ElastiCache, DocumentDB, Neptune, OpenSearch and others",
        "1 year, no upfront (as of December 2026)"
       ],
       [
        "Standard Reserved Instance",
        "Larger than Convertible",
        "One instance setup; can be modified and sold on the RI Marketplace, not exchanged",
        "1 or 3 years"
       ],
       [
        "Convertible Reserved Instance",
        "Smaller",
        "Can be exchanged for another family, type, platform, scope or tenancy; cannot be sold",
        "1 or 3 years"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Commitments: how much to buy",
     "tier": "more",
     "ul": [
      "Coverage = on-demand equivalent of covered usage / (that + eligible usage billed on demand). AWS's example: 9 of 10 identical instances covered is 90 percent.",
      "Utilization = used commitment / total commitment x 100. Each hour's commitment can be used only in that hour.",
      "Order of use: Reserved Instances first, then EC2 Instance Savings Plans, then Compute Savings Plans; the owner account first, then other accounts if sharing is on.",
      "Commit to the steady floor of usage, in purchases spread over the year, and prefer commitments that break even within 9 months (FinOps Foundation). Start from AWS's recommendations, which use past usage and the plans you already own.",
      "Savings Plans do not apply to Spot or to usage Reserved Instances already cover, cannot be cancelled, and their terms cannot change after purchase.",
      "Effective savings rate = 1 - (actual spend with discounts / the same usage at on-demand rates): coverage and discount depth in one number."
     ]
    },
    {
     "part": "deep",
     "h": "Month-end accruals",
     "tier": "more",
     "p": "AWS invoices monthly and issues the invoice when the period closes; until then the bill shows Pending with estimated charges. Billing data is cash basis, so one-time fees such as an All Upfront Reserved Instance are charged at once. The FinOps Foundation says invoices arrive 3 to 12 days after month end in most cases, so the close uses estimates that are later reconciled with journal entries. A routine that fits a first-business-day allocation: take month-to-date amortized cost by owner from the CUR, book it as the accrual, and when the invoice is issued compare by service and account and book the difference. Track the percent variance of estimates against actuals; it is one of the FinOps KPIs."
    },
    {
     "part": "deep",
     "h": "Anomalies: what to do with an alert",
     "tier": "more",
     "ul": [
      "AWS Cost Anomaly Detection runs machine learning on net unblended cost about three times a day and can take up to 24 hours to detect an anomaly. A new service needs 10 days of history.",
      "Each anomaly lists root causes ranked by dollar impact: service, account, Region and usage type. Start there.",
      "Find the owner through the account, tags or cost category, and ask what changed: a release, a test left running, more traffic, a new customer.",
      "Fix it (stop, scale down, roll back), or mark it expected and change the forecast and the budget.",
      "Record the cause and the cost avoided. The FinOps KPIs are time to detect, notify and resolve, and cost avoided.",
      "AWS Budgets is the other alarm: actual and forecasted alerts, updated up to three times a day, with optional budget actions such as applying an IAM policy."
     ]
    },
    {
     "part": "deep",
     "h": "A forecast from drivers, and unit cost",
     "tier": "more",
     "p": "Cost Explorer forecasts up to 18 months from history alone. The FinOps Foundation's most mature forecasting combines rolling, trend-based and driver-based methods. A driver-based forecast multiplies unit cost by volume: cost per thousand searches times the search volume the sales plan implies, plus roadmap items such as a new Region or an AI feature, minus commitments and savings already planned. Forecast accuracy is (forecast - actual) / forecast, and each company sets its own acceptable variance. Unit cost is spend divided by a business metric: CloudZero computes it from a metric you send as a telemetry stream, and the FinOps Foundation lists cost per tenant, cost per transaction and cost to serve, moving from direct costs to fully loaded costs as a practice matures."
    },
    {
     "part": "deep",
     "h": "Storage and egress: B2 against S3",
     "tier": "more",
     "p": "A storage bill has three parts: data stored, requests, and data transfer out to the internet (egress). Take 20 TB stored and 50 TB downloaded in a month. Backblaze B2 charges $6.95 per TB a month, so $139, and downloads are free up to three times the average data stored, so all 50 TB are free. S3 Standard in US East (N. Virginia) costs $0.023 per GB-month for the first 50 TB, so $460, and internet transfer out costs $0.09 per GB for the first 10 TB and $0.085 for the next 40 TB after 100 GB free each month (AWS tiers count 1 TB as 1,024 GB): about $4,290. That is about $4,750 against $139, before requests (prices as of December 2026). Compare whole paths: transfer from S3 to CloudFront is free, but CloudFront then charges for its own transfer out after 1 TB a month free; B2 egress is free through partners such as Cloudflare and Fastly. AWS waives transfer-out charges for customers who move their data off AWS, on request through Support. Cloud, data centers and chips works out a B2 bill on its own."
    },
    {
     "part": "deep",
     "h": "Tools by name",
     "tier": "less",
     "table": {
      "head": [
       "Tool",
       "What it gives you",
       "Watch for"
      ],
      "rows": [
       [
        "AWS Cost Explorer",
        "Views by service, account and tag; 13 months of history; an 18-month forecast",
        "Refreshes at least once every 24 hours; the API costs $0.01 per paginated request"
       ],
       [
        "Data Exports: CUR 2.0 and FOCUS 1.2",
        "Line items delivered to S3, with the columns you choose",
        "The source of record for allocation models"
       ],
       [
        "Cost Categories",
        "Rules that map accounts, tags and services to owners, and split charges",
        "Splits show only on the categories page"
       ],
       [
        "CloudZero",
        "Named in the Acquia posting: allocation written in CostFormation, unit costs from telemetry",
        "Its default Real Cost is discounted amortized cost without unused commitments, tax and support"
       ],
       [
        "OpenCost and IBM Kubecost",
        "Kubernetes cost by namespace, workload and label; OpenCost is a CNCF incubating project, Kubecost is now an IBM product",
        "Ask how each treats requests, use, idle and shared cost"
       ],
       [
        "FOCUS 1.5",
        "The FinOps Foundation's common billing data format, ratified on December 3, 2026, adding AI model billing and an allocated service column",
        "AWS exports FOCUS 1.2 as of December 2026"
       ]
      ]
     }
    }
   ],
   "sources": [
    {
     "title": "AWS Cost Explorer: advanced options (cost types such as unblended, amortized and net amortized)",
     "url": "https://docs.aws.amazon.com/cost-management/latest/userguide/ce-advanced.html",
     "why": "Cost views; upfront fees as a spike unless amortized. Read 2026-12-23."
    },
    {
     "title": "AWS Billing: understanding your bill",
     "url": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/invoice.html",
     "why": "Cash basis billing, Pending and Issued invoices, an upfront plan billed in the month bought. Read 2026-12-23."
    },
    {
     "title": "AWS Billing: activating user-defined cost allocation tags",
     "url": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/activating-tags.html",
     "why": "Management account activation, 24 hours, case-sensitive keys. Read 2026-12-23."
    },
    {
     "title": "AWS Billing: managing cost categories",
     "url": "https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/manage-cost-categories.html",
     "why": "Rule types, Is absent, default value, effective from the start of the month. Read 2026-12-23."
    },
    {
     "title": "AWS Data Exports: understanding split cost allocation data",
     "url": "https://docs.aws.amazon.com/cur/latest/userguide/split-cost-allocation-data.html",
     "why": "EKS, ECS and PCS pod costs from amortized instance cost; how to turn it on. Read 2026-12-23."
    },
    {
     "title": "Savings Plans types",
     "url": "https://docs.aws.amazon.com/savingsplans/latest/userguide/plan-types.html",
     "why": "Compute, EC2 Instance, Database and SageMaker AI plans and their discounts. Read 2026-12-23."
    },
    {
     "title": "How Savings Plans apply to your AWS usage",
     "url": "https://docs.aws.amazon.com/savingsplans/latest/userguide/sp-applying.html",
     "why": "Order of application, sharing, hourly commitment not carried over. Read 2026-12-23."
    },
    {
     "title": "FinOps Foundation KPI: percentage of costs associated with untagged cloud resources",
     "url": "https://www.finops.org/wg/percentage-of-costs-associated-with-untagged-csp-cloud-resources/",
     "why": "Untagged cost KPI and the under 10 percent first goal (page updated 2026-03-17). Read 2026-12-23."
    },
    {
     "title": "FinOps Framework: Invoicing and Chargeback",
     "url": "https://www.finops.org/framework/capabilities/invoicing-chargeback/",
     "why": "Showback and chargeback, invoice timing of 3 to 12 days, estimates and journal entries. Read 2026-12-23."
    },
    {
     "title": "FinOps Framework: Rate Optimization",
     "url": "https://www.finops.org/framework/capabilities/rate-optimization/",
     "why": "Commitment utilization, 9-month break-even, effective savings rate. Read 2026-12-23."
    },
    {
     "title": "OpenCost specification",
     "url": "https://www.opencost.io/docs/specification",
     "why": "max(request, usage), idle cost, ways to spread shared cost. Read 2026-12-23."
    },
    {
     "title": "Backblaze B2 cloud storage pricing",
     "url": "https://www.backblaze.com/cloud-storage/pricing",
     "why": "$6.95 per TB a month, egress free up to three times data stored, CDN partners. Read 2026-12-23."
    }
   ]
  },
  {
   "id": "ginf-distsql",
   "title": "Distributed SQL internals: shards, Raft, distributed plans and clocks",
   "roles": [
    "support",
    "data-ai"
   ],
   "topics": [
    "databases",
    "sql"
   ],
   "imp": {
    "support": "more",
    "data-ai": "less"
   },
   "order": 75,
   "from": "research/49-gaps-infra-2026-12-23.md#distsql",
   "sub": "How YugabyteDB and SingleStore split a table over many servers, keep the copies in step, plan a query across nodes and depend on clocks, for the Yugabyte and SingleStore support engineer interviews.",
   "when": "About 15 minutes",
   "blocks": [
    {
     "part": "short",
     "h": "Short answer",
     "tier": "more",
     "p": "**How does a distributed SQL database store a table, keep the copies in step, and run a query across servers?** A distributed SQL database splits each table into pieces, called tablets in YugabyteDB and partitions in SingleStore, by hashing or ordering a key, and spreads them over servers. YugabyteDB keeps the copies of each tablet in step with Raft: a write counts once a majority has stored it. A query is fast when it touches one piece, and slow when a join must move rows between servers. Clocks matter, because every read must know which writes came first."
    },
    {
     "part": "points",
     "h": "Key points",
     "tier": "more",
     "ul": [
      "**Sharding.** Hash sharding spreads rows evenly, but a range query must ask every tablet. Range sharding keeps rows in key order, so a key that only grows, such as a timestamp, sends every new write to the last tablet.",
      "**Raft per tablet.** The copies of a tablet form a Raft group with one leader. A write is applied once a majority has stored it, so 3 copies survive 1 lost server or zone, and 5 copies survive 2.",
      "**Distributed plans.** A join on the shard keys of both tables runs locally on each server. Any other join moves rows first; a SingleStore plan shows it as `Repartition` (hash the rows again and send them to other servers) or `Broadcast` (send a whole table to every server).",
      "**Clocks.** YugabyteDB orders writes with hybrid logical clocks and assumes no two servers differ by more than `max_clock_skew_usec`, 500 ms by default. It shuts down a server whose skew is larger, and a read near that window can fail with `Restart read required`.",
      "**Across regions.** One cluster stretched over regions copies synchronously: nothing committed is lost, but every write waits for a far majority. xCluster copies between two clusters asynchronously: writes stay fast, but changes not yet copied are lost in a disaster."
     ]
    },
    {
     "part": "who",
     "p": "Who needs this. Cloud support: More important, Yugabyte Technical Support Engineer: the posting promises live cases with distributed systems behaving unexpectedly and replication lag climbing. SingleStore Support Engineer: the posting asks you to dig into database internals and diagnose SQL query behavior. Both cards expect technical troubleshooting rounds. Data and AI: Less important, Fits data engineering and design rounds, but no open data or AI posting names a distributed SQL database; FreeWheel names MySQL and PostgreSQL."
    },
    {
     "part": "followups",
     "h": "Follow-up questions",
     "tier": "more",
     "ul": [
      "**One zone fails in a 3-zone YugabyteDB cluster with replication factor 3. What happens?** Tablets that had their leader there elect a new one from the two copies left, still a majority of 3; Yugabyte gives a recovery time of about 3 seconds. Work goes on, but one more failure would stop writes.",
      "**Why can't every read go to the nearest copy?** Only the leader is sure to hold every committed write. Follower reads are allowed in read-only transactions that accept data up to `yb_follower_read_staleness_ms` old, 30 seconds by default.",
      "**How do you find the slow step in a SingleStore query?** `EXPLAIN` shows the plan; `PROFILE` runs the query and `SHOW PROFILE` adds actual rows, time and network traffic to each operator. Look at `Repartition` and `Broadcast`, and at estimates far from the actual rows.",
      "**How do you check a SingleStore table for skew?** Read `INFORMATION_SCHEMA.TABLE_STATISTICS`, one row per partition, and compare the row counts. SingleStore says skew under 10% should not hurt much. The fix is a better shard key, which means a new table and a reload.",
      "**Which YugabyteDB tool shows where each tablet's leader is?** `yb-admin list_tablets` prints each tablet with its leader's address. It lists 10 tablets unless you give a number, where 0 means all, and `include_followers` adds the other copies."
     ]
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Use replication factor 4 for more safety than 3.** Raft needs a majority. With 4 copies, 3 must agree, so it still survives only 1 failure, like 3 copies. Use 5 copies to survive 2."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**Raise `max_clock_skew_usec` when you see `Restart read required`.** A bigger value widens the window of writes whose order is unclear, so more reads land in it. Fix time sync with chrony, and let the app retry the transaction."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**The join is slow, so add an index on the join column.** In a distributed plan the cost is often the rows moving between servers. A shard key that matches the join, or a reference table, removes the move; an index only speeds the work on each server."
    },
    {
     "part": "trap",
     "h": "Trap",
     "tier": "more",
     "trap": "**xCluster gives zero data loss, like a stretched cluster.** xCluster is asynchronous, so a disaster loses the changes not yet copied, usually under a second of lag. Only a stretched cluster waits for other regions before it answers."
    },
    {
     "part": "deep",
     "h": "Deep dive: what it is",
     "tier": "more",
     "p": "Distributed SQL is a SQL database whose tables are split into pieces stored on many servers, with several copies of each piece, while clients still see one database. YugabyteDB has two query layers: YSQL, which reuses a fork of the PostgreSQL query layer (based on PostgreSQL 15 since v2025.1), and YCQL, which has its roots in the Cassandra Query Language. Both store rows in DocDB, a document store built on RocksDB. YB-Master servers keep the catalog (which tables and tablets exist) and run background tasks; YB-TServers hold the tablets and serve reads and writes. SingleStore splits the work between aggregators, which take queries, plan them and combine the results, and leaf nodes, which store the partitions and do most of the work."
    },
    {
     "part": "deep",
     "h": "Deep dive: why the job needs it",
     "tier": "more",
     "p": "Two open support applications test this directly. The Yugabyte Technical Support Engineer posting promises live cases with distributed systems behaving unexpectedly and replication lag climbing, and asks you to trace replication issues to the root cause; its card expects one or two troubleshooting rounds with logs, SQL and replication. The SingleStore Support Engineer posting asks you to dig into database internals and diagnose SQL query behavior, and its card reports technical rounds on databases, Linux, performance and distributed systems. A data engineer meets the same ideas in design rounds, but no open data posting names a distributed SQL database."
    },
    {
     "part": "deep",
     "h": "Deep dive: how it works, step by step",
     "tier": "more",
     "ol": [
      "**A key picks the piece.** YugabyteDB hashes the hash columns of the primary key into a 2-byte space (0x0000 to 0xFFFF), so a hash-sharded table has at most 64K tablets; a range-sharded table keeps key order and starts with one tablet. SingleStore hashes the shard key to pick a partition.",
      "**Pieces split as they grow.** YugabyteDB splits tablets on its own: over 128 MiB while a table has few tablets per server, over 10 GiB up to 24 per server, and over 100 GiB after that. You can also presplit or run `yb-admin split_tablet`.",
      "**Copies form a Raft group.** A tablet has one copy (a peer) per replication factor, and the peers form a Raft group (Raft: servers agree on one ordered log of changes, and a majority decides). One peer leads; the others follow.",
      "**A write needs a majority.** The leader appends the write to its log and sends it to the followers; once a majority has stored it, the write is applied and the client gets its answer. Heartbeats go out every 500 ms; after 6 missed ones (3 seconds) a follower calls an election.",
      "**Leases keep reads honest.** A leader lease (2 seconds by default) is a period in which only one leader may serve. A new leader waits until any old lease has run out, so an old leader cut off by the network cannot answer with stale data.",
      "**Time orders the versions.** Each server keeps a hybrid logical clock (HLC: physical time plus a counter, passed along on every message), and every row version carries its hybrid timestamp. A read at time T cannot tell whether a write stamped between T and T plus the maximum skew came first.",
      "**Transactions across tablets.** A transaction writes provisional records (invisible drafts, kept in a separate store called IntentsDB) to every tablet it touches, and a transaction status tablet records pending, committed or aborted. At commit the drafts become normal rows with the commit time.",
      "**Plans span servers.** A filter on the whole shard key goes to one tablet or partition. A join on columns that are not the shard keys of both tables first moves rows over the network, and that move is usually the slow step."
     ]
    },
    {
     "part": "deep",
     "h": "Deep dive: a worked example, a slow join in SingleStore, read from its plan",
     "tier": "more",
     "p": "Take the sample tables from SingleStore's query plan docs: `t`, a small rowstore table with primary key `id`, and `ct`, a columnstore table with shard key `a`. Read `t` as customers and `ct` as orders, where `a` is the order and `b` the customer who placed it. The report joins them on the customer, `t.id = ct.b`. Read the plan from the bottom: SingleStore scans `ct`, then `Repartition ... shard_key:[b_2]` hashes every order again on the customer column and sends it to the leaf that holds that customer, because orders are stored by order. Then each leaf joins, and `Gather` brings the results to the aggregator. When the join column is not `t`'s key either (`t.b = ct.b`), the optimizer broadcasts the small `t` to every leaf instead. Fixes, cheapest first. One: profile the query; if `est_rows` and `actual_rows` are far apart, run `ANALYZE TABLE` and profile again. In SingleStore's own PROFILE example, fresh statistics turned a nested loop join over a broadcast into a hash join. Two: if customers is small and rarely changes, make it a reference table, so every leaf already holds every customer. Three: if both tables are large and the join runs all day, shard orders by customer (`SHARD KEY(b)`), so the join runs locally, like the documented self-join on `a` that shows a `MergeJoin` with no data movement. A shard key cannot be changed in place, so this means a new table and a reload, and lookups by order id no longer go to one partition."
    },
    {
     "part": "deep",
     "code": "-- SingleStore's own sample tables (query plan docs)\nCREATE ROWSTORE TABLE t(id INT PRIMARY KEY, a INT, b INT, KEY(a));\nCREATE TABLE ct(a INT, b INT, SORT KEY(a), SHARD KEY(a));\n\n-- 1. Join on t's key and a column of ct that is not ct's shard key\nEXPLAIN SELECT * FROM t,ct WHERE t.id = ct.b;\nProject [t.id, t.a, t.b, r0.a_1, r0.b_2]\nGather partitions:all est_rows:1\nProject [t.id, t.a, t.b, r0.a_1, r0.b_2] est_rows:1 est_select_cost:3\nNestedLoopJoin\n|---IndexSeek db1.t, PRIMARY KEY (id) scan:[id = r0.b_2] est_table_rows:1 est_filtered:1\nTableScan r0 storage:list stream:no\nRepartition [ct.a AS a_1, ct.b AS b_2] AS r0 shard_key:[b_2] est_rows:1\nColumnStoreScan db1.ct, KEY a (a) USING CLUSTERED COLUMNSTORE est_table_rows:1 est_filtered:1\n\n-- 2. No shard key in the join: the small side goes to every leaf\nEXPLAIN SELECT * FROM t, ct WHERE t.b = ct.b;   (part)\nHashJoin [r1.b = ct.b]\n|---Broadcast [t.id, t.a, t.b] AS r1 est_rows:1\n\n-- 3. Shard key on both sides: local, no data movement\nEXPLAIN SELECT * FROM ct t1, ct t2 WHERE t1.a = t2.a;   (part)\nMergeJoin condition:[t2.a = t1.a]\n\n-- Fixes, cheapest first\nANALYZE TABLE ct;\nPROFILE SELECT * FROM t,ct WHERE t.id = ct.b;\nSHOW PROFILE;\nCREATE REFERENCE TABLE customers_ref(id INT PRIMARY KEY, a INT, b INT);\nCREATE TABLE ct_by_customer(a INT, b INT, SORT KEY(a), SHARD KEY(b));\nINSERT INTO ct_by_customer SELECT a, b FROM ct;"
    },
    {
     "part": "deep",
     "h": "Deep dive: common mistakes",
     "tier": "more",
     "ul": [
      "Taking the primary key as the shard key out of habit. Pick the column the large joins and filters use, with many distinct values, so the rows spread evenly.",
      "Reading a distributed plan from the top. The top operator runs last; start at the bottom scans and find the first `Repartition` or `Broadcast`.",
      "Trusting the estimates. When `est_rows` and `actual_rows` differ a lot, run `ANALYZE TABLE` before you redesign anything.",
      "Treating clock sync as someone else's job. In YugabyteDB a drifting clock shuts the server down and causes read restarts; check `chronyc tracking` on every server.",
      "Calling xCluster zero data loss. It is asynchronous, so the data you can lose is the replication lag."
     ]
    },
    {
     "part": "deep",
     "h": "What survives, by replication factor (YugabyteDB)",
     "tier": "more",
     "table": {
      "head": [
       "Copies (RF)",
       "Must agree",
       "Failures survived",
       "Note"
      ],
      "rows": [
       [
        "3",
        "2",
        "1 server, zone or region",
        "The usual choice"
       ],
       [
        "4",
        "3",
        "1",
        "No safer than 3"
       ],
       [
        "5",
        "3",
        "2",
        "Needs 5 fault domains (servers, zones or regions)"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "Clocks, skew and the read restart error",
     "tier": "more",
     "p": "YugabyteDB expects every pair of servers to differ by at most `max_clock_skew_usec`, 500 ms by default, and shuts down a YB-TServer or YB-Master that detects more. Its docs prefer chrony pointed at the cloud provider's own time service, and support ClockBound (a service that reports a bound on the clock's error) on AWS and Google Cloud; check with `chronyc tracking` and `chronyc sources`. The skew also sets a window of doubt: a row committed after a read's time T, but before T plus the skew, may or may not be earlier. When a read meets one, YSQL raises `ERROR:  Query error: Restart read required`. YugabyteDB retries it for you for Read Committed statements, the first statement of a Repeatable Read transaction, and single statements, while no output has gone to the client yet (`ysql_output_buffer_size`). Later statements in a Repeatable Read transaction return the error, so the app must roll back and retry. The docs also offer `SERIALIZABLE READ ONLY DEFERRABLE` for long background reads, and `yb_read_after_commit_visibility` set to `deferred`, which waits out the skew window."
    },
    {
     "part": "deep",
     "h": "Across regions: stretched cluster, xCluster and read replicas",
     "tier": "more",
     "table": {
      "head": [
       "Setup",
       "A write waits for",
       "Risk",
       "Use"
      ],
      "rows": [
       [
        "One cluster stretched over 3 regions",
        "A majority of copies, across regions",
        "Slower writes; nothing committed is lost",
        "Data that must survive a lost region"
       ],
       [
        "xCluster, one direction",
        "The local cluster only",
        "The lag, typically under a second, is lost",
        "A standby for disaster recovery"
       ],
       [
        "xCluster, both directions",
        "The local cluster only",
        "The same loss; conflicting writes: last writer wins",
        "Two active sites"
       ],
       [
        "Read replicas",
        "Nothing: they do not vote in Raft",
        "Reads may lag; writes go on to the main cluster",
        "Fast reads far away"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "More YugabyteDB words",
     "tier": "less",
     "ul": [
      "**Follower reads:** `SET yb_read_from_followers = true` inside a read-only transaction reads the nearest copy, at most `yb_follower_read_staleness_ms` (30 seconds) old.",
      "**xCluster modes:** transactional mode (YSQL only) gives consistent reads on the target but no writes there; non-transactional mode allows writes on the target, with reads that may be inconsistent.",
      "**Row-level geo-partitioning** pins rows to a region by a column, such as the country, through table partitions placed with tablespaces, for low latency and data residency rules such as GDPR."
     ]
    },
    {
     "part": "deep",
     "h": "SingleStore's parts",
     "tier": "more",
     "table": {
      "head": [
       "Part",
       "What it does",
       "Detail"
      ],
      "rows": [
       [
        "Master aggregator",
        "Runs all DDL, watches the cluster, runs failover",
        "Exactly one per cluster"
       ],
       [
        "Child aggregators",
        "Take queries, plan them, combine the results",
        "Zero or more"
       ],
       [
        "Leaf nodes",
        "Store the data and do most of the work",
        "A typical ratio is 5 leaves per aggregator"
       ],
       [
        "Partitions",
        "Slices of a database, several on each leaf",
        "`PARTITIONS=X` per database, or leaves times `default_partitions_per_leaf`"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "SingleStore table kinds",
     "tier": "less",
     "ul": [
      "**Columnstore**, also called Universal Storage, is the default table type. It lives on disk and suits scans and sums over many rows.",
      "**Rowstore** lives in memory and suits many small updates and deletes, as in an order system.",
      "**Reference tables** (`CREATE REFERENCE TABLE`) are copied in full to every node. Writes to them are slow, so keep them to small tables that rarely change, at most a few million rows, each with a primary key.",
      "**Keyless sharding** (`SHARD KEY()`, the default when a table has neither a primary key nor a shard key) spreads rows at random: even, but no query can target one partition and no join is local."
     ]
    },
    {
     "part": "deep",
     "h": "High availability in SingleStore",
     "tier": "less",
     "p": "SingleStore puts leaves into at most two availability groups. With `redundancy_level` 2 in the `paired` mode, each leaf has a partner in the other group that keeps replicas of its partitions; when a leaf fails, those replicas become the primaries. With redundancy 1 a failed leaf's partitions stay offline until it comes back."
    },
    {
     "part": "deep",
     "h": "Where to look in a live case",
     "tier": "more",
     "table": {
      "head": [
       "Question",
       "YugabyteDB",
       "SingleStore"
      ],
      "rows": [
       [
        "Is the cluster healthy?",
        "The YB-Master web page on port 7000; `yb-admin list_all_masters` shows ALIVE or DEAD",
        "`SHOW LEAVES` on the master aggregator"
       ],
       [
        "Where are the rows, and who leads?",
        "`yb-admin list_tablets ysql.DBNAME TABLE 0`",
        "`INFORMATION_SCHEMA.TABLE_STATISTICS`, one row per partition"
       ],
       [
        "Why is this query slow?",
        "`EXPLAIN (ANALYZE, DIST)`: storage read requests and rows scanned",
        "`PROFILE`, then `SHOW PROFILE`: actual rows, time, network traffic"
       ],
       [
        "What ran recently?",
        "`yugabyted collect_logs` gathers the logs for the ticket",
        "`MV_ACTIVITIES` on an aggregator; join `MV_QUERIES` for the text"
       ]
      ]
     }
    },
    {
     "part": "deep",
     "h": "YSQL joins: the batched nested loop",
     "tier": "less",
     "p": "In YSQL a plain nested loop join reads the inner table once for every outer row, and in a distributed database each read is a network round trip. The YB Batched Nested Loop Join sends many outer keys in one request; `yb_bnl_batch_size` sets how many and defaults to 1024. `EXPLAIN (ANALYZE, DIST)` prints lines such as `Storage Table Read Requests` and `Storage Rows Scanned`, so you can count the round trips a plan makes."
    },
    {
     "part": "deep",
     "h": "Versions, as of December 2026",
     "tier": "less",
     "p": "YugabyteDB's newest series is v2026.1, a short-term support (STS) release of June 29, 2026; the newest long-term support (LTS) series is v2025.2, of December 11, 2025. SingleStore's newest self-managed version is 10, which added `MV_MEMORY_USAGE` to show the largest memory users, useful for the posting's memory questions."
    }
   ],
   "sources": [
    {
     "title": "YugabyteDB: Hash and range sharding",
     "url": "https://docs.yugabyte.com/stable/architecture/docdb-sharding/sharding/",
     "why": "Hash space 0x0000 to 0xFFFF, at most 64K tablets, drawbacks of each kind. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: Synchronous replication using Raft",
     "url": "https://docs.yugabyte.com/stable/architecture/docdb-replication/replication/",
     "why": "Tablet peers form a Raft group, majority writes, RF and fault tolerance, 3 second RTO for a zone. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: Single-row transactions",
     "url": "https://docs.yugabyte.com/stable/architecture/transactions/single-row-transactions/",
     "why": "Leader leases, and why they need no synchronized clocks. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: yb-tserver configuration reference",
     "url": "https://docs.yugabyte.com/stable/reference/configuration/yb-tserver/",
     "why": "Defaults: max_clock_skew_usec 500000, heartbeat 500 ms, 6 missed heartbeats, lease 2000 ms. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: System configuration",
     "url": "https://docs.yugabyte.com/stable/deploy/manual-deployment/system-config/",
     "why": "A server shuts down when skew passes the maximum; chrony and ClockBound. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: Read restart error",
     "url": "https://docs.yugabyte.com/stable/architecture/transactions/read-restart-error/",
     "why": "The error text, the ambiguity window, when it is retried for you, and the remedies. Read 2026-12-23."
    },
    {
     "title": "YugabyteDB: xCluster replication",
     "url": "https://docs.yugabyte.com/stable/architecture/docdb-replication/async-replication/",
     "why": "Asynchronous copies between clusters, modes, lag, last writer wins. Read 2026-12-23."
    },
    {
     "title": "SingleStore: Query plan operations",
     "url": "https://docs.singlestore.com/cloud/query-data/query-plan-operations",
     "why": "Gather, Repartition, Broadcast, the join types and the sample plans used here. Read 2026-12-23."
    },
    {
     "title": "SingleStore: PROFILE",
     "url": "https://docs.singlestore.com/cloud/reference/sql-reference/data-manipulation-language-dml/profile",
     "why": "SHOW PROFILE metrics and the example where ANALYZE TABLE fixed the plan. Read 2026-12-23."
    },
    {
     "title": "SingleStore: Shard keys",
     "url": "https://docs.singlestore.com/cloud/create-a-database/optimizing-table-data-structures/shard-keys",
     "why": "Shard key rules, local joins, keyless sharding and reference tables (page modified September 16, 2025). Read 2026-12-23."
    },
    {
     "title": "SingleStore: Detecting and resolving data skew",
     "url": "https://docs.singlestore.com/cloud/create-a-database/detecting-and-resolving-data-skew",
     "why": "TABLE_STATISTICS per partition, the 10% guide and the fix by a new table. Read 2026-12-23."
    },
    {
     "title": "In Search of an Understandable Consensus Algorithm (Raft paper, extended version)",
     "url": "https://raft.github.io/raft.pdf",
     "why": "Terms, elections by majority, commit once a majority has an entry, leases rely on bounded clock skew. Read 2026-12-23."
    }
   ]
  }
 ]);

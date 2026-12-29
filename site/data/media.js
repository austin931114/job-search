// Videos and reading for study guide sections, keyed by guide section id. Video qs lists the quiz questions each video explains.
window.MEDIA = {
  "sup-core": {
    "videos": [
      {
        "id": "26hx-egrMLw",
        "title": "How do I set up a NAT gateway for a private subnet in Amazon VPC?",
        "channel": "Amazon Web Services",
        "seconds": 330,
        "published": "2024-11-25",
        "qs": [
          "core-27",
          "core-05"
        ],
        "why": "A console build of a public subnet, internet gateway, route tables, and NAT gateway. Shows why a private subnet gets outbound-only internet access."
      },
      {
        "id": "LuU2sbYHVg0",
        "title": "Why can’t I connect to my EC2 instance?",
        "channel": "Amazon Web Services",
        "seconds": 170,
        "published": "2024-12-19",
        "qs": [
          "core-02",
          "core-38"
        ],
        "why": "Under three minutes: the order to check security group rules, network ACL rules, routes, and status checks when an instance cannot be reached."
      },
      {
        "id": "vnYv0huH1fs",
        "title": "How can I troubleshoot access denied or unauthorized operation errors in IAM?",
        "channel": "Amazon Web Services",
        "seconds": 440,
        "published": "2022-05-16",
        "qs": [
          "core-07",
          "core-35"
        ],
        "why": "From the AWS Knowledge Center: find the caller, then look for explicit denies, SCPs, bucket policies, and permissions boundaries. Policy evaluation on a real error."
      },
      {
        "id": "xRDpRJ8XwiU",
        "title": "How do I troubleshoot 403 Access Denied errors from Amazon S3?",
        "channel": "Amazon Web Services",
        "seconds": 345,
        "published": "2025-10-17",
        "qs": [
          "core-08",
          "core-35"
        ],
        "why": "From the AWS Knowledge Center: Object Ownership, bucket and IAM policies, VPC endpoint and KMS key policies, and SCPs."
      },
      {
        "id": "YttXHhPiAo0",
        "title": "Why is my EC2 Linux instance unreachable and failing its status checks?",
        "channel": "Amazon Web Services",
        "seconds": 544,
        "published": "2025-02-14",
        "qs": [
          "core-09"
        ],
        "why": "The EC2 status checks, then fixes for common instance check failures such as failed mounts and memory pressure."
      },
      {
        "id": "I5Tk8JpjwvU",
        "title": "How do I troubleshoot Application Load Balancer HTTP 502 errors?",
        "channel": "Amazon Web Services",
        "seconds": 469,
        "published": "2025-07-30",
        "qs": [
          "core-36"
        ],
        "why": "Uses CloudWatch metrics and access logs to tell whether the load balancer or the target sent the 502, then the common causes."
      },
      {
        "id": "WhFulXtZFR0",
        "title": "How do I troubleshoot 504 errors that are returned when I use an Application Load Balancer?",
        "channel": "Amazon Web Services",
        "seconds": 276,
        "published": "2024-12-12",
        "qs": [
          "core-12"
        ],
        "why": "Finds where a 504 comes from with CloudWatch metrics, then checks network ACL rules and the idle timeout."
      },
      {
        "id": "sKRdemSirDM",
        "title": "AWS re:Invent 2019: Introducing The Amazon Builders’ Library (DOP328)",
        "channel": "AWS Events",
        "seconds": 3320,
        "published": "2019-12-16",
        "start": 1895,
        "qs": [
          "core-24"
        ],
        "why": "Starts at the part on retries, backoff, and jitter, about 16 minutes long. Amazon engineers on building reliable services. From 2019, but the ideas have not changed."
      }
    ],
    "docs": [
      {
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/how-it-works.html",
        "title": "How Amazon VPC works",
        "why": "How VPCs, subnets, route tables, internet gateways, and NAT devices fit together."
      },
      {
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html",
        "title": "How AWS evaluates a request to allow or deny access",
        "why": "The flow step by step: an explicit deny anywhere wins, then SCPs, resource-based, identity-based, boundary, and session policies. No allow means deny."
      },
      {
        "url": "https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_evaluation.html",
        "title": "SCP evaluation",
        "why": "An allow is needed at every level from the root to the account, and a deny at any level wins."
      },
      {
        "url": "https://repost.aws/knowledge-center/s3-troubleshoot-403",
        "title": "Troubleshoot 403 Access Denied errors from Amazon S3",
        "site": "AWS re:Post Knowledge Center",
        "why": "The article behind the S3 video, with each cause and its fix."
      },
      {
        "url": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstances.html",
        "title": "Troubleshoot Linux instances with failed status checks",
        "why": "System log errors such as out of memory, I/O errors, and failed mounts, each with its fix."
      },
      {
        "url": "https://repost.aws/knowledge-center/alb-troubleshoot-503-errors",
        "title": "Troubleshoot 503 errors from an Application Load Balancer",
        "site": "AWS re:Post Knowledge Center",
        "why": "No registered targets, empty Availability Zones, and why a target group where every target is unhealthy still gets traffic instead of a 503."
      },
      {
        "url": "https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html",
        "title": "What is AWS CloudTrail?",
        "why": "CloudTrail records account activity, meaning the API calls, for auditing: event history, trails, and CloudTrail Lake, which takes no new customers since May 31, 2026."
      },
      {
        "url": "https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter",
        "title": "Timeouts, retries, and backoff with jitter",
        "site": "Amazon Builders’ Library",
        "why": "Why retries can make an overload worse, and how capped exponential backoff with jitter spreads them out."
      },
      {
        "url": "https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html",
        "title": "Retry behavior in the AWS SDKs",
        "why": "Standard and adaptive retry modes, maximum attempts, and backoff with jitter."
      }
    ]
  },
  "sup-sup": {
    "videos": [
      {
        "id": "Fqvxafn91Y0",
        "title": "AWS Support Overview",
        "channel": "Amazon Web Services",
        "seconds": 120,
        "published": "2025-12-02",
        "why": "The plans since December 2025, unchanged as of December 2026: Business Support+, Enterprise Support, and Unified Operations."
      },
      {
        "id": "QYMZnMg2Iuw",
        "title": "How do I get technical support from AWS?",
        "channel": "Amazon Web Services",
        "seconds": 108,
        "published": "2024-03-20",
        "why": "How a customer opens a technical case in the Support Center. Recorded before the December 2025 plan change, so the plan names are older."
      },
      {
        "id": "L5PvkwkpeAM",
        "title": "AWS re:Invent 2025 - The incident is over: Now what? (COP216)",
        "channel": "AWS Events",
        "seconds": 3320,
        "published": "2025-12-03",
        "why": "How AWS runs an incident: detection, engagement, customer updates, mitigation, then the correction of error and 5 Whys (from about 24:19)."
      },
      {
        "id": "m0iUkVYUYeY",
        "title": "AWS Well-Architected for Startups - Operational Excellence",
        "channel": "Amazon Web Services",
        "seconds": 346,
        "published": "2021-06-22",
        "why": "The Operational Excellence pillar and its design principles. From 2021, before the current framework revision: use the reading below for runbooks and game days."
      }
    ],
    "docs": [
      {
        "url": "https://aws.amazon.com/blogs/mt/why-you-should-develop-a-correction-of-error-coe/",
        "title": "Why you should develop a correction of error (COE)",
        "site": "AWS Cloud Operations Blog",
        "why": "The COE mechanism: a blameless analysis with impact, timeline, 5 Whys, and tracked action items."
      },
      {
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/ops05-bp01.html",
        "title": "OPS05-BP01 Develop and test runbooks to perform procedures",
        "why": "Current guidance on runbooks, including how a runbook (a known procedure) differs from a playbook (a guided investigation)."
      },
      {
        "url": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel12-bp05.html",
        "title": "REL12-BP05 Conduct game days regularly",
        "why": "How to plan and run game days that rehearse failures together with the runbooks and the people who respond."
      }
    ]
  },
  "sup-lp": {
    "videos": [
      {
        "id": "XOt6wywt4i8",
        "title": "Your Guide to Amazon Interview Success (US)",
        "channel": "Inside Amazon",
        "seconds": 145,
        "published": "2026-03-02",
        "why": "Amazon's own short guide: turn your experience into Leadership Principle stories and show the impact with STAR."
      },
      {
        "id": "My-2-MyxamQ",
        "title": "The Leadership Principles Explained by Amazon CEO Andy Jassy | Full Length Video",
        "channel": "Inside Amazon",
        "seconds": 3409,
        "published": "2024-05-21",
        "why": "All 16 principles with a chapter each, for example Customer Obsession at about 2:07, Dive Deep 16:02, Ownership 26:15, and Earn Trust 38:55. Watch the ones you need stories for."
      }
    ],
    "docs": [
      {
        "url": "https://aws.amazon.com/careers/how-we-hire/",
        "title": "How we hire",
        "site": "AWS Careers",
        "why": "Each hiring step: the online assessments (work style assessment and work sample simulation), the phone screen, and the interview loop with a Bar Raiser."
      }
    ]
  },
  "sup-an": {
    "videos": [
      {
        "id": "13iIj34nkQE",
        "title": "AWS re:Invent 2020: Deep dive on best practices for Amazon Redshift",
        "channel": "AWS Events",
        "seconds": 1615,
        "published": "2021-02-05",
        "start": 35,
        "qs": [
          "an-01",
          "an-02",
          "an-06"
        ],
        "why": "Leader and compute nodes, then table optimization (7:35), distribution (10:19), and workload management (15:22). From 2020, before Redshift Serverless."
      },
      {
        "id": "iUD5pPpcyZk",
        "title": "Speed up Amazon Athena Queries using Partition Projection",
        "channel": "Amazon Web Services",
        "seconds": 761,
        "published": "2021-01-04",
        "qs": [
          "an-08",
          "cloud-13"
        ],
        "why": "Loading partitions (2:12) against partition projection (3:58), then why columnar Parquet scans less (6:30)."
      },
      {
        "id": "EIMf_xiZN18",
        "title": "AWS Glue Introduction",
        "channel": "Amazon Web Services",
        "seconds": 207,
        "published": "2024-05-24",
        "qs": [
          "an-24"
        ],
        "why": "How the Data Catalog, crawlers, and Glue Studio fit together. Job bookmarks are in the reading list."
      },
      {
        "id": "oAliBHw_08M",
        "title": "Scale Kinesis Data Streams for high throughput and low latency",
        "channel": "Amazon Web Services",
        "seconds": 272,
        "published": "2023-05-17",
        "qs": [
          "an-25",
          "strm-18"
        ],
        "why": "How to scale a stream for throughput, from AWS's Kinesis Data Streams 101 series. Watch it before the hot shard reading."
      },
      {
        "id": "9VxXZ4ZvKsU",
        "title": "Why is my OpenSearch Service cluster in a red or yellow status?",
        "channel": "Amazon Web Services",
        "seconds": 294,
        "published": "2026-10-01",
        "qs": [
          "an-20"
        ],
        "why": "From the AWS Knowledge Center: red against yellow, finding unassigned shards, and the usual causes such as too few nodes, low storage, and high JVM memory pressure."
      }
    ],
    "docs": [
      {
        "url": "https://docs.aws.amazon.com/redshift/latest/dg/c_high_level_system_architecture.html",
        "title": "Redshift data warehouse system architecture",
        "why": "The leader node, compute nodes, and slices, and how the leader node plans a query and hands out the work."
      },
      {
        "url": "https://docs.aws.amazon.com/redshift/latest/dg/query-performance-improvement-opportunities.html",
        "title": "Redshift query performance improvement",
        "why": "Slow-query symptoms such as missing statistics, nested loops, ghost rows, and unsorted rows, each with its fix."
      },
      {
        "url": "https://docs.aws.amazon.com/athena/latest/ug/partition-projection.html",
        "title": "Partition projection with Amazon Athena",
        "why": "Athena computes partition values from table properties instead of looking them up, so new partitions need no repair step."
      },
      {
        "url": "https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html",
        "title": "Using crawlers to populate the Data Catalog",
        "why": "How a crawler infers a schema and creates or updates catalog tables."
      },
      {
        "url": "https://aws.amazon.com/blogs/big-data/optimize-write-throughput-for-amazon-kinesis-data-streams/",
        "title": "Optimize write throughput for Kinesis Data Streams",
        "site": "AWS Big Data Blog",
        "why": "Hot shards and hot keys, how to find them with shard-level metrics, and fixes such as better partition keys."
      },
      {
        "url": "https://docs.aws.amazon.com/streams/latest/dev/troubleshooting-consumers.html",
        "title": "Troubleshoot Kinesis Data Streams consumers",
        "why": "Slow consumers: a rising iterator age and ReadProvisionedThroughputExceeded errors."
      },
      {
        "url": "https://docs.aws.amazon.com/firehose/latest/dev/create-configure-backup.html#buffering-hints",
        "title": "Firehose buffering hints",
        "why": "How buffer size and buffer interval decide when Firehose delivers, with the defaults for each destination."
      },
      {
        "url": "https://docs.aws.amazon.com/opensearch-service/latest/developerguide/handling-errors.html#handling-errors-red-cluster-status",
        "title": "Troubleshooting Amazon OpenSearch Service",
        "why": "The official steps for red and yellow cluster status, and related failures such as JVM memory errors."
      },
      { title: "Kinesis Data Streams terminology and concepts", url: "https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html", why: "Shards, partition keys, sequence numbers, and capacity modes." }
    ]
  },
  "sup-ml": {
    "videos": [
      {
        "id": "EuBBz3bI-aA",
        "title": "Machine Learning Fundamentals: Bias and Variance",
        "channel": "StatQuest with Josh Starmer",
        "seconds": 396,
        "published": "2018-09-17",
        "qs": [
          "ml-01"
        ],
        "why": "Compares how a model fits training and testing data. This is how overfitting and underfitting show up."
      },
      {
        "id": "Kdsp6soqA7o",
        "title": "Machine Learning Fundamentals: The Confusion Matrix",
        "channel": "StatQuest with Josh Starmer",
        "seconds": 432,
        "published": "2018-10-29",
        "qs": [
          "ml-02",
          "ml-03"
        ],
        "why": "How to build a confusion matrix: the true and false positives and negatives that precision and recall come from."
      },
      {
        "id": "QQKOhwZHPAI",
        "title": "Back to Basics: Best Practices for Selecting Inference Options to Deploy SageMaker ML Models",
        "channel": "Amazon Web Services",
        "seconds": 336,
        "published": "2024-09-12",
        "qs": [
          "ml-09"
        ],
        "why": "Real-time, serverless, asynchronous, or batch transform, chosen by latency, payload size, and traffic. Some limits it quotes have since changed: check the inference options page below."
      },
      {
        "id": "zYGDpG-pTho",
        "title": "RAG vs Fine-Tuning vs Prompt Engineering: Optimizing AI Models",
        "channel": "IBM Technology",
        "seconds": 790,
        "published": "2025-04-14",
        "qs": [
          "llm-02"
        ],
        "why": "When to use each, and when to combine them (11:34). Not about AWS: on AWS, RAG is Bedrock Knowledge Bases and fine-tuning is Bedrock model customization."
      },
      {
        "id": "srQxO_o9KgM",
        "title": "NEW DEMO - Amazon Bedrock Guardrails",
        "channel": "Amazon Web Services",
        "seconds": 574,
        "published": "2024-07-10",
        "qs": [
          "ml-26"
        ],
        "why": "A demo of each policy: content filters, denied topics, word filters, PII redaction, and grounding checks. Checks added later are not shown."
      },
      {
        "id": "dYJM4zWgN38",
        "title": "Build the right inference strategy on Amazon Bedrock",
        "channel": "AWS Events",
        "seconds": 2950,
        "published": "2026-12-11",
        "start": 965,
        "qs": [
          "ml-12"
        ],
        "why": "From re:Invent 2026. Starts at advanced inference strategies and runs on to quotas, scaling, and testing (23:27)."
      }
    ],
    "docs": [
      {
        "url": "https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html",
        "title": "Inference options in Amazon SageMaker AI",
        "why": "The current limits and the right fit for real-time, serverless, asynchronous, and batch transform."
      },
      {
        "url": "https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall",
        "title": "Classification: accuracy, recall, precision, and related metrics",
        "site": "Google Machine Learning Crash Course",
        "why": "The formulas, and how to choose a metric by the cost of a false positive against a false negative."
      },
      {
        "url": "https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets",
        "title": "Datasets: dividing the original dataset",
        "site": "Google Machine Learning Crash Course",
        "why": "Why data is split into training, validation, and test sets."
      },
      {
        "url": "https://docs.aws.amazon.com/prescriptive-guidance/latest/retrieval-augmented-generation-options/rag-vs-fine-tuning.html",
        "title": "Comparing RAG and fine-tuning",
        "site": "AWS Prescriptive Guidance",
        "why": "A pros and cons table. RAG picks up new documents in minutes and cites sources. Fine-tuning takes hours to days."
      },
      {
        "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html",
        "title": "How Amazon Bedrock knowledge bases work",
        "why": "Ingestion (chunking, embeddings, vector store), then retrieval and the augmented prompt."
      },
      {
        "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html",
        "title": "Request access to models",
        "why": "Most models are now enabled the first time they are called. What to check when AccessDeniedException appears."
      },
      {
        "url": "https://aws.amazon.com/blogs/machine-learning/optimize-your-applications-for-scale-and-reliability-on-amazon-bedrock/",
        "title": "Optimize your applications for scale and reliability on Amazon Bedrock",
        "site": "AWS blog",
        "why": "429 ThrottlingException against 503 ServiceUnavailableException, quotas, retries with backoff, and cross-Region inference."
      },
      {
        "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html",
        "title": "Cross-Region inference",
        "why": "How inference profiles route requests across Regions for more throughput, and the data residency trade-off."
      },
      {
        "url": "https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-how.html",
        "title": "How Amazon Bedrock Guardrails works",
        "why": "A guardrail checks the input, then the model response, and returns a blocked or masked result."
      }
    ]
  },
  "sup-bd": {
    "videos": [
      {
        "id": "dU40df0Suoo",
        "title": "Amazon EMR Deep Dive and Best Practices",
        "channel": "AWS Developers",
        "seconds": 2431,
        "published": "2020-08-25",
        "start": 113,
        "qs": [
          "bd-03"
        ],
        "why": "Starts with EMRFS on S3 against HDFS, then cluster design (12:07) and auto scaling (30:47). From 2020, when the primary node was still called the master node."
      },
      {
        "id": "dmL0N3qfSc8",
        "title": "A Deeper Understanding of Spark Internals",
        "channel": "Spark Summit",
        "seconds": 2642,
        "published": "2014-07-17",
        "start": 109,
        "qs": [
          "bd-06",
          "bd-09"
        ],
        "why": "How a job becomes stages and tasks (5:54), and what a shuffle costs (11:54). From 2014: the API is older, but the model still applies."
      },
      {
        "id": "jFsYao4C3cw",
        "title": "Introduction to Hadoop Distributed File System (HDFS)",
        "channel": "Oracle Learning",
        "seconds": 523,
        "published": "2019-10-25",
        "qs": [
          "bd-18",
          "bd-11"
        ],
        "why": "NameNode and DataNodes, files and blocks, replication, and how a write works. Not specific to any vendor."
      },
      {
        "id": "5vmP1-6xd6Y",
        "title": "Introduction to YARN",
        "channel": "Oracle Learning",
        "seconds": 1018,
        "published": "2020-01-17",
        "qs": [
          "bd-12"
        ],
        "why": "The ResourceManager, NodeManagers, and how an application runs. Skip the Cloudera Manager part (11:07 to 13:45), which does not apply to EMR."
      },
      {
        "id": "kgBQ_G6HDTw",
        "title": "How do I resolve \"Container killed on request. Exit code is 137\" in Spark on Amazon EMR?",
        "channel": "Amazon Web Services",
        "seconds": 243,
        "published": "2026-06-22",
        "qs": [
          "spk-17",
          "bd-19"
        ],
        "why": "From the AWS Knowledge Center. The fixes are the same as for \"Container killed by YARN for exceeding memory limits\": more memory, more partitions, fewer cores per executor."
      }
    ],
    "docs": [
      {
        "url": "https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-file-systems.html",
        "title": "Storage and file systems with Amazon EMR",
        "why": "HDFS, EMRFS on S3, and the local file system, and when to use each."
      },
      {
        "url": "https://spark.apache.org/docs/latest/cluster-overview.html",
        "title": "Spark cluster mode overview",
        "why": "The driver, the cluster manager, and the executors, and how tasks are scheduled."
      },
      {
        "url": "https://spark.apache.org/docs/latest/sql-performance-tuning.html#adaptive-query-execution",
        "title": "Spark adaptive query execution",
        "why": "On by default since Spark 3.2: it merges small shuffle partitions and splits skewed ones in joins."
      },
      {
        "url": "https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YARN.html",
        "title": "Apache Hadoop YARN",
        "why": "A short overview of the ResourceManager, NodeManagers, ApplicationMaster, and containers."
      },
      {
        "url": "https://aws.github.io/aws-emr-best-practices/docs/bestpractices/Applications/Spark/troubleshooting/",
        "title": "Spark troubleshooting",
        "site": "Amazon EMR Best Practices Guide",
        "why": "Common Spark failures on EMR, including exit code 137 and driver result size errors."
      },
      {
        "url": "https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-spark-configure.html",
        "title": "Configure Spark on Amazon EMR",
        "why": "How EMR sets executor defaults, and how to override memory and cores."
      }
    ]
  },
  "ana-excel": {
    "docs": [
      {
        "title": "XLOOKUP function",
        "url": "https://support.microsoft.com/en-us/excel/functions/xlookup-function"
      },
      {
        "title": "SUMIFS function",
        "url": "https://support.microsoft.com/en-us/excel/functions/sumifs-function"
      },
      {
        "title": "Show different calculations in PivotTable value fields",
        "url": "https://support.microsoft.com/en-us/excel/show-different-calculations-in-pivottable-value-fields"
      }
    ]
  },
  "ana-pay": {
    "docs": [
      {
        "title": "Capital One 2025 Form 10-K (Global Payment Network)",
        "url": "https://www.sec.gov/Archives/edgar/data/927628/000092762826000024/cof-20251231.htm"
      },
      {
        "title": "Regulation II, 12 CFR Part 235",
        "url": "https://www.ecfr.gov/current/title-12/chapter-II/subchapter-A/part-235"
      },
      {
        "title": "Federal Reserve: about Regulation II",
        "url": "https://www.federalreserve.gov/paymentsystems/regii-about.htm"
      }
    ]
  },
  "ana-credit": {
    "docs": [
      {
        "title": "Freddie Mac loan-level dataset general user guide",
        "url": "https://www.freddiemac.com/fmac-resources/research/pdf/general_user_guide_july_2026.pdf"
      },
      {
        "title": "Freddie Mac single-family CRT handbook",
        "url": "https://capitalmarkets.freddiemac.com/crt/docs/pdfs/single-family-crt-handbook.pdf"
      },
      {
        "title": "FASB in Focus: credit losses (CECL)",
        "url": "https://storage.fasb.org/FASB_in_Focus_Credit_Losses_(6-16).pdf"
      },
      {
        "title": "FHFA 2027 conforming loan limit",
        "url": "https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027"
      }
    ]
  },
  "ana-gov": {
    "docs": [
      {
        "title": "Fairfax County: hiring process overview",
        "url": "https://www.fairfaxcounty.gov/hr/hiring-process-overview"
      },
      {
        "title": "Fairfax County: job application guidelines and tips",
        "url": "https://www.fairfaxcounty.gov/hr/job-application-guidelines-and-tips"
      },
      {
        "title": "HHS: de-identification guidance",
        "url": "https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html"
      },
      {
        "title": "Census: instructions for statistical testing of ACS estimates",
        "url": "https://www2.census.gov/programs-surveys/acs/tech_docs/statistical_testing/2025_Instructions_for_Stat_Testing_ACS.pdf"
      }
    ]
  },
  "ana-hiring": {
    "docs": [
      {
        "title": "Capital One: what to expect during your interview",
        "url": "https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101"
      },
      {
        "title": "Freddie Mac: understanding the recruitment process",
        "url": "https://careers.freddiemac.com/us/en/blogarticle/understanding-freddie-macs-recruitment-process"
      },
      {
        "title": "Cisco: how we hire",
        "url": "https://careers.cisco.com/global/en/how-we-hire"
      },
      {
        "title": "OPM: structured interviews",
        "url": "https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/"
      },
      { title: "Freddie Mac: values and competencies", url: "https://careers.freddiemac.com/us/en/values-and-competencies" },
      { title: "Freddie Mac: competency-based interviewing", url: "https://careers.freddiemac.com/us/en/blogarticle/ask-the-talent-team-what-is-competency-based-interviewing" },
      { title: "Capital One: how we work", url: "https://www.capitalonecareers.com/how-we-work" }
    ]
  },
  "dai-sql": {
    "docs": [
      {
        "title": "Window Functions tutorial",
        "url": "https://www.postgresql.org/docs/current/tutorial-window.html",
        "why": "Introduces PARTITION BY, ORDER BY, the default frame and filtering window results with a sub-select."
      },
      {
        "title": "Window Functions reference",
        "url": "https://www.postgresql.org/docs/current/functions-window.html",
        "why": "Lists ROW_NUMBER, RANK, DENSE_RANK, NTILE, LAG, LEAD, FIRST_VALUE and LAST_VALUE with frame notes."
      },
      {
        "title": "Window Function Calls",
        "url": "https://www.postgresql.org/docs/current/sql-expressions.html#SYNTAX-WINDOW-FUNCTIONS",
        "why": "Defines frame syntax, ROWS, RANGE and GROUPS modes, peers and the FILTER clause."
      },
      {
        "title": "SELECT",
        "url": "https://www.postgresql.org/docs/current/sql-select.html",
        "why": "Gives clause processing order, WHERE versus HAVING, join types and NULL sort order."
      },
      {
        "title": "Subquery Expressions",
        "url": "https://www.postgresql.org/docs/current/functions-subquery.html",
        "why": "Explains EXISTS, IN and NOT IN, including how NULLs make IN and NOT IN return null."
      },
      {
        "title": "WITH Queries",
        "url": "https://www.postgresql.org/docs/current/queries-with.html",
        "why": "Covers CTEs, recursive evaluation, termination and materialization."
      },
      {
        "title": "QUALIFY",
        "url": "https://docs.snowflake.com/en/sql-reference/constructs/qualify",
        "why": "Snowflake clause for filtering window function results, with evaluation order."
      },
      {
        "title": "NULL semantics",
        "url": "https://docs.databricks.com/aws/en/sql/language-manual/sql-ref-null-semantics",
        "why": "Databricks SQL rules for NULLs in comparisons, aggregates, GROUP BY, NOT IN and set operations."
      },
      {
        "title": "Window Functions in SQLite",
        "url": "https://www.sqlite.org/windowfunctions.html",
        "why": "SQLite window syntax, frame types, built-in window functions and FILTER."
      },
      { title: "Joins between tables", url: "https://www.postgresql.org/docs/current/tutorial-join.html" }
    ]
  },
  "dai-py": {
    "docs": [
      {
        "title": "Time complexity of operations on built-in types",
        "url": "https://docs.python.org/3/builtins/time-complexity.html",
        "why": "Average and worst-case costs of list, set, and dict operations in CPython."
      },
      {
        "title": "collections module",
        "url": "https://docs.python.org/3/library/collections.html",
        "why": "Counter, defaultdict, and deque with their exact behaviors."
      },
      {
        "title": "Programming FAQ",
        "url": "https://docs.python.org/3/faq/programming.html",
        "why": "Mutable defaults, late binding in loops, copying, and identity tests with is."
      },
      {
        "title": "Errors and exceptions tutorial",
        "url": "https://docs.python.org/3/tutorial/errors.html",
        "why": "try, except, else, finally, and exception chaining."
      },
      {
        "title": "datetime module",
        "url": "https://docs.python.org/3/library/datetime.html",
        "why": "Naive and aware datetimes, comparisons, and the utcnow deprecation."
      },
      {
        "title": "pandas merging guide",
        "url": "https://pandas.pydata.org/docs/user_guide/merging.html",
        "why": "Join types, many-to-many row multiplication, validate, and indicator."
      },
      {
        "title": "pandas migration guide",
        "url": "https://pandas.pydata.org/docs/user_guide/migration.html",
        "why": "Copy-on-Write and the new default string dtype in pandas 3.0."
      },
      {
        "title": "How to parametrize fixtures and test functions",
        "url": "https://docs.pytest.org/en/stable/how-to/parametrize.html",
        "why": "Running one test over many inputs, including stacked decorators."
      }
    ]
  },
  "dai-llm": {
    "docs": [
      {
        "title": "Hybrid search overview (Foundry IQ (Azure AI Search))",
        "url": "https://learn.microsoft.com/en-us/azure/search/hybrid-search-overview",
        "why": "How one request runs BM25 and vector queries in parallel and merges them with RRF."
      },
      {
        "title": "Semantic ranking overview",
        "url": "https://learn.microsoft.com/en-us/azure/search/semantic-search-overview",
        "why": "How the L2 reranker rescores the top 50 results and returns captions and answers."
      },
      {
        "title": "Chunk documents",
        "url": "https://learn.microsoft.com/en-us/azure/search/vector-search-how-to-chunk-documents",
        "why": "Chunking techniques, the 512-token and 25 percent overlap starting point, and Text Split skill settings."
      },
      {
        "title": "Security filter pattern",
        "url": "https://learn.microsoft.com/en-us/azure/search/search-security-trimming-for-azure-search",
        "why": "Document-level trimming with a group field and the search.in filter."
      },
      {
        "title": "How tool use works",
        "url": "https://platform.claude.com/docs/en/agents-and-tools/tool-use/how-tool-use-works",
        "why": "Who runs tools, the agentic loop, and when to use tools instead of prose."
      },
      {
        "title": "Mitigate jailbreaks and prompt injections",
        "url": "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks",
        "why": "Direct and indirect prompt injection and layered defenses for agents."
      },
      {
        "title": "Thinking configuration: sampling parameters (Claude API)",
        "url": "https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration#sampling-parameters",
        "why": "Which temperature, top_p and top_k values each Claude model and API version accepts, and the 400 error for temperature and top_p together."
      },
      {
        "title": "Built-in evaluators reference (Microsoft Foundry)",
        "url": "https://learn.microsoft.com/en-us/azure/foundry/concepts/built-in-evaluators",
        "why": "Current list of quality, RAG, safety, and agent evaluators."
      },
      {
        "title": "Prompt Shields",
        "url": "https://learn.microsoft.com/en-us/azure/ai-services/content-safety/concepts/jailbreak-detection",
        "why": "User prompt attacks, document attacks, Spotlighting, and how to configure them in Foundry."
      },
      {
        "title": "Manage Azure OpenAI in Microsoft Foundry Models quota",
        "url": "https://learn.microsoft.com/en-us/azure/foundry/openai/how-to/quota",
        "why": "TPM and RPM limits, rate-limit headers, and how to handle 429 errors."
      }
    ]
  },
  "dai-ops": {
    "docs": [
      {
        "title": "Azure roles, Microsoft Entra roles, and classic subscription administrator roles",
        "url": "https://learn.microsoft.com/en-us/azure/role-based-access-control/rbac-and-directory-admin-roles",
        "why": "What Owner, Contributor, Reader, and the access administrator roles can and cannot do."
      },
      {
        "title": "Overview of Azure Policy",
        "url": "https://learn.microsoft.com/en-us/azure/governance/policy/overview",
        "why": "Policy definitions, assignments, effects, and how Policy differs from RBAC."
      },
      {
        "title": "Managed identities for Azure resources",
        "url": "https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview",
        "why": "System-assigned versus user-assigned identities and when to use each."
      },
      {
        "title": "Azure network security groups overview",
        "url": "https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview",
        "why": "Rule priority, default rules, and stateful filtering."
      },
      {
        "title": "What is a private endpoint?",
        "url": "https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview",
        "why": "Private IP access to Azure services, DNS needs, and on-premises reach."
      },
      {
        "title": "Firewall rules and network access for Azure Storage",
        "url": "https://learn.microsoft.com/en-us/azure/storage/common/storage-network-security",
        "why": "Virtual network rules, IP rules, trusted services, and why a request gets 403."
      },
      {
        "title": "Activity log in Azure Monitor",
        "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/activity-log",
        "why": "What the activity log records, 90-day retention, and exporting to Log Analytics."
      },
      {
        "title": "Overview of Azure Monitor alerts",
        "url": "https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-overview",
        "why": "Alert rules, action groups, alert types, and stateful versus stateless alerts."
      },
      {
        "title": "Develop an incident management practice",
        "url": "https://learn.microsoft.com/en-us/azure/well-architected/design-guides/incident-management",
        "why": "Severity, mitigation choices, and blameless retrospectives."
      }
    ]
  },
  "dcc-power": {
    "docs": [
      {
        "url": "https://www.se.com/us/en/download/document/SPD_SADE-5TPL8X_EN/",
        "title": "Comparing UPS system design configurations (White Paper 75)",
        "site": "Schneider Electric",
        "why": "Capacity, isolated redundant, parallel redundant (N+1), distributed redundant, and system plus system (2N), with diagrams."
      },
      {
        "url": "https://journal.uptimeinstitute.com/explaining-uptime-institutes-tier-classification-system/",
        "title": "Explaining the Uptime Institute Tier Classification System",
        "site": "Uptime Institute Journal",
        "why": "What each tier requires, and why tiers are not uptime percentages."
      },
      {
        "url": "https://www.vertiv.com/en-us/support/faqs/power-distribution/power-definitions-and-terms/",
        "title": "Power definitions and terms",
        "site": "Vertiv",
        "why": "Watts, volt-amps, power factor, and three-phase calculations. Open it in a browser; the answers are in collapsed sections."
      },
      {
        "url": "https://iaeimagazine.org/2016/may2016/100-vs-80-choosing-the-right-ocpd-solution/",
        "title": "100% vs 80%: choosing the right overcurrent protection",
        "site": "IAEI Magazine",
        "why": "Where the 80% continuous load rule comes from in the National Electrical Code."
      }
    ]
  },
  "dcc-cooling": {
    "docs": [
      {
        "url": "https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf",
        "title": "Best practices guide for energy-efficient data center design (2024)",
        "site": "US Department of Energy",
        "why": "Air management, containment, CRAC and CRAH, chilled water, economizers, and liquid cooling in one free guide."
      },
      {
        "url": "https://www.ashrae.org/File%20Library/Technical%20Resources/Bookstore/ASHRAE_TC0909_Power_White_Paper_22_June_2016_REVISED.pdf",
        "title": "IT equipment power trends and data center thermal guidelines",
        "site": "ASHRAE TC 9.9",
        "why": "How inlet temperature and server power interact."
      },
      {
        "url": "https://www.thegreengrid.org/system/files/store/WP49-PUE%20A%20Comprehensive%20Examination%20of%20the%20Metric_v6.pdf",
        "title": "PUE: a comprehensive examination of the metric (White Paper 49)",
        "site": "The Green Grid",
        "why": "How to measure PUE and over what period."
      },
      {
        "url": "https://www.energystar.gov/products/data_center_equipment/16-more-ways-cut-energy-waste-data-center",
        "title": "16 more ways to cut energy waste in the data center",
        "site": "ENERGY STAR",
        "why": "Short list of efficiency measures with typical savings."
      }
    ]
  },
  "dcc-capacity": {
    "docs": [
      {
        "url": "https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN",
        "title": "Power and cooling capacity management for data centers (White Paper 150)",
        "site": "Schneider Electric",
        "why": "Stranded, spare, idle, and safety margin capacity, and why capacity is managed by rack."
      },
      {
        "url": "https://www.coresite.com/blog/colocation-pricing-how-it-works-and-why-connectivity-matters",
        "title": "Colocation pricing: how it works and why connectivity matters",
        "site": "CoreSite",
        "why": "Space, power, connectivity, and services, and how power is billed."
      },
      {
        "url": "https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf",
        "title": "Data centers primer",
        "site": "CRE Finance Council",
        "why": "Hyperscale, wholesale, and retail models, lease types, and equipment lead times."
      }
    ]
  },
  "dcc-proc": {
    "docs": [
      {
        "url": "https://www.cips.org/intelligence-hub/glossary-of-terms",
        "title": "Glossary of procurement terms",
        "site": "CIPS",
        "why": "One page that defines RFI, RFP, RFQ, TCO, three-way match, OTIF, and more."
      },
      {
        "url": "https://www.acquisition.gov/far/2.101",
        "title": "FAR 2.101 Definitions",
        "site": "Acquisition.gov",
        "why": "Exact US federal definitions, including change order and sole source acquisition."
      },
      {
        "url": "https://www.acquisition.gov/far/11.501",
        "title": "FAR 11.501 Liquidated damages policy",
        "site": "Acquisition.gov",
        "why": "When delay damages are appropriate and why they are not penalties."
      },
      {
        "url": "https://ww3.rics.org/uk/en/journals/construction-journal/what-is-owner-furnished-contractor-installed-procurement.html",
        "title": "What is owner-furnished, contractor-installed procurement?",
        "site": "RICS",
        "why": "OFCI for data center equipment, with its benefits and risks."
      },
      {
        "url": "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/three-way-matching-policies",
        "title": "Three-way matching policies",
        "site": "Microsoft Learn",
        "why": "How an ERP matches invoices to PO lines and receipts."
      }
    ]
  },
  "dcc-supply": {
    "docs": [
      {
        "url": "https://www.trade.gov/know-your-incoterms",
        "title": "Know your Incoterms",
        "site": "International Trade Administration",
        "why": "All 11 Incoterms 2020 rules and what they do not cover."
      },
      {
        "url": "https://ecampusontario.pressbooks.pub/fundamentalsopsmgmt/chapter/8-5-inventory-models-for-certain-demand-economic-order-quantity-eoq-model/",
        "title": "Economic order quantity model",
        "site": "eCampusOntario open textbook",
        "why": "EOQ with a worked example."
      },
      {
        "url": "https://scm.ncsu.edu/scm-articles/article/safety-stock-analysis-inventory-management-models-a-tutorial",
        "title": "Safety stock analysis",
        "site": "NC State Supply Chain Resource Cooperative",
        "why": "Reorder point and safety stock."
      },
      {
        "url": "https://help.nmfta.org/hc/en-us/articles/38930897853851-Classification-FAQ-What-is-a-freight-class",
        "title": "What is a freight class?",
        "site": "NMFTA",
        "why": "The four characteristics that set NMFC class."
      },
      {
        "url": "https://www.fmc.gov/detention-and-demurrage/",
        "title": "Detention and demurrage",
        "site": "Federal Maritime Commission",
        "why": "The difference between the two port charges."
      }
    ]
  },
  "dcc-analysis": {
    "docs": [
      {
        "url": "https://support.microsoft.com/en-us/excel/functions/xlookup-function",
        "title": "XLOOKUP function",
        "site": "Microsoft Support",
        "why": "Arguments, defaults, and examples."
      },
      {
        "url": "https://support.microsoft.com/en-us/excel/overview-of-pivottables-and-pivotcharts",
        "title": "Overview of PivotTables and PivotCharts",
        "site": "Microsoft Support",
        "why": "What a PivotTable does and when to use one."
      },
      {
        "url": "https://www.postgresql.org/docs/current/tutorial-join.html",
        "title": "Joins between tables",
        "site": "PostgreSQL documentation",
        "why": "Inner and outer joins with examples."
      },
      {
        "url": "https://www.postgresql.org/docs/current/tutorial-window.html",
        "title": "Window functions",
        "site": "PostgreSQL documentation",
        "why": "Aggregates that keep every row."
      },
      {
        "url": "https://learn.microsoft.com/en-us/power-bi/fundamentals/power-bi-overview",
        "title": "What is Power BI?",
        "site": "Microsoft Learn",
        "why": "The parts of Power BI, for postings that name it."
      }
    ]
  },
  "dcc-interview": {
    "docs": [
      {
        "url": "https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips",
        "title": "Interview tips",
        "site": "Microsoft Careers",
        "why": "The STAR(R) format and what Microsoft interviews look for."
      },
      {
        "url": "https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices",
        "title": "A guide to structured interviewing",
        "site": "Google re:Work",
        "why": "How structured interviews and rubrics work."
      },
      {
        "url": "https://www.coresite.com/about/careers",
        "title": "Careers",
        "site": "CoreSite",
        "why": "CoreSite's six values."
      },
      {
        "url": "https://vantage-dc.com/company/careers",
        "title": "Careers",
        "site": "Vantage Data Centers",
        "why": "Trust, accountability, respect, and agility, with definitions."
      },
      {
        "url": "https://aligneddc.com/about-aligned/",
        "title": "About",
        "site": "Aligned Data Centers",
        "why": "The seven values of the Aligned DNA."
      }
    ]
  },
  "network#open": { videos: [
      { id: "AlkDbnbv7dk", title: "What happens when you type a URL into your browser?", channel: "ByteByteGo", seconds: 320, published: "2022-06-14", why: "The whole request in five minutes: the parts of a URL, the DNS lookup and its caches, the connection, the HTTP request and response, and rendering." }
    ] },
  "network#dns": { videos: [
      { id: "xf01fJQsagQ", title: "DNS 101 Miniseries #3 - How DNS actually works ... walking the tree", channel: "LearnCantrill", seconds: 526, published: "2022-10-05", qs: [
          "net-01"
        ], why: "Follows one query from the root servers to the TLD servers, then to the domain's name servers and the authoritative zone." }
    ] },
  "network#handshake": { videos: [
      { id: "JFch3ctY6nE", title: "TCP - 12 simple ideas to explain the Transmission Control Protocol", channel: "Practical Networking", seconds: 2645, published: "2023-02-06", start: 1490, qs: [
          "net-05",
          "net-07"
        ], why: "Starts at the handshake: SYN, SYN-ACK, and ACK with sequence numbers, then how FIN closes a connection and RST ends one at once." },
      { id: "b1K0CNYxtC0", title: "How do I fix Connection refused or Connection timed out errors when connecting to an EC2 instance?", channel: "Amazon Web Services", seconds: 533, published: "2023-07-07", qs: [
          "net-08"
        ], why: "From the AWS Knowledge Center: check the status checks and network settings, then fix the instance with EC2 Serial Console, Session Manager, or the AWSSupport-TroubleshootSSH runbook." }
    ] },
  "network#tls": { videos: [
      { id: "j9QmMEWmcfo", title: "SSL, TLS, HTTPS Explained", channel: "ByteByteGo", seconds: 354, published: "2022-12-08", qs: [
          "net-19",
          "net-31",
          "net-32"
        ], why: "The TLS hello exchange, the server certificate, and the key exchange that sets up the session key." }
    ] },
  "network#http": { videos: [
      { id: "qmpUfWN7hh4", title: "HTTP Status Codes Explained In 5 Minutes", channel: "ByteByteGo", seconds: 306, published: "2023-10-12", qs: [
          "net-13",
          "net-33",
          "dops-15"
        ], why: "The five classes of status codes and the common codes in each, so you can tell a client error from a server error at a glance." }
    ] },
  "network#cidr": { videos: [
      { id: "BWZ-MHIhqjM", title: "What is Subnetting? - Subnetting Mastery - Part 1 of 7", channel: "Practical Networking", seconds: 517, published: "2018-05-22", qs: [
          "net-36"
        ], why: "CIDR notation and subnet masks, and how to find a block's size, network address, broadcast address, and usable hosts." }
    ] },
  "network#layers": { videos: [
      { id: "0y6FtKsg6J4", title: "What is OSI Model | Real World Examples", channel: "ByteByteGo", seconds: 285, published: "2022-12-23", qs: [
          "net-38"
        ], why: "The seven layers, following real data as each layer adds its header on the way out and removes it on the way in." }
    ] },
  "network#dig": { videos: [
      { id: "_6aL4m8aDjc", title: "How to Use the dig Command in Linux | DNS Lookup Tutorial", channel: "Learn Linux TV", seconds: 856, published: "2024-12-27", qs: [
          "net-27"
        ], why: "Hands-on dig: A, MX, TXT, and NS records, asking one name server, +short, and reading the TTL in an answer." }
    ] },
  "linux#boot": { videos: [
      { id: "XpFsMB6FoOs", title: "How Does Linux Boot Process Work?", channel: "ByteByteGo", seconds: 284, published: "2023-12-12", qs: [
          "lin-01"
        ], why: "The boot chain in five minutes: BIOS or UEFI, GRUB, the kernel, and systemd bringing the system up." }
    ] },
  "linux#load": { videos: [
      { id: "4bJmzHh4pg0", title: "How to Interpret Load Average in Linux (Linux Crash Course Series)", channel: "Learn Linux TV", seconds: 922, published: "2022-08-16", qs: [
          "lin-02"
        ], why: "What the three load average numbers mean and how to judge them against the number of CPUs." }
    ] },
  "linux#full": { videos: [
      { id: "ZjqF6aJBAKc", title: "How to find and free up Linux disk space | RHEL Field Guide", channel: "Red Hat", seconds: 409, published: "2026-04-22", qs: [
          "lin-04"
        ], why: "Works a \"No space left on device\" error: df to confirm, du and sort to find what grew, find for large files." },
      { id: "6KjMlm8hhFA", title: "Linux inodes Explained", channel: "tutoriaLinux", seconds: 533, published: "2020-12-01", qs: [
          "lin-03"
        ], why: "What an inode is and what it holds. Pair it with df -i from the reading list: a disk can run out of inodes before it runs out of space." }
    ] },
  "linux#logs": { videos: [
      { id: "LNnGV8pmROk", title: "How to use Linux log files for troubleshooting errors | RHEL Field Guide", channel: "Red Hat", seconds: 450, published: "2026-07-07", qs: [
          "lin-11"
        ], why: "Debugs a web service that will not start, using systemctl and journalctl, then the classic log files." }
    ] },
  "linux#perms": { videos: [
      { id: "cBeHlHlIf5c", title: "Linux file permissions and chmod explained | RHEL Field Guide", channel: "Red Hat", seconds: 755, published: "2026-06-23", qs: [
          "lin-25"
        ], why: "Reads ls -l output, explains owner, group, and other, and the octal numbers behind chmod." }
    ] },
  "linux#pubkey": { videos: [
      { id: "R38SqEtYM9Y", title: "How do I fix \"Permission denied (publickey)\" or \"Authentication failed, permission denied\" errors?", channel: "Amazon Web Services", seconds: 411, published: "2024-06-12", qs: [
          "lin-07"
        ], why: "From the AWS Knowledge Center: how to fix the SSH key error on an EC2 instance. The matching article is in the reading list below." }
    ] },
  "db#failover": { videos: [
      { id: "mPVb-ljT-vA", title: "Recent enhancements in Amazon RDS Multi-AZ with two readable standbys - AWS Database in 15", channel: "AWS Developers", seconds: 1026, published: "2023-04-27", qs: [
          "db-01"
        ], why: "A Multi-AZ instance with one standby that only takes over on failure, against a Multi-AZ cluster with two readable standbys. Pair it with the read replica page for read scaling." },
      { id: "0IeLKyBl3CM", title: "AWS re:Invent 2020: Amazon Aurora storage demystified", channel: "AWS Events", seconds: 1457, published: "2021-02-05", qs: [
          "db-26"
        ], why: "The Aurora storage team explains the volume behind \"6 copies across 3 Availability Zones\": how writes flow, scaling, and durability (from about 19:05)." }
    ] },
  "db#pool": { videos: [
      { id: "0qyuSZm4i3E", title: "Why do I get the \"Too many connections\" error when connecting to my Amazon Aurora MySQL instance?", channel: "Amazon Web Services", seconds: 264, published: "2025-07-29", qs: [
          "db-04",
          "db-34"
        ], why: "From the AWS Knowledge Center: count open connections, stop idle ones, then raise max_connections or scale. For pooling, see RDS Proxy below." }
    ] },
  "db#slowcase": { videos: [
      { id: "oNXy2GZ-phQ", title: "Amazon CloudWatch Database Insights", channel: "Amazon Web Services", seconds: 580, published: "2025-03-04", qs: [
          "db-24"
        ], why: "A tour of Database Insights, which replaced the Performance Insights dashboard (the Performance Insights API still works): database load, the top SQL, and operating system processes." },
      { id: "_r_SyJaJLFo", title: "How do I troubleshoot a slow-running query and improve my query performance in Amazon RDS for MySQL?", channel: "Amazon Web Services", seconds: 293, published: "2025-02-20", qs: [
          "db-20"
        ], why: "Metrics, the slow query log, the process list, and EXPLAIN to check index use. It shows the Performance Insights dashboard, which Database Insights has since replaced. The Performance Insights API still works." }
    ] },
  "web#ddb-throttle": { videos: [
      { id: "OhKVFQBYnYY", title: "Understanding and Avoiding DynamoDB Throttling - Amazon DynamoDB Nuggets", channel: "Amazon Web Services", seconds: 314, published: "2023-07-12", qs: [
          "db-14"
        ], why: "Table-level throttling (not enough capacity) against partition-level throttling (a hot key), and how to tell them apart." }
    ] },
  "web#ddb-keys": { videos: [
      { id: "BkEu7zBWge8", title: "DynamoDB Indexes: Making the right choice between GSI and LSI - Amazon DynamoDB Nuggets", channel: "Amazon Web Services", seconds: 362, published: "2023-04-14", qs: [
          "db-28"
        ], why: "How to choose between a GSI and an LSI, and the one reason to pick an LSI: strongly consistent reads." }
    ] },
  "db#migrate": { videos: [
      { id: "vqgSdD5vkS0", title: "How do I migrate to an Amazon RDS or Aurora MySQL DB instance using AWS DMS?", channel: "Amazon Web Services", seconds: 308, published: "2021-12-20", qs: [
          "db-31"
        ], why: "A DMS migration end to end: replication instance, endpoints, the task and its migration type (2:43), and monitoring." }
    ] },
  "dct-hw": {
    "videos": [
      {
        "id": "fJPXTlccB1g",
        "title": "How enterprise servers work (inside a Dell PowerEdge)",
        "channel": "The 7th Minute",
        "seconds": 391,
        "published": "2026",
        "why": "Start here: what sits inside a rack server, and why fans, power and drives have spares."
      },
      {
        "id": "dSHil-hO2cg",
        "title": "Dell PowerEdge R760: Remove/Install DIMM",
        "channel": "Dell Enterprise Support",
        "seconds": 75,
        "published": "2025",
        "why": "The hand movements for a memory module. No speech."
      },
      {
        "id": "ipCW-OpIh0I",
        "title": "Dell PowerEdge R760: Remove/Install Processor and Heatsink",
        "channel": "Dell Enterprise Support",
        "seconds": 216,
        "published": "2025",
        "why": "Heat sink and processor out and back, with new thermal paste. No speech."
      },
      {
        "id": "pVAfApShuAI",
        "title": "Dell PowerEdge R750: Remove/Install PSU",
        "channel": "Dell Enterprise Support",
        "seconds": 35,
        "published": "2025",
        "why": "A power supply out and in, in half a minute."
      }
    ],
    "docs": [
      {
        "title": "Identify key hardware of a data center (Microsoft Learn, 26 min)",
        "url": "https://learn.microsoft.com/en-us/training/modules/identify-key-hardware-it-infrastructure-components/",
        "why": "Overview of servers, storage and network. No repair steps. Opens without an account."
      }
    ]
  },
  "dct-diag": {
    "videos": [
      {
        "id": "BmbMqDngW7c",
        "title": "No POST on Your PowerEdge Server",
        "channel": "Dell Enterprise Support",
        "seconds": 270,
        "published": "2025",
        "why": "The best one for the question that reports name most: drain the power, take parts out in groups, go down to the minimum, then swap one part at a time."
      },
      {
        "id": "nwm_tgCqK-s",
        "title": "No Power on Your PowerEdge Server",
        "channel": "Dell Enterprise Support",
        "seconds": 104,
        "published": "2025",
        "why": "The server shows no reaction at all to the power button."
      },
      {
        "id": "6UYEzboCytw",
        "title": "No Video on Your PowerEdge Server",
        "channel": "Dell Enterprise Support",
        "seconds": 136,
        "published": "2025",
        "why": "The server runs, but the screen stays dark."
      },
      {
        "id": "fkYUqPvMFJg",
        "title": "PowerEdge: How to View or Clear the System Event Log",
        "channel": "Dell Enterprise Support",
        "seconds": 160,
        "published": "2024",
        "why": "Open, download and clear the event log in iDRAC. Save it in the ticket before anybody clears it.",
        "start": 58
      }
    ],
    "docs": []
  },
  "dct-stor": {
    "videos": [
      {
        "id": "5E16qftlfRY",
        "title": "RAID - CompTIA A+ 220-1201 - 3.4",
        "channel": "Professor Messer",
        "seconds": 488,
        "published": "2025",
        "why": "The RAID levels, explained for beginners."
      },
      {
        "id": "ryucF6eq--g",
        "title": "Introduction To Replacing Raid Hard Drives",
        "channel": "Dell Enterprise Support",
        "seconds": 454,
        "published": "2021",
        "why": "A replacement needs the same interface, and the same or a larger capacity. The summary starts at 6:51."
      },
      {
        "id": "Jg2__aorpMk",
        "title": "PowerEdge: How to physically replace a HDD QuickTips",
        "channel": "Dell Enterprise Support",
        "seconds": 106,
        "published": "2021",
        "why": "Set the drive offline, then swap it. The software shown is being retired."
      }
    ],
    "docs": []
  },
  "dct-safe": {
    "videos": [
      {
        "id": "sDlVVU3oAlA",
        "title": "Managing Electrostatic Discharge - CompTIA A+ 220-1202 - 4.4",
        "channel": "Professor Messer",
        "seconds": 328,
        "published": "2025",
        "why": "Static damage, strap, mat and bags. At work, use the marked ground point of the site. \"Unplug first\" is for PCs."
      },
      {
        "id": "MaZm7bcOA6A",
        "title": "ESD Wrist Straps: DO's & DON'Ts for Proper ESD Protection",
        "channel": "SCS",
        "seconds": 190,
        "published": "2026",
        "why": "How to wear and ground a wrist strap. From a maker of such products."
      },
      {
        "id": "i_-r-U5d6Xs",
        "title": "Lifting, Moving and Installing Data Center Equipment",
        "channel": "HSM Learning",
        "seconds": 353,
        "published": "2026",
        "start": 74,
        "why": "Server weights, team lifts, server lifts, heavy gear low, stabilizer out."
      }
    ],
    "docs": []
  },
  "dct-rack": {
    "videos": [
      {
        "id": "-zwnwdOtt0o",
        "title": "Inside a Data Center Rack: Servers, Switches, Power & Cabling Explained",
        "channel": "NexLayer Tech",
        "seconds": 661,
        "published": "2026",
        "why": "What is in a rack. The A and B power feeds begin at 5:37, the cables at 6:31."
      },
      {
        "id": "Tkbunnk58wM",
        "title": "Dell PowerEdge R740: How to Rack a Server, Sliding Rails",
        "channel": "Cloud Ninjas",
        "seconds": 253,
        "published": "2023",
        "why": "Fitting the rails and setting a 2U server into the rack."
      },
      {
        "id": "FWpWU9tiKs4",
        "title": "Data Center Redundancy Explained: N, N+1, and 2N Systems",
        "channel": "MEP Academy",
        "seconds": 426,
        "published": "2026",
        "why": "What the words for spare power and cooling mean."
      }
    ],
    "docs": []
  },
  "dct-fiber": {
    "videos": [
      {
        "id": "7b4RkdITO4Q",
        "title": "Interface Issues - CompTIA Network+ N10-009 - 5.2",
        "channel": "Professor Messer",
        "seconds": 568,
        "published": "2024",
        "why": "A port that is down or has errors: CRC, err-disabled, admin down. Start with the cable."
      },
      {
        "id": "o4QgSQ5lhUU",
        "title": "Single Mode vs Multi Mode Fibers: Understanding the Differences",
        "channel": "EXFO Tube",
        "seconds": 145,
        "published": "2023",
        "why": "Why the two kinds of fiber don't mix. Careful: at 1:54 it says the plugs are not compatible, but a wrong cord can be plugged in."
      },
      {
        "id": "PNoqhs5QvFw",
        "title": "Fiber Connectors - CompTIA Network+ N10-009 - 1.5",
        "channel": "Professor Messer",
        "seconds": 235,
        "published": "2024",
        "why": "How to tell LC, SC, ST and MPO apart."
      },
      {
        "id": "sPPffk8808c",
        "title": "Fiber Questions: Cleaning and Inspection",
        "channel": "FlukeNetworksVideo",
        "seconds": 456,
        "published": "2020",
        "why": "Inspect, clean, inspect again. The short version ends at 1:10. From a maker of the tools."
      },
      {
        "id": "L9sNUPDYUK0",
        "title": "Guide to Terminating Unshielded Cat6/6A Pass Through RJ45 Connector",
        "channel": "trueCABLE",
        "seconds": 712,
        "published": "2021",
        "why": "How a plug goes on a copper cable. One employer asked for this in the interview. From a seller of cables."
      }
    ],
    "docs": []
  },
  "dct-optic": {
    "videos": [
      {
        "id": "0aMmwkiuT0o",
        "title": "Network Transceivers - CompTIA Network+ N10-009 - 1.5",
        "channel": "Professor Messer",
        "seconds": 291,
        "published": "2024",
        "why": "SFP, SFP+, QSFP and QSFP+. The newer types for 25, 100 and 400 gigabit are missing."
      },
      {
        "id": "_IeIUxDe1fo",
        "title": "Hardware Issues - CompTIA Network+ N10-009 - 5.2",
        "channel": "Professor Messer",
        "seconds": 453,
        "published": "2024",
        "start": 207,
        "why": "Wrong optics, and when the received light is too weak."
      }
    ],
    "docs": []
  },
  "dct-board": {
    "videos": [
      {
        "id": "5oe5yaOJsCE",
        "title": "Dell PowerEdge R760: Remove/Install System Board",
        "channel": "Dell Enterprise Support",
        "seconds": 277,
        "published": "2025",
        "why": "The board itself, out and in. No speech, and most parts are already removed."
      }
    ],
    "docs": []
  },
  "dct-vlan": {
    "videos": [
      {
        "id": "jC6MJTh9fRE",
        "title": "VLAN Explained",
        "channel": "PowerCert Animated Videos",
        "seconds": 278,
        "published": "2018",
        "why": "What a VLAN is, with moving pictures."
      },
      {
        "id": "ATbzbST_OIw",
        "title": "VLANs and Trunking - CompTIA Network+ N10-009 - 2.2",
        "channel": "Professor Messer",
        "seconds": 749,
        "published": "2024",
        "why": "Trunks and tags between switches. Stop at 7:12, because phones come after that."
      }
    ],
    "docs": []
  },
  "dct-switch": {
    "videos": [
      {
        "id": "-BzbcDQ0FBI",
        "title": "Using Putty to connect to the console port of a Network Device",
        "channel": "Erik Pederstuen",
        "seconds": 134,
        "published": "2014",
        "why": "PuTTY, serial, the right COM port, then Enter. Old screens, same steps."
      },
      {
        "id": "xjc7WLBb-nI",
        "title": "Spine and Leaf network architecture explained",
        "channel": "NETWORKING WITH H",
        "seconds": 244,
        "published": "2020",
        "why": "What a spine and a leaf are. From a seller of courses."
      }
    ],
    "docs": []
  },
  "dct-pxe": {
    "videos": [
      {
        "id": "Dm2k4H03L0s",
        "title": "DHCP and PXE",
        "channel": "ITFreeTraining",
        "seconds": 342,
        "published": "2020",
        "why": "How a server without a system gets an address and a boot file."
      }
    ],
    "docs": []
  },
  "dct-cli": {
    "videos": [
      {
        "id": "3redTP2Zkeg",
        "title": "Linux Hardware Commands: How To Inspect Hardware on A Linux Instance",
        "channel": "Akamai Developers",
        "seconds": 897,
        "published": "2023",
        "start": 260,
        "why": "lspci, lshw -short, lscpu and lsblk on a real system. Skip the part on HTML."
      },
      {
        "id": "kIDd9FIrSIc",
        "title": "dmesg on Raspberry Pi: Read Kernel Logs and Troubleshoot Errors",
        "channel": "Pi Made Simple",
        "seconds": 366,
        "published": "2026",
        "start": 235,
        "why": "dmesg -T, search for a device, and show only errors."
      }
    ],
    "docs": [
      {
        "title": "ethtool manual page",
        "url": "https://man7.org/linux/man-pages/man8/ethtool.8.html",
        "why": "Link, speed and errors of a network port. No good video was found."
      },
      {
        "title": "dmesg manual page",
        "url": "https://man7.org/linux/man-pages/man1/dmesg.1.html",
        "why": "The options, and the levels from emergency to debug."
      }
    ]
  },
  "dct-decom": {
    "videos": [
      {
        "id": "Bq3LXJyvfEs",
        "title": "Decommissioning Servers & Switches in a Cluster",
        "channel": "InfraTech Explorer",
        "seconds": 220,
        "published": "2025",
        "why": "Real work on the floor: serial numbers, power off, cables, rails, blanks. Nothing on wiping data."
      },
      {
        "id": "9vZbY7-XH5k",
        "title": "NIST 800-88 Explained: How to Sanitize Every Type of Device",
        "channel": "Cybercrunch",
        "seconds": 127,
        "published": "2026",
        "why": "Clear, purge and destroy in revision 2. Overwriting an SSD can miss cells. From a company that destroys drives."
      }
    ],
    "docs": []
  },
  "dct-request": {
    "videos": [
      {
        "id": "EqsGDpCS4XI",
        "title": "What's a Cross Connect in a Data Center?",
        "channel": "CoreSite",
        "seconds": 89,
        "published": "2025",
        "why": "What a cross-connect is, in 90 seconds, from an operator."
      }
    ],
    "docs": []
  },
  "dct-shift": {
    "videos": [
      {
        "id": "Q-kUrBRbRUg",
        "title": "My Daily Tasks As A Data Center Technician At Google (2025 Edition)",
        "channel": "Brittany Gates",
        "seconds": 701,
        "published": "2025",
        "why": "A day of a technician at Google who builds networks. The best part is 1:23 to 3:44."
      },
      {
        "id": "NhMAOg79R2M",
        "title": "Meet Lou, Data Center Technician",
        "channel": "Amazon Web Services",
        "seconds": 104,
        "published": "2021",
        "why": "A technician at AWS about the job. Made for recruiting, so it shows the good side."
      }
    ],
    "docs": []
  },
  "dct-hire": {
    "videos": [
      {
        "id": "_Q8FyqI4a9M",
        "title": "Data Centered: Dallin, Tasha, Fidel",
        "channel": "Amazon Web Services",
        "seconds": 334,
        "published": "2024",
        "why": "Three people at AWS who changed careers. The work itself: 2:23 to 3:57. Made for recruiting."
      }
    ],
    "docs": [
      {
        "title": "Interview prep guide for data center technicians",
        "url": "https://www.google.com/about/careers/applications/candidate-prep/dcto",
        "why": "The only official guide for this job that we found. It fits other employers too."
      },
      {
        "title": "AWS Data Center Foundations (AWS on Coursera, 5 to 6 hours)",
        "url": "https://www.coursera.org/learn/aws-data-center-foundations",
        "why": "A free course by AWS that names this job. Take module 4, then 5, then 1. Skip 6, which is for another job. It asks you to log in."
      }
    ]
  },
  "dct-practice": {
    "videos": [
      {
        "id": "tTDm1xYQcgQ",
        "title": "How Daryl Went From Laid Off to Data Center Tech at AWS",
        "channel": "Tech With Wali Highlights",
        "seconds": 1350,
        "published": "2026",
        "why": "An offer from AWS in spite of missed answers. Watch 5:41 to 8:09 and 15:11 to 16:07. The rest sells a course."
      },
      {
        "id": "t6EoRyc1NPw",
        "title": "Advice from a technician who interviews candidates",
        "channel": "Brittany Gates",
        "seconds": 73,
        "published": "2025",
        "why": "Be very good at finding faults in hardware and in networks."
      }
    ],
    "docs": []
  },
  "dco-ups": {
    "videos": [
      {
        "id": "uz6unYab6G0",
        "title": "How Data Center UPS Systems Work",
        "channel": "MEP Academy",
        "seconds": 395,
        "published": "2026",
        "why": "Rectifier, batteries and inverter."
      }
    ],
    "docs": []
  },
  "dco-gen": {
    "videos": [
      {
        "id": "Y_8P3wzxsqY",
        "title": "Data Center Power Flow: From Utility Grid to Server Rack",
        "channel": "MEP Academy",
        "seconds": 465,
        "published": "2026",
        "why": "The whole way of the power, with the generator in it."
      }
    ],
    "docs": []
  },
  "dco-chill": {
    "videos": [
      {
        "id": "rUiYdpODxJI",
        "title": "Data Center Chilled Water Systems Explained",
        "channel": "MEP Academy",
        "seconds": 404,
        "published": "2026",
        "why": "How chillers, pumps and air units carry the heat away."
      }
    ],
    "docs": []
  }
};

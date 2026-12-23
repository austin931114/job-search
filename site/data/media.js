// Videos and reading for study guide sections, keyed by guide section id. Video qs lists the quiz questions each video explains.
window.MEDIA = {
  "sup-net": {
    "videos": [
      {
        "id": "AlkDbnbv7dk",
        "title": "What happens when you type a URL into your browser?",
        "channel": "ByteByteGo",
        "seconds": 320,
        "published": "2022-06-14",
        "why": "The whole request in five minutes: the parts of a URL, the DNS lookup and its caches, the connection, the HTTP request and response, and rendering."
      },
      {
        "id": "xf01fJQsagQ",
        "title": "DNS 101 Miniseries #3 - How DNS actually works ... walking the tree",
        "channel": "LearnCantrill",
        "seconds": 526,
        "published": "2022-10-05",
        "qs": [
          "net-01"
        ],
        "why": "Follows one query from the root servers to the TLD servers, then to the domain's name servers and the authoritative zone."
      },
      {
        "id": "JFch3ctY6nE",
        "title": "TCP - 12 simple ideas to explain the Transmission Control Protocol",
        "channel": "Practical Networking",
        "seconds": 2645,
        "published": "2023-02-06",
        "start": 1490,
        "qs": [
          "net-05",
          "net-07"
        ],
        "why": "Starts at the handshake: SYN, SYN-ACK, and ACK with sequence numbers, then how FIN closes a connection and RST ends one at once."
      },
      {
        "id": "j9QmMEWmcfo",
        "title": "SSL, TLS, HTTPS Explained",
        "channel": "ByteByteGo",
        "seconds": 354,
        "published": "2022-12-08",
        "qs": [
          "net-19",
          "net-31",
          "net-32"
        ],
        "why": "The TLS hello exchange, the server certificate, and the key exchange that sets up the session key."
      },
      {
        "id": "qmpUfWN7hh4",
        "title": "HTTP Status Codes Explained In 5 Minutes",
        "channel": "ByteByteGo",
        "seconds": 306,
        "published": "2023-10-12",
        "qs": [
          "net-13",
          "net-33",
          "net-34"
        ],
        "why": "The five classes of status codes and the common codes in each, so you can tell a client error from a server error at a glance."
      },
      {
        "id": "BWZ-MHIhqjM",
        "title": "What is Subnetting? - Subnetting Mastery - Part 1 of 7",
        "channel": "Practical Networking",
        "seconds": 517,
        "published": "2018-05-22",
        "qs": [
          "net-36"
        ],
        "why": "CIDR notation and subnet masks, and how to find a block's size, network address, broadcast address, and usable hosts."
      },
      {
        "id": "0y6FtKsg6J4",
        "title": "What is OSI Model | Real World Examples",
        "channel": "ByteByteGo",
        "seconds": 285,
        "published": "2022-12-23",
        "qs": [
          "net-38"
        ],
        "why": "The seven layers, following real data as each layer adds its header on the way out and removes it on the way in."
      },
      {
        "id": "_6aL4m8aDjc",
        "title": "How to Use the dig Command in Linux | DNS Lookup Tutorial",
        "channel": "Learn Linux TV",
        "seconds": 856,
        "published": "2024-12-27",
        "qs": [
          "net-27"
        ],
        "why": "Hands-on dig: A, MX, TXT, and NS records, asking one name server, +short, and reading the TTL in an answer."
      },
      {
        "id": "b1K0CNYxtC0",
        "title": "How do I fix Connection refused or Connection timed out errors when connecting to an EC2 instance?",
        "channel": "Amazon Web Services",
        "seconds": 533,
        "published": "2023-07-07",
        "qs": [
          "net-08"
        ],
        "why": "From the AWS Knowledge Center: check the status checks and network settings, then fix the instance with EC2 Serial Console, Session Manager, or the AWSSupport-TroubleshootSSH runbook."
      }
    ],
    "docs": [
      {
        "url": "https://aws.amazon.com/blogs/mobile/what-happens-when-you-type-a-url-into-your-browser/",
        "title": "What happens when you type a URL into your browser?",
        "site": "AWS blog",
        "why": "The same interview question in writing: DNS lookup, the TCP connection, TLS, the HTTP request, and the response."
      },
      {
        "url": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-dns-service.html",
        "title": "How internet traffic is routed to your website or web application",
        "why": "One lookup step by step: resolver, root server, .com TLD server, Route 53 name servers, and caching for the TTL."
      },
      {
        "url": "https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/three-way-handshake-via-tcpip",
        "title": "The three-way handshake via TCP/IP",
        "site": "Microsoft Learn",
        "why": "A real SYN, SYN-ACK, ACK capture frame by frame, with what each TCP flag means."
      },
      {
        "url": "https://www.cloudflare.com/learning/ssl/what-happens-in-a-tls-handshake/",
        "title": "What happens in a TLS handshake?",
        "site": "Cloudflare Learning Center",
        "why": "The handshake steps in plain language, what TLS 1.3 changes, and how the client checks the certificate."
      },
      {
        "url": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status",
        "title": "HTTP response status codes",
        "why": "Every standard status code by class, with a short description of each."
      },
      {
        "url": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html",
        "title": "Troubleshoot your Application Load Balancers",
        "why": "Likely causes of each load balancer error, such as 502, 503, and 504. This is how status codes appear in support cases."
      },
      {
        "url": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html",
        "title": "Subnet CIDR blocks",
        "why": "Subnet sizes from /28 to /16, and the five addresses AWS reserves in every subnet."
      },
      {
        "url": "https://everything.curl.dev/usingcurl/verbose/",
        "title": "curl: verbose output",
        "site": "everything curl (curl project)",
        "why": "How to read curl -v: the connection and TLS lines, then every request and response header."
      }
    ]
  },
  "sup-linux": {
    "videos": [
      {
        "id": "XpFsMB6FoOs",
        "title": "How Does Linux Boot Process Work?",
        "channel": "ByteByteGo",
        "seconds": 284,
        "published": "2023-12-12",
        "qs": [
          "lin-01"
        ],
        "why": "The boot chain in five minutes: BIOS or UEFI, GRUB, the kernel, and systemd bringing the system up."
      },
      {
        "id": "4bJmzHh4pg0",
        "title": "How to Interpret Load Average in Linux (Linux Crash Course Series)",
        "channel": "Learn Linux TV",
        "seconds": 922,
        "published": "2022-08-16",
        "qs": [
          "lin-02"
        ],
        "why": "What the three load average numbers mean and how to judge them against the number of CPUs."
      },
      {
        "id": "ZjqF6aJBAKc",
        "title": "How to find and free up Linux disk space | RHEL Field Guide",
        "channel": "Red Hat",
        "seconds": 409,
        "published": "2026-04-22",
        "qs": [
          "lin-04"
        ],
        "why": "Works a \"No space left on device\" error: df to confirm, du and sort to find what grew, find for large files."
      },
      {
        "id": "6KjMlm8hhFA",
        "title": "Linux inodes Explained",
        "channel": "tutoriaLinux",
        "seconds": 533,
        "published": "2020-12-01",
        "qs": [
          "lin-03"
        ],
        "why": "What an inode is and what it holds. Pair it with df -i from the reading list: a disk can run out of inodes before it runs out of space."
      },
      {
        "id": "LNnGV8pmROk",
        "title": "How to use Linux log files for troubleshooting errors | RHEL Field Guide",
        "channel": "Red Hat",
        "seconds": 450,
        "published": "2026-07-07",
        "qs": [
          "lin-11"
        ],
        "why": "Debugs a web service that will not start, using systemctl and journalctl, then the classic log files."
      },
      {
        "id": "cBeHlHlIf5c",
        "title": "Linux file permissions and chmod explained | RHEL Field Guide",
        "channel": "Red Hat",
        "seconds": 755,
        "published": "2026-06-23",
        "qs": [
          "lin-25"
        ],
        "why": "Reads ls -l output, explains owner, group, and other, and the octal numbers behind chmod."
      },
      {
        "id": "R38SqEtYM9Y",
        "title": "How do I fix \"Permission denied (publickey)\" or \"Authentication failed, permission denied\" errors?",
        "channel": "Amazon Web Services",
        "seconds": 411,
        "published": "2024-06-12",
        "qs": [
          "lin-07"
        ],
        "why": "From the AWS Knowledge Center: how to fix the SSH key error on an EC2 instance. The matching article is in the reading list below."
      }
    ],
    "docs": [
      {
        "url": "https://man7.org/linux/man-pages/man7/bootup.7.html",
        "title": "bootup(7): the systemd boot process",
        "why": "Firmware, boot loader, kernel and initrd, then systemd working through its targets."
      },
      {
        "url": "https://repost.aws/knowledge-center/ec2-linux-kernel-panic-unable-mount",
        "title": "Troubleshoot kernel panic errors in EC2 instances",
        "site": "AWS re:Post Knowledge Center",
        "why": "How AWS Support recovers an instance that cannot boot: attach the root volume to a rescue instance and repair it."
      },
      {
        "url": "https://netflixtechblog.com/linux-performance-analysis-in-60-000-milliseconds-accc10403c55",
        "title": "Linux performance analysis in 60,000 milliseconds",
        "site": "Netflix TechBlog",
        "why": "The first ten commands to run on a slow server, and what to look for in each output."
      },
      {
        "url": "https://www.brendangregg.com/blog/2017-08-08/linux-load-averages.html",
        "title": "Linux load averages: solving the mystery",
        "site": "Brendan Gregg",
        "why": "Why Linux load counts tasks waiting on disk too, so a high load does not always mean busy CPUs."
      },
      {
        "url": "https://man7.org/linux/man-pages/man1/df.1.html",
        "title": "df(1)",
        "why": "The two flags you need: -h for space and -i for inodes."
      },
      {
        "url": "https://docs.aws.amazon.com/ebs/latest/userguide/recognize-expanded-volume-linux.html",
        "title": "Extend the file system after resizing an EBS volume",
        "why": "The EC2 fix for a full disk: growpart, then resize2fs or xfs_growfs."
      },
      {
        "url": "https://man7.org/linux/man-pages/man1/journalctl.1.html",
        "title": "journalctl(1)",
        "why": "The flags for a failed service: -u for one unit, -b for this boot, -p for priority, -f to follow."
      },
      {
        "url": "https://www.redhat.com/en/blog/introduction-chmod",
        "title": "Linux permissions: an introduction to chmod",
        "site": "Red Hat blog",
        "why": "Read, write, and execute on files and directories, and the arithmetic behind 644 and 755."
      },
      {
        "url": "https://repost.aws/knowledge-center/ec2-linux-resolve-ssh-connection-errors",
        "title": "Fix \"Connection refused\" or \"Connection timed out\" errors",
        "site": "AWS re:Post Knowledge Center",
        "why": "For a timeout, check the security group, network ACL, and route table. For a refusal, check that sshd runs and listens on port 22."
      },
      {
        "url": "https://repost.aws/knowledge-center/ec2-linux-fix-permission-denied-errors",
        "title": "Troubleshoot permission errors when I access an EC2 instance",
        "site": "AWS re:Post Knowledge Center",
        "why": "The wrong user name, a missing key in authorized_keys, and permissions on .ssh, with the chmod 700 and 600 fix."
      }
    ]
  },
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
  "sup-db": {
    "videos": [
      {
        "id": "mPVb-ljT-vA",
        "title": "Recent enhancements in Amazon RDS Multi-AZ with two readable standbys - AWS Database in 15",
        "channel": "AWS Developers",
        "seconds": 1026,
        "published": "2023-04-27",
        "qs": [
          "db-01"
        ],
        "why": "A Multi-AZ instance with one standby that only takes over on failure, against a Multi-AZ cluster with two readable standbys. Pair it with the read replica page for read scaling."
      },
      {
        "id": "0IeLKyBl3CM",
        "title": "AWS re:Invent 2020: Amazon Aurora storage demystified",
        "channel": "AWS Events",
        "seconds": 1457,
        "published": "2021-02-05",
        "qs": [
          "db-26"
        ],
        "why": "The Aurora storage team explains the volume behind \"6 copies across 3 Availability Zones\": how writes flow, scaling, and durability (from about 19:05)."
      },
      {
        "id": "0qyuSZm4i3E",
        "title": "Why do I get the \"Too many connections\" error when connecting to my Amazon Aurora MySQL instance?",
        "channel": "Amazon Web Services",
        "seconds": 264,
        "published": "2025-07-29",
        "qs": [
          "db-04",
          "db-34"
        ],
        "why": "From the AWS Knowledge Center: count open connections, stop idle ones, then raise max_connections or scale. For pooling, see RDS Proxy below."
      },
      {
        "id": "oNXy2GZ-phQ",
        "title": "Amazon CloudWatch Database Insights",
        "channel": "Amazon Web Services",
        "seconds": 580,
        "published": "2025-03-04",
        "qs": [
          "db-24"
        ],
        "why": "A tour of Database Insights, which replaced the Performance Insights dashboard (the Performance Insights API still works): database load, the top SQL, and operating system processes."
      },
      {
        "id": "_r_SyJaJLFo",
        "title": "How do I troubleshoot a slow-running query and improve my query performance in Amazon RDS for MySQL?",
        "channel": "Amazon Web Services",
        "seconds": 293,
        "published": "2025-02-20",
        "qs": [
          "db-20"
        ],
        "why": "Metrics, the slow query log, the process list, and EXPLAIN to check index use. It shows the Performance Insights dashboard, which Database Insights has since replaced. The Performance Insights API still works."
      },
      {
        "id": "OhKVFQBYnYY",
        "title": "Understanding and Avoiding DynamoDB Throttling - Amazon DynamoDB Nuggets",
        "channel": "Amazon Web Services",
        "seconds": 314,
        "published": "2023-07-12",
        "qs": [
          "db-14"
        ],
        "why": "Table-level throttling (not enough capacity) against partition-level throttling (a hot key), and how to tell them apart."
      },
      {
        "id": "BkEu7zBWge8",
        "title": "DynamoDB Indexes: Making the right choice between GSI and LSI - Amazon DynamoDB Nuggets",
        "channel": "Amazon Web Services",
        "seconds": 362,
        "published": "2023-04-14",
        "qs": [
          "db-28"
        ],
        "why": "How to choose between a GSI and an LSI, and the one reason to pick an LSI: strongly consistent reads."
      },
      {
        "id": "vqgSdD5vkS0",
        "title": "How do I migrate to an Amazon RDS or Aurora MySQL DB instance using AWS DMS?",
        "channel": "Amazon Web Services",
        "seconds": 308,
        "published": "2021-12-20",
        "qs": [
          "db-31"
        ],
        "why": "A DMS migration end to end: replication instance, endpoints, the task and its migration type (2:43), and monitoring."
      }
    ],
    "docs": [
      {
        "url": "https://aws.amazon.com/rds/features/read-replicas/",
        "title": "Amazon RDS read replicas",
        "site": "AWS",
        "why": "A comparison table of Multi-AZ, Multi-Region, and read replicas: synchronous against asynchronous, availability against read scaling."
      },
      {
        "url": "https://aws.amazon.com/rds/aurora/faqs/",
        "title": "Amazon Aurora FAQs",
        "site": "AWS",
        "why": "The exact numbers: six copies across three Availability Zones. Aurora keeps writing after losing two copies and keeps reading after losing three."
      },
      {
        "url": "https://repost.aws/knowledge-center/rds-cannot-connect",
        "title": "Troubleshoot Amazon RDS connection issues",
        "site": "AWS re:Post Knowledge Center",
        "why": "Security groups, public access, route tables, network ACLs, and DNS or endpoint problems."
      },
      {
        "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html",
        "title": "Amazon RDS Proxy",
        "why": "Pools and reuses connections, queues extra ones during a surge, and keeps application connections open through a failover."
      },
      {
        "url": "https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html",
        "title": "Monitoring DB load with CloudWatch Database Insights",
        "why": "Database load filtered by waits, SQL statements, hosts, or users. It replaced the Performance Insights dashboard. The Performance Insights API still works."
      },
      {
        "url": "https://repost.aws/knowledge-center/rds-mysql-slow-query",
        "title": "Troubleshoot slow queries in RDS for MySQL",
        "site": "AWS re:Post Knowledge Center",
        "why": "The article behind the slow query video, with EXPLAIN and EXPLAIN ANALYZE."
      },
      {
        "url": "https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html",
        "title": "Designing partition keys in DynamoDB",
        "why": "Per-partition limits of 3,000 read units and 1,000 write units per second, and write sharding for hot keys."
      },
      {
        "url": "https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Introduction.Components.html",
        "title": "Components of AWS DMS",
        "why": "Replication instances, endpoints, and tasks, and the three migration types: full load, full load plus CDC, and CDC only."
      },
      {
        "url": "https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html",
        "title": "Ongoing replication with AWS DMS",
        "why": "How DMS reads changes from the source transaction log, and how to start from a chosen point."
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
      }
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
          "bd-04",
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
  "ana-sql": {
    "docs": [
      {
        "title": "Aggregate functions (WHERE and HAVING)",
        "url": "https://www.postgresql.org/docs/current/tutorial-agg.html"
      },
      {
        "title": "Joins between tables",
        "url": "https://www.postgresql.org/docs/current/tutorial-join.html"
      },
      {
        "title": "Window functions tutorial",
        "url": "https://www.postgresql.org/docs/current/tutorial-window.html"
      },
      {
        "title": "Window function list (ROW_NUMBER, RANK, LAG)",
        "url": "https://www.postgresql.org/docs/current/functions-window.html"
      },
      {
        "title": "Subquery expressions (NOT IN and NULL)",
        "url": "https://www.postgresql.org/docs/current/functions-subquery.html"
      }
    ]
  },
  "ana-stats": {
    "docs": [
      {
        "title": "NIST: critical values and p-values",
        "url": "https://www.itl.nist.gov/div898/handbook/prc/section1/prc131.htm"
      },
      {
        "title": "NIST: confidence limits for the mean",
        "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/eda352.htm"
      },
      {
        "title": "NIST: scatter plots and cause",
        "url": "https://www.itl.nist.gov/div898/handbook/eda/section3/scatterp.htm"
      },
      {
        "title": "OpenIntro Statistics, a free textbook",
        "url": "https://www.openintro.org/book/os/"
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
  "ana-bi": {
    "docs": [
      {
        "title": "Star schema and Power BI",
        "url": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema"
      },
      {
        "title": "Measures in Power BI Desktop",
        "url": "https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-measures"
      },
      {
        "title": "CALCULATE function",
        "url": "https://learn.microsoft.com/en-us/dax/calculate-function-dax"
      },
      {
        "title": "Tableau level of detail expressions",
        "url": "https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_lod_overview.htm"
      },
      {
        "title": "Tableau order of operations",
        "url": "https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm"
      }
    ]
  },
  "ana-case": {
    "docs": [
      {
        "title": "Capital One: 7 tips to ace your case interview",
        "url": "https://www.capitalonecareers.com/7-tips-to-ace-your-case-interview-101"
      },
      {
        "title": "Capital One: cracking the business analyst interview",
        "url": "https://www.capitalonecareers.com/en/cracking-the-business-analyst-interview-students-101-cdev"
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
  "ana-sales": {
    "docs": [
      {
        "title": "Trailhead: configure sales forecasting",
        "url": "https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce"
      },
      {
        "title": "Salesforce: stage to forecast category mapping",
        "url": "https://help.salesforce.com/s/articleView?id=sales.faq_forecasts_category_mapping.htm&type=5"
      },
      {
        "title": "Salesforce: report formats",
        "url": "https://help.salesforce.com/s/articleView?id=analytics.reports_changing_format.htm&type=5"
      },
      {
        "title": "HubSpot for Startups: what is pipeline coverage",
        "url": "https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage"
      },
      {
        "title": "Cisco fiscal 2022 fourth quarter results (ARR and RPO)",
        "url": "https://investor.cisco.com/news/news-details/2022/CISCO-REPORTS-FOURTH-QUARTER-AND-FISCAL-YEAR-2022-EARNINGS/default.aspx"
      },
      {
        "title": "a16z: 16 startup metrics (bookings, revenue, ARR)",
        "url": "https://a16z.com/16-startup-metrics/"
      }
    ]
  },
  "ana-ba": {
    "docs": [
      {
        "title": "The Scrum Guide",
        "url": "https://scrumguides.org/scrum-guide.html"
      },
      {
        "title": "Manifesto for Agile Software Development",
        "url": "https://agilemanifesto.org/"
      },
      {
        "title": "NCUA: interest rate risk supervisory framework",
        "url": "https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0"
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
      }
    ]
  },
  "ana-behav": {
    "docs": [
      {
        "title": "Freddie Mac: values and competencies",
        "url": "https://careers.freddiemac.com/us/en/values-and-competencies"
      },
      {
        "title": "Freddie Mac: competency-based interviewing",
        "url": "https://careers.freddiemac.com/us/en/blogarticle/ask-the-talent-team-what-is-competency-based-interviewing"
      },
      {
        "title": "Capital One: how we work",
        "url": "https://www.capitalonecareers.com/how-we-work"
      }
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
      }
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
  "dai-mod": {
    "docs": [
      {
        "title": "Four-step dimensional design process",
        "url": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/four-4-step-design-process",
        "why": "The order of design decisions from business process to facts."
      },
      {
        "title": "Grain",
        "url": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/",
        "why": "Why the grain is declared first and why grains are never mixed."
      },
      {
        "title": "Type 2: add new row",
        "url": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-2",
        "why": "How type 2 versions use new surrogate keys and administrative columns."
      },
      {
        "title": "Multivalued dimensions and bridge tables",
        "url": "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/multivalued-dimension-bridge-table",
        "why": "Bridge tables for many-to-many and point-in-time constraints."
      },
      {
        "title": "Modeling fact tables in Warehouse",
        "url": "https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-fact-tables",
        "why": "Fact table types and additive, semi-additive, and non-additive measures."
      },
      {
        "title": "Modeling dimension tables in Warehouse",
        "url": "https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-dimension-tables",
        "why": "Surrogate keys, denormalization, hierarchies, SCD types, and special dimensions."
      },
      {
        "title": "Understand star schema and the importance for Power BI",
        "url": "https://learn.microsoft.com/en-us/power-bi/guidance/star-schema",
        "why": "Star schema concepts applied to Power BI semantic models."
      },
      {
        "title": "dbt snapshots",
        "url": "https://docs.getdbt.com/docs/build/snapshots",
        "why": "dbt snapshot configuration, strategies, meta columns, and hard deletes."
      }
    ]
  },
  "dai-pipe": {
    "docs": [
      {
        "title": "Best practices (Airflow)",
        "url": "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html",
        "why": "Idempotent tasks, avoiding now() in tasks, top-level code, and testing DAGs"
      },
      {
        "title": "Timetables (Airflow)",
        "url": "https://airflow.apache.org/docs/apache-airflow/stable/authoring-and-scheduling/timetable.html",
        "why": "CronTriggerTimetable versus CronDataIntervalTimetable and catchup behavior in Airflow 3"
      },
      {
        "title": "Upgrading to Airflow 3",
        "url": "https://airflow.apache.org/docs/apache-airflow/stable/installation/upgrading_to_airflow3.html",
        "why": "Changed defaults, removed SLAs, and the dataset to asset rename"
      },
      {
        "title": "DAGs (Airflow)",
        "url": "https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dags.html",
        "why": "Trigger rules, branching, and depends_on_past"
      },
      {
        "title": "Deferrable operators and triggers (Airflow)",
        "url": "https://airflow.apache.org/docs/apache-airflow/stable/authoring-and-scheduling/deferring.html",
        "why": "How deferral frees worker slots through the triggerer"
      },
      {
        "title": "Incremental models (dbt)",
        "url": "https://docs.getdbt.com/docs/build/incremental-models",
        "why": "is_incremental, unique_key, full refresh, and on_schema_change"
      },
      {
        "title": "Data tests (dbt)",
        "url": "https://docs.getdbt.com/docs/build/data-tests",
        "why": "Generic and singular data tests and how they pass or fail"
      },
      {
        "title": "Manage data quality with pipeline expectations (Databricks)",
        "url": "https://docs.databricks.com/aws/en/ldp/expectations",
        "why": "Warn, drop, and fail actions for Lakeflow pipeline expectations"
      },
      {
        "title": "Constraints (Delta Lake)",
        "url": "https://docs.delta.io/latest/delta-constraints.html",
        "why": "NOT NULL and CHECK constraints on Delta tables"
      }
    ]
  },
  "dai-dbt": {
    "docs": [
      {
        "title": "Configure incremental materializations",
        "url": "https://docs.getdbt.com/docs/build/incremental-models",
        "why": "is_incremental, this, unique_key, full refresh, and on_schema_change."
      },
      {
        "title": "About incremental strategy",
        "url": "https://docs.getdbt.com/docs/build/incremental-strategy",
        "why": "The five built-in strategies and how each applies new rows."
      },
      {
        "title": "Incremental microbatch",
        "url": "https://docs.getdbt.com/docs/build/incremental-microbatch",
        "why": "Time-batched incremental builds with event_time, batch_size, begin, and lookback."
      },
      {
        "title": "Materializations",
        "url": "https://docs.getdbt.com/docs/build/materializations",
        "why": "View, table, incremental, ephemeral, and materialized view with pros and cons."
      },
      {
        "title": "Add data tests to your DAG",
        "url": "https://docs.getdbt.com/docs/build/data-tests",
        "why": "Generic and singular data tests and storing failures."
      },
      {
        "title": "Unit tests",
        "url": "https://docs.getdbt.com/docs/build/unit-tests",
        "why": "Testing model logic on static inputs with given and expect."
      },
      {
        "title": "Add snapshots to your DAG",
        "url": "https://docs.getdbt.com/docs/build/snapshots",
        "why": "Snapshot strategies, meta columns, and hard_deletes."
      },
      {
        "title": "Defer",
        "url": "https://docs.getdbt.com/reference/node-selection/defer",
        "why": "How deferral resolves ref against a state manifest for Slim CI."
      },
      {
        "title": "How we structure our dbt projects",
        "url": "https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview",
        "why": "Staging, intermediate, and marts layers."
      }
    ]
  },
  "dai-strm": {
    "docs": [
      {
        "title": "Spark SQL performance tuning",
        "url": "https://spark.apache.org/docs/latest/sql-performance-tuning.html",
        "why": "Shuffle partitions, broadcast joins, join hints, and adaptive query execution with skew handling."
      },
      {
        "title": "Spark RDD programming guide",
        "url": "https://spark.apache.org/docs/latest/rdd-programming-guide.html",
        "why": "Lazy transformations, actions, shuffle operations, repartition and coalesce, and persistence."
      },
      {
        "title": "Tuning Spark",
        "url": "https://spark.apache.org/docs/latest/tuning.html",
        "why": "Memory management, parallelism, and the fix for out-of-memory reduce tasks."
      },
      {
        "title": "Structured Streaming APIs on DataFrames and Datasets",
        "url": "https://spark.apache.org/docs/latest/streaming/apis-on-dataframes-and-datasets.html",
        "why": "Watermarks, stream-stream joins, triggers, output modes, and checkpoint recovery."
      },
      {
        "title": "Kafka design",
        "url": "https://kafka.apache.org/44/design/design/",
        "why": "Consumer groups, delivery semantics, replication, and log compaction."
      },
      {
        "title": "Kafka producer configs",
        "url": "https://kafka.apache.org/44/configuration/producer-configs/",
        "why": "Defaults for acks, enable.idempotence, partitioner, and transactional.id."
      },
      {
        "title": "Flink timely stream processing",
        "url": "https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/",
        "why": "Event time, processing time, watermarks, and lateness."
      },
      {
        "title": "Flink windows",
        "url": "https://nightlies.apache.org/flink/flink-docs-stable/docs/dev/datastream/operators/windows/",
        "why": "Tumbling, sliding, and session windows, allowed lateness, and late-data side outputs."
      },
      {
        "title": "Kinesis Data Streams terminology and concepts",
        "url": "https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html",
        "why": "Shards, partition keys, sequence numbers, and capacity modes."
      }
    ]
  },
  "dai-cloud": {
    "docs": [
      {
        "title": "Overview of warehouses",
        "url": "https://docs.snowflake.com/en/user-guide/warehouses-overview",
        "why": "Warehouse sizes, credit doubling, per-second billing, and multi-cluster against resize."
      },
      {
        "title": "Understanding and using Time Travel",
        "url": "https://docs.snowflake.com/en/user-guide/data-time-travel",
        "why": "Retention by edition, UNDROP, cloning past states, and Fail-safe."
      },
      {
        "title": "Clustering keys and clustered tables",
        "url": "https://docs.snowflake.com/en/user-guide/tables-clustering-keys",
        "why": "When a clustering key pays off and how to choose its columns."
      },
      {
        "title": "Work with Delta Lake table history",
        "url": "https://docs.databricks.com/aws/en/delta/history",
        "why": "Time travel syntax, retention settings, RESTORE, and the effect of VACUUM."
      },
      {
        "title": "Use liquid clustering for tables",
        "url": "https://docs.databricks.com/aws/en/delta/clustering",
        "why": "Why liquid clustering replaces partitioning and ZORDER for new tables."
      },
      {
        "title": "Optimize Athena data",
        "url": "https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html",
        "why": "Partition keys, small files, columnar formats, and compression in Athena."
      },
      {
        "title": "Estimate and control costs",
        "url": "https://docs.cloud.google.com/bigquery/docs/best-practices-costs",
        "why": "BigQuery on-demand billing, LIMIT behavior, preview, dry run, and maximum bytes billed."
      },
      {
        "title": "Azure Data Lake Storage hierarchical namespace",
        "url": "https://learn.microsoft.com/en-us/azure/storage/blobs/data-lake-storage-namespace",
        "why": "Atomic directory operations and the one-way switch from a flat namespace."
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
        "url": "https://iaeimagazine.org/magazine/2016/07/19/100-vs-80-choosing-the-right-ocpd-solution/",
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
        "url": "https://scm.ncsu.edu/scm-articles/article/safety-stock",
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
        "url": "https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929",
        "title": "XLOOKUP function",
        "site": "Microsoft Support",
        "why": "Arguments, defaults, and examples."
      },
      {
        "url": "https://support.microsoft.com/en-us/office/overview-of-pivottables-and-pivotcharts-527c8fa3-02c0-445a-a2db-7794676bce96",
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
  }
};

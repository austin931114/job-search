// Videos and official reading for each study guide section.
// Every video ID was checked against YouTube's oEmbed endpoint on 2026-12-15, and every page returned HTTP 200 that day.
// Videos open on YouTube in a new tab. `qs` lists the quiz questions a video explains; the quiz links to it from the answer.
// `start` is a time in seconds where the useful part begins.
window.MEDIA = {
  net: {
    videos: [
      { id: 'AlkDbnbv7dk', title: 'What happens when you type a URL into your browser?', channel: 'ByteByteGo', seconds: 320, published: '2022-06-14',
        why: 'The whole request in five minutes: the parts of a URL, the DNS lookup and its caches, the connection, the HTTP request and response, and rendering.' },
      { id: 'xf01fJQsagQ', title: 'DNS 101 Miniseries #3 - How DNS actually works ... walking the tree', channel: 'LearnCantrill', seconds: 526, published: '2022-10-05', qs: ['net-01'],
        why: 'Follows one query from the root servers to the TLD servers, then to the domain\'s name servers and the authoritative zone.' },
      { id: 'JFch3ctY6nE', title: 'TCP - 12 simple ideas to explain the Transmission Control Protocol', channel: 'Practical Networking', seconds: 2645, published: '2023-02-06', start: 1490, qs: ['net-05', 'net-07'],
        why: 'Starts at the handshake: SYN, SYN-ACK, and ACK with sequence numbers, then how FIN closes a connection and RST ends one at once.' },
      { id: 'j9QmMEWmcfo', title: 'SSL, TLS, HTTPS Explained', channel: 'ByteByteGo', seconds: 354, published: '2022-12-08', qs: ['net-19', 'net-31', 'net-32'],
        why: 'The TLS hello exchange, the server certificate, and the key exchange that sets up the session key.' },
      { id: 'qmpUfWN7hh4', title: 'HTTP Status Codes Explained In 5 Minutes', channel: 'ByteByteGo', seconds: 306, published: '2023-10-12', qs: ['net-13', 'net-33', 'net-34'],
        why: 'The five classes of status codes and the common codes in each, so you can tell a client error from a server error at a glance.' },
      { id: 'BWZ-MHIhqjM', title: 'What is Subnetting? - Subnetting Mastery - Part 1 of 7', channel: 'Practical Networking', seconds: 517, published: '2018-05-22', qs: ['net-36'],
        why: 'CIDR notation and subnet masks, and how to find a block\'s size, network address, broadcast address, and usable hosts.' },
      { id: '0y6FtKsg6J4', title: 'What is OSI Model | Real World Examples', channel: 'ByteByteGo', seconds: 285, published: '2022-12-23', qs: ['net-38'],
        why: 'The seven layers, following real data as each layer adds its header on the way out and removes it on the way in.' },
      { id: '_6aL4m8aDjc', title: 'How to Use the dig Command in Linux | DNS Lookup Tutorial', channel: 'Learn Linux TV', seconds: 856, published: '2024-12-27', qs: ['net-27'],
        why: 'Hands-on dig: A, MX, TXT, and NS records, asking one name server, +short, and reading the TTL in an answer.' },
      { id: 'b1K0CNYxtC0', title: 'How do I fix Connection refused or Connection timed out errors when connecting to an EC2 instance?', channel: 'Amazon Web Services', seconds: 533, published: '2023-07-07', qs: ['net-08'],
        why: 'From the AWS Knowledge Center: check the status checks and network settings, then fix the instance with EC2 Serial Console, Session Manager, or the AWSSupport-TroubleshootSSH runbook.' }
    ],
    docs: [
      { url: 'https://aws.amazon.com/blogs/mobile/what-happens-when-you-type-a-url-into-your-browser/', title: 'What happens when you type a URL into your browser?', site: 'AWS blog',
        why: 'The same interview question in writing: DNS lookup, the TCP connection, TLS, the HTTP request, and the response.' },
      { url: 'https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-dns-service.html', title: 'How internet traffic is routed to your website or web application',
        why: 'One lookup step by step: resolver, root server, .com TLD server, Route 53 name servers, and caching for the TTL.' },
      { url: 'https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/three-way-handshake-via-tcpip', title: 'The three-way handshake via TCP/IP', site: 'Microsoft Learn',
        why: 'A real SYN, SYN-ACK, ACK capture frame by frame, with what each TCP flag means.' },
      { url: 'https://www.cloudflare.com/learning/ssl/what-happens-in-a-tls-handshake/', title: 'What happens in a TLS handshake?', site: 'Cloudflare Learning Center',
        why: 'The handshake steps in plain language, what TLS 1.3 changes, and how the client checks the certificate.' },
      { url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status', title: 'HTTP response status codes',
        why: 'Every standard status code by class, with a short description of each.' },
      { url: 'https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html', title: 'Troubleshoot your Application Load Balancers',
        why: 'Likely causes of each load balancer error, such as 502, 503, and 504. This is how status codes appear in support cases.' },
      { url: 'https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html', title: 'Subnet CIDR blocks',
        why: 'Subnet sizes from /28 to /16, and the five addresses AWS reserves in every subnet.' },
      { url: 'https://everything.curl.dev/usingcurl/verbose/', title: 'curl: verbose output', site: 'everything curl (curl project)',
        why: 'How to read curl -v: the connection and TLS lines, then every request and response header.' }
    ]
  },

  linux: {
    videos: [
      { id: 'XpFsMB6FoOs', title: 'How Does Linux Boot Process Work?', channel: 'ByteByteGo', seconds: 284, published: '2023-12-12', qs: ['lin-01'],
        why: 'The boot chain in five minutes: BIOS or UEFI, GRUB, the kernel, and systemd bringing the system up.' },
      { id: '4bJmzHh4pg0', title: 'How to Interpret Load Average in Linux (Linux Crash Course Series)', channel: 'Learn Linux TV', seconds: 922, published: '2022-08-16', qs: ['lin-02'],
        why: 'What the three load average numbers mean and how to judge them against the number of CPUs.' },
      { id: 'ZjqF6aJBAKc', title: 'How to find and free up Linux disk space | RHEL Field Guide', channel: 'Red Hat', seconds: 409, published: '2026-04-22', qs: ['lin-04'],
        why: 'Works a "No space left on device" error: df to confirm, du and sort to find what grew, find for large files.' },
      { id: '6KjMlm8hhFA', title: 'Linux inodes Explained', channel: 'tutoriaLinux', seconds: 533, published: '2020-12-01', qs: ['lin-03'],
        why: 'What an inode is and what it holds. Pair it with df -i from the reading list: a disk can run out of inodes before it runs out of space.' },
      { id: 'LNnGV8pmROk', title: 'How to use Linux log files for troubleshooting errors | RHEL Field Guide', channel: 'Red Hat', seconds: 450, published: '2026-07-07', qs: ['lin-11'],
        why: 'Debugs a web service that will not start, using systemctl and journalctl, then the classic log files.' },
      { id: 'cBeHlHlIf5c', title: 'Linux file permissions and chmod explained | RHEL Field Guide', channel: 'Red Hat', seconds: 755, published: '2026-06-23', qs: ['lin-25'],
        why: 'Reads ls -l output, explains owner, group, and other, and the octal numbers behind chmod.' },
      { id: 'R38SqEtYM9Y', title: 'How do I fix "Permission denied (publickey)" or "Authentication failed, permission denied" errors?', channel: 'Amazon Web Services', seconds: 411, published: '2024-06-12', qs: ['lin-07'],
        why: 'From the AWS Knowledge Center: how to fix the SSH key error on an EC2 instance. The matching article is in the reading list below.' }
    ],
    docs: [
      { url: 'https://man7.org/linux/man-pages/man7/bootup.7.html', title: 'bootup(7): the systemd boot process',
        why: 'Firmware, boot loader, kernel and initrd, then systemd working through its targets.' },
      { url: 'https://repost.aws/knowledge-center/ec2-linux-kernel-panic-unable-mount', title: 'Troubleshoot kernel panic errors in EC2 instances', site: 'AWS re:Post Knowledge Center',
        why: 'How AWS Support recovers an instance that cannot boot: attach the root volume to a rescue instance and repair it.' },
      { url: 'https://netflixtechblog.com/linux-performance-analysis-in-60-000-milliseconds-accc10403c55', title: 'Linux performance analysis in 60,000 milliseconds', site: 'Netflix TechBlog',
        why: 'The first ten commands to run on a slow server, and what to look for in each output.' },
      { url: 'https://www.brendangregg.com/blog/2017-08-08/linux-load-averages.html', title: 'Linux load averages: solving the mystery', site: 'Brendan Gregg',
        why: 'Why Linux load counts tasks waiting on disk too, so a high load does not always mean busy CPUs.' },
      { url: 'https://man7.org/linux/man-pages/man1/df.1.html', title: 'df(1)',
        why: 'The two flags you need: -h for space and -i for inodes.' },
      { url: 'https://docs.aws.amazon.com/ebs/latest/userguide/recognize-expanded-volume-linux.html', title: 'Extend the file system after resizing an EBS volume',
        why: 'The EC2 fix for a full disk: growpart, then resize2fs or xfs_growfs.' },
      { url: 'https://man7.org/linux/man-pages/man1/journalctl.1.html', title: 'journalctl(1)',
        why: 'The flags for a failed service: -u for one unit, -b for this boot, -p for priority, -f to follow.' },
      { url: 'https://www.redhat.com/en/blog/introduction-chmod', title: 'Linux permissions: an introduction to chmod', site: 'Red Hat blog',
        why: 'Read, write, and execute on files and directories, and the arithmetic behind 644 and 755.' },
      { url: 'https://repost.aws/knowledge-center/ec2-linux-resolve-ssh-connection-errors', title: 'Fix "Connection refused" or "Connection timed out" errors', site: 'AWS re:Post Knowledge Center',
        why: 'For a timeout, check the security group, network ACL, and route table. For a refusal, check that sshd runs and listens on port 22.' },
      { url: 'https://repost.aws/knowledge-center/ec2-linux-fix-permission-denied-errors', title: 'Troubleshoot permission errors when I access an EC2 instance', site: 'AWS re:Post Knowledge Center',
        why: 'The wrong user name, a missing key in authorized_keys, and permissions on .ssh, with the chmod 700 and 600 fix.' }
    ]
  },

  core: {
    videos: [
      { id: '26hx-egrMLw', title: 'How do I set up a NAT gateway for a private subnet in Amazon VPC?', channel: 'Amazon Web Services', seconds: 330, published: '2024-11-25', qs: ['core-27', 'core-05'],
        why: 'A console build of a public subnet, internet gateway, route tables, and NAT gateway. Shows why a private subnet gets outbound-only internet access.' },
      { id: 'LuU2sbYHVg0', title: 'Why can’t I connect to my EC2 instance?', channel: 'Amazon Web Services', seconds: 170, published: '2024-12-19', qs: ['core-02', 'core-38'],
        why: 'Under three minutes: the order to check security group rules, network ACL rules, routes, and status checks when an instance cannot be reached.' },
      { id: 'vnYv0huH1fs', title: 'How can I troubleshoot access denied or unauthorized operation errors in IAM?', channel: 'Amazon Web Services', seconds: 440, published: '2022-05-16', qs: ['core-07', 'core-35'],
        why: 'From the AWS Knowledge Center: find the caller, then look for explicit denies, SCPs, bucket policies, and permissions boundaries. Policy evaluation on a real error.' },
      { id: 'xRDpRJ8XwiU', title: 'How do I troubleshoot 403 Access Denied errors from Amazon S3?', channel: 'Amazon Web Services', seconds: 345, published: '2025-10-17', qs: ['core-08', 'core-35'],
        why: 'From the AWS Knowledge Center: Object Ownership, bucket and IAM policies, VPC endpoint and KMS key policies, and SCPs.' },
      { id: 'YttXHhPiAo0', title: 'Why is my EC2 Linux instance unreachable and failing its status checks?', channel: 'Amazon Web Services', seconds: 544, published: '2025-02-14', qs: ['core-09'],
        why: 'The EC2 status checks, then fixes for common instance check failures such as failed mounts and memory pressure.' },
      { id: 'I5Tk8JpjwvU', title: 'How do I troubleshoot Application Load Balancer HTTP 502 errors?', channel: 'Amazon Web Services', seconds: 469, published: '2025-07-30', qs: ['core-36'],
        why: 'Uses CloudWatch metrics and access logs to tell whether the load balancer or the target sent the 502, then the common causes.' },
      { id: 'WhFulXtZFR0', title: 'How do I troubleshoot 504 errors that are returned when I use an Application Load Balancer?', channel: 'Amazon Web Services', seconds: 276, published: '2024-12-12', qs: ['core-12'],
        why: 'Finds where a 504 comes from with CloudWatch metrics, then checks network ACL rules and the idle timeout.' },
      { id: 'sKRdemSirDM', title: 'AWS re:Invent 2019: Introducing The Amazon Builders’ Library (DOP328)', channel: 'AWS Events', seconds: 3320, published: '2019-12-16', start: 1895, qs: ['core-24'],
        why: 'Starts at the part on retries, backoff, and jitter, about 16 minutes long. Amazon engineers on building reliable services. From 2019, but the ideas have not changed.' }
    ],
    docs: [
      { url: 'https://docs.aws.amazon.com/vpc/latest/userguide/how-it-works.html', title: 'How Amazon VPC works',
        why: 'How VPCs, subnets, route tables, internet gateways, and NAT devices fit together.' },
      { url: 'https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic_policy-eval-denyallow.html', title: 'How AWS evaluates a request to allow or deny access',
        why: 'The flow step by step: an explicit deny anywhere wins, then SCPs, resource-based, identity-based, boundary, and session policies. No allow means deny.' },
      { url: 'https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps_evaluation.html', title: 'SCP evaluation',
        why: 'An allow is needed at every level from the root to the account, and a deny at any level wins.' },
      { url: 'https://repost.aws/knowledge-center/s3-troubleshoot-403', title: 'Troubleshoot 403 Access Denied errors from Amazon S3', site: 'AWS re:Post Knowledge Center',
        why: 'The article behind the S3 video, with each cause and its fix.' },
      { url: 'https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstances.html', title: 'Troubleshoot Linux instances with failed status checks',
        why: 'System log errors such as out of memory, I/O errors, and failed mounts, each with its fix.' },
      { url: 'https://repost.aws/knowledge-center/alb-troubleshoot-503-errors', title: 'Troubleshoot 503 errors from an Application Load Balancer', site: 'AWS re:Post Knowledge Center',
        why: 'No registered targets, empty Availability Zones, and why a target group where every target is unhealthy still gets traffic instead of a 503.' },
      { url: 'https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html', title: 'What is AWS CloudTrail?',
        why: 'CloudTrail records account activity, meaning the API calls, for auditing: event history, trails, and CloudTrail Lake.' },
      { url: 'https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter', title: 'Timeouts, retries, and backoff with jitter', site: 'Amazon Builders’ Library',
        why: 'Why retries can make an overload worse, and how capped exponential backoff with jitter spreads them out.' },
      { url: 'https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html', title: 'Retry behavior in the AWS SDKs',
        why: 'Standard and adaptive retry modes, maximum attempts, and backoff with jitter.' }
    ]
  },

  db: {
    videos: [
      { id: 'mPVb-ljT-vA', title: 'Recent enhancements in Amazon RDS Multi-AZ with two readable standbys - AWS Database in 15', channel: 'AWS Developers', seconds: 1026, published: '2023-04-27', qs: ['db-01'],
        why: 'A Multi-AZ instance with one standby that only takes over on failure, against a Multi-AZ cluster with two readable standbys. Pair it with the read replica page for read scaling.' },
      { id: '0IeLKyBl3CM', title: 'AWS re:Invent 2020: Amazon Aurora storage demystified', channel: 'AWS Events', seconds: 1457, published: '2021-02-05', qs: ['db-26'],
        why: 'The Aurora storage team explains the volume behind "6 copies across 3 Availability Zones": how writes flow, scaling, and durability (from about 19:05).' },
      { id: '0qyuSZm4i3E', title: 'Why do I get the "Too many connections" error when connecting to my Amazon Aurora MySQL instance?', channel: 'Amazon Web Services', seconds: 264, published: '2025-07-29', qs: ['db-04', 'db-34'],
        why: 'From the AWS Knowledge Center: count open connections, stop idle ones, then raise max_connections or scale. For pooling, see RDS Proxy below.' },
      { id: 'oNXy2GZ-phQ', title: 'Amazon CloudWatch Database Insights', channel: 'Amazon Web Services', seconds: 580, published: '2025-03-04', qs: ['db-24'],
        why: 'A tour of Database Insights, which replaced Performance Insights: database load, the top SQL, and operating system processes.' },
      { id: '_r_SyJaJLFo', title: 'How do I troubleshoot a slow-running query and improve my query performance in Amazon RDS for MySQL?', channel: 'Amazon Web Services', seconds: 293, published: '2025-02-20', qs: ['db-20'],
        why: 'Metrics, the slow query log, the process list, and EXPLAIN to check index use. It shows Performance Insights, which Database Insights has since replaced.' },
      { id: 'OhKVFQBYnYY', title: 'Understanding and Avoiding DynamoDB Throttling - Amazon DynamoDB Nuggets', channel: 'Amazon Web Services', seconds: 314, published: '2023-07-12', qs: ['db-14'],
        why: 'Table-level throttling (not enough capacity) against partition-level throttling (a hot key), and how to tell them apart.' },
      { id: 'BkEu7zBWge8', title: 'DynamoDB Indexes: Making the right choice between GSI and LSI - Amazon DynamoDB Nuggets', channel: 'Amazon Web Services', seconds: 362, published: '2023-04-14', qs: ['db-28'],
        why: 'How to choose between a GSI and an LSI, and the one reason to pick an LSI: strongly consistent reads.' },
      { id: 'vqgSdD5vkS0', title: 'How do I migrate to an Amazon RDS or Aurora MySQL DB instance using AWS DMS?', channel: 'Amazon Web Services', seconds: 308, published: '2021-12-20', qs: ['db-31'],
        why: 'A DMS migration end to end: replication instance, endpoints, the task and its migration type (2:43), and monitoring.' }
    ],
    docs: [
      { url: 'https://aws.amazon.com/rds/features/read-replicas/', title: 'Amazon RDS read replicas', site: 'AWS',
        why: 'A comparison table of Multi-AZ, Multi-Region, and read replicas: synchronous against asynchronous, availability against read scaling.' },
      { url: 'https://aws.amazon.com/rds/aurora/faqs/', title: 'Amazon Aurora FAQs', site: 'AWS',
        why: 'The exact numbers: six copies across three Availability Zones. Aurora keeps writing after losing two copies and keeps reading after losing three.' },
      { url: 'https://repost.aws/knowledge-center/rds-cannot-connect', title: 'Troubleshoot Amazon RDS connection issues', site: 'AWS re:Post Knowledge Center',
        why: 'Security groups, public access, route tables, network ACLs, and DNS or endpoint problems.' },
      { url: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html', title: 'Amazon RDS Proxy',
        why: 'Pools and reuses connections, queues extra ones during a surge, and keeps application connections open through a failover.' },
      { url: 'https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.html', title: 'Monitoring DB load with CloudWatch Database Insights',
        why: 'Database load filtered by waits, SQL statements, hosts, or users. This replaced Performance Insights.' },
      { url: 'https://repost.aws/knowledge-center/rds-mysql-slow-query', title: 'Troubleshoot slow queries in RDS for MySQL', site: 'AWS re:Post Knowledge Center',
        why: 'The article behind the slow query video, with EXPLAIN and EXPLAIN ANALYZE.' },
      { url: 'https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-partition-key-design.html', title: 'Designing partition keys in DynamoDB',
        why: 'Per-partition limits of 3,000 read units and 1,000 write units per second, and write sharding for hot keys.' },
      { url: 'https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Introduction.Components.html', title: 'Components of AWS DMS',
        why: 'Replication instances, endpoints, and tasks, and the three migration types: full load, full load plus CDC, and CDC only.' },
      { url: 'https://docs.aws.amazon.com/dms/latest/userguide/CHAP_Task.CDC.html', title: 'Ongoing replication with AWS DMS',
        why: 'How DMS reads changes from the source transaction log, and how to start from a chosen point.' }
    ]
  },

  sup: {
    videos: [
      { id: 'Fqvxafn91Y0', title: 'AWS Support Overview', channel: 'Amazon Web Services', seconds: 120, published: '2025-12-02',
        why: 'The plans since December 2025: Business Support+, Enterprise Support, and Unified Operations.' },
      { id: 'QYMZnMg2Iuw', title: 'How do I get technical support from AWS?', channel: 'Amazon Web Services', seconds: 108, published: '2024-03-20',
        why: 'How a customer opens a technical case in the Support Center. Recorded before the December 2025 plan change, so the plan names are older.' },
      { id: 'L5PvkwkpeAM', title: 'AWS re:Invent 2025 - The incident is over: Now what? (COP216)', channel: 'AWS Events', seconds: 3320, published: '2025-12-03',
        why: 'How AWS runs an incident: detection, engagement, customer updates, mitigation, then the correction of error and 5 Whys (from about 24:19).' },
      { id: 'm0iUkVYUYeY', title: 'AWS Well-Architected for Startups - Operational Excellence', channel: 'Amazon Web Services', seconds: 346, published: '2021-06-22',
        why: 'The Operational Excellence pillar and its design principles. From 2021, before the current framework revision: use the reading below for runbooks and game days.' }
    ],
    docs: [
      { url: 'https://aws.amazon.com/blogs/mt/why-you-should-develop-a-correction-of-error-coe/', title: 'Why you should develop a correction of error (COE)', site: 'AWS Cloud Operations Blog',
        why: 'The COE mechanism: a blameless analysis with impact, timeline, 5 Whys, and tracked action items.' },
      { url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/ops05-bp01.html', title: 'OPS05-BP01 Develop and test runbooks to perform procedures',
        why: 'Current guidance on runbooks, including how a runbook (a known procedure) differs from a playbook (a guided investigation).' },
      { url: 'https://docs.aws.amazon.com/wellarchitected/latest/framework/rel12-bp05.html', title: 'REL12-BP05 Conduct game days regularly',
        why: 'How to plan and run game days that rehearse failures together with the runbooks and the people who respond.' }
    ]
  },

  lp: {
    videos: [
      { id: 'XOt6wywt4i8', title: 'Your Guide to Amazon Interview Success (US)', channel: 'Inside Amazon', seconds: 145, published: '2026-03-02',
        why: 'Amazon\'s own short guide: turn your experience into Leadership Principle stories and show the impact with STAR.' },
      { id: 'My-2-MyxamQ', title: 'The Leadership Principles Explained by Amazon CEO Andy Jassy | Full Length Video', channel: 'Inside Amazon', seconds: 3409, published: '2024-05-21',
        why: 'All 16 principles with a chapter each, for example Customer Obsession at about 2:07, Dive Deep 16:02, Ownership 26:15, and Earn Trust 38:55. Watch the ones you need stories for.' }
    ],
    docs: [
      { url: 'https://aws.amazon.com/careers/how-we-hire/', title: 'How we hire', site: 'AWS Careers',
        why: 'Each hiring step: the online assessments (work style assessment and work sample simulation), the phone screen, and the interview loop with a Bar Raiser.' }
    ]
  },

  an: {
    videos: [
      { id: '13iIj34nkQE', title: 'AWS re:Invent 2020: Deep dive on best practices for Amazon Redshift', channel: 'AWS Events', seconds: 1615, published: '2021-02-05', start: 35, qs: ['an-01', 'an-02', 'an-06'],
        why: 'Leader and compute nodes, then table optimization (7:35), distribution (10:19), and workload management (15:22). From 2020, before Redshift Serverless.' },
      { id: 'iUD5pPpcyZk', title: 'Speed up Amazon Athena Queries using Partition Projection', channel: 'Amazon Web Services', seconds: 761, published: '2021-01-04', qs: ['an-08', 'an-10'],
        why: 'Loading partitions (2:12) against partition projection (3:58), then why columnar Parquet scans less (6:30).' },
      { id: 'EIMf_xiZN18', title: 'AWS Glue Introduction', channel: 'Amazon Web Services', seconds: 207, published: '2024-05-24', qs: ['an-24'],
        why: 'How the Data Catalog, crawlers, and Glue Studio fit together. Job bookmarks are in the reading list.' },
      { id: 'oAliBHw_08M', title: 'Scale Kinesis Data Streams for high throughput and low latency', channel: 'Amazon Web Services', seconds: 272, published: '2023-05-17', qs: ['an-25', 'an-15'],
        why: 'How to scale a stream for throughput, from AWS\'s Kinesis Data Streams 101 series. Watch it before the hot shard reading.' },
      { id: '9VxXZ4ZvKsU', title: 'Why is my OpenSearch Service cluster in a red or yellow status?', channel: 'Amazon Web Services', seconds: 294, published: '2026-10-01', qs: ['an-20'],
        why: 'From the AWS Knowledge Center: red against yellow, finding unassigned shards, and the usual causes such as too few nodes, low storage, and high JVM memory pressure.' }
    ],
    docs: [
      { url: 'https://docs.aws.amazon.com/redshift/latest/dg/c_high_level_system_architecture.html', title: 'Redshift data warehouse system architecture',
        why: 'The leader node, compute nodes, and slices, and how the leader node plans a query and hands out the work.' },
      { url: 'https://docs.aws.amazon.com/redshift/latest/dg/query-performance-improvement-opportunities.html', title: 'Redshift query performance improvement',
        why: 'Slow-query symptoms such as missing statistics, nested loops, ghost rows, and unsorted rows, each with its fix.' },
      { url: 'https://docs.aws.amazon.com/athena/latest/ug/partition-projection.html', title: 'Partition projection with Amazon Athena',
        why: 'Athena computes partition values from table properties instead of looking them up, so new partitions need no repair step.' },
      { url: 'https://docs.aws.amazon.com/glue/latest/dg/add-crawler.html', title: 'Using crawlers to populate the Data Catalog',
        why: 'How a crawler infers a schema and creates or updates catalog tables.' },
      { url: 'https://aws.amazon.com/blogs/big-data/optimize-write-throughput-for-amazon-kinesis-data-streams/', title: 'Optimize write throughput for Kinesis Data Streams', site: 'AWS Big Data Blog',
        why: 'Hot shards and hot keys, how to find them with shard-level metrics, and fixes such as better partition keys.' },
      { url: 'https://docs.aws.amazon.com/streams/latest/dev/troubleshooting-consumers.html', title: 'Troubleshoot Kinesis Data Streams consumers',
        why: 'Slow consumers: a rising iterator age and ReadProvisionedThroughputExceeded errors.' },
      { url: 'https://docs.aws.amazon.com/firehose/latest/dev/create-configure-backup.html#buffering-hints', title: 'Firehose buffering hints',
        why: 'How buffer size and buffer interval decide when Firehose delivers, with the defaults for each destination.' },
      { url: 'https://docs.aws.amazon.com/opensearch-service/latest/developerguide/handling-errors.html#handling-errors-red-cluster-status', title: 'Troubleshooting Amazon OpenSearch Service',
        why: 'The official steps for red and yellow cluster status, and related failures such as JVM memory errors.' }
    ]
  },

  ml: {
    videos: [
      { id: 'EuBBz3bI-aA', title: 'Machine Learning Fundamentals: Bias and Variance', channel: 'StatQuest with Josh Starmer', seconds: 396, published: '2018-09-17', qs: ['ml-01'],
        why: 'Compares how a model fits training and testing data. This is how overfitting and underfitting show up.' },
      { id: 'Kdsp6soqA7o', title: 'Machine Learning Fundamentals: The Confusion Matrix', channel: 'StatQuest with Josh Starmer', seconds: 432, published: '2018-10-29', qs: ['ml-02', 'ml-03'],
        why: 'How to build a confusion matrix: the true and false positives and negatives that precision and recall come from.' },
      { id: 'QQKOhwZHPAI', title: 'Back to Basics: Best Practices for Selecting Inference Options to Deploy SageMaker ML Models', channel: 'Amazon Web Services', seconds: 336, published: '2024-09-12', qs: ['ml-09'],
        why: 'Real-time, serverless, asynchronous, or batch transform, chosen by latency, payload size, and traffic. Some limits it quotes have since changed: check the inference options page below.' },
      { id: 'zYGDpG-pTho', title: 'RAG vs Fine-Tuning vs Prompt Engineering: Optimizing AI Models', channel: 'IBM Technology', seconds: 790, published: '2025-04-14', qs: ['ml-15'],
        why: 'When to use each, and when to combine them (11:34). Not about AWS: on AWS, RAG is Bedrock Knowledge Bases and fine-tuning is Bedrock model customization.' },
      { id: 'srQxO_o9KgM', title: 'NEW DEMO - Amazon Bedrock Guardrails', channel: 'Amazon Web Services', seconds: 574, published: '2024-07-10', qs: ['ml-26'],
        why: 'A demo of each policy: content filters, denied topics, word filters, PII redaction, and grounding checks. Checks added later are not shown.' },
      { id: 'dYJM4zWgN38', title: 'Build the right inference strategy on Amazon Bedrock', channel: 'AWS Events', seconds: 2950, published: '2026-12-11', start: 965, qs: ['ml-12'],
        why: 'From re:Invent 2026. Starts at advanced inference strategies and runs on to quotas, scaling, and testing (23:27).' }
    ],
    docs: [
      { url: 'https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model-options.html', title: 'Inference options in Amazon SageMaker AI',
        why: 'The current limits and the right fit for real-time, serverless, asynchronous, and batch transform.' },
      { url: 'https://developers.google.com/machine-learning/crash-course/classification/accuracy-precision-recall', title: 'Classification: accuracy, recall, precision, and related metrics', site: 'Google Machine Learning Crash Course',
        why: 'The formulas, and how to choose a metric by the cost of a false positive against a false negative.' },
      { url: 'https://developers.google.com/machine-learning/crash-course/overfitting/dividing-datasets', title: 'Datasets: dividing the original dataset', site: 'Google Machine Learning Crash Course',
        why: 'Why data is split into training, validation, and test sets.' },
      { url: 'https://docs.aws.amazon.com/prescriptive-guidance/latest/retrieval-augmented-generation-options/rag-vs-fine-tuning.html', title: 'Comparing RAG and fine-tuning', site: 'AWS Prescriptive Guidance',
        why: 'A pros and cons table. RAG picks up new documents in minutes and cites sources. Fine-tuning takes hours to days.' },
      { url: 'https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html', title: 'How Amazon Bedrock knowledge bases work',
        why: 'Ingestion (chunking, embeddings, vector store), then retrieval and the augmented prompt.' },
      { url: 'https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html', title: 'Request access to models',
        why: 'Most models are now enabled the first time they are called. What to check when AccessDeniedException appears.' },
      { url: 'https://aws.amazon.com/blogs/machine-learning/optimize-your-applications-for-scale-and-reliability-on-amazon-bedrock/', title: 'Optimize your applications for scale and reliability on Amazon Bedrock', site: 'AWS blog',
        why: '429 ThrottlingException against 503 ServiceUnavailableException, quotas, retries with backoff, and cross-Region inference.' },
      { url: 'https://docs.aws.amazon.com/bedrock/latest/userguide/cross-region-inference.html', title: 'Cross-Region inference',
        why: 'How inference profiles route requests across Regions for more throughput, and the data residency trade-off.' },
      { url: 'https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-how.html', title: 'How Amazon Bedrock Guardrails works',
        why: 'A guardrail checks the input, then the model response, and returns a blocked or masked result.' }
    ]
  },

  bd: {
    videos: [
      { id: 'dU40df0Suoo', title: 'Amazon EMR Deep Dive and Best Practices', channel: 'AWS Developers', seconds: 2431, published: '2020-08-25', start: 113, qs: ['bd-03'],
        why: 'Starts with EMRFS on S3 against HDFS, then cluster design (12:07) and auto scaling (30:47). From 2020, when the primary node was still called the master node.' },
      { id: 'dmL0N3qfSc8', title: 'A Deeper Understanding of Spark Internals', channel: 'Spark Summit', seconds: 2642, published: '2014-07-17', start: 109, qs: ['bd-06', 'bd-09'],
        why: 'How a job becomes stages and tasks (5:54), and what a shuffle costs (11:54). From 2014: the API is older, but the model still applies.' },
      { id: 'jFsYao4C3cw', title: 'Introduction to Hadoop Distributed File System (HDFS)', channel: 'Oracle Learning', seconds: 523, published: '2019-10-25', qs: ['bd-18', 'bd-11'],
        why: 'NameNode and DataNodes, files and blocks, replication, and how a write works. Not specific to any vendor.' },
      { id: '5vmP1-6xd6Y', title: 'Introduction to YARN', channel: 'Oracle Learning', seconds: 1018, published: '2020-01-17', qs: ['bd-12'],
        why: 'The ResourceManager, NodeManagers, and how an application runs. Skip the Cloudera Manager part (11:07 to 13:45), which does not apply to EMR.' },
      { id: 'kgBQ_G6HDTw', title: 'How do I resolve "Container killed on request. Exit code is 137" in Spark on Amazon EMR?', channel: 'Amazon Web Services', seconds: 243, published: '2026-06-22', qs: ['bd-04', 'bd-19'],
        why: 'From the AWS Knowledge Center. The fixes are the same as for "Container killed by YARN for exceeding memory limits": more memory, more partitions, fewer cores per executor.' }
    ],
    docs: [
      { url: 'https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-plan-file-systems.html', title: 'Storage and file systems with Amazon EMR',
        why: 'HDFS, EMRFS on S3, and the local file system, and when to use each.' },
      { url: 'https://spark.apache.org/docs/latest/cluster-overview.html', title: 'Spark cluster mode overview',
        why: 'The driver, the cluster manager, and the executors, and how tasks are scheduled.' },
      { url: 'https://spark.apache.org/docs/latest/sql-performance-tuning.html#adaptive-query-execution', title: 'Spark adaptive query execution',
        why: 'On by default since Spark 3.2: it merges small shuffle partitions and splits skewed ones in joins.' },
      { url: 'https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YARN.html', title: 'Apache Hadoop YARN',
        why: 'A short overview of the ResourceManager, NodeManagers, ApplicationMaster, and containers.' },
      { url: 'https://aws.github.io/aws-emr-best-practices/docs/bestpractices/Applications/Spark/troubleshooting/', title: 'Spark troubleshooting', site: 'Amazon EMR Best Practices Guide',
        why: 'Common Spark failures on EMR, including exit code 137 and driver result size errors.' },
      { url: 'https://docs.aws.amazon.com/emr/latest/ReleaseGuide/emr-spark-configure.html', title: 'Configure Spark on Amazon EMR',
        why: 'How EMR sets executor defaults, and how to override memory and cores.' }
    ]
  }
};

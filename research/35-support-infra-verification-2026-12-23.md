# 35. Support and infrastructure prep holds up under a second check, 2026-12-23

Yes: after today's fixes, the prep for the support, cloud and infrastructure jobs is factually sound, close to complete for what their interviews test, tagged in line with the evidence, and laid out for quick study. Nine checks read the material for AWS Support Engineer II (Deployment, and Web and Mobile), cloud and technical support, Technical Account Managers, DevOps, SRE, platform and cloud operations, county IT and data center jobs, and checked about 1,016 claims. **64 distinct facts needed a change: 43 in tracked site files, 1 only in a research note, and 20 only in the owner's private practice files.** Only six site fixes were wrong or misleading (the two causes of a full disk mixed up in the Linux one-minute box, the load average described as CPU only, a curl lab answer, a C13 cord given 10 A for a US rack, degaussing offered for SSDs, and a single-node OpenSearch domain called always yellow), and the checks judge four of them (the full disk, the load average, the C13 cord and degaussing) able to cost an interview answer; the rest were 2026 changes, counts or sentences less exact than their source. **The private files held the more serious errors**, on ALB 503 and 504, the EC2 status checks and the S3 request rate, and the private guides on the other computer still need the same corrections. Coverage matched the interviews for AWS support, software support, DevOps and data center jobs; **the one empty area was county IT**, which now has its own study sheet, six sections, 18 quiz questions and 20 term cards, while TAM presentation practice and SDK debugging stay partial. Tags follow the evidence more closely (379 added, 48 changed), every More important topic of the technical study sections and the interview guides now has a spoken answer and Key terms, and **one inconsistency is still open**: three tracked texts list a full disk as a cause of a failed EC2 instance status check, which AWS's own list does not include.

**To study, you don't need this note. Open [the start page](../site/index.html)** and choose the job and the round. The ten topics to start with are in [Study these 10 topics first](#study-these-10-topics-first).

## Totals: 64 facts fixed out of about 1,016 checked

| Measure | Total | What is in it |
|---|---|---|
| Claims checked | about 1,016 | The nine checks' own numbers added up; three of them are round numbers. 89 were claims in a private file, 29 were lab and certificate answers checked by running them, 15 were checked only against the record of 2026-12-22. The two Key terms editors checked the facts of their 22 new cards, without a count |
| Facts fixed | **64** | **43 in tracked site files** (7 of them also in a research note, 3 also in a private file). **1 only in a tracked research note. 20 only in private files.** The private files had 27 fixes of 23 facts, 3 of which were also fixed in the site |
| Topics added | **34, plus 2 customer cases** | 23 for data center and county IT, 6 in the Deployment guide, 3 for DevOps, 1 for networking, 1 for Linux. Also added: 35 quiz questions, 1 practice question, 57 term cards, 8 review-sheet ideas, 3 recall questions, 1 study sheet with 3 rounds, 3 subjects |
| Tags added | **379** | 376 by the checks, 3 by the coordinator |
| Tags changed | **48** | 27 lowered and 21 raised. 44 by the checks, 4 applied by the coordinator in shared files from the checks' proposals |
| 60-second answers added | **133** | "Say it in 60 seconds" callouts in study sections: 132 by the checks, 1 by the coordinator |
| Key terms added | **386** | 169 Key terms lines in study sections, and 217 `terms` lists on the topics of 7 interview guides |
| "In one minute" boxes | 33 | Rewritten, extended or new, so that each one names every More important point of its section |

### How the totals were counted

- **One fact, one count.** A fact fixed in a guide section, a term card and a research note counts once. So the AWS core check's 9 places are 4 facts, the networking check's 8 rows are 7 facts (`TIME_WAIT` was fixed in two files), the DevOps check's 2 places are 1 fact, and the support check's 27 private fixes are 23 facts (the EC2 status checks stood in three private files, ALB 504 in three).
- **A fact found by two checks counts once.** The EC2 status checks were fixed in the site by the AWS core check and in private files by the support check; the load average in the site by the Linux check and in a private file by the support check. 66 facts less these 2 gives 64.
- **The coordinator's fixes count with the check that found them.** The SSH permissions caption (Linux), the STAR caption (support process), the Database Insights card (AWS core) and the data center background row (data center) are second places of facts already counted. The one claim no check had counted for a site file is the OpenSearch single-node card. It counts once, as a site fix; the support check had counted the same fact in a private file.
- **Small fixes that a check did not call fact fixes stay out:** a replaced source link and a completed term card (Linux), a positional reference, a stale quiz count and a missing correction note (AWS core), and two typos (coordinator). Stale counts that a check did call facts stay in: the Linux quiz button, the deployment patterns subtitle and the counts in research note 25. So 3 of the 64 are counts of the site's own material, not facts about technology.
- **Additions are not fixes.** The first half of the Deployment guide gained 31 missing details in texts that were right, the AWS core sections 20 new bullets and 8 longer ones, the second half 13 bullets and limits on 2 term cards.
- **A tag** is a More important, Less important or Can skip label on a topic, part, question, term card, case, review idea, role topic or plan step. Tags changed also include the two subjects that the coordinator moved from Less to More on existing study sheets. The 17 places on the new county IT sheet are not counted as tags. Two of the 48 changes (`sf-02`, `rk-01`) lowered tags that the data center check had set earlier the same day.
- **Key terms** are a "Key terms" line in a study section or a `terms` list on an interview guide topic. 57 new term cards were made for them and for the new topics, 22 of them by the two Key terms editors.

### Per check

| Check | Claims checked | Fixes as the check counts them | Distinct facts | Where the distinct facts were fixed |
|---|---|---|---|---|
| [Networking][n-net] | 107 (92 against a primary source) | 8 | 7 | 6 site, 1 research note only |
| [Linux, OS, logs and scripts][n-linux] | 67 (29 by running the labs) | 9 | 9 | site |
| [Web, HTTP, APIs and sign-in][n-web] | about 130 | 3, in 6 places | 3 | site and research note 24 |
| [Support process, incidents and TAM][n-sup] | 169 (89 in a private file) | 31 (4 site, 27 private) | 27 (4 site, 23 private) | 4 site; 23 private, of which 2 also in the site through other checks and 1 through the coordinator |
| [AWS core and the data profiles][n-aws] | 45 | 9 places | 4 | site (1 also research note 22) |
| [Deployment, first half][n-iac] | about 180 | 2, in 4 places | 2 | site (1 also research note 19) |
| [Deployment, second half][n-run] | about 110 | 6, in 7 places | 6 | site |
| [DevOps, SRE and platform][n-dev] | 132 | 2 (one wording) | 1 | site |
| [Data center and county IT][n-dc] | 76 | 7 | 7 | site (2 also research note 15) |
| [Coordinator][n-coord] | | 1 (the OpenSearch card) | 0 new | the same fact as a private fix |
| **Together** | **about 1,016** | **78** | **64** (66 less 2 found twice) | **43 site, 1 research only, 20 private only** |

| Check | Topics added | Tags added | Tags changed | 60-second answers | Key terms lines | Interview `terms` lists |
|---|---|---|---|---|---|---|
| [Networking][n-net] | 1 | 34 | 2 | 12 | 12 | |
| [Linux, OS, logs and scripts][n-linux] | 1, and 1 rebuilt from old text | 36 | 2 | 9 | 16 | |
| [Web, HTTP, APIs and sign-in][n-web] | 0 | 0 | 16 | 1 | 15 | |
| [Support process, incidents and TAM][n-sup] | 0 | 20 | 1 | 3 | 3 | 25 |
| [AWS core and the data profiles][n-aws] | 0 | 112 | 0 | 23 | 23 | |
| [Deployment, first half][n-iac] | 1 | 8 | 2 | 18 | 33 | |
| [Deployment, second half][n-run] | 4, plus 2 cases | 6 | 17 | 32 | 32 | |
| [DevOps, SRE and platform][n-dev] | 3 | 3 | 2 | 14 | 14 | 35 |
| [Data center and county IT][n-dc] | 23 | 157 | 2 | 20 | 20 | |
| Key terms editors ([network and Linux][n-ktnl], [web and databases][n-ktwd]) | | | | | | 157 |
| [Coordinator][n-coord] | 1 | 3 | 4 | 1 | 1 | |
| **Together** | **34, plus 2 cases** | **379** | **48** | **133** | **169** | **217** |

## 44 tracked fixes, six of them wrong or misleading

By my reading of the checks' own words, the 44 fixes in tracked files were: 6 wrong or misleading (the Linux and data center checks say 4 of them could have cost an interview answer: the full disk, the load average, the C13 cord and degaussing), 4 that said more than the source, 5 out of date because of 2026 changes, 20 less exact or less complete than the source, 3 stale counts of the site's own material, and 6 about sources and evidence (3 quotes from a page that can no longer be read, 1 claim without a source, 1 rounded loop size, 1 thin evidence line). In the last column, "error" means wrong, the other words say how it fell short.

| Area | File and item | Old claim | New claim | Primary source | Kind |
|---|---|---|---|---|---|
| Networking | `research/25`, counts paragraph | 33 quiz questions and 27 term cards in Networking in depth | Kept as history, with an update: 83 questions and 46 terms in Networking in depth, 27 questions and 86 terms in Networking, all 27 tagged for support | counted in the site data | count |
| Networking | `q/netdeep.js` `nd-60`, explanation | ENA Express can raise the per-flow limit to 25 Gbps | Adds that both ends must have it on, and that it works inside one Region | [ENA Express][ena] | incomplete |
| Networking | `support.js` `sup-net`, DNS step | The browser and operating system check their caches | Adds the hosts file, and that the `hosts:` line of `/etc/nsswitch.conf` sets whether the file or DNS comes first; the text no longer says the file usually comes first | [nsswitch.conf(5)][nsswitch] | imprecise |
| Networking | `sup-net`, TLS step | No round-trip count | TLS 1.3 needs one round trip before the request, TLS 1.2 two | [RFC 8446][rfc8446], [RFC 5246][rfc5246] | incomplete |
| Networking | `sup-net`, row "Connection refused" | Nothing listens on the port | Adds: the service listens only on 127.0.0.1, or a host firewall rejects | [RFC 9293][rfc9293], [iptables-extensions(8)][iptables] | incomplete |
| Networking | `sup-netdeep`, Connections and TLS; `t/netdeep.js` `time-wait` | `TIME_WAIT` is a normal, short wait after closing; it keeps late packets out of a new connection | On the side that closed first; 60 seconds on Linux, 2 x MSL (4 minutes) in the standard; the last ACK can be sent again; meanwhile that port can't be reused for the same server | [RFC 9293][rfc9293], [Linux tcp.h][tcph] | incomplete |
| Networking | `sup-netdeep`, DNS answers | Resolvers also cache "does not exist" | For the lower of the SOA TTL and the SOA minimum; 15 minutes with Route 53's defaults | [RFC 2308][rfc2308], [Route 53 SOA][r53soa] | incomplete |
| Linux | `support.js` `sup-linux`, In one minute | "No space left" while `df -h` shows free space means no free inodes, or a deleted file that a process still holds open | Free space in `df -h` points to inodes (`df -i`). A deleted file that is still open is the other picture: `df` says full and `du` can't find the files (`lsof +L1`) | [unlink(2)][unlink] | error |
| Linux | same | Compare the load average with the CPU count | The load counts processes that run or wait for a CPU and those in state D, usually waiting for a disk; then compare `us` and `sy` with `wa` | [proc_loadavg(5)][loadavg] | misleading |
| Linux | `sup-linux`, SSH table and recall answer; `diagrams.js` `linux-perms` caption (coordinator) | `~/.ssh` must be 700 and `authorized_keys` 600 | `sshd` ignores these files when other users can write to them (or to the home folder); 700 and 600 are the safe values | [sshd(8)][sshd] | too strict |
| Linux | `sup-linux`, SSH table | Connection refused: `sshd` not running, or on another port | Also a firewall on the server that rejects; "timed out" also covers a firewall on the server that drops | [iptables-extensions(8)][iptables] | incomplete |
| Linux | `sup-linux`, quiz button | Quiz me on Linux (33 questions) | Quiz me on Linux (the file has 56) | `site/data/q/linux.js` | count |
| Linux | `support-interviews.js` `sup-labs`, lab 2, answer 5 | With `-X POST`, curl keeps the POST after every redirect, and you get a 201 | curl sends the word POST again but not the body, so `/new` answers 201 with 0 bytes received; `--post301` (or a 308) keeps both | [everything curl][curlredir], and a lab run with curl 8.7.1 | error |
| Linux | `interview/linux-review.js`, `uptime -s` | The older `last reboot` is missing on Ubuntu 26.04 | It works only after installing the package wtmpdb, which ships `/usr/bin/last` | [wtmpdb files][wtmpdb], [util-linux changelog][utilchg] | imprecise |
| Linux | `linux-review.js`, kernel dump drill | Since 24.10 the installer sets up kdump on bigger machines, but cloud images don't have it | The installer turns it on with at least 4 CPU threads and 6 GB of memory; a cloud image is not set up by the installer, so check for kdump-tools | [Ubuntu kernel crash dump][kdump] | no source |
| Linux | `q/linux.js` `lin-62`, explanation | New kernels repeat it every second | From 6.5 on, the client's kernel repeats the first packet every second for the first four tries (`tcp_syn_linear_timeouts`) | [ip-sysctl 6.4][sysctl64], [ip-sysctl 6.5][sysctl65] | imprecise |
| Web | `support-interviews.js` `sup-web-cases`, case 29; `research/24`, case S29 | Fix: raise the cap or wait for access to resume | Ask for a higher usage tier, or wait until access resumes at 00:00 UTC on the first day of the next month. A lower spend limit that the customer set gives a 400 instead, and they can raise it at once | [Claude API rate limits][claude-rl] | imprecise |
| Web | `sup-api`, Level 3 "Not every 429 clears by waiting"; `research/24` | The monthly spend cap gives a 429 with no retry-after (true, but silent on limits the customer sets) | Adds: a lower spend limit that the customer set gives a 400 instead | [Claude API rate limits][claude-rl] | incomplete |
| Web | `sup-web`, Level 3, "499"; `research/24` | 499 appears only in nginx logs | 499 is nginx's own code, which proxies built on nginx use too. The client hung up first, so it shows in the log and never reaches the client | [nginx source][nginx499] | too strong |
| Support process | `support.js` `sup-lp`, hiring; `diagrams.js` `lp-star` caption (coordinator) | A quote from an atoz page calling STAR one way to structure answers | Amazon's interview guide calls STAR the cornerstone of its behavioral interviews, with answers of 2 to 3 minutes | [Amazon interview guide][amzguide] | quote that can't be checked |
| Support process | `sup-lp`, hiring | A quote from an atoz page: Amazon doesn't want perfect or rehearsed answers | Use "I" statements and numbers, and end with what you learned | [Amazon interview guide][amzguide] | quote that can't be checked |
| Support process | `sup-lp`, hiring | A quote from an atoz page on judging every candidate by the principles | The same point, now from Amazon's readable interview guide | [Amazon interview guide][amzguide] | quote that can't be checked |
| Support process | `interview/support-topics-1.js` `r-path`, deep point | AWS: a loop of usually four | Amazon's guide gives 4 to 6 interviews of 45 to 60 minutes; support candidates mostly report 4 | [Amazon interview guide][amzguide] | rounded |
| Support process (coordinator) | `t/analytics.js` `opensearch-cluster-health` | A single-node domain is always yellow, because no second node can hold the replicas | It stays yellow while its indexes ask for replicas, because a replica can't sit on the same node as its primary; adding a node or setting replicas to 0 turns it green. (The old "always" contradicted the card's next sentence) | [OpenSearch troubleshooting][os-err] | error |
| AWS core | `support.js` `sup-ml`, Bedrock errors | Most models are enabled on first use in 2026 | In commercial Regions most models are enabled on first use; the first call to a third-party model needs AWS Marketplace permissions and a valid payment method; an IAM policy or SCP that denies the model still blocks it | [Bedrock model access][bedrock-access] | incomplete |
| AWS core | `sup-db`, High CPU; `interview/db-topics-4.js`; `research/22`; `t/databases.js` card (coordinator) | Database Insights replaced Performance Insights, which ended on 2026-07-31 | It replaced the Performance Insights dashboard in mid-2026, and the Performance Insights API still works. AWS pages give both 2026-06-30 and 2026-07-31 | [Performance Insights overview][pi] | too strong |
| AWS core | `sup-core`, EC2 status checks; `t/aws-core.js` `status-check` | Two checks | Every instance gets the system and the instance check; Nitro instances also get the attached EBS check (`StatusCheckFailed_AttachedEBS`) | [EC2 status checks][ec2sc] | out of date |
| AWS core | `t/aws-core.js` `ebs` (two fields) and `availability-zone` | A volume lives in one Availability Zone; EBS volumes and subnets are zonal | Adds Multi-AZ volumes: gp3 or io2, chosen at creation, a synchronous copy, manual failover | [EBS Multi-AZ volumes][ebsmaz] | out of date |
| Deployment | `support-deploy.js` `sup-dep`, loop row; `research/19`, section 3 | Remote loops use Zoom or Amazon Chime | Amazon's page names Zoom or Chime, but AWS ended the Amazon Chime service on February 20, 2026, so use the link the recruiter sends | [Chime transition guide][chime] | out of date |
| Deployment | `sup-dep-beanstalk`, Logs and health; `t/cicd.js` `enhanced-health` | Ok, Warning, Degraded, Severe | OK, Warning, Degraded and Severe, plus Info, Pending, Unknown and Suspended; Suspended means Beanstalk stopped watching, for example because it can't use its service role | [Beanstalk health statuses][eb-health] | incomplete |
| Deployment | `sup-dep-iam`, CloudTrail: who changed what | Events appear within minutes, not instantly | CloudTrail delivers an event about 5 minutes after the call on average, and that time is not guaranteed | [How CloudTrail works][ct-how] | imprecise |
| Deployment | `sup-dep-ecs`, What ECS is, "Two roles"; `t/containers.js` `task-execution-role` | The execution role pulls the image and sends logs on Fargate; on EC2 instances the instance's role does both | On Fargate, ECS Managed Instances or external instances the execution role does it; on EC2 instances that you run, the instance's role does both by default | [Task execution role][ecs-exec] | out of date |
| Deployment | `sup-dep-scenarios`, case 30 | EKS never upgrades add-ons by itself | Upgrading the cluster does not upgrade its add-ons; update each one to a version made for the new Kubernetes version | [Update an add-on][eks-addon] | too strong |
| Deployment | `sup-dep-ecs`, Service deployments, circuit breaker | If too many fail, it marks the deployment failed | For rolling updates: too many failures in a row (by default half the desired count, at least 3 and at most 200; both can be changed). With no completed deployment to return to, the deployment stalls | [Circuit breaker][ecs-cb] | imprecise |
| Deployment | `sup-dep-lambda`, Versions and aliases | An alias can split traffic between two versions | Between two published versions, such as 90 and 10 percent; $LATEST cannot be one of them | [Weighted aliases][lambda-alias] | imprecise |
| Deployment | `sup-dep-patterns`, subtitle | 13 partial failure, 7 intermittent and 7 others | 15 partial failure, 8 intermittent and 9 others (P1 to P15, I1 to I8, W1 to W9) | counted in the section | count |
| DevOps | `interview/devops-deep.js`, topic `pull`; `q/k8s.js` `k8s-02` | Since 1.35 the node checks that this Pod's login may pull a private image and pulls again if the login changed; a changed login can make other nodes pull again | Since 1.35, for a private image, the node checks that this Pod's own login has pulled it before. A Pod that brings a login the node hasn't used for that image, such as a new pull secret, makes the node ask the registry again, so a bad login can fail even when the image is on the node | [Kubernetes images][k8s-images] | imprecise |
| Data center | `q/rack.js` `rk-06`; `dc-tech.js` `dct-rack`; new card `iec-c13-c19`; `research/15` | C13 and C14 are 10 A; North American C19 cords often rated 20 A; source a NetApp article | 10 A (C13, C14) and 16 A (C19, C20) under IEC; 15 A and 20 A under UL in North America | [Interpower][interpower] | error |
| Data center | `dct-safe`; `t/safety.js` `sanitize`; new quiz `sf-14` | Purge (degauss, crypto erase), with no limit on the media | Degaussing is a purge method for magnetic media only and does nothing to an SSD | [NIST SP 800-88 Rev. 2][nist88] | error |
| Data center | `t/safety.js` `sanitize` | (not stated) | Rev. 2 says several overwrite passes are not needed | [NIST SP 800-88 Rev. 2][nist88] | incomplete |
| Data center | `t/storage.js` `drive` | Interfaces: SATA, SAS, NVMe (U.2, U.3, E1.S) | U.2, U.3 and E1.S are form factors, not interfaces | [StorageReview][storrev] (secondary; SNIA's specifications are the primary) | imprecise |
| Data center | `t/safety.js` `loto` | Unplugging a cord-and-plug server you control is covered by an exception | Outside the standard only while the plug stays under your exclusive control | [OSHA 1910.147][osha147] | imprecise |
| Data center | `dct-hire`; `roles/dc-tech.js` background row (coordinator) | Forum only: candidates describe a screen, then technical and behavioral interviews, roughly half each | Counted reports by topic and employer, Amazon's interview loop page, and the formats of four employers | [Amazon interview loop][amz-loop], and the counts in the [data center check][n-dc] | thin evidence |
| Data center | `dct-hire`; `research/15` | 90 questions; SK0-006 is in beta | Up to 90 questions; the next Server+ has a beta from November 12, 2026 to February 4, 2027, and CompTIA gives its code both as SK0-006 and SK1-006 | [CompTIA A+][comptia-a], [CompTIA blog][comptia-blog] | out of date |

Each check searched `site/data`, `research/` and `reports/` for the old words of its fixes. None of them could search `private/`, which is not on this computer.

## The private practice files held the worst errors

The support check also read four private files outside the repository: 80 of its claims by hand, and 89 claims of one file with a checker agent (73 confirmed, 13 imprecise, 3 wrong). It fixed 27 places, which hold 23 facts. As the rules for this public note require, only the kinds of fact are named here. The site's own texts on ALB 503 and 504, on EC2 Instance Connect and on DNS over TCP were already right, so **practice from the site's version** of these answers.

| Kind of fact | Fixes | Source the fix rests on | In the site |
|---|---|---|---|
| EC2 status checks: how many kinds | 3 | [EC2 status checks][ec2sc] | Fixed there too, by the AWS core check |
| EC2 instance status check: what makes it fail | 1 | [EC2 status checks][ec2sc] | Three site texts still disagree (see [Still open](#still-open)) |
| EC2 Instance Connect and Session Manager: what network access each needs | 1 | [Instance Connect][eic], [Session Manager][ssm] | Already right |
| ALB 504: its causes | 3 | [ALB troubleshooting][alb-ts] | Already right |
| ALB 503: what it means, and when a target group fails open | 1 | [ALB troubleshooting][alb-ts], [ALB health checks][alb-hc] | Already right |
| CloudWatch's default EC2 metrics | 1 | [EC2 CloudWatch metrics][ec2-cw] | |
| Amazon hiring: the length of the whole process, and its source | 1 | [Amazon interview guide][amzguide] | |
| Amazon hiring: the length of the phone interview | 1 | [Amazon interview guide][amzguide] | |
| Amazon hiring: how the loop is held | 1 | [Amazon interview guide][amzguide] | |
| S3 request rate per prefix | 1 | [S3 performance][s3perf] | |
| Firehose retries, by destination | 1 | [Firehose retries][firehose] | |
| Lambda's recursive loop detection | 1 | [Lambda recursion][lambda-rec] | |
| YARN disk health thresholds | 1 | Hadoop defaults, checked by the checker agent | |
| Kinesis Client Library 3 tables | 1 | checked by the checker agent | |
| Amazon MSK ports | 1 | checked by the checker agent | |
| OpenSearch single-node status | 1 | [OpenSearch troubleshooting][os-err] | Fixed there too, by the coordinator |
| Bedrock timeouts and HTTP 529 | 1 | [Bedrock error codes][bedrock-err] | |
| Aurora's largest volume, by engine version | 1 | [Aurora storage][aurora] | |
| Well-Architected: the definition of operational excellence | 1 | [Well-Architected definitions][wa-def] | |
| Well-Architected: the wording of a design principle | 1 | checked by the checker agent | |
| DNS over TCP port 53 | 1 | [RFC 7766][rfc7766] | Already right (quiz `net-28`) |
| Linux file mode 644 | 1 | standard Unix modes | |
| Linux load average | 1 | [proc_loadavg(5)][loadavg] | Fixed there too, by the Linux check |
| **Together** | **27 fixes, 23 facts** | | 3 also fixed in the site |

## Coverage: county IT was the one empty area

`support#t-r-path` means the topic `r-path` of the interview guide `?guide=support`; names like `sup-lp` are sections of the study guide. Site coverage: **yes** (already there), **added** (added today), **partial**, **no**. Counts are as the checks give them; review sites were read only as search text, so most counts are minimums.

### AWS Support Engineer II, with the Deployment and the Web and Mobile areas

The owner has taken the online assessment, and the technical interviews come next: Deployment first, or Web and Mobile. Counts are from notes [19][r19] (16 AWS cloud support accounts), [25][r25] (20 reports and 24 AWS postings), [26][r26] (16 AWS Linux reports) and [28][r28], from Amazon's own pages and from [the posting][posting].

| What is tested | Evidence | Site | Where |
|---|---|---|---|
| Online tests: a work style assessment (10 to 20 minutes) and a work sample simulation (20 to 60) | [AWS hiring page][aws-hire] | added | `sup-lp`, term cards `work-style-assessment` and `work-sample-simulation`, workstyles.html |
| The assessment on the chosen profiles, with detailed Spark and Hadoop | The owner's own report; 6 sources for Spark, 5 for HDFS and YARN | yes | `sup-spark` (42 questions), `sup-hadoop` (20); Hadoop is now main reading of the subject `stream` |
| Phone screen | Amazon's guide: 30 to 45 minutes; support candidates report about an hour of technical questions | yes, made precise | `sup-lp`, `support#t-r-path` |
| Loop with a Bar Raiser | [Amazon's guide][amzguide]: 4 to 6 interviews of 45 to 60 minutes, a Bar Raiser from outside the hiring team; 6 of 9 AWS rows in note 28; support candidates mostly report 4 | yes, made precise | `sup-lp`, term card `interview-loop` |
| Leadership Principle stories in STAR form | Amazon's guide; 9 of 16 AWS accounts | yes | `sup-lp`, `sup-dep-lp`, `support#t-y-stories` |
| Networking | Of 20 reports and 24 postings: TCP 13 and 16, DNS 12 and 16, OSI 10 and 12, HTTP 8 and 12, TLS 7 and 3, DHCP 7 and 3, tools 7 and 9, subnets 5 and 3, routing 5 and 13, NAT 4 and 3, VPN 3 and 2, firewalls 2 and 9, load balancers 2 and 1 | yes | `sup-net`, `sup-netdeep`, `sup-netfirst`, `?guide=network` |
| Linux | Of 16 reports: boot 10, commands 8, memory 7, SSH 5, slow server 5, full disk 5, processes 4, permissions 4 | yes | `sup-linux`, `?guide=linux`, `labs/support/` |
| Troubleshooting out loud, and follow-ups until you reach your limit | 6 and 4 of 16 accounts | yes | `sup-dep-core`, 48 cases in `sup-dep-scenarios` |
| Git, infrastructure as code, CI/CD | 3 of 16; preferred in both AWS postings | yes; V1 and V2 pipelines added | `sup-dep-terraform`, `sup-dep-cfn`, `sup-dep-pipeline` |
| Deployment strategies and rollback | 2 of 16; "deployment" in the posting | yes | `sup-dep-basics`, `sup-dep-incident`, `sup-dep-patterns` |
| Configuration management (Chef, Puppet, Ansible) | Required by the [Deployment posting][dep-posting]; 0 accounts | yes | `sup-dep-tools` |
| Jenkins | Named in the posting; 0 accounts | partial | "Jenkins in brief", Less important |
| Containers, and the network under them | Docker in 2 of 16; a former AWS deployment engineer names container networking | yes; 2 networking topics added | `sup-dep-ecs`, `sup-dep-eks` |
| Designing a deployment from start to end | 1 candidate entry, seen only as a search result | added, Less important | "Putting a deployment together on AWS" |
| The Web and Mobile area: browser, CDN, API Gateway, Lambda, Cognito, CloudFront | That round's study sheet lists `browser` and `cdn` as More; the developer and mobile postings name HTTP verbs, the parts of a request and API troubleshooting; 2 reports, from 2024 and 2025 | yes | `sup-web` to `sup-web-cases`, `?guide=web` |
| Sign-in and cryptography | A preferred qualification of the posting | yes; 2 topics raised to More | `sup-auth`, `sup-web-path` |
| AI tools and agents | A basic qualification in all 48 US Support Engineer II and III postings | yes; 60-second answer added | `sup-aitools` |
| Leading incidents, Well-Architected reviews, game days | Duties in the posting | yes | `?guide=incident`, `sup-sup` |
| IAM in deployments | AWS core troubleshooting in the basic qualifications; no account names it | yes | `sup-core`, `sup-dep-iam` |
| A customer case, spoken or written | 1 AWS row (written cases, 2022) | yes | `support#t-r-role`, `incident#t-adv-write` |
| A prepared design | 1 account (Japan) | partial | `incident#t-adv-review`, `?guide=design` |
| Coding | 1 account (India, 2020) | partial | `sup-scripts` |
| Debugging a customer's SDK | AWS SDK credentials and retries | partial | `?guide=web` |

**Still open for this job:** no full public account of a US Support Engineer II loop, no 2026 report of the Web and Mobile round, and no account since 2021 that gives the questions of a Deployment loop. Ask the recruiter which areas the technical interviews cover and how many there are.

### Cloud support engineer at other clouds

15 accounts at 7 companies ([note 29][r29]).

| What is tested | Accounts of 15 | Site | Where |
|---|---|---|---|
| Behavior and stories | 14 | yes | `support#t-y-stories`, behavioral.html |
| Networking | 11 | yes | `?guide=network` |
| Linux and operating systems | 10 | yes | `?guide=linux` |
| Why support, and the resume line by line | 10 each | yes | `support#t-y-why`, `support#t-y-resume` |
| A troubleshooting scenario | 8 | yes | `support#t-r-broken`, 5 simulations |
| Databases or SQL | 6 | yes | `?guide=db` |
| Customer handling | 6 | yes | `support#t-u-first`, `support#t-u-angry` |
| Role play | 4 | yes | `support#t-r-role` |
| Coding | 4 | partial | `sup-scripts` |

### Technical support engineer or specialist at software companies

22 candidate texts and 6 published processes ([support check][n-sup]), 47 employers and 75 postings ([note 24][r24]), 13 detailed postings ([note 28][r28]). [GitLab][gl-support] publishes its order: a take-home first (6 calendar days), a recruiter call, a 90-minute technical interview on a broken server and customer scenarios, a panel with two support managers, a senior manager, and three references. [PostHog][posthog-sup] runs support scenarios with no live coding, an executive interview and a paid day.

| What is tested | Evidence | Site | Where |
|---|---|---|---|
| Troubleshooting | 45 of 47 employers | yes | `sup-web` |
| Technical questions as a round | 9 of 22 texts | yes | the support area guides |
| Recruiter, hiring manager | 7 and 6 of 22 | yes | `support#t-r-path` |
| Behavior | 6 of 22 as a round, 8 of 22 anywhere | yes | `support#t-y-stories` |
| A written ticket or take-home | 5 of 22; GitLab, Cockroach Labs | yes; GitLab's order added | `support#t-r-path`, `incident#t-adv-write` |
| A coding test | 5 of 22, mostly HackerRank | partial | `sup-scripts`; no HackerRank-style practice |
| A live broken system | 3 of 22; GitLab | yes | `support#t-r-broken`, `support#t-g-labs` |
| APIs and HTTP | 28 of 47 employers name APIs, 14 REST, 9 HTTP | yes | `sup-web`, `sup-api` |
| Sign-in | 16 of 47 authentication, 12 SSO or SAML, 11 OAuth or OpenID Connect | yes; tags raised | `sup-auth` |
| DNS and TLS | 9 and 7 of 47 | yes; tags raised | `sup-web-path` |
| Rate limits, retries, webhooks | 3, 1 and 2 of 47 | yes | `sup-api` |
| LLMs | 16 of 47 | yes | `sup-aitools` |
| Linux, logs and scripts | Linux or Windows administration in 8 of 13 detailed postings, scripts in 7 of 13; logs named by 27 of 47 employers, Python by 28 | yes | `sup-linux`, `sup-scripts`, `sup-labs` |
| Role play, SQL | 1 of 22 each | yes | `support#t-r-role`, `?guide=db` |
| A customer's SDK or client library | The [Spreedly][spreedly] and [Canvas Medical][canvas] postings | partial | AWS SDKs only |
| Distributed databases and tuning | SingleStore reports, a Yugabyte posting | partial | `?guide=db` |

For the software employers named in the web check, public reports say almost nothing about web topics. Their postings point to API and SDK troubleshooting (Spreedly, Canvas Medical) and to databases and distributed systems (SingleStore, Yugabyte).

### Technical Account Manager

17 candidate texts, 5 employer processes and 1 full AWS account ([support check][n-sup]). The fullest AWS account, from a seller of interview coaching, gives a phone interview and then four rounds over two days: technical breadth, technical depth with three behavioral questions, the hiring manager with five Leadership Principle questions, and a Bar Raiser ([bigtechcareers][btc]). [PostHog's TAM process][posthog-tam] has a 15 to 20 minute demo of the candidate's current product and a paid day with tasks such as ranking customers. [MongoDB][mongodb] asks customer success candidates for a presentation. AWS Enterprise Support includes a designated TAM and strategic business reviews ([AWS plans][sup-plans]), and GitLab describes its executive business review as not a renewal conversation, typically 90 minutes ([GitLab][gl-ebr]).

| What is tested | Texts of 17 | Processes of 5 | Site | Where |
|---|---|---|---|---|
| Technical depth and breadth | 8 | 4 | yes | the support area guides |
| Behavior and Leadership Principles | 7 | 3 | yes | `sup-lp`, `support#t-y-stories` |
| Presentation, demo or role play | 6 | 3 | partial | `?guide=se` for the role `solutions`, not the support role |
| Hiring manager | 3 | 5 | yes | `se#t-tam` |
| Account management, business reviews | 0 | 2 | yes; a follow-up and a practice question added | "Customer success and onboarding", `incident#t-adv-leaders` |
| The TAM's place in AWS Support | AWS plan and team pages | | yes; a tag reason and two deep points added | `incident#t-adv-who` |
| Escalation | 1 | 0 | yes | `incident#t-inc-escalate` |
| Writing, coding | 0 | 0 | no | not needed |

### DevOps, SRE, platform and cloud operations engineers

Sources: 721 DevOps and platform postings (88 in Northern Virginia and DC) counted on 2026-12-22, a vendor's count of 134 recorded interviews ([MeetAssist][meetassist], a seller of an interview assistant), 12 experienced and 7 early-career accounts, 5 employer pages such as [GitLab's infrastructure hiring][gl-infra], and the 10 saved postings ([DevOps check][n-dev], notes [23][r23] and [30][r30]). Core, Often, Sometimes and Rare are the DevOps check's reading of these sources; the survey does not split the four job types, and the accounts lean to SRE jobs at very large companies.

| What is tested | DevOps | SRE | Platform | Cloud ops | Evidence | Site |
|---|---|---|---|---|---|---|
| Pipelines, failed builds, release and rollback | Core | Often | Core | Often | 63% of postings, vendor 50%, 4 of 12 accounts | yes (`dev-pipe`, topics `pipe`, `failed`) |
| Kubernetes objects and the four bad states | Core | Often | Core | Sometimes | 66%, vendor 40%, 4 of 12 | yes (`dev-k8s`, 10 More topics) |
| Cluster upgrades and node pools | Sometimes | Rare | Core | Sometimes | kubeadm, EKS and AKS pages; 3 of 10 saved postings name AKS | added |
| Docker images, exit codes, networks | Core | Sometimes | Core | Sometimes | containers 55%, Docker by name 28% | yes (`dev-docker`) |
| Terraform state, plan, a partial apply | Core | Sometimes | Core | Core | Terraform 58%, any infrastructure as code 68% (77% in Northern Virginia), 2 of 12 | yes |
| CloudFormation | Rare | Rare | Rare | AWS jobs | 10% | yes; More for AWS support only |
| Ansible | Sometimes | Rare | Rare | Often | 23% (34% in Northern Virginia), 2 of 10 saved | yes, Less important |
| Azure: AKS, Pipelines, Bicep, Monitor | Often near Washington | Rare | Often near Washington | Often | 31% (39% in Northern Virginia), 6 of 10 saved | added, More important |
| Windows Server and PowerShell | Rare | Rare | Rare | Sometimes | 3 of 10 saved; no survey count | added, Less important |
| Monitoring, SLOs, alerts | Core | Core | Often | Core | 76%, vendor 36%, 5 of 12 | yes (`dev-sre`) |
| Incidents and on-call | Often | Core | Often | Core | 55%, 5 of 12 | yes, and `?guide=incident` |
| Linux troubleshooting | Often | Core | Often | Core | 8 of 12, 40% | yes, `?guide=linux` |
| Networking | Often | Core | Often | Often | 4 of 12 (5 of 7 early career), 53% | yes, `?guide=network` |
| Coding: a log script or small tool | Often | Often | Often | Sometimes | 4 to 7 of 12; all 12 had some coding | yes |
| Coding: an algorithm puzzle | Sometimes | Often at large firms | Sometimes | Rare | 7 of 12, mostly very large firms | partial |
| System design | Sometimes | Often | Often | Rare | 7 of 12 | yes, `?guide=design` |
| The cost of a cluster | Rare | Rare | Sometimes | Sometimes | 2 of 10 saved | partial (one follow-up) |
| Image scanning, supply chain | Sometimes | Rare | Sometimes | Sometimes | no count | partial |
| Behavior and resume | Core | Core | Core | Core | 11 of 12 | yes |

For SRE loops, the networking and Linux checks add this depth:

| What SRE loops ask | Evidence | Site |
|---|---|---|
| TCP states, `TIME_WAIT`, the handshake and the close | 6 short SRE reviews (search text) and 1 full [Google SRE account][aced-sre] | yes; the length of `TIME_WAIT` added |
| DNS resolution and the whole way from an address to a page | the same | yes |
| DNS at a company that runs DNS: zone transfers, DNSSEC, key rotation | 1 [Verisign review][verisign], seen as search text | added, Less important; read it as More for that job |
| OS internals: signals, fork and exec, inodes, memory layout, power-on to system calls | Search summaries and 2 prep guides for Google SRE and Meta production engineer | partial: the ideas, not kernel depth (none of the owner's targets is such a job) |
| Sockets and system calls behind a request | 1 | no |
| QUIC and HTTP/3 | 1 | Can skip, as before (`nd-33`) |

### County IT technician and IT analyst

Before this check the site had no county IT material, and nothing on Active Directory beyond one part of Operating system basics. Sources: 4 reports and 11 postings or HR pages (several only as search summaries), 3 generic guides, and no candidate report for the two county jobs in the tracker ([data center and IT check][n-dc]). How the counties hire: Fairfax interviews at least half plus one of a referred list of 10 to 15, usually with a panel of three or more, may add an exercise or a written, oral or performance test, and takes 6 to 8 weeks ([Fairfax][fairfax]). Prince William's department usually contacts the people it will interview within one to three weeks of the closing date, and gives a typing test only to them ([Prince William FAQ][pwc-faq]); it credits only supplemental answers that the work history backs ([posting][pwc-post]). Loudoun does not consider "See resume" answers and runs fingerprint, criminal, credit and DMV checks ([posting][loudoun-post]). A structured interview asks every candidate the same prepared questions and scores them against set benchmarks ([OPM][opm]).

| IT technician topic | Total sources | Site |
|---|---|---|
| Active Directory | 8 | added (`it-accounts`) |
| A panel with set questions | 7 | added (`it-hire`) |
| The supplemental questionnaire | 6 | added |
| User and group management | 6 | added |
| PC hardware troubleshooting | 5 | added (`it-pc`) |
| Password reset and unlock | 4 | added |
| New PC setup and retirement | 4 | added (Windows 11, Autopilot) |
| Microsoft 365 | 4 | added (`it-m365`) |
| Tickets and SLAs | 4 | added (`it-tickets`) |
| Customer service, a frustrated user | 4 | added (a panel story), and the shared customer pages |
| A hands-on, written or typing test | 4 | added: what is known; the contents are unknown |
| Background checks; references | 4; 3 | added |
| Training and documentation | 4 | added (tickets and knowledge base articles) |
| Printers | 3 | added |
| LAN, Wi-Fi and VPN at a desk | 3 | partial: the network guide, no Wi-Fi or VPN client troubleshooting |
| Department applications | 3 | added: how to talk about a system you don't know |
| "Tell me about a time" | 3 | yes |
| Group Policy | 2 | added, Less important |
| Security and compliance | 2 | partial: identity checks and BitLocker, no HIPAA |
| Mobile devices | 2 | partial: MDM and MAM only |
| Windows 10 or 11 by name | 2 | added |
| Remote support tools | 1 | partial |
| Point-of-sale devices; why government | 1 each | added |
| MFA, ITIL, Intune, Entra ID | 0 | added, Less important |

| IT analyst (application analyst) topic | Postings of 3 | Site |
|---|---|---|
| Reports and SQL | 3 | added (`it-apps`, linked to the SQL subject) |
| Support of the system's users (Tier 2 or 3) | 3 | yes |
| User account audits | 2 | added |
| Records requests under Virginia's FOIA | 2 | added, from the [Code of Virginia][va-foia] |
| Test cases, test scripts and user guides | 2 | added (a 60-second answer on testing a change) |
| HR system support: Oracle HCM and similar | 2 | added ([OTBI][otbi], BI Publisher, Fast Formula, HCM Data Loader) |
| Power Platform, RecTrac, Jira and Planner | 1 | no |

### Data center technician

Candidate reports read as search summaries (Amazon, Microsoft, Google, Equinix), a prep company's page ([aced.io][dc-blog]), and the ten newest Amazon postings in Virginia. None of those postings names RAID, a BMC, ESD, lockout/tagout, arc flash, OSHA or Server+. Reported formats: Amazon, a first round of about an hour and then 3 or 4 interviews of 45 to 60 minutes; Google, a phone screen and about 3 interviews of 45 minutes; Microsoft, two parts, one mostly behavioral; Equinix, a video screen and a 30-minute panel.

| Topic | Sources | Site |
|---|---|---|
| A troubleshooting scenario: no power, no display, a server offline, boot problems | 8 to 10 | yes (Fault diagnosis) |
| Behavioral questions in STAR form | 8 or more | yes |
| Linux: commands, file systems, log locations | 5 to 8 | yes; now More important on the sheet and in the role |
| Server components | 4 to 5 | yes |
| Amazon Leadership Principles | 3 to 4, and [Amazon's loop page][amz-loop] | yes |
| RAID; DNS and DHCP; fiber and optics | 3 each | yes |
| Spanning tree and TTL | 3 | added (STP was nowhere on the site) |
| Power and cooling: a UPS outage, N+1, 2N, PUE | 3 | partial: no generators, switchgear or building management depth |
| Basic IP; the OSI model | 2 | yes |
| Copper cable categories | 1, plus 1 | added (a Cat6A card and `rk-16`) |
| Planning a rack; safety (ESD only) | 1 each | yes |
| A hands-on test | 0 | not needed |

## 36 topics and cases added, 379 tags added, 48 changed

### Every added topic

| # | Title | Section | Tag | Evidence |
|---|---|---|---|---|
| 1 | DNS at a company that runs DNS (zone transfers, DNSSEC, anycast) | `sup-net` Networking | Less (read as More for an SRE job at a DNS company) | 1 Verisign review snippet; [RFC 4033][rfc4033], [RFC 4786][rfc4786], [RFC 1996][rfc1996], [RFC 1995][rfc1995], [RFC 5936][rfc5936], [root-servers.org][rootservers] |
| 2 | Help desk and IT jobs: accounts, policies and PCs | `sup-osbasics` Operating system basics | Less (the text says More for IT jobs) | 1 county IT technician posting, a 2012 Microsoft support interview account, a 2015 county report and help desk question lists; [event 4740][ev4740], [Group Policy processing][gpproc], [CISA AA23-320A][cisa] |
| 3 | Platform branches and retirement | `sup-dep-beanstalk` Elastic Beanstalk | Less | No interview account; a real customer question since the last AL2 branches retired on August 6, 2026 ([policy][eb-policy], [schedule][eb-sched]) |
| 4 | Putting a deployment together on AWS (a Likely question, a 60-second answer and Key terms) | `sup-dep-basics` Deployment basics | Less | 1 candidate account in [note 19][r19], section 9, seen only as a search result |
| 5 | Task networking: awsvpc and ENI limits | `sup-dep-ecs` ECS and ECR | Less | A former AWS deployment engineer names container networking; [ENI trunking][ecs-eni], [service event messages][ecs-events] |
| 6 | Pod IP addresses: the VPC CNI | `sup-dep-eks` EKS | Less | The same engineer; [more IP addresses][eks-ip], [prefix mode][eks-prefix] |
| 7 | Lifecycle hooks and warm pools | `sup-dep-asg` Auto Scaling | Less | 1 of 16 accounts names autoscaling; [lifecycle hooks][asg-hooks], [warm pools][asg-warm] |
| 8 | Network Load Balancers, and what the target sees | `sup-dep-elb` Load balancers | Less | Networking with load balancers in 12 of 16 accounts; the subject promised an ALB or NLB choice; [NLB attributes][nlb-attr], [NLB idle timeout][nlb-idle] |
| 9 | Case 47: we swapped to the new environment, but some users still reach the old one | `sup-dep-scenarios` | Less | DNS in 12 of 16 accounts; [Beanstalk blue/green and DNS][eb-dns] |
| 10 | Case 48: deployments to our instances started failing, and the disk is full | `sup-dep-scenarios` | Less | Linux 9 and operating systems 6 of 16; [CodeDeploy agent][cd-agent], [CloudWatch agent metrics][cw-agent] |
| 11 | Azure for a DevOps or platform job: AKS, Pipelines and Bicep | `?guide=devops` | More | 31% of 721 postings, 39% in Northern Virginia, 6 of 10 saved postings; [ACR with AKS][aks-acr], [Azure Pipelines][azp], [Bicep][bicep] |
| 12 | Windows Server and PowerShell, for a Linux person | `?guide=devops` | Less | 3 of 10 saved postings, no interview account; [Get-Service][getsvc], [OpenSSH for Windows][winssh] |
| 13 | Upgrading the cluster | `dev-k8s` Kubernetes | Less (More for platform jobs, said in the text) | [kubeadm upgrades][kubeadm], [EKS updates][eks-upd], [AKS versions][aks-ver]; 3 of 10 saved postings name AKS |
| 14 | The panel interview | `it-hire` County IT jobs | More | A panel with set questions in 7 sources; [OPM][opm], [Fairfax][fairfax] |
| 15 | The application and the supplemental questions | `it-hire` | Less | 6 postings and HR pages |
| 16 | References, background checks and the wait | `it-hire` | Less | Background checks 4, references 3 |
| 17 | What two county postings ask for | `it-hire` | Less | The [Loudoun][loudoun-post] and [Prince William][pwc-post] postings |
| 18 | Someone cannot sign in | `it-accounts` User accounts | More | Active Directory 8, password resets 4 |
| 19 | Groups: who may open what | `it-accounts` | Less | User and group management 6 |
| 20 | Group Policy: why a setting did not arrive | `it-accounts` | Less | 2 guides |
| 21 | A computer will not start, or is slow | `it-pc` Desktops, laptops, printers and devices | More | PC troubleshooting 5 |
| 22 | Printers and other devices | `it-pc` | Less | Printers 3, mobile devices 2, point of sale 1 |
| 23 | BitLocker recovery | `it-pc` | Less | Security and compliance 2 |
| 24 | Windows 11, and setting up new PCs | `it-pc` | Less | New PC setup 4, Windows by name 2 |
| 25 | Accounts in the cloud: Entra ID and the sync | `it-m365` Microsoft 365, Entra ID and Intune | Less | Microsoft 365 in 4 postings; 0 for Entra ID |
| 26 | Self-service password reset and MFA | `it-m365` | Less | 0 |
| 27 | Intune: managed devices and apps | `it-m365` | Less | 0 |
| 28 | A ticket that the next person can use | `it-tickets` Tickets, priorities and changes | More | Tickets and SLAs 4, training and documentation 4 |
| 29 | ITIL words: incident, request, problem and change | `it-tickets` | Less | 0 |
| 30 | Changes: approval before the work | `it-tickets` | Less | no count |
| 31 | What the posting asks for | `it-apps` Application analyst jobs | More | 3 Prince William IT Analyst postings |
| 32 | Oracle HCM words to know | `it-apps` | Less | 2 postings; [OTBI][otbi] |
| 33 | User account audits | `it-apps` | Less | 2 postings |
| 34 | Records requests under Virginia's FOIA | `it-apps` | Less | 2 postings; [Code of Virginia][va-foia] |
| 35 | Certifications: A+, Network+ and Server+ | `dct-hire` How hiring works | Less | [CompTIA A+][comptia-a], [CompTIA blog][comptia-blog] |
| 36 | Spanning tree and TTL | `dct-cli` Linux and network commands | Less | 3 sources (Amazon, Google and Equinix reports) |

Also new: the heading "Boot, step by step" in `sup-linux`, made from existing text and tagged More (boot in 10 of 16 AWS reports). Other additions: 35 quiz questions (`os-25` to `os-27`; `cicd-10` to `cicd-12` and `iac-14`; `hw-13`, `hw-14`, `dg-13`, `dg-14`, `sf-13`, `sf-14`, `st-13`, `st-14`, `rk-16`, `rk-17`; `its-01` to `its-18`), 1 practice question on business reviews in the incident guide, 57 term cards (1 Linux, 4 support rounds, 2 deployment, 28 data center and IT, 22 by the Key terms editors), 8 review-sheet ideas, 3 recall questions, and follow-ups and deep points in the support, incident and DevOps guides.

### Tags added, by area

| Area | Tags added | Where |
|---|---|---|
| Networking | 34 | 27 Networking quiz items for support, which had none (17 More, 10 Less); 6 topics in `sup-net` (5 More, 1 Less); the new DNS company topic (Less) |
| Linux, OS, logs and scripts | 36 | 28 on items that had none: 4 `sup-linux` headings and 3 recall questions (More), 11 data center quiz items (6 More, 5 Less), 4 data center terms (2 More, 2 Less), 6 terms for a second role (`dmesg` and `lsblk` More for dc-tech; `exit-status`, `set-lookup` and `big-o` Less and `edge-case` More for solutions). 8 on new items |
| Web, HTTP, APIs and sign-in | 0 | every item already had one |
| Support process, incidents and TAM | 20 | 7 headings in `sup-lp` and `sup-sup` (3 More, 4 Less), 4 term cards (2 More, 2 Less), 1 practice question (Less), 8 review-sheet ideas (More) |
| AWS core and the data profiles | 112 | 22 guide topics (15 More, 5 Less, 2 Can skip, in `sup-core`, `sup-db`, `sup-bd`, `sup-an`, `sup-ml`) and 90 quiz items for support (64 More, 26 Less): aws-core 27, bigdata 16, analytics 20, aiml 24, and `llm-02`, `strm-18`, `cloud-13` |
| Deployment, first half | 8 | The Beanstalk topic (Less), 4 new quiz items (`cicd-10` More, `cicd-11` Less, `cicd-12` Less, `iac-14` More for support and Less for devops), 2 new terms (Less) |
| Deployment, second half | 6 | 4 new topics and 2 new cases, all Less |
| DevOps, SRE and platform | 3 | `azure` (More), `windows` (Less), "Upgrading the cluster" (Less) |
| Data center and county IT | 157 | 55 parts: 34 data center (14 More, 16 Less, 4 Can skip) and 21 IT (5 More, 16 Less). 102 questions: 84 data center (36 More, 35 Less, 13 Can skip, 12 of them for dc-capacity in `power.js`) and 18 IT (6 More, 11 Less, 1 Can skip). No part or question in these files had a tag before |
| Coordinator | 3 | "Putting a deployment together on AWS" (Less); the support role's topic `itsupport` and plan step `itdesk` (Less) |
| **Together** | **379** | |

### Every tag change

| # | Item | Old | New | Reason |
|---|---|---|---|---|
| 1 | `sup-netfirst`, "Why these topics" | More | Less | It explains the order with counts; nothing in it is asked |
| 2 | Quiz `net-05`, the handshake order, role devops | Less | More | Three short SRE and DevOps reviews name the handshake; it is the most counted topic for support too |
| 3 | `sup-osbasics`, "What is asked" | More | Less | It is the evidence for the section, not something to say in an interview |
| 4 | Linux guide topic `links`, hard and symbolic links | More | Less | 0 of 16 AWS reports, 3 of 17 similar-job reports |
| 5 | `sup-web-path`, TLS and certificates | Less | More | 7 of 20 AWS support reports; the posting prefers cryptography; the round's sheet already lists `tls` as More |
| 6 | `sup-web-path`, DNS | Less | More | 12 of 20 reports, 16 of 24 postings |
| 7 | `sup-api`, Rate limits, retries and idempotency | Less | More | An API can't be troubleshot without it (note 24's own rule); API Gateway and Lambda throttling give 429 ([quotas][apigw-limits]) |
| 8 | `sup-auth`, OpenID Connect and JWTs | Less | More | The posting prefers authentication, authorization and SSO; 11 of 47 employers name OAuth or OpenID Connect |
| 9 | `sup-auth`, SAML and single sign-on | Less | More | The posting names SSO; 12 of 47 employers |
| 10 | `sup-web-path` check: what does a certificate prove? | Less | More | The core of the raised TLS topic |
| 11 | `sup-web-path` check: move a site to a new server with little downtime | Less | More | The core of the raised DNS topic (lower the TTL first) |
| 12 | `sup-api` check: a customer gets 429s but says they're under the limit | Less | More | The core of the raised rate limit topic |
| 13 | `sup-api` check: when should a client not retry? | Less | More | The same |
| 14 | `sup-auth` check: the ID token or the access token to the API? | Less | More | The Cognito authorizer case ([API Gateway][apigw-cognito]) |
| 15 | `sup-auth` check: a token looks fine but is rejected | Less | More | The core of the raised JWT topic |
| 16 | `sup-auth` check: how do SAML and OpenID Connect differ? | Less | More | A common question once SSO is in the posting |
| 17 | Quiz `api-12`, a SAML assertion "not yet valid" | Less | More | The core SAML failure: clocks that differ |
| 18 | Quiz `api-20`, 429 at 40 calls a minute under a limit of 60 | Less | More | The core rate limit failure |
| 19 | Quiz `api-32`, "unknown key" after a signing key change | Less | More | The core JWT check, the key list |
| 20 | Quiz `web-32`, what a signature proves | Less | More | The posting names cryptography |
| 21 | `support#t-g-labs`, Free places to practice | More | Less | None of the 35 accounts in notes 28 and 29 mentions practice sites; they are tools for the More important rounds |
| 22 | `sup-dep-cfn`, AWS CDK | More | Less | No posting row or account names it; its failures are CloudFormation failures ([CDK][cdk]) |
| 23 | Term `cdk`, role support | More | Less | The same |
| 24 | Case 2, the pipeline did not start after a push to main | More | Less | A short list of settings; the lesson stays in the pipeline section |
| 25 | Case 4, CodeBuild in a VPC times out downloading packages | More | Less | The same lesson as case 20 (private subnet and NAT) |
| 26 | Case 6, every deployment fails at ApplicationStop | More | Less | One CodeDeploy fact; cases 5 and 7 keep it |
| 27 | Case 11, the stack is stuck in DELETE_FAILED | More | Less | A simple case; cases 9, 10 and 15 keep it |
| 28 | Case 21, ResourceInitializationError for a secret | More | Less | The same checks as case 20 |
| 29 | Case 29, PodEvictionFailure in a node group update | More | Less | Repeats the EKS Likely question and P14 |
| 30 | Pattern P14, an EKS node group update failed halfway | More | Less | The same question as the EKS Likely question |
| 31 | Pattern I3, a burst of 5xx errors during every deployment | More | Less | Repeats I8 and case 39 |
| 32 | Practice 25, releasing a stuck Terraform lock | More | Less | Repeats case 17 |
| 33 | Practice 28, three causes of DELETE_FAILED | More | Less | Mirrors case 11 |
| 34 | Practice 29, ApplicationStop still failing after a fix | More | Less | Mirrors case 6 |
| 35 | Practice 30, the CodeDeploy in-place events in order | More | Less | A memorized order |
| 36 | Practice 39, "Missing Authentication Token" | More | Less | Covered by the API Gateway table and its 60-second answer |
| 37 | Practice 44, `terraform plan -refresh-only` | More | Less | Covered by case 18 |
| 38 | Practice 46, the cause of PodEvictionFailure | More | Less | Repeats the EKS Likely question |
| 39 | Practice 53, a skipped resource in continue-update-rollback | More | Less | Covered by case 9 |
| 40 | Practice 62, a Terraform apply that timed out while the database finished | More | Less | Covered by P13 |
| 41 | Quiz `k8s-12`, what Helm adds, role support | More | Less | Helm in 15% of postings; the interview topic `helm` is Less |
| 42 | Quiz `k8s-12`, role devops | More | Less | The same |
| 43 | Quiz `sf-02`, latent ESD damage, dc-tech | More (set earlier the same day) | Less | Repeats `sf-01`; ESD is asked in 1 source |
| 44 | Quiz `rk-01`, 1U is 1.75 inches, dc-tech | More (set earlier the same day) | Less | The number is trivia; the unit is in a More important part |
| 45 | DevOps sheet, round "tools": subject `azure` | Less | More | Named in 39% of Northern Virginia DevOps postings and in 6 of the 10 saved ones (coordinator, from the DevOps check) |
| 46 | Data center technician sheet, round "tech": subject `linux-short` | Less | More | Linux in 5 to 8 reports (coordinator, from the data center check) |
| 47 | Role dc-tech, topic `linuxnet` | Less | More | The same |
| 48 | Role dc-tech, plan step `cli` | Less | More | The same |

Not a tag, but a priority change: the subject `stream` now reads `sup-hadoop` as main reading instead of deeper reading, because the assessment asked detailed Hadoop questions. Kept after checking: `nd-12` stays Can skip; `incident#t-adv-review` and `incident#t-pre-game` stay More (the posting names Well-Architected reviews and game days); Terraform keeps its 7 More topics; `net-06` stays Less for devops; Lambda (5 of 5 More) and Systems Manager (4 of 5) stay More because cases 31 to 37 rely on them, but they are the first to treat as Less if time is short. After the changes, More important is 26 of 48 cases (was 32 of 46), 20 of 32 pattern questions (was 22) and 46 of 69 practice questions (was 55).

### Study map changes

- A new job family, **"IT technician or IT analyst, as at a county"** (`it-gov`), tried before the software support family, with three rounds: application and supplemental questions; panel interview; exercise, typing or skills test. Its sheet places 7 subjects as More and 10 as Less. Help desk and county IT titles used to get the software support sheet, where Windows is Less important.
- New subjects `rounds-it`, `it-desk` and `it-analyst`; a new topic `itsupport` with the files `q/itsupport.js` and `t/itsupport.js`; the support role gained the topic `itsupport` (Less, 150 minutes) and the plan step `itdesk`, and `itsupport` joined "Redo your misses".
- The subject `dns` links the new DNS company topic; `azure` reads `devops#azure`; `os` reads `devops#windows` as deeper reading.
- Term cards moved to fitting subjects: `star-method` (stories), `work-style-assessment` and `work-sample-simulation` (tests), `interview-loop` (rounds-support), `url-rewrite` (cdn), `source-map` (browser).
- The data center sheet's round text and "How sure is this order?" line now give counts, and the role's background row says "Candidate reports" with counts instead of "Forum only".
- `site/data/picks.js` was regenerated.

## Every technical More important topic now has a spoken answer and Key terms

Before this check, the only "Say it in 60 seconds" answers in these study sections were 17 in the first half of the Deployment guide, no study section in this family had a Key terms line, and none of the 214 More important topics of the seven interview guides had a `terms` list (their model answers already were the spoken answers). Now each More important topic of a technical study section has both, in its own text or, in the first half of the Deployment guide, in the text next to it. In the Deployment guide, the quick review, the interview map and the Leadership Principle stories were left without them on purpose.

| Area | 60-second answers | Key terms | "In one minute" | Interview guide | Still missing |
|---|---|---|---|---|---|
| Networking (`sup-net`, `sup-netdeep`, `sup-netfirst`) | 12 added; all 12 More topics (0 before) | 12 lines, 4 or 5 terms each | 3 rewritten to list every More point | `?guide=network`: model answers on all 84 topics; `terms` on 54 of 54 More topics, with 7 new cards | No `why` lines with evidence counts on guide topics |
| Linux, OS, logs, scripts (`sup-linux`, `sup-scripts`, `sup-osbasics`, `sup-labs`) | 9 added; all More topics | 16 lines, 4 to 6 terms | 4 updated | `?guide=linux`: `terms` on 26 of 26, with 3 new cards | |
| Web, APIs, sign-in, AI tools (8 sections) | 1 added; all 15 More topics | 15 lines (0 before) | 10 points added in 5 sections | `?guide=web` 62 of 62 and `?guide=db` 15 of 15, with 12 new cards | The 30 cases in `sup-web-cases` have no separate answers; they are one-minute answers already ("Say", "Prove it", "Fix") |
| Support process, incidents, TAM (`sup-lp`, `sup-sup`) | 3 added | 3 lines | each section has one | `?guide=support` 10 and `?guide=incident` 15 `terms` lists; the review sheets now have an idea for every More topic (support 22, incident 20) | The review sheets don't link to their topics |
| AWS core and data profiles (7 sections) | 23 added; all 23 More topics | 23 lines | `sup-bd` and `sup-core` gained a line | | Term cards in `t/aws-core.js` (85), `t/analytics.js` (67), `t/aiml.js` (62) and `t/bigdata.js` (31) have no support tags |
| Deployment, first half (13 sections) | 18 added; 34 of 62 More topics have their own (17 before) | 33 lines; 32 of 62 have their own (0 before) | 4 updated | | The other 28 and 30 share a neighbor's answer or terms; the quick review, the interview map, the three patterns and the stories have none on purpose |
| Deployment, second half (10 sections) | 32 added; all 32 More topics of the 7 study sections | 32 lines | 3 added (cases, patterns, practice) | | |
| DevOps, SRE, platform (4 sections) | 14 added; all 14 More parts | 14 lines | 4 of 4 updated | `?guide=devops`: `terms` on 35 topics (all 32 More, plus 3 Less) | |
| Data center and county IT (13 sections) | 20 added; all 19 More parts | 20 lines | 13 of 13 sections (8 new) | | The new data center cards have no Mandarin term, unlike the older cards |
| Coordinator (`sup-dep-basics`) | 1 | 1 | | | |

Everywhere: the answers were timed by word count (about 150 words a minute), not read aloud, and most changed pages were checked in a browser on a test server but not on an iPad.

## Study these 10 topics first

For the AWS Support Engineer II interviews and the support, cloud and infrastructure family in general. The ranking is the coordinator's; the reasons are the evidence in the checks.

| Rank | Topic | Why it comes first | Where |
|---|---|---|---|
| 1 | **Leadership Principle stories in STAR form, starting with "Have Backbone; Disagree and Commit"** | Amazon's interview guide calls STAR the cornerstone of its behavioral interviews, with 2 to 3 minute answers; the principles came up in 9 of 16 AWS cloud support accounts and a round about the person in 14 of 15 support accounts elsewhere; Have Backbone was the weakest principle in the owner's practice runs | `sup-lp`, `sup-dep-lp`, `support#t-y-stories`, behavioral.html |
| 2 | **The troubleshooting method and the three patterns, saying who wrote the error** | 45 of 47 software employers name troubleshooting; 6 of 16 AWS accounts describe troubleshooting out loud and 4 of 16 follow-ups until the candidate's limit; partial failure, intermittent failure and "works here, fails there" are the shape of most technical questions | `sup-web`, `sup-dep-core`, `sup-dep-patterns` |
| 3 | **TCP: the handshake, connection refused against timed out** | The most counted topic: 13 of 20 AWS support reports and 16 of 24 AWS postings, and named in SRE and DevOps reviews | `sup-netfirst`, `sup-net` Connection errors |
| 4 | **DNS: the lookup, caching and TTL, reading `dig`** | 12 of 20 reports, 16 of 24 postings, 6 of 7 other support reviews and every SRE source; the negative-cache time is now on the page | `sup-net`, `sup-netdeep` DNS answers, `sup-web-path` |
| 5 | **Load balancers: health checks, 502, 503 and 504** | Networking with load balancers came up in 12 of 16 AWS accounts and HTTP in 8 of 20 reports; a bad deployment usually reaches users as a 5xx; the private practice answers had 503 and 504 wrong until this check | `sup-dep-elb`, cases 38 to 40, `sup-net` HTTP status codes |
| 6 | **Deployment strategies and rollback safety, with the three core deployment questions** | Strategies and rollback in 2 of 16 accounts, "deployment" and leading critical incidents in the posting; the three core questions frame most Deployment questions | `sup-dep-basics`, `sup-dep-incident`, `sup-dep-core` |
| 7 | **CloudFormation stuck states, and Terraform state and a failed apply** | CloudFormation is the core AWS tool of the Deployment area, with a clear next step in each state; Terraform is on the owner's resume, topics follow the candidate's background in 6 of 16 accounts, and infrastructure as code is in 68% of DevOps postings (77% in Northern Virginia) | `sup-dep-cfn`, `sup-dep-terraform`, devops topics `state` and `apply` |
| 8 | **Containers in deployments: ECS image pulls and task roles, EKS pods in CrashLoopBackOff or ImagePullBackOff** | A former AWS deployment engineer puts container depth first; Kubernetes is in 66% of DevOps postings and 40% of a vendor's 134 interviews; the ECS stopped reason splits "never started" (network, role, image) from "the app exited" ([stopped task errors][ecs-stopped]) | `sup-dep-ecs`, `sup-dep-eks`, `dev-k8s`, case 20 |
| 9 | **IAM: temporary credentials, explicit deny, `iam:PassRole`, and an S3 403** | IAM is part of the AWS core troubleshooting in the posting's basic qualifications and turns up in every support area, Deployment and Web included ([PassRole][passrole], [AssumeRole][assumerole]); no account names it alone, so it ranks below the counted topics | `sup-core` Permissions, `sup-dep-iam` |
| 10 | **Linux under pressure: a slow server, a full disk, boot and SSH failures** | Boot in 10 of 16 AWS Linux reports, commands 8, memory 7, SSH 5, slow server 5, full disk 5; Linux in 8 of 12 DevOps accounts; the full-disk causes were mixed up in the one-minute box until this check | `sup-linux`, `?guide=linux`, `labs/support/` |

**For county IT technician and IT analyst jobs,** start with "The panel interview" (the same scored questions for every candidate, 7 sources) and "Someone cannot sign in" (Active Directory, the most named technical topic, 8 sources), then "A computer will not start, or is slow" (5). For a job that runs one business system, such as Oracle HCM, add "What the posting asks for" with SQL.

**For DevOps jobs,** start with pipelines, designing one and sorting a failed build (63% of postings, 50% of the vendor's interview count), and the Kubernetes bad states (66% of postings, 40%); add Azure if the posting names it, as most local ones do. For a TAM job, add `incident#t-adv-who`, the guide section "Customer success and onboarding" and `se#t-tam`. For a data center technician job, start with Fault diagnosis (8 to 10 sources).

## Still open

| # | What is open | Where | What to do |
|---|---|---|---|
| 1 | **The private guides still have the old wording.** `private/` is not on this computer, so no check could change it | `private/networking-guide/`, `private/support-engineer-guide/`, `private/web-mobile-guide/`, `private/deployment-guide/` | On the computer that has them. Networking guide: `TIME_WAIT` is 60 seconds on Linux; a resolver caches "no such name" for the lower of the SOA TTL and minimum (15 minutes in Route 53); ENA Express needs both ends. Support engineer guide: STAR as the cornerstone, with 2 to 3 minute answers; a loop of 4 to 6 interviews of 45 to 60 minutes with a Bar Raiser from outside the team; the online test lengths; the plan dates (December 2, 2025 and January 1, 2027); five kinds of EC2 status check; ALB 503 means no registered targets. In every private guide, search for "raise the cap" and "appears only in nginx logs", and for the old words of the other fixes above (for example "Chime", "Ok, Warning", "within minutes", "never upgrades add-ons", "always yellow"). In the deployment guide, fill in the registry story where the ECS and EKS Likely questions keep a placeholder |
| 2 | **Three tracked texts still name a full disk as a cause of a failed instance status check.** AWS's list names incorrect networking or startup configuration, exhausted memory, a corrupted file system and an incompatible kernel; the support check removed "a full disk" from a private file for that reason. The Linux guide's answer also still speaks of "the two checks". I read the AWS page again on 2026-12-23 | `support.js` `sup-core` (the status check sentence); `t/aws-core.js` card `status-check`, field `test`; `interview/linux-topics-2.js`, the model answer on the two status checks | Replace "a full disk" with AWS's list, and add the attached EBS check on Nitro instances to the Linux answer ([EC2 status checks][ec2sc]) |
| 3 | One quiz explanation gives a single end date for the Performance Insights dashboard | `q/databases.js`, the item near line 838 | Say mid-2026 or give both dates, as the card in `t/databases.js` now does |
| 4 | TAM: no presentation or demo practice in the support role | `?guide=se`, for the role `solutions` | Use the `se` guide's demo practice if a TAM interview comes up (6 of 17 TAM texts and 3 of 5 processes have a presentation, demo or role play) |
| 5 | No topic for debugging a customer's SDK or client library | proposal in the [web check][n-web] | If a support interview at an API company comes up: read the SDK's version and retry settings, turn on its debug log, reproduce with curl, compare. It needs a new subject in `subjects.js` |
| 6 | The optional subject `aws-data` (Athena, Glue, Kinesis, OpenSearch) was not added; `sup-an` is reachable only as deeper reading under `warehouse` | `site/data/subjects.js` | Add it, and raise the role topics `analytics` and `aiml` to More, only for a retake or a data-profile loop |
| 7 | Weak evidence | all role types | Glassdoor, Blind, Reddit, LeetCode and Prepfully refuse automated reading, so their reports were seen only as search text and the counts are minimums. There is no full public account of a US Support Engineer II loop, of a 2026 Web and Mobile round, of a Deployment loop since 2021, or of a county IT interview. Ask the recruiter |
| 8 | Not reviewed in this pass | `q/cloud.js` and `t/cloud.js` (19 items and 30 terms for data-ai and bi-ae); the solutions-only items in `q/obs.js` and `q/devsecops.js`; Terraform error texts taken from source code, Ansible details, Argo CD defaults; the 15 networking claims checked only against the record; most of the 377 sources of the network guide | A later pass |
| 9 | Claims not confirmed | `get-console-output --latest` only on Nitro types (Linux guide, boot topic); whether wtmpdb is installed by default on Ubuntu 26.04; the reject message of firewalld ("No route to host"); systemd-resolved on Amazon Linux 2023; the launch date of ECS Managed Instances; the date of the Ops Agent rename (seen only in a search result); the atoz loop page, which only a script draws | Confirm before relying on them in an answer |
| 10 | Facts that depend on a version | Ubuntu 26.04, systemd 259, kernel 6.5, AL2027, Kubernetes 1.38, the end of Helm 3 fixes (February 10, 2027), the end of Developer and Business Support (January 1, 2027) | Check again when they change |
| 11 | Two AWS pages disagree on ENA Express | the [EC2 bandwidth page][ec2bw] against the [ENA Express page][ena] | The site follows the ENA Express page. If an interviewer cites the older rule: both ends need it, and AWS now documents it across zones too, except in three Regions |
| 12 | Ease of study, left as it is | see the table above | Optional: time the answers aloud, read the changed pages on the iPad, give the review sheets links to topics, add `why` lines to the network guide |
| 13 | Card placement | `access-log` lands on the subject `api` by the fallback; the API Gateway, Lambda and Cognito cards sit in `t/api.js` | Optional |
| 14 | Handed to the solutions session | `se-topics-2.js` topic `tam` (a deep point on the AWS TAM loop); `t/seloop.js` card `bar-raiser` (its wording) | That session decides |
| 15 | Gaps kept on purpose, for now | Kerberos on EMR, Presto or Trino, ZooKeeper and MSK (postings only); kernel-depth OS internals and sockets for Google or Meta SRE; HackerRank-style coding; algorithm puzzles; the cost of a cluster; the contents of county tests; Wi-Fi and VPN client problems; HIPAA; Power Platform; data center facility depth; colocation operators; the Claude API's ramp limits (Can skip) | Add one only if a posting or a recruiter names it |
| 16 | The data check | `node check-data.js` on 2026-12-23, after this note was written: no problems; 176 subjects, 22 job families and 136 study sheets; the subject `db-server` is on no sheet | Other sessions are still changing the site, so run `node tools/subject-picks.js` and `node check-data.js` again once they are done |

## What this check changes

The site is now a safer place to practice from than the private notes. The errors that would have hurt most were in the owner's own practice files, on load balancer errors and EC2 status checks, and those are among the first things a Deployment or Web and Mobile interviewer asks. Before saying a practiced answer out loud again, compare it with the site's version, and make the corrections in the private guides on the computer that has them.

The remaining risk is no longer a single wrong fact but the same claim told two ways in two files. The full-disk status check survived in three tracked texts because each check read only its own files, while another check fixed the same claim in a private file. The search that AGENTS.md asks for, for the old words in the site, the research notes and the private guides, is what catches this kind of error. And because the evidence for county IT interviews and for the Deployment loop is thin, the questions to the recruiter are worth more there than another hour of study.

## Sources, by area

**Networking**
- [RFC 9293, TCP][rfc9293]; [Linux tcp.h][tcph]; [Linux ip-sysctl][ipsysctl]; [iptables-extensions(8)][iptables]
- [RFC 2308, negative caching][rfc2308]; [Route 53 SOA and NS records][r53soa]; [Route 53 VPC Resolver][r53res]; [nsswitch.conf(5)][nsswitch]; [RFC 7766, DNS over TCP][rfc7766]
- [RFC 8446, TLS 1.3][rfc8446]; [RFC 5246, TLS 1.2][rfc5246]
- [ENA Express][ena]; [EC2 instance network bandwidth][ec2bw]
- [RFC 4033, DNSSEC][rfc4033]; [RFC 4786, anycast][rfc4786]; [RFC 1996, NOTIFY][rfc1996]; [RFC 1995, IXFR][rfc1995]; [RFC 5936, AXFR][rfc5936]; [root-servers.org][rootservers]

**Linux, Windows and the help desk**
- [unlink(2)][unlink]; [proc_loadavg(5)][loadavg]; [sshd(8)][sshd]; [systemd-system.conf(5)][sdconf]; [systemd v259][sd259]
- [everything curl, redirects][curlredir]
- [wtmpdb file list, Ubuntu 26.04][wtmpdb]; [util-linux changelog, Ubuntu][utilchg]; [Ubuntu kernel crash dump][kdump]
- [ip-sysctl, kernel 6.4][sysctl64]; [ip-sysctl, kernel 6.5][sysctl65]
- [Windows event 4740][ev4740]; [Group Policy processing][gpproc]; [CISA advisory AA23-320A][cisa]

**Web, APIs and sign-in**
- [Claude API rate limits][claude-rl]; [nginx source, ngx_http_request.h][nginx499]
- [API Gateway with a Cognito authorizer][apigw-cognito]; [API Gateway quotas][apigw-limits]
- [AWS Support Engineer II posting][posting]

**Amazon hiring and AWS Support**
- [Amazon interview guide][amzguide]; [AWS: how we hire][aws-hire]; [Amazon Leadership Principles][lps]; [Amazon interview loop page][amz-loop]; [Cloud Support Engineer, Deployment posting][dep-posting]
- [AWS Support FAQ][sup-faq]; [Support plans end of support][sup-eos]; [AWS Support plans][sup-plans]; [Case management][case-mgmt]; [Unified Operations][uo]
- [GitLab support interviewing][gl-support]; [GitLab executive business reviews][gl-ebr]; [PostHog support hiring][posthog-sup]; [PostHog sales and customer success hiring][posthog-tam]; [MongoDB customer success interview][mongodb]

**AWS services named in the fixes**
- [EC2 status checks][ec2sc]; [EC2 Instance Connect prerequisites][eic]; [Session Manager][ssm]; [EC2 CloudWatch metrics][ec2-cw]; [EBS Multi-AZ volumes][ebsmaz]
- [ALB troubleshooting][alb-ts]; [ALB target group health checks][alb-hc]
- [Bedrock model access][bedrock-access]; [Bedrock error codes][bedrock-err]; [Performance Insights overview][pi]; [Aurora storage][aurora]; [OpenSearch troubleshooting][os-err]
- [S3 performance][s3perf]; [Firehose retries][firehose]; [Lambda recursive loops][lambda-rec]; [Well-Architected definitions][wa-def]

**Deployment**
- [Amazon Chime transition guide][chime]; [Beanstalk health statuses][eb-health]; [Beanstalk platform support policy][eb-policy]; [Beanstalk platform schedule][eb-sched]; [Beanstalk blue/green and DNS][eb-dns]
- [AWS CDK][cdk]; [How CloudTrail works][ct-how]
- [ECS task execution role][ecs-exec]; [ECS circuit breaker][ecs-cb]; [ECS ENI trunking][ecs-eni]; [ECS service event messages][ecs-events]; [ECS stopped task errors][ecs-stopped]
- [EKS add-on updates][eks-addon]; [EKS more IP addresses][eks-ip]; [EKS prefix mode][eks-prefix]
- [Lambda weighted aliases][lambda-alias]; [IAM PassRole][passrole]; [STS AssumeRole][assumerole]
- [Auto Scaling lifecycle hooks][asg-hooks]; [Auto Scaling warm pools][asg-warm]; [NLB target group attributes][nlb-attr]; [NLB idle timeout][nlb-idle]
- [CodeDeploy agent configuration][cd-agent]; [CloudWatch agent metrics][cw-agent]

**DevOps, Kubernetes and Azure**
- [Kubernetes images][k8s-images]; [kubeadm upgrades][kubeadm]; [EKS cluster updates][eks-upd]; [AKS supported versions][aks-ver]
- [ACR with AKS][aks-acr]; [Azure Pipelines key concepts][azp]; [Bicep][bicep]; [Get-Service][getsvc]; [OpenSSH for Windows][winssh]
- [GitLab infrastructure interviews][gl-infra]

**Data center and county IT**
- [Interpower, IEC 60320 C13][interpower]; [NIST SP 800-88 Rev. 2][nist88]; [OSHA 1910.147][osha147]; [CompTIA A+][comptia-a]; [CompTIA, the next Server+][comptia-blog]
- [Fairfax County hiring process][fairfax]; [Prince William County job portal FAQ][pwc-faq]; [Prince William County IT Analyst posting][pwc-post]; [Loudoun County IT Technician posting][loudoun-post]; [OPM structured interviews][opm]; [Code of Virginia, 2.2-3704][va-foia]; [Oracle HCM, OTBI subject areas][otbi]

**Secondary sources cited (candidate reports, guides and vendor counts)**
- [StorageReview, U.3][storrev]; [bigtechcareers, AWS loop][btc] (sells coaching); [MeetAssist, DevOps interviews][meetassist] (sells an interview assistant); [aced.io, Google SRE account][aced-sre]; [aced.io, data center technician questions][dc-blog]; [Verisign review on Glassdoor][verisign]; [Spreedly posting, search result][spreedly]; [Canvas Medical posting copy][canvas]

## Evidence

| File | What it holds |
|---|---|
| [networking.md][n-net] | Networking: 92 primary claims, the DNS company topic, 34 tags, 12 answers |
| [linux-os-scripts.md][n-linux] | Linux, operating systems, logs and scripts: 67 claims, 9 fixes, the help desk topic |
| [web-api.md][n-web] | Web, HTTP, APIs, sign-in and AI tools: about 130 claims, 3 fixes, 16 tags raised |
| [support-process-tam.md][n-sup] | The hiring process, customers, incidents and TAM: 169 claims, 31 fixes (27 private) |
| [aws-core-data.md][n-aws] | AWS core, databases and the data profiles: 45 claims, 4 facts, 112 tags |
| [deployment-iac-cicd.md][n-iac] | Deployment, first half: about 180 claims, 2 facts, 31 refinements |
| [deployment-runtime.md][n-run] | Deployment, second half: about 110 claims, 6 facts, 17 tags lowered |
| [devops-sre-platform.md][n-dev] | DevOps, SRE, platform and cloud operations: 132 claims, the Azure and Windows topics |
| [datacenter-it.md][n-dc] | Data center technician and county IT: 76 claims, 7 facts, the county IT material |
| [key-terms-network-linux.md][n-ktnl] | `terms` on the network and Linux guides, 10 new cards |
| [key-terms-web-db.md][n-ktwd] | `terms` on the web and database guides, 12 new cards |
| [coordinator.md][n-coord] | The changes applied to shared files, and what was not applied |

The counts of reports and postings come from notes [15][r15], [19][r19], [22][r22], [23][r23], [24][r24], [25][r25], [26][r26], [27][r27], [28][r28], [29][r29] and [30][r30]. The first fact check of all study material is [note 34][r34].

[n-net]: ../research_notes/Support%20infra%20prep%20verification/networking.md
[n-linux]: ../research_notes/Support%20infra%20prep%20verification/linux-os-scripts.md
[n-web]: ../research_notes/Support%20infra%20prep%20verification/web-api.md
[n-sup]: ../research_notes/Support%20infra%20prep%20verification/support-process-tam.md
[n-aws]: ../research_notes/Support%20infra%20prep%20verification/aws-core-data.md
[n-iac]: ../research_notes/Support%20infra%20prep%20verification/deployment-iac-cicd.md
[n-run]: ../research_notes/Support%20infra%20prep%20verification/deployment-runtime.md
[n-dev]: ../research_notes/Support%20infra%20prep%20verification/devops-sre-platform.md
[n-dc]: ../research_notes/Support%20infra%20prep%20verification/datacenter-it.md
[n-ktnl]: ../research_notes/Support%20infra%20prep%20verification/key-terms-network-linux.md
[n-ktwd]: ../research_notes/Support%20infra%20prep%20verification/key-terms-web-db.md
[n-coord]: ../research_notes/Support%20infra%20prep%20verification/coordinator.md
[r15]: 15-datacenter-technician-hiring.md
[r19]: 19-deployment-interview-guide-2026-12-22.md
[r22]: 22-database-troubleshooting-2026-12-22.md
[r23]: 23-containers-and-pipelines-2026-12-22.md
[r24]: 24-web-fundamentals-interviews-2026-12-22.md
[r25]: 25-support-interviews-networking-2026-12-22.md
[r26]: 26-linux-interview-coverage-2026-12-22.md
[r27]: 27-web-mobile-interview-coverage-2026-12-22.md
[r28]: 28-support-interview-topics-2026-12-22.md
[r29]: 29-support-interview-experiences-2026-12-22.md
[r30]: 30-devops-interview-experiences-2026-12-22.md
[r34]: 34-study-map-and-knowledge-check-2026-12-22.md
[rfc9293]: https://www.rfc-editor.org/rfc/rfc9293.html
[tcph]: https://github.com/torvalds/linux/blob/master/include/net/tcp.h
[ipsysctl]: https://docs.kernel.org/networking/ip-sysctl.html
[iptables]: https://man7.org/linux/man-pages/man8/iptables-extensions.8.html
[rfc2308]: https://www.rfc-editor.org/rfc/rfc2308.html
[r53soa]: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/SOA-NSrecords.html
[r53res]: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
[nsswitch]: https://man7.org/linux/man-pages/man5/nsswitch.conf.5.html
[rfc7766]: https://www.rfc-editor.org/rfc/rfc7766
[rfc8446]: https://www.rfc-editor.org/rfc/rfc8446.html
[rfc5246]: https://www.rfc-editor.org/rfc/rfc5246.html
[ena]: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ena-express.html
[ec2bw]: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html
[rfc4033]: https://www.rfc-editor.org/rfc/rfc4033.html
[rfc4786]: https://www.rfc-editor.org/rfc/rfc4786.html
[rfc1996]: https://www.rfc-editor.org/rfc/rfc1996.html
[rfc1995]: https://www.rfc-editor.org/rfc/rfc1995.html
[rfc5936]: https://www.rfc-editor.org/rfc/rfc5936.html
[rootservers]: https://root-servers.org/
[unlink]: https://man7.org/linux/man-pages/man2/unlink.2.html
[loadavg]: https://man7.org/linux/man-pages/man5/proc_loadavg.5.html
[sshd]: https://man7.org/linux/man-pages/man8/sshd.8.html
[sdconf]: https://man7.org/linux/man-pages/man5/systemd-system.conf.5.html
[sd259]: https://github.com/systemd/systemd/releases/tag/v259
[curlredir]: https://everything.curl.dev/http/redirects.html
[wtmpdb]: https://packages.ubuntu.com/resolute/amd64/wtmpdb/filelist
[utilchg]: https://changelogs.ubuntu.com/changelogs/pool/main/u/util-linux/util-linux_2.41.3-3ubuntu2/changelog
[kdump]: https://ubuntu.com/server/docs/how-to/software/kernel-crash-dump/
[sysctl64]: https://www.kernel.org/doc/html/v6.4/networking/ip-sysctl.html
[sysctl65]: https://www.kernel.org/doc/html/v6.5/networking/ip-sysctl.html
[ev4740]: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4740
[gpproc]: https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing
[cisa]: https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a
[claude-rl]: https://platform.claude.com/docs/en/api/rate-limits
[nginx499]: https://raw.githubusercontent.com/nginx/nginx/master/src/http/ngx_http_request.h
[apigw-cognito]: https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-enable-cognito-user-pool.html
[apigw-limits]: https://docs.aws.amazon.com/apigateway/latest/developerguide/limits.html
[posting]: https://atoz.amazon/en-us/jobs/job/10624392
[amzguide]: https://www.aboutamazon.com/news/workplace/amazon-interview-guide
[aws-hire]: https://aws.amazon.com/careers/how-we-hire/
[lps]: https://www.aboutamazon.com/about-us/leadership-principles
[amz-loop]: https://atoz.amazon/en-us/jobs/hiring-process/interview-loop
[dep-posting]: https://www.amazon.jobs/en/jobs/10604686/cloud-support-engineer-deployment-devops-aws-support-engineering
[sup-faq]: https://aws.amazon.com/premiumsupport/faqs/
[sup-eos]: https://docs.aws.amazon.com/awssupport/latest/user/support-plans-eos.html
[sup-plans]: https://aws.amazon.com/premiumsupport/plans/
[case-mgmt]: https://docs.aws.amazon.com/awssupport/latest/user/case-management.html
[uo]: https://docs.aws.amazon.com/awssupport/latest/user/unified-operations-intro.html
[gl-support]: https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/
[gl-ebr]: https://handbook.gitlab.com/handbook/customer-experience/csm/ebr/
[posthog-sup]: https://posthog.com/handbook/people/hiring-process/support-hiring
[posthog-tam]: https://posthog.com/handbook/people/hiring-process/sales-cs-hiring
[mongodb]: https://mongodb.com/blog/post/how-to-rock-your-customer-success-interview-at-mongodb
[ec2sc]: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html
[eic]: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-connect-prerequisites.html
[ssm]: https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager.html
[ec2-cw]: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/viewing_metrics_with_cloudwatch.html
[ebsmaz]: https://docs.aws.amazon.com/ebs/latest/userguide/ebs-multi-az-volumes.html
[alb-ts]: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html
[alb-hc]: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html
[bedrock-access]: https://docs.aws.amazon.com/bedrock/latest/userguide/model-access.html
[bedrock-err]: https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html
[pi]: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.Overview.html
[aurora]: https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html
[os-err]: https://docs.aws.amazon.com/opensearch-service/latest/developerguide/handling-errors.html
[s3perf]: https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html
[firehose]: https://docs.aws.amazon.com/firehose/latest/dev/retry.html
[lambda-rec]: https://docs.aws.amazon.com/lambda/latest/dg/invocation-recursion.html
[wa-def]: https://docs.aws.amazon.com/wellarchitected/latest/framework/definitions.html
[chime]: https://docs.aws.amazon.com/chime/latest/ag/amazon-chime-transition-features.html
[eb-health]: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/health-enhanced-status.html
[eb-policy]: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-support-policy.html
[eb-sched]: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/platforms-schedule.html
[eb-dns]: https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.CNAMESwap.html
[cdk]: https://docs.aws.amazon.com/cdk/v2/guide/home.html
[ct-how]: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/how-cloudtrail-works.html
[ecs-exec]: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_execution_IAM_role.html
[ecs-cb]: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-circuit-breaker.html
[ecs-eni]: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/container-instance-eni.html
[ecs-events]: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/service-event-messages-list.html
[ecs-stopped]: https://docs.aws.amazon.com/AmazonECS/latest/developerguide/stopped-task-errors.html
[eks-addon]: https://docs.aws.amazon.com/eks/latest/userguide/updating-an-add-on.html
[eks-ip]: https://docs.aws.amazon.com/eks/latest/userguide/cni-increase-ip-addresses.html
[eks-prefix]: https://docs.aws.amazon.com/eks/latest/best-practices/prefix-mode-linux.html
[lambda-alias]: https://docs.aws.amazon.com/lambda/latest/dg/configuring-alias-routing.html
[passrole]: https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_use_passrole.html
[assumerole]: https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html
[asg-hooks]: https://docs.aws.amazon.com/autoscaling/ec2/userguide/lifecycle-hooks-overview.html
[asg-warm]: https://docs.aws.amazon.com/autoscaling/ec2/userguide/ec2-auto-scaling-warm-pools.html
[nlb-attr]: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/edit-target-group-attributes.html
[nlb-idle]: https://docs.aws.amazon.com/elasticloadbalancing/latest/network/update-idle-timeout.html
[cd-agent]: https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-agent-configuration.html
[cw-agent]: https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/metrics-collected-by-CloudWatch-agent.html
[k8s-images]: https://kubernetes.io/docs/concepts/containers/images/
[kubeadm]: https://kubernetes.io/docs/tasks/administer-cluster/kubeadm/kubeadm-upgrade/
[eks-upd]: https://docs.aws.amazon.com/eks/latest/userguide/update-cluster.html
[aks-ver]: https://learn.microsoft.com/en-us/azure/aks/supported-kubernetes-versions
[aks-acr]: https://learn.microsoft.com/en-us/azure/aks/cluster-container-registry-integration
[azp]: https://learn.microsoft.com/en-us/azure/devops/pipelines/get-started/key-pipelines-concepts
[bicep]: https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/overview
[getsvc]: https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-service
[winssh]: https://learn.microsoft.com/en-us/windows-server/administration/openssh/openssh-overview
[gl-infra]: https://handbook.gitlab.com/handbook/hiring/interviewing/infrastructure-interview/
[interpower]: https://www.interpower.com/ic/designers/in-depth-product-line-information/More-Information-on-IEC-60320-C13-Connectors.html
[nist88]: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r2.pdf
[storrev]: https://www.storagereview.com/news/evolving-storage-with-sff-ta-1001-u-3-universal-drive-bays
[osha147]: https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147
[comptia-a]: https://www.comptia.org/en-us/certifications/a/core-1-v15/
[comptia-blog]: https://www.comptia.org/en/blog/help-shape-the-next-comptia-server-certification/
[fairfax]: https://www.fairfaxcounty.gov/hr/hiring-process-overview
[pwc-faq]: https://pwcva.gov/department/human-resources/job-portal-faqs-neogov
[pwc-post]: https://www.governmentjobs.com/careers/pwcgov/jobs/newprint/5585758
[loudoun-post]: https://www.governmentjobs.com/careers/loudoun/jobs/newprint/5583384
[opm]: https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/structured-interviews/
[va-foia]: https://law.lis.virginia.gov/vacode/title2.2/chapter37/section2.2-3704/
[otbi]: https://docs.oracle.com/en/cloud/saas/human-resources/fahca/hcm-subject-areas-for-transactional-business-intelligence.html
[btc]: https://newsletter.bigtechcareers.com/p/the-aws-loop-interview-experience
[meetassist]: https://meetassist.io/interview-questions/devops-engineer
[aced-sre]: https://www.aced.io/experiences/google-site-reliability-engineer-interview-3f10d4
[dc-blog]: https://www.aced.io/blog/data-center-technician-interview-questions
[verisign]: https://www.glassdoor.ie/Interview/Verisign-Interview-E7492-RVW93788374.htm
[spreedly]: https://wellfound.com/jobs/5194800-support-engineer
[canvas]: https://jobs.upfront.com/companies/canvas-medical/jobs/73239155-technical-support-specialist

# The questions that learners ask most (read 2026-12-23)

Source: the public question lists of Stack Overflow, Server Fault, Unix and Linux, Super User, Security, Network Engineering, DBA, DevOps, Cross Validated, Data Science, AI and Computer Science Stack Exchange, sorted by votes, through the public API: 78 lists by tag, 7,015 different questions. AWS re:Post was read on its public pages. Every question is told in our own words. The links lead to the originals.

**What this is good for.** Votes and views show what people get stuck on. They don't show what interviewers ask, so they don't change any ranking on the site. Votes favor old and general questions: most of these were asked between 2008 and 2018, and some old answers are out of date.

## Views by topic

Thousands of views of all questions in the lists. The topics were given by words in the titles, so the numbers are approximate.

| Topic | Views (thousands) | Topic | Views (thousands) |
|---|---|---|---|
| Python | 288,781 | REST | 37,031 |
| Git | 267,009 | TCP | 28,870 |
| pandas | 162,438 | Kubernetes | 27,290 |
| bash | 141,773 | DNS | 24,769 |
| HTTP and CORS | 134,118 | nginx | 22,893 |
| SQL in general | 126,594 | S3 | 21,549 |
| Docker | 123,651 | IAM | 14,800 |
| Linux in general | 104,786 | Permissions | 13,590 |
| MySQL | 104,698 | systemd | 13,078 |
| PostgreSQL | 70,543 | EC2 | 12,986 |
| SSH | 63,783 | asyncio | 9,894 |
| TLS | 48,684 | DynamoDB | 8,092 |
| curl | 44,752 | Lambda | 7,665 |
| Threads | 41,426 | Terraform | 7,301 |
| Security and JWT | 39,653 | API Gateway | 5,304 |

## 69 questions that also fit an interview

The last column names the quick quiz question of 2026-12-23 that teaches the same point. Where it is empty, the site had a question or an answer already.

### AWS

| Question, in our words | Votes | Views | Asked | Topic of the site | Quiz question |
|---|---|---|---|---|---|
| [SSH to my EC2 instance says "Permission denied (publickey)". Why?](https://stackoverflow.com/questions/18551556) | 355 | 826,000 | 2013 | `linux-in` |  |
| [SSH refuses my private key file because others can read it. What do I do?](https://stackoverflow.com/questions/8193768) | 1,016 | 772,000 | 2011 | `linux-in` |  |
| [S3 says that my request signature doesn't match. What is wrong?](https://stackoverflow.com/questions/30518899) | 338 | 738,000 | 2015 | `iam` |  |
| [Listing a bucket is denied, although my policy allows all S3 actions. Why?](https://stackoverflow.com/questions/38774798) | 285 | 539,000 | 2016 | `iam` | xaws-01 |
| [Why can't I ping my EC2 instance?](https://stackoverflow.com/questions/21981796) | 353 | 447,000 | 2014 | `firewalls` | xnet-12 |
| [API Gateway answers "Missing Authentication Token". What does it mean?](https://stackoverflow.com/questions/39655048) | 263 | 430,000 | 2016 | `apigw` |  |
| [When do I use SNS, and when SQS?](https://stackoverflow.com/questions/13681213) | 756 | 335,000 | 2012 | `messages` | xaws-11 |
| [How do I give an EC2 instance swap space?](https://stackoverflow.com/questions/17173972) | 354 | 187,000 | 2013 | `load` |  |
| [Why can't I reach my RDS database from my own computer?](https://stackoverflow.com/questions/37212945) | 113 | 180,000 | 2016 | `db-connect` | xlin-10 |
| [Do I pay for a stopped EC2 instance?](https://stackoverflow.com/questions/2549035) | 296 | 174,000 | 2010 | `aws-core` | xaws-14 |
| [A Lambda function ends with "signal: killed". Why?](https://stackoverflow.com/questions/59057934) | 145 | 170,000 | 2019 | `lambda` | xaws-05 |
| [A new CloudFormation stack is in ROLLBACK_COMPLETE, and I can't update it. What now?](https://stackoverflow.com/questions/57932734) | 195 | 166,000 | 2019 | `cfn` |  |
| [Lambda says "Read-only file system" when I save a file. Why?](https://stackoverflow.com/questions/39383465) | 142 | 162,000 | 2016 | `lambda` | xaws-04 |
| [Why does my Lambda function write no logs to CloudWatch?](https://stackoverflow.com/questions/37382889) | 122 | 137,000 | 2016 | `lambda` | xaws-06 |
| [What makes a subnet public or private?](https://serverfault.com/questions/556363) | 74 | 131,000 | 2013 | `vpc` |  |
| [A Lambda function times out after 3 seconds. Why?](https://stackoverflow.com/questions/62948910) | 124 | 127,000 | 2020 | `lambda` |  |
| [What is the difference between a query and a scan in DynamoDB?](https://stackoverflow.com/questions/43452219) | 123 | 94,000 | 2017 | `dynamo` | xaws-09 |
| [How do I serve index.html for subfolders with S3 and CloudFront?](https://stackoverflow.com/questions/31017105) | 157 | 67,000 | 2015 | `cdn` | xaws-07 |
| [CloudFormation asks for CAPABILITY_IAM. What is it?](https://stackoverflow.com/questions/41246108) | 99 | 58,000 | 2016 | `cfn` | xaws-13 |
| [What does the visibility timeout of an SQS queue do?](https://stackoverflow.com/questions/28713366) | 33 | 44,000 | 2015 | `messages` | xaws-12 |
| [Bedrock says that on-demand throughput isn't supported for a model. What now?](https://stackoverflow.com/questions/79428475) | 4 | 18,000 | 2025 | `ml` | xai-16 |

### Containers

| Question, in our words | Votes | Views | Asked | Topic of the site | Quiz question |
|---|---|---|---|---|---|
| [How does a container reach a service on the host's localhost?](https://stackoverflow.com/questions/24319662) | 3,570 | 2.9 million | 2014 | `docker` | xship-01 |
| [Docker says "permission denied" when I run a command. How do I fix it?](https://stackoverflow.com/questions/48957195) | 1,421 | 2.0 million | 2018 | `docker` |  |
| [When do I use COPY, and when ADD, in a Dockerfile?](https://stackoverflow.com/questions/24958140) | 3,145 | 1.1 million | 2014 | `docker` |  |
| [What is the difference between CMD and ENTRYPOINT?](https://stackoverflow.com/questions/21553353) | 2,904 | 1.1 million | 2014 | `docker` | xship-03 |
| [How is a container different from a virtual machine?](https://stackoverflow.com/questions/16047306) | 4,502 | 966,000 | 2013 | `docker` |  |
| [What is the difference between ports and expose in Compose?](https://stackoverflow.com/questions/40801772) | 1,052 | 778,000 | 2016 | `docker` | xship-02 |
| [A pod stays in Terminating for ever. Why?](https://stackoverflow.com/questions/35453792) | 582 | 717,000 | 2016 | `k8s-bad` |  |
| [What is the difference between an image and a container?](https://stackoverflow.com/questions/23735149) | 1,260 | 464,000 | 2014 | `docker` |  |
| [The external IP of my Service stays pending. Why?](https://stackoverflow.com/questions/44110876) | 331 | 407,000 | 2017 | `k8s` | xship-09 |
| [How do ClusterIP, NodePort and LoadBalancer differ?](https://stackoverflow.com/questions/41509439) | 561 | 333,000 | 2017 | `k8s` | xship-08 |
| [What is targetPort in a Kubernetes Service?](https://stackoverflow.com/questions/49981601) | 332 | 183,000 | 2018 | `k8s` | xship-07 |

### Git and Terraform

| Question, in our words | Votes | Views | Asked | Topic of the site | Quiz question |
|---|---|---|---|---|---|
| [How do I undo my last local commits?](https://stackoverflow.com/questions/927358) | 27,254 | 16.8 million | 2009 | `git` |  |
| [How do I make my local branch the same as the one on the server?](https://stackoverflow.com/questions/1628088) | 6,013 | 7.4 million | 2009 | `git` |  |
| [What is the difference between git pull and git fetch?](https://stackoverflow.com/questions/292357) | 14,064 | 3.8 million | 2008 | `git` | xship-13 |
| [A file is in .gitignore, but Git still tracks it. How do I stop that?](https://stackoverflow.com/questions/1274057) | 8,650 | 2.8 million | 2009 | `git` | xship-12 |
| [Does the Terraform state file belong in Git?](https://stackoverflow.com/questions/38486335) | 158 | 58,000 | 2016 | `terraform` | xship-15 |

### Linux and shell

| Question, in our words | Votes | Views | Asked | Topic of the site | Quiz question |
|---|---|---|---|---|---|
| [What does 2>&1 mean?](https://stackoverflow.com/questions/818255) | 3,351 | 2.1 million | 2009 | `scripts` | xlin-07 |
| [My cron job doesn't run. How do I find out why?](https://serverfault.com/questions/449651) | 411 | 1.1 million | 2012 | `linux-logs` |  |
| [kill -9 doesn't end a process. Why?](https://unix.stackexchange.com/questions/5642) | 657 | 838,000 | 2011 | `process` |  |
| [What does systemctl daemon-reload do?](https://unix.stackexchange.com/questions/364782) | 224 | 721,000 | 2017 | `boot` | xlin-01 |
| [What do read and execute mean on a folder?](https://unix.stackexchange.com/questions/21251) | 535 | 406,000 | 2011 | `process` |  |
| [How does a reverse SSH tunnel work?](https://unix.stackexchange.com/questions/46235) | 502 | 396,000 | 2012 | `linux-in` | xlin-10 |
| [What does the sticky bit do?](https://unix.stackexchange.com/questions/79395) | 170 | 340,000 | 2013 | `process` |  |

### Networks and web

| Question, in our words | Votes | Views | Asked | Topic of the site | Quiz question |
|---|---|---|---|---|---|
| [When do I use PUT, and when POST?](https://stackoverflow.com/questions/630453) | 6,464 | 3.7 million | 2009 | `http` | xcode-13 |
| [The browser's preflight request fails. Why?](https://stackoverflow.com/questions/35588699) | 741 | 2.6 million | 2016 | `http` |  |
| [What does "connection reset by peer" mean?](https://stackoverflow.com/questions/1434451) | 1,002 | 1.7 million | 2009 | `tcp` | xnet-03 |
| [How do SOAP and REST differ?](https://stackoverflow.com/questions/19884295) | 1,358 | 1.2 million | 2013 | `api` |  |
| [When do I use PATCH in place of PUT?](https://stackoverflow.com/questions/28459418) | 1,347 | 1.1 million | 2015 | `http` | xcode-13 |
| [How does TLS work?](https://security.stackexchange.com/questions/20803) | 1,300 | 705,000 | 2012 | `tls` |  |
| [What are CLOSE_WAIT and TIME_WAIT?](https://superuser.com/questions/173535) | 222 | 615,000 | 2010 | `tcp` |  |
| [How do I make a JWT invalid before it ends?](https://stackoverflow.com/questions/21978658) | 669 | 511,000 | 2014 | `signin` |  |
| [Where does a browser app keep a JWT, and what about CSRF?](https://stackoverflow.com/questions/27067251) | 384 | 246,000 | 2014 | `websec` | xcode-14, xcode-15 |
| [Why can't the bare domain be a CNAME?](https://stackoverflow.com/questions/20215729) | 186 | 211,000 | 2013 | `dns-aws` |  |
| [How do a load balancer and a reverse proxy differ?](https://serverfault.com/questions/127021) | 191 | 116,000 | 2010 | `lb` |  |

### Databases

| Question, in our words | Votes | Views | Asked | Topic of the site | Quiz question |
|---|---|---|---|---|---|
| [How do inner and outer joins differ?](https://stackoverflow.com/questions/38549) | 5,295 | 2.7 million | 2008 | `sql` |  |
| [How do I delete duplicate rows and keep one?](https://stackoverflow.com/questions/18390574) | 616 | 1.6 million | 2013 | `sql` | xdb-04 |
| [How does an index work inside?](https://stackoverflow.com/questions/1108) | 2,909 | 1.1 million | 2008 | `db-slow` | xdb-06 |

### Python

| Question, in our words | Votes | Views | Asked | Topic of the site | Quiz question |
|---|---|---|---|---|---|
| [What does yield do?](https://stackoverflow.com/questions/231767) | 13,140 | 3.5 million | 2008 | `code-read` |  |
| [How do a static method and a class method differ?](https://stackoverflow.com/questions/136097) | 4,802 | 1.2 million | 2008 | `code-build` | xcode-08 |
| [When do I use processes, and when threads?](https://stackoverflow.com/questions/3044580) | 1,059 | 649,000 | 2010 | `code-build` | xcode-06 |
| [What does "coroutine was never awaited" mean?](https://stackoverflow.com/questions/54441424) | 130 | 384,000 | 2019 | `code-read` | xcode-07 |
| [How do asyncio.sleep and time.sleep differ?](https://stackoverflow.com/questions/56729764) | 164 | 233,000 | 2019 | `code-build` | xai-24 |
| [Why does FastAPI handle my requests one after another?](https://stackoverflow.com/questions/71516140) | 118 | 99,000 | 2022 | `code-build` | xai-24 |

### Models

| Question, in our words | Votes | Views | Asked | Topic of the site | Quiz question |
|---|---|---|---|---|---|
| [How do a test set and a validation set differ?](https://stats.stackexchange.com/questions/19048) | 572 | 679,000 | 2011 | `ml-basics` | xai-23 |
| [When do I use the micro average, and when the macro average?](https://datascience.stackexchange.com/questions/15989) | 295 | 404,000 | 2016 | `ml-basics` | xai-04 |
| [How do fit and fit_transform differ?](https://datascience.stackexchange.com/questions/12321) | 252 | 363,000 | 2016 | `ml-basics` | xai-01 |
| [My request is longer than the model's context window. What now?](https://stackoverflow.com/questions/75396481) | 45 | 114,000 | 2023 | `ml` |  |
| [How do I count tokens before I call the API?](https://stackoverflow.com/questions/75804599) | 92 | 112,000 | 2023 | `aicost` | xai-12 |

## AWS re:Post

The Knowledge Center of re:Post has 4,607 articles. Its own list "Popular" (the order is AWS's) shows what customers look up most:

1. Create and activate an account.
2. SSH to EC2 answers "Connection refused" or "Connection timed out": [article](https://repost.aws/knowledge-center/ec2-linux-resolve-ssh-connection-errors).
3. 403 Access Denied from S3: [article](https://repost.aws/knowledge-center/s3-troubleshoot-403).
4. "Permission denied (publickey)" on EC2: [article](https://repost.aws/knowledge-center/ec2-linux-fix-permission-denied-errors).
5. Access to a bucket in another account: [article](https://repost.aws/knowledge-center/cross-account-access-s3).
6. 403 from API Gateway: [article](https://repost.aws/knowledge-center/api-gateway-troubleshoot-403-forbidden).
7. No `Access-Control-Allow-Origin` header from CloudFront: [article](https://repost.aws/knowledge-center/no-access-control-allow-origin-error).
8. Delete or end EC2 resources, and remove what costs money but isn't needed.

| Service | Questions of users | Articles of AWS |
|---|---|---|
| EC2 | 7,435 | 372 |
| Lambda | 4,895 | 112 |
| S3 | 3,053 | 166 |
| VPC | 2,743 | 106 |
| RDS | 2,411 | 253 |
| IAM | 2,289 | 70 |
| CloudFormation | 2,111 | 122 |
| API Gateway | 2,006 | 109 |
| Route 53 | 1,991 | 97 |
| CloudFront | 1,795 | 80 |
| Bedrock | 1,555 | 49 |
| ECS | 1,425 | 139 |
| EKS | 1,013 | 168 |

The questions of users with the most votes are mostly wishes for new features, so they say little about what people get wrong. The articles say more: exposing Kubernetes services on EKS (52 votes), ECS deployments without downtime (50), Lambda "Unable to import module" (24), names for CloudFront (8), Bedrock errors on InvokeModel (7), and a volume that stays in "attaching" (7).

## What couldn't be read

- Counts of answers that were accepted but wrong. Votes don't show them.
- re:Post shows no view counts in its lists, only on each page.

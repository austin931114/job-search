# 56. More interview questions for AWS support engineers (2026-12-23)

What candidates for AWS support jobs were asked, beyond the reports that the site already had. The search covered cloud support engineer, cloud support associate, support engineer and technical account manager at AWS, and the same kind of job at Microsoft, Google Cloud and Oracle Cloud. It found 117 new reports, 47 questions that no older table had, and 75 customer problems. 18 new answers are written.

**Second-hand reports are marked.** 70 of the 123 reports in the list come from PracHub, a site that published them on December 3 and 4, 2026. It says that the stories come from another site and that they were made anonymous and edited with AI. They count like the others, but their label always begins with PracHub, so they can be taken out.

## The short answer

- **The top of the list stays the same.** How DNS works, what happens when you open a website, the Linux boot, the OSI layers, the TCP handshake and a slow server still lead when the old and the new reports are counted together.
- **New near the top: design an app on AWS, and defend it.** 10 of the 64 support and account manager reports in the new list have it. Most come from technical account managers and from the interviews for graduates in Japan, where candidates bring their own AWS design.
- **30 of these 64 reports have a behavioral question, such as "tell me about a time".** The two most common ask for a hard technical problem whose cause you found, and for a mistake or a failure. The older table left such questions out. They were added for 4 older reports whose pages were read again. For the other older reports they are still missing, so the real number is higher.
- **Support candidates name few questions on single services.** The old and new reports have Lambda (2025), the parts of a Kubernetes cluster (2025) and CORS in API Gateway (2022). None names CodeDeploy, CodePipeline, CloudFormation, Elastic Beanstalk, ECS, EKS, Cognito, Amplify, AppSync or CloudFront. That's no proof that they aren't asked: most reports name only topics, and few name the profile. Questions on these services do come up in reports of technical account managers, and of cloud and DevOps engineers elsewhere, and customers ask about them all the time. So the two profiles still need full depth.
- **How you narrow a problem down counts more than the right answer.** That is what candidates say most often about their interviewers.

## The most asked questions

Older reports: the table in [`research_notes/Amazon support interview question bank/`](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Amazon%20support%20interview%20question%20bank), one count for each report, without question lists that have no report behind them. New reports: support and account manager jobs. The last column counts new reports for neighboring jobs (cloud, DevOps and network engineers) and isn't part of the sum.

| Question | Older | New | Together | Neighboring jobs |
|---|---|---|---|---|
| How does DNS turn a name into an address? | 17 | 4 | 21 | 1 |
| What happens when you open a website? | 13 | 6 | 19 | 0 |
| Explain the Linux boot process. | 9 | 3 | 12 | 0 |
| Design an app on AWS that grows, and defend it. | 1 | 10 | 11 | 3 |
| Explain the OSI layers. | 7 | 3 | 10 | 1 |
| Explain the TCP handshake. | 7 | 3 | 10 | 1 |
| Which Linux commands do you use? | 6 | 3 | 9 | 3 |
| A server is slow. How do you find out why? | 5 | 3 | 8 | 0 |
| What are memory, swap and paging? | 5 | 3 | 8 | 0 |
| Tell me about a hard technical problem, and how you found its cause. | not counted | 8 | 8 | 2 |
| Tell me about a mistake, a failure or criticism. | not counted | 8 | 8 | 0 |
| What is the difference between TCP and UDP? | 6 | 1 | 7 | 2 |
| A disk is full, or has no inodes left. | 4 | 3 | 7 | 1 |
| How do TLS and certificates work? | 4 | 3 | 7 | 0 |
| SSH to a server fails. | 5 | 2 | 7 | 0 |
| How do you handle a difficult customer? | 1 | 6 | 7 | 3 |
| Which types of load balancers are there? | 2 | 4 | 6 | 2 |
| How does DHCP work? | 5 | 1 | 6 | 0 |
| Tell me about a disagreement, and how you settled it. | not counted | 5 | 5 | 4 |

Two more are frequent in neighboring jobs and rare in support reports: CI/CD (3 new support reports, 9 others) and Kubernetes (2 and 6).

### Stories they ask for

| Story | Support and account managers | Neighboring jobs |
|---|---|---|
| A hard technical problem that you followed down to its cause | 8 | 2 |
| A mistake, a failure, criticism, or a promise that you couldn't keep | 8 | 0 |
| A difficult customer | 6 | 3 |
| A disagreement, and how you won people over | 5 | 4 |
| A big result, with numbers | 4 | 0 |
| More than the customer expected | 3 | 0 |
| A decision with a risk, or without all the facts | 2 | 1 |
| A better way to work that you brought in or automated | 2 | 0 |

One report each: handing over a project, a simple answer to a complex problem, a problem that nobody else saw, something hard to learn.

## Round by round

| Round | What reports say |
|---|---|
| Recruiter call | Tell me about yourself, why AWS and this job, why you want to leave. At Oracle also: how much you've worked with Linux. Only five reports name questions. |
| Phone screen, one hour | Cloud support engineer in Seattle (June 2025): resume, databases, operating systems, networks. Support Engineer II (no date): Docker, Linux, networks, troubleshooting and Leadership Principles. Technical account manager: a few minutes of behavior, then about 15 short technical questions. |
| Loop, support engineer | Four interviews. Seattle: networks, behavior, a mix, technical. Herndon: two technical ones with networks and troubleshooting, then two on Leadership Principles. |
| Loop, technical account manager | Five interviews: depth, breadth with many quick questions, two managers, a bar raiser. One candidate had to present a design with slides. |
| Graduates in Japan | A coding task to prepare, then a technical interview on your own AWS design and code, then two managers on Leadership Principles. |

## Broken setups that interviewers describe

- A customer's web page loads slowly. Find out why.
- An app with three tiers is slow.
- The browser gets no data, but `curl` does.
- A proxy doesn't answer. What's on your checklist?
- The rights on `/var` are fine, but you can't create a file.
- A Linux service is down. A server doesn't boot, or keeps rebooting.
- Ping works, but TCP doesn't. Ping works, but the website doesn't.
- In neighboring jobs: a server in a data center is offline (hardware, network or power?), a broken Kubernetes deployment to repair in 15 minutes, a broken installation to repair with the internet allowed, and a fault that spreads through several services.

**Hints.** Only one report shows what an interviewer gave away. A candidate for cloud support (2021) had the slow web page. The hint was that the way through the network looked odd. The candidate checked ping, DNS and another DNS server, but not the load balancer and the web server, and the feedback was still good. The replies say to go from the user inward and check each part: name, network, load balancer, web server, app, database, and limits of a service that the app depends on ([thread](https://www.teamblind.com/post/will-a-weak-troubleshooting-answer-at-aws-for-cse-role-result-in-no-offer-5gnv21ou)).

## What separates a hire from a no hire

I found no account written by an interviewer of AWS support engineers. This comes from candidates and from Amazon's own pages.

- **Say how you narrow it down.** At [Amazon](https://prachub.com/interview-experiences/amazon-site-reliability-engineer-interview-with-a-data-center-outage-scenario-38326), [Apple](https://prachub.com/interview-experiences/apple-site-reliability-engineer-interview-on-linux-networking-and-nginx-37385), [Adobe](https://prachub.com/interview-experiences/adobe-site-reliability-engineer-interview-with-linux-troubleshooting-and-a-customer-focused-round-38348) and [Microsoft](https://prachub.com/interview-experiences/microsoft-cloud-and-platform-engineer-interview-on-azure-and-customer-scenarios-37404), candidates felt that the way they worked counted more than a perfect answer or a definition. At [Elastic](https://prachub.com/interview-experiences/elastic-technical-support-engineer-interview-with-five-rounds-and-an-sre-director-1981), the interviewer didn't ask for a missing detail, so say it yourself.
- **Expect questions until you don't know.** Two account manager candidates report it. Say that you don't know, and how you'd find out.
- **Bring numbers and your own part.** An account manager candidate (December 2024) heard that the technical rounds were good, and that the stories lacked numbers ([thread](https://www.teamblind.com/post/AWS-TAM-Interview-Results-75w4Vi51)). Interviewers in Japan ask for more detail again and again.
- **Have depth in more than one area.** An [account manager candidate](https://prachub.com/interview-experiences/amazon-technical-account-manager-tam-interview-with-tls-and-load-balancer-questions-638) (2025) thinks that this decided it, and found the bar raiser the hardest.
- **Give reasons for a choice.** Interviewers wanted to hear why a service fits, not what it is ([example](https://prachub.com/interview-experiences/infosys-cloud-and-platform-engineer-interview-on-aws-python-and-deployment-decisions-37466)).
- **Know your resume.** Questions on services often start from what you wrote there ([example](https://prachub.com/interview-experiences/wipro-cloud-and-platform-engineer-interview-on-aws-and-project-experience-37773)).
- **Amazon's own list of mistakes** ([page](https://aboutamazon.com/news/workplace/amazon-jobs-interview-mistakes)): too little data, "we" where you mean "I", no questions back before you solve a technical problem, assumptions that you don't say aloud, and no questions for the interviewer at the end.

## What was added

18 answers in five new files, ready to go into `site/data/interview/`: `web-topics-5.js`, `linux-topics-4.js`, `db-topics-5.js`, `devops-topics-6.js` and `support-topics-4.js`. The facts come from documentation pages that were read on 2026-12-23, and the links are in the files. Stack Overflow questions are used only to show that customers have the problem.

| New answer | Reports: support and account managers | Reports: neighboring jobs | Customer problems | What the site lacked |
|---|---|---|---|---|
| The commands they ask you to name (`linux#cmds`) | 2 | 3 | 0 | The site lists commands for a diagnosis. It never named an editor, or a way to copy files between servers, and had no short answer to this question. |
| Which AWS services have you used, and which do you know best? (`support#y-aws`) | 2 | 2 | 0 | The question about your own AWS experience had no frame for an answer. |
| Scale a relational database, step by step (`db#scaledb`) | 2 | 1 | 0 | Replicas, pools and caches had their own parts, but no answer put the steps in order. |
| EC2, Elastic Beanstalk, ECS or Lambda: where to run an app (`web#compute`) | 0 | 3 | 3 | EC2, Elastic Beanstalk, ECS and Lambda had their own parts, but nothing helped to choose. |
| What an IAM role is, and why not an access key (`web#iam-role`) | 0 | 3 | 2 | The site explained AccessDenied, but not what a role is and why it is better than a key. |
| Paging, segmentation and swapping (`linux#paging`) | 2 | 0 | 0 | Swap was covered. Paging next to segmentation was not. |
| Web server and application server, and what Nginx errors tell you (`web#web-servers`) | 1 | 1 | 0 | No part explained a web server next to an application server, or the usual Nginx errors. |
| A CodePipeline run fails: go stage by stage (`devops#cp-fail`) | 0 | 2 | 4 | Failed builds and CodeDeploy were covered. No part followed a failed CodePipeline run from stage to stage, with the messages that customers see. |
| S3, EBS or EFS: which storage, and how a server reaches it (`web#aws-storage`) | 0 | 2 | 2 | The three storage services stood in different places. Nothing compared them or said how a server mounts them. |
| Launch an EC2 instance, and why a launch fails (`linux#launch`) | 0 | 2 | 0 | The site had many parts on a broken instance, but none on launching one. |
| A server that keeps rebooting (`linux#reboots`) | 1 | 0 | 0 | Boot failures were covered, repeated reboots were not. |
| Move a monolith to containers: ECS or EKS, and where the data goes (`devops#mono`) | 1 | 0 | 0 | No part covered moving a monolith to containers, or data that has to stay. |
| The customer ignored your backup advice and lost everything (`support#u-lost`) | 1 | 0 | 0 | No part had a customer who ignored advice and lost data. |
| An environment variable works in the shell, but not in the service (`linux#env`) | 0 | 1 | 1 | No part explained why a service does not see a variable that works in the shell. |
| CloudFormation: REVIEW_IN_PROGRESS, a missing role, or "already exists" (`devops#cfn-stuck`) | 0 | 0 | 3 | The stuck states were covered, except REVIEW_IN_PROGRESS, a missing role and 'already exists'. |
| kubectl can't reach the cluster: read the message (`devops#kubectl`) | 0 | 0 | 2 | Unauthorized on EKS was covered. The other messages, such as localhost:8080, a timeout or an unknown host, had no part. |
| Files through API Gateway: the upload arrives broken (`web#api-files`) | 0 | 0 | 1 | The upload part covers S3. Nothing explained why a file breaks on its way through API Gateway. |
| An Ingress on EKS gets no load balancer (`devops#eks-lb`) | 0 | 0 | 1 | Ingress was explained in general, but not why EKS creates no load balancer. |

## Problems that customers raise most

75 questions from Stack Overflow with many views, about the services of the two profiles. All of them have an answer on the site once the new files are in. They're customer problems, not interview reports, and they don't change any count above. AWS re:Post refuses to be read by a program, so it isn't in the list. The first ten:

| What customers ask | Views | Where the site answers |
|---|---|---|
| [AWS says that the security token is not valid.](https://stackoverflow.com/questions/34582318) | 1,038,000 | SDK credentials and Region (`web#sdk-creds`) |
| [SSH to an instance fails: Permission denied (publickey).](https://stackoverflow.com/questions/18551556) | 826,000 | "Permission denied (publickey)" and a lost key (`linux#pubkey`) |
| [SSH refuses the private key file because others can read it.](https://stackoverflow.com/questions/8193768) | 771,000 | File permissions: rwx, 644 and 755 (`linux#perms`) |
| [S3 says that the signature does not match.](https://stackoverflow.com/questions/30518899) | 738,000 | S3 uploads from a web or mobile app (`web#s3-upload`) |
| [Copying a file from S3 fails with a 403.](https://stackoverflow.com/questions/36144757) | 589,000 | AccessDenied in an app (IAM) (`web#iam`) |
| [Listing a bucket is denied although the policy looks right.](https://stackoverflow.com/questions/38774798) | 539,000 | AccessDenied in an app (IAM) (`web#iam`) |
| [S3 says that the key does not exist.](https://stackoverflow.com/questions/28653249) | 498,000 | S3, EBS or EFS: which storage, and how a server reaches it (`web#aws-storage`) |
| [An instance does not answer ping.](https://stackoverflow.com/questions/21981796) | 446,000 | ping (`network#ping`) |
| [API Gateway answers: Missing Authentication Token.](https://stackoverflow.com/questions/39655048) | 429,000 | Follow-up chains: API Gateway (`sup-ch-apigw`) |
| [Lambda says: No module named lambda_function.](https://stackoverflow.com/questions/35340921) | 399,000 | Works on the laptop, fails in Lambda (`web#lam-pack`) |

## What the site still can't answer

- How do you delete or move old indexes in OpenSearch by a rule? Nothing on Index State Management. One report from Dublin (2024), and it belongs to the analytics profile, not to Deployment.
- Explain the memory areas and background processes of an Oracle database. Nothing on the inside of Oracle databases. One report, for Oracle's own database support.
- Explain step by step how IIS handles a request. The Windows part covers services and logs, not the way of a request through IIS. One report without a date, from Microsoft.
- Which types of S3 buckets are there? The site explains classes and rights, not bucket types (general purpose, directory, table, vector). One report, not from AWS support.
- How would you bring in CI/CD where releases are still done by hand? The pipeline part starts with a team that already has one. One report, for a DevOps job.

## What couldn't be checked

- **Pages that refused or need a login:** Reddit, Medium, LinkedIn, Indeed, AmbitionBox, Naukri, Quora, 1point3acres, AWS re:Post and several Asian job sites. Glassdoor was read only as text in search results, so a question there can come from another review on the same page than the label says.
- **Dates:** 19 reports show none. 7 are from 2020 to 2023, 23 from 2024, and 74 from 2025 and 2026.
- **The two profiles:** no report from the last 24 months shows a question from a Deployment or a Web and Mobile round. The closest is a set without a date in the older table, for cloud support engineer II: deployment strategies, setting up servers, Docker and its networks, how the kernel keeps containers apart, SSH that fails, an app that can't reach its database, and a full disk.
- **Places:** nothing usable from Costa Rica, and nothing since 2025 from South Africa, Poland or Australia.
- **The new answers** passed `check-data.js` and eight tests of the pages in a copy of the site. Nobody has looked at them in a browser yet.

## How the list was made

- Reports that were already in the older tables were taken out before counting. 6 reports in the list aren't new, so they aren't in the 117: 2 whose questions were known without a source, and 4 whose behavioral questions no table had.
- The 47 new questions: 41 questions of the site get their first report (14 of them are new answers), and 6 have no answer on the site yet, three of them on Oracle's own database.
- Reports for cloud and DevOps engineers count as support questions only when they ask about an AWS service of the two profiles, basic Linux or networks. The label always names the job.
- The wording of every question is mine. Personal blogs are named only by kind, without a link.
- Nothing from Amazon's online assessment is in here. One report was left out because its question may come from there.

All rows, links and search notes: [`research_notes/More AWS support interview questions/`](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/More%20AWS%20support%20interview%20questions).

## Sources

| Source | Reports | What it is |
|---|---|---|
| [PracHub](https://prachub.com/interview-experiences) | 70 | Second-hand stories, edited with AI |
| [Glassdoor](https://www.glassdoor.com/Interview/index.htm) | 21 | Reviews, read only in search results |
| [Gaishishukatsu](https://gaishishukatsu.com) | 9 | Reports of graduates in Japan |
| Personal blogs and notes | 6 | Posts by candidates, without a link |
| [Jobtalk](https://jobtalk.jp) | 5 | Reviews from Japan |
| [Blind](https://www.teamblind.com) | 4 | Forum threads |
| [interview.tw](https://interview.tw) | 3 | Reports from Taiwan |
| [GeeksforGeeks](https://www.geeksforgeeks.org) | 2 | Reports by candidates |
| [Nowcoder](https://www.nowcoder.com) | 1 | Reports from China |
| [Big Tech Careers newsletter](https://newsletter.bigtechcareers.com) | 1 | A candidate tells how each interview went |
| [interviewexperiences.in](https://interviewexperiences.in) | 1 | Reports from India |

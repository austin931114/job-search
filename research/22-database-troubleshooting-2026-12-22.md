# Database troubleshooting for support engineer interviews

Written 2026-12-22. This guide covers the database problems that support engineers diagnose, how interviews test them, and 26 original practice scenarios.

**Updated the same day** with a second round of research: 116 candidate reports, 20 sources from the hiring side, how people who got such jobs prepared, and [15 more topics](#more-topics-interviews-ask-about) that the first version missed. To practice, open the Databases guide on the practice site: `site/interview.html?guide=db`.

I checked the facts that day against the current documentation for PostgreSQL 19, MySQL 8.4, MongoDB 9.0, Snowflake, DynamoDB and Amazon RDS (versions as of December 2026; MySQL 9.7, released in April 2026, is the newer long-term MySQL line).

## The short version

- **Interviews test how you work a vague problem.** I found five published descriptions of support interviews: PostHog, GitLab, PropelAuth, Cockroach Labs, and one manager's own process. All five use realistic cases. PostHog shares "a few realistic support scenarios", asks you to talk them through, and says there is no live coding ([PostHog: support hiring](https://posthog.com/handbook/people/hiring-process/support-hiring)). GitLab has you fix broken systems live on a server ([GitLab: support interviews](https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/)).
- **What candidates report depends on the employer.** For AWS, networking (30 of 42 reports), Linux or operating systems (24) and behavioral questions (24) come up most. 24 name databases in some way, but only 7 name SQL. Elsewhere, troubleshooting cases (30 of 74), Linux or operating systems (29) and SQL (29) lead. 18 of the 116 had a short coding task. The [table](#what-candidates-report) has the rest.
- **Job postings name slow queries most.** I read 25 current support roles at 13 database and data companies. Of these, 13 name slow queries or tuning, 9 name replication or high availability, 9 name backups or recovery, and 8 name connections. None names locks, and none asks for coding algorithms. Nearly all name a public cloud, and 18 name Kubernetes, which this guide doesn't teach.
- **Learn these first:** the six-step case method, Linux basics, a login that times out, writing SQL, query plans, indexes, replication and restores. The full [ranked list](#the-20-things-to-learn-first) is the last section.
- **Start with PostgreSQL.** Of the 25 roles, 10 name it, 8 name MySQL, 7 name MongoDB and 4 name Snowflake. None names DynamoDB, but 56 of 78 AWS support postings do, so learn that one mainly for AWS jobs.
- **The weak spot is still the interview reports.** Only 44 of the 116 are from 2023 or later. I opened and read 39, and saw the others as search summaries. Only one from after 2021 is about AWS's database role, and it lists topics but no details. Treat each importance tag as a judgment based on the evidence beside it.

## Contents

- [How to use this guide](#how-to-use-this-guide)
- [How interviews test this](#how-interviews-test-this)
- [1. Working a slow-database case](#1-working-a-slow-database-case)
- [2. Reading query plans](#2-reading-query-plans)
- [3. Missing and unusable indexes](#3-missing-and-unusable-indexes)
- [4. Bad statistics](#4-bad-statistics)
- [5. N+1 queries](#5-n1-queries)
- [6. Lock waits and blocking](#6-lock-waits-and-blocking)
- [7. Deadlocks](#7-deadlocks)
- [8. Long transactions, vacuum and bloat](#8-long-transactions-vacuum-and-bloat)
- [9. Isolation levels](#9-isolation-levels)
- [10. Connection pools and connection limits](#10-connection-pools-and-connection-limits)
- [11. Timeouts](#11-timeouts)
- [12. Replication lag](#12-replication-lag)
- [13. Failover](#13-failover)
- [14. Backups and point-in-time restore](#14-backups-and-point-in-time-restore)
- [15. Storage full](#15-storage-full)
- [16. The same problems in five databases](#16-the-same-problems-in-five-databases)
- [Ten more practice scenarios](#ten-more-practice-scenarios)
- [More topics interviews ask about](#more-topics-interviews-ask-about)
- [What you can skip](#what-you-can-skip)
- [What this guide rests on](#what-this-guide-rests-on)
- [Sources](#sources)
- [The 20 things to learn first](#the-20-things-to-learn-first)

## How to use this guide

**Importance tags**

- **More important**: named by 8 or more of the 25 roles or by 10 or more of the 116 candidate reports, or needed for the scenario interviews that employers publish, or something an employer tells its own candidates to practice.
- **Less important**: named by a few postings or reports, or by an employer's own support guide.
- **Can skip**: I found no posting, employer guide or candidate report that asks for it.

Coding is the one exception. 18 reports name it, but 10 of them are about campus hires, associates or interns, and none of the 25 roles asks for algorithms. So it's Less important here.

No source measures how often a topic comes up, so I can't prove that anything is "asked in most interviews". A question rests on the same evidence as its topic unless it says otherwise.

**Levels**

- **Level 1** is the core idea and a 60-second spoken answer.
- **Level 2** is what you need for follow-up questions.
- **Level 3** is internals, edge cases and exact numbers. Read it for database-specialist roles. Don't memorize defaults you can look up.

**Real output.** Blocks marked "Real output" come from tests I ran on made-up tables, using PostgreSQL 16.15 and SQLAlchemy 2.1.10 on one laptop (the newest 16.x release was 16.16 as of December 2026). Your timings will differ. I ran every PostgreSQL query in this guide. I did not run the MySQL, MongoDB, Snowflake or DynamoDB commands. Those come from their documentation.

**Links.** The link in parentheses after a sentence is the page that supports it. PG means the PostgreSQL documentation. "Weak evidence" marks anything that rests only on an anonymous report or a project wiki.

**Your own experience.** The spoken answers say how you would work a case. They don't claim you have done it in production. Add your own examples where you have them, and say so when you don't.

## How interviews test this

| Format | Evidence | What to practice |
|---|---|---|
| Talk through a support case | PostHog: 45 minutes, no live coding, then a paid work day with more tasks than anyone can finish ([PostHog: support hiring](https://posthog.com/handbook/people/hiring-process/support-hiring)). PropelAuth: 45 minutes with a made-up product, its documentation and a queue of customer emails ([Interviewer: PropelAuth, 2024](https://www.propelauth.com/post/interview-dungeon-master)). Elastic's general hiring page mentions role-playing scenarios ([Elastic: how we hire](https://www.elastic.co/careers/how-we-hire)). 46 of 116 reports mention troubleshooting cases. In 6 reports, the interviewer played the customer | The six steps in topic 1, out loud |
| Fix a broken system live | GitLab: 90 minutes in a terminal. It tells you to review Linux, SSH, PostgreSQL and Git, and lets you use Google ([GitLab: support interviews](https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/)). One manager gives you about an hour with a broken Linux machine, then a written reply to the customer ([Interviewer: Magnusson, 2023](https://buttondown.com/supportnotes/archive/hiring-support-engineers-the-interview-process)) | The queries in topics 1, 6, 10 and 15, and the Linux guide on the practice site |
| Hands-on task | 15 of 116 reports mention a take-home or hands-on task. In six of them (Redis three times, DataStax, Percona, TubeMogul) the task was about replication | Build a replica once, break it, repair it |
| Written technical answers | GitLab's take-home, with six days to finish ([GitLab: support interviews](https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/)). Percona's application form for its MongoDB support role has six required written answers: tuning, finding bottlenecks with Linux tools, connection strings, backups, troubleshooting tools and replica set design ([Percona: MongoDB role](https://jobs.ashbyhq.com/percona/412f18cf-9329-4b74-89fa-7fae7aee022f)). Its MySQL and PostgreSQL forms ask for only two longer answers ([Percona: MySQL role](https://jobs.ashbyhq.com/percona/e2c7b0ce-e95e-45fe-8462-03a4e67460f7), [Percona: PostgreSQL role](https://jobs.ashbyhq.com/percona/d49c11d8-3762-4c2b-8bc5-a7a84c74e6d6)). Cockroach Labs' exercises from 2019 have you answer support tickets from three channels ([Interviewer: Cockroach Labs, 2019](https://github.com/cockroachlabs/open-sourced-interview-process)) | Short answers: cause, check, fix, risk |
| Critique an old ticket | One support manager shows you old tickets and asks how the reply could have been better ([Interviewer: Magnusson, 2023](https://buttondown.com/supportnotes/archive/hiring-support-engineers-the-interview-process)) | Read a reply and name what's missing: next step, time, plain words |
| Learn something, then use it | Cockroach Labs' exercises from 2019: an engineer teaches you a concept, and you use it to answer a ticket ([Interviewer: Cockroach Labs, 2019](https://github.com/cockroachlabs/open-sourced-interview-process)) | Say it back in your own words. Ask when it goes wrong, and what the customer notices |
| Online or written test | 35 of 116 reports mention one. For AWS, databases are one part of it, next to operating systems and networking ([Report: AWS, 2019](https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-march-2019-off-campus-cloud-associate-1/), [Report: AWS, 2023](https://www.geeksforgeeks.org/interview-experiences/aws-interview-experience-for-cloud-support-associate-on-campus/)). One candidate had 77 questions in 90 minutes ([Report: AWS test, 2019](https://www.geeksforgeeks.org/interview-experiences/how-to-prepare-for-amazon-aws-cloud-support-associate-on-campus-test/)) | The quiz on the site, with a clock |
| A short program | 18 of 116 reports mention one, 7 of them about AWS, all 7 in India. Mostly one or two easy tasks with a string or a list of numbers ([Report: AWS test, 2019](https://www.geeksforgeeks.org/interview-experiences/how-to-prepare-for-amazon-aws-cloud-support-associate-on-campus-test/), [Report: AWS, 2024](https://www.geeksforgeeks.org/interview-experiences/amazon-web-services-interview-experience/), [Report: Amazon, 2022](https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-support-engineer-6-month-internship/)). A Google campus hire had a full round, easy to medium (a candidate's personal blog, 2020) | One easy task in 20 minutes, out loud. Ask the recruiter if there's a coding part. For small scripts, see "Rounds and customers" on the site: `site/interview.html?guide=support` |
| SQL and database terms | An Infosys support interview opened with database basics ([Report: Infosys, 2024](https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-for-technology-support-specialist/)). A production support candidate at Rappit.io was told that weak SQL and Java decided it ([Report: Rappit.io, 2024](https://www.geeksforgeeks.org/interview-experiences/rappit-io-formerly-known-as-vanenburg-interview-experience-production-support-engineer-full-time/)). Two Salesforce support candidates describe both in a technical interview, one of them with queries to write ([Report: Salesforce, 2021](https://www.geeksforgeeks.org/interview-experiences/salesforce-interview-experience-for-java-support-engineer/), [Report: Salesforce, 2023](https://www.geeksforgeeks.org/interview-experiences/salesforce-interview-experience-for-technical-support-engineer-intern-on-campus/)). Weak evidence: Snowflake support candidates report an online SQL test ([Glassdoor: Snowflake](https://www.glassdoor.com/Interview/Snowflake-Cloud-Support-Engineer-Interview-Questions-EI_IE928471.0,9_KO10,32.htm)) | Joins, grouping, unique values, and safe changes in production |
| Engine concepts | A Google candidate had databases in depth in a troubleshooting round, next to Linux and networks (the same personal blog, 2020). At Microsoft, connection pools came up in an interview about web apps ([Report: Microsoft, 2022](https://www.geeksforgeeks.org/interview-experiences/microsoft-interview-experience-for-support-engineer-2/)). Weak evidence: one AWS database-support candidate reports isolation levels, vacuuming and a migration problem ([Glassdoor: AWS](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29_IP2.htm)). One MongoDB candidate reports a slow-database scenario ([Glassdoor: MongoDB](https://www.glassdoor.com/Interview/MongoDB-Technical-Services-Engineer-Interview-Questions-EI_IE433703.0,7_KO8,35.htm)) | Level 2 of each topic |
| Past behavior | AWS asks about your experience and suggests the STAR format ([AWS: how we hire](https://aws.amazon.com/careers/how-we-hire/)). GitLab holds a 60-minute behavioral panel ([GitLab: support interviews](https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/)). 24 of 42 AWS reports mention it | Your own stories, with the exact command or setting you used |

**How long it takes.** Percona's page says typically no more than four stages, sometimes with a take-home ([Percona: careers](https://www.percona.com/careers/)). Cockroach Labs lists a 30-minute recruiter call, a take-home of 1 to 2 hours or a phone interview, and 4 to 5 exercises with the team. Its technical phone interviews cover coding, algorithms and data structures, and the page doesn't say if that includes support jobs, so ask ([Cockroach Labs: interview process](https://www.cockroachlabs.com/careers/open-interview/)). How AWS's phone interview and final interviews run is in [research 25](25-support-interviews-networking-2026-12-22.md#how-the-interviews-run).

Glassdoor blocks automated reading, so I saw only search summaries of those reports. They are anonymous.

Coding puzzles look like a small part of this role family, but check each employer. Snowflake's general hiring page describes live coding for engineering roles ([Snowflake: hiring process](https://careers.snowflake.com/us/en/gethired)).

### What candidates report

I collected 116 accounts by people who interviewed for support and database jobs, at more than 30 named employers. 88 are dated, from 2015 to 2026. The numbers say how many accounts name a topic.

| What comes up | All 116 | AWS (42) | Others (74) | From 2023 on (44) |
|---|---|---|---|---|
| Linux or operating systems | 53 | 24 | 29 | 23 |
| Networking | 51 | 30 | 21 | 20 |
| Troubleshooting cases | 46 | 16 | 30 | 19 |
| Behavioral questions | 40 | 24 | 16 | 16 |
| SQL | 36 | 7 | 29 | 11 |
| Online or written test | 35 | 18 | 17 | 14 |
| Database basics, such as keys and transactions | 27 | 17 | 10 | 11 |
| A short coding task | 18 | 7 | 11 | 3 |
| Take-home or hands-on task | 15 | 4 | 11 | 4 |
| Replication | 14 | 1 | 13 | 6 |
| Slow queries | 12 | 1 | 11 | 4 |
| How one engine is built | 8 | 0 | 8 | 3 |
| Written answers | 6 | 0 | 6 | 2 |
| Role-play with a customer | 6 | 0 | 6 | 1 |
| Backups and restores | 7 | 0 | 7 | 2 |
| Indexes, by name | 5 | 1 | 4 | 1 |
| Moving a database | 3 | 2 | 1 | 2 |
| Vacuum | 3 | 1 | 2 | 2 |
| Isolation levels | 2 | 1 | 1 | 1 |
| Locks, by name | 1 | 0 | 1 | 0 |

- **Read it as a direction.** Most accounts are anonymous and short, and a topic that isn't named may still have come up. 33 people got an offer, two of them for a lower level. 17 didn't, and 66 don't say.
- **It isn't a random sample.** I searched for support and database jobs, so databases come up more often here than in all support interviews. The 15 accounts from [research 29](29-support-interview-experiences-2026-12-22.md) are about support in general, outside AWS: 6 of them name databases or SQL. One of the 15 is by an interviewer, so 14 are in the table. For AWS I kept every support account I found, also the ones that don't mention databases: 24 of 42 name databases in some way, and 9 of the 16 from 2023 or later. 17 of the 24 name the basics, such as keys and transactions. Only 7 name SQL.
- **Every account is listed** in [interview-reports.csv](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/database-troubleshooting-2026-12-22/interview-reports.csv): employer, role, year, stages, topics, result, link (or a few words about the page, where its address names a private person), and whether I opened the page or saw a search summary.
- **What this changed:** Linux, networking and SQL moved up in the [ranked list](#the-20-things-to-learn-first). Locks stay More important, because a slow session is either working or waiting, and a lock is one of the main things it waits for. That's my judgment. The reports hardly name them.

**What single candidates describe.** This names kinds of questions, not the questions themselves. I opened and read these six:

- **AWS, support role, 2024:** a case about an app that can't reach its database, between questions on operating systems and networking. Each answer decided the next question ([Report: AWS, 2024](https://www.geeksforgeeks.org/interview-experiences/amazon-web-services-interview-experience/)).
- **AWS, outside the US, 2021:** no for Security, no for Deployment, then hired for a third area. Says that most questions were about troubleshooting (a candidate's personal blog).
- **Infosys, technology support, 2024:** a 30-minute interview that opened with databases: keys, removing rows, and care with changes in production ([Report: Infosys, 2024](https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-for-technology-support-specialist/)).
- **Rappit.io, production support, 2024:** a no, with the reason that SQL and Java were weak ([Report: Rappit.io, 2024](https://www.geeksforgeeks.org/interview-experiences/rappit-io-formerly-known-as-vanenburg-interview-experience-production-support-engineer-full-time/)).
- **Amazon, application engineer, 2020:** counting and grouping in SQL, and how to make a table quicker to search ([Report: Amazon, 2020](https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-application-engineer-2/)).
- **Employer not named, India, 2017:** the candidate told how an installer used 90% of the CPU (a personal blog).

I saw these only as search summaries, so treat them as examples:

- **AWS, Seattle, January 2026, with an offer:** a 30-minute phone screen with behavioral questions and about 12 short ones, on networking, cloud services, and SQL joins and grouping. Later rounds were about logs, scripts and a project of their own.
- **AWS, database role, Herndon, January 2025:** problems during a move, isolation levels and vacuum.
- **AWS, Texas City, July 2022:** a move from MySQL to SQL Server, and a full `tempdb`, where SQL Server keeps temporary data.
- **Elastic, Bengaluru, 2025:** the output of `iostat` from two machines (a Linux command that shows how busy the disks are), and a port test that works while a transfer fails.
- **Redis and Percona, several years:** build replicas, as a hands-on task.
- **Microsoft, support for SQL Server, India, undated:** the log, how much of it is kept (recovery models), and how data is laid out on disk (pages and extents).

### What interviewers say they look for

- **They build the next question from your answer.** Candidates at Google and NetApp describe it: each answer leads to a deeper question, until you run out ([Report: Google, 2021](https://www.teamblind.com/post/cloud-tse-troubleshooting-questions-vjvmnqsj), [Report: NetApp, 2020](https://www.geeksforgeeks.org/interview-experiences/netapp-interview-experience/)). So name only tools you can explain, and say where your knowledge ends.
- **Asking what changed.** In a role-play at Nutanix, the interviewer played the customer, and questions about what had happened before led to the cause ([Report: Nutanix, 2024](https://www.geeksforgeeks.org/interview-experiences/nutanix-interview-experience-systems-reliability-engineer-2025/)).
- **How you think, more than the right guess.** PropelAuth doesn't expect the exact cause in its 45-minute role-play. It wants your questions to lead the customer there ([Interviewer: PropelAuth, 2024](https://www.propelauth.com/post/interview-dungeon-master)). A database lead who used a spoken outage for junior jobs watched "persistence, curiosity and demeanor under pressure far more than whether they guess what the problem actually is" ([Interviewer: Botros, 2018](https://blog.dbsmasher.com/2018/06/09/hiring.html)).
- **What you do when an idea is wrong.** In one Microsoft interview, the interviewer ruled out each cause and asked what else it could be, several times in a row (a candidate's report on a personal blog, 2015). Go outward one layer at a time: the query, locks, connections, the server, the network, the last change.
- **Speed, and a clear reply.** One support manager judged the broken-server test on "speed, completeness, and fluency", and read the ticket-style reply as well ([Interviewer: Magnusson, 2023](https://buttondown.com/supportnotes/archive/hiring-support-engineers-the-interview-process)).
- **Looking things up.** A Percona interviewer says that more than half of the people they interviewed didn't even think of searching for an answer during an outage ([Interviewer: Percona, 2021](https://www.percona.com/blog/the-most-important-skills-for-an-sre-dbre-or-dba/)). Say it out loud: "I'd search for this exact error text."
- **Plain explanations with pros and cons.** The same page quotes a manager who asks about complicated things and listens for an answer that a layperson can follow ([Interviewer: Percona, 2021](https://www.percona.com/blog/the-most-important-skills-for-an-sre-dbre-or-dba/)).
- **Questions before numbers.** Asked how long a restore takes, one interviewer calls a quick estimate a red flag. Another is describing a recovery drill before you say how long you may be down (RTO) and how much recent data you may lose (RPO) (an interviewer's public list for database administrators, 2019).
- **An honest "I don't know", and then how you'd find out** ([Interviewer: Little, 2020](https://www.red-gate.com/blog/database-devops/overcome-the-top-3-mistakes-in-preparing-for-a-dba-interview/)). One reader of a SQL Server blog was once asked about a term that didn't exist, to see if they would admit not knowing it ([Interviewer: Ozar and readers, 2020](https://www.brentozar.com/archive/2020/04/whats-your-favorite-sql-server-interview-question-heres-mine/)).
- **Your own questions.** They "are more impressed by candidates who ask questions" ([Interviewer: Little, 2020](https://www.red-gate.com/blog/database-devops/overcome-the-top-3-mistakes-in-preparing-for-a-dba-interview/)).

### Your own database cases

Interviewers ask for real cases. One wants two each of deadlocks, slow queries and replication lag, with how you solved them (an interviewer's public list for database administrators, 2019). A support manager spends the manager's interview mostly on "tell me about" questions ([Interviewer: Magnusson, 2023](https://buttondown.com/supportnotes/archive/hiring-support-engineers-the-interview-process)). Prepare one case for each row, and know the exact command, because they can ask for it.

| Case | Write down before the interview |
|---|---|
| A slow query | Who noticed, the time before and after, what the plan showed, what you changed |
| A lock, or a job that got stuck | What waited for what, how you found it, what you ended, how you prevent it |
| Wrong or missing data | How many rows went in and came out, how you noticed, how you proved that the fix worked |
| A restore, or a replica that was behind | How long it took, how you checked the data, what you'd do differently |

If you have no real case for a row, break a test database, fix it, and say in the interview that it was a test. Keep the finished stories out of this public repository. The `private/` folder is made for them.

### How people who got these jobs prepared

| Who | What they did | Result |
|---|---|---|
| Cloud Support Engineer I at AWS, March 2022 ([Report: AWS, 2022](https://www.teamblind.com/post/Amazon-Cloud-Support-Engineer-rkJKnVDL)) | Worked through most of the study list that Amazon sent. Practiced Leadership Principle stories in the STAR form, and thinks that this decided it, because the technical interviews went poorly | Offer |
| New graduate, AWS support in Japan, no year given ([Report: AWS Japan, new graduate](https://interviewcat.dev/p/insidestory-interviewcat/aws-support-engineer-newgrads4)) | Mock interviews with four people who had worked at big technology companies, two of them at AWS, and more than ten practice sessions in all. Says afterwards that well-ordered stories mattered more than practice in talking | Offer |
| AWS in Japan, role not named, written in 2026 ([Report: AWS Japan, 2026](https://note.com/loyal_auk7647/n/n56b8f0a6f56d)) | Two weeks: two hours after work and most of the weekends, and it was hardly enough. Five stories for each Leadership Principle, reviewed three times by the person who referred them | Hired |
| Support Engineer at Amazon, campus hire, November 2022 ([Report: Amazon, 2022](https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-support-engineer-6-month-internship/)) | Databases and operating systems with videos, Linux and networking with GeeksforGeeks and InterviewBit. Some questions about Linux commands were hard | Offer |
| First job as a database administrator, written in 2020 ([Report: first DBA job, 2020](https://www.red-gate.com/simple-talk/career/so-you-want-to-be-a-dba/)) | A mentor, self-study, blogs and books. Failed the first technical interview. Advice: get hired first, certificates later | Hired |
| Junior support engineer at Postgres Professional, written in 2025 ([Report: Postgres Professional, 2025](https://habr.com/en/companies/postgrespro/articles/969498/)) | Recommends the book *Systems Performance* by Brendan Gregg, and conference talks about PostgreSQL | Hired |

The practice site has the rounds themselves, the questions about you, and difficult moments with a customer: `site/interview.html?guide=support`. How others prepared, outside AWS and databases, is in [research 29](29-support-interview-experiences-2026-12-22.md).

- **What candidates advise:** name the exact command, not only the idea ([Report: AWS, 2023](https://www.geeksforgeeks.org/interview-experiences/aws-interview-experience-for-cloud-support-associate-on-campus/)). Say that you don't know, and then what you do know about it ([Report: AWS, 2024](https://www.geeksforgeeks.org/interview-experiences/amazon-web-services-interview-experience/)).
- **What the first three accounts share:** stories prepared in the STAR form. Two of the three had other people review them.
- **What's missing:** nobody describes how they prepared for a database support job at AWS.
- **Ask the recruiter** which topics come up and if there is a study list. Candidates in 2020 and 2022 got one.

**Practice on a broken server.** SadServers gives you a real machine and a time limit ([SadServers: scenarios](https://sadservers.com/scenarios)). These cases are about databases: "Bucharest" (an app can't connect to PostgreSQL, easy, 15 minutes), "Manhattan" (PostgreSQL can't write, medium, 20 minutes), "Luxor" (slow PostgreSQL queries, 20 minutes) and "Suzhou" (MongoDB replicas, 40 minutes, paid).

### What the postings name

| Topic | Roles that name it, out of 25 |
|---|---|
| A public cloud, such as AWS, Azure or Google Cloud | 24 |
| Linux | 20 |
| Communication skills | 20 |
| Python, Bash or other scripting | 19 |
| Kubernetes | 18 |
| Networking | 14 |
| Slow queries, tuning or indexing | 13 |
| SQL | 12 |
| Replication, high availability or failover | 9 |
| Backups, restores or disaster recovery | 9 |
| Connectivity, connection pools or database proxies | 8 |
| Query plans, by name | 5 |
| Vacuum, bloat or long transactions | 1 |
| Locks, deadlocks or isolation levels | 0 |
| N+1 queries | 0 |
| Coding algorithms | 0 |

**How I counted.** On 2026-12-22 I pulled public job boards and kept the support titles at ClickHouse, Databricks, DigitalOcean, Elastic, LanceDB, Matillion, MongoDB, Percona, PlanetScale, Redis, Snowflake, Supabase and Tiger Data. That gave 78 postings for 25 distinct roles, and 17 of the roles list a US or Americas location. I read every match for the database topics and for algorithms, where the only match was a machine learning role that asks for ML algorithms. The cloud, Linux, communication, scripting, Kubernetes, networking and SQL rows are plain keyword counts. Companies whose boards I couldn't read, such as EDB and SingleStore, are missing.

**AWS.** Amazon's own job search showed 78 live support postings that day. 68 mention databases in the requirements, usually as one item in a list. Three name tuning: two database roles in Seoul ([AWS: Seoul database role](https://www.amazon.jobs/en/jobs/10629585/cloud-support-engineer-databases)) and one analytics role in Australia. Only the analytics posting names deadlocks ([AWS: Australia analytics role](https://www.amazon.jobs/en/jobs/10632666/cloud-support-engineer-analytics)). One Seattle posting names failed failovers, backups, point-in-time recovery and replication ([AWS: Seattle support role](https://www.amazon.jobs/en/jobs/10624935/support-engineer-iii-ext)). Two postings ask for data structures and algorithms. Both are for developer and mobile services, in Mexico City ([AWS: Mexico City developer role](https://www.amazon.jobs/en/jobs/10604685/cloud-support-engineer-developer-and-mobile-services-aws-support-engineering)) and Seoul ([AWS: Seoul developer role](https://www.amazon.jobs/en/jobs/10629571/cloud-support-engineer-development-mobile-services)).

**Location.** The Northern Virginia support roles I found are on cleared work: two at Databricks in McLean ([Databricks: McLean support role](https://databricks.com/company/careers/open-positions/job?gh_jid=8798215002), [Databricks: McLean solutions role](https://databricks.com/company/careers/open-positions/job?gh_jid=8589172002)) and one at AWS in Arlington ([AWS: Arlington role](https://www.amazon.jobs/en/jobs/10603038/adc-engineer-i-amazon-dedicated-cloud-engineering-support-engineering)). Remote or US-wide roles include PlanetScale ([PlanetScale: support role](https://job-boards.greenhouse.io/planetscale/jobs/4417171009)), LanceDB, which asks for 8 or more years ([LanceDB: support role](https://jobs.ashbyhq.com/lancedb/2fa13bf0-6f20-4ef0-a2d9-120018b7ee02)), and two at Supabase. Its database role asks for 7 or more years ([Supabase: database role](https://jobs.ashbyhq.com/supabase/f18b1173-51c3-4ff6-bcda-89f8111931f4)), and its general support role asks for 3 ([Supabase: support role](https://jobs.ashbyhq.com/supabase/e4e3ccb7-7b7d-42a2-be0f-26cbb5ae4abd)).

## 1. Working a slow-database case

**Importance: More important.** Evidence: this is the interview format itself at PostHog and GitLab. GitLab's support team and AWS also publish the order they work in ([GitLab: database workflow](https://handbook.gitlab.com/handbook/support/workflows/investigate_db_perf_issues/), [AWS: PostgreSQL triage](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/PostgreSQL.InitialTroubleshooting.html)).

**Key terms**

- **Scope**: who is affected, since when, and how badly.
- **Wait event**: what a database session is waiting for right now.
- **Total time**: one query's time multiplied by how often it runs.
- **Workaround**: a step that reduces the harm without removing the cause.
- **Root cause**: the condition that has to go for the problem to stay fixed.

### Level 1: the core idea

A slow query is either working or waiting. The two need different fixes, so find out which one you have before you change anything.

**60-second answer**

> "First I'd pin down what 'slow' means: which page or job, since when, and what changed. Then I'd look at what the database is doing right now, because a slow query is either working or waiting. If it's waiting, I find out on what: another session's lock, a free connection, or the disk. If it's working, I find the statement that uses the most total time and read its plan. I'd pick the smallest safe fix, like ending one blocking session or adding one index. Then I'd check the same number that was bad at the start, to prove it worked. Last, I'd tell the customer what happened, what I changed, and how we keep it from coming back. If data is at risk or I'm stuck, I escalate early and hand over the evidence."

### Level 2: working depth

**The six steps**

1. **Scope it.** What is slow, for whom, since when, and what changed? GitLab's workflow also records the database version, the hosting, and recent upgrades or traffic spikes ([GitLab: database workflow](https://handbook.gitlab.com/handbook/support/workflows/investigate_db_perf_issues/)).
2. **Working or waiting?** In PostgreSQL, an `active` session that shows a wait event is blocked on something ([PG: activity views](https://www.postgresql.org/docs/current/monitoring-stats.html)). With no wait event, it's normally using CPU.
3. **Narrow it** to one statement or one session.
4. **Explain it** with evidence: a plan, a chain of locks, a connection count, a lag figure or a disk graph.
5. **Fix it** with the smallest safe step. Say what could go wrong before you do it.
6. **Prove it** with the number that was bad, then remove the cause.

**Two queries that start most PostgreSQL cases**

```sql
-- What is every session doing, and who is blocking whom?
SELECT pid, application_name, state, wait_event_type, wait_event,
       now() - xact_start  AS transaction_age,
       now() - query_start AS query_age,
       pg_blocking_pids(pid) AS blocked_by,
       left(query, 60) AS query
FROM pg_stat_activity
WHERE backend_type = 'client backend' AND state <> 'idle'
ORDER BY xact_start NULLS LAST;
```

Run it as a role that has `pg_monitor`. An ordinary role can't see what other users' sessions are doing ([PG: activity views](https://www.postgresql.org/docs/current/monitoring-stats.html)), so this query would leave them out.

```sql
-- Which statements use the most time in total?
SELECT calls, round(total_exec_time) AS total_ms,
       round(mean_exec_time::numeric, 2) AS mean_ms, rows,
       left(query, 60) AS query
FROM pg_stat_statements
ORDER BY total_exec_time DESC
LIMIT 10;
```

AWS's order for RDS for PostgreSQL is sessions first, then bloat and autovacuum, then `EXPLAIN ANALYZE`, then server metrics, then settings ([AWS: PostgreSQL triage](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/PostgreSQL.InitialTroubleshooting.html)).

**Follow-up questions**

- *"Nothing changed. Why is it slow now?"* Something did change, just not the code. AWS lists four likely causes: bloat, new parameter values, more data, and stale statistics ([AWS: PostgreSQL triage](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/PostgreSQL.InitialTroubleshooting.html)).
- *"What do you send the customer in the first ten minutes?"* The impact as I understand it, what I'm checking, what I need from them, and when they'll hear from me next.
- *"When do you escalate?"* When data may be lost, when the fix needs access I don't have, or when I've run out of ideas I can test. I send the timeline, the evidence and what I've ruled out.

### Level 3: deep dive

- **Rank by total time, not by the slowest query.** A 3 ms query that runs 9 million times an hour uses 27,000 seconds of database time per hour. That is 7.5 CPU cores.
- **`pg_stat_statements` must be loaded when the server starts**, so turning it on needs a restart. It keeps 5,000 statements by default, and its execution numbers only include statements that succeed ([PG: pg_stat_statements](https://www.postgresql.org/docs/current/pgstatstatements.html)).
- **MySQL:** start with `SHOW FULL PROCESSLIST`. The slow query log is off by default, and its threshold is 10 seconds ([MySQL: slow query log](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/slow-query-log.html)).
- **MongoDB:** start with `db.currentOp()`, or with the `$currentOp` aggregation stage, which the documentation now recommends ([MongoDB: currentOp](https://www.mongodb.com/docs/manual/reference/method/db.currentOp/)). The profiler is off by default and treats an operation as slow at 100 ms ([MongoDB: profiler](https://www.mongodb.com/docs/manual/tutorial/manage-the-database-profiler/)).
- **Snowflake:** `QUERY_HISTORY` separates time spent queued, blocked, compiling and running. The account-level view can be up to 45 minutes behind ([Snowflake: QUERY_HISTORY](https://docs.snowflake.com/en/sql-reference/account-usage/query_history)).
- **DynamoDB:** there are no sessions to list. Start with the throttling reason in the error and its CloudWatch metric ([DynamoDB: throttling](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/throttling-diagnosing-workflow.html)).
- **RDS:** customers may still ask for Performance Insights. AWS replaced its dashboard with CloudWatch Database Insights in mid-2026 (AWS pages give both 2026-06-30 and 2026-07-31; checked 2026-12-23), and the Performance Insights API still works ([AWS: Performance Insights overview](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PerfInsights.Overview.html), [AWS: Database Insights](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Database-Insights.html)).

### Interview questions

**Q1. A customer writes, "Your database is slow, please fix it." What do you do first? (More important)**

*Spoken:* "I reply within minutes and ask what's slow, since when, and what changed. I don't wait for the answers. While they type, I look at the current sessions and the load graph."

*Detail:* Ask for one example with a time, a time zone and a request ID if they have one. One concrete slow request beats "everything is slow". GitLab's support team collects the same things: affected endpoints, request IDs, sample queries, a timeline and metrics ([GitLab: database workflow](https://handbook.gitlab.com/handbook/support/workflows/investigate_db_perf_issues/)).

**Q2. CPU is at 15%, but every page takes ten seconds. Where do you look? (More important)**

*Spoken:* "Low CPU usually means the work is waiting, not computing. I'd check locks first, then whether the app is waiting for a free connection, then disk reads and the network."

*Detail:* Rule out one busy query first. If it fills a single core, that shows as only about 12% on an 8-core server. Then group the active sessions by wait event. `Lock` leads to topic 6. `IO` means the session is waiting for storage. The common one, `DataFileRead`, means the pages weren't in memory ([AWS: PostgreSQL triage](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/PostgreSQL.InitialTroubleshooting.html)). If the list really is empty, and your role can see everyone's sessions, the queue is probably in the app's connection pool, which is topic 10.

**Q3. You don't know the cause yet and the customer wants an update. What do you write? (Less important: GitLab and PostHog both look for clear writing, but neither describes this exercise)**

*Spoken:* "I say what I've ruled out, what I'm testing next, and when I'll write again."

*Detail:* For example: "It isn't a lock or a connection limit. I'm comparing today's query plan with last week's. My next update is at 3:30 PM Eastern." It gives them something to tell their own boss.

**Q4. Can you list PostgreSQL's wait events? (Can skip)**

*Spoken:* "Not from memory. I know the groups I'd act on, which are Lock, IO and Client, and I look the rest up."

### Common wrong answers

- "I'd add an index" or "I'd scale it up", before seeing any evidence.
- "I'd restart it." That drops every connection and destroys the evidence of who was blocking whom.
- Blaming the slowest query on the list without checking how often each one runs.
- Closing the case when the graph recovers, with no cause found.

### Worked scenario 1: the fast query that was the problem

**The customer says:** "CPU has been at 95% since Tuesday. It must be the nightly report. It takes 40 seconds."

1. **Scope.** The 8-core server is busy all day, not just at night. A release went out on Tuesday morning.
2. **Working or waiting?** Most active sessions show no wait event. They're working.
3. **Narrow.** Sorted by total time, the report adds 40 seconds a day. A price lookup averages 3 ms but now runs 9 million times an hour. That's 27,000 seconds of work per hour, or 7.5 of the 8 cores.
4. **Explain.** Last week the same lookup ran 200,000 times an hour. Tuesday's release removed a cache.
5. **Fix.** Roll back the release or put the cache back. A new index won't help, because the lookup already uses one.
6. **Prove and prevent.** Calls drop back to 200,000 an hour and CPU follows. The customer adds an alert on queries per request.

**What to say:** "The report isn't the cause. A small lookup started running 45 times more often on Tuesday, and it now uses almost all of the CPU."

## 2. Reading query plans

**Importance: More important.** Evidence: 13 of the 25 roles name query performance, tuning or indexing. Five name plans directly: two at Snowflake, and one each at MongoDB, Databricks and Tiger Data.

**Key terms**

- **Query plan**: the steps the database chose to run a query.
- **Sequential scan**: reading the whole table. MySQL shows it as `ALL`, MongoDB as `COLLSCAN`.
- **Index scan**: using an index to find the matching rows. MongoDB shows `IXSCAN`.
- **Estimated and actual rows**: what the planner guessed, and what it got.
- **Loops**: how many times a step ran.
- **Spill**: a sort or join that didn't fit in memory and used disk.

### Level 1: the core idea

A plan is a tree of steps. Find the step where the rows or the time blow up, and compare the planner's guess with what happened.

**60-second answer**

> "EXPLAIN shows the steps the database plans to take. EXPLAIN ANALYZE also runs the query and shows what really happened. I read from the most indented step outward and ask three questions. How did it read the table: through an index, or all of it? Are the estimated rows close to the actual rows? If it guessed 1 and got 400,000, the plan was built on a bad guess. And where did the time go? The time shown is per loop, so I multiply by the loops, unless it's a parallel plan. Then I look for waste, such as half a million rows removed by a filter, or a sort that went to disk. One warning: ANALYZE really runs the statement, so for an UPDATE or DELETE I wrap it in a transaction and roll it back."

### Level 2: working depth

**Real output:** finding one customer's 18 orders among 1.5 million, with no useful index (trimmed).

```text
Limit (actual time=17.638..18.904 rows=18 loops=1)
  ->  Gather Merge (actual time=17.637..18.902 rows=18 loops=1)
        Workers Launched: 2
        ->  Sort (actual time=16.039..16.039 rows=6 loops=3)
              Sort Key: created_at DESC
              ->  Parallel Seq Scan on orders (actual time=0.404..16.016 rows=6 loops=3)
                    Filter: (customer_id = 4711)
                    Rows Removed by Filter: 499994
                    Buffers: shared hit=24591
Execution Time: 18.915 ms
```

How to read it:

- The bottom step read the whole table. It ran in 3 loops: the main process and 2 workers.
- Each loop kept about 6 rows and threw away 499,994. That's 1.5 million rows read to return 18.
- `Buffers` counts 8 kB pages. 24,591 pages is 192 MB, the full size of this table.

**Rules for any PostgreSQL plan** (all from [PG: EXPLAIN guide](https://www.postgresql.org/docs/current/using-explain.html))

- Cost is in the planner's own units. Actual time is in milliseconds.
- Actual time and rows are averages per loop. Multiply by `loops` for the total. In a parallel plan the processes run at the same time, so the multiplied time is total work, not elapsed time.
- `Index Cond` is checked inside the index, so it usually limits what is read. `Filter` throws rows away after reading them.
- The most important thing to check is whether the estimated rows are close to the actual rows.

| You see | It suggests | Go to |
|---|---|---|
| A full scan with a large "Rows Removed by Filter" | A missing or unusable index | Topic 3 |
| Estimated and actual rows far apart, and no `LIMIT` cut the step short | Bad statistics | Topic 4 |
| A nested loop whose inner step has huge `loops` | The wrong join, often from a bad estimate | Topic 4 |
| `Sort Method: external merge  Disk` | The sort didn't fit in memory | Scenario 2 |
| A fast plan but a slow page | The time is outside the query | Topics 1, 5 and 6 |

**The same idea in other engines**

- **MySQL:** look for `type: ALL`, a high `rows`, `Using filesort` and `Using temporary` ([MySQL: EXPLAIN output](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/explain-output.html)). Since 9.5, plain `EXPLAIN` prints a tree instead, and `EXPLAIN FORMAT=TRADITIONAL` brings this table back ([MySQL 9.5.0 release notes](https://docs.oracle.com/cd/E17952_01/mysql-9.7-relnotes-en/news-9-5-0.html)).
- **MongoDB:** compare `totalDocsExamined` with `nReturned` ([MongoDB: analyze a query](https://www.mongodb.com/docs/manual/tutorial/analyze-query-plan/)). The ideal ratio of scanned to returned documents is 1 to 1 ([MongoDB: performance](https://www.mongodb.com/docs/manual/administration/performance-tuning/)).
- **Snowflake:** open the Query Profile. Compare partitions scanned with partitions total, and look for bytes spilled ([Snowflake: query profile](https://docs.snowflake.com/en/user-guide/ui-snowsight-activity)).
- **DynamoDB:** there is no plan. Check whether the code calls `Query` or `Scan`, and compare `ScannedCount` with `Count` ([DynamoDB: query results](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.Other.html)).

**Follow-up questions**

- *"When is a full scan the right choice?"* When the table is small, or when the query needs a large share of the rows.
- *"What does EXPLAIN ANALYZE leave out?"* The time to send the rows to the client ([PG: EXPLAIN guide](https://www.postgresql.org/docs/current/using-explain.html)). So a fast plan can still be a slow page.
- *"Why is the plan different in test and production?"* The planner works from the data it has. The docs warn that results from a toy-sized table don't carry over to a large one ([PG: EXPLAIN guide](https://www.postgresql.org/docs/current/using-explain.html)).

### Level 3: deep dive

- `work_mem` is 4 MB by default. It applies to each sort or hash, not to the whole query, and a hash can use twice as much by default ([PG: memory settings](https://www.postgresql.org/docs/current/runtime-config-resource.html)).
- Since version 18, `EXPLAIN ANALYZE` includes buffers without being asked ([PG: version 18 notes](https://www.postgresql.org/docs/current/release-18.html)).
- `auto_explain` logs the plans of slow statements. Its docs warn that `log_analyze` can have an "extremely negative impact" on performance, because it times every step of every statement ([PG: auto_explain](https://www.postgresql.org/docs/current/auto-explain.html)).
- MySQL's `EXPLAIN ANALYZE` runs the statement and prints a tree. `EXPLAIN FOR CONNECTION` shows the plan of a statement that is running now ([MySQL: EXPLAIN](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/explain.html)). In a plain `EXPLAIN` on InnoDB, `rows` is only an estimate ([MySQL: EXPLAIN output](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/explain-output.html)).
- Can skip: by default, reading a page in order costs 1.0 and reading one at random costs 4.0 ([PG: planner costs](https://www.postgresql.org/docs/current/runtime-config-query.html)). In the docs' example, 345 pages and 10,000 rows cost 345 + 100 = 445 ([PG: EXPLAIN guide](https://www.postgresql.org/docs/current/using-explain.html)).

### Interview questions

**Q1. A step shows an actual time of 0.4 ms and `loops=250000`. Is that a problem? (More important)**

*Spoken:* "Yes. The time is per loop, so that step took about 100 seconds in total. I'd ask why it ran 250,000 times."

*Detail:* 0.4 ms times 250,000 is 100 seconds. The usual reason is a nested loop: the outer side returned far more rows than the planner expected. Compare the outer side's estimated and actual rows, then go to topic 4.

**Q2. Is a sequential scan always bad? (More important)**

*Spoken:* "No. If the query needs most of the table, reading it in order is cheaper than jumping around through an index. It's bad when it reads a million rows to return twenty."

*Detail:* PostgreSQL also scans a one-page table in nearly every case, even if an index exists ([PG: EXPLAIN guide](https://www.postgresql.org/docs/current/using-explain.html)). The number to quote is rows read against rows returned.

**Q3. How do you check the plan of a slow DELETE without deleting anything? (Less important: no posting or guide names it, but it shows you know the main risk of this tool)**

*Spoken:* "Plain EXPLAIN first, because it doesn't run anything. If I need real numbers, I run EXPLAIN ANALYZE inside a transaction and roll it back, on a copy if I can."

*Detail:* The documentation shows the same pattern ([PG: EXPLAIN command](https://www.postgresql.org/docs/current/sql-explain.html)):

```sql
BEGIN;
EXPLAIN ANALYZE DELETE FROM orders WHERE created_at < '2026-02-01';
ROLLBACK;
```

It does the real work, and it keeps its locks until the `ROLLBACK`. So type the `ROLLBACK` straight away, and use a copy when you can.

**Q4. How does the planner calculate cost? (Can skip)**

*Spoken:* "It adds up pages read and rows processed, each with a weight. I compare costs within one plan and never read them as milliseconds."

### Common wrong answers

- "The cost is the time in milliseconds."
- "A sequential scan is always bad."
- "The top line took 19 ms by itself." A parent's numbers include its children.
- Running `EXPLAIN ANALYZE` on a production DELETE with no transaction around it.

### Worked scenario 2: the export that suddenly got slower

**The customer says:** "Our nightly export got slower last month. We didn't change the query."

1. **Scope.** Only the export is slow, and it started the night the database moved to a new server.
2. **Working or waiting?** Working. It isn't blocked, and it writes temporary files.
3. **Narrow.** The plan points at the sort. **Real output** (trimmed):

   ```text
   Sort (actual rows=1500000 loops=1)
     Sort Key: total
     Sort Method: external merge  Disk: 161496kB
   Execution Time: 567.833 ms
   ```

4. **Explain.** On the old server, the export's role had its own `work_mem` of 256 MB. The team moved the data with `pg_dump`, which doesn't copy roles ([PG: pg_dump guide](https://www.postgresql.org/docs/current/backup-dump.html)), so that setting was lost. The job now gets the default 4 MB. The sort doesn't fit in that, so it used 158 MB of disk.
5. **Fix.** Give only that job its memory back: `ALTER ROLE export_job SET work_mem = '256MB';`. In my test the sort then stayed in memory and took 374 ms instead of 568 ms.
6. **Prove and prevent.** The plan now says `quicksort  Memory`. Don't raise the setting for everyone. It applies to every sort in every session, and 100 sessions at 256 MB is about 25 GB.

**What to say:** "The setting that gave this job more memory got lost in the move, so its sort now uses disk. I'd set it again, for that job only."

## 3. Missing and unusable indexes

**Importance: More important.** Evidence: the same 13 of 25 roles. All three Percona roles name index tuning, and an engineer on MongoDB's technical services team names the indexing configuration as a possible cause of a performance case ([MongoDB: technical services work](https://www.mongodb.com/company/blog/culture/solving-complex-technical-challenges-mongodbs-technical-services-team)).

**Key terms**

- **Index**: a sorted copy of chosen columns that points back to the rows.
- **Composite index**: an index on several columns, in a set order.
- **Leading column**: the first column of a composite index.
- **Covering index**: an index that holds every column a query needs, so the table isn't read.
- **Partial index**: an index on only the rows that match a condition.
- **Selectivity**: how far a condition narrows the rows. Highly selective means it keeps few rows, which suits an index.

### Level 1: the core idea

An index helps when a query needs a small share of a big table, and the query is written so the index can be used.

**60-second answer**

> "When a query reads a whole table to return a few rows, I check three things. Is there an index on the columns in the WHERE and the JOIN? Are its columns in the right order, with the equality columns first and then the sort or range column? And is the query written so the index can be used? A function around the column, a type mismatch, or a LIKE that starts with a wildcard can all stop it. I confirm with the plan before and after. Indexes aren't free, because every insert has to update them, so I also look for ones nobody uses. On a live PostgreSQL system I build with CREATE INDEX CONCURRENTLY, so writes keep working during the build."

### Level 2: working depth

**Real output:** the query from topic 2, before and after this index. The build took 0.45 seconds on 1.5 million rows.

```sql
CREATE INDEX CONCURRENTLY orders_customer_created_idx
    ON orders (customer_id, created_at DESC);
```

| | Before | After |
|---|---|---|
| Time | 18.9 ms | 0.04 ms |
| Pages read | 24,705 | 24 |

**Why a database ignores an index**

| Cause | Example | Fix |
|---|---|---|
| A function on the column | `WHERE lower(email) = 'a@example.com'` | Index the expression: `(lower(email))` ([PG: expression indexes](https://www.postgresql.org/docs/current/indexes-expressional.html)) |
| A type mismatch in MySQL | A text column compared with a number | Quote the value ([MySQL: type conversion](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/type-conversion.html)) |
| The leading column is missing | Index on `(a, b)`, filter on `b` only | A different column order, or a second index ([MySQL: multicolumn indexes](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/multiple-column-indexes.html)) |
| A wildcard at the start | `LIKE '%smith'` | In PostgreSQL, a trigram index ([PG: pg_trgm](https://www.postgresql.org/docs/current/pgtrgm.html)) |
| A prefix search in PostgreSQL | `LIKE 'smith%'`, unless the database uses the C locale | An index with `text_pattern_ops` ([PG: operator classes](https://www.postgresql.org/docs/current/indexes-opclass.html)). MySQL can use a normal index ([MySQL: B-tree indexes](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/index-btree-hash.html)) |
| Most rows match | `status = 'done'` when 97% are done | Nothing. A full scan is cheaper |
| The planner's guess is wrong | It expects far more or fewer rows | Topic 4 |

**Column order.** Put equality columns first, then the sort column, then the range column. MongoDB calls this the ESR guideline ([MongoDB: ESR](https://www.mongodb.com/docs/manual/tutorial/equality-sort-range-guideline/)). That order lets a query with a `LIMIT` stop early, in PostgreSQL and MySQL too. If the range keeps only a few rows, put the range column before the sort column instead. An index is narrowed by the equality columns and the first range column after them ([PG: multicolumn indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html)).

**Follow-up questions**

- *"How do you add an index to a busy table?"* In PostgreSQL, plain `CREATE INDEX` blocks writes until it finishes. `CONCURRENTLY` lets writes continue but takes longer, and it can't run inside a transaction ([PG: CREATE INDEX](https://www.postgresql.org/docs/current/sql-createindex.html)). MySQL's InnoDB allows reads and writes while it adds a secondary index ([MySQL: online DDL](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-online-ddl-operations.html)).
- *"What do too many indexes cost?"* Slower writes, more disk and more memory. So each index should earn its place.

### Level 3: deep dive

- **Failed concurrent builds.** A failed `CREATE INDEX CONCURRENTLY` leaves an invalid index. Queries ignore it, but writes still have to update it ([PG: CREATE INDEX](https://www.postgresql.org/docs/current/sql-createindex.html)). I tested this with duplicate values, and the index stayed behind with `indisvalid = false`:

  ```sql
  SELECT indexrelid::regclass AS index_name FROM pg_index WHERE NOT indisvalid;
  ```

  An index that is still being built shows up here too, so check `pg_stat_progress_create_index` first. If no build is running, remove the leftover with `DROP INDEX CONCURRENTLY`, which doesn't block reads and writes ([PG: DROP INDEX](https://www.postgresql.org/docs/current/sql-dropindex.html)), and try again.

- **Stuck concurrent builds.** The build waits for older transactions that could use the index ([PG: CREATE INDEX](https://www.postgresql.org/docs/current/sql-createindex.html)). One forgotten transaction can hold it up for hours (topic 8).
- **Skip scan.** Before version 18, PostgreSQL could use an index on `(a, b)` for a filter on `b` alone only by reading the whole index. Now it can also skip through it, which pays off when `a` has few distinct values ([PG: multicolumn indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html)).
- **Index-only scans** win only if vacuum has marked a large share of the table's pages as visible to everyone ([PG: index-only scans](https://www.postgresql.org/docs/current/indexes-index-only-scans.html)). A heavily updated table gets less from a covering index.
- **MongoDB** allows 64 indexes per collection ([MongoDB: limits](https://www.mongodb.com/docs/manual/reference/limits/)).
- **Snowflake** standard tables aren't tuned with indexes like these. It skips micro-partitions using the range of values stored for each one ([Snowflake: micro-partitions](https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions)). Clustering keys are meant for tables of multiple terabytes ([Snowflake: clustering keys](https://docs.snowflake.com/en/user-guide/tables-clustering-keys)).
- **DynamoDB** local secondary indexes can only be created with the table, and they cap each partition key value at 10 GB ([DynamoDB: local indexes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LSI.html)).

### Interview questions

**Q1. A query filters by tenant, sorts by newest first and returns 50 rows. What index would you suggest? (More important)**

*Spoken:* "Tenant first, then created date. The database jumps to that tenant and reads 50 rows that are already in order, so there's nothing to sort."

*Detail:* `(tenant_id, created_at DESC)`. If the query also has `status = 'open'`, put both equality columns before the date. Then prove it with the plan, because the planner may still choose something else for a very small tenant.

**Q2. The index exists, but the database won't use it. Why? (More important)**

*Spoken:* "Either it can't or it doesn't want to. It can't if there's a function on the column or a type mismatch. If the query leaves out the leading column, the index hardly narrows the search, so the planner usually skips it. And it doesn't want to if it thinks most rows match."

*Detail:* Look at the plan. If the condition shows as `Filter` and not `Index Cond`, the index isn't limiting what gets read. Then compare estimated with actual rows to see whether the planner's belief is wrong. Sometimes another index just looks slightly cheaper on paper. Scenario 25 shows that.

**Q3. How do you decide an index is safe to drop? (Less important: Percona names index tuning, but no source mentions dropping them)**

*Spoken:* "I check that nothing has used it for a full business cycle, including month end, and that the counters have been running that long. I also check the replicas, and that it isn't enforcing a rule such as uniqueness. Then I keep its definition so I can rebuild it."

*Detail:*

```sql
SELECT s.relname, s.indexrelname, s.idx_scan,
       pg_size_pretty(pg_relation_size(s.indexrelid)) AS size
FROM pg_stat_user_indexes s
JOIN pg_index i USING (indexrelid)
WHERE s.idx_scan = 0 AND NOT i.indisunique
ORDER BY pg_relation_size(s.indexrelid) DESC
LIMIT 10;
```

A crash or a restore sets these counters back to zero ([PG: activity views](https://www.postgresql.org/docs/current/monitoring-stats.html)).

**Q4. When would you use a GIN, GiST or BRIN index? (Can skip, except for PostgreSQL vendors: Percona's PostgreSQL role lists indexing methods as a bonus)**

*Spoken:* "GIN for searching inside JSON, arrays or text. The default B-tree covers equality, ranges and sorting, so I start there."

*Detail:* PostgreSQL's documentation says which kinds of search each type supports ([PG: index types](https://www.postgresql.org/docs/current/indexes-types.html)).

### Common wrong answers

- "Index every column in the WHERE clause." One composite index in the right order usually beats three single ones.
- "More indexes always help." Every write pays for them.
- Running plain `CREATE INDEX` on a busy PostgreSQL table at noon.
- "It has an index, so that can't be the problem."

### Worked scenario 3: logins slow down after a small change

**The customer says:** "We made login ignore upper and lower case in email addresses. Now the database is struggling."

1. **Scope.** Only login is slow, and it started with that release. CPU climbs with traffic.
2. **Working or waiting?** Working, with no lock waits.
3. **Narrow.** The login lookup is now first by total time.
4. **Explain.** **Real output** (trimmed):

   ```text
   Seq Scan on customers (actual time=0.048..5.550 rows=1 loops=1)
     Filter: (lower(email) = 'user777@example.com'::text)
     Rows Removed by Filter: 99999
   ```

   There is an index on `email`, but the query now asks about `lower(email)`. The index can't answer that.
5. **Fix.** Build an index on what the query asks for:

   ```sql
   CREATE INDEX CONCURRENTLY customers_email_lower_idx ON customers (lower(email));
   ```

   Then run `ANALYZE customers;`, because a new index on an expression has no statistics until then ([PG: CREATE INDEX](https://www.postgresql.org/docs/current/sql-createindex.html)). In my test the lookup went from 5.6 ms and 924 pages to 0.02 ms and 4 pages.
6. **Prove and prevent.** At 300 logins a second, 5.6 ms each kept 1.7 CPU cores busy. That's now close to zero. Add a plan check for the login query to the release tests.

**What to say:** "The index was on the email as typed, and the new code searches the lowercase version. I added an index that matches, and logins are back to normal."

## 4. Bad statistics

**Importance: Less important.** Evidence: AWS lists stale statistics among the causes to suspect when "nothing changed" ([AWS: PostgreSQL triage](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/PostgreSQL.InitialTroubleshooting.html)). No posting names it. It usually comes up as a follow-up to topic 2.

**Key terms**

- **Statistics**: the planner's summary of a column, such as its common values, its range and how many distinct values it has.
- **Row estimate**: the planner's guess at how many rows a step returns.
- **Stale**: gathered before the data changed.
- **Correlated columns**: columns whose values go together, like city and state.
- **Skew**: a few values make up most of the rows.
- **ANALYZE**: the command that refreshes the statistics.

### Level 1: the core idea

The planner doesn't count your rows. It guesses from a sample, and a bad guess leads to a bad plan.

**60-second answer**

> "The planner picks a plan by guessing how many rows each step will return, and it guesses from a sample of the table. Three things make that guess wrong. The sample is old, usually because a big load just finished. Or the query filters on two columns that go together, like city and state, and the planner treats them as independent. Or a few values are far more common than the rest. I spot it by comparing estimated rows with actual rows in EXPLAIN ANALYZE. If they're ten times apart or more, I run ANALYZE on the table, which is quick and doesn't block reads or writes, and I look again. If the guess is still wrong, I check for correlated columns or skew. In a data pipeline, I make ANALYZE the last step of every big load."

If you have studied statistics, say so here. This is sampling error plus a wrong assumption of independence.

### Level 2: working depth

**When each engine refreshes its statistics**

| Engine | Automatic refresh | By hand |
|---|---|---|
| PostgreSQL | After about 10% of the table changes ([PG: autovacuum settings](https://www.postgresql.org/docs/current/runtime-config-vacuum.html)) | `ANALYZE table_name;` |
| MySQL (InnoDB) | After more than 10% of the rows change, in the background ([MySQL: persistent statistics](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-persistent-stats.html)) | `ANALYZE TABLE table_name;` |
| MongoDB | It tries several plans briefly and caches the winner. Since 8.3 it can fall back on cost estimates ([MongoDB: query plans](https://www.mongodb.com/docs/manual/core/query-plans/)) | Clear the plan cache, or fix the index |
| Snowflake | It stores the value range and distinct count of every micro-partition ([Snowflake: micro-partitions](https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions)) | Not something you tune |
| DynamoDB | There is no planner. You choose the access path in code | Not needed |

The 10% rule is why pipelines run into this. One load that adds 5% doesn't trigger the refresh. The planner can miss the new rows until a second or third load pushes the total past 10%.

**Correlated columns.** The planner multiplies the two probabilities, as if the columns were independent ([PG: planner statistics](https://www.postgresql.org/docs/current/planner-stats.html)). In my test, a city and state filter was estimated at 8 rows and returned 400. This fixed it, and the new estimate was 398:

```sql
CREATE STATISTICS addr_city_state (dependencies) ON city, state FROM addr;
ANALYZE addr;
```

**Follow-up questions**

- *"Is ANALYZE safe in production?"* In PostgreSQL, yes. It takes a lock that conflicts with schema changes and vacuum, but not with normal reads and writes ([PG: locks](https://www.postgresql.org/docs/current/explicit-locking.html)). MySQL's `ANALYZE TABLE` takes a read lock, so be more careful there ([MySQL: ANALYZE TABLE](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/analyze-table.html)).
- *"How far off is too far?"* Ten times is my own rule of thumb, not an official number. What matters is whether the wrong guess changed the plan.

### Level 3: deep dive

- **Partitioned tables.** Autovacuum analyzes each partition but not the parent table. Run `ANALYZE` on the parent yourself ([PG: routine vacuuming](https://www.postgresql.org/docs/current/routine-vacuuming.html)).
- **Extended statistics have a blind spot.** The `dependencies` type assumes the values belong together. For a city paired with the wrong state, my test still estimated 398 rows, and the real answer was 0. The documentation warns about this ([PG: planner statistics](https://www.postgresql.org/docs/current/planner-stats.html)).
- **More detail for one column.** The default statistics target is 100 ([PG: planner statistics](https://www.postgresql.org/docs/current/planner-stats.html)). For a skewed column, `ALTER TABLE t ALTER COLUMN c SET STATISTICS 500;` and then `ANALYZE` keeps more of the common values.
- **Prepared statements.** PostgreSQL plans the first five runs with the real values. After that it may switch to one generic plan for every value ([PG: PREPARE](https://www.postgresql.org/docs/current/sql-prepare.html)). With skewed data, that plan can be wrong for the big customer. In my test, one customer owned half the rows. The generic plan visited pages 2.5 million times and a custom plan 18,568 times. Both took about a third of a second, because everything was already in memory. I'd expect a real slowdown only when it isn't, and I haven't tested that. To check, run `SET plan_cache_mode = force_custom_plan;` in your session and compare.
- **After a restore from `pg_dump`**, run `ANALYZE` before you let users in ([PG: pg_dump guide](https://www.postgresql.org/docs/current/backup-dump.html)).
- **MySQL's sample can vary.** `ANALYZE TABLE` reads random parts of each index, so it's fast but not exact, and two runs can give different numbers. In the few cases where that isn't good enough, the manual offers `FORCE INDEX` ([MySQL: ANALYZE TABLE](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/analyze-table.html)).

### Interview questions

**Q1. The plan says `rows=1`, but the step returned 200,000 rows. What do you do? (Less important)**

*Spoken:* "The planner had bad information. I check when the table was last analyzed, run ANALYZE, and look at the plan again."

*Detail:* `pg_stat_user_tables` shows `last_autoanalyze` and `n_mod_since_analyze`. If the estimate is still wrong after `ANALYZE`, look for two correlated filters, or for a function on the column that the planner can't see through.

**Q2. ANALYZE didn't help, and the query filters on city and state. What next? (Less important)**

*Spoken:* "Those two columns go together, but the planner treats them as independent, so it guesses far too low. I'd create extended statistics on the pair."

*Detail:* In the documentation's own example, the pair Washington, DC makes up 0.35% of the sample. Treating the columns as independent predicts 0.0027%, which is more than 100 times too low ([PG: planner statistics](https://www.postgresql.org/docs/current/planner-stats.html)).

**Q3. How does PostgreSQL store its statistics? (Can skip)**

*Spoken:* "In a system catalog, with a readable view called `pg_stats`. I'd look there for the common values of one column."

### Common wrong answers

- "The planner counts the rows first."
- "Rebuild the index." In PostgreSQL, that doesn't refresh the column statistics. `ANALYZE` does.
- "Turn off nested loops for the whole server." That's fine as a quick test in one session. As a fix, it punishes every query that needs one.
- Changing the query before checking whether the statistics are fresh.

### Worked scenario 4: slow only for today

**The customer says:** "Our regional report is fine for any past day. For today's date it takes much longer, and the server's CPU jumps."

1. **Scope.** One report, one date. The nightly load finished an hour ago and added 200,000 rows to a table of 4 million.
2. **Working or waiting?** Working. There are no locks.
3. **Narrow.** Compare the plan for yesterday with the plan for today.
4. **Explain.** **Real output** for today (trimmed):

   ```text
   Nested Loop (cost=0.85..16.88 rows=1 width=13) (actual time=0.008..125.874 rows=200000 loops=1)
     Buffers: shared hit=801434
     ->  Index Scan using events_load_date_idx on events e (rows=1) (actual rows=200000 loops=1)
     ->  Index Scan using devices_pkey on devices d (rows=1) (actual rows=1 loops=200000)
   Execution Time: 157.350 ms
   ```

   The planner expected 1 row for today and got 200,000. It has never seen this date, because the load added 5% and the automatic refresh waits for about 10%. So it chose a plan that does 200,000 separate lookups.
5. **Fix.** `ANALYZE events;`. It took 0.05 seconds in my test.
6. **Prove and prevent.** The estimate became 193,760, and the plan switched to a hash join. Time fell from 157 ms to 22 ms, and page visits fell from 801,434 to 2,561. Those pages were all in memory, so the cost was CPU, not disk. Add `ANALYZE` as the last step of the load.

**What to say:** "The database hadn't noticed last night's load yet, so it planned for one row and got 200,000. I refreshed its statistics, and that should be part of the load from now on."

## 5. N+1 queries

**Importance: Less important.** Evidence: GitLab's support workflow lists "N+1-like behavior" as a symptom to look for ([GitLab: database workflow](https://handbook.gitlab.com/handbook/support/workflows/investigate_db_perf_issues/)). No posting names it, and one (PlanetScale) names ORMs. Learn it anyway if you write Python, because you can explain both the symptom and the code.

**Key terms**

- **ORM**: a library that turns objects in code into SQL, such as SQLAlchemy or Django's ORM.
- **N+1**: one query for a list, then one more query for each of its N items.
- **Lazy loading**: related rows are fetched when the code first touches them.
- **Eager loading**: related rows are fetched up front.
- **Round trip**: one request to the database and its reply.

### Level 1: the core idea

Each query is fast. There are just far too many of them.

**60-second answer**

> "N+1 means the app runs one query to get a list, then one more for every item in it. Each query is fast, so nothing shows up in the slow query log. The page is slow because it waits for hundreds of round trips. I spot it in a request trace, or in pg_stat_statements as a cheap query with a huge number of calls. The fix is in the application: load the related rows together, either with a join or with one second query that uses IN. In SQLAlchemy that's selectinload. In Django it's select_related or prefetch_related. An index won't fix it, because each query is already fast. To keep it from coming back, I'd add a test that counts the queries a page makes."

### Level 2: working depth

**Real output:** 500 parent rows with 5,000 child rows, using SQLAlchemy on the same machine as the database.

| Loading style | Queries | Time |
|---|---|---|
| Lazy (the default) | 501 | 47 ms |
| `selectinload` | 2 | 11 ms |
| `joinedload` | 1 | 12 ms |

Each time is the median of 20 runs. The two eager styles took about the same time here, so choose between them by how many rows they send.

`pg_stat_statements` showed the child query with 500 calls and a mean of 0.004 ms. That's the fingerprint: tiny time, huge count.

Now add a network. At 2 ms per round trip, 501 queries wait at least a full second, however fast the database is.

**The fix in code**

```python
# 41 queries for 40 projects
projects = session.scalars(select(Project)).all()
for p in projects:
    print(p.name, len(p.tasks))      # each p.tasks runs a query

# 2 queries
projects = session.scalars(
    select(Project).options(selectinload(Project.tasks))
).all()
```

**The same mistake elsewhere**

- **Django:** use `select_related` for a single related object and `prefetch_related` for a collection ([Django: querysets](https://docs.djangoproject.com/en/stable/ref/models/querysets/)).
- **DynamoDB:** calling `GetItem` in a loop. `BatchGetItem` takes up to 100 items per call ([DynamoDB: BatchGetItem](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchGetItem.html)).
- **MongoDB:** calling `findOne` in a loop. Use one `find` with `$in` ([MongoDB: $in](https://www.mongodb.com/docs/manual/reference/operator/query/in/)).
- **LLM apps:** fetching each retrieved chunk by ID, one at a time. Fetch the whole list in one query.

**Follow-up questions**

- *"A join or a second query?"* A join repeats the parent's columns on every child row. Joining two collections multiplies the rows: 10 posts and 10 contributors come back as 100 rows ([Microsoft: joining collections](https://learn.microsoft.com/en-us/ef/core/querying/single-split-queries)). For collections, I start with the second query.
- *"The customer can't change the code today. What can they do?"* Show fewer items per page, cache the result, or run the app closer to the database. These reduce the harm. They don't fix it.

### Level 3: deep dive

- SQLAlchemy's `selectinload` sends up to 500 parent keys per query ([SQLAlchemy: loading](https://docs.sqlalchemy.org/en/21/orm/queryguide/relationships.html)). So 5,000 parents take 11 queries, not 2.
- SQLAlchemy's `raiseload` raises an error when code tries to load lazily ([SQLAlchemy: loading](https://docs.sqlalchemy.org/en/21/orm/queryguide/relationships.html)). Turn it on in tests to catch new cases.
- Django 6.1 can fetch a missing field for the whole result set at once, with a fetch mode called `FETCH_PEERS` ([Django: query optimization](https://docs.djangoproject.com/en/stable/topics/db/optimization/)).
- Sentry flags an N+1 when the repeated queries add up to more than 50 ms, and usually at least five of them are involved ([Sentry: N+1](https://docs.sentry.io/product/issues/issue-details/performance-issues/n-one-queries/)).

### Interview questions

**Q1. A page runs 800 queries at 1 ms each, and the slow query log is empty. What's wrong? (Less important)**

*Spoken:* "It looks like N+1. No single query is slow, but 800 of them one after another is almost a second, before any network time."

*Detail:* Confirm it with a request trace, or sort `pg_stat_statements` by `calls`. The query will usually have `WHERE something_id = $1`. Then find the loop in the code that touches the related object.

**Q2. Would an index help? (Less important)**

*Spoken:* "Only if each query is slow by itself. If each one already takes a millisecond, the problem is how many there are."

*Detail:* Check one thing first. If the foreign key has no index, each of those 800 queries scans the child table, and then you have both problems. PostgreSQL doesn't create that index for you ([PG: foreign keys](https://www.postgresql.org/docs/current/ddl-constraints.html)).

**Q3. How would you keep it from coming back? (Less important)**

*Spoken:* "A test that loads the page with 5 items and again with 50, and fails if the number of queries grows."

*Detail:* Comparing two sizes is sturdier than a fixed limit. A page can add one query for a good reason without breaking the test.

**Q4. Can you name every loading strategy in your ORM? (Can skip)**

*Spoken:* "I know the two I use, which are a join and a second query with IN. I look up the others."

### Common wrong answers

- "The slow query log is empty, so it isn't the database."
- "Add an index" or "add a read replica".
- "Put everything in one giant join." Two collections in one join multiply each other's rows.
- Caching the page and closing the case.

### Worked scenario 5: slow for big customers only

**The customer says:** "Our project page takes three seconds for our largest account. Everyone else says it's quick."

1. **Scope.** The time grows with the number of projects in the account. The largest has 1,200.
2. **Working or waiting?** The database is nearly idle. Every query it gets is tiny.
3. **Narrow.** In `pg_stat_statements`, `SELECT ... FROM tasks WHERE project_id = $1` averages 0.1 ms and has millions of calls.
4. **Explain.** One page load runs 1 query for the projects and 1,200 for their tasks. The app and the database are in different zones, 2.4 ms apart. 1,200 round trips take 2.9 seconds.
5. **Fix.** Load the tasks with `selectinload`. That's 1 query for the projects and 3 for the tasks, because it sends 500 keys at a time.
6. **Prove and prevent.** Four round trips take about 10 ms. Show the trace before and after, and add the query-count test.

**What to say:** "The database answers each question in a tenth of a millisecond. The page asks it 1,201 questions, one at a time. We'll ask four instead."

## 6. Lock waits and blocking

**Importance: More important.** This tag is my judgment, and the evidence is mixed. None of the 25 roles names locks. But GitLab's support workflow lists "Lock contention, blocked queries" as a symptom ([GitLab: database workflow](https://handbook.gitlab.com/handbook/support/workflows/investigate_db_perf_issues/)), and AWS's triage starts with idle transactions and long-running queries ([AWS: PostgreSQL triage](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/PostgreSQL.InitialTroubleshooting.html)). It's also half of "working or waiting", which every slow case needs.

**Key terms**

- **Lock**: a claim on a row or a table that makes others wait.
- **Blocker**: the session that holds the lock.
- **Idle in transaction**: a session that opened a transaction and is now doing nothing.
- **DDL**: a statement that changes the structure of tables, such as `ALTER TABLE`.
- **ACCESS EXCLUSIVE**: PostgreSQL's strongest table lock. It's the only one that blocks a plain `SELECT` ([PG: locks](https://www.postgresql.org/docs/current/explicit-locking.html)).

### Level 1: the core idea

When queries hang and the CPU is quiet, someone is usually holding a lock. Find the first session in the chain.

**60-second answer**

> "If queries hang while the CPU is low, I suspect a lock. In PostgreSQL I look at pg_stat_activity with pg_blocking_pids, which shows who is waiting for whom. I follow the chain to the session that isn't waiting for anyone. Often it's idle in transaction, meaning a script changed some rows and never committed. Ending that session frees everyone behind it, but it also rolls back its unfinished work, so I check whose it is first. The nastiest case is a schema change. An ALTER TABLE waits behind one old query, and every new query then waits behind the ALTER, so the whole site freezes. To prevent all this, I'd keep transactions short, set a timeout for idle ones, and give migrations a lock timeout so they give up instead of queueing."

### Level 2: working depth

**What blocks what in PostgreSQL**

- Reads don't block writes, and writes don't block reads ([PG: concurrency](https://www.postgresql.org/docs/current/mvcc-intro.html)).
- Two transactions that change the same row do block. The second waits until the first one ends ([PG: locks](https://www.postgresql.org/docs/current/explicit-locking.html)).
- Locks are held until the transaction ends, not until the statement ends ([PG: locks](https://www.postgresql.org/docs/current/explicit-locking.html)).

**Real output:** a report, a migration and a web request, seen with the session query from topic 1.

```text
 app         | state               | wait          | blocked_by  | query
 report_job  | idle in transaction | Client        | {}          | select count(*) from orders
 migration   | active              | Lock:relation | {report_job}| alter table orders add column note text
 web_request | active              | Lock:relation | {migration} | select status from orders where id=1
```

(I replaced process numbers with names.) The web request only reads one row. It waits because the migration is ahead of it in the queue.

**Ending a session**

| Command | What it does | Use it when |
|---|---|---|
| `SELECT pg_cancel_backend(pid);` | Cancels the running statement ([PG: admin functions](https://www.postgresql.org/docs/current/functions-admin.html)) | The blocker is running a query |
| `SELECT pg_terminate_backend(pid);` | Ends the session and rolls back its open work ([PG: admin functions](https://www.postgresql.org/docs/current/functions-admin.html)) | The blocker is idle in transaction |

A cancel does nothing to an idle transaction, because no statement is running. I tested it: the function returned true and the session stayed.

**The same problem in other engines**

| Engine | What you see | Where to look |
|---|---|---|
| MySQL | Row waits fail after 50 seconds with error 1205 ([MySQL: InnoDB settings](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-parameters.html)) | `sys.innodb_lock_waits` ([MySQL: lock waits view](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/sys-innodb-lock-waits.html)) |
| MySQL, schema change | `Waiting for table metadata lock` ([MySQL: thread states](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/general-thread-states.html)) | `performance_schema.metadata_locks` ([MySQL: metadata locks](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/metadata-locking.html)) |
| MongoDB | Outside a transaction, write conflicts are retried for you ([MongoDB: concurrency](https://www.mongodb.com/docs/manual/faq/concurrency/)), and a write to a document that an open transaction has changed waits until that transaction ends. Inside a transaction, a write conflict aborts it, and a lock wait gives up after 5 ms ([MongoDB: transaction limits](https://www.mongodb.com/docs/manual/core/transactions-production-consideration/)) | `db.currentOp()`: `waitingForLock` for lock waits, `writeConflicts` for clashes on one document ([MongoDB: currentOp fields](https://www.mongodb.com/docs/manual/reference/command/currentop/)) |
| Snowflake | `UPDATE`, `DELETE` and `MERGE` on one table wait for each other. The limit is 12 hours by default ([Snowflake: transactions](https://docs.snowflake.com/en/sql-reference/transactions)) | `SHOW LOCKS IN ACCOUNT` ([Snowflake: SHOW LOCKS](https://docs.snowflake.com/en/sql-reference/sql/show-locks)), `LOCK_WAIT_HISTORY` ([Snowflake: lock history](https://docs.snowflake.com/en/sql-reference/account-usage/lock_wait_history)) |
| DynamoDB | No waiting. A conflicting transaction fails ([DynamoDB: transactions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html)) | The cancellation reasons in the error |

**Follow-up questions**

- *"How do you add a column without freezing the site?"* Set `lock_timeout` to about 2 seconds and retry later if it fails. In my test, the migration gave up after 2.0 seconds and the queue behind it cleared.
- *"The blocker is a long report, not an idle session. What then?"* Ask whether the report can be cancelled. It's a business choice between the report and everyone waiting for it.

### Level 3: deep dive

- **Waiting in line counts as blocking.** `pg_blocking_pids` also lists sessions that are only ahead in the queue. The documentation calls this a soft block ([PG: session functions](https://www.postgresql.org/docs/current/functions-info.html)).
- **Row locks are mostly invisible in `pg_locks`.** They are stored on disk with the row. A session waiting for one shows up as waiting for the other transaction's ID ([PG: pg_locks](https://www.postgresql.org/docs/current/view-pg-locks.html)).
- **Adding constraints.** Add a foreign key or check with `NOT VALID`, then run `VALIDATE CONSTRAINT`. The long check then runs under a weaker lock ([PG: ALTER TABLE](https://www.postgresql.org/docs/current/sql-altertable.html)).
- **Job queues.** `FOR UPDATE SKIP LOCKED` lets several workers take different rows from one queue table without waiting for each other. The documentation says it can be used for queue-like tables. It also warns that it gives an inconsistent view of the data, so it isn't for general use ([PG: SELECT](https://www.postgresql.org/docs/current/sql-select.html)).
- **Logging.** From version 19, PostgreSQL logs lock waits longer than `deadlock_timeout`, one second, by default ([PG: logging settings](https://www.postgresql.org/docs/current/runtime-config-logging.html)). On older versions, turn on `log_lock_waits`.
- **MySQL's metadata lock wait** lasts up to 31,536,000 seconds by default, which is one year ([MySQL: server variables](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/server-system-variables.html)).

### Interview questions

**Q1. Saving hangs forever, but reading works, and CPU is low. What is it? (More important)**

*Spoken:* "It sounds like a lock that stops writes but not reads. Usually someone changed the same rows and hasn't committed. I'd find the blocker and see what it's doing."

*Detail:* Run the session query and look for `Lock` waits. Follow `blocked_by` to the session with an empty list. Check its state, its transaction age and its application name, then find its owner. A plain `CREATE INDEX` looks the same from outside, because it blocks every write to the table but no reads.

**Q2. The blocker has been idle in transaction for 40 minutes, from someone's laptop. Do you kill it? (More important)**

*Spoken:* "I'd try to reach the owner first, for a minute or two. If the site is down, I ask whoever owns the incident, then end that one session and tell the owner what was rolled back."

*Detail:* Give the numbers that make the decision easy: how many sessions wait behind it, how long it has been idle, and what it last ran. Killing the waiting sessions usually doesn't help, because they're the victims and new ones will pile up. The exception is a waiter that blocks others, such as a queued `ALTER TABLE`. Cancelling that one clears the queue behind it.

**Q3. A migration took 10 ms in staging and froze production for four minutes. Why? (More important)**

*Spoken:* "The change itself was fast. It waited four minutes for its lock behind a long query, and everything else waited behind it."

*Detail:* Staging had no long-running query. The fix is a `lock_timeout` on migrations, a check for long transactions before they start, and a retry.

**Q4. Can you list all eight table lock modes? (Can skip)**

*Spoken:* "No. I know that ACCESS EXCLUSIVE blocks even reads, and that most ALTER TABLE forms take it. I look up the rest."

### Common wrong answers

- "A long SELECT is blocking the updates." In PostgreSQL, a plain read doesn't block row changes.
- "Kill every session that is waiting."
- "Restart the database." It clears the lock and the evidence, and drops every other user.
- "It's only adding a column, so it's safe at any time."

### Worked scenario 6: the migration that froze the site

**The customer says:** "The whole site stopped at 11:02. We only added a column. CPU is at 3%."

1. **Scope.** Every page that touches `orders` hangs. The deploy ran at 11:02.
2. **Working or waiting?** Waiting. 140 sessions show `Lock:relation`.
3. **Narrow.** 139 of them are blocked by the migration. The migration is blocked by one session, `report_job`.
4. **Explain.** `report_job` opened a transaction at 10:20, ran a count, and has been idle since. `ALTER TABLE` needs the strongest lock, so it waits for that transaction. Every new query on `orders` queues behind the `ALTER`.
5. **Fix.** Cancel the migration first. It can be rerun, and the site comes back at once. Then deal with the report's session.
6. **Prove and prevent.** Lock waits drop to zero. Run migrations with `SET lock_timeout = '2s'`, and set `idle_in_transaction_session_timeout` for the reporting user.

**What to say:** "Adding the column was fast. It was stuck in line behind a report that never closed its transaction, and the site was stuck behind it. I cancelled the migration, so you're back up. We can rerun it safely tonight."

## 7. Deadlocks

**Importance: Less important.** Evidence: deadlocks are the first topic on GitLab Support's PostgreSQL page ([GitLab: PostgreSQL support page](https://docs.gitlab.com/administration/troubleshooting/postgresql/)). One AWS analytics posting, in Australia, lists deadlocks under preferred qualifications ([AWS: Australia analytics role](https://www.amazon.jobs/en/jobs/10632666/cloud-support-engineer-analytics)). None of the 25 specialist roles names them.

**Key terms**

- **Deadlock**: two transactions each hold something the other one needs, so neither can finish.
- **Victim**: the transaction the database cancels to break the deadlock.
- **Lock order**: the order in which code locks its rows.
- **Retry**: running the whole failed transaction again.

### Level 1: the core idea

A deadlock isn't a hang. The database notices, cancels one side, and lets the other finish.

**60-second answer**

> "A deadlock is two transactions that each hold a lock the other one needs. Neither can move, so the database cancels one and the other carries on. In PostgreSQL that takes about a second. So users see an error, not a freeze. There are two fixes. Right away, the app should catch that error and retry the whole transaction, not just the last statement. For the long term, all the code should lock rows in the same order, for example always sorted by ID. Short transactions help too. A deadlock now and then in a busy system is normal, as long as the app retries. If they're frequent, I use the error details to find the two pieces of code that take the same rows in a different order."

### Level 2: working depth

**Real output:** two pipeline workers updating the same two users in opposite order.

```text
worker_a -> deadlock detected
  DETAIL:  Process 18299 waits for ShareLock on transaction 861; blocked by process 18300.
           Process 18300 waits for ShareLock on transaction 860; blocked by process 18299.
  CONTEXT: while inserting index tuple (0,102) in relation "user_features"
worker_b -> committed
```

When both workers sorted their rows by `user_id` first, both committed. The second one simply waited its turn.

**Deadlock or lock wait?**

| | Lock wait | Deadlock |
|---|---|---|
| What's happening | One waits for the other | Each waits for the other |
| How it ends | When the blocker finishes, or a timeout fires | The database cancels one side |
| PostgreSQL error | `55P03`, if `lock_timeout` is set | `40P01` |
| MySQL error | `1205` | `1213` |
| First fix | Find and end the blocker | Retry, then fix the lock order |

The codes come from ([PG: error codes](https://www.postgresql.org/docs/current/errcodes-appendix.html)) and ([MySQL: error list](https://docs.oracle.com/cd/E17952_01/mysql-errors-8.4-en/server-error-reference.html)).

**What each engine does**

- **PostgreSQL** checks after a one-second wait ([PG: lock settings](https://www.postgresql.org/docs/current/runtime-config-locks.html)). You can't predict which side it cancels ([PG: locks](https://www.postgresql.org/docs/current/explicit-locking.html)).
- **MySQL** detects it by itself, rolls back the whole transaction, and tries to pick a small one ([MySQL: deadlock detection](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-deadlock-detection.html)). `SHOW ENGINE INNODB STATUS` shows only the latest deadlock. Turn on `innodb_print_all_deadlocks` to log every one ([MySQL: handling deadlocks](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-deadlocks-handling.html)).
- **Snowflake** can't deadlock between single autocommit statements on standard tables. Inside longer transactions, it rolls back the victim's statement but leaves the transaction open, so the code must commit or roll back ([Snowflake: transactions](https://docs.snowflake.com/en/sql-reference/transactions)).
- **MongoDB** returns a `TransientTransactionError`, and the driver's helper retries the whole transaction ([MongoDB: transactions in apps](https://www.mongodb.com/docs/manual/core/transactions-in-applications/)).
- **DynamoDB** cancels the transaction with `TransactionCanceledException`. The AWS SDKs don't retry that one for you ([DynamoDB: transactions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html)).

**A retry helper that works.** I tested this on a real conflict:

```python
RETRY = {"40001", "40P01"}   # serialization failure, deadlock

def run_with_retry(work, attempts=4):
    for attempt in range(attempts):
        try:
            with psycopg.connect(DSN) as conn:
                return work(conn)          # the whole transaction
        except psycopg.Error as e:
            if e.sqlstate not in RETRY or attempt == attempts - 1:
                raise
            time.sleep(random.uniform(0, 0.1 * 2 ** attempt))
```

**Follow-up question**

- *"How can an index reduce deadlocks?"* In MySQL, an `UPDATE` that can't use an index locks every row it scans ([MySQL: locks by statement](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-locks-set.html)). With a good index it locks fewer rows, so it collides less.

### Level 3: deep dive

- PostgreSQL waits one second before checking because the check is expensive and it expects deadlocks to be rare ([PG: lock settings](https://www.postgresql.org/docs/current/runtime-config-locks.html)).
- In MySQL's default isolation level, InnoDB also locks the gaps between index entries to stop inserts ([MySQL: isolation levels](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-transaction-isolation-levels.html)). So two transactions can deadlock on inserts without ever touching the same row.
- PostgreSQL's documentation says retrying after a deadlock is advisable, and that you must redo the whole transaction, including the logic that decided what to write ([PG: retrying](https://www.postgresql.org/docs/current/mvcc-serialization-failure-handling.html)).
- Foreign keys add hidden locks. In my PostgreSQL test, inserting a child row stopped others from deleting the parent row or changing its key. MySQL also locks the parent rows it checks ([MySQL: locks by statement](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-locks-set.html)). So code that "only inserts" can still take part in a deadlock.

### Interview questions

**Q1. The log shows "deadlock detected" three times a day. Is it an emergency? (Less important)**

*Spoken:* "Probably not. One side finished and the other got an error. I'd check that the app retries, so nobody lost work, and then see whether it's always the same two statements."

*Detail:* Ask for the full log entry. On the server, it names both statements. Then compare the order in which the two code paths touch rows.

**Q2. Two workers upsert the same batch of users and sometimes deadlock. What's the fix? (Less important)**

*Spoken:* "Sort the rows by key before writing. Then both workers lock them in the same order."

*Detail:* Better still, split the work by key so that two workers never touch the same user. Smaller batches also help, because each holds its locks for less time. Keep the retry either way.

**Q3. What's the difference between a deadlock and a lock wait timeout in MySQL? (Less important)**

*Spoken:* "In a deadlock, MySQL rolls back the whole transaction. In a lock wait timeout, it only undoes the last statement, so the transaction is still open and half done."

*Detail:* That's the default. The setting `innodb_rollback_on_timeout` changes it ([MySQL: InnoDB errors](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-error-handling.html)). Code that catches error 1205 and then commits can save half an order. Scenario 23 shows it.

**Q4. Can you read the lock mode codes in InnoDB's deadlock report? (Can skip, except for MySQL vendors)**

*Spoken:* "I'd find the two statements and the index each one was using. I look up the codes."

### Common wrong answers

- "The database is frozen until someone restarts it."
- "Raise the lock timeout." The deadlock is found without it.
- "Retry the last statement." In PostgreSQL the whole transaction has failed, so all of it must run again.
- "Lock the whole table." It works, and it makes every worker wait for every other one.

### Worked scenario 7: the pipeline that fails once a week

**The customer says:** "Our feature pipeline fails about once a week with a deadlock. When we rerun it, it works."

1. **Scope.** It started when they went from one worker to four. Only the upsert step fails.
2. **Working or waiting?** By the time anyone looks, it's over. The evidence is in the log.
3. **Narrow.** The log names two processes, both running the same `INSERT ... ON CONFLICT DO UPDATE` on `user_features`.
4. **Explain.** Active users appear in more than one worker's batch. Each worker writes its rows in the order they arrived. So worker A locks user 101 and then wants 102, while worker B holds 102 and wants 101.
5. **Fix.** Sort each batch by `user_id` before writing, and retry on `40P01`.
6. **Prove and prevent.** Run the four workers on a copy with overlapping batches until you're satisfied. Then watch the `deadlocks` counter in `pg_stat_database`.

**What to say:** "Four workers sometimes grab the same users in a different order and block each other. Sorting the batch fixes that. The retry covers anything we missed."

## 8. Long transactions, vacuum and bloat

**Importance: Less important.** Move it up if the job is at a PostgreSQL company. Evidence: Supabase's Database Support Engineer posting names autovacuum, WAL growth, long-running transactions and table bloat ([Supabase: database role](https://jobs.ashbyhq.com/supabase/f18b1173-51c3-4ff6-bcda-89f8111931f4)). It's the only one of the 25 that does. AWS puts bloat and autovacuum right after sessions in its triage ([AWS: PostgreSQL triage](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/PostgreSQL.InitialTroubleshooting.html)).

**Key terms**

- **MVCC**: keeping several versions of a row, so that readers and writers don't block each other.
- **Dead row**: an old version left behind by an update or a delete. Vacuum can remove it once no open transaction could still see it.
- **Vacuum**: the PostgreSQL job that makes the space of dead rows reusable.
- **Autovacuum**: the background process that runs vacuum and analyze for you.
- **Bloat**: a table or index much larger than its live data.
- **Undo log**: where MySQL's InnoDB keeps old row versions.

### Level 1: the core idea

PostgreSQL keeps old row versions until no open transaction could need them ([PG: routine vacuuming](https://www.postgresql.org/docs/current/routine-vacuuming.html)). One forgotten transaction can stop the cleanup for the whole database.

**60-second answer**

> "When PostgreSQL updates a row, it writes a new version and leaves the old one, because another transaction may still need it. Vacuum cleans up the old versions later. But it can only remove a version when no open transaction could still see it. So one transaction left open for hours, say in a notebook, can stop the cleanup in every table of that database. Tables grow, queries read more pages, and everything slows down, even though the amount of real data is the same. I check for old transactions first. Then I look for tables with many dead rows and see when autovacuum last ran. The fix is to end the old transaction and let vacuum catch up. After that, I set a timeout, so an idle transaction can't sit there all weekend again."

### Level 2: working depth

**Find what is holding back the cleanup**

```sql
SELECT pid, datname, application_name, state,
       greatest(age(backend_xid), age(backend_xmin)) AS xid_age,
       now() - xact_start AS transaction_age,
       left(query, 60) AS query
FROM pg_stat_activity
WHERE (backend_xid IS NOT NULL OR backend_xmin IS NOT NULL)
  AND pid <> pg_backend_pid()
ORDER BY xid_age DESC;
```

Check both columns. `backend_xmin` is set while a session holds a snapshot, and `backend_xid` is set once it has written something. In my test, a query on `backend_xmin` alone missed the session that was causing the problem. Check `datname` too. An ordinary session in another database doesn't hold back the tables in this one.

**Find the tables that need it**

```sql
SELECT relname, n_live_tup, n_dead_tup, last_autovacuum, last_autoanalyze
FROM pg_stat_user_tables
ORDER BY n_dead_tup DESC
LIMIT 10;
```

**What plain vacuum does and doesn't do.** It marks the space as reusable. It usually doesn't give it back to the operating system. `VACUUM FULL` does, but it rewrites the table, blocks all use of it, and needs room for the new copy ([PG: routine vacuuming](https://www.postgresql.org/docs/current/routine-vacuuming.html)).

**When autovacuum starts.** By default, when dead rows pass 50 plus 20% of the table ([PG: autovacuum settings](https://www.postgresql.org/docs/current/runtime-config-vacuum.html)). On a table with 100 million rows, that's 20 million dead rows. From version 18 on, 100 million dead rows are always enough to start it, however big the table is. Many new rows start it too, even if none are dead: by default 1,000 plus up to 20% of the table ([PG: routine vacuuming](https://www.postgresql.org/docs/current/routine-vacuuming.html), [PG: autovacuum settings](https://www.postgresql.org/docs/current/runtime-config-vacuum.html)). For a big, busy table, lower the share:

```sql
ALTER TABLE events SET (autovacuum_vacuum_scale_factor = 0.02);
```

**The same problem in other engines**

- **MySQL:** a long transaction makes InnoDB keep old versions in the undo log ([MySQL: purge](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-purge-configuration.html)). Watch the history list length in `SHOW ENGINE INNODB STATUS`.
- **MongoDB:** ends transactions after 60 seconds by default ([MongoDB: transaction limits](https://www.mongodb.com/docs/manual/core/transactions-production-consideration/)).
- **Snowflake:** has no vacuum job for you to tune. Old versions are kept for Time Travel and Fail-safe, and you pay for that storage ([Snowflake: storage costs](https://docs.snowflake.com/en/user-guide/data-cdp-storage-costs)).

**Follow-up questions**

- *"Vacuum just ran, so why is the table still huge?"* Vacuum made the space reusable but didn't shrink the file. The table will fill that space before it grows again.
- *"What else can hold cleanup back?"* An abandoned replication slot, or a prepared transaction that was never finished ([PG: routine vacuuming](https://www.postgresql.org/docs/current/routine-vacuuming.html)). So can a replica with `hot_standby_feedback` on ([PG: hot standby](https://www.postgresql.org/docs/current/hot-standby.html)).

### Level 3: deep dive

- **Not every idle transaction blocks cleanup.** In my test, an idle Read Committed transaction that had only read data held nothing back. An idle Repeatable Read transaction did, and so did one that had written a row. All three still keep their table locks, so any of them can block a schema change.
- **PostgreSQL 19 adds `REPACK`.** With the `CONCURRENTLY` option, reads and writes keep working while it rebuilds the table ([PG: version 19 notes](https://www.postgresql.org/docs/current/release-19.html)). It still takes a short exclusive lock at the end, and the table needs a primary key or a replica identity index ([PG: REPACK](https://www.postgresql.org/docs/current/sql-repack.html)). On older versions, the `pg_repack` extension does a similar job ([pg_repack: project page](https://reorg.github.io/pg_repack/)).
- **Transaction ID wraparound.** Transaction numbers are reused, and vacuum has to retire the old ones first. PostgreSQL 19 warns when 100 million are left, and versions 14 to 18 warn at 40 million ([PG: version 18 vacuuming](https://www.postgresql.org/docs/18/routine-vacuuming.html)). When fewer than 3 million are left, it stops giving out new numbers, so writes fail but reads still work ([PG: routine vacuuming](https://www.postgresql.org/docs/current/routine-vacuuming.html)). To check:

  ```sql
  SELECT datname, age(datfrozenxid) FROM pg_database ORDER BY 2 DESC;
  ```

- **Autovacuum has 3 workers by default** and checks each database about once a minute ([PG: autovacuum settings](https://www.postgresql.org/docs/current/runtime-config-vacuum.html)). A few huge tables can keep all three busy while small ones wait.

### Interview questions

**Q1. A table has 2 million small rows but takes 80 GB. What happened? (Less important)**

*Spoken:* "It's probably bloat. Something updated or deleted a lot of rows while cleanup couldn't keep up. I'd look for old transactions and check when autovacuum last ran on it."

*Detail:* Check the size of the indexes and of the table separately, because indexes bloat too. Rule out large text or JSON columns, which PostgreSQL may store in a separate file ([PG: disk usage](https://www.postgresql.org/docs/current/diskusage.html)).

**Q2. Autovacuum runs every few minutes, but dead rows keep growing. Why? (Less important)**

*Spoken:* "It runs, but it isn't allowed to remove them, because something old might still need them."

*Detail:* `VACUUM (VERBOSE)` says it directly. In my test it reported "300000 are dead but not yet removable". Use the first query above to find the session, and check the replication slots.

**Q3. How do you get the disk space back? (Less important)**

*Spoken:* "First I ask whether we need it back. If the table will grow into it, plain vacuum is enough. If not, I plan a rebuild, because the simple way locks the table."

*Detail:* Options are `VACUUM FULL` in a maintenance window, the `pg_repack` extension on version 18 and older, `REPACK (CONCURRENTLY)` on version 19, or moving the data to a new table. All of them need free disk space for a second copy while they run.

**Q4. How does the wraparound arithmetic work? (Can skip)**

*Spoken:* "I know the symptom and the fix. If the warnings appear, I first clear whatever holds vacuum back, such as an old transaction or a dead replication slot. Then I vacuum the oldest tables. I don't need the arithmetic."

### Common wrong answers

- "Turn off autovacuum, it's slowing us down." It makes everything worse later.
- "Run VACUUM FULL now", on a live table, in the middle of the day.
- "Idle connections cause bloat." Idle connections don't. Idle transactions can.
- "The table is big because we have a lot of data", without comparing live rows and size.

### Worked scenario 8: the notebook left open over the weekend

**The customer says:** "The database has got slower every day since Friday, and it's growing. Our traffic hasn't changed."

1. **Scope.** All the busy tables are affected. Nothing was deployed.
2. **Working or waiting?** Working, but each query reads more pages than it did last week.
3. **Narrow.** `n_dead_tup` is several times `n_live_tup` on the busiest tables, although `last_autovacuum` was minutes ago.
4. **Explain.** A session named `notebook` has been idle in transaction since Friday at 17:40. It ran one update and never committed. **Real output** from a small version of this, with 100,000 rows updated three times:

   ```text
   tuples: 0 removed, 400000 remain, 300000 are dead but not yet removable
   ```

   The table had grown from 14 MB to 54 MB.
5. **Fix.** Contact the owner, then end the session. The next vacuum removed all 300,000 dead rows.
6. **Prove and prevent.** Dead rows drop. The file stays at 54 MB in my test, because plain vacuum doesn't shrink it, but the space is reused. `VACUUM FULL` brought it down to 13 MB. For people's own logins, set `idle_in_transaction_session_timeout` to a few minutes.

**What to say:** "A notebook left a transaction open on Friday. While it was open, PostgreSQL couldn't clean up anywhere in that database. It's closed now, and we've set a limit so that can't last more than a few minutes."

## 9. Isolation levels

**Importance: Less important.** Evidence: Percona's application form for its MongoDB role touches read concern, which is MongoDB's version of this topic ([Percona: MongoDB role](https://jobs.ashbyhq.com/percona/412f18cf-9329-4b74-89fa-7fae7aee022f)). Weak evidence: one AWS database-support candidate reports questions on isolation levels, and I saw only a search summary of that report ([Glassdoor: AWS](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29_IP2.htm)). None of the 25 postings names isolation. It still matters, because "the numbers are wrong" is a real kind of support case.

**Key terms**

- **Isolation level**: how much one transaction can see of others that run at the same time.
- **Snapshot**: the version of the data that a statement or a transaction sees.
- **Lost update**: two sessions read the same value, both change it, and one change disappears.
- **Write skew**: two transactions each check a rule and write different rows, and together they break the rule.
- **Serialization failure**: the error a strict level raises instead of allowing a wrong result.

### Level 1: the core idea

Weaker isolation lets wrong results through silently. Stricter isolation turns them into errors that your code has to retry.

**60-second answer**

> "Isolation is about what a transaction sees while others are running. PostgreSQL's default is Read Committed, where each statement sees whatever was committed when that statement started. So if my code reads a balance, does the math in Python and writes the result back, another transaction can change the balance in between, and one of the two changes is lost. Repeatable Read gives the whole transaction one snapshot. In PostgreSQL it raises an error if I try to change a row that someone else has changed since. Serializable also catches conflicts across different rows. The stricter levels need retry code. Often I don't need them at all: one UPDATE that does the math inside the database, or SELECT FOR UPDATE, fixes the problem."

### Level 2: working depth

**Real output:** a balance of 100, with one session spending 30 and another spending 50 at the same time. The right answer is 20.

| How the code did it | Result |
|---|---|
| Read Committed: read, subtract in Python, write back | 50. One update was lost, with no error |
| Repeatable Read, same code | One session failed with `40001` |
| Repeatable Read with a retry | 20 |

**Three fixes, simplest first**

```sql
-- 1. Let the database do the math in one statement
UPDATE wallet SET credits = credits - 50
WHERE id = 1 AND credits >= 50
RETURNING credits;

-- 2. Lock the row while you decide (read and write in the same transaction)
SELECT credits FROM wallet WHERE id = 1 FOR UPDATE;

-- 3. Check that nobody changed it since you read it
UPDATE wallet SET credits = 50, version = version + 1
WHERE id = 1 AND version = 7;   -- 0 rows updated means someone got there first
```

**Defaults differ**

| Engine | Default | What surprises people |
|---|---|---|
| PostgreSQL | Read Committed ([PG: isolation](https://www.postgresql.org/docs/current/transaction-iso.html)) | Asking for Read Uncommitted still gives you Read Committed |
| MySQL (InnoDB) | Repeatable Read ([MySQL: isolation levels](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-transaction-isolation-levels.html)) | Your `SELECT` sees the old snapshot, but your `UPDATE` acts on the newest rows ([MySQL: consistent reads](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-consistent-read.html)) |
| MongoDB | Reads may return data that is later rolled back ([MongoDB: read isolation](https://www.mongodb.com/docs/manual/core/read-isolation-consistency-recency/)) | You need read concern `majority` to avoid that |
| Snowflake | Read Committed, the only level for standard tables ([Snowflake: transactions](https://docs.snowflake.com/en/sql-reference/transactions)) | Two queries in one transaction can see different data |
| DynamoDB | Eventually consistent reads ([DynamoDB: read consistency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html)) | Ask for a strongly consistent read. Global secondary indexes can't give you one |

**Follow-up questions**

- *"Why not use Serializable everywhere?"* Every transaction must then be ready to retry, and heavy conflict means a lot of retries.
- *"Repeatable Read in MySQL and in PostgreSQL: the same thing?"* No. PostgreSQL raises an error when you change a row that was changed since your snapshot ([PG: isolation](https://www.postgresql.org/docs/current/transaction-iso.html)). MySQL applies your update to the newest version ([MySQL: consistent reads](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-consistent-read.html)), so read-then-write code can still lose an update.

### Level 3: deep dive

- **Write skew.** I tested the classic rule "someone must stay on call". Two people each checked that the other was on call, then took themselves off. Under Repeatable Read, both commits succeeded and nobody was left. Under Serializable, one failed with `40001` and one person stayed. That is PostgreSQL. In Oracle, two Serializable transactions can both commit here, so the code has to lock the rows with `SELECT ... FOR UPDATE` ([Oracle: SQL processing](https://docs.oracle.com/en/database/oracle/oracle-database/19/adfns/sql-processing-for-application-developers.html)).
- **Phantoms.** The SQL standard allows new rows to appear in a repeated query under Repeatable Read. PostgreSQL doesn't ([PG: isolation](https://www.postgresql.org/docs/current/transaction-iso.html)).
- **PostgreSQL's Serializable doesn't add blocking.** It tracks what each transaction read, and cancels one if the result might not match running them one at a time ([PG: isolation](https://www.postgresql.org/docs/current/transaction-iso.html)). To be safe, it sometimes cancels a harmless one too.
- **MySQL's Read Committed takes fewer gap locks**, so there are fewer blocked inserts ([MySQL: isolation levels](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-transaction-isolation-levels.html)).
- **Gaps in ID numbers are normal.** Sequences aren't rolled back ([PG: isolation](https://www.postgresql.org/docs/current/transaction-iso.html)). "We're missing invoice 1042" may just be a failed insert.
- **DynamoDB** does option 3 with a version attribute and a condition on the write ([DynamoDB: optimistic locking](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBMapper.OptimisticLocking.html)).

### Interview questions

**Q1. Two purchases, for 30 and 50, hit a balance of 100. It now shows 50. What happened? (Less important)**

*Spoken:* "Both read 100. One wrote 70, the other wrote 50, and the last one won. It's a lost update. I'd do the subtraction inside one UPDATE."

*Detail:* Ask to see the code. If it reads the balance, calculates in the application and then writes a number, that's the bug. Then look for other places with the same pattern, and offer a query to find the affected accounts.

**Q2. When would you change the default isolation level? (Less important)**

*Spoken:* "For a report that must be consistent across many queries, I'd use Repeatable Read, so they all see one snapshot. For a rule that spans several rows, I'd use Serializable with retries."

*Detail:* Set Repeatable Read for just that report. A long one holds back vacuum in PostgreSQL (topic 8). Serializable is different: it only protects the rule if every transaction that touches those rows uses it ([PG: consistency checks](https://www.postgresql.org/docs/current/applevel-consistency.html)).

**Q3. After moving to Serializable, the customer sees 40001 errors. Is it broken? (Less important)**

*Spoken:* "No, that's the level doing its job. The app has to catch that error and run the whole transaction again."

*Detail:* If the errors are constant, look for one hot row, transactions that are too long, or missing indexes that make each transaction read more than it needs.

**Q4. How do predicate locks work inside PostgreSQL? (Can skip)**

*Spoken:* "They record what a Serializable transaction read, so the database can spot a dangerous pattern. They don't block anyone."

### Common wrong answers

- "Transactions prevent this." At the default level, a transaction alone doesn't stop a lost update.
- "Serializable means they run one after another." In PostgreSQL they run at the same time, and some get cancelled. In MySQL the reads take locks, so they can make each other wait ([MySQL: isolation levels](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-transaction-isolation-levels.html)).
- "Every database's default is the same."
- Catching `40001` and retrying only the last statement.

### Worked scenario 9: free credits

**The customer says:** "Some users of our AI app never seem to run out of credits. Support can't reproduce it."

1. **Scope.** Only heavy users, and mostly those who run several requests at once.
2. **Working or waiting?** Neither. Nothing is slow. The data is wrong.
3. **Narrow.** For one user, the usage log adds up to 80 credits spent, but the balance dropped by only 50.
4. **Explain.** The code reads the balance, calls the model, and then writes back "balance minus cost". Two requests both read 100. One writes 70 and the other writes 50. The first charge disappears.
5. **Fix.** Before the call, reserve the credits with one statement, the first of the three fixes above. If no row comes back, refuse the request. After the call, correct the amount if the real cost was different, and give the credits back if the call failed. Charging only after the call isn't enough: a user with too few credits would get every answer for free.
6. **Prove and prevent.** Send requests for 30, 50 and 50 at the same time against a balance of 100. In my test, the first fix served two that fit, refused the other, and never went below zero. Then compare each user's usage log with their balance, and let the customer decide what to do about the difference.

**What to say:** "Two requests at the same moment both saw the old balance, and the second one overwrote the first. We'll let the database do the subtraction before each call, so no charge gets lost."

## 10. Connection pools and connection limits

**Importance: More important.** Evidence: 8 of the 25 roles name connectivity, connection pools or database proxies. AWS's PostgreSQL triage counts connections first ([AWS: PostgreSQL triage](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/PostgreSQL.InitialTroubleshooting.html)).

**Key terms**

- **Connection**: one open session between an app and the database.
- **Connection pool**: open connections that an app keeps and reuses.
- **Checkout**: borrowing a connection from the pool.
- **Leak**: a borrowed connection that never goes back.
- **`max_connections`**: the server's own limit.
- **Pooler or proxy**: a service that lets many clients share a few database connections, such as PgBouncer or RDS Proxy.

### Level 1: the core idea

There are two main limits: the app's pool and the server's maximum. The error tells you which one you hit, and the session list tells you why.

**60-second answer**

> "There are two limits, and the error message tells me which one I hit. If the app says the pool timed out, every connection that app may use is busy. If the database says too many clients, or that the last slots are reserved, the server is full. Either way, I group the sessions by app and by state. Lots of idle ones means too many app copies, or pools that are too big. Lots of idle in transaction means the code holds a connection while it does something else, like calling an API. Lots of active ones means slow queries, or queries waiting for a lock. So the fix is usually to hold each connection for less time, or to put a pooler in front. Raising the limit costs memory, and in PostgreSQL it needs a restart. It also doesn't fix the reason they're busy."

### Level 2: working depth

**Which limit is it?**

| Message | Limit | First check |
|---|---|---|
| `QueuePool limit of size 5 overflow 10 reached, connection timed out` (SQLAlchemy ([SQLAlchemy: pool errors](https://docs.sqlalchemy.org/en/21/errors.html))) | The app's pool | What is the app doing while it holds a connection? |
| `FATAL: remaining connection slots are reserved for ...` (PostgreSQL) | The server, for ordinary logins | Which app has the most, and in what state? |
| `FATAL: sorry, too many clients already` (PostgreSQL) | The server, for everyone | The same |
| `FATAL: too many connections for role ...` or `for database ...` (PostgreSQL) | A cap on that login or database | Is the cap intended, and which app uses it? |
| `Too many connections` (MySQL, error 1040 ([MySQL: error list](https://docs.oracle.com/cd/E17952_01/mysql-errors-8.4-en/server-error-reference.html))) | The server | `SHOW FULL PROCESSLIST` |

**Count them by app and state**

```sql
SELECT usename, application_name, state, count(*),
       max(now() - state_change) AS longest_in_state
FROM pg_stat_activity
WHERE backend_type = 'client backend'
GROUP BY 1, 2, 3
ORDER BY count(*) DESC;
```

**Do the arithmetic out loud.** The most connections an app can open is copies × workers × (pool size + overflow). Ten containers with 4 workers each and SQLAlchemy's defaults of 5 + 10 ([SQLAlchemy: pooling](https://docs.sqlalchemy.org/en/21/core/pooling.html)) can open 600. PostgreSQL's limit is typically 100 ([PG: connection settings](https://www.postgresql.org/docs/current/runtime-config-connection.html)).

**How many do you need?** Connections in use = requests per second × seconds each request holds one. At 200 requests per second and 20 ms each, that's 4. If each request holds its connection for 2 seconds, it's 400. This is Little's law from queueing theory, and it explains most pool cases.

**Pooling modes in PgBouncer.** Session mode gives a client one connection until it disconnects. Transaction mode gives it one only for each transaction, so far more clients can share. The catch is that transaction mode breaks things that live in a session, such as `SET`, `LISTEN` and session-level advisory locks ([PgBouncer: features](https://www.pgbouncer.org/features.html)).

**Limits in other engines**

| Engine | Default limit | Note |
|---|---|---|
| PostgreSQL | Typically 100 | Changing it needs a restart ([PG: connection settings](https://www.postgresql.org/docs/current/runtime-config-connection.html)) |
| MySQL | 151 ([MySQL: server variables](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/server-system-variables.html)) | One extra slot is kept for an administrator ([MySQL: too many connections](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/too-many-connections.html)) |
| RDS | Set from the instance's memory ([AWS: RDS limits](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Limits.html)) | Somewhat under 900 for PostgreSQL with 8 GiB |
| MongoDB | 100 per host in each driver's pool ([MongoDB: connection pools](https://www.mongodb.com/docs/manual/administration/connection-pool-overview/)) | A three-member replica set means up to 300 per app copy ([MongoDB: pool tuning](https://www.mongodb.com/docs/manual/tutorial/connection-pool-performance-tuning/)) |
| Snowflake | Queries queue in the warehouse instead ([Snowflake: queues](https://docs.snowflake.com/en/user-guide/performance-query-warehouse-queue)) | Check queued time, not connections |
| DynamoDB | No session limit like this. Requests go over HTTPS ([DynamoDB: latency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TroubleshootingLatency.html)) | You hit throughput limits instead (scenario 16) |

**Follow-up questions**

- *"Why not raise `max_connections`?"* Each PostgreSQL connection is its own server process ([PG: how connections work](https://www.postgresql.org/docs/current/connect-estab.html)), and the setting itself reserves memory ([PG: connection settings](https://www.postgresql.org/docs/current/runtime-config-connection.html)). Past a certain point, more active queries only compete for the same CPU cores.
- *"What does RDS Proxy do, and when doesn't it help?"* It shares database connections between clients. Some session features make it pin a client to one connection, and then the sharing stops ([AWS: proxy pinning](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy-pinning.html)).

### Level 3: deep dive

- **SQLAlchemy defaults:** 5 connections, 10 overflow, a 30-second wait, no recycling and no check before use ([SQLAlchemy: pooling](https://docs.sqlalchemy.org/en/21/core/pooling.html)). Its documentation says unlimited overflow doesn't solve the problem, and that a transaction should never sit idle waiting for some outside event ([SQLAlchemy: pool errors](https://docs.sqlalchemy.org/en/21/errors.html)).
- **Reserved slots.** PostgreSQL keeps three connections back for administrators ([PG: connection settings](https://www.postgresql.org/docs/current/runtime-config-connection.html)). With a limit of 20 in my test, an ordinary login was refused after 17 connections, and an administrator could still get in. So never let the app log in as one. On RDS you can't log in as a superuser at all ([AWS: superuser role](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Appendix.PostgreSQL.CommonDBATasks.Roles.rds_superuser.html)), so keep an admin session open while you work on a full server.
- **Dead connections.** After a restart or failover, pooled connections are broken but still in the pool. `pool_pre_ping=True` tests each one before use. In my test, the first query failed without it and worked with it. Topic 13 shows a case where the test itself hangs. It can't save a transaction that was already running ([SQLAlchemy: pooling](https://docs.sqlalchemy.org/en/21/core/pooling.html)).
- **Forked workers** must not share one pool. Call `engine.dispose(close=False)` in each worker as it starts ([SQLAlchemy: pooling](https://docs.sqlalchemy.org/en/21/core/pooling.html)).
- **PgBouncer** opens up to 20 server connections per user and database by default, and disconnects a client whose query has waited 120 seconds ([PgBouncer: settings](https://www.pgbouncer.org/config.html)).
- **HikariCP (Java)** allows 10 connections and waits 30 seconds ([HikariCP: settings](https://github.com/brettwooldridge/HikariCP)). Its wiki suggests a pool of (cores × 2) + disks ([HikariCP: pool sizing wiki](https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing)). That's weak evidence, from a project's wiki, so use it only as a starting point.
- **Django** closes its connection at the end of each request, unless you set `CONN_MAX_AGE` or turn on its own connection pool ([Django: databases](https://docs.djangoproject.com/en/stable/ref/databases/)).

### Interview questions

**Q1. The app reports "QueuePool limit reached", but the database shows 15 connections out of 500. What's wrong? (More important)**

*Spoken:* "The database has room. The app has used up its own pool of 15. I'd find out what those 15 are doing, and I'd guess they're waiting on something that isn't the database."

*Detail:* Look at the states. Fifteen `idle in transaction` sessions mean the code borrowed a connection and went off to do something else. Raising the pool to 30 only moves the wall, because the next traffic peak fills it again.

**Q2. The customer wants `max_connections` raised from 100 to 2,000. What do you say? (More important)**

*Spoken:* "I'd ask what they're for. If most are idle, we need a pooler, not a bigger limit. I can raise it a little to get through today, but it needs a restart, and it costs memory."

*Detail:* Show the count by state. If 90 of 100 are idle, one PgBouncer in transaction mode can serve the same clients with about 20 connections. If they're all active, find the slow query or the lock first.

**Q3. How do you find a connection leak? (Less important: SQLAlchemy lists it as one cause, and no posting names it)**

*Spoken:* "A healthy pool keeps its connections open too, so a flat count proves nothing. I look for connections that were borrowed and never given back. With SQLAlchemy they usually show as idle in transaction for a long time, and their last query points to the code."

*Detail:* In Python, the usual cause is a session opened without a `with` block, so an error skips the close. In a test, set `pool_size=1`, `max_overflow=0` and a short `pool_timeout`. A leak then fails on the second request.

**Q4. What's the exact formula for the best pool size? (Can skip)**

*Spoken:* "There isn't one that fits every system. I start small, measure how long requests wait for a connection, and adjust."

### Common wrong answers

- "Raise the limit", with no look at what the connections are doing.
- "Set the pool to unlimited."
- "Restart the app." It clears the symptom for an hour.
- Mixing up the two limits, then changing the wrong one.

### Worked scenario 10: out of connections, with an idle database

**The customer says:** "Our document summary app fails with QueuePool errors when about 20 people use it. The database CPU is at 2%."

1. **Scope.** Only the summary endpoint starts the errors, but then every page fails.
2. **Working or waiting?** The database is waiting for the app. All 15 of the app's sessions are `idle in transaction`.
3. **Narrow.** Their last query is a quick `SELECT` of one document.
4. **Explain.** The code reads the document, calls a language model, and then saves the answer. It holds the connection during the call, which takes about 40 seconds for a long document. So 15 requests hold all 15 connections, and the other five give up after 30 seconds. **Real output** from a small-scale test, with 20 requests at once, a 2-second call and a 1-second wait for the pool: 15 succeeded, 5 failed with a pool timeout, and the server showed 15 sessions idle in transaction.
5. **Fix.** Give the connection back before the slow call:

   ```python
   with Session(engine) as session:
       text_in = session.get(Document, doc_id).text

   summary = call_model(text_in)          # no connection held here

   with Session(engine) as session, session.begin():
       session.get(Document, doc_id).summary = summary
   ```

6. **Prove and prevent.** In the same test, all 20 requests succeeded. While the calls ran, only 5 connections were open, and none was idle in transaction. Add an alert on sessions that are idle in transaction for more than a few seconds.

**What to say:** "Your database isn't busy. Each request borrows a connection and keeps it while the model thinks. If it gives the connection back first, the same pool handles many times more users."

## 11. Timeouts

**Importance: Less important.** Evidence: one of the 25 roles names timeouts. GitLab's support workflow lists repeated timeouts as a symptom ([GitLab: database workflow](https://handbook.gitlab.com/handbook/support/workflows/investigate_db_perf_issues/)), and its PostgreSQL page treats changing a timeout as a temporary step while you find the cause ([GitLab: PostgreSQL support page](https://docs.gitlab.com/administration/troubleshooting/postgresql/)).

**Key terms**

- **Statement timeout**: how long one query may run.
- **Lock timeout**: how long a query may wait for a lock.
- **Idle timeout**: how long a quiet connection may stay open.
- **Pool timeout**: how long the app waits for a free connection.
- **Idempotent**: safe to run twice with the same result as once.
- **Retry storm**: failed requests that are all tried again at once and make the overload worse.

### Level 1: the core idea

A timeout tells you who stopped waiting. It doesn't tell you why the work was slow.

**60-second answer**

> "A timeout tells me who gave up, not why. So I start by finding out which timer fired. The message usually says: a statement timeout, a lock timeout, a pool timeout, or a dropped connection. Each points somewhere different: a slow query, a blocker, a full pool, or something in the network. If it always fails at a round number, like exactly 60 seconds, I look for the setting with that number. Then I check that the timers fit together. The database should give up before the app, and the app before the load balancer. Otherwise the user sees an error while the query keeps running. I'd raise a timeout only to buy time while I fix the cause. And retries need a limit and a random delay, or they make an overload worse."

### Level 2: working depth

**Who gave up?**

| Message | Timer | Next step |
|---|---|---|
| `canceling statement due to statement timeout` (PostgreSQL) | `statement_timeout` ([PG: client settings](https://www.postgresql.org/docs/current/runtime-config-client.html)) | Read the plan (topic 2) |
| `canceling statement due to lock timeout` (PostgreSQL) | `lock_timeout` ([PG: client settings](https://www.postgresql.org/docs/current/runtime-config-client.html)) | Find the blocker (topic 6) |
| `terminating connection due to idle-in-transaction timeout` (PostgreSQL) | `idle_in_transaction_session_timeout` ([PG: client settings](https://www.postgresql.org/docs/current/runtime-config-client.html)) | Fix the code that left the transaction open |
| `Lock wait timeout exceeded` (MySQL 1205) | `innodb_lock_wait_timeout`, 50 seconds ([MySQL: InnoDB settings](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-parameters.html)) | Find the blocker |
| `QueuePool limit ... connection timed out` (SQLAlchemy) | `pool_timeout`, 30 seconds ([SQLAlchemy: pooling](https://docs.sqlalchemy.org/en/21/core/pooling.html)) | Topic 10 |
| `MySQL server has gone away` | Often `wait_timeout`, 8 hours, or a packet that was too large ([MySQL: gone away](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/gone-away.html)) | Test connections before use |
| `The client was disconnected by the server because of inactivity` (MySQL 8.0.24 and later) | `wait_timeout` or `interactive_timeout` ([MySQL: 8.0.24 notes](https://docs.oracle.com/cd/E17952_01/mysql-8.0-relnotes-en/news-8-0-24.html)) | The same |
| A 504 from the web server | Its own limit. Nginx waits 60 seconds by default ([nginx: proxy timeouts](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)) | Is the query still running? |

**PostgreSQL's own timers are all off by default**: `statement_timeout`, `lock_timeout`, the idle ones, and `transaction_timeout`, which arrived in version 17 ([PG: client settings](https://www.postgresql.org/docs/current/runtime-config-client.html), [PG: version 17 notes](https://www.postgresql.org/docs/17/release-17.html)). Hosted services may set their own. Supabase stops statements after 3 seconds for its `anon` role, 8 seconds for `authenticated` and 2 minutes for `postgres` ([Supabase: timeouts](https://supabase.com/docs/guides/database/postgres/timeouts)).

PostgreSQL's documentation advises against setting `statement_timeout` or `lock_timeout` in `postgresql.conf`, because that affects every session ([PG: client settings](https://www.postgresql.org/docs/current/runtime-config-client.html)). Set them for one role instead:

```sql
ALTER ROLE web_app SET statement_timeout = '15s';
ALTER ROLE web_app SET idle_in_transaction_session_timeout = '30s';
```

This reaches new sessions only. In my test, a session that was already open kept its old limit, so a connection pool does too until it reconnects.

**Follow-up questions**

- *"The user got an error. Did the query stop?"* Not always. By default, PostgreSQL only notices that a client has gone when it next talks to it ([PG: connection settings](https://www.postgresql.org/docs/current/runtime-config-connection.html)). In my test, a query kept running after I killed its client.
- *"Is it safe to retry a write after a timeout?"* Only if it's idempotent. The first attempt may have been saved just before the connection dropped. Give each request a unique ID and let the database refuse the second copy:

  ```sql
  INSERT INTO charges (request_id, amount)
  VALUES ('6f1f7a52-9f0e-4a55-8b0e-0d7c0f3b1c11', 40)
  ON CONFLICT (request_id) DO NOTHING;
  ```

### Level 3: deep dive

- **Order the timers.** For example: lock wait 2 seconds, statement 15, app request 20, web server 60. The numbers are only an example. The order is what matters.
- **PostgreSQL's code `57014`** covers both a statement timeout and a person cancelling the query. Read the text, not only the code ([PG: error codes](https://www.postgresql.org/docs/current/errcodes-appendix.html)).
- **MySQL's `max_execution_time`** is off by default ([MySQL: server variables](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/server-system-variables.html)), and it only applies to read-only `SELECT` statements.
- **Snowflake** lets a statement run for 2 days by default, and lets it queue with no limit ([Snowflake: parameters](https://docs.snowflake.com/en/sql-reference/parameters)). Set both for a warehouse that people share.
- **MongoDB:** most drivers wait for a pool connection forever unless you set `waitQueueTimeoutMS` ([MongoDB: connection pools](https://www.mongodb.com/docs/manual/administration/connection-pool-overview/)). Use `maxTimeMS` to limit a query.
- **DynamoDB:** a very low client timeout causes errors by itself. AWS advises against making it too short ([DynamoDB: latency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TroubleshootingLatency.html)).

### Interview questions

**Q1. One customer sees "statement timeout" and another sees "lock timeout". How do your next steps differ? (Less important)**

*Spoken:* "A statement timeout means the query took too long, so I read its plan. A lock timeout means it waited too long for one lock, so I look for who held it."

*Detail:* A statement timeout can also hide a lock wait, because waiting counts towards the time. So check whether the query was waiting before you start tuning it. A lock timeout can also fire halfway through. In my test, an `UPDATE` had worked through 899 rows before it met the locked one.

**Q2. A payment request timed out. Should the app try again? (Less important)**

*Spoken:* "Only if a repeat can't charge twice. The first one might have gone through. I'd send a unique ID with each payment and make it a unique key."

*Detail:* First, look up whether the first attempt was saved. Then add the unique key. It protects you against a double click as well as a retry.

**Q3. The customer wants the timeout raised from 30 seconds to 5 minutes. What do you say? (Less important)**

*Spoken:* "I can do that for one job as a stopgap. For the website I'd rather not, because each slow request then holds a connection ten times longer, and we'd run out."

*Detail:* Offer a trade: a longer limit for the one reporting role today, and a plan review tomorrow.

**Q4. Do you know the default of every timeout? (Can skip)**

*Spoken:* "No. I know which ones are off by default in PostgreSQL, and I look up the others."

### Common wrong answers

- "Raise the timeout" as the whole answer.
- "The user got an error, so the query stopped."
- Retrying at once, forever, from every server.
- Setting `statement_timeout` for the whole server. That breaks index builds, migrations and long reports. In my test `pg_dump` survived a 20 ms limit, because it turns the timeout off for itself, but other backup tools may not. GitLab's documentation describes its own backup failing this way ([GitLab: PostgreSQL support page](https://docs.gitlab.com/administration/troubleshooting/postgresql/)).

### Worked scenario 11: it always fails at 60 seconds

**The customer says:** "Our CSV export fails after exactly one minute. We click it again and the whole site gets slow."

1. **Scope.** Only large exports fail, and always at 60 seconds. The browser shows a 504.
2. **Working or waiting?** The database shows five copies of the same export query, all active.
3. **Narrow.** The round number points to a timer. There's no error in the database log, so the database didn't stop anything.
4. **Explain.** The web server gives up after 60 seconds, its default. The query needs about three minutes, and it keeps running after the user sees the error. Each new click starts another copy.
5. **Fix.** Cancel the extra copies with `pg_cancel_backend`. Then run exports as a background job that emails a link when the file is ready.
6. **Prove and prevent.** Give the web role a `statement_timeout` below 60 seconds, so an abandoned query stops by itself. Then see whether the export query can be made faster (topic 2).

**What to say:** "The web server stops waiting at one minute, but the database keeps working. Every extra click adds another three-minute job. We'll move exports to the background."

## 12. Replication lag

**Importance: More important.** Evidence: 9 of the 25 roles name replication, high availability or failover. Percona's application form asks for a written answer about replica sets ([Percona: MongoDB role](https://jobs.ashbyhq.com/percona/412f18cf-9329-4b74-89fa-7fae7aee022f)). One AWS support posting, in Seattle, names replication issues ([AWS: Seattle support role](https://www.amazon.jobs/en/jobs/10624935/support-engineer-iii-ext)).

**Key terms**

- **Primary**: the server that accepts writes.
- **Replica**: a copy that follows the primary. Also called a standby or a secondary.
- **Lag**: how far the replica is behind.
- **WAL, binlog, oplog**: the change log a replica copies and replays, in PostgreSQL, MySQL and MongoDB.
- **Asynchronous**: the primary doesn't wait for the replica before it confirms a write.
- **Reading your own write**: seeing your change right after you save it.

### Level 1: the core idea

A replica receives the change log and then replays it. Find out which of the two steps is behind.

**60-second answer**

> "A replica copies the primary's change log and replays it, normally less than a second behind. When it falls behind, users save something and don't see it, or a report shows old numbers. I ask which step is slow. If the changes haven't arrived, I look at the network, or at a burst of writes on the primary. If they've arrived but haven't been replayed, the replica is the slow part. A long query may be holding up the replay, or it's short of CPU or disk. As a quick fix, I'd send the reads that must be fresh to the primary, and pause the big write job or the long report. Lag matters for failover too: whatever hasn't been copied when the primary dies can be lost."

### Level 2: working depth

**Which step is behind?** Run this on a PostgreSQL primary:

```sql
SELECT application_name, state,
       pg_size_pretty(pg_wal_lsn_diff(pg_current_wal_lsn(), sent_lsn)) AS not_sent,
       pg_size_pretty(pg_wal_lsn_diff(sent_lsn, flush_lsn))   AS sent_not_received,
       pg_size_pretty(pg_wal_lsn_diff(flush_lsn, replay_lsn)) AS received_not_applied,
       replay_lag
FROM pg_stat_replication;
```

| Where it piles up | Likely cause |
|---|---|
| Not sent | A slow network, a replica that can't take the changes in, or a big burst of writes on the primary |
| Sent, not received | Usually only a few MB that are on their way |
| Received, not applied | A long query on the replica, or a replica that is too small |

Don't blame the primary just because the changes are "not sent". When I limited the network to 2 MB per second, 62 MB waited under "not sent" and under 2 MB under "sent, not received".

**How to check in each engine**

| Engine | Check | Watch out for |
|---|---|---|
| PostgreSQL on RDS | The `ReplicaLag` metric | With no writes on the primary, it can show up to five minutes when nothing is wrong ([AWS: PostgreSQL replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PostgreSQL.Replication.ReadReplicas.html)) |
| MySQL | `Seconds_Behind_Source` in `SHOW REPLICA STATUS` | It can show 0 when the network is slow. `NULL` means replay has stopped, or the replica has stopped receiving and has replayed all it had ([MySQL: replica status](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/show-replica-status.html)) |
| MongoDB | `rs.printSecondaryReplicationInfo()` ([MongoDB: replication lag](https://www.mongodb.com/docs/manual/troubleshooting/replication-lag/)) | The oplog must cover the outage (scenario 19) |
| Aurora | Usually well under 100 ms, because replicas share the same storage ([AWS: Aurora replication](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Replication.html)) | It isn't zero |
| Snowflake | A secondary account is refreshed on a schedule ([Snowflake: failover groups](https://docs.snowflake.com/en/user-guide/account-replication-failover-failback)) | It's as old as its last refresh |
| DynamoDB | `ReplicationLatency`, for global tables ([DynamoDB: metrics](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/metrics-dimensions.html)) | Global secondary indexes are always eventually consistent ([DynamoDB: read consistency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html)) |

**Follow-up questions**

- *"How do you let users see their own changes?"* Read from the primary for a few seconds after a write. In DynamoDB, ask for a strongly consistent read on the table.
- *"Would synchronous replication fix it?"* It protects against losing data, but every commit then waits for the replica. In PostgreSQL, the replica can still show old data unless you use the `remote_apply` setting ([PG: standby servers](https://www.postgresql.org/docs/current/warm-standby.html)).

### Level 3: deep dive

- **After a repair, compare the data.** Up to date isn't the same as correct. Compare the number of rows and a sum per table, for rows that don't change any more. For MySQL, Percona's `pt-table-checksum` compares every table in small pieces ([Percona: pt-table-checksum](https://docs.percona.com/percona-toolkit/pt-table-checksum.html)). One interviewer expects this step after a replication repair (their public list for database administrators, 2019).
- **`replay_lag` can be about 10 seconds old.** A replica reports back when changes arrive, and otherwise every 10 seconds by default ([PG: replication settings](https://www.postgresql.org/docs/current/runtime-config-replication.html)). In my test the primary had gone quiet, so 12 seconds into a stuck replay the column still showed 3.2 seconds. The byte counts were right the whole time.
- **Long queries against replay.** By default, a PostgreSQL replica waits up to 30 seconds and then cancels the query that's in the way ([PG: replication settings](https://www.postgresql.org/docs/current/runtime-config-replication.html)). The user sees "canceling statement due to conflict with recovery". Turning on `hot_standby_feedback` avoids most of these, but it can cause bloat on the primary ([PG: hot standby](https://www.postgresql.org/docs/current/hot-standby.html)).
- **MySQL tables without a primary key.** With row-based replication, the replica looks for a primary key, then for another usable index. With none, it has to scan the table to find the changed rows ([MySQL: row searches](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/replication-features-row-searches.html)).
- **MySQL replays with 4 parallel workers** by default ([MySQL: replica options](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/replication-options-replica.html)).
- **MongoDB reads go to the primary** unless you set a read preference. Every other mode may return old data ([MongoDB: read preference](https://www.mongodb.com/docs/manual/core/read-preference/)).
- **MongoDB slows the primary's writes** when the majority falls behind. This is called flow control, and it's on by default ([MongoDB: replica set troubleshooting](https://www.mongodb.com/docs/manual/tutorial/troubleshoot-replica-sets/)). So lag can show up as slow writes.

### Interview questions

**Q1. A user changes their name, refreshes, and sees the old one. A minute later it's right. Why? (More important)**

*Spoken:* "The write went to the primary, and the refresh read from a replica that was a little behind. I'd read from the primary for a short time after a change."

*Detail:* Confirm it by checking which server handled the read. Rule out a cache, which looks the same to the user.

**Q2. Lag is ten minutes and growing. What do you check, in order? (More important)**

*Spoken:* "Is replication running at all? Then which step is behind. If it's replay, I look for a long query on the replica, then at its CPU and disk. If it's the primary, I look for a big update or a bulk load. If the changes don't arrive, I check the connection and the network."

*Detail:* Look at how fast it grows. If lag grows by a minute every minute while people are writing, nothing new is being applied. Either the changes no longer arrive, or something blocks the replay, or it's still busy with one huge transaction. Find out which before you restart anything or add hardware. If nobody writes, the number can grow although nothing is missing. If it grows more slowly, the replica gets work faster than it can do it. Then reduce the writes, for example by splitting a huge update into batches, or give the replica more power.

**Q3. The lag metric says zero, but the replica's data is old. How can that be? (Less important: this comes from the MySQL manual, and no posting names it)**

*Spoken:* "The metric may only compare two steps on the replica itself. In MySQL it can miss changes that are still on their way. I'd write a timestamp on the primary and read it from the replica."

*Detail:* That's called a heartbeat table: one row, updated every second. It measures what users really see.

**Q4. How do you calculate a WAL position by hand? (Can skip)**

*Spoken:* "I let the database subtract the two positions with `pg_wal_lsn_diff`."

### Common wrong answers

- "Replication is broken" for any lag at all.
- "Add more replicas." If the primary writes faster than one replica can replay, a second one falls behind too.
- Sending every read to the primary for good, so the replicas do nothing.
- "Synchronous replication, always", with no word about slower commits.

### Worked scenario 12: old numbers every morning

**The customer says:** "Every morning around nine, our dashboard is 40 minutes behind. By lunch it's fine."

1. **Scope.** The dashboard reads from a replica. It only happens on weekdays.
2. **Working or waiting?** The replica isn't busy. Its replay process is waiting.
3. **Narrow.** On the primary, the changes have been received but not applied. **Real output** from a test of this situation:

   ```text
   sent_not_received: 0 bytes   received_not_applied: 66 MB
   replica: startup process waiting on RecoveryConflictSnapshot
   ```

4. **Explain.** An analyst's report runs on the replica from 8:15 to 9:00. The primary has cleaned up rows that the report can still see, so replay has to wait for the report. Someone had set `max_standby_streaming_delay = -1`, which means "wait forever", because the report used to be cancelled.
5. **Fix.** Give the report its own replica, and set the dashboard's replica back to a short wait.
6. **Prove and prevent.** In the test, the replica caught up within a second of the report ending. Alert on the bytes waiting to be applied.

**What to say:** "The long morning report makes the replica stop and wait, so the dashboard falls behind. I'd run them on separate replicas."

## 13. Failover

**Importance: More important** (Less important until 2026-12-23, when the owner's rule was applied: where interview reports are thin, the postings decide). Evidence: it's part of the 9 roles counted for replication, and two of the 25 use the word, one at LanceDB and one at Snowflake. An AWS support posting in Seattle lists a failed failover among the cases it handles ([AWS: Seattle support role](https://www.amazon.jobs/en/jobs/10624935/support-engineer-iii-ext)). The common support case is an app that stays down after the database has recovered.

**Key terms**

- **Failover**: a standby takes over because the primary has failed.
- **Switchover**: the same change, but planned.
- **RTO**: how long you can afford to be down ([AWS: recovery objectives](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html)).
- **RPO**: how much recent data you can afford to lose, measured in time ([AWS: recovery objectives](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html)).
- **Split brain**: two servers both think they're the primary.
- **DNS TTL**: how long a client may remember an address.

### Level 1: the core idea

The database usually comes back in a minute or two. The application often doesn't, because it still holds dead connections or an old address.

**60-second answer**

> "In a failover, a standby becomes the new primary. On RDS Multi-AZ that usually takes one to two minutes. The call I'd expect is that the database is back but the app isn't. There are three usual reasons. It still holds connections to the old server. Something cached the old address. Or the code doesn't retry. So I check whether the failover has finished, whether I can connect by the same name and write a row, and what error the app shows. Restarting the app often gets them going, but that's only a workaround. The fix is to test connections before use, set a connect timeout, keep the DNS cache short, and retry. Then I ask two questions: did we lose any writes, and why did it fail over?"

### Level 2: working depth

| Setup | Typical time | What to know |
|---|---|---|
| RDS Multi-AZ, one standby | 60 to 120 seconds ([AWS: Multi-AZ failover](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html)) | The copy is synchronous. The standby can't serve reads ([AWS: Multi-AZ](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html)) |
| RDS Multi-AZ cluster, two readable standbys | Under 35 seconds ([AWS: Multi-AZ cluster failover](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts-failover.html)) | The readers must first apply what's outstanding |
| Aurora with a replica | Under 60 seconds, often under 30 ([AWS: Aurora availability](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html)) | With no replica, it has to recover the primary, which takes longer |
| MongoDB replica set | An election, normally 12 seconds or less ([MongoDB: elections](https://www.mongodb.com/docs/manual/core/replica-set-elections/)) | No writes until it ends. Drivers retry some writes once |
| PostgreSQL on your own servers | Depends on your tools | It doesn't detect a dead primary by itself ([PG: failover](https://www.postgresql.org/docs/current/warm-standby-failover.html)) |
| Snowflake | You promote a secondary account ([Snowflake: failover groups](https://docs.snowflake.com/en/user-guide/account-replication-failover-failback)) | Needs the Business Critical edition |
| DynamoDB | Your app switches to another region of a global table | With the default mode, very recent writes may be missing ([DynamoDB: global tables](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html)) |

**What the app sees**

- `cannot execute INSERT in a read-only transaction`: it's connected to a server that is a replica now. I got this error in my test.
- `terminating connection due to administrator command`: the server closed the session.
- A long hang, then a timeout: it's still trying the old address, or waiting on a connection that the old server never closed.

**Follow-up questions**

- *"Is a read replica the same as a Multi-AZ standby?"* No. A Multi-AZ standby is synchronous and there to take over. A read replica is asynchronous and there to serve reads ([AWS: read replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html)). You can promote it, but you may lose the changes that hadn't reached it.
- *"Did we lose data?"* With a synchronous standby, confirmed writes are safe. With an asynchronous one, you can lose whatever hadn't reached the replica yet ([PG: standby servers](https://www.postgresql.org/docs/current/warm-standby.html)). Changes that it had received but not replayed aren't lost. In my test, it applied them before it took over.

### Level 3: deep dive

- **Promotion is quick. Deciding is slow.** In my tests, a replica accepted its first write within about a second of `pg_promote()`. The hard part is being sure that the old primary is really dead.
- **The old primary must not come back as a primary.** PostgreSQL's documentation calls the safeguard STONITH, "shoot the other node in the head" ([PG: failover](https://www.postgresql.org/docs/current/warm-standby-failover.html)).
- **MongoDB can roll back writes** that never reached another member. The `majority` write concern prevents that for confirmed writes, and it's the default for most deployments ([MongoDB: rollbacks](https://www.mongodb.com/docs/manual/core/replica-set-rollbacks/)). A set with one primary, one secondary and an arbiter defaults to `w: 1` instead ([MongoDB: write concern](https://www.mongodb.com/docs/manual/reference/write-concern/)), so there a confirmed write can still be rolled back.
- **A MongoDB arbiter votes but holds no data** ([MongoDB: arbiters](https://www.mongodb.com/docs/manual/core/replica-set-arbiter/)). In the same three-member setup, losing the secondary leaves only one copy, and writes that ask for a majority can stall.
- **Java apps can remember an address too long.** AWS recommends a DNS cache of 60 seconds or less ([AWS: Multi-AZ failover](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html)).
- **RDS Proxy** connects to the standby for you and keeps the app's connections open ([AWS: RDS Proxy](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html)).
- **Big transactions slow a failover**, because the new primary has to finish recovery first ([AWS: Multi-AZ failover](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html)).

### Interview questions

**Q1. RDS failed over at 14:02 and was ready at 14:03. The app was down until 14:20. Why? (Less important)**

*Spoken:* "The database was fine after a minute. The app probably kept using dead connections or the old address until someone restarted it."

*Detail:* Compare the RDS events with the app's log. "Connection reset" or "server closed the connection" points to dead connections. A connect timeout to the old IP address points to DNS.

**Q2. The customer wants to survive a zone outage and also speed up reports. Multi-AZ or a read replica? (Less important)**

*Spoken:* "They solve different problems. Multi-AZ is for staying up. A read replica is for the reports. They need both, or a Multi-AZ cluster, whose standbys can serve reads."

*Detail:* Mention the costs. Synchronous copies add some delay to each commit ([AWS: Multi-AZ](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html)). Reports on a replica may be slightly behind.

**Q3. What's the difference between RTO and RPO? (Less important)**

*Spoken:* "RTO is how long we can be down. RPO is how much recent data we can lose. Failover improves RTO. RPO depends on how far behind the copy was."

*Detail:* Use numbers: "Back in 15 minutes, and lose at most 5 minutes of data." Then compare that with what their setup can really do.

**Q4. How does MongoDB's election protocol work? (Can skip)**

*Spoken:* "The members notice that the primary is gone, vote, and pick one that is up to date. I look up the details."

### Common wrong answers

- "We have Multi-AZ, so we don't need backups." A dropped table is dropped on the standby too.
- "Failover means no downtime."
- "The standby can take our reports." On a Multi-AZ instance with one standby, it can't.
- Closing the case without asking why it failed over.

### Worked scenario 13: the database came back, the app didn't

**The customer says:** "AWS says the database is healthy, but our site has been down for 15 minutes."

1. **Scope.** Every page fails. The RDS events show a failover that started at 14:02 and completed at 14:03.
2. **Working or waiting?** The database is idle. Almost nobody is connected.
3. **Narrow.** From one of the app servers, I can connect with `psql` to the same host name and write a row. So the database, its address and the network path are fine.
4. **Explain.** The app opens one connection when it starts and uses it for everything. Its log shows "server closed the connection unexpectedly" once, then "connection already closed" on every request. It never opens a new one. I got the same two messages from Python's `psycopg2` in my test.
5. **Fix.** Restart the app servers one by one, so each one connects again.
6. **Prove and prevent.** Borrow a connection from a pool for each request. In my test, a SQLAlchemy pool failed one request after a restart and then recovered. With `pool_pre_ping=True`, none failed. Set a connect timeout and, on Linux, `tcp_user_timeout` too ([PG: connection strings](https://www.postgresql.org/docs/current/libpq-connect.html)). If the old server vanishes without closing the connection, the test itself can hang. Mine was still waiting after 20 seconds. Then practice: AWS lets you trigger a failover on purpose, so try it in a test system.

**What to say:** "The database was back within a minute. The app kept using its old, dead connection. Restarting it fixed that for now. If it takes a tested connection for each request, it will recover by itself next time."

## 14. Backups and point-in-time restore

**Importance: More important.** Evidence: 9 of the 25 roles name backups, restores or disaster recovery, and two Percona roles name point-in-time recovery. Percona's application form asks for a written answer about backups ([Percona: MongoDB role](https://jobs.ashbyhq.com/percona/412f18cf-9329-4b74-89fa-7fae7aee022f)). An AWS support posting in Seattle names point-in-time recovery ([AWS: Seattle support role](https://www.amazon.jobs/en/jobs/10624935/support-engineer-iii-ext)).

**Key terms**

- **Full backup or snapshot**: a copy of the whole database at one moment.
- **Point-in-time restore (PITR)**: a full backup plus the change log, replayed up to the moment you choose.
- **Retention**: how far back you can go.
- **Logical dump**: a file of SQL or rows, made with `pg_dump` or `mysqldump`.
- **Base backup**: PostgreSQL's full copy of the data files, used for PITR.

### Level 1: the core idea

You don't rewind the live database. You build a second one from just before the mistake, and copy back what was lost.

**60-second answer**

> "Point-in-time restore takes a full backup and replays the change log up to a moment I choose, say one minute before someone dropped a table. On RDS it creates a new database next to the damaged one. Some services restore over the live one, so I check that first. I get the exact time of the mistake, including the time zone, and I stop whatever is still doing damage. I check that the time is inside the retention window, then start the restore. Meanwhile I tell the customer it can take hours for a large database. When it's ready, I check the data and copy back only what was lost, so we keep everything written since. And I ask when they last tested a restore, because a backup nobody has restored is only a hope."

### Level 2: working depth

| Engine | How far back | What you get |
|---|---|---|
| RDS | Up to 35 days ([AWS: backup retention](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html)). The log is saved every five minutes ([AWS: point-in-time restore](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html)) | A new instance |
| PostgreSQL on your own servers | As far as your base backup and an unbroken WAL archive go ([PG: archiving and PITR](https://www.postgresql.org/docs/current/continuous-archiving.html)) | A copy of the whole server, not one table |
| MySQL on your own servers | A full backup plus binary logs, which are kept 30 days by default ([MySQL: binary log options](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/replication-options-binary-log.html)) | Whatever you replay |
| MongoDB Atlas | Continuous backup, if it's turned on. It costs extra ([MongoDB: Atlas PITR](https://www.mongodb.com/docs/atlas/recover-pit-continuous-cloud-backup/)) | A restore into a cluster you choose. **Atlas deletes everything on that cluster first** ([MongoDB: Atlas restore](https://www.mongodb.com/docs/atlas/backup/cloud-backup/restore-from-continuous/)) |
| Supabase | Daily backups, for 7 days on the Pro plan. Point-in-time recovery is an add-on ([Supabase: backups](https://supabase.com/docs/guides/platform/backups)) | **The restore replaces the live database**, unless you restore to a new project |
| Snowflake | Time Travel: 1 day by default, up to 90 for permanent tables on Enterprise ([Snowflake: Time Travel](https://docs.snowflake.com/en/user-guide/data-time-travel)) | `UNDROP TABLE`, or a clone from a past moment |
| DynamoDB | 1 to 35 days, once you turn it on ([DynamoDB: PITR](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Point-in-time-recovery.html)) | A new table ([DynamoDB: restoring a table](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery.Tutorial.html)) |

**After an RDS restore, check three things** ([AWS: point-in-time restore](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html))

1. It gets the default parameter group unless you choose yours.
2. It needs the right security group, or the app can't connect.
3. It may be slow at first, because its data is still loading from S3.

**After a DynamoDB restore,** set these again by hand: auto scaling, access policies, alarms, tags, streams, TTL (automatic expiry) and deletion protection ([DynamoDB: after a restore](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/pointintimerecovery_restores.html)). A table that comes back without them can throttle, or keep old items forever.

**Snowflake makes the common case easy:**

```sql
UNDROP TABLE payments;
CREATE TABLE payments_before CLONE payments AT (OFFSET => -3600);  -- one hour ago
```

**Plan a recovery drill**

An untested backup is only a hope. AWS's own guidance is to test restores and the recovery plan regularly ([AWS: test your restores](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html), [AWS: test your recovery plan](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_dr_tested.html)). An interviewer who asks for a drill expects the targets first, and at least three cases (their public list for database administrators, 2019).

1. **Ask for the targets:** how much recent data may be lost (RPO), and how long the system may be down (RTO). [Topic 13](#13-failover) defines both.
2. **Pick three cases:** a deleted table, a dead server, and a Region that is gone.
3. **Restore into a new database** and stop the clock when the app works, not when the restore is done.
4. **Check the data:** the newest rows, the row counts, and one figure that the business knows.
5. **Write down** the times, the gaps, and every step that was only in someone's head. Then repeat it on a schedule.

**Follow-up questions**

- *"Is a replica a backup?"* No. The mistake is copied to it, usually within a second.
- *"How is a snapshot different from PITR?"* A snapshot takes you to one fixed moment, such as 3:00 AM. PITR takes you to any moment you pick.
- *"How do you know the restore is good?"* Compare row counts, check the newest timestamp in the busiest tables, and let the customer look before anything is copied back.

### Level 3: deep dive

- **A trap I hit in testing.** I restored to just before a `DROP TABLE`, and PostgreSQL paused there, as it should. But reading that table hung. The paused recovery already held the lock for the drop. Running `SELECT pg_wal_replay_resume();` ended the recovery and released it, and all 1,500 rows were there.
- **The target must be later than the end of the base backup** ([PG: archiving and PITR](https://www.postgresql.org/docs/current/continuous-archiving.html)).
- **Failing archiving is urgent.** If the WAL can't be archived, it piles up in `pg_wal` until the disk is full and PostgreSQL shuts down ([PG: archiving and PITR](https://www.postgresql.org/docs/current/continuous-archiving.html)).
- **Aurora MySQL can rewind in place** with Backtrack, for up to 72 hours. You can turn it on only when you create the cluster or restore it from a snapshot ([AWS: Aurora Backtrack](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Managing.Backtrack.html)).
- **Snowflake's Fail-safe** adds 7 more days after Time Travel ends, for permanent tables only. Only Snowflake can use it, and it may take hours to days ([Snowflake: Fail-safe](https://docs.snowflake.com/en/user-guide/data-failsafe)).
- **A real example of untested backups.** In 2017, GitLab wiped its primary's data directory by mistake. The regular dumps had been failing because of a version mismatch, and the failure emails were being rejected. GitLab restored from a six-hour-old snapshot and lost the writes made after it ([GitLab: 2017 outage](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/)).

### Interview questions

**Q1. Someone ran a DELETE without a WHERE at 14:32. Walk me through it. (More important)**

*Spoken:* "Stop the damage first. Get the exact time. Restore to 14:31 in a new database. Check it, then copy the missing rows back into the live one."

*Detail:* Ask whether the session is still open and uncommitted, because then a `ROLLBACK` solves it at once. When you copy rows back, watch for rows created since then with the same keys. Say clearly which writes the restored copy doesn't have.

**Q2. "We have three replicas, so we don't need backups." What do you say? (More important)**

*Spoken:* "Replicas protect you from a dead server. They don't protect you from a bad command, because they copy it."

*Detail:* Also mention retention. Some problems are found weeks later, and by then every replica has had the bad data for weeks.

**Q3. The restore worked, but the app is slow on the new instance. Why? (Less important: this comes from AWS's documentation, and no posting names it)**

*Spoken:* "On RDS, a restored volume keeps loading its data in the background, so first reads are slow. I'd also check that it has the old parameter group and not the default one."

*Detail:* Read the big tables once before users arrive. If the data was loaded with `pg_dump`, run `ANALYZE`, because a fresh load may have no statistics yet ([PG: pg_dump guide](https://www.postgresql.org/docs/current/backup-dump.html)).

**Q4. What is a recovery timeline in PostgreSQL? (Can skip)**

*Spoken:* "It's how PostgreSQL keeps the history before a restore apart from the history after it. I'd read the docs before I touched one."

### Common wrong answers

- "Restore over the live database." You'd lose every good write since the mistake.
- "We take backups", with no answer to when one was last restored.
- Forgetting the time zone, and restoring to the wrong hour.
- Promising a time before you know the size of the database.

### Worked scenario 14: the dropped payments table

**The customer says:** "A script dropped our payments table around ten this morning. Orders are still coming in. Please help."

1. **Scope.** One table is gone. Other tables are fine, and new orders are still being saved.
2. **Stop the damage.** Turn the script off. Pause the payment job, so it doesn't keep failing or create an empty table.
3. **Narrow.** The script's own log shows the `DROP TABLE` at 10:07:41 Eastern. The database's log doesn't help, because PostgreSQL doesn't log statements by default ([PG: logging settings](https://www.postgresql.org/docs/current/runtime-config-logging.html)). Retention is 7 days, so that time is covered.
4. **Restore.** Create a new instance restored to 10:07:40, the last full second before the drop. Tell the customer it may take a while and when you'll write next.
5. **Copy back.** Move the table in two steps, so that a dump that stops halfway can't leave half a table behind:

   ```bash
   pg_dump -t payments "$RESTORED_DB" > payments.sql &&
     psql -1 -v ON_ERROR_STOP=1 -f payments.sql "$LIVE_DB"
   ```

   `-1` loads everything in one transaction. It doesn't always notice a file that was cut off. I cut dumps at 180 random places. In 99 cases, `psql` loaded part of the rows and still reported success, because a file that ends early isn't an error for it. In 83 of those, the last row even had a cut-off value, such as `pa` instead of `paid`. In the other 81, the cut-off row didn't fit the table, so `psql` stopped and loaded nothing. That's why `&&` waits for `pg_dump` to finish without an error. If you got the file from someone else, look for the line `PostgreSQL database dump complete` near its end. If it's missing, don't use the file, even if the row count looks right. If the script used `DROP ... CASCADE`, recreate the views and the foreign keys on other tables too. In my test, this command didn't bring them back.

6. **Prove and prevent.** Compare the row count and the newest payment with the payment provider's records. Payments taken after 10:07:40 must come from the provider. Then run the script as a role that doesn't own the tables, because an owner's right to drop a table can't be revoked ([PG: privileges](https://www.postgresql.org/docs/current/ddl-priv.html)). Put a restore test in the calendar.

**What to say:** "Your payments up to 10:07 are back. We didn't roll back anything else, so this morning's orders are safe. Payments after 10:07 have to be loaded from your payment provider, and I'll help with that next."

## 15. Storage full

**Importance: Less important.** Evidence: none of the 25 roles names full disks. Supabase's database posting names WAL growth, which is a common cause ([Supabase: database role](https://jobs.ashbyhq.com/supabase/f18b1173-51c3-4ff6-bcda-89f8111931f4)). A public incident report from February 2026 shows a real case ([Chatwoot: incident report](https://www.chatwoot.com/blog/incident-report-february-4)). It's worth knowing because the outage is total and one wrong move loses data.

**Key terms**

- **WAL**: PostgreSQL's change log, stored in the `pg_wal` folder.
- **Replication slot**: a bookmark that makes PostgreSQL keep WAL until a consumer has read it.
- **Temp files**: disk used by sorts and joins that don't fit in memory.
- **Storage autoscaling**: the cloud service adds disk by itself, up to a limit.

### Level 1: the core idea

Get it writing again safely. Then find what grew, because the disk will fill again if you don't.

**60-second answer**

> "When the disk is full, the database can't write, so first I get it working again. On RDS the status says storage-full, and I add storage. I choose the size with care, because I can't shrink that volume in place later. On my own server, I never delete files from the data folder, and above all not the WAL, because that can destroy the database. Then I find out what grew: a table, temp files from a huge sort, the logs, or the WAL. If it's the WAL, the usual reason is a replication slot that nobody reads any more, or archiving that keeps failing. Dropping a dead slot frees the space quickly, but whatever used it has to be set up again. Last, I add alerts at a few levels, so next time we know days before."

### Level 2: working depth

**What grew?** These work in PostgreSQL:

```sql
-- The biggest tables, with their indexes
SELECT n.nspname, c.relname,
       pg_size_pretty(pg_total_relation_size(c.oid)) AS total
FROM pg_class c
JOIN pg_namespace n ON n.oid = c.relnamespace
WHERE c.relkind IN ('r', 'm')
ORDER BY pg_total_relation_size(c.oid) DESC
LIMIT 5;

-- WAL kept for a slot. Look for active = false
SELECT slot_name, slot_type, active, wal_status,
       pg_size_pretty(pg_wal_lsn_diff(pg_current_wal_lsn(), restart_lsn)) AS retained_wal
FROM pg_replication_slots
ORDER BY restart_lsn;
```

| What grew | Safe way to free it |
|---|---|
| WAL, because of an inactive slot | `SELECT pg_drop_replication_slot('name');` once you know nobody needs it |
| WAL, because archiving fails | Fix the archiving. The files go away by themselves |
| A table full of old data | Drop an old partition, or `TRUNCATE` a table you don't need. Both free space at once ([PG: TRUNCATE](https://www.postgresql.org/docs/current/sql-truncate.html)) |
| A bloated table | Topic 8. A rebuild needs extra space first |
| Temp files | Cancel the query. The space comes back |

**The same problem in other engines**

| Engine | What happens |
|---|---|
| RDS | Status `storage-full`, and the instance may stop being available ([AWS: RDS troubleshooting](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html)) |
| MySQL | InnoDB doesn't wait. The statement fails with error 1114, "The table is full" ([MySQL: error list](https://docs.oracle.com/cd/E17952_01/mysql-errors-8.4-en/server-error-reference.html)), and is rolled back ([MySQL: InnoDB errors](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-error-handling.html)). Writes to MyISAM tables and to the binary log do wait, and MySQL checks for space every minute ([MySQL: full disk](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/full-disk.html)) |
| MongoDB Atlas | Grows by itself near 90% on many clusters ([MongoDB: Atlas autoscaling](https://www.mongodb.com/docs/atlas/cluster-autoscaling/)) |
| Aurora | The shared volume grows by itself. Temporary data on the instance's local disk is still limited by the instance size ([AWS: Aurora storage](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html)) |
| Snowflake | No disk to fill. Old versions kept for Time Travel show up on the bill ([Snowflake: storage costs](https://docs.snowflake.com/en/user-guide/data-cdp-storage-costs)) |
| DynamoDB | No disk to fill. Watch the 400 KB item limit ([DynamoDB: limits](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Constraints.html)), and 10 GB per partition key if the table has a local index ([DynamoDB: local indexes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LSI.html)) |

**Follow-up questions**

- *"Can we just delete old rows?"* Not as the first step. In PostgreSQL, a `DELETE` writes more WAL, and the space it frees usually isn't returned to the disk ([PG: routine vacuuming](https://www.postgresql.org/docs/current/routine-vacuuming.html)).
- *"Why didn't autoscaling save us?"* On RDS it needs free space at or below 10% for five minutes, and fewer than four storage changes in the past 24 hours. The previous change must also have finished optimizing, so one big load can outrun it. It also stops at the maximum you set ([AWS: storage autoscaling](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.Autoscaling.html)).

### Level 3: deep dive

- **Data disk or WAL disk?** If the data disk fills up, writes fail but the data stays intact. If the disk with the WAL fills up, PostgreSQL can stop completely ([PG: disk usage](https://www.postgresql.org/docs/current/diskusage.html)).
- **Slots have no limit by default.** `max_slot_wal_keep_size` is -1, so one dead slot can fill the disk. Setting a limit protects the primary, but a slow replica may then have to be rebuilt ([PG: replication settings](https://www.postgresql.org/docs/current/runtime-config-replication.html)). Since version 18, `idle_replication_slot_timeout` can also drop out a slot that nobody has used for a set time. It's off by default ([PG: replication settings](https://www.postgresql.org/docs/current/runtime-config-replication.html)).
- **My test:** an unused slot let `pg_wal` grow from 49 MB to 353 MB. After I dropped it, the folder went back to 65 MB.
- **Error code `53100`** means the disk is full ([PG: error codes](https://www.postgresql.org/docs/current/errcodes-appendix.html)).
- **The February 2026 incident.** Chatwoot reports that a failed blue-green deployment on RDS left a replication slot behind. It kept about 1 TB of WAL in three days, until storage hit its 2 TB autoscaling limit. The team then added alerts at 60%, 75% and 90%, and slot monitoring ([Chatwoot: incident report](https://www.chatwoot.com/blog/incident-report-february-4)).

### Interview questions

**Q1. An RDS PostgreSQL instance is `storage-full`. What are your first three steps? (Less important)**

*Spoken:* "Add storage so it can write again. Find what grew, starting with the WAL and the replication slots. Then set alerts, so we hear about it earlier."

*Detail:* Check the maximum for autoscaling, because it may have been reached. Look at the shape of the `FreeStorageSpace` graph. A steady slope means something grows all the time: kept WAL, logs, or normal table growth. A cliff means a big load or a runaway query.

**Q2. The tables add up to 200 GB, but 900 GB is used. Where is the rest? (Less important)**

*Spoken:* "Probably the WAL. I'd look at the replication slots for one that's inactive and holding hundreds of gigabytes."

*Detail:* Then check temp files, server logs, and other databases on the same instance. `pg_total_relation_size` includes indexes, so make sure they compared the right number.

**Q3. The disk is full on their own server. Can they delete the oldest files in `pg_wal`? (Less important)**

*Spoken:* "No, never by hand. PostgreSQL may need them to recover, and without them it might not start again. Let's add disk or move something else off it."

*Detail:* Safe things to move are old log files, dumps and other programs' data. Then fix the reason the WAL was kept, and PostgreSQL removes the files itself.

**Q4. How are InnoDB undo tablespaces laid out on disk? (Can skip)**

*Spoken:* "I know they grow when a transaction stays open for a long time. I'd look up the layout if I needed it."

### Common wrong answers

- "Delete the WAL files."
- "Run VACUUM FULL to free space." It needs room for a second copy of the table.
- "Autoscaling is on, so this can't happen."
- Adding disk and closing the case, so it fills again next week.

### Worked scenario 15: 200 GB of data on a full 1 TB disk

**The customer says:** "Our database went down overnight. It says the disk is full, but we only have 200 GB of data."

1. **Scope.** All writes fail. The free space graph falls in a straight line for eight days.
2. **Get it writing.** Add storage. On RDS, you must add at least 10%, and you can't reduce that volume afterwards ([AWS: storage changes](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.ModifyingExisting.html)).
3. **Narrow.** The tables really do add up to 200 GB. The slot query shows `cdc_trial`, inactive, with 760 GB of WAL.
4. **Explain.** Nine days ago the team tried a tool that copies changes into their warehouse. The trial ended and the tool was switched off, but its slot stayed. PostgreSQL has kept every change since then, in case the tool comes back.
5. **Fix.** Confirm with the team that nothing uses the slot, then drop it. The WAL shrinks after the next checkpoint.
6. **Prove and prevent.** Free space jumps back. Set `max_slot_wal_keep_size` ([AWS: slot limit](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rpg-delayed-replication.html)), alert on inactive slots, and add "remove the slot" to the checklist for ending a trial. The disk stays at its new, larger size. To shrink it later, create a blue/green deployment with less storage and switch over to it ([AWS: storage autoscaling](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.Autoscaling.html)).

**What to say:** "Your data is fine, and there's no more of it than you thought. A tool you stopped using was still listed as a reader, so the database saved every change for it. We've removed it."

## 16. The same problems in five databases

**Importance: More important** (Less important until 2026-12-23, by the same rule as failover). Evidence: 56 of 78 AWS support postings name DynamoDB, and 7 of the 25 roles name two or more of these five engines. The others name one or none of them, so go deep on the engine in the posting first.

**Key terms**

- **Replica set**: MongoDB's group of one primary and its copies.
- **Warehouse**: Snowflake's compute, which you size and pay for separately from storage.
- **Micro-partition**: the small block of a table that Snowflake reads or skips.
- **Partition key**: the DynamoDB attribute that decides where an item is stored.
- **Throttling**: the service refuses requests because they come faster than its limit.

### Level 1: the core idea

The questions stay the same in every database. Only the names and the first command change.

**60-second answer**

> "If I got a case on a database I don't know well, I'd ask the same questions as always. Is the work running or waiting? Which statement, table or key? What changed? Then I'd look up the local tool for each. In PostgreSQL I start with pg_stat_activity, in MySQL with the process list, in MongoDB with currentOp, and in Snowflake with the query profile. In DynamoDB there are no sessions to look at, so I start with the throttling reason. What I'd be careful about is assuming that things work as they do in PostgreSQL. Snowflake doesn't enforce primary keys on standard tables. MySQL's default isolation level is different. DynamoDB makes you pay for every item a scan reads. I'd say clearly what I know and what I'm checking in the documentation."

### Level 2: working depth

**First command** (sources in topics 1 and 2)

| Engine | What's happening now | Why this query is slow |
|---|---|---|
| PostgreSQL | `pg_stat_activity` | `EXPLAIN (ANALYZE, BUFFERS)` |
| MySQL | `SHOW FULL PROCESSLIST` | `EXPLAIN ANALYZE` |
| MongoDB | `db.currentOp()` | `.explain("executionStats")` |
| Snowflake | Query History | Query Profile |
| DynamoDB | CloudWatch throttle metrics | `ScannedCount` against `Count` |

**MySQL, compared with PostgreSQL**

- The default isolation level is Repeatable Read, and it locks gaps between rows ([MySQL: isolation levels](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-transaction-isolation-levels.html)).
- A lock wait timeout undoes only the last statement. A deadlock undoes the whole transaction ([MySQL: InnoDB errors](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-error-handling.html)).
- Schema changes wait for open transactions, and queries queue behind them (scenario 22).
- Old row versions go to an undo log, and purge threads clean it up ([MySQL: purge](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-purge-configuration.html)). There's no vacuum, but a long transaction holds the purge back in the same way.

**MongoDB**

- Index order follows equality, sort, range ([MongoDB: ESR](https://www.mongodb.com/docs/manual/tutorial/equality-sort-range-guideline/)).
- Outside a transaction, conflicting writes are retried for you ([MongoDB: concurrency](https://www.mongodb.com/docs/manual/faq/concurrency/)), so you see slow writes more often than blocked sessions. Inside a transaction, a conflict aborts it, and the app has to retry ([MongoDB: transaction limits](https://www.mongodb.com/docs/manual/core/transactions-production-consideration/)).
- If a secondary is down for longer than the oplog covers, it needs a full resync ([MongoDB: oplog](https://www.mongodb.com/docs/manual/core/replica-set-oplog/)).
- Each app copy can open up to 100 connections to every member ([MongoDB: connection pools](https://www.mongodb.com/docs/manual/administration/connection-pool-overview/)).

**Snowflake**

- A slow query is usually queued, reading too many partitions, or spilling to disk. Each has a different fix (scenario 20).
- Primary, foreign and unique keys aren't enforced on standard tables ([Snowflake: constraints](https://docs.snowflake.com/en/sql-reference/constraints-overview)). "Why do I have duplicates?" is therefore a fair question with a dull answer: the load ran twice.
- `UPDATE`, `DELETE` and `MERGE` on the same table wait for each other. Plain inserts mostly don't ([Snowflake: transactions](https://docs.snowflake.com/en/sql-reference/transactions)).
- Time Travel makes undoing a mistake quick, if you notice in time ([Snowflake: Time Travel](https://docs.snowflake.com/en/user-guide/data-time-travel)).

**DynamoDB**

- You design the key for the questions you'll ask. A `Scan` reads the whole table and filters afterwards ([DynamoDB: scans](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-query-scan.html)).
- One partition can serve about 1,000 write units and 3,000 read units per second, however large the table's capacity is ([DynamoDB: burst capacity](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/burst-adaptive-capacity.html)).
- Reads can be slightly old unless you ask for strong consistency ([DynamoDB: read consistency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html)).
- Restores always go to a new table ([DynamoDB: restoring a table](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery.Tutorial.html)).

**Follow-up question**

- *"You only know PostgreSQL. Why should we trust you with our database?"* "The method carries over. I'd be slower for the first few weeks, and I'd check the documentation before I changed anything." Then name one real difference you've already learned.

### Level 3: deep dive

Numbers worth recognizing. You don't need to memorize them.

| Engine | Number | Why it matters |
|---|---|---|
| MySQL | 50 seconds: row lock wait ([MySQL: InnoDB settings](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-parameters.html)) | An error at exactly 50 seconds is a lock |
| MySQL | 8 hours: idle connection closed ([MySQL: gone away](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/gone-away.html)) | The first query of the morning fails |
| MongoDB | 100 MB: memory for one aggregation stage before it uses disk ([MongoDB: limits](https://www.mongodb.com/docs/manual/reference/limits/)) | Slow sorts |
| MongoDB | 60 seconds: transaction lifetime ([MongoDB: transaction limits](https://www.mongodb.com/docs/manual/core/transactions-production-consideration/)) | Long batch transactions fail |
| MongoDB | 16 MB: largest document ([MongoDB: limits](https://www.mongodb.com/docs/manual/reference/limits/)) | Ever-growing arrays |
| Snowflake | 12 hours: default lock wait ([Snowflake: transactions](https://docs.snowflake.com/en/sql-reference/transactions)) | A blocked load looks frozen, with no error |
| Snowflake | 8: default concurrency level of a warehouse ([Snowflake: parameters](https://docs.snowflake.com/en/sql-reference/parameters)) | Queues at busy times |
| DynamoDB | 1 MB: most data per `Query` or `Scan` call ([DynamoDB: pagination](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.Pagination.html)) | "Rows are missing" because the code reads only the first page |
| DynamoDB | 400 KB: largest item ([DynamoDB: limits](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Constraints.html)) | Failed writes for big records |
| DynamoDB | 30 minutes: going above twice the table's previous peak faster than this can be throttled, even on demand ([DynamoDB: on-demand](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html)) | Launch days |

### Interview questions

**Q1. A DynamoDB customer says "it's slow". What do you ask that you wouldn't ask about PostgreSQL? (Less important)**

*Spoken:* "I'd ask for the table's key and the exact call they make. I want to know if it's a Query or a Scan, and whether they're being throttled."

*Detail:* DynamoDB's own latency metric only covers time inside the service ([DynamoDB: latency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TroubleshootingLatency.html)). If that's low, the delay is in the network, in the client's retries, or in new connections. Ask whether the code creates a new client for every request.

**Q2. A Snowflake customer finds duplicate rows in a table that has a primary key. How? (Less important)**

*Spoken:* "On a standard table, Snowflake records the primary key but doesn't enforce it. Something loaded the same rows twice. I'd find the second load, remove the duplicates, and change the load to a MERGE."

*Detail:* Look in the query history for two loads of the same file or batch. The fix has to be in the pipeline, because the table won't refuse the rows.

**Q3. A DynamoDB query returns only some of the rows, and there's no error. Why? (Less important)**

*Spoken:* "Each call returns at most 1 MB. If there's more, the answer includes a LastEvaluatedKey, and the code has to ask again from there."

*Detail:* The limit applies before the filter, so a page can even come back empty while more data remains ([DynamoDB: pagination](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.Pagination.html)). In Python, Boto3's paginator does the loop for you ([DynamoDB: Python guide](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/programming-with-python.html)).

**Q4. Can you recite the default limits of all five? (Can skip)**

*Spoken:* "No. I recognize the ones that explain an error, and I look up the rest."

### Common wrong answers

- Giving a PostgreSQL command for a DynamoDB problem.
- "NoSQL databases don't have transactions." MongoDB and DynamoDB both do.
- "Snowflake is slow, so make the warehouse bigger", before checking for queues or poor pruning.
- Pretending to know an engine you've never used.

### Worked scenario 16: throttled, with capacity to spare

**The customer says:** "DynamoDB rejects our writes. The table is on demand, so it should scale. We're only sending 3,000 small writes a second."

1. **Scope.** One table. Writes fail, reads are fine. It gets worse at the busiest time.
2. **Working or waiting?** Neither. The service is refusing requests, which is throttling.
3. **Narrow.** The error gives the reason `TableWriteKeyRangeThroughputExceeded`. That means one partition is over its limit, not the table ([DynamoDB: throttling](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/throttling-diagnosing-workflow.html)).
4. **Explain.** The partition key is the date. Every write today has the same key, so all 3,000 writes a second go to one place, and one partition can take about 1,000. On-demand mode doesn't change that limit ([DynamoDB: hot partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/throttling-key-range-limit-exceeded-mitigation.html)).
5. **Fix.** Spread today's writes over more keys. The quick fix is to add a number from 0 to 9 to the date: `2026-12-22#7`. Each key then gets about 300 writes a second. A key that already varies, such as the device ID, is better in the long run, but it means moving the data to a new table ([DynamoDB: hot partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/throttling-key-range-limit-exceeded-mitigation.html)).
6. **Prove and prevent.** The throttle metric drops to zero. The cost is that reading a full day now takes ten queries, so agree on that first. Contributor Insights shows the busiest keys, so the team can see the next one coming.

**What to say:** "The table has plenty of capacity. All of today's writes carry the same key, so they all land in one place. We need to spread them out."

## Ten more practice scenarios

Read what the customer says, then stop and talk through your own answer before you read on. The numbers are invented for practice, except where a block is marked "Real output". If the job is about one engine, treat that engine's scenarios as More important.

### Scenario 17: DynamoDB writes fail because of an index (Less important)

**The customer says:** "Checkout sometimes fails with throttling errors. The table only uses a third of its write capacity."

- **Check.** The error's reason is `IndexWriteProvisionedThroughputExceeded`, and it names an index, not the table.
- **Cause.** Last week they added a global secondary index for a dashboard and gave it 100 write units. The table has 1,000. Every table write that touches the index also needs index capacity. When the index can't keep up, DynamoDB throttles writes to the table ([DynamoDB: index back-pressure](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/gsi-throttling.html)).
- **Fix.** Raise the index's write capacity to match the writes it receives. If the reason had said `KeyRange`, more capacity wouldn't help, and the index would need a better key.
- **Prove it.** The index's write throttle metric falls to zero, and checkout errors stop.

**What to say:** "The table is fine. The new index is too small to keep up, and DynamoDB slows the table down to protect it."

### Scenario 18: MongoDB gets slow after a release (Less important)

**The customer says:** "Since Tuesday's release, our open orders screen takes eight seconds."

- **Check.** `.explain("executionStats")` shows `COLLSCAN`, `totalDocsExamined: 4000000` and `nReturned: 50`. It reads four million documents to show fifty.
- **Cause.** The new screen asks for one status, sorted by newest, with a total above 100. No index covers that.
- **Fix.** Follow equality, sort, range ([MongoDB: ESR](https://www.mongodb.com/docs/manual/tutorial/equality-sort-range-guideline/)):

  ```javascript
  db.orders.createIndex({ status: 1, createdAt: -1, total: 1 })
  ```

- **Prove it.** The plan shows `IXSCAN`, there's no separate sort step, and the documents examined are close to the fifty returned.
- **Prevent it.** Run `explain` on each new query against a copy with realistic data, before release.

**What to say:** "The new screen asks a question the database had no index for, so it read every order. I've proposed an index that puts the newest open orders first."

### Scenario 19: a MongoDB server that never catches up (Less important)

**The customer says:** "We took one server down on Saturday to add memory. It has been back since Sunday, but it isn't healthy."

- **Check.** `rs.status()` shows the member isn't a normal secondary, and its log says it's too stale. On the primary, `rs.printReplicationInfo()` shows that the oplog covers 9 hours.
- **Cause.** The server was down for 14 hours. The changes it needs have already been overwritten in the oplog, so it can't continue from where it stopped ([MongoDB: resync a member](https://www.mongodb.com/docs/manual/tutorial/resync-replica-set-member/)).
- **Fix.** It needs a full copy, called an initial sync. First check that the oplog covers more time than the copy will take. If it doesn't, enlarge it, or the copy may have to start again ([MongoDB: initial sync](https://www.mongodb.com/docs/manual/core/replica-set-sync/)). The copy puts load on the member it reads from, so do it at a quiet time. Until it's done, the set has one healthy copy fewer, so put off other maintenance.
- **Prevent it.** Make the oplog bigger. The documentation says at least 24 hours, and many teams prefer 72 ([MongoDB: replication lag](https://www.mongodb.com/docs/manual/troubleshooting/replication-lag/)). Check the window before planned work.

**What to say:** "It was away longer than the change log reaches back, so it can't catch up by itself. It needs a fresh copy, and then we should keep a longer log."

### Scenario 20: "Should we double the Snowflake warehouse?" (Less important)

**The customer says:** "Snowflake is slow this month. Should we pay for a bigger warehouse?"

Pull three slow queries from Query History before you answer.

| Query | What the history shows | Cause | Fix |
|---|---|---|---|
| A | 95 seconds in total, 80 of them queued | Too many queries at once | Move some to another warehouse, or use a multi-cluster warehouse ([Snowflake: queues](https://docs.snowflake.com/en/user-guide/performance-query-warehouse-queue)) |
| B | 400 seconds, with 60 GB spilled to remote storage | Not enough memory for one big join | A larger warehouse for this job, or smaller batches ([Snowflake: memory](https://docs.snowflake.com/en/user-guide/performance-query-warehouse-memory)) |
| C | 90 seconds, scanning 9,800 of 10,000 partitions for one day of data | It can't skip data | Filter on the date column itself, and load or cluster by date ([Snowflake: micro-partitions](https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions)) |

**What to say:** "A bigger warehouse is the right fix for one of these three. The first is waiting in line, and the third is reading a year to find a day. Let me show you both before you spend more."

### Scenario 21: a Snowflake load that hangs without an error (Less important)

**The customer says:** "Last night's MERGE usually takes four minutes. It ran for five hours, and there's no error."

- **Check.** In `QUERY_HISTORY`, nearly all of the time is in `transaction_blocked_time` ([Snowflake: QUERY_HISTORY](https://docs.snowflake.com/en/sql-reference/account-usage/query_history)). While a load is still stuck, an account administrator can run `SHOW LOCKS IN ACCOUNT` to see which transaction holds the table. Without `IN ACCOUNT`, you see only your own locks ([Snowflake: SHOW LOCKS](https://docs.snowflake.com/en/sql-reference/sql/show-locks)). The next morning, look in the `LOCK_WAIT_HISTORY` view ([Snowflake: lock history](https://docs.snowflake.com/en/sql-reference/account-usage/lock_wait_history)).
- **Cause.** Someone is running a long backfill on the same table: hundreds of updates inside one `BEGIN ... COMMIT`. `UPDATE` and `MERGE` on one table wait for each other. The default lock wait is 12 hours, so nothing fails ([Snowflake: transactions](https://docs.snowflake.com/en/sql-reference/transactions)).
- **Fix.** Ask the owner of the backfill first. If the load matters more, an administrator can end it with `SYSTEM$ABORT_TRANSACTION`, which undoes its work so far.
- **Prevent it.** Commit the backfill in small steps. Set `LOCK_TIMEOUT` to about 10 minutes for the nightly job, so that it fails loudly instead of hanging.

**What to say:** "Your load wasn't working for five hours. It was waiting for a backfill that never let go of the table."

### Scenario 22: MySQL says "Waiting for table metadata lock" (Less important)

**The customer says:** "Adding a column is supposed to be instant in MySQL. It has been running for 20 minutes, and now the site is down."

- **Check.** `SHOW FULL PROCESSLIST` shows the `ALTER TABLE` and dozens of plain `SELECT`s, all in the state `Waiting for table metadata lock`. `sys.schema_table_lock_waits` names the session that blocks them ([MySQL: table lock waits](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/sys-schema-table-lock-waits.html)).
- **Cause.** One connection shows `Sleep`, but it has an open transaction that read the table. MySQL can't change a table while a transaction is using it ([MySQL: metadata locks](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/metadata-locking.html)). The `ALTER` waits for that, and the `SELECT`s wait behind the `ALTER`.
- **Fix.** `KILL` the `ALTER` to bring the site back. Then find the owner of the sleeping connection.
- **Prevent it.** Run `SET SESSION lock_wait_timeout = 5;` before a migration. The default is one year ([MySQL: server variables](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/server-system-variables.html)).

**What to say:** "The change is instant once it starts. It couldn't start, because an old connection was still using the table, and everything queued behind it."

### Scenario 23: orders without items (Less important)

**The customer says:** "Once or twice a day we get an order with no items in it. There's no crash."

- **Check.** At the same times, the app's log shows MySQL error 1205, "Lock wait timeout exceeded". The code catches the error, logs it and carries on to `COMMIT`.
- **Cause.** On a lock wait timeout, MySQL undoes only the statement that failed, not the transaction ([MySQL: InnoDB errors](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-error-handling.html)). The order row was saved in an earlier statement. The insert of its items timed out. Then the commit saved half an order.
- **Fix.** On any database error, roll back the whole transaction and try it again.
- **Prove and prevent.** Find the broken orders with a query for orders that have no items. In a test, hold a lock in a second session and check that nothing is saved. Then look for the blocker itself, because 50 seconds is a long wait.

**What to say:** "The items failed to save, but the code finished the order anyway. It should undo everything and retry."

### Scenario 24: a MySQL replica stuck after a cleanup (Less important)

**The customer says:** "We deleted 500,000 old log rows. The replica has been behind for six hours."

- **Check.** `SHOW REPLICA STATUS` says replay is running, and the lag keeps growing. One CPU core is busy. The table has no primary key.
- **Cause.** The primary found the rows in one pass. The replica gets a list of deleted rows and has to match them. With no usable index, it scans the table again for each batch of changes ([MySQL: row searches](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/replication-features-row-searches.html)).
- **Fix.** Send reads to the primary for now. If the end isn't in sight, rebuilding the replica may be quicker than waiting.
- **Prevent it.** Give the table a primary key, delete in small batches, and look for other tables without one. The setting `sql_require_primary_key` refuses new tables that lack one ([MySQL: server variables](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/server-system-variables.html)).

**What to say:** "Without a primary key, the replica has to search the whole table again and again to find the rows you deleted. Adding a key fixes it for good."

### Scenario 25: one customer's page is slow, and nothing changed (More important)

**The customer says:** "One of our clients says the ticket list takes forever. It's instant for everyone else. We haven't changed the code in months."

- **Check.** Run the same query for a normal account and for this one, and compare the plans. They're the same plan. **Real output** (trimmed):

  ```text
  Limit (actual time=62.297..62.299 rows=20 loops=1)
    ->  Index Scan Backward using tickets_created_idx on tickets
          Filter: (account_id = 500)
          Rows Removed by Filter: 1980000
  Execution Time: 62.307 ms
  ```

  For a busy account, the same plan removed 1,940 rows and took 0.06 ms.
- **Cause.** The database walks through all tickets from newest to oldest and keeps the ones for this account, until it has 20. A busy account has 20 recent ones. This account stopped opening tickets long ago, so the walk passes 1.98 million rows that belong to others. The code didn't change, but the data did.
- **Fix.** An index that starts with the account: `(account_id, created_at DESC)`. In my test, both accounts then took under 0.01 ms.
- **Prove it.** Read the plan again, because the planner may ignore the new index. In another test, each account held 2% of 2 million rows. The planner kept walking the old index, because it expected to meet 20 matching rows quickly. Adding the other columns the page needs, with `INCLUDE (id, status)`, made the new index cheap enough to win.
- **Prevent it.** When you test a list page, include an account with only old data.

**What to say:** "The page looks through everyone's newest tickets until it finds this client's. They haven't opened one in a long time, so it looks through almost all of them. A better index goes straight to theirs."

### Scenario 26: a sale, 1,500 functions and one database (More important)

**The customer says:** "During our flash sale, the database refused connections. Please raise max_connections to 5,000."

- **Check.** The error is "remaining connection slots are reserved", so it's the server's limit, which is 800. The app runs as serverless functions. At the peak, 1,500 ran at once, and each one wanted its own connection. Most of the connections that got in were idle.
- **Cause.** Each function keeps a connection for its whole life but uses it for a few milliseconds.
- **Fix.** Put a proxy such as RDS Proxy between the functions and the database, so many functions share a few connections ([AWS: RDS Proxy](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html)).
- **The catch.** After the change, the count barely drops. The code runs `SET timezone = ...` on every connection, and in PostgreSQL that pins the function to one database connection. Use `SET LOCAL` inside the transaction, or make it the role's default ([AWS: proxy pinning](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy-pinning.html)).
- **Prove it.** Load-test with 1,500 functions, and watch both the database connections and the number of pinned sessions.

**What to say:** "I wouldn't go to 5,000. Each connection costs memory, and most of yours are idle. If the functions share connections, the limit you have now is enough."

## More topics interviews ask about

The second round compared the reports and postings with this guide and found 15 gaps. Each one is now a topic on the practice site, with a spoken answer, follow-up questions, checks and commands. This table says why it's there and gives the one idea to remember. Open `site/interview.html?guide=db` and look for the name in the last column.

| Topic | Importance | Evidence | The idea to remember | On the site |
|---|---|---|---|---|
| What happens when a query runs | More important | 27 reports ask for database basics, and 8 ask how one engine is built | Connect, parse, plan, run. A change is safe as soon as the change log on disk has it. The table's file can follow later | What happens when you run a query |
| Which kind of database fits | More important | 2 reports. AWS tells early-career candidates to practice exactly this out loud ([Interviewer: AWS, 2021](https://aws.amazon.com/blogs/training-and-certification/landing-your-early-cloud-career-role-blog-2-solidifying-your-technical-toolkit-for-your-interview/)) | Start from the questions the app asks, not from the product name | Which kind of database, and why |
| Joins, and rows that go missing | More important | 36 reports name SQL, and 12 of 25 roles do | After a `LEFT JOIN`, a filter such as `where o.status = 'paid'` drops the rows without a match. Put it into `ON` to keep them. `where o.id is null` is the exception: it finds them | Joins, and rows that go missing |
| Grouping and duplicates | More important | Same as above. One candidate describes a technical round fully on SQL, with duplicate rows to remove | Group by what should be unique, and keep groups with more than one row | Grouping, and finding duplicates |
| The app can't connect | More important | 8 roles name connections. 51 reports name networking | Timed out: no answer came back, so check the address, the firewall rules and the network. Refused: the machine answered, but the database isn't running or doesn't listen there. Password error: the network works | The app can't connect |
| High CPU and no slow query | More important | One report describes a slow server with no long query in sight. In another, the candidate told how an installer used 90% of the CPU | Count calls: a 3 ms query that runs 9 million times an hour is the problem | High CPU, with or without a slow query |
| Building a replica | More important | The hands-on task in 6 reports | Copy the data, and note the place in the change log where the copy was made. The replica follows the log from there. Then change a row on the primary and check that it arrives | How replication works, and building a replica |
| Moving a database | More important for AWS, Less important elsewhere | Named in AWS's posting for its database role ([AWS: Seoul database role](https://www.amazon.jobs/en/jobs/10629585/cloud-support-engineer-databases)) and in 3 reports | Copy everything and keep the copy up to date. Check row counts, indexes, users and very long texts before you switch. Then stop the writes, set the ID counters, and move the app | Moving a database |
| Login, permission and encryption errors | Less important | 5 reports name connection problems | The server's log knows more than the message the app gets | Login, permission and encryption errors |
| Reading `iostat` and `vmstat`, and memory | Less important | 2 reports hand the candidate raw output, and 3 name memory | Say what's normal, what isn't, and what you'd look at next | Reading iostat and vmstat; Memory and swap |
| Upgrades | Less important | 1 report, and part of the daily work | First test that the add-ons (extensions) work with the new version. Refresh the statistics afterwards | Upgrading the database |
| Changing a table that is in use | Less important | GitLab's database reliability engineers review such changes ([Interviewer: GitLab job page](https://handbook.gitlab.com/job-description-library/engineering/infrastructure/database-reliability-engineer/)) | The quick change waits behind one long query, and everyone else waits behind the change. Set a lock timeout | Changing a table that is in use |
| Damaged data | Less important | One interviewer of senior administrators names it ([Interviewer: D'Antoni, 2021](https://joeydantoni.com/2021/05/19/senior-sql-server-dba-job-interview-questions-2021/)) | Stop the database and copy its files before you repair anything | Damaged data |
| ACID, keys and normalization | Less important | 3 reports ask about ACID or the kinds of keys, and one commenter who says they hired for AWS names normalization ([Interviewer: AWS commenter, 2019](https://www.teamblind.com/post/Amazon-On-site-Interview-Cloud-Support-Associate-Database-role-z7WF3oUq)) | Say what each one protects you from, with an example | Transactions and ACID; Keys, rules and normalization |
| SQL Server and Oracle words | Less important | 6 reports are from Microsoft and 6 from Oracle. Two AWS candidates name SQL Server's `tempdb`, where it keeps temporary data | The ideas are the same. Learn what each calls its log, its plans and its waits | The same thing in four relational databases |

Two more things come up mostly at one employer, so a sentence each is enough:

- **Alerts.** Alert on what users feel, such as slow or failed requests, and not on every busy server. GitLab's job page asks for alerts on symptoms ([Interviewer: GitLab job page](https://handbook.gitlab.com/job-description-library/engineering/infrastructure/database-reliability-engineer/)).
- **After an incident.** Write what happened, why, and what will prevent it, without blaming a person. The same page calls these blameless reviews. The site has a whole guide on incidents, with role plays: `site/interview.html?guide=incident`.

**Linux and networking** have their own guides on the site: `site/interview.html?guide=linux` and `site/interview.html?guide=network`. Study both for a database job as well. Linux or operating systems are named in 53 of the 116 reports, and networking in 51.

**A drill for the phone screen.** The site's Databases guide ends its commands part with 33 short tasks: 12 small queries to write, 13 questions to answer in one line, and 8 times "where do you look?". Open `site/interview.html?guide=db#drill`, say your answer, then check it. I ran all the queries on small tables.

## What you can skip

None of the 25 postings, the employer guides or the candidate reports I found asks for these. Look them up if you ever need them.

- PostgreSQL internals: wraparound arithmetic, predicate locks, the planner's cost formulas, the full table of lock modes, and WAL position arithmetic.
- MySQL internals: the lock codes in InnoDB's deadlock report, and the layout of undo tablespaces.
- Snowflake hybrid tables, and DynamoDB's strongly consistent mode for global tables.
- MongoDB's election protocol, beyond "the members vote, and it normally takes 12 seconds or less".

Cluster tools are a special case. Only Percona names them: Galera, ProxySQL and Orchestrator for MySQL, and Patroni and Repmgr for PostgreSQL. Learn them if you apply there.

**Coding is not on this list.** No posting among the 25 roles asks for algorithms, but two AWS postings for developer services do, and 18 of 116 candidates had a short coding task. 10 of those 18 are about campus hires, associates or interns. Hard puzzles are rare. So it's Less important: be able to write one short program out loud, and ask the recruiter if there's a coding part.

## What this guide rests on

- **Tested by me:** every PostgreSQL query, every Python snippet and every block marked "Real output", on PostgreSQL 16.15 with made-up data. A laptop with everything in memory is much faster than a busy server, so trust the comparisons more than the times.
- **Checked by others, first round:** five separate AI agents each took a part of this guide and tried to prove it wrong, using the cited pages and their own PostgreSQL servers. They reported 84 problems. I checked each one and corrected the guide. Separately, a research run put 25 claims about hiring pages, slow queries and N+1 to three votes each, and all 25 held.
- **Checked by others, second round:** another research run read 22 pages about interviews and put 25 claims to three votes each. 24 held. The one that fell gave the interview stages for GitLab's database reliability engineers. Then five agents checked the new practice material on the site and reported 125 problems. A sixth read the newest parts of the site and of this guide, and sent 19 findings. I checked all of them too, and corrected both. The [fact checks](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/database-troubleshooting-2026-12-22/fact-checks.md) list both rounds.
- **From documentation only:** the MySQL, MongoDB, Snowflake, DynamoDB and RDS material. I didn't run any of it.
- **Version differences:** the PostgreSQL documentation I cite is for version 19. I say so in the text where 18 or 19 changed something.
- **Weak:** anything marked "weak evidence", and most of the 116 candidate reports. I saw 77 of them only as search summaries, and nearly all are anonymous. One project wiki on pool sizes is weak too.
- **My judgment:** the importance tags, the ranking, and rules of thumb such as "ten times apart". Where a rule is mine, the text says so.
- **Not found:** a detailed first-hand account of an interview for AWS's database role since 2022, and anyone who says how they prepared for it. The 24 claims that held come from nine pages dated 2018 to 2024, eight of them by people who hire. If you meet a newer account, trust it over my tags.
- **Not readable:** Glassdoor, Reddit, Medium and several other sites refuse automated readers. I didn't work around that. If you open Glassdoor yourself, start with [AWS Cloud Support Engineer](https://www.glassdoor.com/Interview/Amazon-Web-Services-Cloud-Support-Engineer-Interview-Questions-EI_IE7470741.0,19_KO20,42.htm) and sort by date.
- **No leaked questions.** I describe the types of question and wrote every practice question and scenario myself.

## Sources

<details>
<summary>Every page cited above, by type. I opened each one on 2026-12-22, except the Glassdoor pages.</summary>

**How employers interview, and job postings**

- [PostHog: support hiring](https://posthog.com/handbook/people/hiring-process/support-hiring)
- [GitLab: support interviews](https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/)
- [GitLab: database workflow](https://handbook.gitlab.com/handbook/support/workflows/investigate_db_perf_issues/)
- [GitLab: PostgreSQL support page](https://docs.gitlab.com/administration/troubleshooting/postgresql/)
- [Percona: careers](https://www.percona.com/careers/)
- [Cockroach Labs: interview process](https://www.cockroachlabs.com/careers/open-interview/)
- [AWS: how we hire](https://aws.amazon.com/careers/how-we-hire/)
- [Elastic: how we hire](https://www.elastic.co/careers/how-we-hire)
- [Snowflake: hiring process](https://careers.snowflake.com/us/en/gethired)
- [MongoDB: technical services work](https://www.mongodb.com/company/blog/culture/solving-complex-technical-challenges-mongodbs-technical-services-team) (opened on 2026-12-23)
- [Percona: MongoDB role](https://jobs.ashbyhq.com/percona/412f18cf-9329-4b74-89fa-7fae7aee022f)
- [Supabase: database role](https://jobs.ashbyhq.com/supabase/f18b1173-51c3-4ff6-bcda-89f8111931f4)
- [Percona: MySQL role](https://jobs.ashbyhq.com/percona/e2c7b0ce-e95e-45fe-8462-03a4e67460f7)
- [Percona: PostgreSQL role](https://jobs.ashbyhq.com/percona/d49c11d8-3762-4c2b-8bc5-a7a84c74e6d6)
- [Supabase: support role](https://jobs.ashbyhq.com/supabase/e4e3ccb7-7b7d-42a2-be0f-26cbb5ae4abd)
- [PlanetScale: support role](https://job-boards.greenhouse.io/planetscale/jobs/4417171009)
- [LanceDB: support role](https://jobs.ashbyhq.com/lancedb/2fa13bf0-6f20-4ef0-a2d9-120018b7ee02)
- [Databricks: McLean support role](https://databricks.com/company/careers/open-positions/job?gh_jid=8798215002)
- [Databricks: McLean solutions role](https://databricks.com/company/careers/open-positions/job?gh_jid=8589172002)
- [AWS: Arlington role](https://www.amazon.jobs/en/jobs/10603038/adc-engineer-i-amazon-dedicated-cloud-engineering-support-engineering)
- [AWS: Mexico City developer role](https://www.amazon.jobs/en/jobs/10604685/cloud-support-engineer-developer-and-mobile-services-aws-support-engineering)
- [AWS: Seoul developer role](https://www.amazon.jobs/en/jobs/10629571/cloud-support-engineer-development-mobile-services)
- [AWS: Seoul database role](https://www.amazon.jobs/en/jobs/10629585/cloud-support-engineer-databases)
- [AWS: Seattle support role](https://www.amazon.jobs/en/jobs/10624935/support-engineer-iii-ext)
- [AWS: Australia analytics role](https://www.amazon.jobs/en/jobs/10632666/cloud-support-engineer-analytics)

**What people who interview write (blogs and forum posts, one person's view each)**

- [Interviewer: PropelAuth, 2024](https://www.propelauth.com/post/interview-dungeon-master)
- [Interviewer: Magnusson, 2023](https://buttondown.com/supportnotes/archive/hiring-support-engineers-the-interview-process)
- [Interviewer: Cockroach Labs, 2019](https://github.com/cockroachlabs/open-sourced-interview-process)
- [Interviewer: Botros, 2018](https://blog.dbsmasher.com/2018/06/09/hiring.html)
- [Interviewer: Percona, 2021](https://www.percona.com/blog/the-most-important-skills-for-an-sre-dbre-or-dba/)
- Interviewer: a public list for database administrators, 2019 (no link: the address holds a private person's handle)
- [Interviewer: Little, 2020](https://www.red-gate.com/blog/database-devops/overcome-the-top-3-mistakes-in-preparing-for-a-dba-interview/)
- [Interviewer: Ozar and readers, 2020](https://www.brentozar.com/archive/2020/04/whats-your-favorite-sql-server-interview-question-heres-mine/)
- [Interviewer: D'Antoni, 2021](https://joeydantoni.com/2021/05/19/senior-sql-server-dba-job-interview-questions-2021/)
- [Interviewer: GitLab job page](https://handbook.gitlab.com/job-description-library/engineering/infrastructure/database-reliability-engineer/)
- [Interviewer: AWS, 2021](https://aws.amazon.com/blogs/training-and-certification/landing-your-early-cloud-career-role-blog-2-solidifying-your-technical-toolkit-for-your-interview/)
- [Interviewer: AWS commenter, 2019](https://www.teamblind.com/post/Amazon-On-site-Interview-Cloud-Support-Associate-Database-role-z7WF3oUq)

**First-hand reports by candidates, opened and read**

- [Report: AWS, 2022](https://www.teamblind.com/post/Amazon-Cloud-Support-Engineer-rkJKnVDL)
- [Report: AWS Japan, new graduate](https://interviewcat.dev/p/insidestory-interviewcat/aws-support-engineer-newgrads4)
- [Report: AWS Japan, 2026](https://note.com/loyal_auk7647/n/n56b8f0a6f56d)
- [Report: first DBA job, 2020](https://www.red-gate.com/simple-talk/career/so-you-want-to-be-a-dba/)
- [Report: Postgres Professional, 2025](https://habr.com/en/companies/postgrespro/articles/969498/)
- Report: Microsoft, 2015, a personal blog (no link: the address names a private person)
- Report: employer not named, India, 2017, the same personal blog (no link: the address names a private person)
- [Report: AWS, 2019](https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-march-2019-off-campus-cloud-associate-1/)
- [Report: AWS test, 2019](https://www.geeksforgeeks.org/interview-experiences/how-to-prepare-for-amazon-aws-cloud-support-associate-on-campus-test/)
- [Report: AWS, 2023](https://www.geeksforgeeks.org/interview-experiences/aws-interview-experience-for-cloud-support-associate-on-campus/)
- [Report: AWS, 2024](https://www.geeksforgeeks.org/interview-experiences/amazon-web-services-interview-experience/)
- Report: AWS, outside the US, 2021, a personal blog (no link: the address holds a private person's handle)
- [Report: Amazon, 2020](https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-application-engineer-2/)
- [Report: Amazon, 2022](https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-support-engineer-6-month-internship/)
- [Report: Infosys, 2024](https://www.geeksforgeeks.org/interview-experiences/infosys-interview-experience-for-technology-support-specialist/)
- [Report: Rappit.io, 2024](https://www.geeksforgeeks.org/interview-experiences/rappit-io-formerly-known-as-vanenburg-interview-experience-production-support-engineer-full-time/)
- [Report: Microsoft, 2022](https://www.geeksforgeeks.org/interview-experiences/microsoft-interview-experience-for-support-engineer-2/)
- [Report: Salesforce, 2021](https://www.geeksforgeeks.org/interview-experiences/salesforce-interview-experience-for-java-support-engineer/)
- [Report: Salesforce, 2023](https://www.geeksforgeeks.org/interview-experiences/salesforce-interview-experience-for-technical-support-engineer-intern-on-campus/)
- Report: Google, 2020, a personal blog (no link: the address names a private person)
- [Report: Google, 2021](https://www.teamblind.com/post/cloud-tse-troubleshooting-questions-vjvmnqsj)
- [Report: Nutanix, 2024](https://www.geeksforgeeks.org/interview-experiences/nutanix-interview-experience-systems-reliability-engineer-2025/)
- [Report: NetApp, 2020](https://www.geeksforgeeks.org/interview-experiences/netapp-interview-experience/)

**Practice**

- [SadServers: scenarios](https://sadservers.com/scenarios)

**Weak evidence: anonymous reports, seen only as search summaries**

- [Glassdoor: Snowflake](https://www.glassdoor.com/Interview/Snowflake-Cloud-Support-Engineer-Interview-Questions-EI_IE928471.0,9_KO10,32.htm)
- [Glassdoor: AWS](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29_IP2.htm)
- [Glassdoor: MongoDB](https://www.glassdoor.com/Interview/MongoDB-Technical-Services-Engineer-Interview-Questions-EI_IE433703.0,7_KO8,35.htm)

**Incident reports and project advice**

- [GitLab: 2017 outage](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/)
- [Chatwoot: incident report](https://www.chatwoot.com/blog/incident-report-february-4)
- [HikariCP: pool sizing wiki](https://github.com/brettwooldridge/HikariCP/wiki/About-Pool-Sizing)

**PostgreSQL documentation (PG)**

- [PG: activity views](https://www.postgresql.org/docs/current/monitoring-stats.html)
- [PG: pg_stat_statements](https://www.postgresql.org/docs/current/pgstatstatements.html)
- [PG: EXPLAIN guide](https://www.postgresql.org/docs/current/using-explain.html)
- [PG: EXPLAIN command](https://www.postgresql.org/docs/current/sql-explain.html)
- [PG: memory settings](https://www.postgresql.org/docs/current/runtime-config-resource.html)
- [PG: planner costs](https://www.postgresql.org/docs/current/runtime-config-query.html)
- [PG: auto_explain](https://www.postgresql.org/docs/current/auto-explain.html)
- [PG: version 18 notes](https://www.postgresql.org/docs/current/release-18.html)
- [PG: version 19 notes](https://www.postgresql.org/docs/current/release-19.html)
- [PG: expression indexes](https://www.postgresql.org/docs/current/indexes-expressional.html)
- [PG: index types](https://www.postgresql.org/docs/current/indexes-types.html)
- [PG: multicolumn indexes](https://www.postgresql.org/docs/current/indexes-multicolumn.html)
- [PG: CREATE INDEX](https://www.postgresql.org/docs/current/sql-createindex.html)
- [PG: DROP INDEX](https://www.postgresql.org/docs/current/sql-dropindex.html)
- [PG: pg_trgm](https://www.postgresql.org/docs/current/pgtrgm.html)
- [PG: operator classes](https://www.postgresql.org/docs/current/indexes-opclass.html)
- [PG: index-only scans](https://www.postgresql.org/docs/current/indexes-index-only-scans.html)
- [PG: autovacuum settings](https://www.postgresql.org/docs/current/runtime-config-vacuum.html)
- [PG: planner statistics](https://www.postgresql.org/docs/current/planner-stats.html)
- [PG: locks](https://www.postgresql.org/docs/current/explicit-locking.html)
- [PG: lock settings](https://www.postgresql.org/docs/current/runtime-config-locks.html)
- [PG: routine vacuuming](https://www.postgresql.org/docs/current/routine-vacuuming.html)
- [PG: REPACK](https://www.postgresql.org/docs/current/sql-repack.html)
- [PG: version 18 vacuuming](https://www.postgresql.org/docs/18/routine-vacuuming.html)
- [PG: consistency checks](https://www.postgresql.org/docs/current/applevel-consistency.html)
- [PG: PREPARE](https://www.postgresql.org/docs/current/sql-prepare.html)
- [PG: pg_dump guide](https://www.postgresql.org/docs/current/backup-dump.html)
- [PG: foreign keys](https://www.postgresql.org/docs/current/ddl-constraints.html)
- [PG: concurrency](https://www.postgresql.org/docs/current/mvcc-intro.html)
- [PG: admin functions](https://www.postgresql.org/docs/current/functions-admin.html)
- [PG: session functions](https://www.postgresql.org/docs/current/functions-info.html)
- [PG: pg_locks](https://www.postgresql.org/docs/current/view-pg-locks.html)
- [PG: ALTER TABLE](https://www.postgresql.org/docs/current/sql-altertable.html)
- [PG: SELECT](https://www.postgresql.org/docs/current/sql-select.html)
- [PG: TRUNCATE](https://www.postgresql.org/docs/current/sql-truncate.html)
- [PG: retrying](https://www.postgresql.org/docs/current/mvcc-serialization-failure-handling.html)
- [PG: isolation](https://www.postgresql.org/docs/current/transaction-iso.html)
- [PG: connection settings](https://www.postgresql.org/docs/current/runtime-config-connection.html)
- [PG: how connections work](https://www.postgresql.org/docs/current/connect-estab.html)
- [PG: version 17 notes](https://www.postgresql.org/docs/17/release-17.html)
- [PG: connection strings](https://www.postgresql.org/docs/current/libpq-connect.html)
- [PG: privileges](https://www.postgresql.org/docs/current/ddl-priv.html)
- [PG: logging settings](https://www.postgresql.org/docs/current/runtime-config-logging.html)
- [PG: client settings](https://www.postgresql.org/docs/current/runtime-config-client.html)
- [PG: error codes](https://www.postgresql.org/docs/current/errcodes-appendix.html)
- [PG: standby servers](https://www.postgresql.org/docs/current/warm-standby.html)
- [PG: replication settings](https://www.postgresql.org/docs/current/runtime-config-replication.html)
- [PG: hot standby](https://www.postgresql.org/docs/current/hot-standby.html)
- [PG: failover](https://www.postgresql.org/docs/current/warm-standby-failover.html)
- [PG: archiving and PITR](https://www.postgresql.org/docs/current/continuous-archiving.html)
- [PG: disk usage](https://www.postgresql.org/docs/current/diskusage.html)

**MySQL 8.4 manual, hosted by Oracle**

- [MySQL: slow query log](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/slow-query-log.html)
- [MySQL: EXPLAIN output](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/explain-output.html)
- [MySQL: EXPLAIN](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/explain.html)
- [MySQL: type conversion](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/type-conversion.html)
- [MySQL: multicolumn indexes](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/multiple-column-indexes.html)
- [MySQL: B-tree indexes](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/index-btree-hash.html)
- [MySQL: online DDL](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-online-ddl-operations.html)
- [MySQL: persistent statistics](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-persistent-stats.html)
- [MySQL: ANALYZE TABLE](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/analyze-table.html)
- [MySQL: InnoDB settings](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-parameters.html)
- [MySQL: lock waits view](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/sys-innodb-lock-waits.html)
- [MySQL: thread states](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/general-thread-states.html)
- [MySQL: metadata locks](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/metadata-locking.html)
- [MySQL: server variables](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/server-system-variables.html)
- [MySQL: deadlock detection](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-deadlock-detection.html)
- [MySQL: handling deadlocks](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-deadlocks-handling.html)
- [MySQL: locks by statement](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-locks-set.html)
- [MySQL: isolation levels](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-transaction-isolation-levels.html)
- [MySQL: InnoDB errors](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-error-handling.html)
- [MySQL: error list](https://docs.oracle.com/cd/E17952_01/mysql-errors-8.4-en/server-error-reference.html)
- [MySQL: purge](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-purge-configuration.html)
- [MySQL: consistent reads](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/innodb-consistent-read.html)
- [MySQL: too many connections](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/too-many-connections.html)
- [MySQL: 8.0.24 notes](https://docs.oracle.com/cd/E17952_01/mysql-8.0-relnotes-en/news-8-0-24.html)
- [MySQL: gone away](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/gone-away.html)
- [MySQL: replica status](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/show-replica-status.html)
- [MySQL: row searches](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/replication-features-row-searches.html)
- [MySQL: replica options](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/replication-options-replica.html)
- [MySQL: binary log options](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/replication-options-binary-log.html)
- [MySQL: full disk](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/full-disk.html)
- [Percona: pt-table-checksum](https://docs.percona.com/percona-toolkit/pt-table-checksum.html)
- [MySQL: table lock waits](https://docs.oracle.com/cd/E17952_01/mysql-8.4-en/sys-schema-table-lock-waits.html)

**MongoDB documentation**

- [MongoDB: currentOp](https://www.mongodb.com/docs/manual/reference/method/db.currentOp/)
- [MongoDB: currentOp fields](https://www.mongodb.com/docs/manual/reference/command/currentop/)
- [MongoDB: profiler](https://www.mongodb.com/docs/manual/tutorial/manage-the-database-profiler/)
- [MongoDB: analyze a query](https://www.mongodb.com/docs/manual/tutorial/analyze-query-plan/)
- [MongoDB: performance](https://www.mongodb.com/docs/manual/administration/performance-tuning/)
- [MongoDB: ESR](https://www.mongodb.com/docs/manual/tutorial/equality-sort-range-guideline/)
- [MongoDB: limits](https://www.mongodb.com/docs/manual/reference/limits/)
- [MongoDB: query plans](https://www.mongodb.com/docs/manual/core/query-plans/)
- [MongoDB: $in](https://www.mongodb.com/docs/manual/reference/operator/query/in/)
- [MongoDB: read preference](https://www.mongodb.com/docs/manual/core/read-preference/)
- [MongoDB: arbiters](https://www.mongodb.com/docs/manual/core/replica-set-arbiter/)
- [MongoDB: concurrency](https://www.mongodb.com/docs/manual/faq/concurrency/)
- [MongoDB: transaction limits](https://www.mongodb.com/docs/manual/core/transactions-production-consideration/)
- [MongoDB: transactions in apps](https://www.mongodb.com/docs/manual/core/transactions-in-applications/)
- [MongoDB: read isolation](https://www.mongodb.com/docs/manual/core/read-isolation-consistency-recency/)
- [MongoDB: connection pools](https://www.mongodb.com/docs/manual/administration/connection-pool-overview/)
- [MongoDB: pool tuning](https://www.mongodb.com/docs/manual/tutorial/connection-pool-performance-tuning/)
- [MongoDB: replica set troubleshooting](https://www.mongodb.com/docs/manual/tutorial/troubleshoot-replica-sets/)
- [MongoDB: replication lag](https://www.mongodb.com/docs/manual/troubleshooting/replication-lag/)
- [MongoDB: elections](https://www.mongodb.com/docs/manual/core/replica-set-elections/)
- [MongoDB: rollbacks](https://www.mongodb.com/docs/manual/core/replica-set-rollbacks/)
- [MongoDB: initial sync](https://www.mongodb.com/docs/manual/core/replica-set-sync/)
- [MongoDB: oplog](https://www.mongodb.com/docs/manual/core/replica-set-oplog/)
- [MongoDB: resync a member](https://www.mongodb.com/docs/manual/tutorial/resync-replica-set-member/)
- [MongoDB: Atlas restore](https://www.mongodb.com/docs/atlas/backup/cloud-backup/restore-from-continuous/)
- [MongoDB: write concern](https://www.mongodb.com/docs/manual/reference/write-concern/)
- [MongoDB: Atlas PITR](https://www.mongodb.com/docs/atlas/recover-pit-continuous-cloud-backup/)
- [MongoDB: Atlas autoscaling](https://www.mongodb.com/docs/atlas/cluster-autoscaling/)

**Snowflake documentation**

- [Snowflake: QUERY_HISTORY](https://docs.snowflake.com/en/sql-reference/account-usage/query_history)
- [Snowflake: query profile](https://docs.snowflake.com/en/user-guide/ui-snowsight-activity)
- [Snowflake: micro-partitions](https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions)
- [Snowflake: clustering keys](https://docs.snowflake.com/en/user-guide/tables-clustering-keys)
- [Snowflake: transactions](https://docs.snowflake.com/en/sql-reference/transactions)
- [Snowflake: SHOW LOCKS](https://docs.snowflake.com/en/sql-reference/sql/show-locks)
- [Snowflake: lock history](https://docs.snowflake.com/en/sql-reference/account-usage/lock_wait_history)
- [Snowflake: storage costs](https://docs.snowflake.com/en/user-guide/data-cdp-storage-costs)
- [Snowflake: queues](https://docs.snowflake.com/en/user-guide/performance-query-warehouse-queue)
- [Snowflake: memory](https://docs.snowflake.com/en/user-guide/performance-query-warehouse-memory)
- [Snowflake: parameters](https://docs.snowflake.com/en/sql-reference/parameters)
- [Snowflake: failover groups](https://docs.snowflake.com/en/user-guide/account-replication-failover-failback)
- [Snowflake: Time Travel](https://docs.snowflake.com/en/user-guide/data-time-travel)
- [Snowflake: Fail-safe](https://docs.snowflake.com/en/user-guide/data-failsafe)
- [Snowflake: constraints](https://docs.snowflake.com/en/sql-reference/constraints-overview)

**DynamoDB documentation**

- [DynamoDB: throttling](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/throttling-diagnosing-workflow.html)
- [DynamoDB: hot partitions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/throttling-key-range-limit-exceeded-mitigation.html)
- [DynamoDB: index back-pressure](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/gsi-throttling.html)
- [DynamoDB: query results](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.Other.html)
- [DynamoDB: pagination](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Query.Pagination.html)
- [DynamoDB: Python guide](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/programming-with-python.html)
- [DynamoDB: scans](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-query-scan.html)
- [DynamoDB: local indexes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/LSI.html)
- [DynamoDB: burst capacity](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/burst-adaptive-capacity.html)
- [DynamoDB: on-demand](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html)
- [DynamoDB: limits](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Constraints.html)
- [DynamoDB: latency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/TroubleshootingLatency.html)
- [DynamoDB: BatchGetItem](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_BatchGetItem.html)
- [DynamoDB: transactions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transaction-apis.html)
- [DynamoDB: read consistency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html)
- [DynamoDB: optimistic locking](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/DynamoDBMapper.OptimisticLocking.html)
- [DynamoDB: metrics](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/metrics-dimensions.html)
- [DynamoDB: global tables](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/V2globaltables_HowItWorks.html)
- [DynamoDB: after a restore](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/pointintimerecovery_restores.html)
- [DynamoDB: restoring a table](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery.Tutorial.html)
- [DynamoDB: PITR](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Point-in-time-recovery.html)

**Amazon RDS, Aurora and AWS documentation**

- [AWS: PostgreSQL triage](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/PostgreSQL.InitialTroubleshooting.html)
- [AWS: Database Insights](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/Database-Insights.html)
- [AWS: RDS limits](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Limits.html)
- [AWS: superuser role](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Appendix.PostgreSQL.CommonDBATasks.Roles.rds_superuser.html)
- [AWS: RDS Proxy](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html)
- [AWS: proxy pinning](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy-pinning.html)
- [AWS: read replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html)
- [AWS: PostgreSQL replicas](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PostgreSQL.Replication.ReadReplicas.html)
- [AWS: Multi-AZ](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZSingleStandby.html)
- [AWS: Multi-AZ failover](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html)
- [AWS: Multi-AZ cluster failover](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts-failover.html)
- [AWS: Aurora replication](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Replication.html)
- [AWS: Aurora availability](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Concepts.AuroraHighAvailability.html)
- [AWS: Aurora storage](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/Aurora.Overview.StorageReliability.html)
- [AWS: Aurora Backtrack](https://docs.aws.amazon.com/AmazonRDS/latest/AuroraUserGuide/AuroraMySQL.Managing.Backtrack.html)
- [AWS: backup retention](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_WorkingWithAutomatedBackups.BackupRetention.html)
- [AWS: point-in-time restore](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html)
- [AWS: RDS troubleshooting](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html)
- [AWS: storage autoscaling](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.Autoscaling.html)
- [AWS: slot limit](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rpg-delayed-replication.html)
- [AWS: storage changes](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIOPS.ModifyingExisting.html)
- [AWS: test your restores](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_backing_up_data_periodic_recovery_testing_data.html)
- [AWS: test your recovery plan](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_dr_tested.html)
- [AWS: recovery objectives](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/disaster-recovery-dr-objectives.html)

**Application libraries and servers**

- [SQLAlchemy: loading](https://docs.sqlalchemy.org/en/21/orm/queryguide/relationships.html)
- [SQLAlchemy: pooling](https://docs.sqlalchemy.org/en/21/core/pooling.html)
- [SQLAlchemy: pool errors](https://docs.sqlalchemy.org/en/21/errors.html)
- [Django: query optimization](https://docs.djangoproject.com/en/stable/topics/db/optimization/)
- [Django: querysets](https://docs.djangoproject.com/en/stable/ref/models/querysets/)
- [Microsoft: joining collections](https://learn.microsoft.com/en-us/ef/core/querying/single-split-queries)
- [Supabase: timeouts](https://supabase.com/docs/guides/database/postgres/timeouts)
- [Supabase: backups](https://supabase.com/docs/guides/platform/backups)
- [Django: databases](https://docs.djangoproject.com/en/stable/ref/databases/)
- [pg_repack: project page](https://reorg.github.io/pg_repack/)
- [PgBouncer: features](https://www.pgbouncer.org/features.html)
- [PgBouncer: settings](https://www.pgbouncer.org/config.html)
- [HikariCP: settings](https://github.com/brettwooldridge/HikariCP)
- [nginx: proxy timeouts](https://nginx.org/en/docs/http/ngx_http_proxy_module.html)
- [Sentry: N+1](https://docs.sentry.io/product/issues/issue-details/performance-issues/n-one-queries/)

</details>

## The 20 things to learn first

Ranked by how often job postings and candidate reports name the skill, and by how much else depends on it. "Roles" are out of the 25 in the posting survey, and "reports" are out of the 116 candidate accounts, both near the top. Everything marked "site" is on the practice site, mostly in the Databases guide: `site/interview.html?guide=db`.

| # | Be able to do this | Importance | Why it ranks here | Where |
|---|---|---|---|---|
| 1 | Work a vague complaint in six steps, out loud | More | All five published support interviews use realistic cases. 46 reports | Topic 1, and the cases on the site |
| 2 | Tell working from waiting with `pg_stat_activity` | More | It decides every step after it | Topic 1 |
| 3 | Use Linux basics: disk, memory, logs, processes, SSH | More | 53 reports, more than any other topic, and 20 roles | Site: `site/interview.html?guide=linux` |
| 4 | Explain a login that times out, from the app to the database | More | 51 reports and 14 roles name networking. 8 roles name connections | Site: "The app can't connect", and `site/interview.html?guide=network` |
| 5 | Write SQL: joins, missing rows, grouping, duplicates | More | 36 reports and 12 roles | Site: the drill at `site/interview.html?guide=db#drill`, then `site/quiz.html?topics=sql&start=1` |
| 6 | Read a plan: full scans, loops, estimated and actual rows | More | 13 roles name slow queries or tuning, and 12 reports do | Topic 2 |
| 7 | Pick a composite index, and explain why an index is ignored | More | Same 13 roles | Topic 3 |
| 8 | Tell your own stories, with the exact command or setting | More | 40 reports, 24 of them about AWS | Site: `site/behavioral.html` |
| 9 | Say which step of replication is behind, and build a replica once | More | 9 roles and 14 reports. It was the hands-on task in 6 of them | Topic 12, and the site's case "Build a replica and prove that it works" |
| 10 | Walk through a point-in-time restore, ask about RPO and RTO first, and plan a recovery drill | More | 9 roles, 7 reports and 6 interviewers. A mistake here loses data | Topic 14 |
| 11 | Tell the app's pool limit from the server's, and say what the connections are doing | More | 8 roles | Topic 10 |
| 12 | Find the session at the head of a lock chain, and end it safely | More | Half of "working or waiting". Few reports name it, so this one is my judgment | Topic 6 |
| 13 | Explain what happens when a query runs, and which kind of database fits a job | More | 27 reports ask for database basics | Site: "What happens when you run a query". How five engines differ: topic 16 |
| 14 | Write a short update to a customer | More | 20 roles name communication skills, and 6 reports describe written answers | Topic 1, question 3, and the writing exercises on the site |
| 15 | Move a database, and prove that nothing is missing | More for AWS | AWS's database posting names it, and 3 reports do | Site: "Moving a database" |
| 16 | Refresh statistics after a big load or an upgrade, and show the plan change | Less | Quick to learn, and common in pipelines | Topic 4 |
| 17 | Recognize N+1 and fix it in SQLAlchemy | Less | Easy to demonstrate if you write Python | Topic 5 |
| 18 | Say which timer fired, and why an app stays down after a failover | Less | Every slow system ends in a timeout. Failover belongs to the 9 replication roles | Topics 11 and 13 |
| 19 | Free a full disk without deleting the change log (WAL), and explain how one open transaction causes bloat | Less | The outage is total, and the wrong move is permanent | Topics 15 and 8 |
| 20 | Explain a deadlock and its retry, and fix a lost update with one `UPDATE` | Less | First topic on GitLab Support's PostgreSQL page. 2 reports name isolation levels | Topics 7 and 9 |

## Added 2026-12-24: a view, a trigger, and the copy of a table

After `64-check-developer-data.md` (number 7) three answers got one follow-up question each. The commands were run on PostgreSQL 16.

- `db#indexes`: a view stores no rows and makes nothing faster. A materialized view stores the result, and is as old as its last refresh ([PostgreSQL](https://www.postgresql.org/docs/current/rules-materializedviews.html)).
- `db#acid`: a procedure starts with `CALL`, a trigger runs by itself when rows change ([procedures](https://www.postgresql.org/docs/current/xproc.html), [triggers](https://www.postgresql.org/docs/current/trigger-definition.html)).
- `db#ddl`: how to copy a table before a change. A candidate at Epsilon was asked for it in 2026. `create table ... as select` copies the rows, but not the keys, indexes and checks. `like orders including all` copies those three, but no foreign keys and no triggers ([PostgreSQL](https://www.postgresql.org/docs/current/sql-createtableas.html), [SQL Server](https://learn.microsoft.com/en-us/sql/t-sql/queries/select-into-clause-transact-sql)).

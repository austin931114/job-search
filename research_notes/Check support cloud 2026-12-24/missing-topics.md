# Missing topics for cloud support, technical support and AWS support engineers (2026-12-24)

The areas that count: net, linux, web, aws, trouble, customer. The site was read from the fixed copy (commit `1059107c`). Note 63 (cloud support specialties) and note 64 (developer and data) were read on the same day, so a gap that they name is not explained again here.

**How to read the evidence**

- *Row*: a question that candidates reported, from `research_notes/Asked questions by job/` (883 rows for these jobs). Its `ref` is the item of the site that answers it.
- *New report*: an interview report that I read for this check. 203 pages come from PracHub: they are second-hand, edited with AI, and the date is the month they give. Address: https://prachub.com/interview-experiences/ + name.
- *Glassdoor, search text*: Glassdoor refuses automated readers. I only saw what a search engine shows of the page, so I can't check the exact wording.
- *Postings*: 139 different texts from 56 companies, open in December 2026. 16 texts are from Amazon, 123 from 55 other companies. A count means that I read the matched lines.
- *missing*: nothing answers it. *thin*: named, but without cause, check or fix, or without an answer to the first follow-up. *covered*: a candidate who learned the text passes the question and one follow-up.
- *must have*: several independent reports for these jobs, or one report and many postings, and a candidate without it fails a question. *useful*: some evidence. *skip*: rare, trivia, or another job.

**Update, same day:** G1 and G2 are on the site now, as `linux#java` and `web#lamp` in the topic CPU, memory and load. The TCP header and single sign-on to AWS accounts followed, as one follow-up each in `network#handshake` and `web#sso`. Then came G4 (`web#ai-slow`), G5 (`incident#inc-lead`), G6 (`support#u-identity`), G7 (`network#switch`), G8 (`web#sqs`) and G11 (`support#r-tickets`). Last came G9, as two follow-ups in `network#bgp`, and the mail and file ports of G10, as one line in `network#ports` (commit `e20d2793`). The other two lines of G10 are open: the layer of a firewall, and the names policy-based and route-based VPN. One new row in the question bank, `rq-aws-support-350` (VLANs, G7), uses a report that review 70 (`research/70-plan-review-support.md`, section 8) counts as unseen when it tests the plans. This note describes the site before that. Four things were wrong here and are corrected below: the date of the LAMP review (December 2021, not October 2025), a second Java report from HP that I could not confirm, the commands that were "not run", and the Verkada reports on VLANs (G7).

## 1. The short list

| | Gap | Area, topic | Site today | Rank |
|---|---|---|---|---|
| G1 | A Java app hangs, is slow or runs out of memory (thread dump, heap dump) | linux, process | missing | must have (software companies), useful for AWS |
| G2 | A web server with PHP and a database is slow (LAMP); how Nginx works | net, http | thin | must have |
| G11 | A take-home with the company's own product: test environment, documentation, a small data task | customer, reply | thin (`support#r-tickets` teaches the replies) | useful, first of the useful ones for software companies |
| G3 | dropped: the live plans hold these questions | | | |
| G4 | Support for an AI product: slow, cut off, 429 or 503 | web, api | thin | useful |
| G5 | When an incident becomes a problem; kinds of change | trouble, incident | text is there (`it-tickets`), in neither plan | useful, small |
| G6 | Confirm who is calling before you help | customer, roleplay | thin | useful |
| G7 | VLAN, trunk, spanning tree | net, ip | thin | useful, must have for Networking |
| G8 | A queue or a stream | aws, messages | thin | useful |
| G9 | How BGP chooses a path; iBGP and eBGP | net, hybrid | thin | useful for Networking only |
| G10 | Ports of mail and file transfer; the layer of a firewall | net, tcp and ip | thin | useful, single lines |

G1 to G11 (without G3) are not in note 63 or 64, except that note 63 names VLAN and Kinesis with a verdict. Part 3 holds my evidence for the gaps that note 63 names. The most asked questions of all three jobs are answered on the site: see part 4.

## 2. New gaps, one by one

### G1. must have: a Java app hangs, is slow or runs out of memory

- **Area and place:** `linux`, topic `process` (more important in both plans), as one new question. Add a follow-up "And if it's a Java app?" to `linux#strace` as well, and add the words thread dump, heap dump and garbage collection to the terms. No question in the six areas is about a Java program, so there is nothing to widen.
- **Verdict:** missing.
- **Searched on the site:** thread dump, heap dump, java hangs, jstack, jcmd, jmap, garbage collection, OutOfMemoryError, JVM, stack trace, memory leak.
- **Found:** thread dump, heap dump, jcmd: none. `jstack` stands once, by name only, in the quiz answer `sp-08` (`site/data/q/customers.js`, line 264: "For Java, add `jstack`"). In the six areas, JVM or garbage collection stands in 5 items, always in passing (`sup-web-cases`, `sp-08`, `network#ttl`, `network#curl` and the term `oom-killer`). Elsewhere: the term `java-heap-oom` and `spk-*` (Spark, area data), `psk-langs` in the area code (what the JVM and its heap are, and what `OutOfMemoryError: Java heap space` means), the term `stack-trace` with `web#code-read` (reading one trace). `linux#strace` explains what a hung process does, but for a Java app it mostly shows threads that wait for a lock.
- **Reports:**
  - [Atlassian, senior product support engineer, Aug 2024](https://prachub.com/interview-experiences/atlassian-senior-product-support-engineer-interview-on-jvm-and-sql-diagnostics-21122): explain how to find JVM performance problems with heap dumps and thread dumps. The clearest report: the right job, and a company whose support asks for these files.
  - Wiz, senior solutions support engineer, June 2025, [Glassdoor list](https://static-pc.glassdoor.fr/Entretien/senior-support-engineer-questions-entretien-d-embauche-SRCH_KO0,23_IP50.htm), search text only: a Linux server that runs a Java application is slow; which methods do you use to find the cause? A second report of this question, from HP in 2021, could not be confirmed and does not count.
  - Confluent, technical support engineer, [Glassdoor](https://www.glassdoor.com.au/Interview/Confluent-Technical-Support-Engineer-Interview-Questions-EI_IE1048428.0,9_KO10,36.htm), page updated in Aug 2025, search text only: JVM, jar files, thread and heap dumps, memory management.
  - Two Glassdoor lists without a date, search text only: how do you troubleshoot a hang in a Java application ([list](https://clear.glassdoor.nl/Interview/senior-support-engineer-interview-questions-SRCH_KO0,23_IP86.htm)), and how do you find the thread that causes it ([list](https://clear.glassdoor.nl/Interview/technical-support-interview-questions-SRCH_KO0,17_IP69.htm)).
  - Near it: [Northern Trust, Java support engineer, Feb 2024](https://prachub.com/interview-experiences/northern-trust-java-support-engineer-interview-with-two-rounds-27269) (an hour of practical Java and PL/SQL cases), [Dataiku, technical solutions engineer, June 2024](https://prachub.com/interview-experiences/dataiku-technical-solutions-engineer-interview-with-a-take-home-exercise-24539) (deep into stack traces), [Netflix, technical support engineer, July 2025](https://prachub.com/interview-experiences/netflix-technical-support-engineer-l5-interview-with-a-flexible-recruiter-screen-24993) (Java and Spring Boot), [Elastic, cloud and platform engineer, Mar 2026](https://prachub.com/interview-experiences/elastic-cloud-and-platform-engineer-interview-on-kubernetes-and-jvm-fundamentals-37218) (JVM garbage collection), [BNY Mellon, software service engineer, Mar 2024](https://prachub.com/interview-experiences/bny-mellon-software-service-engineer-interview-on-networking-fundamentals-26348) (garbage collection).
- **Postings:** thread dumps and JVM settings: 2 of 139, JFrog twice ([one](https://join.jfrog.com/job/?job=8255858&gh_jid=8255858), [two](https://join.jfrog.com/job/?job=8264438&gh_jid=8264438)). Stack traces: 5 of 139 ([Cloudflare](https://boards.greenhouse.io/cloudflare/jobs/8329741?gh_jid=8329741), [Matillion](https://jobs.lever.co/matillion/e47bc8d9-3143-43a8-a4ca-6684c1bf921e), [Socket](https://jobs.ashbyhq.com/socket/c5a98f1a-8c17-43de-afb7-1cfb1c34cc1e), Tines, JFrog). Java as a language: 34 of 139 from 15 companies.
- **Rank, why:** must have for software companies whose product runs on Java (Atlassian, Confluent, Elastic, JFrog): several separate reports for the same job, and a candidate without the word "thread dump" has no answer. For AWS support alone: useful.

**Question:** A customer's Java app hangs. How do you find out why?

**Answer to say aloud:** "First I check with `top` if the process is busy or idle. Busy means that a thread runs in a loop, or that Java spends its time cleaning up memory. Idle means that threads wait for something. In both cases I take a thread dump: a list of all threads, with the line of code where each one is right now. `jcmd PID Thread.print` makes one. One dump is only a snapshot, so I take six of them, ten seconds apart, and compare. A thread that stands at the same line in all six is my suspect. If two threads wait for each other, the dump says so. Then I send the dumps and the version to the developers."

**Follow-up:** And if it stops with an OutOfMemoryError? "The words behind the error say which memory is full. `Java heap space` is the memory for the app's objects. Either it's too small, or the app keeps objects that it no longer needs. That's a leak, and I see it when the memory in use after a full cleanup grows from day to day. A heap dump shows which objects fill it: `jcmd PID GC.heap_dump FILE`. It can stop the app for a while, so I ask first. With `-XX:+HeapDumpOnOutOfMemoryError`, Java writes one by itself at the next crash. If there is no Java error at all, the kernel may have ended the process, and `dmesg` shows that."

**Second follow-up:** There is no `jcmd` on the server. "`kill -3 PID` doesn't end the app. It makes Java print the thread dump to its normal output, so in a container I find it in the log."

**Sources:**
- Source: https://docs.oracle.com/en/java/javase/26/troubleshoot/troubleshoot-process-hangs-loops.html | "The initial step when you diagnose a hang is to find out if the VM process is idle or consuming all available CPU cycles."
- Source: https://docs.oracle.com/en/java/javase/26/troubleshoot/troubleshoot-process-hangs-loops.html | "In some cases, it might be necessary to get a sequence of thread dumps in order to determine which threads appear to be continuously busy."
- Source: https://docs.oracle.com/en/java/javase/26/troubleshoot/troubleshoot-process-hangs-loops.html | "If a deadlock is detected, then it will be printed along with the stack trace of the threads involved in the deadlock."
- Source: https://docs.oracle.com/en/java/javase/26/troubleshoot/troubleshoot-process-hangs-loops.html | "On Linux operating systems the thread dump can also be obtained by sending a SIGQUIT to the process (command kill -QUIT pid ). In this case, the thread dump is printed to the standard output of the target process."
- Source: https://confluence.atlassian.com/kb/generating-a-thread-dump-794369342.html | "Atlassian Support typically recommends taking 6 thread dumps in 10 second intervals for a total of one minute."
- Source: https://confluence.atlassian.com/kb/generating-a-thread-dump-794369342.html | "If the JDK and jstack are not available on the server, a kill signal can be sent to the Java process to produce a thread dump."
- Source: https://docs.oracle.com/en/java/javase/21/docs/specs/man/jcmd.html | "Prints all threads with stacktraces."
- Source: https://docs.oracle.com/en/java/javase/21/docs/specs/man/jcmd.html | "Impact: High --- depends on the Java heap size and content. Request a full GC unless the -all option is specified."
- Source: https://docs.oracle.com/en/java/javase/21/troubleshoot/troubleshooting-memory-leaks.html | "To help you discover the cause, a detail message is appended to the text of the exception"
- Source: https://docs.oracle.com/en/java/javase/21/troubleshoot/troubleshooting-memory-leaks.html | "If the live set increases over time after the application has reached a stable state and is under a stable load, that could be a strong indication of a memory leak."
- Source: https://docs.oracle.com/en/java/javase/21/troubleshoot/troubleshooting-memory-leaks.html | "GC overhead limit exceeded indicates that the garbage collector (GC) is running most of the time, and the Java application is making very slow progress."
- Source: https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html | "Enables the dumping of the Java heap to a file in the current directory"
- Run: later the same day with Amazon Corretto 8, 11, 17, 21 and 25. The dump names the deadlock. `kill -3` prints it too, and the app goes on. The number behind `nid=` is hex in Java 8, 11 and 17, and decimal in 21 and 25. `jcmd` works for the user of the app; root gets an error with Java 8 and 11. Java 8 prints no `cpu=` and no `elapsed=`. With a nearly full heap, the busiest threads in `top -H` are `GC Thread` or `G1 Conc`, with Java 8 `GC task`, and with one CPU or 1 GB of memory `VM Thread` in all five versions. With Java 21, a heap dump of 1.5 GB stopped the app for 0.66 seconds.

### G2. must have: a web server with PHP and a database is slow. Which part is it?

- **Area and place:** `net`, topic `http`, item `web#web-servers` (more important in both plans). Widen it: two follow-ups and one row in its table. No new question is needed.
- **Verdict:** thin. The parts are there, but nothing leads from "the site on this one server is slow" to web server, PHP or database.
- **Searched on the site:** LAMP, slow LAMP server, how does Nginx work, Apache workers, PHP-FPM, max_children, MaxRequestWorkers, worker_connections, request_time, slow query log, all workers busy.
- **Found:** `web#web-servers` (what a web server and an application server do, and Nginx errors 403, 404, 413, 502, 504), `sup-osbasics` (a server is slow: CPU, memory, disk, network), `linux#sim-slow` (the disk is the cause), `support#s-live-slow` (the name server is the cause), `web#api-slow` (API Gateway and Lambda), `db#slowcase` (area db, in both plans), `devops#iis` (`linux/windows`: how Microsoft's web server handles a request, and why a full or stopped pool gives 503). LAMP, PHP-FPM, busy workers, times in the Nginx log: none.
- **Reports:**
  - Amazon, cloud support engineer, December 3, 2021, [Glassdoor](https://www.glassdoor.com/Interview/Amazon-Interview-RVW56157133.htm), search text only: a slow LAMP server "was definitely a hot one", so brush up on how Nginx works.
  - Amazon, cloud support engineer (Linux), December 14, 2023, [Glassdoor](https://www.glassdoor.com.au/Interview/Amazon-Interview-E6036-RVW82591037.htm), search text only: how do you troubleshoot a slow LAMP server?
  - Amazon, cloud support engineer (Linux), August 31, 2021, [Glassdoor list](https://static.glassdoor.fr/Interview/cloud-support-interview-questions-SRCH_KO0,13_IP937.htm), search text only: the same question.
  - [Apple, site reliability engineer, 2025](https://prachub.com/interview-experiences/apple-site-reliability-engineer-interview-on-linux-networking-and-nginx-37385): Nginx server blocks, 403 and 404 (known, answered).
  - The bigger family: "a server is slow, how do you find out why?" has 9 rows for cloud support jobs (2020, 2024 twice, 2025 and five without a date), and "a customer's page or three-tier app is slow" has 3 (2021, 2026, no date). The LAMP question is the same question on a real stack.
- **Postings:** web servers by name (Nginx, Apache, IIS, Tomcat): 5 of 123 outside Amazon ([Elastic](https://jobs.elastic.co/jobs?gh_jid=8346174&gh_jid=8346174), [Cloudflare](https://boards.greenhouse.io/cloudflare/jobs/8229993?gh_jid=8229993), JFrog twice, [Veeva](https://jobs.lever.co/veeva/0de34a06-2a19-4806-bd75-cd7b9d54c80c)).
- **Rank, why:** must have: three reports for exactly this job at AWS name it, one of them calls it a hot question, and it's a form of the question that is reported most often. The reports are from 2021 and 2023.

**Question:** A customer's LAMP server is slow. How do you find the slow part?

**Answer to say aloud:** "LAMP means Linux, Apache, MySQL and PHP. First I look at the machine: CPU, memory and disk. If they're fine, I ask the web server for a plain file, such as a picture, and then for a PHP page. If the picture is fast and the page is slow, the web server is fine, and the time goes into PHP or the database. Next I check if all PHP workers are busy, because then new requests stand in line. PHP can write a slow log that shows the line of code where a request hangs. The database can write a slow query log. Those two tell me if it's the code or a query."

**Follow-up:** How does Nginx work, and why is it still fast when PHP is slow? "One master process reads the settings and looks after a few worker processes. Each worker handles many connections at once, because it reacts to events and doesn't wait for one client. A PHP process handles one request at a time. So ten slow queries can hold ten PHP processes, while Nginx has almost nothing to do. In the Nginx log I put two times next to each other: `$request_time`, the whole request, and `$upstream_response_time`, the part of the app. If both are high, it's the app. If only the first is high, the client or the network is slow."

**Second follow-up:** All PHP workers are busy. Do you just raise the limit? "Not at first. Each worker needs memory, and more workers send more queries to a database that may be slow already. I first find out what the workers wait for."

**Sources:**
- Source: https://docs.aws.amazon.com/linux/al2023/ug/ec2-lamp-amazon-linux-2023.html | "install an Apache web server with PHP and MariaDB (a community-developed fork of MySQL) support on your AL2023 instance (sometimes called a LAMP web server or LAMP stack)"
- Source: https://nginx.org/en/docs/beginners_guide.html | "The main purpose of the master process is to read and evaluate configuration, and maintain worker processes. Worker processes do actual processing of requests. nginx employs event-based model"
- Source: https://nginx.org/en/docs/ngx_core_module.html | "Sets the maximum number of simultaneous connections that can be opened by a worker process."
- Source: https://nginx.org/en/docs/http/ngx_http_log_module.html | "request processing time in seconds with a milliseconds resolution; time elapsed between the first bytes were read from the client and the log write after the last bytes were sent to the client"
- Source: https://nginx.org/en/docs/http/ngx_http_upstream_module.html | "keeps time spent on receiving the response from the upstream server; the time is kept in seconds with millisecond resolution."
- Source: https://www.php.net/manual/en/install.fpm.configuration.php | "This option sets the limit on the number of simultaneous requests that will be served."
- Source: https://www.php.net/manual/en/install.fpm.configuration.php | "The timeout for serving a single request after which a PHP backtrace will be dumped to the 'slowlog' file."
- Source: https://www.php.net/manual/en/fpm.status.php | "The number of requests (backlog) currently waiting for a free process."
- Source: https://mariadb.com/docs/server/server-management/server-monitoring-logs/slow-query-log/slow-query-log-overview | "The slow query log is a record of SQL queries that took a long time to perform."
- Source: https://httpd.apache.org/docs/2.4/mod/mpm_common.html | "Any connection attempts over the MaxRequestWorkers limit will normally be queued"
- Run: `nginx -t` in the Ubuntu container (Nginx 1.28.3) accepts a log format with `$request_time` and `$upstream_response_time`.
- "Each worker needs memory" and "more queries" are my own conclusion, not a sentence from a page.
- Run: later the same day as a full LAMP server on Amazon Linux 2023, with five PHP workers and a query over 2.5 million rows. With 20 slow requests at once, a plain file took less than 1 ms, and a PHP page that does nothing took 5.8 seconds. With Apache and `mod_php`, the plain file took 5.3 seconds.

### G3. dropped: the study plans do lead to databases, and to a user's own computer and network

I had claimed that the plans leave these questions out. That was wrong. I had read only the topics in `site/data/paths.js`. The live plan also takes questions from `site/data/asked.js`, sorted by the number of reports. Places in the technical round there, on 2026-12-24:

- AWS support (244 questions): `db#dbtypes` 10, `coding#cue` 25, `it-accounts` 45, `web#web-attacks` 64, `db#scaledb` 68, `network#usernet` 106, `db#failover` 109, `sup-ch-db` 200. (On the finished plan: `db#dbtypes` 10, `it-accounts` 27, `db#failover` 85, `sup-ch-db` 112.)
- Software support (132 questions): `it-pc` 8, `network#usernet` 10, `db#dbtypes` 17, `web#web-attacks` 41, `coding#cue` 61.

Nothing to do.

### G4. useful: support for an AI product. The answers are slow, stop early or fail with 429

- **Area and place:** `web`, topic `api`, as one new question next to `sup-api`. Link `aieng#d-stream` and `sup-ml` from there.
- **Verdict:** thin for these jobs. Good text exists in the area `ai`, but it's written for people who build AI apps. Both plans lead to one line only: `sup-ml`, at place 101 of 244 for AWS support and 89 of 132 for software support.
- **Searched on the site:** time to first token, tokens per second, slow model, 429, ThrottlingException, max_tokens, answer cut off, hallucination, wrong answer, InvocationLatency.
- **Found:** `sup-api` (429 and Retry-After), `sup-web-cases` no. 18 (an answer that stops halfway), `sup-ml` (one line: Bedrock 429 against 503), `aieng#d-stream`, `aieng#d-cost` and `aieng#r-debug` (in no support plan). Time to first token against writing speed: only in the area ai. The CloudWatch metrics of Bedrock (`TimeToFirstToken`, `InvocationLatency`): none.
- **Reports:** thin. [Dataiku, technical solutions engineer, June 2024](https://prachub.com/interview-experiences/dataiku-technical-solutions-engineer-interview-with-a-take-home-exercise-24539): which five attributes do you judge an LLM by? [Amazon, service engineer, May 2026](https://prachub.com/interview-experiences/amazon-service-engineer-interview-on-bgp-aws-and-automation-37264): design with GenAI tools. AssemblyAI, support engineer, Dec 2025, Glassdoor search text: take-home and a shadow day. Two second-hand reports on product support at Anthropic ([May 2025, offer](https://prachub.com/interview-experiences/anthropic-product-support-specialist-interview-take-home-and-manager-round-in-two-weeks-3935), [June 2026](https://prachub.com/interview-experiences/anthropic-product-support-specialist-interview-with-a-metric-design-question-and-a-lengthy-wait-33012)) don't contain the question: a take-home, basic SQL and command line, and "design a metric". For support jobs at OpenAI, LangChain, ElevenLabs and Together AI I found no report.
- **Postings:** 13 of 139 from 11 companies ask for knowledge of an LLM product (lines read), for example [Crusoe](https://jobs.ashbyhq.com/Crusoe/f5961d4a-cd6f-49ca-b3cc-e68272fd94e7) (time to first token, tokens per second), [Samsara](https://www.samsara.com/company/careers/roles/8438515?gh_jid=8438515), [Sigma](https://job-boards.greenhouse.io/sigmacomputing/jobs/7767924003), [Anthropic](https://job-boards.greenhouse.io/anthropic/jobs/5228463008), [LangChain](https://jobs.ashbyhq.com/langchain/46c1a69d-5eff-425f-8f76-da7ddf047dd4), Together AI three times.
- **Rank, why:** useful: one posting in eleven asks for it, but reports don't show the question yet. Must have for an AI company.

**Question:** A customer says that the answers from our AI API have become slow. What do you check?

**Answer to say aloud:** "I split the time in two. The first part is the wait until the first word comes. It grows with the length of the input. The second part is the writing. It grows with the length of the answer. So I compare three numbers with last week: the time to the first token, the number of tokens in the answer, and the tokens per second. If the answers got longer, something changed on the customer's side, such as the prompt. If the tokens per second fell, it's on our side. I also count the 429 and 503 replies. The client library often tries again by itself, and then the user sees no error, only a slow answer."

**Follow-up:** What is the difference between 429 and 503? "429 means that this customer is over a limit: wait, send less, or ask for a higher limit. 503 means that the service has too little capacity at the moment: try again later."

**Second follow-up:** The answer stops in the middle of a sentence. Why? "The reply gives a reason for the stop. If it says `max_tokens`, the answer reached the length that the customer allowed. A higher value helps. On Amazon Bedrock, that value counts against the quota as soon as the request starts, so a very high one brings 429 sooner."

**Sources:**
- Source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-otps.html | "The duration of this stage scales primarily with input length and is the main driver of TimeToFirstToken."
- Source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-otps.html | "The total time of this stage scales with the number of output tokens."
- Source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-otps.html | "A drop in OTPS indicates a model-side throughput change"
- Source: https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-metrics.html | "The number of throttles you see will depend on your retry settings in the SDK."
- Source: https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html | "503 errors indicate that the service is experiencing high demand or temporary capacity constraints. This is not related to your account-level quotas or rate limits (which return 429 ThrottlingException)."
- Source: https://docs.aws.amazon.com/bedrock/latest/APIReference/API_runtime_Converse.html | "The reason why the model stopped generating output."
- Source: https://docs.aws.amazon.com/bedrock/latest/userguide/quotas-token-burndown.html | "The request is throttled if you exceed a quota. Total input tokens + max_tokens"
- `TimeToFirstToken` exists only for streaming calls (same page as the first source). The words are from Bedrock. Other makers use other names for the same things.

### G5. useful: when does an incident become a problem, and which kinds of change are there?

- **Area and place:** `trouble`, topic `incident`: two follow-ups in `incident#inc-lead`, or at least a link from there to `it-tickets`.
- **Verdict:** the text is on the site, but in neither plan (checked in `paths.js` and `asked.js`). Nothing in `trouble` asks for it.
- **Searched on the site:** problem management, problem record, known error, change management, change board, CAB, ITIL, service request, emergency change.
- **Found:** the term `incident` (trouble/incident: event, incident, problem, with an example). In `linux/it-desk`: `it-tickets` (incident, problem record, and standard, normal and emergency change), `its-12` (what belongs in a change request), and the terms `itil`, `cab` and `service-request`. In `trouble`: no question and no quiz question.
- **Reports:** [Cognizant, incident manager, June 2026, offer](https://prachub.com/interview-experiences/cognizant-incident-manager-interview-service-operations-and-technical-delivery-4774): how does an incident turn into a problem? [UBS, trading support analyst, Aug 2026](https://prachub.com/interview-experiences/ubs-trading-support-analyst-interviews-on-linux-and-sql-34061): a whole round on incident and problem management. [ServiceNow, support account manager, Mar 2025](https://prachub.com/interview-experiences/servicenow-support-account-manager-interview-with-slow-communication-2148): what is a change board? [OpenText, cloud and platform engineer, Mar 2026](https://prachub.com/interview-experiences/opentext-cloud-and-platform-engineer-interview-with-live-eks-debugging-37216): ITIL in daily work. [Capgemini, site reliability engineer, Sep 2026, offer](https://prachub.com/interview-experiences/capgemini-site-reliability-engineer-interview-on-handling-p1-incidents-37640): lead a P1 incident from start to end, then what do you change so that it doesn't come back?
- **Postings:** incident management 30 of 139 from 18 companies. ITIL by name: 1 (Five9).
- **Rank, why:** useful, small: five reports from 2025 and 2026, three of them for support or operations jobs, and two short follow-ups close it.

**Question:** When does an incident become a problem?

**Answer to say aloud:** "An incident is something that's broken now. The goal is to bring the service back fast, and a workaround is fine. A problem is the cause behind one or more incidents. The goal there is that it never comes back. So I open a problem when the same incident returns, or when the service works again and nobody knows why it failed. Take a server that runs out of memory every week. Each restart ends the incident. The leak is the problem, and it stays open until the leak is fixed. The fix is a change, with a plan, a way back and somebody who approves it."

**Follow-up:** Which kinds of change do you know? "A standard change is small and often done, so it's approved in advance. A normal change has no approval yet, and its risk decides who has to look at it. An emergency change can't wait, because customers are down or a hole is being attacked. It gets a much shorter review, and we write it up afterwards."

**Sources:**
- Source: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_event_response_event_incident_problem_process.html | "They represent disruptions that need immediate attention to restore normal workload operation."
- Source: https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_event_response_event_incident_problem_process.html | "Problems are the underlying causes of one or more incidents. Identifying and resolving problems involves digging deeper into the incidents to prevent future occurrences."
- Source: https://www.atlassian.com/itsm/change-management/types | "Standard changes are low-risk, commonly repeated, and pre-approved."
- Source: https://www.atlassian.com/itsm/change-management/types | "Normal changes are non-emergency changes without a defined, pre-approved process."
- Source: https://www.atlassian.com/itsm/change-management/types | "These changes arise from an unexpected error or threat and need to be addressed immediately"
- Source: https://www.atlassian.com/itsm/change-management/types | "they need to be handled on a much tighter timeline because the risk of a lengthy review process is higher than the risks involved with resolving the issue quickly"
- "We write it up afterwards" is common practice, not a sentence from these pages. AWS marks its page as "for historical reference only": the text moved to the Well-Architected Framework, whose page I could not open (404).

### G6. useful: somebody calls and wants access. How do you know who it is?

- **Area and place:** `customer`, topic `roleplay`, as one new short scene (or a follow-up in `support#u-angry`: the caller is in a hurry).
- **Verdict:** thin. The rule is in `it-accounts`, which both plans hold. Missing is the case that is asked: the caller can't prove it and pushes.
- **Searched on the site:** verify the caller, confirm identity, social engineering, reset MFA, account takeover, call at 2 a.m., phishing by phone, lost phone.
- **Found:** `it-accounts` ("First I confirm who is calling"), `it-tickets` and `its-01` (all in `linux/it-desk`), `web#web-attacks` follow-up 7 (an account that was taken over). In `customer`: none.
- **Reports:** [EXL, technical support engineer, Nov 2024, offer](https://prachub.com/interview-experiences/exl-technical-support-engineer-interview-on-verifying-a-customer-s-identity-15900): a scenario in the last round, confirm the identity before you help. [BP, engineering manager, Dec 2023](https://prachub.com/interview-experiences/bp-senior-software-engineering-manager-interview-on-leadership-and-an-overnight-support-call-20581): a support call at 2 a.m., what do you do at 2:01? The candidate thinks that checking the caller was the wanted answer.
- **Postings:** not counted, it isn't a skill that postings name.
- **Rank, why:** useful: one clear report for the right job and one from another job. The mistake costs the interview, and the answer is short.

**Question:** A man calls. He says that he's the admin of a customer, that he lost his phone, and that you must turn off the second factor for his account now. What do you do?

**Answer to say aloud:** "I stay friendly, and I change nothing yet. A name, a phone number or a birthday proves nothing, because attackers know these things. I follow our procedure. For example, another admin of this customer confirms it in a ticket, or I call back the number that we have on file, not the one he gives me. If he can't do either, I tell him the official way for lost access and how long it takes. I make no exception because he's in a hurry. Hurry is a part of the trick. I write down who asked for what, and the owner of the account gets a message about the request."

**Follow-up:** He gets angry and asks for your manager. "I say that I understand the pressure, and that the same rule protects his account from somebody else who calls. Then I bring in my lead. My lead follows the same rule."

**Sources:**
- Source: https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a | "Posed as employees to convince IT and/or helpdesk staff to provide sensitive information, reset the employee's password, and transfer the employee's MFA to a device they control on separate devices."
- Source: https://learn.microsoft.com/en-us/entra/verified-id/helpdesk-with-verified-id | "Traditional methods such as personally identifiable information (PII) and knowledge-based authentication are no match for today's sophisticated attackers"
- Source: https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-two-cyber-security-insights-2025/attack-on-the-helpdesk/ | "This should include what to do if the caller cannot sufficiently verify themselves."
- Source: https://pages.nist.gov/800-63-4/sp800-63b.html | "In all cases, account recovery SHALL cause a notification to be sent to the subscriber or their designee"
- The call back to the number on file comes from an alert of the US health department (HC3, April 2024). Its PDF refuses my script, so I know it only from search text.

### G7. useful: VLAN, trunk and spanning tree

- **Area and place:** `net`, topic `ip`, item `network#switch`. Widen it: two follow-ups. The quiz question `nd-75` fits already.
- **Verdict:** thin. (Note 63 found only `network#dx`. There are also `nd-75` and `dct-cli`.)
- **Searched on the site:** VLAN, trunk, access port, 802.1Q, native VLAN, VTP, spanning tree, STP, loop, broadcast storm.
- **Found:** `nd-75` (two machines in different VLANs need a router), one line in `network#dx`, and in `dct-cli` (topic `os`, deeper reading for data center technicians) a short text on spanning tree: loops, 30 seconds of waiting, PortFast. Access and trunk ports, tags: none.
- **Reports:** Verkada, Glassdoor search text, both without a sure date: [an intern in technical support](https://www.glassdoor.com/Interview/Verkada-Technical-Support-Engineer-Intern-Interview-Questions-EI_IE2153775.0,7_KO8,41.htm) was asked how VLANs work, and [a solutions engineer](https://www.glassdoor.ie/Interview/1-Explain-DNS-2-DHCP-Working-DORA-Process-3-TCP-IP-Questions-TCP-Three-way-handshake-4-How-does-HTTPS-work-Mainly-QTN_6131157.htm) why two computers can't ping each other. (The first version of this note named three reviews of technical support engineers from 2026. Three new searches did not confirm that.) [Cisco, network engineer, Aug 2025, offer](https://prachub.com/interview-experiences/cisco-network-engineer-interview-on-vlan-and-dhcp-troubleshooting-37439): a PC reaches neither the local network nor the internet; access and trunk ports, spanning tree, VLAN mismatch, router on a stick. [Google, network engineer, Sep 2026](https://prachub.com/interview-experiences/google-network-engineer-interview-on-vlans-and-traceroute-37359): same switch, same address range, different VLANs: can the two hosts talk?
- **Postings:** 8 of 139 from 4 companies, 7 of them outside Amazon: Verkada four times ([one](https://job-boards.greenhouse.io/verkada/jobs/4997665007)), Wiz twice ([one](https://www.wiz.io/careers/job/4734396006/:title?gh_jid=4734396006)), [CoreWeave](https://coreweave.com/careers/job?4715039006&board=coreweave&gh_jid=4715039006), and [Amazon's area Networking](https://www.amazon.jobs/en/jobs/10604682/cloud-support-engineer-networking-aws-support-engineering).
- **Rank, why:** useful for everybody, must have for the area Networking and for makers of hardware: one direct report for a support job, two for network engineers.

**Question:** Two machines are on the same switch and have addresses in the same subnet. They can't reach each other. What could it be?

**Answer to say aloud:** "They may be in different VLANs. A VLAN splits one switch into separate networks. A broadcast stays inside its VLAN, and ARP, the question for the other machine's hardware address, is a broadcast. So the other machine never hears the question. On Linux, `ip neigh` shows INCOMPLETE or FAILED for that address, although the cable and the addresses are fine. I check the VLAN of both ports on the switch. A port for one machine carries one VLAN and is called an access port. A line between two switches carries many VLANs, each frame with a tag. That's a trunk. If a VLAN is missing on the trunk, only its machines are cut off."

**Follow-up:** Two switches are connected with two cables, and one of the two ports passes no traffic. Is it broken? "Probably not. Two cables make a loop, and a broadcast would go around for ever. Spanning tree finds the loop and blocks one port. If the other cable fails, it opens the blocked one."

**Sources:**
- Source: https://docs.kernel.org/networking/bridge.html | "A VLAN (Virtual Local Area Network) is a logical segmentation of a physical network into multiple isolated broadcast domains."
- Source: https://docs.kernel.org/networking/bridge.html | "helps prevent loops and broadcast storms in Ethernet networks by identifying and disabling redundant links"
- Source: https://docs.kernel.org/networking/bridge.html | "When network topology changes occur (e.g., a link failure), STP recalculates the network topology to restore connectivity while avoiding loops."
- Source: https://www.juniper.net/documentation/us/en/software/junos/multicast-l2/topics/topic-map/bridging-and-vlans.html | "An interface in access mode connects a switch to a single network device"
- Source: https://www.juniper.net/documentation/us/en/software/junos/multicast-l2/topics/topic-map/bridging-and-vlans.html | "Trunk mode interfaces are generally used to connect switches to one another. Traffic sent between switches can then consist of packets from multiple VLANs"
- Source: https://man7.org/linux/man-pages/man8/ip-neighbour.8.html | "max number of probes exceeded without success, neighbor validation has ultimately failed"
- Run in the Ubuntu container, in separate network namespaces that I removed again: a Linux bridge with VLAN filtering, three hosts in 10.0.0.0/24. Two hosts in VLAN 10: 0% loss. VLAN 10 to VLAN 20: 100% loss, and `ip neigh` shows `INCOMPLETE`.

### G8. useful: a queue or a stream?

- **Area and place:** `aws`, topic `messages`, item `web#events`. Widen it: one row in the table and one follow-up. (Note 63 lists Kinesis as thin. This is the one question on it that everybody can get.)
- **Verdict:** thin. The site compares SQS, SNS, EventBridge and Step Functions, but not a stream.
- **Searched on the site:** SQS or Kinesis, SQS or Kafka, queue or stream, replay, retention, iterator age, consumer lag.
- **Found:** `web#sqs`, `web#events` (aws/messages), `dataeng#kafka` (area data; it already says that newer Kafka versions can work like a queue), `sup-an` (area data), `chw-07`. A comparison: none.
- **Reports:** [Sprinklr, senior cloud engineer, Mar 2025](https://prachub.com/interview-experiences/sprinklr-senior-cloud-engineer-interview-with-kubernetes-and-aws-design-2529): SQS or Kafka? [interview.tw, cloud support, 2024](https://interview.tw/i/65a01636030dee205405a43a): what is Kinesis, with producers, shards and consumers. interview.tw 2025 and Glassdoor (no date): the parts of Kafka.
- **Postings:** Kafka, Kinesis, RabbitMQ or SQS by name: 4 of 139 (Amazon Analytics, DigitalOcean, Snowflake, [ClickHouse](https://jobs.ashbyhq.com/clickhouse/fd8daa96-8c56-4f15-9817-ce55e97a8964)).
- **Rank, why:** useful: four reports for this job family, few postings.

**Question:** When do you take a queue such as SQS, and when a stream such as Kinesis or Kafka?

**Answer to say aloud:** "A queue hands out work. One worker takes a message, does the job and deletes it. More workers mean more speed. A stream is a log of events. A record isn't gone after somebody read it. It stays for a set time, in Kinesis one day by default and up to a year. So several apps can read the same records, each at its own speed, and even read old ones again. The order is kept inside one shard, which Kafka calls a partition. So I take a queue for jobs, such as sending e-mails. I take a stream when several apps need the same events in order, such as clicks on a site."

**Follow-up:** How do you see that a reader of a stream falls behind? "In Kinesis, `GetRecords.IteratorAgeMilliseconds` grows. If it comes near the time that records are kept, data gets lost. As a first step I keep the records longer, and then I look for the cause, such as a slow service behind the reader."

**New since November 2026:** a Kinesis stream can also be read through a queue (each record is confirmed, no order). So "Kinesis can't do that" is out of date. The site doesn't mention it. 

**Sources:**
- Source: https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html | "It processes messages through a single subscriber"
- Source: https://docs.aws.amazon.com/streams/latest/dev/kinesis-extended-retention.html | "A Kinesis data stream stores records from 24 hours by default, up to 8760 hours (365 days)."
- Source: https://docs.aws.amazon.com/streams/latest/dev/introduction.html | "A stream consumer reads the records of a shard in order"
- Source: https://kafka.apache.org/intro | "Events in a topic can be read as often as needed-unlike traditional messaging systems, events are not deleted after consumption."
- Source: https://docs.aws.amazon.com/streams/latest/dev/troubleshooting-consumers.html | "Start with the GetRecords.IteratorAgeMilliseconds metric"
- Source: https://docs.aws.amazon.com/streams/latest/dev/consuming-with-queues.html | "A queue also does not necessarily deliver records in the order that producers wrote them to the stream."
- Source: https://docs.aws.amazon.com/streams/latest/dev/history.html | "Added support for queues"

### G9. useful, only for the area Networking: how BGP chooses a path, and iBGP against eBGP

- **Area and place:** `net`, topic `hybrid`, item `network#bgp`. Widen it: two follow-ups.
- **Verdict:** thin. The site has the shorter AS path and the lower MED for two VPN tunnels.
- **Searched on the site:** iBGP, eBGP, internal BGP, local preference, AS path, prepend, MED, route reflector, BFD.
- **Found:** `network#bgp` (follow-up 1), `network#up` (AS path prepending, by name), `nd-13`, the term `bgp`. iBGP, eBGP, local preference, route reflector: none.
- **Reports:** [Amazon, service engineer, May 2026](https://prachub.com/interview-experiences/amazon-service-engineer-interview-on-bgp-aws-and-automation-37264): a drawing with iBGP and eBGP, the attributes, and how to move traffic to another path. [Cisco, network engineer, May 2026](https://prachub.com/interview-experiences/cisco-network-engineer-interview-on-tcp-bgp-and-packet-behavior-39465), [Google, network engineer, Sep 2026](https://prachub.com/interview-experiences/google-network-engineer-interview-on-tcp-flags-and-bgp-37361), [Google, network engineer, Apr 2026](https://prachub.com/interview-experiences/google-network-engineer-interview-on-the-osi-model-and-outage-response-37360), [Micron, network engineer, Nov 2024](https://prachub.com/interview-experiences/micron-technology-network-engineer-ii-interview-with-subnetting-and-outage-troubleshooting-38561): BGP in depth.
- **Postings:** 3 of 139: Amazon's area Networking and Zscaler twice.
- **Rank, why:** useful for one area. Nobody reports it for general cloud support.

**Question:** Two paths lead to the same network. How does BGP choose?

**Answer to say aloud:** "It compares the paths in a fixed order and stops when one is left. First comes the local preference, a number that my own network sets. The higher one wins. Next comes the AS path, the list of networks on the way. The shorter one wins. After the origin comes the MED, a hint from the neighbor about the entrance that it prefers. The lower one wins, but only between paths from the same neighbor. Then a path from outside beats a path from inside my network. To steer what I send, I raise the local preference. To steer what comes in, I make one path look longer: I add my own number to it several times."

**Follow-up:** What is the difference between iBGP and eBGP? "eBGP runs between two networks with different numbers, iBGP between routers of the same network. A router doesn't pass on to an iBGP neighbor what it learned from another iBGP neighbor. So all of them need a session with each other, or a route reflector that passes the routes on."

**Sources:**
- Source: https://www.rfc-editor.org/rfc/rfc4271.txt | "The higher degree of preference MUST be preferred."
- Source: https://www.rfc-editor.org/rfc/rfc4271.txt | "Remove from consideration all routes that are not tied for having the smallest number of AS numbers present in their AS_PATH attributes."
- Source: https://www.rfc-editor.org/rfc/rfc4271.txt | "the exit point with the lower metric SHOULD be preferred"
- Source: https://www.rfc-editor.org/rfc/rfc4271.txt | "MULTI_EXIT_DISC is only comparable between routes learned from the same neighboring AS"
- Source: https://www.rfc-editor.org/rfc/rfc4271.txt | "If at least one of the candidate routes was received via EBGP, remove from consideration all routes that were received via IBGP."
- Source: https://www.rfc-editor.org/rfc/rfc4271.txt | "the local system MAY include/prepend more than one instance of its own AS number in the AS_PATH attribute"
- Source: https://www.rfc-editor.org/rfc/rfc4271.txt | "the receiving BGP speaker SHALL NOT re-distribute the routing information contained in that UPDATE message to other internal peers (unless the speaker acts as a BGP Route Reflector"
- Source: https://www.rfc-editor.org/rfc/rfc4456.txt | "Typically, all BGP speakers within a single AS must be fully meshed"

### G10. useful, small: the ports of mail and file transfer, and one more word on firewalls and VPN

Only single lines in items that exist. No new question.

| Where | What is missing | Evidence | Line to add | Source |
|---|---|---|---|---|
| `network#ports`, deep line 5 | mail and file ports | [Proofpoint, Nov 2024](https://prachub.com/interview-experiences/proofpoint-associate-service-reliability-engineer-interview-with-questions-on-networking-fundamentals-25365) (SFTP and SMTP ports), [AWS cloud support associate, Nov 2023](https://www.geeksforgeeks.org/interview-experiences/aws-interview-experience-for-cloud-support-associate-on-campus/) (FTP, SMTP in a list of topics). Postings: SMTP 2 of 139, both Zscaler | SMTP uses 25 between mail servers and 587 for programs that hand in mail; 465 starts with TLS at once. FTP uses 21. SFTP runs inside SSH, so it's 22. (That EC2 blocks port 25 to the internet is there already: `nd-81`.) | below |
| `network#layers`, follow-up 3 | At which layer does a firewall work? | [Akamai, Oct 2026, offer](https://prachub.com/interview-experiences/akamai-network-engineer-interview-with-firewall-layers-and-filtering-38491) | It depends on the kind. A simple filter reads addresses and ports, layers 3 and 4. A web firewall such as AWS WAF reads the HTTP request, layer 7. | below |
| `network#ike`, line 6 of what breaks | the names policy-based and route-based VPN | [Fortinet, Feb 2025, offer](https://prachub.com/interview-experiences/fortinet-technical-account-manager-interview-rapid-fire-networking-security-scenarios-4552) | The text has the idea already (one pair of address ranges for each tunnel). Add the two names. | no page read |

**Sources for the lines:**
- Source: https://www.rfc-editor.org/rfc/rfc5321.txt | "The SMTP server SHOULD attempt to keep a pending listen on the SMTP port (specified by IANA as port 25) at all times."
- Source: https://www.rfc-editor.org/rfc/rfc6409.txt | "Port 587 is reserved for email message submission as specified in this document."
- Source: https://www.rfc-editor.org/rfc/rfc8314.txt | "a TLS handshake begins immediately"
- Source: https://www.rfc-editor.org/rfc/rfc959.txt | "assigned the service port 21"
- Source: https://man7.org/linux/man-pages/man1/sftp.1.html | "performs all operations over an encrypted ssh"
- Source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-resource-limits.html | "Traffic over port 25 is blocked to public IPv4 addresses and IPv6 addresses."
- Source: https://aws.amazon.com/waf/faqs/ | "These conditions include IP addresses, HTTP headers, HTTP body, URI strings, SQL injection and cross-site scripting."

### G11. useful, first of the useful ones for software companies: a take-home with the company's own product

- **Area and place:** `customer`, topic `reply`, item `support#r-tickets`. Widen it: one row in its table ("with their product") and two follow-ups. No new question is needed.
- **Verdict:** thin. The replies are taught well. Two parts that the reports describe are missing: work in the company's test environment with its documentation, and a small data task.
- **Searched on the site:** take-home, homework, written exercise, sandbox, test account, quickstart, API documentation, mock ticket, request ID, demo, teach.
- **Found:** `support#r-tickets` (made-up tickets, how to spend the hour, an example reply that asks for a request ID; both plans), `sp-17` (one quiz question), `support#r-path` (it says that a writing exercise comes only from companies that publish their process, from 15 accounts of 2020 to 2024: out of date), `se#takehome`, `se#present` and `se#teach` (build something, present it, teach it; written for solutions and forward deployed jobs). Sandbox, quickstart or a data task for support: none.
- **Reports:** 17 of the 92 new reports for support and customer engineer jobs have a take-home (counted by hand, all second-hand):
  - answer made-up customers with the company's documentation or test environment: Plaid, technical support engineer, [Sep 2024](https://prachub.com/interview-experiences/plaid-technical-support-engineer-interview-with-an-api-documentation-take-home-18417) and [Mar 2026](https://prachub.com/interview-experiences/plaid-technical-support-engineer-interview-with-an-api-sandbox-take-home-and-a-rescheduled-manager-interview-28512), and customer success engineer, [Jan 2026](https://prachub.com/interview-experiences/plaid-customer-success-engineer-interview-with-quickstart-homework-and-technical-questions-b0c8174c35) and [Mar 2026](https://prachub.com/interview-experiences/plaid-customer-success-engineer-take-home-with-client-style-scenarios-002c478a55). Stripe, product support specialist, [June 2024](https://prachub.com/interview-experiences/stripe-product-support-specialist-interview-with-a-support-and-data-analysis-assignment-27347) and [Aug 2024](https://prachub.com/interview-experiences/stripe-product-support-specialist-interview-with-api-troubleshooting-and-a-two-part-take-home-27853): a support case and a small data task.
  - set up or build something in the product, then write it down or show it: [Retool, support engineer, Jan 2025, offer](https://prachub.com/interview-experiences/retool-support-engineer-interview-with-a-take-home-and-a-teaching-exercise-31136) (then teach it to a colleague), [Retool, technical account manager, Mar 2025](https://prachub.com/interview-experiences/retool-technical-account-manager-interview-with-an-app-build-and-mock-customer-call-2837), [Blue Cross, technical support engineer, Mar 2025, offer](https://prachub.com/interview-experiences/blue-cross-and-blue-shield-of-minnesota-technical-support-engineer-interview-with-a-logic-puzzle-and-written-take-home-33387), [Grafana Labs, Aug 2024](https://prachub.com/interview-experiences/grafana-labs-technical-support-engineer-interview-over-several-rounds-in-mid-2024-25955), [Dataiku, June 2024](https://prachub.com/interview-experiences/dataiku-technical-solutions-engineer-interview-with-a-take-home-exercise-24539), [Gusto, Nov 2024](https://prachub.com/interview-experiences/gusto-technical-solutions-interview-with-an-api-build-and-a-panel-demo-11074).
  - content not told: [Adyen, Nov 2024](https://prachub.com/interview-experiences/adyen-technical-support-engineer-take-home-with-no-follow-up-16703), [Anthropic, May 2025, offer](https://prachub.com/interview-experiences/anthropic-product-support-specialist-interview-take-home-and-manager-round-in-two-weeks-3935), [Plaid, May 2024](https://prachub.com/interview-experiences/plaid-technical-support-engineer-interview-with-a-take-home-and-a-full-day-final-loop-28511), [Plaid, Apr 2026](https://prachub.com/interview-experiences/plaid-customer-success-engineer-interview-with-an-email-technical-assessment-75bbc94916), [Rapid7, July 2024](https://prachub.com/interview-experiences/rapid7-technical-support-engineer-interview-with-aws-questions-and-unclear-take-home-instructions-32259).
  - AWS: no take-home. [One intern in cloud support, Apr 2025, offer](https://prachub.com/interview-experiences/cloud-presentation-and-network-troubleshooting-37014), had to prepare a talk on a cloud topic that was given in advance.
  - GitLab describes its own on an official page (known, on the site).
- **Postings:** 3 of 139 describe such a step: Veeva twice ([one](https://jobs.lever.co/veeva/05621a9a-8949-45dc-a029-0f556df60869), "a practical case exercise") and [Socket](https://jobs.ashbyhq.com/socket/c5a98f1a-8c17-43de-afb7-1cfb1c34cc1e) (a presentation). Most postings say nothing about the steps.
- **Rank, why:** useful: it is frequent at software companies, but the main part, the reply, is covered. Not needed for AWS support.

**Question:** You get access to our test environment, our documentation and three e-mails from made-up customers. How do you work?

**Answer to say aloud:** "First I read everything and note the time limit and the rules, for example if AI tools are allowed. Then I get the quickstart running in your test environment, because I'd rather test a reply than guess. For each e-mail I make the customer's call myself, and I look up the error code in your documentation. I change one thing and try again. My reply says what is wrong, which step fixes it, how to test it, and where the documentation says so. If I can't repeat the error, I say that and ask for the request ID. At the end I run everything once more and write down what I assumed."

**Follow-up:** There is also a table with payments and a question about it. What do you do first? "I look at the table before I count: how many rows, which dates, and which rows are double or empty. Then I answer the question in one sentence with the number, and I put the query under it, so that you can check it. If the data can't answer a part of the question, I say so."

**Sources:**
- Source: https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/ | "The first step of the recruitment process is the take-home assessment, which is written and asynchronous."
- Source: https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/ | "double-check if your scripts run correctly"
- Source: https://docs.stripe.com/api/request_ids | "To expedite the resolution process, provide the request identifier when you contact us about a specific request."
- Source: https://plaid.com/docs/sandbox/ | "The Plaid Sandbox is a free and fully-featured environment for application development and testing."
- Source: https://plaid.com/docs/errors/ | "Errors are identified by error_code and categorized by error_type."
- The way of working is advice, put together from the reports. It isn't a sentence from an official page.

## 3. Gaps that note 63 names: only what is new

Nothing here repeats note 63. "Outside Amazon" means 123 posting texts from 55 companies. "Reports" means the 883 rows and the 203 new reports.

| Gap in note 63 | Reports that name it | Postings outside Amazon | My rank, and why |
|---|---|---|---|
| S3 versioning, replication, lifecycle, Object Lock (aws) | none | 1 of 123: [Dropbox, object storage](https://jobs.dropbox.com/listing/8430025?gh_jid=8430025) | **skip**, except for the area Storage: nobody reports the question. |
| AWS Backup (aws) | none by name. Two rows ask for a recovery plan across Regions (a [2024 prep list](https://interviewkickstart.com/blogs/interview-questions/aws-cloud-support-engineer-interview-questions), [HCL, Azure L3, 2026](https://www.geeksforgeeks.org/interview-experiences/hcl-tech-azure-l3-support-devpos-interview-questions/)), and `incident#res-dr` answers them. | 3 of 123, all Snowflake, about recovery drills | **skip**: the idea is asked, not the service. |
| AWS Network Firewall, and firewalls by maker (net) | none for the AWS service. Fortinet asks about its own product ([Aug 2026](https://prachub.com/interview-experiences/fortinet-security-engineer-interview-with-a-live-network-troubleshooting-case-38434), [May 2026](https://prachub.com/interview-experiences/fortinet-security-engineer-interview-on-firewalls-and-troubleshooting-37219), [Feb 2025](https://prachub.com/interview-experiences/fortinet-technical-account-manager-interview-rapid-fire-networking-security-scenarios-4552)). | 1 of 123: [Zscaler](https://job-boards.greenhouse.io/zscaler/jobs/5327780007) names certificates from Cisco and Palo Alto | **skip**: the stateful and stateless question is asked (3 rows), and `network#sgnacl` covers it. |
| Remote Desktop to a Windows server fails (linux, aws) | 4 rows for this job: [HCL, Azure L3, 2026](https://www.geeksforgeeks.org/interview-experiences/hcl-tech-azure-l3-support-devpos-interview-questions/), [Microsoft support, 2024](https://www.ambitionbox.com/interviews/microsoft-corporation-interview-questions/technical-support-engineer), a 2024 prep list, and Glassdoor (no date) for the port | 2 of 123 name Windows Server: [Tanium](https://job-boards.greenhouse.io/tanium/jobs/7642521), [Veeva](https://jobs.lever.co/veeva/0de34a06-2a19-4806-bd75-cd7b9d54c80c) | **useful**, must have for a Windows or Azure job: it is the one Windows question that reports repeat. The text exists twice (`sup-ch-ec2`, `devops#azvm`), so it needs a place of its own, not new facts. Both are in the live AWS plan. |
| Active Directory, Group Policy (linux) | 5 rows for cloud support: 2015 twice, a [2024 prep list](https://prepfully.com/interview-questions/amazon/cloud-support-engineer?type=Operating%20Systems), two without a date | 14 of 123 from 11 companies name Active Directory, LDAP or Entra ID, mostly for sign-in | **covered**: `it-accounts` answers it, and both live plans hold it (place 27 for AWS support). Nothing to do. |
| KMS, hardware security modules (aws) | none | 0 of 123 | **skip**, except for the area Security. |
| GuardDuty, Security Hub, Macie, Inspector (aws) | none | 0 of 123 by name. SIEM: [Sumo Logic](https://job-boards.greenhouse.io/sumologic/jobs/8484691), [Wiz](https://www.wiz.io/careers/job/4714932006/:title?gh_jid=4714932006) | **skip**, except for the area Security. |
| AWS Config (aws) | none | 0 of 123 | **skip**, except for the area Security. |
| Slow network share, NFS or SMB (linux) | 3 rows for cloud support: [Glassdoor 2025](https://www.glassdoor.co.uk/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29.htm) twice, once [without a date](https://www.glassdoor.com/Interview/What-is-the-boot-process-of-Linux-What-do-you-do-when-your-system-performance-is-slowing-down-How-to-check-performance-QTN_3170442.htm) | 3 of 123, all Together AI ("NFS-based storage management") | **useful**: the NFS answer is there, as follow-ups 2 and 3 of `linux#fstab` (nfsiostat, mount options) and in the case `linux#sc-hang`. Missing: the SMB half, and a question of its own with the usual words "copying to the share is slow". |
| VLAN (net) | see G7 in part 2 | 7 of 123 from 3 companies | **useful**, see G7. |
| Oracle and SQL Server (other area: db) | [Oracle, database support, 2024](https://prachub.com/interview-experiences/oracle-database-support-engineer-interview-with-oracle-internals-and-exadata-questions-31954) (memory areas, background processes, optimizer), Glassdoor for the area Databases (no date) | 4 of 123: Cloudflare three times, Veeva | **skip**, except for the area Databases or a job at Oracle. |
| Elastic Stack, OpenSearch (linux, aws) | 2 rows for cloud support: [2024, Index State Management](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29.htm), and "What is Elasticsearch, and is the cluster healthy?" ([no date](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-II-Interview-Questions-EI_IE6036.0,6_KO7,32.htm)). [Elastic, customer success engineer, Jan 2026](https://prachub.com/interview-experiences/elastic-customer-success-engineer-interview-through-a-recruiter-22360): Elasticsearch and Logstash | 7 of 123 from 5 companies (Elastic, Braze, Cloudflare, Sumo Logic, DigitalOcean) | **useful**: one short question for everybody (how logs get into Kibana or OpenSearch, and what yellow and red mean). More only for the area Analytics. |
| Kinesis, Flink, RabbitMQ (aws) | [interview.tw, cloud support, 2024](https://interview.tw/i/65a01636030dee205405a43a): producers, shards and consumers | 1 of 123: [ClickHouse](https://jobs.ashbyhq.com/clickhouse/fd8daa96-8c56-4f15-9817-ce55e97a8964) | **useful** as one question, "queue or stream?", see G8 in part 2. |
| Glue, Athena, Trino (other area: data) | one, for a cloud engineer: [Innova Solutions, Aug 2024](https://prachub.com/interview-experiences/innova-solutions-aws-cloud-engineer-interview-with-five-rounds-28365) | 5 of 123: Starburst (Trino is its product), Snowflake, Databricks | **skip**, except for the area Big Data. |
| .NET, PHP, Ruby, Scala | none for these jobs | Ruby 8, .NET 2, PHP 1 of 123, always in a list next to Python | **skip**: one language is enough. |
| Apache, OpenVPN, Postfix, SNMP, Solaris, software RAID | "Explain RAID" 3 rows, answered in `dct-stor` and `lin-63` | 3 of 123: Apache in [Elastic](https://jobs.elastic.co/jobs?gh_jid=8346174&gh_jid=8346174) and [Cloudflare](https://boards.greenhouse.io/cloudflare/jobs/8229993?gh_jid=8229993), OpenVPN in Axonius | **skip**, except that a slow web server is asked: G2 in part 2. |
| Hypervisors, VMware, Xen | [Nutanix, Dec 2024](https://prachub.com/interview-experiences/nutanix-system-reliability-engineer-interview-on-osi-hypervisors-and-linux-18158) (its own product) | 1 of 123 | **skip**: `psk-virt` is enough. |
| FSx, DataSync, Storage Gateway, Lustre, Outposts, Lightsail, WorkSpaces, IoT Core, Connect, Schema Conversion, link aggregation, Chef and Puppet | none | 0 of 123. GRE tunnels: 2, both Zscaler | **skip**: only the area that names them needs them. |

### 3b. Ten more gaps: evidence only

| Gap | Reports | Postings (of 139) |
|---|---|---|
| Single sign-on to AWS accounts (IAM Identity Center) | [EPAM, AWS and DevOps engineer, 2026](https://prachub.com/interview-experiences/epam-aws-and-devops-engineer-interview-on-sso-and-live-scripting-37715): how does single sign-on work in AWS? | IAM Identity Center by name: 0. SAML or single sign-on in general: 24, 19 companies |
| Fields of the TCP header | [GeeksforGeeks, cloud support associate, 2020](https://www.geeksforgeeks.org/amazon-aws-interview-experience-for-cloud-support-associate-2020/), Glassdoor for the area Networking (no date). New: [Google, network engineer, Sep 2026](https://prachub.com/interview-experiences/google-network-engineer-interview-on-tcp-flags-and-bgp-37361) (name the six flags and say what each one does), [Cisco, network engineer, May 2026](https://prachub.com/interview-experiences/cisco-network-engineer-interview-on-tcp-bgp-and-packet-behavior-39465) (what the flags do at the start and at the end) | 0 |
| How many TCP connections a load balancer makes | [Amazon, technical account manager, 2025](https://prachub.com/interview-experiences/amazon-technical-account-manager-tam-interview-with-tls-and-load-balancer-questions-638) | Load balancers in general: 9 |
| What the kernel does for security | the same Amazon report, 2025. No other | 0 |
| Least privilege for roles | [Capgemini, cloud engineer, 2025](https://prachub.com/interview-experiences/capgemini-cloud-platform-engineer-interview-with-aws-infrastructure-and-terraform-at-a-walk-in-38471): how do you design IAM roles? | IAM: 8. Role-based access: 1 |
| The cheapest way to host an app | none at hand | Cost: 4, all Snowflake |
| Business continuity against disaster recovery | [HCL, Azure L3, 2026](https://www.geeksforgeeks.org/interview-experiences/hcl-tech-azure-l3-support-devpos-interview-questions/) asks exactly this. A [prep list of 2024](https://interviewkickstart.com/blogs/interview-questions/aws-cloud-support-engineer-interview-questions) asks for a recovery plan | 8: Amazon four times (game days), Snowflake four times |
| Ending a process and its children | [goodjob.life, cloud support engineer, 2021](https://www.goodjob.life/experiences/61b2ea968ff7380012195eb4) | 0 |
| Keeping workloads apart in a network | none by name. [Google, network engineer, Sep 2026](https://prachub.com/interview-experiences/google-network-engineer-interview-on-vlans-and-traceroute-37359) asks it for VLANs | 1: Wiz ("network segmentation") |
| Runlevels | Glassdoor, cloud support engineer (Linux), no date. New: [Nutanix, systems reliability engineer, Nov 2023](https://prachub.com/interview-experiences/nutanix-systems-reliability-engineer-ii-interview-with-two-technical-interviews-and-a-manager-round-26704) | 0 |

My rank for these: useful are single sign-on, the TCP header and business continuity (a report from 2026 each). The others have one report or an old one: skip, or one line in a text that exists.

## 4. Looked missing, but the site has it under another name

| I searched for | The site has it here |
|---|---|
| Bug report, handover to the developers, steps to reproduce | `support#r-method` (follow-ups 1 and 5), `incident#inc-escalate`, `support#u-hand`, `sup-w08`, `sp-10`, term `repro-steps` |
| Several tickets at once: which one first? | `support#u-queue`, `supq-01`, `sup-j06`, `sup-r01` |
| Two critical incidents at the same time | `incident#inc-lead` (follow-up 8), `support#a-book` |
| Somebody broke into a customer's account; leaked access key | `web#web-attacks` (follow-ups 2 and 7), `sup-j03` |
| Slow NFS share | `linux#fstab` (follow-ups 2 and 3), `linux#sc-hang` |
| Too many open files; what happens when a program opens a file | `linux#fds` |
| The disk is full, but the files are deleted | `linux#full`, `linux#links`, `lin-17` |
| A process hangs, no error | `linux#strace` (not for Java: see G1) |
| The company proxy opens TLS, a certificate error only in the office | `network#proxy`, `web-20`, `sup-web-cases` no. 1 |
| Stateful against stateless firewall | `network#sgnacl` |
| Recursive against iterative DNS | `network#dns`, `nd-57` |
| How many TCP connections with a load balancer | `network#elb` (table: who ends the connection, and what breaks no. 5), `xnet-05`, term `x-forwarded-for` |
| Gateway Load Balancer | `network#elb` |
| NAT traversal of a VPN | `nd-06`, `network#ike` |
| Policy-based VPN | `network#ike` (what breaks no. 6, without the name) |
| Context switch | `linux#kernel`, `lin-74` |
| RAID | `lin-63`, `dct-stor` |
| Disaster recovery, RTO and RPO | `incident#res-dr`, term `rto` |
| Web server against application server; Nginx 403, 404, 502 | `web#web-servers` |
| How do you use AI at work? | `incident#ai-work`, `support#y-ai` |
| VLAN, spanning tree | `nd-75`, `network#dx`, `dct-cli` (only the first question, see G7) |
| Incident against problem; standard, normal and emergency change | term `incident`, `it-tickets`, `its-12` (in neither plan, see G5) |
| Mail from EC2 doesn't go out (port 25) | `nd-81` |
| How IIS handles a request, 503 from an application pool | `devops#iis` |
| Take-home with made-up tickets, a written reply | `support#r-tickets`, `sp-17` (what is missing: see G11) |
| Active Directory, Group Policy | `it-accounts` |
| Java heap space | `psk-langs`, the terms `java-heap-oom` and `oom-killer` (not the thread dump, see G1) |
| PowerShell to read and filter a file | `sup-osbasics` |
| Traceroute, step by step | `network#trace` |
| Someone answers slowly, always 5 seconds | `support#s-live-slow` |

Compared with the reported words and fully answered (the questions with the most reports): `network#open`, `network#dns`, `linux#boot`, `network#layers`, `network#handshake`, `network#tcpudp`, `network#tls`, `sup-osbasics`, `linux#full`, `linux#memory`, `linux#load`, `support#u-angry`, `support#r-method`, `db#dbtypes`.

## 5. Looked at and dropped

| Topic | Why |
|---|---|
| Zero Trust against VPN | Not explained on the site: only one company card names it (searched: zero trust, ZTNA, secure access service edge). 3 of 139 postings ask for it: [Zscaler](https://job-boards.greenhouse.io/zscaler/jobs/5327780007) and Cloudflare twice. No report from a support interview. Skip, except for these two employers. |
| Storage Gateway, DataSync, Lightsail, Outposts, Snowball, Control Tower, Compute Optimizer, deletion of KMS keys, iSCSI | No report and no posting outside Amazon names them. |
| CodeDeploy, CloudFormation, ECS, EKS, Cognito | The site has them. No support report from 2024 to 2026 names them, so nothing to add. |
| Oracle internals | One employer (Oracle). |
| SIP and VoIP | Postings: 5 of 139, only Twilio, Five9 and ElevenLabs. The site has `ind-voice` in another area. |
| Names of the TCP flags PSH and URG | One report for a network engineer at Google. |
| What several processors are good for | One report. |
| Salesforce Apex, partner programs, Matillion, F5, FortiGate, CentOS, VBScript | A product of one employer, or an old name. |
| Hypervisors | One report, by a maker of hypervisors (Nutanix). `psk-virt` is enough. |
| ITIL certificate | 1 of 139 postings (Five9). The words are enough, see G5. |

## 6. The postings

**139 texts from 56 companies, open in December 2026**: 16 from Amazon (AWS), 123 from 55 other employers. I took them from the public job boards of 158 companies (18,815 open jobs), kept the titles that fit the three jobs, and merged texts that were the same in several cities. 11 more from Red Hat, Oracle, Microsoft and Google are not in the counts, because their boards give only a part of the text.

### 6a. Share of each skill

The script counts a text once, however often the word stands in it. I read a sample of the matched lines for each row (all lines when there are fewer than 15) and changed a pattern when it caught wrong words, such as links for HTTP or "reproductive health" for reproduce. A few matches can still come from the text about the company.

| Skill | Texts of 139 | Companies | Outside Amazon, of 123 | Companies |
|---|---|---|---|---|
| Python | 74 | 37 | 65 | 36 |
| Linux or Unix | 71 | 31 | 60 | 30 |
| REST or other APIs | 65 | 36 | 62 | 35 |
| Networking in general | 60 | 24 | 49 | 23 |
| Root cause | 50 | 24 | 37 | 23 |
| On call | 49 | 31 | 46 | 30 |
| Reproduce the fault | 48 | 24 | 43 | 23 |
| SQL | 43 | 19 | 43 | 19 |
| Azure | 41 | 23 | 38 | 22 |
| Google Cloud | 41 | 23 | 38 | 22 |
| Bugs and escalations to engineering | 39 | 24 | 39 | 24 |
| Reading logs | 38 | 25 | 37 | 24 |
| JavaScript, TypeScript or Node | 37 | 23 | 30 | 22 |
| Kubernetes | 37 | 23 | 37 | 23 |
| HTTP as a protocol | 35 | 16 | 27 | 15 |
| DNS | 35 | 13 | 25 | 12 |
| Java | 34 | 15 | 27 | 14 |
| Docker, containers | 33 | 23 | 32 | 22 |
| AI tools at work (asked of the candidate) | 33 | 19 | not split |  |
| TCP/IP | 32 | 13 | 22 | 12 |
| Windows | 30 | 13 | 21 | 12 |
| Incident management | 30 | 18 | 25 | 17 |
| Routing or switching | 26 | 8 | 17 | 7 |
| SAML or single sign-on | 24 | 19 | 23 | 18 |
| Firewalls | 24 | 10 | 16 | 9 |
| TLS, SSL, certificates | 23 | 14 | 22 | 13 |
| Active Directory, LDAP, identity provider | 18 | 13 | 17 | 12 |
| Observability tools by name | 15 | 12 | 14 | 11 |
| Terraform or other infrastructure as code | 15 | 8 | 15 | 8 |
| An LLM or model product to support | 13 | 11 | not split |  |
| Wireshark, tcpdump, packet captures | 12 | 7 | 10 | 6 |
| VPN or IPsec | 10 | 5 | 9 | 4 |
| Proxies | 9 | 5 | 9 | 5 |
| Load balancers | 9 | 7 | 9 | 7 |
| VLAN | 8 | 4 | 7 | 3 |
| Web servers by name (Nginx, Apache, IIS, Tomcat) | 6 | 5 | 5 | 4 |
| Stack traces | 5 | 5 | 5 | 5 |
| BGP | 3 | 2 | 2 | 1 |
| Thread dumps or JVM | 2 | 1 | 2 | 1 |

The two rows without a split were counted by reading every line.

### 6b. All 139 postings

| Company | Title | Date on the board |
|---|---|---|
| amplitude | [Technical Support Engineer](https://jobs.ashbyhq.com/amplitude/cc52ed40-7eb9-426d-8684-9c124140aab2) | 2026-11-20 |
| anthropic | [Support Engineer](https://job-boards.greenhouse.io/anthropic/jobs/5228463008) | 2026-05-22 |
| appian | [Senior Application Support Engineer](https://job-boards.greenhouse.io/appian/jobs/8229776) | 2026-09-24 |
| asana | [API Support Engineer](https://www.asana.com/jobs/apply/8221174?gh_jid=8221174) | 2026-10-07 |
| asana | [Designated Support Engineer NAMER](https://www.asana.com/jobs/apply/8304617?gh_jid=8304617) | 2026-12-15 |
| AWS | [Cloud Support Associate (German & English speaking)](https://www.amazon.jobs/en/jobs/10393765/cloud-support-associate-german-english-speaking) | 2026-04-16 |
| AWS | [Cloud Support Associate Internship - April 2027 start, Support Engineering](https://www.amazon.jobs/en/jobs/10567708/cloud-support-associate-internship-april-2027-start-support-engineering) | 2026-10-02 |
| AWS | [Cloud Support Engineer - Big Data, AWS Support Engineering](https://www.amazon.jobs/en/jobs/10604683/cloud-support-engineer-big-data-aws-support-engineering) | 2026-11-13 |
| AWS | [Cloud Support Engineer - Developer and Mobile Services, AWS Support Engineering](https://www.amazon.jobs/en/jobs/10604685/cloud-support-engineer-developer-and-mobile-services-aws-support-engineering) | 2026-11-13 |
| AWS | [Cloud Support Engineer - Linux](https://www.amazon.jobs/en/jobs/10625253/cloud-support-engineer-linux) | 2026-12-10 |
| AWS | [Cloud Support Engineer - Networking, AWS Support Engineering](https://www.amazon.jobs/en/jobs/10604682/cloud-support-engineer-networking-aws-support-engineering) | 2026-11-13 |
| AWS | [Cloud Support Engineer (Analytics)](https://www.amazon.jobs/en/jobs/10632666/cloud-support-engineer-analytics) | 2026-12-17 |
| AWS | [Cloud Support Engineer (German & English speaking), Support Engineering](https://www.amazon.jobs/en/jobs/10447524/cloud-support-engineer-german-english-speaking-support-engineering) | 2026-06-12 |
| AWS | [Cloud Support Engineer (German & English speaking), Support Engineering (German & English speaking)](https://www.amazon.jobs/en/jobs/10447523/cloud-support-engineer-german-english-speaking-support-engineering-german-english-speaking) | 2026-06-12 |
| AWS | [Cloud Support Engineer (German & English speaking), Support Engineering (German & English speaking)](https://www.amazon.jobs/en/jobs/10578340/cloud-support-engineer-german-english-speaking-support-engineering-german-english-speaking) | 2026-10-14 |
| AWS | [Cloud Support Engineer (Media), AWS Products and Vertical Support](https://www.amazon.jobs/en/jobs/10632692/cloud-support-engineer-media-aws-products-and-vertical-support) | 2026-12-18 |
| AWS | [Cloud Support Engineer (Media), Unified Operations Media](https://www.amazon.jobs/en/jobs/10597254/cloud-support-engineer-media-unified-operations-media) | 2026-11-09 |
| AWS | [Cloud Support Engineer, Support Engineering](https://www.amazon.jobs/en/jobs/10530735/cloud-support-engineer-support-engineering) | 2026-09-06 |
| AWS | [Domain Specialist Engineer, AWS Support Engineering](https://www.amazon.jobs/en/jobs/10598341/domain-specialist-engineer-aws-support-engineering) | 2026-11-05 |
| AWS | [Principal Support Engineer, AWS Support Engineering](https://www.amazon.jobs/en/jobs/10620732/principal-support-engineer-aws-support-engineering) | 2026-12-10 |
| AWS | [Support Engineer II, AWS Support Engineering](https://www.amazon.jobs/en/jobs/10602405/support-engineer-ii-aws-support-engineering) | 2026-11-11 |
| axonius | [Technical Support Engineer](https://www.axonius.com/company/careers/open-jobs?gh_jid=8203799003) | 2026-11-13 |
| axonius | [Technical Support Engineer (SkillBridge: On-the-job training)](https://www.axonius.com/company/careers/open-jobs?gh_jid=8009643003) | 2026-09-30 |
| blacksmith | [Technical Support Engineer](https://jobs.ashbyhq.com/Blacksmith/a9c05326-b896-4246-b70a-284880b04253) | 2026-03-04 |
| braze | [Senior Technical Support Specialist](https://job-boards.greenhouse.io/braze/jobs/8045092) | 2026-08-06 |
| braze | [Technical Support Engineer](https://job-boards.greenhouse.io/braze/jobs/8324605) | 2026-10-30 |
| braze | [Technical Support Specialist](https://job-boards.greenhouse.io/braze/jobs/8313344) | 2026-10-22 |
| celonis | [Customer Support Engineer - Level 2](https://job-boards.greenhouse.io/celonis/jobs/6647315003?gh_jid=6647315003) | 2025-07-28 |
| circleci | [Senior Support Engineer](http://www.circleci.com/careers/jobs/8948781002/?gh_jid=8948781002) | 2026-11-18 |
| circleci | [Support Engineer](http://www.circleci.com/careers/jobs/8950379002/?gh_jid=8950379002) | 2026-12-07 |
| clickhouse | [Senior Technical Support Engineer - Japan](https://jobs.ashbyhq.com/clickhouse/dff279b0-4b9d-4aad-b2bf-9385dbeedd8a) | 2026-10-01 |
| clickhouse | [Technical Support Engineer - EMEA](https://jobs.ashbyhq.com/clickhouse/fd8daa96-8c56-4f15-9817-ce55e97a8964) | 2026-12-17 |
| cloudflare | [Technical Support Engineer, Application Services](https://boards.greenhouse.io/cloudflare/jobs/8229993?gh_jid=8229993) | 2026-09-25 |
| cloudflare | [Technical Support Engineer, Developer Platform](https://boards.greenhouse.io/cloudflare/jobs/8329741?gh_jid=8329741) | 2026-10-29 |
| cloudflare | [Technical Support Engineer, Zero Trust](https://boards.greenhouse.io/cloudflare/jobs/8352969?gh_jid=8352969) | 2026-11-11 |
| cloudflare | [Technical Support Engineer, Zero Trust](https://boards.greenhouse.io/cloudflare/jobs/8229998?gh_jid=8229998) | 2026-09-27 |
| collibra | [Senior Customer Support Engineer](https://www.collibra.com/us/en/company/careers/job-listing/?gh_jid=8261379) | 2026-10-07 |
| coreweave | [Technical Support Engineer (Bare Metal)](https://coreweave.com/careers/job?4715039006&board=coreweave&gh_jid=4715039006) | 2026-09-21 |
| coreweave | [Technical Support Engineer II - CoreWeave Forge](https://coreweave.com/careers/job?4711345006&board=coreweave&gh_jid=4711345006) | 2026-09-04 |
| coreweave | [Technical Support Engineer III](https://coreweave.com/careers/job?4568136006&board=coreweave&gh_jid=4568136006) | 2025-05-16 |
| crusoe | [Senior Cloud Support Engineer](https://jobs.ashbyhq.com/Crusoe/2b51201b-1830-4c3e-89ec-146fd34a52d7) | 2026-12-02 |
| crusoe | [Senior Cloud Support Engineer - Managed Inference](https://jobs.ashbyhq.com/Crusoe/f5961d4a-cd6f-49ca-b3cc-e68272fd94e7) | 2026-10-14 |
| databricks | [Senior Support Engineer (GovOps)](https://databricks.com/company/careers/open-positions/job?gh_jid=8798215002) | 2026-09-10 |
| databricks | [Sr. Designated Support Engineer](https://databricks.com/company/careers/open-positions/job?gh_jid=8817828002) | 2026-09-17 |
| databricks | [Sr. Designated Support Engineer - Spark](https://databricks.com/company/careers/open-positions/job?gh_jid=8907735002) | 2026-11-02 |
| digitalocean | [Associate Cloud Support Engineer](https://www.digitalocean.com/careers/position/apply/?gh_jid=8351046) | 2026-12-11 |
| digitalocean | [Cloud Support Engineer](https://www.digitalocean.com/careers/position/apply/?gh_jid=8096333) | 2026-12-14 |
| digitalocean | [Sr.Cloud Support Engineer-Database](https://www.digitalocean.com/careers/position/apply/?gh_jid=7776000) | 2026-04-07 |
| dropbox | [Senior Developer Support Engineer, Object Storage](https://jobs.dropbox.com/listing/8430025?gh_jid=8430025) | 2026-12-04 |
| elastic | [Senior Support Engineer](https://jobs.elastic.co/jobs?gh_jid=8346174&gh_jid=8346174) | 2026-11-07 |
| elastic | [Senior Support Engineer - 3rd Shift](https://jobs.elastic.co/jobs?gh_jid=8243234&gh_jid=8243234) | 2026-10-01 |
| elevenlabs | [Technical Customer Support Specialist](https://jobs.ashbyhq.com/ElevenLabs/f2bf078d-d104-4a7b-96fd-5187a550f4a0) | 2026-11-22 |
| figma | [Support Engineer, AI & Automations](https://boards.greenhouse.io/figma/jobs/5802956004?gh_jid=5802956004) | 2026-02-12 |
| five9 | [Technical Support Engineer - Hypercare](https://www.five9.com/about/careers/job-detail?gh_jid=6290994004) | 2026-12-11 |
| gitlab | [Senior Assigned Support Engineer (AMER)](https://job-boards.greenhouse.io/gitlab/jobs/8709925002) | 2026-08-20 |
| gitlab | [Senior Support Engineer](https://job-boards.greenhouse.io/gitlab/jobs/8692880002) | 2026-08-18 |
| intercom | [Technical Support Engineer](https://job-boards.greenhouse.io/intercom/jobs/8412253) | 2026-11-24 |
| intercom | [Technical Support Engineer](https://job-boards.greenhouse.io/intercom/jobs/7122157) | 2025-07-31 |
| jfrog | [Developer Support Engineer - Netanya](https://join.jfrog.com/job/?job=8264438&gh_jid=8264438) | 2026-10-13 |
| jfrog | [Developer Support Engineer (EMEA Shift)](https://join.jfrog.com/job/?job=8255858&gh_jid=8255858) | 2026-10-06 |
| kong | [Senior Technical Support Engineer](https://jobs.ashbyhq.com/kong/e022613c-5246-40f4-9c03-38b85394e62d) | 2026-09-15 |
| langchain | [Technical Support Engineer (EMEA)](https://jobs.ashbyhq.com/langchain/46c1a69d-5eff-425f-8f76-da7ddf047dd4) | 2026-10-29 |
| logicmonitor | [Technical Support Engineer](https://www.logicmonitor.com/career/?gh_jid=8418571) | 2026-12-07 |
| matillion | [Support Engineer](https://jobs.lever.co/matillion/e47bc8d9-3143-43a8-a4ca-6684c1bf921e) | 2026-11-20 |
| netskope | [Sr. Cloud Support Engineer](https://www.netskope.com/company/careers/open-positions/?gh_jid=8461062) | 2026-12-07 |
| notion | [Enterprise Technical Support Engineer](https://jobs.ashbyhq.com/notion/15f37b73-d217-469a-adfc-2e50cc9e2374) | 2026-04-27 |
| notion | [Enterprise Technical Support Specialist](https://jobs.ashbyhq.com/notion/76a87acc-4773-4dac-be09-72e140962089) | 2026-12-07 |
| openai | [AI Support Engineer - San Francisco](https://jobs.ashbyhq.com/openai/1a979fd4-1bce-484e-a416-aed2810677a6) | 2026-02-24 |
| openai | [AI Support Engineer - Toronto](https://jobs.ashbyhq.com/openai/d7a7c653-19d8-43db-800e-ce4dd2abf9ec) | 2026-08-15 |
| openai | [AI Support Engineer, Ads - San Francisco](https://jobs.ashbyhq.com/openai/9a625bed-2432-43c2-a31e-05e862633819) | 2026-12-18 |
| openai | [Dedicated Support Engineer - San Francisco](https://jobs.ashbyhq.com/openai/2348230a-295f-434d-9b16-653e01ddbd0b) | 2026-09-24 |
| openai | [Senior Support Engineer - Dublin](https://jobs.ashbyhq.com/openai/988016e1-de50-42be-925a-438b97291c5d) | 2025-01-22 |
| palantir | [Support Engineer](https://jobs.lever.co/palantir/6f1680dc-3b2e-4ce5-aeb3-dacc159a874a) | 2026-12-08 |
| render | [Senior Support Engineer](https://jobs.ashbyhq.com/render/b8f242d7-8043-4d2f-a38e-748c0b6f8613) | 2026-12-23 |
| replit | [Premium Support Engineer (Japan)](https://jobs.ashbyhq.com/replit/f4254bd9-e155-4294-8239-6c2033e37136) | 2026-11-19 |
| replit | [Support Engineer I (FC, Weekend Shift)](https://jobs.ashbyhq.com/replit/951e0ebb-a957-45fa-8763-d56ba46750b4) | 2026-11-02 |
| samsara | [Product Support Engineer III](https://www.samsara.com/company/careers/roles/8438515?gh_jid=8438515) | 2026-12-23 |
| semgrep | [Senior Technical Support Engineer(Singapore; 12pm-9pm shift)](https://jobs.ashbyhq.com/semgrep/24668903-d414-42b8-880f-26c94e93b6ca) | 2026-12-04 |
| sigmacomputing | [Technical Support Engineer](https://job-boards.greenhouse.io/sigmacomputing/jobs/7767924003) | 2026-06-10 |
| singlestore | [Support Engineer](https://job-boards.greenhouse.io/singlestore/jobs/8230462) | 2026-09-24 |
| snowflake | [Cloud Support Engineer - Japanese Speaking](https://jobs.ashbyhq.com/snowflake/1e128d1a-b3d5-4ff3-8b34-60a81165d27f) | 2026-10-21 |
| snowflake | [Cloud Support Engineer (Night Shift)](https://jobs.ashbyhq.com/snowflake/86da04ed-74b3-4cde-aa86-98cb580f63a6) | 2026-11-23 |
| snowflake | [Senior Cloud Support Engineer](https://jobs.ashbyhq.com/snowflake/cae8f27a-6ba8-402c-9032-e002f990dc5f) | 2026-12-04 |
| snowflake | [Senior Designated Support Engineer](https://jobs.ashbyhq.com/snowflake/7417e7ab-8ad2-4968-ad4b-fac7406b5d5f) | 2026-12-09 |
| snowflake | [Senior Designated Support Engineer](https://jobs.ashbyhq.com/snowflake/bb25fd01-e979-492a-89c0-ed99cc008e36) | 2026-12-01 |
| snowflake | [Senior Technical Support Engineer, Observe by Snowflake](https://jobs.ashbyhq.com/snowflake/9da775b9-2bdf-4ef2-a59a-ffc49381459d) | 2026-09-30 |
| snowflake | [Staff Cloud Support Engineer](https://jobs.ashbyhq.com/snowflake/fc24afeb-7431-4055-bc23-9d25a2cd7baf) | 2026-12-09 |
| snowflake | [Staff Cloud Support Engineer](https://jobs.ashbyhq.com/snowflake/22d479f0-d6ed-488f-bc54-cb28b31d3643) | 2026-12-09 |
| snowflake | [Staff Cloud Support Engineer](https://jobs.ashbyhq.com/snowflake/4799038a-dfcc-42e8-9595-abcbc91823be) | 2026-11-20 |
| snowflake | [Staff Designated Support Engineer](https://jobs.ashbyhq.com/snowflake/631f5d58-a2e7-4717-9892-3e0fa8c3b464) | 2026-09-30 |
| socket | [Technical Support Engineer, APAC](https://jobs.ashbyhq.com/socket/c5a98f1a-8c17-43de-afb7-1cfb1c34cc1e) | 2026-09-28 |
| starburst | [Customer Support Engineer](https://job-boards.greenhouse.io/starburst/jobs/5455394008) | 2026-10-21 |
| starburst | [Technical Support Engineer](https://job-boards.greenhouse.io/starburst/jobs/5470188008) | 2026-11-03 |
| sumologic | [Technical Support Engineer](https://job-boards.greenhouse.io/sumologic/jobs/8484691) | 2026-12-14 |
| supabase | [Database Support Engineer (AMER)](https://jobs.ashbyhq.com/supabase/f18b1173-51c3-4ff6-bcda-89f8111931f4) | 2025-12-17 |
| supabase | [Database Support Engineer (APAC)](https://jobs.ashbyhq.com/supabase/62945518-2468-4cf5-9f36-904b60f75183) | 2025-12-17 |
| supabase | [Database Support Engineer (EMEA)](https://jobs.ashbyhq.com/supabase/3889002e-536e-4046-a330-70e942b0cc96) | 2025-12-17 |
| supabase | [Database Support Engineer (Japanese Speaking)](https://jobs.ashbyhq.com/supabase/ab8d1463-bc97-417f-97b1-bfc1fe619b3e) | 2026-09-23 |
| supabase | [Support Engineer (EMEA)](https://jobs.ashbyhq.com/supabase/c01f7436-1fdd-4a3e-8b96-8cadc33b006e) | 2025-05-30 |
| tanium | [Technical Support Engineer](https://job-boards.greenhouse.io/tanium/jobs/7642521) | 2026-02-25 |
| tigerdata | [Database Support Engineer - Spain](https://jobs.ashbyhq.com/TigerData/ad4d08bc-1f76-4901-918a-2eb19e619acd) | 2026-08-25 |
| tines | [Technical Support Engineer II - Federal](https://job-boards.greenhouse.io/tines/jobs/6225649004) | 2026-10-15 |
| togetherai | [Technical Support Engineer (GPU Cluster), India](https://job-boards.greenhouse.io/togetherai/jobs/4840844007) | 2025-08-28 |
| togetherai | [Technical Support Engineer (GPU Clusters) - US Weekends](https://job-boards.greenhouse.io/togetherai/jobs/5202015007) | 2026-08-04 |
| togetherai | [Technical Support Engineer (Inference)](https://job-boards.greenhouse.io/togetherai/jobs/5311305007) | 2026-11-30 |
| twilio | [Personalized Support Engineer 2](https://job-boards.greenhouse.io/twilio/jobs/8406763) | 2026-11-20 |
| twilio | [Technical Support engineer 2](https://job-boards.greenhouse.io/twilio/jobs/8469228) | 2026-12-11 |
| twilio | [Technical Support Engineer 2](https://job-boards.greenhouse.io/twilio/jobs/8486142) | 2026-12-16 |
| twilio | [Technical Support Engineer 2](https://job-boards.greenhouse.io/twilio/jobs/8028473) | 2026-11-05 |
| twilio | [Technical Support Engineer 2](https://job-boards.greenhouse.io/twilio/jobs/8414242) | 2026-12-01 |
| twilio | [Technical Support Engineer 2](https://job-boards.greenhouse.io/twilio/jobs/8435213) | 2026-12-15 |
| twilio | [Technical Support Engineer 3](https://job-boards.greenhouse.io/twilio/jobs/8484656) | 2026-12-18 |
| twilio | [Technical Support Expert 2](https://job-boards.greenhouse.io/twilio/jobs/8438111) | 2026-12-07 |
| veeva | [Product Support Engineer](https://jobs.lever.co/veeva/05621a9a-8949-45dc-a029-0f556df60869) | 2023-04-21 |
| veeva | [Product Support Engineer](https://jobs.lever.co/veeva/47e940df-8240-4825-836f-5ef1bcf55556) | 2023-02-16 |
| veeva | [Technical Operations Support Engineer](https://jobs.lever.co/veeva/0de34a06-2a19-4806-bd75-cd7b9d54c80c) | 2026-09-23 |
| vercel | [Customer Support Engineer](https://job-boards.greenhouse.io/vercel/jobs/6230763004) | 2026-10-21 |
| verkada | [Senior Technical Support Engineer](https://job-boards.greenhouse.io/verkada/jobs/4997665007) | 2025-12-15 |
| verkada | [Technical Support Engineer](https://job-boards.greenhouse.io/verkada/jobs/5063200007) | 2026-02-26 |
| verkada | [Technical Support Engineer](https://job-boards.greenhouse.io/verkada/jobs/5223282007) | 2026-08-27 |
| verkada | [Technical Support Engineer](https://job-boards.greenhouse.io/verkada/jobs/4134221007) | 2023-11-10 |
| verkada | [Technical Support Engineer - Industrial Placement 2027 (12-months)](https://job-boards.greenhouse.io/verkada/jobs/5162206007) | 2026-06-15 |
| verkada | [Technical Support Engineer - University Graduate 2027](https://job-boards.greenhouse.io/verkada/jobs/5121488007) | 2026-09-08 |
| verkada | [Technical Support Engineer (Bilingual English/Japanese)](https://job-boards.greenhouse.io/verkada/jobs/5269983007) | 2026-10-23 |
| verkada | [Technical Support Engineering Intern - Spring 2027](https://job-boards.greenhouse.io/verkada/jobs/5056164007) | 2026-09-08 |
| wizinc | [Designated Support Engineer](https://www.wiz.io/careers/job/4734398006/:title?gh_jid=4734398006) | 2026-12-10 |
| wizinc | [Solutions Support Engineer](https://www.wiz.io/careers/job/4714932006/:title?gh_jid=4714932006) | 2026-09-23 |
| wizinc | [Solutions Support Engineer, (Cloud Security & AI)](https://www.wiz.io/careers/job/4734396006/:title?gh_jid=4734396006) | 2026-12-10 |
| wizinc | [Solutions Support Engineer, São Paulo (SP), Brazil](https://www.wiz.io/careers/job/4710117006/:title?gh_jid=4710117006) | 2026-09-03 |
| writer | [Support engineer (UK)](https://jobs.ashbyhq.com/WRITER/3a79a494-651b-467b-a409-3e466298e9b2) | 2026-12-16 |
| writer | [Support engineer (US)](https://jobs.ashbyhq.com/WRITER/cfcac353-08d5-4f0b-b9b9-50cf03570556) | 2026-12-16 |
| yugabyte | [Technical Support Engineer](https://job-boards.greenhouse.io/yugabyte/jobs/4683728006) | 2026-05-22 |
| yugabyte | [Technical Support Engineer APJ](https://job-boards.greenhouse.io/yugabyte/jobs/4677134006) | 2026-05-05 |
| zscaler | [Designated Support Engineer III](https://job-boards.greenhouse.io/zscaler/jobs/5267155007) | 2026-11-11 |
| zscaler | [Product Support Engineer III - ZTB (SDWAN)](https://job-boards.greenhouse.io/zscaler/jobs/5297253007) | 2026-11-17 |
| zscaler | [Senior Focal Support Engineer](https://job-boards.greenhouse.io/zscaler/jobs/5239106007) | 2026-10-14 |
| zscaler | [Senior Product Support Engineer](https://job-boards.greenhouse.io/zscaler/jobs/5312563007) | 2026-12-01 |
| zscaler | [Senior Technical Support Engineer](https://job-boards.greenhouse.io/zscaler/jobs/5246313007) | 2026-10-07 |
| zscaler | [Senior Technical Support Engineer, Performance & Latency](https://job-boards.greenhouse.io/zscaler/jobs/5327780007) | 2026-12-17 |

## 7. The interview reports

**Reported questions that the repository already had:** 883 rows for these jobs in `rq-aws-support.json`, `support-sup.json`, `support-net-linux-it.json`, `amazon.json` and the support rows of `support-devops.json`. 6 rows had no `ref` and were judged one by one: Index State Management in OpenSearch (part 3), three on Oracle databases, one on Salesforce Apex, one on partner programs (part 5). For the 14 items with the most reports (208 rows) I compared every reported wording with the text of the site. For the rest I checked where the `ref` leads and compared a sample.

**New reports:** 203 pages of PracHub, read by me (second-hand, by year: 2023: 5, 2024: 80, 2025: 41, 2026: 77). 92 are for support and customer engineer jobs, listed below. The other 111 are for neighboring jobs: cloud, platform or DevOps engineer 33, other (software, data and so on) 30, site reliability or production engineer 19, network engineer 13, security engineer 7, solutions, sales or systems engineer 6, operations or IT 3.

**What the 92 support reports name** (matched lines read, wrong hits removed): a coding task 24, a take-home 17 and 4 more with a demo or a presentation, SQL or databases 15, Java or object orientation 13 (Java by name 8), networking 11. The site already leads there, except for the parts of a take-home in G11. Java basics I did not compare.

**Also read:** a [GeeksforGeeks report on a cloud support associate interview, Nov 2023](https://www.geeksforgeeks.org/interview-experiences/aws-interview-experience-for-cloud-support-associate-on-campus/) and GitLab's own [page on its support interviews](https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/). Glassdoor lists of about 20 employers only as search text.

| Company | Job | Reported | Result |
|---|---|---|---|
| Abbott | [Technical Support Specialist](https://prachub.com/interview-experiences/abbott-technical-support-specialist-interview-with-a-recruiter-call-and-a-technical-discussion-3605) | May 2026 | rejected |
| Accenture | [App Cloud Support Associate](https://prachub.com/interview-experiences/accenture-app-cloud-support-associate-interview-on-aws-and-past-projects-37967) | Sep 2026 | offer |
| ADCI - Karnataka | [Customer Success Engineer](https://prachub.com/interview-experiences/adci-karnataka-customer-success-engineer-interview-ai-topics-and-approachable-coding-ba143f686c) | Jul 2026 |  |
| Adyen | [Technical Support Engineer](https://prachub.com/interview-experiences/adyen-technical-support-engineer-take-home-with-no-follow-up-16703) | Nov 2024 |  |
| Airtable | [Customer Success Engineer](https://prachub.com/interview-experiences/airtable-customer-success-engineer-interview-scripted-questions-and-unclear-system-prompts-c30c9f5eec) | Oct 2025 |  |
| Amazon Development Center U.S. | [Customer Success Engineer](https://prachub.com/interview-experiences/amazon-development-center-u-s-customer-success-engineer-interview-approachable-coding-and-ai-0d2147ce6c) | Jul 2026 |  |
| Amazon | [Cloud Support Associate Intern](https://prachub.com/interview-experiences/cloud-presentation-and-network-troubleshooting-37014) | Apr 2025 | offer |
| Amazon | [Service Engineer](https://prachub.com/interview-experiences/amazon-service-engineer-interview-on-bgp-aws-and-automation-37264) | May 2026 | rejected |
| Amazon | [Technical Account Manager](https://prachub.com/interview-experiences/amazon-technical-account-manager-interview-with-an-online-assessment-and-an-unconfirmed-phone-screen-639) | Mar 2025 | rejected |
| Amazon | [Technical Account Manager](https://prachub.com/interview-experiences/technical-account-manager-screen-and-a-move-from-l6-to-l5-36486) | Oct 2026 |  |
| Anthropic | [Product Support Specialist](https://prachub.com/interview-experiences/anthropic-product-support-specialist-interview-take-home-and-manager-round-in-two-weeks-3935) | May 2025 | offer |
| Anthropic | [Product Support Specialist](https://prachub.com/interview-experiences/anthropic-product-support-specialist-interview-with-a-metric-design-question-and-a-lengthy-wait-33012) | Jun 2026 | rejected |
| Blue Cross and Blue Shield of Minnesota | [Technical Support Engineer](https://prachub.com/interview-experiences/blue-cross-and-blue-shield-of-minnesota-technical-support-engineer-interview-with-a-logic-puzzle-and-written-take-home-33387) | Mar 2025 | offer |
| BNY Mellon | [Software Service Engineer](https://prachub.com/interview-experiences/bny-mellon-software-service-engineer-interview-on-networking-fundamentals-26348) | Mar 2024 | rejected |
| Cae | [Simulator Support Engineer](https://prachub.com/interview-experiences/cae-simulator-support-engineer-interview-on-hardware-and-networking-15851) | Dec 2024 | offer |
| Costar Group | [Technical Support](https://prachub.com/interview-experiences/costar-technical-support-interview-with-rest-apis-oop-and-an-onsite-lunch-20504) | Aug 2024 | rejected |
| Databricks | [Technical Solutions Engineer - Platform](https://prachub.com/interview-experiences/databricks-technical-solutions-engineer-screen-on-hands-on-spark-experience-37590) | Jun 2026 | rejected |
| Dataiku | [Technical Solutions Engineer](https://prachub.com/interview-experiences/dataiku-technical-solutions-engineer-interview-with-a-take-home-exercise-24539) | Jun 2024 | rejected |
| Drw | [Customer Success Engineer](https://prachub.com/interview-experiences/drw-customer-success-engineer-interview-three-back-to-back-interviews-followed-by-a-location-rejection-2013d26437) | Jan 2026 |  |
| DXC Technology | [Applications Operations Support](https://prachub.com/interview-experiences/dxc-technology-applications-operations-support-interview-with-a-light-technical-focus-25216) | Aug 2024 | offer |
| e2open | [Senior Enterprise Support Engineer](https://prachub.com/interview-experiences/e2open-senior-enterprise-support-engineer-interview-with-technical-and-vp-rounds-28724) | Apr 2025 | rejected |
| eClinicalWorks | [Technical Support Engineer](https://prachub.com/interview-experiences/eclinicalworks-technical-support-engineer-interview-with-sql-on-hackerrank-29101) | Jun 2024 | offer |
| Elastic | [Customer Success Engineer](https://prachub.com/interview-experiences/elastic-customer-success-engineer-interview-through-a-recruiter-22360) | Jan 2026 | rejected |
| Emerson | [Technical Support Engineer](https://prachub.com/interview-experiences/emerson-technical-support-engineer-interview-on-leadership-and-team-cohesion-18512) | Jan 2026 |  |
| Exl | [Technical Support Engineer](https://prachub.com/interview-experiences/exl-technical-support-engineer-interview-on-verifying-a-customer-s-identity-15900) | Nov 2024 | offer |
| Fortinet | [Technical Account Manager](https://prachub.com/interview-experiences/fortinet-technical-account-manager-interview-rapid-fire-networking-security-scenarios-4552) | Feb 2025 | offer |
| Garmin International | [Product Support Specialist](https://prachub.com/interview-experiences/garmin-product-support-specialist-interview-december-phone-screen-and-onsite-3940) | Jan 2025 | offer |
| Genesys | [Sr. Engineer - Development Support](https://prachub.com/interview-experiences/genesys-senior-development-support-engineer-interview-with-api-and-networking-questions-29161) | Jul 2024 | rejected |
| Genpact | [Technical Support](https://prachub.com/interview-experiences/genpact-technical-support-interview-with-technical-fundamentals-and-hr-17117) | Jul 2026 | offer |
| Georgia Institute Of Technology | [Application Support Analyst II](https://prachub.com/interview-experiences/georgia-tech-application-support-analyst-interview-on-scripting-34976) | Jun 2024 | rejected |
| Google | [Technical Account Manager](https://prachub.com/interview-experiences/google-technical-account-manager-interview-a-recruiter-screen-and-an-accepted-offer-13708) | Jun 2026 | offer |
| Grafana Labs | [Technical Support Engineer](https://prachub.com/interview-experiences/grafana-labs-technical-support-engineer-interview-over-several-rounds-in-mid-2024-25955) | Aug 2024 | rejected |
| Gusto | [Technical Solutions](https://prachub.com/interview-experiences/gusto-technical-solutions-interview-with-an-api-build-and-a-panel-demo-11074) | Nov 2024 | rejected |
| Headway | [Customer Success Engineer](https://prachub.com/interview-experiences/headway-customer-success-engineer-interview-with-an-abrupt-manager-round-9dc43fbff1) | Mar 2023 |  |
| Hyland | [Customer Success Engineer](https://prachub.com/interview-experiences/hyland-customer-success-engineer-interview-experience-three-rounds-and-an-unclear-decision-c9b91795f5) | Jun 2026 |  |
| Impact Analytics | [Production Support Intern](https://prachub.com/interview-experiences/impact-analytics-production-support-internship-interview-with-same-day-screening-2663) | Mar 2025 | offer |
| JFrog | [Customer Success Engineer](https://prachub.com/interview-experiences/jfrog-customer-success-engineer-interview-experience-docker-and-linux-background-discussion-d5f201f95b) | Jun 2026 |  |
| KeepTruckin | [Technical Support Engineer](https://prachub.com/interview-experiences/keeptruckin-technical-support-engineer-interview-with-coding-and-database-design-26026) | Nov 2024 | rejected |
| Keeptruckin | [Technical Support Engineer](https://prachub.com/interview-experiences/keeptruckin-technical-support-engineer-interview-with-multiple-technical-rounds-13479) | Dec 2024 | rejected |
| KnowBe4 | [Customer Success Engineer](https://prachub.com/interview-experiences/knowbe4-customer-success-engineer-interview-experience-absent-follow-up-53529352c7) | Jul 2026 |  |
| Mixpanel | [Support Engineer](https://prachub.com/interview-experiences/mixpanel-support-engineer-interview-with-situational-questions-over-two-months-32331) | Jul 2024 | rejected |
| MongoDB | [Customer Success Engineer](https://prachub.com/interview-experiences/mongodb-customer-success-engineer-interview-customer-meeting-presentation-eb0e782260) | Jun 2026 |  |
| Mongodb | [Technical Services Engineer](https://prachub.com/interview-experiences/mongodb-technical-services-engineer-interview-on-sharding-and-client-work-17904) | Aug 2026 | offer |
| Mphasis | [Technical Support](https://prachub.com/interview-experiences/mphasis-technical-support-interview-covering-core-java-and-performance-testing-20786) | Aug 2024 | offer |
| Netflix | [Technical Support Engineer L5](https://prachub.com/interview-experiences/netflix-technical-support-engineer-l5-interview-with-a-flexible-recruiter-screen-24993) | Jul 2025 | rejected |
| NeueHealth | [Software Support Engineer](https://prachub.com/interview-experiences/neuehealth-software-support-engineer-interview-with-a-support-incident-triage-exercise-31030) | Feb 2025 | rejected |
| Northern Trust Corporation | [Java Support Engineer](https://prachub.com/interview-experiences/northern-trust-java-support-engineer-interview-with-two-rounds-27269) | Feb 2024 | rejected |
| Okta, inc. | [Developer Support Associate](https://prachub.com/interview-experiences/okta-inc-developer-support-associate-interview-and-what-the-rounds-covered-22156) | Jun 2024 | offer |
| Optum | [Sr Technical Support Analyst](https://prachub.com/interview-experiences/optum-senior-technical-support-analyst-interview-with-ticket-prioritization-30730) | Dec 2024 | rejected |
| Paycom | [Applications Support Analyst](https://prachub.com/interview-experiences/paycom-applications-support-analyst-interview-with-hashing-and-web-security-questions-27597) | May 2024 | rejected |
| Plaid | [Customer Success Engineer](https://prachub.com/interview-experiences/plaid-customer-success-engineer-interview-with-an-email-technical-assessment-75bbc94916) | Apr 2026 |  |
| Plaid | [Customer Success Engineer](https://prachub.com/interview-experiences/plaid-customer-success-engineer-interview-with-quickstart-homework-and-technical-questions-b0c8174c35) | Jan 2026 |  |
| Plaid | [Customer Success Engineer](https://prachub.com/interview-experiences/plaid-customer-success-engineer-take-home-with-client-style-scenarios-002c478a55) | Mar 2026 |  |
| Plaid | [Technical Support Engineer](https://prachub.com/interview-experiences/plaid-technical-support-engineer-interview-with-a-take-home-and-a-full-day-final-loop-28511) | May 2024 | rejected |
| Plaid | [Technical Support Engineer](https://prachub.com/interview-experiences/plaid-technical-support-engineer-interview-with-an-api-documentation-take-home-18417) | Sep 2024 | rejected |
| Plaid | [Technical Support Engineer](https://prachub.com/interview-experiences/plaid-technical-support-engineer-interview-with-an-api-sandbox-take-home-and-a-rescheduled-manager-interview-28512) | Mar 2026 | rejected |
| Pure Storage | [Technical Services Engineer](https://prachub.com/interview-experiences/pure-storage-technical-services-engineer-interviews-on-linux-networking-and-storage-15844) | Dec 2024 | rejected |
| Ramp | [Technical Account Manager (TAM)](https://prachub.com/interview-experiences/ramp-technical-account-manager-tam-interview-and-how-the-rounds-were-organized-23549) | Dec 2023 | offer |
| Rapid7 | [Technical Support Engineer](https://prachub.com/interview-experiences/rapid7-technical-support-engineer-interview-with-aws-questions-and-unclear-take-home-instructions-32259) | Jul 2024 | rejected |
| Retool | [Support Engineer](https://prachub.com/interview-experiences/retool-support-engineer-interview-with-a-take-home-and-a-teaching-exercise-31136) | Jan 2025 | offer |
| Retool | [Technical Account Manager (TAM)](https://prachub.com/interview-experiences/retool-technical-account-manager-interview-with-an-app-build-and-mock-customer-call-2837) | Mar 2025 | rejected |
| Salesforce | [Associate Technical Support Engineer](https://prachub.com/interview-experiences/salesforce-associate-technical-support-engineer-interview-with-hackerrank-and-a-dublin-visit-21229) | Sep 2026 | rejected |
| Salesforce | [Support Enginner](https://prachub.com/interview-experiences/salesforce-support-engineer-interview-on-dynamic-programming-and-negotiation-19210) | Mar 2026 | offer |
| Salesforce | [Technical Support Engineer](https://prachub.com/interview-experiences/salesforce-technical-support-engineer-interview-over-several-weeks-24752) | Sep 2026 | rejected |
| Samsara | [Technical Support Specialist](https://prachub.com/interview-experiences/samsara-technical-support-specialist-interview-three-weeks-and-clear-recruiter-updates-3987) | May 2026 | offer |
| Sap | [Technical Support Commerce Cloud Intern](https://prachub.com/interview-experiences/sap-commerce-cloud-technical-support-internship-interview-on-logs-and-java-18568) | Sep 2024 | rejected |
| Sap | [Technical Support Engineer](https://prachub.com/interview-experiences/sap-technical-support-engineer-interview-with-tree-traversal-and-sql-17695) | Mar 2026 | rejected |
| SAS | [Technical Support](https://prachub.com/interview-experiences/sas-technical-support-interview-with-java-and-array-questions-11681) | Apr 2025 | rejected |
| Schneider | [Cooling Solutions Technical Support L2](https://prachub.com/interview-experiences/schneider-cooling-solutions-technical-support-l2-interview-on-data-center-experience-17144) | Jan 2025 | rejected |
| Servicenow | [Support Account Manager](https://prachub.com/interview-experiences/servicenow-support-account-manager-interview-with-slow-communication-2148) | Mar 2025 | rejected |
| Servicenow | [Technical Support](https://prachub.com/interview-experiences/servicenow-technical-support-interview-on-itsm-vending-machine-design-and-dsa-19386) | Mar 2024 | rejected |
| ServiceTitan | [Customer Success Engineer](https://prachub.com/interview-experiences/servicetitan-customer-success-engineer-interview-with-recruiter-manager-and-panel-d80385af23) | May 2026 |  |
| Stripe | [Product Support Specialist](https://prachub.com/interview-experiences/stripe-product-support-specialist-interview-with-a-support-and-data-analysis-assignment-27347) | Jun 2024 | rejected |
| Stripe | [Product Support Specialist](https://prachub.com/interview-experiences/stripe-product-support-specialist-interview-with-api-troubleshooting-and-a-two-part-take-home-27853) | Aug 2024 | rejected |
| Thales | [Technical Account Manager](https://prachub.com/interview-experiences/thales-technical-account-manager-interview-recruiter-manager-and-technical-interviews-4176) | Feb 2025 | rejected |
| The Depository Trust & Clearing Corporation (DTCC) | [Lead Application Support Engineer](https://prachub.com/interview-experiences/dtcc-application-support-interview-with-a-technology-mismatch-27200) | May 2024 | rejected |
| The Depository Trust & Clearing Corporation (DTCC) | [Lead Application Support Engineer](https://prachub.com/interview-experiences/dtcc-lead-application-support-engineer-interview-after-an-online-application-25122) | Feb 2024 | offer |
| Thomson Reuters | [Application Support Engineer](https://prachub.com/interview-experiences/thomson-reuters-application-support-engineer-interview-across-three-stages-22509) | Jun 2024 | offer |
| Thomson Reuters | [Applications Support Analyst](https://prachub.com/interview-experiences/thomson-reuters-applications-support-analyst-interview-and-compensation-rejection-19754) | Jun 2024 | rejected |
| Thomson Reuters | [Technical Support Analyst](https://prachub.com/interview-experiences/thomson-reuters-technical-support-analyst-interview-with-an-onsite-exam-19753) | Oct 2023 | rejected |
| Tradeweb | [Applications Support Engineer](https://prachub.com/interview-experiences/tradeweb-applications-support-engineer-interview-with-linux-python-and-support-incident-response-32702) | Apr 2024 | offer |
| Tyler Technologies | [Software Support Specialist](https://prachub.com/interview-experiences/tyler-technologies-software-support-specialist-interview-on-troubleshooting-and-clients-15729) | Mar 2025 | offer |
| Ubs | [Trading Support Analyst](https://prachub.com/interview-experiences/ubs-trading-support-analyst-interviews-on-linux-and-sql-34061) | Aug 2026 | offer |
| Unisys | [Technical Support Engineer](https://prachub.com/interview-experiences/unisys-technical-support-engineer-interview-with-aptitude-and-technical-assessments-29607) | Nov 2024 | offer |
| ura | [Technical Support Specialist](https://prachub.com/interview-experiences/ura-technical-support-specialist-interview-on-scalable-apis-and-team-fit-15936) | Oct 2024 | offer |
| VeriPark | [Technical Support Engineer](https://prachub.com/interview-experiences/veripark-technical-support-engineer-interview-on-aptitude-oop-and-dsa-18926) | Sep 2024 | offer |
| Vertogic | [Tech Support Engineer](https://prachub.com/interview-experiences/vertogic-tech-support-engineer-interview-with-four-rounds-22731) | Jul 2024 | rejected |
| Via | [NOC Engineer](https://prachub.com/interview-experiences/via-noc-engineer-interview-over-several-weeks-of-interviews-13375) | Sep 2024 | rejected |
| Wex inc. | [Help Desk Analyst](https://prachub.com/interview-experiences/wex-inc-help-desk-analyst-interview-with-five-interviews-and-conflicting-job-descriptions-31232) | Dec 2024 | offer |
| Wp engine | [Lv1 Technical Support](https://prachub.com/interview-experiences/wp-engine-lv1-technical-support-interview-after-applying-in-mid-march-23004) | Dec 2024 | rejected |
| Wrike | [Technical Support Engineer](https://prachub.com/interview-experiences/wrike-technical-support-engineer-interview-across-three-rounds-24578) | May 2024 | rejected |
| Zoho Corporation | [Technical Support Engineer](https://prachub.com/interview-experiences/zoho-campus-technical-support-engineer-interview-with-an-internship-debate-16589) | Dec 2024 | rejected |

## 8. What I could not reach or confirm

- **Glassdoor** answers 403 to automated readers. Everything marked "Glassdoor, search text" is what a search engine showed. The exact words and sometimes the page that holds them are not certain. This matters most for G2 (all three LAMP reports), and for the Wiz, Confluent and Verkada reports.
- **PracHub** pages are second-hand and edited with AI. I read 203 of them. Four pages that I wanted refused my script (Stripe technical account manager twice, Visa site reliability, Rakuten DevOps). The Atlassian page (G1) refused the script too, and I read it through another reader.
- **Not read:** Dcard and Wikidocs (403), Jobplanet (403), Reddit, YouTube, and pages that sell test questions (left out on purpose).
- **Newest reports:** I found no interview report dated November or December 2026 for the three jobs.
- **Support at AI companies (G4):** two second-hand reports on Anthropic, none on OpenAI, LangChain, ElevenLabs or Together AI.
- **Not run:** everything on AWS. Those facts come from the manuals only. Java, PHP-FPM, Apache and MariaDB were run later the same day, for G1 and G2.
- **No official page found** for "call back the number on file" (the PDF of the US health department refuses my script), and none read for the names policy-based and route-based VPN.
- **AWS Well-Architected:** the page on incidents and problems says that it is kept "for historical reference only". Its new address in the Framework gave a 404. The sentence is quoted from the old page.
- **Amazon's postings:** 16 texts, because many offices use the same text. Note 63 read 26 texts by area, so its counts for AWS are better than mine. Mine are for the other 55 employers.
- **Plans:** until 15:05 I took a topic as "not in the plan" when it was not in `site/data/paths.js`. The live plan also takes questions from `asked.js`. I checked every plan claim in these notes again. G3 fell, and statements in G1, G2, G4, G6 and the row on Active Directory were corrected.
- **Java basics** (language and object orientation) stand in 13 of 92 new support reports. I didn't compare them with the site.
- **Time:** reported questions without an answer id were compared one by one, those with an id by sample and for the questions with the most reports. I didn't compare all 883 rows by hand.

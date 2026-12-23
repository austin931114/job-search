# Question bank: Chinese-language sources (面经), 2024 to 2026

Written 2026-12-23. ID prefix ZH-. Format and tags follow `00-method.md`.

Bottom line: the target was not met. I found 15 distinct questions dated 2024 to 2026, against a target of 25. All 15 come from 1point3acres (1p3a), and all are about SRE or Meta Production Engineer jobs. I found nothing from 2024 to 2026 in Chinese for vendor support engineer, TAM, DevOps, platform, cloud engineer or IT support jobs. Two blocks caused most of the shortfall. 1p3a pages could not be opened, so every row is read from search results. The web search budget, which is shared by every agent in this turn, ran out partway through. Another 19 questions are in the "Older or undated" table, and they are not counted.

## 1. Scope, search queries, and what was blocked

### Scope

- Included: Chinese-language candidate reports about jobs outside China in the SRE, production engineer, DevOps, platform, cloud, support, TAM and IT families, reported 2024-01 to 2026-12.
- Excluded: Amazon and AWS (covered by another session). Jobs in mainland China. Two non-North-America reports found along the way: a TikTok Singapore SRE first round ([thread-1045306](https://www.1point3acres.com/bbs/thread-1045306-1-1.html)) and a Meta PE troubleshooting round in London (named in a search summary of Meta PE threads; thread not identified). A Google Customer Engineer loop in London ([thread-948496](https://www.1point3acres.com/bbs/thread-948496-1-1.html)) was also left out.
- Location caveat: every counted thread sits on the 1p3a 海外面经 (overseas interview) board, which covers jobs outside mainland China and is mostly US. But the visible text of these threads did not name a city. Treat "US or North America" as likely, not confirmed.
- No OA items are recorded, only the fact that a test happened and its topic. Some search summaries did quote OA items from Meta PE new grad tests. I left those out on purpose.

### How each row was read

- Every row is "snippet". In this environment, the WebSearch tool returns a model-written summary of the result pages, with short quoted fragments, not raw search-engine snippets. So each row is only as reliable as that summary. One summary got a date wrong: it called the Meta PE IC4 thread a 2024 post, while another summary said it was about 130 days old, which matches its 2026 thread number. Where the summary did not say which thread a claim came from, the row says so.
- Dates: 1p3a thread numbers rise over time. The search results gave these anchors: thread 1017459 is an Akuna OA from 2023-08. Threads 1057231 and 1059290 are described as 2024. Thread 1070347 is a Google SRE report written after a layoff that February, which places it in 2024. Thread 1141727 was about 494 days old when the search engine indexed it, which places it in mid 2025. Thread 1186327 was about 130 days old, which places it around 2026-08. So "(est.)" means the date was estimated from the thread number. Threads numbered above about 1,040,000 are from 2024 or later.

### Search queries used (WebSearch, in order)

Unless marked otherwise, each query was limited to the domain 1point3acres.com.

1. 一亩三分地 SRE 面经 2025 (open web)
2. 1point3acres Google SRE 面经 店面 VO (open web)
3. DevOps 面经 北美 2024 一亩三分地 (open web)
4. support engineer 面经 一亩三分地 Datadog OR Snowflake OR MongoDB (open web; returned only English Glassdoor pages, not used)
5. "SRE" 面经 Google 2024 linux 追问 一亩三分地 店面 troubleshooting (open web, extended; returned only English prep sites, not used)
6. SRE 面经 2025 VO linux kubernetes
7. Microsoft support engineer 面经
8. Technical Account Manager TAM 面经
9. platform engineer 面经 2024 店面 terraform
10. 狗家 SRE 面试 你会刷也过不了
11. Google SRE 面经 google面经 海外面经版 troubleshooting NALSD
12. Tiktok SRE 面经 troubleshooting linux 自我打分
13. 知乎 北美 SRE 面试经历 Linux 网络 troubleshooting 面试题 (zhihu.com)
14. 北美 DevOps 面试 面经 kubernetes 美国公司 (zhihu.com, juejin.cn, csdn.net)
15. 谷歌 SRE 面试 经验 分享 美国 2024 (zhihu, juejin, csdn, bilibili, xiaohongshu)
16. Meta production engineer 面经 2024 linux troubleshooting
17. Datadog SRE OR "site reliability" 面经 店面
18. Meta PE Troubleshoot 面经 deployment vmstat
19. META PRODUCTION ENGINEER IC4 面经 systems coding
20. Meta Production Engineer NG phone screen preparation guide linux
21. technical support engineer 面经 2024 2025
22. Databricks OR Snowflake OR MongoDB support engineer 面经 interview
23. Google Cloud customer engineer OR technical solutions engineer 面经
24. Site Reliability Engineer interview experience troubleshooting round 2025
25. Google SRE interview experience phone screen 2024 Linux (failed: usage limit)
26. DevOps engineer interview experience Kubernetes Terraform 2025 (failed: usage limit)
27. Apple IS&T SRE technical phone screen interview experience
28. Google SRE 面经 log 文件 session 统计 分布式 一致性
29. 狗家SRE面经 negotiation 求建议
30. Meta Production Engineer New Graduate Full Interview Experience OA coding system behavioral
31. Meta Production Engineer Video Interview Experience and Coding Tasks
32. LinkedIn SRE 面经 2024 OR 2025 店面 linux (not run: shared search budget used up)
33. Uber OR Stripe OR Roblox OR Coinbase SRE 面经 VO (not run: same)

### What was blocked

- 1p3a forum threads (bbs): WebFetch returned HTTP 403 for threads 1184450, 1053910, 1187165 and 1016989.
- 1p3a in the built-in browser: thread-1184450 and interview/thread/1114827 both showed the Cloudflare "Just a moment" check. I closed my tab without interacting.
- The 1p3a "instant" subdomain: the session's permission classifier refused the fetch. I did not retry it.
- Bing in the built-in browser: it showed a puzzle check. I closed the tab.
- Zhihu (zhuanlan.zhihu.com/p/676498408): HTTP 403. CSDN (two posts): HTTP 521 and a timeout.
- Web search budget: after about 31 searches the tool reported that the budget for this turn, shared by every agent, was used up. So I never searched Xiaohongshu, Bilibili, YouTube, WeChat reposts, or company-specific SRE threads (LinkedIn, Uber, Stripe, Roblox, Coinbase, Snowflake, Cloudflare, Microsoft Azure). A follow-up turn could run them.
- Zhihu, CSDN and Juejin results were nearly all question banks for jobs in mainland China (运维 题库) or from companies there (Sohu Changyou, Shopee, Baidu, Tencent). I excluded them.

## 2. Main question table, 2024 to 2026 (counted)

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| ZH-01 | Coding: parse a log whose lines are timestamp, user, action, and count the sessions of each user. | SRE | Google | coding | 2025 (est.) | 1p3a | [thread-1141727](https://www.1point3acres.com/bbs/thread-1141727-1-1.html) | snippet | code-script |
| ZH-02 | Follow-up to ZH-01: how would you keep the session counts consistent when the work runs across many machines? | SRE | Google | coding | 2025 (est.) | 1p3a | [thread-1141727](https://www.1point3acres.com/bbs/thread-1141727-1-1.html) | snippet | db-dist, design |
| ZH-03 | Phone screen algorithm problem: LeetCode 2337, Move Pieces to Obtain a String, judged on many test cases. | SRE | Google | phone screen | 2025 (est.) | 1p3a | [thread-1136957](https://www.1point3acres.com/bbs/thread-1136957-1-1.html) | snippet | code-algo |
| ZH-04 | Coding: read dinosaur data files, compute each dinosaur's speed from the fields, and output the results. Reported in two threads. | Production engineer (SRE family) | Meta | phone screen | 2025 to 2026 (est.) | 1p3a | [thread-1186327](https://www.1point3acres.com/bbs/thread-1186327-1-1.html); [interview/thread/1114827](https://www.1point3acres.com/interview/thread/1114827) | snippet | code-script |
| ZH-05 | Coding: the Battleship game task. | Production engineer (SRE family) | Meta | phone screen | 2026 (est.) | 1p3a | [thread-1186327](https://www.1point3acres.com/bbs/thread-1186327-1-1.html) | snippet | code-algo |
| ZH-06 | Second screen: debug a deployment version problem on a host, using Linux commands. | Production engineer (SRE family) | Meta | phone screen | 2026 (est.) | 1p3a | [thread-1186327](https://www.1point3acres.com/bbs/thread-1186327-1-1.html) | snippet | ts-method, linux-cmd, cicd |
| ZH-07 | Onsite systems round: questions on Linux signals. | Production engineer (SRE family) | Meta | technical | 2026 (est.) | 1p3a | [thread-1186327](https://www.1point3acres.com/bbs/thread-1186327-1-1.html) | snippet | linux-proc |
| ZH-08 | Onsite systems round: questions on kernel internals. | Production engineer (SRE family) | Meta | technical | 2026 (est.) | 1p3a | [thread-1186327](https://www.1point3acres.com/bbs/thread-1186327-1-1.html) | snippet | linux-internals |
| ZH-09 | Coding: Goat Latin string rewriting (LeetCode 824). | Production engineer (SRE family) | Meta | phone screen | 2025 (est.) | 1p3a | [interview/thread/1114827](https://www.1point3acres.com/interview/thread/1114827) | snippet | code-algo |
| ZH-10 | Tech phone screen: after the coding part, an open-ended systems troubleshooting scenario. | Production engineer (SRE family) | Meta | phone screen | 2026 (est.) | 1p3a | [interview/thread/1171189](https://www.1point3acres.com/interview/thread/1171189); a 2025 report in [interview/thread/1143028](https://www.1point3acres.com/interview/thread/1143028) also had a troubleshooting round | snippet | ts-method |
| ZH-11 | Online assessment, topic only: about 20 multiple-choice questions on the Linux kernel, the command line and networking. | Production engineer, new grad | Meta | assessment | 2024 | 1p3a | [thread-1073794](https://www.1point3acres.com/bbs/thread-1073794-1-1.html) or [interview/thread/1114632](https://www.1point3acres.com/interview/thread/1114632) (the summary did not say which) | snippet | linux-internals, linux-cmd, other:net-basics |
| ZH-12 | A round on Linux system fundamentals and SRE practice. The candidate's main worry was the OS and Linux questions. | Production engineer, new grad | Meta | technical | 2024 to 2025 (est.) | 1p3a | [interview/thread/1050269](https://www.1point3acres.com/interview/thread/1050269); [interview/thread/1114632](https://www.1point3acres.com/interview/thread/1114632) | snippet | linux-internals, ts-method |
| ZH-13 | Script-style coding round: a practical scripting task rather than an algorithm puzzle. | Production engineer, new grad | Meta | coding | 2024 to 2025 (est.) | 1p3a | [interview/thread/1050269](https://www.1point3acres.com/interview/thread/1050269); [interview/thread/1114632](https://www.1point3acres.com/interview/thread/1114632) | snippet | code-script |
| ZH-14 | Phone screen: a LeetCode-style algorithm question. | SRE | Apple (IS&T) | phone screen | 2025 (est.) | 1p3a | [interview/thread/1103042](https://www.1point3acres.com/interview/thread/1103042) | snippet | code-algo |
| ZH-15 | Phone screen: questions on Linux commands. | SRE | Apple (IS&T) | phone screen | 2025 (est.) | 1p3a | [interview/thread/1103042](https://www.1point3acres.com/interview/thread/1103042) | snippet | linux-cmd |

## 3. Older or undated, not counted

The reason for each row's exclusion is in the Date column.

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| ZH-16 | Rate yourself 0 to 10 on networking, Linux, Bash, Python and Docker. Later questions follow your scores. | SRE | TikTok (location not stated) | technical | 2023 (est. from thread number) | 1p3a | [thread-1025800](https://www.1point3acres.com/bbs/thread-1025800-1-1.html) | snippet | beh-resume, other:self-rating |
| ZH-17 | Shell scripting questions, asked because the candidate rated Bash high. | SRE | TikTok (location not stated) | technical | 2023 (est.) | 1p3a | [thread-1025800](https://www.1point3acres.com/bbs/thread-1025800-1-1.html) | snippet | code-script, linux-cmd |
| ZH-18 | Docker hands-on: how do you debug a container problem in practice? | SRE | TikTok (location not stated) | technical | 2023 (est.) | 1p3a | [thread-1025800](https://www.1point3acres.com/bbs/thread-1025800-1-1.html) | snippet | docker |
| ZH-19 | Two machines cannot ping each other. How do you troubleshoot? (from a reply in the thread) | SRE | TikTok (location not stated) | technical | 2023 (est.) | 1p3a | [thread-1025800](https://www.1point3acres.com/bbs/thread-1025800-1-1.html) | snippet | net-tools, ts-method |
| ZH-20 | Given vmstat output, explain every column and say what is wrong with the server (high bi and bo, high context switches). | Production engineer | Meta (Facebook) | technical | undated | 1p3a | Meta PE result set: [collection 228784](https://www.1point3acres.com/bbs/collection/228784), [thread-337456](https://www.1point3acres.com/bbs/thread-337456-1-1.html), [thread-823390](https://www.1point3acres.com/bbs/thread-823390-1-1.html) (the summary did not tie it to one thread) | snippet | linux-perf, linux-cmd |
| ZH-21 | What happens, down to the kernel, when you type ls -al *.c in a shell? | Production engineer | Meta | technical | undated | 1p3a | same Meta PE result set | snippet | linux-internals, linux-proc |
| ZH-22 | What happens on fork? What is swap? | Production engineer | Meta | technical | undated | 1p3a | same Meta PE result set | snippet | linux-proc, linux-perf |
| ZH-23 | What happens when you open a URL, with follow-ups that go deeper step by step (从浅入深). | Production engineer | Meta | technical | undated | 1p3a | same Meta PE result set | snippet | net-url |
| ZH-24 | Phone screen coding: graph traversal (DFS, BFS) and file handling. | Production engineer | Meta | phone screen | undated (reply post) | 1p3a | [interview/post/7214157](https://www.1point3acres.com/interview/post/7214157) | snippet | code-algo, code-script |
| ZH-25 | Tech phone screen in Python and Bash. | SRE | Voleon | phone screen | undated (company page labeled 2026) | 1p3a | [interview/company/voleon](https://www.1point3acres.com/interview/company/voleon) | snippet | code-script |
| ZH-26 | Phone screen: how an HTTP request and GET work, and how SSH works. | SRE | LinkedIn | phone screen | about 2016 to 2018 | 1p3a | [thread-165199](https://www.1point3acres.com/bbs/thread-165199-1-1.html) | snippet | net-http, linux-ssh |
| ZH-27 | Scenario: move 1 TB of files to several hundred servers. How would you do it? | SRE | LinkedIn | phone screen | about 2016 to 2018 | 1p3a | [thread-165199](https://www.1point3acres.com/bbs/thread-165199-1-1.html) | snippet | design, scale |
| ZH-28 | A night-time alert says a web server's CPU is high. Troubleshoot it with tools such as top and strace. | SRE | not stated | technical | 2022 | 1p3a | likely [thread-877018](https://www.1point3acres.com/bbs/thread-877018-1-1.html) (the summary did not say which) | snippet | linux-perf, incident |
| ZH-29 | Explain how NUMA works. | TAM | NVIDIA | phone screen | about 2022 to 2023 | 1p3a | [thread-954283](https://www.1point3acres.com/bbs/thread-954283-1-1.html) | snippet | other:hw-arch |
| ZH-30 | How do you tune performance across several CPUs, and how do the CPUs communicate? | TAM | NVIDIA | phone screen | about 2022 to 2023 | 1p3a | [thread-954283](https://www.1point3acres.com/bbs/thread-954283-1-1.html) | snippet | other:hw-arch, scale |
| ZH-31 | How would you design a high-performance internet application? | TAM | NVIDIA | phone screen | about 2022 to 2023 | 1p3a | [thread-954283](https://www.1point3acres.com/bbs/thread-954283-1-1.html) | snippet | design, scale |
| ZH-32 | Coding: find the 10 IPs with the most visits. Follow-up: the file is too big for memory. | Cloud engineer | Google | technical | 2021 | 1p3a | [blog-457456-20579](https://www.1point3acres.com/bbs/blog-457456-20579.html) | snippet | code-script, scale |
| ZH-33 | Web basics: HTTP and status codes. Then pick a track: infrastructure, databases or programming. | Cloud technical resident | Google Cloud | technical | about 2019 | 1p3a | [thread-558440](https://www.1point3acres.com/bbs/thread-558440-1-1.html) | snippet | net-http |
| ZH-34 | Online assessment, topic only: 22 questions in 125 minutes, mostly multiple choice on Kubernetes, AWS, Terraform and Docker, plus coding. | Platform engineer | Akuna Capital | assessment | 2023-08 | 1p3a | [thread-1017459](https://www.1point3acres.com/bbs/thread-1017459-1-1.html) | snippet | k8s, cloud-aws, iac, docker |

## 4. Counts (main table only, 15 questions)

By source type:
- 1p3a: 15
- zhihu: 0
- other: 0

By employer:
- Meta: 10 (ZH-04 to ZH-13)
- Google: 3 (ZH-01 to ZH-03)
- Apple: 2 (ZH-14, ZH-15)
- Support vendors (Microsoft, Google Cloud, Datadog, Snowflake, MongoDB, Databricks, Cloudflare, Oracle): 0

By role:
- Production engineer (Meta's SRE-family role): 10
- SRE: 5
- Support engineer, TAM, DevOps, platform, cloud engineer, IT support: 0 each

By round:
- phone screen: 8 (ZH-03, 04, 05, 06, 09, 10, 14, 15)
- coding: 3 (ZH-01, 02, 13)
- technical: 3 (ZH-07, 08, 12)
- assessment: 1 (ZH-11)

By topic tag (a row can have several tags):

| Tag | Count | IDs |
|---|---|---|
| code-algo | 4 | ZH-03, 05, 09, 14 |
| code-script | 3 | ZH-01, 04, 13 |
| linux-cmd | 3 | ZH-06, 11, 15 |
| linux-internals | 3 | ZH-08, 11, 12 |
| ts-method | 3 | ZH-06, 10, 12 |
| linux-proc | 1 | ZH-07 |
| cicd | 1 | ZH-06 |
| db-dist | 1 | ZH-02 |
| design | 1 | ZH-02 |
| other:net-basics | 1 | ZH-11 |

Not seen at all in 2024 to 2026 Chinese reports: k8s, docker, iac, obs, sre-slo, incident, and every support-craft, TAM and IT tag. In the older table, docker (ZH-18), k8s and iac (ZH-34, an OA topic only), and incident (ZH-28) each appear once.

## 5. Depth notes: follow-up chains for the most frequent tags

### Takeaway

The Chinese reports show two styles of SRE interview. Meta PE screens use a small, fixed set of practical coding tasks plus Linux debugging, and the onsite then goes down into signals and the kernel. Google SRE mixes LeetCode-style coding with a log-processing task whose follow-up moves to distributed systems. The visible snippets show only short follow-up chains. Nothing visible covers Kubernetes or SLOs.

### Cited findings

- Coding to distributed design (Google SRE, 2025 est.): the log-session task (ZH-01) was followed by a question on keeping counts consistent across machines (ZH-02). The candidate answered with windowing approaches, token bucket and sliding window. The poster summed up the loop as weighted toward system design, practical troubleshooting and coding, not pure algorithms. [thread-1141727](https://www.1point3acres.com/bbs/thread-1141727-1-1.html)
- Linux debugging to kernel depth (Meta PE IC4, 2026 est.): screen 1 is coding (dinosaur, battleship), screen 2 is a deployment version problem debugged with Linux commands, and the onsite systems round covers signals and kernel internals. [thread-1186327](https://www.1point3acres.com/bbs/thread-1186327-1-1.html)
- vmstat chain (Meta PE, undated): explain each column of a vmstat output, then diagnose. In the reported answer, high bi and bo pointed to heavy disk reads and writes, and a high cs count pointed to frequent context switching between processes. [collection 228784](https://www.1point3acres.com/bbs/collection/228784)
- URL chain (Meta PE, undated): a "what happens when you open a URL" question with follow-ups that go deeper step by step. Older Meta PE systems questions in the same result set: what the kernel does for ls -al *.c, what fork does, and what swap is. [Meta PE collection 245613](https://www.1point3acres.com/bbs/collection/245613)
- Self-rating sets the depth (TikTok SRE, 2023 est.): candidates rate themselves 0 to 10 per area, and the interviewer asks questions to match the scores. High Bash and Docker scores led to shell questions and practical Docker debugging. A reply added a scenario where two machines cannot ping each other. [thread-1025800](https://www.1point3acres.com/bbs/thread-1025800-1-1.html)
- Scope of an older 1p3a SRE prep summary: OS (file systems, processes, memory, inter-process communication), networking, scripting, system design and troubleshooting, with tools such as top, vmstat, iostat and ss. It called the bar for SRE and Facebook PE roles very high. [interview/software-engineer-309487](https://www.1point3acres.com/bbs/interview/software-engineer-309487.html)

### Inferences

- For Linux, plan on at least three levels: tool output (top, vmstat), process mechanics (fork, signals, swap), then kernel internals. This rests on Meta PE reports from 2016 to 2026 that keep naming the same topics.
- For coding in SRE loops, expect a follow-up that scales the script to many machines or to data too big for memory (ZH-02 here, ZH-32 in the older table).

### Gaps

- No visible Chinese report from 2024 to 2026 showed follow-ups on Kubernetes, SLOs or error budgets, incidents, or networking. These pages may just have been locked: the threads with the detail sit behind the 1p3a points wall and Cloudflare check. That is not evidence that interviews skip these topics.

## 6. How often coding is asked, and process facts

### Takeaway on LeetCode coding versus scripting

In the 15 counted rows, 7 are coding: 4 are LeetCode-style (ZH-03, 05, 09, 14) and 3 are practical scripting (ZH-01, 04, 13). Google and Apple SRE screens use real LeetCode problems. Meta PE uses short, practical problems that repeat across reports. I found no Chinese reports from 2024 to 2026 on DevOps or platform jobs, so there is no evidence on how those split.

### Process facts

| Fact | Employer and role | Date | Source |
|---|---|---|---|
| The loop was four rounds: three coding and one Googleyness and Leadership round. | Google SRE | 2024 | 1p3a. The search summary drew on [thread-1070347](https://www.1point3acres.com/bbs/thread-1070347-1-1.html), [thread-1136957](https://www.1point3acres.com/bbs/thread-1136957-1-1.html) and [thread-1141727](https://www.1point3acres.com/bbs/thread-1141727-1-1.html) and did not say which one. |
| L3 and L4 SWE-SRE candidates get the same loop as SWE. SE-SRE (systems engineer) is a separate loop with systems questions. | Google SRE | 2022 | [thread-861524](https://www.1point3acres.com/bbs/thread-861524-1-1.html) |
| The SRE software engineer track tests data structures and algorithms plus some Unix and Linux. The SRE systems engineer track has no algorithms, focuses on Unix and Linux, and includes troubleshooting onsite. | Google SRE | about 2020 | [Zhihu p/266263495](https://zhuanlan.zhihu.com/p/266263495) |
| Google started asking applicants to take a hiring assessment before interviews. Users on Blind, as reported on Zhihu, said it was mostly behavioral. | Google, all roles | 2024 | [Zhihu p/691013102](https://zhuanlan.zhihu.com/p/691013102) |
| Posters complained that phone screens were hard to get and that first screens were run by agency recruiters. | Google, all roles | 2025 | [thread-1149846](https://www.1point3acres.com/bbs/thread-1149846-1-1.html) |
| Two screens (coding, then Linux debugging), then an onsite with a systems round. | Meta PE IC4 | 2026 (est.) | [thread-1186327](https://www.1point3acres.com/bbs/thread-1186327-1-1.html) |
| The new grad sequence was OA (about 20 multiple-choice questions on Linux, the command line and networking), then coding, systems and behavioral rounds. | Meta PE new grad | 2024 | [interview/thread/1050269](https://www.1point3acres.com/interview/thread/1050269); [interview/thread/1059290](https://www.1point3acres.com/interview/thread/1059290) |
| Meta moved to an AI-native interview loop on 2026-04-16. Production Engineering has its own round mix, and the guide says to confirm it with the recruiter. | Meta, all roles including PE | 2026 | [1p3a Meta trend guide 2026 Q4](https://www.1point3acres.com/interview/guides/meta-interview-trend-2026q4) |
| The phone screen covered both LeetCode algorithms and Linux commands. | Apple IS&T SRE | 2025 (est.) | [interview/thread/1103042](https://www.1point3acres.com/interview/thread/1103042) |
| Older: the first round was 30 minutes. The role owns customer relationships for an enterprise AI product and routes technical issues to solutions engineers. | NVIDIA TAM | about 2022 to 2023 | [thread-954283](https://www.1point3acres.com/bbs/thread-954283-1-1.html) |
| Older: a referral led to one round, then a panel with two interviewers. The poster found no other D365 support reports on 1p3a or Glassdoor. | Microsoft D365 technical support | 2022-03 | 1p3a, thread not identified (Microsoft support search) |
| Older: the onsite for a customer support engineering team was four rounds. | Microsoft | 2020-04 | [interview/microsoft-software-engineer-457120](https://www.1point3acres.com/bbs/interview/microsoft-software-engineer-457120.html) |
| Older: the system round was the hardest, with three long questions, one of them with about 25 minutes to answer. | LinkedIn SRE | 2019 | 1p3a, likely [thread-528962](https://www.1point3acres.com/bbs/thread-528962-1-1.html) |

### Gaps

- Timelines in days or weeks: none were visible in the snippets.
- Process facts for support, TAM, DevOps and IT jobs from 2024 to 2026 in Chinese: none found. The only support-engineer thread from that period asked about Amazon TSE, which is out of scope ([interview/amazon-software-engineer-73433](https://www.1point3acres.com/bbs/interview/amazon-software-engineer-73433.html)).

## 7. Source list

All 1p3a pages were seen only as search results, not opened.

| Source | What it gave | Date |
|---|---|---|
| [1p3a thread-1141727, Google SRE 面经](https://www.1point3acres.com/bbs/thread-1141727-1-1.html) | ZH-01, ZH-02, loop style | 2025 (est.) |
| [1p3a thread-1136957, 狗家 SRE 面试](https://www.1point3acres.com/bbs/thread-1136957-1-1.html) | ZH-03 | 2025 (est.) |
| [1p3a thread-1070347, 狗家SRE面经 + negotiation](https://www.1point3acres.com/bbs/thread-1070347-1-1.html) | background for the 2024 loop fact | 2024 |
| [1p3a thread-1186327, Meta PE IC4](https://www.1point3acres.com/bbs/thread-1186327-1-1.html) | ZH-04 to ZH-08, process | 2026 (est.) |
| [1p3a interview/thread/1114827, Meta PE video interview](https://www.1point3acres.com/interview/thread/1114827) | ZH-04, ZH-09 | 2025 (est.) |
| [1p3a interview/thread/1171189, Meta PE tech phone screen](https://www.1point3acres.com/interview/thread/1171189) | ZH-10 | 2026 (est.) |
| [1p3a interview/thread/1143028, Meta PE fulltime](https://www.1point3acres.com/interview/thread/1143028) | troubleshooting round, supports ZH-10 | 2025 (est.) |
| [1p3a interview/thread/1114632, Meta PE NG phone screen prep](https://www.1point3acres.com/interview/thread/1114632) | ZH-11 to ZH-13 | 2025 (est.) |
| [1p3a interview/thread/1050269, Meta PE NG full loop](https://www.1point3acres.com/interview/thread/1050269) | ZH-12, ZH-13, process | 2024 (est.) |
| [1p3a interview/thread/1059290, Meta PE 2024 NG timeline](https://www.1point3acres.com/interview/thread/1059290) | process | 2024 |
| [1p3a thread-1073794, Meta PE ng](https://www.1point3acres.com/bbs/thread-1073794-1-1.html) | ZH-11 (possible source) | 2024 (est.) |
| [1p3a interview/post/7214157, Meta PE phone interview](https://www.1point3acres.com/interview/post/7214157) | ZH-24 | undated |
| [1p3a Meta trend guide 2026 Q4](https://www.1point3acres.com/interview/guides/meta-interview-trend-2026q4) | process | 2026 |
| [1p3a collection 228784, Facebook PE](https://www.1point3acres.com/bbs/collection/228784); [collection 245613, meta pe](https://www.1point3acres.com/bbs/collection/245613) | ZH-20 to ZH-23 | undated (mixed years) |
| [1p3a interview/thread/1103042, Apple IS&T SRE phone screen](https://www.1point3acres.com/interview/thread/1103042) | ZH-14, ZH-15 | 2025 (est.) |
| [1p3a interview/company/voleon](https://www.1point3acres.com/interview/company/voleon) | ZH-25 | undated |
| [1p3a thread-1025800, TikTok SRE 面经](https://www.1point3acres.com/bbs/thread-1025800-1-1.html) | ZH-16 to ZH-19 | 2023 (est.) |
| [1p3a thread-165199, LinkedIn SRE 面经](https://www.1point3acres.com/bbs/thread-165199-1-1.html) | ZH-26, ZH-27 | about 2016 to 2018 |
| [1p3a thread-877018](https://www.1point3acres.com/bbs/thread-877018-1-1.html) | ZH-28 (likely) | 2022 |
| [1p3a thread-954283, NVIDIA TAM](https://www.1point3acres.com/bbs/thread-954283-1-1.html) | ZH-29 to ZH-31, process | about 2022 to 2023 |
| [1p3a blog-457456-20579, Google Cloud Engineer](https://www.1point3acres.com/bbs/blog-457456-20579.html) | ZH-32 | 2021 |
| [1p3a thread-558440, Google Cloud Technical Residency](https://www.1point3acres.com/bbs/thread-558440-1-1.html) | ZH-33 | about 2019 |
| [1p3a thread-1017459, Akuna Platform Engineer OA](https://www.1point3acres.com/bbs/thread-1017459-1-1.html) | ZH-34, OA topic only | 2023-08 |
| [1p3a interview/software-engineer-309487, SRE interview points](https://www.1point3acres.com/bbs/interview/software-engineer-309487.html) | depth notes | about 2017 to 2018 |
| [1p3a thread-861524, 请问有人面过狗家的SRE吗](https://www.1point3acres.com/bbs/thread-861524-1-1.html) | process | 2022 |
| [1p3a thread-1149846, 狗家现在根本就拿不到面试](https://www.1point3acres.com/bbs/thread-1149846-1-1.html) | process | 2025 |
| [1p3a interview/microsoft-software-engineer-457120, 微软 onsite](https://www.1point3acres.com/bbs/interview/microsoft-software-engineer-457120.html) | process | 2020-04 |
| [1p3a thread-528962](https://www.1point3acres.com/bbs/thread-528962-1-1.html) | process (likely) | 2019 |
| [1p3a interview/amazon-software-engineer-73433](https://www.1point3acres.com/bbs/interview/amazon-software-engineer-73433.html) | out of scope (Amazon), cited only as a gap | old |
| [Zhihu p/266263495, Google SRE tracks](https://zhuanlan.zhihu.com/p/266263495) | process | about 2020 |
| [Zhihu p/691013102, Google 2024 hiring changes](https://zhuanlan.zhihu.com/p/691013102) | process | 2024 |
| Excluded for location: [1p3a thread-1045306, TikTok Singapore SRE](https://www.1point3acres.com/bbs/thread-1045306-1-1.html); [1p3a thread-948496, Google CE London](https://www.1point3acres.com/bbs/thread-948496-1-1.html) | not used | 2023 to 2024 |
| Blocked, not read: [Zhihu p/676498408](https://zhuanlan.zhihu.com/p/676498408) (403); [CSDN 144479730](https://blog.csdn.net/weixin_44711737/article/details/144479730) (521); [CSDN 144479871](https://blog.csdn.net/weixin_44711737/article/details/144479871) (timeout) | probably jobs in mainland China, from the search summary | 2023 to 2024 |

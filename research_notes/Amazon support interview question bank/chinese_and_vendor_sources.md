# AWS Cloud Support Engineer and Support Engineer interviews: Chinese-language communities and prep vendors (2024 to 2026)

Researched 2026-12-23. Scope: Chinese-language posts (1point3acres, Zhihu, Xiaohongshu, CSDN, Nowcoder, V2EX, and Traditional Chinese sites from Taiwan such as interview.tw, goodjob.life, PTT and personal blogs), prep vendors, and YouTube. English review sites such as Glassdoor and Blind are left to other researchers.

How to read the tables:
- "Read" says how much of the source I saw. "Full page" means I read the whole visible page. "Preview" means the site shows only the first question and a cut-off note before a paywall or login. "Metadata" means the page showed the title, date and tags but hid the body behind a login. "Snippet" means I saw only the text a search engine returned, not the page.
- Online assessment (OA) content is recorded as topics only. No OA item text is recorded here.
- Profile names: the old AWS names were Deployment (DevOps, containers, CloudFormation, CI/CD) and DMS (Developer and Mobile Services: Lambda, API Gateway, DynamoDB, Amplify, HTTP and APIs). DMS is the old name for what the job posting calls Web and Mobile Development. Chinese posts still use the old names.
- Flags: [DEPLOY] marks Deployment-area questions, [DEV] marks Development-area questions. [PARTIAL], [INTERMITTENT] and [HERE-THERE] mark the three question shapes the owner asked about.

## Key question 1: What do Chinese-language communities report for 2024 to 2026, by round, year, location and profile?

### Takeaway
Chinese-language sources for this role are thin, mostly locked, and mostly from Taiwan. 1point3acres blocks automated reads, and its thread bodies sit behind a login, so only titles, dates and search snippets are visible. The richest verified 2024 to 2026 material is interview.tw and goodjob.life (AWS Taiwan). Those phone screens open with networking fundamentals: what happens when you type a URL, the TCP handshake, and the OSI layers. One 2024 candidate says the interviewer kept going deeper until the candidate could not answer. Profile-matched rounds go deep: Kubernetes architecture for a likely Deployment candidate, and Kinesis, Kafka, Hadoop word count, and data warehouse versus database for Big Data and Analytics candidates. I found no verified Chinese-language question text on CloudFormation, CI/CD, Lambda, API Gateway or DynamoDB for 2024 to 2026.

### Cited Findings

#### 1a. 1point3acres (一亩三分地): titles, dates and snippets only

Access note: every 1point3acres thread URL returned HTTP 403 to WebFetch. In the built-in browser it showed a Cloudflare page titled "Performing security verification". I did not try to get past it. The newer page format (www.1point3acres.com/interview/thread/ID) loads, but it shows only metadata and "Please log in to view interview details". Source for this note: [thread 1041152 metadata page](https://www.1point3acres.com/interview/thread/1041152).

| Post title (Chinese) | Year and round | Location | Profile and level | What is visible (English paraphrase) | Source | Read |
|---|---|---|---|---|---|---|
| AWS\|cloud support engineer 1\|hr call\|挂经 | 2024 (Jan to Mar), HR call, failed | Not shown | Cloud Support Engineer I, new grad, master's | The 30-minute "HR" call asked many questions on Linux commands, tools and computer networking. The poster did not expect it to be so technical. The metadata page summary says the post covers "Linux, networking, and technical concepts". | [bbs thread](https://www.1point3acres.com/bbs/thread-1041152-1-1.html); [metadata page](https://www.1point3acres.com/interview/thread/1041152) | Snippet plus metadata |
| 该不该接AWS Cloud Support Associate的offer | Not shown (probably 2024, by thread number) | Not shown | Cloud Support Associate | A post about whether to accept the offer. No interview content visible. | [thread](https://www.1point3acres.com/bbs/thread-1081086-1-1.html) | Title only |
| 亚麻Cloud Support电面面筋 | 2019 (Oct to Dec), phone screen | Not shown | Chose Networking and DMS; new grad | A one-hour phone screen on Networking and DMS. The snippet says the questions were broad, but the interviewer followed up on details. They covered APIs, networking, network troubleshooting, programming and system design, and then behavioral questions. [DEV] | [thread](https://www.1point3acres.com/bbs/interview/amazon-engineering-558689.html); [metadata](https://www.1point3acres.com/interview/thread/558689) | Snippet plus metadata |
| 亚麻 Cloud Support Associate 全职 过经 (one of two Cloud Support Associate threads; the snippet did not say which) | Early 2020, first phone screen | Not shown | Cloud Support Associate | The snippet reads "2月初第一轮电话面试 问了很多网络相关得问题包括：输入网址发生了什么；SSL/TLS HTTP vs HTTPS". It covers what happens when you type a URL, SSL/TLS, and HTTP versus HTTPS. The search summary adds DNS (how it works, record types, attacks and defenses) and NAT types. | [thread 611218](https://www.1point3acres.com/bbs/thread-611218-1-1.html); also possibly [thread 526088](https://www.1point3acres.com/bbs/thread-526088-1-1.html) | Snippet |
| Amazon Cloud Support Engineer onsite | 2019 (Jul to Sep), OA, phone, onsite | Herndon, VA | Cloud Support Engineer, new grad, master's | The poster applied for SDE and was moved to this role. An Indian interviewer ran the phone screen, and it went well. The first onsite interviewer was Chinese, and they could talk in Chinese. Questions are hidden. | [thread](https://www.1point3acres.com/bbs/interview/amazon-software-engineer-542185.html); [metadata](https://www.1point3acres.com/interview/thread/542185) | Snippet plus metadata |
| Amazon Cloud Support Engineer onsite (求职 board) | About 2019 | Not shown | Cloud Support Engineer | The search summary says the onsite had four rounds: two technical and two behavioral. The poster felt the role leaned toward Premium Support. I could not confirm which thread this came from. | [thread](https://www.1point3acres.com/bbs/thread-583218-1-1.html) | Snippet |
| aws support engineer两次挂经 | 2019 (Apr to Jun), failed twice | Not shown | DevOps area | The poster had a developer background. There were 5 back-to-back interviews. They were told their experience leaned toward development and was not a good fit for the operations-style support work. [DEPLOY] | [thread](https://www.1point3acres.com/bbs/thread-517674-1-1.html); [metadata](https://www.1point3acres.com/interview/thread/517674) | Snippet plus metadata |
| aws cloud support engineer | 2018 (Apr to Jun), failed | Not shown | Cloud Support Engineer | The OA had a job simulation, a multiple-choice technical test, and work style questions (OA topics only). | [thread](https://www.1point3acres.com/bbs/interview/amazon-software-engineer-431039.html); [metadata](https://www.1point3acres.com/interview/thread/431039) | Snippet plus metadata |
| 亚马云服务Cloud Support过经-回馈地里 | 2019 (Jan to Mar), passed | Not shown | Cloud Support | Hidden. | [metadata](https://www.1point3acres.com/interview/thread/504796) | Metadata |
| AWS 技术支持 Cloud Support Engineer (L4 / L5) 组内直推 (referral post) | About 2021 | US | L4 and L5; DevOps, Mobile Development, Data Analytics teams | The referrer says algorithms are not the focus. Interviews cover computer networking, operating systems, and knowledge of the team's area, for example DevOps or RESTful APIs. The linked DevOps and Deployment job posts name Chef, Puppet, Docker, Jenkins and Ansible. [DEPLOY] [DEV] | [thread](https://www.1point3acres.com/bbs/thread-761409-1-1.html) | Snippet |
| 提供AWS Cloud Support相关岗位内推！面试不考算法！Work Life非常Balanced！ | Older referral post | US | Cloud Support | The title itself says the interviews do not test algorithms. | [thread](https://www.1point3acres.com/bbs/thread-547311-1-1.html) | Title only |

#### 1b. interview.tw (Taiwan, Traditional Chinese): AWS Taiwan "Cloud Support Engineer 面試心得"

Access note: the listing pages show, for each report, the interview month, outcome, difficulty, the first question, and a cut-off note. The rest is paywalled ("解鎖"). Profile is never stated, so the profile column below is my inference from the question. Listing pages: [page 1](https://interview.tw/c/QOLX/positions/Cloud%20Support%20Engineer) and [page 2](https://interview.tw/c/QOLX/positions/Cloud%20Support%20Engineer?page=2). The company page shows 182 reports across all AWS Taiwan roles ([report page](https://interview.tw/i/6988ae1b4705a8a6cf09eff9)).

| First question shown (Chinese) | English paraphrase | Topic | Interview month and result | Location | Profile (inferred) | Source | Read |
|---|---|---|---|---|---|---|---|
| k8的架構 (note starts "CLuster, w...") | Explain the Kubernetes architecture (cluster, worker nodes...) | Containers [DEPLOY] | 2025.01, not hired, difficulty high; the process note starts "一次phone sc..." (a phone screen) | Taipei | Likely Deployment | [report](https://interview.tw/i/6988ae1b4705a8a6cf09eff9) | Preview, report page opened |
| 瀏覽器輸入網址會發生什麼事？ | What happens when you type a URL into a browser? Note: answer from your own understanding. | Networking, web | 2025.03, hired | Remote | Not clear | [report](https://interview.tw/i/6868aa864977429bef0ce602) | Preview |
| 瀏覽器輸入網址後發生什麼事? (note: 主要考 DNS, T...) | Same URL question. The note says it mainly tests DNS and T(CP, cut off). | Networking, DNS | 2024.11, not hired | Video | Not clear | [report](https://interview.tw/i/672ee8e7261137c64a033193) | Preview |
| TCP 交握的過程 (note: 盡可能回答細節) | Walk through the TCP handshake. Note: give as much detail as you can. The process note starts "Online Ass...". | Networking | 2024.06, hired | Remote | Not clear | [report](https://interview.tw/i/6956547b8e041026b403f947) | Preview |
| TCP/IP OSI七層 | Explain TCP/IP and the seven OSI layers. Process: about 4 rounds, "depending on..." | Networking | 2025.01, result not shown | Remote | Not clear | [report](https://interview.tw/i/688a24df70012e0019043986) | Preview |
| 網路基本概念(TCP/IP，OSI Layer) | Networking basics (TCP/IP, OSI layers). Note: they start with a few networking questions. | Networking | 2024.01, not hired | Video | Not clear | [report](https://interview.tw/i/65de1556d5afff0dbb0a2363) | Preview |
| Linux基本問題 | Basic Linux questions. Note: they ask about basic operations (cut off). | Linux | 2024.12, not hired, difficulty very high; found through LinkedIn | Remote | Not clear | [report](https://interview.tw/i/6786311ab89b4d98d50e084b) | Preview |
| top介面部分指標的含義 | What do some of the metrics in `top` mean? (Note starts "%CPU 顯示隨時間...") | Linux performance | 2023.11, not hired, difficulty easy | Video | Not clear | [report](https://interview.tw/i/659e4654b86a5f46260c9a92) | Preview |
| 學校網管...新學生無法加入資料夾 (paraphrased by the reader tool) | A school network administrator says a new student cannot get into a folder. Why, and how would you work through it step by step? Note: first pin down the problem, then ask why it happens. | Scenario troubleshooting, permissions [HERE-THERE] | 2025.04, pending | Remote | Not clear (Windows or Linux permissions) | [report](https://interview.tw/i/680253ed71d19b8c3b08a06a) | Preview |
| 介紹Kenisis (note: Producer, ...) | Introduce Kinesis (producers...) | Streaming | 2024.01, not hired; round 1 appears to be an online assessment | Remote | Big Data or Analytics | [report](https://interview.tw/i/65a01636030dee205405a43a) | Preview |
| Data Warehouse vs Database | Data warehouse versus database | Analytics | 2024.01, not hired | Remote | Big Data or Analytics | [report](https://interview.tw/i/65b1f99751841090150a56e2) | Preview |
| kafka 的架構 | Explain the Kafka architecture | Streaming | 2025.04, not hired | Remote | Big Data or Analytics | [report](https://interview.tw/i/67f51a7832126e86580e50d2) | Preview |
| 假設你要計算字數，使用Hadoop，你會怎麼使用 | Walk through how you would count words with Hadoop | Big data | 2025.04, not hired, difficulty very high | Remote | Big Data | [report](https://interview.tw/i/680a6dd829a253636d033ee5) | Preview |
| 你有沒有跟主管或是同事有意見分歧的經驗? 怎麼去解決意見分歧? | Have you disagreed with a manager or coworker? How did you resolve it? | Behavioral (Have Backbone; Disagree and Commit) | 2025.04, not hired; two-stage interview | Remote | Any | [report](https://interview.tw/i/683d00fcd2efb1883e0dd3e2) | Preview |
| 說明是否曾在工作內容中做了錯誤的決定, 後續如何善後或改進 | Tell me about a wrong decision at work and how you cleaned it up or improved | Behavioral | 2024.03, hired; HR first called to explain the process | Remote | Any | [report](https://interview.tw/i/692a4956bdd7697f770590ae) | Preview |
| 自我介紹 (3 分鐘) | A 3-minute self-introduction. The manager judges it against your background. | Behavioral | 2024.08, not hired | Video | Any | [report](https://interview.tw/i/66bd9b9bea6e970f97065ce2) | Preview |
| loop interview(Behavior quests) | Loop behavioral questions. Note: know exactly what each principle means. | Behavioral | 2024.01, not hired | Video | Any | [report](https://interview.tw/i/665e8fa86cf450cb3b0ba514) | Preview |
| 遇過最困難的事情是什麼？ | What is the hardest thing you have faced? Process: about five rounds. | Behavioral | 2023.03 (posted 2024.12), hired | Remote | Any | [report](https://interview.tw/i/676159649eee1682620e1819) | Preview |

Older interview.tw reports, before the 2024 to 2026 window, from the same listing pages: MySQL replication methods and their differences (2022.06, [report](https://interview.tw/i/62bc9c46516a697ef40ae3c8)); networking, from typing a URL to the page loading (2021.11, [report](https://interview.tw/i/6333185c22998e5a5c3452e8)); past troubleshooting experience (2021.08, [report](https://interview.tw/i/66da9f6f43111da20407da62)); a technical scenario starting "If your cl[ient]..." in a 4-round process (2020.09, [report](https://interview.tw/i/602e324916cbb859813ef382)); a hard project (2020.08, [report](https://interview.tw/i/6448e3c2cbec7056660e6416)); and Linux architecture (2019.07, [report](https://interview.tw/i/6254570e491a28417232e8b4)).

#### 1c. goodjob.life (Taiwan)

| Title | Year and rounds | Location | Profile | Questions (English paraphrase) | Source | Read |
|---|---|---|---|---|---|---|
| CLOUD SUPPORT ENGINEER 面試經驗 (posted 2026.1.1) | Interview 2024.06, hired. OA, then phone screen, then a loop of two sessions | Online | About 1 year of work experience; profile not stated | OA: multiple-choice questions on how you would handle work situations (topic only). Phone screen: networking fundamentals, going deeper until the candidate could not answer. It covered the seven OSI layers (OSI 七層), the TCP three-way handshake (TCP 三向交握), and network troubleshooting (網路問題排查). Loop session 1: questions built on the candidate's past experience, mixed with technical topics. Loop session 2: mostly behavioral, on the Leadership Principles. HR gives a reading list before the interview. Its contents are not on the page. | [goodjob](https://www.goodjob.life/experiences/6956558e8814aca60b5d6dac) | Full page |
| AWS CLOUD SUPPORT ENGINEER 面試經驗 2021.12.10 (older) | Interview 2021.11, not hired. First interview on Chime | Taipei | 1 year of experience | The TCP handshake ("2 way hand shaking" in the post); HTTP versus HTTPS; what happens from loading a URL to showing the page; the uses of PUT, POST, GET, OPTIONS and DELETE [DEV]; how to use `top`; how to kill a process and its child processes; how certificates are used. Advice: read the AWS documentation and a networking textbook. | [goodjob](https://www.goodjob.life/experiences/61b2ea968ff7380012195eb4) | Full page |
| CLOUD SUPPORT ASSOCIATE (older) | Interview 2022.06, not hired | Online | Cloud Support Associate | First interview: simple technical questions. Second interview: three interviewers, an hour each, one technical and one behavioral (cut off). | [goodjob list](https://www.goodjob.life/companies/AWS/interview-experiences) | Preview |

#### 1d. Taiwan blogs written by AWS support engineers

- 近一年半的 AWS Cloud Support Engineer 心得記錄 (posted 2024-07-03, AWS Taiwan, Taipei). The author applied in October 2021 through campus hiring for Cloud Support Associate, aiming for Security or Deployment. They failed the Security phone screen, where most questions were about troubleshooting. They reached the final loop for Deployment, where the last technical round was "very hard". They then interviewed for DMS and passed. The OA was "basic computer fundamentals" (topic only). The post gives no specific questions. [DEPLOY] [DEV]. Source: [leozzmc.github.io](https://leozzmc.github.io/posts/c0ef3a5f.html) (full page).
- 在 AWS Cloud Support Engineer 面試中脫穎而出：必備的技術能力和重要特質 by Eason Cao (updated 2023-03-26). Eason Cao writes as an AWS Cloud Support Engineer on the container, DevOps and deployment team. He says the team covers about 40 services, including ECS, EKS, Fargate, ECR, CloudFormation, CodePipeline and CDK. He describes the interview as an assessment of several abilities, not a memory test. What he says the team looks for:
  - Networking: TCP/IP, OSI layers 4 to 7, IPv4 and subnets, DNS, HTTP, SSL/TLS, VPN and debugging tools.
  - Linux: permissions, file management and file systems.
  - Customer communication under pressure, logical narrowing of a problem, and self-learning.
  - For deployment work: Linux container and virtualization features, container networking, performance analysis (I/O, process state, CPU, memory), deployment strategies, version control and infrastructure as code. He suggests CKA, "Kubernetes The Hard Way" and learnk8s.

  He says many candidates struggle with how a DNS query flows and how to troubleshoot it. He describes a candidate who proposed `ping` to test whether a website's port 80 was up, and treats that as a wrong choice of tool. [DEPLOY]. Source: [easoncao.com](https://easoncao.com/aws-cloud-support-engineer-interview-tips-and-required-skills/) (full page). The page did not state his location. A related-post snippet on the page says 2023 was his sixth year on the AWS Chinese-language support team.
- AWS Taiwan internship blog (2020 to 2021): you must pick a profile before the interview, and the recruiter books interviewers from that profile. Source: [o3r.moe](https://o3r.moe/aws-internship-experience/) (snippet via search summary).

#### 1e. PTT and Dcard (Taiwan), older than the window

- [心得] 面試 AWS/趨勢/發哥/啟碁/創發 (PTT Tech_Job, 2020, a candidate with 7 years of experience). Round 1 was an online test with multiple choice and a written English answer on how to reply to a customer (topic only). Round 2 was a technical phone interview with very detailed questions: what the output of `ls -l` contains, how to check a server's disk health, and the troubleshooting flow when a customer reports a problem. Round 3 was matched to a team based on earlier performance. Source: [PTT](https://www.ptt.cc/man/Tech_Job/DB04/D733/DD19/M.1602812060.A.828.html) (snippet; the page returned 403).
- Re: [請益] Amazon AWS Cloud support Engineer (PTT Soft_Job, 2015). The technical interview pushed on design trade-offs, for example why you would pick one AWS option over another for the same need. It could also ask about non-AWS technology. Source: [PTT](https://www.ptt.cc/bbs/Soft_Job/M.1446237776.A.AC4.html) (snippet). Very old.
- Dcard 面試心得 (Google/Qualcomm/Amazon/Yahoo/LINE): the Cloud Support Associate OA was a very long simulation of solving customer problems, plus a work style test (topics only). Source: [Dcard](https://www.dcard.tw/f/tech_job/p/240125566) (snippet).

#### 1f. Mainland China platforms (Zhihu, CSDN, Xiaohongshu, Nowcoder, V2EX, Jianshu)

- Zhihu: the posts found were about Solutions Architect interviews, not support. One reports BGP, routing policy, VPC and load balancer follow-ups, plus a two-week build assignment. Another asks how an ELB spreads load when a third EC2 instance joins two that hold 5,000 connections each. Sources: [Zhihu 525328712](https://zhuanlan.zhihu.com/p/525328712) (snippet); [Zhihu 82600432](https://zhuanlan.zhihu.com/p/82600432) (returned 403, role unknown).
- CSDN: only AI-written "mock" AWS behavioral and knowledge question sets, not candidate reports. Source: [CSDN 148587004](https://blog.csdn.net/qq_39036953/article/details/148587004) (snippet).
- Xiaohongshu, Nowcoder, V2EX: none of my searches surfaced a support engineer interview post on them. Jianshu 亚马逊AWS面经 returned 403, so its role is unknown ([Jianshu](https://www.jianshu.com/p/cd575b9c4fc7)).

### Inferences
- Within 2024 to 2026, the Chinese-language reports agree that the phone screen opens with networking fundamentals: the URL walk-through, the TCP handshake and the OSI layers. The interviewer then goes deeper until the candidate runs out. For a Support Engineer II candidate, that means rehearsing each layer of the URL walk-through to the point where you explain how it fails, not only how it works.
- The profile-matched questions are deep and specific. Big Data candidates got Kinesis, Kafka, Hadoop word count, and data warehouse versus database. A likely Deployment candidate got Kubernetes architecture. This fits the owner's earlier finding that the chosen profiles go deep. For Deployment, expect Kubernetes and container internals, not only CloudFormation.
- Two Taiwan engineers who later worked at AWS both describe the Deployment loop as hard. One reached the final Deployment round and failed it. The other writes from inside the container and deployment team. Together that is a reason to give Deployment extra preparation time, though neither gives question text.
- The "new student cannot open a folder" scenario (2025) is the only candidate-reported question in these sources that clearly has the works here, fails there shape. Other users can open the folder and one cannot, so the answer is to compare what differs: group membership, inherited permissions, and whether the session picked up the new group.
- Herndon loops in 2019 included a Chinese-speaking interviewer. That says nothing reliable about 2026 and should not shape preparation.

### Gaps
- 1point3acres thread bodies could not be read: Cloudflare blocked both WebFetch and the built-in browser, and the newer pages need a login. I did not sign in or try to get past the check. Every 1point3acres row above therefore comes from titles, metadata or search snippets.
- interview.tw shows only the first question of each report. The full lists and follow-ups are paywalled.
- The search tool's summaries made claims I could not find on any page I opened, so they are not recorded as findings. One said an interview.tw report asked how to troubleshoot a customer API that is slow or returns 200 but does not return the resource. Others mentioned REST versus HTTP/HTTPS and undoing a change in Git. One said a 2025 interview.tw report described an OA where candidates pick domains such as Database or Web and then face basics like normalization, ACID, RESTful APIs and HTTP/HTTPS. Treat all of these as unverified.
- No mainland China (Beijing, Shanghai, Dalian) or Singapore support-engineer reports for 2024 to 2026 turned up. Nowcoder, V2EX and Xiaohongshu searches found nothing on this role. Bilibili was not searched.
- No verified Chinese-language question text for 2024 to 2026 on CloudFormation, Terraform, CI/CD, Lambda, API Gateway or DynamoDB.
- Japanese sources turned up but are outside this scope: gaishishukatsu 25卒 Cloud Support Engineer report ([link](https://gaishishukatsu.com/selection_reports/36896)) and interviewcat new-grad reports ([link](https://interviewcat.dev/p/insidestory-interviewcat/aws-support-engineer-newgrads3)). A later pass could read them.

## Key question 2: What follow-up chains do these posts report?

### Takeaway
Few posts write out a full chain, but several say how the follow-ups behave. They keep drilling the same topic until the candidate cannot answer, and they ask for "as much detail as possible". The clearest chain in these sources comes from an AWS engineer on the deployment team, writing about interviews. It starts when a candidate proposes `ping` to check port 80. The interviewer then asks why that tool, what a ping result actually shows, and what the next step would be.

### Cited Findings
- Chain A (tool choice; first-hand, interviewer's side). Opening: the candidate proposes `ping` to test whether a website's port 80 is up. Follow-ups: why choose `ping` over other tools; what a ping result actually means; which direction to take next. The author files this under choosing the right tool and narrowing the cause. Source: [Eason Cao](https://easoncao.com/aws-cloud-support-engineer-interview-tips-and-required-skills/) (full page).
- Chain B (troubleshooting method; first-hand). Collect the right background information, check what the customer reports (customers sometimes give wrong information), choose the correct tool, read the result, then decide the next check. This describes real support work rather than a reported interview chain. Source: [Eason Cao](https://easoncao.com/aws-cloud-support-engineer-interview-tips-and-required-skills/) (full page).
- Chain C (depth until failure). Phone screen, 2024.06: networking fundamentals until the candidate could not answer. It covered OSI layers, then the TCP three-way handshake, then network troubleshooting. Source: [goodjob.life](https://www.goodjob.life/experiences/6956558e8814aca60b5d6dac) (full page). The same month and outcome appear on interview.tw with the note "give as much detail as possible" for the TCP handshake, possibly the same candidate: [interview.tw](https://interview.tw/i/6956547b8e041026b403f947) (preview).
- Chain D (URL walk-through into DNS and TCP). Opening: what happens after you type a URL. The note says the question "mainly tests DNS, T..." (cut off). Source: [interview.tw 2024.11](https://interview.tw/i/672ee8e7261137c64a033193) (preview).
- Chain E (broad, then details). 2019 Networking and DMS phone screen: broad questions, then follow-ups on details, across APIs, networking, network troubleshooting, programming and system design. Behavioral questions came after. Source: [1point3acres 558689](https://www.1point3acres.com/bbs/interview/amazon-engineering-558689.html) (snippet).
- Chain F (scenario, step by step). The new student cannot get into a folder. The note says to pin down the problem first, then ask why it happens. Source: [interview.tw 2025.04](https://interview.tw/i/680253ed71d19b8c3b08a06a) (preview).
- Chain G (customer report to troubleshooting flow). 2020 phone interview: detailed Linux questions (`ls -l` output, disk health), then the troubleshooting flow when a customer reports a problem. Source: [PTT 2020](https://www.ptt.cc/man/Tech_Job/DB04/D733/DD19/M.1602812060.A.828.html) (snippet).
- Chain H (design trade-off). Why pick this AWS option over another for the same need. Source: [PTT Soft_Job 2015](https://www.ptt.cc/bbs/Soft_Job/M.1446237776.A.AC4.html) (snippet). Very old.

### Inferences
- Chain A is the most useful for a Deployment or Web and Mobile candidate. Wherever a candidate names a tool, expect "why that tool, and what does its output prove". It is reasonable to rehearse what each common tool shows: `ping` tests ICMP reachability, not a TCP port; `curl -v` shows DNS, TCP connect, TLS and HTTP status separately; `dig`, `nc` and `ss` each test one layer. This list is my inference, not something the sources wrote down.
- Chains C and D suggest the URL and TCP questions are entry points that the interviewer uses to find where the candidate's knowledge stops. A strong answer names the failure each step can produce and the tool that would show it.

### Gaps
- No Chinese-language source wrote out a full multi-step chain for a Deployment or DMS question (for example, a CloudFormation stack stuck in UPDATE_ROLLBACK_FAILED and then deeper follow-ups). The 1point3acres thread bodies that might hold such chains could not be read.

## Key question 3: What do prep vendors say is asked, and do they cite first-hand sources?

### Takeaway
Prepfully has the only vendor list that claims a source: questions submitted by candidates and "verified" by AWS Cloud Support Engineers. The list is mostly behavioral. Its technical items are fundamentals plus a cluster of Deployment concepts: Ansible, configuration management, blue/green versus rolling and canary, updating an Auto Scaling group without downtime, CI/CD, Docker, Kubernetes, and "two of seven containers stopped". Interview Kickstart's list has the most intermittent and works-here-fails-there prompts, including an intermittent Lambda timeout and intermittent API Gateway 5xx errors. But it says only "real questions asked in real interviews" without saying where they came from, and many items read like architect questions. Prepfully's written guide conflicts with candidate posts on coding. I found no relevant pages from Exponent, Interview Query, interviewing.io or Tech Interview Handbook.

### Cited Findings

#### 3a. Prepfully question bank (vendor claim; read in full with the built-in browser on 2026-12-23)

Sourcing claim on every page: "All interview questions are submitted by recent Amazon Web Services Cloud Support Engineer candidates, labelled and categorized by Prepfully, and then published after being verified by Cloud Support Engineers at Amazon Web Services." No round, location, profile or candidate is shown for any item, and dates are relative ("2 months ago"). I give the approximate year as of 2026-12-23. Lists: [AWS company list](https://prepfully.com/interview-questions/amazon-web-services/cloud-support-engineer?page=1) (72 questions: 55 behavioral, 8 Systems/Linux, 7 Networking, 4 Operating Systems) and [Amazon company list](https://prepfully.com/interview-questions/amazon/cloud-support-engineer?page=1) (73 questions: 50 behavioral, 11 Systems/Linux, 8 Networking, 6 Operating Systems, 1 Technical). Filtered pages read: [AWS Systems/Linux](https://prepfully.com/interview-questions/amazon-web-services/cloud-support-engineer?type=Systems%2FLinux), [AWS Networking](https://prepfully.com/interview-questions/amazon-web-services/cloud-support-engineer?type=Networking), [AWS Operating Systems](https://prepfully.com/interview-questions/amazon-web-services/cloud-support-engineer?type=Operating%20Systems), [Amazon Systems/Linux](https://prepfully.com/interview-questions/amazon/cloud-support-engineer?type=Systems%2FLinux), [Amazon Systems/Linux page 2](https://prepfully.com/interview-questions/amazon/cloud-support-engineer?type=Systems%2FLinux&page=2), [Amazon Networking](https://prepfully.com/interview-questions/amazon/cloud-support-engineer?type=Networking), [Amazon Operating Systems](https://prepfully.com/interview-questions/amazon/cloud-support-engineer?type=Operating%20Systems).

| Question (paraphrased) | Topic | Approx. year listed | Flags | Read |
|---|---|---|---|---|
| How does Ansible connect to servers for configuration and deployment? | Configuration management | About 2026 (2 months ago) | [DEPLOY] | Full page |
| Benefits of Ansible in IT environments | Configuration management | About 2022 | [DEPLOY] | Full page |
| What is configuration management, and where is it used in practice? | Configuration management | About 2023 to 2024 (listed on both pages) | [DEPLOY] | Full page |
| Compare blue/green deployment with rolling and canary deployment | Deployment strategy | About 2023 to 2024 (listed on both pages) | [DEPLOY] [PARTIAL] | Full page |
| How would you install dependencies on 1,000 servers? | Fleet automation | About 2023 | [DEPLOY] [PARTIAL] | Full page |
| How would you update an Auto Scaling group, and can you do it without downtime? | Deployment on AWS | About 2023 | [DEPLOY] [PARTIAL] | Full page |
| What are CI and CD, and how do they relate to automation? | CI/CD | About 2023 | [DEPLOY] | Full page |
| What is Docker, and what is its role in containerization? | Containers | About 2024 | [DEPLOY] | Full page |
| What is Kubernetes, and what does it do in container management? | Containers | About 2021 | [DEPLOY] | Full page |
| Seven Docker containers are running and two stop. What could have happened, and how would you find the root cause? | Containers, troubleshooting | About 2021 (listed on both pages) | [DEPLOY] [PARTIAL] [HERE-THERE] | Full page |
| Which Linux tools and commands would you use to diagnose slow server response? | Linux performance | About 2023 to 2024 | | Full page |
| How do you see historical CPU use with htop? | Linux performance | About 2022 | | Full page |
| What is Active Directory, and what is an OU? | Windows, directory | About 2022 to 2024 | | Full page |
| TCP versus UDP | Networking | About 2023 and about 2026 | | Full page |
| What is DHCP, and why does dynamic IP allocation need it? | Networking | About 2026 (10 months ago) | | Full page |
| The OSI model and why it matters | Networking | About 2025 | | Full page |
| What happens when you type amazon.com and press Enter? | Networking, OS | About 2021 to 2023 | [DEV] | Full page |
| How does DNS work? | Networking | About 2021 | | Full page |
| What is NAT, and where does the NAT gateway sit? | Networking, VPC | About 2023 | | Full page |
| What is OSPF? | Networking | About 2023 to 2024 | | Full page |
| Ethernet cable color order | Networking | About 2023 | | Full page |
| Deadlock and its conditions; demand paging; context switching | OS theory | About 2022 to 2024 | | Full page |
| Where do the OS and the browser store cache files? | OS | About 2021 to 2026 | | Full page |
| Behavioral examples: why AWS; biggest achievement; a recent failure; a time you missed a goal; how you would improve AWS; a project you are proud of; unpleasant feedback | Behavioral | About 2024 | | Full page |

- Prepfully guide (vendor claim, read in full): it gives a phone screen plus an onsite of 4 one-hour rounds (3 technical plus 1 HR). It lists the support teams as Network or Compute (EC2), Big Data, Database and Deployment. It also claims a "Data Structures" round with array and linked-list coding, and a DBMS round on topics such as data independence. The page cites no first-hand sources. Source: [Prepfully guide](https://prepfully.com/interview-guides/aws-cloud-support-engineer) (full page). This conflicts with candidate and referrer posts that say algorithms are not the focus ([1point3acres 547311 title](https://www.1point3acres.com/bbs/thread-547311-1-1.html); [1point3acres 761409 snippet](https://www.1point3acres.com/bbs/thread-761409-1-1.html)).
- Prepfully sells paid mock interviews with people it lists as current AWS Cloud Support Engineers (8, 11 and 17 years of experience) ([Prepfully list page](https://prepfully.com/interview-questions/amazon-web-services/cloud-support-engineer?page=1)). A search snippet describes one coach as a former AWS Cloud Support Engineer ([coach page](https://prepfully.com/coaches/J28NVJ), snippet).

#### 3b. Interview Kickstart (vendor claim; read in full)

The page is titled "Top AWS Cloud Support Engineer Interview Questions". It was published 2024-09-25 and modified 2026-03-18 (from the page's JSON-LD, as the reader tool reported). It labels its sets "Real questions asked in real interviews" but does not say whether they come from candidates or interviewers, or when. Source: [Interview Kickstart](https://interviewkickstart.com/blogs/interview-questions/aws-cloud-support-engineer-interview-questions) (full page). Items most relevant to the owner:

| Question (paraphrased) | Topic | Flags |
|---|---|---|
| Debug a Lambda function that times out intermittently | Lambda | [DEV] [INTERMITTENT] |
| Write a script that watches API Gateway logs in CloudWatch and filters for intermittent 5xx errors | API Gateway, logs | [DEV] [INTERMITTENT] |
| What causes intermittent latency in microservices on EKS? | Containers | [DEPLOY] [INTERMITTENT] |
| An EC2 instance can reach the internet but cannot resolve public DNS names. What is wrong? | DNS, VPC | [HERE-THERE] |
| An EC2 instance in a private subnet cannot download patches | VPC, NAT | [HERE-THERE] |
| An application cannot reach an S3 bucket in another account | IAM, S3 | [HERE-THERE] |
| Define common HTTP error codes | HTTP | [DEV] |
| Build secure, automated infrastructure as code with Terraform or CloudFormation for many teams | IaC | [DEPLOY] |
| Use a CloudFormation template with Terraform to stand up a secure test environment | IaC | [DEPLOY] |
| Prioritize three high-severity tickets: a production outage, a security issue and a deployment issue | Support judgment | [DEPLOY] |
| An EC2 instance is unreachable, failing status checks and cannot be reached over SSH | EC2 | |
| Packet flow from a private-subnet instance to S3 through an internet gateway versus a VPC endpoint | VPC | |
| MTU and MSS | Networking | |
| Logs to check when a Linux server will not boot; high CPU and load; RDP failure on Windows | OS | |
| Architect-level items: Shield Advanced and WAF against layer 7 attacks; continuous HIPAA and PCI-DSS compliance with Config, Security Hub and CloudFormation; cross-region disaster recovery; a global low-latency design | Security, design | [DEPLOY] for the CloudFormation items |

- Interview Kickstart's separate guide page is marketing for its courses and contains no questions. Source: [Interview Kickstart guide](https://interviewkickstart.com/interview-questions/companies/amazon/cloud-support-engineer-interview-guide) (full page).

#### 3c. Other vendors

- Final Round AI: a Cloud Support Associate page with one behavioral prompt about a hard problem you solved ([Final Round AI](https://www.finalroundai.com/interview-questions/aws-cloud-support-associate-challenges), snippet). It also has a page titled "[Leaked] Recent Amazon Interview Questions" ([link](https://www.finalroundai.com/interview-questions/amazon-cloud-security-qa)), which I did not open or use.
- IGotAnOffer: I found only a paid mock interview page with ex-AWS interviewers. No Cloud Support or Support Engineer question guide turned up. Source: [IGotAnOffer](https://igotanoffer.com/en/mock-interviews/company/aws) (snippet).
- Exponent (tryexponent.com), Interview Query, interviewing.io and Tech Interview Handbook: searches with site filters returned no Cloud Support or Support Engineer pages (for example, a search limited to those domains returned only Final Round AI and an unrelated Interview Query guide). Source: [Final Round AI AWS questions](https://www.finalroundai.com/blog/aws-interview-questions) was the closest result.
- Indeed and Teal: general AWS or cloud-support question pages, not specific to AWS Support Engineering. Not read. Sources: [Indeed](https://ca.indeed.com/career-advice/interviewing/aws-interview-questions), [Teal](https://www.tealhq.com/interview-questions/cloud-support-engineer).

### Inferences
- Prepfully's Deployment cluster is the closest thing to evidence of Deployment-area questions from any vendor. It matches the Chinese referral post's tool list (Chef, Puppet, Docker, Jenkins, Ansible). Its partial-failure-shaped items (two of seven containers stopped; Auto Scaling group update without downtime; rolling versus blue/green) are the right practice prompts for "something stops halfway".
- Interview Kickstart's intermittent prompts (Lambda timeouts, API Gateway 5xx, EKS latency) fit the owner's Web and Mobile and Deployment areas well as practice. Without sourcing they are not evidence of what AWS asks. Its architect-level items (Shield Advanced, HIPAA) look like a generic senior AWS list rather than an L5 support loop.
- Prepfully's claimed data structures round should be discounted. Candidate and referrer posts in Chinese say algorithms are not the focus. The guide reads like a generic template and names no sources.

### Gaps
- Prepfully does not show round, location or profile, so its items cannot be tied to Deployment or DMS loops specifically.
- Interview Kickstart gives no sourcing. I could not check whether any of its items came from a real AWS Support Engineering loop.

## Key question 4: Are there YouTube mock interviews for AWS Cloud Support Engineer that show the depth of follow-ups?

### Takeaway
I found no YouTube mock interview by a former AWS support engineer. The most visible 2025 videos are short (6 to 10 minutes) uploads by one channel, "Code and Gaming". They do not claim AWS employment, and they list generic topics. I could not get their transcripts. Paid mock interviews with current or former AWS support engineers exist on Prepfully and IGotAnOffer.

### Cited Findings
- "AWS Cloud Support Engineer Interview | Technical Round 1 Questions", channel Code and Gaming, published 2025-01-20, 6 min 11 s, 5,240 views. The description promises troubleshooting for EC2, S3, RDS, IAM and VPC plus networking and Linux. It does not say the creator worked at AWS. Source: [YouTube](https://www.youtube.com/watch?v=J2kHqbOT71s) (description read in the built-in browser).
- "AWS Cloud Support Engineer Interview Experience | Full Process & Questions", Code and Gaming, published 2025-02-12, 10 min 11 s, 11,276 views. It describes technical rounds (Linux, networking, AWS services) and managerial rounds on the Leadership Principles. It has auto-generated English captions, but the caption file came back empty, so I could not read a transcript. Source: [YouTube](https://www.youtube.com/watch?v=twaGsgiPqRw) (description only).
- "AWS Cloud Support Engineer | Linux Round questions", Code and Gaming, published 2025-01-25, 5 min 42 s, 2,195 views. Its listed topics are file systems, permissions, process management, SSH issues, LVM and log analysis. Source: [YouTube](https://www.youtube.com/watch?v=zPVtv2ZYrnw) (description only).
- Other titles from search, not opened: "Amazon Cloud Support Associate Interview Questions And Answers" ([YouTube](https://www.youtube.com/watch?v=-Gc305ZnaEo)); "Windows Interview Questions", described in search as from an AWS Cloud Support Engineer round ([YouTube](https://www.youtube.com/watch?v=Fp2Q7qMhbno)); "My Cloud Support Associate Interview Experience" ([YouTube](https://www.youtube.com/watch?v=MozQhMVDS6E)). Two titles are about the Amazon assessment and were skipped on purpose because of the OA rule ([YouTube](https://www.youtube.com/watch?v=M7rYuR4-qlk), [YouTube](https://www.youtube.com/watch?v=Z1GzVSceRqk)).
- Paid alternatives: Prepfully lists mock interviews with people it describes as AWS Cloud Support Engineers ([Prepfully](https://prepfully.com/interview-questions/amazon-web-services/cloud-support-engineer?page=1)), and IGotAnOffer lists ex-AWS interviewers ([IGotAnOffer](https://igotanoffer.com/en/mock-interviews/company/aws)).

### Inferences
- These videos are too short and generic to show how deep the follow-ups go. Chain A (Eason Cao) and the "until you cannot answer" reports are better guides to depth than any video found.

### Gaps
- No transcripts were retrieved, so I cannot say what questions the videos actually list. No Chinese-language video sources (Bilibili) were searched.

## Key question 5: Which topics recur most, and which follow-up chains are worth drilling? (frequency table and chain list)

### Takeaway
Across Chinese-language candidate reports, networking fundamentals (the URL walk-through, the TCP handshake, OSI, DNS) and Linux basics are by far the most common technical openers. The 2024 to 2026 profile-specific depth shows up as Kubernetes architecture for Deployment and as streaming and big data for Analytics. Deployment and Development question text comes almost entirely from vendors, and the vendors are the only source for most partial, intermittent and works-here-fails-there prompts.

### Cited Findings

Frequency by topic. Each count is the number of distinct reports or vendor items that name the topic. "2024 to 2026" counts only Chinese-language candidate reports with an interview date in that window. The likely duplicate 2024.06 candidate (goodjob.life and interview.tw) is counted once.

| Topic | Chinese-language candidate reports, all years | Of those, 2024 to 2026 | Prepfully items | Interview Kickstart items | Main sources |
|---|---|---|---|---|---|
| URL walk-through (what happens when you type a URL) | 5 | 2 | 2 | 1 | [interview.tw 2025.03](https://interview.tw/i/6868aa864977429bef0ce602), [interview.tw 2024.11](https://interview.tw/i/672ee8e7261137c64a033193), [goodjob 2021](https://www.goodjob.life/experiences/61b2ea968ff7380012195eb4), [1p3a CSA 2020](https://www.1point3acres.com/bbs/thread-611218-1-1.html) |
| TCP handshake, TCP/IP, OSI | 5 | 3 | 3 | 1 (MTU, MSS) | [goodjob 2024.06](https://www.goodjob.life/experiences/6956558e8814aca60b5d6dac), [interview.tw 2025.01](https://interview.tw/i/688a24df70012e0019043986), [interview.tw 2024.01](https://interview.tw/i/65de1556d5afff0dbb0a2363) |
| DNS (how it works, records, failures) | 2, plus interviewer remarks | 1 (in the URL question note) | 1 | 2 | [1p3a CSA 2020](https://www.1point3acres.com/bbs/thread-611218-1-1.html), [Eason Cao](https://easoncao.com/aws-cloud-support-engineer-interview-tips-and-required-skills/) |
| HTTP, HTTPS, TLS, certificates, HTTP methods, status codes [DEV] | 2 | 0 | 0 | 1 | [goodjob 2021](https://www.goodjob.life/experiences/61b2ea968ff7380012195eb4), [1p3a CSA 2020](https://www.1point3acres.com/bbs/thread-611218-1-1.html) |
| General network troubleshooting | 3 | 2 | 0 | 4 (VPC, SSH, NAT, Direct Connect) | [goodjob 2024.06](https://www.goodjob.life/experiences/6956558e8814aca60b5d6dac), [1p3a 2024 HR call](https://www.1point3acres.com/bbs/thread-1041152-1-1.html) |
| Linux basics, `top`, processes, `ls -l`, disk | 6 | 2 | 2 | 3 | [interview.tw 2024.12](https://interview.tw/i/6786311ab89b4d98d50e084b), [1p3a 2024 HR call](https://www.1point3acres.com/bbs/thread-1041152-1-1.html), [PTT 2020](https://www.ptt.cc/man/Tech_Job/DB04/D733/DD19/M.1602812060.A.828.html) |
| Containers and Kubernetes [DEPLOY] | 1 | 1 | 3 | 1 | [interview.tw 2025.01](https://interview.tw/i/6988ae1b4705a8a6cf09eff9) |
| Configuration management, deployment strategy, CI/CD, IaC [DEPLOY] | 1 (referral post naming tools) | 0 | 7 | 4 | [1p3a 761409](https://www.1point3acres.com/bbs/thread-761409-1-1.html), Prepfully, Interview Kickstart |
| Lambda, API Gateway, serverless [DEV] | 0 | 0 | 0 | 2 | Interview Kickstart only |
| DynamoDB [DEV] | 0 | 0 | 0 | 0 | None found |
| Streaming and big data (Kinesis, Kafka, Hadoop, data warehouse) | 4 | 4 | 0 | 0 | interview.tw 2024 and 2025 reports |
| Relational databases (MySQL replication) | 1 | 0 | 0 | 0 | [interview.tw 2022.06](https://interview.tw/i/62bc9c46516a697ef40ae3c8) |
| Scenario troubleshooting (customer or user report) | 3 | 1 | 1 (containers) | Most items | [interview.tw 2025.04](https://interview.tw/i/680253ed71d19b8c3b08a06a), [PTT 2020](https://www.ptt.cc/man/Tech_Job/DB04/D733/DD19/M.1602812060.A.828.html) |
| OS theory (deadlock, paging, context switching) | 0 | 0 | 5 | 0 | Prepfully only |
| Windows and Active Directory | 0 | 0 | 2 | 1 | Prepfully, Interview Kickstart |
| Behavioral and Leadership Principles | 8 | 6 | 50 to 55 | 11 | interview.tw, goodjob.life |

The three question shapes, all sources:

| Shape | Candidate-reported (Chinese sources) | Vendor-listed |
|---|---|---|
| Partial failure (stops halfway) | None verified | Two of seven Docker containers stop (Prepfully); updating an Auto Scaling group without downtime (Prepfully); blue/green versus rolling and canary (Prepfully); installing dependencies on 1,000 servers (Prepfully) |
| Intermittent failure | None verified | Lambda times out intermittently; intermittent API Gateway 5xx in CloudWatch logs; intermittent latency on EKS (all Interview Kickstart) |
| Works here, fails there | A new student cannot open a folder that others can (interview.tw, 2025.04) | Internet works but DNS does not resolve; a private subnet cannot download patches; an app cannot reach an S3 bucket in another account (all Interview Kickstart). Unverified search summary: a customer API returns 200 but not the resource (interview.tw, not found on any opened page) |

Follow-up chains, in short form (details and sources under key question 2):
1. Port 80 checked with `ping` > why that tool > what the ping result means > what next. First-hand, AWS deployment team. [Eason Cao](https://easoncao.com/aws-cloud-support-engineer-interview-tips-and-required-skills/)
2. OSI layers > TCP three-way handshake > network troubleshooting, continuing until the candidate cannot answer. 2024.06. [goodjob.life](https://www.goodjob.life/experiences/6956558e8814aca60b5d6dac)
3. TCP handshake "in as much detail as possible". 2024.06. [interview.tw](https://interview.tw/i/6956547b8e041026b403f947)
4. URL walk-through > DNS > TCP. 2024.11. [interview.tw](https://interview.tw/i/672ee8e7261137c64a033193)
5. Broad questions > detail follow-ups across APIs, networking, troubleshooting, programming and design > behavioral. 2019, Networking and DMS. [1point3acres 558689](https://www.1point3acres.com/bbs/interview/amazon-engineering-558689.html)
6. One user cannot open a folder > define the problem > why > step-by-step check. 2025.04. [interview.tw](https://interview.tw/i/680253ed71d19b8c3b08a06a)
7. Detailed Linux (`ls -l`, disk health) > customer-reported problem > troubleshooting flow. 2020. [PTT](https://www.ptt.cc/man/Tech_Job/DB04/D733/DD19/M.1602812060.A.828.html)
8. Two of seven containers stopped > what could have happened > how to find the root cause. Vendor-listed. [Prepfully](https://prepfully.com/interview-questions/amazon/cloud-support-engineer?type=Systems%2FLinux&page=2)
9. How to update an Auto Scaling group > can you do it without downtime. Vendor-listed. [Prepfully](https://prepfully.com/interview-questions/amazon/cloud-support-engineer?type=Systems%2FLinux)
10. Same need, two AWS options > why this one. 2015. [PTT Soft_Job](https://www.ptt.cc/bbs/Soft_Job/M.1446237776.A.AC4.html)

### Inferences
- For the Herndon L5 loop in Deployment or Web and Mobile, these sources support three priorities. First, depth on the networking stack, explained through failures: DNS, TCP, TLS and HTTP status. Second, Kubernetes and container internals, plus rollout strategies and what state a fleet is in when a rollout stops halfway. Third, tool choice and what each tool's output proves. Serverless (Lambda, API Gateway, DynamoDB) question text is missing from the Chinese sources, so those topics need to come from first principles and other researchers' English sources.
- Behavioral questions are a large share everywhere. One 2025 report asks directly about disagreeing with a manager, which matches the owner's weakest principle (Have Backbone; Disagree and Commit).

### Gaps
- The counts are small and lean on Taiwan. They show what tends to come up, not how often it does. Counts from snippets (1point3acres, PTT) may miss topics in the hidden bodies.
- No source tied a question to Support Engineer II (L5) specifically. Most Chinese reports are new-grad or early-career (Cloud Support Associate or Engineer I) or do not give a level.

# Reported interview questions: support engineers at Microsoft, Google Cloud and other cloud vendors (not Amazon), 2024 to 2026

Researched 2026-12-23. ID prefix TSEC-. Tags and table format follow `00-method.md`. Every question is a paraphrase. No leaked test items, no names of recruiters, interviewers or candidates.

## 1. Scope, searches, and what was blocked

### Takeaway
65 questions dated 2024 to 2026 were found (36 Microsoft, 20 Google, 4 Oracle, 3 Akamai, 2 IBM). Vendor rows are 20 of 65 (31 percent). No dated questions were found for DigitalOcean, Linode or Vultr. Glassdoor, Reddit and Google's own hiring pages could not be read in full, so the Glassdoor material comes from search summaries only, and most dated rows come from AmbitionBox (an Indian review site, read in the built-in browser), Prepfully (vendor) and one Medium post.

### Roles covered
- Microsoft: Technical Support Engineer, Support Engineer (CSS), AI and ML Support Engineer. Product areas seen: Azure IaaS, Exchange and Microsoft 365, Windows.
- Google: Technical Solutions Engineer (TSE, Google Cloud), Technical Support Engineer, and one adjacent role, Technical Solutions Consultant (TSC, gTech). TSC rows are marked "adjacent" so they can be left out.
- Oracle: Cloud Support Engineer and Technical Support Engineer (OCI). IBM: Cloud Support Engineer. Akamai: Technical Support Engineer and Technical Solutions Engineer.

### Search queries used (web search)
1. Google Technical Solutions Engineer interview questions glassdoor
2. Microsoft Support Engineer interview questions glassdoor 2025
3. Google Cloud Technical Solutions Engineer interview experience reddit
4. Microsoft Azure support engineer interview experience 2024 (two phrasings; the first hit a usage limit)
5. "Technical Solutions Engineer" Google interview experience medium
6. Google Cloud Support Engineer interview questions 2025
7. reddit Google TSE interview troubleshooting round questions
8. leetcode discuss Google Technical Solutions Engineer interview
9. Microsoft CSS support engineer interview questions reddit
10. Google careers how we hire interview process technical solutions engineer
11. Microsoft careers interview tips hiring process what to expect
12. leetcode.com discuss "Technical Solutions Engineer" Google interview 2025 (leetcode only)
13. Google TSE interview experience networking Linux questions (Medium, Blind, dev.to, LinkedIn only)
14. Microsoft support engineer interview experience Azure networking questions (Medium, Blind, GeeksforGeeks and others)
15. geeksforgeeks Microsoft support engineer interview experience
16. geeksforgeeks Google technical solutions engineer interview experience
17. Google Cloud technical solutions engineer interview (Blind only)
18. Google Technical Solutions Engineer interview question 2025 glassdoor troubleshoot latency DNS (extended)
19. "TSE" Google interview experience 2024 OR 2025 leetcode discuss networking troubleshooting round (extended)
20. Microsoft "Support Engineer" interview experience 2025 leetcode
21. "Technical Solutions Engineer" Google interview experience 2024 (Medium, LinkedIn, YouTube and others, extended)
22. Microsoft "Support Engineer" OR "Technical Support Engineer" interview experience 2024 OR 2025 blog (extended)
23. ambitionbox Microsoft Support Engineer interview questions
24. ambitionbox Google Technical Solutions Engineer interview questions
25. Google-Cloud-Interview-E3162960 Technical Solutions Engineer glassdoor 2026 (extended)

After query 25 the shared web search budget for this turn (200 searches across all agents) ran out. Planned searches for DigitalOcean, Akamai/Linode, Vultr, IBM Cloud, Oracle OCI, YouTube debriefs and more Glassdoor snippets could not run. After that, only known URLs were opened directly.

### What was blocked
- Glassdoor: WebFetch got HTTP 403 on every review and question page (including the static mirror domains). In the browser, a sign-in wall appeared, so the tab was closed. All Glassdoor rows are "snippet": they come from the search tool's summary of result pages, not from the pages themselves. The summaries rarely tied a question to a date, so most Glassdoor questions are in the "date not confirmed" table (part 3b) and do not count.
- Reddit: the search tool cannot reach reddit.com at all (domain not accessible). No Reddit material.
- LeetCode: WebFetch 403. Read in the browser instead.
- AmbitionBox: WebFetch 403. Read in the browser instead (interview cards are hidden in the page text, so they were read from the page structure).
- Medium: WebFetch 403. One post read in the browser.
- IGotAnOffer: WebFetch 403.
- Google careers "How we hire", "Hiring process" and "Interview prep" pages: WebFetch returned only navigation. In the browser the content did not render, and then google.com was refused as not approved for tool access. No Google process facts from Google's own hiring pages.
- Microsoft careers: WebFetch's safety check was rate-limited. The two pages were read in the browser instead.
- Prepfully: the Google TSE guide URL gave 404 and the Google TSE question page said no questions were found.
- Blind: readable with WebFetch, but every TSE thread found was from 2018 to 2022.

## 2. Main question table, 2024 to 2026 (counted)

Dates: for AmbitionBox the date is when the report was posted, with the interview month in brackets when given. For Prepfully, dates are worked out from the site's relative labels on 2026-12-23: "10 days ago" is 2026-12, "a year ago" is roughly 2025, "2 years ago" is roughly mid 2024 to mid 2025, written "2024 (approx)".

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| TSEC-01 | What is a managed identity (in Azure)? | Technical Support Engineer | Microsoft | technical | 2024-09 (interview 2024-08) | other | [AmbitionBox, Microsoft TSE](https://www.ambitionbox.com/interviews/microsoft-corporation-interview-questions/technical-support-engineer) | browser | cloud-azure, auth |
| TSEC-02 | Scenario: work through a customer's networking issue | Technical Support Engineer | Microsoft | technical | 2024-09 (interview 2024-08) | other | AmbitionBox, Microsoft TSE (same page) | browser | ts-method, net-tools |
| TSEC-03 | General networking topic questions, after the scenario | Technical Support Engineer | Microsoft | technical | 2024-09 (interview 2024-08) | other | AmbitionBox, Microsoft TSE | browser | net-osi |
| TSEC-04 | Basic networking: DNS, DHCP, TCP and SSL | Technical Support Engineer | Microsoft | technical | 2024-09 | other | AmbitionBox, Microsoft TSE | browser | net-dns, net-dhcp, net-tcp, net-tls |
| TSEC-05 | What do you know about DNS? | Technical Support Engineer | Microsoft | technical | 2024-04 | other | AmbitionBox, Microsoft TSE | browser | net-dns |
| TSEC-06 | How would you deploy a virtual machine? | Technical Support Engineer | Microsoft | technical | 2024-04 | other | AmbitionBox, Microsoft TSE | browser | cloud-azure |
| TSEC-07 | Troubleshoot a VM you cannot reach over RDP (reported as a "non-RDP scenario") | Technical Support Engineer | Microsoft | technical | 2024-04 | other | AmbitionBox, Microsoft TSE | browser | cloud-azure, win-os, net-vpn-firewall, ts-method |
| TSEC-08 | What are your strengths and weaknesses? | Technical Support Engineer | Microsoft | behavioral (HR round) | 2024-04 | other | AmbitionBox, Microsoft TSE | browser | beh-resume |
| TSEC-09 | Describe a challenge you faced and how you overcame it | Technical Support Engineer | Microsoft | behavioral (HR round) | 2024-04 | other | AmbitionBox, Microsoft TSE | browser | beh-story |
| TSEC-10 | What are your day-to-day activities in your current job? | Technical Support Engineer | Microsoft | technical | 2024-08 | other | AmbitionBox, Microsoft TSE | browser | beh-resume |
| TSEC-11 | Tell me about yourself | Technical Support Engineer | Microsoft | technical | 2024-08 | other | AmbitionBox, Microsoft TSE | browser | beh-resume |
| TSEC-12 | What is free/busy in Outlook (calendar availability)? | Technical Support Engineer (Exchange) | Microsoft | technical | 2024-11 (interview before 2023-11) | other | AmbitionBox, Microsoft TSE | browser | m365 |
| TSEC-13 | What is Autodiscover? | Technical Support Engineer (Exchange) | Microsoft | technical | 2024-11 (interview before 2023-11) | other | AmbitionBox, Microsoft TSE | browser | m365 |
| TSEC-14 | What types of backup strategy are there? | Support Engineer | Microsoft | technical | 2024-05 (interview before 2023-05) | other | [AmbitionBox, Microsoft Support Engineer](https://www.ambitionbox.com/interviews/microsoft-corporation-interview-questions/support-engineer) | browser | other:backup |
| TSEC-15 | Follow-up: explain incremental, differential, synthetic full and active full backups | Support Engineer | Microsoft | technical | 2024-05 (interview before 2023-05) | other | AmbitionBox, Microsoft Support Engineer | browser | other:backup |
| TSEC-16 | Introduce yourself and walk through your resume, then technical questions, then HR questions | AI and ML Support Engineer (Sydney) | Microsoft | panel | 2024-01 | glassdoor | [Glassdoor, Microsoft TSE questions page 9](https://static.glassdoor.com.ar/Interview/Microsoft-Technical-Support-Engineer-Interview-Questions-EI_IE1651.0,9_KO10,36_IP9.htm) | snippet | beh-resume |
| TSEC-17 | Common causes of slow macOS performance, and how to fix them | Support Engineer | Microsoft | unknown | 2026-12 | vendor | [Prepfully, Microsoft Support Engineer questions](https://prepfully.com/interview-questions/microsoft/support-engineer) | page | other:macos, ts-method |
| TSEC-18 | A device keeps dropping Wi-Fi at random: how do you fix it? | Support Engineer | Microsoft | unknown | 2025 (approx) | vendor | Prepfully, same page | page | net-wifi, ts-method |
| TSEC-19 | A time when standard troubleshooting failed and you had to be inventive | Support Engineer | Microsoft | unknown | 2025 (approx) | vendor | Prepfully, same page | page | beh-story, ts-method |
| TSEC-20 | Why has UEFI replaced BIOS in modern computers? | Support Engineer | Microsoft | unknown | 2025 (approx) | vendor | Prepfully, same page | page | hw-pc |
| TSEC-21 | Where do you start on an issue you know nothing about? | Support Engineer | Microsoft | unknown | 2024 (approx) | vendor | Prepfully, same page | page | cust-unknown, ts-method |
| TSEC-22 | A customer's application keeps crashing: how do you debug it? | Support Engineer | Microsoft | unknown | 2024 (approx) | vendor | Prepfully, same page | page | ts-method, win-os |
| TSEC-23 | Which scripting language would you use to automate a daily task, and why? | Support Engineer | Microsoft | unknown | 2024 (approx) | vendor | Prepfully, same page | page | code-script |
| TSEC-24 | What information do you collect for an intermittent issue? | Support Engineer | Microsoft | unknown | 2024 (approx) | vendor | Prepfully, same page | page | ts-method |
| TSEC-25 | How do you stop high CPU use from slowing a server over time? | Support Engineer | Microsoft | unknown | 2024 (approx) | vendor | Prepfully, same page | page | linux-perf |
| TSEC-26 | Several problems at once: which do you fix first? | Support Engineer | Microsoft | unknown | 2024 (approx) | vendor | Prepfully, same page | page | cust-priority |
| TSEC-27 | When would a developer choose an SDK over an API, or the reverse? | Support Engineer | Microsoft | unknown | 2024 (approx) | vendor | [Prepfully, page 2](https://prepfully.com/interview-questions/microsoft/support-engineer?page=2) | page | api |
| TSEC-28 | What software conflicts can make an application crash at launch? | Support Engineer | Microsoft | unknown | 2024 (approx) | vendor | Prepfully, page 2 | page | win-os, ts-method |
| TSEC-29 | How do Windows and Linux differ in managing processes? | Support Engineer | Microsoft | unknown | 2024 (approx) | vendor | Prepfully, page 2 | page | linux-proc, win-os |
| TSEC-30 | How do you handle a customer question you cannot answer? | Support Engineer | Microsoft | unknown | 2024 (approx) | vendor | Prepfully, page 2 | page | cust-unknown |
| TSEC-31 | A user forgot their password and is locked out of AD: how do you restore access? | Support Engineer | Microsoft | unknown | 2024 (approx) | vendor | Prepfully, page 2 | page | win-ad |
| TSEC-32 | How would you use Event Viewer or dump files to analyze a BSOD? | Support Engineer | Microsoft | unknown | 2024 (approx) | vendor | Prepfully, page 2 | page | win-os |
| TSEC-33 | Explain what a proxy is | Support Engineer | Microsoft | unknown | 2024-08 | vendor | [Prepfully, Microsoft Support Engineer guide](https://prepfully.com/interview-guides/microsoft-support-engineer.md) (generic list, not tied to a candidate) | page | net-lb |
| TSEC-34 | A ticket reports an "internal server error": what do you do? | Support Engineer | Microsoft | technical | 2024-08 | vendor | Prepfully guide (generic) | page | net-http, ts-method |
| TSEC-35 | A customer calls in 5 minutes about a technology you do not know: what do you do? | Support Engineer | Microsoft | technical (problem-solving round) | 2024-08 | vendor | Prepfully guide (generic) | page | cust-unknown |
| TSEC-36 | In a hard situation, do you put the customer or the product first? | Support Engineer | Microsoft | unknown | 2024-08 | vendor | Prepfully guide (generic) | page | cust-priority |
| TSEC-37 | Users in one city report latency: how do you find the root cause? | Google Cloud (TSE track per snippet, not confirmed) | Google | technical (network troubleshooting round) | 2026-03 | glassdoor | [Glassdoor, Google Cloud review RVW97209663](https://www.glassdoor.co.uk/Interview/Google-Cloud-Interview-E3162960-RVW97209663.htm) | snippet | ts-method, net-tools |
| TSEC-38 | Customer handling questions | Google Cloud (as above) | Google | unknown | 2026-03 | glassdoor | Glassdoor RVW97209663 | snippet | other:customer-handling |
| TSEC-39 | SQL coding | Google Cloud (as above) | Google | coding | 2026-03 | glassdoor | Glassdoor RVW97209663 | snippet | db-sql |
| TSEC-40 | Read and debug Python code (coding and debugging round) | Google Cloud (as above) | Google | coding | 2026-03 | glassdoor | Glassdoor RVW97209663 | snippet | code-script |
| TSEC-41 | Basic Linux questions and support scenarios | Google Cloud support role (per snippet) | Google | technical | 2025-02 | glassdoor | Glassdoor Google Cloud reviews (search for "Google Cloud Support Engineer interview questions 2025"; exact review not identified) | snippet | linux-cmd, ts-method |
| TSEC-42 | Online test covering basic coding, DSA, networking, web technology and big data (topics only) | Technical Solutions Engineer | Google | assessment | 2024-10 (interview before 2023-10) | other | [AmbitionBox, Google TSE](https://www.ambitionbox.com/interviews/google-interview-questions/technical-solutions-engineer) | browser | code-algo, net-osi, net-http, other:big-data |
| TSEC-43 | Coding test: LeetCode basics and time complexity | Technical Solutions Engineer | Google | coding | 2024-10 (interview before 2023-10) | other | AmbitionBox, Google TSE | browser | code-algo |
| TSEC-44 | What is Java? | Technical Support Engineer | Google | unknown | 2026-10 (interview 2026-04) | other | [AmbitionBox, Google Technical Support Engineer](https://www.ambitionbox.com/interviews/google-interview-questions/technical-support-engineer) | browser | other:programming-basics |
| TSEC-45 | What is SQL and what is it mainly used for? | Technical Support Engineer | Google | unknown | 2026-10 (interview 2026-04) | other | AmbitionBox, Google Technical Support Engineer | browser | db-sql |
| TSEC-46 | What types of SQL join are there? | Technical Solutions Consultant (adjacent) | Google | phone screen | 2025-03 | medium | [Medium, TSC interview experience](https://medium.com/@bhargavikhadap/google-technical-solutions-consultant-role-interview-experience-af1ca38b6ade) | browser | db-sql |
| TSEC-47 | Write two SQL queries; then rewrite a nested subquery using CASE | TSC (adjacent) | Google | phone screen | 2025-03 | medium | Medium, TSC | browser | db-sql |
| TSEC-48 | Questions on SQL window functions | TSC (adjacent) | Google | phone screen | 2025-03 | medium | Medium, TSC | browser | db-sql |
| TSEC-49 | Pandas: process a log file and calculate values from it | TSC (adjacent) | Google | technical | 2025-03 | medium | Medium, TSC | browser | code-script |
| TSEC-50 | A coding problem like Product of Array Except Self | TSC (adjacent) | Google | technical | 2025-03 | medium | Medium, TSC | browser | code-algo |
| TSEC-51 | Can a string be rearranged into a palindrome? | TSC (adjacent) | Google | technical | 2025-03 | medium | Medium, TSC | browser | code-algo |
| TSEC-52 | A troubleshooting scenario (database context) | TSC (adjacent) | Google | technical | 2025-03 | medium | Medium, TSC | browser | ts-method, db-trouble |
| TSEC-53 | Follow-ups on database indexing and query optimization, based on the candidate's own answers | TSC (adjacent) | Google | technical | 2025-03 | medium | Medium, TSC | browser | db-trouble |
| TSEC-54 | SQL with DENSE_RANK and RANK, then a two-part medium to hard query | TSC (adjacent) | Google | technical | 2025-03 | medium | Medium, TSC | browser | db-sql |
| TSEC-55 | Design the database for a parking valet system | TSC (adjacent) | Google | technical | 2025-03 | medium | Medium, TSC | browser | design, db-sql |
| TSEC-56 | AI and ML theory, basic to medium, then an NLP question | TSC (adjacent) | Google | technical | 2025-03 | medium | Medium, TSC | browser | ai |
| TSEC-57 | Operating system, network, storage and cloud questions (topic level) | Cloud Support Engineer | Oracle | technical | 2024-07 | other | [AmbitionBox, Oracle Cloud Support Engineer](https://www.ambitionbox.com/interviews/oracle-interview-questions/cloud-support-engineer) | browser | linux-cmd, net-osi, other:storage, product |
| TSEC-58 | An application on a Linux VM in OCI stopped responding: how do you troubleshoot? | Technical Support Engineer | Oracle (OCI) | unknown | 2026-02 (interview before 2025-02) | other | [AmbitionBox, Oracle Technical Support Engineer](https://www.ambitionbox.com/interviews/oracle-interview-questions/technical-support-engineer) | browser | ts-method, linux-perf, product |
| TSEC-59 | Two compute instances in the same VCN cannot talk to each other: what do you check? | Technical Support Engineer | Oracle (OCI) | unknown | 2026-02 (interview before 2025-02) | other | AmbitionBox, Oracle TSE | browser | net-vpn-firewall, net-routing-nat, product |
| TSEC-60 | Questions on the CX sales process | Technical Support Engineer (Oracle CX, not OCI) | Oracle | technical | 2024-02 (interview 2024-01) | other | AmbitionBox, Oracle TSE | browser | product |
| TSEC-61 | A round that checks communication skills | Cloud Support Engineer | IBM | recruiter (HR round) | 2024-03 (interview 2024-02) | other | [AmbitionBox, IBM Cloud Support Engineer](https://www.ambitionbox.com/interviews/ibm-interview-questions/cloud-support-engineer) | browser | other:communication |
| TSEC-62 | Tell me about your projects and college life | Cloud Support Engineer | IBM | recruiter (HR round) | 2024-03 (interview 2024-02) | other | AmbitionBox, IBM | browser | beh-resume |
| TSEC-63 | Introduce yourself | Technical Support Engineer | Akamai | unknown | 2025-11 (interview 2025-05) | other | [AmbitionBox, Akamai Technical Support Engineer](https://www.ambitionbox.com/interviews/akamai-technologies-interview-questions/technical-support-engineer) | browser | beh-resume |
| TSEC-64 | What are your skills? | Technical Support Engineer | Akamai | unknown | 2025-11 (interview 2025-05) | other | AmbitionBox, Akamai | browser | beh-resume |
| TSEC-65 | What can you contribute to the company? | Technical Support Engineer | Akamai | unknown | 2025-11 (interview 2025-05) | other | AmbitionBox, Akamai | browser | beh-why |

Notes on the main table:
- AmbitionBox shows an AI-written answer under many questions. Only the question, which the candidate wrote, was used.
- TSEC-12 to TSEC-15 count by posting date (2024) but the interviews were in 2023 or earlier. Drop them if a strict interview-date rule is wanted; the count would then be 61.
- TSEC-46 to TSEC-56 are Google Technical Solutions Consultant (university graduate) questions, a gTech role next to TSE. Without them, the count is 54.
- TSEC-37 to TSEC-41 depend on the search tool's summary of Glassdoor pages. The date and topics were stated in the summary, but the page itself was not read.

## 3. Older and undated questions (not counted)

### 3a. Older than 2024 (read in full)

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| TSEC-O01 | A customer reports slow internet when using Google services for their app: what do you ask? | TSE | Google | phone screen | 2020-07 | leetcode | [LeetCode, Google TSE phone screen](https://leetcode.com/discuss/post/734780/google-tse-phone-screen-by-anonymous_use-463m/) | browser | ts-method, cust-roleplay |
| TSEC-O02 | Follow-up: only some regions see it; how do you find the cause? | TSE | Google | phone screen | 2020-07 | leetcode | same | browser | ts-method, net-cdn, net-lb |
| TSEC-O03 | What happens when you enter google.com in a browser? | TSE | Google | phone screen | 2020-07 | leetcode | same | browser | net-url |
| TSEC-O04 | How does an SSL certificate work? | TSE | Google | phone screen | 2020-07 | leetcode | same | browser | net-tls |
| TSEC-O05 | How do you see a file's permissions on Linux? | TSE | Google | phone screen | 2020-07 | leetcode | same | browser | linux-perms |
| TSEC-O06 | Set rwx for owner, r-x for group, nothing for others: how many ways? | TSE | Google | phone screen | 2020-07 | leetcode | same | browser | linux-perms |
| TSEC-O07 | Follow-up: what is the problem with symbolic mode for permissions? | TSE | Google | phone screen | 2020-07 | leetcode | same | browser | linux-perms |
| TSEC-O08 | How do you start a new process on Linux, and what is its lifecycle? | TSE | Google | phone screen | 2020-07 | leetcode | same | browser | linux-proc |
| TSEC-O09 | Explain a Java retry method line by line, find the bug, count its exit points | TSE | Google | phone screen | 2020-07 | leetcode | same | browser | code-script |
| TSEC-O10 | A server is unreachable: list causes and fixes, while the interviewer probes each answer | TSE (Google Cloud) | Google | technical | 2021-03 | blind | [Blind, cloud TSE troubleshooting questions](https://www.teamblind.com/post/cloud-tse-troubleshooting-questions-vjvmnqsj) | page | ts-method, net-tools, linux-cmd |
| TSEC-O11 | A very easy programming question | TSE (Google Cloud) | Google | coding | 2020-01 | blind | [Blind, Cloud TSE interview](https://www.teamblind.com/post/google-cloud-technical-solutions-engineer-interview-anyone-gone-through-it-hxbevgri) | page | code-algo |
| TSEC-O12 | How do you handle diversity in the workplace? | TSE (Google Cloud) | Google | behavioral | 2020-01 | blind | same | page | beh-story |
| TSEC-O13 | Code debugging round: mostly logic-based debugging, may include data structures | TSE | Google | coding | 2021-11 | blind | [Blind, guidance for Google TSE](https://www.teamblind.com/post/need-guidance-for-google-tse-interview-uznoabw6) | page | code-script |
| TSEC-O14 | Program vs process, and what is needed to start a process | Support Engineer (.NET, IIS, App Service) | Microsoft | technical | 2022-07 | other | [GeeksforGeeks, Microsoft Support Engineer](https://www.geeksforgeeks.org/interview-experiences/microsoft-interview-experience-for-support-engineer-2/) | page | linux-proc |
| TSEC-O15 | How does .NET garbage collection work, and why three generations? | Support Engineer | Microsoft | technical | 2022-07 | other | same | page | product |
| TSEC-O16 | Can IIS host several apps on one port? What is an application pool? | Support Engineer | Microsoft | technical | 2022-07 | other | same | page | win-os, other:iis |
| TSEC-O17 | How does SSL secure traffic, and what happens behind the scenes? | Support Engineer | Microsoft | technical | 2022-07 | other | same | page | net-tls |
| TSEC-O18 | Connection pooling: do two connection strings to one database make one pool or two? | Support Engineer | Microsoft | technical | 2022-07 | other | same | page | db-trouble |
| TSEC-O19 | An app that worked earlier has stopped and there are no logs: your steps? | Support Engineer | Microsoft | technical | 2022-07 | other | same | page | ts-method |
| TSEC-O20 | Login works, but changing the URL asks for login again; why might a bank app ask every 5 minutes? | Support Engineer | Microsoft | technical | 2022-07 | other | same | page | auth, net-http |
| TSEC-O21 | When you browse to a domain, how is the right IP address found? | Support Engineer | Microsoft | technical | 2022-07 | other | same | page | net-dns, net-url |
| TSEC-O22 | Azure App Service chain: custom domain, SSL, App Service plan, resource group, scaling, networking | Support Engineer | Microsoft | technical | 2022-07 | other | same | page | cloud-azure |
| TSEC-O23 | What happens in a TCP handshake? | Support Engineer | Microsoft | technical | 2022-07 | other | same | page | net-tcp |
| TSEC-O24 | The app only shows a loading screen: how do you troubleshoot? | Support Engineer | Microsoft | technical | 2022-07 | other | same | page | ts-method, net-http |
| TSEC-O25 | What strategy do you use with an annoyed customer? | Support Engineer | Microsoft | behavioral (communication round) | 2022-07 | other | same | page | cust-angry |
| TSEC-O26 | Mock call: a user cannot send email from the application | Support Engineer | Microsoft | behavioral (communication round) | 2022-07 | other | same | page | cust-roleplay |
| TSEC-O27 | How do you create a VM? What types of storage replication exist? | Support Engineer | Microsoft | technical | 2023-10 (interview before 2022-10) | other | AmbitionBox, Microsoft Support Engineer | browser | cloud-azure |
| TSEC-O28 | What disk types does Azure offer? What is planned maintenance? | Support Engineer | Microsoft | technical | 2023-10 | other | same | browser | cloud-azure |
| TSEC-O29 | Criticism that changed you; why Microsoft; why leave your job | Support Engineer | Microsoft | behavioral | 2023-10 | other | same | browser | beh-story, beh-why |
| TSEC-O30 | Your day-to-day work, then: how do you troubleshoot login issues? | Support Engineer | Microsoft | technical | 2023-02 (interview before 2022-02) | other | same | browser | auth, ts-method |
| TSEC-O31 | How does authentication work? What is DC discovery? | Support Engineer | Microsoft | technical | 2023-02 | other | same | browser | win-ad, auth |
| TSEC-O32 | What would you do in a conflict with a senior engineer? | Support Engineer | Microsoft | behavioral | 2023-02 | other | same | browser | beh-story |
| TSEC-O33 | Differences between HTTP 1.0 and 1.1 (also look at HTTP/2) | Technical Support Engineer | Akamai | technical | 2021-12 | other | AmbitionBox, Akamai TSE | browser | net-http |
| TSEC-O34 | Open www.google.com: explain DNS (recursive query), TCP, SSL and the HTTP request | Technical Support Engineer | Akamai | technical | 2021-12 | other | same | browser | net-url, net-dns, net-tls |
| TSEC-O35 | Caching headers, for example no-store vs no-cache | Technical Support Engineer | Akamai | technical | 2021-12 | other | same | browser | net-cdn, net-http |
| TSEC-O36 | What is the Vary header? | Technical Solutions Engineer | Akamai | technical | 2022-06 | other | [AmbitionBox, Akamai Technical Solutions Engineer](https://www.ambitionbox.com/interviews/akamai-technologies-interview-questions/technical-solutions-engineer) | browser | net-http, net-cdn |
| TSEC-O37 | Which OSI layer does ping work on? | Technical Solutions Engineer | Akamai | technical | 2022-06 | other | same | browser | net-osi, net-tools |
| TSEC-O38 | A challenge you faced in a user-facing role | Technical Solutions Engineer | Akamai | hiring manager (one-on-one) | 2022-06 | other | same | browser | beh-story |
| TSEC-O39 | Hadoop ecosystem and the architecture of its services | Technical Solutions Engineer | Google | technical | 2022-11 | other | AmbitionBox, Google TSE | browser | other:big-data |
| TSEC-O40 | Coding and fixing bugs | Technical Solutions Engineer | Google | technical | 2022-11 | other | same | browser | code-script |
| TSEC-O41 | Which signal does kill send by default? | Support Engineer | Microsoft | unknown | 2023 (approx, "3 years ago") | vendor | Prepfully, page 2 | page | linux-proc |
| TSEC-O42 | How would you search a binary tree? | Support Engineer | Microsoft | unknown | 2023 (approx) | vendor | Prepfully, page 2 | page | code-algo |
| TSEC-O43 | How can users avoid forgetting passwords in future? | Support Engineer | Microsoft | unknown | 2023 (approx) | vendor | Prepfully, page 2 | page | it-security |
| TSEC-O44 | A time you dealt with a difficult customer | Support Engineer | Microsoft | unknown | 2023 (approx) | vendor | Prepfully, page 2 | page | cust-angry, beh-story |

### 3b. Date not confirmed (Glassdoor and Blind, seen only as search summaries; not counted)

These came from the search tool's summary of Glassdoor or Blind result pages. The summaries did not tie each question to a date. Several summaries said the Microsoft reviews were "from 2025" and the Google ones mixed 2017 to 2025, but that cannot be checked per question.

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| TSEC-U01 | Does video streaming use TCP or UDP? | Support Engineer | Microsoft | technical | 2025? | glassdoor | Glassdoor Microsoft reviews (search 2) | snippet | net-tcp |
| TSEC-U02 | Is the customer always right? | Support Engineer | Microsoft | unknown | 2025? | glassdoor | same | snippet | cust-angry |
| TSEC-U03 | What do you do when there is no fix or workaround for the customer's issue? | Support Engineer | Microsoft | unknown | 2025? | glassdoor | same | snippet | cust-unknown |
| TSEC-U04 | Tell me about a time you went above and beyond | Support Engineer | Microsoft | behavioral | 2025? | glassdoor | same | snippet | beh-story |
| TSEC-U05 | Operating systems, computer networks and Active Directory, driven by your resume | Support Engineer | Microsoft | technical | 2025? | glassdoor | same | snippet | win-ad, beh-resume |
| TSEC-U06 | Troubleshooting on API, UI, network and process problems | Support Engineer | Microsoft | technical | unknown | glassdoor | same | snippet | api, ts-method |
| TSEC-U07 | How do you troubleshoot Azure WAF? | Support Engineer | Microsoft | technical | unknown | glassdoor | Glassdoor Microsoft reviews (search 4 and 9) | snippet | cloud-azure, security |
| TSEC-U08 | What is a BSOD, and how do you troubleshoot Outlook issues? | Support Engineer | Microsoft | technical | unknown | glassdoor | same | snippet | win-os, m365 |
| TSEC-U09 | DHCP, DNS and ARP | Support Engineer | Microsoft | technical | unknown | glassdoor | same | snippet | net-dhcp, net-dns |
| TSEC-U10 | A made-up case of a customer in a hard situation (customer empathy) | Support Engineer | Microsoft | behavioral | unknown | glassdoor | same | snippet | cust-roleplay |
| TSEC-U11 | Questions focused on the Windows OS stack | Support Engineer | Microsoft | technical | unknown | glassdoor | same | snippet | win-os |
| TSEC-U12 | top, latency, why is the network slow, DHCP, DNS, TCP/IP | TSE | Google | technical | unknown | glassdoor | Glassdoor Google TSE reviews (search 1) | snippet | linux-perf, net-dns, net-dhcp, net-tcp |
| TSEC-U13 | HTTP response codes | TSE | Google | technical | unknown | glassdoor | same | snippet | net-http |
| TSEC-U14 | Unix file permissions and commands | TSE | Google | technical | unknown | glassdoor | same | snippet | linux-perms, linux-cmd |
| TSEC-U15 | HTTP methods and open files, plus customer-facing questions | TSE | Google | technical | unknown | glassdoor | same | snippet | net-http, linux-internals |
| TSEC-U16 | Role play: walk a customer through a network problem | TSE | Google | technical | unknown | glassdoor | same | snippet | cust-roleplay, net-tools |
| TSEC-U17 | Write an algorithm to reverse a linked list | TSE | Google | coding | 2024? | glassdoor | same | snippet | code-algo |
| TSEC-U18 | A website returns an internal error: how do you find the root cause? | TSE | Google | technical | unknown | glassdoor | Glassdoor (search 7) | snippet | net-http, ts-method |
| TSEC-U19 | How would you troubleshoot a three-tier application? | TSE | Google | technical | unknown | glassdoor | same | snippet | ts-method, design |
| TSEC-U20 | How would you diagnose a slow laptop? | Google Cloud support | Google | technical | unknown | glassdoor | Glassdoor (search 6) | snippet | hw-pc, ts-method |
| TSEC-U21 | Which programming language do you prefer, for example Go or Java? | Google Cloud | Google | unknown | unknown | glassdoor | same | snippet | beh-resume |
| TSEC-U22 | A client cannot reach a website; DNS load balancer questions | Cloud TSE | Google | technical | unknown | glassdoor | Glassdoor (search 18) | snippet | net-dns, net-lb |
| TSEC-U23 | Kafka streaming architecture | TSE | Google | technical | unknown | glassdoor | Glassdoor (search 10) | snippet | design |
| TSEC-U24 | Parse an API access log to find the top IPs by request count | TSE | Google | coding | about 2018 to 2020 | blind | Blind TSE threads (search 17) | snippet | code-script |
| TSEC-U25 | An API stops responding: possible reasons and how you troubleshoot | TSE | Google | technical | about 2018 to 2020 | blind | same | snippet | api, ts-method |

## 4. Counts (main table, 65 rows)

### By source type
| Source type | Rows |
|---|---|
| other (AmbitionBox) | 28 |
| vendor (Prepfully) | 20 (31 percent, under the one-third cap) |
| medium | 11 |
| glassdoor | 6 |
| leetcode, blind, reddit, youtube, employer | 0 (LeetCode and the employer pages gave process facts only) |

### By employer
| Employer | Rows |
|---|---|
| Microsoft | 36 (16 without vendor rows) |
| Google | 20 (9 without the adjacent TSC role) |
| Oracle | 4 |
| Akamai | 3 |
| IBM | 2 |
| DigitalOcean, Linode, Vultr | 0 |

### By round
| Round | Rows |
|---|---|
| technical | 27 |
| unknown | 26 (mostly Prepfully, which does not give the round) |
| coding | 3 |
| phone screen | 3 |
| behavioral | 2 |
| recruiter | 2 |
| panel | 1 |
| assessment | 1 |

### By topic tag (a row can carry several tags)
| Tag | Rows |
|---|---|
| ts-method | 14 |
| db-sql | 7 |
| beh-resume | 7 |
| win-os | 5 |
| code-algo | 4 |
| product | 4 |
| cloud-azure | 3 |
| net-osi | 3 |
| code-script | 3 |
| cust-unknown | 3 |
| net-dns, net-tools, net-http, net-vpn-firewall, linux-perf, linux-cmd, db-trouble, cust-priority, m365, beh-story, other:backup | 2 each |
| net-dhcp, net-tcp, net-tls, net-wifi, net-lb, net-routing-nat, auth, hw-pc, linux-proc, win-ad, api, design, ai, beh-why, other:macos, other:customer-handling, other:big-data, other:programming-basics, other:storage, other:communication | 1 each |

### By topic family
| Family | Rows |
|---|---|
| Troubleshooting method (ts-method) | 14 |
| Networking (any net- tag) | 12 |
| Behavior (any beh- tag) | 10 |
| Windows and end-user IT (win-, m365, hw-pc) | 9 |
| SQL and databases (db-) | 9 |
| Coding (code-) | 7 |
| Cloud services (cloud-azure, OCI product) | 7 |
| Customer craft (cust-, customer handling) | 6 |
| Linux | 5 |

### Inferences
- Networking would rank even higher if the undated rows counted: 8 of the 25 rows in table 3b carry a networking tag, and 14 of the 44 older rows do.
- Microsoft rows lean on Windows, Active Directory, Exchange and Azure IaaS, which fits product-aligned CSS teams. Google rows lean on Linux, networking and coding or debugging.

## 5. Depth notes (follow-up chains), 8 most frequent tags

The eight are ts-method, networking (the net- tags taken together, since each single tag is small), db-sql, beh-resume, win-os, code-algo, product (OCI and Oracle), and cloud-azure. Older reports are used where they show the chain better, and they are marked as older.

1. **ts-method (troubleshooting method).**
   - Google TSE, 2020 (TSEC-O01, O02): "slow internet on our app" first asks what you would ask the customer (region, speed test, traceroute). Then the region-only follow-up. The candidate walked the layers: application (compression, caching), load balancer or CDN logs, database (replication, cache), server, network from several regions. Depth: architecture-wide, not one tool.
   - Google, 2021 (TSEC-O10): "server unreachable". A reply in the thread says that the interviewers ask about each answer "until you run out of answers", to check how well you know the topic. (Checked 2026-12-23: the words "what else" are not in the thread.)
   - Google Cloud, 2026-03 (TSEC-37): latency for users in one city is the same pattern, scoped by place. Expect follow-ups on DNS resolution, routing, CDN or load balancer, and how to prove where the time goes. The chain itself is not in the snippet.
   - Microsoft (TSEC-21, 24, 28, 30): the follow-ups are about what to do with little information: an unknown product, an intermittent fault, no logs (TSEC-O19).

2. **Networking (net- tags).**
   - Microsoft TSE, 2024-08 (TSEC-02, 03): a networking scenario first, then general networking topic questions. Depth is not stated.
   - Microsoft TSE, 2024 (TSEC-04, 05): DNS, DHCP, TCP and SSL at the basic level.
   - Akamai, 2021 (TSEC-O34, O35): the URL chain went DNS (with the recursive query explained), then TCP, SSL, HTTP, then caching headers (no-store vs no-cache) and the Vary header (TSEC-O36). Depth: header level, because Akamai is a CDN.
   - Microsoft Support Engineer, 2022 (TSEC-O21, O23): "how is the IP found when you browse", then the TCP handshake, inside an App Service chain.
   - Oracle OCI, 2026 (TSEC-59): two instances in one VCN cannot talk. Natural follow-ups are security lists or network security groups, route tables, and the OS firewall, but the report gives no follow-ups.

3. **db-sql.**
   - Google TSC, 2025-03 (TSEC-46 to 48, 54): join types, then write queries, then the interviewer asked for a better version (nested subquery rewritten with CASE), then window functions, then DENSE_RANK vs RANK in round 2. Depth: medium to hard queries in a 15-minute screen.
   - Google Cloud, 2026-03 (TSEC-39): SQL coding in the coding round.

4. **beh-resume.**
   - Microsoft AI and ML Support, 2024-01 (TSEC-16): self-introduction, then a resume walkthrough, then technical questions drawn from it. A Glassdoor snippet (TSEC-U05) also says technical rounds followed what was on the resume, with many follow-up questions.
   - Microsoft TSE (TSEC-10): "your day-to-day activities" opened the technical round. In an older report (TSEC-O30) the same opener led straight into "how do you troubleshoot login issues", then how authentication works and DC discovery (TSEC-O31). So the resume question is a door into a technical chain.

5. **win-os.**
   - Microsoft (TSEC-22, 28, 32): crash on launch, then software conflicts, then BSOD analysis with Event Viewer and dump files. TSEC-29 asks how Windows and Linux differ in managing processes.
   - The older .NET chain (TSEC-O14 to O16) went from program vs process to the CLR, garbage collection generations and the large object heap, then IIS ports and application pools. Depth: internals, for a developer-facing support team.

6. **code-algo.**
   - Google TSE (TSEC-42, 43): an online test with coding, DSA, networking and web topics, then a coding test at LeetCode basics with time complexity.
   - Google TSC (TSEC-50, 51): two easy to medium array and string problems.
   - The 2026-04 L4 TSE loop (process facts) pairs coding with "system design (Linux)". Older Blind reports describe the TSE coding bar as easier than for software engineers.

7. **product (Oracle).**
   - OCI (TSEC-58, 59): two scenario questions, an app on a Linux VM not responding and instances in one VCN not talking. Both are support tickets in disguise: the expected answer moves from the customer's symptoms to OCI networking (VCN, subnets, security lists) and the Linux guest. No follow-ups were reported.

8. **cloud-azure.**
   - Microsoft TSE, 2024 (TSEC-01, 06, 07): managed identity, how to deploy a VM, and a cannot-RDP scenario.
   - Older Support Engineer report (TSEC-O22): a long App Service chain: what App Service is, custom domains, SSL setup, App Service plans, resource groups, scaling, and the networking features. Depth: one service at a time, about six questions deep.

## 6. Process facts (rounds, length, format)

### Microsoft
- Employer page, "Interview tips for all roles" (last modified 2026-09-10): the next steps vary by role. Candidates may meet teammates and cross-functional colleagues, and some roles include coding, a portfolio review or work samples. The recruiter explains format and timeline. Answers should use the STAR(R) model (Situation, Task, Action, Result, Reflection). The page lists the culture traits the process looks for: growth mindset, diverse and inclusive, One Microsoft, customer obsession, values. Candidates may be asked how they would approach a role-related scenario. Microsoft asks candidates to ask clarifying questions, state assumptions and talk through their approach, and says it does not expect candidates to know everything. Interviews can run on Microsoft Teams. [Microsoft Careers, interview tips](https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips.html)
- Employer page, "Technical interviews" (last modified 2026-09-10): technical interviews test problem solving, technical principles, and how you would handle role scenarios. The page speaks of a "short 45-minute interview round". Coding is done in a third-party tool that runs code, with no pseudocode. For networking it lists the layered model, HTTP, TLS, TCP, IP, and routing protocols such as BGP and IS-IS. This page is for all technical roles, not support only. [Microsoft Careers, technical interviewing](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html)
- Glassdoor snippet, 2025: a 50-minute screen on soft skills, spoken English and troubleshooting, then a manager interview. (Search 2.)
- Glassdoor snippet, 2024-01, AI and ML Support Engineer, Sydney: one round with two technical interviewers and one HR interviewer. Another 2024-01 Cloud Support Engineer report: about two weeks, offer. (Search 4.)
- Glassdoor snippet (date unknown): Microsoft Technical Support Engineer page with 148 ratings, average difficulty 3 out of 5. (Search 4.)
- Prepfully (vendor, updated 2024-08-10): a recruiter phone screen, then an onsite of three rounds: technical, problem solving (hypothetical scenarios), and behavioral. Several weeks in total. [Prepfully guide](https://prepfully.com/interview-guides/microsoft-support-engineer.md)
- AmbitionBox, Microsoft Support Engineer page (updated 2026-09-18): 9 experiences; difficulty Moderate 33 percent, Hard 67 percent; duration under 2 weeks 33 percent, 2 to 4 weeks 50 percent, 4 to 6 weeks 17 percent. Reports from 2021 and 2022 describe 5 to 7 rounds in India: two or three technical rounds, a behavioral round, a separate communication (English) round, a director round, and HR. [AmbitionBox](https://www.ambitionbox.com/interviews/microsoft-corporation-interview-questions/support-engineer)

### Google
- Google's own "How we hire" pages could not be read (see part 1). No employer process facts for Google.
- LeetCode, 2026-04-29, L4 Technical Solutions Engineer: the recruiter described two qualification rounds. Round 1 is coding plus system design (Linux); round 2 is networking plus troubleshooting. The onsite was not confirmed yet. [LeetCode post](https://leetcode.com/discuss/post/8115079/google-l4-technical-solution-engineer-in-fq4x/)
- Glassdoor snippet, 2026-03, Google Cloud, Bengaluru: usually a network troubleshooting round, then a coding and debugging round, then a third round the reviewer called the "noogler" round (probably Googleyness; not confirmed). (Searches 3 and 18.)
- Glassdoor aggregates (snippets, which disagree with each other): one TSE page with 38 interviews gives stages as phone interview 41 percent, one-on-one 20 percent, presentation 17 percent; difficulty 3.3 out of 5; 53 percent positive; average 42 or 47 days to hire (two summaries differ). Another TSE page, updated 2026-03, gives 60 ratings, difficulty 3 out of 5, 100 percent positive. The Cloud TSE page has only 2 reviews and 90 days to hire. (Searches 5, 10, 25.)
- Medium, 2025-03, Technical Solutions Consultant (university graduate, adjacent role): a 15-minute SQL screen, two 1-hour technical rounds, then a hiring manager round that assesses Googleyness, leadership and general cognitive ability. 20 days from application to decision.
- Google blog, 2021-06 (older): the TSE job is described as troubleshooting at scale for Google Cloud customers. It advises learning operating systems, web technologies and networking in depth rather than memorizing definitions. [Google blog](https://blog.google/inside-google/life-at-google/many-hats-technical-solutions-engineer/)
- Blind, 2018 to 2022 (older): four interviews (coding, web development, databases, troubleshooting); a phone screen with troubleshooting and a coding challenge, then a 1-hour video interview; a logic-based code debugging round. A related Customer Solutions Engineer report (2022-09) gave three rounds: coding, web technologies with SQL, and stakeholder management.

### Oracle, IBM, Akamai
- Oracle OCI Technical Support Engineer, AmbitionBox, posted 2026-02: process under 2 weeks, moderate difficulty, selected.
- IBM Cloud Support Engineer, AmbitionBox, interview 2024-02: one HR round only, then no response.
- Akamai, AmbitionBox, 2021 and 2022 (older): three rounds, technical, technical, one-on-one. Candidates advise knowing HTTP, DNS, SSL, caching headers and streaming protocols well.

### Gaps
- No Google employer process facts (pages blocked).
- No questions dated 2024 to 2026 for DigitalOcean, Akamai/Linode cloud support, or Vultr, and only topic-level ones for IBM Cloud. The search budget ran out before targeted searches. These need a follow-up session.
- No YouTube debriefs and no Reddit threads were read.
- Glassdoor dates are mostly unverified. A follow-up with page access (owner signed in, reading their own browser) would move many rows from table 3b into the main table.

## 7. Sources

| Source | Type | Date of content | Used for |
|---|---|---|---|
| [AmbitionBox, Microsoft Technical Support Engineer](https://www.ambitionbox.com/interviews/microsoft-corporation-interview-questions/technical-support-engineer) | other | posts 2024-04 to 2024-11 | TSEC-01 to 13 |
| [AmbitionBox, Microsoft Support Engineer](https://www.ambitionbox.com/interviews/microsoft-corporation-interview-questions/support-engineer) | other | posts 2022 to 2024; page updated 2026-09-18 | TSEC-14, 15; older O27 to O32; process |
| [AmbitionBox, Google Technical Solutions Engineer](https://www.ambitionbox.com/interviews/google-interview-questions/technical-solutions-engineer) | other | posts 2022-11, 2024-10 | TSEC-42, 43; O39, O40 |
| [AmbitionBox, Google Technical Support Engineer](https://www.ambitionbox.com/interviews/google-interview-questions/technical-support-engineer) | other | post 2026-10 | TSEC-44, 45 |
| [AmbitionBox, Oracle Cloud Support Engineer](https://www.ambitionbox.com/interviews/oracle-interview-questions/cloud-support-engineer) | other | post 2024-07 | TSEC-57 |
| [AmbitionBox, Oracle Technical Support Engineer](https://www.ambitionbox.com/interviews/oracle-interview-questions/technical-support-engineer) | other | posts 2024-02, 2026-02 | TSEC-58 to 60 |
| [AmbitionBox, IBM Cloud Support Engineer](https://www.ambitionbox.com/interviews/ibm-interview-questions/cloud-support-engineer) | other | post 2024-03 | TSEC-61, 62 |
| [AmbitionBox, Akamai Technical Support Engineer](https://www.ambitionbox.com/interviews/akamai-technologies-interview-questions/technical-support-engineer) | other | posts 2021-12, 2025-11 | TSEC-63 to 65; O33 to O35 |
| [AmbitionBox, Akamai Technical Solutions Engineer](https://www.ambitionbox.com/interviews/akamai-technologies-interview-questions/technical-solutions-engineer) | other | post 2022-06 | O36 to O38 |
| [Prepfully, Microsoft Support Engineer questions](https://prepfully.com/interview-questions/microsoft/support-engineer) and [page 2](https://prepfully.com/interview-questions/microsoft/support-engineer?page=2) | vendor | relative dates, read 2026-12-23 | TSEC-17 to 32; O41 to O44 |
| [Prepfully, Microsoft Technical Support Engineer questions](https://prepfully.com/interview-questions/microsoft/technical-support-engineer) | vendor | same list as above | confirms the list |
| [Prepfully, Microsoft Support Engineer guide](https://prepfully.com/interview-guides/microsoft-support-engineer.md) | vendor | updated 2024-08-10 | TSEC-33 to 36; process |
| [Medium, Google TSC interview experience](https://medium.com/@bhargavikhadap/google-technical-solutions-consultant-role-interview-experience-af1ca38b6ade) | medium | 2025-03-04 | TSEC-46 to 56; process |
| [Glassdoor, Google Cloud review RVW97209663](https://www.glassdoor.co.uk/Interview/Google-Cloud-Interview-E3162960-RVW97209663.htm) | glassdoor | 2026-03 (per snippet) | TSEC-37 to 40; process |
| [Glassdoor, Microsoft TSE questions page 9](https://static.glassdoor.com.ar/Interview/Microsoft-Technical-Support-Engineer-Interview-Questions-EI_IE1651.0,9_KO10,36_IP9.htm) | glassdoor | 2024-01 (per snippet) | TSEC-16; process |
| [Glassdoor, Google TSE questions](https://www.glassdoor.com/Interview/Google-Technical-Solutions-Engineer-Interview-Questions-EI_IE9079.0,6_KO7,35.htm) and [Google Cloud TSE questions](https://www.glassdoor.com/Interview/Google-Cloud-Technical-Solutions-Engineer-Interview-Questions-EI_IE9079.0,6_KO7,41.htm) | glassdoor | mixed, page updated 2026-03 per snippet | TSEC-41; table 3b; process aggregates |
| [Glassdoor, Microsoft TSE questions](https://www.glassdoor.sg/Interview/Microsoft-Technical-Support-Engineer-Interview-Questions-EI_IE1651.0,9_KO10,36.htm) and the Microsoft review pages returned by searches 2, 4 and 9 | glassdoor | mixed | table 3b |
| [LeetCode, Google L4 TSE interview structure](https://leetcode.com/discuss/post/8115079/google-l4-technical-solution-engineer-in-fq4x/) | leetcode | 2026-04-29 | process |
| [LeetCode, Google TSE phone screen](https://leetcode.com/discuss/post/734780/google-tse-phone-screen-by-anonymous_use-463m/) | leetcode | 2020-07-13 | O01 to O09 |
| [Blind, cloud TSE troubleshooting questions](https://www.teamblind.com/post/cloud-tse-troubleshooting-questions-vjvmnqsj) | blind | 2021-03 | O10 |
| [Blind, Google Cloud TSE interview](https://www.teamblind.com/post/google-cloud-technical-solutions-engineer-interview-anyone-gone-through-it-hxbevgri) | blind | 2020-01 | O11, O12 |
| [Blind, guidance for Google TSE interview](https://www.teamblind.com/post/need-guidance-for-google-tse-interview-uznoabw6) | blind | 2021-11 | O13 |
| [Blind, Google TSE or CSE engineers](https://www.teamblind.com/post/any-google-technical-solutions-or-customer-solutions-engineers-here-ocnhapkk) | blind | 2022-09 | process (CSE rounds) |
| [Blind, TSE Google interview](https://www.teamblind.com/post/TSE-Google-Interview-RAm256wP), [video interview](https://www.teamblind.com/post/Google-Technical-Solutions-Engineer---Video-Interview-QJjEOmtX), [TSE thread](https://www.teamblind.com/post/Google-technical-solutions-engineer-1EYkziU0), [TSE thread 2](https://www.teamblind.com/post/google-technical-solutions-engineer-e3r0euwp) | blind | 2018-06 to 2019-10 | process only (coding round, recruiter screen, 1-hour video interview) |
| [GeeksforGeeks, Microsoft Support Engineer interview experience](https://www.geeksforgeeks.org/interview-experiences/microsoft-interview-experience-for-support-engineer-2/) | other | updated 2022-07-20 | O14 to O26 |
| [Microsoft Careers, interview tips](https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips.html) | employer | modified 2026-09-10 | process |
| [Microsoft Careers, technical interviewing](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html) | employer | modified 2026-09-10 | process |
| [Google blog, the many hats of a TSE](https://blog.google/inside-google/life-at-google/many-hats-technical-solutions-engineer/) | employer | 2021-06-17 | process (role description) |
| [Google Careers, How we hire](https://www.google.com/about/careers/applications/how-we-hire/) | employer | not readable | blocked |

# Site reliability engineer question bank (SRE, production engineer, reliability engineer), 2024 to 2026

Written 2026-12-23 for `research/44-question-bank-support-infra-2026-12-23.md`. Method, tags and table format: `00-method.md` in this folder. Every question is a paraphrase. No leaked online test items, no names of recruiters, interviewers or posters. Amazon and AWS are left out on purpose.

## 1. Scope, searches, and what was blocked

Roles: site reliability engineer (SRE), production engineer (PE, Meta and Cisco ThousandEyes), network production engineer, reliability or infrastructure roles titled SRE at software, finance and infrastructure firms. Dates: reports written or interviews held 2024-01 to 2026-12.

Web searches run (WebSearch, standard mode):
- Google SRE interview experience 2025
- Meta production engineer interview experience 2025
- site reliability engineer interview questions glassdoor 2025 Linux troubleshooting
- leetcode discuss Meta production engineer interview 2025 Linux troubleshooting round
- "production engineer" Meta interview experience medium 2025 systems round
- Google SRE NALSD interview experience blog 2024
- leetcode.com discuss "production engineer" interview experience 2024 (leetcode.com only)
- leetcode discuss SRE interview experience LinkedIn Uber Microsoft site reliability (leetcode.com only)
- site reliability engineer interview experience 2025 Datadog OR Cloudflare OR Stripe
- metacareers production engineer interview prep systems interview what to expect
- sre.google careers interview process SRE hiring NALSD troubleshooting
- reddit r/sre interview questions asked 2025 "TIME_WAIT" OR "load average" OR "OOM"
- "Production Engineering" Meta interview prep guide (metacareers.com only)
- Microsoft SRE interview experience 2025 questions asked
- LinkedIn SRE interview experience 2024 2025 troubleshooting round
- medium "SRE interview experience" 2025
- Capital One site reliability engineer power day interview questions
- Uber SRE interview experience questions Linux networking
- reliabilitywhisperer substack interview experience 2025 SRE (that site only)
- teamblind SRE interview questions asked Linux troubleshooting 2025 production engineer (teamblind.com only)

What was blocked or cut short:
- **Web search budget ran out** after about 20 searches (a shared limit across all agents in this run). Planned searches for JPMorgan, Cloudflare, LinkedIn 2025, Akamai, Verisign, Netflix SRE, Uber 2025 and Microsoft SRE detail were not run. These employers are thin or missing below for that reason, not because they do not interview this way.
- **Glassdoor**: WebFetch got HTTP 403; the built-in browser showed a sign-in wall on the Google SRE questions page. Tab closed. Glassdoor appears only through search-result summaries ("snippet"), and those rarely tie a question to a date, so most Glassdoor items went to the older or undated table.
- **Reddit**: the built-in browser refused the site. No Reddit thread was read.
- **1point3acres**: the Meta PE Linux troubleshooting thread (2025) shows details only after sign-in. Not used beyond its title.
- **Medium**: WebFetch got 403. The browser read one post (Netflix, low confidence). A 2024 Google DevOps post had been deleted by its author (HTTP 410).
- **Substack** (The Reliability Whisperer): free previews read; paid parts not read.
- **Blind**: four posts read in the browser; later posts rendered without text and were skipped.
- **A 2024 Google SRE blog** (a candidate's personal blog, no link: the address names a private person) now returns 404; one fact from its search summary is kept, marked snippet.

## 2. Main question table, 2024 to 2026 (counts toward the target)

Source keys link to section 7. "Read how": page = WebFetch of the full page, browser = read with the built-in browser, snippet = search-result summary only.

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| SRE-01 | Merge two sorted lists into one sorted list; explain complexity and trade-offs between approaches. | SRE, mid-level | Google | phone screen | 2026-05 | leetcode | [LC-G1](https://leetcode.com/discuss/post/8301757/) | browser | code-algo |
| SRE-02 | In a directed acyclic graph, find a node that two start nodes both reach in the same number of hops. | SRE, mid-level | Google | coding | 2026-05 | leetcode | [LC-G1](https://leetcode.com/discuss/post/8301757/) | browser | code-algo |
| SRE-03 | Decide whether a string fits a pattern where ? matches any single character. | SRE, mid-level | Google | coding | 2026-05 | leetcode | [LC-G1](https://leetcode.com/discuss/post/8301757/) | browser | code-algo |
| SRE-04 | Follow-up: generate every string the pattern can produce, with time and space complexity. | SRE, mid-level | Google | coding | 2026-05 | leetcode | [LC-G1](https://leetcode.com/discuss/post/8301757/) | browser | code-algo |
| SRE-05 | Follow-up: what happens with 50 or more wildcards? Discuss the combinatorial explosion. | SRE, mid-level | Google | coding | 2026-05 | leetcode | [LC-G1](https://leetcode.com/discuss/post/8301757/) | browser | code-algo, scale |
| SRE-06 | Follow-up: can the generation be parallelized across machines to cope with the explosion at scale? | SRE, mid-level | Google | coding | 2026-05 | leetcode | [LC-G1](https://leetcode.com/discuss/post/8301757/) | browser | scale, design |
| SRE-07 | Googleyness and Leadership: about 10 questions on conflict, ownership, ambiguity, hard decisions, cross-team work. | SRE, mid-level | Google | behavioral | 2026-05 | leetcode | [LC-G1](https://leetcode.com/discuss/post/8301757/) | browser | beh-story |
| SRE-08 | Walk through your current role and duties, and say why you want Google SRE. | SRE, systems track, L4 | Google | recruiter | 2025-12 | vendor | [ACED-G1](https://www.aced.io/experiences/google-site-reliability-engineer-interview-3f10d4) | browser | beh-resume, beh-why |
| SRE-09 | Software engineering or systems engineering SRE track? Linux or networking for the domain round? | SRE, systems track, L4 | Google | recruiter | 2025-12 | vendor | [ACED-G1](https://www.aced.io/experiences/google-site-reliability-engineer-interview-3f10d4) | browser | other:track-choice |
| SRE-10 | You type a URL in a browser: drive the full path from DNS and system calls to interrupts and sockets. | SRE, systems track, L4 | Google | technical | 2025-12 | vendor | [ACED-G1](https://www.aced.io/experiences/google-site-reliability-engineer-interview-3f10d4) | browser | net-url, net-dns, linux-internals |
| SRE-11 | What are you most proud of in your career? Walk me through your last year of work. | SRE | Google | recruiter | 2026-04 | vendor | [ACED-G2](https://www.aced.io/experiences/google-site-reliability-engineer-interview-1cd797) | browser | beh-story, beh-resume |
| SRE-12 | Find the duplicate entries in a file. | SRE | Google | phone screen | 2026-11 | vendor | [PF-G](https://prepfully.com/interview-guides/google-site-reliability-engineer.md) | page | code-script |
| SRE-13 | Parse an input file and return a computed value; then handle empty files, huge inputs and lines that fail to parse. | SRE | Google | phone screen | 2026-11 | vendor | [PF-G](https://prepfully.com/interview-guides/google-site-reliability-engineer.md) | page | code-script |
| SRE-14 | How do interrupts and signal handlers work, and what does a signal mask do? | SRE | Google | technical | 2026-11 | vendor | [PF-G](https://prepfully.com/interview-guides/google-site-reliability-engineer.md) | page | linux-proc, linux-internals |
| SRE-15 | Hard link versus soft link, and what an inode holds. | SRE | Google | technical | 2026-11 | vendor | [PF-G](https://prepfully.com/interview-guides/google-site-reliability-engineer.md) | page | linux-disk, linux-internals |
| SRE-16 | What does the system load figure actually measure? | SRE | Google | technical | 2026-11 | vendor | [PF-G](https://prepfully.com/interview-guides/google-site-reliability-engineer.md) | page | linux-perf |
| SRE-17 | How do you find and clean up zombie processes? | SRE | Google | technical | 2026-11 | vendor | [PF-G](https://prepfully.com/interview-guides/google-site-reliability-engineer.md) | page | linux-proc |
| SRE-18 | What happens to a tmux session when the SSH connection drops? | SRE | Google | technical | 2026-11 | vendor | [PF-G](https://prepfully.com/interview-guides/google-site-reliability-engineer.md) | page | linux-proc, linux-ssh |
| SRE-19 | Errors started after a recent deployment: find the root cause, then give short-term and long-term fixes. | SRE | Google | technical | 2026-11 | vendor | [PF-G](https://prepfully.com/interview-guides/google-site-reliability-engineer.md) | page | ts-method, incident, cicd |
| SRE-20 | A cron job failed but its log shows no error. Investigate. | SRE | Google | technical | 2026-11 | vendor | [PF-G](https://prepfully.com/interview-guides/google-site-reliability-engineer.md) | page | ts-method, linux-logs |
| SRE-21 | The disk shows 100% used but du totals do not add up. Why, and what next? | SRE | Google | technical | 2026-11 | vendor | [PF-G](https://prepfully.com/interview-guides/google-site-reliability-engineer.md) | page | linux-disk |
| SRE-22 | A process is stuck in D state. What does that mean and what do you check? | SRE | Google | technical | 2026-11 | vendor | [PF-G](https://prepfully.com/interview-guides/google-site-reliability-engineer.md) | page | linux-proc, linux-perf |
| SRE-23 | A pod restarts every few minutes with exit code 137. Troubleshoot it. | SRE | Google | technical | 2026-11 | vendor | [PF-G](https://prepfully.com/interview-guides/google-site-reliability-engineer.md) | page | k8s, linux-perf |
| SRE-24 | NALSD: design real-time sentiment analysis over social media (other reported prompts: ad bidding, a multiplayer game). | SRE | Google | technical | 2026-11 | vendor | [PF-G](https://prepfully.com/interview-guides/google-site-reliability-engineer.md) | page | design, scale |
| SRE-25 | Read a dinosaur data CSV file, process it, and print specific results. | Production Engineer, E4 | Meta | phone screen | 2025-03 | blog | [RW-META](https://reliabilitywhisperer.substack.com/p/2025meta-e4-production-engineer-interview) | page | code-script |
| SRE-26 | Goat Latin: rewrite each word of a sentence by simple rules (LeetCode easy). | Production Engineer, E4 | Meta | phone screen | 2025-03 | blog | [RW-META](https://reliabilitywhisperer.substack.com/p/2025meta-e4-production-engineer-interview) | page | code-algo |
| SRE-27 | A small website is down; find out why while the interviewer changes the details. The cause was a full disk. | Production Engineer, E4 | Meta | phone screen | 2025-03 | blog | [RW-META](https://reliabilitywhisperer.substack.com/p/2025meta-e4-production-engineer-interview) | page | ts-method, linux-disk |
| SRE-28 | Onsite file parsing problem with many follow-ups that optimize and extend the solution. | Production Engineer, E4 | Meta | coding | 2025-03 | blog | [RW-META](https://reliabilitywhisperer.substack.com/p/2025meta-e4-production-engineer-interview) | page | code-script |
| SRE-29 | Linux round: memory management, processes, file systems, security basics, basic networking. | Production Engineer, E4 | Meta | technical | 2025-03 | blog | [RW-META](https://reliabilitywhisperer.substack.com/p/2025meta-e4-production-engineer-interview) | page | linux-internals, linux-proc, linux-perms |
| SRE-30 | Behavioral: collaboration, conflict resolution and technical leadership in past work. | Production Engineer, E4 | Meta | behavioral | 2025-03 | blog | [RW-META](https://reliabilitywhisperer.substack.com/p/2025meta-e4-production-engineer-interview) | page | beh-story |
| SRE-31 | A hard variant of a Battleship board problem (grid search, BFS or DFS). | Production Engineer | Meta | phone screen | 2025-09 | leetcode | [LC-M1](https://leetcode.com/discuss/post/7214157) | browser | code-algo |
| SRE-32 | Read several files and print the words they share, with the files each word appears in. | Production Engineer | Meta | phone screen | 2025-09 | leetcode | [LC-M1](https://leetcode.com/discuss/post/7214157) | browser | code-script |
| SRE-33 | A site goes down often. CPU, disk and I/O metrics are already given. What else do you collect from the system? | Production Engineer | Meta | phone screen | 2025-09 | leetcode | [LC-M1](https://leetcode.com/discuss/post/7214157) | browser | ts-method, obs, linux-perf |
| SRE-34 | A version of Robot Room Cleaner with relaxed constraints. | Production Engineer, E5 | Meta | phone screen | 2025-05 | leetcode | [LC-M2](https://leetcode.com/discuss/post/6763822/) | browser | code-algo |
| SRE-35 | Valid Palindrome. | Production Engineer, E5 | Meta | coding | 2025-05 | leetcode | [LC-M2](https://leetcode.com/discuss/post/6763822/) | browser | code-algo |
| SRE-36 | Read two CSV files, calculate, and print a combined result (the dinosaur style task). | Production Engineer, E5 | Meta | coding | 2025-05 | leetcode | [LC-M2](https://leetcode.com/discuss/post/6763822/) | browser | code-script |
| SRE-37 | Design a CI/CD pipeline that upgrades the kernel on thousands of machines across several data centers. | Production Engineer, E5 | Meta | technical | 2025-05 | leetcode | [LC-M2](https://leetcode.com/discuss/post/6763822/) | browser | design, cicd, linux-boot |
| SRE-38 | Tell me about convincing someone to change their mind, then finding out you were wrong. | Production Engineer, E5 | Meta | behavioral | 2025-05 | leetcode | [LC-M2](https://leetcode.com/discuss/post/6763822/) | browser | beh-story |
| SRE-39 | OS round: memory management, process and thread management, the VFS; second half is troubleshooting. | Production Engineer, E5 | Meta | technical | 2025-05 | leetcode | [LC-M2](https://leetcode.com/discuss/post/6763822/) | browser | linux-internals, linux-proc, ts-method |
| SRE-40 | Print the N most frequent words in a text file, taking the file name and N as arguments. | Production Engineer intern | Meta | coding | 2024-12 | leetcode | [LC-M3](https://leetcode.com/discuss/post/6380204/meta-production-engineer-intern-london-d-irhs/) | browser | code-script |
| SRE-41 | Follow-up: missing file, error handling, fewer unique words than N; sorting versus a heap. | Production Engineer intern | Meta | coding | 2024-12 | leetcode | [LC-M3](https://leetcode.com/discuss/post/6380204/meta-production-engineer-intern-london-d-irhs/) | browser | code-script |
| SRE-42 | Count friend requests in a group under age rules (a variant of Friends of Appropriate Ages). | Production Engineer intern | Meta | coding | 2024-12 | leetcode | [LC-M3](https://leetcode.com/discuss/post/6380204/meta-production-engineer-intern-london-d-irhs/) | browser | code-algo |
| SRE-43 | Systems round drifted into system design down to a database schema; socket calls such as listen came up. | Production Engineer intern | Meta | technical | 2025-01 | leetcode | [LC-M3](https://leetcode.com/discuss/post/6380204/meta-production-engineer-intern-london-d-irhs/) | browser | design, linux-internals, net-tcp |
| SRE-44 | Two routers are connected to one switch. How do they talk to each other? | Network Production Engineer, new grad | Meta | technical | 2025-03 | leetcode | [LC-M4](https://leetcode.com/discuss/post/6583407/meta-network-production-engineer-new-gra-6v64/) | browser | net-ip-subnet, net-routing-nat |
| SRE-45 | Follow-up: how does ARP work, in depth? | Network Production Engineer, new grad | Meta | technical | 2025-03 | leetcode | [LC-M4](https://leetcode.com/discuss/post/6583407/meta-network-production-engineer-new-gra-6v64/) | browser | net-ip-subnet, net-osi |
| SRE-46 | Follow-up: how does a ping travel there and back? | Network Production Engineer, new grad | Meta | technical | 2025-03 | leetcode | [LC-M4](https://leetcode.com/discuss/post/6583407/meta-network-production-engineer-new-gra-6v64/) | browser | net-tools, net-ip-subnet |
| SRE-47 | Follow-up: how would you design the same setup with IPv6? | Network Production Engineer, new grad | Meta | technical | 2025-03 | leetcode | [LC-M4](https://leetcode.com/discuss/post/6583407/meta-network-production-engineer-new-gra-6v64/) | browser | net-ip-subnet |
| SRE-48 | A server is not working. After your checks, the cause is in TCP. How do you fix it? | Network Production Engineer, new grad | Meta | technical | 2025-03 | leetcode | [LC-M4](https://leetcode.com/discuss/post/6583407/meta-network-production-engineer-new-gra-6v64/) | browser | ts-method, net-tcp |
| SRE-49 | How does a switch deal with poor packet quality? The expected answer was a named protocol. | Network Production Engineer, new grad | Meta | technical | 2025-03 | leetcode | [LC-M4](https://leetcode.com/discuss/post/6583407/meta-network-production-engineer-new-gra-6v64/) | browser | net-osi |
| SRE-50 | A function returns stories with popularity scores, some repeated; return the top 5 above a cutoff. | Production Engineer | Meta | phone screen | 2026-12 | vendor | [PF-M](https://prepfully.com/interview-guides/meta-production-engineer.md) | page | code-script |
| SRE-51 | What happens from power-on of a Linux machine until the login prompt? | Production Engineer | Meta | phone screen | 2026-12 | vendor | [PF-M](https://prepfully.com/interview-guides/meta-production-engineer.md) | page | linux-boot |
| SRE-52 | In /tmp, you create a file and run it, and get Permission denied. Why? Then: how do Linux permissions work? | Production Engineer | Meta | phone screen | 2026-12 | vendor | [PF-M](https://prepfully.com/interview-guides/meta-production-engineer.md) | page | linux-perms, linux-disk |
| SRE-53 | A program hangs in your shell: stop it; what kill -9 means; other signals; shield a process without changing its code. | Production Engineer | Meta | phone screen | 2026-12 | vendor | [PF-M](https://prepfully.com/interview-guides/meta-production-engineer.md) | page | linux-proc |
| SRE-54 | Design a distributed message broker. | Production Engineer | Meta | technical | 2026-12 | vendor | [PF-M](https://prepfully.com/interview-guides/meta-production-engineer.md) | page | design |
| SRE-55 | LeetCode easy two-pointer problem inside the hiring manager screen. | SRE, ICT3 to ICT4 | Apple | hiring manager | 2024-04 | blind | [BL-APL](https://www.teamblind.com/post/apple-sre-interview-experience-offer-uwt0l2vp) | browser | code-algo |
| SRE-56 | How does ls -l work at a low level? | SRE, ICT3 to ICT4 | Apple | hiring manager | 2024-04 | blind | [BL-APL](https://www.teamblind.com/post/apple-sre-interview-experience-offer-uwt0l2vp) | browser | linux-internals, linux-disk |
| SRE-57 | File descriptors and inodes. | SRE, ICT3 to ICT4 | Apple | hiring manager | 2024-04 | blind | [BL-APL](https://www.teamblind.com/post/apple-sre-interview-experience-offer-uwt0l2vp) | browser | linux-internals, linux-disk |
| SRE-58 | System calls: fork, the exec family, opendir and stat. | SRE, ICT3 to ICT4 | Apple | hiring manager | 2024-04 | blind | [BL-APL](https://www.teamblind.com/post/apple-sre-interview-experience-offer-uwt0l2vp) | browser | linux-internals, linux-proc |
| SRE-59 | Inter-process communication, virtual address space and memory isolation. | SRE, ICT3 to ICT4 | Apple | hiring manager | 2024-04 | blind | [BL-APL](https://www.teamblind.com/post/apple-sre-interview-experience-offer-uwt0l2vp) | browser | linux-internals |
| SRE-60 | SSH does not work but you have console access. Troubleshoot, choosing each next step yourself. | SRE, ICT3 to ICT4 | Apple | technical | 2024-04 | blind | [BL-APL](https://www.teamblind.com/post/apple-sre-interview-experience-offer-uwt0l2vp) | browser | linux-ssh, ts-method |
| SRE-61 | Follow-up: dig into /proc, memory management, and how the shell interprets a command. | SRE, ICT3 to ICT4 | Apple | technical | 2024-04 | blind | [BL-APL](https://www.teamblind.com/post/apple-sre-interview-experience-offer-uwt0l2vp) | browser | linux-internals, linux-perf |
| SRE-62 | Deep dive on TCP, TLS, HTTP and DNS: the path of a request to icloud.com. | SRE, ICT3 to ICT4 | Apple | technical | 2024-04 | blind | [BL-APL](https://www.teamblind.com/post/apple-sre-interview-experience-offer-uwt0l2vp) | browser | net-url, net-tcp, net-tls, net-dns |
| SRE-63 | Coding: a LeetCode easy plus a medium BFS or DFS problem. | SRE, ICT3 to ICT4 | Apple | coding | 2024-04 | blind | [BL-APL](https://www.teamblind.com/post/apple-sre-interview-experience-offer-uwt0l2vp) | browser | code-algo |
| SRE-64 | Design a GitHub clone, with focus on load balancing and observability. | SRE, ICT3 to ICT4 | Apple | technical | 2024-04 | blind | [BL-APL](https://www.teamblind.com/post/apple-sre-interview-experience-offer-uwt0l2vp) | browser | design, net-lb, obs |
| SRE-65 | Senior manager call: your motivations and the team's challenges. | SRE, ICT3 to ICT4 | Apple | hiring manager | 2024-05 | blind | [BL-APL](https://www.teamblind.com/post/apple-sre-interview-experience-offer-uwt0l2vp) | browser | beh-why |
| SRE-66 | Hiring manager: your incident management experience, working with little support, deep dive into past projects. | iCloud SRE | Apple | hiring manager | 2025-05 | blog | [RW-APL2](https://reliabilitywhisperer.substack.com/p/05-2025apple-icloud-sre-interview) | page | incident, beh-resume |
| SRE-67 | Compress strings or arrays by a given pattern; cover input types, edge cases and test cases you missed. | iCloud SRE | Apple | phone screen | 2025-05 | blog | [RW-APL2](https://reliabilitywhisperer.substack.com/p/05-2025apple-icloud-sre-interview) | page | code-algo |
| SRE-68 | Array problem like Valid Triangle Number: brute force first, then optimize. | Senior SWE/SRE | Bloomberg | phone screen | 2025-03 | blog | [RW-BBG](https://reliabilitywhisperer.substack.com/p/2025-bloomberg-senior-swesre-interview) | page | code-algo |
| SRE-69 | Follow-up on Python internals: list versus dict, the collections module, .pyc files, speed of each structure. | Senior SWE/SRE | Bloomberg | phone screen | 2025-03 | blog | [RW-BBG](https://reliabilitywhisperer.substack.com/p/2025-bloomberg-senior-swesre-interview) | page | code-script, other:python-internals |
| SRE-70 | TCP versus UDP at a high level, and DNS basics. | Senior SWE/SRE | Bloomberg | phone screen | 2025-03 | blog | [RW-BBG](https://reliabilitywhisperer.substack.com/p/2025-bloomberg-senior-swesre-interview) | page | net-tcp, net-dns |
| SRE-71 | A website is down after a deployment, on a system you do not know. Troubleshoot. | Senior SWE/SRE | Bloomberg | technical | 2025-03 | blog | [RW-BBG](https://reliabilitywhisperer.substack.com/p/2025-bloomberg-senior-swesre-interview) | page | ts-method, incident |
| SRE-72 | Follow-up: confirm it is down for everyone, not just you; inform stakeholders; alerting; who to bring in. | Senior SWE/SRE | Bloomberg | technical | 2025-03 | blog | [RW-BBG](https://reliabilitywhisperer.substack.com/p/2025-bloomberg-senior-swesre-interview) | page | incident, obs |
| SRE-73 | Design a store for IP addresses (a data structure problem). | Senior SWE/SRE | Bloomberg | coding | 2025-03 | blog | [RW-BBG](https://reliabilitywhisperer.substack.com/p/2025-bloomberg-senior-swesre-interview) | page | code-algo, net-ip-subnet |
| SRE-74 | Why do pods take a long time to start during high traffic? | Senior SWE/SRE | Bloomberg | technical | 2025-03 | blog | [RW-BBG](https://reliabilitywhisperer.substack.com/p/2025-bloomberg-senior-swesre-interview) | page | k8s, scale |
| SRE-75 | Pick your favorite automation project and walk through how you built it. | Senior SWE/SRE | Bloomberg | technical | 2025-03 | blog | [RW-BBG](https://reliabilitywhisperer.substack.com/p/2025-bloomberg-senior-swesre-interview) | page | beh-resume |
| SRE-76 | How do you explain technical ideas to others, and what is your working style? | Senior SWE/SRE | Bloomberg | behavioral | 2025-03 | blog | [RW-BBG](https://reliabilitywhisperer.substack.com/p/2025-bloomberg-senior-swesre-interview) | page | cust-explain, beh-onboard |
| SRE-77 | Working in distributed teams, handling conflict, and how you collaborate. | Senior SWE/SRE | Bloomberg | hiring manager | 2025-03 | blog | [RW-BBG](https://reliabilitywhisperer.substack.com/p/2025-bloomberg-senior-swesre-interview) | page | beh-story |
| SRE-78 | Log parsing problem (the candidate used bash and Python). | SRE-2 | Etsy | coding | 2025-04 | blog | [RW-ETSY](https://reliabilitywhisperer.substack.com/p/2025etsy-sre-2-interview-experience) | page | code-script |
| SRE-79 | Design the platform for an existing app: database, logging, metrics and monitoring, deployment. | SRE-2 | Etsy | technical | 2025-04 | blog | [RW-ETSY](https://reliabilitywhisperer.substack.com/p/2025etsy-sre-2-interview-experience) | page | design, obs, cicd |
| SRE-80 | Deep dive on a past project: key decisions, why you made them, what you would change. | SRE-2 | Etsy | technical | 2025-04 | blog | [RW-ETSY](https://reliabilitywhisperer.substack.com/p/2025etsy-sre-2-interview-experience) | page | beh-resume |
| SRE-81 | Behavioral questions tied to the company's core values. | SRE-2 | Etsy | behavioral | 2025-04 | blog | [RW-ETSY](https://reliabilitywhisperer.substack.com/p/2025etsy-sre-2-interview-experience) | page | beh-story, beh-why |
| SRE-82 | Build a grep-like command line tool in 45 minutes, using only built-in modules. | Senior Production Engineer (SRE) | Cisco ThousandEyes | coding | 2025-05 | blog | [RW-TE](https://reliabilitywhisperer.substack.com/p/05-2025cisco-thousandeyes-production) | page | code-script |
| SRE-83 | Scenarios on service readiness checks, troubleshooting method, incident management and change management. | Senior Production Engineer (SRE) | Cisco ThousandEyes | technical | 2025-05 | blog | [RW-TE](https://reliabilitywhisperer.substack.com/p/05-2025cisco-thousandeyes-production) | page | incident, ts-method, cicd |
| SRE-84 | SLI and SLO concepts, and how you would implement them. | Senior Production Engineer (SRE) | Cisco ThousandEyes | technical | 2025-05 | blog | [RW-TE](https://reliabilitywhisperer.substack.com/p/05-2025cisco-thousandeyes-production) | page | sre-slo |
| SRE-85 | Live shell: debug and fix a pod in CrashLoopBackOff, then rapid-fire Kubernetes and Linux questions. | Senior Production Engineer (SRE) | Cisco ThousandEyes | hands-on | 2025-05 | blog | [RW-TE](https://reliabilitywhisperer.substack.com/p/05-2025cisco-thousandeyes-production) | page | k8s, linux-cmd |
| SRE-86 | Design a service at scale (details behind a paywall). | Senior Production Engineer (SRE) | Cisco ThousandEyes | technical | 2025-05 | blog | [RW-TE](https://reliabilitywhisperer.substack.com/p/05-2025cisco-thousandeyes-production) | page | design, scale |
| SRE-87 | Unix round: share your screen and fix Linux problems live (described by a commenter, not the asker). | Senior SRE | Cisco Meraki | hands-on | 2025-05 | blind | [BL-MER](https://www.teamblind.com/post/interview-tips-for-sr-sre-role-at-cisco-meraki-have-a-unix-interview-in-a-few-days-any-pointers-that-can-help-5wusz6bj) | browser | ts-method, linux-cmd |
| SRE-88 | Build an in-memory TCP key-value server (SET, GET, DEL, errors for bad commands) with sockets. | SRE | Media.net | coding | 2026-08 | leetcode | [LC-MN](https://leetcode.com/discuss/post/8436269/medianet-sre-interview-experience-bangal-sap1/) | browser | code-script, net-tcp |
| SRE-89 | Follow-up: put a transparent proxy between the client and the server. | SRE | Media.net | coding | 2026-08 | leetcode | [LC-MN](https://leetcode.com/discuss/post/8436269/medianet-sre-interview-experience-bangal-sap1/) | browser | net-lb, code-script |
| SRE-90 | Follow-up: replace the server with several backends behind a load balancer you write. | SRE | Media.net | coding | 2026-08 | leetcode | [LC-MN](https://leetcode.com/discuss/post/8436269/medianet-sre-interview-experience-bangal-sap1/) | browser | net-lb, code-script |
| SRE-91 | Defend your code; compare load balancing algorithms such as round robin, least connections, IP hash. | SRE | Media.net | technical | 2026-08 | leetcode | [LC-MN](https://leetcode.com/discuss/post/8436269/medianet-sre-interview-experience-bangal-sap1/) | browser | net-lb |
| SRE-92 | Consistent hashing and the CAP theorem. | SRE | Media.net | technical | 2026-08 | leetcode | [LC-MN](https://leetcode.com/discuss/post/8436269/medianet-sre-interview-experience-bangal-sap1/) | browser | db-dist, scale |
| SRE-93 | High-level design basics and low-level design patterns such as Factory. | SRE | Media.net | technical | 2026-08 | leetcode | [LC-MN](https://leetcode.com/discuss/post/8436269/medianet-sre-interview-experience-bangal-sap1/) | browser | design |
| SRE-94 | Design a metrics ingestion and alerting system at scale. | Senior SRE | Datadog | technical | 2026-08 | vendor | [FR-DD](https://www.finalroundai.com/community/t/datadog-sre-onsite-2026-the-observability-system-design-round-tests-a-mindset-shift-that-swe-candidates-almost-never-prep-for/258) | page | obs, design |
| SRE-95 | Follow-up: how does the system tell a missing metric from one that arrived late over the network? | Senior SRE | Datadog | technical | 2026-08 | vendor | [FR-DD](https://www.finalroundai.com/community/t/datadog-sre-onsite-2026-the-observability-system-design-round-tests-a-mindset-shift-that-swe-candidates-almost-never-prep-for/258) | page | obs |
| SRE-96 | On-call round: walk through a real past incident and name each decision point. | Senior SRE | Datadog | technical | 2026-08 | vendor | [FR-DD](https://www.finalroundai.com/community/t/datadog-sre-onsite-2026-the-observability-system-design-round-tests-a-mindset-shift-that-swe-candidates-almost-never-prep-for/258) | page | incident |
| SRE-97 | Questions about a specific low-latency network card brand (Solarflare). | SRE | Citadel | technical | 2025 | blog | [RW-STATE](https://reliabilitywhisperer.substack.com/p/the-state-of-sredevops-interviews) | page | other:nic-hardware |
| SRE-98 | SQL challenges on optimizing complex queries. | SRE or DevOps | Quant and fintech firms (not named) | assessment | 2025 | blog | [RW-STATE](https://reliabilitywhisperer.substack.com/p/the-state-of-sredevops-interviews) | page | db-sql, db-trouble |
| SRE-99 | Coding that mixes algorithms with practical log parsing and financial data processing. | SRE or DevOps | Quant and fintech firms (not named) | coding | 2025 | blog | [RW-STATE](https://reliabilitywhisperer.substack.com/p/the-state-of-sredevops-interviews) | page | code-script, code-algo |
| SRE-100 | Graph traversal problems asked in SRE interviews. | SRE | Not named | coding | 2025 | blog | [RW-STATE](https://reliabilitywhisperer.substack.com/p/the-state-of-sredevops-interviews) | page | code-algo |
| SRE-101 | Implement an LRU cache. | SRE | Google | unknown | 2026-10 | vendor | [ACED-GQ](https://www.aced.io/guides/google-site-reliability-engineer-interview/questions) | browser | code-algo |

Notes on the table:
- SRE-01 to SRE-07: one commenter under the post doubted it was genuine; another said candidates get confidentiality guidelines. Kept because the format matches other Google reports, but treat as medium confidence.
- SRE-12 to SRE-24 are only the items Prepfully labels as reported by candidates. Its unlabeled example lists (networking, Googleyness) were left out. SRE-51 to SRE-53 come from a section Prepfully says mixes coach mock questions with candidate reports.
- SRE-25 to SRE-30 and SRE-40 to SRE-43: those candidates say they signed an NDA for the onsite, so onsite rows are topics, not exact prompts.
- SRE-55 to SRE-65 are one candidate's loop; the same loop appears as a 2025 Substack post ([RW-APL](https://reliabilitywhisperer.substack.com/p/06-2024apple-sre-interview-experience)), which repeats the hiring manager screen topics.
- SRE-94 to SRE-96 come from a prep vendor's community forum. The first post reads like a candidate report, but the replies look templated, so treat it as low to medium confidence.
- The Meta and Media.net online tests are listed in section 6 by topic only. No items from them are recorded.

## 3. Older or undated, not counted

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| SRE-O01 | Fix a broken Apache httpd web server live. | SRE | LinkedIn | hands-on | 2017 | other | [Jointaro](https://www.jointaro.com/interviews/companies/linkedin/experiences/sre-sunnyvale-ca-october-1-2017-no-offer-neutral-9204e956/) | snippet | ts-method, net-http |
| SRE-O02 | An Apache server returns 500 and 400 errors; find and fix the causes. | SRE | LinkedIn | hands-on | before 2023 | glassdoor | [GD LinkedIn](https://www.glassdoor.com/Interview/LinkedIn-Interview-E34865-RVW3717266.htm) | snippet | ts-method, net-http |
| SRE-O03 | Walk through how you would troubleshoot a network outage. | SRE | Uber | phone screen | 2016-11 | glassdoor | [GD Uber](https://www.glassdoor.co.uk/Interview/Uber-Interview-E575263-RVW16561581.htm) | snippet | ts-method, net-tools |
| SRE-O04 | What is TIME_WAIT for? Elaborate. | SRE | Not named | unknown | undated | glassdoor | [GD SRE list](https://clear.glassdoor.nl/Interview/site-reliability-interview-questions-SRCH_KO0,16_IP69.htm) | snippet | net-tcp |
| SRE-O05 | High CPU use but a low load average: what could explain it? | SRE | Not named | unknown | undated | glassdoor | [GD SRE list](https://clear.glassdoor.nl/Interview/site-reliability-interview-questions-SRCH_KO0,16_IP69.htm) | snippet | linux-perf |
| SRE-O06 | Systems round: explain what happens when you type a URL; then a memory leak troubleshooting question. | Production Engineer | Meta | technical | likely 2025, unverified | glassdoor | [GD Meta](https://www.glassdoor.com/Interview/Meta-Interview-E40772-RVW98902187.htm) | snippet | net-url, linux-perf |
| SRE-O07 | How is virtual memory managed on Linux? Read vmstat output and say what state the system is in. | Production Engineer | Meta | technical | undated | glassdoor | [GD Meta](https://www.glassdoor.co.in/Interview/Meta-Interview-E40772-RVW23179035.htm) | snippet | linux-internals, linux-perf |
| SRE-O08 | How does ping work? | Production Engineer | Meta | technical | undated | glassdoor | [GD Meta](https://www.glassdoor.co.uk/Interview/Meta-Interview-E40772-RVW96990924.htm) | snippet | net-tools |
| SRE-O09 | Troubleshoot a server that does not respond; how did you keep a complex system up with limited infrastructure? | SRE | Google | unknown | undated | glassdoor | [GD Google](https://www.glassdoor.com/Interview/Google-Interview-E9079-RVW97393907.htm) | snippet | ts-method, beh-story |
| SRE-O10 | HPA will not scale although CPU is over 80%; 504s on playback with healthy load balancers; NAT cost surge. | DevOps lead | Netflix | technical | 2025-09 | medium | [MD-NFLX](https://medium.com/@sre-devops-interview/netflix-devops-interview-experience-questions-2025-d3a973e93a05) | browser | k8s, net-lb, cloud-cost |
| SRE-O11 | How do you build a team culture where SLOs are owned, not ignored? | DevOps lead | Netflix | behavioral | 2025-09 | medium | [MD-NFLX](https://medium.com/@sre-devops-interview/netflix-devops-interview-experience-questions-2025-d3a973e93a05) | browser | sre-slo, beh-story |
| SRE-O12 | Traverse a binary tree to list leaf nodes in a given order (role may not be SRE). | Not clear | Microsoft | coding | 2025 | glassdoor | [GD Microsoft](https://www.glassdoor.co.uk/Interview/Microsoft-Interview-E1651-RVW93863660.htm) | snippet | code-algo |
| SRE-O13 | Screen list: TCP handshake, TCP vs UDP, DNS records, traceroute, inodes, df vs du, signals you cannot ignore, config reload signal. | DevOps, SRE screens | Not named | phone screen | undated | vendor | [SadServers](https://docs.sadservers.com/docs/interviews/linux-networking-filter-interview/) | browser | net-tcp, net-dns, linux-disk, linux-proc |

Why these are not counted: older than 2024 (O01 to O03), no date (O04, O05, O07 to O09, O13), date only inferred (O06), role unclear (O12), or a secondhand, promotional write-up that says the author "came across" the loop rather than sat it (O10, O11).

## 4. Counts (main table, 101 questions)

Counted with a script over the table above. Target was 40 (aim 60 to 80); the table has 101 rows dated 2024-01 to 2026-12.

### By source type

| Source type | Questions | Share |
|---|---|---|
| leetcode | 32 | 31.7% |
| blog (Substack write-ups) | 31 | 30.7% |
| vendor (Prepfully, Aced, Final Round AI forum) | 26 | 25.7% (under the one-third cap) |
| blind | 12 | 11.9% |
| glassdoor, reddit, employer | 0 | Glassdoor and Reddit were blocked; employer pages give process, not questions |

### By employer

| Employer | Questions | Note |
|---|---|---|
| Meta (production engineer) | 30 | 19 LeetCode, 6 blog, 5 vendor |
| Google | 25 | 7 LeetCode, 18 vendor. Google rows lean on vendor pages, so weigh them lower |
| Apple | 13 | One loop from 2024 plus one from 2025 |
| Bloomberg | 10 | Senior SWE/SRE |
| Media.net | 6 | Ad tech, India |
| Cisco ThousandEyes | 5 | Senior production engineer (SRE) |
| Etsy | 4 | SRE-2 |
| Datadog | 3 | Vendor forum post |
| Quant and fintech firms, not named | 2 | |
| Cisco Meraki | 1 | |
| Citadel | 1 | |
| Not named | 1 | |

No 2024 to 2026 questions were found for Microsoft, LinkedIn, Uber, Netflix (only a low-confidence secondhand post, in section 3), Cloudflare, Verisign, Akamai, Capital One or the large banks. The main reason is that the search budget ran out before those searches ran, and Glassdoor was closed.

### By round

| Round | Questions |
|---|---|
| technical (Linux, networking, troubleshooting, design, deep dive) | 43 |
| coding | 20 |
| phone screen | 18 |
| hiring manager | 8 |
| behavioral | 5 |
| recruiter | 3 |
| hands-on (live shell) | 2 |
| assessment | 1 |
| unknown | 1 |

### By year

| Year | Questions |
|---|---|
| 2024 | 14 |
| 2025 | 51 |
| 2026 | 36 |

### By topic tag (a row can carry several tags)

| Tag | Rows | Tag | Rows |
|---|---|---|---|
| code-algo | 18 | net-lb | 4 |
| code-script | 16 | beh-why | 3 |
| linux-internals | 11 | net-dns | 3 |
| design | 10 | k8s | 3 |
| ts-method | 10 | net-url | 2 |
| linux-proc | 8 | linux-ssh | 2 |
| scale | 6 | linux-perms | 2 |
| beh-story | 6 | linux-boot | 2 |
| linux-disk | 6 | net-osi | 2 |
| incident | 6 | linux-cmd | 2 |
| obs | 6 | linux-logs, net-routing-nat, net-tools, net-tls | 1 each |
| beh-resume | 5 | sre-slo, db-dist, db-sql, db-trouble | 1 each |
| linux-perf | 5 | cust-explain, beh-onboard | 1 each |
| net-tcp | 5 | other:track-choice, other:python-internals, other:nic-hardware | 1 each |
| net-ip-subnet | 5 | | |
| cicd | 4 | | |

### By tag family (rows with at least one tag in the family)

| Family | Rows |
|---|---|
| Coding (code-algo, code-script) | 33 |
| Linux and OS (linux-*) | 27 |
| Networking (net-*) | 16 |
| Design and scale | 13 |
| Behavior (beh-*) | 12 |
| Reliability operations (obs, sre-slo, incident) | 12 |
| Cloud and DevOps (k8s, cicd) | 7 |
| Data (db-*) | 2 |
| Support craft (cust-*) | 1 |

## 5. Depth notes: follow-up chains for the most frequent tags

The eight most frequent tags are code-algo, code-script, linux-internals, design, ts-method and linux-proc, then a tie at 6 rows between scale, beh-story, linux-disk, incident and obs. Incident and obs were picked from the tie because the task asks about SLO, monitoring and incident questions. Networking is split over several tags, so it gets its own note at the end.

### 5.1 code-algo (18 rows): how deep and how hard

- Level: mostly LeetCode easy and medium (Goat Latin, Valid Palindrome, two pointers, BFS or DFS, string compression). Hard problems appear too: a Battleship variant in a Meta PE phone screen (SRE-31, the candidate called it harder than anything practiced) and a medium-to-hard round in the Apple iCloud loop ([RW-APL2](https://reliabilitywhisperer.substack.com/p/05-2025apple-icloud-sre-interview)).
- Deepest chain, Google SRE, 2026-05 ([LC-G1](https://leetcode.com/discuss/post/8301757/)): wildcard pattern match (SRE-03), then generate all matching strings (SRE-04), then time and space complexity, then 50 or more wildcards (SRE-05), then parallelize it and handle it at scale (SRE-06). Four follow-ups; the last two turn an algorithm question into a distributed design question, and that is where the candidate said they lost ground.
- Bloomberg ([RW-BBG](https://reliabilitywhisperer.substack.com/p/2025-bloomberg-senior-swesre-interview)): brute force, then optimize, then a Python internals follow-up (list versus dict, collections, .pyc files). The algorithm leads into language knowledge (SRE-68, SRE-69).
- Complexity is expected even when the interviewer moves on. One Meta intern had to ask for time to give it (SRE-41).
- The Google mid-level loop in [LC-G1](https://leetcode.com/discuss/post/8301757/) was two algorithm rounds plus Googleyness, with no Linux round. The Aced Google report on the systems engineering track ([ACED-G1](https://www.aced.io/experiences/google-site-reliability-engineer-interview-3f10d4)) instead had coding and scripting, troubleshooting and Linux rounds. Track choice changes how much LeetCode appears.

### 5.2 code-script (16 rows): practical scripting

- Meta PE coding is mostly file and text processing: dinosaur CSV files (SRE-25, SRE-36), top N words in a file (SRE-40), words shared across files (SRE-32), top stories above a cutoff (SRE-50). The onsite file parsing task had many follow-ups that optimize and extend the solution (SRE-28).
- Chain, Meta PE intern ([LC-M3](https://leetcode.com/discuss/post/6380204/meta-production-engineer-intern-london-d-irhs/)): top N words, then how N and the file name are passed (command line arguments), then a missing file, error handling, fewer unique words than N, then sort versus heap, then complexity. The clarifying questions were welcomed and counted as part of the answer.
- Google (vendor, [PF-G](https://prepfully.com/interview-guides/google-site-reliability-engineer.md)): parse a file and return a value, then empty file, then input too big for memory, then lines that fail to parse (SRE-13).
- Elsewhere: Etsy log parsing in bash and Python (SRE-78); Cisco ThousandEyes grep clone with built-in modules only (SRE-82); quant firms mix log parsing and financial data processing (SRE-99).
- Media.net chain ([LC-MN](https://leetcode.com/discuss/post/8436269/medianet-sre-interview-experience-bangal-sap1/)): TCP key-value server (SRE-88), then a proxy (SRE-89), then a load balancer over several backends (SRE-90), then defend the code and compare balancing algorithms (SRE-91), then consistent hashing and CAP (SRE-92). Five steps, from sockets to distributed systems.
- Prep advice from a Meta E4 candidate: practice file input and output in your own language ([RW-META](https://reliabilitywhisperer.substack.com/p/2025meta-e4-production-engineer-interview)). A vendor says Meta PE coding runs in CoderPad with code execution off ([PF-M](https://prepfully.com/interview-guides/meta-production-engineer.md)).

### 5.3 linux-internals (11 rows): how far down the stack

- Apple hiring manager screen, 2024 ([BL-APL](https://www.teamblind.com/post/apple-sre-interview-experience-offer-uwt0l2vp)): how ls -l works (SRE-56), then file descriptors and inodes (SRE-57), then fork, exec, opendir and stat (SRE-58), then IPC, virtual address space and memory isolation (SRE-59). Five steps inside a screen that also had coding and behavioral parts.
- Apple onsite: SSH broken but console works (SRE-60), then /proc, memory management and how the shell interprets a command (SRE-61).
- Google, systems track ([ACED-G1](https://www.aced.io/experiences/google-site-reliability-engineer-interview-3f10d4)): one URL typed in a browser, followed from DNS through system calls, interrupts and sockets, with each layer challenged (SRE-10). The candidate said the Linux questions went very deep across the stack.
- Meta PE: an OS round on memory management, process and thread management and the VFS, then troubleshooting (SRE-39); a Linux round on memory, processes, file systems, security and networking (SRE-29); a socket system call (listen) in an intern systems round (SRE-43).
- Meta's own prep text, as quoted by a candidate on Blind in 2024-01 ([BL-META](https://www.teamblind.com/post/meta-production-engineer-interview-vomvzbxg)), lists: reasoning about memory, I/O and CPU use; how deep you can go into Linux internals; signals and the command line; distributed systems such as CAP and containers; and being clear where your knowledge ends.
- Depth reached in reports: kernel level (system calls, interrupts, VFS, virtual memory). The OOM killer appears only indirectly (exit code 137, SRE-23, vendor). Load average appears in a vendor list (SRE-16) and an undated Glassdoor item (SRE-O05).

### 5.4 design (10 rows)

- Infrastructure flavored prompts dominate: upgrade the kernel on thousands of machines across data centers with a CI/CD pipeline (Meta E5, SRE-37); a GitHub clone with focus on load balancing and observability (Apple, SRE-64); the platform for an existing app covering database, logging, metrics and deployment (Etsy, SRE-79); metrics ingestion and alerting (Datadog, SRE-94).
- Recorded follow-ups are few: Datadog asked how to tell a missing metric from a late one (SRE-95). A vendor lists likely follow-ups for Meta fleet prompts: track the version per server, roll back a bad release, and what changes across many regions ([PF-M](https://prepfully.com/interview-guides/meta-production-engineer.md), not labeled as reported, so not in the table).
- Google NALSD: the published method ([SRE Workbook ch. 12](https://sre.google/workbook/non-abstract-design/)) asks in turn: is it possible, can we do better, is it feasible at scale, is it resilient, can we do better. Its example sets SLO-style targets (99.9% of queries under 1 second, 99.9% of data under 5 minutes old) and expects concrete machine counts. Reported prompts (vendor): real-time sentiment analysis, ad bidding, a multiplayer game (SRE-24). A 2024 blog said its NALSD round ran 60 minutes and the interviewer steered toward a preferred approach (snippet only, page now gone).
- Most reports give the prompt but not the follow-ups. Expect 1 to 2 recorded follow-ups per design round.

### 5.5 ts-method (10 rows): troubleshooting scenarios

- Meta PE screen: a website is down and the interviewer changes details as you go; root cause a full disk (SRE-27). Another Meta screen: CPU, disk and I/O numbers are given, so what else do you gather (SRE-33). This tests knowing sources beyond the usual metrics.
- Meta network PE: a server fails, and after the candidate's checks the interviewer says it is a TCP problem; how do you fix it (SRE-48). The candidate could not answer.
- Bloomberg chain: site down after a deployment on an unfamiliar system (SRE-71), then is it down for everyone or only you, how to tell stakeholders, what alerting exists, who to bring in (SRE-72). The follow-ups are about incident handling, not commands.
- Google (vendor): errors after a deployment, then root cause, then short-term and long-term fixes (SRE-19); a cron job that failed silently (SRE-20); df and du disagree (SRE-21); a process in D state (SRE-22); exit code 137 (SRE-23).
- Apple: SSH broken with console access, run as a choose-your-path exercise where the interviewer reports what each command shows (SRE-60).
- Live shells: Cisco ThousandEyes (CrashLoopBackOff, SRE-85) and Cisco Meraki (SRE-87). The Aced Google report says its troubleshooting round ran like a simulated incident.
- Depth: 2 to 4 steps, with the facts changed midway in at least two reports. Scoring seems to reward a method and clear reasoning more than the final answer.

### 5.6 linux-proc (8 rows): processes and signals

- Signals chain (vendor, Meta PE basics, SRE-53): a program hangs, so how do you stop it, then what kill -9 means, then what other signals exist, then how to protect a process from a killing signal without changing its code. Four steps.
- Google (vendor): interrupts and signal handlers, then the signal mask (SRE-14); finding and cleaning up zombies (SRE-17); a process in D state (SRE-22); what happens to tmux when SSH drops (SRE-18).
- Apple: fork and the exec family (SRE-58). Meta: process and thread management (SRE-39).
- Process states and signal handling are the recurring core; fork and exec come up in the deeper screens.

### 5.7 incident (6 rows) and sre-slo (1 row)

- Cisco ThousandEyes had a whole round on SRE practice: service readiness checks, troubleshooting method, incident management, change management (SRE-83), and SLIs and SLOs with how to implement them (SRE-84). Exact prompts are not given.
- Datadog's on-call round walked through a real past incident from its own systems and asked for each decision point, in the style of a postmortem review (SRE-96).
- Apple iCloud's hiring manager asked about incident management experience (SRE-66). Bloomberg's follow-ups covered stakeholder updates and escalation (SRE-72). Google (vendor) asked for short-term and long-term fixes after a bad deployment (SRE-19).
- Error budgets were not named in any 2024 to 2026 report found. SLO ownership appears only in a low-confidence Netflix post (SRE-O11).
- Depth: shallow in the reports, usually the prompt only. This is a gap in the evidence, not proof the topic is untested.

### 5.8 obs (6 rows): monitoring and alerting

- Appears mostly inside design rounds: observability focus in the Apple GitHub design (SRE-64), metrics and monitoring in the Etsy platform design (SRE-79), metrics ingestion and alerting at Datadog (SRE-94), then missing versus late metrics (SRE-95).
- In troubleshooting: what to gather beyond standard metrics (Meta, SRE-33) and what alerting exists (Bloomberg, SRE-72).
- Depth: one recorded follow-up at most.

### 5.9 Networking family (16 rows across net-* tags)

- Deepest chain seen, Meta network PE new grad ([LC-M4](https://leetcode.com/discuss/post/6583407/meta-network-production-engineer-new-gra-6v64/)): two routers on one switch (SRE-44), then subnets and ARP in depth (SRE-45), then the path of a ping there and back (SRE-46), then redo it with IPv6 (SRE-47), then a server fault that turns out to be TCP (SRE-48), then how a switch handles poor packet quality (SRE-49). Six steps.
- Apple: TCP, TLS, HTTP and DNS in depth, framed as the path of a request to icloud.com (SRE-62). Google: a URL followed down to interrupts and sockets (SRE-10).
- Screens stay higher: Bloomberg asked TCP versus UDP and DNS basics only (SRE-70).
- TIME_WAIT appears only in an undated Glassdoor item (SRE-O04). The Prepfully Google page lists TIME_WAIT, QUIC and SYN with no SYN-ACK, but does not label them as reported, so they are not in the table.

### 5.10 Answers to the key questions

**Takeaway.** SRE and production engineer loops in 2024 to 2026 follow one pattern: a recruiter call; a screen that pairs coding with Linux or troubleshooting; then an onsite with coding, a Linux or OS round, a troubleshooting or networking round, an infrastructure design round and a behavioral round. Linux and networking follow-ups go 4 to 6 levels deep, down to system calls, interrupts, ARP and TCP. Troubleshooting runs 2 to 4 steps, with facts that change midway.

Inferences (mine, from the rows above):
- For a candidate strong in Python and weak in LeetCode, the Meta PE coding style and the mid-size firm style (log parsing, grep clone, CSV joins, a socket server) are a better fit than the Google software engineering track, which in the 2026 report was two algorithm rounds. If Google offers the choice, the systems engineering track with the Linux option swaps one algorithm-heavy round for Linux depth ([ACED-G1](https://www.aced.io/experiences/google-site-reliability-engineer-interview-3f10d4)).
- Even practical coding rounds ask for complexity and for edge cases (missing file, empty file, huge file, bad lines). Practice saying them out loud.
- SQL appears in quant and fintech SRE loops (SRE-98) and Python internals in Bloomberg's (SRE-69). Both play to the candidate's strengths.
- Reliability operations (SLO, alerting, incidents) show up as whole rounds at some mid-size firms (ThousandEyes, Datadog) and as follow-ups elsewhere. Reports rarely record the exact wording, so study material should give the follow-up chains itself.

Gaps:
- No 2024 to 2026 reports were found for Microsoft, LinkedIn, Uber, Netflix, Cloudflare, Verisign, Akamai, Capital One or banks other than Bloomberg and Citadel. The search budget ran out, and Glassdoor was closed.
- Google rows are 72% vendor sourced (18 of 25). Only one Google candidate report (LeetCode, with a commenter doubting it) gives full coding prompts.
- No report gives exact error budget, SLO calculation or alert design questions with follow-ups.
- Several Meta candidates signed NDAs for the onsite, so onsite prompts are known as topics only.
- No Google page on SRE interviews was found; sre.google/careers says nothing about the process.

## 6. Process facts (rounds, length, format) with sources

### Google SRE

- **Employer pages.** [sre.google/careers](https://sre.google/careers/) (read 2026-12-23) links to SRE jobs and career stories but says nothing about interview rounds or prep. The [SRE Workbook, chapter 12](https://sre.google/workbook/non-abstract-design/) (Google, 2018) describes NALSD: a design is refined through the questions possible, better, feasible, resilient, better, and SREs are expected to turn a whiteboard sketch into concrete machine, storage and network estimates. The chapter does not mention interviews. No Google page describing the SRE interview loop was found before the search budget ran out.
- **Vendor summary, 2026-11** ([PF-G](https://prepfully.com/interview-guides/google-site-reliability-engineer.md)): recruiter screen about 30 minutes, which sets level and track (systems engineering or software engineering). Technical phone screen 45 minutes in a shared Google Doc with no compiler, usually scripting plus Linux internals; some candidates get a second screen. Onsite of 4 to 5 interviews, 45 to 60 minutes each: practical coding and scripting, Linux internals or networking, troubleshooting, NALSD, and Googleyness and Leadership (45 minutes). Some loops add an extra interview. Then hiring committee and team match, usually 4 to 6 weeks.
- **Candidate, systems track, L4, EMEA, 2025** ([ACED-G1](https://www.aced.io/experiences/google-site-reliability-engineer-interview-3f10d4)): recruiter chat of 20 to 25 minutes where the candidate chose the systems engineering track and the Linux option; a 45-minute coding and scripting screen; then troubleshooting, Googleyness and Linux-heavy rounds; the troubleshooting round ran like a simulated incident; team matching can take a long time even after passing.
- **Candidate, mid-level, Dublin, 2026-05** ([LC-G1](https://leetcode.com/discuss/post/8301757/)): recruiter call, coding phone screen, feedback about two weeks later, then a loop of three rounds (two coding, one Googleyness and Leadership).
- **Candidate, L3, US, 2026-08** ([ACED-G3](https://www.aced.io/experiences/google-site-reliability-engineer-interview-82ea20)): a Python coding interview, then Googleyness questions about past projects.
- **Older candidate reports seen only in search summaries** (snippet, undated): the systems engineering and software engineering tracks differ, with more coding on the software track and deeper Linux or Windows internals on the systems track; one senior loop had five onsite rounds (easy coding, behavioral and leadership, non-abstract Linux system design, networking, troubleshooting). A 2024 blog (Nov 2023 to Feb 2024 loop, page now 404) described a 60-minute NALSD round.

### Meta production engineer

- **Employer page** ([Meta hiring process](https://www.metacareers.com/hiring-process/), read 2026-12-23): recruiter call or prescreen form, initial interviews by phone or video, then a full loop; the process typically takes about 2 to 3 months. Select roles have an authorized AI assistant inside CoderPad during technical interviews, and candidates are expected to use it; design interviews also run in CoderPad with Mermaid diagrams. Role-specific prep guides and a practice session are in the candidate's Career Profile. The page has nothing specific to production engineering.
- **Meta's PE prep text as quoted by a candidate on Blind, 2024-01** ([BL-META](https://www.teamblind.com/post/meta-production-engineer-interview-vomvzbxg)): the troubleshooting interview checks debugging, finding performance bottlenecks, and the link between system and user. A Meta employee in the same thread: PE has two screening rounds (coding and Linux troubleshooting) and you generally need to do well in both; the onsite has five rounds (coding, behavioral, system design, networking, Linux troubleshooting).
- **E4, 2025-03** ([RW-META](https://reliabilitywhisperer.substack.com/p/2025meta-e4-production-engineer-interview)): screening with coding (file parsing plus an easy algorithm) and troubleshooting, then team matching, then four onsite rounds (coding, system design, Linux, behavioral). About three months, December to March. Onsite questions under NDA.
- **E5, London, 2025-05** ([LC-M2](https://leetcode.com/discuss/post/6763822/)): phone screen of two rounds (coding with two problems, troubleshooting); full loop of four (coding with two problems, systems design, behavioral, operating systems with troubleshooting in its second half). Less than a week from last round to offer.
- **Intern, London and Dublin, 2024-11 to 2025-02** ([LC-M3](https://leetcode.com/discuss/post/6380204/meta-production-engineer-intern-london-d-irhs/)): recruiter email, then an online test of 20 multiple choice questions on Linux fundamentals (items not recorded), then a 45-minute coding interview with two problems, then a 45-minute systems (PE basics) interview. NDA signed. Rejected after the role closed.
- **New grad, 2025-06** ([LC-M5](https://leetcode.com/discuss/post/6805017/)): a multiple choice stage on OS, Linux and networking, then a coding interview and a PE basics interview.
- **Vendor summary, 2026-12** ([PF-M](https://prepfully.com/interview-guides/meta-production-engineer.md)): recruiter 30 minutes; initial screen of two 45-minute interviews (PE coding in CoderPad with execution off; PE basics, mostly spoken); interns take a quiz of about 20 questions first; onsite of 3 to 5 interviews of 45 minutes (coding, systems, design architecture except for university grads, networking in some loops, behavioral); interviewers submit feedback within 24 hours.

### Apple SRE

- **2024 loop, Seattle, ICT3 to ICT4** ([BL-APL](https://www.teamblind.com/post/apple-sre-interview-experience-offer-uwt0l2vp); also [RW-APL](https://reliabilitywhisperer.substack.com/p/06-2024apple-sre-interview-experience)): about 6 months in all, 3 months to hear back even with a referral, 7 rounds. Hiring manager screen mixing coding, Linux and behavioral. Virtual onsite of four rounds (systems internals, SRE and networking, coding, system design), each with 1 or 2 behavioral questions. Then a manager feedback call and a 30-minute senior manager call. The candidate was down-leveled and said Apple weighed thought process and behavior more than other big firms.
- **2025 loop, iCloud, London** ([RW-APL2](https://reliabilitywhisperer.substack.com/p/05-2025apple-icloud-sre-interview)): about one month; hiring manager screen of about an hour; coding screen; full loop of four parts over 4 to 5 hours. No offer.

### Mid-size and other firms

- **Bloomberg, Senior SWE/SRE, 2025** ([RW-BBG](https://reliabilitywhisperer.substack.com/p/2025-bloomberg-senior-swesre-interview)): under two weeks. One-hour screen, about 80% coding and 20% Linux and systems. Five rounds after: troubleshooting, algorithms with resume, subject expert (Kubernetes and resume), communication, team fit. Rejected on behavioral grounds.
- **Etsy, SRE-2, 2025** ([RW-ETSY](https://reliabilitywhisperer.substack.com/p/2025etsy-sre-2-interview-experience)): recruiter screen, coding round (log parsing), then four onsite interviews (system design, behavioral, technical deep dive on a past project, hiring manager chat).
- **Cisco ThousandEyes, Senior Production Engineer (SRE), 2025** ([RW-TE](https://reliabilitywhisperer.substack.com/p/05-2025cisco-thousandeyes-production)): hiring manager resume screen; 45-minute live coding where the platform allowed only built-in modules; SRE practices round; Kubernetes troubleshooting in a live shell; system design.
- **NVIDIA, IC4 SRE, 2025** ([RW-NV](https://reliabilitywhisperer.substack.com/p/06-2025nvidia-sre-interview-experience)): five elimination rounds, the last one behavioral. Details paywalled.
- **Cisco Meraki, Senior SRE, 2025-05** ([BL-MER](https://www.teamblind.com/post/interview-tips-for-sr-sre-role-at-cisco-meraki-have-a-unix-interview-in-a-few-days-any-pointers-that-can-help-5wusz6bj)): a commenter says the Unix interview is live Linux debugging on a shared screen.
- **Adobe, SRE, 2024-07** ([BL-ADB](https://www.teamblind.com/post/sre-interview-adobe-wphhervx)): after the manager round, a 60-minute infrastructure fundamentals and Linux troubleshooting round and a 60-minute infrastructure essentials round; the hands-on round covered Linux and virtualization orchestration. Teams at Adobe differ.
- **Media.net, SRE, India, 2026-08** ([LC-MN](https://leetcode.com/discuss/post/8436269/medianet-sre-interview-experience-bangal-sap1/)): a Linux online test of 15 scenario questions on commands, permissions, processes, networking, shell scripting and troubleshooting (items not recorded); machine coding with five socket problems, where solving 2 or 3 well was enough; then two technical rounds, a manager round and HR.
- **Datadog, Senior SRE, 2026-08** ([FR-DD](https://www.finalroundai.com/community/t/datadog-sre-onsite-2026-the-observability-system-design-round-tests-a-mindset-shift-that-swe-candidates-almost-never-prep-for/258), vendor forum): the onsite had an observability system design round and an on-call round built on a real past incident.
- **One candidate's 2025 overview** ([RW-STATE](https://reliabilitywhisperer.substack.com/p/the-state-of-sredevops-interviews)): about 32 companies in four months. Quant and fintech firms added aptitude tests (mental math, logic), SQL optimization and practical coding (log parsing). Interviews varied widely even for near-identical job posts; Meta's was well structured.
- **Capital One** (search summary only, mostly software engineer reports, undated): the Power Day is about four one-hour interviews (coding, case study, behavioral, system design), a CodeSignal test comes first, and a prep packet arrives about five days ahead. One platform engineer said the fit interviews were all about SRE. Not confirmed for SRE roles.
- **Screen-style Linux and networking questions** ([SadServers](https://docs.sadservers.com/docs/interviews/linux-networking-filter-interview/), undated practice site): many DevOps and SRE processes start with a short screen of quick Linux and networking questions with short, checkable answers, often run by a recruiter.

## 7. Sources

All read on 2026-12-23. "Date" is the post date (and the interview date where it differs).

| Key | Source | Type | Date | Read how | Used for |
|---|---|---|---|---|---|
| LC-G1 | [Google SRE interview, Dublin (LeetCode Discuss)](https://leetcode.com/discuss/post/8301757/) | leetcode | 2026-05-29 | browser | SRE-01 to 07, process |
| ACED-G1 | [Google SRE, L4 systems track (Aced, formerly Exponent)](https://www.aced.io/experiences/google-site-reliability-engineer-interview-3f10d4) | vendor (candidate report) | listed 2025-12; interview about 2025 | browser | SRE-08 to 10, process |
| ACED-G2 | [Google SRE (Aced)](https://www.aced.io/experiences/google-site-reliability-engineer-interview-1cd797) | vendor (candidate report) | listed 2026-04 | browser | SRE-11 |
| ACED-G3 | [Google SRE, L3 (Aced)](https://www.aced.io/experiences/google-site-reliability-engineer-interview-82ea20) | vendor (candidate report) | listed 2026-08 | browser | process |
| ACED-GQ | [Google SRE questions list (Aced)](https://www.aced.io/guides/google-site-reliability-engineer-interview/questions) | vendor | item dated about 2026-10 | browser | SRE-101 |
| PF-G | [Prepfully, Google SRE interview guide](https://prepfully.com/interview-guides/google-site-reliability-engineer.md) | vendor | updated 2026-11-25 | page | SRE-12 to 24, process |
| RW-META | [Meta E4 production engineer, 2025 (The Reliability Whisperer)](https://reliabilitywhisperer.substack.com/p/2025meta-e4-production-engineer-interview) | blog | 2025-04-02; interviews Dec 2024 to Mar 2025 | page | SRE-25 to 30, process |
| LC-M1 | [Meta production engineer phone screen](https://leetcode.com/discuss/post/7214157) | leetcode | 2025-09-22 | browser | SRE-31 to 33 |
| LC-M2 | [Meta E5 production engineer, London](https://leetcode.com/discuss/post/6763822/) | leetcode | 2025-05-20 | browser | SRE-34 to 39, process |
| LC-M3 | [Meta production engineer intern, London and Dublin](https://leetcode.com/discuss/post/6380204/meta-production-engineer-intern-london-d-irhs/) | leetcode | 2025-02-05; interviews Dec 2024 and Jan 2025 | browser | SRE-40 to 43, process |
| LC-M4 | [Meta network production engineer, new grad](https://leetcode.com/discuss/post/6583407/meta-network-production-engineer-new-gra-6v64/) | leetcode | 2025-03-26 | browser | SRE-44 to 49 |
| LC-M5 | [Meta production engineer, new grad (question post)](https://leetcode.com/discuss/post/6805017/) | leetcode | 2025-06-02 | browser | process |
| PF-M | [Prepfully, Meta production engineer interview guide](https://prepfully.com/interview-guides/meta-production-engineer.md) | vendor | updated 2026-12-21 | page | SRE-50 to 54, process |
| BL-META | [Meta production engineer interview (Blind thread)](https://www.teamblind.com/post/meta-production-engineer-interview-vomvzbxg) | blind | 2024-01-26 | browser | process, depth 5.3 |
| BL-APL | [Apple SRE interview experience, offer (Blind)](https://www.teamblind.com/post/apple-sre-interview-experience-offer-uwt0l2vp) | blind | 2024-06-10; interviews Apr to May 2024 | browser | SRE-55 to 65, process |
| RW-APL | [Apple SRE interview experience (The Reliability Whisperer)](https://reliabilitywhisperer.substack.com/p/06-2024apple-sre-interview-experience) | blog | 2025-04-30; interviews 2024 | page | confirms BL-APL screen |
| RW-APL2 | [Apple iCloud SRE, London](https://reliabilitywhisperer.substack.com/p/05-2025apple-icloud-sre-interview) | blog | 2025-05-08 | page | SRE-66 to 67, process |
| RW-BBG | [Bloomberg Senior SWE/SRE, 2025](https://reliabilitywhisperer.substack.com/p/2025-bloomberg-senior-swesre-interview) | blog | 2025-04-02 | page | SRE-68 to 77, process |
| RW-ETSY | [Etsy SRE-2, 2025](https://reliabilitywhisperer.substack.com/p/2025etsy-sre-2-interview-experience) | blog | 2025-04-16 | page | SRE-78 to 81, process |
| RW-TE | [Cisco ThousandEyes production engineer (SRE)](https://reliabilitywhisperer.substack.com/p/05-2025cisco-thousandeyes-production) | blog | 2025-07-01; interview 2025-05 | page | SRE-82 to 86, process |
| RW-NV | [NVIDIA SRE, 2025](https://reliabilitywhisperer.substack.com/p/06-2025nvidia-sre-interview-experience) | blog | 2025-06-04 | page | process |
| RW-STATE | [The state of SRE/DevOps interviews in 2025](https://reliabilitywhisperer.substack.com/p/the-state-of-sredevops-interviews) | blog | 2025-05-31 | page | SRE-97 to 100, process |
| BL-MER | [Cisco Meraki Sr SRE Unix interview (Blind)](https://www.teamblind.com/post/interview-tips-for-sr-sre-role-at-cisco-meraki-have-a-unix-interview-in-a-few-days-any-pointers-that-can-help-5wusz6bj) | blind | 2025-05-31 | browser | SRE-87, process |
| BL-ADB | [SRE interview at Adobe (Blind)](https://www.teamblind.com/post/sre-interview-adobe-wphhervx) | blind | 2024-07-01 | browser | process |
| LC-MN | [Media.net SRE, Bangalore](https://leetcode.com/discuss/post/8436269/medianet-sre-interview-experience-bangal-sap1/) | leetcode | 2026-08-02 | browser | SRE-88 to 93, process |
| FR-DD | [Datadog SRE onsite 2026 (Final Round AI community forum)](https://www.finalroundai.com/community/t/datadog-sre-onsite-2026-the-observability-system-design-round-tests-a-mindset-shift-that-swe-candidates-almost-never-prep-for/258) | vendor (forum) | 2026-08-21 | page | SRE-94 to 96, process |
| META-HP | [Meta hiring process page](https://www.metacareers.com/hiring-process/) | employer | undated, read 2026-12-23 | page | process |
| SRE-WB | [SRE Workbook ch. 12, Non-Abstract Large System Design](https://sre.google/workbook/non-abstract-design/) | employer | 2018 | page | process, depth 5.4 |
| SRE-CAR | [sre.google careers](https://sre.google/careers/) | employer | undated, read 2026-12-23 | page | process (nothing on interviews) |
| MD-NFLX | [Netflix DevOps interview (Medium)](https://medium.com/@sre-devops-interview/netflix-devops-interview-experience-questions-2025-d3a973e93a05) | medium | 2025-09-17 | browser | SRE-O10, O11 (not counted: secondhand and promotional) |
| SADS | [SadServers, Linux and networking screen interview](https://docs.sadservers.com/docs/interviews/linux-networking-filter-interview/) | vendor | undated | browser | SRE-O13, process |
| GD-* | Glassdoor review pages linked in section 3 | glassdoor | various, mostly undated | snippet | section 3 only |
| JT-LI | [Jointaro, LinkedIn SRE 2017](https://www.jointaro.com/interviews/companies/linkedin/experiences/sre-sunnyvale-ca-october-1-2017-no-offer-neutral-9204e956/) | other | 2017 | snippet | SRE-O01 |
| CAND-BLOG | Google interview experience, a candidate's personal blog, 2024 (no link, see section 1) | blog | 2024-02 | snippet (page now 404) | process (60-minute NALSD) |

Sources tried and not usable: 1point3acres Meta PE thread 1112020 (sign-in needed); Glassdoor pages (403 and sign-in wall); Reddit (refused by the browser); a 2024 Google DevOps Medium post (deleted, 410); LockedInAI Datadog page (says its content is AI-generated, so excluded); Blind posts after the first four (no text rendered).

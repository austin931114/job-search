# Map: coding rounds and infrastructure design, 2026-12-23

Scope: the 69 rows of `bank-LINUX.tsv` whose first tag is code-algo (29), code-script (28), design (9) or scale (3). Related rows in other banks (ZH-02, SRE-89 to SRE-92, SRE-94, SRE-95) are not scored here, but their follow-ups were used for the chains. Depth notes read: q-sre.md (5.1, 5.2, 5.4), q-chinese-sources.md (section 6), q-devops-platform.md, q-tse-data-observability.md.

Scores: C = the site has an original practice item with an answer that fits the row and its follow-ups; S = the site touches it but without practice or without the follow-ups; M = nothing.

## 1. Summary

- Rows scored: 69.
- Before: Covered 24, Shallow 37, Missing 8.
- After: Covered 65, Shallow 4, Missing 0.
- Follow-up chains added: 13 (11 interview topics with a question, a spoken answer and 2 or 3 follow-ups; 2 guide cards with a "what they ask next" level).
- Interview topics added: 11, in a new file `site/data/interview/devops-topics-5.js`, group "SRE coding and design rounds".
- Quiz items added: 19 (scr-30 to scr-39 in `q/scripts.js`; lc-infra-01 to lc-infra-09 in `q/livecoding.js`, roles support and devops only).
- Terms added: 5 (two-pointers, lru-cache, inverted-index, sessionization, nalsd).
- Guide: 3 new cards (2 in sup-scripts, 1 in sup-labs), 2 new "Check yourself" items, 1 new line in the sup-labs summary.
- Practice files: `labs/support/coding_tasks.py` (15 tasks with 53 tests), `labs/support/coding_answers.py` (model answers, all 53 tests pass), section 4 in `labs/support/README.md`.
- Tags: 40 new items tagged (11 topics, 19 quiz items, 5 terms, 3 guide cards, 2 recall items). 2 existing tags changed (section 5).

## 2. Topics, sorted by number of rows

| Topic | Rows | Role groups | Before C/S/M | After C/S/M | Site items after | Tag before / after |
|---|---|---|---|---|---|---|
| T14 Two pointers and string tasks | ZH-03, ZH-09, SRE-26, SRE-35, SRE-55, SRE-01, SRE-67, SRE-68, TSEC-51, TSEC-50 | SRE 8, TSE 2 (Google, Meta, Apple, Bloomberg) | 1/8/1 | 10/0/0 | devops#sre-patterns, labs tasks 8, 9, 11, 15, lc-infra-01, lc-infra-05, lc-infra-08, term two-pointers, sef-s08 | none / More (sre-patterns), More for support on lc-infra-01, 05, 08 |
| T1 Parse a log or file and count, with edge cases | DEV-23, DEV-83, SRE-13, SRE-28, SRE-78, SRE-99, SRE-12, ZH-13, TSEA-21 | SRE 6, DevOps 2, TSE 1 | 8/1/0 | 9/0/0 | devops#script, devops#sre-files, devops#sre-bigdata, sup-scripts (count, Python, restart), scr-35, sup-s01 to sup-s16 | sup-scripts "The same in Python" Less / More |
| T13 Algorithm puzzles in general: how often, level, cost | ZH-14, DEV-63, DEV-68, DEV-70, TSEC-42, TSEC-43, TSED-51 | DevOps 3, TSE 3, SRE 1 | 5/2/0 | 5/2/0 | devops#coding, devops#sre-code, se#algo, sup-scripts "Easy coding tasks" | "Easy coding tasks" Less / More |
| T15 Graph and grid search | ZH-05, SRE-31, SRE-34, SRE-02, SRE-63, SRE-100 | SRE 6 | 2/4/0 | 5/1/0 | devops#sre-patterns (ships, same distance), labs task 10, lc-infra-02, lc-infra-07, sef-s10 | none / More (sre-patterns) |
| T4 Top N words and counting tasks with arguments and errors | SRE-40, SRE-41, SRE-50, SRE-32 | SRE 4 (Meta) | 2/2/0 | 4/0/0 | devops#sre-files, labs tasks 2, 3, 7, scr-33, scr-39, term inverted-index | none / More (sre-files) |
| T16 Wildcard match, list, explosion, many machines | SRE-03 to SRE-06 | SRE 4 (Google, one report) | 0/0/4 | 4/0/0 | devops#sre-wildcard, labs task 12, lc-infra-04 | none / Less (one report) |
| T20 Design with numbers, scaling up or out | SRE-24, SRE-86, DEV-18, TAM-36 | SRE 2, DevOps 1, TAM 1 | 1/3/0 | 4/0/0 | devops#sre-nalsd, design#numbers, design#app, term nalsd | none / More |
| T2 Two CSV files, join and compute | ZH-04, SRE-25, SRE-36 | SRE 3 (Meta, two threads) | 0/3/0 | 3/0/0 | labs task 5, devops#sre-files (row "Two CSV files") | none / More (inside sre-files) |
| T7 Automate cloud tasks; shell or Python | DEV-24, DEV-52, TSEC-23 | DevOps 2, TSE 1 | 1/2/0 | 3/0/0 | sup-scripts "Automate a cloud task with Python", scr-37, scr-38 | none / Less |
| T3 Check a service, restart it, schedule it | DEV-22, DEV-33 (and DEV-83) | DevOps 2 | 0/2/0 | 2/0/0 | sup-scripts "Check a service, restart it, then schedule it", scr-30, scr-31, scr-32 | none / More (3 rows with DEV-83, 3 sources) |
| T21 Platform design with load balancing and monitoring | SRE-79, SRE-64 | SRE 2 (Etsy, Apple) | 1/1/0 | 2/0/0 | devops#design, devops#sre-metricsys, devops#sre-kv | none / More (sre-metricsys) |
| T24 Design that drifts: schema, sockets, low-level patterns | SRE-43, SRE-93 | SRE 2 | 0/2/0 | 1/1/0 | devops#sre-kv (listen and backlog), design#datamodel | none / Less |
| T5 A small grep with built-in modules | SRE-82 | SRE | 0/1/0 | 1/0/0 | labs task 4, devops#sre-files | none / More (inside sre-files) |
| T6 Sessions per user from a log | ZH-01 | SRE | 0/1/0 | 1/0/0 | labs task 1, devops#sre-bigdata, scr-34, term sessionization | none / More (core in q-chinese-sources section 6) |
| T8 PowerShell and git | DEV-55 | DevOps | 1/0/0 | 1/0/0 | devops#windows, devops#git | unchanged |
| T9 Read and debug Python code | TSEC-40 | TSE | 1/0/0 | 1/0/0 | web#code-read, se#unfamiliar | unchanged |
| T10 Python internals | SRE-69 | SRE | 0/1/0 | 1/0/0 | devops#sre-patterns (follow-ups and deep), lc-infra-09 | none / Less |
| T11 pandas on a log file | TSEC-49 | TSE | 0/1/0 | 1/0/0 | scr-36 | none / Less |
| T12 TCP key-value server | SRE-88 | SRE | 0/0/1 | 1/0/0 | devops#sre-kv (tested code) | none / Less |
| T17 LRU cache | SRE-101 | SRE | 0/0/1 | 1/0/0 | labs task 13, lc-infra-03, term lru-cache | none / Less |
| T18 Counting under rules | SRE-42 | SRE | 0/1/0 | 1/0/0 | devops#sre-patterns (deep "Count, then loop over the values") | none / Less |
| T19 A store for IP addresses | SRE-73 | SRE | 0/0/1 | 1/0/0 | labs task 14, lc-infra-06, devops#sre-patterns | none / Less |
| T22 Kernel upgrade across a fleet | SRE-37 | SRE | 0/1/0 | 1/0/0 | devops#sre-fleet | none / Less |
| T23 Message broker | SRE-54 | SRE | 0/1/0 | 1/0/0 | devops#sre-logpipe (broker follow-up) | none / More (log pipelines: 3 rows, 3 employers) |
| T25 Database design for an app | TSEC-55 | TSE | 1/0/0 | 1/0/0 | design#datamodel | unchanged |

## 3. Rows

| ID | Question (short) | Topic | Site item before | Before | Site item after | After |
|---|---|---|---|---|---|---|
| ZH-01 | Count sessions per user from a log | T6 | SQL sessions only | S | labs 1, devops#sre-bigdata, scr-34, term sessionization | C |
| ZH-03 | Two-pointer string puzzle (phone screen) | T14 | one table line in sup-scripts | S | devops#sre-patterns, lc-infra-01, term two-pointers | C |
| ZH-04 | Read data files, compute a speed per record | T2 | sef-s04, py-08 | S | labs 5, devops#sre-files | C |
| ZH-05 | Ships on a grid | T15 | lc-21 (other roles only) | S | labs 10, devops#sre-patterns, lc-infra-02 | C |
| ZH-09 | Rewrite each word of a sentence by rules | T14 | nothing on string rewriting | S | labs 11, devops#sre-patterns | C |
| ZH-13 | Practical script instead of a puzzle | T1 | devops#coding, devops#script | C | plus devops#sre-code, devops#sre-files | C |
| ZH-14 | A LeetCode-style phone screen | T13 | devops#coding, se#algo | C | plus devops#sre-code, devops#sre-patterns | C |
| DEV-18 | Build for millions of requests | T20 | design#app, devops#design | C | plus devops#sre-nalsd | C |
| DEV-22 | Restart a stopped service and schedule the script | T3 | linux#cron, sup-s09 | S | sup-scripts "Check a service, restart it, then schedule it", scr-30, scr-31 | C |
| DEV-23 | Error lines in a log, shell then Python | T1 | sup-scripts, devops#script | C | unchanged | C |
| DEV-24 | Automate AWS tasks with Python; shell or Python | T7 | nothing on boto3 | S | sup-scripts "Automate a cloud task with Python", scr-37, scr-38 | C |
| DEV-33 | Shell and Python: deploy, watch processes, troubleshoot | T3 | linux topics | S | sup-scripts restart card, devops#sre-fleet | C |
| DEV-52 | Two coding questions about cloud tasks | T7 | nothing | S | sup-scripts "Automate a cloud task with Python" | C |
| DEV-55 | PowerShell and git | T8 | devops#windows, devops#git | C | unchanged | C |
| DEV-63 | A basic algorithm exercise | T13 | devops#coding, sef-s01 to sef-s11 | C | plus labs 8 to 15 | C |
| DEV-68 | Medium to hard data structure puzzles | T13 | no practice at that level | S | labs 8 to 15 are easy and medium only | S |
| DEV-70 | Timed online test of three simulation tasks | T13 | no timed practice | S | labs with tests and a time per task; no simulation-style task | S |
| DEV-83 | Count errors, restart a service, largest files | T1 | sup-scripts, scr-16 | S | plus the restart card | C |
| SRE-01 | Merge two sorted lists, with cost | T14 | sef-s08 | C | plus labs 9, devops#sre-patterns model answer | C |
| SRE-02 | A node two starts reach in the same number of steps | T15 | BFS only | S | devops#sre-patterns (tested code), lc-infra-07 | C |
| SRE-03 | Does a word fit a `?` pattern | T16 | nothing | M | devops#sre-wildcard, labs 12 | C |
| SRE-04 | List every word of the pattern, with cost | T16 | nothing | M | devops#sre-wildcard, labs 12, lc-infra-04 | C |
| SRE-05 | 50 wildcards: the explosion | T16 | nothing | M | devops#sre-wildcard (model answer) | C |
| SRE-06 | Spread the work over many machines | T16 | nothing | M | devops#sre-wildcard (follow-up), devops#sre-bigdata | C |
| SRE-12 | Duplicate entries in a file | T1 | sup-s10, lc-15 | C | plus scr-35, devops#sre-files | C |
| SRE-13 | Parse a file; empty, huge, broken lines | T1 | devops#script, sup-scripts | C | plus devops#sre-files, devops#sre-bigdata | C |
| SRE-24 | NALSD: a real-time analysis service | T20 | devops#design names the method | S | devops#sre-nalsd (worked sums) | C |
| SRE-25 | Read a data CSV, process, print | T2 | sef-s04 | S | labs 5 | C |
| SRE-26 | Rewrite words by simple rules | T14 | nothing | S | labs 11, devops#sre-patterns | C |
| SRE-28 | File parsing with many follow-ups | T1 | sup-scripts Level 3, se#coding | C | plus devops#sre-files | C |
| SRE-31 | A hard grid search variant | T15 | lc-21 (other roles) | S | labs 10 (1,000 x 1,000), lc-infra-02 | C |
| SRE-32 | Words shared by several files, with files | T4 | nothing | S | labs 3, devops#sre-files, term inverted-index | C |
| SRE-34 | Explore a room with only move and turn | T15 | nothing | S | not covered: exploring with a robot interface | S |
| SRE-35 | Valid palindrome | T14 | one table line | S | labs 8, lc-infra-01 | C |
| SRE-36 | Two CSV files, compute, print | T2 | sef-s04 | S | labs 5, devops#sre-files | C |
| SRE-37 | Pipeline that upgrades the kernel on a fleet | T22 | devops#rollout | S | devops#sre-fleet | C |
| SRE-40 | Top N words with file and N as arguments | T4 | sef-s02, sup-s11 | C | plus labs 2, devops#sre-files model answer | C |
| SRE-41 | Missing file, fewer words than N, sort or heap | T4 | lc-20 (other roles) | S | devops#sre-files, labs 2, scr-33, scr-39 | C |
| SRE-42 | Count friend requests under age rules | T18 | counting only | S | devops#sre-patterns deep | C |
| SRE-43 | Systems round drifted to schema and socket calls | T24 | socket term, design#datamodel | S | devops#sre-kv (listen and backlog) | C |
| SRE-50 | Top 5 stories above a cutoff, with repeats | T4 | sef-s02, sup-s10 | C | plus labs 7 | C |
| SRE-54 | Design a message broker | T23 | design#queue | S | devops#sre-logpipe | C |
| SRE-55 | Easy two-pointer puzzle | T14 | one table line | S | devops#sre-patterns, lc-infra-01 | C |
| SRE-63 | Easy puzzle plus BFS or DFS | T15 | sef-s10, sef-s11 | C | plus labs 10 | C |
| SRE-64 | Design a code hosting site: load balancing and monitoring | T21 | network#lb, devops#alert | S | devops#sre-kv (balancing), devops#sre-metricsys | C |
| SRE-67 | Compress strings by a pattern, with edge cases | T14 | nothing | S | labs 11, devops#sre-patterns | C |
| SRE-68 | Count triangles in an array, slow then fast | T14 | nothing | S | devops#sre-patterns (tested code) | C |
| SRE-69 | Python internals: list or dict, collections, .pyc | T10 | web#code-python | S | devops#sre-patterns follow-ups and deep, lc-infra-09 | C |
| SRE-73 | A store for IP addresses | T19 | nothing | M | labs 14, lc-infra-06 | C |
| SRE-78 | Log parsing in bash and Python | T1 | devops#script, sup-scripts | C | unchanged | C |
| SRE-79 | Platform for an existing app | T21 | devops#design | C | plus devops#sre-logpipe, devops#sre-metricsys | C |
| SRE-82 | A grep of your own, built-in modules only | T5 | one table line | S | labs 4, devops#sre-files | C |
| SRE-86 | Design a service at scale | T20 | devops#design | S | devops#sre-nalsd | C |
| SRE-88 | In-memory TCP key-value server | T12 | nothing | M | devops#sre-kv (tested code) | C |
| SRE-93 | High-level design and low-level patterns | T24 | design method only | S | no text on low-level design patterns | S |
| SRE-99 | Algorithms mixed with log and financial data | T1 | devops#script, sup-s11, sef-s04 | C | unchanged | C |
| SRE-100 | Graph traversal | T15 | sef-s10, sef-s11 | C | plus lc-infra-07 | C |
| SRE-101 | An LRU cache | T17 | nothing | M | labs 13, lc-infra-03, term lru-cache | C |
| TAM-36 | Scaling out or up: load balancing and redundancy | T20 | nothing direct | S | devops#sre-nalsd (answer and follow-up) | C |
| TSEA-21 | A coding challenge after the recruiter screen | T1 | devops#coding, sup-s01 to sup-s16 | C | unchanged | C |
| TSEC-23 | Which language for a daily task | T7 | sup-scripts "The same in Python" | C | plus the cloud task card | C |
| TSEC-40 | Read and debug Python code | T9 | web#code-read, se#unfamiliar | C | unchanged | C |
| TSEC-42 | Online test: coding, DSA and more | T13 | devops#coding, se#algo | C | plus sup-scripts "Easy coding tasks" retagged | C |
| TSEC-43 | LeetCode basics and time complexity | T13 | big-o, lc-17 | C | plus lc-infra items | C |
| TSEC-49 | pandas on a log file | T11 | pandas for data roles only | S | scr-36 | C |
| TSEC-50 | Product of all numbers except this one | T14 | nothing | M | labs 15, lc-infra-05 | C |
| TSEC-51 | Can a string be rearranged into a palindrome | T14 | Counter only | S | devops#sre-patterns (tested code), lc-infra-08 | C |
| TSEC-55 | Database for a parking valet system | T25 | design#datamodel | C | unchanged | C |
| TSED-51 | Time complexity questions | T13 | big-o, scr-27 | C | plus every new answer states its cost | C |

## 4. Edits

| File | Item | What | Source keys or links |
|---|---|---|---|
| site/data/interview/devops-topics-5.js (new) | group rounds-sre | `G.topicGroups.push({ id: "rounds-sre", title: "SRE coding and design rounds" })` | |
| same | 27 sources | r-goog-dub, r-meta-int, r-meta-pe, r-meta-e5, r-medianet, r-pf-goog, r-pf-meta, r-aced-gq (reports, group "Reports from candidates and interviewers"); a-handsoff (AWS); p-basics, p-jobs (Prometheus); rfc9110, cap-12, wiki-ch (specifications); kafka-intro, nginx-up, man-grep, man-listen, py-argparse, py-bisect, py-ipaddr, py-itertools, py-sockserv, py-sys, py-exc, py-faq, py-modules (tools) | every page read on 2026-12-23, except the four LeetCode pages, which refuse automated reads; their content comes from the bank rows |
| same | sre-code | new topic, More: who asks puzzles and who asks scripts, with counts; chain of 3 | r-goog-dub r-meta-int r-meta-pe r-pf-goog r-pf-meta r-aced-gq e-apple1 e-blind e-bb e-etsy e-te r-medianet py-faq e-many-grade |
| same | sre-patterns | new topic, More: ten puzzles, ideas and costs, three tested answers, chain of 3, 3 deep points | e-bb py-coll py-heapq py-itertools py-bisect py-ipaddr py-sys py-exc py-faq py-modules |
| same | sre-files | new topic, More: seven follow-ups of file tasks, 3 commands, chain of 3 | r-meta-int r-meta-pe r-pf-goog e-etsy e-te py-argparse py-heapq py-coll man-uniq man-sort py-csv man-grep py-re bash-exit |
| same | sre-bigdata | new topic, More: memory, disk, many machines, a stream; chain of 3, 2 deep points | r-pf-goog r-goog-dub man-sort py-heapq sre-nalsd kafka-intro |
| same | sre-wildcard | new topic, Less: the four-step chain; chain of 2 | r-goog-dub py-itertools |
| same | sre-kv | new topic, Less: tested key-value server, proxy, balancing, consistent hashing, CAP; chain of 3 | r-medianet py-sockserv nginx-up wiki-ch cap-12 man-listen |
| same | sre-nalsd | new topic, More: the workbook's method, a worked estimate, scaling out or up; chain of 3, 2 deep points | sre-nalsd r-pf-goog a-static |
| same | sre-logpipe | new topic, More: agents, broker, readers, lag, cost; chain of 3 | r-pf-meta e-etsy kafka-intro |
| same | sre-metricsys | new topic, More: pull or push, series, missing data, Alertmanager; chain of 3 | e-blind e-etsy p-over p-jobs p-naming p-func p-basics p-am |
| same | sre-shortener | new topic, Less: numbers, codes, cache, 301 or 302; chain of 2 | rfc9110 |
| same | sre-fleet | new topic, Less: canary, waves, bake time, stop and go back; chain of 2 | r-meta-e5 a-handsoff w-canary |
| site/data/guide/support-interviews.js, sup-scripts | new card "Check a service, restart it, then schedule it" | More: 60-second answer, tested script, cron line with flock, Restart=on-failure, Level 3 with 5 follow-ups | man7 systemctl(1), systemd.service(5), crontab(5), flock(1) |
| same, sup-scripts | new card "Automate a cloud task with Python" | Less: 60-second answer, boto3 paginator code and the CLI line, Level 3 with 4 follow-ups | boto3 DescribeVolumes paginator, boto3 paginators guide, AWS CLI pagination, AWS CLI filtering |
| same, sup-scripts | "Check yourself" | new item: cron script or systemd | systemd.service(5) |
| same, sup-scripts | "sources" | 20 to 27 (the number of different https links now in the section) | |
| same, sup-scripts | "The same in Python", "Easy coding tasks" | tag changes, evidence sentence added (section 5) | |
| same, sup-labs | new card "5. The coding round: fifteen tasks with tests" | More: how to run, table of the 15 tasks, the cost of each script, links to the three DevOps topics | |
| same, sup-labs | "In one minute", "Check yourself" | one bullet on the coding round; one item on a missing file | |
| site/data/q/scripts.js | scr-30 to scr-39 | flock in cron, systemd Restart=, grep exit codes, heap or sort, sessions out of order, `sort | uniq -d`, pandas per minute, AWS CLI pages, `--filters` or `--query`, a missing file | flock(1), systemd.service(5), grep(1), heapq, datetime, uniq(1), pandas resample, AWS CLI pagination, AWS CLI filtering, Python exceptions |
| site/data/q/livecoding.js | lc-infra-01 to lc-infra-09 (roles support and devops) | two pointers, recursion limit on a grid, LRU, wildcard count, products without division, IP ranges with bisect, two BFS, palindrome by counts, list as a queue | stdtypes, exceptions, collections, itertools, bisect, MIT 6.006 lecture 9 (already a site source), Python design FAQ |
| site/data/t/scripts.js | two-pointers, lru-cache, inverted-index, sessionization, nalsd | new terms | |
| labs/support/coding_tasks.py, coding_answers.py (new), README.md | 15 tasks, 53 tests, model answers; README section 4 | `python3 coding_tasks.py --answers`: 53 passed, 0 failed. Without answers: 15 tasks not written yet, 0 failed | |

## 5. Tag changes

| Item | Old | New | Rows and evidence |
|---|---|---|---|
| guide sup-scripts, h3 "The same in Python" | Less important | More important | DEV-23 (shell then Python, DevOps), DEV-24 (AWS with Python, DevOps), TSEC-23 (which language, Microsoft support), TSEC-40 (read and debug Python, Google support), TSEC-49 (pandas on a log, Google support), SRE-78 (bash and Python, Etsy): 6 rows from at least 4 sources. Rule: 3 or more rows across 2 or more sources. |
| guide sup-scripts, h3 "Easy coding tasks: nine ideas that solve most of them" | Less important | More important | TSEC-42, TSEC-43, TSEC-50, TSEC-51 (Google technical support screens), TSED-51 (Redis): 5 rows from support screens at 2 employers, plus DEV-63. Same rule. |

New items, with the reason for each tag: sre-code, sre-patterns, sre-files, sre-bigdata, sre-nalsd, sre-logpipe and sre-metricsys are More (each has 3 or more rows across 2 or more sources, or is core in q-sre.md). sre-wildcard, sre-kv and sre-fleet are Less (one report each). sre-shortener is Less: no row asks for it; it stays as a warm-up, because the absence of reports is not proof. In the quiz, the support tag is More for lc-infra-01, lc-infra-05 and lc-infra-08 (the shapes reported in support screens), Less for the other puzzles.

## 6. Study these first

1. **File tasks that grow** (`interview.html?guide=devops#t-sre-files`, labs tasks 2 to 5). 17 rows, the most common practical shape, and the owner's strength in Python makes it the quickest win.
2. **Check a service, restart it, then schedule it** (`guide.html#sup-scripts`). Three DevOps reports, and the same cron, flock and systemd facts answer support and Linux follow-ups too.
3. **Puzzle or script** and **Ten puzzles for SRE screens** (`interview.html?guide=devops#t-sre-code`, `#t-sre-patterns`, labs tasks 8 to 15). 29 puzzle rows; the ten tasks cover the shapes, and saying the cost out loud is asked everywhere.
4. **Too big for one machine** (`#t-sre-bigdata`, labs task 1). The follow-up after almost every Google script, and the bridge to the design round.
5. **Design with numbers (NALSD)**, then **Design metrics and alerting** (`#t-sre-nalsd`, `#t-sre-metricsys`). Every infrastructure design round in the bank asks for sizes, and monitoring is part of most of them.

## Shared file changes for the coordinator

1. `site/data/files.js`: add `"data/interview/devops-topics-5.js",` right after `"data/interview/devops-topics-4.js",` (the file pushes a topic group into the one that devops-review.js creates, so it must load after the other devops topic files and before devops-deep.js).
2. `site/data/subjects.js`, subject `code-puzzle`: field `read`, add `devops#sre-patterns devops#sre-wildcard` at the end; add the field `term: 'lru-cache'` (without it, lru-cache falls to code-data by its first topic).
3. `site/data/subjects.js`, subject `scripts`: field `read`, add `devops#sre-files devops#sre-bigdata` at the end.
4. `site/data/subjects.js`, subject `rounds-devops`: field `read`, from `'devops#rounds'` to `'devops#rounds devops#sre-code'`.
5. `site/data/subjects.js`, group `design`, a new subject at the end of its list (after `design-live`):
   `{ id: 'design-infra', name: 'Infrastructure design for SRE rounds', can: 'Size a system out loud, design a log or metrics pipeline, and roll a change across a fleet.', read: 'devops#sre-nalsd devops#sre-logpipe devops#sre-metricsys devops#sre-fleet devops#sre-kv devops#sre-shortener', term: 'nalsd' }`
6. `site/data/paths.js`, DevOps family, round `design`: field `more`, from `['design-how', 'design-cloud', 'design-defend', 'survive', 'release']` to `['design-how', 'design-infra', 'design-cloud', 'design-defend', 'survive', 'release']`.
7. Then run `node tools/subject-picks.js` and `node check-data.js`.

Changes 1 to 6 were tried in memory only (a wrapper that patched the file text while check-data.js read it; no shared file was written). With them, check-data.js reported no problem in any of my items; the 3 problems left belonged to linux-topics-3.js, which another session is writing. With them, the new subject gets the 6 topics and the term nalsd, code-puzzle gets lc-infra-01 to lc-infra-09, two-pointers and lru-cache, and scripts gets scr-32 to scr-39, inverted-index and sessionization. scr-30 and scr-31 go to linux-logs (Logs and scheduled jobs) by its pattern, which fits them.

## 8. check-data.js and open items

`node check-data.js` on the files as they are now (2026-12-23), problems in my files only:

```
data/interview/devops-topics-5.js: not listed in data/files.js, so no page loads it
```

With files.js change 1 applied in memory, the 11 new topics report only `subjects: devops#sre-... belongs to no subject` (fixed by changes 2 to 5). Answer lengths, sources, terms, tables and writing rules passed. The other problems in the full run belong to other sessions (linux, network, support, db and devops monitoring items).

`node tools/subject-picks.js --check`: "site/data/picks.js is out of date". Expected: new quiz items and terms were added. It should be run after the shared changes (step 7), not before.

Open items:
- DEV-68 and DEV-70 stay Shallow: no medium-to-hard data structure practice and no simulation-style timed task. A future file could add three simulation tasks (a queue at a counter, an elevator, a rate limiter over time) with tests.
- SRE-34 stays Shallow: exploring an unknown grid through a robot interface (depth-first search with backtracking) has no practice item.
- SRE-93 stays Shallow: low-level design patterns such as Factory. Not written, because no primary source was checked for it in this pass.
- The new subject design-infra has no quiz questions yet. Design quiz items on sizing sums, consumer lag and the 301 or 302 choice would fit it.
- The four LeetCode report pages refuse automated reads (HTTP 403). Their counts and chains come from the bank rows, which other sessions read in a browser.

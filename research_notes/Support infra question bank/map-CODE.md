# Map: coding rounds and infrastructure design (LINUX rows with first tag code-algo, code-script, design or scale), 2026-12-23

Status: BEFORE scores written first (step 1). After scores, edits and tag changes follow below.

Scope: the 69 rows of bank-LINUX.tsv whose first tag is code-algo, code-script, design or scale. Related rows in other banks (ZH-02, SRE-89 to SRE-92, SRE-94, SRE-95) are not scored here, but their follow-ups were used for the chains.

## Before scores (step 1)

Covered 24, Shallow 37, Missing 8.

| Topic | Rows | Before C/S/M |
|---|---|---|
| T14 Two pointers and string tasks | ZH-03, ZH-09, SRE-26, SRE-35, SRE-55, SRE-01, SRE-67, SRE-68, TSEC-51, TSEC-50 | 1/8/1 |
| T1 Parse a log or file and count, with edge cases | DEV-23, DEV-83, SRE-13, SRE-28, SRE-78, SRE-99, SRE-12, ZH-13, TSEA-21 | 8/1/0 |
| T13 Algorithm puzzles in general: how often, level, complexity | ZH-14, DEV-63, DEV-68, DEV-70, TSEC-42, TSEC-43, TSED-51 | 5/2/0 |
| T15 Graph and grid search (BFS, DFS) | ZH-05, SRE-31, SRE-34, SRE-02, SRE-63, SRE-100 | 2/4/0 |
| T4 Top N words and counting tasks with arguments and errors | SRE-40, SRE-41, SRE-50, SRE-32 | 2/2/0 |
| T16 Wildcard match, generate, explosion, parallelize | SRE-03, SRE-04, SRE-05, SRE-06 | 0/0/4 |
| T20 Design with numbers: a service at scale, NALSD, scale out | SRE-24, SRE-86, DEV-18, TAM-36 | 1/3/0 |
| T2 Two CSV files, join and compute | ZH-04, SRE-25, SRE-36 | 0/3/0 |
| T7 Automate cloud tasks; shell or Python | DEV-24, DEV-52, TSEC-23 | 1/2/0 |
| T3 Check a service, restart it, schedule it | DEV-22, DEV-33 | 0/2/0 |
| T21 Platform design with load balancing and observability | SRE-79, SRE-64 | 1/1/0 |
| T24 Design drift: schema, sockets, low-level patterns | SRE-43, SRE-93 | 0/2/0 |
| T5 A small grep with built-in modules | SRE-82 | 0/1/0 |
| T6 Sessions per user from a log | ZH-01 | 0/1/0 |
| T8 PowerShell and git | DEV-55 | 1/0/0 |
| T9 Read and debug Python code | TSEC-40 | 1/0/0 |
| T10 Python internals | SRE-69 | 0/1/0 |
| T11 pandas on a log file | TSEC-49 | 0/1/0 |
| T12 TCP key-value server | SRE-88 | 0/0/1 |
| T17 LRU cache | SRE-101 | 0/0/1 |
| T18 Counting under rules | SRE-42 | 0/1/0 |
| T19 A store for IP addresses | SRE-73 | 0/0/1 |
| T22 Fleet-wide kernel upgrade | SRE-37 | 0/1/0 |
| T23 Message broker | SRE-54 | 0/1/0 |
| T25 Database design for an app | TSEC-55 | 1/0/0 |

Before, per row (site item before | score):
DEV-23 sup-scripts h3 "Count things in a log" + "The same in Python", devops#script | C. DEV-83 sup-scripts, scr-16 (largest files); no restart task | S. SRE-13 devops#script breaks, sup-scripts Level 3, scr-12, scr-28 | C. SRE-28 sup-scripts "Level 3: what they ask next", se#coding | C. SRE-78 devops#script, sup-scripts | C. SRE-99 devops#script, sup-s11, sef-s04 | C. SRE-12 sup-s10, lc-15 | C. ZH-13 devops#coding, devops#script | C. TSEA-21 devops#coding, sup-s01 to sup-s16 | C.
ZH-04, SRE-25, SRE-36: sef-s04 (join two lists), py-08 (DictReader); no two-file CSV join with a formula and its follow-ups | S.
DEV-22, DEV-33: linux#cron, linux topic on systemd Restart=, sup-s09; no check-and-restart script | S.
SRE-40 sef-s02, sup-s11, Counter.most_common | C. SRE-41 no missing-file handling, sort versus heap only in lc-20 (data-ai, solutions roles) | S. SRE-50 sef-s02 plus sup-s10 | C. SRE-32 no task for words across files | S.
SRE-82 devops#coding table names "write your own tail -n and uniq -c", nothing more | S. ZH-01 sessions only in SQL (scen/sql.js) | S.
DEV-24, DEV-52 no boto3 or AWS CLI automation task | S. TSEC-23 sup-scripts "When do you leave the shell and write Python?" | C. DEV-55 devops#windows, devops#git | C. TSEC-40 web#code-read, se#unfamiliar, lc-03, lc-08 | C. SRE-69 web#code-python (list, tuple, dict); nothing on collections speed or .pyc | S. TSEC-49 pandas exercises only for data roles, none on a log | S. SRE-88 nothing | M.
ZH-14, DEV-63, TSEC-42, TSEC-43, TSED-51: devops#coding, se#algo, sef-s01 to sef-s11, big-o, lc-17, scr-27 | C. DEV-68 (medium to hard) and DEV-70 (timed simulation tasks): no practice at that level or style | S.
SRE-01 sef-s08 (merge two sorted files) | C. ZH-03, SRE-35, SRE-55, SRE-68: two pointers from both ends only as one table line in sup-scripts | S. ZH-09, SRE-26, SRE-67: no string rewriting or compression task | S. TSEC-51 Counter exists, no task | S. TSEC-50 no prefix and suffix pattern | M.
SRE-63, SRE-100 sef-s10 (BFS), sef-s11 | C. ZH-05, SRE-31, SRE-34: grid search only in lc-21, roles data-ai and solutions | S. SRE-02 BFS exists, not two distance maps | S.
SRE-03 to SRE-06 nothing | M. SRE-101 nothing | M. SRE-42 counting pattern only | S. SRE-73 nothing | M.
DEV-18 design#app, devops#design | C. SRE-24, SRE-86: devops#design names NALSD, no worked capacity estimate | S. TAM-36 no scale up versus scale out text | S. SRE-79 devops#design | C. SRE-64 network#lb, devops#alert; no load balancing algorithms or monitoring design | S. SRE-37 devops#rollout (Kubernetes releases); no fleet waves | S. SRE-54 design#queue, Kafka terms; no broker design | S. SRE-43 socket term, design#datamodel | S. SRE-93 design method; no low-level patterns | S. TSEC-55 design#datamodel | C.

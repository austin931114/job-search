# How well the study site covers the Python, pandas and coding question bank

Checked 2026-12-23. Read only: no site file was changed.

**What was compared.** The 100 rows of `python-coding.md` in this folder, against the site's items for the roles analyst, bi-ae and data-ai (the inventory of 2026-12-23), plus every algorithm and coding item tagged for other roles (solutions, devops, support), because the bank's software engineer rows need them. Each candidate item was opened in `site/data/` and read in full before it was scored. The site was not run; scores rest on the text of the items.

**How each row was scored.**
- **Covered**: an item asks or explains the same skill with the same twist, and its answer reaches the depth asked, including the follow-ups the row reports (or, where it reports none, the usual follow-up chain in the bank's summary). Two or three items together count when each piece is taught explicitly.
- **Shallow**: the site has the topic (a term card, a definition question, a guide paragraph, an easier exercise) but not the depth: no worked case like the one asked, or the follow-ups are not answered.
- **Missing**: no item teaches the core skill. A generic follow-up that the site covers everywhere, such as "state the cost" or "how did you check the AI's code", does not lift a row from Missing to Shallow.
- **AI-assisted rows** are scored on the task underneath. Checking what an AI tool wrote is covered for every row by lc-11, dai-code-s05, sef-j03 and the guide section ai-rnd, so it is named only where it decides the score.
- **Role column.** Analyst titles need the tag analyst, analytics engineer titles bi-ae, and data engineer, AI engineer and software engineer titles data-ai (the software engineer job family on the start page uses the role data-ai, `site/data/paths.js`). The column names the best items when they lack that tag. "None" means the best item carries it; "n/a" is used for Missing rows.
- **Ids.** Quiz questions: py-, ae-py-, lc-, ait-, scr-, api-, spk-, llm-, ev-. Exercises: pd-, dai-code-s, sef-s, sef-b, sef-j, sup-s, ae-s. Guide sections: dai-py, dai-llm, dai-pipe, ai-rnd. Interview guide topics: guide#topic, for example se#algo. Term cards: their ids, such as sliding-window.
- **Not scored.** The 7 rows tagged `new:format-only` (PY-006, PY-008, PY-016, PY-017, PY-050, PY-099, PY-100) describe a round, not a problem. They are in the table but not in the counts.

## 1. Row by row

| Q-ID | Topic tag | Site items checked (ids) | Score | What is missing | Role tag missing on |
|---|---|---|---|---|---|
| PY-001 | ai-assisted-coding; new:parser | lc-11, dai-code-s05, sef-j03, pd-12 | Missing | No item writes a rule parser or evaluator: read a condition such as `amount > 100 and country == "US"`, keep the operators in a table (`{">": operator.gt}`), and add an operator by adding one entry. The first follow-up (how did you check the AI's code) is covered by lc-11 and dai-code-s05. | n/a |
| PY-002 | practical-build; python-api-pagination | dai-code-s04, dai-code-s02, lc-02 | Shallow | API calls are practiced, but the API's shape is always given in the exhibit. Missing: reading unfamiliar API docs under time, sending a file's data to the API, turning the answer into an output (here a drawn route), in parts that grow. | None (dai-code-s04 is data-ai) |
| PY-003 | python-debug-repo | lc-08, pd-09, pd-12, pd-13, se#unfamiliar | Shallow | Every practice project has one failing test. Missing: a project with several failing tests and how to triage them (run all, group by the line that fails, fix the shared cause first, rerun). Explaining each change is in the rubrics. | None |
| PY-004 | python-oop; new:in-memory-store | sef-s06 | Shallow | sef-s06 is one small class over a dict. Missing: a store class with several methods (add, get, delete, list by prefix or size), the choice of inner structures, and keeping it clean while the partner adds asks. | data-ai: sef-s06 is tagged solutions, devops |
| PY-005 | algo-design-lru-ratelimit | sup-s14, design#ratelimits, token-bucket, api-20, sef-s06 | Shallow | Pattern partly taught: sup-s14 checks a list of calls with a sliding window; design#ratelimits and the term token-bucket define a token bucket in one sentence. Missing: a `RateLimiter` class with `allow(key, now)`, a clock passed in for tests, fixed window versus sliding log versus token bucket in code, and cleanup of idle keys. | data-ai: sup-s14 (support, devops, solutions); design#ratelimits and token-bucket (solutions) |
| PY-006 | new:format-only | ai-rnd, se#assessment | Not scored | Format: online test of five questions and one puzzle. ai-rnd counts how often software engineer II loops start with an online test. | |
| PY-007 | python-oop | sef-s06, lc-06, dai-code-s05 | Shallow | Money in whole cents or `Decimal` is taught (lc-06, dai-code-s05). Missing: Account and Bank classes (deposit, withdraw, transfer, history, refused overdraft) and a requirement that changes mid-session, handled without a rewrite. | data-ai: sef-s06 is tagged solutions, devops |
| PY-008 | ai-assisted-coding; new:format-only | ai-rnd, lc-11 | Not scored | Format: short online test with AI allowed. ai-rnd lists who allows AI in which round. | |
| PY-009 | python-debug-repo; ai-assisted-coding | lc-08, pd-11, pd-12, py-03, py-05, lc-04, dai-code-s05 | Shallow | The traps that planted bugs use (mutable default, shallow copy, a list changed inside its loop, a zero read as false) are taught one at a time. Missing: one file of 100+ lines with about five planted bugs, a time budget, and the habit of fixing and saying each bug before hunting the next. | None |
| PY-010 | code-review | dai-code-s06, ae-des-05 | Shallow | Reviewing for bugs, the most important first, is practiced in dai-code-s06. Missing: a refactor for readability that keeps behavior (pin the current output with tests, then rename, remove repeated branches, replace an if chain with a lookup table) on a kata such as tennis scoring. | None (dai-code-s06 is data-ai, Less important) |
| PY-011 | new:numpy-vectorize | dai-py (speed order), ml-01 to ml-05 | Missing | No NumPy item: no broadcasting, no pairwise distances without loops, no `argmin` over an axis, no link from that to a matrix product in a forward pass. | n/a |
| PY-012 | practical-build; new:async-jobs | dai-code-s03, design#queue, long-running-operation | Shallow | asyncio concurrency is practiced (dai-code-s03); queues and "start now, ask for the result later" are explained (design#queue, the term long-running-operation). Missing: coding a job service: submit returns a job id at once, a background worker runs the slow call, a status call reads the job's state, failures and timeouts land in that state. | data-ai: design#queue and long-running-operation (solutions) |
| PY-013 | python-debug-repo; ai-assisted-coding | pd-12, dai-code-s05, ait-10, lc-08 | Shallow | Missing: a bug where a filter on the user id is dropped so that one user sees another's rows, and the reported follow-up: a test that seeds two users and checks that each sees only their own. The frontend half of a full-stack repo is not covered for these roles. | None |
| PY-014 | ai-assisted-coding; practical-build | lc-11, ai-rnd, dai-code-s02, pd-12 | Shallow | Missing: adding a feature to an existing app (route, model, tests) with an AI tool, and the design talk for refunds: partial refunds, never more than the charge, retries with one idempotency key, a record of each refund. dai-code-s02 covers retrying a charge only. | None |
| PY-015 | python-dicts-strings | sef-s03, pd-12, lc-09 | Shallow | Keeping only the digits of a string is taught (sef-s03). Missing: rules kept as data (type, allowed lengths, prefix ranges) so that a changed rule is one line, and matching by prefix range instead of an exact string. | data-ai: sef-s03 (solutions, devops); pd-12 is data-ai |
| PY-016 | new:format-only | ai-rnd, se#assessment | Not scored | Format: one simple CodeSignal problem. | |
| PY-017 | ai-assisted-coding; new:format-only | ai-rnd, se#aicoding, lc-11 | Not scored | Format: AI round graded on prompting, checking output and choosing what to keep. ai-rnd and se#aicoding describe exactly that. | |
| PY-018 | python-debug-repo; python-testing | lc-10, pd-09, pd-11, ae-py-01, trace-by-hand, se#unfamiliar | Covered | The method (run it, print or trace values on a tiny input, shrink the failing case) and writing your own tests are practiced in pd-09 and pd-11. | None (the term trace-by-hand is tagged solutions, devops, bi-ae only) |
| PY-019 | ai-assisted-coding | lc-11, dai-code-s05, sef-j03, ai-rnd | Covered | The usual chain is answered: check what the tool wrote (lc-11, ai-rnd), test both sides of a fix (dai-code-s05), explain every line (sef-j03). Practice where a requirement changes mid-round is thin. | None |
| PY-020 | ai-assisted-coding; code-review | ai-rnd, se#aicoding, ait-02, lc-11 | Covered | ai-rnd has the project walkthrough and "how do you check what they write"; se#aicoding answers "how much did the tool write" and asks for one real mistake the tool made. | None |
| PY-021 | new:algo-bits | none | Missing | Pattern not taught: no bit item (shift, XOR, `i ^ (i >> 1)`, or the reflect-and-prefix build of a Gray code). | n/a |
| PY-022 | new:algo-backtracking | lc-19 | Missing | Pattern not taught: no backtracking template (choose, recurse, undo), no palindrome check inside it. lc-19 covers only why recursion fails on cycles. | n/a |
| PY-023 | python-debug-repo; ai-assisted-coding | dai-code-s05, lc-08, lc-11 | Shallow | Judging an AI fix that makes a test pass is covered (dai-code-s05). Missing: steering an agent through several failing tests, reading each diff, and stopping it when it edits a test instead of the code. | None |
| PY-024 | algo-intervals; algo-heap | lc-16, sef-s05, sup-s13, lc-20, heap | Shallow | Pattern partly taught: merging after a sort by start (sef-s05) and a heap (lc-20). Missing: counting the most meetings at once, with a min-heap of end times or sorted +1 and -1 events, and the rule for a meeting that ends when another starts. | data-ai: sef-s05 (solutions, devops), sup-s13 (support, devops, solutions); lc-16 and lc-20 are data-ai |
| PY-025 | new:algo-binary-search | sef-s09, sup-s16, lc-18, binary-search, se#algo | Shallow | Pattern taught: halving with two borders (sef-s09 template, cue words in se#algo). Missing: treating an R x C matrix as one sorted list (`row, col = divmod(mid, C)`) and the empty matrix. | data-ai: sef-s09 (solutions, devops), sup-s16 (support, devops, solutions), binary-search (solutions, devops); lc-18 is data-ai but has no code |
| PY-026 | code-review | se#unfamiliar, lc-03, lc-08 | Shallow | Reading one function aloud (lc-03) and one failing path (lc-08) are practiced. Missing: mapping a whole repo in the first minutes (entry point, folders, one request traced end to end, where state lives) and explaining it without writing code. | data-ai: se#unfamiliar (solutions); lc-03 and lc-08 are data-ai |
| PY-027 | new:algo-recursion | lc-19 | Shallow | lc-19 explains RecursionError. Missing as a template: writing a recursive function (base case, smaller case, combine), memoization, and "can you do it without recursion?". | None (lc-19 is data-ai) |
| PY-028 | practical-build | web#code-python | Shallow | One guide line on FastAPI (a slow call inside `async def` blocks other requests). Missing: building a small API (routes, request and response models, a database session, one test with a test client) and working from docs for an older version. | data-ai: web#code-python is in the support guide |
| PY-029 | python-api-pagination; practical-build | dai-code-s02, dai-code-s04, dai-code-s06, design#ratelimits, design#queue | Shallow | The payment API patterns are covered one at a time (retries with one idempotency key, cursor pages, signed webhooks). Missing: wiring them into an existing backend in timed parts, and the scaling talk afterwards for this role. | data-ai: design#ratelimits, design#queue (solutions) |
| PY-030 | python-debug-repo; python-testing | pd-12, pd-11, pd-13, pd-09 | Covered | pd-12 has the whole chain: read the failing test, fix, add one new rule, and a test for it. | None |
| PY-031 | pandas-clean | pd-01 to pd-07, py-16 to py-20, pd-11, ae-s01 | Covered | Missing keys in groupby, NA strings, empty columns, explode, merge checks and pandas 3 traps are practiced with fixes. | None |
| PY-032 | python-api-pagination; new:asyncio | dai-code-s03, dai-py (GIL) | Covered | dai-code-s03: a semaphore, a timeout per call, errors kept per call, results in order from `gather`. | None |
| PY-033 | new:in-memory-store; python-oop | sef-s06 | Shallow | Expiry with a clock passed in, a common later stage, is in sef-s06. Missing: an in-memory store built in stages, each stage keeping the old tests green. | data-ai: sef-s06 (solutions, devops) |
| PY-034 | ai-assisted-coding; python-dicts-strings; new:reconcile | pd-04, pd-03, sef-s04, sef-s01, ae-q02 | Shallow | Reconciling on a shared key (unmatched on both sides, repeats, totals) is practiced in pd-04 and sef-s04. Missing: matching without a shared id, which receipts and card transactions usually lack: amount plus a date window plus a cleaned merchant name, one to one, with a list for a person to check. (That reading is an inference; the report gives only the topic.) | None (pd-04 is data-ai) |
| PY-035 | python-api-pagination; new:http-retries | dai-code-s04, dai-code-s02, sup-s15, lc-02, lc-19 | Shallow | Following next links, retries and a guard against a list that never ends are practiced. Missing: carrying auth headers or tokens from one response into later requests (the reported level 2), a visited set of URLs, and an error that says which URL failed. | data-ai: sup-s15 (support, devops, solutions); dai-code-s02 and dai-code-s04 are data-ai |
| PY-036 | python-debug-repo; python-oop | sef-s06, pd-12, pd-11 | Shallow | Fixing and extending a function is practiced. Missing: a bug in a class's state across methods (an attribute set in one method and read in another), then extending that class live without breaking its tests. | data-ai: sef-s06 (solutions, devops) |
| PY-037 | new:algo-tree | web#code-cs | Missing | Pattern not taught: no tree node class, no depth-first or level-order walk, no recursive height or path sum. web#code-cs names a tree only as a database index idea (support guide). | n/a |
| PY-038 | algo-hashmap | py-01, py-02, lc-13, lc-15, dai-py, sef-s01, se#algo | Covered | Pattern taught with cue words and a template (lc-15, dai-py "Three small algorithms", se#algo). | None |
| PY-039 | new:rag-from-scratch; algo-heap | dai-llm, llm-04, llm-08, ev-18, ev-19, lc-20 | Shallow | Chunking, overlap, BM25 and cosine similarity are explained (dai-llm), top k with a heap is in lc-20, recall at k in ev-18. Missing: writing it: overlapping chunks, a score per chunk (word overlap, TF-IDF or BM25), the top 3 with `heapq.nlargest`, recall checked on a few prompts. | None |
| PY-040 | algo-intervals | sef-s05, lc-16, sup-s13, se#algo | Covered | Pattern taught: cue words in se#algo, the template and the nested-interval trap in sef-s05, the sort order in lc-16. | data-ai: sef-s05 (solutions, devops) is the only code; lc-16 is data-ai |
| PY-041 | ai-assisted-coding; practical-build; python-testing | lc-11, dai-code-s05, se#aicoding, sef-s11, dai-code-s03 | Shallow | Planning with the tool and testing its output are covered. Missing: a small service with two endpoints (create a workflow, run it) and a store for its state, built in 45 minutes, with tests run before you say it works. | None |
| PY-042 | python-dicts-strings; new:validation | pd-12, ae-s01, sef-s03, lc-09 | Covered | Rules kept as data with a clear error for unknown input (pd-12), bad rows kept with reasons (ae-s01), and one added rule after the fix (pd-12). | None (pd-12 is data-ai) |
| PY-043 | python-debug-repo; ai-assisted-coding | pd-12, dai-code-s05, lc-11, ai-rnd | Covered | Fix one bug and add one feature with a test (pd-12), and check the tool's fix (dai-code-s05). Not on the site: the tip that the highest reasoning setting can run past the time limit. | None |
| PY-044 | practical-build; ai-assisted-coding | se#takehome, bi#takehome, ai-rnd, se#aicoding, ae-w02 | Covered | se#takehome covers scope, the README and the defense call; se#aicoding the questions on how AI was used. | data-ai: se#takehome and se#aicoding (solutions), bi#takehome and ae-w02 (bi-ae) |
| PY-045 | algo-hashmap; python-dicts-strings | py-01, lc-13, web#code-cs, dai-py (GIL) | Shallow | The array task is covered. The reported concept follow-ups are thin: deadlock and process versus thread are in web#code-cs (support guide); process scheduling, stack versus heap memory and a hash map versus a sorted map (Java TreeMap) are not on the site. | data-ai: web#code-cs (support) |
| PY-046 | python-dicts-strings | pd-12, sup-s14, sef-s01 | Shallow | Missing: several fraud rules applied to a stream of payments per merchant (an amount limit, a count in a time window, a repeated card), each returning which rule fired, kept in a list so that a new rule is one entry. sup-s14 has the time-window count only. | data-ai: sup-s14 (support, devops, solutions) |
| PY-047 | algo-hashmap; new:greedy | ae-py-02, lc-06 | Missing | Pattern not taught: no greedy settlement. A balance per account in a dict is taught (ae-py-02), but not pairing accounts above the target with accounts below it and moving the smaller gap each step. | n/a |
| PY-048 | algo-hashmap | lc-13, py-01, lc-17, scr-25, dai-py | Covered | Replacing a loop inside a loop with a dict or set, and saying the cost, is practiced (lc-13, lc-17). | None |
| PY-049 | python-dicts-strings; new:recursion-vs-stack | lc-19, sup-s12, stack-and-queue, py-12 | Shallow | Missing: flattening a nested list, recursively and with an explicit stack of iterators that keeps the order, plus tests for empty, deep and wrongly typed input. lc-19 shows the RecursionError; sup-s12 uses a stack for brackets. | data-ai: sup-s12 (support, devops, solutions), stack-and-queue (solutions, devops) |
| PY-050 | python-testing; new:format-only | lc-01, lc-10, sef-r02 | Not scored | Format: a small function in about 5 minutes; clarifying questions, edge cases, cost and a test plan. lc-01, lc-10 and sef-r02 practice that order. | |
| PY-051 | algo-graph-bfs; algo-hashmap | sef-s02, sef-s10, dai-sql-s01, ana-q02, bi#code | Shallow | Pattern partly taught: count, then sort by count and name (sef-s02); set differences; a SQL anti-join (dai-sql-s01). Missing: a two-hop walk over a dict of sets (followees of followees, minus yourself and those already followed), and the SQL version with a self-join plus an anti-join. | data-ai: sef-s02 and sef-s10 (solutions, devops); dai-sql-s01 is data-ai |
| PY-052 | algo-heap; pandas-groupby | lc-20, pd-15, dai-sql-s02, ana-q05, sef-s02 | Shallow | Taught for one list: a heap of size k (lc-20); per group in pandas (pd-15) and in SQL (dai-sql-s02). Missing: plain Python with one heap per category, and the tie-break inside the heap tuple (the smaller id must win, so push `(rating, -id)`), O(n log k). | None |
| PY-053 | python-etl-function; pandas-clean; python-testing | pd-06, py-11, pd-09, dai-pipe, dai-des-s04, cloud-12 | Shallow | Idempotent loads and partitions are explained for warehouses (dai-pipe, dai-des-s04, cloud-12); one row per key is in pd-09. Missing in Python: flattening a nested JSON column, writing Parquet partitioned by date that a rerun overwrites, dedup keeping the earliest ingest, unit tests of the transform. | None |
| PY-054 | python-etl-function; python-files-big | dai-des-s04, dai-pipe, dai-dbg-s01, dai-dbg-s03, dai-sql-s04, snow-02, pd-11, py-17, py-11 | Shallow | Most follow-ups are taught one by one: NULL versus zero (pd-11, py-17), safe reruns (dai-des-s04, pipe-01, snow-02), replays (dai-sql-s04), skew (dai-dbg-s03). Missing: one design for JSON Lines chat logs (a conversation table and a message table, a check of each line), dedup across files, and a reload that stays right when a conversation spans two days. | None |
| PY-055 | python-files-big; python-etl-function | lc-14, py-07, scr-12, sef-s08 | Shallow | Reading as a stream and keeping only small state is taught (lc-14, scr-12). Missing: reading Parquet in batches (`pyarrow.parquet.ParquetFile(...).iter_batches()`), dedup by a hash of the cleaned text, text cleaning rules, and a memory estimate. | None (lc-14 is data-ai) |
| PY-056 | pandas-merge; pandas-reshape; pandas-dates | pd-05, py-18, pd-14, pd-04, py-15, pd-02, py-17, ae-sql-s05 | Shallow | `pivot_table` with a named sum, months with `to_period`, merge checks are practiced. Missing: reading several CSV files into one frame (`glob` and `concat`), showing empty month and channel cells as 0 (`fill_value=0`, and a reindex for months with no rows at all), joining targets to compute the gap. | analyst: pd-05, py-18, pd-04, py-15, pd-02 and py-17 are tagged data-ai, bi-ae (only pd-14 to pd-16 carry analyst), and the analyst role has no Python topic |
| PY-057 | pandas-groupby | pd-15, pd-14, py-16, pd-07, lc-10 | Shallow | Missing: a success rate per group as the mean of a true or false column, the most common value with every tie returned, and the allocation part (expected value under uncertainty). lc-10 shows that `most_common` hides ties. | analyst: py-16 and pd-07 (data-ai, bi-ae); lc-10 (solutions, devops, bi-ae, data-ai) |
| PY-058 | algo-hashmap; algo-heap | sef-s02, bi#code, lc-20, dai-py | Covered | Pattern taught: the max per key in a dict, then sort by `(-value, name)` and slice; a slice handles fewer than 3 (sef-s02 tests an n larger than the parts). | data-ai: sef-s02 (solutions, devops), bi#code (bi-ae); dai-py has only the stable-sort idea |
| PY-059 | algo-hashmap; new:validation | lc-03, sup-s12, ae-s01 | Shallow | One value kept per key in a dict is taught (lc-03). Missing: a state per key (the last event of each book) checked on every event, the rule for a first event, and the O(n) time and space answer. | None |
| PY-060 | python-oop; python-dicts-strings | ae-py-02, py-02, lc-10, sef-s06 | Shallow | Counting with a dict is taught (ae-py-02). Missing: a parent class that builds the counts in `__init__`, a child that calls `super().__init__`, finding the top count by hand and returning every item that ties, then making the object from sample data. | bi-ae: no class item is tagged bi-ae (sef-s06 is solutions, devops) |
| PY-061 | python-api-pagination; python-etl-function | dai-code-s04, dai-code-s02, lc-02, py-09, py-11 | Covered | Calling an API, checking the status, reading the JSON and paging are practiced. | bi-ae: dai-code-s02 and dai-code-s04 are tagged data-ai, solutions; bi#code has no API task |
| PY-062 | algo-two-pointers-window | sef-s07, sup-s14, sliding-window, se#algo | Shallow | Pattern taught for a window that grows and shrinks (sef-s07, cue words in se#algo). Missing: a fixed window of k with a running sum, the best value started at the first window and not at 0 (so all-negative input works), and a k larger than the list. | bi-ae: sef-s07 (solutions, devops), sup-s14 (support, devops, solutions), sliding-window (solutions, devops) |
| PY-063 | pandas-groupby; new:pyspark | pd-14, pd-15, py-16, spk-04, spk-05 | Shallow | The pandas part (groupby and mean) is practiced. Missing: the same in PySpark (`df.groupBy(...).agg(F.avg(...))`) and when an interviewer would prefer Spark. The Spark items are support troubleshooting. | data-ai: spk-04 and spk-05 (support) |
| PY-064 | ai-assisted-coding; algo-graph-bfs; python-oop | lc-21, sef-s06, lc-11, se#aicoding | Shallow | Grid BFS for "does a path exist" is in lc-21. Missing: Robot and Grid classes driven by commands, several robots that block each other, maps from config, new requirements added without a rewrite. | data-ai: sef-s06 (solutions, devops), se#aicoding (solutions) |
| PY-065 | algo-design-lru-ratelimit; ai-assisted-coding | none | Missing | Pattern not taught: no LRU cache anywhere (an `OrderedDict` with `move_to_end` and `popitem(last=False)`, or a dict plus a doubly linked list), no design for a swappable storage backend. | n/a |
| PY-066 | python-files-big; ai-assisted-coding | devops#coding, py-deque, scr-07, lc-14 | Shallow | devops#coding suggests writing `tail -n` with `deque(maxlen=n)`, which still reads the whole file. Missing: the version that reads only the end (seek to the end, read blocks backward, count newlines). | data-ai: devops#coding (devops), scr-07 (support, devops); py-deque is data-ai |
| PY-067 | algo-graph-bfs | lc-21, sef-s10, breadth-first-search | Shallow | Pattern taught: BFS with a seen set (lc-21, sef-s10), cost O(V + E) in lc-21. Missing: counting components with an outer loop over every node, an undirected adjacency built both ways, and union-find as the other answer. | None (lc-21 is data-ai); sef-s10 and the term are solutions, devops |
| PY-068 | algo-design-lru-ratelimit | sef-s06, py-deque | Missing | Pattern not taught: no LRU with a hash map and a doubly linked list, no dry-run. Expiry by time to live with a clock passed in is in sef-s06 (solutions, devops), which helps with the follow-up only. | n/a |
| PY-069 | algo-heap | lc-20, heap | Shallow | Heaps are taught (lc-20). Missing: scheduling with a cooldown (a max-heap of remaining counts plus a waiting queue, or the counting formula with idle slots) and the edge case of a cooldown of 0. | None |
| PY-070 | algo-heap; algo-hashmap; new:greedy | ae-py-02, lc-20 | Missing | Pattern not taught: no debt settlement. Missing: net balance per person, then greedy matching with two heaps or a backtracking search for the fewest transfers, and why greedy is not always the fewest. | n/a |
| PY-071 | algo-design-lru-ratelimit | none | Missing | Same gap as PY-065 and PY-068: no LRU cache item. | n/a |
| PY-072 | algo-graph-bfs | sef-s11 | Covered | Pattern taught: sef-s11 builds the order from what is ready, raises on a cycle and names `graphlib.TopologicalSorter`. | data-ai: sef-s11 (solutions, devops); no data-ai item |
| PY-073 | algo-two-pointers-window | sef-s08 | Missing | Pattern not taught: two pointers that start at both ends and move inward (move the shorter line, and why that never skips the best answer). sef-s08 uses two positions on two sorted lists, a different pattern. | n/a |
| PY-074 | python-debug-repo; ai-assisted-coding | lc-08, pd-09, pd-12, dai-code-s05, web#code-read | Shallow | Same gap as PY-003, plus a full-stack app: tracing a bug from the page through the API to the store. | None |
| PY-075 | ai-assisted-coding; algo-graph-bfs | lc-21, sef-s10 | Shallow | BFS is taught (lc-21). Missing: a ring of hubs whose neighbors are `(i - 1) % n` and `(i + 1) % n`, the shorter way round, routes with several stops. | None |
| PY-076 | ai-assisted-coding; practical-build; python-dicts-strings | sef-s03, bi#code, lc-11 | Shallow | Grouping by a key is taught. Missing: reading changed files from git (`git diff --name-only` through `subprocess.run`), matching paths to owners with patterns (`fnmatch`, longest match wins), ranking reviewers. | data-ai: sef-s03 (solutions, devops), bi#code (bi-ae) |
| PY-077 | ai-assisted-coding; practical-build; algo-heap | dai-code-s03, design#queue, lc-20 | Shallow | A concurrency limit (dai-code-s03) and queues in design (design#queue) are covered. Missing: coding the scheduler (a priority queue of waiting tasks, a pool of workers, task states, a worker that fails). | data-ai: design#queue (solutions) |
| PY-078 | ai-assisted-coding; algo-graph-bfs; python-oop | sef-s11 | Shallow | Pattern taught for a fixed list (sef-s11). Missing: the same as a class whose state changes (`add_task`, `next_task`, `complete`), with a count of unmet needs per task and a heap of ready tasks. | data-ai: sef-s11 (solutions, devops) |
| PY-079 | ai-assisted-coding; algo-graph-bfs | lc-21 | Shallow | Grid BFS is taught (lc-21). Missing: BFS over states (cell plus keys held, often a bitmask), and the suffix problem (no suffix item on the site). | None |
| PY-080 | ai-assisted-coding; algo-graph-bfs | lc-21 | Shallow | Same gap as PY-079 on a line: the state is the position plus the keys held. | None |
| PY-081 | ai-assisted-coding; python-oop | py-logging, dai-py, sef-s02, sef-s06 | Shallow | Using `logging` and sorting by a key tuple are taught. Missing: designing a configurable logger class (levels, where output goes, format), and ranking cards with a rank lookup dict as the sort key. | data-ai: sef-s02 and sef-s06 (solutions, devops) |
| PY-082 | ai-assisted-coding; python-debug-repo; code-review | pd-12, dai-code-s05, sef-j03, se#unfamiliar, lc-11 | Covered | Adding a rule to a small unfamiliar project with a test (pd-12), checking the tool's change (dai-code-s05), explaining every line (sef-j03). | None (pd-12 and dai-code-s05 are data-ai) |
| PY-083 | ai-assisted-coding | dai-code-s06, ai-rnd, ana-stats | Shallow | Missing: checksums in code (`hashlib`, `zlib.crc32`, comparing file digests) and judging a feature rollout from data (one metric, the group with the feature against the group without). dai-code-s06 uses HMAC for signatures only. | data-ai: rollout reading is in ana-stats (analyst, bi-ae) |
| PY-084 | ai-assisted-coding; python-dicts-strings | sup-s11, py-11, scr-10 | Shallow | Parsing log lines is practiced. Missing: an inverted index (word to the sorted line numbers) so that a search returns lines in order, built as a chain of small transform steps. | data-ai: sup-s11 (support, devops, solutions), scr-10 (support, devops); py-11 is data-ai |
| PY-085 | ai-assisted-coding; algo-intervals; python-oop | sef-s05, sup-s13, sef-s06 | Shallow | Merging intervals and a small stateful class are taught. Missing: tracking each courier's working intervals, splitting time where the rate changes, and the cost of each delivery. | data-ai: sef-s05, sef-s06 (solutions, devops), sup-s13 (support, devops, solutions) |
| PY-086 | ai-assisted-coding; algo-intervals; python-oop | sef-s06, sef-s05 | Shallow | Same gap as PY-085, as a class that updates balances on each new record. | data-ai: sef-s05, sef-s06 (solutions, devops) |
| PY-087 | ai-assisted-coding; python-dicts-strings; new:reconcile | sef-s03, lc-05, pd-03, pd-04 | Shallow | A clean key on one field is taught (sef-s03, lc-05). Missing: matching on several keys (email or phone), joining chains of matches (A with B, B with C) by union-find, and rules for which source wins each field. | data-ai: sef-s03 (solutions, devops); lc-05 is data-ai |
| PY-088 | ai-assisted-coding; python-dicts-strings | py-02, sef-s02 | Shallow | Counter and sort keys are taught. Missing: classifying a hand from rank and suit counts, comparing hands by a tuple, and trying each possible unknown card with `itertools.combinations`. | data-ai: sef-s02 (solutions, devops); py-02 is data-ai |
| PY-089 | ai-assisted-coding; practical-build; python-oop | sup-s11, sef-s06, dai-code-s02 | Shallow | Fakes standing in for services are used in the dai-code exercises. Missing: a CLI with subcommands (`argparse`), one provider interface with two implementations, tests against fake providers. | data-ai: sup-s11 (support, devops, solutions), sef-s06 (solutions, devops) |
| PY-090 | ai-assisted-coding; python-oop; new:parser | pd-12, lc-11 | Missing | No rules engine: rule objects with one shared method, a registry built from config, results that name the rule that fired. pd-12's table of payment kinds is the nearest seed. | n/a |
| PY-091 | ai-assisted-coding; python-api-pagination | dai-code-s02, dai-code-s04, lc-02 | Covered | A POST with headers and JSON, status handling, retries with one key, and reading results back are practiced. | None |
| PY-092 | practical-build | lc-01, web#code-python, design#apidesign | Shallow | Asking the "product manager" what the field means is covered (lc-01). Missing: adding typed fields to an API response without breaking old clients (new fields optional, no renames), and a stub on the page that accepts them. | data-ai: web#code-python (support), design#apidesign (solutions) |
| PY-093 | practical-build; new:asyncio | dai-code-s03, web#code-python | Shallow | asyncio basics are covered. Missing: a streaming endpoint (an async generator sent as server-sent events or chunks), passing a model's token stream through, the client side. | data-ai: web#code-python (support) |
| PY-094 | new:asyncio; practical-build | dai-code-s03 | Shallow | dai-code-s03 notes that `wait_for` and `TaskGroup` cancel tasks. Missing: noticing that the client left, cancelling the work, handling `asyncio.CancelledError` with cleanup, passing the cancel to the upstream call. | None |
| PY-095 | python-oop; new:async-jobs | dai-py (structures table), py-deque, design#queue | Shallow | The costs of dict, deque and set are taught. Missing: choosing them for job states (a dict of job id to record, a deque of pending ids, a set of active ids, counts per request) and saying why. | data-ai: design#queue (solutions) |
| PY-096 | ai-assisted-coding; practical-build; python-oop | lc-01, lc-11, dai-code-s05, se#aicoding, sef-s06 | Shallow | Clarifying requirements and checking AI output are covered. Missing: a stateful scheduler with priorities (landings before takeoffs, one plane per runway at a time) built in steps. | None (lc-01 and lc-11 are data-ai) |
| PY-097 | ai-assisted-coding; practical-build | se#takehome, bi#takehome, ai-rnd, bi#code, dai-code-s05 | Covered | Planning a take-home, saying what the tool did, and a pull request that says what changed and how it was checked. | data-ai: se#takehome (solutions), bi#takehome and bi#code (bi-ae) |
| PY-098 | python-dicts-strings | ae-py-01, ae-py-02, bi#code, bi#q-code-1, ae-s01 | Covered | Loops and dicts at this level are practiced for bi-ae. | None |
| PY-099 | pandas-clean; new:format-only | bi#live, rounds-data | Not scored | Format: live Python or SQL on data, practical. bi#live covers the live round. | |
| PY-100 | python-oop; new:format-only | none | Not scored | Format: a LeetCode-hard problem and an object-oriented design part, for a senior title (the owner skips Senior titles). | |

### Algorithm rows: does the site teach the pattern or only one problem?

The owner is weak at LeetCode, so this asks whether an item shows how to recognize the pattern (cue words) and gives a template that fits many problems. se#algo (solutions guide) is the site's pattern page: eight rows of cue words, a first idea and the Python for it, and the advice "about 20 problems, not 300". The code-puzzle subject page shows it.

| Pattern | Cue words on the site | Template on the site | Bank rows | Verdict |
|---|---|---|---|---|
| Remember what you have seen (dict, set) | se#algo row 1, lc-15, dai-py | py-01, sef-s01, sup-s10 | PY-038, PY-045, PY-048, PY-058 | Taught |
| Count, then sort with a tie rule | se#algo row 2 | sef-s02, bi#code pattern 4 | PY-051, PY-058 | Taught (tags solutions, devops, bi-ae) |
| Sort by start, then one pass | se#algo row 4, lc-16 | sef-s05, sup-s13 | PY-040, PY-085, PY-086 | Taught |
| How many at once (meeting rooms) | none | none | PY-024 | Not taught |
| Sliding window | se#algo row 5 | sef-s07, sup-s14 | PY-062, PY-005 | Taught for a window that grows and shrinks; a fixed window of k is not shown |
| Two pointers from both ends | none | none | PY-073 | Not taught |
| Halve it (binary search) | se#algo row 6, lc-18 | sef-s09, sup-s16 | PY-025 | Taught; the 2D index mapping is not |
| Breadth-first search with a seen set | se#algo row 7, lc-21 | lc-21, sef-s10 | PY-064, PY-067, PY-075, PY-079, PY-080 | Taught; counting components and BFS over states are not |
| Topological order | only in sef-s11's hint | sef-s11 | PY-072, PY-078 | Template taught; no row in se#algo |
| A pile (stack) | se#algo row 8 | sup-s12 | PY-049 | Taught (tag support, devops, solutions) |
| Heap for the k largest | ai-rnd text only | lc-20 (quiz, code shown) | PY-039, PY-052, PY-058, PY-069, PY-077 | Template taught in one quiz; no row in se#algo, no exercise |
| Greedy settlement and scheduling | none | none | PY-047, PY-069, PY-070 | Not taught |
| Recursion and backtracking | none (lc-19 is about failure) | none | PY-022, PY-027, PY-049 | Not taught |
| Trees | none | none | PY-037 | Not taught |
| Bits | none | none | PY-021 | Not taught |
| LRU cache and rate limiter | token bucket defined in design#ratelimits | sup-s14 (sliding log, partly) | PY-005, PY-065, PY-068, PY-071 | Not taught (LRU); rate limiter partly |

## 2. Counts

**Overall (100 rows).** Covered 19, Shallow 62, Missing 12, not scored 7. Of the 93 scored rows, 20% are Covered, 67% Shallow and 13% Missing.

**By topic tag.** A row with several tags counts under each of them, with the row's score. `new:format-only` is left out.

| Topic tag | Scored rows | Covered | Shallow | Missing | Missing plus Shallow |
|---|---|---|---|---|---|
| ai-assisted-coding | 34 | 7 | 24 | 3 | 27 |
| python-oop | 14 | 0 | 13 | 1 | 14 |
| practical-build | 15 | 2 | 13 | 0 | 13 |
| python-dicts-strings | 12 | 2 | 10 | 0 | 10 |
| algo-graph-bfs | 8 | 1 | 7 | 0 | 7 |
| algo-heap | 7 | 1 | 5 | 1 | 6 |
| python-debug-repo | 10 | 4 | 6 | 0 | 6 |
| algo-hashmap | 8 | 3 | 3 | 2 | 5 |
| algo-design-lru-ratelimit | 4 | 0 | 1 | 3 | 4 |
| algo-intervals | 4 | 1 | 3 | 0 | 3 |
| pandas-groupby | 3 | 0 | 3 | 0 | 3 |
| python-api-pagination | 6 | 3 | 3 | 0 | 3 |
| python-etl-function | 4 | 1 | 3 | 0 | 3 |
| python-files-big | 3 | 0 | 3 | 0 | 3 |
| new:greedy | 2 | 0 | 0 | 2 | 2 |
| new:parser | 2 | 0 | 0 | 2 | 2 |
| algo-two-pointers-window | 2 | 0 | 1 | 1 | 2 |
| code-review | 4 | 2 | 2 | 0 | 2 |
| new:async-jobs | 2 | 0 | 2 | 0 | 2 |
| new:asyncio | 3 | 1 | 2 | 0 | 2 |
| new:in-memory-store | 2 | 0 | 2 | 0 | 2 |
| new:reconcile | 2 | 0 | 2 | 0 | 2 |
| python-testing | 4 | 2 | 2 | 0 | 2 |
| new:algo-backtracking | 1 | 0 | 0 | 1 | 1 |
| new:algo-bits | 1 | 0 | 0 | 1 | 1 |
| new:algo-tree | 1 | 0 | 0 | 1 | 1 |
| new:numpy-vectorize | 1 | 0 | 0 | 1 | 1 |
| new:algo-binary-search | 1 | 0 | 1 | 0 | 1 |
| new:algo-recursion | 1 | 0 | 1 | 0 | 1 |
| new:http-retries | 1 | 0 | 1 | 0 | 1 |
| new:pyspark | 1 | 0 | 1 | 0 | 1 |
| new:rag-from-scratch | 1 | 0 | 1 | 0 | 1 |
| new:recursion-vs-stack | 1 | 0 | 1 | 0 | 1 |
| new:validation | 2 | 1 | 1 | 0 | 1 |
| pandas-clean | 2 | 1 | 1 | 0 | 1 |
| pandas-dates | 1 | 0 | 1 | 0 | 1 |
| pandas-merge | 1 | 0 | 1 | 0 | 1 |
| pandas-reshape | 1 | 0 | 1 | 0 | 1 |

**Role tags.** In 44 of the 81 Covered or Shallow rows, the best item is not tagged for the row's role, almost always because the algorithm and class exercises (sef-s01 to sef-s11, sup-s10 to sup-s16) and the pattern terms are tagged solutions, devops or support. Both analyst rows lack analyst tags, and 3 of the 4 scored analytics engineer rows lack bi-ae tags on their best item.

**What the counts say.** Plain Python on data (dicts, files, pandas traps, merge checks), API calls, asyncio limits, debugging one failing test, and checking AI output are well covered. The gaps are what software engineer and AI engineer rounds build: small classes whose requirements grow, small services, LRU caches and rate limiters, and the algorithm patterns that have no template yet (heap scheduling, greedy settlement, both-ends pointers, recursion, trees).

## 3. Gaps, ranked by Missing plus Shallow rows

Each entry gives an opening question, deeper follow-ups that the reports show, a short correct answer at each level, where it belongs, and the subject id (from the SUB lines) it fits. The suggested tag follows the owner's More important, Less important, Can skip scale. After any change: `node tools/subject-picks.js`, then `node check-data.js`.

### 1. ai-assisted-coding (24 Shallow, 3 Missing)

Checking the tool's output is covered (lc-11, sef-j03, dai-code-s05, ai-rnd, se#aicoding). Missing is a practice task done with a tool while the requirement grows, on the kinds of tasks these rounds use.

- **Opening.** "With your AI tool, write `check(expense, rules)` that returns the rules an expense breaks. A rule looks like `{"field": "amount", "op": ">", "value": 500}`." Answer: write down the input, the output and three cases (one of them an edge) before asking the tool; keep operators in a table (`OPS = {">": operator.gt, "==": operator.eq}`), loop over the rules, return the ones that fail, and run the cases after each piece the tool writes.
- **Follow-up 1 (PY-001, PY-020).** "Which lines did the tool write, and how do you know they are right?" Answer: name the parts it wrote, the cases you ran before keeping them, and one suggestion you rejected, for example `eval` on the rule text, which would run any code someone puts in a rule.
- **Follow-up 2 (PY-001, PY-064, PY-065).** "New requirement: a rule can combine other rules with and or or." Answer: because rules are data, add one rule type that holds child rules and combines their results with `all()` or `any()`; the old tests pass unchanged, and you add tests for nesting.
- **Follow-up 3 (PY-043).** "Ten minutes left, and the tool is still working." Answer: stop it, keep the smallest version that passes, run the tests and say what is unfinished; a smaller request or a lower reasoning setting answers faster.
- **Where.** A new exercise in `site/data/scen/code.js` (type script, roles data-ai and solutions) with the requirement change as a second part; the reasoning-time tip in ai-rnd, section "The rules on AI tools" (`site/data/guide/ai-rounds.js`). Subject **ai-tools**. Suggested tag: More important (36 of 100 rows; in ai-rnd, all 12 software engineer II reports that allowed AI tools are from May 2026 or later).

### 2. python-oop (13 Shallow, 1 Missing)

The only class exercise is sef-s06, tagged solutions and devops.

- **Opening (PY-007).** "Write a Bank class: open an account, deposit, withdraw, transfer, list one account's history. Amounts are whole cents." Answer: a dict from account id to an account record (balance, list of entries); each method checks its input (the account exists, the amount is positive, there is enough money) and raises a clear error before changing anything; a transfer changes both balances only after both checks pass, and records an entry on each side.
- **Follow-up 1 (PY-007).** "New rule: savings accounts earn monthly interest, checking accounts do not." Answer: put the rule where it varies, in an account type with its own `monthly_interest()` (a subclass) or a rate passed in; the transfer code does not change and the old tests still pass; say how you round to whole cents.
- **Follow-up 2 (PY-060).** "A parent class counts items; a child returns the most frequent ones without `max()`." Answer: the child calls `super().__init__(items)` so the counts exist, loops once to find the top count, then returns every item with that count, so ties are kept; O(n).
- **Follow-up 3 (PY-033, PY-036).** "Add a time limit to each entry, and test it without waiting." Answer: pass `now` into each method, as sef-s06 does, store the end time, treat an expired entry as missing; the tests move the clock.
- **Where.** A new exercise in `site/data/scen/code.js` (roles data-ai, bi-ae, solutions); a quiz in `site/data/q/python.js` on `super().__init__` and on a list kept as a class attribute, which every instance shares; add data-ai and bi-ae to sef-s06. Subject **code-puzzle**. Suggested tag: More important for software engineer and AI engineer, Less important for analytics engineer.

### 3. practical-build (13 Shallow)

- **Opening (PY-012, PY-095).** "Build a small job service: `submit(payload)` returns a job id at once, a worker runs the slow call, `status(job_id)` says pending, running, done or failed." Answer: a dict from job id to a record (status, result, error, times), an `asyncio.Queue` of pending ids, and a few worker tasks that take an id, run the call with a timeout, and write the outcome into the record.
- **Follow-up 1 (PY-093).** "Send the result as it is produced instead of at the end." Answer: make the handler an async generator that yields each chunk as it arrives, and send it as a streaming response, for example server-sent events with the content type `text/event-stream`.
- **Follow-up 2 (PY-094).** "The user closes the tab." Answer: Starlette, which FastAPI uses, stops a streaming response when it sees the client disconnect, so the generator gets `asyncio.CancelledError` at its next `await`; clean up in `finally`, cancel the upstream call, and let the error go on.
- **Follow-up 3 (PY-029, PY-092).** "How does it scale, and how do you add a field without breaking clients?" Answer: move the queue and the job records out of process memory (a database or a message broker) so that several workers and restarts are safe; add response fields as optional and never rename or remove old ones.
- **Where.** A new exercise in `site/data/scen/code.js` built on the standard library with a fake model call, like `fake_pay.py` in dai-code-s02 (roles data-ai). Subject **code-data**, with a link from design-blocks. Suggested tag: More important for AI engineer, Less important for software engineer II.

### 4. python-dicts-strings (10 Shallow)

- **Opening (PY-015).** "Classify an ID by rules kept in a table: each type has allowed lengths and prefix ranges. Return the type, or None." Answer: keep only the digits, then go through the rules; a rule matches when the length is allowed and the first digits fall in one of its ranges (take as many digits as the range's bounds have, then compare as numbers); the first match wins, so order the table on purpose.
- **Follow-up 1 (PY-015, PY-042).** "The rules changed: a new range and a new length." Answer: edit the table, not the code, and add tests at both ends of the new range and one just outside it.
- **Follow-up 2 (PY-046).** "Flag payments with several fraud rules per merchant, and say which rule fired." Answer: each rule is a small function that takes a payment and that merchant's recent history and returns a reason or None; keep the rules in a list so a new one is one entry, and keep per-merchant history in a dict.
- **Follow-up 3 (PY-084).** "Search logs for a word and return the lines in order." Answer: build an inverted index once, a dict from each word to its line numbers in increasing order; a search is one lookup, and a search for two words intersects the two lists.
- **Where.** A new exercise in `site/data/scen/code.js`; add a rubric line to pd-12 ("add a new kind with one line"). Subject **code-data**. Suggested tag: More important.

### 5. algo-graph-bfs (7 Shallow)

- **Opening (PY-067).** "Count the groups of connected users from a list of friend pairs." Answer: build an adjacency dict in both directions, loop over every user, and start a BFS from each one not yet seen; each start is one group; O(V + E) time and memory.
- **Follow-up 1 (PY-079, PY-080).** "Fewest steps through a grid with doors that need keys." Answer: the state is (cell, keys held), with the keys as a bitmask; BFS over states with a seen set of states; a key changes the state, a door opens only if its bit is set; the work grows with cells times 2 to the power of the number of keys.
- **Follow-up 2 (PY-072, PY-078).** "Give an order of tasks that respects dependencies, then a class that hands out the next ready task." Answer: count the unmet needs of each task; tasks at 0 are ready; when one completes, lower the count of the tasks that need it; tasks left with none ready mean a cycle; in the class, keep ready tasks in a heap so `next_task()` costs O(log n).
- **Follow-up 3 (PY-051).** "Recommend accounts that my followees follow." Answer: for each followee, add their followees to a Counter, skip yourself and those you already follow, sort by `(-count, name)`; in SQL, a self-join of the follows table plus `NOT EXISTS` to drop accounts already followed.
- **Where.** Add data-ai to sef-s10, sef-s11 and breadth-first-search; new quiz items in `site/data/q/livecoding.js` (components, BFS over states) and one exercise in `site/data/scen/code.js` (the key and door grid); a "topological order" row in the se#algo table (cue words "before", "depends on", "prerequisite"). Subject **code-puzzle**. Suggested tag: More important for software engineer, Less important for AI engineer.

### 6. algo-heap (5 Shallow, 1 Missing)

- **Opening (PY-052).** "Top 3 items per category by rating; on a tie the smaller id wins." Answer: a dict from category to a min-heap of at most 3 tuples `(rating, -id)`; push each item and pop when the heap holds 4, so the root is always the weakest kept item; O(n log k); at the end sort each heap by rating down and id up.
- **Follow-up 1 (PY-069).** "Order tasks so that equal tasks are at least n slots apart, in the fewest slots." Answer: count each task; the answer is `max(len(tasks), (top - 1) * (n + 1) + ties)`, where top is the highest count and ties is how many tasks have it; a max-heap of counts plus a queue of tasks cooling down builds the order itself.
- **Follow-up 2 (PY-024).** "How many rooms do these meetings need?" Answer: sort by start, keep a min-heap of end times; for each meeting, pop the root if it ended at or before this start, then push this end; the heap's size at the end is the answer; O(n log n).
- **Follow-up 3 (PY-077).** "Tasks keep arriving with priorities; workers take the most urgent." Answer: a heap of `(priority, arrival_number, task)`; the arrival number breaks ties, so equal priorities stay first in, first out and Python never has to compare two tasks.
- **Where.** Deepen lc-20 (per group, tie-break in the tuple); new quiz items in `site/data/q/livecoding.js`; one exercise in `site/data/scen/code.js`; a heap row in se#algo (cue words "the k largest", "the next most urgent", "how many at once"). Subject **code-puzzle**. Suggested tag: More important for software engineer.

### 7. python-debug-repo (6 Shallow)

- **Opening (PY-003, PY-009, PY-074).** "A 150-line project has 4 failing tests of 30 and some planted bugs. 40 minutes." Answer: run the whole suite once, read each failure from the bottom, group them by the line where they fail; fix the cause that breaks the most tests first, rerun after every fix, and say each fix out loud before the next.
- **Follow-up 1 (PY-013).** "Do the tests cover the case that hid this bug?" Answer: usually not; here the tests had one user, so a dropped user filter could not fail; add a test with two users that checks each sees only their own rows.
- **Follow-up 2 (PY-023).** "The AI agent made the suite green by changing a test." Answer: reject it unless the test contradicts the spec; read the diff, ask for a fix in the code, keep the original test.
- **Follow-up 3 (PY-009).** "You found 4 of 5 bugs and time is up." Answer: say which you fixed, how you checked each, and where you would look next; in the Bloomberg report, 4 was enough to pass.
- **Where.** A new exercise in `site/data/scen/code.js` with setup files like pd-12's but several bugs (roles data-ai). Subject **code-read**. Suggested tag: More important.

### 8. algo-hashmap (3 Shallow, 2 Missing)

- **Opening (PY-047).** "Each account must end with exactly $100. List the transfers." Answer: work in cents and compute each account's gap from 10,000; if the gaps do not add up to 0, it cannot be done; pair the largest surplus with the largest shortfall, move the smaller of the two amounts, and repeat.
- **Follow-up 1 (PY-070).** "Now settle a group's debts with the fewest transfers." Answer: net each person's balance first; greedy pairing needs at most one transfer fewer than the number of people with a balance, but it is not always the fewest; the fewest needs a search (backtracking over who pays whom, skipping settled people), which is fine for about 10 people.
- **Follow-up 2 (PY-059).** "Check that each book's events alternate checkout and return, starting with a checkout." Answer: a dict from book to its last event; an event is wrong if it repeats the last one, or if a book's first event is a return; one pass, O(n) time, memory for one entry per book.
- **Follow-up 3 (PY-045).** "Hash map or sorted map?" Answer: a hash map (Python dict, Java HashMap) finds a key in O(1) on average and keeps no sorted order; a sorted map (Java TreeMap, a balanced tree) keeps keys in order at O(log n) a step, which answers "the next key above x"; Python has no built-in one, so use `bisect` on a sorted list.
- **Where.** New quiz items in `site/data/q/livecoding.js`; one settlement exercise in `site/data/scen/code.js`. Subject **code-puzzle**. Suggested tag: More important (settlement Less important).

### 9. algo-design-lru-ratelimit (1 Shallow, 3 Missing)

The single most repeated named problem for software engineer rows, and nothing on the site teaches the LRU cache.

- **Opening (PY-065, PY-068, PY-071).** "Build an LRU cache with `get` and `put` in O(1)." Answer: an `OrderedDict`: on `get`, `move_to_end(key)`; on `put`, set it and move it to the end, and when over capacity, `popitem(last=False)` drops the least recently used; by hand, a dict from key to node plus a doubly linked list with dummy head and tail nodes.
- **Follow-up 1 (PY-068).** "Add expiry by time to live." Answer: store `(value, expires_at)`; an expired entry counts as missing on `get` and is deleted; pass the clock in, as sef-s06 does, so tests can move it.
- **Follow-up 2 (PY-065).** "Make capacity configurable and the storage swappable." Answer: take capacity in the constructor and let the cache talk to a small storage interface (`get`, `set`, `delete`); a dict store and a fake for tests both fit, and no cache code changes.
- **Follow-up 3 (PY-005).** "Write a rate limiter: at most N calls per key per minute." Answer: a token bucket per key: store the tokens and the last time; on each call add `elapsed * rate` tokens up to the capacity, allow the call if at least one is left and take it; this allows short bursts; a sliding log (a deque of times per key, as in sup-s14) is exact but uses more memory.
- **Where.** A new exercise in `site/data/scen/code.js` and two quiz items in `site/data/q/livecoding.js`. Subject **code-puzzle** (rate limiter linked from design-blocks). Suggested tag: More important for software engineer.

### 10. algo-intervals (3 Shallow)

- **Opening (PY-024).** "What is the largest number of bookings at the same moment?" Answer: turn each booking into (start, +1) and (end, -1), sort so that an end comes before a start at the same time (the tuple order does it, since -1 sorts first), walk them with a running count, and keep the largest count.
- **Follow-up 1 (PY-085, PY-086).** "Track each courier's working intervals as records arrive, and the cost of each delivery." Answer: per courier, keep the intervals sorted and merged on insert (as sef-s05 merges); a delivery's cost is its time times the rate in force, so split the time where the rate changes.
- **Follow-up 2.** "A new record overlaps one already stored." Answer: say the rule (reject, merge or count once) and test touching, nested and identical intervals.
- **Where.** Add data-ai to sef-s05; the event sweep as a quiz in `site/data/q/livecoding.js` after lc-16. Subject **code-puzzle**. Suggested tag: Less important (More important for software engineer II).

### 11. pandas-groupby (3 Shallow)

- **Opening (PY-057).** "Success rate per group, and the most common outcome with ties kept." Answer: `df.groupby("group")["success"].mean()` on a true or false column gives the rate; for the mode, `counts = df["outcome"].value_counts()`, then `counts[counts == counts.max()]` keeps every tie (`Series.mode()` also returns all of them).
- **Follow-up 1 (PY-063).** "Write it in PySpark." Answer: `from pyspark.sql import functions as F`, then `df.groupBy("group").agg(F.avg(F.col("success").cast("int")).alias("rate"))`; Spark plans it and runs only when an action such as `show()` asks for the result.
- **Follow-up 2 (PY-052).** "Top 3 per group." Answer: add up first, sort by group, by the value downward and by a tie column, then `groupby("group").head(3)`, as in pd-15.
- **Where.** A new exercise in `site/data/scen/pandas.js` with roles analyst, bi-ae and data-ai; a PySpark quiz in `site/data/q/spark.js` tagged data-ai. Subject **code-data** (the PySpark item: **stream**). Suggested tag: More important for analyst online tests, Less important for data engineer.

### 12. python-api-pagination (3 Shallow)

- **Opening (PY-035).** "From a start URL, follow each response's next link until you reach the exit URL." Answer: a loop with a visited set (stop on a repeat), a timeout on every call, retries only for timeouts, 429 and 5xx with a growing wait, and an error that names the URL and status for anything else.
- **Follow-up 1 (PY-035, level 2).** "Some responses give you a token that later requests must send." Answer: keep one headers dict for the session and update it from each response before the next call; never print or log the token.
- **Follow-up 2 (PY-002).** "Here are the API's docs; you have 30 minutes." Answer: read the auth, one endpoint, the error format and the limits first; make one call by hand and print the answer before writing the loop.
- **Follow-up 3 (PY-029).** "How would this scale?" Answer: fewer calls (batches, only what changed), one place that counts against the rate limit, and a queue for work nobody waits for.
- **Where.** A new exercise in `site/data/scen/code.js` with a fake local server like dai-code-s02's; add data-ai to sup-s15. Subject **code-data**. Suggested tag: More important for AI engineer and analytics engineer (the Instacart candidate failed on this part).

### 13. python-etl-function (3 Shallow)

- **Opening (PY-053).** "Flatten a nested JSON properties column into fields, keep one row per (user, event, time) with the earliest ingest, and write Parquet with one folder per date." Answer: `pd.json_normalize` (or a small recursive flatten) turns nested keys into columns such as `properties.plan`; sort by ingest time, `drop_duplicates(subset=[...], keep="first")`; write partitioned by the event date.
- **Follow-up 1.** "The job reruns for a day after late events arrived." Answer: replace that date's partition as a whole instead of appending (for example pyarrow's `write_dataset(..., existing_data_behavior="delete_matching")`), and reprocess the last few days to catch late events.
- **Follow-up 2 (PY-054).** "A conversation spans two days." Answer: partition and dedupe by message time and message id, not by conversation, so reloading either day replaces only its own messages.
- **Follow-up 3.** "Test it." Answer: keep flatten and dedupe as pure functions with parametrized tests (missing key, null, a nested list); write to pytest's `tmp_path` and run the job twice to show the output does not change.
- **Where.** A new exercise in `site/data/scen/pandas.js` (area pandas; as that file notes, answers that were not run must say they follow the documented behavior). Subject **pipes**. Suggested tag: More important for data engineer.

### 14. python-files-big (3 Shallow)

- **Opening (PY-066).** "Write `tail -n` for a 50 GB log." Answer: the first version keeps lines in `deque(maxlen=n)`, which needs little memory but reads the whole file; the better one opens the file in binary, seeks to the end, reads blocks backward and counts newlines until it has n lines, then decodes only that part.
- **Follow-up 1.** "Fewer than n lines, or no newline at the end?" Answer: stop at the start of the file and return what you have; a missing final newline must not lose the last line.
- **Follow-up 2 (PY-055).** "Clean a million documents in Parquet in one pass within a memory budget." Answer: read in batches with `pyarrow.parquet.ParquetFile(path).iter_batches(batch_size=...)`, clean each batch, keep a set of short hashes of the cleaned text (not the texts) to drop exact repeats, write each batch out; memory is one batch plus the set.
- **Follow-up 3.** "Near-duplicates too?" Answer: exact hashes miss them; normalize first (case, spaces), or use MinHash with locality-sensitive hashing, and say the cost.
- **Where.** A new exercise in `site/data/scen/code.js` (roles data-ai). Subject **scripts**. Suggested tag: Less important.

### 15. new:greedy (2 Missing)

The settlement additions under algo-hashmap (opening and follow-up 1) and the task scheduler under algo-heap (follow-up 1) cover both rows. Put the settlement exercise in `site/data/scen/code.js`, subject **code-puzzle**. Suggested tag: Less important.

### 16. new:parser (2 Missing)

- **Opening (PY-001).** "Evaluate a rule written as text, such as `amount > 100 and country == "US"`, against a record." Answer: split the text into tokens, parse with one function per level (or calls and, and calls comparison), build a small tree, and evaluate it with an operator table; never pass rule text to `eval`.
- **Follow-up 1 (PY-001).** "Add an operator such as `in`." Answer: one entry in the operator table and one token rule, plus tests for it; nothing else changes.
- **Follow-up 2.** "Parentheses, and bad input." Answer: the lowest level reads `( ... )` by calling the top level again; an error names the position of the bad token.
- **Follow-up 3 (PY-090).** "Make it a rules engine over expenses that says which rule fired." Answer: each rule is an object with a name and a `check(expense)` method that returns a reason or None; a registry builds rules from config; the engine returns every reason, so a new rule type is one class.
- **Where.** A new exercise in `site/data/scen/code.js`. Subject **code-puzzle**. Suggested tag: Less important.

### 17. algo-two-pointers-window (1 Shallow, 1 Missing)

- **Opening (PY-062).** "Largest sum of any k consecutive numbers; some can be negative." Answer: add up the first k, then slide: add the new item and subtract the one that left; start the best at the first window's sum, not 0, so all-negative input works; O(n) time, O(1) memory.
- **Follow-up 1.** "k is 0, or larger than the list." Answer: say the rule (raise or return None) and test both.
- **Follow-up 2 (PY-073).** "Largest area between two vertical lines." Answer: start at both ends; the area is the shorter line times the distance; move the shorter side inward, because any pair that keeps it is narrower and no taller; O(n).
- **Where.** Two quiz items in `site/data/q/livecoding.js`; add data-ai and bi-ae to sef-s07 and sliding-window; a "both ends" row in se#algo (cue words "a pair", "two ends", "largest area"). Subject **code-puzzle**. Suggested tag: Less important.

### 18. code-review (2 Shallow)

- **Opening (PY-010).** "Refactor this working but messy scoring function without changing what it does." Answer: first pin the current behavior with tests, odd cases included; then change in small steps (names, repeated parts pulled out, a long if chain turned into a lookup table) and run the tests after each.
- **Follow-up 1.** "What would you leave alone?" Answer: behavior and the names that callers use; raise anything else with the author instead of changing it.
- **Follow-up 2 (PY-026).** "Walk me through this repo you have never seen." Answer: the entry point and how it runs, the folders and what each owns, one request traced from input to output, where state is stored, how it is tested, and what you have not read yet.
- **Where.** A new exercise in `site/data/scen/code.js` (a refactor whose tests must stay green). Subject **code-read**. Suggested tag: Less important.

### 19. new:async-jobs (2 Shallow) and 20. new:asyncio (2 Shallow)

The job service under practical-build (opening and follow-ups 1 and 2) covers PY-012, PY-093, PY-094 and PY-095. For PY-095 alone, add a quiz to `site/data/q/python.js`: "Which structures for pending, active and done jobs?" Answer: a dict from job id to its record, a deque (or `asyncio.Queue`) of pending ids, a set of active ids, and a dict from request id to its job ids so you know when a request is finished. Follow-up: "And after a restart?" Answer: memory is lost, so keep the records in a database. Subject **code-data**. Suggested tag: Less important.

### 21. new:in-memory-store (2 Shallow)

- **Opening (PY-004, PY-033).** "Build an in-memory store with `set(key, field, value)`, `get(key, field)` and `delete(key, field)`." Answer: a dict of dicts; `get` returns None for a missing key or field; `delete` returns whether something was removed.
- **Follow-up 1.** "List the fields of a key that start with a prefix, in order." Answer: filter the inner keys with `startswith` and sort them; O(m log m) for m fields.
- **Follow-up 2.** "Values can expire." Answer: store `(value, expires_at)`, pass `now` into every call, treat an expired value as missing (as sef-s06 does).
- **Follow-up 3.** "Save a snapshot and restore it later." Answer: save a deep copy; say whether time keeps running while the snapshot waits, and recompute expiry times on restore if it does not.
- **Where.** A new exercise in `site/data/scen/code.js`, each part keeping the old tests green. Subject **code-puzzle**. Suggested tag: More important for AI engineer (staged online tests).

### 22. new:reconcile (2 Shallow)

- **Opening (PY-034).** "Match receipts to card transactions when they share no id." Answer: clean the merchant names; make candidate pairs with the same amount and dates a few days apart; score each pair (date gap, name similarity with `difflib.SequenceMatcher(None, a, b).ratio()`); take the best pairs first so each receipt and each transaction is used once; send the rest to a person.
- **Follow-up 1 (PY-087).** "Merge person records from three sources where email or phone can match." Answer: clean each key, link records that share any key, join linked groups with union-find so that A with B and B with C end in one group, then pick each field by a rule (newest, or the most trusted source).
- **Follow-up 2.** "How do you know the matching is right?" Answer: count matched, unmatched and ambiguous on each side, check that totals add up, and check a sample by hand.
- **Where.** A new exercise in `site/data/scen/code.js`; add data-ai to sef-s03. Subject **reconcile**. Suggested tag: Less important.

### 23. python-testing (2 Shallow)

- **Opening (PY-053).** "Write tests for a function that flattens nested JSON records." Answer: keep the function pure and use `pytest.mark.parametrize` for the cases: empty input, one level, deep nesting, a missing key, a list inside.
- **Follow-up 1.** "Test the part that writes files." Answer: pytest's `tmp_path` fixture gives a temporary folder; write, read back, compare.
- **Follow-up 2.** "Prove that a rerun is safe." Answer: run the job twice on the same input in the test and assert that the output is unchanged.
- **Follow-up 3 (PY-041).** "Test an API you built." Answer: call it through a test client or a fake, and check a success, a bad input (400) and a missing item (404).
- **Where.** Deepen py-12 and add a `tmp_path` quiz to `site/data/q/python.js`. Subject **code-read**. Suggested tag: Less important.

### 24. new:algo-backtracking (1 Missing)

- **Opening (PY-022).** "List every way to split a string into palindromes." Answer: `def go(start, path)`: if `start == len(s)`, save a copy of `path`; otherwise for each end after start, if `s[start:end]` reads the same backward, append it, call `go(end, path)`, then pop it (choose, recurse, undo).
- **Follow-up 1.** "What does it cost?" Answer: up to 2 to the power n - 1 splits, so it is exponential; a table of which slices are palindromes, filled once, saves the repeated checks.
- **Follow-up 2.** "Only the fewest pieces?" Answer: that is a shortest-path or dynamic programming question, not a full search.
- **Where.** A quiz in `site/data/q/livecoding.js`. Subject **code-puzzle**. Suggested tag: Less important.

### 25. new:algo-bits (1 Missing)

- **Opening (PY-021).** "List the n-bit Gray code, where each number differs from the last in one bit." Answer: `[i ^ (i >> 1) for i in range(1 << n)]`.
- **Follow-up 1.** "Why does it work?" Answer: going from i to i + 1 flips a block of low bits, and XOR with the shifted value cancels all of that block but its top bit; the other build reflects the list for n - 1 bits and sets the top bit on the reversed half.
- **Follow-up 2.** "Check it." Answer: for each neighbor pair, `bin(a ^ b).count("1") == 1`, and the list has 2 to the power n distinct values.
- **Where.** A quiz in `site/data/q/livecoding.js`. Subject **code-puzzle**. Suggested tag: Can skip.

### 26. new:algo-tree (1 Missing)

- **Opening (PY-037).** "Return the depth of a binary tree." Answer: `depth(None)` is 0, otherwise `1 + max(depth(node.left), depth(node.right))`; O(n) time and O(h) stack for height h.
- **Follow-up 1.** "Without recursion." Answer: BFS with a deque, one level at a time, counting levels.
- **Follow-up 2.** "Print it level by level." Answer: BFS; for each level take `len(queue)` nodes, then their children.
- **Where.** A quiz in `site/data/q/livecoding.js` and one exercise in `site/data/scen/code.js`. Subject **code-puzzle**. Suggested tag: Less important.

### 27. new:numpy-vectorize (1 Missing)

- **Opening (PY-011).** "Label 1,000 query points by their nearest of 10,000 labeled points, with no Python loop." Answer: squared distances are `(Q**2).sum(1)[:, None] - 2 * Q @ X.T + (X**2).sum(1)[None, :]`, then `labels[d.argmin(axis=1)]`.
- **Follow-up 1.** "Why not `Q[:, None, :] - X[None, :, :]`?" Answer: it builds a 1,000 by 10,000 by D array and can run out of memory; the matrix product form needs only 1,000 by 10,000, and you can process the queries in chunks.
- **Follow-up 2.** "Write it as a network's forward pass." Answer: the nearest point maximizes `2 q.x - |x|^2`, which is a linear layer with weights 2X and bias minus the squared norms, followed by argmax; a softmax in place of argmax gives a soft version.
- **Where.** Quiz items in `site/data/q/python.js`. Subject **ml**. Suggested tag: Less important (one OpenAI row).

### 28. new:algo-binary-search (1 Shallow)

- **Opening (PY-025).** "Find a target in a matrix whose rows are sorted and each row starts above the last row's end." Answer: treat it as one sorted list of R x C items and binary search an index i with `row, col = divmod(i, C)`; O(log(R x C)).
- **Follow-up 1.** "Rows and columns sorted, but rows do not continue each other." Answer: start at the top right; move left when the value is too big, down when it is too small; O(R + C).
- **Follow-up 2.** "Empty matrix." Answer: return False before reading the row length.
- **Where.** A quiz in `site/data/q/livecoding.js`; add data-ai to sef-s09 and binary-search. Subject **code-puzzle**. Suggested tag: Less important.

### 29. new:algo-recursion and 33. new:recursion-vs-stack (1 Shallow each)

- **Opening (PY-049).** "Flatten a list nested to any depth, keeping the order." Answer: for each item, extend the result with `flatten(item)` if it is a list, else append it; time grows with the total number of items.
- **Follow-up 1.** "The nesting can be 100,000 deep." Answer: recursion stops at Python's limit (1,000 frames by default), so use an explicit stack of iterators: push `iter(lst)`, take `next` from the top, push a new iterator for a list, pop an iterator when it is used up; the order stays the same.
- **Follow-up 2.** "Tests?" Answer: empty, already flat, very deep, and a wrong type such as a dict, with the rule said out loud (raise `TypeError` or treat it as a value).
- **Follow-up 3 (PY-027).** "Your recursion repeats work." Answer: cache results with `functools.cache` when the same arguments come back.
- **Where.** A new exercise in `site/data/scen/code.js`; add the explicit-stack fix to lc-19's explanation. Subject **code-puzzle**. Suggested tag: Less important.

### 30. new:http-retries (1 Shallow)

Covered by the crawler under python-api-pagination (opening and follow-up 1). Subject **code-data**.

### 31. new:pyspark (1 Shallow)

Covered by follow-up 1 under pandas-groupby. Subject **stream**.

### 32. new:rag-from-scratch (1 Shallow)

- **Opening (PY-039).** "For each prompt, return the 3 most relevant chunks, with your own chunking and scoring." Answer: split each document into word windows with overlap (for example 200 words, 50 shared with the next), score each chunk against the prompt with TF-IDF or BM25 built from Counters, and keep the top 3 with `heapq.nlargest(3, ...)`.
- **Follow-up 1.** "How do you know it works?" Answer: mark the right chunk for a few prompts and report recall at 3 (ev-18 explains recall at k).
- **Follow-up 2.** "Word scores miss synonyms." Answer: add embeddings with cosine similarity, or merge both rankings (hybrid search with reciprocal rank fusion), as dai-llm explains.
- **Where.** A new exercise in `site/data/scen/code.js`. Subject **rag**. Suggested tag: Less important.

### 34. new:validation (1 Shallow)

The alternation check under algo-hashmap (follow-up 2) covers PY-059. Subject **code-puzzle**.

### 35. pandas-clean (1 Shallow)

Covered by the JSON flatten and dedupe exercise under python-etl-function (PY-053). Subject **pipes**.

### 36. pandas-dates, pandas-merge and pandas-reshape (1 Shallow each, the same row PY-056)

- **Opening.** "A folder holds one CSV of orders per region. Build revenue per month and product line, with 0 where a line sold nothing, next to the targets." Answer: `pd.concat([pd.read_csv(p) for p in sorted(glob.glob("orders_*.csv"))])`, parse the dates and make a month with `dt.to_period("M")`, then `pivot_table(index="month", columns="line", values="revenue", aggfunc="sum", fill_value=0)`.
- **Follow-up 1.** "A month with no orders at all is missing from the rows." Answer: `fill_value` fills only cells of rows that exist; reindex the rows on `pd.period_range(first, last, freq="M")` with `fill_value=0`.
- **Follow-up 2.** "Compare with the targets." Answer: merge the long table (month, line, revenue) with the targets on month and line, with `validate="one_to_one"` and `indicator=True`, and compute the gap; a target with no sales shows as `right_only`. Decide that an empty cell means 0 before filling it (pd-02 shows when it does not).
- **Where.** A new exercise in `site/data/scen/pandas.js` with roles analyst, bi-ae and data-ai; and either a Python topic in `site/roles/analyst.js` or the analyst tag on py-13 to py-20. Subject **code-data**. Suggested tag: More important for analyst online tests.

## 4. Items that look wrong, outdated or hard to find

No factual errors were found in the items read. The pandas 3 claims (Copy-on-Write as the only mode, `datetime64[us]` from text, `observed=True` for categorical keys, the 19 default missing-value strings) and the Python claims (naive and aware datetimes, stacked `parametrize`, `graphlib`, `Counter.most_common` order) match the official docs as cited in the items. These problems are about tags and filing, and they hide coverage that exists:

1. **The data-ai quiz cannot reach 46 of its own items.** `site/roles/data-ai.js` lists no livecoding, aitools or evals topic, and its related list has none of them. In the default scope, `site/quiz.html` (function `computePool`) offers only the role's topics, so data-ai items whose only topics are those cannot be chosen: lc-01 to lc-04, lc-08, lc-09, lc-11, lc-12, lc-14 to lc-19, the ait items and ev-01 to ev-17. They do show on subject pages and in the wider scopes. Likely fix: add those topics to the role with a tier, or add `python` or `llm` to the items' topics.
2. **The analyst role has no Python topic** (`site/roles/analyst.js`: sql, stats, excel, bi, case and five Less important ones), while both analyst rows in the bank are pandas online tests (PY-056, PY-057) and the analyst sheet in `paths.js` lists code-data. Only pd-14 to pd-16 carry the analyst tag.
3. **The algorithm subject page lists no exercises.** In `site/data/picks.js`, code-puzzle has `ex: ""`. The pattern exercises sef-s01 to sef-s10 are filed under code-data, sef-s11 (topological order) under code-read, and most of sup-s10 to sup-s16 under scripts. The software engineer sheet sends the owner to code-puzzle as More important. Fix: list them in code-puzzle's `ex` field in `site/data/subjects.js` (check-data allows each item in one subject only, so they leave the other pages).
4. **The pattern exercises and terms are not tagged for the owner's coding roles.** sef-s01 to sef-s11 are solutions and devops; sup-s10 to sup-s16 support, devops and solutions; the terms sliding-window, binary-search, breadth-first-search and stack-and-queue solutions and devops. The software engineer and AI engineer families use the role data-ai. Also, lc-20 and lc-21 are Less important for data-ai, which fits AI engineer loops (puzzles in 8 of 30) but not software engineer II loops (14 of 30, ai-rnd); one tag cannot serve both, so say so in the item or raise it.
5. **se#algo's table has no heap row and no topological order row**, although lc-20 and sef-s11 teach both, and ai-rnd sends readers to "Algorithm puzzles and small functions" for "a heap for the k largest".

## 5. After the new guides (2026-12-23)

**What was checked.** The interview guide `coding` (`site/data/interview/coding-*.js`, roles analyst, bi-ae and data-ai): 33 topics in four groups (sql, pydata, patterns, practical), each with an opening question, a model answer, a tested template or worked case (`more`), the common mistakes and 3 or 4 follow-ups with answers (`next`), plus 49 drills (`coding#p1` to `coding#p49`). For every row scored Shallow or Missing above, the topics and drills that might answer it were opened in full and scored again with the same rules. The other new guides that touch code (posting-skills topics on AI coding agents, code review and languages) were checked for the remaining gaps too; they changed no score. The items behind the 19 Covered rows are all still on the site, so those rows stay Covered.

Topic ids below are written `coding#topic`; drills are `coding#pN`.

### Rows whose score changed (38)

| Q-ID | Before | After | Items | Still missing |
|---|---|---|---|---|
| PY-001 | Missing | Shallow | coding#classes (rules as data, an operator table, rules checked on load, "Why not eval?"), coding#airound | Parsing a rule written as text (tokens, and or or, brackets) into that structure. Adding an operator is now taught: one entry in the table. |
| PY-003 | Shallow | Covered | coding#debugrepo (run everything, group failures by cause, fix the shared cause first, explain each bug) | |
| PY-004 | Shallow | Covered | coding#stages (a store built in levels: records, prefix scan, time to live, backup and restore), coding#classes ("a parking lot or a file store?") | A worked file store (largest files, space per user) is not shown, but every step it needs is. |
| PY-005 | Shallow | Covered | coding#ratelimit (sliding log, token bucket and fixed window classes with the clock passed in; idle users; many servers), coding#p44 | |
| PY-007 | Shallow | Covered | coding#classes (a small bank; checks before any change; history; top spenders; balance at a past time; a new rule as a new row) | |
| PY-009 | Shallow | Covered | coding#debugrepo (a practice repo with three planted bugs, the order of work, one sentence per bug), coding#stages next2 (behind on time) | |
| PY-010 | Shallow | Covered | coding#review (review order; pin behavior with tests before a refactor; the tennis scorer as a table plus deuce and advantage rules) | |
| PY-011 | Missing | Shallow | coding#p35 (nearest of known points with broadcasting and `argmin`, no loop), coding#p36 | Writing the classifier as a network's forward pass (a linear layer with weights 2X and minus the squared norms as the bias, then argmax). |
| PY-013 | Shallow | Covered | coding#debugrepo ("the security bug": a missing owner filter, fixed where the data is read, with a two-merchant test) | |
| PY-021 | Missing | Covered | coding#p11 (Gray code as `i ^ (i >> 1)`), coding#p12, coding#p48 | Why the formula works is not explained; enough for the reported online test. |
| PY-022 | Missing | Covered | coding#backtrack (this exact problem: choose, explore, undo; save a copy; exponential cost), coding#p45 | |
| PY-023 | Shallow | Covered | coding#debugrepo next1 (the agent says all tests pass: read its diff, check no test was weakened, rerun), coding#airound | |
| PY-024 | Shallow | Covered | coding#intervals (meeting rooms with a min-heap of end times; touching meetings), coding#p31 | |
| PY-025 | Shallow | Covered | coding#p49 (one sorted list, row `p // cols`, column `p % cols`) | |
| PY-026 | Shallow | Covered | coding#review next0 (walk through a codebase: entry point and tests, one request end to end, the main parts and how data moves), coding#review (the PR review that followed) | |
| PY-033 | Shallow | Covered | coding#stages | |
| PY-035 | Shallow | Covered | coding#api (a next-link loop, retries, a set of URLs already seen, an error naming the URL; a token that expires midway, kept in one place) | Headers read from one response and sent on the next are close to, but not the same as, the token refresh shown. |
| PY-036 | Shallow | Covered | coding#debugrepo next2 (add a feature: test first), coding#classes, coding#stages | |
| PY-037 | Missing | Covered | coding#tree (depth, levels, BST check, lowest common ancestor, in order without recursion) | |
| PY-046 | Shallow | Covered | coding#classes (fraud-style rules over transactions as data, a priority of block, review and allow, the names of the rules that fired), coding#window next1 (requests in a time window) | |
| PY-047 | Missing | Covered | coding#greedy next0 (every account ends with $100) | |
| PY-049 | Shallow | Covered | coding#p34 (a stack of iterators, order kept), coding#backtrack next2 (too deep), coding#tests (empty input, bad types: say the rule and test it) | |
| PY-051 | Shallow | Covered | coding#hashmap next1 (two hops with a Counter, skipping the user and accounts already followed, a tie rule), coding#p5 and dai-sql-s01 (the SQL anti-join) | |
| PY-052 | Shallow | Covered | coding#heap (this exact problem: one heap per category, `(rating, -id)` for the tie, O(n log k)), coding#nth next0 and coding#p18 (per-group DENSE_RANK and ROW_NUMBER in SQL) | |
| PY-053 | Shallow | Covered | coding#etl (flatten nested fields, dedupe keeping the first ingest, replace the whole day, late events by event date, tests with `tmp_path` and two runs) | Writing Parquet with partitions (pyarrow or `to_parquet`) is not shown; the day-by-day replace is. |
| PY-054 | Shallow | Covered | coding#etl (each line checked, bad lines kept with numbers, dedupe, event date), coding#bigfile next0, pd-11 and py-17 (NULL against zero), dai-mod (grain first, for the DDL), dai-dbg-s03 (skew) | No single worked chat-log design; every piece is taught. |
| PY-056 | Shallow | Covered | coding#pandas (merge with `validate` and `indicator`, `fill_value` against `fillna`, missing months with `reindex` on a `period_range`), coding#p37, coding#p38 | Reading several CSV files into one frame is not shown (one `concat`). |
| PY-062 | Shallow | Covered | coding#window (this exact problem: best starts at the first window, k checks), coding#tests (its test cases), coding#p28 | |
| PY-066 | Shallow | Covered | coding#bigfile (a `tail` that seeks from the end in binary and reads backward in blocks, tested) | |
| PY-067 | Shallow | Covered | coding#bfs next1 (components by BFS from each unseen node, or union-find), next0 (islands) | Union-find is named here and coded in coding#aitasks (record matching). |
| PY-068 | Missing | Covered | coding#lru (dict plus doubly linked list with dummy ends, dry run, time to live with a clock passed in, O(1)), coding#p32, coding#p43 | |
| PY-069 | Shallow | Covered | coding#heap next0 and `least_time` (the formula, checked against a heap simulation, the frame drawn out), coding#p40 | |
| PY-070 | Missing | Shallow | coding#greedy (net balances, two-heap greedy settlement, why it is not always the fewest, the 4 against 3 example), coding#p42 | Code for the true fewest transfers (a search over groups that sum to zero), which is what this problem asks for. |
| PY-071 | Missing | Covered | coding#lru | |
| PY-073 | Missing | Covered | coding#twoptr (this exact problem, with the sentence that proves it), coding#p29 | |
| PY-080 | Shallow | Covered | coding#bfs next2 and `steps_with_keys` (the state is the cell plus the keys as bits), coding#p41 (this corridor) | |
| PY-065 | Missing | Shallow | coding#lru (capacity, two versions, threads, `functools.lru_cache`) | The reported follow-ups: a storage backend you can swap, a naming layer for users, absorbing a new requirement without a rewrite. |
| PY-090 | Missing | Covered | coding#classes (an extensible rules engine: rules as rows, an operator table, rules checked on load, the names of the rules that fired) | |

### Counts after

**Overall (100 rows).** Covered 53, Shallow 40, Missing 0, not scored 7. Before: Covered 19, Shallow 62, Missing 12. Of the 93 scored rows, 57% are now Covered and 43% Shallow.

**By topic tag**, ranked by Missing plus Shallow after (a row counts under each of its tags):

| Topic tag | Scored rows | Covered before | Shallow before | Missing before | Covered after | Shallow after | Missing after | Missing plus Shallow after |
|---|---|---|---|---|---|---|---|---|
| ai-assisted-coding | 34 | 7 | 24 | 3 | 13 | 21 | 0 | 21 |
| practical-build | 15 | 2 | 13 | 0 | 2 | 13 | 0 | 13 |
| python-oop | 14 | 0 | 13 | 1 | 5 | 9 | 0 | 9 |
| python-dicts-strings | 12 | 2 | 10 | 0 | 4 | 8 | 0 | 8 |
| algo-graph-bfs | 8 | 1 | 7 | 0 | 4 | 4 | 0 | 4 |
| algo-hashmap | 8 | 3 | 3 | 2 | 5 | 3 | 0 | 3 |
| algo-heap | 7 | 1 | 5 | 1 | 4 | 3 | 0 | 3 |
| algo-intervals | 4 | 1 | 3 | 0 | 2 | 2 | 0 | 2 |
| new:async-jobs | 2 | 0 | 2 | 0 | 0 | 2 | 0 | 2 |
| new:asyncio | 3 | 1 | 2 | 0 | 1 | 2 | 0 | 2 |
| new:reconcile | 2 | 0 | 2 | 0 | 0 | 2 | 0 | 2 |
| pandas-groupby | 3 | 0 | 3 | 0 | 1 | 2 | 0 | 2 |
| python-api-pagination | 6 | 3 | 3 | 0 | 4 | 2 | 0 | 2 |
| algo-design-lru-ratelimit | 4 | 0 | 1 | 3 | 3 | 1 | 0 | 1 |
| new:algo-recursion | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 |
| new:greedy | 2 | 0 | 0 | 2 | 1 | 1 | 0 | 1 |
| new:numpy-vectorize | 1 | 0 | 0 | 1 | 0 | 1 | 0 | 1 |
| new:parser | 2 | 0 | 0 | 2 | 1 | 1 | 0 | 1 |
| new:pyspark | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 |
| new:rag-from-scratch | 1 | 0 | 1 | 0 | 0 | 1 | 0 | 1 |
| new:validation | 2 | 1 | 1 | 0 | 1 | 1 | 0 | 1 |
| python-debug-repo | 10 | 4 | 6 | 0 | 9 | 1 | 0 | 1 |
| python-etl-function | 4 | 1 | 3 | 0 | 3 | 1 | 0 | 1 |
| python-files-big | 3 | 0 | 3 | 0 | 2 | 1 | 0 | 1 |
| python-testing | 4 | 2 | 2 | 0 | 3 | 1 | 0 | 1 |
| algo-two-pointers-window | 2 | 0 | 1 | 1 | 2 | 0 | 0 | 0 |
| code-review | 4 | 2 | 2 | 0 | 4 | 0 | 0 | 0 |
| new:algo-backtracking | 1 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |
| new:algo-binary-search | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |
| new:algo-bits | 1 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |
| new:algo-tree | 1 | 0 | 0 | 1 | 1 | 0 | 0 | 0 |
| new:http-retries | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |
| new:in-memory-store | 2 | 0 | 2 | 0 | 2 | 0 | 0 | 0 |
| new:recursion-vs-stack | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |
| pandas-clean | 2 | 1 | 1 | 0 | 2 | 0 | 0 | 0 |
| pandas-dates | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |
| pandas-merge | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |
| pandas-reshape | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 0 |

**Patterns, after.** The coding guide's patterns group now teaches cue words and a tested template for hash maps (with running sums), two pointers from both ends, fixed and growing windows, intervals (merge, rooms, free slots), heaps (top k per group, cooldown scheduling, merging sorted lists, the running median), BFS (grids, components, keys and doors), topological order (`graphlib` and Kahn's method), backtracking, trees, greedy settlement, the LRU cache and rate limiters, all tagged for analyst, bi-ae and data-ai and shown on the code-puzzle subject page. Still not taught as a pattern: memoization (`functools.cache`), union-find in code, bits beyond three drills, and a trie or suffix problem.

**Role tags, after.** Every row the coding guide now covers has an item tagged for its role. Of the 44 rows whose best item lacked the right tag, 15 still do, all Shallow or Covered by older items: PY-012, PY-028, PY-029, PY-044, PY-045, PY-063, PY-076, PY-083, PY-084, PY-087, PY-089, PY-092, PY-093, PY-095 and PY-097. Their best items sit in the solutions, support or bi-ae guides.

### Gaps that remain, ranked

Section 3 still holds the opening question, follow-ups and answers for each gap below; the numbers in brackets point to its entries. What the coding guide closed is left out.

1. **Small services and builds (practical-build 13; also most of ai-assisted-coding 21).** Still Shallow: PY-002 (unfamiliar API docs, parts that grow, drawing the result), PY-012 and PY-095 (a job service: submit, a worker, status, and the structures for pending, active and done jobs), PY-014 (designing a refund feature), PY-028 (a small FastAPI app with an ORM), PY-029 (payment logic in an existing repo, then scaling), PY-041 (a create and execute workflow service), PY-089 (a CLI with providers behind one interface), PY-092 (adding typed fields to an endpoint without breaking clients), PY-093 and PY-094 (streaming responses, cancelling when the client leaves), PY-096 (a stateful scheduler built in steps). Nothing in the coding guide builds a service or uses asyncio beyond one sentence in coding#api next3. Add one exercise for the job service with streaming and cancellation to `site/data/scen/code.js` (subject code-data), and a topic "A small service in Python" to the coding guide's practical group. [Section 3, gaps 3, 19 and 20.]
2. **AI-allowed software engineer tasks (ai-assisted-coding).** How to work with the tool is now covered (coding#airound). The tasks underneath stay Shallow: PY-064 (robots on a grid driven by commands), PY-075 (a ring of hubs), PY-076 (reviewers from changed files and ownership patterns), PY-077 (a task service with workers), PY-078 (an incremental dependency scheduler class with `add_task`, `next_task` and `complete`; `graphlib.TopologicalSorter` has `get_ready` and `done` for this), PY-079 (the suffix part), PY-081 (a configurable logger, card ranking), PY-083 (checksums with `hashlib`, judging a rollout), PY-084 (an inverted index for ordered search), PY-085 and PY-086 (the cost of each delivery when rates change), PY-087 (multi-key record matching with union-find), PY-088 (poker hands with unknown cards). These are one-off tasks; the best next step is one worked exercise each for PY-078 and PY-087, which reuse coding#bfs, and short drills for the rest, in `site/data/interview/coding-practice.js` (subject code-puzzle). [Section 3, gaps 2, 5 and 22.]
3. **Classes beyond the bank (python-oop 9).** Still Shallow: PY-060 (a child class that calls `super().__init__`; the without-max part is now in coding#plain), PY-065 (a storage backend you can swap behind the LRU), plus the class parts of PY-064, PY-078, PY-081, PY-086, PY-089, PY-095 and PY-096. Add an inheritance and interface follow-up to coding#classes (a parent that counts, a child that reports; a storage interface with two implementations and a fake for tests). [Section 3, gap 2.]
4. **Dicts and strings with rules (python-dicts-strings 8).** Still Shallow: PY-015 (prefix ranges and lengths kept as rule rows), PY-034 and PY-087 (matching records without a shared id), PY-045 (the computer science follow-ups: deadlock, scheduling, stack and heap memory, hash map against sorted map), PY-059 (a state per key: checkout and return must alternate), PY-060, PY-076, PY-084, PY-088. PY-015 and PY-059 need only a follow-up each in coding#classes and coding#hashmap. [Section 3, gaps 4, 8 and 22.]
5. **Graph rows (algo-graph-bfs 4):** PY-064, PY-075, PY-078, PY-079. The pattern is taught; the twists are not (see item 2).
6. **Heap and hash map rows (3 each):** PY-039 (RAG ranking written by hand), PY-070 (the fewest transfers, coded), PY-077, PY-045, PY-059. Add the subset search for the fewest transfers to coding#greedy's `deep` (it is in the answer as an idea only).
7. **Smaller tags, one or two rows each:**
   - pandas-groupby: PY-057 (allocating units under uncertainty, an expected value in code) and PY-063 (the PySpark version of a groupby). A PySpark drill in coding-practice.js would close PY-063.
   - new:reconcile: PY-034, PY-087 (see item 4).
   - python-api-pagination: PY-002, PY-029 (see item 1).
   - algo-intervals: PY-085, PY-086 (see item 2).
   - new:numpy-vectorize: PY-011 (the forward-pass half). One follow-up after coding#p35.
   - new:parser: PY-001 (parsing rule text). One follow-up in coding#classes.
   - new:algo-recursion: PY-027 (memoization with `functools.cache`). One follow-up in coding#backtrack or coding#tree.
   - python-debug-repo: PY-074 (a bug traced through page, API and database in a full-stack app).
   - python-etl-function and python-files-big: PY-055 (reading Parquet in batches with `iter_batches`, text cleaning rules, near duplicates). One follow-up in coding#bigfile.
   - python-testing: PY-041 (see item 1).
   - new:rag-from-scratch: PY-039. An exercise in `site/data/scen/code.js`, subject rag.
   - algo-design-lru-ratelimit: PY-065 (see item 3).

### Section 4, after

- Items 1 and 2 still hold: the data-ai role lists no livecoding, aitools or evals topic, and the analyst role has no Python topic. Both matter less now, because the coding guide is tagged for analyst, bi-ae and data-ai and is the review for the test or coding round of the data analyst, data engineer, data scientist, AI engineer and software engineer sheets (`review: ['coding']` in `site/data/paths.js`).
- Item 3: code-puzzle still lists no exercises (`ex: ""` in picks.js), but it now shows the 11 pattern topics of the coding guide, each with templates and follow-ups.
- Items 4 and 5 still hold for sef-s01 to sef-s11 and se#algo; the coding guide now teaches the same patterns, and more, for the owner's roles.
- Wrong or outdated: nothing found in the new guide. Spot checks matched: the cooldown formula (13 for the drill), greedy against fewest transfers (4 against 3), the fixed window against the sliding log (4 against 2 allowed), the corridor (8 steps), Python 3.14's public max-heap functions in `heapq`, `itertools.batched` from 3.12, and `Series.mode` returning every tie. The guide's header says its pandas answers were run in pandas 2.2; the behaviors it relies on are the same in pandas 3.

## 6. Final, after the second pass (2026-12-23)

**What was checked.** The second pass of the coding guide (`site/data/interview/coding-*.js`, then 38 topics and 77 drills (88 drills after the review in section 7), including `coding-topics-5.js`) and the three analyst pandas questions at the end of `site/data/q/python.js` (ana-py-01 to ana-py-03). Every row that section 5 left Shallow was scored again with the same rules, after opening the new topics `coding#service`, `coding#apibuild` and `coding#aitasks`, the new parts of `coding#classes`, `coding#hashmap`, `coding#backtrack`, `coding#bigfile` and `coding#greedy`, and drills p50 to p77. A third pass then added one block, titled "Less important: ...", for each of 9 of the 11 rows still Shallow; those rows were scored again against the files as they are now (see "Third pass" below). No site file was changed.

**Final counts (93 scored rows; 7 rows that only describe a format are not scored).** Covered 93, Shallow 0, Missing 0 after the review in section 7, which closed PY-002 and PY-079. Before it: Covered 91, Shallow 2. After the second pass: Covered 82, Shallow 11. Section 5: Covered 53, Shallow 40, Missing 0. First pass: Covered 19, Shallow 62, Missing 12.

Tags that had a row not Covered before the review in section 7 (a row counts under each of its tags). After it, every tag is fully Covered:

| Topic tag | Scored rows | Covered | Shallow |
|---|---|---|---|
| algo-graph-bfs | 8 | 7 | 1 |
| ai-assisted-coding | 34 | 33 | 1 |
| practical-build | 15 | 14 | 1 |
| python-api-pagination | 6 | 5 | 1 |

Every other tag is fully Covered.

### Final status of the rows section 5 left not Covered

| ID | Section 5 | Final | Item |
|---|---|---|---|
| PY-001 | Shallow | Covered | coding#classes (rule text parser), coding#airound |
| PY-002 | Shallow | Covered (review, 2026-12-23) | coding#apibuild (follow-up: draw what the API returns), coding#api, coding#stages |
| PY-011 | Shallow | Covered | coding#p71, coding#p35 |
| PY-012 | Shallow | Covered | coding#service, coding#p77 |
| PY-014 | Shallow | Covered | coding#apibuild, coding#p66, coding#airound |
| PY-015 | Shallow | Covered | coding#classes, coding#p65 |
| PY-027 | Shallow | Covered | coding#backtrack, coding#p54, coding#tree |
| PY-028 | Shallow | Covered | coding#apibuild, coding#service |
| PY-029 | Shallow | Covered | coding#apibuild, coding#p66 |
| PY-034 | Shallow | Covered | coding#reconcile (receipts against charges), coding#aitasks |
| PY-039 | Shallow | Covered | coding#heap (top 3 and recall at 3), aieng#r-defend (chunks with overlap, BM25 in plain Python) |
| PY-041 | Shallow | Covered | coding#service, coding#airound, coding#tests |
| PY-045 | Shallow | Covered | coding#hashmap (computer science follow-ups, sorted map, lock order), coding#plain |
| PY-055 | Shallow | Covered | coding#bigfile, coding#p72 |
| PY-057 | Shallow | Covered | coding#pandas (expected value and allocation), ana-py-02, ana-py-03 |
| PY-059 | Shallow | Covered | coding#hashmap, coding#p64, coding#p62 |
| PY-060 | Shallow | Covered | coding#classes, coding#p53, coding#plain |
| PY-063 | Shallow | Covered | coding#pandas (the groupby in PySpark) |
| PY-064 | Shallow | Covered | coding#aitasks, coding#p67, coding#bfs |
| PY-065 | Shallow | Covered | coding#classes, coding#lru |
| PY-070 | Shallow | Covered | coding#greedy, coding#p76, coding#p42 |
| PY-074 | Shallow | Covered | coding#debugrepo (full-stack watch list trace), coding#airound |
| PY-075 | Shallow | Covered | coding#p57, coding#bfs |
| PY-076 | Shallow | Covered | coding#p70 |
| PY-077 | Shallow | Covered | coding#service, coding#heap |
| PY-078 | Shallow | Covered | coding#aitasks, coding#p73 |
| PY-079 | Shallow | Covered (review, 2026-12-23) | coding#bfs, coding#p41, coding#p88 (longest shared ending with a backward trie) |
| PY-081 | Shallow | Covered | coding#aitasks (logger class, hand_key) |
| PY-083 | Shallow | Covered | coding#plain (judging a rollout), coding#p56 |
| PY-084 | Shallow | Covered | coding#aitasks, coding#p68 |
| PY-085 | Shallow | Covered | coding#p69, coding#aitasks |
| PY-086 | Shallow | Covered | coding#p69, coding#aitasks, coding#classes |
| PY-087 | Shallow | Covered | coding#aitasks, coding#p74 |
| PY-088 | Shallow | Covered | coding#aitasks, coding#p75 |
| PY-089 | Shallow | Covered | coding#apibuild, coding#classes, coding#tests |
| PY-092 | Shallow | Covered | coding#apibuild, coding#p58 |
| PY-093 | Shallow | Covered | coding#service |
| PY-094 | Shallow | Covered | coding#service, coding#p55 |
| PY-095 | Shallow | Covered | coding#service |
| PY-096 | Shallow | Covered | coding#aitasks, coding#service, coding#airound |

Notes on rows scored Covered with a small piece missing:
- **PY-028:** the FastAPI and ORM code in coding#apibuild was checked against the docs but not run at first. The review on 2026-12-23 ran it with FastAPI 0.168.4 and SQLModel 0.0.51 (see section 7).
- **PY-065:** the naming layer for users is not shown as such. The storage interface and the LRU are taught separately, and joining them is a direct step.
- **PY-075:** the report gives only the topic. The ring distance (p56) and BFS are taught, but the hard parts of the real task are unknown.
- **PY-076:** reading the changed files from git (`subprocess.run` with `git diff --name-only`) is not shown. The ownership logic is.
- **PY-089:** command-line subcommands (`argparse`) are not shown. The provider interface and the fakes are.
- **PY-039:** the chunking and BM25 code are in the AI engineer guide (aieng#r-defend, roles data-ai and analyst); the coding guide's block links to it.
- **PY-063:** the PySpark code was checked against the docs but not run, as the guide says.
- **PY-096:** covered by combining the priority scheduler (coding#aitasks), the production checks (coding#service) and working with the tool (coding#airound). There is no worked airport task.

### Rows not Covered before the review (2), both closed in section 7

- **PY-002:** reading unfamiliar docs and calling the API are taught (coding#apibuild, coding#api), but not drawing the result (plotting the route), which the candidate said took the most time.
- **PY-079:** the maze with keys and doors is covered (coding#bfs, coding#p40), but not the suffix problem in the same round; the site has no suffix or trie item. The title is senior or above, which the owner skips.

### Third pass (9 rows, Shallow to Covered)

- **PY-001:** the rule-text parser in coding#classes tokenizes the text, parses it by recursive descent with `and` binding tighter than `or` and brackets grouping, reports errors with their position, and returns the same rule data the evaluator uses. A new operator is one entry in the table. It was checked against Python's own `and` and `or` on 500 random rules.
- **PY-034:** coding#reconcile now matches receipts to card charges with no shared id. It pairs on equal amounts within a posting window, scores the merchant name with `SequenceMatcher`, keeps pairs one to one (best first, and says this is greedy), sends weak pairs to a review list, and lists what is left on each side.
- **PY-039:** coding#heap now returns the top 3 documents per question with `heapq.nlargest` and measures recall at 3. aieng#r-defend has chunking with overlap and BM25 written in plain Python.
- **PY-045:** coding#hashmap now has the follow-ups: deadlock (its four conditions, and taking locks in one order), process scheduling, stack against heap memory, and HashMap against TreeMap. It adds a tested sorted map with `bisect` and a tested lock-order demo.
- **PY-057:** coding#pandas now allocates units by expected value: rates with smoothing, a cap per group, and a note on falling returns. ana-py-02 and ana-py-03 cover the rates and the ties.
- **PY-063:** coding#pandas has the same groupby in PySpark (`groupBy`, `agg`, `count`, `avg`), checked against the docs.
- **PY-074:** coding#debugrepo now traces a full-stack bug from the page, through the network response and the API, to the store.
- **PY-081:** coding#aitasks now has a configurable logger class with levels, handlers and a format, next to the card ranking.
- **PY-083:** coding#plain now judges a rollout from its rows with a two-proportion z test and an error guardrail; coding#p55 has the checksum.

**Reach.** ana-py-01 to ana-py-03 have the topic python and the role analyst. The analyst role now lists python as a Less important topic (`site/roles/analyst.js`), so the quiz offers them in the default scope. They are also on the code-data subject page (`site/data/picks.js`). The point in section 4 that the analyst role has no Python topic no longer holds.

**Wrong or outdated:** nothing found in the second pass. Spot checks matched the source: the ring distance (2 hops from hub 1 to hub 9 of 10), the courier costs ($25 and $165), the poker drill (4 of 43 cards), the reviewer drill (cy, dee and lead) and the task order (fetch, build, docs, test, lint), all worked by hand. The pyarrow batch sizes in p71 were not checked here; the review in section 7 ran them (3, 3 and 2 in pyarrow 27.0.0 and 14.0.2).

## 7. Review, 2026-12-23: the Python code run again

**What was run.** Every Python block and drill answer in the coding guide owned by the Python review, in Python 3.14.2 (pytest 9.2.0, pydantic 2.14.4, FastAPI 0.168.4 with uvicorn 0.58.0, SQLModel 0.0.51, matplotlib 3.11.2), and the pandas, NumPy and pyarrow items in pandas 3.1.2, NumPy 2.5.5 and pyarrow 27.0.0, then again in pandas 2.2.2, NumPy 1.26.4 and pyarrow 14.0.2. The results matched in both pandas versions; only the text dtype differs (`str` against `object`). PySpark could not be run (no working Java here), so its lines stay marked as checked against the docs.

**Rows closed (Shallow to Covered).**
- **PY-002:** coding#apibuild's follow-up on unfamiliar docs now ends with the output step: draw what the API returns with matplotlib (`subplots`, `plot`, `savefig`), check the point count and bounds, or print a text map. Run with matplotlib 3.11.2.
- **PY-079:** drill coding#p87 answers a longest shared ending query with a backward trie that keeps the best name at each node, with the tie rules, checked against a full scan on 1,000 random cases. It is Less important: the only evidence is this one prep-site listing from a senior-level round.

**Corrections to the guide.** Among them: the intervals `free_slots` block let a meeting after hours stretch the day; the job service swallowed its own stop when a job was cancelled at the same moment; the retry block failed on a `Retry-After` given as a date; `tail` returned every line when asked for 0; `load_day` crashed on a line of valid JSON that is not an object; the top 2 per region block could list one product twice; and the parametrized tests block could not run (a missing import). Each was fixed and run again. Version labels now name what was run.

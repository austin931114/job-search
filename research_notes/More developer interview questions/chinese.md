# Developer interview reports from Chinese-language sources (collected 2026-12-23)

Data: `chinese.jsonl`, 121 reports, 348 questions. By country: US 54, Taiwan 38, Mainland China 26, unknown 3. By year: 2026 62, 2025 44, 2024 12, 2023 1, undated 2. Read: page 118, search snippet 3.

Read the counts with care:
- About 50 North America rows are short Chinese previews of 1point3acres threads in the public Telegram channel "北美跳槽面经". Previews are often cut off. They show only a time of day, so the month 2026-12 is inferred from the post and thread numbers.
- Most Taiwan rows come from interview.tw, which shows one question and locks the rest.
- So knowledge counts come mainly from the 26 Mainland reports. Counts are reports that name the point, not times it was asked.
- 5 Juejin and SegmentFault rows are reposts by a training-course account, and the Xunlei one is written as topic notes. Treat them as weaker.
- A few rows are compilations by several writers and count as one report.

## Which coding tasks repeat, by pattern?

### Takeaway
The largest group is "build a small class or component" (14 tasks), seen in both Mainland and North America reports. In Mainland the classic repeats are LRU cache, top-k with a heap, linked-list work and SQL.

### Cited Findings
- Questions by pattern: design-class 14, string 7, hash-map 6, heap 5, tree 5, graph 4, stack 4, simulation 3, matrix 3, then 2 each of linked list, 2D DP, sliding window, two pointers, math, recursion.
- LRU cache was coded or designed in 3 reports and asked about verbally in a 4th: [compilation](https://www.nowcoder.com/discuss/842908696819593216), [Go social hire](https://www.nowcoder.com/feed/main/detail/7a9c7c0d734c4720b53b91f91ef85815), [1.5 years](https://www.nowcoder.com/discuss/616334457745760256), [verbal](https://www.nowcoder.com/feed/main/detail/43476ec666814c668d367a62d26881d8).
- North America design-class tasks: thread-safe lease manager, expiring key-value store, driver pay calculator, card game, metrics aggregator, bookcase, flight booking, order matching. Examples: [Rubrik](https://t.me/usinterview/30832), [Confluent](https://t.me/usinterview/30805), [Rippling](https://t.me/usinterview/30795), [Nvidia](https://t.me/usinterview/30798), [Two Sigma](https://t.me/usinterview/30775).
- SQL written by hand in 5 reports (4 Mainland, 1 Taiwan), for example [Python second round](https://www.nowcoder.com/feed/main/detail/72b4c24c04f3482790143fff4219853d), [Shopee Taiwan](https://interview.tw/i/67ee7fff594ffc078b0a7eb3).
- Top-k or k smallest with a heap in 3 Mainland reports, for example [Meituan](https://www.nowcoder.com/discuss/737336813836111872).
- Practical rounds in North America: fix a bug, review code, integrate an API, work with an AI agent. [Stripe](https://t.me/usinterview/30797), [Bloomberg](https://t.me/usinterview/30809), [Anthropic](https://t.me/usinterview/30781), [Zip](https://t.me/usinterview/30783).

### Inferences
- For a mid-level backend candidate, writing a small stateful class with tests and follow-ups is at least as useful to practise as puzzle patterns.

### Gaps
- Taiwan previews rarely name the task. Named ones: bracket matching, a word-guessing game, SQL, asyncio.
- Online tests are recorded by kind and topic only.

## Which knowledge questions repeat?

### Takeaway
In Mainland reports the repeats are Redis and caching, Go runtime, transactions, garbage collection and processes against threads. Python questions are few and basic: mutability, decorators, the GIL.

### Cited Findings
| Point | Reports | Where |
|---|---|---|
| Redis or caching, any question | 11 | CN |
| Locks of any kind (distributed, database, deadlock, thread pool) | 9 | CN 8, TW 1 |
| of which distributed lock | 5 | CN |
| Transactions, isolation, MVCC | 7 | CN 6, TW 1 |
| Garbage collection (mostly Go) | 7 | CN |
| Processes, threads, coroutines | 6 | CN 5, US 1 |
| Indexes, B+ tree, leftmost prefix | 5 | CN |
| Goroutine scheduler | 5 | CN |
| Kafka or message queues | 5 | CN |
| TCP (including TCP against UDP) | 5 | CN |
| HTTP (versions, HTTPS, GET and POST) | 5 | CN |
| Memory leaks | 5 | CN |
| Mutable types, list against tuple | 5 | CN |
| Rate limiting | 5 | CN 3, US 2 |
| Redis data types, skip list, big keys | 4 | CN |
| Cache penetration, breakdown, avalanche | 3 | CN |
| Cache and database consistency | 3 | CN |
| Decorators | 3 | CN |
| GIL | 2 | CN |
| Deep against shallow copy | 2 | CN |
| __new__ against __init__ | 2 | CN |

- Generators: no report in this set names them. Coroutines appear only compared with threads. Python garbage collection appears once: [report](https://www.nowcoder.com/feed/main/detail/72b4c24c04f3482790143fff4219853d).
- Python set: [Huawei OD, offer](https://www.nowcoder.com/discuss/762727261618352128), [Huawei OD two rounds](https://www.nowcoder.com/discuss/732533377265328128), [Huawei OD](https://www.nowcoder.com/feed/main/detail/7db3b31c0fb9422fa474a0d26b4ece01), [Baidu intern round](https://www.nowcoder.com/discuss/878600528970735616).
- Taiwan Python questions are practical: [with statement](https://interview.tw/i/681b2481bbae091f470eba22), [asyncio task](https://interview.tw/i/67f89c707c86eedb56039b12), [multiprocessing](https://interview.tw/i/67e2cf7c2c5afc420d0a5165).

### Gaps
- Mid-size Python backend reports are scarce. Several Python rows are one employer (Huawei OD, a large contractor scheme, junior level), so the Python counts lean on it.
- Older Python reports (2021 to 2022) name GIL and generators more, but were left out as too old.

## How do the rounds differ between Mainland China, Taiwan and North America?

### Takeaway
Mainland: two or three technical rounds that mix project follow-ups, recall questions and one hand-written task, then a manager or HR. Taiwan: often a pre-test, then project, design or framework questions. North America: a coding phone screen, then an onsite with separate coding, design, practical and behavior rounds.

### Cited Findings
- Mainland three-round loops with HR at the end: [Amap, Didi and others](https://www.nowcoder.com/discuss/842908696819593216), [WPS and others](https://www.nowcoder.com/discuss/631514581503926272).
- Mainland short first rounds can be project plus a few basics with no coding: [Chengdu Go, 30 minutes](https://www.nowcoder.com/feed/main/detail/828b7093bce348c092234d33de63caad), [Zhenli](https://www.nowcoder.com/feed/main/detail/5435b17d62c04d6690c9c013d43bd076).
- Taiwan pre-tests before talking: [Trend Micro](https://interview.tw/i/6a1b018b0bba3b71ef058dcd), [Trend Micro 2026](https://interview.tw/i/6aabd288b1a52fb9a3001948). Online Go quiz: [Weituo](https://interview.tw/i/66fb9203921b19adf90ade42). Code review round: [BTSE](https://interview.tw/i/68cc296f2063aa579c02176c).
- North America practical and AI-allowed rounds: [Stripe](https://t.me/usinterview/30797), [Walmart](https://t.me/usinterview/30791), [Bloomberg](https://t.me/usinterview/30809). Five-session onsite: [BNSF](https://t.me/usinterview/30817).

### Inferences
- Recall questions ("八股") matter mostly for Mainland roles. In these North America previews, language-recall questions are almost absent.

### Gaps
- Round lengths are mostly unstated. No Hong Kong report was found.
- KKCompany, PicCollage, Dcard, 91APP, Cathay, LINE Taiwan and Synology: no readable page report obtained. LINE TAXI (a different company) has one row.

## What do the writers say decided the result?

### Takeaway
Writers blame shallow answers to follow-ups, unfinished later parts of a coding task, a weak design round, and missing language experience.

### Cited Findings
- Follow-ups exposed gaps: [Go, Chengdu](https://www.nowcoder.com/feed/main/detail/828b7093bce348c092234d33de63caad), [distributed lock on one database](https://juejin.cn/post/7488596151995842623), [FastAPI and GC](https://www.nowcoder.com/feed/main/detail/72b4c24c04f3482790143fff4219853d).
- A failed coding task nearly always means rejection, but solving it does not guarantee a pass: [V2EX](https://www.v2ex.com/t/1060319).
- Ran out of time on multi-part tasks: [Rippling](https://t.me/usinterview/30796), [Nvidia](https://t.me/usinterview/30798), [Zip](https://t.me/usinterview/30783).
- Design round: [Pinterest](https://t.me/usinterview/30772), [Brex](https://t.me/usinterview/30760), [LinkedIn](https://t.me/usinterview/30755).
- A right answer without a project example lowered the level: [GIL](https://www.nowcoder.com/feed/main/detail/b645e889c8ca4a27a583f6abe5ff5989).
- Outside skill: [degree](https://www.v2ex.com/t/1066039), [too little Go](https://www.ptt.cc/bbs/Soft_Job/M.1737791562.A.B8C.html) (snippet).

### Gaps
- 64 of 121 reports state no result, and most give no reason.

## Sites that refused

- goodjob.life: 403 on a list page. No further pages fetched.
- dcard.tw: 403 on a thread.
- forum.gamer.com.tw: 403.
- ptt.cc: 403. The 3 PTT rows use search snippets only. The pttweb mirror was not opened.
- medium.com: 403.
- juejin.cn: two articles showed only a wait page. Left alone.
- nowcoder.com: several pages timed out, reset or returned only the title. Those were not used.
- interview.tw: full text is behind a paywall. Only visible previews were used.
- Zhihu and CSDN pages were not opened. 1point3acres company lists were readable, but forum threads were not opened.

## Telegram post to 1point3acres thread number (to remove overlap with other collectors)

30750:1199204 30751:1199202 30752:1199206 30755:1199226 30756:1199261 30760:1199282 30761:1199300 30763:1199306 30767:1199318 30768:1199322 30772:1199357 30773:1199376 30774:1199391 30775:1199404 30778:1199420 30779:1199418 30780:1199432 30781:1199434 30783:1199442 30786:1199473 30788:1199480 30791:1199556 30793:1199561 30795:1199572 30796:1199597 30797:1199655 30798:1199654 30804:1199712 30805:1199741 30807:1199787 30809:1199810 30814:1199884 30817:1199937 30821:1200028 30822:1200026 30826:1200083 30829:1200162 30830:1200168 30831:1200166 30832:1200167 30837:1200200 30839:1200214 30840:1200224 30841:1200226 30844:1200285 30845:1200300 30848:1200320 30850:1200325 30852:1200345 30853:1200342 30854:1200357 30857:1200386 30860:1200409 30861:1200542 30865:1200565 30866:1200568 30868:1200592

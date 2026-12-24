# Developer interview reports from blogs and candidate sites (collected 2026-12-23)

The rows are in `blogs.jsonl`: 143 reports, 528 questions. 77 were read on the page and 66 from a search summary only (mostly LeetCode and Medium, which refused page reads).

Limits to keep in mind before ranking: 96 reports are from India, 39 have no stated country, 8 are from the US or Europe. 22 have no usable date. "Junior" and "mid" often come from the job title, because years of experience were not stated. These are self-selected write-ups, not a sample.

## 1. Which coding problems, and which patterns

### Takeaway
Among 121 reports with a coding puzzle: trees, grid or graph search, binary search, sliding window and two pointers come first. Cache design (LRU, then LFU) is the most repeated named problem.

### Cited Findings
- Reports per pattern (all rows): tree 24, graph-bfs-dfs 21, binary-search 19, sliding-window 18, two-pointers 17, hash-map 16, dp-1d 16, stack 15, design-class 15, linked-list 12, grid-search 9. Counted from `blogs.jsonl`.
- Junior and mid rows dated 2024 or later (89 reports): graph-bfs-dfs 19, tree 17, binary-search 17, sliding-window 12, dp-1d 11, stack 10, hash-map 10, design-class 10.
- Named repeats (reports, any round): LRU cache 8, islands 8, rotting oranges 7, LFU cache 4. Matched by words in the question text, so approximate.
- A vendor article says it covers 9,247 technical interviews it sat in on, using vision-model descriptions of on-screen tasks and transcripts. Its Go, Java, Python and React tasks are practical ones: client-side load balancer, finding races, rate limiter decorator, top URLs from a log, code review of a class, React re-renders. Most tasks have no count. [Source](https://dev.to/sottena/real-live-coding-tasks-from-9000-tech-interviews-go-java-python-react-h1d)
- A "12 coding patterns" post gives percentages (hash map 50 to 60%, two pointers, trees) with no sample size or method. Do not use its numbers. [Source](https://dglearning.substack.com/p/the-12-coding-patterns-that-cover)

### Inferences
- The split between tree, graph-bfs-dfs and grid-search is soft: islands and oranges were labelled either of the last two.

### Gaps
- No post found that counted problems over many interviews with a method that can be checked.
- Some problems are recorded as "not named". Rows read from search summaries may not separate an online test from a live round.

## 2. Class design, LLD and machine coding

### Takeaway
Parking lot, Splitwise-like expense sharing, booking systems and caches recur. Follow-ups turn on concurrency (two threads, last item), extensibility and tests.

### Cited Findings
- Parking lot appears in 6 reports, Splitwise or expense sharing in 5.
- Vehicle rental, with follow-ups on two threads booking the last vehicle and on locking. [Source](https://takeuforward.org/community/interview-experiences/flipkart-sde-2-interview-experience-september-2026-selected)
- A first machine coding round without tests; a redo with tests and layers passed. [Source](https://roundz.substack.com/p/interview-experience-101-phonepe-sde2)
- Splitwise with split types, then a vague offers-data design that kept changing. [Source](https://roundz.substack.com/p/interview-experience-91-swiggy-sde2)
- AI-assisted build rounds now appear: new APIs and tests in a large agent codebase. [Source](https://takeuforward.org/blogs/interview-experience/atlassian-sde-2-interview-experience-dsa-ai-lld-hld-managerial-rounds)

### Gaps
- Time limits and grading rules for these rounds are rarely stated.

## 3. System design at mid level

### Takeaway
Rate limiter is the most repeated (10 reports). Then booking or ticketing, notification services and job schedulers. Follow-ups ask about duplicates, retries, failures and overselling.

### Cited Findings
- Job scheduler and notification service with retries and duplicate prevention. [Source](https://takeuforward.org/community/interview-experiences/salesforce-sde-2-backend-engineer-interview-experience-selected)
- Rejection on scalability follow-ups. [Source](https://takeuforward.org/community/interview-experiences/syfe-sde-2-backend-engineer-india-2026-rejected)
- Ticket booking under heavy load, double booking and payment failure. [Source](https://takeuforward.org/community/interview-experiences/flipkart-sde-2-interview-experience-september-2026-selected)

## 4. Knowledge questions

### Takeaway
Java internals, database indexing and transactions, SQL, concurrency, caching and queues lead. Python questions are scarce in this set.

### Cited Findings
- Reports with each topic: java 14, db-index 9, sql 8, concurrency 7, cache 5, debugging 5, ai-coding 5, queue 4, auth 4, oop-solid 4, testing 4, python 4.
- A backend round asked PostgreSQL indexing, EXPLAIN ANALYZE, Kafka versus SQS and duplicate messages. [Source](https://takeuforward.org/blogs/interview-experience/district-by-zomato-sde-1-backend-gurugram)

### Gaps
- Few Python, US or European backend reports.

## 5. What decided the result

### Takeaway
Unfinished or non-running code, weak design follow-ups, and manager or final rounds, as often as the algorithm itself. Most writers give no reason, and the reasons given are mostly their own guesses.

### Cited Findings
- Unfinished LLD code outweighed a strong coding result. [Source](https://www.geeksforgeeks.org/interview-experiences/uber-interview-experience-for-sde-1-off-campus/)
- 40 minutes of design talk, code did not run (search summary). [Source](https://khaniqbal.medium.com/uber-l4-interview-experience-5350c0e5918d)
- Working code but a required design pattern missed (search summary). [Source](https://leetcode.com/discuss/post/8549026/urban-company-sde-2-interview-experience-ewxj/)
- Weak LLD and needing hints. [Source](https://takeuforward.org/blogs/interview-experience/amazon-sde-2-interview-experience)
- Code not clean without an AI assistant. [Source](https://takeuforward.org/blogs/interview-experience/district-by-zomato-sde-1-backend-gurugram)
- A fumbled complexity explanation still led to an offer (search summary). [Source](https://leetcode.com/discuss/post/7636712/selected-microsoft-sde2l61-interview-exp-qekl/)

## Sites that refused

- leetcode.com: 403 on the first page read. No more page reads; search summaries only.
- medium.com and its subdomains: 403 on 12 page reads sent together. No more page reads; search summaries only.
- Two dev.to addresses returned 404.
- No cache, mirror or proxy was tried. YouTube titles and descriptions gave no coding problems. A GitHub collection ([PranabNandy](https://github.com/PranabNandy/Interview-Experience)) is undated and was not used.

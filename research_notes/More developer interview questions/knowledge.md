# Knowledge questions named in real interview reports (collected 2026-12-23)

Data: `knowledge.jsonl`, 59 reports, 452 questions. Counts below are reports that asked the theme at least once. They were made by keyword matching and checked by eye, so treat them as close, not exact.

What limits the data:
- Sources: GeeksforGeeks 40, Hashnode 8, RisingBrain 4, Nowcoder 3 (Chinese, read through the fetch tool's translation), dev.to 2, Substack 2. Most are India. None is one of the eight big employers.
- Dates: 2026: 13, 2025: 14, 2024: 12, 2023: 6, none: 14. Ten of the undated GeeksforGeeks pages carry only the stamp "Last Updated 23 Jul 2025", which looks like a bulk site update, so their date is left empty. They may be much older. Other GeeksforGeeks dates are "last updated" dates too, not interview dates.
- Level: junior 26, mid 19, unknown 11, senior 3.
- Weaker rows: the [Kaiser post](https://dev.to/renukapatil/questions-i-was-asked-in-my-kaiser-interview-java-spring-boot-kafka-react-and-more-dfp) mixes questions with polished model answers. Some rows list topics more than exact questions (for example [EY](https://risingbrain.org/interview/ey-python-developer-five-rounds-including-a-client-facing-on-2uo2fc), [HCLTech](https://risingbrain.org/interview/hcltech-java-developer-core-java-then-architecture-then-the-xgz8ek)).

## 1. Which knowledge questions repeat?

### Takeaway
Across all reports the top themes are OOP basics (24), REST methods and status codes (14), threads and concurrency (13), React hooks, JWT and auth, and indexes (12 each). Python-specific repeats are thin: decorators and GIL or multithreading appear in 5 reports each.

### Cited Findings
Python (18 reports hold at least one Python question):
- Decorators, 5: [Robert Bosch](https://geeksforgeeks.org/robert-bosch-interview-experience-for-sde-1-1-5-years-experienced), [EY](https://risingbrain.org/interview/ey-python-developer-five-rounds-including-a-client-facing-on-2uo2fc), [NEXTracker](https://www.geeksforgeeks.org/nextracker-interview-experience-for-backend-developer-1-year-exp/), [WorkonGrid](https://www.geeksforgeeks.org/interview-experiences/workongrid-interview-experience-for-backend-developer-intern/), [Tencent](https://www.nowcoder.com/discuss/719498053803122688)
- GIL or multithreading, 5: [Graviton](https://www.geeksforgeeks.org/interview-experiences/graviton-research-capital-interview-experience-for-application-reliability-engineer/), Robert Bosch, EY, [Draup](https://www.geeksforgeeks.org/draup-interview-experience-for-full-stack-developer/), [Cisco](https://www.geeksforgeeks.org/cisco-systems-interview-experience-2-5-years). The GIL by name only in Graviton and EY.
- Django (ORM, middleware, signals, MVT), 5: [Careers360](https://www.geeksforgeeks.org/interview-experiences/careers360-interview-experience-for-python-development/), [Tally](https://www.geeksforgeeks.org/tally-solution-interview-experience-for-django-developer/), Draup, NEXTracker, WorkonGrid
- Generators or iterators, 4: EY, WorkonGrid, Tencent, [Geely](https://www.nowcoder.com/feed/main/detail/e3e85c987d894b3cae2579a4a7cb5e73)
- map, filter, lambda, 4. List versus tuple, 3. Deep versus shallow copy, 2. Pickling, 2. Scope, 2.

JavaScript and React:
- Hooks (useEffect, useMemo, useCallback, useReducer), 12, for example [Cars24](https://jaynil-gaglani.hashnode.dev/frontend-interview-experience-at-cars24), [EZ Works](https://www.geeksforgeeks.org/interview-experiences/ez-works-frontend-developer-interview-experience-rounds-1-2/), [Zepto](https://shbhuvnesh.hashnode.dev/front-end-interview-experience-with-zepto)
- Re-renders, memoization, performance, 9. let, var, const and hoisting, 9. Promises and async/await, 8.
- Closures, 7. Context versus Redux, 7. Event loop or single-threaded async, 7.
- Debounce and throttle, 6, for example [Paytm Payments Bank](https://www.geeksforgeeks.org/interview-experiences/paytm-payments-bank-interview-experience-for-sde-front-end/), [Fynd](https://vishalyadav.hashnode.dev/frontend-engineer-interview-experience-at-fynd)
- this, call, apply, bind, 4. Virtual DOM, 4. Lifecycle, 4. SSR and hydration, 4.

Backend and databases:
- OOP (pillars, overloading, abstract class), 24. REST methods and status codes, 14.
- Threads, deadlock, race conditions, double booking, 13, for example [Blinkit intern](https://www.geeksforgeeks.org/interview-experiences/blinkit-interview-experience-for-software-engineer-intern-sde/), [Zeta](https://www.geeksforgeeks.org/interview-experiences/zeta-directi-interview-experience-for-sde-1/)
- JWT and auth, 12. Indexes, 12. SQL joins, 11. ACID, transactions, isolation, 9. Writing a SQL query, 9. CI/CD, Git, deploy, 9.
- HTTP, TCP, "what happens when you enter a URL", 8. Caching and Redis, 8. Queues and Kafka, 8. HashMap internals, 8.
- Design patterns and SOLID, 7. Docker and Kubernetes, 5. Testing, 4. Microservices, 4. SQL versus NoSQL, 3. Normalization, 2.

### Inferences
- For a Python backend interview the shared backend themes come up more often than any single Python feature.
- asyncio, context managers, mutable defaults and type hints are named in none of these reports, and pytest in one (Geely). The Python sample is too small to call them untested.

### Gaps
- First-person Python write-ups with named questions from 2025 or 2026 are rare on pages that open. Several Python rows are from 2023 and are marked with their year.
- Few US reports.

## 2. How deep do follow-ups go at 2 to 5 years?

### Takeaway
Writers record a follow-up for only 39 of 452 questions. Where they do, it is usually one step past the definition: what happens on failure, why, or how to fix a concrete case.

### Cited Findings
- Redis: from why, to cluster scaling and replication, to failure and consistency ([Flipkart](https://www.geeksforgeeks.org/interview-experiences/flipkart-interview-for-sde2-backend/), 2024).
- Browser: from URL entry to caching, critical rendering path, render-blocking scripts; useEffect cleanup to AbortController ([EZ Works](https://www.geeksforgeeks.org/interview-experiences/ez-works-frontend-developer-interview-experience-rounds-1-2/), 2026).
- Auth: why tokens sit in cookies, then risks, cross-site access, localStorage versus sessionStorage, early logout ([Cars24](https://jaynil-gaglani.hashnode.dev/frontend-interview-experience-at-cars24), 2024).
- Async order: predict setTimeout and Promise output, then why the promise side runs first ([Intuit](https://jaynil-gaglani.hashnode.dev/frontend-interview-experience-at-intuit), 2024).
- Junior level goes as deep on race conditions: double submit, check-then-insert race, then a unique constraint ([DXC report](https://www.geeksforgeeks.org/interview-experiences/dxc-technology-software-developer-interview-experience-on-campus/), 2026; read, but not a row here because another file or the known list has it).

### Inferences
- Prepare each topic as definition, then why, then failure case, then an example from your own project.

### Gaps
- No report gives a full follow-up chain for Python internals.

## 3. Which rounds ask them, and how long?

### Takeaway
They come in a technical round of about an hour, often mixed with project questions and one coding task.

### Cited Findings
- 52 of the 59 reports have a knowledge-type round. Where a length is given (38 rounds) it runs from 20 to 90 minutes, median 60.
- Short end: 25 minutes ([TCS Prime](https://www.geeksforgeeks.org/interview-experiences/tcs-prime-interview-experience-april-2026/)), 35 minutes (Geely). Long end: 90 minutes ([Intuit](https://jaynil-gaglani.hashnode.dev/frontend-interview-experience-at-intuit), [Zeiss](https://www.geeksforgeeks.org/interview-experiences/zeiss-interview-experience-for-software-engineer/)).
- Screens can hold a few basics ([HCLTech](https://risingbrain.org/interview/hcltech-java-developer-core-java-then-architecture-then-the-xgz8ek)); online tests add multiple-choice knowledge questions ([Fastenal](https://www.geeksforgeeks.org/interview-experiences/fastenal-software-developer-on-campus-interview-experience-2025/)); managerial rounds often ask deploy, cloud and scaling ([Cisco](https://www.geeksforgeeks.org/cisco-systems-interview-experience-2-5-years)).
- Questions often start from the resume: list a tool and expect questions on it ([RingCentral](https://www.geeksforgeeks.org/interview-experiences/company-name-interview-experience-for-job-title-105/), FastAPI).

### Inferences
- One hour of spoken answers plus a small coding task is a sensible practice unit.

### Gaps
- Many pages give no round lengths.

## Sites that refused
- Medium: HTTP 403 on three article pages. No further Medium pages opened.
- LeetCode discuss: HTTP 403. Naukri Code360: HTTP 403.
- Glassdoor, Indeed, Reddit, AmbitionBox: not tried, as instructed.
- Nowcoder: one page timed out; some older pages return only the title.
- cracksystemdesign.substack.com (Deloitte report): paywalled after the introduction, not used.
- No rows were made from search snippets alone.

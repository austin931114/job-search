# Developer interview reports from PracHub (collected 2026-12-23)

Data: `prachub.jsonl`, 81 reports, 218 questions, none in the known list, none from the eight largest companies. 72 dated 2026, 3 2025, 5 2024, 1 undated. 67 state no level (10 senior, 3 mid, 1 junior). Results: 32 reject, 13 offer, 8 pending, 28 unknown. Every page was read through WebFetch, which returns a model summary of the page, not the raw text. PracHub republishes forum-style candidate posts, so treat each as one unverified account. Pages with a number at the end of the address carry a "reported" month that may not be the interview month (dateKind "posted").

## Which rounds did each candidate have, in which order, how long, was AI allowed?

### Takeaway
Loops usually open with a coding screen, an online test or a recruiter call (first round in the data: coding 26, test 15, recruiter 14, class design 8), then mix coding, design and behavior rounds; 60 and 45 minutes are the common lengths. 28 of 81 reports had at least one round with AI allowed, 4 had a round where it was banned, and most rounds do not say.

### Cited Findings
- Reports containing each round type: coding 40, design 34, behavior 34, test 17, recruiter 17, debug 14, build 12, knowledge 11, class design 9, project 9, review 7, take-home 6, API 4 (counted from the .jsonl).
- Notion: recruiter, 45-minute CodeSignal screen, then onsite with a no-AI failing-tests round, design, an AI-enabled coding round and a manager talk. [Source](https://prachub.com/interview-experiences/notion-software-engineer-interview-experience-codesignal-screen-then-an-onsite-with-a-no-ai-code-review-and-an-ai-enabled-round)
- DoorDash: courier-pay coding screen, then debugging, AI build, design and values rounds. [Source](https://prachub.com/interview-experiences/doordash-software-engineer-interview-experience-four-round-virtual-onsite-rejected-in-three-days)
- Anthropic: 55-minute review of four TypeScript pull requests with AI allowed. [Source](https://prachub.com/interview-experiences/anthropic-software-engineer-interview-experience-growth-swe-loop-with-a-take-home-and-a-slop-review)
- Verily: three coding rounds written by hand without AI. [Source](https://prachub.com/interview-experiences/verily-software-engineer-interview-experience-three-coding-rounds-and-an-impatient-manager)

### Gaps
- Minutes are missing for most rounds; the order inside an onsite is often not stated.

## Which coding puzzle did each coding round ask, and which pattern solves it?

### Takeaway
"Build a small class in stages" (design-class, 14 questions) is far ahead of classic puzzles; then string 6, simulation 4, topological-sort 4, hash-map 3, intervals 3.

### Cited Findings
- Rippling: expense rules engine with scale follow-ups, seen in several reports. [Source](https://prachub.com/interview-experiences/rippling-software-engineer-interview-experience-phone-screen-plus-three-onsite-rounds-two-of-them-ai-coding)
- DoorDash: courier pay with overlapping orders (intervals / sweep line). [Source](https://prachub.com/interview-experiences/doordash-software-engineer-interview-experience-phone-screen-on-dasher-pay-with-a-sweep-line)
- Snowflake: rate limiter with runtime tier limits, then tests and a distributed version. [Source](https://prachub.com/interview-experiences/snowflake-software-engineer-interview-experience-rate-limiter-in-coderpad-ran-out-of-time-before-the-distributed-follow-up)
- Plaid: validate a list of checks, then detect cycles. [Source](https://prachub.com/interview-experiences/plaid-software-engineer-interview-experience-eval-list-validation-then-cycle-detection-in-a-graph)

### Gaps
- Several reports name a coding round without the puzzle. Online test tasks are recorded as topics only.

## Which practical tasks came up?

### Takeaway
Debugging appears in 14 reports as its own round; other practical tasks are building a feature in an existing repository, reviewing pull requests, and small services that call other APIs.

### Cited Findings
- Fix failing tests (TypeScript client and server). [Notion](https://prachub.com/interview-experiences/notion-software-engineer-interview-experience-codesignal-screen-then-an-onsite-with-a-no-ai-code-review-and-an-ai-enabled-round)
- Endpoint that merges three upstream services, with timeouts, retries and partial data. [DoorDash](https://prachub.com/interview-experiences/doordash-software-engineer-interview-experience-five-onsite-rounds-including-a-live-ai-coding-challenge)
- CSV file to JSON server, then a field added by calling an LLM API in parallel. [Scale AI](https://prachub.com/interview-experiences/scale-ai-backend-engineer-interview-experience-full-onsite-loop-with-a-claude-assisted-coding-round)
- Review a payment flow, a memo cache, a CSV writer and a deep-copy API. [Mercor](https://prachub.com/interview-experiences/mercor-software-engineer-interview-experience-half-hour-online-round-of-code-review-and-design-questions)
- Fix a counter class, then extend it into a fraud detector. [Affirm](https://prachub.com/interview-experiences/affirm-software-engineer-interview-experience-fraud-detection-coding-and-a-payment-system-design-round)

### Gaps
- DoorDash's round-robin, consistent hashing and refund tasks repeat across its reports, so counts of those reflect one employer.

## Which design tasks and knowledge questions came up?

### Takeaway
System design (26 questions) leans to booking, payments, review/voting and job or notification services; idempotency or duplicate handling appears in 8 reports, concurrency or locking in 10. Plain knowledge questions are rare outside Java, .NET and services-firm interviews.

### Cited Findings
- Hotel booking from APIs, webhooks and crawlers. [Rippling](https://prachub.com/interview-experiences/rippling-senior-software-engineer-interview-experience-rejected-after-a-virtual-onsite-but-the-recruiter-walked-me-through-feedback)
- Database under load: overselling, availability, slow search. [Osttra](https://prachub.com/interview-experiences/osttra-software-engineer-interview-experience-database-system-design-scenario-with-five-problems)
- Python decorators, exceptions, REST validation, SQL transactions, duplicate payments. [Affirm](https://prachub.com/interview-experiences/affirm-software-engineer-interview-on-backend-fundamentals-and-payments-39400)
- Java, Spring and five SQL queries (2024). [Cognizant](https://prachub.com/interview-experiences/cognizant-java-full-stack-engineer-interview-on-java-spring-and-five-sql-queries-16682)

### Gaps
- Almost nothing on Git, Docker or queues as direct questions. Few pure Python developer reports.

## What does the writer say decided the result?

### Takeaway
Running out of time is the commonest reason, especially when design talk or slow AI tools ate the coding time; then weak design depth or project talk, and reviewing or explaining AI code.

### Cited Findings
- Design talk used most of the time; payment extensions not coded; rejected. [Rippling](https://prachub.com/interview-experiences/java-delivery-management-exercise-with-rate-history-and-payments-36768)
- Recruiter feedback: booking flow left open, project talk shallow on trade-offs and impact, coding positive. [Rippling](https://prachub.com/interview-experiences/rippling-senior-software-engineer-interview-experience-rejected-after-a-virtual-onsite-but-the-recruiter-walked-me-through-feedback)
- Debugger would not run and integration ended with bugs; recruiter cited both. [Stripe](https://prachub.com/interview-experiences/stripe-software-engineer-interview-experience-ai-coding-reconciliation-and-a-debugger-that-would-not-run)
- Passed a round after explaining classes and tests before using AI (writer's view). [Rippling](https://prachub.com/interview-experiences/rippling-software-engineer-interview-experience-explaining-an-expense-rules-engine-before-using-ai)
- "Not enough senior signal". [Datadog](https://prachub.com/interview-experiences/datadog-senior-software-engineer-interview-experience-four-round-onsite-with-an-ai-coding-round-rejected-on-senior-signal)

### Gaps
- Most reasons are the writer's guess. Few reports say whether unfinished code still passed.

## Sites that refused
None. Only prachub.com was used (WebSearch and WebFetch); no page returned a login wall or robot check. Listing pages (`/interview-experiences?page=N`) were used to find addresses; no coding-question or interview-question listing pages were used as rows.

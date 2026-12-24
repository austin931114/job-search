# Developer interview reports from prep sites

Collected 2026-12-23. Report data: `prep-sites.jsonl` in this folder (71 reports, 171 questions; 61 Aced pages read, 10 Jointaro entries from search snippets only; 56 dated 2026, 13 dated 2025, 2 dated 2024; 24 mid, 17 junior, 16 senior, 14 level unknown; 2 from the eight largest tech companies).

Cautions for the writer:
- Aced reports are short, self-reported, and were read through a page-summarising tool. Several pages contradict themselves (round lists, relative dates that disagree with the listing's interview month). The date in the data is the month the Aced listing shows.
- Online-assessment tasks are left out on purpose. Only the topics are in each round's note.
- The counts in the data are counts inside this small sample, not market shares.

## Which rounds, in which order, how long, and was AI allowed?

### Takeaway
The common shape is recruiter screen, one or two coding screens, then a loop with coding, design and behavioural rounds. Lengths are mostly not stated. AI-assisted rounds show up at several non-giant employers.

### Cited Findings
- DoorDash mid level: recruiter screen, coding screen written from scratch with input parsing, then debugging, system design and hiring manager rounds [Aced](https://www.aced.io/experiences/doordash-software-engineer-interview-d3da4a).
- LinkedIn senior: 10-minute recruiter call, 60-minute phone screen, five-round onsite including an AI-assisted coding round on HackerRank [Aced](https://www.aced.io/experiences/linkedin-senior-software-engineer-interview-dc48e8).
- Rippling: AI was allowed in the coding and final rounds; the candidate found those rounds slower than expected [Aced](https://www.aced.io/experiences/rippling-software-engineer-interview-4f6c2a).
- Shopify mid level: AI was allowed in coding [Aced](https://www.aced.io/experiences/shopify-software-engineer-interview-6e938e).
- Ramp senior: one round required using AI to build a feature in a full stack app [Aced](https://www.aced.io/experiences/ramp-senior-software-engineer-interview-25544f).
- Mindbody senior: pull request review and debugging with AI [Aced](https://www.aced.io/experiences/mindbody-senior-software-engineer-interview-2802fe).

### Gaps
- Most pages do not say whether AI was allowed. Those rounds are marked "unknown", which does not mean banned.

## Which coding puzzles and patterns?

### Takeaway
In this sample, "build a small class" puzzles (11) lead, then graph search (7), simulation (7), string (6) and tree (6). Very few dynamic programming puzzles appeared.

### Cited Findings
- LRU cache came up at Walmart [Aced](https://www.aced.io/experiences/walmart-labs-software-engineer-interview-5e1b59), LinkedIn [Aced](https://www.aced.io/experiences/linkedin-senior-software-engineer-interview-5dcc7c) and Stripe [Aced](https://www.aced.io/experiences/stripe-senior-software-engineer-interview-af32ea).
- Company-flavoured simulations: Uber ad-event capping in three parts [Aced](https://www.aced.io/experiences/uber-software-engineer-interview-7392e0); Stripe invoice reconciliation in three parts, about 45 minutes [Aced](https://www.aced.io/experiences/stripe-software-engineer-interview-ec66c5); DoorDash Dasher pay [Aced](https://www.aced.io/experiences/doordash-software-engineer-interview-41d12e).

### Gaps
- Many reports name a topic only ("a medium coding problem"), so no row question was made.

## Which practical tasks?

### Takeaway
Fix-the-code, extend-an-existing-codebase and call-an-API tasks recur at DoorDash, Stripe, Rippling, Intuit and Ramp.

### Cited Findings
- DoorDash: fix a round robin implementation (indexing and assignment bugs), then turn it into consistent hashing [Aced](https://www.aced.io/experiences/doordash-software-engineer-interview-d3da4a); the same round robin debugging appears in a 2025 report [Aced](https://www.aced.io/experiences/doordash-software-engineer-interview-ad8fea).
- DoorDash senior: build an endpoint that combines three services and copes with each failing [Aced](https://www.aced.io/experiences/doordash-senior-software-engineer-interview-65cdb7).
- Stripe new grad: CSV validation in four parts, then an integration round that calls an internal API and a second JSON API [Aced](https://www.aced.io/experiences/stripe-software-engineer-interview-7b110b).
- Rippling: explore an existing codebase and add to its behaviour or API [Aced](https://www.aced.io/experiences/rippling-software-engineer-interview-4f6c2a). Intuit: add a player-age feature in a shared repo [Aced](https://www.aced.io/experiences/intuit-software-engineer-interview-58ef65).
- Socure: fix an existing multithreaded codebase in Java or Go (snippet) [Jointaro](https://www.jointaro.com/interviews/companies/socure/experiences/software-engineer-new-york-new-york-june-15-2026-no-offer-positive-b0257802/).

### Gaps
- "Fix failing tests" was not stated clearly in any dated report row here. Aced's Stripe guide describes it, but a guide is not a report.

## Which design and knowledge questions?

### Takeaway
System design asked at mid level is mostly a product or a service (payments for donations, rate limiter, job scheduler, news ranking). Class design is mostly caches, parking lot, elevator and logging library. Pure knowledge questions are rare and concentrated in junior or Java/C++ loops.

### Cited Findings
- Donation site with payment failure handling appears twice at DoorDash [Aced](https://www.aced.io/experiences/doordash-software-engineer-interview-d3da4a), [Aced](https://www.aced.io/experiences/doordash-senior-software-engineer-interview-65cdb7).
- Distributed job scheduler: Salesforce [Aced](https://www.aced.io/experiences/salesforce-senior-software-engineer-interview-f19adc) and Robinhood [Aced](https://www.aced.io/experiences/robinhood-software-engineer-interview-03c8b5).
- Walmart mid level asked logging library design plus Java internals: nested transactional methods, thread-safe linked list, ConcurrentHashMap [Aced](https://www.aced.io/experiences/walmart-labs-software-engineer-interview-5e1b59).
- Tesla junior got knowledge questions only (OOP pillars, TCP against UDP) [Aced](https://www.aced.io/experiences/tesla-software-engineer-interview-88d88b).

### Gaps
- Python-specific knowledge questions were almost absent; one Qualcomm snippet names Python, Django and REST [Jointaro](https://www.jointaro.com/interviews/companies/qualcomm/experiences/backend-developer-february-24-2026-accepted-offer-positive-b0da46d2/).

## What counted data exists on coding patterns?

### Takeaway
No count found comes with a verifiable sample of interviews across ordinary employers. The best are prep-company counts of candidate-reported questions, weighted to big tech and AI labs. They disagree, mainly because of different tagging.

### Cited Findings
- TrueInterview (author works there): 3,432 candidate-reported questions, 25 big-tech companies, as of 2026-10-11; 1,481 algorithm questions: graphs 227, hashing 203, strings 198, arrays 185, greedy 118, trees 113, dynamic programming 110. Counts are questions reported, not how often a company asks them [DEV](https://dev.to/kevin2023code/is-leetcode-still-enough-for-big-tech-interviews-in-2026-what-3432-reported-questions-show-1lp0).
- Same source, all formats: algorithm 1,481, behavioural/knowledge 824, system design 475, object-oriented design 355, SQL 219, AI-assisted coding 78 [DEV](https://dev.to/kevin2023code/is-leetcode-still-enough-for-big-tech-interviews-in-2026-what-3432-reported-questions-show-1lp0).
- Land the Lab: 1,887 questions reported at 57 companies, asked 2026-01-01 to 2026-11-11, data taken 2026-11-13. Share of coding questions, labs (n=133) / big tech (n=846): simulation 15% / 7%, graphs 9% / 10%, hash maps 8% / 9%, concurrency 8% / 3%, OO design 8% / 2%, debugging 8% / 2%, arrays 5% / 12%, BFS 5% / 10%, strings 3% / 13%, trees 2% / 10%. Questions can carry several tags [Land the Lab](https://landthelab.com/blog/ai-lab-interview-questions-2026).
- Same source, share of classic puzzles among coding questions: Amazon 57%, Google 53%, Uber 51%, Snowflake 41%, Databricks 25%, Airbnb 19%, OpenAI 14%, Stripe 12%, Anthropic 7% [Land the Lab](https://landthelab.com/blog/ai-lab-interview-questions-2026).
- AlgoLucid (updated 2026-12-14): DP 13%, graphs 11%, linked list 8%, trees 7% of 1,742 company tags. This counts tags on its own 162 problems taken from two public LeetCode company lists, not interviews, so treat it as weak [AlgoLucid](https://algolucid.com/companies).
- IGotAnOffer (snippet only; from Glassdoor reports, date and method unclear): Google, 100 most recent questions: arrays and strings 42.9%, graphs and trees 33.7%, DP 11.2%, recursion 6.1%, math 6.1% [IGotAnOffer](https://igotanoffer.com/en/advice/google-coding-interview). Meta phone screen, 50 most recent: arrays and strings 27.1%, trees 18.6%, graphs 13.6% [IGotAnOffer](https://igotanoffer.com/en/advice/meta-phone-screen-interview). Microsoft: arrays and strings 36%, linked lists 29%, graphs and trees 20% [IGotAnOffer](https://igotanoffer.com/blogs/tech/microsoft-software-development-engineer-interview). The attribution of each figure to a page comes from the search tool's summary, so check before quoting.
- Dataford says its software engineer page aggregates 298,602 candidate reports, with behavioural about 87,800 questions and coding about 66,800; method not explained, snippet only [Dataford](https://dataford.io/roles/software-engineer).
- Hello Interview, no counts: says graph search, topological sort and backtracking cover most AI-coding-round problems it has been seeing [Hello Interview](https://www.hellointerview.com/learn/ai-coding/overview/patterns).

### Gaps
- No count limited to mid-level or to non-big employers was found.

## What separates a pass from a fail when the code is not finished?

### Takeaway
Unfinished code is not an automatic fail: process, being close, and stated next steps count. But rubric data says code and problem-solving scores move the result far more than communication, and several candidates here ran out of time and were rejected.

### Cited Findings
- Hello Interview: interviewers weigh whether you were close, worked in a structured way and recovered from mistakes; buggy code can still get a hire, polished code without explained reasoning can fail [Hello Interview](https://www.hellointerview.com/blog/what-happens-after-the-interview).
- interviewing.io, over 100K mock and real interviews, post undated: for about a third of interviews, one point less on Code or Solve (1 to 4 scale) raises rejection about 6 times; Communicate has the smallest effect [interviewing.io](https://interviewing.io/blog/does-communication-matter-in-technical-interviewing-we-looked-at-100k-interviews-to-find-out).
- interviewing.io, older undated analysis (probably before 2024): passing interviews had more code (about 2,045 against 1,760 characters) and more error-free runs (64% against 60%) [interviewing.io](https://interviewing.io/blog/we-analyzed-thousands-of-technical-interviews-on-everything-from-language-to-code-style-here-s-what-we-found).
- Uber: finished two of three parts, rejected (no reason from Uber) [Aced](https://www.aced.io/experiences/uber-software-engineer-interview-7392e0).
- Walmart: found the right graph approach late, did not finish or test, rejected [Aced](https://www.aced.io/experiences/walmart-labs-senior-software-engineer-interview-980a5c).
- Stripe new grad: explaining the last part aloud instead of coding it was accepted in the round; final result not stated [Aced](https://www.aced.io/experiences/stripe-software-engineer-interview-7b110b).
- Pinterest candidate's advice after a rejection: finish working code with test cases rather than narrating at length [Aced](https://www.aced.io/experiences/pinterest-software-engineer-interview-1bd1f9).

### Gaps
- No pass rate split by finished against unfinished code was found. Employers almost never gave candidates a reason; the "why" field is mostly the candidate's own view.

## Sites that refused
- jointaro.com: HTTP 429 on the software engineer experiences listing. No further pages fetched; 10 rows come from search snippets.
- igotanoffer.com: HTTP 403 on the Google software engineer page. Snippets only.
- dataford.io: HTTP 429 on the software engineer role page. Snippets only.
- trueinterview.io: HTTP 429 on its study page. Used the author's DEV post instead, which is a separate site.
- Not searched in any depth: prepfully.com, interviewquery.com, techinterview.org, levels.fyi, techinterviewhandbook.org (they appeared in searches but gave no new candidate reports).
- Aced has more unused report pages (for example Bloomberg, Intuit, Nvidia, Pinterest, Coinbase, Databricks forward deployed, Datadog) if more are wanted.

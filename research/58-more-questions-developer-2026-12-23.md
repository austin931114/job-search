# 58. More interview questions for software developers (2026-12-23)

What developer interviews ask, counted from 631 reports by candidates, and answers for the questions that the study site couldn't answer yet. The jobs: software engineer, backend, full stack, Python and Java developer, mostly at mid level and mostly at companies other than the largest tech employers. Certification questions are in [note 59](59-exam-and-course-questions-2026-12-23.md).

## The short answer

- **Five kinds of task cover three out of four coding reports.** Learn these first: building a small class or program, walking through a tree, graph or grid, the hash map, the stack, and warm-ups such as "find the second largest number". Each of the others adds 3 percent or less.
- **The first two alone cover more than half** (56 percent). At mid level, walking through a graph or grid comes first. Outside of India, China and Taiwan, building a class comes first.
- **After the code come talks, not more puzzles.** Your own project is the second most reported question of all. Then come threads and processes, object-oriented programming, joins and indexes.
- **Design at mid level is about daily things:** booking without selling twice, a wallet or ledger, who is nearby, a rate limiter.
- **Unfinished code isn't always a no,** but running out of time and a weak design answer are the two reasons that candidates name most.

## What was counted

| | |
|---|---|
| Rows collected | 656: 631 reports by candidates and 25 pages by employers |
| Read on the page itself | 469. The other 162 come from the summaries of a search engine, mostly for Glassdoor and LeetCode |
| Questions outside of online tests | 2,137 |
| Year | 2026: 349, 2025: 165, 2024: 48, 2023: 10, no date: 59 |
| Level | mid 179, junior 128, senior 68, not stated 256 |
| Country | India 213, United States 157, Taiwan 38, China 29, others 25, not stated 169 |
| Result | offer 124, rejected 191, open 40, not stated 276 |

A report counts once for each question of the site, no matter how many wordings it has. Raw notes: [`research_notes/More developer interview questions/`](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/More%20developer%20interview%20questions).

## The rounds

| Round | Reports (of 631) | What happens there |
|---|---|---|
| Live coding | 355 | One or two tasks, often with "can you do better?" |
| Knowledge questions | 204 | Language, databases, web, threads |
| Behavior | 201 | Conflict, mistakes, why this company |
| System design | 169 | A product that people know, then "now it is ten times bigger" |
| Online test | 138 | Counted here, but its questions are left out on purpose |
| First call | 104 | Why this job, pay, notice period |
| Class design with running code | 81 | Parking lot, shared bills, elevator |
| Project talk | 53 | One project, very deep |
| Build a small feature or service | 37 | An endpoint, a small app, sometimes with an AI assistant |
| Find the bug | 35 | Code that they give you, with failing tests |
| Final round | 28 | Manager or founder |
| Take-home | 22 | |
| Code review | 16 | A pull request with planted problems |
| Calling an API | 11 | |

In the 157 reports from the United States the order is almost the same: coding 90, first call 38, design 37, behavior 34, knowledge 34, online test 19. Finding bugs and building something each have 11.

## The 12 questions that come most

| # | Question | Reports | Answer on the site |
|---|---|---|---|
| 1 | Walk through a graph or grid: count the islands, how long until all oranges are rotten | 64 | `coding#bfs` |
| 2 | Walk me through a project that you built | 61 | `design#ownproject` |
| 3 | What is the difference between a process and a thread? What is the GIL? | 48 | `coding#threads` (new) |
| 4 | The ideas of object-oriented programming, overloading and overriding | 46 | `coding#oop` (new) |
| 5 | Find two numbers that add up to a target, and other tasks for a hash map | 44 | `coding#hashmap` |
| 6 | Java: how a HashMap works, why a string can't change | 39 | `coding#java` (new) |
| 7 | Binary trees: is it a search tree, the lowest common ancestor | 39 | `coding#tree` |
| 8 | Brackets, the next greater number, a stack with its minimum | 36 | `coding#stack` (new) |
| 9 | Warm-ups: second largest number, prime numbers, reverse a string | 36 | `coding#warmups` (new) |
| 10 | Build a class: insert, delete and get random; an employee database | 35 | `coding#classes` |
| 11 | Parking lot, elevator, shared bills, with code that runs | 35 | `coding#lld` (new) |
| 12 | React: the virtual DOM, useMemo and useCallback | 34 | `coding#react` (new) |

Next: joins 33, dynamic programming 31, an LRU cache 27, indexes 26, closures 25, the event loop 24, Spring 24, linked lists 24, sliding window 24, find the bugs in a project 23, binary search 23, booking 22, wallet and ledger 20.

## Which coding tasks to learn first

323 of the 631 reports name a coding task. The last column adds up the reports that have at least one of the kinds so far.

| Kind of task | Reports | Together |
|---|---|---|
| Build a class or a small program | 110 | 34% |
| Walk through a tree, graph or grid | 98 | 56% |
| Hash map | 44 | 64% |
| Stack | 36 | 70% |
| Warm-ups | 36 | 76% |
| Simple dynamic programming | 31 | 79% |
| Sliding window | 24 | 82% |
| Linked list | 24 | 84% |
| Binary search | 23 | 89% |
| Two pointers | 20 | 90% |
| Heap | 18 | 91% |
| A task that grows step by step | 15 | 94% |
| Sorting 12, intervals 12, greedy 11, matrix 10, backtracking 10, prefix tree 6, bits 5 | | the rest |

24 reports name a task that fits none of these; they are counted in the last column from "Binary search" on.

- **Mid level** (124 reports with a task): graph or grid 56, class 45, hash map 19, dynamic programming 18, stack 16, binary search 15.
- **Junior** (75): warm-ups 21, class 17, graph or grid 13.
- **Senior** (33): class 16, graph or grid 8.
- **Outside of India, China and Taiwan** (170): class 67, graph or grid 46, hash map 19, warm-ups 16, stack 14.

Two published counts point the same way. A [count of 3,432 reported questions](https://dev.to/kevin2023code/is-leetcode-still-enough-for-big-tech-interviews-in-2026-what-3432-reported-questions-show-1lp0) at 25 large tech companies has graphs, hashing and strings on top. [Another one](https://landthelab.com/blog/ai-lab-interview-questions-2026) says that classic puzzles are 45 percent of the coding questions at big tech companies, but only 21 percent at 38 AI companies. Both come from people who sell interview preparation, so they only support the order above.

## Practical rounds

- **Find the bug** (`coding#debugrepo` 23, `coding#robin` 7): a small project with failing tests. DoorDash alone gave the round-robin load balancer several times.
- **Review a change** (`coding#review` 14): locks, missing errors, no time limit. Say first what would hurt users.
- **Add an endpoint or build a small API** (`coding#crud` 17): login, one resource, tests.
- **Ask several services at once** (`coding#merge3` 9): one of them is slow or fails.
- **With an AI assistant** (`coding#airound` 14, `coding#aitasks` 15): interviewers watch whether you plan first, read what it wrote, and test it. Two candidates name code that they didn't have time to read as the reason for a no.
- **Read a log or parse a file:** seldom in developer reports (`coding#etl` 6).

## What separates a pass from a fail

106 of the 191 rejections come with a reason. Read and sorted by hand, about 25 name time that ran out or code that wasn't finished, and about as many a weak design answer. These are the candidates' own guesses. What employers and practice sites publish: [Monzo: Demystifying the backend engineering interview process (March 2025)](https://monzo.com/blog/demystifying-the-backend-engineering-interview-process); [Shopify Engineering: Nail your technical interview (July 2022)](https://shopify.engineering/nail-your-technical-shopify-interview); [Atlassian: Engineering interviews](https://www.atlassian.com/company/careers/resources/interviewing/engineering); [interviewing.io: Does communication matter? Scores of more than 100,000 practice interviews](https://interviewing.io/blog/does-communication-matter-in-technical-interviewing-we-looked-at-100k-interviews-to-find-out). Together they say:

1. Finishing isn't the bar at several employers. Working parts, a clear way of thinking and honest words about what is missing count.
2. Talking shows where you are, but it doesn't replace code that works. In the scores of the practice interviews, people with 4 points for code, 4 for solving and only 2 for communication went on 96 percent of the time. With 3, 3 and 4 they were turned down three times as often.
3. A small case that runs is worth more than a large one that doesn't.

The answer is in `coding#unfinished`.

## What was added

41 new answers. Each one has a question, a 30-second answer, five points, common mistakes and follow-up questions, and the sources stand in the file.

| File | Answers |
|---|---|
| `coding-topics-6.js` | How to find an approach, warm-ups, stack, binary search, linked list, dynamic programming, sorting by a rule, matrix, prefix tree, bits |
| `coding-topics-7.js` | A small REST API with tests, class design, task queue, round robin with bugs, three services in one answer, consistent hashing, changes with a start date, unfinished code |
| `coding-topics-8.js` | Object-oriented programming, SOLID and singletons, decorators, generators, threads or processes or asyncio, copies and types, which tests to write, classes in depth, slow code |
| `coding-topics-9.js` | Event loop, closures, React, Java, Spring, monolith or microservices |
| `design-topics-5.js` | Booking, wallet, chat, job scheduler, notifications, reviews and votes |
| `design-topics-6.js` | Who is nearby, a lock for many servers |

**Tests.** The Python ran in 3.14, the SQL in SQLite 3.51, the JavaScript in Node 20 and the plain Java in version 21. With all 41 answers in a copy of the site, `check-data.js` found no problems, and the site's tests for questions, learn page, search, links, pages and plans passed.

## Reported, but still without an answer

| Question | Reports | Why |
|---|---|---|
| Go: goroutines, channels, garbage collection | 16 | Nearly all from China and Taiwan. Worth writing when a posting names Go |
| A news feed such as Twitter | 7 | The site has it, but only as a case ("A social app: posts, follows and the home feed") |
| C++: memory, new and malloc | 4 | Not a language of the postings behind the site |
| Upload of large files, a web crawler, HTML and accessibility | 3 each | Different tasks under one name |
| Auction, .NET, risk checks, live streams, logic puzzles | 2 each | |

About 100 more questions are single ones or too vague to answer.

## What couldn't be checked

- **India is strong in this list** (213 reports), most of all among the knowledge questions. Decorators, generators and "overloading or overriding" may be less common elsewhere.
- **162 reports were read only as summaries,** because Glassdoor, LeetCode, Indeed and Reddit refuse automated reading or need a login. No login and no robot check was used.
- **The dates are rough.** 59 reports have none. For many others the year is when the page was posted or last changed, not when the interview was. In a random sample of seven reports, two pages name the month of the interview.
- **The questions hold up in that sample:** all 36 that were written down stand on the seven pages, and none was invented. The other reports were not read a second time.
- **About 50 reports from North America** are short public previews of 1Point3Acres threads. Their month and country are partly inferred.
- PracHub, Aced and FastPrep retell what candidates posted. Five Chinese posts come from accounts of training companies.
- The task with the courier router and the one with the employee records each come from one employer (DoorDash and Rippling).
- No dated question was found for Axiom, ID.me, Interos, Deloitte (US), GDIT, Nava, Oddball, MuleSoft or Navy Federal.
- **Not run, only compared with the documentation:** the React and Spring code, Redis commands, and what only PostgreSQL can do (`FOR UPDATE`, `SKIP LOCKED`, the rule against overlapping times).
- One employer page (Fly.io) holds hidden orders for automated readers. They were ignored.

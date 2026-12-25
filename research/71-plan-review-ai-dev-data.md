# 71. Do the study plans prepare you for the interview? AI, data and software jobs (2026-12-24)

This report tests the plans of six jobs: AI engineer, software engineer, data engineer, data analyst, analytics engineer and data scientist. Nothing on the site was changed.

- **Reviewed commit:** `32adeb03` (2026-12-24, 16:42). The work began at `3e676efe` (15:20). Main moved many times, so I built all 96 plans again on the newest commit. They are the same as on `7d91d500` (16:13), where I measured the coverage.
- **Better since the start of this review:** the cheat sheet has all areas (16:09). A mock interview checks what you said, and SQL tasks run on a real database (both 16:42). The rules of the plans didn't change.
- **The test:** 117 public interview reports with 781 questions. None of them is in the question bank behind the plans.
- **How to read "51 / 74":** the plan fully answers 51% of the new questions, and 74% at least in part.

## Verdict

Scores from 1 (poor) to 5 (very good). They are my opinion. The evidence for each one stands in the next table.

| Plan for the technical round | Coverage | Order | Time | Practice | Combination | Clarity | Verdict |
|---|---|---|---|---|---|---|---|
| AI engineer, 1 day | 3 | 3 | 2 | 2 | 3 | 5 | Ready after fixes |
| AI engineer, 2 days | 3 | 3 | 2 | 2 | 3 | 5 | Ready after fixes |
| Data engineer, 1 day | 4 | 4 | 2 | 2 | 2 | 5 | Ready after fixes |
| Data engineer, 2 days | 4 | 4 | 2 | 2 | 2 | 4 | Ready after fixes |
| Data analyst, 1 day | 3 | 3 | 2 | 2 | 2 | 4 | Ready after fixes |
| Data analyst, 2 days | 4 | 2 | 2 | 2 | 2 | 4 | Ready after fixes |
| Software engineer, 1 day | 2 | 3 | 2 | 1 | 2 | 5 | **Not ready** |
| Software engineer, 2 days | 2 | 2 | 2 | 1 | 2 | 5 | **Not ready** |

**The three main findings**

1. **The site has the answers, but the plans leave many of them out.** The whole site fully answers 69 to 83% of the new technical questions. The 1-day plans reach 38 to 60%.
2. **A plain list of the most asked questions does as well or better in 7 of 8 cases.** With the same number of questions, the list beats 5 of the 8 plans, 2 are equal, and 1 plan wins.
3. **There is too much reading and too little typing.** In 85 of the 117 reports, a technical round tested SQL or code. A 1-day plan has 1 to 3 tasks where you type, at 10 minutes each. The software engineer's plan can't open any of the site's 8 coding puzzles.

### The evidence for each score

| | AI engineer | Data engineer | Data analyst | Software engineer |
|---|---|---|---|---|
| **Coverage,** 1 day and 2 days | 51 / 74 and 60 / 84 | 60 / 88 and 70 / 93 | 53 / 82 and 67 / 90 | 38 / 72 and 41 / 81 |
| The plain list, same number of questions | 59 / 80 and 72 / 95 | 60 / 90 and 69 / 93 | 61 / 85 and 65 / 87 | 43 / 75 and 55 / 88 |
| **Order:** fully answered after 25, 50, 75 and 100% of the time, 1 day | 25, 40, 46, 51 | 29, 51, 56, 60 | 26, 46, 49, 53 | 31, 34, 37, 38 |
| The same for 2 days | 36, 49, 57, 60 | 48, 56, 64, 70 | 30, 50, 61, 67 | 34, 38, 38, 41 |
| **Time:** what the plan says, and what I calculate, 1 day | 5 h, but 7.5 to 8.5 h | the same | the same | the same |
| The same for 2 days | 9 h, but 14 to 15.5 h | 8 h, but 12 to 13.5 h | 9 h, but 14 to 15.5 h | 9 h, but 14 to 15.5 h |
| **Practice:** tasks where you type SQL or code, 1 day and 2 days | 1 of 6 and 3 of 11 | 2 of 6 and 2 of 10 | 2 of 6 and 3 of 11 | 3 of 6 and 4 of 11, none a puzzle |
| **Combination:** quiz questions that fit the five questions of their set | 9 of 15 | 4 of 20 | 3 of 15 | 4 of 15 |
| **Clarity** | One main button on each screen, and the next step is always named | The same, but set 13 (2 days) promises a task that doesn't exist | The same, but set 9 (1 day and 2 days) promises a task that doesn't exist | As for the AI engineer |

### The other plans

| Plan | Verdict | Why |
|---|---|---|
| Recruiter call, all jobs | Ready | With 4 hours it answers 50 to 92% of 68 new recruiter questions, about as many as the plain list. The lowest number is the AI engineer, with several questions from abroad |
| Technical round, 1 hour and 4 hours | Ready after fixes | The same order rule. 1 hour has no task at all, 4 hours has 4 |
| Technical round, analytics engineer | Ready after fixes | All 6 sets with a task have SQL on offer, and 1 opens it. With 2 days, 62 of 110 questions have no report behind them |
| Technical round, data scientist | Ready after fixes | 2 of 6 tasks are typed. Only 77 reports stand behind it. Not tested against new reports |
| Final loop, all jobs | Ready after fixes | No task at all, and few technical questions. Joined with the technical round it's much better, and that works today. See change 8 |
| Online test, all jobs | **Not ready** | In the 1-day plans, 39 to 59 of 60 questions have no report behind them, and many tasks are of the wrong kind. Not tested against new reports, because I collected no test questions. See change 8 |

## The 10 most valuable changes

They are sorted by how much I think they help you pass. That order is my opinion. The gains in points are measured.

### 1. Open the tasks that the round really tests

**Built on 2026-12-24, after the owner said yes.** The 8 puzzles and 2 class tasks are open in the plans for software, AI and data engineers. The six jobs of this report have a list of kinds, for the online test and for the other rounds (`tasks` in `site/data/plans.js`), and each set opens the kind that is furthest behind its share (`chooser` in `site/ask.js`). SQL, puzzles and backend design also come back in sets about other topics. Within 2 days, a data engineer gets one easy puzzle, and an analyst gets none. The other 12 code tasks are still closed.

**Two more puzzles, and 25 minutes for each one, on the same day (owner).** "Do the brackets in a config file match?" (stack) and "Which release broke it?" (binary search) were only for support, DevOps and solutions. Now the plans for software, AI and data engineers can open them too. A plan counts 25 minutes for every puzzle, for every job, and still 12 for any other task. So a few plans have one set less: the online test with 1 day for software, AI and machine learning engineers, with 2 days for software and machine learning engineers, and the technical round with 4 hours for implementation. A pattern that one puzzle practiced doesn't come again while another pattern waits. So the brackets are in the software engineer's 2-day plans, and with 1 day they are extra. Binary search comes only in the plan without a time limit, and for AI and data engineers that is so for both. What follows is the state before all of that.

- **Evidence:** SQL or code was tested in 21 of 27 new reports for data engineers, 29 of 41 for analysts, 25 of 29 for software engineers and 10 of 20 for AI engineers. In the data engineer's 1-day plan, 4 of the 6 sets with a task have SQL on offer. One opens it. Set 1 teaches SQL, has 13 SQL tasks to choose from, and opens a spoken "Find the cause".
- **First cause:** a set picks the kind of task by its number, and not by the round (`site/practice.html:107`).
- **Second cause:** tasks belong to roles. The topics of the software engineer's 2-day plan have 45 code tasks, but 22 of them are only for other roles. Among those are all 8 algorithm puzzles and the 2 tasks where you build a class. Of the 23 that are left, 16 are about pandas. The first set is called "Code puzzles and Python", and its task is about pandas. AI engineers and data engineers have the same role, so it's the same for them.
- **Do:** add the role `data-ai` to the 8 puzzles and the 2 class tasks (`sef-s01`, `sef-s05`, `sef-s06`, `sef-s14` to `sef-s19`, `sef-s21`), then look at the other 12. Give each job and round an order of kinds, such as SQL, Python, pipeline design, and let `kindsNow()` follow it. That also keeps puzzles out of the data engineer's sets.
- **Files:** `site/data/scen/solution-rounds.js`, `site/data/plans.js`, `site/practice.html`.
- **Until then, for puzzles:** Search opens them today, by name: "A robot on the warehouse floor" (grid), "When is the studio busy?" (intervals), "The ten busiest bike stations" (heap), "Fill the van" (dynamic programming), "Two parcels to a crate" (two pointers), "Which two invoices does this payment cover?" (hash map), "Do the brackets in a config file match?" (stack), "Which release broke it?" (binary search), "Seats on hold" and "A parking garage" (classes).
- **Until then, for SQL:** on My plan, tap "Choose how", turn on "Write SQL" or "Write a script or a command", and turn the other kinds off. That counts for every set that has such a task. It also gives every set a task, so 1 day grows from 300 to 360 counted minutes. I tested both ways.

### 2. Put the most asked questions first

- **Evidence:** within a topic, each further question loses 40% of its weight, so the sixth one counts 8%. That pushes out questions that are asked often. The software plan for 1 day leaves out dynamic programming (30 reports), the LRU cache (29) and the sliding window (24).
- **Measured gain** in fully answered questions, without this discount:

| | 1 day | 2 days | Check on unseen reports, 1 day and 2 days |
|---|---|---|---|
| AI engineer | 51 to 58 | 60 to 72 | +7 and +11 points |
| Data engineer | 60 to 60 | 70 to 70 | 0 and 0 |
| Data analyst | 53 to 62 | 67 to 65, with 15 questions fewer | +8 and -2 |
| Software engineer | 38 to 43 | 41 to 55 | +6 and +13 |

- **Do:** set `HELP` to 0. Keep the rule of at most 2 questions of one topic in a set. Do it together with change 5. Alone, it makes the first quarter of the analyst's day worse (17% instead of 26%).
- **Care:** `HELP` is one number for all 23 jobs, and I tested four. Test the others first, or make it a field of the job.
- **Files:** `site/ask.js:548`, and `BEFORE` in `tests/focus-test.js:70`.

### 3. Count real minutes, and study in two depths

- **Evidence:** one set is about 5,000 words, plus five answers aloud, a quiz and a task. I calculate 45 to 50 minutes with a task, and 30 to 35 without. The plan says 30 and 20. After the 6 hours of a day, 8 or 9 of the 12 sets are done.
- **More questions help only up to about 80.** For the AI engineer, the first 40 of the plain list fully answer 50%, 80 answer 71%, and 150 answer 76%.
- **Do:** the 25 most asked questions in depth (5 minutes each), and the next 45 in short: only the answer and the key points (1.5 minutes each). The site has both forms already, "Deep dive" and "Quick review", but a plan uses one of them for all questions. Take the time from the quiz. Add minutes for breaks, a second round and your own stories.
- **Files:** `ROOM` and `LEARN` in `site/ask.js:731`, `TASK` in line 831, `balance()` in line 832, and the choice of the form in `site/learn.html:182`.

### 4. Start with your own project, and give it time

- **Evidence:** "Walk me through an AI project that you built" is in 178 of 534 reports, twice as many as the next question. In the new reports, 50 of 117 asked about an own project after the recruiter call, and 73 of 117 asked for a project or a work story. The plan gives it the same 5 minutes as any other question.
- **Do:** begin with 25 to 35 minutes. Write the 2-minute version in My stories and say it twice. Say it again in the evening.
- **Files:** `balance()` in `site/ask.js`, `morning()` in `site/plan.html:357`, `site/data/plans.js`.

### 5. Add the new reports, first for the data jobs

- **Evidence:** 734 reports stand behind the order for software engineers, but only 115 for data engineers and 84 for analysts. The most asked question of the data engineer was named 8 times. I added half of the new reports and tested the plan on the other half. After the first quarter of the day, it fully answers 42% instead of 29% (data engineer) and 35% instead of 25% (analyst).
- **Do:** one row for each question, then run `node tools/build-asked.mjs`. The links are at the end of this report.
- **Files:** `research_notes/Asked questions by job/`, `site/data/asked.js` (made by the script).

### 6. Write the tasks that are missing

- **Evidence:** no task on the site lets you type a binary tree (41 of 734 software reports), an LRU cache (29) or a linked list (24). The most asked pattern, steps in a grid (76), has one task, and it's a hard one. None builds a small RAG pipeline, which 17 AI reports asked for. Analysts have only 2 Python tasks for the topics of their plan, and Python came up in 9 of 41 new reports.
- **SQL runs, Python doesn't.** Since 16:42, SQL tasks run on a real database when the site comes from your own computer. In my test, 29 of the 32 ran and gave the right rows for the model answer, and a wrong query was caught in all 29. For Python the page only looks for patterns in your answer (`site/scenarios.html:596`), so wrong code can pass.
- **Do, in this order:** an easy grid search, a tree, an LRU cache, a class that grows in levels, a RAG pipeline in plain Python, pandas for analysts (join, group, missing values). After that, run Python too, the same way as SQL.
- **Files:** `site/data/scen/code.js`, `site/data/subjects.js`, `check-answer.js`, `site/scenarios.html`.

### 7. A plan of its own for machine learning engineers, then Focus for these jobs

- **Evidence:** 41% of the 210 open postings that fit "AI engineer" are for machine learning engineers. `research/65-check-ai-design-business.md` read 57 interviews for that title, and 28 had questions on the basics of machine learning. The plan counts those as less important. All my 20 AI reports are for AI engineers, so **my scores say nothing about the machine learning title.**
- **Do:** split the job. Then start Focus with the specialties in part 7 below.
- **Files:** `site/data/paths.js:551`, `site/data/plans.js`, `site/data/focus.js`. Another session has a draft of Focus for all jobs that isn't on main yet.

### 8. Repair the final loop and the online test

**Partly built on 2026-12-24, after the owner said yes.** The final loop of 12 jobs now has sets from the technical round of the same job (`research/81-technical-sets-final-loop-2026-12-24.md`), but still no tasks. In the online tests for data engineers, data analysts, analytics engineers and data scientists, SQL comes first since change 1. What follows is the state before that.

- **Final loop:** it never has a task (`site/ask.js:843`). But 15 new software reports describe an on-site or final part, and 7 of them had live coding there. For AI engineers it was 3 of 6. The 1-day plan for the final loop fully answers 48% (software), 36% (AI), 36% (analyst) and 25% (data engineer) of all technical and final questions.
- **Online test:** SQL should come first, but the rule for that in `site/practice.html:108` isn't reached in a plan, because line 107 returns before it. The data engineer's test plan has SQL on offer in 3 sets and opens none.
- **Until then, for a final loop:** join both rounds in one plan. Open the plan for the technical round, tap Change and "Pick the interview", choose the same job and "Final loop", and tap "Add it to my plan". With 1 day, the share of fully answered technical and final questions rises from 36 to 49% (AI), from 25 to 57% (data engineer), from 36 to 56% (analyst) and from 48 to 52% (software). The plan then has 6 tasks instead of none.
- **Do:** give the final loop tasks, and add the first sets of the technical round to it. Change the order of the two lines. In a test plan, say how many questions have no report behind them.
- **Files:** `site/ask.js`, `site/practice.html`, `site/data/plans.js`.

### 9. Let the quiz ask what the set has just taught

- **Evidence:** a quiz picks its questions by topic. In 13 sets, 20 of 65 quiz questions had to do with the five questions of their set (my own reading). An analyst's quiz asked about AWS Cost Explorer.
- **Do:** link each quiz question to the question it belongs to. Until then, use half of the quiz time to say earlier answers again from memory. A large review of study methods rates that high, and reading again low.
- **Files:** `quizTopics()` in `site/quiz.html:225`, `tools/subject-picks.js`, `site/data/picks.js`.

### 10. Make the cheat sheet the first and the last step, and fill its gaps

- **Evidence:** it stands below the first set, but the plan names no moment and counts no time for it. I took 40 random new questions for each job and checked whether a line of the 15 min version helps with the answer:

| | Questions with a helpful line | The sheet alone, a part counts half | The five answers of set 1, about the same time | After a quarter of the 1-day plan, without and with the sheet | At the end of the day |
|---|---|---|---|---|---|
| Data engineer | 24 of 40 | 30% | 20% | 40 and 49% | 71 and 74% |
| Data analyst | 23 of 40 | 29% | 18% | 40 and 49% | 72 and 72% |
| Software engineer | 14 of 40 | 18% | 14% | 42 and 48% | 54 and 56% |
| AI engineer | 13 of 40 | 16% | 21% | 34 and 40% | 65 and 65% |

- **So reading it first helps when time is short,** most for the two data jobs. It brings little once the whole day is done. Reports 70 and 72 advise the same. In report 72, half of a technician's day covers 52% with the sheet, and 31% without it.
- **Gaps:** in the AI engineer's 15-minute sheet, AI systems have 68% of the reported questions, but 36% of the concepts. 16 of its 103 concepts belong to topics that no report names for this job, such as sales tax and Medicare claims. The analyst's sheet has no window functions, which 6 of 41 new reports asked for.
- **Do:** make it the first step, to see which words are new, and the last one, right before the interview. Leave out topics that no report names for the job.
- **Files:** `automatic()` in `site/concepts.js:438`, `site/plan.html:384`, and `ai.js`, `data-1.js`, `data-2.js` and `db.js` in `site/data/concepts/`.

**A small repair:** six sets promise a task that doesn't exist, because `balance()` counts the tasks of all roles. They are set 13 of the data engineer and the data scientist, set 9 of the analyst, and in the online test sets 11 and 13 of the data engineer and set 9 of the software engineer. Two other jobs have it too: the data center technician (sets 1, 6 and 12) and cloud support (online test, set 17).

**Three changes touch rules that the owner set on 2026-12-24,** so they need a decision first: quizzes and tasks get about the same time (change 3), a plan has no steps of its own (changes 4 and 10), and all topics of a job fit into the 15 min cheat sheet (change 10).

## The best plan for 1 day and 2 days (my proposal)

- **Questions:** the most reported ones for the job, with the new reports added, in plain order. The lists stand after the four plans. Only the form and the grouping are my choice.
- **Format:** each question gets the form of the interview. SQL and code are typed, designs are drawn and said, the project is told.
- **Time:** 360 and 660 minutes of work, the same as the site has for 1 day and 2 days.
- **Are the words new to you?** Read the 15 min cheat sheet before the first block, and leave out the last ten questions in short. Change 10 has the numbers.
- **You can use it today.** Tasks have their name here, and Search finds them by it. Where the site has no task, type the answer in an editor and compare it with the answer of the question. The SQL tasks run on a real database, except the one with MERGE.

**What it would bring.** I built each list with half of the new reports and tested it on the other half, ten times.

| | Today's plan, in the same real time | Proposal | From the questions in depth alone | Minutes of typing, today and proposed |
|---|---|---|---|---|
| AI engineer, 1 day | 47 / 67 | 65 / 87 | 39 | 10 and 75 |
| AI engineer, 2 days | 59 / 83 | 75 / 95 | 45 | 30 and 165 |
| Data engineer, 1 day | 54 / 81 | 65 / 92 | 45 | 20 and 110 |
| Data engineer, 2 days | 63 / 92 | 68 / 93 | 51 | 20 and 205 |

**Read this with care:** the proposal counts a question as prepared even when you only read it in short, without "They ask next". That is generous. The true number lies between the two columns, for example between 39 and 65% for the AI engineer with 1 day. So better coverage is likely, but not proven. The time for typing is certain, and I can't measure how much it helps.

### AI engineer, 1 day

| Time | Minutes | What to do |
|---|---|---|
| 09:00 | 30 | **Your project, aloud.** A 2-minute version with one number, one failure and one decision. Say it twice, and record the second time |
| 09:30 | 75 | **15 questions in depth.** Try first, read, then say it: RAG, transformers, vector search, why models make things up, MCP, chunks, agents, evals |
| 10:45 | | Break, 15 minutes |
| 11:00 | 75 | **Type code.** A small RAG pipeline in plain Python (35). Review an AI tool's fix: "The AI tool's fix passes the test. Is it right?" (20). One puzzle: the fewest steps in a grid (20) |
| 12:15 | | Lunch, 60 minutes |
| 13:15 | 30 | **Draw and say two designs.** An agent that answers customers, with its loop in plain code (15). RAG for a company (15) |
| 13:45 | 35 | **23 questions in short:** the answer and the key points |
| 14:20 | | Break, 15 minutes |
| 14:35 | 35 | **22 more in short** |
| 15:10 | 30 | **Mock interview.** 8 of the 25 questions in depth, in mixed order |
| 19:30 | 30 | **Second round.** Only what went badly, and your project once more |
| Next morning | 20 | Cheat sheet, 15 min version. Your introduction once, and two questions to ask them |

### AI engineer, 2 days

| Time | Minutes | What to do |
|---|---|---|
| **Day 1,** 09:00 | 35 | **Your project, aloud,** with the three questions that follow: why this way, what broke, what did it cost |
| 09:35 | 75 | **15 questions in depth,** as above |
| 10:50 | | Break, 15 minutes |
| 11:05 | 80 | **Type code.** The RAG pipeline (35), then a test harness for a model: "A small eval harness" (45) |
| 12:25 | | Lunch, 60 minutes |
| 13:25 | 40 | **Design aloud:** the agent for customers, with its limits, its cost and what happens when a tool fails |
| 14:05 | 50 | **33 questions in short** |
| 14:55 | | Break, 15 minutes |
| 15:10 | 20 | **From memory:** the 15 of this morning, in mixed order |
| 19:30 | 30 | **Second round,** and two work stories |
| **Day 2,** 09:00 | 25 | **From memory:** what went badly yesterday |
| 09:25 | 50 | **10 more in depth:** a chat that gets too long, RAG metrics, reranking, kinds of AI, cost, the KV cache, wrong answers, prompts with examples, your two-minute version, LangGraph or a plain loop |
| 10:15 | | Break, 15 minutes |
| 10:30 | 85 | **Type code.** Two puzzles: the fewest steps in a grid, and "Which two invoices does this payment cover?" (50). A small repo with failing tests, with an AI tool (35) |
| 11:55 | | Lunch, 60 minutes |
| 12:55 | 35 | **Design aloud:** RAG for a company. Then: it is too slow and too expensive |
| 13:30 | 48 | **32 questions in short** |
| 14:20 | | Break, 15 minutes |
| 14:35 | 45 | **A whole mock interview:** project, 6 questions, one design |
| 19:30 | 22 | **Second round:** what the mock interview showed |
| Next morning | 20 | Cheat sheet, 15 min version, and your introduction |

### Data engineer, 1 day

| Time | Minutes | What to do |
|---|---|---|
| 09:00 | 25 | **Your pipeline project, aloud:** how much data, which schedule, what broke. Then "Why this team?" and your introduction |
| 09:25 | 75 | **Type SQL.** Six short queries (50): the third highest salary, customers with no paid order, HAVING, active users in 7 days, logins on 3 days in a row, one scan instead of three. Then "7-day rolling average with a missing day" (25) |
| 10:40 | | Break, 15 minutes |
| 10:55 | 55 | **11 questions in depth:** Spark jobs, slow joins, RDD or DataFrame, lakehouse, warehouse, HDFS, big data, a table past 1 TB, slow queries, incremental models, data quality |
| 11:50 | 35 | **Type Python.** A warm-up without library functions (10). "Read every page of a list API" (25) |
| 12:25 | | Lunch, 60 minutes |
| 13:25 | 45 | **On paper and aloud.** A pipeline from app events to dashboards, also when the data grows (25). The tables for a ride app and for a photo app (20) |
| 14:10 | 35 | **23 questions in short** |
| 14:45 | | Break, 15 minutes |
| 15:00 | 33 | **22 more in short** |
| 15:35 | 20 | **Mock interview:** 5 questions, and one query from an empty page |
| 19:30 | 20 | **Second round:** only what went badly |
| Next morning | 17 | Cheat sheet, 15 min version, and your introduction |

### Data engineer, 2 days

| Time | Minutes | What to do |
|---|---|---|
| **Day 1,** 09:00 | 35 | **Your pipeline project, aloud,** with the three questions that follow |
| 09:35 | 80 | **Type SQL, part 1.** The six short queries (55). "Top 2 campaigns per advertiser, keeping ties" (25) |
| 10:55 | | Break, 15 minutes |
| 11:10 | 55 | **11 questions in depth,** as above |
| 12:05 | | Lunch, 60 minutes |
| 13:05 | 45 | **On paper and aloud.** The pipeline from app events to dashboards (25). The tables for a ride app and for a photo app (20) |
| 13:50 | 45 | **Type Python.** A warm-up (10), then "Read every page of a list API" (35) |
| 14:35 | | Break, 15 minutes |
| 14:50 | 40 | **25 questions in short** |
| 19:30 | 30 | **Second round,** and one work story |
| **Day 2,** 09:00 | 25 | **From memory:** what went badly yesterday |
| 09:25 | 80 | **Type SQL, part 2.** Two payment tables with duplicates (20). Employees and their managers (10). "7-day rolling average with a missing day" (20). "Apply a change feed with MERGE when a key repeats" (30) |
| 10:45 | | Break, 15 minutes |
| 11:00 | 35 | **7 more in depth:** star schema, a type 2 dimension, a daily load that can run twice, lifetime sales, a Snowflake stream and task, SQL you can trust, Airflow |
| 11:35 | 45 | **On paper and aloud.** "Kafka events into an hourly lakehouse table" (25). The top 10 titles in each time window (20) |
| 12:20 | | Lunch, 60 minutes |
| 13:20 | 30 | **Find the fault:** "Cleared Airflow task doubled a day of payments", "One Spark task runs 38 minutes in a join stage" |
| 13:50 | 30 | **20 questions in short** |
| 14:20 | | Break, 15 minutes |
| 14:35 | 45 | **A whole mock interview:** project, live SQL, 5 questions, a pipeline |
| 19:30 | 22 | **Second round:** what the mock interview showed |
| Next morning | 18 | Cheat sheet, 15 min version, and your introduction |

### The questions behind the four plans

In the order of the reports, the new ones included.

**AI engineer**

- **In depth in both plans:** (1 to 25) an AI project that you built; a coding problem that you have never seen; RAG explained; an agent that answers customers; transformers; vector search and HNSW; your take-home in three minutes; RAG for a company; why models hallucinate; supervised and unsupervised learning; MCP and function calling; chunks; what "agentic" means; a repo with an AI assistant; how a language model works; an agent that waits for a person; LangChain and LangGraph; embeddings; a small repo with failing tests; an agent that loops forever; how to evaluate answers; a project that you led; a small RAG pipeline in Python; several agents; a small agent without a framework.
- **In depth with 2 days, in short with 1 day:** (26 to 35) a chat that gets too long; RAG metrics; bi-encoder, cross-encoder and reranking; generative or agentic AI; too slow and too expensive; the KV cache; confident but wrong answers; zero-shot, few-shot and chain of thought; your two-minute version; LangGraph or a plain loop.
- **In short in both plans:** (36 to 70) from prototype to production; GRPO, DPO and RLHF; choosing a model; the wrong tool; an open model on your own servers; fifty teams want AI tools; quick Python questions; review a function; prompt injection and personal data; LoRA; SQL you can trust; bias, variance and overfitting; how you keep up with AI; a feature that users call useless; temperature; kinds of RAG; the depth of a binary tree; tell me about yourself; write a prompt, live; backpropagation; top products in plain Python; RAG, fine-tuning or prompting; JSON that breaks the schema; two numbers that add up to a target; the fewest steps in a grid; object-oriented programming; AI tools in your daily work; guardrails; a dashboard for an agent; a messy CSV file; accuracy, precision and recall; two answers that both look good; a key-value store that grows in levels; a change of the system prompt; which subscribers will cancel.
- **In short, only with 2 days:** (71 to 100) process, thread and coroutine; a small job service; a task manager in an AI-allowed round; a chatbot that streams; 10,000 documents; two pointers; meeting rooms; a recommendation system; evaluating an agent; defend your RAG pipeline; BERT and GPT; dynamic programming; joins that keep everyone; matching brackets; LRU cache; bagging and boosting; why this team; every page of an API; simple rules instead of an LLM; a small bank in code; local and session storage; PDFs with tables and scans; vague questions; design ChatGPT; a voice agent; the longest common subsequence; k-means from scratch; a vague request; an answer from an old policy; an LLM as a grader.

**Data engineer**

- **In depth in both plans:** (1 to 25) a project that you led; a pipeline on AWS that keeps up with growth; the third highest salary; narrow and wide transformations, and a slow join; what happens when a Spark job runs; lakehouse or warehouse; warehouse or database; why this team; customers with no paid order; HAVING; from app events to dashboards; RDD, DataFrame or Dataset; one scan instead of three; tables for a ride app; HDFS; big data and the three Vs; active users in 7 days; how you make sure the data is right; tables for a photo app; a table past 1 TB; a slow query; incremental models; logins on 3 days in a row; words in reverse order; tell me about yourself.
- **In depth with 2 days, in short with 1 day:** (26 to 35) how a project of yours broke; a Snowflake stream and task; SQL you can trust; two payment tables with duplicates; employees and their managers; star schema; the top 10 titles in each time window; a type 2 customer dimension; lifetime sales; a daily load that can run twice.
- **In short in both plans:** (36 to 70) Airflow; a slow Redshift query; unclear requirements; an AI interviewer; object-oriented programming; the AWS services you know; duplicate rows; the latest order of each customer; a small ETL function; a hundred times the data; the fastest crossing; a product's path from the vendor; a wrong count of active users; a price below the last three sales; a slow query in Snowflake; a fitness app; change data capture; a task that fails in 10% of runs; 600 million Kafka events a day; your take-home; a CSV file into a database; two numbers that add up to a target; the top 2 in each category; shallow and deep copy; how to measure a launch; a messy file; a small repo with failing tests; review a function; top products in plain Python; Kafka; a service that gets slower; slow code; a daily sales report; joins in pandas; a 50 GB file.
- **In short, only with 2 days:** (71 to 80) rows after a join; two numbers that disagree; a migration that froze production; the order in which SQL runs; slowly changing dimensions; real time or batch; monthly retention; star or snowflake schema; a pipeline for documents; iPaaS.

From place 61 on, only one report asked each of the data engineer's questions, so their order there is chance.

## The eight points in detail

The numbers are measured, unless the text says that they are calculated. My opinions are marked.

### 1 and 2. Coverage, and the comparison with a plain list

For every new question I looked for the questions on the site that answer it, before I looked at which plan has them. The plain list is the site's own list of the most reported questions for the job and round, in order.

| Technical round | Plan | List, same number of questions | Difference in fully answered, with its 95% range | List with 3 minutes for each question, same counted time | Whole site |
|---|---|---|---|---|---|
| AI engineer, 1 day | 51 / 74 | 59 / 80 | -8 (-13 to -1) | 72 / 95, 100 questions | 75 / 99 |
| AI engineer, 2 days | 60 / 84 | 72 / 95 | -12 (-16 to -6) | 74 / 97, 183 questions | |
| Data engineer, 1 day | 60 / 88 | 60 / 90 | +1 (-3 to +4) | 69 / 93, 92 questions | 83 / 98 |
| Data engineer, 2 days | 70 / 93 | 69 / 93 | +1 (0 to +2) | the list ends at 92 | |
| Data analyst, 1 day | 53 / 82 | 61 / 85 | -8 (-12 to -4) | 65 / 87, 92 questions | 78 / 97 |
| Data analyst, 2 days | 67 / 90 | 65 / 87 | +3 (+1 to +5) | the list ends at 92 | |
| Software engineer, 1 day | 38 / 72 | 43 / 75 | -5 (-10 to -1) | 52 / 86, 100 questions | 69 / 100 |
| Software engineer, 2 days | 41 / 81 | 55 / 88 | -15 (-26 to -5) | 61 / 97, 183 questions | |

The list "with 3 minutes" has no quiz and no tasks, so it fits more questions. This test counts only questions. It gives a plan no credit for tasks.

**How many questions are worth it.** Fully answered by the first questions of the list, tested on reports it had not seen:

| Questions | 20 | 40 | 60 | 80 | 100 | 150 |
|---|---|---|---|---|---|---|
| AI engineer | 34 | 50 | 59 | 71 | 75 | 76 |
| Data engineer | 43 | 54 | 63 | 68 | 70 | the list ends |
| Data analyst | 44 | 55 | 63 | 65 | 69 | the list ends |
| Software engineer | 28 | 43 | 43 | 47 | 51 | 56 |

**Where the 1-day plans are weak** (fully answered, or at least in part):

- **AI engineer:** puzzles 45 / 45, machine learning 48 / 59, code tasks 17 / 100. Agents, RAG and language models: 52 / 82.
- **Data engineer:** tools by name 25 / 69, code tasks 0 / 20. SQL is strong with 91 / 95.
- **Data analyst:** Python 13 / 33, statistics 36 / 73, business cases 47 / 93.
- **Software engineer:** system design 18 / 68, code tasks 26 / 74, puzzles 29 / 67.

**Asked, but missing on the whole site:** Delta files behind a view, Synapse pools, a chart of a distribution in Python, Power Query merge or append, CHAR or VARCHAR, how to write a trigger, a join in SAS, Spring AI. **Only partly there:** self-attention written by hand, a store with nested transactions, a crawler with threads, collaborative editing, a text editor with undo, iterators, ETL or ELT, data profiling, the formula for a sample size, gradient descent.

### 3. Order

Questions fully answered after 25, 50, 75 and 100% of the time, in percent. The list has 3 minutes for each question.

| | Plan, 1 day | List, 1 day | Plan, 2 days | List, 2 days |
|---|---|---|---|---|
| AI engineer | 25, 40, 46, 51 | 38, 53, 64, 72 | 36, 49, 57, 60 | 50, 68, 73, 74 |
| Data engineer | 29, 51, 56, 60 | 44, 56, 68, 69 | 48, 56, 64, 70 | 50, 68, 69, 69 |
| Data analyst | 26, 46, 49, 53 | 43, 56, 62, 65 | 30, 50, 61, 67 | 52, 65, 65, 65 |
| Software engineer | 31, 34, 37, 38 | 31, 43, 47, 52 | 34, 38, 38, 41 | 43, 48, 56, 61 |

- **The first quarter counts most:** it brings 45 to 83% of what the whole plan brings.
- **The software plans then stand still.** After the first quarter of 1 day, 9 more sets add 7 points.
- **The analyst's plan for 2 days starts weakly:** 30% after the first quarter, against 45% for the plain list with the same number of questions.

**Often reported, but left out** (from the 40 most reported questions, with the number of reports):

| Job | Left out with 1 day | Left out with 2 days |
|---|---|---|
| AI engineer | a small agent without a framework (17), generative or agentic AI (16), several agents (16), reranking (16), LangGraph or a plain loop (15), a chat that gets too long (15), confident but wrong answers (15), RAG metrics (15) | several agents (16), LangGraph or a plain loop (15), a chat that gets too long (15), RAG metrics (15) |
| Software engineer | dynamic programming (30), LRU cache (29), sliding window (24), linked lists (24), two pointers (22), binary search (20), heap (20), decorators (19), intervals (17) | sliding window (24), linked lists (24), two pointers (22), binary search (20), heap (20), intervals (17) |
| Data engineer | active users in 7 days (2), a query that slows down in Snowflake (2) | none |
| Data analyst | expected value (3), income statement (3), semantic layer (2), an AI project that you built (2) | none |
| Analytics engineer | none | none |
| Data scientist | expected value (2), income statement (2), choosing a test (2), p-value (2) | none |

No plan has the same question twice. At most two pairs in a plan ask nearly the same.

### 4. Time

I opened whole sets in the browser and counted the words: five answers have 1,560 to 1,900, the mock interview about 1,300, and the quiz 1,700 to 2,200, with the missed ones that come again. People read about 200 to 240 words a minute. With trying first, speaking, thinking and typing, I get the minutes of change 3. **They are calculated. I didn't time a person.**

- The 1-day plan fills 300 of 360 minutes, and 2 days fill 480 to 550 of 660. The plan doesn't say what the rest is for.
- There are no minutes for breaks, for a second round or for your own stories. The tab Interview lists your stories only for the morning.
- Each task counts 10 minutes. Where a design task names its own time, it says 8 to 120, mostly 20 or 45.

### 5. Hands-on practice

| | Technical rounds in the new reports | Puzzles in the question bank | Puzzle time I suggest, 1 day and 2 days |
|---|---|---|---|
| Software engineer | a puzzle in 16 of 29, other code in 16, design in 14 | 46% of the reports | 90 to 100 minutes, and 3 hours. Add 45 to 60 minutes, and 2 hours, for building a class |
| AI engineer | a puzzle in 4 of 20, other code in 6, language models in 9 | 27% | 20 to 30 minutes, and 50 to 60 |
| Data engineer | SQL in 15 of 27, Python in 13, a puzzle in 5 | 4% | 10 minutes of easy warm-ups, and 10 to 20 |
| Data analyst | SQL in 27 of 41, business cases in 18, Python in 9, a puzzle in 4 | 3% | none, or 10 minutes. The time belongs to SQL |

The last column is my opinion. The mock interview now checks your words against the key points, but I didn't test how well it judges.

For puzzles, a few patterns go a long way: in `research/58-more-questions-developer-2026-12-23.md`, building a class, grids and trees, the hash map, the stack and easy warm-ups cover 76% of 323 reports that name a coding task. A puzzle needs 20 to 25 minutes of solving, so reading ten of them in short is not practice.

### 6. Combination, and the cheat sheet

- **Every topic gets the same mix.** For 1 day: 40% reading, 20% mock interview, 20% quiz, 20% tasks. A SQL query, a design and a story are all practiced the same way.
- **Best form, in my opinion:** type SQL and code, draw and say a design, tell a project or story, say a concept from memory. The quiz fits facts that look alike.
- **The cheat sheet belongs at the start and at the end.** Change 10 has the test. The 15 min version is short enough: about 1,500 words, 6 iPad screens. The 60 min version is only reading, so it can replace a tired hour, but not the practice.
- **It now has all areas.** Of the terms that the new reports named, the 15 min version has 22 of 38 (AI), 13 of 26 (data engineer), 17 of 23 (analyst) and 10 of 14 (software).

**What to add to it next,** with the number of new reports that asked:

1. **Data analyst:** window functions and ranks (6), pandas basics (3), DDL and DML (2), UNION or UNION ALL (1).
2. **Data engineer:** late data and watermarks (3), Databricks (3), the Delta table and its log (2), BigQuery (2), schema changes, checkpoints, data profiling (1 each).
3. **AI engineer:** making inference cheaper (3), gradient descent (2), several agents (2), prompts with examples (2), LangGraph (2), data that changes after launch (2), bias and variance, cross-validation (1 each).
4. **Software engineer:** caching (3), LRU cache (2), trie (2), rate limits (1).

### 7. Focus: which specialties and tools first

I read 949 US postings that were open on 2026-12-24. The percentages say how many of them name it. Which specialties come first is my opinion.

| Job | Postings | First specialties | First tools | Thin on the site |
|---|---|---|---|---|
| Data engineer | 73 | Lakehouse with Spark (58%), warehouse with dbt (52%), streaming (32%) | Airflow 49, Spark 48, AWS 40, dbt 38, Snowflake 37, Kafka 29, Iceberg 26, Databricks 21 | No question names Databricks, Iceberg, BigQuery or Dagster. Databricks or Delta came up in 6 of 27 new reports |
| AI engineer | 210 | LLM apps and agents (82%), machine learning (33%), evals (40%) | AWS 26, PyTorch 23, TypeScript 22, RAG 20, MCP 17, vector search 14 | One question on PyTorch, none on TypeScript |
| Data analyst | 27 | Dashboards (59%), warehouse and dbt (59%), experiments (26%) | dbt 44, Tableau 41, Snowflake 37, Looker 37, R 26, Power BI 15 | One question on Tableau, seven on Power BI, none on R |
| Software engineer | 470 | Back end (62%), front end (36%), cloud and platform (34%), AI products (44%) | AWS 33, Kubernetes 32, TypeScript 28, React 25, Java 23, Go 23, C++ 17 | No question names Go, TypeScript or Rust |
| Analytics engineer | 30 | Warehouse and dbt | dbt 67, Snowflake 60, Airflow 43, Looker 30 | |
| Data scientist | 139 | Experiments (60%), modeling | R 21, dbt 19, Spark 17 | No question on R |

SQL and Python belong in the standard plan of the data jobs, not in Focus: SQL is in 73 to 100% of their postings, Python in 74 to 87%. **I would start with the data engineer,** because there the tools differ most from posting to posting, and the site has gaps.

### 8. Reader's view, on a phone and an iPad

- The next step is always clear. My plan has one main button, "Start", and the last screen of a set names the next set.
- My plan takes 2 phone screens or 1.2 iPad screens. An open answer takes 2.5 to 4 phone screens.
- Nothing runs over the side, and no page had a script error.
- The 15 min cheat sheet starts with all areas closed. With "Open all" it is about 13 phone screens or 6 iPad screens.

## All 96 plans

Minutes that the plan counts as "enough", then questions, then topics. The site has 50, 200, 360 and 660 minutes for the four times.

| Job | Round | Reports | 1 hour | 4 hours | 1 day | 2 days | Questions without a report, 1 day and 2 days |
|---|---|---|---|---|---|---|---|
| AI engineer | Recruiter call | 133 | 50, 15, 13 | 140, 35, 22 | 220, 55, 24 | 220, 55, 24 | 10 of 55, 10 of 55 |
| AI engineer | Online test | 70 | 50, 15, 12 | 180, 35, 15 | 300, 60, 15 | 500, 100, 21 | 39 of 60, 79 of 100 |
| AI engineer | Technical round | 534 | 50, 15, 10 | 180, 35, 18 | 300, 60, 23 | 550, 110, 47 | 0 of 60, 0 of 110 |
| AI engineer | Final loop | 253 | 50, 15, 9 | 140, 35, 20 | 240, 60, 32 | 440, 110, 38 | 1 of 60, 31 of 110 |
| Software engineer | Recruiter call | 99 | 50, 15, 11 | 140, 35, 19 | 200, 50, 23 | 200, 50, 23 | 13 of 50, 13 of 50 |
| Software engineer | Online test | 169 | 50, 15, 10 | 180, 35, 14 | 300, 60, 14 | 450, 90, 17 | 41 of 60, 71 of 90 |
| Software engineer | Technical round | 734 | 50, 15, 10 | 180, 35, 23 | 300, 60, 36 | 550, 110, 57 | 0 of 60, 0 of 110 |
| Software engineer | Final loop | 208 | 50, 15, 8 | 140, 35, 21 | 240, 60, 33 | 440, 110, 47 | 7 of 60, 46 of 110 |
| Data engineer | Recruiter call | 51 | 50, 15, 9 | 140, 35, 14 | 140, 35, 14 | 140, 35, 14 | 10 of 35, 10 of 35 |
| Data engineer | Online test | 5 | 50, 15, 9 | 180, 35, 9 | 300, 60, 11 | 430, 85, 16 | 54 of 60, 79 of 85 |
| Data engineer | Technical round | 115 | 50, 15, 8 | 180, 35, 18 | 300, 60, 28 | 480, 95, 33 | 0 of 60, 3 of 95 |
| Data engineer | Final loop | 98 | 50, 15, 8 | 140, 35, 17 | 140, 35, 17 | 140, 35, 17 | 3 of 35, 3 of 35 |
| Data analyst | Recruiter call | 56 | 50, 15, 9 | 140, 35, 15 | 140, 35, 15 | 140, 35, 15 | 8 of 35, 8 of 35 |
| Data analyst | Online test | 8 | 50, 15, 9 | 180, 35, 10 | 300, 60, 11 | 370, 75, 19 | 55 of 60, 70 of 75 |
| Data analyst | Technical round | 84 | 50, 15, 10 | 180, 35, 21 | 300, 60, 34 | 550, 110, 41 | 0 of 60, 19 of 110 |
| Data analyst | Final loop | 118 | 50, 15, 8 | 140, 35, 19 | 200, 50, 22 | 200, 50, 22 | 4 of 50, 4 of 50 |
| Analytics engineer | Recruiter call | 52 | 50, 15, 9 | 140, 35, 15 | 140, 35, 15 | 140, 35, 15 | 9 of 35, 9 of 35 |
| Analytics engineer | Online test | 1 | 50, 15, 6 | 180, 35, 8 | 300, 60, 15 | 330, 65, 18 | 59 of 60, 64 of 65 |
| Analytics engineer | Technical round | 45 | 50, 15, 13 | 180, 35, 23 | 300, 60, 27 | 550, 110, 34 | 12 of 60, 62 of 110 |
| Analytics engineer | Final loop | 99 | 50, 15, 8 | 140, 35, 16 | 140, 35, 16 | 140, 35, 16 | 2 of 35, 2 of 35 |
| Data scientist | Recruiter call | 58 | 50, 15, 9 | 140, 35, 14 | 160, 40, 16 | 160, 40, 16 | 13 of 40, 13 of 40 |
| Data scientist | Online test | 7 | 50, 15, 7 | 180, 35, 7 | 300, 60, 9 | 450, 90, 17 | 57 of 60, 87 of 90 |
| Data scientist | Technical round | 77 | 50, 15, 11 | 180, 35, 22 | 300, 60, 27 | 480, 95, 34 | 0 of 60, 6 of 95 |
| Data scientist | Final loop | 114 | 50, 15, 8 | 140, 35, 19 | 200, 50, 24 | 200, 50, 24 | 6 of 50, 6 of 50 |

- **Mix in the technical round:** 1 hour has 30 minutes of reading, 15 of mock interview, 5 of quiz and no task. From 4 hours on, reading takes about 40%, and the other three about 20% each.
- **Mix in the final loop and the recruiter call:** half reading, a quarter mock interview, a quarter quiz, no tasks.
- **Mix in the online test:** from 4 hours on, about 40% reading, 40% quiz and 20% tasks, no mock interview.

## How sure this is

- **The new reports:** 41 for data analysts, 29 for software engineers, 27 for data engineers, 20 for AI engineers, from October 2025 to December 2026. All four jobs have more than 15. 87 of the 117 come from one site, PracHub, and many analyst reports there look retold. One AI report has 73 of the 200 AI questions. Counted as an average per report, the share of fully answered questions moves by at most 3 points for three of the jobs, and by up to 7 points for the analyst.
- **My own rating decides what "fully answered" means:** the short answer, the key points or a follow-up on the page has it. Two other AI sessions rated 80 of the questions without seeing the plans or my ratings. They agreed with my level in 70 to 76% of the cases, and they were stricter: 45% instead of 52% for the 1-day plans. The analyst is the least certain. The comparison of plan and list came out the same way.
- **So** take the levels as plus or minus 10 points, and trust the comparisons more.
- **Postings:** from public job boards of technology companies (Greenhouse, Lever, Ashby), at most 3 for each employer. Banks, government and companies with their own systems are missing. 27 analyst postings are few.
- **The test of the cheat sheet is small:** 40 questions for each job, rated once, by me. Chance alone can move these shares by about 15 points.
- **Not tested:** real interviews, real study time, and the analytics engineer and data scientist against new reports.

## Sources

- Reading speed: [Brysbaert 2019](https://doi.org/10.1016/j.jml.2019.104047), 190 studies. Study methods: [Dunlosky and others 2013](https://doi.org/10.1177/1529100612453266).
- Notes in this folder: 49 (short plans), 57 and 58 (reported questions), 61 (scoring), 64 and 65 (checks of the content). Reports 70 and 72 test the plans of the other jobs in a similar way. Report 70 comes to the same main findings.
- The employers in these links are the ones whose reports turned up in the search. Four Glassdoor reports were read through search summaries, and two from CSDN were translated.

### The 117 new reports

**AI engineer (20).** PracHub: [1](https://prachub.com/interview-experiences/superhuman-ai-engineer-interview-experience-the-mail-role-disappeared-mid-process) [2](https://prachub.com/interview-experiences/tesla-ai-engineer-interview-on-perception-segmentation-and-model-drift-15187) [3](https://prachub.com/interview-experiences/binary-search-leadership-questions-and-two-graph-rounds-36584) [4](https://prachub.com/interview-experiences/linkedin-ai-engineer-interview-starting-with-a-recruiter-phone-screen-14097) [5](https://prachub.com/interview-experiences/mistral-ai-ai-engineer-interview-with-a-cross-time-zone-intake-call-33005) [6](https://prachub.com/interview-experiences/project-presentation-and-a-20-minute-self-attention-exercise-36569) [7](https://prachub.com/interview-experiences/bosch-ai-engineer-interview-on-computer-vision-with-a-late-presentation-request-15292) [8](https://prachub.com/interview-experiences/ai-system-design-screen-and-ranking-metrics-36293) [9](https://prachub.com/interview-experiences/canonical-ai-engineer-interview-written-school-history-questionnaire-and-cognitive-test-4030) [10](https://prachub.com/interview-experiences/oxygen-x-ai-engineer-interview-with-an-initial-hr-screen-4846) [11](https://prachub.com/interview-experiences/salesforce-senior-ai-engineer-interview-experience-onsite-coding-project-offer-the-next-day) [12](https://prachub.com/interview-experiences/siemens-ai-engineer-interview-with-two-rounds-13937) [13](https://prachub.com/interview-experiences/mercor-applied-ai-engineer-interview-experience-referral-network-coding-and-a-live-search-system-build). GeeksforGeeks: [1](https://www.geeksforgeeks.org/interview-experiences/betopia-interview-experience-for-ai-engineer/). Glassdoor: [1](https://www.glassdoor.com/Interview/ZeMoSo-Interview-Questions-E825125.htm) [2](https://www.glassdoor.com/Interview/Calix-Interview-Questions-E13819.htm) [3](https://www.glassdoor.com/Interview/SimilarWeb-Interview-Questions-E995824.htm) [4](https://www.glassdoor.com/Interview/LinkedIn-Senior-AI-Engineer-Interview-Questions-EI_IE34865.0,8_KO9,27.htm). CSDN: [1](https://aicoding.csdn.net/6a696c96662f9a54cb9589cb.html) [2](https://adg.csdn.net/6a5d9a66662f9a54cb9104d0.html).

**Data engineer (27).** PracHub: [1](https://prachub.com/interview-experiences/citi-data-engineer-interview-with-practical-sql-questions-11069) [2](https://prachub.com/interview-experiences/adyen-data-engineer-interview-with-live-code-review-and-system-design-30115) [3](https://prachub.com/interview-experiences/apple-data-engineer-interview-experience-rejected-after-two-technical-rounds-but-the-nicest-interview-yet) [4](https://prachub.com/interview-experiences/meta-data-engineer-interview-experience-taskmanager-sorting-problem-extended-to-multi-level-parent-child-tasks) [5](https://prachub.com/interview-experiences/ibm-data-engineer-interview-with-bigquery-pyspark-and-orchestration-questions-39171) [6](https://prachub.com/interview-experiences/accenture-data-engineer-interview-with-sql-and-auto-loader-questions-39642) [7](https://prachub.com/interview-experiences/amazon-data-engineer-interview-on-pipelines-stakeholder-metrics-and-dashboards-299) [8](https://prachub.com/interview-experiences/nielsen-data-engineer-interview-on-sql-and-pipeline-troubleshooting-39387) [9](https://prachub.com/interview-experiences/v4c-ai-data-engineer-interview-with-sql-python-and-cloud-fundamentals-39574) [10](https://prachub.com/interview-experiences/commonwealth-bank-data-engineer-interview-centered-on-prior-pipeline-work-39630) [11](https://prachub.com/interview-experiences/google-data-engineer-interview-experience-hiring-manager-chat-a-confusing-2d-array-data-cleaning-screen-rejected-30-minutes-later) [12](https://prachub.com/interview-experiences/delta-tables-storage-layouts-and-a-pyspark-question-36761) [13](https://prachub.com/interview-experiences/sql-windows-python-manipulation-and-a-sensor-data-pipeline-36326) [14](https://prachub.com/interview-experiences/data-pipeline-design-and-a-project-walkthrough-across-three-rounds-36363) [15](https://prachub.com/interview-experiences/openai-data-engineer-interview-with-a-measurement-system-question-in-the-recruiter-screen-39202) [16](https://prachub.com/interview-experiences/python-deduplication-conditional-sql-and-an-etl-project-walkthrough-36365). aced.io: [1](https://www.aced.io/experiences/meta-facebook-senior-data-engineer-interview-f71127) [2](https://www.aced.io/experiences/amazon-senior-data-engineer-interview-445a6f) [3](https://www.aced.io/experiences/instinctools-senior-data-engineer-interview-25ca60) [4](https://www.aced.io/experiences/deloitte-data-engineer-interview-bcc16b) [5](https://www.aced.io/experiences/infosys-senior-data-engineer-interview-219593) [6](https://www.aced.io/experiences/fractal-data-engineer-interview-0beb50) [7](https://www.aced.io/experiences/doordash-data-engineer-interview-0e18b0) [8](https://www.aced.io/experiences/accenture-data-engineer-interview-184fb8) [9](https://www.aced.io/experiences/quantum-black-data-engineer-interview-74e036). Grow Data Skills: [1](https://learn.growdataskills.com/experience/Microsoft_%7C_Data_Engineering_Interview_Experience) [2](https://learn.growdataskills.com/experience/Expedia_%7C_Senior_Data_Engineer_Interview_Experience).

**Data analyst (41).** PracHub: [1](https://prachub.com/interview-experiences/pwc-data-analyst-interview-with-an-hr-screen-and-director-discussion-1781) [2](https://prachub.com/interview-experiences/tesla-data-analyst-live-sql-assessment-with-four-problems-39422) [3](https://prachub.com/interview-experiences/gartner-data-analyst-interview-with-an-aptitude-test-and-four-interviews-39001) [4](https://prachub.com/interview-experiences/data-analyst-interviews-on-sql-dashboards-and-sales-cases-36602) [5](https://prachub.com/interview-experiences/r-sum-based-data-analyst-rounds-and-live-sql-36712) [6](https://prachub.com/interview-experiences/affirm-senior-data-analyst-interview-experience-rejected-after-a-three-part-virtual-onsite-for-rambling-answers) [7](https://prachub.com/interview-experiences/five-data-analyst-rounds-with-excel-and-team-conversations-36710) [8](https://prachub.com/interview-experiences/two-one-hour-live-coding-rounds-in-sql-and-python-36499) [9](https://prachub.com/interview-experiences/elimination-screens-and-two-interviews-on-sql-fundamentals-36498) [10](https://prachub.com/interview-experiences/python-take-home-notebook-and-a-data-analyst-interview-36502) [11](https://prachub.com/interview-experiences/excel-lookup-questions-mysql-and-probability-puzzles-36541) [12](https://prachub.com/interview-experiences/fleet-investment-case-graph-analysis-and-a-sql-assessment-36542) [13](https://prachub.com/interview-experiences/sql-assessment-and-a-past-project-presentation-to-five-people-36549) [14](https://prachub.com/interview-experiences/sql-and-a-spreadsheet-case-on-whether-to-keep-a-program-36589) [15](https://prachub.com/interview-experiences/three-onsite-sessions-combining-product-sense-modeling-sql-and-python-36546) [16](https://prachub.com/interview-experiences/sql-an-ants-puzzle-and-a-propensity-modeling-discussion-36301) [17](https://prachub.com/interview-experiences/virtu-financial-data-analyst-interview-with-a-coin-game-and-whiteboard-sql-39083) [18](https://prachub.com/interview-experiences/onemain-financial-data-analyst-interview-with-three-case-studies-36251) [19](https://prachub.com/interview-experiences/data-analyst-rounds-on-payment-metrics-and-timed-sql-36240) [20](https://prachub.com/interview-experiences/sql-window-functions-and-a-product-metrics-case-36372) [21](https://prachub.com/interview-experiences/timed-sql-code-review-and-a-live-analyst-interview-36191) [22](https://prachub.com/interview-experiences/agoda-data-analyst-interview-on-sample-size-and-hypothesis-testing-35645) [23](https://prachub.com/interview-experiences/sql-window-frames-customer-segmentation-and-fraud-detection-36114) [24](https://prachub.com/interview-experiences/coforge-data-analyst-screen-on-power-bi-and-sql-34064) [25](https://prachub.com/interview-experiences/sql-excel-and-project-questions-before-an-hr-conversation-36123) [26](https://prachub.com/interview-experiences/second-lowest-salary-sql-and-a-database-fundamentals-round-36136) [27](https://prachub.com/interview-experiences/deloitte-data-analyst-interview-with-a-technical-case-and-sql-fundamentals-39096) [28](https://prachub.com/interview-experiences/accenture-data-analyst-interview-with-group-work-and-pandas-performance-questions-33586) [29](https://prachub.com/interview-experiences/rippling-data-analyst-interview-with-a-45-minute-sql-challenge-30051) [30](https://prachub.com/interview-experiences/goldman-sachs-data-analyst-interview-with-sql-tableau-and-published-metrics-reconciliation-33635) [31](https://prachub.com/interview-experiences/sallie-mae-data-analyst-interview-with-a-join-written-in-sql-and-sas-30330) [32](https://prachub.com/interview-experiences/revolut-data-analyst-interview-with-cross-border-authorization-metrics-and-sql-33638) [33](https://prachub.com/interview-experiences/stryker-data-analyst-interview-with-sql-questions-and-no-reply-after-the-manager-interview-30341) [34](https://prachub.com/interview-experiences/data-analyst-screen-and-a-stakeholder-visualization-discussion-36579) [35](https://prachub.com/interview-experiences/live-sql-reporting-case-and-a-culture-interview-36594) [36](https://prachub.com/interview-experiences/glovo-data-analyst-interview-with-sql-and-a-five-interviewer-business-case-33640) [37](https://prachub.com/interview-experiences/hellofresh-data-analyst-interview-with-dbt-and-a-customer-acquisition-case-39174) [38](https://prachub.com/interview-experiences/swiggy-data-analyst-interview-with-sql-excel-and-pandas-1771) [39](https://prachub.com/interview-experiences/datadog-data-analyst-interview-with-four-rounds-sql-and-a-data-presentation-11693) [40](https://prachub.com/interview-experiences/meesho-data-analyst-sql-test-and-two-case-focused-interviews-9095). GeeksforGeeks: [1](https://www.geeksforgeeks.org/interview-experiences/tiger-analytics-interview-experience-for-trainee-analyst-on-campus-2027/).

**Software engineer (29).** PracHub: [1](https://prachub.com/interview-experiences/robinhood-software-engineer-interview-experience-employee-referrals-and-a-hiring-manager-who-kept-asking-why) [2](https://prachub.com/interview-experiences/rubrik-software-engineer-interview-experience-a-reverse-trie-for-threat-scores-then-one-reader-and-multiple-writers) [3](https://prachub.com/interview-experiences/j-p-morgan-software-engineer-interview-experience-oa-a-three-round-super-day-then-team-matching) [4](https://prachub.com/interview-experiences/ripple-senior-staff-software-engineer-interview-experience-a-30-minute-hm-call-and-a-risk-score-ood-coding-round) [5](https://prachub.com/interview-experiences/rippling-software-engineer-interview-experience-future-employee-updates-and-sizing-a-news-aggregator-on-the-spot) [6](https://prachub.com/interview-experiences/doordash-software-engineer-interview-experience-open-book-rounds-with-ai-coding-and-debugging-then-team-match) [7](https://prachub.com/interview-experiences/anthropic-software-engineer-interview-experience-three-talk-only-onsite-rounds-no-coding-or-system-design) [8](https://prachub.com/interview-experiences/verkada-software-engineer-interview-experience-ad-server-system-design-onsite-stuck-on-atomic-conditional-updates) [9](https://prachub.com/interview-experiences/microsoft-software-engineer-interview-experience-rate-limiter-lru-cache-and-a-traffic-replay-design) [10](https://prachub.com/interview-experiences/sig-software-engineer-interview-experience-repeat-questions-then-a-cash-register-design-rejection) [11](https://prachub.com/interview-experiences/google-software-engineer-interview-experience-l4-rejection-after-a-communication-round-and-an-ai-coding-round) [12](https://prachub.com/interview-experiences/linkedin-senior-software-engineer-interview-experience-infra-phone-screen-rejected-the-same-day) [13](https://prachub.com/interview-experiences/bytedance-software-engineer-interview-experience-tiktok-phone-screen-with-two-leetcode-originals) [14](https://prachub.com/interview-experiences/openai-software-engineer-interview-experience-poker-hand-coding-and-a-power-grid-design-question-in-one-screen) [15](https://prachub.com/interview-experiences/salesforce-software-engineer-interview-experience-the-ai-labs-rotational-fellowship-interview-felt-like-a-pm-interview) [16](https://prachub.com/interview-experiences/meta-senior-software-engineer-interview-experience-an-e6-rejection-the-morning-after-five-interviews) [17](https://prachub.com/interview-experiences/samsung-software-engineer-screen-with-a-word-search-grid-and-project-walkthrough-2081) [18](https://prachub.com/interview-experiences/fanatics-software-engineer-interview-experience-phone-screen-ascii-price-chart-then-hiring-manager-and-three-onsites). aced.io: [1](https://www.aced.io/experiences/microsoft-software-engineer-interview-5c40e3) [2](https://www.aced.io/experiences/indeed-software-engineer-interview-c189ed) [3](https://www.aced.io/experiences/openai-software-engineer-interview-20a84c) [4](https://www.aced.io/experiences/anthropic-senior-software-engineer-interview-2ffa5f) [5](https://www.aced.io/experiences/amazon-software-engineer-interview-c1a514) [6](https://www.aced.io/experiences/google-senior-software-engineer-interview-f2f92a) [7](https://www.aced.io/experiences/nooks-software-engineer-interview-51a30e) [8](https://www.aced.io/experiences/bloomberg-senior-software-engineer-interview-1f89e3) [9](https://www.aced.io/experiences/cursor-software-engineer-interview-a9c32f) [10](https://www.aced.io/experiences/commure-software-engineer-interview-67bde8). DEV: [1](https://dev.to/narasimma/my-technical-interview-experience-at-trident-software-solutions-chennai-december-7-2026-3ppg).

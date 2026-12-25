# Which practice asks for typing or a microphone (2026-12-24)

The owner never types and never uses a microphone on the site. This note lists every kind of practice that had a field for an answer: what it was, when it came, and what stands in its place. The fields went away the same evening.

All sections but the next two describe the site at commit `c45454b0` (2026-12-24, 19:55), before that change. The sources are the code, the data and the git history. A place such as `mock.html:139` means line 139 of `site/mock.html` at that commit. "Ran" means that I ran the code in a copy. "Read" means that I only read it.

## The answer

- **Nine kinds of practice had a field:** the mock interview, six kinds of tasks on `scenarios.html`, one kind on `case.html`, and the form of My stories.
- **Only one of the nine fields was new on 2026-12-24:** the box in the mock interview (`32adeb03`, 16:36). The other eight came between 2026-12-16 and 2026-12-23.
- **But the plans led to them by themselves only since that day.** Before 13:47 no set had a part with a field, unless the reader chose one (0 of 3,983 sets). At `c45454b0` it was 2,231 of 2,782 sets, or 80%.
- **No page could open the microphone.** One label told the reader to use the microphone of the keyboard (`mock.html:139`).
- **For taps only, 30 tasks have no list of points to tick:** all 22 of "Work out the numbers" and all 8 of "Write it yourself". Section 5 names them. In the first ones the reader ticks each number instead. The other 8 have only the two buttons.

## What stands in the place of each field

| Kind, with its new name | Now |
|---|---|
| Mock interview | "Answer out loud or in your head." Then "I have answered", the key points to tick, the 30-second answer, and "Not yet" or "Got it". An answer after less than 5 seconds can only be "Not yet" |
| SQL queries, Scripts and commands, Plans and designs, Emails and ticket replies | One line says how to think it through, such as "In your head or out loud: the tables, the joins, the filter and the groups." Then "Show the answer", the points of a good answer to tick, the good answer with its result, and the two buttons. The point about the length of a text is left out |
| Work out the numbers | The numbers as a list, "Show the answer", then each number with the way to it, and a tick for each one that was right |
| Business case | The same. Steps with choices are tapped, and a wrong choice can only be "Not yet" |
| Config files and scripts | "Say your plan, or think it through." Then "Show the answer", the steps with the code, and the two buttons |
| My stories | A story opens as text, also with a part missing. A question without a story says so. The form opens only after a tap on "Edit" or "Write it" |

- **Ticks count.** "Got it" with less than half of the points ticked counts as "Not yet", as in a mock interview (`Ask.thin`). Without any tick, only the button counts.
- **Gone with the fields:** `check-answer.js`, `POST /api/check`, the database for SQL, the log of checks, and the drafts of tasks. No sign-in is needed.
- **It can't come back unnoticed:** `tests/case-test.js` looks for fields on every task of `scenarios.html` and `case.html`, before and after the answer. `tests/practice-test.js` does it for the mock interview.
- **Open:** the page can check a number by itself only when there are choices to tap. 133 numbers have none (section 5).

## 1. Every kind that had a field

| Name at `c45454b0` | New name | Page and line | How many | The field | What the page did with the text | Added by |
|---|---|---|---|---|---|---|
| Mock interview | the same | `mock.html:139` | 1,193 questions | text box, only when the site comes from `serve.js` | sent it to Claude Code on the same computer (`POST /api/check`, `check-answer.js`), which ticked the key points | `32adeb03`, 2026-12-24 16:36 |
| Write SQL | SQL queries | `scenarios.html:612` | 32 tasks | text box | ran the query on a real database when served, else word patterns (25 tasks) or the reader's own ticks (7 tasks) | `5cd0a0bc`, 2026-12-16 12:03 |
| Write a script or a command | Scripts and commands | `scenarios.html:612` | 67 tasks | the same text box | word patterns, never run | `1c43c841`, 2026-12-22 18:22 |
| Write an email or ticket reply | Emails and ticket replies | `scenarios.html:612` | 34 tasks | the same text box | word patterns, and a word count in 33 tasks | `5cd0a0bc`, 2026-12-16 12:03 |
| Design it in writing | Plans and designs | `scenarios.html:612` | 40 tasks | the same text box | nothing: the reader ticked the points | `5cd0a0bc`, 2026-12-16 12:03 |
| Work out the numbers | the same | `scenarios.html:712` | 22 tasks, 83 fields | number fields | compared each number with the answer | `5cd0a0bc`, 2026-12-16 12:03 |
| Business case | the same | `scenarios.html:757` | 11 tasks, 60 steps: 50 with a field, 10 with choices to tap (`:754`) | number fields | compared each number with the answer | `5cd0a0bc`, 2026-12-16 12:03 |
| Write it yourself | Config files and scripts | `case.html:158` | 8 whole tasks | text box | nothing: it only stood beside the answer | `f7493f3b`, 2026-12-23 22:40 |
| My stories, the form | the same | `behavioral.html:939`, `:940` (name), `:943` (notes) | 55 questions | one text box for each part of a story | saved it, and said which part comes next (`:594-605`) | `5cd0a0bc`, 2026-12-16 12:03, in its present form `6cc3bc4a`, 2026-12-24 16:21 |

Good to know:

- The tasks page had 421 tasks: 206 with a field and 215 with taps. It had 156 tasks (49 with a field) on 2026-12-16, and 411 (197) at the end of 2026-12-23. `62b996d2` added 5 with a field on 2026-12-24, and `c78980ff` added 4.
- The 8 tasks of "Write it yourself" are `devops#wr-k8s`, `wr-docker`, `wr-flow`, `wr-tf`, `sc-gap`, `sc-diff`, `sc-merge` and `sc-order`.
- The form of My stories opened by itself when a question had no story, or when a part was missing (`behavioral.html:1001`). Ran: without a saved story, all 55 questions opened as a form.
- Three other ways led to the box of the mock interview: Repeat (`practice.html:156`), Review (`review.html:153`) and the step "Repeat what you rated Not yet" on My plan (`plan.html:475`).
- 21 topics had only tasks with a field: code-ai, rounds-fde, explain, legacy-move, ml-basics, ml-rank, ml-live, code-build, python-deep, design-backend, program-sense, spend, ie, sc-case, demand, ship-data, crm-admin, gtm-build, attribution, payments and hr-data.
- Some fields are no practice: search and filter fields, "how many" fields, the name and time of a plan, your own topics (`edit.html:328`, `:355`), and the text of a job posting (`index.html:204`).

## 2. The commits of 2026-12-24 that put more of them into plans

I ran the plan engine of each commit. The settings: a new reader with nothing saved, 5 questions in a set, quick reading, one task for each set, no choices of one's own. All jobs of that commit (23 at `4add6603`, 25 at `c45454b0`), 4 rounds, and 5 times left (1 hour, 4 hours, 1 day, 2 days, no date). Only the sets that the plan counts as enough. "With a field" means a mock interview after `32adeb03` with the site served, or a task with a field.

| Commit | Time | What it did | Sets | Sets with a field | Tasks with a field |
|---|---|---|---|---|---|
| `4add6603` | 13:39 | the state before | 3,983 | 0 | 0 |
| `dcfb845a` | 13:47 | the plan puts tasks into its sets by itself | 3,983 | 489 (12%) | 489 |
| `32adeb03` | 16:36 | the box in the mock interview | 3,990 | 3,275 (82%) | 497 |
| `20d3c2d1` | 18:00 | the state before the next line, with one more job | 4,108 | 3,374 (82%) | 507 |
| `6951da3d` | 18:03 | shorter plans, so fewer sets | 2,595 | 2,062 (79%) | 392 |
| `17892483` | 18:10 | a list of task kinds for six jobs, and coding puzzles open | 2,595 | 2,099 (81%) | 508 |
| `4acbac37` | 18:24 | set 1 begins with the cheat sheet | 2,597 | 2,100 (81%) | 511 |
| `62b996d2` | 18:55 | a new job: machine learning engineer | 2,706 | 2,190 (81%) | 551 |
| `c78980ff` | 19:30 | lists of task kinds for four more jobs | 2,706 | 2,190 (81%) | 572 |
| `e66aea9f` | 19:38 | the plan picks each task, with 25 minutes for a puzzle | 2,700 | 2,149 (80%) | 495 |
| `03d1292a` | 19:39 | technical sets in the final loop | 2,782 | 2,231 (80%) | 495 |
| `c45454b0` | 19:55 | the end state | 2,782 | 2,231 (80%) | 495 |

- **More tasks with a field:** `dcfb845a` first, then `17892483` (116 more), `62b996d2` (40), `c78980ff` (21) and `4acbac37` (3).
- **More sets with a field:** `32adeb03` by far, because most sets have a mock interview. `03d1292a` added 82 sets with one.
- **Fewer:** `6951da3d` and `e66aea9f`.
- At the end, 2,093 sets had a mock interview, and 138 more had a task with a field before an online test. With the site opened as a file, only the 495 tasks had a field.

| Round | Sets before (`4add6603`) | Sets at `c45454b0` | With a field | Sets with a task | Tasks with a field |
|---|---|---|---|---|---|
| Recruiter call | 752 | 440 | 440 | 0 | 0 |
| Online test | 934 | 689 | 138 | 255 | 138 |
| Technical round | 1,425 | 954 | 954 | 604 | 357 |
| Final loop | 872 | 699 | 699 | 0 | 0 |

By time left, the sets with a field at `c45454b0` were 75 of 100 (1 hour), 233 of 301 (4 hours), 313 of 421 (1 day), 469 of 609 (2 days) and 1,141 of 1,351 (no date). The last section has the numbers by job.

## 3. Kinds that never had a field

At `c45454b0` none of them had a field for an answer. For the kinds with a page of their own I also looked through the history of that page, and there was no text box or number field for an answer. For the kinds on `scenarios.html` and `case.html` I looked at the first version of the page too. For the two kinds of My stories I looked at `c45454b0` only.

| Name | Page | What the reader does | How many |
|---|---|---|---|
| Read the answers | `learn.html` | thinks of the answer or says it, opens it, taps "Got it" or "Not yet" | 1,193 questions |
| Listen and answer | `listen.html` | hears a question, says the answer out loud, hears the answer, taps. The device speaks, it does not listen | the same 1,193 |
| Quick quiz | `quiz.html` | taps an option | 2,892 questions |
| Read and decide | `scenarios.html` | taps an option | 117 tasks |
| Pick the best answer | `scenarios.html` | taps the most and the least effective answer | 64 tasks |
| Put the steps in order | `scenarios.html` | taps Up and Down | 34 tasks |
| Find the cause | `case.html` | says each step out loud, opens it, taps | 282 tasks |
| Role play | `case.html` | the same | 40 tasks |
| Design a solution | `case.html` | says it out loud or draws it, opens it, taps | 25 tasks |
| My stories, telling one | `behavioral.html` | tells it out loud with a clock, then ticks the points | 55 questions |
| My stories, Pick the best answer | `behavioral.html` | taps | 55 drills |
| Work Styles practice | `workstyles.html` | taps | 18 pairs, 24 statements |
| Cheat sheet | `read.html` | reads, with one field to filter | 2,450 lines, 282 topics |
| Words | `terms.html` | reads, with one search field | 2,938 words |
| Last 10 minutes | `brief.html` | reads and ticks a list | 1 page |

"Out loud" on these pages means into the room. Nothing records it.

## 4. Where the site named a microphone

- **`mock.html:139`**, the label of the box: "Say your answer. Tap the box, then the microphone on the keyboard, or type." Opened as a file, the page said only "Say your answer out loud."
- **`mock.html:66`**, a comment in the code that says the same.
- **`README.md:92`**: "You speak into a box with the microphone of the keyboard, or type".
- **`tests/practice-test.js:457`** checks the words of that label.
- **`research/73-plan-review-study-method.md:227`** gives the advice to speak into the box.
- **`practice.html:131`** did not name it, but meant it: "Speak or type, and the site checks your answer."

These lines are about real calls and real tests, not about practice: `brief.js:154` ("Camera, microphone and the meeting link work."), and answers and questions on online tests and video calls in `site/data/` (`interview/hire-topics-1.js`, `interview/oa-topics-1.js`, `-2`, `-4`, `interview/oa-sources.js`, `interview/design-topics-8.js`, `-9`, `q/oatests.js`, `t/oatests.js`).

No page has code that records sound: no SpeechRecognition, getUserMedia or MediaRecorder, now or in the history of the `.html`, `.js` and `.mjs` files. `listen.js:6` and `:88` only let the device read aloud.

## 5. What the data hold for taps only

| Kind | In a real interview (from the site's data and notes) | Good answer | Points to tick | Missing |
|---|---|---|---|---|
| Mock interview | spoken (`site/data/interview/hire-review.js:31`) | all | all, 3 to 5 each | nothing. 7 questions have no next question |
| Write SQL | typed, in a shared editor or a timed test (`bi-topics-4.js:151`, `:159`) | all | all, 3 to 7 | `dai-sql-s01` to `dai-sql-s07` have no hint, result, explanation or rubric |
| Write a script or a command | typed (`devops-topics-4.js:242`, `:253`). In 7 of 20 support and 7 of 20 DevOps reports people had to write or trace code (`research/70-plan-review-support.md:87`) | all | all, 2 to 10 | nothing |
| Write an email or ticket reply | typed, as a written exercise with an hour or some days (`support-topics-1.js:195`) | all | all, 5 to 9 | no hint. In 33 tasks one point is the length, which needs a text |
| Design it in writing | talked and drawn, not written (`design-topics-1.js:79`, `research/20-light-system-design-2026-12-22.md:9`) | all | all, 6 to 10 | no hint, no rubric |
| Work out the numbers | said out loud, with the numbers on paper (`analytics-topics-1.js:34`, `research/72-plan-review-datacenter-program.md:163`) | the way to the result, all | **none in all 22** | points, and choices for all 83 numbers. A reason (`why`) stands at 36 of them |
| Business case | the same | all | all, 2 to 3 | choices in 50 of 60 steps |
| Write it yourself | typed while somebody watches. One report (`devops-topics-4.js:230`) | the steps with the code, all | **none in all 8** | points |
| My stories, the form | told out loud (`site/behavioral.html:875`). Writing is only to prepare | an invented example at 22 of 55 | all, 3 to 6 | an example at 33 |

Files without a folder in this table are in `site/data/interview/`.

**No list of points to tick (30):**

- Write it yourself: the 8 tasks named in section 1.
- Work out the numbers: `dcc-c01` to `dcc-c12`, `ana-k01`, `ana-k02`, `pm-c01`, `ae-cal-01` to `ae-cal-04`, `gdb-intake-x1`, `gdb-renewals-x1`, `gdb-tte-x2`.

**Numbers without choices to tap (133):** the 83 numbers of the same 22 tasks, and 50 steps of the 11 business cases: `ana-c01` 4 of 5, `ana-c02` 4 of 4, `ana-c03` 4 of 5, `ana-c04` 4 of 4, `dcc-k01` 5 of 6, `dcc-k02` 5 of 6, `pm-k01` 5 of 6, `ae-c01` 5 of 6, `ae-c02` 3 of 5, `gdb-signals-x1` 5 of 6, `gdb-trees-x1` 6 of 7.

**Story questions without an example (33):** ai-use, ambiguity, leaving, fast-quality, explain, feedback, facts, strengths, weakness, negotiation, ethics, idea, teaching, diff-style, handover, outage, say-no, gov, shifts, fix-returned, forecast-wrong, detail, built-used, reliability, procedure, sensitive, equity, team-first, messy-deadline, risky-change, blame, on-call, part-mismatch.

## 6. What hung on the fields

**Rules for an empty field**

- A task with an empty field had the button "Show the answer" and was saved with 0 points, so it came back as missed. Ran: this was so for all 206 tasks. In 47 of them (40 designs, 7 SQL) the reader could tick points first. The other 159 said "You looked at the answer first." (`scenarios.html:431`).
- In a mock interview, an empty box in less than 5 seconds could only be "Not yet" (`mock.html:84`, `:191`, `:228`).

**Words that sent the reader to write or type**

- `scenarios.html`: how an answer is checked (`:93-100`), "Try it in a real terminal" (`:614`), "Write it myself" (`:628`), "paste it into a chat with Claude" (`:636`), "Run it yourself" (`:696`), "then type each number" (`:711`, `:747`).
- `case.html:130`: "Write it here or on paper."
- `behavioral.html`: "Write my first story" (`:867`, `:1173`), "Write these first" (`:873`), "Write a new one" (`:1086`), "Write this story" (`:1144`), "Write a story" (`:1294`), "paste it into a chat with Claude" (`:1054`).
- `quiz.html:521`: "say it or write it down". `quiz.html:135`: "Copy results for Claude".
- `learn.html:675`: "Choose, calculate or write". `learn.html:688`: "Write the query", a title over lines to read.
- `practice.html:132`: "Find a fault, write SQL or answer a customer."
- The names of the kinds stand in `ask.js:403-416` and `search.js:20`.
- Advice on the tasks page: `roles/bi-ae.js:32`, `roles/data-ai.js:29`, `roles/devops.js:30`.
- `README.md:90`, `:92`, `:100`, `:233-252`, and `AGENTS.md:46`, `:69-71`.

**Code, saved data and tests**

- `check-answer.js`, and `serve.js:15`, `:25`, `:241-256`, `:289`, `:325`.
- Saved texts: `wrote` (`common.js:136`), shown again in the history (`history.js:70`, `:78`, `:85`), drafts of tasks (`scenarios.html:204-206`), and the log of checks, `private/checks.jsonl`. I did not open that log.
- Tests: `check-answer-test.js`, `serve-test.js:156-182`, `practice-test.js:444-504`, `:588`, `:818-823`, `case-test.js:373-378`, `:434`, `:482-485`, `stories-test.js:124`, `:146`, `:171-178`, `review-stories-layout-test.js:82`.

**Outside the site:** the two chat skills in `.claude/skills/` (`mock-interview`, `voice-quiz`) ask for spoken or typed answers in a chat. `labs/support/` has tasks for a terminal.

## 7. The plans by job at `c45454b0`

Each job has 20 plans (4 rounds, 5 times). The kinds are those of the tasks with a field.

| Job | Sets | Sets with a field | Tasks with a field | Which kinds |
|---|---|---|---|---|
| Cloud support engineer | 153 | 115 | 5 | Write it yourself 3, script 2 |
| IT technician or IT analyst | 101 | 85 | 3 | email or reply 3 |
| Support engineer | 117 | 82 | 10 | script 5, Write it yourself 5 |
| DevOps, SRE or platform engineer | 136 | 110 | 22 | script 10, design 6, Write it yourself 6 |
| Data center technician | 79 | 66 | 0 | none |
| Data center operations | 73 | 60 | 0 | none |
| Solutions engineer | 113 | 84 | 16 | script 10, SQL 3, design 2, email or reply 1 |
| Forward deployed engineer | 125 | 90 | 27 | email or reply 9, script 8, design 8, Write it yourself 2 |
| Implementation and customer success | 114 | 84 | 13 | design 6, script 5, SQL 1, numbers 1 |
| GTM engineer | 90 | 77 | 10 | script 4, email or reply 4, business case 2 |
| Analytics engineer or BI engineer | 133 | 115 | 60 | SQL 41, design 10, script 8, business case 1 |
| Data analyst | 121 | 102 | 39 | SQL 30, script 4, business case 4, numbers 1 |
| Data engineer | 118 | 98 | 45 | SQL 20, script 17, design 8 |
| Data scientist | 123 | 102 | 43 | SQL 21, numbers 9, business case 7, script 6 |
| Machine learning engineer | 123 | 107 | 42 | script 38, design 4 |
| AI engineer | 164 | 143 | 55 | script 50, design 5 |
| Software engineer | 170 | 150 | 59 | script 55, design 3, Write it yourself 1 |
| Business, sales or revenue operations | 119 | 92 | 11 | numbers 5, business case 4, SQL 2 |
| Project controls and scheduling | 80 | 61 | 2 | numbers 2 |
| Program or project manager | 94 | 77 | 6 | business case 4, numbers 2 |
| Procurement and buying | 87 | 63 | 3 | business case 3 |
| Logistics and supply planning | 91 | 67 | 6 | email or reply 4, numbers 2 |
| Industrial engineering | 90 | 66 | 6 | email or reply 4, numbers 2 |
| Data center capacity | 89 | 69 | 11 | numbers 7, business case 4 |
| First calls and final steps, any job | 79 | 66 | 1 | email or reply 1 |
| **All** | **2,782** | **2,231** | **495** | script 222, SQL 118, design 52, numbers 31, business case 29, email or reply 26, Write it yourself 17 |

## What I ran, and what I only read

- **Ran, in a copy of `c45454b0`:** the counts of tasks, questions and data fields. The plan engine of 12 commits. All 206 tasks with an empty field, the mock interview with an empty field, and My stories without a story, in the stand-in browser of the site's own tests.
- **Only read:** the lines that this note names, the commits that added each field, and what the notes say about real interviews.

## Not checked

- **A real browser, for the state before the change.** I opened no page in one, and started no server. The pages after the change were tested in the engines of Safari and Chrome, at the size of an iPad and of a phone.
- **How well the new way teaches.** Nobody has practiced with it yet.
- **The check by Claude.** I read its code and did not run it.
- **Plans with choices of one's own.** Other set sizes, own ways or own kinds of tasks give other numbers than section 2.
- **How often a real round asks to write a file from memory.** The site has one report of it and no count.
- **Pages from before 2026-12-16.** The first text box in the repository came with `7c5ed232` (2026-12-15), on a page that is gone. I did not list the fields of such pages.

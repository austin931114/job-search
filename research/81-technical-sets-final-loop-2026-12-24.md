# Technical sets in the final loop (2026-12-24)

`research/70-plan-review-support.md` and `research/73-plan-review-study-method.md` found the same gap: the last day of a technical job also has technical interviews, but for most of these jobs the plan for the final loop had almost no technical question. The owner approved a change on 2026-12-24. This note says what was built, which jobs have it and why, what it brings, and what is open.

## What is new

- **The final loop of 12 jobs has technical sets.** Every second set, or every third, takes its questions from the technical round of the same job, the most asked first. Set 1 is always about the person, and there are never more technical sets than others.
- **Set 1 begins with "Tell me about yourself" and "Why do you want to work on this team?"** With fewer sets about the person, both would have dropped out of a 1-day plan. In our question banks, 45 and 44 reported questions from last rounds ask for them.
- **More questions fit,** because an answer about yourself takes longer than a technical one.

| Time left | Before, for nine of the jobs | Now, every second set | Now, every third set |
|---|---|---|---|
| 1 hour | 5 questions, none technical | 5, none technical | 5, none technical |
| 4 hours | 15, at most 1 technical | 15, 5 technical | 15, 5 technical |
| 1 day | 20, 1 to 3 technical | 25, 10 technical | 25, 5 technical |
| 2 days | 35, 2 to 6 technical | 40, 20 technical | 40, 10 technical |

**Three jobs had more technical questions before,** because some reports on their last rounds name them, so they gain less. For 1 day, data analysts had 6 of 25, software engineers 7 and AI engineers 8. For 2 days, it was 8 of 35, 15 of 40 and 19 of 40.

County IT and data center operations have only 12 and 9 technical questions that a report names. So their 2-day plans have 10 and 5 of them, and the one for data center operations stays at 35 questions.

The other rounds and the other jobs have the same plans as before.

**The cause.** The question banks file a question by its type, so a technical question from a last round mostly stands under the technical round (`tools/build-asked.mjs`). The list of the final loop could not know that it was asked there.

## Which jobs, and how often

"Newer reports" are interview reports that the plans had not seen, read for reports 70 and 71. "Banks" are the reports in our own question banks whose address names an onsite, a loop or a panel. The banks count too many technical questions, because some of these reports also describe a phone screen.

| Job | Technical set | Evidence | How sure |
|---|---|---|---|
| Cloud support | Every second | Newer reports: 12 of 32 last-round questions are technical, and 2 are role plays or demos (11 reports). Amazon says that about half of the interviews for a technical job are technical [1] | Good |
| DevOps | Every second | Newer reports: 19 of 42 (8 reports). Banks: 9 of 10 (4) | Good |
| Software engineer | Every second | Newer reports: 18 technical rounds and 10 talks (14 reports). Banks: 78% (34). It could be two of three | Good |
| AI engineer | Every second | Newer reports: 5 technical rounds and 2 talks (5 reports). Banks: 80% (22). A guide calls the four or five rounds mostly technical [2] | Fair |
| Machine learning engineer | Every second | Banks: 79% (18 reports). A guide names coding, concepts, system design and one talk [3] | Fair |
| Data analyst | Every second | Newer reports: 2 technical rounds and 3 talks (5 reports). In the later half of all live rounds, 15 and 20 (17 reports). A guide names a technical screen, a business case and a talk [4] | Fair |
| County IT | Every second | One panel is the whole interview. Banks: 34 of the 39 questions from a panel are about IT work (18 reports) | Fair |
| Data engineer | Every second | The sources disagree. Newer reports: 2 technical rounds and 5 talks (5 reports). Guides: four technical rounds and one on ownership at Meta [5], and one talk among four other rounds [6] | Weak |
| Data scientist | Every second | One guide: six technical stages and one talk [7]. One report | Weak |
| Forward deployed engineer | Every second | One guide: a presentation of a take-home, coding, a broad problem, and a talk [8]. Two reports | Weak |
| Analytics engineer | Every third | One guide: the last stage is usually a talk with people from the business, with some technical questions [9]. Two reports | Weak |
| Data center operations | Every third | One report: Meta has four rounds, one on mechanical and one on electrical systems (`research/74-data-center-operations-plan.md`) | Weak |

**Jobs without technical sets.** Their last interviews are about the person and the customer.

- **Support engineer:** 5 of 28 last-round questions in newer reports are technical (13 reports). **Solutions engineer:** 2 of 30, and 13 are role plays or demos (14 reports). In a trial with every second set technical, the 1-day plan prepared fewer last-round questions at least partly: 14 instead of 16 of 28 for support, and 14 instead of 20 of 30 for solutions.
- **Data center technician, buyer, capacity planner, program manager:** 97, 87, 79 and 67% of the last-round questions are about the person (`research/72-plan-review-datacenter-program.md`).
- **Implementation:** 60 of 68 last-round questions in the banks are about the person or the customer.
- **All others:** no report shows a technical part in their last round.

## What it brings

A second session tested the new plans with the newer reports. The table counts last-round questions that the plan prepares at least partly, with the fully prepared ones in brackets.

| Questions | 4 hours | 1 day | 2 days |
|---|---|---|---|
| Cloud support, all 32 | 16 (7), now 23 (7) | 18 (9), now 23 (8) | 21 (13), now 30 (9) |
| Cloud support, the 12 technical ones | 0, now 6 | 0, now 6 | 3, now 11 |
| DevOps, all 42 | 11 (10), now 18 (12) | 13 (11), now 18 (12) | 16 (12), now 23 (13) |
| DevOps, the 19 technical ones | 0, now 7 | 0, now 7 | 0, now 10 |

- **The price:** with 2 days, the plan for cloud support fully prepares 9 of 18 questions about the person, and before it was 13. The page My stories covers these.
- **The limit of this test:** 11 and 8 reports are few, and "prepared" means that the plan has a question with nearly the same answer. No test shows that somebody passes more interviews.

## How it works

- `techSets` in `site/data/plans.js` has the jobs: 2 is every second set, 3 every third. A job without a line has none. When new reports on last rounds come in, change the number there.
- `first` in the same file names the questions that a round of a job begins with. It works for every job and round, for questions that a report on that round names. `node check-data.js` checks both tables.
- `woven` in `site/ask.js` puts the sets together. A plan that has the technical round of the same job too gets no technical sets, because it has these questions already. In a plan for one interview, a specialty, a tool or a technical topic added by hand joins the technical sets, so the sets about the person stay the same.
- `tests/final-test.js` has the rules.

## Open

- **Tasks.** A final loop has no quiz and no task (owner, 2026-12-24), and the technical sets keep to that. But 7 of 15 on-sites for software engineers and 3 of 6 for AI engineers had live coding (`research/71-plan-review-ai-dev-data.md`).
- **The cheat sheet.** The owner wanted no technical concepts on the sheet of a final loop, so it has none. It does not name the topics of the technical sets.
- **Weak shares.** Data engineer, data scientist, forward deployed engineer, analytics engineer and data center operations rest on one or two sources.

## Sources

All opened on 2026-12-24.

1. Amazon: https://www.aboutamazon.com/news/workplace/amazon-interview-guide
2. Applied AI engineer: https://www.techinterview.org/post/3233476824/ai-engineer-interview-rag-agents-evals/
3. Machine learning engineer: https://www.aced.io/courses/ml-engineer/ml-engineer-intro/ml-engineer-interview-loop
4. Data analyst: https://www.aced.io/courses/data-analytics/data-analytics-introduction/data-analyst-interview-loop
5. Data engineer at Meta: https://www.aced.io/guides/meta-data-engineer-interview
6. Data engineer: https://www.aced.io/courses/data-engineering-intro/data-engineering-interview-loop
7. Data scientist: https://www.aced.io/courses/data-science/data-scientist-introduction/data-scientist-interview-loop
8. Forward deployed engineer: https://www.aced.io/courses/forward-deployed-engineering/intro-fde-interviews/fde-loop
9. Analytics engineer: https://harshitagirase.substack.com/p/cracking-the-analytics-engineering-interview

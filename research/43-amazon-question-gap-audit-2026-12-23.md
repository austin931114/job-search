# 43. Amazon question gap audit, 2026-12-23

Why the study site missed many of the questions in Amazon's online assessment and recruiter call for Support Engineer II (AWS Support Engineering, job 10624392), how coverage was measured question by question, and what was added for the next round: the technical phone interview and the loop, in the Deployment or the Web and Mobile Development area. What the owner remembers of the assessment and the call is private and is not in this note. It is in a private report outside the repository, because Amazon's assessment terms may forbid sharing it. Every practice question on the site is original.

## The short version

- **The site was built top-down and one level deep.** The research of 2026-12-15 started from topic lists, read 21 assessment reports (mostly 2019 to 2023 campus tests for the junior Cloud Support Associate job, many only as search snippets), and cut product detail that no report named. Two later notes recorded "topics only" on purpose and never collected question lists. So nobody could check coverage question by question.
- **It treated silence as proof.** This audit found that public reports are thin for every profile: no report of any year names a CloudFormation, CodeDeploy, CodePipeline, ECS or EKS question for this job. Silence is the normal state, so it says nothing about what is asked. The assessment went deep on the chosen profiles, and the recruiter call was more technical than the prep expected.
- **Measured bottom-up, the gap was large when it mattered.** A bank of 204 reported questions and question shapes was scored against the site at four points in time:

| State of the site | Covered | Shallow | Missing |
|---|---|---|---|
| 2026-12-16, the day of the online assessment (commit 790a612) | 68 | 45 | 91 |
| 2026-12-22, the morning of the recruiter call (f19cd33) | 80 | 42 | 82 |
| 2026-12-23, the morning of this audit (dc9caf9) | 164 | 35 | 5 |
| 2026-12-23, after this audit (working tree) | [after] | [after] | [after] |

- **On the morning of the recruiter call, not one of the 47 Deployment questions was Covered** (0 Covered, 7 Shallow, 40 Missing), and only 12 of 42 Web and Mobile questions. The Deployment guide was written that afternoon.
- **What was still missing this morning was depth.** No follow-up on the site went more than one level, and the 23 Deployment study guide sections had no follow-up questions at all. Reports from 2024 and 2025 say the interviewer keeps going "until you cannot answer" and asks for the exact setting name or SQL behind any claim.
- **This audit added follow-up chains:** an opening question, a spoken answer of about 60 seconds, then 2 or 3 follow-ups that go deeper, each with a short answer. [after: counts of sections, chains and quiz questions.]
- **Study these 15 topics first:** see [The 15 topics to study first](#the-15-topics-to-study-first).

## Why the earlier research missed the questions

1. **The wrong job's reports.** The 21 reports used on 2026-12-15 were mostly for the Cloud Support Associate job, often campus drives in India, whose test is generic networking and Linux. Support Engineer II lets the candidate choose profiles, and the test followed the choice.
2. **Absence read as evidence.** "No report names it" became "cut it". The correction of 2026-12-17 at the top of [note 05](05-test-focus-and-relearning.md) records that this was wrong.
3. **Topics, not questions.** The notes behind the 2026-12-21 strategy say in their first lines that no question text was recorded and no question lists were looked for. Keeping leaked test items out is right. Not collecting interview questions that candidates report was a step too far: without a list of questions, coverage cannot be measured.
4. **A guess about the recruiter call.** The prep expected a call about fit and logistics, from one 2021 report, so the time before it went to the assessment's gaps (Spark, networking) rather than to the two areas ranked highest and later named for the next round.
5. **One level deep.** Even after the large additions of 2026-12-21 and 22, every answer stopped after one follow-up.
6. **No depth yardstick.** Nothing compared the material with AWS's own exam guides, which list the failures an engineer is expected to diagnose.

## How coverage was measured

- **The bank.** Each distinct reported question or question shape is one row, B001 to B204, with its area, its shape (partial failure, intermittent failure, works here and fails there), its evidence and the number of distinct sources: [bank_scores_before.md](../research_notes/Amazon%20support%20interview%20question%20bank/bank_scores_before.md). 50 rows rest on a first-hand report from 2024 to 2026, 74 on older or undated reports, 26 on vendor lists, and the rest on AWS exam guide tasks and AWS or HashiCorp troubleshooting pages. The Deployment rows come mostly from AWS's exam guides (CloudOps Engineer Associate SOA-C03 skill 3.1.3, DevOps Engineer Professional DOP-C02 tasks 1.4 and 5.3, Developer Associate DVA-C03 domain 4) and their troubleshooting pages, because no candidate report names them.
- **The score.** **Covered:** a site item gives the cause, how to check and the fix (or, for an "explain" question, what it is, how it works and how it breaks), and the site also has at least one deeper level on that point. **Shallow:** one answer and nothing deeper, or only a name. **Missing:** nothing answers it.
- **The four states.** Each commit was extracted with `git archive` and scored by the same rules: [bank_scores_history.md](../research_notes/Amazon%20support%20interview%20question%20bank/bank_scores_history.md). The last column was scored after the new files were written.
- **Every count is a lower bound on what is asked.** Glassdoor showed most review lists only behind a sign-in wall and then a bot check, Reddit refused automated reading, and 1point3acres and Zhihu blocked it. Nobody signed in or got past a bot check.

## Counts by area

| Area | Rows | 12-16 | 12-22 morning | 12-23 morning | After |
|---|---|---|---|---|---|
| Deployment | 47 | 0 / 6 / 41 | 0 / 7 / 40 | 31 / 16 / 0 | [after] |
| Web and Mobile | 42 | 12 / 9 / 21 | 12 / 10 / 20 | 40 / 2 / 0 | [after] |
| Networking | 28 | 19 / 3 / 6 | 23 / 2 / 3 | 26 / 1 / 1 | [after] |
| Linux and OS | 32 | 12 / 9 / 11 | 13 / 8 / 11 | 24 / 6 / 2 | [after] |
| Troubleshooting | 10 | 6 / 2 / 2 | 6 / 2 / 2 | 10 / 0 / 0 | [after] |
| Scripting | 4 | 0 / 2 / 2 | 0 / 2 / 2 | 3 / 1 / 0 | [after] |
| Data | 26 | 10 / 10 / 6 | 17 / 7 / 2 | 17 / 7 / 2 | [after] |
| Databases | 11 | 6 / 3 / 2 | 6 / 3 / 2 | 10 / 1 / 0 | [after] |
| AI and ML | 4 | 3 / 1 / 0 | 3 / 1 / 0 | 3 / 1 / 0 | [after] |
| **All** | **204** | **68 / 45 / 91** | **80 / 42 / 82** | **164 / 35 / 5** | [after] |

Each cell is Covered / Shallow / Missing.

## What was added

[after]

## The 15 topics to study first

[after]

## Sources

[after]

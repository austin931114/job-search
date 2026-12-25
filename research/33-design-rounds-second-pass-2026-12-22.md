# 33. Design rounds in solutions and forward deployed interviews: what really happens, 2026-12-22

The second pass on the light system design round. It adds real interview reports, employers' own exercises, and what people used to prepare. This note holds the evidence. The study material is on the site.

**To study, open the [interview guide](../site/interview.html) with `?guide=design`.** It has 43 topics in three levels, 25 design prompts with model answers, and practice questions. The study plan of the role "Solutions" has two steps for it. [Guide 20](20-light-system-design-2026-12-22.md) is still the longest version of the first 12 topics. Where the tags or numbers differ, use the site and this note, because they rest on more evidence and a stricter count.

## The short version

- **There is no single design round.** We found eight shapes: a broad problem, an integration, an AI system, a cloud app, a fault to find, a role-play with a customer, a small build that you defend, and a plain software service such as a login. Ask the recruiter which one you get.
- **AI systems lead the list.** 18 of 56 reports and exercises are about one. Trade-offs or pushback come next with 14, then presenting with 12.
- **The role decides a lot.** Forward deployed candidates met AI systems, broad problems and systems that somebody else built. For architects, most reports don't say what the system was. A prep site lists 17 design questions for them, and about nine are about a web or cloud app that has to grow or stay up ([list][qlist]).
- **The biggest gaps in guide 20 were** AI agents, a broad problem without a system in it, finding a fault, cloud apps, defending a design, and what a demo still needs before real use. All of them are topics on the site now.
- **People are rarely turned down for a missing box.** 29 of the 49 who got a no say something about why. Five lacked a hands-on skill that the job needed: Azure, Azure Kubernetes, backend, SQL, or commands from daily work. Four name a coding round. Three name their behavioral answers. Others name missing experience with customers or before the sale, easy questions where they went blank, or too much background before the recommendation.
- **For forward deployed jobs, expect code as well.** 21 of 55 reports name a coding part, against none of 26 for architects. The guide `?guide=se` covers that round.
- **Ask every recruiter for the preparation document.** Three Databricks candidates say that theirs was detailed or matched the round ([1][a24], [2][a26], [3][fastprep]).

## What I read

| Source | How many | What to keep in mind |
|---|---|---|
| Reports by candidates | 99, at 31 employers | 69 from aced.io, 13 from FastPrep, 11 from Blind, 4 from PracHub, 2 newsletters. Mostly anonymous. 42 describe a design-type round, and 40 of those say something about its content. |
| Employers' exercises | 16 | 10 published by the employer. 6 were seen in candidates' public repositories. Those have no name and no link here, because the employer did not publish them and may still use them. |
| Interviewers, recruiters and hiring managers | 8 | Three of them sell a course, a program or an interview pack. |
| Job postings | 269, from 86 employers | The same postings as in guide 20: not senior, remote in the US or in Virginia and DC, after the same filter. Now counted for 48 topics. |

Each report, exercise and interviewer has one row in [accounts.csv](../research_notes/light-system-design-2026-12-22/accounts.csv), with a link, except for the six exercises just named and one candidate's newsletter, whose address names a private person. The posting counts, with the search words, are in [posting-topic-counts.csv](../research_notes/light-system-design-2026-12-22/posting-topic-counts.csv). The number 56 below means the 40 reports and the 16 exercises.

**How it was checked.** A separate research run tried 25 sources, two of which refused, and gave each of the 25 most important claims to three AI reviewers, who tried to disprove it. 22 held and 3 fell. All three came from one Databricks guide from April 2025, so that guide counts only as background now. Ten AI readers checked it in two rounds. The first seven found more than 250 points and 15 gaps, the last three sent 112 more, and nearly all were worked in. The two that mattered most: my own labels for the reports and some word counts in the postings had been too generous, so both were counted again.

**Two counts were too generous at first, and I did them again.**

- **The reports.** My first labels were partly guesses from the job title or from other pages. Now a label needs words in the report itself, and a job title is not enough. The reports with a design round went from 49 to 42, and "monitoring or debugging" as a topic mostly disappeared.
- **The postings.** The first word lists also hit legal text and the paragraph about the company that an employer repeats in every posting. The second count leaves those out. Security fell from 41% to 25% of the postings, AI agents from 55% to 32%, and CRM or similar systems from 26% to 15%.

**How far to trust it.** People write reports when something went very well or very badly, and they guess why they were turned down. Most aced.io pages can be read only in part without a membership. So every count here is the least that I could see, and none is a percentage of all interviews. [Note 31](31-solutions-and-forward-deployed-interviews-2026-12-22.md) counted 76 reports from aced.io with its own rules, for all rounds. Its numbers differ a little and point the same way.

## Which round you may get

| Role | Reports (with a design round) | What those reports name, in any round | Also in the process |
|---|---|---|---|
| Forward deployed engineer | 55 (26) | An AI system 9, trade-offs 7, presenting 6, own projects 6, a broad problem 5, a system that somebody else built 5, questions first 5 | Coding in 21, a take-home in 12 |
| Solutions architect | 26 (10) | Trade-offs 3, an AI system 2, changing requirements 2, quick basics 2. Most don't name the system | A take-home in 3, coding in none |
| Deployment strategist | 9 (4) | An AI system 2, a broad problem 1, and case talks on data architecture and metrics 1 | A presentation in 2 |
| Solutions or sales engineer | 5 (1) | Joining several data sources | A presentation in 3, SQL in 2 |
| Technical account manager | 3 (0) | No design round reported. One describes a round for breadth and one for depth ([AWS][n01]) | |
| Customer engineer | 1 (1) | Drawing an architecture at Google, 2019 | |
| Implementation engineer | 0 | No report that I could open, and none of the 16 exercises is for this role. A search summary of one Adyen report names an hour-long case on an integration plan. In 28 postings, 71% name APIs or integrations, 57% troubleshooting, 50% going live and 39% SQL or data models. | |

- **By level.** No employer's instructions say that the round changes with level. What changes is who may apply. On 2026-12-22, Databricks asked for [5 or more years][dbxjob] for a forward deployed engineer in the US. Ramp's solutions consultants start at [2 years][ramp2], or [3 years][ramp3] for the job after the sale. Two GitLab architect jobs give no number and want someone near Washington, DC, with a clearance as a plus and not a requirement ([federal][gl1], [public sector][gl2]).
- **The title changes the round.** At Databricks, an associate forward deployed engineer got two algorithm rounds, and an AI forward deployed engineer got an AI design and machine learning coding ([reports][fastprep]). At Palantir, four posts that a [prep site][fdepal] relays describe a broad problem and coding in the same interview.

## What employers write about their own rounds

These describe the type of task only. WorkOS asks candidates not to do the exercise before the session, so this note doesn't say more about it.

| Employer and role | What happens | What they say they look for |
|---|---|---|
| [GitLab][gitlab], solutions architect | A panel plays the customer: discovery, a demo that fits, discussion. One page says 60 minutes, another 90. | Seven points, among them discovery, value, and a demo that works |
| [Algolia][algolia], solutions engineer | A take-home. Then a debrief with 20 to 25 minutes for your choices, and a separate 45-minute mock call with a customer. | Choices, trade-offs, what you would improve, and answers for both a business and a technical listener |
| [WorkOS][workos], solutions engineer | 60 minutes live: about 10 to clarify, 35 to build, 15 to show that it works. AI tools are welcome. New since October 2026. | Understanding the customer, access inside one organization, ownership, checking the work, communication |
| [Diagrid][diagrid], solutions engineer | Build a small agent and demo it in 20 to 30 minutes | Business value, a clear presentation, code quality, what production would need. Extra for failure and recovery. |
| [Cassi][cassi], forward deployed engineer | Repair a billing connection in 90 minutes | Totals that match, a safe second run, each customer's data kept apart, honest scope |
| [Ramp][ramp], forward deployed engineer | Not described | Engineering, design included, is a bar to pass, and Ramp does not try to push it higher. It names drive first, as its best predictor of performance on the job, and also looks for care for the customer and clear words. |
| [Palantir][palopen], all roles | Open-ended questions | State the options, settle on one, get something small working first |

GitLab, Algolia, WorkOS and Ramp all name understanding the customer and explaining clearly. None of these four lists names scale. Diagrid's does, as one part of what production needs, and Qualtrics grades it for software engineers.

## What comes up

On the site, a topic is **More important** when at least 7 of the 56 reports and exercises name it, when a quarter of the 269 postings or of the 54 forward deployed ones do, or when you need it to start the round or to answer what employers say they grade.

| Topic | Reports, of 40 | Exercises, of 16 | Postings, of 269 | On the site (`?guide=design`) |
|---|---|---|---|---|
| An AI system of any kind | 13 | 5 | 43% name AI models or agents | `#t-rag`, `#t-agents` |
| Trade-offs, or pushback | 11 | 3 | 16% | `#t-pushback` |
| Presenting or defending | 8 | 4 | 54% name demos or presentations | `#t-defense` |
| AI agents | 7 | 3 | 32% | `#t-agents`, `#t-guardrails` |
| An integration or a sync | 5 | 4 | 62% | `#t-crm`, `#t-sync` |
| Your own projects | 8 | 0 | | `#t-ownproject` |
| Something written that you hand in | 1 | 7 | | `#t-defense` |
| A system that somebody else built | 5, all forward deployed | 3 | 27% name troubleshooting | `#t-debug` |
| What would it need before real use, or with more time? | 0 | 8 (4 employers ask, 4 candidates wrote about it) | 19% name going live | `#t-production`, `#t-golive` |
| Questions before the design | 5 | 2 | 49% name discovery | `#t-clarify` |
| A broad or vague problem | 7 | 0 | | `#t-structure`, and `?guide=se` |
| Tests for an AI system | 2 | 3 | 15%, and 33% for forward deployed | `#t-aieval`, `#t-verify` |
| The value for the business | 5 | 0 | 39% | `#t-numbers` |
| A data pipeline or data architecture | 3 | 2 | 20% name SQL or data models | `#t-pipeline`, `#t-datamodel` |
| The requirements change | 3 | 0 | | `#t-pushback` |
| Search over documents | 2 | 1 | 13% | `#t-rag` |
| Records or totals that must match | 0 | 3 | | `#t-reconcile` |
| Events, webhooks or an API | 0 | 4 | 6% name webhooks, queues or events | `#t-webhooks`, `#t-queue` |
| A note on how you used AI tools | 0 | 3 | | `#t-verify` |
| Quick questions on basics | 2 (9 in all 99 reports) | 0 | 23% name AWS, Azure or Google Cloud | `#t-basics`, `#t-clouds` |
| A large app, or growth | 4 | 0 | 28% say "scalable", 3% name high availability or recovery | `#t-app`, `#t-recovery` |
| Each customer's data kept apart | 0 | 2 | 1% name multi-tenant, 25% security or compliance | `#t-tenants`, `#t-security` |
| Safe to run twice | 0 | 2 | under 1% | `#t-idempotency` |
| Sign-in or access rights | 0 | 1 | 9% name sign-in or access | `#t-signin` |
| Moving off an old system | 0 | 1 | 9% name a migration, and 18% for implementation | `#t-migrate`, `#t-files` |

**One thing to notice.** Queues, retries, caches and rate limits hardly show up as the subject of a round. They come up inside other designs, as the answer to "and what if that fails?". So learn them as parts of an answer, not as a subject of their own.

**A second list, which I did not add to these numbers.** aced.io shows a public list of question types with its reports ([architects][qlist], [forward deployed][qlistfde]). I used the types and not the wording. For architects, about 24 of all 75 questions are short facts. The link shows the 17 design questions. For forward deployed engineers there are 25 design questions: 14 behind the link, and 11 under [broad problems][qlistbroad]. Two of the 25 are about a login, two about keeping two systems the same, and one each about payments, an API and search over documents. That is why the guide has a prompt for a login and one for a very large app.

## Why people were turned down

The reasons are the candidates' own words, shortened. 49 of the 99 were turned down, and 29 of those say something about why. Most employers gave no reason. One row, the Anthropic infrastructure job, is an extra report that is not among the 99.

| Reason | Who reports it | What helps |
|---|---|---|
| Should have prepared more to tell about business impact (the candidate's own view) | [Amazon, forward deployed][a00] | End each design with one number that should move: `#t-numbers` |
| Too much background before the recommendation (the candidate's own view) | [Palantir, strategist][a47] | Recommendation first, then two reasons: `#t-defense` |
| The questions ate the time, and the design stayed unfinished (the result was still open) | [Google, forward deployed][a30] | Five to eight minutes, then draw: `#t-clarify` |
| Too clever to explain in the time | [Anthropic, an infrastructure job][b11] | The smallest version first: `#t-structure` |
| Went blank on easy questions | [Amazon, architect][a07] | Quick questions, out loud: `#t-basics` |
| Half of the questions needed commands from daily work | [Google, customer solutions engineer][a32] | The site's Linux and networking guides |
| Prepared for AI design, got a backend design | [Cohere][a21] | Ask the recruiter, and still practice two shapes: `#t-kinds` |
| A sales talk for a technical panel, and it ran over | [Datadog][p03] | Ask who is in the room, and rehearse with a clock: `#t-defense` |
| Told one audience, asked for another (the only confusion, not named as the reason) | [OpenAI, technical deployment lead][a42] | Ask at the start: `#t-defense` |
| Coding: puzzles, slow code, somebody else's code | [Cresta][a22], [Databricks][fastprep], [Palantir][a53] | `?guide=se`, live coding |
| Backend or SQL experience missing | [OpenAI][a44], [Palantir][a54] | Say early what you did build: `#t-ownproject` |
| A tool that the job needs, here Azure or Kubernetes on Azure | [Microsoft][a40], [Mistral][a41] | Look for named tools in the posting, and say early what you have used: `#t-clouds` |
| Behavioral answers | [Codincity][a14], [Stripe][a67], [Amazon][b08] | Stories from your own work, out loud: `?guide=se` and `?guide=support` |
| Work before the sale, or with customers, missing | [Anthropic][a11], [Cognition][a19] | A story about people who used what you built |
| Nobody was against, and nobody was strongly for | [Databricks][fastprep] | Give each interviewer one sentence worth writing down: `#t-graded` |

**What people with an offer say.**

- **Databricks:** the broad problem decided it, and they settled the person, the scope and the number before any architecture ([report][a23]).
- **Palantir, strategist:** they want an unclear problem turned into smaller steps with data. Expecting a consulting case was "exactly the wrong mindset" ([report][a50]).
- **Cognition:** the hard part was not the coding. It was the "why" questions about a real project, asked by people at different levels ([report][a15]).
- **AWS, architect:** about 20 written stories from daily work, and one area known in depth (the candidate's own newsletter, not linked).
- **Anduril:** notes, questions, and a lot of practice, with mock interviews ([report][a09]).
- **OpenAI, deployment:** ask, then check what you heard. The case is a live talk ([forum][b04]).

## What past candidates used

| Material | Who names it | My view for this round |
|---|---|---|
| The employer's own preparation guide, and the recruiter's tips | Databricks and Amazon candidates ([1][a24], [2][a26], [3][a02]) | **More important.** Ask for the guide by name. |
| Practice out loud, on camera, with someone | [Google architect with an offer][a31], [Anduril][a09] | **More important.** One candidate says that the drawing went less smoothly because they were not used to doing it on camera. |
| Your own stories in writing | AWS architect with an offer (newsletter, not linked) | **More important.** The guide `?guide=se` has the method. |
| [system-design-primer][primer] and [awesome-system-design-resources][awesome] | The same AWS architect | **Less important.** Read about load balancers, caches, queues and databases. Skip consensus. Splitting one database over many servers is only for architects at the large cloud companies. |
| Alex Xu's two books, ByteByteGo | The same AWS architect. [Qualtrics][qualtrics] recommends the books and the primer to software engineers. | **Less important.** Good for the cloud app shape. Much of it is about huge scale. |
| Topics of Google's Professional Cloud Architect exam | [Google architect with an offer][a34] | **Less important.** Only for cloud vendors. |
| A public dataset, and something interesting done with it | [Palantir][palopen] | **Less important.** Good for a strategist job. |
| Lists on GitHub: [forward deployed roadmap][roadmap], [broad-problem guide][decompgh], [AI engineer handbook][bicced] | Nobody in our reports | **Less important.** Collections by individuals. Use them for more prompts. |
| Broad cloud courses, all services | A blogger who says they hired AWS architects for five years writes that nobody cared if you had studied [200 services][djinn] | **Can skip** |

**Wasted time, by their own account:** weeks on a sales deck for a technical panel ([Datadog][p03]), and AI design for a round that was about the backend ([Cohere][a21]).

**AI tools in the interview.** The rules differ, so ask before each round. WorkOS allows them in the live round ([rules][workos]). Algolia encourages them for the take-home ([task][algolia2]). Anthropic allows none in live interviews unless it says otherwise ([rules][anthropic]). At Databricks, one candidate could use AI in the live coding, and another was told that the prompting was weak ([reports][fastprep]).

## The 20 things to learn first

Updated with the new evidence, and in the order of the site's quick review. All are **More important**. The site has a short card for each one. "Of 56" means the 40 reports and 16 exercises.

| | Learn this | What it rests on |
|---|---|---|
| 1 | The five steps, out loud: repeat the need, follow one record, draw, break it, choose | Palantir and Qualtrics describe parts of this way of working. The mix is mine. |
| 2 | Good questions, then stop after 5 to 8 minutes | 7 of 56, and 49% of postings name discovery |
| 3 | A choice in four parts: what you take, what you don't, why, what would change it | 14 of 56 |
| 4 | An AI agent with limits | An AI system is in 18 of 56, agents in 10, and in 32% of postings |
| 5 | An assistant over documents, with rights inside the search | 3 of 56, 13% of postings. It is one of the four designs you asked for. Agents come up more often (10 of 56). |
| 6 | Present a design and defend it | 12 of 56, 54% of postings |
| 7 | Connect a CRM, with one owner for each field | 9 of 56 are integrations, 62% of postings |
| 8 | A broad problem with no system in it | Broad or vague problems are in 7 of 56, most often at Palantir |
| 9 | Your own project, told like a design | 18 of the 69 aced.io reports mention it |
| 10 | Find the fault | 8 of 56: seven for forward deployed roles, and one for a role that is either forward deployed or solutions engineer |
| 11 | From a demo to real use | 4 of the 16 exercises ask for it, and in 4 more the candidate's solution has a part about it |
| 12 | The event chain: webhook, queue, worker, nightly check | 2 exercises take in events, one of them from Cassi. It is the answer to most "what if" questions. |
| 13 | Safe to try again: a key, longer waits, an end | 2 exercises, and one payment design on a prep site's list for forward deployed engineers ([list][qlistfde]) |
| 14 | A test set before the launch | 5 of 56, and 33% of forward deployed postings |
| 15 | Who may see what | WorkOS and Cassi name it among the things they judge |
| 16 | Prove that both sides match | 3 exercises: totals at Cassi and at a payments company, the same customer in several shops at Polar Analytics |
| 17 | The web app that stays up. For an architect job, learn it third. | About 9 of 17 design questions for architects on one prep site |
| 18 | The security review | 25% of postings, 40% for architects and similar roles |
| 19 | Launch in steps, with a way back | A pilot or proof of concept is in 53% of postings |
| 20 | What it is worth | 5 of 56, 39% of postings |

Rate limits, caches, batch or streaming, sign-in, recovery, moving off an old system, files and data models are **Less important** on the site now. They fail the counts. For an implementation job, take the data model and migration topics as more important. None of the 28 postings names SFTP, EDI or CSV files, so for the files topic I have only a guess.

## What changed in guide 20

- **The number of reports.** It said that there are only five candidate reports. There are 99 now, and 42 of them have a design round.
- **The posting percentages.** They come from the first, looser count, and some are too high: large language models or agents (52% there, 36% for language models in the new count), CRM and similar systems (26%, now 15%), and "real time" (14%, now 4% when it is about data). The order of the topics stays nearly the same.
- **The Databricks guide from April 2025.** Three claims from it failed the check, because Databricks' newer postings list other steps. Treat it as background.
- **Rate limits and caches** were too high in the ranking. Of the 99 reports, one has a short question on caching and none names rate limits. One blog account about OpenAI, which guide 20 cites, names rate limits and retries.
- **About 50 sentences and sums** are corrected there, because the second check found slips. Three examples: a 403 can also mean a used-up limit, saving an event ID in your own database does not protect a charge at another company, and a plain page is about 900 tokens and not 500.

## What I could not open or confirm

- **Closed to me:** Reddit, Glassdoor pages, LeetCode, Medium, Dataford, Interview Query, Taro and Palantir's blog. For YouTube I saw titles only. I didn't work around any block, so first-hand reports there are missing. From Blind I used only threads that open without an account.
- **The search budget ran out** near the end. Later pages were opened from addresses I already had.
- **Implementation engineers.** Not one first-hand report that I could open. The advice for that role rests on postings and on what the neighboring roles report.
- **How much each point counts.** No employer that we found says so.
- **Years.** Blind doesn't always show the year. Where I inferred it, the table says so.

## Added 2026-12-24

After `65-check-ai-design-business.md`:

- `design#cache` names cache penetration, breakdown and avalanche (number 18). Three software engineers were asked.
- `design#mlsystem` says how to find unusual values without labels, because two reported questions lead there ([scikit-learn](https://scikit-learn.org/stable/modules/outlier_detection.html)).
- The word Reference architecture is new (number 19).

[a00]: https://www.aced.io/experiences/amazon-senior-forward-deployed-engineer-interview-ed3136
[a02]: https://www.aced.io/experiences/amazon-senior-solutions-architect-interview-1f4116
[a07]: https://www.aced.io/experiences/amazon-staff-solutions-architect-interview-dde222
[a09]: https://www.aced.io/experiences/anduril-forward-deployed-engineer-interview-0dd969
[a11]: https://www.aced.io/experiences/anthropic-solutions-architect-interview-d2a405
[a14]: https://www.aced.io/experiences/codincity-forward-deployed-engineer-interview-341acc
[a15]: https://www.aced.io/experiences/cognition-ai-forward-deployed-engineer-interview-0f2ca2
[a19]: https://www.aced.io/experiences/cognition-ai-senior-forward-deployed-engineer-interview-38f869
[a21]: https://www.aced.io/experiences/cohere-staff-forward-deployed-engineer-interview-829459
[a22]: https://www.aced.io/experiences/cresta-senior-forward-deployed-engineer-interview-77fb8e
[a23]: https://www.aced.io/experiences/databricks-forward-deployed-engineer-interview-51f23a
[a24]: https://www.aced.io/experiences/databricks-forward-deployed-engineer-interview-8691fa
[a26]: https://www.aced.io/experiences/databricks-forward-deployed-engineer-interview-ef1a4b
[a30]: https://www.aced.io/experiences/google-forward-deployed-engineer-interview-1019ab
[a31]: https://www.aced.io/experiences/google-senior-solutions-architect-interview-7d4280
[a32]: https://www.aced.io/experiences/google-senior-solutions-architect-interview-9e634a
[a34]: https://www.aced.io/experiences/google-solutions-architect-interview-fb979f
[a40]: https://www.aced.io/experiences/microsoft-solutions-architect-interview-206a20
[a41]: https://www.aced.io/experiences/mistral-ai-solutions-architect-interview-7a12d9
[a42]: https://www.aced.io/experiences/openai-deployment-strategist-interview-2fbc82
[a44]: https://www.aced.io/experiences/openai-forward-deployed-engineer-interview-9a21ff
[a47]: https://www.aced.io/experiences/palantir-deployment-strategist-interview-19071e
[a50]: https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-414e04
[a53]: https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-789388
[a54]: https://www.aced.io/experiences/palantir-forward-deployed-engineer-interview-f493f3
[a67]: https://www.aced.io/experiences/stripe-senior-forward-deployed-engineer-interview-4a931b
[b08]: https://www.teamblind.com/post/failed-aws-sr-solutions-architect-tech-phone-interview-questions-list-3mqa3fxl
[fdepal]: https://fdeprep.dev/companies/palantir
[fastprep]: https://www.fastprep.io/experience/databricks-forward-deployed-engineer-interviews-7-experiences-2iy56qg6in
[b04]: https://www.teamblind.com/post/open-ai-ai-deployment-engineer-solutions-architect-gylqsu7u
[b11]: https://www.teamblind.com/post/lessons-learned-from-a-failed-anthropic-interview-and-what-role-ai-played-in-prep-nzwtuar1
[p03]: https://prachub.com/interview-experiences/datadog-solutions-engineer-interview-with-a-presentation-format-and-time-limit-mismatch-38596
[n01]: https://newsletter.bigtechcareers.com/p/the-aws-loop-interview-experience
[djinn]: https://dev.to/djinn/i-hired-aws-sas-for-5-years-now-that-ive-left-i-can-tell-you-the-truth-138o
[gitlab]: https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/
[algolia]: https://github.com/algolia/solutions-hiring-assignment/blob/master/interview-next-steps.md
[workos]: https://github.com/workos/se-live-interview
[diagrid]: https://github.com/diagrid-labs/diagrid-solns-eng-take-home
[cassi]: https://github.com/cassi-home/pawtrack-integration-challenge
[ramp]: https://builders.ramp.com/post/forward-deployed-engineering
[dbxjob]: https://databricks.com/company/careers/open-positions/job?gh_jid=8984921002
[ramp2]: https://jobs.ashbyhq.com/ramp/220e674a-fc70-439f-bacf-687553ca59c9
[ramp3]: https://jobs.ashbyhq.com/ramp/8ca5c32b-e6c7-47e3-af23-291f122fa0f8
[gl1]: https://job-boards.greenhouse.io/gitlab/jobs/8940485002
[gl2]: https://job-boards.greenhouse.io/gitlab/jobs/8988862002
[palopen]: https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/
[qualtrics]: https://www.qualtrics.com/articles/qualtrics-life/tips-candidates-system-design-interview-qualtrics/
[anthropic]: https://www.anthropic.com/candidate-ai-guidance
[primer]: https://github.com/donnemartin/system-design-primer
[awesome]: https://github.com/ashishps1/awesome-system-design-resources
[roadmap]: https://github.com/pierpaolo28/Awesome-FDE-Roadmap
[decompgh]: https://github.com/pingananth/fde-decomp-interview-guide
[bicced]: https://github.com/bicced/ai-engineer-interview-handbook
[qlist]: https://www.aced.io/questions?role=solutions-architect&type=system-design
[qlistfde]: https://www.aced.io/questions?role=forward-deployed-engineer&type=system-design
[qlistbroad]: https://www.aced.io/questions?role=forward-deployed-engineer&type=decomposition
[algolia2]: https://github.com/algolia/solutions-hiring-assignment

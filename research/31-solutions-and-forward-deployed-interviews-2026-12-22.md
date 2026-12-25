# 31. Interviews for solutions engineers and forward deployed engineers, 2026-12-22

What employers, hiring managers and candidates say about these interviews and about the jobs next to them: solutions architect, technical account manager, implementation and deployment strategist. How each round works, what it is judged on, why people were turned down, and how others prepared.

An earlier note, [12](12-solutions-engineer-hiring.md), covers eight employers. This one adds candidate reports, the steps that employers print, the hiring side, and a count of job postings. Design rounds are in [note 20](20-light-system-design-2026-12-22.md).

## The short version

- **Two jobs, two kinds of interview.** Of 22 solutions jobs that print their steps, 15 have a demo or a presentation. Of 25 forward deployed jobs, 14 have a case, or an exercise close to the job. Both are asked about their past, about customers, and about why they want this job.
- **Somebody senior is part of most forward deployed and customer success interviews.** 18 of 25 and 6 of 7 name a founder, an executive or another senior leader. For solutions jobs it is 10 of 22. In 11 of these 34 jobs it is the first call or a round in the middle, so prepare it early.
- **The round that you act out carries a lot of weight for solutions engineers.** In a [survey][survey] of 103 managers who hire for pre-sales, about 81% used a demo, and 71% call it a strong or a good sign. A [scorecard][scorecard] from 2026 turns people down for a weak demo or weak discovery, however good the rest is.
- **Motivation comes before hard skills, but the technical part stays a bar.** The same managers gave motivation 9.3 out of 10 and hard skills 6.1. [Ramp][ramp] says that drive is its best predictor, and that some people with mixed coding interviews became excellent.
- **Coding is mostly practical, but not always.** At least 14 of 45 forward deployed reports have live code or debugging. 4 of those 14 describe a classic algorithm problem, from easy to hard. For solutions jobs it is rare, with one large exception: [Databricks][dbx_post] prints live coding.
- **The most common reason for a no is a missing experience** that the job needed: 6 of the 16 rejected people who say why. Answers about themselves were second, with 5: no figures, too long, or no good reason for this company.
- **Small companies like a trial day.** 8 of the 25 forward deployed jobs have one.
- **Rules on AI tools differ from company to company and from round to round.** Ask before each round, and before a take-home.
- **On the site:** the [interview guide](../site/interview.html) with `?guide=se`, and the role `solutions`, with quiz, terms, cases and small programs.

## How this was researched

1. **Two research runs with checkers.** The first covered the rounds, discovery, demos, proofs of concept, objections and the difference between the two jobs. The second looked for experiences and similar roles: 107 agents opened 24 pages and took 120 statements from them. Three agents tried to prove each of the 25 most important ones wrong, and all 25 held. They come from six sources on the hiring side. No candidate's account was checked this way, so the counts below are my own reading. In the first run, 3 of 25 did not hold. All three took Databricks' guide from April 2025 as its process today, so read what that guide says as history.
2. **54 jobs with printed interview steps**: 22 for solutions engineers and architects, 25 forward deployed, 7 for customer success. 48 are at 43 named employers. The other 6 come from one recruiting agency, which does not name its clients. Found in postings on public job boards, on the job pages of Y Combinator companies, in two handbooks, and in one thread on Hacker News. One row per job, with the steps in short and the link: [steps.tsv](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/se-fde-interviews-2026-12-22/steps.tsv). Most are small companies. Databricks counts as one job here, although 73 of its postings print the steps.
3. **76 candidate reports.** All are from [Aced][aced] (formerly Exponent), for 31 employers: 24 for solutions architects, 45 for forward deployed engineers and deployment strategists, 7 for customer success. 45 are from 2026 and 16 from about 2025. 36 people were turned down and 21 had an offer. One row per report, with what I marked: [reports.tsv](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/se-fde-interviews-2026-12-22/reports.tsv).
4. **826 job postings, counted by topic.** 552 for solutions engineers and architects at 32 employers, 274 for forward deployed engineers at 26 employers, read from public job boards between December 15 and 22, 2026. One row per posting: [postings.tsv](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/se-fde-interviews-2026-12-22/postings.tsv), with the [search patterns](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/se-fde-interviews-2026-12-22/patterns.json). Sentences in which a company only describes itself were left out before counting: those without "you" that it repeats in most of its postings. [count.py](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/se-fde-interviews-2026-12-22/count.py) makes the numbers in this note from the three tables.
5. **What employers say in guides and handbooks.** Also eight exercises that employers publish in their own GitHub accounts. A ninth sits in a private person's account. The site uses only its general shape, without the name or a link.
6. **The hiring side.** The survey, talks and articles by hiring managers and recruiters, two scorecards, and a staffing firm's guide.
7. **People who describe their own way in.** Among them a software engineer who became a Datadog sales engineer, an engineering manager who moved to solutions, a site reliability engineer in pre-sales, and a solutions architect whom VMware turned down.
8. **A check of everything that was written.** Six AI reviewers without a part in the writing compared the guide, the quiz, the cards, the role-plays, the cases and this note with the sources, and ran the code. What they found is at the end.

**How far to trust the numbers.** On the pages of the 76 reports, a visitor can read a short summary and the first round. The text of the later rounds is for paying members. So every number about what came up is the least that happened, and rounds that come late, such as demos, are counted too low. Ten of the 24 solutions architect reports are about Amazon or AWS, which test in their own way. The survey is mostly from late 2022, in English, and the author sells hiring services. Its chart prints no numbers, so the shares are read from the bars. Posting counts show what employers write, not what they ask. Almost half of the solutions postings come from Databricks, MongoDB and Snowflake.

**Left alone.** Glassdoor, Blind, Reddit, Medium, LinkedIn, Levels.fyi, RepVue, PracHub and a few others don't allow automated reading. What they hold is not in this note, except where another source quotes it. No leaked questions were looked for or used. The practice questions on the site are new.

## What employers print, counted in 54 jobs

| What the steps name | All 54 | Solutions, 22 | Forward deployed, 25 | Customer success, 7 |
|---|---|---|---|---|
| A founder, an executive or another senior leader | 34 | 10 | 18 | 6 |
| A demo or a presentation | 26 | 15 | 6 | 5 |
| A case, or an exercise close to the job | 24 | 6 | 14 | 4 |
| Work at home | 14 | 6 | 6 | 2 |
| Reference check | 14 | 6 | 5 | 3 |
| System or solution design | 10 | 6 | 4 | 0 |
| Values or culture as a round of its own | 10 | 6 | 3 | 1 |
| A trial: half a day or more with the team | 10 | 1 | 8 | 1 |
| Live coding or SQL | 9 | 3 | 5 | 1 |
| Acting with a customer | 9 | 4 | 4 | 1 |
| Own past work, as a round or as a named part of one | 6 | 4 | 2 | 0 |

A step counts only when the text names it. Many employers write just "technical interview", so these are lower limits as well.

## What comes up, counted in 76 reports

| What | All 76 | Solutions architect, 24 | Forward deployed, 45 | Customer success, 7 |
|---|---|---|---|---|
| Behavioral questions, values or motivation as a real part | 21 | 6 | 13 | 2 |
| Online assessment | 19 | 10 (7 at Amazon or AWS) | 7 | 2 |
| Take-home project | 19 | 3 | 12 | 4 |
| A prepared talk, a demo, or defending own work | 14 | 1 | 8 | 5 |
| Live or timed coding, SQL or debugging | 14 | 0 | 14 | 0 |
| An open problem to break down, or a case | 12 | 0 | 11 | 1 |
| Their own past work as a clear part | 11 | 2 | 8 | 1 |
| System design or AI design | 10 | 5 | 5 | 0 |
| AI in production: agents, evals, model choice | 9 | 3 | 6 | 0 |
| "Why this company or this job?", pressed hard | 6 | 1 | 5 | 0 |
| Work in code that somebody else wrote | 6 | 0 | 6 | 0 |
| Acting with a customer | 4 | 0 | 4 | 0 |
| A classic algorithm problem | 4 | 0 | 4 | 0 |
| A change halfway | 3 | 2 | 1 | 0 |
| AI coding tools are mentioned | 3 | 0 | 3 | 0 |

The online assessments and take-homes come from the names of the rounds, which are all visible, so nothing is hidden in these two rows. But not everybody got to the last round, so they are lower limits as well. 59 reports name the length of the whole process: the middle value is 21 days, the shortest a week, the longest two months. [Databricks][dbx_prep] itself writes two to three months, but some of its postings in Japan say two to three weeks.

## What the postings name

| Topic | Solutions engineer, 552 | Employers, of 32 | Forward deployed, 274 | Employers, of 26 |
|---|---|---|---|---|
| Python | 66% | 24 | 79% | 21 |
| Proof of concept or pilot | 60% | 28 | 19% | 10 |
| Giving demos | 59% | 29 | 20% | 8 |
| Executives as listeners or partners | 58% | 23 | 42% | 12 |
| Discovery | 59% | 26 | 19% | 10 |
| AI models, retrieval or agents | 49% | 26 | 57% | 23 |
| Travel | 42% | 16 | 77% | 15 |
| Business value, return on investment, total cost | 42% | 19 | 15% | 7 |
| AWS, Azure or Google Cloud | 41% | 19 | 30% | 14 |
| SQL | 41% | 9 | 17% | 5 |
| Account executives | 31% | 22 | 3% | 3 |
| Competitors or competitive deals | 24% | 11 | 2% | 1 |
| Kubernetes | 23% | 16 | 14% | 12 |
| Debugging or troubleshooting | 22% | 16 | 18% | 13 |
| Scoping work, or breaking a problem down | 18% | 16 | 48% | 15 |
| Ambiguity | 17% | 18 | 41% | 18 |
| Objections | 14% | 8 | 0% | 0 |
| Evals (tests for an AI system) | 11% | 7 | 23% | 12 |
| Working at, or inside, the customer | 11% | 7 | 50% | 14 |
| MEDDIC or MEDDPICC | 11% | 2 | 0% | 0 |
| TypeScript, JavaScript or React | 9% | 10 | 51% | 15 |
| Writing production code | 7% | 7 | 29% | 13 |
| Clearance or US citizenship | 3% | 8 | 25% | 7 |

This is a selection. All topics are in the table of postings.

**Three companies pull the solutions column.** Databricks, MongoDB and Snowflake write almost half of these postings. Without them it looks like this:

| Solutions postings | All 552 | The other 29 employers, 284 |
|---|---|---|
| Giving demos | 59% | 64% |
| Discovery | 59% | 63% |
| Proof of concept or pilot | 60% | 58% |
| AI models, retrieval or agents | 49% | 54% |
| Python | 66% | 43% |
| Ambiguity | 17% | 31% |
| Scoping work, or breaking a problem down | 18% | 27% |
| AWS, Azure or Google Cloud | 41% | 27% |
| Evals | 11% | 20% |
| Objections | 14% | 7% |
| SQL | 41% | 5% |

So learn SQL first only if you apply at a company that sells a database or a data platform. Demos, discovery and proofs of concept count everywhere.

A few other shares rest on one company, too. MEDDIC and MEDDPICC are checklists that salespeople use to judge a deal: 58 of the 62 postings that name them are from MongoDB. Clearance in the forward deployed column is mostly Palantir, 51 of 68. More than half of the postings that name competitors are from Databricks. BANT, an older checklist of the same kind, is in no posting, and requests for proposal are in 2% and 1%. So sales methods letter by letter are not worth much time.

## What single employers say about their rounds

| Employer | Rounds and what they look at |
|---|---|
| [GitLab][gl_loop], solutions architect | Recruiter 30 min, hiring manager 60, technical peer 60, then a [panel][gl_panel]: 10 to 15 minutes of start and discovery, 20 to 30 of demo, 15 to 20 of discussion. The page lists what is graded. One page says 60 minutes for the panel, another 90 |
| [Databricks][dbx_post], solutions engineer and architect | The process "may include" these: recruiter, hiring manager, design and architecture, live coding, a round to build, demo and pitch, reference check. Eleven postings in Japan say "vibe coding" (you describe it, and an AI tool writes the code) in place of live coding. An [older guide][dbx_pdf] from April 2025 names a coding assignment |
| [Sourcegraph][sourcegraph], solutions engineer | A live demo with discovery in 20 to 30 minutes, from notes of the sales team. The handbook lists what it measures |
| [Elastic][elastic], most jobs, not only solutions | Recruiter 30 min, interviews in the department 45 to 90. Some people also get a panel of 45 to 90 with a role-play and a demo, or a technical assessment |
| [PostHog][posthog], technical account manager | 25 to 30 minutes of questions, then a demo role-play of 15 to 20, later a paid day of work |
| [Deepgram][deepgram], solutions engineer | A practical task with discovery and design, a live demo, and the architecture of a technical win from your past |
| [GrowthBook][growthbook], solutions engineer | A demo of any technical product. No algorithm puzzles |
| [Fivetran][fivetran], a job after the sale | A mock demo as the last step |
| [Backblaze][backblaze] | Four talks. In one of them you walk through a proof of concept that you ran, with a result that the customer didn't hope for, and how you told them |
| [AWS][aws_hire] | Online assessment for some roles, phone interviews, then the final interviews, with questions on the Leadership Principles |
| [ClickHouse][clickhouse], forward deployed | A take-home of three to four hours, then you explain it and write SQL live, without AI tools |
| [Provectus][provectus], forward deployed | 90 minutes on one part of a business: what you would build, and how you would measure it. AI tools are expected |
| [Zymbly][zymbly], [Turing Labs][turing], forward deployed | A real problem while they play the users, two hours. And a small made-up case, 75 minutes, half for finding the problem and half for building |
| [Mistral][mistral], deployment strategist | Business sense, AI in depth, then a panel with work prepared at home or, in one posting in Palo Alto, a customer meeting to play |
| [OpenAI][openai] | Four to six hours of final interviews with four to six people. Rounds differ from team to team |
| [Palantir][pal_hired], forward deployed | Its pages name what it looks at: [open questions][pal_open], [existing systems][pal_exist], [good code][pal_code]. Its advice for open questions is a working idea first |
| [Sierra][sierra], software engineering | Plan, two hours of building with any AI tool, then a review |

Hardly any of them publishes numbers. PostHog does. For its technical customer success job, [4,345 people applied in two quarters and 1,702 more were contacted][posthog_csm]. There were 479 first calls, 187 technical interviews, 83 talks about motivation, 41 paid days and 12 offers.

## What the hiring side says

- **The survey of 103 pre-sales managers** ([PDF][survey]). Used most: the hiring manager's interview 95%, a senior leader 89%, a panel 82%, a demo 81%, peers 79%. Informal calls to people who know the candidate 67%, formal references 60%, a business case 52%, a separate discovery exercise 42%. How much each one counts is another question. Rated as a strong sign: the hiring manager's interview by 53%, the panel by 41%, the demo by 38%, the senior leader by only 17%. But another 56% call that talk a good sign. Strong and good together, it is 73% for the senior leader, 73% for the panel and 71% for the demo. In the job, they rated work with account teams highest (9.15), next to demos (9.11). Then objections (8.55), discovery (8.44) and solution design (8.22). The author advises employers to give a demo brief that is light on detail on purpose, and to offer a call before it, to see who asks.
- **A practice run is a test too.** At [Eightfold][pslc], people who had interviewed flawlessly often failed the presentation, so it began to offer a practice run. Saying no to it counts against you. Taking hard feedback well counts for you. A [scorecard][scorecard] from 2026 calls coachability, so taking advice well, the best single predictor. Ramp says that of drive.
- **[Ramp][ramp]** looks at four things for forward deployed engineers: drive, engineering basics, empathy for customers, and communication. Work with customers is not required. Teaching, or work for an internal platform team, counts as a sign too. 7 of its 16 forward deployed engineers have founded a company.
- **[Baseten][baseten]** looks for people who choose this job on purpose, over another technical one.
- **A former head of forward deployed recruiting at Palantir** ([First Round][firstround], February 2026) looked for independent thinking and grit. Someone "set in their ways" was a red flag, and so were more than ten years at one of the biggest tech companies.
- **A recruiter at Cresta** ([November 2026][cresta]) tells of a candidate with working code after 30 minutes who was turned down, because the task called for questions and a comparison of options first. The same recruiter says that solutions engineers often fail the technical round for forward deployed jobs, because demos don't need much code.
- **An article on [Salesforce's blog][sf_what]** (May 2024) describes the usual last round for sales engineers: 30 to 45 minutes with slides and a demo, and the sales leader plays the customer. It speaks about the job in general, not only about Salesforce.
- **A staffing firm** ([KORE1][kore1]) tells employers to break the demo on purpose, and to hand the candidate a customer's email that asks for a 90-day trial without a goal, then ask what they would write back.
- **Loops are getting shorter in some places.** A [newsletter for engineers][pragmatic] heard in May 2026 that Google had gone from four to six forward deployed interviews over several weeks to as few as two in two days.
- **References.** 67% of the managers in the survey call people whom the candidate did not name. An account executive you worked with is a good person to have on your side.

## Why people were turned down

36 of the 76 reports end with a no. 16 of those say why, or what went badly.

| In the writer's words | Reports |
|---|---|
| A specific experience was missing, such as pre-sales work, one cloud, or hands-on Linux | 6 |
| Answers about themselves: no figures, too long, weak on a gap in the CV, or on why this company | 5 |
| Not enough code, or not in time | 4 |
| The place, or the visa | 1 |

Outside the reports, a [VMware candidate][hn_vmware] was told that the business side of the answer was thin, and that a question about the limits of the job had come across badly.

## How others prepared

People who got the offer, or passed the loop:

- **Anduril, forward deployed.** Notes, mock interviews, and practice again and again.
- **AWS, technical account manager, a loop they passed.** The post does not say if an offer followed. They wrote 22 stories, [used 13 of them, and recorded more than 75 practice runs][aws_tamloop].
- **IBM, an internship in customer success.** They came with specific stories, so the answers stayed concrete.
- **Datadog, sales engineer.** A software engineer (a personal blog, 2022; no link, because its address names a private person) sent the panel an agenda with a made-up company, and gave each of the five people a role with its own worries.
- **Databricks, forward deployed.** The [vague problem was the round that mattered most][c_dbx]: the people, the scope and the number to move, before any architecture.
- **Google, solutions architect.** They would practice the whiteboard on camera, because that part wasn't smooth. Another person found the topics of the Professional Cloud Architect exam useful.
- **Amazon, solutions architect.** They would ask to split the final interviews into two parts, instead of four to five hours in a row.

What people who were turned down would change:

- Lead with the recommendation, and keep the background short (Palantir).
- Have the figures behind every number ready (Cursor).
- Practice classic coding problems when the job needs them (Cresta).
- Prepare for the recruiter call as well (Red Hat).
- Read the guide that the employer sends (Databricks).

No source says how many hours of preparation are enough. Treat every number about that as a guess.

## AI tools in the interview

| Employer | Rule |
|---|---|
| [Google][google] | Not allowed during interviews, says its hiring page. In May 2026 a Google spokesperson confirmed to Business Insider a pilot, from the second half of 2026, in which some software engineer candidates on chosen US teams may use Gemini in one round ([Entrepreneur][google_pilot]). *Review 2026-12-23:* in October 2026, sites citing Business Insider said the pilot had been widened, still as a pilot; this was not checked against Business Insider itself |
| [Anthropic][anth_ai] | Not in live interviews and not in take-homes, unless they say so |
| [Snowflake][snow_ai] | Not live, not in take-homes, and not for the answers on its application form |
| Amazon, Palantir | Not allowed, say two prep guides ([Amazon][ac_aws], [Palantir][ac_pal]). Palantir publishes no rule of its own. In January 2026, [Amazon][amz_ai] said its technical assessments for software development engineers now let candidates work with an AI assistant, so ask what your own round allows |
| [Datadog][dd_ai] | Not live, except in AI coding interviews that they announce. For a take-home, research and structure are fine. Hidden use can end the application |
| [OpenAI][openai] | Depends on the interview |
| [Stripe][ac_stripe], forward deployed | Allowed in the last coding round, says a prep guide |
| [Sierra][sierra], software engineering | Any tool in the building round |
| [Provectus][provectus] | Expected in the 90-minute case |
| [Clicks Health][clicks] | Any tool for the case at home, if you say how you used it |
| [Elastic][elastic] | Fine for polishing, not for thinking |
| [PostHog][posthog] | Allowed on the paid day for customer success. They test how you use it, and whether you overuse it |

You may also be interviewed by an AI. In a [survey by Greenhouse][gh_ai], which sells such tools, 63% of the job seekers in the United States had already met one, and 70% of those said that it had not been clearly announced.

## Similar jobs

- **Solutions architect.** At GitLab and Databricks it is a pre-sales job, much like a solutions engineer. At AWS the account solutions architect advises the customer from the first meeting through production and after, so the job is before and after the sale, with more design ([AWS posting][aws_sa]). Google Cloud's version was not checked. Microsoft's [cloud solution architect](https://careers.microsoft.com/v2/global/en/locations/dc-metro.html) works mostly after the sale, so bring stories about getting people to use something. Amazon adds an online assessment and many questions on its Leadership Principles, and many teams there ask for a presentation or a written sample, says a [prep guide][ac_aws]. [One former architect][aws_hire26] says to build it around the customer's problem. A [former hiring manager there][exaws] says that a list of services fails. They want a few decisions, each with a reason from the customer's limits, such as cost or time.
- **Technical account manager and customer success.** Numbers about the accounts you looked after (Cursor), a presentation made from customer data (PagerDuty), and questions about how you keep customers and measure success (eBay). ClickHouse adds live SQL. A customer success manager at [Amazon][amz_csm] works with the companies whose products Amazon.com sells, not with AWS customers.
- **Implementation.** Few accounts of these interviews exist. The postings name kickoff, data mapping, training and going live, so the cases on the site practice those. [Agave][agave] prints a mock onboarding call.
- **Deployment strategist.** It differs a lot between companies: a vague problem at Palantir, live SQL at Scale AI, a chain of prompts, each working on the last answer, and AI design at Distyl, a presentation and a live agent design at Sierra, a panel with work prepared at home in most of the 2026 postings at [Mistral][mistral_jobs].

## Pay, as far as it is known

The Bureau of Labor Statistics counts all sales engineers in the United States. Half of them earned less than $124,900 in May 2025, [quoted here][kore1]. A [hiring guide][quota] that quotes RepVue has $145,000 as the middle base pay in June 2026, and $203,000 if the target is met. About 60% meet it. Both include senior people. Ask for the split, and for how many people reached the target last year.

## What stays unknown

- How much each round counts, and how many people pass it. Only PostHog prints how many people reached each step, and for one job. Numbers such as "a 40% pass rate" on prep sites have no source.
- What happens in the later rounds of the 76 reports.
- MongoDB's rounds for solutions architects, a mock demo at Snowflake, and the content of the Databricks round "build, demo, pitch" are not confirmed by anything I could open.
- Whether employers want a plan for the first 90 days. None of the 54 jobs asks for one, and no report that I could read names it.
- How these interviews differ for people who apply without pre-sales experience. Two stories suggest that a former customer starts with an advantage: one engineer had been a customer of a similar product, and one manager hired a [customer][pslc].

## What the later looks corrected

- **"The demo decides most often" was too strong.** In the survey, managers trust their own interview most. The panel, the talk with a senior leader and the demo come next, about equal.
- **Half of a survey answer was missing.** I had written that only 17% count the talk with a senior leader a lot, so it seldom matters. Another 56% call it a good sign.
- **SQL looked like a must for everybody.** It is in 41% of the solutions postings, but 216 of those 229 are from three companies that sell databases or data platforms.
- **One agency was counted as six employers,** and the pattern for executives also counted the job title "account executive".
- **"Coding is practical, not puzzles" was too strong.** See the count above. The site has eight patterns and eleven small programs for the other case.
- **My own count of the reports had errors.** 13 results were missing: 7 offers, 2 rejections, 1 still waiting, 1 in progress, and 2 pages that show none. So there are 36 rejections and 21 offers, not 34 and 14. One reason for a no was my own guess, so 16 people say why, not 17. One forward deployed report from ElevenLabs was sorted as a solutions architect because of its web address. Live coding is therefore in 14 of 45 and in none of 24.
- **The reason for low numbers was wrong.** I had written that people forget rounds. The real reason is that the later rounds can't be read without a membership.
- **Some posting shares counted a company's praise of itself.** "AI models and agents" fell from 78% to 49% in solutions postings when those sentences were left out.
- **Half of a rule on AI was missing.** Anthropic's covers take-homes, too.
- **Many practice items needed a repair.** In the first check, 12 of 89 were wrong or did not add up. In the later ones, 19 of 36 cases and study guide sections and 11 of 12 new questions, topics and role-plays needed at least a small change. For example, a rule that stopped none of the wasted trips it was made for, a case that hid half of the monthly cost, a promise that a colleague who was ill would call, and a loop that waited once more after its last try. They are corrected, and the code was run again.
- **In the quizzes, the length of an option gave the right answer away.** In the four new quizzes the options are balanced now. In the older ones of this role, the right option is still the longest in two of three questions. So decide first, and don't compare the lengths.

## Added 2026-12-24: partners, two chiefs, SaaS or IaaS

After `65-check-ai-design-business.md` (numbers 16 and 17), and from two reports of 2026 that are now in the question bank.

- `se#partner`: the kinds of partners (sell, install, build, host), and selling together. Sources: AWS on [offers by a channel partner](https://docs.aws.amazon.com/marketplace/latest/userguide/channel-partner-offers.html), Microsoft on [co-selling](https://learn.microsoft.com/en-us/partner-center/referrals/co-sell-overview).
- `se#value`: the same value for a security chief and for a finance chief. It rests on the advice of one candidate at [Fortinet](https://prachub.com/interview-experiences/fortinet-solutions-engineer-interview-with-ciso-and-cfo-pitches-and-a-second-loop-38530), and no official page says it.
- `se#sales`: the customer needs SaaS, and you sell IaaS. The same report asks for it. The meaning of the words is from [NIST SP 800-145](https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-145.pdf).
- [Palo Alto Networks](https://prachub.com/interview-experiences/palo-alto-networks-solutions-engineer-interview-with-a-partner-go-to-market-case-and-a-ciso-panel-38067) (May 2026) asked for a plan to sell a new product through partners, and a panel asked about a security chief who fears lock-in.

[survey]: https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf
[scorecard]: https://leadingpresales.com/blog/presales-hiring-scorecard
[ramp]: https://builders.ramp.com/post/forward-deployed-engineering
[dbx_post]: https://databricks.com/company/careers/open-positions/job?gh_jid=8918561002
[aced]: https://www.aced.io/experiences
[dbx_prep]: https://www.databricks.com/company/careers/interview-prep
[gl_loop]: https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/
[gl_panel]: https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/
[dbx_pdf]: https://www.databricks.com/sites/default/files/2025-04/field-engineering-careers-site-interview-prep-april-2025-002.pdf
[sourcegraph]: https://app.notion.com/p/sourcegraph/Technical-Success-interview-process-902069565e1147b89ac98054179eb676
[elastic]: https://www.elastic.co/careers/how-we-hire
[posthog]: https://posthog.com/handbook/people/hiring-process/sales-cs-hiring
[deepgram]: https://jobs.ashbyhq.com/Deepgram/d28f0a61-4a59-4817-b101-3457077b01b7
[growthbook]: https://www.ycombinator.com/companies/growthbook/jobs/cu5k8va-founding-solutions-engineer
[fivetran]: https://www.fivetran.com/careers/job?gh_jid=7796439003
[backblaze]: https://job-boards.greenhouse.io/backblaze/jobs/5456407008
[aws_hire]: https://aws.amazon.com/careers/how-we-hire/
[clickhouse]: https://jobs.ashbyhq.com/clickhouse/c3a55a5b-479c-409c-b5c5-8e0eec6b25f2
[provectus]: https://jobs.lever.co/provectus/5c0f91d1-9a44-49db-a3a8-248bb0522074
[zymbly]: https://www.ycombinator.com/companies/zymbly/jobs/ueWPYCh-forward-deployed-engineer
[turing]: https://www.ycombinator.com/companies/turing-labs-inc/jobs/TrS7dJW-forward-deployed-engineer
[mistral]: https://jobs.ashbyhq.com/mistral.ai/196d6d6c-94fc-4bea-af95-0f410da90ff7
[mistral_jobs]: https://jobs.ashbyhq.com/mistral.ai
[openai]: https://openai.com/interview-guide/
[pal_hired]: https://www.palantir.com/careers/getting-hired/
[pal_open]: https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/
[pal_exist]: https://www.palantir.com/careers/getting-hired/working-inside-existing-systems/
[pal_code]: https://www.palantir.com/careers/getting-hired/writing-good-code/
[sierra]: https://sierra.ai/blog/the-ai-native-interview
[posthog_csm]: https://posthog.com/blog/hiring-technical-csms
[pslc]: https://www.presalescollective.com/content/2022-pslc-symposium-hiring-101-102-disrupting-the-pipeline-how-to-source-and-retain-amazing-candidates
[baseten]: https://www.baseten.co/blog/forward-deployed-engineering/
[firstround]: https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/
[cresta]: https://richcareers.substack.com/p/an-engineer-passed-the-technical
[sf_what]: https://www.salesforce.com/blog/sales/what-is-a-sales-engineer/
[kore1]: https://www.kore1.com/sales-engineer-interview-questions/
[pragmatic]: https://newsletter.pragmaticengineer.com/p/the-pulse-forward-deployed-engineering-887
[hn_vmware]: https://news.ycombinator.com/item?id=36164477
[aws_tamloop]: https://newsletter.bigtechcareers.com/p/the-aws-loop-interview-experience
[c_dbx]: https://www.aced.io/experiences/databricks-forward-deployed-engineer-interview-51f23a
[google]: https://www.google.com/about/careers/applications/how-we-hire/
[anth_ai]: https://www.anthropic.com/candidate-ai-guidance
[snow_ai]: https://careers.snowflake.com/us/en/blogarticle/ai-cheat-sheet-how-and-when-to-use-ai-in-your-snowflake-interview
[ac_aws]: https://www.aced.io/guides/amazon-solutions-architect-interview
[ac_pal]: https://www.aced.io/guides/palantir-forward-deployed-engineer-interview
[dd_ai]: https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/
[ac_stripe]: https://www.aced.io/guides/stripe-forward-deployed-engineer-interview
[clicks]: https://www.ycombinator.com/companies/clicks-health/jobs/YsqWAXA-forward-deployed-strategist
[gh_ai]: https://www.greenhouse.com/blog/2026-candidate-ai-interview-report
[aws_hire26]: https://sabootcamp.kit.com/posts/the-aws-interview-process-changed-in-2026-here-is-what-nobody-is-telling-you
[exaws]: https://dev.to/djinn/i-hired-aws-sas-for-5-years-now-that-ive-left-i-can-tell-you-the-truth-138o
[amz_csm]: https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/customer-success-manager
[agave]: https://www.ycombinator.com/companies/agave/jobs/CU8TDs5-customer-solutions-engineer
[quota]: https://www.quotacrushersagency.com/post/sales-engineer-hiring-guide/
[amz_ai]: https://www.aboutamazon.com/news/workplace/artificial-intelligence-resume-jobs-hiring-amazon
[aws_sa]: https://www.amazon.jobs/en/jobs/10631479/solutions-architect-commercial-midmarket
[google_pilot]: https://www.entrepreneur.com/business-news/google-is-testing-a-new-rule-transform-job-interviews

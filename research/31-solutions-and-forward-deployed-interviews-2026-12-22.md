# 31. Interviews for solutions engineers and forward deployed engineers, 2026-12-22

What employers, hiring managers and candidates say about these interviews and about the jobs next to them: solutions architect, technical account manager, implementation and deployment strategist. How each round works, what it is judged on, why people were turned down, and how others prepared.

An earlier note, [12](12-solutions-engineer-hiring.md), covers eight employers. This one adds candidate reports, the hiring side, and a count of job postings. Design rounds are in [note 20](20-light-system-design-2026-12-22.md).

## The short version

- **Two jobs, two kinds of loop.** A solutions engineer plays a customer meeting and gives a demo. A forward deployed engineer gets a vague problem and real code. Both are asked about their past, about customers, and about why they want this job.
- **The round that you act out carries a lot of weight for solutions engineers.** In a survey of 103 managers who hire for pre-sales, 81% used a demo and 82% a panel. [Survey][survey]
- **Motivation comes before hard skills, but the technical part stays a bar.** The same managers gave motivation 9.3 out of 10 and hard skills 6.1. [Ramp][ramp] says that drive is its best predictor, and that some people with mixed coding interviews became excellent.
- **Coding is mostly practical, but not always.** 13 of 44 forward deployed reports have live code or debugging. 4 of those 13 describe a classic algorithm problem, from easy to hard.
- **The most common reason for a no is a missing experience** that the job needed: 7 of the 16 rejected people who gave a clear reason. Stories without a point or a number were second, with 5.
- **Rules on AI tools differ from company to company and from round to round.** Ask before each round.
- **On the site:** the [interview guide](../site/interview.html) with `?guide=se`, and the role `solutions`, with quiz, terms, cases and small programs.

## How this was researched

1. **Two research runs with checkers.** The first covered the rounds, discovery, demos, proofs of concept, objections and the difference between the two jobs. The second looked for experiences and similar roles: 107 agents opened 24 pages and took 120 statements from them. Three agents tried to prove each of the 25 most important ones wrong, and all 25 held. Those 25 come from six sources on the hiring side. The run did not check any candidate's account, so the counts below are my own reading.
2. **76 candidate reports, read in full.** All are from [Aced][aced] (formerly Exponent), for 31 employers: 25 for solutions architects, 44 for forward deployed engineers and deployment strategists, 7 for customer success. 45 are from 2026 and 16 from about 2025. 34 people were turned down and 14 had an offer. One row per report, with what I marked: [reports.tsv](../research_notes/se-fde-interviews-2026-12-22/reports.tsv).
3. **826 job postings, counted by topic.** 552 for solutions engineers and architects at 32 employers, 274 for forward deployed engineers at 26 employers, read from public job boards between December 15 and 22, 2026. One row per posting: [postings.tsv](../research_notes/se-fde-interviews-2026-12-22/postings.tsv), with the [search patterns](../research_notes/se-fde-interviews-2026-12-22/patterns.json). [count.py](../research_notes/se-fde-interviews-2026-12-22/count.py) makes the numbers in this note from both tables.
4. **What employers print themselves.** Interview guides, handbooks and postings of 19 employers. Also nine exercises that are public on GitHub, eight of them in the employer's own account.
5. **The hiring side.** The survey, talks and articles by hiring managers and recruiters, two scorecards, and a staffing firm's guide.
6. **People who describe their own way in.** Among them a software engineer who became a Datadog sales engineer, an engineering manager who moved to solutions, a site reliability engineer in pre-sales, and a solutions architect whom VMware turned down.

**How far to trust the numbers.** The reports come from one site, and people write down what they remember. Ten of the 25 solutions architect reports are about Amazon, which tests in its own way, so demos look rarer there than they are. The survey is mostly from late 2022, in English, and the author sells hiring services. Posting counts show what employers write, not what they ask.

**Left alone.** Glassdoor, Blind, Reddit, Medium, LinkedIn, Levels.fyi, RepVue, PracHub and a few others don't allow automated reading. What they hold is not in this note, except where another source quotes it. No leaked questions were looked for or used. The practice questions on the site are new.

## What comes up, counted in 76 reports

| What | All 76 | Solutions architect, 25 | Forward deployed, 44 | Customer success, 7 |
|---|---|---|---|---|
| Online assessment | 19 | 11 (7 at Amazon) | 6 | 2 |
| Take-home project | 19 | 3 | 12 | 4 |
| Behavioral questions or values as a real part | 18 | 6 | 11 | 1 |
| Live or timed coding, SQL or debugging | 14 | 1 | 13 | 0 |
| A prepared talk, a demo, or defending own work | 13 | 1 | 8 | 4 |
| An open problem to break down | 12 | 1 | 10 | 1 |
| System design or AI design | 12 | 6 | 6 | 0 |
| A deep look at their own past work | 10 | 2 | 8 | 0 |
| AI in production: agents, evals, model choice | 9 | 3 | 6 | 0 |
| Work in code that somebody else wrote | 7 | 0 | 7 | 0 |
| Follow-ups, or a change halfway | 6 | 2 | 4 | 0 |
| "Why this company or this job?", pressed hard | 5 | 1 | 4 | 0 |
| Acting with a customer | 4 | 1 | 3 | 0 |

A report counts only when the writer says it, so all of these are lower limits. 59 reports name the length of the whole process: the middle value is 21 days, the shortest a week, the longest two months. [Databricks][dbx_prep] itself writes two to three months.

## What the postings name

| Topic | Solutions engineer, 552 | Forward deployed, 274 |
|---|---|---|
| LLMs or agents | 78% | 75% |
| Python | 66% | 79% |
| Proof of concept or pilot | 60% | 19% |
| Giving demos | 59% | 20% |
| Discovery | 59% | 19% |
| AWS, Azure or Google Cloud | 51% | 31% |
| Setting the scope or priorities | 42% | 63% |
| Business value, return on investment, total cost | 42% | 15% |
| SQL | 41% | 17% |
| Working at the customer's place | 11% | 50% |
| TypeScript, JavaScript or React | 9% | 51% |
| Writing production code | 7% | 29% |
| Evals | 11% | 23% |
| Travel | 42% | 77% |
| Clearance or US citizenship | 3% | 25% |
| MEDDIC or MEDDPICC | 11% (2 employers) | 0% |
| Objections | 14% | 0% |
| Requests for proposal | 2% | 1% |
| BANT | 0% | 0% |

So sales methods letter by letter are not worth much time. All 31 Databricks solutions engineer postings in the United States that print their rounds have a live coding step.

## What employers print about their rounds

| Employer | Rounds and what they look at |
|---|---|
| [GitLab][gl_loop], solutions architect | Recruiter 30 min, hiring manager 60, technical peer 60, then a [90-minute panel][gl_panel]: 10 to 15 of discovery, 20 to 30 of demo, 15 to 20 of discussion. The page lists what is graded |
| [Databricks][dbx_post], solutions engineer | The process "may include" these: recruiter, hiring manager, design and architecture, live coding, a round to build, show and pitch, reference check |
| [Elastic][elastic] | Recruiter 30, department 45 to 90, panel 45 to 90 with a role-play and a demo, a technical assessment for some |
| [PostHog][posthog], technical account manager | 25 to 30 minutes of questions, then a demo role-play of 15 to 20, later a paid day of work |
| [Fivetran][fivetran], solutions architect | A mock demo as the last step |
| [Backblaze][backblaze] | Four talks. In one of them you walk through a proof of concept |
| [AWS][aws_hire] | Online assessment for some roles, phone interviews, then a loop with questions on the Leadership Principles |
| [OpenAI][openai] | Four to six hours of final interviews with four to six people. Rounds differ from team to team |
| [Palantir][pal_hired], forward deployed | Its pages name what it looks at: [open questions][pal_open], [existing systems][pal_exist], [good code][pal_code]. Its advice for open questions is a working idea first |
| [Sierra][sierra], engineering | Plan, two hours of building with any AI tool, then a review |

Of all these, only PostHog publishes numbers. For its technical customer success job, [4,345 people applied in two quarters and 1,702 more were contacted][posthog_csm]. There were 479 first calls, 187 technical interviews, 83 talks about motivation, 41 paid days and 12 offers.

## What the hiring side says

- **The survey of 103 pre-sales managers** ([PDF][survey]). Used most: the hiring manager's interview 95%, a senior leader 89%, a panel 82%, a demo 81%, peers 79%. Informal calls to people who know the candidate 67%, formal references 60%, a business case 52%, a separate discovery exercise 42%. In the job, they rated work with account teams highest (9.15), next to demos (9.11). Then objections (8.55), discovery (8.44) and solution design (8.22). The author advises employers to give a demo brief that is light on detail on purpose, and to offer a call before it, to see who asks.
- **A practice run is a test too.** At [Eightfold][pslc], people who had interviewed flawlessly often failed the presentation, so it began to offer a practice run. Saying no to it counts against you. Taking hard feedback well counts for you. A [scorecard][scorecard] from 2026 also calls coachability the best single predictor.
- **[Ramp][ramp]** looks at four things for forward deployed engineers: drive, engineering basics, empathy for customers, and communication. Work with customers is not required. Teaching, or work for an internal platform team, counts as a sign too. 7 of its 16 forward deployed engineers have founded a company.
- **A former head of forward deployed recruiting at Palantir** ([First Round][firstround], February 2026) looked for independent thinking and grit. Someone "set in their ways" was a red flag, and so were more than ten years at one of the biggest tech companies.
- **A recruiter at Cresta** ([November 2026][cresta]) tells of a candidate with working code after 30 minutes who was turned down, because the task called for questions and a comparison of options first.
- **A staffing firm** ([KORE1][kore1]) tells employers to break the demo on purpose, and to ask for a written answer to a customer who wants a 90-day trial without a goal.
- **References.** 67% of the managers in the survey call people whom the candidate did not name. An account executive you worked with is a good person to have on your side.

## Why people were turned down

34 of the 76 reports end with a no, and 16 of those give a clear reason.

| Reason they give | Reports |
|---|---|
| A specific experience was missing, such as pre-sales work, one cloud, or hands-on Linux | 7 |
| Stories without numbers, too long, or beside the point | 5 |
| Not enough code, or not in time | 4 |

Outside the reports, a [VMware candidate][hn_vmware] was told that the business side of the answer was thin, and that a question about the limits of the job had come across badly.

## How others prepared

People who got the offer:

- **Anduril, forward deployed.** Notes, mock interviews, and practice again and again.
- **AWS, technical account manager.** They wrote 22 stories, [used 13 of them, and recorded more than 75 practice runs][amir].
- **IBM, customer success.** They came with specific stories, so the answers stayed concrete.
- **Datadog, sales engineer.** A [software engineer][oscar] sent the panel an agenda with a made-up company, and gave each of the five people a role with its own worries.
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
| [Google][google] | Not allowed during interviews |
| [Anthropic][anth_ai] | Not in live interviews, unless they say so |
| [Datadog][dd_ai] | Not live, except in AI coding interviews that they announce. For a take-home, research and structure are fine. Hidden use can end the application |
| [OpenAI][openai] | Depends on the interview |
| [Sierra][sierra] | Any tool in the building round |
| [Elastic][elastic] | Fine for polishing, not for thinking |
| [PostHog][posthog_csm] | Allowed on the paid day. Leaning on it too much is noticed |

You may also be interviewed by an AI. In a [survey by Greenhouse][gh_ai], which sells such tools, 63% of the job seekers in the United States had already met one, and 70% of those said that it had not been clearly announced.

## Similar jobs

- **Solutions architect.** More design, less demo. Amazon adds an online assessment and many questions on its Leadership Principles. A [former hiring manager there][exaws] says that a list of services without the customer's reasons fails.
- **Technical account manager and customer success.** Numbers about the accounts you looked after (Cursor), a presentation made from customer data (PagerDuty), and questions about how you keep customers and measure success (eBay, IBM).
- **Implementation.** Few accounts of these interviews exist. The postings name kickoff, data mapping, training and going live, so the cases on the site practice those.
- **Deployment strategist.** It differs a lot between companies: a vague problem at Palantir, live SQL at Scale AI, prompt chaining and AI design at Distyl, a presentation and a live agent design at Sierra.

## Pay, as far as it is known

According to one [hiring guide][quota] that quotes RepVue, the middle base pay of sales engineers in the United States was $145,000 in June 2026, $203,000 with the variable part, and about 60% reached their target. This includes senior people. Ask for the split, and for how many people reached the target last year.

## What stays unknown

- No employer publishes how much each round counts, or how many people pass it. Numbers such as "a 40% pass rate" on prep sites have no source.
- MongoDB's rounds for solutions architects, a mock demo at Snowflake, and the content of the Databricks round "build, demo, pitch" are not confirmed by anything I could open.
- Whether employers want a plan for the first 90 days. None of the 76 reports mentions one.
- How these interviews differ for people who apply without pre-sales experience. The accounts of people who changed over suggest that a customer who used the product, or a former user, starts with an advantage.

## What the second look corrected

- "The demo decides most often" was too strong. In the survey, managers trust their own interview most, then the panel, then the demo.
- "Coding is practical, not puzzles" was too strong. See the count above. The site now has eight patterns and eleven small programs for the other case.
- Python, SQL and API questions that the site already had are now shared with this role, so they aren't written twice.

[survey]: https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf
[ramp]: https://builders.ramp.com/post/forward-deployed-engineering
[aced]: https://www.aced.io/experiences
[dbx_prep]: https://www.databricks.com/company/careers/interview-prep
[gl_loop]: https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/
[gl_panel]: https://gitlab-com.gitlab.io/customer-success/solutions-architecture/sa-candidate-experience/panel_instructions/
[dbx_post]: https://databricks.com/company/careers/open-positions/job?gh_jid=8918561002
[elastic]: https://www.elastic.co/careers/how-we-hire
[posthog]: https://posthog.com/handbook/people/hiring-process/sales-cs-hiring
[fivetran]: https://www.fivetran.com/careers/job?gh_jid=7796439003
[backblaze]: https://job-boards.greenhouse.io/backblaze/jobs/5456407008
[aws_hire]: https://aws.amazon.com/careers/how-we-hire/
[openai]: https://openai.com/interview-guide/
[pal_hired]: https://www.palantir.com/careers/getting-hired/
[pal_open]: https://www.palantir.com/careers/getting-hired/navigating-open-ended-questions/
[pal_exist]: https://www.palantir.com/careers/getting-hired/working-inside-existing-systems/
[pal_code]: https://www.palantir.com/careers/getting-hired/writing-good-code/
[sierra]: https://sierra.ai/blog/the-ai-native-interview
[posthog_csm]: https://posthog.com/blog/hiring-technical-csms
[pslc]: https://www.presalescollective.com/content/2022-pslc-symposium-hiring-101-102-disrupting-the-pipeline-how-to-source-and-retain-amazing-candidates
[scorecard]: https://leadingpresales.com/blog/presales-hiring-scorecard
[firstround]: https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/
[cresta]: https://richcareers.substack.com/p/an-engineer-passed-the-technical
[kore1]: https://www.kore1.com/sales-engineer-interview-questions/
[hn_vmware]: https://news.ycombinator.com/item?id=36164477
[amir]: https://newsletter.bigtechcareers.com/p/the-aws-loop-interview-experience
[oscar]: https://oscarg.ws/posts/transitioning-from-software-to-sales-engineering.md
[c_dbx]: https://www.aced.io/experiences/databricks-forward-deployed-engineer-interview-51f23a
[google]: https://www.google.com/about/careers/applications/how-we-hire/
[anth_ai]: https://www.anthropic.com/candidate-ai-guidance
[dd_ai]: https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/
[gh_ai]: https://www.greenhouse.com/blog/2026-candidate-ai-interview-report
[exaws]: https://dev.to/djinn/i-hired-aws-sas-for-5-years-now-that-ive-left-i-can-tell-you-the-truth-138o
[quota]: https://www.quotacrushersagency.com/post/sales-engineer-hiring-guide/

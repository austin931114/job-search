# 29. Support interviews outside AWS, from people who were there, 2026-12-22

What candidates and interviewers report about support engineer interviews and similar jobs, how people prepared, why some weren't hired, and what the daily work is like. The AWS process itself is in [note 25](25-support-interviews-networking-2026-12-22.md) and isn't repeated here.

## The short version

- **The round about you decides more than people expect.** 14 of 15 accounts had one, or a part of one. In 10 of 15 the candidate was asked "why support?" or had a developer background pointed out. 10 of 15 had questions about their own resume or projects.
- **The technical part is about basics.** Networking came up in 11 of 15 accounts, Linux or operating systems in 10, a troubleshooting scenario in 8, databases or SQL in 6.
- **Coding is light, if there is any.** 4 of 15 had a small coding task. The other 11 mention none, and 2 of those say outright that there was none. Google was the hardest, with one full coding round for a graduate. In the same year, a Google candidate with 4 years of experience had only code to read and debug in the first round. What came later isn't known.
- **In 4 of 15 the interviewer played the customer.** Some companies that publish their process do the same, or use written tickets.
- **Interviewers score the search as much as the answer:** a plan, one check at a time, a way to help the users early, the cause, and a clear message at the end.
- **People who were hired practiced speaking.** Of seven who wrote down their preparation, four practiced their answers, three of them with other people. A fifth tells others to practice out loud.
- **On the site:** open the [interview guide](../site/interview.html) with `?guide=support`.

## How this was researched

1. **A research run with checkers.** 102 agents searched from five directions, opened 20 pages and took 85 statements from them. Three agents tried to prove each of the 25 most important ones wrong. 24 held. One fell, because it described the last round at Meta as nothing but Linux, and other accounts show Linux as one round of about four. The run confirmed accounts that were already known here, and it added one thing: the follow-up question that takes a tool away.
2. **My own count.** I read 15 accounts of support interviews at 7 companies in full and marked what each one mentions. In one of them, the marks come from a Microsoft engineer who runs interviews, because the person asking had theirs still to come. Another is two short replies about Google. One row per account: [accounts.tsv](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/support-interview-experiences-2026-12-22/accounts.tsv). The script [count.py](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/support-interview-experiences-2026-12-22/count.py) turns it into the numbers here, and the guide uses the same numbers.
3. **Similar jobs.** 8 more accounts, not in the count: reliability and production engineers at Google, Meta and ThousandEyes, a DevOps and support engineer at Amazon, a technical account manager and a network engineer at AWS, a console round at a large cloud provider, and trial work at Automattic. Accounts of AWS support itself are used where they add something, and note 25 counts them.
4. **Blind, thread by thread.** 38 threads about support jobs, most of them at the vendors named below. Most hold a question and no answer. For Datadog, Snowflake, Databricks, MongoDB, Confluent, GitLab and Okta, people ask what to expect, and nobody describes it. Three candidates describe a part: [Google, 2020][gtx], [Stripe, 2022][st] and [Microsoft, 2022][msel]. They aren't in the count, because each covers only a round or two. Two [Google employees][gq] say which kind of coding to expect, and they disagree.
5. **The interviewers' side.** Published processes (GitLab, PostHog, Cockroach Labs, Elastic, Datadog, MongoDB), a support manager's notes over several years, an AWS interviewer's public advice (2020), a guide for hiring reliability engineers, four interviewers on Hacker News, and the founder of an engineering school there.
6. **Tests.** The outputs in four of the five simulations come from machines that were broken on purpose for this. The other cases rest on the vendors' own documentation.
7. **Four reviewers.** Four agents, each with its own part, tried to prove the guide wrong: two took the 30 cases, one everything about interviews, one the model answers and term cards. They reported more than 100 points. 38 were wrong statements, 11 were model answers that promised too much or gave risky advice, and 5 of my counts were off by one or two. One practice question was too close to what a candidate had been asked, so it was replaced. I checked each point on the page before I changed the text.

**How far to trust the numbers.** Nearly all accounts that can be read in full come from candidates in India between 2020 and 2024, 9 of them in college hiring. They say what the rounds are made of. They don't say how hard the questions are for somebody with four years of experience in the United States. The three short accounts from Blind come closest: two from people with 4 and 20 years of experience, and one from Stripe. For Datadog, Snowflake, Databricks, Cloudflare, MongoDB, Elastic, Confluent, Okta, Stripe and Twilio, newer reports exist, but only as search summaries.

No leaked questions were looked for or used. Where a page lists real questions, the notes name the kind of question only, and the guide's questions are new.

## What comes up, counted

| What | Accounts, of 15 |
|---|---|
| A round, or part of one, about the person (manager, HR, behavior) | 14 |
| Networking | 11 |
| Their own resume or projects | 10 |
| Linux or operating systems | 10 |
| Why this role, or why support | 9 |
| A multiple-choice test first | 9 |
| A troubleshooting scenario | 8 |
| Databases or SQL | 6 |
| How to treat a customer (role play included) | 6 |
| Their developer background was raised | 5 |
| The interviewer played the customer | 4 |
| What they know about the company or the product | 4 |
| A small coding task | 4 |
| Questions went deeper until they couldn't answer | 3 |
| Explain something in plain words | 2 |
| They say that there was no coding | 2 |

The accounts: Microsoft ([1][ms1], [2][ms2], [3][az]), Google ([1][gtse], 2: a personal blog from 2020, [3][git]), Nutanix ([1][nx21], [2][nx23], [3][nx24], [4][nx25]), Salesforce ([1][sfj], [2][sfi]), [Crest Data][crest], [Cisco][cisco] and [NetApp][netapp].

## How the follow-up questions work

- **Deeper each time.** Three of the 15 accounts describe it, and so do an [AWS technical account manager][tamloop], someone with [three interviews at Amazon behind them][dep21] and an AWS interviewer (public advice, 2020). Reaching the end is part of the plan.
- **Something is taken away.** You name a check, and the interviewer says that it isn't possible. This rests on [one account, Microsoft, 2022][ms2].
- **A story in the middle of a technical round.** The [AWS technical account manager][tamloop] was asked for three of them in the round on technical depth.

## What companies say about their own process

| Company | What the process looks like |
|---|---|
| [GitLab][gl] | A written exercise with 6 days, a 90-minute technical interview on a broken server, a panel with support managers. A search engine is allowed |
| [PostHog][ph] | A first talk, 45 minutes of support scenarios without live coding, 30 minutes with an executive, then a paid day with more work than fits into it |
| [Cockroach Labs][crdb], last changed in 2019 | Replies to a phone ticket, a forum post and a GitHub issue, and learning a new topic, then explaining it |
| [Elastic][el] | For most of its jobs, not only support: a recruiter call, then interviews of 45 to 90 minutes. A panel may include a role play |
| [Datadog][dd] | For all candidates: no AI in live or technical interviews unless it says so. A take-home has to be your own work |

## What interviewers say they score

- **The search:** which tools, in which order, and what was ruled out ([guide for hiring reliability engineers][sre]).
- **Help first:** a quick way to reduce the damage counts by itself ([same guide][sre]).
- **No harm:** commands that weren't needed, or that could do damage, cost points ([support manager, 2023][ex]).
- **Would I work with this person again?** One team asks the engineer who ran the hands-on round only this ([2022][pair]).
- **Honesty:** a wrong answer counts four times worse than "I don't know", and a secret search during the call eight times worse than a wrong answer (an AWS interviewer's public advice, 2020).
- **Reasons, not tools:** why this check and not another (an AWS support engineer's personal blog, 2023, in Chinese).

## Why people weren't hired

These are the reasons that candidates and interviewers name themselves. Companies rarely explain a no.

| Who | Reason they name |
|---|---|
| [Nutanix, last round, 2021][nx21] | A few Linux commands and one protocol, and a resume that pointed to development |
| [Amazon, three interviews, roles not named, 2021][dep21] | Network questions that went on until no answer was left |
| [AWS, two people, 2022][l4] | One: load balancers. The other: server administration |
| [AWS, others in the same college group, seen by the one who was hired, 2021][csa] | Good at networks and operating systems, weak in the round with HR and the manager |
| Google reliability engineer, 2022 (a candidate's personal blog) | Opened the application's log too late, and gaps in how Linux works inside |
| [Hands-on Linux round, 2022][pair] | Couldn't see what was running on port 80, despite a strong resume |
| [Microsoft, Azure Linux support, Europe, 2022][msel] | Both interviews went well. It ended over the salary they named |
| AWS phone interviews, 2020 (an AWS interviewer's public advice) | Too thin over several answers, unclear answers, a resume that promises too much |

## How people who were hired prepared

| Who | What they did |
|---|---|
| [AWS technical account manager, 2025][tamloop] | 22 stories, 13 used, more than 75 recordings, practice with family and a group. The article is published by somebody who sells the course that this person took |
| [Meta production engineer, 2025, writer unknown][meta] | Four weeks alone brought little. Then ten paid practice interviews (about $3,000), free ones with friends, and a voice chat with an AI for theory |
| [AWS network engineer, 2022][nde] | 26 stories, 16 used, a paid coach, interviews at other companies for practice |
| [AWS Cloud Support Engineer, 2022][l4] | Practiced stories. The technical part went poorly, and the offer came anyway |
| [AWS support, from college, 2021][csa] | No new topics after the online test, and the same list again and again. Tells others to read out loud and use a mirror |
| Google support engineering, from college, 2020 (a personal blog) | Years of Linux as a hobby, more than 600 coding problems for all applications together |
| Automattic support, 2015 (a personal blog) | Read the public support forum before applying |

Free places to practice, each one opened on 2026-12-22: SadServers, Command Challenge, Linux Upskill Challenge, Bandit, SQL Murder Mystery, Mess with DNS, badssl.com and httpbin.org. The guide says what each one is good for.

## What the daily work is like

- **Much of it is writing and testing.** At [MongoDB][mdb] an engineer starts the day with two queues, their own and the support queue, and works on the cases by urgency and severity. Another post on MongoDB's blog puts most of the skill in rebuilding the customer's problem. At Sonar most contact is in writing (a Sonar blog post, 2025). [Redgate][redgate] counted about 25 calls and 100 emails a month for each person in 2017.
- **Urgent cases can turn into a live call at once,** and shifts can include weekends (a former AWS support engineer outside the US, personal blog, 2024).
- **New people get pulled onto cases that need a quick reply,** and then have too little time for any single one. Many of their customers mark a case as more urgent than it is (one AWS support engineer's personal blog, 2023, in Chinese).
- **Not everybody stays.** The former AWS engineer outside the US left because it felt closer to a service job than to solving interesting problems (the same blog, 2024). Others moved from development to support and like it: [GitLab][gldev], Sonar (a Sonar blog post, 2025), and a CircleCI support engineer (a personal blog on write.as, 2023).

*The addresses of ten sources in this note were removed on 2026-12-23: the Google account of 2020, the Google reliability engineer's blog of 2022, the AWS interviewer's advice of 2020, the two posts of an AWS support engineer in Chinese, the blog of a former AWS support engineer outside the US, the Automattic blog, a post on MongoDB's blog about one engineer, the Sonar post and the CircleCI blog. Each address holds a person's name or handle, and this public repository names no staff below the CEO and the founders.*

## What this changed on the site

| Gap before | Where it is now |
|---|---|
| Nothing on the rounds themselves, outside Amazon | Topics `#t-r-path` to `#t-r-trial` in `interview.html?guide=support` |
| "Why support?", the resume questions, homework on the product, rules on AI | `#t-y-why` to `#t-y-ai`, and 10 questions in the pattern "Why you, and why this?" |
| Explaining things without technical words | 10 questions in "Explain it simply" |
| Hard moments with a customer, said out loud | 10 questions in "The customer on the line", and eight topics on replies, anger, handovers and calls |
| A live round to practice alone | Five simulations: say your next step, then open it. In one of them the log stays silent |
| Cases from vendors other than AWS | 25 cases, for example a page behind a CDN that times out, a sign-in that fails after a move, a double charge after a retry |
| Why people fail, and how others prepared | `#t-g-fail`, `#t-g-how` |
| Free places to practice | `#t-g-labs` |
| Words of support teams, such as triage, workaround, swarming | 14 term cards in `site/data/t/support-rounds.js` |

The guide has 28 topics, 30 pattern questions, 30 cases and 48 quick questions. Quiz questions and written drills for the same topic come from other work on the same day ([note 28](28-support-interview-topics-2026-12-22.md)).

## Checked again on 2026-12-23

- **GitLab's order, read again in its handbook** ([gl]):
  - the written take-home comes first, with 6 calendar days, and is graded in 1 to 3 days
  - then a 40-minute recruiter call
  - the 90-minute technical interview, on a broken server and customer scenarios, with Bash and an SSH key needed and a search engine allowed
  - a 60-minute panel with two support engineering managers
  - 60 minutes with a senior manager or director
  - three references
  - The site's topic "The usual path, round by round" now lists this order.
- **A second, weaker count, for technical support engineers at smaller software companies.** It has 22 candidate texts, nearly all short search texts. Only 6 are dated 2022 to 2026, and only 1 is from the United States, so it doesn't replace the 15 full accounts. What came up:
  - technical questions in 9, a recruiter call in 7, a hiring manager in 6
  - a round about behavior in 6, or 8 counting behavior anywhere
  - a written or take-home task in 5, coding in 5 (mostly on HackerRank)
  - a live broken-system round in 3, a role play in 1, SQL in 1
  - None of the nine smaller vendors checked publishes its process.
  - The order of importance matches the 15 accounts, with one difference: written tasks are more common here.
- **PostHog also publishes its process for technical account managers and customer success** ([phcs]):
  - For a TAM: about 45 minutes with the team lead (25 to 30 minutes of questions, then a 15 to 20 minute demo of the candidate's current product), a 30-minute culture interview, and a paid day of work with tasks such as ranking customers and a demo role play.
  - For customer success: the paid day pays 1,000 USD, and PostHog decides within 48 hours.
  - What TAM interviews test elsewhere is counted in [note 28](28-support-interview-topics-2026-12-22.md), under "Checked again on 2026-12-23".

## What stays unknown

- How interviews for Amazon Support Engineer II in the United States run. Neither this work nor note 25 found an account from somebody who had one. The closest are two reports from 2025 about AWS cloud support in Herndon, Virginia, read only as search summaries: a phone interview, then in one case four more. They're in the first rows of the table `#t-rounds` in `?guide=devops`.
- What the rounds look like today for experienced hires in the United States at the vendors named above. Glassdoor has reviews from 2025 and 2026, but it refuses automated readers, and nothing here rests on them. On Blind, the questions are there and the answers mostly aren't.
- How the written exercises are scored. Only [one designer][labs] of such exercises says it: accuracy first, then clear and professional writing.
- Whether practice sites help. Employers told [the founder of an engineering school][school] that graduates lacked troubleshooting practice, but nobody has measured the effect.

## What could not be read

Glassdoor, Reddit, Medium, LeetCode, Quora, Zhihu, Dcard, PTT, Naukri and Taro refuse automated readers or need an account. They were not worked around. On Blind, only the replies that are visible without an account were read. Two Chinese sites with interview reports show only the first lines of each report.

[ms1]: https://www.geeksforgeeks.org/interview-experiences/microsoft-interview-experience-for-support-engineer/
[ms2]: https://www.geeksforgeeks.org/interview-experiences/microsoft-interview-experience-for-support-engineer-2/
[az]: https://www.teamblind.com/post/Prepararion-for-Support-Engineer-Support-Escalation-Engineer-role---Azure-Networking-Support-Engineer-in-MICROSOFT-fjE0N5dF
[gtse]: https://www.teamblind.com/post/cloud-tse-troubleshooting-questions-vjvmnqsj
[gtx]: https://www.teamblind.com/post/interview-tomorrow-for-technical-solutions-engineer-at-google-xep3jaqh
[gq]: https://www.teamblind.com/post/google-tse-interview-technical-solution-engineer-n1zwt8eu
[st]: https://www.teamblind.com/post/technical-solutions-engineer-at-stripe-5jnb64dx
[msel]: https://www.teamblind.com/post/microsoft-no-offer-due-to-too-high-salary-expectations-ch1m4ffw
[git]: https://www.geeksforgeeks.org/interview-experiences/google-interview-experience-for-it-support-engineer/
[nx21]: https://www.geeksforgeeks.org/interview-experiences/nutanix-interview-experience-for-system-reliability-engineer/
[nx23]: https://www.geeksforgeeks.org/interview-experiences/nutanix-interview-experience-for-tech-support-engineer/
[nx24]: https://www.geeksforgeeks.org/interview-experiences/nutanix-interview-experience-for-systems-reliability-engineer-2024/
[nx25]: https://www.geeksforgeeks.org/interview-experiences/nutanix-interview-experience-systems-reliability-engineer-2025/
[sfj]: https://www.geeksforgeeks.org/interview-experiences/salesforce-interview-experience-for-java-support-engineer/
[sfi]: https://www.geeksforgeeks.org/interview-experiences/salesforce-interview-experience-for-technical-support-engineer-intern-on-campus/
[crest]: https://www.geeksforgeeks.org/interview-experiences/crest-data-system-interview-experience-for-technical-support-engineer/
[cisco]: https://www.geeksforgeeks.org/interview-experiences/cisco-interview-experience-for-technical-consulting-engineer-on-campus-2022/
[netapp]: https://www.geeksforgeeks.org/interview-experiences/netapp-interview-experience/
[gl]: https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/
[ph]: https://posthog.com/handbook/people/hiring-process/support-hiring
[crdb]: https://raw.githubusercontent.com/cockroachlabs/open-sourced-interview-process/master/TechnicalSupportExercises.md
[el]: https://www.elastic.co/careers/how-we-hire
[dd]: https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/
[sre]: https://docs.superhuman.com/@cognitive/hiring/troubleshooting-and-sre-section-7
[ex]: https://buttondown.com/supportnotes/archive/deeper-dive-technical-exercises
[pair]: https://news.ycombinator.com/item?id=33345158
[dep21]: https://www.teamblind.com/post/tips-for-clearing-amz-cloud-support-engineer-deployment-4efdxxdr
[l4]: https://www.teamblind.com/post/Amazon-Cloud-Support-Engineer-rkJKnVDL
[csa]: https://www.tipszon.com/2022/03/how-to-prepare-for-amazon-cloud-support-associate-interview.html
[tamloop]: https://newsletter.bigtechcareers.com/p/the-aws-loop-interview-experience
[meta]: https://reliabilitywhisperer.substack.com/p/2025-meta-from-prep-to-offer-my-meta
[nde]: https://www.teamblind.com/post/aws-nde-ii-prep-and-my-experience-pkz7n1dp
[mdb]: https://www.mongodb.com/company/blog/culture/solving-complex-technical-challenges-mongodbs-technical-services-team
[redgate]: https://www.red-gate.com/blog/working/a-day-in-the-life-of-a-product-support-engineer/
[gldev]: https://about.gitlab.com/blog/working-for-gitlab-a-support-engineers-perspective/
[labs]: https://jacobian.org/2021/dec/24/wst-labs/
[school]: https://news.ycombinator.com/item?id=33360114
[phcs]: https://posthog.com/handbook/people/hiring-process/sales-cs-hiring

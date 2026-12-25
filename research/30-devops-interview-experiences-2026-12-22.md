# 30. DevOps, platform and reliability interviews: what people report, 2026-12-22

What candidates and interviewers say about interviews for DevOps, platform and site reliability (SRE) jobs, what that added to the study material, and what's still unknown. It continues [note 23](23-containers-and-pipelines-2026-12-22.md), which rests on postings and documentation. Interviews at AWS support are in [note 25](25-support-interviews-networking-2026-12-22.md), and support jobs elsewhere in [note 29](29-support-interview-experiences-2026-12-22.md).

## The short version

- **Expect some coding.** All 12 accounts from people with experience had it. An algorithm puzzle came up in 7. A practical script (read a log or a CSV file, build a small tool) is described in 4, and 3 more only say "scripting". Note 23 had put coding at 7 of 134 interviews, from one vendor's count. Both can be true, because 9 of my 12 are about Apple, Meta, Google or Bloomberg. So ask the recruiter if there is a coding round, and which kind.
- **The round about you decides too.** 11 of the 12 had one. One of them, at Bloomberg, blames it for the no. So does one person at AWS support, whose report I only saw in search results.
- **A design round is normal.** 7 of 12 had one. At Etsy it was the platform for an app that already exists. At Apple it was a system that survives failures, with releases, rollbacks and monitoring. At Google and Cisco ThousandEyes it was a service for very many users.
- **Linux came up more than Kubernetes:** 8 against 4 of 12. In postings it's the other way round (40% and 66%), and near Washington as well (52% and 76%). So trust the posting.
- **Interviewers want reasons.** Why this tool, what it cost, what broke, and what you'd do differently now.
- **AI rules differ by company and by round.** Ask before you use anything.
- **On the site:** the new role page `site/index.html?role=devops`, and the interview guide `site/interview.html?guide=devops`.

## How this was researched

1. **A research run with checkers.** 107 agents searched from five directions, opened 25 pages and took 123 statements from them. Three agents tried to prove each of the 25 most important ones wrong. 20 held, and 5 fell. All 20 come from employers, interviewers and one recruiter. None is a candidate's own report. The full list: [research-run.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/devops-interview-experiences-2026-12-22/research-run.md).
2. **My own count.** I read 19 accounts by candidates and marked what each one mentions. 15 can be read in full. The other 4 hide a part behind a paywall, so every number is a minimum. Five more on one of the blogs (Nvidia, Booking.com, Citadel, Scale AI and WorldQuant) stop after the first lines, so I didn't count them. Two others there are about plain software engineer jobs. One row per account: [accounts.tsv](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/devops-interview-experiences-2026-12-22/accounts.tsv). The script [count.py](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/devops-interview-experiences-2026-12-22/count.py) makes the numbers.
3. **Short reports.** 12 rows from Glassdoor, Taro, Blind, PracHub and Hacker News. The first four refuse automated readers, so I only saw what search results show. The one on Blind is by the same person as the Apple account from 2024. It says that there were also rounds on troubleshooting, networking and design, which the paywall hides. With those, design would be 8 of 12. They're in the table in the guide (`#t-rounds`), and they aren't counted. The table also has a full account from [Amazon in December 2020][amz20], for a support job with DevOps work in Bangalore. It's older than the 19, so it isn't counted either: two rounds about behavior, two mostly on the Linux command line, one small coding task, and an offer. A longer list, 116 reports that are mostly about support and database jobs, is in [note 22](22-database-troubleshooting-2026-12-22.md).
4. **Postings.** The 721 DevOps and 135 support postings from note 23.
5. **Tests.** The scripts in the guide were run, and two of them were compared with a slow and safe version on thousands of random inputs. Docker, Git and Python examples were run too. Kubernetes, Helm, Terraform, GitHub Actions and Jenkins examples were compared with documentation and source code, and nobody ran them.
6. **Five reviewers.** Each took one part of the new material and tried to prove it wrong. They found 96 things, from a wrong count to a loose phrase, and all of them are corrected. The most important one was my own count: one account was missing, and "mostly a practical script" didn't hold. No answer key in the 61 quiz questions was wrong. The list: [fact-check.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/devops-interview-experiences-2026-12-22/fact-check.md).

**How far to trust it.** 19 accounts are few. Ten of the 12 from experienced people come from two blogs, three of them are by one person, and most are about very large companies. At least two of these jobs were in Europe. The other seven are by people early in their career, most of them in India. Nobody described an interview for a federal contractor or a bank near Washington in full.

## What comes up, counted

| What | Experienced, of 12 | Early career, of 7 | Support, of 15 (note 29) | DevOps postings that name it |
|---|---|---|---|---|
| A coding task of any kind | 12 | 6 | 4 | |
| An algorithm puzzle | 7 | 6 | | |
| A practical script or small tool, described | 4, and 3 more only say "scripting" | 0 | | |
| A round about behavior, or with the manager | 11 | 4 | 14 | |
| Linux or operating systems | 8 | 3 | 10 | 40% |
| System design | 7 | 0 | | |
| A troubleshooting problem | 7 | 2 | 8 | 61% |
| Their own projects or resume | 5 | 4 | 10 | |
| Monitoring, targets or incidents | 5 | 0 | | 76% and 55% |
| Networking | 4 | 5 | 11 | 53% |
| Containers or Kubernetes | 4 | 3 | | 55% and 66% |
| Releases, pipelines or Git | 4 | 3 | | 63% |
| Cloud services | 2 | 4 | | 64% name AWS |
| Databases or SQL | 1 | 4 | 6 | 22% name SQL |
| Terraform or a similar tool | 2 | 1 | | 68% |

The accounts from experienced people: [Cisco ThousandEyes][te], [Etsy][etsy], [Bloomberg][bb], Meta ([1][me1], [2][me2], and a third one), Apple ([1][ap1], [2][ap2], [3][ap3]), Google ([1][go1], and a second one) and one person at about 25 companies. Early career: [Inorg Global][inorg], [rtCamp][rt], [HashedIn][hashed], [Cvent][cvent], [Zoho][zoho], [Societe Generale][sg] and [Microsoft][ms].

*Nine of the 12 accounts are linked. The third one about Meta, the second one about Google and the one about 25 companies are by the same candidate. Their addresses were removed on 2026-12-23, because they hold that person's name.*

Three people who talked to many companies disagree. One reliability engineer had [no coding in six months of interviews][hn1], and another says that [the coding part is almost gone][hn2] and that interviewers ask open questions about situations (both 2026). A third one, after about 32 companies in 2025, says that [they want puzzles of medium difficulty, and not only scripts][state].

## What interviewers say

| Who | What they do, or look for |
|---|---|
| [Honeycomb, reliability team, July 2026][honey] | No coding exercise anymore. You review a pull request. What decides if a hire works out: what somebody does with a problem that isn't clear |
| [Fabric, August 2026][fabric], the podcast episode "Getting hired as an SRE is changing" (the link is the series page, because the episode's address names the guest) | Shows Terraform that an AI wrote, with faults in it, and asks if it's ready for production |
| [Cisco ThousandEyes, 2026][srecon] | Went to tasks at home in 2025, because AI tools had broken the coding rounds. So the live coding task in the account from May 2025 may be gone |
| [A platform team lead, October 2026][kriti] | "Walk me through a decision": the limits, the options, what you gave up, what broke, and what you'd change |
| [A staff platform engineer, February 2026][synth] | Basic questions on purpose. One-sentence answers waste them. A good sign is "I'm not sure, but here's how I would approach it" |
| [An SRE who built such a round, 2024][slim] | A troubleshooting game from a real incident. In dozens of interviews nobody got to the end, and many still did very well |
| [An SRE who gives coding interviews, October 2025][grade] | A small task first, then a longer one. Looks at how you split the problem, clean code, how you take a new task, how you explain it, and if you stay calm. After 15 to 20 minutes without progress, changes to another task |
| [The same writer, July 2025][levels] | Sorts the coding tasks into seven levels. Log scripts, small tools and API calls are for every DevOps and reliability job. Hard puzzles are for the largest companies |
| [GitLab, infrastructure jobs, November 2026][glinfra] | In the resume: Linux administration, CI/CD, a language such as Ruby or Go, monitoring, cloud and containers, being on call. Then one technical interview of 90 minutes, and three talks about behavior or situations |
| [A hiring manager, quoted by a coach, 2025][mischa] | Fast work with the Linux command line gets people to the next round. The coach sells courses |
| GitLab and PostHog, support jobs | A server to repair, or customer cases to talk through, and as many talks about behavior as technical rounds ([GitLab][gl], [PostHog][ph]). All five support postings that GitLab had open on 2026-12-22 name [Kubernetes and Linux][gljobs] |

**AI tools.** [Datadog][dd] forbids them in live interviews unless it says so. [Red Hat][rh] forbids them in business and panel interviews, and lets some teams allow them in technical ones. [GitLab][glai] wants to know about any use. [PostHog][ph] allows them on its paid work day and looks at how you use them. Amazon told [CNBC][cnbc] in 2025 that candidates confirm they won't use tools that aren't allowed.

## Why people weren't hired

| Who | What they say themselves |
|---|---|
| [Bloomberg, 2025][bb] | Gaps in the answers about behavior, after a coding screen and five more rounds |
| [Nvidia, 2025][nv] | The no came after the last of five rounds, the one about behavior |
| Google, 2022 (a candidate's personal blog) | Details of how Linux works inside, an application log opened too late, and a design with one part that everything hung on |
| About 25 companies, 2023 and 2024 (the same blog) | Told that they had too little experience with Kubernetes, although they had worked with many clusters for years |
| AWS, Glean, Point72 and a senior DevOps role | See the table in the guide (`#t-rounds`) |

## How people who got an offer prepared

- **Meta, late 2024.** Four weeks alone brought little. Ten paid practice interviews (about $3,000), free ones with friends, and a voice chat with an AI for theory brought the change. Simple solutions they could explain beat clever ones. ([report][me2])
- **Apple, 2024.** 116 easy and medium puzzles, hundreds of flash cards, repair exercises on SadServers, and stories that they'd first written for Amazon's Leadership Principles. ([report][ap1])
- **A search at about 25 companies, 2023 and 2024.** It took hundreds of applications. They kept a list of incidents they had worked on, and made their stories from it. (a candidate's personal blog)

## What this changed on the site

| Gap before | Where it is now |
|---|---|
| No page for this job family | The role `devops`: a plan, a checklist, and where the order comes from |
| Nothing to test yourself on Docker, Kubernetes, pipelines and monitoring | 61 questions, 59 term cards and four study sections (`#dev-docker`, `#dev-k8s`, `#dev-pipe`, `#dev-sre`), also for the support role |
| Coding was tagged Can skip | A topic on the coding round (`#t-coding`), four small scripts with solutions, the 15 exercises of the support role, and the eight puzzle patterns and eleven small programs of the solutions role. The last two are now shared |
| No design round | A topic (`#t-design`) and four tasks of 20 minutes with a checklist |
| No practice for a live repair | Six live rounds, 28 commands to say from memory, and six outputs with a fault to find |
| No "write it from an empty file" | A Dockerfile, a Deployment, a workflow and Terraform, with what to say while you type |
| Nothing on "is this ready for production?" | Five files to review |
| Nothing on what real interviews were like | A table of short reports with a lesson from each (`#t-rounds`) |

## Where each part is covered

| Part of the interview | Evidence | Where to learn it |
|---|---|---|
| Kubernetes, Docker, Helm | 66%, 55% and 15% of postings | Guide, parts Docker, Kubernetes and Helm, sections `dev-k8s` and `dev-docker` |
| Pipelines, GitHub Actions, Jenkins, Git | 63% of postings | Guide, section `dev-pipe` |
| Terraform, CloudFormation, Ansible | 68% name a tool of this kind | Guide, sections `sup-dep-terraform` and `sup-dep-cfn` |
| Monitoring, targets, alerts | 76% of postings | Guide, section `dev-sre` |
| Linux | 8 of 12 accounts, 40% of postings | `interview.html?guide=linux`, section `sup-linux` |
| Networking | 4 of 12 accounts, 53% of postings | `interview.html?guide=network`, section `sup-net` |
| Incidents and on-call | 55% of postings | `interview.html?guide=incident` |
| Coding: small scripts | 4 to 7 of 12 accounts | Guide `#t-coding`, `#t-script`, the exercises, section `sup-scripts` |
| Coding: puzzles | 7 of 12 accounts | `interview.html?guide=se#t-algo`, quiz topic `livecoding`, eleven small programs |
| Design | 7 of 12 accounts | Guide `#t-design`, the design tasks |
| Behavior, resume, "why this job?" | 11 of 12 accounts | `behavioral.html`, `interview.html?guide=support` |
| AI rules and AI tools | Five employers publish a rule | Guide `#t-ai` |
| AWS services | 64% of postings | The Deployment sections and the web guide of the support role |
| Databases | 5 of 19 accounts, 22% of postings name SQL | Section `sup-db`, its quiz, `interview.html?guide=db` |

Left out on purpose: service meshes (7% of postings), writing Kubernetes operators, and Chef and Puppet in depth. No account names them. A second cloud isn't covered either.

## What didn't hold up

- **"About three of four senior DevOps interviews have a live repair round"** and **"people fail it mostly by going quiet."** Both come from one recruiter's blog, and the checkers rejected both. The site doesn't say them.
- **"Amazon's rule on AI tools is known only from leaked papers."** Amazon told CNBC about it, see above.
- **"All large employers forbid AI in interviews."** Some allow it in some rounds.

## What stays unknown

- What these interviews look like at contractors, banks and agencies near Washington. No full account was found.
- How Amazon Support Engineer II interviews treat containers. The closest posting, for the Deployment area in Mexico City, [lists container orchestration and names Docker and Jenkins][mx].
- Whether practice exercises help. Nobody has measured it.

## What could not be read

Reddit, Glassdoor, Taro, Blind, PracHub, Medium, LinkedIn and LeetCode refuse automated readers. They weren't worked around. A person can open them in a browser: Glassdoor has reviews from 2025 and 2026 for most companies here.

No leaked questions were looked for or used. The site's questions and tasks are new.

## Verification, 2026-12-23

- **No new full accounts.** A search for interview reports from the employers behind the DevOps, SRE, platform and cloud operations postings saved for this search found few or none for these jobs. The few that search results showed describe a recruiter screen, a talk with the hiring manager and a panel, with technical questions at a high level. Glassdoor was read only through search results, as before.
- **Short self-reports.** Posts by candidates on LinkedIn, read through search results, list the same basics as the accounts above: Pods, Deployments, ReplicaSets and Services, a ConfigMap compared with a Secret, a Deployment compared with a StatefulSet, CrashLoopBackOff, recovering Terraform state, and Linux permissions, links and a slow server. They are short and unnamed, so they add no counts.
- **The counts above stand.** 12 accounts from people with experience, 7 from people early in their careers. All 12 had coding, 11 a round about behavior, 8 Linux, 7 design, 7 troubleshooting.
- **"A second cloud isn't covered" no longer holds.** Since 2026-12-23 the guide has a topic on Azure (More important, because 31% of DevOps postings and 39% in Northern Virginia name it) and one on Windows Server and PowerShell (Less important). The accounts here don't ask about either, so the tags come from postings, not from interviews.

## Added 2026-12-24

After `64-check-developer-data.md`:

- `devops#pipe` has a follow-up on branches: trunk-based against long branches (number 6, [DORA](https://dora.dev/capabilities/trunk-based-development/), and on feature flags [martinfowler.com](https://martinfowler.com/articles/feature-toggles.html)).
- `devops#mlt` has a follow-up on PromQL and a first Grafana dashboard (number 9).
- One more report is in the question bank, a DevOps interview at Meesho from 2026 ([PracHub](https://prachub.com/interview-experiences/meesho-devops-engineer-interview-with-prometheus-kubernetes-metrics-and-network-traffic-38189)), with 14 of its questions. It asked mostly about monitoring, networks and Kubernetes. Three questions are not in the bank, because the DevOps plan would get longer: two puzzles (the second and third largest element, duplicate characters), and moving from AWS to Google Cloud.

[te]: https://reliabilitywhisperer.substack.com/p/05-2025cisco-thousandeyes-production
[etsy]: https://reliabilitywhisperer.substack.com/p/2025etsy-sre-2-interview-experience
[bb]: https://reliabilitywhisperer.substack.com/p/2025-bloomberg-senior-swesre-interview
[me1]: https://reliabilitywhisperer.substack.com/p/2025meta-e4-production-engineer-interview
[me2]: https://reliabilitywhisperer.substack.com/p/2025-meta-from-prep-to-offer-my-meta
[state]: https://reliabilitywhisperer.substack.com/p/the-state-of-sredevops-interviews
[ap1]: https://reliabilitywhisperer.substack.com/p/06-2024apple-sre-interview-experience
[ap2]: https://reliabilitywhisperer.substack.com/p/05-2025apple-icloud-sre-interview
[ap3]: https://www.geeksforgeeks.org/interview-experiences/apple-interview-experience-for-devops-engineer/
[nv]: https://reliabilitywhisperer.substack.com/p/06-2025nvidia-sre-interview-experience
[go1]: https://www.aced.io/experiences/google-site-reliability-engineer-interview-3f10d4
[inorg]: https://www.geeksforgeeks.org/interview-experiences/inorg-global-interview-experience-associate-devops-engineer-fresher/
[rt]: https://www.geeksforgeeks.org/interview-experiences/rtcamp-interview-experience-for-devops-engineer/
[hashed]: https://www.geeksforgeeks.org/hashedin-by-deloitte-interview-experience-for-devops-engineer-1/
[cvent]: https://www.geeksforgeeks.org/interview-experiences/cvent-interview-experience-for-sre-role-on-campus/
[zoho]: https://www.geeksforgeeks.org/interview-experiences/zoho-interview-experience-for-devops-engineer/
[sg]: https://reliabilitywhisperer.substack.com/p/06-2025-societe-generale-fx-market
[ms]: https://www.geeksforgeeks.org/interview-experiences/microsoft-interview-experience-for-swe-devops/
[hn1]: https://news.ycombinator.com/item?id=47479684
[hn2]: https://news.ycombinator.com/item?id=50309530
[grade]: https://reliabilitywhisperer.substack.com/p/candidate-evaluation-pesre-coding
[levels]: https://reliabilitywhisperer.substack.com/p/devopssre-coding-interview-levels
[glinfra]: https://handbook.gitlab.com/handbook/hiring/interviewing/infrastructure-interview/
[amz20]: https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-support-engineerdevops-5-years-experienced/
[honey]: https://deepengineering.net/p/sre-hiring-interviews-measure-depreciating-skills
[fabric]: https://rootly.com/humans
[srecon]: https://www.usenix.org/conference/srecon26americas/presentation/hatch
[kriti]: https://techtokwithkriti.substack.com/p/why-i-reject-most-devops-candidates
[synth]: https://synthops.beehiiv.com/p/what-i-actually-look-for-in-a-devops-sre-candidate
[slim]: https://blog.danslimmon.com/2024/02/20/interviewing-engineers-for-diagnostic-skills/
[mischa]: http://mischavandenburg.com/zet/2025-08-25-kit-i-interviewed-devops-canditates-these-got-hired/
[gl]: https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/
[glai]: https://about.gitlab.com/jobs/ai-interview-process/
[gljobs]: https://job-boards.greenhouse.io/gitlab
[ph]: https://posthog.com/handbook/people/hiring-process/support-hiring
[dd]: https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/
[rh]: https://www.redhat.com/en/jobs/ai-usage-guidelines
[cnbc]: https://www.cnbc.com/2025/03/09/google-ai-interview-coder-cheat.html
[mx]: https://www.amazon.jobs/en/jobs/10604686/cloud-support-engineer-deployment-devops-aws-support-engineering

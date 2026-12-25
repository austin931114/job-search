# 25. Support interviews and networking, 2026-12-22

What real interviews for AWS support and similar jobs look like, which network topics they name, and how the networking guide on the practice site was built and checked.

## The short version

- **They often go deeper until you stop.** Ten people describe this, eight of them for Amazon or AWS jobs. "The more correct answers I gave, the harder the follow-ups became," writes one who passed in [2025][tam2]. Reaching your limit is normal. "I do not know this part" is a good answer. A wrong answer that sounds sure is a bad one (an AWS interviewer's public advice, 2020).
- **TCP and DNS are named most**, in reports and in AWS's own postings. In the reports, the OSI model, HTTP, ports, certificates, the way from an address to a page, DHCP and the command-line tools follow. In the postings, routing, switching, the OSI model and HTTP follow.
- **Short facts and troubleshooting both count.** Expect many short questions about basics, and cases in which something is broken. Say what you check first, and why.
- **AWS's postings for different areas begin with the same network basics.** The ones for Deployment and for Developer and Mobile Services, both in Mexico City, share the same list word for word ([Deployment][dep], [Developer and Mobile][mob]).
- **The likely shape:** one phone interview of 45 to 60 minutes with an engineer (Amazon says one or two), then four interviews of 45 to 60 minutes. Five reports name two technical ones and two about the Leadership Principles. Another one, from 2025, says that all four were mostly about the Leadership Principles. No report from a Support Engineer II interview in the United States could be opened, so this is not confirmed.
- **On the site:** open the [networking guide](../site/interview.html) with `?guide=network`. The study guide section "Networking: practice these first" ranks the first 23 things to say out loud.

## How this was researched

1. **A research run** with 102 agents: 5 search angles, 20 sources opened (16 of them could be read), 79 claims pulled out. The 25 most important claims went to three agents each, who tried to refute them. 24 held and 1 fell. The findings with their evidence are in [interview-findings.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/networking-guide-2026-12-22/interview-findings.md).
2. **AWS's own postings.** I read the public search data of amazon.jobs on 2026-12-22 and kept the 73 postings for AWS support engineers. 24 of them are for cloud support engineers and associates. All 24 mention networks, 16 name single topics, and all of these 16 name DNS and TCP/IP. Of the other 49, 48 describe the Support Engineer II and III jobs in the United States, and one a Domain Specialist Engineer in Brazil. They name only wide areas. One row per posting: [aws-support-postings.csv](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/networking-guide-2026-12-22/aws-support-postings.csv).
3. **Six more pages, read later on the same day:** a technical account manager's phone interview and loop ([1][tam1], [2][tam2]), a thread about the analytics area from 2022 ([thread][ana2], mostly advice), a report about an interview with nothing but commands ([thread][cmd]), and two views of the daily work. They are not in the count of 20.
4. **Earlier notes in this repository**, mainly [05](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research/05-test-focus-and-relearning.md), [07](07-interview-depth-and-practice-tool.md), [19](19-deployment-interview-guide-2026-12-22.md), [22](22-database-troubleshooting-2026-12-22.md), [23](23-containers-and-pipelines-2026-12-22.md) and [24](24-web-fundamentals-interviews-2026-12-22.md).

No leaked questions were looked for or used. The questions were written for this guide, and their answers come from official documentation.

## How the interviews run

| Part | What is known | How sure |
|---|---|---|
| Phone interview | Most likely one call of 45 to 60 minutes with an engineer on or near the team. Amazon says [one or two][faq]. Many short questions and a few cases, or one or two long cases, plus some Leadership Principle questions (an AWS interviewer's public advice of 2020, [2025 report][c25], [2024 report][c24]). A technical account manager who passed in 2025 names about 15 technical questions in 40 to 45 minutes, and one about an earlier project ([report][tam1]) | Likely |
| Loop | Most likely four interviews of 45 to 60 minutes. Four reports (three from March and April 2022, one from December 2024) name two technical ones and two about the Leadership Principles. The technical account manager had one wide technical interview, one deep one, one with the hiring manager and one with the bar raiser ([2025][tam2]). In the [other report of 2025][c25], all four were mostly about the Leadership Principles. The [report of June 2024][c24] had only two interviews. One interviewer is the bar raiser. Amazon says [two to seven people][loop], and its [guide of 2025][guide] says four to six | Likely |
| Leadership Principles | About two to four questions in each interview. A candidate who was hired in 2025 was told to prepare 12 to 16 stories and writes that the same story twice costs points ([report][c25]) | Likely |
| Follow-up questions | They can go into your own examples. The same candidate was asked for the exact SQL command and for the name of a setting from their own story ([report][c25]) | One report |
| Commands | In April 2022, one of the two technical interviews of a candidate was only about Linux and network commands. The candidate did not remember many of them and got an offer all the same. An Amazon employee in the thread reports the same from another interview, and says that it depends on the interviewer ([thread][cmd]) | Two reports |
| Coding | Three people from 2022 and 2023 say that there are no puzzles. Three older reports about beginners' jobs in India (2020 to 2022) had small coding tasks. Expect simple questions about a language that you name | Likely |
| Live exercise | Apart from those coding tasks, no AWS support report that could be read mentions one. Amazon says that [the recruiter tells you in advance][phone] if there is one | Likely |
| AI | Amazon can record a remote interview and write it down with AI. You choose yes or no in your profile, and [Amazon says][faq] that it does not change the result | Official |

Worth asking the recruiter: how many interviews there are, which ones are technical, if the chosen area decides the topics, and if there is a document to prepare with. Candidates in 2022 and 2024 got one.

## What they ask about networks

| Topic | AWS postings (of 24) | Interview reports (of 20) |
|---|---|---|
| TCP/IP | 16 | 13 |
| DNS | 16 | 12 |
| OSI model | 12 | 10 |
| HTTP | 12 | 8 |
| Ports | 0 | 8 |
| Certificates (TLS) | 3 | 7 |
| From the address to the page | 0 | 7 |
| DHCP | 3 | 7 |
| Command-line tools | 9 | 7 |
| Subnets | 3 | 5 |
| Routing, switching, ARP | 13 | 5 |
| Private addresses and NAT | 3 | 4 |
| VPN and IPsec | 2 | 3 |
| Firewalls | 9 | 2 |
| Load balancing | 1 | 2 |
| MTU | 0 | 2 |
| BGP | 2 | 1 |
| Security groups and network ACLs | 0 | 0 |

- **How the reports were counted:** 15 sources from the notes of 2026-12-15 and 5 new ones. Each source counts once, and any clear mention counts. They are from 2019 to 2025, and seven have no date. Eight were seen only in search results, seven are clearly about jobs for beginners, and four are advice and not reports. So the order says more than the exact numbers.
- **What the postings can show:** twelve of the 16 postings with single topics use one of two standard lists, and most of the 24 jobs are outside the United States. The 48 postings for Support Engineer II and III name only areas, such as Networking and CDN.
- **Named more by AWS than by candidates:** routing, switching, firewalls, LAN and WAN, and `iperf`.
- **Not named in any posting or support report, and still needed:** security groups, network ACLs and route tables. They stay high in the guide. That is a judgment and not a count: many faults inside a VPC have to do with them.

## What separates a strong answer from a weak one

- **Ask first.** A very wide question is an invitation to ask what they want to hear. An AWS interviewer wrote in 2020 that almost nobody does it. [Amazon's page][loop] says the same: you may ask, and if there is no more context, say how you would go about it.
- **Give a full short answer.** Say what it is, how it works and why it matters, and give one real example. This leaves fewer gaps to ask about ([technical account manager, 2025][tam1]).
- **Say the check and the reason.** Which check comes first, why, what the result would mean, and what comes next (an AWS support insider's public tips, 2023).
- **Say where your knowledge ends.** Then say what you do know, and how you would find out.
- **Explain it to a person who does not know the subject.** The AWS interviewer of 2020 asks for exactly this.
- **Classic mistakes:** `ping` to test a web port, and blaming the app when DNS is set up wrongly (the insider's tips, 2023).
- **Why people fail:** a pattern over several questions, not one bad answer: too little depth, unclear answers, or stories without a result (the AWS interviewer's advice, 2020). Amazon gives no feedback, so the reasons that candidates name are their own guesses.

## What each area adds

- **Deployment:** the posting asks for two or more of deployment, container orchestration and configuration management, plus tools such as Docker and Jenkins ([posting][dep]). An insider adds Linux, container networks, deployment strategies and infrastructure as code (public tips, 2023).
- **Developer and Mobile Services** (probably today's name for Web and Mobile, but no source says so): HTTP methods, the parts of an HTTP request, troubleshooting API calls, and a programming language with data structures and algorithms ([posting][mob]).
- **Support Engineer II, Unified Operations:** troubleshooting in three or more of nine areas. Networking and CDN are two of them. Also: technical lead or advisor for customers, talks with senior people about incidents and risks, technical work across teams, and building with AI in daily work ([posting][post]). The job includes health reviews with the Well-Architected Framework and game days.

## What the daily work is like

Two people from AWS Support describe it in personal blogs (2023, in Chinese, and 2024). It helps with your own questions at the end of an interview.

- Support never closes. Shifts can include weekends, and other countries take over at night.
- The customer chooses how urgent a case is. Some choose the highest level because of a deadline and not because of an outage. So the first questions are: what stands still, and for whom?
- Much of the work is writing and explaining, for developers, managers and internal teams.
- Staying calm counts. The mood of the customer must not steer the search for the cause.

## Similar jobs elsewhere

| Employer | What it adds | Source |
|---|---|---|
| Microsoft | DNS, the TCP handshake, how to deal with an annoyed customer, and a practice call with a user | [report, 2022][ms] |
| Azure networking support | Technical questions start from your own resume | [forum, 2022][az] |
| Nutanix | The interviewer plays the customer. One computer behaves differently from the others | [report, 2024][nu] |
| Google | Linux and network faults, such as a server that cannot be reached | [forum, 2021][go] |
| GitLab | 90 minutes on a broken server, with customer cases. Web search is allowed | [handbook][gl] |
| Cloudflare | DNS, HTTP, certificates, caching | search summary only |

Two formats repeat outside AWS: the interviewer plays the customer, and a comparison of a good case with a bad one. The guide has both, with its own examples.

## What people say helped

- 12 to 16 different stories ([2025][c25]). Give each one a number, and say "I" ([Amazon's guide][guide]). A network engineer who got an offer prepared 26 and used 16 ([2022][nde]). A technical account manager who passed prepared 22, used 13, and recorded the answers on video to practice ([2025][tam2]).
- The recruiter's reading list ([2024][c24]).
- Practice with a person who keeps asking.
- After a failed try: study the areas where they asked the most follow-up questions ([2021][blind]).
- One small web service, built from end to end, so that you can explain every layer (the insider's tips, 2023).

## What this changed on the site

| Gap | Where it is now |
|---|---|
| What to say when you reach your limit | [topic](../site/interview.html) `?guide=network#t-limit` |
| Follow-up questions about your own examples | `#t-stories` |
| The interviewer plays the customer, and very wide questions | `#t-roleplay`, `#t-openq` |
| The parts of an HTTP request | `#t-req` |
| `iperf3`, LAN and WAN, the machine's own firewall | `#t-iperf`, `#t-switch`, `#t-sgnacl` |
| Docker networks, published ports, and how traffic gets into a Kubernetes cluster | `#t-docker`, `#t-k8s` |
| Looking for risks before something breaks | `#t-review` |
| What AWS changed in 2025 and 2026, so that older notes are out of date | `#t-news` |
| Two laptops side by side, and only one works | `#nq-w20` |
| A call returns 200, but a part of the work is missing | `#nq-p13` |
| Auto Scaling replaces servers again and again | `#nsc-50` |
| How `traceroute` works | `#t-trace`, now tagged More important |
| The commands from memory, 27 tasks | `#drill` |
| AI tools, risk talks and work across teams | 3 of the 9 new behavioral prompts |

The guide has 84 topics, 48 pattern questions, 50 scenarios and 84 practice questions. Around it there are 33 quiz questions and 27 term cards in the topic Networking in depth, one study guide section, and one step in the study plan. The step links the guide, the quiz, the term cards and both study guide sections on networks, so the old and the new items are studied together.

**Update, 23 December 2026.** The topic Networking in depth now has 83 quiz questions and 46 term cards, and the topic Networking has 27 quiz questions and 86 term cards. All 27 Networking questions now carry a tag for the support role (17 More important, 10 Less important). Every More important part of the study guide sections `sup-net`, `sup-netdeep` and `sup-netfirst` now has a 60-second answer and a Key terms line. A second check of 92 claims against AWS pages, RFCs, man pages and the Linux source found no wrong statement. Seven passages got a more exact line, such as how long `TIME_WAIT` lasts on Linux (60 seconds). A new Less important topic covers DNS at a company that runs DNS. The check and its sources are in [networking.md](../research_notes/Support%20infra%20prep%20verification/networking.md).

## How the guide was checked

- **Fact checks:** eleven agents, each with its own part, tried to refute the text against the saved official pages. They found 185 problems, 18 of them wrong statements. I read each one again on the source page and corrected it. The record, with the corrections that matter most, is in [fact-checks.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/networking-guide-2026-12-22/fact-checks.md).

- **Changes at AWS:** the titles of about 5,000 AWS announcements from January 2025 to December 2026 were searched for network subjects. Each change that touches the guide was read on the AWS page. Twelve passages were corrected or got a line more, and `#t-news` lists the eleven changes that matter most in an interview. The older quiz questions and term cards were searched for the same facts, and none was out of date.

The Linux commands of the drill were also run once in a Linux container. `node check-data.js` finds no problems. The pages were opened in a headless browser in tablet and phone sizes.

## What stays unknown

- How many interviews a Support Engineer II loop in the United States has, and which ones are technical.
- How much deeper the network questions go at level L5 than at L4. No source describes it for support jobs. A forum post about a related job says that L5 needs a mix of levels 200 and 300, on a scale from 100 to 400.
- If the chosen area decides the technical topics. One candidate who was hired in 2025 says that the questions differ by team ([report][c25]).
- Which Leadership Principles count most for support jobs.
- First-hand reports from Datadog, DigitalOcean, Fastly, Akamai, Oracle, MongoDB and HashiCorp.

## What could not be read

Glassdoor, Medium, Indeed, Quora, LeetCode, Reddit, Naukri and some smaller sites refuse automated readers. They were seen only through search results, or not at all. AWS re:Post refuses them too, so the guide does not cite its articles. One source is a copy of a handout that Amazon gave to beginners in 2021. The copy lies on an unrelated site, probably by accident, so it is not linked here.

*The addresses of four pages in this note were removed on 2026-12-23: the AWS interviewer's advice of 2020, two posts of an AWS support engineer in Chinese (2023), and the blog of a former AWS support engineer outside the US (2024). Each address holds a person's name or handle, and this public repository names no staff below the CEO and the founders.*

## Added 2026-12-24

`network#ike` names the policy-based VPN: the customer's device makes a pair of address ranges for each of its rules, and AWS allows one pair for each tunnel ([AWS, requirements for the customer's device](https://docs.aws.amazon.com/vpn/latest/s2svpn/CGRequirements.html)). The point comes from the list of thin topics in `63-check-support-cloud.md`.

[c24]: https://www.goodjob.life/experiences/6956558e8814aca60b5d6dac
[c25]: https://interview.tw/c/QOLX
[tam1]: https://newsletter.bigtechcareers.com/p/the-aws-technical-phone-interview-tam-role
[tam2]: https://newsletter.bigtechcareers.com/p/the-aws-loop-interview-experience
[cmd]: https://www.teamblind.com/post/aws-technical-interview-vi7sozbp
[ana2]: https://www.teamblind.com/post/aws-cloud-support-engineer-analytics-pszokhou
[loop]: https://atoz.amazon/en-us/jobs/hiring-process/interview-loop
[phone]: https://atoz.amazon/en-us/jobs/hiring-process/phone-screening
[faq]: https://atoz.amazon/en-us/faq/interview-process
[guide]: https://www.aboutamazon.com/news/workplace/amazon-interview-guide
[post]: https://atoz.amazon/en-us/jobs/job/10619181
[dep]: https://www.amazon.jobs/en/jobs/10604686/cloud-support-engineer-deployment-devops-aws-support-engineering
[mob]: https://www.amazon.jobs/en/jobs/10604685/cloud-support-engineer-developer-and-mobile-services-aws-support-engineering
[ms]: https://www.geeksforgeeks.org/interview-experiences/microsoft-interview-experience-for-support-engineer-2/
[az]: https://www.teamblind.com/post/Prepararion-for-Support-Engineer-Support-Escalation-Engineer-role---Azure-Networking-Support-Engineer-in-MICROSOFT-fjE0N5dF
[nu]: https://www.geeksforgeeks.org/interview-experiences/nutanix-interview-experience-systems-reliability-engineer-2025/
[go]: https://www.teamblind.com/post/cloud-tse-troubleshooting-questions-vjvmnqsj
[gl]: https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/hiring/interviewing/customer-support-interviewing.md
[nde]: https://www.teamblind.com/post/aws-nde-ii-prep-and-my-experience-pkz7n1dp
[blind]: https://www.teamblind.com/post/tips-for-clearing-amz-cloud-support-engineer-deployment-4efdxxdr

# 27. Web and mobile interview: what people report, and what was missing, 2026-12-22

What real interviews for AWS support jobs look like, what the job postings ask for, and which gaps in the study material were closed because of it. This note covers the area "web and mobile apps" and the part that every area shares: incidents and customer advice.

## The short version

- **Nobody has written about this exact interview.** No report was found from a Unified Operations candidate, or from a level 5 support interview in the United States. Everything below comes from related jobs, so read it as likely and not as certain.
- **Two reports come from the same area** (developer, mobile, messaging and serverless), both from people who were hired outside the US. The newer one, from March 2025, had one hour on the phone with an engineer from the team, then four one-hour interviews over two days, mostly about the Leadership Principles. The questions were mostly basics from what the person said they were good at, plus a few troubleshooting cases.
- **This job is not about writing code.** The same person says that the recruiter and the interviewers stressed it several times. Questions about a programming language still came up, to check the basics.
- **The basics come first, whatever the area.** Interviewers start with an easy question and go deeper until you can't answer.
- **The posting asks for more than troubleshooting.** It names leading a team through an incident, talks with senior people about risk, building with AI and agents, architecture reviews, game days and recovery exercises. This was the largest gap in the study material, and it is closed now.
- **Watch the recruiters' video.** [Three AWS recruiters answer questions about Cloud Support Engineering](https://www.youtube.com/watch?v=Mm-Cirsipbc) (July 2025, about 20 minutes). It is the closest official source, and its text could not be read here.

## How this was researched

1. **A research run** with 105 agents: 5 search angles, 23 pages read, 109 claims pulled out. The 25 most important ones went to up to three agents each, who tried to refute them, and all 25 held. The findings are in [findings.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/web-mobile-interview-coverage-2026-12-22/findings.md).
2. **A second pass by hand** through blogs, forums, employee profiles and postings, in English, Chinese and Japanese.
3. **The earlier notes here**, mainly [25](25-support-interviews-networking-2026-12-22.md) (20 sources, counted by topic), [24](24-web-fundamentals-interviews-2026-12-22.md), [22](22-database-troubleshooting-2026-12-22.md), [07](07-interview-depth-and-practice-tool.md) and [05](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research/05-test-focus-and-relearning.md).

Reports were used for the format, the topics and the advice only. No leaked question was looked for, kept or copied. The questions in the guides are original and answered from official documentation. Glassdoor, Reddit, Medium and AWS re:Post refuse automated readers, so for Glassdoor only the text in search results was used.

## What people report

| Who and when | What they describe | Result |
|---|---|---|
| [Same area, Taiwan, March 2025](https://interview.tw/c/QOLX) | Assessment, one hour on the phone with an engineer: web, Git, Linux and a programming language, chosen from what the person was good at, plus a few cases. Then four one-hour interviews over two days. 12 to 16 stories. Follow-ups on details of their own stories | Hired |
| [Cloud support, Taiwan, June 2024](https://www.goodjob.life/experiences/6956558e8814aca60b5d6dac) | Phone: network basics until you can't go on. Two rounds after it. The recruiter sends a reading list | Hired |
| Same area, outside the US, 2021 (a personal blog from 2024; no link, because its address holds a private person's handle) | Three areas tried through a campus program. Security: failed, most questions were about troubleshooting. Deployment: failed in the last technical round. Developer and mobile services: passed, although it was new to them | Hired |
| [Technical account manager, February 2025](https://newsletter.bigtechcareers.com/p/the-aws-loop-interview-experience) | Phone: about 15 broad technical questions in 40 to 45 minutes. Loop: one wide round, one deep round, the manager, the bar raiser. 22 stories ready, 13 used | Hired |
| AWS Support Engineer I, 2025 or 2026 (Glassdoor, search text. Two searches gave two places and dates, so both are unsure) | Half an hour of behavior, about 12 short technical questions, later log files, shell scripts and an own automation project | Offer |
| Serverless area, Cape Town, September 2024 (Glassdoor, search text) | The round on operating systems and networks was harder than the phone interview | Rejected, offered a lower level |
| Germany, October 2025 (Glassdoor, search text) | Test, phone, then four one-hour interviews that mix networks, Linux, SQL and stories | Not known |

Advice from the other side of the table: an AWS support engineer who writes about interviews (2023, in Chinese) and an AWS interviewer's public advice (2020). Neither has a link here, because the addresses name private people.

## Similar jobs at other companies

| Employer | What the interview tests | Evidence |
|---|---|---|
| GitLab, support engineer | A take-home test with six days. Then a live session: fix broken systems in a terminal, and handle customer cases | [Its handbook](https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/) |
| PostHog, technical support engineer | 45 minutes of realistic cases, talked through. "There is no live coding." Then a paid day of real work | [Its handbook](https://posthog.com/handbook/people/hiring-process/support-hiring) |
| A support manager's own process, March 2023 | A server broken in several ways, about an hour, with a written reply to the customer. A review of old tickets. A small web page set up in the cloud, then presented | [Their newsletter](https://buttondown.com/supportnotes/archive/hiring-support-engineers-the-interview-process) |
| Google Cloud, technical solutions engineer | Linux, networks, HTTP and troubleshooting, at times a short script to write or to fix | Glassdoor, search text, several years |
| Microsoft, Azure support | DNS, network layers, identity, operating systems, and talks with impatient customers | Glassdoor, search text |
| AssemblyAI and Stainless, API companies | Debug calls to an API at home, or fix code in several languages and write a help page | Glassdoor, search text, one or two reports each |

[Note 29](29-support-interview-experiences-2026-12-22.md) counts 15 full reports from support jobs at seven other companies: 14 had a round about the person, 11 asked about networks, 10 about the candidate's own resume or projects, and in 4 the interviewer played the customer. Only 4 had a small coding task.

They all test a case out loud. Three exercise types appear here that AWS candidates rarely mention: a broken system, a small broken script, and a written reply. The guides now train the last two, and the Linux guide covers the first. Notes [24](24-web-fundamentals-interviews-2026-12-22.md) and [22](22-database-troubleshooting-2026-12-22.md) have more on support interviews at software companies.

## What the official pages say

| Fact | Source |
|---|---|
| Troubleshooting in three or more of nine areas: compute, storage, networking, CDN, databases, DevOps, big data and analytics, security, application development | [Posting](https://atoz.amazon/en-us/jobs/job/10619181), the same text in all 24 open US postings with this title |
| Also required: discussing incidents, trade-offs and risk with senior people, leading technical work across teams, and building with AI and AI agents. A count on the same day found the line on AI in all 48 open US postings for Support Engineer II and III | Same posting, and note 28 |
| The closest description of this area: troubleshooting operating systems and networks (TCP/IP, DNS, the OSI model, routing, firewalls), HTTP verbs, the parts of an HTTP request, troubleshooting API calls, a programming language. Preferred: Lambda, API Gateway, IoT, mobile and messaging, and protecting applications against attacks | [Developer and Mobile Services, Mexico City](https://atoz.amazon/en-us/jobs/job/10604685) |
| Amazon's list of topics for technical interviews, written for software developers: a solid understanding of how the web works "is a requirement". It suggests a review of how browsers work, "from DNS lookups and TCP/IP, to socket connections". It also names databases, caching, load balancing, memory, processes and threads, and it says to ask your recruiting contact which subjects will come up | [Topics](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-topics) |
| Each interviewer typically asks two or three questions about your stories | [Page for technical graduate jobs](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/university/additional-tech), which points to the list above |
| Amazon may record a remote interview and turn it into text with AI. You choose yes or no, and it doesn't change the result | [FAQ](https://atoz.amazon/en-us/faq/interview-process) |
| One or two phone interviews, then two to seven people at 45 to 60 minutes each. Four to six in the general guide | [FAQ](https://atoz.amazon/en-us/faq/interview-process), [loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop), [guide](https://www.aboutamazon.com/news/workplace/amazon-interview-guide) |
| If there is an exercise, you hear about it before. "Why Amazon?" is a common question, and you get a few minutes for your own | [Loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop) |
| They can't say which Leadership Principles come up. All count the same | [FAQ on preparing](https://atoz.amazon/en-us/faq/interview-prep) |
| In a critical incident, an incident manager answers within five minutes, and support engineers lead the technical part | [Unified Operations team](https://aws.amazon.com/premiumsupport/unified-operations-team/) |

Amazon has no preparation page for support engineers.

## Why people are rejected, and what helps

- **Rejected:** thin basics outside their own area (load balancers and servers are named), knowing a service only by its name, long answers without an order, "we" in place of "I", and stories without numbers.
- **What helps:** say which check comes first and why. Name your limit, then say how you would find out. Test what the customer says, politely. Have one real thing that you broke and fixed.

## The gaps, and where they are closed

| Gap | Where it is now |
|---|---|
| Incidents, severity, updates, reviews, talks about risk, architecture reviews, recovery, game days, AI in daily work | New guide: `site/interview.html?guide=incident` (20 topics, 8 role plays, 20 questions) and quiz topic `support` (22 questions) |
| Attacks on web apps, REST next to SOAP, slow APIs, an API that says 200 but does nothing, sign-in with SAML, encryption, Step Functions, EventBridge, load balancer errors, IoT, email, caching in the app | Web guide, now 91 topics |
| Reading an error, searching a log, undoing a change in Git, Python, JavaScript, SQL or NoSQL, short functions | Web guide, part "Code, logs and Git" |
| A small broken script | 8 cases "find the bug" in the web guide |
| An interviewer who takes a tool away ("that check isn't possible here") | Topic "They take your tool away" in the web guide, with a table of what to use instead |
| Old numbers: most prep material is older than the changes of 2025 and 2026, such as 30 minutes for a Lambda function | Topic "What changed lately" in the web guide, 16 rows. All 2,397 AWS announcements from March to December 2026 were compared with the guides. For networks, the networking guide has its own list |
| A whole web app on Lambda (Web Functions, new in October 2026) | Its own topic in the web guide |
| A partner's webhook that fails | Scenario in the web guide |
| The round about you, and a customer played by the interviewer | `site/interview.html?guide=support`, see note 29 |
| A written reply to a customer | Topic "A written reply that needs no second one" in the incident guide |
| Reading real output | 10 cases "read the output" in the web guide, and outputs in the quiz topic `web` (45 questions) |
| Hands-on experience with Lambda | An exercise: build one function and break it seven ways |
| Principles without a story | The six missing Leadership Principles and seven prompts in `site/data/behavioral.js` |
| Chef, Puppet and Ansible | Deployment guide |
| A broken Linux server | Five simulations in the Linux guide |

The tags follow this evidence. What a report or one of the two postings names is "More important": HTTP and API calls, sign-in, single sign-on and cryptography, the services in the posting's own list (S3, DynamoDB, RDS, Lambda, CloudFront, IoT), messaging and push, incidents, risk and recovery, AI at work, and written replies (10 of 13 detailed postings ask for writing, see [note 28](28-support-interview-topics-2026-12-22.md)). Step Functions and the list of recent changes are named nowhere, and JavaScript is only one language in a long list. The two postings don't name launch checklists either, and only one report comes close: scenarios on service readiness checks at Cisco ThousandEyes (2025, for a senior production engineer). So these four are "Less important".

## How the guides were checked

Five agents, each with its own part, compared the texts with the pages they cite. They answered the quiz questions on their own before they looked at the key, and they ran the code. They found 281 places to correct, 40 of them in the longer private version. Most were loose or incomplete wording, and 7 were plain mistakes, for example about how many health checks a new server needs. All are corrected. One rule came out of it: AWS Support [has no remote access](https://aws.amazon.com/premiumsupport/faqs/) to a customer's systems. So in every customer case the customer's own team makes the change, and the engineer says what to do and why.

## What stays unknown

- How many interviews this loop has, which ones are technical, and if the chosen area decides the topics.
- If there is a live exercise, a shared screen or a written reply to a customer.
- If anyone asks about the AI requirement, and what they accept as an answer.

The recruiter can answer the first two.

## Added 2026-12-24

After `64-check-developer-data.md`, two answers say more. The sources are in that report and on the site.

- `web#web-styles`: gRPC next to REST and GraphQL, in the table and as a follow-up question (number 8).
- `web#code-python`: how Python frees memory, and when a leak can happen (number 13).

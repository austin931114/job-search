# Interview findings with their evidence

Evidence for `research/25-support-interviews-networking-2026-12-22.md`. All pages were read on 2026-12-22.

- **Three votes** means: three agents tried to refute the claim against its source, and it held.
- **Read once** means: one agent read the page, and nobody checked it again.
- Reports by candidates are in my own words and only at the level of topics. Most are anonymous, and nobody can check the employer they name.
- One source is a document that Amazon gave to candidates for a beginners' job in 2021. It was read as a copy on an unrelated site, so it is not linked or quoted. Where it supports a finding, the text says "a document by Amazon for beginners".

## 1. They often start with a basic question and go deeper until you reach your limit

Confidence: high. Three votes on three of the reports, the others read once.

- An AWS interviewer (public advice, 2020, jobs with customer contact) goes on with every candidate until they say that they do not know.
- A candidate for a Deployment job, and a person in the same thread who had just passed a loop (June 2021), describe it for networking ([thread][blind]).
- A candidate with an offer (June 2024, Taiwan) describes it for the phone interview ([report][c24]). In the newest report about a support engineer (March 2025, Taiwan, hired), the follow-up questions went only into details of their own stories ([report][c25]).
- A technical account manager who passed in February 2025 met it in the deep technical interview: each good answer brought a harder question ([report][tam2]).
- Three people who write about related AWS jobs in 2022 say the same ([account manager][tam], [operations engineer][dce], [network engineer][nde]).
- Outside Amazon: Google support in 2021 and Nutanix support in 2024 ([Google][go], [Nutanix][nu]).

## 2. The reports name TCP, DNS and the OSI model most often

Confidence: medium. The counts are a tally made for this research. Nobody voted on them.

- 20 separate sources about AWS support interviews: 15 from this repository's notes of 2026-12-15 (not read again) and 5 new ones from 2021 to 2025. Each source counts once.
- They are from 2019 to 2025, and seven have no date. Eight were seen only in search results, seven are clearly about jobs for beginners, and four are advice and not reports.
- TCP 13, DNS 12, OSI model 10, ports 8, HTTP and status codes 8, certificates 7, the way from an address to a page 7, DHCP 7, command-line tools 7 (`traceroute` in 5), subnets 5, routing, switches and ARP 5, NAT and private addresses 4, SSH or login problems 3, VPN 3, load balancing 2, MTU 2, firewalls 2, BGP 1, CDN 1, autoscaling 1.
- Security groups against network ACLs, peering and PrivateLink: 0.
- Ports and DHCP come only from the 15 older sources.
- No report says that they showed the output of a command or a packet capture.
- One of two technical interviews was only about Linux and network commands (April 2022, offer in Dublin). The candidate names no single network command. A person with an Amazon label had the same in an interview for technical account managers ([thread][cmd]). This thread is not in the count of 20.

## 3. Short facts and troubleshooting both count

Confidence: high. Three votes on two of the sources.

- A person who later worked in AWS Support (interviews in 2021, outside the US) writes that most questions were about troubleshooting (a personal blog, 2024).
- An Amazon-labelled comment (June 2021) says that such scenarios are common in every interview for cloud support engineers ([thread][dms]).
- An AWS support insider (a personal blog, 2023) wants real cases for each protocol and tool.
- In the newest report (March 2025), most questions in the phone interview were about basics, and several were cases ([report][c25]).

## 4. The phone interview: one call of 45 to 60 minutes with an engineer

Confidence: medium. Three votes on the interviewer, the others read once.

- The interviewer: one or two calls with somebody close to the team. Either one or two very long scenarios, or many smaller questions (public advice, 2020).
- March 2025: one hour, mostly basic questions, and several scenarios ([report][c25]). June 2024: only networking basics ([report][c24]). March 2022: about one hour ([thread][ana]).
- A technical account manager (February 2025, passed): one hour with one person, about 15 technical questions in 40 to 45 minutes, and one question about an earlier project ([report][tam1]).
- Amazon: usually one or two phone interviews ([FAQ][faq]). If there is a special exercise, the recruiter says so in advance ([page][phone]).
- Three older reports about beginners' jobs in India (2020 to 2022) had small coding tasks. Apart from that, no AWS support report that was read names a live exercise, a shared document or a role play. Two people (2021 and 2022) had no phone interview at all.

## 5. The loop: most likely four interviews of 45 to 60 minutes

Confidence: medium. Three votes on the interviewer, the others read once.

- Two technical interviews and two about behavior: four reports from March 2022, April 2022 and December 2024 ([1][rk], [2][ana], [3][cmd], [4][scd]).
- The technical account manager (February 2025), 22 days after the phone interview: one wide technical interview, one deep one with three behavioral questions, one with the hiring manager and one with the bar raiser, over two days ([report][tam2]).
- Other shapes: four interviews over two days, mostly about behavior (March 2025), and only two interviews (June 2024).
- Reports from Herndon and Dallas on Glassdoor show the same split. They could be seen only in search results, so they count less.
- Amazon: two to seven people, about 45 minutes to an hour each ([loop page][loop]).
- Amazon can record a remote interview and write it down with AI. This is voluntary, and saying no does not affect the result ([FAQ][faq]).

## 6. Postings for different areas begin with the same network basics

Confidence: high for the job, not for what they ask. Three votes.

- Four postings (Mexico City, 2026-11-13) share one basic requirement, word for word: troubleshooting an operating system, plus HTTP/S, TCP/IP, DNS, OSI model, routing, switching, firewalls, LAN/WAN, `traceroute`, `iperf`, `dig` and `curl` ([Deployment][dep], [Developer and Mobile][mob], [third][p82], [fourth][p83]).
- Eight of the 24 postings for cloud support engineers and associates name no single network topic. One of them is for Developer and Mobile Services in Seoul.
- A candidate who was hired in 2025 says that the questions differ by team ([report][c25]).
- The Networking area adds VLAN, IPsec, SSL, BGP and packet captures. Deployment adds no line about networks. Developer and Mobile Services adds HTTP in detail.
- The insider agrees: networking teams go deeper, and other teams need the basics (the insider's blog, 2023).

## 7. Deployment adds Linux, containers, pipelines and infrastructure as code

Confidence: medium. Three votes on the posting and two reports.

- The posting asks for two or more of: DevOps or deployment, container orchestration, configuration management. Kubernetes by name and scripting are only preferred ([posting][dep]).
- The insider worked in the team for containers and deployment. Their page names Linux, container networks, performance, Kubernetes, Docker, deployment strategies, version control and infrastructure as code (the insider's blog, 2023).
- One candidate reached the last technical interview for Deployment, found it too hard, changed to Developer and Mobile Services and passed (a personal blog, 2024).

## 8. Developer and Mobile Services adds HTTP, REST, API calls and a language

Confidence: medium. Three votes on the posting and one comment.

- The posting: HTTP verbs, the parts of an HTTP request, troubleshooting API calls, and one modern language with data structures and algorithms ([posting][mob]).
- An Amazon-labelled comment (June 2021): REST and SOAP, sign-in on the web, SQL and NoSQL, basics of networks and Linux ([thread][dms]).
- A person who was hired there (March 2025): the way from an address to a page, HTTP and HTTPS, REST, cases about APIs, Git, Linux file permissions, and basic questions about a language they knew ([report][c25]).
- People disagree on how much networking there is. One person from this team (March 2023) remembers a lot ([thread][cand]).
- That "Web and Mobile" is the same area as Developer and Mobile Services is a guess. No source links the two names.

## 9. The posting for Support Engineer II describes a generalist

Confidence: high for the level. Three votes. The rest was read once on the same official page.

- Seattle, Herndon and Dallas, posted 2026-12-02. The data of the page says level 5. The visible text does not name a level ([posting][post]).
- Troubleshooting in three or more of nine areas: compute, storage, networking, CDN, databases, DevOps, big data and analytics, security, application development.
- Also: technical lead or advisor for customers, talks with senior people about incidents, trade-offs and risk, technical work across teams, building with AI and AI agents.

## 10. How much deeper they go at level L5 is not known

Confidence: low.

- The best hint is about a related job (August 2022): L5 needs a mix of levels 200 and 300 in a few areas, on a scale from 100 to 400 ([thread][tam]).
- The interviewers decide on a lower level after the loop, says one Amazon-labelled comment (April 2022, two votes to one, [thread][down]).
- **Refuted, so do not use it:** that an offer at L4 comes without any further interview.

## 11. Strong answers ask back, name the first check and why, and say where the knowledge ends

Confidence: medium. Three votes on the interviewer and one candidate, the others read once.

- Few candidates ask what the interviewer wants to hear (the AWS interviewer's advice, 2020). Amazon's loop page says that asking is fine ([page][loop]).
- A wrong answer is worse than "I do not know", and looking it up during the call is worse still (the same advice). A person who passed gives the credit to honesty ([thread][blind]). The technical account manager says: admit it, then explain how you would find the answer ([report][tam1]).
- Know why you check A and not B, what the result means, and what comes next. Typical mistakes: `ping` to test a web port, and blaming the app when DNS is set up wrongly (the insider's blog, 2023).

## 12. People fail because of a pattern, not because of one bad answer

Confidence: medium. Partly three votes.

- The interviewer: a phone interview is rarely lost on one or two bad answers. Common problems are answers that are too long, too vague or beside the question, and stories without a result (public advice, 2020).
- Amazon gives no feedback. So the reasons that candidates name are their own guesses.

## 13. Similar jobs test the same base

Confidence: medium. Three votes for Microsoft, the others read once, with one or two people for each company.

- Microsoft (2022): names and addresses, the TCP handshake, and a practice call with a user ([report][ms]).
- Azure networking support (2022): technical questions start from your own resume ([thread][az]).
- Google (2021): Linux and network faults ([thread][go]).
- Nutanix (2024, two people): the interviewer plays the customer ([1][nu], [2][nu2]).
- Cisco (2022, from a university): OSI model, TCP and UDP, switches and routers ([report][ci]).
- GitLab: 90 minutes on a broken server, with customer cases. Web search is allowed ([handbook][gl]).

## 14. What successful candidates say helped

Confidence: medium. Read once.

- 22 stories, 13 of them used, and more than 75 practice recordings on video (technical account manager, 2025, [report][tam2]). This person took a paid course and praises it, and the publisher sells such courses.
- 12 to 16 different stories (hired in 2025, [report][c25]). 26 stories, 16 of them used, and practice with a coach (network engineer, 2022, [thread][nde]).
- The reading list from the recruiter (offers in 2022 and 2024, [thread][rk], [report][c24]).
- After a failed try: more work on the areas where they asked the most follow-up questions ([thread][blind]).
- One small web service, built from end to end (the insider's blog, 2023). Stories of two to three minutes, with numbers ([Amazon][guide]).
- Three people (2022 and 2023) say that there are no coding puzzles. The three small coding tasks were all in reports about beginners' jobs in India.

## 15. The daily work

Confidence: low. Two people, read once.

- Shifts include weekends, and other countries take over at night (two personal blogs, 2023 and 2024).
- The customer chooses the severity. Many choose the fastest answer because of a deadline and not because of an outage (the blog of 2023).
- What one of them stresses: staying calm in an outage, explaining problems to different people, and a lot of writing (the blog of 2023).

## Limits

- No report about a Support Engineer II interview in the United States could be opened. The two newest readable reports about support engineers are from Taiwan and do not name a level.
- Job postings show requirements, not interview questions.
- At least seven of the 20 sources in the count are about jobs for beginners, and four are advice. Trust the order more than the exact numbers.
- These sites refused automated readers, and nobody worked around it: Glassdoor, Medium, Indeed, Quora, LeetCode, 1point3acres, AmbitionBox, IGotAnOffer, Taro, Reddit.
- The search limit ran out near the end. So Cloudflare, Datadog, DigitalOcean, Fastly, Akamai, Oracle, MongoDB and HashiCorp have no report here that could be read.

*The addresses of four pages in this note were removed on 2026-12-23: the AWS interviewer's advice of 2020, two posts of an AWS support engineer in Chinese (2023), and the blog of a former AWS support engineer outside the US (2024). Each address holds a person's name or handle, and this public repository names no staff below the CEO and the founders.*

[c24]: https://www.goodjob.life/experiences/6956558e8814aca60b5d6dac
[c25]: https://interview.tw/c/QOLX
[cmd]: https://www.teamblind.com/post/aws-technical-interview-vi7sozbp
[tam1]: https://newsletter.bigtechcareers.com/p/the-aws-technical-phone-interview-tam-role
[tam2]: https://newsletter.bigtechcareers.com/p/the-aws-loop-interview-experience
[blind]: https://www.teamblind.com/post/tips-for-clearing-amz-cloud-support-engineer-deployment-4efdxxdr
[dms]: https://www.teamblind.com/post/Amazon-Cloud-Support-Engineer-DMS-6c3xYNwd
[cand]: https://www.teamblind.com/post/cloud-support-associateengineer-aws-recruiter-interview-eucgsmyo
[ana]: https://www.teamblind.com/post/AWS-Cloud-support-engineer-I---analytics-interview-preparation-gm17OnQf
[rk]: https://www.teamblind.com/post/amazon-cloud-support-engineer-rkjknvdl
[scd]: https://www.teamblind.com/post/subject-seeking-tips-for-cloud-support-engineer-scd-interview-at-aws-h0tbo2vz
[tam]: https://www.teamblind.com/post/AWS-Sr-TAM-loop-technical-questions-depth-s5t5yR41
[dce]: https://www.teamblind.com/post/aws-dedicated-cloud-engineer-i-jalwvnue
[nde]: https://www.teamblind.com/post/aws-nde-ii-prep-and-my-experience-pkz7n1dp
[down]: https://www.teamblind.com/post/AWS-support-engineer---downlevel-yAey4DFn
[loop]: https://atoz.amazon/en-us/jobs/hiring-process/interview-loop
[phone]: https://atoz.amazon/en-us/jobs/hiring-process/phone-screening
[faq]: https://atoz.amazon/en-us/faq/interview-process
[guide]: https://www.aboutamazon.com/news/workplace/amazon-interview-guide
[post]: https://atoz.amazon/en-us/jobs/job/10619181
[dep]: https://www.amazon.jobs/en/jobs/10604686/cloud-support-engineer-deployment-devops-aws-support-engineering
[mob]: https://www.amazon.jobs/en/jobs/10604685/cloud-support-engineer-developer-and-mobile-services-aws-support-engineering
[p82]: https://atoz.amazon/en-us/jobs/job/10604682
[p83]: https://atoz.amazon/en-us/jobs/job/10604683
[ms]: https://www.geeksforgeeks.org/interview-experiences/microsoft-interview-experience-for-support-engineer-2/
[az]: https://www.teamblind.com/post/Prepararion-for-Support-Engineer-Support-Escalation-Engineer-role---Azure-Networking-Support-Engineer-in-MICROSOFT-fjE0N5dF
[nu]: https://www.geeksforgeeks.org/interview-experiences/nutanix-interview-experience-systems-reliability-engineer-2025/
[nu2]: https://www.geeksforgeeks.org/interview-experiences/nutanix-interview-experience-for-systems-reliability-engineer-2024/
[go]: https://www.teamblind.com/post/cloud-tse-troubleshooting-questions-vjvmnqsj
[ci]: https://www.geeksforgeeks.org/interview-experiences/cisco-interview-experience-for-technical-consulting-engineer-on-campus-2022/
[gl]: https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/hiring/interviewing/customer-support-interviewing.md

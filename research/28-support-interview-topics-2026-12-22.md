# 28. Support interviews: what comes up besides the AWS services, and where to study it, 2026-12-22

What people who had these interviews report, what the job postings ask for, and which parts of it were missing here. This note covers AWS and Amazon, and the topics that every support area shares: web basics, APIs and sign-in, logs and scripts, operating systems, customers, AI tools and attacks. Other companies are in [note 29](29-support-interview-experiences-2026-12-22.md), networking in [note 25](25-support-interviews-networking-2026-12-22.md), Linux in [note 26](26-linux-interview-coverage-2026-12-22.md), web and mobile in [note 27](27-web-mobile-interview-coverage-2026-12-22.md), Deployment in [note 19](19-deployment-interview-guide-2026-12-22.md).

## The short version

- **Nobody describes this exact interview in public.** No full account of a Support Engineer II interview in the United States was found. The closest ones are short reviews from Herndon, which could be read only as search text ([Glassdoor][herndon]). Put together, they say: a phone interview, then four more. Two are about networking, troubleshooting and the person's own area, and two only about Leadership Principles.
- **The stories decide as much as the technology.** One person thought that the technical rounds went badly, got the offer anyway, and gives the credit to practiced stories ([March 2022][cse22]). Another did well in the technical rounds, was turned down, and blames stories without numbers ([December 2024][tamno]).
- **What a well-prepared person still misses is mostly the format:** work through a log file, explain your own code or design, help a customer live or in writing, go on without logs.
- **Every open posting for this job asks for AI at work.** On 2026-12-22 there were 48 open postings for Support Engineer II and III in AWS Support in the United States. All of them list "Experience building with AI and AI agents in daily engineering work" under basic qualifications ([one of them][posting]). No account says how interviews test it, so have a true story ready.
- **Scripts come up sometimes.** Logs matter more than code. See "Do they ask for scripts?" below.
- **On the site:** open the [study plan](../site/index.html) with `?role=support`. Steps 14 to 22, from "Incidents and customer advice" to "AI tools at work", are for what every area shares. Steps 23 to 26 are for web and mobile.

## How this was researched

1. **A research run with checkers.** 104 agents searched from five directions, opened 22 pages and took 100 statements from them. Up to three agents tried to prove each of the 25 most important ones wrong. 24 held. They rest on only six sources, so they show a direction and not a frequency. One fell: the timing of an old exercise at Fly.io.
2. **My own reading.** 46 searches in English, Japanese, Korean, Spanish, Portuguese, German and French. The list of AWS and Amazon accounts has 20 rows, and it says for each one how it was read: [accounts.csv](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/support-interview-topics-2026-12-22/accounts.csv). In Spanish, Portuguese, German and French, no account turned up that can be opened.
3. **The postings, counted.** Amazon's job search gave 243 open postings with "Support Engineer" or "Support Associate" in the title. 13 of them, all from the United States, name the exact skills: [the table](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/support-interview-topics-2026-12-22/us-postings-with-exact-skills.csv).
4. **Tests.** Every command, script and practice file ran before it went in. Then five reviewers (AI agents), each with one part, opened the cited pages, ran the commands on macOS, Ubuntu 24.04 and Amazon Linux 2023, and tried to prove the texts wrong. In all 162 quiz questions the marked answer was right. In one of them a second option could be defended too, so it was changed. They found 107 points in explanations, examples and sources, and about 15 of those were plain mistakes. The most important one: a leaked access key gets deactivated first, before anybody makes a new one. Each correction was checked on the page or by running it. The corrections themselves had no second review.

No leaked question was looked for or copied. Where a page lists real questions, this note and the table name only the kind of question. All practice material is new.

## What the interviews look like

| Who and when | What they describe | Result |
|---|---|---|
| Cloud support, Herndon, several short reviews, one from June 2025 ([Glassdoor][herndon], search text) | Phone, then two technical interviews (networking, troubleshooting, own area) and two on Leadership Principles | One offer |
| Cloud support, Berlin, October 2025 ([Glassdoor][berlin], search text) | A test on networking, a phone interview on the same topics, then four hours that mix technology and Leadership Principles. About four weeks | Unknown |
| AWS Support Engineer I, 2025 or 2026 ([Glassdoor][sei], search text) | Half an hour with about 12 short technical questions, then a log file to work through, then shell scripts, always with questions about behavior | Offer, by one search text |
| Cloud support, early 2024 (a candidate's personal blog; no link, because its address names a private person) | Two tests, 30 minutes on the phone, then four interviews on one day. The person had chosen the technical areas in advance, and the phone interview went deep into one of them | Offer after a waiting list |
| [Cloud support, first level, March 2022][cse22] | Written customer cases, then two technical interviews and two about behavior | Offer |
| [Technical account manager, early 2025][tamloop] | One wide technical hour, one deep one, then two more. The better the answers, the harder the next question | Hired |
| [Senior technical account manager, August 2022][srtam] | People rate their own areas on a form. Every area with a high rating gets questions | Mixed |
| [Cloud support associate, Japan, early 2024][jp24] | A test with programming, then a design to prepare and present, with questions on what breaks and how to protect it | Turned down in the last round |
| [Amazon support engineer, India, December 2020][se20] | Five rounds: manager, Linux with a log file and scripts, a short coding task, debugging, bar raiser | Hired |

What they have in common:

- **Two halves.** About half of the time goes to technology, and half to you. Prepare both.
- **From easy to hard.** Interviewers start with the basics and go on until you can't answer. That's the plan and not a bad sign.
- **You choose what gets tested.** Your resume, the areas you name, and the areas you rate high.
- **Basics before AWS.** A former AWS employee in Japan writes that most teams look for basic knowledge of networks and servers first, and that AWS can be learned later ([2021][jpprep]). Amazon's own topic list for technical interviews points the same way: know "how browsers function at a high level, from DNS lookups and TCP/IP, to socket connections", and some memory management, processes, threads and paging ([Amazon][topics]). That list is written for software developers and not for support.

## Do they ask for scripts?

The job title can mislead. Amazon uses "Support Engineer" for AWS Support, and also for teams that keep its own systems running, such as [Amazon Pharmacy][pharmacy]. Those postings ask for scripting as a basic qualification.

| Source | What it says |
|---|---|
| [The posting for Support Engineer II][posting] | Scripting or coding in one language, under "preferred" |
| 13 detailed postings from the United States | 7 name scripts, tools or automation. 1 names programming languages |
| [Amazon, December 2020][se20], five years of experience | A log file, two shell scripts, one short coding task. Probably a team for Amazon's own systems |
| AWS Support Engineer I, 2025 or 2026, search text | A log file and shell scripts |
| Three cloud support engineers, 2022 and 2023 ([note 25](25-support-interviews-networking-2026-12-22.md)) | No coding |
| Four accounts from college programs in India, 2019 to 2022 | One to three short coding tasks |
| Outside AWS ([note 29](29-support-interview-experiences-2026-12-22.md)) | 4 of 15 had a small coding task, and 2 say that there was none |

**So:** reading a log and nine shell exercises are More important. Python and short coding tasks are Less important for AWS support. For support jobs in general they are More important since 2026-12-23, because 12 of 17 saved support postings ask for scripting or reading code ([the count](<../research_notes/Support infra question bank/depth-certs-and-postings.md>), section 1.7). The recruiter says in advance if a team uses a special exercise ([Amazon][phone]).

## What 13 detailed postings ask for

These are postings for Support Engineer II and III in the United States, November 2 to December 16, 2026. Each one lists the skills that somebody must already have.

| What | Postings, of 13 |
|---|---|
| Writing: articles, documentation, updates for customers | 10 |
| Critical events, escalations, or reviews after an incident | 9 |
| Linux or Windows administration | 8 |
| Mentoring or training others | 8 |
| Scripts, tools or automation | 7 |
| Networking | 6 |
| Finding the root cause, in these words | 6 |
| Databases | 3 |

Writing and incidents come before any single technology. That fits the main posting, which asks for talks with senior people "regarding incidents, trade-offs, and risk management".

## Each topic: evidence, importance, place

Counts from 47 employers are in [note 24](24-web-fundamentals-interviews-2026-12-22.md), counts from 20 AWS reports in [note 25](25-support-interviews-networking-2026-12-22.md).

| Topic | Evidence | Importance | Where |
|---|---|---|---|
| Requests, status codes, certificates, DNS | AWS reports: DNS 12 of 20, status codes 8, certificates 7, the way from an address to a page 7. Amazon's topic list for developers names DNS lookups, TCP/IP and sockets | More | `guide.html#sup-web`, `#sup-web-browser`, `#sup-web-path`, 30 cases in `#sup-web-cases` |
| APIs and webhooks | 28 of 47 employers name APIs | More | `guide.html#sup-api` |
| Sign-in: OAuth, OpenID Connect, SAML | 16 of 47 employers, and the posting under "preferred" | More | `guide.html#sup-auth` |
| Reading logs | 27 of 47 employers, and two reports above | More | `guide.html#sup-scripts` |
| Shell commands and scripts | See above | More | `scenarios.html?types=script`, exercises 1 to 9 |
| Python and short coding tasks | See above | Less for AWS support, More for support jobs in general | Exercises 10 to 16, and the last card of `#sup-scripts` |
| Operating systems | 8 of 13 detailed postings, every account from a college program, and Amazon's topic list for developers | More, theory Less | `guide.html#sup-osbasics`, and the Linux guide |
| Customers, in words and in writing | 10 and 9 of 13 detailed postings. The interviewer played the customer in 4 of 15 accounts outside AWS | More | Topic "Working with customers", and `interview.html?guide=support` |
| Incidents, risk, trade-offs | Basic qualification in the posting | More | `interview.html?guide=incident` |
| AI tools at work | 48 of 48 postings | More | `guide.html#sup-aitools` |
| Attacks and protection | One account from Japan, and [a networking posting][netpost] in Mexico City under "preferred" | Less | `guide.html#sup-websec` |
| A design in five minutes | One account from Japan | Less | Two design scenarios |
| A case without logs | One account, Microsoft | Part of the cases | Scenario "The app crashed, and there is no log", and a live case in the support guide |

## What was added to the site

| Topic | Quiz questions | New term cards | Scenarios and exercises | Study guide |
|---|---|---|---|---|
| Web basics | 31 | 8 | 2 | 4 sections |
| APIs and sign-in | 24 | 4 | 3 | 2 sections |
| Networks | 17 | 0 | 0 | In the networking guide |
| Logs and scripts | 29 | 15 | 20, and 16 of them are commands and small scripts | 1 section |
| Operating systems | 21 | 10 | 4 | 1 section |
| Customers | 21 | 0 | 12 | In the support guide |
| AI tools at work | 10 | 4 | 1 | 1 section |
| Attacks and protection | 9 | 3 | 2 | 1 section |
| **Together** | **162** | **44** | **44** | **10 sections, and one for the practice files** |

The practice files are in [labs/support](../labs/support/README.md): logs with mistakes to find, and a small web server that misbehaves on purpose. Nine older cards were completed.

Six of the older cards on AI, 19 cards and 15 questions on APIs, and one on logs already existed for other roles. They now belong to the support role too.

The older quiz questions of this role used to give the answer away: the right option was the longest one in 355 of 485. On December 22, 2026, 254 of them got new options, 221 here and 33 in a separate change to the Linux quiz. Now the right option is the longest in 126 of the 485 (26%) and the shortest in 113 (23%). With four options, pure chance is 25%. Before the 221 new versions went online, readers who did not have the key answered them, and picked the marked option every time. Every important detail that was cut from a right option is in its explanation. The readers also found wrong or unclear wording in 44 questions, and it was corrected.

One weakness remains, in the scenarios with options: in 7 of the 8 older ones, the right option is still the longest.

## How people who were hired prepared

| Who | What they did |
|---|---|
| [Technical account manager, 2025][tamowner], no IT background | About six hours a day for eight months, and more than 40 projects of their own. For the last round, 22 stories, 13 of them used, and more than 75 recordings. The site that published it sells a course, and this person took it |
| [The same person, on the phone interview][tamphone] | Answers in three steps: say what it is, how it works, one real example |
| [Technical account manager, 2025][athlete] | Failed the first certification exam with theory alone. Then practiced in a free AWS account, and passed |
| [Cloud support, March 2022][cse22] | Watched nearly everything that AWS sent, and practiced stories |
| [Cloud support, South Korea][kr] | Read about Amazon's culture and the Leadership Principles. The advice: first find the area in which your own skills count most |
| [Engineer at AWS, Japan, before 2021][jp21] | One written story for each Leadership Principle, and talks with people who worked there |
| [Cloud support, Japan, 2017][jp17] | Tried real services before the interviews, and names EC2, S3 and DynamoDB |

Two hired people asked for feedback at the end of an interview ([Japan, 2017][jp17], [India, 2019][csa19]). One of them heard later that it had counted in their favor. An AWS interviewer's public advice (2020; no link, because its address names a private person) says the opposite: "how did I do?" is the one question they don't answer. Amazon's own page for students in technical jobs says that it can't give feedback on how an interview went ([Amazon, interview prep][nofeedback]). So ask something that they can answer, such as "Is there a part of my answers that you'd like to hear more about?"

The same interviewer has two more tips:

- If a question is very wide, ask what they are looking for. They are happy to say it, and hardly anybody asks.
- Say "I don't know" when you don't. A wrong answer counts four times worse, and searching in secret during the call is worse still.

## Checked again on 2026-12-23

**What Amazon itself publishes about the process.** Each point was read on the page that day.

- [Amazon's interview guide][azguide], April 2025, gives these facts:
  - the phone screen is a 30 to 45 minute talk with a recruiter or hiring manager
  - the loop is four to six interviews of 45 to 60 minutes, virtual or in person
  - one interviewer is a Bar Raiser from outside the hiring team
  - Amazon aims to answer within two business days after a phone interview and five after the loop, longer for senior jobs or in busy periods
  - STAR is "the cornerstone" of the interviews, with answers of 2 to 3 minutes, "I" statements, numbers and lessons learned
  - for software developers and data scientists, about half of the process is technical. It says nothing of the kind for support.
- [AWS's hiring page][awshire] gives the online tests: a work style assessment of 10 to 20 minutes and a work sample simulation of 20 to 60 minutes. It calls Bar Raisers neutral parties who look at the long term.
- No Amazon page gives the length of the whole process. Figures like "3 to 6 weeks" come from coaching sites.
- The atoz.amazon pages on the loop, the phone screen and the principles are drawn by a script. A page reader sees only their headings, so the quotes taken from them before could not be checked again. The site now quotes the two pages above instead.
- The 16 Leadership Principles: their names and order match [Amazon's list][azlp]. The last two were added on [July 1, 2021][azlp2021].

**Support plans, as they stand.** Developer Support and Business Support stopped taking new customers on December 2, 2025, and both end on January 1, 2027 ([FAQ][supfaq], [end of support][supeos]).
- Business Support accounts are not moved to Business Support+ on their own. Added 2026-12-23: Developer Support and Business Support customers must opt in before January 1, 2027, and AWS says a Developer Support customer who doesn't choose is moved down to Basic Support ([FAQ][supfaq]).
- Enterprise On-Ramp ends the same day, and its customers are moved to Enterprise Support during 2026.
- All three stay in AWS GovCloud (US).
- Enterprise Support now starts at $5,000, down from $15,000.
- Corrected 2026-12-23: the targets for the four lower severities did not change (24, 12, 4 and 1 hours). The critical target got faster: under 30 minutes on Business Support+, where Business Support's fastest was 1 hour, and under 15 minutes on Enterprise Support, where Enterprise On-Ramp's was 30 minutes ([FAQ][supfaq]). Only Enterprise Support and Unified Operations customers can change the severity of an open case, and Basic Support can't open technical cases ([case management][supcase]).

**Technical account managers (TAM).** A count of what TAM interviews test was made from two kinds of source:
- 17 short candidate texts, only 2 of them dated:
  - technical depth came up in 8
  - behavior in 7
  - a presentation or role play in 6, 5 of them at one database company
  - account management in none
- 5 processes that employers publish:
  - a hiring manager in all 5
  - technical questions in 4
  - a work sample in 4
  - a presentation in 3
  - account management in 2

The fullest AWS account ([tamloop]) has a phone interview, then four rounds over two days: technical breadth, technical depth with three questions about behavior, the hiring manager with five, and a Bar Raiser. On the site:
- TAM rounds are in `?guide=se#t-tam`, for the role `solutions`
- the AWS team is in the incident guide's topic "Who does what in Unified Operations", which now says why it matters more for a TAM job
- business reviews, success plans and health scores are in the guide section "Customer success and onboarding".

**Tags changed.** "Free places to practice" went from More to Less important, because no interview asks about the sites.

## What stays unknown

- How interviews for Support Engineer II in the United States run today: how many rounds, in which order, and whether there is an exercise. The recruiter is the best source.
- Whether AWS asks for a prepared design or a coding task outside Japan and India.
- How interviews test experience with AI, and what a person may use during one.
- Whether the review of Support Engineer I is about Seattle or Bengaluru. Two search texts describe the same rounds with different places and dates, so it counts as one here.

## What could not be read

Glassdoor, Indeed, Reddit, Quora, LeetCode, AmbitionBox and Naukri refuse automated readers, and nobody worked around it. Jobplanet (Korea) refused too. The rest of the three newer accounts from Japan, and the end of the one from early 2024, are for members or paying readers only.

[herndon]: https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29_IP2.htm
[berlin]: https://www.glassdoor.co.in/Interview/Amazon-Web-Services-Cloud-Support-Engineer-Interview-Questions-EI_IE7470741.0,19_KO20,42.htm
[sei]: https://www.glassdoor.com/Interview/Amazon-Web-Services-Support-Engineer-I-Interview-Questions-EI_IE7470741.0,19_KO20,38.htm
[cse22]: https://www.teamblind.com/post/amazon-cloud-support-engineer-rkjknvdl
[tamno]: https://www.teamblind.com/post/AWS-TAM-Interview-Results-75w4Vi51
[srtam]: https://www.teamblind.com/post/aws-sr-tam-loop-technical-questions-depth-s5t5yr41
[tamloop]: https://newsletter.bigtechcareers.com/p/the-aws-loop-interview-experience
[tamowner]: https://newsletter.bigtechcareers.com/p/from-a-restaurant-business-owner-to-aws-tam-role
[tamphone]: https://newsletter.bigtechcareers.com/p/the-aws-technical-phone-interview-tam-role
[athlete]: https://aws.amazon.com/blogs/training-and-certification/how-aws-certifications-helped-me-transition-from-pro-athlete-to-cloud-engineer/
[jp24]: https://note.com/lofty_yarrow9599/n/n576306238332
[jp21]: https://tenshoku.tenmilli.com/aws-10-factor/
[jpprep]: https://tenshoku.tenmilli.com/what_to_to_before_move_to_aws/
[jp17]: https://syukatsu-kaigi.jp/companies/109052/screening_experiences/4837
[kr]: https://www.wanted.co.kr/events/22_09_s12_b01
[se20]: https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-support-engineerdevops-5-years-experienced/
[csa19]: https://www.geeksforgeeks.org/interview-experiences/aws-cloud-support-associate-interview-experience/
[nofeedback]: https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/university/additional-tech
[posting]: https://atoz.amazon/en-us/jobs/job/10624392
[netpost]: https://atoz.amazon/en-us/jobs/job/10604682
[pharmacy]: https://atoz.amazon/en-us/jobs/job/10632100
[phone]: https://atoz.amazon/en-us/jobs/hiring-process/phone-screening
[topics]: https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-topics
[azguide]: https://www.aboutamazon.com/news/workplace/amazon-interview-guide
[awshire]: https://aws.amazon.com/careers/how-we-hire/
[azlp]: https://www.aboutamazon.com/about-us/leadership-principles
[azlp2021]: https://www.aboutamazon.com/news/company-news/two-new-leadership-principles
[supfaq]: https://aws.amazon.com/premiumsupport/faqs/
[supeos]: https://docs.aws.amazon.com/awssupport/latest/user/support-plans-eos.html
[supcase]: https://docs.aws.amazon.com/awssupport/latest/user/case-management.html

# Interview Intel: CircleCI, Support Engineer

**URL:** https://job-boards.greenhouse.io/circleci/jobs/8950379002
**Legitimacy:** High Confidence
**Report:** [022](../reports/022-circleci-2026-12-17.md)
**Tracker:** #22, score 4.2/5, status Applied (as of 2026-12-23); applied 2026-12-17 on Greenhouse, approved by the owner in chat ([2] [21])
**Researched:** 2026-12-23 (second pass the same day)
**Sources:** 12 Glassdoor reviews (plus 2024 and 2025 reviews for other roles, number not given), 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 2 1point3acres posts (both for software engineers, 2022 and 2025; none for support), 1 other candidate report (a CircleCI support engineer's blog post), 9 employer pages, 8 news and other, 2 of them prep sites (15 candidate reports in all, 5 of them from 2025 or 2026, and none of those 5 is for support). Glassdoor refused every direct read, so all Glassdoor reviews were read as search summaries; 1point3acres shows only titles and tags without a sign-in; the blog post is the only report read in full. Reddit could not be searched. Also 3 local sources: the evaluation report, earlier local research and the tracker. The review on 2026-12-23 added three Glassdoor search summaries ([29]) and read [26] and [27] in full; Glassdoor still refused direct reads.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: CircleCI publishes only a guide to how it interviews engineers (updated 2023), the newest support report is a 2023 Glassdoor search summary that adds one question, and no 2025 or 2026 report exists for any support role, in English or Mandarin.
**Process in one line:** pieced together from 2019 to 2023 support and nearby-role reports and CircleCI's 2023 engineer guide [candidate reports only]: a recruiter screen, a hiring manager screen, a practical troubleshooting exercise (take-home or live, then a walkthrough), possibly a presentation, team interviews and a wrap-up; about 1 week for support (2019), 2 to 6 weeks for other roles (2024 and 2025).
**Study first:** [Agents that act, and their limits](../../site/subject.html?id=agents), [Does the AI work? Test sets and graders](../../site/subject.html?id=aieval), [Assistants over documents (RAG)](../../site/subject.html?id=rag)
**Biggest risk:** the posting's header asks for Mountain or Central time and the job names iOS code signing and SSO troubleshooting, which your CV lacks: settle the time question in the first call, and learn the signing and sign-in basics before any technical round.

## The 15-minute version (More important)

- The evidence is thin. No 2025 or 2026 report exists for any support role, in English or Mandarin. The newest support report is a 2023 Glassdoor snippet with one question; the rest date from about 2019 to 2021 (marked [2021 source] below). CircleCI's only published guide is for engineers, updated 2023 (marked [2023 source]) ([5] [15] [16] [17] [22]). Read every step below as a best guess.
- What decides it: the posting splits the job between building and testing AI support agents and solving the hard cases the agents cannot, and it names Kubernetes, Helm, self-hosted installs, iOS code signing and SSO (as of 2026-12-17; [1]). Expect questions on both halves [inferred from JD].
- Engineers in 2026, per a prep site's retelling of 6 reports: a 45-minute behavioral hiring manager screen, then either live coding with tests alongside two engineers or a 90-minute round building a small product with AI tools ([24]) [candidate reports only]. No source reports either for support, but the posting requires hands-on AI tool use, so be ready to build and check work with AI tools out loud, and ask what each round allows [inferred from JD].
- The one exercise to practice: older reports describe a practical exercise with a walkthrough of each step: a take-home and a live challenge for a customer engineer, a Docker troubleshooting take-home for a solutions engineer ([16] [17]) [candidate reports only] [2021 source]. Practice report 022's case: take one public CircleCI build failure, write the customer reply and the help article an AI agent would use, and list three test questions that check the agent's answer ([2]).
- The biggest gap: iOS code signing is missing from your CV, and SSO troubleshooting is thin ([2]). Honest answer: "I have not debugged iOS signing. I would start from the exact error, then check the certificate, the provisioning profile and the keychain on the build machine." That fits the principle Learn fast ([4]).
- For "why us": CircleCI's support already answers customers with Kapa-based AI agents in the docs, in the app, on the support form and through an MCP server (vendor page, as of 2026-12-21; [11]), and you built a multi-agent LangGraph chatbot that answers support requests at Volvo Cars ([2]).
- Ask early about time: the posting's header asks for Mountain or Central time (as of 2026-12-23; [1]), and the form asked whether you are located in, and willing to work in, the posted location ([30]). Ask whether the header means where you live or the hours you work. If the recruiter asks, give the same answer you gave on the form (see `private/status-cleanup-2026-12-23/pay-answers-by-employer.md`, which is not in git; [21]). Corrected on 2026-12-23 (review): this card no longer repeats the form answer, which a public repository must not hold.

## Interview steps, in order (More important)

Typical: about 4 to 6 steps after the application. For support, Glassdoor's Support Engineer page gave 7 days on average to hire (from 2 interviews), against 20 days for CircleCI overall, and a customer engineer applicant in January 2021 said three weeks ([15] [16]) [candidate reports only] [2021 source]. 2024 reviews for other roles give a recruiter intro of about 30 minutes and a hiring manager screen of about 60 minutes (an engineering manager, June 2024), then deep-dive interviews ([23]) [candidate reports only]. Process lengths in 2024 and 2025 reviews for other roles: 2 weeks (Toronto, December 2024), 3 weeks (June 2024), 5 weeks (Seattle, May 2025) and 6 weeks (a 2025 review), and one review gave about two months ([29]) [candidate reports only, read as search summaries]. Changed on 2026-12-23: this card said 1 to 3 weeks; allow up to 6. Corrected on 2026-12-23 (review): the longer times come from 2024 and 2025 reviews for other roles, not support; the only support figures are still 1 week (2019) and the 7-day average. No support source is newer than 2023, so the steps are pieced together from CircleCI's engineer guide and from support, customer engineer, solutions engineer and engineer reports.

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Recruiter screen | A call; for support its content is not described. An engineering manager (2024): about 30 minutes | Recruiter | Not reported; for this seat expect time zone, on-call and pay [inferred from JD] | [5] [2023 source]; [16] [2021 source]; [23] [candidate reports only] |
| 2 | Hiring manager screen | A call; length not reported for support. An engineering manager: about 60 minutes (2024); engineers: 45 minutes of behavioral questions (2026) | Hiring manager | Engineers: experience, communication, running your own code in production. Customer engineer: background and support experience | [5] [2023 source]; [16] [2021 source]; [23] [24] [candidate reports only] |
| 3 | Practical exercise | Customer engineer: a take-home, then a demo and a live challenge with the team lead. Solutions engineer: a Docker troubleshooting take-home with one week, then a walkthrough of each step. Engineers: pairing on CircleCI code in a language you choose, no whiteboard (2023); live coding with tests alongside two engineers, or a 90-minute build with AI tools (2026) | Team lead or engineers | How you troubleshoot, and how you explain each step | [5] [2023 source]; [16] [17] [2021 source]; [24] [candidate reports only] |
| 4 | Presentation or demo, possible | Weak evidence. Glassdoor's Support Engineer page bases its stage figures on 2 interviews: one-on-one 50%, presentation 50%, so one of two old support reports had a presentation. A solutions engineer ended with a pitch to a panel | A panel | Clear explanation to a group | [15] [22] [29] [17] [candidate reports only] [2021 source] |
| 5 | Team interviews | Engineers: a team screen with several members. Customer engineer: three final interviews with the team and sister teams | Team members and sister teams | Fit, and how you would adapt | [5] [2023 source]; [16] [candidate reports only] [2021 source] |
| 6 | Wrap-up | Engineers: a talk about growth, career path and team structure | Hiring manager or department director | Two-way fit | [5] [2023 source] |

- Changed on 2026-12-23: row 4 used to give the presentation as a common support stage. Two summaries of the same Glassdoor page now disagree, and both rest on one or two old reviews, so plan for it as possible, not expected ([15] [22]). Corrected on 2026-12-23 (review): a new summary of the page gives its stage figures from 2 interviews, one-on-one 50% and presentation 50% ([29]); the earlier "1 interview, a phone interview" reading could not be found again. The conclusion stands: possible, not expected.
- How decisions are made (engineers, November 2019): each interviewer rates you privately within 24 hours, then the group discusses ([27]) [2019 source]. Engineering managers (2020): an applicant review, a hiring manager phone screen, a product thinking and work breakdown talk, then a final round ([26]) [2020 source]. Corrected on 2026-12-23 (review): the card listed a pairing exercise here; the post's August 2020 update removed that collaborative exercise to shorten the process.
- Online test: not reported for any support role. A 2025 Senior Software Engineer had a first screen run by Karat with an easy LeetCode-style problem ([18]) [candidate reports only].
- AI in hiring: an AI tool may score applications for recruiters, but no one is rejected on an AI score alone. With advance notice an AI note-taker may join interviews; you may opt out at any stage and it does not affect you (as of 2026-12-17; [1]).

## What each round tests, and how to prepare (More important)

### Recruiter and hiring manager screens (More important)
- Reported, round not stated: describe your customer-facing support experience, and have you worked remotely before (about 2019 to 2021; one rated the difficulty 2 of 5) ([15]) [candidate reports only] [2021 source]; your experience with customers (2023) ([22]) [candidate reports only]. A CircleCI support engineer's blog mentions being asked where you see yourself in three years ([19]) [candidate reports only] [2023 source].
- Engineers (2026, prep site): the hiring manager screen is 45 minutes of behavioral questions ([24]) [candidate reports only].
- Likely [inferred from JD]: why support after engineering work; the Mountain or Central time header; on-call; the posted base of $68,000 to $92,250 ([1]). On pay, give the same number you gave on the form (see `private/status-cleanup-2026-12-23/pay-answers-by-employer.md`, which is not in git; [21]).
- Follow-up depth: not reported for any role, support or engineering (as of 2026-12-23; [22] [23] [24]).
- A strong answer: lead with the support chatbot and the 90% cut in support processing time at Volvo Cars, and say plainly that your resume has no support title (report 022's red-flag list; [2]).

### Practical exercise: a broken build or install (More important)
- What they probe: your troubleshooting method, step by step, and then your explanation of each step ([16] [17]) [candidate reports only] [2021 source]. The Docker take-home in these reports belonged to a solutions engineer, not support ([20]).
- Engineers (2026, prep site): practical coding tasks done live with two engineers, including tests, and fewer LeetCode-style problems than at many companies ([24]). An unsourced 2026 guide that claims algorithm rounds is not used ([28]). A 2025 software engineer's video interview was titled as being about technical challenges; its details are behind a sign-in ([25]) [candidate reports only].
- The engineer guide says CircleCI tests real skills and opposes whiteboard interviews ([5]) [2023 source]. So a puzzle round looks unlikely, and a script that reproduces a problem, with a test, looks likely [inferred from JD].
- Likely cases [inferred from JD]: a CircleCI server install on Kubernetes with Helm, read through a support bundle (for example pods in CrashLoopBackOff); an iOS build that fails at signing; an SSO or OAuth sign-in failure; a build that fails on DNS, a proxy or a certificate ([1] [2]).
- Follow-up depth: after the take-home, a solutions engineer walked the interviewers through each troubleshooting step, and a customer engineer gave a demo and did a live challenge with the team lead ([16] [17]) [candidate reports only] [2021 source]. How hard they pushed is not reported, for support or for engineers ([24]).
- A strong answer: say your plan, change one thing at a time, and walk the kubectl describe, logs and events path ([2]). Tie it to [Capacity] Platform capacity at Volvo Cars (Kubernetes clusters and Helm with logging and metrics).

### The AI agent half of the job (More important)
- No source reports an AI agent exercise for support, but the posting makes it half the job: write agent instructions, workflows and sources, test answers for accuracy and clarity, fix errors, and keep help articles current (as of 2026-12-17; [1]).
- Engineers (2026, prep site): one option for the technical round is 90 minutes building a small product with AI tools ([24]) [candidate reports only]. An AI-assisted exercise for this seat is plausible, but no source reports one [inferred from JD]. Ask which AI tools each round allows.
- Likely tasks [inferred from JD]: grade a set of agent answers and fix the source or instruction behind a wrong one; write a help article that an agent can use; decide when the agent should hand a ticket to a person.
- Context: in a February 2025 beta, an AI answer appeared on the ticket form in about 10 to 15 seconds; the customer could use it or go on, and the ticket then went to Customer Success and Support Engineering (as of 2025-02-21; [9]).
- Follow-up depth: not reported.
- A strong answer: [Agentic] Human-in-the-loop LLM agent at Proptimal (the model proposes edits, a calculation engine computes every number, and a person approves) and [Cost] Prompt caching at Proptimal (69% fewer uncached prompt tokens per agent turn), plus a small test set and the result that would stop a launch ([2]).

### Presentation and team interviews (Less important)
- Older reports describe a presentation or demo, now weak evidence for support (row 4), and team interviews about fit and how you would adapt ([5] [15] [17] [22]) [candidate reports only] [2021 source] [2023 source].
- Follow-up depth: not reported.
- Prepare a 10-minute walkthrough of one real debug that ends with the customer update and the help article [inferred from JD].
- The posting asks you to describe what the product can and cannot do, without overselling ([1]). When it is true, say "it cannot do that today" and offer what it can do.

## Values and the behavioral round (More important)

- Guiding principles on the careers page (as of 2026-12-23; [4]):
  - Understand the problem: write the problem down and start from shared clarity.
  - Think like the customer: everyone has a customer; do what is right for them.
  - Own the outcome: tie your work to business success, and back your thinking with data.
  - Learn fast: state a hypothesis, run an experiment, accept failure, scale what works.
  - Do our best work: diverse views, learning from feedback, team success over individual success.
- Style: CircleCI says it moved all applicants to a more structured, behavior-based process, built on kindness, real skills instead of whiteboards, respect for your time, and interviewers who listen more than they talk (updated 2023-08-10, written for engineers; [5]) [2023 source]. A 2025 Software Engineer in Toronto got situational behavioral questions ([18]) [candidate reports only].
- The support engineer's blog stresses empathy for users, debugging to the root cause and patient communication (2023-10-19; [19]) [2023 source].
- Stories to have ready:
  - [Efficiency] Support processing time at Volvo Cars: Think like the customer, with a number.
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: Understand the problem, and a root cause found in the data.
  - [Agentic] Human-in-the-loop LLM agent at Proptimal: AI that you test and take responsibility for.
  - [Community] Guiding the Aden/Hive open-source project: CI/CD practices and clear review feedback.
- A short, true "I have not done X; here is how I would find out" answer fits Learn fast ([4]).

## Company facts (Less important)

- (More important) What it sells: a CI/CD platform in cloud and self-hosted (server) editions. The posting claims more than 3 million jobs a day and names Hinge, Hugging Face and Samsung as customers; CircleCI was founded in 2011, is headquartered in San Francisco with a remote workforce, and is venture-backed (as of 2026-12-17; [1]). Its about page says it builds CI/CD tooling so strong engineers keep shipping good code. Leaders: Jim Rose, CEO, with a President and CFO, a CTO, a Chief Revenue Officer and an SVP of Business Development (as of 2026-12-22; [6]). Corrected on 2026-12-23 (review): executives below the CEO are named by title only, under the public repository rule.
- (More important) The team: Support Engineering is part of Customer Engineering and Success and works around the clock across North America, Asia Pacific and Europe. It builds AI agents that answer customers, and people take the problems that need deeper work (as of 2026-12-17; [1]). Kapa powers those agents; its vendor page claims 32,000+ questions answered, 28% faster support responses and 500+ support hours saved a month (as of 2026-12-21; [11]) [vendor claims].
- (More important) Chunk, CircleCI's AI agent for CI/CD upkeep, was announced on 2025-09-23: flaky tests first (in private beta it opened pull requests for 90% of the flaky tests it analyzed), with fixes for failed builds, config tuning, test management and faster builds named as its wider job ([7]). Corrected on 2026-12-23 (review): selective testing is not a Chunk step; the post calls it a feature already available. It is still in beta, free in beta apart from credits and model tokens, paid at general availability, and GitHub only. The default model option is "CircleCI (Powered by Anthropic)" with 400,000 tokens a day; customers can also bring their own Anthropic, OpenAI or Amazon Bedrock credentials (as of 2026-12-23; [8]).
- Chunk Sidecars and Microbuilds run checks inside an AI coding agent's loop before code is pushed; the address of a changelog the article links says preview for Performance and Scale plans (as of 2026-06-19; [10]).
- Other 2026 news: the 2026 State of Software Delivery report (February 2026; [12]) and a Smarter Testing release (November 2026; [13]), both found by report 022 and not re-opened.
- Layoffs and funding: no layoffs found for 2025 or 2026; earlier cuts were about 17% in December 2022 and about 100 jobs in January 2024 (read as search summaries; [14]). No 2025 or 2026 funding round found.
- Hiring: Greenhouse listed 17 CircleCI jobs, among them a Senior Support Engineer in Japan posted 2026-11-19 (as of 2026-12-23; [3]). The careers page has no hiring process, candidate advice or FAQ, and nothing on support hiring was found (as of 2026-12-23; [4]).

## Five questions to ask (More important)

1. Kapa answers in the docs, in the app, on the support form and through an MCP server. Which of those agents would I own first, and how do you decide that an agent's answer is correct? [the Kapa setup; [11]]
2. The February 2025 ticket-form beta passed unanswered tickets to Support Engineering. What share of tickets do the agents close now, and what kinds still need a person? [the beta; [9]]
3. Chunk is GitHub only and becomes paid at general availability. Are Chunk questions a growing part of the queue, and how does support learn a feature like Sidecars before customers see it? [Chunk; [8] [10]]
4. How much of the escalation work is CircleCI server installs, and what does a typical support bundle review look like? [the posting's self-hosted requirement; [1]]
5. The header asks for Mountain or Central time. Does that mean where I live or the hours I work, how do handoffs to Asia Pacific and Europe work, and how often does on-call come round? [the header and the on-call duty; [1]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Support engineer at a software company](../../site/prepare.html?job=support)

In order of importance:
- More important: [Agents that act, and their limits](../../site/subject.html?id=agents) `agents`: half the job is building and fixing support agents.
- More important: [Does the AI work? Test sets and graders](../../site/subject.html?id=aieval) `aieval`: testing agent answers for accuracy is a listed duty.
- More important: [Assistants over documents (RAG)](../../site/subject.html?id=rag) `rag`: agents answer from sources and help articles that you keep current, a named duty.
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: the posting requires hands-on use of AI tools at work, and a 2026 prep site reports a 90-minute round building with AI tools for engineers ([24]).
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method`: the old reports describe a walkthrough of each troubleshooting step.
- More important: [Log files and small scripts](../../site/subject.html?id=scripts) `scripts`: reading logs and writing scripts to reproduce problems are required.
- More important: [Inside Linux: signals, open files and tracing](../../site/subject.html?id=linux-inside) `linux-inside`: the posting requires the Linux command line; a build killed by a signal or stuck on open files is read with these tools [inferred from JD].
- More important: [Kubernetes: the four bad states](../../site/subject.html?id=k8s-bad) `k8s-bad`: kubectl and failing installs are named in the posting.
- More important: [Kubernetes: how it works](../../site/subject.html?id=k8s) `k8s`: Helm and self-hosted installs are required; Helm is covered here.
- More important: [Pipelines: build, test, release](../../site/subject.html?id=pipeline) `pipeline`: the product is CI/CD, and a build that turns red with no code change is a typical ticket.
- More important: [Sign-in: OAuth, OpenID Connect, SAML and tokens](../../site/subject.html?id=signin) `signin`: SSO and OAuth troubleshooting is named, and it is a gap.
- More important: [First reply, updates and handover](../../site/subject.html?id=reply) `reply`: incident updates and handoffs across time zones.
- More important: [Lead an incident](../../site/subject.html?id=incident) `incident`: incident updates and the on-call rotation are named.
- More important: [Docker](../../site/subject.html?id=docker) `docker`: named in the posting and in the old take-home.
- More important: [Git](../../site/subject.html?id=git) `git`: Git and code hosting sign-in are required.
- More important: [DNS](../../site/subject.html?id=dns) `dns`: networking basics are required and a gap; builds that fail on name lookups.
- More important: [TLS and certificates](../../site/subject.html?id=tls) `tls`: certificate problems are a nice to have, and security basics are required.
- More important: [Security and identity](../../site/subject.html?id=ind-sec) `ind-sec`: the posting names vulnerability (CVE) triage as a nice to have and security basics as required; this subject explains the CVE and KEV lists and which flaws to fix first.
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: the posting names iOS code signing, support bundles and identity providers, which are gaps for you.
- Less important: [Why this job, and why them?](../../site/subject.html?id=why) `why`: "why support" after engineering work.
- Less important: [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit`: a gap is that your CV has no support title, and the posted band is below your usual target (report 022).
- Less important: [B2B SaaS: seats, usage and outcome prices](../../site/subject.html?id=ind-saas) `ind-saas`: it uses CircleCI's price in credits a minute as its example of usage pricing; the posting names no pricing, and there are no reports either way.
- Less important: [AI tools, proctoring and disclosure in tests](../../site/subject.html?id=oa-ai) `oa-ai`: the AI-tools round is reported for engineers only ([24]); no reports either way for support, so ask for each round's AI rule in writing.
- Less important: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`: no support reports either way; the posting names no algorithms; a 2025 Senior Software Engineer screen had an easy one ([18]), and a 2026 prep site says CircleCI asks fewer of them than many companies ([24]).
- Less important: [CoderPad, Karat, Codility and TestGorilla](../../site/subject.html?id=oa-code-other) `oa-code-other`: a 2025 Senior Software Engineer's first screen ran on Karat ([18]); no reports either way for support. Added on 2026-12-23 (review).

Missing from the site (checked again on 2026-12-23 against site/data, including the 22 subjects and the 9 industry subjects added that day):
- Supporting a customer's self-hosted install: what a support bundle collects, and how to read it for a CircleCI server install that fails on Kubernetes: no subject; no match for support bundle. `boot` has one case on a self-managed GitLab server, but on one Linux server, not Kubernetes, and `k8s` covers running a cluster, not a vendor's self-hosted install.
- iOS builds and code signing: certificates, provisioning profiles, keychains on a CI machine and Fastlane match: no subject; no match for code signing, provisioning profile or Fastlane (`mobile` covers push messages, not signing).
- CircleCI's own concepts: config.yml, orbs, executors (Docker, machine, macOS, Windows, Arm), contexts, workflows and self-hosted runners: no match for orb, and runners appear only for GitLab CI. CircleCI appears only in the online test guide, a career-move topic and `ind-saas`, which gives its price in credits a minute (`pipeline` teaches GitHub Actions and Jenkins, and its terms cover GitLab CI).
- CVE triage, a nice to have in the posting, narrowed on 2026-12-23: `ind-sec` now explains what a CVE (a public vulnerability record) and the KEV list are, and which flaws to fix first. Still missing: deciding whether a customer's build image is affected by a CVE. No subject teaches that; `docker` covers what an image scan finds and what a clean scan does not prove, but not how to match a CVE to a customer's image.

## Gaps and how to answer them (Less important)

- iOS testing and code signing (high, missing; [2]): "I have not done iOS code signing. I know the parts: a signing certificate, a provisioning profile and the keychain on the build machine. I would read the exact error and CircleCI's macOS executor docs first."
- SSO, OAuth and identity providers (high, partial; [2]): "My OAuth work was loading JSON from OAuth REST APIs into Azure at Stampin' Up!. I have not troubleshot SAML or an identity provider. I would compare a working sign-in and a failing one step by step."
- Self-hosted installs and support bundles (high, partial; [2]): "I ran Kubernetes clusters and Helm-deployed microservices with logging and metrics at Volvo Cars, but on our own systems, not a customer's install."
- Networking and security basics (high, partial; [2]): "Networking is not on my CV. The security half is my CrowdStrike work: a threat classifier and a database of normalized CVE data." Then show the DNS, TLS and proxy checks you know.
- Mountain or Central time (high, partial; [2]): the header asks for Mountain or Central time. If asked where you are or which hours you can work, give the same answer you gave on the form (see `private/status-cleanup-2026-12-23/pay-answers-by-employer.md`, which is not in git; [21]), and confirm in the first call that it works. Corrected on 2026-12-23 (review): the form answer is no longer written here.
- Handoffs across time zones (high, partial; [2]): use one true example only; your CV does not state one.
- No support title and no on-call on the CV ([2]): "My support work was building the tools: a support chatbot, and a classifier that cut support processing time 90%."

## Sources (Can skip)

1. CircleCI, "Support Engineer" posting (requisition P000590), Greenhouse, https://job-boards.greenhouse.io/circleci/jobs/8950379002, first published 2026-12-07 (per the Greenhouse API, [3]); saved copy ../jds/022-2026-12-17_circleci_support-engineer.md (2026-12-17), read 2026-12-23. employer page
2. Evaluation report 022, ../reports/022-circleci-2026-12-17.md, 2026-12-17, read 2026-12-23. local file
3. Greenhouse job board API, CircleCI, https://boards-api.greenhouse.io/v1/boards/circleci/jobs and https://boards-api.greenhouse.io/v1/boards/circleci/jobs/8950379002, read 2026-12-23. employer page
4. CircleCI, careers page, https://circleci.com/careers/, read in full 2026-12-23 (twice; the second read found no hiring process, candidate advice or FAQ). employer page
5. CircleCI blog, "How we interview engineers at CircleCI", https://circleci.com/blog/how-we-interview-engineers-at-circleci/, last updated 2023-08-10, read 2026-12-23. employer page
6. CircleCI, about page, https://circleci.com/about.md, page updated 2026-12-22, read 2026-12-23. employer page
7. CircleCI blog, "Introducing Chunk", https://circleci.com/blog/introducing-chunk, 2025-09-23, read 2026-12-23. employer page
8. CircleCI docs, "Chunk setup and overview", https://circleci.com/docs/guides/toolkit/chunk-setup-and-overview/, read 2026-12-23. employer page
9. CircleCI community forum, "Beta test for automated ticket responses using Kapa", https://discuss.circleci.com/t/beta-test-for-automated-ticket-responses-using-kapa/52718, 2025-02-21, read 2026-12-23. employer page
10. InfoQ, "CircleCI Chunk Sidecars", https://www.infoq.com/news/2026/06/circleci-chunk-sidecars/, 2026-06-19, read 2026-12-23. news
11. Kapa.ai, customer page for CircleCI, https://www.kapa.ai/customer-examples/circleci, 2026-12-21, read 2026-12-23. news and other (vendor claims)
12. PR Newswire, "CircleCI publishes 2026 State of Software Delivery", https://www.prnewswire.com/news-releases/circleci-publishes-2026-state-of-software-delivery-302691131.html, February 2026, found by report 022 on 2026-12-17, not re-opened. news
13. IT Brief, "CircleCI adds Smarter Testing to cut AI coding costs", https://itbrief.com.au/story/circleci-adds-smarter-testing-to-cut-ai-coding-costs, November 2026, found by report 022 on 2026-12-17, not re-opened. news
14. CircleCI layoff history, search summaries: Blind thread https://www.teamblind.com/post/circleci-lays-off-17-staff-hzbzc1k4 (December 2022); layoff tracker https://6figr.com/layoffs/circleci (January 2024); Glassdoor employee reviews https://www.glassdoor.com/Reviews/CircleCI-layoff-Reviews-EI_IE919755.0,8_KH9,15.htm (one review April 2026); read 2026-12-23. news and other
15. Glassdoor, "CircleCI Support Engineer Interview Questions", https://static.glassdoor.co.uk/Interview/CircleCI-Support-Engineer-Interview-Questions-EI_IE919755.0,8_KO9,25.htm, reviews about 2019 to 2021, read as a search summary 2026-12-23. candidate report
16. Glassdoor, "CircleCI DevOps Customer Engineer Interview Questions", https://www.glassdoor.co.nz/Interview/CircleCI-DevOps-Customer-Engineer-Interview-Questions-EI_IE919755.0,8_KO9,33.htm, late 2020 and January 2021, read as a search summary 2026-12-23. candidate report
17. Glassdoor, "CircleCI Solutions Engineer Interview Questions", https://www.glassdoor.com/Interview/CircleCI-Solutions-Engineer-Interview-Questions-EI_IE919755.0,8_KO9,27.htm, about 2019 to late 2021, read as a search summary 2026-12-23. candidate report
18. Glassdoor, CircleCI interview reviews for other roles in 2025 (Senior Software Engineer, Software Engineer, Product Manager, Senior Product Manager), one search summary read 2026-12-23; addresses returned: https://www.glassdoor.co.uk/Interview/CircleCI-Interview-E919755-RVW97473184.htm, https://www.glassdoor.co.nz/Interview/CircleCI-Interview-E919755-RVW99095802.htm, https://www.glassdoor.co.in/Interview/CircleCI-Interview-E919755-RVW100051317.htm and https://www.glassdoor.co.nz/Interview/CircleCI-Interview-E919755-RVW96834683.htm (the summary did not say which address is which role). candidate report
19. A CircleCI support engineer's own blog post, "Reflections from software engineering to technical support", 2023-10-19, linked in ../../research/29-support-interview-experiences-2026-12-22.md, read in full 2026-12-23. candidate report
20. Local research: ../../research/29-support-interview-experiences-2026-12-22.md and ../../research_notes/Support infra prep verification/web-api.md, 2026-12-22 to 2026-12-23, read 2026-12-23. local file
21. Tracker, ../data/applications.md, row 22 (Notes column), read 2026-12-23. local file
22. Glassdoor, "CircleCI Support Engineer Interview Questions" (Dutch mirror of [15]), https://clear.glassdoor.nl/Interview/CircleCI-Support-Engineer-Interview-Questions-EI_IE919755.0,8_KO9,25.htm, reviews from 2019, 2021 and 2023 per this summary, whose stage figure rests on 1 interview and names a phone interview; read as a search summary 2026-12-23. candidate report
23. Glassdoor, CircleCI reviews for other roles from 2024, seen through two search summaries read 2026-12-23; addresses returned include https://www.glassdoor.com/Interview/CircleCI-Interview-E919755-RVW67570575.htm, https://www.glassdoor.com/Interview/CircleCI-Interview-E919755-RVW68211193.htm, https://www.glassdoor.co.uk/Interview/CircleCI-Interview-E919755-RVW64589218.htm and https://www.glassdoor.co.uk/Interview/CircleCI-Software-Engineer-Interview-Questions-EI_IE919755.0,8_KO9,26.htm (the summaries did not say which address holds which item or how many reviews there are). candidate report
24. TechPrep, "CircleCI's Interview Process" (2026), https://www.techprep.app/blog/circleci-interview-process, based on 6 candidate reports per the summary (their dates and roles are not known); the page refused automated reads, so read as a search summary 2026-12-23. news and other (prep site)
25. 1point3acres, CircleCI interview list, https://www.1point3acres.com/interview/company/circleci: 2 software engineer posts, an onsite (April to June 2022, posted 2022-04-26) and a video interview about technical challenges (April to June 2025, posted 2025-07-02); listing read 2026-12-23, details behind a sign-in. candidate report (Mandarin site)
26. CircleCI blog, "What we've learned about hiring engineering managers", https://circleci.com/blog/what-we-ve-learned-about-hiring-engineering-managers/, updated 2020-08-01, read as a search summary 2026-12-23 and read in full in the review the same day. employer page
27. Increment, "Ask an expert: How do you interview an engineer?", https://increment.com/teams/ask-an-expert-how-do-you-interview-an-engineer/, November 2019 (Issue 11), with CircleCI's director of engineering, read as a search summary 2026-12-23 and read in full in the review the same day. news and other
28. techinterview.org, "CircleCI Interview Guide", https://www.techinterview.org/companies/circleci-interview-guide/?format=md, updated 2026-07-12, read in full 2026-12-23. Not used: it cites no candidate report or employer page, and its algorithm rounds conflict with CircleCI's own guide ([5]) and with [24]. news and other (prep site)
29. Glassdoor, CircleCI interview reviews for other roles with process lengths (2018 to 2025), seen through three search summaries in the review on 2026-12-23; addresses returned include https://www.glassdoor.com/Interview/CircleCI-Interview-E919755-RVW40057247.htm, https://www.glassdoor.co.uk/Interview/CircleCI-Interview-E919755-RVW97473184.htm, https://www.glassdoor.sg/Interview/CircleCI-Interview-E919755-RVW34274362.htm, https://www.glassdoor.com.au/Interview/CircleCI-Senior-Software-Developer-Interview-Questions-EI_IE919755.0,8_KO9,34.htm and https://www.glassdoor.co.nz/Interview/CircleCI-Interview-E919755-RVW96834683.htm (the summaries did not always say which address holds which length). The same searches gave the Support Engineer page's stage figures (2 interviews: one-on-one 50%, presentation 50%) and a support review dated 2023-03-19. Read as search summaries, 2026-12-23. candidate report
30. Application draft, ../application-drafts/022-circleci-2026-12-17.md, question 12 (the location question; its answer is not repeated here), read 2026-12-23 (review). local file

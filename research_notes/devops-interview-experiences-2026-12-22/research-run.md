# The research run, 2026-12-22

The output of the run behind [note 30](../../research/30-devops-interview-experiences-2026-12-22.md), step 1. 107 agents searched from five directions, opened 25 pages and took 123 statements from them. The 25 most important ones went to three agents each, who tried to prove them wrong. 20 held and 5 fell. The 20 are merged into 12 findings here.

**The question, in short:** what do candidates and interviewers report about interviews for support, cloud support, DevOps, platform and SRE jobs from 2024 to December 2026? Which topics, formats and follow-up questions come back, why are people turned down, and how did those with an offer prepare?

## What held

### 1. Confidence: high

[Employer pages, 3 employers] GitLab, PostHog and Fly.io all test support candidates with a practical, job-like technical task plus written or spoken explanation. None of the stages they describe is an algorithm-style coding test, and PostHog says its technical interview has no live coding.

- **Evidence:** GitLab sets a written take-home, then a 90-minute live session of break-fix and customer scenarios. PostHog has candidates talk through realistic support scenarios, then pays for a full day of support tickets and technical work. Fly.io starts with a take-home that combines a small coding and deployment task with written explanation; its later steps are not public. The pattern covers three software vendors only. It says nothing about cloud providers, banks, telecoms or government contractors, and it shows the process employers intend, not what candidates experienced.
- **Vote:** 3-0 on six of the seven merged claims, 2-0 on the other (input claims 0, 1, 4, 5, 6, 7 and 9)
- https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/hiring/interviewing/customer-support-interviewing.md
- https://posthog.com/handbook/people/hiring-process/support-hiring
- https://github.com/fly-hiring/support-engineer-challenge
- https://github.com/fly-hiring/support-engineer-work-sample

### 2. Confidence: high

[Employer page] GitLab's Support Engineer process runs in this order: a written take-home (6 calendar days), a recruiter call of 30 to 40 minutes that may include a few technical questions, a 90-minute hands-on technical interview, a 60-minute behavioral panel, and a 60-minute interview with a Senior Manager or Director of Support. Three reference checks come before an offer. In the technical interview, candidates connect to a server over SSH and work through live break-fix, bug-fix and customer scenarios, so they need a Bash-style terminal and an SSH key pair ready.

- **Evidence:** The stage text dates from July 2022 but was still live on 22 December 2026, and GitLab's page for support hiring managers, last edited in February 2026, gives the same order. GitLab's own pages disagree on two details: the recruiter call (40 or 30 minutes) and the panel (two support managers, or one support manager plus a teammate). Its job description adds that the behavioral panel is canceled if the technical interview is not passed (read while writing this summary, not voted on). Glassdoor refused direct reading. Its search-result text for June and December 2025 also mentions debugging a failed GitLab server, but that is too thin to count as a candidate report.
- **Vote:** 3-0 on both merged claims (input claims 0 and 1)
- https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/hiring/interviewing/customer-support-interviewing.md
- https://handbook.gitlab.com/handbook/support/managers/hiring
- https://handbook.gitlab.com/job-description-library/engineering/support-engineer/

### 3. Confidence: high

[Employer page, published November 2026] PostHog's Technical Support Engineer process has four stages: a culture interview, a technical interview of about 45 minutes spent talking through realistic support scenarios, a 30-minute motivation interview with an executive, and a full day of job-like work paid at 1,000 USD. The paid day mixes support tickets, technical work and questions about how support is run, and deliberately holds more than one day allows. Candidates are asked to open at least one pull request, even if it only fixes documentation.

- **Evidence:** This is the most recent process found: the page was added on 11 November 2026 and last edited on 18 December 2026, and PostHog's general page on interview stages agrees on the four stages and the pay. The support page also tells candidates to think out loud, share progress and blockers early, choose their own priorities, and stop after 8 to 10 hours; asking questions is not penalized (read while writing this summary, not voted on). The page names no country, PostHog's job board showed no support role on 22 December 2026, and no candidate report was found to compare with it.
- **Vote:** 3-0 on both merged claims (input claims 6 and 7)
- https://posthog.com/handbook/people/hiring-process/support-hiring
- https://posthog.com/handbook/people/hiring-process/interview-stages

### 4. Confidence: medium

[Employer page; older version from 2022-2023, newer version last edited March 2025] Fly.io's support hiring starts with a take-home. The older version combined a small coding and deployment task with three written customer-support pieces; the newer one has a technical task and a short written explanation. In both, the company says it looks for clear reasoning, skill at finding answers, writing that developers understand and just enough technical skill, and tells candidates not to spend time on repeated edits, app appearance or tests.

- **Evidence:** The older text predates 2024, and its repository was archived in February 2025. The newer page calls the task the first part of hiring, so customer writing may still come later; those steps are not public. For someone who already knows the programming language, the company estimates about two to two and a half hours for the newer task. It treats the submission as final, so 'does not need to be perfect' does not mean a low bar. No support opening was visible on 22 December 2026.
- **Vote:** 3-0 and 2-0 on the two merged claims (input claims 4 and 5)
- https://github.com/fly-hiring/support-engineer-challenge
- https://github.com/fly-hiring/support-engineer-work-sample

### 5. Confidence: high

[Employer pages, 3 employers] The three support employers describe similar strengths: working through an unfamiliar problem, finding answers or knowing when to ask for help, and explaining things clearly. GitLab also stresses Linux administration, Git, CI/CD, PostgreSQL or scripting, and DevOps methods; PostHog stresses working across code, SQL, APIs and systems. GitLab encourages people who lack some of its list to apply, and PostHog says attitude and aptitude matter more than previous job title.

- **Evidence:** GitLab names resourcefulness as the trait its successful support engineers share. PostHog wants people who can investigate something they have never seen, check that the fix works and explain it in plain words. Fly.io lists reasoning, search skill and writing that developers understand. GitLab's list is advice for the application, not an interview syllabus. It does not name Docker, Kubernetes, Terraform or specific cloud services, but a checker found that all 5 GitLab support postings open on 22 December 2026 mention Kubernetes, so the gap does not mean it is unimportant. PostHog still expects a technical background that transfers. These are stated criteria: no confirmed source shows why a real support candidate passed or was rejected.
- **Vote:** 3-0 on two of the four merged claims, 2-0 on the other two (input claims 2, 3, 5 and 9)
- https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/hiring/interviewing/customer-support-interviewing.md
- https://posthog.com/handbook/people/hiring-process/support-hiring
- https://github.com/fly-hiring/support-engineer-challenge
- https://github.com/fly-hiring/support-engineer-work-sample

### 6. Confidence: medium

[Employer pages, 2 employers] At GitLab and PostHog, behavior and motivation get as many stages as technical skill: two each. GitLab has a 60-minute behavioral panel and a 60-minute interview with a Senior Manager or Director of Support; PostHog has a culture interview and a 30-minute motivation interview with an executive.

- **Evidence:** GitLab's page says its last interview is similar to the panel, with more behavioral questions, and suggests preparing with the STAR method (situation, task, action, result). That detail was read on the page while writing this summary and was not voted on. The number of stages does not show how much these rounds count in the decision. No confirmed source covers which behavioral themes come back, or which Leadership Principles come up in AWS support interviews.
- **Vote:** 3-0 on both merged claims (input claims 0 and 6); the content of GitLab's last interview was not voted on
- https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/hiring/interviewing/customer-support-interviewing.md
- https://posthog.com/handbook/people/hiring-process/support-hiring

### 7. Confidence: medium

[Employer pages, 2 employers] The only confirmed preparation advice comes from employers, not candidates: have your tools set up and practiced beforehand. GitLab candidates need a Bash-style terminal and an SSH key pair for the live session. For its paid work day, PostHog advises setting up a local development environment and being comfortable forking a repository and opening a pull request on GitHub.

- **Evidence:** Both pages also recommend trying the product before the technical interview, and GitLab lists basic Linux, SSH, PostgreSQL and Git to practice (read on the pages, not voted on). No confirmed source says how long successful candidates prepared, what helped them, or what was a waste of time.
- **Vote:** 3-0 on both merged claims (input claims 1 and 7); the advice to try the product first was not voted on
- https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/hiring/interviewing/customer-support-interviewing.md
- https://posthog.com/handbook/people/hiring-process/support-hiring

### 8. Confidence: high

[Employer pages, 3 employers] Rules on AI tools differ by employer and by interview stage. Datadog (policy updated 13 May 2026) tells candidates not to use AI in any live interview unless told in advance that the interview tests AI skills, and says misuse or undisclosed use may lead to disqualification. It also runs separate AI-assisted coding interviews for some engineering roles, where candidates may be expected to use AI and should be ready to explain how. PostHog allows AI on its paid work day but judges how well it is used and where the candidate chooses not to use it. GitLab's support page allows Google in the live technical interview and does not mention AI.

- **Evidence:** GitLab also has a company-wide page on AI in interviews (read by a checker and again for this summary, not voted on). It welcomes AI research on take-homes if it is cited and the answers are in the candidate's own words, and open AI use in technical assessments if the candidate can explain it. It asks people not to read from AI-written answers in interviews, and to disclose any use. It does not name support roles or say which rule covers the live support session. A checker found that all 392 Datadog postings open on 22 December 2026, including support and SRE ones, link to Datadog's policy, but nothing shows that support or SRE candidates get the AI-assisted round. PostHog's rule covers only the work day, and silence about other rounds is not permission, so ask the recruiter before each round.
- **Vote:** 3-0 on four of the five merged claims, 2-0 on the other (input claims 2, 8, 12, 13 and 14)
- https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/
- https://posthog.com/handbook/people/hiring-process/support-hiring
- https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/hiring/interviewing/customer-support-interviewing.md
- https://about.gitlab.com/jobs/ai-interview-process/

### 9. Confidence: medium

[SRE interviewers and managers at 3 companies, 2026] Three companies report changing their SRE technical round. Cisco ThousandEyes turned to take-home challenges in 2025 after AI-assisted cheating broke its coding rounds. A Principal SRE at Fabric now gives candidates AI-written Terraform with known faults, asks whether it is ready for production, and expects them to find and fix integration gaps, security holes and outdated patterns. Honeycomb's SRE team removed coding exercises and uses a pull request review as its technical screen.

- **Evidence:** The reasons differ. The ThousandEyes manager says AI now solves SRE coding tasks in seconds, that remote interviews make cheating easier and harder to detect, and that system design interviews are heading the same way; this is opinion, with no figures. The Fabric interviewer says AI cut his earlier one-hour task to five minutes. Honeycomb's manager does not blame AI: he calls standard SRE interviews too focused on skills, and says a review shows whether someone reads between the lines, works well with people, helps others and acts with integrity. (The Fabric time figure and Honeycomb's remark about skills were read on the pages for this summary, not voted on.) Limits: three companies are not a trend, none gives pass rates, ThousandEyes does not say live coding is gone completely, and the Fabric page gives no job level, country, round length or AI rule for candidates.
- **Vote:** 3-0 on all four merged claims (input claims 10, 11, 15 and 19)
- https://www.usenix.org/conference/srecon26americas/presentation/hatch
- https://rootly.com/humans (the episode "Getting hired as an SRE is changing", August 18, 2026; the link is the series page, because the episode's address names the guest)
- https://deepengineering.net/p/sre-hiring-interviews-measure-depreciating-skills

### 10. Confidence: medium

[Hiring manager quoted in a trade newsletter, July 2026] Honeycomb's SRE manager says the biggest factor in whether an SRE hire works out is what the person does with an unclear problem: avoid it, hand it on, ask for help, own it, or find out why it was unclear. He is describing results after hiring, not reasons candidates were rejected in interviews.

- **Evidence:** This is one manager's opinion, based on about two and a half years of managing one team. A checker confirmed his role on Honeycomb's own blog. In the same article he says that hires who did not work out usually had a mismatch between their true motivation and what the team needed. PostHog's support page asks for something similar: knowing when to keep digging and when to ask for help.
- **Vote:** 3-0 (input claim 16)
- https://deepengineering.net/p/sre-hiring-interviews-measure-depreciating-skills

### 11. Confidence: low

[Staffing-agency recruiter blog, second-hand, US, mostly Boston and the Northeast, 2026] One recruiter reports three gaps that get DevOps candidates cut: thin knowledge of the employer's main cloud once questions reach IAM, network design or service details; no production Kubernetes experience, with Kubernetes now expected in most mid-level roles; and monitoring answers that list tools without saying what to measure and why. Mentioning Azure did not make up for thin AWS knowledge. The page says mature teams want to hear about service level objectives (SLOs), error budgets and real incident ownership.

- **Evidence:** Both merged claims passed only 2-1 and come from one page, so count this as one report. The author says it is based on debrief calls after interviews but gives no employer names and no number of candidates, and the firm earns a fee from hiring. The page itself says SRE roles weigh SLOs and error budgets more heavily than DevOps roles. A checker found similar advice about tool lists from a preparation company and another staffing agency, also not first-hand. Two other claims from this page, about live troubleshooting rounds, failed checking and are left out. Nothing here is about support roles.
- **Vote:** 2-1 on both merged claims (input claims 17 and 18)
- https://www.kore1.com/devops-engineer-interview-questions/

### 12. Confidence: low

[Our count across the 8 confirmed sources, not a survey] Explaining clearly, working through an unfamiliar or broken system, and finding answers or asking for help each appear at all 3 support employers. Git or pull requests appear in 3 sources. SQL or PostgreSQL, Terraform, reviewing someone else's code or change, separate behavior or motivation rounds, and taking ownership of unclear problems or incidents appear in 2 each. Linux, CI/CD, Kubernetes, AWS depth, and monitoring with SLOs rest on 1 source each.

- **Evidence:** The 8 sources are the hiring pages of GitLab, PostHog, Fly.io and Datadog, interviewer accounts from Cisco ThousandEyes, Honeycomb and Fabric, and one recruiter blog. One of the two Terraform mentions is only in passing. The count is rated low because so few sources, none of them a candidate report, cannot show how often a topic is asked. Nothing confirmed covers general networking, DNS, HTTP, TLS, Docker, Helm, CloudFormation, load balancers, Lambda, ECS, S3, Python or cost, and there is very little on how deep follow-up questions go. That is a gap in what could be checked, not a sign that interviews skip these topics.
- **Vote:** Not voted on: counted by hand from the 20 confirmed claims
- https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/hiring/interviewing/customer-support-interviewing.md
- https://posthog.com/handbook/people/hiring-process/support-hiring
- https://github.com/fly-hiring/support-engineer-challenge
- https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/
- https://www.usenix.org/conference/srecon26americas/presentation/hatch
- https://deepengineering.net/p/sre-hiring-interviews-measure-depreciating-skills
- https://rootly.com/humans (the episode "Getting hired as an SRE is changing")
- https://www.kore1.com/devops-engineer-interview-questions/

## What fell

- (for and against: 1-2) Fly.io support engineer (employer page, text from 2022-2023): the written part asks for an email reply to a paying customer, a public forum reply, and a separate write-up of how the candidate would investigate the email problem. The two topics are a deployment that fails its health checks, and 503 errors from an app that runs in two regions but works locally. [Source](https://github.com/fly-hiring/support-engineer-challenge)
- (for and against: 0-3) Amazon's rule on AI in interviews is known only from internal guidelines that Business Insider reported in February 2025: candidates may not use gen AI tools during an interview unless explicitly permitted, and breaking the rule may lead to disqualification. Amazon's own hiring page showed no such rule when the tracker checked it on December 11, 2026. (Source type: preparation company summarizing press reports. The page treats this as Amazon's general policy and never mentions AWS or support roles.) [Source](https://prept.fyi/honest/employer-ai-interview-policies)
- (for and against: 0-3) All 11 employers in the tracker bar outside AI help in live interviews. Google, IBM, BCG, Accenture and McKinsey allow no exception; Anthropic, Deloitte, Microsoft, JPMorgan and Amazon (as reported) allow only what the employer permits; Meta allows only its own built-in assistant. (Source type: preparation company summarizing employer pages for 10 employers and press reports for Amazon. Rows were checked December 9 to 11, 2026, except McKinsey, last checked October 22, 2026. No support or infrastructure vendors such as GitLab, GitHub, Datadog or Cloudflare are covered.) [Source](https://prept.fyi/honest/employer-ai-interview-policies)
- (for and against: 0-3) Live troubleshooting is now a normal round for senior DevOps hires. A KORE1 recruiter estimates that about three of every four senior DevOps interview loops worked over the past 18 months included one, and calls it standard at mid-market and enterprise companies. The candidate shares a screen, gets SSH access to a broken environment (usually a stuck pipeline, a failing deployment, or a service that is up but misbehaving) and talks through the fix. [Source type: staffing-agency recruiter blog, second-hand from hiring-manager debrief calls; US, mostly Boston and the Northeast. The figure is a personal estimate with no count behind it. KORE1 earns fees from hiring and says so. One citation on the page does not check out: the 2024 Stack Overflow survey pages checked never mention Jenkins or GitHub Actions. Style suggests possible AI help, which is an inference, not confirmed. Several KORE1 guides use the same debrief framing, so count them as one report. The page says nothing about AI tools in interviews.] [Source](https://www.kore1.com/devops-engineer-interview-questions/)
- (for and against: 0-3) In the live troubleshooting round, the main reported reason for failing is going quiet, not being unable to fix the fault. Interviewers reportedly do not mind whether the fix takes 10 or 25 minutes, but they want the candidate to explain the reasoning at each step. [Source type: staffing-agency recruiter blog, second-hand from hiring-manager debriefs, US, 2026] [Source](https://www.kore1.com/devops-engineer-interview-questions/)

## Limits, in the words of the run

WHAT IS MISSING. No first-hand candidate report passed checking, so nothing here shows what candidates say in their own words about topics, difficulty, rejection or preparation. There is no confirmed evidence on AWS, Google Cloud or Azure support interviews, on Leadership Principles, on Northern Virginia employers such as banks, telecoms and government contractors, or on 14 of the 16 software vendors named in the question (only GitLab and Datadog appear, and Datadog only for its AI rules). Glassdoor, LinkedIn and Medium refused automated reading, and the web search budget ran out during checking. This is a gap in what could be read, not a sign that these subjects do not matter.

HOW STRONG THE SOURCES ARE. 13 of the 20 claims come from employers' own pages, which describe the intended process, not what happens in practice. GitLab's process text dates from July 2022, and Fly.io's older exercise from 2022-2023. The interviewer accounts are one person at each of three companies, and two of them were published by businesses with something to sell. The recruiter blog is second-hand and earns fees from hiring; one note suspected AI help in its writing, which was not confirmed.

LEFT OUT BECAUSE THEY FAILED CHECKING. How common live troubleshooting rounds are for senior DevOps hires and why people fail them (recruiter blog); the AI interview rules of Amazon and other large employers (a preparation site); and the exact topics of Fly.io's older written exercise. Treat all of these as unconfirmed.

NOT VOTED ON. A few details were read directly on the source pages, by a checker or while writing this summary, and did not go through the vote. The main ones are marked in the evidence. The pages behind all 8 sources were opened again on 22 December 2026 and still contain the wording behind the claims.

DATES. AI rules change quickly, so check the employer's current page and ask the recruiter before each interview.

## Pages opened

| Page | Kind | Direction |
|---|---|---|
| https://www.glassdoor.ca/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29.htm | forum | AWS cloud support: first-hand candidate reports |
| https://www.glassdoor.com/Interview/Amazon-Web-Services-Cloud-Support-Engineer-Interview-Questions-EI_IE7470741.0,19_KO20,42.htm | forum | AWS cloud support: first-hand candidate reports |
| https://www.1point3acres.com/bbs/thread-1041152-1-1.html | forum | AWS cloud support: first-hand candidate reports |
| https://interview.tw/c/QOLX/positions/Cloud%20Support%20Engineer | forum | AWS cloud support: first-hand candidate reports |
| https://www.glassdoor.com/Interview/Datadog-Technical-Support-Engineer-Interview-Questions-EI_IE762009.0,7_KO8,34.htm | forum | Support engineer roles at software vendors and other clouds |
| https://www.glassdoor.ie/Interview/GitLab-Support-Engineer-Interview-Questions-EI_IE1296544.0,6_KO7,23.htm | forum | Support engineer roles at software vendors and other clouds |
| https://gitlab.com/gitlab-com/content-sites/handbook/-/raw/main/content/handbook/hiring/interviewing/customer-support-interviewing.md | primary | Support engineer roles at software vendors and other clouds |
| https://www.glassdoor.com/Interview/PagerDuty-US-Interview-Questions-EI_IE704466.0,9_IL.10,12_IN1_IP2.htm | forum | Support engineer roles at software vendors and other clouds |
| https://www.glassdoor.com/Interview/Google-Technical-Solutions-Engineer-Interview-Questions-EI_IE9079.0,6_KO7,35.htm | forum | Support engineer roles at software vendors and other clouds |
| https://github.com/fly-hiring/support-engineer-challenge | primary | Support engineer roles at software vendors and other clouds |
| https://www.teamblind.com/post/apple-sre-interview-experience-offer-uwt0l2vp | forum | DevOps, SRE and platform: first-hand candidate reports |
| https://www.jointaro.com/interviews/companies/glean/experiences/senior-sredevops-engineer-united-states-may-1-2025-no-offer-negative-c39c3cc4/ | forum | DevOps, SRE and platform: first-hand candidate reports |
| https://www.glassdoor.com/Interview/Capital-One-Senior-DevOps-Engineer-Interview-Questions-EI_IE3736.0,11_KO12,34.htm | forum | DevOps, SRE and platform: first-hand candidate reports |
| https://news.ycombinator.com/item?id=44985254 | forum | DevOps, SRE and platform: first-hand candidate reports |
| https://news.ycombinator.com/item?id=42821103 | forum | DevOps, SRE and platform: first-hand candidate reports |
| https://posthog.com/handbook/people/hiring-process/support-hiring | primary | Interviewer and hiring manager view: why candidates fail |
| https://www.kore1.com/devops-engineer-interview-questions/ | blog | Interviewer and hiring manager view: why candidates fail |
| https://deepengineering.net/p/sre-hiring-interviews-measure-depreciating-skills | secondary | Interviewer and hiring manager view: why candidates fail |
| https://news.ycombinator.com/item?id=43860024 | forum | Interviewer and hiring manager view: why candidates fail |
| https://www.usenix.org/conference/srecon26americas/presentation/hatch | primary | What changed in 2025 and 2026 |
| https://rootly.com/humans (the episode "Getting hired as an SRE is changing") | blog | What changed in 2025 and 2026 |
| https://www.dajobe.org/blog/2026/04/20/llm-gap-in-staff-plus-interviews/ | blog | What changed in 2025 and 2026 |
| https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/ | primary | What changed in 2025 and 2026 |
| https://interviewing.io/blog/how-is-ai-changing-interview-processes-not-much-and-a-whole-lot | blog | What changed in 2025 and 2026 |
| https://prept.fyi/honest/employer-ai-interview-policies | secondary | What changed in 2025 and 2026 |

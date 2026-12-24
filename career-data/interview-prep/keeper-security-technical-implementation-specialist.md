# Interview Intel: Keeper Security, Technical Implementation Specialist

**URL:** https://job-boards.greenhouse.io/keepersecurity/jobs/4566217009
**Legitimacy:** High Confidence
**Report:** [162](../reports/162-keeper-security-2026-12-23.md)
**Tracker:** #162, score 3.6/5, status Applied (as of 2026-12-23)
**Researched:** 2026-12-23
**Sources:** 6 Glassdoor reviews (read as search summaries; the pages returned HTTP 403), 0 Blind posts, 0 Reddit threads, 0 LeetCode Discuss posts, 0 1point3acres or other Mandarin posts, 0 other candidate reports, 10 employer pages, 5 news and other (6 candidate reports in all, 4 of them from 2025 or 2026)
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: Keeper's careers page gives only a general order of steps; 6 Glassdoor reports read as search summaries, 4 from 2025 or 2026, all for engineering or design, none for implementation, support or customer success.
**Process in one line:** Keeper's careers page gives a recruiter call, then the team or hiring manager (engineering candidates also meet the CTO); engineering reports add a personality list and a timed cognitive test of about 50 questions right after the HR screen (one report, March 2025) and take 1 to 2 weeks in all [candidate reports only]; no report covers this title, so expect about 4 to 5 steps (inferred), with references before the final offer and a background check after it.
**Study first:** [Speed reasoning tests: CCAT, Wonderlic, PI and SHL](../../site/subject.html?id=oa-speed), [Before any online test: the rules, the setup and the pace](../../site/subject.html?id=oa-start), [How sign-in works: Google login, company login and tokens](../../site/subject.html?id=signin)
**Biggest risk:** the timed cognitive test that a March 2025 report places right after the HR screen, and says removes a failing candidate from every Keeper opening [candidate reports only, 1 of 6], coming after a required form question on having personally led an enterprise SaaS implementation (answered on the form; see report 162).

## The 15-minute version (More important)

- What decides this loop: whether you can run an enterprise rollout of Keeper yourself: discovery, identity setup (SSO, SCIM, directory sync), configuration, troubleshooting with the command line, Docker and APIs, then training and a clean handoff (as of 2026-12-22; [1]).
- Expect a gate early. A March 2025 report (Senior Software Engineer) describes an HR screen, then a personality list of adjectives and a timed cognitive test of about 50 questions, and says failing it removes you from every Keeper opening [candidate reports only, 1 of 6]. Keeper's posting says it uses assessment providers (as of 2026-12-22; [1]), but no Keeper page names a test, and no newer report says the same or the opposite (search 2026-12-23). Practice a 50-question, 12-minute reasoning test ([18], [19]); see "Personality and cognitive tests" below.
- The one case to practice: "A 2,000-person company on on-premises Active Directory wants Keeper with single sign-on." Say the plan: discovery, AD Bridge or SCIM for provisioning, SSO Connect Cloud for sign-in, roles and policies in the Admin Console, a pilot group, vault and browser extension rollout, Group Policy to switch off the browser's own password manager, then usage monitoring ([4], [5]) [inferred from JD].
- Biggest gap: Active Directory, LDAP, PowerShell and a vendor-side implementation title (report 162). Honest answer: "I have not administered Active Directory. I have built and run enterprise integrations on Azure and AWS, I read Python every day, and I run and debug containers. I have already studied how Keeper provisions from AD and from Entra ID."
- A required screening question asked whether you have personally led an enterprise SaaS implementation (report 162). Expect it again in the recruiter screen: answer it the way you did on the form (see the application draft), then name the closest work you have done.
- Why Keeper: it passed $225 million in annual recurring revenue in July 2026, is profitable, and its newer privileged access product (KeeperPAM, launched February 2025) showed 10x year-over-year revenue growth (as of 2026-07-09; [9]). Implementations now reach past the password vault into infrastructure access.

## Interview steps, in order (More important)

Typical: a recruiter call, then the team or hiring manager, with some teams adding an assessment (as of 2026-12-23; [2]). Engineering reports from 2022 and 2025, and one undated, describe 1 to 2 weeks in all [candidate reports only, 3 of 6]. No report covers this title; the steps below come from Keeper's careers page and from engineering and design reports.

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Application screener | Required question on the Greenhouse form about leading an enterprise SaaS implementation | No one (form) | A knockout on implementation experience | Report 162 |
| 2 | Recruiter screen | Phone or video; length not reported | Recruiter (HR) | Background, motivation, pay, location | [2] employer page; [13] candidate report (March 2025) |
| 3 | Personality and cognitive tests | Online: an adjective list, then a timed test of about 50 questions; vendor not confirmed | No live person | Reasoning speed; work style | [1] employer page (assessment providers); [13] candidate report, March 2025 [candidate reports only, 1 of 6]; [17] prep site |
| 4 | Team or hiring manager interview(s) | Video; length not reported | Hiring manager, team members | Technical depth and customer handling | [2] employer page |
| 5 | Senior leader or panel | Engineering reports: developers, then "higher-ups" or the CTO | Not reported for this role | Fit and judgment | [2] employer page (the CTO); [16] candidate report, date not shown [candidate reports only] |
| 6 | References and checks | References with your consent before the final offer; background check after the offer; E-Verify | | Verification | [1] employer page |

A take-home or technical exercise is not reported for this role. The careers page names a creative assessment only for some teams such as design (as of 2026-12-23; [2]).

## What each round tests, and how to prepare (More important)

### Application screener and recruiter screen (More important)
- What they probe: background and motivation; most candidates start with a recruiter (as of 2026-12-23; [2]). The form also asked which enterprise SaaS products you have personally implemented, and for compensation expectations (as of 2026-12-22; [1]; report 162).
- Questions reported: none for this role. Likely [inferred from JD]: tell me about your implementation experience; how many customer projects have you run at once; which identity providers have you worked with; why security software.
- Follow-up depth: not reported.
- What a strong answer shows:
  - A one-minute story: client-facing solution engineering, enterprise data integrations on Azure and AWS, containers and APIs, and one fault you traced end to end.
  - An answer to the implementation screening question that matches the form (see the application draft).
  - On pay: Keeper posts no range, only "above market annual bonuses" (as of 2026-12-22; [1]). Give the same number you gave on the form (it is in the private copy of the application draft, in `private/application-drafts/`, which is not in git). The role is remote from a list of US states on the form, with a hybrid option near Chicago (as of 2026-12-22; [1]), and report 162 confirms your location is on it.

### Personality and cognitive tests (More important)
- Reported: after the HR screen, a personality survey that lists adjectives without definitions, and a cognitive test of about 50 questions with a short time limit; the candidate finished about half and says a fail removes you from all Keeper openings (Senior Software Engineer, March 2025; [13]) [candidate reports only, 1 of 6]. The March 2025 date is the one on Glassdoor's Senior Software Engineer page; search summaries tie the same details to two review pages whose dates are not shown, and one summary dates one of them January 2024, so the test may have been reported more than once ([13], [20]; read as search summaries 2026-12-23). No report says whether implementation candidates take it; no reports either way for this title.
- Keeper's own pages name no such test: the careers page mentions only a creative assessment for some teams such as design (as of 2026-12-23; [2]). No report from 2026 mentions the test, and none says it was dropped (search 2026-12-23).
- A prep site says Keeper uses the Predictive Index (PI) [17]. PI's own page describes its cognitive test as 50 multiple-choice questions (verbal, numerical and abstract reasoning) to answer in 12 minutes, and PI publishes an official 20-question sample ([18], [19]). This fits the 2025 report, but the vendor is not confirmed.
- Follow-up depth: none (no live interviewer).
- Prepare: take PI's official sample once under time; skip a hard item and come back; answer the personality list quickly and honestly. Ask the recruiter which test comes and whether it applies to this role [inferred from [1] and [13]].

### Team or hiring manager interview (More important)
- What they probe [inferred from JD]: technical discovery; configuring products, policies, roles and workflows; identity providers, directory services, authentication and provisioning; Bash and PowerShell on Linux, macOS and Windows; reading Python and navigating GitHub; Docker logs and configuration; API requests and responses, JSON and CSV; escalating defects with reproduction steps; training admins; Salesforce records (as of 2026-12-22; [1]).
- Keeper's own rollout order, which a strong plan follows: enterprise trial and Admin Console onboarding; training; provisioning (manual, AD Bridge, SAML SSO with just-in-time provisioning, SCIM, email, or the Commander API and SDK); notify users; deploy the vault, browser extensions and desktop app; user training; monitor usage (Risk Management Dashboard, reports and alerts, webhooks to Slack or Teams, Commander reports); switch off the browser's built-in password manager by Group Policy; require Keeper by policy; then review KeeperPAM for infrastructure (page undated, read 2026-12-23; [4]).
- Provisioning facts to know: for on-premises Active Directory, the AD Bridge provisions users and SSO Connect Cloud handles sign-in, with AD FS recommended; cloud directories use SAML 2.0 SSO with just-in-time provisioning, SCIM, or both, with guides for Entra ID, Okta, Google Workspace and JumpCloud; Keeper recommends SSO Connect Cloud over the older on-premises SSO Connect for new customers (read as search summaries 2026-12-23; [5], [6]). JumpCloud's guide advises turning just-in-time provisioning off when SCIM is used ([12]).
- Questions reported: none for this role. A prep site lists "how do SAML and OIDC differ, and how do they relate to single sign-on" for a Keeper customer success engineer role ([17]); it is not a candidate report.
- Likely questions [inferred from JD]:
  - Walk me through discovery for a 2,000-user company moving from spreadsheets and browser passwords to Keeper.
  - The customer runs on-premises Active Directory. How do you provision users and set up single sign-on?
  - SCIM from Entra ID stopped creating new users in Keeper. What do you check first?
  - A Keeper component in the customer's Docker container will not start. How do you find out why?
  - Here is a Python script from a GitHub repository. What does it do, and where could it fail?
  - An API call returns an error body in JSON. Read it, and tell me your next step.
  - How do you hand a finished rollout to the customer's admins and to Keeper Support?
- Follow-up depth: not reported. Expect "and then?" until you name a log line, a setting in the Admin Console, or a person to call.
- What a strong answer shows:
  - A method said out loud: reproduce, compare a working user with a failing one, change one thing, confirm.
  - Identity basics without bluffing: sign-in (SAML) versus provisioning (SCIM or Bridge); where each one fails.
  - Container and API fluency you already have: `docker logs`, environment variables, ports and volumes; status codes and error bodies.
  - Stories that fit: [Capacity] Platform capacity at Volvo Cars (containers, Kubernetes and Terraform); [Data Accuracy] Lost rows in the Proptimal extraction pipeline (evidence before a fix).

### Senior leader or panel (Less important)
- Keeper's careers page says engineering candidates meet the CTO (as of 2026-12-23; [2]). An older engineering report describes developers first, then "higher-ups", about a week in all ([16]) [candidate reports only, 1 of 6]. No reports either way for this title.
- Likely [inferred from JD]: running several projects across time zones; tracking milestones, owners, risks and decisions; explaining a technical issue to a customer executive.
- Follow-up depth: not reported.

### References and checks (Less important)
- References are taken with your consent before the final offer; a vendor runs a background check after the offer; Keeper uses E-Verify; Keeper says it makes no hiring decision by automated processing alone (as of 2026-12-22; [1]).
- Follow-up depth: not applicable.

## Values and the behavioral round (More important)

- Stated values: Integrity, Innovation, Creativity, Boldness, Accountability, Collaboration (as of 2026-12-23; [2]). Keeper's About page says it hires people who are coachable, intuitive, persistent and team driven (read as a search summary 2026-12-23; [3]).
- Style: not reported for any role. Expect STAR-style questions in the hiring manager round [inferred from JD].
- Stories to have ready:
  - [Data Accuracy] Lost rows in the Proptimal extraction pipeline: root cause proven with counts (Integrity, Accountability).
  - [Community] Guiding the Aden/Hive open-source project: reading and reviewing code you did not write, and guiding people outside your team (Collaboration).
  - [Standards] Normalized CVE database at CrowdStrike: your security background, for "why security software".
  - [Efficiency] Support processing time at Volvo Cars: a fix that removed manual support work.
  - Needed, not in the story bank: a time you trained admins or end users, and a time you ran several customer projects at once.

## Company facts (Less important; first three bullets More important)

- (More important) What it sells: zero-knowledge, zero-trust password, passkey, secrets, remote connection and privileged access management; core offering KeeperPAM; sold in 150+ countries (as of 2026-12-22; [1]). More than 100,000 enterprise customers and 5 million paid users; co-founders Darren Guccione (CEO) and Craig Lurey (CTO) (as of 2026-12-21; [8]). ARR above $225 million, profitable and debt free; the CEO said a path to $1 billion ARR would give "optionality for a public offering", and no filing was found (as of 2026-07-09; [9]). Offices in Chicago (headquarters, per [8]), El Dorado Hills, Cork and Tokyo (as of 2026-12-23; [2]).
- (More important) The team: B2B Support (Greenhouse department "Implementation", category "Enterprise Support"); the role works with Product, Support, Sales and Customer Success and keeps records in Salesforce (as of 2026-12-22; [1]). Keeper's docs name 1:1 admin training, end-user training, webinars and implementation support, and a Customer Success contact (read 2026-12-23; [4]).
- (More important) Product direction in 2026: KeeperDB (a database client with a built-in AI agent), Self-Managed Keeper (on-premises for air-gapped sites), agentic AI governance in Endpoint Privilege Manager, KeeperPAM approval workflows, Universal Secrets Sync, controls in Slack, Teams and Google Chat, and ServiceNow, Freshservice and Jira apps (as of 2026-12-21; [8]). Commander gained a Service Mode API server and KeeperPAM commands (2025-04; [7]).
- News: placed in Gartner's 2026 Magic Quadrant for privileged access management (2026-10) and named the second fastest-growing security software vendor in Gartner's 2025 market share analysis (2026-05) ([8]); a 2026 MSP partner program ([8]); new North America sales leaders for private and public sector (2026-09; [10]); Self-Managed Keeper launched (2026-11; [11]). No funding round, layoff or acquisition found for 2025 or 2026 (search 2026-12-23).
- Customer counts differ by page and date (93,000 on the careers page, 95,000 in July 2026, 100,000 in December 2026; [2], [9], [8]). Quote the newest figure with its date.

## Five questions to ask (More important)

1. With Self-Managed Keeper for air-gapped sites, do implementation specialists also run on-premises rollouts now, or mostly cloud tenants? [Self-Managed Keeper, [8] [11]]
2. For customers on on-premises Active Directory, how often do you use the AD Bridge versus SCIM from Entra ID or Okta, and which one causes more rollout issues? [provisioning guide, [5]]
3. KeeperPAM revenue grew 10x year over year after its February 2025 launch. What share of new implementations include PAM (gateway, secrets, sessions), and who on the team handles that part? [ARR post, [9]]
4. Your rollout guide ends with monitoring usage and requiring Keeper by policy. How do you measure a successful implementation, and when is it handed to Customer Success? [implementation overview, [4]]
5. Which code do you read most with customers: Commander, PowerCommander and the .NET SDK, or customer scripts? [posting, [1]; Commander, [7]]

## Site topics to study for this job (More important)

Study sheet for the job family: [Implementation, technical account and customer success](../../site/prepare.html?job=implementation)

In order of importance:
- More important: [Speed reasoning tests: CCAT, Wonderlic, PI and SHL](../../site/subject.html?id=oa-speed) `oa-speed`: the timed cognitive test of about 50 questions reported in 2025, which may be PI's; that report says a fail ends every Keeper application.
- More important: [Before any online test: the rules, the setup and the pace](../../site/subject.html?id=oa-start) `oa-start`: ask the recruiter which test comes, its rules and its time limit, and set up before you open the link.
- More important: [How sign-in works: Google login, company login and tokens](../../site/subject.html?id=signin) `signin`: SAML SSO, SCIM and the SAML versus OIDC question.
- More important: [Access lifecycle: joiners, movers and leavers](../../site/subject.html?id=access-life) `access-life`: provisioning is a named duty: how a hire, a job change and a departure reach every app.
- More important: [Work style surveys, simulations and games](../../site/subject.html?id=oa-self) `oa-self`: the personality list of adjectives reported in 2025.
- More important: [Online tests](../../site/subject.html?id=tests) `tests`: the other kinds of test, in case the recruiter names a different one.
- More important: [Related jobs: architect, implementation, integration, delivery](../../site/subject.html?id=rounds-similar) `rounds-similar`: what changes in an implementation loop.
- More important: [Windows accounts, PCs and the IT service desk](../../site/subject.html?id=it-desk) `it-desk`: Active Directory, Entra ID, Group Policy and device management.
- More important: [Operating system basics](../../site/subject.html?id=os) `os`: Windows and PowerShell for a Linux person; macOS differences.
- More important: [Windows administration: PowerShell scripts, Active Directory and Windows Server](../../site/subject.html?id=windows) `windows`: PowerShell and Windows troubleshooting are named in the posting, and Active Directory is a required concept.
- More important: [Discovery call and mock demo](../../site/subject.html?id=discovery) `discovery`: technical discovery is the first named duty.
- More important: [Keeping a customer: onboarding, accounts at risk, renewals](../../site/subject.html?id=tam-account) `tam-account`: from contract to daily use, and the handoff.
- More important: [Docker](../../site/subject.html?id=docker) `docker`: run and troubleshoot containers and their logs.
- More important: [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api) `api` and [An API call fails, or is slow](../../site/subject.html?id=api-fault) `api-fault`: inspect requests, responses and JSON.
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method`: the likely shape of the technical round.
- More important: [Read and repair code you did not write](../../site/subject.html?id=code-read) `code-read`: read Python on GitHub.
- More important: [Log files, scripts and SRE coding tasks](../../site/subject.html?id=scripts) `scripts`: Bash for diagnosis.
- More important: [DNS](../../site/subject.html?id=dns) `dns` and [Security groups, network ACLs and flow logs](../../site/subject.html?id=firewalls) `firewalls`: DNS and firewalls are named requirements.
- More important: [Explain it in plain words, and train a customer](../../site/subject.html?id=explain) `explain`: training admins and end users.
- More important: [Implementation delivery: test, go live, hand over](../../site/subject.html?id=pm-implement) `pm-implement`: the job runs the rollout through training and a clean handoff.
- More important: [Stakeholders, priorities and status reports](../../site/subject.html?id=pm-people) `pm-people`, [Risk, issues and change control](../../site/subject.html?id=pm-risk) `pm-risk` and [Scope, schedule, critical path and delays](../../site/subject.html?id=plan) `plan`: tracking milestones, owners, risks and decisions across several projects is a named duty; no reports either way.
- More important: [Write to a customer: first reply, updates, handover](../../site/subject.html?id=reply) `reply`: writing runbooks and handoff notes is a named duty.
- More important: [Kubernetes: how it works](../../site/subject.html?id=k8s) `k8s` and [Terraform](../../site/subject.html?id=terraform) `terraform`: experience with Kubernetes or Terraform is preferred in the posting.
- Less important: [Attacks, encryption and hashing](../../site/subject.html?id=websec) `websec` and [Permissions: IAM, credentials and secrets](../../site/subject.html?id=iam) `iam`: encryption and secrets ideas behind the product.
- Less important: [Network commands](../../site/subject.html?id=net-tools) `net-tools` and [TLS and certificates](../../site/subject.html?id=tls) `tls`: for a connection or a certificate that fails; not named in the posting.
- Less important: [The interviewer plays the customer](../../site/subject.html?id=roleplay) `roleplay`, [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`, [Why this job, why them, and why you?](../../site/subject.html?id=why) `why` and [Your questions at the end, and the follow-up](../../site/subject.html?id=questions) `questions`.
- Less important: [Security and identity](../../site/subject.html?id=ind-sec) `ind-sec`: for "why security software": how security companies earn renewals.
- Less important: [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay`: Keeper posts no range, and the form asked for your expectations.
- Less important: [From the offer to your first day](../../site/subject.html?id=hire-checks) `hire-checks`: references with your consent before the final offer, then a vendor background check (as of 2026-12-22; [1]).
- Can skip: none. No source shows a round that leaves one of these out.

Missing from the site:
- Password managers and privileged access management: zero-knowledge encryption, vaults and shared folders, just-in-time access and session recording.
- Directory sync: how a sync tool reads organizational units and groups.
- Rolling out an endpoint app at scale: pushing a browser extension or a desktop app to every PC by Group Policy or device management.
- Keeper's automation tools: the PowerCommander module for PowerShell and the C#/.NET SDK, a plus in the posting, and Commander, Keeper's command line tool.

## Gaps and how to answer them (Less important)

- 4+ years in SaaS implementation, technical support, systems administration or a related customer-facing role (partial): "My client-facing work is solution engineering and enterprise delivery rather than an implementation title. The core is the same: discovery, configuration, troubleshooting, training and a clean handoff."
- Active Directory, LDAP and DNS (missing): "I have not run Active Directory. I know how Keeper provisions from it through the AD Bridge and how SCIM works from Entra ID, and I would set up a lab in my first weeks."
- PowerShell and Windows or macOS administration (partial): "My scripting is Bash and Python; PowerShell follows the same idea of objects in a pipeline, and I can read and adapt scripts now."
- Salesforce (partial): "I have kept project records in other tools; Salesforce records are a habit I can learn fast."
- PAM or IAM implementation (partial): "My security work is the CrowdStrike threat classifier and CVE database; I have not implemented a PAM product."

## Sources (Can skip)

1. Keeper Security (Greenhouse), "Technical Implementation Specialist", https://job-boards.greenhouse.io/keepersecurity/jobs/4566217009, published 2026-12-22, read 2026-12-23 (saved copy in career-data/jds/). employer page
2. Keeper Security, "Grow your career with Keeper", https://www.keepersecurity.com/careers, read 2026-12-23. employer page
3. Keeper Security, "We Are Keeper Security", https://keepersecurity.com/about, read as a search summary 2026-12-23. employer page
4. Keeper Docs, "Implementation overview", https://docs.keeper.io/enterprise-guide/implementation-overview, undated, read 2026-12-23. employer page
5. Keeper Docs, "User and team provisioning", https://docs.keeper.io/enterprise-guide/user-and-team-provisioning, read as a search summary 2026-12-23. employer page
6. Keeper Docs, "SSO Connect Cloud: end user login flow", https://docs.keeper.io/sso-connect-cloud/end-user-login-flow, and "SSO Connect On-Prem", https://docs.keeper.io/sso-connect-on-prem/readme, read as search summaries 2026-12-23. employer page
7. Keeper Security, "What's new with Keeper, April 2025", https://www.keepersecurity.com/blog/2025/04/30/whats-new-with-keeper-april-2025/, 2025-04-30, read as a search summary 2026-12-23. employer page
8. PR Newswire (Keeper release), "Keeper Security 2026 Retrospective: Identity Security in the Agentic Era", https://www.prnewswire.com/news-releases/keeper-security-2026-retrospective-identity-security-in-the-agentic-era-302972369.html, 2026-12-21, read 2026-12-23. employer page
9. Keeper Security, "Keeper passes $225M in ARR as AI-native identity security takes off", https://www.keepersecurity.com/blog/2026/07/09/keeper-passes-225m-in-arr-as-ai-native-identity-security-takes-off/, 2026-07-09, read 2026-12-23. employer page
10. Keeper Security blog, post announcing two new leaders for North America private and public sector sales, 2026-09-03 (its title and address name the two leaders, so they are left out here; find it on https://www.keepersecurity.com/blog/ under that date), read as a search summary 2026-12-23. employer page
11. SecurityBrief UK, Keeper Security tag page (Self-Managed Keeper launch, November 2026), https://securitybrief.co.uk/tag/keeper-security, read as a search summary 2026-12-23. news
12. JumpCloud, "Integrate with Keeper", https://jumpcloud.com/support/integrate-with-keeper, read as a search summary 2026-12-23. news and other
13. Glassdoor, Keeper Security Senior Software Engineer interviews (report of March 2025: HR screen, personality list, cognitive test, 2 weeks), https://www.glassdoor.co.nz/Interview/Keeper-Security-Senior-Software-Engineer-Interview-Questions-EI_IE748901.0,15_KO16,40.htm, and a French review page that search summaries tie to the same details, https://www.glassdoor.fr/Entretien/Keeper-Security-Entretien-E748901-RVW80223482.htm (the page date is not shown; one summary dates that review January 2024, and its number sits among reviews from before 2025, so it may be an earlier report of the same test), read as search summaries 2026-12-23. candidate report
14. Glassdoor, Keeper Security interview reviews of 2026 (UX Designer, April 2026; Senior UI/UX Designer, Chicago, April 2026, with a presentation; Ann Arbor, February 2026), https://www.glassdoor.sg/Interview/Keeper-Security-Interview-E748901-RVW103781010.htm and https://www.glassdoor.co.nz/Interview/Keeper-Security-Interview-E748901-RVW103513759.htm (which page holds which report was not identifiable), read as search summaries 2026-12-23. candidate report (3 reports)
15. Glassdoor, Keeper Security interview review, Chicago, 2022 (about 2 weeks), https://fr.glassdoor.ca/Entretien/Keeper-Security-Entretien-E748901-RVW66606352.htm, read as a search summary 2026-12-23. candidate report
16. Glassdoor, Keeper Security senior software engineer review, undated (about a week: algorithm questions, developers, then higher-ups; questions on years of Java and a string task; a screen with five engineers), https://www.glassdoor.fr/Entretien/Keeper-Security-Entretien-E748901-RVW44242931.htm, read as a search summary 2026-12-23 (the Java and panel details may belong to this or another older review). candidate report
17. Dataford, Keeper Security interview guides (marketing analytics specialist, naming Predictive Index assessments; customer success engineer, listing a SAML versus OIDC question), https://dataford.io/interview-guides/keeper-security/marketing-analytics-specialist and https://dataford.io/interview-guides/keeper-security/customer-success-engineer, prep site, read as search summaries 2026-12-23 (pages returned HTTP 429). news and other
18. The Predictive Index, "The PI Cognitive Assessment", https://www.predictiveindex.com/cognitive, read as a search summary 2026-12-23. news and other (vendor)
19. The Predictive Index, official cognitive sample, https://cogsample.predictiveindex.com/, read as a search summary 2026-12-23. news and other (vendor)
20. Glassdoor (Brazil), Keeper Security Senior Software Engineer interview review, date not shown (online application, HR screen, a personality test and a cognitive test; not advanced; the candidate objected to the weight on speed), https://www.glassdoor.com.br/Entrevista/Keeper-Security-Entrevista-E748901-RVW83094288.htm, read as a search summary 2026-12-23. candidate report (may be the same candidate as [13]; not counted)

Notes: the 6 Glassdoor reports are [13] (1), [14] (3), [15] (1) and [16] (1); the 2025 and 2026 reports are [13] and [14]. [20] describes the same tests but may be the same candidate, so it is not counted. A search on 2026-12-23 found no 2026 report of the cognitive test and no Keeper page that confirms or rules it out. Searches for Reddit threads and Mandarin posts (面试, 面经) found none on Keeper interviews (2026-12-23).

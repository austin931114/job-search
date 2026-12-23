# Interview Intel: Sardine, IT Helpdesk Technician

**URL:** https://jobs.ashbyhq.com/sardine/bd0c47e6-4d8a-4c3e-84b4-d941dad09c08 (posting [1]; saved copy [2])
**Legitimacy:** High Confidence
**Report:** [168](../reports/168-sardine-2026-12-23.md)
**Tracker:** #168, score 3.0/5, status Applied (as of 2026-12-23); applied 2026-12-23, batch 5 ([4])
**Researched:** 2026-12-23
**Sources:** 3 Glassdoor reviews (search summaries only: Glassdoor returned HTTP 403, and its page shows 11 interview ratings), 1 Blind post (2023, read in full), 0 Reddit threads (one search, none returned; Reddit not fetched), 0 LeetCode Discuss posts (not searched), 1 1point3acres or other Mandarin post (late 2022, engineering; search summary only, the site is behind Cloudflare; searches "Sardine 面经" and "Sardine 面试"), 3 other candidate reports (two Okta IT and support reviews and the help desk question pages, used for the role archetype), 7 employer pages, 16 news and other (8 candidate reports in all, 2 of them probably from 2026; none for IT or helpdesk at Sardine); plus 4 repository files. Not searched or blocked: Indeed, Comparably, RepVue, Glassdoor full text.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: no report exists for this job or any IT job at Sardine, and the 3 Glassdoor snippets name no IT role, so round content comes from the posting, Sardine's 2025 post on engineer interviews, and IT support reports at other employers.
**Process in one line:** likely a recruiter call, the hiring manager (probably the IT Operations Lead or a Security and IT leader), a practical troubleshooting talk, maybe on a shared screen with AI allowed, then a final talk; about 3 to 4 rounds; time to offer not reported.
**Study first:** [Tools in the posting that you have not used](../../site/subject.html?id=worktools), [Windows accounts, PCs and the IT service desk](../../site/subject.html?id=it-desk), [How to search for a fault, out loud](../../site/subject.html?id=method)
**Biggest risk:** fit: Jamf, Okta administration, Google Workspace administration and 2 to 4 years of Mac helpdesk work are the core asks, your CV shows none of them, and the screen will test whether you can do day-one Mac and identity work.

## The 15-minute version (More important)

- What decides it: owning Sardine's employee IT queue in US hours, picking up from a teammate in Germany: triage, remote Mac fixes in Jamf, Okta Verify, passkey and YubiKey setup, an identity check before any account recovery, access requests and Google Workspace issues, onboarding and offboarding, and approved AI tools to cut repeat tickets (as of 2026-12-22; [1]).
- Pay and hours pass: the US tier is $82,400 to $107,000 plus equity, above your $80,000 floor (as of 2026-12-23; [5]). You must be based in Eastern or Central time; the posting names no on-call, shifts or travel, and no clearance or citizenship wording ([1], [3]).
- The one exercise: a teammate writes on Slack: "Lost my phone, locked out of Okta, board deck due in an hour." Give the identity check first: the phone is gone, so challenge a factor that is left, such as Okta Verify with FastPass on the managed Mac or a registered YubiKey (Okta's own support sends these "Caller Verify" challenges). Then issue a short-lived Temporary Access Code instead of a temporary password, have the person enroll a new phishing-resistant factor, and write the ticket note (as of 2025-12-10; [20], [21]). Why it matters: CISA's 2025 update says attackers pose as employees to get help desks to reset passwords and move MFA (as of 2025-07-29; [19]).
- Second drill: "A Mac failed its macOS update and Jamf shows it out of compliance." Apple removed the old MDM software update commands in macOS 27, so updates now run through declarative device management (DDM: the Mac gets the update plan and applies it on its own); Jamf's scheduled install needs macOS 14 or later, and Apple silicon Macs need an escrowed Bootstrap Token (a token the Mac stores with Jamf so updates can install without the user's password) (as of 2026-12-23; [25], [26]).
- Terms: MDM (mobile device management) enrolls, configures and updates company devices remotely; Jamf is the usual one for Macs. Okta is the company sign-in service; Okta Verify is its app, and FastPass is its passwordless sign-in on a managed device. A passkey or a YubiKey (a USB or NFC hardware key) is a FIDO sign-in that resists phishing, push bombing and SIM swaps ([19], [22]).
- Evidence is thin: no IT report exists for Sardine. Glassdoor has 11 interview ratings, very negative overall, with complaints about slow recruiter follow-up ([13] to [15]) [candidate reports only]. Sardine's engineer rounds now allow AI and search on a shared screen and change the task halfway (as of 2025-06-11; [7]); ask whether the IT round works the same way.
- Biggest gap: no helpdesk title, Jamf, Okta administration or Google Workspace administration in your CV ([3]). Answer: "I have not run a Mac fleet or an Okta tenant. Much of my work is finding faults, in Linux, Kubernetes and data pipelines, and I built the GPT support classifier that cut support processing time 90% at Volvo Cars. Jamf and Okta admin consoles would be new; I have studied enrollment, update plans, factor resets and Temporary Access Codes." Say the last part only after you have.
- Why us: Sardine sells fraud, AML and KYC software to FIS, GoDaddy, Intuit and others; after its 2025 Series C its customers doubled and ARR grew 130%, and National Bank of Canada led a $25M extension in May 2026 ([1], [8], [10]). Its customers audit its security closely ([5]), so a careful IT desk is part of what they buy.

## Interview steps, in order (More important)

Typical: no round count is reported for IT. The techinterview.org guide estimates 4 or 5 rounds over 2 to 4 weeks for engineers, as its own guess (as of 2026-11-10; [18]). Glassdoor shows 11 ratings, "Very negative" overall, with 75% applying online ([13]) [candidate reports only].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Application screen | Ashby form with two required yes or no questions: MDM on macOS, and Google Workspace administration with an identity provider | None | The core tools | [3] |
| 2 | Recruiter call | Phone or video; length not reported | Recruiter | Background, time zone, pay, why IT | [14], [15] [candidate reports only] |
| 3 | Hiring manager | Video; not reported | Probably the IT Operations Lead or a Security and IT leader | Queue judgment, Mac and identity basics, AI with checks | [1] [inferred from JD] |
| 4 | Practical troubleshooting | Not reported for IT; engineer rounds use a full screen share, your own tools and AI, and change the task halfway | IT and Security staff | Fault finding out loud, verification, the written fix | [7]; no reports either way for IT |
| 5 | Final or cross-team talk | Not reported | Security or People | Ownership, remote work | [1] [inferred from JD] |
| 6 | Offer | Not reported | Recruiter | Pay tier and equity | [5] |

- Older engineering reports: a phone screen with a coding question, an onsite with system design and coding, then a recruiter who stopped replying (2023; [16]); a 2022 coding screen close to a LeetCode Easy question the interviewer made up ([17]) [candidate reports only; older sources, engineers only].

## What each round tests, and how to prepare (More important)

### Recruiter call (More important)
- Reported: a pleasant first call where the candidate was asked about experience with DDoS attacks (role not shown, probably 2026; [14]); a candidate who had to chase the recruiter, then got an automated rejection the day before the interview ([15]); a recruiting candidate asked only about availability for the next two weeks ([13]) [candidate reports only]. Follow-up depth: not reported.
- Likely [inferred from JD]: "Where are you based, Eastern or Central?"; "Which MDM and identity provider have you supported?"; "Why internal IT after data and AI engineering?"
- Your angle: confirm the US tier and equity ([5]); give the pull toward hands-on support in one line (`hire-fit`); say plainly that Jamf and Okta administration are new.

### Hiring manager: the queue, identity and access (More important)
- What they probe [inferred from JD]: ranking by urgency and impact, escalation notes, identity checks before recovery, access with approvals, onboarding and offboarding ([1]).
- Likely questions [inferred from JD], with the follow-ups to expect:
  - "9 a.m.: a new hire has no Okta access on day one; an engineer's Mac will not connect to the VPN; a manager wants a shared drive for a contractor." Follow-ups: which first and why; what the contractor request needs (approval, group, license, external sharing); what your escalation note says.
  - "An employee lost the phone with Okta Verify." Follow-ups: how you verify identity over Slack or video; why not a temporary password; whether help desk roles should reset factors at all. Okta's answer: verify first, issue a short-lived Temporary Access Code, and give the help desk a role "that can't reset passwords or factors" (as of 2025-12-10; [21]).
  - "A recurring team meeting belongs to someone who left." Follow-ups: the organizer's own "Change owner" while the account exists ([24]); the admin transfer before the user is deleted; what does not move (private and past events); the Calendar administrator privilege it needs (as of 2026-12-17; [23]).
  - "Walk me through offboarding." Follow-ups: the order (cut sign-in in Okta first, end sessions, then devices, licenses, data transfer and equipment), who approves, and what record you keep [inferred from JD].
- At another employer (not Sardine): Okta's own IT Support Engineer loop was a director, then a team panel; a support engineer there was asked how to troubleshoot login issues for a customer using Okta (search summaries; older; [28]) [candidate reports only].

### Practical troubleshooting (More important)
- No reports either way for IT at Sardine. If it copies the engineer format, expect a live screen share where the facts change halfway; Sardine says it values "human communication and problem-solving skills that AI can't replace" ([7]).
- Likely scenarios [inferred from JD]:
  - "On home Wi-Fi the Mac reaches some sites but not Google Drive, and the VPN keeps dropping." Follow-ups: signal versus the internet, DNS answers, the VPN client's log, the clock, a second network; what you ask the user to send; when you hand it to IT Operations. Help desk candidates elsewhere report being asked what DNS and DHCP are, how a company uses them, and how to use them to troubleshoot connectivity ([29]) [candidate reports only].
  - The failed update (the second drill). Follow-ups: the Management tab's pending and failed commands; a stuck "Pending" usually means the Mac is offline or has an APNs problem (Apple's push service, which MDM uses to wake the Mac); an "AppleSiliconNoEscrowKey" error means no escrowed Bootstrap Token ([27]); battery, disk space and user deferrals ([25]).
  - "Set up a new hire's YubiKey and passkey." Follow-ups: why FIDO keys resist phishing, push bombing and SIM swaps ([19]); Okta can require a passkey or FastPass before any other factor is enrolled, and an enrolled YubiKey can bootstrap a new device ([22]).
- Mac admins hiring on Jamf Nation advise questions kept MDM-agnostic, plus how you would troubleshoot specific issues ([30]). Your angle: say each step out loud: symptom, scope, last change, test, fix, confirm with the user, write the guide.

### AI in support work (More important)
- The posting asks you to use AI to explore causes and plan steps, verify it against documentation and tests, keep sensitive employee data out of prompts, and find patterns in anonymized ticket summaries ([1]).
- Likely [inferred from JD]: "Show how you would use AI on this ticket." Follow-ups: what you remove before pasting (names, emails, serial numbers, screenshots with tokens); how you check the answer (vendor docs, a test Mac); how a fix becomes a self-service guide.
- Your angle: your strongest area: the GPT support classifier at Volvo Cars, a LangGraph chatbot that answers support requests, and local LLMs for secure inference ([3]).

### Final or cross-team talk (Less important)
- Nothing reported. Show the culture lines below and ask the five questions.

## Values and the behavioral round (Less important)

- Sardine prints no named value list (as of 2026-12-23; [6]). Each posting states the culture in three lines: "We hire talented, self-motivated individuals with extreme ownership and high growth orientation"; "We value performance and not hours worked"; and remote-first across time zones, "flexible within your country, not borderless" (as of 2026-12-22; [1]). The careers page: "We're on a mission to stop financial crime" ([6]).
- This job's own bar: "stay with each request until the employee confirms it's resolved"; document what you tried before escalating; protect sensitive information ([1]).
- Behavioral style and scoring: not reported.
- Stories to have ready:
  - Extreme ownership: [Data Accuracy] Lost rows in the Proptimal extraction pipeline (40 to all 301 rows).
  - AI, then checking it: [Efficiency] Support processing time at Volvo Cars (90% cut).
  - Protecting sensitive data: local LLMs deployed for secure inference ([3]).
  - Patience over a screen share: guiding a non-technical person through a fix (still needed in the story bank; real events only).

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells: "the leading agentic risk platform for fighting financial crime": real-time fraud prevention, AML and KYC, with a consortium of more than 6 billion profiled devices, 800 million consumers and 3 million businesses; named customers include FIS, GoDaddy, Intuit, Edward Jones, ZoomInfo and Checkout.com (as of 2026-12-22; [1]); AI agents for KYC, sanctions screening, merchant risk and disputes ([8]).
- (More important) The team: Security and IT, with three open jobs on 2026-12-23: this one, a GRC Security Analyst and an Application Security Engineer ([5]). You work with IT Operations, Security and People, and automate fixes with the IT Operations Lead ([1]). The GRC posting runs SOC 2 Type II, PCI DSS and "our PCI DSS and FedRAMP programs", answers customer questionnaires through a trust center, and works with IT ([5]); the security page offers SOC 2 and pentest reports (search summary; [32]); a Deputy CISO posting copy adds ISO 27001 and DORA (search summary; [33]).
- (More important) Money and growth: a $70M Series C led by Activant Capital (2025-02-11; [9]); afterwards customers doubled, ARR grew 130%, and Sardine counted 300+ enterprises in 70 countries (page dated 2026-02-11; [8]); a $25M extension led by National Bank of Canada brought the total to $170M (2026-05-21; [10]).
- 2026 news: Sardine AI Labs and five research fellowships; an early card foundation model improved fraud detection accuracy 68% for consumer card issuers (2026-09-30; [11]); a site banner names Sardine a Leader in The Forrester Wave: Financial Crime Management Solutions, Q3 2026 (as of 2026-12-23; [6]).
- Size: 36 open jobs across 10 departments ([5]); third-party estimates put staff at about 244 to 395 ([31]).
- Leaders: CEO and co-founder Soups Ranjan, formerly head of financial crime at Revolut and head of risk at Coinbase; co-founders Aditya Goel (COO) and Zahid Shaikh; founded 2020 ([11], [12]).
- Not found: layoffs or acquisitions in 2025 or 2026 ([34]).

## Five questions to ask (More important)

1. "How does the handover with the teammate in Germany work, and who owns a ticket that runs across both days?" [1]
2. "What identity check do you use before an account recovery, and can the helpdesk role reset factors, or only issue Temporary Access Codes?" [20], [21]
3. "Are all Macs on Apple silicon and on DDM update plans in Jamf, now that macOS 27 dropped the old update commands? What breaks most often?" [25], [26]
4. "Which AI tools are approved, and how are ticket summaries anonymized before they go in?" [1]
5. "What does the helpdesk own in the SOC 2, PCI DSS and FedRAMP evidence, such as offboarding times? Would this job touch any system inside the FedRAMP boundary?" [5]

Ask the recruiter first: "Is there a hands-on round, and may I use AI tools in it?" ([7]).

## Site topics to study for this job (More important)

Study sheet for the job family: [IT technician or IT analyst, as at a county](../../site/prepare.html?job=it-gov); second, [Support engineer at a software company](../../site/prepare.html?job=support)

- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: Jamf, Okta and Google Workspace, said plainly and tied to what you know.
- More important: [Windows accounts, PCs and the IT service desk](../../site/subject.html?id=it-desk) `it-desk`: ticket order, why a sign-in fails, and the identity check before a reset; written for Windows, but the logic carries over.
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method` and [It stops halfway, fails sometimes, or works only here](../../site/subject.html?id=patterns) `patterns`: the live troubleshooting round.
- More important: [Networking in short](../../site/subject.html?id=net-short) `net-short`, [DNS](../../site/subject.html?id=dns) `dns`, [What happens when you open a website](../../site/subject.html?id=open) `open` and [Network commands](../../site/subject.html?id=net-tools) `net-tools`: Wi-Fi, VPN and DNS questions.
- More important: [Sign-in: OAuth, OpenID Connect, SAML and tokens](../../site/subject.html?id=signin) `signin`: SSO and SCIM behind Okta app access and offboarding.
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools` and [AI at work: use cases, value and rules](../../site/subject.html?id=ai-biz) `ai-biz`: AI with checks and clean prompts.
- More important: [First reply, updates and handover](../../site/subject.html?id=reply) `reply` and [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing`: escalation notes and self-service guides.
- More important: [Explain it in plain words](../../site/subject.html?id=explain) `explain` and [The interviewer plays the customer](../../site/subject.html?id=roleplay) `roleplay`: patience over a screen share.
- More important: [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit`, [The recruiter call](../../site/subject.html?id=recruiter) `recruiter`, [Why this job, and why them?](../../site/subject.html?id=why) `why`, [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`, [Your questions to them](../../site/subject.html?id=questions) `questions`.
- Less important: [Operating system basics](../../site/subject.html?id=os) `os`, [Fintech: payments, lending, identity and insurance](../../site/subject.html?id=ind-fin) `ind-fin` (what Sardine's customers buy, and account takeover numbers), [Security and identity](../../site/subject.html?id=ind-sec) `ind-sec` (what SOC 2 and ISO 27001 prove), [Attacks, encryption and hashing](../../site/subject.html?id=websec) `websec`, [Log files and small scripts](../../site/subject.html?id=scripts) `scripts` (automating fixes), [Mobile apps](../../site/subject.html?id=mobile) `mobile` (Okta Verify pushes that stop), [Support interviews, round by round](../../site/subject.html?id=rounds-support) `rounds-support`, [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay`, [Thank-you notes and follow-up](../../site/subject.html?id=hire-follow) `hire-follow`, [Tell me about yourself](../../site/subject.html?id=hire-intro) `hire-intro`, [Why you left, and what you have done since](../../site/subject.html?id=hire-leaving) `hire-leaving`.
- Can skip: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`. Evidence: Sardine dropped LeetCode-style puzzles even for engineers in June 2025 ([7]), the posting names no coding ([1]), and the only puzzle reports are engineering jobs from 2022 and 2023 ([16], [17]).

Missing from the site:
- Mac fleet support with Jamf: enrollment through Apple Business Manager, inventory and smart groups, configuration profiles, policies, Self Service, FileVault keys, the Bootstrap Token, and DDM update plans after macOS 27. A site search finds no "Jamf", "FileVault" or "Bootstrap Token"; MDM appears only for Microsoft Intune (2026-12-23).
- Okta for a help desk: Okta Verify, FastPass, passkeys and YubiKeys, factor resets, Temporary Access Codes, caller checks, group rules and app assignment. `signin` covers the protocols and `it-desk` the identity check; a site search finds no "YubiKey" or "Temporary Access Code" (2026-12-23).
- Google Workspace administration: groups, shared drive roles, licenses, and moving Calendar and Drive data when someone leaves. A site search finds no "shared drive" (2026-12-23).
- Onboarding and offboarding runbooks with audit evidence: laptop shipping, day-one checks, the offboarding order, license reclaim and equipment returns. A site search finds no "offboarding" (2026-12-23).
- Mac network tools (Wireless Diagnostics, `networkQuality`, `scutil --dns`): `net-tools` covers curl, dig and traceroute, not Mac tools (2026-12-23).
- Device intelligence, Sardine's core product: `ind-fin` covers identity fraud vendors and account takeover, but has no "device intelligence" or "consortium" (2026-12-23).

## Gaps and how to answer them (Less important)

- 2 to 4 years of helpdesk with remote Mac users (required; missing, [3]): "My support work was automation for support teams, not a desk." Then the Volvo Cars classifier, the support chatbot, and Kubernetes operations with logs and metrics ([3]).
- Google Workspace administration and MDM (required; missing, [3]): use the `worktools` answer; read the Jamf update guide ([25]) and the Google transfer steps ([23]) so you can describe them correctly.
- Basic network troubleshooting (required; partial, [3]): Linux and cloud networking; practice a home Wi-Fi and VPN walk-through out loud.
- A sideways step in scope ([3]): give the pull toward hands-on support and security, and a reason to stay (`hire-fit`).
- Slow recruiter replies ([15], [16]): follow up once a week, short and polite (`hire-follow`).

## Sources (Can skip)

Compiled from research_notes/Employer cards Onebrief to vCluster/sardine.md (researched 2026-12-23). All pages read 2026-12-23 unless noted. Glassdoor returned HTTP 403; its facts come from search result summaries.

1. Sardine, "IT Helpdesk Technician", Ashby, https://jobs.ashbyhq.com/sardine/bd0c47e6-4d8a-4c3e-84b4-d941dad09c08, published 2026-12-22, read through [2] and [5]. employer page
2. Repository file: career-data/jds/168-2026-12-23_sardine_it-helpdesk-technician.md (saved copy of [1]).
3. Repository file: career-data/reports/168-sardine-2026-12-23.md (evaluation report).
4. Repository file: career-data/data/applications.md, row 168 (tracker).
5. Sardine, Ashby public posting API (36 open postings with pay tiers, including the GRC Security Analyst and Application Security Engineer postings), https://api.ashbyhq.com/posting-api/job-board/sardine?includeCompensation=true. employer page
6. Sardine, careers page, https://www.sardine.ai/careers. employer page
7. Sardine engineering blog, "Reimagining Technical Interviews in the Age of AI", 2025-06-11, https://www.sardine.ai/engineering/reimagining-technical-interviews-in-the-age-of-ai. employer page
8. Sardine, Series C page (header dated 2026-02-11), https://www.sardine.ai/blog/series-c-announcement. employer page
9. Business Wire, "Sardine AI Raises $70M to Make Fraud and Compliance Teams More Productive", 2025-02-11, https://www.businesswire.com/news/home/20250211169372/en, search results only. news
10. FinTech Global, "Sardine lands $25m as National Bank of Canada deepens bet", 2026-05-21, https://fintech.global/2026/05/21/sardine-lands-25m-as-national-bank-of-canada-deepens-bet/. news
11. FF News, Sardine launches a dedicated AI research lab and research fellowships, 2026-09-30, https://ffnews.com/news/sardine-launches-dedicated-ai-research-lab-and-375-000-in-research-fellowships-t-0a34fd52. news
12. Crunchbase, Soups Ranjan, Co-Founder and CEO, Sardine (with other founder profiles), https://crunchbase.com/person/soups-ranjan, search results only. news and other
13. Glassdoor, Sardine interview questions (11 ratings), https://www.glassdoor.com/Interview/Sardine-Interview-Questions-E7044956.htm, search summaries only. candidate reports
14. Glassdoor review RVW104125787 (recruiter call, DDoS question), https://www.glassdoor.co.in/Interview/Sardine-Interview-E7044956-RVW104125787.htm, search summary only. candidate report
15. Glassdoor review RVW104154564 (rescheduling, automated rejection), https://www.glassdoor.ca/Interview/Sardine-Interview-E7044956-RVW104154564.htm, search summary only. candidate report
16. Blind, "Sardine / Sardine.AI Interview Experience", 2023-02-16 (older; engineering), https://www.teamblind.com/post/sardine-sardineai-interview-experience-rgbxwnju. candidate report
17. 1point3acres, thread 962809, an engineering onsite in late 2022 (older), https://www.1point3acres.com/bbs/thread-962809-1-1.html, search summary only. candidate report
18. techinterview.org, "Sardine interview guide for fraud and risk engineers", updated 2026-11-10, https://www.techinterview.org/post/3233477936/sardine-interview-guide/. news and other
19. CISA, Advisory AA23-320A, Scattered Spider, updated 2025-07-29, https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a. news and other
20. Okta Security, "Building Confidence in Support Comms with Caller Verify at Okta", 2025-06-18, https://sec.okta.com/articles/2025/06/building-confidence-in-support-comms-with-caller-verify-at-okta/. news and other
21. Okta Security, "Account Recovery, without Password Resets", 2025-12-10, https://sec.okta.com/articles/2025/12/account-recovery-without-password-resets/. news and other
22. Okta Help, "Phishing-resistant authenticator enrollment", https://help.okta.com/oie/en-us/content/topics/identity-engine/authenticators/require-phishing-resistant-authenticator.htm, search results only. news and other
23. Google Workspace Admin Help, "Cancel or transfer events or secondary calendars before deleting a user", updated 2026-12-17, https://knowledge.workspace.google.com/admin/calendar/cancel-or-transfer-events-or-secondary-calendars-before-deleting-a-user?hl=en. news and other
24. Google Calendar Help, "Transfer calendars or events in Google Calendar", https://support.google.com/calendar/answer/78739, search results only. news and other
25. Jamf Pro Documentation, "Updating macOS Using Managed Software Updates", https://learn.jamf.com/r/en-US/jamf-pro-documentation-current/Updating_macOS_Using_Managed_Software_Updates. news and other
26. Fleet, "WWDC 2026: what IT admins need to know", 2026, https://fleetdm.com/articles/wwdc-2026-what-it-admins-need-to-know. news and other
27. Jamf Community, "A modern administrator's guide to macOS 15 update management" and related threads, https://community.jamf.com/tech-thoughts-180/a-modern-administrator-s-guide-to-macos-15-update-management-55810, search results only. news and other
28. Glassdoor, Okta IT Support Engineer and Technical Support Engineer reviews (another employer; older), https://www.glassdoor.ca/Interview/Okta-Interview-E444756-RVW56191702.htm, search summaries only. candidate reports
29. Glassdoor, help desk support interview question pages (DNS and DHCP questions; undated), https://static.glassdoor.com.mx/Interview/help-desk-support-interview-questions-SRCH_KO0,17_IP351.htm, search summaries only. candidate reports
30. Jamf Nation, "What questions to ask job candidates for IT Engineer", https://community.jamf.com/general-discussions-2/what-questions-to-ask-job-candidates-for-it-engineer-24536, search results only. news and other
31. 6figr and Tracxn headcount estimates for Sardine, https://6figr.com/company/sardine, search results only. news and other
32. Sardine, security page, https://www.sardine.ai/security, search results only. employer page
33. SimplyHired copy of a Sardine Deputy CISO posting, https://www.simplyhired.com/job/n6mTfP1tfRCP7_S1zlR2fcG5xO2FPV4ZRbFeDU9em-uHqZhj0C0Zog, search results only. employer page
34. Repository file: research_notes/Employer cards Onebrief to vCluster/sardine.md (the searches run and what they did not find).

The 2 reports probably from 2026: [14] and [15] (dates not shown; inferred from their Glassdoor review numbers, which fall between reviews dated April and June 2026 elsewhere). The other 6 are older or undated.

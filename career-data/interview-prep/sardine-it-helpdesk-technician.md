# Interview Intel: Sardine, IT Helpdesk Technician

**URL:** https://jobs.ashbyhq.com/sardine/bd0c47e6-4d8a-4c3e-84b4-d941dad09c08 (posting [1]; saved copy [2])
**Legitimacy:** High Confidence
**Report:** [168](../reports/168-sardine-2026-12-23.md)
**Tracker:** #168, score 3.0/5, status Applied (as of 2026-12-23); applied 2026-12-23, batch 5 ([4])
**Researched:** 2026-12-23
**Sources:** 3 Glassdoor reviews (search snippets only: Glassdoor returned HTTP 403; its page shows 11 interview ratings), 1 Blind post (2023, read in full), 0 Reddit threads (one search, nothing), 0 LeetCode Discuss posts (not searched), 1 1point3acres or other Mandarin post (late 2022, engineering; snippet only, the site is behind Cloudflare; searches "Sardine 面经" and "Sardine 面试"), 3 other candidate reports (Okta IT and support reviews and help desk question pages, for the role archetype), 5 employer pages, 16 news and other (8 candidate reports in all, 2 of them probably from 2026; none for an IT job at Sardine); plus 4 repository files. Not searched or blocked: Indeed, Comparably, RepVue, Glassdoor full text.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: no report exists for any IT job at Sardine, and the 3 Glassdoor snippets name no IT role, so round content comes from the posting, Sardine's 2025 post on engineer interviews, and IT support reports at other employers.
**Process in one line:** likely a recruiter call, the hiring manager (probably the IT Operations Lead or a Security and IT leader), a practical troubleshooting talk, maybe on a shared screen with AI allowed, then a final talk; about 3 to 4 rounds; time to offer not reported.
**Study first:** [Tools in the posting that you have not used](../../site/subject.html?id=worktools), [Windows accounts, PCs and the IT service desk](../../site/subject.html?id=it-desk), [How to search for a fault, out loud](../../site/subject.html?id=method)
**Biggest risk:** fit: the core asks (Jamf, Okta and Google Workspace administration, 2 to 4 years of Mac helpdesk work) are not in your CV, and the application form asked about two of them.

## The 15-minute version (More important)

- What decides it: owning Sardine's employee IT queue in US hours after a teammate in Germany hands over: triage, remote Mac fixes in Jamf, Okta Verify, passkey and YubiKey setup, an identity check before any account recovery, access requests, Google Workspace, onboarding and offboarding, and approved AI tools to cut repeat tickets (as of 2026-12-22; [1]).
- Pay and hours pass: the US tier is $82,400 to $107,000 plus equity, above your $80,000 floor (as of 2026-12-23; [5]). You must live in Eastern or Central time; the posting names no on-call, shifts, travel, clearance or citizenship rule ([1]).
- Terms: MDM (mobile device management) enrolls, configures and updates company devices remotely; Jamf is the usual one for Macs. Okta is the sign-in service; Okta Verify is its app, and FastPass its passwordless sign-in on a managed device. A passkey or a YubiKey (a hardware key) is a FIDO sign-in that resists phishing, push bombing and SIM swaps (as of 2025-07-29; [19], [22]).
- The one exercise: on Slack, "Lost my phone, locked out of Okta, board deck due in an hour." Verify first: the phone is gone, so challenge a factor that is left, such as FastPass on the managed Mac or a registered YubiKey (Okta's own support calls this Caller Verify). Then issue a short-lived Temporary Access Code, not a temporary password; have the person enroll a new phishing-resistant factor; write the ticket note (as of 2025-12-10; [20], [21]). Why: CISA's 2025 update says attackers pose as employees to get help desks to reset passwords and move MFA (as of 2025-07-29; [19]).
- Second drill: "A Mac failed its update and Jamf shows it out of compliance." macOS 27 removed the old MDM update commands, so updates run through declarative device management (DDM: the Mac gets the plan and applies it itself). Jamf's scheduled install needs macOS 14 or later, and Apple silicon Macs need an escrowed Bootstrap Token (a token stored with Jamf so updates install without the user's password) (as of 2026-12-23; [25], [26]).
- Evidence is thin: no IT report exists for Sardine. Glassdoor shows 11 interview ratings, very negative overall, with complaints about recruiter follow-up ([13] to [15]) [candidate reports only]. Engineer rounds allow AI and search on a shared screen and change the task halfway (as of 2025-06-11; [7]); ask whether the IT round does too.
- Biggest gap: no helpdesk title, and no Jamf, Okta or Google Workspace administration in your CV ([3]). Answer: "I have not run a Mac fleet or an Okta tenant. Much of my work is finding faults in Linux, Kubernetes and data pipelines, and I built the GPT support classifier that cut support processing time 90% at Volvo Cars. The admin consoles would be new; I have studied enrollment, update plans, factor resets and Temporary Access Codes." Say the last part only once it is true.
- Why us: Sardine sells fraud, AML and KYC software to FIS, GoDaddy, Intuit and others; after its 2025 Series C its customers doubled and ARR grew 130%, and National Bank of Canada led a $25M extension in May 2026 ([1], [8], [10]). "Our customers audit us closely," says its application security posting ([5]), so a careful IT desk is part of the product.

## Interview steps, in order (More important)

No round count is reported for IT; one guide guesses 4 or 5 rounds over 2 to 4 weeks for engineers (as of 2026-11-10; [18]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Application screen | Ashby form; two required yes or no questions: MDM on macOS, and Google Workspace administration with an identity provider | None | The core tools | [3] |
| 2 | Recruiter call | Phone or video; length not reported | Recruiter | Background, time zone, pay | [14], [15] [candidate reports only] |
| 3 | Hiring manager | Video; not reported | Probably the IT Operations Lead or a Security and IT leader | Queue judgment, Mac and identity basics | [1] [inferred from JD] |
| 4 | Practical troubleshooting | Not reported for IT; engineer rounds use a full screen share, your own tools and AI, with a change halfway | IT and Security staff | Fault finding out loud, checks, the written fix | [7]; no reports either way for IT |
| 5 | Final talk | Not reported | Security or People | Ownership, remote work | [1] [inferred from JD] |
| 6 | Offer | Not reported | Recruiter | Pay tier and equity | [5] |

- Older engineering reports: a phone screen with a coding question, then a system design and coding onsite, then a recruiter who stopped replying (2023; [16]); a 2022 screen close to a LeetCode Easy question the interviewer wrote ([17]) [candidate reports only; engineers only].

## What each round tests, and how to prepare (More important)

### Recruiter call (More important)
- Reported: a pleasant first call that asked about experience with DDoS attacks (role not shown, probably 2026; [14]); a candidate who chased the recruiter, then got an automated rejection the day before the interview ([15]); a recruiting candidate asked only about availability ([13]) [candidate reports only]. Follow-up depth: not reported.
- Likely [inferred from JD]: "Eastern or Central?"; "Which MDM and identity provider have you supported?"; "Why internal IT after data and AI engineering?" Answer the last with the pull toward hands-on support (`hire-fit`), and say plainly that Jamf and Okta administration are new.

### Hiring manager: queue, identity and access (More important)
Likely questions [inferred from JD], with the follow-ups to expect:
- "9 a.m.: a new hire has no Okta access; an engineer's VPN fails; a manager wants a shared drive for a contractor." Follow-ups: which first and why; what the contractor request needs (approval, group, license, external sharing); what your escalation note says.
- "An employee lost the phone with Okta Verify." Follow-ups: how you verify over Slack or video; why not a temporary password; should help desk roles reset factors at all? Okta's answer: verify, issue a Temporary Access Code, and give the help desk a role "that can't reset passwords or factors" (as of 2025-12-10; [21]).
- "A recurring meeting belongs to someone who left." Follow-ups: the organizer's "Change owner" while the account exists ([24]); the admin transfer before the account is deleted; what does not move (private and past events); the Calendar administrator privilege it needs (as of 2026-12-17; [23]).
- "Walk me through offboarding." Follow-ups: the order (Okta sign-in and sessions first, then the device, licenses, data transfer and equipment), who approves, what record you keep.
- Elsewhere (not Sardine): Okta's own IT Support Engineer loop was a director, then a team panel; a support engineer there was asked how to troubleshoot a customer's Okta login (older; [28]) [candidate reports only].

### Practical troubleshooting (More important)
- No reports either way for IT. If it copies the engineer format, expect a live screen share where the facts change; Sardine values "human communication and problem-solving skills that AI can't replace" ([7]).
- Likely scenarios [inferred from JD]:
  - "On home Wi-Fi the Mac reaches some sites but not Google Drive, and the VPN keeps dropping." Follow-ups: signal versus the internet, DNS answers, the VPN log, the clock, a second network; when you hand it to IT Operations. Help desk candidates elsewhere are asked what DNS and DHCP are and how they help troubleshoot connectivity ([29]) [candidate reports only].
  - The failed update. Follow-ups: pending and failed commands on the device record; a stuck "Pending" usually means the Mac is offline or has an APNs problem (Apple's push service, which wakes the Mac for MDM); "AppleSiliconNoEscrowKey" means no escrowed Bootstrap Token ([27]); battery, disk space and user deferrals ([25]).
  - "Set up a new hire's YubiKey and passkey." Follow-ups: why FIDO resists phishing ([19]); Okta can require a passkey or FastPass before any other factor, and an enrolled YubiKey can enroll a new device ([22]).
- Mac admins on Jamf Nation suggest MDM-agnostic questions plus specific troubleshooting cases ([30]). Say each step aloud: symptom, scope, last change, test, fix, confirm with the user, write the guide.

### AI in support work (More important)
- The posting asks you to use AI to explore causes, verify it against documentation and tests, keep sensitive employee data out of prompts, and find patterns in anonymized ticket summaries ([1]).
- Likely [inferred from JD]: "How would you use AI on this ticket?" Follow-ups: what you strip before pasting (names, emails, serial numbers, tokens in screenshots); how you check the answer (vendor docs, a test Mac); how a fix becomes a self-service guide. This is your strongest area: the Volvo Cars support classifier, a LangGraph chatbot that answers support requests, and local LLMs for secure inference ([3]).

### Final talk (Less important)
- Nothing reported. Use the culture lines below and the five questions.

## Values and the behavioral round (Less important)

- No named value list (as of 2026-12-23; [6]). Each posting's culture lines: "We hire talented, self-motivated individuals with extreme ownership and high growth orientation"; "We value performance and not hours worked"; remote-first, "flexible within your country, not borderless" (as of 2026-12-22; [1]). Mission: "to stop financial crime" ([6]).
- This job's bar: "stay with each request until the employee confirms it's resolved"; document what you tried; protect sensitive information ([1]). Behavioral questions: not reported.
- Stories: extreme ownership: [Data Accuracy] Lost rows in the Proptimal extraction pipeline (40 to all 301 rows); AI with checks: [Efficiency] Support processing time at Volvo Cars; sensitive data: local LLMs for secure inference ([3]); patience over a screen share: still needed in the story bank (real events only).

## Company facts (Less important; the first three bullets More important)

- (More important) Product: "the leading agentic risk platform for fighting financial crime": fraud prevention, AML and KYC, using a consortium of 6 billion+ devices, 800 million consumers and 3 million businesses; customers include FIS, GoDaddy, Intuit, Edward Jones, ZoomInfo and Checkout.com (as of 2026-12-22; [1]); AI agents for KYC, sanctions, merchant risk and disputes ([8]).
- (More important) Team: Security and IT has three open jobs: this one, a GRC Security Analyst and an Application Security Engineer (as of 2026-12-23; [5]). You work with IT Operations, Security and People ([1]). The GRC posting runs SOC 2 Type II and "our PCI DSS and FedRAMP programs", and works with IT ([5]).
- (More important) Money: a $70M Series C led by Activant Capital (2025-02-11; [9]); afterwards customers doubled, ARR grew 130%, 300+ enterprises in 70 countries ([8]); a $25M extension led by National Bank of Canada, $170M in all (2026-05-21; [10]).
- 2026: Sardine AI Labs and five fellowships; an early card foundation model raised fraud detection accuracy 68% for consumer card issuers (2026-09-30; [11]); a Leader in The Forrester Wave: Financial Crime Management Solutions, Q3 2026 (site banner, as of 2026-12-23; [6]).
- Size: 36 open jobs in 10 departments ([5]); third-party estimates of about 244 to 395 staff ([31]).
- Leaders: CEO and co-founder Soups Ranjan (formerly head of financial crime at Revolut and head of risk at Coinbase); co-founders Aditya Goel (COO) and Zahid Shaikh; founded 2020 ([11], [12]). No layoffs or acquisitions found for 2025 or 2026 ([32]).

## Five questions to ask (More important)

1. "How does the handover with the teammate in Germany work, and who owns a ticket that spans both days?" [1]
2. "What identity check comes before an account recovery, and can the helpdesk role reset factors or only issue Temporary Access Codes?" [20], [21]
3. "Are the Macs all on DDM update plans in Jamf now that macOS 27 dropped the old commands? What breaks most often?" [25], [26]
4. "Which AI tools are approved, and how are ticket summaries anonymized?" [1]
5. "What does the helpdesk own in the SOC 2, PCI DSS and FedRAMP evidence, such as offboarding times? Would this job touch any system inside the FedRAMP boundary?" [5]

Ask the recruiter first whether there is a hands-on round and whether AI tools are allowed in it ([7]).

## Site topics to study for this job (More important)

Study sheet for the job family: [IT technician or IT analyst, as at a county](../../site/prepare.html?job=it-gov); second, [Support engineer at a software company](../../site/prepare.html?job=support)

- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools` (Jamf, Okta, Google Workspace); [Windows accounts, PCs and the IT service desk](../../site/subject.html?id=it-desk) `it-desk` (ticket order, sign-in failures, the identity check before a reset; written for Windows, but the logic carries over).
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method`; [It stops halfway, fails sometimes, or works only here](../../site/subject.html?id=patterns) `patterns`; [Networking in short](../../site/subject.html?id=net-short) `net-short`; [DNS](../../site/subject.html?id=dns) `dns`; [Network commands](../../site/subject.html?id=net-tools) `net-tools`.
- More important: [Sign-in: OAuth, OpenID Connect, SAML and tokens](../../site/subject.html?id=signin) `signin` (SSO and SCIM behind app access and offboarding); [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`; [AI at work: use cases, value and rules](../../site/subject.html?id=ai-biz) `ai-biz`.
- More important: [First reply, updates and handover](../../site/subject.html?id=reply) `reply`; [Written answers and ticket exercises](../../site/subject.html?id=writing) `writing`; [Explain it in plain words](../../site/subject.html?id=explain) `explain`; [The interviewer plays the customer](../../site/subject.html?id=roleplay) `roleplay`.
- More important: [A new kind of job, less pay, or "overqualified"](../../site/subject.html?id=hire-fit) `hire-fit`; [The recruiter call](../../site/subject.html?id=recruiter) `recruiter`; [Tell me about yourself](../../site/subject.html?id=hire-intro) `hire-intro`; [Why this job, and why them?](../../site/subject.html?id=why) `why`; [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`; [Your questions to them](../../site/subject.html?id=questions) `questions`.
- Less important: [Fintech: payments, lending, identity and insurance](../../site/subject.html?id=ind-fin) `ind-fin` (what Sardine's customers buy; account takeover numbers); [Security and identity](../../site/subject.html?id=ind-sec) `ind-sec` (what SOC 2 proves); [What happens when you open a website](../../site/subject.html?id=open) `open`; [Operating system basics](../../site/subject.html?id=os) `os`; [Log files and small scripts](../../site/subject.html?id=scripts) `scripts`; [Mobile apps](../../site/subject.html?id=mobile) `mobile`; [Support interviews, round by round](../../site/subject.html?id=rounds-support) `rounds-support`; [Thank-you notes and follow-up](../../site/subject.html?id=hire-follow) `hire-follow`.
- Can skip: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`. Evidence: Sardine dropped LeetCode-style puzzles even for engineers in June 2025 ([7]); the posting names no coding ([1]); the only puzzle reports are 2022 and 2023 engineering jobs ([16], [17]).

Missing from the site:
- Mac fleet work in Jamf: Apple Business Manager enrollment, smart groups, configuration profiles, Self Service, FileVault keys, the Bootstrap Token, DDM updates after macOS 27. A site search finds no "Jamf", "FileVault" or "Bootstrap Token"; MDM appears only for Microsoft Intune (2026-12-23).
- Okta for a help desk: Okta Verify, FastPass, passkeys and YubiKeys, factor resets, Temporary Access Codes, group rules and app assignment. No "YubiKey" or "Temporary Access Code" on the site (2026-12-23).
- Google Workspace administration: groups, shared drive roles, licenses, and moving Calendar and Drive data when someone leaves. No "shared drive" on the site (2026-12-23).
- Onboarding and offboarding runbooks, and the audit record they leave. No "offboarding" on the site (2026-12-23).
- Mac network tools (Wireless Diagnostics, `networkQuality`, `scutil --dns`); `net-tools` covers curl, dig and traceroute (2026-12-23).
- Device intelligence, Sardine's core product: `ind-fin` covers identity fraud and account takeover, but not device intelligence or consortium data (2026-12-23).

## Gaps and how to answer them (Less important)

- 2 to 4 years of Mac helpdesk (required; missing, [3]): "My support work was automation for support teams, not a desk." Then the Volvo Cars classifier, the support chatbot, and Kubernetes operations with logging and metrics ([3]).
- Google Workspace administration and MDM (required; missing, [3]): use the `worktools` answer; read the Jamf update guide ([25]) and Google's transfer steps ([23]) first.
- Network troubleshooting (required; partial, [3]): practice a home Wi-Fi and VPN walk-through out loud.
- Recruiter silence ([15], [16]): follow up once a week, briefly (`hire-follow`).

## Sources (Can skip)

Compiled from research_notes/Employer cards Onebrief to vCluster/sardine.md (researched 2026-12-23). Pages read 2026-12-23 unless noted. Glassdoor returned HTTP 403; its facts come from search snippets.

1. Sardine, "IT Helpdesk Technician", Ashby, https://jobs.ashbyhq.com/sardine/bd0c47e6-4d8a-4c3e-84b4-d941dad09c08, published 2026-12-22, read through [2] and [5]. employer page
2. Repository file: career-data/jds/168-2026-12-23_sardine_it-helpdesk-technician.md (saved copy of [1]).
3. Repository file: career-data/reports/168-sardine-2026-12-23.md (evaluation report).
4. Repository file: career-data/data/applications.md, row 168 (tracker).
5. Sardine, Ashby public posting API (36 postings with pay tiers, including the GRC Security Analyst and Application Security Engineer), https://api.ashbyhq.com/posting-api/job-board/sardine?includeCompensation=true. employer page
6. Sardine, careers page, https://www.sardine.ai/careers. employer page
7. Sardine engineering blog, "Reimagining Technical Interviews in the Age of AI", 2025-06-11, https://www.sardine.ai/engineering/reimagining-technical-interviews-in-the-age-of-ai. employer page
8. Sardine, Series C page (header dated 2026-02-11), https://www.sardine.ai/blog/series-c-announcement. employer page
9. Business Wire, Sardine raises $70M, 2025-02-11, https://www.businesswire.com/news/home/20250211169372/en, search results only. news
10. FinTech Global, "Sardine lands $25m as National Bank of Canada deepens bet", 2026-05-21, https://fintech.global/2026/05/21/sardine-lands-25m-as-national-bank-of-canada-deepens-bet/. news
11. FF News, Sardine launches an AI research lab and fellowships, 2026-09-30, https://ffnews.com/news/sardine-launches-dedicated-ai-research-lab-and-375-000-in-research-fellowships-t-0a34fd52. news
12. Crunchbase and other founder profiles, https://crunchbase.com/person/soups-ranjan, search results only. news and other
13. Glassdoor, Sardine interview questions (11 ratings), https://www.glassdoor.com/Interview/Sardine-Interview-Questions-E7044956.htm, snippets only. candidate reports
14. Glassdoor review RVW104125787, https://www.glassdoor.co.in/Interview/Sardine-Interview-E7044956-RVW104125787.htm, snippet only. candidate report
15. Glassdoor review RVW104154564, https://www.glassdoor.ca/Interview/Sardine-Interview-E7044956-RVW104154564.htm, snippet only. candidate report
16. Blind, "Sardine / Sardine.AI Interview Experience", 2023-02-16 (older), https://www.teamblind.com/post/sardine-sardineai-interview-experience-rgbxwnju. candidate report
17. 1point3acres, thread 962809, late 2022 (older), https://www.1point3acres.com/bbs/thread-962809-1-1.html, snippet only. candidate report
18. techinterview.org, Sardine interview guide, updated 2026-11-10, https://www.techinterview.org/post/3233477936/sardine-interview-guide/. news and other
19. CISA, Advisory AA23-320A, Scattered Spider, updated 2025-07-29, https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a. news and other
20. Okta Security, Caller Verify at Okta, 2025-06-18, https://sec.okta.com/articles/2025/06/building-confidence-in-support-comms-with-caller-verify-at-okta/. news and other
21. Okta Security, "Account Recovery, without Password Resets", 2025-12-10, https://sec.okta.com/articles/2025/12/account-recovery-without-password-resets/. news and other
22. Okta Help, phishing-resistant authenticator enrollment, https://help.okta.com/oie/en-us/content/topics/identity-engine/authenticators/require-phishing-resistant-authenticator.htm, search results only. news and other
23. Google Workspace Admin Help, transfer events before deleting a user, updated 2026-12-17, https://knowledge.workspace.google.com/admin/calendar/cancel-or-transfer-events-or-secondary-calendars-before-deleting-a-user?hl=en. news and other
24. Google Calendar Help, transfer calendars or events, https://support.google.com/calendar/answer/78739, search results only. news and other
25. Jamf Pro Documentation, "Updating macOS Using Managed Software Updates", https://learn.jamf.com/r/en-US/jamf-pro-documentation-current/Updating_macOS_Using_Managed_Software_Updates. news and other
26. Fleet, "WWDC 2026: what IT admins need to know", 2026, https://fleetdm.com/articles/wwdc-2026-what-it-admins-need-to-know. news and other
27. Jamf Community, macOS update management guide and threads, https://community.jamf.com/tech-thoughts-180/a-modern-administrator-s-guide-to-macos-15-update-management-55810, search results only. news and other
28. Glassdoor, Okta IT Support Engineer and Technical Support Engineer reviews (another employer; older), https://www.glassdoor.ca/Interview/Okta-Interview-E444756-RVW56191702.htm, snippets only. candidate reports
29. Glassdoor, help desk interview question pages (undated), https://static.glassdoor.com.mx/Interview/help-desk-support-interview-questions-SRCH_KO0,17_IP351.htm, snippets only. candidate reports
30. Jamf Nation, questions to ask IT Engineer candidates, https://community.jamf.com/general-discussions-2/what-questions-to-ask-job-candidates-for-it-engineer-24536, search results only. news and other
31. 6figr and Tracxn headcount estimates, https://6figr.com/company/sardine, search results only. news and other
32. Repository file: research_notes/Employer cards Onebrief to vCluster/sardine.md (the searches run and what they did not find).

The 2 reports probably from 2026: [14] and [15] (undated; their Glassdoor review numbers fall between reviews dated April and June 2026). The other 6 are older or undated.

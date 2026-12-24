# Interview Intel: Sardine, IT Helpdesk Technician

**URL:** https://jobs.ashbyhq.com/sardine/bd0c47e6-4d8a-4c3e-84b4-d941dad09c08 (posting [1]; saved copy [2])
**Legitimacy:** High Confidence
**Report:** [168](../reports/168-sardine-2026-12-23.md)
**Tracker:** #168, score 3.0/5, status Applied (as of 2026-12-23); applied 2026-12-23, batch 5 ([4])
**Researched:** 2026-12-23
**Sources:** 3 Glassdoor reviews (snippets only: Glassdoor blocks automated reading; a snippet showed 11 interview ratings), 1 Blind post (2023; not re-read: blocked), 0 Reddit threads (one search, nothing), 0 LeetCode Discuss posts (not searched), 1 1point3acres or other Mandarin post (2022, engineering, snippet only; searches "Sardine 面经" and "Sardine 面试"), 3 other candidate reports (Okta and help desk reviews, for the role archetype), 7 employer pages, 16 news and other (8 candidate reports in all, 2 probably from 2026; none for an IT job at Sardine); plus 4 repository files. Not searched or blocked: Indeed, Comparably, RepVue, Glassdoor full text, 1point3acres pages (Cloudflare).
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: no report exists for any IT job at Sardine; round content comes from the posting, Sardine's 2025 post on engineer interviews, and IT support reports at other employers.
**Process in one line:** likely a recruiter call, the hiring manager (probably the IT Operations Lead), a practical troubleshooting talk, maybe on a shared screen with AI allowed, then a final talk; about 3 to 4 rounds; time to offer not reported.
**Study first:** [Tools in the posting that you have not used](../../site/subject.html?id=worktools), [Windows accounts, PCs and the IT service desk](../../site/subject.html?id=it-desk), [How to search for a fault, out loud](../../site/subject.html?id=method)
**Biggest risk:** fit: the core asks (Jamf, Okta and Google Workspace administration, 2 to 4 years of Mac helpdesk work) are not in your CV, and the application form asked about two of them.

## The 15-minute version (More important)

- What decides it: owning the employee IT queue in US hours after a teammate in Germany hands over: remote Mac fixes in Jamf, Okta and YubiKey sign-in help with an identity check before any recovery, access and Google Workspace requests, onboarding and offboarding, and AI to cut repeat tickets (as of 2026-12-22; [1]).
- Pay, hours and level: the US tier is $82,400 to $107,000 plus equity, above your $80,000 floor (as of 2026-12-23; [5]). You must live in Eastern or Central time; no on-call, shifts or travel rule is named. It asks 2 to 4 years of helpdesk, below your level: read A new kind of job, less pay, or "overqualified" (as of 2026-12-23; [1]).
- Terms: MDM (mobile device management) enrolls, configures and updates company devices remotely; Jamf is the usual one for Macs. Okta is the sign-in service; Okta Verify is its app, and FastPass its passwordless sign-in on a managed device. A passkey or a YubiKey (a hardware key) is a FIDO sign-in that resists phishing (as of 2025-07-29; [19], [22]).
- The one exercise: on Slack, "Lost my phone, locked out of Okta, board deck due in an hour." Verify first with a factor that is left, such as FastPass on the managed Mac or a registered YubiKey (Okta calls this Caller Verify); then a short-lived Temporary Access Code, not a temporary password; then a new phishing-resistant factor and the ticket note (as of 2025-12-10; [20], [21]). Why: attackers pose as employees to get help desks to reset passwords and move MFA (CISA, as of 2025-07-29; [19]).
- Second drill: "A Mac failed its update and is out of compliance in Jamf." macOS 27 removed the old MDM update commands; updates now use declarative device management (DDM: the Mac gets the plan and applies it itself), which in Jamf needs macOS 14 or later, plus an escrowed Bootstrap Token on Apple silicon (stored with Jamf so updates install without the user's password) (as of 2026-12-23; [25], [26]).
- Evidence is thin: no Sardine IT report exists; Glassdoor's interview ratings are very negative, with complaints about recruiter follow-up (snippets, as of 2026-12-23; [13] to [15]) [candidate reports only]. Ask whether the IT round, like the engineer one, allows AI on a shared screen (as of 2025-06-11; [7]).
- Biggest gap: no helpdesk title and no Jamf, Okta or Google Workspace administration in your CV (as of 2026-12-23; [3]); two required yes or no form questions (MDM for macOS; Google Workspace with an identity provider) may screen applications out [inferred]. Answer: "I have not run a Mac fleet or an Okta tenant. Much of my work is finding faults in Linux, Kubernetes and data pipelines, and my GPT support classifier cut support processing time 90% at Volvo Cars. I have studied enrollment, update plans, factor resets and Temporary Access Codes." Say the last part only once it is true.
- Why us: Sardine sells fraud, AML and KYC software to FIS, GoDaddy, Intuit and others; after its 2025 Series C, customers doubled and ARR grew 130%, and National Bank of Canada led a $25M extension in May 2026 (as of 2026-12-22; [1], [8], [10]). "Our customers audit us closely" (as of 2026-12-23; [5]): a careful IT desk is part of the product.

## Interview steps, in order (More important)

No round count is reported for IT; one guide guesses 4 or 5 rounds over 2 to 4 weeks for engineers (as of 2026-11-10; [18]).

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Application screen | Ashby form; two required yes or no questions (MDM on macOS; Google Workspace administration with an identity provider) | None | The core tools | [3] |
| 2 | Recruiter call | Phone or video; length not reported | Recruiter | Background, time zone, pay | [14], [15] (probably May 2026) [candidate reports only] |
| 3 | Hiring manager | Video; not reported | Probably the IT Operations Lead | Queue judgment, Mac and identity basics | [1] [inferred from JD] |
| 4 | Practical troubleshooting | Not reported for IT; engineers get a full screen share, their own tools and AI, and a change halfway | IT and Security staff | Fault finding out loud | [7]; no reports either way for IT |
| 5 | Final talk | Not reported | Security or People | Ownership, remote work | [inferred from JD] |
| 6 | Offer | Not reported | Recruiter | Pay tier, equity | [5] |

- The only Sardine reports with rounds in search snippets are older engineering ones: coding, then system design and coding (2023; [16]; 2022; [17]); an earlier read of Glassdoor also listed a five-step Software Engineer report from July 2026 (not re-read: blocked; [13]) [candidate reports only].

## What each round tests, and how to prepare (More important)

### Recruiter call (More important)
- Reported: a pleasant first call that asked about experience with DDoS attacks (probably May 2026, for a DevOps Engineer job by an earlier read, not re-read: blocked; [14]); a candidate who chased the recruiter and then got an automated rejection the day before the interview ([15]); a recruiting candidate asked about availability ([13]) [candidate reports only]. Follow-up depth: not reported.
- Likely [inferred from JD]: "Eastern or Central?"; "Which MDM and identity provider have you supported?"; "Why internal IT after data and AI engineering?" (use `why`).

### Hiring manager: queue, identity and access (More important)
Likely questions [inferred from JD], with the follow-ups to expect:
- "9 a.m.: a new hire has no Okta access, an engineer's VPN fails, a manager wants a shared drive for a contractor." Follow-ups: which first and why; what the contractor needs (approval, group, license, external sharing); your escalation note.
- "An employee lost the phone with Okta Verify." Follow-ups: how you verify over Slack or video; why no temporary password; should help desk roles reset factors at all? Okta's own advice: verify, issue a Temporary Access Code, and give the help desk a role "that can't reset passwords or factors" (as of 2025-12-10; [21]).
- "A recurring meeting belongs to someone who left." Follow-ups: the organizer's "Change owner" while the account exists ([24]); the admin transfer before deletion, which skips private and past events and needs the Calendar administrator privilege (as of 2026-12-17; [23]).
- "Walk me through offboarding." Follow-ups: the order (Okta sign-in and sessions first, then device, licenses, data, equipment), who approves, what record you keep.
- Elsewhere (not Sardine): Okta's IT Support Engineer loop was a director, then a team panel; a support engineer there was asked how to troubleshoot a customer's Okta login (undated; review numbers suggest 2021 or 2022; [28]) [candidate reports only].

### Practical troubleshooting (More important)
- No reports either way for IT. If it copies the engineer format, expect a live screen share where the facts change; Sardine values "human communication and problem-solving skills that AI can't replace" ([7]).
- Likely scenarios [inferred from JD]:
  - "On home Wi-Fi the Mac reaches some sites but not Google Drive, and the VPN keeps dropping." Follow-ups: signal versus the internet, DNS answers, the VPN log, the clock, a second network; when to hand it to IT Operations. Help desk candidates elsewhere are asked what DNS and DHCP are and how they help troubleshoot connectivity (undated; [29]) [candidate reports only].
  - The failed update. Follow-ups: pending and failed commands on the device record; a stuck "Pending" usually means the Mac is offline or has an APNs problem (Apple's push service, which wakes the Mac for MDM); "AppleSiliconNoEscrowKey" means no escrowed Bootstrap Token ([27]); battery, disk space, user deferrals ([25]).
  - "Set up a new hire's YubiKey and passkey." Follow-ups: why FIDO resists phishing ([19]); Okta can require a passkey or FastPass before other factors, and an enrolled YubiKey can enroll a new device ([22]).
- Jamf Nation hiring threads favor MDM-agnostic troubleshooting cases ([30]). Say each step aloud: symptom, scope, last change, test, fix, confirm, write the guide.

### AI in support work (More important)
- The posting: AI to explore causes, checked against docs and tests, with no sensitive employee data in prompts ([1]).
- Likely [inferred from JD]: "How would you use AI on this ticket?" Follow-ups: what you strip before pasting (names, emails, serial numbers, tokens in screenshots); how you check the answer (vendor docs, a test Mac); how a fix becomes a self-service guide. Your strongest area: the Volvo Cars support classifier, a LangGraph chatbot that answers support requests, and local LLMs for secure inference ([3]).

### Final talk (Less important)
- Nothing reported; use the culture lines below and your questions.

## Values and the behavioral round (Less important)

- No named value list (as of 2026-12-23; [6]). Each posting's culture lines: self-motivated people with extreme ownership and a drive to grow; performance counts, not hours worked; remote-first, but within your own country (as of 2026-12-22; [1]). Mission: "to stop financial crime" ([6]).
- This job's bar: "stay with each request until the employee confirms it's resolved"; document what you tried; protect sensitive information ([1]). Behavioral questions: not reported.
- Stories: extreme ownership: [Data Accuracy] Lost rows in the Proptimal extraction pipeline (40 to all 301 rows); AI with checks: [Efficiency] Support processing time at Volvo Cars; sensitive data: local LLMs for secure inference ([3]); patience over a screen share: still needed in the story bank (real events only).

## Company facts (Less important; the first three bullets More important)

- (More important) Product: an agentic risk platform for fighting financial crime, in its own words the leader: fraud prevention, AML and KYC on data shared by its customers (a consortium). Sardine's own numbers differ: the posting says 6 billion+ devices, 800 million consumers and 3 million businesses ([1]); its home page says 622.5 million consumers and 2.2 million businesses ([33]), and its device page 8.8 billion+ devices ([34]) (all read 2026-12-23). Customers include FIS, GoDaddy, Intuit, Edward Jones, ZoomInfo and Checkout.com ([1]); AI agents for KYC, sanctions, merchant risk and disputes ([8]).
- (More important) Team: Security and IT has three open jobs: this one, a GRC Security Analyst and an Application Security Engineer (as of 2026-12-23; [5]); you work with IT Operations, Security and People ([1]). The GRC job runs SOC 2 Type II controls and supports the PCI DSS and FedRAMP programs, working with IT ([5]).
- (More important) Money: a $70M Series C led by Activant Capital (2025-02-11; [9]); since then customers doubled and ARR grew 130%, with 300+ enterprises in 70 countries ([8]); a $25M extension led by National Bank of Canada, $170M in all (2026-05-21; [10]).
- 2026: Sardine AI Labs and five fellowships; an early card model raised fraud detection accuracy 68% for consumer card issuers (2026-09-30; [11]); named a Leader in a Forrester Wave for financial crime software, Q3 2026 (site banner; [6]).
- Size: 36 open jobs in 9 departments and 10 teams (as of 2026-12-23; [5]); third-party estimates of about 244 to 395 staff ([31]).
- Leaders: CEO and co-founder Soups Ranjan (formerly head of financial crime at Revolut and head of risk at Coinbase); co-founders Aditya Goel (COO) and Zahid Shaikh; founded 2020 ([11], [12]). No 2025 or 2026 layoffs or acquisitions found ([32]).

## Five questions to ask (More important)

1. "How does the handover with the teammate in Germany work, and who owns a ticket that spans both days?" [1]
2. "What identity check comes before an account recovery, and can the helpdesk role reset factors or only issue Temporary Access Codes?" [20], [21]
3. "Are the Macs all on DDM update plans in Jamf now that macOS 27 dropped the old commands? What breaks most often?" [25], [26]
4. "Which AI tools are approved, and how are ticket summaries anonymized?" [1]
5. "What does the helpdesk own in the SOC 2, PCI DSS and FedRAMP evidence, such as offboarding times? Would this job touch any system inside the FedRAMP boundary?" [5]

Ask the recruiter first whether there is a hands-on round and whether AI tools are allowed in it ([7]).

## Site topics to study for this job (More important)

Study sheet for the job family: [IT technician or IT analyst, as at a county](../../site/prepare.html?job=it-gov); second, [Support engineer at a software company](../../site/prepare.html?job=support)

- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools` (Jamf, Okta, Google Workspace); [Windows accounts, PCs and the IT service desk](../../site/subject.html?id=it-desk) `it-desk` (ticket order and the identity check before a reset; Windows, but the logic carries over).
- More important: [Access lifecycle: joiners, movers and leavers](../../site/subject.html?id=access-life) `access-life`: onboarding and offboarding, a leaver checklist in order, and the record an auditor checks; [Patch management: rings, pilots and compliance](../../site/subject.html?id=patch) `patch`: failed Mac updates in Jamf and getting Macs back into compliance.
- More important: [How to search for a fault, out loud](../../site/subject.html?id=method) `method`, [What happens when you open a website](../../site/subject.html?id=open) `open`, [TCP, UDP and ports](../../site/subject.html?id=tcp) `tcp`, [DNS](../../site/subject.html?id=dns) `dns`, [Network commands](../../site/subject.html?id=net-tools) `net-tools`.
- More important: [How sign-in works: Google login, company login and tokens](../../site/subject.html?id=signin) `signin` (SSO and SCIM behind app access and offboarding); [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`; [AI at work: use cases, value and rules](../../site/subject.html?id=ai-biz) `ai-biz`.
- More important: [Write to a customer: first reply, updates, handover](../../site/subject.html?id=reply) `reply`, [Explain it in plain words, and train a customer](../../site/subject.html?id=explain) `explain`, [The interviewer plays the customer](../../site/subject.html?id=roleplay) `roleplay`.
- More important: [Why this job, why them, and why you?](../../site/subject.html?id=why) `why`, [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay` (the US tier starts at $82,400, near your floor), [The recruiter call: tell me about yourself](../../site/subject.html?id=recruiter) `recruiter`, [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`, [Your questions at the end, and the follow-up](../../site/subject.html?id=questions) `questions`.
- Less important: [Identity fraud and verification checks](../../site/subject.html?id=id-fraud) `id-fraud`: device and behavior signals, which are Sardine's product; no round is known to test them.
- Less important: [Fintech: payments, lending, identity and insurance](../../site/subject.html?id=ind-fin) `ind-fin` (what Sardine's customers buy; account takeover numbers), [Security and identity](../../site/subject.html?id=ind-sec) `ind-sec` (what SOC 2 proves), [Log files, scripts and SRE coding tasks](../../site/subject.html?id=scripts) `scripts`.
- Can skip: [Algorithm puzzles and small functions](../../site/subject.html?id=code-puzzle) `code-puzzle`. Evidence: Sardine dropped LeetCode-style puzzles even for engineers in June 2025 ([7]); the posting names no coding ([1]); the only puzzle reports are 2022 and 2023 engineering jobs ([16], [17]).

Missing from the site:
- Mac fleet work in Jamf beyond updates: enrollment, smart groups, configuration profiles, Self Service and FileVault keys. The site covers enforced updates and the bootstrap token.
- Okta for a help desk: Okta Verify, FastPass, YubiKeys, factor resets, Temporary Access Codes and group rules. The site covers what Okta does when an account is deactivated, suspended or deleted.
- Mac network tools (Wireless Diagnostics, networkQuality, scutil --dns). The site covers curl, dig and traceroute.

## Gaps and how to answer them (Less important)

- 2 to 4 years of Mac helpdesk (required; missing, [3]): "My support work was automation for support teams, not a desk." Then the Volvo Cars classifier, the support chatbot, and Kubernetes operations with logging and metrics ([3]).
- Google Workspace administration and MDM (required; missing, [3]): use the `worktools` answer; read the Jamf update guide ([25]) and Google's transfer steps ([23]) first.
- Network troubleshooting (required; partial, [3]): practice a home Wi-Fi and VPN walk-through out loud.
- Recruiter silence ([15], [16]): follow up once a week, briefly (`questions`).

## Sources (Can skip)

Compiled from [research_notes/Employer cards Onebrief to vCluster/sardine.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20cards%20Onebrief%20to%20vCluster/sardine.md) (researched 2026-12-23). Pages read 2026-12-23 unless noted; Glassdoor facts come from search snippets.

1. Sardine, "IT Helpdesk Technician", Ashby, https://jobs.ashbyhq.com/sardine/bd0c47e6-4d8a-4c3e-84b4-d941dad09c08, published 2026-12-22, read through [2] and [5]. employer page
2. Repository file: career-data/jds/168-2026-12-23_sardine_it-helpdesk-technician.md (saved copy of [1]).
3. Repository file: career-data/reports/168-sardine-2026-12-23.md (evaluation report).
4. Repository file: career-data/data/applications.md, row 168 (tracker).
5. Sardine, Ashby public posting API (36 postings with pay tiers), https://api.ashbyhq.com/posting-api/job-board/sardine?includeCompensation=true. employer page
6. Sardine, careers page, https://www.sardine.ai/careers. employer page
7. Sardine engineering blog, "Reimagining Technical Interviews in the Age of AI", 2025-06-11, https://www.sardine.ai/engineering/reimagining-technical-interviews-in-the-age-of-ai. employer page
8. Sardine, Series C page (header dated 2026-02-11), https://www.sardine.ai/blog/series-c-announcement. employer page
9. Business Wire, Sardine raises $70M, 2025-02-11, https://www.businesswire.com/news/home/20250211169372/en, search results only. news
10. FinTech Global, Sardine lands $25m, 2026-05-21, https://fintech.global/2026/05/21/sardine-lands-25m-as-national-bank-of-canada-deepens-bet/. news
11. FF News, Sardine AI research lab, 2026-09-30, https://ffnews.com/news/sardine-launches-dedicated-ai-research-lab-and-375-000-in-research-fellowships-t-0a34fd52. news
12. Crunchbase and other founder profiles, https://crunchbase.com/person/soups-ranjan, search results only. news and other
13. Glassdoor, Sardine interview page (11 ratings), https://www.glassdoor.com/Interview/Sardine-Interview-Questions-E7044956.htm, snippets only. candidate reports
14. Glassdoor review RVW104125787, https://www.glassdoor.co.in/Interview/Sardine-Interview-E7044956-RVW104125787.htm, snippet only. candidate report
15. Glassdoor review RVW104154564, https://www.glassdoor.ca/Interview/Sardine-Interview-E7044956-RVW104154564.htm, snippet only. candidate report
16. Blind, Sardine interview experience, 2023-02-16 (older), https://www.teamblind.com/post/sardine-sardineai-interview-experience-rgbxwnju. candidate report
17. 1point3acres, thread 962809, late 2022 (older), https://www.1point3acres.com/bbs/thread-962809-1-1.html, snippet only. candidate report
18. techinterview.org, Sardine interview guide, updated 2026-11-10, https://www.techinterview.org/post/3233477936/sardine-interview-guide/. news and other
19. CISA, Advisory AA23-320A, updated 2025-07-29, https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a. news and other
20. Okta Security, Caller Verify, 2025-06-18, https://sec.okta.com/articles/2025/06/building-confidence-in-support-comms-with-caller-verify-at-okta/. news and other
21. Okta Security, account recovery without password resets, 2025-12-10, https://sec.okta.com/articles/2025/12/account-recovery-without-password-resets/. news and other
22. Okta Help, phishing-resistant enrollment, https://help.okta.com/oie/en-us/content/topics/identity-engine/authenticators/require-phishing-resistant-authenticator.htm, search results only. news and other
23. Google Workspace Admin Help, transfer events before deleting a user, updated 2026-12-17, https://knowledge.workspace.google.com/admin/calendar/cancel-or-transfer-events-or-secondary-calendars-before-deleting-a-user?hl=en. news and other
24. Google Calendar Help, transfer events, https://support.google.com/calendar/answer/78739, search results only. news and other
25. Jamf Pro Documentation, managed software updates, https://learn.jamf.com/r/en-US/jamf-pro-documentation-current/Updating_macOS_Using_Managed_Software_Updates. news and other
26. Fleet, WWDC 2026 for IT admins, 2026, https://fleetdm.com/articles/wwdc-2026-what-it-admins-need-to-know. news and other
27. Jamf Community, update management threads, https://community.jamf.com/tech-thoughts-180/a-modern-administrator-s-guide-to-macos-15-update-management-55810, search results only. news and other
28. Glassdoor, Okta IT and support reviews (another employer; older), https://www.glassdoor.ca/Interview/Okta-Interview-E444756-RVW56191702.htm, snippets only. candidate reports
29. Glassdoor, help desk question pages (undated), https://static.glassdoor.com.mx/Interview/help-desk-support-interview-questions-SRCH_KO0,17_IP351.htm, snippets only. candidate reports
30. Jamf Nation, questions for IT Engineer candidates, https://community.jamf.com/general-discussions-2/what-questions-to-ask-job-candidates-for-it-engineer-24536, search results only. news and other
31. 6figr and Tracxn headcount estimates, https://6figr.com/company/sardine, search results only. news and other
32. Repository file: [research_notes/Employer cards Onebrief to vCluster/sardine.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20cards%20Onebrief%20to%20vCluster/sardine.md) (searches run and what they did not find).
33. Sardine, home page, https://www.sardine.ai/, read 2026-12-23. employer page
34. Sardine, Device Intelligence page, https://www.sardine.ai/device-intelligence, read 2026-12-23. employer page

The 2 reports probably from 2026: [14] and [15] (undated; their Glassdoor review numbers fall between reviews dated April and June 2026). The other 6 are older or undated.

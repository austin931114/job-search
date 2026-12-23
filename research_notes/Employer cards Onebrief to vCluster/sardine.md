# Sardine, IT Helpdesk Technician (tracker #168): research notes for the interview card

Researched 2026-12-23. Inputs read: `career-data/reports/168-sardine-2026-12-23.md`, `career-data/jds/168-2026-12-23_sardine_it-helpdesk-technician.md`. Posting: https://jobs.ashbyhq.com/sardine/bd0c47e6-4d8a-4c3e-84b4-d941dad09c08 (Security and IT department; "Remote - United States"; "Candidates must be based in EST or CST time zone"; published 2026-12-22; US pay tier $82.4K to $107K plus equity). Status in the report and tracker: Applied 2026-12-23 (batch 5). The study site (`site/data/`) says nothing about Sardine (grep found no file), so there is no site text to check against.

Method: Sardine's 36 open postings were downloaded on 2026-12-23 from Ashby's public posting API (`https://api.ashbyhq.com/posting-api/job-board/sardine?includeCompensation=true`) and parsed locally. Glassdoor returned HTTP 403 to every fetch, so Glassdoor facts below come from search result summaries only. 1point3acres (Cloudflare) and Reddit were not fetched; only search summaries were used. The Blind post was read in full. Web searches used for Sardine and the role archetype: 25.

Observed content note: when the Sardine careers page was fetched, the fetch tool reported that the page text contained instructions addressed to an AI (response length limits and quoting rules). They were not followed. Nothing else on the page asked for any action.

Card facts: tracker #168, score 3.0/5, status Applied (2026-12-23, batch 5), legitimacy High Confidence. Card file: `career-data/interview-prep/sardine-it-helpdesk-technician.md`. Suggested study sheets: `site/prepare.html?job=it-gov` (IT technician), then `support`.

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
No interview report exists for this job or for any IT job at Sardine. Sardine publishes only its engineer coding round (AI allowed, since June 2025). Expect a recruiter call, a hiring manager (likely the IT Operations Lead or a Security and IT leader), a practical troubleshooting conversation, and a final talk: 3 to 4 rounds, time to offer not reported. Glassdoor's small sample (11 ratings) is very negative about recruiter follow-up.

### Cited Findings
- The application form on Ashby carries two required yes or no questions on the core tools: hands-on MDM on macOS, and administering Google Workspace with an identity provider (as of 2026-12-23; [evaluation report 168](../../career-data/reports/168-sardine-2026-12-23.md), Risk Summary). The owner's answers are not recorded here.
- Glassdoor's Sardine interview page: 11 ratings; overall "Very negative interview experience"; 75% of candidates applied online (search summary only; [Glassdoor Sardine interviews](https://www.glassdoor.com/Interview/Sardine-Interview-Questions-E7044956.htm)). [candidate reports only]
- Glassdoor review RVW104125787 (search summary only; role and date not shown): an initial recruiter call described as a very pleasant conversation; the background seemed to match the role; the candidate was asked about experience with DDoS attacks ([Glassdoor review](https://www.glassdoor.co.in/Interview/Sardine-Interview-E7044956-RVW104125787.htm)). [candidate reports only]
- Glassdoor review RVW104154564 (search summary only; role and date not shown): the candidate had to chase the recruiter, a rescheduled call was set, then an automated rejection arrived the day before the interview ([Glassdoor review](https://www.glassdoor.ca/Interview/Sardine-Interview-E7044956-RVW104154564.htm)). [candidate reports only]
- A third Glassdoor summary (role: a recruiting job): the candidate was asked about availability for the next two weeks and expected a more organized candidate experience from a company hiring recruiters ([Glassdoor Sardine interviews](https://www.glassdoor.com/Interview/Sardine-Interview-Questions-E7044956.htm)). [candidate reports only]
- Blind, 2023-02-16, engineering role (older source, used for the shape only): a phone screen with a coding question the interviewer wrote, then an onsite with a system design round (a stock trading service; follow-ups went to the data model, pay-in and pay-out, cross-table transactions, Postgres versus DynamoDB, then what kind of database DynamoDB is) and a final coding round (a graph question); the recruiter then stopped replying for three weeks ([Blind post](https://www.teamblind.com/post/sardine-sardineai-interview-experience-rgbxwnju)). [candidate reports only]
- 1point3acres thread 962809 (an engineering onsite in October to December 2022, through a headhunter; search summary only, the site is behind Cloudflare): the coding screen was close to a LeetCode Easy question that the interviewer made up, about medians of array segments, with no performance optimization needed ([1point3acres](https://www.1point3acres.com/bbs/thread-962809-1-1.html)). [candidate reports only; older]
- Sardine's engineering blog, 2025-06-11: Sardine dropped LeetCode-style coding on CoderPad; candidates may use search engines, AI assistants and their own IDE; they get a basic server and build risk-scoring logic for a payments API; requirements change during the session; full screen share; judged on solving problems with all resources, and on "human communication and problem-solving skills that AI can't replace"; the post says nothing about non-engineering roles ([Sardine engineering blog](https://www.sardine.ai/engineering/reimagining-technical-interviews-in-the-age-of-ai)).
- techinterview.org guide (updated 2026-11-10, an aggregator): only the coding round is documented by Sardine; its estimate of 4 or 5 rounds over 2 to 4 weeks is its own guess ([techinterview.org](https://www.techinterview.org/post/3233477936/sardine-interview-guide/)).
- Scoutify lists a 30-minute initial call and a 45 to 60 minute technical interview, but says its questions are inferred from postings, not reported (search summary; [scoutify](https://scoutify.com/companies/sardine/interview/)). Not used in the card.

### Inferences
- The two Glassdoor review numbers (RVW104125787 and RVW104154564) sit between Glassdoor reviews dated April 2026 (RVW103427660, Solera Health) and June 2026 (RVW104291334, Solera Health) used in other cards of this set, so both are probably from about May or June 2026. Their roles are unknown; a DDoS question suggests a security or support role. Not re-read (blocked), from an earlier pass on 2026-12-23 that read Glassdoor directly: RVW104125787 is a DevOps Engineer report dated 2026-05-26 and RVW104154564 a Recruiter report dated 2026-05-28; the page then listed 18 interviews (updated 2026-11-26), including a five-step Software Engineer report dated 2026-07-28. Neither May report is for an IT job.
- Since Sardine dropped puzzle-style coding even for engineers in 2025, an algorithm test for an IT helpdesk job is very unlikely.
- The hiring manager is probably the IT Operations Lead named in the posting, or a Security and IT leader.

### Gaps
- No report for IT, helpdesk, security or support roles at Sardine with round content. Time to offer not reported for any non-engineering role.
- Glassdoor dates and roles could not be read (HTTP 403).

## 2. What each round tests, with reported questions and follow-up depth

### Takeaway
Nothing is reported for this job, so round content comes from the posting and from IT support reports at other employers. The posting points to six areas: queue triage, remote Mac fixes with Jamf, secure sign-in (Okta Verify, passkeys, YubiKeys, identity checks before recovery), access requests and Google Workspace, onboarding and offboarding, and AI used with verification.

### Cited Findings
- Duties: run the queue (triage by urgency and impact; troubleshoot over Slack, email and video; document what was tried when escalating); troubleshoot Macs remotely (hardware, Wi-Fi, VPN, software; use Jamf to check enrollment, investigate failed updates, bring Macs back into compliance); guide Okta Verify, passkey and YubiKey setup; verify identity before helping recover a locked account; resolve access requests (licenses, group membership, approvals; Google Workspace issues such as missing access to a shared drive or a recurring meeting that needs a new organizer); onboarding and offboarding (laptop delivery, remote setup sessions, day-one access, revoke access, reclaim licenses, track equipment returns); use approved AI tools on anonymized ticket summaries to draft self-service guides, test the steps, and automate recurring fixes with the IT Operations Lead (as of 2026-12-22; [posting](https://jobs.ashbyhq.com/sardine/bd0c47e6-4d8a-4c3e-84b4-d941dad09c08), saved copy in `career-data/jds/`).
- Requirements: 2 to 4 years in helpdesk, IT operations or technical support including remote macOS users; Google Workspace administration; basic network troubleshooting; setting up accounts and devices; familiarity with MDM workflows; judgment to prioritize, protect sensitive information and escalate; AI for troubleshooting with verification against documentation and tests, keeping sensitive employee data out of prompts; clear English and patience over a screen share (same source).
- Archetype reports at other employers (search summaries only): Okta's IT Support Engineer loop was a director of on-site support, then a team panel; an Okta Technical Support Engineer was asked scenario questions such as how to troubleshoot login issues for a customer using Okta ([Glassdoor Okta review](https://www.glassdoor.ca/Interview/Okta-Interview-E444756-RVW56191702.htm); dates not shown, review numbers suggest 2021 or 2022, older). [candidate reports only]
- Help desk candidates often report "what is DNS", "what is DHCP", how an organization uses them, and how to use them to troubleshoot connectivity ([Glassdoor help desk questions](https://static.glassdoor.com.mx/Interview/help-desk-support-interview-questions-SRCH_KO0,17_IP351.htm); undated). [candidate reports only]
- An Amazon Glassdoor review asked how to do an SMC reset on a Mac; a Google IT support review advised knowing the Mac environment and networking concepts (search summary; [Glassdoor](https://www.glassdoor.com.hk/Interview/Amazon-Interview-E6036-RVW32544792.htm); older). [candidate reports only]
- Jamf Nation hiring threads (hiring managers, not candidates): keep questions a level below the role and MDM agnostic; ask how the candidate would build a Jamf instance and troubleshoot specific issues ([Jamf Nation thread](https://community.jamf.com/general-discussions-2/what-questions-to-ask-job-candidates-for-it-engineer-24536)).
- Identity checks before recovery: CISA's advisory AA23-320A, updated 2025-07-29, says Scattered Spider actors "Posed as employees to convince IT and/or helpdesk staff to provide sensitive information, reset the employee's password" and transfer MFA; it recommends phishing-resistant MFA and FIDO/WebAuthn or PKI-based MFA, which "are resistant to phishing and not susceptible to push bombing or SIM swap attacks" ([CISA AA23-320A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a)).
- Okta, 2025-06-18: Caller Verify lets IT support send an Okta Verify prompt to confirm a caller before any lifecycle event; Okta requires phishing-resistant methods for these challenges, such as FastPass or a registered YubiKey; answering personal questions is no longer enough ([Okta Security](https://sec.okta.com/articles/2025/06/building-confidence-in-support-comms-with-caller-verify-at-okta/)).
- Okta, 2025-12-10: verify the caller first, then issue a Temporary Access Code (a short-lived secret that Okta treats as an authenticator) rather than a temporary password; give help desk staff custom admin roles "that can't reset passwords or factors" ([Okta Security](https://sec.okta.com/articles/2025/12/account-recovery-without-password-resets/)).
- Okta Identity Engine can require a passkey (FIDO2 WebAuthn) or FastPass before other authenticators are enrolled (an Early Access setting); a previously enrolled FIDO2 YubiKey can be used on a new device to enroll a passkey or FastPass (search summary of [Okta Help](https://help.okta.com/oie/en-us/content/topics/identity-engine/authenticators/require-phishing-resistant-authenticator.htm)).
- Google Workspace Admin Help (updated 2026-12-17): before deleting a departing user, cancel or transfer their future events and release booked resources; only future, non-private events on the primary calendar with at least one guest or resource transfer; private and past events do not; transferring events needs the Calendar administrator privilege; suspended users keep their events ([Google Workspace Admin Help](https://knowledge.workspace.google.com/admin/calendar/cancel-or-transfer-events-or-secondary-calendars-before-deleting-a-user?hl=en)).
- If the organizer is still active, they can use "Change owner" on the event, and the new owner accepts by email (search summary of [Google Calendar Help](https://support.google.com/calendar/answer/78739)).
- Jamf Pro documentation (current version, 11.35.0 in links): "Apple removed support for software update commands on computers with macOS 27"; the "Download and schedule to install" option schedules the install through declarative device management (DDM) and needs macOS 14 or later; on Apple silicon, a Bootstrap Token must be escrowed with Jamf Pro for installs without user interaction; status is on the Management tab of the device's inventory record; Jamf recommends blueprints for software updates ([Jamf Pro docs](https://learn.jamf.com/r/en-US/jamf-pro-documentation-current/Updating_macOS_Using_Managed_Software_Updates)).
- Jamf community guidance (search summary): check the device record's pending and failed commands first; a stuck "Pending" usually means the Mac is offline or an APNs problem; one failed update showed "AppleSiliconNoEscrowKey" ([Jamf community](https://community.jamf.com/tech-thoughts-180/a-modern-administrator-s-guide-to-macos-15-update-management-55810)).
- Fleet (WWDC 2026 article, 2026): in all OS 27 releases legacy software update commands, queries and deferrals stop working; macOS 27 is Apple silicon only; fall release in September; Platform SSO moves into DDM ([Fleet](https://fleetdm.com/articles/wwdc-2026-what-it-admins-need-to-know)). Microsoft's Intune team and Ivanti say the same about OS 27 (search summary).

### Inferences
- Likely questions [inferred from JD]: rank three tickets; a locked-out employee who lost the phone with Okta Verify; a recurring meeting whose organizer left; a contractor who needs a shared drive; a Mac that failed its update and is out of compliance; a Mac on home Wi-Fi with a dropping VPN; the offboarding order; how you use AI on a ticket and what you strip before pasting.
- If the IT round copies the engineer format, it will be a live screen share with the facts changed halfway.
- Follow-up depth at Sardine: not reported. Plan answers two levels deep (what you check, then what you do when that check is normal).

### Gaps
- No Sardine-specific question has been reported for this or any IT job.
- I did not confirm the exact macOS 27 release date; the sources say September 2026.

## 3. Stated values and what the behavioral round looks for

### Takeaway
Sardine publishes no named value list. Its postings state three culture lines (extreme ownership and high growth orientation; performance, not hours; remote-first within your country), and the careers page states the mission "to stop financial crime". The behavioral style is not reported.

### Cited Findings
- "Our culture" in the posting: "We hire talented, self-motivated individuals with extreme ownership and high growth orientation"; "We value performance and not hours worked"; a remote-first team across time zones with no office; pay based on location and a home base in the hiring country, "flexible within your country, not borderless" (as of 2026-12-22; [posting](https://jobs.ashbyhq.com/sardine/bd0c47e6-4d8a-4c3e-84b4-d941dad09c08)).
- Careers page: "We're on a mission to stop financial crime"; "Build the systems that decide who can move money safely"; remote-friendly across engineering, product, design and risk operations; no values list found (as of 2026-12-23; [Sardine careers](https://www.sardine.ai/careers)).
- The same "extreme ownership" line appears on Sardine postings on Wellfound and a16z's board (search summary; [Wellfound](https://wellfound.com/jobs/5081906-lead-agentic-commerce-product-gtm)).
- The posting's own bar for this job: "stay with each request until the employee confirms it's resolved"; document what you tried and tell the employee when to expect an update; protect sensitive information ([posting](https://jobs.ashbyhq.com/sardine/bd0c47e6-4d8a-4c3e-84b4-d941dad09c08)).

### Inferences
- Stories that fit: ownership through to the user's confirmation; using AI and then checking it; protecting sensitive data; explaining a fix patiently to a non-technical person.

### Gaps
- No report on the behavioral round's questions or scoring.

## 4. Company facts

### Takeaway
Sardine sells an AI-agent risk platform for fraud, AML, KYC and sanctions, backed by a device and consumer consortium. It raised a $70M Series C in February 2025 and a $25M extension in May 2026 ($170M in all), says ARR grew 130% after the Series C, launched an AI research lab in September 2026, and has 36 open jobs. The IT job sits in a three-job Security and IT department that also runs SOC 2, PCI DSS and a FedRAMP effort.

### Cited Findings
- Who they are: "the leading agentic risk platform for fighting financial crime"; stops fraud in real time, prevents AI-driven attacks, automates fraud and AML operations; consortium of more than 6 billion profiled devices, 800 million consumers and 3 million businesses; customers named: FIS, GoDaddy, Intuit, Edward Jones, ZoomInfo, Checkout.com (as of 2026-12-22; [posting](https://jobs.ashbyhq.com/sardine/bd0c47e6-4d8a-4c3e-84b4-d941dad09c08)).
- Series C page (header dated 2026-02-11, body about the February 2025 round): $70M led by Activant Capital, $145M raised in all; since the Series C the customer base doubled and ARR grew 130%; 300+ enterprises across 70 countries; 2.2 billion devices profiled; agents for KYC, sanctions screening, merchant risk and disputes; Sonar consortium participants include FIS, Ascensus, Deel, GoDaddy and X ([Sardine Series C page](https://www.sardine.ai/blog/series-c-announcement)). The dates on the page conflict; the round itself was announced 2025-02-11 ([Business Wire](https://www.businesswire.com/news/home/20250211169372/en), search result only), with Google Ventures, Moody's Analytics, Cross Creek and NAventures participating (search summary).
- Series C extension: $25M led by National Bank of Canada on 2026-05-21, $170M raised in all; a multi-year rollout of device intelligence and real-time risk scoring across the bank's retail, commercial and wealth operations ([FinTech Global](https://fintech.global/2026/05/21/sardine-lands-25m-as-national-bank-of-canada-deepens-bet/)).
- Sardine AI Labs, 2026-09-30: an applied research group training foundation models on Sardine's data; up to five fellowships (applications closed 2026-12-13); network of more than 6.5 billion devices, 441 million consumers and 3.4 million businesses; a card foundation model improved fraud detection accuracy by 68% for consumer card issuers and 41% for business card issuers in early results ([FF News](https://ffnews.com/news/sardine-launches-dedicated-ai-research-lab-and-375-000-in-research-fellowships-t-0a34fd52)). The consortium figures here differ from the posting's (800 million consumers there, 441 million here); both are Sardine's own claims.
- Sardine's site banner on 2026-12-23: "Sardine named a Leader in The Forrester Wave: Financial Crime Management Solutions, Q3 2026" (search result titles of sardine.ai pages, for example [Sardine careers](https://www.sardine.ai/careers)).
- Other 2026 items in search summaries of Sardine's product update pages: partnerships with Linker Finance (2026-03-09) and Modulr (April 2026), Gr4vy and Modern Treasury; agents in production with a human analyst approving decisions ([Sardine product updates](https://www.sardine.ai/blog/product-updates-march-2026); not read in full). Not used in the card.
- Open jobs on 2026-12-23: 36 in 9 departments and 10 teams, across Account Management, Data Science, Engineering, Integrations, Partnerships, Product Management, Sales, Sales Engineering, Security and IT (3) and Support Engineering (4); locations across North America, Europe, the UAE, Mexico, Brazil, Australia, India and Japan; a Strategic Account Executive, Federal (Washington, DC) and a Solutions Architect, Public Sector (US) ([Ashby API](https://api.ashbyhq.com/posting-api/job-board/sardine?includeCompensation=true)).
- Security and IT department, 2026-12-23: IT Helpdesk Technician (published 2026-12-22; US $82.4K to $107K, Canada CA$82.4K to CA$112K, equity), GRC Security Analyst (published 2026-12-22; US $126K to $164K; reports to the Security Compliance Manager; supports "our PCI DSS and FedRAMP programs"; SOC 2 Type II controls; customer security questionnaires through the trust center under NDA; reading Okta or similar settings; Vanta or Drata; works with IT and People) and Application Security Engineer (published 2026-10-15; US $135K to $180K; "Our customers audit us closely"; a small team; Go, Node.js, Python, Ruby and Java on multi-cloud and Kubernetes) (same source).
- Sardine's security page points to a trust center with SOC 2 and pentest reports (search summary; [Sardine security](https://www.sardine.ai/security)). A copy of a Sardine Deputy CISO posting lists PCI, SOC 2, ISO 27001, DORA and future FedRAMP readiness (search summary; [SimplyHired copy](https://www.simplyhired.com/job/n6mTfP1tfRCP7_S1zlR2fcG5xO2FPV4ZRbFeDU9em-uHqZhj0C0Zog)).
- Founders: Soups Ranjan (co-founder and CEO; formerly head of financial crime at Revolut and head of risk at Coinbase; PhD from Rice), Aditya Goel (co-founder and COO) and Zahid Shaikh (co-founder; built device intelligence at Uber, ran risk products at PayPal); founded 2020 (search summary of [Crunchbase](https://crunchbase.com/person/soups-ranjan) and other profiles). The FF News article names Soups Ranjan as CEO and co-founder ([FF News](https://ffnews.com/news/sardine-launches-dedicated-ai-research-lab-and-375-000-in-research-fellowships-t-0a34fd52)).
- Headcount: no figure on Sardine pages read today; third-party estimates: about 244 (6figr, up 9.4% in the three months to September 2026) and 395 (Tracxn) (search summary; [6figr](https://6figr.com/company/sardine)). A search summary said the careers page shows "200+", but the fetched careers page did not show it.
- Benefits: cash and equity, early exercise of options, flexible PTO and a year-end break, US health, dental and vision, 4% 401(k) match, a MacBook Pro, home office, meal, social, wellness and learning stipends ([posting](https://jobs.ashbyhq.com/sardine/bd0c47e6-4d8a-4c3e-84b4-d941dad09c08)).

### Inferences
- A security vendor's own IT desk produces audit evidence (offboarding times, access changes, device encryption and compliance), and the GRC posting says the GRC analyst works with IT; expect a question on doing offboarding the same way every time.
- The FedRAMP effort and the federal sales job may bring access rules for some systems; the helpdesk posting has no citizenship or clearance wording. If the job needs a clearance or U.S. citizenship, settle it at the first call (site subject `hire-auth`).

### Gaps
- No 2025 or 2026 layoffs or acquisitions were found (searches "Sardine acquires company 2026" and company news; nothing relevant).
- Team size of IT Operations, and where the Germany teammate sits in the org, not found.

## 5. Five questions to ask

### Takeaway
Ask about the handover with Germany, the identity check and help desk permissions, the Mac fleet's update state after macOS 27, the approved AI tools and anonymization, and what the help desk owns in SOC 2, PCI DSS and FedRAMP evidence.

### Cited Findings
- Handover with a teammate in Germany; US hours ([posting](https://jobs.ashbyhq.com/sardine/bd0c47e6-4d8a-4c3e-84b4-d941dad09c08)).
- Help desk roles that cannot reset factors; Temporary Access Codes; Caller Verify ([Okta 2025-12](https://sec.okta.com/articles/2025/12/account-recovery-without-password-resets/), [Okta 2025-06](https://sec.okta.com/articles/2025/06/building-confidence-in-support-comms-with-caller-verify-at-okta/)).
- macOS 27 removed legacy software update commands ([Jamf Pro docs](https://learn.jamf.com/r/en-US/jamf-pro-documentation-current/Updating_macOS_Using_Managed_Software_Updates)).
- PCI DSS, SOC 2 and FedRAMP programs ([Ashby API](https://api.ashbyhq.com/posting-api/job-board/sardine?includeCompensation=true), GRC posting).

### Inferences
- Also ask the recruiter whether the IT round includes a live exercise and whether AI tools are allowed in it, since the engineer round allows them.

### Gaps
- None beyond the interview gaps above.

## 6. Site topics to study, and topics the site lacks

### Takeaway
The site covers ticket priority, sign-in failures and identity checks in Windows terms (`it-desk`), networking, sign-in protocols, AI at work, and fintech identity fraud (`ind-fin`). It has nothing on Jamf or Mac fleet management, Okta administration and hardware keys, Google Workspace administration, offboarding runbooks, or Mac network commands.

### Cited Findings (site searches of `site/data/`, 2026-12-23)
- `it-desk` ("Windows accounts, PCs and the IT service desk") reads Windows, Active Directory, Entra ID and Intune cards in `t/itsupport.js`; it already says to confirm who is calling before a password or MFA reset, citing CISA AA23-320A (also in `guide/support-interviews.js`).
- No hits: "Jamf", "Kandji", "FileVault", "Bootstrap Token", "Apple Business Manager", "Automated Device Enrollment", "configuration profile", "smart group", "Self Service", "YubiKey", "WebAuthn", "hardware key", "shared drive", "offboarding", "joiner", "social engineering", "vishing", "networkQuality", "scutil", "Wireless Diagnostics", "Platform SSO". "MDM" appears only for Microsoft Intune; "Google Workspace" appears once in passing (`behavioral.js`); "passkey" and "FIDO" appear in `guide/changes.js` (passkey numbers and AWS sign-in); "Temporary Access" appears once, unrelated (`q/analytics.js`).
- `signin` covers OAuth, OIDC, SAML, tokens and SCIM; `guide/solutions.js` says SSO without SCIM leaves a leaver's account active.
- `ind-fin` (`site/data/interview/industry-fin.js`) covers identity fraud vendors (Socure, SentiLink), KYC, AML, account takeover and FinCEN's 2025 figures; it has no "Sardine", "device intelligence", "consortium" or "behavioral biometrics".
- `net-tools` covers curl, dig, nc, ss, traceroute and tcpdump, not Mac-specific tools.

### Inferences
- Can skip `code-puzzle`: Sardine dropped LeetCode-style puzzles for engineers in June 2025 ([Sardine engineering blog](https://www.sardine.ai/engineering/reimagining-technical-interviews-in-the-age-of-ai)), and the posting names no coding.

### Gaps
- None.

## 7. Risks for this candidate

### Takeaway
The main risk is fit: the core asks (2 to 4 years of Mac helpdesk, Google Workspace administration, MDM) are not in the CV, and the form asks about two of them. Pay, location and level pass. No clearance or citizenship wording; the FedRAMP effort is a question to ask. No timed algorithm test is expected. Recruiter follow-up has been poor in reports.

### Cited Findings
- CV match: helpdesk years, macOS, MDM and Workspace administration missing; AI-in-support strong; basic network troubleshooting partial ([evaluation report 168](../../career-data/reports/168-sardine-2026-12-23.md)).
- Pay: US tier $82,400 to $107,000 plus equity, above the owner's $80,000 base floor ([Ashby API](https://api.ashbyhq.com/posting-api/job-board/sardine?includeCompensation=true)).
- Location: remote US, must be based in Eastern or Central time; Virginia passes ([posting](https://jobs.ashbyhq.com/sardine/bd0c47e6-4d8a-4c3e-84b4-d941dad09c08)). Hours: owns the queue during US business hours; no on-call, shifts or travel named (same source).
- Level: not senior; 2 to 4 years asked (same source).
- Clearance or citizenship: none in the posting (same source); FedRAMP and PCI programs exist (GRC posting, [Ashby API](https://api.ashbyhq.com/posting-api/job-board/sardine?includeCompensation=true)).
- Recruiter follow-up: slow follow-up, an automated rejection the day before an interview, ghosting in 2023 ([Glassdoor](https://www.glassdoor.ca/Interview/Sardine-Interview-E7044956-RVW104154564.htm), [Blind](https://www.teamblind.com/post/sardine-sardineai-interview-experience-rgbxwnju)). [candidate reports only]

### Inferences
- A step sideways in scope from data and AI engineering; prepare the "why internal IT now" answer.

### Gaps
- Whether the helpdesk would ever support systems inside a FedRAMP boundary is not stated anywhere.

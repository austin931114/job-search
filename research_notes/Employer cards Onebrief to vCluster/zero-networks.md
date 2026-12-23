# Zero Networks, Customer Success Engineer (tracker #198): research notes for the interview card

Researched 2026-12-23. Inputs read: `career-data/reports/198-zero-networks-2026-12-23.md`, `career-data/jds/198-2026-12-23_zero-networks_customer-success-engineer.md`, and two earlier repo notes that mention this posting (`research_notes/Solutions GTM question bank/jd_depth.md`, line 87; `research_notes/Support infra question bank/depth-certs-and-postings.md`, line 41). Posting: https://zeronetworks.com/careers/details?uid=F5.778 (Comeet job F5.778; remote, listed under North Carolina; "Ideal candidate is based in Charlotte, but we are open to other remote locations"; $130,000 to $160,000 base plus stock options and an annual bonus; Comeet's experience-level field says Senior; updated 2026-12-22). Status in the report: Applied 2026-12-23 (batch 5). The study site (`site/data/`) says nothing about Zero Networks (grep found no file).

Method: all 16 open positions were read from the position data in Zero Networks' public Comeet careers page on 2026-12-23 (https://www.comeet.com/jobs/zeronetworks/39.00F). Glassdoor was read in a browser without signing in: the company statistics, two Customer Engineer reviews and six others. On the fourth list page Glassdoor showed a security check (HTTP 403); it was not bypassed, and only single review pages were opened after that. Business Wire and VMBlog refused automated fetches (HTTP 403), so 2026 press releases are cited from the company's own press list and from republications. The company's public GitHub repositories were listed through the GitHub API. Web searches used for Zero Networks: 7.

Card facts: tracker #198, score 3.6/5, status Applied (2026-12-23, batch 5), legitimacy High Confidence, URL https://zeronetworks.com/careers/details?uid=F5.778 (as of 2026-12-23; [report 198](../../career-data/reports/198-zero-networks-2026-12-23.md)). Card file: `career-data/interview-prep/zero-networks-customer-success-engineer.md`. Suggested study sheet: `site/prepare.html?job=support` (`implementation` second, for the onboarding side).

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
No report exists for the Customer Success Engineer title. The closest evidence is two 2024 reports for Customer Engineer, a role in the same Customer Engineering department: one had 4 interviews over 4 weeks (a technical lead or manager, a senior director, the CEO, then HR); the other ended after the hiring manager call. A 2026 sales report also went up to the founder and CEO and ended with a pitch to a panel. Expect 4 to 5 conversations, one of them with the CEO, in 2 to 4 weeks (company average 13 days).

### Cited Findings
- Glassdoor company page (24 interviews, updated 2026-09-28): 37.5% positive; difficulty 2.96 of 5; 13 days on average; stages: skills test 30%, phone 28%, one on one 28%, personality test 8%, IQ test 2%, background check 2%, group panel 2%; 41% applied online. Backend Developer and Regional Sales Manager rated hardest (as of 2026-12-23; [Glassdoor Zero Networks interviews](https://www.glassdoor.com/Interview/Zero-Networks-Interview-Questions-E4266763.htm))
- Customer Engineer (2 interviews): 16 days on average; 50% positive; difficulty 3 of 5; stages: phone 33%, skills test 33%, one on one 33% (as of 2026-12-23; [Glassdoor review page FAQ](https://www.glassdoor.com/Interview/Zero-Networks-Interview-E4266763-RVW90973074.htm))
- Customer Engineer, interviewed June 2024, review dated 2024-06-26 (older), declined offer, positive: 4 interviews across 4 weeks, with a technical lead or manager, a senior director, the CEO, and then HR; good communication throughout. [candidate reports only] ([Glassdoor](https://www.glassdoor.com/Interview/Zero-Networks-Interview-E4266763-RVW90973074.htm), listed under "Other Customer Engineer Interview Reviews")
- Customer Engineer, interviewed August 2024, review dated 2024-09-12 (older), no offer: a hiring manager call; when the manager listed the duties (presales, post-sales, customer success, support, scripting, trade shows and travel), the reviewer decided not to continue; 3 days. Zero Networks replied on Glassdoor that it outlines daily duties to candidates. [candidate reports only] ([Glassdoor review](https://www.glassdoor.com/Interview/Zero-Networks-Interview-E4266763-RVW90973074.htm))
- Regional Sales Manager, review dated 2026-08-18, accepted offer: a fast process; met several stakeholders up to the founder and CEO; the final phase was a pitch to a panel, meant to show how the candidate handles pressure and objections. [candidate reports only] ([Glassdoor review](https://www.glassdoor.com/Interview/Zero-Networks-Interview-E4266763-RVW105236364.htm))
- R&D roles in Israel, for the company's style only. [candidate reports only]
  - QA Engineer, review dated 2026-09-03: HR phone call, a 10-minute Zoom with the team lead, an on-site with two tasks, a final in person with the CTO and HR; no decision after more than 3 months ([Glassdoor review](https://www.glassdoor.com/Interview/Zero-Networks-Interview-E4266763-RVW105439348.htm)).
  - QA Engineer, February 2025: phone with the head of QA, phone with HR, an on-site; 4 weeks; no reply after 2 weeks (same page).
  - Software Engineer, interviewed June 2026: one online round with a team lead and a team member, with Python puzzles on slides; 1 week ([Glassdoor review](https://www.glassdoor.com/Interview/Zero-Networks-Interview-E4266763-RVW105188503.htm)).
  - Software Developer, review dated 2026-09-28: a 30-minute Zoom with Python questions, then two design interviews at the office; no reply (same page).
  - Software Engineer, review dated 2025-01-19: recruiter, then a technical and personal interview with a senior engineer on Zoom (same page).
  - Lead Frontend Engineer, December 2025: 7 rounds over about 4 weeks, including live coding, the CTO and HR (search summary only, 2026-12-23, of [Glassdoor](https://www.glassdoor.com.au/Interview/Zero-Networks-Interview-E4266763-RVW102980161.htm)).
- The careers page and the Comeet postings describe no hiring process (as of 2026-12-23; [careers](https://zeronetworks.com/careers); [Comeet board](https://www.comeet.com/jobs/zeronetworks/39.00F))

### Inferences
- Likely order for this job: recruiter or HR screen; hiring manager in Customer Engineering, with technical questions on firewalls, Windows and networking; a technical or scenario round; a senior leader; the CEO; HR. The company has 51 to 200 staff (section 5), so a CEO round for a customer-facing hire is plausible; two of the three customer-facing reports had one.
- A training or presentation exercise is plausible (training is a core duty; the sales final was a panel pitch), but no report shows one: no reports either way.

### Gaps
- No report for the CSE title, and none for any customer-facing technical role from 2025 or 2026.

## 2. What each round tests

### Takeaway
Both Customer Engineer reports asked at which OSI layer firewalls, or Windows Firewall, work. That fits the product: it manages the firewalls built into Windows and Linux machines from a central server, learns traffic for about 30 days, then enforces rules and puts MFA in front of admin ports. The posting's must-haves are Active Directory, REST APIs, Python or PowerShell, and Windows, Linux and Mac.

### Cited Findings
- The job [inferred from JD]: drive usage, which here means segmenting assets and users; run training sessions after purchase; hold regular touch bases; lead technical issues to resolution with support and R&D, "with extreme accountability"; build relationships; bring feedback to internal teams. Requirements: 3+ years in customer success, technical support or a related role, SaaS or security preferred; must have technical understanding of Active Directory, REST APIs, Python or PowerShell, and Windows, Linux and Mac; training sessions or workshops a plus (as of 2026-12-22; [posting](https://zeronetworks.com/careers/details?uid=F5.778))
- How the product works:
  - Segment centrally manages host-based firewalls, needs no agent, works in Windows Active Directory and Linux environments on premises or in the cloud, uses Active Directory to classify systems, and can wrap MFA around any protocol, for example RDP (as of October 2023, an older sponsored review used only for the design; [SANS First Look](https://em360tech.com/sites/default/files/2023-10/SANS_ZeroNetworks_FirstLook.pdf))
  - It learns all network connections over 30 days, then tags, groups and writes policies automatically; admin ports and sensitive systems stay closed until a just-in-time verification (as of 2026-12-23; [network segmentation page](https://zeronetworks.com/platform/network-segmentation))
  - Operational technology devices are segmented through the switches and routers that already connect them; Kubernetes clusters are mapped too (as of 2026-12-23; [zeronetworks.com/llms.txt](https://zeronetworks.com/llms.txt))
  - Rules can be simulated before they are enforced; enforcement uses the operating system's own firewall on computers and servers (as of 2026-12-23; [Sacra profile](https://sacra.com/c/zero-networks/), a secondary source)
- What customers and staff script: the company's public Community repository holds scripts, more PowerShell than Python (64 and 45 script files, counted 2026-12-23 in review), "for configuring, managing, and troubleshooting" the product. Their names show the daily work: putting assets into learning, extending learning, moving protected assets back to learning, resetting break-glass access, listing simulated blocks, finding Group Policy objects that carry firewall rules, reading WinRM entries in the Trust Server logs, purging Kerberos tickets on hosts, collecting SMB details, connectivity tests, enrolling Linux assets, creating OT assets, and signing in through Azure AD SAML (as of 2026-12-23; [zeronetworks/Community](https://github.com/zeronetworks/Community)). There is also a PowerShell module on the PowerShell Gallery ([zeronetworks-powershell](https://github.com/zeronetworks/zeronetworks-powershell), updated 2026-12-07), a Python SDK whose README says it is not yet ready for production ([zeronetworks-python-sdk](https://github.com/zeronetworks/zeronetworks-python-sdk), updated 2026-11-17), and a Terraform provider ([terraform-provider-zeronetworks](https://github.com/zeronetworks/terraform-provider-zeronetworks), updated 2026-04-30).
- Customer-facing technical questions reported: firewall OSI layer, twice (2024; section 3). [candidate reports only]

### Inferences
- The technical round likely checks: firewall basics (stateful filtering at layers 3 and 4, inbound and outbound rules, rule order), Windows and Active Directory (domain-joined machines, Group Policy, service accounts, Kerberos), the admin protocols attackers use to move between machines (RDP, SMB, WinRM, SSH), and how you find what broke after enforcement.
- The customer success part likely checks: how you take a customer from purchase to most assets protected, how you train their admins, how you report progress, and how you handle an admin who wants to roll back.
- The script names above are a ready list of realistic scenarios to practice.

### Gaps
- No report of a scripting exercise or a mock training session.

## 3. Reported questions and follow-up depth

### Takeaway
Only two technical questions are reported for customer-facing roles, both about the OSI layer of firewalls (2024), and one behavioral question from sales (2026). No follow-ups are reported. R&D questions (Python, data structures, API testing) do not apply to this job.

### Cited Findings
- "What OSI layer do firewalls operate at?" (Customer Engineer, interviewed August 2024). Follow-ups: not reported. [candidate reports only] ([Glassdoor review](https://www.glassdoor.com/Interview/Zero-Networks-Interview-E4266763-RVW90973074.htm))
- "At what OSI layer does Windows Firewall operate?" (Customer Engineer, June 2024). Follow-ups: not reported. [candidate reports only] (same page)
- "Talk about a loss that you learned from" (Regional Sales Manager, 2026). [candidate reports only] ([Glassdoor review](https://www.glassdoor.com/Interview/Zero-Networks-Interview-E4266763-RVW105236364.htm))
- R&D only, not this job: what is wrong with a short Python function that uses a list as a default argument (Software Engineer, 2026); stack versus queue (Software Engineer, 2025); writing API test cases (QA, 2026); how an API is tested (QA, 2025); C# Task versus Thread (2024, search summary only); designing a page's components on a whiteboard (search summary only). [candidate reports only] (pages in section 1; search summary, 2026-12-23)

### Inferences
Likely questions, none reported, all [inferred from JD] or from the product pages:
- The OSI question, with the likely ladder of follow-ups: layers 3 and 4 (addresses, ports, protocols), stateful; then Windows Firewall profiles (domain, private, public); default inbound and outbound actions; why a block rule beats an allow rule; how Group Policy rules and local rules combine; how you prove a firewall dropped a connection (the firewall log, Test-NetConnection, a timeout instead of "connection refused"); what a layer 7 control would add.
- "A customer enforced last week, and a nightly backup job now fails. Walk me through it." Follow-ups: how you find the blocked connection, whether you add a rule or move the asset back to learning, how you stop it from happening again, and what you tell the customer.
- "An admin cannot RDP to a server since MFA went live." Follow-ups: where the MFA prompt comes from, the identity provider, break-glass access.
- "Explain users, groups, OUs and Group Policy. What is a service account, and why do attackers want one?"
- "Write or describe a script that lists every asset still in learning and exports a CSV through the REST API." Follow-ups: the API token, paging, rate limits, error handling, PowerShell or Python.
- "Plan the first training session for a new customer's admins."
- "A customer has 30% of assets protected after three months. What do you do?"
- "Why Zero Networks, and how will you learn Active Directory and PowerShell quickly?"
- For depth, rehearse two or three steps below each first answer: the exact check, the expected result, and the next action.

### Gaps
- No report from 2025 or 2026 for a customer-facing technical role. 1point3acres: one search ("Zero Networks 面经 面试") returned only English Glassdoor pages. Reddit: one search found no thread. Blind and RepVue: not searched.

## 4. Values and the behavioral round

### Takeaway
Zero Networks publishes five values (Friendship, Growth, Raising the bar, Transparency, Perseverance) and seven principles, including "Make it simple" and "Don't break, don't bother". The behavioral part probably probes ownership and composure; the CEO round is the likely place for culture fit.

### Cited Findings
- Values (names exact, descriptions paraphrased): Friendship (leave egos at the door, succeed together); Growth (critical thinkers grow here, with support); Raising the bar (love a challenge, aim for excellence); Transparency (come as you are, ask hard questions, learn from mistakes); Perseverance (do today what others will not). Mission, paraphrased: let organizations focus on their purpose instead of on the complexity of securing it. Principles: Love our customers and partners; Make it simple; Have fun; Perfect is the enemy of good; Don't break, don't bother; Make zero trust an easy reality; Be Relentless (as of 2026-12-23; [mission and principles](https://zeronetworks.com/company/mission-principles); the five values also appear on the [careers page](https://zeronetworks.com/careers))
- The support postings name the values as friendship, growth, excellence, transparency and perseverance (as of 2026-12-23; [Comeet board](https://www.comeet.com/jobs/zeronetworks/39.00F))
- Reported behavioral question: a loss you learned from (sales, 2026); that panel watched how the candidate handled pressure and objections. [candidate reports only] ([Glassdoor review](https://www.glassdoor.com/Interview/Zero-Networks-Interview-E4266763-RVW105236364.htm))

### Inferences
- Story fit (no private details): Perseverance and Raising the bar: the root-cause story; Transparency: a mistake you owned and fixed; Don't break, don't bother: a change rolled out without disrupting users; Friendship: work across teams; Growth: learning a new stack fast, which is also the answer to the Active Directory gap.

### Gaps
- No report on how values are scored.

## 5. Company facts, recent news and the team

### Takeaway
Zero Networks (founded 2019; headquartered in Tel Aviv per Glassdoor, R&D in Ramat Gan, a US sales development team in Charlotte) sells automated microsegmentation, identity segmentation, secure remote access and, since April 2026, AI Segmentation. Its CEO is co-founder Benny Lakunishok. It raised a $55 million Series C in June 2025 and in September 2026 reported revenue up 100% year over year. It has 51 to 200 employees.

### Cited Findings
- Founded 2019; Series C of $55 million led by Highland Europe with F2 Venture Capital, PICO Venture Partners, Venrock and U.S. Venture Partners; total raised above $100 million; since the Series B it tripled its customer base and grew revenue more than 300% (company figures); named customers included Evercore, Vermeer, B. Riley Financial, Greenhill & Co. and Baron Capital Group (as of 2025-06-03; [SiliconANGLE](https://siliconangle.com/2025/06/03/zero-networks-raises-55-million-expand-microsegmentation-zero-trust-solutions/)). Earlier rounds: Series B of $20 million (December 2023, U.S. Venture Partners), Series A of $20.3 million (February 2022, Venrock) (as of 2026-12-23; [Sacra](https://sacra.com/c/zero-networks/), secondary)
- Leadership: Benny Lakunishok, Co-Founder and CEO; the company page also notes a new Chief Financial Officer; it claims "100s" of customers, an NPS of +76 and 87% average cost savings (as of 2026-12-23; [company page](https://zeronetworks.com/company)). Sacra names a second co-founder; the company's pages do not, so that name is left out here.
- Size and ratings: 51 to 200 employees; headquarters Tel Aviv-Yafo; 4.4 of 5 from 21 ratings; 82% would recommend; 91% approve of the CEO (as of 2026-12-23; [Glassdoor overview](https://www.glassdoor.com/Overview/Working-at-Zero-Networks-EI_IE4266763.11,24.htm))
- Products: Network Segmentation, Identity Segmentation (limit admin and service accounts to what operations need), Secure Remote Access (a VPN replacement), plus AI Segmentation, Network Map, network-layer just-in-time MFA, RPC Firewall and integrations (as of 2026-12-23; [zeronetworks.com](https://zeronetworks.com/) menus). A 12-month Segment subscription for 500 machines lists at $100,000 on AWS Marketplace (as of 2026-12-23; [Sacra](https://sacra.com/c/zero-networks/), secondary)
- 2026 press releases, dates taken from the Business Wire links on the company's list (as of 2026-12-23; [press releases](https://zeronetworks.com/news/press-releases)):
  - 2026-12-22: rising demand for automated microsegmentation as criminals target law firms.
  - 2026-10-21: joined Anthropic's Cyber Verification Program to test AI-powered attacks against segmented networks.
  - 2026-09-10: appointed a Chief Financial Officer and expanded the senior leadership team.
  - 2026-09-03: growth release: revenue up 100% year over year, enterprise customers up 230%, net dollar retention above 120%, 99% customer retention, 15 Fortune 500 customers, a median of 45 days to a segmented asset, 97% of policies written by the platform; a Strong Performer in The Forrester Wave for microsegmentation, Q3 2026; overall leader in a KuppingerCole Leadership Compass on zero trust platforms (as of 2026-09-04; [TechIntelPro](https://techintelpro.com/news/cybersecurity/ai/zero-networks-accelerates-growth-as-ai-speed-attacks-reshape-segmentation)).
  - 2026-08-20: expanded Palo Alto Networks integration; 2026-08-03: a capability to enforce least agency for enterprise AI agents.
  - 2026-06-10: 2026 Lateral Movement Exposure Report, finding 80% of enterprise servers wide open once an attacker is inside.
  - 2026-05-27: OT customers up 80% year over year; OT in 26% of new deals; 37% of customers started in IT and extended to OT; six sites per installation on average (as of 2026-06-01; [SecurityBrief UK](https://securitybrief.co.uk/story/zero-networks-ot-customer-base-rises-80-amid-demand)).
  - 2026-04-21: AI Segmentation launched, to see and control AI agents on the network.
  - 2026-03-23: a Leader and Outperformer in the 2026 GigaOm Radar for Microsegmentation (headline in search results, 2026-12-23; not opened). February 2026: MSP partnerships up 45% (search summary only).
- Awards listed by the company for 2026: CISO Choice Awards winner for network security; CRN Security 100 (one of the 20 coolest network security companies); a 5-star rating in the 2026 CRN Partner Program Guide, for the third year in a row; CRN Best of the Channel finalist (as of 2026-12-23; [awards](https://zeronetworks.com/news/awards))
- The team, from the 16 open positions (as of 2026-12-23; [Comeet board](https://www.comeet.com/jobs/zeronetworks/39.00F)):
  - Customer Engineering: this CSE job (remote US, Charlotte preferred); a CSE in Ramat Gan (hybrid; 5+ years; DORA and NIST knowledge); a presales Customer Engineer in Chicago (remote; 5+ years; travel to customer sites and industry events; $160,000 to $180,000).
  - Customer Tech Support: Senior Technical Support Engineers in the US (remote) and Ramat Gan; both require Active Directory and Group Policy, Windows, Linux and PowerShell or Python, and describe "building a new support practice"; the Israel one has on-call about one shift a week and a weekend shift about once a month.
  - Sales: Regional Sales Manager (Bay Area, remote); Sales Development Representatives in Charlotte, where in-office work is mandatory; Director of Revenue Operations.
  - Engineering and data in Ramat Gan: Windows Developer, macOS Developer, DevOps, an OT team lead, data analysts.

### Inferences
- The CSE is the post-sale owner, between the presales Customer Engineer and a support team that is still being built; until support is fully staffed, CSEs probably absorb some support work, which matches the 2024 review's description of a combined job.
- Enterprise customers up 230% in a year means many deployments in progress per CSE.

### Gaps
- CSE team size and manager; Sacra gives a US headquarters city that no other source confirms, so it is not used.

## 6. Five questions to ask

### Takeaway
Ask about the split with presales and support, the first 90 days of a deployment, what reaches R&D, scripting for customers, and Charlotte and travel.

### Cited Findings
- Basis: the 2024 scope review; the September 2026 median of 45 days; the support postings; the Community repository; the Charlotte wording. Sources as above.

### Inferences
1. "How many accounts does a CSE carry, and where does the work hand over to the Customer Engineers before the sale and to Technical Support after it?"
2. "Your September release cited a median of 45 days to a segmented asset. What does a good first 90 days look like, which milestone do you track, and what slows the slow deployments?"
3. "Which problems reach R&D most often: Linux assets, OT, service accounts under identity segmentation, or the new AI Segmentation? How do CSEs work with the R&D team in Israel across the time difference?"
4. "Do CSEs write scripts for customers with the PowerShell module and the API, like the ones in your Community repository? Which do customers ask for most?"
5. "Is the CSE team in Charlotte, and how often would a remote CSE travel to the office, to customers or to trade shows?"

### Gaps
- None.

## 7. Site subjects to study, and topics the site lacks

### Takeaway
The site covers networking, firewalls (AWS style), Windows sign-in basics, APIs, scripts and customer handling. It lacks microsegmentation, Windows Firewall in depth, the admin protocols attackers use, and PowerShell.

### Cited Findings
- Subject ids and names from `site/data/subjects.js` (checked 2026-12-23). "Microsegmentation" appears only in `site/data/interview/devops-deep.js` and `site/data/q/osbasics.js`; "Windows Firewall" only as a one-line host firewall term (`site/data/t/netdeep.js`) and in networking terms; Active Directory, Group Policy and Kerberos appear as terms (`site/data/t/itsupport.js`, `site/data/t/osbasics.js`), not as a subject on their own (grep, 2026-12-23). Valid subjects missing from the brief's scratchpad list and used below: `worktools`, `hire-fit`, `hire-intro`, `hire-manager`.

### Inferences
Study sheet for the job family: `site/prepare.html?job=support`.
- More important:
  - `net-short` Networking in short: the OSI question was asked twice.
  - `tcp` TCP, UDP and ports: a firewall that drops gives a timeout, a closed port gives "refused"; the key diagnostic.
  - `firewalls` Security groups, network ACLs and flow logs: AWS-flavored, but stateful versus stateless and proving a block carry over to Windows Firewall.
  - `it-desk` Windows accounts, PCs and the IT service desk: Active Directory, Group Policy and Kerberos terms.
  - `worktools` Tools in the posting that you have not used: Active Directory and PowerShell.
  - `scripts` Log files and small scripts; `api` APIs: pages, limits, retries and webhooks: the REST API and scripting must-haves.
  - `onboarding` Onboarding and customer success: from purchase to protected assets.
  - `patterns` It stops halfway, fails sometimes, or works only here: "it broke after enforcement" cases.
  - `incident` Lead an incident: a block rule that stops a business system.
  - `roleplay`, `explain`: training and calming an admin.
  - `leader` The talk with a founder or a senior leader: CEO rounds were reported for two of three customer-facing hires.
  - `limit` When the questions go deeper than you know: Active Directory depth.
  - `stories`, `why`, `recruiter`, `questions`.
- Less important:
  - `os` (what is different on Windows), `signin` (MFA and identity providers), `websec` (attacks), `hybrid` (VPN, for Secure Remote Access), `linux-net`, `k8s`, `tam-account`, `advise`, `demo` and `pilot` (presales overlap reported in 2024), `postmortem`, `reply`, `writing`, `ai-tools` (AI Segmentation), `hire-fit`, `hire-intro`, `hire-manager`.
  - `code-puzzle`: no customer-facing report mentions an algorithm round, but one Customer Engineer report was tagged "skills test", so it is not Can skip.
- Can skip: none; no report shows what the CSE rounds leave out.
Missing from the site:
- Microsegmentation and zero trust basics: east-west traffic, lateral movement, allow lists, learning then enforcement, blast radius.
- Windows Defender Firewall in depth: profiles, inbound and outbound rules, rule order, Group Policy and local rules, the Windows Filtering Platform, the firewall log, PowerShell firewall cmdlets.
- Admin protocols and lateral movement: RDP, SMB, WinRM, WMI, RPC, SSH, PsExec, and why just-in-time MFA on those ports stops ransomware from spreading.
- Active Directory for segmentation: domain controllers and their traffic, service accounts, Kerberos and NTLM.
- PowerShell for admins: modules, Invoke-RestMethod with a token, CSV in and out, loops over assets.
- OT and IoT segmentation: why agents cannot run on industrial devices, switch-based controls.
- Customer success for a security rollout: milestones, break-glass plans, change windows, progress reports.

### Gaps
- None.

## 8. Risks for this candidate

### Takeaway
The biggest risk is the must-have Windows stack: Active Directory, PowerShell and Windows administration are not in the CV. Second, the bar may be higher than "3+ years": Comeet tags the job Senior, the Israel twin asks 5+ years, and the pay tops out at $160,000.

### Cited Findings
- Active Directory, PowerShell and Windows are must-haves and missing from `cv.md`; REST APIs and Python fit (as of 2026-12-23; [report 198](../../career-data/reports/198-zero-networks-2026-12-23.md))
- Comeet experience level "Senior"; 3+ years asked; the Ramat Gan CSE asks 5+ years; pay $130,000 to $160,000 (as of 2026-12-23; [Comeet board](https://www.comeet.com/jobs/zeronetworks/39.00F)). Built In lists the same job as "Mid level" (review, as of 2026-12-23; [Built In](https://builtin.com/job/customer-success-engineer/13864891))
- Review addition (2026-12-23): a Glassdoor employee review by a current Customer Success Engineer in Austin, TX, dated 2026-09-02, lists five conversations (recruiter, hiring manager, the Customer Engineering presales lead, the CEO, HR), steady communication, and processes and tooling still being built by the staff; no questions given. [candidate reports only] (read in the reviews section of the [Glassdoor overview](https://www.glassdoor.com/Overview/Working-at-Zero-Networks-EI_IE4266763.11,24.htm); the [review page](https://www.glassdoor.com/Reviews/Employee-Review-Zero-Networks-E4266763-RVW105427139.htm) returned HTTP 403)
- "Ideal candidate is based in Charlotte, but we are open to other remote locations" (as of 2026-12-22; [posting](https://zeronetworks.com/careers/details?uid=F5.778))
- 2024 Customer Engineer review: one job covered presales, post-sales, customer success, support, scripting, trade shows and travel. [candidate reports only] ([Glassdoor review](https://www.glassdoor.com/Interview/Zero-Networks-Interview-E4266763-RVW90973074.htm)). The 2026 CSE posting names no travel or on-call; the Chicago Customer Engineer posting requires travel (as of 2026-12-23; [Comeet board](https://www.comeet.com/jobs/zeronetworks/39.00F))
- Interview experience 37.5% positive; two 2026 reports and one 2025 report describe no answer after the final rounds (R&D roles in Israel). [candidate reports only] (section 1)
- No citizenship, clearance or sponsorship line (as of 2026-12-22; posting)

### Inferences
- Answer the gap with the plan in the report: Python and REST APIs now; Active Directory basics and PowerShell first; the PowerShell module wraps the same REST API, so the API knowledge transfers.
- Hours: R&D and some support sit in Israel, 7 hours ahead of US Eastern time; escalations may mean early meetings. Ask.
- No timed algorithm test is reported for customer-facing roles.

### Gaps
- Whether Charlotte-based candidates are strongly preferred; travel share.

## 9. Coverage

### Takeaway
Evidence strength: Weak for this exact role (no CSE report; two 2024 Customer Engineer reports), Medium for the company's process, and strong for the product, the team and 2026 news.

### Cited Findings
- Review addition (2026-12-23): one more report, the 2026 CSE employee review in section 8, brings the count to 12, with 8 from 2025 or 2026 and 4 customer-facing.
- Candidate reports counted: 11. Glassdoor read in full: 8 (Customer Engineer 2024 twice; Regional Sales Manager 2026; QA Engineer 2026 and 2025; Software Engineer 2026 and 2025; Software Developer 2026). Glassdoor seen only as search summaries: 3 (Lead Frontend Engineer, December 2025; two 2024 engineering reports). From 2025 or 2026: 7. Customer-facing: 3. Employer interview pages: none. Aggregates: Glassdoor statistics (24 interviews; 2 Customer Engineer).
- Not searched or blocked: Blind, RepVue and Indeed (not searched); Reddit (one search, no thread); 1point3acres (one search, no Mandarin report); Business Wire and VMBlog (HTTP 403); one Glassdoor list page (security check, not bypassed). Gartner Peer Insights and G2 were seen only in a search summary; they are product reviews, not interviews (one reviewer named gaps in Linux outbound rules; another said implementation pricing was a drawback).
- Sparse: everything specific to the CSE rounds; any scripting or training exercise; follow-up depth.
- Missing site topics: microsegmentation basics; Windows Firewall in depth; admin protocols and lateral movement; Active Directory for segmentation; PowerShell; OT segmentation; customer success for a security rollout.

### Inferences
- The card should lead with the Windows stack gap and the OSI question, and use the Community script names as practice scenarios.

### Gaps
- See sections 1 and 3.

# RFA (Richard Fleischman & Associates): Automation Engineer (tracker #149)

Researched 2026-12-23 for the card `career-data/interview-prep/rfa-automation-engineer.md`. Inputs read: evaluation report `career-data/reports/149-rfa-2026-12-22.md` (score 3.4, Consider, legitimacy High Confidence, status Applied 2026-12-23), job description `career-data/jds/149-2026-12-22_rfa_automation-engineer.md`. The study site (`site/data/`) says nothing about RFA (grep, 2026-12-23).

Research limits: no candidate report for this employer was found, so the process sections are inference and say so. The shared web search budget ran out after two interview searches, so Reddit (r/msp, r/sysadmin), Blind and 1point3acres were not searched for MSP automation interviews.

## 0. Which company "RFA" is

### Takeaway
RFA is Richard Fleischman & Associates, a New York managed IT and security services provider (MSP) for financial firms, owned since August 2025 by Titan, an AI holding company backed by General Catalyst. Do not confuse it with "RFA Engineering", an unrelated Iowa company whose reviews dominate Glassdoor searches.

### Cited Findings
- RFA's site footer reads "© 1989 to 2026 Richard Fleischman & Associates" (dash replaced here), and its careers page lists the same openings as the Lever board `jobs.lever.co/rfa-2`, including "Automation Engineer" in the "Automation" category, Remote, United States (as of 2026-12-23; [RFA careers](https://www.rfa.com/careers), [Lever board](https://jobs.lever.co/rfa-2)).
- An August 2026 release calls RFA a managed services provider for financial services, "founded in 1989 as Richard Fleischman & Associates" (2026-08-04; [PR Newswire](https://www.prnewswire.com/nl/persberichten/rfa-unveils-its-next-chapter-the-first-ai-native-msp-redefining-it-services-for-financial-institutions-302842193.html)).
- Glassdoor reviews titled "RFA Engineering" mention Des Moines and Urbandale, Iowa, and a C++ coding challenge on TestDome; they belong to a different company (search snippet, 2026-12-23; [Glassdoor](https://www.glassdoor.com/Interview/RFA-Engineering-Interview-E278951-RVW99436538.htm)).

### Inferences
- The card should not use any "RFA Engineering" review.

### Gaps
- None.

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
No reports either way. Neither RFA nor any candidate has published this process. The only process facts: the Lever form had no custom questions, and RFA says AI tools may assist parts of its hiring, with humans making final decisions.

### Cited Findings
- RFA's Lever board notes that AI tools may assist parts of the hiring process and that final decisions are made by humans (as of 2026-12-23; [Lever board](https://jobs.lever.co/rfa-2)).
- The application had no custom questions (report status line, 2026-12-23; `career-data/reports/149-rfa-2026-12-22.md`).
- The posting is live, Remote, United States, team "Automation", posted 2026-11-11, pay not posted (as of 2026-12-23; [Lever API](https://api.lever.co/v0/postings/rfa-2?mode=json), [posting](https://jobs.lever.co/rfa-2/865ae573-f2bb-457f-be9c-d2a62effd498)).
- RFA's careers page does not describe the interview process (as of 2026-12-23; [RFA careers](https://www.rfa.com/careers)).

### Inferences
- A plausible order, by analogy with MSP engineering hiring and not from any RFA source: recruiter screen, hiring manager (automation lead or someone in the CTO's group), a technical conversation that may include a scripting or design exercise (PowerShell, an RMM policy, an AI ticket-triage flow), then a talk with a senior leader. Treat every step as unconfirmed and ask the recruiter.
- An AI resume screen may sit in front of the recruiter, so the CV's keywords matter at RFA more than usual. (Review, 2026-12-23: RFA's own Lever board says it may use AI tools to review applications and analyze resumes, and that people make the final decisions; the keyword point stays an inference.)

### Gaps
- Number of rounds, test platform, take-home, time to offer: no reports either way.

## 2. What each round tests

### Takeaway
With no reports, the posting is the best guide. It asks for three things: MSP-style Windows and RMM automation, security automation (SOAR, vulnerability fixes), and AI agents with guardrails. The candidate is strong on the third and new to the first two.

### Cited Findings
- Required: 3 to 5 years in applications systems administration or systems automation in an MSP; PowerShell or Python automation; Windows scripting; Azure; Intune scripting and software deployment; RMM platforms (NinjaOne, ConnectWise Automate: scripting, monitors, policies, automated remediation); SOAR (Microsoft Sentinel playbooks, Tines, Cortex XSOAR or similar); RPA and workflow tools (Rewst, Power Automate, Azure Logic Apps, n8n); daily use of AI tools with prompt work and "critical review of AI-generated code"; responsible AI (privacy, access control, limits of AI output); basic data analysis (Excel, SQL, Power BI, Looker) (posted 2026-11-11; [posting](https://jobs.lever.co/rfa-2/865ae573-f2bb-457f-be9c-d2a62effd498)).
- Duties include automated remediation of known vulnerabilities on client systems; RMM policies, monitors and self-healing fixes for alerts, patching, software deployment and configuration drift; AI workflows and agents (Copilot Studio, Azure OpenAI, LLM APIs) for ticket triage and summaries; SOAR playbooks that enrich and triage security alerts across EDR, SIEM, email security and PSA ticketing; guardrails (human-in-the-loop review, testing, version control, logging, data privacy); change management and testing; client calls and on-site meetings with Account Management and Sales (same posting).
- Nice to have: Linux, REST APIs, AI agents with tool calling, RAG and MCP, ConnectWise PSA, IT Glue and Microsoft Graph APIs, Defender, Sentinel and Conditional Access, Git and CI/CD for scripts, ITIL, Microsoft 365 tools, networking (DHCP, DNS, SNMP, WMI, CIM), VMware, .NET (same posting).

### Inferences
- A technical round is likely to probe how safely the candidate would push an automated change to many client machines, and how an AI triage flow keeps a person in the loop. Both come straight from the duties.

### Gaps
- Whether any round is hands-on (live PowerShell, a take-home script): no reports either way. Keep PowerShell on the study list because the posting requires it.

## 3. Reported questions and follow-up depth

### Takeaway
No reported questions exist for RFA. Use the posting-derived questions below and prepare a follow-up chain for each.

### Cited Findings
- None found (see Coverage).

### Inferences
- Likely questions `[inferred from JD]`, each with the follow-up chain to prepare:
  - Walk through a PowerShell or Python script you wrote to fix a recurring problem. Then: how do you make it safe to run twice, what does it log, and how does it fail?
  - How would you push an automated vulnerability fix to 500 machines across many client tenants? Then: pilot group and rings, how you detect a bad rollout, how you roll back, who approves the change for a regulated client.
  - Design an AI ticket-triage flow on the PSA queue. Then: what the model may do alone versus with a human, how you keep client data private, how you test it before and after launch.
  - Sketch a SOAR playbook for a suspicious email alert. Then: which systems it enriches from (EDR, SIEM, email security), when it contains on its own, and how it opens a ticket.
  - When would you build an integration in Rewst, Power Automate, Logic Apps or n8n instead of code? Then: how you version and review it.
  - Tell a time you reviewed AI-written code and found a problem.

### Gaps
- 1point3acres ("RFA 面经"), Reddit r/msp and r/sysadmin: not searched; the shared search budget ran out.

## 4. Values and the behavioral round

### Takeaway
RFA publishes no list of company values. Its careers page offers four reasons to join instead. No report describes a behavioral round.

### Cited Findings
- "Why RFA" on the careers page: "Work that matters" ("Own the technology that keeps global financial firms trading, secure, and compliant."); "Learn from specialists" ("Sit alongside vCISOs, cloud architects, and AI engineers who set the standard in finance."); "Global footprint" ("Six offices across North America and Europe, with genuine mobility between them."); "Invested in you" ("Certifications, conference budgets, and a clear path from engineer to technical leadership.") (as of 2026-12-23; [RFA careers](https://www.rfa.com/careers)).
- The August 2026 release stresses "the speed of automation alongside human oversight" and AI agents that "work alongside RFA's team" (2026-08-04; [PR Newswire](https://www.prnewswire.com/nl/persberichten/rfa-unveils-its-next-chapter-the-first-ai-native-msp-redefining-it-services-for-financial-institutions-302842193.html)).

### Inferences
- Behavioral questions are likely to test client communication (the posting asks for asking "relevant questions to gather relevant details"), handling several priorities, and judgment about when not to automate. Prepare stories on a client-facing requirement call, a risky change you slowed down, and an automation that saved measurable time.

### Gaps
- Behavioral format and interviewers: no reports either way.

## 5. Company facts, news 2025 to 2026, and the team

### Takeaway
RFA serves private equity, hedge funds and other investment firms. Since Titan bought it in August 2025, it has rebranded as "the first AI-native" MSP, with AI agents doing first-pass ticket work and engineers checking it. The Automation team is the remote U.S. group that builds those automations.

### Cited Findings
- Clients and services: private equity and portfolio companies, hedge funds, asset management, venture capital, family offices, private credit, law firms and fund administrators; services are Managed AI (new), Managed Cybersecurity, Managed IT, Managed Cloud (Azure, AWS and Microsoft 365), Compliance and Advisory (virtual CISO) and Development (Snowflake or Databricks warehouses modeled in dbt) (as of 2026-12-23; [RFA home](https://www.rfa.com/)).
- Scale claims: 35+ years, 700+ financial firms, $1.5 trillion+ client AUM; 99.2% client satisfaction, 98.4% SLA attainment and "40% fewer tickets in year one" (company figures, as of 2026-12-23; [RFA home](https://www.rfa.com/)). The August 2026 release says 700+ firms, over $1 trillion AUM and nine locations in the U.S., Europe and Asia (2026-08-04; [PR Newswire](https://www.prnewswire.com/nl/persberichten/rfa-unveils-its-next-chapter-the-first-ai-native-msp-redefining-it-services-for-financial-institutions-302842193.html)). In August 2025 RFA had about 300 employees and 400+ fully outsourced clients (2025-08-13; [Hedgeweek](https://hedgeweek.com/news/titan-backs-rfa-secures-74m-general-catalyst-led-funding-round)).
- Offices on the homepage: New York, Boston, Connecticut, San Francisco, Raleigh, Miami, Toronto, London, Luxembourg, Paris, Singapore (as of 2026-12-23; [RFA home](https://www.rfa.com/)). The careers page says six offices in North America and Europe ([RFA careers](https://www.rfa.com/careers)). Open roles also sit in Quezon City and India ([Lever API](https://api.lever.co/v0/postings/rfa-2?mode=json)).
- August 2025: Titan, a new AI holding company co-founded by Saurin Patel and David Heffernan, raised $74 million led by General Catalyst and made RFA its first acquisition; Titan's platform is to use AI agents for repetitive IT support tasks; General Catalyst expects AI could take up to 30% of the workload (2025-08-13; [Hedgeweek](https://hedgeweek.com/news/titan-backs-rfa-secures-74m-general-catalyst-led-funding-round)). General Catalyst argues AI roll-ups could triple MSP net margins and aims to make each technician more effective (2025-08-12; [General Catalyst](https://www.generalcatalyst.com/stories/our-investment-in-titan)).
- August 2026: RFA launched its "AI-native" platform: AI agents gather diagnostics, correlate signals across systems and act on repetitive ticket work, while RFA engineers validate diagnoses and decide actions; a new client portal with a security dashboard and live chat; Managed AI Services built on Claude, ChatGPT and Microsoft Copilot, including Claude connector and skills development and custom AI agents. New leaders were named for President, COO, CTO and CRO (names left out of this public note) (2026-08-04; [PR Newswire](https://www.prnewswire.com/nl/persberichten/rfa-unveils-its-next-chapter-the-first-ai-native-msp-redefining-it-services-for-financial-institutions-302842193.html)).
- The leadership page lists no CEO; the CTO "leads engineering across the stack, including Titan's agentic core" (as of 2026-12-23; [RFA leadership](https://www.rfa.com/meet-our-team)).
- The team: the posting says the Automation Engineer works "closely with other Automation Engineers" and with the service desk, security and project teams (posted 2026-11-11). It is the only Automation-team opening and the only U.S.-remote engineering opening on the board; service desk, network, SOC and systems roles are in Quezon City or India; the Client Services Engineer is on-site in New York (as of 2026-12-23; [Lever API](https://api.lever.co/v0/postings/rfa-2?mode=json)).
- Pay reference: a New York on-site Client Services Engineer posting showed $80,000 to $100,000 (search snippet only; [Built In NYC](https://www.builtinnyc.com/job/client-services-engineer/8926509)). Confirmed on 2026-12-23 in the Lever postings API, which lists a salary range of 80,000 to 100,000 USD a year for that posting ([Lever API](https://api.lever.co/v0/postings/rfa-2?mode=json)).

### Inferences
- The automation work likely feeds Titan's agentic platform, so the candidate's agent, MCP and human-in-the-loop work is directly relevant. Ask how the Automation team and Titan's engineers split the work.
- Figures disagree across RFA's own pages (400+ versus 700+ clients; $1 trillion versus $1.5 trillion; six, nine or eleven offices). Quote them as "RFA says".

### Gaps
- Team size, manager, and which RMM and PSA tools are standard today: not public.

## 6. Five questions to ask

### Takeaway
Ask how the role meets Titan's platform, which tools are standard, how risky changes are gated, how success is measured, and what "on-site" means.

### Cited Findings
- Grounding: the Titan deal, the August 2026 platform launch, the posting's duties, and the homepage ticket-reduction claim (cited above).

### Inferences
1. How does the Automation team split work with the engineers building Titan's agentic core? Would I build on that platform, on the RMM and PSA tools, or both?
2. Which RMM and PSA tools are standard across clients today, and is a move to one stack under way?
3. How does an automated remediation get approved and rolled out to regulated clients: pilot groups, change board, rollback?
4. How will you measure this role in its first six months: tickets removed, time to resolve, patch compliance, the "40% fewer tickets" goal?
5. What do client "on-site meetings" mean for a remote U.S. hire: which cities, and how often?

### Gaps
- None.

## 7. Site topics to study, in order, and topics the site lacks

### Takeaway
Agents with guardrails, scripts, the Windows and Intune service desk subject, and Azure come first. The site has no page on RMM, PSA, patching at scale, SOAR playbook design or low-code automation tools.

### Cited Findings
- Grep of `site/data/` (2026-12-23): no mention of RMM, PSA, ConnectWise, NinjaOne, IT Glue or Rewst; SOAR about 12 mentions, SIEM about 38, configuration drift 9, Copilot Studio 2, Logic Apps 1, Defender 1; PowerShell about 45 and Intune about 43 mentions (Intune sits in the `it-desk` subject's deeper section `it-m365`).

### Inferences
- More important: `agents` (AI ticket triage with a person in the loop); `scripts` (scripts that fail safely); `it-desk` (Windows accounts, PCs, tickets, and Intune and Microsoft 365 in its deeper section); `azure`; `release` (staged rollout and rollback, for fixes pushed to client machines); `api` (APIs, webhooks and retries, for PSA and RMM integrations); `design-connect` (keep two systems in step); `websec` (vulnerability context).
- Less important: `monitoring` (RMM monitors and alerts), `incident` (SOAR incident response), `signin` (Entra and Conditional Access), `aieval` (testing an AI workflow), `ai-tools` (the posting asks for daily AI use and review of AI code), `git` and `pipeline` (version control and CI for scripts), `os` (Windows differences), `dns` and `net-short` (DHCP and DNS in the nice-to-have list), `linux-short`, `sql` (basic data analysis), `explain` and `discovery` (client calls), `stories`, `why`, `questions`.
- Not on the list: data modeling, warehouse and design-interview subjects. The posting does not ask for them; no reports either way.
- Not on the site yet: MSP basics (RMM, PSA, documentation tools such as IT Glue, many client tenants); patch management and vulnerability remediation at scale; PowerShell for Windows administration in depth (remoting, error handling, safe reruns); Intune scripts and app deployment; SOAR playbook design (Sentinel playbooks on Logic Apps); RPA and low-code tools (Rewst, Power Automate, Logic Apps, n8n); Microsoft Graph API; ITIL change management; Copilot Studio.

### Gaps
- None.

## 8. Risks for this candidate

### Takeaway
No clearance or citizenship wording. The risks are the missing MSP tool stack, unclear on-site travel, unposted pay, an AI resume screen, and a company in the middle of an ownership and strategy change.

### Cited Findings
- No citizenship, clearance or sponsorship line (report, 2026-12-22).
- Most required tools are missing from the CV: MSP years, RMM, Intune, SOAR, RPA tools, Windows and PowerShell (report, 2026-12-22).
- On-site client meetings: where and how often not stated (posting, 2026-11-11). RFA's U.S. offices are in New York, Boston, Connecticut, San Francisco, Raleigh and Miami (homepage, 2026-12-23); none in Northern Virginia.
- AI may assist hiring decisions (Lever board, 2026-12-23).
- Leadership changed in August 2026 and the company relaunched as AI-native the same month (PR Newswire, 2026-08-04).

### Inferences
- The role may change as Titan's platform takes on more ticket work; ask how the job looks in a year.
- Financial-industry clients may require background checks for engineers who touch their systems; no RFA source says so.
- Timed algorithm test: no reports either way; a practical scripting exercise is more likely for this kind of role, but that is unconfirmed.

### Gaps
- Pay band: not posted.

## Coverage

### Takeaway
Zero candidate reports for this employer. Everything about the process is inference from the posting, and the card should say so plainly.

### Cited Findings
- Candidate reports counted: 0 (Glassdoor, Blind, Reddit, LeetCode Discuss, Indeed, 1point3acres). Glassdoor hits for "RFA" were the Iowa company "RFA Engineering" (one 2024 and one 2025 report seen in snippets) and are excluded. Reddit, Blind and 1point3acres were not searched because the shared search budget ran out.
- Employer pages: 5 (homepage, careers page, leadership page, Lever board and API, the posting). News: 3 (PR Newswire 2026-08-04, General Catalyst 2025-08-12, Hedgeweek 2025-08-13). ChannelE2E coverage returned 403.

### Inferences
- Intel is sparse: rounds, tests and timing all need the recruiter's answer.
- Disagreement with the evaluation report: none on facts. The report does not mention the Titan ownership or the August 2026 AI-native relaunch, which change what the interviews will care about (agents, guardrails, automation at scale). Its line "No coding test is mentioned" is true of the posting; no reports either way. The site has nothing on RFA.
- Missing site topics: listed in section 7.

### Gaps
- Needed next: Reddit r/msp and r/sysadmin threads on MSP automation engineer interviews (archetype evidence), 1point3acres, and the recruiter's own description of the rounds.

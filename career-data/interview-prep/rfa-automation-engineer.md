# Interview Intel: RFA, Automation Engineer

**URL:** https://jobs.lever.co/rfa-2/865ae573-f2bb-457f-be9c-d2a62effd498
**Legitimacy:** High Confidence
**Report:** [149](../reports/149-rfa-2026-12-22.md)
**Tracker:** #149, score 3.4/5, status Applied (as of 2026-12-23); applied 2026-12-23 ([14])
**Researched:** 2026-12-23
**Sources:** 0 Glassdoor reviews (searched: every "RFA" result was RFA Engineering, an unrelated Iowa company, and is left out), 0 Blind posts (not searched), 0 Reddit threads (searched; Reddit, including r/msp and r/sysadmin, could not be reached), 0 LeetCode Discuss posts (not searched), 0 1point3acres or other Mandarin posts (searched: none), 0 other candidate reports (Indeed showed only RFA Engineering; CareerBliss has one employee review page with 4 ratings and no interview content), 5 employer pages, 7 news and other (0 candidate reports in all, 0 of them from 2025 or 2026; Titan, the owner, has none either); plus 5 repository files.
**Audiences covered:** recruiter-screen, hiring-manager, peer-tech, panel-mixed
**Evidence strength:** Weak: no interview report exists for Richard Fleischman & Associates or its owner Titan in any source that could be read, so every step and question here is inferred from the posting.
**Process in one line:** unknown. RFA's job board says AI tools may help review applications and resumes, with people making the final decisions; the rest is a guess from the posting, not from any RFA source: a recruiter, a hiring manager, a technical talk that may include a scripting or automation design exercise, then a senior leader. Ask the recruiter for every step.
**Study first:** [Agents that act, and their limits](../../site/subject.html?id=agents), [Log files, scripts and SRE coding tasks](../../site/subject.html?id=scripts), [Patch management: rings, pilots and compliance](../../site/subject.html?id=patch), [Windows accounts, PCs and the IT service desk](../../site/subject.html?id=it-desk)
**Biggest risk:** most of the required tool list (MSP years, RMM, Intune, Windows scripting, SOAR, RPA tools) is not on your CV, and nothing is known about how RFA tests it.

## The 15-minute version (More important)

- Right company first: RFA is Richard Fleischman & Associates, a managed IT and security services provider (MSP) for financial firms, founded in 1989 (as of 2026-08-04; [6]). Glassdoor's "RFA Engineering" is an unrelated Iowa company; ignore its reviews (as of 2026-12-23; [12]).
- No interview report exists for this RFA, or for its owner Titan, in any source that could be read (as of 2026-12-23; [15]). Every step and question below is inferred. Ask the recruiter for each round, any hands-on test, and the rules on AI tools. RFA's job board says AI tools may help with parts of hiring and that people make the final decisions (as of 2026-12-23; [2]).
- Context that will shape the questions: Titan, an AI holding company that raised $74 million in a round led by General Catalyst, bought RFA as its first acquisition in August 2025 (as of 2025-08-13; [8]). In August 2026 RFA relaunched as an AI-native MSP: AI agents gather diagnostics and act on repetitive ticket work, while engineers check the diagnosis and decide the action (as of 2026-08-04; [6]). This job builds that kind of automation across RMM tools (remote monitoring and management of client machines), PSA tools (tickets and billing), security and cloud tools (as of 2026-11-11; [1]).
- What likely decides it: safe automation at scale for regulated clients: scripts that are safe to run twice, staged rollout with rollback, and AI with a person in the loop [inferred from JD] ([1]).
- The one exercise: talk through pushing an automated vulnerability fix to 500 machines across many client tenants: a pilot group and rings, how you spot a bad rollout, how you roll back, and who approves the change for a regulated client; then where an AI agent may propose the fix and what stops it from running alone [inferred from JD].
- Biggest gap: 3 to 5 years in an MSP, RMM tools (NinjaOne, ConnectWise Automate), Intune, Windows scripting, SOAR (security playbook automation) and RPA (workflow automation) tools are required and not on your CV (as of 2026-12-22; [13]). Answer: "I have not worked in an MSP. I have built the same kind of flows in code," then the Volvo Cars GPT support classifier (cut processing time 90 percent), the tool-calling agent with human approval at Proptimal, MCP and RAG, and Azure with Terraform and GitHub Actions ([13] [17]). Learn RMM, PSA, Intune and PowerShell basics first, and claim only what you have actually learned.
- For "why us": RFA says it serves 700+ financial firms (as of 2026-12-23; [4]), and its 2026 platform puts AI agents in front of ticket work with engineers checking them, the same pattern as your human-in-the-loop agent ([6] [17]).
- Open practical points: pay is not posted, so ask for the range at the recruiter screen and give a number inside it ([The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay)); the duties include client on-site meetings, with place and frequency not stated; RFA's U.S. offices are in New York, Boston, Connecticut, San Francisco, Raleigh and Miami, none in Northern Virginia (as of 2026-12-23; [1] [4]).

## Interview steps, in order (More important)

Typical number of rounds and time to offer: no reports either way (as of 2026-12-23; [15]). The Lever form had no custom questions (as of 2026-12-23; [14]). Every step after the first is [inferred from JD].

| # | Step | Format, length, platform | Who you meet | What it tests | Evidence |
|---|------|--------------------------|--------------|---------------|----------|
| 1 | Application screen | Lever; AI tools may assist; people make final decisions | Not applicable | Your CV against the posting's tool list | [2]; the keyword point [inferred] |
| 2 | Recruiter screen | Not reported | A recruiter | MSP background, scripting, pay, on-site meetings | [inferred from JD] |
| 3 | Hiring manager | Not reported | Likely an automation lead; the CTO's group runs engineering | Automation design, AI guardrails | none; [inferred from JD]; CTO's remit [5] |
| 4 | Technical talk or exercise | Not reported; could be a PowerShell script, an RMM policy, a SOAR playbook or an AI triage design | Engineers | Safe automation at scale | [inferred from JD] |
| 5 | Senior leader or client-facing talk | Not reported | A senior leader | Client communication, judgment | [inferred from JD] |

## What each round tests, and how to prepare (More important)

### Recruiter screen (Less important)
- Reported: nothing.
- Likely [inferred from JD]: years in an MSP; PowerShell or Python; Windows scripting; Azure and Intune; daily AI use; client calls and on-site meetings ([1]).
- Your angle: one minute that ties your AI automation work to the posting's first goal, fewer tickets.
- Ask: the rounds and any test, the AI rules, the pay range, where and how often on-site meetings happen, and whether the work runs on Titan's platform.

### Hiring manager (More important)
- Reported: nothing. Likely [inferred from JD], each with its follow-up chain:
  - Walk through a script you wrote to fix a recurring problem. Then: how is it safe to run twice, what does it log, and how does it fail?
  - Design an AI flow that triages and summarizes tickets in the PSA queue. Then: what the model may do alone and what needs a person, how client data stays private, and how you test it before and after launch.
  - How would you measure an automation: tickets removed, time to resolve, patch compliance? RFA's home page claims 40 percent fewer tickets in year one (as of 2026-12-23; [4]).
- Your angle: [Agentic] the Proptimal agent, where the model proposes, a deterministic engine computes every number and a person approves ([17]).

### Technical talk or exercise (More important)
- Reported: nothing. Whether any round is hands-on: no reports either way. Keep PowerShell on the list because the posting requires it ([1]).
- Likely [inferred from JD]:
  - The 500-machine vulnerability fix from the 15-minute version.
  - Sketch a SOAR playbook for a suspicious email alert. Then: which systems it enriches from (EDR, SIEM, email security), when it contains on its own, and how it opens a PSA ticket.
  - When would you use Rewst, Power Automate, Logic Apps or n8n instead of code? Then: how you version and review the flow.
  - A time you reviewed AI-written code and found a problem; the posting asks for critical review of AI-generated code and output ([1]).
- A chain to rehearse [inferred from JD]: a PowerShell script that fixes something across many machines, then how you tested it before it touched a client, then what happened when it failed on one machine, then how you would let an AI agent run it and what would stop the agent.

### Senior leader or client-facing round (Less important)
- Reported: nothing. Likely [inferred from JD]: a requirements call with Account Management and Sales, juggling several priorities in an agile setting, and judgment on when not to automate ([1]).

## Values and the behavioral round (Less important)

- RFA publishes no list of values. Its careers page gives four reasons to join instead (as of 2026-12-23; [3]): Work that matters (keeping financial firms trading, secure and compliant), Learn from specialists (vCISOs, cloud architects and AI engineers), Global footprint (offices in North America and Europe with mobility between them), and Invested in you (certifications, conference budgets and a path to technical leadership).
- The August 2026 release stresses fast automation with human oversight, and AI agents that work alongside RFA's engineers (as of 2026-08-04; [6]).
- The behavioral round: no reports either way. Likely themes [inferred from JD]: asking the questions that get a client's details, handling several priorities, and judgment about risky changes.
- Stories from your story bank ([17]): [Efficiency] Volvo Cars support classifier (cut 90 percent); [Agentic] human-in-the-loop agent at Proptimal; [Automation] validation automation at Stampin' Up! (cut 50 percent); [Community] reviewing community pull requests for Aden/Hive, for the review of code you did not write; [Standards] the normalized CVE database at CrowdStrike, for vulnerability data. The bank has no story about slowing or stopping a risky change; add one only if a real event comes to mind.

## Company facts (Less important; the first three bullets More important)

- (More important) What it sells: managed IT and security for private equity firms and their portfolio companies, hedge funds, asset managers, venture capital, family offices, private credit, law firms and fund administrators. Services: Managed AI (new), Managed Cybersecurity, Managed IT, Managed Cloud (Azure, AWS, Microsoft 365), Compliance and Advisory (virtual CISO), and Development (Snowflake or Databricks warehouses modeled in dbt) (as of 2026-12-23; [4]).
- (More important) Owner and strategy: Titan, co-founded by Saurin Patel and David Heffernan, plans AI agents for repetitive IT support tasks, and General Catalyst expects AI could take up to 30 percent of the workload (as of 2025-08-13; [8]); General Catalyst argues such AI roll-ups could triple MSP net margins (as of 2025-08-12; [7]). The August 2026 relaunch added a client portal with a security dashboard and live chat, and Managed AI Services built on Claude, ChatGPT and Microsoft Copilot, including Claude connector and skills development; a new President, COO, CTO and CRO were named (as of 2026-08-04; [6]). The leadership page lists no CEO; the CTO leads engineering, including Titan's agentic core (as of 2026-12-23; [5]).
- (More important) The team: the Automation team; you work with other Automation Engineers and with the service desk, security and project teams (as of 2026-11-11; [1]). It is the only Automation opening and the only U.S.-remote engineering opening among 10 live postings; service desk, network and SOC roles are in Quezon City, a systems role in India, and a client services engineer on site in New York (as of 2026-12-23; [2]).
- Scale, as RFA states it (its own pages disagree): 35+ years, 700+ financial firms, $1.5 trillion+ in client assets, 99.2 percent client satisfaction and 98.4 percent SLA attainment (as of 2026-12-23; [4]); over $1 trillion and nine locations (as of 2026-08-04; [6]); about 300 employees and 400+ fully outsourced clients (as of 2025-08-13; [8]).
- Offices: the home page lists New York, Boston, Connecticut, San Francisco, Raleigh, Miami, Toronto, London, Luxembourg, Paris and Singapore; the careers page says six offices in North America and Europe (as of 2026-12-23; [3] [4]).
- Pay reference: RFA's on-site New York Client Services Engineer posting lists $80,000 to $100,000 a year (as of 2026-12-23; [2] [9]). Employee reviews: CareerBliss shows 2.9 of 5 from 4 ratings, too few to mean anything (undated; [11]).
- Titan itself is hiring a tech lead for an AI-powered IT automation platform (search summary; as of 2026-12-23; [10]).

## Five questions to ask (More important)

1. How does the Automation team split work with the engineers who build Titan's agentic core? Would I build on that platform, on the RMM and PSA tools, or both? [the CTO's remit; [5] [6]]
2. Which RMM and PSA tools are standard across clients today, and is a move to one stack under way? [[1]]
3. How does an automated fix get approved and rolled out for regulated clients: pilot groups, a change board, rollback? [[1]]
4. How will this role be measured in its first six months: tickets removed, time to resolve, patch compliance, the 40 percent fewer tickets claim? [[4]]
5. What do client on-site meetings mean for a remote U.S. hire, and how do hand-offs work with the service desk and SOC teams in Quezon City and India? [[1] [2]]

## Site topics to study for this job (More important)

Study sheet for the job family: [DevOps, SRE or platform engineer](../../site/prepare.html?job=devops); for the AI half, [AI engineer](../../site/prepare.html?job=ai-eng). The start page files the title "Automation Engineer" under [Software engineer](../../site/prepare.html?job=swe), whose puzzle and design rounds fit this job less; for RFA there are no reports either way ([16]).

- More important: [Agents that act, and their limits](../../site/subject.html?id=agents) `agents`: AI ticket triage with a person in the loop ([1]).
- More important: [Building an MCP server](../../site/subject.html?id=mcp-build) `mcp-build`: the posting names the Model Context Protocol among the AI skills it wants.
- More important: [Log files, scripts and SRE coding tasks](../../site/subject.html?id=scripts) `scripts`: scripts that fail safely.
- More important: [Windows accounts, PCs and the IT service desk](../../site/subject.html?id=it-desk) `it-desk`: Windows, tickets, and change steps with ITIL words and the change advisory board; its deeper reading covers Microsoft 365, Entra ID and Intune ([16]).
- More important: [Azure operations](../../site/subject.html?id=azure) `azure`: Azure is required ([1]).
- More important: [Releases: strategy, failure and rollback](../../site/subject.html?id=release) `release`: staged rollout for fixes pushed to client machines.
- More important: [APIs: pages, limits, retries and webhooks](../../site/subject.html?id=api) `api`: PSA, RMM and documentation tools joined through APIs and webhooks ([1]).
- More important: [AI tools, in the interview and at work](../../site/subject.html?id=ai-tools) `ai-tools`: daily AI use and review of AI-written code are required ([1]).
- More important: [AI at work: use cases, value and rules](../../site/subject.html?id=ai-biz) `ai-biz`: responsible AI and guardrails are required ([1]); this topic covers when an LLM is the wrong tool and which reviews a risky use needs ([16]).
- More important: [Tools in the posting that you have not used](../../site/subject.html?id=worktools) `worktools`: how to answer for RMM, SOAR and Rewst; its deeper reading covers Power Automate and Copilot Studio ([16]).
- More important: [Connect two systems](../../site/subject.html?id=design-connect) `design-connect`: its deeper reading covers no-code automation in Zapier, Make and n8n ([16]).
- More important: [Security and identity](../../site/subject.html?id=ind-sec) `ind-sec`: it does not name RFA, but covers which flaws to fix first (CISA's KEV list of exploited flaws) and fixing findings by their due date.
- More important: [Patch management: rings, pilots and compliance](../../site/subject.html?id=patch) `patch`: patching and automated remediation on client machines are named ([1]); rings, pilot groups, compliance reports and rollback.
- More important: [Vulnerability management: EPSS, VEX, scanners and ASPM](../../site/subject.html?id=vuln) `vuln`: reviewing known vulnerabilities and automating the fixes is a named duty: which findings to fix first, and why two scanners disagree.
- More important: [Windows administration: PowerShell scripts, Active Directory and Windows Server](../../site/subject.html?id=windows) `windows`: PowerShell is required ([1]); remoting, error handling, scripts that are safe to run twice, and logging.
- More important: [Integration platforms: iPaaS, managed ELT and system flows](../../site/subject.html?id=ipaas) `ipaas`: Rewst, Azure Logic Apps and Microsoft Graph, named in the posting.
- More important: [Employer market: RFA](../../site/subject.html?id=market-rfa) `market-rfa`: how an MSP for investment firms earns its fee, Regulation S-P, the rivals, and RMM, PSA and IT Glue in plain words.
- More important: [Lead an incident](../../site/subject.html?id=incident) `incident`, [Monitoring, targets and alerts](../../site/subject.html?id=monitoring) `monitoring`, [Git](../../site/subject.html?id=git) `git`, [Pipelines: build, test, release](../../site/subject.html?id=pipeline) `pipeline`, [Read and repair code you did not write](../../site/subject.html?id=code-read) `code-read`, [What happens when you open a website](../../site/subject.html?id=open) `open`, [TCP, UDP and ports](../../site/subject.html?id=tcp) `tcp`, [DNS](../../site/subject.html?id=dns) `dns`, [Boot, services and user data](../../site/subject.html?id=boot) `boot`, [SQL](../../site/subject.html?id=sql) `sql` and [Excel](../../site/subject.html?id=excel) `excel`: incident response playbooks, RMM monitors, version control and CI/CD for scripts, review of AI-written code, networking and DNS, Linux servers, and data analysis in Excel or SQL are all named in the posting ([1]).
- Less important: [How sign-in works: Google login, company login and tokens](../../site/subject.html?id=signin) `signin`, [Attacks, encryption and hashing](../../site/subject.html?id=websec) `websec`, [Does the AI work? Test sets and graders](../../site/subject.html?id=aieval) `aieval`, [Many customers, sign-in and the security review](../../site/subject.html?id=design-access) `design-access` (many client tenants), [Operating system basics](../../site/subject.html?id=os) `os`, [Discovery call and mock demo](../../site/subject.html?id=discovery) `discovery` (client calls), [Why this job, why them, and why you?](../../site/subject.html?id=why) `why`, [The pay question, Virginia's pay law and market pay](../../site/subject.html?id=hire-pay) `hire-pay` (pay is not posted, [1]), [Stories: mistakes, conflict, bad news](../../site/subject.html?id=stories) `stories`.
- Can skip: none. No source shows a round that leaves a topic out.

Missing from the site:
- How an MSP runs many client tenants in practice. The site only defines a tenant.
- Intune scripts and app deployment. The site covers enrollment, compliance policies and Remote Help.
- SOAR playbook design: Microsoft Sentinel playbooks, Tines and Cortex XSOAR; enrich, triage, contain, open a ticket.

## Gaps and how to answer them (Less important)

- MSP years (required; missing; [13]): "My 4 years are in data and AI engineering, including support automation at Volvo Cars."
- RMM, Intune and Windows scripting (required; missing; [13]): "I script in Python, C#, Bash and SQL. I have not used NinjaOne or ConnectWise; I would learn the RMM's policy and script model first."
- SOAR (required; missing; [13]): "My security work is a Llama threat classifier and a CVE database at CrowdStrike."
- RPA tools (required; missing; [13]): "I have built the same flows in code, with APIs and webhooks."
- Lead with your strong matches: Python automation, Azure, daily AI use with review of AI code, responsible AI (human approval, local LLMs for secure inference), agents with tool calling, RAG and MCP, REST APIs, Git and GitHub Actions, Linux ([13]).
- A company in change: owner, leadership and strategy all changed within a year ([6] [8]); ask how the job will look in a year [inferred].
- Financial clients may require background checks; no RFA source says so [inferred].

## Sources (Can skip)

1. RFA on Lever, "Automation Engineer", https://jobs.lever.co/rfa-2/865ae573-f2bb-457f-be9c-d2a62effd498, posted 2026-11-11, read 2026-12-23 ([saved copy](../jds/149-2026-12-22_rfa_automation-engineer.md)). employer page
2. RFA Lever board and postings API, https://jobs.lever.co/rfa-2 and https://api.lever.co/v0/postings/rfa-2?mode=json, accessed 2026-12-23 (10 live postings; the note on AI in hiring). employer page
3. RFA, Careers, https://www.rfa.com/careers, accessed 2026-12-23. employer page
4. RFA, home page, https://www.rfa.com/, accessed 2026-12-23. employer page
5. RFA, leadership page, https://www.rfa.com/meet-our-team, accessed 2026-12-23. employer page
6. PR Newswire, RFA's AI-native MSP launch, https://www.prnewswire.com/nl/persberichten/rfa-unveils-its-next-chapter-the-first-ai-native-msp-redefining-it-services-for-financial-institutions-302842193.html, 2026-08-04. news
7. General Catalyst, "Our investment in Titan", https://www.generalcatalyst.com/stories/our-investment-in-titan, 2025-08-12. news
8. Hedgeweek, Titan backs RFA with a $74 million round, https://hedgeweek.com/news/titan-backs-rfa-secures-74m-general-catalyst-led-funding-round, 2025-08-13. news
9. Built In NYC, RFA client services engineer posting, https://www.builtinnyc.com/job/client-services-engineer/8926509, search summary 2026-12-23. other
10. Built In, Titan (titanmsp.ai) jobs page, https://builtin.com/company/titan-titanmspai/jobs, search summary 2026-12-23. other
11. CareerBliss, Richard Fleischman & Associates reviews, https://www.careerbliss.com/richard-fleischman/reviews/, undated, search summary (the page refused automated reads). other
12. Glassdoor, RFA Engineering, a different company (left out), https://www.glassdoor.com/Reviews/RFA-Engineering-Reviews-E278951.htm, search summary 2026-12-23. other
13. Evaluation report 149, [../reports/149-rfa-2026-12-22.md](../reports/149-rfa-2026-12-22.md), 2026-12-22. repository file
14. Tracker row #149, [../data/applications.md](../data/applications.md), and the report's status line, accessed 2026-12-23. repository file
15. Research notes, [`research_notes/Employer cards Onebrief to vCluster/rfa.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Employer%20cards%20Onebrief%20to%20vCluster/rfa.md) and `rfa-followup.md`, 2026-12-23 (every search and its result). repository file
16. Site data, `site/data/subjects.js`, `site/data/paths.js`, `site/data/guide/dc-tech.js` and `site/data/guide/posting-skills.js`, and a search of `site/data/` for MSP terms, 2026-12-23. repository file
17. Story bank, [story-bank.md](story-bank.md), accessed 2026-12-23. repository file

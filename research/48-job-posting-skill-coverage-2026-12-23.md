# 48. What the saved job postings ask for, and how well the site covers it (2026-12-23)

## In short

**Question.** The owner's 170 saved job postings (`career-data/jds/`) name hundreds of skills. Which ones come up most, and does the study site teach each of them?

**Answer.** The postings name 223 distinct skills after merging synonyms. The most named are not technical: written and verbal communication (144 of 170 postings), working across teams (128), scripting and automation (97), ownership (84), stakeholders (82) and documentation (82). Before this work, 29 skills that at least 5 postings name had thin cover (Shallow) or none (Missing) on the site. After it, 28 of those 29 are Covered. The one left is Google Sheets: it now has a topic of its own, but fewer than 5 site items name it, so the tool's rule still says Shallow. All of the 100 most named skills are now Covered; before, 94 were.

**What was added.** 16 new study guide sections with 57 topics, in `site/data/guide/posting-skills.js`. Each topic has a 60-second answer, follow-up questions with answers, key terms, sources, and a tag. Six new subjects hold most of them: Tools in the posting that you have not used; Consulting, scope, and feedback to the product team; Google Cloud for an AWS person; Languages in the posting that you do not use yet; Healthcare data and privacy rules; and Ad tech. Nine existing subjects got a section each. Six term cards (HIPAA, PHI, FHIR, HL7 v2, EHR, goroutine) are in `site/data/t/posting-skills.js`, under a new quiz topic "Healthcare data and privacy". The new subjects are on the study sheets of the job families whose postings name them.

**How to rebuild it.** `node tools/jd-skill-coverage.mjs` reads every posting, the tracker and the whole site, and prints the table in about 4 seconds. The section "How to refresh this" has the options.

Tags in the new sections follow how many saved postings name the skill: 20 or more is More important, 8 to 19 Less important, fewer than 8 Can skip. Of the 57 new topics, 17 are More important, 27 Less important and 13 Can skip.

## Inputs

- **Postings:** 170 files in `career-data/jds/`, 168 Markdown and 2 PDF (read with `pdftotext`).
- **Tracker:** `career-data/data/applications.md`. Row numbers match the 3-digit prefix of the posting files. The tracker changed while this work ran: on the last run, 115 of the 170 postings were Applied, Assessment or Interview (93 on the first run). Only the weighted count depends on it.
- **Job families:** the 22 families of `site/data/paths.js`. A posting belongs to the first family whose title pattern matches its title, or to "Other titles". Data center technician and data center capacity have no saved posting.
- **Site:** every data file listed in `site/data/files.js`, about 6,300 items: guide sections split at each topic heading, interview guide topics, patterns and scenarios, term cards, quiz questions, exercises, subjects, and behavioral prompts.

## Method

1. **Extract.** Five readers each went through 34 postings and listed every required and preferred skill, with the exact words. That gave 3,416 distinct raw names.
2. **Normalize.** The raw names were merged into 223 skills, each with a pattern that finds it in a posting. For example, "Zendesk", "Freshdesk" and "ticketing system" all count as Support ticketing tools. The patterns are the `SKILLS` list at the top of the tool.
3. **Count.** A posting counts a skill once. "Required" counts the postings that name it outside a list of preferred skills ("nice to have", "bonus", "preferred"). "Weighted" counts a posting twice if the tracker says Applied, Assessment or Interview.
4. **Check the counts.** For each skill, the tool's count was compared with how many of the five readers' lists named it. Large gaps in either direction were read by hand, and the pattern was fixed. Examples: "OSI" was matching inside "position", "RoCE" inside "process", and "healthcare" inside benefits text. Benefits, equal opportunity and pay sections are now skipped.
5. **Map.** Each skill points to one or more subjects of `site/data/subjects.js`, or to none.
6. **Score.** Covered means the skill has a subject that exists, at least one site heading names it, and at least 5 site items mention it. Shallow means some site text mentions it, but not all three hold. Missing means no site text mentions it. A skill can also carry its own pattern for the site, such as "Healthcare data standards", where the site uses words like FHIR that a posting may not.
7. **Add.** For every skill in 5 or more postings that scored Shallow or Missing, the research in `reports/Posting skill gaps interview questions.md` found what 2025 and 2026 interviews ask, and new sections were written from it. Technical writing and documentation (82 postings) scored Covered but was thin on how to write a help article or a runbook, so it got a section too.

### Two scores the tool got wrong at first

Two skills scored Shallow only because the tool looked for the wrong words. The site already covered them, so mapping fixed them, and the "before" numbers in this note are taken after these fixes:

- **Cloud platforms in general** (35 postings): postings say "cloud platforms"; the site says "cloud" in many headings.
- **File transfer, SFTP and EDI** (8 postings): the topic "Old systems: files, SFTP and no API" already covers it.

### Limits

- The patterns run on the whole posting, so a skill named only in the "about us" text counts too. The cross-check removed the worst cases, but not all.
- Preferred skills are found by the heading or the line they sit under. Postings that mix required and preferred in one list count as required.
- Coverage is mechanical. Covered means the site names the skill often enough, not that the text is good. The top 20 were also checked by hand (see "The 20 most named skills").
- The site changes every day. Four other sessions added material while this ran, so the item count grew from 6,130 to about 6,300. Some of that growth helped the after-scores.
- How often interviews ask about a skill is a different question from how often postings name it. The research report answers the first; this note answers the second. A skill that many postings name can still get only one screening question in an interview.

## The 20 most named skills

All 20 were Covered before and are Covered now. The last column is the hand check.

| # | Skill | Postings | Required | Subjects | Hand check |
|---|---|---|---|---|---|
| 1 | Written and verbal communication | 144 | 140 | Explain it in plain words; Written answers and ticket exercises | Covered. Written exercises are graded in support hiring, and both subjects practice them. |
| 2 | Cross-functional collaboration | 128 | 128 | Stakeholders and status reports; Stories: mistakes, conflict, bad news | Covered, mostly as stories. The behavioral prompts include "Help from a team you do not manage". |
| 3 | Scripting and automation | 97 | 92 | Log files and small scripts; GTM engineering | Covered. |
| 4 | Ownership and initiative | 84 | 84 | Stories: mistakes, conflict, bad news | Covered as stories, which is how interviews test it. |
| 5 | Stakeholder management | 82 | 80 | Stakeholders and status reports | Covered. |
| 6 | Technical writing and documentation | 82 | 81 | Written answers and ticket exercises | Covered. It was thin on help articles, runbooks and READMEs, so the section "Documentation people use" was added. |
| 7 | Prioritization and time management | 80 | 79 | Stories; Stakeholders and status reports | Covered. |
| 8 | Dashboards and reporting | 77 | 73 | Improve a dashboard | Covered. |
| 9 | Product demos and presentations | 76 | 70 | The mock demo | Covered. |
| 10 | Working with ambiguity and fast pace | 71 | 67 | Break down a vague problem; Stories | Covered. |
| 11 | Customer empathy and relationship building | 68 | 67 | The interviewer plays the customer; Angry customers, and saying no | Covered. |
| 12 | Technical support and customer issue resolution | 66 | 63 | First reply, updates and handover; Support interviews, round by round | Covered. |
| 13 | Python | 65 | 56 | Practical code on messy data | Covered. |
| 14 | Problem solving | 62 | 60 | How to search for a fault, out loud; Break down a vague problem | Covered as a method in fault finding and case rounds. Few headings name it, which is right: it is a habit, not a topic. |
| 15 | Integrations between systems | 61 | 60 | Connect two systems | Covered. |
| 16 | SQL | 58 | 51 | SQL | Covered. |
| 17 | REST APIs | 58 | 54 | APIs: pages, limits, retries and webhooks | Covered. |
| 18 | Customer success, retention and renewals | 55 | 55 | Onboarding and customer success | Covered. |
| 19 | Troubleshooting | 55 | 54 | How to search for a fault, out loud | Covered. |
| 20 | Process improvement, Lean and Six Sigma | 51 | 48 | Industrial engineering: bottlenecks, dispatching, lean and SPC | Covered. Postings outside industrial engineering mean "made a process simpler", which the behavioral prompt "Made a process simpler or faster" covers. |

## The gaps, and what was added

Each row is a skill that 5 or more postings name and that scored Shallow or Missing before. Section titles are the new sections in `site/data/guide/posting-skills.js`.

| Skill | Postings | Before | After | What was added |
|---|---|---|---|---|
| Healthcare | 34 | Shallow | Covered | Healthcare data and privacy rules (5 topics), new subject of the same name, 5 term cards |
| Consulting | 28 | Shallow | Covered | Consulting with customers, and feedback to the product team (5 topics), new subject |
| Product feedback and voice of the customer | 26 | Shallow | Covered | The same section: topics "Feedback you brought to the product team" and "A big customer demands a feature" |
| AI coding tools (Claude Code, Copilot, Cursor) | 22 | Shallow | Covered | AI coding agents at work (4 topics), in the subject AI tools, in the interview and at work |
| Google Cloud | 20 | Shallow | Covered | Google Cloud for an AWS person (4 topics), new subject |
| Java | 18 | Shallow | Covered | Languages in the posting that you do not use yet (5 topics), new subject |
| Code review | 15 | Shallow | Covered | Code review: giving it, taking it, and AI-written code (3 topics), in Read and repair code you did not write |
| Data privacy (HIPAA, GDPR) | 13 | Shallow | Covered | The healthcare section: PHI in a ticket or a log, and GDPR and PII |
| Jira | 12 | Shallow | Covered | Tools in the posting that you have not used (6 topics), new subject |
| Support ticketing tools | 11 | Shallow | Covered | The same section: Zendesk, Jira Service Management, Freshdesk |
| Google Sheets and Workspace | 11 | Missing | Shallow | The same section: Google Sheets: QUERY, XLOOKUP and pivot tables. The Excel subjects teach the same functions. |
| Ecommerce and retail | 10 | Shallow | Covered | Ecommerce basics: the order, the funnel and the numbers (2 topics), in Payment networks |
| Slack and Teams | 10 | Shallow | Covered | Tools in the posting that you have not used |
| Healthcare data standards (HL7, FHIR) | 9 | Shallow | Covered | The healthcare section: HL7 v2, FHIR, EHRs and claims data, and 3 term cards |
| Other BI tools (Sigma, Domo, Qlik, Metabase) | 9 | Shallow | Covered | Tools in the posting that you have not used |
| Ruby, PHP or Perl | 9 | Shallow | Covered | The languages section: C#, Ruby and the rest |
| Go (Golang) | 9 | Shallow | Covered | The languages section: Go: goroutines, channels and errors, and a term card |
| HubSpot | 9 | Shallow | Covered | Tools in the posting that you have not used: HubSpot and Gainsight |
| Advertising technology | 8 | Shallow | Covered | Ad tech: the auction, the impression and two counts that disagree (5 topics), new subject |
| React | 8 | Shallow | Covered | The languages section: JavaScript, TypeScript and React |
| No-code automation (Zapier, Make, n8n) | 8 | Shallow | Covered | No-code automation: Zapier, Make and n8n (2 topics), in Connect two systems |
| C# or .NET | 7 | Shallow | Covered | The languages section: C#, Ruby and the rest |
| Deep learning frameworks (PyTorch) | 7 | Shallow | Covered | PyTorch basics for an LLM application engineer (2 topics), in Machine learning basics |
| Confluence and wikis | 6 | Shallow | Covered | Tools in the posting that you have not used: Jira and Confluence |
| SharePoint and Power Platform | 6 | Shallow | Covered | SharePoint and the Power Platform (2 topics), in Tools in the posting that you have not used |
| AI frameworks (LangChain, LangGraph, LlamaIndex) | 6 | Missing | Covered | Agent frameworks: LangChain, LangGraph and LlamaIndex (3 topics), in Agents that act, and their limits |
| Customer success tools (Gainsight) | 5 | Shallow | Covered | Tools in the posting that you have not used: HubSpot and Gainsight |
| CMMS and DCIM tools | 5 | Shallow | Covered | CMMS and DCIM tools (2 topics), in Capacity planning |
| Virtualization (VMware, hypervisors) | 5 | Shallow | Covered | Virtual machines and hypervisors (2 topics), in Operating system basics |
| Technical writing and documentation | 82 | Covered | Covered | Documentation people use: help articles, runbooks and READMEs (5 topics), in Written answers and ticket exercises |

Where the new subjects sit on the study sheets: Tools in the posting that you have not used is on every recruiter call. Consulting is on the implementation customer round and the forward deployed case. Google Cloud is on the solutions technical talk, the DevOps tools round and the data engineer tools round. Languages is on the data engineer SQL and Python round and the AI engineer coding round. Healthcare is on the implementation technical round and the data analyst business case, and ad tech on the data analyst business case. All are under Less important, with the posting count as the reason.

Skills that fewer than 5 postings name and that are still Shallow or Missing: Ansible (4), cloud cost and FinOps (4), Scala (4), microservices (4), object-oriented design (4, Missing), Node.js (3), ServiceNow (3), HTML and CSS (3), NLP (3, Missing), Python web frameworks (3), C or C++ (2), Oracle Cloud (2, Missing) and R (1). None was worked on.

## What interviews ask about these skills

The full answer, with sources, is `reports/Posting skill gaps interview questions.md`, built from the six notes in `research_notes/Posting skill gaps interview questions/`. In short:

- Interviews ask one screening question about a named tool or domain ("have you used it?", "what is it?"), then a scenario that tests the idea underneath. A tool is tested in depth only when the job runs it, the employer sells it, or the posting says "required" with years.
- The best evidence: "How do you use AI in your work?" (4 candidate reports, and 7 employers that say they score how candidates check AI output), written exercises in support hiring (8 sources), HL7 and FHIR questions at health data companies (5 Glassdoor reports), code review disagreement stories (5 sources), and spreadsheet tasks for analyst jobs.
- The weakest evidence: ad tech, CMMS in project controls, Sigma and Domo, Confluence and Slack, Copilot Studio, and how often Google Cloud is asked by name.
- Most counts come from prep sites and search summaries, so they show what is written about, not measured frequency. Following the owner's rule, no topic is tagged Can skip only because no report mentions it.

## The 100 most named skills

"Main families" gives the three job families with the most postings that name the skill. "Before" is the score before the new material, after the two tool fixes above. Family ids are those of `site/data/paths.js`.

| # | Skill | Postings | Required | Weighted | Main families | Subjects | Before | After |
|---|---|---|---|---|---|---|---|---|
| 1 | Written and verbal communication | 144 | 140 | 240 | implementation 29, support 16, data-analyst 12 | explain writing | Covered | Covered |
| 2 | Cross-functional collaboration | 128 | 128 | 217 | implementation 26, data-analyst 11, support 10 | pm-people stories | Covered | Covered |
| 3 | Scripting and automation | 97 | 92 | 162 | implementation 15, support 9, data-analyst 9 | scripts gtm-build | Covered | Covered |
| 4 | Ownership and initiative | 84 | 84 | 147 | implementation 25, support 10, ai-eng 7 | stories | Covered | Covered |
| 5 | Stakeholder management | 82 | 80 | 136 | implementation 19, pm 9, data-analyst 7 | pm-people | Covered | Covered |
| 6 | Technical writing and documentation | 82 | 81 | 135 | support 13, implementation 9, pm 7 | writing | Covered | Covered |
| 7 | Prioritization and time management | 80 | 79 | 131 | implementation 18, pm 8, ai-eng 7 | stories pm-people | Covered | Covered |
| 8 | Dashboards and reporting | 77 | 73 | 129 | implementation 13, data-analyst 10, bizops 10 | dash | Covered | Covered |
| 9 | Product demos and presentations | 76 | 70 | 123 | implementation 16, solutions 8, ai-eng 6 | demo | Covered | Covered |
| 10 | Working with ambiguity and fast pace | 71 | 67 | 121 | implementation 18, fde 8, support 7 | vague stories | Covered | Covered |
| 11 | Customer empathy and relationship building | 68 | 67 | 111 | implementation 26, solutions 6, pm 6 | roleplay angry | Covered | Covered |
| 12 | Technical support and customer issue resolution | 66 | 63 | 115 | support 16, implementation 14, data-analyst 4 | reply rounds-support | Covered | Covered |
| 13 | Python | 65 | 56 | 118 | ai-eng 10, data-eng 7, support 6 | code-data | Covered | Covered |
| 14 | Problem solving | 62 | 60 | 104 | implementation 17, support 8, data-analyst 5 | method vague | Covered | Covered |
| 15 | Integrations between systems | 61 | 60 | 106 | implementation 9, support 7, data-eng 6 | design-connect | Covered | Covered |
| 16 | SQL | 58 | 51 | 106 | data-analyst 9, data-eng 7, support 7 | sql | Covered | Covered |
| 17 | REST APIs | 58 | 54 | 105 | implementation 10, ai-eng 9, support 9 | api | Covered | Covered |
| 18 | Customer success, retention and renewals | 55 | 55 | 96 | implementation 27, support 7, solutions 5 | onboarding | Covered | Covered |
| 19 | Troubleshooting | 55 | 54 | 93 | support 12, implementation 9, devops 6 | method | Covered | Covered |
| 20 | Process improvement, Lean and Six Sigma | 51 | 48 | 84 | implementation 12, bizops 9, data-analyst 4 | ie | Covered | Covered |
| 21 | Compliance and regulated work (SOC 2, FedRAMP, NIST) | 50 | 47 | 82 | ai-eng 6, pm 6, bizops 6 | design-access qmsr | Covered | Covered |
| 22 | Attention to detail | 49 | 47 | 81 | implementation 8, data-analyst 6, bizops 6 | quality stories | Covered | Covered |
| 23 | Escalation management | 49 | 49 | 81 | implementation 16, support 11, pm 3 | reply incident | Covered | Covered |
| 24 | Data analysis | 46 | 44 | 82 | implementation 11, data-analyst 7, bizops 6 | bizcase | Covered | Covered |
| 25 | Monitoring and observability | 45 | 43 | 77 | support 8, ai-eng 5, implementation 5 | monitoring | Covered | Covered |
| 26 | AI agents and agentic workflows | 44 | 38 | 79 | ai-eng 10, implementation 4, fde 4 | agents | Covered | Covered |
| 27 | AI tools at work | 42 | 39 | 79 | ai-eng 7, support 4, data-analyst 4 | ai-tools | Covered | Covered |
| 28 | Explaining technical ideas to non-technical people | 41 | 38 | 72 | implementation 10, support 6, data-eng 4 | explain | Covered | Covered |
| 29 | Metrics and KPIs | 39 | 39 | 71 | implementation 11, data-analyst 5, analytics-eng 4 | metrics | Covered | Covered |
| 30 | AWS | 39 | 33 | 67 | data-eng 6, implementation 5, devops 4 | aws-core | Covered | Covered |
| 31 | Customer communication | 39 | 37 | 67 | implementation 14, support 7, solutions 6 | reply roleplay | Covered | Covered |
| 32 | Executive communication | 39 | 38 | 67 | implementation 10, solutions 6, fde 5 | leader risk | Covered | Covered |
| 33 | Data governance, lineage and catalogs | 39 | 37 | 66 | implementation 10, support 8, data-eng 4 | quality | Covered | Covered |
| 34 | Data pipelines and ETL/ELT | 38 | 35 | 69 | data-eng 7, implementation 7, data-analyst 5 | pipes | Covered | Covered |
| 35 | Data quality and validation | 38 | 38 | 67 | data-eng 7, data-analyst 7, implementation 5 | quality | Covered | Covered |
| 36 | Account management, upsell and QBRs | 37 | 36 | 65 | implementation 17, fde 3, bizops 2 | onboarding | Covered | Covered |
| 37 | LLMs (large language models) | 36 | 33 | 65 | ai-eng 10, support 4, swe 4 | aicost rag | Covered | Covered |
| 38 | Cloud platforms in general | 35 | 30 | 64 | implementation 5, fde 4, swe 4 | aws-core | Covered | Covered |
| 39 | Git and version control | 34 | 30 | 62 | ai-eng 6, implementation 5, devops 4 | git | Covered | Covered |
| 40 | Healthcare | 34 | 29 | 58 | implementation 7, data-analyst 4, bizops 4 | health | Shallow | Covered |
| 41 | Project management | 34 | 32 | 51 | pm 9, implementation 7, controls 5 | plan | Covered | Covered |
| 42 | SaaS and B2B software | 33 | 27 | 60 | implementation 14, solutions 5, support 4 | metrics | Covered | Covered |
| 43 | Root cause analysis and postmortems | 33 | 33 | 56 | support 10, implementation 4, data-analyst 3 | postmortem | Covered | Covered |
| 44 | Runbooks and playbooks | 32 | 31 | 51 | implementation 10, support 4, fde 4 | incident ready | Covered | Covered |
| 45 | Server hardware and data center operations | 32 | 31 | 51 | implementation 4, fde 4, support 4 | dc-basics hw | Covered | Covered |
| 46 | Customer onboarding and implementation | 31 | 28 | 55 | implementation 19, data-analyst 3, solutions 2 | onboarding | Covered | Covered |
| 47 | CI/CD | 31 | 29 | 54 | data-eng 5, devops 5, swe 4 | pipeline | Covered | Covered |
| 48 | Airflow and orchestration | 31 | 29 | 51 | implementation 5, data-eng 5, swe 3 | pipes | Covered | Covered |
| 49 | Proofs of concept and pilots | 30 | 26 | 55 | ai-eng 8, solutions 5, fde 4 | pilot | Covered | Covered |
| 50 | Azure | 30 | 21 | 53 | data-eng 4, devops 4, implementation 3 | azure | Covered | Covered |
| 51 | Financial analysis and modeling | 30 | 29 | 43 | pm 5, bizops 4, controls 4 | pm-budget capex | Covered | Covered |
| 52 | Scheduling and critical path | 30 | 28 | 42 | implementation 10, pm 7, controls 4 | plan p6 | Covered | Covered |
| 53 | Discovery and requirements gathering | 29 | 29 | 51 | solutions 5, implementation 5, analytics-eng 3 | discovery pm-agile | Covered | Covered |
| 54 | IAM and access control | 29 | 27 | 50 | implementation 7, devops 4, swe 4 | iam | Covered | Covered |
| 55 | Supply chain, inventory and logistics | 29 | 26 | 49 | pm 5, implementation 5, ai-eng 3 | mrp dc-supply freight | Covered | Covered |
| 56 | Excel | 29 | 26 | 46 | implementation 6, data-analyst 5, bizops 5 | excel | Covered | Covered |
| 57 | Negotiation, influence and conflict | 29 | 28 | 45 | implementation 9, pm 5, procure 3 | negotiate objections stories | Covered | Covered |
| 58 | Salesforce | 28 | 24 | 51 | implementation 8, bizops 6, support 3 | crm-data | Covered | Covered |
| 59 | Consulting | 28 | 26 | 43 | implementation 9, solutions 6, controls 3 | advise discovery vague | Shallow | Covered |
| 60 | Log analysis | 27 | 26 | 47 | support 9, implementation 4, data-eng 2 | linux-logs scripts | Covered | Covered |
| 61 | Software testing | 27 | 26 | 46 | data-analyst 5, data-eng 4, bizops 4 | code-read | Covered | Covered |
| 62 | Product feedback and voice of the customer | 26 | 26 | 49 | implementation 14, solutions 3, fde 2 | advise onboarding | Shallow | Covered |
| 63 | Financial services and banking | 26 | 23 | 45 | implementation 8, solutions 3, ai-eng 3 | credit payments | Covered | Covered |
| 64 | Mentoring and coaching | 26 | 25 | 43 | swe 3, ai-eng 3, data-eng 3 | stories | Covered | Covered |
| 65 | Facilitation and running meetings | 26 | 25 | 42 | implementation 7, fde 4, solutions 3 | pm-people | Covered | Covered |
| 66 | Customer training and enablement | 26 | 25 | 41 | implementation 11, fde 4, solutions 3 | explain onboarding | Covered | Covered |
| 67 | Sales and revenue operations | 25 | 24 | 46 | bizops 6, solutions 5, implementation 4 | salesops routing | Covered | Covered |
| 68 | Linux and systems administration | 25 | 22 | 40 | support 6, devops 5, implementation 4 | linux-short | Covered | Covered |
| 69 | CRM systems in general | 24 | 22 | 42 | implementation 8, bizops 5, support 3 | crm-data | Covered | Covered |
| 70 | Data modeling | 23 | 22 | 41 | data-eng 5, data-analyst 4, analytics-eng 4 | model | Covered | Covered |
| 71 | Product management and roadmaps | 23 | 23 | 40 | implementation 5, solutions 3, fde 3 | pm-agile | Covered | Covered |
| 72 | ERP systems (SAP, Oracle, NetSuite, Workday) | 23 | 22 | 32 | implementation 4, bizops 3, pm 2 | mrp products | Covered | Covered |
| 73 | Security and vulnerability management | 22 | 19 | 38 | support 4, swe 4, pm 3 | websec | Covered | Covered |
| 74 | AI coding tools (Claude Code, Copilot, Cursor) | 22 | 19 | 37 | ai-eng 4, fde 3, bizops 3 | ai-tools | Shallow | Covered |
| 75 | Networking basics (TCP/IP) | 22 | 20 | 36 | devops 5, support 4, swe 3 | tcp ip | Covered | Covered |
| 76 | Budget and cost tracking | 22 | 21 | 32 | controls 5, pm 5, devops 2 | pm-budget capex | Covered | Covered |
| 77 | Vendor management and procurement | 22 | 21 | 32 | pm 6, procure 4, implementation 3 | vendors negotiate | Covered | Covered |
| 78 | Incident management | 21 | 20 | 38 | support 6, devops 5, implementation 4 | incident | Covered | Covered |
| 79 | Snowflake | 21 | 15 | 37 | data-eng 5, analytics-eng 4, data-analyst 3 | warehouse | Covered | Covered |
| 80 | Relational databases | 21 | 17 | 36 | data-eng 5, support 3, analytics-eng 3 | db-choose | Covered | Covered |
| 81 | Data warehouses and lakehouses | 20 | 18 | 36 | data-eng 7, analytics-eng 3, implementation 3 | warehouse | Covered | Covered |
| 82 | Google Cloud | 20 | 12 | 36 | ai-eng 3, support 2, implementation 2 | gcp | Shallow | Covered |
| 83 | Prompt engineering | 20 | 18 | 36 | ai-eng 6, swe 3, bizops 3 | aieval rag | Covered | Covered |
| 84 | Kubernetes | 20 | 17 | 35 | support 4, devops 4, swe 3 | k8s | Covered | Covered |
| 85 | Machine learning | 20 | 18 | 35 | ai-eng 6, data-sci 2, support 2 | ml | Covered | Covered |
| 86 | Risk management | 20 | 18 | 33 | implementation 7, pm 3, ai-eng 2 | pm-risk | Covered | Covered |
| 87 | Forecasting | 20 | 19 | 32 | data-analyst 5, implementation 4, bizops 3 | salesops dc-forecast | Covered | Covered |
| 88 | Sales engineering and pre-sales | 19 | 18 | 35 | solutions 10, implementation 5, fde 2 | rounds-solutions demo | Covered | Covered |
| 89 | Agile and Scrum | 19 | 16 | 34 | ai-eng 4, other 3, swe 2 | pm-agile | Covered | Covered |
| 90 | Microsoft Office and 365 | 19 | 17 | 28 | implementation 6, procure 3, pm 2 | excel | Covered | Covered |
| 91 | Debugging | 18 | 18 | 32 | support 4, analytics-eng 2, other 2 | code-read | Covered | Covered |
| 92 | Java | 18 | 13 | 31 | data-eng 5, ai-eng 2, data-analyst 2 | langs | Shallow | Covered |
| 93 | Databricks | 18 | 14 | 30 | data-eng 5, analytics-eng 3, data-sci 2 | warehouse stream | Covered | Covered |
| 94 | JavaScript or TypeScript | 17 | 15 | 33 | ai-eng 6, support 3, fde 3 | langs browser | Covered | Covered |
| 95 | DevOps and platform engineering | 17 | 15 | 29 | devops 5, data-eng 3, support 2 | pipeline rounds-devops | Covered | Covered |
| 96 | Distributed systems and scalability | 17 | 16 | 29 | data-eng 4, implementation 3, devops 3 | design-cloud design-blocks | Covered | Covered |
| 97 | Power BI | 16 | 13 | 31 | data-analyst 4, analytics-eng 4, bizops 2 | powerbi | Covered | Covered |
| 98 | A/B testing and experiments | 16 | 16 | 30 | data-analyst 3, solutions 2, bizops 2 | stats | Covered | Covered |
| 99 | Statistics | 16 | 12 | 28 | data-analyst 5, data-eng 2, analytics-eng 2 | stats | Covered | Covered |
| 100 | Docker and containers | 16 | 14 | 27 | support 4, devops 4, implementation 2 | docker | Covered | Covered |

## By job family

The postings per family, how many are Applied or later in the tracker, and the six skills its postings name most.

| Family | Postings | Applied or later | Most named skills (postings in the family) |
|---|---|---|---|
| Implementation and customer success | 34 | 26 | Written and verbal communication 29; Customer success, retention and renewals 27; Cross-functional collaboration 26; Customer empathy and relationship building 26; Ownership and initiative 25; Customer onboarding and implementation 19 |
| Software support | 17 | 12 | Technical support and customer issue resolution 16; Written and verbal communication 16; Technical writing and documentation 13; Troubleshooting 12; Escalation management 11; Cross-functional collaboration 10 |
| Data analyst | 13 | 11 | Written and verbal communication 12; Cross-functional collaboration 11; Dashboards and reporting 10; SQL 9; Scripting and automation 9; Data analysis 7 |
| Business operations | 13 | 6 | Written and verbal communication 12; Dashboards and reporting 10; Cross-functional collaboration 10; Process improvement, Lean and Six Sigma 9; Scripting and automation 8; Ownership and initiative 7 |
| AI engineer | 11 | 9 | AI agents and agentic workflows 10; LLMs (large language models) 10; Python 10; REST APIs 9; Scripting and automation 8; Written and verbal communication 8 |
| Solutions | 10 | 8 | Sales engineering and pre-sales 10; Cross-functional collaboration 9; Product demos and presentations 8; Written and verbal communication 7; Customer communication 6; Executive communication 6 |
| Program manager | 10 | 4 | Written and verbal communication 10; Project management 9; Stakeholder management 9; Prioritization and time management 8; Technical writing and documentation 7; Scheduling and critical path 7 |
| Forward deployed | 9 | 7 | Working with ambiguity and fast pace 8; Written and verbal communication 8; Python 6; Ownership and initiative 6; Integrations between systems 6; Executive communication 5 |
| Other titles | 8 | 4 | Cross-functional collaboration 7; Written and verbal communication 7; Technical writing and documentation 6; Prioritization and time management 5; Product demos and presentations 5; Working with ambiguity and fast pace 5 |
| Data engineer | 7 | 5 | Data pipelines and ETL/ELT 7; Data quality and validation 7; Data warehouses and lakehouses 7; Python 7; SQL 7; Written and verbal communication 6 |
| DevOps and SRE | 6 | 5 | Scripting and automation 6; Troubleshooting 6; Cross-functional collaboration 5; Bash and shell scripting 5; CI/CD 5; DevOps and platform engineering 5 |
| Software engineer | 6 | 4 | Python 6; Scripting and automation 6; Written and verbal communication 5; Cross-functional collaboration 5; AWS 4; CI/CD 4 |
| Analytics and BI | 5 | 5 | Cross-functional collaboration 5; Dashboards and reporting 5; Data pipelines and ETL/ELT 5; Data quality and validation 5; SQL 5; Stakeholder management 5 |
| Project controls | 5 | 0 | Budget and cost tracking 5; Cross-functional collaboration 5; Integrations between systems 5; Procore, P6 and construction software 5; Project management 5; Scripting and automation 5 |
| Procurement | 4 | 1 | Compliance and regulated work (SOC 2, FedRAMP, NIST) 4; Cross-functional collaboration 4; Stakeholder management 4; Vendor management and procurement 4; Written and verbal communication 4; Escalation management 3 |
| Cloud support | 3 | 1 | Linux and systems administration 3; Server hardware and data center operations 3; Troubleshooting 3; Written and verbal communication 3; Bash and shell scripting 2; Customer communication 2 |
| IT technician or analyst | 3 | 2 | IT hardware and end-user support 3; Technical support and customer issue resolution 3; Technical writing and documentation 2; Troubleshooting 2; Government and public sector 2; AI tools at work 1 |
| GTM engineer | 2 | 2 | AI agents and agentic workflows 2; Airflow and orchestration 2; Cross-functional collaboration 2; LLMs (large language models) 2; Product feedback and voice of the customer 2; Python 2 |
| Data scientist | 2 | 2 | AWS 2; Cross-functional collaboration 2; Data analysis 2; Databricks 2; Machine learning 2; Python 2 |
| Logistics | 1 | 1 | Airflow and orchestration 1; Attention to detail 1; Cloud platforms in general 1; CMMS and DCIM tools 1; Compliance and regulated work (SOC 2, FedRAMP, NIST) 1; Cross-functional collaboration 1 |
| Industrial engineer | 1 | 1 | AI agents and agentic workflows 1; C# or .NET 1; Capacity planning 1; Cloud platforms in general 1; Cross-functional collaboration 1; Dashboards and reporting 1 |

## Sources

- The 170 postings in `career-data/jds/` and the tracker `career-data/data/applications.md`, read 2026-12-23.
- `reports/Posting skill gaps interview questions.md` and its notes in `research_notes/Posting skill gaps interview questions/`: healthcare and ad tech; Google Cloud, languages and code review; AI coding tools and frameworks; consulting, feedback and documentation; workplace tools and file feeds; and the smaller gaps.
- The new sections cite 260 links, counted once per section. The main ones by section:
  - Healthcare: the HIPAA regulation text (45 CFR 164, at law.cornell.edu), the GDPR text (gdpr-info.eu), HL7's FHIR specification (hl7.org), and Glassdoor question pages seen in search results.
  - Ad tech: Prebid documentation, IAB Tech Lab specifications (OpenRTB, ads.txt, sellers.json, VAST) and Google Ad Manager help.
  - AI coding tools: Claude Code and GitHub Copilot documentation, the 2025 Stack Overflow survey, and the interview rules that Canva, SonarSource, Assembled, Elicit, GitLab, Datadog and Anthropic publish.
  - Agent frameworks: LangChain, LangGraph, LangSmith and LlamaIndex documentation, and Anthropic's "Building effective agents".
  - Google Cloud: Google's AWS to Google Cloud comparison, IAM and VPC documentation.
  - Consulting and documentation: GitLab's handbook, PostHog's handbook, the KCS practices guide, Google's and Microsoft's style guides.
  - Workplace tools: Atlassian, Google, HubSpot and Microsoft documentation.
  - Ecommerce, virtualization and CMMS: Shopify documentation and its 10-K, Broadcom and Microsoft knowledge base articles, IBM and Sunbird product pages.

## How to refresh this

Run from the repository folder:

- `node tools/jd-skill-coverage.mjs` prints the 100 most named skills with their coverage. `--top 300` prints more.
- `--gaps` prints only the skills that are Shallow or Missing; add `--min 5` for those in 5 or more postings.
- `--family implementation` counts only one job family.
- `--show "Google Sheets"` lists the site headings that matched one skill, to check a score by hand.
- `--json` prints the rows as JSON.

To add a skill, add one line to `SKILLS` in the tool: its name, a pattern for the postings, its subjects, and if needed a pattern for the site. New postings in `career-data/jds/` are counted on the next run with no change.

## Open items

- Google Sheets (11 postings) is still Shallow. The research calls the spreadsheet task the best documented practical test for analyst jobs, so it is worth practicing with the Excel material (Lookups and conditional sums, A timed Excel test) as well as the new Sheets topic.
- MCP (Model Context Protocol) is named in 9 postings, more than any agent framework. It is Covered by the tool's rule, but the research found no interview evidence on it yet.
- No interview source was found for Copilot Studio, Sigma, Domo, Confluence, or CMMS questions in project controls. Those topics rest on product documentation.
- The 60-second answers have slots such as "[your example: ...]". The owner fills them with true stories; uncleared work stories go in `private/`, not in these tracked files.

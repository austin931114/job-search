# Evaluation: Align Communications - Procore Administrator

**Date:** 2026-12-18
**Via:** direct application (no agency); Align's own Greenhouse board (board token align46)
**Archetype:** Data, Analytics and Automation (rank 2), as business-systems integration and reporting in data center construction; secondary: Planning and Program (rank 3, project controls side)
**Score:** 3.1/5
**Decision:** Consider
**Legitimacy:** High Confidence
**Work Auth:** ➖ Not needed
**URL:** https://job-boards.greenhouse.io/align46/jobs/5265951007
**Verification:** open on 2026-12-18. The public Greenhouse API (`boards-api.greenhouse.io/v1/boards/align46/jobs/5265951007`) returned HTTP 200 with the full posting and its application questions; the job page also returned HTTP 200. First published 2026-10-14, last updated 2026-11-18. No closing date (`application_deadline` is empty).
**PDF:** output/029-align-communications-cv-yong-nan-chang-2026-12-18.pdf
**Batch ID:** 2026-12-18-029

**Consider.** A hybrid Sterling seat at your target pay with a growing data center builder, but its core requirement is 4 to 6 years of hands-on Procore administration plus construction accounting, and cv.md has neither, so expect a hard recruiter screen.

---

## A) Role Summary

| Field | Finding |
|---|---|
| Archetype detected | Data, Analytics and Automation (rank 2), in the infrastructure setting rank 2 prefers. The job owns the link between Procore (construction project management software) and Sage Intacct (cloud accounting software): data flow, reporting, workflow automation, user permissions, training and documentation. Secondary: Planning and Program (rank 3), because it sits next to project controls (job costing, budgets). "Procore Administrator" is not in `target_roles.primary`; the nearest listed titles are Integration Engineer, Implementation Consultant, Business Analyst and Project Controls Analyst. |
| Domain | Data center construction. Greenhouse department: "Data Center Solutions: Design, Procure & Build". Align is an IT infrastructure and data center services firm. |
| Function | System administrator and in-house expert for Procore and its Sage Intacct integration: configure the Tasks tool, permission templates and project templates; streamline AP, AR, job costing and budgeting workflows; build reports; train project managers and finance staff; write SOPs. |
| Seniority | Mid. Title has no level word. JD: "4-6 years of hands-on experience managing Procore system administration". Pay $100,000 to $115,000. Not senior by title or pay, so Hard Limit 3 does not apply. |
| Remote | Hybrid. JD: "This hybrid role will work approximately 2 days per week in our Sterling, VA office." Sterling is on the OK list in `modes/_profile.md`: no location penalty. |
| Team size | Not stated. Reporting line not stated. |
| Culture screen | not evaluated in batch. No interview-process evidence was gathered. The JD says "some interviews may be recorded", with consent asked in advance. |
| TL;DR | Run Procore for a data center construction business and keep it in sync with the accounting system, from a Sterling office two days a week, at $100,000 to $115,000. |

**Work-authorization check:** ➖ Not needed. The role is in the United States, which is in your `authorized_in`. The JD says nothing about sponsorship. The form asks "Do you now or in the future require sponsorship for work authorization?", a lawful screening question; your answer is No.

**Gates passed:** no agency (Align's own board). Blacklist: no match. Dealbreakers, rechecked under the 2026-12-18 rules:
- Location: Sterling, hybrid: OK.
- Citizenship, clearance, polygraph, public trust: no such wording in the JD.
- Senior or base mostly above $150,000: no (title has no level word; top of range $115,000).
- Amazon or AWS: no.
- Low-pay remote-hands, cabling, field service or trade work: no. This is an office systems role.
- Travel above about 30%: the JD states no travel figure. The form asks "Are you available to travel as needed?" Ask how much before you answer.

**Flags (2026-12-18 rules):**
- **Missing years:** the JD wants 4 to 6 years of hands-on Procore administration, and cv.md has none. This is the flag that drives the score.
- Travel unstated: "as needed" on the form. Confirm it is under about 30%.

**Triage note revisited:** triage gave PASS 3.7 and itself named "hands-on Procore administration required". On the full read, that requirement plus "strong understanding of construction accounting concepts" are both required and both missing, so the full score is lower than triage.

**GitHub evidence freshness:** disabled in `config/profile.yml`, so not evaluated.

## B) CV Match

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| Hands-on Procore system administration, 4 to 6 years | critical (stated) | ❌ Missing | "4-6 years of hands-on experience managing Procore system administration in an operational or project management capacity." | cv.md never names Procore or any construction software. Adjacent admin work on other systems: "Managed Kubernetes clusters and Helm-deployed microservices" and "Created Crossplane Composite Resource Definition (XRD) APIs that give developer teams self-service infrastructure tooling" (Volvo Cars). |
| Construction accounting concepts (job costing, WIP, commitments, retainage) | critical (stated) | ❌ Missing | "Strong understanding of construction accounting concepts (job costing, WIP, commitments, retainage, etc.)." | No accounting or construction work in cv.md. Nearest: financial modeling work at Proptimal ("pre-launch AI financial modeling platform for commercial real estate"; "a deterministic calculation engine computes every number"). |
| Background in accounting, finance, or operational leadership | critical (stated) | ⚠️ Partial | "Background in accounting, finance, or operational leadership (CMA or construction accounting certification a plus)." | No accounting or finance title. Leadership: "Led a 4-engineer team as technical lead and product owner: turned requirements into specs, assigned work, and reviewed code." That is technical, not operational, leadership. |
| Streamlining workflows, managing permissions, cross-team collaboration | critical (stated) | ⚠️ Partial | "Proven experience streamlining workflows, managing permissions, and improving cross-team collaboration." | Workflows: "Cut validation time 50% with parallel automation scripts in C#, Bash, and SQL plus Great Expectations data quality checks" (Stampin' Up!); "Cut customer support processing time by 90%" (Volvo Cars). Collaboration: led a 4-engineer team; "reviewed community pull requests and set CI/CD best practices" (Aden). Permissions: cv.md states no user-permission or access-control work. |
| Excel, data reconciliation, system-driven reporting | critical (stated) | ✅ Strong | "Proficiency with Excel, data reconciliation, and system-driven reporting." | "Developed a formula-driven Excel export verified against IronCalc recalculation" (Proptimal); troubleshooting lost rows "raised rows read from a 300-unit rent roll from 40 to all 301" (a reconciliation of extracted rows against the source); "Built interactive business intelligence dashboards for KPI tracking" (Aden). |
| Explain technical concepts to non-technical people | critical (stated) | ✅ Strong | "Strong communication skills and ability to translate technical concepts for non-technical stakeholders." | Summary: "Leads teams and presents to executives and stakeholders." Product owner role turning requirements into specs (Proptimal). |
| Own the Procore to Sage Intacct integration and data flow | high (structural) | ⚠️ Partial | First Key Responsibility: "Serve as a primary operational owner and SME of the Procore–Sage Intacct integration" | No Procore or Sage work. Strong adjacent integration proof: "Built Spark ETL pipelines that load JSON from OAuth REST APIs into Azure Synapse Analytics and Azure Data Lake Storage" (Stampin' Up!); "Developed the backend API and data pipelines to handle high-throughput enterprise data" (Aden); "built automated ETL pipelines for Microsoft SQL Server" (Yatta Ops). |
| Streamline AP, AR, job costing, budgeting; automation tools and third-party connectors | high (structural) | ⚠️ Partial | Workflow & Process Optimization section | Automation is a strength (validation time cut 50%; ETL pipelines). The finance processes named (AP, AR, job costing) are not in cv.md. |
| Configure Procore Tasks tool, permission templates, project templates | high (structural) | ❌ Missing | Three responsibility sections (Task Management, User Permissions, System Configuration) | No Procore. The configuration habit exists in infrastructure as code ("Terraform infrastructure as code"), but that is not end-user permission administration. |
| Train project, finance and operations staff; write SOPs and documentation | high (structural) | ⚠️ Partial | Training, Change Management & SME Support section | Mentoring and standards: "set CI/CD best practices" on an 11,000+ star open-source project; led a 4-engineer team. cv.md names no formal training program or SOP writing. |
| Sage Intacct; Agave and Avalara integrations | preferred (structural) | ❌ Missing | Preferred Qualifications | None in cv.md. |
| Procore certification; construction or data center project management practice | preferred (structural) | ❌ Missing | Preferred Qualifications | None in cv.md. |

+2 lower-importance requirements not listed (Bachelor's in Construction Management or equivalent work experience; CMA or construction accounting certification "a plus").

### Gaps

1. **Hands-on Procore administration (critical, missing).**
   - Hard blocker? It is the first required qualification and the job's title. The owner's rules make missing years a flag, not a skip, but a recruiter screen will likely ask this first.
   - Adjacent proof: you have administered other platforms (Kubernetes clusters, Crossplane self-service APIs) and built data integrations between systems.
   - **Interview risk:** "How many years have you run Procore, and which tools have you configured?" The honest answer is none.
   - **Mitigation:** say it plainly in the cover letter rather than letting the recruiter find it. Before any screen, take Procore's free certification courses (Procore offers free online certifications, including Project Manager and Financial Management tracks the JD names) and say you are working through them, only once it is true. Pitch the integration and reporting side, where your evidence is strong.
2. **Construction accounting (critical, missing).**
   - **Interview risk:** "What is retainage, and how does it flow from Procore into Sage?" or "Explain WIP." A blank answer ends the interview.
   - **Mitigation:** learn the basic terms before a screen (job cost codes, commitments as subcontracts and purchase orders, change orders, retainage held back from payments until completion, WIP reports that compare billing with cost to date). Say you have learned the vocabulary, and that your strength is making the numbers agree between systems.
3. **Accounting, finance or operational leadership background (critical, partial).**
   - **Interview risk:** "Tell me about owning a finance process." cv.md has technical leadership only.
   - **Mitigation:** use the Proptimal product owner story (requirements to specs, assigning work, a calculation engine that computes every number on a financial modeling platform) and the formula-driven Excel export. Do not claim finance work you did not do.
4. **Permissions management (critical, partial).**
   - **Interview risk:** "How would you set up permission templates for project managers versus accountants?"
   - **Mitigation:** explain the principle you know from platform work (least access, roles not individuals, templates so every new project starts the same way) and say you would learn Procore's specific settings. Do not claim user-permission work cv.md does not show.
5. **Procore Tasks, permission and project template configuration (high, missing):** same mitigation as gap 1; the Procore certification courses cover these tools.
6. **Sage Intacct integration ownership (high, partial):** frame the Stampin' Up! REST API to Azure Synapse pipelines and the Yatta Ops SQL Server ETL as the same kind of work: two systems, a mapping between them, and checks that totals agree.
7. **Finance workflow streamlining (high, partial):** lead with "Cut validation time 50%" and "Cut customer support processing time by 90%" as proof you remove manual steps; admit the finance processes are new.
8. **Training and SOPs (high, partial):** use the CI/CD best practices on the Aden open-source project and the 4-engineer team lead role; say you would write the SOPs the JD asks for.

## C) Level and Strategy

1. **Level detected:** mid. 4 to 6 years in one product, with ownership of an integration and of training. Your natural level per `modes/_profile.md` is entry to mid, so the level fits, but the years are in a domain you have not worked in.
2. **Sell without overclaiming:**
   - "I connect systems and make sure the numbers agree between them. I have built pipelines from REST APIs into Azure Synapse and SQL Server, and I found why a rent roll extraction lost rows and fixed it so all 301 came through."
   - "I explain technical systems to executives and to non-technical users, and I have led a small team as product owner."
   - "Procore and construction accounting are new to me. I learn platforms fast, and I would start the certification courses before day one."
3. **If they downlevel you:** a Procore coordinator or junior administrator seat is acceptable if pay stays at $90,000 or more (your acceptable range starts at $90,000; $80,000 to $90,000 only for a job with good long-term potential). Ask whether the path leads to wider business-systems or data work at Align.

## D) Compensation and Demand

**Company type:** Enterprise / traditional corporate (privately held IT infrastructure and data center services firm, "over three decades" per the JD). Confidence medium: the JD and Align's press releases describe the business; no public financials.

- **Advertised range:** "$100,000 to $115,000 (commensurate with experience)"
- **Likely guaranteed base:** $100,000 to $115,000. The JD calls it "a full-time salaried position offering" that range, with bonuses listed separately.
- **Variable / conditional cash components:** "performance-based bonuses" (amount not stated).
- **Expected stable cash:** the base, $100,000 to $115,000.
- **Non-cash benefits:** medical, dental and vision; HSA and FSA; 401(k) with "a dollar-for-dollar company match at 3% up to an annual maximum of $5k"; paid time off and holidays; ClassPass; cellphone reimbursement; commuter benefits; "paid training".
- **Compensation reliability:** High. Base is stated as a salaried range, separate from bonuses.

**Against your targets:** the posted range sits around your target base of about $100,000 and inside your acceptable $90,000 to $130,000. Your form answer ($110,000 to $130,000) overlaps the posted range only from $110,000 to $115,000.

**Market context (not this posting's pay):** public data on Procore administrator pay in Virginia is thin. A remote Northrop Grumman "Principal Procore Administrator" posting supporting its Falls Church office lists $113,900 to $170,900, a senior seat ([Remotive listing](https://remotive.com/remote/jobs/all-others/principal-procore-administrator-6293976)). ZipRecruiter's Procore title pages ([Virginia](https://www.ziprecruiter.com/Jobs/Procore-Administrator/--in-Virginia)) mix many titles and gave no clean figure. On that thin evidence, $100,000 to $115,000 for a mid-level administrator looks at or above market.

**Demand:** Align is expanding its data center group. Align press releases in November and December 2025 announced team growth and a strategy of internal hiring for AI and HPC data center deployments ([Business Wire, Dec 2025](https://www.businesswire.com/news/home/20251218494739/en/Align-Continues-Strategic-Expansion-to-Accelerate-AI-and-HPC-Data-Center-Deployments); [StreetInsider, Nov 2025](https://www.streetinsider.com/Business+Wire/Align+Expands+Data+Center+Team+to+Meet+Surging+Industry+Demand/25630519.html)). The Greenhouse board shows 23 postings seen since 2026-12-16, many posted in December 2026 (project managers, superintendents, liquid cooling field roles). No layoff or hiring-freeze news was found. Sources are mostly Align's own releases.

**Comp score:** 4/5 (at or above market for the level, near your target).

**HR verification questions:**
1. Where in the $100,000 to $115,000 range would someone without prior Procore administration land?
2. What has the performance bonus paid out in a typical year, and what is it based on?
3. How much travel does "available to travel as needed" mean, in days per month?
4. Does "paid training" cover Procore certification courses?
5. Is the Sterling office the in-office location every week, and which two days?

## E) Personalization Plan

| # | Section | Current state | Proposed change | Why |
|---|---------|---------------|------------------|-----|
| 1 | Headline | "AI & Data Engineer" | "Data & Integration Engineer, Integrations, Reporting, Excel" (done in the tailored CV) | The JD is about integration, reporting and Excel, not AI |
| 2 | Summary | Leads with GenAI and fine-tuning | Lead with connecting systems so data flows accurately, the REST API to Azure Synapse pipelines, the 50% validation cut and the formula-driven Excel export; name the Procore Administrator target (done) | Matches "accurate and efficient data flow between systems" |
| 3 | Competencies | None in cv.md | System Integrations (REST APIs), Data Quality and Accuracy, Formula-Driven Excel Export, BI Dashboards, Automation Scripts, Troubleshooting, Requirements to Specs, Presents to Executives (done) | Mirrors the required qualifications using cv.md wording |
| 4 | Freelance bullets | Agent and LLM cost bullets first | Team lead, Excel export and lost-rows fix first; LLM cost bullets dropped (done) | Finance-adjacent and accuracy proof first |
| 5 | Volvo Cars bullets | Patent tool first | Process-validation chatbot and Crossplane self-service APIs first (done) | Closest to platform administration and process work |
| 6 | Cover letter | None | Use the optional cover letter field to name the Procore gap honestly and pitch integration and reporting (drafted in the application draft) | A recruiter will see the gap anyway |
| 7 | LinkedIn | AI and data framing | Optional: add "system integrations, Excel reporting, data accuracy" to the About section; add Procore certifications only after you earn them | Recruiters search these words |

## F) Interview Plan

| # | JD requirement | STAR+R story | S | T | A | R | Reflection |
|---|----------------|--------------|---|---|---|---|------------|
| 1 | Data reconciliation; troubleshooting | Proptimal lost rows | A PDF and spreadsheet extraction pipeline was missing rows | Find why and fix it | Traced the loss, moved to parallel 2-page PDF windows | Rows read from a 300-unit rent roll went from 40 to all 301; a 22-page read from 87s to 29s | Check totals against the source every time, the same habit an integration needs |
| 2 | Integration between systems | Stampin' Up! ETL | Data sat behind OAuth REST APIs | Load it into Azure Synapse and Data Lake Storage | Built Spark ETL pipelines that load the JSON | Data available in the warehouse | The same shape as Procore to Sage: two systems and a mapping |
| 3 | Streamlining workflows | Stampin' Up! validation | Manual validation was slow | Speed it up without losing accuracy | Parallel automation scripts in C#, Bash and SQL plus Great Expectations checks | Validation time cut 50% | Automate the check, not just the load |
| 4 | Excel and system-driven reporting | Proptimal Excel export | Users needed a workbook they could trust | Build an export with live formulas | Developed a formula-driven Excel export verified against IronCalc recalculation | Workbook builds 35% faster (2.4s to 1.5s) | Finance users trust formulas they can trace |
| 5 | Reporting and dashboards | Aden BI dashboards | A client needed KPI tracking | Give leaders a view | Built interactive business intelligence dashboards | KPI tracking in place | Ask leaders which decision the report serves |
| 6 | Cross-team collaboration and leadership | Proptimal team lead | Pre-launch product with a 4-engineer team | Turn business requirements into work | Turned requirements into specs, assigned work, reviewed code | Team delivered the agent and extraction features | Product owner work is the closest thing to being a system's in-house expert |
| 7 | Translate technical concepts | Presenting to executives | Volvo Cars and client work | Explain technical systems to leaders | Presents to executives and stakeholders | (cv.md gives no outcome figure) | Use a plain example before the detail |
| 8 | Process optimization | Volvo Cars support classification | Support requests took long to process | Reduce handling time | GPT-based text classification system | Customer support processing time cut 90% | Remove manual sorting first |
| 9 | Training and best practices | Aden open-source project | An 11,000+ star open-source project with many contributors | Keep contributions consistent | Reviewed community pull requests and set CI/CD best practices | (cv.md gives no outcome figure) | Standards plus review is how SOPs stick |

**Recommended case study:** the Proptimal lost-rows fix, told as a reconciliation: totals did not match the source, you found where rows dropped, fixed it, and proved it (40 to all 301). Then say how you would apply the same check to Procore commitments against Sage Intacct entries.

**Red-flag questions:**
- "You have never used Procore. Why should we hire you?" Answer: you learn platforms fast (Kubernetes, Crossplane, Azure, Terraform), the hard part of this job is keeping two systems' data in agreement, and that is what you have done; you would complete the Procore certifications in your first weeks.
- "Do you know construction accounting?" Answer honestly: not from work. Name the terms you have studied, and ask how Align maps Procore cost codes to Sage.
- "Why leave AI engineering for a Procore role?" Answer: you want to work closer to operations in data center infrastructure near home, and this role is the bridge between project teams and finance. Do not mention a layoff.

## G) Posting Legitimacy

**Integrity:** clean (`posting-guard.mjs` on the JD file: no hidden blocks, no hidden URLs, no tag characters).

**Assessment:** **High Confidence**

| # | Signal | Finding | Weight |
|---|--------|---------|--------|
| 1 | Posting freshness | Open per the Greenhouse API today (HTTP 200, full content and form). First published 2026-10-14 (about 9 weeks ago), updated 2026-11-18. Requisition "2492 - 2" suggests a second opening or a refill under one requisition. Apply-button state: unverified (batch mode). | Neutral |
| 2 | Description quality | Specific: names Procore, Sage Intacct, Agave, Avalara, the Tasks tool, permission templates, construction accounting terms, pay, benefits and office days. One copy error: the "Reporting & Dashboard Management" heading repeats training bullets instead of reporting duties. | Positive |
| 3 | Company hiring signals | Align announced data center team expansion in late 2025; the board shows many new data center postings in December 2026. No layoffs found. | Positive |
| 4 | Reposting detection | `data/scan-history.tsv` has this job ID once (first seen 2026-12-16) and no other Procore postings from Align. | Neutral |
| 5 | Role market context | A Procore and Sage integration owner fits a firm building out a data center design, procure and build unit. | Positive |
| 6 | Employment classification | not evaluated (batch). JD says "full-time salaried position". | n/a |
| 7 | AI buzzwords vs infrastructure | No AI claims in the role. Not triggered. | n/a |
| 8 | Benefits terminology country mismatch | US terms (401(k), HSA, FSA) match a Virginia location. Clear. | n/a |
| 9 | Third-party tag mismatch | Only the employer's own Greenhouse posting was used. Not evaluated. | n/a |

**Informational findings (never change the tier; not legal advice):**
- Agency licensing (10): not agency-mediated. Not evaluated.
- Immigration-status overreach (11): the US entry applies; the posting asks only about sponsorship, which is lawful work-authorization screening. Not flagged.
- Jurisdiction-prohibited content (12): no Virginia row. Nothing to report.
- Pay-transparency range width (13): $100,000 to $115,000 is a $15,000 spread, 15% of the floor, under the 50% heuristic. Not flagged (general heuristic on the posting's own numbers, not a legal threshold).
- Minimum-wage question (14): not applicable (a range, well above any minimum).
- AI-screening disclosure (15): the JD does not mention AI or automated screening. It says "some interviews may be recorded" with consent asked in advance, for training and quality purposes; that is a recording notice, not AI screening. No Virginia row in the table: no match.
- Fixed-term contract (16): none. "full-time salaried position".
- Relocation purchasing power (17): not evaluated (Sterling is within your home area; no relocation).
- Recruiter identity (18): not evaluated (found by your own research, no recruiter outreach).
- Vacancy-status disclosure (19): the posting does not state vacancy status; no Virginia row. No match.
- Unpaid placement (20): not evaluated (paid role).
- Candidate-paid fees (21): not evaluated (no fee mentioned).
- Accommodation notice (22): the posting states nothing about accommodation in hiring; no Virginia row. No match.

**Text aimed at an AI or reviewer:** none found.

## Verdict (lead)

**Consider.** A hybrid Sterling seat at your target pay with a growing data center builder, but its core requirement is 4 to 6 years of hands-on Procore administration plus construction accounting, and cv.md has neither, so expect a hard recruiter screen.

## Risk Summary

| Signal | Status |
|--------|--------|
| Posting legitimacy | ✅ High Confidence |
| Employment classification | — not evaluated |
| Culture screen | — not evaluated |
| Interview red flags | — no interview sessions yet |
| AI claims vs. infrastructure | ✅ consistent |
| Fixed-term contract | ✅ no fixed term disclosed |
| Relocation purchasing power | — not evaluated |
| Vacancy-status disclosure | — no jurisdiction match |
| Unpaid placement | — not evaluated |
| Candidate-paid fee | — not evaluated |
| Accommodation notice | — no jurisdiction match |

## Global Score

| Dimension | Score |
|-----------|-------|
| CV match | 2.0/5 (Excel, reporting, integration and communication strong; Procore and construction accounting, both required, missing) |
| North Star alignment | 3.0/5 (business-systems integration in data center construction; adjacent to Integration Engineer and Project Controls Analyst, not a named target) |
| Compensation | 4.0/5 ($100,000 to $115,000, at your target, at or above market) |
| Culture / working model | 4.5/5 (hybrid 2 days in Sterling, an OK city) |
| Red flags | -0.3 (missing-years flag: 4 to 6 years of Procore) |
| **Global** | **3.1/5** |

Holistic judgment, not an average: the pay and location are right and the company is growing, but the title skill is absent, which makes this a long shot at the screen. Under the 2026-12-18 bar, 3.0 to 3.4 is Consider.

**Long-term potential (for the pay rule):** the likely offer ($100,000 to $115,000) is above $90,000, so the $80,000 to $90,000 test does not apply. Procore administration is a niche path; its value to you is a foothold in data center construction operations next to project controls and finance data.

## Score Evidence

| Dimension | Status | Source or observation | Unresolved question |
|---|---|---|---|
| CV match | supported | JD required qualifications against cv.md, row by row | none |
| North Star alignment | partial | Title not in `target_roles.primary`; adjacent archetype judgment | Would a Procore role lead toward the data or capacity work you want? |
| Compensation | supported | Posted salaried range in the JD | Where a candidate without Procore lands in the range |
| Cultural signals | partial | Hybrid schedule and benefits in the JD; no interview-process evidence | Interview format and travel amount |
| Red flags | supported | Greenhouse API live today; posting-guard clean; company growth news | none |

**Evidence confidence:** Medium. North Star and culture rest partly on inference; pay and requirements are stated.

Verification priorities:
1. Ask the recruiter whether they would consider a candidate with strong integration and reporting skills but no Procore.
2. Ask how much travel "as needed" means.
3. Ask for the interview format.

**Positioning band:** challenge - the role needs 4 to 6 years of hands-on Procore administration and construction accounting that you do not have, at a mid level otherwise within your band.

## Extracted Keywords

- Procore
- Sage Intacct
- System Administration
- Integration
- Data Flow
- User Permissions
- Permission Templates
- Tasks Tool
- Construction Accounting
- Job Costing
- Retainage
- Workflow Optimization
- Excel
- Data Reconciliation
- Reporting
- Dashboards
- Training
- Documentation
- Automation
- Data Center

## Keyword Coverage

**ATS coverage: 15%** (3/20 keywords present)

_Scanned: cv.md (base CV, before per-role tailoring)._

**Present (3):** Excel, Dashboards, Automation

**Missing (17):** Procore, Sage Intacct, System Administration, Integration, Data Flow, User Permissions, Permission Templates, Tasks Tool, Construction Accounting, Job Costing, Retainage, Workflow Optimization, Data Reconciliation, Reporting, Training, Documentation, Data Center

Missing means the keyword was not matched by this check. Your CV may describe the skill in other words.

> Diagnostic only. Add a missing keyword **only** if it reflects real experience, reformulated from your background, never fabricated.

### In your CV, not named in this JD (review, keep the differentiators)

Python, SQL, Bash, C#, R, GenAI, LLMs (GPT, Claude, Llama, Qwen), LangGraph, Multi-Agent Systems, RAG, MCP, Fine-Tuning (QLoRA, Unsloth), Transformers, PyTorch, Scikit-learn, NLP, Claude Code (AI coding agents), FastAPI, Next.js, React, .NET, SQLAlchemy, Alembic, Pytest, Playwright, Cypress, Postman, Tableau, Apache Spark, SparkSQL, ETL Pipelines, Data Modeling, Data Warehousing, Data Quality (Great Expectations), Relational Databases (PostgreSQL, Microsoft SQL Server), Azure Synapse Analytics, BigQuery, MongoDB, Azure, AWS (S3, EC2, Lambda, SageMaker), GCP, Terraform, Kubernetes, Helm, Docker, Linux, GitHub Actions, English (fluent), Mandarin (fluent)

Informational only. These terms do not change coverage. Keep relevant strengths even when the JD does not name them.

**Tailored CV:** 40% (8/20) in `output/029-align-communications-cv-yong-nan-chang-2026-12-18.html`. Present: Procore, Integration, Data Flow, Excel, Reporting, Dashboards, Automation, Data Center. "Procore" and "data center" appear only in the summary's target line ("Now targeting a Procore Administrator role supporting data center construction operations"), not as claimed experience. The 12 still missing (Sage Intacct, permissions, Tasks tool, construction accounting, job costing, retainage and others) are skills cv.md does not support, so they were not added. The low score reflects a real domain gap.

---

## Job Description (archived verbatim)

Procore Administrator

Location: Sterling, Virginia, United States
Req ID: 2492 - 2

Join the Team!

Is technology your passion? Do you want to work with smart, forward-thinking individuals? Do you want to grow in a career you love?

At Align, our professionals are the key to our success. We don’t just hire talent, we invest in exceptional people who are forward-thinking, results-driven, and passionate about what they do. We’re a group of tech-savvy professionals who are motivated by making an impact. Our culture is one of unbounded opportunity that celebrates the passions, skills and ideas of our team—work hard, play hard, be smart!

We believe great communities lead to great companies. That’s why we offer a dynamic workplace where you feel inspired, engaged and innovative. We offer professionals opportunities to train in the leading technologies, make an impact within the industry and acquire valuable new skills whether on client sites or in one of our regional offices.

Position Overview  

Align is seeking a Procore Administrator with experience supporting Construction Operations to support, optimize, and continuously improve the connection between our data center construction project management platform (Procore) and our cloud-based accounting system (Sage Intacct).  

This role bridges operations, finance, and technology, ensuring both platforms work in sync to deliver accurate data, streamlined workflows, and actionable insights for leadership. The SME will go beyond initial integration, taking full ownership of system administration, task management, user permissions, reporting, training, and process optimization to ensure long-term adoption and operational excellence.  

The ideal candidate will be an operational problem-solver with a strong grasp of construction/data center financial workflows, accounting processes, and cross-department coordination. You’ll oversee integration functionality and act as the in-house expert - leading process improvements, task oversight, training programs, and reporting initiatives that drive efficiency and informed decision-making.  

- This hybrid role will work approximately 2 days per week in our Sterling, VA office.  

- This is a full-time salaried position offering $100,000 to $115,000 (commensurate with experience), comprehensive benefits, paid time off, paid training, and performance-based bonuses.  

Key Responsibilities

Operational Integration Leadership  

- Serve as a primary operational owner and SME of the Procore–Sage Intacct integration and system administration, ensuring accurate and efficient data flow between systems. 

- Partner with project management, accounting, and leadership teams to align system processes with operational and financial goals. 

- Oversee the full lifecycle of integration projects - from requirements gathering to launch, maintenance, and continuous improvement.  

Training, Change Management & SME Support  

- Train project managers, finance teams, and operations staff on Tasks tool usage, system workflows, and integration best practices. 

- Serve as the go-to resource for troubleshooting, best practices, and post-integration operational guidance. 

- Maintain comprehensive documentation and SOPs for task workflows, permissions, system configurations, and integration processes.  

Task Management & Oversight  

- Create, assign, and track project tasks in Procore using the Tasks tool to ensure accountability and visibility. 

- Set due dates, categories, and statuses for tasks; integrate them into users’ “My Open Items” dashboards for better tracking. 

- Monitor task progress to ensure alignment with project timelines and deliverables. 

User Permissions & Access Control  

- Configure and manage permission templates to ensure appropriate access levels across teams. 

- Assign users to roles with Standard or Admin access to the Tasks tool. 

- Customize permissions for unique project or departmental needs.  

System Configuration & Maintenance  

- Enable and configure the Tasks tool for new and existing projects via Project Admin settings. 

- Create and manage task categories in the Company Admin tool to organize workflows. 

- Ensure the Tasks tool is active in project templates for consistent deployment.  

Workflow & Process Optimization  

- Streamline finance and operations workflows (AP, AR, job costing, budgeting, reporting) to reduce manual entry and errors. 

- Identify and implement operational best practices to enhance efficiency across departments. 

- Leverage automation tools and third-party connectors to support scalable growth.  

Reporting & Dashboard Management  

- Tasks tool usage, system workflows, and integration best practices.

- Serve as the go-to resource for troubleshooting, best practices, and post-integration operational guidance.

- Maintain comprehensive documentation and SOPs for task workflows, permissions, system configurations, and integration processes.

Required Qualifications

- 4-6 years of hands-on experience managing Procore system administration in an operational or project management capacity.  

- Background in accounting, finance, or operational leadership (CMA or construction accounting certification a plus). 

- Strong understanding of construction accounting concepts (job costing, WIP, commitments, retainage, etc.). 

- Proven experience streamlining workflows, managing permissions, and improving cross-team collaboration. 

- Proficiency with Excel, data reconciliation, and system-driven reporting. 

- Strong communication skills and ability to translate technical concepts for non-technical stakeholders.  

Preferred Qualifications

- Experience with Sage Intacct

- Experience with related administration and integrations (e.g., Sage Intacct, Agave, & Avalara). 

- Bachelor’s degree in Construction Management (or equivalent work experience). 

- Candidates with Procore Certification in areas such as Project Manager, Project Manager: Financial Management, Project Manager: Portfolio Financials 

- Familiarity with project management best practices in the construction or data center industry.  

To support a fair, consistent, and high-quality hiring experience, some interviews may be recorded. These recordings help our team focus fully on the conversation at hand, rather than note-taking, and allow us to better evaluate and improve our recruitment process. Recordings are used solely for internal purposes such as training, quality assurance, and process improvement. Candidates will be informed in advance and asked to provide consent before any recording takes place.

Tier 2

Benefits and Perks:

At Align, we believe that supporting our employees both personally and professionally is key to our success. We offer a competitive benefits package designed to promote health, wellness, financial security, and work-life balance, including:

- Comprehensive Medical, Dental, and Vision coverage

- Health Savings Account (HSA) and Flexible Spending Account (FSA) options

- 401(k) plan with a dollar-for-dollar company match at 3% up to an annual maximum of $5k.

- Complimentary ClassPass membership to support your health and wellness goals

- Generous Paid Time Off (PTO)

- Company-paid holidays

- Cellphone Reimbursement Program

- Floating Holiday to celebrate a day that is meaningful to you

- Pre-tax commuter benefits, where applicable

- Employee wellness programs, events, and team-building activities

- Employee referral program

Align is a premier global provider of technology infrastructure solutions.

Align specializes in designing and deploying technology infrastructure solutions from the data center to the desktop as well as providing managed IT services for clients.

Our professional services team, which includes Data Center Solutions , provide strategic consulting, design, project management, engineering, implementation and support. Our best-in-class Managed Services team provides IT services and cybersecurity advisory for clients within the Alternative Investment industry. Align is a Microsoft Tier 1 Cloud Solutions Provider (CSP) and Gold Partner.

Our client centric approach and passion for driving IT innovation has enabled us to provide tailored solutions and business transformations for over three decades. Leading firms have relied on Align to provide forward-thinking technology strategies that support their current and future business needs.

Our teams have flawless track records of delivering technical solutions and have established long-standing relationships with an impressive client list of both Global 1000 and SMB clients. We work across a diverse list of industries including financial services, life sciences (pharmaceutical and health care), retail, technology, media and telecommunications.

For more information, visit: www.align.com

---

## Machine Summary

```yaml
company: "Align Communications"
role: "Procore Administrator"
job_facts_cache: null
score: 3.1
legitimacy_tier: "High Confidence"
archetype: "Data, Analytics and Automation (business-systems integration in data center construction); secondary Planning and Program"
final_decision: "Consider"
hard_stops: []
soft_gaps:
  - "No hands-on Procore administration; the JD requires 4-6 years (missing-years flag)"
  - "No construction accounting (job costing, WIP, commitments, retainage)"
  - "No accounting or finance background; leadership is technical, not operational"
  - "No user-permission administration in cv.md"
  - "No Sage Intacct, Agave or Avalara"
  - "Travel 'as needed' on the form, amount not stated"
top_strengths:
  - "Integrations between systems: Spark ETL from OAuth REST APIs into Azure Synapse; SQL Server ETL"
  - "Data accuracy: rows read from 40 to all 301; validation time cut 50%"
  - "Formula-driven Excel export and BI dashboards for KPI tracking"
  - "Presents to executives and stakeholders; led a 4-engineer team as product owner"
  - "Hybrid in Sterling, an OK commute; pay at target"
risk_level: "Medium"
confidence: "Medium"
score_evidence:
  cv_match: "supported"
  north_star: "partial"
  compensation: "supported"
  culture: "partial"
  red_flags: "supported"
confidence_gaps:
  - "Whether Align would consider a candidate without Procore experience"
  - "How much travel 'as needed' means"
  - "Interview format"
positioning_band: "challenge"
positioning_band_reason: "The role needs 4-6 years of hands-on Procore administration and construction accounting the candidate lacks, at a mid level otherwise within band."
positioning_band_evidence:
  role_family: "partial"
  seniority: "supported"
  required_experience: "supported"
  scope: "supported"
evidence_freshness: "not_evaluated"
next_action: "Owner decides whether to apply; if yes, use the optional cover letter to name the Procore gap and pitch integration and reporting."
work_auth: "not_needed"
discard_reasons:
  - "tech_stack_mismatch"
via: null
company_confidential: false
advertised_comp: "$100,000 to $115,000 (commensurate with experience)"
reports_to: null
posting_location: "Sterling, Virginia, United States"
requirement_importance:
  - requirement: "Hands-on Procore system administration, 4-6 years"
    jd_signal: "4-6 years of hands-on experience managing Procore system administration in an operational or project management capacity."
    evidence: "stated"
    importance: "critical"
    match: "missing"
  - requirement: "Construction accounting concepts"
    jd_signal: "Strong understanding of construction accounting concepts (job costing, WIP, commitments, retainage, etc.)."
    evidence: "stated"
    importance: "critical"
    match: "missing"
  - requirement: "Background in accounting, finance, or operational leadership"
    jd_signal: "Background in accounting, finance, or operational leadership (CMA or construction accounting certification a plus)."
    evidence: "stated"
    importance: "critical"
    match: "partial"
  - requirement: "Streamlining workflows, managing permissions, cross-team collaboration"
    jd_signal: "Proven experience streamlining workflows, managing permissions, and improving cross-team collaboration."
    evidence: "stated"
    importance: "critical"
    match: "partial"
  - requirement: "Excel, data reconciliation, system-driven reporting"
    jd_signal: "Proficiency with Excel, data reconciliation, and system-driven reporting."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Translate technical concepts for non-technical stakeholders"
    jd_signal: "Strong communication skills and ability to translate technical concepts for non-technical stakeholders."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Own the Procore to Sage Intacct integration"
    jd_signal: "First Key Responsibility under Operational Integration Leadership"
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Streamline AP, AR, job costing, budgeting with automation and connectors"
    jd_signal: "Workflow & Process Optimization section"
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Configure Procore Tasks tool, permission templates, project templates"
    jd_signal: "Task Management, User Permissions and System Configuration sections"
    evidence: "structural"
    importance: "high"
    match: "missing"
  - requirement: "Train staff and maintain SOPs and documentation"
    jd_signal: "Training, Change Management & SME Support section"
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Sage Intacct, Agave, Avalara"
    jd_signal: "Preferred Qualifications"
    evidence: "structural"
    importance: "preferred"
    match: "missing"
  - requirement: "Procore certification; construction or data center project management practice"
    jd_signal: "Preferred Qualifications"
    evidence: "structural"
    importance: "preferred"
    match: "missing"
risk_summary:
  legitimacy: "high_confidence"
  classification: "not_evaluated"
  culture: "not_evaluated"
  interview_redflags: "not_evaluated"
  ai_infra: "consistent"
  ai_screening_disclosure: "no_match"
  fixed_term: "not_detected"
  relocation_purchasing_power: "not_evaluated"
  vacancy_disclosure: "no_match"
  unpaid_placement: "not_evaluated"
  candidate_fees: "not_evaluated"
  accommodation_notice: "no_match"
```

# Evaluation: Verizon - Program Manager, AI Connect Budget and Reporting

**Date:** 2026-12-18
**Via:** direct application (no agency); the posting is on Verizon's own Workday careers site
**Archetype:** Planning, Supply Chain, Procurement and Program (rank 3; "Program Manager" is a listed target title), on Verizon's AI Connect program (fiber and data center connectivity for AI companies)
**Score:** 3.3/5
**Decision:** Consider
**Legitimacy:** High Confidence
**Work Auth:** ➖ Not needed
**URL:** https://verizon.wd12.myworkdayjobs.com/verizon-careers/job/Basking-Ridge-New-Jersey/Program-Manager--AI-Connect-Budget-and-Reporting_R-1104794-1
**Verification:** open on 2026-12-18. Verizon's public Workday job API returned the posting with `canApply: true`, "Posted 8 Days Ago", start date 2026-12-10, and the same text and pay line as the saved JD file.
**Requisition:** R-1104794
**Location and commute:** hybrid, "a minimum of three days per week in the office", with a "defined work location" set by the manager. Listed locations: Basking Ridge, NJ; Ashburn, VA; Irving, TX; Temple Terrace, FL; Walnut Creek, CA. Ashburn is on your OK list (roughly 10 to 15 miles from Aldie by road, an estimate; the posting gives no street address). Only Ashburn works for you: confirm with the recruiter that the seat can be based there.
**Application access:** unverified. Verizon's Workday Apply flow normally asks for a candidate account; this run did not open it. You sign in yourself.
**Closing date:** none stated in the posting text. The Workday API lists a posting end date of 2027-01-09; Workday postings can close earlier or later.
**PDF:** output/032-verizon-budget-reporting-cv-yong-nan-chang-2026-12-18.pdf
**Batch ID:** 2026-12-18-032

**Consider.** Ashburn is an allowed location, the title is on your target list, the pay range ($78,000 to $150,000) covers your form answer, and Verizon's AI Connect is the data center and fiber work you want to move toward, but five of the eight "You'll need to have" items (budget oversight, vendor management, reading Engineering Work Orders and OSP network applications, supply planning and material allocation, Google Workspace) are not in cv.md.

---

## A) Role Summary

| Field | Finding |
|---|---|
| Archetype detected | Planning, Supply Chain, Procurement and Program (rank 3). "Program Manager" is in `target_roles.primary`. Some overlap with rank 2 (automation of operations workflows). |
| Domain | Telecom network build for AI infrastructure. AI Connect is Verizon's offer of fiber, network and data center capacity to AI companies; Verizon announced a long-haul fiber build for AWS data centers in November 2025 and a Google dark fiber deal "well in excess of a billion dollars" in 2026 ([Verizon AI Connect](https://www.verizon.com/business/solutions/ai-connect/), [Verizon and AWS](https://www.verizon.com/about/news/verizon-business-and-aws-new-fiber-deal), [Fierce Network](https://www.fierce-network.com/broadband/verizon-touts-1b-deal-google-connect-ai-data-centers?es_id=3823fe2327)). |
| Function | Run the budget and reporting side of the AI Connect project: plan, execute, monitor and control; oversee "plans, budgets and directs schedules"; track milestones and deliverables; manage supplier and vendor relationships; use automation tools to build scalable workflows. |
| Seniority | Mid. "Four or more years of relevant experience required." No Senior, Lead or Principal in the title. Pay $78,000 to $150,000, top equal to (not mostly above) the $150,000 signal. |
| Remote | Hybrid, at least three office days a week at a defined location set by the manager. |
| Team size | Not stated. Reporting line not stated. Two sibling postings exist (AI Connect Control Tower R-1104797, report 031; Contract Administration, Quality and Compliance R-1104795, report 033), which suggests a new AI Connect program office being staffed. |
| Culture screen | not evaluated. No interview format stated in the posting, and no team-specific source was searched. |
| TL;DR | A mid-level program manager seat on Verizon's AI Connect fiber program, hybrid with Ashburn as one possible base, paying $78,000 to $150,000; the posting wants telecom outside plant, vendor and budget experience that you do not yet have. |

**Work-authorization check:** ➖ Not needed. The role is in the United States, which is in your `authorized_in`, and `needs_sponsorship` is false. The posting has no sponsorship sentence and no citizenship, clearance, polygraph or public trust line (checked in the saved JD and in the live text from the Workday API).

**Gates passed (today's hard limits, 2026-12-18):**
1. Location: Ashburn, VA is a listed location and on your OK list. Not a hit; flag "confirm Ashburn".
2. Citizenship, clearance, polygraph, public trust: none stated.
3. Level: no senior title; base range $78,000 to $150,000 is not mostly above $150,000.
4. Amazon or AWS: Verizon is the employer (AWS is only a customer of the program).
5. Remote-hands or trade work: no.
6. Travel: "Willingness to travel on occasion." Under about 30%.

**Flags (2026-12-18 rules):** missing years (formal program management, vendor management and budget oversight as a job function); bottom of the range ($78,000) is below your $80,000 floor, though the range reaches well above it.

**GitHub evidence freshness:** not evaluated (the check is off in `config/profile.yml`, and this run had no runtime section for it).

## B) CV Match

Pass 1 (Importance from the JD alone) was written before cv.md was read; Importance was not revised in pass 2. `article-digest.md` does not exist.

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| Budget oversight and financial acumen | critical (stated) | ❌ Missing | Title "Budget and Reporting"; "Financial acumen to budget oversight experience." | No budget owned or tracked in cv.md. Nearest: the formula-driven Excel export for a "pre-launch AI financial modeling platform" (Proptimal), and LLM cost cuts (69% fewer uncached prompt tokens). Neither is budget oversight. |
| Vendor management; supplier and vendor relationships | critical (stated) | ❌ Missing | "Vendor Management experience." | None in cv.md. |
| Reading Engineering Work Orders and OSP network applications | critical (stated) | ❌ Missing | "Proficiency reading Engineering Work Orders and OSP network applications." | None. OSP means outside plant: the fiber, conduit and poles outside buildings. No telecom network work in cv.md. |
| Supply planning, material and asset allocation | critical (stated) | ❌ Missing | "Experience with Supply Planning, Material & Asset Allocation" | No supply planning job. Adjacent only: "M.Eng. Industrial Engineering & Operations Research" (UC Berkeley, GPA 4.00). |
| Full Google Workspace suite | critical (stated) | ❌ Missing | "Experience with the full Google Workspace application suite." | Not named in cv.md (GCP and BigQuery are, which are different products). Likely easy to learn; confirm what you have actually used. |
| Four or more years of relevant experience | critical (stated) | ⚠️ Partial | "Four or more years of relevant experience required" | Resume says 4+ years; about 3 years full-time (Stampin' Up!, Volvo Cars, Yatta Ops) plus freelance since Aug 2023. Program-type experience is the Proptimal technical lead and product owner role (Mar to Dec 2026). |
| Partnering across all leadership tiers to meet milestones | critical (stated) | ⚠️ Partial | "Proven capability partnering across all leadership tiers to meet key milestones." | "Leads teams and presents to executives and stakeholders." (Summary); product owner at Proptimal. No milestone figures. |
| Bachelor's degree or four or more years of work experience | critical (stated) | ✅ Strong | "Bachelor's degree or four or more years of work experience." | B.S. Statistics (Data Science), BYU, GPA 3.99. |
| Willingness to travel on occasion | critical (stated) | ✅ Strong | "Willingness to travel on occasion." | Profile: travel up to about 30%. |
| Lead the AI Connect implementation: stakeholders, resources, budgets, timelines | high (structural) | ⚠️ Partial | Responsibilities bullet "Lead the implementation of the AI Connect project..." and the summary "Oversees plans, budgets and directs schedules" | "Led a 4-engineer team as technical lead and product owner: turned requirements into specs, assigned work, and reviewed code." Resources and timelines yes, budgets no. |
| Monitor milestones and deliverables; reporting | high (structural) | ⚠️ Partial | Title "Reporting"; bullets "Monitor or track project milestones and deliverables" and "Submit project deliverables" | "Built interactive business intelligence dashboards for KPI tracking." (Aden). Dashboards, not program status reporting. |
| Use automation tools to build scalable workflows | high (structural) | ✅ Strong | Responsibilities bullet "Leading the effort to transform the way we do operations by leveraging automation tools to develop scalable workflows." | "Cut customer support processing time by 90% with a GPT-based text classification system." (Volvo Cars); "Cut validation time 50% with parallel automation scripts" (Stampin' Up!); multi-agent chatbot that validates internal processes. |

+7 lower-importance requirements not listed, all from "Even better if you have": Master's degree (✅ M.Eng. IEOR, UC Berkeley); strong analytical, communication and presentation skills (✅ Statistics and IEOR degrees, presents to executives); cost-benefit evaluations (⚠️ IEOR training, no cv.md example); leading large-scale initiatives (❌); shaping departmental strategy (❌); overseeing substantial budgets against overtime targets (❌); conflict resolution under pressure (⚠️ no cv.md example).

### Gaps

**Budget oversight (critical, ❌ Missing).**
1. Blocker level: soft but central. It is in the title, so every interviewer will ask.
2. Interview risk: "Tell us about a budget you managed. How did you track actuals against plan and forecast the rest of the year?"
3. Adjacent evidence: IEOR degree, Statistics degree, the formula-driven Excel export for a financial modeling platform, KPI dashboards, LLM cost reduction.
4. Mitigation: learn the vocabulary (capital versus operating spend, budget versus actuals, accruals, forecast, variance, purchase orders) and build a small budget-tracking sheet in Google Sheets for a mock fiber build to show you can do the reporting side. Do not claim to have owned a budget.

**Vendor management (critical, ❌ Missing).**
1. Blocker level: soft; a recruiter screen may treat it as a yes or no.
2. Interview risk: "How have you managed a vendor who was late or over cost?"
3. Adjacent evidence: none in cv.md for vendors. As a freelancer you have managed clients and scope, but cv.md does not describe that as vendor work.
4. Mitigation: be honest; describe how you would track vendor milestones and escalate. If you have a real example of working with an outside supplier or contractor that cv.md omits, prepare it, and add it to cv.md first if true.

**Engineering Work Orders and OSP network applications (critical, ❌ Missing).**
1. Blocker level: the most telecom-specific line in the posting and the hardest to cover.
2. Interview risk: "Have you read an EWO? Which OSP tools have you used?"
3. Adjacent evidence: none. Infrastructure context only (Azure, Kubernetes, data platforms).
4. Mitigation: learn what an engineering work order holds (scope, materials, labor, cost codes, permits) and what outside plant covers (fiber routes, conduit, poles, splice points). Say you read technical specs fast and turn them into tracked work. Expect this to cost you against applicants from telecom.

**Supply planning and material allocation (critical, ❌ Missing).**
1. Blocker level: soft. Your IEOR degree covers the methods; you have not done the job.
2. Interview risk: "How would you plan fiber, cable and equipment for several builds at once?"
3. Adjacent evidence: M.Eng. IEOR (operations research covers inventory and allocation models).
4. Mitigation: prepare one short worked example of allocating scarce material across sites with lead times.

**Google Workspace (critical, ❌ Missing in cv.md).** Likely a quick fix: if you use Google Sheets, Docs and Slides already, say so; it is not in cv.md, so the CV does not claim it.

**Four or more years relevant (critical, ⚠️ Partial).** Lead with the 4+ years on the resume and the technical lead and product owner work; be ready for "how much of that was program management?" with an honest answer.

## C) Level and Strategy

1. **Level detected:** mid-level individual program manager (4+ years, no "Senior"), pay $78,000 to $150,000. **Your natural level:** entry to mid; "Program Manager (non-senior)" at a large enterprise is in your profile. On level by title; the telecom must-haves make it a stretch by content.
2. **Sell it without overselling:** you are the person who builds the reporting and automation a new program office needs. Lead with the 4-engineer team you ran as technical lead and product owner, the automation results (90% and 50%), the KPI dashboards and the IEOR degree. Tie it to the posting's line about transforming operations "by leveraging automation tools to develop scalable workflows". Say plainly that telecom outside plant is new to you.
3. **If they downlevel you:** the range starts at $78,000, below your $80,000 floor. Your answer: $110,000 to $130,000; a long-term program role on AI infrastructure could justify going toward $90,000, but not below $80,000.

## D) Compensation and Demand

- **Company type:** Enterprise / traditional corporate (Verizon Communications, public telecom with structured pay ranges). High confidence.
- **Compensation reliability:** Medium. The posting gives a base salary range for all listed locations combined, says pay "will vary depending on your location", and calls it "an incentive based position", so the range is wide and the incentive is not quantified.

| Item | Figure | Source |
|---|---|---|
| Advertised | "The annual salary range for the location(s) listed on this job requisition based on a full-time schedule is: $78,000.00 - $150,000.00." | JD |
| Levels.fyi, Verizon Program Manager (US) | Median total compensation about $184,000 to $195,000, mostly senior levels (L6 base near $155,000) | Search-result summary of [levels.fyi](https://www.levels.fyi/companies/verizon/salaries/program-manager); not opened, small sample |
| Indeed, Verizon Program Manager | About $133,351 average, from 20 postings | Search-result summary of [Indeed](https://www.indeed.com/cmp/Verizon/salaries/Program-Manager) |
| Glassdoor | US pay and benefits rating 3.6 of 5 | Search-result summary of [Glassdoor](https://static.glassdoor.co.uk/Salary/Verizon-Program-Manager-Salaries-E89_D_KO8,23.htm) |

- **Advertised range:** $78,000.00 to $150,000.00 a year, base, full time, all five locations.
- **Likely guaranteed base:** inside that range; with about 3 years full-time and no telecom background, an offer in the lower half is more likely (estimate).
- **Variable or conditional cash:** "incentive based position with the potential to earn more"; no target stated. Premium pay (overtime and others) "depending on the role".
- **Expected stable cash:** base only.
- **Non-cash benefits (from the posting):** medical, dental, vision, disability and life insurance; matched 401(k); up to 8 company holidays and up to 6 personal days; up to 15 vacation days for new hires; paid parental leave; tuition assistance.
- **Fit with your targets:** midpoint $114,000 is above your $100,000 target; your form answer ($110,000 to $130,000) sits inside the range; the bottom ($78,000) is under your $80,000 floor; the top is $150,000, not mostly above it.
- **Demand:** Verizon is investing in AI Connect (AWS fiber build, Google dark fiber deal, Corning fiber supply agreement). At the same time Verizon cut about 13,000 jobs in late 2025 and smaller rounds in 2026 under a $5 billion cost plan ([Yahoo Finance](https://finance.yahoo.com/markets/stocks/articles/verizon-layoffs-2026-hundreds-more-190352303.html), [Light Reading](https://www.lightreading.com/operations/verizon-to-unload-274-stores-lay-off-500-corporate-employees)). AI Connect is a growth area inside a shrinking company.
- **Comp score:** 3.5/5 (range covers target; wide; senior market figures are higher but not comparable).

HR verification questions:
1. What is the range for an Ashburn, VA based seat, and where would an offer land for about 3 years full-time and a Master's?
2. What is the incentive target for this role?
3. Can the defined work location be Ashburn, and which building?
4. Is the role exempt, and does premium pay apply?
5. How much travel does "on occasion" mean in practice (to fiber build sites)?

## E) Personalization Plan

| # | Section | Current state | Proposed change | Why |
|---|---|---|---|---|
| 1 | Headline | "AI & Data Engineer" | "Technical Lead & Data Engineer \| Automation, Reporting, Stakeholder Delivery" (used in the PDF) | Moves toward program delivery without claiming a PM title |
| 2 | Summary | Opens on GenAI and fine-tuning | Opens on 4+ years and the IEOR degree, then the 4-engineer team as technical lead and product owner, automation (90%, 50%), KPI dashboards, presenting to executives | The posting's core is coordination, automation and reporting |
| 3 | Core competencies | None | Requirements to Specs; Team Coordination and Code Review; Parallel Automation Scripts; KPI Dashboards and Reporting; Formula-Driven Excel Export; Data Analysis and Statistics; Azure Cloud Architecture; Presents to Executives and Stakeholders | JD themes cv.md supports |
| 4 | Bullet order | AI bullets lead the freelance block | Technical lead bullet first, then Excel export, lost-rows fix, LLM cost cut; Aden dashboards; fewer model bullets | Program and reporting evidence on top |
| 5 | Skills order | AI/ML first | Data and Reporting first; AI/ML lower | A recruiter reads the top lines |

Do not add budget, vendor management, EWO, OSP, supply planning or Google Workspace to the CV unless true. If you do use Google Workspace, add it to cv.md first, then regenerate.

LinkedIn: headline "Technical Lead and Data Engineer | Automation, Reporting, Analytics | M.Eng. IEOR (UC Berkeley)"; add "Program Management" to Open to work titles only if you are pursuing this family.

## F) Interview Plan

| # | JD requirement | STAR+R story | S | T | A | R | Reflection |
|---|---|---|---|---|---|---|---|
| 1 | Coordinate others; lead implementation | Technical lead (Proptimal) | Pre-launch platform, 4 engineers | Turn requirements into delivered work | Turned requirements into specs, assigned work, reviewed code | Team delivered; no metric in cv.md | Yours to fill: one deadline you protected and how |
| 2 | Automation for scalable workflows | Support classification (Volvo Cars) | Support requests handled by hand | Cut processing time | Built a GPT-based text classification system | Processing time cut 90% | Lead with the operations result |
| 3 | Automation, quality standards | Validation automation (Stampin' Up!) | Slow data validation | Speed it up without dropping checks | Parallel automation scripts in C#, Bash and SQL plus Great Expectations | Validation time cut 50% | Ties to "adherence to quality standards" |
| 4 | Identify and correct inefficiencies | Lost rows (Proptimal) | Extraction read 40 rows of a 300-unit rent roll | Find the silent loss | Traced it; parallel 2-page PDF windows | 40 to all 301 rows; 22-page read 87s to 29s | A count check between source and output is the habit this proves |
| 5 | Financial acumen, cost | LLM cost cut (Proptimal) | LLM spend per agent turn | Cut cost without losing quality | Prompt caching and chat summarization | 69% fewer uncached prompt tokens; chat history 55% smaller | The closest thing to cost control in cv.md; do not call it a budget |
| 6 | Reporting, milestones | KPI dashboards (Aden) | Aden needed KPI tracking | Build dashboards | Built interactive BI dashboards | No metric in cv.md | Yours to fill: audience and one decision it drove |
| 7 | Partnering across leadership tiers | Presenting to executives | Summary: presents to executives and stakeholders | Win agreement | Yours to fill from a real meeting | Yours to fill | Also your Disagree and Commit story |
| 8 | Problem solving with the team | Open-source review (Aden/Hive) | 11,000+ star project, community contributors | Keep quality while many people contribute | Reviewed community pull requests, set CI/CD best practices | No metric in cv.md | Shows coordinating people you do not manage |

Stories stay in this block; not added to `interview-prep/story-bank.md`.

**Recommended case study:** a one-page AI Connect budget and status tracker in Google Sheets for a mock long-haul fiber build: three segments, planned versus actual cost, milestone dates, material on order, and a simple chart, plus one Apps Script or formula that flags overruns. It shows budget reporting, Google Workspace and automation in one piece, honestly labeled as a practice model.

**Red-flag questions:**
- "You have no telecom or outside plant experience." True; you learn technical systems fast, your IEOR training covers planning, and you have built the reporting and automation a program office needs.
- "Have you managed a budget?" No formal budget; describe cost work (69% token cut) and Excel financial modeling, and how you would track budget versus actuals.
- "Why leave engineering for program management?" You already ran a 4-engineer team as technical lead and product owner and want to work closer to delivery of infrastructure.
- "Why did the Volvo Cars role end?" It ended March 2026; freelance since August 2023; available immediately. Do not mention a layoff.

## G) Posting Legitimacy

**Integrity:** clean (`posting-guard.mjs` on the JD file: no hidden blocks, invisible characters, instruction-shaped lines or look-alike words). No text in the posting is aimed at an AI or a reviewer.

**Assessment:** **High Confidence**

| Signal | Finding | Weight |
|---|---|---|
| Posting freshness | Workday API on 2026-12-18: "Posted 8 Days Ago", start date 2026-12-10, `canApply: true`, end date 2027-01-09. Page redirects and the visible Apply button: unverified (batch mode). | Positive |
| Description quality | Specific program (AI Connect), concrete must-haves (EWO, OSP, Google Workspace), pay range, hybrid rule and hours stated. Some boilerplate ("Getting Information"); the summary paragraph is generic project management text. | Positive |
| Company hiring signals | AI Connect has real contracts (AWS, Google, Corning). Verizon is also cutting staff in 2026. | Neutral |
| Reposting | `data/scan-history.tsv`: this requisition first seen 2026-12-16, once; two sibling AI Connect program manager postings seen the same day. No earlier copies. | Positive |
| Role-company fit | Budget and reporting for a large fiber build program fits Verizon's business. | Positive |
| Employment classification | not evaluated (batch) | - |
| AI-buzzword vs infrastructure | "AI Connect" is a product name for fiber and data center capacity backed by real contracts; not flagged. | Clear |

**Other signals:** 11: the US entry exists; the posting asks for no particular immigration status, so nothing fires. 13 (range width): $150,000 - $78,000 = $72,000, more than half the floor ($39,000), so flagged. The range covers five locations in different pay markets, which explains much of the width; this is a general heuristic on the posting's own numbers, not a legal threshold. The posting itself cites "the Virginia wage or salary range transparency law" and gives a reporting address. 15 (a): no AI-screening statement in the posting. 12, 15 (b), 19 and 22 (b): Virginia has no row in those tables. 22 (a): no accommodation sentence; only an equal opportunity sentence. 14: a range, not a fixed amount, so skipped. 16: no fixed-term wording. 17: Ashburn, VA is in your state, no relocation, not evaluated. 8, 9, 10, 18, 20, 21: triggers do not hold (no foreign terms, no job-board copy compared, direct employer posting, found by your own scan, paid role, no fee). Informational, not legal advice.

## Verdict (lead)

**Consider.** Ashburn is an allowed location, the title is on your target list, the pay range ($78,000 to $150,000) covers your form answer, and Verizon's AI Connect is the data center and fiber work you want to move toward, but five of the eight "You'll need to have" items (budget oversight, vendor management, reading Engineering Work Orders and OSP network applications, supply planning and material allocation, Google Workspace) are not in cv.md.

## Risk Summary

| Signal | Status |
|--------|--------|
| Posting legitimacy | ✅ High Confidence |
| Employment classification | - not evaluated |
| Culture screen | - not evaluated |
| Interview red flags | - no interview sessions yet |
| AI claims vs. infrastructure | ✅ consistent |
| Fixed-term contract | ✅ no fixed term disclosed |
| Relocation purchasing power | - not evaluated |
| Vacancy-status disclosure | - no jurisdiction match |
| Unpaid placement | - not evaluated |
| Candidate-paid fee | - not evaluated |
| Accommodation notice | - no jurisdiction match |

## Score Evidence

| Dimension | Score | Status | Source or observation | Unresolved question |
|---|---|---|---|---|
| CV match | 2.5/5 | supported | Block B against cv.md: strong on automation, degree and travel; partial on years, leadership partnering, implementation and reporting; missing budget, vendor, EWO and OSP, supply planning, Google Workspace | Whether you have unlisted Google Workspace or vendor experience |
| North Star alignment | 3.5/5 | partial | Rank 3 title on your list, mid level, AI and data center infrastructure program, Ashburn is an OK city | Whether the manager will set Ashburn as the work location |
| Compensation | 3.5/5 | supported | JD: $78,000 to $150,000 base plus incentive; midpoint above target; bottom under your floor | Ashburn-specific range and incentive target |
| Cultural signals | 3/5 | partial | Hybrid three days a week; Verizon layoffs through 2026; Glassdoor pay rating 3.6 | Team stability for a new program |
| Red flags | -0.2 | supported | Wide five-location range; work location set by the manager; company-wide cost cutting. No dealbreaker sentence | - |
| **Global** | **3.3/5** | | | |

**Evidence confidence:** Medium - requirements, pay and location come from the live posting and cv.md; the Ashburn seat, the incentive and the team's stability are not confirmed.

Verification priorities:
1. Whether this seat can be based in Ashburn, VA (the posting lists five locations and lets the manager set one).
2. Whether you have used Google Workspace or worked with vendors, so the form answers are accurate.
3. The pay range and incentive for an Ashburn seat.

**Positioning band:** challenge - the title and level fit, but the posting requires 4+ years of relevant experience plus budget, vendor, outside plant and supply planning experience that cv.md does not show.

## Extracted Keywords

- Program Management
- Project Management
- Budget Oversight
- Financial Acumen
- Reporting
- Vendor Management
- Suppliers
- Engineering Work Orders
- OSP
- Google Workspace
- Supply Planning
- Material Allocation
- Asset Allocation
- Automation
- Scalable Workflows
- Milestones
- Deliverables
- Stakeholders
- Cost-Benefit Analysis
- Process Improvement

## Keyword Coverage

**ATS coverage: 10%** (2/20 keywords present)

_Scanned: cv.md (base CV, before per-role tailoring)._

**Present (2):** Automation, Stakeholders

**Missing (18):** Program Management, Project Management, Budget Oversight, Financial Acumen, Reporting, Vendor Management, Suppliers, Engineering Work Orders, OSP, Google Workspace, Supply Planning, Material Allocation, Asset Allocation, Scalable Workflows, Milestones, Deliverables, Cost-Benefit Analysis, Process Improvement

Missing means the keyword was not matched by this check. Your CV may describe the skill in other words.

> Diagnostic only. Add a missing keyword **only** if it reflects real experience, reformulated from your background, never fabricated.

### In your CV, not named in this JD (review, keep the differentiators)

Python, SQL, Bash, C#, R, GenAI, LLMs (GPT, Claude, Llama, Qwen), LangGraph, Multi-Agent Systems, RAG, MCP, Fine-Tuning (QLoRA, Unsloth), Transformers, PyTorch, Scikit-learn, NLP, Claude Code (AI coding agents), FastAPI, Next.js, React, .NET, SQLAlchemy, Alembic, Pytest, Playwright, Cypress, Postman, Tableau, Apache Spark, SparkSQL, ETL Pipelines, Data Modeling, Data Warehousing, Data Quality (Great Expectations), Relational Databases (PostgreSQL, Microsoft SQL Server), Azure Synapse Analytics, BigQuery, MongoDB, Azure, AWS (S3, EC2, Lambda, SageMaker), GCP, Terraform, Kubernetes, Helm, Docker, Linux, GitHub Actions, English (fluent), Mandarin (fluent)

Informational only. These terms do not change coverage. Keep relevant strengths even when the JD does not name them.

**Tailored CV:** 15% (3/20) in `output/032-verizon-budget-reporting-cv-yong-nan-chang-2026-12-18.html`, 2 pages. The tailoring added "Reporting" through the KPI dashboards and reporting competency. The 17 missing terms are real gaps (budget, vendor, EWO, OSP, supply planning, Google Workspace) or program-management wordings cv.md does not use, so none were added. Low coverage reflects the domain gap, not formatting.

---

## Job Description (archived verbatim)

SOURCE: https://verizon.wd12.myworkdayjobs.com/verizon-careers/job/Basking-Ridge-New-Jersey/Program-Manager--AI-Connect-Budget-and-Reporting_R-1104794-1
Saved JD file fetched 2026-12-18 from the employer's own Workday page; text below unchanged.

Program Manager, AI Connect Budget and Reporting

Location: Basking Ridge, New Jersey | Ashburn, Virginia | Irving, Texas | Temple Terrace, Florida | Walnut Creek, California
Job type: Full time
Posted: Posted 8 Days Ago
Req ID: R-1104794

When you join Verizon
You want more out of a career. A place to share your ideas freely — even if they’re daring or different. Where the true you can learn, grow, and thrive. At Verizon, we power and empower how people live, work and play by connecting them to what brings them joy. We do what we love — driving innovation, creativity, and impact in the world. Our V Team is a community of people who anticipate, lead, and believe that listening is where learning begins. In crisis and in celebration, we come together — lifting our communities and building trust in how we show up, everywhere & always. Want in? Join the #VTeamLife.

What you’ll be doing...
As the Program Manager, AI Connect Budget & Reporting you will work with project teams and stakeholders to plan, execute, monitor, and control the project. Advise, plan, and guide internal and external clients to manage projects, devise and implement solutions related to process or quality improvement. Identify and correct inefficiencies in workflow and processes . Perform project management duties involving cross functional teams focused on delivery of specific outcomes. Selects methods and techniques for obtaining solutions. Oversees plans, budgets and directs schedules

Key responsibilities include, but are not limited to:

- Be BOLD Standard: Act with agility to solve real customer problems, practice thoughtful candor, and take ownership of delivering impactful, ethical outcomes over mere activity.
- Assess current or future customer needs and priorities by communicating directly with internal/external customers, conducting surveys, or other methods.
- Confer with project team members to identify and resolve problems.
- Coordinating the work and activities of others – Getting members of a group to work together to accomplish tasks.
- Leading the effort to transform the way we do operations by leveraging automation tools to develop scalable workflows.
- Getting Information – Observing, receiving, and otherwise obtaining information from all relevant sources.
- Lead the implementation of the AI Connect project, ensuring that the identified components of the project are accounted for including stakeholders, resources, budgets, and timelines.
- Financial acumen to budget oversight experience.
- Regular and proactive communications to partnering organizations.
- Maintain and develop positive business relationships with suppliers and vendors.
- Monitor or track project milestones and deliverables.
- Submit project deliverables, ensuring adherence to quality standards.

This position can be located in other valid Verizon locations.

What we’re looking for...
You thrive when solving complex problems and turning challenges into successful outcomes. An adaptable, trusted leader, you balance strategic vision with meticulous attention to detail. You value diverse perspectives, navigate change with agility, and consistently seek win-win solutions across teams.

You’ll need to have:

- Bachelor's degree or four or more years of work experience.
- Four or more years of relevant experience required, demonstrated through work experience and/or military experience.
- Vendor Management experience.
- Proficiency reading Engineering Work Orders and OSP network applications.
- Proven capability partnering across all leadership tiers to meet key milestones.
- Experience with the full Google Workspace application suite.
- Experience with Supply Planning, Material & Asset Allocation
- Willingness to travel on occasion.

Even better if you have one or more of the following:

- Strong analytical, communication, presentation, and interpersonal skills.
- Advanced degree (Master’s).
- Proven success leading large-scale initiatives and delivering projects.
- Demonstrated track record of shaping departmental strategy and organizational direction.
- Background overseeing substantial budgets while staying aligned with overtime targets.
- Proficiency in executing thorough cost-benefit evaluations.
- Ability to resolve conflicts, perform effectively under high-pressure scenarios, and drive solutions that optimize team performance to surpass organizational targets.

If Verizon and this role sound like a fit for you, we encourage you to apply even if you don’t meet every “even better” qualification listed above.

If you believe this job posting is missing information required by the Virginia wage or salary range transparency law, please report it via vz.tatc@verizon.com .

Where you’ll be working

In this hybrid role, you'll have a defined work location that includes working from home and a minimum of three days per week in the office, which will be set by your manager. Employees are responsible for maintaining compliance with hybrid work policies.

Scheduled Weekly Hours
40

Equal Employment Opportunity
Verizon is an equal opportunity employer. We evaluate qualified applicants without regard to veteran status, disability or other legally protected characteristics.

Benefits and Compensation
Our benefits are designed to help you move forward in your career, and in areas of your life outside of Verizon. From health and wellness benefit options including: medical, dental, vision, short and long term disability, basic life insurance, supplemental life insurance, AD&D insurance, identity theft protection, pet insurance and group home & auto insurance. We also offer a matched 401(k) savings plan, up to 8 company paid holidays per year and up to 6 personal days per year, paid parental leave, adoption assistance and tuition assistance, plus other incentives, we’ve got you covered with our award-winning total rewards package. Depending on the role, employees have the opportunity to receive compensation in the form of premium pay such as overtime, shift differential, holiday pay, allowances, etc. Newly hired employees receive up to 15 days of vacation per year, which grows with additional service. For part-timers, your coverage will vary as you may be eligible for some of these benefits depending on your individual circumstances.

The salary will vary depending on your location and confirmed job-related skills and experience. This is an incentive based position with the potential to earn more. For part-time roles, your compensation will be adjusted to reflect your hours.

The annual salary range for the location(s) listed on this job requisition based on a full-time schedule is: $78,000.00 - $150,000.00.

---

## Machine Summary

```yaml
company: "Verizon"
role: "Program Manager, AI Connect Budget and Reporting"
job_facts_cache: null
score: 3.3
legitimacy_tier: "High Confidence"
archetype: "Planning, Supply Chain, Procurement and Program (rank 3)"
final_decision: "Consider"
hard_stops: []
soft_gaps:
  - "No budget oversight experience in cv.md (in the title and the must-haves)"
  - "No vendor management experience in cv.md (must-have)"
  - "No experience reading Engineering Work Orders or OSP network applications (must-have)"
  - "No supply planning or material and asset allocation work (must-have); IEOR degree is adjacent"
  - "Google Workspace not named in cv.md (must-have)"
  - "About 3 years full-time against 4+ years relevant required; no formal program manager title"
  - "Bottom of range ($78,000) below the $80,000 floor"
  - "Work location set by the manager among five sites; confirm Ashburn"
top_strengths:
  - "Led a 4-engineer team as technical lead and product owner"
  - "Automation results: customer support processing time cut 90%; validation time cut 50%"
  - "M.Eng. Industrial Engineering & Operations Research (UC Berkeley, GPA 4.00), meets the preferred Master's"
  - "Interactive BI dashboards for KPI tracking; formula-driven Excel export"
  - "Presents to executives and stakeholders"
risk_level: "Medium"
confidence: "Medium"
score_evidence:
  cv_match: "supported"
  north_star: "partial"
  compensation: "supported"
  culture: "partial"
  red_flags: "supported"
confidence_gaps:
  - "Whether the seat can be based in Ashburn, VA"
  - "Whether the owner has Google Workspace or vendor experience not in cv.md"
  - "Ashburn pay range and incentive target"
positioning_band: "challenge"
positioning_band_reason: "Title and level fit a non-senior Program Manager target, but the posting requires 4+ years relevant plus budget, vendor, outside plant and supply planning experience that cv.md does not show."
positioning_band_evidence:
  role_family: "supported"
  seniority: "supported"
  required_experience: "supported"
  scope: "partial"
evidence_freshness: "not_evaluated"
next_action: "Owner decides whether to apply; if yes, confirm Google Workspace use, then apply through Verizon Workday and ask the recruiter to confirm an Ashburn work location."
work_auth: "not_needed"
discard_reasons:
  - "missing telecom must-haves: budget oversight, vendor management, EWO and OSP, supply planning"
via: null
company_confidential: false
advertised_comp: "The annual salary range for the location(s) listed on this job requisition based on a full-time schedule is: $78,000.00 - $150,000.00."
reports_to: null
posting_location: "Basking Ridge, New Jersey | Ashburn, Virginia | Irving, Texas | Temple Terrace, Florida | Walnut Creek, California"
requirement_importance:
  - requirement: "Budget oversight and financial acumen"
    jd_signal: "Financial acumen to budget oversight experience."
    evidence: "stated"
    importance: "critical"
    match: "missing"
  - requirement: "Vendor management; supplier and vendor relationships"
    jd_signal: "Vendor Management experience."
    evidence: "stated"
    importance: "critical"
    match: "missing"
  - requirement: "Reading Engineering Work Orders and OSP network applications"
    jd_signal: "Proficiency reading Engineering Work Orders and OSP network applications."
    evidence: "stated"
    importance: "critical"
    match: "missing"
  - requirement: "Supply planning, material and asset allocation"
    jd_signal: "Experience with Supply Planning, Material & Asset Allocation"
    evidence: "stated"
    importance: "critical"
    match: "missing"
  - requirement: "Full Google Workspace suite"
    jd_signal: "Experience with the full Google Workspace application suite."
    evidence: "stated"
    importance: "critical"
    match: "missing"
  - requirement: "Four or more years of relevant experience"
    jd_signal: "Four or more years of relevant experience required"
    evidence: "stated"
    importance: "critical"
    match: "partial"
  - requirement: "Partnering across all leadership tiers to meet milestones"
    jd_signal: "Proven capability partnering across all leadership tiers to meet key milestones."
    evidence: "stated"
    importance: "critical"
    match: "partial"
  - requirement: "Bachelor's degree or four or more years of work experience"
    jd_signal: "Bachelor's degree or four or more years of work experience."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Willingness to travel on occasion"
    jd_signal: "Willingness to travel on occasion."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Lead the AI Connect implementation: stakeholders, resources, budgets, timelines"
    jd_signal: null
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Monitor milestones and deliverables; reporting"
    jd_signal: null
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Use automation tools to build scalable workflows"
    jd_signal: null
    evidence: "structural"
    importance: "high"
    match: "strong"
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

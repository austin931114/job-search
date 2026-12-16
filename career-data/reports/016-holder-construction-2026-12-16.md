# Evaluation: Holder Construction - Project Controls - Engineer

**Date:** 2026-12-16
**Via:** direct application (no agency); Holder Construction's own Greenhouse board
**Archetype:** Planning, Supply Chain, Procurement and Program (rank 3, closest to "Vendor Management" and cost analysis), set in data center construction (the infrastructure setting rank 2 prefers)
**Score:** 3.4/5
**Decision:** Consider
**Legitimacy:** Proceed with Caution
**Work Auth:** ➖ Not needed
**URL:** https://job-boards.greenhouse.io/holderconstruction/jobs/4320899009
**Verification:** active per check-liveness.mjs on 2026-12-16 at 12:42 ET (data/liveness-checks.tsv, Greenhouse API); full posting re-read from the Greenhouse API the same day and identical to the JD file
**PDF:** output/016-holder-construction-cv-yong-nan-chang-2026-12-16.pdf
**Batch ID:** 2026-12-16-016

**Consider.** An entry-level cost and change-order seat on a data center build in Manassas, an easy commute with a low formal bar that your degrees clear, but it sits outside your target roles, you have no construction cost background, pay is not posted, and the posting is five months old.

---

## A) Role Summary

| Field | Finding |
|---|---|
| Archetype detected | Planning, Supply Chain, Procurement and Program (rank 3). Project controls at a general contractor is cost and commercial work: reviewing subcontractor change requests, checking billing, and following cash flow. Closest rank 3 titles: Vendor Management, Procurement Analyst. Not one of the titles in `target_roles.primary`. The project is a data center (CloudHQ MCC7), the infrastructure setting rank 2 names, but the work itself is construction cost control, not data or analytics engineering. |
| Domain | Commercial construction, data center build (Greenhouse office field: "CloudHQ MCC7", Manassas, VA) |
| Function | Analyze and respond to subcontractor potential changes, keep MEP manifest billing accurate, learn subcontractor cash flow and owner billing, handle disputes calmly |
| Seniority | "Engineer", Holder's entry rung. The same board has separate "Project Controls Senior Engineer" postings for this project (req 359) that ask for up to 5 years of construction experience; this one states no years. |
| Remote | On-site. JD: "This is a full-time, in-person position." Manassas is on the OK list in `modes/_profile.md`, so no location penalty. |
| Team size | Not stated. "join our Project Controls team on our project in Manassas, VA." Reporting line not stated. |
| Culture screen | **pass.** Your one `culture_screen.require` item is a practical interview process. Glassdoor reports for Holder engineer roles (mostly Project Engineer and Office Engineer, 2009 to 2026) describe a phone screen, then in-person interviews with several people, with conversational fit questions ("Why Holder?", "Why construction?"). No coding or algorithm rounds were reported. Caveat: no project controls report was found, and several reports were from new graduates. |
| TL;DR | A jobsite office seat that checks subcontractor change requests and MEP billing for a data center build 20 or so miles from Aldie, with training in owner billing and cash flow. |

**Geo-mismatch check:** the structured location ("Manassas, VA") and the body ("our project in Manassas, VA") agree. No flag.

**Work-authorization check:** ➖ Not needed. The role is in the United States, which is in your `authorized_in`. The JD says "Holder Construction does not sponsor applicants for immigration status or benefits." Your green card covers this ("No sponsorship needed now or later").

**Gates passed:** no agency (Holder's own board). Blacklist: no match (only Amazon and AWS). Dealbreakers: no JD sentence breaks any of the 8 hard rules.
- Hard Limit 5 (no hands-on technician, electrical, mechanical or cabling work), checked closely as asked: every duty is office work (collect, analyze, respond, communicate, comply, review billing). "Review, update, and ensure accuracy of MEP manifest billing" is billing review for mechanical, electrical and plumbing subcontractors, not trade work. No sentence asks for hands-on or field work. Not a hit. Two things to confirm on the first call: the seat is on an active construction site (expect site safety rules and protective gear), and the benefits list mentions "Night and swing shift differential pay for select roles", which is company boilerplate shared with the field and hourly postings; ask which shift this seat works.
- Hard Limit 7 (travel): the JD says nothing about travel. Holder is a national contractor that staffs people project by project, and Glassdoor interviewees were asked whether they would move or travel. The application form asks "Are you willing to relocate?". Ask where people go when the Manassas project ends.
- Hard Limit 2: no citizenship, clearance or public trust wording.

**GitHub evidence freshness:** disabled in `config/profile.yml`, so not evaluated.

## B) CV Match

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| Bachelor's degree in construction management or a quantitative field | critical (stated) | ✅ Strong | "Bachelor's degree in construction management or a quantitative-related field." | B.S. Statistics (Data Science), Minor in IT, Brigham Young University, GPA 3.99; M.Eng. Industrial Engineering & Operations Research, UC Berkeley, GPA 4.00. Both are quantitative. |
| Outstanding communication, time management and computer skills | critical (stated) | ✅ Strong | "Outstanding communication, time management, and computer skills." | Summary: "Leads teams and presents to executives and stakeholders." Computer skills are the whole CV (Python, SQL, Excel export, Tableau). Time management is not named in cv.md; the closest proof is "turned requirements into specs, assigned work, and reviewed code" (Proptimal). |
| Work collaboratively in a team | critical (stated) | ✅ Strong | "Ability to work collaboratively in a team environment." | "Led a 4-engineer team as technical lead and product owner" (Proptimal); "reviewed community pull requests" on an 11,000+ star open-source project (Aden). |
| Collect, analyze and respond to potential changes from subcontractors | high (structural) | ❌ Missing | First Key Responsibility; title "Project Controls" | No construction, change-order or subcontractor work in cv.md. The analysis habit is there (Statistics, IEOR), the domain is not. |
| Review, update and ensure accuracy of MEP manifest billing | high (structural) | ⚠️ Partial | Key Responsibility 5 | No billing or MEP work in cv.md. Adjacent accuracy proof: "raised rows read from a 300-unit rent roll from 40 to all 301"; "Cut validation time 50% with parallel automation scripts in C#, Bash, and SQL plus Great Expectations data quality checks." |
| Analyze data to resolve issues | high (structural) | ✅ Strong | Key Responsibility 2 | "troubleshooting lost rows led to parallel 2-page PDF windows" (Proptimal); "Improved data warehouse performance by 20%" (Yatta Ops). |
| Communicate with subcontractors for timely, accurate responses | high (structural) | ⚠️ Partial | Key Responsibility 3 | Outside-party communication exists but not with subcontractors: client work as "solution engineer" for Aden, reviewing community pull requests, presenting to executives and stakeholders. |
| Subcontractor cash flow and owner billing | meaningful (structural) | ⚠️ Partial | Key Responsibility 6 ("Gain exposure to", so a learning item) | Adjacent: "pre-launch AI financial modeling platform for commercial real estate" where you "Developed a formula-driven Excel export verified against IronCalc recalculation." No construction billing. |
| Comply with owner requirements for information | meaningful (structural) | ⚠️ Partial | Key Responsibility 4 | No construction contract work. Nearest: "turned requirements into specs". |
| Mind company and project risk | meaningful (structural) | ⚠️ Partial | Key Responsibility 7 | Nearest: human-in-the-loop approval in the Proptimal agent, where "a deterministic calculation engine computes every number". No commercial risk role. |
| Handle internal and external conflict calmly and logically | meaningful (structural) | ⚠️ Partial | Key Responsibility 8 | Team lead and pull-request reviewer roles imply some disagreement handling; cv.md states no conflict example. |
| Construction industry experience | preferred (inferred) | ❌ Missing | Not stated as required; inferred from the setting | None in cv.md. The JD does not ask for it, but other applicants will likely have construction management degrees or internships. |

+0 lower-importance requirements not listed.

### Gaps

1. **Subcontractor change review (high, missing).**
   - Hard blocker? Not a stated requirement, but it is the first duty, and the interview will test whether you know what a potential change or change order is.
   - Adjacent proof: careful data review and troubleshooting (40 to all 301 rows), Excel work on a financial modeling platform.
   - **Interview risk:** "A subcontractor submits a potential change for extra work. Walk me through how you would review it." You have no construction answer today.
   - **Mitigation:** before the screen, learn the basic chain (potential change, request for information, change order, schedule of values, pay application, retainage) from a free construction management primer. Answer with a review method: check the scope against the contract and drawings, check quantities and rates, ask for backup, and log it. Say plainly that construction cost is new to you and that you learn fast from structured data.
2. **MEP manifest billing (high, partial).**
   - **Interview risk:** "What is MEP manifest billing?" A blank answer looks unprepared.
   - **Mitigation:** ask the recruiter what the manifest tracks (on data center builds, MEP equipment and materials billed by subcontractors are a large share of cost). Bridge with your accuracy proof: Great Expectations checks that cut validation time 50%, and the rent roll fix.
3. **Subcontractor communication (high, partial).**
   - **Interview risk:** "Tell me about pushing back on an outside party who wanted to be paid for something." cv.md has no such example.
   - **Mitigation:** use the closest true story: reviewing community pull requests on an 11,000+ star project (saying no to outside contributors with reasons), or turning requirements into specs as product owner. Do not invent a vendor dispute.

## C) Level and Strategy

1. **Level detected:** entry. "Engineer" is the first rung below "Senior Engineer" on Holder's project controls ladder; the senior posting for the same project asks for up to 5 years of construction experience, and this one asks for none. Your natural level per `modes/_profile.md` is entry to mid, so the level is fine, but in this industry you would start at the bottom: your 4+ years are in data and AI engineering, not construction.
2. **Sell without overclaiming:**
   - "I check data for accuracy and find where numbers go wrong, and I explain the result to the people who need it."
   - Lead with the two quantitative degrees (Statistics, IEOR), then the accuracy proof (40 to all 301 rows; validation time down 50%), then the Excel export for a financial modeling platform, then team lead and presenting to executives.
   - Present the career move as choosing data center construction in Northern Virginia, where you live.
3. **If they treat you as a new graduate:** that is the realistic level here. Accept only if the base is at or above your $90,000 floor. If the offer is below it, it is a walk-away per your profile, however good the training.

## D) Compensation and Demand

- **Company type:** Enterprise / traditional corporate (privately held, employee-owned general contractor). Medium confidence: Holder describes itself as a top firm on ENR's Top 400 Contractors list, with operations across the US; ownership type is from general knowledge, not checked today.
- **Compensation reliability:** Unknown. No advertised salary figure; skip component split, detailed market rows, and HR verification questions.

**Pay as posted:** not posted. The Greenhouse posting states no figure, and the application form asks for "Desired annual salary". The Machine Summary records `advertised_comp: null`.

**Market context (not this posting's pay, and not scored):**
- Holder's own careers site lists a "Project Controls Engineer" in Mount Prospect, Illinois with nearly the same duty list and "Salary Range : $100k-$110k" ([holderconstruction.com](https://www.holderconstruction.com/open-positions/f8b30e9c-04c7-f011-bbd3-7c1e520a6089), read 2026-12-16). Different state and requisition.
- A third-party board shows $85,000 to $100,000 for a Holder "Senior Engineer, Project Controls" in Chester, VA ([SonicJobs](https://www.sonicjobs.com/us/jobs/chester/full-time/senior-engineer---project-controls-69f5c0581361eb6284931ca5)), unverified at the employer. If a senior Virginia seat pays that, the entry seat may pay less.
- Payscale estimates for Holder in Herndon, VA: Construction Engineer $60k to $94k, Project Engineer $54k to $85k ([Payscale](https://www.payscale.com/research/US/Employer=Holder_Construction_Company/City/Herndon-VA)); small samples.

**Reading:** the evidence points both ways. The Illinois figure sits inside your acceptable band; the Virginia figures suggest the entry seat could land below your $90,000 walk-away. Ask the recruiter for the range before investing interview time. Per the house rule, unknown pay does not move the score.

**Demand:** Holder's board carries about 285 postings, many for Northern Virginia data center projects (Manassas, Culpeper, Ashburn, Herndon, Richmond), including other Project Controls seats. No Holder layoffs or hiring freeze were found for 2026; industry-wide construction hiring was slow in early 2026 while contractors kept their existing staff ([ENR](https://www.enr.com/articles/63012-construction-hiring-slows-but-contractors-keep-workers)). CloudHQ's own site schedules MCC7 delivery for Q3 2026, while Baxtel lists it as under construction with a 2027 build year ([Baxtel](https://baxtel.com/data-center/cloudhq-mcc7)); either way the project appears active.

## E) Personalization Plan

| # | Section | Current state | Proposed change | Why |
|---|---------|---------------|------------------|-----|
| 1 | Summary | Opens on GenAI, multi-agent LLM systems and fine-tuning | Open on analyzing data, checking accuracy and building tools teams rely on; name both quantitative degrees; cite the Excel export, the 40 to all 301 rows fix and the 50% validation cut; close by naming a Project Controls Engineer role in Northern Virginia (done in the tailored CV) | The required degree is "quantitative-related"; the duties are accuracy and analysis |
| 2 | Core Competencies | None in cv.md | 8 tags in cv.md wording: Data Analysis & Statistics, Formula-Driven Excel Export, Troubleshooting, Data Quality & Accuracy, SQL & Data Modeling, Business Intelligence Dashboards, Requirements to Specs, Presents to Executives and Stakeholders | Mirrors "analyze", "accuracy", "communication" without claiming construction skills |
| 3 | Self-Employed bullets | Team lead and AI agent first | Lead with the Excel export and the lost-rows fix, then team lead, then the agent bullet (it shows a calculation engine that "computes every number") | Billing accuracy and cost math come first |
| 4 | Skills | Long AI/ML line first | Put a "Data & Reporting" line first (SQL, data modeling, data quality, Tableau, Excel); keep the rest | Excel and data quality are the closest skills to billing review |
| 5 | Header title | "AI & Data Engineer" | "Data & Analytics Engineer: Data Analysis, Excel, Data Accuracy" | Reads as an analyst, not an AI specialist, to a construction recruiter |
| 6 | LinkedIn (not read) | Not read | Add "data analysis and cost accuracy" to the headline only if you pursue construction roles; mark Manassas and Northern Virginia in Open to Work | Holder recruiters search by location |

Role order note: the tailored PDF lists Volvo Cars above Self-Employed, as in reports 001 to 005, because `generate-pdf.mjs` orders roles by start date.

## F) Interview Plan

| # | JD requirement | STAR+R story | S | T | A | R | Reflection |
|---|----------------|--------------|---|---|---|---|------------|
| 1 | Analyze data to resolve issues | Lost rows at Proptimal | An extraction pipeline was losing rows from rent rolls | Find the cause and read every row | Troubleshot the lost rows and moved to parallel 2-page PDF windows | Rows read from a 300-unit rent roll went from 40 to all 301; a 22-page read went from 87s to 29s | Reconcile counts against the source before trusting a total, the same check a billing review needs |
| 2 | Billing accuracy | Validation automation at Stampin' Up! | Spark ETL loaded JSON from REST APIs into Azure Synapse | Make validation of loaded data faster | Wrote parallel automation scripts in C#, Bash and SQL plus Great Expectations checks | Validation time cut 50% | Checks that run every time catch errors people miss |
| 3 | Cash flow and owner billing (learning item) | Excel export for a financial modeling platform | Proptimal, a financial modeling platform for commercial real estate | Export models to Excel that users can trust | Developed a formula-driven Excel export verified against IronCalc recalculation | Workbook builds 35% faster (2.4s to 1.5s) | Finance users trust numbers they can trace to a formula |
| 4 | Team collaboration | Technical lead and product owner | A pre-launch product with a 4-engineer team | Lead the team and own the product | Turned requirements into specs, assigned work, reviewed code | cv.md gives no delivery figure; describe what shipped | Written specs settle arguments before they start |
| 5 | Communicate with outside parties | Reviewing community pull requests | An 11,000+ star open-source AI project (Aden/Hive) | Keep outside contributions to a standard | Reviewed community pull requests and set CI/CD best practices | No figure in cv.md | Saying no with reasons keeps outside parties working with you |
| 6 | Owner requirements for information | Validating internal processes at Volvo Cars | Internal process questions and support requests | Answer them consistently | Engineered a multi-agent LangGraph chatbot that validates internal processes and answers support requests | No figure in cv.md | Rules written down once are easier to follow every time |
| 7 | Efficiency and timely responses | Support processing at Volvo Cars | Customer support processing | Cut processing time | Built a GPT-based text classification system | Processing time cut 90% | Fix the repeated manual step first |
| 8 | Mind risk | Human-in-the-loop agent at Proptimal | An LLM agent editing financial models | Keep numbers correct | Built approval so the model proposes edits and a deterministic calculation engine computes every number | No figure in cv.md | Keep a human sign-off where money is involved |

**Recommended case study:** the Proptimal lost-rows fix. Frame it as an audit: a total that did not match the source, a methodical search for the cause, a fix, and proof (40 to all 301). That is what reviewing a subcontractor's billing looks like.

**Red-flag questions:**
- "Why construction, after AI engineering?" Answer: you want to work on data center infrastructure in Northern Virginia where you live, and project controls uses your analysis and accuracy skills. Do not mention a layoff.
- "You have no construction background." Say it plainly, name what you have learned already (only once true), and point to the quantitative degrees.
- "Are you willing to relocate when this project ends?" Your profile limits on-site work to about 25 miles of Aldie. Answer honestly that you want Northern Virginia projects, and ask how often people move.
- "What salary do you want?" See the application draft: decide your number first.

## G) Posting Legitimacy

**Integrity:** clean (`posting-guard.mjs` on the JD file and on the API HTML: no hidden blocks, no instruction-shaped lines, no look-alike words; one zero-width character, a website-builder spacer before the "Substance abuse testing" line, not tampering).

**Assessment:** **Proceed with Caution**

| Signal | Finding | Weight |
|---|---|---|
| Posting freshness | Greenhouse `first_published` 2026-07-15, so about 5 months old. `updated_at` 2026-12-02 13:11:12 is identical to the second on the Bristow Cost Engineer posting, so it is a board-wide refresh, not a sign of activity on this req. The scanner recorded it as `skipped_age`. Apply-button state: unverified (batch mode); the public API lists it and check-liveness says active. | Concerning |
| Description quality | Short (8 duties, 3 requirements). Specific in places (subcontractor potential changes, MEP manifest billing, owner billing). No pay, team size, reporting line, years, or first-year scope. The same body text is used word for word for the Bristow Cost Engineer posting and other Project Controls Engineer postings in other states. | Neutral |
| Company hiring signals | No Holder layoffs or hiring freeze found for 2026; industry hiring slow but stable | Positive |
| Reposting | `data/scan-history.tsv`: 285 Holder rows, all first seen 2026-12-16. One row for this req (356). Same-title postings elsewhere: Culpeper VA (358, also 2026-07-15), Wichita Falls TX, Fort Wayne IN, Shippingport PA, Indianapolis IN, Charleston SC, plus a "Nationwide" office engineer seat. `company-history.mjs`: posting churn none detected. Looks like parallel project staffing, not a repost of this req. | Neutral |
| Role-company fit | A large data center builder needs project controls staff on each build; the posting names a real project office (CloudHQ MCC7). | Positive |
| Employment classification | not evaluated (batch); the JD lists employee benefits (bonus, PTO, 401(k)) | Not scored |
| AI-buzzword vs infrastructure | No AI claims; not flagged | Clear |

**Context notes:**
- Mixed signals: a real employer ATS, a named project and an active listing, against a five-month age and template text. A standing requisition that stays open while a project ramps up is common for contractors, but the posting does not say so. Apply only after the recruiter confirms the seat is open and the pay range.
- A job-aggregator page reported Holder had 372 open roles in October 2026 and flagged many as listed unusually long ([pitchmeai](https://pitchmeai.com/companies/holder-construction?page=2)); unverified, noted as context.
- Offer conditions: "Substance abuse testing and a background screening is a condition of employment". Not a legitimacy signal.
- Text aimed at an AI or a reviewer: none.

**Other conditional signals:**
- 11 (immigration-status overreach): not triggered. "does not sponsor applicants for immigration status or benefits" is sponsorship screening, which is lawful; no Virginia or US row in the table.
- 13 (pay range width), 14 (minimum wage), 17 (relocation purchasing power): not evaluated, no posted pay.
- 15 (AI-screening disclosure): the posting is silent (Greenhouse `ai_disclaimer` is null); no matching jurisdiction row.
- 16 (fixed term): no fixed-term wording. The role is tied to a project, but the posting calls it "full-time".
- 19, 22 (vacancy status, accommodation notice): posting silent; no Virginia row.
- 8, 9, 10, 12, 18, 20, 21: triggers do not hold (US terms for a US job; no third-party location tag compared; no agency; no prohibited-content row; found by your own scan; a paid role; no fee asked).

Prior contact with Holder Construction: none on record (`company-history.mjs`: no history).

### Role clarity (advisory, `role-clarity.mjs`)

| Point | Status | Evidence (helper quote) |
|---|---|---|
| Direct supervisor and department | partial | "We are looking for an Engineer to join our Project Controls team on our project in Manassas, VA." |
| Scope of work | partial | "About the Role" |
| Deliverables and their format | missing | none |
| Success measure in the first 3-6 months | missing | none |
| Teams or people the role coordinates with | missing | none |
| Delivery cadence | partial | "- Communicate with subcontractors to ensure timely and accurate responses." |

Soft-verb hit: "Gain exposure to subcontractor cashflows and owner billing processes."

**Ask before you commit** (3 of 6 points missing):
1. Who would this role report to (title and department)?
2. What are the first concrete deliverables, in what format, and by when?
3. How will success be measured in the first 3 to 6 months?
4. Which teams or people would this role work with day to day?

Recruiter question draft (not sent; for you to edit): "Hello, I am interested in the Project Controls Engineer opening on the Manassas project (req 356). Before applying, could you share the salary range, who the role reports to, what the first few months of work look like, and whether the role stays in Northern Virginia after this project? Thank you, Yong Nan Chang."

## Verdict (lead)

**Consider.** An entry-level cost and change-order seat on a data center build in Manassas, an easy commute with a low formal bar that your degrees clear, but it sits outside your target roles, you have no construction cost background, pay is not posted, and the posting is five months old.

## Risk Summary

| Signal | Status |
|--------|--------|
| Posting legitimacy | ⚠️ Proceed with Caution: posted 2026-07-15 with template text; confirm the seat is open |
| Employment classification | - not evaluated |
| Culture screen | ✅ pass |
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
| CV match | 3.0/5 | supported | Block B: all three stated requirements met (quantitative degrees, communication, teamwork); the construction duties are missing or partial | How much construction knowledge they expect on day one |
| North Star alignment | 3.0/5 | partial | Not a `target_roles.primary` title; adjacent to rank 3 (vendor management, cost analysis) and set in data center infrastructure; Manassas is on the OK list | Whether you want a construction career path |
| Compensation | not scored | unknown | Not posted; market context ranges from $54k to $110k depending on source and state | The range for this seat |
| Cultural signals | 4/5 | partial | Glassdoor: conversational, fit-based interviews with no coding; in-person seat on the commute list | Project-to-project relocation expectations; shift |
| Red flags | -0.1 | partial | Five-month-old posting with template text; relocation question on the form | Is the seat still open |
| **Global** | **3.4/5** | | | |

**Evidence confidence:** Low - compensation is unknown and the posting's age leaves open whether the seat is still being filled.

Verification priorities:
1. Ask the recruiter for the salary range; below $90,000 base is a walk-away.
2. Confirm the Manassas seat is still open and whether staff stay in Northern Virginia after the project.
3. Confirm the seat is office work on day shift, with no hands-on field duties.

**Positioning band:** safety_net - an entry "Engineer" seat with only a degree requirement, one band below your level, in a data center setting near home, though the role family is adjacent rather than a named target.

## Extracted Keywords

- Project Controls
- Subcontractors
- Potential Changes
- Change Orders
- Data Analysis
- Issue Resolution
- Owner Requirements
- MEP
- Manifest Billing
- Billing Accuracy
- Cashflow
- Owner Billing
- Project Risk
- Conflict Resolution
- Construction Management
- Quantitative
- Communication
- Time Management
- Computer Skills
- Team Collaboration

## Keyword Coverage

**ATS coverage: 0%** (0/20 keywords present)

_Scanned: cv.md (base CV, before per-role tailoring)._

**Present (0):** none

**Missing (20):** Project Controls, Subcontractors, Potential Changes, Change Orders, Data Analysis, Issue Resolution, Owner Requirements, MEP, Manifest Billing, Billing Accuracy, Cashflow, Owner Billing, Project Risk, Conflict Resolution, Construction Management, Quantitative, Communication, Time Management, Computer Skills, Team Collaboration

Missing means the keyword was not matched by this check. Your CV may describe the skill in other words.

> Diagnostic only. Add a missing keyword **only** if it reflects real experience, reformulated from your background, never fabricated.

### In your CV, not named in this JD (review, keep the differentiators)

Python, SQL, Bash, C#, R, GenAI, LLMs (GPT, Claude, Llama, Qwen), LangGraph, Multi-Agent Systems, RAG, MCP, Fine-Tuning (QLoRA, Unsloth), Transformers, PyTorch, Scikit-learn, NLP, Claude Code (AI coding agents), FastAPI, Next.js, React, .NET, SQLAlchemy, Alembic, Pytest, Playwright, Cypress, Postman, Tableau, Apache Spark, SparkSQL, ETL Pipelines, Data Modeling, Data Warehousing, Data Quality (Great Expectations), Relational Databases (PostgreSQL, Microsoft SQL Server), Azure Synapse Analytics, BigQuery, MongoDB, Azure, AWS (S3, EC2, Lambda, SageMaker), GCP, Terraform, Kubernetes, Helm, Docker, Linux, GitHub Actions, English (fluent), Mandarin (fluent)

Informational only. These terms do not change coverage. Keep relevant strengths even when the JD does not name them.

**Tailored CV:** 10% (2/20) in `output/016-holder-construction-cv-yong-nan-chang-2026-12-16.html`. Added from real experience: Project Controls (named as the target role in the summary) and Data Analysis. The rest are construction terms cv.md does not support (subcontractors, change orders, MEP, billing, cash flow, construction management) or soft-skill phrases the check matches only word for word (communication, time management, team collaboration). The low score reflects a real domain gap, not a formatting problem.

---

## Job Description (archived verbatim)

Posted: 2026-07-15 (Greenhouse first_published; not shown on the page text)

Project Controls - Engineer

Location: Manassas, VA
Req ID: 356

ABOUT US

Holder Construction is a nationally recognized leader in the construction industry, consistently ranked among the top firms on ENR’s Top 400 Contractors list. We are a performance-driven company that believes in rewarding excellence and investing in our people. Our structured career development program empowers associates to grow quickly into expanded roles and responsibilities based on merit. With operations throughout the United States, w e offer a highly competitive compensation and benefits package, including:

- Annual bonus program

- Paid time off

- Health, dental, vision, and life insurance

- 401(k)-retirement plan

- Night and swing shift differential pay for select roles

About the Role

We are looking for an Engineer to join our Project Controls team on our project in Manassas, VA. This is a full-time, in-person position.

Key Responsibilities

- Collect, analyze, and respond to potential changes received from subcontractors.

- Analyze data to provide tactful methods of issue resolution.

- Communicate with subcontractors to ensure timely and accurate responses.

- Understand and comply with owner requirements for receipt and submission of information.

- Review, update, and ensure accuracy of MEP manifest billing.

- Gain exposure to subcontractor cashflows and owner billing processes.

- Be mindful of company and project risk when addressing issues.

- Approach internal and external conflict with logic and maintain a calm, professional attitude.

Qualifications

Required:

- Bachelor’s degree in construction management or a quantitative-related field.

- Outstanding communication, time management, and computer skills.

- Ability to work collaboratively in a team environment.

#LI-DO1

Holder is committed to Equal Opportunity Employment (EOE).

 Substance abuse testing and a background screening is a condition of employment and Holder Construction does not sponsor applicants for immigration status or benefits.

---

## Machine Summary

```yaml
company: "Holder Construction"
role: "Project Controls - Engineer"
job_facts_cache: null
score: 3.4
legitimacy_tier: "Proceed with Caution"
archetype: "Planning, Supply Chain, Procurement and Program (rank 3), data center construction setting"
final_decision: "Consider"
hard_stops: []
soft_gaps:
  - "No construction, change-order or subcontractor experience; reviewing potential changes is the first duty"
  - "No MEP or construction billing experience"
  - "Not a target_roles title; adjacent to rank 3 only"
  - "Pay not posted; Virginia market data suggests the entry seat may land below the $90,000 floor"
  - "Posting first published 2026-07-15, about five months old, with template text"
top_strengths:
  - "Quantitative degrees: M.Eng. Industrial Engineering & Operations Research (GPA 4.00) and B.S. Statistics (GPA 3.99)"
  - "Accuracy proof: rows read from a 300-unit rent roll went from 40 to all 301; validation time cut 50%"
  - "Formula-driven Excel export for a financial modeling platform"
  - "Leads teams and presents to executives and stakeholders"
  - "Manassas is on the commute list; conversational interviews with no coding"
risk_level: "Medium"
confidence: "Low"
score_evidence:
  cv_match: "supported"
  north_star: "partial"
  compensation: "unknown"
  culture: "partial"
  red_flags: "partial"
confidence_gaps:
  - "Salary range for this seat (form asks for desired salary; floor is $90,000 base)"
  - "Whether the five-month-old requisition is still being filled"
  - "Relocation expectations after the Manassas project, and shift and field duties"
positioning_band: "safety_net"
positioning_band_reason: "Entry Engineer seat with only a quantitative degree required, one band below the candidate's level, in a data center setting near home; the role family is adjacent to rank 3, not a named target."
positioning_band_evidence:
  role_family: "partial"
  seniority: "supported"
  required_experience: "supported"
  scope: "partial"
evidence_freshness: "not_evaluated"
next_action: "Ask the Holder recruiter for the salary range and whether req 356 is still open before applying; apply only if the base is at least $90,000."
work_auth: "not_needed"
discard_reasons:
  - "role family outside target archetypes (construction project controls)"
via: null
company_confidential: false
advertised_comp: null
reports_to: null
posting_location: "Manassas, VA"
requirement_importance:
  - requirement: "Bachelor's degree in construction management or a quantitative field"
    jd_signal: "Bachelor’s degree in construction management or a quantitative-related field."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Outstanding communication, time management and computer skills"
    jd_signal: "Outstanding communication, time management, and computer skills."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Work collaboratively in a team"
    jd_signal: "Ability to work collaboratively in a team environment."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Collect, analyze and respond to potential changes from subcontractors"
    jd_signal: "First Key Responsibility; title Project Controls"
    evidence: "structural"
    importance: "high"
    match: "missing"
  - requirement: "Review, update and ensure accuracy of MEP manifest billing"
    jd_signal: "Key Responsibility 5"
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Analyze data to resolve issues"
    jd_signal: "Key Responsibility 2"
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "Communicate with subcontractors for timely, accurate responses"
    jd_signal: "Key Responsibility 3"
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Subcontractor cash flow and owner billing"
    jd_signal: "Key Responsibility 6 (Gain exposure to)"
    evidence: "structural"
    importance: "meaningful"
    match: "partial"
  - requirement: "Comply with owner requirements for information"
    jd_signal: "Key Responsibility 4"
    evidence: "structural"
    importance: "meaningful"
    match: "partial"
  - requirement: "Mind company and project risk"
    jd_signal: "Key Responsibility 7"
    evidence: "structural"
    importance: "meaningful"
    match: "partial"
  - requirement: "Handle internal and external conflict calmly and logically"
    jd_signal: "Key Responsibility 8"
    evidence: "structural"
    importance: "meaningful"
    match: "partial"
  - requirement: "Construction industry experience"
    jd_signal: null
    evidence: "inferred"
    importance: "preferred"
    match: "missing"
risk_summary:
  legitimacy: "proceed_with_caution"
  classification: "not_evaluated"
  culture: "pass"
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

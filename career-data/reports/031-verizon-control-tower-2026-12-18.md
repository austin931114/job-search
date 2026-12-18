# Evaluation: Verizon - Program Manager, AI Connect Control Tower

**Date:** 2026-12-18
**Via:** direct application (no agency); the posting is on Verizon's own Workday careers site (hiring entity in the Workday record: "9012 Verizon Services Corp. BC")
**Archetype:** Planning, Supply Chain, Procurement and Program (rank 3), closest to "Program Manager"; a fiber and network build program for Verizon's AI Connect business, which links hyperscaler AI data centers
**Score:** 3.3/5
**Decision:** Consider
**Legitimacy:** High Confidence
**Work Auth:** ➖ Not needed
**URL:** https://verizon.wd12.myworkdayjobs.com/verizon-careers/job/Basking-Ridge-New-Jersey/Program-Manager--AI-Connect-Control-Tower_R-1104797-1
**Verification:** active per `check-liveness.mjs` (Workday API, no browser) on 2026-12-18. The public Workday job record read the same day shows "posted": true, "canApply": true, startDate 2026-12-10, "Posted 8 Days Ago". The JD file matches that record in full (ends with the salary line).
**Requisition:** R-1104797. Sibling postings on the same team, seen by the scanner on 2026-12-16: Senior Program Manager, AI Connect Control Tower (R-1104791, skipped for the Senior title), Program Manager, AI Connect Budget and Reporting (R-1104794, report 032), Program Manager, AI Connect Contract Administration, Quality and Compliance (R-1104795, report 033).
**Location and commute:** listed locations are Basking Ridge, NJ; Ashburn, VA; Irving, TX; Temple Terrace, FL; Walnut Creek, CA ("This position can be located in other valid Verizon locations"). Hybrid: "a minimum of three days per week in the office, which will be set by your manager." Choose Ashburn, VA, which is on your OK list: no location penalty. Roughly 12 to 18 miles from Aldie by road (my estimate, not a measured route; the posting gives no street address).
**Closing date:** none stated on the posting. The Workday job record carries an internal end date of 2027-01-09; treat it as a guide, not a promise.
**Application access:** login_required (expected): the Apply button on a Workday site opens a Verizon candidate sign-in. Not opened in this run.
**PDF:** output/031-verizon-control-tower-cv-yong-nan-chang-2026-12-18.pdf
**Batch ID:** 031

**Consider.** Ashburn hybrid, a $78,000 to $150,000 range and a growing AI infrastructure program all fit, but three of the seven must-haves (vendor management, reading Engineering Work Orders and OSP network applications, and supply planning with material and asset allocation) are telecom construction skills that cv.md does not show, and you have no formal program manager title.

---

## A) Role Summary

| Field | Finding |
|---|---|
| Archetype detected | Planning, Supply Chain, Procurement and Program (rank 3). "Program Manager" is in your `target_roles.primary`. The work is project control for a network build: plans, budgets, schedules, milestones, vendors, materials. |
| Domain | Telecom network construction for AI. Verizon AI Connect sells fiber and network capacity to hyperscalers (reported deals with Google and AWS, about $4 billion in contracts). "Control Tower" reads as the central tracking office for that build (my inference from the title and duties). "OSP" means outside plant: the fiber, conduit and poles outside buildings. |
| Function | Lead the implementation of the AI Connect project (stakeholders, resources, budgets, timelines), track milestones and deliverables, write proposals with estimates, manage supplier and vendor relationships, improve workflows, coordinate cross-functional teams. |
| Seniority | Non-senior Program Manager; a Senior Program Manager seat on the same Control Tower (R-1104791) is posted separately, so this is the lower of two levels. Asks for "Four or more years of relevant experience". Range $78,000 to $150,000. Entry-to-mid fits the bottom half. |
| Remote | Hybrid, at least three office days a week; Ashburn, VA is a listed location. |
| Team size | Not stated. Reporting line not stated. |
| Travel | "Willingness to travel on occasion." Within your 30% limit. |
| Culture screen | **pass.** Your `culture_screen.require` asks for a practical interview process. A program manager role at Verizon carries no coding test; no algorithm rounds are suggested. |
| TL;DR | A mid-level program manager seat in the control office of Verizon's AI Connect fiber build, in Ashburn hybrid with good pay, asking for telecom outside plant, vendor and material planning experience you do not have. |

**Work-authorization check:** ➖ Not needed. The role is in the United States, which is in your `authorized_in`, and `needs_sponsorship` is false. The posting has no sponsorship, citizenship, clearance, polygraph or public trust sentence.

**Gates passed (today's rules):** blacklist (Amazon and AWS only; AWS appears only as a Verizon customer in news, not the employer). Hard Limit 1: Ashburn, VA is on your OK list. Hard Limit 2: no citizenship, clearance or public trust line in the posting or the Workday record. Hard Limit 3: title is not Senior; top of range is $150,000, so base is not "mostly above $150,000". Hard Limit 4: Verizon, not Amazon. Hard Limit 5: an office program role, not remote-hands or trade work. Travel "on occasion" is within 30%. The earlier triage (PASS 3.8) was re-judged here against the full must-have list.

**Flags:** missing years (the JD wants four or more years of relevant experience; you have no formal program manager title, so the "formal program management" flag applies, -0.3). Pay: the bottom of the range ($78,000) is below your $80,000 floor, but the range runs well above it, so the floor rule does not fire.

**GitHub evidence freshness:** not evaluated (the check is off in `config/profile.yml`, and this run had no runtime section for it).

## B) CV Match

Pass 1 (Importance from the JD alone) was written before cv.md was read; Importance was not revised in pass 2. `article-digest.md` does not exist.

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| Experience reading Engineering Work Orders and OSP network applications | critical (stated) | ❌ Missing | "Experience reading Engineering Work Orders and OSP network applications." | No telecom, outside plant or network construction work in cv.md. |
| Vendor management (and supplier relationships) | critical (stated) | ❌ Missing | "Vendor Management experience." and "Maintain and develop positive business relationships with suppliers and vendors." | No vendor or supplier management in cv.md. Nearest: client-facing freelance work with several clients (Proptimal, Aden, UC Berkeley Haas), which is the other side of a vendor relationship. |
| Supply planning, material and asset allocation | critical (stated) | ⚠️ Partial | "Experience with Supply Planning, Material & Asset Allocation" | M.Eng. Industrial Engineering & Operations Research (UC Berkeley, GPA 4.00) covers planning and allocation methods in school. No supply planning or material allocation job in cv.md. |
| Four or more years of relevant experience (plus a bachelor's or four years of work) | critical (stated) | ⚠️ Partial | "Bachelor's degree or four or more years of work experience." / "Four or more years of relevant experience required, demonstrated through work experience and/or military experience." | Degree line met (B.S. Statistics, M.Eng. IEOR). The resume says 4+ years, but in engineering and data work; project leadership shows only as technical lead and product owner at Proptimal (Mar to Dec 2026). |
| Experience with the full Google Workspace suite | critical (stated) | ⚠️ Partial | "Experience with the full Google Workspace application suite." | cv.md names Excel and GCP BigQuery, not Google Workspace (Docs, Sheets, Slides and so on). Owner to confirm. |
| Lead the AI Connect implementation: stakeholders, resources, budgets, timelines | critical (structural) | ⚠️ Partial | Core responsibility; repeated in the summary ("Oversees plans, budgets and directs schedules") | "Led a 4-engineer team as technical lead and product owner: turned requirements into specs, assigned work, and reviewed code." (Proptimal). No budget ownership in cv.md. |
| Partnering across all leadership tiers to meet key milestones | critical (stated) | ⚠️ Partial | "Proven capability partnering across all leadership tiers to meet key milestones." | "Leads teams and presents to executives and stakeholders." (Summary). No milestone program across leadership levels shown. |
| Hybrid, three office days a week at a listed location | critical (stated) | ✅ Strong | "a minimum of three days per week in the office" | You live in Aldie; Ashburn is a listed location and on your OK list. |
| Willingness to travel on occasion | critical (stated) | ✅ Strong | "Willingness to travel on occasion." | Profile: travel up to about 30%. |
| Monitor and track milestones and deliverables to quality standards | high (structural) | ⚠️ Partial | Responsibilities 11 and 12 | Assigned work and reviewed code as technical lead; "set CI/CD best practices" (Aden). No schedule tracking tool or milestone report in cv.md. |
| Process and quality improvement; correct workflow inefficiencies | high (structural) | ✅ Strong | Summary paragraph ("Identify and correct inefficiencies in workflow and processes") | "Cut customer support processing time by 90% with a GPT-based text classification system." (Volvo Cars); "Cut validation time 50% with parallel automation scripts" (Stampin' Up!); "Engineered a multi-agent LangGraph chatbot that validates internal processes" (Volvo Cars). |
| Use computer systems to program, write software, set up functions and enter data | meaningful (structural) | ✅ Strong | Responsibility 8 | Python, SQL, Spark; built ETL pipelines, dashboards and an Excel export. A rare strength for a program manager seat. |

+5 lower-importance requirements not listed: proposals with estimate documentation (meaningful; ⚠️ turned requirements into specs, no cost estimates), assessing customer needs through surveys (meaningful; ⚠️ product owner work), analytical and presentation skills (preferred; ✅ statistics degree, presents to executives), Master's degree (preferred; ✅ M.Eng.), large initiatives, budgets against overtime targets, cost-benefit analysis and departmental strategy (preferred; ❌ not shown).

### Gaps

**OSP network applications and Engineering Work Orders (critical, ❌ Missing).**
1. Blocker level: the hardest gap. It is a stated must-have and pure telecom domain knowledge; a recruiter screen may ask it directly.
2. Interview risk: "Walk me through how you would read an EWO for a fiber route." or "Which OSP design tools have you used?"
3. Adjacent evidence: you read technical specs and turn requirements into work (Proptimal), and you designed cloud infrastructure for a Spark platform (Volvo Cars).
4. Mitigation: be plain that this is new. Learn the basics before a screen: what an Engineering Work Order holds (scope, route, materials, labor, cost), what outside plant covers (aerial and underground fiber, conduit, poles, splicing), and the build steps (engineering, permits, make-ready, construction, splicing, testing, turn-up). Frame it as "I learn domain systems fast; I would read EWOs the way I read a data pipeline spec."

**Vendor management (critical, ❌ Missing).**
1. Blocker level: stated must-have; part of the daily work (suppliers and contractors on the build).
2. Interview risk: "Tell me about a time a vendor missed a date. What did you do?"
3. Adjacent evidence: as a freelancer you have been the vendor to several clients, so you know scope, deliverables and status updates from that side. Do not call this vendor management.
4. Mitigation: prepare one story from the client side of your freelance work about holding to a scope and date, and say how you would run it from Verizon's side (clear statement of work, weekly status, milestone acceptance).

**Supply planning, material and asset allocation (critical, ⚠️ Partial).**
1. Blocker level: soft. Your IEOR degree is the right training, but there is no job behind it.
2. Interview risk: "How would you allocate a limited fiber or equipment supply across five build sites?"
3. Adjacent evidence: M.Eng. IEOR (GPA 4.00), B.S. Statistics, Excel modeling (formula-driven Excel export), SQL and dashboards.
4. Mitigation: answer with a simple, real method: rank sites by due date and customer priority, compare material on hand plus inbound against need, flag shortfalls early. This is a question where the degree helps.

**Four years of relevant experience (critical, ⚠️ Partial).**
1. Blocker level: soft, flagged under your Flags rule. The resume says 4+ years; the "relevant" part is arguable.
2. Interview risk: "You've been an engineer. Why program management now?"
3. Mitigation: lead with the technical lead and product owner role, then the process-improvement results (90%, 50%). Say you want to move closer to planning and delivery, which your IEOR degree trained you for.

**Google Workspace (critical, ⚠️ Partial).** Answer honestly on the form. If you have used Sheets, Docs and Slides day to day, say so; if not, it takes a week to get fluent.

**Leading implementation and milestones across leadership tiers (critical, ⚠️ Partial).** Your stories are one-team stories. Prepare one where you had to bring a decision to an executive or stakeholder and hold a date.

## C) Level and Strategy

1. **Level detected:** the lower of two Program Manager levels on the Control Tower team (a Senior seat is posted separately), with four or more years of relevant experience. **Your natural level:** entry to mid, and new to program management as a title. This is a stretch on domain and title, on level by years.
2. **Sell it without overselling:** you are an engineer who has led a small team, written specs, assigned and reviewed work, and cut process time with automation, with an operations research degree for planning. AI Connect exists to serve AI data centers; you have built AI systems and cloud platforms, so you understand what the hyperscaler customer is buying. Say plainly that OSP and telecom construction are new to you.
3. **If they downlevel you:** a Senior Analyst or Associate program role on the same program would still be a good entry into Verizon's AI Connect work, if the pay stays at or above $80,000 and ideally $90,000 or more. Ask whether the team has an analyst seat (budget and reporting, report 032, is a close match for your data skills).

## D) Compensation and Demand

- **Company type:** Enterprise / traditional corporate (Verizon Communications, public; hiring entity "9012 Verizon Services Corp. BC" in the Workday record). High confidence.
- **Compensation reliability:** Medium: a posted base range, but one range covers five locations from Basking Ridge to Walnut Creek, it is very wide, and an incentive is mentioned without a figure.

| Item | Figure | Source |
|---|---|---|
| Advertised | "The annual salary range for the location(s) listed on this job requisition based on a full-time schedule is: $78,000.00 - $150,000.00." "This is an incentive based position with the potential to earn more." | JD |
| PayScale, Program Manager, IT at Verizon in Ashburn | about $95,000 to $154,000 | [PayScale](https://www.payscale.com/research/US/Employer=Verizon_Communications%2C_Inc./City/Ashburn-VA) (search summary; not opened) |
| Verizon Program and Project Management posting in Ashburn, 1 to 3 years | $96,000 to $179,000 | [Built In](https://builtin.com/job/prog-proj-mgmt-mgr/3409175) (search summary; not opened) |
| Indeed, Verizon Program Manager, US average | about $133,351 | [Indeed](https://www.indeed.com/cmp/Verizon/salaries/Program-Manager) (search summary; not opened) |

- **Advertised range:** "$78,000.00 - $150,000.00" annual.
- **Likely guaranteed base:** inside the range; the posting gives no Ashburn-specific figure. For a candidate new to program management, an offer in the lower half (roughly $85,000 to $115,000) is my estimate, not a source.
- **Variable or conditional cash:** "incentive based position with the potential to earn more" (amount not stated); premium pay such as overtime "Depending on the role".
- **Expected stable cash:** base only.
- **Non-cash benefits:** medical, dental, vision, disability, life and AD&D insurance, matched 401(k), up to 8 paid holidays and up to 6 personal days, up to 15 vacation days for new hires, paid parental leave, adoption and tuition assistance.
- **Fit with your targets:** the range midpoint ($114,000) is above your $100,000 target; the top is exactly at your $150,000 ceiling signal, not above it; the bottom ($78,000) is $2,000 under your floor. Long-term potential: good (a large, stable employer, a growing AI infrastructure program, program management close to your rank 3 family), so an offer of $80,000 to $90,000 would still pass your rule. **Risk: an offer could land under $90,000.**
- **Demand:** Verizon is hiring a whole AI Connect team (Control Tower, Budget and Reporting, Contract Administration, client partners). [Lightwave](https://www.lightwaveonline.com/home/news/55416396/verizon-advances-ai-presence-with-4b-in-ai-connect-contracts) reports about $4 billion in AI Connect contracts, and [Fierce Network](https://www.fierce-network.com/broadband/verizon-touts-1b-deal-google-connect-ai-data-centers?es_id=3823fe2327) reports a Google dark fiber deal "well in excess of a billion dollars". At the same time Verizon cut about 13,000 jobs in late 2025 and more in 2026 ([Yahoo Finance](https://finance.yahoo.com/markets/stocks/articles/verizon-layoffs-2026-hundreds-more-190352303.html), [Light Reading](https://www.lightreading.com/operations/verizon-to-unload-274-stores-lay-off-500-corporate-employees)); AI Connect is a growth area, not a cut area, as far as the search shows.
- **Comp score:** 3.5/5 (strong range, but a wide one, and your likely offer sits in its lower half).

HR verification questions:
1. What is the range for Ashburn specifically, and where would an offer land for someone with about 3 years full-time plus freelance work?
2. What is the incentive (target percentage or plan) for this role?
3. Is Ashburn a real option for this seat, or is the team centered in Basking Ridge?
4. Which three office days, and which building in Ashburn?
5. How much travel does "on occasion" mean (site visits to builds, Basking Ridge)?
6. Which OSP and work-order systems does the team use, and is there training for someone new to them?

## E) Personalization Plan

| # | Section | Current state | Proposed change | Why |
|---|---|---|---|---|
| 1 | Headline | "AI & Data Engineer" | "Technical Lead & AI and Data Engineer \| IEOR M.Eng." (used in the PDF) | Puts leadership and the planning degree first without claiming a PM title |
| 2 | Summary | Opens on GenAI and fine-tuning | Opens on technical lead and product owner, presenting to executives and stakeholders, process results (90%, 50%), Azure cloud architecture, then the AI Connect role in Ashburn | Matches "lead the implementation", "leadership tiers" and "inefficiencies in workflow" |
| 3 | Core competencies | None | Team Leadership & Product Ownership; Requirements & Specifications; Executive & Stakeholder Presentations; Automation Scripts; Excel; SQL; BI Dashboards for KPI Tracking; Azure Cloud Architecture | JD terms cv.md supports |
| 4 | Bullet order | AI bullets lead the freelance block | Leadership, the lost-rows fix, the Excel export and the cost-cut bullet lead; Volvo Cars leads with the 90% result and infrastructure bullets | Puts delivery, cost and process on top |
| 5 | Skills order | AI/ML first | Excel and Tableau first, then languages, cloud, data; AI/ML near the end | A program screener reads the top lines |

Do not add vendor management, OSP, EWO, Google Workspace, PMP or budget ownership to the CV unless true. If you have used Google Workspace, add it to cv.md first; the CV here leaves it out.

LinkedIn: headline "Technical Lead and AI and Data Engineer | M.Eng. Industrial Engineering & Operations Research (UC Berkeley)"; pin Project Leadership, Process Improvement, Data Analysis, Excel.

## F) Interview Plan

| # | JD requirement | STAR+R story | S | T | A | R | Reflection |
|---|---|---|---|---|---|---|---|
| 1 | Lead implementation; coordinate the work of others | Product owner (Proptimal) | Pre-launch platform, 4 engineers | Turn requirements into delivered work | Turned requirements into specs, assigned work, reviewed code | Team delivered; no metric in cv.md | Yours to fill: one date you held and how |
| 2 | Identify and correct workflow inefficiencies | Support classification (Volvo Cars) | Support requests took long to process | Cut processing time | Built a GPT-based text classification system | Processing time cut 90% | Tell it as a process change first, the tool second |
| 3 | Process and quality improvement | Validation automation (Stampin' Up!) | Data validation was slow | Speed it up without dropping checks | Parallel automation scripts in C#, Bash and SQL plus Great Expectations checks | Validation time cut 50% | Yours to fill: one error the checks caught |
| 4 | Confer with the team to identify and resolve problems | Lost rows (Proptimal) | Extraction read 40 rows of a 300-unit rent roll | Find the loss before numbers reached users | Traced it, moved to parallel 2-page PDF windows | 40 to all 301 rows; 22-page read 87s to 29s | Shows root cause before fix |
| 5 | Budgets and cost control | LLM cost (Proptimal) | LLM spend per agent turn was high | Lower cost without losing quality | Prompt caching and history summarization | Uncached prompt tokens cut 69%; chat history 55% | Your only cost story; frame it as budget discipline |
| 6 | Partner across leadership tiers | Presenting (Summary) | Executives and stakeholders needed decisions | Present the work | Presented to executives and stakeholders | No metric in cv.md | Yours to fill: one decision an executive made from your work; also a Have Backbone; Disagree and Commit story |
| 7 | Monitor deliverables to quality standards | Open-source review (Aden/Hive) | An 11,000+ star project with outside contributors | Keep quality high | Reviewed community pull requests, set CI/CD best practices | No metric in cv.md | A quality gate you ran for people you did not manage, like vendors |
| 8 | Supply planning and allocation | IEOR training (UC Berkeley) | Graduate study | Learn planning and allocation methods | M.Eng. Industrial Engineering & Operations Research | GPA 4.00 | Yours to fill: one course project on planning, if true |

Stories stay in this block; not added to `interview-prep/story-bank.md`.

**Recommended case study:** "Five AI Connect fiber routes are due next quarter. Two are short of fiber cable and one vendor is late on permits. How do you report status and decide what to do?" Answer with a simple tracker (route, milestone, owner, due date, risk), material need versus on hand plus inbound, escalation to the right leader, and a weekly status note.

**Likely red-flag questions:**
- "You have no telecom or OSP experience." Answer: true; say how you would learn it in the first 30 days (EWO walk-through with engineering, ride along on a site visit, learn the work-order system) and point to fast domain learning in real estate finance (Proptimal) and patents (UC Berkeley Haas, Volvo Cars).
- "Why leave engineering?" Answer: you already did the planning and coordination part as technical lead and enjoyed it most; your degree is in operations research.
- "Have you managed vendors?" Answer: not formally; you have been the vendor, so you know what good status, scope and acceptance look like from that side.

## G) Posting Legitimacy

**Integrity:** clean (`posting-guard.mjs` on the JD file: no hidden blocks, invisible characters, instruction-shaped lines or look-alike words). No text in the posting is aimed at an AI or a reviewer.

**Assessment:** **High Confidence**

| Signal | Finding | Weight |
|---|---|---|
| Posting freshness | Workday startDate 2026-12-10, "Posted 8 Days Ago", "posted": true and "canApply": true on 2026-12-18; `check-liveness.mjs` active via API. Apply-button behavior and redirects: unverified (batch mode). | Positive |
| Description quality | Named program (AI Connect Control Tower), specific must-haves (EWO, OSP, Google Workspace), posted range, hybrid terms and weekly hours. Part of the responsibilities list is generic occupational wording ("Getting Information", "Interacting using computer systems"). | Positive |
| Company hiring signals | Large layoffs at Verizon in 2025 and 2026, but AI Connect is a growth program with several open roles and reported multi-billion dollar contracts. | Neutral |
| Reposting | `data/scan-history.tsv` first saw this URL on 2026-12-16 (one row). Same-team sibling postings seen the same day (Senior Control Tower, Budget and Reporting twice, Contract Administration twice). This looks like a team build-out, not a stale repost. | Positive |
| Role-company fit | A program office for a fiber build fits a telecom carrier's AI Connect business. | Positive |
| Employment classification | not evaluated (batch) | - |
| AI-buzzword vs infrastructure | "AI Connect" is a real network and fiber program with reported customer deals; the role is infrastructure delivery, not AI hype. Not flagged. | Clear |

**Other signals:** 11: the US entry exists; the posting has no citizenship or immigration-status requirement, so nothing fires. 13 (range width): $150,000 - $78,000 = $72,000, more than half the floor ($39,000), so the range is wide; this is a general heuristic on the posting's own numbers, not a legal threshold. The range covers five locations, which explains part of the width. The posting also carries this line: "If you believe this job posting is missing information required by the Virginia wage or salary range transparency law, please report it via vz.tatc@verizon.com." 15 (a): no AI-screening statement in the posting. 12, 15 (b), 19 and 22 (b): Virginia has no row in those tables. 19 (a): the posting does not state vacancy status. 22 (a): no accommodation sentence in the posting (it has an equal opportunity statement only). 16: no fixed-term wording ("Full time"). 17: not evaluated (Ashburn, VA is a listed location, so no relocation). 8, 9, 10, 14, 18, 20, 21: triggers do not hold (no foreign terms, no job-board tag compared, direct employer posting, a range not a fixed amount, found by your own scan, paid role, no fee). Informational, not legal advice.

## Verdict (lead)

**Consider.** Ashburn hybrid, a $78,000 to $150,000 range and a growing AI infrastructure program all fit, but three of the seven must-haves (vendor management, reading Engineering Work Orders and OSP network applications, and supply planning with material and asset allocation) are telecom construction skills that cv.md does not show, and you have no formal program manager title.

## Risk Summary

| Signal | Status |
|--------|--------|
| Posting legitimacy | ✅ High Confidence |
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
| CV match | 2.5/5 | supported | Block B against cv.md: strong on process improvement, systems skills, location and travel; partial on leadership, years, planning and Google Workspace; missing OSP/EWO and vendor management | How hard the recruiter screens on the OSP and vendor lines |
| North Star alignment | 3.5/5 | partial | "Program Manager" is in your target list (rank 3); the program serves AI data centers, close to your data center interest; Ashburn is on your OK list | Whether the seat can sit in Ashburn rather than Basking Ridge |
| Compensation | 3.5/5 | supported | JD range $78,000 - $150,000 plus incentive; market sources for Verizon program managers in Ashburn about $95,000 to $154,000 | Where an offer would land for a first-time program manager |
| Cultural signals | 4/5 | partial | Hybrid three days, 40 hours, large stable employer; layoffs ongoing elsewhere at Verizon | Team size, manager, travel amount |
| Red flags | -0.3 | supported | Missing-years flag (formal program management); clean integrity check; no dealbreaker sentence | - |
| **Global** | **3.3/5** | | | |

**Evidence confidence:** Medium - requirements, pay and the CV match rest on the full JD and cv.md; the Ashburn seat, the offer level and the Google Workspace answer are open.

Verification priorities:
1. Whether this seat can be based in Ashburn, VA.
2. Your honest Google Workspace answer (owner).
3. Whether the recruiter treats OSP/EWO and vendor management as knock-out lines.

**Positioning band:** challenge - the title is in your target family and the level is the lower of two, but the four-year relevant-experience line and three telecom must-haves (OSP/EWO, vendor management, material allocation) sit above what cv.md shows.

## Extracted Keywords

- Program Management
- Project Management
- Vendor Management
- Engineering Work Orders
- OSP
- Network Applications
- Google Workspace
- Supply Planning
- Material Allocation
- Asset Allocation
- Stakeholders
- Milestones
- Deliverables
- Budgets
- Schedules
- Process Improvement
- Quality Standards
- Cross-Functional
- Cost-Benefit
- Proposals

## Keyword Coverage

**ATS coverage: 5%** (1/20 keywords present)

_Scanned: cv.md (base CV, before per-role tailoring)._

**Present (1):** Stakeholders

**Missing (19):** Program Management, Project Management, Vendor Management, Engineering Work Orders, OSP, Network Applications, Google Workspace, Supply Planning, Material Allocation, Asset Allocation, Milestones, Deliverables, Budgets, Schedules, Process Improvement, Quality Standards, Cross-Functional, Cost-Benefit, Proposals

Missing means the keyword was not matched by this check. Your CV may describe the skill in other words.

> Diagnostic only. Add a missing keyword **only** if it reflects real experience: reformulated from your background, never fabricated.

### In your CV, not named in this JD (review, keep the differentiators)

Python, SQL, Bash, C#, R, GenAI, LLMs (GPT, Claude, Llama, Qwen), LangGraph, Multi-Agent Systems, RAG, MCP, Fine-Tuning (QLoRA, Unsloth), Transformers, PyTorch, Scikit-learn, NLP, Claude Code (AI coding agents), FastAPI, Next.js, React, .NET, SQLAlchemy, Alembic, Pytest, Playwright, Cypress, Postman, Tableau, Apache Spark, SparkSQL, ETL Pipelines, Data Modeling, Data Warehousing, Data Quality (Great Expectations), Relational Databases (PostgreSQL, Microsoft SQL Server), Azure Synapse Analytics, BigQuery, MongoDB, Azure, AWS (S3, EC2, Lambda, SageMaker), GCP, Terraform, Kubernetes, Helm, Docker, Linux, GitHub Actions, English (fluent), Mandarin (fluent)

Informational only. These terms do not change coverage. Keep relevant strengths even when the JD does not name them.

**Tailored CV:** 5% (1/20) in `output/031-verizon-control-tower-cv-yong-nan-chang-2026-12-18.html`, 2 pages. No keyword was added: every missing term is either a real gap (vendor management, Engineering Work Orders, OSP, network applications, Google Workspace, supply planning, material and asset allocation, budgets, cost-benefit, proposals, program or project management as a title) or a wording cv.md does not use (milestones, deliverables, schedules, process improvement, quality standards, cross-functional), and `verify-cv-facts.mjs` flags unsourced phrases such as "process automation". The tailoring works through the summary, competencies and bullet order instead. Very low coverage is a real signal: an ATS keyword filter on this requisition would likely rank this CV low.

---

## Job Description (archived verbatim)

Program Manager, AI Connect Control Tower

Location: Basking Ridge, New Jersey | Ashburn, Virginia | Irving, Texas | Temple Terrace, Florida | Walnut Creek, California
Job type: Full time
Posted: Posted 8 Days Ago
Req ID: R-1104797

When you join Verizon
You want more out of a career. A place to share your ideas freely — even if they’re daring or different. Where the true you can learn, grow, and thrive. At Verizon, we power and empower how people live, work and play by connecting them to what brings them joy. We do what we love — driving innovation, creativity, and impact in the world. Our V Team is a community of people who anticipate, lead, and believe that listening is where learning begins. In crisis and in celebration, we come together — lifting our communities and building trust in how we show up, everywhere & always. Want in? Join the #VTeamLife.

What you’ll be doing...
As the Program Manager, AI Connect Control Tower you will work with project teams and stakeholders to plan, execute, monitor, and control the project. Advise, plan, and guide internal and external clients to manage projects, devise and implement solutions related to process or quality improvement. Identify and correct inefficiencies in workflow and processes . Perform project management duties involving cross functional teams focused on delivery of specific outcomes. Selects methods and techniques for obtaining solutions. Oversees plans, budgets and directs schedules.

Key responsibilities include, but are not limited to:

- Be BOLD S tandard: Act with agility to solve real customer problems, practice thoughtful candor, and take ownership of delivering impactful, ethical outcomes over mere activity.
- Assess current or future customer needs and priorities by communicating directly with internal/external customers, conducting surveys, or other methods.
- Confer with project team members to identify and resolve problems.
- Coordinating the work and activities of others – Getting members of a group to work together to accomplish tasks.
- Develop proposals that include documentation for estimates and ensure the project meets its goals.
- Develops specific goals and plans to prioritize, organize, and accomplish work.
- Getting Information – Observing, receiving, and otherwise obtaining information from all relevant sources.
- Interacting using computer systems (including hardware and software) to program, write software, set up functions, enter data, or process information.
- Lead the implementation of the AI Connect project, ensuring that the identified components of the project are accounted for including stakeholders, resources, budgets, and timelines.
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
- Experience reading Engineering Work Orders and OSP network applications.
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
role: "Program Manager, AI Connect Control Tower"
job_facts_cache: null
score: 3.3
legitimacy_tier: "High Confidence"
archetype: "Planning, Supply Chain, Procurement and Program (rank 3)"
final_decision: "Consider"
hard_stops: []
soft_gaps:
  - "No experience reading Engineering Work Orders or OSP network applications (stated must-have)"
  - "No vendor or supplier management in cv.md (stated must-have)"
  - "Supply planning, material and asset allocation only through the IEOR degree, not a job"
  - "No formal program manager title; four years of relevant experience is arguable (missing-years flag)"
  - "Google Workspace not named in cv.md; owner to confirm"
  - "No budget ownership or milestone tracking across leadership tiers shown"
  - "Range bottom $78,000 is below the $80,000 floor; an offer could land under $90,000"
top_strengths:
  - "Led a 4-engineer team as technical lead and product owner: turned requirements into specs, assigned work, reviewed code"
  - "Process improvement: customer support processing time cut 90%; validation time cut 50%"
  - "M.Eng. Industrial Engineering & Operations Research (UC Berkeley, GPA 4.00) for planning and allocation"
  - "Presents to executives and stakeholders"
  - "Ashburn, VA hybrid is on the OK list; AI and cloud infrastructure background matches the AI Connect customer"
risk_level: "Medium"
confidence: "Medium"
score_evidence:
  cv_match: "supported"
  north_star: "partial"
  compensation: "supported"
  culture: "partial"
  red_flags: "supported"
confidence_gaps:
  - "Whether this seat can be based in Ashburn, VA"
  - "Owner's honest Google Workspace answer"
  - "Whether OSP/EWO and vendor management are knock-out lines at the recruiter screen"
positioning_band: "challenge"
positioning_band_reason: "The title is in the target family and is the lower of two Control Tower levels, but the four-year relevant-experience line and three telecom must-haves (OSP/EWO, vendor management, material allocation) sit above what cv.md shows."
positioning_band_evidence:
  role_family: "supported"
  seniority: "supported"
  required_experience: "partial"
  scope: "partial"
evidence_freshness: "not_evaluated"
next_action: "Owner decides whether to apply despite the OSP/EWO and vendor gaps; if yes, confirm the Google Workspace answer, sign in to Verizon's Workday and apply choosing Ashburn, VA, ideally together with report 032 (Budget and Reporting)."
work_auth: "not_needed"
discard_reasons:
  - "No telecom OSP, Engineering Work Order or vendor management experience"
via: null
company_confidential: false
advertised_comp: "$78,000.00 - $150,000.00"
reports_to: null
posting_location: "Basking Ridge, New Jersey | Ashburn, Virginia | Irving, Texas | Temple Terrace, Florida | Walnut Creek, California"
requirement_importance:
  - requirement: "Experience reading Engineering Work Orders and OSP network applications"
    jd_signal: "Experience reading Engineering Work Orders and OSP network applications."
    evidence: "stated"
    importance: "critical"
    match: "missing"
  - requirement: "Vendor management and supplier relationships"
    jd_signal: "Vendor Management experience."
    evidence: "stated"
    importance: "critical"
    match: "missing"
  - requirement: "Supply planning, material and asset allocation"
    jd_signal: "Experience with Supply Planning, Material & Asset Allocation"
    evidence: "stated"
    importance: "critical"
    match: "partial"
  - requirement: "Four or more years of relevant experience; bachelor's or four years of work"
    jd_signal: "Four or more years of relevant experience required, demonstrated through work experience and/or military experience."
    evidence: "stated"
    importance: "critical"
    match: "partial"
  - requirement: "Full Google Workspace suite"
    jd_signal: "Experience with the full Google Workspace application suite."
    evidence: "stated"
    importance: "critical"
    match: "partial"
  - requirement: "Lead the AI Connect implementation: stakeholders, resources, budgets, timelines"
    jd_signal: "Key responsibility 9; summary paragraph (Oversees plans, budgets and directs schedules)"
    evidence: "structural"
    importance: "critical"
    match: "partial"
  - requirement: "Partnering across all leadership tiers to meet key milestones"
    jd_signal: "Proven capability partnering across all leadership tiers to meet key milestones."
    evidence: "stated"
    importance: "critical"
    match: "partial"
  - requirement: "Hybrid, at least three office days a week at a listed location"
    jd_signal: "In this hybrid role, you'll have a defined work location that includes working from home and a minimum of three days per week in the office, which will be set by your manager."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Willingness to travel on occasion"
    jd_signal: "Willingness to travel on occasion."
    evidence: "stated"
    importance: "critical"
    match: "strong"
  - requirement: "Monitor and track milestones and deliverables to quality standards"
    jd_signal: "Key responsibilities 11 and 12"
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Process and quality improvement; correct workflow inefficiencies"
    jd_signal: "Summary paragraph of What you will be doing"
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "Use computer systems to program, write software and enter data"
    jd_signal: "Key responsibility 8"
    evidence: "structural"
    importance: "meaningful"
    match: "strong"
risk_summary:
  legitimacy: "high_confidence"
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

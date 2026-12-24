# Construction, electrical contracting and engineering employers: industry knowledge for interviews (as of 2026-12-23)

For: project controls engineer, scheduler, procurement agent, capital projects and BI developer interviews at Holder Construction, M.C. Dean, Woolpert and Hilton (owner's side only). The job seeker is an AI and data engineer with about 4 years of Python, SQL, data pipelines and ML and LLM apps, and no construction experience.

How to read the tags:
- **More important**: touches two or more of these employers, or is the core of one employer's posting, and the postings name it.
- **Less important**: know it in two sentences. It touches one employer, or no posting names it but an interviewer at a builder could raise it.
- **Can skip**: background only. No posting names it, and it would rarely change an answer.
- (Review 2026-12-23: the owner's rule allows Can skip only when a source shows the round does not test the item; "no posting names it" is not that evidence, so the guide now tags these items Less important.)

How to read the citations: [P1] to [P11] are the saved postings and site files (listed in section 9). [S1] to [S110] are web pages, listed in section 9 with title, URL, publication date and the date opened. "(inference)" marks a conclusion drawn from cited facts, not a fact found in a source.

Research limits in this run (read before reusing any figure):
- Web search stopped working early in this run: the shared limit of 200 searches per turn was used up. After that, every fact below came from a page opened directly by its address on 2026-12-23. Some pages are Wikipedia; they are marked as secondary.
- Two of the four research helpers stopped early on a usage limit (the ones on safety and electrical codes, and on federal rules and tariffs). Those topics were then checked directly, but less deeply. What could not be confirmed is listed in section 11. Nothing there was filled in from memory.
- Sites that refused automated reading or showed only a title: pmi.org, iso.org, nfpa.org, dcma.mil, sae.org, the eCFR, the FHWA Buy America page, and ENR's full rankings (paywall).
- The fetch tool summarizes long pages with a smaller model. Check the exact wording of a figure in its source before putting it on the site.

---

## 1. Employers in this group

| Employer | What it does and how it makes money (verified) | The roles, and what the posting says the job is |
|---|---|---|
| **Holder Construction** | Atlanta general contractor, founded 1960; Forbes calls it a national full service general contractor [S3]. It is paid by building owners under construction contracts and calls itself the nation's leading data center builder, with more than 610 data and telecom projects worth $76B [S1]. More than 90% of its work comes from repeat clients; it has 8 offices and projects in 30+ states [S2]. Forbes estimates its revenue at $10.2B on the 2026 list (up from $5B on the 2024 list) with about 2,000 employees; it appears on Forbes' private-company lists, but its ownership structure was not confirmed [S3]. Northern Virginia office: Herndon [S4]. | **Project Controls Engineer** (Manassas, project office CloudHQ MCC7; applied 2026-12-17). Review potential changes from subcontractors, keep MEP manifest billing accurate, learn subcontractor cash flow and owner billing, follow owner rules for submitting information [P8]. This is cost and change work, not scheduling. Holder's **Construction Scheduler** posting (Herndon) shows what its schedulers do: P6, CPM, 2,500+ activity schedules, resource loading for earned value, time impact analysis, .xer files, 6-week look-aheads and schedule narratives [P9]. |
| **M.C. Dean** | Tysons, Virginia design-build and systems integration firm, run by the founder's grandson, Bill Dean, who became president and CEO in 1997 and is still quoted as CEO in October 2026 [S15][S10]. It designs, builds, operates and maintains power, security, telecom, life safety, controls and IT systems for data centers, federal agencies, hospitals, plants and transit, and is paid through project and service contracts and federal contract vehicles, such as NASA SEWP VI from Nov 1, 2026 [S12][S13]. It has started selling factory-built power modules on their own; the first such sale went to data center operator QTS [S11]. Virginia's governor puts it at more than 9,000 employees, the figure the company's releases also use [S10]. Wikipedia calls it family-owned and puts revenue near $3B in 2026, both without a citation [S15]. | Five approved, not yet submitted (the iCIMS site was down [S14]). **Scheduler** (Ashburn; Manassas, same text): master and short-term schedules, resource and cost loading, schedule fragments, P6, maintenance scheduling in a CMMS [P1][P2]. **Project Scheduler 2** (Tysons): CPM logic, critical path and float, schedule quality metrics, EVM, look-aheads, recovery schedules, vendor lead times, P6 and Smartsheet [P5]. **Project Controls Engineer 2** (Aldie): WBS, logic with no lags longer than the predecessor, quantity take-offs, change orders, procurement tracking, Critical Chain Methodology, EVM [P4]. **Procurement Agent 2** (Tysons): RFPs, scope leveling of quotes, vendor matrix, negotiation, procurement plans, pricing trends, lead times, alternative products, contract compliance [P3]. |
| **Woolpert** | Dayton, Ohio architecture, engineering and geospatial firm, founded 1911 [S16]. It earns fees for design, survey and mapping work, much of it under multi-year federal task-order contracts (for example a NOAA hydrographic survey contract with a shared $450M ceiling, Jan 14, 2025, and a $250M NOAA shoreline mapping contract, June 19, 2025), plus state, airport, utility and data center clients [S20][S21][S26]. Revenue was more than $750M in 2025, and it ranks No. 36 on ENR's 2026 Top 500 Design Firms [S18]. It reports a relationship with the investment firm BDT & MSD Partners and an employee shareholder program [S19]. | **Business Intelligence Developer** (remote). Power BI semantic models, DAX, Power Query, star schemas, row-level security, administering the Power BI service, SQL on Snowflake, and financial reporting with Finance (general ledger, budgeting, forecasting, project profitability). Preferred: Microsoft Fabric, Azure, CI/CD, and geospatial or project-based financial data [P6]. |
| **Hilton** | McLean, Virginia hotel company that earns mostly fees. In 2025, of $12,039M in revenue, $7,085M was cost reimbursed by hotel owners. Of the other $4,954M, franchise and licensing fees were $2,780M, management fees $689M, owned and leased hotels $1,233M and other $252M. The management and franchise segment made about 95% of segment adjusted EBITDA, and only 46 of its 9,158 properties are in the ownership segment [S28]. It spent $101M on property and equipment in 2025 [S29]. | **Associate, Global Capital Projects** (McLean, on site), on the Corporate Real Estate and Capital Investments team. Office renovations, expansions and relocations: budget tracking and forecasts, invoices and purchase orders, business cases and capital approval papers, vendor onboarding and bidding with Hilton Supply Management, occupancy and utilization analysis, project dashboards [P7]. This is the owner's side of corporate office projects, not hotel construction. |

Two small facts for the M.C. Dean interviews: two of its five postings say "over 7,000 employees" and three say "over 9,000" [P1] to [P5]; the company's own releases use more than 9,000 [S10].

---

## 2. How the business makes money, its main metrics, and how data, AI and BI work there

### Takeaway
A builder earns a fee or margin on work it mostly buys from trade subcontractors and suppliers, so profit depends on controlling changes, billing accurately and keeping the schedule. Listed engineering and construction firms average a net margin of about 6%, against about 10% for the whole US market [S107]. For these jobs the one tool that matters is Primavera P6, named in 5 of the 9 postings; Power BI matters only for Woolpert.

### 2.0 What the nine postings name (counted 2026-12-23)
Postings counted: M.C. Dean 5 [P1] to [P5], Woolpert 1 [P6], Hilton 1 [P7], Holder 2 [P8][P9]. The two M.C. Dean Scheduler postings are word for word the same, so there are 8 distinct texts. Company boilerplate ("life safety", "mission-critical facilities") was not counted.

| Term | Postings (of 9) | Which |
|---|---|---|
| Primavera P6 | 5 | M.C. Dean Schedulers (2), Project Scheduler 2, Project Controls Engineer 2; Holder Scheduler |
| Baseline (schedule or budget) | 5 | same five |
| Subcontractors | 5 | M.C. Dean Procurement, PCE 2, PS 2; Holder PCE, Holder Scheduler |
| Procurement or lead times | 4 | M.C. Dean Procurement, PCE 2, PS 2; Hilton |
| Bids, quotes or RFPs | 4 | M.C. Dean Procurement, PCE 2, PS 2; Hilton |
| Look-ahead or short-term schedules | 4 | M.C. Dean Schedulers (2), PS 2; Holder Scheduler |
| Resource or cost loading | 4 | M.C. Dean Schedulers (2), PS 2; Holder Scheduler |
| Time impact analysis or schedule fragments | 4 | M.C. Dean Schedulers (2), PS 2; Holder Scheduler |
| M.C. Dean in-house tools (PM Online, AS400 CMMS, eCMS) | 4 | M.C. Dean scheduling and controls postings |
| Earned value management (EVM) | 3 | M.C. Dean PCE 2, PS 2; Holder Scheduler |
| Work breakdown structure (WBS) | 3 | M.C. Dean PCE 2, PS 2; Holder Scheduler |
| Change orders or potential changes | 3 | M.C. Dean PCE 2, PS 2; Holder PCE |
| Schedule narratives | 3 | M.C. Dean PCE 2, PS 2; Holder Scheduler |
| Excel | 3 | M.C. Dean Procurement; Woolpert; Holder Scheduler |
| Critical path or CPM | 2 | M.C. Dean PS 2; Holder Scheduler |
| Recovery schedules; quantity take-offs | 2 each | M.C. Dean PCE 2, PS 2 |
| Certifications, in general terms | 3 | M.C. Dean PS 2 (scheduling or project management); Hilton (project or facilities management); Woolpert (Microsoft Power BI or Azure) |
| Power BI, DAX, Snowflake, star schema, row-level security | 1 | Woolpert |
| Critical Chain; Smartsheet; .xer; MEP | 1 each | M.C. Dean PCE 2; M.C. Dean PS 2; Holder Scheduler; Holder PCE |
| Microsoft Project, Procore, Autodesk, BIM, OSHA or safety rates, FAR, Davis-Bacon, PMI, PMP or AACE by name | 0 | none |

Interview evidence is thin. The earlier evaluation of the Holder posting found candidate reports for Holder engineer roles describing a phone screen, then in-person interviews with several people and conversational fit questions such as "Why Holder?" and "Why construction?", with no coding rounds; no report for a project controls seat was found [P10]. No interview reports for the M.C. Dean, Woolpert or Hilton roles were found in this run.

### 2.1 Delivery methods and contract types

| Method or contract | How the builder is paid, and who carries a cost overrun | Where you will see it | Tag |
|---|---|---|---|
| **Lump sum** (fixed price, stipulated sum) | One price for a defined scope; the builder carries the overrun. In the federal overhaul text, firm fixed price is generally required for construction, and lump-sum pricing is preferred over unit pricing in the cases it lists [S89]. | Federal work at M.C. Dean; bid packages to subcontractors everywhere | **More important**: the default way scope is bought; touches all four employers. |
| **Guaranteed maximum price (GMP)** | The builder is paid its actual costs plus a fixed fee, up to a cap. Costs above the cap are the builder's unless a change order raises the cap; in the general description, savings below it go back to the client [S104]. A contract can write in a different split, so read the clause (inference). | Large private owners, including data center owners (inference) | **More important**: no posting names it, but it frames every change order and owner bill at Holder and M.C. Dean. |
| **Construction manager at risk (CMAR)** | The construction manager advises during design, then commits to a price, often a GMP, and holds the trade subcontracts. This is the common industry definition; the only page opened lists CM at risk as a delivery method without defining it [S105]. (Review 2026-12-23: Code of Virginia section 2.2-4382 says local public bodies must sign the contract by the end of schematic design, and outside infrastructure the manager may do at most 10% of the work itself; https://law.lis.virginia.gov/vacode/title2.2/chapter43.1/section2.2-4382/.) | Large private and public owners; no source opened says which methods Holder uses most | **Less important**: know the two-sentence version. |
| **Design-build** | One contract covers design and construction, instead of separate contracts as in design-bid-build [S106]. The Design-Build Institute of America cites an FMI forecast that design-build will be over 47% of US construction spending by 2028 [S106]. The federal overhaul text keeps two-phase design-build: a written decision to use it, at least three expected offers, separate technical and price proposals in phase two, and a limit of five offerors unless the contracting officer decides otherwise in writing [S89]. | M.C. Dean's whole model; Woolpert as designer | **More important**: it is how M.C. Dean sells its work. |
| **Cost plus fee; time and materials (T&M)** | The owner pays costs (or hourly rates plus materials) and a fee, so the owner carries the overrun. The site already covers T&M controls [P11]. | Small, unclear scopes; service work | **Less important**. |
| **Unit price** | Paid per measured unit at agreed rates (common industry definition, not opened this run). | Civil and repetitive work | **Can skip** for these roles. |

**Fee and margin.** NYU Stern's January 2026 data for 48 listed US engineering and construction firms: gross margin 15.46%, pre-tax operating margin 6.49%, net margin 5.94%, EBITDA over sales 7.96%. The whole market's net margin is 9.74% [S107]. Holder and M.C. Dean are private and publish no margins. **More important**: thin margins are why change orders, billing accuracy and late deliveries matter so much (inference). No source opened in this run gave a typical GMP fee percentage.

**Change orders.** A change goes from an event, to a priced potential change order (PCO), to a change order request, to a signed change order; only then is the extra work billed. The site already teaches this flow, including Procore's "change event" record [P11]. **More important**: it is the first duty in the Holder PCE posting [P8], and two M.C. Dean postings ask for change order impacts on the schedule [P4][P5].

**Retainage** means part of each payment held back until the work is finished. On Virginia public construction contracts, at most 5% may be held, so at least 95% of the earned amount is paid when due, and the same rule applies to subcontracts [S86]. Private contracts set their own rate (no source opened). **Less important**: Holder's PCE learns owner billing [P8]; the site covers the basics [P11].

**Backlog** is signed work not yet done, counted in months of revenue. ABC's Construction Backlog Indicator was 8.6 months in November 2026, up 0.5 months from October and from a year earlier. Firms with data center work (14% of ABC members) had 11.2 months, against 8.1 months for the rest, and nearly 15% of contractors expected to cut staff within six months, the most since October 2021 [S58]. **Less important**: a talking point about the market, not a job task.

### 2.2 Main metrics

Formulas for earned value and float are old facts that have not changed; the sources for them are older or general [S100], and the site already has a worked example [P11].

| Metric | Formula, in plain words | Typical number or rule, with source | Tag |
|---|---|---|---|
| **Planned value (PV), earned value (EV), actual cost (AC), budget at completion (BAC)** | PV: budget for the work scheduled by the status date. EV: budget for the work actually done. AC: what that work cost. BAC: the total budget [P11]. | A CPI or SPI of 1.0 is on plan; below 1.0 is unfavorable [S100][P11]. | **More important**: 3 postings name EVM and 4 ask for the resource or cost loading that feeds it. |
| **Cost variance and schedule variance** | CV = EV - AC. SV = EV - PV. Negative means over budget or behind plan [S100][P11]. | | **More important** |
| **CPI and SPI** | CPI = EV / AC. SPI = EV / PV [S100]. | SPI drifts back to 1.0 at the end of any project, even a late one; the site already covers this [P11]. | **More important** |
| **EAC, ETC, VAC** | EAC = BAC / CPI if today's cost efficiency continues, the same as AC + (BAC - EV) / CPI. ETC = EAC - AC. VAC = BAC - EAC [S100][P11]. | | **More important** |
| **TCPI** | (BAC - EV) / (BAC - AC): the cost efficiency the rest of the work needs to finish on budget [S100]. | Far above the current CPI means the budget is not realistic (inference). | **Less important** |
| **Percent complete methods** | 0/100 or 50/50 for short tasks, weighted milestones, estimated percent complete, and physical units such as feet of cable pulled [P11]. | Units are the most objective on repetitive electrical work [P11]. | **More important**: it is how field progress becomes earned value. |
| **Total float and free float** | Total float = late start - early start: how long an activity can slip before the project finish moves. Free float = the next activity's early start - this activity's early finish: how long before the next activity moves [P11]. | The DCMA checks flag total float above 44 working days and any negative float [S99]. | **More important**: named in M.C. Dean PS 2 and implied in every scheduler posting. |
| **Critical path** | The longest chain of linked activities, with the least float. AACE's practice on finding it is 49R-06 (Mar 5, 2010) [S96]. | Scheduling software marks zero or negative float as critical; GAO prefers the longest path, because with date constraints those activities can outnumber the ones that drive the finish (GAO-16-89G, Best Practice 6; corrected 2026-12-23) [P11]. | **More important** |
| **DCMA 14-point assessment** | 14 checks on how a schedule is built [S99]. | Missing logic at most 5%; no leads; lags on at most 5% of links; finish-to-start links at least 90%; hard constraints on at most 5% of open tasks; high float above 44 working days and negative float flagged; durations above 44 days on at most 5%; no invalid dates; plus resources, missed tasks, a critical path test, CPLI and BEI [S99]. The 0.95 lines for CPLI and BEI come from other tools, as the site says [P11]. | **More important**: M.C. Dean PS 2 asks for "schedule quality metrics" and PCE 2 for logic without long lags [P4][P5]. |
| **Critical chain** | Plans around resources as well as logic, strips the safety time out of each task estimate, pools it into project and feeding buffers, and tracks buffer use instead of earned value. Introduced by Eliyahu Goldratt in 1997 [S101]. | | **Less important**: only M.C. Dean PCE 2 names it [P4], but be ready to say how it differs from CPM. |
| **Look-ahead schedules and the Last Planner System** | A near-term slice of the master schedule, broken into crew-level work. In the Lean Construction Institute's Last Planner System the team works through what should, can and will be done, removes constraints ahead of time (make-ready), makes weekly work plans, and learns each week [S102]. | Percent plan complete (PPC) is the share of weekly tasks finished as promised; LCI says traditional projects finish only 54% of the work planned for a week [S102]. Holder lists 6-week look-ahead reports among its mid-month and month-end deliverables [P9]. | **More important**: 4 postings. |
| **Cost codes and WBS** | The WBS splits the scope into deliverables; cost codes tag each budget and cost line. US building specifications follow CSI MasterFormat: 50 divisions since November 2004 (16 before), latest edition 2020; Division 26 is Electrical, 27 Communications, 28 Electronic Safety and Security, 23 HVAC [S103]. | Holder's schedules run to 2,500+ activities [P9]. | WBS **More important** (3 postings); MasterFormat **Less important**. |
| **Cash flow and S-curves** | Spread remaining cost and billing over the schedule; the cumulative curve is the S-curve. Billing follows the schedule of values on monthly pay applications (AIA G702 and G703) [P11]. | | **Less important**: Holder PCE only; the site covers it. |
| **Procurement lead time** | Latest order date = need date - commissioning - installation - lead time [P11]. | Switchgear 52 to 70 weeks, transformers 70 to 100, generators 40 to 52 (CRE Finance Council, February 2026, which cites no source for them) [S49]. More in section 4.4. | **More important**: 4 postings. |
| **Submittals and RFIs** | A submittal (shop drawing, product data) shows how the contractor will meet the specification; an RFI asks the designer to clear up the documents. The site covers who is responsible for an undisclosed deviation [P11]. | Procore now sells AI agents that draft RFIs and check submittals against specifications [S108]. | **Less important**: M.C. Dean PCE 2 asks you to find unclear items in contract documents [P4]. |
| **Total recordable incident rate (TRIR) and DART rate** | Cases x 200,000 / hours worked; 200,000 is 100 full-time workers for a year (40 hours x 50 weeks). DART uses only cases with days away, restricted work or job transfer. BLS example: 7 cases in 400,000 hours = 3.5 [S80]. | 2024, per 100 full-time workers: construction 2.2 recordable and 1.3 DART; specialty trades 2.3 and 1.4; electrical contractors 1.8 and 1.1; all private industry 2.3 and 1.4 [S79]. | **Less important**: no posting names it, but builders lead with safety (inference). |
| **Experience modification rate (EMR)** | A workers' compensation premium multiplier from about three years of the employer's losses, not counting the latest year; 1.0 is what was expected for that kind of employer, below 1.0 is better and lowers premiums. NCCI calculates it in most states [S81]. | | **Less important** |

### 2.3 How data, AI and BI work at these firms

- **More important. Schedules live in Primavera P6.** Five of nine postings name it [P1][P2][P4][P5][P9]. Holder's scheduler builds layouts, resource-loads baselines to track earned value, exchanges .xer files (P6's export format) and uses Excel on large data sets [P9]. M.C. Dean adds Smartsheet (preferred) and in-house systems: PM Online, an AS400 CMMS (maintenance management) and eCMS [P1][P5]. Why: P6 is the only tool named by both builders.
- **More important for Woolpert and Hilton. BI is Power BI on a warehouse.** Woolpert wants semantic models, DAX, row-level security, deployment pipelines, Snowflake and reporting on project profitability, budgets and forecasts; Fabric and Azure are preferred [P6]. Hilton wants project dashboards, occupancy and utilization analysis and executive presentations [P7]. The site's BI interview guide already covers Woolpert's Power BI skills [P11]; this file adds only the business side.
- **Less important. Construction platforms now ship AI agents.** Procore's AI page lists agents for searching specifications and drawings, reviewing submittals, drafting RFIs, writing daily logs and reviewing contracts, with 150+ built-in actions that create or update records such as RFIs and change events [S108]. Autodesk has renamed Autodesk Construction Cloud to Autodesk Forma (Forma Build, Data Management, Takeoff, Estimate); the rename date was not found [S109]. Why: none of the nine postings names Procore or Autodesk.
- **Less important. AI schedule analysis exists as a product category.** nPlan says it trains on more than 780,000 past project schedules and gives a probability range for each activity and milestone; its accuracy claims are its own marketing [S110]. Why: no posting asks for it, but it is a fair bridge from an ML background (inference).
- **Can skip. BIM and ISO 19650.** No posting names BIM; see section 3.12.
- **Where a data engineer adds value (inference).** Automatic DCMA checks on every .xer update; a change-order log that rolls into cost and schedule dashboards; lead times tracked against need dates; Power BI on project financials. These are fair answers to "how would you use your background here?", not claims about current tools at these firms.

---

## 3. Rules and standards, with status in December 2026

### 3.1 More important (for scheduler seats): delay analysis under AACE practices
- **What it is:** AACE International publishes recommended practices (RPs), which are guidelines, not law. 52R-06 covers prospective time impact analysis (May 4, 2017); 29R-03 covers forensic schedule analysis, meaning delay analysis after the fact (Apr 25, 2011); a new 141R-25 covers forensic analysis on a project with several prime contractors (Oct 13, 2026) [S96]. The site already explains time impact analysis with a fragnet [P11].
- **Who it applies to:** owners, contractors and claims consultants who choose to follow it.
- **What it means for you:** a scheduler prices delays and changes with a TIA; Holder's scheduler writes TIA reports, and M.C. Dean's schedulers work schedule fragments and pending changes [P1][P5][P9].
- **Status in December 2026:** these are the current versions on AACE's list [S96].
- **Why the tag:** 4 of 9 postings name TIA or fragments.

### 3.2 Less important: AACE estimate and schedule classes
- **What it is:** a 5-class system for estimates. Class 5 is a screening estimate at 0% to 2% of project definition; Class 4 at 1% to 15%; Class 3 (budget or control) at 10% to 40%; Class 2 at 30% to 70%; Class 1 (check estimate or bid) at 50% to 100% [S97]. The generic RP 17R-97 was revised Feb 17, 2025; the versions for process plants (18R-97) and for building and general construction (56R-08) are dated Aug 7, 2020. Schedules have a parallel classification, 27R-03 (Nov 12, 2010). The terminology list 10S-90 was revised June 11, 2026 [S96]. (Review 2026-12-23: AACE's own 18R-97 table, revision of Nov 29, 2011, puts Class 2 at 30% to 75% and Class 1 at 65% to 100%; the 30% to 70% and 50% to 100% are Wikipedia's. The Feb 17, 2025 change to 17R-97 is an editorial revision of the Aug 7, 2020 edition. https://canadabuys.canada.ca/documents/pub/att/2021/10/28/2305b22cf3ce2931a9ca532a8274cba4/appendix_e_-_annex_7.2_-_classification_system_cost_estimate_matrix.pdf)
- **Who it applies to:** voluntary; used by owners and estimators.
- **What it means for you:** on the owner's side (Hilton) and in project controls, "a Class 3 estimate" tells you how much the number can still move. The accuracy ranges of each class were not opened in this run, so do not quote them.
- **Status in December 2026:** current as listed above [S96].
- **Why the tag:** no posting names AACE.

### 3.3 Less important: PMI and the PMBOK Guide, 8th edition
- **What it is:** PMI's guide to project management. The 8th edition came out in 2025; Wikipedia cites a ProjectManagement.com launch article dated Nov 13, 2025. It has six principles and seven performance domains, puts value delivery first, and adds glossary terms such as critical path drag. The 7th edition (2021) had 12 principles [S95].
- **Who it applies to:** voluntary; PMI's own site refused the fetch, so details came from Wikipedia.
- **What it means for you:** say "8th edition" if asked which PMBOK is current. Two postings ask for a project management or facilities certification in general terms [P5][P7].
- **Status in December 2026:** the 8th edition is the current one [S95].
- **Why the tag:** no posting names PMI or PMBOK.

### 3.4 Less important: ANSI/EIA-748 and the DoD earned value rules
- **What it is:** the US standard of guidelines that an earned value management system must meet.
- **Who it applies to:** under DFARS 234.201, Defense cost or incentive contracts and subcontracts of $20 million or more must have a system that complies with EIA-748, and at $50 million or more the system must have been found compliant by the responsible federal agency. Below $20 million it is optional, and using it on firm-fixed-price contracts is discouraged and needs a waiver. The DFARS page shows a change effective May 7, 2026, without saying what changed [S92].
- **What it means for you:** private data center jobs use the same metrics without the formal system (M.C. Dean and Holder postings ask for EVM metrics, not EIA-748) [P4][P5][P9].
- **Status in December 2026:** the current revision letter of EIA-748 was not confirmed (SAE's page did not load).
- **Why the tag:** the metrics are More important; the standard matters only on federal cost-type work.

### 3.5 More important: the DCMA 14-point schedule assessment
- **What it is:** a Defense Contract Management Agency set of 14 checks on schedule construction, used by tools such as Deltek Acumen and SmartPM on private jobs too [S99][P11]. Thresholds are in the table in section 2.2.
- **Who it applies to:** guidance, not a standard; GAO calls its thresholds a starting point for analysis (cited on the site) [P11].
- **What it means for you:** a scheduler is expected to know why each check exists, for example that a lag hides work and a hard constraint overrides logic.
- **Status in December 2026:** the site says DCMA's 2012 guidelines are the latest [P11]; dcma.mil refused the fetch, so whether DCMA's newer compliance metrics replace them was not checked.
- **Why the tag:** two M.C. Dean postings point at schedule quality checks [P4][P5].

### 3.6 Less important: OSHA's proposed heat rule
- **What it is:** a proposed federal standard, "Heat Injury and Illness Prevention in Outdoor and Indoor Work Settings", published Aug 30, 2024 (89 FR 70698) [S73].
- **Who it applies to:** if finalized, employers whose workers face heat on the job, which includes construction.
- **What it means for you:** for planners, rules on rest and shade in hot weather could cut daily output on outdoor work in summer (inference).
- **Status in December 2026:** still a proposal. Comments closed Jan 14, 2025; the public hearing ran June 16 to July 2, 2025; post-hearing comments closed Oct 30, 2025 [S72]. The regulatory agenda labeled 2026 keeps it at the proposed rule stage and plans a supplemental proposal for December 2026 and a final action for October 2027 [S74]. OSHA's rulemaking page showed no step after Oct 30, 2025 when opened on Dec 23, 2026 [S72]. OSHA's heat emphasis program dates from Apr 8, 2022, and its directive page is now marked as an archive document [S75].
- **Why the tag:** no posting names it, and it touches field crews more than office roles.

### 3.7 Less important: OSHA recordkeeping and safety metrics
- **What it is:** employers record injuries on the OSHA 300 log and 300A summary, which feed the rates in section 2.2 [S80].
- **Status in December 2026:** BLS released 2025 data on Nov 18, 2026: the private industry recordable rate was 2.3, and construction cases fell (its 2025 rate was not opened) [S78]. The rule that construction PPE must fit each worker took effect Jan 13, 2025 [S77]. OSHA's penalty page lists $16,550 per serious violation and $165,514 per willful or repeated violation for penalties assessed after Jan 15, 2026 [S76] (**Can skip** for these roles). Other 2025 or 2026 recordkeeping changes were not checked.
- **Why the tag:** no posting names safety rates.

### 3.8 Less important: NFPA 70E and the National Electrical Code
- **What it is:** NFPA 70E is the workplace electrical safety standard: shock protection boundaries, arc flash incident energy (in calories per square centimeter), lockout and tagout, and protective equipment [S82]. The National Electrical Code (NFPA 70) is the installation code; it is revised every three years and the 2026 edition is the newest [S83].
- **Who it applies to:** electrical contractors such as M.C. Dean (the NEC wherever a state or city adopts it); 70E for any employer whose workers go near energized parts.
- **What it means for you:** office roles do not apply the code, but should know which edition the site uses. Virginia enforces the 2021 Uniform Statewide Building Code, in effect since Jan 18, 2024, which uses the 2020 NEC; the state's code page names no newer edition [S84].
- **Status in December 2026:** 2026 NEC is the newest edition, but Virginia is still on the 2020 NEC [S83][S84]. The status of a 2027 edition of 70E was not confirmed (NFPA pages did not load).
- **Why the tag:** touches M.C. Dean only.

### 3.9 Less important: Davis-Bacon prevailing wages
- **What it is:** contractors and subcontractors on federally funded or assisted construction contracts over $2,000 must pay at least the local prevailing wages and fringe benefits that the Department of Labor sets; prime contracts over $100,000 also need time and a half after 40 hours [S93].
- **Who it applies to:** federal and federally assisted jobs (M.C. Dean's federal work), not private data centers unless federal money is involved (inference from the coverage rule).
- **What it means for you:** labor rates in estimates and change orders on federal jobs; subcontract flow-down clauses for procurement (inference).
- **Status in December 2026:** the 2023 rule (published Aug 23, 2023, effective Oct 23, 2023) is in force, except three parts a Texas federal court blocked nationwide on June 24, 2024: material suppliers, truck drivers' on-site time, and coverage "by operation of law". The DOL page shows no 2025 or 2026 change [S93]. (Review 2026-12-23: the same court vacated those three parts nationwide on June 24, 2026, as AGC and ACHR News report; the DOL page is out of date. https://www.agc.org/news/2026/06/24/biden-era-effort-expand-davis-bacon-rules-beyond-construction-vacated-federal-court-after-agc-and and https://www.achrnews.com/articles/166365-federal-court-rolls-back-key-davisbacon-expansion-drawing-new-lines-around-construction-work)
- **Why the tag:** no posting names it; M.C. Dean only.

### 3.10 Less important: the FAR overhaul and federal construction
- **What it is:** a rewrite of the Federal Acquisition Regulation, started by Executive Order 14275, "Restoring Common Sense to Federal Procurement" (April 2025, per the link on the FAQ page) [S88]. The FAR Council issues model text part by part, and agencies adopt it by class deviation within 30 days [S88].
- **Who it applies to:** all federal contracts; for construction, Part 36.
- **What it means for you:** in the Part 36 text, firm fixed price is generally required for construction; project labor agreements are required on projects of $35 million or more; architect-engineers are still chosen by qualifications under 40 U.S.C. chapter 11 [S89]. The Part 16 text says, in the government's words, "Fixed-price contract types are the default and preferred contract types", citing Executive Order 14402 of Apr 30, 2026, and a non-fixed-price contract now needs a written justification above set values ($100 million at DoD, $10 million at most agencies) [S90].
- **Status in December 2026:** on June 25, 2026, OMB published the first of three sets of proposed rules, covering 17 FAR parts; two more sets are planned [S91]. No final rule was found. (Review 2026-12-23: the Federal Register published that first set on June 23, 2026, and OMB announced it on June 25; a second set of four, including Parts 14, 28, 36 and 52, followed on Sept 18, 2026; still no final rule. https://www.federalregister.gov/documents/2026/09/18/2026-19158/federal-acquisition-regulation-revolutionary-federal-acquisition-regulation-overhaul-parts-14-28-36)
- **Why the tag:** touches M.C. Dean's federal work; no posting names the FAR.

### 3.11 More important: Section 232 tariffs (the rule behind section 4.3)
- **What it is:** tariffs on steel, aluminum, copper and products made from them, set under Section 232 of the Trade Expansion Act of 1962 for national security reasons [S61].
- **Who it applies to:** importers, and through prices everyone who buys switchgear, transformers, cable, busway and structural steel.
- **What it means for you:** the M.C. Dean procurement posting asks you to build pricing trends, lead times, alternative products and changing compliance rules into procurement plans [P3].
- **Status in December 2026:** in force, restructured in April 2026 (dates in section 4.3) [S61]. The Supreme Court's ruling of Feb 20, 2026 struck down tariffs under a different law, the International Emergency Economic Powers Act (IEEPA) [S62].
- **Why the tag:** touches every builder's material costs and the procurement role directly.

### 3.12 Can skip: ISO 19650 (BIM information management)
- **What it is:** an international series on managing building information model data over an asset's life. Parts 1 and 2 (2018), 3 (2020), 4 (2022), 5 on security (2020) and 6 on health and safety (2025). Draft amendments to Parts 1 and 2 were due in early March 2026 and to Part 3 in June 2026 [S98] (Wikipedia; iso.org refused the fetch).
- **Why the tag:** no posting names BIM, and US builders rarely ask a project controls newcomer about it (inference).

### 3.13 Can skip: Build America, Buy America (BABA)
- **What it is:** part of the Infrastructure Investment and Jobs Act (Public Law 117-58), signed Nov 15, 2021. Iron, steel, manufactured products and construction materials used in infrastructure paid for with federal financial assistance must be produced in the United States [S94].
- **Status in December 2026:** EPA's page (updated June 4, 2026) names no 2025 or 2026 change [S94]; the FHWA page did not load, so the status of its manufactured products rule was not confirmed.
- **Why the tag:** applies to federally funded infrastructure, not to private data centers or Hilton offices.

### 3.14 Can skip: Virginia contractor licensing
- **What it is:** Class A covers a single contract of $150,000 or more, or $1 million or more in 12 months; Class B $30,000 to under $150,000, or $250,000 to under $1 million; Class C over $1,000 to under $30,000, or under $250,000. Electrical, plumbing and HVAC contractors need a master tradesman as a condition of the license [S85].
- **Why the tag:** no posting names it, and these office roles do not hold the license.

### 3.15 Can skip: geospatial standards for Woolpert
- Woolpert's BI posting names no geospatial standard; it lists only familiarity with geospatial or project-based financial data as a plus [P6]. Mapping accuracy standards (ASPRS) and the USGS lidar specification were not opened in this run.

---

## 4. What changed in 2025 and 2026

### 4.1 Data center demand and Northern Virginia
- **More important. Census data center spending nearly doubled in a year.** The Dec 1, 2026 release (October data) put data center construction at a seasonally adjusted annual rate of $105.186B, up 8.0% from September and 93.9% from October 2025 ($54.260B) [S33]. Total US construction was $2,215.7B, down 1.1% from a year earlier (within the margin of error of 1.3 points, so about flat) [S32]. For 2025 as a whole, data centers were $49.737B, up 42.9% from $34.797B in 2024 [S34]. Census counts data centers as a subcategory of private office; in October 2026 they were about 68% of the $154.045B office category (calculation) [S33]. Why: the single best "what do you know" number for Holder and M.C. Dean.
- **More important. The growth is fast and recent.** ABC said on Dec 1, 2026 that data center spending had grown at least 8.0% in each of the past five months, and that approved projects should keep it going for at least the next few quarters; it called the long-term effect of the midterm results unclear [S36]. The AGC outlook survey of 951 firms (Jan 8, 2026) gave data centers the highest net reading of any market, +57 (65% expect more work, 8% less), with power at +34 and private office at -14 [S59].
- **More important. Contractor revenue rose on data centers.** ENR says revenue of its Top 400 Contractors rose 11.8% to $671.4B in 2025, pushed by data center projects (2026 list, issue of about May 25, 2026) [S31].
- **More important. Northern Virginia supply.** CBRE, first half of 2026: inventory 4,496.5 MW, under construction 2,420.2 MW (up 16.5% in a year), vacancy 0.2%, net absorption 467.6 MW [S40]. In 2025 the market absorbed 1,102.0 MW and delivered over 1 GW [S41].
- **More important. Local rules tightened.** Loudoun County adopted phase 1 of its data center standards on Mar 18, 2025: data centers now need a special exception and are no longer allowed by right, with some applications accepted before Feb 12, 2025 grandfathered; phase 2 was still in progress in September 2026 [S37]. The three Prince William Digital Gateway rezonings (up to 37 data centers) were ruled void for defective hearing notice, with a final order effective Sept 15, 2025, and the Court of Appeals of Virginia affirmed on Mar 31, 2026 [S38]. (Review 2026-12-23: the project then ended on July 2, 2026, when QTS withdrew its appeals to the Supreme Court of Virginia, as WTOP from InsideNoVa and Virginia Business reported: https://wtop.com/?p=29400462 and https://virginiabusiness.com/prince-william-digital-gateway-data-center-project-officially-dies/) Why: Holder and M.C. Dean postings sit in Ashburn, Aldie, Manassas and Sterling [P1] to [P9].
- **More important. Power is the long pole.** Dominion had signed service agreements with data center customers asking for over 40 GW as of July 2025, more than twice its current system need. A new rate class for very large users, GS-5 (25 MW or more at a 75% or higher load factor), takes effect Jan 1, 2027, with 14-year contracts for new customers and minimum demand charges; the Supreme Court of Virginia upheld the order on Dec 23, 2026 [S39]. (Review 2026-12-23: this rests on the opinion alone, and no news report was found yet, so say "according to the court's opinion".) JLL puts the average wait for a grid connection in primary markets at over four years (global figure) [S42].

### 4.2 Labor
- **More important. Electricians are the hardest trade to hire.** In AGC's 2026 survey (1,830 responses, Sept 3, 2026), 81% of firms with electrician openings had trouble filling them, the highest of any craft; 42% had projects delayed by worker shortages; 28% worked on data centers, and of those 58% saw more competition for skilled workers and 49% more wage pressure [S46]. (Review 2026-12-23: these figures are in the AGC and NCCER survey analysis PDF, not in the press release: https://www.agc.org/sites/default/files/users/user21902/2026%20Workforce%20Survey%20Analysis%20(4).pdf) In 2025 the figures were 88% with craft openings, 92% of them struggling to hire, 45% with delays, and 28% affected by immigration enforcement (Aug 28, 2025) [S45].
- **Less important. The headline shortage estimate fell.** ABC said on Jan 15, 2026 that the industry must add 349,000 workers in 2026 and 456,000 in 2027, that data centers drove electrician demand, and that about a fifth of electricians are over 55 [S43]. A year earlier it had said 439,000 for 2025 and projected 499,000 for 2026 [S44].
- **Less important. BLS outlook.** Electricians: median pay $63,190 (May 2025), 821,000 jobs, 9% growth from 2025 to 2035, about 72,700 openings a year, with data centers named as a reason [S47].

### 4.3 Tariffs and material prices
- **More important. The Section 232 timeline.** Wikipedia (secondary; check the proclamations before quoting): exemptions ended and steel and aluminum tariffs became 25% on Mar 12, 2025; they rose to 50% in June 2025 (the UK stayed at 25%); a 50% tariff on copper took effect Aug 1, 2025, not covering cathode copper; 407 more products were added to the steel and aluminum lists in August 2025. In April 2026 the rates were restructured: 50% on articles made wholly or almost wholly of steel, aluminum or copper; 25% on derivatives made substantially of them; 15% on certain metal-heavy industrial equipment and electrical grid equipment through 2027; 10% on products made abroad from American metal; and products with 15% or less metal content no longer covered [S61]. (Review 2026-12-23, checked against the proclamations: on Mar 12, 2025 aluminum rose from 10% to 25% and steel, already at 25%, lost its country exemptions; both rose to 50% on June 4, 2025, the UK staying at 25%; semi-finished copper products got 50% on their copper content from Aug 1, 2025; Proclamation 11021, effective Apr 6, 2026, charges 50% or 25% by list on full value, 10% for metal melted or smelted in the US, and 15% in all through 2027 for an Annex III list whose contents were not read; Proclamation 11032 added a list at 25% from June 8, 2026; Proclamation 11045 of July 20, 2026 halves the aluminum rate for approved primary aluminum investments. Links are in note 41, section 7.)
- **More important. IEEPA tariffs were struck down.** In Learning Resources, Inc. v. Trump (No. 24-1287), decided Feb 20, 2026, the Supreme Court held that IEEPA does not authorize the President to impose tariffs [S62]. Per Wikipedia (secondary): about $166B was to be refunded; a 10% global tariff under Section 122 applied from Feb 24 to July 24, 2026, and the Court of International Trade later ruled it illegal (on appeal); new Section 301 tariffs followed in June and July 2026 [S61]. Section 232 tariffs rest on a different law and continued (inference from [S61][S62]).
- **More important. Prices rose and bids changed.** From November 2025 to November 2026, AGC counted inputs to new nonresidential construction up 11.5%, steel mill products up 38.9%, copper and brass mill shapes up 18.7%, aluminum up 16.2% and diesel up 78.0% [S53]. ABC's measure was up 9.4% over the same year [S52]. For calendar 2025, ABC said tariffs drove input prices up 2.8%, with copper wire and cable up more than 22% [S55]. In AGC's late-2025 outlook survey, about 70% of firms were affected by tariffs, 40% raised bid prices, 20% added price-sharing or similar contract terms, 35% passed most or all tariff costs to owners and 11% absorbed most or all [S59]. In AGC's 2026 survey, 55% had a project canceled, postponed or scaled back in the past six months; about a third blamed rising costs and 10% tariffs [S54]. (Review 2026-12-23: the survey analysis says "at least one non-data-center project", so the figure cannot be used against data centers; 34% cite costs, 27% financing, 13% completion times, 10% tariffs: https://www.agc.org/sites/default/files/users/user21902/2026%20Workforce%20Survey%20Analysis%20(4).pdf) Why: the M.C. Dean procurement posting asks for exactly this market knowledge [P3].

### 4.4 Equipment lead times
- **More important.** CRE Finance Council (February 2026): transformers 70 to 100 weeks, switchgear 52 to 70, generators 40 to 52, advanced cooling 35 to 40, with no source given for the ranges [S49]. Deloitte (Nov 17, 2026), citing Reuters of July 9, 2026: some critical equipment takes about 150 weeks to procure, and owners now buy the longest-lead items such as transformers directly [S50]. CBRE (first half of 2026): shortages of mechanical, electrical and plumbing equipment pushed ready-for-service dates for fit-outs out by months [S40]. Sightline Climate, reported Feb 24, 2026: 30% to 50% of the 140 US data center projects planned for 2026 may slip, and 26% of those planned for 2025 were not finished, with grid equipment shortages among the causes [S51]. Older but still cited: Wood Mackenzie (Apr 2, 2024) put power transformer lead times at about 120 weeks on average in 2024, against about 50 in 2021, and 80 to 210 weeks for large power transformers [S48]. (Review 2026-12-23: newer Wood Mackenzie figures: 128 weeks for power transformers and 143 for generator step-up units in Q2 2025: https://www.powermag.com/wp-content/uploads/2026/01/making-the-connection-executive-summary-september-2025.pdf) Why: lead times are in 4 postings and drive the critical path on electrical work.

### 4.5 Rankings and outlooks
- **Less important. ENR ranks.** Woolpert rose to No. 36 on ENR's 2026 Top 500 Design Firms (No. 39 in 2025) [S17][S18]. ENR's 2026 Top 400 preview shows Turner 1, Bechtel 2 and STO Building Group 3; Holder's rank was behind the paywall [S31]. Holder's postings say it is consistently among the top firms on the Top 400 [P8]. Wikipedia lists M.C. Dean as No. 2 among electrical contractors and No. 9 among specialty contractors on ENR lists, with no year [S15].
- **Less important. What comes next.** AGC's 2027 outlook is due Jan 6, 2027 [S60]. Deloitte expects announced digital infrastructure spending to grow about 40% in 2027 to more than $1.1 trillion, after about 75% growth in 2026, and notes that the buildings take 2 to 3 years but the power and grid work 4 to 8 years or more [S50]. (Review 2026-12-23: Deloitte says 4 to 8 years, without "or more".)

### 4.6 Events at the employers
More important for that employer's own interview; Can skip for the others.
- **Holder:** revenue estimates climbed from $5B (2024 list) to $8.1B (2025) and $10.2B (2026) [S3]. Its Virginia job board shows project offices at CloudHQ MCC7 in Manassas and Aligned IAD03-1 and IAD03-2 in Sterling, and at least 36 open Virginia jobs [S5]. No dated 2025 or 2026 announcements were found; its site has no newsroom.
- **M.C. Dean:** July 8, 2025, one of 19 firms on the Army Corps' $3B energy savings performance contract [S6]; Oct 7, 2025, office in Stuttgart [S7]; Nov 12, 2025, San Jose office and lab [S8]; Jan 15, 2026, majority stake in Bells Power Group, a UK backup power firm [S9]; Oct 13, 2026, Virginia announced a $412.5 million expansion of its Caroline County factory campus with 1,950 new jobs [S10]; first standalone sale of its power modules, to QTS, after more than 400 delivered [S11]; Dec 2, 2026, a joint venture, Dean Extreme Steel, to secure steel for its factory-built data center products [S12] (review 2026-12-23: also reported by Virginia Business on Dec 3, 2026: https://virginiabusiness.com/m-c-dean-steel-fabricator-launch-jv-for-data-center-parts/); NASA SEWP VI from Nov 1, 2026 [S13]; its job application system was offline in December 2026 [S14].
- **Woolpert:** Jan 23, 2025, Neil Churman became CEO [S19]; acquisitions of Teren's lidar operations (Apr 3, 2025), Bluesky International (May 13, 2025), Dawood Engineering (July 22, 2025), UMC Architects (Apr 21, 2026) and B-Global Tech, a Barcelona data center designer (Nov 17, 2026), after which it counts 1,200+ data center staff [S22] to [S26]; Mar 26, 2026, a $49.9 million Army Corps coastal mapping contract [S27].
- **Hilton:** the 2025 annual report (filed Feb 11, 2026) shows fees as the core of the business (section 1) [S28]; its McLean headquarters is leased to April 2037 [S30]. No 2025 or 2026 headquarters move or office renovation was found.

### 4.7 Federal funding and the shutdown
- **Less important (More important for Woolpert).** The federal government shut down from Oct 1 to Nov 12, 2025 (43 days); Public Law 119-37 reopened it [S68][S69]. That delayed Census construction releases: September and October 2025 data came out together on Jan 21, 2026 [S35]. NOAA's FY2026 request cut its budget 28.7% and its hydrographic survey contracts line from $31.5M to $27.0M [S63]. Congress did not adopt that cut: the final law (H.R. 6938, signed Jan 23, 2026) funded NOAA, and NOAA's next budget shows the contracts line at $31.5M enacted for FY2026 [S64][S66]. The FY2027 request proposes $27.0M again [S66]. USGS asked for a 38.5% cut to its main research account for FY2026 while continuing its 3D Elevation Program [S67]. Why: Woolpert's mapping work runs on these contracts [S20][S21]; the others are not exposed.

### 4.8 Rules that moved (details in section 3)
- **Less important.** PMBOK 8th edition (2025) [S95]; FAR overhaul proposed rules (June 25, 2026) and the fixed-price default (EO 14402, Apr 30, 2026) [S90][S91]; OSHA heat rule hearing (June 16 to July 2, 2025) and a supplemental proposal planned for December 2026 [S72][S74]; construction PPE fit rule (Jan 13, 2025) [S77]; AACE's revised 17R-97 (Feb 17, 2025) and new 141R-25 (Oct 13, 2026) [S96]. (Review 2026-12-23: the Feb 17, 2025 change to 17R-97 is an editorial revision; the FAR proposed rules have come in two sets so far, June 23 and Sept 18, 2026.)

---

## 5. A 60-second spoken answer to "What do you know about our industry?"

All of section 5 is More important: it is the answer itself. (159 words.)

> From the outside, I see an industry that is busy, short on time, and driven by data centers. The Census Bureau put US data center construction at about 105 billion dollars a year in October 2026, almost double the rate a year before, and Northern Virginia has about 2,400 megawatts under construction. Owners care most about the day the power comes on. That puts long-lead electrical gear and labor at the center of every schedule: switchgear and transformers can take one to two years to arrive, electricians are the hardest trade to hire, and tariffs have pushed steel and copper prices up. Margins are thin, so a missed change order or a late delivery hurts fast. Project controls is where those problems show up first. My background is [your background, such as data pipelines and analysis, and any training that fits, such as industrial engineering], and I like turning schedule updates, cost reports and procurement logs into early, clear warnings.

Facts behind it: [S33], [S40], [S49], [S46], [S53], [S107].

One sentence to swap in for each employer:
- **Holder:** "Holder calls itself the nation's leading data center builder, with more than 610 data and telecom projects, and I would help the project team keep subcontractor changes, MEP billing and owner billing accurate." [S1][P8]
- **M.C. Dean:** "M.C. Dean designs, builds and maintains the power and systems inside these buildings and now makes power modules in its own Caroline County factory, so I would tie vendor lead times, factory output and field work into one schedule the team can trust." [S10][S11] For the procurement role, end instead with: "so I would build pricing trends, tariffs and lead times into every procurement plan." [P3]
- **Woolpert:** "Woolpert is an architecture, engineering and geospatial firm that passed 750 million dollars in revenue in 2025 and keeps adding data center designers, and I would build Power BI models that show leaders project profitability, budgets and forecasts they can trust." [S18][S26][P6]
- **Hilton:** "Hilton earns most of its money from fees rather than from owning hotels, so its own capital projects are mostly offices, and I would keep each renovation or move on budget and on schedule, with numbers ready for capital approval." [S28][P7]

---

## 6. Five terms to define without notes

All five are More important: each is named or implied in the postings.

| Term | One-sentence definition | One-sentence example |
|---|---|---|
| **Critical path** | The longest chain of linked activities from start to finish, which sets the earliest finish date; its activities have the least total float, usually zero. | If "deliver switchgear, set it, energize, commission" is the critical path, a 3-week late delivery moves the finish 3 weeks unless time is recovered on that chain. |
| **Earned value** | The budgeted value of the work actually finished by the status date, compared with planned value for schedule (SPI = EV / PV) and with actual cost for cost (CPI = EV / AC). | A $300,000 cable pull that is 40% installed has earned $120,000; if it has cost $135,000, CPI is 0.89. |
| **Change order** | A signed amendment to the contract that changes scope, price or time; before it is signed, a priced change is a potential change order. | The owner asks for 40 more floor outlets; the subcontractor prices them, project controls checks quantities and rates, and the work is billed only after the change order is signed. |
| **Guaranteed maximum price (GMP)** | A contract that pays the builder's actual costs plus a fee up to a cap, with costs above the cap on the builder unless a change order raises it. | On a $500 million GMP, a job that costs $510 million with no approved changes leaves the builder $10 million short; a job at $490 million leaves savings that the contract assigns. |
| **Time impact analysis (TIA)** | A forward-looking delay analysis that adds a fragnet (a small set of new activities) for a delay or change to a copy of the latest schedule update and measures how far the finish moves. | To price a 6-week late transformer, the scheduler adds the delay to a copy of the March update and shows the finish moves 4 weeks, because that path had 2 weeks of float. |

---

## 7. The 3 facts to know first

All three are More important.
1. **Data centers are the market.** US data center construction ran at $105.2B a year in October 2026, up 93.9% in a year [S33], and Northern Virginia had 2,420 MW under construction in the first half of 2026 [S40].
2. **Electrical gear and electricians set the pace.** Switchgear takes 52 to 70 weeks and transformers 70 to 100 [S49], some critical equipment about 150 weeks [S50], and electricians are the hardest craft to hire (81% of firms with openings struggle) [S46]. P6 is the tool that holds it together: 5 of the 9 postings name it [P1][P2][P4][P5][P9].
3. **Costs and contracts are moving, and margins are thin.** Steel mill products rose 38.9% and copper and brass 18.7% in the year to November 2026 [S53]; 40% of contractors raised bid prices because of tariffs [S59]; and listed engineering and construction firms net about 6% [S107].

---

## 8. Twelve practice questions with short answers

All twelve are More important; questions 1 and 2 are the earned value calculations.

1. **A $2,000,000 fit-out at month 6: PV $900,000, EV $800,000, AC $1,000,000. Give CV, SV, CPI, SPI, EAC, ETC, VAC and TCPI.**
   CV = 800,000 - 1,000,000 = -$200,000 (over budget). SV = 800,000 - 900,000 = -$100,000 (behind). CPI = 0.80. SPI = 0.89. EAC = 2,000,000 / 0.80 = $2,500,000. ETC = 2,500,000 - 1,000,000 = $1,500,000. VAC = -$500,000. TCPI = (2,000,000 - 800,000) / (2,000,000 - 1,000,000) = 1.20: the rest of the work would have to be 20% more efficient than plan while the job is running at 80%, so the budget is not realistic.
2. **A cable pull cost code has a $300,000 budget for 60,000 feet. By the status date the plan was 30,000 feet; 24,000 feet are pulled, at a cost of $135,000. What are EV, PV, CPI, SPI and EAC?**
   EV = 24,000 / 60,000 x 300,000 = $120,000. PV = 30,000 / 60,000 x 300,000 = $150,000. CPI = 120,000 / 135,000 = 0.89. SPI = 120,000 / 150,000 = 0.80. EAC = 300,000 x 135,000 / 120,000 = $337,500, so VAC = -$37,500. The unit cost is $5.63 per foot against $5.00 budgeted.
3. **"Set switchgear, Hall 2" has early start day 40, early finish day 45 and late start day 52; its successor's early start is day 47. What are total and free float, and what does a 5-day slip do?**
   Total float = 52 - 40 = 12 days. Free float = 47 - 45 = 2 days. A 5-day slip pushes the successor 3 days but does not move the project finish, because 5 is less than 12.
4. **An update has lags on 14% of relationships and hard constraints on 8% of open activities. Which DCMA checks fail, and what do you do first?**
   Lags (5% line) and hard constraints (5% line) [S99]. Look for lags that hide real work, such as curing, delivery or inspection, and make them activities; ask why each hard constraint exists. A failed check is a reason to look, not proof that the schedule is wrong [P11].
5. **On a $500 million GMP, who pays if the job reaches $510 million with no approved changes, and who keeps $10 million of savings if it finishes at $490 million?**
   The builder pays the overrun unless signed change orders raised the GMP; the savings go back to the owner in the general form of the contract, unless the contract sets a shared-savings split [S104].
6. **A subcontractor on a Virginia public project bills $200,000 of earned work. What is the most that may be held as retainage?**
   5%, or $10,000, so at least $190,000 is paid; the same cap applies to subcontracts [S86].
7. **Crews worked 500,000 hours with 4 recordable cases, 2 of them days away, restricted or transferred. What are the TRIR and DART rates, and how do they compare?**
   TRIR = 4 x 200,000 / 500,000 = 1.6. DART = 2 x 200,000 / 500,000 = 0.8. In 2024, construction averaged 2.2 and 1.3, and electrical contractors 1.8 and 1.1 [S79][S80].
8. **A switchgear quote is valid for 30 days and leaves tariff changes to the buyer. What goes into the procurement plan?**
   The quote date, the validity window and the tariff assumption; a request for a price-adjustment or price-sharing clause; an order date checked against both the need date and the validity window; an alternative product or source; and a watch on rule changes, since the Section 232 rates changed in March 2025, June 2025, August 2025 and April 2026 [S61] (review 2026-12-23: and again on June 8, 2026, under Proclamation 11032). In AGC's survey, 20% of contractors added price-sharing terms because of tariffs [S59].
9. **The M.C. Dean posting mentions critical chain. How is it different from CPM?**
   CPM schedules by logic and float. Critical chain also plans around who does the work, strips the safety margin out of each task, pools it into project and feeding buffers, and tracks how fast the buffers are used instead of earned value [S101].
10. **What is a 6-week look-ahead, and what makes it useful?**
    A near-term slice of the master schedule broken into crew-level tasks. Its value comes from clearing constraints (materials, RFIs, permits, inspections) before the work is due, then checking each week how much of the plan was done (percent plan complete) [S102]. Holder lists it among its mid-month and month-end deliverables [P9].
11. **What is the data center construction market doing right now?**
    $105.2B a year in October 2026, up 93.9% in a year [S33]; contractors with data center work hold 11.2 months of backlog against 8.1 for others [S58]; Northern Virginia has 2,420 MW under construction [S40]; the limits are power (Dominion's GS-5 class from Jan 1, 2027) and local approvals (Loudoun special exceptions since Mar 18, 2025) [S37][S39].
12. **Name one 2025 or 2026 fact about each employer.**
    Holder: estimated revenue of $10.2B on Forbes' 2026 list [S3]. M.C. Dean: a $412.5 million, 1,950-job factory expansion in Caroline County, announced Oct 13, 2026 [S10]. Woolpert: No. 36 on ENR's 2026 Top 500 Design Firms and the B-Global Tech acquisition on Nov 17, 2026 [S18][S26]. Hilton: about 95% of 2025 segment adjusted EBITDA came from management and franchise [S28].

---

## 9. Sources

All web sources were opened on 2026-12-23, by this researcher or by a research helper working in the same run.

### Postings and repository files (read 2026-12-23)
- P1. M.C. Dean, "Scheduler - Ashburn, VA", requisition 33546. Saved copy `career-data/jds/104-2026-12-22_mcdean_scheduler-ashburn.md`, from https://mcdean.dejobs.org/ashburn-va/scheduler-ashburn-va/F4D6D4B8FD0F4E33B312596E0C4677F5/job/. Posted 2026-11-04 (feed date); saved 2026-12-22.
- P2. M.C. Dean, "Scheduler - Manassas, VA", requisition 33536. `career-data/jds/105-2026-12-22_mcdean_scheduler-manassas.md`. Posted 2026-11-04; saved 2026-12-22.
- P3. M.C. Dean, "Procurement Agent 2", requisition 35665. `career-data/jds/109-2026-12-22_mcdean_procurement-agent-2.md`. Posted 2026-12-16; saved 2026-12-22.
- P4. M.C. Dean, "Project Controls Engineer 2" (Aldie), requisition 31921. `career-data/jds/112-2026-12-22_mcdean_project-controls-engineer-2.md`. Posted 2026-06-25; saved 2026-12-22.
- P5. M.C. Dean, "Project Scheduler 2 - Tysons VA", requisition 33744. `career-data/jds/113-2026-12-22_mcdean_project-scheduler-2-tysons.md`. Posted 2026-11-07; saved 2026-12-22.
- P6. Woolpert, "Business Intelligence Developer", Greenhouse job 4541376009. `career-data/jds/066-2026-12-22_woolpert_business-intelligence-developer.md`. First published 2026-12-17; saved 2026-12-22.
- P7. Hilton, "Associate, Global Capital Projects", Oracle requisition 235031. `career-data/jds/092-2026-12-22_hilton_associate-global-capital-projects.md`. Posted 2026-12-22; saved 2026-12-22.
- P8. Holder Construction, "Project Controls - Engineer" (Manassas), Greenhouse job 4320899009, read from the public job API: https://boards-api.greenhouse.io/v1/boards/holderconstruction/jobs/4320899009 (posting page https://job-boards.greenhouse.io/holderconstruction/jobs/4320899009). First published 2026-07-15; updated 2026-12-02; opened 2026-12-23.
- P9. Holder Construction, "Construction Scheduler" (Herndon), Greenhouse job 4182958009: https://boards-api.greenhouse.io/v1/boards/holderconstruction/jobs/4182958009. First published 2026-03-16; updated 2026-12-02; opened 2026-12-23.
- P10. Evaluation report for the Holder posting, `career-data/reports/016-holder-construction-2026-12-16.md`. Dated 2026-12-16.
- P11. Practice site files: `site/data/guide/pm.js`; `site/data/q/planning.js`, `cost.js`, `procurement.js`, `supply.js`, `vendors.js`, `safety.js`; and the BI interview files `site/data/interview/bi-*.js` (searched for Woolpert only).

### Employers
- S1. Holder Construction, "Data & Telecom". https://www.holderconstruction.com/data-telecom. Undated.
- S2. Holder Construction, "About". https://www.holderconstruction.com/about. Undated.
- S3. Forbes, "Holder Construction" company profile. https://www.forbes.com/companies/holder-construction/. Updated Nov 18, 2026.
- S4. Holder Construction, "Contact". https://www.holderconstruction.com/contact. Undated.
- S5. Holder Construction job board (Greenhouse public API, jobs and offices). https://boards-api.greenhouse.io/v1/boards/holderconstruction/jobs. Live data.
- S6. M.C. Dean, "M.C. Dean secures multi-award energy savings performance contract". https://www.mcdean.com/m-c-dean-secures-multi-award-energy-savings-performance-contract/. July 8, 2025.
- S7. M.C. Dean, "M.C. Dean expands Germany operations". https://www.mcdean.com/m-c-dean-expands-germany-operations/. Oct 8, 2025.
- S8. M.C. Dean, "M.C. Dean expands California operations". https://www.mcdean.com/m-c-dean-expands-california-operations/. Nov 12, 2025.
- S9. M.C. Dean, "M.C. Dean announces strategic majority acquisition of Bells Power Group". https://www.mcdean.com/m-c-dean-announces-strategic-majority-acquisition-of-bells-power-group/. Jan 15, 2026.
- S10. Office of the Governor of Virginia, "Governor Spanberger Announces M.C. Dean Expansion in Caroline County". https://www.governor.virginia.gov/newsroom/news-releases/2026/october-releases/name-1124740-en.html. Oct 13, 2026.
- S11. M.C. Dean, "Celebrating modular power milestones with QTS". https://www.mcdean.com/celebrating-modular-power-milestones-with-qts/. Undated (image path suggests October 2026).
- S12. M.C. Dean, News library. https://www.mcdean.com/news-events/news-library/. Page 1 as of December 2026.
- S13. M.C. Dean, "NASA SEWP VI". https://www.mcdean.com/nasa-sewp-vi/. Undated.
- S14. M.C. Dean, "Temporary iCIMS outage". https://www.mcdean.com/temporary-icims-outage/. Sitemap date Dec 17, 2026.
- S15. Wikipedia, "M.C. Dean" (secondary). https://en.wikipedia.org/wiki/M.C._Dean. Live article.
- S16. Woolpert, "About". https://woolpert.com/about/. Undated.
- S17. Woolpert, "Woolpert keeps climbing, reaches No. 39 on ENR Top 500 Design Firms list". https://woolpert.com/news/woolpert-keeps-climbing-reaches-no-39-on-enr-top-500-design-firms-list/. Apr 24, 2025.
- S18. Woolpert, "Woolpert ranks No. 36 on ENR Top 500 Design Firms list". https://woolpert.com/news/woolpert-ranks-no-36-on-enr-top-500-design-firms-list/. Apr 23, 2026.
- S19. Woolpert, "Woolpert appoints Neil Churman as chief executive officer". https://woolpert.com/news/woolpert-appoints-neil-churman-as-chief-executive-officer/. Jan 23, 2025.
- S20. Woolpert, "Woolpert selected by NOAA for hydrographic survey IDIQ contract supporting safety of navigation". https://woolpert.com/news/woolpert-selected-by-noaa-for-hydrographic-survey-idiq-contract-supporting-safety-of-navigation/. Jan 14, 2025.
- S21. Woolpert, "Woolpert named to $250M NOAA contract supporting national shoreline mapping efforts". https://woolpert.com/news/woolpert-named-to-250m-noaa-contract-supporting-national-shoreline-mapping-efforts/. June 19, 2025.
- S22. Woolpert, "Woolpert partners with Teren to further expand its geospatial services to global energy customers". https://woolpert.com/news/woolpert-partners-with-teren-to-further-expand-its-geospatial-services-to-global-energy-customers/. Apr 3, 2025.
- S23. Woolpert, "Woolpert acquires Bluesky International, UK's largest commercial aerial survey firm". https://woolpert.com/news/woolpert-acquires-bluesky-international-uks-largest-commercial-aerial-survey-firm/. May 13, 2025.
- S24. Woolpert, "Woolpert acquires Dawood". https://woolpert.com/news/woolpert-acquires-dawood-award-winning-pennsylvania-based-infrastructure-and-geospatial-firm/. July 22, 2025.
- S25. Woolpert, "Woolpert expands U.K. architecture capabilities with acquisition of UMC Architects". https://woolpert.com/news/woolpert-expands-u-k-architecture-capabilities-with-acquisition-of-umc-architects/. Apr 21, 2026.
- S26. Woolpert, "Woolpert acquires B-Global Tech". https://woolpert.com/news/woolpert-acquires-b-global-tech/. Nov 17, 2026.
- S27. Woolpert, "Woolpert to support USACE I-ATLAS coastal mapping and nautical charting efforts under $49.9M contract". https://woolpert.com/news/woolpert-to-support-usace-i-atlas-coastal-mapping-and-nautical-charting-efforts-under-49-9m-contract/. Mar 26, 2026.
- S28. Hilton Worldwide Holdings, Form 10-K for 2025. https://www.sec.gov/Archives/edgar/data/1585689/000158568926000007/hlt-20251231.htm. Filed Feb 11, 2026.
- S29. Hilton Worldwide Holdings, 2025 Form 10-K, cash flow statement. https://www.sec.gov/Archives/edgar/data/1585689/000158568926000007/R8.htm. Filed Feb 11, 2026.
- S30. Hilton Worldwide Holdings, Form 10-K for 2024. https://www.sec.gov/Archives/edgar/data/1585689/000158568925000008/hlt-20241231.htm. Filed Feb 6, 2025.

### Market and industry data
- S31. ENR, "2026 Top 400 Contractors" preview. https://www.enr.com/toplists/2026-Top-400-Contractors-1-preview. Issue of about May 25, 2026 (from the PDF path).
- S32. US Census Bureau, "Construction Spending: Current Release". https://www.census.gov/construction/c30/current/index.html. Dec 1, 2026.
- S33. US Census Bureau, "Value of Private Construction Put in Place, Seasonally Adjusted Annual Rate". https://www.census.gov/construction/c30/pdf/privsa.pdf. Dec 1, 2026 release.
- S34. US Census Bureau, "Annual Value of Private Construction Put in Place, 2022 to 2025". https://www.census.gov/construction/c30/xlsx/private.xlsx. Undated.
- S35. US Census Bureau, construction spending press releases for delayed months, for example https://www.census.gov/construction/c30/pdf/pr202510.pdf. Jan 21, 2026 (others in the same folder: Nov 17, 2025; Feb 27, 2026; May 7, 2026).
- S36. Associated Builders and Contractors, "Data centers once again power construction spending growth in October". https://www.abc.org/News-Media/News-Releases/abc-data-centers-once-again-power-construction-spending-growth-in-october. Dec 1, 2026.
- S37. Loudoun County, "Data Center Standards and Locations". https://www.loudoun.gov/datacenterstandards. Undated.
- S38. Court of Appeals of Virginia, opinion in Nos. 1584-25-4, 1590-25-4, 1592-25-4 and 2025-24-4 (Prince William Digital Gateway). https://www.vacourts.gov/opinions/opncavwp/1584254.pdf. Mar 31, 2026.
- S39. Supreme Court of Virginia, Retail Energy Advancement League v. State Corporation Commission, No. 260277. https://www.vacourts.gov/opinions/opnscvwp/1260277.pdf. Dec 23, 2026.
- S40. CBRE, "North America Data Center Trends H1 2026" (with the Northern Virginia chapter). https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026. Aug 27, 2026.
- S41. CBRE, "North America Data Center Trends H2 2025". https://www.cbre.com/insights/books/north-america-data-center-trends-h2-2025. Feb 25, 2026.
- S42. JLL, "2026 Global Data Center Outlook". https://www.jll.com/en-us/insights/market-outlook/data-center-outlook. Jan 5, 2026.
- S43. ABC, "Construction industry must attract 349,000 workers in 2026 despite macroeconomic headwinds". https://www.abc.org/News-Media/News-Releases/abc-construction-industry-must-attract-349000-workers-in-2026-despite-macroeconomic-headwinds. Jan 15, 2026.
- S44. ABC, "Construction industry must attract 439,000 workers in 2025". https://www.abc.org/News-Media/News-Releases/abc-construction-industry-must-attract-439000-workers-in-2025. Jan 24, 2025.
- S45. Associated General Contractors of America, "Construction workforce shortages are leading cause of project delays; immigration enforcement affects...". https://www.agc.org/news/2025/08/28/construction-workforce-shortages-are-leading-cause-project-delays-immigration-enforcement-affects. Aug 28, 2025.
- S46. AGC, "Construction workforce shortages remain acute despite soft market conditions; data centers strain...", and the 2026 Workforce Survey Analysis. https://www.agc.org/news/2026/09/03/construction-workforce-shortages-remain-acute-despite-soft-market-conditions-data-centers-strain and https://www.agc.org/sites/default/files/users/user21902/2026%20Workforce%20Survey%20Analysis%20(4).pdf. Sept 3, 2026.
- S47. US Bureau of Labor Statistics, Occupational Outlook Handbook, "Electricians". https://www.bls.gov/ooh/construction-and-extraction/electricians.htm. Last modified Nov 30, 2026.
- S48. Wood Mackenzie, "Supply shortages and an inflexible market give rise to high power transformer lead times". https://www.woodmac.com/news/opinion/supply-shortages-and-an-inflexible-market-give-rise-to-high-power-transformer-lead-times/. Apr 2, 2024 (older; used only for the trend).
- S49. CRE Finance Council, "Data Centers E-Primer". https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf. February 2026.
- S50. Deloitte, "2027 Engineering and Construction Industry Outlook". https://www.deloitte.com/us/en/insights/industry/engineering-and-construction/engineering-and-construction-industry-outlook.html. Nov 17, 2026.
- S51. E&E News, "Data center construction delays grow: report". https://www.eenews.net/articles/data-center-construction-delays-grow-report/. Feb 24, 2026.
- S52. ABC, "Fuel prices drive construction materials prices down in November". https://www.abc.org/News-Media/News-Releases/abc-fuel-prices-drive-construction-materials-prices-down-in-november. Dec 15, 2026.
- S53. AGC, "Construction input costs rise 11.5% from November 2025 to November 2026 despite declines in October...". https://www.agc.org/news/2026/12/15/construction-input-costs-rise-115-november-2025-november-2026-despite-declines-october-diesel-fuel. Dec 15, 2026.
- S54. AGC, "Construction input costs climb 8.9% between August 2025 and August 2026; association survey finds...". https://www.agc.org/news/2026/09/10/construction-input-costs-climb-89-between-august-2025-and-august-2026-association-survey-finds-war. Sept 10, 2026.
- S55. ABC, "Tariffs drive construction materials prices up 2.8% in 2025". https://www.abc.org/News-Media/News-Releases/abc-tariffs-drive-construction-materials-prices-up-28-in-2025. Jan 30, 2026.
- S56. AGC, "Double-digit increases in aluminum, steel and copper costs drive producer price indexes for construction". https://www.agc.org/news/2026/01/30/double-digit-increases-aluminum-steel-and-copper-costs-drive-producer-price-indexes-construction. Jan 30, 2026.
- S57. ABC, "Monthly construction economic survey shows tariff impacts emerge". https://www.abc.org/News-Media/News-Releases/abc-monthly-construction-economic-survey-shows-tariff-impacts-emerge. Apr 15, 2025.
- S58. ABC, "Construction Backlog Indicator rebounds in November; confidence slips". https://www.abc.org/News-Media/News-Releases/abcs-construction-backlog-indicator-rebounds-in-november-confidence-slips. Dec 15, 2026.
- S59. AGC and Sage, "Contractors have dampened expectations for 2026 apart from data centers and power projects...". https://www.agc.org/news/2026/01/08/contractors-have-dampened-expectations-2026-apart-data-centers-and-power-projects-amid-worries-about. Jan 8, 2026.
- S60. AGC, "Construction employment expands in 53 percent of metro areas between November 2025 and last month". https://www.agc.org/news/2026/12/22/construction-employment-expands-53-percent-metro-areas-between-november-2025-last-month-association. Dec 22, 2026.
- S61. Wikipedia, "Tariffs in the second Trump administration" (secondary). https://en.wikipedia.org/wiki/Tariffs_in_the_second_Trump_administration. Live article.
- S62. Supreme Court of the United States, "Opinions of the Court, 2025 term" (Learning Resources, Inc. v. Trump, No. 24-1287, 607 U.S. 229). https://www.supremecourt.gov/opinions/slipopinion/25. Decision Feb 20, 2026.

### Federal funding
- S63. NOAA, "FY26 Congressional Justification". https://www.noaa.gov/sites/default/files/2025-06/NOAA%20FY26%20Congressional%20Justification.pdf. June 2025.
- S64. House Appropriations Committee, "Advancing American strength: President Trump signs H.R. 6938 into law". https://appropriations.house.gov/news/press-releases/advancing-american-strength-president-trump-signs-hr-6938-law. Jan 23, 2026.
- S65. House Appropriations Committee, final FY26 Commerce-Justice-Science minibus summary. https://appropriations.house.gov/sites/evo-subsites/republicans-appropriations.house.gov/files/evo-media-document/final-fy26-cjs-minibus-summary.pdf. Jan 5, 2026.
- S66. NOAA, "FY2027 Congressional Justification". https://noaa.gov/sites/default/files/2026-04/FY2027-NOAA-CJ-Submission.pdf. April 2026.
- S67. US Geological Survey, "FY2026 Budget Justification". https://www.doi.gov/sites/default/files/documents/2025-11/usgs-2026-greenbook508.pdf. November 2025.
- S68. GovInfo, Public Law 119-37. https://www.govinfo.gov/link/plaw/119/public/37?link-type=html. Nov 12, 2025.
- S69. Wikipedia, "2025 United States federal government shutdown" (secondary). https://en.wikipedia.org/wiki/2025_United_States_federal_government_shutdown. Live article.
- S70. Wikipedia, "2026 United States federal budget" (secondary). https://en.wikipedia.org/wiki/2026_United_States_federal_budget. Live article.
- S71. Department of Homeland Security, FY2026 budget justification, FEMA volume. https://www.dhs.gov/sites/default/files/2026-10/26_0901_ocfo_fy26-budget-federal-emergency-management-agency.pdf. Sept 1, 2026.

### Rules and standards
- S72. OSHA, "Heat Injury and Illness Prevention in Outdoor and Indoor Work Settings: rulemaking". https://www.osha.gov/heat-exposure/rulemaking. Undated.
- S73. Reginfo.gov, RIN 1218-AD39, Spring 2025 Unified Agenda. https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202504&RIN=1218-AD39. Spring 2025 agenda.
- S74. Reginfo.gov, RIN 1218-AD39, agenda labeled 2026 (publication 202510). https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=1218-AD39. Agenda labeled 2026.
- S75. OSHA, directive CPL 03-00-024, "National Emphasis Program: Outdoor and Indoor Heat-Related Hazards". https://www.osha.gov/enforcement/directives/cpl-03-00-024. Information date Apr 8, 2022.
- S76. OSHA, "OSHA Penalties". https://www.osha.gov/penalties. Undated.
- S77. OSHA, Federal Register notice "Personal Protective Equipment in Construction" (final rule). https://www.osha.gov/laws-regs/federalregister/2024-12-12. Dec 12, 2024.
- S78. BLS, "Employer-Reported Workplace Injuries and Illnesses, 2025". https://www.bls.gov/news.release/osh.nr0.htm. Nov 18, 2026.
- S79. BLS, "Table 1. Incidence rates of nonfatal occupational injuries and illnesses by industry and case types" (2024 data). https://www.bls.gov/web/osh/table-1-industry-rates-national.htm. 2024 data year.
- S80. BLS, "How to compute nonfatal incidence rates". https://www.bls.gov/iif/overview/compute-nonfatal-incidence-rates.htm. Undated (an unchanged formula).
- S81. Wikipedia, "Experience modifier" (secondary). https://en.wikipedia.org/wiki/Experience_modifier. Live article.
- S82. Wikipedia, "NFPA 70E" (secondary). https://en.wikipedia.org/wiki/NFPA_70E. Last edited Nov 15, 2024.
- S83. Wikipedia, "National Electrical Code" (secondary). https://en.wikipedia.org/wiki/National_Electrical_Code. Live article.
- S84. Virginia Department of Housing and Community Development, "Codes". https://www.dhcd.virginia.gov/codes. Undated.
- S85. Code of Virginia, section 54.1-1100, definitions of contractor classes. https://law.lis.virginia.gov/vacode/title54.1/chapter11/section54.1-1100/. Current text.
- S86. Code of Virginia, section 2.2-4333, "Retainage on construction contracts". https://law.lis.virginia.gov/vacode/title2.2/chapter43/section2.2-4333/. Current text.
- S87. Acquisition.gov, "Revolutionary FAR Overhaul". https://www.acquisition.gov/far-overhaul. Last updated July 28, 2026.
- S88. Acquisition.gov, "FAR Overhaul: FAQs". https://www.acquisition.gov/far-overhaul/faqs. Last updated July 28, 2026.
- S89. Acquisition.gov, "FAR Overhaul: Part 36". https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-36. Last updated July 28, 2026.
- S90. Acquisition.gov, "FAR Overhaul: Part 16". https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16. Undated (cites Executive Order 14402 of Apr 30, 2026).
- S91. The White House, Office of Management and Budget, "OMB Advances Revolutionary FAR Overhaul with Formal Publication of Regulatory Changes". https://www.whitehouse.gov/releases/2026/06/omb-advances-revolutionary-far-overhaul-with-formal-publication-of-regulatory-changes/. June 25, 2026.
- S92. Acquisition.gov, DFARS Part 234, "Major System Acquisition" (234.201). https://www.acquisition.gov/dfars/part-234-major-system-acquisition. DFARS change effective May 7, 2026; last updated July 28, 2026.
- S93. US Department of Labor, Wage and Hour Division, "Davis-Bacon and Related Acts" (construction). https://www.dol.gov/agencies/whd/government-contracts/construction. Undated.
- S94. US EPA, "Build America, Buy America (BABA) Act overview". https://www.epa.gov/baba/build-america-buy-america-baba-act-overview. Last updated June 4, 2026.
- S95. Wikipedia, "Project Management Body of Knowledge" (secondary; cites "PMI Launches the PMBOK Guide, Eighth Edition", ProjectManagement.com, Nov 13, 2025). https://en.wikipedia.org/wiki/Project_Management_Body_of_Knowledge. Live article.
- S96. AACE International, "Current RPs" list (PathLMS). https://www.pathlms.com/aace/courses/2928. Live list.
- S97. Wikipedia, "Cost estimate" (secondary; cites AACE 17R-97). https://en.wikipedia.org/wiki/Cost_estimate. Live article.
- S98. Wikipedia, "ISO 19650" (secondary). https://en.wikipedia.org/wiki/ISO_19650. Live article.
- S99. Deltek, Acumen 8.11 help, "DCMA 14 Point Assessment Metric Descriptions". https://help.deltek.com/Product/Acumen/8.11/GA/DCMA%2014%20Point%20Assessment%20Metric%20Descriptions.html. Undated.
- S100. Wikipedia, "Earned value management" (secondary; formulas are unchanged older facts). https://en.wikipedia.org/wiki/Earned_value_management. Live article.
- S101. Wikipedia, "Critical chain project management" (secondary). https://en.wikipedia.org/wiki/Critical_chain_project_management. Live article.
- S102. Lean Construction Institute, "Last Planner System". https://leanconstruction.org/lean-topics/last-planner-system/. Undated.
- S103. Wikipedia, "MasterFormat" (secondary). https://en.wikipedia.org/wiki/MasterFormat. Live article.
- S104. Wikipedia, "Guaranteed maximum price" (secondary). https://en.wikipedia.org/wiki/Guaranteed_maximum_price. Live article.
- S105. Wikipedia, "Construction management", reached from "Construction manager at risk" (secondary). https://en.wikipedia.org/wiki/Construction_manager_at_risk. Live article.
- S106. Design-Build Institute of America, "What is design-build". https://dbia.org/what-is-design-build/. Undated (cites an FMI forecast for 2024 to 2028).

### Tools and margins
- S107. Aswath Damodaran, NYU Stern, "Operating and Net Margins by Sector (US)". https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/margin.html. January 2026.
- S108. Procore, "Procore AI" (served at the Helix address). https://www.procore.com/helix. Copyright 2026, undated.
- S109. Autodesk, "Autodesk Forma (formerly Autodesk Construction Cloud)". https://construction.autodesk.com/. Copyright 2026, undated.
- S110. nPlan, home page. https://www.nplan.io/. Undated.

---

## 10. What the existing site material gets wrong or leaves out

### Already covered well (not repeated above)
CPM math, float, resource leveling and PERT (`planning.js`); building and updating a P6 schedule, retained logic versus progress override, negative float and the DCMA checks (`pm.js`); time impact analysis with a fragnet under AACE 52R-06 (`pm.js`); earned value math with a worked example, EAC forms, TCPI, reserves, and SPI's drift to 1.0 (`pm.js`, `cost.js`); the change order chain from change event to signed change order, the monthly cost report, schedule of values, AIA G702 and G703, retainage, S-curves and over- and underbilling (`pm.js`); RFI, RFQ and RFP, bid leveling, OFCI, the three-way match, FAR contract types and liquidated damages (`procurement.js`, `vendors.js`, `pm.js`); back-scheduling from the need date and the CREFC lead-time ranges (`supply.js`); Procore permissions (`cost.js`); submittal responsibility and the federal changes clause (`vendors.js`); Woolpert's Power BI skills (BI interview files) [P11].

### Left out (searched 2026-12-23; zero hits unless noted)
1. **Construction delivery methods:** no "guaranteed maximum", "GMP", "CMAR", "construction manager at risk" or "design-build". The contract-type material is written from the FAR (fixed price, cost reimbursement, T&M), not from private construction contracts.
2. **Contractor economics:** margins, backlog in the contractor sense, fees.
3. **Safety metrics:** no TRIR, DART or experience modification rate; `safety.js` is about technicians in data halls (ESD, ladders, lockout), not construction rates. Nothing on the OSHA heat rule.
4. **Market facts:** nothing on Census data center spending, Loudoun's 2025 rules, the Digital Gateway rulings, Dominion's GS-5 class, labor shortage numbers or input price inflation. Tariffs appear once, in passing, in `supply.js`.
5. **Standards:** no AACE estimate or schedule classes and no forensic schedule analysis (AACE appears once, for 52R-06); no PMBOK edition (only PMI's lexicon is cited); no EIA-748 or DFARS thresholds; no Davis-Bacon, BABA, NEC edition or ISO 19650.
6. **Methods the postings name:** Critical Chain (M.C. Dean PCE 2), Smartsheet (M.C. Dean PS 2) and .xer files (Holder Scheduler) have no material; Last Planner, percent plan complete and earned schedule have no hits; MasterFormat cost codes have no hits.
7. **Employers:** nothing on Holder; M.C. Dean appears only in a table of company values (`dc-capacity.js`); Hilton appears only in analyst and BI files.

### Possibly wrong or dated
1. `pm.js` says the FAR Council's new text is being adopted "through class deviations". That is still true, but formal rulemaking has started: OMB published the first of three sets of proposed rules on June 25, 2026 [S91]. Worth one added sentence.
2. `vendors.js` says the overhaul text that agencies adopted in 2026 makes fixed price the default. The Part 16 model text supports it and cites Executive Order 14402 of Apr 30, 2026 [S90]. It is model deviation text, not a final FAR rule, as of the pages opened.
3. `pm.js` says DCMA's 2012 guidelines are "the latest" for the 14-point checks. Not confirmed either way in this run (dcma.mil refused the fetch); check DCMA's newer EVMS compliance metrics before keeping "latest".
4. `supply.js` uses the CREFC lead-time ranges, which give no source behind them (the site says so). Adding the Deloitte figure of about 150 weeks for some critical equipment (citing Reuters, July 2026) and Wood Mackenzie's 2024 transformer figures would give a range [S48][S50].
5. The retainage line in `pm.js` gives no number; Virginia caps it at 5% on public projects, subcontracts included [S86].
6. If any page is written about Autodesk Construction Cloud, note that Autodesk now calls it Autodesk Forma [S109].

---

## 11. Gaps: what could not be confirmed in this run

Search was unavailable for most of the run, so these are open, not answered from memory:
1. **Holder:** ownership structure (private per Forbes, but not whether family- or employee-owned); ENR Top 400 ranks for 2025 and 2026 and any ENR data center rank; the share of its work in data centers; dated 2025 and 2026 announcements; when its current CEO took over.
2. **M.C. Dean:** revenue, ownership (Wikipedia says family-owned without a citation), and ENR ranks with years.
3. **Electrical codes:** whether NFPA 70E 2027 has been issued; the 2026 NEC's issue date and main changes; whether Virginia has adopted a newer code cycle than the 2021 codes.
4. **OSHA:** whether the supplemental heat proposal planned for December 2026 was published; the heat emphasis program's status after 2025; any 2025 or 2026 recordkeeping changes; OSHA's July 2025 deregulatory proposals.
5. **Federal rules:** any 2025 or 2026 Davis-Bacon action; certified payroll details; FHWA's manufactured products rule; BABA's domestic content test for manufactured products; final FAR overhaul rules.
6. **Tariffs:** the Section 232 dates and rates come from Wikipedia; the June 2025 increase date and the April 2026 restructure should be checked against the proclamations before they go on the site.
7. **Standards:** AACE estimate accuracy ranges (members only); the current EIA-748 revision letter; DCMA's newer metrics; PMI's own page on the 8th edition and any PMP exam change; ISO 19650 status after the March 2026 drafts.
8. **Money:** a typical GMP fee percentage; typical private retainage; GC margins for private firms.
9. **Interviews:** no interview reports for these exact roles beyond the Holder note in [P10].
10. **Federal funding:** DOGE actions on NOAA, USGS or FEMA mapping contracts; the 3D Elevation Program's own funding line; the final FY2026 FEMA Risk MAP amount; any reporting that names Woolpert.
11. **Lead times:** 2025 or 2026 figures from Wood Mackenzie, NEMA or DOE; separate figures for distribution transformers and generator step-up units.

Conflicts found (not reconciled):
- Holder's data and telecom page says both 12.9 GW delivered and 6.4 GW+ across the US [S1].
- NOAA's FY2026 enacted total is $6.171B in the House summary but $5.635B in NOAA's FY2027 budget document; they likely count different things [S65][S66].
- Woolpert: more than 3,200 employees during 2025 (its ENR release) against 3,500+ on its About page [S16][S18].
- M.C. Dean: 7,000 or 9,000 employees in its own postings; its releases say 9,000+ [P1] to [P5][S10].
- ABC's 2026 worker estimate: 499,000 (projected in January 2025) against 349,000 (January 2026) [S43][S44].
- Input price inflation to November 2026: 9.4% (ABC) against 11.5% (AGC, inputs to new nonresidential construction) [S52][S53].
- North American data center construction totals differ by report (CBRE counts primary markets only; JLL and Cushman and Wakefield count more) [S40][S42].

[S1]: https://www.holderconstruction.com/data-telecom
[S2]: https://www.holderconstruction.com/about
[S3]: https://www.forbes.com/companies/holder-construction/
[S4]: https://www.holderconstruction.com/contact
[S5]: https://boards-api.greenhouse.io/v1/boards/holderconstruction/jobs
[S6]: https://www.mcdean.com/m-c-dean-secures-multi-award-energy-savings-performance-contract/
[S7]: https://www.mcdean.com/m-c-dean-expands-germany-operations/
[S8]: https://www.mcdean.com/m-c-dean-expands-california-operations/
[S9]: https://www.mcdean.com/m-c-dean-announces-strategic-majority-acquisition-of-bells-power-group/
[S10]: https://www.governor.virginia.gov/newsroom/news-releases/2026/october-releases/name-1124740-en.html
[S11]: https://www.mcdean.com/celebrating-modular-power-milestones-with-qts/
[S12]: https://www.mcdean.com/news-events/news-library/
[S13]: https://www.mcdean.com/nasa-sewp-vi/
[S14]: https://www.mcdean.com/temporary-icims-outage/
[S15]: https://en.wikipedia.org/wiki/M.C._Dean
[S16]: https://woolpert.com/about/
[S17]: https://woolpert.com/news/woolpert-keeps-climbing-reaches-no-39-on-enr-top-500-design-firms-list/
[S18]: https://woolpert.com/news/woolpert-ranks-no-36-on-enr-top-500-design-firms-list/
[S19]: https://woolpert.com/news/woolpert-appoints-neil-churman-as-chief-executive-officer/
[S20]: https://woolpert.com/news/woolpert-selected-by-noaa-for-hydrographic-survey-idiq-contract-supporting-safety-of-navigation/
[S21]: https://woolpert.com/news/woolpert-named-to-250m-noaa-contract-supporting-national-shoreline-mapping-efforts/
[S22]: https://woolpert.com/news/woolpert-partners-with-teren-to-further-expand-its-geospatial-services-to-global-energy-customers/
[S23]: https://woolpert.com/news/woolpert-acquires-bluesky-international-uks-largest-commercial-aerial-survey-firm/
[S24]: https://woolpert.com/news/woolpert-acquires-dawood-award-winning-pennsylvania-based-infrastructure-and-geospatial-firm/
[S25]: https://woolpert.com/news/woolpert-expands-u-k-architecture-capabilities-with-acquisition-of-umc-architects/
[S26]: https://woolpert.com/news/woolpert-acquires-b-global-tech/
[S27]: https://woolpert.com/news/woolpert-to-support-usace-i-atlas-coastal-mapping-and-nautical-charting-efforts-under-49-9m-contract/
[S28]: https://www.sec.gov/Archives/edgar/data/1585689/000158568926000007/hlt-20251231.htm
[S29]: https://www.sec.gov/Archives/edgar/data/1585689/000158568926000007/R8.htm
[S30]: https://www.sec.gov/Archives/edgar/data/1585689/000158568925000008/hlt-20241231.htm
[S31]: https://www.enr.com/toplists/2026-Top-400-Contractors-1-preview
[S32]: https://www.census.gov/construction/c30/current/index.html
[S33]: https://www.census.gov/construction/c30/pdf/privsa.pdf
[S34]: https://www.census.gov/construction/c30/xlsx/private.xlsx
[S35]: https://www.census.gov/construction/c30/pdf/pr202510.pdf
[S36]: https://www.abc.org/News-Media/News-Releases/abc-data-centers-once-again-power-construction-spending-growth-in-october
[S37]: https://www.loudoun.gov/datacenterstandards
[S38]: https://www.vacourts.gov/opinions/opncavwp/1584254.pdf
[S39]: https://www.vacourts.gov/opinions/opnscvwp/1260277.pdf
[S40]: https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026
[S41]: https://www.cbre.com/insights/books/north-america-data-center-trends-h2-2025
[S42]: https://www.jll.com/en-us/insights/market-outlook/data-center-outlook
[S43]: https://www.abc.org/News-Media/News-Releases/abc-construction-industry-must-attract-349000-workers-in-2026-despite-macroeconomic-headwinds
[S44]: https://www.abc.org/News-Media/News-Releases/abc-construction-industry-must-attract-439000-workers-in-2025
[S45]: https://www.agc.org/news/2025/08/28/construction-workforce-shortages-are-leading-cause-project-delays-immigration-enforcement-affects
[S46]: https://www.agc.org/news/2026/09/03/construction-workforce-shortages-remain-acute-despite-soft-market-conditions-data-centers-strain
[S47]: https://www.bls.gov/ooh/construction-and-extraction/electricians.htm
[S48]: https://www.woodmac.com/news/opinion/supply-shortages-and-an-inflexible-market-give-rise-to-high-power-transformer-lead-times/
[S49]: https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf
[S50]: https://www.deloitte.com/us/en/insights/industry/engineering-and-construction/engineering-and-construction-industry-outlook.html
[S51]: https://www.eenews.net/articles/data-center-construction-delays-grow-report/
[S52]: https://www.abc.org/News-Media/News-Releases/abc-fuel-prices-drive-construction-materials-prices-down-in-november
[S53]: https://www.agc.org/news/2026/12/15/construction-input-costs-rise-115-november-2025-november-2026-despite-declines-october-diesel-fuel
[S54]: https://www.agc.org/news/2026/09/10/construction-input-costs-climb-89-between-august-2025-and-august-2026-association-survey-finds-war
[S55]: https://www.abc.org/News-Media/News-Releases/abc-tariffs-drive-construction-materials-prices-up-28-in-2025
[S56]: https://www.agc.org/news/2026/01/30/double-digit-increases-aluminum-steel-and-copper-costs-drive-producer-price-indexes-construction
[S57]: https://www.abc.org/News-Media/News-Releases/abc-monthly-construction-economic-survey-shows-tariff-impacts-emerge
[S58]: https://www.abc.org/News-Media/News-Releases/abcs-construction-backlog-indicator-rebounds-in-november-confidence-slips
[S59]: https://www.agc.org/news/2026/01/08/contractors-have-dampened-expectations-2026-apart-data-centers-and-power-projects-amid-worries-about
[S60]: https://www.agc.org/news/2026/12/22/construction-employment-expands-53-percent-metro-areas-between-november-2025-last-month-association
[S61]: https://en.wikipedia.org/wiki/Tariffs_in_the_second_Trump_administration
[S62]: https://www.supremecourt.gov/opinions/slipopinion/25
[S63]: https://www.noaa.gov/sites/default/files/2025-06/NOAA%20FY26%20Congressional%20Justification.pdf
[S64]: https://appropriations.house.gov/news/press-releases/advancing-american-strength-president-trump-signs-hr-6938-law
[S65]: https://appropriations.house.gov/sites/evo-subsites/republicans-appropriations.house.gov/files/evo-media-document/final-fy26-cjs-minibus-summary.pdf
[S66]: https://noaa.gov/sites/default/files/2026-04/FY2027-NOAA-CJ-Submission.pdf
[S67]: https://www.doi.gov/sites/default/files/documents/2025-11/usgs-2026-greenbook508.pdf
[S68]: https://www.govinfo.gov/link/plaw/119/public/37?link-type=html
[S69]: https://en.wikipedia.org/wiki/2025_United_States_federal_government_shutdown
[S70]: https://en.wikipedia.org/wiki/2026_United_States_federal_budget
[S71]: https://www.dhs.gov/sites/default/files/2026-10/26_0901_ocfo_fy26-budget-federal-emergency-management-agency.pdf
[S72]: https://www.osha.gov/heat-exposure/rulemaking
[S73]: https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202504&RIN=1218-AD39
[S74]: https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=1218-AD39
[S75]: https://www.osha.gov/enforcement/directives/cpl-03-00-024
[S76]: https://www.osha.gov/penalties
[S77]: https://www.osha.gov/laws-regs/federalregister/2024-12-12
[S78]: https://www.bls.gov/news.release/osh.nr0.htm
[S79]: https://www.bls.gov/web/osh/table-1-industry-rates-national.htm
[S80]: https://www.bls.gov/iif/overview/compute-nonfatal-incidence-rates.htm
[S81]: https://en.wikipedia.org/wiki/Experience_modifier
[S82]: https://en.wikipedia.org/wiki/NFPA_70E
[S83]: https://en.wikipedia.org/wiki/National_Electrical_Code
[S84]: https://www.dhcd.virginia.gov/codes
[S85]: https://law.lis.virginia.gov/vacode/title54.1/chapter11/section54.1-1100/
[S86]: https://law.lis.virginia.gov/vacode/title2.2/chapter43/section2.2-4333/
[S87]: https://www.acquisition.gov/far-overhaul
[S88]: https://www.acquisition.gov/far-overhaul/faqs
[S89]: https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-36
[S90]: https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16
[S91]: https://www.whitehouse.gov/releases/2026/06/omb-advances-revolutionary-far-overhaul-with-formal-publication-of-regulatory-changes/
[S92]: https://www.acquisition.gov/dfars/part-234-major-system-acquisition
[S93]: https://www.dol.gov/agencies/whd/government-contracts/construction
[S94]: https://www.epa.gov/baba/build-america-buy-america-baba-act-overview
[S95]: https://en.wikipedia.org/wiki/Project_Management_Body_of_Knowledge
[S96]: https://www.pathlms.com/aace/courses/2928
[S97]: https://en.wikipedia.org/wiki/Cost_estimate
[S98]: https://en.wikipedia.org/wiki/ISO_19650
[S99]: https://help.deltek.com/Product/Acumen/8.11/GA/DCMA%2014%20Point%20Assessment%20Metric%20Descriptions.html
[S100]: https://en.wikipedia.org/wiki/Earned_value_management
[S101]: https://en.wikipedia.org/wiki/Critical_chain_project_management
[S102]: https://leanconstruction.org/lean-topics/last-planner-system/
[S103]: https://en.wikipedia.org/wiki/MasterFormat
[S104]: https://en.wikipedia.org/wiki/Guaranteed_maximum_price
[S105]: https://en.wikipedia.org/wiki/Construction_manager_at_risk
[S106]: https://dbia.org/what-is-design-build/
[S107]: https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/margin.html
[S108]: https://www.procore.com/helix
[S109]: https://construction.autodesk.com/
[S110]: https://www.nplan.io/
[P8]: https://job-boards.greenhouse.io/holderconstruction/jobs/4320899009
[P9]: https://job-boards.greenhouse.io/holderconstruction/jobs/4182958009

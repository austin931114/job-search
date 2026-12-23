# Coverage check: study site against reported questions for project manager, IT project manager, implementation and capital projects roles (2026-12-23)

Status: done. All 82 dated rows and 73 undated items are scored. No site file was changed.

## Takeaway

- Of the 82 dated rows, 39 are Covered, 36 Shallow and 7 Missing. The 19 candidate reports score 9 Covered, 7 Shallow and 3 Missing; the 63 vendor and guide rows score 30, 29 and 4.
- Running a project (part A) is well covered where the site is strongest: change control, status and bad news, risk and the RAID log, earned value, schedules and vendors. The gaps in part A are the money questions that ask for options (a budget cut, an overrun with a fixed date, P&L), the IT project manager go-live scenarios, and methods asked in practice (running Scrum events, the SDLC).
- Implementation (part B) is covered for scope fights, discovery, data checks and customer handling, mostly in the solutions guides. The gaps are testing (test plans, UAT with open defects, parallel runs), a worked onboarding plan for the role-play, and the about-you questions that candidates reported (book of business, how your work was measured).
- Capital projects and the owner's side (part C) is the weakest part: 9 of 23 Covered. Change orders, cost reports and bid leveling are covered. Owner's representatives, MEP, closeout, an operating hotel, change order entitlement, contract review and contractor notices are missing or shallow.
- Reach matters as much as content. Go-live, cutover and hypercare material sits in the solutions guides (`design#golive`, `design#migrate`, `se#impl`), which IT project manager readers (role `pm`) are not sent to. Capital projects titles route to the program manager family in `site/data/paths.js`, whose study sheets do not list the subjects `changes` or `delay`, so the change order and delay sections are in the `pm` guide but not on the study sheets those readers follow.

## Method

Inputs: `pm-implementation-questions.md` (P01 to P82 dated, undated lists, topic rollup, 19 follow-up chains), `depth-standards-and-postings.md` (depth levels 1 to 5), `00-site-inventory-before.md` (all in this folder).

Site files read: `site/data/guide/pm.js` (every section), `site/data/guide/solutions.js` (`sol-cs`, `sol-disc` and others), `site/data/interview/se-*.js` (`impl`, `integration`, `delivery`, `discovery`, `pilot`, `value`, `sales` and the rest), `site/data/interview/design-*.js` (`migrate`, `golive`, `security`, `files`, `idempotency` and others), `site/data/guide/posting-skills.js` (`psk-advise`, `psk-tools`), `site/data/guide/analyst.js` (`ana-ba`, `ana-case`), `site/data/guide/dc-capacity.js` (`dcc-proc`, `dcc-bids`), `site/data/guide/dc-tech.js` (`it-apps`), `site/data/subjects.js`, `site/data/paths.js` (for reach only), and full-text searches of every guide and interview file, all 1,690 quiz questions, 331 exercises, 2,065 term cards, 136 behavioral prompts and 55 choice drills.

Scores:
- **Covered**: the site answers the question at the depth asked (depth levels from `depth-standards-and-postings.md`), including the follow-ups the chains name.
- **Shallow**: the topic is on the site, but not at that depth, or a chain's follow-ups are not answered.
- **Missing**: nothing on the site answers it.

Rules used:
- The best item anywhere on the site was scored, whatever its role. Roles in brackets after an item show who it is written for, when that is not `pm`. Where the item sits outside what that job family is sent to, the row says so.
- The 16 rows of kind "behavioral" in the bank were scored against prompts in `behavioral.js` and are marked "(behavioral)". Guide text is named where it gives content, but it does not raise a behavioral score.
- "(cand.)" after an id marks the 19 candidate reports. All other dated rows are vendor lists, a hiring-team guide or a recruiting firm guide.
- A row whose case content was not reported (P43, P64) was scored on whether the site teaches the case method for that kind of role.
- No test item is quoted. Quiz, exercise and prompt ids are given instead.

Notation: `pm-risk` "Change control" is a study guide section and block heading; `se#impl` is a topic of an interview guide; quiz ids look like `plan-12`, exercise ids like `pm-j01`, prompt ids like `pm-s02`; term cards are named "term `hypercare`".

## 1. Dated rows

### Part A: running a project (P01 to P35)

| Id | Short question | Topic | Best site item | Score | What is missing |
|---|---|---|---|---|---|
| P01 | How you evaluated and chose a tool or technology | Tools and technology choices | `pm-vendors` "Evaluating bids on more than price"; `dcc-m01` [dc-capacity]; `se#pilot` [solutions] | Shallow | Weighted scoring and proofs of concept exist for bids and sales tests; no item on choosing a tool (criteria, trial, total cost, adoption) and no story prompt |
| P02 | A time you used technology to improve a process | Tools and technology choices | `pm-s08`; `dcc-b21` [dc-capacity] | Covered (behavioral) | Nothing material: the prompts ask for the old cost, adoption and the measured saving |
| P03 | Scope changed a lot midway; how you handled it and kept people informed | Scope and change | `pm-risk` "Change control"; `pm-stakeholders` "Saying no or negotiating scope"; `pm-r02`; quiz `stake-09` | Covered | Nothing material |
| P04 | Fast delivery against regulatory requirements and data quality controls | Regulatory and compliance | `pm-j07` (keep a control, offer a faster path) | Shallow | No item on controls in a delivery plan: control owners, evidence, sign-off gates, data quality checks |
| P05 | Methods to keep milestones on time and in budget | Tracking and reporting | `pm-cost` "Formulas"; `pm-capex` "Track the budget every month"; `pm-stakeholders` "Status report structure" | Covered | Nothing material |
| P06 | Giving a stakeholder bad news about a delay | Tracking and bad news | `pm-s02`; `pm-stakeholders` "Say it in 60 seconds" (a milestone will slip); `pm-j03` | Covered (behavioral) | Nothing material |
| P07 | A fixed plan against agile, and scope creep in each | Methods | `pm-delivery` "Predictive, adaptive or hybrid" and its 60-second answer; `pm-risk` "Change control"; `pm-j04`; quizzes `deliv-01`, `deliv-02` | Covered | Scope control in agile and in a fixed plan sit in three items, never side by side |
| P08 | Walk through the Scrum events and how you run them | Methods | `pm-delivery` "Scrum events" (Less important); quizzes `deliv-03` to `deliv-05` | Shallow | Purposes and timeboxes only; nothing on how to run each event (inputs, agenda, output, the PM's part) and no 60-second answer |
| P09 | Managing an onshore and an offshore team at once | Teams and resources | none (nearest: `pm-stakeholders` "Communication plan") | Missing | Time zones, overlap hours, hand-offs of work between locations and written daily updates are not on the site |
| P10 | Keeping milestones when you depend on subcontractors | Schedule and vendors | `pm-planning` "Lags, leads and external work"; `pm-vendors` "Scorecards, late suppliers and single sources"; `pm-j01`; quiz `vend-10` | Covered | Nothing material |
| P11 | Following federal cybersecurity rules; which security and compliance checks go into the plan | Regulatory and security | `design#security` [solutions]; term `fedramp` [solutions] | Shallow | Only a customer security review of a design; no federal rules beyond one term card, no security tasks or gates in a project plan, nothing in `pm` |
| P12 | A written essay of about 500 words on fit | Experience and fit | `all-b04` (why this job) | Shallow (behavioral) | The content of a why-us answer exists; no written fit essay practice (structure, length, proof points) |
| P13 | Your experience with government contracts | Experience and fit | no prompt; `pm-vendors` uses FAR examples | Missing (behavioral) | No prompt or frame for answering with little federal experience: contract types, task orders, deliverables, past performance ratings |
| P14 | The budget is cut in the middle of the project | Budget | `pm-stakeholders` "Saying no or negotiating scope"; `pm-risk` "Change control" | Shallow | No worked answer for a cut: rank scope by value, say what stops, re-baseline through change control, name the new risks |
| P15 | What you do after the project misses a milestone | Schedule slips | `pm-stakeholders` 60-second answer (a milestone will slip); `pm-delay` "Recover the time"; `pm-j03` | Covered | Nothing material |
| P16 | Stakeholders whose expectations conflict with the timeline | Stakeholders | `pm-stakeholders` "Saying no or negotiating scope" and "Influence without authority and team conflict"; `pm-w02`; quiz `stake-09` | Covered | Nothing material |
| P17 | A recovery plan for a project behind and over budget, tracked with earned value | Schedule and budget recovery | `pm-cost` "Worked example: earned value" and "Other EAC forms and TCPI"; `pm-delay` "Recover the time"; `pm-m02` | Covered | The trade-off of crashing when already over budget is implied, not stated |
| P18 (cand.) | The panel describes its problems; how would your experience help | Stakeholders and fit | `pm-hiring` "Three kinds of question" and its 60-second answer (taking over a running project); `pm-r01` | Shallow | No item on answering a panel's live problem: two or three questions, one matched past story, one first step |
| P19 | Stakeholder pushback when the timeline is at risk | Stakeholders | as P16; `pm-w02`; quiz `stake-05` | Covered | Nothing material |
| P20 | How you track and report project health, and which metrics | Tracking and reporting | `pm-stakeholders` "Status report structure" and "Sample weekly status"; `pm-cost` "Choosing KPIs"; quiz `cost-06` | Covered | Nothing material |
| P21 (cand.) | How would your teammates describe you | Experience and fit | `all-b02` (tell me about yourself); `all-b03` (weakness) | Shallow (behavioral) | No prompt for how others see you: three words, one example each, one honest point to improve |
| P22 (cand.) | How you manage risks on a project (chain 6) | Risks and issues | `pm-risk` 60-second answer; `pm-s07`; `pm-w03`; `pm-m04` | Covered | Chain 6's last step (what you would do better) is not in `pm-s07`'s checks; the subject `stories` covers lessons in general |
| P23 | Explain the SDLC and how it applied to your last project | Methods | `pm-delivery` "Program, project and life cycle" | Shallow | SDLC is not named; its phases and where testing and release gates sit are not explained |
| P24 | How you manage profit and loss on a project | Budget | `pm-changes` "Cash flow, billing and retainage"; `pm-cost` "Formulas" | Shallow | No revenue side: margin, billable hours and utilization, change orders as revenue, margin erosion |
| P25 | One schedule when vendor, IT and business timelines differ | Schedule | `pm-delivery` "A release plan across several teams" and "Milestone gates in a hybrid program"; `pm-planning` "Lags, leads and external work"; quiz `deliv-10` | Covered | Nothing material |
| P26 | What goes into a cutover plan; go-live or rollback; go or no-go; hypercare | Go-live | `design#migrate`, `design#golive` [solutions]; terms `cutover`, `hypercare`; `sef-j04`, `sef-r03` [solutions]; quizzes `plan-12`, `stake-06` | Covered | Only in the solutions guides; IT project manager readers (role `pm`) see only two RACI quiz items |
| P27 | Judging whether an engineer's three-week estimate is sound | Estimating | `pm-planning` "Estimating" (Less important) and "Three-point (PERT) estimate"; `pm-j06` | Shallow | No checklist for testing an estimate you are given: what is in and out, assumptions, past actuals, a range, who estimated |
| P28 | Keeping a RAID log useful; a risk against an issue | Risks and issues | `pm-risk` "The RAID log" and "What goes in each part"; quiz `risk-01`; `pm-w03` | Covered | Nothing material |
| P29 | A vendor keeps missing deliverables | Vendors | `pm-vendors` "Scorecards, late suppliers and single sources"; `pm-j01`; quiz `vend-10`; `pm-s06`; `dcc-r02` [dc-capacity] | Covered | Nothing material |
| P30 | UAT starts Monday and many defects are open | Testing and UAT | `ana-ba` "Requirements in practice" [analyst]; term `user-acceptance-test`; `sef-j04` [solutions] | Shallow | No UAT entry and exit criteria, no defect triage by severity, no options (start part of UAT, add fix capacity, move the date) |
| P31 | The key integration engineer resigns two weeks before go-live | Go-live | `design#migrate` (one line: record the person who knows it) [solutions]; `pm-j02` | Shallow | No worked answer: knowledge transfer during notice, backfill from the vendor, re-check the go-live criteria, key-person risk logged earlier |
| P32 | On schedule but over budget, and the sponsor holds the date | Budget | `pm-cost` "Formulas", "Contingency reserve and management reserve" and its trap; quiz `cost-05` | Shallow | Forecasting the overrun is covered; the options with numbers (contingency, cut or phase scope, more funds) and a recommendation are not |
| P33 | The service desk is flooded with tickets after go-live | Go-live and hypercare | term `hypercare`; `design#golive` (handover) [solutions] | Shallow | No hypercare plan: a named team, ticket categories, a daily review of top causes, notes on known issues, exit criteria |
| P34 | How you won over end users who resisted a new system | Onboarding and adoption | `pm-s08`; `sef-p06` [solutions] | Shallow (behavioral) | Adoption is one check inside a simplify prompt; no prompt on resistance (why, involving users early, champions, training, measured use) |
| P35 | Which project tools you used and how (MS Project, Excel, Jira, Smartsheet) | Tools | `pm-p6` (baseline, critical path in P6); `psk-tools` "Jira and Confluence" (Less important); `dcc-analysis` [dc-capacity] | Shallow | MS Project and Smartsheet are not on the site; nothing maps baselines and the critical path to MS Project, or sprints to a Jira board |

### Part B: implementation roles (P36 to P59)

| Id | Short question | Topic | Best site item | Score | What is missing |
|---|---|---|---|---|---|
| P36 (cand.) | What goes into a test plan; a test plan or a test strategy (chain 1) | Testing | `it-apps` "What the posting asks for" (testing an HR or payroll change) [support]; `ana-ba` UAT and traceability [analyst]; quiz `ana-ba-06` | Shallow | No test plan contents (scope, approach, environments, entry and exit criteria, roles, defects); chain 1's follow-up, plan against strategy, is not answered |
| P37 (cand.) | How you approach gathering requirements | Discovery and requirements | `ana-ba` "Requirements in practice" [analyst; linked from subject `pm-agile`]; `psk-advise` "Workshops and statements of work" [solutions, support]; `se#discovery` | Covered | Nothing material |
| P38 (cand.) | Describe an implementation you worked on | Onboarding | `sef-p06` [solutions]; `pm-s01`; `se#impl` stage table | Covered (behavioral) | Nothing material |
| P39 (cand.) | Present an onboarding plan in a role-play with the interviewer as the customer (chain 3) | Onboarding | `se#discovery`; `se#impl` (its checks: a one-page plan, present in 10 minutes); `sol-cs` "The lifecycle after the sale" | Shallow | Discovery first is covered; no worked onboarding plan to present (phases, milestones, owners, risks, meeting rhythm, escalation) |
| P40 (cand.) | Walk through the onboarding process you run now | Onboarding | `sef-p06` [solutions]; `sol-cs` lifecycle | Shallow (behavioral) | No prompt for your own process step by step, and no frame for mapping your work onto a process like GitLab's |
| P41 (cand.) | How big a book of business or ARR you managed | Metrics and scale | none (`sol-cs` defines ARR) | Missing (behavioral) | No frame for stating your real scale in your own units: projects, users, data volume, money touched |
| P42 (cand.) | How your performance was measured in your last role | Metrics and scale | none | Missing (behavioral) | No prompt; nothing on naming the measures you were held to and where you stood |
| P43 (cand.) | A case study walkthrough after a culture-fit talk | Cases | `ana-case` "How to run a case" [analyst]; `se#impl` checks; `se#takehome` | Covered | The case content was not reported, so only the method could be checked |
| P44 (cand.) | Your experience; then what if things did not go as planned (chain 2) | Experience | `all-b02`; `pm-s02`; `pm-delay` "Report it" | Covered | Nothing material |
| P45 (cand.) | A challenge you overcame | Experience | `dcc-b16` [dc-capacity]; `pm-s02`, `pm-s09` | Covered (behavioral) | Nothing material |
| P46 (cand.) | The hardest part of your last role and how you overcame it | Experience | `all-b01` (a layoff and a new kind of job); `pm-s10` | Covered (behavioral) | Nothing material |
| P47 | A client will not send payroll data on time | Client data | `se#impl` (follow-up on a customer who does not send the data); `sol-j07` [solutions] | Covered | Nothing material |
| P48 | Your SQL or XML experience on projects | Client data | `ana-sql` [analyst]; subject `sql`; term `data-migration-validation`; quiz `sql-03` | Shallow | SQL is well covered; XML for data files (elements, attributes, a schema check, finding a value) is explained nowhere |
| P49 | Choose a Workday integration tool (EIB, Core Connectors, Studio, APIs) and explain trade-offs (chain 18) | Integrations | `design#files`, `design#batch` [solutions]; `se#integration` | Shallow | File against API and batch against events trade-offs exist; Workday's tools are not on the site |
| P50 | Configure or troubleshoot a payroll, benefits or talent module; support a parallel payroll run | Configuration | term `parallel-run`; `design#migrate` table (both systems side by side); `it-apps` payroll test answer [support] | Shallow | No item on configuring an HR or payroll module, or on running a parallel payroll (what to compare, tolerance, who signs) |
| P51 | A client pushes back on the workflow configuration you recommended | Configuration | `psk-advise` "The customer asks for something that is a bad idea"; `design#pushback` | Covered | Nothing material |
| P52 | Change a price or other metadata without breaking historical reports | Client data | `dai-mod` "Slowly changing dimensions" [data-ai, bi-ae]; `ana-bi` [analyst]; quiz `mod-14` | Covered | Only in data guides, which the implementation sheets do not list |
| P53 | The client is behind on data validation before go-live; running UAT and parallel testing | Testing and UAT | `sef-m02`, `sef-s04` [solutions]; term `data-migration-validation`; `se#impl` checks; `sol-j07` | Shallow | Data checks are strong; running UAT and a parallel test is at term level only (who tests, scripts, sign-off, how long to run both) |
| P54 | Ambiguous requirements from stakeholders | Discovery and requirements | `pm-s10`; `ana-ba` [analyst]; `se#decomp` | Covered | Nothing material |
| P55 | A gap analysis against a client's existing financial system | Discovery and requirements | `ana-ba` (as-is and to-be process maps) [analyst] | Shallow | Fit-gap analysis is not named or shown: list the requirements, mark each fit, configure, workaround or gap, then decide |
| P56 | In week three the customer asks for work outside the scope | Scope | `psk-advise` "The customer wants more than the contract covers"; `se#delivery` sample answer; `sol-j09` | Covered | Nothing material |
| P57 | The customer says sales promised a feature that does not exist | Scope | `se#impl` first-week answer (read what was sold, ask what was promised); `se#sales`; `sol-w04`; `psk-advise` "A big customer demands a feature" | Covered | Nothing material |
| P58 | A go-live that went badly | Go-live | `sef-p05` [solutions]; `pm-s09` | Covered (behavioral) | Nothing material |
| P59 | Getting customers to use the product after go-live; handing off to support and account management | Onboarding and adoption | `sol-cs` "The lifecycle after the sale" and "Success plans, cadence calls, and EBRs"; `design#golive` handover; term `hypercare` | Covered | Nothing material |

### Part C: capital projects and the owner's side (P60 to P82)

| Id | Short question | Topic | Best site item | Score | What is missing |
|---|---|---|---|---|---|
| P60 (cand.) | Have you dealt with owner's representatives on your project | Owner's side | none (quiz `cost-11` only uses the term) | Missing | The owner's representative, the owner, designer and contractor roles, and who signs pay applications and change orders are not explained |
| P61 (cand.) | What you know about MEP systems | Building systems | `pm-datacenter` "The power chain"; `dcc-power`, `dcc-cooling` [dc-capacity] | Shallow | Data center power and cooling are deep; MEP is not named, and building HVAC, plumbing, fire protection and controls are absent |
| P62 (cand.) | How you handle client relations | Stakeholders | `p05` [solutions, support]; `pm-s11`; `pm-stakeholders` "Communication plan" | Covered (behavioral) | Nothing material |
| P63 (cand.) | Present an ongoing or past project to two senior staff | Cases and presentations | `pm-w04`; `se#present`; subject `project` | Covered | Nothing material |
| P64 (cand.) | Work a case and present it at an assessment centre | Cases and presentations | `ana-case` [analyst]; `se#impl` checks [solutions] | Shallow | No practice case for a construction or property project: a programme, a budget and a risk list to analyze and present |
| P65 | How you manage a change order: request, evaluation, approval, budget (chain 7) | Change orders | `pm-changes` "From event to change order", "The change log", "The monthly cost report"; quizzes `pr-06`, `cost-11` | Covered | Nothing material for the opening question; chain 7's exercise is P66 |
| P66 | Review exercise: evaluate two pending change orders | Change orders | `pm-changes` "From event to change order" (its "Price it" step) | Shallow | No exercise and no review checklist: already in scope, who caused it, notice, backup, rates and markups, days claimed |
| P67 | Telling the hotel General Manager the project is late | Bad news | `pm-stakeholders` 60-second answer (a milestone will slip); `pm-w01`; quiz `stake-04` | Covered | The skill is covered; the hotel angle (rooms out of service, guests, revenue) is not |
| P68 | A finished phase does not meet the brand's standards | Quality and brand | `pm-vendors` "Submittals, change orders and acceptance"; choice drill `pm-p04` | Shallow | Brand standards, brand inspections and a rework plan that protects the opening date are not covered |
| P69 | Pausing construction for a guest event or a jump in occupancy | Operating hotel | none (nearest method: `pm-delay` "Recover the time") | Missing | Work in an operating building is absent: phasing around occupancy, quiet hours, rooms out of order, the cost of a pause |
| P70 | Unexpected site conditions push the project over budget | Budget and change | `pm-changes` "From event to change order"; `pm-cost` "Contingency reserve and management reserve"; `pm-capex` "Capital approval" | Covered | The differing site conditions clause is not named |
| P71 | Build a baseline schedule for a substation project | Schedule | `pm-planning` 60-second answer (building a schedule); `pm-p6` "The parts of a P6 project"; `pm-dcbuild` "What drives the schedule" | Covered | Utility outage windows and permits are absent; the method is covered |
| P72 | Tracking money so the contingency is not spent too early | Budget | `pm-cost` "Contingency reserve and management reserve" and its trap | Shallow | No method for tracking contingency drawdown against progress and retired risks, or rules for who may release it |
| P73 | Reviewing a contractor's bid; red flags (bid leveling) | Bids | `dcc-proc` "Comparing bids: leveling, total cost and scorecards"; `dcc-bids` "The bid cycle, from requisition to award" [dc-capacity]; quizzes `pr-04`, `pr-17`; `pm-vendors` "Evaluating bids on more than price" | Covered | A bid far below the others and front-loaded pricing are not listed as red flags |
| P74 | A change order for unforeseen field conditions: is it valid | Change orders | `pm-changes` "Price it" step; `pm-vendors` "Submittals, change orders and acceptance" (written notice); quiz `vend-09` | Shallow | No entitlement test: does the condition differ from the contract documents, was notice given before it was disturbed, what records prove it |
| P75 | A change order the client did not want to hear (chain 9) | Change orders | `pm-s02`; `dcc-b03` [dc-capacity]; `pm-changes` "The change log" | Shallow (behavioral) | No prompt for it; chain 9's steps (the client refuses to sign, one you lost) are not answered |
| P76 | Running closeout so the last month is not a fire drill (chain 10) | Closeout | none (terms `retainage` [dc-capacity]; "turnover" in `pm-dcbuild`) | Missing | Closeout is absent: punch list, manuals and warranties, as-built drawings, final lien waivers, release of retention, final payment |
| P77 | A monthly cost projection, cost to complete (chain 11) | Budget | `pm-changes` "The monthly cost report", "Worked example: one cost code" and its 60-second answer; quiz `cost-12` | Covered | "Fade" (a falling margin) is not named; when to tell leadership rests on `pm-capex` variance thresholds |
| P78 | The slab is two weeks late; your next week (chain 12) | Schedule slips | `pm-delay` "Measure the impact: a time impact analysis", "Recover the time", "Report it" | Shallow | Chain 12's steps on absorbing or claiming a delay, and on keeping the superintendent owning the recovery, are not covered |
| P79 | Keeping a client confident on a troubled job (chain 13) | Bad news | `pm-stakeholders` "Writing for executives" and its trap; `pm-j03`; `pm-w01`; quiz `stake-05` | Covered | Rebuilding trust after a real miss is thin |
| P80 | A quality failure reached the owner before you caught it (chain 14) | Quality | `pm-s09`; quiz `vend-08` | Shallow (behavioral) | QA and QC checks, inspections, the submittal log and punch lists are not on the site |
| P81 | How you read a contract before you agree to deliver it (chain 16) | Contracts | `pm-vendors` "Contract types and who carries the risk", "What a statement of work contains"; `dcc-proc` "Contract terms on equipment and construction buys" [dc-capacity] | Shallow | No contract risk review: scope and exclusions, notice periods, liquidated damages, indemnity, limits of liability, payment and retention terms |
| P82 | Pushing a subcontractor who is behind without losing the relationship (chain 15) | Contractors | `pm-s06`; `pm-j01`; `pm-vendors` "Scorecards, late suppliers and single sources"; term `back-charge` [dc-capacity] | Shallow | The escalation path (recovery schedule, written notice, notice to cure, backcharge) and what to document are missing |

## 2. Undated and older items (not counted with the dated rows)

Each distinct question in the undated lists of the bank is one item. Source: C = candidate report (Glassdoor, Indeed or Medium, search summary), M = a summary that mixed Glassdoor and a vendor, V = vendor or guide, W = weak (user flashcards or a forum). Two listed items are not scored: the Cushman and Wakefield senior project manager entry gives no question, and the Turner and Townsend "most complex project" item is first-pass row 62.

### Part A undated

| Id | Short question | Src | Best site item | Score | What is missing |
|---|---|---|---|---|---|
| UA01 | Advise a bank building a mobile app; what problems to expect (Capital One PMDP) | C | `ana-case` "How to run a case" [analyst] | Shallow | Case method only; no PM case on an app build (security, rules, release, adoption) |
| UA02 | A time your team worked with another team | C | `pm-s03`; `p09` [solutions, support] | Covered (behavioral) | Nothing material |
| UA03 | A break-even case with percentages | C | `ana-case` (break-even, payback) [analyst, bi-ae] | Covered | Not in the pm sheets |
| UA04 | Managing a project with ambiguous requirements | M | `pm-s10`; `se#decomp` | Covered | Nothing material |
| UA05 | Relaunch a failing product into a difficult market | M | `ana-case` [analyst] | Shallow | No product or market case |
| UA06 | Evaluate the market for a new credit card (chain 8: factors; competitors) | M | `ana-case` 60-second answer (cash-back card) [analyst] | Shallow | Chain 8's competitor step is not answered |
| UA07 | Return on a proposed marketing campaign (chain 8: assumptions; risks) | M | `ana-case`; `se#value` | Covered | Nothing material |
| UA08 | Managing a project in an unstable, fast-changing setting | C | `pm-delivery` "Predictive, adaptive or hybrid"; `pm-s10` | Covered | Nothing material |
| UA09 | How you managed teams | C | `pm-s12` | Shallow (behavioral) | No prompt on leading people day to day |
| UA10 | Pushing a change through several departments | C | `pm-s03`; `pm-stakeholders` "Influence without authority and team conflict" | Covered | Nothing material |
| UA11 | Prioritization, roadmaps and Jira | C | `pm-delivery` (backlog ordering); `psk-tools` Jira | Shallow | No roadmap item |
| UA12 | Project management for cloud projects | C | `design#app`, `design#migrate` [solutions] | Shallow | No PM view of a cloud project (environments, cost, security review, cutover) |
| UA13 | How you prioritize your tasks | C | `dcc-b15` [dc-capacity]; `sup-b03` [support]; `sol-r02` | Covered (behavioral) | Nothing material |
| UA14 | A time you handled a difficult situation | C | `pm-s02`; `dcc-b16` | Covered (behavioral) | Nothing material |
| UA15 | Puzzle-style questions | C | `design#numbers`; `se#algo` [solutions] | Shallow | Nothing for logic or estimation puzzles in PM rounds |
| UA16 | Why this employer | C | `all-b04` | Covered (behavioral) | Nothing material |
| UA17 | Qualities of a strong PM; your management style | C | `all-b02` | Shallow (behavioral) | No prompt on your style with an example |
| UA18 | Walk me through your experience | C | `all-b02`; `pm-w04` | Covered | Nothing material |
| UA19 | How you work with key stakeholders | C | `pm-stakeholders` | Covered | Nothing material |
| UA20 | Managing the risk of a change to your project | W | `pm-risk` "Change control" | Covered | Nothing material |
| UA21 | Handling scope, a budget and leading teams (Senior title) | C | `pm-risk`; `pm-capex`; `pm-s12` | Shallow | Leading teams is thin |

### Part B undated

| Id | Short question | Src | Best site item | Score | What is missing |
|---|---|---|---|---|---|
| UB01 | Your experience with REST APIs (Stripe, chain 4) | C | `se#integration`; subject `api` | Covered | Nothing material |
| UB02 | Postman exercise building a customer profile; a broken API (chain 4) | C | `se#integration`; `sup-web-browser` (Postman and CORS) [support]; `sup-s15` | Covered | Nothing material |
| UB03 | What you do when a deadline will not be met | C | `pm-s02`; `pm-stakeholders` 60-second answer | Covered | Nothing material |
| UB04 | A client issue; how you responded; how it was resolved (chain 5) | C | `p05`; `sup-b01` [support] | Covered (behavioral) | Nothing material |
| UB05 | Describe your project management skills | C | `pm-s01`; `pm-w04` | Covered | Nothing material |
| UB06 | A client needed work outside the scope | C | `psk-advise` | Covered | Nothing material |
| UB07 | A customer when a good outcome is not possible | C | `p06`; `psk-advise` | Covered (behavioral) | Nothing material |
| UB08 | Your implementation process (older) | C | `se#impl` | Covered | Nothing material |
| UB09 | A written XML test (format) | C | none | Missing | No XML practice |
| UB10 | Working in pre-sales and scoping an SOW | C | `psk-advise` "Workshops and statements of work" | Covered | Nothing material |
| UB11 | How well you know the Salesforce platform | C | `revops` CRM topics; product quizzes on Outreach and Salesforce | Shallow | No Salesforce platform basics |
| UB12 | Making a request impossible to submit twice (older) | C | `design#idempotency` | Covered | Nothing material |
| UB13 | Present a project plan from a test scenario (Veeva) | C | `se#impl` checks; `sef-r03` | Shallow | As P39: no worked plan |
| UB14 | Overview of the system after working in it, as a mock client meeting | C | `se#demo`; `design#defense` | Covered | Nothing material |
| UB15 | A Workday implementation you led | V | `sef-p06` | Shallow (behavioral) | No Workday content |
| UB16 | A customer demanding scope changes mid-implementation | V | `psk-advise`; `se#delivery` | Covered | Nothing material |
| UB17 | Partnering with a Big 4 implementation team | V | none | Missing | Working beside a systems integrator is absent |
| UB18 | Clean configuration against the customer's practical asks | V | `psk-advise`; `design#productize` | Covered | Nothing material |
| UB19 | Data migration into Workday | V | `design#migrate` | Shallow | No Workday load tools |
| UB20 | How many clients or projects you handle at once | C | none | Missing (behavioral) | No frame for stating your load |
| UB21 | New HR software for a client with a global workforce | V | `design#golive` (phased rollout) | Shallow | No global factors (countries, local pay rules, languages, privacy) |
| UB22 | A group case on a go-live scenario (Epic) | C | `design#golive`; `sef-j04` | Shallow | Working a case with other candidates is not covered |
| UB23 | Explain a process you find interesting | C | `se#teach` | Covered | Nothing material |
| UB24 | A written Java and SQL test; a panel asking a customer's tough questions | C | subject `sql`; `psk-langs`; `se#objections` | Shallow | Java only as "a language you do not use yet" |
| UB25 | Your experience with HR information systems | C | `it-apps` [support] | Shallow | No HRIS basics (employee record, hire to retire, payroll) |
| UB26 | How you would prepare to support a client | C | `sol-j10`; `se#impl` first-week answer | Covered | Nothing material |
| UB27 | Pseudo code and logic questions | C | `se#algo`; subject `code-puzzle` | Covered | Nothing material |
| UB28 | Explain inheritance or pass by reference to a non-programmer | C | `se#teach`; subject `explain` | Shallow | The programming ideas are not explained |
| UB29 | How approval chain priority works (Coupa) | C | none | Missing | Not on the site |
| UB30 | Integrating supplier information management (Coupa) | C | `design#sync` | Shallow | Supplier master data is not covered |
| UB31 | Which modules you have implemented (Coupa) | C | `psk-tools` frame for tools you have not used | Shallow | No module content |
| UB32 | Duplicate customer records in an import (NetSuite) | V | `sef-m02`; `sef-b01`; subject `crm-data` | Covered | Nothing material |
| UB33 | Walk through order to cash | V | `sol-products` (one mention) | Shallow | Order to cash is not explained (procure to pay is, in `dcc-proc`) |
| UB34 | Data migration, workflow testing and ITSM requirements in a ServiceNow rollout | V | `design#migrate`; `it-tickets` [support] | Shallow | No ServiceNow rollout; workflow testing thin |
| UB35 | Convincing leadership to do something it did not want | C | `pm-s04`; `p11` | Covered (behavioral) | Nothing material |
| UB36 | Juggling many projects | C | `dcc-b15`; `sup-b03` | Covered (behavioral) | Nothing material |
| UB37 | A challenging implementation you completed | C | `sef-p06`; `sef-p05` | Covered (behavioral) | Nothing material |
| UB38 | Managing clients during implementations | C | `p05`; `se#impl` | Covered | Nothing material |
| UB39 | Several stakeholders under pressure | C | `pm-stakeholders`; `pm-s03` | Covered | Nothing material |
| UB40 | Migrating millions of records from an old CRM to Salesforce | V | `design#migrate`; `design#crm`; `design#ratelimits` | Covered | Nothing material |

### Part C undated

| Id | Short question | Src | Best site item | Score | What is missing |
|---|---|---|---|---|---|
| UC01 | Compare hard bid, guaranteed maximum price, cost-plus and design-build | V | `pm-vendors` "Contract types and who carries the risk" | Shallow | Construction delivery methods and GMP are absent |
| UC02 | Building and keeping up a project budget | V | `pm-capex`; `pm-changes`; `pm-planning` "Estimating" | Covered | Nothing material |
| UC03 | Overlapping phases on a fast-track job | V | `pm-planning` "Shortening the schedule"; term `fast-tracking` | Shallow | Fast-track construction (early packages before design ends) absent |
| UC04 | Telling a steering committee deadlines were missed (older, Senior title) | C | `pm-stakeholders` | Covered | Nothing material |
| UC05 | The steps from winning a job to billing the owner | C | `dcc-bids` [dc-capacity]; `pm-changes` "Cash flow, billing and retainage" | Shallow | No end-to-end flow |
| UC06 | Bluebeam and On-Screen Takeoff | C | `psk-tools` frame | Shallow | The tools are not described |
| UC07 | Permitting delays nobody expected | C | `pm-delay` | Covered | Nothing material |
| UC08 | Settling a conflict between the contractor and the designer | V | `pm-stakeholders` "Influence without authority and team conflict"; RFI in `pm-changes` | Covered | Nothing material |
| UC09 | An owner's field directive before the cost is agreed | V | `pm-changes` "When work must start before the price is agreed"; quiz `cost-11` | Covered | Nothing material |
| UC10 | Your last closeout, from final walk-through to final payment | V | none | Missing | Closeout absent (as P76) |
| UC11 | Committed costs against budget, and the forecast cost to finish | V | `pm-changes` "The monthly cost report"; `pm-capex` | Covered | Nothing material |
| UC12 | Hotel cap rates against multifamily cap rates | W | none | Missing | Cap rates are not on the site |

## 3. Rollups

### Dated rows by part

| Part | Rows | Covered | Shallow | Missing |
|---|---|---|---|---|
| A: running a project (P01 to P35) | 35 | 16 | 17 | 2 |
| B: implementation (P36 to P59) | 24 | 14 | 8 | 2 |
| C: capital projects and the owner's side (P60 to P82) | 23 | 9 | 11 | 3 |
| Total | 82 | 39 | 36 | 7 |

### Dated rows by source strength

| Source | Rows | Covered | Shallow | Missing |
|---|---|---|---|---|
| Candidate reports | 19 | 9 | 7 | 3 (P41, P42, P60) |
| Vendor or guide lists | 63 | 30 | 29 | 4 (P09, P13, P69, P76) |
| of which vendor lists | 45 | 24 | 18 | 3 |
| of which hiring-team guide (P25 to P34) | 10 | 4 | 6 | 0 |
| of which recruiting firm guide (P75 to P82) | 8 | 2 | 5 | 1 |

### Dated rows by part and source

| Part | Candidate: Covered / Shallow / Missing | Vendor or guide: Covered / Shallow / Missing |
|---|---|---|
| A | 1 / 2 / 0 (3 rows) | 15 / 15 / 2 (32 rows) |
| B | 6 / 3 / 2 (11 rows) | 8 / 5 / 0 (13 rows) |
| C | 2 / 2 / 1 (5 rows) | 7 / 9 / 2 (18 rows) |

### Behavioral rows (kind "behavioral", scored against `behavioral.js`)

16 rows: 7 Covered (P02, P06, P38, P45, P46, P58, P62), 6 Shallow (P12, P21, P34, P40, P75, P80), 3 Missing (P13, P41, P42). Two of the three Missing are candidate reports.

### Undated items (kept apart)

| Part | Items | Covered | Shallow | Missing |
|---|---|---|---|---|
| A | 21 | 12 | 9 | 0 |
| B | 40 | 23 | 13 | 4 |
| C | 12 | 6 | 4 | 2 |
| Total | 73 | 41 | 26 | 6 |

By source: candidate 50 items (30 Covered, 17 Shallow, 3 Missing); mixed 4 (2, 2, 0); vendor 17 (8, 7, 2); weak 2 (1, 0, 1).

### Follow-up chains

| Chain | Rows | Follow-ups answered on the site |
|---|---|---|
| 1 FIS, test plan | P36 | No: plan against strategy is not answered |
| 2 Fiserv, not as planned | P44 | Yes |
| 3 HubSpot, role-play | P39 | Partly: discovery yes, the plan itself no |
| 4 Stripe, API rounds | UB01, UB02 | Yes |
| 5 Paylocity, client issue | UB04 | Yes |
| 6 Aced, risk | P22 | Mostly: the lesson step is generic only |
| 7 JLL, change orders | P65, P66 | Opening yes; the review exercise no |
| 8 Capital One, cases | UA06, UA07 | Return chain yes; market chain partly (no competitor step) |
| 9 Change order refused | P75 | Partly: the log yes; refusal to sign and a lost one no |
| 10 Closeout | P76 | No |
| 11 Cost to complete | P77 | Yes, except the word "fade" |
| 12 Slab late | P78 | Partly: impact and notice check yes; absorb or claim and superintendent ownership no |
| 13 Troubled job | P79 | Mostly: rebuilding trust is thin |
| 14 Quality failure | P80 | No: QA and QC checks and punch lists absent |
| 15 Subcontractor behind | P82 | Partly: what to document and a notice to cure no |
| 16 Contracts | P81 | Partly: types and SOW yes; clause fights, missed notice and a risk review no |
| 17 IT PM, on track | P20 | Yes |
| 18 Workday, integration tool | P49 | No |
| 19 IT PM, slipping vendor and options | P28, P29 | Yes (`pm-j01`, `pm-w01`, `pm-w03`) |

The "show me the document" step in chains 9 to 16 and 19: the site has practice for a status report (`pm-w01`), a risk entry (`pm-w03`) and the structure of a change log and a cost report (`pm-changes`). It has no closeout checklist, QA and QC checklist, delay notice, notice to cure, backcharge letter or contract risk review.

## 4. Ranked gap list

Ordered by the number of dated rows with Shallow or Missing scores, most first. Ties are broken by candidate reports, then by tag. Every Shallow or Missing dated row is in exactly one topic (43 rows). Undated items are named for context and not counted.

| Rank | Topic | Rows (candidate) | Ids | Roles | Where it should go | Tag |
|---|---|---|---|---|---|---|
| 1 | Testing, go-live readiness and hypercare | 5 (1) | P30, P31, P33, P36, P53; undated UB22, UB34 | IT project manager, implementation consultant, analyst and specialist | New section `pm-implement` (implementation delivery: test, go live, hand over) for role `pm`, linked from `se#impl`; a judge exercise on UAT with open defects and a quiz on test plan against test strategy | More important |
| 2 | About you: how others see you, how you were measured, your scale, a written fit essay | 4 (3) | P12, P21, P41, P42; undated UB20 | project manager, implementation specialist | New prompts in `behavioral.js` for roles `pm` and `solutions`; a write exercise (suggested `pm-w05`) for a short fit essay | More important |
| 3 | Budget changes: a cut, an overrun with a fixed date, contingency drawdown, P&L | 4 (0) | P14, P24, P32, P72 | project manager (federal, CGI), IT project manager, hospital and capital projects project manager | `pm-cost`: a new block on when the money changes (cut, overrun options, contingency drawdown) and a block on P&L for services projects; one exercise with numbers | More important |
| 4 | Onboarding plan, onboarding process and user adoption | 3 (2) | P34, P39, P40; undated UB08, UB13, UB21 | onboarding specialist, implementation consultant, IT project manager | `se#impl`: a worked onboarding plan for a made-up customer; a prompt on user resistance for `pm` and `solutions` | More important |
| 5 | Change order review and entitlement | 3 (0) | P66, P74, P75 | real estate and construction project manager, owner's side associate | `pm-changes`: a new block on reviewing a change order (is it owed, is the price right) and an exercise with two pending change orders; add subject `changes` to the program manager sheets for capital projects titles | More important |
| 6 | Product-specific configuration and integration (HR and payroll products, XML) | 3 (0) | P48, P49, P50; undated UB09, UB15, UB19, UB25, UB29, UB31 | implementation consultant (Dayforce, Workday) | `se#integration`: a block on file formats (XML and CSV with a schema check); `se#impl`: a block on HR and payroll systems and a parallel payroll; product tool names only if a saved posting names the product | Less important |
| 7 | Contractor notices, contract review and pushing a subcontractor | 3 (0) | P78, P81, P82 | construction project manager (contractor side) | `pm-delay` (notice, absorb or claim) and `pm-vendors` (contract risk review, notice to cure, backcharge) | Less important |
| 8 | Owner's side roles and building systems | 2 (2) | P60, P61 | owner's representative, real estate project manager, capital projects associate (Hilton, by inference) | New section `pm-capital` (the owner's side of capital projects: who is on the project, what each signs, MEP basics, the owner's money controls) | More important |
| 9 | Case and panel rounds for project manager jobs | 2 (2) | P18, P64; undated UA01, UA05, UA06, UA15 | project manager (Fannie Mae, Turner and Townsend) | `pm-hiring`: a new block on cases, presentations and the panel's own problems; one practice case as a `pm` exercise | More important |
| 10 | Compliance, regulatory and security checks in the plan | 2 (0) | P04, P11 | project manager (Capital One regulatory affairs, Peraton); also Tevora and Alarm.com postings | `pm-risk`: a new block on controls and compliance in the plan, or a new section `pm-comply` | More important |
| 11 | Operating hotel limits and brand standards | 2 (0) | P68, P69 | hotel project manager; capital projects associate (Hilton, by inference) | `pm-capital`: a block on work in an open hotel (phasing, brand standards, the General Manager) | Less important (More important before a Hilton capital projects interview) |
| 12 | Closeout and quality control | 2 (0) | P76, P80; undated UC10 | construction project manager; owner's side for final payment | `pm-capital` or `pm-changes`: a closeout block from punch list to final payment; QA and QC under `pm-vendors` | Less important |
| 13 | Methods: running Scrum events, and the SDLC | 2 (0) | P08, P23 | project manager (Accenture Federal, CGI) | `pm-delivery`: deepen "Scrum events" with how to run each; add an SDLC block | Less important |
| 14 | Tools: choosing a tool; MS Project, Smartsheet and Jira in practice | 2 (0) | P01, P35; undated UA11, UC06 | all roles at Booz Allen; IT project manager | `psk-tools`: MS Project and Smartsheet blocks (baseline, dependencies, critical path); `pm-vendors`: choosing a tool | Less important (More important if the posting names MS Project, as Tevora's does) |
| 15 | Checking an estimate you are given | 1 (0) | P27 | IT project manager | `pm-planning` "Estimating" | Less important |
| 16 | Fit-gap analysis | 1 (0) | P55 | business analyst on an implementation | `ana-ba` or `pm-implement` | Less important |
| 17 | Teams in several locations | 1 (0) | P09 | project manager (Accenture) | `pm-stakeholders`: a block on teams in several time zones | Less important |
| 18 | Experience with government contracts | 1 (0) | P13 | project manager (Peraton) | `pm-vendors` (federal contract types and roles) and a behavioral prompt | Less important (More important for federal contractor jobs) |

### Follow-up chains for the More important topics

Where a recorded chain exists it is used and named. Where none exists, the follow-ups are inferred from the bank's pattern (the second question asks for the method or the outcome) or from the scoring notes the bank quotes, and are marked so.

**Rank 1. Testing, go-live readiness and hypercare** (chain 1, Cohesyve's scoring notes as quoted in the bank, and chain 19)
1. Opening (P30): UAT starts Monday and many defects are open. What now? A good answer sorts the open defects by severity against the agreed UAT entry criteria, starts on the clean areas only if the criteria allow, and gives the sponsor two or three options with dates.
2. Follow-up (chain 1): What goes into your test plan, and when would you choose a test strategy instead? A good answer lists the plan's parts for one release (scope, approach, environments, test data, entry and exit criteria, roles, schedule, how defects are handled) and says the strategy is the standing approach across releases. Check the employer's own words for the two, since teams use them differently.
3. Follow-up (scoring notes): What are your go or no-go criteria, and how do you know the rollback works? A good answer has criteria written before the day, one named person who decides, a rehearsed rollback, and the point after which going back loses data.
4. Follow-up (scoring notes, P33): After go-live the service desk is flooded. What is your hypercare? A good answer names the team, sorts tickets by category, reviews the top causes every day, tells users about known issues, and ends hypercare on an agreed rule.
5. Last step (chain 19): show a status report or RAID log you wrote, with sensitive details removed. Practice with `pm-w01` and `pm-w03`.

**Rank 2. About you** (no chain recorded; follow-ups inferred)
1. Opening (P21): How would your teammates describe you? A good answer gives three words, each with one short example.
2. Follow-up: Give me an example of the second one. A good answer is one story with your own part and a number.
3. Follow-up: What would they say you should work on? A good answer names a real point and what you do about it each week, as in `all-b03`.
4. Follow-up (P42, P41): How was your performance measured, and how big was the work you owned? A good answer names the two or three measures you were held to and where you stood, and gives your real scale in your own units (projects, users, data volume) instead of a made-up ARR.

**Rank 3. Budget changes** (chain 19, chain 11, and P72)
1. Opening (P32): The project is on schedule but over budget, and the sponsor wants the date held. A good answer gives the estimate at completion and the variance first, then the cause.
2. Follow-up (chain 19): State the options you would put to the sponsor. A good answer gives two or three options, each with cost, date and risk (use contingency for a known risk, cut or phase scope, ask for funds), and recommends one.
3. Follow-up (chain 11): What do you do when a cost code trends over, and when do you tell leadership? A good answer re-estimates the cost to complete for that code, finds the cause, and reports as soon as the agreed threshold is crossed, not at month end.
4. Follow-up (P72): How do you keep the contingency from being spent too early? A good answer tracks the contingency left against the risk left and the percent complete, releases it only for named risks with an approver, and reports the drawdown every month.

**Rank 4. Onboarding plan and adoption** (chain 3, the JOIN take-home format quoted in the bank, and P34)
1. Opening (P39): Present an onboarding plan for this kind of company; the interviewer plays the customer. A good answer asks discovery questions first: goals, the data, the people, the date that cannot move.
2. Follow-up (chain 3): Now walk through the plan. A good answer shows phases with dates, who does what, one test for each phase, the risks, the meeting rhythm, and when you escalate.
3. Follow-up (JOIN format, questions from a mock customer sponsor): Why does it take eight weeks, and what do you need from my team? A good answer ties the dates to the customer's own tasks (data, access, sign-offs) and names them.
4. Follow-up (P34): The users resist the new system. How do you win them over? A good answer finds why they resist, involves a few of them early, trains on their real tasks, measures use, and fixes the first complaints fast.

**Rank 5. Change order review and entitlement** (chain 7 and chain 9, plus P74)
1. Opening (P65, chain 7): Walk through how you manage a change order. Covered by `pm-changes`.
2. Follow-up (chain 7, P66): Here are two pending change orders. Evaluate them. A good answer checks whether the work is already in the contract scope, who caused it, whether notice was on time, whether the backup is complete, whether quantities, rates and markups follow the contract, and whether the days claimed are supported.
3. Follow-up (P74): One is for field conditions nobody foresaw. How do you check it? A good answer compares the condition with the contract documents and site data, checks that notice came before the condition was disturbed, asks for photos and daily reports, and prices it independently.
4. Follow-up (chain 9): The client refuses to sign. What then? A good answer keeps the record, follows the contract's dispute steps, and, if the work must go on, gets a written directive and tracks the cost from day one (`pm-changes` has the directive part).

**Rank 8. Owner's side roles and building systems** (no chain recorded; follow-ups inferred from the owner's side rows P72, P73 and P65 and the bank's inference that Hilton associates review bids and change orders)
1. Opening (P60): Have you dealt with owner's representatives? A good answer says what an owner's representative does (speaks for the owner, runs the owner, designer and contractor meetings, checks pay applications and change orders) and how you worked with one or a similar role.
2. Follow-up (P61): What do you know about MEP systems? A good answer names the systems (heating and cooling, electrical distribution, plumbing, fire protection, controls), says they carry long-lead equipment and drive inspections and commissioning, and uses data center power and cooling (`pm-datacenter`) as the example.
3. Follow-up (P73): How do you review a contractor's bid? A good answer levels the bids to one scope, lists exclusions, and compares total cost and schedule, as in `dcc-proc`.
4. Follow-up (P72): How do you keep the contingency from going too early? As in rank 3.

**Rank 9. Case and panel rounds** (no candidate chain; the case tasks Free-Work lists, as quoted in the bank)
1. Opening (P64): Here is a case. Work it and present it. A good answer leads with the recommendation, then the facts that drive it, then the risks.
2. Follow-up (Free-Work task): What are the risks in this scenario? A good answer names three specific risks, each with an owner and a response (`pm-risk`).
3. Follow-up (Free-Work task): Draft a high-level plan or a RAID log. A good answer fits phases, milestones, dependencies and the critical path on one page.
4. Follow-up (Free-Work task, P18): Write the status update for senior people, or say how your experience would help with the panel's current problems. A good answer asks one or two clarifying questions, then matches one past story and one first step.

**Rank 10. Compliance, regulatory and security checks in the plan** (no chain recorded; P04 and the Cohesyve version of P11, with inferred follow-ups)
1. Opening (P04): How do you balance fast delivery against regulatory requirements and data quality controls? A good answer treats each control as a requirement with an owner, plans its evidence and sign-off as tasks on the critical path, and finds speed elsewhere.
2. Follow-up (P11, Cohesyve version): Which security and compliance checks go into the plan? A good answer names who owns each control, what evidence it needs, when the review happens, and which gate it blocks.
3. Follow-up (inferred, the `pm-j07` pattern): A stakeholder wants to skip a control to hit the date. A good answer keeps the control, offers a faster path, and takes any exception to the person who owns the risk.
4. Follow-up (inferred, the `sef-m02` pattern): How do you know the data is good enough to ship? A good answer has checks agreed in advance (counts, totals, sample records) and an owner who signs.

## 5. Reach notes

- `site/data/paths.js` sends "Implementation Project Manager" and other implementation titles to the implementation family (role `solutions`), which lists `onboarding`, `design-live`, `plan` and `pm-people`. It sends "IT Project Manager" and "capital projects" titles to the program manager family (role `pm`), whose sheets list `plan`, `pm-risk`, `pm-people`, `stories`, `pm-budget`, `pm-agile`, `vendors`, `capex` and others, but not `changes`, `delay`, `p6`, `onboarding` or `design-live`.
- So two Covered scores rest on items the job family is not sent to: P26 (cutover and go-live, in the solutions guides) for IT project manager readers, and P65, P70, P77 (change orders and cost reports, in `pm-changes`) for capital projects readers. Adding those subjects to the program manager sheets would fix reach without new text.
- `dcc-proc` is on the program manager path after all: the subject `vendors` reads `pm-vendors` and `dcc-proc`, so P73 and the contract terms cited for P81 reach `pm` readers.
- P52 is Covered only in the data guides (`dai-mod`), which the implementation sheets do not list.

## 6. Limits

- The bank's rows rest on search summaries and vendor pages; 63 of the 82 are vendor or guide rows, so the gap counts show what prep sites and interviewer guides expect more than what candidates reported.
- Depth was judged by reading the site text against the depth levels; no quiz was taken and no exercise was run.
- The site was read on 2026-12-23. Other work in progress may change files after this check; the inventory in `00-site-inventory-before.md` matched the sections read here.
- Undated items were split into one item per distinct question by this check; the bank does not number them.

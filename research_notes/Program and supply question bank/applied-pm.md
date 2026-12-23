# Applied: program and project manager guide, pm.js (2026-12-23)

Status: done. Inputs: `coverage-pm-controls.md` (gaps G4 to G8, G11, G12 for C91, G14 to G16, G18, and the data center rows R02, R11, R19 that `applied-supply.md` left open) and `coverage-pm-implementation.md` (Part A gaps that belong in existing `pm.js` sections: ranks 3, 5, 9, 10, 13, 14, 15, 17 and 18, and its reach fix). Every fact new to a section has a source in that section's list, and every source was opened. Every number in a worked example, chain and quiz item was worked out again in Node; the hands-on P6 practice results were checked with a small critical path calculator.

What was not touched: `site/data/guide/pm-rounds.js` (other agent), `site/data/behavioral.js`, `site/data/guide/dc-capacity.js`, `site/data/q/cost.js`, `site/data/q/datacenter.js`, `career-data/`. Where `pm-rounds.js` already answers a question, `pm.js` now names the block there by its title instead of writing it again: the reserve worked example and the Integrated Baseline Review (Cost forecasting, billing and month-end), go or no-go and the failed utility-loss test (Commissioning: test scripts, failed tests and turnover), closeout (The owner's side of capital projects), MEP basics (same section), and users who resist a new system (Implementation delivery: test, go live, hand over).

## 1. Change log

One line per change: file | section id | block heading, check or quiz id | what changed | gap id | kind. "chains" in the gap column means a follow-up chain added because the topic is tagged More important. "impl" means `coverage-pm-implementation.md`; other gap and row ids are from `coverage-pm-controls.md`.

site/data/guide/pm.js | pm-planning | Follow-up chain: critical path | insert after Shortening the schedule | chains (pm-planning More important) | chain
site/data/guide/pm.js | pm-planning | Follow-up chain: accelerating a schedule | insert after Shortening the schedule | chains (pm-planning More important) | chain
site/data/guide/pm.js | pm-planning | Follow-up chain: float | insert after Shortening the schedule | chains (pm-planning More important) | chain
site/data/guide/pm.js | pm-planning | Estimating with no past data | insert after Estimating | G14 (83, C62) | added block
site/data/guide/pm.js | pm-planning | Checking an estimate you are given | insert after Estimating | impl rank 15 (P27) | added block
site/data/guide/pm.js | pm-planning | Re-forecast or re-baseline | insert after Milestones, baselines and change control | G11 (C21, C23, C71) | added block
site/data/guide/pm.js | pm-planning | Follow-up chain: baselines | insert after Milestones, baselines and change control | G11 chain 5 | chain
site/data/guide/pm.js | pm-planning | check: The project is 6 weeks late and the team asks to re-baseline. What do you say? | added check question | - | deepened
site/data/guide/pm.js | pm-planning | check: There are no past data for a new kind of task. How do you estimate it? | added check question | - | deepened
site/data/guide/pm.js | pm-planning | GAO Schedule Assessment Guide (GAO-16-89G) | updated the source note | - | source
site/data/guide/pm.js | pm-planning | GAO Cost Estimating and Assessment Guide (GAO-20-195G) | updated the source note | - | source
site/data/guide/pm.js | pm-planning | Oracle Primavera P6 help: Maintain Baselines dialog box | added source | - | source
site/data/guide/pm.js | pm-planning | Oracle Primavera P6 help: Assign Baselines dialog box | added source | - | source
site/data/guide/pm.js | pm-p6 | Layouts, filters and grouping, step by step | insert after Critical path in P6: float or longest path | G5 (C41) | added block
site/data/guide/pm.js | pm-p6 | Loading resources and cost | insert after Critical path in P6: float or longest path | G5 (C19) | added block
site/data/guide/pm.js | pm-p6 | Earned value inside P6 | insert after Critical path in P6: float or longest path | G5 (C40, C43) | added block
site/data/guide/pm.js | pm-p6 | Other tools: MS Project and the tools around P6 | insert after Critical path in P6: float or longest path | G5 (C42), impl rank 14 (P35), U21, R30 | added block
site/data/guide/pm.js | pm-p6 | (untitled tip) | tip: tools around the schedule, and a tool you have not used | G5 (C42) | deepened
site/data/guide/pm.js | pm-p6 | If they ask whether you had P6 training | insert after Critical path in P6: float or longest path | G5 (C12) | added block
site/data/guide/pm.js | pm-p6 | Follow-up chain: P6 layouts and tools | insert after Critical path in P6: float or longest path | G5 chain 4 | chain
site/data/guide/pm.js | pm-p6 | Getting update data you can trust | insert after Out-of-sequence progress: retained logic or progress override | G6 (C16, R24) | added block
site/data/guide/pm.js | pm-p6 | One update rhythm for many project managers | insert after Out-of-sequence progress: retained logic or progress override | G6 (C17) | added block
site/data/guide/pm.js | pm-p6 | The three-week look-ahead | insert after Out-of-sequence progress: retained logic or progress override | G6 (C29) | added block
site/data/guide/pm.js | pm-p6 | (untitled ul) | untitled block under The three-week look-ahead | G6 (C29) | deepened
site/data/guide/pm.js | pm-p6 | Schedule KPIs to report each update | insert after Out-of-sequence progress: retained logic or progress override | G6 (C20) | added block
site/data/guide/pm.js | pm-p6 | (untitled p) | untitled block under Schedule KPIs to report each update | G6 (C20) | deepened
site/data/guide/pm.js | pm-p6 | A logic revision log | insert after Out-of-sequence progress: retained logic or progress override | G6 (R12) | added block
site/data/guide/pm.js | pm-p6 | Defending your completion forecast | insert after Out-of-sequence progress: retained logic or progress override | G6 (R16, R24) | added block
site/data/guide/pm.js | pm-p6 | Follow-up chain: logic revision and negative float | insert after Out-of-sequence progress: retained logic or progress override | G6 chain 13 (R12 to R14) | chain
site/data/guide/pm.js | pm-p6 | Follow-up chain: after the P6 test | insert after Out-of-sequence progress: retained logic or progress override | G6 (R15, R16) | chain
site/data/guide/pm.js | pm-p6 | Checking a schedule's health | retag less to more | G6, re-tag by frequency | tag change
site/data/guide/pm.js | pm-p6 | Hands-on practice: build, baseline and update a small schedule | appended at the end of the section | G5 hands-on practice | added block
site/data/guide/pm.js | pm-p6 | (untitled) | untitled block under Hands-on practice: build, baseline and update a small schedule | G5 hands-on practice | deepened
site/data/guide/pm.js | pm-p6 | (untitled) | untitled block under Hands-on practice: build, baseline and update a small schedule | G5 hands-on practice | deepened
site/data/guide/pm.js | pm-p6 | (untitled) | untitled block under Hands-on practice: build, baseline and update a small schedule | G5 hands-on practice | deepened
site/data/guide/pm.js | pm-p6 | Key terms | add 2 items (Look-ahead, PPC) | G6 (C29) | deepened
site/data/guide/pm.js | pm-p6 | check: A superintendent reports an activity as 80 percent complete. What do you ask for instead? | added check question | - | deepened
site/data/guide/pm.js | pm-p6 | check: In the hands-on practice, B finishes 2 days late and D started before B finished. What happens to the finish date, and does the retained logic or progress override setting change it? | added check question | - | deepened
site/data/guide/pm.js | pm-p6 | Oracle Primavera P6 help: View menu | added source | - | source
site/data/guide/pm.js | pm-p6 | Oracle Primavera P6 help: Filters dialog box | added source | - | source
site/data/guide/pm.js | pm-p6 | Oracle Primavera P6 user guide: Sort activities | added source | - | source
site/data/guide/pm.js | pm-p6 | Oracle Primavera P6 help: Bars dialog box | added source | - | source
site/data/guide/pm.js | pm-p6 | Oracle Primavera P6 help: Project menu | added source | - | source
site/data/guide/pm.js | pm-p6 | Oracle Primavera P6 help: Maintain Baselines dialog box | added source | - | source
site/data/guide/pm.js | pm-p6 | Oracle Primavera P6 user guide: Schedule a project | added source | - | source
site/data/guide/pm.js | pm-p6 | Oracle Primavera P6 user guide: Enter unit information for resource assignments | added source | - | source
site/data/guide/pm.js | pm-p6 | Oracle Primavera P6 user guide: The Resource Usage Profile | added source | - | source
site/data/guide/pm.js | pm-p6 | Oracle Primavera P6 help: Level Resources | added source | - | source
site/data/guide/pm.js | pm-p6 | Oracle Primavera P6 help: Earned Value tab, Admin Preferences | added source | - | source
site/data/guide/pm.js | pm-p6 | Microsoft Support: Create or update a baseline in Project desktop | added source | - | source
site/data/guide/pm.js | pm-p6 | Microsoft Support: Show the critical path of your project in Project | added source | - | source
site/data/guide/pm.js | pm-p6 | Microsoft Support: Total Slack (task field) | added source | - | source
site/data/guide/pm.js | pm-p6 | Microsoft Support: Set the status date for project reporting | added source | - | source
site/data/guide/pm.js | pm-p6 | Lean Construction Institute: Last Planner System standard work (2023) | added source | - | source
site/data/guide/pm.js | pm-p6 | Deltek Cobra: earned value management software | added source | - | source
site/data/guide/pm.js | pm-p6 | GAO Schedule Assessment Guide (GAO-16-89G) | updated the source note | - | source
site/data/guide/pm.js | pm-cost | Follow-up chain: earned value | insert after Worked example: earned value | chains (pm-cost More important) | chain
site/data/guide/pm.js | pm-cost | Measuring EV honestly | retag less to more | G5 (C43), re-tag by frequency | tag change
site/data/guide/pm.js | pm-cost | When the money changes: a cut, an overrun, the reserve | insert after Contingency reserve and management reserve | impl rank 3 (P14, P32, P72) | added block
site/data/guide/pm.js | pm-cost | Follow-up chain: budget changes | insert after Contingency reserve and management reserve | impl rank 3 chain | chain
site/data/guide/pm.js | pm-cost | Profit and loss on a services project | insert after Choosing KPIs | impl rank 3 (P24) | added block
site/data/guide/pm.js | pm-risk | Putting numbers on risk | insert after Scoring | G18 (row 55) | added block
site/data/guide/pm.js | pm-risk | Follow-up chain: risk | insert after Scoring | G18 (row 55), chains | chain
site/data/guide/pm.js | pm-risk | Controls and compliance in the plan | insert after Escalation thresholds | impl rank 10 (P04, P11) | added block
site/data/guide/pm.js | pm-risk | Follow-up chain: compliance | insert after Escalation thresholds | impl rank 10 chain | chain
site/data/guide/pm.js | pm-risk | check: A risk has a 30% chance of costing $200,000. What is its expected monetary value, and what is it used for? | added check question | - | deepened
site/data/guide/pm.js | pm-risk | PMI Lexicon of Project Management Terms | added source | - | source
site/data/guide/pm.js | pm-risk | GAO Schedule Assessment Guide (GAO-16-89G) | added source | - | source
site/data/guide/pm.js | pm-risk | PMI: PMP Examination Content Outline, July 2026 | added source | - | source
site/data/guide/pm.js | pm-risk | NIST SP 800-37 Rev. 2: Risk Management Framework | added source | - | source
site/data/guide/pm.js | pm-stakeholders | Teams in other time zones and locations | insert after Communication plan | G15 (34, 44, U46), impl rank 17 (P09) | added block
site/data/guide/pm.js | pm-stakeholders | One person: low performance, low morale, resistance or doubt | insert after Influence without authority and team conflict | G4 (41, 93, 97, 98, U60, U61) | added block
site/data/guide/pm.js | pm-stakeholders | (untitled p) | leadership and management style paragraph | G4 (103, U39, C82, C83) | deepened
site/data/guide/pm.js | pm-stakeholders | Follow-up chain: a teammate who underperforms | insert after Influence without authority and team conflict | G4 chain | chain
site/data/guide/pm.js | pm-stakeholders | Ranking competing work | insert after Saying no or negotiating scope | G8 (42, 53, 61, 89) | added block
site/data/guide/pm.js | pm-stakeholders | Follow-up chain: competing priorities | insert after Saying no or negotiating scope | G8 chain (C85) | chain
site/data/guide/pm.js | pm-stakeholders | check: A teammate you do not manage has missed two dates. What is your first step? | added check question | - | deepened
site/data/guide/pm.js | pm-stakeholders | GitLab Handbook: All-remote meetings | added source | - | source
site/data/guide/pm.js | pm-stakeholders | PMI: PMP Examination Content Outline, July 2026 | added source | - | source
site/data/guide/pm.js | pm-delivery | Running each Scrum event | insert after Scrum timeboxes | impl rank 13 (P08) | added block
site/data/guide/pm.js | pm-delivery | (untitled p) | untitled block under Running each Scrum event | impl rank 13 (P08) | deepened
site/data/guide/pm.js | pm-delivery | The system development life cycle | insert after Program, project and life cycle | impl rank 13 (P23) | added block
site/data/guide/pm.js | pm-delivery | Design reviews and the quality plan | insert after Milestone gates in a hybrid program | G16 (7, 16) | added block
site/data/guide/pm.js | pm-delivery | Closing a project or phase | insert after Design reviews and the quality plan | G18 (row 84) | added block
site/data/guide/pm.js | pm-delivery | (untitled p) | untitled block under Closing a project or phase | G18 (row 84) | deepened
site/data/guide/pm.js | pm-delivery | Follow-up chain: choosing and running a method | insert after Predictive, adaptive or hybrid | impl rank 13 chain | chain
site/data/guide/pm.js | pm-delivery | check: What is the difference between verification and validation? | added check question | - | deepened
site/data/guide/pm.js | pm-delivery | NIST glossary: system development life cycle | added source | - | source
site/data/guide/pm.js | pm-delivery | FAR Part 46, Quality Assurance | added source | - | source
site/data/guide/pm.js | pm-delivery | GAO Schedule Assessment Guide (GAO-16-89G) | added source | - | source
site/data/guide/pm.js | pm-delivery | PMI: PMP Examination Content Outline, July 2026 | added source | - | source
site/data/guide/pm.js | pm-delivery | NASA Systems Engineering Handbook 6.7 Technical Assessment | updated the source note | - | source
site/data/guide/pm.js | pm-changes | Reviewing a change order: is it owed, and is the price right | insert after When work must start before the price is agreed | impl rank 5 (P66, P74) | added block
site/data/guide/pm.js | pm-changes | (untitled p) | untitled block under Reviewing a change order: is it owed, and is the price right | impl rank 5 (P66, P74) | deepened
site/data/guide/pm.js | pm-changes | Value engineering when the client wants to cut cost | insert after When work must start before the price is agreed | G18 (C55) | added block
site/data/guide/pm.js | pm-changes | Follow-up chain: reviewing change orders | insert after When work must start before the price is agreed | impl rank 5 chain (P66, P74, P75) | chain
site/data/guide/pm.js | pm-changes | Cash flow, billing and retainage | retag less to more | re-tag by frequency | tag change
site/data/guide/pm.js | pm-changes | check: On a federal job the contractor dug through rock not shown in the soil report and asks for a change order a month later. What do you check first? | added check question | - | deepened
site/data/guide/pm.js | pm-changes | FAR 52.236-2, Differing Site Conditions | added source | - | source
site/data/guide/pm.js | pm-changes | FAR 52.248-3, Value Engineering, Construction | added source | - | source
site/data/guide/pm.js | pm-delay | Measure the impact: a time impact analysis | retag less to more | G18 (C25), re-tag by frequency | tag change
site/data/guide/pm.js | pm-delay | Other delay analysis methods, and concurrent delay | insert after Measure the impact: a time impact analysis | G18 (C25) | added block
site/data/guide/pm.js | pm-delay | (untitled p) | untitled block under Other delay analysis methods, and concurrent delay | G18 (C25) | deepened
site/data/guide/pm.js | pm-delay | Follow-up chain: delay analysis | insert after Measure the impact: a time impact analysis | G18 (C25) | chain
site/data/guide/pm.js | pm-delay | The first days after a trade falls behind | insert after Recover the time | G7 (R08), impl P78 | added block
site/data/guide/pm.js | pm-delay | Follow-up chain: a late delivery on the critical path | insert after Recover the time | G7 (R03, R08) | chain
site/data/guide/pm.js | pm-delay | check: The owner and the contractor each caused a delay in the same weeks, both on the critical path. What does the SCL Protocol call it, and what follows? | added check question | - | deepened
site/data/guide/pm.js | pm-delay | Society of Construction Law: Delay and Disruption Protocol, 2nd edition (2017) | added source | - | source
site/data/guide/pm.js | pm-delay | FAR 52.236-15, Schedules for Construction Contracts | added source | - | source
site/data/guide/pm.js | pm-dcbuild | MEP coordination and clashes | insert after When equipment is late | G7 (R04) | added block
site/data/guide/pm.js | pm-dcbuild | Follow-up chain: a tight interface in a data hall | insert after When equipment is late | G7 chain 17 (R04) | chain
site/data/guide/pm.js | pm-dcbuild | Owner-furnished equipment, from receipt to warranty | insert after When equipment is late | G7 (R07) | added block
site/data/guide/pm.js | pm-dcbuild | Checking a design and judging materials | insert after When equipment is late | G7 (C89) | added block
site/data/guide/pm.js | pm-dcbuild | Follow-up chain: design, procurement and materials | insert after When equipment is late | G7 chain 8 (C89) | chain
site/data/guide/pm.js | pm-dcbuild | Power and cooling: the order of work for a reliability target | insert after When equipment is late | G7 (R02) | added block
site/data/guide/pm.js | pm-dcbuild | (untitled ol) | untitled block under Power and cooling: the order of work for a reliability target | G7 (R02) | deepened
site/data/guide/pm.js | pm-dcbuild | (untitled p) | untitled block under Power and cooling: the order of work for a reliability target | G7 (R02) | deepened
site/data/guide/pm.js | pm-dcbuild | What makes a hyperscale program different | insert after When equipment is late | G7 (C81) | added block
site/data/guide/pm.js | pm-dcbuild | EPC sequencing in the schedule | insert after When equipment is late | G7 (C15) | added block
site/data/guide/pm.js | pm-dcbuild | Procore: Create coordination issues from Clash Manager | added source | - | source
site/data/guide/pm.js | pm-dcbuild | FAR 52.236-21, Specifications and Drawings for Construction | added source | - | source
site/data/guide/pm.js | pm-dcbuild | FAR 52.246-12, Inspection of Construction | added source | - | source
site/data/guide/pm.js | pm-dcbuild | Haskell: campus for a confidential hyperscale technology provider | added source | - | source
site/data/guide/pm.js | pm-datacenter | Follow-up chain: the electrical chain | insert after Redundancy: what each level survives | chains (C75) | chain
site/data/guide/pm.js | pm-procore | Follow-up chain: permissions and setup | insert after When a user cannot see a tool | chains (pm-procore More important) | chain
site/data/guide/pm.js | pm-procore | A mock Procore demo for a construction team | insert after When a user cannot see a tool | G18 (C73) | added block
site/data/guide/pm.js | pm-procore | Procore: About change events | added source | - | source
site/data/guide/pm.js | pm-procore | Procore: Create coordination issues from Clash Manager | added source | - | source
site/data/guide/pm.js | pm-capex | Follow-up chain: capex and the monthly budget | insert after Worked example: a monthly budget view | chains (pm-capex More important) | chain
site/data/guide/pm.js | pm-hiring | Case and panel rounds | insert after Three kinds of question | impl rank 9 (P18, P64) | added block
site/data/guide/pm.js | pm-hiring | Follow-up chain: a case you present | insert after Three kinds of question | impl rank 9 chain | chain
site/data/guide/pm.js | pm-hiring | A 30, 60 and 90 day plan | insert after Say it in 60 seconds | U26, U38 | added block
site/data/guide/pm.js | pm-hiring | (untitled p) | untitled block under A 30, 60 and 90 day plan | U26, U38 | deepened
site/data/guide/pm.js | pm-vendors | Choosing a tool or technology | insert after The vendor lifecycle | impl rank 14 (P01) | added block
site/data/guide/pm.js | pm-dcbuild | (untitled p) | pointer to the go or no-go and failed-test blocks in Commissioning: test scripts, failed tests and turnover | R11, R19 (coordinator extra) | deepened
site/data/guide/pm.js | pm-dcbuild | Follow-up chain: what drives a data center schedule | insert after When equipment is late | chains (pm-dcbuild More important) | chain
site/data/guide/pm.js | pm-dcbuild | Live electrical work during a build or an emergency | insert after Power and cooling: the order of work for a reliability target | G12 (C91), coordinator extra | added block
site/data/guide/pm.js | pm-dcbuild | OSHA 29 CFR 1910.333, Selection and use of work practices | added source | - | source
site/data/guide/pm.js | pm-planning | Follow-up chain: planning from the start | insert after Lags, leads and external work | chains (pm-planning More important), R36 | chain
site/data/guide/pm.js | pm-risk | Follow-up chain: change control and escalation | insert after Escalation thresholds | chains (pm-risk More important) | chain
site/data/guide/pm.js | pm-stakeholders | Follow-up chain: status and decisions | insert after RACI and decision roles | chains (pm-stakeholders More important) | chain
site/data/guide/pm.js | pm-changes | Follow-up chain: the monthly cost report | insert after Cash flow, billing and retainage | chains (pm-changes More important) | chain
site/data/guide/pm.js | pm-vendors | Government contracts, and answering with little federal experience | insert after Contract types and who carries the risk | impl rank 18 (P13) | added block
site/data/guide/pm.js | pm-vendors | FAR 52.236-2, Differing Site Conditions | added source | - | source
site/data/guide/pm.js | pm-vendors | FAR 52.236-15, Schedules for Construction Contracts | added source | - | source
site/data/guide/pm.js | pm-vendors | FAR Part 46, Quality Assurance | added source | - | source
site/data/guide/pm.js | pm-vendors | FAR 52.246-12, Inspection of Construction | added source | - | source
site/data/guide/pm.js | pm-vendors | FAR 52.248-3, Value Engineering, Construction | added source | - | source
site/data/q/planning.js | - | plan-19 | new quiz item | C17 | quiz
site/data/q/planning.js | - | plan-20 | new quiz item | G5 | quiz
site/data/q/planning.js | - | plan-21 | new quiz item | G5 | quiz
site/data/q/planning.js | - | plan-22 | new quiz item | G5 | quiz
site/data/q/planning.js | - | plan-23 | new quiz item | G7 | quiz
site/data/q/planning.js | - | plan-24 | new quiz item | impl rank-15 | quiz
site/data/q/planning.js | - | plan-25 | new quiz item | C25 | quiz
site/data/q/planning.js | - | plan-26 | new quiz item | C25 | quiz
site/data/q/planning.js | - | plan-27 | new quiz item | R04 | quiz
site/data/q/risk.js | - | risk-11 | new quiz item | 55 | quiz
site/data/q/risk.js | - | risk-12 | new quiz item | 55 | quiz
site/data/q/risk.js | - | risk-13 | new quiz item | impl rank-10 | quiz
site/data/q/stakeholders.js | - | stake-11 | new quiz item | G4 | quiz
site/data/q/stakeholders.js | - | stake-12 | new quiz item | G8 | quiz
site/data/q/stakeholders.js | - | stake-13 | new quiz item | impl rank-17 | quiz
site/data/q/delivery.js | - | deliv-11 | new quiz item | G16 | quiz
site/data/q/delivery.js | - | deliv-12 | new quiz item | G16 | quiz
site/data/q/delivery.js | - | deliv-13 | new quiz item | 84 | quiz
site/data/q/delivery.js | - | deliv-14 | new quiz item | impl rank-13 | quiz
site/data/q/delivery.js | - | deliv-15 | new quiz item | impl rank-13 | quiz
site/data/q/vendors.js | - | vend-11 | new quiz item | impl rank-5 | quiz
site/data/q/vendors.js | - | vend-12 | new quiz item | R08 | quiz
site/data/q/vendors.js | - | vend-13 | new quiz item | C55 | quiz
site/data/subjects.js | p6 | q list | added plan-20 plan-21 plan-22 plan-23 | G5, G6 | quiz
site/data/subjects.js | changes | q list | added vend-11 vend-13 | impl rank 5, G18 (C55) | quiz
site/data/subjects.js | delay | q list | added plan-25 plan-26 vend-12 | G18 (C25), G7 (R08) | quiz
site/data/subjects.js | dc-build | q list | added plan-27 | G7 (R04) | quiz
site/data/paths.js | pm family, skills round | less list | added changes and onboarding, each with a reason | impl reach fix | reach
site/data/paths.js | pm family, tech round | less list | added p6 and delay, each with a reason | impl reach fix | reach

## 2. Re-scores

### coverage-pm-controls.md

| Row | Old | New | Site item |
|---|---|---|---|
| 7 | Shallow | Covered | pm-delivery "Design reviews and the quality plan" (entry and success criteria, who attends, the decision record, how often) |
| 16 | Shallow | Covered | pm-delivery "Design reviews and the quality plan" (QA against QC, acceptance criteria, verification and validation, defect tracking); quiz deliv-11, deliv-12 |
| 34 | Shallow | Covered | pm-stakeholders "Teams in other time zones and locations"; quiz stake-13 |
| 41 | Shallow | Covered | pm-stakeholders "One person: low performance, low morale, resistance or doubt", chain "a teammate who underperforms"; quiz stake-11 |
| 42 | Shallow | Covered | pm-stakeholders "Ranking competing work", chain "competing priorities" |
| 44 | Shallow | Covered | as row 34 |
| 53 | Shallow | Covered | pm-stakeholders "Ranking competing work" (new request against repeat bugs), chain "competing priorities"; quiz stake-12 |
| 55 | Shallow | Covered | pm-risk "Putting numbers on risk" (EMV, Monte Carlo, 80th percentile contingency, leading indicators), chain "risk"; quiz risk-11, risk-12 |
| 61 | Shallow | Covered | as row 53 |
| 83 | Shallow | Covered | pm-planning "Estimating with no past data" |
| 84 | Shallow | Covered | pm-delivery "Closing a project or phase"; quiz deliv-13 |
| 89 | Shallow | Covered | as row 42 |
| 93 | Shallow | Covered | as row 41 |
| 97 | Shallow | Covered | pm-stakeholders "One person..." row "People resist a change" |
| 98 | Shallow | Covered | pm-stakeholders "One person..." row "A stakeholder doubts your expertise" |
| 103 (B) | Shallow | Shallow (B) | Guide paragraph on leadership and management style in pm-stakeholders; behavioral rows score only against prompts, and `behavioral.js` is not this session's |
| U21 | Missing | Covered | pm-p6 "Other tools: MS Project and the tools around P6" |
| U26 | Shallow | Covered | pm-hiring "A 30, 60 and 90 day plan" |
| U38 | Shallow | Covered | as U26 |
| U39 | Missing | Covered | pm-stakeholders leadership and management style paragraph (guide text; no prompt) |
| U46 | Shallow | Covered | as row 34 |
| U60 | Shallow | Covered | as row 41 |
| U61 | Shallow | Covered | as row 41 |
| C12 | Shallow | Covered | pm-p6 "If they ask whether you had P6 training" |
| C15 | Shallow | Covered | pm-dcbuild "EPC sequencing in the schedule" |
| C16 | Shallow | Covered | pm-p6 "Getting update data you can trust" |
| C17 | Shallow | Covered | pm-p6 "One update rhythm for many project managers" |
| C19 | Shallow | Covered | pm-p6 "Loading resources and cost" |
| C20 | Shallow | Covered | pm-p6 "Schedule KPIs to report each update" (float erosion, critical path changes, finish trend, BEI, CPLI); quiz plan-21 |
| C21 | Shallow | Covered | pm-planning "Re-forecast or re-baseline", chain "baselines"; quiz plan-19 |
| C23 | Shallow | Covered | as C21 |
| C25 | Shallow | Covered | pm-delay "Other delay analysis methods, and concurrent delay", chain "delay analysis"; quiz plan-25, plan-26 |
| C29 | Shallow | Covered | pm-p6 "The three-week look-ahead" (LCI standard work, PPC); quiz plan-22 |
| C40 | Shallow | Covered | pm-p6 "Earned value inside P6" (P6 EV settings, Deltek Cobra); quiz plan-23 |
| C41 | Shallow | Covered | pm-p6 "Layouts, filters and grouping, step by step" |
| C42 | Shallow | Covered | pm-p6 tip on the tools around the schedule and chain "P6 layouts and tools" (how to answer for a tool you have not used); dashboards only in passing |
| C43 | Shallow | Covered | pm-p6 "Loading resources and cost" and "Earned value inside P6" |
| C55 | Shallow | Covered | pm-changes "Value engineering when the client wants to cut cost"; quiz vend-13 |
| C62 | Shallow | Covered | as row 83 |
| C71 | Shallow | Covered | as C21 |
| C73 | Shallow | Covered | pm-procore "A mock Procore demo for a construction team" |
| C81 | Shallow | Covered | pm-dcbuild "What makes a hyperscale program different" |
| C82 (B) | Missing | Missing (B) | Guide frame added (leadership style paragraph); no prompt, see row 103 |
| C83 (B) | Missing | Missing (B) | as C82 |
| C89 | Shallow | Covered | pm-dcbuild "Checking a design and judging materials", chain "design, procurement and materials" |
| C91 | Shallow | Covered | pm-dcbuild "Live electrical work during a build or an emergency" (OSHA 1910.333 test for live work, its examples, the emergency steps for a program manager). dct-safe itself was not changed |
| R02 | Shallow | Covered | pm-dcbuild "Power and cooling: the order of work for a reliability target" (order of energization, path A then B, cooling early, tie-ins under a method of procedure) |
| R04 | Shallow | Covered | pm-dcbuild "MEP coordination and clashes", chain "a tight interface in a data hall"; quiz plan-27 |
| R07 | Shallow | Covered | pm-dcbuild "Owner-furnished equipment, from receipt to warranty" |
| R08 | Shallow | Covered | pm-delay "The first days after a trade falls behind", chain "a late delivery on the critical path"; quiz vend-12 |
| R11 | Shallow | Covered (by pm-rounds.js) | Answered in pm-commissioning; pm-dcbuild now points to it |
| R12 | Shallow | Covered | pm-p6 "A logic revision log", chain "logic revision and negative float" |
| R16 | Shallow | Covered | pm-p6 "Defending your completion forecast", chain "after the P6 test" |
| R19 | Missing | Covered (by pm-rounds.js) | Answered in pm-commissioning; pm-dcbuild now points to it |
| R24 | Shallow | Covered | pm-p6 "Getting update data you can trust" and "Defending your completion forecast" |
| R30 | Shallow | Covered | pm-p6 "Other tools: MS Project and the tools around P6" |
| R36 (B) | Shallow | Shallow (B) | pm-planning chain "planning from the start" covers the WBS content; no story prompt |

### coverage-pm-implementation.md

| Row | Old | New | Site item |
|---|---|---|---|
| P01 | Shallow | Covered | pm-vendors "Choosing a tool or technology" |
| P04 | Shallow | Covered | pm-risk "Controls and compliance in the plan" (owners, evidence, gates, data quality checks), chain "compliance" |
| P08 | Shallow | Covered | pm-delivery "Running each Scrum event", chain "choosing and running a method"; quiz deliv-14 |
| P09 | Missing | Covered | pm-stakeholders "Teams in other time zones and locations" (onshore and offshore) |
| P11 | Shallow | Covered | pm-risk "Controls and compliance in the plan" (NIST RMF in the life cycle), pm-delivery "The system development life cycle"; quiz risk-13 |
| P13 (behavioral) | Missing (behavioral) | Missing (behavioral) | Guide frame added: pm-vendors "Government contracts, and answering with little federal experience"; no prompt |
| P14 | Shallow | Covered | pm-cost "When the money changes: a cut, an overrun, the reserve" |
| P18 | Shallow | Covered | pm-hiring "Case and panel rounds", chain "a case you present" |
| P23 | Shallow | Covered | pm-delivery "The system development life cycle"; quiz deliv-15 |
| P24 | Shallow | Covered | pm-cost "Profit and loss on a services project" |
| P27 | Shallow | Covered | pm-planning "Checking an estimate you are given"; quiz plan-24 |
| P32 | Shallow | Covered | pm-cost "When the money changes...", chain "budget changes" |
| P35 | Shallow | Shallow | MS Project is now covered (pm-p6 "Other tools..."); Smartsheet and Jira boards are still absent |
| P64 | Shallow | Shallow | Method and chain added (pm-hiring "Case and panel rounds"); still no practice case to analyze and present |
| P66 | Shallow | Covered | pm-changes "Reviewing a change order: is it owed, and is the price right", chain "reviewing change orders"; no separate exercise |
| P72 | Shallow | Covered | Already Covered by pm-forecast; pm-cost adds release rules and a chain, and points to the worked example there |
| P74 | Shallow | Covered | pm-changes differing site conditions paragraph (FAR 52.236-2), chain step 3; quiz vend-11 |
| P75 (behavioral) | Shallow (behavioral) | Shallow (behavioral) | Chain "reviewing change orders" answers the refusal step; no prompt |
| P78 | Shallow | Covered | pm-delay "The first days after a trade falls behind" (superintendent owns the recovery, absorb or claim) |
| P80 (behavioral) | Shallow (behavioral) | Shallow (behavioral) | QA, QC and inspection are now on the site (pm-delivery, pm-dcbuild); no prompt |
| P82 | Shallow | Shallow | Recovery plan and notice added; notice to cure and backcharges still missing |

Reach fix: `site/data/paths.js`, program manager family, now lists `changes` and `onboarding` (Phone or panel interview) and `p6` and `delay` (Technical part), all Less important with a reason that names the job type. `design-live` was left off: its go-live content already reaches this family through `pm-implement`, whose subject links `design#golive` and `design#migrate`.

## 3. Counts

- Follow-up chains: 28 (27 More important, 1 Less important).
- New headed blocks other than chains: 42 (15 More important, 27 Less important).
- Untitled blocks added under headed blocks: 15; key terms added: 2 (Look-ahead, PPC); check questions: 9.
- Tag changes on existing blocks: 4, all Less important to More important ("Checking a schedule's health", "Measuring EV honestly", "Cash flow, billing and retainage", "Measure the impact: a time impact analysis").
- Sources: 45 added to section lists, 4 source notes updated.
- Quiz items: 23 (planning 9, risk 3, stakeholders 3, delivery 5, vendors 3); 4 subject quiz lists extended. Every new item is picked up by at least one subject in `picks.js`.
- `pm.js` grew from 186,290 to 293,788 bytes.

## 4. Check results

- `node tools/subject-picks.js`: wrote `site/data/picks.js`, 208 subjects, 1262 places.
- `node check-data.js`: 2 problems, neither from this work. `data/guide/changes.js` is not listed in `data/files.js` (another session's "What changed in 2025 and 2026" file), and `subjects: linux#kernel belongs to no subject` (another session's Linux work). An earlier run flagged this session's quiz `from` values as named twice; each item now has one unique `pm-applied-2026-12-23:<id>` value.
- `node tests/serve-test.js`: 42 passed, 0 failed.
- Pages loaded in a browser on a test server with a scratch answer log: the subject pages for plan, pm-risk, pm-people, pm-budget, pm-agile, vendors, changes, delay, capex, procore, dc-build and dc-basics, and the program manager study sheet. No console errors and no raw `**` marks.

## 5. Still open

- G5's separate practice file in `labs/` was not made; the hands-on practice is a block in pm-p6 with expected results.
- Row 54 (re-planning after launch and team morale), C51 (a 1.5-hour mock test), row 80 (a case whose inputs change), P35 (Smartsheet, Jira), P64 (a practice case), P81 (reading a contract), P82 (notice to cure, backcharges), O02, O03.
- Behavioral prompts belong in `behavioral.js`: G4 prompts (leadership style, an underperformer, resistance), G8's copy of the urgent-requests prompt, G17, P13, P75, P80, R36.
- G12's other rows (C92, C97) and the energized work permit details in dct-safe sit in files this session did not own.

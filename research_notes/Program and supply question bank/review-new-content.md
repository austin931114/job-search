# Review of the study material added on 2026-12-23

Scope: the items listed in `applied-pm.md`, `applied-pm-rounds.md`, `applied-supply.md` and `applied-behavioral.md`. Every number was worked out again in Node. Every quiz item, exercise, follow-up chain and new check question was read against `pm-method-facts.md`, `procurement-supply-facts.md` and `dc-capacity-facts.md` in `research_notes/Program and behavioral prep check/`. Tool and rule claims were checked against the vendors' and agencies' own pages where they could be opened. No URL was added to the site.

## Items with a problem

One line per item: file | item | what was wrong | what was changed, or "listed, not changed".

### Fixed

- site/data/guide/pm.js | pm-risk, "Controls and compliance in the plan" (Federal systems bullet), and the section's NIST SP 800-37 source note | The Risk Management Framework steps left out Prepare. Rev. 2 has seven steps, starting with Prepare. | The bullet now names seven steps: prepare, categorize, select, implement, assess, authorize, monitor. The source note lists the same seven.
- site/data/guide/pm.js | pm-vendors, "Government contracts, and answering with little federal experience", first bullet | It said an informal order counts as a change if the contractor gives written notice, without saying who must give the order. Under FAR 52.243-4(b) it must come from the contracting officer, as the bullet's own heading and the older block Submittals, change orders and acceptance say. | Now reads "an informal order from the contracting officer counts as a change only if the contractor gives written notice".
- site/data/guide/pm.js | pm-changes, "Cash flow, billing and retainage", overbilling bullet (retagged today) | It said to correct overbilling in the next pay application. pm-forecast "Worked example: over and under billing" says overbilling on the WIP schedule is common, and it sends readers to this bullet for the definition, so the two texts disagreed. | The correction now applies to a pay application that billed more than the work in place. An added sentence says some overbilling on a WIP schedule is normal and names the pm-forecast worked example by title.
- site/data/guide/pm-rounds.js | pm-commissioning, paragraph under "Startup, pre-functional, functional and integrated tests told apart" | "Each stage needs the one before it finished and signed" read as installation being checked after startup. GSA counts startup and balancing inside the construction checklists, and installation is checked before the equipment is started. | The paragraph now says the checklists run on both sides of startup. The functional test needs all of them signed, and the integrated test needs every functional test.
- site/data/guide/pm-rounds.js | pm-commissioning, "Follow-up chain: energization and the integrated test", step 1 | It gave the same wrong order: startup, then checklists, then the functional test. | Now reads "its installation checks, startup and balancing, then its functional test, each signed before the next step".
- site/data/guide/dc-capacity.js | dcc-power, "What each part does when the utility fails", ATS transfers row | It described closed transition without saying it needs both sources live. Inside the outage sequence, that implied a make-before-break transfer from a dead utility. Closed-transition switches fall back to open transition when normal power is lost. | Added that after an outage the transfer is always a break. Closed transition needs both sources live, so it is used on the return to utility and in generator tests.
- site/data/guide/dc-capacity.js | dcc-power, Say it in 60 seconds, "The utility fails. What happens in the next minute?" | It said closed transition overlaps the two sources during the transfer to the generators after an outage. | Now says the utility is already gone, so there is a short break at the switch that the UPS rides through. The overlap is mentioned only for the return to utility.
- site/data/guide/dc-capacity.js | dcc-power, recall check "What is the difference between open and closed transition on an ATS?" | It had the same omission. | The answer now says closed transition overlaps two live sources for under 100 ms, so it applies on the return to utility, not after an outage.
- site/data/guide/dc-capacity.js | dcc-supply, "Safety stock from a service level", z values row | It gave z for a 90% cycle service level as 1.29. The normal inverse of 0.90 is 1.2816, so the value is 1.28. The cited NC State page prints 1.29, so the site now differs from that page by 0.01. | Changed to 1.28. No other copy was found in site/, research/, research_notes/, reports/ or private/.
- site/data/q/fab.js | fab-13, option B | The option said 71.4%, but its own reason says 210 ÷ 300, which is 70%. | The option is now 70.0%, and the reason reads "That divides by 5 stations: 210 ÷ 300 = 70%". All options still have the same length.
- site/data/guide/dc-capacity.js | dcc-interview, "In one minute", first line | It said only Microsoft, Google and Amazon publish how they interview. The table below gives Agilent's published steps: a recruiter call, at least one interview, and behavioral questions. | Now reads "Microsoft, Google and Amazon publish the most about how they interview for roles like these; Agilent publishes its steps in brief."
- site/data/behavioral.js | pm-s15, tip | It said the QTS leadership style question came after "your favorite and least favorite kinds of project", and that "your management style" came from other reports. In the notes, leadership style was asked at QTS (C82, March 2025) and The Home Depot (Q48). A second QTS report (C83) asked about favorite projects and then management style. | The tip now reads "Asked at QTS for data center work, and at The Home Depot. A second QTS report asked 'Your favorite and least favorite kinds of project', then 'your management style'."

### Listed, not changed

- site/data/guide/pm-rounds.js | pm-forecast, "Which EAC method, and why" and its bullets, also chain "forecast the final cost at 70 percent" step 2 and Say it in 60 seconds | Each sum is right, but the comparison mixes two scopes.
  - The bottom-up EAC of $10,234,000 includes $250,000 of pending change work. The two earned value forecasts use BAC = $9,900,000, which leaves that work out.
  - Compared like with like, the earned value forecasts become about $10,250,000 and $10,408,000. Or, with the pending work taken out of the bottom-up, it is $9,984,000 against $10,000,000.
  - Either way, three statements do not hold: "The CPI forecast is a floor here", the stated range ($10.0M, $10.16M, $10.23M, report $10.23M), and CPI x SPI as "the middle of the range". GAO-20-195G treats the CPI x SPI forecast as the high end, not a middle value.
  - Not changed because the fix needs new example numbers in several blocks.
- site/data/guide/pm.js | pm-changes, older block "Worked example" (not added today) | It shows BAC / CPI = 500,000 / 0.88 = about $566,700. Dividing by the rounded 0.88 gives about $568,200; the exact CPI (0.882) gives $566,667. Today's chain uses $566,700, which matches the exact value. | listed, not changed
- site/data/guide/pm.js | pm-p6, "Other tools: MS Project and the tools around P6" | "(0 days by default)" for the threshold at which tasks count as critical is Project's usual default, but the Microsoft page in the source list does not state it. | listed, not changed
- site/data/guide/pm.js | pm-stakeholders, "Teams in other time zones and locations", and quiz stake-13 | The GitLab all-remote meetings page returned only its navigation, so its claims could not be checked: time zones, recordings, and decisions left open 24 to 48 hours. | listed, not changed
- site/data/guide/pm.js | pm-dcbuild, "Live electrical work during a build or an emergency" | "A wish to avoid downtime is not on the list" is fair. But the second infeasibility example in OSHA 1910.333(a)(1) is work on a continuous process that would otherwise have to shut down completely, which is close to a downtime case. | listed, not changed (judgment call)
- site/data/guide/pm-rounds.js | pm-techbasics, "Master data management" | The four MDM partners named (CluedIn, Profisee, Reltio, Semarchy) are right. But Microsoft's page says Purview data governance is being retired and stays in maintenance mode until 12 November 2027. | listed, not changed
- site/data/guide/pm-rounds.js | pm-capital, check answer on final payment | It says "a properly executed invoice"; FAR 52.232-5(h) says "voucher". The meaning is the same. | listed, not changed
- site/data/q/procurement.js | pr-22 | The item's advice on confidential vendor names is sound, but its source (Microsoft's hiring tips page) was not opened to confirm it says this. | listed, not changed

No other problems were found. In plan-23, risk-11, vend-13, su-24, su-30, cp-15 and fab-13 the right option ties in length with other numeric options, all of equal length; in no item is the right option the single longest.

## What was checked

- **Calculations recomputed:** about 300, all correct except the items above:
  - 36 in the new pm.js blocks: the critical path example and the hands-on P6 practice (baseline, the day 8 update with retained logic and with progress override, and the recovery copy), earned value and EAC forms, TCPI, EMV, PPC, CPLI, margins, the cost report, value engineering shares and UPS module counts.
  - 69 in pm-rounds.js and pm-c01: the budget from the estimate, the bottom-up EAC, the earned value check, the late delivery, over and under billing and fade, time-related costs, the contingency drawdown and trend, the elevator zones, Ohm's law and impedance, UAT and hypercare counts, the late closeout cost, and every part, tolerance and work line of pm-c01.
  - About 190 in dc-capacity.js and its quiz items and exercises: the practice cases, the 8-week forecast series (moving average, smoothing, bias, MAD, MAPE, weighted MAPE, tracking signal), line balancing (takt, minimum stations, balance efficiency, the demand rise, overtime), tool count and Little's Law, OEE, control chart false alarm rates, safety stock and reorder point with demand and lead time spread, z values, turns and days of supply, MRP, the PO unit error, the percentage puzzles, three-phase kVA and kW, power against space with run-out dates, and dcc-c09, dcc-c10, dcc-c11 and dcc-m06.
- **Quiz items checked:** 71 (plan-19 to plan-27, risk-11 to risk-13, stake-11 to stake-13, deliv-11 to deliv-15, vend-11 to vend-13, cost-17 to cost-23, dc-15 to dc-18, pr-20 to pr-24, su-20 to su-34, cp-14 to cp-16, pw-14 to pw-16, cl-13 to cl-15, fab-12 to fab-19).
- **Exercises checked:** 5 (pm-c01, dcc-c09, dcc-c10, dcc-c11, dcc-m06).
- **Follow-up chains read:** 70 (28 in pm.js, 17 in pm-rounds.js, 25 in dc-capacity.js), plus the 5 "Follow-ups on prompt" tables in pm-sysdesign.
- **Check questions read:** 9 new in pm.js, 21 in pm-rounds.js, and 66 recall checks in the dc-capacity sections (about 30 of them new).
- **Behavioral prompts read:** 20 new prompts (all-b05 to all-b15, pm-s13 to pm-s21) and the 23 deepened follow-up lists. Employer attributions and frequency ranks were checked against `coverage-behavioral.md`, `coverage-pm-controls.md` and `pm-implementation-questions.md`.
- **Cross-file comparisons:**
  - The contingency drawdown and reserve release in pm-cost and pm-forecast agree: PMI and GAO labels, no reserve for past variances, release only for named risks with an approver.
  - The EAC forms in pm-cost and pm-forecast agree. The scope mix in pm-forecast is listed above.
  - Commissioning levels and go or no-go criteria agree in pm-commissioning, pm-dcbuild and pm-datacenter.
  - Closeout agrees in pm-capital and pm-delivery.
  - The ATS wording in dc-capacity now agrees with pm-datacenter.
  - 2N+1 is written as 2(N+1) everywhere it appears.
  - PUE, safety stock and MAPE agree between the new and older dc-capacity blocks.
- **Pages opened:**
  - Oracle P6 help: View menu, Earned Value tab in Admin Preferences, Level Resources, Filters dialog box, Sort activities.
  - Microsoft Project support: critical path, Total Slack, status date, baselines.
  - Procore: Clash Manager coordination issues, About change events, and the tutorial on creating a change event from an RFI, which confirms the "+ Create Change Event" button on an RFI.
  - Planning and cost guides: LCI Last Planner standard work, GAO-16-89G, GAO-20-195G.
  - Construction and contract rules: SCL Delay and Disruption Protocol, FAR 52.248-3, FAR 52.236-21, FAR 52.232-5, OSHA 1910.333, NIST SP 800-37 Rev. 2.
  - Other sources behind pm-rounds.js and pm.js: Haskell's project page, the GSA Commissioning Guide, Schneider WP179, CMAA on delay costs and on WIP schedules, Microsoft Purview MDM, Formlabs, CloudWatch anomaly detection, PostgreSQL procedures, Microsoft Dynamics testing strategy and change management.
  - Inventory and quality: NC State SCRC safety stock, the NIST e-Handbook on control charts.
  - Transfer switches: the Schneider (ASCO) ATS FAQ, the NIH closed-transition bulletin.
  - Microsoft Excel help: IFS, nested IF, AND, custom number formats, available number formats, DATEVALUE, Solver; also Microsoft Learn's getting started with VBA.
  - Amazon: the interview guide and "6 things every candidate should know".
  - Cooling, ethics and planning: the DOE 2024 data center best practices guide, the ISM 2026 ethics principles, the ASCM CPIM 8.0 content manual.

## Check results (run from the repository root after all edits)

- `node tools/subject-picks.js`: wrote site/data/picks.js, 216 subjects, 1294 places.
- `node check-data.js`: 60 problems, none in the files reviewed here. Other sessions' work in progress accounts for all of them:
  - `data/guide/changes.js` is not listed in `data/files.js`.
  - 27 problems in interview guide design and 22 in interview guide se.
  - 7 missing term cards in interview guide revops.
  - Three topics with no subject: `design#llmwork`, `design#mlsystem` and `revops#sheettest`.
- `node tests/serve-test.js`: 42 passed, 0 failed.

## Fixed after the review (coordinating session, 2026-12-23)

| File | Item | What was wrong | What changed |
|---|---|---|---|
| site/data/guide/pm-rounds.js | pm-forecast, "Which EAC method, and why" (code block and the list after it) | The bottom-up EAC included $250,000 of pending change work, but the earned value forecasts used a BAC without it, so "the CPI forecast is a floor" and "we report $10.23 million" compared unlike things | The code block now takes the pending change work out of the bottom-up number ($9,984,000 on the same scope as BAC). The list now says to compare like with like, that a bottom-up number below the CPI forecast is a warning sign that needs a reason or a higher number, and gives the one-line range on the approved scope plus the forecast with the pending changes ($10.23 million) |
| site/data/guide/pm-rounds.js | pm-forecast, chain "forecast the final cost at 70 percent", step 2 | Same mismatch | The answer now checks the bottom-up number on the same scope as the budget, and explains or raises a number below the CPI forecast |
| site/data/guide/pm.js | pm-changes, "Worked example: one cost code" | 500,000 / 0.88 is about $568,200, not $566,700 | The CPI is now shown as about 0.882, which gives about $566,700 |
| site/data/guide/pm-rounds.js | pm-forecast, "Say it in 60 seconds" | Same mismatch as the EAC example | The answer now tests the bottom-up number on the same scope as the budget, and explains or raises a number below the CPI forecast |

## Fixed from a fact review by another session (2026-12-23, about 15:00)

| File | Item | What was wrong | What changed |
|---|---|---|---|
| site/data/guide/pm.js | pm-cost, reserves line; pm-cost check answer | "GAO uses the labels the other way round" read as if GAO's management reserve sat inside the baseline | GAO swaps only the known and unknown labels: its management reserve, also outside the baseline, is for known unknowns within the contract; its contingency is government money for unknown unknowns (GAO-20-195G p. 13 note 5, p. 235, glossary) |
| site/data/guide/pm-rounds.js | pm-forecast, contingency drawdown note | Same wording | Same correction, shorter |
| site/data/guide/pm.js | pm-p6, "Critical path in P6" paragraph | "GAO counts any activity with zero or negative total float as critical" | Scheduling software marks them critical; GAO warns that with date constraints they can outnumber the activities that drive the finish, and prefers the longest path (GAO-16-89G, Best Practice 6, pp. 75 to 76) |
| site/data/t/planning.js | critical-path, more | Same | Same correction |
| research/38-program-behavioral-verification-2026-12-23.md | "The most important fixes" | Both old wordings | Both corrected, with the date and the pages |
| research_notes/Industry knowledge for interviews/construction.md | Critical path row | The float wording | Corrected, with the date |

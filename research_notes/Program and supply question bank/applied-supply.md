# Applied: procurement, supply chain, logistics, industrial engineering and data center capacity (2026-12-23)

Status: done. Inputs: `coverage-supply.md` (ranked gaps 1 to 14) and the data center rows of `coverage-pm-controls.md` (C75, C79, C88, C92, C97, R02, O02). Facts were checked against the sources each block cites; every number in a worked example, quiz item and exercise was worked out again in Node.

What was not touched: `site/data/guide/pm.js`, `site/data/guide/pm-rounds.js`, `site/data/behavioral.js`, `career-data/`, the term card files in `site/data/t/`, and gap 10 (Amazon in the behavioral employer list), which another session has. A second request from the coordinator added a buyer ethics block and an Amazon loop block (section 4), and a third deepened Freight cost analysis (section 5).

## 1. Change log

One line per change: file | section id | block heading, quiz id or exercise id | what changed | gap id | kind.

### Guide blocks (`site/data/guide/dc-capacity.js`)

site/data/guide/dc-capacity.js | dcc-case | (section) Supply chain cases out loud | new section, order 15, topics supply and procurement; In one minute, recall card with 4 checks, quiz button, 2 sources | gap 1 | added section
site/data/guide/dc-capacity.js | dcc-case | A method for a spoken case | new block, tagged more: six steps with time per step, 60 second answer | gap 1 | added section
site/data/guide/dc-capacity.js | dcc-case | Follow-up chain: a case presented to a panel | new block, tagged more | gap 1 | chain
site/data/guide/dc-capacity.js | dcc-case | What panels say candidates miss | new block, tagged more: checklist, trap callout | gap 1 | added section
site/data/guide/dc-capacity.js | dcc-case | Follow-up chain: data that is not there | new block, tagged more (Q45) | gap 1 | chain
site/data/guide/dc-capacity.js | dcc-case | Practice case 1: one site over capacity, or a second one? | new block, tagged more: 10 minute case, worked numbers, 60 second model answer, three-warehouse variation | gap 1 | added section
site/data/guide/dc-capacity.js | dcc-case | Follow-up chain: one site or two | new block, tagged more: hiring falls through, does a second site pay | gap 1 | chain
site/data/guide/dc-capacity.js | dcc-case | Practice case 2: set up a new warehouse | new block, tagged more: storage positions and pickers worked out, key terms | gap 1, gap 7 | added section
site/data/guide/dc-capacity.js | dcc-case | Follow-up chain: the new warehouse | new block, tagged more | gap 1, gap 7 | chain
site/data/guide/dc-capacity.js | dcc-case | Practice case 3: damaged packages | new block, tagged less | gap 7 | added section
site/data/guide/dc-capacity.js | dcc-demand | (section) Demand forecasting and S&OP | new section, order 16, topic supply; In one minute, recall card with 4 checks, quiz button, 12 sources | gap 4 | added section
site/data/guide/dc-capacity.js | dcc-demand | Moving average and exponential smoothing | new block, tagged more: one 8-week series worked by naive, average, 3-week moving average and smoothing, 60 second answer | gap 4 | added section
site/data/guide/dc-capacity.js | dcc-demand | Follow-up chain: eight weeks of history | new block, tagged more | gap 4 | chain
site/data/guide/dc-capacity.js | dcc-demand | Measuring forecast error | new block, tagged more: bias, MAD, MAPE, weighted MAPE, tracking signal worked on the same series; level of detail; lumpy demand; 60 second answer | gap 4 | added section
site/data/guide/dc-capacity.js | dcc-demand | Follow-up chain: forecast accuracy | new block, tagged more | gap 4 | chain
site/data/guide/dc-capacity.js | dcc-demand | Regression for demand | new block, tagged less, 60 second answer | gap 4 | added section
site/data/guide/dc-capacity.js | dcc-demand | The S&OP cycle | new block, tagged more: five steps, 60 second answer | gap 4 | added section
site/data/guide/dc-capacity.js | dcc-demand | Follow-up chain: S&OP background | new block, tagged more | gap 4 | chain
site/data/guide/dc-capacity.js | dcc-ie | Tool capacity and the bottleneck | added a 60 second answer for "a bottleneck you found and fixed" | gap 2 | deepened
site/data/guide/dc-capacity.js | dcc-ie | Follow-up chain: the bottleneck you found | new block, tagged more | gap 2 | chain
site/data/guide/dc-capacity.js | dcc-ie | Line balancing, step by step | new block, tagged more: takt, minimum stations, a 7-task line balanced to 4 stations, efficiency, what to do over takt, demand rise to 5 stations or overtime | gap 2 | added section
site/data/guide/dc-capacity.js | dcc-ie | Follow-up chain: balancing a line | new block, tagged more | gap 2 | chain
site/data/guide/dc-capacity.js | dcc-ie | Lean tools, by what each one fixes | new block, tagged more: muda, seven wastes, 5S, value stream map, standardized work, kanban, operator balance chart; 60 second project answer | gap 6 | added section
site/data/guide/dc-capacity.js | dcc-ie | Follow-up chain: why industrial engineering, and your project | new block, tagged more | gap 6 | chain
site/data/guide/dc-capacity.js | dcc-ie | Design of experiments, FMEA and control chart errors | new block, tagged less: type 1 and type 2 errors with false alarm rates | gap 6 | added section
site/data/guide/dc-capacity.js | dcc-ie | OEE and takt time | added how to raise OEE, a 60 second answer for "your OEE work", and when takt time matters outside a fab | gap 2, gap 6 | deepened
site/data/guide/dc-capacity.js | dcc-ie | (section) | relevance note, summary line, time (70 minutes), 11 more sources (23), 4 more recall checks | gap 2, gap 6 | deepened, source
site/data/guide/dc-capacity.js | dcc-analysis | Logic, number formats and dates | new block, tagged more: IF, AND, OR, nested IF limits, IFS, a bands table, custom number formats, dates as serial numbers, ROUND trap | gap 3 | added section
site/data/guide/dc-capacity.js | dcc-analysis | Follow-up chain: Excel functions, then VBA | new block, tagged more | gap 3 | chain
site/data/guide/dc-capacity.js | dcc-analysis | Follow-up chain: formats, then rating yourself | new block, tagged more | gap 3 | chain
site/data/guide/dc-capacity.js | dcc-analysis | Solver and VBA | new block, tagged less | gap 3 | added section
site/data/guide/dc-capacity.js | dcc-analysis | Working a scenario out loud | link to Supply chain cases out loud | gap 1 | deepened
site/data/guide/dc-capacity.js | dcc-analysis | (section) | 9 Microsoft sources added (13), 2 more recall checks | gap 3 | source
site/data/guide/dc-capacity.js | dcc-supply | Safety stock from a service level | new block, tagged more: z × σd × √L worked, combined demand and lead time spread, z table, cost of higher service, cycle service level against fill rate, 60 second answer, key terms | gap 5 | added section
site/data/guide/dc-capacity.js | dcc-supply | Follow-up chain: safety stock | new block, tagged more (4 steps) | gap 5 | chain
site/data/guide/dc-capacity.js | dcc-supply | Turns, days of supply and lumpy demand | new block, tagged less: turns worked, what to ask first, Croston, pooling | gap 5 | added section
site/data/guide/dc-capacity.js | dcc-supply | In one minute | added the safety stock formula | gap 5 | deepened
site/data/guide/dc-capacity.js | dcc-supply | (section) | 11 sources listed, 3 more recall checks | gap 5 | source
site/data/guide/dc-capacity.js | dcc-mrp | Planner KPIs | new block, tagged more: KPI table with what drives each, 60 second answer | gap 9 | added section
site/data/guide/dc-capacity.js | dcc-mrp | The planning cycle and how to improve it | new block, tagged more: daily, weekly and monthly work; six improvements incl. time fences | gap 9 | added section
site/data/guide/dc-capacity.js | dcc-mrp | Follow-up chain: from MRP to a better plan | new block, tagged more | gap 9 | chain
site/data/guide/dc-capacity.js | dcc-mrp | (section) | ASCM CPIM exam content manual added (4 sources), 2 more recall checks | gap 9 | source
site/data/guide/dc-capacity.js | dcc-negotiate | Running a role play | new block, tagged more | gap 12 | added section
site/data/guide/dc-capacity.js | dcc-negotiate | Follow-up chain: the role play | new block, tagged more | gap 12 | chain
site/data/guide/dc-capacity.js | dcc-negotiate | When talks stall or turn tense | new block, tagged more: table of moves | gap 12 | added section
site/data/guide/dc-capacity.js | dcc-negotiate | Follow-up chain: a difficult negotiation | new block, tagged more | gap 12 | chain
site/data/guide/dc-capacity.js | dcc-interview | Your buying in numbers | new block, tagged more: the numbers to have ready, confidential vendors | gap 14 | added section
site/data/guide/dc-capacity.js | dcc-interview | Follow-up chain: your buying in numbers | new block, tagged more | gap 14 | chain
site/data/guide/dc-capacity.js | dcc-interview | Talking about the systems you used | new block, tagged more: SAP and other ERP, when you have not used the one named | gap 13 | added section
site/data/guide/dc-capacity.js | dcc-interview | Follow-up chain: SAP and the systems you used | new block, tagged more | gap 13 | chain
site/data/guide/dc-capacity.js | dcc-interview | Online and aptitude tests | new block, tagged more: what is in them, method, percentage traps, link to Online tests | gap 8 | added section
site/data/guide/dc-capacity.js | dcc-interview | Follow-up chain: a puzzle out loud | new block, tagged more (Q43) | gap 8 | chain
site/data/guide/dc-capacity.js | dcc-interview | Recorded video interviews | new block, tagged less | gap 11 | added section
site/data/guide/dc-capacity.js | dcc-proc | Tracking open orders | new block inside Purchase to pay | gap 14 | deepened
site/data/guide/dc-capacity.js | dcc-proc | Checking a PO before it goes out | new block inside Purchase to pay | gap 14 | deepened
site/data/guide/dc-capacity.js | dcc-proc | Follow-up chain: purchase to pay | new block, tagged more | gap 14 | chain
site/data/guide/dc-capacity.js | dcc-power | What each part does when the utility fails | new block, tagged more: UPS, generators, ATS open and closed transition, STS, PDU, utility return; 60 second answer | C75, C79, C88, R02 | added section
site/data/guide/dc-capacity.js | dcc-power | Follow-up chain: the electrical chain under failure | new block, tagged more (4 steps) | C75, C79 | chain
site/data/guide/dc-capacity.js | dcc-power | (section) | 3 sources for the failure sequence (8 in all), 2 more recall checks | C75 | source
site/data/guide/dc-capacity.js | dcc-cooling | The refrigeration cycle, heat exchangers and cooling designs | new block, tagged more: four steps, heat exchanger, CDU, design table incl. water-side economizer; 60 second answer | C92, C97, C88 | added section
site/data/guide/dc-capacity.js | dcc-cooling | Follow-up chain: cooling designs | new block, tagged more | C97 | chain
site/data/guide/dc-capacity.js | dcc-cooling | Bernoulli and the raised floor | new block, tagged less | C97 | added section
site/data/guide/dc-capacity.js | dcc-cooling | (section) | relevance note names facilities and construction interviews; 3 sources (5 in all); 2 more recall checks | C92 | source
site/data/guide/dc-capacity.js | dcc-capacity | Which runs out first: power or space? | new block, tagged more: break-even density, stranded capacity, run-out per limit, 60 second answer | O02 | added section
site/data/guide/dc-capacity.js | dcc-capacity | Follow-up chain: power or space | new block, tagged more | O02 | chain
site/data/guide/dc-capacity.js | dcc-capacity | Capacity reviews across horizons | new block, tagged more: weekly, quarterly and 18 month to 3 year reviews | O02 | added section
site/data/guide/dc-capacity.js | dcc-capacity | Follow-up chain: capacity reviews | new block, tagged more | O02 | chain
site/data/guide/dc-capacity.js | dcc-forecast | What to watch | link to Demand forecasting and S&OP | gap 4 | deepened

### Quiz items

site/data/q/procurement.js | pr-20 | unit of measure error on a PO | new, more | gap 14 | quiz
site/data/q/procurement.js | pr-21 | following up 300 open PO lines | new, more | gap 14 | quiz
site/data/q/procurement.js | pr-22 | confidential vendor names | new, more | gap 14 | quiz
site/data/q/procurement.js | pr-23 | role play: the price is final | new, more | gap 12 | quiz
site/data/q/procurement.js | pr-24 | stalled talks | new, less | gap 12 | quiz
site/data/q/supply.js | su-20 | safety stock, fixed lead time | new, more | gap 5 | quiz
site/data/q/supply.js | su-21 | lead time spread against demand spread | new, more | gap 5 | quiz
site/data/q/supply.js | su-22 | what a 95% cycle service level means | new, more | gap 5 | quiz
site/data/q/supply.js | su-23 | 95% to 99%: about 41% more safety stock | new, less | gap 5 | quiz
site/data/q/supply.js | su-24 | exponential smoothing step | new, more | gap 4 | quiz
site/data/q/supply.js | su-25 | tracking signal | new, more | gap 4 | quiz
site/data/q/supply.js | su-26 | weighted MAPE with zero weeks | new, more | gap 4 | quiz
site/data/q/supply.js | su-27 | level of detail for accuracy | new, less | gap 4 | quiz
site/data/q/supply.js | su-28 | the financial review in S&OP | new, more | gap 4 | quiz
site/data/q/supply.js | su-29 | orders received against shipped | new, more | gap 1 | quiz
site/data/q/supply.js | su-30 | third shift cost in a case | new, less | gap 1 | quiz
site/data/q/supply.js | su-31 | supplier on-time delivery | new, more | gap 9 | quiz
site/data/q/supply.js | su-32 | turns and days of supply | new, less | gap 5 | quiz
site/data/q/supply.js | su-33 | lumpy demand and the formula | new, less | gap 5 | quiz
site/data/q/supply.js | su-34 | pickers for a new warehouse | new, less | gap 7 | quiz
site/data/q/capacity.js | cp-14 | power or space first | new, more | O02 | quiz
site/data/q/capacity.js | cp-15 | run-out date per limit | new, more | O02 | quiz
site/data/q/capacity.js | cp-16 | inputs to the long review | new, less | O02 | quiz
site/data/q/power.js | pw-14 | what carries the load when the utility fails | new, more | C75 | quiz
site/data/q/power.js | pw-15 | open transition | new, less | C75 | quiz
site/data/q/power.js | pw-16 | static transfer switch | new, less | C79 | quiz
site/data/q/cooling.js | cl-13 | where the evaporator takes heat | new, more | C92 | quiz
site/data/q/cooling.js | cl-14 | heat exchanger in a water-side economizer | new, less | C97 | quiz
site/data/q/cooling.js | cl-15 | Bernoulli under a raised floor | new, less | C97 | quiz
site/data/q/fab.js | fab-12 | minimum stations | new, more | gap 2 | quiz
site/data/q/fab.js | fab-13 | balance efficiency | new, more | gap 2 | quiz
site/data/q/fab.js | fab-14 | workers at a station over takt | new, more | gap 2 | quiz
site/data/q/fab.js | fab-15 | new takt after a demand rise | new, more | gap 2 | quiz
site/data/q/fab.js | fab-16 | motion waste | new, less | gap 6 | quiz
site/data/q/fab.js | fab-17 | standardized work | new, less | gap 6 | quiz
site/data/q/fab.js | fab-18 | type 1 error on a control chart | new, less | gap 6 | quiz
site/data/q/fab.js | fab-19 | which OEE loss first | new, less | gap 6 | quiz

### Exercises

site/data/scen/calc.js | dcc-c09 | Safety stock when the lead time varies too | new calc, 3 parts | gap 5 | exercise
site/data/scen/calc.js | dcc-c10 | Balance a line to takt | new calc, 3 parts | gap 2 | exercise
site/data/scen/calc.js | dcc-c11 | Score a demand forecast | new calc, 4 parts | gap 4 | exercise
site/data/scen/mc.js | dcc-m06 | Check a PO before it goes out | new choice exercise with an exhibit | gap 14 | exercise

### Study map and role file

site/data/subjects.js | sc-case | Supply chain cases out loud | new subject in the buying group: dcc-case, su-29, su-30, su-34 | gap 1 | added section
site/data/subjects.js | demand | Demand forecasting and S&OP | new subject in the buying group: dcc-demand, su-24 to su-28, dcc-c11 | gap 4 | added section
site/data/subjects.js | ie | (subject) | added fab-12 to fab-19 and exercise dcc-c10 | gap 2, gap 6 | quiz, exercise
site/data/subjects.js | negotiate | (subject) | added pr-23, pr-24 | gap 12 | quiz
site/data/subjects.js | mrp | (subject) | added su-31, su-32 | gap 9 | quiz
site/data/subjects.js | dc-supply | (subject) | added exercise dcc-c09 | gap 5 | exercise
site/data/subjects.js | vendors | (subject) | added exercise dcc-m06 | gap 14 | exercise
site/data/paths.js | procure, tech round | (sheet) | sc-case added as less | gap 1 | tag change
site/data/paths.js | logistics, tech round | (sheet) | demand and sc-case added as more | gap 1, gap 4 | tag change
site/data/paths.js | ie, tech round | (sheet) | sc-case added as less | gap 1 | tag change
site/roles/dc-capacity.js | topic supply | (role) | dcc-demand and dcc-case placed after dcc-forecast; Demand and Cases links on the supply step | gap 1, gap 4 | added section
site/data/picks.js | (generated) | | rebuilt by tools/subject-picks.js | | generated

## 2. Re-scores

### coverage-supply.md

Behavioral rows scored against `behavioral.js` (Q17 and similar) stay where they were unless a guide block now answers them; no prompt was added, because `behavioral.js` was off limits.

| Id | Old score | New score | Site item that now answers it |
|---|---|---|---|
| Q7 | Missing | Covered | dcc-interview 'Your buying in numbers' and its chain |
| Q8 | Missing | Covered | dcc-interview 'Your buying in numbers' chain (average PO value) |
| Q9 | Missing | Covered | dcc-interview chain (vendors by type when names are confidential); quiz pr-22 |
| Q15 | Shallow | Covered | dcc-case method, 'What panels say candidates miss', three timed practice cases; subject sc-case |
| Q17 | Shallow | Shallow | dcc-interview 'Recorded video interviews' (format only); the adapting story still has no dc-capacity prompt |
| Q19 | Shallow | Covered | dcc-negotiate 'Running a role play' and its chain; quiz pr-23 |
| Q24 | Shallow | Covered | dcc-supply 'Safety stock from a service level' and its chain; quiz su-20 to su-23; dcc-c09 |
| Q29 | Shallow | Covered | dcc-mrp 'Planner KPIs'; quiz su-31 |
| Q30 | Missing | Covered | dcc-mrp 'The planning cycle and how to improve it' and its chain |
| Q31 | Missing | Covered | dcc-case 'Practice case 2: set up a new warehouse' and its chain; quiz su-34 |
| Q32 | Shallow | Covered | dcc-supply 'Safety stock from a service level' |
| Q33 | Shallow | Covered | dcc-demand 'Regression for demand' |
| Q34 | Shallow | Covered | dcc-supply worked case (demand and lead time spread); exercise dcc-c09 |
| Q35 | Missing | Covered | dcc-demand 'The S&OP cycle' and 'Follow-up chain: S&OP background'; dcc-interview 'Talking about the systems you used' |
| Q36 | Shallow | Covered | as Q15 |
| Q37 | Shallow | Covered | dcc-case practice cases 1 to 3 |
| Q39 | Shallow | Covered | as Q29 |
| Q40 | Shallow | Covered | dcc-mrp 'The planning cycle and how to improve it' |
| Q43 | Shallow | Covered | dcc-interview 'Online and aptitude tests' and 'Follow-up chain: a puzzle out loud' |
| Q44 | Shallow | Covered | dcc-case method and practice case 1; dcc-freight |
| Q45 | Shallow | Covered | dcc-case 'Follow-up chain: data that is not there' |
| Q49 | Shallow | Covered | dcc-case 'Practice case 3: damaged packages' |
| Q50 | Shallow | Covered | dcc-case practice cases 1 and 2 (capacity, warehouse flows, staffing, first-month measures) |
| Q51 | Shallow | Covered | dcc-interview 'Online and aptitude tests'; subject tests |
| Q59 | Shallow | Covered | dcc-analysis 'Follow-up chain: Excel functions, then VBA'; 'Solver and VBA' |
| Q61 | Shallow | Covered | dcc-analysis 'Logic, number formats and dates' |
| Q62 | Shallow | Covered | dcc-ie 60 second answer and 'Follow-up chain: the bottleneck you found' (a story prompt in behavioral.js is still absent) |
| Q68 | Shallow | Covered | dcc-ie 'Line balancing, step by step'; quiz fab-12 to fab-15; exercise dcc-c10 |
| Q79 | Shallow | Covered | dcc-proc 'Tracking open orders'; quiz pr-21 |
| Q91 | Missing | Covered | dcc-demand 'Moving average and exponential smoothing' and 'Follow-up chain: eight weeks of history' |
| Q92 | Missing | Covered | dcc-supply 'Turns, days of supply and lumpy demand'; dcc-demand (Croston); quiz su-33 |
| Q93 | Shallow | Covered | dcc-demand 'Measuring forecast error' and 'Follow-up chain: forecast accuracy'; quiz su-25 to su-27; dcc-c11 |
| Q94 | Missing | Covered | dcc-case 'Practice case 1' and 'Follow-up chain: one site or two' |
| U6 | Missing | Covered | dcc-interview 'Talking about the systems you used' and its chain |
| U15 | Shallow | Covered | dcc-negotiate 'When talks stall or turn tense' and 'Follow-up chain: a difficult negotiation'; quiz pr-24 |
| U16 | Shallow | Covered | dcc-negotiate 'Follow-up chain: a difficult negotiation' (fallback) |
| U18 | Shallow | Covered | dcc-negotiate 'When talks stall or turn tense' |
| U23 | Shallow | Covered | dcc-proc 'Checking a PO before it goes out'; exercise dcc-m06; quiz pr-20 |
| U24 | Missing | Covered | dcc-supply 'Turns, days of supply and lumpy demand' (what to ask first); quiz su-32 |
| U26 | Shallow | Covered | dcc-supply cost of a higher service level and cycle service level against fill rate; quiz su-23 |
| U29 | Shallow | Covered | as Q93 |
| U34 | Shallow | Covered | dcc-analysis number formats and 'Follow-up chain: formats, then rating yourself' (Tableau still not covered for this role) |
| U38 | Missing | Covered | dcc-analysis 'Solver and VBA' (tagged less) |
| U40 | Shallow | Covered | dcc-ie 'Follow-up chain: why industrial engineering, and your project' |
| U41 | Shallow | Covered | dcc-ie 'OEE and takt time' (raising OEE); quiz fab-19 |
| U42 | Missing | Covered | dcc-ie 60 second answer 'Tell me about your OEE work' |
| U43 | Shallow | Covered | dcc-ie 'Line balancing, step by step' (over takt actions); quiz fab-14 |
| U45 | Shallow | Covered | dcc-ie 'Design of experiments, FMEA and control chart errors' (tagged less) |
| U46 | Shallow | Covered | dcc-ie control chart errors; quiz fab-18 |
| U47 | Shallow | Covered | dcc-interview 'Online and aptitude tests'; subject tests |
| U50 | Missing | Covered | dcc-case practice case 1, three-warehouse variation |
| U51 | Shallow | Shallow | dcc-case 'Practice case 3: damaged packages' covers damage; customs holds are unchanged |
| U52 | Shallow | Covered | dcc-ie 'Lean tools, by what each one fixes'; quiz fab-16, fab-17 |

Not addressed in this pass: Q4, Q12, Q23, Q46 to Q48, Q56, Q63 to Q65, Q69, Q73, U4, U5, U10, U12, U25, U27, U28, U36, U39, U48, U53, U54, U56, U57. U10 (CIF from the seller's side) was left because no ICC page with the rule text was opened and checked.

### coverage-pm-controls.md, data center rows

| Id | Old score | New score | Site item that now answers it |
|---|---|---|---|
| C75 | Covered | Covered, deeper | dcc-power 'What each part does when the utility fails' and its chain; quiz pw-14, pw-15 |
| C79 | Covered | Covered, deeper | dcc-power chain (a generator fails; concurrent maintainability); quiz pw-16 |
| C88 | Covered (basics) | Covered | dcc-power failure sequence; dcc-cooling refrigeration cycle and designs |
| C92 | Shallow | Covered for the refrigeration cycle | dcc-cooling 'The refrigeration cycle, heat exchangers and cooling designs'; quiz cl-13. The electrical safety half is in dct-safe, not changed |
| C97 | Shallow | Covered | dcc-cooling designs table, heat exchanger, 'Bernoulli and the raised floor'; quiz cl-14, cl-15 |
| R02 | Shallow | Shallow | dcc-power failure sequence added; the order in which paths are energized during a build is still not covered (pm-dcbuild is not in this file) |
| O02 | Shallow | Covered | dcc-capacity 'Capacity reviews across horizons' and its chain; quiz cp-16 |

C91, R11 and R19 sit in files this pass did not own (dct-safe, pm-dcbuild) and were not changed.

## 3. Counts and checks

- Guide: 2 new sections (dcc-case, dcc-demand); 10 sections deepened (dcc-ie, dcc-analysis, dcc-supply, dcc-mrp, dcc-negotiate, dcc-interview, dcc-proc, dcc-power, dcc-cooling, dcc-capacity) and a link added in dcc-forecast. 53 new tagged blocks (98 in the file, up from 45), 24 of them follow-up chains (the file had none). The file now has 16 sections.
- Quiz: 37 new items (pr-20 to pr-24, su-20 to su-34, cp-14 to cp-16, pw-14 to pw-16, cl-13 to cl-15, fab-12 to fab-19). Every wrong option has a reason, and no right option is the longest.
- Exercises: 4 new (dcc-c09, dcc-c10, dcc-c11, dcc-m06).
- Subjects: 2 new (sc-case, demand), 5 changed. The role dc-capacity now has 130 questions, 25 scenarios and 17 guide sections in check-data.js's count (16 in its own file plus one shared).
- Re-scores: of the 53 Shallow or Missing rows in coverage-supply.md listed above, 51 now Covered and 2 still Shallow (Q17, U51). Data center rows: 5 of 7 improved to Covered; R02 still Shallow.
- `node tools/subject-picks.js`: wrote site/data/picks.js, 207 subjects.
- `node check-data.js`: problems only in other sessions' work in progress (data/interview files for aieng, coding, dataeng and analytics not yet in files.js, data/guide/changes.js, and analytics#... topics with no subject). None names a file or id from this pass. On a copy of the site with those unlisted files removed, the full check, including subject membership, reported no problems.
- `node tests/serve-test.js`: 42 passed, 0 failed.
- The new sections were opened in the browser at tablet width (768 px): no element wider than the page outside the scrolling tables, and no console errors.

## 4. Second request: buyer ethics and Amazon loops (2026-12-23)

The coordinator asked for two more blocks in `site/data/guide/dc-capacity.js`. Both were added; `behavioral.js` was not touched (the Amazon values stay in the behavioral drill, which the new block links to).

### Change log

site/data/guide/dc-capacity.js | dcc-proc | Ethics: quotes, gifts and conflicts of interest | new block, tagged less (counts: 0 dated reports, 1 undated, 2 vendor lists): skipping quotes, gifts and meals, conflicts of interest, meeting off site, being asked to bend a rule; 60 second answer; key terms | Q78, Q83, U19 | added section
site/data/guide/dc-capacity.js | dcc-proc | Ethics: quotes, gifts and conflicts of interest | sources: ISM Principles and Standards of Ethical Supply Chain Conduct with Guidelines (2026 edition, PDF opened and read), FAR 3.101-1, FAR 3.101-2, FAR 6.303-1 | Q78, Q83, U19 | source
site/data/guide/dc-capacity.js | dcc-proc | (section) | 1 more recall check | Q78 | deepened
site/data/guide/dc-capacity.js | dcc-interview | In one minute | first line now names Amazon among the employers that publish how they interview | Q3, Q53 | deepened
site/data/guide/dc-capacity.js | dcc-interview | What is published | Amazon row added to the employer table | Q3, Q53 | deepened
site/data/guide/dc-capacity.js | dcc-interview | Amazon supply chain and procurement loops | new block, tagged more: what Amazon publishes, the Bar Raiser, what 2025 and 2026 candidate reports describe, follow-ups; links to the behavioral drill with employer Amazon for the Leadership Principles instead of repeating them | Q3, Q53 | added section
site/data/guide/dc-capacity.js | dcc-interview | Follow-up chain: why this Amazon org | new block, tagged more (3 steps) | Q3, Q53 | chain
site/data/guide/dc-capacity.js | dcc-interview | Amazon supply chain and procurement loops | sources: Amazon's interview guide (aboutamazon.com, 2025, already cited elsewhere on the site) and Amazon's "6 things every candidate should know" (2025), both opened | Q3, Q53 | source
site/data/guide/dc-capacity.js | dcc-interview | (section) | 1 more recall check | Q3 | deepened

### Re-scores

| Id | Old score | New score | Site item that now answers it |
|---|---|---|---|
| Q78 | Missing | Covered | dcc-proc 'Ethics: quotes, gifts and conflicts of interest' (skipping quotes row and 60 second answer) |
| Q83 | Missing | Covered | dcc-proc ethics block (gifts and meals row) |
| U19 | Missing | Covered | dcc-proc ethics block (meeting off site row) |
| Q3 | Shallow | Covered | dcc-interview 'Amazon supply chain and procurement loops' and 'Follow-up chain: why this Amazon org'; prompt all-b04 and the Amazon values in the behavioral drill |
| Q53 | Shallow | Covered | as Q3 |

### Counts and checks

- 3 new tagged blocks, one of them a follow-up chain, so the file then had 56 new tagged blocks and 25 new chains, plus an Amazon row in the employer table.
- Re-scores across both requests: 58 rows of coverage-supply.md addressed, 56 now Covered, 2 still Shallow (Q17, U51).
- `node tools/subject-picks.js`: wrote site/data/picks.js, 208 subjects.
- `node check-data.js`: 81 problems, none from this pass. They are other sessions' work in progress: 79 unused `qb2_` sources in interview guide se, `data/guide/changes.js` not in files.js, and `linux#kernel` with no subject. On a copy of the site with the unlisted file removed, the only problems left were the same se sources and the linux topic.
- `node tests/serve-test.js`: 42 passed, 0 failed.
- In the browser, both blocks render in place, the employer table fits the page, and the link opens the behavioral drill with Amazon selected and its Leadership Principles shown.

## 5. Third request: freight and logistics analysis (2026-12-23)

Research note 47 ranks "Freight and logistics analysis" 10th of the most asked topics: 8 dated rows, all from vendor question lists, scored 1 Covered and 7 Shallow because `dcc-freight` had not been deepened. The 8 rows are Q81, Q85, Q86, Q87, Q88, Q89, Q90 and Q95 in `coverage-supply.md`. Tags follow the evidence: the blocks a logistics analyst posting centers on are tagged More important, each with a follow-up chain; the section's note says it is Less important for the other roles in this family; expediting and 3PLs, asked once each, are tagged Less important. Research note 47 and the day's report were not edited.

### Change log

site/data/guide/dc-capacity.js | dcc-freight | In one minute | two lines added: choosing a mode; comparing quotes by re-rating and suppliers by landed cost | Q87, Q81 | deepened
site/data/guide/dc-capacity.js | dcc-freight | (relevance note) | says the worked questions come from vendor lists, More important for logistics analysts and planners, Less important for other roles; points buyers to landed cost | all 8 | tag change
site/data/guide/dc-capacity.js | dcc-freight | A spend analysis on a small table | new block, tagged more: four lanes worked per cwt, consolidation, an outlier lane, accessorials, about $43,500 found with the service cost of each | Q88 | added section
site/data/guide/dc-capacity.js | dcc-freight | Follow-up chain: freight savings | new block, tagged more (the 8% follow-up, proving a saving) | Q88 | chain
site/data/guide/dc-capacity.js | dcc-freight | Modes: which one wins when | new block, tagged more: parcel, LTL, volume LTL, truckload, intermodal, air, ocean; air chargeable weight; 60 second answer | Q85 to Q90 (background) | added section
site/data/guide/dc-capacity.js | dcc-freight | Follow-up chain: choosing a mode | new block, tagged more | (mode choice) | chain
site/data/guide/dc-capacity.js | dcc-freight | What drives a freight rate | new block, tagged more: distance and lane, weight and minimums, density and class with a worked pallet and the 2025 density scale, discounts, fuel surcharge, accessorials, market; key terms | Q87 | added section
site/data/guide/dc-capacity.js | dcc-freight | Follow-up chain: what drives your freight rate | new block, tagged more | Q87 | chain
site/data/guide/dc-capacity.js | dcc-freight | Comparing carrier quotes built differently | new block, tagged more: a per-pound quote and a per-pallet quote re-rated on one week of shipments, and where each wins | Q87 | added section
site/data/guide/dc-capacity.js | dcc-freight | Follow-up chain: comparing carrier quotes | new block, tagged more | Q87 | chain
site/data/guide/dc-capacity.js | dcc-freight | Late deliveries: carrier or warehouse? | new block, tagged more: timestamps split into warehouse, pickup and transit time, five late orders worked | Q85 | added section
site/data/guide/dc-capacity.js | dcc-freight | Follow-up chain: late deliveries | new block, tagged more | Q85 | chain
site/data/guide/dc-capacity.js | dcc-freight | Matching shipments to carrier invoices | new block, tagged more: key cleaning, three match rounds, accounting for every row, auditing matched pairs | Q86 | added section
site/data/guide/dc-capacity.js | dcc-freight | Follow-up chain: matching invoices | new block, tagged more | Q86 | chain
site/data/guide/dc-capacity.js | dcc-freight | Rebalancing a routing guide | new block, tagged more: expected cost per load with tender rejections worked for three set-ups; rules for moving volume | Q89 | added section
site/data/guide/dc-capacity.js | dcc-freight | Follow-up chain: the routing guide | new block, tagged more | Q89 | chain
site/data/guide/dc-capacity.js | dcc-freight | Landed cost: comparing suppliers in different places | new block, tagged more: three suppliers worked per unit with duty, fees and the cost of stock in transit; what else to check; duty value in the US against CIF | Q81 | added section
site/data/guide/dc-capacity.js | dcc-freight | Follow-up chain: landed cost | new block, tagged more (incl. a tariff change) | Q81 | chain
site/data/guide/dc-capacity.js | dcc-freight | When to pay for faster shipping | new block, tagged less: worked expedite decision, partial expedite, 60 second answer | Q90 | added section
site/data/guide/dc-capacity.js | dcc-freight | Choosing or renewing a 3PL | new block, tagged less: rate card re-pricing, minimums, service levels, billing audit, liability (warehouse cap, carrier claims), systems, exit, broker registration; 60 second answer | Q95 | added section
site/data/guide/dc-capacity.js | dcc-freight | (section) | 13 sources added (18 links in all), 4 recall checks, summary line, time 80 minutes | all 8 | source
site/data/guide/dc-capacity.js | dcc-proc | Comparing bids: leveling, total cost and scorecards | landed cost row with a link to Freight cost analysis | Q81 | deepened
site/data/guide/dc-capacity.js | dcc-supply | Trucking: LTL, freight class and accessorials | pointer now names modes, freight rates and class by density | Q87 | deepened
site/data/q/supply.js | su-35 | intermodal on a long lane | new, more | (mode choice) | quiz
site/data/q/supply.js | su-36 | freight class from density | new, more | Q87 | quiz
site/data/q/supply.js | su-37 | fuel surcharge on net linehaul | new, more | Q87 | quiz
site/data/q/supply.js | su-38 | comparing quotes of different shapes | new, more | Q87 | quiz
site/data/q/supply.js | su-39 | landed cost per unit | new, more | Q81 | quiz
site/data/q/supply.js | su-40 | late delivery: carrier transit | new, more | Q85 | quiz
site/data/q/supply.js | su-41 | cleaning PRO keys before matching | new, more | Q86 | quiz
site/data/q/supply.js | su-42 | routing guide expected cost | new, more | Q89 | quiz
site/data/q/supply.js | su-43 | expedite only the gap | new, less | Q90 | quiz
site/data/q/supply.js | su-44 | warehouse liability cap | new, less | Q95 | quiz
site/data/q/supply.js | su-45 | 9 months to file a freight claim | new, less | Q95 | quiz
site/data/q/supply.js | su-46 | proving a freight saving | new, less | Q88 | quiz
site/data/subjects.js | freight | Freight cost analysis | su-35 to su-46 added; "can" line now names modes and quote comparison | all 8 | quiz

Sources opened and checked for this pass: NMFTA on LTL and truckload; Old Dominion on accessorials and on the 2025 density scale; EIA's FAQ on diesel fuel surcharges; Estes and Oak Harbor fuel surcharge pages; AAR on intermodal; FreightWaves on rail intermodal (about 500 miles, about a day slower); Maersk on air chargeable weight; trade.gov on landed cost; 19 U.S.C. 1401a; SAP's X12 214 guide; UCC 7-204; 49 U.S.C. 14706; 49 CFR 387.307; the ASCM CPIM exam content manual for expediting. FMCSA's own pages refused automated fetches (403), so broker registration cites 49 CFR 387.307. UPS's dimensional weight page refused access, so parcel divisors are not given.

### Re-scores

| Id | Old score | New score | Site item that now answers it |
|---|---|---|---|
| Q81 | Shallow | Covered | dcc-freight 'Landed cost: comparing suppliers in different places' and its chain; quiz su-39; dcc-proc landed cost row |
| Q85 | Shallow | Covered | dcc-freight 'Late deliveries: carrier or warehouse?' and its chain; quiz su-40 |
| Q86 | Shallow | Covered | dcc-freight 'Matching shipments to carrier invoices' and its chain; quiz su-41 |
| Q87 | Shallow | Covered | dcc-freight 'Comparing carrier quotes built differently', 'What drives a freight rate' and their chains; quiz su-36 to su-38 |
| Q88 | Covered | Covered, deeper | dcc-freight 'A spend analysis on a small table' and 'Follow-up chain: freight savings'; quiz su-46 |
| Q89 | Shallow | Covered | dcc-freight 'Rebalancing a routing guide' and its chain; quiz su-42 |
| Q90 | Shallow | Covered | dcc-freight 'When to pay for faster shipping' (tagged less); quiz su-43 |
| Q95 | Shallow | Covered | dcc-freight 'Choosing or renewing a 3PL' (tagged less); quiz su-44, su-45 |

The topic moves from 1 Covered and 7 Shallow to 8 Covered. U51 (a shipment delayed, damaged or held in customs) gains the freight claim rule in the 3PL block but stays Shallow: customs holds are still not covered.

### Counts and checks

- dcc-freight: 18 new tagged blocks: 8 More important blocks, each with its follow-up chain (8 chains), and 2 Less important blocks. 12 new quiz items (su-35 to su-46), every wrong option with a reason, no right option the only longest.
- Across all three requests: 74 new tagged blocks (119 in the file, up from 45), 33 of them follow-up chains; 49 new quiz items; 4 exercises; 65 Shallow or Missing rows of coverage-supply.md addressed, 63 now Covered, 2 still Shallow (Q17, U51); Q88, already Covered, was deepened.
- `node tools/subject-picks.js`: wrote site/data/picks.js, 225 subjects (other sessions added subjects in the meantime). The freight subject now lists 16 questions.
- `node check-data.js`: 31 problems, none from this pass: other sessions' unused sources in interview guide coding, and se and design topics with no subject.
- `node tests/serve-test.js`: 42 passed, 0 failed.
- In the browser at tablet width (768 px), the Freight cost analysis section fits the page, and none of its nine tables needs to scroll.

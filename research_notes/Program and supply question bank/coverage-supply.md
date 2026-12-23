# Coverage check: procurement, supply chain, logistics and industrial engineering questions against the study site (2026-12-23)

Inputs, all in this folder: `procurement-supply-ie-questions.md` (the question bank), `depth-standards-and-postings.md` (depth levels) and `00-site-inventory-before.md` (site inventory for roles pm and dc-capacity). The site was read directly in `site/data/` (guides, quizzes, terms, exercises, behavioral prompts, subjects and job families) on 2026-12-23. No site file was changed.

## Bottom line

- Table 1a (counted, 2024 to 2026): 93 questions scored (Q1 to Q95 without the omitted Q66 and Q67). 37 Covered, 42 Shallow, 14 Missing.
- Table 1b (undated, older or date in conflict): 57 items scored. 22 Covered, 25 Shallow, 10 Missing. Counted apart from 1a.
- The site is strongest where the earlier topic check pointed it: the buying cycle, bids, purchase to pay, Incoterms, MRP netting, the shortage report, reorder point, Excel lookups and the timed Excel test, freight savings, and most behavioral prompts. Nearly every textbook procurement item in 1b is Covered.
- It is weakest on what dated candidate reports ask most: open supply chain cases (7 dated reports, none Covered), line balancing and bottleneck stories for industrial engineers (4 dated reports), safety stock and service level beyond a fixed number (the most repeated technical term, 1 of 8 items Covered), demand forecasting and S&OP (0 of 6 Covered), and planner KPIs and the planning cycle.
- Buyers face a different kind of gap: the only dated buyer technical chain (POs a week, then average value, then which vendors) asks for the candidate's own numbers, and the site gives no guidance for answering it. Experience questions as a group: 3 of 9 Covered.
- Amazon is allowed again, and site procurement manager is one of the target roles, but Amazon's Leadership Principles are not shown on the dc-capacity behavioral page, so the Amazon loop questions get only generic prompts.

## How the scoring was done

- **Covered**: a site item a dc-capacity learner reaches (a dcc-* guide section, a subject linked from the procure, logistics or ie job family, a quiz, a term card, an exercise or a behavioral prompt) answers the question at the depth it asks. Depth levels follow `depth-standards-and-postings.md`: 1 know the term, 2 explain and compare, 3 calculate by hand, 4 do it in the tool, 5 judge trade-offs.
- **Shallow**: an item touches the question but below the depth asked, or the answer sits only in another role's material (pm, analyst, support, solutions) that the supply job families do not link, or only in a term card when a worked method is asked.
- **Missing**: no site item answers it.
- **Experience questions** (how many POs, which systems, your OEE work) are Covered only if a behavioral prompt or a 'Say it in 60 seconds' block shows how to answer that kind of question. Otherwise Missing, and the row says so. There is no Shallow for these.
- **Behavioral questions** are scored against `behavioral.js`. Covered if an all-* or dcc-* prompt fits; Shallow if a fitting prompt exists only under another role, or the fit is partial; Missing if none. The row says 'Behavioral'. How deep the guidance in each prompt goes is left to the behavioral coverage notes.
- **'Why this company'** questions are Covered by prompt all-b04 (three sentences, the employer's own words), except Amazon: its loop is built on Leadership Principles that the site holds for pm, support, dc-tech and bi-ae but does not show in the dc-capacity employer picker, so the Amazon items are Shallow.
- Site items are named by section id and heading, quiz id, term id, exercise id or prompt id. Quiz and exercise text is not quoted.
- Role groups for the rollup: buyer and procurement (Q7 to Q12, Q17 to Q19, Q76 to Q84); site procurement manager (Q1 to Q6, the Amazon site procurement and procurement manager loops); supply chain and planner (Q13 to Q16, Q20 to Q58); logistics (Q59 to Q61, Q85 to Q95); industrial engineer (Q62 to Q75). Table 1b items are grouped by their role title in the bank. Q13 to Q16 sit under the bank's procurement heading but are for a supply chain analyst, so they count as supply chain.
- Source strength: candidate reports are Q1 to Q75 and U1 to U56 (U46 is a personal blog by a candidate); vendor lists are Q76 to Q95 and U57.

## Table 1a: counted questions (2024 to 2026)

### Procurement, buying and sourcing (bank section; Q1 to Q6 are the site procurement manager group, Q13 to Q16 are supply chain)

| Id | Short question | Topic | Best site item | Score | What is missing |
|---|---|---|---|---|---|
| Q1 | Disagreed with your manager | Behavioral: disagreement | Prompt dcc-b13 (disagreed with your manager) | Covered | Behavioral. Amazon is not in the dc-capacity employer picker, so the link to its Leadership Principles is not made for this role. |
| Q2 | Did something outside your job scope | Behavioral: ownership | Prompt dcc-b01 (a problem that was not your job) | Covered | Behavioral. Same Amazon note as Q1. |
| Q3 | Why this particular Amazon org | Behavioral: why us | Prompt all-b04 (why here, three sentences) | Shallow | Behavioral. Method is there, but Amazon has no row in dcc-interview and no values in this role's employer picker. |
| Q4 | A fast decision without enough data | Behavioral: judgment | Prompt dcc-b16 (deadline went wrong, act fast) is the closest; sup-b08 (support role only) | Shallow | Behavioral. No dc-capacity prompt on deciding with incomplete data and saying what would change your mind. |
| Q5 | Conflict with a stakeholder, how resolved | Behavioral: conflict | Prompts dcc-b06 (team with other priorities), dcc-b14 (convinced people who did not report to you) | Covered | Behavioral. |
| Q6 | Disagreed on a fix and changed their mind | Behavioral: persuasion | Prompts dcc-b13, dcc-b14; choice drill dcc-k08 | Covered | Behavioral. |
| Q7 | How many POs you placed a week | Experience: buying volume | None. dcc-proc 'Purchase to pay' explains the PO flow; all-b02 asks for one result per job | Missing | Experience question with no answer guidance: nothing tells a buyer to have PO count, spend and categories ready as numbers. |
| Q8 | Follow-up: average PO dollar value | Experience: spend | None | Missing | Experience question with no answer guidance (second step of the Crown chain). |
| Q9 | Follow-up: name vendors you bought from | Experience: suppliers | None | Missing | Experience question with no answer guidance: no advice to list suppliers and categories, or what to say if they are confidential. |
| Q10 | On site role: still want hybrid? | Screening: location | Subject recruiter (se#recruiter, place and travel: a clear yes or no) | Covered | Screening advice sits in the shared recruiter subject, not in dcc-interview. |
| Q11 | Passport and visa valid for travel | Screening: travel | Subject recruiter (se#recruiter, place and travel) | Covered | Documents are not named, but a clear yes or no is the advice. |
| Q12 | Your English level | Screening: language | None | Missing | Can skip for a fluent speaker. |
| Q13 | Experience choosing suppliers | Experience: supplier selection | dcc-proc 'The sourcing cycle' and 'Comparing bids' (60 second answers); exercises dcc-m01, dcc-w03 | Covered | Method and a spoken answer exist; no prompt for a story of one supplier choice with numbers. |
| Q14 | Experience procuring materials for a project | Experience: project buying | dcc-bids 'The bid cycle' (60 second answer); dcc-supply back-scheduling; exercise dcc-c08 | Covered | Covered as method; no prompt for a project buying story. |
| Q15 | Timed case, 30 minutes prep, panel names what you missed | Open supply chain case | dcc-analysis 'Working a scenario out loud'; ana-case (analyst role) | Shallow | No supply chain case to practice with a prep timer, and no checklist of the elements panels say candidates miss. |
| Q16 | Projects you have worked on | Behavioral: projects | Prompt all-b02 (two jobs or projects, one result each); dcc-b11, dcc-b12 | Covered | Behavioral. |
| Q17 | Adapted to a changed task or a tight deadline (recorded video) | Behavioral: adapting, recorded video | Prompt dcc-b16 (deadline); pm-s10 and ana-b09 (other roles only) | Shallow | Behavioral. Deadline part covered; changed assignment has no dc-capacity prompt, and dcc-interview has no recorded video advice (it sits in the analyst and dc-tech guides). |
| Q18 | A problem came up and how you handled it | Behavioral: problem | Prompts dcc-b16, dcc-b07, dcc-b23 | Covered | Behavioral. |
| Q19 | Role play: negotiate with a supplier | Negotiation role play | dcc-negotiate 'Preparing and running the negotiation' (60 second answer), 'When you have little leverage'; quiz pr-14, pr-15; exercise dcc-j02 | Shallow | Preparation is taught at depth 2; no role play script or practice against a counterpart who pushes back. |

### Supply chain analyst, planner and S&OP

| Id | Short question | Topic | Best site item | Score | What is missing |
|---|---|---|---|---|---|
| Q20 | Walk through your background | Behavioral: intro | Prompt all-b02 (tell me about yourself) | Covered | Behavioral. |
| Q21 | Why Tesla | Behavioral: why us | Prompt all-b04 | Covered | Behavioral. Method only; Tesla is not in the employer picker. |
| Q22 | What supply chain work excites you | Behavioral: motivation | Prompts dcc-b25 (why this industry), all-b04 | Covered | Behavioral. |
| Q23 | Deep questions on supply chain basics and automation | Supply chain basics and automation | dcc-supply, dcc-mrp, dcc-proc; prompt dcc-b21 (automated a process) | Shallow | Basics are covered; supply chain automation (warehouse systems, planning system automation) is not mentioned. |
| Q24 | How you set service level and safety stock | Safety stock and service level | dcc-supply 'Inventory: reorder point, safety stock and counts' (fixed 20 units, no formula); term safety-stock (z method, 95% gives 1.65); pm-cost 'Supply planning math' (pm role, Can skip) | Shallow | No guide text on choosing a service level (by item class, stockout cost against holding cost), and no z worked example in the dc-capacity guide. |
| Q25 | How you deal with bad suppliers | Supplier performance | Prompt dcc-b23; pm-vendors 'Scorecards, late suppliers and single sources'; quiz pr-12, vend-10; exercise dcc-r02 | Covered | A formal corrective action step (request, improvement plan, exit) is not spelled out. |
| Q26 | A shortage scenario: what do you do | MRP and shortages | dcc-mrp 'Working the shortage report' (60 second answer) | Covered | Nothing important. |
| Q27 | A reorder point question | Reorder point | dcc-supply 'Inventory' (ROP worked example); quiz su-03; exercise dcc-c05 | Covered | Nothing important. |
| Q28 | Walk through the MRP process | MRP | dcc-mrp 'How MRP works out what to order' (worked netting, 60 second answer); quiz su-14, su-15 | Covered | Nothing important. |
| Q29 | Follow-up: which KPIs you would watch | Planner KPIs | Pieces only: term supplier-scorecard (OTIF), dcc-forecast (MAPE), pm-cost 'Choosing KPIs' (pm role) | Shallow | No planner KPI set in one place (on-time delivery, shortages, inventory turns or days of supply, forecast accuracy, schedule adherence, past due orders). |
| Q30 | Follow-up: how to improve the supply planning process | Improving planning | None. dcc-mrp says to record the cause of each shortage | Missing | Nothing on reviewing planning parameters (lead times, lot sizes, safety stock), master data quality or the planning cadence. |
| Q31 | Organize the supply chain of a new warehouse | Warehouse and network case | None (dcc-capacity is data center space and power) | Missing | No warehouse setup case (flows, layout, inventory policy, systems, staffing). |
| Q32 | Explain how you calculate safety stock | Safety stock | Term safety-stock (formula and example); pm-cost 'Supply planning math' and quiz cost-10 (pm role) | Shallow | Formula reaches this role only as a term card; no dc-capacity quiz or exercise computes it. |
| Q33 | Explain linear regression | Regression for forecasting | ana-stats regression row; term regression (analyst and bi-ae roles only) | Shallow | Not on the dc-capacity path, and not explained for demand forecasting (trend, drivers, residuals). |
| Q34 | Case: safety stock with statistical methods | Safety stock case | Same items as Q32 | Shallow | No worked case from a demand history (mean, standard deviation, z, lead time variation). |
| Q35 | Your S&OP background and planning systems | S&OP and systems | None. dcc-forecast weekly gap list is the closest | Missing | Experience question with no answer guidance; no S&OP section and no advice on describing the ERP or planning tools you used. |
| Q36 | Case round, about 40 minutes prep | Open supply chain case | dcc-analysis 'Working a scenario out loud'; ana-case (analyst role) | Shallow | Same as Q15. |
| Q37 | Scenario: solve a supply chain problem | Open supply chain scenario | dcc-analysis 'Working a scenario out loud'; exercises dcc-r02, dcc-m02, dcc-m04 | Shallow | Buyer scenarios exist; no planner or logistics scenarios (demand spike, transport disruption, warehouse overload). |
| Q38 | Why join (Microsoft) | Behavioral: why us | Prompt all-b04; dcc-interview Microsoft row; Microsoft in the employer picker | Covered | Behavioral. |
| Q39 | Essential KPIs for a planner | Planner KPIs | Same pieces as Q29 | Shallow | Same as Q29. |
| Q40 | End-to-end activities of a planner | Planning cycle | dcc-mrp, dcc-forecast, dcc-supply (separate parts) | Shallow | No end-to-end planning cycle (demand, master schedule, MRP, release, follow-up, report). |
| Q41 | Walk through your resume | Behavioral: intro | Prompt all-b02 | Covered | Behavioral. |
| Q42 | Why this role here (Applied Materials) | Behavioral: why us | Prompt all-b04 | Covered | Behavioral. |
| Q43 | Percentage logic puzzle aloud, then reconsider | Logic and aptitude | ana-case mental math (analyst role); subject tests (se#assessment) | Shallow | No aptitude or logic puzzle practice for this role, and no advice on re-checking an answer out loud. |
| Q44 | Data analysis and supply chain optimization case | Open supply chain case | dcc-analysis 'Working a scenario out loud'; dcc-freight 'Finding savings in a year of freight bills' | Shallow | The freight case is the one worked optimization; none on inventory or assortment for a retail planner. |
| Q45 | Follow-up: find data that is not readily available | Data gaps in a case | Exercise dcc-j03 (data gap before a deadline); ana-b10 (analyst role) | Shallow | Nothing on where to find proxy data (system exports, supplier data, samples, estimates with ranges). |
| Q46 | A time you led a project | Behavioral: leading | pm-s01 (pm and support only); the dc-capacity story list names it | Shallow | Behavioral. No dc-capacity prompt with guidance. |
| Q47 | Tough feedback from a stakeholder | Behavioral: feedback | cb-04 (data-ai, devops), sef-p07 (solutions) | Shallow | Behavioral. No dc-capacity prompt on receiving feedback. |
| Q48 | Your leadership style | Behavioral: leadership | None | Missing | Behavioral. No prompt. |
| Q49 | Damaged package: where did it happen, how to fix the process | Shipping damage case | dcc-supply 'Ocean and customs' (bill of lading); dcc-ie 'Lean, Six Sigma and control charts' (DMAIC) | Shallow | No process-fault case: map the handoffs, find where damage enters, fix and check. |
| Q50 | Reasoning on inventory, warehouse work and delivery delays | Warehouse operations | dcc-supply; dcc-freight; exercise dcc-r02 | Shallow | Inventory and freight covered; warehouse operations (receiving, put-away, picking, shipping) not covered. |
| Q51 | Online test: aptitude, supply chain basics, Excel | Online test | dcc-analysis 'A timed Excel test'; quiz su-01 to su-19; subject tests (se#assessment) | Shallow | Excel and basics covered; no numerical or logical reasoning practice. |
| Q52 | Company values; read our website? | Behavioral: values | Prompt all-b04 (use the employer's own words from its site) | Covered | Behavioral. |
| Q53 | Why Amazon | Behavioral: why us | Prompt all-b04 | Shallow | Behavioral. Amazon is not in this role's employer picker or dcc-interview. |
| Q54 | Shared goal, opinions did not line up | Behavioral: disagreement | Prompts dcc-b13, dcc-b06 | Covered | Behavioral. |
| Q55 | Used data to make a decision | Behavioral: data | Prompt dcc-b11; choice drill dcc-k07 | Covered | Behavioral. |
| Q56 | SQL assessment, then an analytical case | SQL and case | dcc-analysis 'SQL' (Less important); quiz dcc-an-06, dcc-an-08; SQL exercises (finance and marketing tables) | Shallow | SQL practice exists but none on orders, shipments or stock; the case part is as Q15. |
| Q57 | Industrial experience; strengths and weaknesses | Behavioral: intro, weakness | Prompts all-b02, all-b03 | Covered | Behavioral. |
| Q58 | Overtime, weekends, public holidays | Screening: availability | Prompt dcc-b24 (overtime, weekend, on-call); subject recruiter | Covered | Nothing important. |

### Logistics

| Id | Short question | Topic | Best site item | Score | What is missing |
|---|---|---|---|---|---|
| Q59 | Which Excel functions; VBA; pivot tables | Excel | dcc-analysis 'Excel functions that come up' (60 second answer); ana-excel | Shallow | Functions and pivots covered; VBA and macros appear nowhere on the site. |
| Q60 | Excel test | Excel test | dcc-analysis 'A timed Excel test' (drill of 200 PO lines) | Covered | Nothing important. |
| Q61 | Excel logic test with HR questions | Excel logic | dcc-analysis; quiz an-10 (IF against IFERROR); ana-excel | Shallow | No practice with nested IF, IFS, AND and OR (our reading of 'logic test'; the report gives no detail). |

### Industrial engineering and manufacturing (Q66 and Q67 omitted in the bank, not scored)

| Id | Short question | Topic | Best site item | Score | What is missing |
|---|---|---|---|---|---|
| Q62 | A bottleneck you found and fixed | Bottleneck story | dcc-ie 'Tool capacity and the bottleneck'; quiz fab-09; prompt dcc-b11 | Shallow | Method is for fab tool groups; no story prompt for a bottleneck you fixed and no manual line example. |
| Q63 | Teamwork: how to split many tasks | Behavioral: teamwork | Prompt dcc-b15 (several urgent requests) | Shallow | Behavioral. dcc-b15 is about your own priorities, not dividing work in a group. |
| Q64 | Five minute self intro, in turns | Behavioral: intro, group | Prompt all-b02 (60 to 90 seconds) | Shallow | Behavioral. Sized for 90 seconds; no five minute version and no group interview advice. |
| Q65 | Why should we hire you | Behavioral: why you | None | Missing | Behavioral. No prompt. |
| Q68 | 10-station line: balancing metric, workers per station | Line balancing | dcc-ie 'OEE and takt time' (Less important; takt worked; cycle above takt cannot keep up); term takt-time | Shallow | Takt is taught; balancing steps are not (minimum stations, workers per station rounded up, balance efficiency). |
| Q69 | Technical questions on manufacturing processes | Manufacturing processes | Subject fab (pm-fab, Can skip); quiz fab-03 to fab-06 | Shallow | Fab basics at outline level only. |
| Q70 | A challenge on a project | Behavioral: challenge | Prompts dcc-b16, dcc-b02 | Covered | Behavioral. |
| Q71 | Describe your resume in detail | Behavioral: intro | Prompt all-b02 | Covered | Behavioral. |
| Q72 | A mistake; one area to improve | Behavioral: mistake, weakness | Prompts dcc-b04, all-b03 | Covered | Behavioral. |
| Q73 | How you plan and stay organized | Behavioral: organization | Prompt dcc-b15 (closest) | Shallow | Behavioral. No prompt on your everyday system (list, calendar, tracker, weekly review). |
| Q74 | Self intro, projects, your view of the job | Behavioral: intro | Prompts all-b02, all-b04; the industrial engineering family page | Covered | Behavioral. |
| Q75 | Past work, customer service, fast pace | Behavioral: service, pace | Prompts all-b02, dcc-b05, dcc-b15 | Covered | Behavioral. |

### Vendor lists with 2025 or 2026 dates (weaker evidence)

| Id | Short question | Topic | Best site item | Score | What is missing |
|---|---|---|---|---|---|
| Q76 | Steps from requisition to paying the supplier | Purchase to pay | dcc-proc 'Purchase to pay' (60 second answer); quiz pr-07; term procure-to-pay | Covered | Nothing important. |
| Q77 | RFQ against RFP | RFx | dcc-proc 'The sourcing cycle'; quiz pr-01, pr-02; pm-vendors 'RFI, RFP and RFQ' | Covered | Nothing important. |
| Q78 | Manager asks you to skip quotes for a favored supplier | Ethics | None | Missing | No ethics text: competitive quote rules, written sole source reasons, how to push back. |
| Q79 | Track many open POs | PO follow-up | dcc-mrp 'Working the shortage report'; dcc-proc 'Purchase to pay' (acknowledgment) | Shallow | No open PO routine (sort by need date, aging, missing confirmations, weekly supplier check). |
| Q80 | Choose between suppliers | Supplier selection | dcc-proc 'Comparing bids'; exercises dcc-m01, dcc-w03 | Covered | Nothing important. |
| Q81 | Compare three quotes by landed cost and lead time | Landed cost | dcc-proc 'Comparing bids' (leveling, TCO); quiz pr-17; exercises dcc-m01, dcc-c06 | Shallow | No landed cost worked example (price, freight, duty, handling per unit) with lead time weighed in. |
| Q82 | Supplier says its price is final | Negotiation | dcc-negotiate check-yourself item on what else to negotiate; quiz pr-15 | Covered | Nothing important. |
| Q83 | Supplier offers a gift or dinner | Ethics | None | Missing | No gifts or conflict of interest guidance. |
| Q84 | Supplier keeps delivering late; now a week late | Late supplier | Exercises dcc-r02, dcc-m02, dcc-w01; dcc-mrp 'Working the shortage report'; quiz vend-10; prompt dcc-b23 | Covered | Nothing important. |
| Q85 | Carrier problem or warehouse problem when deliveries are late | Late delivery diagnosis | dcc-freight 'Carrier bids, routing guides and scorecards' (on-time by carrier) | Shallow | No method to split order-to-ship time from carrier transit time using timestamps. |
| Q86 | Join shipments to carrier invoices when keys differ | Data matching | dcc-analysis (TRIM, check row counts after joins); bi#reconcile; quiz ex-06, dcc-an-06 | Shallow | No worked match key for freight data (clean PRO or BOL numbers, match on date, lane and weight). |
| Q87 | Compare carrier quotes built differently | Normalizing freight quotes | dcc-proc 'Comparing bids' (leveling); dcc-freight (cost per pound, accessorials) | Shallow | No example that turns base rate, fuel, accessorials and minimums into cost per shipment on your own lanes. |
| Q88 | A freight saving and what it traded away | Freight trade-offs | dcc-freight 'Finding savings in a year of freight bills' (service risk for each idea, LTL to TL example); quiz su-16 | Covered | Nothing important. |
| Q89 | Rebalance a routing guide | Routing guide | dcc-freight 'Carrier bids, routing guides and scorecards' (Less important); quiz su-17 | Shallow | Terms covered; no method to move lane volume using cost and on-time scores while keeping backups. |
| Q90 | When paying for faster shipping is right | Expedite decision | Term expediting (price it against the cost of delay); dcc-mrp (faster freight as an option) | Shallow | No worked expedite decision (premium freight against line down, lost sales or penalties). |
| Q91 | Forecast with eight weeks of history | Short history forecasting | dcc-forecast; quiz dcc-an-05 (FORECAST.ETS) | Missing | No methods for short history (naive, moving average, smoothing, similar items, wide ranges). |
| Q92 | Safety stock for lumpy demand | Lumpy demand | Term safety-stock only | Missing | Nothing on intermittent demand (normal formula fails; use demand-size and interval, or a fixed buffer). |
| Q93 | Forecast accuracy and level of detail | Forecast error | dcc-forecast 'Checking a forecast' (MAPE, horizons, ranges); quiz cost-09 (pm role) | Shallow | No bias, MAD, weighted MAPE or tracking signal, and no advice on the level (item, site, week or month). |
| Q94 | Case for or against a second distribution center | Network case | None | Missing | No distribution network case (service time, freight, inventory, fixed cost). |
| Q95 | Review before renewing a 3PL contract | 3PL contract | pm-vendors SLA credits and scorecards (pm role); quiz vend-06, vend-07 | Shallow | Nothing on 3PL terms: rate cards, volume minimums, KPIs, billing audit, exit terms. |

## Table 1b: undated, older or date in conflict (counted separately)

| Id | Short question | Topic | Best site item | Score | What is missing |
|---|---|---|---|---|---|
| U1 | Sole source supplier late with long lead times | Sole source supplier | pm-vendors 'Scorecards, late suppliers and single sources'; dcc-negotiate 'When you have little leverage'; quiz pr-10, vend-10; term dual-sourcing | Covered | Nothing important. |
| U2 | Negotiate a contract with a sole source repair supplier | Negotiation, little leverage | dcc-negotiate 'When you have little leverage' | Covered | Nothing important. |
| U3 | Key things when selecting a supplier | Supplier selection | dcc-proc 'Comparing bids' (weighted scorecard) | Covered | Nothing important. |
| U4 | Reduce exchange rate risk when buying abroad | Exchange rate risk | None | Missing | No text on pricing in your own currency, forward contracts or price adjustment clauses. |
| U5 | Obsolete stock: sell now at book value or wait | Excess and obsolete stock | None | Missing | No holding cost or time value comparison for excess stock. |
| U6 | How comfortable are you with SAP | ERP | None | Missing | Experience question with no answer guidance on describing ERP work, or on answering when you have not used SAP. |
| U7 | Explain Incoterms FOB | Incoterms | dcc-supply 'Incoterms and FOB: who carries the risk' (60 second answer); quiz pr-11; exercise dcc-m05 | Covered | Nothing important. |
| U8 | Do you know Incoterms | Incoterms | dcc-supply 'Incoterms and FOB'; quiz su-05 to su-07 | Covered | Nothing important. |
| U9 | Types of Incoterms | Incoterms | dcc-supply 'Incoterms and FOB' (11 rules by mode) | Covered | Nothing important. |
| U10 | FOB and CIF when quoting a customer | Incoterms, seller side | dcc-supply 'Incoterms and FOB' | Shallow | CIF is named in the list but not explained; written from the buyer side only. |
| U11 | What is TCO | TCO | dcc-proc 'Comparing bids' (TCO example); quiz pr-13; exercise dcc-c06; term tco | Covered | Nothing important. |
| U12 | Rough TCO estimate for a vehicle fleet | TCO estimate | Exercise dcc-c06; dcc-proc 'Comparing bids' | Shallow | No practice building an estimate from round-number assumptions out loud. |
| U13 | Steps of procurement | Sourcing steps | dcc-proc 'The sourcing cycle'; exercise dcc-r01 | Covered | Nothing important. |
| U14 | The P2P cycle | Purchase to pay | dcc-proc 'Purchase to pay'; term procure-to-pay | Covered | Nothing important. |
| U15 | Handle vendor negotiations; and if it got difficult | Stalled negotiation | dcc-negotiate (walk-away, trade not concede) | Shallow | No spoken answer for the follow-up when talks stall. |
| U16 | Move a product A to B on a tight budget; it did not work, now what | Negotiation fallback | dcc-negotiate; dcc-freight (mode trade-offs) | Shallow | No fallback answer (other carriers or modes, split shipment, new dates, escalate the trade-off). |
| U17 | A negotiation you did: situation and outcome | Behavioral: negotiation | Prompt dcc-b18 | Covered | Behavioral. |
| U18 | Resolve conflict during a negotiation | Conflict in negotiation | dcc-negotiate (facts, trade not concede) | Shallow | No advice on keeping the relationship when talks turn tense. |
| U19 | Vendor suggests meeting off site | Ethics | None | Missing | No ethics text. |
| U20 | Supplier that is consistently late | Late supplier | Prompt dcc-b23; exercise dcc-r02; quiz vend-10, pr-12 | Covered | Nothing important. |
| U21 | Supplier cannot deliver for three months: the call | Supply failure | Exercises dcc-w01, dcc-r02; dcc-mrp 'Working the shortage report' | Covered | Nothing important. |
| U22 | How you used the shortage report | Shortage report | dcc-mrp 'Working the shortage report' (60 second answer) | Covered | Nothing important. |
| U23 | Find the errors on a purchase order | PO check | dcc-proc 'Purchase to pay'; exercise dcc-m04 (invoice on hold) | Shallow | No PO check list or practice PO with planted errors. |
| U24 | Predict inventory turns at a DC; what to ask first | Inventory turns | None | Missing | Inventory turns and days of supply are not defined anywhere on the site. |
| U25 | Inventory planning; safety stock; EOQ derivation; lot sizing | EOQ and lot sizing | dcc-supply 'Inventory' (EOQ formula, 'rarely asked'); term eoq; exercise dcc-c05 | Shallow | No EOQ derivation and no lot sizing rules (lot for lot, fixed period, minimums and multiples). |
| U26 | Parameter and safety stock changes: effect on inventory dollars and fill rate | Inventory trade-offs | dcc-supply 60 second answer (more variation needs more stock); term safety-stock (fill rate against cycle service) | Shallow | No average inventory math (half the order quantity plus safety stock) or fill rate effect. |
| U27 | Safety stock and incoming shipments to work off a backlog | Backlog recovery | dcc-mrp 'Working the shortage report'; dcc-supply | Shallow | No backlog plan (allocate supply by priority, draw down buffer, rebuild it). |
| U28 | Estimate first year sales of a new product | New product estimate | ana-case sizing and mental math (analyst role) | Shallow | Only for analysts; no planner version (similar products, launch curve, ranges). |
| U29 | How you measure forecast accuracy | Forecast error | dcc-forecast 'Checking a forecast'; term mape | Shallow | MAPE only; no bias, MAD or tracking signal. |
| U30 | Explain INDEX MATCH | Excel lookups | ana-excel (read by subject excel); quiz ex-05; term index-match | Covered | Nothing important. |
| U31 | Why VLOOKUP returns N/A | Excel lookups | Quiz ex-01, ex-06, dcc-an-01; ana-excel cleaning | Covered | Nothing important. |
| U32 | Excel test: formulas, pivot, VLOOKUP | Excel test | dcc-analysis 'A timed Excel test' | Covered | Nothing important. |
| U33 | Excel test where you pick the difficulty | Excel test | dcc-analysis 'A timed Excel test' | Covered | Nothing important. |
| U34 | Number formatting; rate your Excel; Tableau and SAP | Excel and tools | ana-excel; dcc-analysis | Shallow | No number formats, no advice on rating yourself, nothing on Tableau or SAP for this role. |
| U35 | One hour Excel test | Excel test | dcc-analysis 'A timed Excel test' | Covered | Nothing important. |
| U36 | Sourcing case: approach, factors, save without hurting quality; RFx experience | Sourcing case | dcc-proc 'The sourcing cycle' and 'Comparing bids'; exercises dcc-r01, dcc-m01 | Shallow | Approach covered; no savings levers (consolidate volume, review specs, should-cost, payment terms). |
| U37 | HackerRank test, mostly SQL | SQL test | Subject sql; SQL exercises; dcc-analysis 'SQL' | Covered | Practice tables are finance and marketing, not supply data. |
| U38 | An Excel Solver question | Excel Solver | None | Missing | Solver is not on the site. |
| U39 | An operations research question | Operations research | pm-cost 'Utilization and waiting' (Can skip; linked for IE only) | Shallow | Queuing only; no linear programming. |
| U40 | Why IE; six sigma project results; IE tools, VBA, simulation | Six sigma project | dcc-ie 'Lean, Six Sigma and control charts' (60 second answer); prompt dcc-b25 | Shallow | No six sigma project story frame; VBA and simulation absent. |
| U41 | What is behind OEE; improve it; takt calculation | OEE | dcc-ie 'OEE and takt time'; terms oee, takt-time | Shallow | Calculations covered; no method to raise OEE (find the biggest loss and attack it). |
| U42 | OEE and production experience | OEE experience | dcc-ie 'OEE and takt time' (definitions only) | Missing | Experience question with no answer guidance. |
| U43 | Cycle 120 seconds, takt 60: what would you do | Cycle against takt | dcc-ie 'OEE and takt time' (cycle above takt cannot keep up) | Shallow | States the problem; no list of actions (split work, add a parallel station, cut waste or changeover). |
| U44 | Calculate takt time from demand | Takt | dcc-ie 'OEE and takt time' (worked takt); term takt-time | Covered | Nothing important. |
| U45 | SPC, DOE, FMEA and troubleshooting | SPC, DOE, FMEA | dcc-ie 'Lean, Six Sigma and control charts'; quiz fab-11 | Shallow | SPC covered; DOE and FMEA absent. |
| U46 | Urgent line request; type 1 or type 2 error | Error types | Prompt dcc-b15; ana-stats Type I and II (analyst role) | Shallow | Error types only for analysts and not in control chart terms. |
| U47 | Written test with IQ items and IE problems | Aptitude and IE test | Subject tests (se#assessment); dcc-ie check-yourself items | Shallow | No IQ or aptitude practice. |
| U48 | How you derived an equation; written quiz; panel presentation | Explain your math, present | None | Missing | No advice on explaining the math in your own work or on a panel presentation. |
| U49 | How you would manage external vendors | Vendor management | pm-vendors 'The vendor lifecycle'; dcc-proc scorecards; prompt dcc-b07 | Covered | Nothing important. |
| U50 | Three warehouses, one over capacity | Warehouse network case | None | Missing | No warehouse capacity case (move stock, reroute orders, temporary space, cost per option). |
| U51 | Critical shipment delayed, damaged or held in customs | Shipment exceptions | Exercises dcc-r02, dcc-w01; dcc-supply 'Ocean and customs' (HTS, bill of lading, demurrage) | Shallow | Delay covered; no freight claim steps for damage or customs hold steps. |
| U52 | Lean multiple choice test, a case and Excel | Lean test | dcc-ie 'Lean, Six Sigma and control charts'; dcc-analysis | Shallow | Lean tools (waste types, 5S, value stream map, standard work, kanban) are not in dcc-ie. |
| U53 | Motivate a teammate; manage conflict in a project | Behavioral: motivating | Prompts dcc-b06, dcc-b14 (conflict part) | Shallow | Behavioral. No prompt on motivating a teammate. |
| U54 | Managerial or technical career track | Behavioral: career | None | Missing | Behavioral. No prompt. |
| U55 | A complex supplier issue: root cause, actions, results | Behavioral: supplier issue | Prompts dcc-b07, dcc-b23 | Covered | Behavioral. |
| U56 | Is a supplier ready for mass production; data before a ramp | Supplier readiness | dcc-qmsr 'Supplier controls under the QMSR' (approval only) | Shallow | No first article, PPAP, capacity check or process capability before a ramp. |
| U57 | Vendor bundle: three-way match fix; RFP steps; Little's Law with WIP caps; simulation or spreadsheet | Mixed bundle | dcc-proc 'Purchase to pay', exercise dcc-m04; dcc-proc 'The sourcing cycle'; dcc-ie Little's Law | Shallow | First two parts covered; Little's Law not tied to WIP caps or constraints; simulation absent. |

## Rollups

### Totals

| Table | Scored | Covered | Shallow | Missing |
|---|---|---|---|---|
| 1a, counted 2024 to 2026 | 93 | 37 | 42 | 14 |
| 1b, undated or older | 57 | 22 | 25 | 10 |

**1a by role group**

| Group | Scored | Covered | Shallow | Missing |
|---|---|---|---|---|
| Buyer and procurement | 18 | 8 | 4 | 6 |
| Site procurement manager | 6 | 4 | 2 | 0 |
| Supply chain and planner | 43 | 18 | 21 | 4 |
| Logistics | 14 | 2 | 9 | 3 |
| Industrial engineer | 12 | 5 | 6 | 1 |

**1b by role group (no site procurement manager items in 1b)**

| Group | Scored | Covered | Shallow | Missing |
|---|---|---|---|---|
| Buyer and procurement | 25 | 14 | 8 | 3 |
| Supply chain and planner | 17 | 6 | 7 | 4 |
| Logistics | 4 | 1 | 3 | 0 |
| Industrial engineer | 11 | 1 | 7 | 3 |

**1a by source strength**

| Group | Scored | Covered | Shallow | Missing |
|---|---|---|---|---|
| Candidate reports, all (Q1 to Q75) | 73 | 31 | 33 | 9 |
| Candidate reports, date pinned | 43 | 16 | 20 | 7 |
| Candidate reports, date likely | 30 | 15 | 13 | 2 |
| Vendor lists (Q76 to Q95) | 20 | 6 | 9 | 5 |

**1b by source strength**

| Group | Scored | Covered | Shallow | Missing |
|---|---|---|---|---|
| Candidate reports (U1 to U56) | 56 | 22 | 24 | 10 |
| Vendor lists (U57) | 1 | 0 | 1 | 0 |

**By kind of question**

| Group | Scored | Covered | Shallow | Missing |
|---|---|---|---|---|
| 1a behavioral | 32 | 21 | 9 | 2 |
| 1a screening | 4 | 3 | 0 | 1 |
| 1a technical, case, test and experience | 57 | 13 | 33 | 11 |
| 1b behavioral | 4 | 2 | 1 | 1 |
| 1b technical, case, test and experience | 53 | 20 | 24 | 9 |

Experience questions across both tables (Q7, Q8, Q9, Q13, Q14, Q35, U6, U22, U42): Q7 (M), Q8 (M), Q9 (M), Q13 (C), Q14 (C), Q35 (M), U6 (M), U22 (C), U42 (M). Letters: C Covered, S Shallow, M Missing.

What the rollups say:
- Behavioral prompts carry the site procurement manager group and the behavioral half of every group. The technical half of 1a is mostly Shallow: 13 Covered, 33 Shallow, 11 Missing.
- Logistics is the weakest group in 1a (2 of 14 Covered), but 11 of its 14 rows are vendor list items. Its three candidate items (Excel) score 1 Covered, 2 Shallow.
- Buyer textbook items are well covered in 1b (14 of 25 Covered); the buyer gaps in 1a are experience in numbers and ethics.
- Industrial engineering is the thinnest technical area: in 1a all 5 Covered industrial engineer rows are behavioral, and the three technical rows (Q62, Q68, Q69) are Shallow; in 1b only 1 of 11 is Covered (U44, takt from demand).
- Vendor list items score worse than candidate items (6 of 20 Covered against 31 of 73). They lean on freight, forecasting and ethics, which no dated candidate report asks.

## Ranked gap list

Order: dated candidate reports first, then other candidate reports, then vendor list items. Report counts follow the bank's topic rollup (section 4) where the topic matches it, and are counted from the rows here otherwise; one report can carry several questions. Score letters after each id: S Shallow, M Missing. 'Vendor only' marks gaps that come only from vendor lists.

| Rank | Topic | Reports: dated / other / vendor items | Questions with gaps | Roles | Tag | Where it should go |
|---|---|---|---|---|---|---|
| 1 | Open supply chain case or scenario: timed preparation, walk-through, missed elements, data gaps | 7 / 1 / 1 | Q15 (S), Q36 (S), Q37 (S), Q44 (S), Q45 (S). Also case rows filed under other topics: Q31, Q34, Q49, Q94, U50. | Supply chain analyst, manager, planner, merchandise planner | More important | New section, suggested id dcc-case ('Supply chain cases out loud'): a case method for supply problems, a checklist of the elements panels say get missed (cost, service, risk, data limits, who to tell, next step), and 4 to 6 timed cases with model walk-throughs. Keep dcc-analysis 'Working a scenario out loud' as the short version and link both ways. |
| 2 | Line balancing, bottlenecks and line metrics | 4 / 0 / 0 (2 of the 4 are the omitted Q66 row) | Q62 (S), Q68 (S) | Industrial engineer | More important | Deepen dcc-ie: a new block 'Line balancing and takt' (minimum stations from total work content and takt, workers per station rounded up, balance efficiency, what to do when a station is over takt), worked on a manual line, not only fab tool groups. Add a dcc-* behavioral prompt for a bottleneck you found and fixed. Consider raising 'OEE and takt time' from Less important for industrial engineers outside fabs. |
| 3 | Excel beyond lookups: logic functions, VBA, number formats, Solver | 3 / 2 / 0 | Q59 (S), Q61 (S), U34 (S), U38 (M). Q51's Excel part is fine; its gap is aptitude. | Logistics, pricing, supply chain and procurement analysts | More important | Deepen dcc-analysis 'Excel functions that come up': nested IF, IFS, AND, OR; custom number formats and dates stored as text; one short paragraph each on what VBA macros and Solver do and how to answer if you have not used them (tag those Less important). |
| 4 | Demand forecasting, S&OP and regression | 2 / 2 / 2 | Q33 (S), Q35 (M), U28 (S), U29 (S), Q91 (M), Q93 (S) | Supply chain analyst, planner, logistics analyst | More important | New section, suggested id dcc-demand ('Demand forecasting and S&OP'); dcc-forecast covers delivery forecasts only. Cover: simple methods for short history, error measures (MAD, MAPE, bias, tracking signal) and the level to measure at, regression for demand, the monthly S&OP steps, and how to describe the planning tools you used. Link term regression to dc-capacity. |
| 5 | Safety stock, service level and reorder point | 2 / 2 / 1 | Q24 (S), Q32 (S), Q34 (S), Q92 (M), U26 (S), U27 (S). Q27 (reorder point) is Covered. | Material planner, sourcing and supply chain, inventory analyst | More important | Deepen dcc-supply 'Inventory: reorder point, safety stock and counts': z times the standard deviation of lead-time demand worked from a demand history, how to choose a service level, variable lead times, lumpy demand, cycle service against fill rate, and the effect on average inventory dollars. Add an exercise (suggested id dcc-c09) and a dc-capacity quiz item; today the z method reaches this role only through term safety-stock and the pm-only quiz cost-10. |
| 6 | Lean tools and six sigma project stories | 2 / 2 / 0 (the dated two are Q62, filed under line metrics, and the omitted Q67) | U40 (S), U52 (S) | Industrial engineer, logistics | More important for industrial engineers | Deepen dcc-ie 'Lean, Six Sigma and control charts': it covers DMAIC and control charts but no lean tools (waste types, 5S, value stream map, standard work, kanban). Add a story frame for a lean or six sigma project with a measured result. |
| 7 | Warehouse operations and distribution network | 2 / 1 / 1 (also counted in the case row) | Q31 (M), Q50 (S), U50 (M), Q94 (M) | Supply chain manager and intern, logistics analyst | Less important (practice as cases) | Two cases in the new dcc-case (set up a new warehouse; one site over capacity or a second distribution center), plus a short block in dcc-supply on warehouse work (receiving, put-away, picking, shipping, one measure for each). |
| 8 | Logic puzzles and aptitude tests | 2 / 1 / 0, plus page statistics (an IQ test in about 15 percent of 13 Micron industrial engineer reports; Microsoft planner intern stages) | Q43 (S), Q51 (S), U47 (S) | Supply chain analyst and manager, industrial engineer | More important for Micron and supply chain analyst online tests; Less important otherwise | A block in dcc-interview (suggested heading 'Online and aptitude tests') that links subject tests (se#assessment): numerical reasoning with percentages and ratios, and how to re-check an answer out loud when asked to reconsider. |
| 9 | Planner KPIs, the planning cycle and improving it | 2 / 0 / 0 | Q29 (S), Q30 (M), Q39 (S), Q40 (S). Q26, Q28 and U22 are Covered. | Material planner, production planner | More important | Deepen dcc-mrp with 'Planner KPIs' (one table: what each measures, a sensible target, what moves it) and 'The planning cycle and how to improve it' (demand to report; reviews of lead times, lot sizes and safety stock; master data; exception messages). |
| 10 | Amazon Leadership Principles in site procurement and supply chain loops (behavioral) | 2 / 0 / 0 | Q3 (S), Q53 (S). Q1, Q2, Q5 and Q6 are Covered as prompts but miss the same link. | Site procurement manager, procurement manager, supply chain intern | More important if applying to Amazon | Add Amazon to the dc-capacity employer picker in behavioral.js (its values are already on the site for other roles) and an Amazon row to dcc-interview 'What is published'. |
| 11 | Adapting to a changed assignment, and recorded video rounds (behavioral) | 2 / 0 / 0 | Q17 (S) | Procurement analyst, procurement graduate | More important for buyer roles with a recorded first round | A dc-capacity prompt on a changed assignment (pm-s10 and ana-b09 are models) and a short recorded video block in dcc-interview; the procure family page already notes recorded first rounds at Bechtel. |
| 12 | Negotiation: role play and stalled talks | 1 / 3 / 0 | Q19 (S), U15 (S), U16 (S), U18 (S). Q82, U2 and U17 are Covered. | Buyer, purchasing agent | More important | Deepen dcc-negotiate with 'Running a role play' (open, anchor, trade, close, confirm in writing) and 'When talks stall or turn tense' (answers for the reported follow-ups: it got difficult; it did not work, now what). |
| 13 | ERP and planning systems | 1 / 2 / 0 | Q35 (M), U6 (M), U34 (S). Q35 is also in the forecasting row. | Supply chain analyst, buyer | More important (postings test depth 4 in the named system) | A block in dcc-interview (suggested heading 'Talking about the systems you used'): what you ran and which reports, at what depth, and an honest answer when the posting names a system you have not used. |
| 14 | Buyer experience in numbers, and PO tracking | 1 / 1 / 2 | Q7 (M), Q8 (M), Q9 (M), Q79 (S), U23 (S), U57 (S). Q76, U13 and U14 are Covered. | Purchasing agent, buyer, procurement associate | More important for buyers | A dc-capacity prompt or a dcc-interview block (suggested heading 'Your buying in numbers': POs a week, spend, typical PO value, categories, suppliers, systems). Add 'Tracking open orders' to dcc-proc 'Purchase to pay' and a PO error check exercise (suggested id dcc-m06). |
| 15 | Shipping damage, freight claims and customs holds | 1 / 1 / 0 | Q49 (S), U51 (S) | Supply chain manager, logistics analyst | Less important | The damaged package case in the new dcc-case, and a block in dcc-supply 'Ocean and customs' on claims and customs holds. |
| 16 | SQL on supply data and match keys | 1 / 0 / 1 | Q56 (S), Q86 (S). U37 is Covered. | Supply chain and data analysts, logistics analyst | Less important | In dcc-analysis 'SQL', one worked query that matches shipments to invoices with a cleaned key and a row count check, and one SQL exercise on orders or stock. |
| 17 | Manufacturing process knowledge | 1 / 0 / 0 | Q69 (S) | Manufacturing engineer | Less important | Subject fab already points to pm-fab; add more only if a posting names a process. |
| 18 | Supply chain basics and automation | 1 / 0 / 0 | Q23 (S) | Supply chain analyst | Less important | One block in dcc-supply on where automation sits (warehouse systems, planning system rules, scripts that clean data). |
| 19 | Fast decisions with incomplete data (behavioral) | 1 / 0 / 0 | Q4 (S) | Site procurement manager | Less important (More important for Amazon) | A dc-capacity prompt in behavioral.js. |
| 20 | Leading a project, stakeholder feedback, leadership style (behavioral) | 1 / 0 / 0 | Q46 (S), Q47 (S), Q48 (M) | Merchandise planner analyst | Less important | Three dc-capacity prompts in behavioral.js; pm-s01 and cb-04 are models. |
| 21 | Group interview: a five minute intro, splitting tasks (behavioral) | 1 / 0 / 0 | Q63 (S), Q64 (S) | Operations improvement engineer | Less important | A five minute version of all-b02 and a prompt on dividing work in a group. |
| 22 | Why should we hire you (behavioral) | 1 / 0 / 0 | Q65 (M) | Industrial engineer | Less important | An all-* prompt in behavioral.js. |
| 23 | Planning and staying organized (behavioral) | 1 / 0 / 0 | Q73 (S) | Engineering roles | Less important | A dc-capacity prompt in behavioral.js. |
| 24 | English level (screening) | 1 / 0 / 0 | Q12 (M) | Buyer | Can skip | Nothing. |
| 25 | OEE and cycle time above takt | 0 / 3 / 0 | U41 (S), U42 (M), U43 (S). U44 is Covered. | Industrial and manufacturing engineer | Less important | Deepen dcc-ie 'OEE and takt time': how to raise OEE (find the biggest loss first), what to do when cycle time is above takt, and a prompt for describing OEE work. |
| 26 | SPC, DOE, FMEA and error types | 0 / 2 / 0 | U45 (S), U46 (S) | Engineering, IPC engineer | Less important | Deepen dcc-ie: one row each for DOE and FMEA, and type 1 and type 2 errors in control chart terms (false alarm against missed shift). |
| 27 | Motivating a teammate, career track (behavioral) | 0 / 2 / 0 | U53 (S), U54 (M) | Industrial engineer, engineering | Can skip | Optional prompts. |
| 28 | Supplier ethics: gifts, skipped quotes, off-site meetings | 0 / 1 / 2 | Q78 (M), Q83 (M), U19 (M) | Procurement specialist | Less important (mostly vendor lists; worth a short block for public sector buyers) | A block in dcc-proc (suggested heading 'Ethics: gifts, quotes and conflicts of interest'). |
| 29 | TCO estimates and landed cost | 0 / 1 / 1 | Q81 (S), U12 (S). U11 is Covered. | Purchasing, procurement specialist | Less important | A landed cost example and a term card in dcc-proc 'Comparing bids', and one estimation exercise. |
| 30 | Little's Law with WIP caps, simulation | 0 / 1 / 1 | U57 (S), U40 (S). Both rows are filed under other topics; only part of each is this. | Industrial engineer | Can skip | One sentence in dcc-ie on WIP caps; skip simulation unless a posting names it. |
| 31 | Single undated items | 0 / 1 / 0 each | U4 (M), U5 (M), U10 (S), U24 (M), U25 (S), U36 (S), U39 (S), U48 (M), U56 (S). Exchange rate risk (Can skip); excess stock, sell or wait (Can skip); CIF and the seller side (Less important, cheap to add to dcc-supply); inventory turns and days of supply (Less important, but three saved postings name turns, so add the definitions to dcc-supply); EOQ derivation and lot sizing (Can skip); savings levers in a sourcing case (Less important, dcc-proc); operations research (Can skip); explaining your own math and a panel presentation (Less important, dcc-interview); supplier readiness for mass production (Less important, dcc-qmsr or dcc-proc). | Various | As listed | As listed. |
| 32 | Freight, carriers, routing guides and 3PL (vendor only) | 0 / 0 / 5 | Q85 (S), Q87 (S), Q89 (S), Q90 (S), Q95 (S). Q88 is Covered. | Logistics analyst | Less important (vendor lists only; the Legrand and Nebius postings name freight) | Deepen dcc-freight: late delivery diagnosis by timestamps, normalizing carrier quotes, rebalancing a routing guide, a rule for when to expedite, and what to review before a 3PL renewal. |

### Follow-up chains for the More important gaps

From the bank's section 5 and table 1a and 1b, paraphrased. Steps marked 'suggested' are ours, not from a report; use them only to practice, and replace them when a report shows the real follow-up.

**Open supply chain case (rank 1)**
- Applied Materials, supply chain analyst, Oct 2026: walk the panel through your case after 30 minutes of preparation; then the panel names key elements you missed; then your experience procuring materials for a project.
- The Home Depot, merchandise planner analyst, Aug 2024: walk through a data analysis and supply chain optimization case step by step; then how you would find and analyze data that is not readily available, with examples.
- Flipkart, supply chain manager, Sep 2026: a damaged package reaches a customer, where did the damage likely happen; then how you would fix the process; then questions on inventory, warehouse work and delivery delays.
- Deloitte, supply chain analyst, Nov 2026: the case interviewer kept returning to topics already covered, so expect a second pass on any weak step.

**Line balancing and bottlenecks (rank 2)**
- Micron, industrial engineer, Jul 2025: a time you found a bottleneck in production; then how you addressed it (the reviewer said analytics, lean and process improvement were being assessed).
- Siemens, industrial engineer, 2025 (likely): which metric you would use to balance a 10 station line; then how many workers each station needs. Suggested third step: demand rises a fifth, so takt falls; which station fails first and what you change.

**Excel (rank 3)**
- DHL Express, global pricing analyst, Sep 2025: which Excel functions you know; then VBA; then pivot tables.
- Samsung Electronics America, supply chain analyst (not pinned): quick number formatting questions; then rate your Excel from 1 to 10; then Tableau and SAP.
- Undated list items, paired by us: what makes VLOOKUP return N/A; then explain INDEX MATCH.

**Demand forecasting and S&OP (rank 4)**
- Deloitte, supply chain analyst, Nov 2026: your S&OP background; then which planning systems you have used.
- Pharmanovia, late 2025 to 2026 (likely): how you calculate safety stock; then explain linear regression; then a case calculating safety stock with statistical methods.
- Vendor list, Oct 2026, two items paired by us (vendor only): forecast with only eight weeks of history; then how you would measure its accuracy and at what level of detail.

**Safety stock and service level (rank 5)**
- Undated inventory analyst list: what you know about inventory planning; then safety stock; then derive EOQ; then lot sizing; then your data analysis steps.
- Pharmanovia (as above): safety stock calculation; then linear regression; then the statistical safety stock case.
- Tesla, material planner, 2025 to 2026 (likely; one report set, order not recorded): how you set service level and safety stock; a reorder point question; then the MRP chain under rank 9.

**Lean tools and six sigma stories (rank 6)**
- Micron, industrial engineer, Jul 2025: the bottleneck chain under rank 2.
- GlobalFoundries, industrial engineer, 2016 (older): why industrial engineering and why this company; then your six sigma project results; then IE tools, Excel, VBA and simulation.

**Aptitude and logic (rank 8)**
- Applied Materials, supply chain analyst, Dec 2024: a percentage logic puzzle solved out loud; then reconsider your answer. Suggested third step: explain how you would check it in a spreadsheet.

**Planner KPIs and the planning cycle (rank 9)**
- Tesla, material planner, 2025 to 2026 (likely): walk through the MRP process; then which KPIs you would look at; then how you would improve the supply planning process.
- Applied Materials, production planner, Jun 2025: the essential KPIs for a planner; then the end-to-end activities of a planner in this role.

**Amazon Leadership Principles (rank 10)**
- Amazon procurement loop, 2025: four to six rounds with a bar raiser, two to four questions per round, each turned into a discussion with follow-ups that the reviewer did not list. Openers are Q1 to Q6.
- Suggested follow-ups, not from a report: what data you had at the time; what you would do differently; the result in numbers; who disagreed and how it ended.

**Adapting and recorded video (rank 11)**
- Oxford Instruments (Aug 2025) and Haleon (Oct 2025): one recorded question each on adapting to a changed assignment or a tight deadline. A recorded round has no live follow-up; practice a two minute answer with a clear result.

**Negotiation (rank 12)**
- Undated purchasing agent list: how you would handle negotiations with vendors; then how you would handle it if it got difficult.
- Same list: negotiate moving a product from A to B on a tight budget and timeline; then it did not work, now what.
- Amici Procurement, buyer, 2024 to 2025 (likely): a supplier negotiation role play, with no follow-ups recorded. Suggested: the supplier says the price is final (vendor list Q82, Covered); then it will not move on lead time either; then what you write down after the call.

**ERP and planning systems (rank 13)**
- Deloitte (as under rank 4): S&OP background; then planning systems used.
- Lockheed Martin, buyer (not pinned): how comfortable you are with SAP. Suggested follow-ups: which screens or reports you used; how you would learn the employer's system in the first month.

**Buyer experience in numbers (rank 14)**
- Crown Technical Systems, purchasing agent, Sep 2024: how many POs you placed a week; then their average dollar value; then name some of the vendors you bought from.

## The most frequently asked topics and how the site scores on them

Counts are distinct candidate reports dated 2024 to 2026 from the bank's topic rollup, with other candidate reports and vendor items after them. The score counts every row of that topic in tables 1a and 1b.

| Topic | Reports: dated / other / vendor items | Current score |
|---|---|---|
| Open supply chain case or scenario | 7 / 1 / 1 | 0 Covered, 7 Shallow, 3 Missing (of 10) |
| Schedule, travel, location and language screening | 5 / 0 / 0 | 3 Covered, 0 Shallow, 1 Missing (of 4) |
| Excel (lookups, pivots, tests, VBA, Solver) | 4 / 7 / 0 | 6 Covered, 4 Shallow, 1 Missing (of 11) |
| Capacity, bottlenecks, line balancing, line metrics | 4 / 0 / 0 (2 in the omitted Q66 row) | 0 Covered, 2 Shallow, 0 Missing (of 2) |
| Safety stock, reorder point, service level (the most repeated technical term) | 2 / 3 / 1 | 1 Covered, 6 Shallow, 1 Missing (of 8) |
| Planning KPIs, MRP and shortages | 2 / 1 / 0 | 3 Covered, 3 Shallow, 1 Missing (of 7) |
| Demand forecasting, S&OP, regression | 2 / 2 / 2 | 0 Covered, 4 Shallow, 2 Missing (of 6) |
| Behavioral: background or resume walk-through | 6 reports (bank's loose count) | 6 Covered, 1 Shallow, 0 Missing (of 7) |
| Behavioral: why this company or role | 6 reports (bank's loose count) | 4 Covered, 2 Shallow, 0 Missing (of 6) |
| Behavioral: disagreement or conflict | Amazon, three ways, plus one more Amazon report | 4 Covered, 0 Shallow, 0 Missing (of 4) |

Read across: the four most asked technical topics (cases, Excel, line metrics, safety stock) hold 7 Covered rows out of 31, and 6 of those 7 are Excel. Screening and the common behavioral themes are Covered.

## Limits

- Q66 and Q67 are omitted in the bank (the employer asks candidates not to share its questions) and are not scored, so the 4 dated reports on line metrics rest on 2 scored rows.
- Most candidate items are Glassdoor search snippets, and 30 of the 73 scored candidate items in 1a have 'likely' dates. Scores judge the site, not the strength of the evidence; the rollups by source keep the two apart.
- Several reports give only the opening question, so 'at the depth asked' is a judgment. Where a report names a test or case without its content (Q36, Q60, Q61), the score judges whether the site prepares the format.
- The site was read as it stood on 2026-12-23. Other sessions may be editing site files; a later change can move a score. Ids and headings named here were checked against `site/data/` on that date.
- Behavioral rows score only whether a fitting prompt exists. How good each prompt's guidance is belongs to the behavioral coverage notes.

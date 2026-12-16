// Scenario practice for data center capacity, procurement, and logistics roles. Original scenarios.
// Every supplier, price, rating, and date in these items is invented for practice. Not any employer's test content.
// Types: calc (numbers to work out, with a worked answer), mc (one best answer, often with an exhibit),
// judge (pick most and least effective), rank (put in order), write (written message with a model).
window.SIM = [

/* ---------- calc ---------- */
{ id: 'c01', type: 'calc', title: 'How many servers fit on one rack circuit',
  scenario: 'A customer wants to fill a cabinet with servers that each draw 0.75 kW at peak. The cabinet has one 208 V three-phase circuit on a 30 A breaker, and the servers run at a power factor of 0.95. The load is continuous. Use the 80% rule.',
  parts: [
    { label: 'Usable apparent power of the circuit', unit: 'kVA', answer: 8.646, show: '8.6', tol: 0.1 },
    { label: 'Usable real power at power factor 0.95', unit: 'kW', answer: 8.214, show: '8.2', tol: 0.1 },
    { label: 'Most whole servers the circuit can carry', unit: 'servers', answer: 10, show: '10', tol: 0, why: '8.2 ÷ 0.75 = 10.95, and you cannot install 0.95 of a server, so round down.' }
  ],
  work: 'Step 1. Continuous limit: 30 A × 0.8 = 24 A.\nStep 2. Three-phase kVA = V × A × 1.732 ÷ 1,000 = 208 × 24 × 1.732 ÷ 1,000 = 8.65 kVA.\nStep 3. kW = kVA × power factor = 8.65 × 0.95 = 8.21 kW.\nStep 4. Servers = 8.21 ÷ 0.75 = 10.9, so 10 servers.\n\nSay it in one line: "One 30 A, 208 V three-phase circuit gives about 8.2 kW of continuous load, so 10 of these servers per circuit. For 12 servers, the cabinet needs a second circuit, which also gives the A and B feeds a 2N customer would want."',
  src: 'https://www.vertiv.com/en-us/support/faqs/power-distribution/power-definitions-and-terms/' },

{ id: 'c02', type: 'calc', title: 'Sellable power in a 2N hall',
  scenario: 'A hall has two UPS systems of 1,200 kW each in a 2N design. Customers have contracted 950 kW. Your company keeps a safety margin of 10% of usable capacity. How much power can sales still offer?',
  parts: [
    { label: 'Usable capacity, with redundancy kept whole', unit: 'kW', answer: 1200, show: '1,200', tol: 0 },
    { label: 'Safety margin', unit: 'kW', answer: 120, show: '120', tol: 0 },
    { label: 'Power still available to sell', unit: 'kW', answer: 130, show: '130', tol: 0 }
  ],
  work: 'Step 1. In 2N, one side must carry the whole load, so usable capacity is one side: 1,200 kW (not 2,400 kW installed).\nStep 2. Margin = 10% × 1,200 = 120 kW.\nStep 3. Sellable = 1,200 − 120 − 950 contracted = 130 kW.\n\nSell against contracts, not against metered draw: customers can ramp up to what they reserved at any time.',
  src: 'https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN' },

{ id: 'c03', type: 'calc', title: 'When does the hall run out, and when must you act',
  scenario: 'A hall has 1,000 kW of usable power. Contracts total 760 kW today. Over the last 12 months, net new contracts averaged 30 kW per month, and sales expects the same pace. Adding the next block of capacity takes 6 months from approval to ready for customers.',
  parts: [
    { label: 'Months until contracts reach usable capacity', unit: 'months', answer: 8, show: '8', tol: 0.1 },
    { label: 'Latest month to approve the next block, counting from today', unit: 'month', answer: 2, show: '2', tol: 0, why: '8 months to run out minus 6 months to build = approve by month 2.' }
  ],
  work: 'Step 1. Remaining = 1,000 − 760 = 240 kW.\nStep 2. Months = 240 ÷ 30 = 8.\nStep 3. Latest approval = 8 − 6 = month 2.\n\nWhat to add when you present it: the forecast is only as good as the 30 kW per month assumption, so show a range (for example 20 and 40 kW per month gives 12 and 6 months). Also check that cooling and space do not run out first; the limit that binds first sets the date.',
  src: 'https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN' },

{ id: 'c04', type: 'calc', title: 'What PUE costs in dollars',
  scenario: 'A site runs an average IT load of 1,000 kW all year (8,760 hours) at a PUE of 1.4. Power costs $0.08 per kWh.',
  parts: [
    { label: 'Average total facility power', unit: 'kW', answer: 1400, show: '1,400', tol: 0 },
    { label: 'Annual facility energy', unit: 'kWh', answer: 12264000, show: '12,264,000', tol: 1000 },
    { label: 'Annual energy cost', unit: '$', answer: 981120, show: '$981,120', tol: 100 },
    { label: 'Part of that cost that is overhead, not IT', unit: '$', answer: 280320, show: '$280,320', tol: 100 }
  ],
  work: 'Step 1. Total power = IT × PUE = 1,000 × 1.4 = 1,400 kW.\nStep 2. Energy = 1,400 × 8,760 = 12,264,000 kWh.\nStep 3. Cost = 12,264,000 × $0.08 = $981,120.\nStep 4. Overhead power = 1,400 − 1,000 = 400 kW. 400 × 8,760 × $0.08 = $280,320.\n\nSo each 0.1 of PUE on this site is worth about $70,080 a year (100 kW × 8,760 × $0.08).',
  src: 'https://www.thegreengrid.org/system/files/store/WP49-PUE%20A%20Comprehensive%20Examination%20of%20the%20Metric_v6.pdf' },

{ id: 'c05', type: 'calc', title: 'Reorder point and order size for rack PDUs',
  scenario: 'Your team installs about 20 rack PDUs a week, 1,040 a year. The supplier\'s lead time is 6 weeks. You hold 30 units of safety stock. Placing an order costs $200 in admin and freight setup, and holding one PDU in stock for a year costs $25.',
  parts: [
    { label: 'Reorder point', unit: 'units', answer: 150, show: '150', tol: 0 },
    { label: 'Economic order quantity, √(2DS ÷ H)', unit: 'units', answer: 129, show: '129', tol: 1.5 }
  ],
  work: 'Reorder point = demand per week × lead time in weeks + safety stock = 20 × 6 + 30 = 150. When stock on hand falls to 150, order.\n\nEOQ = √(2 × annual demand × order cost ÷ annual holding cost per unit) = √(2 × 1,040 × 200 ÷ 25) = √16,640 = 129.\n\nIn practice you would round to the supplier\'s pack or pallet size, and the EOQ assumes steady demand and a fixed lead time. If the lead time grows to 10 weeks, the reorder point grows to 230.',
  src: 'https://ecampusontario.pressbooks.pub/fundamentalsopsmgmt/chapter/8-5-inventory-models-for-certain-demand-economic-order-quantity-eoq-model/' },

{ id: 'c06', type: 'calc', title: 'Ten-year cost of two UPS bids',
  scenario: 'Two bids for a UPS that will carry an 800 kW IT load around the clock for 10 years. Power costs $0.08 per kWh. Ignore the cost of cooling the losses and ignore discounting.\n\nBid A: price $400,000, efficiency 94.0%, maintenance $18,000 a year.\nBid B: price $460,000, efficiency 96.5%, maintenance $12,000 a year.\n\nLoss = input − output = 800 ÷ efficiency − 800.',
  parts: [
    { label: 'Bid A losses', unit: 'kW', answer: 51.06, show: '51.06', tol: 0.2 },
    { label: 'Bid A annual cost of losses', unit: '$', answer: 35786, show: '$35,786', tol: 150 },
    { label: 'Bid A ten-year total cost', unit: '$', answer: 937855, show: '$937,855', tol: 1500 },
    { label: 'Bid B ten-year total cost', unit: '$', answer: 783341, show: '$783,341', tol: 1500 }
  ],
  work: 'Bid A. Input = 800 ÷ 0.94 = 851.06 kW, so losses = 51.06 kW. 51.06 × 8,760 × $0.08 = $35,786 a year. Ten years: $400,000 + $357,855 + $180,000 = $937,855.\nBid B. Input = 800 ÷ 0.965 = 829.02 kW, so losses = 29.02 kW. 29.02 × 8,760 × $0.08 = $20,334 a year. Ten years: $460,000 + $203,341 + $120,000 = $783,341.\n\nBid B costs $60,000 more to buy and $154,514 less over ten years. Its extra price pays back in about 2.8 years ($60,000 ÷ ($15,452 energy + $6,000 maintenance) a year).\n\nA fuller comparison would add the cooling energy for the losses, a discount rate, lead time, warranty, and service coverage near the site.',
  src: 'https://www.vertiv.com/en-us/support/faqs/power-distribution/power-definitions-and-terms/' },

{ id: 'c07', type: 'calc', title: 'Density of an LTL shipment',
  scenario: 'You ship one pallet of spare parts by LTL. The pallet is 48 × 40 × 60 inches and weighs 450 lb. The carrier quoted $640. Freight class in the NMFC depends partly on density, in pounds per cubic foot.',
  parts: [
    { label: 'Volume', unit: 'cubic feet', answer: 66.67, show: '66.67', tol: 0.2 },
    { label: 'Density', unit: 'lb per cubic foot', answer: 6.75, show: '6.75', tol: 0.05 },
    { label: 'Cost per pound', unit: '$', answer: 1.42, show: '$1.42', tol: 0.01 }
  ],
  work: 'Volume = 48 × 40 × 60 = 115,200 cubic inches ÷ 1,728 = 66.67 cubic feet.\nDensity = 450 ÷ 66.67 = 6.75 lb per cubic foot.\nCost per pound = $640 ÷ 450 = $1.42.\n\nNMFC class rises as density falls: lighter, bulkier freight costs more per pound to move. Classes run from 50 to 500, and the exact class comes from the NMFC item for the commodity. Measure the real pallet: a wrong class leads to a reclassification charge.',
  src: 'https://help.nmfta.org/hc/en-us/articles/38930897853851-Classification-FAQ-What-is-a-freight-class' },

{ id: 'c08', type: 'calc', title: 'Back-schedule a switchgear order',
  scenario: 'A new hall needs its main switchgear on site in week 52 of the project. The supplier quotes: 6 weeks for submittal drawings and your approval, 40 weeks of manufacturing, 2 weeks of factory witness testing, and 3 weeks of freight.',
  parts: [
    { label: 'Latest week to place the order', unit: 'week', answer: 1, show: '1', tol: 0 },
    { label: 'If drawing approval slips 4 weeks and nothing else changes, the arrival week', unit: 'week', answer: 56, show: '56', tol: 0 }
  ],
  work: 'Total lead time = 6 + 40 + 2 + 3 = 51 weeks. Latest order = 52 − 51 = week 1.\nA 4 week slip in approval pushes every later step: arrival = 52 + 4 = week 56, unless the supplier can shorten manufacturing or you pay to expedite freight.\n\nThis is why owners buy long-lead electrical gear themselves (owner-furnished, contractor-installed) and track suppliers by milestone, not only by ship date.',
  src: 'https://ww3.rics.org/uk/en/journals/construction-journal/what-is-owner-furnished-contractor-installed-procurement.html' },

/* ---------- mc ---------- */
{ id: 'm01', type: 'mc', title: 'Choose a supplier from a weighted scorecard',
  scenario: 'You are comparing three bids for 24 medium-voltage transformers. Before the bids opened, the team agreed these weights: total cost 40%, lead time 30%, quality and warranty 20%, supplier risk 10%. Scores are 1 to 5, higher is better. The project needs the transformers on site in 60 weeks.',
  exhibit: 'Criterion (weight)          Bid X     Bid Y     Bid Z\nTotal cost, 10 yr (40%)       5         4         3\nLead time (30%)               2         4         5\n  quoted weeks               72        56        48\nQuality, warranty (20%)       4         4         3\nSupplier risk (10%)           3         4         2\n  note                  one plant  two plants  new to US\nWeighted score              3.7       4.0       3.7',
  options: [
    { t: 'Bid X, because it has the lowest total cost.', why: 'Its 72 week lead time misses the 60 week need date. Lowest cost does not help if the hall opens 12 weeks late.' },
    { t: 'Bid Y: highest weighted score, and its 56 weeks meets the 60 week need with 4 weeks of float. Ask Z to explain its risk if a second source is needed.', why: 'Best. It wins on the weights agreed before the bids, meets the date, and keeps a fallback.' },
    { t: 'Bid Z, because it is the fastest.', why: 'Speed is one criterion. Z scores lowest on cost, quality, and risk, and is new to the US market, which matters for warranty service.' },
    { t: 'Change the weights to 60% cost so that the cheapest bid wins.', why: 'Changing weights after seeing the bids makes the evaluation unfair and hard to defend in an audit.' }
  ], a: 1,
  workLabel: 'Model recommendation',
  work: 'Weighted score = sum of weight × score.\nX: 0.4 × 5 + 0.3 × 2 + 0.2 × 4 + 0.1 × 3 = 2.0 + 0.6 + 0.8 + 0.3 = 3.7\nY: 0.4 × 4 + 0.3 × 4 + 0.2 × 4 + 0.1 × 4 = 4.0\nZ: 0.4 × 3 + 0.3 × 5 + 0.2 × 3 + 0.1 × 2 = 1.2 + 1.5 + 0.6 + 0.2 = 3.5\nThe exhibit shows Z as 3.7. That total is wrong: Z is 3.5. It does not change the ranking here, but always recompute a scorecard you are handed.\n\nRecommendation (three lines): "Award to Y. It scores highest on the agreed weights (4.0 against X 3.7 and Z 3.5) and its 56 week lead time meets our week 60 need with 4 weeks of float. X is cheaper over 10 years but arrives 12 weeks late; Z is fastest but carries the most risk. Next step: negotiate liquidated damages tied to the 56 week date and a milestone schedule."',
  src: 'https://www.cips.org/intelligence-hub/supplier-relationship-management/performance' },

{ id: 'm02', type: 'mc', title: 'The switchgear will ship late',
  scenario: 'The supplier of the main switchgear for a new hall writes that factory testing found a defect and shipment moves from week 40 to week 46. Commissioning starts in week 44, and the first customer is contracted to move in on week 52. What do you do first?',
  options: [
    { t: 'Tell the customer the hall will open 6 weeks late.', why: 'Too early. You do not yet know whether the 6 weeks reach the customer date. Find the effect first.' },
    { t: 'Find the effect on the critical path with the project team: what slips if the gear arrives in week 46, how much float exists between week 46 and week 52, and what can be resequenced. Then ask the supplier for a recovery plan with dates.', why: 'Best. You learn whether the delay matters, and you get options with a cost and a date for each before anyone escalates.' },
    { t: 'Cancel the order and buy from another supplier.', why: 'A new order of switchgear takes far longer than 6 weeks. Cancelling turns a 6 week slip into a much larger one.' },
    { t: 'Apply liquidated damages and wait.', why: 'Damages may apply under the contract, but they compensate; they do not recover the schedule. Recovery comes first.' }
  ], a: 1,
  workLabel: 'Model approach',
  work: '1. Confirm the facts in writing: the defect, the new ship date, and the supplier\'s confidence in it.\n2. Map the effect: arrival week 46 + transport and setting + commissioning. Is there float before week 52?\n3. Options, each with a cost and a date: expedited freight, partial shipment of the sections that passed testing, second shift at the factory, resequencing commissioning, temporary power for testing.\n4. Decide with the project lead, then tell stakeholders what changed, the effect, and the plan.\n5. Record it for the supplier scorecard and check the contract for delay remedies.',
  src: 'https://ww3.rics.org/uk/en/journals/construction-journal/what-is-owner-furnished-contractor-installed-procurement.html' },

{ id: 'm03', type: 'mc', title: 'Which room needs capacity first',
  scenario: 'You are asked which data hall will run out first. Each row shows how much of the hall\'s usable capacity is committed today, and its growth per month.',
  exhibit: 'Hall   Power used   Cooling used   Space used   Growth per month\nH1        78%           71%          88%       1% of each\nH2        84%           93%          70%       1% of each\nH3        90%           82%          65%       1% of each',
  options: [
    { t: 'H1, because its space is 88% used.', why: 'H1 binds at 88% (space), 12 points from full.' },
    { t: 'H2, because its cooling is 93% used.', why: 'Correct. H2 binds at 93% cooling, 7 points from full, so it runs out in about 7 months. Its free power is stranded by cooling.' },
    { t: 'H3, because its power is 90% used.', why: 'H3 binds at 90% power, 10 points from full: second to run out.' },
    { t: 'They all run out together, because growth is the same.', why: 'Same growth, different starting points. The highest single resource decides.' }
  ], a: 1,
  src: 'https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN' },

{ id: 'm04', type: 'mc', title: 'An invoice is on hold',
  scenario: 'A supplier writes that its invoice has not been paid after 45 days, on net 30 terms. Accounts payable shows the invoice on hold. You pull the three records.',
  exhibit: 'Purchase order   PO-4471   40 rack PDUs   $1,200 each   $48,000\nGoods receipt    GR-9012   36 rack PDUs received\nInvoice          INV-338   40 rack PDUs   $1,200 each   $48,000',
  options: [
    { t: 'The price on the invoice does not match the purchase order.', why: 'Both show $1,200 a unit.' },
    { t: 'The invoice bills 40 units but only 36 were received, so the three-way match fails on quantity.', why: 'Correct. Find out whether 4 units are missing, still in transit, or were received but not entered. Then either correct the receipt or ask for a credit or a revised invoice for 36.' },
    { t: 'Net 30 terms mean the invoice is not due yet.', why: 'Net 30 means due 30 days after the invoice date; 45 days is past due.' },
    { t: 'The supplier is not set up in the system.', why: 'Nothing in the records suggests that. The match itself shows the problem.' }
  ], a: 1,
  src: 'https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/three-way-matching-policies' },

{ id: 'm05', type: 'mc', title: 'Who bears the loss at sea',
  scenario: 'You bought a large transformer from an overseas maker on FOB, named port of loading, Incoterms 2020. The transformer was damaged by a storm during the ocean voyage. Under the Incoterms rule alone, who bears the risk of that loss?',
  options: [
    { t: 'The seller, because the goods had not arrived.', why: 'Under FOB, delivery happens when the goods are on board the vessel at the port of loading, and risk passes then.' },
    { t: 'The buyer, because risk passed when the goods were placed on board at the port of loading.', why: 'Correct. This is why buyers on FOB terms arrange their own cargo insurance for the ocean leg.' },
    { t: 'The ocean carrier, always.', why: 'Carrier liability is limited by the carriage contract and law; the Incoterms rule decides risk between seller and buyer.' },
    { t: 'Nobody, because Incoterms do not cover risk.', why: 'Risk of loss is one of the main things an Incoterms rule sets. Incoterms do not decide title or payment.' }
  ], a: 1,
  src: 'https://www.trade.gov/know-your-incoterms' },

/* ---------- judge ---------- */
{ id: 'j01', type: 'judge', title: 'Sales wants to promise more than you have',
  scenario: 'A sales lead asks you to confirm 400 kW for a prospect in Hall 3 by Friday so they can close the deal this quarter. Your model shows 150 kW sellable in Hall 3, with 300 kW more expected when a new UPS block is commissioned in 5 months.',
  options: [
    { t: 'Reply today: 150 kW is available now and 300 kW more is forecast for month 5, with the risks to that date. Offer a phased deal (150 kW now, the rest on commissioning) and copy the capacity owner.', why: 'Most effective. Honest numbers, a workable option for sales, and the right owner informed.' },
    { t: 'Confirm 400 kW. The new block will probably arrive in time.', why: 'Least effective. Selling capacity that does not exist risks breaking redundancy or a contract, and it damages trust when found.' },
    { t: 'Say no and give no other information.', why: 'Accurate but unhelpful. Sales cannot plan without the 150 kW now and the forecast.' },
    { t: 'Ask your manager to answer sales instead.', why: 'Escalation may be needed for a phased deal, but you hold the numbers. Give them first.' }
  ], best: 0, worst: 1,
  src: 'https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN' },

{ id: 'j02', type: 'judge', title: 'A cheaper price if you drop a clause',
  scenario: 'A generator supplier offers 4% off if you remove the liquidated damages clause for late delivery. The generators are on the critical path to a customer move-in date that has its own penalties.',
  options: [
    { t: 'Keep the clause, or ask what the supplier would accept instead, such as a lower cap on damages, and compare the 4% with the cost of a late delivery to you.', why: 'Most effective. It weighs the discount against the risk it would transfer to you.' },
    { t: 'Accept at once. 4% is a good saving.', why: 'Least effective. The clause protects a date that carries customer penalties. Removing it moves the whole delay risk to your company for a small saving.' },
    { t: 'Reject the offer and say nothing else.', why: 'Safe, but you lose the chance to find terms that work for both sides.' },
    { t: 'Ask legal to decide whether to remove it.', why: 'Legal should review the wording, but the commercial trade-off is the procurement owner\'s to analyze first.' }
  ], best: 0, worst: 1,
  src: 'https://www.acquisition.gov/far/11.501' },

{ id: 'j03', type: 'judge', title: 'The data has a gap and the report is due',
  scenario: 'The monthly capacity report for leadership is due in two hours. You see that 14 racks in Hall 2 have had no power readings for 9 days. A colleague says to use last month\'s numbers for them.',
  options: [
    { t: 'Send the report on time with the 14 racks marked as estimated, state the method, and open a ticket to fix the meter feed.', why: 'Most effective. On time, honest about the gap, and the cause gets fixed.' },
    { t: 'Fill the gap with last month\'s numbers and say nothing.', why: 'Least effective. The report looks complete but may be wrong, and nobody will fix the meters.' },
    { t: 'Delay the report until the meters are fixed.', why: 'Leadership loses the report for an unknown time over 14 racks. A clear note is better.' },
    { t: 'Drop the 14 racks from the report.', why: 'This understates the load. An INNER JOIN that drops racks with no readings makes the same mistake.' }
  ], best: 0, worst: 1,
  src: 'https://www.postgresql.org/docs/current/tutorial-join.html' },

/* ---------- rank ---------- */
{ id: 'r01', type: 'rank', title: 'Order the steps of a sourcing event',
  scenario: 'You must buy 30 CRAH units for a new building. Put the steps in order, first to last.',
  items: [
    { t: 'Define the requirement with engineering: specification, quantity, need date, and site.', why: 'Every later step depends on a clear requirement.' },
    { t: 'Research the market and send an RFI to find capable suppliers.', why: 'The RFI tells you who can meet the specification and the date.' },
    { t: 'Agree the evaluation criteria and weights.', why: 'Weights set before bids arrive keep the evaluation fair.' },
    { t: 'Issue the RFP or RFQ to the qualified suppliers.', why: 'Only suppliers who passed the RFI get the full request.' },
    { t: 'Evaluate bids on total cost of ownership and the agreed criteria.', why: 'Score each bid with the same assumptions.' },
    { t: 'Negotiate, award, and sign the contract.', why: 'The contract fixes price, dates, warranty, and remedies.' },
    { t: 'Track delivery and score the supplier.', why: 'The scorecard feeds the next sourcing event.' }
  ],
  e: 'Requirement, market, criteria, request, evaluation, contract, performance. The criteria come before the bids.',
  src: 'https://www.cips.org/intelligence-hub/category-management/cycle' },

{ id: 'r02', type: 'rank', title: 'Order your response to a late delivery',
  scenario: 'A supplier says 12 UPS modules will arrive 3 weeks late. Put your actions in order, first to last.',
  items: [
    { t: 'Confirm the facts in writing: which items, the new date, and the cause.', why: 'You need facts before you can judge the effect.' },
    { t: 'Find the effect on the schedule and on customer dates.', why: 'A delay that does not touch the critical path needs a note, not an escalation.' },
    { t: 'Work out recovery options with the supplier and project team, each with a cost and a date.', why: 'Options turn a problem into a decision.' },
    { t: 'Decide with the owner of the schedule and tell stakeholders the change, the effect, and the plan.', why: 'One clear message after the decision avoids several confusing ones.' },
    { t: 'Record it on the supplier scorecard and check the contract for remedies.', why: 'This comes last because recovery matters more than compensation.' }
  ],
  e: 'Facts, effect, options, decision and message, record. Escalate with options, not with only a problem.',
  src: 'https://ww3.rics.org/uk/en/journals/construction-journal/what-is-owner-furnished-contractor-installed-procurement.html' },

/* ---------- write ---------- */
{ id: 'w01', type: 'write', title: 'Email a supplier about a late shipment',
  scenario: 'Write an email to the account manager of your switchgear supplier. Aim for 100 to 180 words.\n\nFacts: PO 7730, 4 switchgear line-ups. Contract ship date was week 40. Their message today says factory testing found a defect and shipment moves to week 46. Your commissioning starts week 44. The contract has liquidated damages for late delivery. You need a recovery plan.',
  checks: [
    { label: 'Names the order and the dates (PO, week 40, week 46)', re: '(7730|purchase order|\\bPO\\b)' },
    { label: 'States the effect on your project (commissioning week 44)', re: '(commission|week 44|schedule|critical)' },
    { label: 'Asks for specific things (root cause, recovery plan, options)', re: '(root cause|recovery|plan|options|partial|expedit)' },
    { label: 'Sets a date or time for their answer', re: '(by (monday|tuesday|wednesday|thursday|friday|end of|\\d)|within \\d+|no later than|EOD|close of business)' },
    { label: 'Mentions the contract terms calmly, without threatening', re: '(contract|liquidated damages|terms)' },
    { label: 'No blaming or hostile wording', not: '(unacceptable|incompetent|ridiculous|your fault|you people|always late)' },
    { label: 'Length between 80 and 200 words', len: [80, 200] }
  ],
  rubric: ['Would the account manager know exactly what to send back, and by when?', 'Does it ask for options (partial shipment, expedited freight, extra shifts) rather than only a new date?', 'Does it keep the relationship workable while being clear that the contract applies?', 'Is there one clear next step, such as a call?'],
  model: 'Subject: PO 7730 switchgear, shipment moved to week 46: recovery plan needed\n\nHello Dana,\n\nThank you for telling us early about the test failure on PO 7730. The move from week 40 to week 46 affects our schedule: commissioning of this hall starts in week 44, so the new date puts our customer move-in at risk.\n\nBy Thursday at 12:00, please send:\n1. The root cause and the fix, and your confidence in week 46.\n2. Recovery options with dates, for example shipping the line-ups that passed testing first, added factory shifts, or expedited freight, and what each would cost.\n3. Updated milestone dates for retest and shipment.\n\nWe will also need to review the delivery terms of the contract, including liquidated damages, once the plan is clear. My priority is recovering the date.\n\nCan we talk on Thursday at 14:00?\n\nRegards,\n[Your name]\n[Title]',
  src: 'https://www.acquisition.gov/far/11.501' },

{ id: 'w02', type: 'write', title: 'Tell the general manager about a capacity shortfall',
  scenario: 'Write a short message to the site general manager. Aim for 80 to 150 words. The GM is not an engineer.\n\nFacts: Hall 2 cooling is 93% committed and grows about 1 point a month, so it is full in about 7 months. 280 kW of power in Hall 2 cannot be sold until cooling is added. Engineering quotes 9 months to add two CRAH units, at about $1.1 million. You recommend approval this month.',
  checks: [
    { label: 'Starts with the point or the request', re: '^(\\s*subject:[^\\n]*\\n+)?(\\s*(hi|hello|dear)[^\\n]*\\n+)?\\s*(I recommend|Recommendation|Decision needed|Please approve|We need|Hall 2 will)' },
    { label: 'Gives the date it runs out (about 7 months)', re: '(7 months|seven months|month 7)' },
    { label: 'Explains the stranded power in plain words', re: '(280 kW|cannot be sold|can\'t be sold|stranded|unusable)' },
    { label: 'Gives the cost and lead time of the fix', re: '(\\$1\\.1|1\\.1 million|9 months|nine months)' },
    { label: 'States the decision needed and by when', re: '(approv|decid|sign off|this month|by \\w+day)' },
    { label: 'Avoids unexplained jargon', not: '(CRAH(?! )|ASHRAE|delta T|dew point)' },
    { label: 'Length between 60 and 170 words', len: [60, 170] }
  ],
  rubric: ['Could the GM decide from this message alone?', 'Is the gap between 7 months and 9 months explained as the reason to act now?', 'Is any technical term explained in a few words?', 'Does it say what happens if the decision waits?'],
  model: 'Subject: Hall 2 cooling: approval needed this month\n\nI recommend we approve about $1.1 million this month to add cooling to Hall 2.\n\nHall 2 is 93% full on cooling and grows about 1 point a month, so it runs out in about 7 months. Adding two cooling units takes 9 months, so we are already 2 months short. Until we add them, 280 kW of power we have already built cannot be sold, because there is no cooling for it.\n\nIf we approve this month, the gap is about 2 months, which sales can cover by placing new customers in Hall 3. Each month of delay adds a month in which Hall 2 cannot take new load.\n\nI can walk you through the numbers in 15 minutes this week.\n\n[Your name]',
  src: 'https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN' },

{ id: 'w03', type: 'write', title: 'Recommend a supplier to your manager',
  scenario: 'Write a recommendation to your manager on the transformer bids in the item "Choose a supplier from a weighted scorecard". Aim for 90 to 160 words. Your manager will forward it to the project director.',
  checks: [
    { label: 'Leads with the recommendation', re: '^(\\s*subject:[^\\n]*\\n+)?(\\s*(hi|hello|dear)[^\\n]*\\n+)?\\s*(I recommend|Recommendation|Award)' },
    { label: 'Gives the scores or the main numbers', re: '(4\\.0|3\\.7|3\\.5|56 weeks|72 weeks|48 weeks)' },
    { label: 'Ties the choice to the need date', re: '(week 60|60 weeks|need date|float|on time)' },
    { label: 'Says why the cheapest bid lost', re: '(cheap|lowest cost|lower cost|X)' },
    { label: 'Names a next step or a risk to manage', re: '(next step|negotiat|liquidated|milestone|risk)' },
    { label: 'Length between 70 and 180 words', len: [70, 180] }
  ],
  rubric: ['Would the project director understand the choice without the scorecard?', 'Does it show the weights were set before the bids?', 'Does it name the main risk of the chosen bid and how to manage it?'],
  model: 'Subject: Transformer award: recommend Bid Y\n\nI recommend awarding the 24 transformers to Bid Y.\n\nY scored 4.0 on the weights we agreed before opening bids (cost 40%, lead time 30%, quality 20%, risk 10%), against 3.7 for X and 3.5 for Z. Y quotes 56 weeks, which meets our week 60 need with 4 weeks of float, and it builds in two plants, which lowers supply risk.\n\nX is the cheapest over 10 years but quotes 72 weeks, 12 weeks past our need date. Z is fastest at 48 weeks but is new to the US market and scored lowest on quality and risk.\n\nNext steps: negotiate liquidated damages tied to the 56 week date and a milestone schedule (drawings, factory test, ship), and keep Z as the fallback if Y slips at the drawing stage.\n\n[Your name]',
  src: 'https://www.cips.org/intelligence-hub/supplier-relationship-management/performance' }
];

// Study guide sections for infrastructure program managers: vendors and contracts, data center and colocation basics, and semiconductor fab basics.
(window.GUIDE = window.GUIDE || []).push(
{ id: 'vendors', topic: 'vendors', title: 'Vendors, contracts and procurement',
  sub: 'How work is bought, defined, changed and accepted, and who carries the risk at each step.',
  summary: [
    'Match the document to the stage: RFI to learn the market, RFP to compare full proposals, RFQ to price a defined buy.',
    'Contract type decides who carries cost risk: the vendor under firm fixed price, the buyer under cost reimbursable and time and materials.',
    'A statement of work with measurable deliverables and acceptance criteria prevents most disputes before they start.',
    'Scope changes go through written change orders, and a possible supplier delay is reported early in writing with a recommendation.'
  ],
  blocks: [
    { p: 'An infrastructure program manager rarely builds anything directly. Contractors install racks and busway, suppliers ship switchgear and chillers, and colocation providers run the building. Much of the job is buying the right work, defining it precisely, controlling changes, and confirming it was done. The examples below use the US Federal Acquisition Regulation (FAR) because it is public and precise. Commercial contracts use the same ideas with different wording.' },
    { h: 'The vendor lifecycle', ol: [
      'Market research: send an RFI to learn options, lead times and price ranges.',
      'Solicitation: send an RFP (or an RFQ for a defined item) with requirements and evaluation factors.',
      'Evaluation and award: score bids only on the stated factors and document the decision.',
      'Contract: the SOW, price, schedule, SLA and acceptance criteria become binding.',
      'Execution: review submittals, track progress, and process change orders in writing.',
      'Acceptance: check the work against the acceptance criteria and sign off.',
      'Review: rate the vendor on a scorecard and let it respond.'
    ] },
    { h: 'RFI, RFP and RFQ', table: { head: ['Document', 'Use it when', 'What comes back'], rows: [
      ['Request for information (RFI)', 'You do not yet intend to award and need price, delivery or capability information for planning', 'Information only. Responses are not offers and cannot form a contract'],
      ['Request for proposal (RFP)', 'Requirements are defined and you want to compare full solutions on stated factors', 'Proposals that you evaluate on the factors in the RFP'],
      ['Request for quotation (RFQ)', 'The item, quantity and delivery are fixed and you need a price', 'Quotations. In federal buying a quotation is not an offer; the contract forms when the supplier accepts your order']
    ] } },
    { h: 'Contract types and who carries the risk', table: { head: ['Type', 'How the vendor is paid', 'Who carries cost risk', 'Fits when', 'Control to add'], rows: [
      ['Firm fixed price', 'One agreed price', 'Vendor: maximum risk and full responsibility for costs and profit or loss', 'Scope is stable and risk is small or predictable', 'A tight SOW and change control, since every change reopens price'],
      ['Cost reimbursable', 'Allowable incurred costs, usually plus a fee', 'Buyer', 'Requirements or costs cannot be defined or estimated well enough for a fixed price', 'Buyer surveillance of costs and enough staff to manage the contract'],
      ['Time and materials', 'Labor hours at fixed rates that include overhead and profit, plus materials at cost', 'Buyer, because more hours mean more pay', 'The extent or duration of work cannot be estimated', 'A ceiling price the vendor exceeds at its own risk, plus oversight of hours and methods']
    ] } },
    { trap: 'Leaving a job on time and materials after the scope becomes clear. T&M gives the vendor no profit incentive to control cost, so once experience gives a basis for firmer pricing, move to a fixed price.' },
    { h: 'What a statement of work contains', ul: [
      'Title and scope: the breadth and limits of the requirement.',
      'Background, objectives and requirements: why the work is needed and what it must achieve.',
      'Place and period of performance: where the work happens and for how long.',
      'Deliverables and delivery schedule: each item to be delivered, with dates.',
      'Government or customer furnished equipment and information: what you provide.',
      'Inspection and acceptance criteria: how and where the work is inspected and accepted.'
    ] },
    { p: 'Write requirements as results that can be measured. Federal guidance for performance-based work says to describe the work in terms of required results, not how to do it or how many hours to spend, and to make performance assessable against measurable standards. "To the customer\'s satisfaction" fails that test; "each circuit load tested and labeled per drawing E-101, with test records uploaded" passes it.' },
    { h: 'Evaluating bids on more than price', p: 'In a tradeoff evaluation you may award to a higher priced bid when its benefits merit the extra cost. Two rules: the factors and their relative importance must be in the solicitation, and the rationale for the tradeoff must be documented. You may evaluate only on the factors you published. Past performance is a standard factor. The other common method, lowest price technically acceptable, permits no tradeoffs: the cheapest acceptable bid wins.' },
    { h: 'SLA credits, worked example', code: 'SLA bands (monthly uptime -> credit):\n  99.0% to below 99.99%   10%\n  95.0% to below 99.0%    30%\n  below 95.0%            100%\n\nMeasured uptime 98.7%, monthly bill $20,000\n98.7% is in the 95.0% to below 99.0% band\nCredit = 30% x $20,000 = $6,000\nOnly if claimed within the SLA window' },
    { p: 'Read every SLA for three things: how uptime is measured, the credit bands, and how to claim. Many SLAs state that credits are the sole remedy. A credit rarely covers the business cost of an outage, so redundancy, not the SLA, is what protects the service.' },
    { h: 'Submittals, change orders and acceptance', p: 'Submittals such as shop drawings show how the contractor plans to meet the contract. The contractor must check and coordinate them before submitting and must describe any deviation in writing, separately from the drawings. Your approval does not relieve the contractor of errors it did not disclose. A change order is a written change to scope, method, schedule or price. Under the federal construction changes clause, an informal order counts as a change only after the contractor gives written notice, and costs incurred more than 20 days before that notice are not covered. Acceptance is the formal acknowledgment that the work conforms to the contract\'s quality and quantity requirements, so check it against the acceptance criteria before you sign.' },
    { trap: 'Giving verbal direction on site. A site lead who says "just add the extra tray" creates an unpriced change and a later dispute. Route every change through a written change order with cost and schedule impact before work starts.' },
    { h: 'Scorecards, late suppliers and single sources', p: 'Federal past performance evaluations rate factors such as quality, schedule, cost control and management or business relations on five levels, from exceptional to unsatisfactory, and give the contractor 14 calendar days to comment. A commercial scorecard works best the same way: fixed factors, evidence, and a chance to respond. Production surveillance exists to measure progress and spot factors that may delay performance. When a delay is possible, report it in writing early enough for the decision maker to act, with a clear recommendation. A single source of supply, one supplier or one facility, raises the stakes: if it cannot deliver, there is no quick alternative, so list mitigation actions with owners and dates before anything slips.' },
    { tip: 'In interviews, tie each vendor tool to the risk it controls: contract type to cost risk, SOW and acceptance criteria to scope risk, change orders to cost creep, early written reporting to schedule risk.' }
  ],
  check: [
    { q: 'The scope is unknown and you choose time and materials. Which two controls do you add?', a: 'A ceiling price the vendor exceeds at its own risk, and active oversight of the hours and methods, because T&M gives no incentive to control cost.' },
    { q: 'You want rough prices and lead times for a technology you have not budgeted. RFI, RFP or RFQ?', a: 'An RFI. It gathers planning information when you do not intend to award, and responses are not offers.' },
    { q: 'Your engineer approved shop drawings that quietly deviated from the spec. Who answers for the error?', a: 'The contractor. Approval does not relieve it of errors unless it described the deviation in writing at submission.' }
  ],
  sources: [
    { title: 'FAR Part 16, Types of contracts', url: 'https://www.acquisition.gov/far/part-16', why: 'Fixed price, cost reimbursement, time and materials, and who carries risk' },
    { title: 'FAR 16.601, Time-and-materials contracts', url: 'https://www.acquisition.gov/far/16.601', why: 'No profit incentive, surveillance, ceiling price' },
    { title: 'FAR 15.201, Exchanges with industry before receipt of proposals', url: 'https://www.acquisition.gov/far/15.201', why: 'RFIs and what responses are' },
    { title: 'FAR 13.004, Legal effect of quotations', url: 'https://www.acquisition.gov/far/13.004', why: 'A quotation is not an offer' },
    { title: 'FAR 15.101-1, Tradeoff process', url: 'https://www.acquisition.gov/far/15.101-1', why: 'Awarding above the lowest price and documenting why' },
    { title: 'FAR 37.602, Performance work statement', url: 'https://www.acquisition.gov/far/37.602', why: 'Describing work as measurable results' },
    { title: 'NIH NITAAC, Statement of work template', url: 'https://nitaac.nih.gov/sites/default/files/2020-11/CIO-CS_SOW_Template_08222012.pdf', why: 'The standard sections of a SOW' },
    { title: 'FAR 52.236-21, Specifications and drawings for construction', url: 'https://www.acquisition.gov/far/52.236-21', why: 'Shop drawings and deviations' },
    { title: 'FAR 52.243-4, Changes', url: 'https://www.acquisition.gov/far/52.243-4', why: 'Change orders, written notice and the 20-day rule' },
    { title: 'FAR 46.501, Acceptance', url: 'https://www.acquisition.gov/far/46.501', why: 'What acceptance means' },
    { title: 'FAR 42.1503, Past performance evaluation procedures', url: 'https://www.acquisition.gov/far/42.1503', why: 'Evaluation factors, rating scale, contractor comments' },
    { title: 'FAR Subpart 42.11, Production surveillance and reporting', url: 'https://www.acquisition.gov/far/subpart-42.11', why: 'Reporting potential delays early' },
    { title: 'Amazon EC2 service level agreement', url: 'https://aws.amazon.com/compute/sla/', why: 'A public example of uptime bands and service credits' },
    { title: 'GAO-17-768, Defense supply chain: single sources of supply', url: 'https://www.gao.gov/products/gao-17-768', why: 'Why single sources are a risk and need mitigation plans' }
  ] },

{ id: 'datacenter', topic: 'datacenter', title: 'Data center and colocation basics',
  sub: 'The power chain, redundancy, Tiers, efficiency, cooling, colocation terms and the capacity math interviews ask for.',
  summary: [
    'Power flows from the utility through switchgear and transformers to the UPS, PDUs and dual-corded servers on A and B paths, with generators behind a transfer switch.',
    'N+1 survives one unit out; 2N survives a whole set out. Tier III is concurrently maintainable, Tier IV is fault tolerant, and the site gets its lowest subsystem rating.',
    'PUE = total facility energy / IT energy. Use energy (kWh), trend one site, and read it next to total energy.',
    'Usable capacity is the most restrictive of space, power and cooling. Whatever is left over in the others is stranded.'
  ],
  blocks: [
    { h: 'The power chain', flow: ['Utility service', 'Switchgear', 'Transformer', 'Automatic transfer switch (generator on the other input)', 'UPS', 'Floor PDU', 'Rack PDU A and rack PDU B', 'Dual-corded server'], cap: 'A typical path. Large sites duplicate the chain from the UPS onward (or further up) as an A path and a B path.' },
    { p: 'The utility usually delivers medium voltage, around 12 kV or more, which switchgear and transformers step down toward the low voltage, around 120 to 240 V, used at each device. Uptime Institute treats on-site generators as the primary power source and the utility as an economic alternative: utility outages are an expected condition, so generators must start automatically and take the load. The automatic transfer switch moves the load from utility to generator and back, never connecting both at once. The UPS bridges the seconds in between and conditions power for critical load; loads not on UPS must restart on their own. PDUs distribute UPS power to many circuits, and rack PDUs are the power strips inside each cabinet. A dual-corded server plugs one power supply into the A rack PDU and one into the B rack PDU, so it keeps running when either path is down.' },
    { h: 'Units that trip people up', table: { head: ['Pair', 'Meaning', 'Quick rule'], rows: [
      ['kW versus kVA', 'kW is real power that does work; kVA is apparent power the equipment must carry. Power factor = kW / kVA', 'kW = kVA x power factor. A 100 kVA UPS at 0.8 power factor carries 80 kW'],
      ['kW versus kWh', 'kW is power at one moment; kWh is energy over time', 'kWh = kW x hours. 6 kW for 30 days = 4,320 kWh'],
      ['kW per rack', 'Power density of a cabinet', 'Uptime\'s 2020 survey found a mean of 8.4 kW per rack, most often 5 to 9 kW']
    ] } },
    { h: 'Redundancy: what each level survives', table: { head: ['Level', 'Example if full load needs 4 UPS modules', 'Survives', 'Does not survive'], rows: [
      ['N', '4 modules', 'Nothing: any failure or maintenance cuts capacity', 'One module out'],
      ['N+1', '5 modules', 'One module out, for failure or maintenance', 'Two modules out at once, such as maintenance plus a failure'],
      ['2N', '8 modules in two sets of 4', 'A whole set out for maintenance or failure', 'Losses on both sets that leave neither able to carry the load'],
      ['2N+1', '2N plus one spare', 'A whole set out, with N+1 still on the other side', 'Rare multiple failures beyond that']
    ] } },
    { h: 'Uptime Institute Tiers', table: { head: ['Tier', 'Capacity components', 'Distribution paths (power backbone)', 'Concurrently maintainable', 'Fault tolerant'], rows: [
      ['I Basic', 'N', '1', 'No', 'No'],
      ['II Redundant components', 'N+1', '1', 'No', 'No'],
      ['III Concurrently maintainable', 'N+1', '1 active and 1 alternate', 'Yes', 'No'],
      ['IV Fault tolerant', 'N after any failure', '2 simultaneously active', 'Yes', 'Yes']
    ] } },
    { p: 'Concurrently maintainable means every component and path element can be removed for planned work without affecting IT; an unplanned failure may still do so. Fault tolerant means a single failure of any system, component or path element does not affect IT, which also requires compartmentalization and continuous cooling. Every Tier requires 12 hours of on-site fuel for the generators. The site rating is the lowest of its subsystem ratings: a Tier IV UPS with a Tier II chilled water plant yields a Tier II site.' },
    { trap: 'Three Tier myths. "Tier III means 99.982% uptime": Uptime Institute removed expected downtime per Tier in 2009. "We are Tier 3.5" or "Tier III+": fractional and incremental Tiers are not recognized and are called misleading. "Tier III survives any failure": that is Tier IV.' },
    { h: 'PUE, worked example', code: 'PUE  = total facility energy / IT equipment energy\nDCiE = IT equipment energy / total facility energy = 1 / PUE\n\nAnnual total facility energy   8,760 MWh\nAnnual IT energy (PDU outputs) 6,000 MWh\nPUE  = 8,760 / 6,000 = 1.46\nDCiE = 6,000 / 8,760 = 68.5%\nOverhead = 8,760 - 6,000 = 2,760 MWh (cooling, losses, lighting)' },
    { p: 'The Green Grid says PUE is best used for trends in one facility and for measuring the effect of design and operating changes there. Ideal is 1.0. Measure energy over a period, ideally a year, rather than a one-time power reading. Lowering IT load, for example through virtualization, can raise PUE because fixed overhead stays the same, even though total energy falls. PUE says nothing about how productive the IT is.' },
    { h: 'Temperature and airflow', p: 'ASHRAE TC 9.9 recommends a server inlet temperature range of 18 to 27 C for classes A1 to A4, and facilities should be designed and operated to that recommended range. Allowable ranges are wider, for example 15 to 32 C for Class A1; they show where equipment is tested to function, not a design target. In a hot aisle and cold aisle layout, rack fronts draw cool air from a cold aisle and exhaust into a hot aisle. Vacant rack slots are blocked off on the intake side and cable openings sealed so hot air cannot recirculate to the intakes. Containment with curtains, doors or roofs keeps the two airstreams apart, which allows warmer return air, slower fans and more economizer hours.' },
    { h: 'Colocation terms', table: { head: ['Term', 'Meaning'], rows: [
      ['Cabinet', 'One lockable rack, usually sold with a power commitment'],
      ['Cage', 'A dedicated enclosed area, typically with mesh walls, holding several cabinets'],
      ['Suite', 'A larger space that may contain many cages or private rooms'],
      ['Cross connect', 'Dedicated physical cabling between two parties in the data center'],
      ['A-side and Z-side', 'The two ends of a cross connect, each with a demarcation point used for testing'],
      ['Meet-me room', 'The room where carriers and tenants interconnect'],
      ['Letter of authorization (LOA)', 'Permission from the far-end party to land a cross connect on its panel; required for extended cross connects to a third-party building'],
      ['Remote hands', 'On-site technician services, such as racking or reseating a cable, ordered from the provider']
    ] } },
    { h: 'Capacity math', code: 'Cabinet level (42U, 1U = 1.75 in, 8 kW budget)\n  Reserved for network: 3U\n  Space:  (42 - 3) / 2U per server = 19.5 -> 19 servers\n  Power:  8 kW / 0.65 kW per server = 12.3 -> 12 servers\n  Fit = min(19, 12) = 12 servers (power-limited)\n\nSuite level (8 kW per cabinet)\n  Space:   100 positions\n  Power:   600 kW / 8 = 75 cabinets\n  Cooling: 500 kW / 8 = 62.5 -> 62 cabinets\n  Usable = min(100, 75, 62) = 62 cabinets (cooling-limited)\n  Stranded: 38 positions and 600 - 62 x 8 = 104 kW of power' },
    { tip: 'Always round down when fitting equipment into a budget, state which resource binds, and name what is stranded. Interviewers listen for the binding constraint, not just the number.' }
  ],
  check: [
    { q: 'A hall needs 4 UPS modules and has 5. One is in maintenance and another fails. What happens?', a: 'Only 3 remain, below N = 4, so the load is at risk. N+1 survives one unit out, not two.' },
    { q: 'A site has a Tier IV electrical system and a Tier II cooling plant. What is its Tier?', a: 'Tier II. The site rating is the lowest subsystem rating, and there are no fractional Tiers.' },
    { q: 'Total facility energy is 1,500 MWh and IT energy is 1,000 MWh. What are PUE and DCiE?', a: 'PUE = 1,500 / 1,000 = 1.5. DCiE = 1,000 / 1,500 = 66.7%.' }
  ],
  sources: [
    { title: 'Uptime Institute, Tier Standard: Topology', url: 'https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf', why: 'Tier requirements, lowest subsystem rule, no fractional Tiers, generators and fuel' },
    { title: 'Uptime Institute Journal, Explaining the Tier classification system', url: 'https://journal.uptimeinstitute.com/explaining-uptime-institutes-tier-classification-system/', why: 'No availability percentages since 2009; Tiers do not prescribe technology' },
    { title: 'The Green Grid WP49, PUE: a comprehensive examination of the metric', url: 'https://datacenters.lbl.gov/sites/default/files/WP49-PUE%20A%20Comprehensive%20Examination%20of%20the%20Metric_v6.pdf', why: 'PUE and DCiE, energy versus power, trending, virtualization effect' },
    { title: 'ASHRAE TC 9.9 thermal guidelines reference card', url: 'https://www.ashrae.org/file%20library/technical%20resources/bookstore/supplemental%20files/therm-gdlns-5th-r-e-refcard.pdf', why: 'Recommended and allowable inlet temperature ranges' },
    { title: 'US DOE, Best practices guide for energy-efficient data center design', url: 'https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf', why: 'Power distribution path, UPS, PDUs, hot and cold aisles' },
    { title: 'US DOE, Reducing power factor cost', url: 'https://www.energy.gov/sites/prod/files/2014/04/f15/mc60405.pdf', why: 'Power factor as real power over apparent power' },
    { title: 'CoreSite, Data center redundancy: N+1 vs 2N+1', url: 'https://www.coresite.com/blog/data-center-redundancy-n-1-vs-2n-1', why: 'N, N+1, 2N, 2N+1 with unit counts' },
    { title: 'Generac, How does an automatic transfer switch work', url: 'https://support.generac.com/s/article/How-Does-an-Automatic-Transfer-Switch-Work', why: 'What a transfer switch does in an outage' },
    { title: 'Equinix, Cross connect documentation', url: 'https://docs.equinix.com/cross-connect/', why: 'Cross connects, A-side and Z-side, LOA for extended cross connects' },
    { title: 'CoreSite, Cage colocation', url: 'https://coresite.com/colocation/cage-colocation', why: 'Cage, suite and remote hands' },
    { title: 'TechTarget, What is a U (rack unit)', url: 'https://www.techtarget.com/it-infrastructure/definition/U-measurement', why: '1U = 1.75 inches and 42U racks' },
    { title: 'Uptime Institute Journal, Rack density is rising', url: 'https://journal.uptimeinstitute.com/rack-density-is-rising/', why: 'Survey figures for kW per rack' },
    { title: 'Data Center Knowledge, A forgotten data center cost: lost capacity', url: 'https://www.datacenterknowledge.com/business/a-forgotten-data-center-cost-lost-capacity', why: 'Capacity as a combination of space, power and cooling, and how it fragments' }
  ] },

{ id: 'fab', topic: 'fab', title: 'Semiconductor fab basics for program managers',
  sub: 'The front-end process at outline level, the cleanroom, tool qualification, cycle time, equipment states, yield and new product readiness.',
  summary: [
    'Chips are built layer by layer: deposit a film, coat photoresist, expose the pattern, etch, and repeat, with implant and CMP where needed.',
    'An operation with only one qualified tool is single-path. A second qualified tool roughly halves cycle time on a heavily loaded operation.',
    'X-factor = actual cycle time / theoretical cycle time. Utilization, variability and qualified tool count drive it.',
    'State the formula behind every tool KPI: SEMI E10 total uptime counts productive, standby and engineering time as up.'
  ],
  blocks: [
    { p: 'A wafer fab builds integrated circuits on silicon wafers. Front-end manufacturing patterns the circuits onto the wafer, layer by layer. Back-end work tests the die, cuts the wafer into chips with a saw, and packages them. A program manager in a fab rarely runs a tool. The job is to get new products and new tools ready on time: tools installed and qualified, recipes released, capacity in place, and the KPIs that show readiness reported honestly.' },
    { h: 'One layer, at outline level', flow: ['Deposit a thin film', 'Coat photoresist', 'Expose the pattern (lithography)', 'Etch', 'Implant ions (some layers)', 'CMP (some layers)', 'Measure and inspect', 'Next layer'], cap: 'Each chip goes through this kind of loop many times; modern devices have dozens of layers.' },
    { h: 'What each step does', table: { head: ['Step', 'Purpose'], rows: [
      ['Deposition', 'Adds thin films of conducting, insulating or semiconducting material'],
      ['Photoresist coat', 'Covers the wafer with a light-sensitive layer'],
      ['Lithography', 'Projects light through a reticle to print the pattern into the resist; it largely sets how small features can be'],
      ['Etch', 'Removes material the resist no longer protects, wet (chemical baths) or dry (gases)'],
      ['Ion implantation', 'Bombards the wafer with ions to tune the electrical conductivity of parts of the pattern'],
      ['CMP', 'Polishes the surface flat so the next lithography step can focus; it made many wiring levels possible'],
      ['Metrology and inspection', 'Measures films and patterns and checks for defects to support process control'],
      ['Probe test', 'Electrically tests the die on the wafer; results give die yield']
    ] } },
    { h: 'The cleanroom', p: 'Tiny particles can ruin a die, so fabs run in cleanrooms. Cleanrooms are classified by particles of a given size per volume of air: Class 100 means fewer than 100 particles of 0.5 micrometers or larger per cubic foot, while typical urban outdoor air has over 1 million. Air is recirculated through HEPA filters from the ceiling to the floor, the room is held at positive pressure so unfiltered air cannot leak in, and staff enter through airlocks in full gowns. Lithography areas use amber light so stray light does not expose the photoresist.' },
    { h: 'Tool qualification and single-path operations', p: 'A tool must be qualified for each recipe before it runs product. A single-path operation is one that can run on only one specific tool, often because only one tool is qualified. A new recipe is commonly qualified on one tool first, so new products create single-path operations. If that tool goes down for a long maintenance, the operation has no path at all, and lots wait. Identical hardware does not help unless the other tools are qualified for the recipe.' },
    { h: 'Cycle time and x-factor', p: 'Cycle time is how long a lot takes from start to finish, at one operation or through the fab. X-factor is actual cycle time divided by theoretical cycle time, the time with no waiting. An x-factor of 10 means a lot spends 10 times its processing time at the step, mostly in queue. Three drivers push it up: utilization, which hurts sharply above about 85%; variability; and too few qualified tools per recipe.' },
    { h: 'Effect of a second qualified tool', code: 'X-factor from a queueing model (INFICON/FabTime)\nUtilization   1 tool   2 tools   3 tools\n70%           3.33     1.99      1.58\n80%           5.00     2.81      2.11\n90%          10.00     5.29      3.75\n\nAt 90% utilization, theoretical time 2 h per lot:\n  1 tool:  10.00 x 2 = 20.0 h at the operation\n  2 tools:  5.29 x 2 = 10.6 h  (47% less)\n  3 tools:  3.75 x 2 =  7.5 h  (63% less)' },
    { trap: 'Reading "four identical etchers" as four paths. If the new recipe is qualified on one of them, the operation is single-path, and a 36-hour PM on that tool stops your lots. Ask "how many tools are qualified for this recipe", not "how many tools are in the group".' },
    { h: 'Equipment states (SEMI E10)', table: { head: ['State', 'Meaning', 'Counts as up time?'], rows: [
      ['Productive', 'The tool is performing its intended function on product', 'Yes'],
      ['Standby', 'Ready to run but no work', 'Yes'],
      ['Engineering', 'Able to run, but used for engineering experiments', 'Yes in total uptime; left out of manufacturing measures'],
      ['Scheduled downtime', 'Planned down, such as preventive maintenance', 'No'],
      ['Unscheduled downtime', 'Down because of a failure', 'No'],
      ['Non-scheduled', 'Not planned for use, mostly tools being installed, moved or decommissioned', 'Removed from operations time']
    ] } },
    { code: 'Week of 168 h: productive 110, standby 20, engineering 8,\nscheduled down 18, unscheduled down 12\n\nTotal uptime %       = (110 + 20 + 8) / 168 = 82.1%\nManufacturing view % = (110 + 20) / 168     = 77.4%\nProductive share     = 110 / 168            = 65.5%' },
    { trap: 'Reporting "availability" without the formula. Engineering time can be counted as up or left out, so two teams can report 82% and 77% for the same tool. Put the formula next to every tool KPI.' },
    { h: 'Yield basics', p: 'Yield is the share of product that passes a step. Wafer yield is the percentage of wafers that reach final probing. Functional die yield is the percentage of chips that pass a yes or no functional test. Parametric yield is the percentage that also meet performance specifications such as speed. With 500 die, 430 functional and 410 in spec, functional yield is 86% and parametric yield is 82%. Defects such as particles cause opens, shorts or failed function, which is why cleanroom discipline and inspection matter.' },
    { h: 'What a new product or tool readiness KPI could measure', ul: [
      'Share of the product\'s operations with at least two qualified tools, plus a list of the single-path ones.',
      'Tools installed versus planned, and tools qualified versus planned, by week.',
      'Total uptime of the key new tools, with the formula stated.',
      'X-factor at the new product\'s bottleneck operations.',
      'Yield at the first test steps, trended lot by lot.'
    ] },
    { tip: 'In an interview, link each KPI to a decision: which tool to qualify next, which PM to split, which risk to escalate. A KPI that changes no decision is noise.' }
  ],
  check: [
    { q: 'Why does lithography need CMP?', a: 'High resolution lithography has a small depth of focus, so the surface must be flat for the image to print on high and low areas. CMP polishes it flat.' },
    { q: 'A step has a theoretical time of 2 hours and lots spend 20 hours there. What is the x-factor?', a: '20 / 2 = 10. Most of the time is queue.' },
    { q: 'What does a second qualified tool do to cycle time at 90% utilization in the INFICON model?', a: 'X-factor falls from 10.00 to 5.29, about 47% less cycle time at that operation.' }
  ],
  sources: [
    { title: 'ASML, 6 crucial steps in semiconductor manufacturing', url: 'https://www.asml.com/en/company/stories/2021/semiconductor-manufacturing-process-steps', why: 'Deposition, resist, lithography, etch, implant, packaging' },
    { title: 'Cornell NanoScale Facility, CMP primer', url: 'https://www.cnfusers.cornell.edu/sites/default/files/Equipment-Resources/CMP%20Primer.pdf', why: 'Why planarization matters for lithography' },
    { title: 'Notre Dame Nanofabrication Facility overview', url: 'https://nanofabrication.nd.edu/assets/521392/ndnf_onepager_c5.pdf', why: 'Cleanroom classes, HEPA airflow, positive pressure, gowning' },
    { title: 'INFICON, The impact of tool qualification on cycle time', url: 'https://www.inficon.com/en/news/the-impact-of-tool-qualification-on-cycle-time', why: 'Single-path operations and the x-factor table' },
    { title: 'INFICON, The three fundamental drivers of fab cycle time', url: 'https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time', why: 'Utilization, variability, qualified tools, x-factor definition' },
    { title: 'INFICON, What do we mean when we refer to tool availability', url: 'https://www.inficon.com/en/news/what-do-we-mean-when-we-refer-to-tool-availability', why: 'SEMI E10 states and uptime formulas' },
    { title: 'MIT OpenCourseWare 2.830J, Yield modeling lecture', url: 'https://ocw.mit.edu/courses/2-830j-control-of-manufacturing-processes-sma-6303-spring-2008/4aff1e21de13870355ef44dbe71f45c6_lecture10.pdf', why: 'Wafer, functional and parametric yield definitions' }
  ] }
);

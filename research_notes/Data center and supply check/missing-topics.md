# Missing topics: postings, interview reports, ranking and explanations

Working notes behind `research/66-check-datacenter-supply.md`, December 24, 2026. Where the two differ, the report counts. Paths start at `site/data/`.

Sections G to O are the result. A to F are working notes, with corrections in K.

Two later corrections by the main reviewer:

- **T5 Data Centers:** the question on the refrigeration cycle is from a report of May 2022. Questions on UPS and chillers at T5 were not confirmed by a second search.
- **Network deployment planner:** this title alone opens nothing. Only Amazon's full title opens the software implementation plan, because it has the word "Implementation" in it.

## 0. Method and state
- Whole-site search: every text, question, task and word of `site/data/` was put into one index and searched by word.
- Postings: read as text through the employers' own public job feeds.
- Candidate reports on Glassdoor could not be opened (site refuses scripts). Everything marked "search summary only" was read as a search engine's summary of the page.

## A. The main reviewer's three leads
(a) No plan for data center operations or critical facilities: CONFIRMED. paths.js has dc-tech (matches "data center technician", "operations tech", "break-fix", "hardware technician", "server technician", "field technician") and dc-capacity (matches "capacity", "ofci", "colocation"). Titles such as "Engineering Operations Technician", "Critical Facilities Engineer", "Critical Operations Technician", "Facility Manager", "Chief Engineer", "Generator Service Technician" match neither.
(b) SUP-U4 (exchange rate risk when buying abroad) and SUP-U5 (sell old stock now or wait): stand as unanswered in program-supply.json "missing". To be ranked below.
(c) asked.js order for the technician's technical round: CONFIRMED. hire#manager 7, se#manager 5, hire#intro 4, dcc-power 3, hire#aiscreen 3, se#p-story 2, dcc-cooling 2, support#y-resume 2, dct-diag 1, dct-safe 1; dct-hw, dct-stor and Linux do not appear. Cause: the bank has 7 dc-tech rows in program-supply.json and 2 in rq-aws-support.json, while general rows (jobs "*") count for every family. The accounts counted in research/35 (troubleshooting 8 to 10, Linux 5 to 8, server parts 4 to 5, RAID 3, DNS/DHCP 3, fiber 3, networking 3) were never entered as rows.


## B. Postings read (working list; the final table comes later)
Technician, IT side: Amazon 10633558, 10607396, 10490636, 10416089, 10631372, 10440038, 10430657, 10434809, 10476306, 10583227, 10631901, 10624361; CyrusOne Service Delivery Technician I R0008358 (Sterling, 2026-11-04), Service Delivery Tech II R0008499 (Sterling, 2026-12-07); NTT Data Center Infrastructure Technician JR102510 (Ashburn, 2026-12-18); Equinix Customer Operations Technician JR-165232 (Miami, 2026-12-17); Microsoft Senior Data Center Technician 1970393557138417 (Richmond, 2026-12-15).
Technician title, but the work is power, cooling and fire systems: NTT Data Center Technician L1 JR102405 (Ashburn, 2026-11-30), L2 JR102258 (Ashburn, 2026-10-23), SkillBridge apprentice JR101540 (Ashburn, 2026-07-16); QTS Critical Operations Technician I R2026-1739 and R2026-2048 (Ashburn; both sides in one job).
Operations: Amazon 14 (see summary list), Equinix JR-164808, JR-165369, JR-811164 (all Ashburn); STACK JR00582 (Manassas), JR00604, JR00580 (Leesburg), JR00534; Aligned JR101285, JR101301, JR101504 (Ashburn), JR101089 (Sterling); CyrusOne R0008276, R0008436, R0008449, R0008501, R0007951, R0008523; Vantage R25469 (Ashburn/Sterling); Iron Mountain J0110551 (Manassas); Microsoft Critical Environment Technician 1970393557136574 (Boydton, 2026-12-15); NTT supervisor JR100965.
NOT counted: Equinix JR-165188 says "Alexandria" but is Alexandria in Australia.

## C. Interview reports, first batch (all "search summary only" unless noted)
- Microsoft Critical Environment Technician 2025: explain the refrigeration cycle; how a UPS, ATS and generator work. https://www.glassdoor.com.au/Interview/Microsoft-Interview-E1651-RVW103295862.htm and neighbors (which report holds which sentence is not established)
- T5 Data Centers, critical facilities technician 2023: STAR questions, some technical on UPS and chiller operation; "draw and explain the refrigeration cycle". https://www.glassdoor.com.au/Interview/T5-Data-Centers-Interview-E802938-RVW95898923.htm
- Amazon operations technician (years 2020 to 2024): generator, chiller, condenser, breakers, LSIG settings, CRAH, CRAC, expansion valve types, dry and wet bulb, chiller refrigerant; LOTO; hazardous situation; power outage starting from the UPS (January 2025).
- Microsoft Data Center Technician 2025 and March 2026: cabling basics (types, fiber or copper, distance), basic networking, parts a server needs to run, steps for servicing a server, minimum configuration, POST and BIOS, why redundancy matters.
- Material and master planners (undated): MRP or MPS, what MRP does, BOM, SAP, run out of parts, supply disruption, Excel.
- AWS's own course for the job (free, updated December 2026, read in full as a syllabus): 15 modules, among them electrical basics, reading a single-line diagram, UPS and batteries, generators, cooling with water quality and leak detection, fire protection, alarms (priority, acknowledge, escalate), shift, permits, MOP and change control, LOTO. https://www.coursera.org/learn/aws-data-center-engineering-operations-technician

More postings read: Digital Realty Site Engineer III 9259 (Manassas, 2026-12-18), I 9168 (Manassas, 2026-11-20), II 9112 (Ashburn, 2026-11-18), Lead Engineer 9102 and Manager Engineering Operations 9127 (Sterling, 2026-11-16), Remote Hands Technician III 9192 (Miami, 2026-12-02); Oracle 354960 (liquid cooling operator, Red Oak TX, 2026-12-21), 354829 and 354814 (Abilene TX, 2026-12-18), 354887 (demand planning, 2026-12-18), 354741 (Reston, 2026-12-18); Micron 46285702 (Manassas, 2026-12-21), 45279959 (Manassas, 2026-11-02); Leidos R-00196132, R-00189335, R-00189333, R-00199389, R-00198907; Rosendin JR107533 (Sterling, 2026-12-18); NTT JR102079 (remote, 2026-12-02); Aligned JR101129, JR101184 (remote incl. Virginia); CyrusOne planning manager R0008520 (Sterling, 2026-12-10); QTS R2026-2645 (Ashburn, 2026-12-03).
Digital Realty asks its site engineers to draw the site's single-line diagram "with good accuracy", to know the "Facility top 20 EOP's", BMS alarm functions, "alarm escalation/acknowledgement", trends, CMMS, and to write MOPs.

- Aced (formerly Exponent), "22+ Data Center Technician Interview Questions", updated December 2026, page OPENED and read: https://www.tryexponent.com/blog/data-center-technician-interview-questions . Says it is based on candidate reports. Top 12: server parts; replace a drive or RAM; server that will not power on; RAID 0, 1, 5, 10; cannot reach a website; link light but no traffic; single-mode or multi-mode; power chain; N, N+1, 2N; hot and cold aisle; incident under pressure; three tickets at once. Also: verify a replacement, ESD, DNS or DHCP, cabling job and finding a bad patch panel port (tone and probe, cable certifier, visual fault locator), PUE, temperature and an overheating server, a PDU breaker trips, shift work, why data centers.
- Google technician reports (search summary only): NAT, PAT, categories of Ethernet cable, DHCP, DNS, OS and Linux, a server failure you diagnosed, a site manager interview.

## D. Counts over the saved posting texts (scripted, 2026-12-24)
How to read: "35/59, 9/13" = 35 of 59 postings and 9 of 13 employers name it. Many postings of one employer share a template, so the employer count is the safer number.
- Data center operations (59 postings, 13 employers: Aligned, Amazon, CyrusOne, Digital Realty, Equinix, Google, Iron Mountain, Microsoft, NTT, Oracle, QTS, STACK, Vantage): BMS, EPMS, SCADA or DCIM 45, 12/13; contractor oversight 43, 11/13; preventive maintenance 41, 12/13; generators 38, 10/13; fire and life safety 35, 9/13; UPS 33, 8/13; commissioning 30, 8/13; root cause or incident report 30, 8/13; drawings, single-line diagrams or schematics 27, 10/13; chillers 27, 9/13; alarms 26, 9/13; CMMS or work orders 26, 9/13; switchgear or breakers 26, 7/13; CRAC, CRAH, air handlers 26, 7/13; rounds and readings 25, 9/13; MOP, SOP, EOP 22, 10/13; change management 21, 6/13; controls (PLC, BACnet, Modbus) 20, 7/13; ATS or STS 19, 7/13; cooling towers 17, 5/13; pumps or VFD 17, 5/13; NFPA 70E, arc flash 13, 5/13; batteries 13, 4/13; predictive maintenance 12, 4/13; sequence of operation 11, 4/13; LOTO 10, 3/13; water treatment 10, 2/13; refrigerant or EPA 608 5, 4/13; liquid cooling 4, 2/13; load bank or load transfer 2, 2/13; permits 1.
- Technician (22 postings, 8 employers: Amazon, CoreWeave, CyrusOne, Digital Realty, Equinix, Google, Microsoft, NTT): install and rack 22, 8/8; shifts or on call 19, 7/8; networking basics 19, 6/8; procedures or change control 18, 8/8; cabling 16, 8/8; part replacement 16, 5/8; tickets 12, 7/8; A+, Network+ or Server+ 11, 5/8; scripting 10, 2/8; inventory, shipping and receiving 8, 6/8; decommission 7, 5/8; cable test tools 6, 4/8; Linux 6, 3/8; OS install, rebuild or provisioning 5, 4/8; cross-connects 4, 4/8; data-bearing media 4, 3/8.
- Purchasing (21 postings, 5 employers: Aligned, Amazon, Leidos, Microsoft, Rosendin): contracts 20, 5/5; negotiation 19, 5/5; category management 17, 3/5; RFx and bids 16, 5/5; savings 16, 4/5; supplier performance and reviews 15, 3/5; supply risk 14, 3/5; should-cost 10, 2/5; reverse auction 9, Amazon only; Excel 9, 3/5; TCO 8, 3/5; change orders 4, 3/5; spend analysis 4, Amazon only; supplier quality 3, 2/5; FAR or DFARS 1 (Leidos).
- Supply chain (12 postings, 6 employers: Amazon, Equinix, Leidos, Micron, Microsoft, NTT): supply risk 7, 4/6; inventory and counts 7, 4/6; contracts 6, 4/6; supplier performance 6, 3/6; ERP 4, 4/6; forecast 4, 3/6; TCO 3, 3/6; supplier quality 2, 2/6; spares 2, 2/6; category management 1; FAR 1.
- Planning (12 postings, 5 employers: Amazon, CyrusOne, Leidos, Oracle, QTS): forecast 9, 5/5; capacity 8, 3/5; inventory 7, 2/5; lead times 3, 2/5; spares 3, 2/5; SQL 3, 2/5; Excel 3, 2/5; BOM 2, 2/5; MRP 2 (Leidos only); S&OP 1.
Also read, new since section B: Google (5 facilities technician postings: Richmond 77812276085564102, Sterling/Bristow/Leesburg 134192204405973702, 106026564793049798, 74784375681491654, 81643794935489222, 137551762184643270; technician II 125645172242293446 Chester, III 82483619955647174), CoreWeave technician 4734457006 Richmond (2026-12-07) and 4733885006 Clarksville (2026-12-04), Microsoft Site Procurement Manager 1970393557070157 (Dulles, Manassas, Boydton and others, 2026-11-12), Contract Administrator 1970393557115419 (Boydton, 2026-12-10), Critical Environment Controls Engineer 1970393557079465 (Fauquier County, 2026-12-01), more Amazon purchasing postings (10581637, 10500097, 10588028, 10524242, 10442009) and planning postings (10595539, 10625188).
CORRECTION to section B: Amazon operations postings read = 12, not 14.

## E. Site searches, second batch (whole site, several names each)
No match at all: wye or delta; rectifier; NFPA 25 and 72; permit to work, hot work, confined space; hierarchy of controls; predictive maintenance, thermography, infrared, vibration; OS rebuild or imaging of a server, PXE; Kraljic, category strategy (only a company card line in behavioral.js); cost avoidance, hard and soft savings; supplier consolidation; currency risk in buying; spare parts pooled across sites; flow-down of clauses to subcontractors; purchasing system review.
Named or covered elsewhere: NFPA 70E only for the arc flash boundary (dct-safe, pm-dcbuild, word arc-flash); BACnet, Modbus and points (ginf-dcdata, word bms-point, both topic dc-data); sequence of operations (pm-commissioning, topic dc-build); T568A and T568B (network#cable, dct-rack, word cat6a); cross-connects, LOA, meet-me room (dcc-capacity, cp-07, dc-13, words); remote hands (dcc-capacity, word); RMA and custody (gi-sh-track, word rma, dct-w01); several tickets at once (support#u-queue, it-tickets, its-10); sub-tier supplier risk (gi-tr-suppliers, word sub-tier-supplier, topic trade-risk); single and dual source (dcc-proc, dcc-negotiate, dcc-qmsr, pm-vendors); first article at pilot build (pm-sense, topic program-sense); supplier audits only for FDA companies (dcc-qmsr); spend analysis on freight only (dcc-freight); rough-cut capacity (one row in dcc-demand).

## F. Which plan opens for a posting title (tested by running the `match` rules of paths.js over my titles, 2026-12-24)
**Corrected on the site later the same day.** `research/74-data-center-operations-plan.md` lists where each title leads now, and `tests/lib/titles.js` tests it. What follows is how it was before.

- Operations: 56 of 59 titles match no plan. The other 3 (NTT Data Center Technician L1, L2 and apprentice) open dc-tech, which teaches the server job although NTT's job is power, cooling and fire systems.
- Technician: 15 of 22 open dc-tech. Not matched: Installation Technician, InfraDelivery Technician, DCO Tech (Amazon), Service Delivery Technician I and II (CyrusOne), Data Center Infrastructure Technician (NTT), Data Center Customer Operations Technician (Equinix).
- Planning: 1 of 12 opens logistics (Leidos Material Planner). Not matched: Material Planning Manager (Leidos), Strategic Planning Manager Spares, Hardware Commodity Specialist Regional Planning, Instock Manager (Amazon), Senior Manager Portfolio Demand Planning (QTS), Manager Data Center Planning (CyrusOne). Also not matched when typed: Production Planner, Demand Planning Manager, Spares Planner, Materials Manager. "Master Scheduler" opens the construction controls plan. The two network deployment planners open the software implementation plan because their title holds the word "Implementation".
- Supply chain: not matched: Supply Chain Risk Manager, Senior Supplier Quality Engineer (Amazon), Supply Management Analyst, Materials Specialist (Micron).

## G. Which gaps do real interview reports ask about?
Status words: "opened" = I read the page. "summary" = Glassdoor and Taro refuse scripts, so I read only the search engine's summary. For a group of reports of one employer it is not established which page holds which sentence.

| Gap | Reports and links | Status |
|---|---|---|
| How a UPS works | Microsoft critical environment technician, 2025 (UPS, ATS and generator): https://www.glassdoor.com.au/Interview/Microsoft-Interview-E1651-RVW103295862.htm and https://www.glassdoor.ie/Interview/Microsoft-Interview-E1651-RVW100253931.htm | summary |
| | T5 critical facilities technician, 2023 (UPS and chiller operation): https://www.glassdoor.com.au/Interview/T5-Data-Centers-Interview-E802938-RVW95898923.htm and https://www.glassdoor.co.uk/Interview/T5-Data-Centers-Interview-E802938-RVW104263202.htm | summary |
| | Amazon, January 2025 (an outage that starts at the UPS): https://www.glassdoor.co.uk/Interview/Amazon-Web-Services-Interview-E7470741-RVW97545722.htm | summary |
| | Question list, no date ("How does a UPS system function?"): https://clear.glassdoor.nl/Interview/data-center-engineer-operations-interview-questions-SRCH_KO0,31_IP19.htm | summary |
| How a generator makes power | Microsoft 2025, the two pages above | summary |
| | Amazon operations technician, 2020 to 2025: https://www.glassdoor.ie/Interview/Amazon-Web-Services-Interview-E7470741-RVW97490632.htm (group also holds RVW97653742, RVW66506469, RVW73547149, RVW103455293) | summary |
| Chiller, condenser, expansion valve types, wet and dry bulb, refrigerant | The same Amazon group; T5 2023 (chiller operation, draw the refrigeration cycle) | summary |
| | Question list, no date ("Electrical SLD and Chiller Distribution of entire facility"): https://static.glassdoor.com.br/Interview/data-center-engineer-operations-interview-questions-SRCH_KO0,31_IP17.htm | summary |
| Breaker trip settings (LSIG) | The same Amazon group, and Amazon Frankfurt, June 2024: https://www.jointaro.com/interviews/companies/amazon/experiences/engineering-and-operations-technician-eot-frankfurt-am-main-june-1-2024-no-offer-neutral-9fbdf7eb | summary (both Amazon) |
| Lockout and electrical safety | The same Amazon group; list, no date (what LOTO is, how it applies to electrical systems): https://static.glassdoor.fr/Interview/engineering-technician-interview-questions-SRCH_KO0,22_IP7.htm ; CoreSite, already in the site's bank as CTL-C91 and C92: https://www.glassdoor.co.in/Interview/CoreSite-Interview-E354579-RVW103364957.htm | summary |
| Single-line diagram | Only the list above with "Electrical SLD" | summary |
| Delta and wye, voltage readings | Lists, no date: https://clear.glassdoor.nl/Interview/operations-technician-interview-questions-SRCH_KO0,21_IP31.htm and https://static.glassdoor.de/Interview/operations-technician-interview-questions-SRCH_KO0,21_IP35.htm | summary |
| BMS alarms, fire systems, MOP/SOP/EOP, loss of cooling, contractors on site | NO candidate report found. Named by postings and by Amazon's own course (opened): https://www.coursera.org/learn/aws-data-center-engineering-operations-technician . Lost chillers, UPS alarm at night and a main breaker trip stand in a trade guide (opened, says nothing about its sources): https://dcgeeks.com/data-center-engineer-interview-questions/ | opened, but not candidate reports |
| Link light but no traffic; find a bad patch panel port | Aced (formerly Exponent), updated December 2026, "based on candidate reports": https://www.tryexponent.com/blog/data-center-technician-interview-questions | opened |
| Cable types and distance, parts, minimum configuration (site covers them) | Microsoft technician, March 2026: https://www.glassdoor.co.uk/Interview/Microsoft-Interview-E1651-RVW103151617.htm ; Google: https://www.glassdoor.com/Interview/Google-Interview-E9079-RVW96808468.htm | summary |
| Category strategy | Question list, no date ("How would you approach the category?"): https://clear.glassdoor.nl/Interview/procurement-category-manager-interview-questions-SRCH_KO0,28_IP3.htm . Nobody names the Kraljic matrix | summary |
| Savings | No report asks how to count savings. Near it: SUP-U36, "How do you save money and keep the quality?": https://static.glassdoor.fr/Interview/procurement-analyst-interview-questions-SRCH_KO0,19_IP658.htm | in the site's bank |
| Should-cost | Question list, no date ("tell me how to identify should cost"): https://static.glassdoor.de/Interview/sourcing-engineer-interview-questions-SRCH_KO0,17_IP272.htm | summary |
| Federal rules for buyers | BAE Systems subcontract administrator, November 2021 (what does FAR 13.004 say): https://www.glassdoor.com.au/Interview/BAE-Systems-USA-Interview-E18934-RVW6284164.htm ; Lockheed Martin, 2017 (test of FAR and DFARS knowledge): https://www.glassdoor.ie/Interview/Lockheed-Martin-Interview-E404-RVW14657061.htm | summary |
| Supplier quality problem; supplier ready for mass production | SUP-U55 and U56: https://static.glassdoor.com.ar/Interview/supplier-interview-questions-SRCH_KO0,8_IP82.htm | in the site's bank |
| Exchange rate risk; sell old stock now or wait | SUP-U4 (no date) and SUP-U5 (2019), same page: https://www.glassdoor.com/Interview/Intel-Corporation-Supply-Line-Management-Interview-Questions-EI_IE1519.0,17_KO18,40.htm | in the site's bank |
| MRP against MPS | Question list, no date: https://static-pc.glassdoor.fr/Interview/material-planner-interview-questions-SRCH_KO0,16_IP27.htm | summary |
| Spares across sites, bullwhip, VMI, blanket orders | NO report found | |

Process facts (summary only): Amazon operations loop of three 45-minute talks, one technical and two with scenarios, plus leadership principles; CyrusOne, March 2026: phone screen, then a panel of three (https://www.glassdoor.co.in/Interview/CyrusOne-Interview-E29258-RVW104354089.htm); QTS: HR, technical phone call, on site (https://www.glassdoor.com/Interview/QTS-Interview-E293688-RVW13851081.htm). Amazon purchasing 2026: leadership principles, STAR, data (https://www.glassdoor.com/Interview/Amazon-Interview-E6036-RVW102706822.htm). No question reports found for facilities jobs at Google, STACK, Vantage, Aligned, NTT or Iron Mountain, nor for planners at Amazon, Microsoft, Micron, Leidos or Northrop.

## H. Ranked gaps
Rule: MUST HAVE = asked in at least two independent reports, or named in most postings of one job, and the site cannot answer it. Counts are postings and employers of section D. "VA 77" is the main reviewer's own count over 77 operations postings in Virginia (Amazon 53, others 24).

### Data center operations: MUST HAVE
**1. A plan for this job.** Evidence: 56 of 59 operations titles open no plan (my test with the `match` rules of site/data/paths.js, and the second word search in site/map.js finds nothing either, checked by the main reviewer). The other 3 (NTT Data Center Technician L1, L2, apprentice) open dc-tech, which teaches the server job. Fix: a plan "Data center operations and critical facilities" with the titles engineering operations technician, critical facilities or operations technician, critical environment technician or operator, facilities technician, facility manager, chief engineer, site engineer, generator or chiller technician, controls technician. Topics that exist already: dc-power, hw-safety, dc-data, dc-build, the CMMS part of dc-capacity, stories. Rounds: see process facts in G.

**2. How a UPS works, with its modes and batteries.** Postings 33 of 59, 8 of 13 employers; VA 77: 59. Reports: Microsoft, T5, Amazon. Place: dc, topic dc-power (dcc-power). Searched: rectifier (0 hits), battery types and rooms (0), static bypass (0), maintenance bypass (named once), inverter (explained: in a double-conversion UPS it is always on). So the site says what happens at a power failure, not how the machine works or fails.
Say: "The rectifier turns utility AC into DC. That DC feeds the inverter, which makes clean AC for the load, and it also charges the batteries. When the utility fails, the batteries feed the inverter, so the load sees no break. If the inverter fails or is overloaded, a static switch moves the load to bypass. On bypass the load runs on plain utility power with no battery behind it, so I treat 'load on bypass' as urgent. For service, a maintenance bypass isolates the whole UPS."
Source: Vertiv, Liebert NXL Operation and Maintenance Manual, section 1.2 (opened): https://www.vertiv.com/48ee15/globalassets/products/critical-power/uninterruptible-power-supplies-ups/liebert-nxl-operation-and-maintenance-manual_00.pdf . Vertiv says "instantaneously" for the change to battery.
Must not: open a UPS or battery cabinet, or change its mode, without training and a procedure. The manual warns of high voltage at the capacitors after the input is off. 29 CFR 1910.333(b)(2)(ii)(C): stored electric energy must be released, capacitors discharged. The same manual says that the bypass, the output and the static switch stay live until their own breakers are open. Lead-acid: 29 CFR 1910.151(c), and 1910.305(j)(7) for ventilation (1926.441 is a rule for construction). Thermal runaway: lithium-ion (FM, April 2026), but sealed lead-acid too (Battcon 2010, https://www.vertiv.com/48dfba/globalassets/documents/battcon-static-assets/2010/when-thermal-runaway-strikes-what-should-you-do.pdf).
Question: "How does a UPS work, and what does it mean when it is on bypass?"

**3. The standby generator: how it makes power, starts, and is tested.** Postings 38 of 59, 10 of 13; VA 77: 64. Reports: Microsoft 2025, Amazon. Place: dc, dc-power. Searched: alternator (named in the word generator), rotor, stator, induction (0), NFPA 110 (0), wet stacking (0), load bank (only as a commissioning tool). dcc-power has the order of events and the 12 hours of fuel.
Say: "A diesel engine turns the rotor. The rotor carries a magnetic field, and as the field passes the windings of the stator, it induces a voltage. Speed and poles set the frequency: rpm times poles divided by 120, so a 4-pole machine at 1,800 rpm gives 60 hertz. When the utility fails, the transfer switch calls for a start, the engine comes up to speed and voltage, and the load moves over while the UPS carries the gap. We test monthly for 30 minutes at 30% of the standby rating or more, because a diesel that runs too lightly collects unburned fuel in the exhaust. That is called wet stacking, and a load bank cures it."
Sources: DOE-HDBK-1011/3-92 (June 1992), module 10, equation 10-1 (opened): https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1011-92_VOL3.pdf . NFPA 110 test and Virginia DEQ rule (no scheduled tests 7 a.m. to 5 p.m., May 1 to September 30; 500 hours a year in all): confirmed by the main reviewer. The national rule allows 100 hours a year for tests and maintenance (40 CFR 60.4211(f), opened December 24, 2026). "A load bank cures it" is common practice; I did not open a source for it. (Opened later: the EC&M article of April 2007 says that a few hours under load clean the engine, and that an automatic load bank prevents wet stacking.)
Must not: stand near or work on a set in automatic mode, because it can start by itself (lock it out first, 29 CFR 1910.147).
Question: "How does a generator make electricity?" and "It did not start. What do you check?" (fuel, starting battery, emergency stop, mode switch, alarms on the panel: common practice, not checked at a source.)

**4. The chiller plant as an operator sees it.** Chillers 27 of 59, 9 of 13; VA 77 cooling: 71. Reports: Amazon, T5, one list, CoreSite (cycle). Place: dc, dc-power (dcc-cooling). Covered already: refrigeration cycle, CRAC against CRAH, economizers, cooling tower, CDU. Missing: the three loops as one walk, pumps and variable speed drives (0 hits), what wet bulb means for a tower (named once), expansion valve types (0), water treatment (0). Also raise the refrigeration cycle from "Less important": dcc-cooling says "two undated reports", but dated ones exist (Microsoft 2025, T5 2023).
Say: "A water-cooled plant has three loops. Chilled water takes the heat from the air handlers to the chiller. In the chiller, the refrigerant boils in the evaporator, the compressor squeezes it, and the condenser hands the heat to the condenser water. The condenser water goes to the cooling tower, where some of it evaporates and carries the heat away. Because the tower works by evaporation, the outdoor wet-bulb temperature limits how cold its water can get. Evaporation leaves minerals behind, so we drain some water, called blowdown, and treat the rest against scale, corrosion and growth."
Sources (opened): EPA WaterSense at Work, section 6.4, October 2012: https://www.epa.gov/system/files/documents/2023-05/ws-commercial-watersense-at-work_Section_6.4_Chilled_Water_Systems.pdf (its example: chilled water 38 to 45 F, condenser water 80 to 85 F in, each rising 10 to 20 F; an example for buildings, data centers often run warmer chilled water). DOE FEMP, cooling tower management: https://www.energy.gov/cmei/femp/best-management-practice-10-cooling-tower-management . Trane's newsletter ties tower water to wet bulb: https://www.trane.com/content/dam/trane-commercial/north-america/en/document/engineers-newsletter/waterside-design/adm-apn045-en_0912.pdf
Must not: open a refrigerant circuit without the EPA certification (40 CFR 82.161, read December 22, 2026). Attaching a gauge already counts (40 CFR 82.152).
Not checked: expansion valve types (thermostatic, electronic), superheat. Take them from a valve maker before publishing.
Question: "Walk me through a chilled water plant" and "What is the difference between dry bulb and wet bulb?"

**5. Alarms in the BMS and EPMS, and rounds.** BMS, EPMS, SCADA or DCIM 45 of 59, 12 of 13; alarms 26, 9 of 13; rounds 25, 9 of 13; VA 77: 64. No candidate report. Place: dc, dc-data (ginf-dcdata), which today teaches what the systems record. Searched: alarm with priority, acknowledge, escalate (hits only for software alarms), rounds, readings.
Say: "First I read the alarm: which equipment, what time, what priority. I acknowledge it, which only tells the others that I have it, not that it is solved. Then I look at the trend and the neighboring alarms, because one failure can raise many alarms, and I look for the first one. I check the equipment itself, follow the emergency procedure if there is one, and call the lead. People come first, then the critical load, then the equipment, and the root cause comes last. At the end I write down times, readings and who I called."
Sources: Amazon's course, module 12 (opened): alarm states, priorities, acknowledgment, escalation, and "why several alarms can come from one underlying event". CyrusOne posting R0008501 and its siblings: "first preserve the critical load, second minimize equipment or system damage, and third to participate in root cause analysis". Putting people first is my addition, in line with the fire part of Amazon's course ("life safety comes first"). The alarm standard ANSI/ISA-18.2 was not opened.
Must not: silence or disable an alarm to stop the noise.
Question: "Your screen shows 40 alarms at once. What do you do?"

**6. Fire systems in a data hall.** 35 of 59, 9 of 13; VA 77: 65. No candidate report (one was found later: Oracle, August 2021). Place: dc, hw-safety or dc-power. Searched: pre-action, clean agent, gaseous, FM-200, Novec, supervisory signal, impairment (0 each); sprinkler and fire alarm only as handover items in construction.
Say: "Most halls use smoke detection plus a pre-action sprinkler. The pipe holds air, not water, so a broken sprinkler alone does not flood the hall. In a single interlock system, detection alone lets water into the pipe. In a double interlock system it needs detection and an open sprinkler. Some rooms use a gas agent, which leaves nothing on the equipment. A fire alarm, a supervisory signal and a trouble signal are three different things: fire, the system is not in its normal state, or a fault in the system." (A smoke detector in an air duct often gives a supervisory signal, so the place has to be checked: CSE magazine, and section 606 of Florida's mechanical code.)
Sources: NFPA 13 as quoted by Viking, and CSE magazine (main reviewer). 29 CFR 1910.162(b)(5): an alarm before the discharge where the agent's concentration is above the safe level (opened, eCFR December 22, 2026). Amazon's course, module 8 (opened) names alarm, supervisory, trouble and impairment information; the definitions in NFPA 72 were not opened.
Must not: stay in the room when the discharge alarm sounds, hold the abort button to save equipment, or close a valve or put a panel in test without the impairment procedure. The second and third points are site practice, not quoted from a rule.
Question: "The fire panel shows a supervisory signal. What does it mean, and what do you do?"

**7. Breaker trip settings (LSIG).** Switchgear or breakers 26 of 59, 7 of 13. Reports: Amazon twice (one from Frankfurt, June 2024), so this is a must for Amazon, useful elsewhere. Place: dc, dc-power. Searched: LSIG, trip unit, long-time, selective coordination (0).
Say: "L is long time: it trips on an overload after a delay. S is short time: it waits a moment on a short circuit, so that the breaker closest to the fault can open first. I is instantaneous: it trips at once on a very high fault current. G is ground fault: it reacts to current that leaks to ground. An engineer sets these from a coordination study, so that a fault in one rack does not open the main breaker."
Sources: Schneider Electric MasterPact catalog, trip system pages (opened): long-time, short-time, instantaneous and ground-fault functions, settings to be determined by "a qualified consultant or plant engineer", and "a coordination study is recommended". The FAQ that spells out the letters answered 403, summary only: https://www.se.com/us/en/faqs/FA90779/
Must not: change a trip setting, or reset a tripped breaker before the cause is known (29 CFR 1910.334(b)(2), confirmed by the main reviewer).
Question: "What do L, S, I and G stand for?"

### Data center operations: USEFUL
**8. Prove that a circuit is dead.** LOTO 10 of 59, 3 of 13. Reports: Amazon, CoreSite, one list. The site already answers "What is lockout/tagout?" (dct-safe, word loto, a quiz question) and live work (pm-dcbuild). Missing: the test itself. Place: dc, hw-safety.
Say: "Locking is not the end. After the lock is on, I release stored energy, such as charged capacitors or springs, and then I prove that it is off. I try the controls, so that I know it cannot restart. Then a qualified person tests the parts with a meter, also for voltage that comes back from another source. Above 600 volts OSHA requires a check of the meter right before and right after the test. I do that at every voltage, because a broken meter also shows zero."
Sources (opened, eCFR December 22, 2026): 29 CFR 1910.147(d)(5) and (d)(6); 1910.333(b)(2)(iv). NFPA 70E's own steps were not opened.
Must not: a server technician does not do this test; only a qualified person does.
Question: "How do you make sure that equipment is really off before you work on it?"

**9. MOP, SOP and EOP side by side.** 22 of 59, 10 of 13; VA 77, procedures of any kind: 60. No report. The word mop explains the MOP; SOP and EOP get one line. Place: dc, hw-safety.
Say: "An SOP says how we do a normal task every time. A MOP is written for one planned job on critical equipment: steps in order, a check after each step, who approves, and how to go back. An EOP says what to do in one kind of emergency, so nobody has to think it up at 3 a.m. If a step does not match what I see, I stop and call."
Sources: Schneider Electric's blog (SOP, MOP, EOP), page gone, summary only; Facilitiesnet on emergency procedures (opened, trade press): each site keeps a list of its top 10 to 20, tested in the field, with every operator walked through each step: https://facilitiesnet.com/datacenters/article.aspx?id=15190 ; Digital Realty asks for the "Facility top 20 EOP's" (posting 9259).
Question: "What is the difference between an SOP, a MOP and an EOP?"

**10. Read and draw the single-line diagram.** Drawings 27 of 59, 10 of 13; VA 77: 35. One list. Place: dc, dc-power, as a drawing task: utility, transformer, switchgear, transfer switch, generator, UPS, PDU, rack, A and B.
Say: "A single-line diagram shows the whole electrical system with one line for three wires. I read it from the source to the load: where power comes in, where it can change over, which breaker feeds what. Before any work I use it to find every source that can feed the equipment."
Sources (opened): DOE-HDBK-1011/4-92: "a simple and easy-to-read diagram showing power supplies, loads, and major components": https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1011-92_VOL4.pdf ; Amazon's course, module 4; Digital Realty wants its engineers to draw it "with good accuracy".
Question: "Draw the power path of a data center for me."

**11. The cooling is lost.** Named as a scenario only in trade guides (opened). Today it stands on the site only as a wrong answer option (cl-05). Place: dc, dc-power, as a scenario.
Say: "A data hall heats up in minutes, and the servers keep making heat, because they run on the UPS. I check how far it goes: one unit, one loop or the whole plant. I tell the lead, follow the EOP, start the standby unit or chiller if the procedure lets me, and watch the inlet temperatures. If they keep rising, the customer decides which load to move or shut down." The first and last sentences are practice, not taken from a source; do not print a number of minutes without one.
Question: "Both chillers trip on a hot day. What are your first five minutes?"

**12. Contractors on site.** 43 of 59, 11 of 13, but my search pattern was broad (any vendor or contractor), so treat it as "often". No report. Place: buying, vendors, or dc, hw-safety. A short part is enough: check the paperwork and the MOP, brief them on the site rules, stay with them at live equipment, stop the work when it leaves the plan, sign off and log.

**13. Delta and wye.** Two lists without a date. One row in dcc-power: in a wye system the line voltage is 1.73 times the phase voltage (480 and 277, 208 and 120), in a delta they are the same. Source (opened): DOE-HDBK-1011/3-92, module 9.

### Data center technician
No content gap reaches MUST HAVE. The site already teaches what the reports ask. Two repairs come first, and I rate them as high as a must-have gap:
**A. The questions of the technical round.** site/data/asked.js puts manager and introduction questions first and never shows dct-hw, dct-stor or Linux, because the bank has only 9 rows for dc-tech (7 in program-supply.json, 2 in rq-aws-support.json). research/35 counted troubleshooting 8 to 10, Linux 5 to 8, server parts 4 to 5, RAID 3, DNS and DHCP 3, fiber 3. Add these as rows with link and year.
**B. The title rule.** 7 of 22 titles open no plan: Installation Technician, InfraDelivery Technician, DCO Tech, Service Delivery Technician I and II, Data Center Infrastructure Technician, Data Center Customer Operations Technician. And say in the plan that "Data Center Technician" can be a facilities job (NTT, QTS): ask the recruiter whether it is servers or power and cooling.
USEFUL:
**C. Link light on, but no traffic; find a bad cable or port.** Aced guide (opened), Amazon and others name cable test tools in 6 of 22 postings, 4 of 8 employers. The site covers no link light (diagram, rk-10) and names a cable tester once (network#cable). Place: dc, hw-safety or networking.
Say: "A link light only proves the physical link. If the light is on and nothing passes, I ask the network team about the port: is it in the right VLAN, shut down, or blocked? I also compare speed and duplex on both sides and check that the cable goes to the port on the label. To find a cable in a panel I use a tone and probe; to prove a copper run I use a certifier; for fiber I use a light meter, and a red visual fault locator to find a break."
Must not: look into a fiber or a connector. NOT checked at a manufacturer (Cisco's page answered 403), so check it before publishing.
**D. Installing the operating system over the network.** 5 of 22, 4 of 8. PXE stands only on one company card, as an open gap. No report. Say: "The server asks for an address over the network, gets the address and the name of a boot file, loads the installer and builds itself from an image. If it fails, I check the boot order, the cable and VLAN, and whether the server's MAC address is registered." NOT checked (Red Hat's page answered 403).
**E. Deploy and remove a rack, step by step.** 7 of 22 name removal, 5 of 8. The parts exist (dct-rack, dct-safe, gi-sh-track); one task that joins them is missing.

### Purchasing: MUST HAVE
**Both are on the site since later the same day,** and so are cross-connects, remote hands and returns for technicians. `research/82-buyer-and-technician-questions-2026-12-24.md` says how. What follows are the drafts.

**14. Category strategy.** Category management or sourcing strategy 17 of 21, 3 of 5 employers (Amazon has 15 of the 21). One list. Searched: Kraljic, category strategy, sourcing strategy, segmentation (0; one company line in behavioral.js). Place: buying, vendors.
Say: "A category is a group of things we buy from the same market, for example switchgear. I start with the spend: what we buy, from whom, on which contracts. Then the need: volume, dates and what the engineers really require. Then the market: who can make it, lead times, what drives the price. I place it by profit impact and supply risk. A high-risk item needs long agreements and a second source; an easy one goes to competition. The result is a plan for two or three years with savings, risks and dates."
Source: CIPS on the Kraljic matrix (confirmed by the main reviewer). Kraljic's own article is from Harvard Business Review, 1983 (not opened).
Question: "You take over the generator category. What do you do in your first 90 days?"
**15. How savings are counted.** Savings 16 of 21, 4 of 5. Searched: cost avoidance, hard or soft savings, PPV, purchase price variance (0). Place: buying, vendors, next to negotiation.
Say: "A saving needs a baseline: the last price paid for the same thing, or the budget. Cost reduction means that we now pay less than before, and finance can see it. Cost avoidance means that we stopped an increase or got more for the same money; it is real, but it does not lower last year's bill, so I report it apart. Purchase price variance is the standard price minus the price paid, times the quantity. I agree the baseline with finance before the negotiation, and I say what the saving cost, for example a longer lead time."
Source: GAO-25-107398 with GSA's definition of cost avoidance (paying less, using less, or getting more for the same cost; main reviewer). Note: GSA counts "paying less" as avoidance too, so companies draw the line differently. Tell the reader to ask. The sign of the purchase price variance also differs by company.
Question: "Tell me about a saving. How did you measure it?"

### Purchasing: USEFUL
**16. Buying as a government subcontractor.** Readable postings: 1 (Leidos). But 15 more titles in Northern Virginia (GDIT 7, Booz Allen 8, seen on December 24, 2026) are subcontract, procurement or supply chain jobs (titles only, texts blocked). Two reports test FAR knowledge (BAE 2021, Lockheed 2017). Search summaries of openings at Akima, Peraton, GDIT and BAE name price analysis and the purchasing system review. The site has the quotation rule (pr-03, pm-vendors); it has no price or cost analysis, flow-down or purchasing system review. Place: buying, vendors, or industry, ind-fedbuy.
Say: "Price analysis looks at the whole price: competing quotes, earlier prices, price lists. Cost analysis looks inside: labor, material, overhead and profit. For every order I write down why the price is fair and reasonable. Some clauses of the prime contract must go into my subcontract; that is called flow-down. The government can review our whole purchasing system, and that review reads my files."
Sources (opened, eCFR December 22, 2026): FAR 15.404-1(b) and (c); DFARS 252.244-7001(c) (24 criteria, among them flow-down clauses and price analysis); FAR 44.302 (review considered above $25 million of sales) and DFARS 244.302 ($50 million for defense).
TRAP with a new number: certified cost or pricing data. 10 U.S.C. 3702, as changed by Public Law 119-60, section 1804(c), asks for it above $10 million for prime contracts entered into after June 30, 2026 (read at https://www.law.cornell.edu/uscode/text/10/3702 ). The FAR text still said $2.5 million on December 22, 2026 (15.403-4). For defense contracts the statute is the newer number; what civilian agencies apply was not checked.
**17. Build a should-cost.** 10 of 21, 2 of 5. One list. Named in one phrase of dcc-negotiate. Say: "I build the price from the bottom: material, labor, factory cost, freight and a fair profit. I take the metal price from a public index and ask the supplier to explain the difference. I use it to ask better questions, not to call the supplier a liar." Source for the idea (opened): FAR 15.407-4, a should-cost review does not assume that the supplier's past costs were efficient. Place: buying, vendors.
**18. A supplier delivers bad parts.** Supplier quality 3 of 21 and 2 of 12; bank SUP-U55 and U56; Amazon has a supplier quality engineer job in Herndon. Say: "First I protect the site: stop the bad lot and check what is already installed. Then I ask the supplier for the root cause, a fix and proof that it works, with dates. I check the next deliveries more closely until the fix holds, and I put it on the scorecard." The formal version is called 8D; ASQ's page answered 403, so the eight steps were not checked.
**19. Exchange rate risk (SUP-U4).** One report without a date, no posting. Two sentences in the negotiation part are enough: ask for a price in dollars, or share the risk by a clause, or let finance fix the rate with a forward contract (3 days to 1 year). Source: trade.gov (main reviewer).
**20. Reverse auction and spend analysis.** 9 and 4 of 21, Amazon only. One row each: a reverse auction fits a clear specification and several able suppliers; it does not fit a scarce item.

### Supply chain and planning
No content gap reaches MUST HAVE. First repair: the titles. Planning, 6 of 12 titles open nothing (Leidos Material Planning Manager; Amazon spares, regional planning and instock; QTS demand planning; CyrusOne planning), 2 open the software implementation plan by mistake. Add: material planning, production planner, demand planning, spares, instock, master scheduler, materials manager, supply chain risk, supplier quality.
USEFUL:
**21. Name the master schedule.** dcc-mrp says "build plan" and never "master production schedule" or MPS. One list asks MRP against MPS; MRP is in 2 of 12 postings (Leidos). Say: "The master schedule says what we will finish, how many and when. MRP takes it, the bill of materials and the stock, and works out which parts to order and when." Source (opened): Oracle JD Edwards: https://docs.oracle.com/en/applications/jd-edwards/supply-chain-manufacturing/9.2/eoarp/master-production-scheduling-and-material-requirements-planning.html . Place: dc, dc-supply.
**22. Old stock: sell now or wait (SUP-U5).** One report, 2019. Say: "I compare what I get today with what I expect later, minus the cost to keep it and the risk that it becomes worthless. In fast-changing hardware, waiting usually loses." Accounting rule: lower of cost and net realizable value (main reviewer). The last sentence is a judgment, not a source. Place: dc, dc-supply.
**23. Spare parts for many sites.** Amazon only: 3 postings (10602627, 10621627, 10621421). No report. Today only as a trap in dcc-supply and su-33. Say: "I sort parts by how badly we need them and how long they take to get. Critical and slow: one on each site. Slow but less critical: one shared stock for the region." Not checked at a source.

### SKIP, and why
- Bullwhip effect: no posting and no report.
- VMI, consignment, blanket orders: no posting names them; the site has the words.
- Kinaxis, Blue Yonder, o9, Anaplan, Costpoint, Coupa: names of tools; only Costpoint comes up (4 Leidos postings). "Which system did you use?" is covered by dcc-interview.
- Confined space, hot work and permits as a topic: 1 of 59. One line under lockout.
- High voltage, substation switching, refrigerant repair: work for licensed or certified specialists. One line on where your job ends.
- Water chemistry in depth: 10 of 59, but only 2 of 13 employers. The sentence in number 4 is enough.
- PLC and controls programming: 20 of 59, but a job of its own (controls technician). Protocol names stand in ginf-dcdata.
- Predictive maintenance (thermal camera, vibration): 12 of 59, 4 of 13, no report. One line in the maintenance part. Not checked at a source.
- Liquid cooling leaks: 4 of 59, 2 of 13. The site has the CDU. One line.
- S&OP in more depth: 1 of 12.
- Any copy of a hands-on or online test: not collected, and it should not be.

## I. Expected to be missing, but the site covers it well
- Technician: server parts, no power or no POST, minimum configuration, hot-swap, verify after repair (dct-hw, dct-diag); RAID and drive swap (dct-stor); ESD, media sanitization, custody, shift handover (dct-safe); fiber types, cleaning, light levels, T568A and B (dct-rack, dct-m04, network#cable, word cat6a); A and B feeds, 80% rule, tripped rack PDU breaker (dct-rack, dct-j02, pw-04); several tickets at once (support#u-queue, it-tickets, its-10); shifts and "Why a data center?" (dct-hire).
- Power and cooling basics: power path, utility failure, ATS and STS, N+1, 2N, Tiers (dcc-power); refrigeration cycle, CRAC against CRAH, heat exchanger, economizers, tower, CDU, PUE, containment, hot spots (dcc-cooling, cl-12 to cl-14); what lockout/tagout is (dct-safe, word loto); live work (pm-dcbuild).
- Cross-connect, LOA, meet-me room, remote hands (dcc-capacity, cp-07, dc-13); RMA (gi-sh-track, word rma); BACnet, Modbus, points (ginf-dcdata); sequence of operations and commissioning (pm-commissioning, pm-dcbuild); preventive maintenance and CMMS (psk-cmms).
- Buying: RFI, RFQ, RFP, bid leveling, TCO, landed cost, scorecards, OFCI, liquidated damages, 3-way match (dcc-proc, dcc-bids); negotiation, single and dual source (dcc-negotiate, pm-vendors); quotation is not an offer, FAR 13.004 (pr-03, pm-vendors), which is exactly what the BAE report asks; sub-tier suppliers (gi-tr-suppliers); contract types (pm-vendors, vend-02).
- Planning: MRP, shortages, time fence, planner measures (dcc-mrp); ABC, cycle counts, reorder point, safety stock, EOQ (dcc-supply); forecast error, S&OP (dcc-demand, su-27, su-28); available to promise (sol-products, pb-12); takt, OEE, Lean (dcc-ie).

## J. Exists, but the plan for the job does not show it
- Operations (once a plan exists): dc-power, dc-data (ginf-dcdata), dc-build (pm-commissioning), the CMMS part (psk-cmms), hw-safety with the words mop and loto, pm-techbasics (Ohm's law).
- dc-tech: dc-capacity (cross-connects, remote hands, CMMS), ship-data (RMA), dc-data. dc-power stands under "less important"; 7 of 22 postings (5 of 8 employers) name power or cooling, and the Aced guide puts the power chain into its top 12.
- procure: program-sense (is a supplier ready for mass production, SUP-U56); trade-risk is there, but its note speaks only of export rules, although the topic also holds sub-tier supplier risk (supply risk: 14 of 21 purchasing and 7 of 12 supply chain postings).
- logistics: trade-risk (sub-tier supplier risk) is missing.
- Titles that open the wrong plan: network deployment planner opens software implementation; "Master Scheduler" opens construction controls.

## K. Corrections to my earlier sections
- Section D, spares: with the strict word, only 3 Amazon postings name spares (10602627, 10621627 in planning, 10621421 in supply chain). The wider pattern had also counted "life cycle" and similar.
- Section D, "contractor oversight" (43 of 59) and "supplier quality" rest on broad patterns. Do not quote them as exact.
- Earlier I wrote that lockout, cable testers and network boot have no match on the site. That was too strong: what lockout/tagout is, is explained; a cable tester is named once (network#cable); PXE is named on one company card. The ranking above uses the corrected finding.

## L. Could not be read
- Glassdoor and Taro (refuse scripts): search summaries only. Reddit, Indeed and YouTube: no report found through the search; not opened.
- Text of 16 postings at GDIT, Booz Allen and Northrop: their job boards answered with a bot check (429). I did not work around it. Titles only, not counted.
- No fitting public posting found or readable: Meta, CoreSite, JLL, CBRE, T5, Salute, Milestone, Astreya, BAE, Lockheed, SAIC, M.C. Dean, DPR, Holder, HITT, Schneider, Vertiv.
- Refused or broken pages: Schneider Electric FAQ and blog, Cisco port guide, Red Hat PXE guide, ASQ 8D page, PNNL maintenance guide.

## M. Not checked
- Expansion valve types and superheat; PXE and VLAN steps (C, D); 8D steps; spares for many sites; predictive maintenance; NFPA 70E, NFPA 72 and ISA-18.2 wording; what civilian agencies apply for certified cost data after June 30, 2026.
- The model answers are mine. Facts in them that have a source are marked; the rest is common practice and says so.
- Whether two Glassdoor reports come from the same person cannot be seen.
- Mock interviews on video, and jobs outside the listed employers, were not looked at.

## N. Counts
- Postings read: 126 (technician 22, operations 59, supply chain 12, purchasing 21, planning 12), 103 of them in Virginia or remote with Virginia allowed. Published or still open on December 24, 2026. 6 Amazon postings are older than six months but were still open. One twin posting (Leidos R-00189333) was left out.
- Reports: operations 13 single reports and 5 question lists; technician 10 single reports; purchasing 3 single reports and 2 lists; government buying 2; planning 4 lists. All as search summaries. Plus the rows in the site's own bank. Opened: 1 guide based on candidate reports (Aced), 2 trade guides (DCGeeks), 1 employer course (Amazon, 15 modules).
- Web searches: 29.
- Sources opened for the explanations: 24 (eCFR 14 sections, 10 U.S.C. 3702, DOE handbook volumes 3 and 4, EPA, DOE FEMP, Vertiv, Schneider catalog, Trane, Oracle, Facilitiesnet). The rest comes from the main reviewer's checks and is marked.
- Site searches: about 90 terms, each with other names; the must-have terms were searched again in the live files on December 24, 2026.

## O. All postings read

**Technician (22)**

- Amazon: DCO Tech, Compute Services, Sterling, VA, 2026-05-11, https://www.amazon.jobs/en/jobs/10416089
- Amazon: Data Center Operations Technician IV, Herndon, VA, 2026-12-16, https://www.amazon.jobs/en/jobs/10631372
- Amazon: Data Center Technician, Louisa, VA, 2026-12-18, https://www.amazon.jobs/en/jobs/10633558
- Amazon: Data Center Technician, Sterling, VA, 2026-05-26, https://www.amazon.jobs/en/jobs/10430657
- Amazon: Data Center Technician, ADC InfraOps DCO, Culpeper, VA, 2026-10-19, https://www.amazon.jobs/en/jobs/10583227
- Amazon: Data Center Technician, ADC InfraOps DCO, Stevensburg, VA, 2026-11-17, https://www.amazon.jobs/en/jobs/10607396
- Amazon: Data Center Technician, DCC Communities, Herndon, VA, 2026-05-29, https://www.amazon.jobs/en/jobs/10434809
- Amazon: Data Center Technician, DCC Communities, Manassas, VA, 2026-06-04, https://www.amazon.jobs/en/jobs/10440038
- Amazon: Data Center Technician, DCC Communities, Sterling, VA, 2026-08-03, https://www.amazon.jobs/en/jobs/10490636
- Amazon: Data Center Technician, Southeast Region, Military & Veterans Encouraged, Sterling, VA, 2026-07-24, https://www.amazon.jobs/en/jobs/10476306
- Amazon: InfraDelivery Technician, Louisa, VA, 2026-12-09, https://www.amazon.jobs/en/jobs/10624361
- Amazon: Installation Technician, Aldie, VA, 2026-12-17, https://www.amazon.jobs/en/jobs/10631901
- CoreWeave: Data Center Technician - Clarksville, VA, Clarksville, VA, 2026-12-04, https://coreweave.com/careers/job?4733885006&board=coreweave&gh_jid=4733885006
- CoreWeave: Data Center Technician - Richmond, VA, Richmond, VA, 2026-12-07, https://coreweave.com/careers/job?4734457006&board=coreweave&gh_jid=4734457006
- CyrusOne: Service Delivery Tech II, Sterling, VA, 2026-12-07, https://cyrusone.wd1.myworkdayjobs.com/CyrusOneCareerPortal/job/Sterling-VA/Service-Delivery-Tech-II_R0008499-1
- CyrusOne: Service Delivery Technician I, Sterling, VA, 2026-11-04, https://cyrusone.wd1.myworkdayjobs.com/CyrusOneCareerPortal/job/Sterling-VA/Service-Delivery-Technician-I_R0008358
- Digital Realty: Remote Hands Data Center Technician III, Miami, FL, United States, 2026-12-02, https://hdep.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_2003/job/9192
- Equinix: Data Center Customer Operations Technician, Miami, 2026-12-17, https://equinix.wd1.myworkdayjobs.com/External/job/Miami/Data-Center-Customer-Operations-Technician_JR-165232
- Google: data-center-technician-ii, Virginia (see link), open 2026-12-24, https://www.google.com/about/careers/applications/jobs/results/125645172242293446-data-center-technician-ii
- Google: data-center-technician-iii, Virginia (see link), open 2026-12-24, https://www.google.com/about/careers/applications/jobs/results/82483619955647174-data-center-technician-iii
- Microsoft: Senior Data Center Technician, Richmond, 2026-12-15, https://apply.careers.microsoft.com/careers/job/1970393557138417
- NTT: Data Center Infrastructure Technician, Ashburn, Virgina, 2026-12-18, https://nttglobaldatacenters.wd501.myworkdayjobs.com/External/job/Ashburn-Virgina/Data-Center-Infrastructure-Technician_JR102510

**Operations (59)**

- Aligned: Critical Facilities Maintenance Technician, IAD-02 (Ashburn or Sterling), 2026-10-16, https://aligneddc.wd12.myworkdayjobs.com/aligneddc/job/IAD-02/Critical-Facilities-Maintenance-Technician_JR101301-2
- Aligned: Critical Facilities Technician, IAD-01 (Ashburn or Sterling), 2026-10-12, https://aligneddc.wd12.myworkdayjobs.com/aligneddc/job/IAD-01/Critical-Facilities-Technician_JR101285-1
- Aligned: Facilities Technician, IAD-03 (Ashburn or Sterling), 2026-08-14, https://aligneddc.wd12.myworkdayjobs.com/aligneddc/job/IAD-03/Facilities-Technician_JR101089
- Aligned: Lead Critical Facilities Technician, IAD-01 (Ashburn or Sterling), 2026-12-07, https://aligneddc.wd12.myworkdayjobs.com/aligneddc/job/IAD-01/Lead-Critical-Facilities-Technician_JR101504
- Amazon: Data Center Chief Engineer, Mineral, VA, 2026-12-16, https://www.amazon.jobs/en/jobs/10628093
- Amazon: Data Center Engineering Operations Technician, Chantilly, VA, 2026-12-19, https://www.amazon.jobs/en/jobs/10633952
- Amazon: Data Center Engineering Operations Technician, Manassas, VA, 2026-11-05, https://www.amazon.jobs/en/jobs/10597665
- Amazon: Data Center Engineering Operations Technician, Sterling, VA, 2026-11-04, https://www.amazon.jobs/en/jobs/10596506
- Amazon: Data Center Engineering Operations Technician, DCC Communities, Amazon Web Services, Manassas, VA, 2026-09-21, https://www.amazon.jobs/en/jobs/10554762
- Amazon: Data Center Facilities Manager, Stafford, VA, 2026-12-08, https://www.amazon.jobs/en/jobs/10623134
- Amazon: Data Center Facility Manager, Sterling, VA, 2026-12-01, https://www.amazon.jobs/en/jobs/10618133
- Amazon: Data Center Generator Service Technician, Manassas, VA, 2026-12-03, https://www.amazon.jobs/en/jobs/10620094
- Amazon: Engineering Operations Technician, Chantilly, VA, 2026-12-14, https://www.amazon.jobs/en/jobs/10627213
- Amazon: Engineering Operations Technician, Sterling, VA, 2026-12-08, https://www.amazon.jobs/en/jobs/10623482
- Amazon: Facility Manager, Sterling, VA, 2026-12-04, https://www.amazon.jobs/en/jobs/10621497
- Amazon: Generator Service Technician, Generator Services Team, Manassas, VA, 2026-12-13, https://www.amazon.jobs/en/jobs/10627548
- CyrusOne: Critical Environments Operator I, Sterling, VA, 2026-10-16, https://cyrusone.wd1.myworkdayjobs.com/CyrusOneCareerPortal/job/Sterling-VA/Critical-Environments-Operator-I_R0008276
- CyrusOne: Critical Environments Operator II, Sterling, VA, 2026-11-17, https://cyrusone.wd1.myworkdayjobs.com/CyrusOneCareerPortal/job/Sterling-VA/Critical-Environments-Operator-II_R0008436
- CyrusOne: Critical Environments Operator II, Sterling, VA, 2026-12-08, https://cyrusone.wd1.myworkdayjobs.com/CyrusOneCareerPortal/job/Sterling-VA/Critical-Environments-Operator-II_R0008501
- CyrusOne: Critical Environments Operator III, Ashburn, VA, 2026-08-26, https://cyrusone.wd1.myworkdayjobs.com/CyrusOneCareerPortal/job/Ashburn-VA/Critical-Environments-Operator-III_R0007951
- CyrusOne: Critical Environments Operator III, Sterling, VA, 2026-11-19, https://cyrusone.wd1.myworkdayjobs.com/CyrusOneCareerPortal/job/Sterling-VA/Critical-Environments-Operator-III_R0008449
- CyrusOne: Operations System Controls Technician, Sterling, VA, 2026-12-17, https://cyrusone.wd1.myworkdayjobs.com/CyrusOneCareerPortal/job/Sterling-VA/Operations-System-Controls-Technician_R0008523
- CyrusOne: Senior Facility Manager, Sterling, VA, 2026-10-08, https://cyrusone.wd1.myworkdayjobs.com/CyrusOneCareerPortal/job/Sterling-VA/Senior-Facility-Manager_R0008198
- Digital Realty: Lead Engineer, Sterling, VA, United States, 2026-11-16, https://hdep.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_2003/job/9102
- Digital Realty: Manager Engineering Operations, Sterling, VA, United States, 2026-11-16, https://hdep.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_2003/job/9127
- Digital Realty: Site Engineer I, Manassas, VA, United States, 2026-11-20, https://hdep.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_2003/job/9168
- Digital Realty: Site Engineer II, Ashburn, VA, United States, 2026-11-18, https://hdep.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_2003/job/9112
- Digital Realty: Site Engineer III, VA, United States, 2026-12-18, https://hdep.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_2003/job/9259
- Equinix: Data Center Critical Facilities IV, Ashburn, 2026-12-18, https://equinix.wd1.myworkdayjobs.com/External/job/Ashburn/Data-Center-Critical-Facilities-IV_JR-165369
- Equinix: Data Center Critical Facilities V, Ashburn, 2026-12-17, https://equinix.wd1.myworkdayjobs.com/External/job/Ashburn/Data-Center-Critical-Facilities-V_JR-164808-1
- Equinix: SkillBridge, Data Center Critical Facilities Engineer - Trainee, Ashburn, 2026-10-02, https://equinix.wd1.myworkdayjobs.com/External/job/Ashburn/SkillBridge--Data-Center-Critical-Facilities-Engineer---Trainee_JR-811164
- Google: data-center-facilities-technician, Virginia (see link), open 2026-12-24, https://www.google.com/about/careers/applications/jobs/results/77812276085564102-data-center-facilities-technician
- Google: data-center-facilities-technician-ii-controls, Virginia (see link), open 2026-12-24, https://www.google.com/about/careers/applications/jobs/results/106026564793049798-data-center-facilities-technician-ii-controls
- Google: data-center-facilities-technician-ii-controls, Virginia (see link), open 2026-12-24, https://www.google.com/about/careers/applications/jobs/results/137551762184643270-data-center-facilities-technician-ii-controls
- Google: data-center-facilities-technician-ii-controls, Virginia (see link), open 2026-12-24, https://www.google.com/about/careers/applications/jobs/results/74784375681491654-data-center-facilities-technician-ii-controls
- Google: data-center-facilities-technician-ii-controls, Virginia (see link), open 2026-12-24, https://www.google.com/about/careers/applications/jobs/results/81643794935489222-data-center-facilities-technician-ii-controls
- Google: data-center-facilities-technician-ii-electrical, Virginia (see link), open 2026-12-24, https://www.google.com/about/careers/applications/jobs/results/134192204405973702-data-center-facilities-technician-ii-electrical
- Iron Mountain: Critical Facilities Technician SkillBridge Intern, US / VA / Manassas / 11680 Hayden Road, 2026-11-30, https://ironmountain.wd5.myworkdayjobs.com/iron-mountain-jobs/job/US--VA--Manassas--11680-Hayden-Road/Critical-Facilities-Technician-SkillBridge-Intern_J0110551
- Iron Mountain: Critical Facilities Technician, SkillBridge Intern, US / AZ / Phoenix / 615 North 48th St, 2026-11-30, https://ironmountain.wd5.myworkdayjobs.com/iron-mountain-jobs/job/US--AZ--Phoenix--615-North-48th-St/Critical-Facilities-Technician--SkillBridge-Intern_J0110560
- Iron Mountain: Senior Critical Facility Technician(6am-4pm)(Wed-Sat), US / FL / Miami / 2925 Northwest 120th Terrace, 2026-09-29, https://ironmountain.wd5.myworkdayjobs.com/iron-mountain-jobs/job/US--FL--Miami--2925-Northwest-120th-Terrace/Senior-Critical-Facility-Technician-6am-4pm--Wed-Sat-_J0104990
- Microsoft: Critical Environment Controls Engineer - CTJ - Poly, Fauquier County, 2026-12-01, https://apply.careers.microsoft.com/careers/job/1970393557079465
- Microsoft: Critical Environment Technician, Boydton, 2026-12-15, https://apply.careers.microsoft.com/careers/job/1970393557136574
- NTT: 5256 - Supervisor, Critical Facilities Operations, Ashburn, Virgina, 2026-08-31, https://nttglobaldatacenters.wd501.myworkdayjobs.com/External/job/Ashburn-Virgina/XMLNAME-5256---Supervisor--Critical-Facilities-Operations_JR100965
- NTT: Data Center Technician L1, Ashburn, Virgina, 2026-11-30, https://nttglobaldatacenters.wd501.myworkdayjobs.com/External/job/Ashburn-Virgina/Data-Center-Technician-L1_JR102405
- NTT: Data Center Technician L2, Ashburn, Virgina, 2026-10-23, https://nttglobaldatacenters.wd501.myworkdayjobs.com/External/job/Ashburn-Virgina/Data-Center-Technician-L2_JR102258
- NTT: DoW SkillBridge Data Center Technician Apprentice, Ashburn, Virgina, 2026-07-16, https://nttglobaldatacenters.wd501.myworkdayjobs.com/External/job/Ashburn-Virgina/DoW-SkillBridge-Data-Center-Technician-Apprentice_JR101540
- Oracle: Facilities Operations Technician II - Electrical (OP2), Abilene, TX, United States, 2026-12-18, https://eeho.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_45001/job/354829
- Oracle: Facilities Operations Technician II - Mechanical (OP2), Abilene, TX, United States, 2026-12-18, https://eeho.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_45001/job/354814
- Oracle: Senior Data Center Operator (liquid cooling), Red Oak, TX, United States, 2026-12-21, https://eeho.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_45001/job/354960
- QTS: Critical Operations Technician I, Ashburn, VA, 2026-08-26, https://qtsdatacenters.wd5.myworkdayjobs.com/QTS/job/Ashburn-VA/Critical-Operations-Technician-I_R2026-1739-2
- QTS: Critical Operations Technician I, Ashburn, VA, 2026-09-09, https://qtsdatacenters.wd5.myworkdayjobs.com/QTS/job/Ashburn-VA/Critical-Operations-Technician-I_R2026-2048
- QTS: Data Center Critical Operations Technicians - TX, GA, OH, IA, VA, US TX Turkey 1 DC1, 2026-12-10, https://qtsdatacenters.wd5.myworkdayjobs.com/QTS/job/US-TX-Turkey-1-DC1/Data-Center-Critical-Operations-Technicians---TX--GA--OH--IA--VA_R2026-2705-1
- QTS: Supervisor, Critical Operations, US VA Ashburn 2 DC2, 2026-12-10, https://qtsdatacenters.wd5.myworkdayjobs.com/QTS/job/US-VA-Ashburn-2-DC2/Supervisor--Critical-Operations_R2026-2651-1
- STACK: Critical Operations Technician (Night Shift), Leesburg, VA, 2026-12-10, https://stackinfra.wd108.myworkdayjobs.com/STACK_AMER/job/Leesburg-VA/Critical-Operations-Technician--Night-Shift-_JR00580
- STACK: Critical Operations Technician - Day Shift, Manassas, VA, 2026-12-16, https://stackinfra.wd108.myworkdayjobs.com/STACK_AMER/job/Manassas-VA/Critical-Operations-Technician---Day-Shift_JR00582
- STACK: Critical Operations Technician - Day Shift, NVA11A, 2026-12-03, https://stackinfra.wd108.myworkdayjobs.com/STACK_AMER/job/NVA11A/Critical-Operations-Technician---Day-Shift_JR00534
- STACK: Critical Operations Technician I, Leesburg, VA, 2026-12-16, https://stackinfra.wd108.myworkdayjobs.com/STACK_AMER/job/Leesburg-VA/Critical-Operations-Technician-I_JR00604
- Vantage: Chiller Technician, NA, San Antonio, Texas, 2026-12-17, https://vantagedc.wd1.myworkdayjobs.com/Vantage/job/San-Antonio-Texas/Chiller-Technician--NA_R25595
- Vantage: Critical Facilities Engineer, NA, Sterling, Virginia, 2026-12-10, https://vantagedc.wd1.myworkdayjobs.com/Vantage/job/Sterling-Virginia/Critical-Facilities-Engineer--NA_R25469

**Supply chain (12)**

- Amazon: Senior Supplier Quality Engineer, (Infrastructure Reliability & Quality Engineer), Herndon, VA, 2026-12-16, https://www.amazon.jobs/en/jobs/10631433
- Amazon: Sr Supply Chain Risk Manager, AWS Public Sector Supply Chain, Arlington, VA, 2026-05-08, https://www.amazon.jobs/en/jobs/10415307
- Amazon: Supply Chain Manager II - AMZ26816.1, Arlington, VA, 2026-12-15, https://www.amazon.jobs/en/jobs/10630340
- Amazon: Supply Chain Manager II, NDPE, Arlington, VA, 2026-12-22, https://www.amazon.jobs/en/jobs/10635977
- Amazon: Supply Chain Manager, Data Center Sourcing and Procurement, Herndon, VA, 2026-12-17, https://www.amazon.jobs/en/jobs/10624441
- Amazon: Supply Chain Manager, InfraOps Planning & Sourcing, Herndon, VA, 2026-12-11, https://www.amazon.jobs/en/jobs/10621421
- Equinix: Data Center Logistics III, Ashburn, 2026-12-16, https://equinix.wd1.myworkdayjobs.com/External/job/Ashburn/Data-Center-Logistics-III_JR-165263-1
- Leidos: Global Supply Chain Manager, Remote, US, 2026-12-09, https://leidos.wd5.myworkdayjobs.com/External/job/Remote-US/Global-Supply-Chain-Manager_R-00196132
- Micron: Intern - Supply Management Analyst, Manassas, Virginia, United States of America, 2026-11-02, https://micron.eightfold.ai/careers/job/45279959
- Micron: Materials Specialist, Manassas, Virginia, United States of America, 2026-12-21, https://micron.eightfold.ai/careers/job/46285702
- Microsoft: Logistics Technician, Richmond, 2026-12-10, https://apply.careers.microsoft.com/careers/job/1970393557106228
- NTT: Global Supply Chain Category Manager, Remote, USA, 2026-12-02, https://nttglobaldatacenters.wd501.myworkdayjobs.com/External/job/Remote-USA/Global-Supply-Chain-Category-Manager_JR102079

**Purchasing (21)**

- Aligned: Associate Procurement Manager, DFW01_02, 2026-09-30, https://aligneddc.wd12.myworkdayjobs.com/aligneddc/job/DFW01_02/Associate-Procurement-Manager_JR101129
- Aligned: Project Manager, Procurement, DFW01_02, 2026-10-23, https://aligneddc.wd12.myworkdayjobs.com/aligneddc/job/DFW01_02/Project-Manager--Procurement_JR101184
- Amazon: Contracts Manager, Global Corporate Procurement, Arlington, VA, 2026-10-23, https://www.amazon.jobs/en/jobs/10588028
- Amazon: Data Center Category Manager, Data Center Sourcing & Procurement, Arlington, VA, 2026-06-08, https://www.amazon.jobs/en/jobs/10442009
- Amazon: Manager, Data Center Sourcing and Procurement, Data Center Sourcing and Procurement, Herndon, VA, 2026-12-17, https://www.amazon.jobs/en/jobs/10624430
- Amazon: Procurement Category Manager, InfraOps Planning and Sourcing, Herndon, VA, 2026-10-16, https://www.amazon.jobs/en/jobs/10581637
- Amazon: Procurement Manager, Data Centers, Data Center Sourcing & Procurement, Herndon, VA, 2026-10-16, https://www.amazon.jobs/en/jobs/10581698
- Amazon: Senior Category Manager, Arlington, VA, 2026-12-18, https://www.amazon.jobs/en/jobs/10633451
- Amazon: Senior Category Manager , Data Center Sourcing and Procurement, Arlington, VA, 2026-11-06, https://www.amazon.jobs/en/jobs/10598627
- Amazon: Senior Data Center Construction Procurement Manager, Data Center Sourcing & Procurement, Herndon, VA, 2026-10-22, https://www.amazon.jobs/en/jobs/10586918
- Amazon: Senior Global Procurement Manager, Infrastructure Planning and Sourcing, Herndon, VA, 2026-08-31, https://www.amazon.jobs/en/jobs/10522114
- Amazon: Sr Procurement Manager - Data Center Modularization, Data Center Sourcing and Procurement, Herndon, VA, 2026-09-01, https://www.amazon.jobs/en/jobs/10524242
- Amazon: Sr Procurement Manager - Data Center Modularization, Data Center Sourcing and Procurement, Herndon, VA, 2026-09-29, https://www.amazon.jobs/en/jobs/10563992
- Amazon: Sr. Category Manager, Global Procurement Operations (GPO), Global Procurement Operations (GPO), Arlington, VA, 2026-08-12, https://www.amazon.jobs/en/jobs/10500097
- Amazon: Strategic Sourcing Manager , Global Corporate Procurement, Arlington, VA, 2026-10-20, https://www.amazon.jobs/en/jobs/10584429
- Amazon: Strategic Sourcing Manager - Professional Services, Global Corporate Procurement, Arlington, VA, 2026-11-03, https://www.amazon.jobs/en/jobs/10595545
- Amazon: Strategic Sourcing Manager - Telecom, Global Corporate Procurement (GCP), Arlington, VA, 2026-12-03, https://www.amazon.jobs/en/jobs/10620035
- Leidos: Senior Subcontracts Specialist, 6314 Remote/Teleworker US, 2026-12-09, https://leidos.wd5.myworkdayjobs.com/External/job/6314-RemoteTeleworker-US/Senior-Subcontracts-Specialist_R-00198907
- Microsoft: Contract Administrator, Boydton, 2026-12-10, https://apply.careers.microsoft.com/careers/job/1970393557115419
- Microsoft: Site Procurement Manager, United States, Multiple Locations, Multiple Locations, United States, , 2026-11-12, https://apply.careers.microsoft.com/careers/job/1970393557070157
- Rosendin: Procurement Team Lead, Office VA Sterling, 2026-12-18, https://rosendin.wd1.myworkdayjobs.com/Careers/job/Office-VA-Sterling/Procurement-Team-Lead_JR107533

**Planning (12)**

- Amazon: Hardware Commodity Specialist, IPS Regional Planning (Americas), Herndon, VA, 2026-12-05, https://www.amazon.jobs/en/jobs/10621627
- Amazon: Instock Manager III - AMZ10587235, Arlington, VA, 2026-12-16, https://www.amazon.jobs/en/jobs/10631093
- Amazon: NW Deployment Planner I, GND - Planning, Implementation, Coordination (PIC) Team, Herndon, VA, 2026-10-27, https://www.amazon.jobs/en/jobs/10590641
- Amazon: NW Deployment Planner II, GND - Planning, Implementation, Coordination (PIC) Team, Herndon, VA, 2026-11-03, https://www.amazon.jobs/en/jobs/10595539
- Amazon: Strategic Planning Mgr Spares, IPS, Herndon, VA, 2026-11-11, https://www.amazon.jobs/en/jobs/10602627
- Amazon: Tech Infra Program Manager, Capacity Delivery Planning, Capacity Delivery Planning, Herndon, VA, 2026-07-08, https://www.amazon.jobs/en/jobs/10468753
- Amazon: Technical Program Manager, Capacity Delivery Planning, ML Capacity Delivery Planning, Herndon, VA, 2026-12-10, https://www.amazon.jobs/en/jobs/10625188
- CyrusOne: Manager, Data Center Planning, Sterling, VA, 2026-12-10, https://cyrusone.wd1.myworkdayjobs.com/CyrusOneCareerPortal/job/Sterling-VA/Manager--Data-Center-Planning_R0008520
- Leidos: Material Planner, Springfield, VA, 2026-12-07, https://leidos.wd5.myworkdayjobs.com/External/job/Springfield-VA/Material-Planner_R-00189335
- Leidos: Material Planning Manager, Reston, VA, 2026-12-16, https://leidos.wd5.myworkdayjobs.com/External/job/Reston-VA/Material-Planning-Manager_R-00199389
- Oracle: Principal Program Manager, Demand Planning, Nashville, TN, United States, 2026-12-18, https://eeho.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_45001/job/354887
- QTS: Senior Manager, Portfolio Demand Planning, US VA Ashburn 1 DC1, 2026-12-03, https://qtsdatacenters.wd5.myworkdayjobs.com/QTS/job/US-VA-Ashburn-1-DC1/Senior-Manager--Portfolio-Demand-Planning_R2026-2645

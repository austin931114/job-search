# Data center operations: a new plan, and a new order for the technician plan (2026-12-24)

`research/66-check-datacenter-supply.md` found two big gaps. Data center operations (power, cooling and fire systems) had no plan. And the technician plan started with the wrong questions. This note says what was done about points R1, R2 and G1 to G7 of that report, what candidates report, and what is still open. Breakers (G7), alarms (G5) and the job titles (R2) came later the same day.

## What is new on the site

- **A new job, "Data center operations (power and cooling)"** (`dc-ops` in `site/data/paths.js`). It opens for titles such as Critical Facilities Technician, Engineering Operations Technician, Critical Environment Technician, Facility Manager and Chief Engineer. "Data Center Technician" still opens the technician plan first. The new job comes second there, because some employers use that title for power and cooling.
- **Four new questions** in `site/data/guide/dc-ops.js`: the refrigeration cycle and the chilled water plant (`dco-chill`), the UPS and bypass (`dco-ups`), the generator (`dco-gen`), and fire systems (`dco-fire`). What `dcc-cooling` said about the refrigeration cycle moved there.
- **Two more questions** in the same file: what the settings of a circuit breaker mean, which types there are and what to do after a trip (`dco-breaker`), and what to do when an alarm comes in (`dco-alarm`). Both are in the topic `dc-plant`. The breaker question has two reports and stands at place 21 of the technical round. No report names an alarm, so that question stands at place 36, although 64 of 77 postings in Virginia name alarms. The order comes only from reports.
- **One new question for technicians** in `dc-tech.js`: a fiber link that is down (`dct-fiber`). The other answers there have more about hardware, RAID and the Linux commands that show a fault.
- **A new topic, "UPS, generators, chilled water and maintenance"** (`dc-plant`). In the older topic Power and cooling, the new questions moved up in the plans of jobs that are hardly ever asked about them, such as project controls.
- **18 words, 17 quiz questions** (`pw-17` to `pw-25`, `cl-16` to `cl-18`, `sf-15` to `sf-17`, `dc-19`, `dc-20`) and the lines of the cheat sheet.
- **The technician plan has a new order.** The interview reports were entered in `research_notes/Asked questions by job/data-center.json`, and the plan follows them:

| Question | Place before, of 220 | Place now |
|---|---|---|
| A server is down or will not start (`dct-diag`) | 11 | 1 |
| A fiber link is down (`dct-fiber`) | not there | 2 |
| Parts of a server (`dct-hw`) | 44 | 3 |
| Linux commands that show a fault (`dct-cli`) | 134 | 4 |
| TCP and UDP (`network#tcpudp`) | 216 | 9 |
| The folders of Linux (`linux#layout`) | not there | 10 |
| DNS (`network#dns`) | 196 | 13 |
| DHCP (`network#dhcp`) | 39 | 16 |
| RAID and drives (`dct-stor`) | 33 | 17 |

These places are from the first version. Later the same day 33 more reports on technicians came in (`dc-buying-program.json`), and the order moved again.

The plans of the other jobs are the same as before, at least for the first 28 questions of 220. One plan is different: the technical round of the data center capacity analyst has the refrigeration cycle at place 9, because one report belongs to both jobs.

## What candidates report

A report is one page and one year. A page that collects several reviews counts once for each year. One report can name several questions.

**Technicians: 39 reports, 37 of them on the technical round**

| Question | Reports |
|---|---|
| A server is down or will not start | 13 |
| Fiber: a link that is down, types, cleaning | 11 |
| Parts of a server | 9 |
| Linux commands that show a fault | 9 |
| RAID and drives | 5 |
| TCP and UDP; the folders of Linux; the way of the power to a rack | 3 each |
| DNS; DHCP; network layers; safety | 2 each |

**Operations: 32 reports, 30 of them on the technical round**

| Question | Reports |
|---|---|
| The refrigeration cycle and the chilled water plant | 16 |
| How a UPS works, and bypass | 9 |
| The way of the power from the utility to a server | 8 |
| The generator | 6 |
| Safety: lockout, live work, stopping work | 4 |
| Breaker settings; delta and wye | 2 |
| Fire systems | 1 |

- **Where they come from:** 121 rows from 63 reports are new, in `data-center.json`. The rest was already in `program-supply.json` and `rq-aws-support.json`. Two reports count for both jobs, so there are 69 different ones.
- **How they were read:** Glassdoor and Taro refuse scripts, so these reports were read only as summaries of a web search. The words in the file are ours, not those of the candidates.
- **How old they are:** 21 of the 39 technician reports show a year (2013 to 2026, 11 of them since 2024), and 21 of the 32 operations reports (2020 to 2026, 10 of them since 2024).
- **Which employers, technicians:** Amazon 10, Google 6, Microsoft 6, Digital Realty 4, Equinix 3, Meta 3, Oracle 2, CyrusOne 1. Four pages collect several employers.
- **Which employers, operations:** Amazon 8, Meta 5, QTS 3, Microsoft 2, T5 2, Keppel 2, and one each for Google, Oracle, Digital Realty, Equinix and CoreSite. Five pages collect several employers.
- **Left out:** reports without a job title, a report from a steam boiler job, and guides that give no report (Exponent, Teal and others).
- **Fire systems are a special case.** Only one report names them ([Oracle, August 2021](https://www.glassdoor.ca/Interview/Oracle-Data-Center-Engineer-Interview-Questions-EI_IE1737.0,6_KO7,27.htm)). The question is on the site because 65 of 77 open operations postings in Virginia name fire systems.

## A test with reports that the plan was not built from

`research/72-plan-review-datacenter-program.md` lists 33 technician reports from 2024 to 2026, each question with the place on the site that answers it. 27 of them stand on pages that are not in our data. They have 102 questions. The table shows how much of them the technician plan covers, before and now. A partial answer counts half.

| After the first ... questions of the plan | 10 | 20 | 30 | 40 | 60 |
|---|---|---|---|---|---|
| All 102 questions, before | 18% | 27% | 28% | 39% | 59% |
| All 102 questions, now | 25% | 37% | 44% | 52% | 56% |
| The 73 technical ones, before | 10% | 10% | 10% | 25% | 52% |
| The 73 technical ones, now | 28% | 36% | 40% | 45% | 49% |

- **With little time the new order is clearly better.** After 60 questions the two are about the same.
- **One side effect:** the site calls a plan enough sooner when 50 reports or more stand behind it (`PROOF` in `site/ask.js`; about 20 general reports on questions about you count for every job). The technician now has 59. So with one day left, 8 sets are "enough" and not 12. The other sets are still there as extra ones. In the operations plan 5 sets are enough, and the maintenance system and the building systems come after them, although most postings name them. Change 5 of report 72 is about this rule.
- **The 33 reports of report 72 are in our data since then,** in `dc-buying-program.json`. So they can't test the plan a second time. The numbers in this section are from before.

## Which job a title opens

Employers use many titles for the same work. Before, 7 of 22 technician titles and most titles for planning opened no plan or the wrong one. Now each title below opens the job beside it, in the job field and with "Paste the job posting". `tests/lib/titles.js` has the list that both tests use.

| Title in the posting | Opens | Why |
|---|---|---|
| Installation Technician, InfraDelivery Technician, DCO Tech (Amazon); Service Delivery Technician (CyrusOne); Data Center Infrastructure Technician (NTT); Data Center Customer Operations Technician (Equinix) | Data center technician | Racks, cables, servers and work for customers |
| Manager, Data Center Planning (CyrusOne); Site Engineer; Facilities Operations Technician; Building Engineer; Stationary Engineer | Data center operations | Power, cooling and their maintenance. "Site Reliability Engineer" still opens DevOps |
| Material Planning Manager, Materials Manager, Spares Planner, Instock Manager, Commodity Specialist, Supply Management Analyst, Production Planner, Production Scheduler, Master Scheduler | Logistics and supply planning | They plan parts and stock. "Integrated Master Scheduler" and "Project Scheduler" still open project controls |
| Senior Manager, Portfolio Demand Planning (QTS) | Data center capacity | It plans the demand for space and power |
| Supply Chain Risk Manager (Amazon), Commodity Manager | Supply chain and procurement | Suppliers and buying |
| Supplier Quality Engineer (Amazon) | Industrial engineering | Audits, causes of faults, and FMEA |
| NW Deployment Planner, Network Implementation (Amazon) | Project management | It plans projects. The word "Implementation" sent it to software implementation |

- **How it was tested:** the postings behind the titles with an employer were read. In the scan history of the job search, no title lost its plan. 56 titles that opened nothing now open supply planning, 53 data center operations, 34 industrial engineering, 18 buying and 5 the technician plan. 12 titles for production planning moved there from project controls.
- **Not in point R2, but the same mistake:** Building Engineer, Stationary Engineer, Facilities Operations Technician, Production Scheduler and Commodity Manager.
- **One limit:** a title in the plural, such as "Data Center Critical Operations Technicians", is not read as a title in a posting. The job field knows it.
- **Supplier quality has a thin plan.** Candidates report the 8D method ([MiTAC](https://www.glassdoor.ca/Interview/MiTAC-Interview-E7234-RVW94902643.htm)) and PPAP, APQP and SPC (Lear). Both were read only as summaries of a web search. The site explains FMEA and control charts (SPC), but not 8D, PPAP or APQP.

## How the interviews run

All of this comes from search summaries of single reports, so it can be different today.

- **Meta:** [October 2023](https://www.glassdoor.co.in/Interview/Meta-Interview-E40772-RVW5411218.htm), a recruiter call, a first interview, and then four rounds of an hour: behavioral, social, mechanical, electrical.
- **Microsoft:** one report from a critical environment technician names three talks of an hour.
- **QTS:** [a call with HR, a technical phone call, and a visit on site](https://www.glassdoor.com/Interview/QTS-Interview-E293688-RVW13851081.htm).
- **CyrusOne:** [March 2026](https://www.glassdoor.co.in/Interview/CyrusOne-Interview-E29258-RVW104354089.htm), a phone screen with HR, then a panel of three.
- **Keppel:** [December 2022](https://www.glassdoor.com.hk/Interview/Keppel-Data-Centres-Interview-E1341582-RVW79123871.htm), 10 to 12 interviewers.
- **Not used on the site, because it is not certain:**
  - Amazon, three talks of 45 minutes, one technical and two with scenarios. A second search did not find that report again.
  - Microsoft in Toronto, February 2026, with an electrician and two facility managers as interviewers. The summary does not say for certain which of the two jobs it was.

## Sources of the new answers

Each page was opened, unless the line says otherwise.

- **Cooling:** [EPA, chilled water systems](https://www.epa.gov/system/files/documents/2023-05/ws-commercial-watersense-at-work_Section_6.4_Chilled_Water_Systems.pdf); [Penn State, how air conditioners work](https://courses.ems.psu.edu/egee102/node/2426); Energy Department on [cooling towers](https://www.energy.gov/cmei/femp/best-management-practice-10-cooling-tower-management) and [their limit, the wet bulb](https://betterbuildingssolutioncenter.energy.gov/sites/default/files/resources_BP/Tipsheet%201%20-%20Replace%20Once%20Through%20Cooling.pdf); [Weather Service, dry and wet bulb](https://www.weather.gov/source/zhu/ZHU_Training_Page/definitions/dry_wet_bulb_definition/dry_wet_bulb.html); [ACHR News, high discharge pressure](https://www.achrnews.com/articles/142802-determining-the-cause-of-higher-than-normal-discharge-pressure); 40 CFR [82.161](https://www.ecfr.gov/current/title-40/section-82.161) and [82.152](https://www.ecfr.gov/current/title-40/section-82.152); [Trane, a chiller that runs in a vacuum](https://elibrary.tranetechnologies.com/public/trane-history-b/Literature/Sales/CTV-SLB022-EN_05152020.pdf); [MedlinePlus, Legionnaires' disease](https://medlineplus.gov/legionnairesdisease.html).
- **UPS:** [Vertiv, Liebert NXL manual](https://www.vertiv.com/48ee15/globalassets/products/critical-power/uninterruptible-power-supplies-ups/liebert-nxl-operation-and-maintenance-manual_00.pdf); [Schneider Electric, White Paper 1](https://download.se.com/doc/SPD_SADE-5TNM3Y_EN/WP1_V10_EN.pdf); [FM, UPS battery safety](https://www.fm.com/-/media/project/publicwebsites/fm/files/resources/research-technical-reports/ups-battery-safety_fire-and-explosion-hazard-assessment-and-mitigation.pdf); UL on [what thermal runaway is](https://ul.org/research-updates/what-is-thermal-runaway/) and [what starts it](https://ul.org/research-updates/what-causes-thermal-runaway/); [Battcon 2010, lead-acid batteries in thermal runaway](https://www.vertiv.com/48dfba/globalassets/documents/battcon-static-assets/2010/when-thermal-runaway-strikes-what-should-you-do.pdf); 29 CFR [1910.151](https://www.ecfr.gov/current/title-29/section-1910.151), [1910.305](https://www.ecfr.gov/current/title-29/section-1910.305) and [1910.333](https://www.ecfr.gov/current/title-29/section-1910.333).
- **Generator:** [Energy Department handbook 1011, volume 3](https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1011-92_VOL3.pdf); [NFPA 110, committee text](https://docinfofiles.nfpa.org/files/AboutTheCodes/110/110_A2021_EPS_AAA_FD_FRStatements.pdf); [EC&M, why generators do not start](https://www.ecmweb.com/maintenance-repair-operations/article/20888304/top-nine-reasons-generators-fail-to-start); [Cummins, load sharing](https://weh.maritime.edu/EN-3111/references/Cummins_load_sharing-0056549.pdf); [Schneider Electric, what must match](https://download.schneider-electric.com/doc/ASC-WEBINAR-9-2-2021/ASC-WEBINAR-9-2-2021.pdf); [29 CFR 1910.147](https://www.ecfr.gov/current/title-29/section-1910.147); [40 CFR 60.4211](https://www.ecfr.gov/current/title-40/section-60.4211); [Virginia's rules on tests](https://sfac.virginia.gov/pdf/Tax%20Policy/2026/08192026_No4_DEQ_Data%20Center%20Presentation.pdf).
- **Fire systems:** [Viking, pre-action manual](https://www.vikinggroupinc.com/sites/default/files/documents/Preaction%20System%20Manual.pdf); [Consulting-Specifying Engineer](https://www.csemag.com/data-center-fire-suppression/); [NFPA, fire alarm basics](https://www.villageofpennyan.gov/uploads/1/2/3/8/123892065/nfpa-fire-alarm-basics-fact-sheet.pdf); [Florida's mechanical code on detectors in air ducts](https://floridabuilding.org/fbc/commission/fbc_0815/Fire_TAC/FMC_SECTION_606.htm); [29 CFR 1910.160](https://www.ecfr.gov/current/title-29/section-1910.160) and [1910.162](https://www.ecfr.gov/current/title-29/section-1910.162).
- **Breakers:** [Schneider Electric, what the four settings do](https://www.productinfo.schneider-electric.com/0613ct0001mp/0613ct0001-masterpact-nt-and-nw-catalog/English/0613CT0001%20MasterPact%20NT-NW%20Universal%20Power%20Circuit%20Breaker%20Catalog%20%28boolkmap%29_0000457284.xml/$/MicroLogicTripUnitFunctions-F30411F1) and [the name LSIG, and who chooses them](https://www.productinfo.schneider-electric.com/0613ct0001mp/0613ct0001-masterpact-nt-and-nw-catalog/English/0613CT0001%20MasterPact%20NT-NW%20Universal%20Power%20Circuit%20Breaker%20Catalog%20%28boolkmap%29_0000457284.xml/$/OverviewOfMicrologicTripSystems-F302C81E); [Roybal, IEEE 2001, three types of breakers and why two in a row can open together](https://ewh.ieee.org/r6/san_francisco/ias/archive/pdf/archived_presentations/Standards_and_Ratings_for_MCCBs__ICCBs__and_PCBs.pdf); [Consulting-Specifying Engineer, breakers at medium voltage](https://www.csemag.com/not-your-fathers-switchgear/); [Energy Department handbook 1011, volume 4](https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1011-92_VOL4.pdf); [Vertiv, testing a breaker](https://www.vertiv.com/globalassets/shared/why-test-low-voltage-circuit-breaker-testing.pdf); [IAEI, the maintenance switch](https://iaeimagazine.org/2014/novemberdecember-2014/arc-energy-reduction/); [EC&M, ground-fault protection of equipment](https://www.ecmweb.com/national-electrical-code/qa/article/20901209/code-qa-ground-fault-protection-of-equipment); 29 CFR [1910.334](https://www.ecfr.gov/current/title-29/section-1910.334) and [1910.399](https://www.ecfr.gov/current/title-29/section-1910.399).
- **Alarms:** HSE, the British safety regulator, on [better alarm handling](https://www.hse.gov.uk/pubns/chis6.pdf) and [alarm management](https://www.hse.gov.uk/humanfactors/topics/alarm-management.htm); [Ignition, the states of an alarm](https://www.docs.inductiveautomation.com/docs/8.1/platform/alarming); [National Institutes of Health, alarm management](https://orf.od.nih.gov/TechnicalResources/Documents/Technical%20Bulletins/22TB/Alarm%20Management%20%20May%202022%20Technical%20Bulletin_508%20.pdf); [Amazon's course on Coursera, module 12](https://www.coursera.org/learn/aws-data-center-engineering-operations-technician); [CyrusOne, a posting with the order: critical load, equipment, root cause](https://cyrusone.wd1.myworkdayjobs.com/CyrusOneCareerPortal/job/Sterling-VA/Critical-Environments-Operator-II_R0008501); [Classet, questions for employers](https://www.classet.ai/blog/data-center-technician-interview-questions); [iRecruit, why the clocks have to agree](https://www.irecruit.co/insights/epms-alarms-power-quality-monitoring-critical-facilities-engineer). That some equipment keeps an alarm until a reset by hand is in the Vertiv manual named under UPS.
- **Technicians, new or corrected:** FOA on [scopes and eye safety](https://www.thefoa.org/tech/ref/testing/test/scope.html); [HPE, connectors for 400G](https://networkingdocs.hpe.com/documentation/us/en/hardware/400g-optics-cables-guide/optics/topics/concept/400g-connector-types.html); [Lenovo, power supply lights](https://pubs.lenovo.com/sr650-v3/power_supply_leds); [Synaccess, load on two feeds](https://synaccess.com/resources/power-distribution-guide-for-power-redundant-servers).
- **Not opened, because they cost money:** the current editions of NFPA 13, 72 and 110. The committee text and secondary sources above were used instead.

## A second reader

A second reader compared the new answers with their sources on December 24, 2026, before they went on the site. The numbers were right. 20 points were not, or were not complete, and all of them are corrected. These matter most:

- **A UPS that is switched off:** also the bypass and the output stay live until their own breakers are open.
- **Fiber:** a scope without a screen can send the light into the eye. So check first that the fiber is dark, or use a video scope.
- **Refrigerant:** already attaching a gauge is work for a certified technician.
- **Supervisory signal:** it can also come from a smoke detector in an air duct, so the place has to be checked.
- **Two feeds:** the load of A and B together has to stay under 80% of one breaker, about 40% on each side.
- **Power supply lights:** a dark output light is normal while the server is off.
- **Generators:** they share the load in percent of their rating, so a larger one carries more. The national limit for tests is 100 hours a year.

**For breakers and alarms**, a second reader compared 209 statements with their sources the same day. The five quiz keys were right. 26 statements were wrong, unclear or not complete, and all are corrected. These matter most:

- **A trip without a known cause:** a qualified person tests the circuit, its equipment and the breaker, as after a short circuit.
- **The transfer switch:** call, then read it. Nobody moves it by hand.
- **The four settings:** only large breakers have them. A small one opens by heat and by a magnet.
- **The first alarm in time:** it points to the cause only when the clocks of all systems agree.
- **An alarm that stays:** some equipment keeps it until somebody resets it by hand.

## Still open

- **Supplier quality:** the 8D method, PPAP and APQP, as said above.
- Everything else that stood here is done since the same day: delta and wye, the single-line diagram, SOP, MOP and EOP, and the cooling that fails are follow-up questions (`dcc-power`, `dct-safe`, `dco-chill`). `research/82-buyer-and-technician-questions-2026-12-24.md` and report 66 have the rest.

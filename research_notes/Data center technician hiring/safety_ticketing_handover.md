# Safety rules and operating practice for an entry-level data center break-fix technician (US)

Researched 2026-12-16. Evidence tags: [REG] regulator, [STD] standards body, [VENDOR] vendor manual/doc, [SECONDARY] trade/vendor article, [JOB] employer posting, [FORUM] forum. Anything not tagged REG/STD/VENDOR is weaker and should be labelled in questions.

## 1. ESD (electrostatic discharge)

### Takeaway
ESD damage is either catastrophic (device dead, usually caught in test) or latent (device degraded but working, shorter life, hard to detect). People feel ESD only at several thousand volts, but many parts are damaged below 100 V, so "I felt nothing" is not safety. Control = ground the person and everything at one common point, keep ESD-sensitive parts in static-safe packaging until needed, and never use a wrist strap near 250 V or higher circuits.

### Cited Findings
- ESDA defines ESD damage as a "change to an item caused by an electrostatic discharge that makes it fail to meet one or more specified parameters"; damage is classed as either catastrophic failure or latent defect — [ESDA Fundamentals Part 1 (PDF)](https://www.esda.org/assets/Documents/FundamentalsPart1.pdf)
- Catastrophic: device stops working totally or partially (metal melt, junction breakdown, oxide failure); usually detectable at test. If the damaging event happens after test, damage goes undetected until a later failure — same source.
- Latent: ESDA quotes ESD ADV1.0: "a malfunction that occurs following a period of normal operation"; device may be partially degraded yet still work, but operating life may be reduced; "extremely difficult" to prove or detect once assembled into a product. ESDA also notes the concept of latent failure "is controversial and not totally accepted by all in the technical community" — same source.
- ESDA: "Many are susceptible at less than 100 volts, and many disk drive components withstand voltages even below 10 volts" — same source.
- ESDA Table 1 typical static voltages (10-25% RH / 65-90% RH): walking on carpet 35,000 V / 1,500 V; walking on vinyl 12,000 V / 250 V; worker at bench 6,000 V / 100 V; poly bag picked up from bench 20,000 V / 1,200 V; urethane foam chair 18,000 V / 1,500 V. ESDA notes charge generation still occurs at high humidity — same source.
- Human feel threshold: NOT stated in the ESDA Part 1 PDF text I extracted. Figures come only from secondary sources: about 3,000 V ([Shearer/ReMedPar whitepaper, 2009, UBC-hosted](https://people.ece.ubc.ca/robertor/Links_files/Files/understanding_esd.pdf), SECONDARY); other secondary pages give 2,000 V to 3,500 V. Use "roughly 3,000 V (varies by source)" and say so.
- Wrist strap: two parts, the wristband and a ground cord to the common point ground. Most have a current-limiting resistor in the cord at the wristband end, "most commonly one megohm, rated at least 1/4 watt with a working voltage rating of 250 volts" — [ESDA Fundamentals Part 3 (PDF)](https://esda.org/assets/Documents/Fundamentals-of-ESD-Part-3-Basic-ESD-Control-Procedures-and-Materials.pdf)
- When not to wear one: "if the operator will be exposed to electrical circuits of 250 volts or higher, wrist straps must not be used" — same ESDA Part 3 source.
- Testing: straps used daily should be tested daily (at a test station) or monitored continuously; "Daily wrist strap testing may be omitted if continuous monitoring is used" — same source.
- Grounding: ANSI/ESD S6.1 two-step: first bond workstation and personnel to the same "common point ground"; insulators cannot lose charge by being grounded — same source.
- Personnel grounding alternative: ESD flooring plus ESD footwear/foot grounders. Floor system must give person-footwear-floor resistance below 1.0 x 10^9 ohm (ANSI/ESD STM97.1) AND body voltage under 100 V in the walking test (STM97.2); both limits must be met. Insulative footwear, casters or wheels must be avoided with exposed ESDS items — same source.
- Worksurface resistance to ground 1.0 x 10^6 to 1.0 x 10^9 ohm; workstation = dissipative worksurface + personnel grounding + common point ground + signage — same source.
- Category 3 garment system: total resistance person+garment+ground cord less than 35 megohms — same source. S20.20 wrist strap system limit is under 3.5 x 10^7 ohm (35 MΩ) per [SECONDARY summary](https://gotopac.com/art-esd-iso-standards-s20-20).
- Wrist strap tester pass window commonly 750 kΩ to 10 MΩ (vendor-dependent, e.g. 800 kΩ - 10 MΩ) — [SECONDARY, Desco/StatGuard Q&A](https://statguard.descoindustries.com/QuestionsAndAnswers/ShowQuestion.aspx?i=251). Testing the strap worn on the wrist checks band, cord (with resistor) and skin contact together (same family of vendor guidance).
- Packaging: inside an EPA packaging must be low-charging and dissipative or conductive; outside the EPA it must also provide discharge shielding (surface resistance 1 x 10^3 ohm or less per STM11.11, or volume resistance 1 x 10^3 ohm-cm or less per STM11.12). Shielding bags primarily protect product leaving the facility — ESDA Part 3 source above.
- Pink antistatic bags versus shielding (metallic/grey) bags: ESDA text does not use the pink/shielding colour terms. HPE's service guide says place removed components "on a static-dissipating work surface or inside separate antistatic bags" — [HPE ProLiant DL60 Gen9 Maintenance and Service Guide](https://support.hpe.com/hpesc/public/api/document/c04504814). Treat "pink = low charging only, no shielding" as unverified here.
- HPE handling rules: keep electrostatic-sensitive parts in their containers until they reach static-free workstations; place parts on a grounded surface before removing them from containers; avoid touching pins, leads or circuitry; always be properly grounded when touching a static-sensitive component; discharge "may reduce the life expectancy of the device" — same HPE guide.
- Dell general safety: touch an unpainted metal grounded surface periodically to discharge static — [Dell EMC safety instructions (PDF)](https://i.dell.com/sites/doccontent/shared-content/solutions/en/Documents/dell_emc_safety_english_us.pdf).
- Not found in primary text: "hold boards by the edges" and "do not lay the part on top of the bag" wording. The bag-top rule is widely repeated in vendor guides but I did not retrieve a primary page; list under Gaps.

### Inferences
- Question angle: "Technician feels no shock so the board is safe" is false (feel at ~3 kV vs damage under 100 V).
- Strap must have the 1 MΩ resistor so a live-circuit contact is current-limited; ESD safety never overrides electrical safety.
- Unplugged power cord keeps chassis grounded in many vendor procedures, but check the vendor procedure.

### Gaps
- Primary ESDA wording for the human-feel threshold, "edges only", "not on top of bag", pink vs shielding bag.
- ANSI/ESD S20.20 itself is paid; only ESDA fundamentals and secondary summaries were read.

## 2. Electrical safety, LOTO, NFPA 70E awareness

### Takeaway
Under OSHA general-industry Subpart S, only qualified persons may work on or near exposed energized parts; live parts must be deenergized (locked out/tagged) before work. A server technician swaps cord-connected equipment and field-replaceable units under vendor procedure; PDU internals, RPP/busway, UPS and switchgear are for qualified electrical staff. Never defeat the ground pin or open a PSU.

### Cited Findings
- 29 CFR 1910.332(b)(3): qualified persons (those permitted to work on or near exposed energized parts) must at minimum be trained to distinguish exposed live parts, determine nominal voltage, and know clearance distances in 1910.333(c) — [OSHA 1910.332](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.332)
- 1910.332(b)(2): covered employees who are not qualified persons must still be trained in electrically related safety practices needed for their safety — same page.
- 1910.332 Table S-4 lists "technicians" and "mechanics and repairers" among higher-risk occupations; a footnote exempts workers who never get close enough to exposed parts at 50 V or more to ground — same page.
- 1910.333(a)(1): live parts to which an employee may be exposed "shall be deenergized before the employee works on or near them" (exceptions for infeasibility/greater hazard); (b)(2) circuits are to be locked out or tagged or both — [OSHA 1910.333](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.333)
- 1910.333(c)(2): "Only qualified persons may work on electric circuit parts or equipment that have not been deenergized" — same page.
- 1910.333(c)(8): conductive articles of jewelry and clothing may not be worn if they might contact exposed energized parts — same page.
- 1910.147 (LOTO): employer must have an energy control program of procedures, training and periodic inspections; procedures must be documented and include shutdown, isolation, securing, and testing to verify control; application sequence = preparation, shutdown, isolation, lockout/tagout device application, stored energy, verification of isolation — [OSHA 1910.147](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147)
- 1910.147 training: authorized employees trained to recognise hazardous energy; affected employees instructed in purpose and use of the procedure; all other employees told not to restart or re-energize locked/tagged equipment — same page.
- 1910.147(a)(2)(iii)(A) cord-and-plug exception: servicing cord-and-plug equipment is not covered when unplugged and the plug is under the exclusive control of the person servicing — same page. (Page I read gave a partial quote; confirm full text before using.)
- 1910.303(g)(2)(i): live parts at 50 V or more must be guarded against accidental contact — [OSHA 1910.303](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.303)
- 1910.303(b)(2): listed/labelled equipment must be installed and used per its instructions — same page.
- NFPA 70E concepts as summarised by OSHA fact sheet: three boundaries — limited approach (shock; unqualified person must be escorted by a qualified person), restricted approach (highest shock likelihood; "Under no circumstance should an unqualified worker ever be permitted to cross"), and arc flash boundary (could be inside or outside the shock boundaries; arc flash rules take priority). NFPA 70E arc flash boundary is where incident energy equals 1.2 cal/cm2 (5.02 J/cm2). Arc temperatures can exceed 35,000 F (19,400 C); most burns come from ignited clothing — [OSHA FS-4474 (Nov 2024)](https://osha.gov/sites/default/files/publications/OSHA4474.pdf)
- OSHA's fact sheet cites 29 CFR 1910.399 definition of qualified person: trained and demonstrated skills and knowledge in construction and operation of electric equipment and the hazards involved — same PDF.
- Dell: only trained service technicians remove covers and access internals unless Dell says otherwise; systems may have more than one power cable (disconnect all); do not use adapter plugs or remove the grounding prong; "Never defeat the ground conductor" — [Dell EMC safety instructions](https://i.dell.com/sites/doccontent/shared-content/solutions/en/Documents/dell_emc_safety_english_us.pdf)
- HPE: electric shock symbol means do not open the enclosure, refer servicing to qualified personnel; hot-surface warning means let drives and internal parts cool before touching — [HPE DL60 Gen9 guide](https://support.hpe.com/hpesc/public/api/document/c04504814)
- Batteries: Dell warns an incorrectly installed or incompatible battery "may increase the risk of fire or explosion"; replace only with same or equivalent type; dispose of properly — Dell safety PDF above. Dell coin cell backs up the real-time clock and chassis intrusion feature — [Dell KB 000227413](https://www.dell.com/support/kbdoc/en-us/000227413/poweredge-coin-cell-cmos-battery-changes).
- RAID cache backup: HPE Smart Storage Battery is a lithium-ion unit that lets the controller save write cache to flash on power loss; HPE also offers a hybrid capacitor alternative; when battery output is disabled the array cache is disabled — [HPE collateral](https://www.hpe.com/us/en/collaterals/collateral.a00028553enw.html) (SECONDARY detail; forum threads on same topic are FORUM and not relied on).
- UPS battery hazards: Uptime's 2026 survey notes lithium-ion battery concerns in recent years (not detailed in text read) — [Uptime Annual Outage Analysis 2026](https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/2026.AnnualOutageAnalysis.pdf). No OSHA/NFPA text retrieved on UPS battery rooms.
- Virginia: VOSH is administered by the Virginia Department of Labor and Industry; the vast majority of standards are identical to federal OSHA; private employers and state/local government covered, federal workers are not — [OSHA State Plans: Virginia](https://www.osha.gov/stateplans/va)

### Inferences
- Scope of an entry technician: replace PSU modules as hot-swap FRUs per vendor procedure, plug/unplug cords; do not open the PSU casing, work inside PDU, RPP, busway, UPS, or breaker panels. This is inference from 1910.332/333 qualified-person rules plus vendor "trained service technicians" wording, not a quoted OSHA list for data centers.
- Remove rings, watches, necklaces before working near energized or exposed conductors (1910.333(c)(8)).

### Gaps
- NFPA 70E tables (approach distances, PPE categories) are paywalled; not retrieved.
- Exact HPE/Dell PSU "do not open" wording; Dell PDF gave general "trained service technicians" statement only.
- UPS battery hazard primary source (NFPA 855 / OSHA) not retrieved.

## 3. Lifting, server lifts, ladders

### Takeaway
OSHA has no weight limit; NIOSH's equation starts from a 51 lb (23 kg) load constant and reduces it for poor posture, distance, frequency. Vendor lift labels use weight bands; the common pattern is 18 kg two people, 32 kg three people, 55 kg use a lift.

### Cited Findings
- OSHA letter, 4 June 2013: "OSHA does not have a standard which sets limits on how much a person may lift or carry"; NIOSH model gives "a maximum load of 51 pounds"; NIOSH guidance is "voluntary"; weight alone does not determine back injury risk; heavy lifting can fall under the General Duty Clause 5(a)(1) — [OSHA interpretation 2013-06-04](https://www.osha.gov/laws-regs/standardinterpretations/2013-06-04-0)
- NIOSH Applications Manual (Revised Lifting Equation): load constant LC = 23 kg / 51 lb; RWL = LC x HM x VM x DM x AM x FM x CM — [NIOSH Applications Manual (CDC stacks PDF)](https://stacks.cdc.gov/view/cdc/110725/cdc_110725_DS1.pdf). Horizontal multiplier (US units) 10/H; vertical multiplier 1 - 0.075|V-30| per [SECONDARY CDC-hosted summary].
- NIOSH recommends Lifting Index (LI) of 1.0 or lower; RWL is what most workers can lift in a shift without increased WMSD risk — [CDC NIOSH RNLE page](https://www.cdc.gov/niosh/ergonomics/about/RNLE.html)
- Lift-label bands (Lenovo server safety statement graphics): 18 kg (39.7 lb) or more two people; 32 kg (70.5 lb) or more three people; 55 kg (121.2 lb) or more three people per graphic alt-text (page does not pair each explicitly) — [Lenovo server safety](https://pubs.lenovo.com/x3750-m4-8753/nn1em_r_fmsafety)
- HPE (Juniper) chassis guideline: up to 18 kg one person; 18-32 kg two or more; 32-55 kg three or more; over 55 kg mechanical lift/riggers — [HPE Networking (Juniper) chassis lifting](https://networkingdocs.hpe.com/documentation/us/en/hardware/ex4100-h/topics/security/chassis-lifting-guidelines.html)
- HPE ProLiant: "minimum of two people are required for all rack server installations"; third person may be needed if above chest height; server unstable when not fastened to rails; rack must be stabilised before extending a component; sliding rails can pinch fingers; empty 42U rack can weigh up to 115 kg (253 lb) and needs two people to unload — [HPE DL60 Gen9 guide](https://support.hpe.com/hpesc/public/api/document/c04504814)
- Dell and HPE ProLiant lift-label bands (18/32/55) were NOT found as Dell or HPE server text; the 18/32/55 pattern is documented for Lenovo and HPE-Juniper networking only.
- Employer postings: Microsoft data center technician lists occasional lift up to 50 lb (22.5 kg), push/pull 50-75 lb with an assistive device, occasional ladders, 12-hour shifts — [Microsoft posting via AnitaB](https://jobs.anitab.org/companies/microsoft-2/jobs/91524835-data-center-technician) [JOB]
- Ladders (1910.23): inspect before use each shift; face the ladder; use at least one hand to grasp when climbing; do not carry objects that cause loss of balance; do not use top step/cap of a stepladder; side rails extend at least 3 ft above an upper landing; top rest supports both rails — [OSHA 1910.23](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.23). Page did not state 3-points-of-contact or 4:1 angle in what I extracted.
- Anti-tip: HPE warns the server and rack are unstable when not fastened or stabilised (see above). Rack stabiliser/anti-tip feet details not retrieved.

### Gaps
- Dell server weight/lift label bands; HPE ProLiant label bands (the 50 lb/22.5 kg ML310 statement is from a secondary search snippet only).
- OSHA 1910.23 text for ladder angle rule (4:1) not confirmed from the page.

## 4. Other hazards: noise, fire suppression, EPO, laser, heat, mechanical

### Takeaway
Noise: 90 dBA 8-hour PEL, hearing conservation at 85 dBA TWA. Clean agent systems warn before discharge; leave when the alarm sounds. EPO is a deliberate shutdown, never a reset or test button. Fiber transceivers are Class 1 but never view with magnifiers or look into a live port.

### Cited Findings
- 1910.95: Table G-16 permissible 90 dBA for 8 hours (slow response); hearing conservation program when 8-hr TWA reaches 85 dBA (the action level); hearing protectors available free at 85 dBA TWA; training repeated annually — [OSHA 1910.95](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.95)
- Heat: OSHA has no federal heat-specific standard on its heat page; General Duty Clause plus a National Emphasis Program directive dated 10 April 2026; recommends water, rest, shade and acclimatization; heat stroke needs 911 — [OSHA Heat](https://www.osha.gov/heat-exposure). Hot aisle temperature values: not found from a regulator.
- Clean agent: pre-discharge alarm and time delay are required by NFPA 2001 design (per a draft revision excerpt); typical design 30 s delay with abort; manual release cannot be stopped by abort; guidance: do not wait to see if the system discharges — [University of Houston spec (SECONDARY)](https://www.uh.edu/facilities-planning-construction/vendor-resources/owners-design-criteria/master-specs/pdf/21-22-00-clean-agent-fire-suppr-syst.pdf), [CU Boulder EHS (SECONDARY)](https://www.colorado.edu/ehs/media/349). NFPA 2001 text itself not read.
- EPO: NEC 645.10 requires a disconnecting means for IT equipment rooms, controls readily accessible at principal exit doors; since 2011 NEC allows no EPO if conditions met (approved power-disconnect plan, 24/7 qualified staff, fire protection) — [TechTarget (SECONDARY)](https://techtarget.com/searchdatacenter/news/2240024382/Data-center-EPO-vulnerability-fixed-in-2011-National-Electrical-Code). EPO accidental activation is a known downtime cause (secondary).
- Lasers: Dell says ODDs and HBAs are Class 1 Laser Products under US DHHS and IEC/EN 60825-1; do not open them — Dell safety PDF. Extreme Networks: Class 1 transceivers; "Do not use optical instruments to view the laser output"; remove power before viewing the optical port — [Extreme Networks](https://documentation.extremenetworks.com/ssa_180/SSA/S-180/r_class_1_laser_transceivers.shtml). CERN notes Class 1M sources are safe provided optical instruments are not used (secondary snippet) — [CERN laser safety](https://cms-tk-opto.web.cern.ch/control/ESR/laser_safety_version_2.pdf).
- Thermal: HPE: allow drives and internal components to cool before touching; do not run servers without access panel/baffles (cooling) — HPE DL60 Gen9 guide.
- Sharp rail edges, liquid cooling leak response, raised-floor tile lifters: no retrieved regulator or vendor text; the HPE rail pinch warning is the only mechanical item found.

### Gaps
- NFPA 2001 and NFPA 75 primary text; clean agent concentration/exposure limits (sources conflict: 11.5% vs 43% appeared in specs without section references).
- Liquid cooling leak, raised floor, sharp edges, hot aisle numbers.

## 5. Security and media handling

### Takeaway
Failed drives are data-bearing media and stay under chain of custody until sanitized or destroyed; NIST SP 800-88 Rev. 2 (Sept 2025) is the current guideline and withdrew Rev. 1.

### Cited Findings
- SP 800-88 Rev. 2 final dated September 2025 (09/26/25); it supersedes Rev. 1 (Dec 2014, withdrawn 26 Sept 2025) — [NIST CSRC r2](https://csrc.nist.gov/pubs/sp/800/88/r2/final), [r1 page](https://csrc.nist.gov/pubs/sp/800/88/r1/final)
- Glossary: clear = logical techniques on all user-addressable locations to protect against simple non-invasive recovery, typically standard read/write commands or factory reset; purge = physical or logical techniques that render target data recovery infeasible using state-of-the-art laboratory techniques; destroy = renders recovery infeasible using state-of-the-art laboratory techniques AND makes the media unusable for storing data — [NIST SP 800-88r2 PDF](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r2.pdf)
- NIST FAQ (published 16 July 2026): multi-pass overwrite is unnecessary for clear; degaussing is a physical purge technique, not destroy; cryptographic erase can be a purge method; assurance = verification then validation — [NIST 800-88r2 FAQ](https://csrc.nist.gov/files/pubs/sp/800/88/r2/final/docs/sp800-88r2-faq.pdf)
- Microsoft entry posting: "process data-bearing devices for destruction", report physical access concerns, may escort vendors, security and data management training, background check at hire and every two years — Microsoft posting above [JOB]
- Tailgating, no photos, keep failed drives on site, asset tags, RMA process: no regulator source found; these are employer/customer policies. DOA terms are vendor-specific: e.g. unit failing at initial power-up (Cisco via NetApp), return windows 3 to 30 days by vendor, DOA is a manufacturer service not legal warranty — [NetApp/Cisco DOA](https://kb.netapp.com/Advice_and_Troubleshooting/Data_Storage_Systems/Fabric_Interconnect_and_Management_Switches/How_to_return_a_Cisco_product_that_is_dead_on_arrival), [Ruckus](https://support.ruckuswireless.com/articles/000014616) (SECONDARY).

### Gaps
- Chain of custody form fields; "keep failed drives on site" is a customer contract rule, not found as a standard.

## 6. Procedures, change management, human error

### Takeaway
Uptime reports procedure failures as the leading driver of human-error outages (59% of respondents in the 2026 report). Do not freestyle: stop and escalate if hardware differs from the procedure.

### Cited Findings
- Uptime Annual Outage Analysis 2026 (May 2026): Uptime does not count human error as a primary cause but a contributing factor in "nine out of 10 outages"; Figure 14 (n=199): staff failure to follow procedures 59%, incorrect staff processes/procedures 36%, installation issues 25%, insufficient staff 25%, in-service issues 23%, preventative maintenance frequency issues 16%, design issues/omissions 16%; failures arise from "gaps in training, unclear procedures, staff fatigue, operational pressure or limited resources"; 87% (n=98) who had an impactful outage say better management, processes or configuration could have avoided it (+7 points from 2024) — [Uptime 2026 PDF](https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/2026.AnnualOutageAnalysis.pdf)
- Uptime 2026: power 45% of impactful outages in 2025, down from 54% in 2024 — same PDF. (Do not mix with 2025 report.)
- Uptime press release 6 May 2025: 85% of human-error outages stem from failure to follow procedures or flawed procedures; failure-to-follow share rose 10 points vs 2024; IT and networking issues 23% of impactful outages; nearly 40% of organizations had a major human-error outage in three years — [Uptime press release](https://uptimeinstitute.com/about-ui/press-releases/uptime-announces-annual-outage-analysis-report-2025). Press coverage: human error two-thirds to three-quarters of outages (long-run claim), power 54% — [Data Center Knowledge](https://www.datacenterknowledge.com/outages/data-center-outages-decline-for-fourth-straight-year-but-issues-persist) (SECONDARY).
- Uptime on fatigue: "mental performance" and fatigue "often underappreciated" — [Uptime Intelligence](https://intelligence.uptimeinstitute.com/index.php/resource/long-shifts-data-centers-time-reconsider) (intro only).
- SOP/MOP/EOP: Uptime recap pages are member-gated; only secondary descriptions: SOP governs how changes are made in normal operations and may bundle MOPs; MOP is detailed step-by-step for specific work; EOP carries only the most crucial info for an emergency — as summarised in search results of [Uptime recap](https://intelligence.uptimeinstitute.com/resource/recap-roundtable-mops-sops-and-eops) (SECONDARY; page itself was login-gated for me). Another source (Schneider, via search) calls MOP a step-by-step procedure for work on or around live systems and EOP the response for a predicted failure mode (SECONDARY).
- ITIL 4 change enablement: standard changes low-risk pre-approved; normal changes need assessment and authorization; emergency changes expedited — [Atlassian](https://www.atlassian.com/itsm/change-management/types) and [ServiceNow](https://www.servicenow.com/docs/r/it-service-management/change-management/change-types.html) (SECONDARY; page text not fully retrieved, AXELOS source not read).
- Microsoft posting: review Process Change Notifications and ask questions when information is missing; verify grounding, staging, labelling and cabling against network design templates; report technical and safety incidents right away; join bridge calls — Microsoft posting above [JOB].
- No source found for "locate LED / confirm host drained / verify hostname-serial-rack-U-slot" as a standard; treat as common practice, not citable.

### Gaps
- Official Uptime definitions of MOP/SOP/EOP; ITIL 4 official wording; "stop when hardware does not match procedure" has no standards citation (inference from Uptime procedure findings).

## 7. Tickets, severity, escalation

### Takeaway
No standards body defines a hardware work log. Job postings and ITIL practice imply: complete tickets, document, escalate.

### Cited Findings
- Employer expectations from Microsoft posting: complete assigned tickets to KPI targets and seek help on complex ones; refer client-interaction questions to experienced staff; escalate compliance and safety issues to line management — Microsoft posting above [JOB].
- Other postings (search results) mention ticket triage, SLA targets and following precise instructions; sources were job aggregators, not read in full — [Google DC Technician](https://careers.google.com/jobs/results/136524905240765126-data-center-technician-engineering-field-services) (listed, page not read).
- Suggested fields (inference, not cited): asset tag, location (site/hall/rack/U), symptom, evidence (LED/log), action, part numbers and serials out/in, verification, timestamps, next step.

### Gaps
- No authoritative severity/priority definition retrieved (ITIL impact x urgency not sourced); DOA handling is vendor-specific (see section 5).

## 8. Shift handover

### Takeaway
HSE: handover is a known point of failure; do it face-to-face, two-way, verbal plus written, based on incoming staff's information needs, with enough time.

### Cited Findings
- HSE: three elements = preparation by outgoing staff, two-way exchange, cross-checking by incoming staff as they take responsibility; handover should be face-to-face, verbal and written, needs-based, and given adequate time; communication failures at handover have caused many accidents, most involving planned maintenance; Sellafield 1983 and Piper Alpha (Cullen Report) cited; plan maintenance to finish within one shift where possible; provide written handover procedures — [HSE shift handover](https://www.hse.gov.uk/humanfactors/topics/shift-handover.htm)
- HSE page does not list handover contents; content is set by the incoming staff's needs.
- HSE-derived extra-care situations (from search snippet, SECONDARY): after long absence, maintenance spanning a handover, safety systems overridden — [HSE human factors topics](https://www.hse.gov.uk/humanfactors/topics/good-practice-guidelines.htm) (not read in full).
- Healthcare: Joint Commission does not recommend a specific tool; expects illness severity, summary, action list, contingency plans, opportunity for discussion, face-to-face where possible, free of interruptions; "communication failures between providers" are cited as a leading cause of preventable error — [AHRQ PSNet handoffs](https://psnet.ahrq.gov/primer/handoffs). AHRQ-supported review: I-PASS moderate-certainty, SBAR low-certainty evidence of improving safety (search summary) — [AHRQ TeamSTEPPS I-PASS](https://www.ahrq.gov/teamstepps-program/curriculum/communication/tools/ipass.html).
- Microsoft posting: share information across shifts, hand off ticketed work smoothly — Microsoft posting above [JOB].

### Inferences (model handover checklist)
- Open tickets and state, half-done work and exactly where stopped (what is unplugged, drained, powered off), hazards, parts awaited (ETA/RMA), access or tool issues, promises to customers, contacts, plus read-back by incoming person.

### Gaps
- No data-center-specific handover standard found.

## 9. Behavior and reliability traits employers state

### Cited Findings
- Microsoft: ask questions when information is missing, follow written instructions/checklists, "culture of safety", report near-misses, attend daily safety briefings, task hazard analyses, normal color vision for electrical work, 12-hour shifts incl. nights/weekends — Microsoft posting above [JOB].
- Aggregated search results: attention to detail and following precise instructions, clear communication, shift/on-call, 40-50 lb lifting — [Coursera](https://www.coursera.org/articles/data-center-technician), [Betterteam](https://betterteam.com/data-center-technician-job-description) (SECONDARY; pages not read in full).

## Not answered
- Human-feel ESD voltage in an ESDA primary text; "edges only" and "not on the bag" wording; pink vs shielding bag from a vendor/ESDA page.
- NFPA 70E approach distance/PPE tables; NFPA 2001/75 primary text; UPS battery-room hazards.
- Dell and HPE ProLiant lift-label weight bands (found only for Lenovo and HPE Networking/Juniper).
- Liquid cooling leak, raised floor, sharp rail edges, hot aisle temperatures from regulators or vendors.
- Official Uptime MOP/SOP/EOP definitions and ITIL 4 official change types.
- Hardware work-log fields, severity/priority definitions, chain of custody form, "keep drives on site" standard.
- Virginia-specific variations of the cited standards (VOSH adopts federal 1910 generally; no differences found for Subparts S, J, G, D).

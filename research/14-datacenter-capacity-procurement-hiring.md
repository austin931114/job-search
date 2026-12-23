# Data center capacity, procurement, and supply chain roles: what hiring tests, research 2026-12-16

None of the eight target employers publishes an Excel test, a case round, or a technical assessment for these roles. The knowledge they ask for has to be read from their postings: data center power and cooling vocabulary, capacity arithmetic, the sourcing and purchase-to-pay cycle, lead times and freight, and Excel. Only Microsoft and Google publish how they interview for roles like these. Nebius publishes interview steps for its engineering roles only. Microsoft and Google both use structured interviews, and Microsoft recommends the STAR(R) answer format. CoreSite, Vantage, Aligned, and Legrand publish values with names, which the behavioral drill uses. The practice track built from this research is `datacenter-ops-prep/`.

## How the pages use this

- **Quiz.** 74 original questions in six topics: power 13, cooling 12, capacity 13, procurement 13, supply 13, analysis 10. Every question has an explanation, a reason for each wrong option, and one source link. No question copies or paraphrases a real interview or assessment question.
- **Scenarios.** 21 items: 8 calculations with worked answers (rack circuit, 2N sellable power, run-out date, PUE in dollars, reorder point and EOQ, UPS ten-year cost, LTL density, back-scheduling), 5 single-answer items with exhibits (weighted supplier scorecard, late switchgear, binding hall limit, three-way match, FOB risk), 3 judgment items, 2 ordering items, and 3 written messages with a model reply and automatic checks (late-shipment email to a supplier, capacity request to a general manager, supplier recommendation).
- **Behavioral drill.** 7 employers with their published values, 14 stronger-or-weaker answer pairs, and 22 questions to answer across 12 themes. Each employer value is linked to the themes it matches.
- **Study guide.** Seven sections with 17 diagrams, including the power chain from utility to rack, redundancy designs, the chilled water loop, and the hot and cold aisle.
- **Terms.** 105 term cards.
- **Start page.** A study plan of 10 steps with time estimates: about 3 hours 25 minutes for the five core steps and 2 hours 25 minutes for the role-specific ones.

## How the research ran

1. A deep-research workflow on 2026-12-16 (run `wf_048181e6-73f`) split the question into angles: the postings, employer hiring pages, data center fundamentals, colocation commercial terms, procurement, and supply chain. It extracted 105 claims from 30 sources.
2. Each claim was sent to three independent verifier agents. 75 of the 106 agents finished. 31 stopped on a usage limit. These included the verifiers for some Schneider Electric white paper, Uptime Tier IV, and ASHRAE claims, and the final synthesis step. Of the claims whose verifiers ran, 45 were confirmed by 3 of 3 votes and none was refuted.
3. Two follow-up agents filled the gaps. One read the remaining postings and employer values pages. The other found free primary definitions for the procurement, inventory, freight, power, and Excel facts.
4. Every source URL cited in the track was opened again on 2026-12-16 to check that it returned a page. Sites that refuse automated requests (Vantage, Vertiv, Schneider Electric downloads, NMFTA's main site, ISO) had been read through a browser or a cached copy during the research. Where none of the sources could support a claim, the claim was removed or rewritten. One question about IT power becoming heat was replaced, and the ISO page for PUE, which was seen only as a search snippet, was replaced by The Green Grid's white paper.

Marking used below: **[posting]** the employer's own job posting; **[employer]** the employer's own careers or values page; **[standard]** a standards body, regulation, or government page; **[vendor]** a manufacturer or industry body document; **[candidate report]** forum, blog, or search snippet only.

## The target postings

| Employer and role | Work | Tools named | Pay | Source |
|---|---|---|---|---|
| CoreSite, Data Center Capacity Analyst, Reston (ReqId 1997) | Space and power inventory, floor plans, electrical and mechanical drawings, capacity dashboards for product, sales engineering, and management; 3 to 5 years | AutoCAD, Revit, Tableau or Power BI | $96,000 to $113,200 | [posting] |
| Hines, Infrastructure Analyst II, Ashburn (2026-16735) | Install requests, power-down and single-sided events, root cause reports on power issues, "Assist with rack level capacity management and MOA monitoring", 24/7 phone on-call; 2+ years of data center experience | Advanced Microsoft Office | Not stated | [posting] |
| Microsoft, Site Procurement Manager, Dulles (200066498) | Construction material management in CO+I Global Supply Chain: RFI and RFP, pricing and negotiation, purchase and change orders, supplier audits, scorecards and business reviews; Microsoft Cloud background check | None named | IC4 $97,600 to $188,400; IC5 $116,900 to $203,600 | [posting]; live on 2026-12-23: created 2026-11-09, updated 2026-12-04, same pay ranges, many US locations with Dulles and Boydton among them |
| Vantage, Senior Procurement Analyst, Ashburn | OFCI package: switchgear, transformers, skids, CRAHs, chillers, generators, UPSs; RFIs and RFQs; quotes, change orders, back charges; 3+ years; 3 days on site | None named | Not stated | [posting], read on a Built In copy; R24371 and R25496 could not be opened |
| Aligned, Associate Procurement Manager (JR101129) | Critical power and cooling equipment: RFPs, bid leveling, POs and change orders, lead times and capacity constraints, cost models, factory visits; 1 to 3 years | "Strong Excel skills" | Not stated | [posting] |
| Legrand, Logistics Analyst (1695), remote | Freight spend, accessorials, carrier performance, transportation RFQs and RFPs, KPI scorecards; up to 25% travel | Advanced Excel required; Power BI, Tableau, SQL, or Access preferred; TMS, ERP, freight audit systems | Not stated | [posting] |
| Nebius, Project Manager Logistics and Warehousing, remote (5032834101) | PO to receipt, customs and export licensing, RMA, forwarder tendering | NetSuite, WMS, TMS, Project44, Jira | $84,000 to $100,000 | [posting] |
| Oracle 343635, Senior Supply Demand Planner, OCI Networking, Nashville | Demand and supply planning | Not recorded | $91,400 to $187,000 | [posting] |
| Oracle 353598, TPM AI Infrastructure, Seattle | Capacity delivery: "Track installed, provisioned, accepted, and customer-running capacity separately." | Not recorded | $91,000 to $209,500 | [posting] |
| Oracle 350696, DC Business Operations Business Analyst, Nashville | Supplier invoicing and budgets | Not recorded | $66,200 to $132,400 | [posting] |

Oracle 351461 (Senior Data Engineer) and 343266 (Program Manager 3) belong to other tracks. Google's TPM Colocation roles belong to the program manager track; this track's power, cooling, and capacity sections were written to cover their fundamentals too.

## Hiring stages

- **Microsoft** [employer]: application, review, an optional short screening call, interviews (most often 2 to 4 conversations of up to an hour with potential teammates and cross-functional colleagues), offer, pre-onboarding. Interviews are structured with a consistent framework. Candidates may be asked how they would approach a role-related task or scenario, and are told to state assumptions and ask clarifying questions. Some roles add work samples.
- **Google** [employer]: the re:Work guide (updated March 2026) describes structured interviewing with the same questions and grading scale for each candidate, behavioral and hypothetical questions, and rubrics that often describe poor, borderline, solid, and outstanding answers. It names role-related knowledge, problem solving, and leadership. It does not name STAR.
- **CoreSite** [posting]: no stages. Offers depend on a background check and a 5-panel drug test where the law permits. AI tools may help review applications; humans make the decisions. No visa sponsorship.
- **Oracle** [candidate report]: search snippets of Oracle's own hiring blog list application, recruiter screen, technical screen, hiring team, offer, then background and drug check. The blog pages refused automated reads, so this is unverified.
- **Hines, Vantage, Aligned, Legrand**: no stages published (Hines not re-checked on 2026-12-23).
- **Nebius** [employer]: interview pages for backend, frontend and SRE engineers only: a reply within three business days, a recruiter call, interviews of one hour each, a final meeting, all on Zoom. None for logistics roles.

## Values and how answers are scored

| Employer | Published values | Scoring method published |
|---|---|---|
| CoreSite | Commitment to Excellence, Build Connections, Own It, Do the Right Thing, Have Fun, Win as a Team [employer] | No |
| Microsoft | Respect, integrity, accountability, growth mindset. The interview tips page lists the culture traits it interviews for: growth mindset, diverse and inclusive, One Microsoft, customer obsession, the values, and manager expectations [employer] | Structured interviews; STAR(R) recommended |
| Google | Not values: role-related knowledge, problem solving, leadership [employer] | Rubrics per question |
| Vantage | Trust, accountability, respect, agility, each defined; a posting adds "No Ego and No Arrogance" [employer] | No |
| Aligned | "The Aligned DNA": Safety First, Always; Integrity in Every Action; Inspiring Innovation; Pursuing Excellence; Lead With Humility; Invest in Shared Wins; Making an Impact [employer] | No. The posting lists competencies such as Analytical, Business Acumen, Cost Consciousness, Ethics, Planning/Organizing |
| Legrand | "We seize the future", "We move in sync", "We embrace inclusion", "We are dependable", "we strive for simplicity" [employer] | No |
| Hines | Not read: hines.com refused automated reads. The posting says "a culture grounded in trust and high standards" [posting]. Culture reviews seen were [candidate report] and were not used | No |
| Oracle, Nebius | None verified | No |

## Knowledge tested, by topic

Each line gives the fact and its primary source. Full links are in the sources list.

### Power
- Power path: utility, MV switchgear, transformer, LV switchgear with the generator transfer, UPS, PDU, RPP or busway, rack PDU [vendor: Schneider Electric WP75; Vertiv].
- Single phase: kW = V × A × power factor ÷ 1,000. Three phase: kVA = line-to-line V × A × 1.732 ÷ 1,000, so 208 V × 24 A × 1.732 ÷ 1,000 = 8.6 kVA, and kW = kVA × power factor [vendor: Vertiv].
- Continuous load runs 3 hours or more; the device is sized at 125% of it, so it runs at 80% [IAEI Magazine, citing the 2014 NEC]. The 2026 NEC 120.5(E) removes the 125% factor from load calculations only [NFPA blog, 2026-01-29; the blog did not load on 2026-12-23, and EC&M's article on 2026 NEC load calculations says the same]. Breaker sizing at 125% stays (210.20(A)). Name the edition when quoting.
- Redundancy designs: capacity (N), isolated redundant, parallel redundant (N+1), distributed redundant, system plus system (2N, 2N+1) [vendor: WP75].
- Tiers I to IV: basic capacity, redundant capacity, concurrently maintainable, fault tolerant; uptime percentages were removed from the standard in 2009 [Uptime Institute Journal]. Verified 3 of 3.

### Cooling
- ASHRAE recommended 18 to 27 °C for A1 to A4; allowable A1 15 to 32, A2 10 to 35, A3 5 to 40, A4 5 to 45; H1 recommended 18 to 22, allowable 15 to 25; liquid classes W17 to W+ [standard: ASHRAE TC 9.9 reference card]. Verified 3 of 3.
- CRAC is DX; CRAH uses chilled water; aisle separation prevents mixing; hybrid liquid cooling removes most but not all heat by liquid [standard: DOE best practices guide, July 2024].
- PUE = total facility energy ÷ IT energy, over a full year or at least a typical month [industry consortium: The Green Grid WP49]; standardized as ISO/IEC 30134-2, second edition 2026-01-16. Industry average 1.52 in 2026 [Uptime Institute survey 2026]. WUE in L/kWh, CUE in kg CO2e per kWh [The Green Grid WP35, WP32].

### Capacity and colocation
- Stranded, spare, idle, and safety margin capacity; five capacities that can strand the rest; margins of 10% to 20%, 30% or more with weak change control [vendor: Schneider Electric WP150].
- Colocation pricing: space, power, connectivity, services; flat-rate committed kW versus metered kWh [vendor: CoreSite blog].
- Hyperscale, wholesale, and retail models with MW and $/kW/month ranges; NNN, modified gross plus electric, and gross leases; lead times for transformers 70 to 100 weeks, switchgear 52 to 70, generators 40 to 52, advanced cooling 35 to 40 [vendor: CRE Finance Council primer, 2026; it gives no source for the lead times].
- Northern Virginia vacancy 0.24% in H1 2026; asking rates for 10-plus-MW requirements rose to $160 to $185 per kW (CBRE does not state the period; per month is the market convention); Dominion Energy's batching of power delivery is extending lead times [vendor: CBRE H1 2026].

### Procurement
- RFI responses are not offers; RFPs solicit proposals; a quotation is not an offer [standard: FAR 15.201, 15.203, 13.004]. The FAR binds only US federal buyers but gives exact public definitions.
- Change order, sole source acquisition [FAR 2.101]; liquidated damages only where delay damage is real and hard to prove, not punitive [FAR 11.501]; past performance factors [FAR 42.1501].
- Three-way match of PO, receipt, and invoice [vendor: Microsoft Learn, Dynamics 365]. CIPS glossary for RFI, RFP, RFQ, TCO, OTIF, scorecard [industry body: CIPS].
- OFCI: owner buys, contractor installs; long-lead gear often over 6 months [industry body: RICS].
- UPS life cycle cost [standard: DOE FEMP UPS purchasing page].

### Supply and logistics
- Incoterms 2020: 11 rules, 7 any mode, 4 sea and inland waterway; DPU replaced DAT; Incoterms do not set title, price, or payment [standard: US International Trade Administration]. Verified 3 of 3.
- UCC 2-319 FOB shipping point and destination [standard: Cornell LII].
- Reorder point and safety stock [NC State SCRC]; EOQ with a worked example [eCampusOntario open textbook].
- NMFC class 50 to 500 from density, handling, stowability, liability [industry body: NMFTA]; LTL usually 1 to 6 pallets [NMFTA].
- Accessorials [vendor: Old Dominion Freight Line]; demurrage and detention, which FMC rules treat together as charges for the use of marine terminal space or shipping containers, not including freight [standard: FMC, 46 CFR 545.5 and 541.3]; HTS 10-digit codes [standard: ITA]; bill of lading contents [standard: 49 CFR 373.101].

### Excel and SQL
- XLOOKUP, VLOOKUP defaults, SUMIFS, PivotTables, FORECAST.ETS, IFERROR [vendor: Microsoft Support].
- Joins, WHERE versus HAVING, window functions, COALESCE [vendor: PostgreSQL documentation].

## Update 2026-12-23: four job families and new topics

A second check of this family ran on 2026-12-23. Its notes are in `research_notes/Program and behavioral prep check/`: `supply-family-coverage.md` (what interviews ask, by role type), `procurement-supply-facts.md` and `dc-capacity-facts.md` (each fact on the pages checked against a primary source), and `employer-hiring-facts.md` (employer pages read again). Every change it made to the site is listed in `applied-dc.md` in the same folder.

- **Four job families.** The study map (`site/data/paths.js`) now splits this family into Procurement and buying (`procure`), Logistics and supply planning (`logistics`), Industrial engineering (`ie`) and Data center capacity (`dc-capacity`). All four use the role `dc-capacity`. Their interviews differ: buyers get negotiation and supplier questions, logistics analysts an Excel test or a data case, industrial engineers bottlenecks and lean, and capacity analysts the capacity stack.
- **What candidate reports add** [candidate report]. About 60 reports and report summaries from 2013 to 2026 were found, most for similar titles at other employers. The report sites refused automated reads, so all were read as search snippets and none is linked here.
  - An Excel test or hands-on Excel task: about 11 reports, mostly for analyst and buyer titles (medium). It is the most reported technical item. No employer publishes one.
  - A data case or a presentation: about 8 reports (medium overall, weak for any one role).
  - Negotiation: 1 report, plus one report site's statement that a difficult negotiation is the most common question for buyers (medium).
  - MRP, the bill of materials and the shortage report: 4 reports, all for buyers at manufacturers (weak).
  - For engineers: bottlenecks and capacity planning in 2 reports, lean and process improvement in 3, SPC in 1 (weak).
  - Formats: a recorded video first round in 3 reports at Bechtel, and an online assessment in 2 reports at Micron (weak). No employer page names a video round, so the site does not tell users to expect one.
  - No report names Incoterms, FOB under the UCC, the three-way match, EOQ, bid leveling, liquidated damages, contract types, OFCI, freight class, PUE, redundancy, Uptime tiers, ASHRAE ranges or OEE. These topics stay on the site, but most are now tagged Less important or Can skip for most of the four families.
- **Employer pages read on 2026-12-23** [employer].
  - Agilent: a recruiter phone call, then at least one interview in person or by video; behavioral interviewing that asks for the situation, your tasks, your actions and the business results. https://careers.agilent.com/faqs/
  - Micron, for students and new graduates: behavioral questions and, depending on the role, technical assessments; interviews are often virtual; technical questions focus on coursework and problem solving. https://www.micron.com/about/careers/university-recruiting
  - Nebius: a Logistics Planning Specialist posting at $30 to $40 an hour (updated 2026-12-21) and the logistics project manager posting are live, with no stages. https://careers.nebius.com/job?gh_jid=5032878101
  - M.C. Dean: its job board was offline on 2026-12-23, so its procurement agent posting is described from a saved copy and not linked. https://www.mcdean.com/temporary-icims-outage/
  - Microsoft, Google and CoreSite: as in Hiring stages above.
- **New study guide sections** in `site/data/guide/dc-capacity.js`, each with its own sources: Negotiating with suppliers (`dcc-negotiate`), Construction bids and subcontracts (`dcc-bids`), Supplier controls in regulated buying (`dcc-qmsr`), MRP, shortages and expediting (`dcc-mrp`), Freight cost analysis (`dcc-freight`), Delivery and capacity forecasts (`dcc-forecast`), and Industrial engineering: bottlenecks, dispatching, lean and SPC (`dcc-ie`). With them the role has 93 questions, 132 terms and 14 guide sections.
- **Facts corrected** in this note on 2026-12-23: the Microsoft posting and hiring stages, the values table, the power, NEC, PUE and demurrage lines, and the Aligned values link. The sources read that day are marked in the list below.

## What the research could not answer

1. Whether any target employer gives an Excel test, a case study, or a written exercise. None publishes one, and no primary source was found.
2. Interview stages and length for CoreSite, Hines, Vantage, Aligned, Legrand, and Nebius.
3. Oracle's hiring process and values. Oracle's hiring blog and values pages refused automated reads; the stages above are search snippets only.
4. Hines's guiding principles. hines.com refused automated reads.
5. Vantage requisitions R24371 and R25496. The Workday board returned a security check. The Vantage row uses a Built In copy of a similar posting that was removed on 2026-06-29.
6. Pay for Hines, Vantage, Aligned, and Legrand. None of the postings states it.
7. Whether CoreSite's capacity analyst interview includes AutoCAD or Revit work.
8. Current equipment lead times from a primary source. The only figures found are the CRE Finance Council primer's unsourced ranges.
9. The ISO/IEC 30134 texts, NFPA 70, and the ASCM and ISM dictionaries, which are paid or need a login.
10. How any employer scores behavioral answers, beyond Google's description of rubrics.

## Rules followed

- No real assessment or interview questions were searched for, read, or used. Candidate reports were used only to note topics, and none appears as a fact in the track.
- No personal details of the candidate appear in this note, the track, or any web request.

## Sources, read 2026-12-16

Postings and employer pages
- CoreSite, Data Center Capacity Analyst: https://jobs.jobvite.com/coresite-careers/job/oLZEAfwI
- CoreSite careers and values: https://www.coresite.com/about/careers
- Hines, Infrastructure Analyst II: https://careers-hines.icims.com/jobs/16735/infrastructure-analyst-ii/job
- Microsoft, Site Procurement Manager (200066498), live again on 2026-12-23: https://apply.careers.microsoft.com/careers/job/1970393557070157
- Microsoft interview tips: https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips
- Google re:Work, structured interviewing: https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices
- Vantage careers and values: https://vantage-dc.com/company/careers
- Vantage Senior Procurement Analyst (Built In copy): https://builtin.com/job/senior-procurement-analyst-na/8936185
- Aligned postings: https://aligneddc.wd12.myworkdayjobs.com/aligneddc
- Aligned values: https://aligneddc.com/about-aligned/
- Legrand Logistics Analyst: https://iadugs.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/1695
- Legrand values: https://legrand.us/about-us/our-story
- Nebius posting: https://careers.nebius.com/?gh_jid=5032834101
- Nebius, interview steps for backend engineers (read 2026-12-23): https://nebius.com/careers/interviews/backend

Power and cooling
- Schneider Electric WP75, UPS configurations: https://www.se.com/us/en/download/document/SPD_SADE-5TPL8X_EN/
- Vertiv, power definitions: https://www.vertiv.com/en-us/support/faqs/power-distribution/power-definitions-and-terms/
- IAEI Magazine, 100% vs 80%: https://iaeimagazine.org/magazine/2016/07/19/100-vs-80-choosing-the-right-ocpd-solution/
- NFPA, 2026 NEC changes: https://www.nfpa.org/news-blogs-and-articles/blogs/2026/01/29/2026-nec-key-changes
- EC&M, NEC load calculations (read 2026-12-23): https://www.ecmweb.com/national-electrical-code/article/55384556/nec-general-requirements-for-branch-circuit-feeder-and-service-load-calculations
- Uptime Institute Journal, tiers: https://journal.uptimeinstitute.com/explaining-uptime-institutes-tier-classification-system/
- ASHRAE TC 9.9 reference card: https://www.ashrae.org/file%20library/technical%20resources/bookstore/supplemental%20files/therm-gdlns-5th-r-e-refcard.pdf
- ASHRAE power white paper: https://www.ashrae.org/File%20Library/Technical%20Resources/Bookstore/ASHRAE_TC0909_Power_White_Paper_22_June_2016_REVISED.pdf
- DOE best practices guide for data center design (2024): https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf
- The Green Grid WP49, PUE: https://www.thegreengrid.org/system/files/store/WP49-PUE%20A%20Comprehensive%20Examination%20of%20the%20Metric_v6.pdf
- IEC webstore, ISO/IEC 30134-2:2026 (read 2026-12-23): https://webstore.iec.ch/en/publication/111538
- Uptime Institute Global Data Center Survey 2026 (read 2026-12-23): https://intelligence.uptimeinstitute.com/resource/uptime-institute-global-data-center-survey-2026
- ENERGY STAR, 16 more ways: https://www.energystar.gov/products/data_center_equipment/16-more-ways-cut-energy-waste-data-center

Capacity and market
- Schneider Electric WP150, capacity management: https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN
- CoreSite, colocation pricing: https://www.coresite.com/blog/colocation-pricing-how-it-works-and-why-connectivity-matters
- CRE Finance Council, data centers primer: https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf
- CBRE, Northern Virginia H1 2026: https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026/northern-virginia-data-center-market

Procurement
- FAR 2.101, 11.501, 13.004, 15.201, 15.203, 42.1501: https://www.acquisition.gov/far/2.101 (and the same path for each part)
- Microsoft Learn, three-way matching: https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/three-way-matching-policies
- CIPS glossary: https://www.cips.org/intelligence-hub/glossary-of-terms
- CIPS supplier performance: https://www.cips.org/intelligence-hub/supplier-relationship-management/performance
- CIPS category management cycle: https://www.cips.org/intelligence-hub/category-management/cycle
- RICS, OFCI: https://ww3.rics.org/uk/en/journals/construction-journal/what-is-owner-furnished-contractor-installed-procurement.html
- DOE FEMP, UPS purchasing: https://www.energy.gov/femp/purchasing-energy-efficient-uninterruptible-power-supplies

Supply and logistics
- ITA, Incoterms: https://www.trade.gov/know-your-incoterms
- ITA, HS codes: https://www.trade.gov/harmonized-system-hs-codes
- Cornell LII, UCC 2-319: https://www.law.cornell.edu/ucc/2/2-319
- NC State SCRC, safety stock: https://scm.ncsu.edu/scm-articles/article/safety-stock
- eCampusOntario, EOQ: https://ecampusontario.pressbooks.pub/fundamentalsopsmgmt/chapter/8-5-inventory-models-for-certain-demand-economic-order-quantity-eoq-model/
- NMFTA, freight class: https://help.nmfta.org/hc/en-us/articles/38930897853851-Classification-FAQ-What-is-a-freight-class
- NMFTA, LTL vs FTL: https://nmfta.org/ltl-vs-full-truckload-shipping-whats-the-difference/
- Old Dominion, accessorial charges: https://odfl.com/us/en/resources/freight-knowledge/odfl-blog/what-your-accessorial-charges-mean.html
- FMC, detention and demurrage: https://www.fmc.gov/detention-and-demurrage/
- Cornell LII, 46 CFR 545.5 and 541.3: https://www.law.cornell.edu/cfr/text/46/545.5 and https://www.law.cornell.edu/cfr/text/46/541.3
- eCFR, 49 CFR 373.101: https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-373/subpart-A/section-373.101

Excel and SQL
- Microsoft Support: XLOOKUP, SUMIFS, VLOOKUP, PivotTables, forecasting functions, IFERROR (links on each quiz question)
- PostgreSQL documentation: joins, aggregates, window functions, conditional expressions (links on each quiz question)

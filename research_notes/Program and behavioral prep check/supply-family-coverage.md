# Supply family interview coverage: procurement, supply chain, logistics, industrial engineering and data center capacity (research 2026-12-23)

Scope: nine role types (the two buyer variants are counted apart). Method: web search on 2026-12-23, plus a read of the site files named in the brief. Glassdoor and Indeed refused automated reads (HTTP 403) and Reddit is blocked for this agent, so every candidate-report finding below comes from search-engine snippets of Glassdoor and Indeed pages as summarized by the search tool. A summary sometimes merges several reports, so counts can be off by one or two, and a report's date is given only where the snippet showed it. Postings for the five role types that research note 14 did not cover were read from the saved posting text in this repository (not re-fetched); the Nebius posting was re-read from its public Greenhouse API. No test question is recorded: tests are described by format and topic only.

Evidence labels used throughout:
- **Strong**: the employer's own published process, or 10 or more independent candidate reports for the role type.
- **Medium**: 4 to 9 independent reports, or a report site's aggregate statement (for example "most common question").
- **Weak**: 1 to 3 reports, reports for a neighboring title or employer only, third-party prep sites, or postings alone.

Site files read: [dc-capacity.js](../../site/data/guide/dc-capacity.js) (sections dcc-power to dcc-interview), [pm.js](../../site/data/guide/pm.js) (pm-vendors, pm-fab, and pm-cost for its supply math), [paths.js](../../site/data/paths.js) (job `dc-capacity`), [subjects.js](../../site/data/subjects.js), [behavioral.js](../../site/data/behavioral.js) (the 22 prompts for role `dc-capacity`), the `dcc-*` scenarios in [site/data/scen](../../site/data/scen/), and [research note 14](../../research/14-datacenter-capacity-procurement-hiring.md).

## 1. What each role type's interviews test: knowledge, tests and behavioral questions

### Takeaway
No candidate report was found for 7 of the 9 exact target titles, so most evidence comes from neighboring titles and employers. The pattern across them is consistent: a recruiter or HR screen, a hiring manager talk, then a panel or department head round, with most questions about past work and behavior and a smaller technical part. The one test that keeps appearing is a short hands-on Excel test on a data set, mostly for analyst and buyer titles. Technical questions cluster by role: negotiation and supplier handling for buyers, MRP and shortages for manufacturing buyers, bids and subcontracts for construction procurement (more in postings than in reports), freight savings for logistics analysts, and bottlenecks, capacity planning and lean for industrial engineers.

### Cited Findings

#### 1a. Procurement Buyer at an electronics manufacturer (printed circuit board and RF plant)
- Posting: supports the plant's buyers by confirming purchase orders with suppliers, chasing open orders, matching shipments to POs with Receiving, and working invoice and price mismatches with Accounting; keeps vendor records; intermediate Excel required; an ERP or MRP system (Oracle, SAP, Epicor) preferred; the export statement names ITAR, EAR and OFAC. [TTM Technologies posting R19761, saved copy](https://ttmtech.wd5.myworkdayjobs.com/en-US/jobs/job/Sterling-VA/Procurement-Buyer_R19761)
- No buyer report for this employer was found. Its reports for other roles ask about education and the resume, why this company, five-year goals and a past challenge; quality and process engineer reports name 5S and Six Sigma; production reports ask about overtime. [Glassdoor TTM review](https://www.glassdoor.com/Interview/TTM-Technologies-Interview-E12135-RVW92946688.htm), [Glassdoor TTM process engineer](https://www.glassdoor.co.in/Interview/TTM-Technologies-Process-Engineer-Interview-Questions-EI_IE12135.0,16_KO17,33.htm), [Indeed TTM](https://www.indeed.com/cmp/Ttm-Technologies/interviews)
- Proxy, an electronics contract manufacturer (Jabil): a Buyer 3 report (Guadalajara, in Spanish) covered the purchasing process, purchasing reports, how MRP works in SAP, how the shortage report is used, communication with other departments and what-if scenarios; another report asked about experience with bills of materials; a Buyer I report lists skills tests, a drug test, and one-on-one and panel interviews. [Glassdoor Jabil](https://www.glassdoor.com/Interview/Jabil-Interview-E2330-RVW93152259.htm), [Glassdoor Jabil](https://www.glassdoor.ie/Interview/Jabil-Interview-E2330-RVW66759502.htm)
- A Jabil buyer posting says the buyer manages MRP so that material supply equals demand and addresses supply issues. [Jabil Buyer II posting](https://www.themuse.com/jobs/jabil/buyer-ii)
- Glassdoor purchasing agent and procurement agent pages (many employers, some reports from 2015 and 2016) name: a supplier that becomes unreliable, vendor selection criteria, how you find suppliers, supplier claims for old obsolete material with no records, SAP experience, how you document supplier transactions, stress, conflict, adversity, a safety issue, and (Boeing) a difficult stakeholder. [Glassdoor purchasing agent](https://www.glassdoor.com/Interview/purchasing-agent-interview-questions-SRCH_KO0,16.htm), [Glassdoor procurement agent](https://www.glassdoor.ca/Interview/procurement-agent-interview-questions-SRCH_KO0,17.htm)
- Excel tests reported for purchasing titles at other employers: a laptop test of about five Excel questions including VLOOKUP and pivot tables (Control4 purchasing); an advanced Excel test after a phone screen (ALDI procurement analyst). [Control4](https://www.glassdoor.ca/Interview/Control4-Interview-Questions-E7117761.htm), [ALDI](https://www.glassdoor.com/Interview/ALDI-Interview-E7337-RVW27835095.htm)
- Glassdoor's aggregate buyer page lists a difficult negotiation as the most common buyer question; other common questions include the skills a buyer needs and naming one of the company's products. [Glassdoor buyer questions](https://www.glassdoor.com/Interview/buyer-interview-questions-SRCH_KO0,5.htm)
- A prep site (not a report) lists a supplier asking for a mid-contract price increase and a single-source component at risk as buyer scenarios. [startup.jobs buyer questions](https://startup.jobs/interview-questions/buyer)

#### 1b. Procurement Buyer for life sciences materials (genomics reagents and consumables)
- Posting: buys reagents, packaging, labels and lab consumables; strategic sourcing (supplier consolidation, dual sourcing, long-term agreements); manages supplier risk; analyzes spend, inventory and supplier performance data; delivers cost savings; prefers CPSM or CSCP, SAP, and regulated manufacturing experience. [Agilent posting 4041210, saved copy](https://agilent.wd5.myworkdayjobs.com/en-US/Agilent_Careers/job/US-CA-Santa-Clara/Procurement-Buyer---Genomics-Materials_4041210)
- Reports for procurement-adjacent roles at the same employer: Senior Buyer (Durham, 2013), a two-day process; Contract Specialist (Wilmington, 2022), a phone screen with the hiring team, then possibly in person, about 3 weeks; Senior Contracts Specialist (Singapore, 2018), HR screen, hiring manager skill review, department head fit, with situation-based questions; Supply Manager (India, December 2024), line manager, senior manager and leadership rounds, described as easy for anyone with basic procurement knowledge. [Glassdoor Agilent](https://www.glassdoor.com.hk/Interview/Agilent-Technologies-Interview-E9711-RVW2969230.htm), [Glassdoor Agilent](https://www.glassdoor.com.hk/Interview/Agilent-Technologies-Interview-E9711-RVW72954483.htm), [Glassdoor Agilent](https://www.glassdoor.co.in/Interview/Agilent-Technologies-Interview-E9711-RVW93903785.htm), [Glassdoor Agilent](https://www.glassdoor.sg/Interview/Agilent-Technologies-Interview-E9711-RVW20441441.htm)
- Proxy (Thermo Fisher): a Planner/Buyer report says most questions were about past experience and fit, including MRP and forecasting and ordering methods, projects led and hard situations; another report describes an HR phone screen, then the hiring manager, then a department leader. [Glassdoor Thermo Fisher planner/buyer](https://www.glassdoor.com.au/Interview/Most-questions-in-both-phone-and-in-person-interviews-pertained-to-my-job-experience-and-how-it-related-to-the-position-ap-QTN_683825.htm), [Glassdoor Thermo Fisher](https://www.glassdoor.com.au/Interview/Thermo-Fisher-Scientific-Interview-E658-RVW93255485.htm)
- A third-party guide for a supply chain analyst at the same proxy lists a conflict between sales (more stock) and finance (less working capital) and supplier delivery KPIs. [Dataford, third-party](https://dataford.io/interview-guides/thermo-fisher-scientific/supply-chain-analyst)
- Regulation behind "regulated manufacturing": FDA's Quality Management System Regulation for medical devices took effect on 2026-02-02 and incorporates ISO 13485:2016 by reference; FDA groups it into six areas, one of them "Outsourcing and Purchasing"; FDA intends to review supplier audit records at inspections from that date. [FDA QMSR](https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-system-qs-regulationmedical-device-good-manufacturing-practices), [FDA QMSR FAQ](https://www.fda.gov/medical-devices/quality-management-system-regulation-qmsr/quality-management-system-regulation-frequently-asked-questions)

#### 1c. Procurement Agent at an electrical and data center construction contractor
- Posting: procurement planning during bids; reading contract specifications, bills of material and drawings; finding and prequalifying vendors; writing RFPs; scope leveling of quotes (comparing bids line by line so they cover the same scope); negotiating; writing and running the procurement plan after award; tracking market prices and lead times; bachelor's degree plus 2 years; purchasing experience with equipment makers, subcontractors and fabricators; Excel and SharePoint; accounting principles. [M.C. Dean Procurement Agent 2 posting 35665, saved copy](https://mcdean.dejobs.org/tysons-va/procurement-agent-2/7B5F0338F43D4F2BB05426C9F86EF0AA/job/)
- Same employer: one Glassdoor report (April 2026) gives only the timing (2 days from application to interview) and a negative rating; no question content. [Glassdoor M.C. Dean](https://www.glassdoor.co.uk/Interview/M-C-Dean-Inc-Interview-E200832-RVW103707074.htm)
- Proxies (electrical contractors): a Rosendin purchasing agent report (referral, about 3 weeks, described as fairly simple); a Cupertino Electric report (2 weeks, average difficulty); Indeed's Cupertino Electric page draws on 84 users who interviewed in the last 5 years and rates the interview average. [Glassdoor Rosendin](https://www.glassdoor.com/Interview/Rosendin-Interview-E3617-RVW1534257.htm), [Glassdoor Cupertino Electric](https://www.glassdoor.com/Interview/Cupertino-Electric-Interview-E13077-RVW25046321.htm), [Indeed Cupertino Electric](https://www.indeed.com/cmp/Cupertino-Electric)
- A Cupertino Electric purchasing agent posting covers the total procurement cycle of material, rentals, consumables and subcontracts, and vetting vendors (search summary; page not opened). [Purchasing Agent, Commercial](https://www.ihireconstruction.com/jobs/view/507514168)
- Proxy (Kiewit, construction): one procurement process included materials and laydown yard managers and then a call with the central procurement group, with a question about the construction industry; another report covered getting a supplier to lower prices and negotiation experience; a third said the candidate was questioned on all kinds of procurement topics. [Glassdoor Kiewit](https://www.glassdoor.com/Interview/Kiewit-Corporation-Interview-E2935-RVW18980403.htm), [Glassdoor Kiewit](https://www.glassdoor.ca/Interview/Kiewit-Corporation-Interview-E2935-RVW56005364.htm), [Glassdoor Kiewit](https://www.glassdoor.ca/Interview/Kiewit-Corporation-Interview-E2935-RVW29888975.htm)

#### 1d. Site Procurement Manager, Microsoft data centers
- Posting: material management and purchasing for data center construction at one campus: RFI and RFP, supplier evaluation, purchase and change orders, supplier audits, scorecards and business reviews, negotiation support; the saved summary lists a "Certified Purchasing Manager" credential as preferred. [Microsoft posting 200066498](https://apply.careers.microsoft.com/careers/job/1970393557070157); also [research note 14](../../research/14-datacenter-capacity-procurement-hiring.md)
- Employer: most often 2 to 4 structured conversations of up to an hour; candidates may be asked how they would approach a role-related task; STAR(R) recommended; some roles add work samples. [Microsoft interview tips](https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips), as read in research note 14
- No report for this title was found. Microsoft supply chain reports (2014 to about 2021): four rounds, or a day-long "super day"; behavioral questions about a time things went badly and about implementing a new supply chain process; one data set problem; one logistics plan for launching a product line in new markets; one candidate said there were few supply chain case questions. [Glassdoor Microsoft supply chain manager](https://www.glassdoor.com/Interview/Microsoft-Supply-Chain-Manager-Interview-Questions-EI_IE1651.0,9_KO10,30.htm), [Glassdoor Microsoft supply chain](https://www.glassdoor.com/Interview/Microsoft-Supply-Chain-Interview-Questions-EI_IE1651.0,9_KO10,22.htm), [Glassdoor Microsoft supply chain management](https://www.glassdoor.com/Interview/Microsoft-Supply-Chain-Management-Interview-Questions-EI_IE1651.0,9_KO10,33.htm)
- Related Microsoft data center postings: a construction services category manager needs a construction supply chain background; sourcing roles own strategies for UPS systems, generators, switchgear and chillers and align deliveries with construction milestones. [Taro copy of the category manager posting](https://www.jointaro.com/jobs/microsoft/category-and-strategic-sourcing-manager-construction-services), [Skidding and modularization procurement posting](https://jobs.khoslaventures.com/companies/yammer/jobs/90723170-sr-procurement-manager-skidding-modularization)
- Practitioner guidance on consulting-style supply chain cases: no single structure; focus on the change in cost structure, the risk of disruption and the effect on the client's image; candidates are often asked to compute cost differences, NPV or ROI and risk-adjusted profit. [Auburn career center, reposted RocketBlocks article, 2022](https://career.auburn.edu/blog/2024/01/11/supply-chain-case-interviews/)

#### 1e. Supply Chain Specialist at an engineering and construction firm (procurement and subcontracts)
- Posting: simple purchase orders and construction subcontracts under moderate supervision; bidders' lists, prequalification and due diligence; bid packages, questions and addenda; commercial bid tabulations and award recommendations; change orders and amendments; pricing, contracting, negotiation and accounting; Microsoft 365, digital procurement and ERP; preferred "Working toward a professional credential such as CIPS or CPSM". [Bechtel posting 302202, saved copy](https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist)
- Procurement reports at the same employer: organizational skills; meeting or beating a deadline; a behavioral questionnaire on reacting to a short-notice project and on teamwork versus working alone. A contracts specialist report: how experience and schooling would help, handling stress, one hour with the supervisor and HR, some situational questions. [Glassdoor Bechtel](https://www.glassdoor.com/Interview/Bechtel-Interview-E2731-RVW1265431.htm), [Glassdoor Bechtel](https://www.glassdoor.ca/Interview/Bechtel-Interview-E2731-RVW16292805.htm)
- First round as pre-recorded video questions (HireVue) in at least three reports: Reston 2018 (video, then an HR phone screen, then the hiring manager), New York 2019 (five behavioral video questions), 2022 (video, then a technical interview). The employer's page for students and new graduates ends with a hiring manager interview about technical skills, capabilities and motivation. [Glassdoor Bechtel engineering](https://www.glassdoor.ie/Interview/Bechtel-Engineering-Interview-Questions-EI_IE2731.0,7_KO8,19.htm), [Glassdoor Bechtel](https://www.glassdoor.co.uk/Interview/Bechtel-Interview-E2731-RVW24421558.htm), [Bechtel hiring process](https://bechtel.com/about/life-at-bechtel/hiring-process)
- Proxy (Fluor contract administrator): handling difficult people and conflict with clients or contractors. [Glassdoor Fluor](https://clear.glassdoor.nl/Interview/Fluor-Interview-E262-RVW3769194.htm)

#### 1f. Logistics Analyst at an electrical products maker
- Posting: freight spend, accessorials, carrier performance, transportation RFQs and RFPs, KPI scorecards; advanced Excel required; Power BI, Tableau, SQL or Access preferred; TMS, ERP and freight audit systems. [Legrand posting 1695](https://iadugs.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/1695), as read in research note 14
- Another posting at the same employer (Logistics Project Analyst): 3 or more years; lead data-driven projects that identify, quantify and deliver cost savings. [Legrand iCIMS 9675](https://jobs-legrand.icims.com/jobs/9675/logistics-analyst/job)
- Reports at the same employer (various roles and countries): an analyst in Brazil got an Excel knowledge test from the manager (VLOOKUP and dynamic charts); another expected many data analysis questions; a sourcing specialist got situational what-would-you-do and general supply chain questions; a supply chain candidate prepared and presented a case on the day. [Glassdoor Legrand](https://www.glassdoor.com/Interview/Legrand-Interview-E10363-RVW27211669.htm), [Glassdoor Legrand](https://www.glassdoor.sg/Interview/Legrand-Interview-E10363-RVW99077527.htm), [Glassdoor Legrand](https://www.glassdoor.co.nz/Interview/Legrand-Interview-E10363-RVW96309892.htm), [Glassdoor Legrand](https://www.glassdoor.ie/Interview/Legrand-Interview-E10363-RVW102325412.htm)
- Logistics analysts elsewhere: an Excel test described as easy (logistics strategy analyst); an unplanned hands-on Excel task during the interview (NIKE); strengths and weaknesses, Excel experience and communication style (Home Depot); an open-ended savings analysis of a large data set, then a presentation to the general manager and hiring manager (C.H. Robinson senior logistics analyst); a 30-minute logistics case on two spreadsheets (L'Oréal, older report). [logistics strategy analyst](https://www.glassdoor.com/Interview/logistics-strategy-analyst-interview-questions-SRCH_KO0,26.htm), [NIKE](https://www.glassdoor.com.hk/Interview/NIKE-Logistics-Analyst-Interview-Questions-EI_IE1699.0,4_KO5,22.htm), [Home Depot](https://www.glassdoor.com/Interview/The-Home-Depot-Logistics-Analyst-Interview-Questions-EI_IE655.0,14_KO15,32.htm), [senior logistics analyst](https://www.glassdoor.com/Interview/senior-logistics-analyst-interview-questions-SRCH_KO0,24.htm), [L'Oréal](https://www.glassdoor.com/Interview/30-minutes-to-solve-a-logistics-case-study-on-two-excel-spreadsheet-documents-QTN_444566.htm)
- Supply chain analysts elsewhere: an Excel test after the recruiter screen (Medline); an Excel case in a five-round process, judged on assumptions and follow-up answers (Red Ventures); Excel questions on supply chain metrics and calculations (Wayfair operations analyst); reviewers watched the reasoning and the formulas used (Louis Vuitton); data cleaning, pivot tables, VLOOKUP or INDEX-MATCH, conditional formatting and charts (an Excel-focused interview page); cases on an apparent warehouse overstock and on where to expand (Glassdoor supply chain pages). [Medline guide](https://www.interviewquery.com/guides/medline-industries-supply-chain-analyst), [Red Ventures guide](https://www.interviewquery.com/guides/red-ventures-supply-chain-analyst), [Wayfair](https://static.glassdoor.com.ar/Interview/Wayfair-Operations-Analyst-Interview-Questions-EI_IE134525.0,7_KO8,26.htm), [Louis Vuitton](https://www.glassdoor.com.mx/Entrevista/Louis-Vuitton-Entrevista-E667150-RVW50441028.htm), [Excel-focused interview](https://www.glassdoor.com/Interview/Excel-focused-interview-testing-data-analysis-skills-through-practical-problems-data-cleaning-pivot-tables-VLOOKUP-INDEX-QTN_8583568.htm), [Glassdoor supply chain pages](https://clear.glassdoor.nl/Interview/supply-chain-interview-questions-SRCH_KO0,12_IP5.htm)
- A test vendor's question bank (not reports) includes a freight cost saving and what it traded away, and rebalancing a routing guide to cut cost without hurting service. [Testlify](https://testlify.com/logistics-analyst-interview-questions-to-ask-job-applicants/)

#### 1g. Logistics Planning Specialist at an AI cloud provider building data centers
- Posting (re-read 2026-12-23): collect hardware demand from project managers, data center teams, procurement and RMA, check it for completeness, and log changes with impact assessments; track company-managed shipments from pickup to warehouse or data center receipt (Taiwan to EMEA, Taiwan to US, APAC and inter-regional lanes); request ship dates and confirmations from OEM and ODM logistics teams for vendor-managed shipments; keep a rolling 2 to 8 week delivery forecast by site and week, published weekly, and compare forecast with actual arrivals with root causes; find gaps (no supply, late ETA, quantity mismatch, missing confirmation) and bring options to a weekly supply-demand review; keep dashboards and planning master data (lead times, sites, item families); advanced Excel "Pivot Tables, VLOOKUP/XLOOKUP"; ERP such as SAP, Oracle, NetSuite or Microsoft Dynamics; TMS, Project44, Jira; bonus: GPU infrastructure and freight, customs and trade compliance; no years or certifications stated. [Nebius posting via Greenhouse API](https://boards-api.greenhouse.io/v1/boards/nebius/jobs/5032878101)
- No logistics report at this employer or at CoreWeave was found. Reports for technical roles at this employer: recruiter screen, hiring manager, technical interview, another department head, onsite final; 5 weeks to 2 months; gaps of 2 to 3 weeks between rounds; coding tests for engineers. [Glassdoor Nebius technical project manager](https://clear.glassdoor.nl/Interview/Nebius-Technical-Project-Manager-Interview-Questions-EI_IE8479624.0,6_KO7,32.htm), [Glassdoor Nebius](https://www.glassdoor.com/Interview/Nebius-Interview-E8479624-RVW97827204.htm)
- A CoreWeave data center logistics posting names inventory accuracy, pick accuracy, dock-to-stock, order to "ready for install", chain of custody and audit readiness. [Built In copy](https://builtin.com/job/senior-manager-data-center-logistics-inventory/8908450)

#### 1h. Industrial Engineer at a semiconductor fab, new college grad
- Posting: Scheduling team within Industrial Engineering, front end; design, build and maintain manufacturing scheduling, dispatching, automation and analytics; analyze operational data to improve throughput, cycle time and equipment utilization; queue time and on-call named among duties; "Fundamental knowledge of SQL and at least one programming language such as C#, Python, JavaScript, TypeScript"; preferred statistics, Power BI or Tableau, simulation, optimization or manufacturing systems, and agentic AI. [Micron posting JR117455, saved copy](https://careers.micron.com/careers/job/45684583)
- Industrial engineer reports at the same employer: one conversational process with a manager round, a director round and an online assessment; one said the assessment checked analytical skills, lean principles and process improvement; others covered working under high pressure, conflict between departments, the division's projects and leadership; a 2015 HR phone screen asked about the biggest challenge in the current job. [Glassdoor Micron IE review](https://www.glassdoor.com.au/Interview/Micron-Technology-Interview-E1648-RVW98613660.htm), [Glassdoor Micron industrial engineer questions](https://static.glassdoor.sg/Interview/Micron-Technology-Industrial-Engineer-Interview-Questions-EI_IE1648.0,17_KO18,37.htm)
- Other engineers at the same employer: an online technical assessment of core engineering fundamentals, then one or two technical rounds with senior engineers; interview types reported as one-on-one 22%, group panel 14% and skills test 13% over 55 interviews (which job page this tally covers is not certain from the snippet); a third-party prep site says North American tracks use HackerRank, and the test it describes (aptitude, core computer science and coding) fits software roles more than industrial engineering. [Glassdoor Micron process engineer](https://static.glassdoor.it/Interview/Micron-Technology-Process-Engineer-Interview-Questions-EI_IE1648.0,17_KO18,34.htm), [techprep, third-party](https://www.techprep.app/companies/micron/rounds/online-assessment)
- Third-party summaries of the same employer's process: application, recruiter phone screen, hiring manager, then a panel or technical round; an average of 22 days for entry and mid-level roles. [The Interview Guys](https://blog.theinterviewguys.com/micron-technology-interview-questions/), [Zippia](https://www.zippia.com/answers/what-is-the-hiring-process-at-micron-technology)
- Proxy (Intel industrial engineer page, 13 questions from 11 reviews): explain step by step how to do capacity planning, how you verify data, project management tools and Gantt charts; format of personal questions, experiences, then a technical part. [Glassdoor Intel IE](https://www.glassdoor.sg/Interview/Intel-Corporation-Industrial-Engineer-Interview-Questions-EI_IE1519.0,17_KO18,37.htm)
- Proxy (Texas Instruments industrial engineer reports): courses taken as an IE student, how to find a bottleneck, how to prioritize time, teamwork, two technical what-would-you-do questions, STAR-type questions; an Industrial Systems Engineer process had one technical round, one HR round and one mixed round on site. [Glassdoor TI](https://www.glassdoor.co.in/Interview/Texas-Instruments-Interview-E651-RVW74546493.htm), [Glassdoor TI](https://www.glassdoor.co.uk/Interview/Texas-Instruments-Interview-E651-RVW54839572.htm)
- Proxy (GlobalFoundries): a phone round with several industrial engineers on IE tools, Excel, Visual Basic and simulation; another process had a one-hour presentation, then six one-on-one interviews; technical fab roles were asked about statistical process control and basic statistics. [Glassdoor GlobalFoundries](https://www.glassdoor.ie/Interview/GlobalFoundries-Interview-E229997-RVW10095610.htm), [Glassdoor GlobalFoundries](https://www.glassdoor.ca/Interview/GlobalFoundries-Interview-E229997-RVW450912.htm), [Glassdoor GlobalFoundries technology development](https://www.glassdoor.sg/Interview/GlobalFoundries-Engineer-Technology-Development-Interview-Questions-EI_IE229997.0,15_KO16,47.htm)
- Proxy (Samsung Austin Semiconductor; 330 interview ratings with difficulty marked average; many reports are for engineer roles in general, not industrial engineering): troubleshooting with an example, safety protocol, willingness to work overtime including weekends; a 20-minute phone call, then an hour-long panel with four senior engineers (August 2025 and other reports). [Glassdoor Samsung Austin](https://www.glassdoor.sg/Interview/Samsung-Austin-Semiconductor-Interview-E229652-RVW104369307.htm), [Glassdoor Samsung Austin overview](https://www.glassdoor.com.au/Interview/Samsung-Austin-Semiconductor-Interview-Questions-E229652.htm)
- Glassdoor's all-employer industrial engineer pages hold 5,828 questions; listed examples include line balancing, standard minute value and lean; time study, line balancing, takt time, throughput time and value stream mapping; and cycle time versus takt time versus lead time. These are not fab-specific. [Glassdoor IE questions](https://clear.glassdoor.nl/Interview/industrial-engineer-interview-questions-SRCH_KO0,19_IP559.htm), [Glassdoor IE questions](https://static.glassdoor.com.mx/Interview/industrial-engineer-interview-questions-SRCH_KO0,19_IP6.htm), [Glassdoor IE questions](https://static.glassdoor.es/Interview/industrial-engineer-interview-questions-SRCH_KO0,19_IP34.htm), [Glassdoor IE questions](https://static.glassdoor.es/Interview/industrial-engineer-interview-questions-SRCH_KO0,19_IP156.htm)

#### 1i. Data Center Capacity Analyst at a colocation provider
- Posting: space and power inventory, floor plans, electrical and mechanical drawings, capacity dashboards for product, sales engineering and management; AutoCAD, Revit, Tableau or Power BI; 3 to 5 years. [CoreSite posting](https://jobs.jobvite.com/coresite-careers/job/oLZEAfwI), as read in research note 14
- No capacity analyst report was found at CoreSite, Equinix, Digital Realty, QTS or Iron Mountain. CoreSite reports for other roles: a Denver process in November 2025 (role not named) asked how to handle job-relevant situations such as stakeholders with competing priorities; processes run recruiter screen, hiring manager call, and sometimes an on-site day with several departments; a 2019 site manager phone screen covered refrigeration cycles and electrical safety. [Glassdoor CoreSite program manager](https://www.glassdoor.ca/Interview/CoreSite-Program-Manager-Interview-Questions-EI_IE354579.0,8_KO9,24.htm), [Glassdoor CoreSite procurement manager](https://www.glassdoor.co.in/Interview/CoreSite-Procurement-Manager-Interview-Questions-EI_IE354579.0,8_KO9,28.htm)
- Closest match (DigitalOcean senior capacity planner, a cloud provider): the purpose and approach of 6-month, 18-month and 3-year capacity reviews, and experience with ARIMA models. [Glassdoor DigitalOcean](https://www.glassdoor.co.uk/Interview/DigitalOcean-Interview-E823482-RVW26332525.htm)
- Digital Realty: many questions on site-specific equipment (Phoenix, 2023, role not stated); an analyst was asked about IRR and NPV and how to read them. [Glassdoor Digital Realty](https://www.glassdoor.co.uk/Interview/Digital-Realty-Interview-E36929-RVW91998348.htm), [Glassdoor Digital Realty](https://www.glassdoor.ca/Interview/Digital-Realty-Interview-E36929-RVW12281910.htm)
- Equinix analyst processes range from a quick offer to HR interview, manager interview, case study and presentation, then in person; Equinix interviews overall rated 49.3% positive with difficulty 2.76 of 5; a 2019 Amsterdam report was situational, some technical. QTS overall 39.5% positive, difficulty 2.67, with a question on prior data center experience. [Glassdoor Equinix analyst](https://www.glassdoor.com/Interview/Equinix-Analyst-Interview-Questions-EI_IE11296.0,7_KO8,15.htm), [Glassdoor Equinix](https://www.glassdoor.com/Interview/Equinix-Interview-Questions-E11296.htm), [Glassdoor Equinix 2019](https://www.glassdoor.co.in/Interview/Equinix-Interview-E11296-RVW25444971.htm), [Glassdoor QTS](https://www.glassdoor.com/Interview/QTS-Interview-Questions-E293688.htm)
- A third-party data center guide lists capacity planning and procurement as a standard topic, with a sample answer that splits load about evenly across the A and B PDUs (power distribution units) and keeps each under 80% of its rated capacity. [dcgeeks, third-party](https://dcgeeks.com/data-center-engineer-interview-questions-2/)

### Inferences
- **1a Buyer, electronics**: expect the purchase order life cycle and open-order chasing, MRP and the shortage report in an ERP, supplier problems, one negotiation story, and possibly a short Excel task. The posting is for an entry purchasing role, so deep sourcing strategy is less likely than daily PO control.
- **1b Buyer, life sciences**: expect sourcing strategy (consolidation, dual sourcing, long-term agreements), spend and supplier performance analysis, MRP or forecast-based ordering, and how supplier changes are controlled in regulated manufacturing; probably three rounds with situation questions.
- **1c Procurement Agent, electrical contractor**: expect bid-phase procurement planning, scope leveling, reading specifications, BOMs and drawings, negotiation and lead times, plus a question about the construction industry. Reports suggest short, conversational processes.
- **1d Site Procurement Manager**: expect Microsoft's structured loop of 2 to 4 talks, scored answers in STAR(R) form, and at least one role task (for example a late long-lead item or a supplier scorecard decision). Microsoft supply chain reports are old, so treat their details as weak.
- **1e Supply Chain Specialist, E&C**: expect a pre-recorded behavioral video first, then a hiring manager talk on the bid cycle, POs and subcontracts, bid tabulation and change orders, with stories about deadlines and short-notice work.
- **1f Logistics Analyst**: the most test-heavy role type here. Expect an Excel test or hands-on Excel task, and possibly a freight savings case with a short presentation.
- **1g Logistics Planning Specialist**: expect questions on demand and supply tracking, a weekly forecast and gap handling, Excel (pivot tables and lookups) and ERP use; expect a slow, multi-stage process.
- **1h Industrial Engineer, fab**: expect project walk-throughs, IE basics (bottleneck, capacity planning, lean), data handling and probably SQL because the posting calls it critical, and possibly an online assessment; behavioral questions on pressure, conflict and schedule flexibility.
- **1i Capacity Analyst**: expect inventory accuracy, capacity forecasting, power basics at the level of the capacity stack, drawings and dashboards, and competing stakeholder priorities (sales versus engineering). A case with a presentation is possible.

### Gaps
- Glassdoor, Indeed and Reddit pages could not be opened (HTTP 403 and a blocked domain). All report content is from search snippets, which can merge or blur reports and rarely show dates.
- No report was found for the exact titles at the electronics buyer, life sciences buyer, electrical contractor, Microsoft site procurement, E&C supply chain specialist, AI cloud logistics planner or colocation capacity analyst employers. The Legrand Excel test report is for an analyst in Brazil, not the US logistics role.
- Interview stages are unknown for the electronics buyer, the electrical contractor, the US logistics analyst role, the AI cloud logistics planner and the capacity analyst.
- Whether the fab IE loop includes a SQL or coding screen is not documented in any report; the posting only makes it plausible.
- Whether Microsoft adds a work sample for site procurement is not known.
- Excel test length and tools are rarely stated (one 30-minute case; one test of about five questions).
- ISM and ASCM career resources added little: one ASCM page on digital interviews showed only a tip about camera height, and no ISM interview guide was found. [ASCM digital interview tips](https://www.ascm.org/ascm-insights/12-tips-for-acing-a-digital-interview)

## 2. How often each topic appears in candidate reports

### Takeaway
In about 60 reports and report-page summaries found (2013 to 2026, mostly for neighboring titles), the most frequent items are behavioral: past projects, conflict, pressure and deadlines, motivation, and a past challenge (4 to 6 reports each, medium). The most frequent technical item is an Excel test or hands-on Excel task (about 11 reports, medium). Negotiation is medium because Glassdoor's aggregate buyer page calls it the most common question. Everything else is weak (1 to 4 reports). Many topics the site teaches appear in no report at all: Incoterms, three-way match, EOQ, bid leveling, liquidated damages, OEE, PUE, redundancy and tiers.

### Cited Findings

Technical topics (sources are the reports cited in section 1):

| Topic | Reports that mention it | Which reports | Evidence |
|---|---|---|---|
| Excel test or hands-on Excel task (lookups, pivot tables, a data set) | about 11 | Control4 purchasing; ALDI procurement analyst; Legrand analyst (Brazil); logistics strategy analyst; NIKE; L'Oréal case on spreadsheets; Medline; Red Ventures; Wayfair; Louis Vuitton; Excel-focused interview page | Medium |
| Open-ended data case or a presentation | about 8 | C.H. Robinson; L'Oréal; Legrand case; Red Ventures; Glassdoor overstock and expansion cases (2); Microsoft data set and logistics plan; Equinix analyst; GlobalFoundries presentation | Medium overall, weak for any one target role |
| Negotiation (knowledge or story) | 1 report plus Glassdoor's aggregate statement | Kiewit; Glassdoor buyer page ("most common") | Medium |
| MRP, BOM, shortage report, SAP | 4 | Jabil (2); Thermo Fisher planner/buyer; purchasing agent page (SAP) | Weak, all manufacturing buyers |
| Supplier selection and finding suppliers | 3 | purchasing agent pages (2); Agilent supply manager | Weak |
| Supplier problems (unreliable supplier, old claims) | 3 | purchasing agent pages (2); Jabil scenarios | Weak |
| Purchasing process and documentation | 2 | Jabil; purchasing agent page | Weak |
| Forecasting methods | 2 | Thermo Fisher; DigitalOcean (ARIMA, review horizons) | Weak |
| Inventory level questions (overstock, working capital) | 1 report, 1 third-party guide | Glassdoor overstock case; Dataford | Weak |
| Freight savings or supply chain metrics | 2 | C.H. Robinson; Wayfair | Weak |
| Lean, process improvement, 5S, Six Sigma concepts | 3 | Micron IE; TTM quality and process engineers; Glassdoor IE lists | Weak |
| Bottleneck and capacity planning | 2 | TI; Intel | Weak |
| Takt time, line balancing, time study, cycle time versus takt | 3 listed questions | Glassdoor all-employer IE pages | Weak, not fab |
| Simulation | 1 | GlobalFoundries | Weak |
| SPC and basic statistics | 1 | GlobalFoundries technical roles | Weak |
| Data validation; project tools and Gantt charts | 1 each | Intel | Weak |
| Data center power, cooling or site equipment | 2 | CoreSite site manager 2019; Digital Realty Phoenix 2023 (role not stated) | Weak, no analyst or buyer report |
| Capacity review horizons and time-series models | 1 | DigitalOcean | Weak |
| Finance (NPV, IRR) | 1 | Digital Realty analyst | Weak |
| Incoterms, UCC FOB, three-way match, reorder point, EOQ, bid leveling or tabulation, liquidated damages, contract types, OFCI, freight class, PUE, redundancy, Uptime tiers, ASHRAE ranges, OEE | 0 | none found | No report |

Behavioral themes:

| Theme | Reports | Which reports | Evidence |
|---|---|---|---|
| Past projects and experience walk-through | about 6 | Micron; Thermo Fisher; Home Depot; Bechtel; TTM; TI | Medium |
| Conflict or a difficult stakeholder | about 5 | Micron; purchasing agent pages (Boeing); Fluor; CoreSite; Thermo Fisher | Medium |
| Pressure, stress, short notice, deadlines | about 5 | Micron; purchasing agent pages; Bechtel (3) | Medium |
| Motivation, goals, why this company, view of the industry | about 5 | TTM; Legrand; Kiewit (2); purchasing agent pages | Medium |
| A challenge, adversity or failure | about 4 | Micron 2015; purchasing agent pages; Microsoft; TTM | Medium |
| Negotiation story | see the technical table | Glassdoor buyer page; Kiewit | Medium |
| Overtime, weekends and schedule | 3 | Samsung Austin (2); TTM production | Weak, plant and fab roles |
| Process improvement | 2 | Microsoft; Micron | Weak |
| Teamwork versus working alone | 2 | Bechtel; TI | Weak |
| Prioritizing and organization | 2 | Bechtel; TI | Weak |
| Safety | 2 | purchasing agent page; Samsung Austin | Weak |
| Leadership | 1 | Micron | Weak |
| Prior experience in the industry (have you worked at a data center company?) | 1 | QTS | Weak |
| Cost savings story; late shipment story | 0 explicit | none found | No report (prep guides only) |

Formats:

| Format | Reports | Which reports | Evidence |
|---|---|---|---|
| Recruiter or HR screen, hiring manager, then panel or department head | about 8, plus an employer page | Agilent (2); Thermo Fisher; CoreSite; Nebius; Bechtel 2018; Kiewit; Micron (third-party); Microsoft's own page | Medium; strong for Microsoft |
| Pre-recorded video interview | 3 | Bechtel 2018, 2019, 2022 | Medium for that employer only |
| Panel interview | about 4 | Jabil; Samsung Austin; Micron tally; Kiewit | Medium |
| Presentation of a case or of own work | about 4 | GlobalFoundries; Legrand; C.H. Robinson; Equinix | Weak to medium |
| Online assessment | 2 | Micron IE; Micron engineers | Weak |
| Skills test or drug test at a plant | 2 | Jabil; Micron tally | Weak |
| Written exercise | 0 | none found | No report |

### Inferences
- Report frequency alone supports only a few More important tags: the Excel test, the five behavioral themes, and negotiation for buyers.
- For role-specific technical topics, the postings are stronger evidence than the reports. A tag rule that fits the evidence: **More important** if a topic has medium report evidence, or is a core duty in that role's posting and appears in at least one report for a similar title; **Less important** if only weak evidence or a secondary posting mention; **Can skip** if no report and no posting duty for that role.
- Topics with zero reports that the site teaches in depth (redundancy, tiers, ASHRAE ranges, PUE, EOQ, Incoterms, freight class) should drop to Less important or Can skip for most of these role types; section 4 gives the role-by-role tags.

### Gaps
- The sample is small and uneven: 9 target titles, about 25 employers, and many reports older than 2023.
- No source gives true frequencies (for example "x% of buyer interviews include an Excel test"). Glassdoor's question pages show counts of questions, not of topics.
- Counts come from merged snippets and could be off by one or two in either direction.
- One more buyer Excel test report (about late 2025) was found but left out of the notes and the count, because its page address quotes one of the test's questions.

## 3. Certifications: CPSM, CSCP, CPIM and Six Sigma Green Belt

### Takeaway
No report in the sample says an interviewer asked about a certification. Three of the nine target postings list one as preferred and none requires one; no target posting names a Six Sigma belt. Pay surveys from the certifying bodies report premiums of 8% to 20%, but those are the bodies' own numbers. For interview prep, certifications are Can skip as study material; one honest sentence is enough where a posting prefers one.

### Cited Findings
- Bechtel Supply Chain Specialist: preferred "Working toward a professional credential such as CIPS or CPSM". [Bechtel posting, saved copy](https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist)
- Agilent Procurement Buyer: CPSM or CSCP preferred, with SAP and regulated manufacturing. [Agilent posting, saved copy](https://agilent.wd5.myworkdayjobs.com/en-US/Agilent_Careers/job/US-CA-Santa-Clara/Procurement-Buyer---Genomics-Materials_4041210)
- Microsoft Site Procurement Manager: a "Certified Purchasing Manager" credential listed as preferred in the saved summary (raw wording not re-read). [Microsoft posting](https://apply.careers.microsoft.com/careers/job/1970393557070157)
- No certification named in the saved copies of the TTM, M.C. Dean, Legrand, Micron and CoreSite postings, or in the Nebius posting re-read on 2026-12-23; the fab IE posting prefers statistics, simulation and Power BI or Tableau instead. [Nebius posting](https://boards-api.greenhouse.io/v1/boards/nebius/jobs/5032878101), [Micron posting](https://careers.micron.com/careers/job/45684583)
- No report found in sections 1 and 2 mentions a certification question. Six Sigma appears only as a concept (TTM quality and process engineer reports; lean principles in a Micron IE assessment). [Glassdoor TTM process engineer](https://www.glassdoor.co.in/Interview/TTM-Technologies-Process-Engineer-Interview-Questions-EI_IE12135.0,16_KO17,33.htm), [Glassdoor Micron IE](https://static.glassdoor.sg/Interview/Micron-Technology-Industrial-Engineer-Interview-Questions-EI_IE1648.0,17_KO18,37.htm)
- ISM says CPSM holders earn 13% more on average than those without a certification, per its 2025 Salary Survey (a marketing page); its 2025 executive summary gives an average CPSM salary of $150,151; its 2022 survey put CPSM holders at $132,261, 21.7% above those with no certification (as summarized by search). [ISM CPSM page](https://www.ismworld.org/lp/set-yourself-apart-with-cpsm/), [ISM 2025 executive summary](https://www.ismworld.org/globalassets/pub/research-and-surveys/salary-survey/2025-salary-survey-executive.pdf), [ISM 2022 survey](https://westgeorgia.ismworld.org/globalassets/pub/docs/ism_2022-salary-survey-employee3.pdf)
- ASCM's 2025 salary report (more than 3,500 respondents): a 20% median salary increase for APICS certification holders; trade coverage of the same report gives 8% for one certification and 14% for two or more, names CPIM, CSCP and CLTD as bringing the highest benefit, and puts a bachelor's degree plus an APICS certification at a $100,000 median, 18% above a degree alone. [ASCM press release](https://www.ascm.org/globalassets/ascm_website_assets/docs/press-releases/5.20.2025-ascm-supply-chain-salary-and-career-report.pdf), [SupplyChain247](https://www.supplychain247.com/article/supply-chain-salaries-2025-ascm-report/ascm), [SCMR](https://www.scmr.com/article/supply-chain-careers-delivering-high-pay-purpose-in-a-shifting-economy)
- No systematic count of certifications in postings was found. Career-advice sites say procurement roles often list CPSM and manufacturers often list CPIM, without counts; a CPSM prep site claims CPSM appears in 60% more senior postings, with no data or method and a commercial interest. [Teal, purchasing manager certifications](https://www.tealhq.com/career-paths/purchasing-manager-certifications), [Course Careers, procurement credentials](https://coursecareers.com/blog-posts/how-procurement-credentials-validate-negotiation-vendor-and-sourcing-competency), [cpsmtest.com](https://cpsmtest.com/blog/cpsm-vs-alternatives)

### Inferences
- Tag certification study **Can skip** for all nine role types. Tag **Less important**: one sentence on what CPSM (ISM, procurement) and CSCP and CPIM (ASCM, supply chain and planning) are, for the three postings that prefer one, and an honest answer if asked ("not yet; here is what I know of the material").
- The Bechtel wording "working toward" suggests that a plan to start counts, which is an inference from the wording only.
- Six Sigma: teach the method (DMAIC, control charts) for the IE role, not the belt.

### Gaps
- How often interviewers ask about certifications could not be measured; the pages that would show it could not be read.
- The full ISM and ASCM survey reports are for members, so the premiums could not be checked against their tables, and both are the certifying bodies' own figures.

## 4. Site comparison: what to add, what to cut or tag Can skip, and the tag for each topic

### Takeaway
The site covers data center power, cooling and capacity in depth and the buying cycle well, which suits the capacity analyst and the data center procurement roles. For the fab industrial engineer it has only cycle time, tool qualification, tool states and one queueing model. It has nothing on MRP, negotiation technique, freight cost analysis or supply-demand planning, and only bid leveling and change orders from the construction bid and subcontract cycle. The most reported test, a hands-on Excel task, has reading and quizzes on the site but no timed practice. Power math and colocation lease terms are Can skip for every role type except the capacity analyst, and the cooling class tables are Can skip for all nine.

### Cited Findings
- The dc-capacity guide has seven sections: power chain and redundancy, cooling and efficiency, capacity and colocation terms, procurement and sourcing, lead times, inventory and logistics, Excel and SQL, and the interview. [dc-capacity.js](../../site/data/guide/dc-capacity.js)
- The pm guide adds vendors and contracts (RFI, RFP, RFQ, contract types, SOW, tradeoff evaluation, SLA credits, submittals, change orders, scorecards, single source), fab basics (process loop, cleanroom, tool qualification, x-factor, SEMI E10 states, yield), and pm-cost with "Utilization and waiting" and "Supply planning math" (MAPE, reorder point). [pm.js](../../site/data/guide/pm.js)
- Quiz items per topic: procurement 13, supply 13, vendors 9, capacity 13, power 12, cooling 11, fab 8, analysis 7, excel 9, cost 10, datacenter 14. Term cards: procurement 11, supply 13, vendors 13, capacity 22, fab 8, excel 2, analysis 5. Counted from [site/data/q](../../site/data/q/) and [site/data/t](../../site/data/t/) on 2026-12-23.
- 21 dc-capacity scenarios: 8 calculations (rack circuit, 2N sellable power, run-out date, PUE in dollars, reorder point, ten-year UPS cost, LTL density, back-scheduling), 3 judgment items, 5 single-answer items (weighted scorecard, late switchgear, which room first, invoice on hold, loss at sea), 2 ordering items and 3 written messages. [site/data/scen](../../site/data/scen/)
- 22 behavioral prompts for the role in 12 themes, including working with a vendor, saving money, a negotiation, safety, priorities under pressure and simplifying a process. [behavioral.js](../../site/data/behavioral.js)
- A word search of `site/data` on 2026-12-23 found no match for OEE, takt, Six Sigma, DMAIC, control chart, time study, line balancing, MRP (as a word), BATNA, purchase price variance, CPSM, CSCP, CPIM, Green Belt, subcontract, should-cost, inventory turns, days of supply or dock-to-stock; "Little's" appears once, in the system design guide only. [site/data](../../site/data/)
- The job entry `dc-capacity` matches titles including procure, buyer, supply, logistic, capacity and "industrial engineer", and its team interview round lists `vendors`, `dc-supply`, `dc-capacity`, `dc-power` and `dc-basics` as more, with `excel` as less. Its "sure" line says none of the eight employers publishes a test. [paths.js](../../site/data/paths.js)

### Inferences

#### Tags for what the site has now
Columns: BUY-E buyer, electronics; BUY-L buyer, life sciences; AGT procurement agent, electrical contractor; SPM site procurement manager, Microsoft; SCS supply chain specialist, E&C; LOG logistics analyst; LPS logistics planning specialist, AI cloud; IE industrial engineer, fab; CAP capacity analyst, colocation. M = More important, L = Less important, S = Can skip. Basis: section 2 counts first, then the posting duties in section 1.

| Site item | BUY-E | BUY-L | AGT | SPM | SCS | LOG | LPS | IE | CAP | Basis |
|---|---|---|---|---|---|---|---|---|---|---|
| dcc-power: the path from utility to rack, names of the gear | S | S | L | L | S | S | S | S | M | CAP posting names power inventory and electrical drawings; AGT and SPM buy this gear; no report asks power questions of these roles |
| dcc-power: kW, kVA, three-phase math, 80% rule | S | S | S | S | S | S | S | S | M | Only the capacity analyst sizes circuits |
| dcc-power: redundancy table, Uptime tiers | S | S | S | L | S | S | S | S | M | Zero reports |
| dcc-cooling: how heat leaves the hall, CRAH and CRAC | S | S | S | L | S | S | S | S | L | SPM sources chillers and CRAHs |
| dcc-cooling: ASHRAE class table, WUE, CUE | S | S | S | S | S | S | S | S | S | Zero reports; memorized ranges |
| dcc-cooling: PUE | S | S | S | S | S | S | S | S | L | Zero reports |
| dcc-capacity: capacity stack, stranded capacity, run-out and decision date | S | S | S | L | S | S | L | S | M | CAP posting; decision date logic also fits LPS |
| dcc-capacity: flat-rate and metered power, MRC and NRC | S | S | S | S | S | S | S | S | M | Colocation commercial basics |
| dcc-capacity: retail, wholesale, hyperscale, NNN, market vacancy | S | S | S | S | S | S | S | S | L | The vacancy figure is dated market trivia |
| dcc-proc: sourcing cycle, choosing RFI, RFQ or RFP, bid leveling, TCO | M | M | M | M | M | L | S | S | S | Postings for all buying roles; negotiation is reported |
| dcc-proc: purchase to pay, three-way match | M | M | L | M | L | L | L | S | S | BUY-E posting duties; zero reports |
| dcc-proc: OFCI | S | S | L | M | L | S | S | S | S | Owner-side data center buying |
| dcc-proc: change order, back charge, liquidated damages | L | L | M | M | M | S | S | S | S | Construction postings |
| dcc-proc: supplier scorecard | M | M | L | M | L | M | L | S | S | SPM posting; LOG uses carrier scorecards |
| dcc-supply: back-scheduling long-lead equipment | L | L | M | M | M | S | M | S | L | Construction and planning postings |
| dcc-supply: reorder point, safety stock, ABC, cycle counting | M | M | S | L | S | L | L | L | S | Manufacturing buyer reports on ordering methods |
| dcc-supply: EOQ formula | L | L | S | S | S | S | S | S | S | Zero reports |
| dcc-supply: Incoterms 2020 and UCC FOB | L | L | L | L | L | M | M | S | S | International lanes in LPS; freight in LOG |
| dcc-supply: LTL and FTL, accessorials | L | L | S | S | S | M | L | S | S | LOG posting |
| dcc-supply: NMFC freight class | S | S | S | S | S | L | S | S | S | Zero reports |
| dcc-supply: demurrage, detention, HTS codes, bill of lading | S | S | S | S | S | L | L | S | S | LPS customs bonus item |
| dcc-analysis: Excel | M | M | M | L | M | M | M | L | M | The most reported test |
| dcc-analysis: SQL | S | S | S | S | S | L | S | M | L | IE posting calls SQL critical; LOG lists it as preferred |
| dcc-analysis: working a scenario out loud | L | L | L | M | L | M | L | L | M | Microsoft asks role tasks; LOG and CAP cases |
| dcc-interview: published processes, STAR(R) | L | L | L | M | L | L | L | L | L | Only Microsoft publishes its process here |
| pm-vendors: RFI, RFP and RFQ | M | M | M | M | M | M | S | S | S | LOG posting names transportation RFQs and RFPs |
| pm-vendors: contract types (fixed price, cost reimbursable, T&M) | S | S | L | L | L | S | S | S | S | Construction only |
| pm-vendors: statement of work | S | S | L | L | M | S | S | S | S | SCS posting names scopes of work |
| pm-vendors: tradeoff evaluation | S | L | L | L | L | S | S | S | S | |
| pm-vendors: SLA credits worked example | S | S | S | S | S | S | S | S | L | Colocation SLAs only |
| pm-vendors: submittals, change orders, acceptance | S | S | M | M | M | S | S | S | S | Construction postings |
| pm-vendors: scorecards, late suppliers, single source | M | M | L | M | L | L | L | S | S | Supplier problems reported; dual sourcing in BUY-L posting |
| pm-vendors: FAR day counts (20-day change notice, 14-day comment period) | S | S | L | S | L | S | S | S | S | Federal projects only |
| pm-fab: tool qualification, cycle time, x-factor, SEMI E10 states | S | S | S | S | S | S | S | M | S | IE posting: throughput, cycle time, utilization |
| pm-fab: process loop, yield | S | S | S | S | S | S | S | L | S | |
| pm-fab: cleanroom class numbers, CMP detail | S | S | S | S | S | S | S | S | S | Trivia for an IE |
| pm-cost: utilization and waiting | S | S | S | S | S | S | S | M | S | Queueing drives fab cycle time |
| pm-cost: supply planning math (MAPE, reorder point) | L | L | S | S | S | L | M | L | L | LPS compares forecast with actual |
| reconcile: when two numbers disagree | L | L | S | S | S | L | L | L | L | Freight audit, invoice mismatch, inventory checks |
| Behavioral drill, 22 prompts | M | M | M | M | M | M | M | M | M | Behavioral themes are the best-evidenced items |

Scenario tags, compact: dcc-c01, dcc-c02 and dcc-c04 (circuit, 2N, PUE dollars) M for CAP, S for the rest. dcc-c03 run-out M for CAP, L for LPS. dcc-c05 reorder point M for both buyers. dcc-c06 UPS ten-year cost M for SPM and the buyers, L for AGT and SCS. dcc-c07 LTL density L for LOG. dcc-c08 back-scheduling M for AGT, SPM, SCS and LPS. dcc-j01 M for CAP; dcc-j02 M for the buyers and SPM; dcc-j03 L for all. dcc-m01 scorecard M for the buyers and SPM, L for LOG; dcc-m02 late switchgear M for SPM and AGT, L for the buyers; dcc-m03 M for CAP; dcc-m04 invoice on hold M for BUY-E; dcc-m05 loss at sea L for LOG, LPS and the buyers. dcc-r01 sourcing order M for the buyers, AGT and SCS; dcc-r02 late delivery M for the buyers, SPM and LPS. dcc-w01 late shipment email M for the buyers, SPM and LPS; dcc-w02 M for CAP; dcc-w03 supplier recommendation M for the buyers, SPM and SCS.

#### What to add, in order of evidence and reach
1. **Timed Excel test practice** (M for all but SPM and IE, where L; medium evidence, about 11 reports). A practice workbook and a one-page method: exact lookups with missing keys, SUMIFS, a pivot table by two fields, sorting and ranking, cleaning text and dates, one chart, and saying each step out loud. The content exists in `ana-excel` and `dcc-analysis`; the timed format does not.
2. **Negotiating with a supplier** (M for both buyers, AGT, SPM, SCS; medium). Draft 1 in section 5.
3. **MRP, shortages and expediting** (M for both buyers; weak to medium). Draft 2.
4. **Construction procurement: bids, tabulation and subcontracts** (M for AGT, SCS, SPM; postings strong, reports weak). Draft 3.
5. **Freight cost analysis and carrier performance** (M for LOG; posting strong, reports weak to medium). Draft 4.
6. **Matching demand and supply with a rolling delivery forecast** (M for LPS; posting strong, no reports). Draft 5.
7. **Fab capacity planning and bottlenecks** (M for IE; weak reports, posting strong). Draft 6.
8. **Dispatching and queue-time limits** (M for IE; posting strong, no reports). Draft 7.
9. **Lean, Six Sigma and SPC basics, with OEE and takt** (M for IE; L for both buyers at manufacturers; weak). Draft 8.
10. **Capacity forecasting, drawings and dashboards** (M for CAP; posting strong, one report). Draft 9.
11. **Supplier controls in regulated manufacturing** (M for BUY-L only; posting-based). Draft 10.
12. **ITAR term cards for the electronics buyer** (L; posting only): US person, foreign person, and the rule that releasing technical data to a foreign person in the US counts as an export. Source: [eCFR 22 CFR part 120 subpart C](https://www.ecfr.gov/current/title-22/chapter-I/subchapter-M/part-120/subpart-C) (corrected 2026-12-24, it read subpart B); section numbers changed in a reorganization, so cite the current eCFR text.
13. **Behavioral prompts to add** (L to M): a supplier or carrier let you down and what you did (closest reported theme: an unreliable supplier); schedule flexibility with overtime, weekends and on-call (Samsung Austin reports, the fab posting's on-call duty, TTM production reports); why this industry, what you know about it, and any experience in it (Kiewit's construction industry question; QTS's question on prior data center work). A short-notice project (Bechtel) fits the existing theme "Priorities under pressure".
14. **paths.js**: the `dc-capacity` job family now gathers nine role types whose interviews differ. Either split it (buying, construction procurement, logistics, fab industrial engineering, data center capacity) or give each round title-specific more and less lists. The IE path should lead with `fab`, `sql` and the new IE subjects, not `dc-power`. Update the "sure" text: reports at other employers show Excel tests (medium), pre-recorded video at Bechtel and an online assessment at Micron (weak).

#### What to cut or tag Can skip
- For every role type except CAP, SPM and AGT: all of dcc-power and dcc-cooling. AGT keeps only the names of the gear in the power path, and SPM keeps those names and how heat leaves the hall (both Less important).
- For all nine: the ASHRAE class tables, WUE and CUE, cleanroom class numbers, the market vacancy figure, the EOQ formula (keep one line for buyers), and the FAR day counts (L only for AGT and SCS when the project is federal).
- For all but CAP: SLA credit bands and colocation lease types.
- For all but IE: the whole of pm-fab.

### Gaps
- The tags rest on weak report evidence for most technical topics and lean on posting duties, as section 2 explains.
- Whether the electronics buyer or the life sciences buyer imports material (which would raise Incoterms and HTS) is not stated in the postings.
- Whether the electrical contractor and E&C projects are federal (which would raise FAR clauses) varies by project and is not stated.

## 5. Drafts for topics that should be More important and are missing

### Takeaway
Ten drafts follow, one per missing topic tagged More important for at least one role type. Each has a 60-second spoken answer (120 to 150 words, counted), 4 to 8 key terms with one-line definitions and their sources, and a 5-line summary. The answers use "I would" where a candidate may not have done the work. Facts in the drafts come from the sources listed under Cited Findings; anything not verified is listed under Gaps.

### Cited Findings
- Negotiation terms: BATNA is "the true measure by which you should judge any proposed agreement"; the reservation price is the walk-away point derived from the BATNA, for a buyer the highest price they would pay; a ZOPA exists when both sides prefer some set of outcomes to an impasse, and non-price issues can be part of it. [PON, BATNA](https://www.pon.harvard.edu/tag/batna), [PON, reservation price](https://www.pon.harvard.edu/tag/reservation-price/)
- MRP: net requirements are gross requirements minus projected on-hand inventory minus scheduled receipts; the planned order release is offset from the planned receipt by the lead time (for example, 200 units needed in week 6 with a 2-week lead time are released in week 4). [MIT OCW 2.854 MRP notes](https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf), [University of Houston MRP notes](https://www.bauer.uh.edu/egardner/3301H%20Operations%20Management/OM%20Text/4MRP-1.pdf), [Wikiversity MRP](https://en.wikiversity.org/wiki/Materials_Requirements_Planning)
- Construction terms: in federal fixed-price construction, payment is made in full when progress is satisfactory, and the contracting officer may retain up to 10% of a payment while progress is unsatisfactory; performance and payment bonds are required on federal construction contracts above $150,000, and the contractor must furnish them before a notice to proceed or the start of work. [FAR 52.232-5](https://www.acquisition.gov/far/52.232-5), [FAR 28.102-1](https://www.acquisition.gov/far/28.102-1). The contractor must describe any deviation in its shop drawings in writing, and approval does not relieve it of errors it did not disclose (the site's pm-vendors text, citing FAR 52.236-21, which was not reopened this session). [pm-vendors](../../site/data/guide/pm.js), [FAR 52.236-21](https://www.acquisition.gov/far/52.236-21)
- Freight terms: a routing guide is a shipper's ordered list of carriers per lane, built from the carriers that answered its freight RFP; a tender is the load offer to a carrier, and primary acceptance is the share of tenders the lane's primary carrier accepts; RXO calls 90% the industry standard; when the guide is exhausted, the shipper buys on the spot market. [RXO routing guide](https://rxo.com/resources/shipper/freight-routing-guide/), [arXiv 2108.07348](https://arxiv.org/pdf/2108.07348v1); LTL usually carries 1 to 6 pallets [NMFTA](https://nmfta.org/ltl-vs-full-truckload-shipping-whats-the-difference/); NMFC class runs from 50 to 500 and is set by density, handling, stowability and liability [NMFTA](https://help.nmfta.org/hc/en-us/articles/38930897853851-Classification-FAQ-What-is-a-freight-class); accessorials are charges for extra services such as liftgate and inside delivery [Old Dominion, via research note 14](https://odfl.com/us/en/resources/freight-knowledge/odfl-blog/what-your-accessorial-charges-mean.html)
- Forecast accuracy: MAPE and other accuracy measures. [Forecasting: Principles and Practice, 3rd ed., accuracy](https://otexts.com/fpp3/accuracy.html)
- Fab terms: x-factor is actual cycle time over theoretical cycle time, and utilization hurts cycle time sharply above about 85% [INFICON, three drivers](https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time); a single-path operation runs on only one qualified tool [INFICON, tool qualification](https://www.inficon.com/en/news/the-impact-of-tool-qualification-on-cycle-time); SEMI E10 states and uptime formulas [INFICON, availability](https://www.inficon.com/en/news/what-do-we-mean-when-we-refer-to-tool-availability); Little's Law relates average items in a system to arrival rate times average time in system, for long-run averages [Little, 2011](https://people.cs.umass.edu/~emery/classes/cmpsci691st/readings/OS/Littles-Law-50-Years-Later.pdf)
- Dispatching: FabTime's dispatch module orders qualified lots at each tool by site-chosen logic, with Priority-FIFO and critical ratio as standard rules and factors such as downstream batch efficiency and due date [FabTime dispatch](https://www.inficon.com/en/products/intelligent-manufacturing-systems/fabtime-dispatch); critical ratio is time remaining until the due date divided by the expected time to finish, and fabs commonly combine heuristics in a hierarchy [arXiv 2505.11135](https://arxiv.org/pdf/2505.11135); a FabTime simulation found critical ratio caused WIP bubbles when many lots started late (2014 newsletter, as summarized) [FabTime newsletter](https://www.inficon.com/media/11379/download/FabTimeNewsletter15.01.pdf); a queue-time limit is a maximum wait before the next process, and a schedule change should keep downstream queues inside their limits [SEMI blog](https://www.semi.org/en/blogs/where-fab-cycle-time-really-goes-scheduling-around-the-bottleneck-tools-in-high-mix-wafer-fabs)
- Quality terms: DMAIC phases, with Control establishing mistake-proofing, long-term measurement and reaction plans, and DMAIC suited to incremental improvement of an existing process [ASQ DMAIC](https://asq.org/quality-resources/dmaic); control limits show whether a process is in statistical control and specification limits whether the product will work; the basic Shewhart rule flags a point beyond 3 sigma, with a false alarm about once every 370 points [NIST handbook](https://itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm); OEE multiplies availability, performance and quality [IBM](https://www.ibm.com/think/topics/oee), [Wikipedia](https://en.wikipedia.org/wiki/Overall_equipment_effectiveness); takt time is available production time divided by customer demand, 480 minutes and 240 units giving 2 minutes [LEI lexicon](https://www.lean.org/lexicon-terms/takt-time/)
- Capacity terms: a single-line diagram is a simplified drawing of a power system in which one line stands for several conductors and standard symbols show breakers, transformers and switchgear [Vertiv](https://www.vertiv.com/en-us/about/news-and-insights/articles/educational-articles/what-is-a-single-line-diagram/), [Wikipedia](https://en.wikipedia.org/wiki/One-line_diagram); sellable capacity, stranded capacity and the decision date as taught on the site [dc-capacity.js](../../site/data/guide/dc-capacity.js); ARIMA models [FPP3, ARIMA chapter, not opened this session](https://otexts.com/fpp3/arima.html)
- Regulated purchasing: QMSR effective 2026-02-02, incorporating ISO 13485:2016; supplier audit records reviewable; FDA neither requires nor issues ISO 13485 certificates, and a certificate does not exempt a maker from inspection. [FDA QMSR](https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-system-qs-regulationmedical-device-good-manufacturing-practices), [FDA QMSR FAQ](https://www.fda.gov/medical-devices/quality-management-system-regulation-qmsr/quality-management-system-regulation-frequently-asked-questions); single sources carry risk because there is no quick alternative [GAO-17-768](https://www.gao.gov/products/gao-17-768)

### Inferences

#### Draft 1. Negotiating with a supplier
For: both buyers, procurement agent, site procurement manager, supply chain specialist. Tag: More important. Evidence: medium (Glassdoor's buyer page; Kiewit; negotiation named in the Bechtel, M.C. Dean and Microsoft postings).

Spoken answer (60 seconds, 140 words):
> I would prepare before the call. First I write down three things: my target price, my walk-away point, and my best alternative if we do not agree, such as a second qualified supplier. Then I gather the facts: the other bids, what we paid before, the market price of the main material, and a rough breakdown of what the part should cost. I also list what the supplier may value besides price, such as a longer agreement, a reliable forecast, faster payment or fewer changes. In the meeting I ask questions first, then I trade: I give something only when I get something back, for example a two-year volume commitment for a lower price and a fixed lead time. I compare offers on total cost, not unit price alone, and I confirm every agreed point in writing the same day.

Key terms:
- **BATNA**: your best alternative to a negotiated agreement; the measure you judge every offer against. [PON](https://www.pon.harvard.edu/tag/batna)
- **Reservation price (walk-away point)**: the worst deal you will still accept; for a buyer, the highest price you would pay; it comes from your BATNA. [PON](https://www.pon.harvard.edu/tag/reservation-price/)
- **ZOPA**: the zone of possible agreement, the outcomes both sides prefer to no deal; it can include terms other than price. [PON](https://www.pon.harvard.edu/tag/batna)
- **Total cost of ownership (TCO)**: price plus freight, installation, energy, maintenance and end of life. [dcc-proc](../../site/data/guide/dc-capacity.js)
- **Bid leveling**: adjusting bids to the same scope (freight, startup, spares, warranty, exceptions) before comparing them. [dcc-proc](../../site/data/guide/dc-capacity.js)
- **Single source**: only one supplier or facility can deliver, so there is no quick alternative and your BATNA is weak. [GAO-17-768](https://www.gao.gov/products/gao-17-768)

Summary:
1. Before the call, write down your target, your walk-away point and your BATNA.
2. Bring facts: other bids, past prices, the market price of the main material, a cost breakdown.
3. Ask first, then trade: give something only when you get something back.
4. Negotiate total cost, lead time and terms, not unit price alone.
5. Confirm every agreed point in writing the same day.

#### Draft 2. MRP, shortages and expediting
For: buyer, electronics; buyer, life sciences. Tag: More important for both buyers, Less important for the other role types. Evidence: weak to medium (Jabil reports, Thermo Fisher planner/buyer, SAP asked; the electronics buyer posting's duties are open orders, receiving matches and price mismatches).

Spoken answer (60 seconds, 148 words):
> MRP starts from the build plan. It breaks each product's bill of materials down into parts, subtracts what is on hand and already on order, and what is left is the net requirement. Then it offsets by the lead time, so a part needed in week 6 with a two-week lead time becomes a planned order in week 4. The buyer turns those planned orders into purchase orders and gets the supplier to confirm a date. Each day I would work the shortage report and the open order report: which orders are past due, which confirmed dates are later than the need date, and which part will stop a line first. For that part I would call the supplier, ask for a partial shipment or faster freight, check approved alternate parts, and tell planning the real date early, so they can change the schedule before the line stops.

Key terms:
- **MRP (material requirements planning)**: works out what to order and when from the build plan, the bill of materials, stock and lead times. [MIT OCW](https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf)
- **Bill of materials (BOM)**: the list of parts and quantities that make one unit; MRP multiplies it by the build plan. [MIT OCW](https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf)
- **Net requirement**: gross requirement minus projected stock on hand minus scheduled receipts. [University of Houston notes](https://www.bauer.uh.edu/egardner/3301H%20Operations%20Management/OM%20Text/4MRP-1.pdf)
- **Scheduled receipt**: an order already placed and expected to arrive; MRP counts it before planning a new order. [Wikiversity](https://en.wikiversity.org/wiki/Materials_Requirements_Planning)
- **Planned order release**: the date to place the order, which is the need date minus the lead time. [Wikiversity](https://en.wikiversity.org/wiki/Materials_Requirements_Planning)
- **Shortage report**: the ERP list of parts whose supply does not cover demand; a buyer report names it as a daily tool. [Glassdoor Jabil](https://www.glassdoor.com/Interview/Jabil-Interview-E2330-RVW93152259.htm)
- **Three-way match**: pay only when the purchase order, the receiving record and the invoice agree. [dcc-proc](../../site/data/guide/dc-capacity.js)

Summary:
1. MRP turns the build plan into part needs through the bill of materials.
2. Net requirement = gross need minus stock on hand minus open orders.
3. Order date = need date minus lead time.
4. Work the shortage and past-due reports daily, starting with the part that stops a line first.
5. Tell planning the real date early, and offer partial shipments, faster freight or an approved alternate.

#### Draft 3. Construction procurement: bids, tabulation and subcontracts
For: procurement agent, supply chain specialist, site procurement manager. Tag: More important. Evidence: postings strong (bid cycle, tabulation and subcontracts in the E&C posting; scope leveling and procurement plans in the contractor posting; RFI, RFP, change orders and supplier audits in the Microsoft posting); reports weak (Kiewit materials and laydown yard managers, negotiation).

Spoken answer (60 seconds, 150 words):
> It starts with the requisition from engineering: the specification, the drawings, the quantities and the date the material must be on site. I would back-schedule from that date to find the latest order date. Next I build a bidders' list and prequalify each company on capacity, safety record, financial health and past work. The bid package goes out with the scope, the commercial terms and a due date, and every question and answer goes to all bidders as an addendum, so everyone prices the same thing. When bids come back, I build a commercial bid tabulation: I level each bid to the same scope, list exclusions and exceptions, add missing costs such as freight, and compare total cost and schedule. Then I write a short award recommendation for approval. After award, I issue the purchase order or subcontract, track submittals and deliveries, and accept changes only through written change orders.

Key terms:
- **Bidders' list and prequalification**: the companies invited to bid, checked first with prequalification and due diligence information. [Bechtel posting](https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist)
- **Addendum**: a written change or answer sent to all bidders before bids are due; the E&C posting names "Q&A and addenda" in the bid cycle. [Bechtel posting](https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist)
- **Commercial bid tabulation**: a side-by-side table of bids leveled to the same scope, which supports the award recommendation. [Bechtel posting](https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist), [dcc-proc](../../site/data/guide/dc-capacity.js)
- **Scope leveling**: comparing quotes line by line so they cover the same scope. [M.C. Dean posting](https://mcdean.dejobs.org/tysons-va/procurement-agent-2/7B5F0338F43D4F2BB05426C9F86EF0AA/job/)
- **Retainage**: part of a progress payment held back; in federal fixed-price construction, up to 10% may be retained while progress is unsatisfactory. [FAR 52.232-5](https://www.acquisition.gov/far/52.232-5)
- **Performance and payment bonds**: surety bonds required on federal construction contracts above $150,000, furnished before work starts. [FAR 28.102-1](https://www.acquisition.gov/far/28.102-1)
- **Submittal**: shop drawings and data that show how the contractor will meet the specification; approval does not excuse a deviation the contractor did not disclose in writing. [pm-vendors](../../site/data/guide/pm.js), citing [FAR 52.236-21](https://www.acquisition.gov/far/52.236-21)
- **Change order**: a written change to scope, price or schedule, agreed before the work is done. [pm-vendors](../../site/data/guide/pm.js)

Summary:
1. Back-schedule from the on-site date to the latest order date.
2. Prequalify bidders, send one bid package, and answer questions to all bidders by addendum.
3. Level the bids to the same scope, list exclusions, and compare total cost and schedule.
4. Recommend the award in writing, then issue the PO or subcontract.
5. After award: submittals, delivery tracking, written change orders, retainage and closeout.

#### Draft 4. Freight cost analysis and carrier performance
For: logistics analyst. Tag: More important for LOG, Less important for LPS and the buyers. Evidence: posting strong (freight spend, accessorials, carrier performance, transportation bids, KPI scorecards, freight audit); reports weak to medium (C.H. Robinson savings case; Wayfair metrics; Excel tests across logistics reports).

Spoken answer (60 seconds, 145 words):
> I would start with one clean table of a year of shipments: lane, mode, carrier, weight, pallets, linehaul, fuel and each accessorial charge. I would check it against the freight invoices first, because duplicate or wrong charges are the quickest savings. Then I break the spend down by lane, carrier and mode, and per pound or per pallet, so similar lanes can be compared. I look for three patterns: many small LTL shipments on one lane that could ride together as a truckload, accessorials such as liftgate or redelivery that repeat at the same customers, and lanes that cost much more than similar lanes. I also check service on a carrier scorecard: on-time pickup and delivery, claims, and how often the primary carrier accepts our loads. Each saving gets a dollar estimate and a service risk, so a cheaper rate does not buy late deliveries.

Key terms:
- **LTL and FTL**: less-than-truckload shares a trailer and usually moves 1 to 6 pallets; full truckload is one shipper's trailer. [NMFTA](https://nmfta.org/ltl-vs-full-truckload-shipping-whats-the-difference/)
- **Accessorial charge**: a fee beyond the linehaul rate for extra service such as liftgate, inside delivery or an appointment. [Old Dominion](https://odfl.com/us/en/resources/freight-knowledge/odfl-blog/what-your-accessorial-charges-mean.html)
- **Routing guide**: the shipper's ordered list of carriers for each lane, primary first, built from a freight bid. [RXO](https://rxo.com/resources/shipper/freight-routing-guide/), [arXiv 2108.07348](https://arxiv.org/pdf/2108.07348v1)
- **Tender and primary acceptance rate**: a tender is a load offer to a carrier; the acceptance rate is the share the lane's primary carrier accepts (RXO calls 90% standard). [RXO](https://rxo.com/resources/shipper/freight-routing-guide/)
- **Spot market**: buying one load at the day's market price when the routing guide runs out of carriers. [arXiv 2108.07348](https://arxiv.org/pdf/2108.07348v1)
- **Freight class**: NMFC class 50 to 500, set by density, handling, stowability and liability; it drives the LTL rate. [NMFTA](https://help.nmfta.org/hc/en-us/articles/38930897853851-Classification-FAQ-What-is-a-freight-class)
- **Freight audit**: checking carrier invoices against agreed rates before payment; the logistics posting names freight audit systems. [Legrand posting](https://iadugs.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/1695)

Summary:
1. Build one clean shipment table and check it against the invoices first.
2. Break spend down by lane, carrier and mode, and per pound or per pallet.
3. Look for consolidation, repeated accessorials, and lanes priced far above similar lanes.
4. Score carriers on on-time pickup and delivery, claims and tender acceptance.
5. Give each saving a dollar figure and a service risk.

#### Draft 5. Matching demand and supply with a rolling delivery forecast
For: logistics planning specialist. Tag: More important for LPS, Less important for SPM and CAP. Evidence: posting strong; no reports (weak).

Spoken answer (60 seconds, 150 words):
> I would keep one plan that joins demand and supply. On the demand side, I collect what each project needs by site, item and need date, check that it is complete, and log every change with its impact. On the supply side, I track each shipment from pickup to receipt with an ETA from the forwarder or the vendor, and I chase missing confirmations. Each week I publish a rolling forecast by site and week for the next two to eight weeks. Then I compare last week's forecast with what arrived and record the cause of each miss, such as a customs hold, a late vendor ship date or a wrong quantity. I sort the gaps into no supply, late ETA, quantity mismatch and missing confirmation. For the weekly review I bring options for each gap, each with a date and an owner, and I track them until they close.

Key terms:
- **Rolling forecast**: a forecast republished on a fixed cycle that always covers the same distance ahead, here 2 to 8 weeks by site and week. [Nebius posting](https://boards-api.greenhouse.io/v1/boards/nebius/jobs/5032878101)
- **ETA**: the estimated arrival time from the carrier, forwarder or tracking tool; the posting asks for ETAs and delays to be gathered and at-risk shipments flagged. [Nebius posting](https://boards-api.greenhouse.io/v1/boards/nebius/jobs/5032878101)
- **Vendor-managed shipment**: a shipment arranged by the OEM or ODM; the planner requests ship dates and delivery confirmations and escalates overdue ones. [Nebius posting](https://boards-api.greenhouse.io/v1/boards/nebius/jobs/5032878101)
- **Supply gap**: demand not covered by supply; the posting's four kinds are no supply, late ETA, quantity mismatch and missing confirmation. [Nebius posting](https://boards-api.greenhouse.io/v1/boards/nebius/jobs/5032878101)
- **Forecast accuracy (MAPE)**: the mean absolute percentage error between forecast and actual. [FPP3](https://otexts.com/fpp3/accuracy.html)
- **Planning master data**: the lead times, sites and item families the plan depends on; wrong master data makes every forecast wrong. [Nebius posting](https://boards-api.greenhouse.io/v1/boards/nebius/jobs/5032878101)

Summary:
1. One plan joins demand (site, item, need date) and supply (shipment, ETA).
2. Publish a rolling 2 to 8 week forecast by site and week, every week.
3. Compare the forecast with arrivals and record the cause of each miss.
4. Sort gaps into no supply, late ETA, quantity mismatch and missing confirmation.
5. Bring options with owners and dates to the weekly review, and track them until they close.

#### Draft 6. Fab capacity planning and bottlenecks
For: industrial engineer, fab. Tag: More important. Evidence: weak reports (Intel capacity planning step by step; TI bottleneck), posting strong (throughput, cycle time, equipment utilization).

Spoken answer (60 seconds, 138 words):
> I would start with demand: wafer starts per week for each product, and how many times each product visits this tool group. Each visit has a process time from the recipe. Demand times process time gives the hours of work needed each week. Then I work out the hours each tool can really give: 168 hours, minus planned maintenance, unplanned downtime and setups, from the equipment state records. Tools needed equals hours needed divided by available hours per tool, rounded up. I would not plan to 100 percent, because cycle time rises steeply at high utilization, so I set a target below that and check it with the x-factor. The tool group with the highest planned utilization is the bottleneck. Last, I check qualification: a tool counts for a recipe only if it is qualified to run it.

Key terms:
- **Utilization**: the share of available time a tool is busy; above about 85%, cycle time rises sharply. [INFICON](https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time)
- **X-factor**: actual cycle time divided by theoretical cycle time; 10 means a lot spends ten times its processing time at the step. [INFICON](https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time)
- **Little's Law**: average WIP = throughput × average cycle time, for long-run averages of a stable line; more WIP at the same output means longer cycle time. [Little, 2011](https://people.cs.umass.edu/~emery/classes/cmpsci691st/readings/OS/Littles-Law-50-Years-Later.pdf)
- **Tool qualification and single-path operation**: a tool counts for a recipe only once qualified; an operation with one qualified tool has no backup path. [INFICON](https://www.inficon.com/en/news/the-impact-of-tool-qualification-on-cycle-time)
- **SEMI E10 states**: productive, standby, engineering, scheduled down, unscheduled down and non-scheduled time, the basis for available hours. [INFICON](https://www.inficon.com/en/news/what-do-we-mean-when-we-refer-to-tool-availability)
- **Bottleneck**: the resource with the highest utilization, which limits the line's output (standard definition; see Gaps).

Summary:
1. Hours needed = wafer starts × visits × process time per visit.
2. Hours available per tool = calendar time minus planned and unplanned downtime and setups.
3. Tools needed = hours needed ÷ available hours per tool, rounded up, at a target below 100% utilization.
4. The highest planned utilization is the bottleneck; count only qualified tools.
5. Check with Little's Law and the x-factor: more WIP at the same output only adds waiting.

#### Draft 7. Dispatching and queue-time limits
For: industrial engineer, fab (scheduling team). Tag: More important. Evidence: posting strong (scheduling, dispatching, queue time, cycle time); no reports (weak).

Spoken answer (60 seconds, 148 words):
> Dispatching decides which lot a tool runs next when several lots are waiting. A simple rule is first in, first out within priority classes. Critical ratio divides the time left until a lot's due date by the processing time it still needs, so a lot with a ratio below 1 is behind schedule and goes first. Fabs often combine rules in layers, for example priority lots first, then lots close to a queue-time limit, then critical ratio, and batch tools also weigh how full the batch is. A queue-time limit is the longest a lot may wait before its next step, so a change in one area must keep the queues after it inside their limits. Before changing a rule, I would test it on past data or in a simulation. After the change, I would watch cycle time, on-time delivery, queue-time misses and output at the bottleneck.

Key terms:
- **Dispatching rule**: the logic that orders the qualified lots waiting at a tool; Priority-FIFO and critical ratio are standard choices. [FabTime dispatch](https://www.inficon.com/en/products/intelligent-manufacturing-systems/fabtime-dispatch)
- **Priority-FIFO**: first in, first out within each priority class. [FabTime dispatch](https://www.inficon.com/en/products/intelligent-manufacturing-systems/fabtime-dispatch)
- **Critical ratio**: time remaining until the due date ÷ expected time to finish the lot; below 1 means the lot will be late at its current pace. [arXiv 2505.11135](https://arxiv.org/pdf/2505.11135)
- **Queue-time (Q-time) limit**: the maximum wait allowed before a lot's next process step. [SEMI blog](https://www.semi.org/en/blogs/where-fab-cycle-time-really-goes-scheduling-around-the-bottleneck-tools-in-high-mix-wafer-fabs)
- **WIP bubble**: a pile-up of lots in one part of the line; a FabTime simulation saw critical ratio cause them when many lots started late. [FabTime newsletter](https://www.inficon.com/media/11379/download/FabTimeNewsletter15.01.pdf)
- **Reentrant flow**: a lot returns to the same tool groups many times along its route, because chips are built by repeating one loop (deposit, coat, expose, etch) layer after layer, as pm-fab describes. [pm-fab](../../site/data/guide/pm.js)

Summary:
1. Dispatching picks the next lot at a tool.
2. Priority-FIFO is the simple rule; critical ratio = time to due date ÷ time still needed.
3. Fabs layer rules: priority, queue-time risk, due date, batch fullness.
4. A queue-time limit caps the wait before the next step; check downstream queues after any change.
5. Test a rule on history or in simulation, then watch cycle time, on-time delivery and queue-time misses.

#### Draft 8. Lean, Six Sigma and SPC basics, with OEE and takt
For: industrial engineer, fab. Tag: More important for IE (DMAIC and control charts), Less important for OEE and takt in a fab, Less important for both buyers at manufacturers. Evidence: weak (Micron IE assessment on lean and process improvement; TTM engineer reports on 5S and Six Sigma; GlobalFoundries on SPC; all-employer IE pages on takt and line balancing).

Spoken answer (60 seconds, 145 words):
> I would use DMAIC. Define: agree on the problem, the customer and a goal that can be measured, such as a shorter cycle time at one step. Measure: take a baseline from the data, after checking that the data is right. Analyze: find the main causes, for example by counting the reasons for delays and looking at where lots wait. Improve: test a change on a small scale and compare it with the baseline. Control: keep the gain with a control chart, standard work and a reaction plan. On a control chart, a point beyond the three-sigma limits signals a special cause to investigate; with that rule alone, a false alarm comes about once in 370 points. Control limits come from the process, and specification limits come from the customer's requirement. For one machine, I might also track OEE, which multiplies availability, performance and quality.

Key terms:
- **DMAIC**: Define, Measure, Analyze, Improve, Control; ASQ calls it ideal for incremental improvement of an existing process. [ASQ](https://asq.org/quality-resources/dmaic)
- **Control limits and specification limits**: control limits show whether the process is stable; specification limits show whether the product will work as intended. [NIST handbook](https://itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm)
- **Special cause signal**: a point beyond the 3-sigma limits; with that rule alone, false alarms come about every 370 points on average. [NIST handbook](https://itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm)
- **Reaction plan**: the written steps for what to do when the control chart signals; part of the Control phase. [ASQ](https://asq.org/quality-resources/dmaic)
- **OEE (overall equipment effectiveness)**: availability × performance × quality; 100% means only good parts at full speed with no stops. [IBM](https://www.ibm.com/think/topics/oee), [Wikipedia](https://en.wikipedia.org/wiki/Overall_equipment_effectiveness)
- **Takt time**: available production time ÷ customer demand; 480 minutes ÷ 240 units = 2 minutes per unit; not the same as cycle time. [LEI lexicon](https://www.lean.org/lexicon-terms/takt-time/)

Summary:
1. DMAIC: define the goal, measure a baseline, analyze causes, improve on a small scale, control the gain.
2. Check the data before you trust the baseline.
3. Control limits describe the process; specification limits describe the customer's need.
4. A point beyond 3 sigma signals a special cause; expect a false alarm about once in 370 points.
5. OEE = availability × performance × quality; takt = available time ÷ demand.

#### Draft 9. Capacity forecasting, drawings and dashboards for a colocation site
For: capacity analyst. Tag: More important for CAP, Less important for SPM. Evidence: posting strong (space and power inventory, floor plans, electrical and mechanical drawings, dashboards); one report (DigitalOcean capacity review horizons and ARIMA).

Spoken answer (60 seconds, 144 words):
> First I would make sure the inventory is right. I compare the floor plans and the single-line diagram with the capacity records and the customer contracts, so every cabinet and circuit is counted once and tied to its power source. Then I forecast at two horizons. For the next six months, I use signed contracts, each customer's ramp schedule and the sales pipeline weighted by stage. For eighteen months to three years, I use the trend and seasonality of past bookings, and I show a low, base and high case instead of one number. For each case I find the run-out date for space, power and cooling, because the first limit reached strands the rest. The decision date is the run-out date minus the lead time for new capacity. My dashboard shows sellable capacity by hall, both dates, and the date of the data.

Key terms:
- **Single-line diagram**: a simplified drawing of the power system in which one line stands for several conductors and symbols show breakers, transformers and switchgear. [Vertiv](https://www.vertiv.com/en-us/about/news-and-insights/articles/educational-articles/what-is-a-single-line-diagram/), [Wikipedia](https://en.wikipedia.org/wiki/One-line_diagram)
- **Space and power inventory**: the record of every cabinet, cage and circuit and what is committed on it; the capacity posting names it with floor plans and drawings. [CoreSite posting](https://jobs.jobvite.com/coresite-careers/job/oLZEAfwI)
- **Sellable capacity**: usable capacity minus the safety margin minus contracted capacity. [dcc-capacity](../../site/data/guide/dc-capacity.js)
- **Stranded capacity**: capacity that cannot be used because another limit, such as cooling, ran out first. [dcc-capacity](../../site/data/guide/dc-capacity.js)
- **Decision date**: the run-out date minus the lead time to deliver new capacity. [dcc-capacity](../../site/data/guide/dc-capacity.js)
- **Capacity review horizons**: separate short, medium and long reviews, such as 6 months, 18 months and 3 years, as one capacity planner interview asked about. [Glassdoor DigitalOcean](https://www.glassdoor.co.uk/Interview/DigitalOcean-Interview-E823482-RVW26332525.htm)
- **ARIMA**: a family of time-series models built from past values and past errors; named in the same capacity planner interview. [FPP3](https://otexts.com/fpp3/arima.html)

Summary:
1. Fix the inventory first: drawings, capacity records and contracts must agree.
2. Near term: contracts, ramp schedules and the weighted sales pipeline.
3. Longer term: trend and seasonality, shown as low, base and high cases.
4. Find the run-out date for space, power and cooling; the first limit strands the rest; decision date = run-out minus lead time.
5. Dashboard: sellable capacity by hall, run-out and decision dates, and the date of the data.

#### Draft 10. Supplier controls in regulated life sciences manufacturing
For: buyer, life sciences. Tag: More important for BUY-L only. Evidence: posting (regulated manufacturing preferred, supplier risk, dual sourcing); no reports (weak).

Spoken answer (60 seconds, 146 words):
> The difference is that a supplier or a material cannot change on price alone, because the material is part of a controlled product. In the US, if the product is a medical device, the FDA's Quality Management System Regulation applies. It took effect on February 2, 2026, and it builds in ISO 13485, which has purchasing requirements. In practice, we buy only from suppliers that quality has evaluated and approved, the purchase order names the exact specification, and incoming material is checked against it. If a supplier plans to change a material, a site or a process, quality and engineering decide whether it needs testing before we accept it. FDA inspectors can now review supplier audit records. For supply risk, I would look early for a second qualified source for critical materials, because a new source must pass the same evaluation before we can use it.

Key terms:
- **QMSR**: FDA's Quality Management System Regulation for medical devices, in effect since 2026-02-02; it incorporates ISO 13485:2016 by reference. [FDA](https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-system-qs-regulationmedical-device-good-manufacturing-practices)
- **Outsourcing and Purchasing**: one of the six areas FDA uses to group the QMSR's requirements. [FDA](https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-system-qs-regulationmedical-device-good-manufacturing-practices)
- **Supplier audit records**: records FDA now intends to review during inspections, which it did not before. [FDA FAQ](https://www.fda.gov/medical-devices/quality-management-system-regulation-qmsr/quality-management-system-regulation-frequently-asked-questions)
- **ISO 13485 certificate**: FDA neither requires nor issues one, and a certificate does not exempt a maker from inspection. [FDA FAQ](https://www.fda.gov/medical-devices/quality-management-system-regulation-qmsr/quality-management-system-regulation-frequently-asked-questions)
- **Dual sourcing**: keeping two qualified suppliers for one material; the life sciences buyer posting names it with supplier consolidation and long-term agreements. [Agilent posting](https://agilent.wd5.myworkdayjobs.com/en-US/Agilent_Careers/job/US-CA-Santa-Clara/Procurement-Buyer---Genomics-Materials_4041210)
- **Single source of supply**: one supplier or facility, with no quick alternative if it fails. [GAO-17-768](https://www.gao.gov/products/gao-17-768)

Summary:
1. In regulated manufacturing, a supplier or material change is a quality decision, not only a price decision.
2. US medical device makers have followed the QMSR since 2026-02-02; it builds in ISO 13485.
3. Buy from evaluated and approved suppliers, name the exact specification on the PO, and check material on receipt.
4. FDA can now review supplier audit records.
5. Qualify a second source for critical materials early.

### Gaps
- Word counts of the ten spoken answers were checked by script; each is 138 to 150 words.
- ISO 13485:2016 clause 7.4 (purchasing) was not read, because it is a paid standard. The practice sentence in Draft 10 (approved suppliers, exact specification on the PO, incoming checks, supplier changes reviewed before acceptance) matches how the clause is usually summarized, but verify it against the text before publishing. Whether the life sciences materials in the posting fall under device rules (for example, diagnostic kits) or are research-use only is not stated.
- The bottleneck definition in Draft 6 is the standard textbook one; no source for it was read in this session.
- The shop drawing rule in Draft 3 comes from the site's pm-vendors text and the FAR 52.236-21 source it lists; the clause itself was not reopened in this session.
- Subcontract topics with no primary source read this session: flow-down clauses, lien waivers, schedule of values, insurance certificates. Leave them out of the site until checked.
- The FabTime finding on critical ratio comes from a 2014 newsletter as summarized by search; the newsletter itself was not opened, and the exact issue number is not certain.
- The FPP3 ARIMA chapter was linked but not opened in this session.
- OEE for semiconductor equipment is also defined by a SEMI standard (believed to be SEMI E79); not verified, so the draft uses the general definition.
- The RXO 90% tender acceptance benchmark is a single broker's figure.
- Amounts and thresholds in FAR clauses change with FAC updates (acquisition.gov showed FAC 2026-01, effective 2026-03-13); check the current text before quoting numbers.

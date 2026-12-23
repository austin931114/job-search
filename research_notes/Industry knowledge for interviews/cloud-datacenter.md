# Cloud, data center, network and memory chip employers: industry knowledge for interviews (as of 2026-12-23)

For: capacity analyst, data and systems, forward deployed, technical program manager, logistics planning, product enablement, software, solutions, procurement, support and industrial engineering interviews at CoreSite, Vantage Data Centers, Vultr, Nebius, OVHcloud US, Lumen Technologies, Backblaze, Micron Technology and Legrand, with Microsoft and Amazon Web Services (AWS) for the hyperscaler view. A hyperscaler is one of the few companies that run cloud computing at the largest scale, such as Microsoft, Amazon, Google and Meta. The job seeker is an AI and data engineer with about 4 years of Python, SQL, data pipelines and ML and LLM apps.

How to read the tags:
- **More important**: touches several of these employers, or is the core of one employer's business, and comes up in postings or industry talk.
- **Less important**: know it in two sentences. It touches one or two employers, or no posting names it.
- **Can skip**: background only. No posting names it and it rarely changes an answer.

Employer events in section 4.6 are More important for that employer's own interview. The tag shown there is for the rest of the group.

Research limits in this run (read before reusing any figure):
- Web search did not work for this whole run. The shared limit of 200 searches per turn was already used up, so no search snippets were used. Every fact below comes from a page opened directly on 2026-12-23: company investor pages and SEC filings, PJM, the Virginia SCC, Loudoun County, the Code of Virginia, standards bodies, TrendForce, government copies of tariff proclamations, and a few Wikipedia articles, which are marked as secondary.
- Some sites refused automated reading: ashrae.org, iso.org, ferc.gov, americantower.com and vultr.com, and one cbre.com address. NFPA pages showed only their titles. So several items are marked "not verified" instead of being filled from memory.
- Other notes in this folder (construction and public sector) pointed to seven sources this run had missed: two Virginia court opinions, a Loudoun County news release, Virginia Executive Order 22, a CBRE report, a Code of Virginia section and a US Supreme Court ruling. Each was opened and read directly on 2026-12-23 before use. The three PDFs were read in full from their text.
- The fetch tool summarizes long pages with a smaller model. Check the exact wording of a figure in its source before putting it on the site.

---

## 0. Evidence base, and what the existing site material gets wrong or leaves out

### Takeaway
None of the 15 saved postings for this group names a single standard. That means no Uptime Tier, TIA-942, BICSI, ASHRAE, NFPA, NEC, OCP, SOC 2, ISO 27001, PCI DSS, PUE or WUE. What they name is AI, Python, SQL, data centers, capacity, supply chain, construction, GPUs and power.

So "What do you know about our industry?" is a business question. Who pays whom? What limits growth (power, equipment, memory)? What changed in 2025 and 2026? Standards are vocabulary to recognize, not the core of the answer. The existing site covers the engineering basics well. It has almost nothing on money, Virginia power policy, AI spending, the memory shortage or tariffs.

### What the 15 saved postings name (counted 2026-12-23 in `career-data/jds/`)
The 15 postings are CoreSite 1, Vantage 1, Vultr 3, Nebius 1, OVHcloud 2, Lumen 1, Micron 2, Microsoft 1 and Amazon 3 (AI/ML Delivery Consultant, SysDE, TPM). The Backblaze and Legrand postings are not saved in `career-data/jds/`, only their evaluation reports, so they are left out of the counts.

| Term in the posting | Postings (of 15) | Which |
|---|---|---|
| Any named standard: Uptime or Tier, TIA-942, BICSI, ASHRAE, NFPA, NEC, OSHA, Open Compute, SOC 2, ISO 27001, PCI, PUE, WUE | 0 | none |
| AI, ML, LLM or agents | 10 | Micron 2, Vultr 3, Lumen, Nebius, Amazon 2, CoreSite |
| "data center" | 10 | Vantage, Vultr 3, OVHcloud 2, Microsoft, Amazon 2, CoreSite |
| "network" or "networking", any sense (a few are company boilerplate, such as "AWS Partner Network") | 10 | OVHcloud 2, Lumen, Nebius, Microsoft, Vultr 2, Amazon 3 |
| Python | 8 | Micron 2, Vantage, Lumen, Vultr 2, Amazon 2 |
| Supply chain, logistics, procurement or suppliers | 6 | Micron, Vultr, Nebius, Microsoft, Amazon 2 |
| SQL | 5 | Micron 2, Vantage, Amazon 2 |
| Capacity | 5 | Vultr, Micron, Amazon 2, CoreSite |
| Construction | 5 | Vantage, Vultr, OVHcloud 2, Microsoft |
| GPU | 4 | Vultr 3, Nebius |
| Power (electrical) | 4 | CoreSite, Vultr, Amazon 2 |
| Inventory | 4 | Lumen, Nebius, Amazon, CoreSite |
| Sustainability | 3 | Vantage, OVHcloud 2 |
| Energy, metering or utility billing | 2 | Vantage, Microsoft |
| Power BI or Tableau | 2 | Micron, CoreSite |
| Excel | 2 | Vantage, Nebius |
| Kubernetes | 2 | Vultr 2 |
| Hyperscale or colocation | 2 | Vantage, CoreSite |
| AutoCAD or Revit | 1 | CoreSite |
| BOM (bill of materials) | 1 | Vultr (TPM, data center architecture) |
| ERP (SAP, Oracle, NetSuite, Dynamics), customs, forecast | 1 each | Nebius |

### What the site already covers
- `site/data/guide/dc-capacity.js` covers:
  - The power chain and redundancy: N+1, 2N, the 80% breaker rule, Uptime Tiers, and TIA-942-C from 2024.
  - Cooling: ASHRAE classes, PUE, WUE and CUE.
  - Capacity planning: the capacity stack, stranded capacity, run-out and decision dates.
  - Colocation pricing: flat-rate and metered power, MRC and NRC, cross connects, lease types.
  - Lead-time back-scheduling, procurement, freight, delivery forecasts, and fab industrial engineering.
- `site/data/guide/dc-tech.js` covers server hardware, fault diagnosis, safety, drives, rack power and cabling.
- The question banks (`q/datacenter.js`, `q/cooling.js`, `q/power.js`, `q/safety.js`) test:
  - Tier logic: the lowest subsystem sets the Tier, and Tiers are not availability percentages.
  - PUE and DCiE.
  - ASHRAE ranges and W classes.
  - The 80% rule.

### What the site gets wrong or cannot be confirmed
1. **"CBRE reported Northern Virginia colocation vacancy at 0.24% in H1 2026, and all capacity delivering in 2026 was already committed"** (in `q/capacity.js`, `t/capacity.js` and `guide/dc-capacity.js`).
   - Close, but not exact. The text of CBRE's H1 2026 report (August 27, 2026) says Northern Virginia's vacancy fell "to 0.2%". The 0.24% may come from a figure table that could not be read, so quote 0.2% unless someone checks the table ([CBRE H1 2026](https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026)).
   - "All capacity delivering in 2026 was already committed" is not on the page. What CBRE says is that 80.4% of the capacity under construction in the primary markets is already committed, and that less than 1,500 MW of future capacity remains available, about six months of demand at the current pace ([CBRE H1 2026](https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026)). Reword the site's line to say that.
2. **"Uptime Institute's 2026 survey put the industry average at 1.52 (1.54 in 2025)."**
   - The direction is confirmed: Uptime says average PUE showed little change for the sixth year in a row in 2025 ([Uptime 2025 survey release](https://www.uptimeinstitute.com/about-ui/press-releases/uptimes-15th-annual-global-data-center-survey-results-shows-both-commitment-and-hesitancy)) and improved slightly in 2026 ([Uptime 2026 survey release](https://www.uptimeinstitute.com/about-ui/press-releases/16th-annual-2026-global-data-center-survey-deployment-of-high-density-racks-rising-fast-operators-face-continued-recruiting-and-retention-pressures)).
   - The two numbers are only in gated PDFs, so confirm them before quoting.
3. **"The 2026 NEC dropped the 125% from load calculations (120.5(E))" and "ISO/IEC 30134-2 ... second edition came out in January 2026."**
   - Not verified: the NFPA and ISO pages could not be read.
   - More important for local jobs: Virginia still enforces the 2020 NEC, through the 2021 Uniform Statewide Building Code in effect since January 18, 2024 ([Virginia DHCD, Codes](https://www.dhcd.virginia.gov/codes)).
   - The next (2024) code was still a proposed regulation on April 30, 2026 ([DHCD memo, April 30, 2026](https://dhcd.virginia.gov/sites/default/files/DocX/2024-code-development-cycle/stakeholder-memo-april-30.pdf)).
   - The site's advice to name the code edition is right. It should add that Virginia work follows the 2020 edition until the new code takes effect.
4. **Lead times from the 2026 CRE Finance Council primer** (transformers 70 to 100 weeks, switchgear 52 to 70, generators 40 to 52).
   - The site already says the primer cites no source.
   - This run found no better-sourced figure either. Keep them as dated examples.
5. **"At Equinix, interconnection was 19% of recurring revenue in 2024."**
   - Not re-checked. It is a 2024 figure, so always say the year.

### What the site leaves out
- How each employer makes money, and the money metrics: backlog, ARR, net revenue retention, GPU-hour prices, storage price per TB, memory prices.
- Northern Virginia power and policy:
  - PJM capacity prices, the price cap and the 2027 backstop purchase.
  - PJM's new rules for large data center loads.
  - Dominion's GS-5 rate class for customers of 25 MW or more, which starts January 1, 2027.
  - The Loudoun County change of March 18, 2025, the board's pause of November 17, 2026, and the 2026 state siting law.
  - The Prince William Digital Gateway court rulings, and Virginia's Executive Order 22 on data centers.
  - Virginia DEQ's generator rule, the sales tax exemption, and Loudoun's noise and water facts.
  - The proposed NextEra and Dominion merger.
- AI spending: hyperscaler capital spending, neocloud contracts and Stargate.
- The 2025 and 2026 memory shortage, and Micron's results. The site has fab industrial engineering but not the memory market.
- Tariffs on chips, copper, steel and aluminum.
- Newer standards facts:
  - Uptime's three certification types, beyond one quiz explanation.
  - BICSI 002-2024 and 009-2024.
  - OCP rack power levels.
  - The AICPA's draft 2027 SOC 2 criteria.
  - The end of the ISO 27001:2013 transition.
  - PCI DSS v4.0.1 status.
  - The EU data centre package of September 21, 2026.
- GPU cloud operations vocabulary from the Vultr posting: GPU health, XID and ECC errors, link flaps.

### Gaps
- The Backblaze and Legrand postings are not in `career-data/jds/`, so the counts above leave out two employers.

---

## 1. Employers in this group

### Takeaway
The group forms one supply chain:
- **Landlords and builders** (CoreSite, Vantage) rent space and power.
- **Clouds** (Vultr, Nebius, OVHcloud, Backblaze) rent compute and storage.
- **The network** (Lumen) connects them.
- **Suppliers** (Micron for memory, Legrand for electrical and rack gear) sell into all of them.
- **The buyers** (Microsoft, AWS) set the pace with their spending.

### Cited findings (one verified line each)

**CoreSite (an American Tower company)**: Data Center Capacity Analyst, Reston.
- What it does: interconnection-focused colocation in 11 US markets. Colocation means renting space, power and cooling in a shared data center. It earns monthly fees for space and power, plus fees for cross connects, internet exchanges and cloud on-ramps ([CoreSite newsroom](https://www.coresite.com/news); [American Tower Q3 2026 release](https://www.sec.gov/Archives/edgar/data/1053507/000105350726000154/pressreleaseq32026.htm)).
- Q3 2026: American Tower's Data Centers segment had $313 million of property revenue, up 17.4% from a year earlier.
- 2026 outlook: $1,218 million to $1,228 million ([American Tower Q3 2026 release](https://www.sec.gov/Archives/edgar/data/1053507/000105350726000154/pressreleaseq32026.htm)).

**Vantage Data Centers**: Data Infrastructure and Systems Specialist, Utility Billing team.
- What it does: designs, builds and runs hyperscale campuses of 64 MW to more than 1 GW. It leases them to cloud and AI customers as Rack Ready, Whitespace or Build-to-Suit space ([Vantage home page](https://vantage-dc.com/)).
- Who backs it: a group including DigitalBridge, Silver Lake, AustralianSuper and PSP Investments ([Vantage home page](https://vantage-dc.com/)).
- How power billing works: its Business Operations team produces monthly electricity bills for customers from meter data (posting `003-..._vantage-data-centers_...md`).

**Vultr**: Forward Deployed Engineer; Technical Program Manager, Data Center Architecture.
- What it does: a privately held cloud and GPU cloud company, founded in 2014 and based in West Palm Beach, Florida ([Wikipedia, Vultr, secondary](https://en.wikipedia.org/wiki/Vultr)). It sells compute, storage, networking, bare metal and GPUs from 33 data center locations to customers in 185 countries (posting `026-..._vultr_...md`).
- Funding: $333 million at a $3.5 billion valuation in December 2024 (led by AMD and LuminArx), and about $329 million of bank credit in June 2025 ([Wikipedia, Vultr, secondary](https://en.wikipedia.org/wiki/Vultr), citing WSJ and CNBC).

**Nebius**: Logistics Planning Specialist.
- What it does: an AI cloud listed on Nasdaq (NBIS) and based in Amsterdam. It rents NVIDIA GPUs by the GPU hour, as cheaper spot capacity, as reservations and as dedicated clusters. It sells AI model use through Nebius Token Factory ([Nebius Q3 2026 release](https://nebius.com/newsroom/nebius-reports-third-quarter-2026-financial-results); [Nebius prices](https://nebius.com/prices)).
- Q3 2026 revenue: $980.8 million, up 571% ([Nebius Q3 2026 release](https://nebius.com/newsroom/nebius-reports-third-quarter-2026-financial-results)).

**OVHcloud (OVHcloud US)**: Product Enablement Engineer, Reston.
- What it does: a French cloud provider based in Roubaix. It earns money from three product lines ([OVHcloud FY2026 release](https://corporate.ovhcloud.com/sites/default/files/2026-10/ovh_cp_english_vdef.pdf)):
  - Private Cloud: €690.4 million, 60% of revenue (my calculation).
  - Public Cloud: €255.1 million.
  - Web Cloud (domains and hosting): €199.7 million.
- Fiscal 2026 (ended August 31, 2026): revenue €1,145.1 million.

**Lumen Technologies**: Software Engineer II, AI-native development.
- What it does: a fiber network company that now earns most of its money from businesses, government and wholesale customers. Business revenue was $2,346 million of $2,715 million in Q3 2026 ([Lumen Q3 2026 release](https://ir.lumen.com/news/news-details/2026/Lumen-Technologies-Reports-Solid-Third-Quarter-2026-Results-Strategic-Growth-and-Operating-Leverage-Gain-Momentum/default.aspx)).
- The AT&T sale: it sold its consumer fiber business to AT&T for $5.75 billion. The deal was announced May 21, 2025, and Lumen announced its completion on February 2, 2026 ([Lumen, sale completed](https://ir.lumen.com/news/news-details/2026/Lumen-Completes-Sale-of-Consumer-Fiber-to-the-Home-Business-to-ATT/default.aspx)).

**Backblaze**: Solutions Engineer.
- What it does: a cloud storage company listed on Nasdaq (BLZE). It earns money from two products ([Backblaze Q3 2026 release](https://ir.backblaze.com/news/news-details/2026/Backblaze-Announces-Third-Quarter-2026-Financial-Results/default.aspx); [B2 pricing](https://www.backblaze.com/cloud-storage/pricing)):
  - B2 Cloud Storage: object storage at $6.95 per TB per month.
  - Computer Backup.
- Q3 2026 revenue: $46.7 million, with B2 up 47%.

**Micron Technology**: AI Product Engineer; New College Grad Industrial Engineer, Manassas.
- What it does: makes DRAM (including HBM), NAND and NOR memory chips ([Micron 10-Q](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/2027-Q1-10-Q.pdf)).
- Fiscal Q1 2027: revenue $63.61 billion at an 87.0% non-GAAP gross margin ([Micron FQ1 2027 release](https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/default.aspx)).
- The Manassas, Virginia fab makes long-lifecycle DDR4 and LPDDR4 for automotive, defense, industrial, networking and medical customers ([Micron, Manassas expansion](https://investors.micron.com/news/press-release/2026/Micron-Advances-Made-in-America-Memory-With-Manufacturing-Expansion-in-Virginia/default.aspx)).

**Legrand**: Logistics Analyst.
- What it does: a French maker of electrical and digital building infrastructure. 2025 sales were €9,480.6 million ([Legrand key figures 2025](https://www.legrand.com/en/group/legrands-key-figures/2025)).
- Data center growth: organic data center sales grew close to 40% in the first nine months of 2026 ([Legrand nine months 2026](https://www.legrand.com/en/news/release-first-nine-months-2026)).
- June 2026 acquisition: Girtz Industries, which makes modular "power pods" and backup and behind-the-meter generator systems for data centers ([Legrand, Girtz](https://www.legrand.com/en/news/legrand-announces-acquisition-girtz-industries-us)).
- The products named in the brief (racks, power distribution, cabling) were not checked on a Legrand page in this run.

**Microsoft**: Site Procurement Manager, data centers.
- What the team does: its Cloud Operations + Innovation group builds and runs the Azure data centers. Campuses named in the posting include Dulles and Manassas, Virginia (posting `099-..._microsoft_...md`).
- Spending: it expects about $170 billion of capital spending in calendar 2026 ([Microsoft FY27 Q1 call](https://www.microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1)).

**Amazon Web Services**: Support Engineer II; Delivery Consultant.
- Q3 2026: AWS had $46.0 billion of sales, up 39%, and $17.8 billion of operating income.
- Amazon expects about $220 billion of cash capital spending in 2026 ([Amazon Q3 2026 release](https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Third-Quarter-Results/default.aspx)).

### Inferences
- Each interview will test whether you know where the employer sits in this chain.
  - CoreSite and Vantage sell capacity that takes years to build.
  - Vultr, Nebius, OVHcloud and Backblaze resell it by the hour, the terabyte or the contract.
  - Micron and Legrand are paid when the others build.
- Only Lumen and OVHcloud have consumer roots. Lumen sold its consumer fiber business. OVHcloud still sells web hosting.

### Gaps
- Vantage's 2025 and 2026 equity raises, asset-backed bonds and Northern Virginia campus list could not be verified: its press archive loads by script.
- Vultr's location count comes from its posting. Vultr's own site refused the request.
- CoreSite's total number of data centers was not shown on the pages read.
- Legrand's separate data center share of sales is not in the pages read. It is likely in its 2025 Universal Registration Document.

---

## 2. How the business makes money, its main metrics, and how data, AI and support work there

### Takeaway
Everyone in this group sells capacity that is scarce and slow to build:
- power in a building;
- GPUs on a contract;
- terabytes of storage;
- fiber routes;
- memory wafers.

The money comes from long contracts (multi-year leases, take-or-pay supply deals, 5-year GPU contracts). Growth is set by power and equipment delivery dates. Data work in these companies is mostly the same job: make the record of what is installed, contracted, used and billed agree, then forecast when it runs out.

### 2.1 How each kind of company makes money

**Colocation provider (CoreSite)** (**More important**: the core model for CoreSite and part of Vantage's).
- Revenue lines: monthly rent for space and power, usually priced per kW of reserved power, plus interconnection.
  - Interconnection means cables or virtual links inside the building between customers, carriers and clouds.
  - CoreSite's 2026 news shows the interconnection side:
    - AWS 400G Direct Connect at its Chicago campus (January 15, 2026);
    - new Community IX internet exchanges at its Miami and Virginia data centers (February 26, 2026);
    - 100G virtual circuits on its Open Cloud Exchange (April 28, 2026);
    - Oracle Cloud access by OCI FastConnect in San Jose (September 1, 2026) ([CoreSite newsroom](https://www.coresite.com/news)).
- Margin: American Tower's Data Centers segment ran a 53% operating margin in Q3 2026 ([American Tower Q3 2026](https://www.sec.gov/Archives/edgar/data/1053507/000105350726000154/pressreleaseq32026.htm)).
- How power is billed: flat-rate power bills the reserved kW. Metered power bills the kWh used. The site already explains both.

**Hyperscale developer (Vantage)** (**More important**: Vantage's model, and how Microsoft and AWS lease outside capacity).
- What it sells: whole campuses, buildings or halls, leased for many years to a few very large tenants ([Vantage home page](https://vantage-dc.com/)).
- How power is billed: tenants pay for the electricity they use through monthly bills built from interval meter data. Interval data means a meter reading every few minutes (Vantage posting).
- Financing: lenders price these projects by who the tenant is. In H1 2026, loans backed by top-credit hyperscalers priced at spreads in the low 200 basis points, at up to 85% loan-to-cost. Projects without such a tenant priced about 200 to 300 basis points wider, at 70% to 80% loan-to-cost ([JLL midyear 2026](https://www.jll.com/en-us/insights/market-dynamics/north-america-data-centers)).
  - A basis point is 0.01 percentage point.
  - Loan-to-cost is the share of the project cost that the loan covers.
- Bond issuance: data center securitized bonds (SASB, CMBS and ABS, bonds backed by the leases) totaled $17 billion in H1 2026, up 29% ([JLL midyear 2026](https://www.jll.com/en-us/insights/market-dynamics/north-america-data-centers)).

**Cloud and GPU cloud ("neocloud": Vultr, Nebius; CoreWeave as the best-known peer)** (**More important**: Vultr and Nebius, and the customers of Backblaze and Lumen).
- How they rent GPUs:
  - on demand, by the GPU hour;
  - as spot capacity, which is cheaper but can be taken back;
  - as reservations;
  - as dedicated clusters on multi-year contracts.
  - Nebius lists all of these ([Nebius prices](https://nebius.com/prices)).
- Contract sizes:
  - Nebius's Microsoft contract is worth about $17.4 billion through 2031, rising to about $19.4 billion if Microsoft buys more ([Nebius 6-K, September 8, 2025](https://www.sec.gov/Archives/edgar/data/1513845/000110465925088312/tm2525580d1_6k.htm)).
  - CoreWeave had about $132.5 billion of revenue backlog at September 30, 2026 ([CoreWeave Q3 2026](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Reports-Strong-Third-Quarter-2026-Results/default.aspx)).
- General clouds such as OVHcloud also sell private servers, public cloud and hosting ([OVHcloud FY2026](https://corporate.ovhcloud.com/sites/default/files/2026-10/ovh_cp_english_vdef.pdf)).

**Network operator (Lumen)** (**Less important** for the group; **More important** at Lumen).
- Sales channels: connectivity sold through Large Enterprise, Mid-Market, Public Sector and Wholesale.
- How revenue is reported: split into "Strategic" products, which are growing (up 10% in Q3 2026), and "Legacy" products, which are shrinking (down 17%) ([Lumen Q3 2026](https://ir.lumen.com/news/news-details/2026/Lumen-Technologies-Reports-Solid-Third-Quarter-2026-Results-Strategic-Growth-and-Operating-Leverage-Gain-Momentum/default.aspx)).
- Private Connectivity Fabric: dedicated high-capacity fiber routes for cloud and AI companies, with more than $13.5 billion signed in total ([Lumen Q3 2026](https://ir.lumen.com/news/news-details/2026/Lumen-Technologies-Reports-Solid-Third-Quarter-2026-Results-Strategic-Growth-and-Operating-Leverage-Gain-Momentum/default.aspx)).

**Storage cloud (Backblaze)** (**Less important** for the group; **More important** at Backblaze).
- Pricing: B2 charges per TB stored per month. Egress (data downloaded out of the cloud) is free up to 3 times the average monthly data stored, then $0.01 per GB ([B2 pricing](https://www.backblaze.com/cloud-storage/pricing)).
- Revenue mix: B2 was $30.5 million of $46.7 million of revenue in Q3 2026, and Computer Backup the rest ([Backblaze Q3 2026](https://ir.backblaze.com/news/news-details/2026/Backblaze-Announces-Third-Quarter-2026-Financial-Results/default.aspx)).

**Memory maker (Micron)** (**More important**: Micron, and memory is now a cost driver for every cloud here).
- Revenue mix in fiscal Q1 2027: DRAM was $46.5 billion (73% of revenue) and NAND $16.6 billion (26%) ([Micron prepared remarks](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf)).
- How big customers buy: through multi-year take-or-pay agreements, meaning the buyer pays even if it takes less. Micron had 29 of them and about $172 billion of remaining performance obligations ([Micron prepared remarks](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf)).
- Margins swing with prices: non-GAAP gross margin was 81.1% for fiscal 2026 and 87.0% in fiscal Q1 2027 ([Micron FY2026](https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Fiscal-Fourth-Quarter-and-Full-Year-2026-Results/default.aspx); [Micron FQ1 2027](https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/default.aspx)).

**Equipment maker (Legrand)** (**Less important** for the group; **More important** at Legrand).
- What it sells: products to builders and operators, some through distributors.
- Data center growth: close to 40% organic in the first nine months of 2026, with 7 acquisitions in 2026 ([Legrand nine months 2026](https://www.legrand.com/en/news/release-first-nine-months-2026)).
- Where sales are: North and Central America were 42.2% of 2025 sales ([Legrand key figures 2025](https://www.legrand.com/en/group/legrands-key-figures/2025)).

**Hyperscaler (Microsoft, AWS)** (**More important**: the demand behind every other company here).
- They build their own campuses, lease from developers, and rent cloud services.
- Microsoft cut its calendar 2026 spending estimate to about $170 billion because of "3P capacity delays". 3P means third-party, so this is capacity leased from others ([Microsoft FY27 Q1 call](https://www.microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1)).

### 2.2 Main metrics: formula, typical number, source

| Metric | Plain meaning and formula | Typical number (date, source) | Tag |
|---|---|---|---|
| Price per kW per month | Monthly price per kW of reserved power. MRC (monthly recurring charge) = reserved kW x price | Wholesale about $150 to $250, retail about $200 to $400 per kW per month, from a 2026 CRE Finance Council primer citing KBRA and CBRE, as quoted on the site (not re-opened in this run). Worked example: 2 MW x $150 = $300,000 a month | **More important**: CoreSite and Vantage price this way, and the capacity analyst sells against it |
| Vacancy rate | Vacant MW / total MW of inventory in a market | Northern Virginia 0.2% in H1 2026; CBRE's primary markets 1.4%, a record low, down from 1.6% a year earlier ([CBRE H1 2026](https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026)). JLL puts North America at 1% at midyear 2026, the third year in a row ([JLL](https://www.jll.com/en-us/insights/market-dynamics/north-america-data-centers)). The two firms count different markets, so name the firm | **More important** for CoreSite (the capacity analyst sells into this market); **Less important** for the rest |
| Net absorption (MW leased) | MW newly leased and occupied in a period, minus MW vacated | Northern Virginia 467.6 MW in H1 2026, the most of any primary market, on 4,496.5 MW of inventory; all primary markets 1,456.2 MW, up 11.7% ([CBRE H1 2026](https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026)) | **Less important**: market-report language; quote only with its date |
| MW under construction, preleased share | Preleased share = MW under construction already leased / MW under construction | CBRE, H1 2026: Northern Virginia 2,420.2 MW under construction, up 16.5%; primary markets 7,481.1 MW, a record, with 80.4% already committed ([CBRE](https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026)). JLL counts more than 66 GW under construction in North America at midyear 2026 ([JLL](https://www.jll.com/en-us/insights/market-dynamics/north-america-data-centers)); a Cushman and Wakefield card shows 37.7 GW in the Americas ([Cushman](https://www.cushmanwakefield.com/en/insights/global-data-center-market-comparison)). The firms count very differently, probably because they cover different markets and kinds of buildings (my reading; the pages do not reconcile them), so name the firm | **Less important**: shows the pipeline; most new leases are for 2028 delivery |
| Backlog (remaining performance obligations) | Revenue under signed contracts not yet earned | CoreWeave about $132.5 billion (Sept 30, 2026, [CoreWeave](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Reports-Strong-Third-Quarter-2026-Results/default.aspx)); Micron about $172 billion (Dec 2026, [Micron remarks](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf)); Microsoft commercial $677 billion, up 73% (Oct 28, 2026, [Microsoft](https://www.microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1)) | **Less important**: proves demand is contracted; Nebius and Micron may raise it |
| Churn | Monthly recurring revenue lost to cancellations and downgrades / monthly recurring revenue at the start of the period | Vantage says more than 99% of its customers stay each year, its own claim ([Vantage](https://vantage-dc.com/)). No CoreSite churn figure was found | **Less important**: colocation churn is low because moving servers is hard |
| Net revenue retention (NRR) | Revenue this year from last year's customers / their revenue last year | Backblaze 105% overall, 115% for B2 (Q3 2026, [Backblaze](https://ir.backblaze.com/news/news-details/2026/Backblaze-Announces-Third-Quarter-2026-Financial-Results/default.aspx)); OVHcloud 103% (fiscal 2026, [OVHcloud](https://corporate.ovhcloud.com/sites/default/files/2026-10/ovh_cp_english_vdef.pdf)) | **Less important**: Backblaze and OVHcloud report it |
| ARR (annual recurring revenue) | Current monthly recurring revenue x 12 | Backblaze $190.7 million, up 29%, with B2 $126.8 million, up 53% (Q3 2026); CoreWeave targets $20 billion to $21 billion of run-rate revenue at the end of 2026 ([CoreWeave](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Reports-Strong-Third-Quarter-2026-Results/default.aspx)) | **Less important** |
| Interconnection revenue and cross connects | Revenue from links between customers inside a building; share = interconnection revenue / recurring revenue | Equinix 19% in 2024 (site figure, not re-checked). American Tower does not give CoreSite's share in its release | **More important**: it is CoreSite's selling point |
| PUE (power usage effectiveness) | Total facility energy / IT equipment energy, over a full year. 1.0 would mean zero overhead | Uptime: little change in 2025, slight improvement in 2026; exact averages not visible ([2025](https://www.uptimeinstitute.com/about-ui/press-releases/uptimes-15th-annual-global-data-center-survey-results-shows-both-commitment-and-hesitancy), [2026](https://www.uptimeinstitute.com/about-ui/press-releases/16th-annual-2026-global-data-center-survey-deployment-of-high-density-racks-rising-fast-operators-face-continued-recruiting-and-retention-pressures)). Worked example: 13,140 MWh / 8,760 MWh = 1.5 | **More important**: every data center employer here uses it, and interviewers ask it often |
| WUE (water usage effectiveness) | Site water use in liters / IT energy in kWh | No sourced typical number. Loudoun: data centers are 9% of potable water use on an average day; open-loop cooling evaporates 75% to 85% of its water, closed-loop 0% to 5% ([Loudoun water](https://www.loudoun.gov/6402/Data-Centers-Water-Considerations)). More than half of operators now record water use ([Uptime 2026](https://www.uptimeinstitute.com/about-ui/press-releases/16th-annual-2026-global-data-center-survey-deployment-of-high-density-racks-rising-fast-operators-face-continued-recruiting-and-retention-pressures)) | **Less important**: part of the Loudoun water debate and Vantage's sustainability tracking |
| Capacity (power) utilization | Drawn kW / usable or contracted kW, by hall, panel or circuit | No published typical figure. The CoreSite posting asks to analyze capacity utilization and find highly utilized electrical equipment | **More important**: the core of the CoreSite job |
| GPU hours and GPU utilization | GPU hours sold = GPUs x hours rented. Allocation = GPU hours rented / GPU hours available. Compute use inside a rented GPU is a separate measure (driver tools; MFU, model FLOPs utilization, for training) | Nebius on-demand list prices per GPU hour: H100 $4.50, H200 $5.40, B200 $8.50, B300 $9.50; spot from $0.79 (Dec 23, 2026, [Nebius prices](https://nebius.com/prices)). Worked example: 1,000 GPUs x 720 hours = 720,000 GPU hours; 612,000 rented = 85% allocation | **More important**: Vultr and Nebius sell GPU hours; forward deployed and TPM interviews |
| Rack density and revenue per rack | kW per rack; revenue per rack = monthly recurring revenue / billed racks | Microsoft Fairwater about 140 kW per rack and 1,360 kW per row (Nov 12, 2025, [Microsoft](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)); OCP specs for 72 kW rack power shelves and 100 to 160 kW DC power shelves ([OCP](https://www.opencompute.org/projects/rack-and-power)); more operators report peak racks of 30 kW or more ([Uptime 2026](https://www.uptimeinstitute.com/about-ui/press-releases/16th-annual-2026-global-data-center-survey-deployment-of-high-density-racks-rising-fast-operators-face-continued-recruiting-and-retention-pressures)) | **Less important**: explains why older halls strand power |
| Storage price per TB per month | Bill = average TB stored x price, plus egress above the free allowance, plus paid API calls | Backblaze B2 $6.95 per TB per month; free egress up to 3 times stored data, then $0.01 per GB; Class D API calls $0.004 per 10,000 after 2,500 free a day (Dec 23, 2026, [B2 pricing](https://www.backblaze.com/cloud-storage/pricing)) | **Less important** (More important at Backblaze) |
| DRAM and HBM prices | Contract price change, quarter over quarter | TrendForce forecast for 4Q26: conventional DRAM contract prices up 10% to 15%, all DRAM including HBM up 15% to 20% ([TrendForce, Dec 1, 2026](https://www.trendforce.com/presscenter/news/20261201-13333.html)). Micron fiscal Q1 2027: DRAM prices up about 10% and NAND up by a low-20s percentage from the prior quarter ([Micron remarks](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf)) | **More important**: Micron's revenue, and a cost for every cloud here |
| Bit shipments | Number of memory bits shipped (growth %) | Micron's industry view: DRAM bits grow by a high-20s percentage in 2026 and a low-20s percentage in 2027 and 2028; NAND by a low-20s percentage in 2026 ([Micron remarks](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf)) | **Less important** (Micron only) |
| Gross margin | (Revenue minus cost of goods sold) / revenue | Micron 87.0% non-GAAP (fiscal Q1 2027); Backblaze 64% GAAP, 81% adjusted (Q3 2026); American Tower data centers 53% operating margin (Q3 2026) | **Less important**: general business literacy |
| Adjusted EBITDA margin | Earnings before interest, taxes, depreciation and amortization, minus one-time items, / revenue | Nebius about 47% ($465.8M / $980.8M, Q3 2026, my calculation); CoreWeave 62% (Q3 2026); OVHcloud 42.0% (fiscal 2026); Backblaze 33% (Q3 2026) | **Less important** |
| Capital spending (capex) | Money spent on buildings and equipment | Amazon about $220 billion (2026); Microsoft about $170 billion (calendar 2026); Meta $135 billion to $145 billion (2026); CoreWeave $37 billion to $39 billion (2026); Nebius $15.4 billion in the first nine months of 2026. Sources in section 4.1 | **More important**: the demand behind every employer here |
| Lead time for transformers, switchgear, generators | Weeks from order to delivery. Order date = need date - commissioning - installation - lead time | Not verified in this run (see section 0). Micron says chip equipment lead times are rising (Dec 17, 2026, [Micron remarks](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf)) | **More important**: procurement, logistics and TPM roles at Microsoft, Nebius, Vultr, Vantage and Legrand plan around it |
| Capacity price (PJM) | Price per MW-day paid for power plant capacity; per MW-year = price x 365 | 2027/2028: $333.44 per MW-day ([PJM](https://insidelines.pjm.com/pjm-auction-procures-134479-mw-of-generation-resources/)), about $121,700 per MW-year (my calculation). How much reaches a given bill depends on the utility and the contract | **More important**: a large part of the cost of power for every Northern Virginia data center |
| Minimum demand charge (Dominion GS-5, from January 1, 2027) | Billed demand = the higher of actual demand or a set share of contracted demand, figured separately for generation, transmission and distribution | Shares: 60% for generation; 80% or 85% for transmission and distribution (the court opinion gives both). Worked example: a customer contracts 100 MW and draws 50 MW, so it is billed on 60 MW for generation and 80 to 85 MW for transmission and distribution ([Supreme Court of Virginia, December 23, 2026](https://www.vacourts.gov/opinions/opnscvwp/1260277.pdf)) (Review 2026-12-23: the SCC's order of November 25, 2025 set 85% for transmission and distribution, so the example is billed on 85 MW; [SCC news release](https://www.scc.virginia.gov/about-the-scc/newsreleases/release/2025/scc-rules-in-dev-biennial-review-case.html).) | **More important**: it changes the cost of contracted but unused power for large data centers in Dominion's area, which billing (Vantage), capacity (CoreSite) and site procurement (Microsoft) roles will meet |

### 2.3 The market in numbers (Northern Virginia and North America)

**Loudoun County dashboard** (undated page; its user guide file is dated November 16, 2026) ([Loudoun dashboard](https://www.loudoun.gov/6439/Data-Centers-Data-Center-Dashboard)):

| Status | Buildings | Square feet |
|---|---|---|
| Built or under construction | 245 | 58.3 million |
| Approved, building permit not yet issued | 114 | 33.8 million |
| In the legislative (approval) process | 54 | 21 million |

- 2025 building permits passed 10 million square feet, the county's highest one-year total.
- Data centers brought in $1.2 billion of real and personal property tax in FY2026, 39% of the county budget. The FY2027 budget projects $1.3 billion, 40%.

**Loudoun power** ([Loudoun energy](https://www.loudoun.gov/6404/Data-Centers-Energy-Issues-and-Considera)):
- Data centers use at least 3 GW at any time, per PJM.
- More than 4,000 backup generators of about 2 MW each are permitted for more than 200 data centers.
- The county counted 95 existing and proposed substations on March 1, 2026.

**Loudoun Economic Development figures** ([Loudoun Economic Development](https://loudounpossible.com/data-centers)):
- 53.3 million square feet in operation or under development, more than 3,500 tech company tenants, and more than 17,000 jobs.
- The page is undated. Its square-foot figure differs from the dashboard's 58.3 million, probably because the dates differ.

**Northern Virginia, from CBRE** ([CBRE H1 2026, August 27, 2026](https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026)):
- Still the largest market by inventory: 4,496.5 MW in H1 2026.
- It led all primary markets in net absorption, 467.6 MW, which cut its vacancy to 0.2%.
- 2,420.2 MW was under construction, up 16.5%.
- Across all primary markets, less than 1,500 MW of future capacity remains available, about six months of demand at the current pace. CBRE quotes its rents for requirements of 250 kW or more built to N+1 or Tier III; the page text shows only the changes in rent, not the rent levels.

**North America** ([JLL midyear 2026](https://www.jll.com/en-us/insights/market-dynamics/north-america-data-centers)):
- Vacancy was 1% at midyear 2026.
- More than 66 GW was under construction.
- Most tenants signing now are contracting for 2028 delivery.

**Cushman and Wakefield** ([Cushman](https://www.cushmanwakefield.com/en/insights/global-data-center-market-comparison)):
- Ranks Virginia first among primary markets on market fundamentals.
- Says power is still the main constraint in data center markets worldwide.

**PJM** ([PJM, November 16, 2026](https://insidelines.pjm.com/pjm-proposes-new-rules-to-protect-grid-reliability-as-data-center-demand-grows/)):
- PJM serves about 10 GW of "large computational load" today and forecasts up to 30 GW more by 2030.

### 2.4 How data, AI and support work there (from the postings and the sources)

**Capacity and inventory (CoreSite)** (**More important**: the CoreSite job, and the model for any capacity role).
- Keep space and power inventory records in inventory software.
- Maintain floor plans and electrical and mechanical drawings in AutoCAD and Revit.
- Build capacity dashboards in Tableau or Power BI.
- Find highly utilized electrical equipment (CoreSite posting).

**Utility billing data (Vantage)** (**More important**: the Vantage job, and the clearest data engineering fit in the group).
- Data flow: interval meter data moves from site meters and the BMS (building management system) through Ignition (an industrial software platform) into PostgreSQL and a SQL Server historian, a database built for time-stamped readings, with Azure Data Lake integration.
- Data repair: fill or correct missing or bad readings, and reconcile them.
- Testing new buildings: run "sample or mock" bills during commissioning (the testing of a new building before customers move in) so the meters are billable on day one.
- Tooling: Python, Go, Java, Bash and SQL, with schema changes through Liquibase (Vantage posting).

**GPU cloud operations (Vultr forward deployed engineer)** (**More important**: Vultr and Nebius).
- Work a 24/7 shift.
- Answer strategic customers within 5 minutes in their channels.
- Watch GPU health, XID and ECC errors, link flaps and node availability, and own each issue to the end (Vultr posting).
- Terms:
  - XID errors are error codes the NVIDIA driver logs when a GPU misbehaves.
  - ECC errors are memory errors caught by error-correcting code.
  - A link flap is a network link going down and up. These definitions were not re-checked against NVIDIA documentation in this run.

**Hardware logistics (Nebius)** (**More important**: the Nebius job and Legrand's logistics analyst).
- Keep one integrated plan of demand (from project managers and the data center team) and supply (Nebius-managed and vendor-managed shipments, including Taiwan-to-US and Taiwan-to-EMEA lanes).
- Publish a rolling delivery forecast by site and week, 2 to 8 weeks ahead.
- Measure forecast accuracy.
- Keep master data such as lead times per lane and transport mode.
- Tools: ERP (SAP, Oracle, NetSuite or Dynamics), a TMS (transportation management system), Project44 and Jira. The posting prefers people with GPU, customs and DCIM (data center infrastructure management) experience (Nebius posting).

**Construction procurement (Microsoft)** (**More important**: the Microsoft job; useful for Vultr's TPM).
- Manage materials for several construction projects.
- Run RFI and RFP steps (request for information, request for proposal).
- Score suppliers, and route purchase orders and change orders (Microsoft posting).

**Data center architecture program management (Vultr TPM)** (**Less important** outside Vultr).
- Take in design requests and track the team's bandwidth.
- Keep a schedule across every active build.
- Read hardware BOMs (bills of materials) (Vultr TPM posting).

**Fab industrial engineering (Micron, Manassas)** (**More important** at Micron).
- Build scheduling and automation systems.
- Improve throughput, cycle time and equipment utilization.
- Build ETL pipelines and dashboards in SQL, Power BI and Tableau.
- Use simulation and statistics for capacity planning (Micron industrial engineer posting).

**AI inside the business (Micron, Lumen, Amazon)** (**More important**: AI appears in 10 of 15 postings).
- Micron's AI Product Engineer turns unclear business problems into adopted, measured AI products.
- Lumen's role builds with AI coding tools (GitHub Copilot, Claude Code, Cursor) and puts LLMs into software.
- On January 27, 2026, Lumen announced ISO 42001 certification for managing AI responsibly. This is a headline only ([Lumen 2026 release feed](https://ir.lumen.com/feed/PressRelease.svc/GetPressReleaseList?LanguageId=1&bodyType=0&pressReleaseDateFilter=3&categoryId=1cb807d2-208f-4bc3-9133-6a9ad45ac3b0&pageSize=-1&pageNumber=0&tagList=&includeTags=true&year=2026&excludeSelection=1)).

**Product enablement (OVHcloud)** (**Less important** outside OVHcloud).
- Support sales with demos, proofs of concept and pilots.
- Make video tutorials, slide decks and webinars, and keep them current as the product changes (OVHcloud posting).

**Industry-wide pressures from Uptime's surveys** (**Less important**: good context for "why this job exists").
- Staffing: nearly two thirds of operators struggled to recruit or keep staff in 2025, and more than half struggled to find qualified candidates in 2026.
- AI: about one third of operators ran some AI training or inference in 2025.
- Outages: one in ten outages is serious or severe ([Uptime 2025](https://www.uptimeinstitute.com/about-ui/press-releases/uptimes-15th-annual-global-data-center-survey-results-shows-both-commitment-and-hesitancy); [Uptime 2026](https://www.uptimeinstitute.com/about-ui/press-releases/16th-annual-2026-global-data-center-survey-deployment-of-high-density-racks-rising-fast-operators-face-continued-recruiting-and-retention-pressures)).

### Inferences
- With North American vacancy at 1% and new leases signed for 2028 delivery, a data center capacity forecast is really a forecast of construction and power delivery dates. The Loudoun and PJM figures above point the same way.
- Contracts are getting longer and more prepaid: take-or-pay deals at Micron, 5-year GPU contracts at Nebius, customer prepayments at CoreWeave. Data roles track commitments as well as usage.
- The job seeker's strongest fit is the "make the records agree" work:
  - meter data to bills (Vantage);
  - drawings to inventory to contracts (CoreSite);
  - purchase orders to shipments to sites (Nebius, Microsoft, Legrand).

### Gaps
- Asking rent per kW per month in Northern Virginia: CBRE's page text gives only the change (up 1.5% for requirements of 10 MW or more), and its figure tables could not be read. CBRE's H2 2025 figures were not opened.
- Equinix's interconnection share for 2025, a CoreSite churn rate, a typical WUE, the exact Uptime PUE averages, and sourced 2025 or 2026 lead times for transformers, switchgear and generators.
- Alphabet's and Oracle's 2025 and 2026 capital spending: the Alphabet pages load by script, and Oracle was not attempted.
- GPU utilization definitions (NVIDIA's DCGM and nvidia-smi documentation, the PaLM paper's MFU) were not re-opened in this run.

---

## 3. Rules and standards, with status in December 2026

### Takeaway
For these roles, three groups of rules matter, in this order:
1. **The Northern Virginia power and land rules**: PJM capacity prices, PJM's large-load rules, Dominion's GS-5 rate class (from January 1, 2027), Loudoun's end of by-right approval and its November 2026 pause, and the 2026 state laws. They decide when and where capacity can be sold, and what it costs to reserve power.
2. **The audit reports customers ask for**: SOC 2 and ISO 27001.
3. **Facility vocabulary**: Uptime Tiers, TIA-942, ASHRAE, the NEC and OCP rack power.

No posting names any of these, so know each in two sentences and spend your study time on group 1.

### 3.1 Facility design and operations standards

**Uptime Institute Tier Standard: Topology (Tier I to IV), and Tier certification** (**More important**)
- **Tag reason:** CoreSite, Vantage, Microsoft and Vultr's architecture team use Tier language in contracts and design. The site already covers the four Tiers, so learn only the certification types.
- **What it is:** Uptime Institute's standard rates a site's infrastructure design in four levels, by its redundant components and distribution paths, with performance tests ([Uptime, Tier Standard: Topology](https://uptimeinstitute.com/publications/asset/tier-standard-topology)).
  - Tier I is basic capacity.
  - Tier II adds redundant capacity components on a single path.
  - Tier III is concurrently maintainable: any component or path can be taken out for planned work without affecting IT.
  - Tier IV is fault tolerant: one failure or path interruption does not affect IT ([Uptime, Tiers](https://uptimeinstitute.com/tiers)).
- **Design versus constructed facility:** there are three certifications ([Uptime, Tier Certification](https://uptimeinstitute.com/tier-certification)).
  - TCDD (Tier Certification of Design Documents) reviews the drawings.
  - TCCF (Tier Certification of Constructed Facility) checks that the finished site was built as designed and passes its tests. It guards against cost-cutting changes and construction errors.
  - TCOS (Tier Certification of Operational Sustainability) rates how the site is run.
  - "Designed to Tier III" can mean only TCDD.
  - Uptime counts more than 4,500 Tier Certifications in more than 120 countries (undated figure, [Uptime, Tiers](https://uptimeinstitute.com/tiers)).
- **Who it applies to:** voluntary. Owners and operators choose it, and colocation buyers ask for it in RFPs.
- **What it means for these roles:**
  - Capacity: the redundancy design sets usable capacity. For example, 2N sells only half of what is installed.
  - Program and support: Tier III allows planned maintenance without downtime, which shapes maintenance windows and customer notices.
- **Status, December 2026:** in use. Uptime's pages show no edition number and no 2025 or 2026 revision.

**ANSI/TIA-942** (**Less important**)
- **Tag reason:** one sentence is enough. It is the cabling-and-infrastructure alternative to Uptime, and no posting names it.
- **What it is:** the Telecommunications Industry Association's standard for the physical infrastructure of a data center (cabling, architecture, power, cooling, security), with an independent certification program ([TIA-942 standard page](https://tiaonline.org/products-and-services/tia942certification/ansi-tia-942-standard/); [TIA-942 certification](https://tiaonline.org/products-and-services/tia942certification/)).
- **Who it applies to:** enterprise, hyperscale, colocation, edge and modular sites ([TIA-942 standard page](https://tiaonline.org/products-and-services/tia942certification/ansi-tia-942-standard/)).
- **What it means for these roles:** it appears in colocation RFPs. A TIA rating is not an Uptime Tier.
- **Status, December 2026:** the current revision appears to be C. TIA's "buy" link names "942-c", but the page shows no year. TIA says the standard is updated for AI, higher power density and sustainability. No addendum was found. The site's "Rated-1 to Rated-4" levels were not re-checked.

**ANSI/BICSI 002 (design) and 009 (operations)** (**Can skip**)
- **Tag reason:** a design engineers' reference, and no posting names it.
- **What it is:** BICSI's data center design standard (002) and data center operations standard (009) ([BICSI standards store](https://www.bicsi.org/standards/available-standards-store)).
- **Who it applies to:** designers and operators who choose to follow it.
- **What it means for these roles:** mention 009 only in an operations interview.
- **Status, December 2026:** ANSI/BICSI 002-2024 and 009-2024 are listed as current, and no newer draft is listed ([BICSI standards store](https://www.bicsi.org/standards/available-standards-store)).

**ASHRAE TC 9.9 thermal guidelines and liquid cooling classes** (**Less important**)
- **Tag reason:** know the 18 to 27 °C recommended inlet range and that liquid cooling classes exist. No posting names ASHRAE.
- **What it is:** guidance from ASHRAE's technical committee 9.9 on air temperature and humidity ranges for IT equipment, and on water temperature classes (W17 to W+) for liquid cooling. The site covers both, citing the 5th edition reference card.
- **Who it applies to:** voluntary. Operators design to it, and colocation contracts often quote it.
- **What it means for these roles:** warmer water classes need fewer chillers. Dense GPU racks push sites toward liquid cooling, which changes what a hall can hold.
- **Status, December 2026:** not verified. ashrae.org refused automated reading, so whether a new edition or new liquid cooling classes appeared in 2025 or 2026 is unknown.

**Open Compute Project (OCP)** (**Less important**)
- **Tag reason:** it matters to Vultr's data center architecture team, Microsoft and Legrand's rack and power lines. No posting names it.
- **What it is:** a foundation where companies publish open hardware designs. Its Rack and Power group covers 19-inch racks, the 21-inch Open Rack, and rack power and battery shelves ([OCP, Rack and Power](https://www.opencompute.org/projects/rack-and-power)).
- **Who it applies to:** hyperscalers, GPU clouds and hardware makers who adopt the designs.
- **Key 2026 specifications** ([OCP, Rack and Power](https://www.opencompute.org/projects/rack-and-power)), with dates taken from file names, not formal release notices:
  - Open Rack v3 documents: base spec, power shelf, battery backup shelf, 48 V power supply.
  - Open Rack Wide V1.0.x, with files dated April 17, 2026.
  - A High Power Rack V2 with a 72 kW power shelf.
  - Plus or minus 400 V DC power supplies, and 100 kW and 160 kW DC power shelves.
  - The Mt. Diablo disaggregated power rack spec V1.0.0, uploaded October 2026.
- **What it means for these roles:** power per rack is heading past 100 kW, with separate power cabinets beside the racks. That changes capacity math per row and what logistics must ship.
- **Status, December 2026:** active ([OCP blog](https://www.opencompute.org/blog)).
  - The October 2026 Global Summit in San Jose drew about 15,000 people, up 38% (post of October 20, 2026).
  - A December 3, 2026 post is titled "Designing the 1 MW AI Rack".
  - An IDC forecast reported by OCP on October 13, 2026 puts spending on OCP-recognized gear at $800 billion in 2029. This is secondary for the number.

### 3.2 Electrical and fire codes

**NFPA 70, the National Electrical Code (NEC)** (**Less important**)
- **Tag reason:** the 80% continuous-load rule matters for CoreSite circuit capacity. The rest is for electricians.
- **What it is:** the US model code for electrical installations. Each state adopts an edition.
- **Who it applies to:** anyone who designs or installs electrical work, through the state building code.
- **What it means for these roles:** capacity analysts size circuits with its continuous-load rule. In Virginia, quote the 2020 edition.
- **Status, December 2026:** Virginia enforces the 2020 NEC through the 2021 Uniform Statewide Building Code, in effect since January 18, 2024 ([DHCD, Codes](https://www.dhcd.virginia.gov/codes)).
  - The 2024 code cycle was still at the proposed-regulation stage, with board committees meeting May 11, 2026 ([DHCD memo, April 30, 2026](https://dhcd.virginia.gov/sites/default/files/DocX/2024-code-development-cycle/stakeholder-memo-april-30.pdf)).
  - Which NEC edition the 2024 code will use was not found.
  - NFPA's 2026 edition exists according to Wikipedia, which gives no citation ([Wikipedia, NEC, secondary](https://en.wikipedia.org/wiki/National_Electrical_Code)). Its issue date and changes were not verified.

**NFPA 70E (electrical safety in the workplace)** (**Can skip**)
- **Tag reason:** it matters for people who work on or near live equipment, not for office roles. The site's safety section already mentions it.
- **What it is:** NFPA's standard for protecting workers from electrical hazards such as arc flash.
- **Status, December 2026:** not verified. NFPA pages load by script, so the current edition and the next edition's status are unknown.

**NFPA 75 (fire protection of IT equipment) and NFPA 76 (fire protection of telecommunications facilities)** (**Can skip**)
- **Tag reason:** facility engineers' detail, and no posting names them.
- **Status, December 2026:** not verified, for the same reason. Whether NFPA has merged or plans to merge them is unknown.

### 3.3 Security and audit frameworks (what customers ask a cloud or colocation provider for)

**SOC 2** (**Less important**)
- **Tag reason:** every cloud and colocation employer here hands customers a SOC 2 report, and solutions and support people field those requests. No posting names it.
- **What it is:** an audit report by an independent CPA firm on a service company's controls, under criteria set by the AICPA. The criteria are grouped as Security, Availability, Processing Integrity, Confidentiality and Privacy ([AICPA, SOC 2](https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2)).
  - A colocation report covers physical and environmental controls such as badge access and cooling monitoring.
  - Type 1 checks control design on one date. Type 2 checks that controls worked over a period. This is a standard background fact, not re-checked on an AICPA page in this run.
- **Who it applies to:** service providers whose customers need assurance.
- **Status, December 2026:** the criteria are being revised.
  - The AICPA published an exposure draft of "Proposed 2027 SOC 2 Trust Services Criteria and Description Criteria", dated November 16, 2026.
  - It also put out SOC 2 and AI assurance (AIUC-1) material dated December 7, 2026 ([AICPA, SOC 2](https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2)).

**ISO/IEC 27001:2022** (**Less important**)
- **Tag reason:** the international counterpart that EU customers ask for, and OVHcloud is European. No posting names it.
- **What it is:** the international standard for an information security management system. Companies are certified by accredited bodies.
- **Status, December 2026:** the 2022 edition, with Amendment 1 of February 2024, is current. The amendment asks firms to consider whether climate change is a relevant issue.
  - Certificates under the 2013 edition had to move to the 2022 edition by October 31, 2025 ([Wikipedia, ISO/IEC 27001, secondary](https://en.wikipedia.org/wiki/ISO/IEC_27001), citing ISO and UKAS).
  - Any certificate shown in an interview should name 2022.

**PCI DSS v4.0.1** (**Can skip**)
- **Tag reason:** it matters only to colocation customers that handle card data.
- **What it is:** the card industry's security standard for anyone who stores, processes or transmits card data.
  - A colocation provider's physical security (cameras, badge logs, visitor rules) covers part of a customer's requirements. The customer covers the rest. This shared-responsibility point is background, not re-checked in this run.
- **Status, December 2026:** v4.0.1 is the only active version.
  - It was published June 11, 2024, with no new or deleted requirements, and v4.0 was retired December 31, 2024 ([PCI SSC, v4.0.1](https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1)).
  - The future-dated requirements kept their date. The March 31, 2025 date itself was not seen on a page in this run.
  - The newest posts still cite v4.0.1, for example a mapping to the EU's DORA law on December 14, 2026 ([PCI SSC blog](https://blog.pcisecuritystandards.org/)).
  - No v4.0.2 or v5 has been announced.

### 3.4 Energy reporting

**EU Energy Efficiency Directive (EU) 2023/1791 and the data centre rating scheme** (**Less important**)
- **Tag reason:** it binds OVHcloud's and Nebius's European sites. Other employers here are US-based.
- **What it is:** the EU's energy efficiency law. Under it, data centres above a size threshold report energy, water, renewable energy and waste heat reuse to a European database, under Delegated Regulation (EU) 2024/1364 ([European Commission, data centres](https://energy.ec.europa.eu/topics/energy-efficiency/energy-efficiency-targets-directive-and-rules/energy-efficiency-directive/energy-performance-data-centres_en)).
  - The directive was adopted July 25, 2023.
  - Member states had to make it national law by October 11, 2025 ([European Commission, EED](https://energy.ec.europa.eu/topics/energy-efficiency/energy-efficiency-targets-directive-and-rules/energy-efficiency-directive_en)).
- **What it means for these roles:** data and program staff build the numbers that are reported. Ratings, and later minimum performance standards, could penalize older, less efficient sites.
- **Status, December 2026** ([European Commission, data centres](https://energy.ec.europa.eu/topics/energy-efficiency/energy-efficiency-targets-directive-and-rules/energy-efficiency-directive/energy-performance-data-centres_en)):
  - September 21, 2026: the Commission proposed the rating scheme and reported on the 2024 data.
  - September 21 to December 14, 2026: a consultation on minimum performance standards ran.
  - Second quarter of 2027: a legislative proposal is planned.
  - The same page says data centres use about 1.5% of world electricity (415 TWh), and that this is expected to reach 945 TWh by 2030.
  - The reporting threshold (500 kW in the brief) and the yearly deadline were not visible on the pages read.

**ISO/IEC 30134 series (PUE is part 2, WUE is part 9)** (**Can skip**)
- **Tag reason:** the formulas matter. The ISO document numbers do not.
- **Status, December 2026:** not verified. iso.org refused automated reading.

**US data center energy or water reporting rules** (**Can skip**)
- **Status, December 2026:** none verified in this run.

### 3.5 Virginia and PJM rules

**Dominion Energy Virginia's large-load rate class, Rate Schedule GS-5** (**More important**)
- **Tag reason:** from January 1, 2027 it sets what most large data centers in Dominion's area pay for power and how long new ones must commit. It touches CoreSite, Vantage's billing team, Microsoft and AWS, and it was upheld in court on the day these notes were written.
- **What it is:** a new rate class for "high energy demand customers": a contracted or measured demand of 25 MW or more and an average annual load factor of 75% or more, excluding contracted defense facilities (Code § 56-596.7(A), as quoted in the opinion below). Load factor is average use divided by peak use; data centers run nearly flat, so most qualify. Dominion proposed the class in its 2025 biennial review, filed in March 2025. A biennial review is the SCC's rate review held every two years. Dominion's witness said the test covered 139 current customers, mostly data centers ([Supreme Court of Virginia opinion, December 23, 2026](https://www.vacourts.gov/opinions/opnscvwp/1260277.pdf)).
  - Minimum demand charges: each customer pays for the higher of its actual demand or a set share of its contracted demand, separately for generation, transmission and distribution. The generation share is 60%. For transmission and distribution the opinion says 85% in one passage and 80% in another, so check the SCC order before quoting that number.
  - (Review 2026-12-23: the SCC's news release on its order of November 25, 2025 gives 85% of contracted transmission and distribution demand and 60% of generation demand; the 80% is from one Dominion witness's testimony. The SCC fact sheet of February 24, 2026 adds that customers served since before January 1, 2016 are exempt from the minimum; [SCC news release](https://www.scc.virginia.gov/about-the-scc/newsreleases/release/2025/scc-rules-in-dev-biennial-review-case.html); [SCC fact sheet](https://www.scc.virginia.gov/media/sccvirginiagov-home/about-the-scc/fact-sheets/scc-data-center-initiatives-02-2026.pdf).)
  - New high-load customers must sign fixed 14-year contracts. Existing customers that meet the test pay the minimum demand charges but are not held to the 14-year term.
  - Customers above 5 MW may buy power from a competitive supplier instead of Dominion ("shopping customers"). They still pay the minimum demand charges, but the PJM capacity costs they already pay through their supplier are taken off the generation charge.
  - Why Dominion asked for it: as of July 2025 it had signed service agreements with data center customers asking for over 40 GW, more than twice the current need of its whole system, and it expects about $40 billion of infrastructure costs over five years. The minimum charges guard other customers against "stranded" costs, meaning grid built for a customer that then uses less or leaves (same opinion).
- **Who it applies to:** Dominion customers that meet the 25 MW and 75% test.
- **What it means for these roles:** a large customer now pays for most of the power it reserves even if it draws less. That is the same contracted-versus-drawn gap colocation providers already manage, now with a utility bill attached. Billing teams (Vantage), capacity analysts (CoreSite) and site procurement (Microsoft) will see it in budgets and contracts (my reading).
- **Status, December 2026:** approved and upheld.
  - The SCC's final order approved Rate Schedule GS-5 effective January 1, 2027, with the 14-year term for customers signing an Electric Service Agreement on or after that date. The opinion does not give the order's date.
    - (Review 2026-12-23: the SCC announced its final order on November 25, 2025, in Case PUR-2025-00058; [SCC news release](https://www.scc.virginia.gov/about-the-scc/newsreleases/release/2025/scc-rules-in-dev-biennial-review-case.html); [SCC fact sheet](https://www.scc.virginia.gov/media/sccvirginiagov-home/about-the-scc/fact-sheets/scc-data-center-initiatives-02-2026.pdf).)
  - On December 23, 2026, the Supreme Court of Virginia affirmed the order in Retail Energy Advancement League v. State Corporation Commission, Record No. 260277. It rejected the antitrust, state law and federal preemption challenges brought by the Retail Energy Advancement League (REAL), which argued mainly for the shopping customers' right to buy from competitive suppliers ([opinion](https://www.vacourts.gov/opinions/opnscvwp/1260277.pdf)).
    - (Review 2026-12-23: four searches found no news report of this ruling yet, only the court's own opinion, so the site attributes it to the opinion.)
  - Dominion's business rates page did not list GS-5 yet on December 23, 2026 ([Dominion business rates](https://www.dominionenergy.com/virginia/rates-and-tariffs/business-rates)).
  - Related: the NextEra and Dominion merger release says large-load customers would pay their fair share of generation costs through large-load tariffs ([Dominion 8-K, May 18, 2026](https://www.sec.gov/Archives/edgar/data/715957/000119312526227930/d158175dex991.htm)).

**Virginia's 2026 demand flexibility law for large customers, Code of Virginia § 56-596.7** (**Less important**)
- **Tag reason:** it will pay data centers to cut load at peak times, but the programs only take shape in 2027.
- **What it is:** demand flexibility means a customer lowers its power use when the grid is stressed, usually for a payment. Using the same 25 MW and 75% load factor test as GS-5, the law requires the two large investor-owned utilities (the Code's "Phase I and Phase II Utilities", Appalachian Power and Dominion) to file a voluntary demand flexibility program for these customers with the SCC by January 15, 2027. The SCC must rule by November 30, 2027, and cooperatives must set up programs by January 1, 2029. Incentives must depend on measured and verified peak reductions ([Code of Virginia § 56-596.7](https://law.lis.virginia.gov/vacode/title56/chapter23/section56-596.7/)).
- **Status, December 2026:** in the Code, from 2026 Acts chapters 377 and 378 (HB 284 and SB 371). The utility filings are due January 15, 2027.

**PJM capacity auctions and the price cap** (**More important**)
- **Tag reason:** this is the clearest sign that power, not land, limits Northern Virginia. It feeds every power bill.
- **What it is:** PJM, the grid operator for 13 states including Virginia, runs a yearly auction (the Base Residual Auction) to buy enough power plant capacity for a future year, which runs from June to May. The price is per MW-day, and the cost flows through utilities into bills.

| Delivery year | Clearing price per MW-day | Posted | Notes |
|---|---|---|---|
| 2025/2026 | $269.92 for most of PJM; $444.26 in the Dominion zone; $466.35 in BGE | 2024 (date not re-checked) | ([PJM, July 22, 2025](https://insidelines.pjm.com/pjm-auction-procures-134311-mw-of-generation-resources/)) |
| 2026/2027 | $329.17, the cap; floor $177.24 | July 22, 2025 | 146,244 MW including FRR areas. FRR (Fixed Resource Requirement) areas are utilities that line up their own capacity outside the auction. The peak load forecast rose more than 5,400 MW, driven largely by data centers ([PJM](https://insidelines.pjm.com/pjm-auction-procures-134311-mw-of-generation-resources/)) |
| 2027/2028 | $333.44, the cap | December 17, 2025 | $16.4 billion. 6,623 MW short of the reliability requirement. Nearly 5,100 MW of the about 5,250 MW forecast increase came from data centers ([PJM](https://insidelines.pjm.com/pjm-auction-procures-134479-mw-of-generation-resources/)) |
| 2028/2029 | $325, the cap | July 14, 2026 | About $16.4 billion; 6,831 MW short ([PJM](https://insidelines.pjm.com/pjm-capacity-auction-procures-138318-mw-of-generation-resources-as-work-continues-to-address-growing-electricity-demand/)) |
| 2029/2030 | $337.83, the cap | December 22, 2026 | $16.2 billion. 16,313 MW short. Reserve margin 7.1% against a 20.4% target. Forecast peak 171,916 MW, growth mainly from data centers ([PJM](https://insidelines.pjm.com/pjm-capacity-auction-underscores-urgent-need-for-new-electricity-supply/)) |

- **The cap:** FERC approved a temporary price "collar" (a cap and a floor) early in 2025, after a complaint by Pennsylvania Governor Josh Shapiro. It was about $325 and about $175 per MW-day, for 2026/2027 and 2027/2028 ([PJM, 2025 in review](https://insidelines.pjm.com/2025-in-review-pjm-market-rules-support-efficiency-resource-adequacy/)).
  - FERC extended it on April 28, 2026 to the 2028/2029 and 2029/2030 auctions ([PJM, April 30, 2026](https://insidelines.pjm.com/ferc-approves-capacity-auction-price-collar-to-next-two-capacity-auctions/)).
  - The cap actually applied differed each year, from $325 to $337.83. The posts do not explain why.
- **Who it applies to:** utilities and power suppliers in PJM. Data centers feel it through their power bills.
- **What it means for these roles:**
  - Capacity: energization dates may slip.
  - Billing: capacity costs flow into the utility tariff that a developer like Vantage passes to tenants.
  - Procurement and TPM: on-site power gear is in demand.
- **Status, December 2026:** four auctions in a row cleared at the cap. The collar approved so far covers auctions through 2029/2030.

**PJM's large-load plan, the backstop purchase and ride-through rules** (**Less important**)
- **Tag reason:** know that new data centers may be connected on condition they accept curtailment, and that a one-time backstop purchase is set for 2027. Details are still moving.
- **What it is:** on January 16, 2026, the PJM Board issued a six-part plan for data center growth ([PJM, February 25, 2026](https://insidelines.pjm.com/pjm-stakeholders-begin-work-on-boards-plan-to-reliably-integrate-large-loads/)):
  1. A one-time reliability backstop purchase.
  2. Keeping the price collar.
  3. An expedited interconnection track for shovel-ready supply projects of 250 MW or more.
  4. "Connect and manage" for large loads that do not bring their own generation. They could be cut off in emergencies before demand response is called.
  5. Better load forecasting.
  6. A market review.
  - The same day, the White House energy council and all 13 PJM governors sent principles asking for a backstop purchase by September 2026 (same source, secondary for that letter).
- **The backstop purchase:** FERC accepted it on September 29, 2026 and suspended it to February 28, 2027 ([PJM, September 30, 2026](https://insidelines.pjm.com/ferc-accepts-pjm-reliability-backstop-proposal/)).
  - PJM's amended version of October 29, 2026 buys about 6,800 MW of new supply, on contracts of up to 15 years, at no more than a weighted average of $555 per MW-day ([PJM, October 29, 2026](https://insidelines.pjm.com/pjm-files-amended-reliability-backstop-proposal/)).
  - Costs go to utilities based on their large-load growth. Results are due May 10, 2027.
- **Ride-through rules:** on November 16, 2026, PJM filed rules requiring loads of 50 MW or more to "ride through" voltage and frequency dips, meaning stay connected instead of dropping off. The proposed effective date is January 16, 2027 ([PJM, November 16, 2026](https://insidelines.pjm.com/pjm-proposes-new-rules-to-protect-grid-reliability-as-data-center-demand-grows/)).
- **Curtailment of loads without their own supply:** Virginia's Executive Order 22 of September 18, 2026 names this PJM program the Interim Resource Adequacy Service (IRAS) and says it was still waiting for FERC approval ([EO 22](https://www.governor.virginia.gov/media/governorvirginiagov/governor-of-virginia/pdf/eo/eo-22-establishing-va-data-center-accountability-and-ai-initiatives.pdf)). Its later status was not checked.

**FERC rules on large-load interconnection and co-location** (**Can skip**)
- **Tag reason:** federal detail. PJM's own rules above are what change a data center's plans.
- **What it is:** FERC is the federal regulator of interstate power markets. Co-location means a data center built at a power plant.
- **Status, December 2026:** the Department of Energy's October 2025 letter and FERC's response were not verified, because ferc.gov refused the request. FERC held a reliability technical conference on large loads on October 21, 2026 ([PJM, October 22, 2026](https://insidelines.pjm.com/pjm-ferc-focus-on-large-load-challenges-at-tech-conference/)).

**Proposed NextEra and Dominion merger (SCC case PUR-2026-00112)** (**Less important**)
- **Tag reason:** Dominion is the utility for these Northern Virginia data centers, but the deal is pending and changes no rate yet.
- **What it is:** an all-stock merger announced May 18, 2026 ([Dominion 8-K, May 18, 2026](https://www.sec.gov/Archives/edgar/data/715957/000119312526227930/d158175dex991.htm)).
  - Dominion shareholders get 0.8138 NextEra shares per share and a one-time $360 million cash payment. NextEra holders would own about 74.5%.
  - The combined company is to be called NextEra Energy, with headquarters in Juno Beach, Florida and Richmond, Virginia. Dominion Energy Virginia keeps its name.
  - Customers would get $2.25 billion of bill credits over two years after closing.
  - The release cites more than 130 GW of large-load opportunities.
  - Closing is expected 12 to 18 months after the announcement.
- **Status, December 2026:** the SCC held its evidentiary hearing from November 17, 2026. Its final order is due January 11, 2027 ([SCC, merger updates](https://www.scc.virginia.gov/about-the-scc/dominion-nextera-merger-updates/); [SCC release, September 22, 2026](https://www.scc.virginia.gov/about-the-scc/newsreleases/release/scc-schedules-public-hearings-in-hampton-roads/and-northern-virginia-on-dominion-nextera-case.html)).

**Loudoun County data center zoning (Data Center Standards and Locations, CPAM-2024-0001 and ZOAM-2024-0001)** (**More important**)
- **Tag reason:** it governs where CoreSite, Vantage, Microsoft and AWS can add buildings in Loudoun County. Interviewers in Northern Virginia raise it.
- **What it is:** a county plan and zoning change in two phases.
  - The project started February 6, 2024, and the two-phase plan was approved July 2, 2024.
  - **Phase 1 was adopted March 18, 2025.** It made data centers a conditional use that needs a special exception, a case-by-case approval vote by the Board of Supervisors, in areas where they had been allowed by right. By right means allowed under existing zoning without a vote.
  - Applications accepted before February 12, 2025 may continue without a special exception ([Loudoun, Data Center Standards](https://www.loudoun.gov/datacenterstandards); [Loudoun, Land Use](https://www.loudoun.gov/6410/Data-Centers-Land-Use)).
  - The county says it cannot impose a moratorium, because state law requires each application to be considered on its merits ([Loudoun, Land Use](https://www.loudoun.gov/6410/Data-Centers-Land-Use)). The November 2026 pause below works inside that rule: it delays votes within the one year the law allows for a decision.
- **Who it applies to:** new data centers and substations in Loudoun.
- **What it means for these roles:** new capacity now has a public approval step, which adds time to every site plan and capacity forecast. With the pause, few new Loudoun approvals can come before summer 2027 (my reading).
- **Status, December 2026:** votes are paused while Phase 2 is written.
  - **On November 17, 2026, the Board paused action on legislative data center and electrical substation applications for up to 12 months**, the most Virginia law allows, retroactive to September 15, 2026. It could affect 33 active applications. It does not cover the Route 28 Tax District or applications that follow administrative (staff) processes, and exceptions may be made for grid reliability or an expiring decision deadline. Developers can still apply, staff keep reviewing, and Planning Commission hearings go on. The pause ends when the Board adopts the Data Center Standards and Locations amendments, expected in summer 2027 ([Loudoun News Flash, November 18, 2026](https://www.loudoun.gov/m/newsflash/Home/Detail/10993)).
  - Phase 2 covers policy guidance and use-specific zoning standards for data centers and substations.
  - Open house materials were posted in September 2026 ([Loudoun, Data Center Standards](https://www.loudoun.gov/datacenterstandards)).
  - Noise amendments are expected in spring or summer 2027 ([Loudoun, Noise](https://www.loudoun.gov/6405/Data-Centers-Noise-and-Air-Quality)).
  - In February 2026 the Board backed putting new transmission lines in existing corridors.
  - In late July 2026 the county began studying whether it can regulate on-site generation, with results expected before the Board in winter 2026 ([Loudoun, Energy](https://www.loudoun.gov/6404/Data-Centers-Energy-Issues-and-Considera)).

**Prince William Digital Gateway rezonings, voided in court** (**Less important**)
- **Tag reason:** the largest proposed data center corridor in Northern Virginia is blocked, which shows that an approval can be undone in court. One or two sentences are enough unless the interview is about Northern Virginia supply.
- **What it is:** in December 2023 the Prince William County Board approved three rezonings on land previously zoned for agriculture: Compass (884 acres, 11.5 million square feet), Digital Gateway North (534 acres, 7 million square feet) and Digital Gateway South (342 acres, 3.7 million square feet), for as many as 37 data centers ([Court of Appeals of Virginia, March 31, 2026](https://www.vacourts.gov/opinions/opncavwp/1584254.pdf)).
  - The Circuit Court found that the county's advertising for the December 2023 public hearing broke Code § 15.2-2204(A) and the county zoning ordinance, so all three rezonings were "void ab initio", meaning void from the start, as if never passed. That final order took effect September 15, 2025.
  - On March 31, 2026, the Court of Appeals of Virginia affirmed in a published opinion and kept a partial stay that bars land disturbance and construction while any further appeal to the Supreme Court of Virginia is possible (same source).
- **Status, December 2026:** blocked as of the March 31, 2026 opinion. Whether anyone appealed to the Supreme Court of Virginia, and with what result, was not checked.
  - (Review 2026-12-23: Prince William County's page, updated August 5, 2026, says that after a Court of Appeals order of July 29, 2026 the zoning of the properties went back to what it was before the Board's approval, while the Comprehensive Plan amendment stays; [county page](https://www.pwcva.gov/department/planning-office/pw-digital-gateway).)

**Virginia Executive Order 22 (2026), the Virginia Data Center Accountability Framework** (**Less important**)
- **Tag reason:** it sets the state's direction for every Virginia data center project, but most of its parts are studies and rules due in 2027.
- **What it is:** an order signed by Governor Abigail Spanberger on September 18, 2026, effective on signing, with the Office of the Chief Energy Officer in charge ([EO 22](https://www.governor.virginia.gov/media/governorvirginiagov/governor-of-virginia/pdf/eo/eo-22-establishing-va-data-center-accountability-and-ai-initiatives.pdf)). Its five pillars are community transparency, the environment, affordability, clean energy and grid reliability, and the workforce.
  - In force at once: state agencies may not sign new nondisclosure agreements that hide material facts about a proposed data center, and the Virginia Economic Development Partnership (VEDP) gives no site-readiness or expedited-permitting help to new data center projects with a peak demand of 25 MW or more.
  - Due later: a planning and community engagement toolkit for localities within 120 days (about January 16, 2027, my count); DEQ plans for faster noise rules, a cumulative review of backup generators that includes retrofitting Tier II units to Tier IV, and rules for "cooling water scarcity areas", starting with the Eastern Virginia Groundwater Management Area, each within 180 days; siting recommendations within 240 days; and "VA-LEAD" criteria, a tiered score for responsible data centers modeled on LEED, by the end of 2027.
  - Costs: the state is to press for charging the costs of PJM's backstop purchase to the data center loads that cause them.
  - It refers to "a first-in-the-nation energy consumption tax" on data centers as already in place, without naming the law (see Gaps).
- **Status, December 2026:** in force; its first deadlines fall in January to May 2027.

**Virginia's 2026 data center siting law, Code of Virginia § 15.2-2209.5** (**Less important**)
- **Tag reason:** it adds a sound and site study to every large rezoning in the state. One sentence is enough.
- **What it is:** for a "high energy use facility", meaning one expected to need 100 MW or more from the utility, a locality must require a site assessment before approving a rezoning, special exception or special use permit ([Code of Virginia § 15.2-2209.5](https://law.lis.virginia.gov/vacode/title15.2/chapter22/section15.2-2209.5/)).
  - The assessment must cover sound impact on homes and schools within 500 feet.
  - The locality may add groundwater and surface water, farmland, parks, historic sites and forests.
  - The utility must describe the substations and transmission voltage that will serve the facility.
- **Who it applies to:** localities and applicants for new facilities of 100 MW or more. Expansions that stay within the threshold are excluded.
- **Status, December 2026:** in the Code. Its history note reads 2026 Acts, chapters 567 and 568 (HB 153 and SB 94). The page does not show the effective date.

**Virginia's sales and use tax exemption for data center equipment, Code of Virginia § 58.1-609.3 (18) and (19)** (**Less important**)
- **Tag reason:** it shapes operator economics and comes up in local news, but rarely in an interview for these roles.
- **What it is:** no state sales tax on computer equipment and enabling software, chillers and backup generators bought for a qualifying data center, including upgrades and replacements ([Code of Virginia § 58.1-609.3](https://law.lis.virginia.gov/vacode/title58.1/chapter6/section58.1-609.3/)).
- **Who qualifies:**
  - Standard test: at least $150 million of new investment and 50 new jobs paying at least 1.5 times the local average wage, under an agreement (MOU) with the Virginia Economic Development Partnership.
  - In distressed localities: $70 million and 10 jobs.
  - The exemption runs through June 30, 2035.
  - Longer terms for very large operators: through 2040 at $35 billion and 1,000 jobs, and through 2050 at $100 billion and 2,500 jobs ([same](https://law.lis.virginia.gov/vacode/title58.1/chapter6/section58.1-609.3/)).
- **Cost:** JLARC put the exemption at $928 million of tax savings in fiscal year 2023, used by about 90% of the industry ([JLARC, Data Centers in Virginia](https://jlarc.virginia.gov/landing-2024-data-centers-in-virginia.asp)).
- **Status, December 2026:** in force. The Code's history note lists no amending act after 2023. That suggests no change in the 2025 or 2026 sessions, but the page warns its list may be incomplete. The 2025 and 2026 bills could not be checked, because the state's bill site loads by script.

**Noise rules** (**Less important**)
- **Tag reason:** a top resident complaint in Loudoun, and it touches site work at CoreSite, Vantage and Microsoft.
- **What it is:** Loudoun's zoning ordinance limits noise to 55 dBA at the receiving property line for homes. dBA is a sound level weighted toward what people hear ([Loudoun, Noise](https://www.loudoun.gov/6405/Data-Centers-Noise-and-Air-Quality)).
  - Data centers must file a noise study before construction, and another 1 to 12 months after the first occupancy permit.
  - The county has no rule yet for low-frequency or tonal hum.
  - JLARC found data center noise is low-frequency and not loud enough to harm hearing, but some neighbors report harm to their well-being. Local penalties are typically capped at $500 ([JLARC](https://jlarc.virginia.gov/landing-2024-data-centers-in-virginia.asp); 2024 study, still the state reference).
- **Status, December 2026:** in force, with noise amendments expected in 2027.

**Water** (**Less important**)
- **Tag reason:** a public concern and a WUE topic, but no posting names it.
- **What it is** ([Loudoun, Water](https://www.loudoun.gov/6402/Data-Centers-Water-Considerations)):
  - Loudoun Water's reclaimed wastewater system delivered more than 750 million gallons to about 40 customers in 2025.
  - Data centers are 9% of potable water use on an average day.
  - Since March 2025, the special exception process shows the public the water impact of new proposals.
  - JLARC found most data centers use about as much water as a large office building or less, with a few using much more ([JLARC](https://jlarc.virginia.gov/landing-2024-data-centers-in-virginia.asp)).
- **Status, December 2026:** no separate water rule found beyond the special exception review and the 2026 siting law's optional water study.

**Virginia DEQ backup generator emissions standard** (**Less important**)
- **Tag reason:** it changes what generators data centers buy, which matters to Microsoft procurement, Legrand (Girtz) and Vantage. Two sentences are enough.
- **What it is:** from July 1, 2026, Virginia's Department of Environmental Quality (DEQ) requires Tier 4-equivalent emissions standards (for nitrogen oxides, carbon monoxide and particulates) for new or modified generators at data center sites. This is per Loudoun's summary of DEQ guidance. EPA engine "Tiers" are emission levels, not Uptime Tiers.
  - Most Loudoun data centers use older Tier 2 generators, tested about one hour a week ([Loudoun, Noise and Air Quality](https://www.loudoun.gov/6405/Data-Centers-Noise-and-Air-Quality)).
- **Status, December 2026:** in effect since July 1, 2026.

### Inferences
- In Northern Virginia, new capacity now passes three gates: the county's public approval (since March 18, 2025, and paused in Loudoun until about summer 2027), the grid's ability to deliver power, and from January 1, 2027 the cost of reserving it under GS-5. PJM's auctions show the grid gate getting tighter, with the 2029/2030 shortfall more than double the two before it.
- Standards are mostly settled. The live rules are local and regional power rules, and they change every few months. Quote them with dates.

### Gaps
- Dominion GS-5: the date of the SCC's final order, and whether the transmission and distribution minimum is 80% or 85% (the Supreme Court opinion gives both).
  - (Review 2026-12-23: closed. The SCC's order of November 25, 2025 set 85% for transmission and distribution and 60% for generation; [SCC news release](https://www.scc.virginia.gov/about-the-scc/newsreleases/release/2025/scc-rules-in-dev-biennial-review-case.html).)
- The law behind the "first-in-the-nation energy consumption tax" that Executive Order 22 mentions.
- 2025 and 2026 Virginia General Assembly bills beyond HB 153 and SB 94 (siting) and HB 284 and SB 371 (demand flexibility), including any bill on ratepayer protection or the tax exemption, and the governors' actions on them.
- The Department of Energy's October 2025 letter to FERC, FERC's large-load and co-location orders, their dockets, and FERC's ruling on PJM's IRAS program.
- Prince William Digital Gateway: anything after the Court of Appeals opinion of March 31, 2026.
  - (Review 2026-12-23: the county says the zoning reverted after a Court of Appeals order of July 29, 2026; [county page](https://www.pwcva.gov/department/planning-office/pw-digital-gateway).)
- Noise and water rules in Prince William and Fairfax counties.
- Editions and status of ASHRAE TC 9.9, NFPA 70E, 75 and 76, ISO/IEC 30134, and the 2026 NEC's changes.
- The EU reporting threshold and deadlines, and any US federal or state data center reporting rule.

---

## 4. What changed in 2025 and 2026, with exact dates

### Takeaway
Three things changed the industry in 2025 and 2026:
1. **AI spending kept climbing.** Amazon expects about $220 billion of capital spending in 2026, Microsoft about $170 billion and Meta $135 billion to $145 billion.
2. **Memory became the bottleneck.** Micron's quarterly revenue rose 366% in a year, and HBM is sold out for 2027.
3. **Power became the hard limit in Northern Virginia.** PJM auctions cleared at the cap four times, Loudoun ended by-right approval and then paused its votes on new data centers, Dominion's GS-5 class makes large customers pay for most of the power they reserve from January 2027, and PJM now plans to connect some new loads only if they accept curtailment.

### 4.1 AI spending and campus deals

**Hyperscaler capital spending** (**More important**: the demand behind every employer here)
- **Meta:** 2025 capex was $72.22 billion, and the first 2026 outlook was $115 billion to $135 billion (January 28, 2026) ([Meta Q4 2025](https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Fourth-Quarter-and-Full-Year-2025-Results/default.aspx)).
  - The outlook was narrowed to $135 billion to $145 billion on October 21, 2026 ([Meta Q3 2026](https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx)).
  - Meta's figures include finance lease payments.
- **Microsoft (October 28, 2026)** ([Microsoft FY27 Q1](https://www.microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1)):
  - Calendar 2026 capex of about $170 billion, lower than planned because of third-party capacity delays.
  - $45.2 billion in July to September 2026, including finance leases, and over $50 billion guided for October to December 2026.
  - Azure grew 48%.
- **Amazon (October 29, 2026):** about $220 billion of cash capex in 2026, with $77.3 billion of property and equipment bought in Q3 2026 alone ([Amazon Q3 2026](https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Third-Quarter-Results/default.aspx)).
- **Combined (my arithmetic, not a published total):** about $525 billion to $535 billion for Amazon, Microsoft and Meta in 2026. The three define capex differently. Alphabet and Oracle are not included (see Gaps).

**OpenAI Stargate** (**Less important**: the headline example of AI campus demand; More important at Vantage, which develops one of its sites)
- **January 21, 2025:** the plan was announced: $500 billion over four years in US AI infrastructure, with $100 billion deployed immediately ([OpenAI, Stargate](https://openai.com/index/announcing-the-stargate-project/)).
  - SoftBank has financial responsibility and OpenAI operational responsibility.
  - Oracle and MGX are the other initial equity funders.
  - The technology partners are Arm, Microsoft, NVIDIA, Oracle and OpenAI.
- **September 23, 2025:** five new US sites, bringing planned capacity to nearly 7 GW and over $400 billion of investment over three years ([OpenAI, five new sites](https://openai.com/index/five-new-stargate-sites/)).
  - The sites: Shackelford County, Texas; Doña Ana County, New Mexico; Lordstown, Ohio; Milam County, Texas; and a Midwest site. An October 22, 2025 update placed the Midwest site in Wisconsin, developed with Vantage.
  - The Abilene, Texas flagship already ran on Oracle Cloud.
- **Partner and overseas deals** (secondary, [Wikipedia, Stargate LLC](https://en.wikipedia.org/wiki/Stargate_LLC), citing CNBC, Reuters and others):
  - Stargate UAE (May 22, 2025).
  - OpenAI and AMD, up to 6 GW of GPUs (October 6, 2025).
  - OpenAI and Broadcom, 10 GW of custom hardware (October 13, 2025).
  - A letter of intent for Stargate Argentina, up to $25 billion and 500 MW (October 10, 2025), with no progress reported by May 28, 2026.
- **Status in late 2026:** not verified (see Gaps).

**Neocloud contracts and results** (**Less important** for the group; More important at Nebius and Vultr)
- **Nebius and Microsoft, September 8, 2025:** about $17.4 billion through 2031, up to about $19.4 billion with more services. The term is five years, from Nebius's new Vineland, New Jersey site ([Nebius 6-K](https://www.sec.gov/Archives/edgar/data/1513845/000110465925088312/tm2525580d1_6k.htm)).
  - Vineland is a 300 MW build (secondary: [Wikipedia, Nebius](https://en.wikipedia.org/wiki/Nebius_Group), citing Data Center Dynamics, March 5, 2025).
- **Nebius and Meta, effective November 1, 2025 and disclosed November 12, 2025:** a first order of about $2.9 billion over five years, for two GPU clusters delivered in December 2025 and February 2026 ([Nebius 6-K](https://www.sec.gov/Archives/edgar/data/1513845/000110465925109803/tm2530882d2_6k.htm)).
- **Nebius Q3 2026 (November 12, 2026)** ([Nebius Q3 2026](https://nebius.com/newsroom/nebius-reports-third-quarter-2026-financial-results)):
  - Revenue was $980.8 million, up 571%.
  - Q3 capex was $7.30 billion, and $15.43 billion over the first nine months.
  - Non-current debt was $14.0 billion.
  - In the first nine months of 2026 it raised $10.1 billion of convertible notes and sold $3.9 billion of shares from treasury.
  - Newsroom titles show a $3.5 billion Citi financing facility (October 22, 2026) and a Cloudflare partnership (December 8, 2026) ([Nebius newsroom](https://nebius.com/newsroom)).
- **CoreWeave**, the peer that interviewers compare everyone to:
  - IPO on March 28, 2025, raising $1.5 billion, cut from $2.7 billion.
  - OpenAI contracts of about $12 billion (March 10, 2025), expanded by $6.5 billion to $22.4 billion (September 25, 2025).
  - Meta: $14.2 billion (September 30, 2025).
  - Sources: secondary, [Wikipedia, CoreWeave](https://en.wikipedia.org/wiki/CoreWeave), citing Reuters, Bloomberg and CNBC.
  - Its agreement to buy Core Scientific (announced July 7, 2025, about $9 billion) ended when Core Scientific shareholders rejected it on October 30, 2025 (same source; CoreWeave's release list shows releases on both dates, [CoreWeave news](https://investors.coreweave.com/news/default.aspx)).
  - Meta expanded the relationship by $21 billion on April 9, 2026 (CoreWeave release title).
  - Q3 2026 (November 10, 2026): revenue $3.66 billion, backlog about $132.5 billion, 1.7 GW of active power and 4.6 GW contracted, and 2026 capex guidance of $37 billion to $39 billion ([CoreWeave Q3 2026](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Reports-Strong-Third-Quarter-2026-Results/default.aspx)).
- **Vultr, December 2, 2025:** plans to spend more than $1 billion on a 50 MW cluster of AMD chips in Ohio (secondary: [Wikipedia, Vultr](https://en.wikipedia.org/wiki/Vultr), citing Reuters and Bloomberg).

**Microsoft Fairwater** (**Less important**)
- On November 12, 2025, Microsoft announced Fairwater Atlanta, linked by a dedicated AI network to the first Fairwater site in Wisconsin ([Microsoft blog](https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/)).
- It runs about 140 kW per rack and up to 72 GPUs per rack.

### 4.2 The memory shortage and Micron

**Memory prices and supply** (**More important**: Micron's business, and a cost for every cloud here)
- **TrendForce, December 1, 2026** ([TrendForce DRAM](https://www.trendforce.com/presscenter/news/20261201-13333.html)):
  - DRAM industry revenue passed $192.6 billion in 3Q26, up 24.5% from the prior quarter.
  - Shares: Samsung 37.8%, SK hynix 28.7%, Micron 20.6%.
  - The 4Q26 forecast is conventional DRAM contract prices up 10% to 15%, or 15% to 20% including HBM.
  - Long-term agreements with price ceilings cover nearly half of purchase volume, and PC and phone makers are near the limit of what they can absorb.
- **TrendForce, December 2, 2026** ([TrendForce NAND](https://www.trendforce.com/presscenter/news/20261202-13336.html)):
  - NAND revenue for the top five suppliers was $86.25 billion in 3Q26, up 25.2%.
  - Suppliers have committed about half of their 2027 NAND capacity under long-term agreements, while shifting output toward DRAM and HBM.
- **Effects:**
  - TrendForce headlines report global smartphone production down 19.9% in 3Q26 amid soaring memory prices (December 17, 2026) ([TrendForce](https://www.trendforce.com/presscenter/news/20261217-13359.html)).
  - They also report a cut in TrendForce's 2027 AI server growth forecast to 28% to 29% (December 23, 2026) ([TrendForce](https://www.trendforce.com/presscenter/news/20261223-13370.html)). These are headlines only.
  - OVHcloud adjusted its prices in response to rising RAM and storage prices, and secured the components it needs for fiscal 2027 ([OVHcloud FY2026](https://corporate.ovhcloud.com/sites/default/files/2026-10/ovh_cp_english_vdef.pdf)).
  - Backblaze raised its pay-as-you-go storage price effective May 1, 2026 ([Backblaze Q3 2026](https://ir.backblaze.com/news/news-details/2026/Backblaze-Announces-Third-Quarter-2026-Financial-Results/default.aspx)). The release does not give the old price.

**Micron events** (**More important** at Micron; Less important for the rest)
- **April 17, 2025:** reorganized into four business units ([Micron 2025 release feed](https://investors.micron.com/feed/PressRelease.svc/GetPressReleaseList?LanguageId=1&bodyType=0&pressReleaseDateFilter=3&categoryId=1cb807d2-208f-4bc3-9133-6a9ad45ac3b0&pageSize=-1&pageNumber=0&tagList=&includeTags=true&year=2025&excludeSelection=1); [Micron 10-Q](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/2027-Q1-10-Q.pdf)):
  - Cloud Memory: hyperscalers, plus all HBM.
  - Core Data Center: data center SSDs, plus memory for server makers, enterprises and neoclouds.
  - Mobile and Client.
  - Automotive and Embedded.
- **June 12, 2025:** a plan to invest about $200 billion in the US (about $150 billion for manufacturing and $50 billion for R&D), with a goal of making 40% of its DRAM in the US ([Micron, June 12, 2025](https://investors.micron.com/news/press-release/2025/Micron-and-Trump-Administration-Announce-Expanded-U-S--Investments-in-Leading-Edge-DRAM-Manufacturing-and-RD-06-12-2025/default.aspx)).
  - Its CHIPS Act award of up to $275 million for Manassas was signed in June 2025. Total CHIPS grants are up to $6.4 billion ([Micron 10-Q](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/2027-Q1-10-Q.pdf)).
  - Micron's December 17, 2026 remarks refer to a "previously announced $250 billion" plan, so the plan grew after June 2025. The date of that increase was not verified.
- **December 3, 2025:** Micron announced it would exit the Crucial consumer business, shipping through February 2026, to focus supply on larger strategic customers as AI data center demand surged ([Micron, Crucial exit](https://investors.micron.com/news/press-release/2025/Micron-Announces-Exit-from-Crucial-Consumer-Business-12-03-2025/default.aspx)).
- **March 16, 2026:** high-volume production of HBM4 designed for NVIDIA's Vera Rubin platform (release headline, [Micron 2026 release feed](https://investors.micron.com/feed/PressRelease.svc/GetPressReleaseList?LanguageId=1&bodyType=0&pressReleaseDateFilter=3&categoryId=1cb807d2-208f-4bc3-9133-6a9ad45ac3b0&pageSize=-1&pageNumber=0&tagList=&includeTags=true&year=2026&excludeSelection=1)).
- **May 22, 2026, Manassas** ([Micron, Manassas](https://investors.micron.com/news/press-release/2026/Micron-Advances-Made-in-America-Memory-With-Manufacturing-Expansion-in-Virginia/default.aspx)):
  - More than $2 billion to expand and modernize the fab.
  - 1-alpha DRAM production has started, which Micron calls the most advanced memory made in the US. It will quadruple the fab's DDR4 wafer supply.
  - More than 3,100 direct manufacturing and community jobs are supported. Officials quoted in the same release used looser numbers.
- **September 30, 2026:** fiscal 2026 revenue was $133.19 billion, with an 81.1% non-GAAP gross margin ([Micron FY2026](https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Fiscal-Fourth-Quarter-and-Full-Year-2026-Results/default.aspx)).
- **December 16, 2026:** Apple committed about $8.5 billion for 1-alpha LPDDR5X memory from Manassas, the first made in the US, starting in 2028 ([Micron remarks](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf)).
- **December 17, 2026, fiscal Q1 2027** ([Micron FQ1 2027](https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/default.aspx); [remarks](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf)):
  - Revenue $63.61 billion: up 17% from the prior quarter and 366% from a year earlier.
  - Gross margin 87.0% non-GAAP.
  - Guidance of $68 billion for the next quarter.
  - HBM is sold out for calendar 2027, and the HBM market is expected to approach $200 billion in 2027.
  - HBM uses about 3 times the wafer area per bit of standard DRAM for HBM3E, near 4 times for HBM4E and over 5 times for HBM5.
  - A $25 billion HBM packaging plant was announced in Marcy, New York.

### 4.3 Tariffs (Section 232 of the Trade Expansion Act lets the President tax imports on national security grounds)

**Steel and aluminum** (**Less important**; More important for the procurement and logistics roles at Microsoft, Nebius and Legrand)
- **February 10, 2025:** 25% on all countries.
- **June 4, 2025:** raised to 50%, with the UK at 25% ([June 3, 2025 proclamation](https://www.whitehouse.gov/presidential-actions/2025/06/adjusting-imports-of-aluminum-and-steel-into-the-united-states/)).
- **April 6, 2026:** tariffs now apply to the full customs value of an imported product, not just its metal content. Listed goods pay 50% (Annex I-A) or 25% (Annex I-B), with 10% for goods made entirely of US-melted metal ([Proclamation 11021](https://www.govinfo.gov/content/pkg/FR-2026-04-09/html/2026-06960.htm)).
- **June 8, 2026** ([Proclamation 11032](https://www.govinfo.gov/content/pkg/FR-2026-06-04/html/2026-11314.htm)):
  - "Steel racks" were added to the list.
  - A new Annex I-C charges 25% by default through 2027, with a 15% floor for the EU, UK, Japan, South Korea, Taiwan, Switzerland and others.
  - The bar for "US metal" dropped from 95% to 85%.
- Whether transformers, switchgear or server racks are on these lists could not be checked, because the product annexes are images.

**Copper** (**Less important**; same roles)
- **August 1, 2025:** 50% on semi-finished copper products and copper-intensive derivative products, at first charged on copper content only ([Proclamation 10962](https://www.whitehouse.gov/presidential-actions/2025/07/adjusting-imports-of-copper-into-the-united-states/)).
  - Refined copper was not taxed. Commerce recommended 15% from January 1, 2027 and 30% from January 1, 2028, with an update due by June 30, 2026.
  - No later proclamation deciding it appears in the Federal Register list through December 4, 2026 ([Federal Register proclamation list](https://www.federalregister.gov/api/v1/documents.json?per_page=1000&order=oldest&conditions[type][]=PRESDOCU&conditions[presidential_document_type][]=proclamation&conditions[signing_date][gte]=2025-07-01&fields[]=title&fields[]=signing_date&fields[]=html_url&fields[]=proclamation_number)).
- **April 6, 2026:** moved to full customs value, at 50% for most copper articles and 25% for listed ones ([Proclamation 11021](https://www.govinfo.gov/content/pkg/FR-2026-04-09/html/2026-06960.htm)).

**Semiconductors** (**Less important**; More important at Micron)
- **April 14, 2025:** Commerce announced its investigation, per Micron's 10-Q ([Micron 10-Q](https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/2027-Q1-10-Q.pdf)).
- **January 15, 2026:** a 25% tariff on "certain advanced computing chips" and derivative products listed in an annex ([Proclamation 11002](https://www.govinfo.gov/content/pkg/FR-2026-01-20/html/2026-01052.htm)).
  - Exempt uses include US data centers, US R&D, startups, the US public sector, and US consumer and civil industrial uses.
  - Companies building US plants got no exemption in this phase.
- **Status, December 2026:** no later chip proclamation appears through December 4, 2026. Micron's 10-Q calls the outcome "currently unknown" and warns of possible broader tariffs.

**Other** (**Can skip**)
- **February 20, 2026:** in Learning Resources, Inc. v. Trump (No. 24-1287), the US Supreme Court held that the International Emergency Economic Powers Act (IEEPA) "does not authorize the President to impose tariffs" ([Supreme Court, 2025 term opinions](https://www.supremecourt.gov/opinions/slipopinion/25)). The Section 232 tariffs above rest on a different law, the Trade Expansion Act, so the ruling did not remove them (my reading of the two sources).
- **February 24, 2026:** a 10% Section 122 import surcharge for 150 days, to July 24, 2026, that excluded goods under Section 232 tariffs and certain electronics ([Proclamation 11012](https://www.govinfo.gov/content/pkg/FR-2026-02-25/html/2026-03824.htm)). Whether it was extended or challenged afterward was not checked.
- New Section 232 actions on processed critical minerals (January 14, 2026), polysilicon (August 6, 2026), wind turbines (October 22, 2026) and robotics and industrial machinery (October 28, 2026). These are titles only ([Federal Register list](https://www.federalregister.gov/api/v1/documents.json?per_page=1000&order=oldest&conditions[type][]=PRESDOCU&conditions[presidential_document_type][]=proclamation&conditions[signing_date][gte]=2025-07-01&fields[]=title&fields[]=signing_date&fields[]=html_url&fields[]=proclamation_number)).

### 4.4 Power grid and on-site generation

**PJM capacity auctions** (**More important**)
- **July 22, 2025:** 2026/2027 cleared at the cap, $329.17 per MW-day.
- **December 17, 2025:** 2027/2028 cleared at $333.44 per MW-day, with the first shortfall against the reliability requirement since 2007.
- **July 14, 2026:** 2028/2029 cleared at $325 per MW-day.
- **December 22, 2026:** 2029/2030 cleared at $337.83 per MW-day, 16,313 MW short. Details and sources are in section 3.5.

**PJM and federal rule changes** (**Less important**)
- **January 16, 2026:** the PJM Board's six-part large-load plan.
- **April 28, 2026:** FERC extended the price cap.
- **September 29, 2026:** FERC accepted the backstop purchase, which starts February 28, 2027.
- **November 16, 2026:** PJM filed the 50 MW ride-through rules (section 3.5).

**Data centers dropping to generators** (**Less important**: a good example for support and operations interviews)
- On July 22, PJM says nearly 3.9 GW of data centers unexpectedly switched from the grid to their backup generators during a routine transmission disturbance. PJM calls it the largest such transfer in its history, and it caused voltage swings ([PJM, November 16, 2026](https://insidelines.pjm.com/pjm-proposes-new-rules-to-protect-grid-reliability-as-data-center-demand-grows/)).
- The post does not print the year, and the context points to 2026. It also does not say where it happened.

**On-site generation** (**Less important**)
- One Loudoun data center runs full time on natural gas turbines instead of grid power ([Loudoun, Energy](https://www.loudoun.gov/6404/Data-Centers-Energy-Issues-and-Considera)).
- Legrand bought Girtz Industries on June 10, 2026. Girtz makes power pods and backup and behind-the-meter generator systems, has about 300 staff and nearly $80 million of annual revenue ([Legrand, Girtz](https://www.legrand.com/en/news/legrand-announces-acquisition-girtz-industries-us)).
- The DEQ generator standard took effect July 1, 2026 (section 3.5).

**Coastal Virginia Offshore Wind** (**Can skip**)
- On December 22, 2025, the federal Bureau of Ocean Energy Management ordered a 90-day suspension of work on Dominion's Coastal Virginia Offshore Wind project. Dominion's utility owns 50% of the project company ([Dominion 8-K, December 2025](https://www.sec.gov/Archives/edgar/data/715957/000119312525329224/d85059d8k.htm)).
- What happened after the 90 days was not verified.

### 4.5 Virginia and Loudoun policy

**Dominion's GS-5 rate class** (**More important**)
- March 2025: Dominion filed its biennial review with the large-load proposal; the SCC ordered notice and a hearing on April 24, 2025.
- The SCC's final order (date not given in the court opinion) approved Rate Schedule GS-5 effective January 1, 2027: 25 MW or more at a load factor of 75% or more, minimum demand charges, and 14-year contracts for new customers.
  - (Review 2026-12-23: the final order is dated November 25, 2025; [SCC news release](https://www.scc.virginia.gov/about-the-scc/newsreleases/release/2025/scc-rules-in-dev-biennial-review-case.html).)
- December 23, 2026: the Supreme Court of Virginia affirmed the order ([opinion](https://www.vacourts.gov/opinions/opnscvwp/1260277.pdf)). Details are in section 3.5.

**Loudoun Phase 1, then a pause** (**More important**)
- March 18, 2025: Loudoun's Phase 1 took effect. New data centers need a Board special exception where they had been by right.
- November 17, 2026: the Board paused action on legislative data center and substation applications for up to 12 months, retroactive to September 15, 2026, until it adopts the Phase 2 standards, expected in summer 2027 ([Loudoun News Flash](https://www.loudoun.gov/m/newsflash/Home/Detail/10993)). Details are in section 3.5.

**Prince William Digital Gateway** (**Less important**)
- September 15, 2025: the Circuit Court's order voiding the three rezonings (up to 37 data centers) took effect.
- March 31, 2026: the Court of Appeals of Virginia affirmed ([opinion](https://www.vacourts.gov/opinions/opncavwp/1584254.pdf)).

**State actions** (**Less important**)
- 2026 General Assembly: HB 153 and SB 94 created Code § 15.2-2209.5, the site assessment for facilities of 100 MW or more; HB 284 and SB 371 created Code § 56-596.7, demand flexibility programs for customers of 25 MW or more (section 3.5).
- September 18, 2026: Governor Spanberger's Executive Order 22 set the Virginia Data Center Accountability Framework (section 3.5).

**Loudoun budget dependence** (**Less important**)
- Data centers paid $1.2 billion of property tax in FY2026, 39% of the county budget, projected at $1.3 billion and 40% in FY2027 ([Loudoun dashboard](https://www.loudoun.gov/6439/Data-Centers-Data-Center-Dashboard)).
- The county warns this revenue may level off in 5 to 10 years. Its computer equipment tax rate stays at $4.15 per $100 of value for tax years 2026 and 2027 ([Loudoun, Tax Revenues](https://www.loudoun.gov/6409/Data-Centers-Tax-Revenues-County-Budget)).

### 4.6 Employer events (More important for that employer's own interview)

**American Tower and CoreSite** (**Less important** for others)
- CoreSite news ([CoreSite newsroom](https://www.coresite.com/news)):
  - Launched NY3 in New York (September 25, 2025).
  - Reached a construction milestone at DE3 in Denver (October 6, 2025).
  - Named in Gartner's 2025 colocation market guide (October 23, 2025).
  - Became a Google Gold Verified Peering Provider (March 24, 2026).
  - Interconnection launches in 2026, listed in section 2.1.
- October 27, 2026: Q3 2026 Data Centers revenue up 17.4%, with $695 million of 2026 data center development spending planned ([American Tower Q3 2026](https://www.sec.gov/Archives/edgar/data/1053507/000105350726000154/pressreleaseq32026.htm)).
- No news of a CoreSite sale or spin-off was found on the pages read.

**Vantage** (**Less important** for others)
- A Stargate site in Wisconsin (announced September 23, 2025, updated October 22, 2025).
- Community funding tied to its campuses ([Vantage news](https://vantage-dc.com/news/)):
  - $27 million with Oracle for a community center in Port Washington (November 20, 2026).
  - About $350,000 for West Central Texas (December 3, 2026).
  - Another $10.75 million in the Millersport, Ohio region (December 17, 2026).

**Vultr** (**Less important** for others)
- $333 million at a $3.5 billion valuation (December 18, 2024).
- About $329 million of credit from Bank of America, Citi and Goldman Sachs (June 23, 2025; CNBC's headline says $300 million).
- The Ohio AMD cluster (December 2, 2025).
- An order of AMD "Helios" racks from HPE reported at $1.2 billion (Techzine, dated October 1, 2026).
- Sources: secondary, [Wikipedia, Vultr](https://en.wikipedia.org/wiki/Vultr).
- December 9 and 10, 2026 blog posts: cheaper block storage and file system, new VX1 CPU instances, a Slack support app ([Vultr blog](https://blogs.vultr.com/)).

**Nebius** (**Less important** for others)
- The Microsoft and Meta contracts (section 4.1).
- NVIDIA agreed to invest a further $2 billion (March 11, 2026; secondary, [Wikipedia, Nebius](https://en.wikipedia.org/wiki/Nebius_Group)).
- Israel agreed to buy NIS 2.59 billion of computing power (December 22, 2026; same source, citing Globes).

**OVHcloud** (**Less important** for others)
- FY2025 results on October 21, 2025.
- FY2026 results on October 20, 2026 ([OVHcloud results list](https://corporate.ovhcloud.com/en/investor-relations/financial-results/); [FY2026](https://corporate.ovhcloud.com/sites/default/files/2026-10/ovh_cp_english_vdef.pdf)):
  - Revenue +7.2% like-for-like, meaning at constant currency and scope. Public Cloud was up 18.9%, with solid traction in the US.
  - Adjusted EBITDA margin was 42.0%.
  - Its first positive levered free cash flow since its IPO.
  - 250 MW of connected power, 140 MW of it in operation.
- Octave Klaba is Chairman and CEO again, having returned about twelve months before October 2026.
- It bought Seald (January 2026), Dragon LLM (March 2026) and Gladia (July 2026).
- A new CFO starts December 1, 2026.
- The next report, Q1 FY2027 revenue, is due January 7, 2027.

**Lumen** (**Less important** for others)
- AT&T sale announced May 21, 2025 and completed February 2, 2026.
  - About $4.8 billion of the proceeds plus cash retired all super-priority debt, saving about $300 million of interest a year ([Lumen, sale completed](https://ir.lumen.com/news/news-details/2026/Lumen-Completes-Sale-of-Consumer-Fiber-to-the-Home-Business-to-ATT/default.aspx)).
- Investor Day on February 25, 2026 ([Lumen Investor Day](https://ir.lumen.com/news/news-details/2026/Lumen-Marks-New-Phase-of-Transformation-at-2026-Investor-Day/default.aspx)):
  - A target of a mid-30s adjusted EBITDA margin by 2030, from 27.1% in 2025.
  - Business revenue growth expected in 2028.
  - Anthropic chose Lumen to build a high-capacity network.
  - Intercity fiber of 17 million miles at the end of 2025, aiming for 47 million by the end of 2028.
- Q3 2026 (November 4, 2026) ([Lumen Q3 2026](https://ir.lumen.com/news/news-details/2026/Lumen-Technologies-Reports-Solid-Third-Quarter-2026-Results-Strategic-Growth-and-Operating-Leverage-Gain-Momentum/default.aspx)):
  - Revenue $2,715 million, down 12%.
  - Strategic revenue up 10%.
  - Private Connectivity Fabric deals over $13.5 billion in total.
  - More than 4,000 network-as-a-service customers.
  - Debt about $13.2 billion.
- Release titles ([Lumen 2026 feed](https://ir.lumen.com/feed/PressRelease.svc/GetPressReleaseList?LanguageId=1&bodyType=0&pressReleaseDateFilter=3&categoryId=1cb807d2-208f-4bc3-9133-6a9ad45ac3b0&pageSize=-1&pageNumber=0&tagList=&includeTags=true&year=2026&excludeSelection=1)):
  - It agreed to buy Alkira on May 5, 2026 and completed the deal July 7, 2026.
  - It announced a plan to move its listing to Nasdaq on September 25, 2026.

**Backblaze** (**Less important** for others)
- B2 Overdrive, for high-throughput AI workloads, launched April 29, 2025.
- B2 Neo, for neocloud providers, launched February 23, 2026.
- FY2025 results on February 23, 2026 ([Backblaze FY2025](https://ir.backblaze.com/news/news-details/2026/Backblaze-Announces-Fourth-Quarter-and-Full-Year-2025-Financial-Results/default.aspx)):
  - Revenue $145.8 million, up 14%; B2 $79.9 million, up 26%.
  - Its first eight-figure deal with a neocloud.
- The storage price increase effective May 1, 2026.
- A five-year, multi-exabyte storage agreement with CoreWeave on June 23, 2026 ([Backblaze release list](https://ir.backblaze.com/feed/PressRelease.svc/GetPressReleaseList?LanguageId=1&bodyType=0&pressReleaseDateFilter=3&categoryId=00000000-0000-0000-0000-000000000000&pageSize=-1&pageNumber=0&tagList=&includeTags=true&year=-1&excludeSelection=1)).
- Convertible notes in August 2026: titles say $175 million, but the Q3 release says $201 million.
- Q3 2026 (November 2, 2026) ([Backblaze Q3 2026](https://ir.backblaze.com/news/news-details/2026/Backblaze-Announces-Third-Quarter-2026-Financial-Results/default.aspx)):
  - Revenue up 26%, with B2 up 47%.
  - 2026 revenue guidance raised to $177.8 million to $178.2 million.

**Legrand** (**Less important** for others)
- Bought Keydak (China) and TES (UK) for data centers (April 1, 2026; headline, [Legrand](https://www.legrand.com/en/news/legrand-announces-2-acquisitions-datacenters-keydak-china-and-tes-united-kingdom)).
- Bought Girtz (June 10, 2026).
- H1 2026: sales up 17% excluding currency effects, driven by data centers (July 29, 2026; [Legrand H1 2026](https://www.legrand.com/en/news/2026-first-half-results)).
- Capital Markets Day with a data center roadmap (September 29, 2026).
- Nine-month data center organic growth close to 40% (November 5, 2026).

**Microsoft** (**Less important** for others)
- Fairwater Atlanta (November 12, 2025).
- The calendar 2026 capex estimate cut to about $170 billion because of third-party capacity delays (October 28, 2026).

**AWS** (**Less important** for others)
- Q3 2026 sales of $46.0 billion, up 39% (October 29, 2026).

### Inferences
- The money is real and contracted: backlogs, take-or-pay deals and 5-year GPU contracts. But the risk has moved to delivery: power, equipment, memory and approvals.
  - Microsoft cut its 2026 estimate because of third-party capacity delays, not weaker demand.
  - This is the strongest single line for a capacity, logistics or program interview.
- The memory shortage reaches the clouds in the group: OVHcloud and Backblaze both raised prices in 2026, while Micron's margin went to 87%.

### Gaps
- Alphabet's and Oracle's capex, and Stargate's status after October 2025.
- Vantage's 2025 and 2026 financings.
- The Backblaze short-seller report and lawsuits said to have happened in 2025: no company release was found.
- Whether the Section 122 surcharge was extended after July 24, 2026, and the refined copper decision.
- What happened to Coastal Virginia Offshore Wind after the December 2025 suspension.
- HBM market shares by supplier for 2025 and 2026.
- TrendForce's quarter-by-quarter contract price changes from 4Q25 to 3Q26: only the 4Q26 forecast was read.

---

## 5. A 60-second spoken answer to "What do you know about our industry?"

Spoken answer, 155 words, about one minute at a normal speaking pace. Sources are in sections 2 to 4.

> Here is my view. AI now drives demand for computing, and the hardest limits are power and memory, not land. In Loudoun County, Virginia, data centers draw at least 3 gigawatts, and the county board, which must approve each new one, paused those votes in November 2026. PJM, the grid operator, cleared four capacity auctions in a row at the price cap, and the latest fell about 16 gigawatts short of its target. Amazon expects about 220 billion dollars of capital spending in 2026, Microsoft about 170 billion. That money flows to campus builders, colocation providers, GPU clouds, fiber networks and memory makers. Memory is the other tight link: Micron's quarterly revenue more than quadrupled in a year, and its HBM is sold out for 2027. So the work that matters is forecasting capacity, buying long-lead equipment early, and billing and supporting customers well. That is where my data and AI skills fit.

To tailor it, put the employer's sentence below in place of the sentence that starts "That money flows". The tailored answer stays between 162 and 169 words.

One sentence per employer, to put in place of "That money flows ...":
- **CoreSite:** "At CoreSite, customers stay for interconnection, the cross connects and cloud on-ramps inside the building, and data center revenue grew 17% in the third quarter of 2026."
- **Vantage:** "At Vantage, campuses of hundreds of megawatts are leased to hyperscalers, so accurate meter data and monthly power bills are the core of the customer relationship."
- **Vultr:** "At Vultr, customers rent GPUs by the hour or by contract, so catching a failing GPU node within minutes is what keeps a strategic customer."
- **Nebius:** "At Nebius, a deal like the 17.4 billion dollar Microsoft contract depends on getting hardware from Taiwan to the right site in the right week."
- **OVHcloud:** "At OVHcloud, owning the whole chain, from server design to data centers and fiber, keeps prices competitive, and in 2026 it adjusted prices for rising memory and storage costs."
- **Lumen:** "At Lumen, since it sold its consumer fiber business to AT&T, growth comes from fiber routes for cloud and AI companies, with over 13.5 billion dollars of deals signed."
- **Backblaze:** "At Backblaze, storage costs 6.95 dollars per terabyte per month with free downloads up to three times the data stored, and B2 revenue grew 47% in the third quarter."
- **Micron (Industrial Engineer, Manassas):** "At Micron, the Manassas fab is moving to 1-alpha DRAM for car, defense and industrial customers, so throughput and cycle time there matter."
- **Micron (AI Product Engineer):** "At Micron, record demand makes every engineering and planning decision worth more, so AI tools that teams actually adopt pay off quickly."
- **Legrand:** "At Legrand, data center sales grew close to 40% in the first nine months of 2026, not counting acquisitions or currency changes, so getting orders to data center customers on time is the job."
- **Microsoft:** "At Microsoft, about 170 billion dollars of capital spending in 2026 means every campus, including Dulles and Manassas, needs materials bought and delivered on the construction schedule."
- **AWS:** "At AWS, revenue grew 39% in the third quarter of 2026 to 46 billion dollars, so support and delivery teams are scaling with customers' AI workloads."

---
## 6. Five terms to define without notes

1. **Price per kW per month.** Tag: More important (CoreSite and Vantage price this way, and Microsoft and AWS lease on it).
   - Definition: what a colocation customer pays each month for each kilowatt of power it has reserved; the space and cooling for that power are usually priced into it.
   - Example: on a flat-rate contract, a customer that reserves 2 MW at 150 dollars per kW per month pays 300,000 dollars a month even if its servers draw less.
2. **PUE (power usage effectiveness).** Tag: More important (every data center employer here uses it, and interviewers ask it often).
   - Definition: the total energy a data center uses in a year divided by the energy its IT equipment uses, so 1.0 would mean no energy goes to cooling or power losses.
   - Example: a site that used 13,140 MWh while its IT used 8,760 MWh has a PUE of 1.5.
3. **Cross connect.** Tag: More important for CoreSite, whose business is built on it; Less important for the rest.
   - Definition: a physical cable or virtual link inside a data center that connects one customer directly to a carrier, a cloud or another customer, billed with a setup fee and a monthly fee.
   - Example: a bank in CoreSite's Virginia campus orders a cross connect to a cloud on-ramp so its traffic reaches AWS without crossing the public internet.
4. **HBM (high bandwidth memory).** Tag: More important (it is Micron's fastest-growing product, and its shortage raises costs for every cloud here).
   - Definition: DRAM chips stacked on top of each other and joined by vertical connections, placed next to a GPU so it can move data very fast.
   - Example: Micron says each bit of HBM3E takes about three times the wafer area of a standard DRAM bit, so every HBM order squeezes the supply of ordinary memory.
5. **Neocloud.** Tag: More important (Vultr and Nebius are neoclouds, and Backblaze and Lumen sell to them).
   - Definition: a cloud company that specializes in renting GPUs for AI, by the hour or on multi-year contracts, instead of offering hundreds of general services like AWS or Azure.
   - Example: Nebius is a neocloud. Microsoft signed a five-year, 17.4 billion dollar contract with it for dedicated GPU capacity from its Vineland, New Jersey data center.

---

## 7. The 3 facts to know first (all More important)

1. **Power is the limit in Northern Virginia.**
   - Loudoun's data centers draw at least 3 GW. New ones have needed a special exception from the county board since March 18, 2025, and on November 17, 2026 the board paused those votes for up to 12 months ([Loudoun, Energy](https://www.loudoun.gov/6404/Data-Centers-Energy-Issues-and-Considera); [Loudoun, Standards](https://www.loudoun.gov/datacenterstandards); [Loudoun News Flash](https://www.loudoun.gov/m/newsflash/Home/Detail/10993)).
   - PJM's capacity auctions cleared at the cap four times in a row. The 2029/2030 auction (posted December 22, 2026) came up 16,313 MW short of the reliability requirement ([PJM](https://insidelines.pjm.com/pjm-capacity-auction-underscores-urgent-need-for-new-electricity-supply/)).
   - From January 1, 2027, Dominion's GS-5 class makes customers of 25 MW or more pay minimum demand charges on the power they contract, with 14-year contracts for new customers. The Supreme Court of Virginia upheld it on December 23, 2026 ([opinion](https://www.vacourts.gov/opinions/opnscvwp/1260277.pdf)).
2. **AI spending is enormous and contracted.**
   - In 2026, Amazon expects about $220 billion of capital spending, Microsoft about $170 billion and Meta $135 billion to $145 billion (sources in 4.1).
   - Neoclouds hold long contracts: Nebius has about $17.4 billion from Microsoft, and CoreWeave has a backlog of about $132.5 billion.
3. **Memory is the other bottleneck.**
   - Micron's fiscal Q1 2027 revenue was $63.61 billion, up 366% in a year, at an 87% margin, and HBM is sold out for 2027 ([Micron](https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/default.aspx)).
   - DRAM contract prices were forecast up another 10% to 15% in 4Q26 ([TrendForce](https://www.trendforce.com/presscenter/news/20261201-13333.html)).
   - OVHcloud and Backblaze both raised prices in 2026.

---

## 8. Twelve practice questions with short answers

1. **What limits data center growth in Northern Virginia right now?** (More important)
   - Power delivery, not land. Loudoun's data centers already draw at least 3 GW.
   - PJM's capacity auctions cleared at the cap four times in a row, and the latest was 16,313 MW short.
   - Space is nearly gone: CBRE put Northern Virginia vacancy at 0.2% in H1 2026, and most new leases are for 2028 delivery (sections 2.2, 2.3 and 3.5).
2. **What changed in Loudoun County in 2025 and 2026?** (More important)
   - On March 18, 2025, the Board made data centers a special exception use where they had been by right, so each new one needs a public vote.
   - On November 17, 2026, it paused votes on legislative data center and substation applications for up to 12 months, until its Phase 2 standards are adopted, expected in summer 2027.
3. **What is the PJM capacity auction, and why should a data center company care?** (More important)
   - It is PJM's yearly purchase of power plant capacity for a future year, priced per MW-day. It ran $329 to $338 per MW-day at the cap from 2026/2027 to 2029/2030.
   - The cost flows into power bills, and the shortfalls mean new data centers may be connected only if they accept curtailment.
4. **How does a colocation provider make money?** (More important)
   - Monthly rent for space and power, usually per kW reserved, plus one-time installation fees, plus interconnection fees for cross connects and cloud on-ramps.
   - For example, 2 MW at $150 per kW per month is $300,000 a month.
5. **Why does interconnection matter so much to CoreSite?** (More important for CoreSite; Less important for the rest)
   - Cross connects and cloud on-ramps make a building hard to leave: a customer that moves loses its direct links to carriers and clouds.
   - American Tower calls CoreSite an interconnection-focused platform, and its 2026 news is mostly new links (AWS 400G, Google peering, Oracle FastConnect, internet exchanges).
6. **What is Dominion's GS-5 rate class, and why does it matter to a data center company?** (More important)
   - A new rate class from January 1, 2027 for customers of 25 MW or more at a load factor of 75% or more, which fits most data centers.
   - They pay minimum demand charges: the higher of actual demand or a set share of contracted demand (60% for generation, and 80% or 85% for transmission and distribution; the court opinion gives both). New customers sign 14-year contracts.
     (Review 2026-12-23: the SCC's order of November 25, 2025 set 85% for transmission and distribution; [SCC news release](https://www.scc.virginia.gov/about-the-scc/newsreleases/release/2025/scc-rules-in-dev-biennial-review-case.html).)
   - So power that is reserved but not used now costs money, and the forecast of how much power to contract matters more. The Supreme Court of Virginia upheld it on December 23, 2026.
7. **What is a neocloud, and how does it make money?** (More important)
   - A GPU-focused cloud such as Nebius, Vultr or CoreWeave.
   - It rents GPUs by the hour (Nebius lists an H100 at $4.50 an hour on demand), as spot capacity, and as dedicated clusters on multi-year contracts such as Nebius's $17.4 billion Microsoft deal.
8. **Why did memory prices rise in 2025 and 2026?** (More important)
   - AI servers need far more DRAM and HBM, and HBM takes about 3 times the wafer area per bit, so it squeezes ordinary DRAM.
   - Big buyers locked in long-term agreements.
   - TrendForce forecast 4Q26 DRAM contract prices up 10% to 15%.
9. **How does Backblaze price B2, and how is that different from big clouds?** (More important for Backblaze; Less important for the rest)
   - $6.95 per TB per month, with free egress up to 3 times the data stored and $0.01 per GB after that, and most API calls free.
   - The selling point is a predictable bill with low download fees.
10. **Which tariffs touch data center equipment in 2026?** (Less important; More important for the procurement and logistics roles)
    - Since April 6, 2026, Section 232 tariffs on steel, aluminum and copper apply to the full value of listed products, at 50% or 25%. Steel racks were added in June 2026.
    - Certain advanced chips pay 25% since January 15, 2026, but chips for US data centers are exempt.
    - Check the product lists before quoting a specific item.
11. **What is Virginia's data center sales tax exemption?** (Less important)
    - No state sales tax on servers, network gear, chillers and backup generators for data centers that invest at least $150 million and create 50 well-paid jobs ($70 million and 10 jobs in distressed areas). It runs through June 30, 2035, with longer terms for very large operators.
    - JLARC put its cost at $928 million in fiscal 2023.
12. **What did Lumen sell to AT&T, and what is Lumen now?** (More important for Lumen; Less important for the rest)
    - It sold its consumer fiber-to-the-home business for $5.75 billion (announced May 21, 2025, completed February 2, 2026) and used the money to cut debt.
    - Lumen is now a business network company growing through high-capacity fiber deals for cloud and AI firms, with over $13.5 billion signed.

---

## 9. Sources

All sources were opened on 2026-12-23. "Undated" means the page shows no publication date. "Live" means an index page that changes. Secondary sources are marked.

| # | Title | URL | Published | Opened |
|---|---|---|---|---|
| 1 | American Tower, Form 8-K Exhibit 99.1, Q3 2026 earnings release | https://www.sec.gov/Archives/edgar/data/1053507/000105350726000154/pressreleaseq32026.htm | 2026-10-27 | 2026-12-23 |
| 2 | CoreSite newsroom | https://www.coresite.com/news | Live (items 2025-09-25 to 2026-09-01) | 2026-12-23 |
| 3 | JLL, North America data centers report, midyear 2026 | https://www.jll.com/en-us/insights/market-dynamics/north-america-data-centers | 2026-08-11 | 2026-12-23 |
| 4 | Cushman and Wakefield, 2026 Global Data Center Market Comparison | https://www.cushmanwakefield.com/en/insights/global-data-center-market-comparison | Undated (2026 edition) | 2026-12-23 |
| 5 | Vantage Data Centers, home page | https://vantage-dc.com/ | Undated | 2026-12-23 |
| 6 | Vantage Data Centers, news | https://vantage-dc.com/news/ | Live (items to 2026-12-17) | 2026-12-23 |
| 7 | Legrand, key figures 2025 | https://www.legrand.com/en/group/legrands-key-figures/2025 | Undated (2025 figures) | 2026-12-23 |
| 8 | Legrand, 2026 first-half results | https://www.legrand.com/en/news/2026-first-half-results | 2026-07-29 | 2026-12-23 |
| 9 | Legrand, release for the first nine months of 2026 | https://www.legrand.com/en/news/release-first-nine-months-2026 | 2026-11-05 | 2026-12-23 |
| 10 | Legrand, acquisition of Girtz Industries | https://www.legrand.com/en/news/legrand-announces-acquisition-girtz-industries-us | 2026-06-10 | 2026-12-23 |
| 11 | Legrand, two data center acquisitions: Keydak and TES (headline only) | https://www.legrand.com/en/news/legrand-announces-2-acquisitions-datacenters-keydak-china-and-tes-united-kingdom | 2026-04-01 | 2026-12-23 |
| 12 | Uptime Institute, 15th annual Global Data Center Survey press release | https://www.uptimeinstitute.com/about-ui/press-releases/uptimes-15th-annual-global-data-center-survey-results-shows-both-commitment-and-hesitancy | 2025-07-30 | 2026-12-23 |
| 13 | Uptime Institute, 16th annual (2026) Global Data Center Survey press release | https://www.uptimeinstitute.com/about-ui/press-releases/16th-annual-2026-global-data-center-survey-deployment-of-high-density-racks-rising-fast-operators-face-continued-recruiting-and-retention-pressures | 2026-07-28 | 2026-12-23 |
| 14 | Meta, Third Quarter 2026 Results | https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Third-Quarter-2026-Results/default.aspx | 2026-10-21 | 2026-12-23 |
| 15 | Meta, Fourth Quarter and Full Year 2025 Results | https://investor.atmeta.com/investor-news/press-release-details/2026/Meta-Reports-Fourth-Quarter-and-Full-Year-2025-Results/default.aspx | 2026-01-28 | 2026-12-23 |
| 16 | Microsoft Investor Relations, FY27 Q1 earnings call | https://www.microsoft.com/en-us/investor/events/fy-2027/earnings-fy-2027-q1 | 2026-10-28 | 2026-12-23 |
| 17 | Amazon, Third Quarter 2026 Results | https://ir.aboutamazon.com/news-release/news-release-details/2026/Amazon-com-Announces-Third-Quarter-Results/default.aspx | 2026-10-29 | 2026-12-23 |
| 18 | OpenAI, Announcing The Stargate Project | https://openai.com/index/announcing-the-stargate-project/ | 2025-01-21 | 2026-12-23 |
| 19 | OpenAI, five new Stargate sites | https://openai.com/index/five-new-stargate-sites/ | 2025-09-23 (updated 2025-10-22) | 2026-12-23 |
| 20 | Wikipedia, Stargate LLC (secondary) | https://en.wikipedia.org/wiki/Stargate_LLC | Live article | 2026-12-23 |
| 21 | Nebius, third quarter 2026 financial results | https://nebius.com/newsroom/nebius-reports-third-quarter-2026-financial-results | 2026-11-12 | 2026-12-23 |
| 22 | Nebius Group, Form 6-K (Microsoft agreement) | https://www.sec.gov/Archives/edgar/data/1513845/000110465925088312/tm2525580d1_6k.htm | 2025-09-08 | 2026-12-23 |
| 23 | Nebius Group, Form 6-K (Meta agreement) | https://www.sec.gov/Archives/edgar/data/1513845/000110465925109803/tm2530882d2_6k.htm | 2025-11-12 | 2026-12-23 |
| 24 | Nebius, prices | https://nebius.com/prices | Undated (2026 footer) | 2026-12-23 |
| 25 | Nebius, newsroom | https://nebius.com/newsroom | Live (items to 2026-12-08) | 2026-12-23 |
| 26 | Wikipedia, Nebius Group (secondary) | https://en.wikipedia.org/wiki/Nebius_Group | Live article | 2026-12-23 |
| 27 | CoreWeave, Strong Third Quarter 2026 Results | https://investors.coreweave.com/news/news-details/2026/CoreWeave-Reports-Strong-Third-Quarter-2026-Results/default.aspx | 2026-11-10 | 2026-12-23 |
| 28 | CoreWeave, investor news list (titles) | https://investors.coreweave.com/news/default.aspx | Live | 2026-12-23 |
| 29 | Wikipedia, CoreWeave (secondary) | https://en.wikipedia.org/wiki/CoreWeave | Live article | 2026-12-23 |
| 30 | Wikipedia, Vultr (secondary) | https://en.wikipedia.org/wiki/Vultr | Live article | 2026-12-23 |
| 31 | Vultr blog | https://blogs.vultr.com/ | Live (items to 2026-12-10) | 2026-12-23 |
| 32 | OVHcloud, FY2026 annual results ("All 2026 targets achieved") | https://corporate.ovhcloud.com/sites/default/files/2026-10/ovh_cp_english_vdef.pdf | 2026-10-20 | 2026-12-23 |
| 33 | OVHcloud, financial results list | https://corporate.ovhcloud.com/en/investor-relations/financial-results/ | Live | 2026-12-23 |
| 34 | Backblaze, B2 Cloud Storage pricing | https://www.backblaze.com/cloud-storage/pricing | Undated | 2026-12-23 |
| 35 | Backblaze, Third Quarter 2026 Financial Results | https://ir.backblaze.com/news/news-details/2026/Backblaze-Announces-Third-Quarter-2026-Financial-Results/default.aspx | 2026-11-02 | 2026-12-23 |
| 36 | Backblaze, Fourth Quarter and Full Year 2025 Financial Results | https://ir.backblaze.com/news/news-details/2026/Backblaze-Announces-Fourth-Quarter-and-Full-Year-2025-Financial-Results/default.aspx | 2026-02-23 | 2026-12-23 |
| 37 | Backblaze, investor press release list (titles) | https://ir.backblaze.com/feed/PressRelease.svc/GetPressReleaseList?LanguageId=1&bodyType=0&pressReleaseDateFilter=3&categoryId=00000000-0000-0000-0000-000000000000&pageSize=-1&pageNumber=0&tagList=&includeTags=true&year=-1&excludeSelection=1 | Live | 2026-12-23 |
| 38 | Microsoft blog, "Infinite scale: The architecture behind the Azure AI superfactory" | https://blogs.microsoft.com/blog/2025/11/12/infinite-scale-the-architecture-behind-the-azure-ai-superfactory/ | 2025-11-12 | 2026-12-23 |
| 39 | PJM Inside Lines, "PJM Auction Procures 134,311 MW of Generation Resources" (2026/2027) | https://insidelines.pjm.com/pjm-auction-procures-134311-mw-of-generation-resources/ | 2025-07-22 | 2026-12-23 |
| 40 | PJM Inside Lines, "PJM Auction Procures 134,479 MW of Generation Resources" (2027/2028) | https://insidelines.pjm.com/pjm-auction-procures-134479-mw-of-generation-resources/ | 2025-12-17 | 2026-12-23 |
| 41 | PJM Inside Lines, 2028/2029 auction results | https://insidelines.pjm.com/pjm-capacity-auction-procures-138318-mw-of-generation-resources-as-work-continues-to-address-growing-electricity-demand/ | 2026-07-14 | 2026-12-23 |
| 42 | PJM Inside Lines, "PJM Capacity Auction Underscores Urgent Need for New Electricity Supply" (2029/2030) | https://insidelines.pjm.com/pjm-capacity-auction-underscores-urgent-need-for-new-electricity-supply/ | 2026-12-22 | 2026-12-23 |
| 43 | PJM Inside Lines, "2025 in Review" | https://insidelines.pjm.com/2025-in-review-pjm-market-rules-support-efficiency-resource-adequacy/ | 2026-01-06 | 2026-12-23 |
| 44 | PJM Inside Lines, "FERC Approves Capacity Auction Price Collar to Next Two Capacity Auctions" | https://insidelines.pjm.com/ferc-approves-capacity-auction-price-collar-to-next-two-capacity-auctions/ | 2026-04-30 | 2026-12-23 |
| 45 | PJM Inside Lines, Board's plan to integrate large loads | https://insidelines.pjm.com/pjm-stakeholders-begin-work-on-boards-plan-to-reliably-integrate-large-loads/ | 2026-02-25 | 2026-12-23 |
| 46 | PJM Inside Lines, "FERC Accepts PJM Reliability Backstop Proposal" | https://insidelines.pjm.com/ferc-accepts-pjm-reliability-backstop-proposal/ | 2026-09-30 | 2026-12-23 |
| 47 | PJM Inside Lines, "PJM Files Amended Reliability Backstop Proposal" | https://insidelines.pjm.com/pjm-files-amended-reliability-backstop-proposal/ | 2026-10-29 | 2026-12-23 |
| 48 | PJM Inside Lines, new rules for large computational loads | https://insidelines.pjm.com/pjm-proposes-new-rules-to-protect-grid-reliability-as-data-center-demand-grows/ | 2026-11-16 | 2026-12-23 |
| 49 | PJM Inside Lines, large load challenges at FERC technical conference | https://insidelines.pjm.com/pjm-ferc-focus-on-large-load-challenges-at-tech-conference/ | 2026-10-22 | 2026-12-23 |
| 50 | Virginia SCC, Dominion/NextEra merger updates | https://www.scc.virginia.gov/about-the-scc/dominion-nextera-merger-updates/ | Updated 2026-12-08 | 2026-12-23 |
| 51 | Virginia SCC news release, public hearings on the Dominion-NextEra case | https://www.scc.virginia.gov/about-the-scc/newsreleases/release/scc-schedules-public-hearings-in-hampton-roads/and-northern-virginia-on-dominion-nextera-case.html | 2026-09-22 | 2026-12-23 |
| 52 | Dominion Energy, Form 8-K Exhibit 99.1, NextEra and Dominion combination release | https://www.sec.gov/Archives/edgar/data/715957/000119312526227930/d158175dex991.htm | 2026-05-18 | 2026-12-23 |
| 53 | Dominion Energy, Form 8-K (Coastal Virginia Offshore Wind suspension order) | https://www.sec.gov/Archives/edgar/data/715957/000119312525329224/d85059d8k.htm | 2025-12-23 | 2026-12-23 |
| 54 | Dominion Energy, Form 8-K Exhibit 99, Q4 2025 earnings release | https://www.sec.gov/Archives/edgar/data/715957/000119312526062432/d-ex99.htm | 2026-02-23 | 2026-12-23 |
| 55 | Dominion Energy Virginia, Business Rates | https://www.dominionenergy.com/virginia/rates-and-tariffs/business-rates | Undated | 2026-12-23 |
| 56 | Loudoun County, Data Center Standards and Locations | https://www.loudoun.gov/datacenterstandards | Undated (Phase 2 materials September 2026) | 2026-12-23 |
| 57 | Loudoun County, Data Centers: Land Use | https://www.loudoun.gov/6410/Data-Centers-Land-Use | Undated | 2026-12-23 |
| 58 | Loudoun County, Data Centers: Tax Revenues and County Budget | https://www.loudoun.gov/6409/Data-Centers-Tax-Revenues-County-Budget | Undated (refers to the adopted FY2027 budget) | 2026-12-23 |
| 59 | Loudoun County, Data Centers: Noise and Air Quality | https://www.loudoun.gov/6405/Data-Centers-Noise-and-Air-Quality | Undated | 2026-12-23 |
| 60 | Loudoun County, Data Centers: Water Considerations | https://www.loudoun.gov/6402/Data-Centers-Water-Considerations | Undated (2025 figures) | 2026-12-23 |
| 61 | Loudoun County, Data Centers: Energy Issues and Considerations | https://www.loudoun.gov/6404/Data-Centers-Energy-Issues-and-Considera | Undated (items to late July 2026) | 2026-12-23 |
| 62 | Loudoun County, Data Center Dashboard | https://www.loudoun.gov/6439/Data-Centers-Data-Center-Dashboard | Undated (user guide file dated 2026-11-16) | 2026-12-23 |
| 63 | Loudoun County, data centers hub page | https://www.loudoun.gov/datacenters | Undated | 2026-12-23 |
| 64 | Loudoun County Economic Development, data centers | https://loudounpossible.com/data-centers | Undated (2026 footer) | 2026-12-23 |
| 65 | Code of Virginia § 15.2-2209.5, Siting of data centers; site assessment | https://law.lis.virginia.gov/vacode/title15.2/chapter22/section15.2-2209.5/ | Current text (2026 Acts, cc. 567 and 568) | 2026-12-23 |
| 66 | Code of Virginia § 58.1-609.3, exemptions (data center equipment) | https://law.lis.virginia.gov/vacode/title58.1/chapter6/section58.1-609.3/ | Current text | 2026-12-23 |
| 67 | JLARC, Data Centers in Virginia (landing page) | https://jlarc.virginia.gov/landing-2024-data-centers-in-virginia.asp | December 2024 (older; still the state reference) | 2026-12-23 |
| 68 | Uptime Institute, Tier Certification | https://uptimeinstitute.com/tier-certification | Undated | 2026-12-23 |
| 69 | Uptime Institute, Tiers | https://uptimeinstitute.com/tiers | Undated | 2026-12-23 |
| 70 | Uptime Institute, Tier Standard: Topology | https://uptimeinstitute.com/publications/asset/tier-standard-topology | Undated | 2026-12-23 |
| 71 | TIA, ANSI/TIA-942 Standard | https://tiaonline.org/products-and-services/tia942certification/ansi-tia-942-standard/ | Undated | 2026-12-23 |
| 72 | TIA, TIA-942 Certification | https://tiaonline.org/products-and-services/tia942certification/ | Undated (news to 2026-12-15) | 2026-12-23 |
| 73 | BICSI, Available Standards Store | https://www.bicsi.org/standards/available-standards-store | Live | 2026-12-23 |
| 74 | Virginia DHCD, Codes | https://www.dhcd.virginia.gov/codes | Undated | 2026-12-23 |
| 75 | Virginia DHCD, stakeholder memo, Board meeting of May 11, 2026 | https://dhcd.virginia.gov/sites/default/files/DocX/2024-code-development-cycle/stakeholder-memo-april-30.pdf | 2026-04-30 | 2026-12-23 |
| 76 | Wikipedia, National Electrical Code (secondary) | https://en.wikipedia.org/wiki/National_Electrical_Code | Live article | 2026-12-23 |
| 77 | Open Compute Project, Rack and Power | https://www.opencompute.org/projects/rack-and-power | Live (files to December 2026) | 2026-12-23 |
| 78 | Open Compute Project, blog | https://www.opencompute.org/blog | Live (items to 2026-12-03) | 2026-12-23 |
| 79 | AICPA and CIMA, SOC 2 topic page | https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2 | Live (items to 2026-12-07) | 2026-12-23 |
| 80 | Wikipedia, ISO/IEC 27001 (secondary) | https://en.wikipedia.org/wiki/ISO/IEC_27001 | Live article | 2026-12-23 |
| 81 | PCI SSC blog, "Just Published: PCI DSS v4.0.1" | https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1 | 2024-06-11 (older; facts unchanged) | 2026-12-23 |
| 82 | PCI SSC blog, PCI Perspectives index | https://blog.pcisecuritystandards.org/ | Live (items to 2026-12-14) | 2026-12-23 |
| 83 | European Commission, Energy Efficiency Directive | https://energy.ec.europa.eu/topics/energy-efficiency/energy-efficiency-targets-directive-and-rules/energy-efficiency-directive_en | Undated | 2026-12-23 |
| 84 | European Commission, Energy performance of data centres | https://energy.ec.europa.eu/topics/energy-efficiency/energy-efficiency-targets-directive-and-rules/energy-efficiency-directive/energy-performance-data-centres_en | Live (timeline to 2026-12-14) | 2026-12-23 |
| 85 | Micron, Record Results for the First Quarter of Fiscal 2027 | https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/default.aspx | 2026-12-17 | 2026-12-23 |
| 86 | Micron, Fiscal Q1 2027 Earnings Call Prepared Remarks | https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf | 2026-12-17 | 2026-12-23 |
| 87 | Micron, Form 10-Q for the quarter ended 2026-12-03 | https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/2027-Q1-10-Q.pdf | December 2026 | 2026-12-23 |
| 88 | Micron, Record Fiscal Fourth-Quarter and Full-Year 2026 Results | https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Fiscal-Fourth-Quarter-and-Full-Year-2026-Results/default.aspx | 2026-09-30 | 2026-12-23 |
| 89 | Micron, Made-in-America Memory With Manufacturing Expansion in Virginia | https://investors.micron.com/news/press-release/2026/Micron-Advances-Made-in-America-Memory-With-Manufacturing-Expansion-in-Virginia/default.aspx | 2026-05-22 | 2026-12-23 |
| 90 | Micron, Exit from Crucial Consumer Business | https://investors.micron.com/news/press-release/2025/Micron-Announces-Exit-from-Crucial-Consumer-Business-12-03-2025/default.aspx | 2025-12-03 | 2026-12-23 |
| 91 | Micron, expanded US investments in DRAM manufacturing and R&D | https://investors.micron.com/news/press-release/2025/Micron-and-Trump-Administration-Announce-Expanded-U-S--Investments-in-Leading-Edge-DRAM-Manufacturing-and-RD-06-12-2025/default.aspx | 2025-06-12 | 2026-12-23 |
| 92 | Micron, press release list 2025 (titles) | https://investors.micron.com/feed/PressRelease.svc/GetPressReleaseList?LanguageId=1&bodyType=0&pressReleaseDateFilter=3&categoryId=1cb807d2-208f-4bc3-9133-6a9ad45ac3b0&pageSize=-1&pageNumber=0&tagList=&includeTags=true&year=2025&excludeSelection=1 | Live | 2026-12-23 |
| 93 | Micron, press release list 2026 (titles) | https://investors.micron.com/feed/PressRelease.svc/GetPressReleaseList?LanguageId=1&bodyType=0&pressReleaseDateFilter=3&categoryId=1cb807d2-208f-4bc3-9133-6a9ad45ac3b0&pageSize=-1&pageNumber=0&tagList=&includeTags=true&year=2026&excludeSelection=1 | Live | 2026-12-23 |
| 94 | TrendForce, global DRAM revenue rises 24.5% in 3Q26 | https://www.trendforce.com/presscenter/news/20261201-13333.html | 2026-12-01 | 2026-12-23 |
| 95 | TrendForce, top five NAND suppliers' revenue up 25.2% in 3Q26 | https://www.trendforce.com/presscenter/news/20261202-13336.html | 2026-12-02 | 2026-12-23 |
| 96 | TrendForce, smartphone production in 3Q26 (headline only) | https://www.trendforce.com/presscenter/news/20261217-13359.html | 2026-12-17 | 2026-12-23 |
| 97 | TrendForce, 2027 AI server shipment forecast (headline only) | https://www.trendforce.com/presscenter/news/20261223-13370.html | 2026-12-23 | 2026-12-23 |
| 98 | Proclamation 11002, semiconductors and derivative products | https://www.govinfo.gov/content/pkg/FR-2026-01-20/html/2026-01052.htm | Signed 2026-01-14; Federal Register 2026-01-20 | 2026-12-23 |
| 99 | Proclamation 10962, Adjusting Imports of Copper | https://www.whitehouse.gov/presidential-actions/2025/07/adjusting-imports-of-copper-into-the-united-states/ | Signed 2025-07-30 | 2026-12-23 |
| 100 | Proclamation, Adjusting Imports of Aluminum and Steel (to 50%) | https://www.whitehouse.gov/presidential-actions/2025/06/adjusting-imports-of-aluminum-and-steel-into-the-united-states/ | Signed 2025-06-03 | 2026-12-23 |
| 101 | Proclamation 11021, Strengthening Actions on Aluminum, Steel and Copper | https://www.govinfo.gov/content/pkg/FR-2026-04-09/html/2026-06960.htm | Signed 2026-04-02; Federal Register 2026-04-09 | 2026-12-23 |
| 102 | Proclamation 11032, Further Adjusting the Tariff Regimes for Aluminum, Steel and Copper | https://www.govinfo.gov/content/pkg/FR-2026-06-04/html/2026-11314.htm | Signed 2026-06-01; Federal Register 2026-06-04 | 2026-12-23 |
| 103 | Proclamation 11012, Temporary Import Surcharge (Section 122) | https://www.govinfo.gov/content/pkg/FR-2026-02-25/html/2026-03824.htm | Signed 2026-02-20; Federal Register 2026-02-25 | 2026-12-23 |
| 104 | Federal Register, list of proclamations signed since 2025-07-01 | https://www.federalregister.gov/api/v1/documents.json?per_page=1000&order=oldest&conditions[type][]=PRESDOCU&conditions[presidential_document_type][]=proclamation&conditions[signing_date][gte]=2025-07-01&fields[]=title&fields[]=signing_date&fields[]=html_url&fields[]=proclamation_number | Live (latest signed 2026-12-04) | 2026-12-23 |
| 105 | Lumen, Solid Third Quarter 2026 Results | https://ir.lumen.com/news/news-details/2026/Lumen-Technologies-Reports-Solid-Third-Quarter-2026-Results-Strategic-Growth-and-Operating-Leverage-Gain-Momentum/default.aspx | 2026-11-04 | 2026-12-23 |
| 106 | Lumen, Completes Sale of Consumer Fiber-to-the-Home Business to AT&T | https://ir.lumen.com/news/news-details/2026/Lumen-Completes-Sale-of-Consumer-Fiber-to-the-Home-Business-to-ATT/default.aspx | 2026-02-02 | 2026-12-23 |
| 107 | Lumen, New Phase of Transformation at 2026 Investor Day | https://ir.lumen.com/news/news-details/2026/Lumen-Marks-New-Phase-of-Transformation-at-2026-Investor-Day/default.aspx | 2026-02-25 | 2026-12-23 |
| 108 | Lumen, press release list 2026 (titles) | https://ir.lumen.com/feed/PressRelease.svc/GetPressReleaseList?LanguageId=1&bodyType=0&pressReleaseDateFilter=3&categoryId=1cb807d2-208f-4bc3-9133-6a9ad45ac3b0&pageSize=-1&pageNumber=0&tagList=&includeTags=true&year=2026&excludeSelection=1 | Live | 2026-12-23 |
| 109 | CBRE, North America Data Center Trends H1 2026 | https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026 | 2026-08-27 | 2026-12-23 |
| 110 | Supreme Court of Virginia, Retail Energy Advancement League v. State Corporation Commission, Record No. 260277 (GS-5), PDF | https://www.vacourts.gov/opinions/opnscvwp/1260277.pdf | 2026-12-23 | 2026-12-23 |
| 111 | Court of Appeals of Virginia, Board of County Supervisors of Prince William County v. Oak Valley Homeowners Association, Record Nos. 1584-25-4, 1590-25-4, 1592-25-4 and 2025-24-4 (Digital Gateway), PDF | https://www.vacourts.gov/opinions/opncavwp/1584254.pdf | 2026-03-31 | 2026-12-23 |
| 112 | Loudoun County News Flash, "Loudoun Board Pauses Legislative Data Center & Substation Applications" | https://www.loudoun.gov/m/newsflash/Home/Detail/10993 | 2026-11-18 | 2026-12-23 |
| 113 | Virginia Executive Order 22 (2026), Virginia Data Center Accountability Framework and AI initiatives, PDF | https://www.governor.virginia.gov/media/governorvirginiagov/governor-of-virginia/pdf/eo/eo-22-establishing-va-data-center-accountability-and-ai-initiatives.pdf | 2026-09-18 | 2026-12-23 |
| 114 | Code of Virginia § 56-596.7, Electric demand flexibility programs; high energy demand customers | https://law.lis.virginia.gov/vacode/title56/chapter23/section56-596.7/ | Current text (2026 Acts, cc. 377 and 378) | 2026-12-23 |
| 115 | Supreme Court of the United States, opinions of the 2025 term (Learning Resources, Inc. v. Trump, No. 24-1287) | https://www.supremecourt.gov/opinions/slipopinion/25 | Decision 2026-02-20 | 2026-12-23 |
| 116 | Saved postings (local files, not web sources): `career-data/jds/` files for CoreSite (2026-12-15), Vantage (003), Vultr (026, 100, 190), OVHcloud (027, 028), Micron (002, 046), Lumen (096), Nebius (097), Microsoft (099), Amazon (118, 122, 126) | `career-data/jds/` in this repository | Captured 2026-12-15 to 2026-12-23 | 2026-12-23 |

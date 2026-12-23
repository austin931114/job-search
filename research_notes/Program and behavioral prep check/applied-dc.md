# Applied: procurement, supply chain, logistics, industrial engineering and data center capacity (2026-12-23)

The changes made from the notes in this folder (procurement-supply-facts.md, dc-capacity-facts.md, supply-family-coverage.md and employer-hiring-facts.md) to the files of role `dc-capacity`. One line per change: file | item id or section and heading | what changed | source | kind. A source that starts with "notes:" is a note in this folder. Rows the notes gave for pm.js and behavioral.js were left to their owners.

site/data/guide/dc-capacity.js | dcc-proc / Comparing bids (table, TCO row) | TCO example: "2 points of efficiency" to "97% instead of 95% efficiency" on a 1,000 kW UPS load | https://www.energy.gov/femp/purchasing-energy-efficient-uninterruptible-power-supplies | fact fix
site/data/guide/dc-capacity.js | dcc-supply / Trucking: LTL, freight class and accessorials (Freight class row) | added: since July 2025 many items are classed by density alone (NMFC Docket 2025-1) | https://nmfta.org/news/nmfta-implements-historic-nmfc-changes-launches-classit-to-support-industry-in-adapting-to-new-classification-standards/ | fact fix
site/data/guide/dc-capacity.js | dcc-cooling / PUE | added: Uptime Institute 2026 survey average 1.52 (1.54 in 2025); ISO/IEC 30134-2 revised 2026 | https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/UptimeInstitute.GlobalDataCenterSurvey.2026.pdf?version=0 | fact fix
site/data/guide/dc-capacity.js | dcc-power / Uptime Institute tiers | new paragraph: TIA-942 is a separate standard with its own ratings (Rated-1 to Rated-4) | https://tiaonline.org/products/tia-942/ | fact fix
site/data/guide/dc-capacity.js | dcc-power / Units and the 80% rule (80% rule row) | "breaker sized at 125%" to the NEC rule: continuous = 3 hours or more; breaker rated at least noncontinuous + 125% of continuous; 2026 NEC note | https://iaeimagazine.org/magazine/2016/07/19/100-vs-80-choosing-the-right-ocpd-solution/ | fact fix
site/data/guide/dc-capacity.js | dcc-power / Redundancy (2N+1 row) | "2N with a spare module on each side" + "also written 2(N+1)"; some sources use 2N+1 for one spare | https://www.coresite.com/blog/data-center-redundancy-n-1-vs-2n-1 | fact fix
site/data/guide/dc-capacity.js | dcc-power / Uptime Institute tiers (Tier I row) | "an engine generator" to "on-site power production, usually an engine generator" | https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf | fact fix
site/data/guide/dc-capacity.js | dcc-power / Units and the 80% rule (kW row) | "what does work and what is billed" to "what does work. Capacity is sold in kW; energy is billed in kWh" | https://www.coresite.com/blog/colocation-pricing-how-it-works-and-why-connectivity-matters | fact fix
site/data/guide/dc-capacity.js | dcc-interview / In one minute, first item | "the same questions for every candidate" to: Google, same questions and rubrics; Microsoft, a consistent framework | https://careers.microsoft.com/v2/global/en/hiring-tips | fact fix
site/data/guide/dc-capacity.js | dcc-interview / What is published (row "Hines, Oracle, Nebius") | split in two: Nebius (interview steps for backend, frontend and SRE engineers only; none for logistics) and Hines, Oracle | https://nebius.com/careers/interviews/backend | fact fix
site/data/guide/dc-capacity.js | dcc-interview / What is published (Google row) | "role-related knowledge, problem solving, leadership" to structured interviews with the same rubrics for everyone, behavioral and hypothetical questions | https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices | fact fix
site/data/guide/dc-capacity.js | dcc-interview / What is published (new rows) | added rows: Agilent (recruiter call, then at least one behavioral interview), Micron (students and new graduates only); Microsoft row: 2 to 4 talks, structured, consistent framework | https://careers.agilent.com/faqs/ | fact fix
site/data/guide/dc-capacity.js | dcc-proc / Certifications and export controls on buyer postings | h3 renamed (was part of "Terms that come up"); added ITAR paragraph: defense articles and technical data, access limited to US persons, as on the TTM posting | https://www.ecfr.gov/current/title-22/chapter-I/subchapter-M/part-120/subpart-B | added topic
site/data/guide/dc-capacity.js | dcc-power / From the utility to the server | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-power / Units and the 80% rule | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-power / Redundancy | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-power / Uptime Institute tiers | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-cooling / How heat leaves the hall | tag set: (none) to Less important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-cooling / ASHRAE class table (inlet air) (was "ASHRAE ranges") | tag set: (none) to Can skip | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-cooling / PUE (split from "Efficiency metrics") | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-cooling / WUE and CUE (split from "Efficiency metrics") | tag set: (none) to Can skip | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-capacity / The capacity stack | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-capacity / Four kinds of excess capacity | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-capacity / Forecasting a run-out date | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-capacity / Colocation pricing (split from "Colocation commercial terms") | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-capacity / Lease types and deal sizes (split) | tag set: (none) to Less important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-capacity / Market figures (split) | tag set: (none) to Can skip | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-proc / The sourcing cycle | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-proc / Comparing bids: leveling, total cost and scorecards (split from "Terms that come up") | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-proc / Contract terms on equipment and construction buys (split) | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-proc / Purchase to pay | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-proc / Certifications and export controls on buyer postings | tag set: (none) to Less important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-supply / Long-lead equipment and back-scheduling | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-supply / Inventory: reorder point, safety stock and counts | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-supply / Incoterms and FOB: who carries the risk (split from "Freight and trade") | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-supply / Trucking: LTL, freight class and accessorials (split) | tag set: (none) to Less important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-supply / Ocean and customs (split) | tag set: (none) to Less important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-analysis / Excel functions that come up | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-analysis / SQL | tag set: (none) to Less important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-analysis / Working a scenario out loud | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-interview / What is published | tag set: (none) to Less important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-interview / A strong behavioral answer | tag set: (none) to More important | notes: supply-family-coverage.md section 4 (table by role type) | tag change
site/data/guide/dc-capacity.js | dcc-power / every More important h3 | added 4 "Say it in 60 seconds" answer(s) of 120 to 150 words, each with 4 to 8 key terms; "In one minute" cut to 5 lines or fewer; one-line why under the summary | notes: supply-family-coverage.md section 4 | rewrite
site/data/guide/dc-capacity.js | dcc-cooling / every More important h3 | added 1 "Say it in 60 seconds" answer(s) of 120 to 150 words, each with 4 to 8 key terms; "In one minute" cut to 5 lines or fewer; one-line why under the summary | notes: supply-family-coverage.md section 4 | rewrite
site/data/guide/dc-capacity.js | dcc-capacity / every More important h3 | added 4 "Say it in 60 seconds" answer(s) of 120 to 150 words, each with 4 to 8 key terms; "In one minute" cut to 5 lines or fewer; one-line why under the summary | notes: supply-family-coverage.md section 4 | rewrite
site/data/guide/dc-capacity.js | dcc-proc / every More important h3 | added 4 "Say it in 60 seconds" answer(s) of 120 to 150 words, each with 4 to 8 key terms; "In one minute" cut to 5 lines or fewer; one-line why under the summary | notes: supply-family-coverage.md section 4 | rewrite
site/data/guide/dc-capacity.js | dcc-supply / every More important h3 | added 3 "Say it in 60 seconds" answer(s) of 120 to 150 words, each with 4 to 8 key terms; "In one minute" cut to 5 lines or fewer; one-line why under the summary | notes: supply-family-coverage.md section 4 | rewrite
site/data/guide/dc-capacity.js | dcc-analysis / every More important h3 | added 3 "Say it in 60 seconds" answer(s) of 120 to 150 words, each with 4 to 8 key terms; "In one minute" cut to 5 lines or fewer; one-line why under the summary | notes: supply-family-coverage.md section 4 | rewrite
site/data/guide/dc-capacity.js | dcc-interview / every More important h3 | added 1 "Say it in 60 seconds" answer(s) of 120 to 150 words, each with 4 to 8 key terms; "In one minute" cut to 5 lines or fewer; one-line why under the summary | notes: supply-family-coverage.md section 4 | rewrite
site/data/guide/dc-capacity.js | dcc-analysis / A timed Excel test | new h3 (More important): what about 11 candidate reports, most at other employers, describe, and how to work the test (look before you build, keep the raw data, one step at a time, label, end with findings), with a 30-minute practice drill; section time 50 minutes | https://support.microsoft.com/en-us/office/xlookup-function-b7fd680e-6d10-43e6-84f9-88eae8bf5929 | added topic
site/data/guide/dc-capacity.js | dcc-* / sub lines and times | sub lines rewritten for the four job families (dcc-proc no longer "For Microsoft, Vantage, and Aligned"; dcc-supply no longer lists employers); times now 15 to 70 minutes per section | notes: supply-family-coverage.md section 4 | rewrite
site/data/guide/dc-capacity.js | dcc-negotiate / Negotiating with suppliers | new section: Preparing and running the negotiation [More]; When you have little leverage [Less]; each More h3 has a 60-second answer and key terms; recall card and quiz button | https://www.pon.harvard.edu/tag/batna | added topic
site/data/guide/dc-capacity.js | dcc-bids / Construction bids and subcontracts | new section: The bid cycle, from requisition to award [More]; After award: submittals, changes, retainage and bonds [Less]; each More h3 has a 60-second answer and key terms; recall card and quiz button | https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist | added topic
site/data/guide/dc-capacity.js | dcc-qmsr / Supplier controls in regulated buying (FDA QMSR) | new section: Supplier controls under the QMSR [More]; each More h3 has a 60-second answer and key terms; recall card and quiz button | https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-system-qs-regulationmedical-device-good-manufacturing-practices | added topic
site/data/guide/dc-capacity.js | dcc-mrp / MRP, shortages and expediting | new section: How MRP works out what to order [More]; Working the shortage report [More]; each More h3 has a 60-second answer and key terms; recall card and quiz button | https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf | added topic
site/data/guide/dc-capacity.js | dcc-freight / Freight cost analysis | new section: Finding savings in a year of freight bills [More]; Carrier bids, routing guides and scorecards [Less]; each More h3 has a 60-second answer and key terms; recall card and quiz button | https://rxo.com/resources/shipper/freight-routing-guide/ | added topic
site/data/guide/dc-capacity.js | dcc-forecast / Delivery and capacity forecasts | new section: A rolling delivery forecast [More]; Checking a forecast: misses, accuracy and ranges [Less]; each More h3 has a 60-second answer and key terms; recall card and quiz button | https://careers.nebius.com/job?gh_jid=5032878101 | added topic
site/data/guide/dc-capacity.js | dcc-ie / Industrial engineering: bottlenecks, dispatching, lean and SPC | new section: Tool capacity and the bottleneck [More]; Dispatching and queue-time limits [More]; Lean, Six Sigma and control charts [More]; OEE and takt time [Less]; each More h3 has a 60-second answer and key terms; recall card and quiz button | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/q/vendors.js | vend-09 `q` | "a site lead verbally asked the contractor to add extra..." to "the contracting officer verbally told the contractor to add extra cable tray" | https://www.acquisition.gov/far/52.243-4 | fact fix
site/data/q/vendors.js | vend-09 `o.0` | "All costs are paid because the site lead asked for the work" to "All costs are paid because the contracting officer asked for the work" | https://www.acquisition.gov/far/52.243-4 | fact fix
site/data/q/vendors.js | vend-09 `e` | "route every scope change through a written change order..." to "route every scope change through a written change order right away. The..." | https://www.acquisition.gov/far/52.243-4 | fact fix
site/data/q/vendors.js | vend-07 `e` | "a set period (14 calendar days)" to "a set period (up to 14 calendar days)" | https://www.acquisition.gov/far/42.1503 | fact fix
site/data/q/vendors.js | vend-02 `e` | "as with a fully drawn scope." to "as with a fully drawn scope. The FAR overhaul text that agencies adopted in..." | https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16 | fact fix (dated addition)
site/data/q/procurement.js | pr-06 `e` | "The FAR defines it as a written order signed by the..." to "The FAR defines it as a written order signed by the contracting officer..." | https://www.acquisition.gov/far/2.101 | fact fix
site/data/q/procurement.js | pr-13 `e` | "a difference of about 22 kW. 22 kW × 8,760 hours × $0.08..." to "a difference of about 21.7 kW. 21.7 kW × 8,760 hours × $0.08 = about $15,200..." | https://www.energy.gov/femp/purchasing-energy-efficient-uninterruptible-power-supplies | fact fix
site/data/q/procurement.js | pr-13 `e` | "TCO adds purchase, installation, energy, maintenance,..." to "TCO adds purchase, installation, energy, maintenance, and end of life...." | https://www.energy.gov/femp/purchasing-energy-efficient-uninterruptible-power-supplies | fact fix
site/data/q/supply.js | su-05 `e` | "DPU replaced the old DAT rule and requires the seller to..." to "DPU replaced the old DAT rule and requires the seller to unload. Incoterms..." | https://iccwbo.org/wp-content/uploads/sites/3/2026/01/2026_ICC_Global-Policy-Commissions_Workplan.pdf | fact fix (dated addition)
site/data/q/supply.js | su-08 `e` | "Misclassified freight can be reclassified and rebilled." to "Misclassified freight can be reclassified and rebilled. On July 19, 2025,..." | https://nmfta.org/news/nmfta-implements-historic-nmfc-changes-launches-classit-to-support-industry-in-adapting-to-new-classification-standards/ | fact fix (dated addition)
site/data/q/supply.js | su-11 `e` | "Its 2020 rule defines them by the asset that is the..." to "Its 2020 interpretive rule treats the two terms together: any charges,..." | https://www.law.cornell.edu/cfr/text/46/545.5 | fact fix
site/data/q/supply.js | su-13 `e` | "Federal rules require every for-hire motor carrier to..." to "Federal rules require every for-hire, non-exempt motor carrier to issue a..." | https://www.law.cornell.edu/cfr/text/49/373.101 | fact fix
site/data/q/power.js | pw-05 `w.3` | "2N+1 needs two full systems plus a spare: at least seven..." to "2N+1, also written 2(N+1), needs two separate systems that each have a..." | https://www.coresite.com/blog/data-center-redundancy-n-1-vs-2n-1 | fact fix
site/data/q/power.js | pw-04 `e` | "The National Electrical Code treats a load that runs for..." to "The NEC treats a load that runs 3 hours or more as continuous, and a..." | https://iaeimagazine.org/magazine/2016/07/19/100-vs-80-choosing-the-right-ocpd-solution/ | fact fix
site/data/q/power.js | pw-08 `w.0` | "Tier I already requires an engine generator." to "Tier I already requires on-site power production, usually an engine generator." | https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf | fact fix
site/data/q/power.js | pw-12 `e` | "A single-corded device needs a static or rack-mounted..." to "A single-corded device needs a transfer switch to get similar protection...." | https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf | fact fix
site/data/q/cooling.js | cl-08 `e` | "ISO/IEC 30134-2 standardizes the same metric." to "ISO/IEC 30134-2, revised in 2026, standardizes the same metric." | https://webstore.iec.ch/en/publication/111538 | fact fix (dated addition)
site/data/q/capacity.js | cp-07 `e` | "Many interconnection-focused operators earn a meaningful..." to "At Equinix, interconnection was 19% of recurring revenue in 2024." | https://investor.equinix.com/sec-filings/all-sec-filings/content/0001628280-25-005122/eqix-123124xpr.htm | fact fix
site/data/q/capacity.js | cp-07 `s` | "https://www.coresite.com/blog/colocation-pricing-how-it-w..." to "https://investor.equinix.com/sec-filings/all-sec-filings/content/0001628280-2..." | https://investor.equinix.com/sec-filings/all-sec-filings/content/0001628280-25-005122/eqix-123124xpr.htm | fact fix
site/data/q/procurement.js | pr-02 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.acquisition.gov/far/15.203 | rewrite
site/data/q/procurement.js | pr-03 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.acquisition.gov/far/13.004 | rewrite
site/data/q/procurement.js | pr-04 | options rebalanced so the right one is not the longest; explanation unchanged | https://aligneddc.wd12.myworkdayjobs.com/aligneddc | rewrite
site/data/q/procurement.js | pr-05 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.acquisition.gov/far/11.501 | rewrite
site/data/q/procurement.js | pr-09 | options rebalanced so the right one is not the longest; explanation unchanged | https://ww3.rics.org/uk/en/journals/construction-journal/what-is-owner-furnished-contractor-installed-procurement.html | rewrite
site/data/q/procurement.js | pr-10 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.acquisition.gov/far/2.101 | rewrite
site/data/q/procurement.js | pr-11 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.law.cornell.edu/ucc/2/2-319 | rewrite
site/data/q/procurement.js | pr-12 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.acquisition.gov/far/42.1501 | rewrite
site/data/q/procurement.js | pr-13 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.energy.gov/femp/purchasing-energy-efficient-uninterruptible-power-supplies | rewrite
site/data/q/supply.js | su-01 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf | rewrite
site/data/q/supply.js | su-05 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.trade.gov/know-your-incoterms | rewrite
site/data/q/supply.js | su-06 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.trade.gov/know-your-incoterms | rewrite
site/data/q/supply.js | su-09 | options rebalanced so the right one is not the longest; explanation unchanged | https://nmfta.org/ltl-vs-full-truckload-shipping-whats-the-difference/ | rewrite
site/data/q/supply.js | su-11 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.fmc.gov/detention-and-demurrage/ | rewrite
site/data/q/supply.js | su-12 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.trade.gov/harmonized-system-hs-codes | rewrite
site/data/q/vendors.js | vend-03 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.acquisition.gov/far/16.601 | rewrite
site/data/q/vendors.js | vend-07 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.acquisition.gov/far/42.1503 | rewrite
site/data/q/vendors.js | vend-08 | options rebalanced so the right one is not the longest; explanation unchanged | https://www.acquisition.gov/far/52.236-21 | rewrite
site/data/q/procurement.js | pr-01 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-02 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-03 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-04 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-05 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-06 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-07 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-08 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-09 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-11 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-12 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/procurement.js | pr-13 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-01 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-02 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-03 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-04 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-05 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-06 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-07 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-08 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-09 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-10 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-11 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-12 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/supply.js | su-13 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/analysis.js | dcc-an-01 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/analysis.js | dcc-an-02 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/analysis.js | dcc-an-04 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/analysis.js | dcc-an-05 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/analysis.js | dcc-an-06 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/analysis.js | dcc-an-08 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/analysis.js | an-10 | imp dc-capacity: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/excel.js | ex-01 | imp dc-capacity: (none) to more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-01 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-02 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-03 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-04 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-05 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-06 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-07 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-08 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-09 | imp dc-capacity: (none) to less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-10 | imp dc-capacity: (none) to less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-11 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/capacity.js | cp-12 | imp dc-capacity: (none) to skip | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-01 | imp dc-capacity: (none) to less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-02 | imp dc-capacity: (none) to skip | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-03 | imp dc-capacity: (none) to skip | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-04 | imp dc-capacity: (none) to skip | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-05 | imp dc-capacity: (none) to less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-06 | imp dc-capacity: (none) to less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-08 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-09 | imp dc-capacity: (none) to less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-10 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-11 | imp dc-capacity: (none) to less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/cooling.js | cl-12 | imp dc-capacity: (none) to less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/datacenter.js | dc-02 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/datacenter.js | dc-09 | imp dc-capacity: (none) to more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/vendors.js | vend-07 | imp pm: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/vendors.js | vend-08 | imp pm: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/vendors.js | vend-09 | imp pm: (none) to less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/q/fab.js | fab-03 | roles: added dc-capacity so industrial engineers get this fab question | https://www.inficon.com/en/news/the-impact-of-tool-qualification-on-cycle-time | rewrite
site/data/q/fab.js | fab-04 | roles: added dc-capacity so industrial engineers get this fab question | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | rewrite
site/data/q/fab.js | fab-05 | roles: added dc-capacity so industrial engineers get this fab question | https://www.inficon.com/en/news/the-impact-of-tool-qualification-on-cycle-time | rewrite
site/data/q/fab.js | fab-06 | roles: added dc-capacity so industrial engineers get this fab question | https://www.inficon.com/en/news/what-do-we-mean-when-we-refer-to-tool-availability | rewrite
site/data/q/procurement.js | pr-14 (new) | new question (more): You need 500 cable tray brackets. Your usual supplier asks $55 each. A second... | https://www.pon.harvard.edu/tag/batna | added topic
site/data/q/procurement.js | pr-15 (new) | new question (more): A supplier will not lower its price for transformers, and your project needs a shorter... | https://www.pon.harvard.edu/tag/batna | added topic
site/data/q/procurement.js | pr-16 (new) | new question (more): During bidding for a switchgear package, one bidder asks whether the scope includes... | https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist | added topic
site/data/q/procurement.js | pr-17 (new) | new question (more): Bid A is $1,200,000 and excludes the crane and the permits. Bid B is $1,320,000 and... | https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist | added topic
site/data/q/procurement.js | pr-18 (new) | new question (less): Which statement about FDA's Quality Management System Regulation (QMSR) for medical... | https://www.fda.gov/medical-devices/quality-management-system-regulation-qmsr/quality-management-system-regulation-frequently-asked-questions | added topic
site/data/q/procurement.js | pr-19 (new) | new question (less): A medical device maker audits its key suppliers every year. What changed for those... | https://www.fda.gov/medical-devices/quality-management-system-regulation-qmsr/quality-management-system-regulation-frequently-asked-questions | added topic
site/data/q/supply.js | su-14 (new) | new question (less): A board uses 2 connectors. The plan builds 150 boards in week 6. You have 60... | https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf | added topic
site/data/q/supply.js | su-15 (new) | new question (less): In an MRP record, what is a scheduled receipt? | https://en.wikiversity.org/wiki/Materials_Requirements_Planning | added topic
site/data/q/supply.js | su-16 (new) | new question (more): Each week you send three LTL shipments on one lane, at about $450 each. A truckload on... | https://nmfta.org/ltl-vs-full-truckload-shipping-whats-the-difference/ | added topic
site/data/q/supply.js | su-17 (new) | new question (more): A lane's primary carrier in your routing guide now accepts only 70% of the loads you... | https://rxo.com/resources/shipper/freight-routing-guide/ | added topic
site/data/q/supply.js | su-18 (new) | new question (more): In your rolling delivery forecast, a rack order is on the vendor's books, but the... | https://careers.nebius.com/job?gh_jid=5032878101 | added topic
site/data/q/supply.js | su-19 (new) | new question (more): Each week you compare last week's delivery forecast with what arrived. What is the... | https://careers.nebius.com/job?gh_jid=5032878101 | added topic
site/data/q/fab.js | fab-09 (new) | new question (more): A tool group must do 600 hours of processing a week. Each tool is available 168 hours... | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/q/fab.js | fab-10 (new) | new question (more): Two lots wait at a tool. Lot A is due in 20 hours and still needs about 25 hours to... | https://arxiv.org/pdf/2505.11135 | added topic
site/data/q/fab.js | fab-11 (new) | new question (more): On a control chart for film thickness, one point falls beyond the upper 3-sigma... | https://itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm | added topic
site/data/q/procurement.js | pr-09 | right option shortened again: "To order long-lead gear early, standardize it and buy in volume" | https://ww3.rics.org/uk/en/journals/construction-journal/what-is-owner-furnished-contractor-installed-procurement.html | rewrite
site/data/q/vendors.js | vend-09 `o[1]` | distractor lengthened: "Costs from more than 20 days before the notice are not allowed" | https://www.acquisition.gov/far/52.243-4 | rewrite
site/data/t/procurement.js | tco `ex` | "A UPS 2 points more efficient saves about $15,000 a year" to "A UPS at 97% efficiency instead of 95% saves about $15,000 a year" | https://www.energy.gov/femp/purchasing-energy-efficient-uninterruptible-power-supplies | fact fix
site/data/t/procurement.js | procure-to-pay `short` | "requisition, sourcing, PO, receipt, invoice, match, payment." to "requisition, approval, PO, receipt, invoice, match, payment." | https://1prd-dxp.cips.org/intelligence-hub/procurement-technology/procure-to-pay-process | fact fix
site/data/t/procurement.js | procure-to-pay `vs` | Source to pay adds the sourcing and contract steps at... to Source to pay adds the sourcing and contract steps at the front. A purchase... | https://1prd-dxp.cips.org/intelligence-hub/procurement-technology/procure-to-pay-process | rewrite
site/data/t/procurement.js | supplier-scorecard `also.0.more` | "give the contractor 14 calendar days to comment." to "give the contractor up to 14 calendar days to comment." | https://www.acquisition.gov/far/42.1503 | fact fix
site/data/t/vendors.js | change-order `more` | "an informal order counts as a change only after the..." to "an informal order from the contracting officer counts as a change only if..." | https://www.acquisition.gov/far/52.243-4 | fact fix
site/data/t/vendors.js | single-source `short` | "A part or service that you get from only one supplier or..." to "A part or service that comes from only one supplier or one facility." | https://www.gao.gov/products/gao-17-768 | fact fix
site/data/t/vendors.js | single-source `vs` | "(none)" to "CIPS uses single sourcing for choosing one supplier when others exist, and..." | https://1prd-dxp.cips.org/intelligence-hub/sourcing/single-sourcing-vs-sole-sourcing | fact fix
site/data/t/vendors.js | single-source `match` | "["single source","single-source","sole-source"]" to "["single source","single-source"]" | https://1prd-dxp.cips.org/intelligence-hub/sourcing/single-sourcing-vs-sole-sourcing | fact fix
site/data/t/vendors.js | firm-fixed-price `more` | "It fits work whose risk is small or can be predicted." to "It fits work whose risk is small or can be predicted. In the FAR overhaul..." | https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16 | fact fix (dated addition)
site/data/t/supply.js | demurrage `more` | "The FMC defines them by the asset that is the source of..." to "FMC rules treat the two together as charges for the use of marine terminal..." | https://www.law.cornell.edu/cfr/text/46/545.5 | fact fix
site/data/t/supply.js | freight-class `more` | "Lower classes usually cost less per pound." to "Lower classes usually cost less per pound. Since July 19, 2025 (NMFC Docket..." | https://nmfta.org/news/nmfta-implements-historic-nmfc-changes-launches-classit-to-support-industry-in-adapting-to-new-classification-standards/ | fact fix (dated addition)
site/data/t/supply.js | bill-of-lading `more` | "Federal rules require for-hire motor carriers to issue one." to "Federal rules require for-hire, non-exempt motor carriers to issue one." | https://www.law.cornell.edu/cfr/text/49/373.101 | fact fix
site/data/t/power.js | two-n `also.0.more` | "2N+1 adds one more spare." to "2N+1, also written 2(N+1), adds a spare module to each set." | https://www.coresite.com/blog/data-center-redundancy-n-1-vs-2n-1 | fact fix
site/data/t/power.js | ats `also.0.more` | "It switches so the two sources never feed the load at..." to "In the common open-transition type, the two sources never feed the load at..." | https://se.com/us/en/faqs/FAQ000219583 | fact fix
site/data/t/power.js | eighty-percent `more` | "It comes from the National Electrical Code." to "It comes from the National Electrical Code (NFPA 70): Article 100 defines a..." | https://iaeimagazine.org/magazine/2016/07/19/100-vs-80-choosing-the-right-ocpd-solution/ | fact fix
site/data/t/power.js | generator `test` | "Uptime Institute requires an engine generator even at..." to "Uptime Institute requires on-site power production, usually an engine..." | https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf | fact fix
site/data/t/power.js | sts `test` | "Use it in an answer about single-corded loads in a 2N site." to "Use it in an answer about single-corded loads in a 2N site, and add that..." | https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf | fact fix
site/data/t/power.js | tier `vs` | "Not an availability guarantee; SLAs in contracts set..." to "Not an availability guarantee; SLAs in contracts set commitments. Not the..." | https://tiaonline.org/products/tia-942/ | fact fix
site/data/t/power.js | distributed-redundant `more` | "Loads must be balanced carefully." to "Loads must be balanced carefully. Block redundant usually means the catcher..." | https://www.se.com/us/en/download/document/SPD_SADE-5TPL8X_EN/ | fact fix
site/data/t/capacity.js | power-density `also.0.more` | "An Uptime Institute survey found a mean of 8.4 kW per..." to "Uptime Institute's 2026 survey found that the average of each site's most..." | https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/UptimeInstitute.GlobalDataCenterSurvey.2026.pdf?version=0 | fact fix
site/data/t/capacity.js | power-density `more` | "Schneider Electric's older paper called above 8 kW per..." to "Uptime Institute's 2026 survey treats 30 kW per rack as the lower bound of..." | https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/UptimeInstitute.GlobalDataCenterSurvey.2026.pdf?version=0 | fact fix
site/data/t/capacity.js | cross-connect `more` | "Usually billed with a one-time fee and a monthly fee. A..." to "Usually billed with a one-time installation fee and a monthly fee. A strong..." | https://investor.equinix.com/sec-filings/all-sec-filings/content/0001628280-25-005122/eqix-123124xpr.htm | fact fix
site/data/t/cooling.js | pue `more` | "Defined by The Green Grid and standardized in ISO/IEC..." to "Defined by The Green Grid and standardized in ISO/IEC 30134-2 (second..." | https://webstore.iec.ch/en/publication/111538 | fact fix
site/data/t/fab.js | cleanroom `more` | "Class 100 means fewer than 100 particles of 0.5..." to "ISO 14644-1 Class 5 allows at most 3,520 particles of 0.5 micrometers or..." | https://www.iso.org/standard/53394.html | fact fix
site/data/t/fab.js | cleanroom `match` | ["cleanroom","clean room","cleanrooms","Class... to ["cleanroom","clean room","cleanrooms","Class 100","bunny suit","ISO Class 5"] | https://www.iso.org/standard/53394.html | rewrite
site/data/t/procurement.js | tco | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/procurement.js | weighted-scorecard | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/procurement.js | three-way-match | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/procurement.js | procure-to-pay | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/procurement.js | ofci | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/procurement.js | liquidated-damages | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/procurement.js | back-charge | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/vendors.js | change-order | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | fob | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | back-schedule | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | ltl | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | accessorial | imp: (none) to dc-capacity more | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | freight-class | imp: (none) to dc-capacity less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | demurrage | imp: (none) to dc-capacity less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | hts | imp: (none) to dc-capacity less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | bill-of-lading | imp: (none) to dc-capacity less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/supply.js | long-lead | imp: (none) to dc-capacity less | notes: procurement-supply-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/power.js | eighty-percent | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/power.js | three-phase | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/power.js | kw | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/power.js | kva | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/power.js | power-factor | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/power.js | two-n | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/power.js | n | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/power.js | tier | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/datacenter.js | n-plus-1 | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/cooling.js | pue | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/cooling.js | ashrae-range | imp: (none) to dc-capacity less | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/cooling.js | w-class | imp: (none) to dc-capacity skip | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/cooling.js | wue | imp: (none) to dc-capacity skip | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/cooling.js | cue | imp: (none) to dc-capacity skip | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | colo-pricing | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | flat-rate-power | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | metered-power | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | mrc-nrc | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | cross-connect | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | stranded-capacity | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | spare-capacity | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | idle-capacity | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | safety-margin | imp: (none) to dc-capacity more | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/capacity.js | vacancy | imp: (none) to dc-capacity skip | notes: dc-capacity-facts.md section 5; supply-family-coverage.md section 4 | tag change
site/data/t/procurement.js | batna (new) | new term card "BATNA" (more), explained in dcc-negotiate | https://www.pon.harvard.edu/tag/batna | added topic
site/data/t/procurement.js | reservation-price (new) | new term card "Walk-away point" (more), explained in dcc-negotiate | https://www.pon.harvard.edu/tag/batna | added topic
site/data/t/procurement.js | zopa (new) | new term card "ZOPA" (less), explained in dcc-negotiate | https://www.pon.harvard.edu/tag/batna | added topic
site/data/t/procurement.js | addendum (new) | new term card "Addendum" (more), explained in dcc-bids | https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist | added topic
site/data/t/procurement.js | retainage (new) | new term card "Retainage" (less), explained in dcc-bids | https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist | added topic
site/data/t/procurement.js | performance-bond (new) | new term card "Performance and payment bonds" (less), explained in dcc-bids | https://jobs.bechtel.com/us/en/job/302202/Supply-Chain-Specialist | added topic
site/data/t/procurement.js | qmsr (new) | new term card "QMSR" (less), explained in dcc-qmsr | https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-system-qs-regulationmedical-device-good-manufacturing-practices | added topic
site/data/t/procurement.js | dual-sourcing (new) | new term card "Dual sourcing" (less), explained in dcc-qmsr | https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-system-qs-regulationmedical-device-good-manufacturing-practices | added topic
site/data/t/procurement.js | itar (new) | new term card "ITAR" (less), explained in dcc-proc | https://www.ecfr.gov/current/title-22/chapter-I/subchapter-M/part-120/subpart-B | added topic
site/data/t/supply.js | mrp (new) | new term card "MRP" (less), explained in dcc-mrp | https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf | added topic
site/data/t/supply.js | net-requirement (new) | new term card "Net requirement" (less), explained in dcc-mrp | https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf | added topic
site/data/t/supply.js | scheduled-receipt (new) | new term card "Scheduled receipt" (less), explained in dcc-mrp | https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf | added topic
site/data/t/supply.js | shortage-report (new) | new term card "Shortage report" (less), explained in dcc-mrp | https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf | added topic
site/data/t/supply.js | expediting (new) | new term card "Expediting" (less), explained in dcc-mrp | https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf | added topic
site/data/t/supply.js | routing-guide (new) | new term card "Routing guide" (less), explained in dcc-freight | https://rxo.com/resources/shipper/freight-routing-guide/ | added topic
site/data/t/supply.js | tender-acceptance (new) | new term card "Tender acceptance" (less), explained in dcc-freight | https://rxo.com/resources/shipper/freight-routing-guide/ | added topic
site/data/t/supply.js | freight-audit (new) | new term card "Freight audit" (more), explained in dcc-freight | https://rxo.com/resources/shipper/freight-routing-guide/ | added topic
site/data/t/supply.js | rolling-forecast (new) | new term card "Rolling forecast" (more), explained in dcc-forecast | https://careers.nebius.com/job?gh_jid=5032878101 | added topic
site/data/t/supply.js | supply-gap (new) | new term card "Supply gap" (more), explained in dcc-forecast | https://careers.nebius.com/job?gh_jid=5032878101 | added topic
site/data/t/fab.js | littles-law (new) | new term card "Little's Law" (more), explained in dcc-ie | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/t/fab.js | critical-ratio (new) | new term card "Critical ratio" (more), explained in dcc-ie | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/t/fab.js | dispatching-rule (new) | new term card "Dispatching rule" (more), explained in dcc-ie | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/t/fab.js | queue-time-limit (new) | new term card "Queue-time limit" (more), explained in dcc-ie | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/t/fab.js | dmaic (new) | new term card "DMAIC" (more), explained in dcc-ie | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/t/fab.js | control-limits (new) | new term card "Control limits" (more), explained in dcc-ie | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/t/fab.js | oee (new) | new term card "OEE" (less), explained in dcc-ie | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/t/fab.js | takt-time (new) | new term card "Takt time" (less), explained in dcc-ie | https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time | added topic
site/data/q/{procurement,supply,capacity,cooling,datacenter,vendors,fab}.js | header comment | Fields line now names imp (more, less or skip per role) | (none) | rewrite
site/data/diagrams.js | proc-cycle, label under "Purchase order" | "binding order" to "order to supplier" | https://www.acquisition.gov/far/13.004 | fact fix
site/data/diagrams.js | cooling-pue, caption | "ISO/IEC 30134-2 standardizes it" to "ISO/IEC 30134-2 (revised 2026) standardizes it" | https://webstore.iec.ch/en/publication/111538 | fact fix
site/data/media.js | line 1847, Aligned values link | https://www.aligneddc.com/about/ to https://aligneddc.com/about-aligned/ | https://aligneddc.com/about-aligned/ | fact fix
research/14-datacenter-capacity-procurement-hiring.md | opening paragraph | "Only Microsoft and Google publish how they interview." to "... for roles like these. Nebius publishes interview steps for its engineering roles only." | https://nebius.com/careers/interviews/backend | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Target postings, Microsoft row | "listing removed by 2026-10-31" to "live on 2026-12-23: created 2026-11-09, updated 2026-12-04, same pay ranges" | https://apply.careers.microsoft.com/careers/job/1970393557070157 | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Hiring stages, last bullet | "Hines, Vantage, Aligned, Legrand, Nebius: no stages" to Hines, Vantage, Aligned, Legrand (Hines not re-checked) + a Nebius bullet (engineers only, all on Zoom, none for logistics) | https://nebius.com/careers/interviews/backend | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Values table, Microsoft row | customer obsession and One Microsoft to the full list of culture traits on the interview tips page, including "diverse and inclusive" | https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Knowledge tested / Power, kW line | single and three phase formulas with ÷ 1,000 and kW = kVA × power factor | https://www.vertiv.com/en-us/support/faqs/power-distribution/power-definitions-and-terms/ | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Knowledge tested / Power, continuous load line | added NFPA 70 210.20(A) and the EC&M source for the 2026 NEC load calculation change | https://www.ecmweb.com/national-electrical-code/article/55384556/nec-general-requirements-for-branch-circuit-feeder-and-service-load-calculations | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Knowledge tested / Cooling, PUE line | The Green Grid labeled an industry consortium; ISO/IEC 30134-2 second edition 2026-01-16; industry average 1.52 in 2026 | https://webstore.iec.ch/en/publication/111538 | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Knowledge tested / Supply, demurrage | FMC treats demurrage and detention together; 46 CFR 545.5 and 541.3 | https://www.law.cornell.edu/cfr/text/46/545.5 | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Sources, Aligned values | https://www.aligneddc.com/about/ to https://aligneddc.com/about-aligned/ | https://aligneddc.com/about-aligned/ | fact fix
research/14-datacenter-capacity-procurement-hiring.md | Sources | added the sources read on 2026-12-23: Microsoft posting, Nebius interview page, EC&M, IEC webstore, Uptime 2026 survey, 46 CFR 545.5 and 541.3 | (as listed) | fact fix
research/14-datacenter-capacity-procurement-hiring.md | new section "Update 2026-12-23: four job families and new topics" | the split into four families, what candidate reports add (with evidence strength), employer pages read on 2026-12-23, new sections, corrected facts | https://careers.agilent.com/faqs/ | added topic
site/data/subjects.js | new group 'buying' after 'dc' | seven subjects: negotiate, bids, qmsr, mrp, freight, dc-forecast, ie (name, can, read, q; no term ids) | (none) | added topic
site/data/paths.js | job 'dc-capacity' split in place | into 'procure' (Procurement and buying), 'logistics' (Logistics and supply planning), 'ie' (Industrial engineering) and 'dc-capacity' (Data center capacity, match now capacity|ofci|colocation); each with also, about, sure and rounds | notes: supply-family-coverage.md section 4, item 14 | added topic
site/data/paths.js | procure rounds | recruiter (+ tests, Less: recorded video round only in Bechtel reports); team interviews More vendors, negotiate, bids; Less mrp, dc-supply, qmsr, excel; Skip dc-power; Excel test More excel | https://careers.agilent.com/faqs/ | added topic
site/data/paths.js | logistics rounds | team interviews More dc-supply, freight, dc-forecast; Less vendors, reconcile, mrp, dc-capacity; Skip dc-power; Excel test or data set More excel | https://careers.nebius.com/job?gh_jid=5032878101 | added topic
site/data/paths.js | ie rounds | online assessment More tests, ie (Micron reports); technical More ie, fab, sql; Less excel, pm-budget; Skip dc-power; manager; final | https://www.micron.com/about/careers/university-recruiting | added topic
site/data/paths.js | dc-capacity rounds | "Microsoft names two to four talks" (a buying employer) to what CoreSite reports for other roles describe; team More dc-capacity, dc-power; case More dc-capacity, excel, dc-power | https://jobs.jobvite.com/coresite-careers/job/oLZEAfwI | rewrite
site/data/paths.js | groups, 'Business and projects' | ['bizops', 'controls', 'pm', 'dc-capacity'] to ['bizops', 'controls', 'pm', 'procure', 'logistics', 'ie', 'dc-capacity'] | (none) | rewrite
site/data/picks.js | whole file | rebuilt by node tools/subject-picks.js (175 subjects, 998 places) | (none) | rewrite
site/roles/dc-capacity.js | topic procurement | tier less to more; 30 to 55 minutes; guides dcc-negotiate, dcc-bids, dcc-qmsr | notes: supply-family-coverage.md section 4 | tag change
site/roles/dc-capacity.js | topic supply | tier less to more; 30 to 55 minutes; guides dcc-mrp, dcc-freight, dcc-forecast | notes: supply-family-coverage.md section 4 | tag change
site/roles/dc-capacity.js | topic analysis | tier less to more; 25 to 50 minutes | notes: supply-family-coverage.md section 2 (Excel test, about 11 reports) | tag change
site/roles/dc-capacity.js | topic capacity | tier more to less (who: "Capacity analysts: More important"); 30 to 40 minutes | notes: supply-family-coverage.md section 4 | tag change
site/roles/dc-capacity.js | topic power | tier more to less (who: "Capacity analysts: More important"); 35 to 40 minutes | notes: supply-family-coverage.md section 4 | tag change
site/roles/dc-capacity.js | topic cooling | tier more to less (who: "Capacity analysts: More important") | notes: supply-family-coverage.md section 4 | tag change
site/roles/dc-capacity.js | topic fab (new to this role) | "Industrial engineering and fab basics", Less (who: "Industrial engineers: More important"), 45 minutes, guide dcc-ie | notes: supply-family-coverage.md section 5, drafts 6 to 8 | added topic
site/roles/dc-capacity.js | tierNotes | more "About 3 hours 25 minutes" to "About 4 hours 35 minutes"; less "About 2 hours 25 minutes" to "About 3 hours 30 minutes", naming what capacity analysts and industrial engineers treat as More | (none) | rewrite
site/roles/dc-capacity.js | name, title, blurb, lead, quizLead, quizPresets | now cover buying, logistics, industrial engineering and capacity; four quiz presets, one per job family | (none) | rewrite
site/roles/dc-capacity.js | plan and skip | study plan reordered (buying, supply and analysis first; capacity, power, cooling and IE second); two Can skip items added | notes: supply-family-coverage.md section 4 | rewrite
site/roles/dc-capacity.js | background: postings table | read on 2026-12-16 and 2026-12-23; new rows TTM, Agilent, M.C. Dean (saved copy, board offline, not linked), Bechtel, Nebius Logistics Planning Specialist ($30 to $40 an hour), Micron industrial engineer | https://careers.nebius.com/job?gh_jid=5032878101 | added topic
site/roles/dc-capacity.js | background: interview card | Microsoft "publishes the most"; added Agilent, Micron, Nebius bullets; the Excel test seen in about 11 reports (labeled as reports); reports-use bullet reworded | https://careers.agilent.com/faqs/ | fact fix
site/roles/dc-capacity.js | background: reliability card and footer | added "Checked again on 2026-12-23"; footer date 2026-12-23 | (none) | rewrite
site/data/guide/dc-capacity.js | dcc-analysis / A timed Excel test | About 11 candidate reports at other employers to About 11 candidate reports, most of them at other employers (one is a Legrand report) | notes: supply-family-coverage.md section 2 | fact fix
site/roles/dc-capacity.js | topic analysis why, and plan step 3 why | same wording fix: most of the 11 reports, not all, are at other employers | notes: supply-family-coverage.md section 2 | fact fix

## Counts

- Facts checked: 193 claims in procurement-supply-facts.md (178 correct, 10 wrong or outdated, 5 unverifiable), 293 in dc-capacity-facts.md (279 correct, 6 wrong, 3 outdated, 5 unverifiable), and in employer-hiring-facts.md 15 for dcc-interview, 9 for paths.js and 20 for research note 14.
- Facts fixed (lines of kind fact fix above, dated 2026 additions included): 70.
- Topics added (sections, h3s, questions, term cards, subjects, job families and note sections): 59.
- Tags changed on existing items: 137 (guide h3s, quiz questions, term cards and role topics).
- Tags on new items: 57 (h3s of the seven new sections, 15 new questions, 27 new term cards).
- Rewrites: 42. Cuts: 0 (no item was deleted; low-value items were tagged Can skip instead).

## Routing check (StudyMap.findJobs, 2026-12-23)

```
ok   Procurement Buyer                        -> procure
ok   Procurement Buyer - Genomics Materials   -> procure
ok   Procurement Agent 2                      -> procure
ok   Site Procurement Manager                 -> procure
ok   Supply Chain Specialist                  -> procure
ok   Logistics Analyst                        -> logistics
ok   Logistics Planning Specialist            -> logistics
ok   New College Grad - Industrial Engineer   -> ie
ok   Data Center Capacity Analyst             -> dc-capacity
     Supply Planner                           -> logistics
     Demand Planner                           -> logistics
     Materials Planner                        -> logistics
     Warehouse Coordinator                    -> logistics
     Inventory Analyst                        -> logistics
     Buyer/Planner                            -> procure
     Category Manager                         -> procure
     Subcontracts Administrator               -> procure
     Manufacturing Engineer                   -> ie
     Continuous Improvement Engineer          -> ie
     Capacity Planner                         -> dc-capacity
     Supply Chain Analyst                     -> procure
     Transportation Analyst                   -> logistics
     Construction Procurement Manager         -> pm, procure
     Senior Supply Demand Planner             -> logistics
```

Every title the brief named finds its own family first. "Construction Procurement Manager" also finds `pm`, whose pattern has "construction"; `pm` comes first because it is earlier in the list. That pattern belongs to the other editor.

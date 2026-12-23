# Micron: market primer notes (memory chips)

Slug `micron`, section `mkt-micron`, order 20, roles `data-ai` and `dc-capacity`. Draft: `/private/tmp/claude-501/s/370064233726/scratchpad/primers/micron.json` (validator clean, 2026-12-23).
Jobs: AI Product Engineer (tracker #2) and New College Grad, Industrial Engineer (tracker #46), both at the Manassas, Virginia fab.

## What I read (all on 2026-12-23)

Repository:
- Interview cards `career-data/interview-prep/micron-ai-product-engineer.md` and `micron-industrial-engineer-new-college-grad.md` (header, 15-minute version, company facts, missing from the site).
- Tracker rows #2 and #46 in `career-data/data/applications.md`.
- Site texts: section `pm-fab` in `site/data/guide/pm.js` ("Semiconductor fab basics"), `site/data/interview/industry-dc.js` (topics `dc-money` and `dc-new`, the employers table, the practice questions), the term card `hbm` in `site/data/t/industry-dc.js`.

Postings (opened once each):
- https://careers.micron.com/careers/job/44541908 : the page is rendered by script and showed no job text. The public job record, https://careers.micron.com/api/apply/v2/jobs/44541908?domain=micron.com , shows AI Product Engineer, Manassas, `isPrivate: false`, no closed flag. Treated as open; not certain.
- https://careers.micron.com/careers/job/45684583 : same. The public record, https://careers.micron.com/api/apply/v2/jobs/45684583?domain=micron.com , shows New College Grad, Industrial Engineer, Manassas, "Operations Improvement (OI) Engineer on the Scheduling team within Industrial Engineering", department "Front End", $83,000 to $142,000, `isPrivate: false`, last updated 2026-12-22. Treated as open; not certain.

Primary sources:
1. Micron, fiscal Q1 2027 earnings call prepared remarks, 2026-12-17, https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf (read in full as a PDF).
2. Micron, Form 10-K for fiscal 2026 (year ended 2026-09-03), filed 2026-10-09, https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm (Item 1, risk factors, MD&A read in parts).
3. Micron, record results for fiscal Q1 2027, 2026-12-17, https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Results-for-the-First-Quarter-of-Fiscal-2027/default.aspx
4. Micron, fiscal Q4 and full-year 2026 results, 2026-09-30 (Form 8-K, Exhibit 99.1), https://www.sec.gov/Archives/edgar/data/0000723125/000072312526000018/a2026q4ex991-pressrelease.htm
5. Micron, fiscal Q4 and full-year 2023 results, 2023-09-27 (Form 8-K, Exhibit 99.1), https://www.sec.gov/Archives/edgar/data/723125/000072312523000051/a2023q4ex991-pressrelease.htm
6. Micron, business unit reorganization, 2025-04-17, https://investors.micron.com/news/press-release/2025/Micron-Announces-Business-Unit-Reorganization-to-Capitalize-on-AI-Growth-Across-All-Market-Segments-04-17-2025/default.aspx
7. Micron, exit from the Crucial consumer business, 2025-12-03, https://investors.micron.com/news/press-release/2025/Micron-Announces-Exit-from-Crucial-Consumer-Business-12-03-2025/default.aspx
8. Micron, accelerates US investments and pours first concrete at the New York fab, 2026-07-09, https://investors.micron.com/news/press-release/2026/Micron-Accelerates-U-S--Investments-Pours-First-Concrete-at-New-York-Fab/default.aspx
9. Micron, manufacturing expansion in Manassas, 2026-05-22, https://investors.micron.com/news/press-release/2026/Micron-Advances-Made-in-America-Memory-With-Manufacturing-Expansion-in-Virginia/default.aspx
10. US Department of Commerce, "President Trump secures $200B investment from Micron", 2025-06-12, read through the department's GovDelivery copy, https://content.govdelivery.com/accounts/USDOC/bulletins/3e4c251 (commerce.gov returned 403).
11. Micron's HBM4 volume production release for Nvidia Vera Rubin, 2026-03-16, read as the copy on StorageNewsletter, https://www.storagenewsletter.com/2026/03/17/nvidia-gtc-2026-micron-in-high-volume-production-of-hbm4-designed-for-nvidia-vera-rubin-pcie-gen6-ssd-and-socamm2/ (Micron's own pages for it returned 404 or timed out).

Analyst and industry sources (labelled as analyst estimates in the text):
12. TrendForce, global DRAM revenue rises 24.5% in 3Q26, 2026-12-01, https://www.trendforce.com/presscenter/news/20261201-13333.html
13. TrendForce, top five NAND flash suppliers' revenue rose 25.2% in 3Q26, 2026-12-02, https://www.trendforce.com/presscenter/news/20261202-13336.html
14. TrendForce, risk of DRAM contract price declines in 2028, 2026-11-27, https://trendforce.com/presscenter/news/20261127-13327.html
15. TrendForce, memory spot price update (NAND spot and contract more than 20% apart), 2026-11-18, https://www.trendforce.com/news/2026-11-18/insights-memory-spot-price-update-nand-spot-contract-price-gap-exceeds-20-amid-weak-demand/
16. Counterpoint Research, HBM shipment shares 2026 and 2027, 2026-12-21, https://counterpointresearch.com/en/insights/hbm-2027-samsung-shipment-share-lead

Seen only in search results (not opened): Sandisk's separation from Western Digital on 2025-02-24 (sandisk.com press release); JEDEC's HBM4 standard JESD270-4 of 2025-04-16 (jedec.org returned 403; trade press copies returned 403); the Korea Times report of Counterpoint's third quarter 2026 HBM revenue shares (SK hynix about 44%, Samsung about 35%, Micron about 21%).

## Facts used, with dates

- DRAM and NAND industry revenue about $1 trillion in calendar 2026, more than half of the chip industry (Micron estimate, remarks 2026-12-17).
- Fiscal 2026 (to 2026-09-03): revenue $133.19 billion against $37.38 billion in fiscal 2025 (8-K 2026-09-30; 10-K). DRAM $100.68 billion, NAND $31.79 billion (10-K). DRAM sales up 252% on about a 180% price rise, NAND up 274% on about a 200% price rise, bit shipments up in the mid-20s percent for both (10-K MD&A).
- Business units, fiscal 2026 revenue: Cloud Memory $43.09 billion, Core Data Center $37.59 billion, Mobile and Client $36.60 billion, Automotive and Embedded $15.89 billion (10-K). Announced 2025-04-17, reported from fiscal Q4 2025 (release 6).
- About half of revenue from the top ten customers (10-K Item 1: "approximately one-half"; risk factors: "over half" in 2026).
- Price swings: annual DRAM and NAND price changes ranged from about +200% to about -50% over the past five fiscal years (10-K risk factors). Fiscal 2023 (to 2023-08-31): revenue $15.54 billion (fiscal 2022: $30.76 billion), GAAP net loss $5.83 billion (8-K 2023-09-27).
- Pricing: contract pricing "fixed or periodically negotiated"; strategic customer agreements are take-or-pay with multi-year volume commitments, most with minimum and maximum price bands (10-K). Some customers extended agreements past calendar 2030 (remarks).
- Competitors named by Micron: Samsung, SK hynix, Kioxia, Sandisk, CXMT, YMTC; Chinese state-supported investment named as an oversupply risk (10-K).
- DRAM shares, third quarter 2026: Samsung 37.8%, SK hynix 28.7%, Micron 20.6% (TrendForce, 2026-12-01). NAND shares: Samsung 27.9%, SK hynix group (with Solidigm) over $17.7 billion, Kioxia 15%, Micron 14.5%, Sandisk 11.0% (TrendForce, 2026-12-02; top five listed makers only, YMTC excluded).
- HBM shipment shares: 2026 estimate SK hynix 46%, Samsung 31%, Micron 22%; 2027 estimate Samsung 40%, SK hynix 37%, Micron 23% (Counterpoint, 2026-12-21).
- HBM: industry HBM market to triple in calendar 2027, approaching $200 billion; HBM4 bit shipments to pass HBM3E in early 2027; HBM4E sampling (remarks 2026-12-17). Micron's HBM4 36GB 12-high in volume since the first quarter of calendar 2026 for Nvidia Vera Rubin (release 11; not used in the primer).
- NAND G9 node: 276 layers, over half of Micron's NAND bit shipments (remarks).
- Outlook: Micron sees supply and demand tight in calendar 2027 and 2028, customer demand above its supply for DRAM and NAND in both years (remarks). TrendForce expects DRAM contract price rises to narrow through 2027, possibly level off in the second half, and fall from the first quarter of 2028; bear case declines from the fourth quarter of 2027 (2026-11-27).
- Guidance: fiscal Q2 2027 revenue $68 billion plus or minus $1.5 billion (press release and remarks, 2026-12-17).
- Crucial: exit announced 2025-12-03 to improve supply for larger strategic customers in faster-growing segments; shipments until the end of fiscal Q2 2026 (February 2026); warranty support continues (release 7).
- US plans: more than $250 billion through 2035, long-term goal of 40% of Micron's DRAM made in the US, Clay groundbreaking January 2026 and first concrete July 2026 (release 8). ID1 first tool move-in in fiscal Q1 2027, initial wafer output mid-calendar 2027; ID2 cleanroom ready late calendar 2028; first New York fab output in calendar 2030; Marcy, New York advanced packaging site, $25 billion, HBM production from about calendar 2031 (remarks 2026-12-17). CHIPS grants up to $6.1 billion for Idaho and New York (December 2024) and up to $275 million for Virginia (June 2025), "up to $6.4 billion" in all; 35% investment tax credit (10-K). Commerce gives the Idaho and New York figure as up to $6.165 billion (release 10).
- Manassas: 1-alpha DDR4 production started in 2026 (release 8); Apple's LPDDR5X from Manassas from 2028 (remarks).
- AI payback: Micron says AI spending paid back more than 10 times in fiscal 2026 (remarks).

## What I could not confirm

- How much of the CHIPS money Micron has actually received: the 10-K gives only total government incentive proceeds ($3.316 billion in fiscal 2026, all programs).
- CXMT's DRAM share: TrendForce's third quarter release does not report it. YMTC's NAND share: TrendForce excludes unlisted makers.
- JEDEC's own HBM4 page and press release (403). I left the HBM4 interface width out of the primer for that reason.
- The exact share of memory sold on the spot market today. TrendForce said the contract market was over 90% of DRAM in 2019 (search result only); no current figure found, so the primer says only "small lots".

## Left out, and why

- Discrete-event simulation of a tool group (industrial engineer card): not a market item.
- Numbers the site already gives in "Cloud, data centers and chips": quarterly revenue of $63.61 billion, the 87.0% gross margin, HBM sold out for 2027, the HBM wafer trade ratios, the $172 billion backlog and 29 agreements, the Apple $8.5 billion figure. The primer points to that subject instead.
- HBM4 product details (36GB, 12-high, more than 2.8 TB/s): accurate but trivia for these two jobs.
- Names of business unit heads (below the CEO).
- Sources 3, 4, 9, 10, 11, 15 are not in the draft's source list (limit of 10); the facts they give are either repeated in the listed sources or used only in a term card example (15).

## Differences from the cards

- Both cards match the primary sources on revenue ($63.61 billion, quarter to 2026-12-03), HBM sold out for 2027, the Crucial exit date, and Apple's LPDDR5X from Manassas in 2028.
- The AI Product Engineer card says posted 2026-09-17; the public job record's creation time is 2026-09-16 (UTC). Minor.
- The industrial engineer card says posted 2026-12-07; the public job record's creation time is 2026-11-23 and it was updated 2026-12-22. The creation time may be the requisition date rather than the posting date; not a market item.
- The cards say coverage reports "more than $1 billion more" for Manassas; Micron's 2026-05-22 release says "more than $2 billion" for the Manassas expansion. I did not check the $1 billion report.
- The industrial engineer card's site note says Manassas makes "DDR4 and LPDDR4"; Micron's 2026-05-22 release says "long-lifecycle DDR4 and LP4". Same thing.

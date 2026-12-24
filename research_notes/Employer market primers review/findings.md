# Employer market primers review: findings (2026-12-23)

What was reviewed: the 22 market primers in `site/data/guide/gaps-markets.js`, their questions in `site/data/q/gaps-markets.js`, their term cards in `site/data/t/gaps-markets.js` and research note 53.

How: six checkers each compared one part with the primary sources, which they opened on 2026-12-23. A second reader confirmed each fix against a source before it was applied, and changed the words of 36 of them. The items the second reader added were confirmed once more before they were applied.

## Counts

| Part | Claims checked | Wrong | Outdated | Unsupported | Arithmetic or unclear | Too long for the format | Right option stood out | Fixes applied | Unconfirmed at the end |
|---|---|---|---|---|---|---|---|---|---|
| 1 (YipitData, Micron, Freestar, Kin) | 168 | 7 | 3 | 13 | 2 | 12 | 14 | 51 | 9 |
| 2 (Torc, Databento, MeridianLink) | 159 | 11 | 4 | 9 | 0 | 12 | 11 | 47 | 3 |
| 3 (Hologram, Onebrief, Recidiviz, Woolpert) | 150 | 6 | 8 | 14 | 1 | 16 | 14 | 59 | 6 |
| 4 (Solen, Evolv, Roo) | 152 | 11 | 1 | 9 | 1 | 9 | 9 | 40 | 3 |
| 5 (Appfire, RFA, RainFocus, Sereact) | 136 | 10 | 15 | 5 | 0 | 10 | 13 | 53 | 4 |
| 6 (iManage, Lone Wolf, Penn Foster, Launchmetrics) | 167 | 3 | 8 | 3 | 1 | 12 | 14 | 41 | 6 |
| **All** | **932** | **48** | **39** | **53** | **5** | **71** | **75** | **291** | **31** |

Each number counts places in the files, so one wrong fact in a primer, a question and a term card counts three times. 60 more edits came after these: the same fact in other words, labels for claims that no source confirms, shorter key points, and new and corrected entries in the source lists.

## Every fix, with its source

Each line gives the place, the reason in the checker's words, and the source.

### mkt-freestar

- `blocks[0].p` (wrong): Prebid's documentation has header bidding partners compete against Google Ad Manager and AdX in the ad server; AdX does not bid inside the header bidding code. Source: https://docs.prebid.org/dev-docs/faq.html
- `blocks[1].ul[3]` (unsupported): Note 1 of the 10-Q adds a share of earnings above the targets, so $60.0 million is not the full limit. Source: https://www.sec.gov/Archives/edgar/data/0000876883/000087688326000033/stgw-20260930.htm
- `blocks[2].ul[0]` (rule): The old answer is 36 words and the limit is 30. Source: study-modes-format-2026-12-23.md (word limits), counted with a script
- `blocks[2].ul[3]` (rule): The old answer is 32 words and the limit is 30. Source: study-modes-format-2026-12-23.md (word limits), counted with a script
- `check[0].a` (rule): The old answer is 46 words and the limit is 30. Source: study-modes-format-2026-12-23.md (word limits), counted with a script
- `check[1].a` (rule): The old answer is 32 words and the limit is 30. Source: study-modes-format-2026-12-23.md (word limits), counted with a script
- `check[2].a` (unsupported): The 10-Q also gives the sellers a share of earnings above the targets; the old answer is 40 words against 30. Source: https://www.sec.gov/Archives/edgar/data/0000876883/000087688326000033/stgw-20260930.htm
- `blocks[9].table.rows[0][1]` (unsupported): The table should match the corrected key point: the sellers also get a share of earnings above the targets. Source: https://www.sec.gov/Archives/edgar/data/0000876883/000087688326000033/stgw-20260930.htm

### mkt-freestar-1

- `o[1]` (cue): The right option is 53% longer than the longest wrong one. Source: Option lengths counted with a script

### mkt-freestar-2

- `o[2]` (cue): The right option is twice as long as the longest wrong one. Source: Option lengths counted with a script

### mkt-freestar-3

- `o[3]` (cue): The right option is the longest one and shows the working. Source: Option lengths counted with a script

### mkt-freestar-4

- `o[0]` (cue): The right option is almost twice as long as the longest wrong one. Source: Option lengths counted with a script

### mkt-kin

- `blocks[2].ul[0]` (rule): The old answer is 41 words and the limit is 30. Source: study-modes-format-2026-12-23.md (word limits), counted with a script
- `blocks[2].ul[1]` (unsupported): The 47,718 policies are for nine months; in Q3 Slide took 10,050, and its filing credits new business, renewals of earlier takeouts and new states. Source: https://www.sec.gov/Archives/edgar/data/1886428/000119312526437802/slde-20260930.htm
- `blocks[2].ul[2]` (rule): The old answer is 47 words and the limit is 30. Source: study-modes-format-2026-12-23.md (word limits), counted with a script
- `blocks[3].trap` (rule): The old trap is 44 words and the limit is 40. Source: study-modes-format-2026-12-23.md (word limits), counted with a script
- `blocks[4].trap` (unsupported): Kin's figure is adjusted: claims net of catastrophe reinsurance recoveries, divided by earned premium plus policyholders' surplus contributions, so it is not plain claims over premium. Source: https://www.kin.com/news/kin-q3-2026-record-policy-sales/
- `check[0].a` (rule): The old answer is 51 words and the limit is 30. Source: study-modes-format-2026-12-23.md (word limits), counted with a script
- `check[1].a` (unsupported): Kin's release on the South Florida cut credits legal reforms and lower litigation and never mentions reinsurance, so the cut is not an example of cheaper reinsurance; the old answer is 46 words against 30. Source: https://www.kin.com/news/kin-lowers-south-florida-home-insurance-rates/
- `check[2].a` (rule): The old answer is 35 words and the limit is 30. Source: study-modes-format-2026-12-23.md (word limits), counted with a script

### mkt-kin-1

- `o[1]` (cue): The right option is 64% longer than the longest wrong one. Source: Option lengths counted with a script

### mkt-kin-2

- `o[1]` (cue): The right option is 46% longer than the longest wrong one and shows the working. Source: Option lengths counted with a script

### mkt-kin-3

- `o[1]` (cue): The right option is 51% longer than the longest wrong one. Source: Option lengths counted with a script
- `e` (unsupported): The rate cut release credits reforms and lower litigation and does not mention reinsurance. Source: https://www.kin.com/news/kin-lowers-south-florida-home-insurance-rates/

### mkt-micron

- `blocks[1].ul[4]` (wrong): Micron said on 2026-12-17 that the $25 billion Marcy investment is in addition to the $250 billion, not part of it. Source: https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf
- `blocks[2].ul[0]` (unsupported): Micron says its AI payback came mainly from manufacturing yield and output, so nothing supports a fast payback for finance or sales tools; the old answer is also 41 words against 30. Source: https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf
- `blocks[2].ul[3]` (outdated): The old answer leaves out NAND: TrendForce forecast on 2026-11-19 that NAND contract prices fall 0% to 5% in the first quarter of 2027, and its DRAM base case is a fall from the first quarter of 2028, not only a risk. Source: https://www.trendforce.com/presscenter/news/20261119-13314.html, https://trendforce.com/presscenter/news/20261127-13327.html
- `blocks[9].table.rows[2][1]` (outdated): The table skips the latest reported quarter: revenue was $63.613 billion in the quarter to 2026-12-03. Source: https://www.sec.gov/Archives/edgar/data/0000723125/000072312526000044/mu-20261203.htm
- `blocks[10].p` (unsupported): The remarks credit the payback primarily to yield and output in manufacturing, not to the business tools this job builds. Source: https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf
- `blocks[10].p` (unsupported): The deal is for memory built into Apple's own 5G modems; the old words read as the iPhone's main memory and leave out the size. Source: https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf
- `check[0].a` (rule): The old answer is 33 words and the limit is 30. Source: study-modes-format-2026-12-23.md (word limits), counted with a script
- `check[1].a` (rule): The old answer is 35 words and the limit is 30. Source: study-modes-format-2026-12-23.md (word limits), counted with a script
- `check[2].a` (outdated): NAND contract prices are forecast to fall from the first quarter of 2027, a year before DRAM; the old answer is also 39 words against 30. Source: https://www.trendforce.com/presscenter/news/20261119-13314.html, https://trendforce.com/presscenter/news/20261127-13327.html
- `blocks[10].p` (unsupported): By Little's Law, shorter cycle time at the same throughput means less work in process, not more output. Source: https://www.inficon.com/en/news/why-and-how-fabs-should-focus-on-ct-improvement, https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf
- `blocks[2].ul[1]` (wrong): The old answer leaves Samsung out of NAND, where it is first with 27.9%, and lists Solidigm apart from its owner SK hynix. Source: https://www.trendforce.com/presscenter/news/20261202-13336.html

### mkt-micron-1

- `q` (arithmetic): $133.19 billion / $37.38 billion is 3.56, which is 3.6 times as high, or 2.6 times higher. Source: https://www.sec.gov/Archives/edgar/data/723125/000072312526000023/mu-20260903.htm
- `o[1]` (cue): The right option is 70% longer than the longest wrong one. Source: Option lengths counted with a script

### mkt-micron-2

- `o[1]` (cue): The right option is more than twice as long as the longest wrong one. Source: Option lengths counted with a script

### mkt-micron-3

- `o[1]` (cue): The right option is twice as long as the longest wrong one. Source: Option lengths counted with a script
- `w[3]` (arithmetic): 37.8% + 28.7% + 20.6% is 87.1%, which is not almost all. Source: https://www.trendforce.com/presscenter/news/20261201-13333.html

### mkt-micron-4

- `o[1]` (cue): The right option is almost twice as long as the longest wrong one. Source: Option lengths counted with a script

### mkt-yipitdata

- `blocks[0].p` (wrong): YipitData's press page says its credit and debit transaction data is licensed from outside partners, so the card panel is not its own; that FAQ also shows an older customer count, so confirm the wording before an interview. Source: https://www.yipitdata.com/press
- `blocks[1].ul[3]` (wrong): The home page claims 100% owned B2C and B2B panels, but the press page lists credit and debit transaction data as licensed. Source: https://www.yipitdata.com/press, https://www.yipitdata.com/
- `blocks[2].ul[0]` (wrong): Telling YipitData that it owns all its panels is wrong for card data, and the old answer is 32 words against a limit of 30. Source: https://www.yipitdata.com/press
- `blocks[6].trap` (wrong): On the 4-5-4 calendar the first quarter runs from about February to the start of May, so Easter always falls in it (computed for 2000 to 2059); the shift is between months. Source: https://nrf.com/resources/4-5-4-calendar
- `check[1].a` (unsupported): YipitData says it de-identifies or aggregates, not both, and its contract allows pseudonymized personal data in some products; the old answer is also 54 words against 30. Source: https://www.yipitdata.com/agreements/investor-msa-v062026, https://www.yipitdata.com/press
- `check[2].a` (rule): The old answer is 33 words and the limit is 30. Source: study-modes-format-2026-12-23.md (word limits), counted with a script

### mkt-yipitdata-1

- `w[1]` (unsupported): YipitData's own wording is "de-identify or aggregate", and it sells granular feeds, so not every product is aggregated. Source: https://www.yipitdata.com/press
- `o[2]` (cue): The right option is the longest one. Source: Option lengths counted with a script

### mkt-yipitdata-2

- `o[1]` (cue): The right option is 63% longer than the longest wrong one; the 2022 finding is already in the explanation. Source: Option lengths counted with a script

### mkt-yipitdata-3

- `o[1]` (cue): The right option is 29% longer than the longest wrong one. Source: Option lengths counted with a script

### driver-as-a-service

- `vs` (wrong): Aurora follows the two models one after the other, not both now. Source: https://www.truckinginfo.com/articles/how-autonomous-trucking-advanced-in-2026, https://ir.aurora.tech/news-events/press-releases/detail/152/aurora-outlines-2030-vision-to-scale-to-30000-driverless-trucks-at-analyst-and-investor-day

### mkt-databento

- `blocks[0].p` (unsupported): The live data guide says fees pass through without an upcharge but adds a 2.9% Stripe processing fee, which is a billing question that L1 support would get. Source: https://databento.com/docs/portal/live-data.md
- `check[1].a` (unsupported): It leaves out the 2.9% processing fee on license fees, and it has 35 words against a limit of 30. Source: https://databento.com/docs/portal/live-data.md
- `check[2].a` (rule): The answer has 31 words against a limit of 30. Source: study-modes-format-2026-12-23.md (session notes folder): lengths counted with a script
- `blocks[7].p` (wrong): The fee table says that personal CME use is included with the Standard plan, so not every live user pays the exchange. Source: https://databento.com/docs/portal/live-data.md
- `blocks[9].ul[4]` (outdated): The SEC's June 26, 2026 fee order says the approved fees are not the fees for competing consolidators, which commenters say must come first. Source: https://public-inspection.federalregister.gov/2026-13215.pdf

### mkt-databento-1

- `o[1]` (cue): The right option is 54 percent longer than the next longest one, which gives the answer away. Source: option lengths counted with a script

### mkt-databento-2

- `e` (unsupported): The same guide adds a 2.9% processing fee to license fees. Source: https://databento.com/docs/portal/live-data.md

### mkt-databento-3

- `o[1]` (cue): The right option is 159 percent longer than the next longest one, which gives the answer away. Source: option lengths counted with a script

### mkt-databento-4

- `o[0]` (cue): The right option is 143 percent longer than the next longest one, which gives the answer away. Source: option lengths counted with a script

### mkt-meridianlink

- `check[2].a` (wrong): The question asks for MeridianLink's customers, but the answer counts every insured bank and credit union in the country. Source: https://s28.q4cdn.com/477693378/files/doc_financials/2024/q4/8852f435-b7e2-47f6-bdda-f6a98ea6c473.pdf, https://www.meridianlink.com/wp-content/uploads/2026/08/MeridianLink-to-Acquire-Credit-Mountain-FINAL-08012026.pdf
- `blocks[0].p` (outdated): The company gave a newer count on August 3, 2026, and the 2,000 in the 10-K also includes mortgage lenders and credit reporting agencies. Source: https://www.meridianlink.com/wp-content/uploads/2026/08/MeridianLink-to-Acquire-Credit-Mountain-FINAL-08012026.pdf
- `blocks[1].ul[3]` (wrong): May 12, 2026 was a preview: the release plans general availability for mortgages in the fourth quarter of 2026 and for consumer loans in early 2027. Source: https://www.meridianlink.com/press-release/meet-millie-meridianlink-intelligence-agents-embed-ai-within-meridianlink-one-platform/
- `sources[8].why` (wrong): The release starts with mortgages only and puts the consumer version in early 2027. Source: https://www.meridianlink.com/press-release/meet-millie-meridianlink-intelligence-agents-embed-ai-within-meridianlink-one-platform/
- `blocks[6].p` (unsupported): The 10-K says the first term is typically three years but can run from one to seven. Source: https://s28.q4cdn.com/477693378/files/doc_financials/2024/q4/8852f435-b7e2-47f6-bdda-f6a98ea6c473.pdf
- `blocks[2].ul[0]` (rule): The answer has 44 words against a limit of 30. Source: study-modes-format-2026-12-23.md (session notes folder): lengths counted with a script
- `blocks[2].ul[1]` (rule): The answer has 39 words against a limit of 30. Source: study-modes-format-2026-12-23.md (session notes folder): lengths counted with a script
- `blocks[2].ul[2]` (rule): The answer has 45 words against a limit of 30. Source: study-modes-format-2026-12-23.md (session notes folder): lengths counted with a script
- `blocks[2].ul[3]` (rule): The answer has 32 words against a limit of 30. Source: study-modes-format-2026-12-23.md (session notes folder): lengths counted with a script
- `check[0].a` (rule): The answer has 42 words against a limit of 30. Source: study-modes-format-2026-12-23.md (session notes folder): lengths counted with a script
- `check[1].a` (rule): The answer has 38 words against a limit of 30. Source: study-modes-format-2026-12-23.md (session notes folder): lengths counted with a script

### mkt-meridianlink-1

- `o[0]` (cue): The right option is 74 percent longer than the next longest one, which gives the answer away. Source: option lengths counted with a script

### mkt-meridianlink-2

- `o[1]` (cue): The right option is 90 percent longer than the next longest one, which gives the answer away. Source: option lengths counted with a script

### mkt-meridianlink-3

- `o[1]` (cue): The right option is the longest one, which the format does not allow. Source: option lengths counted with a script

### mkt-meridianlink-4

- `o[0]` (cue): The right option is 102 percent longer than the next longest one, which gives the answer away. Source: option lengths counted with a script

### mkt-torc

- `blocks[1].ul[1]` (wrong): The bullet implies empty driver's seats since May 2025, but PACCAR had Aurora put an observer in the seat within weeks, and trucks without one launched on July 22, 2026. Source: https://www.truckinginfo.com/news/why-aurora-put-drivers-back-behind-the-wheel-of-its-autonomous-trucks, https://www.freightwaves.com/news/aurora-autonomous-truck-production
- `blocks[1].ul[1]` (unsupported): The list of who runs driverless now leaves out Gatik, which delivers without a driver or observer in Texas, Arkansas and Arizona. Source: https://www.freightwaves.com/news/gatik-fully-driverless-trucks
- `blocks[1].ul[3]` (outdated): The law took effect on September 1, 2025, but the authorization became mandatory only on May 28, 2026, and Torc is on the state's December 14, 2026 list. Source: https://www.txdmv.gov/AVprogram, https://www.txdmv.gov/sites/default/files/body-files/AV_Program_Report_12142026.pdf
- `blocks[1].ul[4]` (outdated): The 2023 plan for Torc to own the first trucks was replaced by its CEO's statement in May 2025 that fleets lease or buy them. Source: https://www.fleetowner.com/technology/article/55290644/torc-robotics-daimler-trucks-launch-first-autonomous-trucking-hub
- `blocks[2].ul[1]` (wrong): Aurora ran with an observer in the driver's seat for most of the time between May 2025 and July 2026. Source: https://www.truckinginfo.com/news/why-aurora-put-drivers-back-behind-the-wheel-of-its-autonomous-trucks, https://www.freightwaves.com/news/aurora-autonomous-truck-production
- `check[1].a` (wrong): It repeats that Aurora has been driverless since May 2025, without the observer, and it has 49 words against a limit of 30. Source: https://www.truckinginfo.com/news/why-aurora-put-drivers-back-behind-the-wheel-of-its-autonomous-trucks, https://www.freightwaves.com/news/aurora-autonomous-truck-production
- `blocks[1].ul[0]` (unsupported): The release gives an annualized rate for trucks serving McLane, Werner and other customers, not miles already driven in a year. Source: https://ir.aurora.tech/news-events/press-releases/detail/152/aurora-outlines-2030-vision-to-scale-to-30000-driverless-trucks-at-analyst-and-investor-day
- `blocks[0].p` (rule): It has 81 words against a limit of 75, and it reads as if trucks already run with an empty cab. Source: https://www.truckinginfo.com/articles/how-autonomous-trucking-advanced-in-2026
- `blocks[2].ul[0]` (rule): The answer has 42 words against a limit of 30. Source: study-modes-format-2026-12-23.md (session notes folder): lengths counted with a script
- `blocks[2].ul[3]` (rule): The answer has 33 words against a limit of 30. Source: study-modes-format-2026-12-23.md (session notes folder): lengths counted with a script
- `check[0].a` (rule): The answer has 39 words against a limit of 30. Source: study-modes-format-2026-12-23.md (session notes folder): lengths counted with a script
- `check[2].a` (rule): The answer has 39 words against a limit of 30. Source: study-modes-format-2026-12-23.md (session notes folder): lengths counted with a script
- `blocks[1].ul[4]` (wrong): Aurora still owns or leases and operates the trucks; its first customer-owned trucks are planned from 2027. Source: https://www.truckinginfo.com/articles/how-autonomous-trucking-advanced-in-2026, https://ir.aurora.tech/news-events/press-releases/detail/152/aurora-outlines-2030-vision-to-scale-to-30000-driverless-trucks-at-analyst-and-investor-day
- `sources[2].why` (unsupported): The release gives an annualized rate for some customers' trucks and puts the first customer-owned deliveries in 2027. Source: https://ir.aurora.tech/news-events/press-releases/detail/152/aurora-outlines-2030-vision-to-scale-to-30000-driverless-trucks-at-analyst-and-investor-day

### mkt-torc-1

- `o[1]` (cue): The right option is 121 percent longer than the next longest one, which gives the answer away. Source: option lengths counted with a script

### mkt-torc-2

- `o[1]` (cue): The right option is 75 percent longer than the next longest one, which gives the answer away. Source: option lengths counted with a script
- `e` (unsupported): It is the same overstatement that the checker fixed in the key points. Source: https://ir.aurora.tech/news-events/press-releases/detail/152/aurora-outlines-2030-vision-to-scale-to-30000-driverless-trucks-at-analyst-and-investor-day

### mkt-torc-3

- `w[0]` (wrong): Gatik also hauls freight with no driver or observer, and Aurora carried an observer from May 2025 until new trucks launched in July 2026. Source: https://www.truckinginfo.com/articles/how-autonomous-trucking-advanced-in-2026, https://www.freightwaves.com/news/gatik-fully-driverless-trucks
- `o[1]` (cue): The right option is 106 percent longer than the next longest one, which gives the answer away. Source: option lengths counted with a script

### mkt-torc-4

- `o[1]` (cue): The right option is 53 percent longer than the next longest one, which gives the answer away. Source: option lengths counted with a script
- `e` (wrong): Aurora's current service uses trucks that it runs itself. Source: https://www.truckinginfo.com/articles/how-autonomous-trucking-advanced-in-2026, https://ir.aurora.tech/news-events/press-releases/detail/152/aurora-outlines-2030-vision-to-scale-to-30000-driverless-trucks-at-analyst-and-investor-day

### stipulation

- `ex` (unsupported): The feature was announced for the mortgage product, with the consumer version to follow in early 2027. Source: https://www.meridianlink.com/press-release/meet-millie-meridianlink-intelligence-agents-embed-ai-within-meridianlink-one-platform/

### euicc

- `ex` (unsupported): Same Conductor status as in the section. Source: https://www.hologram.io/products/conductor/

### mkt-hologram

- `blocks[1].ul[4]` (unsupported): The product page ties the guarantee to SIMs with Outage Protection on contracted accounts, and Hologram's 2026-12-21 post calls it a paid feature, so it does not cover every SIM. Source: https://www.hologram.io/products/outage-protection/
- `blocks[2].ul[0]` (rule): The answer has 35 words against a limit of 30, and it reads as if every SIM has the guarantee. Source: https://www.hologram.io/products/outage-protection/
- `blocks[1].ul[2]` (outdated): KORE announced on 2026-07-21 that Searchlight and Abry had completed their purchase and that its stock leaves the NYSE; the Twilio deal closed on 2023-06-01. Source: https://searchlightcap.com/news/kore-begins-new-chapter-as-private-company-backed-by-searchlight-capital-partners-and-abry-partners/
- `sources[9].url` (unsupported): The cited address now forwards to KORE's general SIM page, which never mentions Twilio; Twilio's own post states the sale and its closing date. Source: https://www.twilio.com/en-us/blog/company/news/kore-twilio-iot
- `sources[9].title` (unsupported): The title must match the replacement source. Source: https://www.twilio.com/en-us/blog/company/news/kore-twilio-iot
- `sources[9].why` (unsupported): The reason must match the replacement source. Source: https://www.twilio.com/en-us/blog/company/news/kore-twilio-iot
- `blocks[1].ul[3]` (unsupported): The product page says Conductor is available with Hyper SIMs and offers early access; only the undated docs page, which still promises features for 'this summer', says alpha. Source: https://www.hologram.io/products/conductor/
- `blocks[2].ul[2]` (rule): The answer has 33 words against a limit of 30. Source: study-modes-format-2026-12-23.md (word limits); counted with a script
- `blocks[2].ul[3]` (rule): The answer has 33 words against a limit of 30, and the count of fleets had no source; GSMA's December 2026 annex lists device certification as ongoing. Source: https://www.gsma.com/solutions-and-impact/technologies/esim/wp-content/uploads/2026/12/Annex-C-eSIM-Certification-Applicability-v2.7.1.pdf
- `check[0].a` (rule): The answer has 35 words against a limit of 30. Source: study-modes-format-2026-12-23.md (word limits); counted with a script
- `check[1].a` (rule): The answer has 32 words against a limit of 30. Source: study-modes-format-2026-12-23.md (word limits); counted with a script
- `check[2].a` (rule): The answer has 40 words against a limit of 30. Source: study-modes-format-2026-12-23.md (word limits); counted with a script
- `blocks[1].ul[1]` (wrong): Verizon says its CDMA network, which carried its 3G, was decommissioned as of January 3, 2023. Source: https://www.verizon.com/support/knowledge-base-218813/
- `blocks[5].trap` (wrong): Same date as in the key points. Source: https://www.verizon.com/support/knowledge-base-218813/
- `sources[3].title` (unsupported): The new Conductor wording rests on the product page, not on the docs page that says alpha. Source: https://www.hologram.io/products/conductor/
- `sources[3].url` (unsupported): The address must match the new wording. Source: https://www.hologram.io/products/conductor/
- `sources[3].why` (unsupported): The reason must match the new page. Source: https://www.hologram.io/products/conductor/

### mkt-hologram-1

- `e` (unsupported): Same Conductor status as in the section. Source: https://www.hologram.io/products/conductor/
- `o[1]` (cue): The right option has 136 characters and the longest wrong one has 55, so its length gives the answer away. Source: option lengths counted with a script

### mkt-hologram-2

- `o[1]` (cue): The right option has 123 characters and the longest wrong one has 45, so its length gives the answer away. Source: option lengths counted with a script
- `w[3]` (wrong): Same date as in the section. Source: https://www.verizon.com/support/knowledge-base-218813/

### mkt-hologram-3

- `o[1]` (cue): The right option has 95 characters and the longest wrong one has 49, so its length gives the answer away. Source: option lengths counted with a script

### mkt-hologram-4

- `o[1]` (cue): The right option has 138 characters and the longest wrong one has 42, so its length gives the answer away. Source: option lengths counted with a script
- `o[3]` (cue): A longer wrong option keeps the right one from being the longest; it stays wrong for the reason already given. Source: option lengths counted with a script

### mkt-onebrief

- `blocks[5].trap` (outdated): After the 2026-12-09 report the bill failed 205 to 216 in the House and fell short in the Senate, 56 to 42 with 60 needed; the trap also has 45 words against a limit of 40. Source: https://fortune.com/2026/12/20/pete-hegseth-pentagon-budget-congress-ndaa-defense-authorization-act-military-pay-raises-trump-battleship/
- `blocks[2].ul[0]` (unsupported): The 2025-03-06 memo made two buying methods the default for the software pathway; it did not make commercial software itself the default. Source: https://arpa-h.gov/sites/default/files/2025-03/DoD%20-%20Acqusition%20Preference%20for%20OTs%20and%20CSOs%20-%203-6-2025.pdf
- `blocks[2].ul[1]` (rule): The answer has 31 words against a limit of 30. Source: study-modes-format-2026-12-23.md (word limits); counted with a script
- `blocks[2].ul[2]` (rule): The answer has 34 words against a limit of 30. Source: study-modes-format-2026-12-23.md (word limits); counted with a script
- `check[0].a` (rule): The answer has 38 words against a limit of 30. Source: study-modes-format-2026-12-23.md (word limits); counted with a script
- `check[2].a` (rule): The answer has 37 words against a limit of 30. Source: study-modes-format-2026-12-23.md (word limits); counted with a script
- `blocks[0].p` (wrong): The Army's release counts nine companies, not nine apps. Source: https://www.army.mil/article/295991/new_contract_awards_support_army_next_generation_command_and_control_software_delivery_to_i_corps
- `blocks[10].table.rows[0][1]` (wrong): Onebrief says the round had a primary and a secondary offering; a secondary offering sells existing shares, so it is not money raised from existing holders, and not all $200 million went to the company. Source: https://www.onebrief.com/content-hub/onebrief-series-d-acquires-battle-road
- `blocks[1].ul[0]` (unsupported): The memo limits the default to capabilities bought under the Software Acquisition Pathway; it is not a rule for every software purchase, and Onebrief's own licenses are often plain purchase orders. Source: https://arpa-h.gov/sites/default/files/2025-03/DoD%20-%20Acqusition%20Preference%20for%20OTs%20and%20CSOs%20-%203-6-2025.pdf

### mkt-onebrief-1

- `o[1]` (cue): The right option has 67 characters and the longest wrong one has 57, so its length gives the answer away. Source: recounted with a script on markets-3.json

### mkt-onebrief-2

- `e` (arithmetic): One license ended 2025-12-15 and the next began 2025-12-23, so seven days, December 16 to 22, had no license. Source: https://api.usaspending.gov/api/v2/search/spending_by_award/
- `o[1]` (cue): The right option has 105 characters and the longest wrong one has 73, so its length gives the answer away. Source: option lengths counted with a script

### mkt-onebrief-3

- `o[1]` (cue): The right option has 138 characters and the longest wrong one has 73, so its length gives the answer away. Source: option lengths counted with a script

### mkt-recidiviz

- `blocks[3].trap` (rule): The trap has 47 words against a limit of 40; the numbers are right. Source: https://bjs.ojp.gov/document/p23st.pdf
- `blocks[2].ul[0]` (rule): The answer has 31 words against a limit of 30. Source: study-modes-format-2026-12-23.md (word limits); counted with a script
- `blocks[2].ul[2]` (rule): The answer has 31 words against a limit of 30. Source: study-modes-format-2026-12-23.md (word limits); counted with a script

### mkt-recidiviz-1

- `o[1]` (cue): The right option has 134 characters and the longest wrong one has 55, so its length gives the answer away. Source: option lengths counted with a script

### mkt-recidiviz-2

- `o[1]` (cue): The right option has 83 characters and the longest wrong one has 48, so its length gives the answer away. Source: option lengths counted with a script

### mkt-recidiviz-3

- `o[1]` (cue): The right option has 108 characters and the longest wrong one has 45, so its length gives the answer away. Source: option lengths counted with a script

### mkt-woolpert

- `blocks[1].ul[3]` (wrong): Woolpert's own releases describe Dawood as an infrastructure engineering and geospatial firm, and they add UMC Architects, bought on 2026-04-21, which the list leaves out. Source: https://woolpert.com/news/woolpert-expands-u-k-architecture-capabilities-with-acquisition-of-umc-architects/
- `blocks[10].p` (outdated): Bluesky, Dawood, UMC Architects and B-Global Tech make four, all announced by Woolpert. Source: https://woolpert.com/news/woolpert-expands-u-k-architecture-capabilities-with-acquisition-of-umc-architects/
- `sources[4].title` (outdated): The title must match the text that defense buyers now use. Source: https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-36
- `sources[4].url` (outdated): The address must match the text that defense buyers now use. Source: https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-36
- `blocks[7].p` (unsupported): Both the codified and the overhauled FAR send mapping that is not tied to real property work to the ordinary buying rules in parts 13, 14 and 15. Source: https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-36
- `blocks[9].ul[3]` (outdated): The survey's FAQ gives the date on which submissions to the current system close, which is more useful than a missing release date. Source: https://geodesy.noaa.gov/datums/newdatums/FAQNewDatums.shtml
- `blocks[2].ul[0]` (rule): The answer has 38 words against a limit of 30. Source: study-modes-format-2026-12-23.md (word limits); counted with a script
- `blocks[2].ul[2]` (rule): The answer has 34 words against a limit of 30. Source: study-modes-format-2026-12-23.md (word limits); counted with a script
- `check[0].a` (rule): The answer has 38 words against a limit of 30. Source: study-modes-format-2026-12-23.md (word limits); counted with a script

### mkt-woolpert-1

- `e` (outdated): A defense class deviation tells contracting officers, the Army's included, to use the overhauled Part 36 in place of the codified text from 2026-02-01, and the surveying rule moved to 36.102-2(d). Source: https://www.acquisition.gov/sites/default/files/page_file_uploads/DoD_RFO_Deviation_Part-36.pdf
- `o[1]` (cue): The right option has 127 characters and the longest wrong one has 53, so its length gives the answer away. Source: option lengths counted with a script

### mkt-woolpert-2

- `o[1]` (cue): The right option has 137 characters and the longest wrong one has 50, so its length gives the answer away. Source: option lengths counted with a script

### mkt-woolpert-3

- `o[0]` (cue): The right option has 57 characters and the longest wrong one has 48, so its length gives the answer away. Source: recounted with a script on markets-3.json

### net-multiplier

- `ex` (unsupported): Deltek's Clarity study benchmarks the net labor multiplier across design firms and reported a record high for 2024, so a common yardstick exists. Source: https://www.deltek.com/resources/articles/clarity-webinar-reveal/

### qualifications-based-selection

- `ex` (outdated): Defense buyers no longer use subpart 36.6 as codified; the overhauled text puts evaluation boards in 36.202-1. Source: https://www.acquisition.gov/sites/default/files/page_file_uploads/DoD_RFO_Deviation_Part-36.pdf

### mkt-evolv

- `blocks[2].ul[0]` (unsupported): The 10-Q credits ARR growth to about 230 new customers in 12 months, bigger deployments at existing customers and demand for the subscription models, not to renewals first. Source: https://www.sec.gov/Archives/edgar/data/1805385/000180538526000058/evlv-20260930.htm
- `blocks[10].p` (unsupported): The 10-Q credits ARR growth to about 230 new customers in 12 months, bigger deployments at existing customers and demand for the subscription models, not to renewals first. Source: https://www.sec.gov/Archives/edgar/data/1805385/000180538526000058/evlv-20260930.htm
- `blocks[8].ul[2]` (wrong): Section V of the order: create the records for 10 years after entry and retain each one for 5 years. Source: https://www.ftc.gov/system/files/ftc_gov/pdf/19ORDERenteredgranting2MOTIONforSettlementTOAPPROVEPROPOSEDSTIPULATEDORDER.pdf
- `blocks[7].ul[1]` (outdated): Express 11.0 (2026-12-17) gives Gen2 customers a 1 to 100 sensitivity slider, so the letter scale is no longer the whole picture. Source: https://ir.evolvtechnology.com/news/press-releases/detail/302/evolv-announces-express-11-0-advancing-firearm-detection-while-reducing-alerts
- `sources[7].title` (wrong): The footer of the brief reads Copyright 2026. Source: https://learn.evolvtechnology.com/hubfs/Active%20DoCenter%20Content/Continuously%20Synching%20Content/LIVE%20Seismic%20Content%20-%20DO%20NOT%20EDIT/Public%20(Website)%20Content%20ONLY/Product%20Brochures/Solution%20Briefs/Unified%20Screening_with_Evolv%20Express_Evolv%20eXpedite_Solution_Brief.pdf
- `check[0].a` (rule): The answer has 42 words; the limit is 30. Source: https://www.ftc.gov/system/files/ftc_gov/pdf/19ORDERenteredgranting2MOTIONforSettlementTOAPPROVEPROPOSEDSTIPULATEDORDER.pdf
- `check[1].a` (rule): The answer has 36 words; the limit is 30. Source: https://learn.evolvtechnology.com/hubfs/Active%20DoCenter%20Content/Continuously%20Synching%20Content/LIVE%20Seismic%20Content%20-%20DO%20NOT%20EDIT/Public%20(Website)%20Content%20ONLY/Product%20Brochures/Solution%20Briefs/Unified%20Screening_with_Evolv%20Express_Evolv%20eXpedite_Solution_Brief.pdf
- `blocks[6].p` (wrong): The 10-K recognizes product revenue when control of the hardware passes to the customer, and only the subscription over time. Source: https://www.sec.gov/Archives/edgar/data/1805385/000180538526000012/evlv-20251231.htm
- `blocks[1].ul[2]` (unsupported): The 10-Q gives September 24 as the fairness hearing; it gives no date for the approval orders that followed. Source: https://www.sec.gov/Archives/edgar/data/1805385/000180538526000058/R19.htm

### mkt-evolv-1

- `o[1]` (cue): The right option is at least 30 percent longer than every other option, which gives it away. Source: https://learn.evolvtechnology.com/hubfs/Active%20DoCenter%20Content/Continuously%20Synching%20Content/LIVE%20Seismic%20Content%20-%20DO%20NOT%20EDIT/Public%20(Website)%20Content%20ONLY/Product%20Brochures/Solution%20Briefs/Unified%20Screening_with_Evolv%20Express_Evolv%20eXpedite_Solution_Brief.pdf

### mkt-evolv-2

- `o[2]` (cue): The right option is at least 30 percent longer than every other option, which gives it away. Source: https://www.ftc.gov/system/files/ftc_gov/pdf/19ORDERenteredgranting2MOTIONforSettlementTOAPPROVEPROPOSEDSTIPULATEDORDER.pdf

### mkt-evolv-3

- `e` (unsupported): In the Q3 release the CEO says the company strengthened its renewal and expansion motion; he does not say it caused the ARR growth. Source: https://www.sec.gov/Archives/edgar/data/1805385/000180538526000058/evlv-20260930.htm
- `o[1]` (cue): The right option is at least 30 percent longer than every other option, which gives it away. Source: https://www.sec.gov/Archives/edgar/data/1805385/000180538526000058/evlv-20260930.htm

### mkt-roo

- `blocks[1].ul[3]` (wrong): Only the subscription was new: the release is dated 2025-12-01, the article 2025-12-03, and a podcast of 2025-05-12 already describes the relief platform. Source: https://www.dvm360.com/view/subscription-service-launches-for-veterinary-relief-management-platform
- `blocks[1].ul[2]` (unsupported): The cited article does not say that gaps are by town, day and shift; a USDA report of September 2026 does show local shortage areas. Source: https://ers.usda.gov/media/29563/eib-311-report-summary.pdf
- `blocks[1].ul[0]` (unsupported): January 18, 2023 is the announcement; the newest SEC offering notice (Form D) is dated 2022-09-07. Source: https://prnewswire.com/news-releases/roo-closes-11m-series-a-to-transform-the-future-of-work-in-the-veterinary-industry-301723751.html
- `blocks[2].ul[2]` (rule): The answer has 34 words; the limit is 30. Source: https://job-boards.greenhouse.io/roo/jobs/5519107008
- `blocks[2].ul[3]` (rule): The answer has 34 words; the limit is 30. Source: https://www.roo.vet/conduct-guidelines/hospitals
- `check[0].a` (rule): The answer has 43 words; the limit is 30. Source: https://www.roo.vet/conduct-guidelines/hospitals
- `check[1].a` (rule): The answer has 34 words; the limit is 30. Source: https://ers.usda.gov/media/29563/eib-311-report-summary.pdf

### mkt-roo-2

- `o[1]` (cue): The right option is at least 30 percent longer than every other option, which gives it away. Source: https://www.roo.vet/veterinary-hospitals/faqs

### mkt-roo-3

- `e` (unsupported): Neither the forecast nor BLS supports this sentence; the USDA report supports local shortage areas. Source: https://ers.usda.gov/media/29563/eib-311-report-summary.pdf
- `o[2]` (cue): The right option is at least 30 percent longer than every other option, which gives it away. Source: https://www.bls.gov/emp/tables/occupational-projections-and-characteristics.htm
- `o[3]` (ambiguous): The Canadian page projects 3,900 job seekers against 3,800 job openings, so the old wrong option can be read as true, although the page's verdict is a strong risk of shortage. Source: https://occupations.esdc.gc.ca/sppc-cops/occupationsummarydetail.jsp?tid=137

### mkt-solen

- `blocks[1].ul[2]` (wrong): FTA set 2022 compliance dates for setting up the safety committees under the 2021 infrastructure law, so the 2024 rule did not create them. Source: https://www.govinfo.gov/content/pkg/FR-2024-04-11/html/2024-07514.htm
- `blocks[7].p` (unsupported): The rule ties the triennial review to the Section 5307 (urban) certification; it does not describe such a review for rural-only agencies. Source: https://www.govinfo.gov/content/pkg/FR-2024-04-11/html/2024-07514.htm
- `blocks[2].ul[2]` (rule): The answer has 32 words; the limit is 30. Source: https://trackittransit.com/
- `check[0].a` (rule): The answer has 40 words; the limit is 30. Source: https://www.ecfr.gov/api/versioner/v1/full/2026-12-01/title-49.xml?part=673
- `check[1].a` (rule): The answer has 35 words; the limit is 30. Source: https://www.masstransitmag.com/management/article/55424849/surface-transportation-funding-extended-to-march-2027
- `blocks[7].p` (wrong): Only full reporters to the National Transit Database file major event and monthly reports; reduced, rural and tribal reporters file one yearly summary (form S&S-60). Source: https://www.govinfo.gov/content/pkg/FR-2023-02-23/pdf/2023-03789.pdf
- `blocks[10].table.rows[3][1]` (wrong): Only full reporters to the National Transit Database file major event and monthly reports; reduced, rural and tribal reporters file one yearly summary (form S&S-60). Source: https://www.govinfo.gov/content/pkg/FR-2023-02-23/pdf/2023-03789.pdf

### mkt-solen-1

- `e` (unsupported): Section 655.4 exempts vehicle maintenance that a Section 5311 employer contracts out. Source: https://www.ecfr.gov/api/versioner/v1/full/2026-12-01/title-49.xml?part=655
- `o[2]` (cue): The right option is the longest one. Source: https://www.ecfr.gov/api/versioner/v1/full/2026-12-01/title-49.xml?part=655

### mkt-solen-2

- `o[1]` (cue): The right option is the longest one. Source: https://trackittransit.com/pricing

### mkt-solen-4

- `q` (wrong): FTA set 2022 compliance dates for setting up the safety committees under the 2021 infrastructure law, so the 2024 rule did not create them. Source: https://www.govinfo.gov/content/pkg/FR-2024-04-11/html/2024-07514.htm
- `e` (wrong): FTA set 2022 compliance dates for setting up the safety committees under the 2021 infrastructure law, so the 2024 rule did not create them. Source: https://www.govinfo.gov/content/pkg/FR-2024-04-11/html/2024-07514.htm
- `o[1]` (cue): The right option is at least 30 percent longer than every other option, which gives it away. Source: https://www.ecfr.gov/api/versioner/v1/full/2026-12-01/title-49.xml?part=673
- `o[3]` (cue): It fits the changed question and keeps the right option from being the longest. Source: https://www.govinfo.gov/content/pkg/FR-2024-04-11/html/2024-07514.htm

### ntd

- `ex` (wrong): Only full reporters to the National Transit Database file major event and monthly reports; reduced, rural and tribal reporters file one yearly summary (form S&S-60). Source: https://www.govinfo.gov/content/pkg/FR-2023-02-23/pdf/2023-03789.pdf

### ptasp

- `ex` (wrong): FTA set 2022 compliance dates for setting up the safety committees under the 2021 infrastructure law, so the 2024 rule did not create them. Source: https://www.govinfo.gov/content/pkg/FR-2024-04-11/html/2024-07514.htm

### data-center-eol

- `vs` (outdated): Atlassian's end-of-life page now exempts Bamboo Data Center too. Source: https://www.atlassian.com/licensing/data-center-end-of-life

### first-party-event

- `ex` (unsupported): The Gartner page returns HTTP 403, and the definition that Bizzabo quotes does not say first-party or hosted. Source: https://www.bizzabo.com/blog/2026-gartner-magic-quadrant-visionary

### forge-platform

- `vs` (outdated): Atlassian moved Connect end of support from December 2026 to January 31, 2027 (post of 2026-08-03), so it has not started yet. Source: https://www.atlassian.com/blog/developer/getting-ready-for-connect-end-of-support
- `ex` (wrong): The Forge-only rule covers new cloud apps; new Data Center apps were accepted until 2025-12-16, as the next row of the same table says. Source: https://www.atlassian.com/blog/developer/announcing-connect-end-of-support-timeline-and-next-steps

### jcma

- `vs` (wrong): The page lists dashboards, cross-project filters and webhooks under "What is migrated"; global permissions, system dashboards and passwords are under "What isn't migrated". Source: https://support.atlassian.com/migration/docs/what-gets-migrated-with-the-jira-cloud-migration-assistant/
- `ex` (outdated): The card presents Appfire's own tool as part of the offer, but Appfire retires that migration tool in January 2027. Source: https://marketplace.atlassian.com/apps/1224900/configuration-manager-cloud-migration-tool?tab=overview

### mkt-appfire

- `blocks[7].table.rows[3][0]` (outdated): Atlassian moved Connect end of support from December 2026 to January 31, 2027 (post of 2026-08-03), so it has not started yet. Source: https://www.atlassian.com/blog/developer/getting-ready-for-connect-end-of-support
- `blocks[7].table.rows[3][1]` (outdated): Atlassian moved Connect end of support from December 2026 to January 31, 2027 (post of 2026-08-03), so it has not started yet. Source: https://www.atlassian.com/blog/developer/getting-ready-for-connect-end-of-support
- `sources[3].title` (outdated): The 2025 post gives a date that the 2026 post replaced. Source: https://www.atlassian.com/blog/developer/getting-ready-for-connect-end-of-support
- `sources[3].url` (outdated): The 2025 post gives a date that the 2026 post replaced. Source: https://www.atlassian.com/blog/developer/getting-ready-for-connect-end-of-support
- `sources[3].why` (outdated): Atlassian moved Connect end of support from December 2026 to January 31, 2027 (post of 2026-08-03), so it has not started yet. Source: https://www.atlassian.com/blog/developer/getting-ready-for-connect-end-of-support
- `blocks[8].ul[0]` (wrong): The page lists dashboards, cross-project filters and webhooks under "What is migrated"; global permissions, system dashboards and passwords are under "What isn't migrated". Source: https://support.atlassian.com/migration/docs/what-gets-migrated-with-the-jira-cloud-migration-assistant/
- `check[2].a` (wrong): The page lists dashboards, cross-project filters and webhooks under "What is migrated"; global permissions, system dashboards and passwords are under "What isn't migrated". Source: https://support.atlassian.com/migration/docs/what-gets-migrated-with-the-jira-cloud-migration-assistant/
- `blocks[8].ul[2]` (outdated): Appfire's Marketplace listing gives the retirement date and recommends the Jira Cloud Migration Assistant for project moves; the Configuration Manager for Jira apps stay supported. Source: https://marketplace.atlassian.com/apps/1224900/configuration-manager-cloud-migration-tool?tab=overview
- `blocks[1].ul[0]` (wrong): The 10-K says this line also includes premier support, advisory services and training, so it is not the app cut alone. Source: https://www.sec.gov/Archives/edgar/data/1650372/000165037226000036/team-20260630.htm
- `blocks[7].table.rows[6][1]` (outdated): Atlassian's end-of-life page now exempts Bamboo Data Center too; existing customers of both get a hybrid license. Source: https://www.atlassian.com/licensing/data-center-end-of-life
- `blocks[1].ul[3]` (wrong): The Forge-only rule covers new cloud apps; new Data Center apps were accepted until 2025-12-16, as the next row of the same table says. Source: https://www.atlassian.com/blog/developer/announcing-connect-end-of-support-timeline-and-next-steps
- `blocks[7].table.rows[0][1]` (wrong): The Forge-only rule covers new cloud apps; new Data Center apps were accepted until 2025-12-16, as the next row of the same table says. Source: https://www.atlassian.com/blog/developer/announcing-connect-end-of-support-timeline-and-next-steps
- `blocks[2].ul[0]` (rule): The answer has 38 words; the limit is 30, and 2029-03-28 is about two years and three months away, not three years. Source: https://www.atlassian.com/licensing/data-center-end-of-life
- `blocks[2].ul[2]` (rule): The answer has 35 words; the limit is 30. Source: packet (computed)
- `check[1].a` (rule): The answer has 38 words; the limit is 30. Source: packet (computed)

### mkt-appfire-2

- `e` (outdated): Atlassian's end-of-life page now exempts Bamboo Data Center too. Source: https://www.atlassian.com/licensing/data-center-end-of-life
- `o[0]` (cue): The right option was 72% longer than the next longest option. Source: packet (computed)

### mkt-appfire-3

- `o[0]` (cue): The right option was 57% longer than the next longest option. Source: packet (computed)

### mkt-rainfocus

- `blocks[1].ul[3]` (unsupported): The 151% covers fiscal years 2022 to 2025. Source: https://www.rainfocus.com/company/news-press/rainfocus-ranked-number-381-fastest-growing-company-in-north-america-on-the-2026-deloitte-technology-fast-500/
- `blocks[10].table.rows[4][1]` (unsupported): The 151% covers fiscal years 2022 to 2025. Source: https://www.rainfocus.com/company/news-press/rainfocus-ranked-number-381-fastest-growing-company-in-north-america-on-the-2026-deloitte-technology-fast-500/
- `blocks[1].ul[1]` (unsupported): Cvent's release gives the count but no source opened ranks the vendors by size. Source: https://www.cvent.com/en/press-release/cvent-closes-acquisition-on24
- `blocks[1].ul[1]` (wrong): vFairs says it was also named a Leader in the same 2026 report, so the list of Leaders is incomplete. Source: https://www.vfairs.com/?p=46583
- `blocks[2].ul[1]` (wrong): The text puts vFairs below Bizzabo, but vFairs is a 2026 Leader and Bizzabo a Visionary. Source: https://www.vfairs.com/?p=46583
- `check[2].q` (unsupported): No source opened ranks the rivals by size. Source: https://www.cvent.com/en/press-release/cvent-closes-acquisition-on24
- `blocks[0].p` (rule): The short answer has 77 words; the limit is 75. Source: packet (computed)
- `blocks[2].ul[0]` (rule): The answer has 35 words; the limit is 30. Source: packet (computed)

### mkt-rainfocus-1

- `o[1]` (cue): The right option was 60% longer than the next longest option. Source: packet (computed)

### mkt-rainfocus-2

- `o[0]` (cue): The right option was 87% longer than the next longest option. Source: packet (computed)

### mkt-rainfocus-3

- `o[1]` (cue): The right option was 56% longer than the next longest option. Source: packet (computed)

### mkt-rainfocus-4

- `o[1]` (cue): The right option was 76% longer than the next longest option. Source: packet (computed)

### mkt-rfa

- `blocks[1].ul[2]` (outdated): Netrio's release says that it acquired Agio, which explains the redirect. Source: https://www.netrio.com/netrio-expands-national-footprint-cybersecurity-and-gen-ai-capabilities-with-the-acquisition-of-agio/
- `blocks[1].ul[2]` (outdated): Wind Point announced its purchase of ECI on the day RFA relaunched, and the text does not say so. Source: https://www.wppartners.com/wind-point-partners-to-acquire-eci/
- `blocks[0].p` (rule): The short answer has 76 words; the limit is 75. Source: packet (computed)
- `blocks[2].ul[0]` (rule): The answer has 32 words; the limit is 30. Source: packet (computed)
- `blocks[2].ul[2]` (rule): The answer has 33 words; the limit is 30. Source: packet (computed)

### mkt-rfa-1

- `o[0]` (cue): The right option was the longest one, by 2 characters. Source: packet (computed)

### mkt-rfa-2

- `o[0]` (cue): The right option was 33% longer than the next longest option. Source: packet (computed)

### mkt-rfa-3

- `o[0]` (cue): The right option was 51% longer than the next longest option. Source: packet (computed)

### mkt-rfa-4

- `o[0]` (cue): The right option was 46% longer than the next longest option. Source: packet (computed)

### mkt-sereact

- `blocks[1].ul[2]` (outdated): Sereact's own posts of 2026-11-30 and 2026-12-15 give $116 million, and Zalando is now an investor as well as a customer. Source: https://sereact.ai/posts/paxon-expands-its-fleet-to-10-ai-powered-robots-from-sereact
- `blocks[1].ul[3]` (outdated): Sereact's postings of 2026-11-04 and 2026-12-04 say more than $145 million. Source: https://api.ashbyhq.com/posting-api/job-board/sereact?includeCompensation=true
- `blocks[0].p` (rule): The short answer has 77 words; the limit is 75. Source: packet (computed)
- `check[0].a` (rule): The answer has 36 words; the limit is 30. Source: packet (computed)
- `blocks[1].ul[1]` (wrong): Amazon names three people who join, and Covariant said that Tianhao Zhang, also a co-founder, stays to lead it with a new CEO; the date is the announcement. Source: https://techcrunch.com/?p=2846727

### mkt-sereact-1

- `o[1]` (cue): The right option was twice as long as the next longest option. Source: packet (computed)

### mkt-sereact-2

- `o[1]` (cue): The right option was 71% longer than the next longest option. Source: packet (computed)

### mkt-sereact-3

- `o[1]` (cue): The right option was twice as long as the next longest option. Source: packet (computed)

### advertising-value-equivalent

- `ex` (outdated): Version 4.0 replaced version 3.0 in 2025 and reworded the principle. Source: https://amecorg.com/wp-content/uploads/2025/06/Barcelona-Principles-V4.0-%E2%80%93-FINAL30.6-compressed.pdf

### mkt-imanage

- `blocks[1].ul[1]` (wrong): The cited report says 2025 was the third best year for demand growth since the financial crisis, not the best. Source: https://www.thomsonreuters.com/en-us/posts/wp-content/uploads/sites/20/2026/01/2026-State-of-the-US-Legal-Market.pdf
- `blocks[1].ul[3]` (outdated): iManage announced the release date three months after the May preview; no page confirms that the release happened. Source: https://imanage.com/resources/resource-center/news/imanage-announces-general-availability-next-generation-platform/
- `blocks[9].table.rows[5][1]` (wrong): The 8.9% is direct expenses only; overhead expenses grew 8.1% in the same quarter. Source: https://www.thomsonreuters.com/en/institute/reports/lffi-q3-2026-expense-pressure
- `blocks[10].p` (unsupported): The posting names end users from the C suite to IT administrators, not partners. Source: https://job-boards.greenhouse.io/imanage/jobs/4563437009
- `blocks[0].p` (rule): The short answer has 76 words; the limit is 75. Source: counted from the packet
- `blocks[2].ul[0]` (rule): The follow-up answer has 34 words; the limit is 30. Source: counted from the packet
- `check[0].a` (rule): The check answer has 47 words; the limit is 30. Source: counted from the packet
- `check[1].a` (rule): The check answer has 33 words; the limit is 30. Source: counted from the packet
- `check[2].a` (rule): The check answer has 36 words; the limit is 30. Source: counted from the packet

### mkt-imanage-1

- `o[1]` (cue): The right option has 123 characters and the next longest has 87, so its length gives it away. Source: counted from the packet

### mkt-imanage-2

- `o[1]` (cue): The right option has 124 characters and the next longest has 76, so its length gives it away. Source: counted from the packet
- `e` (unsupported): The cited guide says the conditions must be satisfied and does not mention waiver; another source supports waiver. Source: https://www.corporatesolutions.euronext.com/glossary/closing-conditions

### mkt-imanage-3

- `o[1]` (cue): The right option has 99 characters and the next longest has 77, so its length gives it away. Source: https://imanage.com/products/security-policy-manager/

### mkt-launchmetrics

- `blocks[1].ul[0]` (wrong): Lectra publishes both: its 2025 annual report gives Launchmetrics' ARR, and its 2024 results release (https://ml-eu.globenewswire.com/Resource/Download/c427d0d3-cb47-462b-b1a5-d2d172dee563) gives its revenue from 2024-01-23. Source: https://www.lectra.com/sites/default/files/investors_files/LECTRA_Rapport-financier-annuel_2025_EN.pdf
- `blocks[3].trap` (outdated): Version 4.0 replaced version 3.0 in 2025, and its principle 5 now calls AVEs invalid measures that should not be used. Source: https://amecorg.com/wp-content/uploads/2025/06/Barcelona-Principles-V4.0-%E2%80%93-FINAL30.6-compressed.pdf
- `sources[6].title` (outdated): The current version is 4.0. Source: https://amecorg.com/amec-resources-centre-communication-measurement-evaluation-tools/barcelona-principles-4-0/
- `sources[6].url` (outdated): This is the page of the current version; the same address is also in question mkt-launchmetrics-2, field s, and needs the same change there. Source: https://amecorg.com/amec-resources-centre-communication-measurement-evaluation-tools/barcelona-principles-4-0/
- `sources[6].why` (outdated): Version 4.0 reworded principle 5. Source: https://amecorg.com/wp-content/uploads/2025/06/Barcelona-Principles-V4.0-%E2%80%93-FINAL30.6-compressed.pdf
- `blocks[2].ul[3]` (rule): The follow-up answer has 35 words; the limit is 30. Source: counted from the packet
- `check[0].a` (rule): The check answer has 37 words; the limit is 30. Source: counted from the packet

### mkt-launchmetrics-1

- `o[1]` (cue): The right option has 85 characters and the next longest has 54, so its length gives it away. Source: counted from the packet

### mkt-launchmetrics-2

- `e` (outdated): Version 4.0 replaced version 3.0 in 2025 and reworded the principle. Source: https://amecorg.com/wp-content/uploads/2025/06/Barcelona-Principles-V4.0-%E2%80%93-FINAL30.6-compressed.pdf
- `s` (outdated): The question should cite the current version; the same address is also in the section sources. Source: https://amecorg.com/amec-resources-centre-communication-measurement-evaluation-tools/barcelona-principles-4-0/
- `o[1]` (cue): The right option has 127 characters and the next longest has 30, so its length gives it away. Source: counted from the packet
- `o[2]` (cue): A longer wrong option keeps the right one from being the longest; it stays wrong for the reason in w[2]. Source: counted from the packet

### mkt-launchmetrics-3

- `o[1]` (cue): The right option has 45 characters and the next longest has 18, so its length gives it away. Source: counted from the packet

### mkt-lone-wolf

- `blocks[0].p` (rule): The short answer has 81 words; the limit is 75. Source: counted from the packet
- `check[0].a` (rule): The check answer has 49 words; the limit is 30. Source: counted from the packet
- `check[1].a` (rule): The check answer has 47 words; the limit is 30. Source: counted from the packet
- `check[2].a` (rule): The check answer has 47 words; the limit is 30. Source: counted from the packet

### mkt-lone-wolf-1

- `o[1]` (cue): The right option has 129 characters and the next longest has 77, so its length gives it away. Source: counted from the packet

### mkt-lone-wolf-2

- `o[1]` (cue): The right option has 127 characters and the next longest has 64, so its length gives it away. Source: counted from the packet

### mkt-lone-wolf-3

- `o[2]` (cue): The right option has 153 characters and the next longest has 80, so its length gives it away. Source: counted from the packet

### mkt-lone-wolf-4

- `o[2]` (cue): The right option has 110 characters and the next longest has 63, so its length gives it away. Source: counted from the packet

### mkt-penn-foster

- `blocks[0].p` (unsupported): The site gives both counts for Penn Foster, not for the group with CareerStep and Ashworth; the old answer also has 79 words, over the limit of 75. Source: https://www.pennfoster.edu/programs/veterinary/veterinary-technician-associate-degree/for-organizations
- `blocks[8].ul[2]` (arithmetic): 4 x 13 is 52 months and 4 x 9 is 36 months; the page's own FAQ says 2 years at the fastest, which its semester table contradicts. Source: https://www.pennfoster.edu/programs/veterinary/veterinary-technician-associate-degree
- `check[1].a` (rule): The check answer has 31 words; the limit is 30. Source: counted from the packet

### mkt-penn-foster-1

- `o[1]` (cue): The right option has 96 characters and the next longest has 63, so its length gives it away. Source: counted from the packet

### mkt-penn-foster-2

- `o[2]` (cue): The right option is the longest of the four, by 5 characters. Source: https://www.irs.gov/newsroom/updates-to-frequently-asked-questions-about-educational-assistance-programs

### mkt-penn-foster-3

- `o[1]` (cue): The right option has 149 characters and the next longest has 68, so its length gives it away. Source: counted from the packet

## What stays unconfirmed, and what the text does about it

- YipitData's sale: no sale was found by 2026-12-23. The text says so. The Reuters story was read in a copy, and is labeled a press report.
- How YipitData collects store receipts, and its buying steps: not published. The text no longer names an app, and says that the steps are not published.
- Freestar's and Kin's rivals: neither company names them. The text says that the lists are our reading.
- Kin's attachment rate: Kin gives no base. The table says that the definition is ours.
- Slide's 47,718 assumed policies: cut from the source line, because the text does not use it.
- Google's ad tech case: no final judgment was found by 2026-12-23. The words "once final" stay.
- Torc driver-out on public roads: no report was found by 2026-12-23. The text says so.
- Daimler's 2030 goal for self-driving trucks: only the 2023 statement was found. The table says "newest found".
- Competing consolidators: no start date was found. The text names the newest SEC order read (2026-06-26).
- Hologram Conductor: the product page offers early access, an older guide says alpha. The text says "open for early access on 2026-12-23".
- Air Combat Command's Onebrief order ended on 2026-12-22 in federal records, and no newer order was found. The text calls it a renewal of December 2025 and does not call it active.
- Woolpert's owners today: not found, so the text does not name them.
- Recidiviz's gifts in 2025: not published yet. The text now gives the 2024 share, 69% of revenue.
- The newest prison count: 2023 was the newest found. The text gives the year.
- The defense use of the new FAR Part 36: the memo says that it holds until it is replaced. The text gives only the start date.
- Transit ridership (8.1 billion, up 6.0%): the APTA page refused every read. The table and the source line say that it was read in a search result.
- Xtract One is smaller than Evolv: a copy of its release gives C$28.8 million of revenue for the year to 2026-07-31. Its filing was not opened.
- Gartner's placements: the report is not open to read. The text says that they come from the vendors' own releases.
- Blackstone's ownership of Cvent: confirmed for 2023, and no later sale was found.
- Sereact's rivals and its 99.9% uptime: the first come from a press report, the second is labeled a claim.
- iManage's platform release in October 2026: planned, and no page confirms it. The text says "set October 2026".
- Who buys iManage at a law firm: no source names them. The text says "typical".
- Lower association dues after November 2025: no source. Cut.
- How employers pay Penn Foster: not published. The text says so and gives the general practice.
- The veterinary nurse title: no state law was found, and the text says "was found".
- CVTEA program count (217): from a press report, and labeled so. The AVMA page refused the read.

## Code

The files hold no code. The short formulas in the questions (revenue share, net multiplier, rate on line) were worked out again by the checkers.

## Changes other files need

- `career-data/interview-prep/micron-ai-product-engineer.md (lines 21, 97, 105) and site/data/card/micron-ai-product-engineer.js`: say that the AI payback came mainly from manufacturing yield and output. Source: https://s25.q4cdn.com/621799436/files/doc_financials/2027/q1/Q1FY27-Prepared-Remarks.pdf
- `career-data/interview-prep/torc-robotics-application-integration-engineer-1.md (line 81)`: add the Texas authorization since 2026-05-28, with Torc listed at 32 vehicles. Source: https://www.txdmv.gov/sites/default/files/body-files/AV_Program_Report_12142026.pdf
- `career-data/interview-prep/hologram-solutions-engineer-i.md (lines 108, 110, 116) and site/data/card/hologram-solutions-engineer-i.js`: tie the 99.95% uptime to Outage Protection, and say that the product page offers Conductor for early access. Source: https://www.hologram.io/products/outage-protection/ and https://www.hologram.io/products/conductor/
- `career-data/interview-prep/evolv-customer-success-manager.md (line 85)`: 1,350+ customers (2026-09-30) and 10,000+ systems (2026-12-10). Source: https://ir.evolvtechnology.com/news/press-releases/detail/301/evolv-surpasses-10000-systems-deployed-globally-demonstrating-scale-of-ai-powered-weapons-detection
- `career-data/interview-prep/sereact-customer-success-manager-north-america.md (lines 23, 81) and site/data/card/sereact-customer-success-manager-north-america.js`: $116 million Series B with Zalando; 300+ systems and 2 billion picks. Source: https://sereact.ai/ and https://sereact.ai/posts/paxon-expands-its-fleet-to-10-ai-powered-robots-from-sereact
- `career-data/interview-prep/appfire-customer-success-manager.md (line 97)`: Bamboo Data Center is exempt from the end of life too. Source: https://www.atlassian.com/licensing/data-center-end-of-life
- `career-data/interview-prep/launchmetrics-customer-success-manager.md (line 95)`: add recurring revenue of EUR 45 million at the end of 2025. Source: https://www.lectra.com/sites/default/files/investors_files/LECTRA_Rapport-financier-annuel_2025_EN.pdf
- `career-data/interview-prep/imanage-customer-success-manager-closing-folders.md (line 79)`: about 4,000 customer organizations, not more than 4,500. Source: https://imanage.com/resources/resource-center/news/imanage-announces-general-availability-next-generation-platform/
- `site/data/interview/industry-fin.js (line 214)`: MeridianLink serves more than 1,800 community financial institutions (August 2026), not about 2,000 lenders. Source: https://www.meridianlink.com/wp-content/uploads/2026/08/MeridianLink-to-Acquire-Credit-Mountain-FINAL-08012026.pdf
- `site/data/guide/gaps-health-risk.js (line 1903)`: "the Medicare Secondary Payer program" for "the MSP program", because MSP opens the managed service provider card. Source: site/gloss.js
- `research_notes/Employer market primers/woolpert.md (lines 58, 78)`: UMC Architects is confirmed. Source: https://woolpert.com/news/woolpert-expands-u-k-architecture-capabilities-with-acquisition-of-umc-architects/
- `research_notes/Employer market primers/appfire.md (lines 41, 56)`: the migration assistant moves filters, dashboards and webhooks; Connect support ends on 2027-01-31. Source: https://support.atlassian.com/migration/docs/what-gets-migrated-with-the-jira-cloud-migration-assistant/ and https://www.atlassian.com/blog/developer/getting-ready-for-connect-end-of-support
- `research_notes/Employer market primers/launchmetrics.md (lines 32, 55, 56, 63)`: Lectra publishes Launchmetrics' revenue (EUR 41.2 million in 2024, from January 23) and recurring revenue (EUR 45 million at the end of 2025); the Barcelona Principles are at version 4.0. Source: https://www.lectra.com/sites/default/files/investors_files/LECTRA_Rapport-financier-annuel_2025_EN.pdf
- `research_notes/Employer market primers/imanage.md (line 70)`: 2025 was the third best year for demand growth since the financial crisis, not the best. Source: https://www.thomsonreuters.com/en-us/posts/wp-content/uploads/sites/20/2026/01/2026-State-of-the-US-Legal-Market.pdf

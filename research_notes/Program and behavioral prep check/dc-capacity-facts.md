# Data center power, cooling, capacity and colocation: fact check, 2026-12-23

Scope: `site/data/guide/dc-capacity.js` sections dcc-power, dcc-cooling and dcc-capacity; `site/data/guide/pm.js` sections pm-datacenter and pm-fab; quiz files `site/data/q/power.js`, `cooling.js`, `capacity.js`, `datacenter.js` and `fab.js`; term files `site/data/t/power.js`, `cooling.js`, `capacity.js` and `datacenter.js`; scenario items with ids starting `dcc-` or `pm-` in `site/data/scen/calc.js`, `judge.js`, `mc.js`, `rank.js` and `write.js`; the technical lines (Power, Cooling, Capacity and colocation) in `research/14-datacenter-capacity-procurement-hiring.md`.

How it was checked: each claim was compared with the primary sources in 1.2, read during this check. PDFs were converted to text and searched for the exact wording. Every number was recomputed: rack circuits, redundancy shares, kWh, PUE and DCiE, run-out and decision dates, UPS loss costs, the x-factor table (all nine values match Sakasegawa's queueing approximation), SEMI E10 uptime shares and yields.

## 1. Counts

A unit is one checkable item. In a guide section that is a summary line, table row, list item, paragraph, worked example or check question. Elsewhere it is one quiz item (keyed answer, explanation and distractor notes together), one term card (all its fields, including the alternate texts under `also`), one scenario item, or one technical line in research/14.

| Group | Units checked | Correct | of which plain definitions not traced to a primary source | of which correct but an edit is advised | Wrong | Outdated | Unverifiable or judgment call |
|---|---|---|---|---|---|---|---|
| Guide sections (5) | 142 | 136 | 19 | 5 | 2 | 2 | 2 |
| Quiz items | 57 | 56 | 0 | 5 | 1 | 0 | 0 |
| Term cards | 69 | 63 | 26 | 6 | 2 | 1 | 3 |
| Scenario items on power, cooling or capacity | 11 | 11 | 0 | 0 | 0 | 0 | 0 |
| research/14 technical lines | 14 | 13 | 0 | 1 | 1 | 0 | 0 |
| **Total** | **293** | **279** | **45** | **17** | **6** | **3** | **5** |

Not counted, because they are outside the technical scope: quiz item cp-13 (about a job posting) and 31 scenario items on project method, procurement or behavior (listed in 3.5). Seven of those have numbers, and I recomputed them; all are correct.

Three gaps the brief asked about have no coverage anywhere in scope: TIA-942, the current industry average PUE, and the NEC section numbers behind the 80% rule. The fixes are in 2b.

Bottom line: the points interviews lean on are accurate, and every number recomputes. They are the 80% rule and three-phase math, usable capacity under N+1 and 2N, Tier III against Tier IV, the lowest-subsystem rule, the Tier myths, ASHRAE's 18 to 27 °C, PUE as an annual energy ratio, stranded capacity and the colocation price model. Six statements are wrong:

- Three give 2N+1 a different meaning from the rest of the site. Both meanings exist in industry sources, but the site mixes them.
- Two say an automatic transfer switch never connects both sources.
- research/14 drops the ÷ 1,000 from the power formula.

Three are outdated: two quote Uptime's 2020 rack density, and one presents a cleanroom class from a US standard that was cancelled in 2001.

Changed in 2025 or 2026, and relevant here:

- Uptime Institute Global Data Center Survey 2026, published July 2026:
  - Industry average PUE 1.52, after 1.54 in 2025.
  - The average modal rack density passed 11 kW for the first time, after 9 kW in 2025.
  - 30 kW per rack is called the lower bound of high density.
  - 24% of operators have some racks at 30 kW or more, up from 19%.
- ISO/IEC 30134-2 (PUE): second edition, published 16 January 2026.
- 2026 NEC: load calculations moved from Article 220 to Article 120. Section 120.5(E) no longer requires continuous loads to be calculated at 125%.
- CBRE H1 2026: Northern Virginia vacancy 0.24%. This is already on the site and correct.
- TIA-942-C was published in 2024. TIA targets an AI addendum for mid-2027.

### 1.2 Primary sources read in this check

- Uptime Institute Journal, "Explaining the Uptime Institute's Tier Classification System" (2014, updated April 2021): https://journal.uptimeinstitute.com/explaining-uptime-institutes-tier-classification-system/
- Uptime Institute, Tier Standard: Topology (effective 1 January 2018): https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf
- Uptime Institute Global Data Center Survey 2026 (keynote report, survey run April to May 2026, more than 800 owners and operators): https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/UptimeInstitute.GlobalDataCenterSurvey.2026.pdf?version=0 (landing page: https://intelligence.uptimeinstitute.com/resource/uptime-institute-global-data-center-survey-2026)
- Uptime Institute Global Data Center Survey 2025: https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/2025.Annual.Survey.Report.pdf?version=0
- Uptime Institute Journal, "Rack density is rising" (7 December 2020): https://journal.uptimeinstitute.com/rack-density-is-rising/
- ASHRAE TC 9.9, Thermal Guidelines 5th edition reference card (2021, 2024): https://www.ashrae.org/file%20library/technical%20resources/bookstore/supplemental%20files/therm-gdlns-5th-r-e-refcard.pdf
- ASHRAE TC 9.9 power white paper (2016): https://www.ashrae.org/File%20Library/Technical%20Resources/Bookstore/ASHRAE_TC0909_Power_White_Paper_22_June_2016_REVISED.pdf
- Schneider Electric WP75 Rev 4, UPS system design configurations: https://www.se.com/us/en/download/document/SPD_SADE-5TPL8X_EN/
- Schneider Electric WP150 Rev 3, capacity management: https://download.se.com/files?p_Doc_Ref=SPD_NRAN-6C25XM_EN
- Schneider Electric WP1 V10, UPS types: https://download.se.com/doc/SPD_SADE-5TNM3Y_EN/WP1_V10_EN.pdf
- Schneider Electric (ASCO) FAQ on open and closed transition: https://se.com/us/en/faqs/FAQ000219583
- NIH Office of Research Facilities, closed transition ATS technical bulletin (September 2016): https://orf.od.nih.gov/TechnicalResources/Documents/Technical%20Bulletins/16TB/Closed%20Transition%20Automatic%20Transfer%20Switch%20-%20September%202016%20Technical%20Bulletin_508.pdf
- The Green Grid WP49, PUE: https://www.thegreengrid.org/system/files/store/WP49-PUE%20A%20Comprehensive%20Examination%20of%20the%20Metric_v6.pdf
- IEC webstore, ISO/IEC 30134-2:2026, edition 2.0, published 2026-01-16: https://webstore.iec.ch/en/publication/111538
- ISO/IEC 30134-9:2022 (WUE): https://committee.iso.org/standard/77692.html ; ISO/IEC 30134-8:2022 (CUE): https://www.iso.org/standard/77691.html
- NFPA 70, 2026 cycle first draft report (preliminary): https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P02_FD_PrelimFR.pdf
- EC&M, Mark Lamendola, NEC load calculations, 7 July 2026: https://www.ecmweb.com/national-electrical-code/article/55384556/nec-general-requirements-for-branch-circuit-feeder-and-service-load-calculations
- EC&M, Mike Holt, top 25 changes to the 2026 NEC, 18 November 2025: https://ecmweb.com/national-electrical-code/article/55330438/top-25-changes-to-the-2026-national-electrical-code
- IAEI Magazine, 100% versus 80% overcurrent devices (2014 NEC), 2016: https://iaeimagazine.org/magazine/2016/07/19/100-vs-80-choosing-the-right-ocpd-solution/
- TIA, ANSI/TIA-942 product page: https://tiaonline.org/products/tia-942/ ; TIA one-page summary (hosted copy): https://dcmag.fr/wp-content/uploads/2024/05/TIA-942-Standard_OnePager-230615.pdf ; Cabling Installation and Maintenance, TIA-942-C published, 9 May 2024: https://cablinginstall.com/standards/article/55038592/tia-942-c-data-center-standard-published
- US DOE, Best Practices Guide for Energy-Efficient Data Center Design (July 2024): https://www.energy.gov/sites/default/files/2024-07/best-practice-guide-data-center-design.pdf
- CoreSite, colocation pricing: https://www.coresite.com/blog/colocation-pricing-how-it-works-and-why-connectivity-matters ; CoreSite, data center redundancy, N+1 against 2N+1 (the source pm-datacenter cites for its redundancy table): https://www.coresite.com/blog/data-center-redundancy-n-1-vs-2n-1
- Equinix, cross connect documentation: https://docs.equinix.com/cross-connect/
- Equinix, Q4 and full year 2024 results, 12 February 2025: https://investor.equinix.com/sec-filings/all-sec-filings/content/0001628280-25-005122/eqix-123124xpr.htm
- Equinix, Form 10-K for 2023: https://www.sec.gov/Archives/edgar/data/1101239/000162828024005350/eqix-20231231.htm
- CBRE, Northern Virginia data center market, H1 2026: https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026/northern-virginia-data-center-market
- CRE Finance Council, data centers primer (2026): https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf
- INFICON (FabTime), tool availability and SEMI E10 and E79 formulas: https://www.inficon.com/en/news/what-do-we-mean-when-we-refer-to-tool-availability
- SEMI E10 store page (current revision E10-0422): https://store-us.semi.org/products/e01000-semi-e10-specification-for-definition-and-measurement-of-equipment-reliability-availability-and-maintainability-ram-and-utilization
- MIT 2.830J, lecture 10, yield: https://ocw.mit.edu/courses/2-830j-control-of-manufacturing-processes-sma-6303-spring-2008/4aff1e21de13870355ef44dbe71f45c6_lecture10.pdf
- FED-STD-209E cancellation notice, 29 November 2001 (copy): https://everyspec.com/FED-STD/FED-STD-209E_NOTICE-1_21741/ ; ISO 14644-1:2015: https://www.iso.org/standard/53394.html

### 1.3 Pages that could not be read

The NFPA blog post that research/14 cites (it renders by script and came back empty), iso.org standard pages (403), ecmag.com (403), and a few others. Where one of these mattered, an EC&M article, the NFPA draft, the IEC webstore or committee.iso.org was used instead, as listed above.

## 2. Fixes table

How to apply:
- In `dc-capacity.js` each guide section is one HTML string inside JSON. Keep the `\"` escapes and the `<tr><td>...</td></tr>` structure; a new paragraph is `<p>...</p>`.
- After the edits, run `node tools/subject-picks.js`, then `node check-data.js`.
- No copies of the changed sentences were found in `private/` or `reports/`.

### 2a. Must fix: wrong or outdated

| File | Item | Current text (short exact quote) | Corrected text | Primary source | Why |
|---|---|---|---|---|---|
| `site/data/guide/pm.js` | pm-datacenter, table "Redundancy: what each level survives", row 2N+1, columns 2 and 4 | "2N plus one spare" and "Rare multiple failures beyond that" | Column 2: "10 modules in two sets of 5, also written 2(N+1)". Column 4: "A whole set out plus two failures in the other set". Also add WP75 to pm-datacenter's `sources` (title "Schneider Electric WP75, UPS system design configurations"; why "2N+1 drawn as 2(N+1)"), because the CoreSite source uses the other meaning | Schneider Electric WP75 Rev 4, https://www.se.com/us/en/download/document/SPD_SADE-5TPL8X_EN/ | Wrong as the site uses the term, and unclear within the row. Column 2 gives one spare in total (9 modules), but column 3 ("with N+1 still on the other side") needs a spare in each set (10). The row follows its cited CoreSite blog, which defines 2N+1 as 2N "plus an extra component" (https://www.coresite.com/blog/data-center-redundancy-n-1-vs-2n-1). Both usages exist, so the site has to pick one. WP75 lists "System plus system (2N, 2N+1)" and draws the design as 2(N+1). The site's diagram (`diagrams.js`, power-redundancy: "8 units installed", "Two N+1 systems" for N = 3), the dcc-power table ("2N with a spare module on each side"), the main two-n card and pw-05's own source all use the each-side meaning. |
| `site/data/t/power.js` | two-n, `also[0].more` | "2N+1 adds one more spare." | "2N+1, also written 2(N+1), adds a spare module to each set." | WP75, as above | Wrong for the same reason. The same card's main `more` already says "2N+1 adds a spare to each side". |
| `site/data/q/power.js` | pw-05, `w[3]` | "2N+1 needs two full systems plus a spare: at least seven modules." | "2N+1, also written 2(N+1), needs two separate systems that each have a spare: eight modules on two buses here, not four on one." | WP75, as above | Wrong against the item's own source (WP75) and the site's convention. In this item N = 3, so 2(N+1) is 8 modules, as the site's diagram shows. The keyed answer (N+1) is right. |
| `site/data/guide/pm.js` | pm-datacenter, paragraph after the power chain flow (it starts "The utility usually delivers medium voltage") | "The automatic transfer switch moves the load from utility to generator and back, never connecting both at once." | "The automatic transfer switch moves the load from utility to generator and back. The usual open-transition switch never connects both at once; a closed-transition switch overlaps them for less than 100 milliseconds when both are live, as on the return to utility." | Schneider Electric (ASCO) FAQ, https://se.com/us/en/faqs/FAQ000219583 ; NIH technical bulletin, https://orf.od.nih.gov/TechnicalResources/Documents/Technical%20Bulletins/16TB/Closed%20Transition%20Automatic%20Transfer%20Switch%20-%20September%202016%20Technical%20Bulletin_508.pdf | Wrong as an absolute. Closed-transition (make-before-break) switches parallel the two sources briefly; only open-transition (break-before-make) switches never do. pm-datacenter's source for transfer switches is a Generac support article, which I did not open. |
| `site/data/t/power.js` | ats, `also[0].more` | "It switches so the two sources never feed the load at the same time." | "In the common open-transition type, the two sources never feed the load at the same time, so there is a short gap during transfer, which the UPS covers for critical load. A closed-transition type overlaps them for less than 100 milliseconds when both are live, as on the return to utility." (This replaces both current sentences.) | Same two sources | Same error. |
| `site/data/guide/pm.js` | pm-datacenter, table "Units that trip people up", row "kW per rack", column "Quick rule" | "Uptime's 2020 survey found a mean of 8.4 kW per rack, most often 5 to 9 kW" | "Uptime's 2026 survey: the average of each site's most common rack density passed 11 kW for the first time (9 kW in 2025), pulled up by a few new sites whose typical rack is above 30 kW; without them it was 7.8 kW. 4 to 5 kW is still the most common band" | Uptime Institute Global Data Center Survey 2026, https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/UptimeInstitute.GlobalDataCenterSurvey.2026.pdf?version=0 | Outdated; changed in 2025 and 2026. The 2020 figure was right for 2020 (https://journal.uptimeinstitute.com/rack-density-is-rising/) but is six surveys old. |
| `site/data/guide/pm.js` | pm-datacenter, `sources`, entry 12 | title "Uptime Institute Journal, Rack density is rising" with url ".../rack-density-is-rising/" | title "Uptime Institute, Global Data Center Survey 2026"; url https://intelligence.uptimeinstitute.com/resource/uptime-institute-global-data-center-survey-2026 ; why "Survey figures for kW per rack and PUE" | Uptime 2026, as above | Goes with the row above. |
| `site/data/t/capacity.js` | power-density, `also[0].more` | "An Uptime Institute survey found a mean of 8.4 kW per rack in 2020, with 5 to 9 kW the most common. Above roughly 20 to 25 kW, liquid cooling becomes more economical." | "Uptime Institute's 2026 survey found that the average of each site's most common rack density passed 11 kW for the first time, or 7.8 kW without a few new sites whose typical rack is above 30 kW. 24% of operators now have some racks at 30 kW or more, up from 19% in 2025." | Uptime 2026, as above | Outdated 2020 figure; changed in 2026. The 20 to 25 kW liquid cooling line has no source (section 4), so it is dropped. |
| `site/data/t/capacity.js` | power-density, `more` | "Schneider Electric's older paper called above 8 kW per rack high density" | "Uptime Institute's 2026 survey treats 30 kW per rack as the lower bound of high density. Some sites now run racks above 100 kW, and these often need liquid cooling." | Uptime 2026: "Statistically, 30 kW represents the lower bound of high density", and "facilities with some racks above 100 kW" | Outdated. 8 kW is now below the typical rack, so calling it high density misleads. |
| `site/data/guide/pm.js` | pm-fab, paragraph under "The cleanroom" | "Class 100 means fewer than 100 particles of 0.5 micrometers or larger per cubic foot, while typical urban outdoor air has over 1 million." | Replace the sentence that starts "Cleanrooms are classified" with: "Cleanrooms are classified under ISO 14644-1 by the number of particles of a given size per volume of air. ISO Class 5 allows at most 3,520 particles of 0.5 micrometers or larger per cubic meter, close to the old US Class 100 (at most 100 per cubic foot), whose standard, FED-STD-209E, was cancelled in 2001. Typical urban outdoor air has around 1 million per cubic foot." | ISO 14644-1:2015, https://www.iso.org/standard/53394.html ; FED-STD-209E cancellation notice, https://everyspec.com/FED-STD/FED-STD-209E_NOTICE-1_21741/ | Outdated since 2001, not a 2025 or 2026 change. "Class 100" is still heard, so the new text gives both names. The 3,520 comes from the ISO class formula 10^N x (0.1/D)^2.08 with N = 5 and D = 0.5, which gives 3,518, tabulated as 3,520. The outdoor air figure is not traced (section 4). |
| `research/14-datacenter-capacity-procurement-hiring.md` | line 67, under Power | "kW = V × A × power factor; three-phase uses √3; 208 V × 24 A × 1.732 = 8.6 kVA [vendor: Vertiv]." | "Single phase: kW = V × A × power factor ÷ 1,000. Three phase: kVA = line-to-line V × A × 1.732 ÷ 1,000, so 208 V × 24 A × 1.732 ÷ 1,000 = 8.6 kVA, and kW = kVA × power factor [vendor: Vertiv]." | Recomputed: 208 × 24 × 1.732 = 8,646 VA | Wrong as written. The product is in volt-amperes, so "= 8.6 kVA" needs the ÷ 1,000, and "kW = V × A × power factor" is the single-phase formula in watts. The site's dcc-power "Three-phase" row already has it right. |

### 2b. Add: facts the brief asked about that the site leaves out

| File | Item | Current text (short exact quote) | Corrected text | Primary source | Why |
|---|---|---|---|---|---|
| `site/data/guide/dc-capacity.js` | dcc-cooling, table "Efficiency metrics", row PUE | "Measure over a full year; a single cold night flatters it" | Append: ". Uptime Institute's 2026 survey put the industry average at 1.52 (1.54 in 2025), nearly flat for seven years; new builds often reach 1.3 or better where fresh air or evaporative cooling suits the climate" | Uptime 2026, as above; Uptime 2025, https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/2025.Annual.Survey.Report.pdf?version=0 | No item gives a benchmark, and "what is a good PUE" is a common question. Changed in 2026. The same sentence fits the pm-datacenter paragraph that starts "The Green Grid says PUE is best used". |
| `site/data/guide/dc-capacity.js` | dcc-power, after the "Uptime Institute tiers" table and before the trap | (none) | New paragraph: "TIA-942 is a separate standard from the Telecommunications Industry Association. Its current revision, ANSI/TIA-942-C, published in 2024, rates sites Rated-1 to Rated-4: basic, redundant component, concurrently maintainable and fault tolerant. It also covers telecom cabling, architecture, security and fire protection, and TIA runs its own certification program. A TIA rating is not an Uptime Tier." | TIA product page, https://tiaonline.org/products/tia-942/ ; TIA one-page summary, https://dcmag.fr/wp-content/uploads/2024/05/TIA-942-Standard_OnePager-230615.pdf ; publication date, https://cablinginstall.com/standards/article/55038592/tia-942-c-data-center-standard-published | Interviewers mix up the two systems. TIA targets an AI addendum for mid-2027, so the standard may change again. A shorter version fits the pm-datacenter Tier paragraph: "TIA-942 is a separate standard with its own four levels, Rated-1 to Rated-4; a TIA rating is not an Uptime Tier." |
| `site/data/t/power.js` | tier, `vs` | "Not an availability guarantee; SLAs in contracts set commitments." | "Not an availability guarantee; SLAs in contracts set commitments. Not the same as the TIA-942 ratings, Rated-1 to Rated-4, which come from a different standard." | TIA product page, as above | Same gap in short form, without a new term card. |
| `site/data/guide/dc-capacity.js` | dcc-power, table "Units and the 80% rule", row "80% rule" | "A standard breaker is sized at 125% of it, which means a 30 A breaker carries 24 A. Name the code edition when you quote it" | "The NEC treats a load that runs 3 hours or more as continuous (Article 100). A standard breaker is sized at 125% of it (210.20(A); conductors 210.19(A); feeders 215.2 and 215.3), which means a 30 A breaker carries 24 A. An assembly listed for 100% operation is the exception. The 2026 NEC dropped the 125% from load calculations (120.5(E)) but not from breaker sizing. Name the code edition when you quote it" | IAEI, https://iaeimagazine.org/magazine/2016/07/19/100-vs-80-choosing-the-right-ocpd-solution/ ; NFPA 70 2026 first draft, https://docinfofiles.nfpa.org/files/AboutTheCodes/70/70_A2025_NEC_P02_FD_PrelimFR.pdf ; EC&M 7 July 2026, https://www.ecmweb.com/national-electrical-code/article/55384556/nec-general-requirements-for-branch-circuit-feeder-and-service-load-calculations ; EC&M 18 November 2025, https://ecmweb.com/national-electrical-code/article/55330438/top-25-changes-to-the-2026-national-electrical-code | The brief asks for section numbers. Changed in the 2026 NEC: Article 220 moved to Article 120, and 120.5(E) says continuous loads need not be calculated at 125%. The 125% in 210.20(A) was checked in the NFPA draft, not the final text (section 4). |
| `site/data/t/power.js` | eighty-percent, `more` | "It comes from the National Electrical Code." | Replace the first sentence with: "It comes from the National Electrical Code (NFPA 70): Article 100 defines a continuous load, 210.20(A) sets the 125% rule for branch-circuit breakers, 210.19(A) for their conductors, and 215.2 and 215.3 for feeders. The 2026 NEC dropped the 125% from load calculations (120.5(E)) but not from breaker sizing." Keep the second sentence. | Same as the row above | Same as the row above. |
| `site/data/q/power.js` | pw-04, `e` | "The 2026 NEC changed how continuous loads enter load calculations, so name the code edition when you quote the rule." | Whole explanation: "The NEC treats a load that runs 3 hours or more as continuous, and a standard breaker must be rated at least the noncontinuous load plus 125% of the continuous load (NFPA 70 section 210.20(A)), which is the same as loading it to 80%. Data center IT load runs around the clock, so planners use 80% as the usable limit of every branch circuit. The 2026 NEC dropped the 125% from load calculations (120.5(E)) but not from breaker sizing, so name the code edition when you quote the rule." | Same as the row above | Correct now, but vague about what changed. The new text is also shorter, three sentences instead of four. |

### 2c. Dated updates: changed in 2025 or 2026, and the current text is still correct

| File | Item | Current text (short exact quote) | Corrected text | Primary source | Why |
|---|---|---|---|---|---|
| `site/data/t/cooling.js` | pue, `more` | "Defined by The Green Grid and standardized in ISO/IEC 30134-2, with the annual figure as the reference." | "Defined by The Green Grid and standardized in ISO/IEC 30134-2 (second edition, January 2026), with the annual figure as the reference. Overhead is cooling, power losses, and lighting. Uptime Institute's 2026 survey put the industry average at 1.52." | IEC webstore, https://webstore.iec.ch/en/publication/111538 ; Uptime 2026, as above | Changed in 2026: the 2016 first edition was replaced on 16 January 2026. |
| `site/data/q/cooling.js` | cl-08, `e` | "ISO/IEC 30134-2 standardizes the same metric." | "ISO/IEC 30134-2, revised in 2026, standardizes the same metric." | IEC webstore, as above | Changed in 2026. |
| `research/14-datacenter-capacity-procurement-hiring.md` | line 75, under Cooling | "[vendor: The Green Grid WP49]" | "PUE = total facility energy ÷ IT energy, over a full year or at least a typical month [industry consortium: The Green Grid WP49]; standardized as ISO/IEC 30134-2, second edition 2026-01-16. Industry average 1.52 in 2026 [Uptime Institute survey 2026]." Keep the WUE and CUE sentence. | WP49 calls The Green Grid "a non-profit, open industry consortium", https://www.thegreengrid.org/system/files/store/WP49-PUE%20A%20Comprehensive%20Examination%20of%20the%20Metric_v6.pdf ; IEC webstore; Uptime 2026 | The Green Grid is not a vendor, and the two 2026 facts keep the note current. |

### 2d. Optional precision edits: the current text is not wrong

| File | Item | Current text (short exact quote) | Corrected text | Primary source | Why |
|---|---|---|---|---|---|
| `site/data/guide/dc-capacity.js` | dcc-power, table "Redundancy", row 2N+1, column "What it is" | "2N with a spare module on each side" | "2N with a spare module on each side, also written 2(N+1). Some sources use 2N+1 for one spare in total, so say which you mean" | WP75; CoreSite ("the fully fault-tolerant 2N architecture plus an extra component"), https://www.coresite.com/blog/data-center-redundancy-n-1-vs-2n-1 ; CRE Finance Council primer ("2N+1 = Full duplicate plus additional backup"), https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf | Correct per WP75, but usage varies: CoreSite and CREFC describe one extra component. |
| `site/data/guide/dc-capacity.js` | dcc-power, table "Uptime Institute tiers", row Tier I | "Basic capacity: dedicated space, a UPS, cooling, and an engine generator" | "Basic capacity: dedicated space, a UPS, dedicated cooling, and on-site power production, usually an engine generator" | Uptime Tier Standard: Topology, https://uptimeinstitute.com/uptime_assets/d60e4b92ffa912e586a68d76617c4f12c3700681477064382a03207927a1ee96-00001A.pdf ("on-site power production (e.g., engine generator, fuel cell)") | The standard allows other on-site sources, and dc-07 already says "on-site power production". |
| `site/data/t/power.js` | generator, `test` | "Uptime Institute requires an engine generator even at Tier I." | "Uptime Institute requires on-site power production, usually an engine generator, even at Tier I, with 12 hours of fuel on site. Generators are long-lead equipment." | Same standard (all Tiers: "Twelve hours of on-site fuel storage") | As the row above. |
| `site/data/q/power.js` | pw-08, `w[0]` | "Tier I already requires an engine generator." | "Tier I already requires on-site power production, usually an engine generator." | Same standard | As the row above. |
| `site/data/q/power.js` | pw-12, `e` | "A single-corded device needs a static or rack-mounted transfer switch to get the same protection." | "A single-corded device needs a transfer switch to get similar protection. Uptime Institute asks for a point-of-use switch at the rack, and warns that a static transfer switch feeding single-corded loads will likely fail its Tier III and Tier IV criteria." | Same standard: "point-of-use switches must be incorporated", and an STS "in the critical power path for single-corded IT devices will likely fail both the Fault Tolerance criteria and the Concurrent Maintenance criteria" | The current text is common practice, but an interviewer who knows the Tier standard may probe it. |
| `site/data/t/power.js` | sts, `test` | "Use it in an answer about single-corded loads in a 2N site." | "Use it in an answer about single-corded loads in a 2N site, and add that Uptime Institute expects a point-of-use transfer switch at the rack for Tier III and Tier IV." | Same standard | As the row above. |
| `site/data/guide/dc-capacity.js` | dcc-power, table "Units and the 80% rule", row kW | "Real power: what does work and what is billed. Capacity is sold in kW" | "Real power: what does work. Capacity is sold in kW; energy is billed in kWh" | CoreSite (flat rate on committed kW, metered on kWh), https://www.coresite.com/blog/colocation-pricing-how-it-works-and-why-connectivity-matters | "What is billed" mixes power and energy. |
| `site/data/q/capacity.js` | cp-07, `e` and `s` | "Many interconnection-focused operators earn a meaningful share of revenue from them." (source: the CoreSite blog) | `e`: keep the first two sentences and replace the third with "At Equinix, interconnection was 19% of recurring revenue in 2024." `s`: https://investor.equinix.com/sec-filings/all-sec-filings/content/0001628280-25-005122/eqix-123124xpr.htm | Equinix 2024 results (interconnection "accounting for 19% of Equinix's recurring revenue"; "installation fees are deferred and recognized ratably over the period of contract term"); Equinix 10-K for 2023 (interconnection is "billed based on the outbound connections from a customer and generate MRR"), https://www.sec.gov/Archives/edgar/data/1101239/000162828024005350/eqix-20231231.htm | The claim is true, but the cited CoreSite blog says only that cross connects "may incur additional fees". |
| `site/data/t/capacity.js` | cross-connect, `more` | "A strong revenue line for interconnection-heavy operators such as CoreSite." | "Usually billed with a one-time installation fee and a monthly fee. A strong revenue line for interconnection-heavy operators: at Equinix, interconnection was 19% of recurring revenue in 2024." | Equinix sources, as above | This gives a checked number; the CoreSite claim was not checked. |

### 2e. Copies of the same facts outside the listed files

| File | Item | Current text (short exact quote) | Corrected text | Primary source | Why |
|---|---|---|---|---|---|
| `site/data/t/fab.js` | cleanroom, `more` | "Class 100 means fewer than 100 particles of 0.5 micrometers or larger per cubic foot." | "ISO 14644-1 Class 5 allows at most 3,520 particles of 0.5 micrometers or larger per cubic meter, close to the old US Class 100 (100 per cubic foot)." Keep the rest. Optionally add "ISO Class 5" to `match`. | As the pm-fab row in 2a | The same outdated fact. |
| `site/data/diagrams.js` | PUE diagram caption | "ISO/IEC 30134-2 standardizes it as an annual energy ratio" | "ISO/IEC 30134-2 (revised 2026) standardizes it as an annual energy ratio" | IEC webstore, as above | Optional 2026 note. |
| `site/data/diagrams.js` | power-redundancy | "'2N+1', '8 units installed', 'Two N+1 systems.'" and "37.5%" | No change | WP75 | Correct: with N = 3, 2(N+1) is 8 units, and 3 of 8 is 37.5%. The 2N+1 fixes in 2a follow this diagram. |

## 3. Checked OK

Plain definitions that I did not trace to a primary document are marked with an asterisk (*). They match standard usage and the item's own cited source.

### 3.1 site/data/guide/dc-capacity.js

- **dcc-power:**
  - Correct as written:
    - "In one minute": 3 lines, including "Three-phase kVA = volts × amps × 1.732 ÷ 1,000".
    - "From the utility to the server": 7 steps. The order matches WP75 and the ASHRAE power paper.
    - Units rows kVA, Power factor (500 kVA at 0.9 = 450 kW), Three-phase (8.6 kVA) and kWh (70,080 kWh).
    - Redundancy rows N, N+1 (N ÷ (N+1)), Distributed redundant (about 67% with three blocks, WP75's tri-redundant) and 2N (50%).
    - Tier rows II, III and IV.
    - The trap: no percentages since 2009 (Uptime Journal).
    - All 3 check questions: 8.6 kVA and 8.2 kW at power factor 0.95; 2,000 kW sold as 1,000 kW; Tier III against Tier IV.
  - Correct, with edits advised in 2b and 2d: the rows kW, 80% rule, 2N+1 and Tier I.
- **dcc-cooling:** all 21 units are correct.
  - The heat path, including CRAC as DX and CRAH as chilled water, and direct-to-chip as hybrid (DOE 2024).
  - The ASHRAE table: A1 to A4 recommended 18 to 27 °C, allowable 15 to 32, 10 to 35, 5 to 40 and 5 to 45; H1 at 18 to 22 and 15 to 25 (reference card).
  - "Design to the recommended range", and the W17 to W+ sentence.
  - PUE 13,140 ÷ 8,760 = 1.50; WUE in liters per kWh; CUE in kg CO2e per kWh.
  - The trap and the 3 check questions.
  - Only an addition is advised (2b).
- **dcc-capacity:** all 27 units are correct.
  - The capacity stack, with WP150's 10% to 20% margin and up to 30% with weak change control, and the contracted* and drawn* rows.
  - The worked example: 2,000 to 1,000 to 850 to 150 kW.
  - The four kinds of excess capacity (WP150).
  - The run-out math: 240 ÷ 30 = 8 months, so decide by month 2.
  - Retail, wholesale (5 to 40 MW) and hyperscale (40 to 100+ MW), per CREFC.
  - Flat-rate and metered power (CoreSite); MRC 2 MW × $150 = $300,000; NNN.
  - The CBRE row (0.24% in H1 2026, all 2026 deliveries committed).
  - The trap and the 3 check questions.

### 3.2 site/data/guide/pm.js

- **pm-datacenter:**
  - Correct:
    - The 4 summary lines and the power chain flow.
    - The paragraph that starts "The utility usually delivers medium voltage", apart from the ATS sentence (2a). Uptime calls generators the primary source and the utility "an economic alternative".
    - The rows "kW versus kVA" (100 kVA at 0.8 = 80 kW) and "kW versus kWh" (4,320 kWh).
    - The redundancy rows N, N+1 and 2N.
    - The Tier table, which matches Uptime's Table 1.
    - The Tier paragraph: 12 hours of on-site fuel at every Tier, the lowest subsystem rule, and the Tier IV UPS with a Tier II plant giving Tier II.
    - The trap on the three Tier myths: percentages, fractional Tiers, certification.
    - The PUE example: 8,760 ÷ 6,000 = 1.46, DCiE 68.5%.
    - The Green Grid paragraph (WP49) and the temperature paragraph (ASHRAE).
    - Colocation rows cabinet*, cage*, cross connect (Equinix), A-side and Z-side*, meet-me room* and remote hands*.
    - The LOA row: Equinix requires an LOA for extended cross connects to a third-party meet-me room.
    - The capacity math: 12 servers with 15U spare; 62 cabinets with 104 kW stranded.
    - All 3 check questions.
  - Wrong: the 2N+1 row and the ATS sentence. Outdated: the "kW per rack" row and its source. Judgment call: the Suite row (section 4).
- **pm-fab:**
  - Correct:
    - The 4 summary lines.
    - The opening paragraph*, the layer flow*, the step table* (8 rows) and the tool qualification paragraph*.
    - The x-factor code table: 3.33, 1.99 and 1.58; 5.00, 2.81 and 2.11; 10.00, 5.29 and 3.75; 47% and 63% less.
    - The single-path trap.
    - The SEMI E10 state table (INFICON): engineering time is counted as up in total uptime and left out of the manufacturing measure.
    - The uptime example: 82.1%, 77.4% and 65.5%.
    - The availability trap.
    - The yield paragraph (MIT definitions; 86% and 82%).
    - The KPI list, and all 3 check questions (the CMP one*).
  - Outdated: the cleanroom paragraph. Judgment call: "above about 85%" in the x-factor paragraph (section 4).

### 3.3 Quiz files

- **`q/power.js`:**
  - Correct: pw-01, pw-03, pw-06, pw-07 (67% and 75%), pw-09, pw-10, pw-11 (lifetimes per the ASHRAE power paper's Table 1) and pw-13.
  - Correct with an edit advised: pw-04 (2b), pw-08 (2d) and pw-12 (2d).
  - Wrong in one distractor note: pw-05 (2a). Its keyed answer is right.
- **`q/cooling.js`:**
  - Correct: cl-01 to cl-06 (cl-05 matches ASHRAE's "economize for as much as 50% of the hours") and cl-09 to cl-12.
  - Correct with an edit advised: cl-08 (2c).
- **`q/capacity.js`:**
  - Correct: cp-01 to cp-06 and cp-08 to cp-12.
  - Correct with a source swap advised: cp-07 (2d).
  - Not checked: cp-13, which is about a job posting.
- **`q/datacenter.js`:** dc-01 to dc-14 are correct, including:
  - dc-02 (80 kW) and dc-03 (4,320 kWh).
  - dc-05 (12 servers, 15U spare).
  - dc-07 and dc-08, the Tier myths.
  - dc-09 (1.46 and 68.5%) and dc-10 (total down 220 kW).
  - dc-14 (62 cabinets, 104 kW stranded).
- **`q/fab.js`:** fab-01 to fab-08 are correct.

### 3.4 Term files

- **`t/power.js`:**
  - Correct: utility-feed*, mv-switchgear*, transformer*, lv-switchgear*, ups (WP1 types), pdu, rpp*, busway*, rack-pdu*, branch-circuit*, kw, kva, power-factor (the 7.78 kW example), three-phase, n, dual-corded*.
  - Correct with an edit advised: eighty-percent, generator, sts and tier.
  - Wrong: two-n and ats.
  - Judgment call: distributed-redundant.
- **`t/cooling.js`:**
  - Correct: crac, crah, dx*, chiller*, cooling-tower*, economizer, containment, hot-aisle*, rdhx*, liquid-cooling (its `test` line cites a job posting, not a technical fact), ashrae-range, w-class (matches the reference card's W17/W27 and W32/W40 notes), wue (the 1.5 example) and cue (the 0.6 example).
  - Correct with an edit advised: pue.
  - Judgment call: chilled-water.
- **`t/capacity.js`:**
  - Correct: installed-capacity*, usable-capacity*, contracted-capacity*, drawn-power*, stranded-capacity, spare-capacity, idle-capacity, safety-margin, dcim*, capacity-forecast*, absorption*, vacancy*, preleasing*, colo-pricing, flat-rate-power, metered-power, mrc-nrc, wholesale-retail, nnn, powered-shell*.
  - Correct with an edit advised: cross-connect.
  - Outdated: power-density.
- **`t/datacenter.js`:**
  - Correct: kwh, n-plus-1, concurrently-maintainable, fault-tolerant, rack-unit*, letter-of-authorization (Equinix) and remote-hands*.
  - Judgment call: cage.

### 3.5 Scenario items

- In scope, all correct and recomputed:
  - dcc-c01: 8.646 kVA, 8.214 kW, 10 servers.
  - dcc-c02: 1,200 kW usable, 120 kW margin, 130 kW sellable.
  - dcc-c03: 8 months, so approve by month 2; at the other growth rates, 12 and 6 months.
  - dcc-c04: 1,400 kW; 12,264,000 kWh; $981,120; overhead $280,320; $70,080 per 0.1 of PUE.
  - dcc-c06: losses of 51.06 kW, or $35,786 a year. The two bids cost $937,855 and $783,341, so the difference is $154,514, with a payback of 2.8 years.
  - dcc-j01; pm-m03 (25 racks, power limits first); pm-m05 (5 modules); pm-m06 (PUE 1.60 to 1.80, total down 340 kW); dcc-m03 (H2 runs out in 7 months); and dcc-w02.
- Outside the technical scope, with the numbers recomputed and correct:
  - pm-m01: 13 days, and B has 1 day of float.
  - pm-m02: SPI 0.80, CPI 0.89.
  - pm-m04: R1 = 20.
  - dcc-c05: reorder point 150, EOQ 129, reorder point 230 at 10 weeks.
  - dcc-c07: 66.67 cubic feet, 6.75 lb per cubic foot, $1.42 per lb.
  - dcc-c08: order in week 1, arrival in week 56.
  - dcc-m01: X 3.7, Y 4.0, Z 3.5. The exhibit's 3.7 for Z is the deliberate error that the item explains.
- Outside the technical scope and not judged here: pm-j01 to pm-j08, pm-r01 to pm-r03, pm-w01 to pm-w04, dcc-j02, dcc-j03, dcc-m02, dcc-m04, dcc-m05, dcc-r01, dcc-r02, dcc-w01 and dcc-w03. The sibling notes `pm-method-facts.md` and `procurement-supply-facts.md` in this folder cover project method and procurement.

### 3.6 research/14, technical lines

- Correct:
  - Line 66 (the power path).
  - Line 68 (the IAEI rule and 120.5(E); EC&M confirms the 2026 change).
  - Line 69 (the WP75 designs).
  - Line 70 (the Tiers, and the percentages removed in 2009).
  - Line 73 (the ASHRAE values).
  - Line 74 (CRAC, CRAH and hybrid liquid cooling, per DOE).
  - Line 75: the PUE definition, and WUE and CUE in L/kWh and kg CO2e per kWh, consistent with ISO/IEC 30134-9 and 30134-8.
  - Line 78 (WP150).
  - Line 79 (CoreSite).
  - Line 80 (the CREFC ranges, lease types and lead times; CREFC does give no source for the lead times).
  - Line 81 (CBRE H1 2026).
- Wrong: line 67 (2a). Label fix and 2026 notes: line 75 (2c).

### 3.7 Reference facts confirmed current in December 2026

- **Uptime Tier Standard: Topology:**
  - Effective 2018. I found no later revision, but that rests on a search only.
  - Tier I includes "on-site power production (e.g., engine generator, fuel cell)".
  - Every Tier needs 12 hours of fuel on site.
  - A site's rating is the lowest of its subsystem ratings, and there are no fractional Tiers.
  - For Tiers III and IV, single-corded IT needs point-of-use switches.
- **ASHRAE Thermal Guidelines, 5th edition (2021):**
  - Still the latest; I found no 6th edition (search only).
  - Allowable ranges are "not a statement of reliability but of the functionality".
  - H1 is a zone cooled lower for high-density air-cooled equipment.
- **The Green Grid WP49:** monitor PUE over a year, or at least one month of typical load. Its levels are Basic (UPS output), Intermediate (PDU output) and Advanced (IT input).
- **ISO/IEC standards:** 30134-2:2026 (PUE, second edition), 30134-8:2022 (CUE) and 30134-9:2022 (WUE). A second edition of 30134-9 is in development; that status comes from a search result.
- **Schneider Electric:**
  - An STS transfers in about 4 to 8 ms (WP75).
  - The UPS types are standby, line interactive and double conversion. Double conversion is "the most popular type above 10 kVA". IEC 62040-3 sorts UPSs into the classes VFD, VI and VFI (WP1).
- **Uptime 2026 survey:**
  - Average PUE 1.52 (n = 644). The average for respondents' largest sites is 1.45, and 23% of respondents work at a site below 1.3.
  - The 4 to 5 kW band is still the most common, at 28% of sites. 8 to 15 kW is the modal band in a quarter of facilities.
  - About 1 in 7 respondents have racks at 50 kW or more.
- **CBRE H1 2026, Northern Virginia:**
  - Vacancy 0.24%.
  - Asking rates of $160 to $185 per kW for requirements of 10 MW or more.
  - All capacity delivering in 2026 is committed, and Dominion's batching extends power timelines.
- **SEMI E10:** the current revision is E10-0422. The total uptime formula is (productive + standby + engineering) ÷ total time.
- **Cleanroom standards:** ISO 14644-1:2015 is the current edition. FED-STD-209E was cancelled on 29 November 2001.

## 4. Unverifiable or judgment calls

The first five are the units counted as unverifiable in section 1. The rest are single claims inside units counted elsewhere.

1. **Suite** (pm-datacenter colocation row "A larger space that may contain many cages or private rooms"; the cage term "a suite is larger and may hold several cages or private rooms"). Providers use "suite" differently, and many mean one private room. I read no primary source for this. Suggested safer text: "A private room, usually larger than a cage; providers use the word differently."
2. **"utilization, which hurts sharply above about 85%"** (pm-fab, x-factor paragraph). The source has no single threshold. The site's own table shows the curve better, so a suggested text is: "utilization, which raises queue time steeply as it nears 100% (one tool: x-factor 5.0 at 80%, 10.0 at 90%)".
3. **Chilled water "from 7 °C to 18 °C"** (chilled-water term). This is plausible and fits ASHRAE W17, the chilled-water class, at the top end, but I found no primary source for the range.
4. **"block redundant"** as a `match` alias for distributed-redundant. WP75 calls the reserve-block variant a "catcher" system. In trade use, "block redundant" usually means that reserve variant, not every distributed design. Suggested text: keep the alias, and add to `more`: "Block redundant usually means the catcher variant."
5. **"Above roughly 20 to 25 kW, liquid cooling becomes more economical"** (power-density, `also`). I found no primary source; Uptime uses 30 kW as the high-density line. The fix in 2a drops it.
6. **"typical urban outdoor air has over 1 million"** particles per cubic foot (pm-fab). The commonly quoted figure is about 35 million per cubic meter, which is about 1 million per cubic foot and close to ISO Class 9. I did not trace it to a primary source, so the fix in 2a says "around 1 million".
7. **The final 2026 text of 210.20(A).** I read it only in the NFPA first-draft report, which keeps the noncontinuous plus 125% continuous rule. EC&M confirms the 120.5(E) change to load calculations. That breaker sizing is unchanged is very likely, not confirmed from the published code.
8. **ISO/IEC 30134-2:2026 and the annual default.** The IEC abstract lists PUE, measurement categories and the derivatives in Clause 9, but not whether a year is still the default period. The site's "annual figure as the reference" stands on WP49 regardless. A search snippet says the new edition adds guidance for mixed-use sites and on-site generation; that was not confirmed.
9. **CUE equals carbon intensity times PUE** (cue term `more`). This follows from the definitions when one emission factor covers all the energy. I did not read The Green Grid WP32 itself.
10. **Where the 99.671%, 99.741%, 99.982% and 99.995% figures came from.** I found no primary source. The site correctly calls them myths (dc-08, the dcc-power trap, the pm-datacenter trap), so nothing needs to change.
11. **research/14 line 68 cites an NFPA blog post (2026-01-29) that could not be opened.** EC&M confirms the same content, so cite EC&M if the blog stays unreadable.
12. **The LOA row.** It is confirmed for Equinix extended cross connects. Other providers' rules for ordinary cross connects were not checked; the row says "required for extended cross connects", which is accurate.

## 5. Quality notes

**Suggested tag: More important**

These are the core of capacity analyst and data center PM interviews:
- **Rack circuit math:** dcc-power rows "Three-phase" and "80% rule" and its check 1; pw-03, pw-04 and dcc-c01; the terms eighty-percent, three-phase, kw, kva and power-factor.
- **Installed against usable capacity:** the dcc-power redundancy table; pm-datacenter's redundancy table and check 1; two-n, n-plus-1 and n; pw-05, pw-07 and pw-12; dcc-c02 and pm-m05.
- **Tiers:** Tier III against Tier IV, the lowest subsystem rule, and the Tier myths. This covers tier, pw-08, dc-07, dc-08, the pm-datacenter Tier paragraph and trap, and the dcc-power trap.
- **The capacity stack and stranded capacity:** dcc-capacity as a whole, cp-01 to cp-12, the stranded, spare, idle and safety-margin terms, dcc-c03, pm-m03, dcc-m03, dcc-j01 and dcc-w02.
- **PUE:** the definition, the period, and why lower IT load can raise PUE. This covers pue, cl-08, dc-09, dcc-c04, pm-m06 and The Green Grid paragraph.
- **Colocation pricing, for colocation employers:** flat-rate against metered power, MRC and NRC, and cross connects. This covers colo-pricing, flat-rate-power, metered-power, mrc-nrc, cross-connect and cp-07.
- **For a fab PM role:** single-path operations, x-factor, and the SEMI E10 states with their formulas (pm-fab).

**Suggested tag: Less important**

- **ASHRAE allowable ranges** (the A1 to A4 allowable columns and H1, in dcc-cooling and ashrae-range). Know 18 to 27 °C, and that allowable is not a design target; the four allowable ranges are trivia.
- **Liquid cooling classes and the other metrics:** w-class and the W17 to W+ sentence; wue and cue.
- **pw-11 (equipment lifetimes).** The point is that IT refreshes in 3 to 8 years while switchgear and generators last 20 or more. The exact year ranges are trivia.
- **Transfer timing and UPS types:** STS against ATS timing (4 to 8 ms against seconds), and the UPS types.
- **Dated market numbers:**
  - The CREFC price ranges (dcc-capacity commercial terms, wholesale-retail) are dated examples.
  - The CBRE vacancy figure (the dcc-capacity Market row and the vacancy term) changes every half year, so quote it with its date.
- **The pm-datacenter "kW per rack" row, after the fix.** Know the order of magnitude: typical racks are about 5 to 10 kW, and AI racks run from 30 kW to over 100 kW.
- **The pm-fab x-factor code table.** Keep the idea: a second qualified tool roughly halves queue time at high utilization. The digits are trivia.
- **The pm-fab step table, for a fab PM role.**

**Suggested tag: Can skip**

- **Fab detail for data center capacity roles:** the pm-fab step table, cleanroom class numbers and the amber light detail, and the t/fab.js cleanroom card. Keep them as Less important for fab roles.

**Long or unclear items**

- **pw-04:** the explanation runs four sentences and is vague about what changed. The replacement in 2b is three sentences and names the sections.
- **pm-datacenter, 2N+1 row:** "Rare multiple failures beyond that" says nothing testable. The 2a fix makes it precise.
- **2N+1 across sources:** the term means different things in different sources. After the 2a fixes the site uses 2(N+1) everywhere, and the optional dcc-power note (2d) says so once.
- **The dcc-power kW row:** "what is billed" invites confusion between kW and kWh (2d).

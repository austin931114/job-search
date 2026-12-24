# Buying, trade, construction, tax and government: every statement that was compared

Working notes behind `research/66-check-datacenter-supply.md`, December 24, 2026. Where the two differ, the report counts. Paths start at `site/data/`.

Checked on December 24, 2026. File paths are under site/data/ of the study site. Line numbers are of the files as they stood that afternoon; other sessions may move them. Every current text in code marks was compared with the files by a script.

**Result:** 253 statements compared with a source that I opened: 237 right, 16 to fix (6 MEDIUM, 10 LOW, none HIGH). 12 more could not be confirmed. No quiz key is wrong.

## 1. Errors, most serious first

### 1. The tariff answer leaves out most of the equipment a data center buys (MEDIUM, incomplete)

- **Where:** ind-dc, follow-up "Which tariffs touch our equipment?" [site/data/interview/industry-dc.js:240].
- **Current text:**
  - `Mainly the Section 232 tariffs on steel, aluminum and copper [[dc_p11021]]. "Steel racks" were listed on June 8, 2026, but whether that means server racks could not be checked, so check the list before you quote [[dc_p11032]].`
- **Correct text:**
  - It depends on the part and the country it comes from. Large transformers pay a Section 232 metals duty of 15% in all through 2027. Smaller transformers and insulated cable pay 25%. Switchgear, UPS units, diesel generator sets and empty server cabinets are not on the metals lists, so since July 24, 2026 most of them pay the Section 301 forced labor duty of 10% or 12.5%, unless they enter duty-free from Canada or Mexico under the USMCA trade agreement. Servers are exempt from that duty. Goods from China also pay the older Section 301 duties, and some electrical panels and network gear from Canada pay a 50% Section 338 duty. I would confirm the code and the country of origin with the customs broker.
  - For the open point about racks: the "steel racks" on the list are storage racks (9403.20.0082). Customs put empty server cabinets in 9403.10.0040, which is not on the list.
- **Sources:** [CBP CSMS 68855869 and its metals list, June 5, 2026](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/41aa83d); [Proclamation 11032, 91 FR 34085, June 4, 2026](https://www.govinfo.gov/content/pkg/FR-2026-06-04/html/2026-11314.htm); [CBP message on the forced labor duty and its list, July 2026](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/421d887); [Ruling N362389, July 8, 2026 (mirror; rulings.cbp.gov refused the script)](https://open-gov.usebase.io/rulings/N362389); [Ruling N361684, June 2, 2026 (mirror)](https://open-gov.usebase.io/rulings/N361684); [CBP list for Canada, October 30, 2026](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/430e931).
- **Seriousness:** MEDIUM: the most likely tariff question for a buyer or planner, and the answer covers only the metals.

### 2. The table of US import duties leaves out three measures that are in force (MEDIUM, incomplete)

- **Where:** gi-tr-export, table "Deep dive: US import duties in 2026, as of December 2026" [site/data/guide/gaps-industries.js:3434 to 3468].
- **Current text:**
  - No quote, since text is missing: the table has five rows (IEEPA, Section 122, Section 232 on chips, Section 301 forced labor, Section 301 excess capacity). Each of the five is right.
- **Correct text:**
  - Add three rows (measure | dates | state in December 2026):
  - Section 232 duties on steel, aluminum, copper and listed goods made of them | In this form since April 6, 2026; lists changed June 8, 2026 | In force, on the full value: 50% on the metals, 25% on many listed goods such as transformers up to 10,000 kVA and insulated cable, 15% in all through 2027 on larger transformers and transformer parts. Switchgear, UPS units, diesel generator sets and servers are not on the lists
  - Older Section 301 duties on goods from China | Since 2018, changed several times | In force; USTR confirmed on October 7, 2026 that they continue; some exclusions run to January 9, 2027
  - Section 338 duty of 50% on listed products of Canada | Since August 22, 2026; list changed October 30, 2026 | In force; the list has some electrical panels (8537.10.91) and network gear (8517.62), but not servers or transformers
- **Sources:** [Proclamation 11021, 91 FR 18201, April 9, 2026](https://www.govinfo.gov/content/pkg/FR-2026-04-09/html/2026-06960.htm); [CBP CSMS 68855869, June 5, 2026](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/41aa83d); [China: 91 FR 64212, October 7, 2026](https://www.govinfo.gov/content/pkg/FR-2026-10-07/html/2026-20510.htm); [China exclusions: 91 FR 72610, November 10, 2026](https://www.govinfo.gov/content/pkg/FR-2026-11-10/html/2026-22925.htm); [Canada: 91 FR 68861, October 30, 2026](https://www.govinfo.gov/content/pkg/FR-2026-10-30/html/2026-22292.htm).
- **Seriousness:** MEDIUM: a table with this title reads as complete, and a trade interviewer would ask about steel and China first.

### 3. Earned value thresholds: the Defense Department raised them on February 1, 2026 (MEDIUM, outdated)

- **Where:** ind-build, follow-up "Have you worked under EIA-748?" [site/data/interview/industry-build.js:190]; con-rules, note "ANSI/EIA-748 and DFARS 234.201" [site/data/interview/industry-build.js:200].
- **Current text:**
  - `Line 190: Say the truth, then the rule: Defense cost or incentive contracts of $20 million or more need an earned value system that complies with it [[build_dfars]]. Then say which metrics you can compute.`
  - `Line 200: Defense cost or incentive contracts and subcontracts of $20 million or more need a system that complies with it, and at $50 million or more one that the agency has found compliant; below $20 million it is optional [[build_dfars]].`
- **Correct text:**
  - Line 190: Say the truth, then the rule: since February 1, 2026, Defense cost or incentive contracts of $50 million or more need an earned value system that follows it. Then say which metrics you can compute.
  - Line 200: Since February 1, 2026 the Defense Department works with a class deviation (2026-O0011, revised August 5, 2026): cost or incentive contracts and subcontracts of $50 million or more need a system that follows it, and at $100 million or more one that the agency has found compliant; below $50 million it is optional. Contracts mainly for software and contracts with nontraditional defense contractors are exempt. The printed DFARS 234.201 still shows the older $20 million and $50 million.
- **Sources:** [Deviation memo, August 5, 2026](https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-234/2026-O0011_Rev1_TAB_A_Deviation_Memo.pdf); [First version, in effect February 1, 2026](https://www.acquisition.gov/sites/default/files/page_file_uploads/DoD_RFO_Deviation_Part-34.pdf); [List of deviations with dates](https://www.acq.osd.mil/dpap/dars/dfars_far_overhaul_class_deviations.html); [Printed DFARS 234.201, eCFR December 22, 2026](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=234&section=234.201).
- **Seriousness:** MEDIUM: a project controls interviewer at a defense contractor works with the new numbers.

### 4. The tariff paragraph rests on Wikipedia and gets the 10% rate wrong in part (MEDIUM, imprecise)

- **Where:** con-new, paragraph "Tariff rates, from the proclamations" [site/data/interview/industry-build.js:230]; Wikipedia source at line 65.
- **Current text:**
  - `Since 2026-04-06 the duty is charged on the full value of listed goods: 50% or 25% depending on the list, 10% if the metal was melted or smelted in the US, and 15% in all through 2027 for the goods in Annex III [[build_232_apr26]], which Wikipedia says include electrical grid equipment (the annex itself was not read) [[build_wiki_tariffs]].`
- **Correct text:**
  - Since 2026-04-06 the duty is charged on the full value of listed goods: 50% or 25% depending on the list, 10% for many listed goods, but not for the metals themselves, if at least 85% of the metal is from the US, and 15% in all through 2027 for the goods in Annex III. Those include large transformers (liquid-filled over 10,000 kVA, dry over 500 kVA), transformer parts and some air conditioning machines. Smaller transformers and insulated cable pay 25%. Switchgear is on none of the lists. Listed goods with less than 15% of their weight in the metal pay no metals duty, apart from goods in the metal chapters 72, 73, 74 and 76.
  - Replace the Wikipedia source by CBP CSMS 68855869.
- **Sources:** [CBP CSMS 68855869 and its list, June 5, 2026](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/41aa83d); [Proclamation 11021, 91 FR 18201](https://www.govinfo.gov/content/pkg/FR-2026-04-09/html/2026-06960.htm); [Proclamation 11032, 91 FR 34085 (85% since June 8, 2026, before that 95%)](https://www.govinfo.gov/content/pkg/FR-2026-06-04/html/2026-11314.htm).
- **Seriousness:** MEDIUM: electrical gear is what a data center builder is asked about, and the primary list settles it.

### 5. The word Section 301 leaves out the China duties (MEDIUM, incomplete)

- **Where:** word section-301, short text [site/data/t/gaps-industries.js:2526].
- **Current text:**
  - `Extra US import duties that USTR (the US Trade Representative) sets after investigating another economy's practices; since July 24, 2026 they cover most goods from 60 economies that lack an enforced ban on imports made with forced labor.`
- **Correct text:**
  - Extra US import duties that USTR (the US Trade Representative) sets after investigating another economy's practices. Two sets are in force: on goods from China since 2018, and since July 24, 2026 on most goods from 60 economies that lack an enforced ban on imports made with forced labor.
- **Sources:** [91 FR 64212, October 7, 2026: the China actions continue](https://www.govinfo.gov/content/pkg/FR-2026-10-07/html/2026-20510.htm); [CBP message on the forced labor duty, July 2026](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/421d887).
- **Seriousness:** MEDIUM: for most buyers "Section 301" means China first.

### 6. The 43-day shutdown is no longer the longest lapse on record (MEDIUM, outdated)

- **Where:** gov-new, table row [site/data/interview/industry-gov.js:211]; gov-new, table row [:213]; gov-new, answer [:247] and short answer [:248]; start list of the public sector part [:63]; Lines 122, 123 and 206 only say "43-day": right as they are.
- **Current text:**
  - `Line 211: The longest shutdown on record, 43 days [[gov_crfb26]]`
  - `Line 213: A DHS shutdown over funding for immigration enforcement and the border [[gov_crfb26]]`
  - `Line 247: after the longest shutdown on record, 43 days, in 2025`
  - `Line 248: after a record 43-day shutdown in 2025`
  - `Line 63: After the record 43-day shutdown (October 1 to November 12, 2025) and a Homeland Security lapse (February 14 to April 30, 2026)`
- **Correct text:**
  - Line 211: The longest government-wide shutdown on record, 43 days
  - Line 213: A 76-day DHS shutdown over funding for immigration enforcement and the border, the longest funding lapse on record
  - Lines 247 and 248: after a 43-day government-wide shutdown in 2025 and a 76-day one at Homeland Security in 2026
  - Line 63: After the 43-day government-wide shutdown (October 1 to November 12, 2025) and a 76-day Homeland Security lapse (February 14 to April 30, 2026)
- **Sources:** [CRS R49105, August 7, 2026](https://www.everycrsreport.com/reports/R49105.html); [NPR, May 1, 2026 (press, search summary only)](https://www.npr.org/2026/05/01/nx-s1-5806060/congress-ends-record-shutdown-at-the-department-of-homeland-security).
- **Seriousness:** MEDIUM: candidates for federal contractors, above all in Homeland Security, are asked about it.

### 7. Wrong subpart for the ITAR definitions (LOW, wrong)

- **Where:** word itar, more text [site/data/t/procurement.js:628].
- **Current text:**
  - `The definitions are in 22 CFR part 120, subpart B; a reorganization changed the section numbers, so cite the current text.`
- **Correct text:**
  - The definitions are in 22 CFR part 120, subpart C (technical data is section 120.33, export is section 120.50); a reorganization changed the section numbers, so cite the current text.
- **Sources:** [eCFR, title 22 part 120, December 22, 2026 (subparts and section titles read in its structure file)](https://www.ecfr.gov/current/title-22/chapter-I/subchapter-M/part-120).
- **Seriousness:** LOW: only an export compliance specialist would look it up.

### 8. The chip tariff exemption is narrower than "US data centers" (LOW, imprecise)

- **Where:** ind-dc, table row [site/data/interview/industry-dc.js:215]; quiz ind-11, note to a wrong option [site/data/q/industry.js:260]; Right already in gi-tr-export and the word section-301.
- **Current text:**
  - `Line 215: A 25% tariff on certain advanced chips; chips for US data centers are exempt [[dc_p11002]]`
  - `ind-11: That tariff, of January 2026, leaves out chips for US data centers.`
- **Correct text:**
  - Line 215: A 25% tariff on certain advanced chips; chips for US data centers with over 100 MW of new AI load are exempt
  - ind-11: That tariff, of January 2026, leaves out chips for large US AI data centers and some other uses.
- **Sources:** [CBP CSMS 67400472, January 2026](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/4047318); [Proclamation 11002, 91 FR 2443, January 20, 2026](https://www.govinfo.gov/content/pkg/FR-2026-01-20/html/2026-01052.htm).
- **Seriousness:** LOW: a follow-up about a small site would expose it.

### 9. Executive Order 14402: the approval limits differ by agency (LOW, imprecise)

- **Where:** gov-new, table row [site/data/interview/industry-gov.js:214].
- **Current text:**
  - `Executive Order 14402: a contract that is not fixed price needs agency head approval at $10 million or more, or $100 million at DoD [[gov_far16]]`
- **Correct text:**
  - Executive Order 14402: a contract that is not fixed price needs a written justification, and the approval of the agency head from $100 million at DoD, $35 million at NASA, $25 million at Homeland Security and $10 million at other agencies, with exceptions such as emergencies and research
- **Sources:** [EO 14402, 91 FR 24325, May 5, 2026](https://www.govinfo.gov/content/pkg/FR-2026-05-05/html/2026-08900.htm); [FAR overhaul Part 16](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16).
- **Seriousness:** LOW: the row names Leidos, which sells to Homeland Security ($25 million) as well.

### 10. The SAP ECC dates hold only for the latest enhancement packages (LOW, imprecise)

- **Where:** chg-vendors [site/data/guide/changes.js:3294, 3301, 3308, 3309, 3342, 3360].
- **Current text:**
  - `Line 3308: Mainstream maintenance for SAP ECC ends at the end of 2027. (Same claim in the other lines.)`
- **Correct text:**
  - Mainstream maintenance for SAP ECC 6.0 with its latest three enhancement packages (6, 7 and 8) ends at the end of 2027. (Say it once, in line 3342; the short lines can stay.)
- **Sources:** [SAP maintenance page, opened December 24, 2026](https://support.sap.com/en/release-upgrade-maintenance/maintenance-information/maintenance-strategy/s4hana-business-suite7.html).
- **Seriousness:** LOW: SAP people know that older versions left mainstream maintenance at the end of 2025 (that date is from a search summary of an SAP blog of September 20, 2022).

### 11. More economies had bans on forced labor imports (LOW, incomplete)

- **Where:** gi-tr-suppliers, mistakes [site/data/guide/gaps-industries.js:3114].
- **Current text:**
  - `USTR's July 28, 2026 notice found that Canada, Ecuador, the European Union, Indonesia, Mexico and Pakistan have such import bans but do not enforce them well`
- **Correct text:**
  - The sentence is right. Add: "The same notice says that Cambodia, Guatemala, Honduras, India, Sri Lanka, and Trinidad and Tobago had passed bans since June 2026."
- **Sources:** [USTR notice, 91 FR 47318, July 28, 2026, part "additional economies have imposed forced labor import prohibitions"](https://www.govinfo.gov/content/pkg/FR-2026-07-28/html/2026-15181.htm).
- **Seriousness:** LOW: a detail.

### 12. The de minimis rule started a month later for mail (LOW, imprecise)

- **Where:** gi-tx-vat [site/data/guide/gaps-industries.js:5997, 6115]; word de minimis, test text [site/data/t/gaps-industries.js:4158].
- **Current text:**
  - `Line 5997: a customs (CBP) rule made it indefinite from 2026-06-24`
  - `Line 6115: a CBP rule of 2026-06-24 keeps it suspended`
- **Correct text:**
  - two customs (CBP) rules made it indefinite, from 2026-06-24 and, for international mail, from 2026-07-24
- **Sources:** [91 FR 37789, June 24, 2026](https://www.govinfo.gov/content/pkg/FR-2026-06-24/html/2026-12670.htm); [91 FR 37801, the mail rule, in effect July 24, 2026 (title, page and date read in the Federal Register index)](https://www.federalregister.gov/documents/2026/06/24/2026-12669/indefinite-suspension-of-the-de-minimis-exemption-for-mail-shipments-and-new-postal-informal-entry).
- **Seriousness:** LOW: a detail, but a postal shipper would know it.

### 13. Three newer freight class updates (LOW, outdated)

- **Where:** word freight-class [site/data/t/supply.js:257]; quiz su-08 [site/data/q/supply.js:265]; dcc-freight [site/data/guide/dc-capacity.js:1036].
- **Current text:**
  - `Since July 19, 2025 (NMFC Docket 2025-1), many more items are classed by density alone, on a 13-step density scale.`
- **Correct text:**
  - Since July 19, 2025 (NMFC Docket 2025-1), many more items are classed by density alone, on a 13-step density scale, and later updates moved more items: December 6, 2025, May 23, 2026 and December 12, 2026.
- **Sources:** [Old Dominion, updated December 22, 2026 (carrier page; nmfta.org refuses scripts)](https://www.odfl.com/us/en/resources/freight-knowledge/odfl-blog/nmfc-class-changes.html).
- **Seriousness:** LOW: the site already says to check the current item.

### 14. AACE estimate classes: an old edition, and the table for process plants (LOW, outdated)

- **Where:** con-rules, row "AACE estimate classes" [site/data/interview/industry-build.js:171], source line 83.
- **Current text:**
  - `at 65% to 100% in AACE's own table for process plants (18R-97)`
  - Source title in line 83: `AACE International: Recommended Practice 18R-97, estimate classes for the process industries, revision of 2011-11-29, copy posted by the Government of Canada`
- **Correct text:**
  - Add: "Buildings have their own version, 56R-08, of August 7, 2020; 18R-97 has the same date."
- **Sources:** [AACE list of recommended practices, opened December 24, 2026](https://www.pathlms.com/aace/courses/2928).
- **Seriousness:** LOW: an estimator may ask which version fits a data center. The percentages in 56R-08 were not read (paid document).

### 15. The 20-day rule has an exception (LOW, incomplete)

- **Where:** pm-vendors [site/data/guide/pm.js:562]; word [site/data/t/vendors.js:412]; quiz [site/data/q/vendors.js:244 and 251].
- **Current text:**
  - `costs incurred more than 20 days before that notice are not covered`
- **Correct text:**
  - costs incurred more than 20 days before that notice are not covered, except where the government's own specifications were defective
- **Sources:** [FAR 52.243-4(d), eCFR December 22, 2026](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=52&section=52.243-4).
- **Seriousness:** LOW: a contracts specialist may add it.

### 16. The customs code does not set the duty alone (LOW, imprecise)

- **Where:** word hts [site/data/t/supply.js:353 and 355]; quiz [site/data/q/supply.js:401]; dcc-supply table [site/data/guide/dc-capacity.js:478].
- **Current text:**
  - `Line 353: The classification number for imported goods that sets the duty rate.`
  - `Line 355: Imported switchgear gets a 10-digit HTS code that sets its duty.`
  - `q/supply.js:401: The code sets the duty rate, so a wrong code changes landed cost.`
  - `dc-capacity.js:478: It sets the duty, and the importer is responsible for it`
- **Correct text:**
  - The code sets the normal duty; the extra duties of 2025 and 2026 also depend on the country of origin, so check both.
- **Sources:** [CBP message with a rate for each economy, July 2026](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/421d887); [Origin rule, 19 CFR 134.1](https://www.ecfr.gov/api/versioner/v1/full/2026-12-21/title-19.xml?part=134&section=134.1).
- **Seriousness:** LOW: the natural follow-up is "and where does it come from?"

**One contradiction inside the site (not counted above, LOW):** gi-sh-lastmile says to save the event first and then answer the webhook, and the word webhook in t/api.js says to answer 2xx fast and work afterward. One sentence fits both: "Save or queue the event, answer 2xx, then process it."

**Missing facts that I noticed on the way (for the topics part; I searched all of site/data for other names of each):**

- Demurrage and detention bills: an ocean carrier or terminal must bill within 30 calendar days, the bill must hold the required facts, and the payer has at least 30 days to dispute it (46 CFR 541.5, 541.7, 541.8, eCFR December 22, 2026).
- Federal buying: micro-purchase threshold $15,000 and simplified acquisition threshold $350,000 (FAR 2.101, eCFR December 22, 2026). The site gives only the Virginia small purchase limits.
- Entity List: 47 additions in effect since December 18, 2026, among them logistics firms in Taiwan, for diverting advanced chips and servers (91 FR 84485, December 22, 2026, https://www.govinfo.gov/content/pkg/FR-2026-12-22/html/2026-26009.htm).
- USMCA: named nowhere on the site, though it decides whether gear from Mexico or Canada pays the forced labor duty (CBP message, July 2026, https://content.govdelivery.com/accounts/USDHSCBP/bulletins/421d887).

## 2. Not confirmed

None of these is known to be wrong.

| Claim | Where | What I tried |
|---|---|---|
| Construction injury rates of 2024 (TRIR and DART) | ind-build quiz answer [interview/industry-build.js:273] | bls.gov answered 403. The two formulas and their results (1.0 and 0.5) are right. |
| Electricians' median pay of $63,190 (May 2025) and 9% job growth | con-new [interview/industry-build.js:260] | bls.gov answered 403. |
| Northern Virginia: 2,420.2 MW under construction in the first half of 2026, up 16.5%, and the vacancy rate | con-new [interview/industry-build.js:94, 253, 271] | cbre.com asks for a browser check; three addresses tried. |
| Utah dropped its 200-sale test on July 1, 2025 | gi-tx-sales [guide/gaps-industries.js:5723, 5922] | tax.utah.gov answered 403. |
| Shopify collects and remits for its Shop channel since January 1, 2025 | gi-tx-sales [guide/gaps-industries.js:5724, 5738, 5937] | help.shopify.com asks for a browser check. |
| Shopify's own automated filing ends with sales through December 31, 2026 | gi-tx-sales [guide/gaps-industries.js:5726, 5945] | help.shopify.com asks for a browser check. The date is a week away, so confirm it by hand before anything else in this list. |
| France: no penalties for failures in 2026 | gi-tx-einvoice [guide/gaps-industries.js:6278, 6517] | impots.gouv.fr was in maintenance, economie.gouv.fr answered 403. Near it: the minister said on August 4, 2026 that fines will not be automatic (https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE16666.pdf). |
| GAO-17-768 on single sources of supply | dcc text and pm-vendors [guide/dc-capacity.js:719, 869; guide/pm.js:661] | gao.gov answered 403. |
| The diesel price for fuel surcharges comes out on Tuesdays | dcc-freight [guide/dc-capacity.js:1036] | eia.gov answered 403; a search summary of its schedule page agrees. |
| Leidos: backlog $49.6 billion, $11.1 billion funded; Hilton's figures | gov-money, gov-new, quiz [interview/industry-gov.js:83, 102; q/industry.js:682; t/industry-gov.js:28] | sec.gov refuses scripts. |
| Davis-Bacon applies above $2,000, on the Labor Department page | con-rules [interview/industry-build.js:203] | dol.gov answered 403. FAR 2.101 uses the same $2,000 for construction, so the number is probably right. |
| INFICON pages behind the x-factor table | pm-fab [guide/pm.js:753] | The pages sent a script check. The numbers 5.0 at 80% and 10.0 at 90% follow from the standard queueing formula. |

## 3. Checked and right

One line for each fact. "Same" as a date means the document named in the line above.

### trade-risk (42)

- gi-tr-export: Emergency powers (IEEPA) tariffs ended by the order of February 20, 2026. [EO 14389, 91 FR 9437, Feb 25, 2026](https://www.govinfo.gov/content/pkg/FR-2026-02-25/html/2026-03832.htm)
- gi-tr-export: Section 122 surcharge of 10%, February 24 to July 24, 2026. [Proclamation 11012, 91 FR 9339](https://www.govinfo.gov/content/pkg/FR-2026-02-25/html/2026-03824.htm)
- gi-tr-export, ind-dc: Section 232 duty of 25% on certain advanced chips since January 15, 2026. [Proclamation 11002, 91 FR 2443](https://www.govinfo.gov/content/pkg/FR-2026-01-20/html/2026-01052.htm)
- gi-tr-export: That duty covers only chips in narrow performance ranges. [CBP CSMS 67400472, Jan 2026](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/4047318)
- gi-tr-export: Not for US data centers with over 100 MW of new AI load. [CBP CSMS 67400472](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/4047318)
- gi-tr-export: Section 301 forced labor duty of 10% or 12.5% since July 24, 2026. [CBP message, July 2026; 91 FR 47318](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/421d887)
- gi-tr-export: Taiwan and the EU are topped up to 10% including the normal duty. [same](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/421d887)
- gi-tr-export: Servers 8471.50 and parts 8473.30 are exempt. [same](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/421d887)
- gi-tr-export: Excess capacity actions proposed December 3, 2026 for 14 economies, not in force. [91 FR 78284 and 79022, Dec 3, 2026](https://www.govinfo.gov/content/pkg/FR-2026-12-03/html/2026-24549.htm)
- gi-tr-export: Taiwan: hearing requests due January 5, 2027. [Dec 3, 2026](https://www.govinfo.gov/content/pkg/FR-2026-12-03/html/2026-24558.htm)
- gi-tr-suppliers: UFLPA presumption against goods from Xinjiang or listed firms. [Public Law 117-78, section 3](https://www.govinfo.gov/content/pkg/PLAW-117publ78/html/PLAW-117publ78.htm)
- gi-tr-suppliers: Overcoming it needs clear and convincing evidence. [same](https://www.govinfo.gov/content/pkg/PLAW-117publ78/html/PLAW-117publ78.htm)
- gi-tr-suppliers: CBP reports each exception to Congress within 30 days. [same](https://www.govinfo.gov/content/pkg/PLAW-117publ78/html/PLAW-117publ78.htm)
- gi-tr-suppliers: Withhold release order: three months to prove or export. [19 CFR 12.43, 12.44, Dec 21, 2026](https://www.ecfr.gov/api/versioner/v1/full/2026-12-21/title-19.xml?part=12&section=12.43)
- gi-tr-suppliers: Last UFLPA list additions October 29, 2026. [DHS page, opened Dec 24, 2026](https://www.dhs.gov/uflpa-entity-list)
- gi-tr-suppliers: OFAC 50 percent rule adds up the shares of blocked owners. [FAQ 401](https://ofac.treasury.gov/faqs/401)
- gi-tr-suppliers: The 30 plus 25 = 55 percent example is worked the way OFAC does it. [FAQ 401](https://ofac.treasury.gov/faqs/401)
- gi-tr-suppliers: The Consolidated Screening List joins 13 lists. [opened Dec 24, 2026](https://www.trade.gov/consolidated-screening-list)
- gi-tr-suppliers: BIS affiliates rule suspended (now until January 10, 2027). [91 FR 70789](https://www.govinfo.gov/content/pkg/FR-2026-11-09/html/2026-22793.htm)
- gi-tr-suppliers: EU forced labor regulation applies from December 14, 2027. [Regulation (EU) 2024/3015](https://eur-lex.europa.eu/eli/reg/2024/3015/oj/eng)
- gi-tr-export: Five countries need a license for GPU servers unless headquartered in the US. [15 CFR 742.6(a)(6)(iii), Dec 22, 2026](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-15.xml?part=742&section=742.6)
- gi-tr-export: The United Arab Emirates has approved entities. [same](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-15.xml?part=742&section=742.6)
- gi-tr-export: Country groups D:1, D:4, D:5 less A:5 and A:6. [same](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-15.xml?part=742&section=742.6)
- gi-tr-export: Data center rule 744.24: over 12,000,000 aggregate TPP for a company headquartered in China. [15 CFR 744.24, Dec 22, 2026](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-15.xml?part=744&section=744.24)
- gi-tr-export: In force since November 19, 2026. [91 FR 74970](https://www.govinfo.gov/content/pkg/FR-2026-11-19/html/2026-23529.htm)
- gi-tr-export: AI Diffusion rule rescinded, never enforced. [91 FR 74970](https://www.govinfo.gov/content/pkg/FR-2026-11-19/html/2026-23529.htm)
- gi-tr-export: Headquarters rule for supercomputers and advanced chips. [15 CFR 744.23](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-15.xml?part=744&section=744.23)
- gi-tr-export: License exceptions NAC and ACA leave out data center chips in 3A090.a. [15 CFR 740.8](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-15.xml?part=740&section=740.8)
- gi-tr-export: Replacement parts exception still usable for these servers. [15 CFR 740.2(a)(9)](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-15.xml?part=740&section=740.2)
- gi-tr-export: Release of technology to a foreign person in the US is a deemed export. [15 CFR 734.13(b)](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-15.xml?part=734&section=734.13)
- gi-tr-export: Case by case review for H200 class chips to China and Macau since January 15, 2026. [91 FR 1684](https://www.govinfo.gov/content/pkg/FR-2026-01-15/html/2026-00789.htm)
- word country-of-origin: Origin is the last substantial transformation. [19 CFR 134.1](https://www.ecfr.gov/api/versioner/v1/full/2026-12-21/title-19.xml?part=134&section=134.1)
- con-new, ind-37: Metals duty on the full value of listed goods since April 6, 2026. [Proclamation 11021, 91 FR 18201](https://www.govinfo.gov/content/pkg/FR-2026-04-09/html/2026-06960.htm)
- ind-37: Most listed goods pay 50% or 25%. [CBP CSMS 68855869, June 5, 2026](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/41aa83d)
- ind-37, ind-dc: The lists changed on June 8, 2026. [Proclamation 11032, 91 FR 34085](https://www.govinfo.gov/content/pkg/FR-2026-06-04/html/2026-11314.htm)
- con-new: Annex III goods pay 15% in all through 2027. [CBP CSMS 68855869](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/41aa83d)
- con-new: Steel and aluminum rose from 25% to 50% on June 4, 2025, UK at 25%. [June 3, 2025](https://www.whitehouse.gov/presidential-actions/2025/06/adjusting-imports-of-aluminum-and-steel-into-the-united-states/)
- con-new: Copper products 50% from August 1, 2025. [July 30, 2025](https://www.whitehouse.gov/presidential-actions/2025/07/adjusting-imports-of-copper-into-the-united-states/)
- gi-tr-export: Reports to BIS when the buyer is headquartered in the US (15 CFR 743.10). [15 CFR 742.6](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-15.xml?part=742&section=742.6)
- gi-tr-export, word deemed-export: These license rules leave out deemed exports. [15 CFR 742.6(a)(6)](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-15.xml?part=742&section=742.6)
- gi-tr-export: Data centers already serving such companies: 90 days, so February 17, 2027. [15 CFR 744.24; date computed](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-15.xml?part=744&section=744.24)
- gi-tr-export: Shipments under way had until December 21, 2026. [91 FR 74970](https://www.govinfo.gov/content/pkg/FR-2026-11-19/html/2026-23529.htm)

### ship-data and last-mile (40)

- dcc-freight, su words: Nine months to file a cargo claim. [49 USC 14706(e)](https://www.law.cornell.edu/uscode/text/49/14706)
- dcc-freight: Two years to sue after a refusal. [49 USC 14706(e)](https://www.law.cornell.edu/uscode/text/49/14706)
- dcc-freight: Carrier acknowledges a claim in 30 days. [49 CFR 370.5](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-49.xml?part=370&section=370.5)
- dcc-freight: Pays, refuses or offers in 120 days. [49 CFR 370.9](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-49.xml?part=370&section=370.9)
- dcc-freight: Broker security of $75,000. [49 CFR 387.307](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-49.xml?part=387&section=387.307)
- gi-sh-track: What an ELD records, and when. [49 CFR 395.26](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-49.xml?part=395&section=395.26)
- gi-sh-track: ELD position blurred to about 10 miles in personal use. [49 CFR 395.26](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-49.xml?part=395&section=395.26)
- dcc-freight: CBP decides within five days to release or detain. [19 USC 1499(c)](https://www.law.cornell.edu/uscode/text/19/1499)
- dcc-freight: No decision in 30 days counts as an exclusion. [19 USC 1499(c)](https://www.law.cornell.edu/uscode/text/19/1499)
- dcc-freight: Merchandise processing fee 0.3464%, at least $34.58 and at most $670.86 since October 1, 2026. [91 FR 48398](https://www.govinfo.gov/content/pkg/FR-2026-07-31/html/2026-15530.htm)
- dcc-freight: Harbor maintenance fee 0.125%. [19 CFR 24.24](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-19.xml?part=24&section=24.24)
- dcc-freight: US duty is charged on the price without international freight and insurance. [19 USC 1401a(b)(4)](https://www.law.cornell.edu/uscode/text/19/1401a)
- dcc-freight: De minimis stays suspended: rule of June 24, 2026. [91 FR 37789](https://www.govinfo.gov/content/pkg/FR-2026-06-24/html/2026-12670.htm)
- dcc-freight: A warehouse may cap its liability. [UCC 7-204](https://www.law.cornell.edu/ucc/7/7-204)
- su-08, word freight-class: NMFC Docket 2025-1 of July 19, 2025: 13-step density scale, about 2,000 items. [Old Dominion, Dec 22, 2026](https://www.odfl.com/us/en/resources/freight-knowledge/odfl-blog/nmfc-class-changes.html)
- dcc-freight: The worked densities give classes 92.5 and 85. [same](https://www.odfl.com/us/en/resources/freight-knowledge/odfl-blog/nmfc-class-changes.html)
- dcc-supply, su-05: Incoterms 2020: 11 rules, seven for any mode and four for sea. [trade.gov](https://www.trade.gov/know-your-incoterms)
- su-05: DPU replaced DAT, and the seller unloads. [trade.gov](https://www.trade.gov/know-your-incoterms)
- dcc-supply, su-05: ICC began the revision toward Incoterms 2030 in 2026. [Jan 2026](https://iccwbo.org/wp-content/uploads/sites/3/2026/01/2026_ICC_Global-Policy-Commissions_Workplan.pdf)
- dcc-supply: FOB shipping point and destination in US law. [UCC 2-319](https://www.law.cornell.edu/ucc/2/2-319)
- su-11, word demurrage: Demurrage at the terminal, detention for keeping the equipment. [FMC page](https://www.fmc.gov/detention-and-demurrage/)
- su-11: The 2020 interpretive rule treats the two together. [46 CFR 545.5](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-46.xml?part=545&section=545.5)
- su-13: What a bill of lading must show. [49 CFR 373.101](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-49.xml?part=373&section=373.101)
- su-01: Transformers 70 to 100 weeks. [CREFC, Feb 2026](https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf)
- su-01: Switchgear 52 to 70, generators 40 to 52, cooling 35 to 40 weeks. [CREFC, Feb 2026](https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf)
- su-01: The primer names no source for them. [CREFC, Feb 2026](https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf)
- dcc-freight: Intermodal pays from about 500 miles and takes about a day more. [trade press, Jan 1, 2020](https://freightwaves.com/news/what-is-rail-intermodal)
- dcc-freight: 90% primary tender acceptance as the industry standard, by one broker. [RXO](https://rxo.com/resources/shipper/freight-routing-guide/)
- gi-sh-tms: X12 names: 204, 210, 214, 820, 990. [X12](https://x12.org/products/transaction-sets)
- dcc-freight: Equinix wants an inbound shipment order 24 hours ahead. [Equinix docs](https://docs.equinix.com/smart-hands/shipping-receiving/sh-inbound-shipments/)
- dcc-freight: Equinix may refuse unannounced loads. [Equinix docs](https://docs.equinix.com/smart-hands/shipping-receiving/sh-inbound-shipments/)
- dcc-freight: Dell wants the failed part back in 10 days. [Dell](https://www.dell.com/en-us/legal/lp/art-limited-hardware-warranties)
- dcc-freight: Remove your data before you return a part. [Dell](https://www.dell.com/en-us/legal/lp/art-limited-hardware-warranties)
- dcc-freight: NVIDIA RMA steps and support levels (next business day, 4 hours). [NVIDIA docs](https://docs.nvidia.com/enterprise-support-and-services-user-guide/support-details)
- gi-sh-tms: Oracle: the stricter of two tolerances wins, blank means exact match. [Oracle 26B](https://docs.oracle.com/en/cloud/saas/transportation/26b/otmol/settlement/auto_approve_rule_mgr/new_auto_approve_rule.htm)
- gi-sh-track: project44 event names and the ACTION_REQUIRED flag. [project44 docs](https://developers.project44.com/guides/shippers/visibility/ftl/appendix)
- gi-sh-lastmile: More than 250 delivery providers behind one interface. [Nash docs](https://docs.usenash.com/reference/how-nash-works)
- gi-sh-lastmile: Seven guaranteed statuses; an inferred status says so. [Nash docs](https://docs.usenash.com/reference/delivery-status)
- gi-sh-lastmile: Eight tries for a webhook; any 2xx counts as delivered; 410 turns it off. [Nash docs](https://docs.usenash.com/reference/webhooks)
- gi-sh-lastmile: A failed delivery gets a new task on the same job. [Nash docs](https://docs.usenash.com/reference/how-nash-works)

### vendors (36)

- pm-vendors: Notice of differing site conditions before they are disturbed. [FAR, Dec 22, 2026](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=52&section=52.236-2)
- pm-vendors: A late contractor adds shifts at no cost to the government. [FAR](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=52&section=52.236-15)
- pm-vendors, vend-*: Shop drawing deviations must be named in writing. [FAR 52.236-21(f)](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=52&section=52.236-21)
- pm-vendors, vend-*: Acceptance is final except for hidden defects, fraud and gross mistakes. [FAR 52.246-12(i)](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=52&section=52.246-12)
- pm-vendors: Value engineering savings: 45% and 75% to the government. [FAR 52.248-3(f)(1)](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=52&section=52.248-3)
- word vendor-scorecard: Five ratings, exceptional to unsatisfactory. [FAR 42.1503](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=42&section=42.1503)
- word vendor-scorecard: 14 calendar days for the contractor to comment. [FAR 42.1503(d)](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=42&section=42.1503)
- dcc-bids, word retainage: Up to 10% may be held while progress is not satisfactory. [FAR 52.232-5(e)](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=52&section=52.232-5)
- dcc-bids: Payment and performance bonds above $150,000. [FAR 28.102-1](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=28&section=28.102-1)
- dcc-j02, pr: When liquidated damages may be used. [FAR 11.501](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=11&section=11.501)
- dcc-buy ethics part: Federal staff may not take gifts from bidders. [FAR 3.101-2](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=3&section=3.101-2)
- pr, sole source: Other than full and open competition needs a written justification. [FAR 6.303-1; 6.104 in the overhaul text](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=6&section=6.303-1)
- pr: A quotation is not an offer. [FAR 13.004](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=13&section=13.004)
- pr: Best value tradeoff. [FAR 15.101-1](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=15&section=15.101-1)
- word acceptance: What acceptance means. [FAR 46.501](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=46&section=46.501)
- word sole-source: What a sole source acquisition is. [FAR 2.101](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-48.xml?part=2&section=2.101)
- vendors: The overhaul text keeps bonds at $150,000. [opened Dec 24, 2026](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-28)
- vendors: The overhaul text keeps the five ratings and 14 days. [opened Dec 24, 2026](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-42)
- vendors: The overhaul text keeps the two conditions for liquidated damages. [opened Dec 24, 2026](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-11)
- vendors: The overhaul text of 52.236-2, 52.236-21, 52.243-4, 52.246-12, 52.248-3 keeps these rules. [opened Dec 24, 2026](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-52)
- dcc-qmsr: FDA QMSR in force since February 2, 2026. [FDA](https://www.fda.gov/medical-devices/postmarket-requirements-devices/quality-management-system-regulation-qmsr)
- dcc-qmsr: It takes in ISO 13485:2016. [FDA FAQ](https://www.fda.gov/medical-devices/quality-management-system-regulation-qmsr/quality-management-system-regulation-frequently-asked-questions)
- dcc-qmsr: FDA may read supplier audit records. [FDA FAQ](https://www.fda.gov/medical-devices/quality-management-system-regulation-qmsr/quality-management-system-regulation-frequently-asked-questions)
- dcc-qmsr: FDA neither asks for nor issues ISO 13485 certificates. [FDA FAQ](https://www.fda.gov/medical-devices/quality-management-system-regulation-qmsr/quality-management-system-regulation-frequently-asked-questions)
- dcc-qmsr, word qmsr: Outsourcing and Purchasing is one of six QMS areas. [Compliance Program 7382.850, Feb 2, 2026](https://www.fda.gov/media/80195/download)
- vend-*: EC2 service credits by uptime band. [May 25, 2022](https://aws.amazon.com/compute/sla/)
- vend-*: Claim by the end of the second billing cycle after the incident. [May 25, 2022](https://aws.amazon.com/compute/sla/)
- chg-vendors: SAP Business Suite 7 extended maintenance to the end of 2030. [Feb 4, 2020](https://news.sap.com/2020/02/sap-s4hana-maintenance-2040-clarity-choice-sap-business-suite-7/)
- chg-vendors: Transition option to December 31, 2035, not an extension of maintenance. [updated Oct 13, 2026](https://news.sap.com/2025/08/rise-with-sap-journey-sap-erp-private-edition-transition-option-updates/)
- chg-vendors: Move to HANA before the end of 2030 first. [updated Oct 13, 2026](https://news.sap.com/2025/08/rise-with-sap-journey-sap-erp-private-edition-transition-option-updates/)
- chg-vendors: Next-gen Ariba, March 2026, the move is voluntary. [Mar 2026](https://news.sap.com/2026/03/next-gen-sap-ariba-foundation-for-intelligent-procurement/)
- dcc-buy ethics part: ISM: no money, loans, credits or preferential discounts. [ISM guide](https://www.ismworld.org/globalassets/pub/docs/210-ethics-book.pdf)
- dcc-buy ethics part: ISM: a meal needs a business purpose, few and modest. [ISM guide](https://www.ismworld.org/globalassets/pub/docs/210-ethics-book.pdf)
- dcc-buy ethics part: ISM: avoid the appearance of a conflict of interest. [ISM guide](https://www.ismworld.org/globalassets/pub/docs/210-ethics-book.pdf)
- chg-vendors: SAP Ariba Intake Management is available worldwide. [Mar 2026](https://news.sap.com/2026/03/next-gen-sap-ariba-foundation-for-intelligent-procurement/)
- word fixed-price: Fixed price is the default for federal contracts. [EO 14402, 91 FR 24325](https://www.govinfo.gov/content/pkg/FR-2026-05-05/html/2026-08900.htm)

### dc-supply, demand, ie (5)

- dcc-supply, su-20, su-23: z is 1.65 at 95% and 2.33 at 99% cycle service level. [NC State](https://scm.ncsu.edu/scm-articles/article/safety-stock-analysis-inventory-management-models-a-tutorial)
- dcc-demand, su-25: Tracking signal between -4 and 4 is fine. [NC State](https://scm.ncsu.edu/scm-articles/article/measuring-forecast-accuracy-approaches-to-forecasting-a-tutorial)
- dcc-ie, fab-11, fab-18: A 3-sigma chart gives a false alarm about once in 370 points (NIST prints 371). [NIST](https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm)
- dcc-ie: With the Western Electric rules about once in 92 points. [NIST, 91.75](https://www.itl.nist.gov/div898/handbook/pmc/section3/pmc32.htm)
- pm-fab, word cleanroom: FED-STD-209E was canceled in 2001 and replaced by ISO 14644-1. [Nov 2001](https://everyspec.com/FED-STD/FED-STD-209E_NOTICE-1_21741/)

### ind-build (31)

- con-new, ind-38: Data center construction $105.186 billion a year in October 2026. [Dec 1, 2026](https://www.census.gov/construction/c30/pdf/privsa.pdf)
- con-new, ind-38: Up 93.9% in a year. [Dec 1, 2026](https://www.census.gov/construction/c30/pdf/privsa.pdf)
- ind-38: Private home building down 6.2%. [Dec 1, 2026](https://www.census.gov/construction/c30/pdf/privsa.pdf)
- ind-38: All construction down 1.1%, within the margin of error. [Dec 1, 2026](https://www.census.gov/construction/c30/current/index.html)
- con-money, ind-36: Builders and engineers net about 6% (5.94%). [Jan 2026](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/margin.html)
- con-money, word construction-backlog: Backlog 8.6 months; 11.2 with data center work, 8.1 without. [Dec 15, 2026](https://www.abc.org/News-Media/News-Releases/abcs-construction-backlog-indicator-rebounds-in-november-confidence-slips)
- con-new: Steel mill products up 38.9%, copper and brass mill shapes up 18.7%. [Dec 15, 2026](https://www.agc.org/news/2026/12/15/construction-input-costs-rise-115-november-2025-november-2026-despite-declines-october-diesel-fuel)
- con-new: Input costs up 11.5%. [Dec 15, 2026](https://www.agc.org/news/2026/12/15/construction-input-costs-rise-115-november-2025-november-2026-despite-declines-october-diesel-fuel)
- con-new: 40% of firms had raised bid prices because of tariffs. [Jan 8, 2026](https://www.agc.org/news/2026/01/08/contractors-have-dampened-expectations-2026-apart-data-centers-and-power-projects-amid-worries-about)
- con-new: Data centers +57, private offices -14 in the same survey. [Jan 8, 2026](https://www.agc.org/news/2026/01/08/contractors-have-dampened-expectations-2026-apart-data-centers-and-power-projects-amid-worries-about)
- con-new: 81% of firms with electrician openings had trouble. [Sep 3, 2026](https://www.agc.org/sites/default/files/users/user21902/2026%20Workforce%20Survey%20Analysis%20(4).pdf)
- con-new: Some equipment takes about 150 weeks (Deloitte, citing Reuters). [Nov 17, 2026](https://www.deloitte.com/us/en/insights/industry/engineering-and-construction/engineering-and-construction-industry-outlook.html)
- con-new: Owners buy the longest-lead items themselves. [Nov 17, 2026](https://www.deloitte.com/us/en/insights/industry/engineering-and-construction/engineering-and-construction-industry-outlook.html)
- con-rules: A federal court struck the 2023 widening of Davis-Bacon on June 24, 2026. [Jun 24, 2026](https://www.agc.org/news/2026/06/24/biden-era-effort-expand-davis-bacon-rules-beyond-construction-vacated-federal-court-after-agc-and)
- con-rules: Project labor agreements at $35 million and above. [FAR overhaul Part 36](https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-36)
- con-rules: OSHA heat rule: proposed August 30, 2024, still not final. [agenda: new proposal Dec 2026, final Oct 2027](https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=1218-AD39)
- con-rules: Virginia: a construction manager may do no more than 10% itself. [live text](https://law.lis.virginia.gov/vacode/title2.2/chapter43.1/section2.2-4382/)
- con-rules: Build America, Buy America: four kinds of goods, page updated June 4, 2026. [Jun 4, 2026](https://www.epa.gov/baba/build-america-buy-america-baba-act-overview)
- con-new: Loudoun: data centers need a special exception since March 18, 2025. [opened Dec 24, 2026](https://www.loudoun.gov/datacenterstandards)
- con-new: Digital Gateway rezonings void for a defective hearing notice, up to 37 data centers. [Mar 31, 2026](https://www.vacourts.gov/opinions/opncavwp/1584254.pdf)
- con-new: Dominion had signed for over 40 GW of data center requests by July 2025. [Dec 23, 2026](https://www.vacourts.gov/opinions/opnscvwp/1260277.pdf)
- con-new: 349,000 workers needed in 2026 and 456,000 in 2027. [Jan 15, 2026](https://www.abc.org/News-Media/News-Releases/abc-construction-industry-must-attract-349000-workers-in-2026-despite-macroeconomic-headwinds)
- con-new: A year earlier the forecast for 2026 was 499,000. [Jan 24, 2025](https://www.abc.org/News-Media/News-Releases/abc-construction-industry-must-attract-439000-workers-in-2025)
- con-rules: AACE 52R-06, 29R-03 and 141R-25 with their dates. [list opened Dec 24, 2026](https://www.pathlms.com/aace/courses/2928)
- con-new: M.C. Dean: $412.5 million and 1,950 jobs in Caroline County. [Oct 13, 2026](https://www.governor.virginia.gov/newsroom/news-releases/2026/october-releases/name-1124740-en.html)
- con-new: Transformers about 50 weeks in 2021 and 120 in 2024. [Apr 2, 2024](https://www.woodmac.com/news/opinion/supply-shortages-and-an-inflexible-market-give-rise-to-high-power-transformer-lead-times/)
- con-new: 128 weeks in Q2 2025, 143 for generator step-up units. [Sep 2025](https://www.powermag.com/wp-content/uploads/2026/01/making-the-connection-executive-summary-september-2025.pdf)
- word design-build: Over 47% of construction spending by 2028 (FMI, quoted by DBIA). [2026](https://dbia.org/what-is-design-build/)
- con-money: 9.74% net margin for the whole market. [Jan 2026](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/margin.html)
- con-new: 20% added price-sharing terms, 35% passed most or all tariff costs on, 11% absorbed them. [Jan 8, 2026](https://www.agc.org/news/2026/01/08/contractors-have-dampened-expectations-2026-apart-data-centers-and-power-projects-amid-worries-about)
- con-rules: AACE 17R-97 had an editorial revision on February 17, 2025. [list opened Dec 24, 2026](https://www.pathlms.com/aace/courses/2928)

### ind-gov (22)

- gov-money: Fairfax: real estate taxes about 65% of the General Fund. [FY2027 adopted](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf)
- gov-money: Fairfax: 105 positions fewer, 13,755 left. [FY2027 adopted](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf)
- gov-money: Fairfax: General Fund $5.97 billion, tax rate $1.12. [FY2027 adopted](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf)
- gov-new: Northern Virginia lost 12,400 federal jobs (13.1%). [FY2027 adopted](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf)
- gov-money: Loudoun: data center equipment tax $879.1 million of $3,218.2 million. [FY2027 adopted](https://www.loudoun.gov/DocumentCenter/View/221475/FY-2027-Adopted-Budget-Document)
- gov-money: Loudoun: about 40% with buildings and land. [FY2027 adopted](https://www.loudoun.gov/DocumentCenter/View/221475/FY-2027-Adopted-Budget-Document)
- gov-new: Loudoun paused data center votes on November 17, 2026, 33 applications. [Nov 18, 2026](https://www.loudoun.gov/m/newsflash/Home/Detail/10993)
- gov-rules: Virginia FOIA: 5 working days, 7 more on notice. [live text](https://law.lis.virginia.gov/vacode/title2.2/chapter37/section2.2-3704/)
- gov-rules: ADA web rule: April 26, 2027 and April 26, 2028. [28 CFR 35.200, Dec 22, 2026](https://www.ecfr.gov/api/versioner/v1/full/2026-12-22/title-28.xml?part=35&section=35.200)
- gov-rules: FedRAMP dates January 1 and June 11, 2027. [Jun 25, 2026](https://www.fedramp.gov/2026-06-25-propelling-change-fedramp-launches-consolidated-rules-for-2026/)
- gov-rules: CMMC Phase 2 suspended in July 2026. [CRS, Dec 18, 2026](https://www.everycrsreport.com/reports/IN12766.html)
- gov-new: Continuing resolution through March 19, 2027. [Dec 14, 2026](https://www.crfb.org/blogs/appropriations-watch-fy-2027)
- gov-new: Shutdown from October 1 to November 12, 2025, 43 days. [Jun 11, 2026](https://crfb.org/blogs/appropriations-watch-fy-2026)
- gov-new: DHS lapse from February 14 to April 30, 2026. [Jun 11, 2026](https://crfb.org/blogs/appropriations-watch-fy-2026)
- gov-new: Virginia order on data centers and AI (EO 22, September 2026). [Sep 18, 2026](https://www.governor.virginia.gov/media/governorvirginiagov/governor-of-virginia/pdf/eo/eo-22-establishing-va-data-center-accountability-and-ai-initiatives.pdf)
- gov-money: Fairfax: hearings April 14 to 16, mark-up April 28. [FY2027 adopted](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf)
- gov-money: Fairfax: one cent of the tax rate raises about $35.15 million. [FY2027 adopted](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf)
- gov-new: Fairfax: 13,300 lost jobs (13.9%) in an earlier section. [FY2027 adopted](https://www.fairfaxcounty.gov/budget/sites/budget/files/Assets/documents/fy2027/adopted/Overview.pdf)
- gov-money: Loudoun: revenue stabilization target of 10%. [FY2027 adopted](https://www.loudoun.gov/DocumentCenter/View/221475/FY-2027-Adopted-Budget-Document)
- gov-new: Loudoun expects its data center standards in summer 2027. [Nov 18, 2026](https://www.loudoun.gov/m/newsflash/Home/Detail/10993)
- gov-rules: Virginia FOIA: charges at actual cost. [live text](https://law.lis.virginia.gov/vacode/title2.2/chapter37/section2.2-3704/)
- gov-new: Partial shutdown January 31 to February 3, 2026. [Jun 11, 2026](https://crfb.org/blogs/appropriations-watch-fy-2026)

### ind-fedbuy (17)

- gi-fed-vehicles: September held about 19% of FY2025 contract obligations. [queried Dec 24, 2026](https://api.usaspending.gov/api/v2/search/spending_over_time/)
- gi-fed-vehicles: The last quarter held about 37%. [queried Dec 24, 2026](https://api.usaspending.gov/api/v2/search/spending_over_time/)
- gi-fed: FY2024: September 17.6%, last quarter 35.6%. [queried Dec 24, 2026](https://api.usaspending.gov/api/v2/search/spending_over_time/)
- mkt-onebrief-1: Order of $2,499,994, March 16, 2026 to March 15, 2027. [queried Dec 24, 2026](https://api.usaspending.gov/api/v2/awards/)
- mkt-onebrief-1: With options $7,462,493 to March 15, 2028. [queried Dec 24, 2026](https://api.usaspending.gov/api/v2/awards/)
- gi-fed: Shift5 F-16 order $9,591,642. [queried Dec 24, 2026](https://api.usaspending.gov/api/v2/awards/)
- gi-fed-vehicles: SHIELD: $151 billion ceiling, more than 2,400 holders, to December 28, 2035. [opened Dec 24, 2026](https://www.mda.mil/business/shield-idiq.html)
- gi-fed-vehicles: CIO-SP3 stopped new orders on October 29, 2026. [Jun 2026](https://nitaac.nih.gov/resources/news/important-reminder-nitaac-program-sunset-timeline)
- gi-fed-vehicles: HHS orders end by December 31, 2028. [Jun 2026](https://nitaac.nih.gov/resources/news/important-reminder-nitaac-program-sunset-timeline)
- gi-fed-vehicles: SEWP V runs to January 31, 2027, SEWP VI awarded. [opened Dec 24, 2026](https://www.sewp.nasa.gov/)
- gi-fed-vehicles: GSA contract vehicles on the list. [Nov 10, 2026](https://www.gsa.gov/technology/it-contract-vehicles-and-purchasing-programs/gwacs)
- gi-fed-vehicles: SBIR reauthorized through September 30, 2031. [15 USC 638](https://www.law.cornell.edu/uscode/text/15/638)
- gi-fed-vehicles: Phase III needs no further competition. [15 USC 638(r)](https://www.law.cornell.edu/uscode/text/15/638)
- gi-fed-vehicles: Severable services may cross fiscal years for up to one year. [41 USC 3902](https://www.law.cornell.edu/uscode/text/41/3902)
- gi-fed-vehicles: FAR overhaul: proposed rules of June 23 and September 18, 2026, none final. [Jun 25, 2026; Federal Register searched to Dec 23, 2026](https://www.whitehouse.gov/releases/2026/06/omb-advances-revolutionary-far-overhaul-with-formal-publication-of-regulatory-changes/)
- gi-fed-vehicles: FY2024 contract obligations of $740.5 billion. [queried Dec 24, 2026](https://api.usaspending.gov/api/v2/search/spending_over_time/)
- gi-fed-vehicles, word contract-vehicle: Shift5 holds a SeaPort-NxG contract. [queried Dec 24, 2026](https://api.usaspending.gov/api/v2/awards/)

### ind-tax (44)

- gi-tx-sales: Virginia: more than $100,000 or 200 or more sales. [opened Dec 24, 2026](https://www.tax.virginia.gov/remote-sellers-marketplace-facilitators-economic-nexus)
- word marketplace-facilitator: Selling only through marketplaces: generally no need to register. [same](https://www.tax.virginia.gov/remote-sellers-marketplace-facilitators-economic-nexus)
- gi-tx-sales: Virginia rates 5.3%, 6%, 6.3%, 7%; 6% in Northern Virginia. [same](https://www.tax.virginia.gov/retail-sales-and-use-tax)
- gi-tx-sales: 1% on groceries statewide. [same](https://www.tax.virginia.gov/retail-sales-and-use-tax)
- gi-tx-sales, gi-tx-01: Illinois counts only $100,000 since January 1, 2026. [FY 2026-12](https://tax.illinois.gov/research/publications/bulletins/fy-2026-12.html)
- gi-tx-sales: Illinois looks back 12 months. [FY 2026-12](https://tax.illinois.gov/research/publications/bulletins/fy-2026-12.html)
- gi-tx-sales: Kentucky dropped the 200-sale test on August 1, 2026. [Summer 2026](https://revenue.ky.gov/News/Publications/Sales%20Tax%20Newsletters/Sales%20Tax%20Facts%20-%20Summer%202026.pdf)
- gi-tx-sales: Kentucky: previous or current calendar year, $100,000. [Summer 2026](https://revenue.ky.gov/News/Publications/Sales%20Tax%20Newsletters/Sales%20Tax%20Facts%20-%20Summer%202026.pdf)
- gi-tx-sales: Wayfair, June 21, 2018, overruled Quill and National Bellas Hess. [2018](https://www.law.cornell.edu/supremecourt/text/17-494)
- word certified-service-provider: Avalara, Sovos and TaxCloud are certified. [opened Dec 24, 2026](https://www.streamlinedsalestax.org/certified-service-providers/certified-service-providers-about)
- word certified-service-provider: Free for sellers that qualify. [same](https://www.streamlinedsalestax.org/certified-service-providers/certified-service-providers-about)
- gi-tx-vat: EU: 3 euros of duty per item category since July 1, 2026. [Commission](https://taxation-customs.ec.europa.eu/news/guidance-and-legal-text-temporary-flat-fee-low-value-imports-which-will-apply-until-1-july-2028-2026-06-08_en)
- gi-tx-vat: Until July 1, 2028. [Commission](https://taxation-customs.ec.europa.eu/news/guidance-and-legal-text-temporary-flat-fee-low-value-imports-which-will-apply-until-1-july-2028-2026-06-08_en)
- gi-tx-vat: Five T-shirts 3 euros, a jacket and a watch 6 euros. [Commission example](https://taxation-customs.ec.europa.eu/news/guidance-and-legal-text-temporary-flat-fee-low-value-imports-which-will-apply-until-1-july-2028-2026-06-08_en)
- gi-tx-vat: 2 euros of handling fee per item since November 1, 2026. [Regulation (EU) 2026/2152, Oct 22, 2026](https://eur-lex.europa.eu/eli/reg_del/2026/2152/oj/eng)
- gi-tx-vat, word vat-one-stop-shop: Council agreed on November 9, 2026 to drop the 150 euro limit; not adopted yet. [Nov 9, 2026](https://taxation-customs.ec.europa.eu/news/commission-welcomes-council-agreement-removing-eur150-threshold-vat-import-one-stop-shop-2026-11-09_en)
- gi-tx-vat: It would apply from July 1, 2028, with marketplaces as deemed suppliers. [Nov 9, 2026](https://taxation-customs.ec.europa.eu/news/commission-welcomes-council-agreement-removing-eur150-threshold-vat-import-one-stop-shop-2026-11-09_en)
- gi-tx-vat: No VAT exemption for small imports since July 1, 2021. [Nov 9, 2026](https://taxation-customs.ec.europa.eu/news/commission-welcomes-council-agreement-removing-eur150-threshold-vat-import-one-stop-shop-2026-11-09_en)
- gi-tx-vat: UK duty on goods of 135 pounds or less from October 2028. [Jun 23, 2026](https://www.gov.uk/government/news/government-backs-high-street-with-acceleration-of-cheap-import-reforms-and-crackdown-on-dodgy-online-sellers)
- gi-tx-vat: 10,000 euro threshold for sales to EU consumers. [opened Dec 24, 2026](https://europa.eu/youreurope/business/finance-and-tax/vat/cross-border-vat/index_en.htm)
- gi-tx-vat, gi-tx-03: Reverse charge for a business buyer in another EU country. [opened Dec 24, 2026](https://europa.eu/youreurope/business/finance-and-tax/vat/cross-border-vat/index_en.htm)
- gi-tx-vat: EO 14388 kept the de minimis suspension on February 20, 2026. [91 FR 9433](https://www.govinfo.gov/content/pkg/FR-2026-02-25/html/2026-03829.htm)
- gi-tx-vat: The US exemption ends by law on July 1, 2027. [91 FR 37789](https://www.govinfo.gov/content/pkg/FR-2026-06-24/html/2026-12670.htm)
- gi-tx-einvoice: Germany: larger firms issue from January 1, 2027. [UStG 27(38)](https://www.gesetze-im-internet.de/ustg_1980/__27.html)
- gi-tx-einvoice: Germany: 800,000 euros of turnover, one more year. [UStG 27(38)](https://www.gesetze-im-internet.de/ustg_1980/__27.html)
- gi-tx-einvoice: Belgium: law on e-reporting published December 21, 2026. [Chamber file 56K1846](https://www.dekamer.be/kvvcr/showpage.cfm?section=/flwb&language=fr&cfm=/site/wwwcfm/flwb/flwbn.cfm?lang=F&legislat=56&dossierID=1846)
- gi-tx-einvoice: Belgium: in force January 1, 2028. [Chamber text](https://www.dekamer.be/FLWB/PDF/56/1846/56K1846003.pdf)
- gi-tx-einvoice: Croatia: VAT payers since January 1, 2026, others issue from January 1, 2027. [updated Apr 17, 2026](https://porezna-uprava.gov.hr/hr/izdavatelji-i-primatelji-eracuna-te-obveza-izdavanja-eracuna-azurirano-7-11-2025/8048)
- gi-tx-einvoice: Poland: receive since February 1, 2026, issue since February 1 or April 1, 2026. [Feb 6, 2026](https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/zakres-obowiazkowego-ksef/)
- gi-tx-einvoice: Poland: smallest sellers free until the end of 2026. [Feb 6, 2026](https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/zakres-obowiazkowego-ksef/)
- gi-tx-einvoice: Poland: fines from January 1, 2028. [Dz.U. 2026 poz. 1745, Dec 18, 2026](https://api.sejm.gov.pl/eli/acts/DU/2026/1745/text.pdf)
- gi-tx-einvoice: France: all receive since September 1, 2026. [minister, Aug 4, 2026](https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE16666.pdf)
- gi-tx-einvoice: France: small firms issue from September 1, 2027. [minister, Aug 4, 2026](https://www.assemblee-nationale.fr/dyn/17/questions/QANR5L17QE16666.pdf)
- word vida: ViDA dates April 14, 2025, July 1, 2030 and January 1, 2035. [opened Dec 24, 2026](https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en)
- word vida: Invoice within 10 days, no consent of the buyer needed. [Directive (EU) 2025/516](https://eur-lex.europa.eu/eli/dir/2025/516/oj/eng)
- word en-16931: 2026 edition: effect December 29, 2026, transition October 1, 2027 to September 30, 2028. [Decision (EU) 2026/2692](https://eur-lex.europa.eu/eli/dec_impl/2026/2692/oj)
- word factur-x: Factur-X 1.10 and ZUGFeRD 2.6, published December 8, 2026, for January 4, 2027. [FNFE-MPE](https://fnfe-mpe.org/factur-x/factur-x_en/)
- gi-tx-einvoice: France takes BASIC WL only until September 1, 2027. [FNFE-MPE](https://fnfe-mpe.org/factur-x/factur-x_en/)
- gi-tx-04: Rule BR-CO-15: total with VAT = total without VAT + VAT. [Peppol](https://docs.peppol.eu/poacc/billing/3.0/rules/ubl-tc434/BR-CO-15/)
- gi-tx-06: Global-e is merchant of record and exporter of record. [Nov 16, 2026](https://s3.global-e.com/policies/shopify/ww-merchant-terms-v3.html)
- gi-tx-06: The shopper is the importer of record. [Nov 16, 2026](https://s3.global-e.com/policies/shopify/ww-merchant-terms-v3.html)
- gi-tx-vat: The merchant pays for chargebacks. [Nov 16, 2026](https://s3.global-e.com/policies/shopify/ww-merchant-terms-v3.html)
- gi-tx-vat, gi-tx-03: Check the buyer in VIES before a reverse charge. [opened Dec 24, 2026](https://europa.eu/youreurope/business/finance-and-tax/vat/cross-border-vat/index_en.htm)
- gi-tx-vat: Global-e guarantees the duty amount. [Nov 16, 2026; when a carrier under its contract delivers](https://s3.global-e.com/policies/shopify/ww-merchant-terms-v3.html)

### Numbers and quiz keys

About 110 worked numbers recomputed by script, all right: dcc-supply, dcc-mrp, dcc-demand, dcc-ie, dcc-freight, dcc-case, pm-fab, gi-sh-tms, gi-tx-sales, gi-tx-vat, the su, fab, dcc-c, dcc-m and gi quizzes that calculate, and the tasks dcc-m01, m02, m04, m05, m06, r01, r02, j02, w01, w03, pm-j01 and c05 to c11. I read the 135 quizzes of the 12 topics with their explanations and found no wrong key. The only note to a wrong option that is itself imprecise is in ind-11 (error 8).

Text added or changed after the last review (changes.txt) was read for all my items: mostly moved or renamed text, and the new facts in it are right.

Correction to my earlier working notes: they called the Loudoun details (Route 28 Tax District, September 15, 2026) missing. The site has them in interview/industry-dc.js:197 and q/industry.js:282 and 286.

## 4. Not checked

- **ind-build:** The pages of Woolpert, NOAA, ENR, Forbes, Procore, nPlan and ACHR News, the critical chain source, and the 2025 tariff steps of March 12, 2025.
- **ind-gov:** CJIS 6.1, OMB memo M-25-21, "more than 260,000 federal employees left in 2025", the OneGov prices, and the justice and victim services figures.
- **ind-tax:** The Streamlined agreement's 90-day rule, the Italian SdI code, the Mexican CFDI, the Sovos page, and the German rule on MINIMUM and BASIC WL.
- **trade-risk:** What Exiger says about its product, and the customs guidance for importers of June 2026.
- **vendors:** The Agilent posting, CIPS, and the Energy Department page on UPS.
- **ie and fab:** The text of ISO 14644 (paid), and the pages of ASML, Cornell, MIT, LEI and IBM.
- **demand:** The sources of the ARIMA part. Its worked numbers are recomputed.
- **All topics:** I did not open every source link to see that it still loads, and I did not judge the career advice, the sample stories or the salary ranges.

## 5. Counts

| | Number |
|---|---|
| Statements compared with a source opened now | 253 |
| Right | 237 |
| Wrong | 1 |
| Outdated | 4 |
| Imprecise or incomplete | 11 |
| Not confirmed (not in the total) | 12 |
| Worked numbers recomputed (not in the total) | about 110 |

One line in section 3 is one statement; a few lines hold two or three numbers from the same source. An error that stands in several places counts once.

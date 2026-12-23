# Drug codes, PBMs and payment integrity: working note (key health-pharmacy-pi, 2026-12-23)

Working note of one writer in the session "gaps-health-risk". The draft is `S/drafts/health-pharmacy-pi.json` (S is the session's scratch folder), which the coordinator renders into the site. Subject: `hc-payment` (Medicare claims, drug claims and payment checks).

## What the draft holds

| Section | Title | Tag | Roles |
|---|---|---|---|
| `ghr-drug-claims` | Drug codes and pharmacy claims: NDC, HCPCS and reversals | More important | data-ai more, solutions less |
| `ghr-pbm` | What a pharmacy benefit manager (PBM) does | Less important | data-ai, analyst, solutions: all less |
| `ghr-payment-integrity` | Payment integrity: DRG and APC audits, COB, subrogation and the EOB | More important | solutions more, data-ai less, support less |

- Questions: `ghr-13` to `ghr-21` (3 for each section). `ghr-22` to `ghr-24` are unused.
- Terms (17, none of them on the site before): `ndc`, `hcpcs`, `j-code`, `ncpdp-reversal`, `claim-adjudication`, `pbm`, `manufacturer-rebate`, `spread-pricing`, `formulary`, `wac-awp` (one card for both), `nadac`, `ms-drg`, `apc`, `coordination-of-benefits`, `subrogation`, `eob`, `carc-rarc`.

## Cards and postings read

- `career-data/interview-prep/evio-associate-ai-software-engineer.md` (#49) and its posting `career-data/jds/049-2026-12-18_evio_associate-ai-software-engineer.md`: tools that give drug reference and pricing information "including sources and effective dates"; the card's technical round expects an endpoint that returns the price in effect on a date [inferred from the posting].
- `career-data/interview-prep/evio-software-engineer-aws-python.md` (#186) and its posting `career-data/jds/186-2026-12-23_evio_software-engineer-aws-python.md`: healthcare claims data (HL7, medical claims, Rx claims) is required; the card's SQL and Python round expects a question on pharmacy claims with reversals [inferred from the posting].
- `career-data/interview-prep/machinify-migration-discovery-analyst.md` (#128) and its posting `career-data/jds/128-2026-12-22_machinify_migration-discovery-analyst.md`: the posting prefers experience in payment integrity and claims auditing (DRG, APC); the card's round "Domain words: claims and payment integrity (More important)" cites a 2025 Performant interview that asked how to read an EOB and about common claim denials [candidate report]. The card also warns that the job data lists the office as Dallas, on site; the posting is open, so it still counts for More important.
- `career-data/interview-prep/rvo-health-data-analyst.md` (#50): Optum Perks draws on the price deals of Optum Rx, a PBM.
- `career-data/interview-prep/solera-health-client-success-manager.md` (#170): "what a PBM does" is listed among insurance basics still missing; the posting does not name PBMs.
- `career-data/interview-prep/canvas-medical-technical-support-specialist.md` (#101): the posting asks for familiarity with medical billing, so the EOB and denial code part of the payment integrity section is tagged Less important for support.
- Site texts read first: `ind-health` (topics "Healthcare money: who pays whom, and the key numbers" and "How health data moves: codes, networks and 2027 APIs"), `health` (the paragraph on the 837, the 835 and the NCPDP standard), and all term cards (no card for any of the 17 terms; `cpt-code`, `x12-transactions`, `prior-authorization`, `hipaa`, `sql-lag-lead` and `scd-type-2` exist and are linked in `see`).

## Sources (URL, date, the fact each supports)

### Drug codes and pharmacy claims

- https://www.govinfo.gov/content/pkg/FR-2026-03-05/html/2026-04368.htm (FDA final rule, published 2026-03-05): the NDC is a 10-digit, three-segment number in 4-4-2, 5-3-2 or 5-4-1; FDA assigns the labeler code and ultimately each NDC; the HIPAA 11-digit form is 5-4-2, made with a leading zero; the new format is 12 digits, 6-4-2, effective March 7, 2033, with a 3-year transition; converted codes are "the same NDC with different formats"; changing the HIPAA code set is outside FDA's authority.
- https://www.fda.gov/drugs/electronic-drug-registration-and-listing-system-edrls/national-drug-code-format (content current 2026-07-08): FDA keeps assigning 10-digit NDCs until the rule takes effect; labels with a 10-digit NDC after March 7, 2036 may face regulatory action.
- https://www.fda.gov/drugs/drug-approvals-and-databases/national-drug-code-directory (content current 2026-03-04): the directory is updated daily.
- https://www.law.cornell.edu/cfr/text/45/162.1002 (read 2026-12-23): HIPAA code sets: NDC for drugs and biologics in retail pharmacy transactions; HCPCS for other items "with the exception of drugs and biologics".
- https://www.law.cornell.edu/cfr/text/45/162.1102 (read 2026-12-23): NCPDP D.0 for retail pharmacy claims through August 14, 2027; D.0 or F6 until April 14, 2028; F6 only after that.
- https://www.cms.gov/medicare/coding-billing/healthcare-common-procedure-system (modified 2026-10-02): Level I is the AMA's CPT; CMS keeps Level II, one letter and four digits; drug applications are due each quarter; a January 2027 update file is listed.
- https://www.cms.gov/files/document/jw-modifier-jz-modifier-policy-hcpcs-codes.pdf (read 2026-12-23): J1745 "Injection, infliximab, excludes biosimilar, 10 mg"; Q5103 is Inflectra.
- https://www.cms.gov/medicare/payment/part-b-drugs/discarded-drugs (modified 2026-12-03): JW for discarded amounts, billed with the administered amount; JZ attests none was discarded; Medicare pays both up to the labeled amount; maker refunds under section 1847A(h) of more than $173 million for 2023 and 2024 quarters.
- https://www.cms.gov/medicare/payment/part-b-drugs/asp-pricing-files (modified 2026-12-22): quarterly payment limit files and NDC to HCPCS crosswalks; the January 2027 files are dated December 22, 2026.
- https://www.law.cornell.edu/uscode/text/42/1395w-3a (read 2026-12-23): Part B pays 106% of ASP; ASP nets volume, prompt pay and cash discounts, chargebacks and rebates; WAC is the maker's list price to wholesalers or direct purchasers before discounts; the definition of a billing unit.
- https://www.medicare.gov/coverage/prescription-drugs-outpatient (read 2026-12-23): Part B usually covers drugs you would not give yourself, such as most injected and infused drugs given by a licensed provider; Part D covers many drugs Part B does not; up to 20% coinsurance for Part B drugs.
- https://dmas.virginia.gov/media/sc3n5cdq/virginia-medicaid-ncpdp-version-d0-claim-bil.pdf (dated 2023-12-27): B1 claim billing, B2 reversal, B3 rebill; response status P (paid) and D (duplicate of paid); the reversal request fields (provider ID, date of service, cardholder ID, prescription number, product ID, fill number with 0 for the original and 1 to 99 for refills); pricing fields 505-F5, 506-F6, 507-F7 and 509-F9. The sheet names a vendor contact person; nothing from that is used.
- https://www.medicaid.gov/medicaid/prescription-drugs/retail-price-survey (updated 2026-10-01): NADAC averages invoice prices from a monthly survey of retail pharmacies; the file is updated weekly; states may use NADAC to meet the actual acquisition cost rule; methodology effective December 2024.
- https://data.medicaid.gov/api/1/metastore/schemas/data-dictionary/items/de58d5ec-4515-494e-ae3f-620200f72989 (read 2026-12-23): NADAC fields, including ndc, nadac_per_unit, effective_date, pricing_unit and as_of_date; there is no end date field.
- https://www.medicaid.gov/medicaid-chip-program-information/by-topics/prescription-drugs/ful-nadac-downloads/nadacmethodology.pdf (effective December 2024): how an effective date carries forward or changes; AWP as an inflated benchmark in OIG's findings.

### What a PBM does

- https://www.law.cornell.edu/supremecourt/text/18-540 (decided 2020-12-10): the pharmacy checks with the PBM for coverage and copay; the PBM pays the pharmacy less the copay; the plan pays the PBM; PBMs set pharmacy rates by MAC lists.
- https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol4/xml/CFR-2025-title42-vol4-sec447-512.xml (2025 edition): Medicaid payment limit for brand drugs: the lower of actual acquisition cost plus a professional dispensing fee, or usual and customary charges.
- https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol3/xml/CFR-2025-title42-vol3-sec423-120.xml (2025 edition): the Part D pharmacy and therapeutics committee (a majority practicing doctors or pharmacists, at least one independent of each), at least two drugs in each category and class, and its review of utilization tools.
- https://www.ftc.gov/news-events/news/press-releases/2024/07/ftc-releases-interim-staff-report-prescription-drug-middlemen (2024-07-09): the three largest PBMs handled nearly 80% of about 6.6 billion prescriptions in 2023; rebates tied to limiting cheaper generics and biosimilars.
- https://www.ftc.gov/news-events/news/press-releases/2025/01/ftc-releases-second-interim-staff-report-prescription-drug-middlemen (2025-01-14): more than $7.3 billion of revenue from dispensing for more than estimated acquisition cost, 2017 to 2022; about $1.4 billion from spread pricing, which the FTC describes as billing plan sponsors more than the PBM pays pharmacies.
- https://www.ftc.gov/legal-library/browse/cases-proceedings/221-0114-caremark-rx-zinc-health-services-et-al-matter-insulin (last updated 2026-07-14): status pending; proposed orders with Express Scripts (2026-02-04) and Caremark (2026-07-14); the Optum part withdrawn from adjudication on 2026-06-12.
- https://www.ftc.gov/news-events/news/press-releases/2026/02/ftc-secures-landmark-settlement-express-scripts-lower-drug-costs-american-patients (2026-02-04): up to $7 billion lower out-of-pocket costs over 10 years; stop preferring high-WAC versions over identical low-WAC versions; delink maker pay from list prices; cost sharing based on net cost; a proposed order open for 30 days of comment.
- https://www.ftc.gov/news-events/news/press-releases/2026/07/ftc-secures-major-settlement-caremark-resolving-antitrust-case-against-second-drug-middleman (2026-07-14): up to $8.5 billion over 10 years plus up to $4.5 billion from point-of-sale rebates; no discrimination against low-WAC versions; delinking; the Optum case withdrawn to consider a proposed consent.
- https://www.ftc.gov/terms/pharmacy-benefits-managers-pbm (read 2026-12-23): the newest item was the August 5, 2026 Federal Register notice on the Caremark order; no final order listed; the insulin suit was filed September 20, 2024.
- https://www.govinfo.gov/app/details/PLAW-119publ75 (2026-02-03): Public Law 119-75, Consolidated Appropriations Act, 2026, H.R. 7148.
- https://www.govinfo.gov/content/pkg/FR-2026-11-02/html/2026-22306.htm (2026-11-02): the DOL rule is effective January 4, 2027 and applies to plan years beginning on or after July 1, 2027; the law amended ERISA 408(b)(2)(B) and added ERISA 726 reports and 408(b)(2)(C) pass-through of rebates, fees and other remuneration, both for plan years beginning on or after August 3, 2028.
- https://www.dol.gov/index.php/agencies/ebsa/about-ebsa/our-activities/resource-center/fact-sheets/pharmacy-benefit-manager-fee-disclosure-final-rule (October 2026): covers self-insured plans with 100 or more participants or offered by employers with 100 or more employees; disclosures include maker payments, spread compensation, pharmacy recoupment and price protection; semiannual reports; audit rights; the 408(b)(2)(B) amendments took effect February 3, 2026, with good-faith enforcement until the rule applies.
- https://www.dol.gov/index.php/newsroom/releases/ebsa/ebsa20261029 (2026-10-29): the release announcing the rule.
- https://www.govinfo.gov/content/pkg/FR-2026-10-20/html/2026-21420.htm (2026-10-20): CMS proposed rule for sections 6219, 6220 and 6224; section 6224 limits Part D PBM pay to bona fide service fees, "flat dollar amounts, reflective of fair market value", not tied to rebates, discounts, drug prices or formulary placement, from contract year 2028; annual PBM reports from July 1, 2028; comments due December 15, 2026.
- https://www.govinfo.gov/content/pkg/USCOURTS-ared-4_25-cv-00520/pdf/USCOURTS-ared-4_25-cv-00520-0.pdf (order filed 2025-07-28): Arkansas Act 624 (PBMs may not hold a permit for the retail sale of drugs in the state, effective January 1, 2026) is enjoined because it likely violates the Commerce Clause and is likely preempted by TRICARE. The order names state officials; none is named in the draft.
- https://litigationtracker.law.georgetown.edu/litigation/lewandowski-v-johnson-and-johnson/ (last updated 2026-09-07): the Johnson & Johnson case, D.N.J. 3:24-cv-00671, filed February 5, 2024; orders on motions to dismiss January 24, 2025 and November 26, 2025; judgment January 12, 2026; notice of appeal January 16, 2026. This is a university tracker that posts the court filings; its page does not state the grounds of the rulings, so the draft does not either. The case's own govinfo page (https://www.govinfo.gov/app/details/USCOURTS-njd-3_24-cv-00671) confirms the case and court.
- https://litigationtracker.law.georgetown.edu/litigation/navarro-et-al-v-wells-fargo-company/ (last updated 2026-10-09): the Wells Fargo case was dismissed for lack of standing; Eighth Circuit appeal 26-1620; notice of appeal April 3, 2026; briefing ongoing, reply brief October 8, 2026.
- https://www.evio.com/solutions (read 2026-12-23): Evio Compass runs algorithms across medical and pharmacy claims; contracts with makers (direct purchase, value-based); Evio Engage reports on rebates, warranties and outcome-related payments; the page does not mention PBMs.

### Payment integrity

- https://www.machinify.com/products/ (read 2026-12-23): Coordinate ("Update coverage overlaps"), Subrogate ("Recover from third-party liability"), Audit (chart review across DRG, inpatient, outpatient and itemized bills, before or after payment), Pay (edits and repricing in real time) and Pharmacy ("Avoid pharmacy overpayments").
- https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps/ms-drg-classifications-and-software (read 2026-12-23): payment per discharge by DRG; principal diagnosis, up to 24 other diagnoses and up to 25 procedures, and in a few DRGs age, sex and discharge status; FY 2027 version 44 in force October 1, 2026 to March 31, 2027, version 44.1 from April 1, 2027.
- https://www.cms.gov/icd10m/FY2027-fr-v44-fullcode-cms/fullcode_cms/P0396.html (FY 2027): the titles of DRGs 291, 292 and 293 (MDC 05, medical).
- https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/pim83c06.pdf (read 2026-12-23): Program Integrity Manual 6.5.3, DRG validation: diagnoses, procedures and discharge status on the claim must match the physician's description and the record.
- https://www.cms.gov/files/document/fy-2027-icd-10-cm-coding-guidelines.pdf (FY 2027, from 2026-10-01): guideline I.A.19: code assignment rests on the provider's diagnostic statement, not clinical criteria; query the provider when the record conflicts.
- https://oig.hhs.gov/oas/reports/region3/31700010.asp (2020-07-13): 173 of 200 sampled claims with severe malnutrition codes billed wrongly.
- https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol2/xml/CFR-2025-title42-vol2-sec412-2.xml (2025 edition): the 3-day payment window, 412.2(c)(5).
- https://www.law.cornell.edu/uscode/text/42/1395l (read 2026-12-23): subsection (t)(2)(B): groups of outpatient services "comparable clinically and with respect to the use of resources".
- https://www.govinfo.gov/content/pkg/FR-2026-11-06/html/2026-22739.htm (2026-11-06): CY 2027 OPPS final rule, effective January 1, 2027; conversion factor $99.970 ($98.011 without OQR); labor-related share 60%; weights scaled to APC 5012 = 1.00; OPD fee schedule increase 2.3%.
- https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits (modified 2026-12-03): PTP edits for wrong code pairs and MUEs for wrong units, updated each quarter.
- https://content.naic.org/sites/default/files/model-law-120.pdf (October 2013 edition): the order of benefit rules, the birthday rule by month and day, the same-birthday tie rule, longer coverage, equal sharing, and how a secondary plan pays (section 7).
- https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol2/xml/CFR-2025-title42-vol2-sec411-172.xml (2025 edition): Medicare secondary to the group health plan of an employer with 20 or more employees for an aged person or aged spouse covered through current employment.
- https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol2/xml/CFR-2025-title42-vol2-sec411-24.xml (2025 edition): recovery of conditional payments from primary payers and from those who received the payment; repayment within 60 days.
- https://www.cms.gov/medicare/coordination-benefits-recovery/overview (modified 2026-08-12): the MSP program keeps Medicare from paying first where another payer should.
- https://www.law.cornell.edu/supremecourt/text/11-1285 (2013-04-16) and https://www.law.cornell.edu/supremecourt/text/14-723 (2016-01-20): ERISA plan reimbursement terms control; no recovery from general assets once a settlement is spent on untraceable items.
- https://x12.org/codes/claim-adjustment-reason-codes, https://x12.org/codes/claim-adjustment-group-codes and https://x12.org/codes/remittance-advice-remark-codes (read 2026-12-23): CARC 1, 2, 3, 45, 96 and 97; group codes CO, OA, PI and PR; supplemental and Alert remark codes.
- https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol9/xml/CFR-2025-title29-vol9-sec2590-715-2719.xml (2025 edition): what a denial notice must contain.

Web searches: 12 in all for this key. No search was run after the restart; the remaining facts came from known pages fetched directly.

## Why each item has its tags

- `ghr-drug-claims`: More important for data-ai because both Evio postings make it core: #186 requires claims data and names Rx claims, and #49 builds drug pricing tools with sources and effective dates; each card's technical round expects a question on it (inferred from the posting, so the rounds are not reported). Less important for solutions because Machinify sells a Pharmacy product, but no round is known to test drug codes.
- `ghr-pbm`: Less important for all three roles. It is the business around Evio (#49, #186), RVO Health (#50) and Solera Health (#170), but no posting names PBMs and no round is known to test them.
- `ghr-payment-integrity`: More important for solutions because the Machinify card's process section has a More important round on these words, the posting prefers DRG and APC auditing, and a 2025 Performant interview asked about EOBs and denials (candidate report). Less important for data-ai (Evio #186 requires medical claims data, whose amounts and codes the section reads) and for support (Canvas Medical #101 asks for familiarity with medical billing).
- Questions: `ghr-13` (NDC 11-digit form, a definition with a trap on the 2033 format), `ghr-14` (price in force on the date of service, a trap) and `ghr-15` (netting a reversal, a calculation) carry data-ai more. `ghr-16` (spread, a calculation), `ghr-17` (rebates, a trap) and `ghr-18` (FTC insulin case as of December 2026) carry the PBM section's Less important tags. `ghr-19` (EOB amounts, a calculation) carries solutions more, data-ai less and support less; `ghr-20` (birthday rule, a trap) and `ghr-21` (DRG audit, what to check first) carry solutions more.
- Terms carry the tags of the section they belong to; `wac-awp` and `nadac` are More important for data-ai because #49's tools return prices with their source. `apc` is local because "APC" also names a fiber connector polish in the data center rack topic; `coordination-of-benefits` is local because "COB" often means close of business. The coordinator's checker found no clash with existing match words, and no sibling draft uses the same words.

## Numbers checked

All worked examples and quiz numbers were recomputed with node (`S/hpi/calc.js`):

- Drug claims example: $3.20 x 30 + $10.50 - $5.00 = $101.50; $2.90 x 30 + $10.50 - $5.00 = $92.50; net by date of service January $0.00, February $92.50, March $92.50, total $185.00; B1 only $286.50; by date sent January $101.50 and February minus $9.00.
- NDC: 12345-678-90 becomes 12345-0678-90 (11 digits); 1234-5678-90 becomes 01234-5678-90; the 12-digit form is 001234-5678-90.
- J1745: 350 mg is 35 units; four 100 mg vials leave 50 mg, 5 JW units.
- PBM example: spread $6.50, pass-through plan cost $4.50; rebate $150, plan share $135; coinsurance $100 on list and $70 on net.
- EOB example: allowed $1,240 = plan $750 + member $490 = billed $2,650 - write-off $1,410. Quiz `ghr-19`: plan $560, member $340, write-off $900.
- DRG illustration with made-up base rate $6,500 and weights 1.30 and 0.70: $8,450 and $4,550, a $3,900 difference. APC: $99.970 x 3.0 = $299.91; 0.60 x 299.91 x 1.10 = $197.94; 0.40 x 299.91 = $119.96; total $317.90.
- Quiz `ghr-15`: January net $45.00 (distractors $125.00, $123.00, $203.00); `ghr-16`: $6.50.

## Left out, and why

- A Medicaid spread pricing ban in the 2026 law: not confirmed (the enrolled bill text was cut off before that part, and neither federal rule mentions it).
- "100 percent" rebate pass-through: the DOL rule says rebates, fees and other remuneration must be passed through, not a percentage, so the draft gives no figure.
- Real FY 2027 DRG weights (Table 5 is a download): the DRG example uses made-up weights, labeled so.
- The CY 2027 general drug packaging threshold, comprehensive APCs and status indicator definitions: not found in the parts of the rule read.
- ESRD coordination periods and the MSP rule for disabled people: left to the health-exchange writer, whose draft has a `medicare-secondary-payer` card (linked from `coordination-of-benefits`).
- The FTC's final orders and an Optum settlement: none listed as of the FTC page read on 2026-12-23; the draft says the orders were proposed.
- What happened to the Arkansas case after the injunction: not confirmed, so not stated.
- The grounds of the Johnson & Johnson rulings: the tracker page does not give them.
- AWP's usual markup over WAC, rebates paid each quarter, the 14-day return-to-stock window for unclaimed fills, Medicaid's NDC rule for clinic drugs, and the column layout of the CMS crosswalk: no primary source read, so the draft does not state them.
- NCPDP's own pages returned 404; the transaction codes and fields come from the Virginia Medicaid payer sheet.
- Drug discount cards, employer plans and HSAs belong to `hc-plans` (linked), and Medicare Part A and B claims to the health-exchange writer, whose section the draft names by its draft title, "Medicare Part A and B claims and the CWF checks" (the brief called it "... and the Common Working File").

## Errors and problems found in existing site texts (not fixed)

- Term matching sends "CFR" and "CPT" to the Incoterms card. The `incoterms` card (`site/data/t/products.js`) has "CFR" (Cost and Freight) and "CPT" (Carriage Paid To) among its match words and is not local, while `cpt-code` is local to the topic `industry`. So "CFR" in a federal rule citation opens the Incoterms card wherever it is plain text, for example "29 CFR 1910.333" and "29 CFR 1926.416" in section `pm-dcbuild` (Data center construction programs), `site/data/guide/pm.js` line 4472. On the new `health-claims` pages, a plain "CPT" would also open the Incoterms card. A fix would be to make `incoterms` local to its topics (products, supply) or drop the two words from its match list. The draft avoids the problem by putting every CFR citation and the one CPT mention inside links.
- No factual errors found in the `ind-health` and `health` texts on these topics. The `ind-health` PBM paragraph is correct but short; the new PBM section links to it instead of repeating it.
- A scan of the draft against the site's match words also caught three words that would have opened the wrong card ("processor" opened the CPU card, "MSP" the managed service provider card, and "outlier" the statistics card); the draft was reworded.

## Notes for the coordinator

- The `hc-plans` link uses the name in `register-spec.js`: "Health plans, networks and the numbers behind them".
- The payment integrity title is the one in the brief; it has 11 words, one more than the format's 4 to 10.
- Every law-dependent part carries a "general information, not legal advice" line: the drug claims and PBM deep dives, the payment integrity deep dive, and questions `ghr-17` and `ghr-20`.

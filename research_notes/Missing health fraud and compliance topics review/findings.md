# Review of the health, fraud and compliance topics, 2026-12-23

What was reviewed: the 28 sections, 82 quiz questions and 120 term cards in `site/data/guide/gaps-health-risk.js`, `site/data/q/gaps-health-risk.js` and `site/data/t/gaps-health-risk.js`, with their research note `research/51-gaps-health-risk-2026-12-23.md`.

How: seven checkers opened the source behind each claim. A second person confirmed each correction against the source before it was applied. The last pass opened the sources of the second checkers' own additions again.

## Counts

| Part | Checked | Wrong | Outdated | Unsupported | Applied as proposed | Applied in other words | Left unconfirmed by the checkers |
|---|---|---|---|---|---|---|---|
| 1 | 200 | 5 | 2 | 3 | 13 | 4 | 1 |
| 2 | 215 | 1 | 1 | 3 | 5 | 3 | 4 |
| 3 | 290 | 10 | 4 | 2 | 40 | 7 | 4 |
| 4 | 180 | 7 | 4 | 2 | 19 | 5 | 4 |
| 5 | 195 | 1 | 1 | 7 | 26 | 5 | 7 |
| 6 | 253 | 17 | 14 | 0 | 53 | 10 | 5 |
| 7 | 284 | 7 | 1 | 1 | 15 | 4 | 7 |
| All | 1617 | 48 | 27 | 18 | 171 | 38 | 32 |

- Fixed: all 209 confirmed corrections, 32 of them added by the second checkers. None was kept back.
- The last pass made 42 more small text edits, for the same facts in other words, and added 17 sources.
- The last pass settled several of the 32 unconfirmed claims. The list of what remains is below.

## Every correction

Each line gives the section, question or term, the place, the reason and the source.

### Part 1

- `ghr-claim-rejects`, blocks[11].p (wrong): Chapter 1, section 80.3.1 rules out a remittance advice only for front-end returns; contractors return other unprocessable Part B claims through the remittance process. Source: https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c01.pdf
- `ghr-drug-claims`, blocks[17].ol[6] (wrong): The 2026 NADAC file repeats the same NDC and effective date in weekly rows, so LEAD over raw rows gave an end before the start in a SQLite test, and BETWEEN dropped every claim priced by the current row because its end was null. Source: https://data.medicaid.gov/api/1/datastore/query/fbb83258-11c7-47f5-8b18-5f8e79f7e704/0
- `nadac`, ex (wrong): The next row in the raw file is often the same price with the same effective date (NDC 00093505698 repeats 2025-12-17 in the January 7 and 14, 2026 rows). Source: https://data.medicaid.gov/api/1/datastore/query/fbb83258-11c7-47f5-8b18-5f8e79f7e704/0
- `ghr-medicare-ab`, blocks[23].ul[0] (wrong): Chapter 27, sections 20.3.3.2 to 20.3.3.7 have the contractor correct and resend the claim for 54, and return it to the provider for 51, 55 and 56. Source: https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c27.pdf
- `ghr-medicare-ab`, blocks[9].p (unsupported): The text reads as if FISS holds only Part A services, but Chapter 27 sends outpatient hospital bills through the same side. Source: https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c27.pdf
- `apc`, ex (unsupported): The 2027 final rule raises the 340B remedy cut from 0.5% to 2% for hospitals enrolled before 2018, so $317.90 is not what most hospitals get (HFMA's summary gives $98.011 for most hospitals). Source: https://www.govinfo.gov/content/pkg/FR-2026-11-06/html/2026-22739.htm ; https://www.hfma.org/wp-content/uploads/2026/11/510160-CY-2027-OPPS-ASC-Final-Rule-Summary.pdf
- `ghr-ccda`, blocks[20].ol[1] (unsupported): Canvas's help page says it saves usable codings and makes an unstructured coding for unknown systems, so a local code can still import there. Source: https://help.canvasmedical.com/articles/3692514885-ccda
- `ghr-ccda`, sources[14].title (outdated): Version 2.1 took effect on December 4, 2025; it still supports what the section says. Source: https://rce.sequoiaproject.org/wp-content/uploads/2025/12/QTF-2.1-Draft-12.04.25-clean1.pdf
- `ghr-ccda`, sources[14].url (outdated): The address points to version 2.0, which version 2.1 replaced. Source: https://rce.sequoiaproject.org/wp-content/uploads/2025/12/QTF-2.1-Draft-12.04.25-clean1.pdf
- `ghr-ccda`, sources[12].title (wrong): The page is dated October 26, 2026. Source: https://healthit.gov/resources/hti-5-final-rule-removals-or-revisions-of-certification-criteria/
- `ghr-02`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-30`, o[3] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-17`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-18`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-03`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-medicare-ab`, blocks[0].p (wrong, second check): Hospitals also bill Part B outpatient services on the 837I, and those claims run in FISS too, as the section's own step list says. Source: https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c27.pdf
- `ghr-32`, o[2] (length, second check): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet

### Part 2

- `ghr-payment-integrity`, blocks[3].ul[1] (wrong): CMS's FY 2027 Table 5 (final rule and correction notice) gives weights of 1.2685 for DRG 291 and 0.5462 for DRG 293, not 1.30 and 0.70, so both dollar amounts change (8,245.25 and 3,550.30). Source: https://www.cms.gov/files/zip/fy2027-ipps-fr-table-5.zip
- `ghr-payment-integrity`, blocks[8].p (unsupported): Machinify's page does not divide its products into prepay and postpay: it says Audit runs before or after payment, Subrogate works pre- and post-payment, and Coordinate and Pay each have a post-pay part. Source: https://www.machinify.com/products/
- `ghr-employer-plans`, blocks[11].p (outdated): Section 6702(c) of Public Law 119-75 widened the covered services from brokerage and consulting to services such as third-party administration, PBM services, wellness and disease management, and the Labor Department says the change took effect February 3, 2026. Source: https://www.govinfo.gov/content/pkg/PLAW-119publ75/html/PLAW-119publ75.htm
- `ghr-pbm`, blocks[12].p (unsupported): Section 6702 applies the pass-through to contracts entered into, renewed or extended on or after the effective date and leaves the term of a contract already in effect alone, which the old sentence does not say. Source: https://www.govinfo.gov/content/pkg/PLAW-119publ75/html/PLAW-119publ75.htm
- `taxonomy-code`, ex (unsupported): NUCC's download page dates version 26.1 July 1, 2026 without calling that an effective date, and HL7's page on the code set says a July release takes effect October 1. Source: https://www.nucc.org/index.php/code-sets-mainmenu-41/provider-taxonomy-mainmenu-40/csv-mainmenu-57
- `ghr-05`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: health-risk-2.json (option lengths computed)
- `ghr-33`, o[3] (length): Option length changed, so that the right answer is not the longest. Source: health-risk-2.json (option lengths computed)
- `ghr-35`, o[2] (length): Option length changed, so that the right answer is not the longest. Source: health-risk-2.json (option lengths computed)

### Part 3

- `ghr-network-provider`, trap: 90-day rule (outdated): Section 6220 of Public Law 119-75 (February 3, 2026) adds a 90-day verification rule for network Medicare Advantage plans from plan year 2028, so a flat "not a Medicare rule" is out of date. Source: https://www.govinfo.gov/content/pkg/PLAW-119publ75/html/PLAW-119publ75.htm
- `ghr-network-provider`, short answer p (wrong): 42 CFR 422.116(d)(4) counts beneficiaries residing in the county, not the plan's members, and the 90-day rule does not bind Medicare Advantage until plan year 2028. Source: https://www.ecfr.gov/current/title-42/section-422.116
- `ghr-network-provider`, points ul[1] (wrong): The rule measures beneficiaries residing in the county (CMS uses a sample census), not the plan's own members. Source: https://www.ecfr.gov/current/title-42/section-422.116
- `ghr-network-provider`, points ul[2] (wrong): Under 422.116(e)(2)(iii) the ratio does not apply to the other 13 facility types; their minimum is 1. Source: https://www.ecfr.gov/current/title-42/section-422.116
- `ghr-network-provider`, deep: time and distance p (wrong): The rule counts beneficiaries residing in the county, not plan members. Source: https://www.ecfr.gov/current/title-42/section-422.116
- `ghr-network-provider`, deep: time and distance p (wrong): Only the 29 provider types and acute inpatient hospitals use the ratio; the other 13 facility types need 1. Source: https://www.ecfr.gov/current/title-42/section-422.116
- `ghr-network-provider`, deep steps ol[3] (wrong): CMS tests the Medicare Advantage sample census of beneficiaries, not the plan's member list. Source: https://www.ecfr.gov/current/title-42/section-422.116
- `ghr-network-provider`, deep example ol[2] (wrong): The percentage test counts beneficiaries residing in the county. Source: https://www.ecfr.gov/current/title-42/section-422.116
- `ghr-network-provider`, deep: other markets p (outdated): As amended May 20, 2026, 45 CFR 156.230(a)(2) applies these standards only in states that CMS has not found to have an Effective Provider Access Review Program. Source: https://www.ecfr.gov/current/title-45/section-156.230
- `ghr-network-provider`, deep: provider directory p (outdated): The section leaves out the 2026 law; CMS proposed the detailed rule on October 20, 2026 (CMS-4214-P, comments closed December 15, 2026). Source: https://www.govinfo.gov/content/pkg/PLAW-119publ75/html/PLAW-119publ75.htm
- `ghr-network-provider`, deep: provider data p (unsupported): NUCC lists version 26.1 with the date 7/1/26 and says that cycle had no updates; it does not call that date an effective date. Source: https://www.nucc.org/
- `ghr-network-provider`, deep mistakes ul[1] (wrong): NUCC says the July 2026 cycle had no updates, so that version is a poor example of new codes. Source: https://www.nucc.org/
- `ghr-discount-cards`, deep example p (rule): The short form MAC opens the Medicare Administrative Contractor card here, because that card matches "MAC" and "MACs" in the health-claims topic (site/gloss.js). Source: https://www.sec.gov/Archives/edgar/data/1809519/000180951926000031/gdrx-20251231.htm
- `ghr-discount-cards`, deep table head[1] (rule): The short form MAC opens the Medicare Administrative Contractor card here, because that card matches "MAC" and "MACs" in the health-claims topic (site/gloss.js). The quote marks are part of the match, so that the words are found once. Source: https://www.sec.gov/Archives/edgar/data/1809519/000180951926000031/gdrx-20251231.htm
- `ghr-discount-cards`, deep table head[3] (rule): Keeps the wording the same once the short form MAC is removed. The quote marks are part of the match. Source: https://www.sec.gov/Archives/edgar/data/1809519/000180951926000031/gdrx-20251231.htm
- `ghr-discount-cards`, deep example ol[0] (rule): The short form MAC opens the Medicare Administrative Contractor card here, because that card matches "MAC" and "MACs" in the health-claims topic (site/gloss.js). Source: https://www.sec.gov/Archives/edgar/data/1809519/000180951926000031/gdrx-20251231.htm
- `ghr-discount-cards`, deep example ol[1] (rule): Keeps the wording the same once the short form MAC is removed. Source: https://www.sec.gov/Archives/edgar/data/1809519/000180951926000031/gdrx-20251231.htm
- `ghr-discount-cards`, deep example ol[2] (rule): Keeps the wording the same once the short form MAC is removed. Source: https://www.sec.gov/Archives/edgar/data/1809519/000180951926000031/gdrx-20251231.htm
- `ghr-hsa`, deep: two cousins p (outdated): The section gives 2027 HSA figures but only 2026 FSA figures; Rev. Proc. 2026-35 set the 2027 ones. Source: https://www.irs.gov/pub/irs-drop/rp-26-35.pdf
- `ghr-ltc-data`, deep: when assessments are due p (wrong): RAI Manual chapter 2 counts a comprehensive assessment's 14 submission days from the care plan completion date (V0200C2), not from the MDS completion date. Source: https://www.cms.gov/files/document/final-mds-3-0-rai-manual-v1-20-11-october-2026.pdf
- `ghr-ltc-data`, deep steps ol[2] (wrong): As written, the check flags comprehensive assessments that are on time, because their submission clock starts at care plan completion. Source: https://www.cms.gov/files/document/final-mds-3-0-rai-manual-v1-20-11-october-2026.pdf
- `ghr-fraud-types`, deep example ol[1] (arithmetic): Adding three separate rates gives the share with any of the three only if no application scores high for two; the report does not say that. Source: https://insight.sentilink.com/hubfs/Collateral/SentiLink_Fraud_Report_1H_2026.pdf
- `ghr-08`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c27.pdf
- `ghr-08`, o[1] (length): Option length changed, so that the right answer is not the longest. Source: https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c27.pdf
- `ghr-09`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c27.pdf
- `ghr-09`, o[1] (length): Option length changed, so that the right answer is not the longest. Source: https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c27.pdf
- `ghr-26`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://www.ecfr.gov/current/title-45/section-164.504
- `ghr-26`, o[1] (length): Option length changed, so that the right answer is not the longest. Source: https://www.ecfr.gov/current/title-45/section-164.504
- `ghr-37`, o[1] (length): Option length changed, so that the right answer is not the longest. Source: https://www.cms.gov/files/document/final-mds-3-0-rai-manual-v1-20-11-october-2026.pdf
- `ghr-27`, o[3] (length): Option length changed, so that the right answer is not the longest. Source: https://www.law.cornell.edu/uscode/text/29/1144
- `ghr-27`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://www.law.cornell.edu/uscode/text/29/1144
- `ghr-38`, o[3] (length): Option length changed, so that the right answer is not the longest. Source: https://www.cms.gov/files/document/final-mds-3-0-rai-manual-v1-20-11-october-2026.pdf
- `ghr-38`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://www.cms.gov/files/document/final-mds-3-0-rai-manual-v1-20-11-october-2026.pdf
- `ghr-28`, o[1] (length): Option length changed, so that the right answer is not the longest. Source: https://www.sec.gov/Archives/edgar/data/1809519/000180951926000031/gdrx-20251231.htm
- `ghr-28`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://www.sec.gov/Archives/edgar/data/1809519/000180951926000031/gdrx-20251231.htm
- `ghr-45`, o[3] (length): Option length changed, so that the right answer is not the longest. Source: https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm
- `ghr-45`, o[2] (length): Option length changed, so that the right answer is not the longest. Source: https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm
- `ghr-45`, s (unsupported): The cited page is a job posting for a Head of Fraud Intelligence; it does not support the interval, and the NIST handbook page gives the Wilson method used. Source: https://www.itl.nist.gov/div898/handbook/prc/section2/prc241.htm
- `ghr-fraud-types`, deep example p (wrong, second check): The report's appendix computes the identity theft and synthetic rates as the sum of fraud probabilities over all applications, and only the first-party rate as the share above a score threshold. Source: https://insight.sentilink.com/hubfs/Collateral/SentiLink_Fraud_Report_1H_2026.pdf
- `ghr-fraud-types`, deep mistakes ul[1] (wrong, second check): Same reason: two of the three rates are averages of fraud probabilities, not shares of high-risk scores. Source: https://insight.sentilink.com/hubfs/Collateral/SentiLink_Fraud_Report_1H_2026.pdf
- `ghr-fraud-types`, deep table row[3] (arithmetic, second check): The three rates can count one application twice, so the total is a ceiling. Source: https://insight.sentilink.com/hubfs/Collateral/SentiLink_Fraud_Report_1H_2026.pdf
- `ghr-network-provider`, followups ul[1] (wrong, second check): 42 CFR 422.116(a)(3)(i) and (e)(1) say at least one beneficiary, from the MA Medicare Sample Census, not a plan member. Source: https://www.ecfr.gov/current/title-42/section-422.116
- `ghr-network-provider`, trap: any listed provider (wrong, second check): The rule says at least one beneficiary. Source: https://www.ecfr.gov/current/title-42/section-422.116
- `ghr-network-provider`, deep steps ol[2] (wrong, second check): The test for counting a provider uses beneficiaries, not plan members. Source: https://www.ecfr.gov/current/title-42/section-422.116
- `ghr-network-provider`, deep: time and distance p (wrong, second check): The limits in Table 1 are right, but they apply to beneficiaries in the county. Source: https://www.ecfr.gov/current/title-42/section-422.116
- `ghr-network-provider`, sources[11].title (wrong, second check): NUCC makes July versions effective on October 1; July 1 is the release date. Source: https://nucc.org/index.php/code-sets-mainmenu-41/provider-taxonomy-mainmenu-40/more-information-mainmenu-55/102-when-is-the-code-list-published
- `ghr-ltc-data`, check[2].a (wrong, second check): For comprehensive assessments the 14 submission days start at care plan completion. Source: https://www.cms.gov/files/document/final-mds-3-0-rai-manual-v1-20-11-october-2026.pdf

### Part 4

- `third-party-fraud`, short (wrong): SentiLink splits synthetic fraud into first-party and third-party, and 93% of the high-risk synthetic applications it could classify were first-party: the applicant's own identity with a different SSN. Source: https://insight.sentilink.com/hubfs/Collateral/SentiLink_Fraud_Report_1H_2026.pdf
- `third-party-fraud`, ex (wrong): The 0.62% is right, but it covers all synthetic fraud, which is mostly first-party, so it is not an example of third-party fraud. Source: https://insight.sentilink.com/hubfs/Collateral/SentiLink_Fraud_Report_1H_2026.pdf
- `third-party-fraud`, vs (wrong): The OCC card handbook says synthetic fraud blurs first-party and third-party fraud, and SentiLink's report puts most of it on the first-party side. Source: https://insight.sentilink.com/hubfs/Collateral/SentiLink_Fraud_Report_1H_2026.pdf
- `ghr-id-checks`, blocks[20].ol[2] (wrong): SentiLink's report says a first-party synthetic applicant could confirm identity with a real driver's license and still give a fake SSN, so a document check misses the most common kind. Source: https://insight.sentilink.com/hubfs/Collateral/SentiLink_Fraud_Report_1H_2026.pdf
- `ghr-id-checks`, check[0].a (wrong): Same error as step 3: a photo ID does not test the SSN. Source: https://insight.sentilink.com/hubfs/Collateral/SentiLink_Fraud_Report_1H_2026.pdf
- `ghr-id-checks`, blocks[10].p (outdated): The notice describes this as how the service responds today, and says OMB already approved the change; SSA's August 29, 2025 notice (2025-16598) says the same. Source: https://www.govinfo.gov/content/pkg/FR-2026-03-23/html/2026-05600.htm
- `ghr-id-checks`, sources[2].why (outdated): The notice lists the mismatch detail as part of the current response. Source: https://www.govinfo.gov/content/pkg/FR-2026-03-23/html/2026-05600.htm
- `ghr-43`, e (outdated): The cited notice says the yes or no comes with details on which elements do not align. Source: https://www.govinfo.gov/content/pkg/FR-2026-03-23/html/2026-05600.htm
- `ghr-id-checks`, blocks[20].ol[5] (wrong): Step 2 of FAQ 5 (updated September 9, 2026) sorts the hit by type of target; it does not ask whether US law reaches the activity. Source: https://ofac.treasury.gov/faqs/5
- `ghr-id-checks`, blocks[6].trap (unsupported): FAQ 5 weighs all the details together and says very few similarities may mean no valid match; it does not let one differing field settle it. Source: https://ofac.treasury.gov/faqs/5
- `ghr-ks-gini`, blocks[18].p (wrong): KS is not an average: it describes the separation at a single point, as the section itself says. Source: https://www.federalreserve.gov/boarddocs/rptcongress/creditscore/creditscore.pdf
- `ghr-fraud-review`, blocks[12].p (outdated): The handbook names both the ALLL and the ACL, and the rest of this section already uses the current name, allowance for credit losses. Source: https://www.occ.treas.gov/publications-and-resources/publications/comptrollers-handbook/files/retail-lending/pub-ch-retail-lending.pdf
- `ghr-id-checks`, blocks[21].p (unsupported): The price page applies $1,000 of credits every month first, so the bills would be $79,000 and $3,000; the $76,000 difference stays the same. Source: https://www.socure.com/pricing
- `ghr-40`, o[1] (length): Option length changed, so that the right answer is not the longest. Source: computed from the packet
- `ghr-46`, o[1] (length): Option length changed, so that the right answer is not the longest. Source: computed from the packet
- `ghr-57`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: computed from the packet
- `ghr-41`, o[2] (length): Option length changed, so that the right answer is not the longest. Source: computed from the packet
- `ghr-47`, o[2] (length): Option length changed, so that the right answer is not the longest. Source: computed from the packet
- `ghr-58`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: computed from the packet
- `ghr-59`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: computed from the packet
- `ghr-43`, o[3] (length): Option length changed, so that the right answer is not the longest. Source: computed from the packet
- `ghr-60`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: computed from the packet
- `ghr-id-checks`, blocks[1].ul[0] (wrong, second check): The bank rule, 31 CFR 1020.220(a)(2)(ii), says within a reasonable time after the account is opened. The words before or after are in the broker-dealer rule, 31 CFR 1023.220. The section's own deep dive and source note already say after. Source: https://www.ecfr.gov/current/title-31/section-1020.220
- `ghr-id-checks`, sources[9].why (wrong, second check): Goes with the change to step 6: step 2 of FAQ 5 sorts hits by type of target. Source: https://ofac.treasury.gov/faqs/5

### Part 5

- `ghr-44`, o[1] (length): Option length changed, so that the right answer is not the longest. Source: https://ofac.treasury.gov/faqs/5
- `ghr-44`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://ofac.treasury.gov/faqs/5
- `ghr-55`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://www.sentilink.com/resources/blog/what-goes-into-a-sentilink-retrostudy
- `ghr-55`, o[2] (length): Option length changed, so that the right answer is not the longest. Source: https://www.sentilink.com/resources/blog/what-goes-into-a-sentilink-retrostudy
- `ghr-55`, e (unsupported): The blog gives another reason: a rank-ordered table compares models without depending on either vendor's threshold choice. Source: https://www.sentilink.com/resources/blog/what-goes-into-a-sentilink-retrostudy
- `ghr-65`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201
- `ghr-65`, e (length): Option length changed, so that the right answer is not the longest. Source: https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201
- `ghr-74`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://www.law.cornell.edu/cfr/text/17/240.17a-4
- `ghr-74`, o[1] (length): Option length changed, so that the right answer is not the longest. Source: https://www.law.cornell.edu/cfr/text/17/240.17a-4
- `ghr-85`, o[2] (length): Option length changed, so that the right answer is not the longest. Source: https://www.law.cornell.edu/cfr/text/32/170.21
- `ghr-85`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://www.law.cornell.edu/cfr/text/32/170.21
- `ghr-75`, o[1] (length): Option length changed, so that the right answer is not the longest. Source: https://www.sec.gov/newsroom/press-releases/2022-187
- `ghr-75`, e (length): Option length changed, so that the right answer is not the longest. Source: https://www.sec.gov/newsroom/press-releases/2022-187
- `ghr-86`, o[1] (length): Option length changed, so that the right answer is not the longest. Source: https://www.law.cornell.edu/cfr/text/32/170.17
- `ghr-86`, o[3] (length): Option length changed, so that the right answer is not the longest. Source: https://www.law.cornell.edu/cfr/text/32/170.18
- `ghr-67`, o[1] (length): Option length changed, so that the right answer is not the longest. Source: https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201
- `ghr-76`, o[2] (length): Option length changed, so that the right answer is not the longest. Source: https://www.sec.gov/files/34-107098-fact-sheet.pdf
- `ghr-87`, o[3] (length): Option length changed, so that the right answer is not the longest. Source: https://www.law.cornell.edu/cfr/text/32/170.8
- `pci-dss`, ex (outdated): Version 4.0.1, which the card calls current, says non-console access and exempts accounts that use only phishing-resistant authentication; "all access" is the v4.0 wording. The PCI council's own PDF refused automated reading, so the wording comes from two sites that reproduce v4.0.1; the council's blog confirms the exemption. Source: https://withpci.com/requirements/8/8.4/8.4.2
- `ghr-audit-data`, check[2].a (unsupported): The help page lists two conditions for Finalize Import: every account mapped, and "Yes, I've reviewed" clicked. Source: https://help.fieldguide.io/en/articles/9648336-set-up-a-trial-balance-sheet
- `ghr-audit-data`, blocks[9].p (unsupported): The help page lists two conditions, not one. Source: https://help.fieldguide.io/en/articles/9648336-set-up-a-trial-balance-sheet
- `ghr-audit-data`, blocks[10].p (unsupported): The page marks Control Activity as required only if it exists in the sheet. Source: https://help.fieldguide.io/en/articles/7207218-import-a-sheet
- `risk-and-control-matrix`, ex (unsupported): The page marks Control Activity as required only if it exists in the sheet. Source: https://help.fieldguide.io/en/articles/7207218-import-a-sheet
- `ghr-audit-data`, blocks[1].ul[2] (unsupported): Fieldguide's page says a control mapped to several sections takes several rows, so a control can appear more than once. Source: https://help.fieldguide.io/en/articles/7207218-import-a-sheet
- `ghr-sox-itgc`, blocks[18].ol[3] (wrong): The control being tested is an approved ticket before release, and the section itself counts a late approval as an exception, so a ticket written up to a day later would fail again. Source: the packet itself: ghr-sox-itgc blocks[7].trap and blocks[16].p
- `ediscovery`, ex (unsupported): Rule 34(b)(2)(E) sets this default only when the request does not specify a form. Source: https://www.law.cornell.edu/rules/frcp/rule_34
- `ghr-retro-study`, check[0].a (rule): The answer has 31 words and the limit for a check answer is 30; the numbers are right. Source: computed
- `hitrust-r2`, vs (outdated, second check): CSF v11.9, released September 24, 2026, raised the e1 baseline from 43 to 44 requirement statements; the i1 stays at 182. Source: https://hitrustalliance.net/advisories/haa-2026-005-csf-version-11.9.0-release
- `ghr-76`, e (length, second check): Option length changed, so that the right answer is not the longest. Source: https://www.sec.gov/files/34-107098-fact-sheet.pdf
- `ghr-75`, e (unsupported, second check): Rule 17a-4(f)(2)(v) accepts a backup system or other redundancy capabilities. Source: https://www.law.cornell.edu/cfr/text/17/240.17a-4
- `poam`, ex (unsupported, second check): 32 CFR 170.21(a)(2)(iii) bars six named requirements, such as PE.L2-3.10.4, and question ghr-85 tests that. Source: https://www.law.cornell.edu/cfr/text/32/170.21

### Part 6

- `ghr-fedramp`, blocks[1].ul[2] (outdated): FedRAMP decided in notice NTC-0004 (February 25, 2026) not to use a separate Validated label; its 2026 definitions and the Marketplace use FedRAMP Certified for both types, and only an older brand page still shows the split. Source: https://www.fedramp.gov/notices/0004/
- `ghr-fedramp`, blocks[16].ol[0] (outdated): FedRAMP decided in notice NTC-0004 (February 25, 2026) not to use a separate Validated label; its 2026 definitions and the Marketplace use FedRAMP Certified for both types, and only an older brand page still shows the split. Source: https://www.fedramp.gov/notices/0004/
- `ghr-fedramp`, check[1].q (outdated): FedRAMP decided in notice NTC-0004 (February 25, 2026) not to use a separate Validated label; its 2026 definitions and the Marketplace use FedRAMP Certified for both types, and only an older brand page still shows the split. Source: https://www.fedramp.gov/notices/0004/
- `ghr-fedramp`, check[1].a (outdated): FedRAMP decided in notice NTC-0004 (February 25, 2026) not to use a separate Validated label; its 2026 definitions and the Marketplace use FedRAMP Certified for both types, and only an older brand page still shows the split. Source: https://www.fedramp.gov/notices/0004/
- `ghr-fedramp`, sources[3].title (outdated): The cited brand page still shows the dropped Certified and Validated split; the notice is FedRAMP's decision on the label. Source: https://www.fedramp.gov/notices/0004/
- `ghr-fedramp`, sources[3].url (outdated): Goes with the new title of sources[3]. Source: https://www.fedramp.gov/notices/0004/
- `ghr-fedramp`, sources[3].why (outdated): Goes with the new title of sources[3]. Source: https://www.fedramp.gov/notices/0004/
- `fedramp-20x`, short (outdated): FedRAMP decided in notice NTC-0004 (February 25, 2026) not to use a separate Validated label; its 2026 definitions and the Marketplace use FedRAMP Certified for both types, and only an older brand page still shows the split. Source: https://www.fedramp.gov/2026/definitions/
- `fedramp-20x`, vs (outdated): FedRAMP decided in notice NTC-0004 (February 25, 2026) not to use a separate Validated label; its 2026 definitions and the Marketplace use FedRAMP Certified for both types, and only an older brand page still shows the split. Source: https://www.fedramp.gov/2026/providers/start/type/
- `fedramp-20x`, match[3] (outdated): The spelling is a label that FedRAMP dropped, so no current text should use it. Source: https://www.fedramp.gov/notices/0004/
- `ghr-fedramp`, blocks[1].ul[1] (wrong): FedRAMP tells agencies not to treat classes as one-for-one replacements for impact levels, because a class describes assurance information and not breach impact. Source: https://www.fedramp.gov/2026/agencies/use/classes/
- `ghr-fedramp`, check[0].a (wrong): FedRAMP tells agencies not to treat classes as one-for-one replacements for Low, Moderate and High. Source: https://www.fedramp.gov/2026/agencies/use/classes/
- `ghr-fedramp`, blocks[9].p (wrong): The scope rule also includes resources likely to affect the confidentiality, integrity or availability of the data, even if they never hold it. Source: https://www.fedramp.gov/2026/reference/minimum-assessment-scope/
- `authorization-boundary`, short (wrong): FedRAMP defines anything not fully inside the scope as a third-party information resource, so those services are documented and are not certified with the offering. Source: https://www.fedramp.gov/2026/definitions/
- `ghr-fedramp`, blocks[1].ul[4] (wrong): The clause says the United States or outlying areas, such as Puerto Rico and Guam. Source: https://www.ecfr.gov/current/title-48/section-252.239-7010
- `ghr-fedramp`, check[2].a (wrong): The clause says the United States or outlying areas. Source: https://www.ecfr.gov/current/title-48/section-252.239-7010
- `ghr-fedramp`, blocks[18].p (outdated): On May 4, 2026 FedRAMP changed all impact level designations on the Marketplace to classes A to D. Source: https://www.fedramp.gov/changelog/
- `ghr-fedramp`, blocks[22].ul[1] (outdated): On May 4, 2026 FedRAMP changed all impact level designations on the Marketplace to classes A to D. Source: https://www.fedramp.gov/changelog/
- `ghr-pci-dss`, blocks[6].trap (wrong): The Council says an entity can use compensating controls for some system components and the customized approach for others to meet the same requirement. Source: https://blog.pcisecuritystandards.org/pci-dss-v4-0-compensating-controls-vs-customized-approach
- `customized-approach`, vs (wrong): The Council allows both for one requirement when they cover different system components. Source: https://blog.pcisecuritystandards.org/pci-dss-v4-0-compensating-controls-vs-customized-approach
- `ghr-pci-dss`, blocks[12].p (wrong): The Council's own list of v4.0.1 changes includes these two changes to what is required, not only wording fixes. Source: https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1
- `ghr-pci-dss`, check[2].a (wrong): Requirement 12.5.2.1 sets a six-month cycle for service providers, and one of the four clients in the worked example is a service provider. Source: https://listings.pcisecuritystandards.org/documents/PCI-DSS-v4-0-SAQ-D-Service-Provider.pdf
- `ghr-pci-dss`, blocks[15].ol[0] (wrong): Requirement 12.5.2.1 sets a six-month cycle for service providers. Source: https://listings.pcisecuritystandards.org/documents/PCI-DSS-v4-0-SAQ-D-Service-Provider.pdf
- `cardholder-data-environment`, test (wrong): Requirement 11.4.6 sets a six-month cycle for service providers. Source: https://listings.pcisecuritystandards.org/documents/PCI-DSS-v4-0-SAQ-D-Service-Provider.pdf
- `ghr-79`, e (outdated): SAQ A v4.0 belongs to a retired version; the January 2025 SAQ A replaced it, dropped 6.4.3, 11.6.1 and 12.3.1, and added a criterion about script attacks. Source: https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a
- `ghr-cmmc`, blocks[15].p (wrong): 32 CFR 170.9(b)(3) says participating staff include the CMMC Assessment Team and the quality assurance individual. Source: https://www.ecfr.gov/current/title-32/part-170
- `ghr-hitrust`, blocks[1].ul[2] (wrong): Criteria 13.9.1 and 13.9.2 apply CAPs to all three assessment types, and a weak requirement that misses one of the criteria is a gap, not a CAP. Source: https://hitrustalliance.net/hubfs/Website/PDF%20Downloads/Final%20-%20HITRUST%20Assessment%20Handbook%20v1.2.pdf
- `ghr-comms-records`, blocks[9].p (wrong): Paragraph (f)(2)(v) accepts a backup recordkeeping system or other redundancy capabilities. Source: https://www.law.cornell.edu/cfr/text/17/240.17a-4
- `ghr-comms-records`, check[0].a (wrong): Paragraph (f)(2)(v) accepts a backup recordkeeping system or other redundancy capabilities. Source: https://www.law.cornell.edu/cfr/text/17/240.17a-4
- `ghr-comms-records`, blocks[17].ol[3] (wrong): Rule 4511(b) itself sets the 6-year default for FINRA records that have no other period; the old words say the reverse. Source: https://www.finra.org/rules-guidance/rulebooks/finra-rules/4511
- `ghr-68`, e (outdated): A newer edition of the manual is out, and section 640 of Volume 2 (June 2026) covers what a type 2 report shows. Source: https://www.gao.gov/assets/gao-26-107706.pdf
- `ghr-79`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-88`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-88`, o[2] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-89`, o[2] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-89`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-69`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-70`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-81`, o[3] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-81`, o[1] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-82`, o[1] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-82`, o[3] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-72`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-72`, o[3] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-83`, o[3] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-92`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-92`, o[2] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-80`, o[2] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-71`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-71`, w[0] (length): Option length changed, so that the right answer is not the longest. Source: computed: option lengths in the packet
- `ghr-pci-dss`, blocks[1].ul[0] (outdated, second check): Version 4.0.1 reworded requirement 8.4.2 to cover all non-console access into the CDE. Source: https://commerce.uwo.ca/documentation/PCI-DSS-v4-0-to-v4-0-1-Summary-of-Changes-r1-1.pdf
- `ghr-pci-dss`, blocks[12].p (outdated, second check): Version 4.0.1 reworded requirement 8.4.2 to cover all non-console access into the CDE. Source: https://commerce.uwo.ca/documentation/PCI-DSS-v4-0-to-v4-0-1-Summary-of-Changes-r1-1.pdf
- `ghr-pci-dss`, check[0].a (outdated, second check): Version 4.0.1 reworded requirement 8.4.2 to cover all non-console access into the CDE. Source: https://commerce.uwo.ca/documentation/PCI-DSS-v4-0-to-v4-0-1-Summary-of-Changes-r1-1.pdf
- `ghr-fedramp`, check[0].q (wrong, second check): The old question says that classes match impact levels, which the new answer denies. Source: https://www.fedramp.gov/2026/agencies/use/classes/
- `ghr-fedramp`, blocks[0].p (outdated, second check): The Marketplace lists a class, not a level, since May 4, 2026. Source: https://www.fedramp.gov/changelog/
- `ghr-fedramp`, blocks[21].p (outdated, second check): The Marketplace lists a class, not a level, since May 4, 2026. Source: https://www.fedramp.gov/changelog/
- `ghr-88`, q (outdated, second check): The Marketplace shows the label Class C (Moderate). Source: https://www.fedramp.gov/marketplace/products/F1301251880/
- `ghr-comms-records`, blocks[14].p (wrong, second check): The proposed rule text also requires a list of approved platforms, retention of what is detected and training at least once a year. Source: https://www.federalregister.gov/documents/2026/12/14/2026-25395/off-channel-communications-safe-harbor-for-investment-advisers-broker-dealers-security-based-swap
- `ghr-comms-records`, blocks[17].ol[6] (wrong, second check): The step calls these the conditions of the proposal, but it left out the yearly training and the platform list. Source: https://www.federalregister.gov/documents/2026/12/14/2026-25395/off-channel-communications-safe-harbor-for-investment-advisers-broker-dealers-security-based-swap
- `ghr-comms-records`, blocks[17].ol[2] (wrong, second check): Paragraph (f)(2)(v) accepts a backup system or other redundancy capabilities. Source: https://www.law.cornell.edu/cfr/text/17/240.17a-4
- `ghr-cmmc`, blocks[0].p (wrong, second check): A C3PAO may assess once the Accreditation Body has authorized it; ISO accreditation can follow within 27 months. Source: https://www.ecfr.gov/current/title-32/part-170
- `ghr-hitrust`, blocks[10].p (unsupported, second check): The two HITRUST sources disagree, so the text must say so. Source: https://hitrustalliance.net/hubfs/Website/PDF%20Downloads/Final%20-%20HITRUST%20Assessment%20Handbook%20v1.2.pdf
- `ghr-79`, s (outdated, second check): The link opens the SAQ A of a retired version; the Council post says who SAQ A is for and gives the new version. Source: https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a

### Part 7

- `ghr-consumer-health`, blocks[11].p (wrong): NRS 603A.550 makes a violation a deceptive trade practice with no private right of action, and NRS 598.0999 lets the Commissioner of Consumer Affairs, the Director, a district attorney or the Attorney General bring the action, so the Attorney General is not the only enforcer. Source: https://www.leg.state.nv.us/NRS/NRS-598.html
- `ghr-consumer-health`, check[1].a (wrong): Same error as in the deep dive: Nevada's deceptive trade practice law also lets the Commissioner, the Director and district attorneys act. Source: https://www.leg.state.nv.us/NRS/NRS-598.html
- `ghr-employee-privacy`, blocks[24].ol[1] (wrong): Paragraph 21 of the judgment rests on the works agreement's limit and the employer's silence; the dummy data point was the employee's argument, and the court said real data can be allowed when dummy data is not enough. Source: https://www.bundesarbeitsgericht.de/entscheidung/8-azr-209-21/
- `ghr-employee-privacy`, check[0].a (wrong): The court did not decide that fake data would have been enough; it held the extra fields were not necessary because they went beyond the works agreement. Source: https://www.bundesarbeitsgericht.de/entscheidung/8-azr-209-21/
- `ghr-employee-privacy`, blocks[15].p (wrong): Article 5(1) asks for a manner that allows an informed negotiation, for example in the vacancy notice, before the interview or otherwise, so before the interview is an example and not the deadline. Source: https://eur-lex.europa.eu/eli/dir/2023/970/oj
- `ghr-employee-privacy`, blocks[14].p (outdated): The Attorney General's letter of December 11, 2026 says the rules take effect on January 14, 2027 and that his office takes no enforcement action for the first three months after the effective date. Source: https://coag.gov/app/uploads/2026/12/2026.12.11-ADMT-Chatbot-Cover-Letter_.pdf
- `ghr-consumer-health`, blocks[10].p (unsupported): RCW 19.373.030(1)(b)(ii) also allows sharing without consent when it is necessary for the product or service the person asked for; the text gives the exception only for collecting. Source: https://app.leg.wa.gov/RCW/default.aspx?cite=19.373&full=true
- `ghr-84`, w[2] (wrong): Criterion 12.2.1 also allows inheritance from a complete validated-only report that is not certified, within one year of the report date. Source: https://hitrustalliance.net/hubfs/Website/PDF%20Downloads/Final%20-%20HITRUST%20Assessment%20Handbook%20v1.2.pdf
- `ghr-employee-privacy`, blocks[17].p (wrong): The posting lists familiarity with employing people in several countries, EOR models included, as a bonus and not as a requirement. Source: https://remowork.life/jobs/6b248362cbcfdbb8a05141c0/people-engineer-ai-engineer-for-hr
- `ghr-73`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://pcaobus.org/oversight/standards/auditing-standards/details/AS1105
- `ghr-84`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://hitrustalliance.net/hubfs/Website/PDF%20Downloads/Final%20-%20HITRUST%20Assessment%20Handbook%20v1.2.pdf
- `ghr-93`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://www.edpb.europa.eu/documents/guideline/guidelines-052020-on-consent-under-regulation-2016679_en
- `ghr-95`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://www.gesetze-im-internet.de/englisch_betrvg/englisch_betrvg.html
- `ghr-94`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://eur-lex.europa.eu/eli/dir/2023/970/oj
- `ghr-96`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://www.atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy
- `ghr-97`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-318
- `ghr-98`, o[0] (length): Option length changed, so that the right answer is not the longest. Source: https://developers.google.com/tag-platform/tag-manager/server-side/intro
- `ghr-employee-privacy`, blocks[14].p (outdated, second check): The state withdrew the May 15 proposal on June 2, 2026 and published a revised proposal in the Illinois Register of December 18, 2026. Source: https://natlawreview.com/article/illinois-postpones-proposed-regulations-ai-employment
- `ghr-employee-privacy`, sources[20].why (outdated, second check): The Flinn Report shows only the first proposal, which was withdrawn on June 2, 2026. Source: https://natlawreview.com/article/illinois-postpones-proposed-regulations-ai-employment

### Last pass: the same facts in other words, and claims settled

- `ghr-pbm`: maximum allowable cost is written out, because the short form MAC opens the card for Medicare contractors. Source: `site/gloss.js`.
- `ghr-pbm`: the state's appeal on Arkansas Act 624 is named, pending in July 2026, with no ruling found. Source: https://www.mintz.com/insights-center/viewpoints/2146/2026-07-07-state-regulation-pbms-subject-robust-legal-challenges
- `ghr-medicare-ab` and `medicare-shared-systems`: FISS serves institutions, not only Part A. Source: https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c27.pdf
- `ghr-network-provider`, `ghr-31` and `network-adequacy`: beneficiaries instead of members in four more places, and the 90-day rule is tied to commercial plans. Source: https://www.ecfr.gov/current/title-42/section-422.116
- `ghr-ltc-data`: the key point on submission dates names the care plan date. Source: https://www.cms.gov/files/document/final-mds-3-0-rai-manual-v1-20-11-october-2026.pdf
- `ghr-fraud-types`: the key point says a synthetic identity can be first-party or third-party fraud, and a source note says estimated attempts. Source: https://insight.sentilink.com/hubfs/Collateral/SentiLink_Fraud_Report_1H_2026.pdf
- `ghr-id-checks`: no newer eCBSV fee schedule was found. Source: https://www.govinfo.gov/content/pkg/FR-2026-03-23/html/2026-05600.htm
- `chart-of-accounts-mapping`: the import also needs a person to confirm the review. Source: https://help.fieldguide.io/en/articles/9648336-set-up-a-trial-balance-sheet
- `ghr-comms-records` and `ghr-75`: other redundancy is accepted besides a backup, and the Rule 34 form is a default. Sources: https://www.law.cornell.edu/cfr/text/17/240.17a-4 and https://www.law.cornell.edu/rules/frcp/rule_34
- `ghr-pci-dss` and `ghr-81`: one trap was shortened to 40 words, and SAQ A v4.0 is marked as replaced. Source: https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a
- `ghr-hitrust`: the short answer gives 44 requirements for the e1. Source: https://hitrustalliance.net/advisories/haa-2026-005-csf-version-11.9.0-release
- `ghr-cmmc` and `ghr-86`: the pause no longer rests on a page that could not be opened. Sources: https://www.ecfr.gov/current/title-32/part-170 and the class deviation already cited in the section
- `ghr-fedramp`: one more place uses the label Class C (Moderate). Source: https://www.fedramp.gov/changelog/
- `ghr-employee-privacy`: the text says that no ruling was found on the Latombe appeal. Source: https://eur-lex.europa.eu/legal-content/EN/ALL/?uri=CELEX:62025CN0703
- `ghr-ks-gini` and `ghr-68`: one word cut from the short answer to meet the limit, and one wrong option made longer.
- Settled without a change: Socure's price page shows December 12, 2026 as its update date (https://www.socure.com/pricing). The saved copy of the closed Fieldguide posting names the import work. The AICPA's list of what an illustrative SOC 3 holds has no test results (https://www.aicpa-cima.com/resources/download/illustrative-soc-3-r-report). The made-up score B gives an AUC of 0.9225 and a KS of 72.36 when recomputed from the band counts in the writer's working note. The FTC case page still lists both orders as proposed.

## What stays unconfirmed

1. `ghr-pbm`: whether the Eighth Circuit has ruled on Act 624 since July 2026. The text says no ruling was found.
2. `ghr-pbm`: that no FTC order was final in December 2026. The case page was last updated July 14, 2026 and shows the case as pending. The text dates the statement.
3. `ghr-id-checks`, `ecbsv`, `ghr-42`: the eCBSV fees for fiscal year 2027. The text limits the claim to fiscal year 2026.
4. `ghr-cmmc`: a restart date for Phase 2. None was found; a law firm's note of November 10, 2026 says none was announced. The DoD CIO's page refuses automated reading, and the text says to check it.
5. `ghr-employee-privacy`: a ruling in C-703/25 P. None was found, and the text says so.
6. `ghr-employee-privacy`: the text of the Illinois proposal of December 18, 2026. Only a news report was read, and the source line says so.
7. `ghr-soc-reports`, `soc-1-report`: Coinbase's custody page and blog refused automated reading in the review. Search extracts of the same pages repeat the claims. The source lines say how each was seen, and the text attributes the claim to Coinbase.
8. `ghr-hitrust`: that the TherapyNotes platform holds an r2. It was seen only in a search extract of the company's help center, and the text says to confirm it.
9. `ghr-soc-reports`, `ghr-audit-evidence`: the wording taken from GAO's Financial Audit Manual and from the HHS fact sheet. Both sites refused the review. The writer had read them.
10. The "Who asks this" blocks and the 2025 Performant interview: they rest on the employer cards and candidate reports, not on a public primary source. The text marks them as inferred or as candidate reports.

## Code that was not run

- The `LEAD()` method for NADAC prices was run in SQLite by the second checker, on 51 real rows for one NDC. The last pass did not run it again.
- The other steps are described in words; no code block was run in PostgreSQL or another server database.
- The pages were not opened in a browser in this last pass. The checks were the scripts below.

## Changes other files need

- `site/data/t/industry-fin.js`, term `synthetic-identity`: say that the data doesn't all belong to one real person, most often the applicant's own name and birth date with an SSN that isn't theirs. Source: SentiLink's report above.
- `site/data/interview/industry-fin.js`, about line 257: a bank collects the data before opening an account and verifies it within a reasonable time after. Source: https://www.ecfr.gov/current/title-31/section-1020.220
- `site/data/interview/hire-topics-1.js`, the Colorado sentence, about line 93: the Attorney General's office will not enforce the law for its first three months, and the lawsuit was dropped in December 2026. Sources: https://coag.gov/app/uploads/2026/12/2026.12.11-ADMT-Chatbot-Cover-Letter_.pdf and https://www.justice.gov/opa/pr/justice-department-secures-relief-colorados-algorithmic-discrimination-law
- `site/data/interview/hire-sources.js`, `doj_co` and `co_sb189`: add those two sources, and drop the note on the court order.
- `site/data/interview/industry-saas.js`, the Colorado row, about line 171: add the three months without enforcement. Same source.
- `research_notes/Missing health fraud and compliance topics/sec-frameworks.md`, line 57: Rev5 and 20x share one label, FedRAMP Certified. Source: https://www.fedramp.gov/notices/0004/
- `career-data/interview-prep/nice-product-solution-consultant.md`: keep training in the safe harbor conditions. Item 14 of the research note had called it an error; the proposed rule asks for it. Source: https://www.federalregister.gov/documents/2026/12/14/2026-25395/off-channel-communications-safe-harbor-for-investment-advisers-broker-dealers-security-based-swap

## Checks

Run on 2026-12-23, after the last edit: `node tools/study-modes.js` lists none of the 28 sections, `node check-data.js` found no problems, and `tests/serve-test.js` (58), `tests/plan-test.js` (46) and `tests/learn-test.js` (7) all passed. A script also checked the word limits, and that no right quiz option is longer than every wrong one.

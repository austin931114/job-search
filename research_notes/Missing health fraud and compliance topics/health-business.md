# health-business: working note (2026-12-23)

Key `health-business`, subject `hc-plans` ("Health plans and care data: employer plans, networks, HSAs and nursing homes"). The draft is `drafts/health-business.json` in the coordinator's scratch folder. Question ids ghr-25 to ghr-38, all used. The coordinator's `render.js --check` passed on the draft (2026-12-23), and all 46 source links answered with HTTP 200 the same day.

## What the draft holds

| Section id | Title | Tags |
| --- | --- | --- |
| ghr-employer-plans | Self-funded employer plans: stop-loss, ERISA and member data | solutions More important, bi-ae More important, analyst Less important, pm Less important |
| ghr-discount-cards | Drug discount cards: the money flow and per-fill metrics | analyst More important |
| ghr-network-provider | Network adequacy rules and provider directory data | pm More important, analyst Less important |
| ghr-hsa | Health savings accounts: who qualifies, limits and how providers earn | data-ai Less important |
| ghr-ltc-data | Nursing home data: census, MDS assessments and PDPM billing | analyst More important |

Questions: ghr-25 to ghr-27 (employer plans), ghr-28 to ghr-30 (discount cards), ghr-31 to ghr-33 (network adequacy and provider data), ghr-34 and ghr-35 (HSAs), ghr-36 to ghr-38 (nursing home data). The right answers sit in different positions; the quiz shuffles options anyway (`quiz.html`, line 349).

Terms added (17; none existed in `all-terms.txt` or in the other seven drafts when checked): stop-loss-insurance, administrative-services-only, third-party-administrator, plan-sponsor, summary-health-information, drug-discount-card, network-adequacy, provider-directory, npi (local), nppes, taxonomy-code, high-deductible-health-plan, health-savings-account, minimum-data-set, pdpm, hipps-code, nursing-home-census (local).

Match word choices:
- `npi` is local because `data/behavioral.js` uses NPI for new product introduction ("NPI/TIQ").
- `nursing-home-census` is local because 10 site texts use "census" in other senses.
- `stop-loss-insurance` leaves out "attachment point", because `data/guide/support-deploy.js` uses "ENI attachment points" for AWS network interfaces.
- `drug-discount-card` names `pbm` in `see`; that card comes from the health-pharmacy-pi draft.

Links from the sections: `ind-health` (all five, for the basics they already explain), `health` (de-identification, resident data), `gov` (small cell suppression), `metrics` (retention and LTV), `quality` (data checks), `sql`, `hire-offer` (the topic Comparing offers on one page), and `hc-payment` by the section title "What a pharmacy benefit manager (PBM) does", which matches the health-pharmacy-pi draft's `ghr-pbm`.

## Why each item has its tags

The tag rule: More important when a round of an open application tests it (from the card's process section) or the posting makes it the core of the job; Less important when only a posting names it or it is the employer's business.

- ghr-employer-plans, More important for solutions: Solera Health, Client Success Manager (#170, Applied). The card says the hiring manager round is likely to ask for a client engagement and outcomes report and how member data is protected, and its missing list names fully insured and self-funded employers, ASO, TPA, how plans and employers buy programs, pay-for-performance and what a self-funded employer may see (solera-health-client-success-manager.md).
- ghr-employer-plans, More important for bi-ae: Carrot, Business Intelligence Analytics Engineer (#55, Applied). Its cross-functional panel is expected to ask about reporting health data safely, including hiding small counts in reports employers see (carrot-bi-analytics-engineer.md).
- ghr-employer-plans, Less important for analyst and pm: Maven Clinic, Client Success Operations Manager (#172, Applied) has business operations as its second sheet and names benefits brokers as missing; Solera's second sheet is program management. Eligibility files and enrollment, which the Maven and Carrot cards also name, belong to another session, so the section mentions them only in passing.
- ghr-discount-cards, More important for analyst: RVO Health, Data Analyst (Optum Perks) (#50, Applied). The card's 15-minute version says how Optum Perks earns; the hiring manager round is likely to cover retention and LTV with revenue per fill as a follow-up; the executive round is likely to cover why prescription savings per user moved; the missing list names discount card economics (rvo-health-data-analyst.md).
- ghr-network-provider, More important for pm: Quest Analytics, Product Operations Manager (#200, Applied). The card expects the assessment, presentation or case round to test network adequacy, with time and distance, minimum counts, CMS reviews and provider data accuracy as follow-up topics, and lists network adequacy and provider data as missing (quest-analytics-product-operations-manager.md). Less important for analyst through the job's second sheet, business operations. Evio (#186) names claims data, not provider data, so data-ai is not tagged.
- ghr-hsa, Less important for data-ai: Optum, Associate AI/ML Engineer (#47) named HSAs and Optum Financial, but the posting has closed, so it cannot be More important (brief). Other postings that mention HSAs (for example #50 and #128) list them only among employee benefits.
- ghr-ltc-data, More important for analyst: PointClickCare, Database Analyst, Data Operations (SQL Server) (#157, Applied). The posting says the team keeps skilled nursing and senior living customers' data accurate and prefers long-term or post-acute care data; the card's More important list sends the owner to healthcare data for this, its rounds include a SQL test written from database diagrams, and its gap list says to learn resident, census, MDS and PDPM (pointclickcare-database-analyst-data-operations.md, and the saved posting in `career-data/jds/157-...`).

Questions take their section's tags, with three exceptions:
- ghr-25 (stop-loss calculation) leaves out bi-ae: Carrot's panel is about reporting data, not stop-loss.
- ghr-27 (ERISA and state law) is Less important for every role: the law is background, and no round is known to test it.
- ghr-38 (HIPPS structure) is Less important for analyst: the card asks for the words, and the code's layout is a level below that.

Terms take the tags of the section that uses them; `hipps-code` is Less important for analyst for the same reason as ghr-38.

## Sources read

All read 2026-12-23 unless noted. eCFR text came from the eCFR versioner API for 2026-12-15, because the eCFR web pages send automated readers to an unblock page.

Employer plans
- https://www.kff.org/health-costs/2026-employer-health-benefits-survey/ (KFF, 2026-10-22): 71% of covered workers in self-funded plans; 85% at firms of 200 or more, 25% at firms of 10 to 199; 38% of covered workers at the smaller firms in level-funded plans.
- https://www.govinfo.gov/content/pkg/FR-2012-05-01/pdf/2012-10441.pdf (Labor, HHS and Treasury request for information on stop-loss, 77 FR 25788, 2012-05-01; older source): attachment points; examples of $500,000 per person (specific) and 125% of expected claims (aggregate); self-insured plans not subject to state insurance law; stop-loss regulated by states. Used because the NAIC model act PDF refused automated access.
- https://www.dol.gov/general/topic/health-plans/erisa (DOL, undated): what ERISA requires; government and church plans not covered.
- https://www.law.cornell.edu/uscode/text/29/1144 (29 U.S.C. 1144): preemption, the saving clause, and the rule that a plan is not deemed an insurer.
- https://www.law.cornell.edu/uscode/text/29/1022 (29 U.S.C. 1022): the summary plan description.
- https://www.dol.gov/agencies/ebsa/employers-and-advisers/guidance/field-assistance-bulletins/2021-03 (FAB 2021-03, 2021-12-30): broker and consultant disclosure of $1,000 or more in direct or indirect pay, for contracts made, extended or renewed from 2021-12-27.
- https://www.ecfr.gov/current/title-45/section-164.504 (45 CFR 164.504, last amended 2013-01-25): definition of summary health information; (f)(1)(ii) and (iii) what a plan may give the sponsor; (f)(2) plan documents, certification, adequate separation, no employment use. 45 CFR 164.530(k) read too (the reduced duties of a fully insured plan that gets only summary and enrollment data); not cited.
- https://www.govinfo.gov/content/pkg/FR-2026-11-19/pdf/2026-23429.pdf (HIPAA Privacy Rule final rule, 91 FR 74848, 2026-11-19): its amendments touch 160.103, 164.501, 164.502, 164.506, 164.512, 164.514, 164.520, 164.524, 164.525 and 164.532, not 164.504.
- https://www.soleranetwork.com/employers and https://www.soleranetwork.com/health-plans (undated): programs reimbursed only when engagement and clinical outcome milestones are met. https://www.soleranetwork.com/ (home page): pay-for-performance wording; a Cancer Care Network launch dated 2026-10-08 (not used).
- https://www.soleranetwork.com/latest-news/personify-health-and-solera-health-partner (2026-06-23): pay-for-performance, claims-based model; 30-plus clinically validated programs.
- https://resdac.org/articles/cms-cell-size-suppression-policy (ResDAC for CMS, 2024-01-26): no cell from 1 to 10, and no cell that can be worked out from others.
- https://www.unitedhealthgroup.com/content/dam/UHG/PDF/investors/2025/UNH-Q4-2025-Form-10-K.pdf (UnitedHealth 10-K for 2025, auditor's report dated 2026-03-02): Optum Health sells to TPAs and stop-loss carriers among other payers (used in the TPA term). I could not find a count of self-funded members in it, so none is used.

Drug discount cards
- https://perks.optum.com/blog/how-do-prescription-discount-cards-work (undated): the pharmacy pays the card company for each use; not usable with insurance on the same fill; does not count toward the deductible or out-of-pocket maximum.
- https://perks.optum.com/help/how-to-use (undated): uses Optum Rx's negotiating; not insurance; insurance is cheaper most of the time.
- https://perks.optum.com/blog/drug/discount-card-pharmacy (update date not shown): around 18.6 million users, over $1.7 billion saved, over 64,000 pharmacies.
- https://www.sec.gov/Archives/edgar/data/1809519/000180951926000031/gdrx-20251231.htm (GoodRx 10-K for 2025, filed 2026-02-26): PBM contracts pay a percentage of pharmacy fees (often with a minimum per transaction) or a fixed fee per transaction, tiered by volume; revenue recognized when a prescription is filled with a code; some revenue from partner pharmacies; most use is for generics; the definition of Monthly Active Consumers and the quarterly values (2025: 6.4, 5.7, 5.4, 5.3 million; 2024: 6.7, 6.6, 6.5, 6.6 million); prescription transactions revenue $544.0 million in 2025 and $577.5 million in 2024, down 6%, mainly from a 14% drop in Monthly Active Consumers; total revenue $796.9 million.
- https://www.govinfo.gov/content/pkg/PLAW-115publ263/html/PLAW-115publ263.htm (Public Law 115-263, 2018-10-10): plans, insurers and their PBMs may not stop pharmacies from telling enrollees about a lower cash price. The law sets no later start date.

Network adequacy and provider data
- https://www.ecfr.gov/current/title-42/section-422.116 (last amended 2025-04-15, 90 FR 15910): county types and the CEAC density test (under 10 people per square mile); 29 provider and 14 facility types; time and distance tables (primary care 10/5, 15/10, 30/20, 40/30, 70/60 minutes and miles); the 90% and 85% thresholds; 10 point telehealth and certificate of need credits; providers must be within reach of at least one beneficiary and not telehealth-only to count; minimum number = ratio × beneficiaries required to cover / 1,000, rounded up; ratios (primary care 1.67, cardiology 0.27, acute inpatient 12.2 beds); HSD reference and Provider Supply files.
- https://www.ecfr.gov/current/title-45/section-156.230: marketplace time and distance (from plan years starting in 2023), wait times (from 2025), directories showing providers not taking new patients.
- https://www.ecfr.gov/current/title-42/section-438.68: Medicaid wait limits (10 business days for outpatient mental health and substance use, 15 for primary care and for OB/GYN) from rating periods starting on or after 2027-07-09; yearly secret shopper surveys of directories and waits from rating periods starting on or after 2028-07-09.
- https://www.law.cornell.edu/uscode/text/42/300gg-115: the No Surprises Act directory rules (90 days, removal, 2 business days, 1 business day) and in-network cost sharing after reliance on a wrong listing.
- https://www.ecfr.gov/current/title-42/section-422.120 (directory API updated within 30 days) and https://www.ecfr.gov/current/title-42/section-422.111 (paragraph (m): from plan years beginning 2026-01-01, send directory data to CMS, update within 30 days, attest yearly).
- https://www.cms.gov/files/document/mpf-provider-directory-implementation-office-hours-qa-09162026-final-pdf.pdf (CMS, 2026-09-16): directory data scheduled to go live on the 2027 Medicare Plan Finder on 2026-10-01.
- https://www.ecfr.gov/current/title-45/section-162.406, 162.408 and 162.410: 10 positions with a check digit and no meaning; never reissued; changes reported within 30 days.
- https://www.cms.gov/files/document/npi-fact-sheet.pdf (CMS, December 2024): Type 1 for individuals, one each; Type 2 for organizations, which may have several.
- https://www.cms.gov/Regulations-and-Guidance/Administrative-Simplification/NationalProvIdentStand/Downloads/NPIcheckdigit.pdf (CMS; older source): Luhn formula with prefix 80840; 123456789 gets check digit 3 (recomputed).
- https://download.cms.gov/nppes/NPI_Files.html: monthly full file (version 2, 2026-12-14, about 1,085 MB), weekly updates, deactivation file; version 1 unsupported since 2026-03-03.
- https://www.nucc.org/index.php/code-sets-mainmenu-41/provider-taxonomy-mainmenu-40 and the version 26.1 CSV (effective 2026-07-01): 10-character codes in three levels; 207Q00000X Family Medicine, 207RC0000X Internal Medicine, Cardiovascular Disease.
- https://www.cms.gov/Medicare/Health-Plans/ManagedCareMarketing/Downloads/Provider_Directory_Review_Industry_Report_Round_3_11-28-2018.pdf (CMS, 2018-11-28; older source, the latest round I found): 52 plans, 5,602 providers, 10,504 locations; 48.74% of locations with at least one error; of 5,271 errors, 39.61% a provider who should not be listed at that location, 26.43% at none of the locations shown, 13.09% a wrong phone number.
- https://questanalytics.com/ (undated): 90% of payers, 30+ federal and state regulatory agency partners including CMS, 7,000+ provider networks managed in the platform; Network Compliance, Data Integrity; the BetterDoctor provider portal for practitioners and large groups.
- https://questanalytics.com/how-we-help/qes/accuracy/ (undated): outreach, attestations and machine learning; a rolling 90-day outreach schedule; claims activity to find ghost providers; confidence scores for practitioner locations.

Health savings accounts
- https://www.irs.gov/pub/irs-drop/rp-25-19.pdf (Rev. Proc. 2025-19): 2026 limits $4,400 and $8,750; HDHP deductible at least $1,700 and $3,400; out-of-pocket at most $8,500 and $17,000.
- https://www.irs.gov/pub/irs-drop/rp-26-24.pdf (Rev. Proc. 2026-24): 2027 limits $4,500 and $9,000; deductible $1,750 and $3,500; out-of-pocket $8,700 and $17,400; direct primary care limit $150 and $300 a month.
- https://www.irs.gov/pub/irs-drop/n-26-05.pdf (Notice 2026-5; comments were due 2026-03-06): the Public Law 119-21 changes (telehealth relief permanent for plan years after 2024-12-31; bronze and catastrophic marketplace plans are HDHPs for months after 2025-12-31; direct primary care arrangements).
- https://www.irs.gov/publications/p969 (Publication 969 for 2025, page reviewed 2026-04-30): eligibility; the last-month rule and the testing period with its 10% additional tax; $1,000 extra from 55; the 20% additional tax and its exceptions; employer deposits free of employment taxes; FSA grace period and carryover; HRAs; limited-purpose arrangements.
- https://www.irs.gov/pub/irs-drop/rp-25-32.pdf (Rev. Proc. 2025-32): 2026 health FSA limit $3,400, carryover $680.
- https://www.irs.gov/taxtopics/tc751 (reviewed 2026-12-17): 6.2% Social Security and 1.45% Medicare for employees.
- https://www.sec.gov/Archives/edgar/data/1428336/000142833626000010/hqy-20260131.htm (HealthEquity 10-K for the year to 2026-01-31, filed 2026-03-17): revenue lines and what each is; 10.6 million HSAs; HSA cash $17,982 million and investments $18,482 million; largest HSA provider by accounts per a June 2025 industry report.
- The UnitedHealth 10-K listed under Employer plans: Optum Financial with Optum Bank, nearly 26 million consumer accounts and more than $27 billion under management at 2025-12-31; fees plus investment and interest income; $13.9 billion of HSA deposits; moved to Optum Insight on 2026-01-01.

Nursing home data
- https://www.cms.gov/files/document/final-mds-3-0-rai-manual-v1-20-11-october-2026.pdf (RAI Manual version 1.20.11, effective 2026-10-01): MDS for every resident in a certified bed; sections; ARD and look-back; OBRA and PPS schedules; the 5-Day window; the late assessment rule and its day 11 example ("unless an IPA is completed"; the ARD can be no earlier than the day the error was found); missed assessments; PDPM components and the per diem formula; HIPPS character tables (TC, SA, LBC1 and ND give C, A, K and D; indicator 1 for a 5-Day); the default rate; the 100th day of the SNF benefit.
- https://www.cms.gov/medicare/quality/nursing-home-improvement/resident-assessment-instrument-manual (modified 2026-12-01): version 1.20.11 in force; draft item sets v1.21.1 posted 2026-10-02 for 2027-10-01.
- https://www.cms.gov/medicare/payment/prospective-payment-systems/skilled-nursing-facility-snf/patient-driven-model (modified 2026-10-06): PDPM since 2019-10-01.
- https://www.cms.gov/medicare/medicare-fee-for-service-payment/snfpps/downloads/pdpm_fact_sheet_vpd_v3_508.pdf (2019-02-14; older source): the per diem factors.
- https://www.cms.gov/medicare/provider-enrollment-and-certification/certificationandcomplianc/downloads/usersguide.pdf (Five-Star Technical Users' Guide, September 2026): the daily MDS census method, the 150-day rule and why, the resident internal ID items, the MDS Census report, hours per resident day.
- https://data.cms.gov/quality-of-care/payroll-based-journal-daily-nurse-staffing (2026 second quarter file, updated 2026-10-28) and its dictionary: the field MDScensus; one Alabama facility had 52 residents on 2026-04-01 (facility not named).
- https://www.ecfr.gov/current/title-42/section-483.5: facility means a Medicare SNF or a Medicaid NF.
- https://jobs.lever.co/pointclickcare/e4bde500-bef3-4e53-a52e-f4caf5e1b754 (Lever created date 2026-12-22; read through the saved copy): the team and the preferred experience.

Checked and not used: the HHS plan sponsor FAQ (HTTP 403; the regulation text was used instead), the Medicare Benefit Policy Manual chapter 3 (every URL tried returned 404, so the midnight counting rule is left out), the data.cms.gov provider data API for an occupancy example (HTTP 403), and a CMS national provider directory (not confirmed on a CMS page).

## Numbers recomputed (node, 2026-12-23)

- Stop-loss year: specific $450,000 + $60,000 = $510,000; counted toward the aggregate $7,690,000; attachment $7,500,000; aggregate pays $190,000; check $7,500,000 + $700,000 = $8,200,000.
- GoodRx: average MACs 5.7 million (2025) and 6.6 million (2024); revenue per MAC-month $7.953 and $7.292; MACs down 13.64%, revenue down 5.80%; share of revenue 68.26%. Distractors $95.44, $45.33 and $7.083.
- Network: 40,000 × 0.10 = 4,000; primary care 6.68 rounds up to 7; cardiology 1.08 to 2; beds 48.8 to 49; 86% + 10 = 96%. Distractor 66.8 to 67.
- HSA: $4,400 minus $1,000 = $3,400; $748.00 + $260.10 = $1,008.10.
- HealthEquity: $485.0 + $636.8 + $191.6 = $1,313.4 million; custodial share 48.48%; HSA assets $36,464 million.
- Nursing home: 2026-06-01 + 150 days = 2026-10-29; census on 2026-12-10 is 3 (R1, R2, R4); ARD on December 11 is day 11, 3 days past day 8.
- CMS directory review shares: 48.74%, 39.61%, 26.43%, 13.09%. NPI check digit for 123456789: 3.

## Left out, and why

- Medicare Part A and B claims, SNF consolidated billing, the 3-day hospital stay rule and SNF coinsurance: the `hc-payment` writer's topics.
- PBMs in depth and pharmacy claims: the `hc-payment` section "What a pharmacy benefit manager (PBM) does"; linked, not repeated.
- Eligibility files, benefits enrollment and open enrollment: another session's topic; named in passing only.
- Digital health program outcomes in depth: not in this brief.
- PDPM dollar rates for FY 2027: the factors and codes are enough for a database analyst; the rate tables were not needed.
- The 2027 health FSA limit: not checked, so only the 2026 figures appear.
- Rules carrying out the No Surprises Act directory section: their status as of December 2026 was not confirmed, so the section cites the statute only.
- State laws on whether discount card spending counts toward a deductible: not researched; the section gives only what Optum Perks says.
- State minimum attachment points for stop-loss (the NAIC model): the NAIC file refused automated access; the section says only that states regulate stop-loss.
- Assisted living licensing by state, the 2024 nursing home staffing rule, and how Medicare Advantage network exceptions are decided: not needed for the cards.
- Clipboard (#58, assessment stage) was not checked for nursing facility content.

## Errors and doubtful wording in existing site texts (not fixed here)

- `industry#hc-money`: "Solera and its partners are paid only when members improve, so each client's report must tie enrollment to results [[hc_solera]]." Solera's employers and health plans pages say programs are reimbursed when "engagement and clinical outcome milestones are met", so engagement milestones pay too; "only when members improve" overstates it. Its source (`hc_solera`, the home page) is looser. Suggested wording: "Solera's programs are paid only when members reach engagement and clinical outcome milestones, so each client's report must tie enrollment to those milestones."
- `industry#hc-data`, network adequacy row: the figures are right as of eCFR 2026-12-15, but its source `hc_netadq` is the 2024 annual CFR edition, and 42 CFR 422.116 was amended on 2025-04-15 (90 FR 15910). Not an error; a link to the current eCFR section would be safer.
- Checked and right: the RVO card's "about 18.6 million people have used the discount card, saving over $1.7 billion" is on its source page (perks.optum.com/blog/drug/discount-card-pharmacy, 2026-12-23). The `industry#hc-data` rows on MDS and PDPM and on the 10-digit NPI are right.

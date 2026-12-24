// Industry knowledge guide: healthcare and health data. Facts from research_notes/Industry knowledge for interviews/healthcare.md, checked 2026-12-23.
// The basics (HIPAA, PHI, HL7 v2, FHIR, EHRs, the 837 and 835, de-identification) are in the study section psk-health,
// subject "Healthcare data and privacy rules", so these topics do not explain them again.
(function () {
  var G = window.INTERVIEW.industry;
  var REG = "Regulators, laws and standards bodies", OWN = "Employers' own filings, pages and postings",
    DATA = "Industry data and surveys", PRESS = "News and trade press";
  Object.assign(G.sources, {
    // Regulators, laws and standards bodies
    hc_nhe: { g: REG, t: "CMS: National health expenditure fact sheet, updated December 16, 2026", u: "https://www.cms.gov/data-research/statistics-trends-and-reports/national-health-expenditure-data/nhe-fact-sheet" },
    hc_mlr: { g: REG, t: "GovInfo: 45 CFR 158.210, the minimum medical loss ratio, 2024 edition", u: "https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec158-210.xml" },
    hc_mamlr: { g: REG, t: "GovInfo: 42 CFR 422.2410, the Medicare Advantage medical loss ratio, 2024 edition", u: "https://www.govinfo.gov/content/pkg/CFR-2024-title42-vol3/xml/CFR-2024-title42-vol3-sec422-2410.xml" },
    hc_ma26: { g: REG, t: "CMS: 2026 Medicare Advantage and Part D rate announcement fact sheet, April 7, 2025", u: "https://www.cms.gov/newsroom/fact-sheets/2026-medicare-advantage-part-d-rate-announcement" },
    hc_ma27adv: { g: REG, t: "CMS: 2027 Medicare Advantage and Part D advance notice fact sheet, January 26, 2026", u: "https://www.cms.gov/newsroom/fact-sheets/2027-medicare-advantage-part-d-advance-notice" },
    hc_ma27: { g: REG, t: "CMS: 2027 Medicare Advantage and Part D rate announcement fact sheet, April 6, 2026", u: "https://www.cms.gov/newsroom/fact-sheets/2027-medicare-advantage-part-d-rate-announcement" },
    hc_improper: { g: REG, t: "CMS: Fiscal year 2025 improper payments fact sheet, January 15, 2026", u: "https://www.cms.gov/newsroom/fact-sheets/fiscal-year-2025-improper-payments-fact-sheet" },
    hc_def: { g: REG, t: "GovInfo: 45 CFR 160.103, HIPAA definitions, 2024 edition", u: "https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec160-103.xml" },
    hc_breach: { g: REG, t: "GovInfo: 45 CFR 164.404, breach notice to individuals, 2024 edition", u: "https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec164-404.xml" },
    hc_privacy26: { g: REG, t: "Federal Register (GovInfo): HIPAA Privacy Rule changes to support coordinated care and individual engagement, 91 FR 74848, November 19, 2026", u: "https://www.govinfo.gov/content/pkg/FR-2026-11-19/pdf/2026-23429.pdf" },
    hc_secprop: { g: REG, t: "Federal Register (GovInfo): proposed HIPAA Security Rule to strengthen the cybersecurity of electronic PHI, 90 FR 898, January 6, 2025", u: "https://www.govinfo.gov/content/pkg/FR-2025-01-06/pdf/2024-30983.pdf" },
    hc_agenda: { g: REG, t: "Reginfo.gov: federal regulatory agenda entry for the HIPAA Security Rule, RIN 0945-AA22, current agenda", u: "https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=0945-AA22" },
    hc_270: { g: REG, t: "GovInfo: 45 CFR 162.1202, the eligibility standard (X12 270 and 271), 2024 edition", u: "https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec162-1202.xml" },
    hc_278: { g: REG, t: "GovInfo: 45 CFR 162.1302, the referral and authorization standard (X12 278), 2024 edition", u: "https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec162-1302.xml" },
    hc_837: { g: REG, t: "GovInfo: 45 CFR 162.1102, the health care claims standard (X12 837), 2024 edition", u: "https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec162-1102.xml" },
    hc_835: { g: REG, t: "GovInfo: 45 CFR 162.1602, the payment and remittance advice standard (X12 835), 2024 edition", u: "https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec162-1602.xml" },
    hc_npi: { g: REG, t: "GovInfo: 45 CFR 162.406, the National Provider Identifier, 2024 edition", u: "https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec162-406.xml" },
    hc_icd: { g: REG, t: "CMS: ICD-10 codes page, updated December 4, 2026", u: "https://www.cms.gov/medicare/coding-billing/icd-10-codes" },
    hc_cpt: { g: REG, t: "AMA: CPT (Current Procedural Terminology) page, undated", u: "https://www.ama-assn.org/practice-management/cpt" },
    hc_loinc: { g: REG, t: "NLM: LOINC page, undated", u: "https://www.nlm.nih.gov/research/umls/loinc_main.html" },
    hc_snomed: { g: REG, t: "NLM: SNOMED CT page, undated", u: "https://www.nlm.nih.gov/healthit/snomedct/index.html" },
    hc_rxnorm: { g: REG, t: "NLM: RxNorm page, last reviewed March 28, 2024", u: "https://www.nlm.nih.gov/research/umls/rxnorm/index.html" },
    hc_uscore: { g: REG, t: "HL7: US Core implementation guide, US Core and USCDI mapping, undated (the 9.0.0 build)", u: "https://hl7.org/fhir/us/core/uscdi.html" },
    hc_cms57: { g: REG, t: "CMS: Interoperability and Prior Authorization Final Rule (CMS-0057-F) fact sheet, January 17, 2024", u: "https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-prior-authorization-final-rule-cms-0057-f" },
    hc_cms57page: { g: REG, t: "CMS: CMS-0057-F rule page, updated October 8, 2026", u: "https://www.cms.gov/initiatives/burden-reduction/overview/interoperability/policies-regulations/cms-interoperability-prior-authorization-final-rule-cms-0057-f" },
    hc_pasprint: { g: REG, t: "ONC: ONC and CMS launch an industry electronic prior authorization testing initiative, November 12, 2026", u: "https://healthit.gov/news/onc-and-cms-launch-industry-electronic-prior-authorization-testing-initiative/" },
    hc_infoblock: { g: REG, t: "ONC: Information blocking page, updated December 8, 2026", u: "https://healthit.gov/information-blocking/" },
    hc_ibalert: { g: REG, t: "HHS OIG and ONC: Information blocking enforcement alert, September 4, 2025", u: "https://healthit.gov/information-blocking/enforcement-alert/" },
    hc_ibfine: { g: REG, t: "Federal Register: HHS penalty amounts after inflation, January 28, 2026", u: "https://www.govinfo.gov/content/pkg/FR-2026-01-28/html/2026-01688.htm" },
    hc_htirules: { g: REG, t: "ONC: HTI rules page, updated October 28, 2026", u: "https://healthit.gov/regulations/hti-rules/" },
    hc_hti1: { g: REG, t: "ONC: HTI-1 final rule page, undated", u: "https://healthit.gov/regulations/hti-rules/hti-1-final-rule/" },
    hc_hti5fr: { g: REG, t: "Federal Register: HTI-5 final rule, document 2026-21943, October 28, 2026", u: "https://www.federalregister.gov/api/v1/documents/2026-21943.json" },
    hc_hti5: { g: REG, t: "ONC: HTI-5 final rule information session slides, October 29, 2026", u: "https://healthit.gov/wp-content/uploads/2026/10/HTI-5_Final_Rule_info-session_10_29-2026_508.pdf" },
    hc_qhin: { g: REG, t: "The Sequoia Project (TEFCA coordinator): Designated QHINs, undated", u: "https://rce.sequoiaproject.org/designated-qhins/" },
    hc_tefca: { g: REG, t: "ONC: TEFCA by the numbers, data as of September 2026, updated November 17, 2026", u: "https://healthit.gov/policy/tefca/tefca-by-the-numbers/" },
    hc_wiser: { g: REG, t: "CMS: WISeR model page, updated December 14, 2026", u: "https://www.cms.gov/priorities/innovation/innovation-models/wiser" },
    hc_medicaidifr: { g: REG, t: "CMS: Medicaid community engagement requirement interim final rule (CMS-2454-IFC) fact sheet, June 1, 2026", u: "https://www.cms.gov/newsroom/fact-sheets/medicaid-community-engagement-requirement-certain-individuals-interim-final-rule-comment-period-cms" },
    hc_txsb815: { g: REG, t: "Texas Legislature Online: SB 815, 89th Legislature, bill history", u: "https://capitol.texas.gov/BillLookup/History.aspx?LegSess=89R&Bill=SB815" },
    hc_mdhb820: { g: REG, t: "Maryland General Assembly: HB 820, 2025 session", u: "https://mgaleg.maryland.gov/mgawebsite/Legislation/Details/hb0820?ys=2025RS" },
    hc_ftc: { g: REG, t: "FTC: Complying with the FTC's Health Breach Notification Rule, July 2024, edited January 2025", u: "https://www.ftc.gov/business-guidance/resources/complying-ftcs-health-breach-notification-rule-0" },
    hc_mhmda: { g: REG, t: "Washington Attorney General: Washington's My Health My Data Act, undated", u: "https://www.atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy" },
    hc_hitrust: { g: REG, t: "HITRUST: Assessments and certifications, undated", u: "https://hitrustalliance.net/assessments-and-certifications" },
    hc_dea: { g: REG, t: "Federal Register: DEA special registrations for telemedicine, document 2026-24421, December 2, 2026", u: "https://www.federalregister.gov/api/v1/documents/2026-24421.json" },
    hc_telehealth: { g: REG, t: "CMS: Medicare telehealth FAQ, October 8, 2026", u: "https://www.cms.gov/files/document/telehealth-faq-updated-10-09-2026.pdf" },
    hc_hti2: { g: REG, t: "Federal Register (GovInfo): HTI-2 final rule, issued by ASTP/ONC, December 16, 2024", u: "https://www.govinfo.gov/content/pkg/FR-2024-12-16/pdf/2024-29163.pdf" },
    hc_part2: { g: REG, t: "Federal Register (GovInfo): Part 2 final rule on substance use disorder records, 89 FR 12472, February 16, 2024", u: "https://www.govinfo.gov/content/pkg/FR-2024-02-16/pdf/2024-02544.pdf" },
    hc_834def: { g: REG, t: "GovInfo: 45 CFR 162.1501, the enrollment and disenrollment transaction, 2024 edition", u: "https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec162-1501.xml" },
    hc_834: { g: REG, t: "GovInfo: 45 CFR 162.1502, the enrollment standard (X12 834), 2024 edition", u: "https://www.govinfo.gov/content/pkg/CFR-2024-title45-vol2/xml/CFR-2024-title45-vol2-sec162-1502.xml" },
    hc_netadq: { g: REG, t: "eCFR: 42 CFR 422.116, Medicare Advantage network adequacy, last amended April 15, 2025, read as of December 1, 2026", u: "https://www.ecfr.gov/current/title-42/section-422.116" },
    hc_ccda: { g: REG, t: "HL7: Consolidated CDA (C-CDA) templates, version 5.0.0, June 13, 2026", u: "https://hl7.org/cda/us/ccda/" },
    hc_277ca: { g: REG, t: "Novitas Solutions, a Medicare contractor: Understanding the 277CA, updated June 12, 2026", u: "https://www.novitas-solutions.com/webcenter/content/conn/UCM_Repository/uuid/dDocName:00004758" },
    hc_ediedits: { g: REG, t: "First Coast, a Medicare contractor: Top electronic billing errors, code A7:562:85 for the billing provider's NPI, November 2023 (older source)", u: "https://medicare.fcso.com/sites/default/files/documents/edinews-nov2023_0.pdf" },
    hc_clm01: { g: REG, t: "CMS: Medicare Claims Processing Manual, chapter 1, revised April 10, 2026", u: "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c01.pdf" },
    hc_pdpm: { g: REG, t: "CMS: Patient Driven Payment Model (PDPM) page, updated October 6, 2026", u: "https://www.cms.gov/medicare/payment/prospective-payment-systems/skilled-nursing-facility-snf/patient-driven-model" },
    hc_pdpmmds: { g: REG, t: "CMS: SNF PPS Patient Driven Payment Model presentation, February 2019 (older source, linked from the PDPM page)", u: "https://www.cms.gov/medicare/medicare-fee-for-service-payment/snfpps/downloads/mln_call_pdpm_presentation_508.pdf" },
    hc_cmp: { g: REG, t: "CMS: Civil money penalty letter to UnitedHealthcare, December 17, 2026", u: "https://www.cms.gov/files/document/unitedhealthcmp12172026.pdf" },
    // Employers' own filings, pages and postings
    hc_unh10k: { g: OWN, t: "UnitedHealth Group: 2025 Form 10-K, March 2, 2026", u: "https://www.unitedhealthgroup.com/content/dam/UHG/PDF/investors/2025/UNH-Q4-2025-Form-10-K.pdf" },
    hc_unhq4: { g: OWN, t: "UnitedHealth Group: Fourth quarter and full year 2025 results, SEC exhibit 99.1, January 27, 2026", u: "https://www.sec.gov/Archives/edgar/data/731766/000073176626000025/a991unherq42025.htm" },
    hc_unhq3: { g: OWN, t: "UnitedHealth Group: Third quarter 2026 results, SEC, October 13, 2026", u: "https://www.sec.gov/Archives/edgar/data/731766/000073176626000255/earningsrelease3q26unh.htm" },
    hc_unhq1_25: { g: OWN, t: "UnitedHealth Group: Form 8-K with first quarter 2025 results, April 17, 2025", u: "https://www.sec.gov/Archives/edgar/data/731766/000073176625000123/0000731766-25-000123.txt" },
    hc_unhceo: { g: OWN, t: "UnitedHealth Group: Form 8-K on the CEO change and the suspended outlook, May 14, 2025", u: "https://www.sec.gov/Archives/edgar/data/731766/000073176625000134/0000731766-25-000134.txt" },
    hc_unhdoj: { g: OWN, t: "UnitedHealth Group: Form 8-K on Department of Justice requests, July 24, 2025", u: "https://www.sec.gov/Archives/edgar/data/731766/000073176625000224/0000731766-25-000224.txt" },
    hc_inovalon: { g: OWN, t: "Inovalon: CEO transition release (Business Wire, on Yahoo Finance), January 28, 2025", u: "https://finance.yahoo.com/news/inovalon-announces-ceo-transition-130000117.html" },
    hc_ellkay: { g: OWN, t: "ELLKAY: About page, undated", u: "https://www.ellkay.com/about/" },
    hc_canvas: { g: OWN, t: "Canvas Medical: Pricing page, undated", u: "https://www.canvasmedical.com/pricing" },
    hc_carrot: { g: OWN, t: "Carrot: Home page, undated", u: "https://www.get-carrot.com/" },
    hc_rvo: { g: OWN, t: "RVO Health: Home page, undated, read December 23, 2026", u: "https://rvohealth.com/" },
    hc_evcm: { g: OWN, t: "EverCommerce: Fourth quarter and full year 2025 results, SEC, March 12, 2026", u: "https://www.sec.gov/Archives/edgar/data/1853145/000185314526000008/evcm4q25earningsrelease.htm" },
    hc_machinify: { g: OWN, t: "Machinify: Home page, undated", u: "https://www.machinify.com/" },
    hc_performant: { g: OWN, t: "Machinify: Machinify completes acquisition of Performant Healthcare, October 21, 2025", u: "https://www.machinify.com/resources/machinify-completes-acquisition-of-performant-healthcare/" },
    hc_clipboard: { g: OWN, t: "Clipboard: Home page (clipboardhealth.com redirects here), undated", u: "https://www.clipboard.com/" },
    hc_canvas_job: { g: OWN, t: "Canvas Medical: Technical Support Specialist posting, December 22, 2026", u: "https://jobs.ashbyhq.com/canvas-medical/4e43e06d-0c63-41da-8a17-9d4a14df78ce" },
    hc_everhealth_job: { g: OWN, t: "EverHealth (EverCommerce): Data Engineer posting, December 18, 2026", u: "https://evercommerce.wd1.myworkdayjobs.com/EverCommerce_Careers/job/Remote--US/EverHealth---Data-Engineer--Remote--US-_R-106798" },
    hc_machinify_job: { g: OWN, t: "Machinify: Migration Discovery Analyst posting, updated December 18, 2026", u: "https://job-boards.greenhouse.io/machinifyinc/jobs/4559279009" },
    hc_inovalon_job: { g: OWN, t: "Inovalon: Cloud Operations Engineer posting, December 18, 2026", u: "https://jobs.ashbyhq.com/Inovalon/8c54d596-17c6-4872-97bc-aab0340526bb" },
    hc_therapynotes_job: { g: OWN, t: "TherapyNotes: Cloud Systems Engineer, Infrastructure posting, December 21, 2026", u: "https://apply.workable.com/therapynotes/j/E280D07E6D" },
    hc_rvo_job: { g: OWN, t: "RVO Health: Data Analyst posting (Greenhouse), read December 18, 2026", u: "https://job-boards.greenhouse.io/rvohealth/jobs/4765429005" },
    hc_unhsummit: { g: OWN, t: "UnitedHealth Group: Enterprise Summit book, December 16, 2026", u: "https://www.unitedhealthgroup.com/content/dam/UHG/PDF/investors/2026/unh-enterprise-summit-book-2026.pdf" },
    hc_pcc: { g: OWN, t: "PointClickCare: About page, undated, read December 23, 2026", u: "https://pointclickcare.com/company/about-us/" },
    hc_solera: { g: OWN, t: "Solera Health: Home page, undated, read December 23, 2026", u: "https://www.soleranetwork.com/" },
    hc_solera_emp: { g: OWN, t: "Solera Health: Employers page, undated, read December 23, 2026", u: "https://www.soleranetwork.com/employers" },
    hc_maven: { g: OWN, t: "Maven Clinic: Home page, undated, read December 23, 2026", u: "https://www.mavenclinic.com/" },
    hc_quest: { g: OWN, t: "Quest Analytics: Why Quest Analytics page, updated November 23, 2026", u: "https://questanalytics.com/why-quest/" },
    // Industry data and surveys
    hc_mapkeys: { g: DATA, t: "HFMA: MAP Keys, standard measures for billing, 2023 edition (older source)", u: "https://www.hfma.org/wp-content/uploads/2023/10/2023-Edition-MAP-Keys.pdf" },
    hc_kffma: { g: DATA, t: "KFF: Medicare Advantage in 2026, enrollment update and key trends, June 5, 2026", u: "https://www.kff.org/medicare/medicare-advantage-in-2026-enrollment-update-and-key-trends/" },
    hc_kffdenials: { g: DATA, t: "KFF: Claims denials and appeals in ACA marketplace plans in 2024, March 24, 2026", u: "https://www.kff.org/patient-consumer-protections/claims-denials-and-appeals-in-aca-marketplace-plans-in-2024/" },
    hc_kffpa: { g: DATA, t: "KFF: Medicare Advantage insurers made nearly 53 million prior authorization determinations in 2024, January 28, 2026", u: "https://www.kff.org/medicare/medicare-advantage-insurers-made-nearly-53-million-prior-authorization-determinations-in-2024/" },
    hc_kffsubsidy: { g: DATA, t: "KFF: ACA marketplace premium payments would more than double if enhanced premium tax credits expire, September 30, 2025", u: "https://www.kff.org/affordable-care-act/aca-marketplace-premium-payments-would-more-than-double-on-average-next-year-if-enhanced-premium-tax-credits-expire/" },
    hc_kffenroll: { g: DATA, t: "KFF State Health Facts: Marketplace enrollment, 2014 to 2026, undated", u: "https://www.kff.org/affordable-care-act/state-indicator/open-enrollment-marketplace-plan-selections/" },
    hc_kffobbba: { g: DATA, t: "KFF: Health provisions in the 2025 federal budget reconciliation law, August 22, 2025", u: "https://www.kff.org/medicaid/health-provisions-in-the-2025-federal-budget-reconciliation-law/" },
    hc_kffwork: { g: DATA, t: "KFF: 31 states have elected to delay enforcing Medicaid work requirements until June 30, 2027, December 11, 2026", u: "https://www.kff.org/quick-insights/31-states-have-elected-to-delay-enforcing-medicaid-work-requirements-until-june-30-2027/" },
    hc_kffai: { g: DATA, t: "KFF: About six in ten surveyed hospitals used AI for billing or claims purposes in 2025, December 11, 2026", u: "https://www.kff.org/health-costs/about-six-in-ten-surveyed-hospitals-used-ai-for-billing-or-claims-purposes-in-2025/" },
    hc_kffehbs: { g: DATA, t: "KFF: 2026 Employer Health Benefits Survey, October 22, 2026", u: "https://www.kff.org/health-costs/2026-employer-health-benefits-survey/" },
    // News and trade press
    hc_hipaaj: { g: PRESS, t: "HIPAA Journal: HIPAA updates and HIPAA changes, November 17, 2026", u: "https://www.hipaajournal.com/hipaa-updates-hipaa-changes/" },
    hc_fines: { g: PRESS, t: "HIPAA Journal: HIPAA violation fines, undated, citing the January 28, 2026 adjustment", u: "https://www.hipaajournal.com/hipaa-violation-fines/" },
    hc_change: { g: PRESS, t: "HIPAA Journal: Change Healthcare responding to cyberattack, November 17, 2025", u: "https://www.hipaajournal.com/change-healthcare-responding-to-cyberattack/" },
    hc_unhfine: { g: PRESS, t: "Healthcare Dive: UnitedHealth hit with $2M fine for overcharging MA patients, December 21, 2026", u: "https://www.healthcaredive.com/news/unitedhealth-hit-with-2m-fine-for-overcharging-ma-patients/886435/" },
    hc_dismiss: { g: PRESS, t: "Healthcare Dive: UnitedHealth wins dismissal of DOJ Medicare fraud case, December 15, 2026", u: "https://www.healthcaredive.com/news/unitedhealth-doj-medicare-fraud-case-dismissed-ma-overbilling/877337/" },
    hc_investor: { g: PRESS, t: "Healthcare Dive: UnitedHealth restructures pharmacy division amid scrutiny, December 17, 2026", u: "https://www.healthcaredive.com/news/unitedhealth-restructures-pharmacy-division-amid-scrutiny/886133/" },
    hc_workreq: { g: PRESS, t: "Healthcare Dive: 31 states opt to push back Medicaid work requirements (KFF), December 15, 2026", u: "https://www.healthcaredive.com/news/31-states-opt-to-push-back-medicaid-work-requirements-kff/877363/" },
    hc_aihosp: { g: PRESS, t: "Healthcare Dive: Most hospitals use AI for billing, sparking questions about healthcare costs (KFF), December 15, 2026", u: "https://www.healthcaredive.com/news/most-hospitals-use-ai-for-billing-sparking-questions-about-healthcare-cost/877371/" },
    hc_extenders: { g: PRESS, t: "Healthcare Dive: Senate passes healthcare package in Congress' final hours, December 21, 2026", u: "https://www.healthcaredive.com/news/senate-passes-healthcare-package-congress-final-hours/886393/" },
    hc_extenders2: { g: PRESS, t: "AJMC: Year-end health care package clears Congress, awaits Trump signature, December 21, 2026", u: "https://www.ajmc.com/view/year-end-health-care-package-clears-congress-awaits-trump-signature" },
    hc_dismiss2: { g: PRESS, t: "STAT: report on the dismissal of the Justice Department's Medicare Advantage case against UnitedHealth, December 15, 2026", u: "https://www.statnews.com/2026/12/15/medicare-advantage-lawsuit-dismissal-unitedhealth-justice-department/" },
    hc_hfmawork: { g: PRESS, t: "HFMA: Medicaid work requirements, state decisions for 2027, December 15, 2026, updated December 22, 2026", u: "https://www.hfma.org/payment-reimbursement-and-managed-care/medicaid-work-requirements-state-decisions-2027/" },
    hc_dea2: { g: PRESS, t: "HFMA: DEA telemedicine prescribing rule, December 2, 2026", u: "https://www.hfma.org/legal-and-regulatory-compliance/dea-telemedicine-prescribing-rule/" },
    hc_nhe2: { g: PRESS, t: "Healthcare Dive: US spent $5.7 trillion on healthcare in 2025, CMS says, December 17, 2026", u: "https://www.healthcaredive.com/news/us-spent-57-trillion-on-healthcare-in-2025-cms-says/886183/" }
  });


  G.ideas.push(
    { same: "industry#hc-money", imp: "more", t: "Healthcare: insurers must spend 80% to 85% of premiums on care",
      d: "US health spending was $5.7 trillion in 2025, 18.5% of GDP, and most of it moves as claims: a provider bills, and a health plan or a government program pays [[hc_nhe hc_nhe2]]. By law, insurers spend at least 80% to 85% of premiums on care, so a small rise in medical costs cuts their profit fast [[hc_mlr hc_mamlr]]. Medicare Advantage, the private plans that replace traditional Medicare, covers 55% of eligible people in 2026, and its payments rose only 2.48% for 2027 [[hc_kffma hc_ma27]]." },
    { same: "industry#hc-rules", imp: "more", t: "Healthcare: HIPAA basics first; the Security Rule overhaul is still proposed",
      d: "At least 9 of the 14 employers handle PHI for health plans or providers [[hc_def]], so know the basics in the topic Healthcare data and privacy rules first, such as the 60-day breach notice [[hc_breach]]. The Security Rule overhaul proposed on January 6, 2025 is still not final, and the federal agenda targets July 2027 [[hc_secprop hc_agenda]]. Privacy Rule changes published November 19, 2026 take effect January 19, 2027, with compliance due July 19, 2027 [[hc_privacy26]]." },
    { same: "industry#hc-new", imp: "more", t: "Healthcare: January 1, 2027 brings FHIR APIs and Medicaid work rules",
      d: "From January 1, 2027, Medicare Advantage, Medicaid and federal marketplace plans must run four FHIR APIs, including one for prior authorization, a plan's approval before care [[hc_cms57]]. Medicaid work requirements start no later than January 1, 2027, though 30 states and D.C. will not enforce them before June 30, 2027 [[hc_medicaidifr hc_kffwork hc_hfmawork]], and the extra ACA (Affordable Care Act) premium subsidies already ended with 2025 [[hc_kffsubsidy]]. UnitedHealth Group enters 2027 restructured after its 2025 shock: on January 1, 2027 its home delivery, specialty and infusion pharmacies move from Optum Rx to Optum Health, leaving Optum Rx a pharmacy benefit manager (PBM), the company that runs health plans' drug benefits [[hc_unhsummit hc_investor]]." }
  );

  G.topics.push(
    {
      id: "hc-money",
      group: "health",
      imp: "more",
      title: "Healthcare money: who pays whom, and the key numbers",
      terms: ["medical-loss-ratio", "value-based-care", "risk-adjustment", "ehr"],
      what: "Most money in US health care moves as **claims**: a **provider** (a doctor, hospital, lab or clinic) sends a bill, and a **payer** (a health plan or a government program) pays it. **Members** pay premiums, plus deductibles and copays when they get care. Employer plans cover almost 157 million people under 65 [[hc_kffehbs]]. By law, insurers spend at least 80% to 85% of premiums on care, so a small rise in medical costs swings their profit [[hc_mlr hc_mamlr]]. At least 9 of your 14 employers sell software, data or services that handle patient or member data for health plans and providers.",
      why: "All 14 healthcare employers in the tracker earn their money somewhere in this flow. 3 of their postings name claims, 4 billing or revenue cycle, and 6 payers or health plans, but none names the medical loss ratio, value-based care or risk adjustment [[count]]. So learn the flow, and the numbers in the table well enough to explain them, not to recite them.",
      table: {
        head: ["Metric", "Formula or meaning", "A real number with its date"],
        rows: [
          ["**Medical loss ratio (MLR)**", "Care and quality spending divided by premiums. The legal floor is 80% for individual and small group plans, and 85% for large group plans and Medicare Advantage [[hc_mlr hc_mamlr]]", "UnitedHealth's own version, the medical care ratio: 89.1% for 2025 and 88.4% in the third quarter of 2026 [[hc_unhq4 hc_unhq3]]"],
          ["**Member months** and **PMPM**", "Member months count each member once for each month enrolled. PMPM (per member per month) is a total cost divided by member months", "UnitedHealth had 48.3 million medical members on September 30, 2026: about 580 million member months a year at that size [[hc_unhq3]]"],
          ["**Fully insured or self-funded**", "Who carries the risk of a group's claims: the insurer, paid premiums, or the employer, which pays a fee per employee for administration (also called ASO, administrative services only). The medical loss ratio floor applies only to insurers [[hc_unh10k hc_mlr]]", "71% of workers with employer coverage were in self-funded plans in 2026 [[hc_kffehbs]]. UnitedHealthcare at the end of 2025: 21.5 million commercial members in self-funded (fee-based) plans, 8.2 million fully insured [[hc_unh10k]]"],
          ["**Claim denial rate**", "Denied claims divided by claims submitted. A related measure, the clean claim rate, is the share of claims that pass the billing system's checks the first time, with no manual fix [[hc_mapkeys]]. The two need not add up to 100%: a claim fixed before it goes out is not clean, but it is not a denial either", "ACA marketplace plans (individual plans under the Affordable Care Act) on HealthCare.gov received about 451 million in-network claims in 2024 and denied 19%, about 85 million; under 1% of denials were appealed [[hc_kffdenials]]"],
          ["**Prior authorization denial rate**", "Denied requests divided by requests. Prior authorization is a plan's approval before the care", "Medicare Advantage plans: nearly 53 million requests in 2024, 7.7% denied, and 80.7% of appealed denials overturned [[hc_kffpa]]"]
        ]
      },
      more: [
        "**Two kinds of employer plan.** An **employer** either buys **fully insured** coverage, paying an insurer premiums so the insurer carries the risk, or is **self-funded**: it pays its workers' claims itself, and pays an insurer or a TPA (third-party administrator) a monthly fee per employee to run them [[hc_unh10k]].",
        "**Fee for service or value-based care.** Fee for service pays the provider for each visit or procedure. **Value-based care** pays for results and total cost, often as **capitation**: a fixed amount per member per month. Optum Health is paid partly this way [[hc_unh10k]], and it expected about 4.1 million patients in such arrangements in 2026 [[hc_unhq4]].",
        "**Medicare Advantage and risk adjustment.** These private plans replace traditional Medicare for 35.2 million people in 2026, 55% of those eligible [[hc_kffma]]. CMS, the federal Medicare and Medicaid agency, pays a plan more for a sicker member, using a risk score built from diagnosis codes [[hc_ma26]]. So codes are money, and Optum, Inovalon and Machinify all sell work around them.",
        "**Drugs: PBMs and discount cards.** A **pharmacy benefit manager (PBM)** runs a plan's drug benefit: it processes pharmacy claims and manages the formulary, the list of covered drugs [[hc_unh10k]]. Optum Rx is one, and it managed $188 billion of drug spending in 2025 [[hc_unh10k]]. A **discount card** such as Optum Perks, run by RVO Health, gives a lower price at the pharmacy, even without insurance [[hc_rvo]].",
        "**Where you fit.** Support at an EHR company answers questions on charting, prescribing, lab orders and claims [[hc_canvas_job]]. Data teams turn EHR, visit and claims data into pipelines and reports [[hc_everhealth_job]]. About 6 in 10 community hospitals used AI for billing or claims tasks in 2025 [[hc_kffai hc_aihosp]].",
        "Say your employer's sentence from the table One sentence for each employer just before the last sentence of the spoken answer.",
        { title: "One sentence for each employer", head: ["Employer", "What it sells", "A sentence for your answer"], rows: [
          ["**Optum** (UnitedHealth Group)", "Care (Optum Health), data and software (Optum Insight), pharmacy benefits (Optum Rx) [[hc_unh10k]]", "At Optum, that shows up everywhere: Optum Rx manages about 188 billion dollars of drug spending, and Optum Health carries value-based risk, so safe AI that removes paperwork has huge reach [[hc_unh10k]]."],
          ["**Inovalon**", "Cloud data and software for health plans, providers and pharmacies, licensed to more than 50,000 customers [[hc_inovalon]]", "Inovalon sits in the middle of that flow, with data on about 398 million people, so reliable systems, backups and strong security are part of the product [[hc_inovalon hc_inovalon_job]]."],
          ["**ELLKAY**", "Links between EHRs, labs, hospitals and health plans, and moving or archiving old systems' data so they can be switched off [[hc_ellkay]]", "ELLKAY is the plumbing: it links more than 750 EHR and practice systems and processes over 1.5 billion documents a month, so every AI workflow needs clear rules and human review [[hc_ellkay]]."],
          ["**Canvas Medical**", "An EHR for developers, with a FHIR API, priced by monthly active patients [[hc_canvas hc_canvas_job]]", "Canvas is an EHR built for developers, so support means using logs, SQL and the FHIR API to explain clinical and billing workflows quickly [[hc_canvas_job]]."],
          ["**Carrot**", "A fertility and family care benefit, sold to employers, health plans and unions [[hc_carrot]]", "Carrot sells its benefit to more than 1,000 customers, so its reports must show buyers two things: better outcomes and lower claims spend [[hc_carrot]]."],
          ["**RVO Health**", "Healthline and other consumer health sites, and the Optum Perks discount card; a joint venture of Red Ventures and Optum [[hc_rvo hc_rvo_job]]", "RVO Health reaches over 40 million people a month, so its analytics must respect consumer health privacy laws that reach beyond HIPAA [[hc_rvo hc_rvo_job hc_mhmda]]."],
          ["**TherapyNotes**", "Practice management and EHR software for behavioral health practices [[hc_therapynotes_job]]", "TherapyNotes serves behavioral health practices, where some records can also fall under the stricter Part 2 rule, so secure, audited cloud systems are part of patient trust [[hc_therapynotes_job hc_hipaaj]]."],
          ["**EverHealth** (EverCommerce)", "Software for medical practices, such as DrChrono [[hc_evcm hc_everhealth_job]]", "At EverHealth, DrChrono runs records, scheduling and billing for thousands of practices, so pipelines that turn visits and claims into trusted data affect how practices get paid [[hc_evcm hc_everhealth_job]]."],
          ["**Machinify**", "AI that checks health plans' claims before and after payment (payment integrity) [[hc_machinify]]", "Machinify checks health plans' claims with AI, and since it bought Performant in October 2025, clean client migrations and accurate letters matter too [[hc_performant hc_machinify_job]]."],
          ["**Clipboard** (Clipboard Health)", "A marketplace app: nursing homes and other facilities post shifts, and independent nurses and aides (RNs, LPNs, CNAs) book them; facilities pay an hourly rate per role [[hc_clipboard]]", "Clipboard fills shifts for more than 6,500 workplaces, and facilities pay nothing for shifts that stay unfilled, so clean sales data shows where effort pays off [[hc_clipboard]]."],
          ["**PointClickCare**", "The EHR for skilled nursing and senior living, with care-transition tools for hospitals and health plans [[hc_pcc]]", "PointClickCare serves more than 30,000 provider organizations, and Medicare pays skilled nursing stays from MDS assessment data, so data imports must be exact [[hc_pcc hc_pdpm hc_pdpmmds]]."],
          ["**Solera Health**", "A network of digital health programs (diabetes, weight, mental health, musculoskeletal care and more) for health plans and employers [[hc_solera]]", "Solera's programs are paid only when members reach engagement and clinical milestones, so each client's report must tie enrollment to those milestones [[hc_solera_emp]]."],
          ["**Maven Clinic**", "A virtual clinic for fertility, maternity, parenting and menopause, offered by employers and health plans as a benefit [[hc_maven]]", "Maven serves more than 2,300 employers, so client success means showing each one its members' use and results, at scale [[hc_maven]]."],
          ["**Quest Analytics**", "Software that checks health plans' provider networks against network adequacy rules, and verifies provider directory data [[hc_quest]]", "Quest works with 90% of health plans, and with more than 30 state regulatory departments and independent review organizations, so its measures must match rules such as Medicare Advantage's time and distance standards [[hc_quest hc_netadq]]."]
        ] }
      ],
      breaks: [
        "Calling every health company an insurer. Say which side your employer serves: insurers, providers or both.",
        "Getting the direction wrong: when medical costs rise faster than premiums, the medical loss ratio goes up and profit goes down, as at UnitedHealth in 2025 [[hc_unhq1_25]].",
        "Saying \"first-pass resolution\" without saying which one: claims paid on the first try (billing) or tickets solved on first contact (support).",
        "Quoting a count that sources disagree on. Machinify's home page, posting and October 2025 release give different plan and member counts, and KFF and UnitedHealth count UnitedHealth's Medicare Advantage members differently [[hc_machinify hc_machinify_job hc_performant hc_kffma hc_unhq3]].",
        "Treating every employer plan as insurance. A self-funded employer carries its own claims risk, so the medical loss ratio floor does not apply to it [[hc_unh10k hc_mlr]]."
      ],
      checks: [
        "Add your employer's sentence to the spoken answer, and say it aloud with a clock.",
        "For Optum or RVO Health, note the medical care ratio in UnitedHealth's newest quarterly results, with its date.",
        "Work out one PMPM by hand, so the formula is ready."
      ],
      next: [
        { q: "\"Why do investors watch the medical loss ratio?\"", a: "What is left of the premium pays for everything else, profit included. When UnitedHealth's costs ran above plan in 2025, it cut and then suspended its outlook [[hc_unhq1_25 hc_unhceo]]." },
        { q: "\"How does value-based care change the data work?\"", a: "The provider is paid per member, not per visit, so you track total cost, PMPM and how sick each member is, across all of a member's claims." },
        { q: "\"Who pays for a benefit like ours: the employer, the health plan or the member?\"", a: "Usually the employer or the health plan pays, and the member uses it at no cost [[hc_maven hc_carrot]]. A self-funded employer pays its claims itself, so it wants proof that the benefit lowers claims spend; for a fully insured employer, the insurer carries that risk [[hc_unh10k]]." }
      ],
      q: "\"What do you know about our industry?\"",
      a: "US health care was a 5.7 trillion dollar system in 2025, about 18.5 percent of the economy, and most of that money moves as claims, paid to providers by insurers, self-funded employers and government programs. By law, insurers spend at least 80 to 85 cents of each premium dollar on care, and UnitedHealth spent about 89 cents in 2025, so a small rise in medical costs hits profits fast. Three changes shape the work now. Government money is tighter: Medicare Advantage rates rose only 2.48 percent for 2027, enhanced ACA subsidies ended with 2025, and Medicaid work requirements begin in 2027. Data is opening up: from January 2027, insurers in Medicare Advantage, Medicaid and the federal marketplace must offer FHIR APIs, including for prior authorization. And trust is the product: the 2024 Change Healthcare attack exposed data on about 193 million people. The hard part is clean, secure, well-explained data, and that is what I build.",
      short: "US health care cost 5.7 trillion dollars in 2025, and most of it moves as claims: providers bill, and insurers, self-funded employers and government programs pay. Insurers must spend at least 80 to 85 cents per premium dollar on care, so a small rise in medical costs hits profits fast. Government money is tighter, and from January 2027 many plans must open their data through FHIR APIs, so clean, secure data is the hard part.",
      points: ["**The flow.** Providers send claims; insurers, self-funded employers and government programs pay them.", "**The margin.** Insurers must spend at least 80 to 85 cents of each premium dollar on care, so rising costs cut profit fast.", "**Tighter money.** Medicare Advantage rates rose only 2.48 percent for 2027, and enhanced ACA subsidies ended with 2025.", "**Open data.** From January 2027 many plans must offer FHIR APIs, including one for prior authorization.", "**Trust is the product.** The 2024 Change Healthcare attack exposed data on about 193 million people."],
      basis: "sample",
      s: "hc_nhe hc_nhe2 hc_mlr hc_mamlr hc_unhq4 hc_ma27 hc_kffsubsidy hc_medicaidifr hc_cms57 hc_change"
    },
    {
      id: "hc-data",
      group: "health",
      imp: "more",
      title: "How health data moves: codes, networks and 2027 APIs",
      terms: ["x12-transactions", "prior-authorization", "fhir", "hl7-v2", "ehr"],
      see: "se#t-integration",
      what: "Around the claim, more standards do the work: X12 files check coverage and ask for approval, code sets name the illness and the service, and C-CDA, USCDI and TEFCA set what clinical data moves, and where. From January 1, 2027, CMS, the federal Medicare and Medicaid agency, requires four FHIR APIs from many health plans. HL7 v2, FHIR, EHRs and the 837 and 835 claim files are explained in the topic Healthcare data and privacy rules.",
      why: "3 of the 14 saved postings name claims and 4 name an EHR. None names X12, ICD-10, SNOMED, LOINC, USCDI or TEFCA, so one example of each is enough [[count]]. The CMS FHIR APIs are the main 2027 deadline for 6 of the 14 employers: Optum, Inovalon, Machinify, Canvas, EverHealth and ELLKAY.",
      table: {
        head: ["Standard", "What it carries", "A short example"],
        rows: [
          ["**X12 270 and 271**", "The eligibility check: the provider asks if a patient is covered, and the plan answers. HIPAA requires X12, a fixed-format text file standard, in version 5010 [[hc_270]]", "An inactive plan in the 271 explains a later denial."],
          ["**X12 278**", "The prior authorization request and its answer [[hc_278]]. Plans may offer a FHIR Prior Authorization API instead [[hc_cms57page]]", "A request to approve an MRI scan before it is done."],
          ["**X12 834**", "The enrollment file: the sponsor of the coverage, such as an employer, tells a health plan who is covered and from when [[hc_834def hc_834]]", "A wrong end date in the file, and a covered member is told they have no coverage."],
          ["**Code sets**", "Diagnoses: ICD-10-CM. Inpatient procedures: ICD-10-PCS. The fiscal 2027 codes of both took effect October 1, 2026 [[hc_icd]]. Services: CPT, from the American Medical Association [[hc_cpt]]. Lab tests: LOINC [[hc_loinc]]. Clinical terms: SNOMED CT [[hc_snomed]]. Drugs: RxNorm [[hc_rxnorm]]. Providers: a 10-digit NPI (National Provider Identifier) [[hc_npi]]", "One claim line: a service code for the visit, an ICD-10-CM code for the reason, and the doctor's NPI."],
          ["**C-CDA**", "Consolidated Clinical Document Architecture: HL7's library of templates for structured XML documents. The care summary is one of them, the CCD (Continuity of Care Document); others are the discharge summary and the referral note [[hc_ccda]]", "A patient changes clinics, and the old clinic sends a CCD that sums up the care."],
          ["**USCDI**", "US Core Data for Interoperability: the data elements that certified EHRs must exchange, set by ONC, the federal office that certifies EHR software. Version 3 is required since January 1, 2026 [[hc_hti1]]", "Before you map a customer's fields, ask which USCDI version its EHR supports."],
          ["**TEFCA and QHINs**", "A voluntary national framework that links large exchange networks, called QHINs (qualified health information networks). There are 11, including Epic Nexus, eHealth Exchange, CommonWell and Surescripts [[hc_qhin]]", "ELLKAY works inside CommonWell, one of the QHINs [[hc_ellkay]]."],
          ["**CMS FHIR APIs** (rule CMS-0057-F)", "From January 1, 2027, Medicare Advantage, Medicaid, CHIP (the Children's Health Insurance Program) and federal marketplace plans must run four FHIR APIs: Patient Access, which adds prior authorization data; Provider Access; Payer-to-Payer; and Prior Authorization. CMS recommends named HL7 guides but does not require them, and drugs are left out [[hc_cms57]]", "A clinic's EHR sends a prior authorization request to the plan's API and gets the decision back."],
          ["**Network adequacy**", "Rules that a plan has enough doctors and facilities near its members. In Medicare Advantage: a maximum travel time and distance and a minimum count for each provider type, by county; 90% of Medicare beneficiaries in large metro and metro counties and 85% elsewhere must be within the limits [[hc_netadq]]", "A plan loses a large hospital group and must show it still meets the rules; Quest Analytics sells software for this [[hc_quest]]."],
          ["**MDS and PDPM**", "The MDS (Minimum Data Set) is the resident assessment a nursing home records. Since October 1, 2019, Medicare pays skilled nursing stays by PDPM (Patient Driven Payment Model), which places each patient in payment groups using MDS items such as the main diagnosis and function scores [[hc_pdpm hc_pdpmmds]]", "A wrong diagnosis code on the MDS can put a patient in the wrong payment group, so data imports at PointClickCare must be exact [[hc_pcc]]."]
        ]
      },
      more: [
        "**Who works with this.** Canvas Medical's support uses read-only SQL on customer databases and answers questions on lab interfaces, fee schedules and claims submission [[hc_canvas_job]]. EverHealth's data engineers use FHIR resources in pipelines built with AWS Glue and MariaDB [[hc_everhealth_job]].",
        "**E-prescribing.** Canvas is certified by Surescripts, the network that carries electronic prescriptions and medication history, and for EPCS, the electronic prescribing of controlled substances [[hc_canvas]]. So prescription questions in support can turn on that network, not the EHR alone."
      ],
      deep: [
        "**USCDI versions.** HL7's US Core guide maps USCDI v3.1 to US Core 6.1.0, v4 to 7.0.0, v5 to 8.0.1 and v6 to 9.0.0 [[hc_uscore]]. ONC's HTI-5 rule proposed v3.1 but did not adopt it, so v3 stays required [[hc_hti5]].",
        "**TEFCA in numbers.** By September 2026, 24,500 health care groups were live, with about 1.88 billion document requests for treatment [[hc_tefca]].",
        "**ICD-10 dates.** ICD-10-CM and ICD-10-PCS have been in use since October 1, 2015 [[hc_icd]]."
      ],
      breaks: [
        "Treating the 278 and the FHIR Prior Authorization API as two different approvals. They carry the same request [[hc_cms57page]].",
        "Treating the NPI as a patient ID. It identifies a provider [[hc_npi]].",
        "Calling TEFCA a law or one big database. It is a voluntary framework that links networks that already exist [[hc_qhin]]."
      ],
      checks: [
        "Before a support interview, say one visit's data in order: 270 and 271, a 278 if needed, the visit and its codes, the 837, the 835.",
        "For a health plan or EHR employer, ask which of the four CMS APIs the team owns, and how its testing for January 2027 is going."
      ],
      next: [
        { q: "\"How would you join claims data to clinical data?\"", a: "On shared keys such as the provider's NPI, the patient's ID in the source system and the date of service, then check the totals against a known report. Expect different codes: claims carry ICD-10-CM and service codes, and clinical records may carry SNOMED CT or LOINC [[hc_npi hc_snomed hc_loinc]]." },
        { q: "\"Why does an eligibility check matter to support?\"", a: "A claim for a patient whose plan was inactive on the date of service will be denied. The 270 and 271 answer that before the visit [[hc_270]]." }
      ],
      q: "\"A clinic says its claims keep getting denied. Where do you start?\"",
      a: "I'd start with one claim, not the whole pile. I'd ask for a claim number and pull its 835, because the reason codes there say why the plan denied it. If there's no 835, the claim may have been rejected before the plan decided it, for an invalid billing NPI, for example; the 277CA, the report that accepts or rejects each claim, shows that. Then I'd check the usual causes in order. Was the patient covered on the date of service? That's the 270 and 271 eligibility check. Did the service need a prior authorization, the 278, that's missing? Are the codes on the 837 claim right, and does the diagnosis code support the service? On a Medicare lab or imaging claim, was the doctor who ordered it allowed to order it? Next I'd look for a pattern: one plan, one provider, one code, or everything since one date. Everything since one date points to a change, maybe on our side, such as a new fee schedule or setting. Then I'd tell the clinic what I found, what they can fix today and what I've escalated, with one example claim. And I'd keep patient details out of the ticket, using claim numbers instead.",
      short: "I'd start with one claim, not the whole pile: the reason codes on its 835 say why the plan denied it. Then I'd check the usual causes in order: coverage on the date of service, a missing prior authorization, and the codes on the claim. Next I'd look for a pattern, because everything since one date points to a change, maybe on our side. Then I'd tell the clinic what they can fix today.",
      points: ["**One claim first.** Pull its 835 and read the reason codes for the denial.", "**No 835?** The claim may have been rejected before the plan decided it, for an invalid billing NPI, for example.", "**Causes in order.** Coverage on the date of service, a missing prior authorization, then the codes on the claim.", "**Look for a pattern.** One plan, one provider, one code, or everything since one date, which points to a change.", "**Answer the clinic.** Say what you found, what they can fix today and what you escalated, without patient details."],
      basis: "sample",
      s: "hc_835 hc_277ca hc_ediedits hc_270 hc_278 hc_837 hc_clm01"
    },
    {
      id: "hc-rules",
      group: "health",
      imp: "more",
      title: "Healthcare rules: where each one stands in December 2026",
      terms: ["hipaa", "phi", "business-associate-agreement", "prior-authorization"],
      see: "design#t-security",
      what: "This topic gives the status of each rule as of December 2026. What HIPAA is, and what to do when PHI turns up in the wrong place, are in the topic Healthcare data and privacy rules. Two lines show that you track status: the HIPAA Security Rule overhaul is still only a proposal, and the Privacy Rule changes of November 19, 2026 start in 2027.",
      why: "More important: at least 9 of the 14 employers handle PHI for health plans or providers, which makes them business associates under HIPAA [[hc_def]], and 3 of the 14 postings name HIPAA: Inovalon, TherapyNotes and EverHealth [[count]]. No posting names CMS (the federal Medicare and Medicaid agency), ONC, Part 2 or information blocking, so one status line each is enough for those [[count]].",
      table: {
        head: ["Rule", "What it is", "What it means for you"],
        rows: [
          ["**HIPAA Security Rule overhaul**: proposed, not final", "Proposed January 6, 2025: every safeguard required, an asset inventory and network map, encryption at rest and in transit, multi-factor authentication, vulnerability scans at least every six months, separated networks, restoring critical systems within 72 hours, and written verification from business associates [[hc_secprop]]. The federal agenda targets July 2027 [[hc_agenda]]", "The current rule stays in force. In cloud roles, as at Inovalon and TherapyNotes, backups, disaster recovery and audit trails are already the job [[hc_inovalon_job hc_therapynotes_job]]."],
          ["**HIPAA Privacy Rule changes**: final, in force January 19, 2027", "Published November 19, 2026, with compliance due July 19, 2027. A patient's request for records gets an answer in 15 calendar days instead of 30, with one extension of up to 30 more days. The rule also eases identity checks and drops the signed acknowledgment of the privacy notice [[hc_privacy26]]", "EHR support helps clinics answer record requests, so exports must be fast and complete. Existing compliant BAAs may update as late as January 18, 2028 [[hc_privacy26 hc_hipaaj]]."],
          ["**CMS-0057-F** (prior authorization and FHIR APIs): in force, no delay listed", "Since January 1, 2026, Medicare Advantage, Medicaid and CHIP plans decide prior authorization requests within 72 hours (urgent) or 7 days (standard), with a specific reason for each denial. The four FHIR APIs in the topic How health data moves are due January 1, 2027 [[hc_cms57 hc_cms57page]]", "Plan data teams and EHR makers are testing now: ONC (the federal office that certifies EHR software) and CMS began testing sprints on November 12, 2026 [[hc_pasprint]]."],
          ["**Information blocking** (21st Century Cures Act): in force, enforced", "A practice likely to interfere with access to, exchange of or use of electronic health information, unless a law requires it or an exception covers it. Developers of certified health IT and exchange networks face penalties of up to about $1.33 million per violation (the law says $1 million, and inflation raised it in January 2026 [[hc_ibfine]]), and the OIG (the HHS Office of Inspector General) and ONC said on September 4, 2025 that enforcement is active [[hc_infoblock hc_ibalert]]", "At Canvas, EverHealth or ELLKAY, never slow down an export or an API request without a documented exception."],
          ["**ONC's HTI rules** for certified EHRs: HTI-1 to HTI-4 in force, HTI-5 final", "HTI-1 made USCDI v3 the baseline from January 1, 2026 and added transparency rules for decision support tools, including AI [[hc_hti1]]. HTI-5, published October 28, 2026, takes effect December 28, 2026 [[hc_hti5fr hc_htirules]]. It removed 14 certification criteria, kept the privacy and security criteria, and narrowed the AI transparency rules [[hc_hti5]]", "Canvas is ONC certified [[hc_canvas]]. In an AI role, know that these AI transparency rules got narrower, not wider."],
          ["**Part 2** (substance use disorder records): updated rule in force since February 16, 2026", "Stricter confidentiality for records from federally assisted substance use disorder programs. HIPAA breach notification now applies to them, and HHS can impose civil penalties [[hc_part2 hc_hipaaj]]", "At TherapyNotes, some behavioral health records need extra consent tracking and separation, in the EHR and in pipelines."],
          ["**State laws and the FTC**: in force", "Texas SB 815 (automated systems in health benefit decisions, effective September 1, 2025) [[hc_txsb815]] and Maryland HB 820 (AI in reviews by insurers and pharmacy benefit managers, effective October 1, 2025) [[hc_mdhb820]]. Washington's My Health My Data Act protects consumer health data outside HIPAA, for most businesses since March 31, 2024, and lets consumers sue [[hc_mhmda]]. The FTC's Health Breach Notification Rule covers health apps [[hc_ftc]]", "AI in coverage decisions (Optum): a licensed clinician makes the medical call, and the model assists. Consumer apps (RVO Health, Carrot): health data can be protected where HIPAA does not apply."]
        ]
      },
      deep: [
        "**Penalties in 2025.** OCR (the HHS Office for Civil Rights, which enforces HIPAA) issued 21 financial penalties in 2025, and 16 of them were for a missing risk analysis, as counted by HIPAA Journal [[hc_fines]].",
        "**Privacy Rule details.** The November 2026 rule also defines \"electronic health record\" and \"personal health application\", and it does not adopt the proposed exception to minimum necessary [[hc_privacy26]].",
        "**SOC 2 and HITRUST.** No posting names them, but customers ask for them in security reviews. SOC 2 is an independent auditor's report on a company's controls. HITRUST certifies against its own control framework, and Canvas holds it [[hc_hitrust hc_canvas]].",
        "**A bill, not a law.** The Senate passed a separate Health Care Cybersecurity and Resiliency Act bill on October 1, 2026 [[hc_hipaaj]]."
      ],
      more: [
        "**Who enforces what.** **HHS OCR** (the Office for Civil Rights) enforces HIPAA [[hc_privacy26]]. **CMS** runs Medicare and Medicaid and sets the rules for the plans in them [[hc_cms57]]. **ONC** (the Office of the National Coordinator for Health IT, called ASTP/ONC in rules of late 2024) certifies EHR software [[hc_hti5fr hc_hti2]], and the **HHS OIG** (Office of Inspector General) can fine information blocking [[hc_ibalert]]. **State insurance departments** license insurers, while the **Department of Labor** oversees self-funded employer plans under ERISA, the federal benefits law [[hc_unh10k]]. The **FTC** and states such as Washington cover health apps and sites outside HIPAA [[hc_ftc hc_mhmda]]."
      ],
      breaks: [
        "Saying the 2025 Security Rule proposal is in force. As of December 2026 it is still a proposal [[hc_agenda]].",
        "Saying the Privacy Rule changes apply now. They take effect January 19, 2027, and compliance is due July 19, 2027 [[hc_privacy26]].",
        "Giving the Security Rule's final date as a fact. Trade press has given other dates than the federal agenda [[hc_hipaaj]], and agendas slip, so say \"targeted for July 2027 on the federal agenda\".",
        "Treating information blocking as a topic for lawyers only. At an EHR company, a slow export without a documented exception can be one."
      ],
      checks: [
        "For a cloud role, list which proposed Security Rule controls you have already run: encryption at rest and in transit, multi-factor authentication, an asset inventory, regular scans, a tested restore.",
        "The day before, check the federal agenda entry and the CMS-0057-F page for anything that moved [[hc_agenda hc_cms57page]]."
      ],
      next: [
        { q: "\"Does the new Privacy Rule change our BAAs?\"", a: "In time. Existing compliant business associate agreements get a transition period, to as late as January 18, 2028 [[hc_privacy26 hc_hipaaj]]." },
        { q: "\"How should an AI tool take part in coverage decisions?\"", a: "As support for a person, not as the decision maker. Laws such as Texas SB 815 and Maryland HB 820 regulate automated tools in these decisions, and the safe design is a licensed clinician making the medical necessity call [[hc_txsb815 hc_mdhb820]]." },
        { q: "\"Can we share health data from our site or app with ad partners?\"", a: "Only with clear consent. Washington's My Health My Data Act needs consent to collect or share consumer health data, including health facts guessed from other data, such as a pregnancy score built from purchases [[hc_mhmda]]. Under the FTC's Health Breach Notification Rule, sharing a health app's data without the person's permission counts as a breach [[hc_ftc]]. So I'd check what each tracking tag sends before launch." }
      ],
      q: "\"What is changing in HIPAA, and what does it mean for you in this role?\"",
      a: "Two things, and their status matters. First, the Security Rule. HHS proposed an overhaul in January 2025: every safeguard required, an asset inventory and network map, encryption at rest and in transit, multi-factor authentication, regular scans, separated networks, and restoring critical systems within 72 hours. It is still a proposal; the federal agenda targets a final rule for July 2027. So today the current rule applies, but I'd build toward the proposal anyway, because most of it is good practice and customers already ask for it. Second, the Privacy Rule. A final rule was published on November 19, 2026. It takes effect January 19, 2027, with compliance by July 19, 2027. The change I'd notice first is that a patient's request for records must be answered in 15 days instead of 30. For a data or support person, that means exports that are fast, complete and logged. And existing business associate agreements get until as late as January 2028 to be updated.",
      short: "As of December 2026, the Security Rule overhaul proposed in January 2025, with controls such as encryption and multi-factor authentication, is not final; the federal agenda targets July 2027. I'd build toward it, because most of it is good practice. The Privacy Rule changes are final: from July 19, 2027, a patient's records request must be answered in 15 days instead of 30. So my exports have to be fast, complete and logged.",
      points: ["**Security Rule: proposed.** As of December 2026, the January 2025 overhaul is not final; the federal agenda targets July 2027.", "**What it would require.** Encryption, multi-factor authentication, an asset inventory, regular scans and restoring critical systems within 72 hours.", "**Build toward it.** Today's rule still applies, but most of the proposal is good practice.", "**Privacy Rule: final.** It takes effect January 19, 2027, with compliance by July 19, 2027.", "**Records requests.** From July 2027, answer in 15 days instead of 30, so exports must be fast, complete and logged."],
      basis: "know",
      s: "hc_secprop hc_agenda hc_privacy26 hc_hipaaj"
    },
    {
      id: "hc-new",
      group: "health",
      imp: "less",
      title: "Healthcare in 2025 and 2026: what changed, by date",
      terms: ["risk-adjustment", "prior-authorization", "medical-loss-ratio"],
      what: "2025 was a shock year for insurers: UnitedHealth Group cut and then suspended its outlook and changed its CEO, the Department of Justice (DOJ) looked into its Medicare practices, and Congress cut future Medicaid spending while the extra ACA subsidies ran out. 2026 was a reset: a smaller Medicare Advantage raise for 2027, better margins at UnitedHealth, and new privacy, EHR and telemedicine rules that start in 2027.",
      why: "No saved posting names CMS, Medicare, Medicaid or any 2025 or 2026 event, and the biggest changes for these jobs are also in the Quick review. The rows marked More important matter for the Optum and RVO Health interviews, and the Change Healthcare row matters for all 14 healthcare employers [[count]].",
      table: {
        head: ["Date", "What changed", "Who it touches"],
        rows: [
          ["April 17 and May 13, 2025", "UnitedHealth Group cut its 2025 outlook because care use in its Medicare Advantage plans ran far above plan. Then Stephen Hemsley replaced Andrew Witty as CEO, and the outlook was suspended [[hc_unhq1_25 hc_unhceo]]", "Optum and RVO Health (More important)"],
          ["July 4, 2025", "The budget law cut future Medicaid spending: work requirements from 2027, and eligibility checks every six months for expansion adults. The CBO (Congressional Budget Office) expects 10 million more uninsured people by 2034 [[hc_kffobbba]]", "Health plans and providers that serve Medicaid"],
          ["July 24, 2025", "UnitedHealth disclosed formal criminal and civil requests from the DOJ about its Medicare practices [[hc_unhdoj]]", "Optum and RVO Health (More important)"],
          ["August 6, 2025", "The count of people affected by the Change Healthcare attack, which began February 21, 2024, reached 192.7 million [[hc_change hc_unh10k]]. UnitedHealth booked $799 million of final attack costs in the fourth quarter of 2025: reserves for loans to providers and other balances it may not collect [[hc_unhq4 hc_unh10k]]", "Every employer: it hit the flow of claims (More important)"],
          ["October 21, 2025", "Machinify closed its purchase of Performant Healthcare, for about $670 million [[hc_performant]]", "Machinify"],
          ["End of 2025", "The extra ACA premium tax credits ended [[hc_kffsubsidy]]. Marketplace sign-ups for 2026 fell to 23.1 million, from 24.3 million for 2025 [[hc_kffenroll]]", "Insurers with marketplace plans, and their providers"],
          ["April 6, 2026", "CMS raised 2027 Medicare Advantage payments 2.48%, after proposing 0.09% in January, and stopped counting diagnoses found only in chart reviews not linked to a visit, except for members who switch insurers [[hc_ma27 hc_ma27adv]]", "Optum, Inovalon and Machinify"],
          ["June 1 and December 11, 2026", "CMS issued the interim final rule for Medicaid work requirements [[hc_medicaidifr]]. By December 11, 30 states and D.C. had chosen a CMS option that delays enforcement (denying or ending coverage) to June 30, 2027. 12 more enforce from January 1, 2027, and some, such as Nebraska, started in 2026; a few states had not announced a choice [[hc_kffwork hc_hfmawork hc_workreq]]", "Medicaid plans and their vendors"],
          ["December 15 to 17, 2026", "A judge dismissed the DOJ's Medicare Advantage overbilling case against UnitedHealth (reported December 15) [[hc_dismiss hc_dismiss2]]. At its investor day on December 16, UnitedHealth said its home delivery, specialty, infusion and behavioral health pharmacies move from Optum Rx to Optum Health on January 1, 2027, and planned $3.6 billion of AI spending across 2026 and 2027 [[hc_unhsummit hc_investor]]. CMS fined it $2 million for charging members past their out-of-pocket maximum [[hc_cmp hc_unhfine]]", "Optum and RVO Health (More important)"]
        ]
      },
      more: [
        { title: "Coming in 2027", items: [
          "**January 1:** the four CMS FHIR APIs are due [[hc_cms57]], and the 12 states that did not choose the delay enforce Medicaid work requirements [[hc_kffwork hc_hfmawork]].",
          "**January 19:** the HIPAA Privacy Rule changes take effect, with compliance due July 19 [[hc_privacy26]].",
          "**Telehealth** (TherapyNotes and Canvas): Medicare's telehealth flexibilities run through December 31, 2027. After that, mental health care by telehealth needs an in-person visit every 12 months, and new patients also need one within 6 months before their first telehealth visit [[hc_telehealth]]. The special registrations of the DEA (Drug Enforcement Administration) for prescribing controlled drugs by telemedicine start January 1, 2027, and the temporary rules stay until August 15, 2027 [[hc_dea hc_dea2]].",
          "**Waiting for a signature:** Congress passed the Health Care Extenders and Improvement Act on December 20, 2026. It sets rules for electronic prior authorization in Medicare Advantage, and Healthcare Dive reports it also makes plans share more on denial rates and approval times. Its signing was not reported as of December 23, so check its status [[hc_extenders hc_extenders2]]."
        ] }
      ],
      breaks: [
        "Saying the DOJ matters are over. The December 2026 ruling ended one civil case; whether DOJ will appeal, and where the separate investigations stand, was not reported [[hc_dismiss]].",
        "Mixing up the Medicare Advantage raises: 5.06% for 2026, 2.48% for 2027 [[hc_ma26 hc_ma27]].",
        "Saying the extra ACA subsidies were extended. They ended with 2025 [[hc_kffsubsidy]]."
      ],
      checks: [
        "Read the employer's newest press release, and for Optum the newest UnitedHealth release, and note one change with its date.",
        "Pick one row of the table that touches the team, and prepare one sentence on what it means for them."
      ],
      next: [
        { q: "\"Will the Medicaid changes affect us?\"", a: "For health plans and providers that serve Medicaid, yes: work requirements and checks every six months mean more eligibility work and fewer people covered. The CBO expects 10 million more uninsured people by 2034 from the 2025 law [[hc_kffobbba]]." },
        { q: "\"What do you think about AI in prior authorization?\"", a: "It is spreading, with oversight. In traditional Medicare, the WISeR model has AI-enabled vendors review selected services in six states from 2026 to 2031, paid a share of the wasteful spending they avert [[hc_wiser]]. I'd want a person to own each denial, with a clear reason." }
      ],
      q: "\"What changed in our industry this year?\"",
      a: "Three things stand out. First, money got tighter for health plans. Medicare Advantage rates for 2027 rose only 2.48 percent, CMS stopped paying for diagnoses found only in chart reviews, except for members who switch insurers, and the enhanced ACA subsidies ended with 2025, so marketplace sign-ups fell. Medicaid work requirements also start in 2027, though 30 states and D.C. will not enforce them before July. Second, the rules moved toward open and faster data. From January 2027, Medicare Advantage, Medicaid and marketplace plans must run FHIR APIs, including one for prior authorization, and new HIPAA Privacy Rule changes cut the time to answer a patient's records request from 30 days to 15. Third, UnitedHealth reset. After the 2025 cost shock and the CEO change, its margins recovered in 2026, a DOJ overbilling case was dismissed in December, and its pharmacies are moving from Optum Rx to Optum Health. For a company like yours, that means customers want tools that cut paperwork and cost without breaking compliance. How is that showing up in your plans for next year?",
      short: "Three things stand out. Money got tighter for health plans: Medicare Advantage rates for 2027 rose only 2.48 percent, and the enhanced ACA subsidies ended with 2025. The rules moved toward open, faster data: FHIR APIs due from January 2027 and, from July, patients' records due in 15 days instead of 30. And UnitedHealth reset, with better margins in 2026 and its pharmacies moving from Optum Rx to Optum Health.",
      points: ["**Tighter money.** Medicare Advantage rates for 2027 rose only 2.48 percent, and the enhanced ACA subsidies ended with 2025.", "**Medicaid.** Work requirements start in 2027; by December 11, 2026, 30 states and D.C. had chosen not to enforce them before July.", "**Faster, open data.** FHIR APIs from January 2027, and from July 2027 records requests answered in 15 days instead of 30.", "**UnitedHealth reset.** Margins recovered in 2026, a DOJ overbilling case was dismissed, and its pharmacies are moving to Optum Health.", "**For this employer.** Customers want tools that cut paperwork and cost without breaking compliance."],
      basis: "sample",
      s: "hc_ma27 hc_kffenroll hc_kffsubsidy hc_kffwork hc_cms57 hc_privacy26 hc_unhceo hc_unhq3 hc_dismiss hc_unhsummit"
    }
  );

  G.practice.push(
    { at: "ind-health", level: "easy", imp: "more", q: "Healthcare: A plan took in $600 million of premiums and spent $516 million on care and $12 million on quality improvement. What is its medical loss ratio, and does it meet an 85% floor?",
      a: "($516 million + $12 million) / $600 million = 88%. It meets the 85% floor of large group plans and Medicare Advantage, so it owes no rebate or payback. The legal formula adds some adjustments [[hc_mlr hc_mamlr]]." },
    { same: "industry#hc-money", level: "easy", imp: "more", q: "Healthcare: An employer with 2,000 workers is self-funded, and an insurer runs its plan. Who pays a worker's $3,000 hospital claim, and does the 85% medical loss ratio floor apply?",
      a: "The employer pays the claim from its own money; the insurer only processes it, for a monthly fee per employee, so the employer carries the risk. The medical loss ratio floor applies to insurers' premiums, so it does not apply to a self-funded plan [[hc_unh10k hc_mlr]]." },
    { same: "industry#hc-data", level: "easy", imp: "more", q: "Healthcare: A clinic sent 2,000 claims last month, and 180 were denied. What is the denial rate, and what do you read first?",
      a: "180 / 2,000 = 9%. Read the 835 for the denied claims first: its reason codes say why. Then check coverage on the date of service with the 270 and 271, and look for missing prior authorizations [[hc_835 hc_270]]." },
    { at: "ind-health", level: "medium", imp: "more", q: "Healthcare: A plan had 10,000 members in January and February and 12,000 in March. It paid $15.6 million in claims and saw 640 emergency room visits in the quarter. Work out the member months, the PMPM, and the visits per 1,000 members per year.",
      a: "Member months: 10,000 + 10,000 + 12,000 = 32,000. PMPM: $15.6 million / 32,000 = $487.50. Visits per 1,000 members per year: 640 / 32,000 times 12,000 = 240. The 12,000 is 12 months times 1,000 members." },
    { at: "ind-health", level: "medium", imp: "more", q: "Healthcare: A health plan's data team asks what is due on January 1, 2027 under CMS-0057-F. What do you tell them?",
      a: "Four FHIR APIs: Patient Access (now with prior authorization data), Provider Access, Payer-to-Payer and Prior Authorization, for Medicare Advantage, Medicaid, CHIP and federal marketplace plans. The faster prior authorization answers, 72 hours for urgent requests and 7 days for standard ones, have applied since January 1, 2026, but not to marketplace plans [[hc_cms57]]." },
    { same: "industry#hc-rules", level: "medium", imp: "more", q: "Healthcare: A clinic that uses your EHR asks how fast it must answer a patient's request for records under the new Privacy Rule. What do you say?",
      a: "15 calendar days instead of 30, with one extension of up to 30 more days, from the compliance date of July 19, 2027; the rule takes effect January 19, 2027. The duty is the clinic's, as the covered entity, and your part is an export that is fast and complete [[hc_privacy26]]." },
    { at: "ind-health", level: "hard", imp: "less", q: "Healthcare: For 2027, CMS stopped counting diagnoses found only in chart reviews not linked to a visit. Why does a data team at a plan or a vendor care?",
      a: "Risk scores, and so payments, come from diagnosis codes. Codes found only in those chart reviews no longer count for 2027, worth minus 1.53 points of the average payment change. The one exception is members who switch from one Medicare Advantage insurer to another. So the team must track where each diagnosis came from and who switched, and expect lower scores for the rest [[hc_ma27]]." },
    { at: "hc-payment", level: "hard", imp: "less", q: "Healthcare: Machinify checks claims before and after payment. Use CMS's improper payment rates to explain why that is a business.",
      a: "CMS estimated that in fiscal 2025, 6.55% of Medicare fee-for-service payments ($28.83 billion), 6.12% of Medicaid payments ($37.39 billion) and 6.09% of Medicare Advantage payments ($23.67 billion) were improper: wrong, or without the documents to support them. Catching even a small share of that is large money for a plan [[hc_improper]]." },
    { at: "ind-health", level: "hard", imp: "less", q: "Healthcare: A clinic leaving your EHR asks for a full export of its patients' data, and a colleague suggests waiting until its contract ends. What do you say?",
      a: "Delaying without a documented exception can be information blocking. Developers of certified health IT face penalties of up to about $1.33 million per violation, and the OIG and ONC said in September 2025 that enforcement is active [[hc_ibfine]]. Send the request to the team that owns exports, with the date it came in, and follow the documented process [[hc_infoblock hc_ibalert]]." }
  );
})();

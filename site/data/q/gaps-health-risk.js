// Quiz questions on healthcare claims and plans, identity fraud and fraud scores, audits and security frameworks, and privacy. Written 2026-12-23 by the session "gaps-health-risk" from the employer cards' "Missing from the site" lists
// (career-data/interview-prep/index-*.md). Evidence and sources: research/51-gaps-health-risk-2026-12-23.md and
// research_notes/Missing health fraud and compliance topics/. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, imp, q, x (exhibit), o (options), a (right option indexes), e (explanation), w (why each option
// is wrong, empty for right ones), s (source), from.
window.QUESTIONS = (window.QUESTIONS || []).concat([
 {
  "id": "ghr-01",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "support",
   "data-ai",
   "analyst"
  ],
  "imp": {
   "support": "more",
   "data-ai": "more",
   "analyst": "less"
  },
  "q": "A receiving EHR imports a CCD. Which part of the Medications section becomes the patient's medication list?",
  "o": [
   "The coded Medication Activity entries",
   "The narrative text block that people read",
   "The header's author and custodian",
   "Every medicine named anywhere in the document"
  ],
  "a": [
   0
  ],
  "e": "Software imports the coded entries. In C-CDA 5.0.0 (June 13, 2026), as in Release 2.1, every section has a narrative block for people, and the Medications section's entries carry the RxNorm codes a receiver imports and reconciles. Items that are only in the text can be read but do not import.",
  "w": [
   "",
   "The narrative is required, but it is for people; receivers do not turn free text into a medication list.",
   "The header names the patient, the author and the organization that keeps the document, not the medicines.",
   "Receivers import structured entries only, not names that appear in free text elsewhere."
  ],
  "s": "https://hl7.org/cda/us/ccda/StructureDefinition-MedicationsSection.html",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-01"
  ]
 },
 {
  "id": "ghr-02",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "support",
   "data-ai",
   "analyst"
  ],
  "imp": {
   "support": "more",
   "data-ai": "more",
   "analyst": "less"
  },
  "q": "A clinic says a hospital's discharge summary never arrived. In the EHR's import list you find the file with the status 'Patient not matched'. What do you do first?",
  "o": [
   "Compare the name, birth date, sex and address in the document header with the chart, then match it through the product's process",
   "Ask the hospital to resend it by Direct, because the message failed",
   "Run the file through the C-CDA Validator, because it failed validation",
   "Escalate to engineering as an import bug"
  ],
  "a": [
   0
  ],
  "e": "The file arrived, so transport worked. Canvas's help center says an unmatched C-CDA shows 'Patient not matched' and its clinical data is not processed until a match is made (read 2026-12-23). The fix starts with the demographics in the header.",
  "w": [
   "",
   "The file is in the import list, so transport worked; a resent copy would land in the same place.",
   "A validation failure shows as an ingesting error, not as an unmatched patient.",
   "Nothing is broken: an unmatched patient is the expected safe result when the demographics differ."
  ],
  "s": "https://help.canvasmedical.com/articles/3692514885-ccda",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-02"
  ]
 },
 {
  "id": "ghr-03",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "support",
   "data-ai",
   "analyst"
  ],
  "imp": {
   "support": "more",
   "data-ai": "more",
   "analyst": "less"
  },
  "q": "A CCD's Problems section has no entries and carries nullFlavor NI. A clinician asks whether that means the patient has no problems. What is the right answer?",
  "o": [
   "No: NI means the sender had no information to report, not that the patient has no problems",
   "Yes: an empty Problems section means no active problems",
   "The document is invalid, because a required section may never be empty",
   "NI means the problems failed to import because of a code error"
  ],
  "a": [
   0
  ],
  "e": "HL7's Problem Section (entries required) template lets a sender set the section's nullFlavor to NI when it has no information to report (C-CDA 5.0.0, June 13, 2026). NI stands for 'no information'; it says nothing about whether the patient has problems.",
  "w": [
   "",
   "An empty section marked NI says nothing about the patient, so a clinician must not read it as 'none'.",
   "The template lets a required section carry NI instead of entries, so the document can still be valid.",
   "The sender sets NI in the document; it is not an import error on the receiving side."
  ],
  "s": "https://hl7.org/cda/us/ccda/StructureDefinition-ProblemSection.html",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-03"
  ]
 },
 {
  "id": "ghr-04",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "support",
   "data-ai",
   "analyst",
   "solutions"
  ],
  "imp": {
   "support": "more",
   "data-ai": "less",
   "analyst": "less",
   "solutions": "less"
  },
  "q": "A clinic sends 120 Medicare Part B claims. Using the exhibit, how many claims must be corrected and sent again as new claims, and what share of the batch is that?",
  "x": "Stage | Result\nClearinghouse edits | 4 claims stopped, never sent\nMAC 999 for the file | Accepted\nMAC 277CA | 113 accepted, 3 rejected\nLater 835 | 105 paid, 8 denied",
  "o": [
   "7 claims, 5.8%",
   "15 claims, 12.5%",
   "3 claims, 2.5%",
   "8 claims, 6.7%"
  ],
  "a": [
   0
  ],
  "e": "Rejections are the 4 the clearinghouse stopped plus the 3 the 277CA rejected: 7 of 120 = 5.8%. None of them entered adjudication, so each is fixed and sent again (Medicare Claims Processing Manual, Chapter 1, Rev. 13725, 2026-04-10). The 8 denials were decided on the 835 and are worked from their reason codes, not sent again as new claims.",
  "w": [
   "",
   "This adds the 8 denials; denied claims were accepted and decided, so they are corrected or appealed, not sent as new claims.",
   "This counts only the 277CA rejections and forgets the 4 the clearinghouse stopped.",
   "These are the 8 denials out of 120; they went through adjudication, so they are not rejections."
  ],
  "s": "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c01.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-04"
  ]
 },
 {
  "id": "ghr-05",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "support",
   "data-ai",
   "analyst",
   "solutions"
  ],
  "imp": {
   "support": "more",
   "data-ai": "less",
   "analyst": "less",
   "solutions": "less"
  },
  "q": "A Medicare Part B claim comes back on the 277CA with A7:164:IL. What do you check first?",
  "o": [
   "The Medicare Beneficiary Identifier (MBI) on the claim against the patient's Medicare card",
   "The billing provider's NPI in the practice setup",
   "The principal diagnosis code",
   "The 835 for the denial reason"
  ],
  "a": [
   0
  ],
  "e": "A7 means rejected for invalid information, 164 is the entity's contract or member number, and IL is the subscriber (X12 code lists, as of 2026-12-23). First Coast lists A7:164:IL among its top rejections and says to verify that the MBI is entered correctly (EDI newsletter, November 2023). An MBI has 11 characters and never uses the letters S, L, O, I, B or Z, so a letter O typed for a zero fails at once.",
  "w": [
   "",
   "That would be A7:562:85, where 562 is the NPI and 85 the billing provider.",
   "That would be status code 254, the principal diagnosis code, as in A7:254.",
   "A rejected claim never reached adjudication, so there is no 835 for it."
  ],
  "s": "https://x12.org/codes/claim-status-codes",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-05"
  ]
 },
 {
  "id": "ghr-06",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "support",
   "data-ai",
   "analyst",
   "solutions"
  ],
  "imp": {
   "support": "more",
   "data-ai": "less",
   "analyst": "less",
   "solutions": "less"
  },
  "q": "A Medicare Part B claim was rejected on the 277CA for a wrong member ID. After you fix the ID, how should the claim go back?",
  "o": [
   "As a new original claim, with claim frequency code 1",
   "As a replacement claim, with frequency code 7 and the payer's claim number",
   "As an appeal, called a redetermination, to the MAC",
   "It should not: the MAC corrects rejected claims itself"
  ],
  "a": [
   0
  ],
  "e": "A rejected claim was never accepted, so it has no Medicare claim number to replace, and Medicare says rejections may be corrected and resubmitted (Chapter 1, Rev. 13725, 2026-04-10). First Coast's front end rejects Part B claims whose frequency code is not 1, because Medicare accepts only original claims there (EDI newsletter, November 2023).",
  "w": [
   "",
   "Only accepted claims get a claim number on the 277CA, so there is nothing to replace, and the front end rejects code 7.",
   "Appeals are for decisions on accepted claims; a claim returned as unprocessable has no appeal rights.",
   "The front end returns the claim to the submitter; only the provider or its clearinghouse can fix and resend it."
  ],
  "s": "https://medicare.fcso.com/sites/default/files/documents/edinews-nov2023_0.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-06"
  ]
 },
 {
  "id": "ghr-07",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "solutions",
   "analyst"
  ],
  "imp": {
   "solutions": "more",
   "analyst": "less"
  },
  "q": "Using 2026 amounts, what is the person's Part A cost sharing for the two hospital stays in the exhibit?",
  "x": "Stay | Dates in 2026 | Days counted\n1 | Feb 2 to Mar 4 | 30\n2 | Apr 10 to May 20 | 40\n2026 amounts: deductible $1,736 per benefit period; $434 a day for days 61 to 90",
  "o": [
   "$6,076",
   "$7,812",
   "$1,736",
   "$4,340"
  ],
  "a": [
   0
  ],
  "e": "Only 37 days pass between the stays, fewer than the 60 that end a benefit period (42 CFR 409.60), so both stays share one $1,736 deductible. Together they use benefit period days 1 to 70, and days 61 to 70 cost 10 x $434 = $4,340 (CMS fact sheet, 2025-11-14). $1,736 + $4,340 = $6,076.",
  "w": [
   "",
   "This charges a second deductible, but stay 2 is in the same benefit period, so the deductible is due once.",
   "This forgets the coinsurance on days 61 to 70, which the two stays reach together.",
   "This forgets the deductible due on stay 1."
  ],
  "s": "https://www.cms.gov/newsroom/fact-sheets/2026-medicare-parts-b-premiums-deductibles",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-07"
  ]
 },
 {
  "id": "ghr-08",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "q": "The CWF returns disposition code 02 on an inpatient claim, with trailers 07 and 11. What should the MAC's system do?",
  "o": [
   "Copy the corrected deductible or payment figures from trailers 07 and 11 and pay the claim, without resubmitting it",
   "Correct the CWF claim record and resubmit it",
   "Look up the beneficiary, because the record was not in file",
   "Hold the claim until an unsolicited response arrives"
  ],
  "a": [
   0
  ],
  "e": "Disposition 02 means the deductible or payment-limit fields were wrong, and the CWF recalculated them and posted the claim; the MAC makes the same changes from trailers 07 and 11, pays, and must not resubmit (Medicare Claims Processing Manual, Chapter 27, Rev. 13314, 2025-07-24).",
  "w": [
   "",
   "Correct and resubmit is the rule for rejects (ER, UR, CR or AA), not for 02, which the CWF has already posted.",
   "Not in file is codes 50 to 56; with 02 the CWF found the person and posted the claim.",
   "An unsolicited response concerns a claim already processed; 02 is a complete answer with nothing to wait for."
  ],
  "s": "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c27.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-08"
  ]
 },
 {
  "id": "ghr-09",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "q": "In a parallel test of the old and new claim checks, both systems get the same totals for one person, but the new one puts the Part A deductible on a different claim. What do you check first?",
  "o": [
   "Whether the new run processed the claims in date-of-service order instead of the order they were received",
   "Whether the new system has the wrong 2026 deductible amount",
   "Whether the person has a Medicare Secondary Payer record",
   "Whether one of the claims is an exact duplicate"
  ],
  "a": [
   0
  ],
  "e": "The CWF processes claims in the order it receives them, regardless of dates of service or receipt date (Chapter 27, section 20.1, Rev. 13314, 2025-07-24). A replay in another order can post the same deductible to a different claim while the totals agree, so check the order first.",
  "w": [
   "",
   "A wrong amount would change the totals, and the totals match.",
   "A Medicare Secondary Payer record changes how much Medicare pays, so the totals would differ too.",
   "A duplicate would be rejected or paid twice, and either would change the totals."
  ],
  "s": "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c27.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-09"
  ]
 },
 {
  "id": "ghr-13",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "data-ai"
  ],
  "imp": {
   "data-ai": "more"
  },
  "q": "A drug's label shows NDC 1234-5678-90, a 4-4-2 code. Which is its 11-digit form for a HIPAA pharmacy claim?",
  "o": [
   "01234-5678-90",
   "1234-05678-90",
   "12345-6789-00",
   "001234-5678-90"
  ],
  "a": [
   0
  ],
  "e": "The claim form is 5-4-2: add one leading zero to the short segment, here the 4-digit labeler code. FDA's final rule of March 5, 2026 describes this HIPAA form and leaves it as it is; FDA's own 12-digit form starts March 7, 2033.",
  "w": [
   "",
   "The zero goes in the short segment. Here the labeler code has 4 digits, so it becomes 01234; the product code already has 4.",
   "Dropping the hyphens and adding a zero at the end shifts every digit, so it names a different product and package.",
   "That is the 12-digit 6-4-2 form of FDA's 2026 rule, which takes effect March 7, 2033, not the 11-digit claim form."
  ],
  "s": "https://www.govinfo.gov/content/pkg/FR-2026-03-05/html/2026-04368.htm",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-13"
  ]
 },
 {
  "id": "ghr-14",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "data-ai"
  ],
  "imp": {
   "data-ai": "more"
  },
  "q": "A price table for one NDC has two rows: $3.20 per tablet effective 2026-12-01, and $2.90 per tablet effective 2027-01-15. A claim has a date of service of 2027-01-14 and was processed on 2027-01-20. Which price should your endpoint return for that claim?",
  "o": [
   "$3.20, the row in force on the date of service",
   "$2.90, the row in force on the day the claim was processed",
   "$2.90, today's price, so that every claim uses one price",
   "$3.05, the average of the two rows"
  ],
  "a": [
   0
  ],
  "e": "A claim is priced with the row in force on its date of service. The $3.20 row runs from 2026-12-01 to 2027-01-14, the day before the next row starts, so it covers this claim. NADAC works this way: a row's effective date carries forward until a new price gets a new effective date (CMS NADAC methodology, effective December 2024).",
  "w": [
   "",
   "The processing date can fall days or weeks after the fill; using it moves claims across price changes.",
   "Repricing history with today's price changes past amounts, so reversals no longer net to zero against their originals.",
   "No row says $3.05; an average is a price nobody paid or charged."
  ],
  "s": "https://www.medicaid.gov/medicaid-chip-program-information/by-topics/prescription-drugs/ful-nadac-downloads/nadacmethodology.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-14"
  ]
 },
 {
  "id": "ghr-15",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "data-ai"
  ],
  "imp": {
   "data-ai": "more"
  },
  "q": "From these pharmacy claims, what did the plan pay for January dates of service?",
  "x": "Claim | Type | Date of service | Plan paid\nC1 | B1 paid | 2027-01-05 | $80.00\nC2 | B1 paid | 2027-01-20 | $45.00\nC3 | B2 reversal of C1, sent 2027-02-02 | 2027-01-05 | minus $80.00\nC4 | B1 paid, same prescription as C1 | 2027-02-02 | $78.00",
  "o": [
   "$45.00",
   "$125.00",
   "$123.00",
   "$203.00"
  ],
  "a": [
   0
  ],
  "e": "Net the reversal against its original by date of service: C1 $80.00 plus C2 $45.00 minus C3 $80.00 is $45.00. C4 is a new fill with its own date of service, February 2, so it counts in February. A B2 reversal carries the original claim's date of service, which is how it is matched (Virginia Medicaid NCPDP D.0 payer specifications, December 27, 2023).",
  "w": [
   "",
   "This adds the two January billings and ignores the reversal, so it counts a fill that was cancelled.",
   "This adds the February fill to January. C4 has its own date of service, February 2.",
   "This adds every paid billing in both months and ignores the reversal."
  ],
  "s": "https://dmas.virginia.gov/media/sc3n5cdq/virginia-medicaid-ncpdp-version-d0-claim-bil.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-15"
  ]
 },
 {
  "id": "ghr-16",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "data-ai",
   "analyst",
   "solutions"
  ],
  "imp": {
   "data-ai": "less",
   "analyst": "less",
   "solutions": "less"
  },
  "q": "A PBM pays a pharmacy a $6.00 ingredient cost plus a $1.50 dispensing fee for a generic fill, and bills the employer plan $14.00 for the same claim. The member pays a $5.00 copay. How much spread does the PBM keep?",
  "o": [
   "$6.50",
   "$9.00",
   "$2.50",
   "$8.00"
  ],
  "a": [
   0
  ],
  "e": "The spread is what the PBM bills the plan minus what it pays the pharmacy: $14.00 minus $7.50 is $6.50. The copay does not change it: the plan pays $9.00, the PBM pays the pharmacy $2.50, and $9.00 minus $2.50 is also $6.50. The FTC describes spread pricing as billing plan sponsors more than the PBM pays pharmacies (January 14, 2025).",
  "w": [
   "",
   "$9.00 is what the plan pays the PBM after the copay, not what the PBM keeps.",
   "$2.50 is what the PBM pays the pharmacy after the copay.",
   "$8.00 leaves out the $1.50 dispensing fee, which the PBM also pays the pharmacy."
  ],
  "s": "https://www.ftc.gov/news-events/news/press-releases/2025/01/ftc-releases-second-interim-staff-report-prescription-drug-middlemen",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-16"
  ]
 },
 {
  "id": "ghr-17",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "data-ai",
   "analyst",
   "solutions"
  ],
  "imp": {
   "data-ai": "less",
   "analyst": "less",
   "solutions": "less"
  },
  "q": "Which statement about manufacturer rebates is right?",
  "o": [
   "Drug makers pay them after the sale, mostly to the PBM for formulary placement, and the plan's contract sets how much reaches the plan.",
   "They lower the member's price at the counter on every claim.",
   "Pharmacies pay them to the PBM to join its network.",
   "Federal law has required PBMs to pass every rebate to employer plans since February 2026."
  ],
  "a": [
   0
  ],
  "e": "Rebates come from drug makers, mostly for formulary placement, and are paid after the sale. Because they often do not reach the counter, the FTC's February 4, 2026 settlement with Express Scripts requires a standard offering in which members' costs follow the drug's net cost, not its list price. For employer plans, the pass-through in the 2026 law starts with plan years beginning on or after August 3, 2028. This is general information, not legal advice.",
  "w": [
   "",
   "Most rebates reach the PBM later, not at the counter, and coinsurance is often figured on the list price.",
   "Drug makers pay rebates. Money a pharmacy pays back to a PBM is something else, which the Labor Department's rule calls pharmacy recoupment.",
   "The pass-through in the 2026 law applies to plan years beginning on or after August 3, 2028, not since February 2026."
  ],
  "s": "https://www.ftc.gov/news-events/news/press-releases/2026/02/ftc-secures-landmark-settlement-express-scripts-lower-drug-costs-american-patients",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-17"
  ]
 },
 {
  "id": "ghr-18",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "data-ai",
   "analyst",
   "solutions"
  ],
  "imp": {
   "data-ai": "less",
   "analyst": "less",
   "solutions": "less"
  },
  "q": "As of December 2026, where does the FTC's insulin case against the three largest PBMs stand?",
  "o": [
   "Express Scripts and Caremark agreed to proposed consent orders in February and July 2026, and the Optum part was withdrawn from adjudication to consider a settlement.",
   "The FTC dropped the case in 2025.",
   "A court fined the three PBMs $7 billion.",
   "All three PBMs signed final orders in 2024."
  ],
  "a": [
   0
  ],
  "e": "Express Scripts agreed on February 4, 2026 and Caremark on July 14, 2026; both were proposed consent orders put out for public comment. The part against the Optum companies was withdrawn from adjudication on June 12, 2026 to consider a proposed consent agreement. The case page still showed the matter as pending (last updated July 14, 2026).",
  "w": [
   "",
   "The case went on: the FTC filed it on September 20, 2024 and reached settlements with two PBMs in 2026.",
   "$7 billion is the FTC's estimate of lower out-of-pocket costs over 10 years from the Express Scripts settlement, not a fine.",
   "The case was filed in September 2024, and no final order was listed as of December 2026."
  ],
  "s": "https://www.ftc.gov/legal-library/browse/cases-proceedings/221-0114-caremark-rx-zinc-health-services-et-al-matter-insulin",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-18"
  ]
 },
 {
  "id": "ghr-19",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "solutions",
   "data-ai",
   "support"
  ],
  "imp": {
   "solutions": "more",
   "data-ai": "less",
   "support": "less"
  },
  "q": "An in-network MRI is billed at $1,800 and allowed at $900. The member has $200 of deductible left and pays 20% coinsurance after it. What does the EOB show?",
  "o": [
   "Plan paid $560, member owes $340, contract write-off $900",
   "Plan paid $720, member owes $180, contract write-off $900",
   "Plan paid $1,280, member owes $520, no write-off",
   "Plan paid $560, member owes $1,240"
  ],
  "a": [
   0
  ],
  "e": "Allowed is billed minus the contract write-off (CO-45): $1,800 minus $900 is $900. The member pays the $200 deductible (PR-1), then 20% of the other $700, which is $140 (PR-2), so the member owes $340. The plan pays $900 minus $340, which is $560. Check: $560 plus $340 is the $900 allowed.",
  "w": [
   "",
   "This skips the $200 deductible, which the member pays before coinsurance starts.",
   "Benefits are figured on the allowed amount, not the billed charge; the $900 over the contract rate is written off.",
   "The $900 write-off carries group code CO, so the contract puts it on the provider, not the member."
  ],
  "s": "https://x12.org/codes/claim-adjustment-reason-codes",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-19"
  ]
 },
 {
  "id": "ghr-20",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "q": "A child is covered by both parents' employer plans, and the parents are married. The mother was born on March 3, 1990 and the father on July 9, 1985. Under the NAIC model birthday rule, which plan pays first?",
  "o": [
   "The mother's plan",
   "The father's plan, because he is older",
   "The plan that has covered the child longer",
   "Each plan pays half"
  ],
  "a": [
   0
  ],
  "e": "For a dependent child of married parents, the plan of the parent whose birthday falls earlier in the calendar year is primary, and the birthday means the month and day only. March 3 comes before July 9, and the year of birth does not count (NAIC Coordination of Benefits Model Regulation). Self-funded employer plans follow their own plan documents. This is general information, not legal advice.",
  "w": [
   "",
   "The rule ignores the year of birth, so age does not decide it.",
   "Length of coverage decides only when earlier rules do not; for a shared birthday it is the parent's coverage that counts.",
   "Plans share equally only when no other order rule decides, and the birthday rule decides here."
  ],
  "s": "https://content.naic.org/sites/default/files/model-law-120.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-20"
  ]
 },
 {
  "id": "ghr-21",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "q": "A postpayment audit flags an inpatient claim paid as MS-DRG 291, Heart Failure and Shock with MCC. The only MCC on the claim is severe malnutrition. What do you check first?",
  "o": [
   "Whether the medical record supports the severe malnutrition diagnosis",
   "Whether the hospital's total charges were higher than the DRG payment",
   "Which APC the stay was grouped to",
   "Whether the member had met the deductible"
  ],
  "a": [
   0
  ],
  "e": "The MCC is what put the stay in DRG 291. If the record does not support it and no other CC or MCC remains, the stay groups to DRG 293, and the overpayment is the difference. CMS's DRG validation review checks that the diagnoses that affect the DRG match the medical record, and OIG found hospitals billed severe malnutrition wrongly on 173 of 200 sampled claims (July 13, 2020).",
  "w": [
   "",
   "A DRG pays a set rate per discharge times the DRG's weight; charges matter only for rare, extremely costly stays.",
   "APCs group outpatient hospital services; an inpatient stay is paid by DRG.",
   "The member's cost sharing does not change which DRG the stay belongs to."
  ],
  "s": "https://oig.hhs.gov/oas/reports/region3/31700010.asp",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-21"
  ]
 },
 {
  "id": "ghr-25",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "solutions",
   "analyst",
   "pm"
  ],
  "imp": {
   "solutions": "more",
   "analyst": "less",
   "pm": "less"
  },
  "q": "A self-funded employer expects $6,000,000 of claims, and its aggregate stop-loss attaches at 125% of expected claims. After the specific stop-loss payments are taken out, the claims that count toward the aggregate come to $7,690,000. How much does the aggregate policy pay?",
  "o": [
   "$1,690,000",
   "$0, because the specific policy already paid",
   "$190,000",
   "$7,500,000"
  ],
  "a": [
   2
  ],
  "e": "The aggregate attachment point is 125% × $6,000,000 = $7,500,000, so the policy pays $7,690,000 minus $7,500,000 = $190,000, and the employer's claims cost stops at $7,500,000. A 2012 federal request for information used 125% of expected claims as its aggregate example.",
  "w": [
   "That subtracts expected claims ($6,000,000), not the attachment point; the employer keeps claims up to 125% of expected.",
   "Specific and aggregate are separate layers; the specific payments are already taken out, and the rest still passes the attachment point.",
   "",
   "$7,500,000 is the attachment point, the most the employer pays, not what the policy pays."
  ],
  "s": "https://www.govinfo.gov/content/pkg/FR-2012-05-01/pdf/2012-10441.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-25"
  ]
 },
 {
  "id": "ghr-26",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "solutions",
   "bi-ae",
   "analyst",
   "pm"
  ],
  "imp": {
   "solutions": "more",
   "bi-ae": "more",
   "analyst": "less",
   "pm": "less"
  },
  "q": "The HR director of a self-funded client asks your digital health program for each employee's name, enrollment date and weight change, to plan next year's benefits. What do you do?",
  "o": [
   "Offer an aggregate, de-identified report with small groups hidden, and send any request for named data to the plan's privacy contact under the plan documents",
   "Send the full list, since a self-funded employer pays the claims and so owns the data",
   "Refuse any report at all, since HIPAA bars employers from all plan data",
   "Send the list marked confidential, so that only HR reads it"
  ],
  "a": [
   0
  ],
  "e": "Under 45 CFR 164.504(f) the plan may give the employer summary health information and enrollment data; other PHI goes only to named staff, for plan administration, after the plan documents are amended and the employer certifies, and never for employment decisions (eCFR, as of December 2026). General information, not legal advice.",
  "w": [
   "",
   "Paying the claims changes nothing under HIPAA: the employer, as plan sponsor, sees PHI only under the plan sponsor rules.",
   "Too strict: summary health information, enrollment data and de-identified aggregates may be shared.",
   "A label is not a firewall: the plan documents must name who may see PHI and limit them to plan administration."
  ],
  "s": "https://www.ecfr.gov/current/title-45/section-164.504",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-26"
  ]
 },
 {
  "id": "ghr-27",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "solutions",
   "analyst",
   "pm"
  ],
  "imp": {
   "solutions": "less",
   "analyst": "less",
   "pm": "less"
  },
  "q": "Which statement about a self-funded employer health plan is right?",
  "o": [
   "It must spend at least 80% to 85% of premiums on care under the medical loss ratio rule",
   "Buying stop-loss insurance turns it into a fully insured plan",
   "ERISA covers it in the same way as a city government's plan",
   "State insurance laws do not reach the plan directly, because ERISA says a plan is not an insurer; the Department of Labor oversees it"
  ],
  "a": [
   3
  ],
  "e": "29 U.S.C. 1144 overrides state laws that relate to employer plans, saves state laws that regulate insurance, and says a plan is not to be treated as an insurer, so state insurance rules reach insured plans through their insurers but not self-funded plans directly. General information, not legal advice.",
  "w": [
   "The medical loss ratio floor applies to insurers; a self-funded employer pays its own claims.",
   "Stop-loss reimburses the employer past an attachment point; the employer still pays the claims, so the plan stays self-funded.",
   "ERISA does not cover government plans, such as a city's, or church plans.",
   ""
  ],
  "s": "https://www.law.cornell.edu/uscode/text/29/1144",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-27"
  ]
 },
 {
  "id": "ghr-28",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "A customer pays $12 for a generic at the pharmacy with a discount card. Which money flow is right?",
  "o": [
   "The customer's health plan pays the card company a rebate for steering the fill",
   "The customer pays the pharmacy $12; the pharmacy pays the PBM behind the card a fee for the claim; the PBM passes part of that fee to the card company",
   "The card company pays the pharmacy the gap between the list price and $12",
   "The customer pays the card company a small fee on each fill"
  ],
  "a": [
   1
  ],
  "e": "Optum Perks says the pharmacy pays the card company each time a card is used, and GoodRx's 2025 annual report (filed February 26, 2026) says PBMs pay it a percentage of the fees they charge pharmacies, or a fixed fee per transaction.",
  "w": [
   "No health plan is involved: a card fill is outside insurance and cannot be combined with it.",
   "",
   "The pharmacy accepts the lower price; nobody pays it the difference.",
   "The card is free to the consumer; the PBM pays the card company."
  ],
  "s": "https://www.sec.gov/Archives/edgar/data/1809519/000180951926000031/gdrx-20251231.htm",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-28"
  ]
 },
 {
  "id": "ghr-29",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "GoodRx averaged 5.7 million Monthly Active Consumers across 2025 and earned $544.0 million of prescription transactions revenue. About how much revenue is that per active consumer per month?",
  "o": [
   "$95.44",
   "$7.95",
   "$45.33",
   "$7.08"
  ],
  "a": [
   1
  ],
  "e": "5.7 million × 12 months = 68.4 million consumer-months, and $544.0 million / 68.4 million = about $7.95 (GoodRx 2025 annual report). It is rough, because one consumer may fill several prescriptions a month.",
  "w": [
   "That is per consumer per year ($544.0 million / 5.7 million); divide by 12 for a month.",
   "",
   "That is total revenue per month in millions ($544.0 million / 12), not per consumer.",
   "That uses the first quarter's 6.4 million consumers, not the year's average of 5.7 million."
  ],
  "s": "https://www.sec.gov/Archives/edgar/data/1809519/000180951926000031/gdrx-20251231.htm",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-29"
  ]
 },
 {
  "id": "ghr-30",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "Fills per user held steady last month, but average savings per fill dropped 12%. What do you check first?",
  "o": [
   "Whether the PBM cut the fee it pays per fill",
   "Whether searches rose, since more searches bring more savings",
   "Nothing yet: wait another month in case it is noise",
   "The mix of fills, plus list prices and how list price is recorded: a shift toward cheap generics lowers savings per fill with no change in discounts"
  ],
  "a": [
   3
  ],
  "e": "Savings per fill is list price minus card price, so it moves with which drugs are filled and with the list price source. GoodRx says most use of its platform is for generics, where dollar savings are small, so a mix shift is the first split to make.",
  "w": [
   "The PBM fee changes the card company's revenue, not the savings a user sees.",
   "Savings per fill is measured on filled prescriptions; more searches do not change it.",
   "A 12% drop with steady fills is worth splitting now; waiting does not tell you why it happened.",
   ""
  ],
  "s": "https://www.sec.gov/Archives/edgar/data/1809519/000180951926000031/gdrx-20251231.htm",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-30"
  ]
 },
 {
  "id": "ghr-31",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "pm",
   "analyst"
  ],
  "imp": {
   "pm": "more",
   "analyst": "less"
  },
  "q": "A metro county has 40,000 Medicare beneficiaries, and CMS's figures say a Medicare Advantage plan there must be ready to cover 4,000 of them. The primary care ratio is 1.67 providers per 1,000. What is the minimum number of primary care providers?",
  "o": [
   "7",
   "6",
   "67",
   "1.67"
  ],
  "a": [
   0
  ],
  "e": "42 CFR 422.116(e) multiplies the ratio by the members the plan must be ready to cover, divides by 1,000 and rounds up to the next whole number: 1.67 × 4,000 / 1,000 = 6.68, so 7 (eCFR, as of December 2026). General information, not legal advice.",
  "w": [
   "",
   "CMS rounds up to the next whole number, so 6.68 becomes 7, not 6.",
   "That uses all 40,000 beneficiaries in the county, not the 4,000 the plan must be ready to cover.",
   "That is the ratio per 1,000, not a count: multiply it by 4,000 and divide by 1,000."
  ],
  "s": "https://www.ecfr.gov/current/title-42/section-422.116",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-31"
  ]
 },
 {
  "id": "ghr-32",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "pm",
   "analyst"
  ],
  "imp": {
   "pm": "more",
   "analyst": "less"
  },
  "q": "A member chose a doctor because the plan's online directory listed her as in network, but she had left the network two months earlier. Under the No Surprises Act, what may the plan charge the member?",
  "o": [
   "Out-of-network cost sharing, since the doctor had left",
   "Nothing at all; the plan must pay the whole bill",
   "No more than in-network cost sharing, counted toward the in-network deductible",
   "Out-of-network cost sharing, but the plan must fix the listing within 90 days"
  ],
  "a": [
   2
  ],
  "e": "42 U.S.C. 300gg-115(b) caps the member's cost sharing at the in-network amount when the member relied on wrong directory information, and counts it toward the in-network deductible and out-of-pocket maximum, for plan years from January 1, 2022. General information, not legal advice.",
  "w": [
   "The law protects members who relied on the directory; the plan bears the cost of its wrong listing.",
   "The member still owes the normal in-network cost sharing, such as a copay.",
   "",
   "The 90-day rule is about verifying the directory, and it does not lift the in-network cap."
  ],
  "s": "https://www.law.cornell.edu/uscode/text/42/300gg-115",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-32"
  ]
 },
 {
  "id": "ghr-33",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "pm",
   "analyst"
  ],
  "imp": {
   "pm": "more",
   "analyst": "less"
  },
  "q": "A directory audit finds one cardiologist listed at 14 offices. Calls reach her at only 2 of them. What do you check first?",
  "o": [
   "Her practice address in NPPES, copied into every record",
   "Nothing: delete her from the directory until she confirms",
   "Nothing: leave all 14, since more offices help the time and distance test",
   "Where each office record came from and whether she has billed claims from each address recently, then verify or remove the rest"
  ],
  "a": [
   3
  ],
  "e": "Group rosters often list every doctor at every office, and in CMS's 2018 directory review a provider listed at an office where they should not have been made up 39.61% of errors. The record's source and recent claims show which offices are real, and the No Surprises Act requires removing entries the plan cannot verify.",
  "w": [
   "NPPES is self-reported and shows the addresses she gave, not proof of where she sees this plan's members.",
   "Deleting her drops her 2 real offices too, and can open an adequacy gap.",
   "Wrong offices make the network look better than it is; a provider must really be there to count.",
   ""
  ],
  "s": "https://www.cms.gov/Medicare/Health-Plans/ManagedCareMarketing/Downloads/Provider_Directory_Review_Industry_Report_Round_3_11-28-2018.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-33"
  ]
 },
 {
  "id": "ghr-34",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "data-ai"
  ],
  "imp": {
   "data-ai": "less"
  },
  "q": "Which person may contribute to an HSA for 2026, with no other coverage unless stated?",
  "o": [
   "A 67-year-old with an HDHP who is enrolled in Medicare Part A",
   "A 45-year-old with a bronze plan bought through the marketplace",
   "A 30-year-old with an HDHP who also has a general-purpose health FSA",
   "A 20-year-old with an HDHP who is claimed as a dependent on a parent's return"
  ],
  "a": [
   1
  ],
  "e": "Under the 2025 tax law, bronze and catastrophic plans available as individual coverage through a marketplace count as HDHPs for months from January 2026 (IRS Notice 2026-5, as of December 2026). Medicare enrollment, a general-purpose FSA and being someone's dependent each block contributions (IRS Publication 969). General information, not tax advice.",
  "w": [
   "Anyone enrolled in Medicare may not contribute, even with an HDHP.",
   "",
   "A general-purpose health FSA is other coverage that blocks HSA contributions; a limited-purpose FSA would not.",
   "A person who can be claimed as someone else's dependent may not contribute."
  ],
  "s": "https://www.irs.gov/pub/irs-drop/n-26-05.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-34"
  ]
 },
 {
  "id": "ghr-35",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "data-ai"
  ],
  "imp": {
   "data-ai": "less"
  },
  "q": "What was the largest source of HealthEquity's revenue in its year to January 31, 2026?",
  "o": [
   "Interchange: fees merchants pay when members use the HSA card",
   "Service fees charged to employers, partners and members",
   "Custodial revenue: earnings on members' HSA cash held by partner insurers, banks and credit unions",
   "A share of the tax that members save"
  ],
  "a": [
   2
  ],
  "e": "HealthEquity's annual report (filed March 17, 2026) shows custodial revenue of $636.8 million, about 48% of $1,313.4 million, against $485.0 million of service revenue and $191.6 million of interchange.",
  "w": [
   "Interchange was real but the smallest part, $191.6 million.",
   "Service revenue, $485.0 million, came second.",
   "",
   "HSA companies earn nothing from members' tax savings; the tax break goes to the member."
  ],
  "s": "https://www.sec.gov/Archives/edgar/data/1428336/000142833626000010/hqy-20260131.htm",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-35"
  ]
 },
 {
  "id": "ghr-36",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "Using CMS's census method, how many of these residents count on December 10, 2026?",
  "x": "Resident | Entry | Discharge or last record\nR1 | 2026-11-02 | none\nR2 | 2026-12-10 | none\nR3 | 2026-11-20 | discharged 2026-12-10\nR4 | 2026-12-01 | discharged 2026-12-20\nR5 | 2026-05-15 | last assessment 2026-06-01, no discharge",
  "o": [
   "3",
   "4",
   "5",
   "2"
  ],
  "a": [
   0
  ],
  "e": "CMS counts a resident from the entry date, stops on the discharge date, and assumes a resident with no assessment for 150 days is gone (Five-Star Technical Users' Guide, September 2026). R1, R2 and R4 count; R3 left that day; R5's 150 days ended on October 29.",
  "w": [
   "",
   "That counts R3 on the discharge date, or counts R5, whose 150 days ran out on October 29.",
   "That counts both R3 and R5.",
   "That leaves out R2, but the entry day counts."
  ],
  "s": "https://www.cms.gov/medicare/provider-enrollment-and-certification/certificationandcomplianc/downloads/usersguide.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-36"
  ]
 },
 {
  "id": "ghr-37",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "A resident's 5-Day PPS assessment has its ARD on day 11 of the Part A stay, and the resident is still on Part A. What does the facility bill?",
  "o": [
   "The default code for days 9 to 11 only",
   "The default code for days 1 to 3, then the HIPPS code from the late assessment for the rest of the stay",
   "Nothing for the whole stay, because the assessment is late",
   "The normal HIPPS code for every day, since the MDS was submitted within 14 days"
  ],
  "a": [
   1
  ],
  "e": "The 5-Day ARD window is days 1 to 8, so day 11 is 3 days out of compliance. The RAI Manual (version 1.20.11, October 2026) says to bill the default rate for days 1 to 3 and the late assessment's HIPPS code for the rest of the Part A stay, unless an IPA is completed. General information, not billing advice.",
  "w": [
   "CMS applies the default days from day 1 of the stay, not to the days after the window.",
   "",
   "That describes a missed assessment after the resident has left Part A; a late one is still billed.",
   "The 14-day limits are for completion and submission; they do not excuse an ARD outside days 1 to 8."
  ],
  "s": "https://www.cms.gov/files/document/final-mds-3-0-rai-manual-v1-20-11-october-2026.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-37"
  ]
 },
 {
  "id": "ghr-38",
  "t": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "less"
  },
  "q": "Which statement about the HIPPS code on a skilled nursing claim is right?",
  "o": [
   "It has one character for each of PT, OT, SLP, nursing and NTA",
   "The billing office picks it from the claim lines",
   "ZZZZZ is the code for the highest-paying groups",
   "The first four characters are the PT/OT, SLP, nursing and NTA groups, and the fifth shows the assessment type"
  ],
  "a": [
   3
  ],
  "e": "RAI Manual chapter 6 (October 2026): PT and OT share the first character; the fifth is the assessment indicator (1 for a 5-Day, 0 for an IPA); CMS software calculates the code from the MDS and validates it; ZZZZZ is the default code, paid at the lowest group in each component.",
  "w": [
   "PT and OT share one character, which leaves room for the assessment indicator.",
   "CMS software calculates it from the MDS, and the facility must bill the code CMS validated.",
   "ZZZZZ is the default code for late days, paid at the lowest group in each component.",
   ""
  ],
  "s": "https://www.cms.gov/files/document/final-mds-3-0-rai-manual-v1-20-11-october-2026.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-38"
  ]
 },
 {
  "id": "ghr-39",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "An application comes in at 3 a.m. Which kind of fraud is it most likely to be?",
  "x": "Name, date of birth and SSN | all belong to one real person, aged 71, in credit bureau data\nPhone | registered to someone else; first seen with this identity today\nEmail | created 2 days ago\nIP address | about 1,500 miles from the home address",
  "o": [
   "Identity theft",
   "A synthetic identity",
   "First-party fraud, such as a bust-out",
   "Account takeover"
  ],
  "a": [
   0
  ],
  "e": "The identity is real and consistent, so it passes 'is the identity real?'. It fails 'is the applicant that person?', because the phone, email and IP don't fit the victim. That matches SentiLink's top identity theft signals for the first half of 2026, led by a phone that isn't the applicant's (20.8%) and unusual phone geography (19.8%).",
  "w": [
   "",
   "A synthetic identity has a name, date of birth and SSN that don't all belong to one real person; here all three fit one real person.",
   "In first-party fraud the applicant uses their own identity and contact data; here the contact data belongs to someone else.",
   "Account takeover hits an existing account after onboarding; this is a new application."
  ],
  "s": "https://insight.sentilink.com/hubfs/Collateral/SentiLink_Fraud_Report_1H_2026.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-39"
  ]
 },
 {
  "id": "ghr-40",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "An applicant's SSN was issued when they were 29, and they have a 2-year credit file. A colleague wants to decline the application as synthetic. What do you say?",
  "o": [
   "Agree: an SSN issued in adulthood proves a synthetic identity.",
   "It is a reason to look further, not proof: people who came to the US as adults get SSNs late. Check whether the name, date of birth and SSN belong together and whether the rest of the history fits.",
   "Ignore it: since 2011 an SSN's issue date can't be known, so it carries no signal.",
   "Decline only if the applicant used an ITIN before, since ITIN users carry more identity theft risk."
  ],
  "a": [
   1
  ],
  "e": "A late SSN is normal for people who arrived as adults, and it also shows up in fraud: SentiLink's 2026 mailbox case found dormant identities of real immigrants, with SSNs issued years after birth, used by other people. So it is a lead to combine with the core data match, the contact data and the links.",
  "w": [
   "A late SSN fits many real immigrants, so on its own it proves nothing.",
   "",
   "Random assignment since June 25, 2011 means the digits no longer show a state, but issue dates are still known from other data, as SentiLink's 2026 case shows, and stay a useful signal.",
   "SentiLink found no higher identity theft risk in ITIN applications in 2025 or the first half of 2026."
  ],
  "s": "https://www.sentilink.com/resources/blog/what-a-fraud-factory-looks-like",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-40"
  ]
 },
 {
  "id": "ghr-41",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "An auto insurance applicant lists a relative's address in a cheaper county, but the car is kept overnight at the applicant's own home in a costlier county. What is this called?",
  "o": [
   "Claims fraud",
   "A synthetic identity",
   "Rate evasion through a misstated garaging address",
   "Account takeover"
  ],
  "a": [
   2
  ],
  "e": "Rate evasion is misstating where a car is garaged (kept overnight) or who drives it, to get a lower premium. New York's Department of Financial Services has insurers report each year how many insureds did this and the premium lost, and on August 12, 2026 New Jersey fined a driver $2,500 for a New Jersey garaging address when the car was kept mainly in Massachusetts.",
  "w": [
   "Claims fraud lies about a loss after the policy starts; this lie is at the quote, before any claim.",
   "The applicant used their own real identity; only the car's address is false.",
   "",
   "Account takeover means someone else takes over an existing account; here the policyholder is the one lying."
  ],
  "s": "https://www.dfs.ny.gov/apps_and_licensing/insurance_companies/fraud_reporting_and_information/rate_evasion_form_instruct",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-41"
  ]
 },
 {
  "id": "ghr-42",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "A lender expects 1.2 million eCBSV checks next year. Using SSA's tiers, what will each check cost on average?",
  "x": "Tier | Checks a year | Annual fee\n5 | 500,001 to 1 million | $470,000\n6 | 1,000,001 to 2.5 million | $907,500\n7 | 2,500,001 to 5 million | $1,765,500",
  "o": [
   "About $0.36",
   "About $0.47",
   "About $0.76",
   "About $1.47"
  ],
  "a": [
   2
  ],
  "e": "1.2 million checks fall in tier 6, which costs $907,500 for the year whether you use 1.2 million or 2.5 million checks: $907,500 ÷ 1,200,000 = about $0.76 a check. SSA set these tiers from April 7, 2025 and kept them for fiscal year 2026 (as of December 2026).",
  "w": [
   "That is $907,500 ÷ 2.5 million. You pay the whole tier fee, so divide by the checks you actually use.",
   "That is tier 5's $470,000 ÷ 1 million. Tier 5 stops at 1 million checks, so 1.2 million needs tier 6.",
   "",
   "That is tier 7's $1,765,500 ÷ 1.2 million. Tier 7 starts after 2.5 million checks, so you don't need it."
  ],
  "s": "https://www.govinfo.gov/content/pkg/FR-2026-03-23/html/2026-05600.htm",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-42"
  ]
 },
 {
  "id": "ghr-43",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst",
   "data-ai"
  ],
  "imp": {
   "analyst": "more",
   "data-ai": "more"
  },
  "q": "An eCBSV check returns a match for an applicant's name, date of birth and SSN. What can you conclude?",
  "o": [
   "The applicant is the person the SSN belongs to.",
   "SSA has also screened the person against OFAC's sanctions list.",
   "The bank's identity rule is now fully met, so no other check is needed.",
   "The three elements belong together in SSA's records, so the identity is probably not synthetic; a thief using a real person's data would still pass."
  ],
  "a": [
   3
  ],
  "e": "SSA says eCBSV does not authenticate the identity of the number holder; it answers only whether the data matches its records, with a death indicator (notice of March 23, 2026). Proving that the applicant is that person needs another check, such as a phone, device, or document and selfie check.",
  "w": [
   "A stolen identity passes, because its data really does belong together; SSA says the service doesn't authenticate the person.",
   "eCBSV checks only SSA's records; screening against the SDN list is a separate step.",
   "The rule asks for risk-based verification of the whole identity, address included, and procedures for mismatches; one data match is one piece of that. General information, not legal advice.",
   ""
  ],
  "s": "https://www.govinfo.gov/content/pkg/FR-2026-03-23/html/2026-05600.htm",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-43"
  ]
 },
 {
  "id": "ghr-44",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "data-ai",
   "analyst"
  ],
  "imp": {
   "data-ai": "more",
   "analyst": "less"
  },
  "q": "Your screening tool flags a new customer with a name score of 92 against an SDN entry. What do you do first?",
  "o": [
   "Block the account and report it to OFAC within 10 business days.",
   "Compare the rest of the entry, such as date and place of birth, nationality, passport or ID numbers and address, with the customer's data.",
   "Ask OFAC to confirm whether it is a match.",
   "Raise the tool's threshold to 95 so that this alert and others like it go away."
  ],
  "a": [
   1
  ],
  "e": "OFAC's FAQ 5 (updated September 9, 2026) says to compare the full entry, and notes that many alerts are false positives. A name score measures only how alike the names are. If the other identifiers clearly differ, record why and clear it; if they fit, check licenses, then block or reject and report within 10 business days. General information, not legal advice.",
  "w": [
   "Blocking comes only after the comparison shows a likely true match; a name score alone isn't one.",
   "",
   "OFAC says it does not confirm potential matches or false positives; the firm decides and documents.",
   "OFAC recommends no threshold, and tuning an alert away can hide true matches; its 2019 framework names screening tool faults among the causes of violations."
  ],
  "s": "https://ofac.treasury.gov/faqs/5",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-44"
  ]
 },
 {
  "id": "ghr-45",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "A team labeled 12,000 fraud cases last month. A second reviewer re-labels a random 200 and finds 6 wrong. What is the best summary?",
  "o": [
   "Exactly 360 labels are wrong.",
   "3% are wrong, give or take half a point.",
   "200 is too small a sample to say anything.",
   "About 3% are wrong, with a 95% interval of about 1.4% to 6.4%, so roughly 170 to 770 wrong labels in the 12,000."
  ],
  "a": [
   3
  ],
  "e": "6 ÷ 200 = 3.0%. The Wilson 95% interval for 6 of 200 runs from about 1.4% to 6.4%, which is about 170 to 770 of 12,000 labels. A sample of about 280 would narrow it to roughly plus or minus 2 points (1.96² × 0.03 × 0.97 ÷ 0.02² = 279.5).",
  "w": [
   "360 is 3% of 12,000, but a sample gives a range, not an exact count.",
   "With 200 cases the interval is several points wide, not half a point.",
   "200 cases already give a usable range; more cases only make it narrower.",
   ""
  ],
  "s": "https://jobs.ashbyhq.com/sentilink/3aa87c92-1dfa-4959-ad79-c87ec55f4b4c",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-45"
  ]
 },
 {
  "id": "ghr-46",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "A closed-end personal loan is 40 days past due when the lender finds that it was opened with a stolen identity. By when should it be charged off, and how is the loss booked?",
  "o": [
   "By 130 days past due, 90 days after discovery; book it to the allowance for credit losses.",
   "By 120 days past due, the closed-end limit, because it comes before 90 days after discovery; book it as an operating loss, not a credit loss.",
   "At 180 days past due, like a credit card; book it as a credit loss.",
   "Only after the victim files a police report; until then it stays a normal loan."
  ],
  "a": [
   1
  ],
  "e": "The interagency retail credit policy (2000) charges off fraudulent loans within 90 days of discovery or within the normal time frames, 120 days past due for closed-end loans and 180 for open-end, whichever is shorter. Here 90 days after discovery is 130 days past due, so 120 comes first. The OCC's handbooks ask that fraud losses be kept apart from credit losses and booked as operating losses; for cards, fraud by someone other than the cardholder goes to other noninterest expense. General information, not legal advice.",
  "w": [
   "The policy takes whichever is shorter, and 120 days comes before 130; and a stolen identity loss is an operating loss, not a credit loss.",
   "",
   "180 days applies to open-end loans such as cards; this loan is closed-end.",
   "The clock starts when the lender discovers the fraud, not when a victim files a report."
  ],
  "s": "https://www.federalreserve.gov/frrs/guidance/uniform-retail-credit-classification-and-account-management-policy.htm",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-46"
  ]
 },
 {
  "id": "ghr-47",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "data-ai"
  ],
  "imp": {
   "data-ai": "more"
  },
  "q": "You design a KYC review agent for account opening. Which action may the agent take on its own?",
  "o": [
   "File a suspicious activity report when it sees links to a known ring.",
   "Clear a possible sanctions match because the name score was under 90.",
   "Approve an application where every check passed (data match, document and selfie, no sanctions alert), writing each check and result to the audit trail.",
   "Close an existing customer's account after a login from a new device."
  ],
  "a": [
   2
  ],
  "e": "An approval where every check passed is low risk and easy to audit, so it can be automated with a full record. Actions that hurt a customer or create a legal record, such as a report to FinCEN, clearing a sanctions alert or closing an account, go to a person with the agent's evidence attached. The bank identity rule also asks the bank to write down how it resolved each real mismatch it found. General information, not legal advice.",
  "w": [
   "A suspicious activity report is a legal filing, due within 30 days of first detection; the agent drafts the case and a trained person decides.",
   "A name score alone can't clear an alert; a person compares the full entry and documents the decision, and OFAC recommends no fixed threshold.",
   "",
   "A new device alone is weak evidence; step up with a one-time code first, and leave closing an account to a person."
  ],
  "s": "https://www.ecfr.gov/current/title-31/section-1020.220",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-47"
  ]
 },
 {
  "id": "ghr-53",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "A lender reviews the riskiest 1 percent of applications. Using the exhibit, what are the capture rate, the precision and the false positive ratio at that cutoff?",
  "x": "200,000 applications, 1,000 frauds, riskiest band first\nband | applications | frauds\nto 0.10% | 200 | 120\nto 0.25% | 300 | 130\nto 0.50% | 500 | 130\nto 1% | 1,000 | 120",
  "o": [
   "Capture 50 percent, precision 25 percent, 3 good applications flagged per fraud",
   "Capture 25 percent, precision 50 percent, 1 good application flagged per fraud",
   "Capture 50 percent, precision 12 percent, about 7.3 good applications flagged per fraud",
   "Capture 50 percent, precision 25 percent, false positive ratio 0.75 percent"
  ],
  "a": [
   0
  ],
  "e": "The four bands hold 2,000 applications, 1 percent of the file, and 120 + 130 + 130 + 120 = 500 frauds. Capture is 500 / 1,000 = 50 percent of all fraud. Precision is 500 / 2,000 = 25 percent. The other 1,500 flagged applications are good, so the false positive ratio is 1,500 / 500 = 3 good applications per fraud, the same as (1 - 0.25) / 0.25. Lift is 25 / 0.5 = 50. SentiLink reports its retrostudies this way, as precision and recall in rank-ordered segments of applications (blog of 2026-05-05).",
  "w": [
   "",
   "This swaps the two. Capture divides by all 1,000 frauds, precision by the 2,000 applications flagged.",
   "12 percent is the fraud rate of the band from 0.5 to 1 percent alone, 120 of 1,000. Precision at the cutoff counts every band from the riskiest down to it.",
   "0.75 percent is the textbook false positive rate, 1,500 good applications flagged out of 199,000 goods. The false positive ratio counts good applications per fraud caught: 3 to 1."
  ],
  "s": "https://www.sentilink.com/resources/blog/what-goes-into-a-sentilink-retrostudy",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-53"
  ]
 },
 {
  "id": "ghr-54",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "A vendor's product page says its score catches 92 percent of synthetic fraud in the riskiest 3 percent of applicants at a 2:1 good-to-bad ratio. What share of the flagged applicants are fraud?",
  "o": [
   "About 33 percent",
   "About 67 percent",
   "92 percent",
   "3 percent"
  ],
  "a": [
   0
  ],
  "e": "A 2:1 good-to-bad ratio means 2 good applicants flagged for each fraud caught, so 1 in every 3 flagged applicants is fraud: precision = 1 / (1 + 2), about 33 percent. That ratio is the false positive ratio, stated on Socure's Sigma Synthetic Fraud page (updated 2026-12-18); its tech blog of 2026-07-15 calls the same idea \"a false positive rate of 1:1\". The 92 percent is capture, the share of all synthetic fraud that lands in the flagged 3 percent, and 3 percent is the review rate. All three are the vendor's own claims.",
  "w": [
   "",
   "Two thirds of the flagged applicants are good, not fraud: the ratio puts 2 goods beside each fraud.",
   "92 percent is the capture rate, the share of all synthetic fraud that falls in the flagged group, not the share of the group that is fraud.",
   "3 percent is the review rate, the share of all applicants flagged."
  ],
  "s": "https://www.socure.com/products/sigma-synthetic-fraud",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-54"
  ]
 },
 {
  "id": "ghr-55",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "A prospect plans to decline the riskiest 0.1 percent of applications outright and review the next 0.9 percent. Your draft readout shows ten equal bands of 10 percent each. What do you change first?",
  "o": [
   "Cut finer bands at the top, such as 10, 25 and 50 basis points and 1 percent, and check that the file holds enough frauds in each to trust its rate.",
   "Nothing. The top 10 percent band already covers both decisions.",
   "Replace the table with the AUC, which covers every cutoff at once.",
   "Report the KS statistic, which gives the best cutoff."
  ],
  "a": [
   0
  ],
  "e": "Both decisions sit inside the top 10 percent band: 0.1 percent is 10 basis points, and 1 percent is 100. A band ten times wider than the review rate hides the precision the prospect will live with. SentiLink reports its retrostudies at the riskiest 10, 25 and 50 basis points for this reason (blog of 2026-05-05). Fine bands need a big file: 10 basis points of 200,000 applications is only 200 applications, and SentiLink asks for at least 100,000.",
  "w": [
   "",
   "The top 10 percent mixes the riskiest 0.1 percent with 9.9 percent of milder cases, so its precision and capture describe neither decision.",
   "AUC averages over all cutoffs, mostly ones the prospect will never use, and two scores with equal AUC can differ a lot in the top 1 percent.",
   "KS marks the cutoff with the largest gap between frauds and goods, often deep in the table, such as a 10 percent review rate. The prospect's decisions and costs do not enter it."
  ],
  "s": "https://www.sentilink.com/resources/blog/what-goes-into-a-sentilink-retrostudy",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-55"
  ]
 },
 {
  "id": "ghr-56",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "From the exhibit, what is the KS statistic of the score, and at which review rate is it reached?",
  "x": "review rate | cumulative share of frauds | cumulative share of goods\n1% | 50.0% | 0.75%\n3% | 67.0% | 2.68%\n5% | 75.0% | 4.65%\n10% | 83.0% | 9.63%\n30% | 93.0% | 29.68%",
  "o": [
   "73.37 points, at a 10 percent review rate",
   "93.00 points, at a 30 percent review rate",
   "49.25 points, at a 1 percent review rate",
   "83.00 points, at a 10 percent review rate"
  ],
  "a": [
   0
  ],
  "e": "KS is the largest gap between the cumulative share of frauds and the cumulative share of goods, in percentage points: 49.25 at 1 percent, 64.32 at 3, 70.35 at 5, 73.37 at 10 and 63.32 at 30 percent. The largest is 73.37, at 10 percent. The Federal Reserve's 2007 report on credit scoring defines KS this way, from 0 (no separation) to 100 (perfect). The KS cutoff is usually not the client's cutoff: here it sits at 10 percent, far deeper in the table than a 1 percent review rate.",
  "w": [
   "",
   "93.00 is the cumulative share of frauds at 30 percent. KS subtracts the goods, which leaves 63.32 there.",
   "49.25 is the gap at 1 percent, but the gap keeps growing down to the 10 percent edge.",
   "83.00 is the cumulative share of frauds at 10 percent. Subtracting the 9.63 percent of goods gives 73.37."
  ],
  "s": "https://www.federalreserve.gov/boarddocs/rptcongress/creditscore/creditscore.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-56"
  ]
 },
 {
  "id": "ghr-57",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "A band table gives a score an AUC of 0.9226. Which statement about its Gini coefficient is right?",
  "o": [
   "It is 2 x 0.9226 - 1 = 0.845, on a scale where 0 means random ranking and 1 perfect ranking.",
   "It is 0.9226 / 2 = 0.461, half the AUC.",
   "It means the score ranks 84.5 percent of applications correctly.",
   "It is the Gini impurity of the file, which a decision tree makes as small as it can."
  ],
  "a": [
   0
  ],
  "e": "For a yes or no label, Gini = 2 x AUC - 1. The Basel Committee's working paper on validating rating systems (May 2005) shows that the accuracy ratio, also called the Gini coefficient, equals 2 x AUC - 1, so an AUC of 0.5 gives 0 and an AUC of 1 gives 1. Here 2 x 0.9226 - 1 = 0.845. This Gini shares only a name and the Lorenz-curve picture with the Census Bureau's Gini index of income inequality, and it is unrelated to Gini impurity in decision trees.",
  "w": [
   "",
   "Half the AUC has no meaning as a score measure. The formula is 2 x AUC - 1.",
   "AUC, not Gini, has a pair meaning: a random fraud outranks a random good about 92 times in 100. Neither number is a share of applications ranked or decided correctly.",
   "Gini impurity measures how mixed one tree node is: 1 minus the sum of the squared class shares, 0.00995 for a file with 0.5 percent fraud. It says nothing about how a score ranks."
  ],
  "s": "https://www.bis.org/publications/studies-validation-internal-rating-systems-revised.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-57"
  ]
 },
 {
  "id": "ghr-58",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "Two vendors score the same 200,000 applications. The lender reviews the riskiest 1 percent. Which score should it choose, and why?",
  "x": "measure | score A | score B\nAUC | 0.9226 | 0.9225\nKS | 73.37 | 72.36\nfrauds caught at a 1% review rate | 500 of 1,000 | 300 of 1,000\nfrauds caught at a 30% review rate | 930 | 950",
  "o": [
   "Score A, because at the lender's 1 percent review rate it catches 200 more frauds for the same 2,000 reviews.",
   "Score B, because it catches more fraud by the 30 percent review rate.",
   "Either one, because equal AUCs mean equal value.",
   "Score A, because its KS is higher."
  ],
  "a": [
   0
  ],
  "e": "AUC sums up a score over all cutoffs, and KS picks one cutoff far down the table: here both KS values sit at a 10 percent review rate. The lender works at 1 percent, where score A catches 500 frauds and score B 300 with the same 2,000 reviews. At $2,500 a fraud that is $500,000 a year (made-up numbers). SentiLink's retrostudy guide reports precision and recall at rank-ordered cuts for this reason: it says they isolate model performance from either vendor's threshold choices (blog of 2026-05-05).",
  "w": [
   "",
   "The lender never reviews 30 percent of applications, so B's edge there buys nothing.",
   "Equal AUCs can hide very different curves: A is far ahead in the top 1 percent and B slightly ahead lower down.",
   "The choice is right but the reason is weak: the KS values differ by 1 point and both sit at a 10 percent review rate, far from the lender's cutoff."
  ],
  "s": "https://www.sentilink.com/resources/blog/what-goes-into-a-sentilink-retrostudy",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-58"
  ]
 },
 {
  "id": "ghr-59",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "A retro study covers applications from January 2025 to October 2026, with outcomes through November 2026. The fraud rate is 0.5 percent for the 2025 applications and 0.15 percent for those from the last six months. The client asks whether fraud is falling. What do you check first?",
  "o": [
   "How long each account has been on the books, and the fraud rate by months on book, because young accounts have not had time to show their fraud.",
   "Whether the score has stopped working on recent applications, and retrain it on the newest months.",
   "Nothing: report that fraud fell by 70 percent in 2026.",
   "Drop the 2025 applications, because the newest data matters most."
  ],
  "a": [
   0
  ],
  "e": "Fraud shows up late, through charge-offs, closures and reports that come months after an account opens. SentiLink calls 6 months of seasoning a reasonable floor and 12 to 24 months better, and says synthetic fraud losses taper around 24 to 36 months on book (blog of 2026-05-05). Applications from May to October 2026 have only about 1 to 7 months on book by the end of November, so a low rate is expected even if fraud is flat. Compare fraud rates at the same months on book, as with loan vintages.",
  "w": [
   "",
   "Low fraud in young accounts is a delay in the labels, not proof that the score fails; retraining on unripe labels would teach the model the wrong answer.",
   "A drop that comes only from account age is not a trend. Compare at equal months on book first.",
   "The 2025 accounts are the seasoned ones whose outcomes can be trusted; dropping them keeps only the unripe labels."
  ],
  "s": "https://www.sentilink.com/resources/blog/what-goes-into-a-sentilink-retrostudy",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-59"
  ]
 },
 {
  "id": "ghr-60",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "A lender sends only booked accounts for a head-to-head retro study. Its rules declined 40,000 other applications that year, many for suspected fraud. What is the best way to handle the declines?",
  "o": [
   "Ask for the declines with their reason tags, show where they fall in each score's bands, and keep them out of capture and precision, saying so in the readout.",
   "Ignore them: without outcomes they cannot change the result.",
   "Give each decline the fraud rate of booked accounts with a similar score, and count them as real outcomes.",
   "Count every decline as fraud, since the rules turned them away."
  ],
  "a": [
   0
  ],
  "e": "Booked accounts hold only the fraud that got past the old rules, so a study on them alone measures each score on the leftover fraud and leaves the front door out. SentiLink asks for top-of-funnel rejects with reason tags (fraud, credit, or the customer identification program, CIP) because without them a study measures a model only on traffic the client has already filtered (blog of 2026-05-05). Filling in outcomes for declines is reject inference: an OCC economics working paper (December 2004) shows that assigning them outcomes predicted from the approved accounts adds no new information and gives a false sense of precision.",
  "w": [
   "",
   "Leaving them out changes what the study measures: the fraud the rules stopped is missing, which flatters a challenger against whatever did the stopping.",
   "This is reject inference by assumption: the filled-in outcomes repeat the approved accounts' data and make the result look more precise than it is.",
   "Many declines were for credit or failed identity checks, not fraud, and some fraud declines were wrong, so this overstates the fraud the scores would catch."
  ],
  "s": "https://occ.treas.gov/publications-and-resources/publications/economics/working-papers-archived/economic-working-paper-2004-5.html",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-60"
  ]
 },
 {
  "id": "ghr-61",
  "t": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "In a head-to-head retro study on 200,000 booked applications, at the lender's 1 percent review rate score A catches 500 frauds and score B 300. Each fraud costs $2,500 on average, each review costs $25, and a review stops each fraud it sees. How much more a year does score A save than score B?",
  "o": [
   "$500,000",
   "$1,200,000",
   "$450,000",
   "$1,250,000"
  ],
  "a": [
   0
  ],
  "e": "Both scores send the same 2,000 applications to review, so the review cost, 2,000 x $25 = $50,000, is the same and cancels. The difference is 200 extra frauds x $2,500 = $500,000. On its own, score A saves 500 x $2,500 - $50,000 = $1,200,000 and score B $700,000. SentiLink's guide asks that the dollar figures from both vendors in a head-to-head compare like for like (blog of 2026-05-05). The numbers are made up.",
  "w": [
   "",
   "$1,200,000 is what score A saves on its own after review costs, not its edge over score B.",
   "This subtracts the $50,000 review cost from the difference, but both scores pay it, so it cancels.",
   "$1,250,000 is score A's losses avoided before review costs, and it ignores score B."
  ],
  "s": "https://www.sentilink.com/resources/blog/what-goes-into-a-sentilink-retrostudy",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-61"
  ]
 },
 {
  "id": "ghr-65",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm"
  ],
  "imp": {
   "pm": "more"
  },
  "q": "Which statement about a material weakness in internal control over financial reporting is right?",
  "o": [
   "It is a deficiency, or a combination of deficiencies, with a reasonable possibility that a material misstatement of the annual or interim statements is not prevented or detected on time.",
   "It is any control the auditor found not working in at least one sampled item.",
   "It is a significant deficiency that is still open at year end.",
   "Management may still conclude that internal control is effective if it has a plan to fix the weakness next year."
  ],
  "a": [
   0
  ],
  "e": "PCAOB AS 2201 (Appendix A) defines a material weakness this way. Under SEC Regulation S-K Item 308, management must disclose it and is not permitted to conclude that internal control is effective while one or more material weaknesses exist. General information, not legal advice.",
  "w": [
   "",
   "One failed sample item is an exception. It may or may not point to a deficiency, and a deficiency is a material weakness only if it meets the severity test in the definition.",
   "Age does not decide severity. A significant deficiency is less severe than a material weakness by definition, whether or not it is fixed by year end.",
   "Item 308 says management is not permitted to conclude that internal control is effective while one or more material weaknesses exist, whatever the plan to fix them."
  ],
  "s": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-65"
  ]
 },
 {
  "id": "ghr-66",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm",
   "devops"
  ],
  "imp": {
   "pm": "more",
   "devops": "less"
  },
  "q": "An auditor tests the control 'every production change to billing has an approved ticket before release'. What is the exception rate in the sample?",
  "x": "Deploys in the period, from the deploy tool: 180\nDeploys with a linked change ticket: 176\nSample picked from all 180: 25\nSample results: 23 approved before release | 1 approved after release | 1 with no ticket",
  "o": [
   "4%",
   "8%",
   "2.2%",
   "1.1%"
  ],
  "a": [
   1
  ],
  "e": "2 of the 25 sampled deploys failed the control: one was approved only after it went live, and one had no ticket at all. 2 / 25 = 8%. A late approval is an exception, because the control is approval before release.",
  "w": [
   "4% counts only the deploy with no ticket (1 / 25). An approval given after the release also fails a control that requires approval first.",
   "",
   "2.2% is the 4 unlinked deploys out of the whole population (4 / 180). It is a red flag to raise before sampling, but it is not the sample's exception rate.",
   "1.1% divides the 2 sample exceptions by the population of 180. The rate is measured on the 25 items tested."
  ],
  "s": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-66"
  ]
 },
 {
  "id": "ghr-67",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm",
   "devops"
  ],
  "imp": {
   "pm": "more",
   "devops": "less"
  },
  "q": "On a three-person team, the engineer who writes changes to the billing system must also deploy them. Which step best keeps separation of duties for the SOX audit?",
  "o": [
   "Have the engineer approve their own ticket before each deploy, so every change still has an approval.",
   "Add a weekly review, with a recorded sign-off, in which another person matches every deploy in the deploy log to an approved ticket.",
   "Give the engineer a standing admin account so deploys need fewer steps and fail less often.",
   "Nothing: SOX does not apply to teams of fewer than five people."
  ],
  "a": [
   1
  ],
  "e": "When duties cannot be split, a compensating control helps: a second person checks, with a record, that every deploy matched an approved ticket. PCAOB AS 2201 notes that smaller companies may have fewer chances to segregate duties, and that the auditor then evaluates whether alternative controls meet the objective.",
  "w": [
   "Self-approval is what separation of duties forbids: the same person makes and approves the change.",
   "",
   "A standing admin account widens privileged access and removes a check, so it makes the problem worse.",
   "SOX applies to the company's internal control over financial reporting, whatever the team size. The billing system is in scope because it feeds revenue."
  ],
  "s": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-67"
  ]
 },
 {
  "id": "ghr-68",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm"
  ],
  "imp": {
   "pm": "less"
  },
  "q": "A hedge fund's auditor needs evidence that the fund's crypto custodian recorded deposits and withdrawals correctly through the fund's year. Which report fits best?",
  "o": [
   "A SOC 1 Type II report",
   "A SOC 2 Type I report",
   "A SOC 3 report",
   "A SOC 1 Type I report"
  ],
  "a": [
   0
  ],
  "e": "A SOC 1 covers controls relevant to clients' internal control over financial reporting and is meant for clients and their auditors (AICPA). A Type II adds tests of operating effectiveness throughout a period, which an auditor needs for a whole year (GAO Financial Audit Manual glossary, June 2025).",
  "w": [
   "",
   "A SOC 2 covers the Trust Services Criteria, such as security, not financial reporting objectives, and a Type I tests nothing over time.",
   "A SOC 3 is a general-use summary on the Trust Services Criteria, without the detailed tests an auditor relies on.",
   "A Type I covers the design as of one date only; it says nothing about whether the controls worked through the year."
  ],
  "s": "https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-1",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-68"
  ]
 },
 {
  "id": "ghr-69",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm"
  ],
  "imp": {
   "pm": "less"
  },
  "q": "A custodian's SOC 1 Type II report uses the carve-out method for its cloud hosting provider. What does that mean for you as a reader?",
  "o": [
   "The provider's relevant controls are outside the report and the auditor's tests, so you need other evidence about them, such as the provider's own report.",
   "The service auditor tested the provider's controls, found exceptions, and so carved them out of the opinion.",
   "The report period was cut short because the custodian changed cloud providers.",
   "The provider's controls are covered, because the custodian chose the provider and monitors it."
  ],
  "a": [
   0
  ],
  "e": "Under the carve-out method, management's description names the subservice organization's services but leaves its control objectives and controls out of the description and out of the service auditor's scope (AT-C 320.08, quoted in GAO's Financial Audit Manual, section 640, June 2026). A user auditor who needs those controls must get evidence another way.",
  "w": [
   "",
   "Carve-out is a scoping choice made before testing, not the result of failed tests.",
   "Carve-out is about which companies' controls are in scope, not about the length of the period.",
   "Choosing and monitoring a provider does not put its controls in the report; under carve-out they are left out of the description and the tests."
  ],
  "s": "https://www.gao.gov/assets/gao-26-107706.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-69"
  ]
 },
 {
  "id": "ghr-70",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm"
  ],
  "imp": {
   "pm": "less"
  },
  "q": "The fund's fiscal year is January 1 to December 31, 2026. The custodian's SOC 1 Type II covers October 1, 2025 to September 30, 2026. What is the gap, and what usually covers it?",
  "o": [
   "3 months; a bridge letter from the custodian's management and questions about changes, with more procedures if the auditor needs them",
   "None; any 12-month report covers any 12-month fiscal year",
   "9 months; a new Type I report as of December 31",
   "3 months; a bridge letter, which is the service auditor's opinion on those months"
  ],
  "a": [
   0
  ],
  "e": "The report covers January to September 2026, 9 of the fund's 12 months (75%), so October 1 to December 31 is not covered. GAO's Financial Audit Manual lists additional procedures for such a gap: reviewing a bridge or gap letter, reviewing a report for another period, or testing the controls, and asking management about changes.",
  "w": [
   "",
   "The report must cover the period the user auditor relies on. Three months of the fund's year fall after the report ends.",
   "9 months is the part the report does cover. A Type I as of one date would also test nothing over the 3-month gap.",
   "A bridge letter is management's own statement. Microsoft calls its bridge letters self-attestations, not reports based on examinations by the auditor."
  ],
  "s": "https://www.gao.gov/assets/gao-26-107706.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-70"
  ]
 },
 {
  "id": "ghr-71",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "solutions",
   "pm"
  ],
  "imp": {
   "solutions": "less",
   "pm": "less"
  },
  "q": "A client's trial balance export, with debits positive and credits negative, sums to 30,000 instead of 0. Which account most likely has the wrong sign?",
  "x": "1000 Cash | Asset | 52,000\n1200 Accounts receivable | Asset | 18,000\n2000 Accounts payable | Liability | 15,000\n4000 Revenue | Income | -95,000\n6000 Salaries | Expense | 40,000\nSum | | 30,000",
  "o": [
   "Cash",
   "Accounts payable",
   "Revenue",
   "Salaries"
  ],
  "a": [
   1
  ],
  "e": "A liability normally has a credit balance, so accounts payable should be -15,000. One wrong sign moves the sum by twice the balance: 2 times 15,000 = 30,000. With -15,000 the sum is 0, and debits (52,000 + 18,000 + 40,000 = 110,000) equal credits (15,000 + 95,000 = 110,000).",
  "w": [
   "Cash is an asset with a normal debit balance, so positive is right. A wrong sign on cash would put the sum off by 104,000 (twice 52,000), not 30,000.",
   "",
   "Revenue is a credit, so negative is right. A wrong sign on revenue would put the sum off by 190,000.",
   "Salaries is an expense with a normal debit balance, so positive is right. A wrong sign there would put the sum off by 80,000."
  ],
  "s": "https://help.fieldguide.io/en/articles/9648336-set-up-a-trial-balance-sheet",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-71"
  ]
 },
 {
  "id": "ghr-72",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "solutions",
   "pm"
  ],
  "imp": {
   "solutions": "less",
   "pm": "less"
  },
  "q": "Which row belongs in a risk and control matrix?",
  "o": [
   "Risk: unapproved changes reach billing. Control: the deploy tool blocks a release without an approved ticket. Owner: release manager. Frequency: each release. Test: inspect a sample of releases.",
   "Policy: all staff follow the change management policy.",
   "Account 4000 Subscription revenue, mapped to the Revenue line.",
   "Request: export of all production changes, from the release manager, due March 3."
  ],
  "a": [
   0
  ],
  "e": "A control matrix row ties one risk to one control, with its owner, frequency and test. Fieldguide's risk control matrix sheet, for example, holds a client's controls, tests and extra control data, and its import requires Control Activity (help page updated 2026-10-22).",
  "w": [
   "",
   "A policy statement is not a control: it has no specific activity, owner, frequency or test.",
   "That is chart of accounts mapping for the trial balance, not a control.",
   "That is an item on the PBC list, the auditor's request list. It may supply evidence for a control, but it is not a control."
  ],
  "s": "https://help.fieldguide.io/en/articles/7207218-import-a-sheet",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-72"
  ]
 },
 {
  "id": "ghr-73",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "solutions",
   "pm"
  ],
  "imp": {
   "solutions": "less",
   "pm": "less"
  },
  "q": "In a SOX audit, the auditor asks for the list of everyone who left the company during the year, to test that their access was removed. What do you check first before sending it?",
  "o": [
   "That the list is a complete export from the HR system of record for the whole year, with how and when it was pulled.",
   "That the list includes only the leavers whose offboarding went smoothly.",
   "That today's user directory shows no former staff, in a screenshot taken now.",
   "That the IT manager signs a statement that all leavers were removed."
  ],
  "a": [
   0
  ],
  "e": "The auditor samples from the population you provide, so it must be complete and accurate. PCAOB AS 1105 tells auditors to test the accuracy and completeness of information the company produces, or the controls over it, and says inquiry alone is not sufficient evidence.",
  "w": [
   "",
   "Leaving out the hard cases makes the population incomplete, which can undo the whole test.",
   "A screenshot of today's directory does not show when each leaver lost access, and it does not prove the list of leavers is complete.",
   "A signed statement is inquiry, not evidence that the control ran. AS 1105 says inquiry alone is not sufficient."
  ],
  "s": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS1105",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-73"
  ]
 },
 {
  "id": "ghr-74",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "q": "A broker-dealer receives a customer's email about an order on March 16, 2026. Under SEC Rule 17a-4(b)(4), what is the minimum it must do with the email?",
  "o": [
   "Keep it until at least March 16, 2029, in an easily accessible place until at least March 16, 2028",
   "Keep it until at least March 16, 2032, easily accessible the whole time",
   "Keep it until at least March 16, 2027",
   "Keep it until a registered principal has reviewed it, then delete it"
  ],
  "a": [
   0
  ],
  "e": "Rule 17a-4(b) keeps the communications in (b)(4) for not less than 3 years, the first 2 in an easily accessible place: March 16, 2026 plus 3 years is March 16, 2029, and plus 2 years is March 16, 2028. A legal hold can extend this. General information, not legal advice.",
  "w": [
   "",
   "6 years is the period for some other records, such as certain Rule 17a-3 records, and FINRA Rule 4511's default where no period is set; Rule 17a-4(b)(4) sets 3 years for communications.",
   "1 year is the CFTC minimum for oral communications under Rule 1.31, not the SEC period for a broker-dealer's email.",
   "FINRA Rule 3110 requires the review, and its supplementary material keeps reviewed communications under Rule 17a-4(b). A review does not end the retention."
  ],
  "s": "https://www.law.cornell.edu/cfr/text/17/240.17a-4",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-74"
  ]
 },
 {
  "id": "ghr-75",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "q": "A prospect's IT architect says that SEC rules force them onto WORM storage, so an archive built on an audit trail is out. What is the accurate reply?",
  "o": [
   "That is right: Rule 17a-4(f) still allows only non-rewriteable, non-erasable storage.",
   "Since the 2022 amendments, Rule 17a-4(f) allows either WORM or a system with a complete time-stamped audit trail that can recreate the original record.",
   "Neither is required any more; any cloud backup meets the rule.",
   "The audit-trail option applies only to investment advisers, not to broker-dealers."
  ],
  "a": [
   1
  ],
  "e": "The SEC adopted the audit-trail alternative on October 12, 2022 (press release 2022-187); the compliance date was May 3, 2023. Either way, the system must verify storage automatically, keep a backup, and produce records with their audit trail in a reasonably usable electronic format. General information, not legal advice.",
  "w": [
   "WORM was the only option before the 2022 amendments; now it is one of two.",
   "",
   "Both options come with requirements: automatic verification, a backup, and the ability to produce records with their audit trail.",
   "The amendments are for broker-dealers and security-based swap entities; advisers have their own rule, Rule 204-2."
  ],
  "s": "https://www.sec.gov/newsroom/press-releases/2022-187",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-75"
  ]
 },
 {
  "id": "ghr-76",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "q": "What did the SEC propose on December 10, 2026 about off-channel communications?",
  "o": [
   "A final rule, in force from January 1, 2027, that removes the duty to keep text messages",
   "A ban on WhatsApp and Signal at every registered firm",
   "A safe harbor: no recordkeeping violation for missing off-channel records if the firm has written policies reasonably designed to detect and prevent them, reviews them at least annually and fixes gaps promptly, and keeps records of this",
   "Higher minimum penalties for each off-channel message"
  ],
  "a": [
   2
  ],
  "e": "The SEC's fact sheet for Release 34-107098 (December 10, 2026) lists these three conditions, for investment advisers, broker-dealers, security-based swap entities, municipal advisors and credit rating agencies. It is a proposal: comments are due February 12, 2027, and as of December 2026 it has not been adopted. General information, not legal advice.",
  "w": [
   "It is only proposed, with comments due February 12, 2027, and it keeps the recordkeeping duty; it would excuse missing off-channel records only for firms that meet its conditions.",
   "The proposal bans no app; it rewards policies that detect and prevent the use of unapproved channels.",
   "",
   "The proposal adds a safe harbor and sets no penalties. In April 2026 the SEC called its earlier off-channel cases a misallocation of its resources."
  ],
  "s": "https://www.sec.gov/files/34-107098-fact-sheet.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-76"
  ]
 },
 {
  "id": "ghr-79",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm",
   "support"
  ],
  "imp": {
   "pm": "more",
   "support": "less"
  },
  "q": "A client's online store sends every card entry to a payment provider's hosted payment page and never sees card numbers. The owner says the store is now out of PCI. What is the best reply?",
  "o": [
   "Scope is much smaller, but the store still validates every year, usually with a short SAQ and an AOC, and must check the provider's own compliance.",
   "Right: with no card numbers, PCI DSS no longer applies to the store.",
   "The store now needs a Report on Compliance from a QSA, because it uses a third party.",
   "PCI DSS applies only to banks, so the acquirer handles it."
  ],
  "a": [
   0
  ],
  "e": "Handing card entry to a compliant provider shrinks the cardholder data environment, but a merchant that accepts cards still validates. SAQ A is meant for merchants that have outsourced all account data functions, and every SAQ ends with an AOC (SAQ A v4.0, April 2022). Requirement 12.8 also asks the merchant to manage its service providers and check their compliance status.",
  "w": [
   "",
   "The store still accepts cards, so it is still a merchant that must validate, even with much less in scope.",
   "Using a provider does not trigger a ROC; the brand level, set by transaction counts, decides who needs a QSA.",
   "Merchants and service providers must comply; the acquirer asks the merchant for its SAQ or ROC and its AOC."
  ],
  "s": "https://listings.pcisecuritystandards.org/documents/PCI-DSS-v4-0-SAQ-A.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-79"
  ]
 },
 {
  "id": "ghr-80",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm"
  ],
  "imp": {
   "pm": "more"
  },
  "q": "Use the exhibit. A retailer had about 380,000 Visa transactions a month for the past 12 months, in stores and online. What does Visa expect it to file?",
  "x": "Visa merchant levels\nLevel 1 | over 6 million Visa transactions a year, all channels | ROC by a QSA\nLevel 2 | 1 million to 6 million a year, all channels | SAQ\nLevel 3 | 20,000 to 1 million online transactions a year | SAQ\nLevel 4 | fewer than 20,000 online, or up to 1 million other | set by the acquirer\nLevels 1 to 3 also need quarterly ASV scans and an AOC.",
  "o": [
   "A Report on Compliance by a QSA, because it is over 1 million a year.",
   "Nothing formal: under 6 million, the acquirer sets the rules as for Level 4.",
   "A yearly SAQ, quarterly ASV scans and an AOC: 4.56 million a year makes it Level 2.",
   "A Level 3 SAQ, because only online sales count."
  ],
  "a": [
   2
  ],
  "e": "380,000 times 12 is 4,560,000 Visa transactions a year, between 1 million and 6 million, so Visa treats it as a Level 2 merchant: a yearly SAQ, quarterly ASV scans and an AOC (Visa validation page, read December 2026). The acquirer may still ask for more, and other brands set their own levels.",
  "w": [
   "Level 1 starts over 6 million a year; 4.56 million is not enough.",
   "Level 4 is for fewer than 20,000 online or up to 1 million other transactions; this retailer is Level 2.",
   "",
   "Level 3 is defined by online transactions; Level 2 counts all channels, and the total is 4.56 million."
  ],
  "s": "https://caribbean.visa.com/run-your-business/small-business/information-security/compliance-validation.html",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-80"
  ]
 },
 {
  "id": "ghr-81",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm"
  ],
  "imp": {
   "pm": "more"
  },
  "q": "A client can't meet one PCI DSS requirement as written. It wants to use the customized approach and file its usual SAQ. What do you tell its project lead first?",
  "o": [
   "Fine: mark the requirement In Place with CCW in the SAQ.",
   "Combine it with a compensating control so the SAQ accepts it.",
   "The customized approach is open only to service providers.",
   "The customized approach can't be documented in an SAQ; it needs an assessment in the ROC template, with a controls matrix and a targeted risk analysis, so check with the acquirer first."
  ],
  "a": [
   3
  ],
  "e": "SAQs cannot be used to document the customized approach; an entity that wants it may be able to use the ROC template instead (SAQ A v4.0, April 2022). The customized approach needs a targeted risk analysis and assessor-designed testing, and compensating controls are not an option with it (PCI SSC blog, July 18, 2022).",
  "w": [
   "In Place with CCW means a compensating control worksheet, which is a different option from the customized approach.",
   "Compensating controls are not an option with the customized approach, and neither one makes an SAQ accept it.",
   "There is no such limit; the problem is the SAQ, not the type of entity.",
   ""
  ],
  "s": "https://blog.pcisecuritystandards.org/pci-dss-v4-0-compensating-controls-vs-customized-approach",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-81"
  ]
 },
 {
  "id": "ghr-82",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "devops",
   "pm"
  ],
  "imp": {
   "devops": "more",
   "pm": "less"
  },
  "q": "Which statement about the HITRUST r2 is right, as of December 2026?",
  "o": [
   "It has a fixed list of 182 requirements and lasts one year.",
   "Its requirements are tailored to the organization's risk factors, it lasts two years, and it needs an interim assessment before the first anniversary.",
   "HHS issues it to show that a company complies with HIPAA.",
   "It may carve out the cloud provider's controls, as an e1 or i1 can."
  ],
  "a": [
   1
  ],
  "e": "The r2 is HITRUST's risk-based, two-year certification; its requirements are tailored to the risk profile, and an interim assessment is due in the 90 days before the one-year anniversary (HITRUST r2 page and Assessment Handbook v1.2, read December 2026).",
  "w": [
   "That describes the i1: 182 requirements, valid one year.",
   "",
   "HITRUST is a private company; HHS does not certify HIPAA compliance.",
   "Carve-outs of service provider requirements are allowed for the e1 and i1 but not for the r2."
  ],
  "s": "https://hitrustalliance.net/assessments-and-certifications/r2",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-82"
  ]
 },
 {
  "id": "ghr-83",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "devops",
   "pm"
  ],
  "imp": {
   "devops": "more",
   "pm": "less"
  },
  "q": "An r2 domain has four requirement scores: 90, 80, 50 and 30. HITRUST's quality review lowers the 80 to 70. Does the domain still pass?",
  "o": [
   "Yes: the average falls from 62.5 to 60, and the r2 mark is 50.",
   "No: any requirement under 71 fails the domain by itself.",
   "Yes: only the core requirements count, and the mark for them is 83.",
   "No: the average falls from 62.5 to 60, under the r2 mark of 62, so the r2 can't be certified until it is fixed."
  ],
  "a": [
   3
  ],
  "e": "(90 + 80 + 50 + 30) / 4 = 62.5, which passes; (90 + 70 + 50 + 30) / 4 = 60, which does not. An r2 needs every domain to average at least 62 over all its requirements (Assessment Handbook v1.2, 15.1.2, read December 2026).",
  "w": [
   "The r2 mark is 62, not 50.",
   "A requirement under 71 leads to a corrective action plan or a recorded gap; the domain fails only if its average is under 62.",
   "Core requirements and the mark of 83 apply to the e1 and i1; the r2 averages all requirements against 62.",
   ""
  ],
  "s": "https://hitrustalliance.net/hubfs/Website/PDF%20Downloads/Final%20-%20HITRUST%20Assessment%20Handbook%20v1.2.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-83"
  ]
 },
 {
  "id": "ghr-84",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "devops",
   "pm"
  ],
  "imp": {
   "devops": "more",
   "pm": "less"
  },
  "q": "Your company's cloud provider holds a HITRUST certification and accepts inheritance requests. A teammate says the backup requirements are covered by the provider for your r2. What do you check first?",
  "o": [
   "Which parts of each backup requirement the provider performs, by its published responsibility split, and what your team must still prove, such as your backup settings and restore tests.",
   "Nothing: the provider's certificate covers every backup requirement.",
   "Whether the provider's certificate is less than five years old.",
   "Whether HITRUST allows inheritance in an r2 at all."
  ],
  "a": [
   0
  ],
  "e": "Inheritance shares assessed scores between a cloud provider and its tenants, but only for what the provider performs, and the share claimed must fit the provider's limits; your own configuration and testing remain yours (Assessment Handbook v1.2, chapter 12.2). In 2024, 69% of r2 assessments used inheritance (HITRUST 2025 Trust Report).",
  "w": [
   "",
   "A provider covers only what it performs; tenant settings, access and restore tests stay with you.",
   "Only certified, unexpired assessments can be inherited, and an r2 lasts two years, so five years is the wrong test.",
   "Inheritance is allowed in an r2; 69% of r2 assessments used it in 2024."
  ],
  "s": "https://hitrustalliance.net/hubfs/Website/PDF%20Downloads/Final%20-%20HITRUST%20Assessment%20Handbook%20v1.2.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-84"
  ]
 },
 {
  "id": "ghr-85",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm"
  ],
  "imp": {
   "pm": "more"
  },
  "q": "Use the exhibit. What is the CMMC Level 2 score, and can the company get Conditional Level 2 (C3PAO)?",
  "x": "NOT MET after a C3PAO assessment (every other requirement MET)\nAC.L2-3.1.8 limit failed logon attempts | 1 point\nAC.L2-3.1.10 session lock | 1 point\nPE.L2-3.10.4 physical access logs | 1 point\nSC.L2-3.13.11 encryption used, not FIPS-validated | 3 points",
  "o": [
   "104; yes, all four items can go on a POA&M because the score is at least 88.",
   "106; yes, because non-FIPS encryption counts 1 point like the others.",
   "104; not yet, because physical access logs (PE.L2-3.10.4) can never be on a POA&M, so that one must be met first.",
   "104; no, because encryption worth 3 points can never be on a POA&M."
  ],
  "a": [
   2
  ],
  "e": "110 minus 1, 1, 1 and 3 is 104, and 104 / 110 = 0.95, at least 0.8. But 32 CFR 170.21 never allows PE.L2-3.10.4 on a POA&M, so it must be met before a Conditional status; the other three may go on a POA&M, including non-FIPS encryption at 3 points (rule text unchanged since December 16, 2024).",
  "w": [
   "The score test passes, but PE.L2-3.10.4 is on the list of requirements that can never be on a POA&M.",
   "Encryption that is not FIPS-validated subtracts 3 points, so the score is 104, not 106.",
   "",
   "SC.L2-3.13.11 at 3 points is the one exception the rule allows on a POA&M."
  ],
  "s": "https://www.ecfr.gov/current/title-32/part-170",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-85"
  ]
 },
 {
  "id": "ghr-86",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm",
   "solutions"
  ],
  "imp": {
   "pm": "more",
   "solutions": "less"
  },
  "q": "Which pairing of CMMC level, data and assessment is right?",
  "o": [
   "Level 1: CUI, 110 requirements, C3PAO every three years.",
   "Level 2: CUI, the 110 requirements of NIST SP 800-171 Rev 2, self-assessment or C3PAO every three years.",
   "Level 3: FCI, 15 requirements, yearly self-assessment.",
   "Level 3: any C3PAO can assess it once Level 2 is done."
  ],
  "a": [
   1
  ],
  "e": "Level 2 protects CUI with the 110 NIST SP 800-171 Rev 2 requirements, assessed every three years by the company or a C3PAO, with a yearly affirmation (32 CFR 170.14 to 170.17; DoD CIO CMMC page, read December 2026).",
  "w": [
   "Level 1 protects FCI with 15 requirements, self-assessed every year.",
   "",
   "Level 3 protects the most sensitive CUI with 24 NIST SP 800-172 requirements.",
   "Only the government's DIBCAC assesses Level 3, after a final Level 2 (C3PAO) status."
  ],
  "s": "https://dodcio.defense.gov/CMMC/About/",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-86"
  ]
 },
 {
  "id": "ghr-87",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm"
  ],
  "imp": {
   "pm": "more"
  },
  "q": "A consultant at your C3PAO helped a client prepare for CMMC 14 months ago. The client has now booked your firm's Level 2 certification assessment. Can the consultant work on it?",
  "o": [
   "Yes, if the consultant is a CCA.",
   "Yes, once the consultant passes a Tier 3 background investigation.",
   "Yes, as the quality reviewer, because quality review is not part of the assessment team.",
   "No: anyone who consulted to prepare the client for a CMMC assessment within the past 3 years may not take part in its Level 2 certification assessment."
  ],
  "a": [
   3
  ],
  "e": "32 CFR 170.8(b)(17)(ii)(G) bars CMMC ecosystem members from the Level 2 certification assessment process for a client they consulted for within 3 years; 14 months is inside that window (rule text unchanged since December 16, 2024).",
  "w": [
   "Being a CCA does not lift the 3-year bar.",
   "The Tier 3 investigation is a separate staff rule; it does not cure a conflict of interest.",
   "The quality reviewer is part of the Level 2 assessment process, so the bar applies there too.",
   ""
  ],
  "s": "https://www.ecfr.gov/current/title-32/part-170",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-87"
  ]
 },
 {
  "id": "ghr-88",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "solutions",
   "pm"
  ],
  "imp": {
   "solutions": "more",
   "pm": "less"
  },
  "q": "An agency user on your FedRAMP Moderate service emails you a spreadsheet of its supplier records and asks you to run it through an AI tool that your sales team uses, which is not part of the certified offering. What do you do first?",
  "o": [
   "Keep it out of that tool: the spreadsheet is federal customer data, so handle it only with tools inside the certified boundary, and tell the user how you will handle it.",
   "Run it: the agency asked for it.",
   "Remove the agency's name from the file, then use the tool.",
   "Ask the user to sign a waiver, then go ahead."
  ],
  "a": [
   0
  ],
  "e": "Data an agency or its users supply to the service is federal customer data, and every resource likely to handle it belongs inside the certified offering's boundary (FedRAMP definitions and Minimum Assessment Scope, read December 2026).",
  "w": [
   "",
   "A user's request does not make an uncertified tool part of the boundary.",
   "Removing a name does not change what the data is: it is still the agency's supplier records.",
   "A support engineer can't waive the boundary; the certification and the agency's ATO set the rules."
  ],
  "s": "https://www.fedramp.gov/2026/reference/minimum-assessment-scope/",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-88"
  ]
 },
 {
  "id": "ghr-89",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "solutions",
   "pm"
  ],
  "imp": {
   "solutions": "more",
   "pm": "less"
  },
  "q": "Which statement about FedRAMP is right as of December 2026?",
  "o": [
   "A FedRAMP certification lets any agency use the service without its own ATO.",
   "The FedRAMP Board still issues provisional ATOs (P-ATOs).",
   "Account information and service telemetry are not federal customer data under FedRAMP's definition, though an agency's contract may protect them.",
   "A certification covers every product the company sells."
  ],
  "a": [
   2
  ],
  "e": "FedRAMP's 2026 definition of federal customer data leaves out account information, service metadata, analytics and telemetry, and adds that agreements with agencies may require more protection (FedRAMP definitions, read December 2026).",
  "w": [
   "Each agency still authorizes its own use (FedRAMP at 15, December 9, 2026).",
   "The Board no longer issues P-ATOs (FedRAMP at 15, December 9, 2026).",
   "",
   "A certification covers one cloud service offering inside its boundary."
  ],
  "s": "https://www.fedramp.gov/2026/definitions/",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-89"
  ]
 },
 {
  "id": "ghr-90",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "devops",
   "pm"
  ],
  "imp": {
   "devops": "more",
   "pm": "less"
  },
  "q": "Which item would an auditor most likely reject as evidence that the weekly backups can be restored?",
  "o": [
   "A restore test ticket with the date, the system restored, start and end times, and a check of the restored data.",
   "A backup console screenshot showing a green Succeeded job, with no date or resource name.",
   "A restore test report produced by the backup service, with the date, the restore point used and the time taken.",
   "The approved restore test procedure with its last review date, plus the latest restore test record."
  ],
  "a": [
   1
  ],
  "e": "HITRUST's Assessment Handbook v1.2 (January 2026) asks for the date each piece of evidence was generated, and a success message shows a backup ran, not that it can be restored. HIPAA's data backup plan asks for retrievable exact copies (45 CFR 164.308(a)(7)(ii)(A)).",
  "w": [
   "A dated restore record with a data check is strong evidence.",
   "",
   "A system-made, dated restore report is good evidence.",
   "An approved procedure plus a dated test record is what auditors look for."
  ],
  "s": "https://www.ecfr.gov/current/title-45/section-164.308",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-90"
  ]
 },
 {
  "id": "ghr-91",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "devops",
   "pm"
  ],
  "imp": {
   "devops": "more",
   "pm": "less"
  },
  "q": "Use the exhibit. HITRUST fieldwork starts on March 1, 2027. Which change ticket population can the assessor sample from?",
  "x": "HITRUST rules for a time-based population\nAt least 90 consecutive days\nStarts no more than one year before fieldwork\nIf it ends more than 180 days before fieldwork, it must cover at least 180 days",
  "o": [
   "January 2 to February 15, 2027 (45 days)",
   "January 1 to June 30, 2025 (181 days)",
   "February 1 to April 30, 2026 (89 days)",
   "October 1 to December 31, 2026 (92 days)"
  ],
  "a": [
   3
  ],
  "e": "October 1 to December 31, 2026 is 92 days, ends 60 days before fieldwork and starts within the year before March 1, 2027, so it meets all three rules (Assessment Handbook v1.2, 11.4.7, read December 2026).",
  "w": [
   "45 days is short of the 90 consecutive days required.",
   "It starts more than a year before fieldwork, so it can't be used.",
   "89 days is short of 90, and February 1, 2026 is more than a year before fieldwork.",
   ""
  ],
  "s": "https://hitrustalliance.net/hubfs/Website/PDF%20Downloads/Final%20-%20HITRUST%20Assessment%20Handbook%20v1.2.pdf",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-91"
  ]
 },
 {
  "id": "ghr-92",
  "t": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "devops",
   "pm"
  ],
  "imp": {
   "devops": "more",
   "pm": "less"
  },
  "q": "Your compliance tool pulled a list of 118 production changes from the ticket system for January to June. The assessor asks how you know the list is complete. What is the best evidence?",
  "o": [
   "The saved query with its filters and date range, the system it ran against, the run date, and a check of the count against the deployment pipeline's history.",
   "The tool's green connected badge for the ticket system.",
   "A note from the change manager saying nothing was left out.",
   "Screenshots of 25 tickets you picked."
  ],
  "a": [
   0
  ],
  "e": "HITRUST requires assessors to confirm that a compliance platform pulled evidence from the right system with correctly set queries and dates (Assessment Handbook v1.2, January 2026, 11.3.22 and 11.3.23), and PCAOB AS 1105 asks auditors to test the accuracy and completeness of information the company produces (both read December 2026).",
  "w": [
   "",
   "A working connection does not show the query was complete or used the right dates.",
   "Inquiry alone is not enough evidence.",
   "You picked them, and 25 tickets are not the population."
  ],
  "s": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS1105",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-92"
  ]
 },
 {
  "id": "ghr-93",
  "t": "privacy-laws",
  "topics": [
   "privacy-laws"
  ],
  "roles": [
   "data-ai",
   "analyst"
  ],
  "imp": {
   "data-ai": "more",
   "analyst": "less"
  },
  "q": "A company in Germany asks every employee to tick a box saying they consent, so its new HR assistant can read their pay and leave records. What is the main problem with relying on that consent under the GDPR?",
  "o": [
   "Employees can rarely refuse their employer freely, so the consent is unlikely to be valid; the company should rely on another lawful basis, such as the contract or a legal duty.",
   "Consent under the GDPR expires after one year and must be collected again.",
   "The GDPR forbids consent for pay data and allows it only for health data.",
   "Nothing, once the works council has signed off on the consent form."
  ],
  "a": [
   0
  ],
  "e": "Recital 43 and Article 7(4) of the GDPR, and the EDPB's consent guidelines of May 4, 2020, say consent is not freely given where there is a clear imbalance of power, as between employer and employee, so most processing at work should rest on another basis. Paying wages rests on the contract. General information, not legal advice.",
  "w": [
   "",
   "The GDPR sets no expiry date for consent; the problem is that it was never free, and it can be withdrawn at any time.",
   "There is no such rule: consent can cover any data if it is truly free, and health data needs an extra condition under Article 9.",
   "A works council's sign-off does not remove the power gap, and the EU Court of Justice ruled on December 19, 2024 that works agreements must still meet the GDPR's general rules."
  ],
  "s": "https://www.edpb.europa.eu/documents/guideline/guidelines-052020-on-consent-under-regulation-2016679_en",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-93"
  ]
 },
 {
  "id": "ghr-94",
  "t": "privacy-laws",
  "topics": [
   "privacy-laws"
  ],
  "roles": [
   "data-ai",
   "analyst"
  ],
  "imp": {
   "data-ai": "more",
   "analyst": "less"
  },
  "q": "Under the EU Pay Transparency Directive, an employer with 300 workers reports pay by category of workers. What is the gender pay gap in this category, and what follows if the employer cannot justify it?",
  "x": "Software engineers, level 2 | Workers | Average yearly pay\nWomen | 12 | EUR 61,750\nMen | 20 | EUR 65,000",
  "o": [
   "5.0 percent; if it is not justified by objective, gender-neutral criteria and not fixed within six months of the report, a joint pay assessment with workers' representatives is required.",
   "5.3 percent, because the gap is measured against women's average pay.",
   "5.0 percent, which does not trigger anything, because the gap must be more than 5 percent.",
   "EUR 3,250, because the directive sets its threshold in euros, not as a percentage."
  ],
  "a": [
   0
  ],
  "e": "The directive defines the gap as the difference in average pay between female and male workers as a percentage of men's average: (65,000 minus 61,750) / 65,000 = 3,250 / 65,000 = 5.0 percent. Article 10 requires a joint pay assessment when a category shows a gap of at least 5 percent that the employer cannot justify on objective, gender-neutral criteria and has not fixed within six months of the report. National law gives the details. General information, not legal advice.",
  "w": [
   "",
   "3,250 / 61,750 is 5.3 percent, but the directive divides by the average pay of male workers, which gives 5.0 percent.",
   "The trigger is a gap of at least 5 percent, so exactly 5.0 percent meets it.",
   "The directive states the threshold as a percentage of men's average pay, not as an amount of money."
  ],
  "s": "https://eur-lex.europa.eu/eli/dir/2023/970/oj",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-94"
  ]
 },
 {
  "id": "ghr-95",
  "t": "privacy-laws",
  "topics": [
   "privacy-laws"
  ],
  "roles": [
   "data-ai",
   "analyst"
  ],
  "imp": {
   "data-ai": "more",
   "analyst": "less"
  },
  "q": "You are about to launch an HR answer bot in Slack for staff in Germany. It keeps every question with the asker's name for 90 days to improve its answers. What do you check first?",
  "o": [
   "Whether the works council must agree, because a tool that records who asked what is objectively able to monitor behavior, and get a works agreement before launch.",
   "Whether each employee accepts a consent pop-up the first time they open the bot.",
   "Whether the bot has passed a bias audit under New York City's Local Law 144.",
   "Whether the model provider is certified to the EU-US Data Privacy Framework, because that settles the German rules."
  ],
  "a": [
   0
  ],
  "e": "Section 87(1) no. 6 of Germany's Works Constitution Act gives the works council a co-determination right over technical devices designed to monitor behavior or performance, and the Federal Labour Court held on July 16, 2024 that a device counts when it is objectively able to do so, whatever the employer intends. Without an agreement, or a decision of the conciliation committee, the bot should not launch. General information, not legal advice.",
  "w": [
   "",
   "Consent at work is rarely free, and it does not replace the works council's co-determination right.",
   "Local Law 144 covers automated tools for hiring and promotion decisions in New York City; a policy answer bot for staff in Germany is neither.",
   "The Data Privacy Framework only covers sending data to the US; it says nothing about co-determination, data minimization or how long logs are kept."
  ],
  "s": "https://www.gesetze-im-internet.de/englisch_betrvg/englisch_betrvg.html",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-95"
  ]
 },
 {
  "id": "ghr-96",
  "t": "privacy-laws",
  "topics": [
   "privacy-laws"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "Which of these is consumer health data under Washington's My Health My Data Act?",
  "o": [
   "A pregnancy prediction score that a retailer infers from a Washington shopper's purchases.",
   "A record that a Washington shopper bought toilet paper and deodorant.",
   "The sick days an employer records for its staff in Seattle.",
   "Lab results that a Washington hospital holds as PHI under HIPAA."
  ],
  "a": [
   0
  ],
  "e": "The act covers personal information that identifies a person's physical or mental health, including data inferred from non-health information, and the Washington Attorney General's FAQ gives a pregnancy prediction score inferred from purchases as an example. General information, not legal advice.",
  "w": [
   "",
   "The Attorney General's FAQ says purchases of toilet paper or deodorant are not consumer health data, because they say nothing about health.",
   "The act's definition of consumer leaves out a person acting in an employment context, so staff records fall outside it.",
   "The act exempts PHI covered by HIPAA; HIPAA governs that data."
  ],
  "s": "https://www.atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-96"
  ]
 },
 {
  "id": "ghr-97",
  "t": "privacy-laws",
  "topics": [
   "privacy-laws"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "A symptom-tracking app outside HIPAA lets users keep their own health records, synced from their watch. On March 10, 2026 it discovers that its ad SDK sent 12,000 users' symptom logs to an ad platform without their permission. Under the FTC's Health Breach Notification Rule, what must it do?",
  "o": [
   "Notify each user no later than May 9, 2026, and notify the FTC at the same time, because 500 or more people are affected.",
   "Nothing, because nobody hacked the app.",
   "Notify the FTC within 72 hours, and the users only if the FTC asks.",
   "Notify users within 60 days, and list the breach in the yearly log the FTC receives after the year ends."
  ],
  "a": [
   0
  ],
  "e": "Since the 2024 update (in force July 29, 2024), an unauthorized disclosure is a breach of security. Notice to each person is due without unreasonable delay and no later than 60 calendar days after discovery: March 10 plus 60 days is May 9, 2026. With 500 or more affected, the FTC must be told at the same time. General information, not legal advice.",
  "w": [
   "",
   "The 2024 rule says a breach includes an unauthorized disclosure, such as sharing with an ad platform without permission, not only a hack.",
   "72 hours is the GDPR's deadline to tell a regulator; the HBNR gives up to 60 calendar days and always requires notice to the people affected.",
   "The yearly log is only for breaches that affect fewer than 500 people; with 12,000 the FTC must be told at the same time as the users."
  ],
  "s": "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-318",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-97"
  ]
 },
 {
  "id": "ghr-98",
  "t": "privacy-laws",
  "topics": [
   "privacy-laws"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "q": "Marketing wants to move the Meta Pixel on your health site into a server-side container, so that the browser no longer sends health data to Meta. What do you check first?",
  "o": [
   "Which events and fields the server container will forward to Meta from condition pages, and whether each carries the consent it needs.",
   "Nothing more: once the data passes through your own server it is first-party data, so the state health privacy laws no longer apply.",
   "Whether the privacy policy mentions server-side tagging, since disclosure makes the sharing lawful.",
   "Whether Google's advanced consent mode is on, since then nothing is sent until the visitor agrees."
  ],
  "a": [
   0
  ],
  "e": "Server-side tagging changes the route, not the rule: the server container forwards whatever you configure, and Google's own page says you control how the data is shaped and where it goes. MHMDA needs opt-in consent before consumer health data is shared, so the forwarding rules and the consent on each event decide the risk. General information, not legal advice.",
  "w": [
   "",
   "The laws turn on what data is shared and with whom, not on the route; data your server forwards to Meta is still shared with Meta.",
   "MHMDA needs a clear opt-in act and a request that names the data, the purpose and the recipients; a line in the privacy policy is not consent.",
   "That describes basic consent mode; in advanced mode Google tags load and send measurements without cookies, with full page URLs, while consent is denied, and Google's consent mode changes how Google's own tags behave, not the Meta Pixel."
  ],
  "s": "https://developers.google.com/tag-platform/tag-manager/server-side/intro",
  "from": [
   "gaps-health-risk-2026-12-23:ghr-98"
  ]
 }
]);

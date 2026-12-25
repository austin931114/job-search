// Term cards on healthcare claims and plans, identity fraud and fraud scores, audits and security frameworks, and privacy. Written 2026-12-23 by the session "gaps-health-risk" from the employer cards' "Missing from the site" lists
// (career-data/interview-prep/index-*.md). Evidence and sources: research/51-gaps-health-risk-2026-12-23.md.
// Each card was added only where the site had no card for the term.
window.GLOSSARY = (window.GLOSSARY || []).concat([
 {
  "id": "c-cda",
  "term": "C-CDA",
  "full": "Consolidated Clinical Document Architecture",
  "topic": "health-claims",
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
  "match": [
   "C-CDA",
   "CCDA",
   "Consolidated CDA",
   "Consolidated Clinical Document Architecture"
  ],
  "short": "HL7's library of templates for clinical documents in XML, such as the summary one EHR sends another when a patient changes doctors. Each document has a header about the patient and author, and sections with readable text and coded entries.",
  "ex": "US certification rules and the TEFCA networks expect C-CDA Release 2.1 (as of December 2026); HL7's newest edition, 5.0.0, was published on June 13, 2026.",
  "vs": "FHIR moves small resources through an API, one at a time; a C-CDA is one whole document. HL7 v2 is a pipe-delimited message, not a document.",
  "test": "Name the code systems a C-CDA uses for medicines, problems and lab tests. (RxNorm, SNOMED CT and LOINC.)",
  "see": [
   "continuity-of-care-document",
   "fhir",
   "hl7-v2",
   "ehr"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:c-cda"
  ]
 },
 {
  "id": "continuity-of-care-document",
  "term": "Continuity of Care Document (CCD)",
  "topic": "health-claims",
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
   "data-ai": "less",
   "analyst": "less"
  },
  "match": [
   "Continuity of Care Document",
   "CCD"
  ],
  "short": "The C-CDA document type that summarizes one patient's care. It must carry sections such as allergies, medications, problems and results, even when a section is marked as having no information.",
  "ex": "Canvas Medical exports a CCD from Settings > CDA, or through its API with document=continuity (as of 2026-12-23).",
  "vs": "C-CDA is the standard; the CCD is one of its 11 document types in the 5.0.0 edition, next to the Referral Note and the Discharge Summary.",
  "test": "A CCD has no medication entries. May it leave out the Medications section? (No: the section stays, marked nullFlavor NI if there is no information.)",
  "see": [
   "c-cda",
   "ehr"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:continuity-of-care-document"
  ]
 },
 {
  "id": "x12-999",
  "term": "999 acknowledgment",
  "full": "X12 999 Implementation Acknowledgment",
  "topic": "health-claims",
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
  "match": [
   "999 acknowledgment",
   "999 acknowledgement",
   "X12 999",
   "implementation acknowledgment"
  ],
  "short": "The reply to a whole X12 file, such as a batch of 837 claims: accepted, accepted with errors noted, or rejected, based on checks of the file's syntax against the implementation guide.",
  "ex": "Medicare front ends send a 999 for each claim file and may purge one that is not downloaded after 5 business days (Medicare Claims Processing Manual, Chapter 24, Rev. 13954, 2026-09-29).",
  "vs": "The 999 checks the file's form. The 277CA, which comes only if the 999 did not reject the file, answers claim by claim.",
  "test": "The 999 rejected the file. Should you wait for a 277CA? (No: none will come; fix the file and send it again.)",
  "see": [
   "x12-277ca",
   "claim-rejection",
   "x12-transactions"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:x12-999"
  ]
 },
 {
  "id": "x12-277ca",
  "term": "277CA",
  "full": "X12 277 Health Care Claim Acknowledgment",
  "topic": "health-claims",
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
  "match": [
   "277CA",
   "X12 277CA"
  ],
  "short": "The claim-by-claim reply to an 837 file that passed the 999: each claim is accepted, with the payer's claim number, or rejected with a code that names the field in error.",
  "ex": "Novitas says its 277CA can take up to 25 minutes, can be retrieved for 60 calendar days, and shows errors as codes such as A7:254, an invalid principal diagnosis code (updated 2026-06-12).",
  "vs": "A 277CA rejection means the claim was never accepted. A denial comes later, on the 835, after the payer has decided the claim.",
  "test": "What do A7, 164 and IL mean in A7:164:IL? (Invalid information; the contract or member number; the subscriber.)",
  "see": [
   "x12-999",
   "claim-rejection",
   "x12-transactions"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:x12-277ca"
  ]
 },
 {
  "id": "claim-rejection",
  "term": "Claim rejection",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "local": true,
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
  "match": [
   "claim rejection",
   "rejected claim",
   "front-end rejection",
   "returned as unprocessable"
  ],
  "short": "A claim that failed the checks before adjudication, so the payer never accepted it. There is no payment decision to appeal: you correct the claim and send it again as a new one.",
  "ex": "Medicare's claims manual says rejected claims are not considered received until they are resubmitted as corrected, complete claims, and that a claim returned as unprocessable has no appeal rights (Chapter 1, Rev. 13725, 2026-04-10).",
  "vs": "A denial is a payment decision on an accepted claim, shown on the 835, and it can be appealed or corrected through the payer.",
  "test": "Does a rejected claim stop the timely filing clock? (No: it counts as received only when the corrected claim arrives.)",
  "see": [
   "x12-277ca",
   "x12-999",
   "timely-filing",
   "clearinghouse"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:claim-rejection"
  ]
 },
 {
  "id": "clearinghouse",
  "term": "Health care clearinghouse",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "local": true,
  "roles": [
   "support",
   "data-ai",
   "analyst"
  ],
  "imp": {
   "support": "more",
   "data-ai": "less",
   "analyst": "less"
  },
  "match": [
   "clearinghouse",
   "health care clearinghouse"
  ],
  "short": "A company between providers and payers that receives claim files, checks and translates them, sends each claim to the right payer, and passes back the acknowledgments and remittances.",
  "ex": "Canvas Medical sends claims to the clearinghouse Claim.MD; a claim it rejects at once lands in Canvas's Rejected queue, with the reason in the Activity Log (as of 2026-12-23).",
  "vs": "A payer decides and pays a claim; a clearinghouse only moves and checks it. Under HIPAA a health care clearinghouse is itself a covered entity.",
  "test": "A claim shows as rejected, but the payer has no record of it. Where did it most likely stop? (At the clearinghouse's own edits.)",
  "see": [
   "payer-id",
   "claim-rejection",
   "hipaa"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:clearinghouse"
  ]
 },
 {
  "id": "payer-id",
  "term": "Payer ID",
  "topic": "health-claims",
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
   "data-ai": "less",
   "analyst": "less"
  },
  "match": [
   "payer ID",
   "payor ID"
  ],
  "short": "The code in a claim's payer section that tells a clearinghouse which insurer or Medicare contractor should get the claim. Each payer publishes its own, and a wrong one sends a correct claim to the wrong place.",
  "ex": "First Coast's 837P companion guide (version 7.6, February 2026) accepts only PI, payer identification, as the qualifier in loop 2010BB, and rejects a whole transmission whose receiver ID is not a valid contractor code.",
  "vs": "The payer ID picks the insurer; the member ID names the patient's coverage at that insurer. A wrong member ID brings A7:164:IL from the right payer; a wrong payer ID can bring status code 116, claim submitted to incorrect payer.",
  "test": "Every claim for one plan rejects from the day after a setup change. What do you check? (The payer ID mapped to that plan.)",
  "see": [
   "clearinghouse",
   "claim-rejection",
   "x12-277ca"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:payer-id"
  ]
 },
 {
  "id": "timely-filing",
  "term": "Timely filing limit",
  "topic": "health-claims",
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
  "match": [
   "timely filing",
   "timely filing limit"
  ],
  "short": "The deadline for a payer to receive a claim, counted from the date of service. Medicare allows 1 calendar year and Medicaid 12 months; commercial payers set their own in their contracts.",
  "ex": "A Medicare claim for a visit on December 29, 2025 must be received by December 29, 2026. A late claim is denied, and Medicare says that denial cannot be appealed (Medicare Claims Processing Manual, Chapter 1, section 70.4).",
  "vs": "A rejection can be fixed and resent while the clock runs; a timely filing denial is final for that claim.",
  "test": "For an institutional claim that spans several dates, which date starts the Medicare clock? (The Through date.)",
  "see": [
   "claim-rejection",
   "x12-277ca"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:timely-filing"
  ]
 },
 {
  "id": "cwf",
  "term": "Common Working File (CWF)",
  "topic": "health-claims",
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
  "match": [
   "CWF",
   "Common Working File"
  ],
  "short": "CMS's national prepayment check for original Medicare. It keeps each person's entitlement, benefits used and other insurance, and must approve every Part A, Part B and DME claim before a MAC pays it.",
  "ex": "It runs on nine host databases and answers each claim with a disposition code, such as 01 accepted or 02 adjusted then accepted, plus trailers that carry error codes (Medicare Claims Processing Manual, Chapter 27, Rev. 13314, 2025-07-24).",
  "vs": "A MAC and its shared system price and pay a claim; the CWF checks it against the national record first.",
  "test": "What must a MAC do with a CWF reject coded ER? (Correct the CWF claim record and resubmit it.)",
  "see": [
   "medicare-mac",
   "medicare-shared-systems",
   "medicare-secondary-payer"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:cwf"
  ]
 },
 {
  "id": "medicare-mac",
  "term": "Medicare Administrative Contractor (MAC)",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "local": true,
  "roles": [
   "solutions",
   "support",
   "analyst"
  ],
  "imp": {
   "solutions": "more",
   "support": "less",
   "analyst": "less"
  },
  "match": [
   "Medicare Administrative Contractor",
   "A/B MAC",
   "DME MAC",
   "MAC"
  ],
  "short": "A private insurer that CMS contracts to run original Medicare claims for a region: it processes and pays claims, enrolls providers, handles first-level appeals and answers providers' questions.",
  "ex": "There are 12 A/B MACs and 4 DME MACs, and 4 of the A/B MACs also take home health and hospice claims; in fiscal year 2024 they processed more than 1.1 billion claims (CMS, page updated 2026-07-08).",
  "vs": "A Medicare Advantage plan is a private plan that members join instead of original Medicare; a MAC processes claims for original Medicare.",
  "test": "A doctor's office bills a Part B visit. Who gets the claim, in which format? (The A/B MAC for that region, on the 837P.)",
  "see": [
   "cwf",
   "medicare-shared-systems",
   "x12-277ca"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:medicare-mac"
  ]
 },
 {
  "id": "medicare-shared-systems",
  "term": "Medicare shared systems (FISS, MCS, VMS)",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "local": true,
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "match": [
   "FISS",
   "Fiscal Intermediary Shared System",
   "MCS",
   "Multi-Carrier System",
   "VMS",
   "ViPS Medicare System",
   "shared system"
  ],
  "short": "The three claims processing systems that all MACs use: FISS for hospitals and other institutions, MCS for doctors and other Part B suppliers, and VMS for the DME MACs. Each one sends its claims to the CWF for approval before payment.",
  "ex": "The same idea can carry three names: the adjustment code is the Claim Frequency Code in FISS, the Method of Discovery Code in MCS and the Accounting Discovery Code in VMS (Medicare Claims Processing Manual, Chapter 1, section 130.7).",
  "vs": "The CWF is not a shared system: it is the national check that the shared systems call.",
  "test": "Which shared system processes a hospital's inpatient claim? (FISS.)",
  "see": [
   "cwf",
   "medicare-mac"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:medicare-shared-systems"
  ]
 },
 {
  "id": "medicare-secondary-payer",
  "term": "Medicare Secondary Payer (MSP)",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "local": true,
  "roles": [
   "solutions",
   "analyst"
  ],
  "imp": {
   "solutions": "more",
   "analyst": "less"
  },
  "match": [
   "Medicare Secondary Payer"
  ],
  "short": "The rules that make another plan pay before Medicare in set cases, such as a group health plan through current work, workers' compensation, liability or no-fault insurance. Medicare then pays second, if anything.",
  "ex": "For a person 65 or older covered through current work at an employer with 20 or more employees, the group health plan pays first; for a disabled person under 65 the line is an employer with 100 or more employees (Medicare Secondary Payer Manual, Chapter 1, Rev. 11755).",
  "vs": "Coordination of benefits is the general process of deciding who pays first; Medicare Secondary Payer is the Medicare law that settles it when Medicare is one of the payers, checked through records in the CWF.",
  "test": "A Medicare patient was hurt in a car crash. Who should be billed first? (The no-fault or liability insurer.)",
  "see": [
   "cwf",
   "medicare-mac"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:medicare-secondary-payer"
  ]
 },
 {
  "id": "ndc",
  "term": "NDC",
  "full": "National Drug Code",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "data-ai",
   "solutions"
  ],
  "imp": {
   "data-ai": "more",
   "solutions": "less"
  },
  "match": [
   "NDC",
   "National Drug Code"
  ],
  "short": "FDA's 10-digit, three-segment code for a drug product and package: labeler, product and package. Claims use an 11-digit 5-4-2 form, made by adding one leading zero to the short segment.",
  "ex": "A made-up 5-3-2 code, 12345-678-90, becomes 12345-0678-90 on a claim. FDA's final rule of March 5, 2026 moves all NDCs to a 12-digit 6-4-2 format on March 7, 2033.",
  "vs": "A HCPCS code says what a medical claim pays for, in billing units; the NDC names the exact product and package.",
  "test": "In a 5-4-1 code, which segment gets the leading zero?",
  "see": [
   "hcpcs",
   "ncpdp-reversal",
   "nadac"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:ndc"
  ]
 },
 {
  "id": "hcpcs",
  "term": "HCPCS Level II code",
  "full": "Healthcare Common Procedure Coding System",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "data-ai",
   "solutions"
  ],
  "imp": {
   "data-ai": "more",
   "solutions": "less"
  },
  "match": [
   "HCPCS",
   "HCPCS Level II",
   "Level II HCPCS"
  ],
  "short": "The code set for medical claims. Level I is the AMA's codes for services; Level II, kept by CMS, is one letter and four digits for drugs, supplies, equipment and ambulance rides.",
  "ex": "J1745 (infliximab, 10 mg a unit) and Q5103 (Inflectra) are Level II codes. CMS takes applications for new drug codes each quarter.",
  "vs": "Level I covers what a clinician does; Level II covers things used, such as drugs and supplies. An NDC names the exact drug package.",
  "test": "A code starts with a letter followed by four digits. Which level is it?",
  "see": [
   "cpt-code",
   "j-code",
   "ndc"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:hcpcs"
  ]
 },
 {
  "id": "j-code",
  "term": "J code",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "data-ai"
  ],
  "imp": {
   "data-ai": "more"
  },
  "match": [
   "J code",
   "J-code"
  ],
  "short": "A HCPCS Level II code starting with J that bills a drug a clinician gives, such as an infusion. Each code fixes a billing unit, so units are the dose divided by that amount.",
  "ex": "J1745 is infliximab at 10 mg a unit, so a 350 mg dose is 35 units. On a Medicare claim, drug thrown away from a single-dose vial goes on its own line with the JW modifier.",
  "vs": "An NDC names the product and package; a J code names the drug for payment and sets the unit. Biosimilars often have Q codes instead, such as Q5103.",
  "test": "How many units is 250 mg under a code billed per 10 mg?",
  "see": [
   "hcpcs",
   "ndc"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:j-code"
  ]
 },
 {
  "id": "ncpdp-reversal",
  "term": "NCPDP B2 reversal",
  "full": "the reversal transaction of the NCPDP Telecommunication Standard",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "data-ai",
   "solutions"
  ],
  "imp": {
   "data-ai": "more",
   "solutions": "less"
  },
  "match": [
   "B2 reversal",
   "NCPDP reversal",
   "reversed claim",
   "NCPDP Telecommunication Standard",
   "NCPDP D.0"
  ],
  "short": "In the NCPDP Telecommunication Standard that pharmacies use for real-time drug claims, B1 bills a claim, B2 reverses a paid one and B3 rebills. A reversal keeps the original date of service, so you net it against its paid claim.",
  "ex": "A fill paid on 2027-01-10 and never picked up is reversed on 2027-02-03; both rows carry the January 10 date of service, so January's net is zero.",
  "vs": "A rejected claim was never paid; a reversed claim was paid and then cancelled. A duplicate reply (D) means the claim was already paid.",
  "test": "Which fields match a reversal to its original claim?",
  "see": [
   "claim-adjudication",
   "ndc"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:ncpdp-reversal"
  ]
 },
 {
  "id": "claim-adjudication",
  "term": "Claim adjudication",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "data-ai",
   "solutions",
   "support"
  ],
  "imp": {
   "data-ai": "more",
   "solutions": "less",
   "support": "less"
  },
  "match": [
   "claim adjudication",
   "adjudicated claim",
   "adjudicates the claim",
   "adjudicated in real time"
  ],
  "short": "The payer's decision on a claim: is the person covered, is the service covered, what is the allowed amount, and who pays what. Pharmacy claims are adjudicated in real time while the patient waits; medical claims are sent after the visit and paid later on an 835.",
  "ex": "A pharmacy's B1 claim comes back paid (P) with the ingredient cost paid, the dispensing fee paid and the patient pay amount (NCPDP fields 506-F6, 507-F7 and 505-F5).",
  "vs": "A clearinghouse rejection happens before the payer sees the claim; adjudication is the payer's own decision, which can pay, deny or adjust.",
  "test": "Name the four questions a payer answers when it adjudicates a claim.",
  "see": [
   "ncpdp-reversal",
   "eob",
   "carc-rarc",
   "claim-rejection"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:claim-adjudication"
  ]
 },
 {
  "id": "pbm",
  "term": "Pharmacy benefit manager (PBM)",
  "topic": "health-claims",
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
  "match": [
   "pharmacy benefit manager",
   "PBM"
  ],
  "short": "The company that runs a plan's drug benefit: it pays pharmacy claims, builds the pharmacy network and the formulary, and negotiates rebates with drug makers.",
  "ex": "The FTC found the three largest PBMs handled nearly 80% of about 6.6 billion US prescriptions in 2023 (interim report, July 9, 2024).",
  "vs": "The health plan sets the benefit and carries the risk; the PBM runs the drug part for it. A PBM's own mail order or specialty pharmacy is a separate business in the same company.",
  "test": "Name three ways a PBM can earn money on one claim.",
  "see": [
   "formulary",
   "spread-pricing",
   "manufacturer-rebate"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:pbm"
  ]
 },
 {
  "id": "manufacturer-rebate",
  "term": "Manufacturer rebate",
  "topic": "health-claims",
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
  "match": [
   "manufacturer rebate",
   "drug rebate"
  ],
  "short": "Money a drug maker pays back after the sale, mostly to a PBM in return for a good place on the formulary. The plan's contract says how much of it the PBM passes to the plan.",
  "ex": "Made-up numbers: a 30% rebate on a $500 list price is $150, and with 90% pass-through the plan gets $135. From plan years beginning on or after August 3, 2028, federal law requires PBMs to pass rebates through to employer group health plans (as of December 2026).",
  "vs": "A discount lowers the price at the sale; a rebate is paid back later, so a member's coinsurance based on the list price does not fall with it.",
  "test": "Who pays a manufacturer rebate, and who receives it?",
  "see": [
   "pbm",
   "wac-awp",
   "formulary"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:manufacturer-rebate"
  ]
 },
 {
  "id": "spread-pricing",
  "term": "Spread pricing",
  "topic": "health-claims",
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
  "match": [
   "spread pricing"
  ],
  "short": "A PBM contract in which the PBM bills the plan more for a claim than it pays the pharmacy and keeps the difference. In a pass-through contract the plan pays what the pharmacy got, plus a stated fee.",
  "ex": "The FTC estimated the three largest PBMs earned about $1.4 billion from spread pricing on the specialty generics it studied, 2017 to 2022 (second interim report, January 14, 2025).",
  "vs": "A dispensing fee goes to the pharmacy; the spread stays with the PBM.",
  "test": "The PBM bills $14.00 and pays the pharmacy $7.50. What is the spread?",
  "see": [
   "pbm",
   "manufacturer-rebate"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:spread-pricing"
  ]
 },
 {
  "id": "formulary",
  "term": "Formulary",
  "topic": "health-claims",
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
  "match": [
   "formulary",
   "drug formulary"
  ],
  "short": "A plan's list of covered drugs, grouped into tiers that set what the member pays, with rules such as prior authorization, step therapy and quantity limits.",
  "ex": "A Medicare Part D formulary must come from a pharmacy and therapeutics committee and include at least two drugs in each category and class.",
  "vs": "The formulary says which drugs are covered and at which tier; the pharmacy network says where the member can fill them.",
  "test": "What does moving a drug up one tier change for the member?",
  "see": [
   "pbm",
   "manufacturer-rebate",
   "prior-authorization"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:formulary"
  ]
 },
 {
  "id": "wac-awp",
  "term": "WAC and AWP",
  "full": "wholesale acquisition cost and average wholesale price",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "data-ai",
   "analyst",
   "solutions"
  ],
  "imp": {
   "data-ai": "more",
   "analyst": "less",
   "solutions": "less"
  },
  "match": [
   "WAC",
   "wholesale acquisition cost",
   "AWP",
   "average wholesale price"
  ],
  "short": "Two list prices for a drug. WAC is the maker's list price to wholesalers, before discounts and rebates. AWP is a published benchmark, long called inflated, that contracts may quote as AWP minus a percent.",
  "ex": "The FTC's Express Scripts settlement of February 4, 2026 bars preferring a high-WAC version of a drug over an identical low-WAC version on its standard formularies.",
  "vs": "NADAC estimates what retail pharmacies paid, from invoices; ASP, the average sales price after discounts, is what Medicare Part B pays from.",
  "test": "Which of WAC, AWP, ASP and NADAC come from real sales or invoices?",
  "see": [
   "nadac",
   "manufacturer-rebate"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:wac-awp"
  ]
 },
 {
  "id": "nadac",
  "term": "NADAC",
  "full": "National Average Drug Acquisition Cost",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "data-ai"
  ],
  "imp": {
   "data-ai": "more"
  },
  "match": [
   "NADAC",
   "National Average Drug Acquisition Cost"
  ],
  "short": "CMS's national average of what retail pharmacies paid for a drug, from a monthly survey of their invoices, updated weekly per NDC. States may use it as the acquisition cost in Medicaid payment.",
  "ex": "Each row has an `ndc`, a `nadac_per_unit`, a `pricing_unit` (EA, ML or GM) and an `effective_date`, but no end date. The file repeats prices weekly, so keep one row per effective date, then take the end from the next.",
  "vs": "WAC and AWP are list prices; NADAC comes from invoices, so it is closer to what pharmacies really paid.",
  "test": "How do you find the NADAC in force on a claim's date of service?",
  "see": [
   "wac-awp",
   "ndc",
   "sql-lag-lead",
   "scd-type-2"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:nadac"
  ]
 },
 {
  "id": "ms-drg",
  "term": "MS-DRG",
  "full": "Medicare Severity Diagnosis Related Group",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "match": [
   "MS-DRG",
   "DRG",
   "diagnosis related group"
  ],
  "short": "The group that sets Medicare's payment for an inpatient stay. Software assigns it from the principal diagnosis, up to 24 other diagnoses and up to 25 procedures, and the payment is a rate per discharge times the DRG's relative weight.",
  "ex": "DRG 291 is Heart Failure and Shock with MCC, 292 with CC and 293 without CC/MCC (version 44, from October 1, 2026). Removing an unsupported MCC can move a stay from 291 to 293.",
  "vs": "An APC pays outpatient hospital services; a DRG pays the whole inpatient stay as one amount.",
  "test": "Which diagnosis on a claim decides the DRG family?",
  "see": [
   "apc"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:ms-drg"
  ]
 },
 {
  "id": "apc",
  "term": "APC",
  "full": "Ambulatory Payment Classification",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "local": true,
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "match": [
   "APC",
   "Ambulatory Payment Classification",
   "OPPS"
  ],
  "short": "A group of hospital outpatient services that are alike clinically and in cost, under Medicare's outpatient system (OPPS). Each APC has a relative weight, and payment is the weight times the conversion factor, adjusted for local wages.",
  "ex": "For 2027 the full conversion factor is $99.970 and 60% of the amount is wage adjusted: a made-up weight of 3.0 in an area with a wage index of 1.10 pays $317.90, before the 2% 340B offset that most hospitals take.",
  "vs": "A DRG pays an inpatient stay as one bundle; APCs pay outpatient services line by line, with some items packaged into the main service.",
  "test": "Which two numbers do you multiply to get an APC's national rate?",
  "see": [
   "ms-drg",
   "hcpcs"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:apc"
  ]
 },
 {
  "id": "coordination-of-benefits",
  "term": "Coordination of benefits (COB)",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "local": true,
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "match": [
   "coordination of benefits",
   "COB",
   "birthday rule"
  ],
  "short": "The rules that decide which of a person's health plans pays first (primary) and which pays second (secondary), so the plans together pay no more than the allowed amount.",
  "ex": "For a child of married parents, the plan of the parent whose birthday falls earlier in the calendar year pays first: March 3 comes before July 9, whatever the birth years (NAIC model regulation).",
  "vs": "Subrogation recovers from a third party that must pay for an injury; COB sorts out two plans that both cover the person.",
  "test": "Which plan pays first for a 67-year-old still working at a company with 50 employees?",
  "see": [
   "subrogation",
   "eob",
   "medicare-secondary-payer"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:coordination-of-benefits"
  ]
 },
 {
  "id": "subrogation",
  "term": "Subrogation",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "match": [
   "subrogation",
   "subrogate",
   "third-party liability"
  ],
  "short": "A plan's right to recover what it paid for an injury from the party that must pay for it, such as a driver's auto insurer, or from the member's settlement with that party.",
  "ex": "In US Airways v. McCutchen (April 16, 2013), the Supreme Court held that an ERISA plan's clear reimbursement terms control; in Montanile (January 20, 2016), that a plan cannot reach general assets once the settlement is spent on things that cannot be traced.",
  "vs": "Coordination of benefits splits a claim between two health plans; subrogation recovers from a liability, auto or workers' compensation payer.",
  "test": "A member is hurt in a crash that another driver caused. Who can the plan recover from?",
  "see": [
   "coordination-of-benefits"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:subrogation"
  ]
 },
 {
  "id": "eob",
  "term": "Explanation of benefits (EOB)",
  "topic": "health-claims",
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
  "match": [
   "explanation of benefits",
   "EOB"
  ],
  "short": "The statement a plan sends the member after it processes a claim: what was billed, what was allowed, what the plan paid, what the member owes, and why, line by line.",
  "ex": "Billed $2,650, contract write-off $1,410, allowed $1,240, plan paid $750, member owes $490 (deductible $300, coinsurance $160, copay $30). Paid plus owed equals allowed.",
  "vs": "The EOB goes to the member; the 835 remittance carries the same decision to the provider, in codes.",
  "test": "On an EOB, which two amounts add up to the allowed amount?",
  "see": [
   "carc-rarc",
   "coordination-of-benefits",
   "x12-transactions"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:eob"
  ]
 },
 {
  "id": "carc-rarc",
  "term": "CARC and RARC",
  "full": "claim adjustment reason code and remittance advice remark code",
  "topic": "health-claims",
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
  "match": [
   "CARC",
   "RARC",
   "claim adjustment reason code",
   "remittance advice remark code",
   "remark code"
  ],
  "short": "The codes on an 835 remittance or an EOB that say why a payment differs from the charge. A group code says who carries the amount (CO, PR, OA or PI), the CARC says why, and a RARC adds detail.",
  "ex": "CO-45 is a charge over the contracted fee, written off by the provider; PR-1, PR-2 and PR-3 are the member's deductible, coinsurance and copay; CARC 96 (non-covered charges) needs at least one remark code.",
  "vs": "A CARC explains an adjustment; an informational RARC, which starts with Alert, passes on a message and explains no adjustment.",
  "test": "What does PR-2 mean on a claim line?",
  "see": [
   "eob",
   "x12-transactions"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:carc-rarc"
  ]
 },
 {
  "id": "stop-loss-insurance",
  "term": "Stop-loss insurance",
  "topic": "health-claims",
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
  "match": [
   "stop-loss insurance",
   "stop loss insurance",
   "stop-loss",
   "specific stop-loss",
   "aggregate stop-loss",
   "stop-loss policy",
   "stop-loss carrier"
  ],
  "short": "Insurance a self-funded employer buys so that it pays claims only up to a set amount: specific stop-loss caps each person's claims for the year, and aggregate stop-loss caps the plan's total.",
  "ex": "A 2012 federal request for information gave two examples: self-insuring up to $500,000 per person a year (specific), or up to 125% of expected claims (aggregate).",
  "vs": "It is not health insurance for members: it reimburses the employer or the plan, and members still claim from the plan.",
  "test": "The specific attachment is $200,000 and one member's claims are $650,000. What does specific stop-loss pay? ($450,000.)",
  "see": [
   "administrative-services-only",
   "third-party-administrator"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:stop-loss-insurance"
  ]
 },
 {
  "id": "administrative-services-only",
  "term": "ASO",
  "full": "administrative services only",
  "topic": "health-claims",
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
  "match": [
   "ASO",
   "administrative services only",
   "ASO contract"
  ],
  "short": "A contract in which an insurer runs a self-funded employer's plan, processing claims and lending its provider network, for a fee, while the employer's money pays the claims.",
  "ex": "A large employer pays an insurer a fee per employee per month to process claims and use its network, and funds every claim from its own account.",
  "vs": "A TPA does the same work but is not an insurer. In a fully insured plan, the insurer also carries the claims risk.",
  "test": "In an ASO plan, whose money pays a $10,000 hospital claim? (The employer's.)",
  "see": [
   "third-party-administrator",
   "stop-loss-insurance",
   "medical-loss-ratio"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:administrative-services-only"
  ]
 },
 {
  "id": "third-party-administrator",
  "term": "TPA",
  "full": "third-party administrator",
  "topic": "health-claims",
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
  "match": [
   "TPA",
   "third-party administrator",
   "third party administrator"
  ],
  "short": "A company that is not an insurer and runs a self-funded plan: it pays claims from the employer's money, handles appeals and often rents a provider network.",
  "ex": "UnitedHealth's 2025 annual report names TPAs, next to health plans and stop-loss carriers, among the payers Optum Health sells to.",
  "vs": "An ASO contract is the same service from an insurer; a PBM runs only the drug benefit.",
  "test": "Does a TPA carry the claims risk? (No; the employer does, with stop-loss past the attachment points.)",
  "see": [
   "administrative-services-only",
   "stop-loss-insurance"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:third-party-administrator"
  ]
 },
 {
  "id": "plan-sponsor",
  "term": "Plan sponsor",
  "topic": "health-claims",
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
  "match": [
   "plan sponsor",
   "plan sponsor rules"
  ],
  "short": "The employer, union or other group that sets up a group health plan. Under HIPAA it is separate from the plan, and it may see plan health data only as 45 CFR 164.504(f) allows.",
  "ex": "A self-funded employer's benefits manager reviews a member's claim appeal as plan administration, behind a firewall that keeps the file from managers and HR.",
  "vs": "The group health plan is the HIPAA covered entity; the plan sponsor is the employer behind it, which may never use plan data for job decisions.",
  "test": "May a plan sponsor use plan data to decide a promotion? (Never.)",
  "see": [
   "summary-health-information",
   "hipaa",
   "phi"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:plan-sponsor"
  ]
 },
 {
  "id": "summary-health-information",
  "term": "Summary health information",
  "topic": "health-claims",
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
  "match": [
   "summary health information"
  ],
  "short": "Claims history, claims costs or types of claims for people in a group health plan, with HIPAA's identifiers removed except a 5-digit ZIP code. A plan may give it to the employer to get premium bids or to change or end the plan.",
  "ex": "A broker asks for two years of claims totals by type of claim, with no names, to get stop-loss quotes for the employer.",
  "vs": "De-identified data has passed a HIPAA de-identification test and is no longer PHI; summary health information may still be PHI, so it is shared only for those purposes.",
  "test": "May an employer ask for summary health information to plan layoffs? (No: only for premium bids or for changing or ending the plan.)",
  "see": [
   "plan-sponsor",
   "de-identification",
   "small-cell"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:summary-health-information"
  ]
 },
 {
  "id": "drug-discount-card",
  "term": "Drug discount card",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "drug discount card",
   "discount card",
   "prescription discount card"
  ],
  "short": "A free card or app code that gives a negotiated cash price at the pharmacy through a PBM's cash network. It is not insurance; the pharmacy pays a fee for each fill, and the PBM shares it with the card company.",
  "ex": "Optum Perks, an RVO Health company, uses Optum Rx's negotiated prices; GoodRx earned $544.0 million from prescription transactions in 2025.",
  "vs": "With insurance, the plan pays part and the fill counts toward the deductible; with a discount card, the person pays the card price and the deductible does not move.",
  "test": "Who pays the card company when a card is used? (The PBM, out of the fee the pharmacy pays it.)",
  "see": [
   "pbm"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:drug-discount-card"
  ]
 },
 {
  "id": "network-adequacy",
  "term": "Network adequacy",
  "topic": "health-claims",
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
  "match": [
   "network adequacy",
   "time and distance standards",
   "time and distance standard"
  ],
  "short": "Rules that a health plan has enough providers close enough to its members; in Medicare Advantage, a maximum time and distance and a minimum count for each specialty and county type.",
  "ex": "Primary care in a metro county: within 15 minutes or 10 miles for at least 90% of beneficiaries (42 CFR 422.116, as of December 2026).",
  "vs": "Directory accuracy asks whether each listing is true; adequacy asks whether the true network is big and close enough. Wrong listings make adequacy look better than it is.",
  "test": "What share of beneficiaries in a rural county must be within the limits? (85%.)",
  "see": [
   "provider-directory",
   "npi"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:network-adequacy"
  ]
 },
 {
  "id": "provider-directory",
  "term": "Provider directory",
  "topic": "health-claims",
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
  "match": [
   "provider directory",
   "provider directories"
  ],
  "short": "A health plan's searchable list of in-network providers, with name, address, specialty, phone and whether each takes new patients. Under the No Surprises Act it must be verified at least every 90 days.",
  "ex": "In CMS's review of Medicare Advantage directories from November 2017 to July 2018, 48.74% of listed locations had at least one error.",
  "vs": "NPPES is the national NPI registry that providers update themselves; a directory is each plan's own list of its network.",
  "test": "How fast must a plan answer a member who asks whether a doctor is in network? (Within 1 business day.)",
  "see": [
   "network-adequacy",
   "nppes",
   "npi"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:provider-directory"
  ]
 },
 {
  "id": "npi",
  "term": "NPI",
  "full": "National Provider Identifier",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "local": true,
  "roles": [
   "pm",
   "analyst"
  ],
  "imp": {
   "pm": "more",
   "analyst": "less"
  },
  "match": [
   "NPI",
   "National Provider Identifier"
  ],
  "short": "The 10-digit number that identifies a health care provider in HIPAA transactions. The last digit is a check digit, the number carries no meaning, and it is never given to anyone else.",
  "ex": "CMS's example: the 9 digits 123456789 get check digit 3, so the NPI is 1234567893 (the Luhn formula with the prefix 80840).",
  "vs": "It is not a patient ID or a license number; a provider keeps one NPI across employers and states.",
  "test": "Can a deactivated NPI be given to another provider? (No, never.)",
  "see": [
   "nppes",
   "taxonomy-code",
   "provider-directory"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:npi"
  ]
 },
 {
  "id": "nppes",
  "term": "NPPES",
  "full": "National Plan and Provider Enumeration System",
  "topic": "health-claims",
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
  "match": [
   "NPPES",
   "NPI Registry",
   "National Plan and Provider Enumeration System"
  ],
  "short": "CMS's system that issues NPIs and publishes provider records, with names, practice locations and taxonomy codes, in a public registry, a monthly full file and weekly updates.",
  "ex": "The monthly full file of December 14, 2026 (version 2) was about 1,085 MB zipped; version 1 files have not been supported since March 3, 2026.",
  "vs": "A plan's provider directory is its own network list; NPPES is self-reported and says nothing about networks or new patients.",
  "test": "Within how many days must a provider report a change to NPPES? (30.)",
  "see": [
   "npi",
   "taxonomy-code"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:nppes"
  ]
 },
 {
  "id": "taxonomy-code",
  "term": "Taxonomy code",
  "topic": "health-claims",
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
  "match": [
   "taxonomy code",
   "provider taxonomy",
   "NUCC taxonomy",
   "Health Care Provider Taxonomy"
  ],
  "short": "A 10-character code from the NUCC list that names a provider's type, classification and specialty; it is used on claims and in NPPES.",
  "ex": "207Q00000X is Family Medicine and 207RC0000X is Internal Medicine, Cardiovascular Disease (version 26.1, in effect since October 1, 2026).",
  "vs": "It describes the provider's specialty, not the services on a claim; CPT codes name services.",
  "test": "Who picks a provider's taxonomy code? (The provider, when applying for or updating an NPI.)",
  "see": [
   "npi",
   "nppes",
   "cpt-code"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:taxonomy-code"
  ]
 },
 {
  "id": "high-deductible-health-plan",
  "term": "HDHP",
  "full": "high deductible health plan",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "data-ai"
  ],
  "imp": {
   "data-ai": "less"
  },
  "match": [
   "HDHP",
   "high deductible health plan",
   "high-deductible health plan"
  ],
  "short": "A health plan whose deductible and out-of-pocket limits meet IRS rules, needed for HSA contributions; for 2026, a deductible of at least $1,700 self-only or $3,400 family.",
  "ex": "For 2027: a deductible of at least $1,750 or $3,500, and out-of-pocket costs of at most $8,700 or $17,400 (Rev. Proc. 2026-24).",
  "vs": "A high deductible alone is not enough; the plan must meet the IRS limits. From 2026, bronze and catastrophic marketplace plans count by law.",
  "test": "Does a bronze marketplace plan count as an HDHP for 2026? (Yes, under the 2025 tax law.)",
  "see": [
   "health-savings-account"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:high-deductible-health-plan"
  ]
 },
 {
  "id": "health-savings-account",
  "term": "HSA",
  "full": "health savings account",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "data-ai"
  ],
  "imp": {
   "data-ai": "less"
  },
  "match": [
   "HSA",
   "health savings account"
  ],
  "short": "A savings account the person owns for medical costs, open to people covered by an HDHP with no disqualifying coverage; money goes in, grows and comes out for medical costs free of federal tax.",
  "ex": "Limits: $4,400 self-only and $8,750 family for 2026; $4,500 and $9,000 for 2027.",
  "vs": "An FSA belongs to the employer's plan and is mostly use-it-or-lose-it; an HSA rolls over and moves with you.",
  "test": "Which three tax breaks does an HSA give? (Pre-tax in, tax-free growth, tax-free out for medical costs.)",
  "see": [
   "high-deductible-health-plan"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:health-savings-account"
  ]
 },
 {
  "id": "minimum-data-set",
  "term": "MDS 3.0",
  "full": "Minimum Data Set, version 3.0",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "MDS 3.0",
   "MDS",
   "Minimum Data Set",
   "MDS assessment"
  ],
  "short": "The federal resident assessment for nursing homes: clinical, functional and diagnosis items for every resident in a Medicare- or Medicaid-certified bed, sent to CMS's iQIES system on a set schedule.",
  "ex": "The RAI Manual version 1.20.11 took effect October 1, 2026; draft item sets for October 1, 2027 were posted October 2, 2026.",
  "vs": "The MDS is the assessment data; PDPM is the Medicare payment model that reads it, and the HIPPS code carries the result to the claim.",
  "test": "How long after the ARD may most MDS assessments be completed? (14 days.)",
  "see": [
   "pdpm",
   "hipps-code",
   "nursing-home-census"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:minimum-data-set"
  ]
 },
 {
  "id": "pdpm",
  "term": "PDPM",
  "full": "Patient Driven Payment Model",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "PDPM",
   "Patient Driven Payment Model"
  ],
  "short": "How Medicare Part A has paid skilled nursing days since October 1, 2019: the 5-Day MDS places each patient in groups for PT, OT, SLP, nursing and non-therapy ancillaries, and the daily rate adds a non-case-mix part.",
  "ex": "PT and OT pay falls 2 percentage points every 7 days after day 20, and NTA pays 3 times its rate on days 1 to 3.",
  "vs": "PDPM is the payment model; the MDS is the data it reads. It replaced RUG-IV on October 1, 2019.",
  "test": "Name the five case-mix components. (PT, OT, SLP, nursing and NTA.)",
  "see": [
   "minimum-data-set",
   "hipps-code"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:pdpm"
  ]
 },
 {
  "id": "hipps-code",
  "term": "HIPPS code",
  "full": "Health Insurance Prospective Payment System code",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "less"
  },
  "match": [
   "HIPPS code",
   "HIPPS"
  ],
  "short": "The five-character code on a skilled nursing claim: the PT/OT, SLP, nursing and NTA groups from the MDS, then an assessment indicator (1 for a 5-Day, 0 for an interim payment assessment).",
  "ex": "A late 5-Day assessment bills the default code ZZZZZ, paid at the lowest group in each component, for the days it was late.",
  "vs": "PT and OT share one character, and the code holds groups, not dollar amounts.",
  "test": "What does the fifth character show? (The type of assessment.)",
  "see": [
   "pdpm",
   "minimum-data-set"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:hipps-code"
  ]
 },
 {
  "id": "nursing-home-census",
  "term": "Census (nursing home)",
  "topic": "health-claims",
  "topics": [
   "health-claims"
  ],
  "local": true,
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "census",
   "daily census",
   "resident census",
   "MDS census"
  ],
  "short": "The number of residents in a facility on a given day. CMS counts it from MDS records: from the entry date until a discharge or death record, or until 150 days pass with no assessment.",
  "ex": "CMS's PBJ daily staffing file gives each nursing home's MDScensus by day; one Alabama facility had 52 on April 1, 2026.",
  "vs": "It is not the US Census Bureau's count, and not beds: occupancy is the census divided by the beds.",
  "test": "Is a resident counted on the discharge date? (No.)",
  "see": [
   "minimum-data-set"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:nursing-home-census"
  ]
 },
 {
  "id": "first-party-fraud",
  "term": "first-party fraud",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "first-party fraud",
   "first party fraud"
  ],
  "short": "Fraud by people using their own real identity who lie about income or work, or never mean to repay. Identity checks pass, so it shows later, in payments.",
  "ex": "SentiLink's retro studies with more than a dozen lenders and telecoms found 2.89% of funded accounts high-risk for first-party fraud, about 5 times as many as identity theft and synthetic together (its own figures, September 2026).",
  "vs": "Third-party fraud uses an identity that isn't the applicant's; first-party fraud uses the applicant's own.",
  "test": "Name two kinds of first-party fraud and say when each one shows up.",
  "see": [
   "bust-out",
   "third-party-fraud",
   "first-payment-default",
   "synthetic-identity"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:first-party-fraud"
  ]
 },
 {
  "id": "bust-out",
  "term": "bust-out",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "bust-out",
   "bust-out fraud"
  ],
  "short": "A scheme where someone builds a good credit record, gets the limits raised, then maxes out every line at once and stops paying.",
  "ex": "The OCC's credit card handbook describes a synthetic identity that pays on time, adds authorized users, then uses the full balance on each card and stops paying.",
  "vs": "Credit washing also maxes out credit, but then falsely claims identity theft to get the late accounts removed.",
  "test": "Why does a bust-out often get booked as a credit loss?",
  "see": [
   "first-party-fraud",
   "synthetic-identity",
   "net-charge-off"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:bust-out"
  ]
 },
 {
  "id": "third-party-fraud",
  "term": "third-party fraud",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "third-party fraud",
   "third party fraud"
  ],
  "short": "Fraud with an identity that isn't the applicant's own: a stolen one (identity theft) or a wholly made-up one (third-party synthetic).",
  "ex": "In SentiLink's report on the first half of 2026, identity theft averaged 6.12% of applications; only 7% of the high-risk synthetic applications it could classify were third-party.",
  "vs": "First-party fraud uses the applicant's own identity. Synthetic fraud can be either: most of it is the applicant's own name with a false SSN, which SentiLink calls first-party synthetic.",
  "test": "Which question does identity theft fail: is the identity real, or is the applicant that person?",
  "see": [
   "first-party-fraud",
   "synthetic-identity",
   "application-fraud"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:third-party-fraud"
  ]
 },
 {
  "id": "application-fraud",
  "term": "application fraud",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "application fraud"
  ],
  "short": "Fraud committed when applying for an account, loan or insurance policy: a stolen or synthetic identity, or false details such as income, address or drivers.",
  "ex": "On August 12, 2026 New Jersey fined a driver $2,500 for giving a New Jersey garaging address for a car kept mainly in Massachusetts.",
  "vs": "Account takeover hits an account after it opens and claims fraud comes at a claim; application fraud happens at the door.",
  "test": "Name one kind of application fraud that a data check catches and one it can't.",
  "see": [
   "third-party-fraud",
   "first-party-fraud",
   "rate-evasion"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:application-fraud"
  ]
 },
 {
  "id": "rate-evasion",
  "term": "rate evasion",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "local": true,
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "rate evasion",
   "garaging address"
  ],
  "short": "Misstating facts on an insurance application, such as where the car is kept overnight (the garaging address) or who drives it, to pay a lower premium.",
  "ex": "New York's Department of Financial Services has insurers report each year, by February 15, how many insureds misrepresented where their cars are garaged or driven, and the premium lost.",
  "vs": "Claims fraud lies about a loss after the policy starts; rate evasion lies at the quote to lower the price.",
  "test": "Which two facts on an auto application are most often misstated to lower the premium?",
  "see": [
   "application-fraud",
   "combined-ratio"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:rate-evasion"
  ]
 },
 {
  "id": "step-up-verification",
  "term": "step-up verification",
  "topic": "fraud",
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
  "match": [
   "step-up verification",
   "step-up check",
   "document step-up"
  ],
  "short": "Adding a harder identity check, such as a one-time code, a photo ID with a selfie, or a person's review, only when a risk signal fires.",
  "ex": "Socure's self-serve bundle of identity, fraud and watchlist checks with a document step-up costs $1.00 per evaluation, against $0.80 for a document check alone (price list updated December 12, 2026).",
  "vs": "Step-up authentication at login asks a known user for a second factor; step-up verification asks an applicant for more proof of identity.",
  "test": "Which two numbers decide whether a step-up rule is worth it?",
  "see": [
   "document-verification",
   "liveness-check",
   "mfa",
   "score-cutoff"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:step-up-verification"
  ]
 },
 {
  "id": "document-verification",
  "term": "document verification",
  "topic": "fraud",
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
  "match": [
   "document verification",
   "document check",
   "ID and selfie check"
  ],
  "short": "Checking a photo of a government ID for signs of forgery and comparing its face with a selfie, usually with a liveness check.",
  "ex": "Stripe Identity charges $1.50 per ID and selfie check, and Socure's self-serve document check costs $0.80 (as of December 2026).",
  "vs": "A data check compares what the applicant typed with records; document verification checks an ID and the person holding it.",
  "test": "What does a document check show that an eCBSV match does not?",
  "see": [
   "liveness-check",
   "step-up-verification",
   "ecbsv"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:document-verification"
  ]
 },
 {
  "id": "liveness-check",
  "term": "liveness check",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "local": true,
  "roles": [
   "analyst",
   "data-ai"
  ],
  "imp": {
   "analyst": "more",
   "data-ai": "more"
  },
  "match": [
   "liveness check",
   "liveness detection",
   "presentation attack detection"
  ],
  "short": "A test that a selfie or video comes from a live person in front of the camera, not a photo, screen, mask or video fed in by software.",
  "ex": "NIST SP 800-63A-4 (August 2025) asks remote identity checks to detect presentation attacks and injected video, such as virtual cameras and emulators.",
  "vs": "A face match asks whether the selfie and the ID show the same person; a liveness check asks whether a live person took the selfie. A Kubernetes liveness probe is unrelated.",
  "test": "Which attack does a liveness check stop that a face match can't?",
  "see": [
   "document-verification",
   "step-up-verification"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:liveness-check"
  ]
 },
 {
  "id": "device-intelligence",
  "term": "device intelligence",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst",
   "support"
  ],
  "imp": {
   "analyst": "less",
   "support": "less"
  },
  "match": [
   "device intelligence",
   "device fingerprint",
   "device fingerprinting",
   "behavioral biometrics",
   "behavior biometrics"
  ],
  "short": "Signals about the phone or computer behind an application: a fingerprint that recognizes the same device again, its IP address and location, emulators, remote access tools, bots, and how the person types and moves.",
  "ex": "Sardine's device page says it has profiled more than 8.8 billion devices and flags remote access tools, proxies, VPNs, and mismatches between location, IP and operating system (as of December 2026).",
  "vs": "A data check looks at what the applicant typed; device intelligence looks at the machine and the behavior behind it.",
  "test": "Why is a clean local IP address weak proof that an applicant is local?",
  "see": [
   "ip-address",
   "proxy",
   "velocity-check"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:device-intelligence"
  ]
 },
 {
  "id": "velocity-check",
  "term": "velocity check",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "velocity check",
   "velocity rule"
  ],
  "short": "A count of how many applications or account changes share one element, such as a phone, email, address, device or SSN, within a time window.",
  "ex": "In SentiLink's 2026 Burbank mailbox case, 115 applications to one address came in March 2025, nearly a quarter of the more than 490 it saw there from August 2024 to March 2026.",
  "vs": "Sprint velocity in Scrum measures a team's work per sprint; a velocity check in fraud measures how fast applications pile up on one element.",
  "test": "Why compare a velocity check's count with a baseline before calling it a ring?",
  "see": [
   "device-intelligence",
   "record-matching"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:velocity-check"
  ]
 },
 {
  "id": "ecbsv",
  "term": "eCBSV",
  "full": "electronic Consent Based Social Security Number Verification",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst",
   "data-ai"
  ],
  "imp": {
   "analyst": "more",
   "data-ai": "less"
  },
  "match": [
   "eCBSV",
   "Consent Based SSN Verification",
   "Consent Based Social Security Number Verification"
  ],
  "short": "The Social Security Administration's paid service that tells a financial institution, with the person's signed consent, whether a name, date of birth and SSN match its records, plus a death indicator.",
  "ex": "SSA's fee schedule from April 7, 2025, kept for fiscal year 2026, runs from $5,100 a year for up to 10,000 checks to $5,878,125 for up to 200 million.",
  "vs": "eCBSV shows that three data elements belong together; it doesn't show that the applicant is that person, which needs a document, phone or device check.",
  "test": "Will a thief using a real person's name, date of birth and SSN pass eCBSV?",
  "see": [
   "synthetic-identity",
   "document-verification"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:ecbsv"
  ]
 },
 {
  "id": "ofac-sdn-list",
  "term": "OFAC SDN list",
  "full": "Office of Foreign Assets Control, Specially Designated Nationals and Blocked Persons List",
  "topic": "fraud",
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
  "match": [
   "SDN list",
   "Specially Designated Nationals",
   "SDN entry"
  ],
  "short": "The US Treasury's main sanctions list of people and companies whose assets are blocked; US persons generally may not deal with them.",
  "ex": "OFAC's search tool scores name similarity from 0 to 100 using Jaro-Winkler and Soundex, matches ID numbers exactly, and OFAC recommends no fixed threshold.",
  "vs": "Sanctions screening asks whether people are blocked; an identity check asks whether people are who they say they are.",
  "test": "A customer's name scores 92 against an SDN entry, but the date of birth differs. What do you do?",
  "see": [
   "sanctions-screening"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:ofac-sdn-list"
  ]
 },
 {
  "id": "sanctions-screening",
  "term": "sanctions screening",
  "topic": "fraud",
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
  "match": [
   "sanctions screening",
   "watchlist screening",
   "sanctions check",
   "sanctions alert"
  ],
  "short": "Comparing customers, and the parties to their payments, with sanctions lists such as OFAC's SDN list, then clearing false positives and blocking or rejecting true matches.",
  "ex": "A true match is blocked or rejected and reported to OFAC within 10 business days, and since March 12, 2025 the records must be kept for 10 years.",
  "vs": "Know-your-customer checks confirm who people are; sanctions screening checks that confirmed identity against blocked lists.",
  "test": "Name three identifiers you compare before calling a name hit a true match.",
  "see": [
   "ofac-sdn-list",
   "audit-log",
   "human-approval"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:sanctions-screening"
  ]
 },
 {
  "id": "first-payment-default",
  "term": "first payment default (FPD)",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "first payment default",
   "early payment default",
   "FPD"
  ],
  "short": "A new borrower who misses the very first payment. Lenders use it, and early payment default, as a quick stand-in for possible fraud, since a borrower who never pays may never have meant to.",
  "ex": "The OCC's card handbook says most banks use stand-ins such as early payment default and failed right-party contact to flag possible fraud, and warns that they produce false positives.",
  "vs": "A credit default usually comes after some payments, when money runs short; a first payment default can mean fraud, but it can also be an honest borrower in trouble.",
  "test": "Why can't first payment default be your only fraud label?",
  "see": [
   "first-party-fraud",
   "fraud-label",
   "vintage"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:first-payment-default"
  ]
 },
 {
  "id": "fraud-label",
  "term": "fraud label",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "local": true,
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "fraud label",
   "fraud labeling",
   "confirmed fraud"
  ],
  "short": "The recorded outcome of a fraud review: the kind of fraud or not fraud, the evidence, and the date it became known. Fraud models learn from these labels.",
  "ex": "SentiLink's posting for a Head of Fraud Intelligence (November 10, 2026) asks for quality assurance with sampling methods to improve labeling accuracy and consistency.",
  "vs": "A credit outcome says whether a borrower paid; a fraud label says whether the application was honest. One account can be both a credit loss and confirmed fraud.",
  "test": "How would you check that last month's fraud labels are right?",
  "see": [
   "first-payment-default",
   "confusion-matrix",
   "confidence-interval"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:fraud-label"
  ]
 },
 {
  "id": "score-band-table",
  "term": "Score band table",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "score band table",
   "band table",
   "gains table",
   "gains/lift table"
  ],
  "short": "A table of scored applications sorted from riskiest to safest and cut into bands, showing for each band the applications, frauds and fraud rate, and the cumulative share of applications and of frauds.",
  "ex": "Riskiest 0.10 percent: 200 applications, 120 frauds (60.0 percent), 12.0 percent of all fraud. Down to 1 percent: 50.0 percent of all fraud (a made-up file of 200,000 applications).",
  "vs": "A confusion matrix shows one cutoff; a band table shows every cutoff at once. H2O calls its version a Gains/Lift table.",
  "test": "Read capture, precision and lift at the 1 percent row without a calculator: 50 percent, 25 percent and 50.",
  "see": [
   "capture-rate",
   "review-rate",
   "alert-precision",
   "score-cutoff",
   "confusion-matrix"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:score-band-table"
  ]
 },
 {
  "id": "capture-rate",
  "term": "Capture rate",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "capture rate",
   "fraud capture rate",
   "fraud capture",
   "cumulative capture rate"
  ],
  "short": "The share of all fraud that falls on the risky side of a cutoff: the same idea as recall, stated with its review rate.",
  "ex": "Socure claimed a fraud capture rate of 74 percent at a 3 percent risk depth for its synthetic fraud score (blog of 2025-02-25).",
  "vs": "Precision divides frauds caught by applications flagged; capture divides them by all fraud.",
  "test": "Never give a capture rate without its review rate: at a 100 percent review rate, every score captures all fraud.",
  "see": [
   "review-rate",
   "ml-recall",
   "alert-precision",
   "score-band-table"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:capture-rate"
  ]
 },
 {
  "id": "review-rate",
  "term": "Review rate",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "review rate",
   "flag rate",
   "risk depth"
  ],
  "short": "The share of all applications (or claims, or payments) on the risky side of a cutoff, which go to a person, an extra check or a decline.",
  "ex": "SentiLink says its models typically flag about 2 to 4 percent of applications as high risk (blog of 2026-05-05).",
  "vs": "Capture is the share of fraud flagged; the review rate is the share of everything flagged. Socure calls it risk depth.",
  "test": "Lift at a cutoff = capture rate / review rate: 50 percent / 1 percent = 50.",
  "see": [
   "capture-rate",
   "score-cutoff",
   "score-lift"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:review-rate"
  ]
 },
 {
  "id": "alert-precision",
  "term": "Precision at a cutoff (alert precision)",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "alert precision",
   "precision at a cutoff",
   "precision at the cutoff",
   "precision at a cut"
  ],
  "short": "Of all applications on the risky side of a cutoff, the share that are fraud: frauds caught / applications flagged.",
  "ex": "Down to 1 percent of a 200,000-application file: 500 frauds among 2,000 flagged, so 25 percent (made-up numbers).",
  "vs": "The fraud rate of one band is the precision of that band alone; precision at a cutoff adds up every band from the riskiest down to it.",
  "test": "Precision of 25 percent means 3 good applications per fraud: (1 - 0.25) / 0.25.",
  "see": [
   "ml-precision",
   "false-positive-ratio",
   "score-band-table"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:alert-precision"
  ]
 },
 {
  "id": "score-lift",
  "term": "Lift (of a score at a cutoff)",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "local": true,
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "less"
  },
  "match": [
   "cumulative lift",
   "lift at a cutoff",
   "lift chart",
   "lift curve"
  ],
  "short": "Precision at a cutoff divided by the overall fraud rate: how many times richer in fraud the flagged group is than a random group of the same size.",
  "ex": "Precision of 25 percent on a file with 0.5 percent fraud is a lift of 50; capture of 50 percent at a 1 percent review rate gives the same 50.",
  "vs": "In an A/B test, lift means the change in a metric between treatment and control, an unrelated use of the word.",
  "test": "Lift can't exceed 1 / fraud rate: 200 on a file with 0.5 percent fraud.",
  "see": [
   "alert-precision",
   "review-rate",
   "capture-rate"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:score-lift"
  ]
 },
 {
  "id": "false-positive-ratio",
  "term": "False positive ratio",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "false positive ratio",
   "good-to-bad ratio",
   "FP ratio"
  ],
  "short": "Good applications flagged for each fraud caught at a cutoff, written like 3:1. It equals (1 - precision) / precision.",
  "ex": "Socure claims 92 percent of synthetic fraud in the riskiest 3 percent of applicants at a 2:1 good-to-bad ratio, a precision of about 33 percent (page updated 2026-12-18).",
  "vs": "The textbook false positive rate divides good applications flagged by all good applications. Vendors sometimes write \"false positive rate of 1:1\" when they mean this ratio.",
  "test": "With 1,500 goods and 500 frauds flagged out of 199,000 goods, the ratio is 3:1 and the false positive rate 0.75 percent.",
  "see": [
   "alert-precision",
   "confusion-matrix",
   "roc-auc"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:false-positive-ratio"
  ]
 },
 {
  "id": "ks-statistic",
  "term": "KS statistic",
  "full": "Kolmogorov-Smirnov statistic",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "local": true,
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "KS statistic",
   "KS",
   "Kolmogorov-Smirnov",
   "K-S statistic"
  ],
  "short": "The largest gap, in percentage points, between the cumulative share of bads (such as frauds) and the cumulative share of goods at any score cutoff: 0 is no separation, 100 is perfect.",
  "ex": "The Federal Reserve's 2007 report on credit scoring measured a KS of 73.0 for its generic credit score.",
  "vs": "AUC and Gini sum up the whole ROC curve; KS takes its single widest point, the largest value of recall minus the false positive rate.",
  "test": "A KS read from band edges can only equal or understate the raw score's KS.",
  "see": [
   "roc-auc",
   "gini-score",
   "score-band-table"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:ks-statistic"
  ]
 },
 {
  "id": "gini-score",
  "term": "Gini coefficient (of a score)",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "local": true,
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "Gini coefficient",
   "accuracy ratio"
  ],
  "short": "A score's ranking power on a scale from 0 (random) to 1 (perfect): 2 x AUC - 1 for a yes or no label, also called the accuracy ratio.",
  "ex": "A band table with an AUC of 0.9226 gives a Gini of 0.845; Socure's claimed AUC of 0.96 for one fraud model (July 2026) is a Gini of 0.92.",
  "vs": "The Gini index of income inequality measures how unequal incomes are; Gini impurity in decision trees measures how mixed one node is (0.48 for a node with 60 percent fraud).",
  "test": "Gini = 2 x AUC - 1, so an AUC of 0.75 to 0.90 is a Gini of 0.50 to 0.80, the range the Basel Committee saw for bank rating systems in 2005.",
  "see": [
   "roc-auc",
   "ks-statistic"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:gini-score"
  ]
 },
 {
  "id": "retro-study",
  "term": "Retro study (retrostudy)",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "retro study",
   "retro studies",
   "retrostudy",
   "retrostudies"
  ],
  "short": "A test of a fraud or credit score on a client's own past applications: each is scored as of its application date, then compared with what really happened.",
  "ex": "SentiLink asks for at least 100,000 applications over at least 12 months, with declines tagged by reason (blog of 2026-05-05).",
  "vs": "An out-of-time test checks a model on a later period of its own data; a retro study checks a vendor's score on a client's history, often head to head with another vendor.",
  "test": "Name the three traps: data from after the application date, unseasoned accounts, and declines without outcomes.",
  "see": [
   "outcome-seasoning",
   "reject-inference",
   "capture-rate",
   "score-band-table"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:retro-study"
  ]
 },
 {
  "id": "outcome-seasoning",
  "term": "Seasoning (of outcomes)",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "seasoning",
   "outcome seasoning",
   "account seasoning",
   "months on book"
  ],
  "short": "How long an account has been open before its outcome is trusted. Fraud and losses take months to show, so young accounts look cleaner than they are.",
  "ex": "SentiLink calls 6 months on book a reasonable floor and 12 to 24 months better, and says synthetic fraud losses taper around 24 to 36 months (blog of 2026-05-05).",
  "vs": "A vintage groups loans by when they were made; seasoning is how old they are when you look.",
  "test": "Compare fraud rates at the same months on book, never across accounts of different ages.",
  "see": [
   "vintage",
   "retro-study",
   "net-charge-off"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:outcome-seasoning"
  ]
 },
 {
  "id": "reject-inference",
  "term": "Reject inference",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "less"
  },
  "match": [
   "reject inference"
  ],
  "short": "Methods that estimate how declined applicants would have performed, so they can be used in building or testing a model although they have no outcome.",
  "ex": "An OCC economics working paper (December 2004) shows that giving declines outcomes predicted from approved accounts adds no new information and gives a false sense of precision.",
  "vs": "Reporting declines apart, with their reason tags, leaves their outcome unknown instead of guessing it.",
  "test": "What new data could really help? Outcomes from a planned experiment that approves some applications the policy would have declined.",
  "see": [
   "retro-study",
   "score-cutoff"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:reject-inference"
  ]
 },
 {
  "id": "basis-point",
  "term": "Basis point (bps)",
  "topic": "fraud",
  "topics": [
   "fraud"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "basis point"
  ],
  "short": "One hundredth of a percent: 0.01 percent, or 1 in 10,000.",
  "ex": "SentiLink reports retrostudy precision in the riskiest 10, 25 and 50 basis points of applications, that is 0.10, 0.25 and 0.50 percent (blog of 2026-05-05).",
  "vs": "A percentage point is 100 basis points, so \"up 35 basis points\" means up 0.35 percentage points, not up 35 percent.",
  "test": "10 basis points of 200,000 applications is 200 applications.",
  "see": [
   "review-rate"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:basis-point"
  ]
 },
 {
  "id": "it-general-controls",
  "term": "IT general controls (ITGCs)",
  "topic": "audits",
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
  "match": [
   "IT general control",
   "ITGC"
  ],
  "short": "Controls over the IT environment as a whole (changes, access, separation of duties and operations) that a SOX auditor tests because the financial numbers come out of those systems.",
  "ex": "The SEC's 2007 guidance for management names program development, program changes, computer operations, and access to programs and data.",
  "vs": "An application control works inside one process, such as an ERP blocking a payment without a matching invoice; an ITGC makes sure nobody can change that program or its data without approval.",
  "test": "Name the four areas an auditor tests, and one piece of evidence for each.",
  "see": [
   "separation-of-duties",
   "access-review",
   "material-weakness",
   "cab"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:it-general-controls"
  ]
 },
 {
  "id": "privileged-access",
  "term": "Privileged access",
  "topic": "audits",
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
  "match": [
   "privileged access",
   "privileged account",
   "privileged user"
  ],
  "short": "Access that can change systems, data or other people's access, such as an administrator, a database owner or a production deploy role. It gets the tightest controls: few holders, named owners, logging and frequent review.",
  "ex": "A developer gets production database access for 4 hours through an approved ticket instead of a standing admin account, and the session is logged.",
  "vs": "Normal access lets a person use a system; privileged access lets them change it, including its controls.",
  "test": "Why does a standing admin account for every developer break both least privilege and separation of duties?",
  "see": [
   "least-privilege-agent",
   "separation-of-duties",
   "privilege-creep"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:privileged-access"
  ]
 },
 {
  "id": "soc-1-report",
  "term": "SOC 1 report",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm"
  ],
  "imp": {
   "pm": "less"
  },
  "match": [
   "SOC 1",
   "SOC1"
  ],
  "short": "A CPA firm's report on a service organization's controls that matter to its clients' financial statements, written for those clients and their auditors.",
  "ex": "Coinbase says Coinbase Custody Trust Company maintains SOC 1 Type II and SOC 2 Type II audits by Deloitte & Touche (custody page, as of 2026-12-23).",
  "vs": "A SOC 2 covers security, availability, processing integrity, confidentiality or privacy; a SOC 3 is the general-use summary of a SOC 2.",
  "test": "A fund's auditor and a security officer each ask a custodian for a report. Which one wants the SOC 1?",
  "see": [
   "soc-2-report",
   "soc-type-1-type-2",
   "complementary-user-entity-controls"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:soc-1-report"
  ]
 },
 {
  "id": "soc-type-1-type-2",
  "term": "Type I and Type II reports",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm",
   "solutions"
  ],
  "imp": {
   "pm": "less",
   "solutions": "less"
  },
  "match": [
   "Type I report",
   "Type II report",
   "Type 1 report",
   "Type 2 report"
  ],
  "short": "The two kinds of SOC report. A Type I covers the system description and the design of controls as of one date; a Type II also tests whether the controls operated effectively throughout a period.",
  "ex": "Microsoft's SOC 2 Type 2 reports cover a rolling 12 months from October 1 to September 30, and it issues Type 1 reports mid-year for new services (as of 2026-06-02).",
  "vs": "Type I and Type II errors in statistics are false positives and false negatives; they have nothing to do with these reports.",
  "test": "Which type do you send a prospect who asks whether your controls actually worked last year?",
  "see": [
   "soc-1-report",
   "soc-2-report",
   "bridge-letter"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:soc-type-1-type-2"
  ]
 },
 {
  "id": "complementary-user-entity-controls",
  "term": "Complementary user entity controls (CUECs)",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm"
  ],
  "imp": {
   "pm": "less"
  },
  "match": [
   "complementary user entity control",
   "CUEC"
  ],
  "short": "Controls that a service organization assumes, when it designs its service, that each client will run, and that are needed to meet the control objectives in its SOC report.",
  "ex": "A custodian's report may assume that each client keeps its list of people allowed to approve withdrawals current; a client that does not has a gap the report does not cover.",
  "vs": "Complementary subservice organization controls are the ones expected of the service organization's own vendors, such as its cloud host, not of its clients.",
  "test": "Where in a SOC 1 report do you find the controls your own team must run?",
  "see": [
   "soc-1-report",
   "carve-out-method"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:complementary-user-entity-controls"
  ]
 },
 {
  "id": "carve-out-method",
  "term": "Carve-out method",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "local": true,
  "roles": [
   "pm"
  ],
  "imp": {
   "pm": "less"
  },
  "match": [
   "carve-out method",
   "carve-out",
   "inclusive method"
  ],
  "short": "A way to report on a service organization that uses another company (a subservice organization): the report names that company's services but leaves its controls out of the description and out of the auditor's tests.",
  "ex": "If a custodian's SOC 1 carves out its cloud host, the reader needs the host's own report or other evidence for those controls.",
  "vs": "Under the inclusive method, the subservice organization's control objectives and controls are part of the description and the tests.",
  "test": "A report carves out a sub-custodian. What do you ask for?",
  "see": [
   "soc-1-report",
   "complementary-user-entity-controls"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:carve-out-method"
  ]
 },
 {
  "id": "bridge-letter",
  "term": "Bridge letter (gap letter)",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm"
  ],
  "imp": {
   "pm": "less"
  },
  "match": [
   "bridge letter",
   "gap letter"
  ],
  "short": "A letter from a service organization's management saying whether its controls changed materially between the end of its last SOC report period and a later date. It is management's statement, not an auditor's opinion.",
  "ex": "Microsoft issues bridge letters each quarter, in December, March, June and September, to cover the time after its October to September SOC report period (as of 2026-06-02).",
  "vs": "A Type II report is the auditor's tested opinion on a period; a bridge letter only extends management's word past that period.",
  "test": "Your client's year ends December 31 and the vendor's report ends September 30. What covers October to December?",
  "see": [
   "soc-type-1-type-2",
   "soc-1-report"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:bridge-letter"
  ]
 },
 {
  "id": "trial-balance",
  "term": "Trial balance",
  "topic": "audits",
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
  "match": [
   "trial balance"
  ],
  "short": "A list of every general ledger account with its balance at one date. Total debits equal total credits, so with debits positive and credits negative the values add up to 0.",
  "ex": "Fieldguide's trial balance import needs Account Number, Account Name, Account Value and Account Type, and marks the file Unbalanced when the values do not sum to 0 (help page, read 2026-12-23).",
  "vs": "The general ledger holds every entry; the trial balance is the summary of each account's balance from it on one date.",
  "test": "A trial balance sums to twice one account's balance. What is the likely mistake?",
  "see": [
   "general-ledger",
   "chart-of-accounts-mapping"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:trial-balance"
  ]
 },
 {
  "id": "chart-of-accounts-mapping",
  "term": "Chart of accounts mapping",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "local": true,
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "less"
  },
  "match": [
   "chart of accounts mapping",
   "chart of accounts"
  ],
  "short": "Assigning each account in a client's chart of accounts (its list of accounts) to a standard group or financial statement line in the audit firm's own chart, so the same templates and tests work for every client.",
  "ex": "In Fieldguide, its AI suggests a group from the firm's chart of accounts for each account, and Finalize Import stays disabled until every account has one and a person confirms the review (help page, read 2026-12-23).",
  "vs": "Field mapping links fields between two systems; chart of accounts mapping links accounts to reporting groups.",
  "test": "Where does deferred revenue map: revenue or liabilities? Why?",
  "see": [
   "trial-balance",
   "field-mapping"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:chart-of-accounts-mapping"
  ]
 },
 {
  "id": "risk-and-control-matrix",
  "term": "Risk and control matrix",
  "topic": "audits",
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
  "match": [
   "risk and control matrix",
   "risk control matrix",
   "control matrix",
   "control matrices"
  ],
  "short": "The table an audit runs on: each risk, the control that covers it, the control's owner, how often it runs, whether it is manual or automated, and how it will be tested, with the result.",
  "ex": "Fieldguide's risk control matrix sheet holds a client's controls, tests and extra control data; Section is required in its CSV import, and so is Control Activity if the sheet has it (help page updated 2026-10-22).",
  "vs": "A RAID log tracks a project's risks, assumptions, issues and dependencies; a control matrix maps business risks to the controls an auditor tests.",
  "test": "Name the columns you check before importing a control matrix.",
  "see": [
   "pbc-list",
   "it-general-controls"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:risk-and-control-matrix"
  ]
 },
 {
  "id": "pbc-list",
  "term": "PBC list",
  "full": "Prepared by client list",
  "topic": "audits",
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
  "match": [
   "PBC list",
   "PBC request",
   "PBC",
   "prepared by client"
  ],
  "short": "The auditor's request list: every document, report and system export the client must provide, each with an owner and a due date.",
  "ex": "Fieldguide can put client uploads in a dedicated Prepared by Client folder for each engagement (changelog, seen in a search summary on 2026-12-23).",
  "vs": "Evidence the auditor gathers itself, by watching or redoing a control, is not on the PBC list.",
  "test": "Who on the client side should own the PBC item for the list of all production changes?",
  "see": [
   "risk-and-control-matrix",
   "trial-balance"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:pbc-list"
  ]
 },
 {
  "id": "material-weakness",
  "term": "Material weakness",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm"
  ],
  "imp": {
   "pm": "more"
  },
  "match": [
   "material weakness"
  ],
  "short": "A deficiency, or a combination of deficiencies, in internal control over financial reporting with a reasonable possibility that a material misstatement of the annual or interim statements will not be prevented or detected on time.",
  "ex": "Under SEC Regulation S-K Item 308, management must disclose any material weakness and cannot conclude that its internal control is effective while one exists.",
  "vs": "A significant deficiency is less severe but still merits the attention of those who oversee financial reporting; a deficiency is any control that is missing or does not work as designed.",
  "test": "Does a material weakness mean the statements were wrong?",
  "see": [
   "significant-deficiency",
   "it-general-controls"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:material-weakness"
  ]
 },
 {
  "id": "significant-deficiency",
  "term": "Significant deficiency",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm"
  ],
  "imp": {
   "pm": "less"
  },
  "match": [
   "significant deficiency",
   "significant deficiencies"
  ],
  "short": "A control deficiency, or a combination, that is less severe than a material weakness yet important enough to merit the attention of those who oversee financial reporting, such as the audit committee.",
  "ex": "PCAOB AS 2201 requires the auditor to report significant deficiencies in writing to the audit committee before issuing its report on internal control.",
  "vs": "Regulation S-K Item 308 requires the annual report to disclose material weaknesses, not significant deficiencies.",
  "test": "Who must the auditor tell about a significant deficiency, and in what form?",
  "see": [
   "material-weakness"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:significant-deficiency"
  ]
 },
 {
  "id": "sec-rule-17a-4",
  "term": "SEC Rule 17a-4",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "match": [
   "Rule 17a-4",
   "17a-4"
  ],
  "short": "The SEC rule on how long broker-dealers keep records and in what form. Business communications are kept at least 3 years, the first 2 in an easily accessible place, in WORM storage or a system with a complete audit trail.",
  "ex": "The SEC adopted the audit-trail alternative to WORM on October 12, 2022; firms had to comply with the amended rule by May 3, 2023.",
  "vs": "FINRA Rule 3110 says who must review communications; Rule 17a-4 says how, and how long, they are kept.",
  "test": "An email arrived on March 16, 2026. Until when must it be easily accessible?",
  "see": [
   "worm-storage",
   "finra-rule-3110",
   "audit-log"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:sec-rule-17a-4"
  ]
 },
 {
  "id": "worm-storage",
  "term": "WORM storage",
  "full": "Write once, read many",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "match": [
   "WORM",
   "write once, read many",
   "write once read many",
   "non-rewriteable, non-erasable"
  ],
  "short": "Storage that keeps a record in a non-rewriteable, non-erasable format until its retention period ends, so nobody can change or delete it early.",
  "ex": "NICE's ARCHIVE-X, launched March 5, 2024, lists WORM-compliant archiving among its security features.",
  "vs": "Since the 2022 amendments to SEC Rule 17a-4, a broker-dealer may instead use a system with a complete time-stamped audit trail that can recreate the original record.",
  "test": "Is WORM still the only format SEC Rule 17a-4 allows? What is the alternative?",
  "see": [
   "sec-rule-17a-4",
   "legal-hold",
   "audit-log"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:worm-storage"
  ]
 },
 {
  "id": "finra-rule-3110",
  "term": "FINRA Rule 3110",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "match": [
   "FINRA Rule 3110",
   "Rule 3110"
  ],
  "short": "FINRA's supervision rule. A member firm needs a supervisory system and written procedures, including review of incoming and outgoing correspondence and internal communications by a registered principal, with each review evidenced in writing.",
  "ex": "Its supplementary material allows risk-based review, requires the evidence to show who reviewed which item, when and what was done, and says merely opening a message is not a review.",
  "vs": "SEC Rule 17a-4 covers keeping the records; Rule 3110 covers reviewing them.",
  "test": "What must a review record show under Rule 3110?",
  "see": [
   "sec-rule-17a-4",
   "off-channel-communications"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:finra-rule-3110"
  ]
 },
 {
  "id": "cftc-rule-1-35",
  "term": "CFTC Rule 1.35",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "match": [
   "CFTC Rule 1.35",
   "Rule 1.35"
  ],
  "short": "The CFTC rule on transaction records for futures and swaps. Futures commission merchants, retail foreign exchange dealers and larger introducing brokers must keep the written and oral communications that lead to a trade, such as recorded phone calls.",
  "ex": "CFTC Rule 1.31 sets the periods: oral communications at least 1 year from the call, most other records at least 5 years.",
  "vs": "SEC Rule 17a-4 is the securities rule for broker-dealers; Rule 1.35 is the futures and swaps rule, and it reaches oral pre-trade communications at many futures firms.",
  "test": "Which firms must keep oral pre-trade communications under Rule 1.35, and for how long?",
  "see": [
   "sec-rule-17a-4",
   "legal-hold"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:cftc-rule-1-35"
  ]
 },
 {
  "id": "legal-hold",
  "term": "Legal hold (litigation hold)",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "match": [
   "legal hold",
   "litigation hold"
  ],
  "short": "An instruction, usually from the legal team, to stop deleting a set of records because of a lawsuit, investigation or audit. It overrides the normal retention schedule until it is lifted.",
  "ex": "NICE's Retention Management supports bulk litigation holds of up to 6 million holds per day (as of 2026-12-23).",
  "vs": "A retention period is the minimum time a record is kept; a legal hold can keep it longer, for the records it names.",
  "test": "A call's 1-year retention ends next week, and a hold names its account. What happens to the call?",
  "see": [
   "ediscovery",
   "worm-storage"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:legal-hold"
  ]
 },
 {
  "id": "ediscovery",
  "term": "eDiscovery (electronic discovery)",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "match": [
   "eDiscovery",
   "e-discovery",
   "electronic discovery"
  ],
  "short": "Finding, holding, reviewing and producing electronically stored information, such as email, chat and recordings, for a lawsuit, investigation or regulator.",
  "ex": "Federal Rule of Civil Procedure 34 lets a party request electronically stored information and, if the request names no form, requires the form it is ordinarily kept in or a reasonably usable one.",
  "vs": "Discovery in sales means the questions you ask a prospect; eDiscovery is the legal process.",
  "test": "Why is an export without senders, timestamps and the audit trail weak evidence?",
  "see": [
   "legal-hold",
   "discovery"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:ediscovery"
  ]
 },
 {
  "id": "off-channel-communications",
  "term": "Off-channel communications",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "match": [
   "off-channel communication",
   "off-channel",
   "unapproved communication"
  ],
  "short": "Business messages that staff send on platforms the firm has not approved and does not capture, such as WhatsApp, Signal or personal texts, so the firm fails to keep records the rules require.",
  "ex": "On September 27, 2022 the SEC fined 16 firms more than $1.1 billion and the CFTC fined 11 firms over $710 million for such messages; in April 2026 the SEC counted 95 such cases and $2.3 billion in penalties since fiscal year 2022.",
  "vs": "An approved channel can still fail if capture breaks; off-channel means the firm never had the record at all.",
  "test": "What did the SEC propose on December 10, 2026, and is it in force?",
  "see": [
   "sec-rule-17a-4",
   "finra-rule-3110",
   "cftc-rule-1-35"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:off-channel-communications"
  ]
 },
 {
  "id": "pci-dss",
  "term": "PCI DSS",
  "full": "Payment Card Industry Data Security Standard",
  "topic": "audits",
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
  "match": [
   "PCI DSS",
   "PCI-DSS",
   "PCI DSS v4.0.1"
  ],
  "short": "The card industry's security standard for every business that stores, processes or transmits card data; version 4.0.1 is current.",
  "ex": "Since March 31, 2025, a merchant must use MFA for all non-console access into its cardholder data environment (requirement 8.4.2).",
  "vs": "PCI DSS is enforced by the card brands and banks through contracts; HIPAA and CMMC come from federal rules.",
  "test": "Name the six goals and how a business proves compliance: an SAQ or a ROC, then an AOC.",
  "see": [
   "cardholder-data-environment",
   "saq",
   "roc-aoc"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:pci-dss"
  ]
 },
 {
  "id": "cardholder-data-environment",
  "term": "Cardholder data environment (CDE)",
  "topic": "audits",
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
  "match": [
   "cardholder data environment",
   "CDE"
  ],
  "short": "The people, processes and systems that store, process or transmit card data, plus systems with unrestricted connections to them.",
  "ex": "A payment API, its database and the jump host admins use to reach them are in the CDE; a marketing site cut off by segmentation is not.",
  "vs": "PCI scope is wider than the CDE: it also covers systems connected to it or able to affect its security.",
  "test": "Ask what proves segmentation: a penetration test of the segmentation controls at least every 12 months (11.4.5), or every six months for a service provider (11.4.6).",
  "see": [
   "pci-dss"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:cardholder-data-environment"
  ]
 },
 {
  "id": "saq",
  "term": "Self-Assessment Questionnaire (SAQ)",
  "topic": "audits",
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
  "match": [
   "Self-Assessment Questionnaire",
   "SAQ",
   "SAQ A",
   "SAQ D"
  ],
  "short": "The PCI DSS form a smaller merchant or service provider fills in to report its own assessment; which SAQ depends on how it handles card data.",
  "ex": "A store that sends all card entry to a provider's hosted page usually files SAQ A; one that stores card data files SAQ D.",
  "vs": "An SAQ is a self-assessment; a ROC is usually written by a QSA after testing. The customized approach can't be used in an SAQ.",
  "test": "Every SAQ ends with an Attestation of Compliance that the company signs.",
  "see": [
   "roc-aoc",
   "pci-dss"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:saq"
  ]
 },
 {
  "id": "qsa",
  "term": "Qualified Security Assessor (QSA)",
  "topic": "audits",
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
  "match": [
   "Qualified Security Assessor",
   "QSA",
   "QSAs"
  ],
  "short": "A person at a firm that the PCI Security Standards Council has qualified to assess companies against PCI DSS and write the Report on Compliance.",
  "ex": "A Level 1 merchant's yearly ROC is usually written by a QSA.",
  "vs": "An ISA (Internal Security Assessor) is a company's own qualified employee; an ASV (Approved Scanning Vendor) runs the outside quarterly scans.",
  "test": "Who decides whether a QSA is needed? The card brands and the acquirer, by level.",
  "see": [
   "roc-aoc"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:qsa"
  ]
 },
 {
  "id": "roc-aoc",
  "term": "Report on Compliance (ROC) and Attestation of Compliance (AOC)",
  "topic": "audits",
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
  "match": [
   "Report on Compliance",
   "Attestation of Compliance",
   "PCI AOC"
  ],
  "short": "The ROC is the detailed report of a PCI DSS assessment; the AOC is the official form that declares the result to the acquirer and the card brands.",
  "ex": "A payment gateway gives its AOC to merchants each year, and they check it as part of managing their providers (12.8).",
  "vs": "A ROC usually comes from a QSA's testing; an SAQ is a self-assessment. Both end in an AOC.",
  "test": "Ask a provider for its AOC and check the date and the services it covers.",
  "see": [
   "qsa",
   "saq"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:roc-aoc"
  ]
 },
 {
  "id": "customized-approach",
  "term": "Customized approach",
  "full": "in PCI DSS v4.x",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "local": true,
  "roles": [
   "pm"
  ],
  "imp": {
   "pm": "less"
  },
  "match": [
   "customized approach"
  ],
  "short": "A PCI DSS v4.x option to meet a requirement's stated objective with a control you design, backed by a targeted risk analysis and tested by the assessor.",
  "ex": "A company replaces a fixed rule with its own design, documents it in a controls matrix, and the QSA designs tests for it.",
  "vs": "A compensating control is for a documented constraint that stops you meeting a requirement; the customized approach needs no constraint, and the two can't be combined on the same systems.",
  "test": "It can't go in an SAQ; it needs the ROC template.",
  "see": [
   "pci-dss"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:customized-approach"
  ]
 },
 {
  "id": "hitrust-csf",
  "term": "HITRUST CSF",
  "topic": "audits",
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
  "match": [
   "HITRUST",
   "HITRUST CSF"
  ],
  "short": "HITRUST's control framework, which combines more than 60 standards and laws, such as HIPAA, NIST SP 800-53 and ISO 27001, into one set of requirements that can be certified.",
  "ex": "TherapyNotes holds a HITRUST certification for its platform and, since April 2026, HITRUST AI Security for its TherapyFuel features.",
  "vs": "HIPAA is the law and has no official certification; HITRUST is a private certification that can include HIPAA requirements.",
  "test": "Say which assessment (e1, i1 or r2), for which scope, valid until when.",
  "see": [
   "hitrust-r2",
   "hipaa"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:hitrust-csf"
  ]
 },
 {
  "id": "hitrust-r2",
  "term": "HITRUST r2 assessment",
  "topic": "audits",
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
  "match": [
   "r2 assessment",
   "HITRUST r2",
   "r2 certification"
  ],
  "short": "HITRUST's risk-based, two-year certification: its requirements are tailored to the organization's risk factors and scored on five maturity levels.",
  "ex": "Each domain must average at least 62, and an interim assessment is due in the 90 days before the first anniversary.",
  "vs": "The e1 (44 requirements in CSF v11.9) and i1 (182) are fixed lists, valid one year, with a mark of 83 on core requirements.",
  "test": "Ask how the cloud provider's controls are handled: an r2 can't carve them out, so they are inherited or tested.",
  "see": [
   "hitrust-csf"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:hitrust-r2"
  ]
 },
 {
  "id": "cmmc-levels",
  "term": "CMMC levels",
  "topic": "audits",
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
  "match": [
   "CMMC Level 1",
   "CMMC Level 2",
   "CMMC Level 3",
   "Level 2 (C3PAO)",
   "Level 2 (Self)"
  ],
  "short": "Level 1 protects Federal Contract Information with 15 basic requirements; Level 2 protects CUI with the 110 requirements of NIST SP 800-171 Rev 2; Level 3 adds 24 from NIST SP 800-172.",
  "ex": "Level 1: self-assessment every year. Level 2: self or C3PAO every three years, plus a yearly affirmation. Level 3: DIBCAC every three years, after a final Level 2 (C3PAO).",
  "vs": "The level sets what is protected; the assessment type (Self, C3PAO or DIBCAC) sets who checks.",
  "test": "As of December 2026, contracts may require only Level 1 (Self) or Level 2 (Self), because Phase 2 is suspended.",
  "see": [
   "cmmc",
   "poam",
   "cui"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:cmmc-levels"
  ]
 },
 {
  "id": "poam",
  "term": "POA&M",
  "full": "plan of action and milestones",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "roles": [
   "pm"
  ],
  "imp": {
   "pm": "more"
  },
  "match": [
   "POA&M",
   "POA&Ms",
   "plan of action and milestones"
  ],
  "short": "A dated list of security gaps that are still open, with who fixes each one and by when.",
  "ex": "In CMMC Level 2, a POA&M is allowed only with a score of at least 88 of 110 and only for most 1-point items plus non-FIPS encryption, and it must close within 180 days.",
  "vs": "In HITRUST, a corrective action plan (CAP) does a similar job for low-scoring requirements.",
  "test": "CMMC Level 1 never allows one.",
  "see": [
   "cmmc-levels"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:poam"
  ]
 },
 {
  "id": "cui",
  "term": "CUI",
  "full": "Controlled Unclassified Information",
  "topic": "audits",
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
  "match": [
   "CUI",
   "Controlled Unclassified Information"
  ],
  "short": "Government information that a law, regulation or government-wide policy says must be safeguarded or shared only in limited ways, but that is not classified.",
  "ex": "A defense contractor's system that stores CUI must meet the 110 requirements of NIST SP 800-171 Rev 2.",
  "vs": "FCI (Federal Contract Information) is the wider, less sensitive contract information that CMMC Level 1 covers.",
  "test": "A cloud service that stores CUI must be FedRAMP Moderate or equivalent.",
  "see": [
   "cmmc-levels"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:cui"
  ]
 },
 {
  "id": "authorization-boundary",
  "term": "Authorization boundary",
  "full": "in FedRAMP's 2026 rules, the Minimum Assessment Scope",
  "topic": "audits",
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
  "match": [
   "authorization boundary",
   "Minimum Assessment Scope",
   "FedRAMP boundary"
  ],
  "short": "The set of resources a FedRAMP certification covers: everything likely to handle federal customer data or affect its security, with its metadata and data flows. Outside services it uses must be documented, but they are not part of it.",
  "ex": "If support staff export an agency's records to a ticket tool outside the boundary, that tool handles federal customer data without being certified.",
  "vs": "The boundary belongs to one offering: the company's other products are not covered.",
  "test": "Before using any tool on agency data, ask: is it inside the boundary?",
  "see": [
   "fedramp",
   "fedramp-20x"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:authorization-boundary"
  ]
 },
 {
  "id": "fedramp-20x",
  "term": "FedRAMP 20x",
  "topic": "audits",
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
  "match": [
   "FedRAMP 20x",
   "20x path",
   "20x pilots",
   "20x certification"
  ],
  "short": "FedRAMP's newer path, started in March 2025, that checks security with automated, ongoing validation instead of mostly paperwork; services that pass are listed as FedRAMP Certified, type 20x.",
  "ex": "The first full 20x Class C certification came in October 2026, and a 20x Class D pilot starts in January 2027 (as of December 2026).",
  "vs": "Rev5 is the older, document-based type. Both types use one label, FedRAMP Certified, and FedRAMP plans to stop new Rev5 certifications by mid-2027.",
  "test": "Read the path and class from the product's FedRAMP Marketplace listing.",
  "see": [
   "fedramp"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:fedramp-20x"
  ]
 },
 {
  "id": "audit-population-sample",
  "term": "Population and sample (audit evidence)",
  "topic": "audits",
  "topics": [
   "audits"
  ],
  "local": true,
  "roles": [
   "devops",
   "pm"
  ],
  "imp": {
   "devops": "more",
   "pm": "less"
  },
  "match": [
   "full population",
   "audit sample",
   "population and sample"
  ],
  "short": "The population is the complete list of times a control ran in the period, pulled from the system of record; the sample is the items the auditor picks from it to test.",
  "ex": "All 240 production changes from January to June are exported from the ticket system; the auditor picks 25 to check for approvals.",
  "vs": "An automated control needs its setting plus one working example, not a sample.",
  "test": "Bring the query, the run date and the row count with every population.",
  "see": [
   "audit-log",
   "change-request"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:audit-population-sample"
  ]
 },
 {
  "id": "gdpr",
  "term": "GDPR",
  "full": "General Data Protection Regulation",
  "topic": "privacy-laws",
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
  "match": [
   "GDPR",
   "General Data Protection Regulation"
  ],
  "short": "The EU's data protection law, applied since May 25, 2018. It covers any personal data about people in the EU, including a company's own employees; the UK keeps its own copy, the UK GDPR.",
  "ex": "An employee in Berlin asks for a copy of all HR data about them; under the GDPR the employer has one month to answer.",
  "vs": "HIPAA covers only health data held by US health plans, providers and their business associates; the GDPR covers all personal data, in every sector.",
  "test": "Name the lawful basis for paying wages. (The employment contract.)",
  "see": [
   "lawful-basis",
   "data-subject-access-request",
   "data-processing-agreement"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:gdpr"
  ]
 },
 {
  "id": "ccpa",
  "term": "CCPA",
  "full": "California Consumer Privacy Act",
  "topic": "privacy-laws",
  "topics": [
   "privacy-laws"
  ],
  "roles": [
   "data-ai",
   "analyst"
  ],
  "imp": {
   "data-ai": "more",
   "analyst": "more"
  },
  "match": [
   "CCPA",
   "California Consumer Privacy Act",
   "CPRA",
   "California Privacy Rights Act"
  ],
  "short": "California's privacy law, amended by the CPRA (California Privacy Rights Act). It gives California residents, including employees and job applicants since January 1, 2023, rights to know, correct and delete their data, opt out of its sale or sharing, and limit the use of sensitive personal information.",
  "ex": "RVO Health's privacy notice counts 3,074,957 California requests to stop selling or sharing in 2024, browser Global Privacy Control signals included.",
  "vs": "The GDPR needs a lawful basis before any use; the CCPA mostly allows use with notice and gives people the right to opt out or limit.",
  "test": "Does the CCPA cover a California employee's HR file? (Yes, since January 1, 2023, if the business meets a threshold.)",
  "see": [
   "sensitive-personal-information",
   "gdpr"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:ccpa"
  ]
 },
 {
  "id": "lawful-basis",
  "term": "Lawful basis",
  "topic": "privacy-laws",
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
  "match": [
   "lawful basis",
   "lawful bases"
  ],
  "short": "One of the six reasons the GDPR accepts for using personal data, such as a contract, a legal obligation, legitimate interests or consent. Every use needs one, chosen before it starts.",
  "ex": "Paying wages rests on the employment contract; reporting pay to the tax office rests on a legal obligation.",
  "vs": "Consent is only one lawful basis, and at work it is rarely valid, because employees cannot freely refuse their employer.",
  "test": "Why is consent a poor basis for an HR tool? (The power gap makes refusing hard.)",
  "see": [
   "gdpr",
   "works-council"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:lawful-basis"
  ]
 },
 {
  "id": "works-council",
  "term": "Works council",
  "topic": "privacy-laws",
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
  "match": [
   "works council",
   "works agreement",
   "Betriebsrat"
  ],
  "short": "An elected body that speaks for the employees of one workplace, common in Germany and other EU countries. In Germany it must agree, usually in a written works agreement, before the employer introduces a technical tool that can monitor behavior or performance.",
  "ex": "On May 8, 2025, Germany's Federal Labour Court awarded an employee EUR 200 because the employer sent more HR data to a Workday test system than the works agreement allowed.",
  "vs": "In Germany a union usually bargains pay for a whole sector; a works council deals with one workplace and has co-determination rights, such as over monitoring tools.",
  "test": "Does an HR bot that logs who asked what need the works council's agreement in Germany? (Likely yes: it is objectively able to monitor.)",
  "see": [
   "lawful-basis",
   "gdpr"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:works-council"
  ]
 },
 {
  "id": "eu-us-data-privacy-framework",
  "term": "EU-US Data Privacy Framework (DPF)",
  "topic": "privacy-laws",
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
  "match": [
   "EU-US Data Privacy Framework",
   "Data Privacy Framework",
   "UK-US data bridge"
  ],
  "short": "An EU decision of July 10, 2023 that lets EU personal data go to US companies that certify to the framework with the US Department of Commerce. HR data is covered only if the company says so in its certification and agrees to cooperate with EU data protection authorities.",
  "ex": "The EU General Court upheld the framework on September 3, 2025 (Latombe v Commission), and the appeal, C-703/25 P, was still pending as of December 2026. The UK-US data bridge has extended it to UK data since October 12, 2023.",
  "vs": "Standard contractual clauses are a contract that both companies sign; the DPF is the US company's own public certification.",
  "test": "Can EU payroll data go to a certified US vendor whose certification covers only non-HR data? (No.)",
  "see": [
   "standard-contractual-clauses",
   "gdpr"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:eu-us-data-privacy-framework"
  ]
 },
 {
  "id": "standard-contractual-clauses",
  "term": "Standard contractual clauses (SCCs)",
  "topic": "privacy-laws",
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
  "match": [
   "standard contractual clauses",
   "standard contractual clause"
  ],
  "short": "Fixed contract terms the European Commission adopted on June 4, 2021 for sending personal data out of the EU. They come in four modules, one for each pairing of controller and processor, and the parties must first check that the receiving country's laws let them keep the promises.",
  "ex": "A German subsidiary signs the controller-to-controller module with its US parent before sending payroll data to a US HR system, when the parent's Data Privacy Framework certification does not cover HR data.",
  "vs": "A data processing agreement (DPA) sets what a processor may do with data; SCCs cover the transfer out of the EU, and one contract can hold both.",
  "test": "Do SCCs alone make a transfer safe? (No: you also check the destination country's laws and add safeguards where needed.)",
  "see": [
   "eu-us-data-privacy-framework",
   "data-processing-agreement"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:standard-contractual-clauses"
  ]
 },
 {
  "id": "data-subject-access-request",
  "term": "Data subject access request (DSAR)",
  "topic": "privacy-laws",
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
  "match": [
   "data subject access request",
   "subject access request",
   "DSAR"
  ],
  "short": "A person's request to see the personal data a company holds about them, with a copy and details of how it is used. Under the GDPR the company must answer within one month, which it can extend by two more months for complex or many requests.",
  "ex": "A request received on 31 August is due by 30 September, because September has no 31st day (EDPB guidelines on the right of access, 2023).",
  "vs": "A deletion request asks to erase data; an access request only asks to see it. The CCPA calls the same idea the right to know.",
  "test": "Do an HR bot's stored chat logs about the person belong in the answer? (Yes, if they identify the person.)",
  "see": [
   "gdpr",
   "lawful-basis"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:data-subject-access-request"
  ]
 },
 {
  "id": "consumer-health-data",
  "term": "Consumer health data",
  "topic": "privacy-laws",
  "topics": [
   "privacy-laws"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "consumer health data"
  ],
  "short": "In Washington's My Health My Data Act, personal information linked or reasonably linkable to a person that identifies their past, present or future physical or mental health, including data inferred from other data. Nevada and Connecticut use the same term.",
  "ex": "The Washington Attorney General's FAQ says a pregnancy prediction score inferred from purchases is consumer health data, but a purchase of toilet paper or deodorant is not.",
  "vs": "PHI is health data held by a HIPAA covered entity or business associate; the act exempts PHI, so consumer health data is mostly the rest.",
  "test": "Can a cookie ID tied to visits to a clinic finder be consumer health data? (Yes: it is linkable and can identify someone seeking care.)",
  "see": [
   "my-health-my-data-act",
   "phi"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:consumer-health-data"
  ]
 },
 {
  "id": "my-health-my-data-act",
  "term": "My Health My Data Act (MHMDA)",
  "topic": "privacy-laws",
  "topics": [
   "privacy-laws"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "My Health My Data Act",
   "MHMDA"
  ],
  "short": "Washington's consumer health privacy law (chapter 19.373 RCW). It needs opt-in consent to collect and, separately, to share consumer health data, a signed authorization to sell it, and it bans geofences around places that give in-person care; consumers can sue.",
  "ex": "The geofence ban has applied since July 23, 2023, and the other duties since March 31, 2024 (June 30, 2024 for small businesses).",
  "vs": "Most state privacy laws apply only to businesses over a size threshold and are enforced by the state; MHMDA reaches businesses of any size and lets consumers sue under the Consumer Protection Act.",
  "test": "Does accepting the terms of use count as consent under MHMDA? (No: it must be a clear opt-in act.)",
  "see": [
   "consumer-health-data",
   "health-breach-notification-rule"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:my-health-my-data-act"
  ]
 },
 {
  "id": "health-breach-notification-rule",
  "term": "Health Breach Notification Rule (HBNR)",
  "topic": "privacy-laws",
  "topics": [
   "privacy-laws"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "Health Breach Notification Rule",
   "HBNR"
  ],
  "short": "An FTC rule (16 CFR part 318) that makes vendors of personal health records outside HIPAA, such as many health apps, notify people, the FTC and sometimes the media after a breach. Since the 2024 update, a breach includes a disclosure the person did not authorize, such as to an ad platform.",
  "ex": "GoodRx agreed to a $1.5 million civil penalty on February 1, 2023, the first case under the rule, for sharing health data with advertising companies.",
  "vs": "HIPAA's breach notification rule covers covered entities and business associates; the HBNR covers the companies HIPAA does not.",
  "test": "How long do you have to notify users? (No later than 60 calendar days after discovery.)",
  "see": [
   "consumer-health-data",
   "tracking-pixel",
   "hipaa"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:health-breach-notification-rule"
  ]
 },
 {
  "id": "tracking-pixel",
  "term": "Tracking pixel",
  "topic": "privacy-laws",
  "topics": [
   "privacy-laws"
  ],
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "tracking pixel",
   "Meta Pixel",
   "web beacon"
  ],
  "short": "A small piece of code, once a tiny invisible image, that an ad or analytics company gives a website. It sends events such as page views, clicks and form entries, with identifiers, from the visitor's browser straight to that company.",
  "ex": "On March 16, 2023 the FTC's Office of Technology warned that pixels can capture what users type into forms, and that hashed emails can still be linked back to people.",
  "vs": "A cookie stores data in the browser; a pixel sends data out, and it can still work when third-party cookies are blocked.",
  "test": "On a health page, what can a pixel send besides the page view? (The URL, clicks, form entries and identifiers.)",
  "see": [
   "server-side-tagging",
   "cookie",
   "third-party-cookie"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:tracking-pixel"
  ]
 },
 {
  "id": "server-side-tagging",
  "term": "Server-side tagging",
  "topic": "privacy-laws",
  "topics": [
   "privacy-laws"
  ],
  "local": true,
  "roles": [
   "analyst"
  ],
  "imp": {
   "analyst": "more"
  },
  "match": [
   "server-side tagging",
   "server-side tag",
   "server container"
  ],
  "short": "Sending tracking events first to a server the site controls, such as a Google Tag Manager server container, which then forwards them to each analytics or ad vendor. It lets the site remove fields before they leave.",
  "ex": "A health publisher's server container drops the page path and title from condition pages before forwarding events to an ad platform.",
  "vs": "Client-side tags send data from the browser straight to each vendor; server-side tagging changes the route, not whether you may share the data.",
  "test": "Does server-side tagging replace consent? (No.)",
  "see": [
   "tracking-pixel",
   "consumer-health-data"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:server-side-tagging"
  ]
 },
 {
  "id": "sensitive-personal-information",
  "term": "Sensitive personal information",
  "topic": "privacy-laws",
  "topics": [
   "privacy-laws"
  ],
  "roles": [
   "data-ai",
   "analyst"
  ],
  "imp": {
   "data-ai": "more",
   "analyst": "more"
  },
  "match": [
   "sensitive personal information"
  ],
  "short": "Under the CCPA, a list of more sensitive data: Social Security, driver's license and passport numbers, account logins, precise location, racial or ethnic origin, citizenship or immigration status, religion, union membership, the contents of mail, email and texts, genetic, biometric and neural data, health, and sex life or orientation. People can tell a business to limit its use to what the service needs.",
  "ex": "An HR system holds Social Security numbers and union membership for California employees; both are sensitive personal information.",
  "vs": "The GDPR's special categories (Article 9) are a shorter list that leaves out ID numbers and logins, and they need an extra condition before any use; the CCPA mostly gives a right to limit.",
  "test": "Is a health condition inferred from page visits sensitive personal information under the CCPA? (Yes: it is personal information collected and analyzed about a consumer's health.)",
  "see": [
   "ccpa",
   "consumer-health-data"
  ],
  "from": [
   "gaps-health-risk-2026-12-23:sensitive-personal-information"
  ]
 },
 {
  "id": "ferpa",
  "term": "FERPA",
  "full": "Family Educational Rights and Privacy Act",
  "topic": "privacy-laws",
  "match": [
   "FERPA",
   "Family Educational Rights and Privacy Act"
  ],
  "short": "The US federal law that gives parents, and students from age 18 or in college, rights over education records and over who may see them.",
  "more": "A school needs written consent to share personal data from education records, with some exceptions. One is a software company that does a job of the school staff, under the school's direct control and as its yearly FERPA notice allows. The company may use the data only for that job, and may not sell them or reuse them for its own purposes. FERPA covers schools and colleges that get money from US Department of Education programs, so private elementary and secondary schools are generally not covered.",
  "ex": "A school district gives a cafeteria software company student names and other school records to run meal accounts. The company may not sell these data or use them for ads.",
  "vs": "HIPAA (the US health privacy law) protects records of health plans and providers, and FERPA protects the records that a school keeps about students. The health records that a public school nurse keeps about a student are usually FERPA records, so the HIPAA Privacy Rule doesn't cover them. HIPAA requires a written contract with a vendor that handles health data. FERPA's exception for companies doesn't, but schools usually sign one.",
  "test": "Data that can no longer identify a student are not under FERPA, so a company may use them for other purposes, unless its contract forbids it.",
  "see": [
   "hipaa",
   "business-associate-agreement",
   "data-processing-agreement",
   "de-identification"
  ],
  "topics": [
   "privacy-laws"
  ],
  "roles": [
   "data-ai",
   "analyst"
  ],
  "from": [
   "missing-concepts-2026-12-24:ferpa"
  ],
  "imp": {
   "data-ai": "less",
   "analyst": "more"
  }
 }
]);

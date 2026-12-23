# health-exchange: working note (2026-12-23)

Writer key `health-exchange`, one of the eight writers in `_plan.md`. The draft is `/private/tmp/claude-501/s/732444959566/scratchpad/drafts/health-exchange.json`; the coordinator renders it into the site.

## What the draft holds

| Id | Title | Subject | Tags |
|---|---|---|---|
| ghr-ccda | C-CDA documents: what they hold and how exchange fails | hc-exchange | support More, data-ai More, analyst Less |
| ghr-claim-rejects | Claims a clearinghouse rejects before the payer sees them | hc-exchange | support More; data-ai, analyst and solutions Less |
| ghr-medicare-ab | Medicare Part A and B claims and the CWF checks | hc-payment | solutions More, analyst Less |

- Questions: ghr-01 to ghr-03 (C-CDA), ghr-04 to ghr-06 (rejections), ghr-07 to ghr-09 (Medicare). ghr-10 to ghr-12 are unused.
- Terms (12 new cards; none of them existed in `all-terms.txt`): `c-cda`, `continuity-of-care-document`, `x12-999`, `x12-277ca`, `claim-rejection`, `clearinghouse`, `payer-id`, `timely-filing`, `cwf`, `medicare-mac`, `medicare-shared-systems`, `medicare-secondary-payer`.

## Sources read

All read between 2026-12-22 and 2026-12-23. PDFs that the fetch tool could not read were saved and converted with `pdftotext`.

### C-CDA documents and exchange

- HL7, C-CDA 5.0.0 (STU5) home page, https://hl7.org/cda/us/ccda/, published 2026-06-13: the current published edition; its 11 document templates (Care Plan, Consultation Note, CCD, Discharge Summary, History and Physical, Operative Note, Procedure Note, Progress Note, Referral Note, Transfer Summary, Unstructured Document); the 2.1 guide has had only errata releases since 2015.
- HL7, CCD template, https://hl7.org/cda/us/ccda/StructureDefinition-ContinuityofCareDocumentCCD.html (read as the `.json` version, because the HTML page is over 10 MB), 2026-06-13: template root 2.16.840.1.113883.10.20.22.1.2; document code LOINC 34133-9; allergies, medications, problems and results sections 1..1.
- HL7, Medications Section (entries required), https://hl7.org/cda/us/ccda/StructureDefinition-MedicationsSection.html, and Problem Section (entries required), https://hl7.org/cda/us/ccda/StructureDefinition-ProblemSection.html, 2026-06-13: LOINC 10160-0 and 11450-4; narrative `text` 1..1; at least one entry unless the section's nullFlavor is set; NI when a required section has no information.
- HL7, Medication Information, https://hl7.org/cda/us/ccda/StructureDefinition-MedicationInformation.html, 2026-06-13: code bound to the RxNorm clinical drug value set; NDC (OID 2.16.840.1.113883.6.69) as a translation.
- eCFR, 45 CFR 170.205, https://www.ecfr.gov/current/title-45/section-170.205, read 2026-12-22: (a)(4) C-CDA Release 2.1; (a)(5) Companion Guide Release 2 expired January 1, 2026; (a)(6) Companion Guide Release 4.1.
- eCFR, 45 CFR 170.207, https://www.ecfr.gov/current/title-45/section-170.207: SNOMED CT for problems, LOINC for lab tests, RxNorm for medicines, CVX for vaccines, UCUM for units.
- eCFR, 45 CFR 170.315, https://www.ecfr.gov/current/title-45/section-170.315: (b)(1) create, send, receive, validate (including invalid vocabularies) and display; (b)(2) confirm the right patient, then reconcile medications, allergies and problems.
- eCFR, 45 CFR 170.202, https://www.ecfr.gov/current/title-45/section-170.202: Direct Applicability Statement 1.2, XDR and XDM, Direct edge protocols, delivery notification.
- ONC, test method for transitions of care, https://www.healthit.gov/test-method/transitions-care: receivers must detect document, section and entry template errors and invalid codes, and flag codes from the wrong code system rather than translate them.
- ONC, test method for the Direct Project, https://healthit.gov/test-method/direct-project/, last updated 2026-07-02: messages encrypted and signed; a receiver must reject invalid or expired certificates and an "Invalid Trust Relationship (Different Trust Anchor)", and send no delivery notification for them.
- ONC SITE, C-CDA Validator for USCDI v3, https://site.healthit.gov/c-cda/uscdi-v3, and C-CDA Scorecard, https://site.healthit.gov/c-cda/scorecard: the public validation tools.
- ONC, HTI-5 removals and revisions fact sheet, https://healthit.gov/resources/hti-5-final-rule-removals-or-revisions-of-certification-criteria/, and the information session slides of 2026-10-29, https://healthit.gov/wp-content/uploads/2026/10/HTI-5_Final_Rule_info-session_10_29-2026_508.pdf: 14 criteria removed and 7 revised; (h)(1), (h)(2) and (g)(6) removed when the rule takes effect; (b)(1) revised from January 1, 2030 (Direct sending and receiving, creation and two display requirements dropped, validation of received documents kept); (b)(2) made functional.
- Federal Register, HTI-5 final rule, document 2026-21943, 91 FR 67916, https://www.federalregister.gov/documents/full_text/text/2026/10/28/2026-21943.txt, published 2026-10-28, effective 2026-12-28: ONC keeps the Direct standards because they are widely used.
- The Sequoia Project, TEFCA QHIN Technical Framework 2.0, https://www.healthit.gov/wp-content/uploads/2025/06/QTF-v2_508.pdf (posted 2025-06): query is patient discovery (IHE XCPD) then document query and retrieve (IHE XCA); the responder does patient matching (QTF-41) and may not answer with a request for more demographics (QTF-42); C-CDA 2.1 is the expected format.
- CommonWell Health Alliance, https://www.commonwellalliance.org/, page dated 2026-11-20: member-driven alliance, designated QHIN. No numbers taken, because the counters rendered as zeros.
- Carequality, https://carequality.org/, read 2026-12-22: an interoperability framework that spares networks one-off legal agreements. No numbers taken.
- Canvas Medical help center, "Continuity of Care (CCD) and Referral Note Documents", https://help.canvasmedical.com/articles/3692514885-ccda, read 2026-12-23 (the page gives only a relative update time): import under Settings > CCDAs; statuses Accepted and Ingesting Error; matching on first, middle and last name, date of birth and other details; "Patient not matched"; Confirm Import or Discard; export of CCD and Referral Note under Settings > CDA.
- Canvas Medical docs, "Retrieving C-CDA via API", https://docs.canvasmedical.com/api/ccda/, updated 2026-12-17: `GET {instance}/api/data-export/ccda/{patient_id}` with `document=continuity` or `referral`, `start_date` and `end_date` filters, `system/*.*` scope, 403 for narrower scopes.
- Canvas Medical docs, "2023 Real World Testing Results", https://docs.canvasmedical.com/product-updates/rwt-2023-results/, updated 2024-02-02: imports 3 of 4, 0 of 2, 0 of 9, 2 of 5 by quarter (5 of 20, 25%, computed); failures from non-conforming files and unmatched patients; a Q2 CCD failed to load in athenaNet; Direct sending depends on DataMotion.
- `career-data/interview-prep/everhealth-data-engineer.md`: DrChrono's import of XML or C-CDA files, skipping of name and birth date matches, imports that cannot be undone (its source dated 2025-01-14).

### Claims a clearinghouse rejects

- CMS, Medicare Claims Processing Manual, Chapter 24 (Rev. 13954, issued 2026-09-29, effective 2026-10-30), https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c24.pdf: transaction versions (837P 005010X222A1, 837I 005010X223A2, TA1 and 999 005010X231A1, 277CA 005010X214); what a clearinghouse does; section 50.3 CCEM (code set, Medicare and duplicate edits, claim control numbers, the 277CA); section 50.3.3 999R and 999E ("Accepted, but Errors Noted"); unread 999s may be purged after 5 business days, and a claim status query can stand in; CEDI as the DME MACs' front end.
- First Coast Service Options, CMS 837P companion guide, version 7.6, February 2026, https://medicare.fcso.com/sites/default/files/documents/FCSO-837P-CompanionGuide.pdf: translator, then TA1 or 999, then CCEM and 277CA, then adjudication and 835; MBI format of 11 positions without the letters S, L, O, I, B and Z; loop 2010BB payer qualifier "PI"; a transmission without a valid contractor code as receiver ID is rejected.
- Novitas Solutions, "Understanding the 277CA", updated 2026-06-12, https://www.novitas-solutions.com/webcenter/content/conn/UCM_Repository/uuid/dDocName:00004758: made only after a file is accepted on the 999; up to 25 minutes; kept 60 calendar days; accepted claims carry the claim number; STC codes such as A7:254 and the entity in the NM1 segment before the STC; clean claims paid in as early as 14 days.
- First Coast Service Options, EDI newsletter, November 2023, https://medicare.fcso.com/sites/default/files/documents/edinews-nov2023_0.pdf: top front-end rejections, including A7:562:85, A8:496:85, A7:164:IL ("verify the MBI"), A7:500:77, and A7:535 for Part B claims whose frequency code is not 1 ("Medicare only accepts original claims").
- X12, claim status category codes, https://x12.org/codes/claim-status-category-codes, and claim status codes, https://x12.org/codes/claim-status-codes, read 2026-12-22: A1, A2, A3, A6, A7, A8; status codes 116, 158, 164, 254, 504, 562.
- X12, claim adjustment reason codes, https://x12.org/codes/claim-adjustment-reason-codes, read 2026-12-23: 29 "The time limit for filing has expired" (also 18, 22, 24, 31, 109 read, not used).
- CMS, Medicare Claims Processing Manual, Chapter 1 (Rev. 13725, issued 2026-04-10), https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c01.pdf: section 70 (1 calendar year), 70.1 (From date, Through date for institutional span claims), 70.2.3 (incomplete claims not filed), 70.2.3.1 and 70.2.3.2 (RTPs never on a remittance; rejections may be corrected and resubmitted), 70.4 (untimely claims denied, not appealable; the provider may charge only deductible and coinsurance when it caused the delay), 80.2.1 (rejected claims not received until resubmitted), 80.3.1 (unprocessable claims not denied and without appeal rights), the ordering and referring denial edits for Part B lab, imaging and DMEPOS claims, and section 130.7 (adjustment code names in FISS, MCS and VMS).
- eCFR, 42 CFR 424.44, https://www.ecfr.gov/current/title-42/section-424.44: 1 calendar year, next workday, the exceptions.
- eCFR, 42 CFR 447.45, https://www.ecfr.gov/current/title-42/section-447.45: Medicaid claims within 12 months of the date of service.
- Canvas Medical help center, "Claim Management", https://help.canvasmedical.com/articles/9992348572-claim-management, and "Revenue Queues", https://help.canvasmedical.com/articles/3240845520-queues, read 2026-12-23: more than 20 claim checks before submission; Claim.MD as clearinghouse; the Rejected queue and Activity Log; resubmission codes.

### Medicare Part A and B claims and the CWF

- CMS, "What's a MAC", https://www.cms.gov/medicare/coding-billing/medicare-administrative-contractors-macs/whats-mac, last modified 2026-07-08: 12 A/B MACs, 4 DME MACs, 4 A/B MACs also home health and hospice; fiscal year 2024: more than 1.1 billion claims (about 193 million Part A, 927 million Part B), about $459.7 billion, more than 1.2 million providers, about 33.9 million beneficiaries; MAC duties.
- CMS, "Who are the MACs", https://www.cms.gov/medicare/coding-billing/medicare-administrative-contractors-macs/who-are-macs, last modified 2024-09-10: the jurisdictions. (The older "what-mac" address returns 404.)
- CMS privacy impact assessments: FISS, https://security.cms.gov/pia/fiscal-intermediary-shared-system (authorized 2025-02-19); MCS, https://security.cms.gov/pia/medicare-part-b-shared-system-claims-processing-maintenance (authorized 2025-02-19); VMS, https://security.cms.gov/pia/vips-medicare-shared-system (signed 2025-01-10): what each shared system processes and that each works with the CWF.
- CMS, Medicare Claims Processing Manual, Chapter 27, contractor instructions for CWF (Rev. 13314, 2025-07-24), https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c27.pdf: sections 10 and 20 (nine hosts, satellites, the four checks, FPS and BDS, edit order), 20.1 (claims processed in the order received), 20.2.2 to 20.2.4 (record types, voids and replacements, HUSP and other maintenance records), 20.3.2 and 20.3.3 (dispositions, trailers, not-in-file codes and error code 5052), 20.3.5 (UR and IUR on trailers 08 and 24), 50 (MAC-to-MAC fixes, follow-up after 30 days), 60 (paying outside the CWF only with CMS approval), 80.1 and 80.2 (code lists), 80.4 (trailer 29 for claims crossover).
- CMS, Medicare Claims Processing Manual, Chapter 3 (Rev. 14000, issued 2026-10-08), https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c03.pdf, section 40.1: count the admission day, not the discharge day.
- CMS, Medicare Secondary Payer Manual, Chapter 1 (Rev. 11755, 2022-12-21), https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/msp105c01.pdf: sections 10 (large group health plan of 100 or more employees), 20 to 20.3 (working aged with 20 or more employees, ESRD up to 30 months, disability), 20 (conditional payments), 30.2 (claims must name all known primary payers), 30.4 (CWF master record and MSP auxiliary file), 30.5 (recovery).
- eCFR, 42 CFR 409.60 and 409.61, https://www.ecfr.gov/current/title-42/section-409.60 and https://www.ecfr.gov/current/title-42/section-409.61: benefit period ends after 60 consecutive days; 90 hospital days, 60 lifetime reserve days, 100 SNF days, coinsurance days.
- CMS fact sheets, https://www.cms.gov/newsroom/fact-sheets/2026-medicare-parts-b-premiums-deductibles (2025-11-14) and https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles (2026-11-17): 2026 amounts $1,736, $434, $868, $217; 2027 amounts $1,776, $444, $888, $222.
- `career-data/interview-prep/oddball-integration-engineer.md`: posting lines, the CWF task orders, the technical interview and the Five questions.

## Numbers checked

Computed with node (`/private/tmp/claude-501/s/732444959566/scratchpad/scripts/calc.js`):
- Claims batch: 4 + 3 = 7 rejections of 120 = 5.8%; 113 of 120 accepted = 94.2%; 8 of 113 denied = 7.1%; 8 of 120 = 6.7%; distractors 15 of 120 = 12.5% and 3 of 120 = 2.5%.
- Dates: 2026-11-30 is a Monday, 2026-12-23 a Wednesday, 2026-12-29 a Tuesday (a workday, so no extension), 6 days from 2026-12-23.
- Stays: 2026-02-02 to 2026-03-04 = 30 days; 2026-03-04 to 2026-04-10 = 37 days; 2026-04-10 to 2026-05-20 = 40 days; days 61 to 70 = 10 days x $434 = $4,340; $1,736 + $4,340 = $6,076; with a second deductible $7,812.
- C-CDA: 4 of 6 = 66.7%; Canvas 2023 imports 5 of 20 = 25%.
- MAC claims: 193 + 927 = 1,120 million, consistent with "more than 1.1 billion".

## Why each item has its tags

- ghr-ccda, support More: Canvas Medical #101 (Applied). The posting asks for familiarity with FHIR, HL7 or CCDA; the card's biggest risk names it; its troubleshooting exercise (More important) lists "never reached" style tickets [inferred from the posting]; its Missing list names C-CDA documents.
- ghr-ccda, data-ai More: EverHealth #106 (Applied). The card's 15-minute version (More important) names C-CDA files in the one thing to practice, and the pipeline design round (More important) centers on loading a new practice's export. The EHR-to-EHR move itself belongs to another session.
- ghr-ccda, analyst Less: ELLKAY #63 (interoperability and CommonWell are its business) and PointClickCare #157 (care-transition networks). No round is known to test it.
- ghr-claim-rejects, support More: Canvas #101. The posting names billing and claims submission how-to questions and familiarity with RCM, claims submission and eligibility; the card puts billing in its biggest risk, to study before the hiring manager talk (More important); its Missing list names claims rejected before the payer sees them.
- ghr-claim-rejects, Less for data-ai (EverHealth #106 posting names RCM workflows with claims and payments), analyst (PointClickCare #157 posting prefers billing data) and solutions (Oddball #130: the 999 and 277CA are Medicare's front end before the CWF). No round is known to test it for them.
- ghr-medicare-ab, solutions More: Oddball #130 (Applied). The posting's core is replacing legacy Medicare claims processing, with mapping and ingestion of CMS data files; the technical interview (More important) is likely to ask about claim status, daily loads, validation failures and mapping [inferred]; the Missing list names Medicare claims data and the CWF; Five questions #4.
- ghr-medicare-ab, analyst Less: PointClickCare #157. Skilled nursing stays are Part A claims, and its posting prefers post-acute billing data; the card's Missing list names PDPM billing.
- Questions take their section's roles, except ghr-08 and ghr-09 (CWF reply handling and parallel runs), which only Oddball's work needs, so they carry `solutions` alone.
- Terms take the roles of the sections they serve. `medicare-mac` also has support Less, because the rejection section's Medicare examples name MACs.
- Not tagged: Evio #49 and #186 (pharmacy and medical claims analytics; rejected claims never reach the claims data they analyze; pharmacy claims belong to `health-pharmacy-pi`); Machinify #128 (payment integrity, another writer's); Inovalon #75 and TherapyNotes #91 (devops cards name no C-CDA or billing work).

## For the coordinator

- `local: true` on `claim-rejection` ("rejected claim" also appears in insurance fraud texts), `clearinghouse` (a clearinghouse also means a securities or derivatives clearinghouse), `medicare-mac` ("MAC" alone is also a network address), `medicare-shared-systems` ("VMS", "MCS" and "shared system" are common elsewhere) and `medicare-secondary-payer` ("MSP" is also a managed service provider). Please list the health subjects (`hc-exchange`, `hc-payment`, `health`, `ind-health`) in the topics of `clearinghouse`, so the HIPAA texts that say "health care clearinghouses" link to it.
- `vendor-management-system` also matches "VMS", but it is local to the hiring topic, so the two cards do not compete.
- The texts never write "MPI", because the `mpi` card means Message Passing Interface.
- Inside texts, sections are named by title, for example "Claims a clearinghouse rejects before the payer sees them" in the Medicare section.

## Left out, and why

- E-prescriptions (EPCS), lab order interfaces, eligibility files, moving a clinic's records from one EHR to another, COBOL and mainframe files, drug codes and PBMs, and payment integrity: assigned to other writers or sessions. The Fraud Prevention System is named once, as one of the CWF's checks.
- Medicare Advantage enrollment edits and hospice election overlaps in the CWF: no primary text on them was read in time. The A/B crossover edit is described in the manual's own words instead.
- The 999's one-letter result codes: not read in a primary source, so the text says accepted, accepted with errors noted, or rejected, as Chapter 24 does.
- Payer ID values and payer lists: they differ by clearinghouse and change often.
- TEFCA counts and volumes: already in `ind-health`, which the sections link to.
- Remittance codes for each kind of CWF reject: no CMS text ties them together; the sections say only that the provider learns the outcome from the MAC.
- The Direct Project wiki redirected to a bot check page, which was not followed; ONC's test method and the eCFR carry the Direct facts instead.
- The Oddball card's block on work authorization and background checks: never mentioned, under the public repository rule.

## Errors and loose wording found in existing site texts (not fixed)

1. `industry#hc-data` (subject `ind-health`), the C-CDA row: "Consolidated Clinical Document Architecture: one structured XML document that summarizes a patient's care". C-CDA is HL7's library of templates for 11 document types (C-CDA 5.0.0, 2026-06-13); the summary described is the Continuity of Care Document, one of them. The row cites only the Canvas posting, not a standards source.
2. `industry#hc-money` (subject `ind-health`), the "Claim denial rate" row: "Its mirror is the clean claim rate: claims accepted the first time, with no errors". The two are not mirrors: a claim rejected at the front end and fixed counts against the clean claim rate but is never a denial, so the two rates need not add to 100%. "A related measure" would be accurate.
3. `industry#hc-data`, the answer to the follow-up "A clinic says its claims keep getting denied. Where do you start?": it lists the provider's NPI among the denial checks read from the 835. Not wrong, but an invalid billing NPI usually ends as a front-end rejection (A7:562:85) with no 835 at all, so the answer could send rejections to the new section on claims a clearinghouse rejects.

## Checks run

- `JSON.parse` on the draft: passes.
- Em dash and en dash characters in both files: none. Non-ASCII characters in the draft: none.
- Every question has 4 options, one right answer, and 4 entries in `w` (empty for the right one): checked by script.
- Words that point by position ("above", "below", "on this page", "the next topic", "part" with a number): none in the draft.
- Web searches used by this writer: 7 (budget about 15); the rest were direct fetches of known primary pages.

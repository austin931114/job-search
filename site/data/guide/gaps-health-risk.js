// Study guide sections on healthcare claims and plans, identity fraud and fraud scores, audits and security frameworks, and privacy. Written 2026-12-23 by the session "gaps-health-risk" from the employer cards' "Missing from the site" lists
// (career-data/interview-prep/index-*.md). Evidence and sources: research/51-gaps-health-risk-2026-12-23.md and
// research_notes/Missing health fraud and compliance topics/. Every section is in blocks, as the study modes note of 2026-12-23
// describes: short answer, key points, who asks this, follow-up questions, traps, then the deep dive (what it is, why the job needs it,
// how it works, a worked example, common mistakes), with 3 check questions and the sources. A section that is Less important for
// every role is tier less on every block, so "Only More important" hides all of it; in the others only the deep dive is less.
window.GUIDE = (window.GUIDE || []).concat([
 {
  "id": "ghr-ccda",
  "title": "C-CDA documents: what they hold and how exchange fails",
  "roles": [
   "support",
   "data-ai",
   "analyst"
  ],
  "topics": [
   "health-claims"
  ],
  "imp": {
   "support": "more",
   "data-ai": "more",
   "analyst": "less"
  },
  "order": 80.01,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-ccda",
  "sub": "Read a C-CDA, say where a document exchange broke, and know what to check first when a summary or its medications go missing.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "What is a C-CDA, and when a clinic says a patient summary never arrived, what do you check first?",
    "p": "A C-CDA is an XML clinical document built from HL7 templates: a header about the patient, then sections such as medications and problems, each with readable text and coded entries. An exchange fails in four places: transport, patient match, validation, or data that sits only in the text. When a summary never arrived, I ask how it was sent and look for an import record, which shows which of the four failed.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "A **C-CDA** (Consolidated Clinical Document Architecture) is HL7's library of templates for clinical documents in XML; US certification and the TEFCA networks still expect Release 2.1 (as of December 2026).",
     "A **Continuity of Care Document (CCD)** must carry sections such as allergies, medications, problems and results, and a section with nothing to report is marked **nullFlavor NI** (no information), which does not mean 'none'.",
     "Each section has **narrative text** for people and **coded entries** for software; only the coded entries import, so medicines need RxNorm codes, problems SNOMED CT codes and lab tests LOINC codes.",
     "Documents travel by **Direct**, a secure push to a Direct address, or by **query** through networks such as CommonWell, Carequality and TEFCA, which first find the patient by name, birth date and other details and only then fetch documents.",
     "When an exchange fails, find the stage first: transport, **patient match**, **validation**, or import of entries that are only text or carry codes the receiver cannot use."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for Canvas Medical, Technical Support Specialist (#101, role support): the posting asks for familiarity with FHIR, HL7 or CCDA, the card names it in its biggest risk, its troubleshooting exercise (More important) is likely to include a ticket about a record that never arrived [inferred from the posting], and its Missing list names C-CDA documents. More important for EverHealth, Data Engineer (#106, role data-ai): the card's 15-minute version (More important) names C-CDA as a file type practices send for import, and its technical round on pipeline design (More important) centers on loading a new practice's export. Less important for ELLKAY, ePMO AI Business Analyst (#63, role analyst), whose business is moving data between EHRs, labs and networks such as CommonWell, and for PointClickCare, Database Analyst, Data Operations (#157, role analyst), which sells care-transition networks for hospitals and payers; no round is known to test it for either.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**How is a C-CDA different from FHIR?** A C-CDA is one whole document about a patient; FHIR is an API of small resources that you read and write one at a time.",
     "**How would you check whether a C-CDA is valid?** Run the sender's test file or a de-identified copy through ONC's C-CDA Validator on its SITE test site, never a real patient's file, and read the template and vocabulary errors.",
     "**Why would a network query find no documents for a patient who was seen there?** Patient discovery matched no one: the responder matches on demographics first, and a new last name or a wrong birth date stops the search.",
     "**Is Direct going away?** Not as of December 2026: HTI-5 drops the two Direct certification criteria on December 28 but keeps Direct's standards; transitions of care certification keeps Direct sending until January 1, 2030.",
     "**What goes into the escalation?** The document ID, sender, time, the section and entries in question, the validator output and the import record's status, with no more patient data than the ticket rules allow."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying a C-CDA is an HL7 v2 message. HL7 v2 sends pipe-delimited event messages between systems; a C-CDA is an XML document built on CDA Release 2.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Blaming the receiving EHR when medicines are missing. Open the document's readable view first: often the sender put them only in the text or used codes the standard does not allow.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Reading a section marked nullFlavor NI as 'no medications' or 'no problems'. NI means the sender had no information, and a clinician must not read it as 'none'.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Uploading a real patient's document to the public validator to test it. That sends protected health information to an outside site; use the sender's test file or a de-identified copy.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "C-CDA stands for Consolidated Clinical Document Architecture. It is an HL7 standard built on CDA Release 2, the XML format for clinical documents. It is a library of templates: rules that say what a document type, a section or an entry must hold. HL7's current edition, 5.0.0 (June 13, 2026), lists 11 document types, among them the Continuity of Care Document (CCD), Referral Note, Discharge Summary, Progress Note and Transfer Summary. Each template has an ID, written as an OID (a dotted number that names something worldwide, such as 2.16.840.1.113883.10.20.22.1.2 for the CCD) plus a version date, and its rules use the words SHALL, SHOULD and MAY.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Which version you must meet depends on who asks. ONC's certification rules for EHRs name C-CDA Release 2.1 with HL7's Companion Guide Release 4.1, and the technical framework of TEFCA (the Trusted Exchange Framework and Common Agreement, the federal framework that links national networks) names C-CDA 2.1 as the expected format for documents returned to a query (as of December 2026). HL7 says the 2.1 guide has had only corrections since 2015, with no new design.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "A document has a header and a body. The header names the patient, with the name, birth date, sex and address that a receiver matches on; the author; the organization that keeps the original, called the custodian; the date; and the document type, coded in LOINC (34133-9, 'Summary of episode note', for a CCD). The body is a list of sections. Each section has its own LOINC code (10160-0 for medications, 11450-4 for problems), a narrative block that people read, and entries that software reads. Every section must have the narrative. In sections whose entries are required, such as Medications and Problems, the section must hold at least one entry unless it carries a nullFlavor, and NI means 'no information'.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Entries carry codes from standard code systems. US rules name SNOMED CT, a list of clinical terms, for problems; LOINC, a list of lab tests and document types, for lab tests; RxNorm, the National Library of Medicine's list of clinical drugs, for medicines; CVX for vaccines; and UCUM for units (45 CFR 170.207). In a medication entry the main code must be an RxNorm clinical drug, and a National Drug Code (NDC, the package code) may ride along as a translation.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Documents move three ways. Direct pushes a document to a known Direct address, like secure email: messages are encrypted and signed, and a receiver must reject one whose certificate is invalid, expired or issued under a trust anchor (a certificate authority) it does not trust, without sending a delivery notice. Query networks pull: CommonWell, a member-driven alliance that is also a designated TEFCA network (QHIN), and Carequality, a framework that connects networks under one set of rules, both find the patient first and then list and fetch documents. Under TEFCA a query is patient discovery, then document query and retrieve, using IHE profiles (shared technical recipes called XCPD and XCA), and the responding side does the patient matching. The third way is a file or an API: a clinic uploads a C-CDA, or a developer calls an export API. Healthcare: who pays whom, health data and the 2027 deadlines explains TEFCA and the QHINs.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "ONC's certification criterion for transitions of care, 45 CFR 170.315(b)(1), makes a certified EHR create a CCD and a Referral Note, send and receive them, show them in readable form, and check received ones: it must detect invalid documents, including codes from a code system the standard does not name, and let a user see the errors. Criterion (b)(2) makes the EHR confirm that a document belongs to the right patient and then reconcile the medication, allergy and problem lists. HTI-5, ONC's final rule of October 28, 2026, takes effect December 28, 2026. It removes the two Direct criteria and the C-CDA performance criterion on that date, rewrites (b)(2) so that it no longer names specific standards, and from January 1, 2030 drops the Direct sending and receiving, document creation and two display requirements of (b)(1), while keeping the check of received documents (as of December 2026). This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "Canvas Medical's posting (#101) asks for familiarity with FHIR, HL7 or CCDA, and its help center shows what a support specialist will see. A clinic imports a C-CDA under Settings > CCDAs, and each import shows Accepted or Ingesting Error, with the error details one click away. Canvas matches on first, middle and last name, date of birth and other details; an unmatched file shows 'Patient not matched' and imports nothing until it is matched. After a match, a user must Confirm Import, which commits and locks the note, or Discard it (help center, read 2026-12-23). Canvas exports a CCD or a Referral Note from Settings > CDA, or through `GET /api/data-export/ccda/{patient_id}` with `document=continuity` or `document=referral` and optional `start_date` and `end_date` filters on the sections; a token whose scope is narrower than `system/*.*` gets a 403 (API page updated 2026-12-17).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Failures are common, not rare. In Canvas's 2023 real world testing report, imports succeeded for 3 of 4 documents in the first quarter, 0 of 2 and 0 of 9 in the next two, and 2 of 5 in the fourth: 5 of 20, or 25%, for the year. Canvas put the errors down to files that did not conform and patients it could not match. One CCD it created failed to load in athenaNet, another EHR, and its Direct sending ran through DataMotion, a Direct service (report updated 2024-02-02). A troubleshooting exercise built on such a ticket is likely in its interview [inferred from the posting].",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "EverHealth's card (#106) names the same problem from the data side: DrChrono, its EHR, takes XML or C-CDA files for demographics, medications, allergies and problems, skips patients who match on first name, last name and date of birth by default, and cannot undo an import. A load design for those files must count entries per section and report rejects. ELLKAY (#63) and PointClickCare (#157) sell the networks and integrations these documents travel through.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Ask how the document was sent: Direct (to which Direct address), a network query, or a file upload or API call. Get the sender, the time and the patient, following the ticket rules for patient data.",
     "Look for an import record in the receiving system, such as Canvas's list under Settings > CCDAs. No record means the document never arrived, so check transport. A record means it arrived, so read its status.",
     "Transport by Direct: confirm the exact Direct address, and ask the sender whether a delivery notice or a failure notice came back. Silence after sending can mean the receiver rejected the message for a certificate or trust problem.",
     "Transport by query: check the demographics sent in the patient discovery request. If the name, birth date or address differ from the other system's record, no patient matches and no documents are listed. The TEFCA framework does not let the responder ask for more details, so the request must carry good ones.",
     "Status 'Patient not matched': compare the header's name, birth date, sex and address with the chart, then match through the product's process. Never attach a document to a chart on a guess.",
     "Status 'Ingesting Error' or a validation failure: read the error, then run the sender's test file or a de-identified copy through ONC's C-CDA Validator, and send the validator's output to the sender's EHR vendor.",
     "Medications missing: open the readable view. If the medicines are there, count the Medication Activity entries in the Medications section and check that each code uses RxNorm (codeSystem 2.16.840.1.113883.6.88) rather than a local list. Then check whether the import was confirmed or discarded and, for a document your system sent, whether the export's date filters left items out.",
     "Write the escalation: what was expected, what happened, the document ID, the section, the validator output and the import status."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, six medicines in the text, four in the list",
    "p": "A clinic imports a CCD from a hospital for a new patient. The clinician says two medicines are missing. The narrative table in the Medications section lists six medicines, so you open the XML and look at the entries.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Line in the narrative",
      "Entry in the XML",
      "Code",
      "Imports?"
     ],
     "rows": [
      [
       "1. lisinopril 10 mg tablet",
       "Medication Activity",
       "RxNorm",
       "Yes"
      ],
      [
       "2. metformin 500 mg tablet",
       "Medication Activity",
       "RxNorm",
       "Yes"
      ],
      [
       "3. atorvastatin 20 mg tablet",
       "Medication Activity",
       "RxNorm",
       "Yes"
      ],
      [
       "4. albuterol inhaler",
       "Medication Activity",
       "RxNorm, with an NDC translation",
       "Yes"
      ],
      [
       "5. vitamin D3 1,000 units",
       "Medication Activity",
       "Hospital's local code only",
       "No: flagged as a vocabulary error"
      ],
      [
       "6. aspirin 81 mg",
       "None: text only",
       "None",
       "No: nothing to import"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Count: 6 medicines in the text, and 6 minus 2 = 4 carry RxNorm codes, so 4 of 6 (66.7%) import.",
     "Line 5: the validator flags a code outside the required RxNorm value set. ONC's test method expects a receiver to flag such codes, not translate them. Products differ: Canvas saves a code from a system it does not recognize as an unstructured coding.",
     "Line 6: no entry exists, so no software can import it, and no validator can tell that a coded entry was meant to be there.",
     "The receiving EHR worked as designed: both gaps come from the sender's document."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** Tell the clinic the two medicines are in the readable text but not in coded form, so the clinician should add them by hand while reconciling the list. Send the hospital's EHR vendor the validator output for line 5 and a note that line 6 appears only in the narrative.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Calling a missing section an import bug before opening the document.",
     "Matching a document to a patient because the name looks close. A wrong-patient import puts one person's medicines in another person's chart.",
     "Uploading real patient documents to public test tools.",
     "Treating nullFlavor NI as 'none', or dropping NI sections in a data load, so 'no information' turns into 'no problems'.",
     "Forgetting that an import may wait for a clinician to confirm it, so 'missing' may mean 'not yet reviewed'."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "How did Canvas's C-CDA imports do in its 2023 real world testing, and why?",
    "a": "Only 5 of 20 succeeded, or 25%, and Canvas blamed files that did not conform and patients it could not match."
   },
   {
    "q": "Which C-CDA release do US certification and TEFCA expect, and what is HL7's newest edition?",
    "a": "Release 2.1, as of December 2026, while HL7's newest edition is 5.0.0, published June 13, 2026."
   },
   {
    "q": "A Direct message went out but never arrived, and no delivery notice came back. What might the receiver have done, and why?",
    "a": "Rejected it: a receiver must reject a message whose certificate is invalid, expired or issued under a trust anchor it does not trust, and sends no delivery notice."
   }
  ],
  "sources": [
   {
    "title": "HL7: C-CDA 5.0.0 (STU5) home page (2026-06-13)",
    "url": "https://hl7.org/cda/us/ccda/",
    "why": "current published edition, its 11 document types, and that the 2.1 guide has had only errata since 2015"
   },
   {
    "title": "HL7: Continuity of Care Document (CCD) template (read as JSON) (2026-06-13)",
    "url": "https://hl7.org/cda/us/ccda/StructureDefinition-ContinuityofCareDocumentCCD.html",
    "why": "CCD template OID, document code LOINC 34133-9, required allergies, medications, problems and results sections"
   },
   {
    "title": "HL7: Medications Section (entries required) (2026-06-13)",
    "url": "https://hl7.org/cda/us/ccda/StructureDefinition-MedicationsSection.html",
    "why": "LOINC 10160-0, narrative text required, at least one Medication Activity unless nullFlavor is set, NI when there is no information"
   },
   {
    "title": "HL7: Problem Section (entries required) (2026-06-13)",
    "url": "https://hl7.org/cda/us/ccda/StructureDefinition-ProblemSection.html",
    "why": "LOINC 11450-4 and the same nullFlavor NI rule"
   },
   {
    "title": "HL7: Medication Information (2026-06-13)",
    "url": "https://hl7.org/cda/us/ccda/StructureDefinition-MedicationInformation.html",
    "why": "medication code bound to RxNorm clinical drugs, NDC as a translation"
   },
   {
    "title": "eCFR: 45 CFR 170.205, content exchange standards (as of 2026-12-23)",
    "url": "https://www.ecfr.gov/current/title-45/section-170.205",
    "why": "C-CDA Release 2.1 and Companion Guide Release 4.1 named for certification"
   },
   {
    "title": "eCFR: 45 CFR 170.207, vocabulary standards (as of 2026-12-23)",
    "url": "https://www.ecfr.gov/current/title-45/section-170.207",
    "why": "SNOMED CT, LOINC, RxNorm, CVX and UCUM"
   },
   {
    "title": "eCFR: 45 CFR 170.315(b)(1) and (b)(2) (as of 2026-12-23)",
    "url": "https://www.ecfr.gov/current/title-45/section-170.315",
    "why": "create, send, receive, validate and reconcile requirements"
   },
   {
    "title": "eCFR: 45 CFR 170.202, transport standards (as of 2026-12-23)",
    "url": "https://www.ecfr.gov/current/title-45/section-170.202",
    "why": "Direct Applicability Statement 1.2, XDR and XDM, delivery notification"
   },
   {
    "title": "ONC: test method for transitions of care, 170.315(b)(1) (as of 2026-12-23)",
    "url": "https://www.healthit.gov/test-method/transitions-care",
    "why": "receivers detect template and vocabulary errors and flag, not translate, codes from the wrong system"
   },
   {
    "title": "ONC: test method for the Direct Project, 170.315(h)(1) (2026-07-02)",
    "url": "https://healthit.gov/test-method/direct-project/",
    "why": "messages encrypted and signed; a receiver rejects invalid or expired certificates and unknown trust anchors, with no delivery notification"
   },
   {
    "title": "ONC SITE: C-CDA Validator, USCDI v3 (as of 2026-12-23)",
    "url": "https://site.healthit.gov/c-cda/uscdi-v3",
    "why": "the public validator, for test or de-identified files"
   },
   {
    "title": "ONC: HTI-5 final rule, removals and revisions of certification criteria (2026-10-26)",
    "url": "https://healthit.gov/resources/hti-5-final-rule-removals-or-revisions-of-certification-criteria/",
    "why": "Direct and C-CDA performance criteria removed December 28, 2026; (b)(1) revised from January 1, 2030; (b)(2) made functional"
   },
   {
    "title": "Federal Register: HTI-5 final rule, 91 FR 67916 (2026-10-28)",
    "url": "https://www.federalregister.gov/documents/full_text/text/2026/10/28/2026-21943.txt",
    "why": "effective date December 28, 2026, and ONC's reasons for keeping the Direct standards and the (b)(1) check of received documents"
   },
   {
    "title": "The Sequoia Project: TEFCA QHIN Technical Framework, version 2.1 (effective 2025-12-04)",
    "url": "https://rce.sequoiaproject.org/wp-content/uploads/2025/12/QTF-2.1-Draft-12.04.25-clean1.pdf",
    "why": "patient discovery (IHE XCPD) then document query and retrieve (IHE XCA); responder matches and may not ask for more details; C-CDA 2.1 expected"
   },
   {
    "title": "CommonWell Health Alliance: home page (as of 2026-11-20)",
    "url": "https://www.commonwellalliance.org/",
    "why": "member-driven alliance and designated QHIN"
   },
   {
    "title": "Carequality: home page (as of 2026-12-23)",
    "url": "https://carequality.org/",
    "why": "a framework that connects networks under one set of rules"
   },
   {
    "title": "Canvas Medical help center: Continuity of Care (CCD) and Referral Note documents (read 2026-12-23)",
    "url": "https://help.canvasmedical.com/articles/3692514885-ccda",
    "why": "import statuses, Patient not matched, Confirm Import or Discard, export types"
   },
   {
    "title": "Canvas Medical docs: Retrieving C-CDA via API (2026-12-17)",
    "url": "https://docs.canvasmedical.com/api/ccda/",
    "why": "export endpoint, document types, date filters, the system/*.* scope and the 403"
   },
   {
    "title": "Canvas Medical docs: 2023 Real World Testing results (2024-02-02)",
    "url": "https://docs.canvasmedical.com/product-updates/rwt-2023-results/",
    "why": "import success by quarter, causes of failure, the athenaNet load failure, Direct through DataMotion"
   }
  ]
 },
 {
  "id": "ghr-claim-rejects",
  "title": "Claims a clearinghouse rejects before the payer sees them",
  "roles": [
   "support",
   "data-ai",
   "analyst",
   "solutions"
  ],
  "topics": [
   "health-claims"
  ],
  "imp": {
   "support": "more",
   "data-ai": "less",
   "analyst": "less",
   "solutions": "less"
  },
  "order": 80.02,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-claim-rejects",
  "sub": "Read the 999 and the 277CA, tell a rejection from a denial, and check the right field first when a clinic's claim bounces.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "A clinic's claim came back rejected, not denied. What does that mean, and what do you check first?",
    "p": "A rejected claim failed the checks before adjudication, so there is nothing to appeal: you correct it and send it again. The 999 answers for the whole file, and the 277CA accepts or rejects each claim with a code naming the bad field. A denial is a payment decision on an accepted claim, shown on the 835. I read the code, check that field against its source, and watch the filing deadline, which keeps running.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "A **clearinghouse** receives 837 claim files from providers, runs its own and payer-specific edits, routes each claim by its **payer ID**, and passes back the payer's answers.",
     "The **999 acknowledgment** answers for a whole file: accepted, accepted with errors noted, or rejected for syntax; when a 999 rejects the file, no 277CA follows.",
     "The **277CA** answers claim by claim: an accepted claim gets the payer's claim number, and a rejected one gets a code such as A7:164:IL, which reads 'invalid information, member number, subscriber'.",
     "A **claim rejection** never entered adjudication, so it is fixed and sent again as a new original claim; a **denial** is a payment decision on the 835 and goes through correction or appeal.",
     "The **timely filing limit** keeps running while a claim sits rejected: Medicare allows 1 calendar year from the date of service, and Medicaid 12 months."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for Canvas Medical, Technical Support Specialist (#101, role support): the posting asks the specialist to answer how-to questions on billing and claims submission and asks for familiarity with RCM, claims submission and eligibility; the card puts billing in its biggest risk, to study before the hiring manager talk (More important), and its Missing list names claims rejected before the payer sees them. Less important for EverHealth, Data Engineer (#106, role data-ai), whose posting names RCM workflows covering claims and payments; PointClickCare, Database Analyst, Data Operations (#157, role analyst), whose posting prefers billing data experience; and Oddball, Integration Engineer (#130, role solutions), where the 999 and 277CA are the Medicare front end that comes before the CWF. No round is known to test it for those three.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**Why might a claim show as rejected with no 999 from the payer?** The clearinghouse's own edits stopped it, so it never left; in Canvas such a claim lands in the Rejected queue with the reason in the Activity Log.",
     "**What does A7:562:85 mean?** A7 is rejected for invalid information, 562 is the entity's NPI, and 85 is the billing provider: the billing NPI is not valid.",
     "**The 999 was never downloaded. How do you find out what happened?** Send a claim status request (the 276); Medicare front ends may purge an unread 999 after 5 business days.",
     "**Does bad provider data always cause a rejection?** No. Medicare denies Part B lab, imaging and equipment claims whose ordering or referring provider is not allowed to order, and those denials show on the 835.",
     "**What happens to a Medicare claim filed after the limit?** It is denied, with a reason such as X12 code 29, 'The time limit for filing has expired', and that denial cannot be appealed."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Calling a rejected claim denied. A denial is a payment decision with appeal rights; a rejected claim never reached adjudication, and Medicare gives a claim returned as unprocessable no appeal rights.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Resending a rejected Medicare claim as a replacement, frequency code 7. It was never accepted, so nothing can be replaced: send a new original claim, code 1, which First Coast's Part B front end requires (as of November 2023).",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Thinking the clock stops while the claim is fixed. Medicare counts a rejected claim as received only when the corrected claim arrives.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Reading '999 accepted' as 'claim accepted'. The 999 only says the file's syntax passed; each claim can still reject on the 277CA.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "A claim's path: the EHR builds an X12 837 claim (the 837P for professional claims from doctors and clinics, the 837I for institutional claims from hospitals and other facilities) and usually sends it to a clearinghouse. A clearinghouse moves and translates claim files for providers, often runs general and payer-specific edits, and manages acknowledgments, remittances, claim status and eligibility questions (Medicare Claims Processing Manual, Chapter 24). It reads the payer ID to route each claim. The payer's front end then checks the file and each claim before anything reaches its claims processing system.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Two replies come from the payer's front end, and each answers a different question. The 999 acknowledgment checks the whole file's syntax against the X12 implementation guide and says accepted, accepted with errors noted, or rejected; a TA1 can reject the outer envelope, called the interchange, even earlier. If the 999 rejects the file, no 277CA follows. If the file passes, Medicare's front-end module, the CCEM (Combined Common Edits/Enhancements Module), checks code sets, Medicare rules and duplicates, gives each accepted claim its claim control number, and builds the 277CA (Chapter 24, Rev. 13954, 2026-09-29). Only claims that pass the 277CA go on to adjudication, the payer's decision on what to pay, whose result comes back on the 835, the remittance advice that explains the payment.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Reading a 277CA. Each claim's STC segment (a segment is one line of an X12 file) holds a category code and a status code, and the NM1 segment right before it names the entity in error. Category A1 means received, A2 accepted into adjudication, A3 returned as unprocessable, A6 rejected for missing information, A7 rejected for invalid information, and A8 rejected for a relational field in error, such as two fields that disagree. Status codes name the field: 164 is the contract or member number, 562 the NPI (National Provider Identifier), 158 the date of birth, 504 the last name, 254 the principal diagnosis code and 116 a claim sent to the wrong payer. Entity codes name whose field it is: IL the subscriber, 85 the billing provider, DN the referring provider and 77 the service location. So A7:164:IL reads 'invalid member number for the subscriber'.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Rejection or denial. A rejected claim never entered adjudication: Medicare calls it returned as unprocessable (Part B) or returned to the provider (Part A) and gives it no appeal rights; it is corrected and sent again. A front-end return gets no remittance advice, but a Part B claim caught later in processing comes back on one. A denial is a payment decision on an accepted claim, explained on the 835 with reason codes, and it can be appealed. Some data problems cause denials, not rejections: Medicare denies Part B lab, imaging and equipment claims whose ordering or referring provider is not allowed to order. Medicare also uses the word 'rejected' for some accepted claims that do show on the remittance advice, and those may be corrected and resubmitted too (Chapter 1, Rev. 13725, 2026-04-10).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The clock. A Medicare claim must arrive no later than 1 calendar year after the date of service: the From date, or the Through date for an institutional claim that spans dates (42 CFR 424.44 and Chapter 1, section 70.1). A deadline on a weekend or holiday moves to the next workday, and there are narrow exceptions, such as a Medicare administrative error or entitlement granted after the fact. Incomplete or invalid claims, such as one with an incorrect Medicare number, do not count as filed, and a rejected claim counts as received only when the corrected claim arrives. A late claim is denied, the denial cannot be appealed, and when the delay is the provider's fault the provider may charge the patient only the deductible and coinsurance. Medicaid's limit is 12 months from the date of service (42 CFR 447.45), and commercial payers set their own in their contracts. This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "Canvas Medical's posting (#101) asks the specialist to answer how-to questions on billing and claims submission, and asks for familiarity with RCM (revenue cycle management, the work of getting a visit paid), claims submission and eligibility. Its help center shows the path: Canvas runs more than 20 checks on each claim, such as active coverage, the billing provider's NPI and tax ID, the patient's date of birth and address, the coverage ID, line item units and NDC codes; claims then move from the Submission queue to the clearinghouse, Claim.MD; a claim the clearinghouse rejects at once goes to the Rejected queue with the reason in the Activity Log; and claims returned with errors by the clearinghouse or insurers need correction and resubmission (help center, read 2026-12-23).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "So a support specialist must tell a clinic which of four places stopped its claim (the EHR's own checks, the clearinghouse, the payer's front end, or the payer's decision) and which field to fix. The card puts billing in its biggest risk and says to study it before the hiring manager talk.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "EverHealth (#106) and PointClickCare (#157) name claims, RCM and billing data in their postings: rejected claims are rows that never reach the payer's data, which is why counts in and out at each stage matter. At Oddball (#130), the 999 and 277CA are the Medicare front end that a claim passes before the shared systems and the CWF, which Medicare Part A and B claims and the CWF checks explains.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Find where the claim stopped: the EHR's own checks, the clearinghouse's edits, the payer's 999 (the whole file), the payer's 277CA (one claim), or a decision on the 835. Each leaves its own record, and a claim rejected at the clearinghouse never reaches the payer at all.",
     "Read the code: category, status and entity. A7:562:85 says the billing provider's NPI is invalid; A8:496:85 at First Coast says the submitter is not set up to bill for that NPI.",
     "Compare the field with its source of truth: the patient's insurance card or the eligibility response for the member ID, name and birth date; the provider's enrollment record for the NPI and tax ID; and the clearinghouse's payer list for the payer ID.",
     "Count how many claims share the code. One claim points to a typo in that patient's record; every claim for one payer or one provider since one date points to setup, such as a payer ID mapping or a provider's enrollment with the submitter.",
     "Fix it at the source, not only on the claim, so the next claim does not fail the same way. Resend it as a new original claim and watch for the new 999 and 277CA.",
     "Check the timely filing date of every rejected claim, and work the ones nearest the limit first.",
     "Reply to the clinic or escalate with the claim IDs, the codes, what you changed and when the new 277CA came back, sharing patient details only as the ticket rules allow."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, one batch, three kinds of answers",
    "p": "A clinic sent 120 Medicare Part B claims through its clearinghouse on Monday, November 30, 2026. On Wednesday, December 23 it asks why some were never paid. The table shows what came back.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Stage",
      "Claims in",
      "What came back"
     ],
     "rows": [
      [
       "Clearinghouse edits",
       "120",
       "4 stopped, never sent"
      ],
      [
       "MAC 999 for the file",
       "116",
       "File accepted"
      ],
      [
       "MAC 277CA",
       "116",
       "113 accepted; 3 rejected: A7:164:IL (2), A7:562:85 (1)"
      ],
      [
       "835, later",
       "113",
       "105 paid, 8 denied"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Rejections: 4 at the clearinghouse plus 3 on the 277CA = 7 of 120, or 5.8%. None reached adjudication, so each must be fixed and sent again as a new original claim.",
     "Accepted into adjudication: 113 of 120, or 94.2%. Denials: 8 of those 113, or 7.1%. Dividing by all 120 (6.7%) would mix two different problems.",
     "The two A7:164:IL claims: compare each Medicare Beneficiary Identifier (MBI) with the patient's Medicare card. An MBI has 11 characters and never uses the letters S, L, O, I, B or Z, so a letter O typed for a zero fails at once.",
     "The A7:562:85 claim: one claim only, so check that location's billing NPI in the practice setup before blaming the payer.",
     "Timely filing: one A7:164:IL claim is for a visit on December 29, 2025. Its deadline is December 29, 2026, a Tuesday, so 6 days are left, and the clock did not stop when the claim was rejected on November 30."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** Fix and resend the 7 rejected claims today, starting with the December 29, 2025 visit, and confirm that the new 277CA accepts it. Work the 8 denials separately from their 835 reason codes, as the denied-claims case in Healthcare: who pays whom, health data and the 2027 deadlines explains.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Reporting rejections and denials as one number. They have different causes, owners and fixes.",
     "Fixing the one claim when the code points to setup, so the next batch fails the same way.",
     "Stopping at the 999. 'Accepted' there means only that the file's syntax passed.",
     "Leaving claims in the Rejected queue while the timely filing limit passes.",
     "Pasting a patient's claim details into a chat or ticket beyond what the rules allow; Healthcare data and privacy rules covers patient data in tickets."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "What does Medicare's front-end module, the CCEM, do with claims in a file that passed the 999?",
    "a": "It checks code sets, Medicare rules and duplicates, gives each accepted claim a claim control number, and builds the 277CA."
   },
   {
    "q": "Where can a claim be stopped on its way from the clinic to a payment decision?",
    "a": "The EHR's own checks, the clearinghouse's edits, the payer's 999 for the whole file, the payer's 277CA for one claim, or a decision on the 835."
   },
   {
    "q": "Several claims came back with the same rejection code. How do you tell a typo from a setup problem?",
    "a": "Count the claims that share it: one claim suggests a typo; every claim for one payer or provider since one date suggests setup, such as a payer ID mapping."
   }
  ],
  "sources": [
   {
    "title": "CMS: Medicare Claims Processing Manual, Chapter 24, EDI support requirements (Rev. 13954) (2026-09-29)",
    "url": "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c24.pdf",
    "why": "what a clearinghouse does, transaction versions, CCEM front-end edits, the 999 and 277CA, 999 'Accepted, but Errors Noted', unread 999s purged after 5 business days"
   },
   {
    "title": "First Coast Service Options: CMS 837P companion guide, version 7.6 (2026-02)",
    "url": "https://medicare.fcso.com/sites/default/files/documents/FCSO-837P-CompanionGuide.pdf",
    "why": "the flow from translator (TA1 or 999) to CCEM (277CA) to adjudication (835); the MBI format; payer qualifier PI; receiver contractor code"
   },
   {
    "title": "Novitas Solutions: Understanding the 277CA (2026-06-12)",
    "url": "https://www.novitas-solutions.com/webcenter/content/conn/UCM_Repository/uuid/dDocName:00004758",
    "why": "the 277CA follows an accepted 999, takes up to 25 minutes, is kept 60 calendar days, gives accepted claims their number, and shows errors as codes such as A7:254"
   },
   {
    "title": "First Coast Service Options: EDI newsletter, November 2023 (2023-11)",
    "url": "https://medicare.fcso.com/sites/default/files/documents/edinews-nov2023_0.pdf",
    "why": "top front-end rejections and fixes, including A7:164:IL, A8:496:85 and the original-claims-only rule for Part B"
   },
   {
    "title": "X12: Claim status category codes (as of 2026-12-23)",
    "url": "https://x12.org/codes/claim-status-category-codes",
    "why": "A1, A2, A3, A6, A7 and A8"
   },
   {
    "title": "X12: Claim status codes (as of 2026-12-23)",
    "url": "https://x12.org/codes/claim-status-codes",
    "why": "codes 116, 158, 164, 254, 504 and 562"
   },
   {
    "title": "X12: Claim adjustment reason codes (as of 2026-12-23)",
    "url": "https://x12.org/codes/claim-adjustment-reason-codes",
    "why": "code 29, the time limit for filing has expired"
   },
   {
    "title": "CMS: Medicare Claims Processing Manual, Chapter 1 (Rev. 13725) (2026-04-10)",
    "url": "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c01.pdf",
    "why": "1 calendar year limit, From and Through dates, incomplete claims not filed, rejected claims not received until corrected, unprocessable claims without appeal rights, untimely denials not appealable, ordering and referring denials"
   },
   {
    "title": "eCFR: 42 CFR 424.44, time limits for filing claims (as of 2026-12-23)",
    "url": "https://www.ecfr.gov/current/title-42/section-424.44",
    "why": "1 calendar year, the next-workday rule and the exceptions"
   },
   {
    "title": "eCFR: 42 CFR 447.45, timely claims payment (as of 2026-12-23)",
    "url": "https://www.ecfr.gov/current/title-42/section-447.45",
    "why": "Medicaid claims due within 12 months of the date of service"
   },
   {
    "title": "Canvas Medical help center: Claim management (read 2026-12-23)",
    "url": "https://help.canvasmedical.com/articles/9992348572-claim-management",
    "why": "Claim.MD as clearinghouse, the checks before submission, the Rejected queue and Activity Log, resubmission codes"
   },
   {
    "title": "Canvas Medical help center: Revenue queues (read 2026-12-23)",
    "url": "https://help.canvasmedical.com/articles/3240845520-queues",
    "why": "the Rejected queue holds claims returned with errors by the clearinghouse or insurers"
   }
  ]
 },
 {
  "id": "ghr-medicare-ab",
  "title": "Medicare Part A and B claims and the CWF checks",
  "roles": [
   "solutions",
   "analyst"
  ],
  "topics": [
   "health-claims"
  ],
  "imp": {
   "solutions": "more",
   "analyst": "less"
  },
  "order": 80.03,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-medicare-ab",
  "sub": "Say who sends which Medicare claim to whom, what the Common Working File checks before payment, and how its answers show up in the data you map.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "How is a Medicare claim checked before it is paid, and what would you watch for in a system that handles the replies?",
    "p": "Institutions bill on the 837I to an A/B MAC running FISS; doctors bill Part B on the 837P through MCS; equipment suppliers bill a DME MAC running VMS. The Common Working File (CWF), CMS's national prepayment check, tests every claim against entitlement, benefits used, other insurers and claim history. It replies with a disposition code and trailers. I would map them exactly, keep the arrival order, and expect later changes to paid claims.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "**Medicare Administrative Contractors (MACs)** process original Medicare claims: 12 A/B MACs, 4 of which also handle home health and hospice, and 4 DME MACs; together they processed more than 1.1 billion claims in fiscal year 2024.",
     "Each claim type runs on a **shared system**: FISS for hospitals and other institutions, MCS for doctors and VMS for DME, and the same idea can carry a different name in each, such as the adjustment code.",
     "The **CWF** keeps each person's master record on one of nine host databases and checks every claim for entitlement, deductible and benefit days, **Medicare Secondary Payer** records and conflicts with other claims before it can be paid.",
     "Its reply carries a **disposition code** (01 accepted, 02 adjusted then accepted, ER, UR or CR rejected, 50 to 56 not in file) and **trailers** that hold error codes or corrected figures.",
     "The CWF works in the order claims arrive, and an **unsolicited response** can cancel or adjust a paid claim days or months later."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for Oddball, Integration Engineer (#130, role solutions): the posting's core is data integrations and REST APIs that help replace legacy Medicare claims processing, with data mapping and ingestion of CMS data files; the card's technical interview on integrations, REST and data files (More important) is likely to ask about a claim status endpoint, a daily file load, records that fail validation and field mapping [inferred from the posting]; its Missing list names Medicare claims data and the CWF, and its Five questions ask how to prove a new integration gives the same results as the legacy claims checks. Less important for PointClickCare, Database Analyst, Data Operations (#157, role analyst): its posting prefers billing data experience in long-term and post-acute care, where skilled nursing stays are Medicare Part A claims; no round is known to test it.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**What is a benefit period?** It starts with an inpatient hospital or SNF stay and ends after 60 consecutive days out of both; the Part A deductible, $1,736 in 2026, applies once per period.",
     "**What should a MAC do with disposition 02?** Copy the corrected deductible or payment figures from trailers 07 and 11 and pay; it must not resubmit the claim.",
     "**When does Medicare pay second?** For example, for a person 65 or older covered by a group health plan through current work at an employer with 20 or more employees: that plan pays first.",
     "**What does disposition 50 with error code 5052 mean?** Not in file: the name or Medicare number on the claim is wrong or not found at that host, so the MAC checks the number first.",
     "**How would you prove a new system matches the legacy CWF checks?** Replay the same claims in the same arrival order through both and compare dispositions, error codes and trailer amounts claim by claim."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Calling the MAC and the CWF the same thing. The MAC and its shared system price and pay the claim; the CWF is CMS's national check that must approve each claim first.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Treating a CWF reject as a denial sent to the provider. The reject goes back to the MAC, which must correct the CWF claim record and resubmit it; the provider learns the outcome later from the MAC.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Replaying claims in date-of-service order in a parallel test. The CWF processes claims in the order received, regardless of dates of service, so another order can give each claim a different reply.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Reading 'crossover' as one thing. An A/B crossover edit rejects conflicting services; a claims crossover forwards a paid claim to another insurer.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "Medicare has parts. Part A, hospital insurance, covers inpatient hospital stays, skilled nursing facility (SNF) stays, home health and hospice. Part B, medical insurance, covers doctors, outpatient care and durable medical equipment (DME). In original Medicare, also called fee-for-service, CMS pays claims through private contractors called Medicare Administrative Contractors (MACs). There are 12 A/B MACs and 4 DME MACs, and 4 of the A/B MACs also process home health and hospice claims. In fiscal year 2024 they processed more than 1.1 billion claims, about 193 million Part A and 927 million Part B, and paid about $459.7 billion, for about 33.9 million people (CMS, page updated 2026-07-08).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Who sends what. Hospitals, SNFs and other institutions send the X12 837I (institutional, version 005010X223A2) to their A/B MAC, which processes it in the Fiscal Intermediary Shared System (FISS). That includes hospital outpatient services, which Part B covers. Doctors, clinics and labs send the 837P (professional, 005010X222A1) to the A/B MAC, which processes it in the Multi-Carrier System (MCS). Suppliers of DME, prosthetics, orthotics and supplies send claims through CEDI, the common front end of the DME MACs, and the DME MACs process them in the ViPS Medicare System (VMS). Before a claim reaches the shared system it passes the front-end checks explained in Claims a clearinghouse rejects before the payer sees them.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The Common Working File (CWF) is, in CMS's words, the Part A and Part B 'beneficiary benefits coordination and pre-payment claims validation system'. It runs on nine host databases. Each beneficiary's master record sits at one host, chosen by where the person lives, and each MAC is a satellite that sends the host a daily file. The CWF approves each claim before it is paid. It checks that the person is entitled to Part A or Part B on those dates, that the deductible and coinsurance are right, that the services are allowed and benefits are left, and that nothing was already paid on another claim. It runs consistency edits (is the claim right in itself), then utilization edits (does it fit the master record), then A/B crossover edits (does it conflict with Part A or Part B history). When a claim passes, the CWF updates the master record, such as benefits used and deductible met, and adds the claim to history.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The reply. Each record comes back with a disposition code, which says what the CWF did with the claim and what the MAC must do next, and often with trailers, numbered blocks of detail attached to the reply. 01 means accepted as is, often with informational trailers about entitlement, utilization or other insurers that the MAC must use to update its own files. 02 means the CWF found the deductible or payment-limit fields wrong, fixed them and posted the claim; the MAC copies the fixes from trailers 07 and 11 and must not resubmit. 03 means a cancel or void was accepted. A reject carries ER (consistency, with up to four error codes on trailer 08), UR (utilization, one code on trailer 08), CR (A/B crossover, one code on trailer 13) or AA (an auto-adjust error), never two of them at once, and the MAC must correct the CWF claim record and resubmit it. Codes 50 to 56 are the not-in-file group, for a person the host did not find as the claim gave them: 50 with error code 5052 says the name or Medicare number is wrong or not in file, and 56 says the MBI (Medicare Beneficiary Identifier) and the old Medicare claim number do not match.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Later answers. When a new claim changes what the CWF knows, such as the person's entitlement or benefits used, the CWF sends an unsolicited response about a claim it already approved, days or even months after that claim's first reply. In a UR the CWF itself cancels or adjusts the old claim; in an IUR (informational unsolicited response) it changes nothing but tells the MAC to act. Both arrive on trailers 08 and 24. Claims are processed in the order received, regardless of dates of service. If a claim is blocked by another MAC's earlier claim, the reject trailer names that MAC and the two must fix it together, and a MAC may pay a claim without CWF approval only after CMS approves.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Medicare Secondary Payer. Medicare pays second when another plan must pay first: a group health plan through current work, for people 65 or older at employers with 20 or more employees; a large group plan (an employer with 100 or more employees) for disabled people under 65; a group plan for up to 30 months of Medicare based on end-stage renal disease (ESRD); and workers' compensation, liability and no-fault insurance. The claim must name every known payer that has to pay before Medicare. The CWF holds these records, which MACs add with HUSP maintenance records, and runs secondary payer edits on claims. Medicare may make a conditional payment, which must be repaid when the primary plan pays.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Benefit periods and limits. A benefit period starts with an inpatient hospital or SNF stay and ends after 60 days in a row with no inpatient stay in a hospital or SNF (42 CFR 409.60). Each benefit period has up to 90 hospital days, with coinsurance on days 61 to 90; after that the person can draw on 60 lifetime reserve days, which never renew. SNF care has up to 100 days per benefit period after a hospital stay, with coinsurance on days 21 to 100 (42 CFR 409.61). In 2026 the Part A deductible is $1,736 per benefit period, days 61 to 90 cost $434 a day, lifetime reserve days $868 a day, and SNF days 21 to 100 $217 a day; CMS has set the 2027 amounts at $1,776, $444, $888 and $222 (fact sheets of November 14, 2025 and November 17, 2026). Medicare counts the day of admission but not the day of discharge. This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "Oddball's Integration Engineer posting (#130) is about this system. It asks for data integrations and REST APIs that help replace Medicare's legacy claims processing, including data mapping and ingestion of CMS data files, and for troubleshooting data and interoperability issues during testing. Its card says the work is most likely on the CWF, where Oddball holds the development and maintenance task orders, the latest from 2026-12-01 to 2027-03-31 (oddball-integration-engineer.md).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The technical interview on integrations, REST and data files is More important on the card, and its likely questions map onto this section [inferred from the posting]. An endpoint that returns a claim's status needs the disposition codes. A daily file that can be rerun safely needs voids, replacements and unsolicited responses handled as changes, not new rows. Records that fail validation are a consistency edit question. Testing a field mapping means codes that differ by shared system. The card's own question for them, how to prove a new integration gives the same results as the legacy claims checks, calls for a parallel run that keeps the arrival order.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "PointClickCare (#157) sells the EHR and billing tools for skilled nursing, whose Medicare stays are Part A claims that use the SNF benefit days and coinsurance described here; its posting prefers billing data experience in post-acute care.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Find the record type and the shared system it came from: HUIP for inpatient and SNF claims and HUOP for outpatient claims (FISS), HUHH and HUHC for home health and hospice (FISS), HUBC for Part B (MCS) and HUDC for DME (VMS).",
     "Branch on the disposition code first: 01 pay as is; 02 copy the corrected figures and do not resubmit; ER, UR, CR or AA correct and resubmit; 50 to 56 find the right person or number.",
     "Read the trailers for that branch: 08 for error codes (up to four consistency codes or one utilization code), 13 for an A/B crossover code, 07 and 11 for corrected amounts, 24 with 08 for an unsolicited response, and 29 for a claim that will cross over to another insurer.",
     "Key claim history on the original document control number, the claim's control number. A void and a replacement both refer to it, and the codes differ by side: Part A sends Action Code 4 to void and 3 to replace, while Part B and DME send Entry Code 3 to void and 5 to replace.",
     "Normalize names that differ by shared system. The adjustment code is the Claim Frequency Code in FISS, the Method of Discovery Code in MCS and the Accounting Discovery Code in VMS, and a provider's own adjustment is 7, P and D in the three.",
     "Make updates safe to rerun, and keep old versions. An unsolicited response can change a claim paid months ago, and a replacement backs out the old claim while the CWF keeps a record of it.",
     "Test with a parallel run in the original arrival order. Compare disposition, error codes and trailer amounts claim by claim, and explain every difference before you call it a match."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, two hospital stays, one deductible",
    "p": "A person with Part A is admitted to hospital 1 on Monday, February 2, 2026 and discharged on Wednesday, March 4. On Friday, April 10 they are admitted to hospital 2, in another state served by a different MAC, and discharged on Wednesday, May 20. The 2026 amounts apply: a $1,736 deductible and $434 a day for days 61 to 90.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Stay",
      "Dates in 2026",
      "Days counted",
      "Days of the benefit period"
     ],
     "rows": [
      [
       "1",
       "Feb 2 to Mar 4",
       "30",
       "1 to 30"
      ],
      [
       "Gap",
       "Mar 4 to Apr 10",
       "37 days out",
       "Under 60, so no new period"
      ],
      [
       "2",
       "Apr 10 to May 20",
       "40",
       "31 to 70"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Count days: the admission day counts and the discharge day does not, so stay 1 is 30 days and stay 2 is 40.",
     "Only 37 days pass between the stays, fewer than 60, so stay 2 is in the same benefit period.",
     "The deductible is charged once, on stay 1: $1,736.",
     "Stay 2 covers benefit period days 31 to 70. Days 61 to 70 carry coinsurance: 10 days x $434 = $4,340.",
     "The person's Part A cost sharing for both stays is $1,736 + $4,340 = $6,076. A second deductible would wrongly make it $7,812.",
     "Suppose hospital 2's claim reaches the CWF with the deductible still marked as due. The master record shows it met on stay 1, so the CWF recalculates, posts the claim and returns disposition 02 with trailers 07 and 11. MAC 2 copies the corrected figures and does not resubmit."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** The person's share is $6,076, and the CWF's single national record is what stops a second MAC from charging a second deductible. Because the CWF processes claims in the order it receives them, not by dates of service, a test that replays these two claims in the other order can get a different reply for each claim, so a parallel run must keep the arrival order.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Mapping the disposition code as pass or fail. 02 needs the corrected amounts copied. 50 to 56 each need their own step: correct the number, resend the claim later, or return it to the provider.",
     "Dropping trailers the team does not understand yet. They carry the error codes, the corrected amounts and the later corrections.",
     "Treating the three shared systems' codes as one field without a mapping table.",
     "Loading unsolicited responses as new claims instead of changes to old ones.",
     "Billing Medicare first when another plan must pay first: Medicare can later recover a payment it made by mistake."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "In what order does the CWF run its edits, and what does each one ask?",
    "a": "Consistency (is the claim right in itself), then utilization (does it fit the master record), then A/B crossover (does it conflict with Part A or B history)."
   },
   {
    "q": "How do the CWF codes for voiding and replacing a claim differ between Part A and Part B?",
    "a": "Part A sends Action Code 4 to void and 3 to replace; Part B and DME send Entry Code 3 to void and 5 to replace."
   },
   {
    "q": "What is an unsolicited response from the CWF, and how does an informational one (IUR) differ?",
    "a": "A later reply about a claim the CWF already approved, which the CWF then cancels or adjusts; in an IUR it changes nothing but tells the MAC to act."
   }
  ],
  "sources": [
   {
    "title": "CMS: What's a MAC (2026-07-08)",
    "url": "https://www.cms.gov/medicare/coding-billing/medicare-administrative-contractors-macs/whats-mac",
    "why": "12 A/B MACs, 4 DME MACs, 4 also home health and hospice; fiscal year 2024 claims, dollars, providers and beneficiaries; what MACs do"
   },
   {
    "title": "CMS: Who are the MACs (2024-09-10)",
    "url": "https://www.cms.gov/medicare/coding-billing/medicare-administrative-contractors-macs/who-are-macs",
    "why": "the 12 A/B jurisdictions and 4 DME jurisdictions"
   },
   {
    "title": "CMS: Privacy impact assessment, Fiscal Intermediary Shared System (authorized 2025-02-19)",
    "url": "https://security.cms.gov/pia/fiscal-intermediary-shared-system",
    "why": "FISS processes institutional claims and works directly with the CWF"
   },
   {
    "title": "CMS: Privacy impact assessment, Multi-Carrier System (authorized 2025-02-19)",
    "url": "https://security.cms.gov/pia/medicare-part-b-shared-system-claims-processing-maintenance",
    "why": "MCS processes Part B claims and reads eligibility, secondary payer status, HMO enrollment and deductible status from the CWF"
   },
   {
    "title": "CMS: Privacy impact assessment, ViPS Medicare System (signed 2025-01-10)",
    "url": "https://security.cms.gov/pia/vips-medicare-shared-system",
    "why": "VMS processes DME MAC claims; the CWF is the prepayment validation system for Part A, Part B and DMEPOS"
   },
   {
    "title": "CMS: Medicare Claims Processing Manual, Chapter 27, contractor instructions for CWF (Rev. 13314) (2025-07-24)",
    "url": "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c27.pdf",
    "why": "nine hosts, the checks and their order, record types, dispositions, trailers, unsolicited responses, first in first out, voids and replacements, secondary payer maintenance records, MAC-to-MAC fixes, paying outside the CWF"
   },
   {
    "title": "CMS: Medicare Claims Processing Manual, Chapter 1 (Rev. 13725), section 130.7 (2026-04-10)",
    "url": "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c01.pdf",
    "why": "adjustment codes named differently in FISS, MCS and VMS"
   },
   {
    "title": "CMS: Medicare Claims Processing Manual, Chapter 24 (Rev. 13954) (2026-09-29)",
    "url": "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c24.pdf",
    "why": "837I and 837P versions; CEDI as the DME MACs' front end"
   },
   {
    "title": "CMS: Medicare Claims Processing Manual, Chapter 3, inpatient hospital billing (Rev. 14000) (2026-10-08)",
    "url": "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/clm104c03.pdf",
    "why": "count the day of admission, not the day of discharge"
   },
   {
    "title": "CMS: Medicare Secondary Payer Manual, Chapter 1 (Rev. 11755) (2022-12-21)",
    "url": "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/msp105c01.pdf",
    "why": "when Medicare pays second, the 20 and 100 employee rules, the 30-month ESRD period, conditional payments, the CWF master record and the secondary payer file"
   },
   {
    "title": "eCFR: 42 CFR 409.60, benefit periods (as of 2026-12-23)",
    "url": "https://www.ecfr.gov/current/title-42/section-409.60",
    "why": "a benefit period ends after 60 consecutive days out of a hospital and SNF"
   },
   {
    "title": "eCFR: 42 CFR 409.61, limits on benefits (as of 2026-12-23)",
    "url": "https://www.ecfr.gov/current/title-42/section-409.61",
    "why": "90 hospital days per benefit period, 60 lifetime reserve days, 100 SNF days, and the coinsurance days"
   },
   {
    "title": "CMS: 2026 Medicare Parts A and B premiums and deductibles (2025-11-14)",
    "url": "https://www.cms.gov/newsroom/fact-sheets/2026-medicare-parts-b-premiums-deductibles",
    "why": "2026 deductible $1,736, $434 a day for days 61 to 90, $868 lifetime reserve, $217 SNF"
   },
   {
    "title": "CMS: 2027 Medicare Parts A and B premiums and deductibles (2026-11-17)",
    "url": "https://www.cms.gov/newsroom/fact-sheets/2027-medicare-parts-b-premiums-deductibles",
    "why": "2027 amounts: $1,776, $444, $888 and $222"
   }
  ]
 },
 {
  "id": "ghr-drug-claims",
  "title": "Drug codes and pharmacy claims: NDC, HCPCS and reversals",
  "roles": [
   "data-ai",
   "solutions"
  ],
  "topics": [
   "health-claims"
  ],
  "imp": {
   "data-ai": "more",
   "solutions": "less"
  },
  "order": 80.04,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-drug-claims",
  "sub": "Read a drug claim from a pharmacy or a clinic, net paid claims against reversed ones, and price each claim on its date of service.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "How does a drug show up in claims data, and how would you total drug spend correctly?",
    "p": "A drug shows up in two places. A pharmacy claim carries its NDC and is paid in real time under the NCPDP standard; a B2 reversal cancels a paid claim. A clinic drug is one medical claim line with a HCPCS code, such as a J code, counted in billing units. To total spend, I net reversals against their originals and price each claim at the price in force on its date of service.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "The **NDC** (National Drug Code) names a drug's labeler, product and package in 10 digits; claims use an 11-digit 5-4-2 form made by adding one leading zero, and FDA moves to a 12-digit 6-4-2 form on March 7, 2033.",
     "**HCPCS Level II** codes, such as **J codes**, bill drugs given in a clinic in billing units: J1745 is infliximab at 10 mg a unit, so a 350 mg dose is 35 units.",
     "A drug a clinician injects or infuses usually goes on the **medical benefit** (Medicare Part B), and a drug picked up at a pharmacy goes on the **pharmacy benefit** (Part D, or a plan's drug coverage).",
     "A pharmacy claim is **adjudicated** (decided by the payer) in real time: B1 bills, B2 reverses a paid claim and B3 rebills, so net each B2 against its original before you total.",
     "Drug prices (WAC, AWP, NADAC, ASP) change on **effective dates**; keep each price row with a start and an end date, and join each claim to the row in force on its date of service."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for Evio, Software Engineer (AWS / Python) (#186): the posting requires healthcare claims data and names Rx claims, and the card's SQL and Python round expects a question on pharmacy claims that include reversals [inferred from the posting]. More important for Evio, Associate AI Software Engineer (#49): the posting describes tools that give drug reference and pricing information with sources and effective dates, and the card's technical round expects an endpoint that returns the price in effect on a date [inferred from the posting]. Less important for Machinify, Migration Discovery Analyst (#128): Machinify sells a Pharmacy product that finds pharmacy overpayments, but no round is known to test drug codes.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**How do you turn a 10-digit NDC into the 11-digit form?** Add one leading zero to the short segment: 4-4-2 gets it in the labeler code, 5-3-2 in the product code and 5-4-1 in the package code, so 12345-678-90 becomes 12345-0678-90.",
     "**How many units do you bill for 350 mg of infliximab under J1745?** 35 units, at 10 mg each. On Medicare claims, the 50 mg discarded from four 100 mg single-dose vials is a second line: 5 units with the JW modifier.",
     "**Which fields match a B2 reversal to its paid claim?** The pharmacy's ID, the prescription number, the fill number, the date of service and the NDC, with the cardholder ID; the reversal keeps the original date of service.",
     "**Where does NADAC come from, and how often does it change?** CMS surveys retail pharmacies' invoice prices each month and updates the NADAC file weekly; each row has an effective date but no end date.",
     "**Why does a clinic drug claim carry both a HCPCS code and an NDC?** The medical claim pays on the HCPCS code, in billing units; the NDC names the exact product and package, and CMS posts a crosswalk between the two each quarter."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Summing every paid pharmacy claim. A B2 reversal cancels a paid claim, so a total without reversals counts fills that never left the pharmacy; net each reversal against its original.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Pricing old claims with today's price. Each claim takes the price row in force on its date of service; repricing history with today's price makes reversals stop netting to zero.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Padding an NDC at the end or in the wrong segment. The zero goes at the front of the short segment: 1234-5678-90 becomes 01234-5678-90, not 12345-6789-00.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying the 12-digit NDC is in use now. FDA's final rule takes effect March 7, 2033; until then FDA keeps assigning 10-digit NDCs, and claims use the 11-digit form.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "A drug shows up in claims data in two places. **Pharmacy claims** come from retail, mail order and specialty pharmacies, and HIPAA names the NCPDP Telecommunication Standard for them (45 CFR 162.1102). **Medical claims** come from offices, clinics and hospitals on the X12 837 file, and a drug given there is one line of the claim. Healthcare data and privacy rules explains the 837 and 835 files; this section covers the drug part.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The **NDC** (National Drug Code) is FDA's product code: 10 digits in three segments. The labeler code names the company, and FDA assigns it. The company proposes the product and package codes, and FDA assigns the final NDC. The segments come as 4-4-2, 5-3-2 or 5-4-1. HIPAA pharmacy claims use an 11-digit 5-4-2 form, made by adding one leading zero to the short segment. FDA's final rule of March 5, 2026 gives every NDC one 12-digit 6-4-2 format from March 7, 2033, and labels may keep 10-digit codes until March 6, 2036. FDA calls the old and new forms the same NDC in different formats, and says changing the HIPAA claim format is outside its authority.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**HCPCS** (the Healthcare Common Procedure Coding System) has two levels. Level I is the American Medical Association's CPT codes for services. Level II, kept by CMS, is one letter and four digits for things Level I does not cover, such as drugs, supplies and ambulance rides. **J codes** are the Level II codes for most drugs a clinician gives, and each code fixes a **billing unit**: J1745 is infliximab (the reference product, not a biosimilar) at 10 mg a unit. A **biosimilar** is a near copy of a biologic drug, and biosimilars have their own codes, such as Q5103 for Inflectra.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**ASP and the crosswalk.** Medicare Part B pays most clinic drugs at 106% of the **average sales price (ASP)** per billing unit. ASP is the maker's average price to US buyers after discounts and rebates. Each quarter CMS posts the payment limits and a crosswalk from NDCs to HCPCS codes; the January 2027 files went up on December 22, 2026. The crosswalk is how you connect the NDC of a vial to the code a medical claim pays on.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Medical benefit or pharmacy benefit.** The same drug can be paid either way. Medicare's rule of thumb: Part B covers drugs you would not usually give yourself, such as most injected and infused drugs that a licensed provider gives, and Part D covers many drugs Part B does not, picked up at a pharmacy. Commercial plans split the same way: the medical plan pays the clinic's claim, and the drug benefit, often run by a pharmacy benefit manager (see What a pharmacy benefit manager (PBM) does), pays the pharmacy's claim. So one specialty drug can sit in two claims tables with two code systems.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Prices with effective dates.** One drug has several prices, and each changes over time. **WAC** (wholesale acquisition cost) is the maker's list price to wholesalers, before discounts. **AWP** (average wholesale price) is a published list benchmark that federal reviewers called inflated. **NADAC** (National Average Drug Acquisition Cost) is CMS's national average of what retail pharmacies paid on their invoices, from a monthly survey and updated weekly. ASP is the Part B basis. Each price row starts on an effective date and stays in force until the next row for the same drug and price type starts.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The HIPAA and Medicare rules in this section are general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "Evio works on the cost of specialty drugs for the Blue Cross plans that own it. Its Compass product runs algorithms across medical and pharmacy claims, and its Engage product reports on rebates, warranties and payments tied to outcomes. The Software Engineer posting (#186) requires healthcare claims data and names Rx claims, and its card expects a SQL question on pharmacy claims with reversals. The Associate AI Software Engineer posting (#49) is about tools that give drug reference and pricing information with sources and effective dates.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Both jobs need three habits: know which code a row carries, net reversals before you total, and price each claim with the row in force on its date of service. Machinify's Pharmacy product looks for pharmacy overpayments, so the same fields come up in payment integrity work too.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Find the benefit. A pharmacy claim carries an NDC, a quantity, a days' supply, a prescription number, a fill number (0 for the first fill, 1 to 99 for refills) and a date of service. A medical claim line carries a HCPCS code and units, often with the NDC too.",
     "Standardize the NDC: store the 11-digit form, without hyphens, as text. A number type drops the leading zero and breaks joins.",
     "Convert units. On a medical line, units are the dose divided by the code's billing unit: 350 mg divided by 10 mg is 35 units of J1745. On Medicare claims, drug thrown away from a single-dose vial goes on its own line with the JW modifier, and the JZ modifier says none was thrown away.",
     "Read the transaction code. B1 bills a claim, and the reply says paid (P), duplicate of a paid claim (D) or rejected, with reject codes. B2 reverses a paid claim. B3 rebills one. A paid reply carries the ingredient cost paid, the dispensing fee paid, the patient pay amount and the total amount paid.",
     "Net reversals. Match each B2 to its B1 on the pharmacy, prescription number, fill number, date of service and NDC. Keep both rows and mark the pair reversed, or store the reversal as a negative row; do not delete history.",
     "Bucket spend by date of service, not by the date the claim arrived. A reversal sent in February for a January fill belongs to January.",
     "Price each claim with the row in force on its date of service. Keep each price row with a start date and an end date, the day before the next row starts. NADAC gives only the start, and its weekly files repeat unchanged prices. Keep one row per NDC and effective date, set the end to the day before the `LEAD()` date, or a far future date for the current row. Then join on NDC, price type and `date_of_service BETWEEN start_date AND end_date`.",
     "Return the source with the number. An answer of $3.20 per tablet, NADAC, effective 2026-12-01 can be checked; a bare $3.20 cannot."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, four pharmacy claims, one reversal and a price change",
    "p": "A made-up drug and made-up prices. One prescription, 30 tablets per fill, a $10.50 dispensing fee and a $5.00 copay. The price table for the drug's NDC has two rows: $3.20 per tablet from 2026-12-01 to 2027-01-14, and $2.90 per tablet from 2027-01-15 with no end date yet.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Claim",
      "What happened",
      "Date of service",
      "Plan paid"
     ],
     "rows": [
      [
       "1",
       "B1 paid, fill 0, sent Jan 10",
       "2027-01-10",
       "$101.50"
      ],
      [
       "2",
       "B2 reverses claim 1, sent Feb 3: never picked up",
       "2027-01-10",
       "minus $101.50"
      ],
      [
       "3",
       "B1 paid, fill 0, sent Feb 5: the patient came back",
       "2027-02-05",
       "$92.50"
      ],
      [
       "4",
       "B1 paid, fill 1 (first refill), sent Mar 5",
       "2027-03-05",
       "$92.50"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Price claim 1 with the row in force on 2027-01-10, $3.20: 30 times $3.20 is $96.00, plus the $10.50 fee is $106.50, minus the $5.00 copay leaves $101.50 for the plan.",
     "Price claims 3 and 4 with the $2.90 row: 30 times $2.90 is $87.00, plus $10.50 is $97.50, minus $5.00 is $92.50 each.",
     "Match claim 2 to claim 1 (same pharmacy, prescription, fill 0 and date of service) and net them: $101.50 minus $101.50 is $0.00 for January.",
     "Total by date of service: January $0.00, February $92.50, March $92.50, so $185.00 for two fills.",
     "Check the wrong ways. Summing only the B1 claims gives $286.50, which is $101.50 too high. Bucketing by the date sent gives January $101.50 and February minus $9.00: the total is right, but both months are wrong. Repricing claim 1 at today's $2.90 gives $92.50, so the $101.50 reversal leaves a false minus $9.00."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** The plan paid $185.00 for two fills that left the pharmacy, and January shows $0.00 because its only fill was never picked up. The total is right only when reversals are netted, and each month is right only when you bucket by date of service and price with the row in force that day.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Storing the NDC as a number, which drops the leading zero and breaks joins to price files.",
     "Joining a medical line's units to a price per NDC without converting: a price per mg and a J code billed per 10 mg differ tenfold.",
     "Deleting reversed claims instead of keeping the pair. Audits, late reversals and rebills need both rows.",
     "Treating AWP as what anyone paid. It is a list benchmark; NADAC and invoice prices are closer to real cost.",
     "Counting a duplicate reply (D) as a second paid claim."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "Why can one specialty drug show up in two different claims tables?",
    "a": "It can be paid on the medical benefit, as a HCPCS line on a clinic's claim, or on the pharmacy benefit, as an NCPDP claim carrying an NDC."
   },
   {
    "q": "Why store an NDC as text rather than as a number?",
    "a": "A number type drops the leading zero of the 11-digit form, which breaks joins to price files."
   },
   {
    "q": "How do WAC, AWP and NADAC differ?",
    "a": "WAC is the maker's list price to wholesalers; AWP is a published list benchmark that federal reviewers called inflated; NADAC averages what retail pharmacies paid on their invoices."
   }
  ],
  "sources": [
   {
    "title": "FDA, Federal Register: Revising the National Drug Code Format and Drug Label Barcode Requirements (final rule) (2026-03-05)",
    "url": "https://www.govinfo.gov/content/pkg/FR-2026-03-05/html/2026-04368.htm",
    "why": "the 10-digit, three-segment NDC in 4-4-2, 5-3-2 or 5-4-1; who assigns each segment; the 11-digit 5-4-2 HIPAA form; the 12-digit 6-4-2 format from March 7, 2033 with a 3-year transition"
   },
   {
    "title": "FDA: National Drug Code Format (2026-07-08 (content current))",
    "url": "https://www.fda.gov/drugs/electronic-drug-registration-and-listing-system-edrls/national-drug-code-format",
    "why": "FDA keeps assigning 10-digit NDCs until March 7, 2033; labels with a 10-digit NDC after March 7, 2036 may face regulatory action"
   },
   {
    "title": "FDA: National Drug Code Directory (2026-03-04 (content current))",
    "url": "https://www.fda.gov/drugs/drug-approvals-and-databases/national-drug-code-directory",
    "why": "the NDC directory is updated daily"
   },
   {
    "title": "45 CFR 162.1002, medical data code sets (Cornell LII) (as of 2026-12-23)",
    "url": "https://www.law.cornell.edu/cfr/text/45/162.1002",
    "why": "HIPAA names the NDC for drugs in retail pharmacy transactions, and HCPCS for other items except drugs and biologics"
   },
   {
    "title": "45 CFR 162.1102, standards for health care claims (Cornell LII) (as of 2026-12-23)",
    "url": "https://www.law.cornell.edu/cfr/text/45/162.1102",
    "why": "NCPDP D.0 for retail pharmacy claims until August 14, 2027; D.0 or F6 until April 14, 2028; F6 only after that"
   },
   {
    "title": "CMS: Healthcare Common Procedure Coding System (HCPCS) (2026-10-02 (page modified))",
    "url": "https://www.cms.gov/medicare/coding-billing/healthcare-common-procedure-system",
    "why": "Level I is the AMA's codes; CMS keeps Level II, one letter and four digits; drug code applications are taken each quarter"
   },
   {
    "title": "CMS: JW and JZ modifier policy, HCPCS code list (as of 2026-12-23)",
    "url": "https://www.cms.gov/files/document/jw-modifier-jz-modifier-policy-hcpcs-codes.pdf",
    "why": "J1745 is infliximab, excludes biosimilar, 10 mg; Q5103 is Inflectra"
   },
   {
    "title": "CMS: Discarded drugs and biologicals (2026-12-03 (page modified))",
    "url": "https://www.cms.gov/medicare/payment/part-b-drugs/discarded-drugs",
    "why": "the JW line for discarded drug, the JZ attestation, Medicare paying both amounts up to the labeled amount, and maker refunds of more than $173 million"
   },
   {
    "title": "CMS: ASP pricing files (2026-12-22 (page modified))",
    "url": "https://www.cms.gov/medicare/payment/part-b-drugs/asp-pricing-files",
    "why": "quarterly Part B payment limit files and NDC to HCPCS crosswalks; the January 2027 files were posted December 22, 2026"
   },
   {
    "title": "42 U.S.C. 1395w-3a, Medicare payment for drugs at average sales price (Cornell LII) (as of 2026-12-23)",
    "url": "https://www.law.cornell.edu/uscode/text/42/1395w-3a",
    "why": "Part B pays 106% of ASP; ASP counts discounts and rebates; the definitions of WAC and of a billing unit"
   },
   {
    "title": "Medicare.gov: Prescription drugs (outpatient) (as of 2026-12-23)",
    "url": "https://www.medicare.gov/coverage/prescription-drugs-outpatient",
    "why": "Part B usually covers drugs you would not give yourself, such as most injected and infused drugs a provider gives; Part D covers many drugs Part B does not"
   },
   {
    "title": "Virginia Medicaid: NCPDP D.0 payer specifications (2023-12-27)",
    "url": "https://dmas.virginia.gov/media/sc3n5cdq/virginia-medicaid-ncpdp-version-d0-claim-bil.pdf",
    "why": "B1 billing, B2 reversal and B3 rebill; P (paid) and D (duplicate of paid); the fields a reversal carries; the pricing fields of a paid reply"
   },
   {
    "title": "Medicaid.gov: Retail price survey (NADAC) (2026-10-01 (page updated))",
    "url": "https://www.medicaid.gov/medicaid/prescription-drugs/retail-price-survey",
    "why": "NADAC averages invoice prices from a monthly survey of retail pharmacies, and the file is updated weekly"
   },
   {
    "title": "data.medicaid.gov: NADAC data dictionary (as of 2026-12-23)",
    "url": "https://data.medicaid.gov/api/1/metastore/schemas/data-dictionary/items/de58d5ec-4515-494e-ae3f-620200f72989",
    "why": "the NADAC fields: ndc, nadac_per_unit, pricing_unit, effective_date and as_of_date"
   },
   {
    "title": "CMS: NADAC methodology (2024-12 (effective December 2024))",
    "url": "https://www.medicaid.gov/medicaid-chip-program-information/by-topics/prescription-drugs/ful-nadac-downloads/nadacmethodology.pdf",
    "why": "how a NADAC effective date carries forward or changes, and the history of AWP as an inflated benchmark"
   },
   {
    "title": "data.medicaid.gov: NADAC 2026 price file (as of 2026-12-23)",
    "url": "https://data.medicaid.gov/api/1/datastore/query/fbb83258-11c7-47f5-8b18-5f8e79f7e704/0",
    "why": "weekly rows repeat the same price and effective date for one NDC"
   }
  ]
 },
 {
  "id": "ghr-pbm",
  "title": "What a pharmacy benefit manager (PBM) does",
  "roles": [
   "data-ai",
   "analyst",
   "solutions"
  ],
  "topics": [
   "health-claims"
  ],
  "imp": {
   "data-ai": "less",
   "analyst": "less",
   "solutions": "less"
  },
  "order": 80.05,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-pbm",
  "sub": "Explain how a PBM pays pharmacies, builds formularies and earns money, and what changed for PBMs in 2025 and 2026.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "What does a PBM do, how does it make money, and what is changing for PBMs?",
    "p": "A PBM runs a health plan's drug benefit: it pays pharmacies, builds the network and formulary, and negotiates rebates with drug makers. It earns fees, the spread between what it bills the plan and pays the pharmacy, a share of rebates, and its own pharmacies' margins. A 2026 federal law makes PBMs disclose that pay to employer plans now and, from 2028, pass rebates through and take only flat fees in Medicare Part D.",
    "tier": "less"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "A PBM pays a pharmacy an **ingredient cost plus a dispensing fee**, minus the member's copay, and for generics the ingredient cost often comes from its own **maximum allowable cost list**.",
     "A **formulary** is the list of covered drugs, grouped into **tiers** with different cost sharing.",
     "**Spread pricing** means the PBM bills the plan more than it pays the pharmacy and keeps the difference; **pass-through** means the plan pays what the pharmacy got, plus a stated fee.",
     "**Manufacturer rebates** are paid by drug makers after the sale, mostly for formulary placement; the contract says how much reaches the plan, and the member's cost sharing is often based on the list price.",
     "As of December 2026: the Consolidated Appropriations Act, 2026 (signed February 3, 2026) set PBM disclosure and pass-through rules, the Labor Department's PBM fee rule applies from plan years starting on or after July 1, 2027, and the FTC reached proposed settlements with Express Scripts and Caremark in its insulin case."
    ],
    "tier": "less"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "Less important for Evio, Associate AI Software Engineer (#49) and Software Engineer (AWS / Python) (#186): Evio works on specialty drug costs, with contracts with drug makers and rebate reporting, but neither posting names PBMs and no round is known to test them. Less important for RVO Health, Data Analyst (#50): the Optum Perks discount card draws on the price deals of Optum Rx, a PBM. Less important for Solera Health, Client Success Manager (#170): the card lists what a PBM does among the insurance basics still missing; no round is known to test it.",
    "tier": "less"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**Who are the biggest PBMs?** Caremark, Express Scripts and Optum Rx, the three in the FTC's insulin case; the FTC found they handled nearly 80% of about 6.6 billion US prescriptions in 2023.",
     "**What is a maximum allowable cost list (\"mac list\")?** A PBM's own list of the most it pays for each drug, mainly generics; the Supreme Court described such lists in Rutledge v. Pharmaceutical Care Management Association (December 10, 2020).",
     "**What does the 2026 federal law change for employer plans?** Disclosure of PBMs' direct and indirect pay, in force since February 3, 2026, and pass-through of rebates and fees from plan years starting on or after August 3, 2028.",
     "**What changes in Medicare Part D?** From contract year 2028, PBMs in Part D get only bona fide service fees: flat dollar amounts at fair market value, not tied to drug prices, rebates or formulary placement.",
     "**How does a drug discount card relate to a PBM?** The card's prices come from a PBM's pharmacy deals: Optum Perks draws on Optum Rx; see Health plans, networks and the numbers behind them."
    ],
    "tier": "less"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying rebates lower the price at the counter. Most rebates reach the PBM after the sale, and the member's coinsurance is often figured on the list price; the FTC's Express Scripts settlement requires an offering based on net cost.",
    "tier": "less"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Calling the spread a pharmacy markup. The pharmacy gets the lower amount; the PBM keeps the difference between what it bills the plan and what it pays the pharmacy.",
    "tier": "less"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying full rebate pass-through is already the law for employer plans. The pass-through in the 2026 law applies to plan years beginning on or after August 3, 2028.",
    "tier": "less"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying the FTC's insulin orders are final. As of December 2026, the Express Scripts and Caremark orders were proposed consent orders, and the Optum part was withdrawn from adjudication to consider a settlement.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "A **pharmacy benefit manager (PBM)** runs the drug benefit for a health plan or an employer. When a member fills a prescription, the pharmacy checks with the PBM for coverage and the copay. The PBM pays the pharmacy, less the copay, and the plan pays the PBM. The Supreme Court described this flow in Rutledge v. Pharmaceutical Care Management Association (December 10, 2020). For the size of the business, see the PBM paragraph in Healthcare: who pays whom, health data and the 2027 deadlines.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**The pharmacy network and how a pharmacy is paid.** The PBM contracts with pharmacies, and members pay less at pharmacies in its network. On each claim it pays an **ingredient cost** plus a **dispensing fee**, and the NCPDP reply shows them as Ingredient Cost Paid (field 506-F6) and Dispensing Fee Paid (field 507-F7). For generics, the ingredient cost often comes from the PBM's own **maximum allowable cost list**, which need not match what the pharmacy paid its wholesaler. Medicaid's rule uses the same two parts in public: for brand drugs, a state's payments may not be more than the lower of the actual acquisition cost plus a professional dispensing fee, or the pharmacy's usual and customary charge (42 CFR 447.512), and states may use NADAC as that acquisition cost.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Formularies and tiers.** A **formulary** is the list of covered drugs. Plans group it into **tiers**, such as generics, preferred brands, other brands and specialty drugs, and a higher tier costs the member more. Rules steer use: prior authorization (approval before the plan pays), step therapy (try a cheaper drug first) and quantity limits. In Medicare Part D, a pharmacy and therapeutics committee builds the formulary; most of its members must be practicing doctors or pharmacists, with at least one independent doctor and one independent pharmacist, and the formulary must cover at least two drugs in each category and class (42 CFR 423.120).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**How a PBM earns.** It earns admin fees per claim or per member. It keeps the **spread** when it bills the plan more than it pays the pharmacy. It keeps a share of **manufacturer rebates**, which drug makers pay, usually to the PBM and after the sale, for a good place on the formulary. And it earns the margins of its own mail order and specialty pharmacies. The FTC found the three largest PBMs handled nearly 80% of about 6.6 billion prescriptions in 2023, and that some rebates were tied to limiting cheaper generics and biosimilars (interim report, July 9, 2024). Its second report found their pharmacies earned more than $7.3 billion from 2017 to 2022 by dispensing specialty generics for more than their estimated acquisition cost, and about $1.4 billion from spread pricing (January 14, 2025).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Federal law, as of December 2026.** The Consolidated Appropriations Act, 2026 (Public Law 119-75, signed February 3, 2026) changed ERISA, the federal law for employer benefit plans. PBMs must disclose their direct and indirect pay to plan fiduciaries, in force since February 3, 2026. For plan years beginning on or after August 3, 2028, new and renewed contracts must pass 100% of rebates, fees and similar payments through to the plan, and PBMs must send new reports on drug spending. The Labor Department's final rule on PBM fee disclosure (Federal Register, November 2, 2026) takes effect January 4, 2027 and applies to plan years beginning on or after July 1, 2027, for self-insured plans with 100 or more participants or offered by employers with 100 or more employees. For Medicare Part D, the law limits PBM pay to bona fide service fees (flat dollar amounts at fair market value, not tied to drug prices, rebates or formulary placement) from contract year 2028. CMS proposed its rule for this on October 20, 2026, comments closed December 15, 2026, and it was not final as of December 2026.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**The FTC, as of December 2026.** Its insulin case, filed September 20, 2024, said the three largest PBMs' rebate deals pushed up insulin list prices. Express Scripts agreed to a proposed consent order on February 4, 2026; the FTC expects it to cut patients' out-of-pocket costs by up to $7 billion over 10 years. Caremark agreed on July 14, 2026, with up to $8.5 billion in savings over 10 years plus up to $4.5 billion from point-of-sale rebates. For their standard offerings, both must stop favoring a high list price version of a drug over an identical low list price version, and must delink drug makers' payments from list prices. The part against Optum was withdrawn from adjudication on June 12, 2026 to consider a proposed settlement. The FTC's PBM page listed no final order as of December 2026.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**States and courts, as of December 2026.** Arkansas Act 624 of 2025 would have barred PBMs from holding pharmacy permits in the state from January 1, 2026. A federal court blocked it with a preliminary injunction on July 28, 2025, finding the PBMs likely to win on the Commerce Clause and on preemption by TRICARE, the military health program's law. The state's appeal was still pending in July 2026, and I found no ruling since. Employees have also sued their employers under ERISA over drug costs. An employee's suit against Johnson & Johnson (filed February 5, 2024) ended in a judgment on January 12, 2026 after two rulings on motions to dismiss, and was appealed on January 16, 2026. A similar suit against Wells Fargo was dismissed for lack of standing and was on appeal in the Eighth Circuit, with briefing still going on in October 2026.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "Evio sells health plans another way to pay for specialty drugs: contracts directly with drug makers, value-based deals, and reporting on rebates, warranties and payments tied to outcomes. Those deals sit next to the PBM's own rebates, so a data question at Evio can turn on which rebate belongs to which claim.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "RVO Health's Optum Perks prices come from Optum Rx, a PBM, so a drop in savings per fill may start with a PBM price change. Solera Health sells programs to health plans and employers, and its card lists what a PBM does among the basics still missing.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "The member hands over a prescription and the plan's card. The pharmacy sends an NCPDP claim (B1) to the PBM that the card names; two numbers on the card, the BIN and the PCN, route it there.",
     "The PBM checks eligibility and the formulary rules (tier, prior authorization, step therapy, quantity limits), then prices the claim: an ingredient cost (a maximum allowable cost for a generic, or a contract price for a brand) plus the dispensing fee.",
     "It replies in seconds with what the member pays and what it pays the pharmacy. The pharmacy collects the copay.",
     "Later, the PBM bills the plan for its claims at the contract price. Under spread pricing that price can be higher than what the pharmacy got; under pass-through it equals it, and the PBM charges a stated admin fee.",
     "After the sale, the PBM collects rebates from drug makers on those claims and passes the plan's share back as the plan's contract says.",
     "The plan, or an auditor it hires, checks the claims against the contract's price guarantees. The DOL rule gives covered plans the right to audit the PBM's disclosures."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, one generic fill under spread pricing and pass-through",
    "p": "Made-up contract numbers for one generic fill. The PBM pays the pharmacy a $6.00 ingredient cost (its maximum allowable cost) plus a $1.50 dispensing fee, $7.50 in all. The member pays a $5.00 copay. Under the spread contract, the PBM bills the plan $14.00 for the claim. Under the pass-through contract, it bills the $7.50 the pharmacy got plus a $2.00 admin fee.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Line",
      "Spread pricing",
      "Pass-through"
     ],
     "rows": [
      [
       "Pharmacy gets (ingredient cost plus fee)",
       "$7.50",
       "$7.50"
      ],
      [
       "PBM bills the plan",
       "$14.00",
       "$9.50 ($7.50 plus the $2.00 fee)"
      ],
      [
       "Member copay",
       "$5.00",
       "$5.00"
      ],
      [
       "Plan pays the PBM",
       "$9.00",
       "$4.50"
      ],
      [
       "PBM pays the pharmacy, after the copay",
       "$2.50",
       "$2.50"
      ],
      [
       "PBM keeps",
       "$6.50 spread",
       "$2.00 fee"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Spread: the plan pays $14.00 minus the $5.00 copay, which is $9.00. The PBM pays the pharmacy $7.50 minus the $5.00 copay, which is $2.50. The PBM keeps $9.00 minus $2.50, which is $6.50, the same as $14.00 minus $7.50.",
     "Pass-through: the plan pays $9.50 minus $5.00, which is $4.50. The PBM again pays the pharmacy $2.50 and keeps its $2.00 fee.",
     "Now a brand drug with a made-up list price (WAC) of $500 and a 30% rebate. The drug maker pays the PBM $150 after the sale. If the plan's contract passes through 90%, the plan gets $135 and the PBM keeps $15.",
     "The member's 20% coinsurance on the $500 list price is $100. Based on the $350 net price, it would be $70. That gap is what the FTC's Express Scripts settlement targets with an offering based on net cost."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** On the generic, the plan pays $9.00 under spread pricing and $4.50 under pass-through for the same fill. On the brand, the rebate lowers the plan's cost but not the member's, unless cost sharing uses the net price. To compare PBM offers, compare what the plan pays per claim after fees, spread and rebates, not the discount off a list price.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Comparing PBM bids by the discount off AWP. AWP is a list benchmark; what matters is the plan's net cost per claim after fees, spread and rebates.",
     "Counting rebates in the month of the claim without saying so. Rebates come in later, so a report must say whether it uses estimated or received rebates.",
     "Treating the formulary as fixed. Tiers and exclusions change, and a drug's cost sharing changes with them.",
     "Forgetting that a PBM can own the pharmacy. A PBM's mail order or specialty pharmacy may fill the same claim the PBM pays, which is why the FTC looked at what those pharmacies earned."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "What is a formulary tier, and what does it change for the member?",
    "a": "Plans group covered drugs into tiers, such as generics, preferred brands, other brands and specialty drugs; a higher tier costs the member more."
   },
   {
    "q": "How should a plan compare two PBM offers?",
    "a": "By the plan's net cost per claim after fees, spread and rebates, not by the discount off a list price such as AWP."
   },
   {
    "q": "What would Arkansas Act 624 have done, and what happened to it?",
    "a": "It would have barred PBMs from holding pharmacy permits in Arkansas from January 1, 2026; a federal court blocked it with a preliminary injunction on July 28, 2025."
   }
  ],
  "sources": [
   {
    "title": "Rutledge v. Pharmaceutical Care Management Association (Cornell LII) (2020-12-10)",
    "url": "https://www.law.cornell.edu/supremecourt/text/18-540",
    "why": "how a pharmacy, a PBM and a plan pay each other, and what maximum allowable cost lists are"
   },
   {
    "title": "42 CFR 447.512, Medicaid drug payment limits (govinfo, 2025 edition) (2025-10-01)",
    "url": "https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol4/xml/CFR-2025-title42-vol4-sec447-512.xml",
    "why": "Medicaid pays the lower of actual acquisition cost plus a professional dispensing fee, or the usual and customary charge"
   },
   {
    "title": "Medicaid.gov: Retail price survey (NADAC) (2026-10-01 (page updated))",
    "url": "https://www.medicaid.gov/medicaid/prescription-drugs/retail-price-survey",
    "why": "states may use NADAC to meet the actual acquisition cost rule"
   },
   {
    "title": "42 CFR 423.120, Part D access and formularies (govinfo, 2025 edition) (2025-10-01)",
    "url": "https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol3/xml/CFR-2025-title42-vol3-sec423-120.xml",
    "why": "the pharmacy and therapeutics committee, the two drugs per category and class, and utilization tools"
   },
   {
    "title": "FTC: interim staff report on prescription drug middlemen (2024-07-09)",
    "url": "https://www.ftc.gov/news-events/news/press-releases/2024/07/ftc-releases-interim-staff-report-prescription-drug-middlemen",
    "why": "the three largest PBMs handled nearly 80% of about 6.6 billion prescriptions in 2023; rebates tied to limiting cheaper generics and biosimilars"
   },
   {
    "title": "FTC: second interim staff report on prescription drug middlemen (2025-01-14)",
    "url": "https://www.ftc.gov/news-events/news/press-releases/2025/01/ftc-releases-second-interim-staff-report-prescription-drug-middlemen",
    "why": "more than $7.3 billion from specialty generics, 2017 to 2022, and about $1.4 billion from spread pricing, defined as billing plans more than the PBM pays pharmacies"
   },
   {
    "title": "FTC: Caremark Rx, Zinc Health Services, et al., In the Matter of (Insulin), Docket 9437 (2026-07-14 (last updated))",
    "url": "https://www.ftc.gov/legal-library/browse/cases-proceedings/221-0114-caremark-rx-zinc-health-services-et-al-matter-insulin",
    "why": "the case status, the proposed orders, and the Optum part withdrawn from adjudication on June 12, 2026"
   },
   {
    "title": "FTC: settlement with Express Scripts (2026-02-04)",
    "url": "https://www.ftc.gov/news-events/news/press-releases/2026/02/ftc-secures-landmark-settlement-express-scripts-lower-drug-costs-american-patients",
    "why": "up to $7 billion lower out-of-pocket costs over 10 years; no preferring high list price versions; delinking; cost sharing based on net cost; a proposed order open for comment"
   },
   {
    "title": "FTC: settlement with Caremark (2026-07-14)",
    "url": "https://www.ftc.gov/news-events/news/press-releases/2026/07/ftc-secures-major-settlement-caremark-resolving-antitrust-case-against-second-drug-middleman",
    "why": "up to $8.5 billion over 10 years plus up to $4.5 billion from point-of-sale rebates; low list price versions; delinking; the Optum part withdrawn to consider a settlement"
   },
   {
    "title": "FTC: Pharmacy benefit managers (PBM) topic page (as of 2026-12-23)",
    "url": "https://www.ftc.gov/terms/pharmacy-benefits-managers-pbm",
    "why": "the newest item was the August 5, 2026 notice on the Caremark order; no final order was listed"
   },
   {
    "title": "govinfo: Public Law 119-75, Consolidated Appropriations Act, 2026 (2026-02-03)",
    "url": "https://www.govinfo.gov/app/details/PLAW-119publ75",
    "why": "the law's number, bill (H.R. 7148) and date"
   },
   {
    "title": "Labor Department, Federal Register: PBM fee disclosure final rule (2026-11-02)",
    "url": "https://www.govinfo.gov/content/pkg/FR-2026-11-02/html/2026-22306.htm",
    "why": "effective January 4, 2027, for plan years beginning on or after July 1, 2027; pass-through and new reports from plan years beginning on or after August 3, 2028"
   },
   {
    "title": "Labor Department: fact sheet on the PBM fee disclosure final rule (2026-10)",
    "url": "https://www.dol.gov/index.php/agencies/ebsa/about-ebsa/our-activities/resource-center/fact-sheets/pharmacy-benefit-manager-fee-disclosure-final-rule",
    "why": "which plans are covered, what PBMs must disclose, audit rights, and the amended disclosure rule in force since February 3, 2026"
   },
   {
    "title": "CMS, Federal Register: proposed rule implementing sections 6219, 6220 and 6224 of the Consolidated Appropriations Act, 2026 (2026-10-20)",
    "url": "https://www.govinfo.gov/content/pkg/FR-2026-10-20/html/2026-21420.htm",
    "why": "Part D PBM pay limited to flat, fair market value service fees from contract year 2028; comments due December 15, 2026"
   },
   {
    "title": "US District Court, Eastern District of Arkansas: order on Act 624, case 4:25-cv-00520 (2025-07-28)",
    "url": "https://www.govinfo.gov/content/pkg/USCOURTS-ared-4_25-cv-00520/pdf/USCOURTS-ared-4_25-cv-00520-0.pdf",
    "why": "Act 624 enjoined before its January 1, 2026 start: likely violates the Commerce Clause and likely preempted by TRICARE"
   },
   {
    "title": "Georgetown Law litigation tracker: the Johnson & Johnson drug cost case (lists the court filings) (2026-09-07 (last updated))",
    "url": "https://litigationtracker.law.georgetown.edu/litigation/lewandowski-v-johnson-and-johnson/",
    "why": "filed February 5, 2024 in New Jersey federal court; rulings January 24, 2025 and November 26, 2025; judgment January 12, 2026; appeal noticed January 16, 2026"
   },
   {
    "title": "Georgetown Law litigation tracker: the Wells Fargo drug cost case (lists the court filings) (2026-10-09 (last updated))",
    "url": "https://litigationtracker.law.georgetown.edu/litigation/navarro-et-al-v-wells-fargo-company/",
    "why": "dismissed for lack of standing; Eighth Circuit appeal 26-1620, briefing ongoing with a reply brief on October 8, 2026"
   },
   {
    "title": "Evio: Solutions (as of 2026-12-23)",
    "url": "https://www.evio.com/solutions",
    "why": "Evio's contracts with drug makers and its reporting on rebates, warranties and outcome-based payments"
   },
   {
    "title": "Mintz (a law firm): State regulation of PBMs subject to robust legal challenges (2026-07-07, read as a search extract on 2026-12-23)",
    "url": "https://www.mintz.com/insights-center/viewpoints/2146/2026-07-07-state-regulation-pbms-subject-robust-legal-challenges",
    "why": "The Eighth Circuit appeal on Act 624 listed as pending"
   }
  ]
 },
 {
  "id": "ghr-payment-integrity",
  "title": "Payment integrity: DRG and APC audits, COB, subrogation and the EOB",
  "roles": [
   "solutions",
   "data-ai",
   "support"
  ],
  "topics": [
   "health-claims"
  ],
  "imp": {
   "solutions": "more",
   "data-ai": "less",
   "support": "less"
  },
  "order": 80.06,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-payment-integrity",
  "sub": "Say what a payer checks before and after it pays, find an overpayment in a DRG or APC claim, decide which plan pays first, and read an EOB line by line.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "What is payment integrity, and what does a payer check before and after it pays a claim?",
    "p": "Payment integrity means paying each claim the right amount, once, by the right payer. Before payment, a payer edits and reprices claims; after payment, it audits records and recovers overpayments. The big checks are DRG and APC coding audits, coordination of benefits (which plan pays first) and subrogation (recovering from a third party liable for an injury). The EOB shows billed, allowed, plan paid and member owes, with a reason code for each difference.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "**Prepayment** checks (edits, repricing, record requests) stop a wrong payment; **postpayment** audits catch it later, and the money then has to be recovered.",
     "An **MS-DRG** pays an inpatient stay one rate set by the principal diagnosis, other diagnoses and procedures; one unsupported major complication (MCC) can move a stay to a higher-paying DRG, which is what coding and clinical validation audits catch.",
     "**APCs** group outpatient hospital services that are alike clinically and in cost; for 2027 Medicare pays an APC's relative weight times $99.970, with 60% of that adjusted for local wages.",
     "**Coordination of benefits** decides which plan pays first: for a child of married parents, the plan of the parent whose birthday comes first in the calendar year; **Medicare Secondary Payer** rules make Medicare pay second in cases such as a worker 65 or older at an employer with 20 or more employees.",
     "On an **EOB**, billed minus the contract write-off (CO-45) is the allowed amount, and allowed equals what the plan paid plus what the member owes (deductible PR-1, coinsurance PR-2, copay PR-3)."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for Machinify, Migration Discovery Analyst (#128): the card's round Domain words: claims and payment integrity (More important) says the posting prefers DRG and APC claims auditing, and a 2025 interview at Performant, the payment integrity firm Machinify bought, asked how to read an EOB and about common claim denials [candidate report]. Less important for Evio, Software Engineer (AWS / Python) (#186): the posting requires medical claims data, whose billed, allowed and paid amounts and adjustment codes this section reads; no round is known to test payment integrity. Less important for Canvas Medical, Technical Support Specialist (#101): the posting asks for familiarity with medical billing, so the EOB and denial code part applies; no round is known to test it.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**How does a coding audit differ from a clinical validation audit?** A coding audit checks codes against the record and coding rules; a clinical validation audit asks whether the record supports the diagnosis at all, as OIG's severe malnutrition audit did.",
     "**Why can one secondary diagnosis matter so much in a DRG?** Losing the only MCC, with no CC left, drops DRG 291 (weight 1.2685) to 293 (0.5462); at a made-up $6,500 base rate, payment falls from $8,245 to $3,550.",
     "**What does Medicare pay for an APC with a weight of 3.0 where the wage index is 1.10?** $99.970 times 3.0 is $299.91; 60% of that times 1.10 is $197.94, plus the other 40%, $119.96, gives $317.90 in all, before the patient's share.",
     "**What does the 3-day payment window do?** Outpatient diagnostic services, and other related services, from the admitting hospital on the admission day or the 3 days before are paid inside the DRG; separate payment is an overpayment.",
     "**What is a conditional payment?** Medicare pays a claim that a liability, no-fault or workers' compensation payer may owe, then recovers when that payer pays; the money is due back within 60 days."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying the allowed amount is what the plan paid. Allowed is the contracted total for the service; the plan pays the allowed amount minus the member's deductible, copay and coinsurance.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying the older parent's plan pays first for a child. The birthday rule uses month and day only, so the parent whose birthday falls earlier in the year goes first, whatever the year of birth.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying a DRG pays more when the hospital charges more. A DRG pays a set rate per discharge times the DRG's weight; charges matter only for rare, extremely costly stays.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Treating subrogation as a fraud recovery. Subrogation recovers money the plan paid for an injury that someone else must pay for, such as an auto insurer after a crash; nothing was wrong with the claim.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "**Payment integrity** is a payer's work to pay each claim correctly: the right amount, for a covered service, once, by the right payer. Some checks run **before payment** (prepay): claim edits, repricing against the contract, and requests for records. Others run **after payment** (postpay): audits of medical records and itemized bills, and recovery of overpayments. Machinify's products work on both sides: Pay (mainly edits and repricing before payment), Audit (chart review of DRG, inpatient and outpatient coding, before or after payment), Coordinate (overlapping coverage), Subrogate (third-party liability) and Pharmacy (pharmacy overpayments). How Medicare itself processes a claim is in Medicare Part A and B claims and the CWF checks.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**MS-DRGs.** Medicare's inpatient system (IPPS, the inpatient prospective payment system) pays a rate per discharge that depends on the stay's Medicare Severity Diagnosis Related Group. The grouper software assigns it from the principal diagnosis, up to 24 other diagnoses and up to 25 procedures, and in a few DRGs from age, sex and discharge status. Each DRG has a relative weight. Many conditions come in three levels: DRG 291 is Heart Failure and Shock with MCC, 292 is with CC and 293 is without CC/MCC (version 44, in force from October 1, 2026). An MCC is a major complication or comorbidity, and a CC is a lesser one. So one secondary diagnosis can change the payment a lot, and that is where coding audits look. Health plans that pay hospitals by DRG audit them the same way; Machinify's Audit product covers DRG claims.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Coding and clinical validation.** Coders code what the doctor documents: the coding guidelines say a code rests on the provider's statement that the condition exists, not on clinical criteria, and a coder queries the provider when the record conflicts. CMS's DRG validation review checks that the diagnoses, procedures and discharge status on the claim match the record. Whether the patient really had the condition is a separate clinical question. In a July 2020 audit, OIG found hospitals billed severe malnutrition, an MCC, wrongly on 173 of 200 sampled claims.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**APCs.** Medicare's outpatient hospital system (OPPS, the outpatient prospective payment system) groups services into Ambulatory Payment Classifications: groups that are alike clinically and in their use of resources. Each APC has a relative weight scaled to APC 5012, whose weight is 1.00. For 2027 the conversion factor is $99.970 ($98.011 for hospitals that miss quality reporting), and the 60% labor-related share is adjusted for local wages. Some items are packaged into the main service and are not paid alone. So APC audits look at units, packaging, modifiers and code pairs that should not be billed together, which CMS's NCCI edits (National Correct Coding Initiative, updated each quarter) flag.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Coordination of benefits (COB).** When a person has two plans, the order rules decide which pays first (primary) and which pays second (secondary). The NAIC's model regulation, the template for state COB rules, sets the order: a plan that covers the person as an employee pays before one that covers them as a dependent; for a child of married or cohabiting parents, the plan of the parent whose birthday falls earlier in the calendar year pays first, by month and day only; an active employee's plan pays before a retiree's or a COBRA plan (coverage kept after leaving a job); then the longer coverage pays first; then the plans share equally. The secondary plan figures what it would have paid alone and pays up to the unpaid allowable expense, so the plans together pay no more than 100% of it. Self-funded employer plans follow the order in their own plan documents.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Medicare Secondary Payer rules.** These are Medicare's COB rules. For example, an employer group health plan pays before Medicare for a worker 65 or older, or a spouse, covered through current employment at an employer with 20 or more employees (42 CFR 411.172). When Medicare pays a claim another payer owes, it recovers the conditional payment from any primary payer, and from the member, attorneys or others who got the money (42 CFR 411.24).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Subrogation.** When a third party must pay for an injury, such as a driver's auto insurer after a crash, the plan that paid the medical claims can recover from that party or from the member's settlement. For employer plans under ERISA, the plan's written terms control. In US Airways v. McCutchen (April 16, 2013), the Supreme Court held that clear reimbursement terms beat equitable doctrines; in Montanile (January 20, 2016), it held that a plan cannot reach a member's general assets once the settlement is spent on things that cannot be traced.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**The EOB.** An explanation of benefits tells the member how a claim was paid; the 835 remittance tells the provider the same thing in codes. Each line shows billed, allowed, plan paid and member owes. Each difference carries a group code (CO contractual obligation, PR patient responsibility, OA other adjustment, PI payer initiated reduction), a claim adjustment reason code (CARC), and often a remittance advice remark code (RARC) that explains it. Under the ACA claims rule, a denial notice must identify the claim, give the denial code and its meaning, and give the diagnosis and treatment codes on request (29 CFR 2590.715-2719).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The COB, Medicare Secondary Payer, subrogation and claims notice rules here are general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "Machinify sells payment integrity software and services to health plans, and this job moves clients from older platforms, including those of firms Machinify bought in 2025 such as Performant, onto its own. Discovery calls with those clients use these words: DRG and APC audits, COB, subrogation and recoveries. The posting prefers DRG and APC auditing, and a 2025 Performant interview asked how to read an EOB and about common denials.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Evio's medical claims data and Canvas Medical's billing questions use the same EOB fields: billed, allowed, paid and the adjustment codes.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Before payment, edit the claim: valid codes, units within limits, no code pairs that NCCI bars, and the right payer on file.",
     "Reprice it against the contract or fee schedule: the DRG rate times its weight for an inpatient stay, and the APC weight times the conversion factor for outpatient lines.",
     "Check for overlapping coverage: does another plan, Medicare, or a liability or workers' compensation payer owe first? Then pay as primary or as secondary.",
     "After payment, pick claims to audit by risk: a high-weight DRG that rests on one MCC, very high charges, readmissions, outpatient claims in the 3 days before an admission, and units over the limits.",
     "Request the records, review the coding and the clinical support, and compute the overpayment: what was paid minus what the supported codes pay.",
     "Recover it: notify the provider, then take a refund or offset future payments, and handle appeals. For subrogation, claim against the settlement or the liable insurer.",
     "Read the result on the EOB and the 835: the group and reason codes say which step changed the payment."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, one claim, its EOB, and a COB twist",
    "p": "A made-up in-network claim with two lines. The member's plan has a $30 office visit copay, a $1,000 deductible with $700 already met this year, and 20% coinsurance after the deductible.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Item",
      "Line 1: office visit",
      "Line 2: MRI",
      "Claim total"
     ],
     "rows": [
      [
       "Billed",
       "$250.00",
       "$2,400.00",
       "$2,650.00"
      ],
      [
       "Contract write-off (CO-45)",
       "$110.00",
       "$1,300.00",
       "$1,410.00"
      ],
      [
       "Allowed",
       "$140.00",
       "$1,100.00",
       "$1,240.00"
      ],
      [
       "Deductible (PR-1)",
       "$0.00",
       "$300.00",
       "$300.00"
      ],
      [
       "Coinsurance (PR-2)",
       "$0.00",
       "$160.00",
       "$160.00"
      ],
      [
       "Copay (PR-3)",
       "$30.00",
       "$0.00",
       "$30.00"
      ],
      [
       "Plan paid",
       "$110.00",
       "$640.00",
       "$750.00"
      ],
      [
       "Member owes",
       "$30.00",
       "$460.00",
       "$490.00"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Allowed is billed minus the contract write-off: $250 minus $110 is $140, and $2,400 minus $1,300 is $1,100.",
     "Line 1: the $30 copay applies, so the plan pays $140 minus $30, which is $110.",
     "Line 2: $300 of deductible is left ($1,000 minus $700), so the member pays $300 first. Coinsurance is 20% of the remaining $800, which is $160. The plan pays $1,100 minus $300 minus $160, which is $640.",
     "Check: the plan's $750 plus the member's $490 is $1,240, the total allowed. Billed $2,650 minus the $1,410 write-off is also $1,240.",
     "COB twist: the plan learns that the member's spouse's plan is primary. It asks the provider to return the $750, and the claim goes to the primary plan first. If the primary plan then pays the same $750, $490 of allowed expense is unpaid; as secondary, this plan's own benefit would be $750, so it pays the $490, and the two plans together pay the full $1,240 allowed."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** The plan paid $750 and the member owes $490. The $1,410 write-off carries group code CO, so the contract puts it on the provider, and an in-network provider should not bill it to the member. Every dollar billed is explained by a group code and a reason code, which is how you check an EOB.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Adding the CO write-off to what the member owes. CO means the contract puts it on the provider.",
     "Recovering a COB overpayment without checking the other order rules first, such as a court order for a child of divorced or separated parents, which comes before the birthday rule.",
     "Calling every overpayment fraud. A recovery for a coding error is not an accusation; fraud needs intent and goes to a different team.",
     "Auditing a DRG by its charges. The payment is the DRG rate; look at the codes that set the DRG.",
     "Forgetting the 3-day window: outpatient tests that the same hospital billed in the 3 days before an admission belong in the DRG payment."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "On an EOB, what does a CO-45 adjustment mean for the member?",
    "a": "CO means the contract puts the write-off on the provider: billed minus CO-45 is the allowed amount, and an in-network provider should not bill the write-off to the member."
   },
   {
    "q": "When a plan pays second, how does it work out its payment?",
    "a": "It figures what it would have paid alone and pays up to the unpaid allowable expense, so the two plans together pay no more than 100% of it."
   },
   {
    "q": "Who can a plan recover from in subrogation, and what did McCutchen decide?",
    "a": "From the third party that must pay, or from the member's settlement; McCutchen held that an ERISA plan's clear reimbursement terms beat equitable doctrines."
   }
  ],
  "sources": [
   {
    "title": "Machinify: Products (as of 2026-12-23)",
    "url": "https://www.machinify.com/products/",
    "why": "Pay, Audit, Coordinate, Subrogate and Pharmacy, before and after payment"
   },
   {
    "title": "CMS: MS-DRG classifications and software (as of 2026-12-23)",
    "url": "https://www.cms.gov/medicare/payment/prospective-payment-systems/acute-inpatient-pps/ms-drg-classifications-and-software",
    "why": "payment per discharge by DRG weight; principal diagnosis, up to 24 other diagnoses and up to 25 procedures; version 44 from October 1, 2026 to March 31, 2027"
   },
   {
    "title": "CMS: MS-DRG version 44 definitions, list of MS-DRGs (FY 2027)",
    "url": "https://www.cms.gov/icd10m/FY2027-fr-v44-fullcode-cms/fullcode_cms/P0396.html",
    "why": "the titles of DRGs 291, 292 and 293"
   },
   {
    "title": "CMS: Medicare Program Integrity Manual, chapter 6, section 6.5.3 DRG validation review (as of 2026-12-23)",
    "url": "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/downloads/pim83c06.pdf",
    "why": "DRG validation checks that the diagnoses, procedures and discharge status on the claim match the record"
   },
   {
    "title": "CMS and NCHS: ICD-10-CM Official Guidelines for Coding and Reporting, FY 2027 (2026-10-01)",
    "url": "https://www.cms.gov/files/document/fy-2027-icd-10-cm-coding-guidelines.pdf",
    "why": "code assignment rests on the provider's diagnostic statement, not clinical criteria; query the provider when the record conflicts"
   },
   {
    "title": "HHS OIG: Hospitals overbilled Medicare for severe malnutrition (A-03-17-00010) (2020-07-13)",
    "url": "https://oig.hhs.gov/oas/reports/region3/31700010.asp",
    "why": "173 of 200 sampled claims with severe malnutrition codes were billed wrongly"
   },
   {
    "title": "42 CFR 412.2, basis of inpatient payment (govinfo, 2025 edition) (2025-10-01)",
    "url": "https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol2/xml/CFR-2025-title42-vol2-sec412-2.xml",
    "why": "the 3-day payment window for outpatient services before an admission"
   },
   {
    "title": "42 U.S.C. 1395l(t), the outpatient prospective payment system (Cornell LII) (as of 2026-12-23)",
    "url": "https://www.law.cornell.edu/uscode/text/42/1395l",
    "why": "groups of outpatient services comparable clinically and in the use of resources"
   },
   {
    "title": "CMS, Federal Register: CY 2027 OPPS final rule (2026-11-06)",
    "url": "https://www.govinfo.gov/content/pkg/FR-2026-11-06/html/2026-22739.htm",
    "why": "the $99.970 conversion factor ($98.011 without quality reporting), the 60% labor-related share, weights scaled to APC 5012, effective January 1, 2027"
   },
   {
    "title": "CMS: National Correct Coding Initiative edits (2026-12-03 (page modified))",
    "url": "https://www.cms.gov/medicare/coding-billing/national-correct-coding-initiative-ncci-edits",
    "why": "edits that stop payment for wrong code pairs and wrong units, updated each quarter"
   },
   {
    "title": "NAIC: Coordination of Benefits Model Regulation (Model 120) (2013-10)",
    "url": "https://content.naic.org/sites/default/files/model-law-120.pdf",
    "why": "the order of benefit rules, the birthday rule by month and day, and how a secondary plan pays"
   },
   {
    "title": "42 CFR 411.172, Medicare secondary to group health plans for the aged (govinfo, 2025 edition) (2025-10-01)",
    "url": "https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol2/xml/CFR-2025-title42-vol2-sec411-172.xml",
    "why": "employers with 20 or more employees; coverage through current employment"
   },
   {
    "title": "42 CFR 411.24, recovery of conditional payments (govinfo, 2025 edition) (2025-10-01)",
    "url": "https://www.govinfo.gov/content/pkg/CFR-2025-title42-vol2/xml/CFR-2025-title42-vol2-sec411-24.xml",
    "why": "Medicare recovers from primary payers and from those who received the payment, within 60 days"
   },
   {
    "title": "CMS: Coordination of benefits and recovery overview (2026-08-12 (page modified))",
    "url": "https://www.cms.gov/medicare/coordination-benefits-recovery/overview",
    "why": "the Medicare Secondary Payer program keeps Medicare from paying first where another payer should"
   },
   {
    "title": "US Airways, Inc. v. McCutchen (Cornell LII) (2013-04-16)",
    "url": "https://www.law.cornell.edu/supremecourt/text/11-1285",
    "why": "an ERISA plan's clear reimbursement terms beat equitable doctrines"
   },
   {
    "title": "Montanile v. Board of Trustees of the National Elevator Industry Health Benefit Plan (Cornell LII) (2016-01-20)",
    "url": "https://www.law.cornell.edu/supremecourt/text/14-723",
    "why": "no recovery from general assets once the settlement is spent on untraceable items"
   },
   {
    "title": "X12: Claim adjustment reason codes (as of 2026-12-23)",
    "url": "https://x12.org/codes/claim-adjustment-reason-codes",
    "why": "CARC 1, 2, 3, 45, 96 and 97, and the group codes CO, OA, PI and PR"
   },
   {
    "title": "X12: Claim adjustment group codes (as of 2026-12-23)",
    "url": "https://x12.org/codes/claim-adjustment-group-codes",
    "why": "CO contractual obligation, OA other adjustment, PI payor initiated reduction, PR patient responsibility"
   },
   {
    "title": "X12: Remittance advice remark codes (as of 2026-12-23)",
    "url": "https://x12.org/codes/remittance-advice-remark-codes",
    "why": "supplemental remark codes explain a CARC; informational ones start with Alert"
   },
   {
    "title": "29 CFR 2590.715-2719, claims and appeals rules (govinfo, 2025 edition) (2025-07-01)",
    "url": "https://www.govinfo.gov/content/pkg/CFR-2025-title29-vol9/xml/CFR-2025-title29-vol9-sec2590-715-2719.xml",
    "why": "a denial notice must identify the claim and give the denial code and its meaning, with diagnosis and treatment codes on request"
   },
   {
    "title": "CMS: FY 2027 IPPS final rule and correction notice, Table 5 (file dated 2026-09-23, read 2026-12-23)",
    "url": "https://www.cms.gov/files/zip/fy2027-ipps-fr-table-5.zip",
    "why": "relative weights of 1.2685 for DRG 291 and 0.5462 for DRG 293 in the correction notice table"
   }
  ]
 },
 {
  "id": "ghr-employer-plans",
  "title": "Self-funded employer plans: stop-loss, ERISA and member data",
  "roles": [
   "solutions",
   "bi-ae",
   "analyst",
   "pm"
  ],
  "topics": [
   "health-claims"
  ],
  "imp": {
   "solutions": "more",
   "bi-ae": "more",
   "analyst": "less",
   "pm": "less"
  },
  "order": 80.07,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-employer-plans",
  "sub": "Explain how a self-funded employer runs and buys its health benefits, and what member data your reports may show it.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "How does a self-funded employer health plan work, and what member data can the employer see in your reports?",
    "p": "A self-funded employer pays its workers' health claims from its own money, while an insurer's administrative services only (ASO) arm or an independent third-party administrator (TPA) runs the plan. Stop-loss insurance caps the employer's risk, per person and for the year's total. Under HIPAA the employer may see summary or de-identified data, never member records for job decisions, so my client reports are aggregate, with small groups hidden.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "**Self-funded**: the employer's money pays each claim, and an insurer under an **ASO** contract or a **TPA** runs the plan for a fee.",
     "**Stop-loss insurance** reimburses the employer for claims past an **attachment point**: **specific** stop-loss per person per year, **aggregate** stop-loss on the plan's total claims for the year.",
     "**ERISA** (1974) sets the federal rules for most private employer plans and keeps state insurance law from reaching a self-funded plan directly.",
     "Under HIPAA's **plan sponsor** rules, the employer may get **summary health information** and enrollment data; anything more needs amended plan documents, a certification and a firewall, and never feeds job decisions.",
     "Reports to the employer use aggregate counts, with small groups hidden or combined so that no one can be picked out."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for Solera Health, Client Success Manager (#170): its hiring manager round is likely to ask for a client engagement and outcomes report and how you protect member data, and the card lists self-funded employers, ASO, TPA, how plans and employers buy programs, pay-for-performance contracts and what a self-funded employer may see as missing. More important for Carrot, Business Intelligence Analytics Engineer (#55): its cross-functional panel is expected to ask how you report health data safely, hiding small counts in reports that employers see. Less important for Maven Clinic, Client Success Operations Manager (#172), whose card lists benefits brokers as missing and whose second study sheet is business operations, and for program managers through Solera's second study sheet.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**Who pays a claims-billed digital health program in a self-funded plan?** The plan, from the employer's money, like any other medical claim, so it shows up in the employer's claims spend.",
     "**What does pay-for-performance mean at Solera?** Programs are paid only when engagement and clinical outcome milestones are met, as Solera describes its model (as of December 2026).",
     "**Can HR get a list of who joined the diabetes program?** No: the list reveals a health condition, so it is PHI and may reach only named plan staff, for plan administration, under the plan documents.",
     "**Does HIPAA set a minimum group size for an employer report?** No; the contract or your policy sets it, and as a benchmark CMS's rule for its research data hides any count from 1 to 10.",
     "**Who pays the broker?** Often the carriers, as commissions, or the employer, as fees; since December 27, 2021 the broker must disclose pay of $1,000 or more to the plan."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying stop-loss insurance pays members' doctors. It reimburses the employer or the plan once claims pass the attachment point; members still claim from the plan.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying the employer owns its plan's claims data because it pays the claims. Paying changes nothing under HIPAA; the plan sponsor rules decide what the employer may see.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Calling a report safe because the names are gone. A department where 3 people joined a diabetes program still points at people; hide or combine small groups.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying ERISA covers every employer plan. Government and church plans are outside it.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "The basics are in Healthcare: who pays whom, health data and the 2027 deadlines: a fully insured employer pays an insurer premiums and the insurer pays the claims, while a **self-funded** employer pays the claims itself and hires an insurer (an **ASO**, administrative services only, contract) or a **TPA** (third-party administrator) to process them, for a fee. This section goes one level deeper: who carries the risk past a limit, which law governs the plan, who sells to the employer, and what data the employer may see. In 2026, 71% of covered workers were in self-funded plans: 85% at firms with 200 or more workers and 25% at smaller firms (KFF).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Stop-loss insurance** protects a self-funded employer from a bad year. The employer keeps the claims up to an **attachment point**, and the stop-loss carrier reimburses most or all of the claims over it. **Specific** stop-loss works per person per year, for example on one member's claims over $500,000. **Aggregate** stop-loss works on the year's total claims, for example over 125% of expected claims (both examples come from a 2012 federal request for information). Stop-loss is insurance sold to the employer or the plan, not to members, and states regulate it as insurance. **Level funding**, common at smaller firms, combines a small self-funded part with stop-loss insurance; in 2026, 38% of covered workers at firms with 10 to 199 workers were in level-funded plans (KFF).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**ERISA**, the Employee Retirement Income Security Act of 1974, sets minimum standards for most private employer health and retirement plans. It requires plan information, including a **summary plan description** (SPD), the plain-language guide to the plan; duties of loyalty and care for the people who run the plan (fiduciary duties); a claims and appeals process; and the right to sue. It does not cover government or church plans. ERISA overrides state laws that relate to employer plans, saves state laws that regulate insurance, and says a plan is not to be treated as an insurer. So state insurance rules reach a fully insured plan through its insurer, but not a self-funded plan directly. The Department of Labor oversees these plans. This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Brokers** place health coverage and stop-loss and are often paid commissions by carriers; **benefits consultants** advise for fees. Both run requests for proposal (RFPs) and bring vendors to the employer. Since December 27, 2021, a broker or consultant that expects $1,000 or more in direct or indirect pay for serving a group health plan must disclose it to the plan in advance (ERISA section 408(b)(2)(B), added by the Consolidated Appropriations Act, 2021). Since February 3, 2026, under the Consolidated Appropriations Act, 2026, the same duty covers other plan vendors, such as TPAs, PBMs and disease management programs.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "How a digital health program is bought: a diabetes, weight or back pain program with an app and coaching reaches members in three common ways. The employer signs directly, often on its broker's advice; a health plan or TPA offers it to its self-funded clients; or a network such as Solera sits between the plan and 30-plus programs. Pricing runs from a fixed fee per employee per month (PEPM), paid whether or not anyone joins, to pay-for-performance. Solera says its network bills through claims and that programs are paid only when engagement and clinical outcome milestones are met (as of December 2026). Eligibility files, the employer's list of who is covered and when, are a separate subject; here it is enough that the contract says who may join and what counts as a milestone.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "What the employer may see: under HIPAA, a self-funded group health plan is itself a covered entity, and the employer is its **plan sponsor**. Without more, the plan may give the employer **summary health information** (claims history, claims costs or types of claims for people in the plan, with the identifiers removed except a 5-digit ZIP code) to get premium bids or to change or end the plan, plus who has enrolled or left. Any other protected health information (PHI, health data that identifies a person) needs three things: plan documents amended to limit the employer's uses, a certification from the employer, and a firewall that names the employees who may see it for plan administration. PHI may never be used for hiring, firing or other employment decisions, or for other benefits. De-identified data is not PHI at all; Healthcare data and privacy rules explains how to de-identify. The HIPAA Privacy Rule changes of November 19, 2026 did not amend section 164.504, which holds these rules (as of December 2026). This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "Solera's hiring manager is likely to ask for a client engagement and outcomes report and how you protect member data. A self-funded client pays for the program from its own claims money, so it wants proof of results, and it is also the party HIPAA keeps away from member records. Knowing both lets you promise a useful report without promising the wrong data.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Carrot's panel is expected to ask how you report health data to employers safely. The same rules apply there: aggregate counts, de-identified data, and small groups hidden or combined.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Maven sells to employers through benefits brokers. Knowing what a broker does, and how brokers are paid, explains who joins renewal calls and why they ask for comparisons.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Step 1: Ask how the client is funded: fully insured, self-funded with an ASO insurer, self-funded with a TPA, or level-funded. The answer decides who pays the program's bills and who reads your report.",
     "Step 2: Read the money terms in the contract: a PEPM fee, a fee per enrolled member, or milestones, and how each milestone is proved (claims, device readings or lab results).",
     "Step 3: Find out who will read the report: the plan's benefits staff behind the firewall, the broker, or HR. That sets how much detail is allowed.",
     "Step 4: Build the report from aggregate counts: eligible, enrolled, engaged, milestones reached and dollars billed.",
     "Step 5: Hide or combine small groups, including any group that a total would give away; \"Public sector data: rates, privacy and small counts\" explains small cell and complementary suppression.",
     "Step 6: Send any request for names or results to the plan's privacy contact, not to HR, and write down what you sent."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, one stop-loss year for a self-funded employer",
    "p": "An employer expects $6,000,000 of claims this year. Its specific stop-loss attaches at $200,000 per member, and its aggregate stop-loss at 125% of expected claims, which is $7,500,000. In this example the contract counts each member's claims only up to $200,000 toward the aggregate; real contracts differ, so read the terms. Actual claims reach $8,200,000, with two large cases.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Item",
      "Amount",
      "How"
     ],
     "rows": [
      [
       "Member A",
       "$650,000",
       "Specific pays $650,000 minus $200,000 = $450,000"
      ],
      [
       "Member B",
       "$260,000",
       "Specific pays $260,000 minus $200,000 = $60,000"
      ],
      [
       "Counted toward the aggregate",
       "$7,690,000",
       "$8,200,000 minus $510,000"
      ],
      [
       "Aggregate attachment",
       "$7,500,000",
       "125% of $6,000,000"
      ],
      [
       "Aggregate pays",
       "$190,000",
       "$7,690,000 minus $7,500,000"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Specific stop-loss pays $450,000 + $60,000 = $510,000.",
     "Claims counted toward the aggregate: $8,200,000 minus $510,000 = $7,690,000.",
     "Aggregate stop-loss pays $7,690,000 minus $7,500,000 = $190,000.",
     "Check: the employer pays $7,500,000 and stop-loss pays $700,000, which adds up to $8,200,000."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** The employer's claims cost stops at $7,500,000, plus stop-loss premiums and administration fees. In a year like this, a program that cut claims by $100,000 would lower the stop-loss carrier's payment, not the employer's cost; in a normal year, under the attachment points, the employer keeps the savings. That is why a self-funded client asks how savings were measured.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Sending HR a list of program members by name because the employer pays the bills.",
     "Reporting a result for a group of 4 people, or a total that lets someone work back to a hidden small group.",
     "Promising savings without asking whether the claims sit under or over the stop-loss attachment points.",
     "Treating the broker as the client: the broker advises, but the employer or the plan signs and pays."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "What is level funding, and how common is it?",
    "a": "A small self-funded part combined with stop-loss insurance; in 2026, 38% of covered workers at firms with 10 to 199 workers were in level-funded plans (KFF)."
   },
   {
    "q": "What three things must be in place before a plan gives the employer PHI beyond summary and enrollment data?",
    "a": "Plan documents amended to limit the employer's uses, a certification from the employer, and a firewall naming the employees who may see it."
   },
   {
    "q": "In a year when claims pass the stop-loss attachment points, who gains when a program cuts claims?",
    "a": "The stop-loss carrier, because the employer's cost already stops at the attachment point; in a normal year, under the attachment points, the employer keeps the savings."
   }
  ],
  "sources": [
   {
    "title": "KFF: 2026 Employer Health Benefits Survey (2026-10-22, read 2026-12-23)",
    "url": "https://www.kff.org/health-costs/2026-employer-health-benefits-survey/",
    "why": "71% of covered workers in self-funded plans (85% at firms of 200 or more workers, 25% at smaller firms); 38% of covered workers at firms of 10 to 199 in level-funded plans, which combine a small self-funded part with stop-loss."
   },
   {
    "title": "Federal Register (Labor, HHS and Treasury): Request for information on stop loss insurance, 77 FR 25788 (2012-05-01 (older source), read 2026-12-23)",
    "url": "https://www.govinfo.gov/content/pkg/FR-2012-05-01/pdf/2012-10441.pdf",
    "why": "Attachment points; specific example of $500,000 per person and aggregate example of 125% of expected claims; self-insured plans are not subject to state insurance law, while stop-loss is regulated by states."
   },
   {
    "title": "US Department of Labor: ERISA (undated, read 2026-12-23)",
    "url": "https://www.dol.gov/general/topic/health-plans/erisa",
    "why": "ERISA sets minimum standards for most private plans: plan information, fiduciary duties, claims and appeals, the right to sue; government and church plans are not covered."
   },
   {
    "title": "Cornell LII: 29 U.S.C. 1144, other laws (read 2026-12-23)",
    "url": "https://www.law.cornell.edu/uscode/text/29/1144",
    "why": "Preemption of state laws that relate to plans, the saving clause for state insurance laws, and the rule that a plan is not deemed an insurer."
   },
   {
    "title": "Cornell LII: 29 U.S.C. 1022, summary plan description (read 2026-12-23)",
    "url": "https://www.law.cornell.edu/uscode/text/29/1022",
    "why": "The SPD must be written for the average participant."
   },
   {
    "title": "US Department of Labor, EBSA: Field Assistance Bulletin 2021-03 (2021-12-30, read 2026-12-23)",
    "url": "https://www.dol.gov/agencies/ebsa/employers-and-advisers/guidance/field-assistance-bulletins/2021-03",
    "why": "Brokers and consultants to group health plans who expect $1,000 or more in direct or indirect pay must disclose it, for contracts made, extended or renewed from December 27, 2021."
   },
   {
    "title": "eCFR: 45 CFR 164.504, organizational requirements (plan sponsors) (as of 2026-12-15 (last amended 2013-01-25))",
    "url": "https://www.ecfr.gov/current/title-45/section-164.504",
    "why": "Definition of summary health information; when a plan may give it and enrollment data to the plan sponsor; plan document amendments, certification, adequate separation, and no use for employment decisions."
   },
   {
    "title": "Federal Register: HIPAA Privacy Rule final rule, 91 FR 74848 (2026-11-19, read 2026-12-23)",
    "url": "https://www.govinfo.gov/content/pkg/FR-2026-11-19/pdf/2026-23429.pdf",
    "why": "The rule's amended sections do not include 164.504."
   },
   {
    "title": "Solera Health: Employers (undated, read 2026-12-23)",
    "url": "https://www.soleranetwork.com/employers",
    "why": "Milestone-based, pay-for-performance model: programs are reimbursed only when engagement and clinical outcome milestones are met."
   },
   {
    "title": "Solera Health: Personify Health and Solera Health partner (news release) (2026-06-23, read 2026-12-23)",
    "url": "https://www.soleranetwork.com/latest-news/personify-health-and-solera-health-partner",
    "why": "A pay-for-performance, claims-based model; 30-plus clinically validated programs for health plans and their employer clients."
   },
   {
    "title": "ResDAC (a CMS contractor): CMS cell size suppression policy (2024-01-26, read 2026-12-23)",
    "url": "https://resdac.org/articles/cms-cell-size-suppression-policy",
    "why": "CMS data users may not report any cell from 1 to 10, or one that can be worked out from other cells."
   },
   {
    "title": "Labor Department, Federal Register: PBM fee disclosure final rule (2026-11-02, read 2026-12-23)",
    "url": "https://www.govinfo.gov/content/pkg/FR-2026-11-02/html/2026-22306.htm",
    "why": "Since February 3, 2026 the disclosure duty in ERISA section 408(b)(2)(B) covers more plan vendors, such as TPAs, PBMs and disease management programs."
   }
  ]
 },
 {
  "id": "ghr-discount-cards",
  "title": "Drug discount cards: the money flow and per-fill metrics",
  "roles": [
   "analyst"
  ],
  "topics": [
   "health-claims"
  ],
  "imp": {
   "analyst": "more"
  },
  "order": 80.08,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-discount-cards",
  "sub": "Trace who pays whom when a discount card is used, and choose the metrics a discount card analyst tracks.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "How does a drug discount card like Optum Perks make money, and what would you track as its analyst?",
    "p": "A drug discount card is free and is not insurance. The consumer pays the card price, the pharmacy pays the pharmacy benefit manager (PBM) behind the card a fee for that claim, and the PBM passes part of the fee to the card company. So money arrives only per fill, and I track searches, price views, fills, repeat fills and revenue per fill, splitting any change by drug mix.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "A **drug discount card**, such as Optum Perks or GoodRx, gives a negotiated cash price at the pharmacy; it is free, it is not insurance, and it cannot be combined with insurance on the same fill.",
     "The money runs backward from the counter: the **pharmacy** pays the **PBM** a fee for each card claim, and the PBM pays the card company a **percentage of that fee** or a **fixed fee per transaction** (GoodRx's 2025 annual report).",
     "Revenue is earned only when a prescription is **filled** with the card's code, so the funnel is search, price view, coupon at the counter, then fill.",
     "A card can beat insurance on cheap generics, or during the **deductible**, when an insured member pays the plan's full negotiated price; since 2018, plans and their PBMs may not stop pharmacists from saying so.",
     "Card purchases do not count toward the deductible or the out-of-pocket maximum, because the fill never goes through the plan (Optum Perks)."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for RVO Health, Data Analyst (#50), an analyst inside the Optum Perks business: the card's 15-minute version names how Optum Perks earns, its hiring manager round is likely to ask how you define retention and LTV, with revenue per fill as a follow-up, its executive round is likely to ask why savings per user moved, and the card lists discount card economics as missing.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**Who is the paying customer of a discount card company?** The PBM, which pays the card company out of the fees pharmacies pay it; consumers use the card free.",
     "**Why would a PBM share its fee?** The card brings cash-paying customers into the PBM's cash network, volume the PBM would not otherwise get.",
     "**What is a Monthly Active Consumer at GoodRx?** A unique person who used a GoodRx code in a month and saved money against the list price, counted once a month however many fills.",
     "**Why does lifetime value rest on repeat fills?** The card earns per fill, so a user who refills a monthly drug is worth many times a one-time user.",
     "**May a pharmacist tell an insured member that the cash price is lower?** Yes; the Patient Right to Know Drug Prices Act of October 10, 2018 bars plans and their PBMs from restricting that."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying the card company pays the pharmacy the discount. The pharmacy accepts the lower price and pays a fee; the money flows from pharmacy to PBM to card company.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Counting a coupon view as revenue. Revenue is earned only when the prescription is filled with the code.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying a card purchase counts toward the deductible. It does not, because the plan never sees the fill.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Explaining a fall in savings per user as a worse discount before checking the drug mix. A shift toward cheap generics lowers the dollars saved per fill even when every price is unchanged.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "A **drug discount card** gives a person a lower cash price for a prescription. Optum Perks, an RVO Health company, is one; GoodRx is another. The card is free, it is not insurance, and a person uses either the card or their insurance on a fill, not both. Optum Perks says its prices come from the negotiating power of Optum Rx, a **pharmacy benefit manager (PBM)**: the company that runs drug benefits and pharmacy networks for health plans. How a PBM works for a plan is in the section What a pharmacy benefit manager (PBM) does; this section covers only the cash side.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Who pays whom: the pharmacy enters the card's code, which sends the fill to the PBM's cash network. The consumer pays the card price and nothing else. The pharmacy then pays the PBM a fee for that claim, and the PBM pays the card company part of the fee. GoodRx's 2025 annual report says most of its PBM contracts pay a percentage of the fees PBMs charge pharmacies, often with a minimum per transaction, and others pay a fixed fee per transaction, with tiers by volume. So the PBM, not the consumer, is the paying customer, and revenue counts only when a prescription is filled with the code.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Why a card price can beat the insured price: an insured member pays a copay or coinsurance or, before meeting the deductible, the plan's full negotiated price. For a cheap generic, the card's cash price can be lower than any of these, and GoodRx says most use of its platform is for generics. The Patient Right to Know Drug Prices Act (October 10, 2018) bars a group health plan or insurer, and its PBM, from stopping a pharmacy from telling a member that the cash price is lower. But Optum Perks also says insurance has lower drug costs most of the time, so the card is a choice made fill by fill, not always the winner. This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The deductible: a card fill is outside the plan, so the plan never sees it. Optum Perks says the cost does not count toward the deductible or the out-of-pocket maximum. A member close to meeting the deductible may do better on insurance even when the insured price is higher today.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Scale: Optum Perks says around 18.6 million people have used its card, saving over $1.7 billion on medications, and that it is accepted at more than 64,000 pharmacies (as of December 2026). GoodRx earned $544.0 million from prescription transactions in 2025, 68% of its $796.9 million revenue and 6% less than in 2024. Its annual report (filed February 26, 2026) puts the fall mainly down to a 14% drop in Monthly Active Consumers, as pharmacies closed stores and one partner savings program shrank.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "The RVO Health analyst works inside the Optum Perks business, between engineering and business leaders. Every revenue, retention and lifetime value (LTV) question there starts from one fact: money arrives per fill, paid by the PBM. A free card that some people use once a year has a different retention curve from a subscription.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The executive round is likely to ask why a business number moved. In this business the first suspects are the drug mix, the pharmacy mix, list prices and tracking; knowing the money flow lets you list them in a sensible order and say which data would settle each one.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Step 1: Define the funnel events once: drug search, price view, coupon saved or sent, coupon shown at the pharmacy, and fill reported by the PBM.",
     "Step 2: Count users and fills separately. One person can fill several drugs in a month, and GoodRx counts a Monthly Active Consumer once a month.",
     "Step 3: Compute revenue per fill and fills per user by month, by drug type (generic or brand) and by pharmacy chain.",
     "Step 4: Compute savings per fill as list price minus card price, and keep the list price source fixed, or the metric moves by itself.",
     "Step 5: Build retention on repeat fills by first-fill month (cohorts), because monthly refills drive most of a user's value.",
     "Step 6: When a number moves, split it: drug mix, pharmacy mix, price changes, new against returning users, and tracking breaks."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, revenue per active consumer from GoodRx's reports",
    "p": "GoodRx reports its average Monthly Active Consumers by quarter. In 2025 they were 6.4, 5.7, 5.4 and 5.3 million; in 2024 they were 6.7, 6.6, 6.5 and 6.6 million. Prescription transactions revenue was $544.0 million in 2025 and $577.5 million in 2024.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Year",
      "Average consumers",
      "Revenue",
      "Revenue per consumer-month"
     ],
     "rows": [
      [
       "2024",
       "6.6 million",
       "$577.5 million",
       "about $7.29"
      ],
      [
       "2025",
       "5.7 million",
       "$544.0 million",
       "about $7.95"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Average consumers in 2025: (6.4 + 5.7 + 5.4 + 5.3) / 4 = 5.7 million.",
     "Consumer-months in 2025: 5.7 million × 12 = 68.4 million.",
     "Revenue per consumer-month in 2025: $544.0 million / 68.4 million = about $7.95.",
     "The same for 2024: (6.7 + 6.6 + 6.5 + 6.6) / 4 = 6.6 million, and $577.5 million / 79.2 million = about $7.29."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** Active consumers fell about 14% while revenue fell about 6%, so each remaining consumer brought in more. The figure is rough: some revenue comes from pharmacies GoodRx contracts with directly, and one consumer may fill several prescriptions a month. In an interview, split a change into users and revenue per user like this before guessing a cause.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Counting coupon views or coupons sent as conversions; only fills earn.",
     "Counting users from fills without removing repeats in the same month.",
     "Comparing savings across months after the list price source changed.",
     "Blaming the PBM fee for a fall in user savings: fees drive revenue, while savings depend on list price minus card price."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "Is a discount card always cheaper than insurance?",
    "a": "No; Optum Perks itself says insurance has lower drug costs most of the time, so the card is a choice made fill by fill."
   },
   {
    "q": "Why might a member close to meeting the deductible skip the card?",
    "a": "A card fill never reaches the plan, so it does not count toward the deductible; using insurance moves the member toward meeting it."
   },
   {
    "q": "Why did GoodRx's prescription transactions revenue fall 6% in 2025?",
    "a": "Mainly a 14% drop in Monthly Active Consumers, which GoodRx put down to pharmacy store closures and one partner savings program shrinking."
   }
  ],
  "sources": [
   {
    "title": "Optum Perks: How do prescription discount cards work? (undated, read 2026-12-23)",
    "url": "https://perks.optum.com/blog/how-do-prescription-discount-cards-work",
    "why": "Every time someone uses a discount card, the pharmacy pays the company; the card cannot be used at the same time as insurance, so the cost does not affect the deductible or out-of-pocket maximum."
   },
   {
    "title": "Optum Perks: How to use (undated, read 2026-12-23)",
    "url": "https://perks.optum.com/help/how-to-use",
    "why": "Optum Perks uses Optum Rx's negotiating; it is not insurance and cannot be combined with insurance; most of the time insurance has lower drug costs."
   },
   {
    "title": "Optum Perks: Your guide to the Optum Perks Discount Card (update date not shown, read 2026-12-23)",
    "url": "https://perks.optum.com/blog/drug/discount-card-pharmacy",
    "why": "Around 18.6 million people have used the card, saving over $1.7 billion; accepted at over 64,000 pharmacies; card spending does not count toward the deductible."
   },
   {
    "title": "GoodRx Holdings: Form 10-K for 2025 (2026-02-26, read 2026-12-23)",
    "url": "https://www.sec.gov/Archives/edgar/data/1809519/000180951926000031/gdrx-20251231.htm",
    "why": "PBM contracts pay a percentage of the fees PBMs charge pharmacies or a fixed fee per transaction; revenue is recognized when a prescription is filled with a GoodRx code; the Monthly Active Consumers definition and quarterly values; $544.0 million of prescription transactions revenue in 2025 against $577.5 million in 2024; most use is for generics."
   },
   {
    "title": "GovInfo: Public Law 115-263, Patient Right to Know Drug Prices Act (2018-10-10, read 2026-12-23)",
    "url": "https://www.govinfo.gov/content/pkg/PLAW-115publ263/html/PLAW-115publ263.htm",
    "why": "Group health plans, insurers and their PBMs may not restrict a pharmacy from telling an enrollee that the price without insurance is lower than the out-of-pocket cost."
   }
  ]
 },
 {
  "id": "ghr-network-provider",
  "title": "Network adequacy rules and provider directory data",
  "roles": [
   "pm",
   "analyst"
  ],
  "topics": [
   "health-claims"
  ],
  "imp": {
   "pm": "more",
   "analyst": "less"
  },
  "order": 80.09,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-network-provider",
  "sub": "Explain how regulators test a health plan's network, why provider data goes wrong, and how it gets cleaned.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "How do regulators decide whether a health plan's provider network is adequate, and why does provider data matter?",
    "p": "Network adequacy rules make a health plan prove it has enough providers near its members. In Medicare Advantage, each specialty and county type has a maximum travel time and distance and a minimum count, and 90% of beneficiaries in large metro and metro counties, 85% elsewhere, must be within the limits. The tests rest on provider data that is often wrong, so commercial plans must verify directories every 90 days, and Medicare Advantage from 2028.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "**Network adequacy**: in Medicare Advantage, each of 29 provider and 14 facility types has a maximum time and distance and a minimum count, set for five **county types** (large metro, metro, micro, rural and CEAC, counties with extreme access considerations).",
     "**Time and distance**: primary care in a metro county is 15 minutes or 10 miles, and at least 90% of beneficiaries in large metro and metro counties, 85% elsewhere, must be within the limit.",
     "**Minimum number**: for provider types and acute hospitals, a ratio per 1,000 times the beneficiaries to cover, divided by 1,000 and rounded up; every other facility type needs 1.",
     "A commercial plan's **provider directory** must be verified at least every 90 days under the No Surprises Act, and a member who relied on a wrong in-network listing pays only in-network cost sharing.",
     "Provider data starts with the **NPI** in **NPPES**, plus a **taxonomy code** for the specialty; in CMS's 2018 directory review, 48.74% of listed locations had at least one error."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for Quest Analytics, Product Operations Manager (#200): its assessment, presentation or case round is likely to test network adequacy, with time and distance, minimum counts, CMS reviews and provider data accuracy as follow-up topics, and the card lists network adequacy and provider data as missing. Less important for analysts, through the same job's second study sheet, business operations.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**Can telehealth help a plan pass time and distance?** Yes: a 10 percentage point credit for listed specialties, such as primary care, cardiology and psychiatry, when the plan contracts telehealth providers.",
     "**Which providers count toward the minimum number?** Those within the time and distance limit of at least one beneficiary, and not telehealth-only.",
     "**What changed for Medicare Advantage directories in 2026?** From plan year 2026, plans send directory data to CMS for Medicare Plan Finder, update it within 30 days of a change and attest yearly.",
     "**What is a ghost provider?** A listed provider who does not actually see the plan's members there; no claims from that address for months is a common flag.",
     "**Is NPPES enough to fix a directory?** No: providers report it themselves, and it shows where they say they practice, not which plans they take or whether they accept new patients."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying any listed provider counts. To count, a provider must be within the limits of at least one beneficiary and not telehealth-only, and a wrong address can make a gap look covered.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Rounding the minimum number to the nearest whole number. CMS rounds up: 6.68 becomes 7.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Treating NPPES as the truth for a directory. It is self-reported and says nothing about networks or new patients.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying the 90-day directory rule already binds Medicare Advantage. It comes from the No Surprises Act and covers group plans and insurers; a Medicare Advantage version starts with plan year 2028 (Public Law 119-75).",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "**Network adequacy** rules require a health plan to have enough doctors, hospitals and other providers close enough to its members; Healthcare: who pays whom, health data and the 2027 deadlines gives the one-line version. Medicare Advantage rules are in 42 CFR 422.116 (last amended April 15, 2025, as of December 2026). They sort counties into five **county types** by population and density: large metro, metro, micro, rural and CEAC (counties with extreme access considerations, under 10 people per square mile). For each of 29 provider types and 14 facility types, they set a maximum time and distance and a minimum number.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Time and distance: for primary care, a beneficiary in a metro county should be within 15 minutes or 10 miles of a contracted provider, and one in a rural county within 40 minutes or 30 miles. At least 90% of beneficiaries living in large metro and metro counties, and 85% in micro, rural and CEAC counties, must be within the limits. A plan earns a 10 percentage point credit for contracted telehealth providers in listed specialties, and another in states whose certificate of need laws (state approval needed before new providers or facilities open) limit the number of providers. Minimum number: for provider types and acute hospitals, CMS multiplies a ratio per 1,000 by the beneficiaries to cover, divides by 1,000 and rounds up; every other facility type needs 1. Each year CMS publishes the limits and ratios in a Health Service Delivery (HSD) reference file, with a Provider Supply file of providers and their offices.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Other markets, in brief: plans on the federal marketplace must meet time and distance standards (from plan year 2023) and appointment wait time standards (from 2025), unless CMS has found the state's own review program effective; their directories must show which providers are not taking new patients (45 CFR 156.230). In Medicaid managed care, states set the standards. From rating periods starting on or after July 9, 2027, routine primary care waits may be no longer than 15 business days and outpatient mental health and substance use waits no longer than 10. From rating periods starting on or after July 9, 2028, states must also run yearly secret shopper surveys (test calls made as if by a patient) of directories and waits (42 CFR 438.68). States also add rules for the insured plans they license.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "A **provider directory** is the plan's searchable list of in-network providers. The No Surprises Act (42 U.S.C. 300gg-115, plan years from January 1, 2022) requires group health plans and insurers to verify directory entries at least every 90 days, to remove providers they cannot verify, to update an entry within 2 business days after a provider reports a change, and to answer a member's question about network status within 1 business day. If a member relied on a wrong listing, the plan may charge only in-network cost sharing, counted toward the in-network deductible. Medicare Advantage plans must also run a public directory API (an interface other software can query), updated within 30 days, and from plan year 2026 send directory data to CMS for Medicare Plan Finder, where CMS scheduled it to go live for 2027 plans on October 1, 2026 (as of December 2026). CMS guidance already asks Medicare Advantage plans to contact providers quarterly. From plan year 2028, the law requires network plans to verify entries every 90 days (hospitals at least yearly) and to remove departed providers within 5 business days (Public Law 119-75). This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Provider data** is the set of facts behind each listing. The **NPI** (National Provider Identifier) is a 10-digit number whose last digit is a check digit; it carries no meaning and is never reused. Each person gets one Type 1 NPI; organizations such as hospitals, nursing homes and physician groups get Type 2 NPIs and may have several. **NPPES** (the National Plan and Provider Enumeration System) issues NPIs and publishes them in a public registry and in monthly full files with weekly updates, and providers must report changes within 30 days. A **taxonomy code** is a 10-character code from the NUCC (National Uniform Claim Committee) list that names a provider's type and specialty, such as 207Q00000X for family medicine; the latest version, 26.1, came out July 1, 2026 and took effect October 1, 2026. A directory also needs each office address and phone, group and hospital affiliations, and whether the provider accepts new patients.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Why the data goes wrong: a group's roster lists every doctor at every office; doctors move or retire without telling every plan; credentialing, contracting and claims systems each keep their own copy; and NPPES is self-reported. In the third round of CMS's review of Medicare Advantage directories (November 2017 to July 2018, published November 2018), 48.74% of 10,504 listed locations had at least one error. The most common error was a provider listed at an office where they should not have been (39.61% of errors), then a provider who should not have been listed at any of the offices shown (26.43%), then a wrong phone number (13.09%).",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "Quest Analytics sells the software that plans and regulators use for these tests. Its home page says it works with 90% of payers and more than 30 federal and state regulatory agencies, CMS among them, and manages 7,000+ provider networks in its platform (as of December 2026). Its products split the way this section does: Network Compliance for adequacy gaps, Data Integrity for directory accuracy, and the BetterDoctor provider portal for practitioners and large groups. A product operations manager hears these words in the first week.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The case or presentation round may test network adequacy. A one-minute answer with the two tests, the 90% and 85% bars, the 90-day directory rule and why data quality decides the result shows you can learn the field fast, which matters because the card names healthcare experience as your gap.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Step 1: Load the plan's contracted providers and facilities: one row per provider, office and specialty.",
     "Step 2: Clean the keys: validate each NPI's check digit, match it to NPPES, map taxonomy codes to the regulator's specialty types, and geocode each address.",
     "Step 3: Flag rows that cannot count: telehealth-only providers, offices too far from any beneficiary, and closed or duplicate offices.",
     "Step 4: For each county and specialty, measure each beneficiary's time and distance to the nearest provider (CMS uses a sample census) and compute the share within the limit.",
     "Step 5: Compute each county's minimum number, compare it with the providers that count, and list the gaps.",
     "Step 6: For each gap, check the data first (a missing office, a wrong specialty), then recruit providers, add telehealth, or ask for an exception.",
     "Step 7: Run directory checks on a 90-day cycle: outreach, provider attestation (the provider confirms its data), claims activity, and removal of entries that cannot be verified. Quest describes this mix: a rolling 90-day outreach schedule, attestations, claims activity to spot ghost providers, and machine learning scores for whether a doctor really works at an office."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, the minimum count and the 90% bar in one county",
    "p": "A metro county has 40,000 Medicare beneficiaries. Suppose CMS's base population ratio for metro counties this year is 0.10 (a made-up value; CMS sets the real one each year). The plan must be ready to cover 40,000 × 0.10 = 4,000 beneficiaries.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Type",
      "Ratio per 1,000",
      "Ratio × 4,000 / 1,000",
      "Minimum"
     ],
     "rows": [
      [
       "Primary care",
       "1.67",
       "6.68",
       "7 providers"
      ],
      [
       "Cardiology",
       "0.27",
       "1.08",
       "2 providers"
      ],
      [
       "Acute inpatient hospital",
       "12.2",
       "48.8",
       "49 beds"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Primary care: 1.67 × 4,000 / 1,000 = 6.68, rounded up to 7.",
     "Cardiology: 0.27 × 4,000 / 1,000 = 1.08, rounded up to 2.",
     "Time and distance: 86% of beneficiaries live within 15 minutes or 10 miles of a contracted primary care provider, short of the 90% bar.",
     "If the plan contracts telehealth primary care providers, the 10 point credit gives 86% + 10 = 96%, and the county passes."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** The plan needs at least 7 primary care providers and 2 cardiologists who count. One cardiologist listed at a wrong address can turn a pass into a gap, which is why adequacy work starts with clean provider data.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Running adequacy on raw rosters, so one doctor listed at 14 offices counts 14 times.",
     "Mapping taxonomy codes to specialties once and never again, though NUCC can publish changes twice a year, effective April 1 and October 1.",
     "Removing a provider from the directory after one missed outreach call, instead of trying again and checking claims.",
     "Mixing up markets: Medicare Advantage, the federal marketplace and Medicaid each have their own standards."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "What were the most common directory errors in CMS's 2018 review?",
    "a": "A provider listed at an office where they should not have been (39.61% of errors), then at none of the offices shown (26.43%), then wrong phone numbers (13.09%)."
   },
   {
    "q": "What is a taxonomy code?",
    "a": "A 10-character code from the NUCC list that names a provider's type and specialty, such as 207Q00000X for family medicine."
   },
   {
    "q": "What wait limits will Medicaid managed care plans face, and from when?",
    "a": "Routine primary care within 15 business days and outpatient mental health and substance use within 10, from rating periods starting on or after July 9, 2027."
   }
  ],
  "sources": [
   {
    "title": "eCFR: 42 CFR 422.116, network adequacy (Medicare Advantage) (as of 2026-12-15 (last amended 2025-04-15))",
    "url": "https://www.ecfr.gov/current/title-42/section-422.116",
    "why": "Five county types; 29 provider and 14 facility types; time and distance tables; 90% and 85% thresholds; telehealth and certificate of need credits; the minimum number formula with rounding up; minimum ratios; the HSD reference and Provider Supply files."
   },
   {
    "title": "eCFR: 45 CFR 156.230, network adequacy standards (marketplace plans) (as of 2026-12-15)",
    "url": "https://www.ecfr.gov/current/title-45/section-156.230",
    "why": "Time and distance standards from plan years starting in 2023, wait time standards from 2025, the exception for states with an effective review program, and directories that show providers not accepting new patients."
   },
   {
    "title": "eCFR: 42 CFR 438.68, network adequacy standards (Medicaid managed care) (as of 2026-12-15)",
    "url": "https://www.ecfr.gov/current/title-42/section-438.68",
    "why": "Wait limits of 10 and 15 business days from rating periods starting on or after July 9, 2027; yearly secret shopper surveys of directories and waits from rating periods starting on or after July 9, 2028."
   },
   {
    "title": "Cornell LII: 42 U.S.C. 300gg-115, provider directory requirements (read 2026-12-23)",
    "url": "https://www.law.cornell.edu/uscode/text/42/300gg-115",
    "why": "Verify at least every 90 days, remove what cannot be verified, update within 2 business days, answer within 1 business day; in-network cost sharing when a member relied on a wrong listing."
   },
   {
    "title": "eCFR: 42 CFR 422.120, Medicare Advantage provider directory API (as of 2026-12-15)",
    "url": "https://www.ecfr.gov/current/title-42/section-422.120",
    "why": "A public directory API updated no later than 30 calendar days after the plan gets new information."
   },
   {
    "title": "eCFR: 42 CFR 422.111(m), directory data sent to CMS (as of 2026-12-15)",
    "url": "https://www.ecfr.gov/current/title-42/section-422.111",
    "why": "From plan years beginning on or after January 1, 2026: send directory information to CMS for publication, update it within 30 days of a change, attest at least yearly."
   },
   {
    "title": "CMS: Medicare Plan Finder provider directory implementation, office hours Q&A (2026-09-16, read 2026-12-23)",
    "url": "https://www.cms.gov/files/document/mpf-provider-directory-implementation-office-hours-qa-09162026-final-pdf.pdf",
    "why": "Directory data was scheduled to go live on the 2027 Medicare Plan Finder on October 1, 2026."
   },
   {
    "title": "eCFR: 45 CFR 162.406 to 162.410, the National Provider Identifier (as of 2026-12-15)",
    "url": "https://www.ecfr.gov/current/title-45/section-162.406",
    "why": "A 10-position number with a check digit and no embedded meaning; one NPI per provider, never reissued; changes reported within 30 days."
   },
   {
    "title": "CMS: National Provider Identifier fact sheet (December 2024, read 2026-12-23)",
    "url": "https://www.cms.gov/files/document/npi-fact-sheet.pdf",
    "why": "Type 1 NPIs for individual providers, one each; Type 2 NPIs for organizations such as hospitals, nursing homes and physician groups, which may have several."
   },
   {
    "title": "CMS: Requirements for the NPI check digit (2004-01-23 (older source), read 2026-12-23)",
    "url": "https://www.cms.gov/Regulations-and-Guidance/Administrative-Simplification/NationalProvIdentStand/Downloads/NPIcheckdigit.pdf",
    "why": "The Luhn formula with the prefix 80840; the example 123456789 gets check digit 3."
   },
   {
    "title": "CMS: NPPES downloadable files (as of 2026-12-23)",
    "url": "https://download.cms.gov/nppes/NPI_Files.html",
    "why": "Monthly full file (version 2, December 14, 2026), weekly updates, deactivation files; version 1 not supported since March 3, 2026."
   },
   {
    "title": "NUCC: Health Care Provider Taxonomy code set (version 26.1, released 2026-07-01, effective 2026-10-01, read 2026-12-23)",
    "url": "https://www.nucc.org/index.php/code-sets-mainmenu-41/provider-taxonomy-mainmenu-40",
    "why": "10-character codes in three levels, used in HIPAA transactions and the NPI application; 207Q00000X is Family Medicine."
   },
   {
    "title": "CMS: Online Provider Directory Review Report, round 3 (2018-11-28 (older source; the latest round found), read 2026-12-23)",
    "url": "https://www.cms.gov/Medicare/Health-Plans/ManagedCareMarketing/Downloads/Provider_Directory_Review_Industry_Report_Round_3_11-28-2018.pdf",
    "why": "52 plans, 5,602 providers and 10,504 locations reviewed; 48.74% of locations had at least one error; of 5,271 errors, 39.61% were a provider who should not be listed at that location, 26.43% a provider who should not be listed at any location shown, and 13.09% a wrong phone number."
   },
   {
    "title": "Quest Analytics: home page (undated, read 2026-12-23)",
    "url": "https://questanalytics.com/",
    "why": "90% of payers; 30+ federal and state regulatory agency partners including CMS; 7,000+ provider networks; Network Compliance and Data Integrity."
   },
   {
    "title": "Quest Analytics: QES Accuracy (undated, read 2026-12-23)",
    "url": "https://questanalytics.com/how-we-help/qes/accuracy/",
    "why": "Outreach, attestations and machine learning; a 90-day rolling outreach schedule; claims activity to find ghost providers; confidence scores for a practitioner's location."
   },
   {
    "title": "Congress.gov: Public Law 119-75, Consolidated Appropriations Act, 2026, section 6220 (2026-02-03, read 2026-12-23)",
    "url": "https://www.congress.gov/119/plaws/publ75/PLAW-119publ75.htm",
    "why": "From plan year 2028, network Medicare Advantage plans verify directory entries every 90 days, hospitals at least yearly, and remove departed providers within 5 business days."
   },
   {
    "title": "CMS: Medicare Managed Care Manual, Chapter 4, section 110.2.2 (read 2026-12-23)",
    "url": "https://www.cms.gov/Regulations-and-Guidance/Guidance/Manuals/Downloads/mc86c04.pdf",
    "why": "CMS asks Medicare Advantage plans to contact providers each quarter to keep directories right."
   }
  ]
 },
 {
  "id": "ghr-hsa",
  "title": "Health savings accounts: who qualifies, limits and how providers earn",
  "roles": [
   "data-ai"
  ],
  "topics": [
   "health-claims"
  ],
  "imp": {
   "data-ai": "skip"
  },
  "order": 80.1,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-hsa",
  "sub": "Explain HSA eligibility, the 2026 and 2027 limits, the tax treatment, and how an HSA company makes money.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "What is a health savings account, who can contribute, and how do HSA companies make money?",
    "p": "An HSA is a savings account I own for medical costs, and I can put money in only while I have a high deductible health plan (HDHP) and no disqualifying coverage. For 2026 the limit is $4,400 self-only or $8,750 family, and money goes in, grows and comes out for medical costs tax free. HSA companies such as HealthEquity earn fees, card interchange and, most of all, earnings on members' cash.",
    "tier": "skip"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "An **HSA** (health savings account) needs an **HDHP** (high deductible health plan): for 2026, a deductible of at least $1,700 self-only or $3,400 family, with out-of-pocket costs of no more than $8,500 or $17,000.",
     "Limits: $4,400 self-only and $8,750 family for 2026; $4,500 and $9,000 for 2027; $1,000 more from age 55; employer deposits count toward the same limit.",
     "**Triple tax** treatment: contributions are deductible or pre-tax, growth is tax free, and withdrawals for qualified medical costs are tax free; other withdrawals are taxed, plus 20% unless made after age 65, disability or death.",
     "An **FSA** is the employer's plan and mostly use-it-or-lose-it ($3,400 for 2026, up to $680 carried over); an **HRA** is funded only by the employer; a general-purpose one of either blocks HSA contributions.",
     "As of December 2026, the July 4, 2025 tax law lets bronze and catastrophic marketplace plans count as HDHPs from 2026, allows direct primary care fees up to $150 a month, and made pre-deductible telehealth permanent."
    ],
    "tier": "skip"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "Can skip for Optum, Associate AI/ML Engineer (#47): the card lists health savings accounts and Optum Financial's payment products as missing, but the posting had closed by 2026-12-23, so no open round tests it. No other open application names HSAs as part of the work; other postings list them only among employee benefits.",
    "tier": "skip"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**Who cannot contribute even with an HDHP?** Anyone enrolled in Medicare, anyone who can be claimed as someone else's dependent, and anyone with other disqualifying coverage such as a general-purpose FSA.",
     "**What is the last-month rule?** Eligible on December 1, you may contribute the full year's limit; lose eligibility before the next December 31 and the extra is taxed as income plus 10%.",
     "**What are the 2027 HDHP figures?** A deductible of at least $1,750 self-only or $3,500 family, and out-of-pocket costs of at most $8,700 or $17,400 (Rev. Proc. 2026-24).",
     "**How does an HSA company earn most of its money?** Earnings on members' cash: HealthEquity's custodial revenue was $636.8 million of $1,313.4 million in its year to January 31, 2026.",
     "**Where does Optum Financial sit?** In UnitedHealth's Optum: nearly 26 million accounts and over $27 billion under management at the end of 2025; it moved into Optum Insight on January 1, 2026."
    ],
    "tier": "skip"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying HSA money is lost at the end of the year. That is an FSA; an HSA balance rolls over and stays with you.",
    "tier": "skip"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying any high deductible makes you eligible. The plan must meet the IRS limits, and Medicare or a general-purpose FSA blocks contributions.",
    "tier": "skip"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying HSA companies live on monthly account fees. At HealthEquity, earnings on members' cash were the largest piece, about 48% of revenue.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "A **health savings account (HSA)** is a savings account in your name for medical costs. You may contribute only for months when, on the first day of the month, you are covered by a **high deductible health plan (HDHP)**, have no other health coverage the rules forbid, are not enrolled in Medicare, and cannot be claimed as someone else's dependent (IRS Publication 969). For 2026, an HDHP has a deductible of at least $1,700 self-only or $3,400 family, and out-of-pocket costs of no more than $8,500 or $17,000. For 2027 those figures are $1,750, $3,500, $8,700 and $17,400.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "p": "Limits: $4,400 self-only and $8,750 family for 2026 (Rev. Proc. 2025-19); $4,500 and $9,000 for 2027 (Rev. Proc. 2026-24). People 55 or older may add $1,000. Employer and employee deposits share one limit. Under the last-month rule, a person eligible on December 1 may contribute the full year's amount, but must stay eligible through December 31 of the next year, or the extra is taxed as income plus a 10% additional tax.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "p": "Tax: contributions are deductible even if you do not itemize, or left out of taxable pay when made through payroll, and payroll deposits are generally free of Social Security and Medicare tax as well. Earnings grow tax free. Withdrawals for qualified medical costs are tax free. Other withdrawals are taxed as income plus a 20% additional tax, unless made after age 65, disability or death. That is the **triple tax** advantage, and the account goes with you when you change jobs.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "p": "Two cousins: a health **FSA** (flexible spending arrangement) is an employer plan funded mostly from salary, limited to $3,400 for 2026 and $3,500 for 2027, and mostly use-it-or-lose-it; the plan may allow a grace period of up to two and a half months, or a carryover of up to $680 ($700 for 2027). An **HRA** (health reimbursement arrangement) is funded only by the employer, with no federal limit on a standard HRA. Both stay with the employer. A general-purpose FSA or HRA blocks HSA contributions; a limited-purpose one, such as dental and vision only, does not.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "p": "Changes from the 2025 federal tax law (Public Law 119-21, signed July 4, 2025), as IRS Notice 2026-5 explains them, as of December 2026: bronze and catastrophic plans available as individual coverage through a marketplace count as HDHPs for months from January 2026, so more people with marketplace plans may open an HSA; a direct primary care arrangement, a fixed monthly fee for primary care only, no longer blocks contributions if the fee is at most $150 a month for one person or $300 for more (the amounts for both 2026 and 2027), and the HSA may pay that fee; and the rule that lets an HDHP cover telehealth before the deductible is now permanent, for plan years beginning after December 31, 2024. This is general information, not legal or tax advice.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "p": "How an HSA company earns: the member owns the money, but a custodian must hold it. HealthEquity says it is the largest HSA provider by number of accounts; on January 31, 2026 it had 10.6 million HSAs holding $36.5 billion. In its year to that date it earned $485.0 million of service revenue (fees from employers, partners and members for running the accounts, plus revenue on invested balances), $636.8 million of custodial revenue (earnings on members' HSA cash held by partner insurers, banks and credit unions) and $191.6 million of interchange (fees merchants pay when members use the HSA card). Optum Financial, with Optum Bank, had nearly 26 million consumer accounts and more than $27 billion under management at the end of 2025; UnitedHealth says it charges fees and earns investment and interest income, and Optum Bank held $13.9 billion of HSA deposits.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "The Optum posting (#47) named Optum Financial's payment products, but it has closed, so you can skip this. It still helps in any healthcare interview, and with your own job offers: an employer HSA deposit is part of pay, as Negotiating and comparing offers explains in its topic Comparing offers on one page.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "p": "For data or AI work at an HSA company, the data is accounts, contributions against limits, card swipes, reimbursement claims, and cash against invested balances. Someone who knows the limit rules can spot an over-contribution, and someone who knows the revenue mix knows why interest rates move the business.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Step 1: Check eligibility month by month: an HDHP on the first of the month, no disqualifying coverage, no Medicare, not a dependent.",
     "Step 2: Take the limit for the coverage type, self-only or family, and reduce it for months you were not eligible, unless the last-month rule applies.",
     "Step 3: Subtract employer deposits, and add $1,000 if you are 55 or older by the end of the year.",
     "Step 4: Keep receipts: a tax-free withdrawal needs a qualified medical cost incurred after the HSA was opened."
    ],
    "tier": "skip"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, one year of HSA deposits",
    "p": "In 2026 an employee, age 40, has self-only HDHP coverage all year. The employer deposits $1,000. The employee is in the 22% federal income tax bracket and puts in the rest of the limit through payroll.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Item",
      "Amount",
      "How"
     ],
     "rows": [
      [
       "2026 self-only limit",
       "$4,400",
       "Rev. Proc. 2025-19"
      ],
      [
       "Employer deposit",
       "$1,000",
       "Counts toward the limit"
      ],
      [
       "Room left for the employee",
       "$3,400",
       "$4,400 minus $1,000"
      ],
      [
       "Federal income tax saved",
       "$748.00",
       "22% of $3,400"
      ],
      [
       "Social Security and Medicare tax saved",
       "$260.10",
       "7.65% of $3,400"
      ]
     ]
    },
    "tier": "skip"
   },
   {
    "part": "deep",
    "ol": [
     "Room left: $4,400 minus $1,000 = $3,400.",
     "Income tax saved: 0.22 × $3,400 = $748.00.",
     "Payroll tax saved: 0.0765 × $3,400 = $260.10 (6.2% Social Security plus 1.45% Medicare).",
     "Total federal tax saved this year: $748.00 + $260.10 = $1,008.10."
    ],
    "tier": "skip"
   },
   {
    "part": "deep",
    "p": "**Result:** The employee can add $3,400 and saves about $1,008 in federal taxes this year, before any state tax and before tax-free growth. At 55 or older, they could add $1,000 more.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Forgetting that employer deposits use up the same limit.",
     "Contributing after enrolling in Medicare.",
     "Treating an FSA balance as if it moves with you.",
     "Reading an HSA company's revenue as mostly fees: the largest part is earnings on cash, which move with interest rates."
    ],
    "tier": "skip"
   }
  ],
  "check": [
   {
    "q": "How does an HSA differ from a health FSA?",
    "a": "An FSA is the employer's plan, mostly use-it-or-lose-it and capped at $3,400 for 2026; an HSA balance rolls over and moves with you."
   },
   {
    "q": "What happens to an HSA withdrawal that is not for medical costs?",
    "a": "It is taxed as income plus a 20% additional tax, unless made after age 65, disability or death."
   },
   {
    "q": "How large may a direct primary care fee be without blocking HSA contributions?",
    "a": "At most $150 a month for one person or $300 for more, for both 2026 and 2027, and the HSA may pay the fee."
   }
  ],
  "sources": [
   {
    "title": "IRS: Rev. Proc. 2025-19 (2026 HSA and HDHP amounts) (2025 (Internal Revenue Bulletin 2025-18), read 2026-12-23)",
    "url": "https://www.irs.gov/pub/irs-drop/rp-25-19.pdf",
    "why": "2026 HSA limits of $4,400 and $8,750; HDHP minimum deductibles of $1,700 and $3,400; out-of-pocket maximums of $8,500 and $17,000."
   },
   {
    "title": "IRS: Rev. Proc. 2026-24 (2027 HSA and HDHP amounts) (2026, read 2026-12-23)",
    "url": "https://www.irs.gov/pub/irs-drop/rp-26-24.pdf",
    "why": "2027 HSA limits of $4,500 and $9,000; HDHP minimum deductibles of $1,750 and $3,500; out-of-pocket maximums of $8,700 and $17,400; direct primary care fee limit of $150 and $300 a month."
   },
   {
    "title": "IRS: Notice 2026-5, HSAs under Public Law 119-21 (undated notice (comments were due 2026-03-06), read 2026-12-23)",
    "url": "https://www.irs.gov/pub/irs-drop/n-26-05.pdf",
    "why": "Bronze and catastrophic plans available through a marketplace are HDHPs for months after December 31, 2025; direct primary care arrangements up to $150 or $300 a month; permanent telehealth relief for plan years beginning after December 31, 2024."
   },
   {
    "title": "IRS: Publication 969 (2025), HSAs and other tax-favored health plans (page reviewed 2026-04-30, read 2026-12-23)",
    "url": "https://www.irs.gov/publications/p969",
    "why": "Eligibility; the last-month rule and testing period; the $1,000 additional contribution at 55; tax treatment and the 20% additional tax; employer deposits not generally subject to employment taxes; FSA grace period and carryover; HRAs funded only by employers; limited-purpose FSAs and HRAs."
   },
   {
    "title": "IRS: Rev. Proc. 2025-32 (2026 inflation adjustments) (2025, read 2026-12-23)",
    "url": "https://www.irs.gov/pub/irs-drop/rp-25-32.pdf",
    "why": "2026 health FSA limit of $3,400 and carryover of up to $680."
   },
   {
    "title": "IRS: Topic no. 751, Social Security and Medicare withholding rates (page reviewed 2026-12-17, read 2026-12-23)",
    "url": "https://www.irs.gov/taxtopics/tc751",
    "why": "Employee rates of 6.2% for Social Security and 1.45% for Medicare."
   },
   {
    "title": "HealthEquity: Form 10-K for the year ended January 31, 2026 (2026-03-17, read 2026-12-23)",
    "url": "https://www.sec.gov/Archives/edgar/data/1428336/000142833626000010/hqy-20260131.htm",
    "why": "Service $485.0 million, custodial $636.8 million and interchange $191.6 million of $1,313.4 million revenue; 10.6 million HSAs and $36.5 billion of HSA assets; custodial revenue comes mainly from HSA cash held by insurance company and depository partners; largest HSA provider by accounts (citing a June 2025 industry report)."
   },
   {
    "title": "UnitedHealth Group: Form 10-K for 2025 (auditor's report dated 2026-03-02, read 2026-12-23)",
    "url": "https://www.unitedhealthgroup.com/content/dam/UHG/PDF/investors/2025/UNH-Q4-2025-Form-10-K.pdf",
    "why": "Optum Financial with Optum Bank: nearly 26 million consumer accounts and more than $27 billion under management at December 31, 2025; it charges fees and earns investment and interest income; $13.9 billion of HSA deposits; moved to Optum Insight on January 1, 2026."
   },
   {
    "title": "IRS: Rev. Proc. 2026-35 (2027 inflation adjustments) (2026, read 2026-12-23)",
    "url": "https://www.irs.gov/pub/irs-drop/rp-26-35.pdf",
    "why": "2027 health FSA limit of $3,500 and carryover of up to $700."
   }
  ]
 },
 {
  "id": "ghr-ltc-data",
  "title": "Nursing home data: census, MDS assessments and PDPM billing",
  "roles": [
   "analyst"
  ],
  "topics": [
   "health-claims"
  ],
  "imp": {
   "analyst": "more"
  },
  "order": 80.11,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-ltc-data",
  "sub": "Read skilled nursing data the way a database analyst meets it: residents, daily census, MDS assessments and the codes that set Medicare pay.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "Our customers are skilled nursing facilities. What do census, MDS assessments and PDPM mean in their data?",
    "p": "Census is how many residents are in a facility on a day, counted from entry and discharge records. Every resident in a certified bed gets MDS 3.0 assessments on a fixed schedule, and for a Medicare Part A stay the 5-Day assessment sets the daily pay under PDPM through a five-character HIPPS code. In the data I watch for late assessments, which cut pay to a default rate, and missing discharges, which inflate the census.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "**Census**: how many residents are in the building on a day; CMS counts a resident from the entry date until a discharge or death record, or until 150 days pass with no assessment.",
     "**MDS 3.0** (Minimum Data Set): the federal resident assessment, required for every resident in a Medicare- or Medicaid-certified bed whatever the payer, and sent to CMS's iQIES system.",
     "Deadlines run from the **assessment reference date (ARD)**, the last day of the look-back period: most assessments are completed within 14 days of the ARD and submitted within 14 days after that (comprehensive ones, after the care plan date), and quarterly ones are at most 92 days apart.",
     "**PDPM** (since October 1, 2019): the 5-Day assessment, with its ARD on day 1 to 8 of the Part A stay, puts the patient in groups for PT, OT, SLP, nursing and NTA (non-therapy ancillaries), plus a non-case-mix part.",
     "The **HIPPS code** on the claim has five characters: the PT/OT, SLP, nursing and NTA groups, then the assessment type; late days bill the default code ZZZZZ."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for PointClickCare, Database Analyst, Data Operations (SQL Server) (#157): the posting says the team keeps skilled nursing and senior living customers' data accurate and prefers long-term or post-acute care data; the card's More important list sends you to healthcare data for this, every Database Analyst report it found includes a SQL test written from database diagrams, and its gap list says to learn resident, census, MDS and PDPM.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**What is the variable per diem adjustment?** PT and OT fall 2 percentage points every 7 days after day 20, to 0.76 by days 98 to 100; NTA pays triple on days 1 to 3.",
     "**What do non-therapy ancillaries cover?** Costs other than therapy, such as drugs and supplies; the NTA group comes from a score of conditions and services on the MDS.",
     "**Why does a missing discharge record matter?** CMS keeps the resident in the census until a discharge or death record or 150 days without an assessment, so staffing per resident looks worse than it is.",
     "**What does an Interim Payment Assessment do?** It is optional and changes the payment groups from its ARD onward; it does not restart the variable per diem schedule.",
     "**How does the census reach staffing ratings?** CMS divides Payroll-Based Journal (PBJ) nurse hours by the MDS census, both summed over the quarter, to get hours per resident day."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying a late 5-Day assessment loses days at the end of the stay. CMS bills the default rate for the first days: an ARD on day 11 is 3 days late, billed at default for days 1 to 3.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Counting a resident on the discharge date. CMS's census counts a resident from the entry date up to, but not including, the discharge date.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying the HIPPS code has one character per PDPM component. PT and OT share the first character, and the fifth shows the assessment type.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Treating senior living data like nursing home data. Assisted living residents have no MDS, so there are no PDPM groups or MDS census for them.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "Care settings: a **skilled nursing facility (SNF)** gives nursing and rehab care and is certified by Medicare; a nursing home certified by Medicaid is a nursing facility (NF), and many buildings are both (42 CFR 483.5). Medicare Part A covers up to 100 days of SNF care in a benefit period for a patient who needs skilled care. **Senior living**, such as independent living and assisted living, is housing with services, licensed by states and not a certified SNF or NF, so the federal MDS rules do not reach it. PointClickCare sells its electronic health record (EHR) to both kinds of customer, and its Data Operations team keeps both kinds of data accurate.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Residents and census**: a resident is a person living in the facility, and a stay runs from entry to discharge. **Census** is how many residents are in the building on a day. CMS computes a daily census for every nursing home from MDS records: a resident counts from the entry date; a discharge assessment or death record ends the count on that date; a later entry starts a new count; and a resident with no assessment for 150 days is assumed gone from day 150, because assessments are due at least quarterly (Five-Star Technical Users' Guide, September 2026). CMS publishes the result as `MDScensus` in its Payroll-Based Journal (PBJ) daily staffing files and divides nurse hours by it to rate staffing. CMS links each resident's records by a resident internal ID that iQIES assigns from state, facility, Social Security number, name, birth date and gender, so a typo in those items can split one person into two.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**MDS 3.0**: the Minimum Data Set is the core of the federal Resident Assessment Instrument (RAI). Nursing homes must submit MDS records for every resident in a Medicare- or Medicaid-certified bed, whatever the payer, to iQIES (the Internet Quality Improvement and Evaluation System). Its sections run from A (identification) to Q (participation in assessment), then V (care area summary), X (corrections) and Z (assessment administration, which holds the HIPPS code). Examples: C cognitive patterns, D mood, GG functional abilities, I active diagnoses, K swallowing and nutrition, M skin, N medications and O special treatments. Besides assessments there are tracking records for entry and for death in the facility. The manual in force is version 1.20.11, effective October 1, 2026; draft item sets v1.21.1, for October 1, 2027, were posted October 2, 2026 (as of December 2026).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "When assessments are due: the **assessment reference date (ARD)** is the last day of the look-back period, which is usually 7 days. For all residents (OBRA assessments, named for the Omnibus Budget Reconciliation Act that requires them): admission by day 14 of the stay; quarterly, no more than 92 days after the last assessment's ARD; a comprehensive annual one no more than 366 days after the last; plus significant change and discharge assessments. Most must be completed within 14 days after the ARD (the admission assessment by day 14 of the stay) and submitted within 14 days after completion, or after the care plan is completed for comprehensive ones. For a Medicare Part A stay (PPS assessments): the 5-Day, with its ARD on days 1 to 8, sets payment for the whole stay; an optional Interim Payment Assessment (IPA) can change it from its own ARD; and a Part A PPS discharge assessment closes the Part A stay.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**PDPM**: since October 1, 2019, Medicare Part A pays SNF days by the Patient Driven Payment Model, which replaced the older RUG-IV model. CMS software reads the 5-Day assessment and puts the patient in one group for each of five case-mix adjusted components: physical therapy (PT), occupational therapy (OT), speech-language pathology (SLP), nursing, and non-therapy ancillaries (NTA, such as drugs and supplies). The daily rate is the sum of the five component rates and a non-case-mix part. Two parts change over the stay through the **variable per diem adjustment**: PT and OT fall 2 percentage points every 7 days after day 20, from 1.00 to 0.76 by days 98 to 100, and NTA is paid at 3 times its rate on days 1 to 3, then at 1.00.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**HIPPS code**: the five-character billing code on the SNF claim. Character 1 is the PT and OT group (16 groups, A to P, from the clinical category and the Section GG function score). Character 2 is the SLP group (12 groups, A to L). Character 3 is the nursing group (25 groups). Character 4 is the NTA group (6 groups, A to F, from the NTA score). Character 5 is the assessment indicator: 1 for a 5-Day, 0 for an IPA. For example, a made-up patient in PT/OT group TC (major joint replacement or spinal surgery, function score 10 to 23), SLP group SA, nursing group LBC1 and NTA group ND, on a 5-Day assessment, bills CAKD1. CMS checks the code when the MDS is submitted, and the facility must bill the checked code. When an assessment is late, the facility bills the default code ZZZZZ, paid at the lowest group in each component, for the days it was late (42 CFR 413.343). This is general information, not billing advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "PointClickCare's Data Operations team moves and fixes this data for skilled nursing and senior living customers. An import that drops discharge records inflates the census; a wrong diagnosis or function item changes a payment group; a wrong ARD turns paid days into default days. The SQL test is written from database diagrams, so knowing what a resident, a stay, an assessment and a census day are lets you read the diagram fast.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The posting prefers long-term and post-acute care data, and your CV has none, so a few exact words (census, ARD, 5-Day, HIPPS, default rate) show that you learn a field quickly.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Step 1: Picture the tables: Resident (one person), Stay (entry date to discharge date), Assessment (type, ARD, completion date, submission date, HIPPS code), and Payer by date range. Real schemas differ, so ask for the diagram.",
     "Step 2: Census by day: join a calendar table to stays where `s.EntryDate <= c.CalendarDate AND (s.DischargeDate > c.CalendarDate OR s.DischargeDate IS NULL)`, then count per day.",
     "Step 3: Late checks: a 5-Day ARD after day 8 of the Part A stay; completion more than 14 days after the ARD; submission more than 14 days after completion (for comprehensive ones, after the care plan date).",
     "Step 4: Missing checks: a Part A stay with no 5-Day; a resident with no assessment for more than 92 days; a resident with no recent records but no discharge.",
     "Step 5: Reconcile your census with the facility's own report and with CMS's `MDScensus` for the same days, and explain every gap.",
     "Step 6: Before any fix, back up the rows and log the change, because these records drive payment and public quality ratings."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, census on one day, and a late 5-Day assessment",
    "p": "Five residents of one facility on December 10, 2026 (made-up records). The facility's own system still shows R5 as in the building.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Resident",
      "Entry",
      "Discharge or last record",
      "Counted on Dec 10?"
     ],
     "rows": [
      [
       "R1",
       "2026-11-02",
       "None",
       "Yes"
      ],
      [
       "R2",
       "2026-12-10",
       "None",
       "Yes: the entry day counts"
      ],
      [
       "R3",
       "2026-11-20",
       "Discharged 2026-12-10",
       "No: the count stops on the discharge date"
      ],
      [
       "R4",
       "2026-12-01",
       "Discharged 2026-12-20",
       "Yes"
      ],
      [
       "R5",
       "2026-05-15",
       "Last assessment 2026-06-01, no discharge",
       "No: 150 days with no assessment ran out on 2026-10-29"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "CMS-style census on December 10: R1, R2 and R4, so 3.",
     "The facility's system says 4, because R5 has no discharge record. Find out whether R5 left (add the missing discharge) or is still there (then a quarterly assessment is months overdue).",
     "Late assessment: R4's Part A stay began December 1, so day 1 is December 1 and the 5-Day ARD window is December 1 to 8. The ARD was set on December 11, day 11, which is 11 minus 8 = 3 days late.",
     "CMS's rule: bill the default code ZZZZZ for days 1 to 3, then the HIPPS code from the late 5-Day for the rest of the stay; the variable per diem schedule still starts on day 1."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** The census is 3, not 4, and R4's claim needs 3 default days. Both answers come from dates alone, so a database analyst who checks entry, discharge and ARD dates catches them before the facility bills.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Counting census with `BETWEEN EntryDate AND DischargeDate`, which also counts the discharge day.",
     "Joining assessments to stays on resident ID alone, so a readmitted resident's old 5-Day lands on the new stay.",
     "Treating the ARD, the completion date and the submission date as one date; each has its own deadline.",
     "Changing diagnosis or function items in a data fix without knowing they set the HIPPS code."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "How does CMS link one resident's records, and what can go wrong?",
    "a": "By a resident internal ID that iQIES assigns from state, facility, Social Security number, name, birth date and gender; a typo can split one person in two."
   },
   {
    "q": "When are OBRA quarterly and annual assessments due?",
    "a": "A quarterly ARD no more than 92 days after the last assessment's ARD; a comprehensive annual one no more than 366 days after the last."
   },
   {
    "q": "Which three dates on an assessment each have a deadline?",
    "a": "The ARD, the completion date (within 14 days after the ARD for most) and the submission date (within 14 days after completion, or after the care plan for comprehensive ones)."
   }
  ],
  "sources": [
   {
    "title": "CMS: MDS 3.0 RAI User's Manual, version 1.20.11 (October 2026 (effective 2026-10-01), read 2026-12-23)",
    "url": "https://www.cms.gov/files/document/final-mds-3-0-rai-manual-v1-20-11-october-2026.pdf",
    "why": "MDS required for all residents in certified beds; sections; the ARD and 7-day look-back; OBRA and PPS schedules with the 14, 92 and 366 day limits; the 5-Day window of days 1 to 8; PDPM components and the per diem formula; HIPPS characters and the assessment indicator; the default code and the day 11 example; the 100-day Part A benefit."
   },
   {
    "title": "CMS: MDS 3.0 Resident Assessment Instrument manual page (page modified 2026-12-01, read 2026-12-23)",
    "url": "https://www.cms.gov/medicare/quality/nursing-home-improvement/resident-assessment-instrument-manual",
    "why": "Version 1.20.11 effective October 1, 2026; draft item sets v1.21.1 posted October 2, 2026 for October 1, 2027."
   },
   {
    "title": "CMS: Patient Driven Payment Model (page modified 2026-10-06, read 2026-12-23)",
    "url": "https://www.cms.gov/medicare/payment/prospective-payment-systems/skilled-nursing-facility-snf/patient-driven-model",
    "why": "PDPM is used under the SNF PPS from October 1, 2019; fact sheets and the FY 2027 ICD-10 mapping."
   },
   {
    "title": "CMS: PDPM fact sheet, variable per diem adjustment (2019-02-14 (older source; the same factors are in the October 2026 manual), read 2026-12-23)",
    "url": "https://www.cms.gov/medicare/medicare-fee-for-service-payment/snfpps/downloads/pdpm_fact_sheet_vpd_v3_508.pdf",
    "why": "PT and OT factors from 1.00 on days 1 to 20 down to 0.76 on days 98 to 100; NTA factor 3.0 on days 1 to 3."
   },
   {
    "title": "CMS: Nursing Home Five-Star Quality Rating System, Technical Users' Guide (September 2026, read 2026-12-23)",
    "url": "https://www.cms.gov/medicare/provider-enrollment-and-certification/certificationandcomplianc/downloads/usersguide.pdf",
    "why": "How CMS builds the daily resident census from MDS records, the 150-day rule, the resident internal ID, and hours per resident day from PBJ hours and census."
   },
   {
    "title": "CMS: Payroll Based Journal Daily Nurse Staffing (data and dictionary) (second quarter 2026 file, updated 2026-10-28, read 2026-12-23)",
    "url": "https://data.cms.gov/quality-of-care/payroll-based-journal-daily-nurse-staffing",
    "why": "The field MDScensus, 'Resident Census from MDS', by facility and day."
   },
   {
    "title": "eCFR: 42 CFR 483.5, definitions (long-term care facilities) (as of 2026-12-15)",
    "url": "https://www.ecfr.gov/current/title-42/section-483.5",
    "why": "A facility is a Medicare skilled nursing facility or a Medicaid nursing facility."
   },
   {
    "title": "PointClickCare: Database Analyst, Data Operations (SQL Server) posting (created 2026-12-22, read 2026-12-23 through the saved copy)",
    "url": "https://jobs.lever.co/pointclickcare/e4bde500-bef3-4e53-a52e-f4caf5e1b754",
    "why": "The team keeps skilled nursing and senior living customers' data accurate; healthcare data in long-term or post-acute care is preferred."
   }
  ]
 },
 {
  "id": "ghr-fraud-types",
  "title": "Identity fraud types: how each shows up in an application",
  "roles": [
   "analyst",
   "support"
  ],
  "topics": [
   "fraud"
  ],
  "imp": {
   "analyst": "more",
   "support": "less"
  },
  "order": 80.12,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-fraud-types",
  "sub": "Tell stolen, synthetic, first-party and takeover fraud apart from the data in one application, and spot the insurance versions.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "What are the main kinds of identity fraud, and how does each one show up in an application?",
    "p": "I sort identity fraud with two questions: is the identity real, and is the applicant that person? A synthetic identity fails the first: its name, date of birth and Social Security number don't belong to one real person. Identity theft fails the second, and shows mostly in a phone, email or IP address that isn't the victim's. First-party fraud passes both: people lie about money or intent, so it shows later, in payments.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "**Third-party fraud** uses an identity that isn't the applicant's, as in **identity theft**. A **synthetic identity**, a name, date of birth and Social Security number (SSN) that don't all belong to one real person, can be either kind, and most are first-party (SentiLink).",
     "**First-party fraud** uses the applicant's own identity with false details or no plan to repay, as in a **bust-out**, which builds a good record and then maxes out every line.",
     "Each kind leaves a different trace: identity theft in a phone, email or IP address that isn't the victim's, a synthetic identity in an SSN that doesn't fit the name and date of birth, and first-party fraud in later payments.",
     "**Account takeover** comes after onboarding: someone else takes control of a real customer's account, so look for a new phone, email or device followed by a fast payout.",
     "Insurers also see **rate evasion**, a false garaging address or a missing driver that lowers the premium, and claims fraud, such as a loss moved to after the policy began."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for SentiLink, Fraud Intelligence Analyst, Insurance (#135): the posting's first duty is to investigate and label fraud cases at scale, and the card's hiring manager round (More important) lists telling a synthetic identity from a real person with a thin credit file as a likely question, inferred from the posting. More important for Affirm, Analyst, Risk and Analytics (#87): the card's hiring manager round (More important) lists synthetic identity, account takeover and first-party fraud against credit loss as likely questions, inferred from the posting. Less important for Socure, Data Scientist II, Client Analysis (#77): the posting strongly prefers fraud and identity experience, but no round is known to test fraud types. Less important for Sardine, IT Helpdesk Technician (#168): device and behavior signals are Sardine's product, but no round is known to test them.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**How do you tell a synthetic identity from a real person with a thin credit file?** Both look new, but a real thin file's SSN fits the name and date of birth; a synthetic one's SSN is linked to other names, with little footprint outside credit.",
     "**Why is first-party fraud the hardest to label?** The identity is real, so no data check fails; only behavior over time shows it, and SentiLink notes there is no industry-wide definition (September 2026).",
     "**Which is more common, identity theft or first-party fraud?** Identity theft at the application: 6.12% against 2.00%, SentiLink's mean rates for the first half of 2026. First-party among funded accounts: about 5 times identity theft and synthetic together.",
     "**What is credit washing?** Maxing out credit and then falsely claiming identity theft, so that the late accounts come off the credit report.",
     "**Where does an insurer check identity?** Mainly before the policy takes effect, and at policy changes and claims: policies bought with stolen or synthetic identities often feed staged auto or false life claims (Socure, June 2026)."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Calling an SSN issued in adulthood proof of a synthetic identity. People who came to the US as adults get SSNs late, so it is a reason to look further.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Expecting a victim to report synthetic fraud. Often nobody complains, so unless someone labels it, it gets booked as a credit loss; the OCC says synthetic fraud blurs the line between first-party and third-party fraud.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Looking for first-party fraud only at the application. The identity checks pass; it shows in the first payments, in loans stacked across lenders, or in a bust-out months later.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Treating account takeover as an onboarding problem. The real customer opened the account, so the defense sits at login, at changes to the phone, email or payout account, and at the first payout after a change.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "**Identity fraud** is fraud that uses an identity to get an account, a loan or an insurance policy. There is no single industry definition: the OCC (the Office of the Comptroller of the Currency, which supervises national banks) says none exists for synthetic fraud, and SentiLink says none exists for first-party fraud. A working split asks two questions, the same two parts Affirm gives for its own identity check: is the identity real, and is the applicant that person?",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Third-party fraud** uses an identity that isn't the applicant's. In **identity theft**, a fraudster uses a real person's name, date of birth and SSN (Social Security number), and the victim may report it later. SentiLink's subtypes include data stolen from a stranger, a relative's identity (friendly fraud), an inmate's identity, and **assumed identity abuse**, using the US identity of an immigrant who has left the country.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "A **synthetic identity** is a name, date of birth and SSN that don't all belong to one real person. Most synthetic applications use the fraudster's own name and date of birth with an SSN that isn't theirs: SentiLink calls this first-party synthetic, and it was 93% of high-risk synthetic applications in the first half of 2026. A synthetic identity can build a credit file and pay on time for months before it busts out, which is why the OCC says it blurs the line between first-party and third-party fraud.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**First-party fraud** uses the applicant's own real identity; the lie is about income, work or intent. SentiLink names bust-outs; credit washing, maxing out and then falsely claiming identity theft so the late accounts come off the report; loan stacking, several auto loans at once before the credit reports catch up; and piggybacking, buying aged tradelines (old accounts on other people's credit reports) to lift a score.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Account takeover** happens after onboarding: someone else gets control of a real customer's account, often with a stolen password, a SIM swap (moving the victim's phone number to the fraudster's SIM card) or a reset of the email or phone on file. NIST's identity proofing rules (August 2025) list SIM swap checks and device and account age among the fraud checks a service should consider.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Insurers see the same identity fraud plus their own kinds. **Application fraud** at a carrier includes **rate evasion**: misstating where a car is garaged (kept overnight) or who drives it, to get a lower premium. New York's Department of Financial Services has insurers report each year how many insureds misrepresented where their cars are garaged or driven, and the premium lost. Many of New Jersey's 2026 fraud penalties are for an undisclosed licensed driver in the household, a false garaging address, or a claim with a moved loss date: on August 4, 2026, it fined a policyholder $3,500 for saying a loss happened in the evening when it happened earlier that day, before the coverage was bought. Socure adds that stolen and synthetic identities buy policies that sit until a staged auto claim or a false life claim.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "SentiLink's Fraud Intelligence Analyst, Insurance posting starts with investigating and labeling fraud cases at scale, then sizing new patterns and writing narratives for partners. Every label is one of these kinds, so the first skill is putting an application in the right one and saying why.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Affirm's risk analytics role works on identity and fraud conversion: approving more good customers while stopping fraud. Each kind needs a different control: data checks stop synthetic identities, phone and device checks stop identity theft, and first-party fraud needs payment monitoring and careful credit limits.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Socure's client analysts explain how a fraud score performs on a client's own data, and a client's mix of kinds changes what a good result looks like. At Sardine, device and behavior signals are the product, and they matter most for identity theft and account takeover.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Check the core identity. Do the name, date of birth and SSN belong together in SSA (Social Security Administration) or credit bureau data? If not, think synthetic. The SSN digits alone don't help: SSA has assigned numbers at random since June 25, 2011, so the first digits no longer show a state. In SentiLink's report on the first half of 2026, 75.1% of synthetic flags were a sign that the person has a different SSN that fits them better.",
     "Check the contact data. Are the phone, email and address the applicant's own, and how long have they been tied to that person? A real, consistent identity with someone else's phone or a days-old email points to identity theft. In SentiLink's report on the first half of 2026, the top reasons behind identity theft flags were a phone that wasn't the applicant's (20.8%) and unusual phone geography (19.8%).",
     "Check the device and network. Does the IP address fit the home address? Has the device been seen on other applications? SentiLink warns that residential proxies, which route traffic through real home devices, can make a fraudster look local, so a clean IP address is weak proof.",
     "Check the links and the timing. How many other applications share this phone, email, address, device or SSN, and how fast did they come? A **velocity check** counts them in a time window, such as 30 days.",
     "If every element is the applicant's own, look at the financial story: stated income against other data, several new loans in a few days, and later the first payments. That is where first-party fraud shows.",
     "For an existing account, look at changes: a new phone, email or device, a password reset, then a payout to a new bank account. That pattern is account takeover.",
     "At an insurer, compare the garaging address with the other addresses in the file, look for licensed drivers in the household who are not listed, and compare the date of any claim with the policy start date."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, sizing each kind in 100,000 applications",
    "p": "SentiLink's report on the first half of 2026 covers more than 170 million applications. Its mean rates across partners were 6.12% for identity theft, 0.62% for synthetic fraud and 2.00% for first-party fraud. These are estimated attempts, not losses, and most were stopped. Apply them to a lender with 100,000 applications a month.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Kind",
      "Mean rate, first half of 2026",
      "Of 100,000 applications",
      "Where it shows"
     ],
     "rows": [
      [
       "Identity theft",
       "6.12%",
       "6,120",
       "Phone, email and IP that aren't the victim's"
      ],
      [
       "Synthetic",
       "0.62%",
       "620",
       "An SSN that doesn't fit the name and date of birth"
      ],
      [
       "First-party",
       "2.00%",
       "2,000",
       "Later: payments, stacked loans, a bust-out"
      ],
      [
       "All three, at most",
       "8.74%",
       "8,740",
       "Checks at the application and after it"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Multiply each rate by 100,000: 0.0612 × 100,000 = 6,120; 0.0062 × 100,000 = 620; 0.0200 × 100,000 = 2,000.",
     "Add them: 6,120 + 620 + 2,000 = 8,740 applications, or 8.74%. That is a ceiling, because an application that is two kinds at once counts twice.",
     "Now look past the application. In SentiLink's retro studies with more than a dozen banks, auto lenders and telecoms, 2.89% of funded accounts scored high-risk for first-party fraud, about 5 times as many as identity theft and synthetic together, and SentiLink says they held 72% of preventable identity fraud losses (its own figures, September 2026)."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** Identity theft is the biggest group at the door, but first-party fraud is the biggest group on the books, because data checks stop many stolen and synthetic identities and cannot stop a real person using a real identity. So a lender needs checks at the application and a watch on early payments. The rates are means across partners, so a single lender's mix can differ a lot: measure your own.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Using one fraud label for everything. A model trained on identity theft and first-party fraud mixed together learns neither well, because their signals differ.",
     "Reading a vendor's fraud rates as losses. SentiLink's rates are estimated attempts, and most were stopped.",
     "Trusting a local IP address. Residential proxies make a remote fraudster look local.",
     "Declining every late-issued SSN or ITIN (the IRS taxpayer number for people who can't get an SSN). That rejects many real immigrants, and SentiLink found no extra identity theft risk in ITIN applications in 2025 or the first half of 2026."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "Which control fits each kind of identity fraud?",
    "a": "Data checks stop synthetic identities, phone and device checks stop identity theft, and first-party fraud needs payment monitoring and careful credit limits."
   },
   {
    "q": "Why is a clean, local IP address weak proof that an applicant is genuine?",
    "a": "Residential proxies route traffic through real home devices, so a remote fraudster can look local."
   },
   {
    "q": "In SentiLink's data, what do most synthetic applications look like?",
    "a": "The fraudster's own name and date of birth with an SSN that isn't theirs: first-party synthetic, 93% of high-risk synthetic applications in the first half of 2026."
   }
  ],
  "sources": [
   {
    "title": "SentiLink: The SentiLink Fraud Report, Identity Fraud Rates and Trends, 1H 2026 (2026-08-17 (file date))",
    "url": "https://insight.sentilink.com/hubfs/Collateral/SentiLink_Fraud_Report_1H_2026.pdf",
    "why": "Mean rates 6.12%, 0.62% and 2.00%; more than 170 million applications; rates are estimated attempts; top identity theft and synthetic signals; 93% first-party synthetic; definitions; residential proxies; no extra risk with ITINs."
   },
   {
    "title": "SentiLink: First-party fraud: what is it and how do you stop it? (2026-09-14 (byline))",
    "url": "https://www.sentilink.com/resources/blog/first-party-fraud-what-is-it-and-how-do-you-stop-it",
    "why": "First-party fraud kinds (bust-out, credit washing, loan stacking, piggybacking); no industry definition; 2.89% of funded accounts, about 5 to 1, 72% of preventable losses (vendor figures)."
   },
   {
    "title": "SentiLink: What a fraud factory looks like (2026-09-14 (byline))",
    "url": "https://www.sentilink.com/resources/blog/what-a-fraud-factory-looks-like",
    "why": "Burbank mailbox case: comparison with 10 nearby mailbox stores; SSNs issued years after birth in assumed identity abuse."
   },
   {
    "title": "OCC: Comptroller's Handbook, Credit Card Lending, Version 2.0 (April 2021 (file updated March 2025))",
    "url": "https://www.occ.treas.gov/publications-and-resources/publications/comptrollers-handbook/files/credit-card-lending/pub-ch-credit-card.pdf",
    "why": "No uniform definition of synthetic fraud; synthetic fraud blurs first-party and third-party fraud; bust-out described."
   },
   {
    "title": "SSA: POMS RM 10201.050, SSN assignment and card issuance (effective 2011-06-23, as of 2026-12-23)",
    "url": "https://secure.ssa.gov/apps10/poms.nsf/lnx/0110201050",
    "why": "SSNs assigned at random since June 25, 2011; area numbers no longer tied to states."
   },
   {
    "title": "NIST: SP 800-63A-4, Digital Identity Guidelines, Identity Proofing and Enrollment (August 2025 (final))",
    "url": "https://pages.nist.gov/800-63-4/sp800-63a.html",
    "why": "Fraud checks to consider include SIM swap detection and device and account tenure."
   },
   {
    "title": "Socure: Insurance identity verification, the carrier's defense against application fraud (2026-06-25)",
    "url": "https://www.socure.com/blog/insurance-identity-verification-the-carriers-defense-against-application-fraud",
    "why": "Stolen and synthetic identities buy policies that feed staged auto claims or false life payouts; checks at onboarding and again at policy changes and claims."
   },
   {
    "title": "New York DFS: Completing the Rate Evasion Form in the Annual SIU Report (as of 2026-12-23)",
    "url": "https://www.dfs.ny.gov/apps_and_licensing/insurance_companies/fraud_reporting_and_information/rate_evasion_form_instruct",
    "why": "Insurers report insureds who misrepresent where vehicles are garaged or driven to get lower premiums, and the premium lost; due February 15 each year."
   },
   {
    "title": "New Jersey DOBI: Bureau of Fraud Deterrence enforcement activity, 2026 (as of 2026-12-23)",
    "url": "https://www.nj.gov/dobi/division_insurance/bfd/enforcement2026.html",
    "why": "2026 civil penalties for undisclosed drivers, false garaging addresses and claims with moved loss dates; the $3,500 order of August 4, 2026."
   },
   {
    "title": "Affirm: Vital detail helps Affirm combat fraud, approve more buyers (undated (its sources are from 2019))",
    "url": "https://www.affirm.com/business/blog/vital-detail-helps-affirm-combat-fraud-approve-more-buyers",
    "why": "Identity verification in two parts: the identity is real, and the applicant is who they claim to be."
   }
  ]
 },
 {
  "id": "ghr-id-checks",
  "title": "Identity checks in an online application, and step-up verification",
  "roles": [
   "analyst",
   "data-ai",
   "support"
  ],
  "topics": [
   "fraud"
  ],
  "imp": {
   "analyst": "more",
   "data-ai": "more",
   "support": "less"
  },
  "order": 80.13,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-id-checks",
  "sub": "Place each identity check in a lender's application, say what each step costs in fees and lost applicants, and handle a sanctions screening alert.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "Where do identity checks sit in an online loan application, and when would you step up to a harder check?",
    "p": "Identity checks sit between the application form and the credit decision. Cheap checks run on everyone: do the name, date of birth and Social Security number belong together, is the phone theirs, is the device normal, and are they on a sanctions list? I step up only when a risk signal fires: to a one-time code, a photo ID with a selfie, or a person, because each step costs money and loses some good applicants.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "Treasury's identity rule for banks, the **Customer Identification Program**, asks for a name, date of birth, address and ID number before an account opens, and verification by documents, other methods or both within a reasonable time after it opens.",
     "**eCBSV**, the Social Security Administration's consent-based SSN check, says yes or no on whether a name, date of birth and SSN match its records, but it needs signed consent and doesn't prove the applicant is that person.",
     "**Document verification** compares a photo of a government ID with a selfie, and a **liveness check** tests that the selfie comes from a live person, not a photo, mask or injected video.",
     "**Step-up verification** adds a harder check only when a signal fires, because the good applicants who give up usually cost more than the fee.",
     "**Sanctions screening** compares every customer with OFAC's **SDN list**, and since fuzzy name matching raises many false positives, you compare the full entry before you block or reject a true match and report it within 10 business days."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for Affirm, Analyst, Risk and Analytics (#87): the card lists step-up verification among the hiring manager's likely questions, a funnel from application to identity check to approval to loan in the SQL round, and an A/B test of a new identity verification step in the case and take-home round, all inferred from the posting. More important for BJAK, Applied AI Engineer (#62): the card's technical interview (More important) lists designing an onboarding or KYC review agent first among its likely questions, inferred from the posting, and its missing list names sanctions screening. Less important for Socure, Data Scientist II, Client Analysis (#77): document verification is Socure's product and its card lists it as missing, but no round is known to test it. Less important for Sardine, IT Helpdesk Technician (#168): device and behavior signals are Sardine's product, but no round is known to test them.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**Are questions about old addresses a good step-up?** No. NIST's 2025 rules say knowledge-based verification shall not be used to verify identity; it may still serve as a fraud check.",
     "**Can a bank accept a mobile driver's license?** Yes, as of December 2026: the agencies' FAQs with SR 26-6 (September 8, 2026) say verifiable digital credentials, such as mobile driver's licenses, may be used to verify identity.",
     "**How do you test a new step-up rule?** As an A/B test: completion and approval rates as the main measures, fraud loss and first payment default as guardrails, read once the first payments are due.",
     "**What does OFAC's search tool score?** Only how alike the names are, from 0 to 100, using Jaro-Winkler and Soundex (one compares spelling, the other sound); ID numbers must match exactly.",
     "**Who confirms a sanctions match?** You do: OFAC says it does not confirm potential matches or false positives, so you compare identifiers, check licenses, then block or reject and report."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Treating an eCBSV match as proof that the applicant is the person. It shows only that the three data elements belong together.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Sending everyone to a document check to be safe. It costs fees and good applicants; step up only the risky slice and measure what each step catches.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Blocking on a high name score alone. A score measures name similarity; a different date of birth, nationality or ID number points to a false positive, so compare the full entry before you clear it, and document why.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Cutting alerts by loosening name matching. OFAC's 2019 compliance framework lists screening software faults, such as missing alternative spellings like Habana for Havana, among the causes of past violations.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "An online lender runs its identity checks between the form and the credit decision. A typical order, which each lender adapts: the applicant fills in the form, which some lenders prefill from a name and phone number; consent screens follow; data checks run on everyone; a decision engine passes the case, steps it up, declines it or sends it to a person; then come the credit decision, the loan and the first payments. Affirm has described its check in two parts: confirming that the identity is real, and that the applicant is who they claim to be.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Data checks** are the cheap first layer. Treasury's Customer Identification Program rule for banks asks for a name, date of birth, address and an ID number (for a US person, the taxpayer number) before the account opens. The bank then verifies within a reasonable time after opening, by documents, by other methods such as comparing with a consumer reporting agency or a public database, or both, and it must form a reasonable belief that it knows the customer's true identity. Lenders compare the data with credit bureau records and with consortium data, shared data from many companies that shows how an identity has been used elsewhere.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**eCBSV** (electronic Consent Based Social Security Number Verification) is the Social Security Administration's (SSA's) service for financial institutions and the companies that run checks for them. It answers yes or no on whether a name, date of birth and SSN match SSA's records, and flags a death record. It needs the person's written consent, by wet or electronic signature, which the user keeps for 5 years. SSA prices it by annual tier, from $5,100 for up to 10,000 checks to $5,878,125 for up to 200 million; that schedule took effect April 7, 2025, and SSA kept it for fiscal year 2026 (no newer schedule found as of December 2026). An answer of no also says which elements don't match (SSA notice, March 2026).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Document verification** checks a photo of a government ID, its format, security features and data, and whether its face matches a selfie. A **liveness check** tests that the selfie comes from a live person in front of the camera. NIST's identity proofing rules, SP 800-63A-4, final in August 2025, ask remote checks to resist presentation attacks (a photo, screen or mask held up to the camera) and injection attacks (fake video fed in through a virtual camera or an emulator). They set limits such as a false match rate of 1 in 10,000 or better and a false non-match rate of 1 in 100 or better, with no demographic group more than 25% worse. The rules bind federal agencies, and private firms use them as a benchmark.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Device and behavior signals** come from the browser or app: a device fingerprint (device traits that recognize the same phone or computer again), the IP address and its location, emulators, remote access tools and bots, and how the person types and moves. Sardine's device page lists remote access tools, bots, proxies and VPNs, and mismatches between location, IP and operating system. FinCEN's alert on deepfakes (November 13, 2024) adds red flags such as a third-party webcam plugin during a live check, and device or location data that doesn't fit the ID.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Step-up verification** adds a harder check only when a signal fires: a one-time code to the phone, a document and selfie check, or a person who reviews the case. NIST sets codes that confirm a phone or email during identity proofing at 6 digits or more, valid for 10 minutes by phone or text and 24 hours by email.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Sanctions screening** asks a different question: not whether people are who they say, but whether they are blocked. OFAC, the Treasury office that runs US sanctions, keeps the **SDN list** (Specially Designated Nationals and Blocked Persons): people and companies tied to targeted countries, plus terrorists, narcotics traffickers and others named under other programs. Their assets are blocked, and US persons generally may not deal with them. A company owned 50% or more by blocked persons is blocked too, even if it isn't listed (OFAC's 50 Percent Rule).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "Affirm's posting asks its risk analyst to raise identity and fraud conversion with experiments and tiered cutoffs. Its card's practice items include a SQL funnel from application to identity check to approval to loan and an A/B test of a new identity verification step, so you need to know where each check sits and what it costs.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "BJAK's posting names onboarding, KYC (know your customer) and risk review for its AI neobank app, and its card expects a KYC review agent design in the technical round. The agent's tools are these checks, and sanctions screening is the one with the strictest handling.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Socure sells these checks. Its self-serve price list (updated December 12, 2026) charges $0.80 for a document check, $0.90 with watchlist screening, $1.00 for identity, fraud and watchlist checks with a document step-up, and $1.30 with prefill. Sardine sells the device and behavior layer.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Lenders with consumer accounts must also run a written Identity Theft Prevention Program under the Red Flags Rule, built to detect and prevent identity theft, and limit its harm, when an account opens and on existing accounts.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Run the cheap checks on every application: the data match (name, date of birth, SSN, address), eCBSV where the lender uses it, phone and email ownership and age, device and IP, and sanctions screening.",
     "Score the risk and set bands: pass, step up, send to a person, decline. Pick the bands from a score band table, as in Score band tables and precision at a cutoff.",
     "Match the step to the signal. If the phone may not be the applicant's, send a one-time code to a number already on file or ask for a document check. If the SSN doesn't fit the identity, check it with eCBSV or send the case to a person: someone using a false SSN can still pass with a real driver's license. A sanctions alert always goes to a person.",
     "Measure each step: how many applicants get it, how many finish, how many pass, the fee, and the fraud found later in each group.",
     "Test a new step as an A/B test: approval and completion rates as the main measures, fraud loss and first payment default as guardrails, read once the first payments are due.",
     "Work a sanctions alert in OFAC's order. Check which list it is (other agencies' lists go to those agencies). Check what was hit: a listed name, a sanctioned country or government, or an unlisted target. Compare the full entry: name and aliases, date and place of birth, nationality, passport and ID numbers, address. If it still fits, check whether a license or exemption applies. Then block or reject, keep records and report to OFAC within 10 business days. Most alerts end at the comparison as false positives.",
     "Keep the records. Under the identity rule, the identifying data stays 5 years after the account closes, and the verification methods, results and how each mismatch was resolved stay 5 years after they are written down. OFAC's reporting rules have required 10 years since March 12, 2025 (as of December 2026)."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, a document check for everyone, or only the riskiest 5%",
    "p": "A lender gets 100,000 applications a month. Assume 1% are fraud (1,000) and 99,000 are good. Assume 20% of good applicants quit or fail when asked for a document and selfie check, and the check stops 90% of the fraudsters who reach it. A risk rule flags the riskiest 5% of applications, 5,000, and catches 60% of all fraud in them. These rates are assumptions to replace with your own; the price is Socure's self-serve document check, $0.80 before its $1,000 monthly credit (as of December 12, 2026).",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Policy",
      "Document check fees",
      "Good applicants lost",
      "Fraud stopped"
     ],
     "rows": [
      [
       "Everyone gets the check",
       "$80,000",
       "19,800",
       "900 of 1,000"
      ],
      [
       "Only the flagged 5%",
       "$4,000",
       "880",
       "540 of 1,000"
      ],
      [
       "Difference",
       "$76,000",
       "18,920",
       "360"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Everyone: fees 100,000 × $0.80 = $80,000. Good applicants lost 99,000 × 20% = 19,800. Fraud stopped 1,000 × 90% = 900.",
     "Flagged 5%: the 5,000 flagged hold 1,000 × 60% = 600 frauds and 5,000 minus 600 = 4,400 good applicants. Fees 5,000 × $0.80 = $4,000. Good lost 4,400 × 20% = 880. Fraud stopped 600 × 90% = 540.",
     "Checking everyone stops 900 minus 540 = 360 more frauds but loses 19,800 minus 880 = 18,920 more good applicants, about 53 per extra fraud stopped (18,920 ÷ 360), and costs $76,000 more.",
     "A one-time text code is far cheaper: Twilio Verify charges $0.05 per successful verification plus $0.0083 per US text message, about $292 for 5,000 codes (as of December 2026). Use it where the doubt is about the phone."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** Stepping up only the flagged 5% stops 540 frauds for 880 lost good applicants. Checking everyone stops 360 more but loses 18,920 more good applicants. Which is right depends on what a good customer earns and what a fraud costs, so put both in dollars and test the rule before it goes live.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Counting only the fees. Lost good applicants usually cost more.",
     "Judging a step-up by its pass rate alone. Fraudsters often quit instead of failing, so count drop-offs in each group, not just failures.",
     "Fixing one name score threshold without testing it. OFAC recommends no threshold, and its framework expects screening tools to be calibrated to the firm's risk and tested.",
     "Forgetting the report to OFAC within 10 business days after blocking or rejecting.",
     "Using OFAC's web search tool for automated screening. OFAC says to use its data files instead."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "Which step-up fits a doubt about the phone, and which fits an SSN that doesn't match the identity?",
    "a": "For the phone, a one-time code to a known number or a document check. For the SSN, eCBSV or a person: a real license can hide a false SSN."
   },
   {
    "q": "What is OFAC's 50 Percent Rule?",
    "a": "A company owned 50% or more by blocked persons is blocked too, even if it isn't on the SDN list (general information, not legal advice)."
   },
   {
    "q": "Name two red flags from FinCEN's alert on deepfakes.",
    "a": "A third-party webcam plugin during a live check, and device or location data that doesn't fit the ID."
   }
  ],
  "sources": [
   {
    "title": "eCFR: Title 31, section 1020.220, customer identification programs for banks (as of 2026-12-01 (last amended 2020-09-16))",
    "url": "https://www.ecfr.gov/current/title-31/section-1020.220",
    "why": "Information collected before opening; verification within a reasonable time after opening by documents, other methods or both; reasonable belief; procedures when identity can't be verified; records kept 5 years."
   },
   {
    "title": "Federal Register (SSA): eCBSV fee notice, 2025-05905 (2025-04-07)",
    "url": "https://www.govinfo.gov/content/pkg/FR-2025-04-07/html/2025-05905.htm",
    "why": "The 12 annual fee tiers, from $5,100 for up to 10,000 checks to $5,878,125 for up to 200 million; written consent with a wet or electronic signature."
   },
   {
    "title": "Federal Register (SSA): agency information collection notice, 2026-05600, item on eCBSV (2026-03-23)",
    "url": "https://www.govinfo.gov/content/pkg/FR-2026-03-23/html/2026-05600.htm",
    "why": "Tiers kept for fiscal year 2026; yes or no answer with a death indicator; does not authenticate the number holder; a no names the elements that don't match."
   },
   {
    "title": "NIST: SP 800-63A-4, Digital Identity Guidelines, Identity Proofing and Enrollment (August 2025 (final))",
    "url": "https://pages.nist.gov/800-63-4/sp800-63a.html",
    "why": "Presentation attack and injection controls; false match 1 in 10,000 and false non-match 1 in 100 or better; no group more than 25% worse; knowledge-based verification not for identity verification; confirmation code lengths and lifetimes."
   },
   {
    "title": "NIST: Let's get digital! Updated digital identity guidelines are here (2025-08-01)",
    "url": "https://www.nist.gov/blogs/cybersecurity-insights/lets-get-digital-updated-digital-identity-guidelines-are-here",
    "why": "SP 800-63-4 final release, with new controls for injection attacks and forged media such as deepfakes."
   },
   {
    "title": "FinCEN: Alert on fraud schemes involving deepfake media, FIN-2024-Alert004 (2024-11-13)",
    "url": "https://www.fincen.gov/system/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf",
    "why": "Red flags: third-party webcam plugin, device or location data that doesn't fit the ID, inconsistent documents; live verification checks as a best practice."
   },
   {
    "title": "Sardine: Device intelligence (as of 2026-12-23)",
    "url": "https://www.sardine.ai/device-intelligence",
    "why": "Detects remote access tools, bots, proxies and VPNs, and location, IP and operating system mismatches; 8.8 billion or more profiled devices."
   },
   {
    "title": "Socure: Pricing (2026-12-12 (last updated))",
    "url": "https://www.socure.com/pricing",
    "why": "Self-serve prices: $0.80 document check, $0.90 with watchlist, $1.00 with identity, fraud and watchlist checks and a document step-up, $1.30 with prefill."
   },
   {
    "title": "Twilio: Verify pricing (as of December 2026)",
    "url": "https://www.twilio.com/en-us/verify/pricing",
    "why": "$0.05 per successful verification plus $0.0083 per US SMS."
   },
   {
    "title": "OFAC: FAQ 5, how to work a potential match (updated 2026-09-09)",
    "url": "https://ofac.treasury.gov/faqs/5",
    "why": "Steps: which list, what was hit, compare the full entry, licenses, block or reject, report within 10 business days; many alerts are false positives; OFAC does not confirm matches."
   },
   {
    "title": "OFAC: FAQ 18, what is the SDN list (2002-09-10)",
    "url": "https://ofac.treasury.gov/faqs/18",
    "why": "Who is on the SDN list; their assets are blocked and US persons are generally prohibited from dealing with them."
   },
   {
    "title": "OFAC: Sanctions List Search FAQs (as of 2026-12-23)",
    "url": "https://ofac.treasury.gov/faqs/topic/1636",
    "why": "Fuzzy matching on names only with Jaro-Winkler and Soundex, scores to 100, no recommended threshold, exact ID matches, web tool not for automated screening."
   },
   {
    "title": "OFAC: A Framework for OFAC Compliance Commitments (2019-05-02)",
    "url": "https://ofac.treasury.gov/media/16331/download?inline",
    "why": "Screening tools calibrated to risk and tested; screening software faults such as missed alternative spellings among root causes of violations."
   },
   {
    "title": "eCFR: Title 31, section 501.603, reports of blocked property (as of 2026-12-23)",
    "url": "https://www.ecfr.gov/current/title-31/section-501.603",
    "why": "Blocked property reported within 10 business days."
   },
   {
    "title": "eCFR: Title 31, section 501.604, reports of rejected transactions (as of 2026-12-23)",
    "url": "https://www.ecfr.gov/current/title-31/section-501.604",
    "why": "Rejected transactions reported within 10 business days."
   },
   {
    "title": "Federal Register (OFAC): Reporting, Procedures and Penalties Regulations, final rule (2025-03-21)",
    "url": "https://www.federalregister.gov/documents/2025/03/21/2025-04864/reporting-procedures-and-penalties-regulations",
    "why": "Records kept 10 years, in force since March 12, 2025."
   },
   {
    "title": "Federal Reserve: SR 26-6, FAQs on verifiable digital credentials under the identity rule (2026-09-08)",
    "url": "https://www.federalreserve.gov/supervisionreg/srletters/SR2606.htm",
    "why": "Verifiable digital credentials such as state mobile driver's licenses may be used to verify identity."
   },
   {
    "title": "eCFR: Title 16, section 681.1, the Red Flags Rule (as of 2026-12-01)",
    "url": "https://www.ecfr.gov/current/title-16/section-681.1",
    "why": "A written Identity Theft Prevention Program to detect and prevent identity theft, and limit its harm, at account opening and on existing accounts."
   },
   {
    "title": "Affirm: Vital detail helps Affirm combat fraud, approve more buyers (undated (its sources are from 2019))",
    "url": "https://www.affirm.com/business/blog/vital-detail-helps-affirm-combat-fraud-approve-more-buyers",
    "why": "Identity verification in two parts; the last four SSN digits support a quick credit check and the identity program."
   }
  ]
 },
 {
  "id": "ghr-fraud-review",
  "title": "Fraud case review, confirmed fraud and label quality",
  "roles": [
   "analyst",
   "data-ai"
  ],
  "topics": [
   "fraud"
  ],
  "imp": {
   "analyst": "more",
   "data-ai": "more"
  },
  "order": 80.14,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-fraud-review",
  "sub": "Work a fraud case from linked records to a labeled finding, split KYC review between automatic checks and a person, book a fraud loss the way examiners expect, and check labels by sampling.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "How would you review a flagged application for fraud and label it, and what would you let an agent do?",
    "p": "I pull every record sharing the flagged application's phone, email, address, device or SSN, compare their count and timing with a baseline, and write a label with a one-line reason. A know-your-customer (KYC) review agent may gather evidence and clear clean cases; a person decides anything that blocks, closes or reports, with every step in the audit trail. Labels train models, so I keep confirmed fraud apart from credit loss and check a random sample.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "**Link analysis** groups applications that share a phone, email, address, device or SSN, and a shared link is a lead, not proof, until you compare it with a baseline such as similar addresses.",
     "A **fraud label** records the kind (identity theft, synthetic, first-party, not fraud or unknown), the evidence and the date it became known, with a one-line reason.",
     "A KYC review agent gathers evidence and approves only cases where every check passed, while a person decides every decline, closure, sanctions alert and suspicious activity report, and every step goes in the audit trail.",
     "Keep confirmed fraud apart from credit loss, and treat **first payment default** only as a stand-in for fraud, since it also catches honest borrowers.",
     "Check labels by sampling: a second reviewer re-labels a random sample, and you report the error rate with a confidence interval, split by label kind."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for SentiLink, Fraud Intelligence Analyst, Insurance (#135): investigating and labeling fraud cases at scale is the posting's first duty, the card's take-home (More important) likely asks for labels with one-line reasons, inferred from the posting, and SentiLink's posting for a Head of Fraud Intelligence (2026-11-10) asks for sampling methods to check labeling accuracy. More important for Affirm, Analyst, Risk and Analytics (#87): the card's hiring manager round (More important) lists first-party fraud against credit loss as a likely question, inferred from the posting, and its missing list names how a lender confirms fraud and counts the loss. More important for BJAK, Applied AI Engineer (#62): the card's technical interview (More important) lists an onboarding or KYC review agent with guardrails and a step that passes cases to a person as its first likely question, inferred from the posting. Less important for Capital One, Associate Data Scientist, US Card (#42): the posting names fraud prevention across the card lifecycle, but no round is known to test case review.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**Why does the label change the model?** A fraud model learns only from cases labeled fraud, so synthetic losses booked as credit losses hide the fraud pattern and teach the credit model the wrong lesson.",
     "**Is a first payment default fraud?** Not by itself; confirm it with other evidence, such as contact data that never belonged to the applicant or links to known fraud.",
     "**How many labels do you sample?** Enough for a useful range: about 280 gives roughly plus or minus 2 points at a 3% error rate.",
     "**When must a bank file a suspicious activity report?** For suspicious transactions of $5,000 or more: within 30 calendar days of first detecting the facts, or up to 60 if no suspect is identified (general information, not legal advice).",
     "**What if the investigation finds no fraud?** OCC examiners expect the bank to return the account to its earlier delinquency status and restart collection at once."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Calling a shared address proof of a ring. Mailbox stores, dorms and shelters are shared; SentiLink's 2026 Burbank case convinced because its volume and identity signals far exceeded those of 10 similar stores, and its applications came in bursts.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Using first payment default as the fraud label without checking. It mixes fraud with honest borrowers who can't pay.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Letting the agent file a report or close an account to save time. A wrong action hurts a real customer and creates a legal record; the agent drafts and a person decides.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Booking all fraud the same way. In the OCC's card handbook, fraud by someone other than the cardholder is an operating loss, while fraud by the cardholder goes to the allowance for credit losses.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "A fraud case review starts from one flagged application or account and asks: is this fraud, what kind, and how sure am I? The analyst pulls linked records, checks outside sources, writes a short narrative and sets a label. At SentiLink, analysts investigate and label cases at scale and turn the casework into findings for partners, Product and Data Science.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Linked records.** Applications are linked when they share an element: a phone, email, address, device, IP address or SSN (Social Security number). Deciding which records belong to the same person or ring is entity resolution. A **velocity check** counts the links in a time window, such as applications per phone in 30 days.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Outside sources.** Public records and registries can confirm or break a story. In SentiLink's 2026 case on one Burbank, California mailbox address, the storefront did not appear to be registered with the Postal Service as a commercial mail receiving agency (a business that receives mail for customers), and test packages sent there were returned. Lenders that register with FinCEN (the Treasury bureau that collects suspicious activity reports) can also share information about suspected fraud with each other under section 314(b) of the USA PATRIOT Act; FinCEN updated its guidance on this on June 12, 2026.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Labels.** A label records the kind of fraud, the evidence and when it became known. Labels arrive late: the OCC says synthetic fraud often shows only once collections start, months later. So lenders use stand-ins such as first payment default (a new borrower missing the very first payment), early payment default and failed right-party contact (when collectors can't reach the real borrower). The OCC warns that stand-ins produce false positives, and that an early charge-off can then hurt the credit reports of honest borrowers wrongly flagged.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Counting the loss.** Bank examiners want fraud well defined and kept apart from credit loss. The OCC's retail lending handbook asks whether fraud losses are booked as operating losses rather than to the allowance for credit losses, and whether fraudulent accounts are charged off within 90 days of discovery. The interagency retail credit policy of 2000 sets that limit: 90 days after discovery, or the normal 120 days past due for closed-end loans and 180 for open-end, whichever is shorter. The OCC's card handbook splits card fraud by who did it: by someone other than the cardholder, to other noninterest expense; by the cardholder, to the allowance.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**KYC review with an agent.** The identity rule asks each bank's procedures to say when not to open an account, how a customer may use it while verification is pending, when to close it, and when to file a suspicious activity report. It also asks the bank to write down how it resolved each real mismatch it found while verifying. An agent can gather and compare; the decisions those procedures name belong with a person, and the written resolution of each mismatch is part of the audit trail.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "SentiLink's Fraud Intelligence Analyst, Insurance posting starts with investigating and labeling fraud cases at scale, developing judgment on ambiguous cases. Its November 2026 posting for a Head of Fraud Intelligence asks for metrics on labeling volume, quality and turnaround, and for quality checks with sampling methods. The take-home likely asks for labels with one-line reasons.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "At Affirm, the hiring manager may ask how first-party fraud differs from credit loss; the answer is the loss rules plus the labels.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "At BJAK, the likely design question is an onboarding or KYC review agent with guardrails that pass hard cases to a person. The split between automatic checks and a person, and the audit trail, is the heart of a good answer.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Read the flag: which score or rule fired, and with which reasons.",
     "Pull the links: every application and account that shares the phone, email, address, device, IP or SSN. Count them and note the dates.",
     "Build a baseline: the same counts for similar records, such as other mailbox stores nearby or other applications from the same partner. A link matters only if it is unusual.",
     "Check outside sources: public records, address registries, the phone's carrier and line type, and whether the identity's history fits, for example a long credit file that suddenly applies from a new state with a new phone.",
     "Decide and label: the kind, how sure you are, a one-line reason, and what would change your mind.",
     "Write the narrative: the question, what you checked, what you found, the label, and what is still open.",
     "In an agent: the agent runs steps 1 to 4 and drafts steps 5 and 6. It approves only cases where every check passed. It sends every decline, closure, sanctions alert and possible suspicious activity report to a person. It logs each tool call, input, result and decision, and who made it.",
     "Sample the labels: draw a random sample each week, have a second reviewer label it without seeing the first label, and report the error rate with its interval, by label kind."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, checking 12,000 labels with a sample of 200",
    "p": "A team labeled 12,000 cases last month. A second reviewer re-labels a random 200 without seeing the first labels, and after discussion 6 first labels turn out wrong. Of the 200, 40 were labeled synthetic, and 4 of those were wrong.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Group in the sample",
      "Wrong labels",
      "Error rate",
      "95% interval (Wilson)"
     ],
     "rows": [
      [
       "All 200",
       "6",
       "3.0%",
       "1.4% to 6.4%"
      ],
      [
       "Labeled synthetic, 40",
       "4",
       "10.0%",
       "4.0% to 23.1%"
      ],
      [
       "Other labels, 160",
       "2",
       "1.25%",
       "0.3% to 4.4%"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Overall error rate: 6 ÷ 200 = 3.0%.",
     "The Wilson interval, a 95% range that behaves well for small rates, runs from about 1.4% to 6.4%.",
     "Across 12,000 labels that is about 360 wrong labels, and plausibly about 170 to 770.",
     "By group: synthetic labels were wrong 4 times in 40 (10%), other labels 2 in 160 (1.25%). The synthetic range is wide, 4.0% to 23.1%, because 40 is a small sample, but even its low end is over 1.25%.",
     "To pin the overall rate to about plus or minus 2 points at 3%, sample about 280 cases: 1.96² × 0.03 × 0.97 ÷ 0.02² = 279.5."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** The labels are mostly sound, but the synthetic ones need a closer look before they train a model: read the 4 errors, fix the guideline that caused them, and sample synthetic labels more heavily next month.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Checking only cases a reviewer picked. Only a random sample tells you the error rate.",
     "Letting the second reviewer see the first label. Agreement goes up; accuracy doesn't.",
     "Reporting one overall error rate. Errors gather by label kind, partner or analyst.",
     "Treating recent accounts as good too soon. Fraud and default show over months, so a recent case's label isn't final yet."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "Why must the second reviewer label a case without seeing the first label?",
    "a": "Seeing it raises agreement but not accuracy, so the sample would understate the error rate."
   },
   {
    "q": "In the example with 12,000 labels, why do the synthetic labels need a closer look?",
    "a": "They were wrong 4 times in 40, or 10%, and even the low end of their interval, 4.0%, is over the 1.25% for other labels."
   },
   {
    "q": "When can you treat a case's fraud label as final?",
    "a": "Not while the account is recent: fraud and default show over months, and the OCC says synthetic fraud often shows only once collections start."
   }
  ],
  "sources": [
   {
    "title": "OCC: Comptroller's Handbook, Credit Card Lending, Version 2.0 (April 2021 (file updated March 2025))",
    "url": "https://www.occ.treas.gov/publications-and-resources/publications/comptrollers-handbook/files/credit-card-lending/pub-ch-credit-card.pdf",
    "why": "Pages 51 to 53: fraud charged off 90 days after discovery or at 180 days delinquent, whichever is sooner; fraud by someone other than the cardholder to other noninterest expense, by the cardholder to the allowance; stand-ins such as early payment default and right-party contact give false positives; examiners review first-party against third-party classification."
   },
   {
    "title": "OCC: Comptroller's Handbook, Retail Lending, Version 2.0 (October 2021 (file updated March 2025))",
    "url": "https://www.occ.treas.gov/publications-and-resources/publications/comptrollers-handbook/files/retail-lending/pub-ch-retail-lending.pdf",
    "why": "Fraud well defined and kept apart from credit losses; fraud losses booked as an operating cost, not to the allowance; charge-off within 90 days of discovery; accounts returned to their earlier status when fraud is not found; first and early payment defaults tracked."
   },
   {
    "title": "Federal Reserve (FFIEC): Uniform Retail Credit Classification and Account Management Policy (2000-06-12)",
    "url": "https://www.federalreserve.gov/frrs/guidance/uniform-retail-credit-classification-and-account-management-policy.htm",
    "why": "Closed-end loans charged off at 120 days past due, open-end at 180; fraudulent loans within 90 days of discovery or those time frames, whichever is shorter."
   },
   {
    "title": "SentiLink: What a fraud factory looks like (2026-09-14 (byline))",
    "url": "https://www.sentilink.com/resources/blog/what-a-fraud-factory-looks-like",
    "why": "Burbank mailbox case: about 490 applications from August 2024 to March 2026, a burst of 115 in March 2025, 10 comparison stores, no record of registration with the Postal Service, returned test packages."
   },
   {
    "title": "SentiLink: A single mailbox address, 490 fraud applications (as of 2026-12-23)",
    "url": "https://www.sentilink.com/resources/whitepapers/mail-scam",
    "why": "About 200 identities and 70 mailboxes at one address; most applications sought deposit accounts."
   },
   {
    "title": "eCFR: Title 31, section 1020.220, customer identification programs for banks (as of 2026-12-01 (last amended 2020-09-16))",
    "url": "https://www.ecfr.gov/current/title-31/section-1020.220",
    "why": "Procedures for when not to open, use while verifying, closing, and filing a suspicious activity report; a written description of how each substantive mismatch was resolved."
   },
   {
    "title": "eCFR: Title 31, section 1020.320, reports by banks of suspicious transactions (as of 2026-12-01)",
    "url": "https://www.ecfr.gov/current/title-31/section-1020.320",
    "why": "Filing within 30 calendar days of initial detection, up to 60 if no suspect is identified; $5,000 threshold; records kept 5 years."
   },
   {
    "title": "FinCEN: guidance on sharing information about suspected fraud under section 314(b) (2026-06-12)",
    "url": "https://www.fincen.gov/news/news-releases/fincen-issues-guidance-help-financial-institutions-eliminate-fraud-through",
    "why": "Registered financial institutions can share information about suspected fraud under section 314(b)."
   },
   {
    "title": "SentiLink: Fraud Intelligence Analyst, Insurance (job posting) (2026-12-12 (posted))",
    "url": "https://jobs.ashbyhq.com/sentilink/8e9e2ec4-419f-4519-8b6d-314c825d3cb0",
    "why": "Investigate and label fraud cases at scale; size emerging patterns; narratives for partners."
   },
   {
    "title": "SentiLink: Head of Fraud Intelligence (job posting) (2026-11-10 (posted))",
    "url": "https://jobs.ashbyhq.com/sentilink/3aa87c92-1dfa-4959-ad79-c87ec55f4b4c",
    "why": "Metrics on labeling volume, quality and turnaround; quality assurance with sampling methods to improve labeling accuracy and consistency."
   }
  ]
 },
 {
  "id": "ghr-score-bands",
  "title": "Score band tables and precision at a cutoff",
  "roles": [
   "analyst"
  ],
  "topics": [
   "fraud"
  ],
  "imp": {
   "analyst": "more"
  },
  "order": 80.15,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-score-bands",
  "sub": "Read a score band table, and turn any cutoff into capture, review rate, precision, lift and good customers flagged per fraud.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "How would you read a score band table, and what numbers would you report at a client's cutoff?",
    "p": "A score band table sorts applications riskiest first and shows each band's count, frauds, fraud rate and running totals. At a cutoff, the review rate is the share of applications flagged and the capture rate the share of fraud flagged. From those come precision, lift and the false positive ratio, good applications flagged per fraud. Clients ask for cuts as fine as 10 basis points, 0.1 percent, because they decline or add a check there.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "A **score band table** has one row per band, riskiest first, with applications, frauds, the band's fraud rate, and the cumulative share of applications and of frauds.",
     "The **review rate** and the **capture rate** (recall) are read from the cumulative columns, and capture is always stated with its review rate.",
     "**Precision at a cutoff** is the frauds flagged divided by all applications flagged, a cumulative figure that differs from the fraud rate of the last band.",
     "**Lift at a cutoff** is precision divided by the overall fraud rate, and the **false positive ratio** is good applications flagged per fraud caught, or (1 - precision) / precision.",
     "Fraud decisions sit in the riskiest 0.1 to 5 percent, so tables use bands as fine as 10, 25 and 50 **basis points** (a basis point is 0.01 percent), and a fine band needs a big file."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for SentiLink, Fraud Intelligence Analyst, Insurance (#135): the card's take-home round (More important) suggests stating results as SentiLink does, as precision and recall in the riskiest 10, 25 and 50 basis points, and the posting asks you to quantify fraud patterns and the loss they avoid. More important for Socure, Data Scientist II, Client Analysis (#77): the posting names threshold tuning and model evaluation on client data, the card's practice exercise, inferred from the posting, is a client readout of fraud caught and good customers flagged at review rates of 1, 3 and 5 percent, and its missing list names score band tables. More important for Affirm, Analyst, Risk and Analytics (#87): frameworks for tiered cutoffs on fraud models are one of the posting's core duties, though no round report names them. Less important for Capital One, Associate Data Scientist, US Card (#42): reported rounds ask for metrics and a threshold for a classifier, not band tables.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**Capture is 75 percent at a 5 percent review rate. Is that good?** Compare it with chance, which catches 5 percent (so lift is 15), and with the current process at the same 5 percent review rate. The number alone says nothing.",
     "**How many good customers does a reviewer see per fraud?** At 1 percent, 1,500 good applications for 500 frauds, 3 to 1. At 5 percent, 9,250 for 750, about 12 to 1.",
     "**Why would a client care about the top 10 basis points?** That is where it declines without a review or forces a document check, so precision there decides how many good customers it turns away.",
     "**Can you trust 60 percent precision in a band of 200 applications?** Roughly: the 95 percent Wilson interval is 53.1 to 66.5 percent. On a file of 5,000 applications the top 10 basis points would hold only 5.",
     "**How do you choose the cutoff?** Review band by band while a band's fraud rate times the loss per fraud beats the cost of one review, or stop where the review team runs out of hours."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Quoting capture without the review rate. Any score catches all the fraud at a 100 percent review rate, so \"we catch 90 percent\" means nothing until you add \"in the riskiest 3 percent\".",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Calling the false positive ratio a false positive rate. The ratio is goods flagged per fraud caught, 3 to 1 at a 1 percent review rate in the worked example; the rate divides them by all goods, 0.75 percent.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Reading the last band's fraud rate as the precision at the cutoff. The band from 0.5 to 1 percent runs at 12 percent, but the riskiest 1 percent as a whole runs at 25 percent.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Comparing lift across clients. Lift cannot exceed 1 divided by the fraud rate: 200 at 0.5 percent fraud, 20 at 5 percent, so higher lift on a lower-fraud file proves nothing about the score.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "A fraud score gives each application a number for how risky it looks. A score band table is the report that shows how well that number sorts. You sort the scored applications from riskiest to safest and cut them into bands, either by score range or by a fixed share of applications. Each row shows the applications in the band, the frauds among them, and the band's fraud rate (frauds divided by applications). Two cumulative columns add up everything from the riskiest band down to this one: the share of all applications, and the share of all frauds.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "A cutoff is the score at which a client acts: it declines, sends the application to a person for review, or asks for an extra check such as a photo of an ID document. Every application on the risky side of the cutoff is flagged. The cumulative columns turn any cutoff into the numbers a client asks for. The **review rate** is the share of applications flagged. The **capture rate** is the share of all fraud flagged, the same idea as recall. **Precision at the cutoff**, also called alert precision, is the share of flagged applications that are fraud. **Lift at a cutoff** is precision divided by the overall fraud rate: how many times richer in fraud the flagged group is than a random group of the same size. The **false positive ratio** counts good applications flagged for each fraud caught.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "A **basis point** is one hundredth of a percent, so 10 basis points is 0.1 percent, 1 application in 1,000. Fraud tables use basis points because the bands that matter are tiny. A big lender's top 10 basis points can still be thousands of applications: 10 basis points of 5 million applications is 5,000 a year.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "Fraud vendors sell this way. SentiLink's guide to its retrostudies reports precision and recall in the riskiest 10, 25 and 50 basis points of applications, and says its models usually flag about 2 to 4 percent of applications as high risk (May 2026). Socure's page for its synthetic fraud score claims 92 percent of synthetic fraud caught in the riskiest 3 percent of applicants at a 2:1 good-to-bad ratio, and shows an example score that sends 18 of every 10,000 applicants, 18 basis points, to its document check (page updated December 18, 2026). Both are the vendors' own claims; the point here is the format.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "At Socure, the Client Analysis team builds these tables on each client's own data, and its posting names threshold tuning and H2O, whose Gains/Lift table has these columns (capture rate, cumulative capture rate, lift). At SentiLink, Fraud Intelligence analysts size new fraud patterns and the loss they avoid. Affirm's Risk and Analytics posting asks for frameworks for tiered cutoffs on fraud models, and each tier is a range of rows in a table like this one.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Score every application in the file as of its application date, so the score uses no data from later. The section \"Retro studies: testing a score on a client's past applications\" explains why.",
     "Sort from riskiest to safest and cut bands. Use fine bands at the top, where decisions are made, such as 10, 25 and 50 basis points and 1, 2, 3, 5 and 10 percent, and coarse bands for the rest.",
     "Count applications and frauds per band, and divide for the band's fraud rate. The rates should fall from band to band; a band that breaks the order is worth a look.",
     "Add the two cumulative columns: the share of all applications and the share of all frauds down to each band.",
     "At a cutoff, read the review rate and the capture rate from the cumulative columns. Then precision = frauds caught / applications flagged, lift = precision / overall fraud rate (or capture / review rate), and false positive ratio = good applications flagged / frauds caught.",
     "Put a confidence interval on the top bands, which hold few frauds. Say whether the cutoff is fixed as a score value or as a share of applications: a fixed score value gives a different review rate when the applicants change."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, one lender's year of applications",
    "p": "A lender approved 200,000 applications in 2024, and 1,000 of them turned out to be fraud, a fraud rate of 0.5 percent. A vendor scored all of them as of each application date (score A). The numbers are made up, and the same table returns in \"KS and Gini: one number for how well a score separates\" and \"Retro studies: testing a score on a client's past applications\".",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Band, down to this share of applications",
      "Applications",
      "Frauds (fraud rate)",
      "Cumulative share of frauds"
     ],
     "rows": [
      [
       "1: riskiest 0.10% (10 basis points)",
       "200",
       "120 (60.0%)",
       "12.0%"
      ],
      [
       "2: to 0.25%",
       "300",
       "130 (43.3%)",
       "25.0%"
      ],
      [
       "3: to 0.50%",
       "500",
       "130 (26.0%)",
       "38.0%"
      ],
      [
       "4: to 1%",
       "1,000",
       "120 (12.0%)",
       "50.0%"
      ],
      [
       "5: to 2%",
       "2,000",
       "110 (5.5%)",
       "61.0%"
      ],
      [
       "6: to 3%",
       "2,000",
       "60 (3.0%)",
       "67.0%"
      ],
      [
       "7: to 5%",
       "4,000",
       "80 (2.0%)",
       "75.0%"
      ],
      [
       "8: to 10%",
       "10,000",
       "80 (0.8%)",
       "83.0%"
      ],
      [
       "9: to 30%",
       "40,000",
       "100 (0.25%)",
       "93.0%"
      ],
      [
       "10: to 100%",
       "140,000",
       "70 (0.05%)",
       "100.0%"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Cut at 10 basis points (band 1 only): 200 flagged, 120 frauds. Capture 120 / 1,000 = 12.0 percent, precision 120 / 200 = 60.0 percent, lift 60 / 0.5 = 120, false positive ratio 80 / 120 = 0.67 to 1.",
     "Cut at 1 percent (bands 1 to 4): 2,000 flagged, 500 frauds. Capture 50.0 percent, precision 25.0 percent, lift 50 (also 50 percent / 1 percent), false positive ratio 1,500 / 500 = 3 to 1. Band 4 alone runs at 12.0 percent.",
     "Cut at 5 percent (bands 1 to 7): 10,000 flagged, 750 frauds. Capture 75.0 percent, precision 7.5 percent, lift 15, false positive ratio 9,250 / 750 = 12.3 to 1.",
     "Check the top band: 120 frauds in 200 applications gives a 95 percent Wilson interval (a confidence interval for a share that behaves well with small counts) of 53.1 to 66.5 percent, so its precision is known to within about 7 points."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** At a 1 percent review rate this score sends reviewers half of all fraud, with 3 good applications for each fraud. At 5 percent it catches three quarters of all fraud, but reviewers then see about 12 good applications per fraud.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Using ten equal bands (deciles) for a rare event. The top decile here is 10 percent of applications, so a client who reviews 1 percent can't read its numbers from it.",
     "Mixing the band's fraud rate with the precision at the cutoff, or the false positive ratio with the false positive rate. Vendors blur the last two as well: Socure's tech blog (July 2026) calls one good user flagged per fraud caught \"a false positive rate of 1:1\".",
     "Reporting counts when the client thinks in dollars. A $20,000 fraud and a $500 one count the same in this table, so add a dollar-weighted capture when losses vary a lot.",
     "Cutting one file at fixed shares and another at fixed score values. The two tables then disagree on what a band means; say which one you held fixed.",
     "Showing precision for a tiny band of a small file. Ten basis points of 5,000 applications is 5 applications; SentiLink asks for at least 100,000."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "Which columns of a band table give the review rate and the capture rate at any cutoff?",
    "a": "The cumulative share of applications gives the review rate, and the cumulative share of frauds gives the capture rate, both added up from the riskiest band down."
   },
   {
    "q": "Give two ways to get lift at a cutoff, using the 1 percent cut of the worked example.",
    "a": "Precision over the overall fraud rate, 25 / 0.5, or capture over review rate, 50 percent / 1 percent. Both give 50."
   },
   {
    "q": "What is a basis point, and how many applications are 10 basis points of 5 million a year?",
    "a": "One hundredth of a percent, so 10 basis points is 0.1 percent of applications: 5,000 a year."
   }
  ],
  "sources": [
   {
    "title": "SentiLink, employer page: What goes into a SentiLink retrostudy (2026-05-05, read 2026-12-23)",
    "url": "https://www.sentilink.com/resources/blog/what-goes-into-a-sentilink-retrostudy",
    "why": "Precision and recall reported in the riskiest 10, 25 and 50 basis points; models typically flag 2 to 4 percent of applications; at least 100,000 applications."
   },
   {
    "title": "Socure, employer page: Sigma Synthetic Fraud (updated 2026-12-18, read 2026-12-23)",
    "url": "https://www.socure.com/products/sigma-synthetic-fraud",
    "why": "92 percent of synthetic fraud in the riskiest 3 percent at a 2:1 good-to-bad ratio; an example score that steps up 18 of 10,000 applicants (vendor claims)."
   },
   {
    "title": "Socure, employer page: Sigma V4.5, how we built a transformer fraud model (2026-07-15, read 2026-12-23)",
    "url": "https://www.socure.com/tech-blog/sigma-v4-5-transformer-fraud-model",
    "why": "A vendor calls one good user flagged per fraudster \"a false positive rate of 1:1\"."
   },
   {
    "title": "H2O-3 documentation 3.46.0.12: Performance and prediction (Gains/Lift table) (as of 2026-12-23)",
    "url": "https://docs.h2o.ai/h2o/latest-stable/h2o-docs/performance-and-prediction.html",
    "why": "Gains/Lift table: groups by predicted probability, lift, cumulative lift, capture rate and cumulative capture rate."
   },
   {
    "title": "Socure, employer page: Data Scientist II, Client Analysis (posting) (published 2026-12-22, read 2026-12-23)",
    "url": "https://jobs.ashbyhq.com/socure/095be3e2-8fbc-49c6-84cb-1d765d0a8576",
    "why": "Threshold tuning, model evaluation and H2O in the Client Analysis posting."
   },
   {
    "title": "Affirm, employer page: Analyst (Risk & Analytics) (posting) (saved 2026-12-22)",
    "url": "https://job-boards.greenhouse.io/affirm/jobs/7808667003",
    "why": "Frameworks for tiered cutoffs on proprietary fraud models."
   }
  ]
 },
 {
  "id": "ghr-ks-gini",
  "title": "KS and Gini: one number for how well a score separates",
  "roles": [
   "analyst"
  ],
  "topics": [
   "fraud"
  ],
  "imp": {
   "analyst": "more"
  },
  "order": 80.16,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-ks-gini",
  "sub": "Compute KS, AUC and Gini from a band table, know the usual values, and say why one number can hide the top 1 percent.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "What do KS and Gini tell you about a fraud score, and what do they hide?",
    "p": "KS is the largest gap, in percentage points, between the cumulative shares of frauds and of goods down the score. AUC is the chance a random fraud scores riskier than a random good one, and the Gini coefficient is 2 x AUC - 1, from 0 random to 1 perfect. They say little about the top 1 percent, where the client sets its cutoff, so I show capture at the client's review rate beside them.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "The **KS statistic** is the largest gap between the cumulative shares of frauds and of goods at any cutoff, from 0 (no separation) to 100 (perfect separation).",
     "AUC comes from the band edges by adding trapezoids, but applications inside a band count as ties, so a banded AUC only approximates the raw score's AUC.",
     "The **Gini coefficient** of a score is 2 x AUC - 1, and it is neither the Gini index of income inequality nor Gini impurity in decision trees.",
     "Usual values depend on the population: the Fed measured a KS of 73.0 for a generic credit score in 2007, and the Basel Committee saw accuracy ratios of 50 to 80 percent.",
     "Two scores can share an AUC of 0.92 and still differ where decisions are made, catching 500 against 300 frauds at a 1 percent review rate."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for Socure, Data Scientist II, Client Analysis (#77): its statistics and ML round asked a candidate to explain AUC to a listener without a technical background (October 2024), its take-home compares classification models, and the card's missing list names KS and Gini. Less important for SentiLink, Fraud Intelligence Analyst, Insurance (#135): scores are its business, but its own retrostudy guide reports precision and recall at basis-point cuts, and no round is known to ask about KS or Gini. Less important for Affirm, Analyst, Risk and Analytics (#87) and Capital One, Associate Data Scientist, US Card (#42): their postings name fraud models and validation, and Capital One's rounds ask about classifier metrics and thresholds, but neither card names KS or Gini.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**Where does KS sit in your table?** At the 10 percent edge: 83.0 percent of frauds against 9.63 percent of goods, a gap of 73.37 points, far deeper than the client's 1 percent.",
     "**What does an AUC of 0.92 mean in plain words?** Pick one fraud and one good application at random: about 92 times in 100 the score puts the fraud on the riskier side.",
     "**Why might the AUC on raw scores differ from your banded AUC?** Inside a band every application counts as tied. The raw score still orders them, so its AUC is usually higher; here it can lie anywhere from 0.884 to 0.961.",
     "**Can you compare the KS on one client's file with another client's?** Only loosely. Both depend on who applies and how fraud is labeled, so compare scores on the same file.",
     "**Is the score with the higher KS always better?** No. KS is the best gap at one cutoff, which is rarely the client's; check capture and precision at the client's own review rate."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Reading the KS cutoff as the operating cutoff. KS sits where the gap is largest, here at a 10 percent review rate; a fraud team that reviews 1 percent never works there.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Mixing up the three Ginis. A score's Gini is 2 x AUC - 1; the income Gini measures how unequal incomes are; Gini impurity measures how mixed a tree node is, 0.48 for a node with 60 percent fraud.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Computing Gini as AUC / 2 or as AUC - 0.5. The formula is 2 x AUC - 1, so an AUC of 0.5 gives 0 and an AUC of 1 gives 1.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Quoting a vendor's AUC as a fact about your client. Published AUCs come from the vendor's own test populations; only the client's file gives the client's number.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "Clients and model teams want one number that says how well a score separates fraud from good applications across all cutoffs. The two used most in credit and fraud scoring are KS and Gini. **KS**, short for Kolmogorov-Smirnov, comes from a classic statistical test that compares two distributions; here they are the scores of frauds and the scores of goods. Walk down the band table from riskiest to safest, and at each band edge take the cumulative share of frauds minus the cumulative share of goods. KS is the largest of those gaps, in percentage points. The Federal Reserve's 2007 report on credit scoring defines it this way, with 0 meaning the score fails to separate and 100 meaning it separates perfectly. It names KS, with the divergence statistic (the squared gap between the average scores of goods and bads, divided by the average variance of their scores), among the most widely used measures of accuracy, and notes that KS describes the separation at a single point.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**AUC** is the area under the ROC curve, the curve of recall (the true positive rate) against the false positive rate across all cutoffs; the ROC AUC term card explains it. In plain words, AUC is the chance that a randomly chosen fraud gets a riskier score than a randomly chosen good application. The **Gini coefficient** of a score puts that on a scale from 0 (random) to 1 (perfect): Gini = 2 x AUC - 1. The Basel Committee's 2005 paper on validating rating systems shows that this equals the accuracy ratio of the cumulative accuracy profile (CAP), the curve of the share of bads caught against the share of all cases flagged, and notes that the CAP is also called the Gini curve or Lorenz curve.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "That shared picture is the only link to the **Gini index of income inequality**. The Census Bureau's Gini index compares the Lorenz curve of income (the share of all income held by the poorest share of people) with a perfectly equal split: 0 means everyone has the same income, 1 means one person has it all. **Gini impurity** in decision trees is something else again: for one node, 1 minus the sum of each class's squared share, which scikit-learn writes as the sum of p x (1 - p). A node with 60 percent fraud has impurity 1 - 0.36 - 0.16 = 0.48; the whole file, with 0.5 percent fraud, has 0.00995. A tree uses it to choose splits, and it says nothing about how a score ranks.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "What values are usual? They depend on who is in the file and how bads are defined, and the Basel paper says no general minimum can be set. For credit, the Fed's 2007 study measured a KS of 73.0 for its generic credit score over an 18-month outcome period, and 53.4 to 72.3 for its three scorecards; industry representatives called that in line with other generic scores. The Basel paper says accuracy ratios of bank rating systems tend to fall between 50 and 80 percent, an AUC of 0.75 to 0.90. For fraud, the published numbers are vendor claims on their own tests: Socure wrote in July 2026 that one model reached an AUC of 0.96 (a Gini of 0.92), and 0.99 on synthetic identities. A file the client has already screened holds fewer easy cases, so the same score can show lower numbers there.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "Socure's Client Analysis team explains model performance to bank risk teams before and after a sale, and its posting names backtesting, train, holdout and out-of-time analysis and threshold tuning. Socure candidates were asked to explain AUC to a listener with no technical background (October 2024), and the take-home compares classification models. Bank risk teams know KS and Gini from credit scoring, so expect them in a readout.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The second reason is defensive. A client who hears \"AUC 0.92\" may think the score is fine at its own cutoff. SentiLink's retrostudy guide reports rank-ordered precision and recall at basis-point cuts instead, saying this isolates model performance from the threshold choices either vendor made. Knowing what KS and Gini hide lets you steer the talk to capture at the client's review rate.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "KS: at each band edge, subtract the cumulative share of goods from the cumulative share of frauds. The largest result is KS. Band edges are only some of the possible cutoffs, so a KS read from bands can only equal or understate the raw score's KS.",
     "ROC points: each band edge gives a point (x = cumulative share of goods, y = cumulative share of frauds), starting at (0, 0) and ending at (1, 1).",
     "AUC: add the trapezoids between neighboring points, (x2 - x1) x (y1 + y2) / 2. scikit-learn's `auc` function computes an area by this trapezoid rule.",
     "Check: the sum equals a count over every fraud and good pair, with 1 for a fraud in a riskier band and 1/2 for a pair in the same band. That is the Mann-Whitney count, a classic rank test that the Basel paper notes gives the same area as the ROC curve.",
     "Ties: inside a band the score is treated as one value. Each band can move the true AUC by at most half its share of frauds times its share of goods; add that up over the bands for the range the raw score's AUC can lie in.",
     "Gini = 2 x AUC - 1. Then put capture and precision at the client's review rate next to the single numbers."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, KS, AUC and Gini from the same band table",
    "p": "The table is score A from \"Score band tables and precision at a cutoff\": 200,000 applications, 1,000 frauds and 199,000 goods (applications minus frauds). Score B is a second vendor's score on the same file, cut into the same bands. All numbers are made up.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Band edge (review rate)",
      "Cumulative share of frauds",
      "Cumulative share of goods",
      "Gap (points)"
     ],
     "rows": [
      [
       "0.10%",
       "12.0%",
       "0.04%",
       "11.96"
      ],
      [
       "0.25%",
       "25.0%",
       "0.13%",
       "24.87"
      ],
      [
       "0.50%",
       "38.0%",
       "0.31%",
       "37.69"
      ],
      [
       "1%",
       "50.0%",
       "0.75%",
       "49.25"
      ],
      [
       "2%",
       "61.0%",
       "1.70%",
       "59.30"
      ],
      [
       "3%",
       "67.0%",
       "2.68%",
       "64.32"
      ],
      [
       "5%",
       "75.0%",
       "4.65%",
       "70.35"
      ],
      [
       "10%",
       "83.0%",
       "9.63%",
       "73.37"
      ],
      [
       "30%",
       "93.0%",
       "29.68%",
       "63.32"
      ],
      [
       "100%",
       "100.0%",
       "100.00%",
       "0.00"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "KS: the largest gap is 73.37 points, at the 10 percent edge. Score B's KS is 72.36, also at the 10 percent edge.",
     "AUC: the ten trapezoids add up to 0.9226. The last two do most of the work: band 9 adds (0.2968 - 0.0963) x (0.83 + 0.93) / 2 = 0.1764, and band 10 adds (1 - 0.2968) x (0.93 + 1) / 2 = 0.6786. The pair count gives the same 0.9226.",
     "Gini: 2 x 0.9226 - 1 = 0.845. Score B: AUC 0.9225, Gini 0.845.",
     "Ties: band 10 holds 7.0 percent of the frauds and 70.32 percent of the goods, worth up to 0.5 x 0.070 x 0.7032 = 0.0246 of AUC on its own; all ten bands together are worth up to 0.0387. So the raw score's AUC lies between 0.884 and 0.961.",
     "Where the client works: at a 1 percent review rate, score A catches 500 frauds (50.0 percent) and score B 300 (30.0 percent). By the 30 percent edge B is ahead, 95.0 against 93.0 percent."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** Both scores have an AUC of 0.92, a Gini of 0.845 and a KS of 72 to 73, yet at the lender's 1 percent review rate score A finds 200 more frauds than score B for the same 2,000 reviews. The single numbers mostly reflect cutoffs the lender never uses.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Comparing KS or Gini across files. The Basel Committee warns that values depend strongly on the portfolio; compare scores on the same file, labels and period.",
     "Reporting a banded AUC as exact. Say it was computed from bands, or compute it on the raw scores, for example with scikit-learn's `roc_auc_score`.",
     "Letting KS pick the cutoff. The KS point makes recall minus the false positive rate as large as possible, which ignores money; the cutoff comes from review costs, losses and capacity.",
     "Forgetting that AUC hides the base rate. With 199 goods per fraud, a strong AUC can still mean many good applications per fraud at the cutoff; the PR AUC term card explains why.",
     "Calling a Gini of 0.845 \"84.5 percent accurate\". Gini and AUC rank pairs of cases; neither is a share of right decisions."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "How do you compute AUC from a band table?",
    "a": "Plot each band edge at (cumulative share of goods, cumulative share of frauds), from (0, 0) to (1, 1), and add the trapezoids between neighboring points."
   },
   {
    "q": "What accuracy ratios did the Basel Committee see for bank rating systems, and what AUC is that?",
    "a": "Accuracy ratios of 50 to 80 percent, an AUC of 0.75 to 0.90, and the paper says no general minimum can be set."
   },
   {
    "q": "Which trapezoids make up most of the 0.9226 AUC in the worked example?",
    "a": "The last two: band 9 adds 0.1764 and band 10 adds 0.6786, so most of the area comes from cutoffs past the 10 percent edge."
   }
  ],
  "sources": [
   {
    "title": "Federal Reserve Board: Report to the Congress on Credit Scoring and Its Effects on the Availability and Affordability of Credit (2007-08 (older source, definitions unchanged))",
    "url": "https://www.federalreserve.gov/boarddocs/rptcongress/creditscore/creditscore.pdf",
    "why": "KS defined as the maximum difference in cumulative proportions of goods and bads, 0 to 100, describing separation at a single point; named with the divergence statistic among the most widely used accuracy measures; KS 73.0 for the generic model and 53.4 to 72.3 for its scorecards."
   },
   {
    "title": "Basel Committee on Banking Supervision: Studies on the Validation of Internal Rating Systems, Working Paper 14 (revised) (2005-05 (older source, definitions unchanged))",
    "url": "https://www.bis.org/publications/studies-validation-internal-rating-systems-revised.pdf",
    "why": "Accuracy ratio (Gini coefficient) = 2 x AUC - 1; the CAP is also called the Gini or Lorenz curve; accuracy ratios tend to be 50 to 80 percent; no general minimum value; KS as the maximum distance between hit rate and false alarm rate; the ROC area equals the Mann-Whitney statistic."
   },
   {
    "title": "scikit-learn 1.10.0: sklearn.metrics.auc (as of 2026-12-23)",
    "url": "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.auc.html",
    "why": "The auc function computes an area under a curve with the trapezoidal rule."
   },
   {
    "title": "scikit-learn 1.10.0: sklearn.metrics.roc_auc_score (as of 2026-12-23)",
    "url": "https://scikit-learn.org/stable/modules/generated/sklearn.metrics.roc_auc_score.html",
    "why": "roc_auc_score computes ROC AUC from prediction scores."
   },
   {
    "title": "scikit-learn 1.10.0: Decision trees, classification criteria (as of 2026-12-23)",
    "url": "https://scikit-learn.org/stable/modules/tree.html",
    "why": "Gini impurity of a node: the sum over classes of p x (1 - p)."
   },
   {
    "title": "US Census Bureau: Income inequality metrics (revised 2026-11-04)",
    "url": "https://www.census.gov/topics/income-poverty/income-inequality/about/metrics.html",
    "why": "The Gini index of income: 0 for complete equality, 1 for complete inequality, based on the Lorenz curve."
   },
   {
    "title": "Socure, employer page: Sigma V4.5, how we built a transformer fraud model (2026-07-15, read 2026-12-23)",
    "url": "https://www.socure.com/tech-blog/sigma-v4-5-transformer-fraud-model",
    "why": "Vendor claims of an AUC of 96 percent, and 99 percent on synthetic identities."
   },
   {
    "title": "SentiLink, employer page: What goes into a SentiLink retrostudy (2026-05-05, read 2026-12-23)",
    "url": "https://www.sentilink.com/resources/blog/what-goes-into-a-sentilink-retrostudy",
    "why": "Rank-ordered precision and recall isolate model performance from threshold decisions."
   }
  ]
 },
 {
  "id": "ghr-retro-study",
  "title": "Retro studies: testing a score on a client's past applications",
  "roles": [
   "analyst"
  ],
  "topics": [
   "fraud"
  ],
  "imp": {
   "analyst": "more"
  },
  "order": 80.17,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-retro-study",
  "sub": "Design a retro study, choose and season the labels, handle declined applications, and present capture and dollars at the client's review rate.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "How would you run a retro study to show a lender that your fraud score works on its own applications?",
    "p": "The client sends past applications with outcomes, and we score each one as of its application date, with no later data. Labels add charge-offs and early defaults to confirmed fraud, and accounts need 6 months on book, better 12 to 24, before a clean one counts. Declines have no outcome, so I report them apart by decline reason. I present capture at the client's review rate against the incumbent, and losses avoided minus review costs.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "A **retro study** scores a representative file of past applications as of each application date, since data from later leaks the answer (look-ahead bias).",
     "Labels add charge-offs, account closures and **first payment defaults** (no first payment ever made) to confirmed fraud, by a rule written down before anyone scores.",
     "**Outcome seasoning** means accounts need time on book before a clean one counts as good, and SentiLink calls 6 months a floor and 12 to 24 months better.",
     "Declined applications have no outcome, so I include them with reason tags and report them apart instead of filling in their outcomes by **reject inference**.",
     "The readout puts capture and precision at the client's review rate against the incumbent, then losses avoided minus review costs, with friction for good customers on top."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for Socure, Data Scientist II, Client Analysis (#77): the job is analyzing client data sets before and after a sale, the posting names backtesting and train, holdout and out-of-time analysis, and the card's missing list names retro study design, label quality, seasoning and rejected applications. More important for SentiLink, Fraud Intelligence Analyst, Insurance (#135): the posting says the team's work shapes how SentiLink wins and expands deals, the card's missing list names retrostudy labels and account seasoning, and its fifth question to ask is how analysts support retrostudies. Less important for Affirm, Analyst, Risk and Analytics (#87): the posting asks you to evaluate new data sources for fraud risk, the same test from the buyer's side. Less important for Capital One, Associate Data Scientist, US Card (#42): its acquisition and underwriting models meet the same problem of declined applicants without outcomes, but no round report names it.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**Why score as of the application date?** A fraud alert or an address change added after the loss tells the score the answer, so the study would beat anything the live score can do.",
     "**How do you check label quality?** Re-review a random sample of fraud labels, and of goods in the top bands; 184 of 200 confirmed is 92.0 percent, with a Wilson interval of 87.4 to 95.0 percent.",
     "**How do you keep a head-to-head fair?** The same file, labels, review rate and dollar assumptions for every vendor, scoring as of the application date, and a holdout set no vendor trained on.",
     "**What is reject inference, and would you use it here?** Estimating how declined applicants would have performed. I would report declines apart instead, because filled-in outcomes add no new information.",
     "**What goes on the one slide?** Capture at the client's review rate against the incumbent, the yearly dollars, and the caveats: declines without outcomes and the label error rate."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Scoring the file with today's data. The score then sees the outcome through later events, and the study promises more than the live score can deliver.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Counting young accounts as good. Their fraud has not shown yet, which lowers the fraud rate and can make a good score look weak.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Comparing a challenger with the incumbent on booked accounts only. The fraud the incumbent stopped was declined and is missing from the file, so the incumbent looks worse than it is.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Treating reject inference as data. Giving declines the fraud rate of similar approved applications adds no information, and an OCC working paper (2004) shows it gives a false sense of precision.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "A retro study tests a score on a client's own history. The client, a bank, lender or insurer, sends a file of past applications. The vendor scores every application as it would have on the day it came in, using only data that existed then. Then the outcomes, what really happened to each account, are joined on, and both sides read the result as a band table. Socure's page for its synthetic fraud score asks lenders for a file of past applications with outcomes, including accounts that busted out (ran up credit with no plan to repay) or charged off; Socure says it scores the file blind (in a retro study that means without the outcomes), and the lender compares fraud caught and good applicants flagged at the same review rate. SentiLink's guide adds that the file must be representative of the full application population, hold at least 100,000 applications, and cover at least 12 months.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Three things make it hard. **Labels**: confirmed fraud is only part of the fraud. Much synthetic and first-party fraud ends as an ordinary charge-off, so studies combine fraud flags with charge-offs, account closures and first payment defaults. **Seasoning**: fraud takes months to show, so an account is a trustworthy good only once it is old enough. SentiLink calls 6 months on book a reasonable floor and 12 to 24 months better, and says synthetic fraud losses taper around 24 to 36 months on book, while identity theft and first-party fraud level off around 12 to 18. **Declines**: applications the client declined, or approved but never booked, have no outcome at all.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Reject inference** is the name for methods that estimate how declined applicants would have performed. Common ones give each declined application the bad rate of approved applications that look like it, or stretch a model fitted on approved accounts over the declined range. An OCC economics working paper (December 2004) shows that this adds no new information: it reuses the approved accounts' data, so the results look more precise than they are, and it is unlikely to help without new information. Real new information costs money, for example a planned experiment that approves some applications the policy would decline and watches what happens. In a fraud retro study the usual answer is simpler: include the declines with their reason tags, such as fraud, credit or the customer identification program (CIP, the identity checks a bank must run), show where they fall in each score's bands, and keep them out of capture and precision.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "This is the core of Socure's Client Analysis job: analyzing client data sets before and after a sale and explaining how the models perform, with the posting's backtesting, train, holdout and out-of-time analysis and threshold tuning. SentiLink's Fraud Intelligence posting says the team's work shapes how the company wins and expands deals and asks for fraud analysis turned into clear narratives for partners; SentiLink says a good retrostudy should cost the partner nothing. Affirm's posting asks you to evaluate new data sources for fraud risk, the same test from the buyer's side, and Capital One's acquisition and underwriting models meet the same declined-applicant problem.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Banks validate vendor models too. The interagency model risk guidance of April 17, 2026 (OCC Bulletin 2026-13, SR 26-2 at the Federal Reserve) covers outcomes analysis and has a part on vendor and other third-party products. It is expected to matter most for banks with over $30 billion in assets and sets no enforceable standards. This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Agree the question: the product, channel and dates, the decision the score would drive (decline, review or extra check), the client's review rate, and dollar assumptions that are the same for every vendor.",
     "Get the file: every application in the window, with its date, the fields the vendor needs, the decision and its reason, and the outcome for booked accounts. Include declines with their reason tags.",
     "Write the label rule: confirmed fraud, plus charge-offs and closures coded to fraud, plus first payment default if the client agrees it signals fraud. Keep each label's source in the data.",
     "Set the seasoning: keep accounts with enough months on book, check charge-offs by months on book, and show younger months apart.",
     "Score as of the application date, blind to outcomes. For a model trained on this client's data, test on a holdout set (rows kept out of training) and on a later period, an out-of-time test.",
     "Check the labels: re-review a random sample of fraud labels, and of goods from the top bands, where hidden fraud would sit. Report the agreement with an interval.",
     "Build the band table on the booked, seasoned accounts, plus a separate table of where the declines fall.",
     "Read capture, precision and the false positive ratio at the client's review rate for every option, then turn them into dollars."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, a head-to-head readout for one lender",
    "p": "The lender sent 240,000 applications from 2024 with outcomes through November 2026, so every booked account has 23 to 34 months on book. Its rules declined 40,000 at the time, and they sit in a separate table by reason. The other 200,000 were booked, and 1,000 of them are labeled fraud. Two vendors scored the file as of each application date: score A is the band table in \"Score band tables and precision at a cutoff\", and score B is the second score in \"KS and Gini: one number for how well a score separates\".",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The dollar assumptions are the same for both: an average loss of $2,500 per fraud, $25 per review, and each review stops the fraud it sees. All numbers are made up.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Review the riskiest",
      "Frauds caught: A / B",
      "Cost of reviews",
      "Losses avoided minus review cost: A / B"
     ],
     "rows": [
      [
       "1% (2,000 reviews)",
       "500 / 300",
       "$50,000",
       "$1,200,000 / $700,000"
      ],
      [
       "3% (6,000)",
       "670 / 560",
       "$150,000",
       "$1,525,000 / $1,250,000"
      ],
      [
       "5% (10,000)",
       "750 / 690",
       "$250,000",
       "$1,625,000 / $1,475,000"
      ],
      [
       "10% (20,000)",
       "830 / 820",
       "$500,000",
       "$1,575,000 / $1,550,000"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "At the lender's 1 percent review rate, score A catches 500 frauds and score B 300, for the same 2,000 reviews. A is worth 200 x $2,500 = $500,000 a year more.",
     "Where to stop reviewing: a band pays while its fraud rate beats $25 / $2,500 = 1.00 percent. For score A, the band from 3 to 5 percent runs at 2.0 percent and is worth 80 x $2,500 - 4,000 x $25 = $100,000; the band from 5 to 10 percent runs at 0.8 percent and is worth -$50,000. So score A's best review rate is 5 percent, if the team can staff it.",
     "Label check: reviewers confirmed 184 of a random 200 fraud labels, 92.0 percent, with a 95 percent Wilson interval of 87.4 to 95.0 percent. So 5.0 to 12.6 percent of the fraud labels may be wrong; say so on the slide.",
     "Seasoning check: had the file held accounts only 3 months on book, and had a quarter of their fraud shown by then (a made-up share), a true 0.5 percent fraud rate would read as 0.125 percent."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** One slide: at your 1 percent review rate, score A catches 50 percent of fraud against 30 percent for score B, worth about $500,000 a year at this volume. The caveats: 40,000 declines have no outcome, and 8 percent of sampled fraud labels were not confirmed.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Taking a file of known fraud only. Without goods in their real proportion, precision and the false positive ratio can't be measured.",
     "Letting each vendor use its own labels or dollar assumptions. SentiLink's guide asks for every vendor to be tested on the same data over the same period, with dollar figures that compare like for like.",
     "Forgetting the good customers. Reviews and declines cost some of them; a full business case adds the good customers lost to the review cost, and counts extra approvals as a gain.",
     "Showing one average for the whole year when fraud is seasonal or an attack hit one month. Show results by quarter as well.",
     "Promising the retro result as the live result. The live score meets new fraud patterns and a changed mix of applicants, so plan to track capture at the cutoff after launch."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "Where does reviewing stop paying for score A in the worked example, and why?",
    "a": "Past the 5 percent edge. A band pays only above a fraud rate of $25 / $2,500 = 1.00 percent, and the next band runs at 0.8 percent."
   },
   {
    "q": "What does SentiLink ask for in the file itself?",
    "a": "A file representative of the full application population, at least 100,000 applications over at least 12 months, with declines tagged by reason."
   },
   {
    "q": "Why can the live score do worse than the retro study promised?",
    "a": "The live score meets new fraud patterns and a changed mix of applicants, so track capture at the cutoff after launch."
   }
  ],
  "sources": [
   {
    "title": "SentiLink, employer page: What goes into a SentiLink retrostudy (2026-05-05, read 2026-12-23)",
    "url": "https://www.sentilink.com/resources/blog/what-goes-into-a-sentilink-retrostudy",
    "why": "As-of scoring and look-ahead bias; at least 100,000 applications and 12 months; labels from fraud flags, charge-offs, closures and first payment defaults; 6 months of seasoning as a floor, 12 to 24 better; loss curves by fraud type; rejects with reason tags; a held-out dataset; the same data and period for every vendor, and dollar figures that compare like for like; free retrostudies."
   },
   {
    "title": "Socure, employer page: Sigma Synthetic Fraud (updated 2026-12-18, read 2026-12-23)",
    "url": "https://www.socure.com/products/sigma-synthetic-fraud",
    "why": "Send past applications with outcomes, including bust-outs and charge-offs; scored blind; compared at the same review rate."
   },
   {
    "title": "OCC Bulletin 2026-13: Model Risk Management, Revised Guidance (2026-04-17)",
    "url": "https://www.occ.gov/news-issuances/bulletins/2026/bulletin-2026-13.html",
    "why": "The April 2026 interagency guidance covers outcomes analysis and vendor products, is most relevant to banks with over $30 billion in assets, and sets no enforceable standards."
   },
   {
    "title": "OCC Economics Working Paper 2004-5: Specification and Informational Issues in Credit Scoring (2004-12 (older source; the views are the authors', not OCC policy))",
    "url": "https://occ.treas.gov/publications-and-resources/publications/economics/working-papers-archived/economic-working-paper-2004-5.html",
    "why": "Reject inference defined; augmented data adds no new information and a false sense of precision; experiments can be informative."
   },
   {
    "title": "Socure, employer page: Data Scientist II, Client Analysis (posting) (published 2026-12-22, read 2026-12-23)",
    "url": "https://jobs.ashbyhq.com/socure/095be3e2-8fbc-49c6-84cb-1d765d0a8576",
    "why": "Client Analysis: client data sets before and after a sale; backtesting, train, holdout and out-of-time analysis."
   },
   {
    "title": "SentiLink, employer page: Fraud Intelligence Analyst, Insurance (posting) (published 2026-12-12, read 2026-12-23)",
    "url": "https://jobs.ashbyhq.com/sentilink/8e9e2ec4-419f-4519-8b6d-314c825d3cb0",
    "why": "Fraud Intelligence work shapes how SentiLink wins and expands deals; narratives for partners."
   }
  ]
 },
 {
  "id": "ghr-sox-itgc",
  "title": "SOX IT general controls: what auditors test",
  "roles": [
   "pm",
   "devops"
  ],
  "topics": [
   "audits"
  ],
  "imp": {
   "pm": "more",
   "devops": "less"
  },
  "order": 80.18,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-sox-itgc",
  "sub": "Explain why a SOX audit reaches into IT, name the four control areas and how each is tested, and plan a Corporate IT project so its controls pass.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "What do SOX auditors test in IT, and how would you prepare a project for that?",
    "p": "Under SOX section 404, management reports yearly on internal control over financial reporting, and at larger companies such as Alarm.com the outside auditor gives an opinion too. The numbers come from IT systems, so auditors test their IT general controls: change management, logical access, separation of duties and IT operations. As program manager I build in evidence: approved tickets before changes, separate builders and deployers, quarterly access reviews, and tool records from day one.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "**SOX section 404** makes management report each year on **internal control over financial reporting (ICFR)**, and at larger filers such as Alarm.com the outside auditor also attests to it.",
     "**IT general controls (ITGCs)** cover the systems that produce the numbers: **change management**, **logical access** (with user access reviews and privileged access), **separation of duties** and **IT operations** such as job scheduling and backups.",
     "An auditor tests **design** (would the control prevent or detect the error if it ran as described?) and **operating effectiveness** (did it run that way through the period?) by sampling from a complete **population** and inspecting evidence the system produced, since asking people is never enough on its own.",
     "Severity runs from a **deficiency** (a control missing or not working) to a **significant deficiency** (worth the audit committee's attention) to a **material weakness** (a reasonable possibility that a material misstatement is not prevented or detected in time), and one material weakness means ICFR is not effective.",
     "The program manager's part: controls written into the plan as requirements, approval in the ticket before release, builders who cannot release alone, access reviewed every quarter, and evidence kept as the work happens."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for Alarm.com, Program Manager, Corporate IT (#69): the card's panel or final round (More important) lists change control in an audited company (SOX, SOC 2) as a likely question, inferred from the posting, which prefers experience in SOX, SOC 2 and ISO 27001 environments; the card's Missing list names SOX IT general controls. Less important for Verisign, Site Reliability Engineer, AI Platform (#39): Verisign is also a public company, and the posting puts platform maintenance under change management and names the access lifecycle; no round is known to test SOX itself.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**Does SOX cover every system Corporate IT runs?** No. Only systems that matter to the financial statements, such as the ERP and billing; SEC guidance has management evaluate only the IT general controls that financial reporting controls need.",
     "**What is the difference between design and operating effectiveness?** Design: would the control, done as described by someone with the right authority and skill, stop or catch the error? Operating effectiveness: did it run that way through the period?",
     "**What evidence do you keep for one change?** The ticket with its approval time before release, the test result, and the deploy record showing who released it, so an auditor can match every deploy to an approved ticket.",
     "**Your team is too small to split building and deploying. What do you do?** Add a compensating control: a second person reviews each week's deploy log against approved tickets, with recorded sign-off; AS 2201 tells auditors to weigh such controls at smaller companies.",
     "**What happens if the auditor finds a material weakness?** Management must disclose it in the annual report and cannot call ICFR effective, and the auditor's opinion on ICFR is adverse."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Calling SOX a security certification. It is a financial reporting law; IT controls matter only because the financial numbers depend on the systems.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying a control works because nothing went wrong. Auditors test evidence that it ran, such as an approval dated before the release, not the absence of incidents.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Offering a screenshot taken today for a control that ran in March. Evidence must come from the time the control ran, ideally produced by the tool itself.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Counting an approval given after the release. The control is approval before release, so a late approval is an exception even if the change was fine.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "**The law.** The Sarbanes-Oxley Act of 2002 (SOX) is a US law for public companies. Section 404(a) makes management assess and report each year on its **internal control over financial reporting (ICFR)**. Section 404(b) makes the outside auditor attest to that assessment under PCAOB standards (the PCAOB is the board that sets audit standards for public companies). 404(b) does not apply to emerging growth companies, and section 404(c) exempts companies that are neither accelerated nor large accelerated filers, in short the smaller public companies. This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**ICFR** is the SEC's term for the process that gives reasonable assurance that the financial statements are reliable: records that accurately reflect transactions, transactions recorded so the statements can be prepared, spending only as management authorizes, and timely prevention or detection of unauthorized use of company assets (17 CFR 240.13a-15(f)).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**IT general controls (ITGCs)** are controls over the IT environment, not over one transaction. The SEC's 2007 guidance for management lists them as program development, program changes, computer operations, and access to programs and data. They matter because automated controls and system reports, such as an ERP that blocks a payment without a matching invoice, can be trusted only if nobody could change the program or its data without approval. The same guidance says IT general controls alone ordinarily do not address financial reporting risks: they hold up the other controls.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**The four areas.** **Change management**: every change to a program or its configuration is requested, tested, approved and released by someone allowed to. **Logical access**: accounts are granted with an approval, checked on a schedule in a **user access review**, and removed when people leave; **privileged access**, such as administrator and database owner roles, stays with a few named people. **Separation of duties**: no one person can both make a change and release it, or both create a vendor and pay it. **IT operations**: scheduled jobs such as the nightly billing run are monitored and their failures fixed, and backups run and can be restored.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Severity.** PCAOB AS 2201 defines a **deficiency** as a control whose design or operation does not let staff prevent or detect misstatements on time; a **significant deficiency** as one less severe than a material weakness yet important enough to merit the attention of those who oversee financial reporting; and a **material weakness** as a deficiency, or a combination, with a reasonable possibility that a material misstatement of the annual or interim statements will not be prevented or detected on time. Under Regulation S-K Item 308, management must disclose any material weakness and may not conclude that ICFR is effective while one exists.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "Alarm.com's annual report for 2025 marks it as a large accelerated filer, with the auditor's attestation on ICFR (as of 2026-12-23). Its Corporate IT team runs company-wide SaaS tools, the service desk, networking and Azure infrastructure, and the posting prefers experience in audited environments (SOX, SOC 2, ISO 27001). Any of those systems that feeds the financial statements, such as billing or the ERP, or the sign-in system that controls access to them, can be in scope, so each project's plan, cutover and access design must leave evidence. Ask early which systems are in scope.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The Alarm.com card expects a panel question on how change control works in an audited company. Verisign (#39) files a 10-K too, and its posting puts platform maintenance under change management, so the same habits help there: approved changes, reviewed access and kept records. For the access lifecycle itself, from hire to departure and the record an auditor checks, read Access lifecycle: joiners, movers and leavers.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "**Scope.** Start from the significant accounts in the financial statements (revenue, receivables, cash), find the processes and systems behind them, and test only the IT general controls those systems need.",
     "**Walk-through.** The auditor follows one transaction from start to the ledger through the same documents and systems the staff use, and checks that the described controls exist.",
     "**Design test.** For each control: would it, done as described by a person with the right authority and skill, prevent or detect the error?",
     "**Operating test.** The auditor asks for the full population, such as every production change to billing in the period, pulled from the system, and checks that the list is complete. It picks a sample and inspects each item: approval before release, testing, who released it. It may also watch the control run or redo it. Asking staff is never enough on its own.",
     "**Interim and roll-forward.** Many tests run before year end; the auditor then gets evidence for the remaining months up to year end.",
     "**Evaluate exceptions.** Each failed item is an exception. The auditor asks what could go wrong, how big the error could be, and whether another control would catch it (a **compensating control**), then rates the deficiency.",
     "**Report.** Material weaknesses go in writing to management and the audit committee, significant deficiencies to the audit committee, and all deficiencies to management. A material weakness leads to an adverse opinion on ICFR.",
     "**Your part as program manager.** Write the controls into the project plan as requirements; set up the ticket and release tools so the approval comes before release and is recorded; set roles so builders cannot release alone; schedule the access reviews; and keep the evidence from the first day of the period, not at audit time."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, testing change approvals for billing",
    "p": "The auditor tests the control 'every production change to the billing system has an approved ticket before release' for January 1 to September 30. The deploy tool lists 180 deploys: 176 link to a change ticket and 4 link to none. The auditor picks 25 deploys at random from all 180.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Sampled deploys",
      "Count",
      "Result"
     ],
     "rows": [
      [
       "Approved before release",
       "23",
       "Pass"
      ],
      [
       "Approved, but only after release",
       "1",
       "Exception"
      ],
      [
       "No ticket (an emergency fix never written up)",
       "1",
       "Exception"
      ],
      [
       "Total sampled",
       "25",
       "2 exceptions"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Before sampling: 180 deploys against 176 linked tickets means 4 deploys have no ticket at all. Expect the auditor to ask about every one of them.",
     "Exception rate in the sample: 2 of 25, or 8%. The late approval counts, because the control is approval before release.",
     "Rate the deficiency: an unapproved billing change could misstate revenue. A monthly revenue reconciliation that finance reviews might catch a wrong change, as a compensating control; the auditor decides how much weight it carries.",
     "Fix it in the tool, not by reminders: the release pipeline refuses a deploy without an approved ticket, an emergency change gets a short ticket approved before release and its full record within one business day, and a second person reviews the weekly deploy list."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** 2 of 25 sampled deploys (8%) failed the control, and 4 of 180 had no ticket at all. That is a deficiency for the auditor to rate. The lasting fix is a release gate that the tool enforces and records.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Collecting evidence at audit time. Screenshots made months later do not show that the control ran then; let the tools keep the record as the work happens.",
     "Approving in chat or email outside the ticket. The auditor cannot tie it to the deploy, so it counts as missing.",
     "Giving developers standing production access 'just in case'. That breaks separation of duties; grant time-limited access through a ticket instead.",
     "Running an access review on a list typed by hand. Pull the user list from the system itself, or the review proves nothing.",
     "Reviews that approve everything. A quarterly review that never removes anyone, and keeps no record of what was checked, reads as a rubber stamp."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "Why do IT general controls matter to a financial audit?",
    "a": "Automated controls and system reports, such as an ERP blocking a payment without a matching invoice, can be trusted only if nobody can change the program or data without approval."
   },
   {
    "q": "What makes a quarterly access review count as evidence?",
    "a": "A user list pulled from the system itself and a record of what was checked; a review that never removes anyone reads as a rubber stamp."
   },
   {
    "q": "What does the auditor do in a walk-through?",
    "a": "Follows one transaction from start to the ledger through the same documents and systems the staff use, and checks that the described controls exist."
   }
  ],
  "sources": [
   {
    "title": "Cornell LII: 15 U.S.C. 7262, Management assessment of internal controls (SOX section 404) (as of 2026-12-23)",
    "url": "https://www.law.cornell.edu/uscode/text/15/7262",
    "why": "404(a) management report, 404(b) auditor attestation and the emerging growth company exception, 404(c) exemption for smaller filers"
   },
   {
    "title": "Cornell LII: 17 CFR 240.13a-15, Issuer's disclosure controls and procedures (as of 2026-12-23)",
    "url": "https://www.law.cornell.edu/cfr/text/17/240.13a-15",
    "why": "the definition of internal control over financial reporting and the yearly evaluation"
   },
   {
    "title": "Cornell LII: 17 CFR 229.308 (Regulation S-K Item 308), Internal control over financial reporting (as of 2026-12-23)",
    "url": "https://www.law.cornell.edu/cfr/text/17/229.308",
    "why": "material weaknesses must be disclosed, and management may not call ICFR effective while one exists"
   },
   {
    "title": "SEC: Release 33-8810, Management's Report on Internal Control Over Financial Reporting (interpretive guidance) (2007, effective 2007-06-27)",
    "url": "https://www.sec.gov/rules/interp/2007/33-8810.pdf",
    "why": "the IT general control areas; evaluate only the ITGCs that financial reporting controls depend on; ITGCs alone rarely address a risk"
   },
   {
    "title": "PCAOB: AS 2201, An Audit of Internal Control Over Financial Reporting (as of 2026-12-23)",
    "url": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201",
    "why": "walk-throughs, design and operating tests, interim testing, deficiency definitions, written communications, alternative controls at smaller companies, adverse opinion"
   },
   {
    "title": "PCAOB: AS 1105, Audit Evidence (as of 2026-12-23)",
    "url": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS1105",
    "why": "information the company produces must be tested for accuracy and completeness; inquiry alone is not sufficient"
   },
   {
    "title": "Alarm.com Holdings: Form 10-K for fiscal year 2025, cover page (filed 2026, read 2026-12-23)",
    "url": "https://www.sec.gov/Archives/edgar/data/1459200/000145920026000005/alrm-20251231.htm",
    "why": "large accelerated filer, with the auditor's attestation on ICFR"
   }
  ]
 },
 {
  "id": "ghr-soc-reports",
  "title": "SOC reports: SOC 1, SOC 2, Type I and Type II",
  "roles": [
   "pm"
  ],
  "topics": [
   "audits"
  ],
  "imp": {
   "pm": "less"
  },
  "order": 80.19,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-soc-reports",
  "sub": "Tell the three SOC reports and the two types apart, and read a custodian's SOC 1 Type II the way its clients' auditors do.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "What is the difference between a SOC 1 and a SOC 2, and between Type I and Type II?",
    "p": "A SOC 1 covers a service company's controls relevant to its clients' financial reporting, for those clients and their auditors. A SOC 2 covers security, availability, processing integrity, confidentiality or privacy. A Type I covers design on one date; a Type II also tests that controls worked through a period, often 12 months. On a custodian's SOC 1 Type II I read the opinion, period, exceptions, controls left to clients, and any carved-out providers.",
    "tier": "less"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "**SOC 1**: controls at a **service organization** likely to be relevant to its clients' (the **user entities'**) internal control over financial reporting, written for those clients and their auditors.",
     "**SOC 2** covers controls relevant to the Trust Services Criteria (security, availability, processing integrity, confidentiality, privacy), and a **SOC 3** is a general-use report on the same criteria without the detailed tests.",
     "**Type I** covers the fairness of the system description and the suitability of the design as of a specified date, and **Type II** adds operating effectiveness throughout a specified period, with each test and its results.",
     "**Complementary user entity controls (CUECs)** are controls the service organization assumes its clients run, and without them the report's comfort does not reach that client.",
     "**Carve-out** leaves a subservice organization's controls (a cloud host, a sub-custodian) out of the description and the tests, while **inclusive** puts them in."
    ],
    "tier": "less"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "Less important for Coinbase, Specialist, Custody Product Operations (#138): the card lists what a SOC 1 Type II report on a custodian's controls means as missing, and Coinbase says Coinbase Custody Trust Company keeps SOC 1 Type II and SOC 2 Type II reports; the posting names controls but no audit, and no round is known to test it. Also useful for Alarm.com, Program Manager, Corporate IT (#69), whose SOX auditor can rely on vendors' SOC 1 reports.",
    "tier": "less"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**Which report does a hedge fund's auditor ask a custodian for?** The SOC 1 Type II: it covers controls that bear on the fund's financial statements, such as recording deposits, withdrawals and balances, and tests them over a period.",
     "**Can a SOC 2 replace a SOC 1 for a financial statement audit?** Usually not: the SOC 1 is the one written for user auditors and financial reporting objectives, while a SOC 2 is built on the Trust Services Criteria.",
     "**How much weight does a bridge letter carry?** Less than the report: it is management's own statement that nothing material changed, and Microsoft, for one, calls its bridge letters self-attestations, not examinations by the auditor.",
     "**The report lists exceptions. Is the report bad?** Not by itself: read the test, how many items failed and management's response, then ask whether it touches a control you rely on and whether your controls cover the gap.",
     "**Who is a SOC 1 meant for?** The service organization, its clients and the clients' auditors, so share it only through the channel your company approves."
    ],
    "tier": "less"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Treating a Type I as proof that controls work. It covers the design on one date and tests nothing over time.",
    "tier": "less"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Skipping the CUECs. If the client does not run the controls the report assumes, such as keeping its list of approvers current, the report does not cover that client's risk.",
    "tier": "less"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Reading a carve-out report as if it covered the cloud host or sub-custodian. Their controls are outside the auditor's scope; you need other evidence, such as their own report.",
    "tier": "less"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Giving a bridge letter the weight of the report. It is management's statement, not a tested opinion.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "**SOC** stands for System and Organization Controls: reports by a CPA firm (the **service auditor**) on the controls of a **service organization**, a company that does work for other companies (its **user entities**), such as a payroll processor, a cloud host, or a custodian that holds clients' assets. The AICPA (American Institute of CPAs) defines the reports. SOC 1 reports are issued under attestation standard AT-C section 320, and SOC 2 under AT-C section 205 with the AICPA's SOC 2 guide; both sit in the attestation standards recodified as SSAE No. 18 (Statements on Standards for Attestation Engagements).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**The three reports.** A **SOC 1** covers controls likely to be relevant to the user entities' internal control over financial reporting; the AICPA says it is meant for the user entities and the CPAs who audit their financial statements (the **user auditors**). A **SOC 2** covers controls relevant to security, availability, processing integrity, confidentiality or privacy, judged against the Trust Services Criteria. A **SOC 3** is the general-use report on the same criteria, without the detailed test results, so a company can hand it to anyone.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**The two types.** In GAO's Financial Audit Manual (June 2025), a Type 1 report covers the fairness of management's description of the system and the suitability of the design of controls as of a specified date. A Type 2 adds the operating effectiveness of the controls throughout a specified period, and lists the auditor's tests and their results. Type I and Type 1 are the same thing written two ways.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**The parts of a SOC 1 Type II.** The service auditor's report with the **opinion**; management's assertion; management's **description of the system**, with the **control objectives** (what the controls must achieve, such as 'client withdrawals are authorized') and the controls that meet each one; the tests of controls and their results, including **exceptions** (items where a control did not work as described); and often other information from management, such as its responses to exceptions, which the opinion does not cover.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**CUECs and subservice organizations.** CUECs are controls that the service organization's management assumes, in designing its service, that user entities will put in place, and that are needed to achieve the control objectives. A **subservice organization** is the service organization's own vendor. Under the **inclusive method** the description includes its services and its relevant control objectives and controls; under the **carve-out method** the description names its services but leaves its control objectives and controls out of the description and out of the service auditor's scope (AT-C 320.08, as quoted in GAO's manual).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Period and bridge letter.** A Type II covers a stated period; Microsoft's run from October 1 to September 30 and come out a few months after the end. When the user's year ends later, the user auditor may review a **bridge letter** (also called a gap letter) from the service organization on whether its controls changed materially, review a report for another period, or test the controls directly, and asks management about changes (GAO manual, section 640, June 2026).",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "Coinbase's custody page says Coinbase Custody Trust Company, a New York trust company and qualified custodian, maintains SOC 1 Type II and SOC 2 Type II audits by Deloitte & Touche (custody page, read 2026-12-23). Coinbase's blog also announced initial SOC 1 and SOC 2 Type 2 reports for its Prime brokerage (reported by CoinDesk on 2022-12-13) and a SOC 2 Type 1 for staking (April 2, 2025, updated July 29, 2025). Institutional clients and their auditors read these reports.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "A Custody Product Operations specialist owns launches, migrations and delistings with decision records and Legal and Compliance checkpoints. A changed procedure can change a control that a later report tests, so each procedure has to keep its evidence: who approved, when, under which written step. When a client asks about the latest report, know what it does and does not cover, and route the request to the team that shares it.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "**Identify the report**: SOC 1 or SOC 2, Type I or Type II, which legal entity and which services (for example, custody of digital assets for institutional clients).",
     "**Check the period** against your own year: how many months overlap, and how old the tests are.",
     "**Read the opinion.** An unmodified opinion says the description is fair and the controls were suitably designed and operated effectively for the stated objectives. If the opinion is modified, read first which objectives it names.",
     "**Match the control objectives to your risks**, for example client onboarding, deposits and withdrawals, approvals for moving assets, key management, and reconciling balances to the books.",
     "**Read the tests and exceptions**: what was tested, how many items, how many failed, and management's response. Decide whether an exception touches a control you rely on.",
     "**List the CUECs** and check that your organization runs each one, with its own evidence.",
     "**Find the subservice organizations** and the method used. For carved-out ones, get their own report or other evidence.",
     "**Cover the gap** after the period: a bridge letter, questions about changes, and more work if your auditor needs it."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, does the custodian's report cover the fund's year?",
    "p": "A fund's fiscal year runs January 1 to December 31, 2026. Its custodian's SOC 1 Type II covers October 1, 2025 to September 30, 2026, with an unmodified opinion. The tests list one exception, and the cloud host is carved out.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Item",
      "What the report says",
      "What the fund's team does"
     ],
     "rows": [
      [
       "Period",
       "October 1, 2025 to September 30, 2026",
       "Covers 9 of the fund's 12 months; ask for a bridge letter for October 1 to December 31, 2026"
      ],
      [
       "Exception",
       "1 of 40 sampled withdrawals had one approver instead of the required two",
       "Check whether a fund withdrawal was affected, and whether the fund's own monthly reconciliation would catch a wrong one"
      ],
      [
       "CUECs",
       "Clients keep their list of authorized approvers current and review their statements each month",
       "Keep evidence of both"
      ],
      [
       "Carve-out",
       "The cloud host's controls are left out",
       "Get the host's own SOC report, or other evidence"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Coverage: January 1 to September 30, 2026 is 9 of 12 months, or 75% of the fund's year. October to December, 3 months, needs a bridge letter and questions about changes.",
     "Exception: 1 of 40 is 2.5% of the sample. Two-person approval protects client assets, so one failed item still matters.",
     "CUECs: the report assumes the fund runs two controls of its own. The fund's auditor will ask for that evidence.",
     "Carve-out: the custodian's report says nothing about the cloud host's controls, so that evidence must come from somewhere else."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** The report gives tested comfort for 75% of the year. The 3-month gap, the one exception and the carved-out host are the three follow-ups, and the custodian's report alone closes none of them.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Reading only the opinion. An unmodified opinion can sit on top of exceptions worth knowing.",
     "Using last year's report for this year's period.",
     "Answering a financial auditor's request with a SOC 2 because it is the report on hand.",
     "Forgetting the CUECs after onboarding. The client's own controls must keep running and leave evidence.",
     "Sending a SOC 1 to anyone who asks. It is written for clients and their auditors; share it through the channel your company approves."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "What is a complementary user entity control, and what is one example?",
    "a": "A control the service organization assumes its clients run, such as keeping their list of authorized approvers current or reviewing their statements each month."
   },
   {
    "q": "How does a SOC 3 differ from a SOC 2?",
    "a": "Both cover the Trust Services Criteria, but a SOC 3 is a general-use report without the detailed test results, so a company can hand it to anyone."
   },
   {
    "q": "Why does a changed custody procedure matter for the next SOC report?",
    "a": "It can change a control that a later report tests, so each procedure must keep its evidence: who approved, when, and under which written step."
   }
  ],
  "sources": [
   {
    "title": "AICPA and CIMA: SOC 1, SOC for Service Organizations: ICFR (as of 2026-12-23)",
    "url": "https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-1",
    "why": "SOC 1 is meant for user entities and their auditors, on controls relevant to their financial reporting"
   },
   {
    "title": "AICPA and CIMA: SOC 2, SOC for Service Organizations: Trust Services Criteria (as of 2026-12-23)",
    "url": "https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2",
    "why": "the five categories: security, availability, processing integrity, confidentiality, privacy"
   },
   {
    "title": "AICPA and CIMA: Explore SOC for Service Organizations, information for CPAs (2021-10-18)",
    "url": "https://www.aicpa-cima.com/resources/article/explore-soc-for-service-organizations-information-for-cpas",
    "why": "SOC 3 is the Trust Services Criteria report for general use"
   },
   {
    "title": "GAO and CIGIE: Financial Audit Manual, Volume 1 (GAO-25-107705), glossary (2025-06)",
    "url": "https://www.gao.gov/assets/gao-25-107705.pdf",
    "why": "definitions of Type 1 and Type 2 reports and of complementary user entity controls"
   },
   {
    "title": "GAO and CIGIE: Financial Audit Manual, Volume 2 (GAO-26-107706), section 640 (2026-06)",
    "url": "https://www.gao.gov/assets/gao-26-107706.pdf",
    "why": "inclusive and carve-out methods, quoting AT-C 320.08; bridge or gap letters and other procedures for the time after the report period; reports under AT-C 320"
   },
   {
    "title": "Microsoft Learn: System and Organization Controls (SOC) 2 Type 2 (2026-06-02)",
    "url": "https://learn.microsoft.com/en-us/compliance/regulatory/offering-soc-2",
    "why": "the standards behind a SOC 2; October to September report periods; bridge letters are self-attestations, issued each quarter"
   },
   {
    "title": "Coinbase: Custody (Coinbase Prime) (read 2026-12-23)",
    "url": "https://www.coinbase.com/prime/custody",
    "why": "Coinbase Custody Trust Company maintains SOC 1 Type II and SOC 2 Type II audits by Deloitte & Touche"
   },
   {
    "title": "Coinbase blog: Announcing SOC 2 Type 1 for Coinbase Staking (2025-04-02, updated 2025-07-29; seen as a search summary on 2026-12-23)",
    "url": "https://www.coinbase.com/blog/announcing-soc-2-type-1-for-coinbase-staking",
    "why": "a SOC 2 Type 1 for staking, by Deloitte"
   },
   {
    "title": "Coinbase blog: Coinbase, Inc. completes initial Prime Broker (Prime) SOC 1 and SOC 2, Type 2 reports (2022 (reported by CoinDesk on 2022-12-13); title seen in search results on 2026-12-23)",
    "url": "https://www.coinbase.com/blog/coinbase-inc-completes-initial-prime-broker-prime-soc-1-and-soc-2-type-2",
    "why": "Prime's first SOC 1 and SOC 2 Type 2 reports"
   },
   {
    "title": "PCAOB: AS 2201, Appendix B, use of service organizations (as of 2026-12-23)",
    "url": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201",
    "why": "a SOX auditor can use a service auditor's report on controls and their operating effectiveness, and must weigh the time between the report and the assessment date"
   },
   {
    "title": "AICPA: Illustrative SOC 3 report (read 2026-12-23)",
    "url": "https://www.aicpa-cima.com/resources/download/illustrative-soc-3-r-report",
    "why": "A SOC 3 holds the assertion, the system boundaries, the commitments and the opinion, and no test results are listed."
   }
  ]
 },
 {
  "id": "ghr-audit-data",
  "title": "Audit data basics: trial balance, mapping and control matrix",
  "roles": [
   "solutions",
   "pm"
  ],
  "topics": [
   "audits"
  ],
  "imp": {
   "solutions": "skip",
   "pm": "skip"
  },
  "order": 80.2,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-audit-data",
  "sub": "Load a client's trial balance and control matrix into audit software, check that it balances, and say how SOC 2 and SOX engagements run.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "What is a trial balance, and what do you load and check when you set up an audit?",
    "p": "A trial balance lists every general ledger account with its balance on one date, and total debits equal total credits. Setting up an audit, I map each client account to the firm's standard group, check that the signed values sum to 0, and load the risk and control matrix: each risk, its control, owner, frequency and test. Then the engagement runs: scope, walk-throughs, testing over the period, and the report.",
    "tier": "skip"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "**Trial balance**: every general ledger account with its number, name, type and balance at a date, and because debits equal credits, the values add up to 0 when debits are positive and credits negative.",
     "**Chart of accounts mapping**: each client account goes to a group in the audit firm's own chart of accounts, which rolls up to financial statement lines, so the same templates and tests work for every client.",
     "**Risk and control matrix**: usually one row per control, with the risk it covers, the control activity, owner, frequency, manual or automated, preventive or detective, and the test and its result.",
     "**PBC list** (prepared by client): the auditor's request list of documents and system exports, each with an owner and a due date.",
     "**Engagements**: a SOC 2 runs scope, an optional readiness check, the observation period, requests, testing and the report, while a SOX audit runs planning and risk assessment, walk-throughs, interim testing, year-end testing and the report on deficiencies."
    ],
    "tier": "skip"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "Can skip for Fieldguide, Implementation Analyst (#37): the posting named importing trial balances and control matrices, mapping fields and validating configurations, but it closed (HTTP 404 on 2026-12-23), so it cannot be More important. Less important for Alarm.com, Program Manager, Corporate IT (#69): the auditors' control matrix and request list decide which tickets, user lists and logs its projects must produce; no round is known to test them.",
    "tier": "skip"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**The trial balance does not sum to 0. What do you do?** Stop before mapping and find the cause, such as a flipped sign, missing account, leftover subtotal row or wrong date, then ask the client for a corrected file.",
     "**Why map to the firm's groups instead of using the client's accounts?** Clients name and number accounts differently; one standard set lets the firm reuse its templates, tests and comparisons across clients and years.",
     "**What is a control's frequency, and why does it matter?** How often it runs, from every transaction to once a year; it sets the size of the population the auditor samples from.",
     "**How do a SOC 2 Type II period and a SOX year differ?** A SOC 2 Type II covers a period the company and auditor choose, often 12 months; a SOX audit concludes on ICFR at fiscal year end, rolling interim tests forward.",
     "**Where do the auditor's populations come from?** From systems of record, such as the HR system for leavers and the deploy tool for changes, with a note on how each was pulled, because auditors check completeness."
    ],
    "tier": "skip"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Entering credits as positive numbers. The file then sums to twice the credits instead of 0.",
    "tier": "skip"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Mapping by account name alone. Deferred revenue is a liability, not revenue; use the account type, and ask when unsure.",
    "tier": "skip"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Treating the control matrix as a list of policies. Each row must name a control that someone or something performs, with evidence the auditor can test.",
    "tier": "skip"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Fixing the client's numbers yourself. Ask for a corrected export, so every number still traces back to the client's system.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "A **general ledger** is the accounting system's full record of entries. A **trial balance** is a list taken from it on one date: every account with its number, name, type and balance. In double-entry bookkeeping each entry has equal debits and credits, so total debits equal total credits. Software that stores one signed value per account (debits positive, credits negative) checks this by adding all the values: the sum must be 0. Fieldguide's import, for example, needs Account Number, Account Name, Account Value and Account Type (Asset, Liability, Equity, Income or Expense), requires each account number to be unique, and shows Unbalanced when the values do not add up to 0, though it still lets you import.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "p": "**Chart of accounts mapping** links the client's accounts to the audit firm's own chart of accounts: standard groups such as Cash, Accounts receivable or Revenue that roll up into financial statement lines. In Fieldguide, its AI suggests a group from the firm's chart of accounts for each account; a person reviews the Mapped Group column, and Finalize Import stays disabled until every account has a group and that person clicks \"Yes, I've reviewed\".",
    "tier": "skip"
   },
   {
    "part": "deep",
    "p": "A **risk and control matrix** (Fieldguide calls it a risk control matrix) is the table the audit runs on: what could go wrong, which control prevents or detects it, and how the auditor will test it. In Fieldguide each sheet has its own CSV import template; Section is required (as is Control Activity if the sheet has it), a blank Control Key gets a unique key assigned, and data imports only into a sheet with no existing rows.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "p": "A **PBC list** (prepared by client) is the request list: each item the auditor needs, such as a user listing, a change log or a bank statement, with an owner and a due date. Fieldguide can file client uploads in a dedicated Prepared by Client folder.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "Fieldguide sells an AI platform to audit and advisory firms for cybersecurity, privacy and financial audits. Its Implementation Analyst posting put data migration at the center: importing trial balances and control matrices, mapping fields and validating configurations. That posting closed by 2026-12-23, but its card names a related open role, Implementation Consultant, Audit, and the same data comes up in any audit software implementation. For Alarm.com's Corporate IT, the outside auditor's control matrix and request list decide which tickets, user lists and logs a project must be able to produce.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "**SOC 2, scope**: agree on the system (product, infrastructure, people, data) and which of the five Trust Services categories the report covers.",
     "**SOC 2, readiness (optional)**: a practice review before the real period that finds missing controls and missing evidence.",
     "**SOC 2, the period**: a Type I tests the design as of one date; a Type II needs an observation period, often 12 months, in which each control runs and leaves evidence.",
     "**SOC 2, requests and testing**: the auditor sends the request list, samples each population, inspects the evidence and writes up exceptions with management's responses; the report comes out after the period ends.",
     "**SOX, planning and risk assessment**: start from the financial statements, pick the significant accounts and their risks, and choose the controls to test from the top down.",
     "**SOX, walk-throughs**: follow one transaction from start to the ledger through the real documents and systems, and confirm the controls exist as described.",
     "**SOX, interim testing**: test controls partway through the year, then gather evidence for the remaining months (the roll-forward).",
     "**SOX, year-end testing and reporting**: test the year-end close and the roll-forward, then rate the deficiencies and report them: material weaknesses to management and the audit committee, significant deficiencies to the audit committee, all deficiencies to management."
    ],
    "tier": "skip"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, a five-account trial balance, mapped and checked",
    "p": "A client exports its trial balance as of December 31, 2026, with debits positive and credits negative. It has one account of each type.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Account (type)",
      "As exported",
      "Corrected",
      "Mapped to"
     ],
     "rows": [
      [
       "1000 Cash (Asset)",
       "120,000",
       "120,000",
       "Cash"
      ],
      [
       "2000 Accounts payable (Liability)",
       "-15,000",
       "-15,000",
       "Accounts payable"
      ],
      [
       "3000 Common stock (Equity)",
       "-50,000",
       "-50,000",
       "Stockholders' equity"
      ],
      [
       "4000 Subscription revenue (Income)",
       "200,000",
       "-200,000",
       "Revenue"
      ],
      [
       "6000 Salaries (Expense)",
       "145,000",
       "145,000",
       "Operating expenses"
      ],
      [
       "Sum",
       "400,000",
       "0",
       ""
      ]
     ]
    },
    "tier": "skip"
   },
   {
    "part": "deep",
    "ol": [
     "Add the exported values: 120,000 - 15,000 - 50,000 + 200,000 + 145,000 = 400,000. The sum is not 0, so the file is unbalanced.",
     "Half of 400,000 is 200,000, exactly the revenue balance. Revenue is a credit, so its sign was flipped: one wrong sign moves the sum by twice that balance.",
     "With revenue at -200,000 the sum is 0: debits of 120,000 + 145,000 = 265,000 equal credits of 15,000 + 50,000 + 200,000 = 265,000.",
     "Map each account to its line, then check the statements: net income is 200,000 - 145,000 = 55,000, and assets of 120,000 equal liabilities of 15,000 plus equity of 50,000 plus the year's income of 55,000."
    ],
    "tier": "skip"
   },
   {
    "part": "deep",
    "p": "**Result:** The corrected file sums to 0, and the mapped balance sheet balances at 120,000. A sum of exactly twice one balance points to a flipped sign; ask the client for a corrected export rather than editing it yourself.",
    "tier": "skip"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Mapping a contra account to the wrong group, such as the allowance for doubtful accounts, a credit balance that reduces receivables, mapped to liabilities.",
     "Loading the wrong date: a November 30 trial balance for a December 31 year end.",
     "Putting several controls in one matrix row. Each control gets its own test and result.",
     "Starting Type II testing on months that left no evidence. The period can only start once the controls run and are recorded.",
     "Importing a control matrix into a sheet that already has rows. Fieldguide imports only into an empty sheet."
    ],
    "tier": "skip"
   }
  ],
  "check": [
   {
    "q": "What is a PBC list?",
    "a": "The auditor's list of requested items, such as a user listing, a change log or a bank statement, each with an owner and a due date."
   },
   {
    "q": "Name a contra account that is easy to map to the wrong group, and say why.",
    "a": "The allowance for doubtful accounts: it has a credit balance but reduces receivables, so it does not belong with liabilities."
   },
   {
    "q": "In Fieldguide, what must happen before you can finalize a trial balance import?",
    "a": "Every account needs a group in the Mapped Group column. The AI suggests one. A person checks it and clicks \"Yes, I've reviewed\" to enable Finalize Import."
   }
  ],
  "sources": [
   {
    "title": "Fieldguide Help Center: Set up a trial balance sheet (read 2026-12-23; the page said it was updated over 3 weeks earlier)",
    "url": "https://help.fieldguide.io/en/articles/9648336-set-up-a-trial-balance-sheet",
    "why": "required columns and account types, unique account numbers, AI group suggestions from the firm's chart of accounts, the check that values sum to 0"
   },
   {
    "title": "Fieldguide Help Center: Import a sheet (2026-10-22)",
    "url": "https://help.fieldguide.io/en/articles/7207218-import-a-sheet",
    "why": "the risk control matrix sheet, required columns, control keys, the empty-sheet rule, the preview with warnings"
   },
   {
    "title": "Fieldguide changelog: Prepared by Client, a dedicated folder for client request files (seen as a search summary on 2026-12-23)",
    "url": "https://changelog.fieldguide.io/prepared-by-client-a-dedicated-folder-for-client-request-files-341588",
    "why": "PBC means prepared by client; new requests default to that folder"
   },
   {
    "title": "AICPA and CIMA: SOC 2, SOC for Service Organizations: Trust Services Criteria (as of 2026-12-23)",
    "url": "https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2",
    "why": "the five Trust Services categories a SOC 2 can cover"
   },
   {
    "title": "Microsoft Learn: System and Organization Controls (SOC) 2 Type 2 (2026-06-02)",
    "url": "https://learn.microsoft.com/en-us/compliance/regulatory/offering-soc-2",
    "why": "a 12-month Type 2 period, reports issued after it ends, Type 1 reports for new services"
   },
   {
    "title": "PCAOB: AS 2201, An Audit of Internal Control Over Financial Reporting (as of 2026-12-23)",
    "url": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201",
    "why": "top-down choice of controls, walk-throughs, interim testing and roll-forward, written communication of deficiencies"
   }
  ]
 },
 {
  "id": "ghr-comms-records",
  "title": "Records rules for messages: SEC 17a-4, FINRA 3110, CFTC 1.35",
  "roles": [
   "solutions"
  ],
  "topics": [
   "audits"
  ],
  "imp": {
   "solutions": "more"
  },
  "order": 80.21,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-comms-records",
  "sub": "Say what US rules make broker-dealers and futures firms keep and review, what the off-channel cases cost, and what an archive must prove.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "Which rules make broker-dealers and futures firms keep and review their communications?",
    "p": "SEC Rule 17a-4 makes broker-dealers keep business communications at least 3 years, in WORM storage or an audit-trail system. FINRA Rule 3110 adds documented principal review; CFTC Rule 1.35 has many futures firms keep calls that lead to trades. After $2.3 billion in SEC off-channel penalties, buyers need proof that every channel is captured, kept, reviewed, held and produced. The SEC's December 2026 proposal would add a safe harbor for reasonably designed prevention policies.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "**SEC Rule 17a-4**: a broker-dealer keeps the business communications it sends and receives for at least 3 years, the first 2 easily accessible, in **WORM storage** or, since the 2022 amendments, a system with a complete time-stamped **audit trail**.",
     "**FINRA Rule 3110(b)(4)**: written procedures for a registered principal to review incoming and outgoing correspondence and internal communications, evidenced in writing, where risk-based review is allowed but merely opening a message is not a review.",
     "**CFTC Rule 1.35**: futures commission merchants, retail foreign exchange dealers and introducing brokers with more than $5 million in gross revenue over the past 3 years keep the oral and written communications that lead to a trade, and Rule 1.31 keeps oral records at least 1 year and most others at least 5.",
     "**Off-channel communications**: from fiscal year 2022 the SEC brought 95 cases with $2.3 billion in penalties, and on December 10, 2026 it proposed a safe harbor, not adopted as of December 2026, for firms with reasonably designed policies to detect and prevent such messages.",
     "**Legal hold** stops normal deletion for records tied to a lawsuit or investigation, and **eDiscovery** finds, reviews and produces them, by default in the form ordinarily kept or a reasonably usable form (Federal Rule of Civil Procedure 34)."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for NICE, Product Solution Consultant (#184): the card's hiring manager conversation (More important) expects a question on off-channel communications and wants the buyer's rules in plain words (Rule 17a-4 retention, WORM or audit trail, FINRA Rule 3110 reviews), and its demo round (More important) shows capture, archive, a supervisor's review, search and export, and a legal hold. The posting asks you to turn SEC and FINRA recordkeeping and supervision rules, CFTC rules and the off-channel focus into solution requirements.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**What did J.P. Morgan pay in December 2021, and why?** $125 million to the SEC and $75 million to the CFTC, because staff up to managing directors used texts, WhatsApp and personal email for business; none of it was kept.",
     "**Does the December 2026 proposal end the duty to keep messages?** No: it is a proposal (comments due February 12, 2027) that would excuse missing off-channel records at firms with reasonably designed detection and prevention policies, reviewed at least yearly.",
     "**Who must record phone calls under CFTC Rule 1.35?** Futures commission merchants, retail foreign exchange dealers, floor brokers, and introducing brokers with over $5 million in gross revenue in the past 3 years; many others keep only written ones.",
     "**What is a legal hold, in one line?** An instruction from the legal team to stop deleting a named set of records because of a lawsuit, investigation or audit, until the hold is lifted.",
     "**What must an archive vendor prove to a broker-dealer?** Complete capture of every approved channel, storage that cannot be altered or logs every change, retention and holds by record type, and usable search and export, all proven by tests."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying WORM is required. Since the 2022 amendments to Rule 17a-4, an audit-trail system is an allowed alternative.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Treating the December 2026 proposal as law. As of December 2026 it is only proposed; comments are due February 12, 2027.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying capture is compliance. FINRA Rule 3110 also needs a documented review by a principal, and opening a message is not a review.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying 'we keep everything forever'. Firms keep records for set minimum periods and then dispose of them under their policy unless a hold applies; keeping everything raises cost and the amount that must be searched in a lawsuit.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "**Who is covered.** Broker-dealers, firms that buy and sell securities for customers or for themselves, follow SEC Rule 17a-4 and FINRA's rules; FINRA is the self-regulatory organization that examines them. Futures commission merchants and introducing brokers, which handle futures and swaps orders, follow CFTC rules. Investment advisers have their own SEC rule, Rule 204-2. This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**SEC Rule 17a-4.** Paragraph (b)(4) covers originals of all communications received and copies of all sent relating to the business as such, including inter-office memos and communications under the self-regulatory organizations' rules on communications with the public: at least 3 years, the first 2 easily accessible. Paragraph (f) sets the rules for electronic recordkeeping systems: either a complete time-stamped audit trail of all changes and deletions, with who made them and when, that lets the original be recreated, or storage exclusively in a non-rewriteable, non-erasable format (WORM). Either way the system must verify storage automatically, be able to download and transfer records with their audit trail in a human-readable and a reasonably usable electronic format, and have a backup system or other redundancy. Paragraph (j) requires prompt production when the SEC asks.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**The 2022 amendments.** Adopted October 12, 2022, effective January 3, 2023, with compliance by May 3, 2023. They added the audit-trail alternative, let a designated executive officer give the undertaking to furnish records instead of a third party, and dropped the duty to notify the firm's examining authority before using an electronic system.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**FINRA Rule 3110.** A member needs a supervisory system and written procedures. Paragraph (b)(4) requires procedures for a registered principal to review incoming and outgoing written correspondence and internal communications, evidenced in writing. The supplementary material allows risk-based review; says the evidence must show who reviewed which item, when, and what was done, and that opening a message is not a review; allows delegation to unregistered staff while the supervisor stays responsible; and keeps the communications and reviews under Rule 17a-4(b). FINRA Rule 4511 sets 6 years where no other period applies, and Rule 2210 calls a message to 25 or fewer retail investors within any 30 calendar days correspondence.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**CFTC Rule 1.35 and Rule 1.31.** Futures commission merchants, retail foreign exchange dealers and introducing brokers with more than $5 million in gross revenue over the past 3 years must keep all oral and written communications about quotes, solicitations, bids, offers, instructions, trading and prices that lead to a trade, sent by phone, voicemail, chat, email, mobile device or other media. Other introducing brokers and many exchange members keep only the written ones. Rule 1.31 keeps oral communications at least 1 year and most other records at least 5 years, readily accessible for the whole period if they are electronic.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Off-channel communications** are business messages on platforms the firm has not approved and does not capture, such as WhatsApp, Signal or personal texts. A firm cannot keep what it never captured, so it breaks the recordkeeping rules even if every message was harmless. The cases, as of December 2026: on December 17, 2021, J.P. Morgan paid the SEC $125 million and the CFTC $75 million; on September 27, 2022, 16 firms agreed to pay the SEC more than $1.1 billion and 11 firms the CFTC over $710 million; in fiscal year 2024 the SEC charged more than 70 firms, with more than $600 million in penalties; on January 13, 2025, 12 more firms paid $63.1 million. In April 2026 the SEC counted 95 actions and $2.3 billion in penalties since fiscal year 2022, said they identified no direct investor harm, and called them a misallocation of Commission resources.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**The December 2026 proposal.** On December 10, 2026 the SEC proposed (Release 34-107098) a safe harbor for investment advisers, broker-dealers, security-based swap entities, municipal advisors and credit rating agencies: no recordkeeping violation for missing off-channel records if the firm adopts and implements written policies reasonably designed to detect and prevent them, with a list of approved platforms and yearly staff training, reviews them at least annually and fixes deficiencies promptly, and keeps records of all this. Comments are due February 12, 2027; as of December 2026 it has not been adopted.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Legal hold and eDiscovery.** A **legal hold** (litigation hold) is a notice from the legal team that stops deletion of records linked to a lawsuit, investigation or audit, overriding the retention schedule until it is lifted. Under Federal Rule of Civil Procedure 37(e), if electronically stored information that should have been preserved for litigation is lost because a party did not take reasonable steps, a court may order measures to cure the harm, and if the party meant to deprive the other side, it may presume the information was unfavorable or even end the case. **eDiscovery** is finding, holding, reviewing and producing that information; Rule 34 lets the other side request it, by default in the form ordinarily kept or a reasonably usable form.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "NICE sells Digital Communications Governance and Archiving (DCGA) to regulated financial firms: compliance recording; ARCHIVE-X, a cloud archive for more than 100 communication types with WORM-compliant archiving, retention limits per type and a 99.99% availability SLA (announced March 5, 2024); Retention Management with bulk litigation holds of up to 6 million a day; and Compliance Assurance, scheduled automated tests of recording, archiving and retention (as of 2026-12-23). The posting asks the consultant to turn SEC and FINRA recordkeeping and supervision rules, CFTC rules and the off-channel focus into solution requirements. A compliance officer will check that you know which rule each feature answers.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "**List the channels**: email, Teams chat and calls, desk phones and trader turrets, mobile texts and any approved messaging app, and who uses which.",
     "**Capture all of them, and prove it**: a recorder or connector that fails quietly is a recordkeeping failure. Daily checks compare what each platform sent with what reached the archive and alert on gaps; Rule 17a-4(f) itself asks for automatic verification of the storage process.",
     "**Store** under 17a-4(f): WORM or an audit-trail system, a backup system or other redundancy, and the undertaking from a designated executive officer or a third party.",
     "**Retain by record type**: 3 years for broker-dealer communications, 6 years under FINRA Rule 4511 where no other rule sets a period, 1 year for CFTC oral records and 5 years for most other CFTC records; then dispose of them under policy unless a hold applies.",
     "**Supervise** under FINRA Rule 3110: risk-based sampling or keyword review, done by a principal, with a record of who reviewed what, when, and the action taken.",
     "**Hold and produce**: holds that override retention in the system itself, search across channels, and export with senders, times and the audit trail in a usable electronic format when the SEC, FINRA, the CFTC or a court asks.",
     "**Prevent off-channel use**: written policies, a list of approved platforms, yearly staff training, ways to detect unapproved channels, a review at least once a year with prompt fixes, and records of all this, which are the conditions the December 2026 proposal would reward."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, how long must each record be kept?",
    "p": "A firm that is both a broker-dealer and a futures commission merchant gets three items from one customer on March 16, 2026: an email about a bond order, a recorded phone call placing a futures order, and a WhatsApp message to a salesperson's personal phone. On January 11, 2027 its legal team puts a hold on everything about that customer.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Record",
      "Rule",
      "Normal minimum",
      "With the hold"
     ],
     "rows": [
      [
       "Email about the bond order",
       "SEC 17a-4(b)(4)",
       "Until March 16, 2029; easily accessible until March 16, 2028",
       "Kept until the hold is lifted, if that is later"
      ],
      [
       "Recorded futures call",
       "CFTC 1.35 and 1.31 (oral)",
       "Until March 16, 2027",
       "Kept past March 16, 2027, until the hold is lifted"
      ],
      [
       "WhatsApp message on a personal phone",
       "SEC 17a-4(b)(4) applies",
       "Never captured",
       "Cannot be held or produced"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Email: March 16, 2026 plus 3 years is March 16, 2029, and plus 2 years is March 16, 2028, the end of the easily accessible period.",
     "Call: plus 1 year is March 16, 2027. The hold starts January 11, 2027, before that date, so the archive must not delete the call in March.",
     "WhatsApp message: the rule applied when it was sent, but the firm never captured it, so there is nothing to hold or produce. That gap is what the off-channel cases fined."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** Retention sets a minimum, a hold extends it for the records it names, and a record that was never captured breaks the rule at once. An archive has to show all three: the schedule, the hold, and proof that capture is complete.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Letting the retention job delete records under a hold. The hold must stop deletion in the system, not by a note to staff.",
     "One retention period for everything. Periods differ by rule and record type; when several rules cover one record, keep it for the longest.",
     "Exporting text without senders, times and the audit trail. Rule 17a-4(f) asks for records and their audit trail in a usable electronic format.",
     "Promising legal outcomes. Say which rule each feature supports, and leave the legal reading to the firm's counsel.",
     "Leaving out mobile. The off-channel cases came from texts and messaging apps on phones."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "Besides WORM or an audit trail, what else does Rule 17a-4(f) ask of an electronic records system?",
    "a": "Automatic verification of storage, a backup system or other redundancy, and the ability to download and transfer records with their audit trail in a human-readable and reasonably usable electronic format."
   },
   {
    "q": "A recorded futures call from March 16, 2026 falls under a legal hold placed on January 11, 2027. Can the archive delete it in March 2027?",
    "a": "No. Its 1-year minimum under CFTC Rules 1.35 and 1.31 ends March 16, 2027, but the hold started first, so the call stays until the hold is lifted."
   },
   {
    "q": "Why is an uncaptured WhatsApp message a recordkeeping violation even if it was harmless?",
    "a": "The rule applied when it was sent, and a firm cannot keep what it never captured; that gap is what the off-channel cases fined."
   }
  ],
  "sources": [
   {
    "title": "Cornell LII: 17 CFR 240.17a-4, Records to be preserved by certain exchange members, brokers and dealers (as of 2026-12-23)",
    "url": "https://www.law.cornell.edu/cfr/text/17/240.17a-4",
    "why": "(b)(4) communications for 3 years, the first 2 easily accessible; (f) audit trail or WORM, automatic verification, backup or other redundancy, export; (j) prompt production"
   },
   {
    "title": "SEC: press release 2022-187, amendments to modernize how broker-dealers preserve electronic records (2022-10-12)",
    "url": "https://www.sec.gov/newsroom/press-releases/2022-187",
    "why": "the audit-trail alternative to WORM, also for security-based swap entities"
   },
   {
    "title": "SEC: fact sheet for Release 34-96034, electronic recordkeeping requirements (2022-10-12)",
    "url": "https://www.sec.gov/files/34-96034-fact-sheet.pdf",
    "why": "recreating an altered or erased original, the designated executive officer, no more notice before using an electronic system"
   },
   {
    "title": "SEC staff: frequently asked questions on the Rule 17a-4 amendments (last reviewed 2026-01-06)",
    "url": "https://www.sec.gov/rules-regulations/staff-guidance/trading-markets-frequently-asked-questions/rule-amendments-broker",
    "why": "effective January 3, 2023; compliance date May 3, 2023"
   },
   {
    "title": "FINRA: Rule 3110, Supervision (as of 2026-12-23)",
    "url": "https://www.finra.org/rules-guidance/rulebooks/finra-rules/3110",
    "why": "review of correspondence and internal communications by a principal, evidenced in writing; risk-based review; opening is not review; retention under 17a-4(b)"
   },
   {
    "title": "FINRA: Rule 4511, General Requirements (books and records) (as of 2026-12-23)",
    "url": "https://www.finra.org/rules-guidance/rulebooks/finra-rules/4511",
    "why": "6 years where no other period is set; format under SEA Rule 17a-4"
   },
   {
    "title": "FINRA: Rule 2210, Communications with the Public (as of 2026-12-23)",
    "url": "https://www.finra.org/rules-guidance/rulebooks/finra-rules/2210",
    "why": "correspondence means 25 or fewer retail investors within any 30 calendar-day period"
   },
   {
    "title": "Cornell LII: 17 CFR 1.35, Records of commodity interest and related cash or forward transactions (as of 2026-12-23)",
    "url": "https://www.law.cornell.edu/cfr/text/17/1.35",
    "why": "who must keep oral and written pre-trade communications, the channels, and the exceptions"
   },
   {
    "title": "Cornell LII: 17 CFR 1.31, Regulatory records; retention and production (as of 2026-12-23)",
    "url": "https://www.law.cornell.edu/cfr/text/17/1.31",
    "why": "oral communications at least 1 year, most records at least 5 years, electronic records readily accessible for the whole period"
   },
   {
    "title": "SEC: press release 2021-262, J.P. Morgan admits to widespread recordkeeping failures (2021-12-17)",
    "url": "https://www.sec.gov/news/press-release/2021-262",
    "why": "$125 million; texts, WhatsApp and personal email from January 2018 to November 2020"
   },
   {
    "title": "CFTC: release 8470-21, JPMorgan recordkeeping and supervision failures (2021-12-17)",
    "url": "https://www.cftc.gov/PressRoom/PressReleases/8470-21",
    "why": "$75 million for unrecorded texts and WhatsApp messages"
   },
   {
    "title": "SEC: press release 2022-174, sixteen firms charged for recordkeeping failures (2022-09-27)",
    "url": "https://www.sec.gov/news/press-release/2022-174",
    "why": "15 broker-dealers and 1 adviser, combined penalties of more than $1.1 billion"
   },
   {
    "title": "CFTC: release 8599-22, 11 financial institutions, over $710 million (2022-09-27)",
    "url": "https://www.cftc.gov/PressRoom/PressReleases/8599-22",
    "why": "personal texts, WhatsApp and Signal not kept"
   },
   {
    "title": "SEC: press release 2024-186, enforcement results for fiscal year 2024 (2024-11-22)",
    "url": "https://www.sec.gov/newsroom/press-releases/2024-186",
    "why": "more than $600 million against more than 70 firms in fiscal year 2024"
   },
   {
    "title": "SEC: press release 2025-6, twelve firms charged over off-channel communications (2025-01-13)",
    "url": "https://www.sec.gov/newsroom/press-releases/2025-6",
    "why": "9 advisers and 3 broker-dealers, $63.1 million"
   },
   {
    "title": "SEC: press release 2026-34, enforcement results for fiscal year 2025 (2026-04-07)",
    "url": "https://www.sec.gov/newsroom/press-releases/2026-34",
    "why": "95 actions and $2.3 billion since fiscal year 2022; no direct investor harm; a misallocation of resources"
   },
   {
    "title": "SEC: press release 2026-127, proposal on adviser recordkeeping and off-channel communications (2026-12-10)",
    "url": "https://www.sec.gov/newsroom/press-releases/2026-127-sec-proposes-amendments-modernize-investment-adviser-recordkeeping-rule-address-channel",
    "why": "the safe harbor proposal and the firms it covers"
   },
   {
    "title": "SEC: fact sheet for Release 34-107098, off-channel communications safe harbor (2026-12-10)",
    "url": "https://www.sec.gov/files/34-107098-fact-sheet.pdf",
    "why": "the three conditions: policies reasonably designed to detect and prevent, a yearly review with prompt fixes, records"
   },
   {
    "title": "SEC: rule page S7-2026-42, Off-Channel Communications Safe Harbor (as of 2026-12-23)",
    "url": "https://www.sec.gov/rules-regulations/2026/12/s7-2026-42",
    "why": "proposed rule; comments due February 12, 2027"
   },
   {
    "title": "Cornell LII: Federal Rules of Civil Procedure, Rule 37 (as of 2026-12-23)",
    "url": "https://www.law.cornell.edu/rules/frcp/rule_37",
    "why": "37(e): lost electronically stored information, measures to cure the harm, and harsher steps when there was intent to deprive"
   },
   {
    "title": "Cornell LII: Federal Rules of Civil Procedure, Rule 34 (as of 2026-12-23)",
    "url": "https://www.law.cornell.edu/rules/frcp/rule_34",
    "why": "requests for electronically stored information, produced as ordinarily kept or in a reasonably usable form"
   },
   {
    "title": "NICE Actimize: Communication compliance (as of 2026-12-23)",
    "url": "https://www.niceactimize.com/compliance/communication-compliance.html",
    "why": "Compliance Assurance tests, bulk litigation holds up to 6 million a day, Teams, mobile and WhatsApp capture"
   },
   {
    "title": "NICE: press release, NICE Actimize launches ARCHIVE-X (2024-03-05)",
    "url": "https://www.nice.com/press-releases/nice-actimize-launches-archivex-a-comprehensive-communications-archiving-and-records-management",
    "why": "more than 100 communication types, WORM-compliant archiving, retention limits per type, 99.99% availability SLA"
   },
   {
    "title": "Federal Register: Off-Channel Communications Safe Harbor, proposed rule (2026-12-14, read 2026-12-23)",
    "url": "https://www.federalregister.gov/documents/2026/12/14/2026-25395/off-channel-communications-safe-harbor-for-investment-advisers-broker-dealers-security-based-swap",
    "why": "The policies must at least call for a list of approved platforms, keeping what is detected, and training every year."
   }
  ]
 },
 {
  "id": "ghr-pci-dss",
  "title": "PCI DSS for a security assessor's project manager",
  "roles": [
   "pm",
   "support"
  ],
  "topics": [
   "audits"
  ],
  "imp": {
   "pm": "more",
   "support": "less"
  },
  "order": 80.22,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-pci-dss",
  "sub": "Explain PCI DSS v4.0.1, its scope, levels, reports and yearly cycle well enough to plan an assessment.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "What do you know about PCI DSS, and how does a company prove it complies?",
    "p": "PCI DSS is the card industry's security standard for any business that handles card data. The card brands and the acquirer (the merchant's bank) decide the report type: the largest get a Report on Compliance (ROC) from a Qualified Security Assessor (QSA), most others file a Self-Assessment Questionnaire (SAQ), and both end in an Attestation of Compliance (AOC). Scope is the cardholder data environment (CDE), the systems touching card data; segmentation and tokenization shrink it.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "**PCI DSS v4.0.1** (June 2024) is the current version, and 51 future-dated requirements became mandatory on March 31, 2025, such as MFA (multi-factor authentication) for all non-console access into the CDE (8.4.2).",
     "Twelve requirements sit under six goals: a secure network and systems (1 and 2), protect account data (3 and 4), manage vulnerabilities (5 and 6), strong access control (7, 8 and 9), monitor and test networks (10 and 11), and a security policy program (12).",
     "**Segmentation** (network controls that cut the CDE off from other networks) and **tokenization** (replacing the card number with a stand-in value) shrink the CDE, but the token vault and anything that can turn a token back into a card number stay in scope.",
     "Each card brand sets its own levels: for Visa, a merchant with over 6 million Visa transactions a year, or a service provider with over 300,000, is Level 1 and needs a yearly ROC by a QSA.",
     "A requirement that can't be met as written needs a **compensating control** (for a documented technical or business constraint) or the **customized approach** (meeting its stated objective with your own design, backed by a targeted risk analysis), and the customized approach can't be used in an SAQ, so it needs a ROC."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for Tevora, Project Manager (#95): Tevora sells PCI assessments, and the hiring manager round is likely to ask what you know about PCI DSS or SOC 2 [inferred from the posting]. Less important for Spreedly, Support Engineer (#56): Spreedly is PCI Level 1 and its business rests on card tokens, but no round is known to test PCI scope.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**What is an ASV?** An Approved Scanning Vendor: a firm the Council approves to run the outside vulnerability scans that 11.3.2 asks for at least once every three months.",
     "**Is a QSA always needed?** No. Level 1 needs a QSA's ROC; others self-assess, though a brand or acquirer can ask for a QSA or an Internal Security Assessor (ISA, a Council-qualified employee).",
     "**Does tokenization make a business compliant?** No. It can take systems out of scope, but the token system and vault stay in scope, and the business still validates every year.",
     "**What does the PM own in a PCI assessment?** The calendar and the evidence list: scoping call, evidence requests, fieldwork, draft ROC, quality review, final ROC and AOC, then next year's dates.",
     "**How long must logs be kept?** At least 12 months, with the latest three months ready to analyze at once (10.5.1)."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying 'PCI certified'. There is no certificate: there is a compliance status shown by an AOC and renewed every year.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Calling the March 2025 requirements new. They were published with v4.0 in 2022 and were best practice until March 31, 2025.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Mixing up compensating controls and the customized approach. A compensating control needs a documented constraint; the customized approach needs none but must meet the objective. One requirement may use both, but only on different systems.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Leaving backups or a log server out of scope. Anything connected to the CDE, or able to affect its security, is in scope until a segmentation test proves otherwise.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "PCI DSS (Payment Card Industry Data Security Standard) is written by the PCI Security Standards Council (PCI SSC). It protects account data: the cardholder data (the card number, called the PAN, plus the cardholder's name, the expiry date and the service code) and the sensitive authentication data (full track data, the card verification code, and PINs).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "It applies to merchants (businesses that accept cards) and to service providers (businesses that handle card data for others, such as payment gateways and hosting firms).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The cardholder data environment (CDE) is the people, processes and systems that store, process or transmit card data, plus any system with unrestricted connections to them.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "A business proves compliance once a year, either with an SAQ that it completes itself or with a ROC that a QSA writes after testing. Both end in an AOC, which goes to the acquirer or the card brands with the scan reports.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Version 4.0.1 (June 2024) is the current version. Its 51 future-dated requirements became mandatory on March 31, 2025. They were 51 of the 64 requirements new in v4.0, such as MFA for all non-console access into the CDE (8.4.2) and reviewing all user accounts at least once every six months (7.2.4). Version 4.0.1 added or removed no requirement, but it narrowed some: the 30-day patch rule covers only critical vulnerabilities again, and 8.4.2 covers only non-console access and exempts accounts that use only phishing-resistant factors. Version 4.0 retired on December 31, 2024. The 2025 payment page rules (6.4.3 and 11.6.1) are explained in Fintech: payments, lending, identity and insurance.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "Tevora sells PCI assessments, so its PM schedules ROCs and SAQ support, chases evidence and keeps the yearly dates. The hiring manager round may ask what you know about PCI DSS (Tevora card, inferred from the posting).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Knowing the yearly cycle lets a PM spot the long lead items early: four quarterly ASV scans, a yearly penetration test, a segmentation test and each service provider's AOC.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Step 1, scope: confirm the CDE, the data flows, every place card data sits (backups included), connected systems and third parties. Requirement 12.5.2 asks the client to confirm its scope at least once every 12 months and after a significant change; a service provider does it every six months (12.5.2.1).",
     "Step 2, choose the path: confirm the client's level and report type (a ROC by a QSA, or which SAQ) with its acquirer.",
     "Step 3, send the evidence request list: policies, configuration exports, the four quarterly ASV scan reports, internal scans, the yearly penetration and segmentation test reports, access review records, log retention settings, the yearly incident response plan test (12.10.2), and each provider's AOC.",
     "Step 4, fieldwork: the assessor examines documents and settings, observes processes and interviews staff.",
     "Step 5, gaps: the client fixes them. A compensating control goes on its worksheet; a customized approach needs a controls matrix and a targeted risk analysis.",
     "Step 6, report: draft ROC, the firm's quality review, final ROC and AOC to the acquirer or brand, then book next year's scope review."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, which report does each client need?",
    "p": "Use Visa's levels as Visa publishes them. Mastercard and the other brands set their own, and the acquirer has the final word.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Client",
      "Visa transactions in 12 months",
      "Visa level",
      "What it files"
     ],
     "rows": [
      [
       "Online-only store",
       "450,000, all online",
       "Merchant Level 3 (20,000 to 1 million online)",
       "SAQ, quarterly ASV scans, AOC"
      ],
      [
       "Regional chain",
       "2.5 million, mostly in store",
       "Merchant Level 2 (1 million to 6 million)",
       "SAQ, quarterly ASV scans, AOC"
      ],
      [
       "National retailer",
       "7.2 million, all channels",
       "Merchant Level 1 (over 6 million)",
       "ROC by a QSA, quarterly ASV scans, AOC"
      ],
      [
       "Payment gateway",
       "2 million, as a service provider",
       "Service provider Level 1 (over 300,000)",
       "ROC by a QSA, quarterly ASV scans, AOC"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Count Visa transactions over 12 months across all channels; Level 3 counts online transactions only.",
     "450,000 online is between 20,000 and 1 million online: Level 3.",
     "2.5 million is between 1 million and 6 million: Level 2.",
     "7.2 million is over 6 million: Level 1, so a QSA writes a ROC.",
     "The gateway is a service provider, and 2 million is over 300,000: Level 1."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** Two clients need a QSA's ROC and two file SAQs, but all four need a passing ASV scan every quarter and an AOC every year.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Treating an SAQ as a short form: SAQ D lists every requirement that applies, and the company still signs the AOC.",
     "Leaving the quarterly ASV scans to the end of the year: the assessor checks a passing scan for every quarter (11.3.2).",
     "Accepting a provider's marketing page as proof: ask for its AOC and check which services it covers (12.8).",
     "Selling the customized approach as a shortcut: it adds work, because the assessor must design tests for the client's own control."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "When did the 51 future-dated requirements become mandatory, and what is one of them?",
    "a": "March 31, 2025. One is MFA for all non-console access into the cardholder data environment (8.4.2)."
   },
   {
    "q": "Who decides which report a business files, and what does the PCI Security Standards Council do?",
    "a": "The card brands and the acquirer decide. The Council writes the standard and qualifies the assessors."
   },
   {
    "q": "How often must a client confirm its PCI scope?",
    "a": "At least once every 12 months and after a significant change (12.5.2). A service provider does it every six months (12.5.2.1)."
   }
  ],
  "sources": [
   {
    "title": "PCI SSC blog: Just Published: PCI DSS v4.0.1 (2024-06-11, read 2026-12-23)",
    "url": "https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1",
    "why": "v4.0.1 is a limited revision with no added or deleted requirements; v4.0 retired on December 31, 2024; the March 31, 2025 date did not change."
   },
   {
    "title": "PCI SSC blog: Now is the Time for Organizations to Adopt the Future-Dated Requirements of PCI DSS v4.x (2024-08-20, read 2026-12-23)",
    "url": "https://blog.pcisecuritystandards.org/now-is-the-time-for-organizations-to-adopt-the-future-dated-requirements-of-pci-dss-v4-x",
    "why": "51 of the 64 new requirements became effective on March 31, 2025."
   },
   {
    "title": "PCI SSC blog: PCI DSS v4.0: Compensating Controls vs Customized Approach (2022-07-18, read 2026-12-23)",
    "url": "https://blog.pcisecuritystandards.org/pci-dss-v4-0-compensating-controls-vs-customized-approach",
    "why": "When each option applies; compensating controls are not an option with the customized approach; targeted risk analysis."
   },
   {
    "title": "PCI SSC: SAQ D for Merchants, v4.0 (2022-04, read 2026-12-23)",
    "url": "https://listings.pcisecuritystandards.org/documents/PCI-DSS-v4-0-SAQ-D-Merchant.pdf",
    "why": "The six goals and 12 requirements; wording and frequency of 6.3.3, 7.2.4, 8.4.2, 10.5.1, 11.3.1, 11.3.2, 11.4.2, 11.4.3, 11.4.5, 12.5.2 and 12.10.2; items that were best practice until March 31, 2025."
   },
   {
    "title": "PCI SSC: SAQ A, v4.0 (2022-04, since replaced, read 2026-12-23)",
    "url": "https://listings.pcisecuritystandards.org/documents/PCI-DSS-v4-0-SAQ-A.pdf",
    "why": "Who SAQ A is for, the completion steps, the testing methods, the compensating control worksheet, and that SAQs cannot document the customized approach."
   },
   {
    "title": "PCI SSC: Glossary (as of 2026-12-23)",
    "url": "https://www.pcisecuritystandards.org/glossary/",
    "why": "Definitions of the CDE, segmentation, ROC, AOC, SAQ, QSA and ASV."
   },
   {
    "title": "PCI SSC: Information Supplement: PCI DSS Tokenization Guidelines (2011-08, read 2026-12-23)",
    "url": "https://listings.pcisecuritystandards.org/documents/Tokenization_Guidelines_Info_Supplement.pdf",
    "why": "Tokenization can reduce scope; the tokenization system, the vault and de-tokenization stay in scope."
   },
   {
    "title": "Visa: Validation of compliance (as of 2026-12-23)",
    "url": "https://caribbean.visa.com/run-your-business/small-business/information-security/compliance-validation.html",
    "why": "Visa merchant levels 1 to 4 and service provider levels 1 and 2, with what each must file."
   },
   {
    "title": "PCI SSC: Summary of changes from PCI DSS v4.0 to v4.0.1 (copy at Western University, read 2026-12-23)",
    "url": "https://commerce.uwo.ca/documentation/PCI-DSS-v4-0-to-v4-0-1-Summary-of-Changes-r1-1.pdf",
    "why": "8.4.2 covers non-console access and leaves out accounts that use only phishing-resistant factors."
   },
   {
    "title": "PCI SSC blog: Important updates for merchants validating to SAQ A (2025-01, read 2026-12-23)",
    "url": "https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a",
    "why": "The January 2025 SAQ A took effect on March 31, 2025."
   }
  ]
 },
 {
  "id": "ghr-hitrust",
  "title": "HITRUST certification: the CSF, e1, i1 and r2",
  "roles": [
   "devops",
   "pm"
  ],
  "topics": [
   "audits"
  ],
  "imp": {
   "devops": "more",
   "pm": "less"
  },
  "order": 80.23,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-hitrust",
  "sub": "Say what a HITRUST certification proves, how an r2 assessment runs, and why health tech buyers ask for it.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "What is HITRUST, and why do health tech customers ask for it?",
    "p": "HITRUST is a private company whose framework, the HITRUST CSF, combines over 60 standards and laws, such as HIPAA, into one set of requirements. Its e1 (44 requirements) and i1 (182) last one year; the r2, tailored to your risks, lasts two years. An approved External Assessor tests the evidence and HITRUST's quality team re-performs part of that work. Buyers want it because one tested report answers much of a hospital's security review.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "The **HITRUST CSF** maps each requirement to the laws and standards it supports, so one test can answer HIPAA, NIST and ISO questions together.",
     "The **e1** shows basic hygiene and the **i1** leading practices, scoring only whether each requirement is implemented, while the **r2** shows a full risk-based program scored on five maturity levels (policy, procedure, implemented, measured and managed).",
     "Every domain must pass, with an average of at least 83 on the core requirements for an e1 or i1, or at least 62 on all requirements for an r2. Some weak requirements then need a **corrective action plan (CAP)**, a dated fix plan; the rest are recorded as gaps.",
     "**Inheritance** reuses scores from a provider's own HITRUST certification, such as a cloud platform's, for the parts that provider performs.",
     "The External Assessor must be independent of what it tests and has at most 90 days of fieldwork, then HITRUST's QA analysts re-perform a sample of its testing."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for TherapyNotes, Cloud Systems Engineer (#91): the HR screen asks what you know about the company, the card's best why-us fact is its HITRUST certifications, and one of its questions to ask is about restore tests under HITRUST audits. Less important for Tevora, Project Manager (#95): Tevora sells HITRUST assessments, but no round is known to test them.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**Can an r2 leave out the controls a cloud provider runs?** No. An e1 or i1 may carve out a service provider's requirements; an r2 may not, so it inherits or tests them.",
     "**What is the interim assessment?** A check submitted in the 90 days before the r2's first anniversary; without it the two-year certificate is not kept.",
     "**Is HITRUST the same as HIPAA compliance?** No. HIPAA is a federal law; HITRUST is a private certification whose scope can include HIPAA requirements.",
     "**How long must a control run before it is tested?** At least 90 days in its current form, and a policy at least 60 days (Assessment Handbook v1.2).",
     "**What did TherapyNotes certify in 2026?** Its TherapyFuel AI features earned HITRUST's AI Security certification in April 2026, separate from the platform's existing HITRUST certification."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying 'HITRUST compliant'. HITRUST issues certifications, so say which one (e1, i1 or r2), for which systems, valid until when.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Assuming the cloud provider's certificate covers you. It covers only what the provider does; your settings, access reviews and restore tests are still yours to prove.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Quoting the breach number as proof. HITRUST reports that 99.62% of certified environments reported no breach in 2025, but it is HITRUST's own figure, built from what certified companies report.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "HITRUST is a company that writes the HITRUST CSF, approves External Assessor firms, reviews their work and issues the certifications. Its three assessments are the e1 (Essentials, 1-year), the i1 (Implemented, 1-year) and the r2 (Risk-based, 2-year). Version 11.9 of the CSF was the newest on HITRUST's framework page as of December 2026.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "For an r2, a scoping form about the organization (its size, systems, data and regulations) decides which requirements apply, so the count differs from company to company.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Assessments run in MyCSF, HITRUST's web tool, where each piece of evidence is linked to the requirement it supports.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "HITRUST also offers an AI Security certification. Its website says it can stand alone, but Assessment Handbook v1.2 (15.1.13) ties it to an underlying e1, i1 or r2 certification.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "TherapyNotes holds a HITRUST certification for its platform and, since April 2026, the AI Security certification for TherapyFuel. Its help center says the platform holds the r2 (seen only in a search extract, so confirm it before you say it). A cloud engineer's backups, patches and access changes become evidence (TherapyNotes card).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Buyers such as hospitals and health plans ask for it because HITRUST says every certification is independently tested and centrally assured: an outside firm tested the controls and HITRUST checked that firm's work, which is never true of a questionnaire the vendor fills in itself. HIPAA itself has no official certification.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "For a Tevora PM, a HITRUST engagement has fixed steps to schedule: readiness, inheritance requests, up to 90 days of fieldwork, then HITRUST's QA review.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Step 1, scope: pick the systems, places and data; for an r2, answer the scoping factors that decide the requirements.",
     "Step 2, readiness: run a readiness assessment in MyCSF to find gaps, and fix them at least 90 days before testing, because a control needs 90 days of operation.",
     "Step 3, inheritance: send requests to providers with HITRUST certifications, such as the cloud platform, for the parts they perform, within the limits each provider publishes. In 2024, 69% of r2, 67% of i1 and 60% of e1 assessments used inheritance (HITRUST 2025 Trust Report).",
     "Step 4, validated assessment: the External Assessor tests dated evidence and samples from full populations within at most 90 days of fieldwork; see Audit evidence from cloud work: what passes and fails.",
     "Step 5, QA and decision: HITRUST re-performs a sample of the testing, reviews CAPs and not applicable answers, and certifies if every domain passes. HITRUST also runs over 250 automated quality checks.",
     "Step 6, keep it: for an r2, submit the interim assessment in the 90 days before the first anniversary, and recertify before the end of year two."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, does this r2 domain pass?",
    "p": "An r2 domain passes if the average of all its requirement scores is at least 62. This domain has five requirements.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Requirement",
      "Score at first",
      "Score after QA"
     ],
     "rows": [
      [
       "Endpoint protection policy",
       "100",
       "100"
      ],
      [
       "Anti-malware installed",
       "75",
       "75"
      ],
      [
       "Anti-malware kept current",
       "70",
       "40"
      ],
      [
       "Host firewall rules",
       "45",
       "45"
      ],
      [
       "Removable media blocked",
       "30",
       "30"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "First total: 100 + 75 + 70 + 45 + 30 = 320. Average: 320 / 5 = 64, at least 62, so the domain passes.",
     "Three requirements score under 71 (70, 45 and 30), so expect a corrective action plan or a recorded gap for each.",
     "QA finds the update evidence weak, and that score falls from 70 to 40. New total: 290. Average: 290 / 5 = 58, under 62.",
     "One failed domain means no r2 certification until the gap is fixed and tested again."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** Fix the weakest requirements before fieldwork: one lowered score pulled this domain, and the whole certificate, under the line.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Collecting point-in-time evidence too early: configuration screenshots and similar checks must be dated inside the fieldwork period.",
     "Fixing a control a month before testing: it needs 90 days of operation, or it can't be scored as implemented.",
     "Using draft policies: they must be final, approved and reviewed.",
     "Missing the interim window: it is the 90 days before the first anniversary, not after it.",
     "Claiming more inheritance than the provider allows: the share must fit the provider's published limits or be agreed with it."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "Can HITRUST certify against the NIST Cybersecurity Framework?",
    "a": "Yes, but only as an add-on to an r2; the e1 and i1 can't."
   },
   {
    "q": "What five maturity levels does an r2 score, and what do the e1 and i1 score?",
    "a": "Policy, procedure, implemented, measured and managed. The e1 and i1 score only implemented."
   },
   {
    "q": "How independent must the External Assessor be, and how long can its fieldwork run?",
    "a": "Independent of what it tests, with at most 90 days of fieldwork. HITRUST's QA analysts then re-perform a sample of its testing."
   }
  ],
  "sources": [
   {
    "title": "HITRUST: Assessments and certifications (as of 2026-12-23)",
    "url": "https://hitrustalliance.net/assessments-and-certifications",
    "why": "e1 with 43 foundational controls (44 since v11.9) and i1 with 182 requirements, each valid one year; r2 valid two years; AI Security certification on its own or paired."
   },
   {
    "title": "HITRUST: r2 certification (as of 2026-12-23)",
    "url": "https://hitrustalliance.net/assessments-and-certifications/r2",
    "why": "r2 tailored to the risk profile, valid two years, interim assessment after one year."
   },
   {
    "title": "HITRUST: HITRUST CSF framework page (as of 2026-12-23)",
    "url": "https://hitrustalliance.net/hitrust-framework",
    "why": "CSF v11.9 documents; the CSF harmonizes 60+ (elsewhere on the page, over 70) standards and laws, naming HIPAA, NIST SP 800-53 Rev 5 and ISO/IEC 27001."
   },
   {
    "title": "HITRUST: Assessment Handbook v1.2 (file dated 2026-01-13, read 2026-12-23)",
    "url": "https://hitrustalliance.net/hubfs/Website/PDF%20Downloads/Final%20-%20HITRUST%20Assessment%20Handbook%20v1.2.pdf",
    "why": "Pass marks of 83 and 62, CAP criteria, 90-day fieldwork, carve-outs, inheritance, QA re-performance, 90-day and 60-day incubation, evidence dating and sampling rules."
   },
   {
    "title": "HITRUST: 2025 Trust Report (2025-02, read 2026-12-23)",
    "url": "https://hitrustalliance.net/hubfs/FY25%20-%202025%20Trust%20Report/2025%20Trust%20Report.pdf",
    "why": "In 2024, 69% of r2, 67% of i1 and 60% of e1 validated assessments used inheritance; over 250 automated quality checks."
   },
   {
    "title": "HITRUST press release: the 2026 Trust Report (2026-04-07, read 2026-12-23)",
    "url": "https://hitrustalliance.net/press-releases/the-cybersecurity-trust-crisis-why-99.62-of-hitrust-certified-environments-stay-breach-free-while-third-party-risk-and-exploits-surge",
    "why": "99.62% of HITRUST-certified environments did not report a security breach in 2025."
   },
   {
    "title": "TherapyNotes blog: HITRUST AI Security certification for TherapyFuel (2026-04-23, read 2026-12-23)",
    "url": "https://blog.therapynotes.com/therapynotes-achieves-hitrust-ai-security-certification-for-therapyfuel",
    "why": "The AI Security certification for TherapyFuel, separate from the platform's existing HITRUST certification."
   },
   {
    "title": "HITRUST: advisory HAA 2026-005, CSF v11.9.0 release (2026-09-24, read 2026-12-23)",
    "url": "https://hitrustalliance.net/advisories/haa-2026-005-csf-version-11.9.0-release",
    "why": "The e1 baseline has 44 requirement statements in v11.9 and the i1 stays at 182."
   }
  ]
 },
 {
  "id": "ghr-cmmc",
  "title": "CMMC in depth: levels, assessments, scores and assessors",
  "roles": [
   "pm",
   "solutions"
  ],
  "topics": [
   "audits"
  ],
  "imp": {
   "pm": "more",
   "solutions": "less"
  },
  "order": 80.24,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-cmmc",
  "sub": "Explain the three CMMC levels, who assesses each, how scores and POA&Ms work, and where the program stands in December 2026.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "Can you walk me through CMMC: the levels, who assesses them, and where it stands now?",
    "p": "CMMC checks that defense contractors protect Federal Contract Information (FCI) at Level 1 and Controlled Unclassified Information (CUI) at Levels 2 and 3. Level 1 is a yearly self-assessment; Level 2 covers the 110 requirements of NIST SP 800-171, self-assessed or certified by a C3PAO (an authorized assessor firm); DIBCAC, a government team, assesses Level 3. As of December 2026 it is paused in Phase 1, which allows only the two self-assessment levels.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "**Level 1** protects FCI with the 15 requirements of FAR 52.204-21, all of which must be met, through a yearly self-assessment and a senior official's affirmation in SPRS (the Supplier Performance Risk System).",
     "**Level 2** protects CUI with the 110 requirements of NIST SP 800-171 Rev 2, through a self-assessment or a C3PAO certification assessment every three years plus a yearly affirmation.",
     "Scoring subtracts 5, 3 or 1 point from 110 for each requirement NOT MET, and a **POA&M** (plan of action and milestones, a dated list of open gaps) needs at least 88 and may hold only 1-point items or encryption that is not FIPS-validated (3.13.11).",
     "**Level 3** adds 24 requirements from NIST SP 800-172 for the most sensitive CUI, assessed by DIBCAC (the Defense Industrial Base Cybersecurity Assessment Center, part of DCMA) once the company holds a final Level 2 (C3PAO) status for the same systems.",
     "A C3PAO team has a Lead CCA (Certified CMMC Assessor) and at least one more CCA, helped by CCPs (Certified CMMC Professionals), and everyone at the C3PAO who takes part in the Level 2 assessment process needs a Tier 3 background investigation, which is not a security clearance."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for Tevora, Project Manager (#95): the card's 15-minute version, biggest risk and questions to ask all turn on CMMC Level 2 and the C3PAO staff rule, and the card says to raise it at the recruiter screen. Less important for Exiger, Technical Account Manager (#80): Exiger serves 80+ government and defense organizations, but the posting is commercial and no round is known to test CMMC.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**What is the Cyber AB?** The CMMC Accreditation Body: it authorizes and accredits C3PAOs and lists them in the CMMC Marketplace.",
     "**Who checks the quality of a C3PAO assessment?** A CCA at the C3PAO who is not on that assessment team.",
     "**What does the Tier 3 investigation involve?** It starts with the SF 86 form and ends in a national security eligibility determination, not a clearance; anyone ineligible for it needs a DoD-decided equivalent, for CMMC only.",
     "**What does a CCA need?** CCP status, at least 3 years in cybersecurity and 1 in assessment or audit, and an intermediate DoD 8140.03 qualification; Lead CCAs need more years and an advanced level.",
     "**What happens to existing contracts after the pause?** Contracting officers remove the suspended CMMC requirements before the next option period or at the next scheduled administrative change (Class Deviation 2026-O0025, Revision 3)."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying CMMC is cancelled. Phase 1 is in force: self-assessments and yearly affirmations count, and NIST SP 800-171 still applies through DFARS 252.204-7012 (as of December 2026).",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Thinking a score of 88 is enough for a POA&M. Every open item must also be a 1-point requirement or the encryption exception, and none may be on the never list.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Mixing up the assessors: C3PAOs certify Level 2; only DIBCAC assesses Level 3.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Calling the Tier 3 investigation a clearance. The rule says it is not one and is not for government employment.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "CMMC (Cybersecurity Maturity Model Certification) is the Defense Department's program for checking that contractors and subcontractors protect contract information. The department calls itself the Department of War in its 2026 documents.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "FCI (Federal Contract Information) is information made for or given by the government under a contract that is not meant for the public. CUI is information the government creates or holds, or that someone holds for it, that a law, regulation or government-wide policy says must be safeguarded or shared only in limited ways. Classified information is not CUI.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Two rules run it. The program rule, 32 CFR part 170, took effect on December 16, 2024; it sets the levels, scoring, POA&Ms and the assessor system. The contract rule in the DFARS took effect on November 10, 2025, which started Phase 1; contracting officers check a company's status in SPRS before award.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "On paper, Phase 2 was to start on November 10, 2026, making a C3PAO certificate a condition of award for many contracts, with Phase 3 a year later and full use from November 10, 2028. On July 13, 2026 the department suspended Phase 2 at once and set up a reform task force. Class Deviation 2026-O0025, Revision 3 (September 3, 2026) tells contracting officers to remove or revise the suspended requirements in new and existing contracts. As of December 2026 the program is paused in Phase 1, so contracts may require only self-assessments at two levels. I found no restart date, so check the DoD CIO's CMMC page before an interview.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "More from 32 CFR part 170: Level 1 allows no POA&M; a Level 2 score can go negative; and six named requirements, such as the system security plan, can never be on a POA&M. CCPs may help on an assessment, but CCAs make every final call.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "Tevora became a C3PAO in September 2026, so its PM may schedule Level 2 readiness work and certification assessments, staff them under the rules, and replan around the pause (Tevora card).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The card leaves one point open: the rule names the assessment team and the quality reviewer as people who need the Tier 3 investigation, but it does not mention project managers, so ask whether a PM's role needs it.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Step 1, read the contract: which level and which assessment type it names, and whether the pause removed a C3PAO requirement.",
     "Step 2, scope: the assets that hold CUI, the systems that protect them, and any cloud service, which must be FedRAMP Moderate or equivalent if it holds CUI.",
     "Step 3, readiness: score all 110 requirements, finish the system security plan, and close 5-point gaps first. Keep readiness consultants off the later assessment for 3 years.",
     "Step 4, staff: a Lead CCA, at least one more CCA, CCPs as helpers, and a CCA outside the team for quality review, each with the Tier 3 investigation or its DoD equivalent and a conflict of interest check.",
     "Step 5, assess: score each requirement MET, NOT MET or not applicable from final evidence (drafts and working papers don't count). The C3PAO uploads results to CMMC eMASS, the government's system for them, and the company's senior official affirms in SPRS.",
     "Step 6, close out: if the status is Conditional, schedule the POA&M closeout assessment within 180 days, or the status expires."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, can this company get Conditional Level 2?",
    "p": "A C3PAO assessment finds four requirements NOT MET. Scoring follows 32 CFR 170.24, and the POA&M rules are in 170.21.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Requirement NOT MET",
      "Points off",
      "Allowed on a POA&M?"
     ],
     "rows": [
      [
       "SC.L2-3.13.11: encryption used, but not FIPS-validated",
       "3",
       "Yes: the one 3-point exception"
      ],
      [
       "AC.L2-3.1.8: limit failed logon attempts",
       "1",
       "Yes"
      ],
      [
       "AC.L2-3.1.10: session lock after inactivity",
       "1",
       "Yes"
      ],
      [
       "IA.L2-3.5.3: MFA only for remote and privileged users",
       "3",
       "No: worth more than 1 point"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Score: 110 minus 3, 1, 1 and 3 is 110 minus 8, which is 102.",
     "Score test: 102 / 110 = 0.93, at least 0.8 (88 points), so it passes.",
     "Item test: the MFA gap counts 3 points and is not the encryption exception, so it can't go on a POA&M. No Conditional status yet.",
     "Once MFA covers all users and an assessment scores it MET, the score is 105, and the three items left may go on a POA&M.",
     "Close them in a POA&M closeout assessment within 180 days, or the Conditional status expires."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** A high score is not enough: what is still open decides whether a POA&M is allowed.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Booking the C3PAO before the system security plan is final: without one the assessment can't be completed.",
     "Forgetting the yearly affirmation: the status lapses without it.",
     "Putting CUI in a cloud service that is not FedRAMP Moderate or equivalent.",
     "Quoting old phase dates: check the DoD CIO CMMC page before giving any date to a client."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "How does Level 3 scoring work?",
    "a": "Each of the 24 requirements is worth 1 point. A POA&M needs at least 20 MET (0.8 times 24 is 19.2), and seven named requirements can never be on it."
   },
   {
    "q": "When was Phase 2 suspended, and what may contracts require now?",
    "a": "July 13, 2026. As of December 2026 the program is paused in Phase 1, so contracts may require only the two self-assessment levels."
   },
   {
    "q": "Who must be on a C3PAO assessment team?",
    "a": "A Lead CCA and at least one more CCA. CCPs may help, but CCAs make every final call."
   }
  ],
  "sources": [
   {
    "title": "DoD CIO: About CMMC (as of 2026-12-23)",
    "url": "https://dodcio.defense.gov/CMMC/About/",
    "why": "Phase 2 suspended on July 13, 2026; the program is paused in Phase 1 with self-assessments at two levels; level, POA&M and affirmation rules; DFARS 252.204-7012 still applies."
   },
   {
    "title": "eCFR: 32 CFR part 170, CMMC Program (text as of 2026-12-01, unchanged since 2024-12-16)",
    "url": "https://www.ecfr.gov/current/title-32/part-170",
    "why": "Levels (170.14 to 170.18), phases (170.3), POA&M rules (170.21), scoring (170.24), C3PAO, CCA and CCP rules, the Tier 3 investigation and the 3-year consulting bar (170.8 to 170.13)."
   },
   {
    "title": "DPCAP: Class Deviation 2026-O0025, Revision 3 (2026-09-03, read 2026-12-23)",
    "url": "https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-240/2026-O0025_Rev3_TAB_A_Deviation_Memo.pdf",
    "why": "Contracting officers remove or revise suspended CMMC requirements; only Level 1 (Self) or Level 2 (Self) may be required; status and FCI definitions in the deviation text of DFARS 240.371."
   },
   {
    "title": "Federal Register: CMMC Program final rule, 89 FR 83092 (2024-10-15, read 2026-12-23)",
    "url": "https://www.federalregister.gov/documents/2024/10/15/2024-22905/cybersecurity-maturity-model-certification-cmmc-program",
    "why": "The program rule took effect on December 16, 2024."
   },
   {
    "title": "Federal Register: DFARS CMMC rule, 90 FR 43560 (2025-09-10, read 2026-12-23)",
    "url": "https://www.federalregister.gov/documents/2025/09/10/2025-17359/defense-federal-acquisition-regulation-supplement-assessing-contractor-implementation-of",
    "why": "The contract rule took effect on November 10, 2025, the start of Phase 1."
   },
   {
    "title": "eCFR: 32 CFR 2002.4, definitions (CUI) (text as of 2026-12-01)",
    "url": "https://www.ecfr.gov/current/title-32/section-2002.4",
    "why": "What CUI is, and that classified information is not CUI."
   },
   {
    "title": "The Cyber AB, the CMMC Accreditation Body (as of 2026-12-23)",
    "url": "https://cyberab.org/",
    "why": "The accreditation body and its CMMC Marketplace."
   }
  ]
 },
 {
  "id": "ghr-fedramp",
  "title": "FedRAMP and a government client's data",
  "roles": [
   "solutions",
   "pm"
  ],
  "topics": [
   "audits"
  ],
  "imp": {
   "solutions": "more",
   "pm": "less"
  },
  "order": 80.25,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-fedramp",
  "sub": "Answer a government client's question about where its data lives and who may see it, without promising more than the certification and contract say.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "A government client asks where its data lives and who can see it. What do you tell them?",
    "p": "A FedRAMP certification covers one cloud service offering, and only inside its boundary. Each agency still grants its own authority to operate (ATO). Federal customer data, what an agency or its users put in, stays inside that boundary; contracts can add rules, such as keeping data in the US or support only by screened US persons. When a client asks, name the exact offering, its class and data locations, and send contract questions to compliance.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "Federal customer data is what an agency or its users upload or store, and FedRAMP's definition leaves out account information, service metadata, analytics and telemetry, though a contract can protect more (as of December 2026).",
     "Classes replaced the old level names: Class B was Low, Class C Moderate and Class D High, and Class A is a starter class. A class shows how much assurance evidence the provider gives; the agency still sets its own system's impact level.",
     "In 2026 the names changed: authorization is now called certification. Rev5 (mostly a document review) and **FedRAMP 20x** (automated, ongoing checks, started in March 2025) both lead to one label, FedRAMP Certified.",
     "The agency ATO: FedRAMP certifies the service, but each agency authorizes its own use and stays responsible for the risks to its mission, data and settings (FedRAMP at 15, December 9, 2026).",
     "Contracts add data rules: a Defense Department cloud contract keeps government data in the US or its outlying areas unless the contracting officer agrees in writing (DFARS 252.239-7010), and the Transportation Department requires its cloud support staff to be US persons with a background check (TAR 1239.7203)."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for Exiger, Technical Account Manager (#80): Exiger is FedRAMP authorized, the phone screen tests industry knowledge, and the card lists what FedRAMP means for data access as missing. Less important for Tevora, Project Manager (#95): Tevora sells FedRAMP assessments, but no round is known to test them.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**Does FedRAMP itself set rules on who may staff support?** Check the contract: agencies set staffing rules there, such as the Transportation Department's rule that cloud support staff be US persons with background checks.",
     "**Is support telemetry federal customer data?** Not under FedRAMP's definition, but metadata about the agency's data stays in the boundary, and a contract can protect telemetry too.",
     "**Can I paste an agency's record into an outside AI tool to debug it?** No, unless that tool is inside the certified boundary or approved for that data. Use the tools inside the boundary.",
     "**Who grants the ATO?** The agency. FedRAMP certifies the offering; the agency's authorizing official accepts the risk of using it.",
     "**Where does 20x stand?** The first full 20x Class C certification came in October 2026, and a 20x Class D pilot starts in January 2027 (as of December 2026)."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying 'we are FedRAMP authorized' about a feature or a sister product that is not part of the listed offering: a certification covers one offering and only what is inside its boundary.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Assuming the vendor's certification lets an agency start using it: the agency still issues its own ATO.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Treating every log as safe to share: a log that contains agency records is federal customer data.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Promising data location or US-only support from memory: read the contract and the Marketplace listing first.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "FedRAMP (Federal Risk and Authorization Management Program) is the federal program that checks cloud services before agencies use them. Security and identity covers its classes, the 2026 numbers and the 2027 deadlines.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "A cloud service offering is one specific, packaged product or service. Its certification covers only the information resources inside its boundary: every resource likely to handle federal customer data or affect its security, the metadata about that data, and the data flows between them. Third-party services it relies on must be listed with a reason and how their risks are reduced. FedRAMP's 2026 rules call this boundary the Minimum Assessment Scope.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Federal customer data is everything an agency or its authorized users upload, store or otherwise supply to the service. Account information, service metadata, analytics and telemetry are left out of the definition, but an agency's agreement may require more protection.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "LI-SaaS (Low Impact SaaS) is a lighter low path for software that holds no sensitive personal data. FedRAMP has proposed ending it, with existing LI-SaaS services moved to another path by January 1, 2028 (RFC-0037, still a proposal as of December 2026).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "DFARS 252.239-7010 also bars a defense cloud contractor from accessing, using or disclosing government data unless the contract allows.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "Exiger is FedRAMP authorized and serves 80 or more government and defense organizations. The TAM posting is commercial, but the phone screen tests industry knowledge, and the card's first question to ask is whether any account in the portfolio is a government account with its own data access rules (Exiger card).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "A TAM who answers data questions exactly builds trust; one who guesses can create a contract problem for the company.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Step 1, name the offering: find it on the FedRAMP Marketplace and note its exact name, its type (Rev5 or 20x), its class, and the agencies that use it.",
     "Step 2, data location: list the regions and services that hold the client's data, all inside the boundary.",
     "Step 3, who may see it: which roles, after what approval, and whether the contract sets a US persons or background check rule.",
     "Step 4, support tools: confirm that the ticket system, logs, screen sharing and any AI tool you use are inside the boundary or approved for the data; keep agency records out of anything that is not.",
     "Step 5, the agency's part: the agency issues its own ATO and manages its users; point it to the security package and its authorizing official.",
     "Step 6, write it down: send a short written answer, and route anything about contract terms to legal or compliance."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, sorting what a support case contains",
    "p": "An agency user on a Class C (Moderate) offering opens a case with four attachments. Sort each one before it goes anywhere.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "A short answer pattern to the agency's question about who can see its data, with your own facts filled in: our offering is listed on the FedRAMP Marketplace as Class C (Moderate); your data stays in its US regions inside the certified boundary; only named support roles can reach it, after your admin approves access; any staffing rule in your contract applies on top. I will send this in writing, and compliance will confirm the contract terms.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Item in the case",
      "Federal customer data?",
      "Where it may go"
     ],
     "rows": [
      [
       "A supplier list the agency uploaded",
       "Yes",
       "Only tools inside the boundary"
      ],
      [
       "A screenshot of the agency's risk report",
       "Yes",
       "Only tools inside the boundary"
      ],
      [
       "The agency admin's login email and billing contact",
       "No: account information",
       "Normal account tools, unless the contract says more"
      ],
      [
       "Response time metrics for the agency's tenant",
       "No: telemetry",
       "Monitoring tools, unless the contract says more"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Ask of each item: did the agency or its users put it into the service? If yes, it is federal customer data.",
     "Two of the four items are federal customer data, so they stay inside the boundary.",
     "Check the contract for anything stricter about the other two.",
     "Answer the client in writing, and copy compliance if the contract has staffing or location terms."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** 2 of the 4 items must stay inside the boundary; the answer to the client names the offering, the class, the data locations and who can see the data.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Copying an agency's file into a personal or commercial tool to work faster.",
     "Answering yes to Class D (High) when the listing shows Class C (Moderate).",
     "Forgetting that an agency's ATO can add its own conditions.",
     "Mixing up FedRAMP and CMMC: FedRAMP covers a cloud service sold to agencies; CMMC covers a defense contractor's own systems."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "Which FedRAMP classes replaced the old Low, Moderate and High labels?",
    "a": "Class B was Low, Class C Moderate and Class D High; Class A is a starter class. A class shows assurance evidence, not an agency system's impact level."
   },
   {
    "q": "What is the difference between the Rev5 and 20x certification types?",
    "a": "Rev5 is mostly a review of documents. 20x relies on automated, ongoing checks. Both lead to the same label, FedRAMP Certified."
   },
   {
    "q": "Where must a Defense Department cloud contract keep government data?",
    "a": "In the US or its outlying areas, unless the contracting officer agrees in writing (DFARS 252.239-7010)."
   }
  ],
  "sources": [
   {
    "title": "FedRAMP: Definitions (2026 rules) (as of 2026-12-23)",
    "url": "https://www.fedramp.gov/2026/definitions/",
    "why": "Federal customer data, what it leaves out, and that agency agreements may require more; cloud service offering; Minimum Assessment Scope; FedRAMP Certified."
   },
   {
    "title": "FedRAMP: Minimum Assessment Scope (as of 2026-12-23)",
    "url": "https://www.fedramp.gov/2026/reference/minimum-assessment-scope/",
    "why": "The boundary holds every resource likely to handle federal customer data or affect its security, its metadata and data flows; third-party resources must be documented."
   },
   {
    "title": "FedRAMP: FedRAMP at 15 (2026-12-09, read 2026-12-23)",
    "url": "https://www.fedramp.gov/2026-12-09-fedramp-at-15/",
    "why": "20x launched in March 2025; first full 20x Class C certification in October 2026; Class D and Class G pilots in January 2027; agencies remain responsible for authorizing their use; the Board no longer issues P-ATOs."
   },
   {
    "title": "FedRAMP: NTC-0004, initial outcome from RFC-0020, authorization designations (2026-02-25, read 2026-12-23)",
    "url": "https://www.fedramp.gov/notices/0004/",
    "why": "One label, FedRAMP Certified, for Rev5 and 20x; Classes B, C and D follow the old Low, Moderate and High baselines."
   },
   {
    "title": "FedRAMP RFC-0037: Proposed End of Life for FedRAMP Tailored LI-SaaS (as of 2026-12-23)",
    "url": "https://www.fedramp.gov/rfcs/0037/",
    "why": "LI-SaaS purpose and the proposed move to other paths by January 1, 2028; a proposal open for comment."
   },
   {
    "title": "eCFR: DFARS 252.239-7010, Cloud Computing Services (text as of 2026-12-01)",
    "url": "https://www.ecfr.gov/current/title-48/section-252.239-7010",
    "why": "Government data kept in the US or outlying areas unless the contracting officer agrees; no access, use or disclosure unless the contract authorizes it."
   },
   {
    "title": "Acquisition.gov: TAR 1239.7203, DOT FedRAMP specific requirements (as of 2026-12-23)",
    "url": "https://www.acquisition.gov/tar/1239.7203-dot-fedramp-specific-requirements.",
    "why": "DOT cloud support personnel must be US persons with a NACI or higher investigation and DOT background checks."
   },
   {
    "title": "FedRAMP: Certification classes, for agencies (as of 2026-12-23)",
    "url": "https://www.fedramp.gov/2026/agencies/use/classes/",
    "why": "Classes describe assurance information and are not one-for-one replacements for impact levels."
   }
  ]
 },
 {
  "id": "ghr-audit-evidence",
  "title": "Audit evidence from cloud work: what passes and fails",
  "roles": [
   "devops",
   "pm"
  ],
  "topics": [
   "audits"
  ],
  "imp": {
   "devops": "more",
   "pm": "less"
  },
  "order": 80.26,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-audit-evidence",
  "sub": "Produce access review, patch, backup, change, scan and logging evidence that an auditor accepts, and automate it.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "How do you show an auditor that your infrastructure controls actually work?",
    "p": "Auditors trust dated, system-made evidence over anything a person says or pastes. For a repeating control they want the full population (every run in the period) from the system that tracks the work, and pick their own sample; for an automated control, the setting plus one working example. Cloud engineers produce most of it, from access reviews to restore tests. Classic failures: undated screenshots, a sample with no population and a backup never restored.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "System-made and dated: HITRUST requires the date each piece of evidence was generated and point-in-time evidence, such as a configuration screenshot, dated inside fieldwork, while what someone tells the assessor never counts on its own.",
     "**Population and sample**: the population is the complete list (for example, all 240 production changes from January to June) with its source and date range, and the auditor picks the sample.",
     "What a cloud engineer owns: access reviews with sign-offs, patch records checked against vendor lists, backup and restore tests with dates, times and results, change records with approvals, vulnerability scans and the tickets that fixed them, and logging settings with their retention.",
     "HIPAA's Security Rule asks for audit controls (164.312(b)), regular review of system activity records such as audit logs (164.308(a)(1)(ii)(D)), a data backup plan and contingency plan testing (164.308(a)(7)), and keeping the documentation for 6 years (164.316(b)(2)(i)).",
     "Automation helps but does not decide: AWS Config conformance packs and Azure Policy's HITRUST/HIPAA initiative check settings, but both say a green result is only part of compliance."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for TherapyNotes, Cloud Systems Engineer (#91): the manager or panel round is likely to ask how you know backups work and how you patch [inferred from the posting], and the card lists audit evidence for HIPAA and HITRUST as missing. Less important for Tevora, Project Manager (#95): the card's practice plan includes evidence requests and fieldwork [inferred from the posting], but that written step is itself Less important.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**How does an auditor trust a report the company ran?** By testing that it is complete and accurate, for example by checking the query, the source system and the row count (PCAOB AS 1105 says this for financial audits).",
     "**How long must a HITRUST time-based population cover?** At least 90 days in a row, starting no more than a year before fieldwork; an older population must cover 180 days.",
     "**What if a control never ran in the period?** Prove it with system evidence, such as an empty change log for the period, not just someone's word.",
     "**Does a compliance tool's green dashboard pass the audit?** No. The assessor still checks that the tool pulled from the right system with the right query and dates.",
     "**Does HIPAA require restore testing today?** It is addressable: do it, or document why another measure fits. A January 2025 proposal would require written plans to restore within 72 hours; still proposed as of December 2026."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Sending a screenshot of a dashboard with no date, no account name and no filter shown: nobody can tell when it was taken, which system it shows, or whether the list is complete.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Handing over only the 25 tickets you chose: the auditor must pick the sample from the full population.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Calling a backup job's success message a restore test: it shows the copy ran, not that the data can be restored.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Fixing a gap just before testing and showing it as if it covered the whole period: HITRUST wants a control operating for 90 days before it is tested.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "Audit evidence is what an assessor examines to decide whether a control works. NIST SP 800-53A names three methods: examine (documents, settings and records), interview (talk to people) and test (run a mechanism and compare what happens with what should happen). The more assurance needed, the more depth (how closely) and coverage (how many items).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "There are two kinds of control. A manual control, such as a person reviewing access, is tested with a sample. An automated control, such as a password setting, is tested with its configuration plus one working example.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "TherapyNotes holds HITRUST certifications and handles patient data under HIPAA, so its cloud engineer's backups, patches and access changes become audit evidence. Its manager round is likely to ask how you know backups work (TherapyNotes card).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Evidence built into daily work costs minutes; evidence rebuilt for an audit costs weeks.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Step 1, list what you own: each control, its owner, how often it runs, its system of record (the system where that work is tracked) and the evidence it leaves.",
     "Step 2, make the system the source: tickets for changes and access, scanner exports for vulnerabilities, backup job and restore test records, configuration exports.",
     "Step 3, keep populations: export the full list for the period with the query, the run date and the row count, so the auditor can sample from it. HITRUST's testing sheet records the population size, date range, sample size and how the sample was picked.",
     "Step 4, automate: a scheduled script or compliance tool copies the exports to storage that can't be edited, with dates in the file names, and logs each run. AWS Audit Manager has been closed to new accounts since April 30, 2026.",
     "Step 5, test what matters: run restore tests on a schedule, record start and end times against the recovery time objective, and keep the ticket.",
     "Step 6, review before the auditor does: check dates, population counts, approvals and gaps, and write down exceptions instead of hiding them."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, which of these five items pass?",
    "p": "A cloud team gathers evidence for changes and backups for January 1 to June 30, 2026.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Evidence",
      "Pass?",
      "Why"
     ],
     "rows": [
      [
       "240 change tickets exported from the ticket system, with the query and run date",
       "Pass",
       "Complete, dated and from the system of record"
      ],
      [
       "25 changes the auditor picked from that list, each with an approval",
       "Pass",
       "The auditor drew the sample from the population"
      ],
      [
       "Backup console screenshot showing Succeeded, with no date or vault name",
       "Fail",
       "No date, no source, and a backup is not a restore"
      ],
      [
       "Restore test ticket: database restored to a test server on May 14, 2:00 to 3:10 PM, row counts matched, recovery time objective 4 hours",
       "Pass",
       "Dated and measured against the target"
      ],
      [
       "An engineer's statement that patches go on monthly",
       "Fail",
       "Inquiry alone; needs patch reports checked against vendor lists"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "The period runs 181 days (January 1 to June 30, 2026), at least the 90 days in a row that HITRUST asks for.",
     "The auditor samples 25 of 240 changes, about 10%.",
     "The restore took 70 minutes, well within the 4-hour (240-minute) recovery time objective.",
     "If one sampled change lacks an approval, that is an exception: record it and the fix, and don't swap in another ticket."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** 3 of the 5 items pass; replace the screenshot and the statement with system records.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Collecting evidence the week before the audit: a time-based population needs months of history.",
     "Exporting with a filter you don't record: then nobody can show the population is complete.",
     "Testing a restore only on a small file: test the system the recovery target covers.",
     "Treating a conformance pack or Azure Policy initiative as the audit: they check technical settings, not policies, reviews or training."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "Name three kinds of evidence a cloud engineer owns.",
    "a": "Any three of: access reviews with sign-offs, patch records, backup and restore tests, change records with approvals, vulnerability scans with their fix tickets, and logging settings."
   },
   {
    "q": "What are the three assessment methods in NIST SP 800-53A?",
    "a": "Examine documents, settings and records; interview people; and test a mechanism, comparing what happens with what should happen."
   },
   {
    "q": "How long must HIPAA Security Rule documentation be kept?",
    "a": "6 years (164.316(b)(2)(i))."
   }
  ],
  "sources": [
   {
    "title": "eCFR: 45 CFR 164.308, administrative safeguards (text as of 2026-12-01)",
    "url": "https://www.ecfr.gov/current/title-45/section-164.308",
    "why": "Information system activity review (required), data backup plan (required), testing and revision of contingency plans (addressable), evaluation."
   },
   {
    "title": "eCFR: 45 CFR 164.312, technical safeguards (text as of 2026-12-01)",
    "url": "https://www.ecfr.gov/current/title-45/section-164.312",
    "why": "Audit controls that record and examine activity in systems with electronic PHI."
   },
   {
    "title": "eCFR: 45 CFR 164.316, documentation (text as of 2026-12-01)",
    "url": "https://www.ecfr.gov/current/title-45/section-164.316",
    "why": "Keep Security Rule documentation for 6 years."
   },
   {
    "title": "HHS: HIPAA Security Rule NPRM fact sheet (2024-12-27, read 2026-12-23)",
    "url": "https://www.hhs.gov/hipaa/for-professionals/security/hipaa-security-rule-nprm/factsheet/index.html",
    "why": "The proposed changes (72-hour restore procedures, yearly compliance audit, scans every six months) and that the current rule stays in effect during rulemaking."
   },
   {
    "title": "Reginfo.gov: Unified Agenda entry, RIN 0945-AA22 (as of 2026-12-23)",
    "url": "https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=0945-AA22",
    "why": "Listed as a long-term action with the final action planned for July 2027; the newest agenda entry for this rule."
   },
   {
    "title": "NIST SP 800-53A Rev. 5: Assessing Security and Privacy Controls (2022-01-25, release 5.2.0 on 2025-08-27, read 2026-12-23)",
    "url": "https://csrc.nist.gov/pubs/sp/800/53/a/r5/final",
    "why": "The examine, interview and test methods, with depth and coverage."
   },
   {
    "title": "NIST SP 800-66 Rev. 2: Implementing the HIPAA Security Rule (2024-02-14, read 2026-12-23)",
    "url": "https://csrc.nist.gov/pubs/sp/800/66/r2/final",
    "why": "NIST guide for the Security Rule, with mappings to NIST CSF and SP 800-53 Rev 5 controls."
   },
   {
    "title": "HITRUST: Assessment Handbook v1.2 (file dated 2026-01-13, read 2026-12-23)",
    "url": "https://hitrustalliance.net/hubfs/Website/PDF%20Downloads/Final%20-%20HITRUST%20Assessment%20Handbook%20v1.2.pdf",
    "why": "Evidence must be dated, inquiry alone is not enough, populations and samples, automated control testing, 90-day incubation, and checks on evidence from compliance platforms."
   },
   {
    "title": "PCAOB: AS 1105, Audit Evidence (as of 2026-12-23)",
    "url": "https://pcaobus.org/oversight/standards/auditing-standards/details/AS1105",
    "why": "Information produced by the company must be tested for accuracy and completeness."
   },
   {
    "title": "AWS: Audit Manager availability change (as of 2026-12-23)",
    "url": "https://docs.aws.amazon.com/audit-manager/latest/userguide/audit-manager-availability-change.html",
    "why": "Audit Manager in maintenance mode, closed to new accounts from April 30, 2026; AWS Config conformance packs suggested instead; packs cover only technical controls."
   },
   {
    "title": "AWS Config: Operational Best Practices for HIPAA Security (as of 2026-12-23)",
    "url": "https://docs.aws.amazon.com/config/latest/developerguide/operational-best-practices-for-hipaa_security.html",
    "why": "Sample mappings from Security Rule sections to Config rules, and that packs do not ensure compliance."
   },
   {
    "title": "Microsoft Learn: Regulatory Compliance details for HIPAA HITRUST (updated 2026-10-28, read 2026-12-23)",
    "url": "https://learn.microsoft.com/en-us/azure/governance/policy/samples/hipaa-hitrust",
    "why": "The HITRUST/HIPAA built-in initiative; compliant in Azure Policy is only a partial view of compliance."
   }
  ]
 },
 {
  "id": "ghr-employee-privacy",
  "title": "Employee data across countries: GDPR, works councils and US laws",
  "roles": [
   "data-ai",
   "analyst"
  ],
  "topics": [
   "privacy-laws"
  ],
  "imp": {
   "data-ai": "more",
   "analyst": "less"
  },
  "order": 80.27,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-employee-privacy",
  "sub": "Say which rules govern pay, performance and HR records in the EU, the UK and the US, and build an HR assistant that keeps them safe.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "Our HR assistant will read pay and leave data for staff in several countries. What privacy rules shape how you build it?",
    "p": "In the EU, consent rarely works for employee data, because staff cannot freely refuse their employer. So I base each use on the contract, a legal duty or a legitimate interest, and collect only what each task needs. In Germany the works council must agree before we launch a tool that can monitor staff, and an HR bot that logs who asked what can be one. Data sent to the US needs a transfer tool.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "A **lawful basis** is the reason the GDPR accepts for using personal data: for employees it is usually the contract (paying wages), a legal duty (tax and social security) or a legitimate interest, and rarely consent.",
     "**Data minimization** means each tool gets only the fields it needs: in 2025 Germany's Federal Labour Court awarded damages because an employer loaded real salary, tax and social security data into a Workday test system.",
     "A **works council** (an elected body of employees) can block a tool in Germany that is objectively able to monitor behavior or performance, until a works agreement is signed or a conciliation committee decides.",
     "EU employee data can go to a US company under the **EU-US Data Privacy Framework** only if its certification covers HR data; otherwise use **standard contractual clauses** (SCCs), and for UK data the UK-US data bridge or the UK's own contracts.",
     "In the US, the **CCPA** has covered employees and job applicants since January 1, 2023, and AI that makes or shapes hiring, pay, promotion or firing decisions has its own rules in New York City, Illinois, California and Colorado, and in the EU under the AI Act from December 2, 2027."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for vCluster Labs, People Engineer (AI Engineer for HR) (#64): the posting makes access controls and privacy for sensitive employee information one of the duties, the card's panel round (More important) lists designing the HR answer bot, including how it avoids leaking someone's pay or leave, and the card's prep for The Challenge asks for a one-page design of that bot (both inferred from the posting). Less important for Deepgram, People AI Operations Specialist (#158), which the site files under the bizops sheet as well as ai-eng: the posting names protecting sensitive employee data and the card expects the panel to ask how pay and equity data stay protected (inferred), but no round is known to test the law itself.",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**An employee asks for all the data we hold on them. How long do we have?** One month under the GDPR, extendable by two more months for complex or many requests if we say so in the first month; stored bot chat logs count.",
     "**Can we analyze the bot's logs to see who asks about leave or quitting?** Not without a clear lawful basis, a notice to staff and, in Germany, the works council's agreement; I keep logs only to fix answers, briefly, with few readers.",
     "**Is the EU-US Data Privacy Framework still valid?** Yes, as of December 2026: the General Court upheld it on September 3, 2025, and the appeal (C-703/25 P) is pending, so I keep SCCs as a fallback.",
     "**Does the EU AI Act make our HR answer bot high risk?** Not if it only answers policy questions; AI used in hiring, promotion, firing, task allocation or monitoring is high risk from December 2, 2027, as of December 2026.",
     "**Who may see a person's pay through the bot?** Only those the HR system already allows, such as the person and payroll; the bot queries it as the asking user each time, and the prompt is never the control."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying employees agreed in their contract, so the company can use their data freely. EU regulators say consent at work is rarely free, and consent can be withdrawn at any time.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying a works agreement makes any data use lawful. The EU Court of Justice ruled on December 19, 2024 that a works agreement must still meet the GDPR's general rules, and a court can check whether the data was necessary.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying US privacy law does not cover employees. The CCPA's employee exemption ended on December 31, 2022, so California employees and job applicants can ask to know, correct and delete their data.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying EU hiring AI must comply by August 2, 2026. As of December 2026, the Digital Omnibus moved stand-alone high-risk uses, hiring included, to December 2, 2027; the ban on emotion recognition at work has applied since February 2, 2025.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "A company holds a lot of personal data about its own staff: pay, bank details, tax and social security numbers, leave, sick notes, performance reviews and, at a startup, equity. In the EU, the GDPR (General Data Protection Regulation, applied since May 25, 2018) covers all of it, and the UK has its own copy, the UK GDPR. Each EU country may add its own rules for employment, or let employers and works councils agree them (Article 88), so one HR tool can face 20 or more sets of rules. Healthcare data and privacy rules explains the GDPR's basic words, and B2B SaaS: seats, usage and outcome prices covers it from a vendor's side. This section is about a company's own employees.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The lawful basis comes first. The GDPR accepts six. For staff the usual ones are the contract (paying wages needs salary and bank details), a legal obligation (tax, social security, work permits) and legitimate interests (such as IT security), after a balancing test that weighs the company's interest against the employee's. Consent is valid only when the person can refuse at no cost. At work that is rare, so the EDPB (European Data Protection Board, the group of EU regulators) says most employee data should not rest on consent. It fits only true extras, where saying no costs nothing. Health and union data are special categories (Article 9) and need an extra condition, such as a duty under employment law.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Next come data minimization (collect only what the purpose needs), storage limitation (keep it only as long as needed) and the rights. An employee can ask for a copy of all data about them: a data subject access request (DSAR). The employer has one month, which it can extend by two more months for complex or many requests if it says so within the first month. The copy must not harm other people's rights, so a colleague named in a complaint may need to be blacked out.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "A works council is an elected body that speaks for the employees of one workplace. In Germany employees can elect one in any workplace with at least five permanent employees, and it has co-determination rights: on some matters the employer cannot act until both sides agree, usually in a written works agreement, or a conciliation committee (equal members from each side and a neutral chair) decides. One such matter is any technical device designed to monitor behavior or performance. In 2024 Germany's Federal Labour Court held that a device counts when it is objectively able to collect such information; what the employer intends does not matter. The law also treats an expert as necessary when the works council must assess AI, and the employer must inform it about planned uses of AI.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "When EU or UK staff data leaves for another country, for example to a US parent company or a US-hosted AI model, it needs a transfer tool. The EU-US Data Privacy Framework (DPF), in force since July 10, 2023, covers US companies that certify to it; for HR data, the certification must say so and the company must agree to work with EU data protection authorities. The EU General Court upheld the DPF on September 3, 2025 (Latombe v Commission). An appeal (C-703/25 P) has been pending at the Court of Justice since October 31, 2025, and I found no ruling as of December 2026. The other common tool is the standard contractual clauses (SCCs) of June 4, 2021: fixed contract terms, plus a check that the receiving country's laws let the importer keep them. For UK data, the UK-US data bridge has covered certified US companies since October 12, 2023 (again, HR data must be named); otherwise the UK uses its International Data Transfer Agreement (IDTA) or its Addendum to the EU SCCs.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The US has no general employee privacy law, but California's CCPA (California Consumer Privacy Act, as amended by the CPRA) has covered employees and job applicants since its employee exemption ended on December 31, 2022. It applies to for-profit businesses that meet a test, such as yearly revenue over $26,625,000 in 2025 and 2026 ($28,488,750 from January 1, 2027). Staff can ask to know, correct and delete their data, and limit the use of sensitive personal information, such as Social Security numbers, union membership, citizenship and health.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "AI that makes or shapes decisions about people at work has its own rules, as of December 2026. New York City's Local Law 144 has required, since July 5, 2023, a bias audit done within one year before use and a notice 10 business days before automated tools are used for hiring or promotion; AI at work: use cases, value and rules covers bias audits. Since January 1, 2026, Illinois (Public Act 103-0804) has treated AI that discriminates in hiring, promotion, discipline or firing as a civil rights violation, and also ZIP codes used as a stand-in for a protected group and AI used without telling staff. Its notice rules, proposed on May 15, 2026 and withdrawn in June, were proposed again on December 18, 2026; none is final. In California, Civil Rights Council rules on automated decision systems at work have applied since October 1, 2025, and the privacy agency's rules on automated decisionmaking technology (ADMT) for hiring, pay, promotion and firing apply from January 1, 2027, the day Colorado's 2026 law (SB 26-189) starts; the Attorney General's office said on December 11, 2026 that it will not enforce it for the first three months. In the EU, AI used to recruit, select, promote, fire, allocate tasks or monitor workers is high risk under the AI Act from December 2, 2027. Employers must tell workers and their representatives first, and emotion recognition at work has been banned since February 2, 2025.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The EU Pay Transparency Directive (2023/970) adds duties on pay data. Applicants must get the starting pay or its range in time to negotiate, such as in the job ad, and may not be asked about past pay. Workers can ask in writing for their own pay level and the average pay, by sex, of workers doing the same work or work of equal value, and must get it within two months. Employers with 150 or more workers first report their gender pay gap by June 7, 2027, and those with 100 to 149 by June 7, 2031. Countries had to make it national law by June 7, 2026; on December 16, 2026 the European Commission sent formal notices to 7 of them (Denmark, Croatia, Cyprus, Luxembourg, Hungary, the Netherlands and Portugal) for not reporting that they had. Where an answer would reveal one identifiable worker's pay, a country may limit it to workers' representatives, the labor inspectorate or the equality body.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "vCluster Labs' People Engineer posting asks the engineer to own access controls and privacy for sensitive employee information, and to treat pay, performance and personal data with care from day one. The posting says the company is growing across more than 20 countries and lists as a plus familiarity with employer of record (EOR) models, where another company legally employs staff for you in a country where you have no entity. The HR answer agent the posting describes in Slack answers questions on benefits, time off, policies and payroll, so it reads exactly the data these rules protect.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The card expects the panel to ask how the bot avoids leaking someone's pay or leave, and suggests a one-page design of that bot for The Challenge (both inferred from the posting). An answer that names the lawful basis, the works council, the transfer tool and access checks in code shows you have thought about HR data, not only about documents.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Deepgram's People AI Operations Specialist posting also names protecting sensitive employee data, and the card expects a question on how pay and equity data stay protected (inferred).",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Map the data. List every field the assistant can read (pay, leave balance, performance notes, equity) and, for each, the lawful basis, who may see it and when it is deleted.",
     "Check each country. Where there is a works council, as in Germany, get its agreement before launch, and check national employee data laws and the rules of any employer of record.",
     "Answer from the right source. Look up the asker's country and employer first, and answer only from that policy, never from another country's handbook.",
     "Enforce access in code. The assistant calls the HR system (HRIS, the HR information system) with the asking user's identity, so a person sees only their own pay and a manager sees only what the HR system already allows. The topic Who may see what: access control per user, in Assistants over documents (RAG), shows the same idea for search.",
     "Keep personal data out of prompts and logs. Pass the model only the fields the answer needs, mask identifiers in logs, give chat logs a short deletion date and few readers, and remember that stored logs are part of an access request. Agents that act, and their limits covers masking and least privilege.",
     "Choose hosting with transfers in mind. Prefer an EU region for EU staff. If data reaches a US model provider or HR vendor, check that its Data Privacy Framework certification covers HR data or sign SCCs, and check that it does not train on your data.",
     "Keep decisions about people out of scope. If the assistant ever ranks candidates, sets pay or flags performance, it becomes high risk under the AI Act and falls under the US laws on AI in employment, with their bias audits, notices and human review."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, the Workday test load that cost damages",
    "p": "The case is real. In 2017 a German company planned to move its whole group to Workday, a cloud HR system, and sent staff data to the parent company to fill a test system. A works agreement allowed only 10 basic fields, such as names, start dates and work contact details.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The company sent more. The Federal Labour Court's press release names 6 more fields that were sent, among others: salary, home address, date of birth, marital status, social security number and tax ID. One employee sued for EUR 3,000. The EU Court of Justice ruled on it in December 2024, and the German court in May 2025.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Data",
      "In the works agreement?",
      "What a test load should do"
     ],
     "rows": [
      [
       "Staff number, names, start dates, place of work, company, phone, work phone and email (10 fields)",
       "Yes",
       "Load them, or use fake values"
      ],
      [
       "Salary",
       "No",
       "Use fake values"
      ],
      [
       "Home address, date of birth, marital status",
       "No",
       "Leave them out"
      ],
      [
       "Social security number, tax ID",
       "No",
       "Leave them out"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "Count what had no permission: 10 allowed fields plus the 6 named extras make 16, and 6 / 16 = 37.5 percent of them were outside the works agreement.",
     "Test the lawful basis. The company relied on its legitimate interest in testing. The court found the extra fields were not necessary: the works agreement left them out, and the company never claimed the test needed them. So that basis failed.",
     "Work out the damages: the court awarded EUR 200 of the EUR 3,000 claimed, 200 / 3,000 = about 6.7 percent. It saw the harm in the loss of control over the data itself.",
     "Turn the lesson into code: the loader gets an allowlist that matches the works agreement, test systems get fake data, and the load fails if a new field appears."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** The money was small, but one load broke the works agreement and data minimization at once, and a field allowlist would have prevented it. In an interview, say where your HR assistant's allowlist lives: in the loader's code, checked on every run, not in a policy document.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Copying production HR data into a test or demo system for a week.",
     "Logging full prompts with pay or sick-leave details into a logging tool the whole engineering team can search.",
     "Giving one global answer when leave, notice periods and benefits differ by country and by employer of record.",
     "Turning on analytics of who asks what without a lawful basis, a notice and, in Germany, the works council's agreement."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "Why did the Workday test load in Germany cost the employer damages?",
    "a": "It sent fields the works agreement did not allow, such as salary and tax ID; the test did not need them, so the legitimate interest basis failed."
   },
   {
    "q": "What can a worker in the EU ask about pay under the Pay Transparency Directive?",
    "a": "Their own pay level and the average pay, by sex, of workers doing the same work or work of equal value, in writing, answered within two months."
   },
   {
    "q": "Which US rules on AI in employment decisions apply, and from when, as of December 2026?",
    "a": "New York City since July 5, 2023, California's civil rights rules since October 1, 2025, Illinois since January 1, 2026, and California's ADMT rules and Colorado from January 1, 2027."
   }
  ],
  "sources": [
   {
    "title": "EUR-Lex: Regulation (EU) 2016/679, the General Data Protection Regulation (2016-04-27)",
    "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj",
    "why": "Recital 43 and Article 7(4) on consent between unequal parties; Article 88 on national employment rules and works agreements; Articles 5, 12 and 15 on minimization, storage limits, the one-month deadline and copies that must not hurt others"
   },
   {
    "title": "EDPB: Guidelines 05/2020 on consent (2020-05-04)",
    "url": "https://www.edpb.europa.eu/documents/guideline/guidelines-052020-on-consent-under-regulation-2016679_en",
    "why": "For most processing at work the lawful basis cannot and should not be employee consent; the contract covers salary and bank details"
   },
   {
    "title": "EDPB: Guidelines 01/2022 on the right of access, version 2.0 (2023-03-28 (version 2.1 of 2024-05-30 made minor corrections))",
    "url": "https://www.edpb.europa.eu/documents/guidelines/guidelines-012022-on-data-subject-rights-right-of-access_en",
    "why": "How the one-month deadline is counted: a request received on 31 August is due 30 September"
   },
   {
    "title": "Court of Justice of the EU: judgment in C-65/23, MK v K GmbH (2024-12-19)",
    "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62023CJ0065",
    "why": "A works agreement must still meet the GDPR's general rules, and courts can review whether processing was necessary; the 10 fields the Workday test agreement allowed"
   },
   {
    "title": "Bundesarbeitsgericht (Federal Labour Court): press release 20/25 on 8 AZR 209/21 (2025-05-08)",
    "url": "https://www.bundesarbeitsgericht.de/en/presse/schadenersatz-nach-datenschutz-grundverordnung-dsgvo-betriebsvereinbarung-workday",
    "why": "EUR 200 damages of EUR 3,000 claimed for sending salary, home address, date of birth, marital status, social security number and tax ID to a Workday test; not necessary under Article 6(1)(f); the harm is the loss of control"
   },
   {
    "title": "Federal Ministry of Labour language service: Works Constitution Act, English translation (as of 2026-12-23 (includes amendments to 2024-07-19))",
    "url": "https://www.gesetze-im-internet.de/englisch_betrvg/englisch_betrvg.html",
    "why": "Works councils in workplaces with five or more permanent employees (section 1); co-determination over devices designed to monitor behavior or performance (section 87(1) no. 6); the conciliation committee (section 76); AI duties in sections 80(3), 90 and 95(2a)"
   },
   {
    "title": "Bundesarbeitsgericht: decision 1 ABR 16/23 (2024-07-16)",
    "url": "https://www.bundesarbeitsgericht.de/wp-content/uploads/2024/11/1-ABR-16-23.pdf",
    "why": "A device is designed to monitor when it is objectively able to; the employer's intent does not matter"
   },
   {
    "title": "EUR-Lex: Commission Implementing Decision (EU) 2023/1795 on the EU-US Data Privacy Framework (2023-07-10)",
    "url": "https://eur-lex.europa.eu/eli/dec_impl/2023/1795/oj",
    "why": "Adequacy for certified US companies; HR data only when the certification covers it and the company agrees to cooperate with EU data protection authorities"
   },
   {
    "title": "EU General Court: judgment in T-553/23, Latombe v Commission (2025-09-03)",
    "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:62023TJ0553",
    "why": "The action to annul the Data Privacy Framework was dismissed"
   },
   {
    "title": "Official Journal C/2025/6610: appeal in C-703/25 P, Latombe v Commission (published 2025-12-22 (appeal lodged 2025-10-31); no judgment, opinion or order found as of 2026-12-23)",
    "url": "https://eur-lex.europa.eu/eli/C/2025/6610/oj",
    "why": "The appeal is pending, so the framework stands as of December 2026"
   },
   {
    "title": "EUR-Lex: Commission Implementing Decision (EU) 2021/914 on standard contractual clauses (2021-06-04)",
    "url": "https://eur-lex.europa.eu/eli/dec_impl/2021/914/oj",
    "why": "The four modules and the check of the destination country's laws (Clause 14)"
   },
   {
    "title": "GOV.UK: UK-US data bridge factsheet for UK organisations (as of 2026-12-23)",
    "url": "https://www.gov.uk/government/publications/uk-us-data-bridge-supporting-documents/uk-us-data-bridge-factsheet-for-uk-organisations",
    "why": "Transfers to certified US companies from 2023-10-12; HR data must be named on the certification; otherwise the IDTA or the UK Addendum"
   },
   {
    "title": "legislation.gov.uk: The Data Protection (Adequacy) (United States of America) Regulations 2023 (in force 2023-10-12)",
    "url": "https://www.legislation.gov.uk/uksi/2023/1028/contents/made",
    "why": "The legal basis of the UK-US data bridge"
   },
   {
    "title": "California Privacy Protection Agency: frequently asked questions (as of 2026-12-23)",
    "url": "https://cppa.ca.gov/faq.html",
    "why": "Employees and job applicants have CCPA rights; the employment exemption expired on 2022-12-31"
   },
   {
    "title": "California Privacy Protection Agency: CPI adjustments (as of 2026-12-23)",
    "url": "https://cppa.ca.gov/regulations/cpi_adjustment.html",
    "why": "Revenue threshold of $26,625,000 for 2025 and 2026, and $28,488,750 from 2027-01-01"
   },
   {
    "title": "California Privacy Protection Agency: CCPA statute text (as of 2026-01-01)",
    "url": "https://cppa.ca.gov/pdf/20260101_ccpa_statute.pdf",
    "why": "The list of sensitive personal information (Civil Code 1798.140(ae)) and the right to limit (1798.121)"
   },
   {
    "title": "California Privacy Protection Agency: approved regulations on ADMT, risk assessments and cybersecurity audits (approved 2025-09-22, effective 2026-01-01)",
    "url": "https://cppa.ca.gov/regulations/pdf/ccpa_updates_cyber_risk_admt_appr_text.pdf",
    "why": "Significant decisions include hiring, work and pay, promotion, demotion and termination; ADMT used for them must comply by 2027-01-01"
   },
   {
    "title": "California Civil Rights Department: Civil Rights Council secures approval for regulations on AI in employment (2025-06-30)",
    "url": "https://calcivilrights.ca.gov/2025/06/30/civil-rights-council-secures-approval-for-regulations-to-protect-against-employment-discrimination-related-to-artificial-intelligence/",
    "why": "Rules on automated decision systems in employment from 2025-10-01; records kept at least four years"
   },
   {
    "title": "Colorado General Assembly: SB 26-189 (signed 2026-05-14)",
    "url": "https://leg.colorado.gov/bills/sb26-189",
    "why": "Replaces the 2024 AI Act; duties start 2027-01-01"
   },
   {
    "title": "Illinois General Assembly: Public Act 103-0804 (effective 2026-01-01)",
    "url": "https://www.ilga.gov/Legislation/PublicActs/View/103-0804",
    "why": "AI that discriminates, ZIP codes as a proxy, and AI use without notice in employment decisions are civil rights violations"
   },
   {
    "title": "Illinois Joint Committee on Administrative Rules: Flinn Report, volume 50, issue 20 (2026-05-15)",
    "url": "https://ilga.gov/documents/commission/jcar/flinn/20260515_May%2015,%202026%20-%20Issue%2020.pdf",
    "why": "The Department of Human Rights first proposed its AI notice rules (56 IAC 2520), later withdrawn and proposed again on 2026-12-18"
   },
   {
    "title": "NYC Department of Consumer and Worker Protection: automated employment decision tools (as of 2026-12-23)",
    "url": "https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page",
    "why": "Enforcement since 2023-07-05; a bias audit within one year before use; notice 10 business days before use"
   },
   {
    "title": "EUR-Lex: Directive (EU) 2023/970 on pay transparency (2023-05-10)",
    "url": "https://eur-lex.europa.eu/eli/dir/2023/970/oj",
    "why": "Pay ranges for applicants (Article 5), pay information within two months (Article 7), reporting dates (Article 9), the 5 percent joint pay assessment (Article 10), data protection (Article 12) and the 2026-06-07 deadline (Article 34)"
   },
   {
    "title": "European Commission: December infringements package (2026-12-16)",
    "url": "https://europa.eu/newsroom/ecpc-failover/pdf/inf-26-2491_en.pdf",
    "why": "Letters of formal notice to 7 member states that had not reported transposing the pay transparency directive"
   },
   {
    "title": "EUR-Lex: Regulation (EU) 2024/1689, the AI Act (2024-06-13)",
    "url": "https://eur-lex.europa.eu/eli/reg/2024/1689/oj",
    "why": "Employment uses are high risk (Annex III point 4); emotion recognition at work is banned (Article 5(1)(f)) from 2025-02-02; employers must inform workers and their representatives (Article 26(7))"
   },
   {
    "title": "EUR-Lex: Regulation (EU) 2026/1744, the Digital Omnibus on AI (2026-07-08 (in force 2026-07-27))",
    "url": "https://eur-lex.europa.eu/eli/reg/2026/1744/oj",
    "why": "High-risk duties for Annex III uses apply from 2027-12-02"
   },
   {
    "title": "National Law Review: Illinois postpones proposed regulations on AI in employment (2026-06, read 2026-12-23)",
    "url": "https://natlawreview.com/article/illinois-postpones-proposed-regulations-ai-employment",
    "why": "The state withdrew and postponed its May proposal on June 2, 2026."
   },
   {
    "title": "Bloomberg Government: Illinois releases revised proposal on AI hiring tool notices (2026-12-18, read 2026-12-23)",
    "url": "https://news.bgov.com/daily-labor-report/illinois-releases-revised-proposal-on-ai-hiring-tool-notices",
    "why": "The revised proposal in the Illinois Register of December 18, 2026; the text itself was not opened."
   },
   {
    "title": "Colorado Attorney General: letter on the ADMT and chatbot rules (2026-12-11, read 2026-12-23)",
    "url": "https://coag.gov/app/uploads/2026/12/2026.12.11-ADMT-Chatbot-Cover-Letter_.pdf",
    "why": "Final rules for SB 26-189 filed; the office will not enforce for the first three months."
   }
  ]
 },
 {
  "id": "ghr-consumer-health",
  "title": "Consumer health data in marketing, outside HIPAA",
  "roles": [
   "analyst"
  ],
  "topics": [
   "privacy-laws"
  ],
  "imp": {
   "analyst": "more"
  },
  "order": 80.28,
  "from": "research/51-gaps-health-risk-2026-12-23.md#ghr-consumer-health",
  "sub": "Say which laws cover health data from a content site or app that HIPAA does not, and check what your tracking sends to ad platforms.",
  "blocks": [
   {
    "part": "short",
    "h": "Short answer",
    "ask": "Our health content site sends events to ad platforms. If HIPAA does not apply, which rules do, and what would you check as the analyst?",
    "p": "HIPAA covers health plans, most providers and their business associates, not health content sites or most consumer apps. Their data falls under the FTC Act, the FTC's Health Breach Notification Rule and state laws such as Washington's My Health My Data Act, which covers inferred conditions and needs opt-in consent to share them. I check what every tag sends to ad platforms, flag consent on every event, and report health audiences only in aggregate.",
    "tier": "more"
   },
   {
    "part": "points",
    "h": "Key points",
    "ul": [
     "**Consumer health data**, in Washington's My Health My Data Act (MHMDA), is personal information linked or reasonably linkable to a person that identifies their physical or mental health, including data inferred from purchases or browsing, and location that could show a visit for care.",
     "**MHMDA** needs opt-in consent to collect beyond what the person asked for, a separate consent to share, and a signed authorization that expires after one year to sell; it bans geofences (virtual borders of 2,000 feet or less) around places that give in-person care, and consumers can sue.",
     "The FTC's **Health Breach Notification Rule** (HBNR) covers personal health record apps outside HIPAA, and since July 29, 2024 it says plainly that a disclosure the person did not authorize, such as to an ad platform, is a breach that must be reported within 60 days.",
     "The FTC's 2023 cases show the risk of **tracking pixels** and ad uploads: GoodRx paid a $1.5 million penalty and BetterHelp $7.8 million for sending health data to ad platforms after promising not to, and both are banned from sharing health data for advertising.",
     "**Server-side tagging** lets you strip fields before data reaches an ad platform, but it does not replace consent, and Google's advanced consent mode still sends measurements without cookies, with full page URLs, when ad consent is denied."
    ],
    "tier": "more"
   },
   {
    "part": "who",
    "h": "Who asks this",
    "p": "More important for RVO Health, Data Analyst (Optum Perks) (#50): the card's list of site topics marks the consumer health privacy laws beyond HIPAA as More important, the posting asks the analyst to set up tracking upstream and to tell engineers what tracking is needed, and the card expects the team interview to ask what tracking you would request and how you would test it (inferred from the posting).",
    "tier": "more"
   },
   {
    "part": "followups",
    "h": "Follow-up questions",
    "ul": [
     "**Is a visit to a condition page consumer health data?** It can be under MHMDA: a cookie ID, IP address or device ID makes it linkable, and data showing someone seeking care, or an inferred condition, is covered.",
     "**We hash emails before uploading them to an ad platform. Is that anonymous?** No: the FTC's technologists wrote in 2023 that hashes can be reversed or used to link data across databases, and matching people is the point of the upload.",
     "**What did the 2024 court ruling on HHS's tracking guidance change?** On June 20, 2024 a Texas federal court set aside the part saying an IP address plus a visit to a public page about a condition or provider is PHI.",
     "**Which events need a consent flag?** All of them: each event carries the visitor's consent state at that moment, for analytics, ads and Global Privacy Control, so every export can filter on it.",
     "**How do you report on a health audience without exposing people?** Counts only, with small cells suppressed, and never a list of identifiers tied to a condition sent to an ad platform."
    ],
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying HIPAA covers all health data. It covers covered entities and their business associates; a health content site's or wellness app's data usually falls under the FTC and state laws instead.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying the privacy policy or terms of use give consent. MHMDA needs a clear opt-in act, not acceptance of general terms, and the request must name the health data, the purpose, the recipients and how to withdraw.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying server-side tagging makes tracking compliant. It changes the route, not the rule: you still need consent, and you still choose which fields leave.",
    "tier": "more"
   },
   {
    "part": "trap",
    "h": "Trap",
    "trap": "Saying the HBNR is only about hacks. Since the 2024 update, an unauthorized disclosure that the company made itself, such as to an ad platform, is a breach of security.",
    "tier": "more"
   },
   {
    "part": "deep",
    "h": "Deep dive: what it is",
    "p": "HIPAA, the federal health privacy law, covers health plans, health care clearinghouses, providers that bill electronically and their business associates, and only the data they hold (PHI, protected health information). Healthcare data and privacy rules explains it. A health content site, a symptom checker, a fitness app or a drug discount app such as GoodRx is usually outside HIPAA for its marketing data. That data falls under other layers: the FTC Act (no unfair or deceptive practices, such as breaking your own privacy promise), the FTC's Health Breach Notification Rule, state consumer health data laws, and state privacy laws that treat health data as sensitive.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Washington's My Health My Data Act (MHMDA, chapter 19.373 RCW) is the broadest. Consumer health data is personal information linked or reasonably linkable to a person that identifies their past, present or future physical or mental health. The law's list includes conditions and treatments, use or purchase of prescribed medicine, bodily functions and symptoms, reproductive and sexual health, biometric and genetic data, precise location that could show someone seeking care, data that identifies someone seeking health care services, and anything inferred from non-health data, for example by machine learning. Personal information includes cookie IDs, IP addresses and device IDs. The law protects Washington residents and anyone whose data is collected in Washington, but not people acting as employees, and it does not cover PHI under HIPAA.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "A regulated entity (a business of any size that does business in Washington or targets its people) needs consent to collect consumer health data, except what is needed for the product or service the person asked for, and a separate consent to share it, with the same exception. Consent must be a clear affirmative act (opt-in). Accepting general terms, hovering over or closing a banner, or a deceptive design does not count, and the request must name the categories of data, the purpose, who receives it and how to withdraw. Selling needs a valid authorization signed by the person, separate from consent, which expires one year after signing. People can see their data and the list of third parties, delete it (backups included) and withdraw consent; the business answers within 45 days, once extendable by 45 more. It is illegal to put a geofence (a virtual border of 2,000 feet or less) around a place that gives in-person health care to identify or track people, collect their data or send them ads. A violation is an unfair or deceptive act under Washington's Consumer Protection Act, so both the Attorney General and consumers can sue. The geofence ban has applied since July 23, 2023, the rest since March 31, 2024 (June 30, 2024 for small businesses).",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Other states followed. Nevada's law (NRS 603A.400 to 603A.550, from SB 370 of 2023) has applied since March 31, 2024; it bans geofences within 1,750 feet of medical facilities and other in-person care, and people cannot sue under it; state officials and district attorneys enforce it. Connecticut's privacy law (CTDPA, in force since July 1, 2023) treats consumer health data as sensitive data that needs consent, bans selling it without consent and bans geofences around mental, reproductive or sexual health facilities; its consumer health data rules reach businesses of any size, and only the Attorney General enforces them. Most other state privacy laws treat health data as sensitive too: Virginia needs opt-in consent to process a mental or physical health diagnosis, and California's CCPA lets people limit the use of sensitive personal information, which includes information about their health.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The FTC's Health Breach Notification Rule (16 CFR part 318) covers vendors of personal health records that HIPAA does not cover, and related companies. A personal health record (PHR) is an electronic record of a person's health that can draw from more than one source and that the person manages, such as a health app that syncs with a wearable. The 2024 update (approved April 26, 2024, in force July 29, 2024) says a breach includes an unauthorized disclosure, not only a hack, and makes clear that health apps are covered. After a breach, the company must notify each person within 60 calendar days of discovering it, the FTC at the same time when 500 or more people are affected, and the media when 500 or more live in one state; smaller breaches go in a log sent to the FTC within 60 days after the year ends. A violation can cost up to $53,088 each, the amount in the FTC's rules as of December 2026. A site that only publishes articles is usually not a PHR vendor; a tracker where people keep their own health records can be.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Two 2023 FTC cases set the pattern. GoodRx, a drug discount app, agreed on February 1, 2023 to a $1.5 million civil penalty, the first under the HBNR, for sharing users' prescription medicines and health conditions with Facebook, Google, Criteo and others, and for uploading contact details and mobile ad IDs to Facebook to target health ads. BetterHelp, an online counseling service, agreed on March 2, 2023 to pay $7.8 million for refunds, for sharing email addresses, IP addresses and answers to its health questionnaire with Facebook, Snapchat, Criteo and Pinterest for advertising after promising to keep them private. Both are banned from sharing health data for advertising.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "For HIPAA covered entities, HHS's Office for Civil Rights warned in December 2022 (revised March 18, 2024) that tracking tools on their websites and apps can send PHI to vendors. On June 20, 2024, a federal court in Texas (American Hospital Association v. Becerra) vacated the part that said an IP address plus a visit to a public page about a specific health condition or provider is PHI. The ruling covered only that combination on public pages that need no login. The hospital association, which brought the case, reported on August 29, 2024 that HHS would not appeal. This matters for a company that also runs care services: data from a patient portal or a telehealth visit can still be PHI.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "Now the tools. A tracking pixel is a small piece of code from an ad or analytics company that runs in the visitor's browser and sends events (page views, clicks, form entries) with identifiers (cookies, IP address, device ID, hashed email) straight to that company. In an app the same job is done by an SDK, a vendor's code library built into the app. On a health site the page URL or title alone can name a condition. Server-side tagging, such as a Google Tag Manager server container, sends events first to a server you control, where you choose which fields go to each vendor; it does not decide whether you may send them. Google's consent mode has two settings: basic loads no Google tags until the visitor agrees, and advanced loads them with consent denied and still sends measurements without cookies, with full page URLs. Consent flags in event data record the visitor's choice for analytics, ads and Global Privacy Control (a browser signal that says do not sell or share my data) on every event, so each export can filter on them. Ad tech: fees, privacy signals and the Google case explains consent strings and Global Privacy Control.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "This is general information, not legal advice.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: why the job needs it",
    "p": "RVO Health runs consumer health brands such as Healthline, Medical News Today, Healthgrades and Optum Perks, a prescription savings service, and this Data Analyst role sits in the Optum Perks unit. The posting asks the analyst to set up tracking upstream and to tell engineers what tracking and data they need. Each of those choices decides what health data leaves the site, and to whom.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "RVO Health's privacy notice (last updated August 27, 2025) has its own section on consumer health data, lists pixels, tags, web beacons and cookies, and treats a Global Privacy Control signal as an opt-out of targeted advertising. For 2024 it reports 3,074,957 California requests to stop selling or sharing, browser signals included, against 5 requests to see data. At that scale, consent and opt-out flags are everyday data, not an edge case.",
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "The card expects the team interview to ask what tracking you would ask engineers for and how you would test it (inferred from the posting). Naming consent flags, rules for health pages and a tag audit in that answer shows you know where the legal risk sits.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: how it works, step by step",
    "ol": [
     "Sort each data flow by law. HIPAA covers a covered entity's or business associate's data, such as a telehealth visit; the FTC Act, the HBNR and state laws cover the rest.",
     "List every tag. For each pixel, SDK and server-side destination, write down which events and fields it sends (URL, page title, search terms, form fields, identifiers) and to whom. Check health pages in the browser's network panel.",
     "Mark health-sensitive pages and events: anything that names a condition, a medicine, a treatment or a search for care.",
     "Put consent on every event: the visitor's state for analytics, ads and Global Privacy Control at that moment. Exports to ad platforms filter on it.",
     "Strip on the server. In the server container, block health-sensitive events from ad destinations, or remove the URL path, title and search terms before they go.",
     "Report in aggregate. Show counts with small cells suppressed, and never build or upload ad audiences from visitors to condition pages.",
     "Test every release. Compare what the network panel shows with the tag plan, and alert when a new field or destination appears."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: a worked example, one week of events sent to ad platforms",
    "p": "A health site sends its events through a server container, which forwards them to ad platforms. It uses Google's consent mode in the advanced setting. The tag plan says no event from a condition page may reach an ad platform without ad consent. An analyst counts one week of the container's logs.",
    "tier": "less"
   },
   {
    "part": "deep",
    "table": {
     "head": [
      "Events forwarded to ad platforms",
      "Count",
      "Share"
     ],
     "rows": [
      [
       "All events",
       "1,200,000",
       "100 percent"
      ],
      [
       "From condition pages (the URL names a condition)",
       "300,000",
       "25 percent of all"
      ],
      [
       "From condition pages, with ad consent denied",
       "42,000",
       "14 percent of condition-page events"
      ],
      [
       "Of those, from visitors in Washington",
       "3,150",
       "7.5 percent of the 42,000"
      ]
     ]
    },
    "tier": "less"
   },
   {
    "part": "deep",
    "ol": [
     "300,000 / 1,200,000 = 25 percent: a quarter of what reaches ad platforms can reveal a health interest through the URL alone.",
     "42,000 / 300,000 = 14 percent of condition-page events went out with ad consent denied. They are advanced consent mode measurements: no cookies, but Google's own page says full page URLs are still collected.",
     "3,150 / 42,000 = 7.5 percent of those came from Washington, where MHMDA needs consent before consumer health data is shared, and where consumers can sue.",
     "The fix, in the server container: drop condition-page events when ad consent is denied, and remove the URL path and title from the rest before any ad destination. A general cookie banner rarely names the health data, the purpose and the recipients, as an MHMDA consent request must.",
     "The check: after the fix, 300,000 minus 42,000 = 258,000 condition-page events still go out, all with ad consent and none with a condition in the URL. Run the same three counts after every tag release."
    ],
    "tier": "less"
   },
   {
    "part": "deep",
    "p": "**Result:** 14 percent of condition-page events reached ad platforms without ad consent, and all 300,000 carried a condition in the URL. The fix is in the container and the consent setup, not in the privacy policy, and the same counts prove that it worked.",
    "tier": "less"
   },
   {
    "part": "deep",
    "h": "Deep dive: common mistakes",
    "ul": [
     "Letting a marketer add a pixel through the tag manager with no review, so a new tag sends condition-page URLs.",
     "Putting search terms or symptom-checker answers into event parameters or URL query strings.",
     "Treating hashed emails or ad IDs as anonymous.",
     "Building retargeting or lookalike audiences from visitors to condition pages.",
     "Checking consent once at page load but not storing it on each event, so later exports cannot filter."
    ],
    "tier": "less"
   }
  ],
  "check": [
   {
    "q": "What did GoodRx and BetterHelp do wrong, according to the FTC in 2023?",
    "a": "They sent users' health data to ad platforms such as Facebook after promising not to; GoodRx paid a $1.5 million penalty and BetterHelp $7.8 million."
   },
   {
    "q": "How do Washington's and Nevada's consumer health laws differ on geofences and lawsuits?",
    "a": "Washington bans geofences of 2,000 feet or less around in-person care and lets consumers sue; Nevada bans them within 1,750 feet and gives consumers no right to sue."
   },
   {
    "q": "In the one-week audit, 42,000 of 300,000 condition-page events reached ad platforms with ad consent denied. What share is that, and what is the fix?",
    "a": "14 percent. Drop condition-page events without ad consent in the server container, and strip the URL path and title from the rest."
   }
  ],
  "sources": [
   {
    "title": "Washington State Legislature: chapter 19.373 RCW, Washington My Health My Data Act (as of 2026-12-23)",
    "url": "https://app.leg.wa.gov/RCW/default.aspx?cite=19.373&full=true",
    "why": "Definitions (consumer health data, consent, geofence of 2,000 feet or less), consent to collect and to share, a signed authorization to sell that expires after one year, 45-day answers, the geofence ban, the HIPAA exemption and enforcement under the Consumer Protection Act"
   },
   {
    "title": "Washington State Office of the Attorney General: Protecting Washingtonians' personal health data and privacy (as of 2026-12-23)",
    "url": "https://www.atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy",
    "why": "Effective dates (2023-07-23 for the geofence ban, 2024-03-31 and 2024-06-30 for the rest), private lawsuits, and examples of what is and is not consumer health data"
   },
   {
    "title": "Nevada Legislature: NRS chapter 603A, sections 603A.400 to 603A.550 (as of 2026-12-23)",
    "url": "https://www.leg.state.nv.us/NRS/NRS-603A.html",
    "why": "Geofence ban within 1,750 feet of health care places; a deceptive trade practice with no private right of action"
   },
   {
    "title": "Nevada Legislature: SB 370 (2023), as enrolled (2023)",
    "url": "https://www.leg.state.nv.us/Session/82nd2023/Bills/SB/SB370_EN.pdf",
    "why": "The consumer health data sections apply from 2024-03-31"
   },
   {
    "title": "Connecticut Office of the Attorney General: The Connecticut Data Privacy Act (as of 2026-12-23)",
    "url": "https://portal.ct.gov/ag/sections/privacy/the-connecticut-data-privacy-act",
    "why": "Consent for consumer health data, no sale without consent, the geofence ban near mental, reproductive or sexual health facilities, consumer health data controllers covered regardless of size, enforcement by the Attorney General only"
   },
   {
    "title": "Code of Virginia: section 59.1-578 (as of 2026-12-23)",
    "url": "https://law.lis.virginia.gov/vacode/title59.1/chapter53/section59.1-578/",
    "why": "No processing of sensitive data, which includes a mental or physical health diagnosis (section 59.1-575), without consent"
   },
   {
    "title": "California Privacy Protection Agency: CCPA statute text (as of 2026-01-01)",
    "url": "https://cppa.ca.gov/pdf/20260101_ccpa_statute.pdf",
    "why": "Sensitive personal information includes personal information collected and analyzed about a consumer's health"
   },
   {
    "title": "Federal Register: Health Breach Notification Rule, final rule (published 2024-05-30, effective 2024-07-29)",
    "url": "https://www.federalregister.gov/documents/2024/05/30/2024-10855/health-breach-notification-rule",
    "why": "The dates of the 2024 update"
   },
   {
    "title": "FTC: FTC finalizes changes to the Health Breach Notification Rule (2024-04-26)",
    "url": "https://www.ftc.gov/news-events/news/press-releases/2024/04/ftc-finalizes-changes-health-breach-notification-rule",
    "why": "Unauthorized disclosures count as breaches; health apps are covered"
   },
   {
    "title": "eCFR: 16 CFR part 318, Health Breach Notification Rule (as of 2026-12-23)",
    "url": "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-318",
    "why": "Definitions; notice to each person within 60 calendar days; the FTC at the same time for 500 or more; the media for 500 or more in one state; a yearly log for fewer than 500"
   },
   {
    "title": "eCFR: 16 CFR 1.98, adjustment of civil monetary penalty amounts (as of 2026-12-23 (amounts of 2025-01-17))",
    "url": "https://www.ecfr.gov/current/title-16/chapter-I/subchapter-A/part-1/subpart-L/section-1.98",
    "why": "Up to $53,088 per violation of an FTC rule"
   },
   {
    "title": "FTC: enforcement action to bar GoodRx from sharing consumers' sensitive health info for advertising (2023-02-01)",
    "url": "https://www.ftc.gov/news-events/news/press-releases/2023/02/ftc-enforcement-action-bar-goodrx-sharing-consumers-sensitive-health-info-advertising",
    "why": "The first HBNR case: $1.5 million penalty, the data shared and the ban on sharing health data for advertising"
   },
   {
    "title": "FTC: FTC to ban BetterHelp from revealing consumers' data, including sensitive mental health information (2023-03-02)",
    "url": "https://www.ftc.gov/news-events/news/press-releases/2023/03/ftc-ban-betterhelp-revealing-consumers-data-including-sensitive-mental-health-information-facebook",
    "why": "$7.8 million for refunds, the data shared and the advertising ban"
   },
   {
    "title": "FTC Office of Technology: Lurking beneath the surface, hidden impacts of pixel tracking (2023-03-16)",
    "url": "https://www.ftc.gov/policy/advocacy-research/tech-at-ftc/2023/03/lurking-beneath-surface-hidden-impacts-pixel-tracking",
    "why": "What pixels can send, including form entries, and why hashing is not anonymization"
   },
   {
    "title": "govinfo: American Hospital Association v. Becerra, N.D. Tex. 4:23-cv-01110, memorandum opinion and order (2024-06-20)",
    "url": "https://www.govinfo.gov/app/details/USCOURTS-txnd-4_23-cv-01110",
    "why": "Vacated the guidance that an IP address plus a visit to a public page about a condition or provider is PHI; the ruling is limited to that combination"
   },
   {
    "title": "American Hospital Association (the plaintiff): HHS will not appeal the online tracking ruling (2024-08-29)",
    "url": "https://www.aha.org/news/headline/2024-08-29-hhs-will-not-appeal-aha-court-victory-online-tracking-case",
    "why": "The plaintiff's report that HHS dropped its appeal; HHS's own page refused automated access"
   },
   {
    "title": "Google Tag Platform: An introduction to server-side tagging (as of 2026-12-23)",
    "url": "https://developers.google.com/tag-platform/tag-manager/server-side/intro",
    "why": "The server container runs on a server you control, and you decide how the data is shaped and where it goes"
   },
   {
    "title": "Google Tag Platform: Consent mode overview (as of 2026-12-23)",
    "url": "https://developers.google.com/tag-platform/security/concepts/consent-mode",
    "why": "Basic mode sends nothing without consent; advanced mode sends measurements without cookies while consent is denied, and full page URLs are still collected"
   },
   {
    "title": "RVO Health: privacy notice (last updated 2025-08-27)",
    "url": "https://rvohealth.com/legal/privacy",
    "why": "A section on consumer health data; pixels, tags, web beacons and cookies; Global Privacy Control as an opt-out; the 2024 California request counts"
   },
   {
    "title": "Nevada Legislature: NRS chapter 598, deceptive trade practices (as of 2026-12-23)",
    "url": "https://www.leg.state.nv.us/NRS/NRS-598.html",
    "why": "State officials and district attorneys can bring the actions."
   }
  ]
 }
]);

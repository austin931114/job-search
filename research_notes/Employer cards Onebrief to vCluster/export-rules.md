# Export rules for a green card holder: the ITAR "U.S. person" and the EAR deemed export rule

Researched 2026-12-23. This closes the export-control check that the first-round notes left open (`onebrief.md` section 6 says the eCFR site blocked automated reading) and backs the statements in `shift5.md` and `torc-robotics.md`. It is a reading of the regulation text, not legal advice.

How the texts were read: the eCFR web pages sent automated readers to a bot check (unblock.federalregister.gov), which was not bypassed. The same official text was read through eCFR's renderer API, which is linked below. The Federal Register document was read through the Federal Register API, and the BIS FAQ as its PDF. DDTC pages were not read, because the regulation text answered the question.

## 1. Does a lawful permanent resident count as a "U.S. person" under the ITAR (22 CFR 120.62)?

### Takeaway
Yes. The ITAR's definition of "U.S. person" begins with lawful permanent residents, and its definition of "foreign person" excludes them. A green card holder stands where a citizen stands under the ITAR.

### Cited Findings
- 22 CFR 120.62, verbatim: "U.S. person means a person who is a lawful permanent resident as defined by 8 U.S.C. 1101(a)(20) or who is a protected individual as defined by 8 U.S.C. 1324b(a)(3). It also means any corporation, business association, partnership, society, trust, or any other entity, organization, or group that is incorporated to do business in the United States. It also includes any governmental (Federal, state, or local) entity. It does not include any foreign person as defined in § 120.63." (as of 2026-12-23; [eCFR 22 CFR 120.62](https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-22?part=120&section=120.62)).
- 22 CFR 120.63, verbatim, opening sentence: "Foreign person means any natural person who is not a lawful permanent resident as defined by 8 U.S.C. 1101(a)(20) or who is not a protected individual as defined by 8 U.S.C. 1324b(a)(3)." (as of 2026-12-23; [eCFR 22 CFR 120.63](https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-22?chapter=I&subchapter=M&part=120&subpart=C&section=120.63)).
- Both sections cite 87 FR 16411 as their source, the March 2022 rule that reorganized ITAR part 120 (as of 2026-12-23; [eCFR 22 CFR 120.62](https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-22?part=120&section=120.62); [Federal Register citation 87 FR 16411](https://www.federalregister.gov/citation/87-FR-16411)).

### Inferences
- U.S. citizens are not named in 120.62. They are U.S. persons because 120.63 makes only natural persons who are neither lawful permanent residents nor protected individuals foreign persons (inference from the two texts).
- The card wording "A green card holder counts as a U.S. person under ITAR" in `shift5.md` is correct. It cites Cornell LII, and the official eCFR text matches it.

### Gaps
- 22 CFR 120.50 (what counts as an export under the ITAR) was not read. The conclusion rests on the two definitions only.
- 8 U.S.C. 1101(a)(20), the statute that defines lawful permanent residence, was not read.

## 2. Is a green card holder subject to the EAR's deemed export rule?

### Takeaway
No. A deemed export is a release of controlled technology or source code to a "foreign person" in the United States. The EAR's definition of "foreign person" excludes lawful permanent residents, and BIS's own FAQ says the deemed export rules do not apply to permanent residents. The "most recent country of citizenship" rule (Taiwan, for this candidate) matters only for foreign persons, so it does not reach a green card holder.

### Cited Findings
- 15 CFR 734.13(a)(2): an export includes "Releasing or otherwise transferring 'technology' or source code (but not object code) to a foreign person in the United States (a 'deemed export')". 734.13(b): "Any release in the United States of 'technology' or source code to a foreign person is a deemed export to the foreign person's most recent country of citizenship or permanent residency." Source note: 81 FR 35603, June 3, 2016 (as of 2026-12-23; [eCFR 15 CFR 734.13](https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-15?subtitle=B&chapter=VII&subchapter=C&part=734&section=734.13)).
- 15 CFR 772.1, "Foreign person": "Any natural person who is not a lawful permanent resident of the United States, citizen of the United States, or any other protected individual as defined by 8 U.S.C. 1324b(a)(3)." The same entry says the term is synonymous with "foreign national" in the EAR and with "foreign person" in the ITAR, but it still points to the old ITAR section number, 22 CFR 120.16, which became 120.63 in 2022 (as of 2026-12-23; [eCFR 15 CFR 772.1](https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-15?subtitle=B&chapter=VII&subchapter=C&part=772&section=772.1)).
- 15 CFR 772.1, "U.S. Person", for a list of named EAR sections (such as 744.6 and 744.10 to 744.14): "Any individual who is a citizen of the United States, a permanent resident alien of the United States, or a protected individual as defined by 8 U.S.C. 1324b(a)(3)" (as of 2026-12-23; same eCFR source).
- BIS Deemed Export FAQs, answer A.5: "Any foreign national is subject to the deemed export regulations except a foreign national who (1) is granted permanent residence, as demonstrated by the issuance of a permanent resident visa (i.e., Green Card); or (2) is granted U.S. citizenship; or (3) is granted status as a protected person under 8 U.S.C. 1324b(a)(3)." Answer A.6: "if the individual is a naturalized citizen or permanent resident of the United States, the deemed export regulations do not apply." The PDF is marked "Published Date: Prior to 2013, Last Updated: Prior to 2013" (older source, kept because its answer matches the current 772.1 text; [BIS Deemed Export FAQs](https://www.bis.gov/media/documents/deemed-exports-faqs.pdf), read 2026-12-23).
- BIS's current deemed exports page: "A deemed export refers to the sharing or release of controlled technology or source code to a foreign person", and it points to EAR 734.13 to 734.15 (as of 2026-12-23; [BIS, Deemed Exports](https://www.bis.gov/learn-support/deemed-exports)).

### Inferences
- An employer that shares EAR-controlled technology or source code with this candidate needs no deemed export license on account of the candidate's Taiwan citizenship, as long as the candidate is a permanent resident (inference from 734.13 and 772.1, matching BIS FAQ A.6).
- Some employers still ask about citizenship for screening against sanctions or for customer contracts. That is a company policy question, not the deemed export rule (inference).

### Gaps
- 734.20 (deemed reexports) was not read. It governs releases abroad, not in the United States.

## 3. Did either rule change in 2025 or 2026?

### Takeaway
No change to these definitions was found. eCFR shows 772.1 was amended on 2026-12-21 by the Combined Space Reform interim final rule, but the changes concern space items and the definition of "United States", not "foreign person". In that rule, BIS considered and declined requests to change deemed export licensing.

### Cited Findings
- 772.1 lists "91 FR 84344, Dec. 21, 2026" among its amendments (as of 2026-12-23; [eCFR 15 CFR 772.1](https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-15?subtitle=B&chapter=VII&subchapter=C&part=772&section=772.1)).
- That page is Federal Register document 2026-25903, "Export Administration Regulations: Combined Space Reform (CSR)". Its dates line: "This rule is effective June 1, 2027, except for amendatory instruction 1, which is effective December 21, 2026." Comments are due by February 19, 2027 (as of 2026-12-21; [Federal Register 2026-25903](https://www.federalregister.gov/documents/2026/12/21/2026-25903/export-administration-regulations-combined-space-reform-csr)).
- In the rule's discussion, "Topic 9: License Requirements for Deemed Exports", commenters asked BIS to ease deemed export licensing for foreign national employees of U.S. companies. BIS replied that allowing the same exclusions for deemed exports as for deemed reexports "is not warranted" (as of 2026-12-21; same source).
- A text search of the rule found no mention of "permanent resident". Its mentions of 772.1 concern the definition of "United States" and of "specially designed" (as of 2026-12-23; full text of the same document, searched in this session).

### Inferences
- The answers in sections 1 and 2 hold as of December 2026.

### Gaps
- None for this question.

## 4. What export rules do not settle: security clearances

### Takeaway
Being a U.S. person for export control does not make someone eligible for a security clearance. Under the NISPOM rule, contractors must try to keep non-U.S. citizens out of duties that may need classified access. A Limited Access Authorization is possible only in rare cases, and it never covers Top Secret or intelligence information. So "export rules are no barrier" and "cannot hold a clearance" are both true for this candidate.

### Cited Findings
- 32 CFR 117.10(k)(1): "Contractors must make every effort to ensure that non-U.S. citizens are not employed in duties that may require access to classified information." A Limited Access Authorization (LAA) may be granted "in those rare circumstances where a non-U.S. citizen possesses unique or unusual skills or expertise that is urgently needed to support a specific USG contract involving access to specified classified information, and a cleared or clearable U.S. citizen is not readily available." 117.10(k)(2): an LAA is not valid for TOP SECRET information, RD or FRD, COMSEC information or intelligence information, among others (as of 2026-12-23; [eCFR 32 CFR 117.10](https://www.ecfr.gov/api/renderer/v1/content/enhanced/current/title-32?subtitle=A&chapter=I&subchapter=D&part=117&section=117.10)).
- 32 CFR 117.10(l): "Non-U.S. citizens are not eligible for access to classified information on a temporary basis." (as of 2026-12-23; same source).

### Inferences
- For Onebrief, which plans to run Battle Road on SIPR and JWICS (`onebrief.md` section 6), work inside classified deployments is effectively closed to this candidate. The BI analyst job works on internal business data, which normally needs no clearance (inference, as in round 1).

### Gaps
- None for this question.

## 5. What this changes in the cards

### Takeaway
The cards can now state the export position as fact instead of a hedge. Onebrief's open check is answered; Shift5's wording is confirmed from eCFR; Torc's export question is about sanctioned places, which do not include Taiwan, and the deemed export rule would not reach a green card holder anyway. Tevora and Woolpert postings have no export wording.

### Cited Findings
- Onebrief: "Export rules often treat green card holders as US persons, but this run could not check that" (as of 2026-12-23; `onebrief.md` section 6, Inferences).
- Shift5: "A green card holder counts as a 'U.S. person' under ITAR" (as of 2026-12-23; `shift5.md` section 6).
- Torc Robotics: the application asks whether the applicant is a citizen, national or resident of Cuba, Iran, North Korea, Syria or the Crimea, Donetsk and Luhansk regions, and says such citizenship or residency "will not automatically disqualify you" (as of 2026-12-23; `torc-robotics.md` section 8, from the [Torc posting](https://job-boards.greenhouse.io/torcrobotics/jobs/8924000002)).
- Tevora: none of its 21 postings mentions U.S. citizenship, a clearance, a U.S. person rule or a background investigation (as of 2026-12-23; `tevora.md` section 8, from the [Lever postings API](https://api.lever.co/v0/postings/tevora?mode=json)).
- Woolpert: "The posting has no citizenship or clearance line" (as of 2026-12-23; `woolpert.md` section 6).

### Inferences
- Suggested wording for the cards: "A green card holder is a U.S. person under the ITAR (22 CFR 120.62) and is not a foreign person under the EAR (15 CFR 772.1), so the deemed export rule does not apply (BIS FAQ A.6). Clearances are separate: the NISPOM keeps non-citizens out of classified work except for rare Limited Access Authorizations (32 CFR 117.10(k))."
- If a recruiter asks, an honest short answer: "I am a permanent resident, so I am a U.S. person for export control. I cannot hold a security clearance. Does any part of this job need classified access?"

### Gaps
- The first-round cards were not edited; the card writer should carry this wording over.

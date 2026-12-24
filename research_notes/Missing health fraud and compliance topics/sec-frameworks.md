# sec-frameworks: working note (2026-12-23)

Key `sec-frameworks`, subject `sec-frameworks` ("Security frameworks in depth: PCI DSS, HITRUST, CMMC and FedRAMP"). The draft is `scratchpad/drafts/sec-frameworks.json` in the coordinator's session folder. Question ids ghr-79 to ghr-92.

## What the draft holds

| Section id | Title | Tags |
| --- | --- | --- |
| ghr-pci-dss | PCI DSS for a security assessor's project manager | pm More important, support Less important |
| ghr-hitrust | HITRUST certification: the CSF, e1, i1 and r2 | devops More important, pm Less important |
| ghr-cmmc | CMMC in depth: levels, assessments, scores and assessors | pm More important, solutions Less important |
| ghr-fedramp | FedRAMP and a government client's data | solutions More important, pm Less important |
| ghr-audit-evidence | Audit evidence from cloud work: what passes and fails | devops More important, pm Less important |

Questions: ghr-79 to ghr-81 (PCI), ghr-82 to ghr-84 (HITRUST), ghr-85 to ghr-87 (CMMC), ghr-88 and ghr-89 (FedRAMP), ghr-90 to ghr-92 (audit evidence).

Terms added (none of them existed): pci-dss, cardholder-data-environment, saq, qsa, roc-aoc (one card for both), customized-approach, hitrust-csf, hitrust-r2, cmmc-levels, poam, cui, authorization-boundary, fedramp-20x, audit-population-sample. Not added because they exist: `cmmc` (its match words already include C3PAO, and its `vs` line explains a C3PAO), `fedramp`, `audit-log`, `change-request`, `us-person`, `itar`. The match word ROC is left out on purpose: the site's `roc-auc` term and ML texts use ROC for the ROC curve, so the PCI card matches only "Report on Compliance", "Attestation of Compliance" and "PCI AOC".

## Sources read

Every fact in the draft comes from one of these. Dates are the publication date, then the date read.

PCI DSS
- https://blog.pcisecuritystandards.org/just-published-pci-dss-v4-0-1 (2024-06-11, read 2026-12-23): v4.0.1 is a limited revision with no added or deleted requirements; v4.0 retired on 2024-12-31; the 2025-03-31 date stayed.
- https://blog.pcisecuritystandards.org/now-is-the-time-for-organizations-to-adopt-the-future-dated-requirements-of-pci-dss-v4-x (2024-08-20): 51 of the 64 new requirements became effective on 2025-03-31.
- https://blog.pcisecuritystandards.org/pci-dss-v4-0-compensating-controls-vs-customized-approach (2022-07-18): compensating controls need a documented technical or business constraint; the customized approach meets the stated objective; compensating controls are not an option with the customized approach; targeted risk analysis.
- https://listings.pcisecuritystandards.org/documents/PCI-DSS-v4-0-SAQ-D-Merchant.pdf (April 2022): the six goals and 12 requirements; the wording and frequency of 6.3.3 (critical patches within one month), 7.2.4 (account reviews every six months), 8.4.2 (MFA into the CDE), 10.5.1 (logs 12 months, 3 at hand), 11.3.1 and 11.3.2 (scans every three months, external by an ASV), 11.4.2 and 11.4.3 (penetration tests every 12 months), 11.4.5 (segmentation tests every 12 months), 12.5.2 (scope confirmed every 12 months), 12.10.2 (incident plan tested every 12 months); the list of items that were best practice until 2025-03-31.
- https://listings.pcisecuritystandards.org/documents/PCI-DSS-v4-0-SAQ-A.pdf (April 2022): who SAQ A is for, the completion steps (SAQ, AOC and scan reports to the brands and acquirers), the testing methods, the compensating control worksheet, and "SAQs cannot be used to document use of the Customized Approach".
- https://www.pcisecuritystandards.org/glossary/ (read 2026-12-23): CDE, segmentation, ROC, AOC, SAQ, QSA, ASV.
- https://listings.pcisecuritystandards.org/documents/Tokenization_Guidelines_Info_Supplement.pdf (August 2011): tokens can reduce scope; the token system, vault and de-tokenization stay in scope.
- https://caribbean.visa.com/run-your-business/small-business/information-security/compliance-validation.html (read 2026-12-23): Visa merchant levels 1 to 4 and service provider levels 1 and 2 with what each files. The US Visa page redirected to a page without the level tables, so the Caribbean page is the one used. The levels are Visa's global thresholds; the draft says other brands set their own.

HITRUST
- https://hitrustalliance.net/assessments-and-certifications (read 2026-12-23): e1 "43 foundational security controls" and i1 "182 control requirements", each valid one year; r2 valid two years; NIST CSF certification as an r2 add-on; AI Security certification on its own or paired.
- https://hitrustalliance.net/assessments-and-certifications/r2 (read 2026-12-23): r2 tailored to the risk profile, valid two years, interim assessment after one year.
- https://hitrustalliance.net/hitrust-framework (read 2026-12-23): CSF v11.9 documents are the newest linked; the page says both "60+" and "over 70" harmonized sources, so the draft says "more than 60".
- https://hitrustalliance.net/hubfs/Website/PDF%20Downloads/Final%20-%20HITRUST%20Assessment%20Handbook%20v1.2.pdf (file created 2026-01-13, read 2026-12-23): the e1, i1 and r2 comparison table (90-day fieldwork, carve-outs allowed for e1 and i1 only, interim for r2 only, NIST CSF certification for r2 only); independence (3.3); interim window, the 90 days before the first anniversary (5.5); 90-day control and 60-day policy incubation (11.2.8 to 11.2.10); evidence rules (11.3.1 lead sheet with population size, date range and sample size; 11.3.5 inquiry alone is not enough; 11.3.8 and 11.3.12 dates; 11.3.9 final policies; 11.3.17 to 11.3.23 evidence from compliance platforms); population and sampling (11.4.6 to 11.4.20, including the 90, 180 and 365 day timing rule and automated control testing); inheritance (12.2, including CSP to tenant and expired assessments not inheritable); CAP criteria (13.9.2, the 71 line); QA re-performance (14.1); domain pass marks of 83 and 62 (15.1.2, A-15).
- https://hitrustalliance.net/hubfs/FY25%20-%202025%20Trust%20Report/2025%20Trust%20Report.pdf (February 2025, read 2026-12-23): in 2024, 69% of r2, 67% of i1 and 60% of e1 validated assessments used inheritance; over 250 automated quality checks; 99.41% breach-free in 2024.
- https://hitrustalliance.net/press-releases/the-cybersecurity-trust-crisis-why-99.62-of-hitrust-certified-environments-stay-breach-free-while-third-party-risk-and-exploits-surge (2026-04-07): 99.62% of certified environments did not report a breach in 2025.
- https://blog.therapynotes.com/therapynotes-achieves-hitrust-ai-security-certification-for-therapyfuel (2026-04-23): AI Security certification for TherapyFuel, "separate from our existing HITRUST Certification for the TherapyNotes platform". The post does not say which assessment type the platform holds, so the draft does not either.

CMMC
- https://dodcio.defense.gov/CMMC/About/ (read 2026-12-23 in the built-in browser; the site refuses automated fetches): the July 13, 2026 suspension of Phase II, "paused in Phase 1 and may only require self-assessments at two levels", the reform task force, NIST SP 800-171 Rev 2 enforced through self-assessments and select government-led assessments, DFARS 252.204-7012 still applies, level rules (Level 1 yearly, no POA&M; Level 2 every three years, POA&M closed within 180 days; status lapses without the yearly affirmation).
- 32 CFR part 170, eCFR text as of 2026-12-01 (every section dated 2024-12-16, no amendments): https://www.ecfr.gov/current/title-32/part-170. Used for 170.3(e) phases, 170.8(b)(17)(G) the 3-year consulting bar, 170.9 C3PAO duties (Tier 3 investigation, the DoD-set equivalent, FOCI, team of a Lead CCA and at least one more CCA, QA by a CCA outside the team, ISO/IEC 17020 within 27 months, records for 6 years), 170.11 CCA and 170.13 CCP rules, 170.14 to 170.18 levels, 170.21 POA&M rules, 170.24 scoring (5, 3 and 1 point lists, partial MFA and encryption, final evidence only). The rule text contains no citizenship test; "citizen" and "foreign national" do not appear in it.
- https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-240/2026-O0025_Rev3_TAB_A_Deviation_Memo.pdf (2026-09-03, read 2026-12-23): Class Deviation 2026-O0025, Revision 3, supersedes Revision 2 of 2026-07-16; contracting officers remove or revise CMMC requirements in new and existing solicitations and contracts under the DoD CIO memo of 2026-07-13; Level 1 (Self) or Level 2 (Self) may be required; existing contracts lose the requirements before the next option or at the next scheduled administrative change; in effect until rescinded; FCI definition and statuses in its DFARS 240.371 text.
- https://www.federalregister.gov/documents/2024/10/15/2024-22905/cybersecurity-maturity-model-certification-cmmc-program (89 FR 83092, published 2024-10-15, effective 2024-12-16).
- https://www.federalregister.gov/documents/2025/09/10/2025-17359/defense-federal-acquisition-regulation-supplement-assessing-contractor-implementation-of (90 FR 43560, published 2025-09-10, effective 2025-11-10).
- Federal Register API search for CMMC documents since 2026-01-01 (run 2026-12-23): no notice of the suspension in the Federal Register; only the 2026 unified agenda (2026-08-14) and the FAR overhaul proposal (2026-06-23) mention CMMC.
- https://www.ecfr.gov/current/title-32/section-2002.4 (text as of 2026-12-01): the CUI definition.
- https://cyberab.org/ (read 2026-12-23): the CMMC Accreditation Body and its Marketplace. It shows no counts and no statement on the pause.
- Secondary, used only to understand the timeline, not as the source of any fact: a Hunton law firm note of 2026-11-10 (no end date for the pause) and a McGuireWoods note of 2026-07-14 (task force report due mid-September 2026). A web search found no announced task force result as of December 2026.

FedRAMP
- https://www.fedramp.gov/2026/definitions/ (read 2026-12-23): federal customer data and what it leaves out (account information, service metadata, analytics, telemetry), with the note that agency agreements may require more; cloud service offering; Minimum Assessment Scope; FedRAMP Certified.
- https://www.fedramp.gov/2026/reference/minimum-assessment-scope/ (read 2026-12-23): resources likely to handle federal customer data make up the offering; metadata and information flows included; third-party resources documented with a justification.
- https://www.fedramp.gov/2026-12-09-fedramp-at-15/ (2026-12-09): 20x launched March 2025; first full 20x Class C in October 2026; Class D and Class G pilots in January 2027; agencies remain responsible for authorizing their use; the Board no longer issues P-ATOs.
- https://www.fedramp.gov/brand/fedramp-marketplace/marketplace-designations/ (read 2026-12-23): FedRAMP Certified (Rev5, review of filed paperwork) against FedRAMP Validated (20x); Classes A to D and their levels. The notice of 2026-02-25 (https://www.fedramp.gov/notices/0004/) plans one label for both paths, FedRAMP Certified, under the 2026 rules, so use that one.
- https://fedramp.gov/2026/providers/start/path/ (read 2026-12-23): 20x Classes A to C on the Program path, Class D in 2027.
- https://www.fedramp.gov/2026/reference/fedramp-certification/ (changelog to 2026-12-03): Class A accepts recent Rev5, SOC 2 Type II or GovRAMP; agency path needs an agency sponsor.
- https://www.fedramp.gov/rfcs/0037/ (read 2026-12-23): the proposed end of FedRAMP Tailored LI-SaaS, with a move to other paths by 2028-01-01. A proposal, so the draft says so.
- https://www.ecfr.gov/current/title-48/section-252.239-7010 (text as of 2026-12-01): DoD cloud contracts keep government data in the US or outlying areas unless the contracting officer gives written notice; no access, use or disclosure unless the contract authorizes it.
- https://www.acquisition.gov/tar/1239.7203-dot-fedramp-specific-requirements. (the address ends in a period; read 2026-12-23): DOT cloud support staff must be US persons with a NACI or higher investigation and DOT background checks.
- Not used: the FedRAMP help center article on personnel screening (refused, then gone), and a cloud provider's page about its FedRAMP High support staff (secondary).

Audit evidence
- eCFR 45 CFR 164.308, 164.312 and 164.316, text as of 2026-12-01: activity review (required), data backup plan (required), contingency plan testing (addressable), audit controls, 6-year documentation retention.
- https://www.hhs.gov/hipaa/for-professionals/security/hipaa-security-rule-nprm/factsheet/index.html (last reviewed 2024-12-27, read 2026-12-23 in the built-in browser): the proposed changes and "While the Department is undertaking this rulemaking, the current Security Rule remains in effect."
- Federal Register API for RIN 0945-AA22 (run 2026-12-23): only the proposed rule of 2025-01-06 (90 FR 898); no final rule.
- https://www.reginfo.gov/public/do/eAgendaViewRule?pubId=202510&RIN=0945-AA22 (read 2026-12-23): the newest agenda entry for the rule lists it under Long-Term Actions with the final action planned for July 2027.
- https://csrc.nist.gov/pubs/sp/800/53/a/r5/final and the PDF (January 2022; release 5.2.0 on 2025-08-27): examine, interview and test, with depth and coverage.
- https://csrc.nist.gov/pubs/sp/800/66/r2/final (2024-02-14): the NIST guide to the Security Rule and its mappings to NIST CSF and SP 800-53 Rev 5.
- https://pcaobus.org/oversight/standards/auditing-standards/details/AS1105 (read 2026-12-23): paragraph .10, test the accuracy and completeness of information produced by the company.
- https://docs.aws.amazon.com/audit-manager/latest/userguide/audit-manager-availability-change.html (read 2026-12-23): Audit Manager in maintenance mode, no setup in new accounts from 2026-04-30, AWS Config conformance packs suggested, packs hold only technical controls.
- https://docs.aws.amazon.com/config/latest/developerguide/operational-best-practices-for-hipaa_security.html (read 2026-12-23): sample Security Rule to Config rule mappings and the disclaimer that packs do not ensure compliance.
- https://learn.microsoft.com/en-us/azure/governance/policy/samples/hipaa-hitrust (updated 2026-10-28): the HITRUST/HIPAA built-in initiative; "compliance in Azure Policy is only a partial view".

## Why each tag

Sections
- ghr-pci-dss: pm More important because the Tevora card (#95, Applied) lists the hiring manager round as More important and, among its likely questions [inferred from the posting], what you know about PCI DSS or SOC 2; Tevora sells PCI assessments. support Less important because Spreedly (#56, Applied) is PCI Level 1 and built on tokens, but no round is known to test PCI scope, as the brief says.
- ghr-hitrust: devops More important because the TherapyNotes card (#91, Applied) has a More important HR screen that asks what you know about the company, names HITRUST as the best why-us fact, and lists a question to ask about restore tests under HITRUST audits. pm Less important: Tevora sells HITRUST and HIPAA assessments, but no round is known to test them.
- ghr-cmmc: pm More important because the Tevora card's 15-minute version (More important), biggest risk and questions to ask all turn on CMMC Level 2 and the C3PAO staff rule. solutions Less important: Exiger (#80) serves 80+ government and defense organizations and `ind-sec` marks CMMC for Exiger, but the posting is commercial and no round is known to test CMMC depth.
- ghr-fedramp: solutions More important because the Exiger card's phone screen (More important) probes industry knowledge, Exiger is FedRAMP authorized, and the card lists "what government cloud rules such as FedRAMP mean for data access" as missing. pm Less important: Tevora sells FedRAMP assessments; no round known to test them.
- ghr-audit-evidence: devops More important because the TherapyNotes manager or panel round (More important) is likely to ask how you know backups work and about patching [inferred from the posting], and the card lists audit evidence for HIPAA and HITRUST as missing. pm Less important, not More important: the Tevora card's practice plan with evidence requests is [inferred from the posting], and the written exercise it belongs to is itself tagged Less important in the card.

Questions and terms carry the tag of their section for the same role, with these exceptions: ghr-80, ghr-81, ghr-85 and ghr-87 are pm only, since they test assessor-side detail (Visa levels, the customized approach, POA&M rules, the consulting bar) that a support engineer at Spreedly or an Exiger TAM would not be asked; the customized-approach term is pm Less important because it is beyond what a PM interview asks; poam is pm More important (CMMC scoring); fedramp-20x is Less important for both roles because the data access rules, not the path names, are what the Exiger card asks about.

Nothing is tagged Can skip: no source shows a round that leaves these topics out.

## What I left out, and why

- The full PCI DSS v4.0.1 standard and the QSA Program Guide: the PCI SSC document library asks the reader to accept a license agreement before download, and I did not accept it. Requirement wording comes from SAQ D and SAQ A v4.0 (April 2022) plus the v4.0.1 blog, which says no requirement was added or removed. The SAQ v4.0.1 revisions were not read.
- The 2025 payment page rules (6.4.3 and 11.6.1) and the January 2025 SAQ A change: already in `ind-fin` and the `payments` quiz, so the PCI section links there.
- Mastercard, American Express and Discover levels: only Visa's were read; the draft says the other brands set their own.
- SAQ types other than A and D, PIN, P2PE and 3DS standards: not asked for by any card.
- HITRUST maturity level weights and minimum sample sizes: the handbook's tables did not extract as text, so the draft gives no weights and no sample sizes. The worked example uses only the documented domain average rule.
- HITRUST bridge assessments, rapid recertification and AI Risk Management: not needed for the cards.
- CMMC: external service provider rules beyond the FedRAMP Moderate rule for cloud services holding CUI, the details of the DFARS clause text, the reform task force (no result announced as of December 2026), and the Cyber AB's own application steps.
- FedRAMP: classes, costs, counts and the 2027 deadlines are already in `ind-sec` and the `fedramp` term; continuous monitoring details; the DoD cloud impact levels (IL2 to IL6) in the Cloud Computing SRG, which DFARS 252.239-7010 cites but which I did not read.
- Audit evidence: SOX IT general controls and SOC 1 and SOC 2 reports belong to the `audit-controls` writer; the draft links its section titles "SOX IT general controls: what auditors test" and "SOC reports: SOC 1, SOC 2, Type I and Type II". Vendor compliance tools are named only where AWS names them; no product was evaluated. Azure Activity Log retention was not checked, so the draft does not state it.
- Privacy laws: another writer's.

## Existing site texts: what I checked

- `ind-sec`, industry#sec-rules, CMMC row: "Phase 2 suspended July 13, 2026, with no end date announced as of November 10". Confirmed correct as of 2026-12-23 by the DoD CIO CMMC page and Class Deviation 2026-O0025, Revision 3. The pause is not wrong. A sharper wording, if the coordinator wants one: the DoD CIO page now says the program is "paused in Phase 1" and contracts "may only require self-assessments at two levels"; the deviation tells contracting officers to remove or revise CMMC requirements in new and existing contracts.
- `ind-sec` next question "Is CMMC in force?" and the `cmmc` term ("as of November 10, 2026, Phase 2 was still paused"): still true on 2026-12-23.
- `ind-sec` FedRAMP row (92 new certifications in fiscal 2026, 26 on 20x, 570+ offerings): matches FedRAMP at 15 (2026-12-09).
- `ind-health`, industry#hc-rules, the proposed Security Rule: matches the HHS fact sheet and the agenda (final action planned for July 2027). Two small nuances, not errors: the agenda lists the rule under Long-Term Actions; and the proposal asks for written procedures to restore certain systems and data within 72 hours, which the site words as "restoring critical systems within 72 hours".
- `fedramp` term, field `more`: "Class A, can take under two months and under $10,000 if you already have a SOC 2 Type 2 report. Classes B and C take 3 to 12 months and about $100,000 to $200,000." I did not find these times and costs in the FedRAMP pages I read (definitions, certification rules, path, designations, FedRAMP at 15). Not marked wrong; worth checking against its own source. (Checked on 2026-12-24: https://www.fedramp.gov/20x/ gives all of them. The card now names that page.)
- No errors found in the texts I read.

## Numbers checked with node

Visa: 380,000 times 12 is 4,560,000 (Level 2); the four example clients fall in Levels 3, 2, 1 and service provider Level 1. HITRUST: (100 + 75 + 70 + 45 + 30) / 5 = 64 and (100 + 75 + 40 + 45 + 30) / 5 = 58; (90 + 80 + 50 + 30) / 4 = 62.5 and (90 + 70 + 50 + 30) / 4 = 60. CMMC: 110 minus 8 is 102 (0.927), 105 after the MFA fix (0.955), 110 minus 6 is 104 in ghr-85, 0.8 times 110 is 88, 0.8 times 24 is 19.2. HITRUST population dates for fieldwork on 2027-03-01: 45, 92, 89 and 181 days; the 92-day window ends 60 days before fieldwork; February 1, 2026 and January 1, 2025 start more than a year before. Audit example: January 1 to June 30, 2026 is 181 days; 25 of 240 is 10.4%; 2:00 to 3:10 PM is 70 minutes against a 240-minute target.

## Open points

- The `audit-controls` and `sec-frameworks` subjects do not exist yet; the draft's links to them assume the coordinator creates them with those ids.
- The Tevora card's open question stays open: 32 CFR 170.9 does not define who is "participating" in the Level 2 assessment process, so whether a PM needs the Tier 3 investigation is for the employer to answer.

# 51. Healthcare, fraud and compliance topics the employer cards found missing (2026-12-23)

## In short

**Question.** The employer cards in `career-data/interview-prep/` list, for each job the owner applied to, what the study site does not cover yet ("Missing from the site"). Their three indexes group those gaps. Six groups are about healthcare, fraud and compliance: healthcare data and claims, identity and fraud checks in a financial product, fraud score evaluation, control audits (SOX and SOC reports), security compliance frameworks, and data privacy beyond HIPAA. What does each open application need, and what should the site add?

**Answer.** Nine new subjects with 28 study guide sections, 82 quiz questions and 120 term cards. Healthcare data and claims came first, with 11 sections for 9 open applications: record exchange and rejected claims, Medicare claims and the Common Working File, drug claims, PBMs and payment integrity, employer plans, discount cards, networks, HSAs and nursing home data. Then identity fraud and fraud score evaluation (6 sections for 5 applications), audits and the records rules for messages (4 sections), security frameworks (5 sections) and privacy beyond HIPAA (2 sections). Every section gives the spoken answer first, then key points, who asks it, follow-ups, traps and a deep dive with a worked example whose numbers were recomputed. Of the 28 sections, 24 are More important for at least one role, and 4 are Less important for every role (What a pharmacy benefit manager (PBM) does; Health savings accounts; SOC reports; Audit data basics). The new subjects sit on 25 study sheet entries of the job families whose open applications need them.

**Where it is.** The sections are in `site/data/guide/gaps-health-risk.js`, the quiz questions in `site/data/q/gaps-health-risk.js` and the term cards in `site/data/t/gaps-health-risk.js`. Nine new subjects in the group Business knowledge show them: `hc-exchange` (Health record exchange and rejected claims), `hc-payment` (Medicare claims, drug claims and payment checks), `hc-plans` (Health plans, networks and the numbers behind them), `id-fraud` (Identity fraud and verification checks), `fraud-score` (Fraud score evaluation and retro studies), `audit-controls` (SOX controls, SOC reports and audit data), `fin-records` (Recordkeeping rules for messages at financial firms), `sec-frameworks` (Security frameworks: PCI DSS, HITRUST, CMMC and FedRAMP), `privacy-laws` (Privacy laws beyond HIPAA). The working notes of each writer, with every source and the reason for each tag, are in [`research_notes/Missing health fraud and compliance topics/`](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Missing%20health%20fraud%20and%20compliance%20topics).

## Inputs

- **The gaps.** `career-data/interview-prep/index-acquia-to-ellkay.md` items 1 (C-CDA and clearinghouse rejects only), 7 and 13; `index-elevenlabs-to-oddball.md` items 2 and 6; `index-onebrief-to-vcluster.md`, the groups "US healthcare business details", "Identity fraud and verification in depth", "Security compliance frameworks in depth", "Fraud score evaluation and retro studies" and "Data privacy beyond HIPAA". Each item names the cards it comes from, and each card's own list says what the site already has.
- **What the site already had.** The subjects `health` (HIPAA, HL7 and FHIR, PHI in tickets), `ind-health` (who pays whom, the claim flow, MLR and PMPM, employer plans in one table, PBMs and discount cards in one paragraph, MDS and PDPM in one row, the 2027 deadlines), `ind-fin` (KYC and CIP, synthetic identity, account takeover, first-party fraud, scoring as of the application date), `credit` (score cutoffs and a review band), `ind-sec` (SOC 2, ISO 27001, FedRAMP, CMMC and its 2026 status, C3PAO), `design-access` (SOC 2 Type 1 against Type 2) and `ind-saas` (GDPR and data processing agreements from a vendor's side). The new texts link to these and do not explain them again.
- **The tracker.** `career-data/data/applications.md` on 2026-12-23. An application counts when its status is Applied, Assessment or Interview and its posting is still open. Two postings had closed according to their cards (HTTP 404 on 2026-12-23): Optum, Associate AI/ML Engineer (#47), and Fieldguide, Implementation Analyst (#37). Their items were still written, tagged Less important.

## The six topics, ranked by open applications

| Rank | Topic | Open applications that need it | Count |
|---|---|---|---|
| 1 | Healthcare data and claims | Canvas Medical #101, Oddball #130, Machinify #128, Evio #49 and #186, Solera Health #170, Quest Analytics #200, RVO Health #50, PointClickCare #157 | 9 (8 employers) |
| 2 | Identity and fraud checks | Affirm #87, BJAK #62, SentiLink #135, Socure #77, Sardine #168 | 5 |
| 3 | Audits and controls | Alarm.com #69, Coinbase #138, Exiger #80, NICE #184 | 4 |
| 4 | Data privacy beyond HIPAA | vCluster Labs #64 (score 4.1), RVO Health #50 | 2 |
| 5 | Security compliance frameworks | TherapyNotes #91 (score 3.8), Tevora #95 | 2 |
| 6 | Fraud score evaluation | SentiLink #135 (score 3.7), Socure #77 | 2 |

Ties were broken by the highest tracker score among the employers. The work ran in this order, with eight writers in parallel.

## Method

1. **Read what exists.** Every text of the subjects above was dumped as plain text, with every term card, so that the writers could see what the site says and link to it.
2. **Write.** Eight writers each took one part of the list, read the cards' process sections and the primary sources (laws and regulations, CMS manuals, HL7, X12 and NCPDP pages, AICPA and PCAOB, NIST, PCI SSC, HITRUST, the CMMC program pages, FedRAMP, the SEC, FINRA, the CFTC, the FTC and state laws), and wrote study guide sections, quiz questions and term cards as JSON drafts. Every worked number was recomputed with a script.
3. **Tag.** A section, question or term is More important for a role when a round of an open application in that role tests it, by the card's process section, or the posting makes it the core of the job. It is Less important when only a posting names it or it is the employer's business. Each section's evidence line names the employer, the tracker number and the card.
4. **Check.** The coordinator reread each draft, rechecked the numbers and the facts most likely to be out of date, rendered the drafts into the site files, and ran `node tools/subject-picks.js`, `node check-data.js`, `node tests/serve-test.js` and a browser check of every new subject and changed study sheet.

## What was added

Every section is written in the block format of the study modes note of 2026-12-23: the interview question and a short answer of at most 75 words, 3 to 5 key points, who asks it (from the employer cards), follow-up questions with answers of at most 30 words, traps, then a deep dive in five parts (what it is, why the job needs it, how it works step by step, a worked example, common mistakes), 3 questions to check yourself and the sources. The quick review parts carry the section's tag and the deep dive is Less important, so "Only More important" keeps the quick review of the More important sections. A section that is Less important for every role is tagged Less important on every part. The links each section made to existing subjects are on its subject page, under "More, if there is time", because the block format has no links.

| Subject | Section | Tag | Quiz questions |
|---|---|---|---|
| Health record exchange and rejected claims (`hc-exchange`) | C-CDA documents: what they hold and how exchange fails (`ghr-ccda`) | More important for support, data and AI; Less important for analyst | 3 |
|  | Claims a clearinghouse rejects before the payer sees them (`ghr-claim-rejects`) | More important for support; Less important for data and AI, analyst, solutions | 3 |
| Medicare claims, drug claims and payment checks (`hc-payment`) | Medicare Part A and B claims and the CWF checks (`ghr-medicare-ab`) | More important for solutions; Less important for analyst | 3 |
|  | Drug codes and pharmacy claims: NDC, HCPCS and reversals (`ghr-drug-claims`) | More important for data and AI; Less important for solutions | 3 |
|  | What a pharmacy benefit manager (PBM) does (`ghr-pbm`) | Less important for data and AI, analyst, solutions | 3 |
|  | Payment integrity: DRG and APC audits, COB, subrogation and the EOB (`ghr-payment-integrity`) | More important for solutions; Less important for data and AI, support | 3 |
| Health plans, networks and the numbers behind them (`hc-plans`) | Self-funded employer plans: stop-loss, ERISA and member data (`ghr-employer-plans`) | More important for solutions, BI and analytics engineer; Less important for analyst, project and program | 3 |
|  | Drug discount cards: the money flow and per-fill metrics (`ghr-discount-cards`) | More important for analyst | 3 |
|  | Network adequacy rules and provider directory data (`ghr-network-provider`) | More important for project and program; Less important for analyst | 3 |
|  | Health savings accounts: who qualifies, limits and how providers earn (`ghr-hsa`) | Less important for data and AI | 2 |
|  | Nursing home data: census, MDS assessments and PDPM billing (`ghr-ltc-data`) | More important for analyst | 3 |
| Identity fraud and verification checks (`id-fraud`) | Identity fraud types: how each shows up in an application (`ghr-fraud-types`) | More important for analyst; Less important for support | 3 |
|  | Identity checks in an online application, and step-up verification (`ghr-id-checks`) | More important for analyst, data and AI; Less important for support | 3 |
|  | Fraud case review, confirmed fraud and label quality (`ghr-fraud-review`) | More important for analyst, data and AI | 3 |
| Fraud score evaluation and retro studies (`fraud-score`) | Score band tables and precision at a cutoff (`ghr-score-bands`) | More important for analyst | 3 |
|  | KS and Gini: one number for how well a score separates (`ghr-ks-gini`) | More important for analyst | 3 |
|  | Retro studies: testing a score on a client's past applications (`ghr-retro-study`) | More important for analyst | 3 |
| SOX controls, SOC reports and audit data (`audit-controls`) | SOX IT general controls: what auditors test (`ghr-sox-itgc`) | More important for project and program; Less important for DevOps | 3 |
|  | SOC reports: SOC 1, SOC 2, Type I and Type II (`ghr-soc-reports`) | Less important for project and program | 3 |
|  | Audit data basics: trial balance, mapping and control matrix (`ghr-audit-data`) | Less important for solutions, project and program | 3 |
| Recordkeeping rules for messages at financial firms (`fin-records`) | Records rules for messages: SEC 17a-4, FINRA 3110, CFTC 1.35 (`ghr-comms-records`) | More important for solutions | 3 |
| Security frameworks: PCI DSS, HITRUST, CMMC and FedRAMP (`sec-frameworks`) | PCI DSS for a security assessor's project manager (`ghr-pci-dss`) | More important for project and program; Less important for support | 3 |
|  | HITRUST certification: the CSF, e1, i1 and r2 (`ghr-hitrust`) | More important for DevOps; Less important for project and program | 3 |
|  | CMMC in depth: levels, assessments, scores and assessors (`ghr-cmmc`) | More important for project and program; Less important for solutions | 3 |
|  | FedRAMP and a government client's data (`ghr-fedramp`) | More important for solutions; Less important for project and program | 2 |
|  | Audit evidence from cloud work: what passes and fails (`ghr-audit-evidence`) | More important for DevOps; Less important for project and program | 3 |
| Privacy laws beyond HIPAA (`privacy-laws`) | Employee data across countries: GDPR, works councils and US laws (`ghr-employee-privacy`) | More important for data and AI; Less important for analyst | 3 |
|  | Consumer health data in marketing, outside HIPAA (`ghr-consumer-health`) | More important for analyst | 3 |

Per subject: `hc-exchange` 2 sections, 6 questions; `hc-payment` 4 sections, 12 questions; `hc-plans` 5 sections, 14 questions; `id-fraud` 3 sections, 9 questions; `fraud-score` 3 sections, 9 questions; `audit-controls` 3 sections, 9 questions; `fin-records` 1 section, 3 questions; `sec-frameworks` 5 sections, 14 questions; `privacy-laws` 2 sections, 6 questions
Totals: 28 sections, 82 questions

| Study sheet | Round | Subject | Why |
|---|---|---|---|
| support | customer | `hc-exchange` | More important for Canvas Medical: its ticket exercise may be a patient record that never arrived or a claim the clearinghouse rejected before the payer saw it. |
| support | tech | `sec-frameworks` | For a payments company such as Spreedly: what PCI DSS puts in scope when a product stores card tokens. |
| data-eng | design | `hc-exchange` | More important for EverHealth: its pipeline design round centers on loading a new practice's export, and C-CDA documents are one of the file types practices send. |
| data-eng | sqlpy | `hc-payment` | More important for Evio's software engineer job: its SQL and Python round may ask for pharmacy claims with reversals netted by date of service. |
| ai-eng | tech | `hc-payment` | More important for Evio's AI engineer job: its technical round may ask for an endpoint that returns the drug price in effect on a date, with its source. |
| ai-eng | design | `id-fraud` | More important for BJAK: its technical interview may ask you to design an onboarding or KYC review agent, with sanctions screening and a person who approves. |
| ai-eng | design | `privacy-laws` | More important for vCluster Labs: its panel may ask you to design an HR answer bot that never leaks pay or leave, for staff in several countries. Also useful for Deepgram. |
| implementation | tech | `hc-payment` | More important for Oddball and Machinify: Oddball's integration interview may turn to Medicare claim files and the Common Working File checks, and Machinify's discovery calls use DRG and APC audits, COB and subrogation. |
| implementation | customer | `hc-plans` | More important for Solera Health: its hiring manager may ask for a client outcomes report for a self-funded employer and how you keep member data safe. Also useful for Maven Clinic, which sells through benefits brokers. |
| implementation | recruiter | `sec-frameworks` | More important for Exiger: its phone screen tests industry knowledge, such as what FedRAMP means for who may reach the data. |
| analytics-eng | case | `hc-plans` | More important for Carrot: its cross-functional panel may ask how you report health data to employers safely, with small counts hidden. |
| pm | tech | `hc-plans` | More important for Quest Analytics: its assessment or case round may ask what you know about network adequacy and provider directory data. |
| pm | skills | `audit-controls` | More important for Alarm.com: its panel or final round may ask how change control works in a company audited for SOX and SOC 2. |
| pm | tech | `audit-controls` | For Coinbase custody operations: what a SOC 1 Type II report on a custodian covers, and what it leaves out. |
| pm | recruiter | `sec-frameworks` | More important for Tevora: know what CMMC Level 2 covers, and know PCI DSS and SOC 2 for the hiring manager. |
| data-analyst | test | `hc-plans` | More important for PointClickCare: its SQL test is written from database diagrams, so know what a resident, a stay, a census day and an MDS assessment are. |
| data-analyst | case | `hc-plans` | More important for RVO Health (Optum Perks): its rounds may ask how a discount card earns per fill and why savings per user moved. |
| data-analyst | case | `id-fraud` | More important for SentiLink and Affirm: their hiring managers may ask how to tell a synthetic identity from a thin credit file, and first-party fraud from credit loss. |
| data-analyst | takehome | `fraud-score` | More important for SentiLink and Affirm: SentiLink's take-home may ask for precision and recall in the riskiest basis points, and Affirm sets tiered cutoffs on fraud scores. |
| data-analyst | tech | `privacy-laws` | More important for RVO Health: its team interview may ask what tracking you would request on a health site, which the consumer health privacy laws limit. |
| data-sci | stats | `fraud-score` | More important for Socure: its statistics round has asked a candidate to explain AUC simply, and its client work reads score band tables, KS, Gini and retro studies. |
| solutions | manager | `fin-records` | More important for NICE: its hiring manager may ask about off-channel communications and the buyer's rules: SEC Rule 17a-4, FINRA Rule 3110 and CFTC Rule 1.35. |
| solutions | demo | `fin-records` | More important for NICE: its demo shows capture, archive, a supervisor's review, search and export, and a legal hold. |
| devops | run | `sec-frameworks` | More important for TherapyNotes: its manager or panel round may ask how you know backups work and how you patch, and what evidence a HITRUST or HIPAA audit wants. |
| devops | final | `audit-controls` | For a public company such as Verisign: what SOX change management asks of platform work. |

## Card by card: what the "Missing from the site" items now have

Only open applications count for the tags; the two closed postings are marked. "Not in this list" means the item belongs to another group of the indexes, so this session did not write it.

| Card (tracker number) | Missing item | Now covered by | Still missing |
|---|---|---|---|
| Canvas Medical, Technical Support Specialist (#101) | C-CDA documents | "C-CDA documents: what they hold and how exchange fails" | |
| | Claims rejected before the payer sees them | "Claims a clearinghouse rejects before the payer sees them" | |
| | ePrescribing, EPCS and lab order interfaces | | Yes (left to another session) |
| Oddball, Integration Engineer (#130) | Medicare claims data and the CWF | "Medicare Part A and B claims and the CWF checks" | |
| | COBOL and mainframe files | | Not in this list |
| Machinify, Migration Discovery Analyst (#128) | Payment integrity: DRG and APC audits, coordination of benefits, subrogation, the EOB | "Payment integrity: DRG and APC audits, COB, subrogation and the EOB" | |
| Evio, Associate AI Software Engineer (#49) | Pharmacy drug data: NDC and HCPCS codes, medical against pharmacy benefit, rebates, prices with effective dates | "Drug codes and pharmacy claims: NDC, HCPCS and reversals" and "What a pharmacy benefit manager (PBM) does" | |
| Evio, Software Engineer, AWS and Python (#186) | Claims data in depth: NDC codes, paid against reversed claims, adjudication, PBMs and rebates | The same two sections | |
| Solera Health, Client Success Manager (#170) | US health insurance basics for employers; member data in reports to an employer | "Self-funded employer plans: stop-loss, ERISA and member data" | |
| Quest Analytics, Product Operations Manager (#200) | Network adequacy and provider data | "Network adequacy rules and provider directory data" | Product operations, the PDLC, RICE and OKRs: not in this list |
| RVO Health, Data Analyst (#50) | Pharmacy discount card economics | "Drug discount cards: the money flow and per-fill metrics" | |
| | Privacy for consumer health data outside HIPAA | "Consumer health data in marketing, outside HIPAA" | |
| | Health content and marketing analytics | | Not in this list |
| PointClickCare, Database Analyst (#157) | Skilled nursing and senior living data: residents, census, MDS 3.0, PDPM | "Nursing home data: census, MDS assessments and PDPM billing" | The SQL Server items: not in this list |
| Optum, Associate AI/ML Engineer (#47, closed) | Health savings accounts and Optum Financial's payment products | "Health savings accounts: who qualifies, limits and how providers earn" (Less important) | |
| Carrot, BI Analytics Engineer (#55) | Benefits data for employer reports | Partly: the employer plans section covers what an employer may see and aggregate reports with small groups hidden | Eligibility periods and per-member metrics from eligibility files |
| Maven Clinic, Client Success Operations Manager (#172) | Employee benefits terms | Partly: the employer plans section covers self-funded plans, ASO, TPA and brokers | Eligibility files, enrollment and engagement rates, open enrollment |
| EverHealth, Data Engineer (#106) | Moving a clinic's records from one EHR to another | Partly: the C-CDA section covers the documents a practice exports | Patient matching and loads that cannot be undone (another session added part of this) |
| Affirm, Analyst, Risk and Analytics (#87) | Step-up verification and the identity check in the application funnel | "Identity checks in an online application, and step-up verification" | |
| | How a lender confirms fraud and counts the loss | "Fraud case review, confirmed fraud and label quality" | |
| BJAK, Applied AI Engineer (#62) | Sanctions screening and a KYC review agent | "Identity checks in an online application, and step-up verification" and "Fraud case review, confirmed fraud and label quality" | |
| SentiLink, Fraud Intelligence Analyst, Insurance (#135) | Identity fraud types as they look in an application | "Identity fraud types: how each shows up in an application" | |
| | Insurance fraud types and where the identity check sits at a carrier | The same section (quote, bind, policy change and claim) | |
| | Fraud case review and labeling | "Fraud case review, confirmed fraud and label quality" | |
| | Retrostudy metrics: precision at a cut, basis-point cuts, labels, seasoning | "Score band tables and precision at a cutoff" and "Retro studies: testing a score on a client's past applications" | |
| Socure, Data Scientist II, Client Analysis (#77) | Document verification and first-party fraud | The identity checks and fraud types sections | |
| | KS, Gini and score band tables | "KS and Gini: one number for how well a score separates" and the score band section | |
| | Retro study design: label quality, seasoning, rejected applications | The retro studies section | |
| | Reading SHAP output; graph analytics and entity resolution | Partly: linked identities in the case review section | SHAP and graph analytics: not in this list |
| Sardine, IT Helpdesk Technician (#168) | Device intelligence | The identity checks section (device and behavior signals) | Onboarding and offboarding runbooks: not in this list |
| Alarm.com, Program Manager, Corporate IT (#69) | SOX IT general controls | "SOX IT general controls: what auditors test" | |
| Coinbase, Custody Product Operations (#138) | What a SOC 1 Type II report on a custodian means | "SOC reports: SOC 1, SOC 2, Type I and Type II" (Less important) | Custody basics, Prime products and asset lifecycle: not in this list |
| Exiger, Technical Account Manager (#80) | What FedRAMP means for data access | "FedRAMP and a government client's data" | Suppliers below the first tier: not in this list |
| NICE, Product Solution Consultant (#184) | Capture, archiving, retention, legal holds, supervision, eDiscovery export | "Records rules for messages: SEC 17a-4, FINRA 3110, CFTC 1.35" | SIPREC and voice capture: left to the contact center item |
| | SEC Rule 17a-4, FINRA Rule 3110, CFTC Rule 1.35, the off-channel cases, the 2026 SEC proposal | The same section | |
| Fieldguide, Implementation Analyst (#37, closed) | Trial balance, chart of accounts mapping, control matrix, how SOC 2 and SOX engagements run | "Audit data basics: trial balance, mapping and control matrix" and the SOC reports section (Less important) | |
| Tevora, Project Manager (#95) | Security compliance frameworks for a PM | "PCI DSS for a security assessor's project manager", "HITRUST certification: the CSF, e1, i1 and r2", "CMMC in depth: levels, assessments, scores and assessors" and "FedRAMP and a government client's data" | |
| TherapyNotes, Cloud Systems Engineer (#91) | Audit evidence for HIPAA and HITRUST: access reviews, patch records, backup tests | "Audit evidence from cloud work: what passes and fails" and the HITRUST section | |
| Spreedly, Support Engineer (#56) | The card vault | Partly: the PCI DSS section says the vault and anything that can turn a token back into a card number stay in scope | How the vault keeps the card and passes it to a gateway |
| vCluster Labs, People Engineer (#64) | Privacy for employee data across countries | "Employee data across countries: GDPR, works councils and US laws" | |
| Verisign, Site Reliability Engineer, AI Platform (#39) | Access lifecycle for an internal platform | Partly: access reviews and joiners and leavers as SOX controls in the SOX section | The subject `access-life` (another session) covers the rest |

## What was left out, and why

- **Not in this session's list**: ePrescribing, EPCS and lab order interfaces (Canvas Medical), eligibility files and enrollment (Carrot, Maven Clinic), supply rooms and PAR levels (Chooch), archiving an old clinical system (ELLKAY), COBOL and mainframe files (Oddball), SIPREC and voice capture (NICE), institutional crypto custody (Coinbase), suppliers below the first tier (Exiger), SHAP and graph analytics (Socure), onboarding and offboarding runbooks (Sardine, Deepgram) and health content analytics (RVO Health). Each belongs to another group of the indexes.
- **Legal detail past what a round can ask**: the sections give the rules a team works to, as of December 2026, and say "general information, not legal advice" where a law decides the answer. They do not go into penalties case by case or into state laws beyond the examples that change a design (Washington, Nevada, California, Colorado, Illinois, New York City).
- **Facts that changed in 2025 or 2026** are stated "as of December 2026": the HIPAA Privacy Rule final rule of November 19, 2026, HTI-5 (in effect from December 28, 2026), the NCPDP F6 dates, the FDA's new NDC format (effective March 7, 2033), the CY 2027 outpatient conversion factor, the 2026 and 2027 HSA limits, the EU-US Data Privacy Framework appeal (C-703/25 P, pending), the EU AI Act's moved dates (Regulation (EU) 2026/1744), Colorado SB 26-189, CMMC phase 2 and the class deviation of 2026, FedRAMP 20x and the move from impact levels to classes, the 90-day directory check for Medicare Advantage from plan year 2028, the SEC's 2026 off-channel proposal and safe harbor, and OCC Bulletin 2026-13 on model risk.

## Changes that existing texts need (found here, not made here)

The brief said not to edit the existing industry texts, which another session was reviewing, or the employer cards. These are for the sessions and files that own them. Each was checked against the source named.

### Industry guide (`site/data/interview/industry-*.js`, with its research note)

1. **`industry#hc-data`**: it says a C-CDA is "one structured XML document that summarizes a patient's care". That describes the Continuity of Care Document (CCD), one of the C-CDA's document types; the C-CDA is HL7's library of document templates (HL7 C-CDA pages, read 2026-12-23).
2. **`industry#hc-data`**: in the denied-claims answer, an invalid NPI is listed as a denial reason. An invalid billing NPI is a rejection before adjudication (X12 277CA code A7:562:85, for example), not a denial on the 835. An ordering or referring provider who may not order is a denial, so the sentence needs that split (CMS and MAC pages listed in the health-exchange working note).
3. **`industry#hc-money`**: "Its mirror is the clean claim rate" suggests the two add up to 100 percent. They measure different things: the clean claim rate is the share of claims that pass every edit on the first submission, while the denial rate counts payment decisions on claims already accepted. Reword it.
4. **`industry#hc-money`**: "Solera and its partners are paid only when members improve" overstates it. Solera's employer pages describe payment on engagement and on clinical outcome milestones, not only on improvement.
5. **`industry#hc-data`**: the network adequacy source is the 2024 edition of 42 CFR 422.116; the rule was amended on 2025-04-15. The facts the text uses did not change, but the source should be the current eCFR page.
6. **`industry#fin-rules`** (`site/data/interview/industry-fin.js`, about line 257): "Before opening an account, a bank collects and verifies..." Under 31 CFR 1020.220 a bank collects the data before opening and verifies it within a reasonable time after. The words "before or after" are in the rule for broker-dealers, 31 CFR 1023.220 (corrected in the review). The same wording is in [`research_notes/Industry knowledge for interviews/fintech-lending-identity.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Industry%20knowledge%20for%20interviews/fintech-lending-identity.md), about line 519.
7. **`industry#sec-rules`**: a SOC 2 Type II report "proves controls worked over months". It gives the auditor's opinion on whether the controls operated effectively during the period, from tests of samples; "proves" overstates it (AICPA SOC 2 page).

### Term cards

8. Cards whose match words open them on common words in other texts, because they are not `local`: `incoterms` (matches "CFR", "CIP" and "CPT", so "29 CFR ..." in `site/data/guide/pm.js`, section `pm-dcbuild`, opens Incoterms, and so would any medical "CPT"), `a-record` ("a record"), `velocity`, `proxy`, `reporting-discrepancy`, `saml`, `capex`, `handoff` and `mitigation`. Making them `local` to their topics, or narrowing the match words, fixes it.
9. `model-risk` (`site/data/t/credit.js`): tagged Can skip for analysts, while `industry#fin-rules` tags the same guidance More important. Its test line names only FHFA AB 2013-07; it could name the interagency guidance of April 17, 2026 (OCC Bulletin 2026-13, SR 26-2), which replaced SR 11-7.
10. `roc-auc`: its match words miss a plain "AUC", so texts that say only AUC show no card. Adding "AUC" is safe.
11. `fedramp`: its `more` text gives costs that the FedRAMP pages do not state. Source them or drop them.
12. `access-review` (`site/data/t/gaps-infra.js`): it does not say that the user list must come from the system itself, with proof of how it was pulled, which is what SOX auditors test first.
13. `separation-of-duties` (same file): it lacks the split between building and deploying a change, and the compensating control a small team uses (a review after the change, of every change).

### Employer cards (for the card owners)

14. NICE (`nice-product-solution-consultant.md`) needs no change (corrected in the review). It lists yearly training as a condition of the SEC's 2026 off-channel safe harbor, and the proposed rule text does ask for it; only the fact sheet leaves it out.
15. Sardine (`sardine-it-helpdesk-technician.md`): some counts differ from Sardine's own pages, as the identity-fraud working note records.
16. Every card in the table above can now point to the new subjects by id (`hc-exchange`, `hc-payment`, `hc-plans`, `id-fraud`, `fraud-score`, `audit-controls`, `fin-records`, `sec-frameworks`, `privacy-laws`) and drop the items that are covered from its "Missing from the site" list.

Checked later on 2026-12-23: the name in `aieng#ps-govern` is right. NIST's framework page (https://www.nist.gov/itl/ai-risk-management-framework), now headed "SI Risk Management Framework", says NIST released the draft Super Intelligence Risk Management Framework (SI RMF) 2.0 on December 9, 2026, and takes comments before February 8, 2027. The topic says comments are due "by" that date; earlier it said "until".

## Checks

Run on 2026-12-23, first on a copy of the repo and then on the repo itself.

- **Numbers.** Every worked example and every check answer with a number was recomputed: claim and EOB totals, NDC padding and billing units, the PBM spread and rebate split, the DRG and APC payments (with the CY 2027 outpatient conversion factor of $99.970, read in the final rule), stop-loss, network adequacy, HSA and census arithmetic, the score band table, KS, AUC (0.9226, with the trapezoid for each band), lift and the false positive ratio, the retro study's break-even (a fraud rate of $25 / $2,500 = 1.00 percent), the Wilson intervals of the label sample (1.4 to 6.4 percent overall, 4.0 to 23.1 percent for synthetic labels) and the sample size (279.5), the pay gap (5.0 percent), the audit sample rates and the trial balance, and the retention dates. The wording on the bank identity rule was wrong here and was fixed in the review: a bank verifies identity within a reasonable time after the account opens.
- **Facts most likely to be out of date**, read on the source pages on 2026-12-23: KFF's 2026 survey, GoodRx's 10-K for 2025, the NCPDP F6 dates in 45 CFR 162.1102, the FDA's NDC rule, the CY 2027 OPPS final rule, Coinbase's custody page (read in a browser, which changed two citations), HITRUST's counts (44 for the e1 since CSF v11.9, although its assessments page still says 43, and 182 for the i1), the CMMC pause (July 13, 2026) and Colorado SB 26-189.
- **Format.** Every section has the blocks of the study modes note, with a tier on every block and exactly 3 check questions; every quiz question's `t` is its section's topic. `node tools/study-modes.js` lists none of the new sections as missing a part.
- **Data.** `node tools/subject-picks.js` (286 subjects), `node check-data.js` ("No problems found") and `node tests/serve-test.js` (51 passed, 0 failed), on the copy and on the repo.
- **Browser.** With Playwright on an iPad-sized window, against `node serve.js 8446` with a scratch answer log outside the repo: each of the 9 new subjects, as it opens and in quick and deep mode, and each of the 22 study sheets that gained an entry. No page had a console error or a failed request. On every subject page, in every mode, "Only More important" left no Less important or Can skip part showing. All 137 site links on the new subject pages opened their target, with each #anchor present, and all 25 new sheet entries show under "If there is time" (Less important) and open their subject. Of the 316 outside links in the new sections, 315 opened; 9 of them opened only in a real browser, because their sites refuse scripts. The dead one, Fieldguide's closed job posting, was removed from its section's sources. All 1,121 site links on the 22 changed study sheets also opened their target, with no console errors.
- **What the filter cannot do.** On a subject page a study guide section has no tag of its own, and the quick review draws the short answer and the follow-ups without tags. So "Only More important" hides the deep dive of every section and every part drawn with a tag, but in the quick review it cannot hide the spoken answer of the four sections that are Less important for every role. Changing that is a change to `site/subject.html` or `site/sections.js`, which other sessions own; the study sheets list these subjects under Less important either way.

## Review

Reviewed on 2026-12-23. Seven checkers opened the source behind each claim, and someone other than the finder confirmed each correction. The full list is in `research_notes/Missing health fraud and compliance topics review/findings.md`.

- **Counts.** 1,617 claims checked: 48 wrong, 27 outdated, 18 unsupported. The checkers' 209 corrections were applied: 171 as proposed and 38 in other words. 78 of them only change the length of quiz options, because the right answer stood out as the longest. The last pass made 42 more small text edits and added 17 sources.
- **Still unconfirmed.** 10 points, listed in the findings. The text says so where it matters.

The facts that changed most:

- **FedRAMP.** Rev5 and 20x both lead to one label, FedRAMP Certified. The Marketplace lists classes A to D, and a class shows assurance evidence, not an impact level (FedRAMP notice NTC-0004 and its 2026 pages).
- **Network adequacy.** The 90% and 85% tests count Medicare beneficiaries in the county, not plan members. The ratio applies to provider types and acute hospitals only; the other 13 facility types need 1 (42 CFR 422.116). From plan year 2028, Medicare Advantage has its own 90-day directory check (Public Law 119-75, section 6220). Federal marketplace standards do not apply where CMS has found the state's review program effective.
- **DRG example.** DRG 291 weighs 1.2685 and DRG 293 weighs 0.5462, so the payment falls from $8,245 to $3,550 (CMS FY 2027 Table 5, correction notice).
- **NADAC prices.** The weekly file repeats unchanged prices, so keep one row per effective date before deriving the end date.
- **Synthetic identity.** It can be first-party or third-party fraud, and most of it is first-party. A real driver's license does not prove the SSN. SentiLink's rates are estimated attempts, and the three added together are a ceiling.
- **eCBSV.** A no also names the elements that don't match.
- **PCI DSS v4.0.1.** Requirement 8.4.2 covers non-console access and leaves out accounts with only phishing-resistant factors. Service providers confirm scope every six months.
- **HITRUST.** The e1 has 44 requirements since CSF v11.9. Some weak requirements need a corrective action plan, and the rest are gaps.
- **Employer plans.** Since February 3, 2026 the pay disclosure duty covers TPAs, PBMs and other vendors, not only brokers.
- **Nursing homes.** The 14 days to submit a comprehensive MDS assessment run from the care plan date.
- **Taxonomy.** Version 26.1 came out July 1, 2026 and took effect October 1, 2026.
- **Privacy.** Nevada's health data law is enforced by state officials and district attorneys. Colorado's Attorney General will not enforce SB 26-189 for its first three months. Illinois withdrew its AI notice rules in June and proposed them again on December 18, 2026.

## Sources

Each section lists its own sources on the site, 321 in all, with the date each was read. Each writer's working note in [`research_notes/Missing health fraud and compliance topics/`](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Missing%20health%20fraud%20and%20compliance%20topics) has the full table, the reason for each tag and the arithmetic behind each worked example. The main primary sources, by topic:

- **Health record exchange and rejected claims**: HL7's C-CDA pages (Release 2.1 and 5.0.0, the CCD template and its sections); 45 CFR 170.205, 170.207, 170.315(b)(1) and the HTI-5 final rule (91 FR 67916); ONC's C-CDA Validator and test methods; the TEFCA QHIN Technical Framework; CMS's Medicare Claims Processing Manual, chapters 1, 24 and 27; X12's claim status and adjustment reason code lists; Medicare contractors' 837P and 277CA guides; 42 CFR 424.44 and 447.45; Canvas Medical's own help center and API docs.
- **Medicare claims, drug claims and payment checks**: the CMS manual chapters above and CMS's MAC pages; the FDA's NDC final rule (2026) and NDC directory; 45 CFR 162.1002 and 162.1102 (the NCPDP standards and the F6 dates); CMS's HCPCS, JW and JZ modifier and ASP pages; NADAC and its methodology; the FTC's PBM reports, its insulin case and settlements; Public Law 119-75 (Consolidated Appropriations Act, 2026) and the Labor Department's PBM fee disclosure rule; Rutledge v. PCMA; CMS's MS-DRG files, the Program Integrity Manual and the CY 2027 OPPS final rule; the ICD-10-CM guidelines for FY 2027; HHS OIG's malnutrition audit.
- **Health plans, networks and the numbers behind them**: KFF's 2026 Employer Health Benefits Survey; ERISA (29 U.S.C. 1022 and 1144) and the Labor Department's stop-loss notice; 45 CFR 164.504 and the HIPAA Privacy Rule final rule of 2026 (91 FR 74848); Optum Perks' pages and GoodRx's 10-K for 2025; 42 CFR 422.116, 45 CFR 156.230 and 42 CFR 438.68 on network adequacy; 42 U.S.C. 300gg-115 and CMS's directory review; the NPI rules and the NUCC taxonomy; IRS Rev. Proc. 2025-19, 2026-24, 2025-32 and 2026-35, Notice 2026-5 and Publication 969; HealthEquity's 10-K; CMS's MDS 3.0 RAI manual and PDPM pages.
- **Identity fraud and verification checks**: 31 CFR 1020.220 (customer identification) and 1020.320 (suspicious activity reports); NIST SP 800-63A-4; OFAC's FAQs, its compliance framework and 31 CFR 501.603 and 501.604; FinCEN's deepfake alert and 314(b) guidance; the Red Flags Rule (16 CFR 681.1); the OCC's Credit Card Lending and Retail Lending handbooks and the FFIEC retail classification policy; SSA's eCBSV notices; SentiLink's, Socure's, Sardine's and Affirm's own pages.
- **Fraud score evaluation and retro studies**: the Federal Reserve's 2007 report to Congress on credit scoring; the Basel Committee's Working Paper 14; the OCC's 2004 working paper on credit scoring and OCC Bulletin 2026-13 on model risk; scikit-learn's metric documentation; SentiLink's retrostudy guide and Socure's model pages.
- **SOX controls, SOC reports and audit data**: SOX section 404 (15 U.S.C. 7262), 17 CFR 240.13a-15 and Regulation S-K Item 308; the SEC's 2007 interpretive guidance (Release 33-8810); PCAOB AS 2201 and AS 1105; the AICPA's SOC 1 and SOC 2 pages; the GAO and CIGIE Financial Audit Manual; Coinbase's custody page; Fieldguide's help center.
- **Recordkeeping rules for messages at financial firms**: 17 CFR 240.17a-4 and the SEC's 2022 amendments, fact sheet and staff FAQs; FINRA Rules 3110, 4511 and 2210; 17 CFR 1.31 and 1.35; the SEC's and CFTC's off-channel enforcement releases from 2021 to 2026; the SEC's 2026 proposal and safe harbor (Release 34-107098).
- **Security frameworks**: PCI DSS v4.0.1 and the PCI SSC's SAQs, glossary and tokenization guidelines; Visa's validation levels; HITRUST's assessment pages, handbook and Trust Reports; 32 CFR part 170, the CMMC and DFARS final rules (89 FR 83092 and 90 FR 43560), the DoD class deviation of 2026 and the Cyber AB; FedRAMP's 2026 definitions, minimum assessment scope, notice NTC-0004 on one certification label, and RFC-0037; 45 CFR 164.308, 164.312 and 164.316; NIST SP 800-53A and SP 800-66; AWS and Microsoft compliance pages.
- **Privacy laws beyond HIPAA**: the GDPR and the EDPB's consent and access guidelines; the EU Court of Justice in C-65/23 and the Federal Labour Court's decisions; the Works Constitution Act; the EU-US Data Privacy Framework decision, the General Court in T-553/23 and the appeal C-703/25 P; the standard contractual clauses; the UK-US data bridge; the CCPA and the CPPA's regulations; California's, Colorado's (SB 26-189), Illinois's and New York City's rules on AI in employment; the Pay Transparency Directive; the AI Act and Regulation (EU) 2026/1744; Washington's My Health My Data Act; NRS 603A; the FTC's Health Breach Notification Rule, its GoodRx and BetterHelp orders and its note on tracking pixels; American Hospital Association v. Becerra.

General information, not legal advice: where a law decides an answer, the sections say so and give the rule as of December 2026.

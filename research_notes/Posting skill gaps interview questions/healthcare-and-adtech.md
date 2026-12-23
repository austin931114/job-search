# Domain knowledge that postings name: (A) healthcare data and privacy rules, (B) advertising technology basics

Researched 2026-12-23 for a candidate with about 4 years of Python, SQL, data pipelines and LLM application work, applying to support, implementation and customer success, solutions, data analyst, data engineer and AI engineer jobs in the United States, with no work history in either domain. Tags (More important, Less important, Can skip) are set by how often the sources report the question, then adjusted where a posting the owner saved names the topic. Per the owner's rule, a topic is never tagged Can skip only because no report mentions it.

## How the evidence was counted (applies to every count below)

### Takeaway
Real 2025 and 2026 candidate reports that name domain questions are scarce for both domains. Most of what exists is Glassdoor text seen only as search summaries, prep-site question lists, and job postings. Two "interview reports" that looked strong turned out to be AI-generated practice pages, so they are listed but not counted. Treat every count as small and indicative.

### Cited Findings
- Limits of this run:
  - hhs.gov returned HTTP 403 to every page tried (minimum necessary, breach notification, de-identification, business associates). HIPAA facts were therefore checked against the regulation text itself (45 CFR, read on Cornell Law's Legal Information Institute copy), which is the primary legal source the HHS pages summarize.
  - reddit.com cannot be searched or read from this tool. Blind and LeetCode Discuss returned nothing relevant. Glassdoor pages were seen only as search summaries, not opened.
  - A cms.gov transactions page returned 404; claims standards were checked in the regulation text instead (45 CFR 162).
- LockedIn AI "interview report" pages are labeled by the site as AI-generated. The CareFirst Senior Data Engineer page (dated 2026-03-10) says it is "an AI-generated practice snapshot, not a verified candidate account" ([LockedIn AI, CareFirst](https://www.lockedinai.com/company-details/unpublic_C_f89eec58/d12446d2-1817-42be-8da3-3c5f7ec14ee4)). The Elevance Health Senior Software Engineer, Data Platform page (dated 2026-04-06) carries the same label ([LockedIn AI, Elevance](https://www.lockedinai.com/company-details/ELV/bfb86421-432d-465c-80ff-f8b58314a0f2)). They are not counted as candidate reports below. What they say is listed once, marked "AI-generated", because it shows what a model expects such rounds to contain, not what happened.
- One page was found and deliberately not used: a public Confluence page that appears to be an employer's internal "Programmatic Specialist Interview" guide. It may be confidential to that employer, so it is not linked or quoted.

#### Source list used for counts
Candidate reports, healthcare (HC). Unless marked "opened", each was seen only as a search summary and its date is unknown.
- HC1: Glassdoor, HCA Healthcare data engineer review, May 2025: "walk us through how you built and optimized a data pipeline for handling large healthcare datasets" ([Glassdoor HCA review](https://www.glassdoor.co.in/Interview/HCA-Healthcare-Interview-E2062-RVW97195662.htm)).
- HC2: Glassdoor "health data" interview questions page lists "Are you familiar with HIPAA?" ([Glassdoor health data questions](https://static.glassdoor.at/Interview/health-data-interview-questions-SRCH_KO0,11_IP13.htm)).
- HC3: Glassdoor integration developer questions page lists "Which versions of HL7 are you familiar with?" ([Glassdoor integration developer questions](https://static-pc.glassdoor.fr/Interview/integration-developer-interview-questions-SRCH_KO0,21_IP54.htm)).
- HC4: Glassdoor data integration developer page: a candidate said the round put "a lot of stress on HL7 FHIR capabilities" with scenario-based questions ([Glassdoor data integration developer questions](https://static-pc.glassdoor.fr/Interview/data-integration-developer-interview-questions-SRCH_KO0,26_IP342.htm)).
- HC5: Glassdoor LifeOmic interface developer review: a FHIR question the candidate found too easy ([Glassdoor LifeOmic](https://www.glassdoor.ca/Interview/LifeOmic-Interface-Developer-Interview-Questions-EI_IE2015338.0,8_KO9,28.htm)).
- HC6: Glassdoor forward deployed engineer questions page: "Do you have knowledge of FHIR API? Do you understand health data exchanges?" ([Glassdoor FDE questions](https://static.glassdoor.es/Interview/forward-deployed-engineer-interview-questions-SRCH_KO0,25_IP45.htm)).
- HC7 (opened): a Final Round AI community post dated 2026-09-17 about a Series C health tech onsite where system design included HIPAA questions. It is a prep vendor's forum, so the poster cannot be verified ([Final Round AI community post](https://www.finalroundai.com/community/t/first-onsite-at-a-series-c-healthtech-startup-the-technical-interview-mixed-system-design-with-hipaa-compliance-questions-and-i-was-not-prepared-for-the-compliance-angle/390)).

Prep guides and hiring articles, healthcare (HP). These are not candidate reports.
- HP1 (opened): Final Round AI, healthcare data analyst questions, undated ([Final Round AI healthcare analyst guide](https://www.finalroundai.com/blog/data-analyst-interview-questions-healthcare)).
- HP2: Final Round AI, healthcare product manager questions ([Final Round AI healthcare PM guide](https://www.finalroundai.com/blog/product-manager-interview-questions-healthcare)).
- HP3: Insight Global, 20 questions for healthcare IT candidates ([Insight Global](https://insightglobal.com/blog/20-interview-questions-for-healthcare-it-candidates/)).
- HP4: interviewprep.org, EHR implementation specialist ([interviewprep.org EHR](https://interviewprep.org/ehr-implementation-specialist-interview-questions/)).
- HP5 (opened): Peerbits, "HL7 v2 vs FHIR" hiring article, last updated 2026-08-21 ([Peerbits](https://www.peerbits.com/blog/hl7-v2-vs-fhir-engineering-skills-hiring.html)).
- HP6: Jobya, healthcare IT integration specialist questions ([Jobya](https://jobya.com/library/roles/k8vvch4a/healthcare_it_integration_specialist/junior/questions)).
- HP7: Climb the Ladder, FHIR questions ([Climb the Ladder FHIR](https://climbtheladder.com/fast-healthcare-interoperability-resources-interview-questions/)).

Candidate reports, ad tech (AC). All search summaries; dates as given.
- AC1: Glassdoor FreeWheel support engineer review, 2022: "Do you have any exposure to ad tech?" The search summary did not say which of the FreeWheel review pages it came from ([one of the FreeWheel Glassdoor review pages returned](https://www.glassdoor.com/Interview/FreeWheel-Interview-E313920-RVW27651592.htm)).
- AC2: Glassdoor FreeWheel big data engineer, 2017: a HackerRank test of one easy, one hard and one SQL question, and "HDFS versus AWS" (same search; also in the local note `research_notes/Employer interview cards Acquia to ELLKAY/group-5-circleci-coinbase-comcast-confiant.md`, row "Online test").
- AC3: Glassdoor FreeWheel data support engineer, 2019: a phone screen, then a take-home presentation on a tech topic (same search).
- AC4: Glassdoor AppNexus (now Xandr) and RTB House reviews, undated: a question on Apple's iOS tracking restrictions, "a technical problem you faced", and a case study ([Glassdoor AppNexus review](https://www.glassdoor.co.in/Interview/AppNexus-Interview-E347870-RVW11281525.htm)).
- AC5: Glassdoor advertising technology and ad operations question pages: "Explain programmatic advertising in detail" and "Experience with paid advertising platforms (programmatic, site-direct, social...)" ([Glassdoor advertising technology questions](https://static.glassdoor.de/Interview/advertising-technology-interview-questions-SRCH_KO0,22_IP22.htm); [Glassdoor ad operations questions](https://static.glassdoor.com.br/Interview/ad-operations-interview-questions-SRCH_KO0,13_IP32.htm)).
- AC6: Glassdoor OpenX reviews, March 2025 and February 2026: recruiter call, manager call, technical interview with coding; no ad tech domain question reported ([Glassdoor OpenX engineer reviews](https://www.glassdoor.ca/Interview/OpenX-Engineer-Interview-Questions-EI_IE424191.0,5_KO6,14.htm)).
- AC7: Earlier local research on Comcast and FreeWheel data engineer reports: SQL, Python, PySpark, window functions, warehousing; no 2025 or 2026 FreeWheel data engineer report found (`research_notes/Employer interview cards Acquia to ELLKAY/group-5-circleci-coinbase-comcast-confiant.md`, section 5).

Prep guides, ad tech (AP).
- AP1 (opened): Final Round AI, ad operations specialist questions, titled 2025, no author or date shown ([Final Round AI ad ops guide](https://www.finalroundai.com/blog/ad-operations-specialist-interview-questions)).
- AP2: Teal, ad operations specialist questions ([Teal ad ops](https://www.tealhq.com/interview-questions/ad-operations-specialist)).
- AP3: interviewprep.org, The Trade Desk questions ([interviewprep.org The Trade Desk](https://interviewprep.org/the-trade-desk-interview-questions/)).
- AP4: startup.jobs, ad operations manager questions ([startup.jobs ad ops manager](https://startup.jobs/interview-questions/ad-operations-manager)).
- AP5 (opened): PracHub, "Find the cause of a 10 percent decline in ad fill rate", data scientist, no company named, posted 2026-12-03, not labeled as candidate-reported ([PracHub fill rate](https://prachub.com/interview-questions/find-the-cause-of-a-10-percent-decline-in-ad-fill-rate)).
- AP6: PracHub, DSP core algorithms item ([PracHub DSP](https://prachub.com/interview-questions/core-algorithms-inside-a-demand-side-platform-bidding-prediction-pacing-and-fraud)).
- AP7: interviewprep.org, Xandr questions ([interviewprep.org Xandr](https://interviewprep.org/xandr-interview-questions/)).

### Inferences
- With so few dated candidate reports, the safest reading is: these interviews ask domain questions at the "do you understand the basics and the risks" level, then spend most of the time on SQL, Python, pipelines, troubleshooting and behavior. The domain questions decide close calls (HP1 says domain knowledge is the most common failure point for general analysts entering healthcare; the AI-generated CareFirst page says the same, but it is not evidence).

### Gaps
- No verified 2025 or 2026 report from PointClickCare, Optum, Ellkay, Canvas Medical, Merative, OpenX or Freestar names a HIPAA, FHIR or ad tech question. A PointClickCare search returned only resume, behavioral, situational and SaaS questions for support roles ([Glassdoor PointClickCare review](https://www.glassdoor.com/Interview/PointClickCare-Interview-E452666-RVW75259120.htm)). A Glassdoor search for Canvas Medical returned no Canvas Medical reviews (local note `research_notes/Employer interview cards Acquia to ELLKAY/group-4-canvas-capital-one-carrot-chainguard-chooch.md`, section 1.1).
- Reddit threads could not be read in this run.

## A1. Healthcare: what interviewers ask about HIPAA, de-identification, GDPR and PII, and how often

### Takeaway
"Are you familiar with HIPAA" and "how does HIPAA change how you handle data or design a system" are the questions with the most support. The follow-ups are minimum necessary, access logging, keeping PHI out of places it should not go, and BAAs with vendors. De-identification, breach deadlines and GDPR were not found in any candidate report, but a data role can still ask them as follow-ups, so know the short version.

### Cited Findings

#### Question frequency table (healthcare privacy)

| # | Question as asked or close to it | Candidate reports | Prep guides | Tag |
|---|---|---|---|---|
| 1 | "Are you familiar with HIPAA?" / "How does HIPAA affect your work?" | 2 (HC2; HC7 as a design follow-up) | 2 (HP1 FAQ says practical HIPAA knowledge is needed; HP4 asks about HIPAA during implementation) | More important |
| 2 | "What is the minimum necessary standard, and how does it affect how you query and share data?" | 1 (HC7, learned after the round) | 1 (HP1, question 9) | More important |
| 3 | HIPAA inside a design or pipeline question: PHI in payloads, access logging, encryption, vendors and BAAs | 1 (HC7) | 1 (HP2 says interviewers want to see how compliance changes workflow design, vendor choice and data access) | More important for engineers; Less important for analysts |
| 4 | Covered entity vs business associate; what a BAA is | 1 (HC7, BAA with a push notification provider) | 0 | Less important as its own question; know it because answers 1, 3 and the ticket scenario rest on it |
| 5 | De-identification: Safe Harbor vs expert determination | 0 | 0 (HP1 does not mention it) | Less important (data roles may ask it as a follow-up) |
| 6 | Breach notification timing | 0 | 0 | Less important |
| 7 | GDPR or PII in a healthcare interview | 0 | 0 | Less important |

- Not counted (AI-generated pages): the CareFirst page says the technical screen covered "HIPAA and de-identification" and the design round was a claims pipeline ([LockedIn AI, CareFirst](https://www.lockedinai.com/company-details/unpublic_C_f89eec58/d12446d2-1817-42be-8da3-3c5f7ec14ee4)); the Elevance page says design talks "quickly touched on PHI, HIPAA, SOC 2, and least-privilege access models", plus tokenization, row-level security and audit logging ([LockedIn AI, Elevance](https://www.lockedinai.com/company-details/ELV/bfb86421-432d-465c-80ff-f8b58314a0f2)).
- Follow-ups reported in HC7: "How does the design handle PHI in the push payload?" and "What happens when a push notification is seen on a shared device?" Replies on the post said access logging is mandatory, deletions need an audit trail, a push provider may need a BAA if the payload holds PHI, and "I will encrypt the data" alone is a weak answer ([Final Round AI community post](https://www.finalroundai.com/community/t/first-onsite-at-a-series-c-healthtech-startup-the-technical-interview-mixed-system-design-with-hipaa-compliance-questions-and-i-was-not-prepared-for-the-compliance-angle/390)).
- Postings the owner saved that name these rules: Chooch asks for security awareness under HIPAA and SOC 2 (local note `group-4-canvas-capital-one-carrot-chainguard-chooch.md`, Chooch section); a third-party guide flags basic HIPAA awareness for ELLKAY project roles (local note `group-6-coresite-dataiku-dune-ecrs-ellkay.md`, line 304, citing [Dataford ELLKAY](https://dataford.io/interview-guides/ellkay/project-manager)); the Optum card found the study site has 20 HIPAA mentions but no HIPAA and PHI subject (local note `research_notes/Employer cards Onebrief to vCluster/optum.md`, lines 186 to 217).

#### Minimum facts, checked against the regulation text (45 CFR)
- Covered entity: "A health plan", "A health care clearinghouse", or "A health care provider who transmits any health information in electronic form in connection with a transaction" covered by the rules ([45 CFR 160.103](https://www.law.cornell.edu/cfr/text/45/160.103)).
- Business associate: a person or company that "creates, receives, maintains, or transmits protected health information" for a regulated function on behalf of a covered entity, such as claims processing, billing or data analysis. It includes subcontractors of a business associate, and health information organizations and e-prescribing gateways ([45 CFR 160.103](https://www.law.cornell.edu/cfr/text/45/160.103)).
- BAA: a covered entity may share PHI with a business associate only with "satisfactory assurance" that it will safeguard the information, documented in a written contract or other written arrangement ([45 CFR 164.502(e)](https://www.law.cornell.edu/cfr/text/45/164.502)).
- PHI: individually identifiable health information transmitted or maintained in any form or medium. It excludes education records under FERPA and employment records a covered entity holds as an employer ([45 CFR 160.103](https://www.law.cornell.edu/cfr/text/45/160.103)).
- Individually identifiable health information: includes demographic information; relates to physical or mental health, the provision of care, or payment for care; and identifies the person or gives a "reasonable basis to believe" it could ([45 CFR 160.103](https://www.law.cornell.edu/cfr/text/45/160.103)).
- Minimum necessary: covered entities and business associates "must make reasonable efforts to limit protected health information to the minimum necessary" for the purpose. It does not apply to disclosures to or requests by a provider for treatment, uses or disclosures to the individual, those under the individual's authorization, disclosures to HHS, those required by law, and those required for compliance with the rules ([45 CFR 164.502(b)](https://www.law.cornell.edu/cfr/text/45/164.502)).
- Minimum necessary in practice: identify which workforce roles need access and which categories of PHI each role needs (role-based access); use standard protocols for routine disclosures; and an entity may rely on a request from another covered entity, or from a workforce professional or business associate, as the minimum necessary ([45 CFR 164.514(d)](https://www.law.cornell.edu/cfr/text/45/164.514)).
- Verify the requester: before a permitted disclosure, "verify the identity of a person requesting protected health information and the authority of any such person" when either is not already known ([45 CFR 164.514(h)](https://www.law.cornell.edu/cfr/text/45/164.514)).
- De-identification has two methods ([45 CFR 164.514(b)](https://www.law.cornell.edu/cfr/text/45/164.514)):
  - Expert determination: a qualified expert applies statistical methods, finds "the risk is very small" that the data could identify someone, and documents the methods and results.
  - Safe Harbor: remove 18 kinds of identifiers of the person and their relatives, employers and household members. Examples: names; geography smaller than a state (the first 3 ZIP digits may stay only if that area has more than 20,000 people, otherwise 000); all date parts except the year; ages over 89 (group them as 90 or older); phone, fax, email, SSN, medical record, health plan, account, license, vehicle and device numbers; URLs; IP addresses; biometrics; full-face photos; and any other unique code. The entity must also have no "actual knowledge" that what is left could identify the person.
  - A re-identification code is allowed if it is "not derived from or related to information about the individual" and the method is not disclosed ([45 CFR 164.514(c)](https://www.law.cornell.edu/cfr/text/45/164.514)).
  - Limited data set: PHI with direct identifiers removed (names, street address, phone, email, account numbers and others), usable only for research, public health or health care operations, and only under a data use agreement ([45 CFR 164.514(e)](https://www.law.cornell.edu/cfr/text/45/164.514)).
- Breach: an impermissible use or disclosure "is presumed to be a breach unless" a risk assessment shows "a low probability that the protected health information has been compromised", using four factors: the nature and extent of the PHI, who received it, whether it was actually acquired or viewed, and how far the risk was mitigated. Three exclusions cover good-faith access by authorized staff, inadvertent sharing between authorized people, and cases where the recipient could not reasonably retain the data ([45 CFR 164.402](https://www.law.cornell.edu/cfr/text/45/164.402)).
- Unsecured PHI is PHI "not rendered unusable, unreadable, or indecipherable to unauthorized persons" by a method in HHS guidance. In practice this is why encrypted data that leaks is often not a reportable breach ([45 CFR 164.402](https://www.law.cornell.edu/cfr/text/45/164.402)).
- Breach deadlines:
  - Individuals: "without unreasonable delay and in no case later than 60 calendar days after discovery". A breach counts as discovered on the first day it is known, or would have been known with reasonable diligence, to any workforce member other than the person who caused it ([45 CFR 164.404](https://www.law.cornell.edu/cfr/text/45/164.404)).
  - Media: when more than 500 residents of a state or jurisdiction are affected, notify prominent media outlets there within the same 60-day limit ([45 CFR 164.406](https://www.law.cornell.edu/cfr/text/45/164.406)).
  - HHS: 500 or more people, at the same time as the individual notices; fewer than 500, keep a log and report "not later than 60 days after the end of each calendar year" ([45 CFR 164.408](https://www.law.cornell.edu/cfr/text/45/164.408)).
  - A business associate must tell the covered entity without unreasonable delay and no later than 60 calendar days after discovery, naming each affected person where possible ([45 CFR 164.410](https://www.law.cornell.edu/cfr/text/45/164.410)).
- Security Rule technical safeguards: unique user identification and an emergency access procedure are Required; automatic logoff and encryption at rest are Addressable; audit controls must "record and examine activity in information systems that contain or use electronic protected health information"; plus integrity controls, person or entity authentication, and transmission security, where encryption in transit is Addressable ([45 CFR 164.312](https://www.law.cornell.edu/cfr/text/45/164.312)). What "addressable" obliges an entity to do is set in 45 CFR 164.306(d), which was not opened in this run (see Gaps).
- GDPR, for EU data:
  - Personal data is "any information relating to an identified or identifiable natural person"; a controller "determines the purposes and means of the processing"; a processor "processes personal data on behalf of the controller"; data concerning health is "personal data related to the physical or mental health of a natural person"; pseudonymised data "can no longer be attributed to a specific data subject without the use of additional information" ([GDPR Article 4](https://gdpr-info.eu/art-4-gdpr/)).
  - Health, genetic and biometric data are special categories whose processing is prohibited unless an exception applies, such as explicit consent, health care purposes (9(2)(h)) or public health (9(2)(i)) ([GDPR Article 9](https://gdpr-info.eu/art-9-gdpr/)).
  - A controller notifies the supervisory authority "without undue delay and, where feasible, not later than 72 hours after having become aware" of a breach, unless the breach is unlikely to result in a risk to people; a processor tells the controller without undue delay ([GDPR Article 33](https://gdpr-info.eu/art-33-gdpr/)).

#### Key terms (healthcare privacy), one line each
- PHI: health, care or payment information that can identify a person, in any form, held by a covered entity or business associate ([45 CFR 160.103](https://www.law.cornell.edu/cfr/text/45/160.103)).
- Covered entity: a health plan, a clearinghouse, or a provider that bills or sends standard transactions electronically ([45 CFR 160.103](https://www.law.cornell.edu/cfr/text/45/160.103)).
- Business associate and BAA: a vendor that handles PHI for a covered entity, and the written contract in which it promises to protect that PHI ([45 CFR 160.103](https://www.law.cornell.edu/cfr/text/45/160.103); [45 CFR 164.502(e)](https://www.law.cornell.edu/cfr/text/45/164.502)).
- Minimum necessary: use, share or request only the PHI the task needs, with treatment and a few other uses exempt ([45 CFR 164.502(b)](https://www.law.cornell.edu/cfr/text/45/164.502)).
- De-identified data: data that is no longer PHI because 18 identifier types were removed (Safe Harbor) or an expert found the re-identification risk very small ([45 CFR 164.514(b)](https://www.law.cornell.edu/cfr/text/45/164.514)).
- Controller vs processor (GDPR): the controller decides why and how data is processed; the processor processes it on the controller's behalf ([GDPR Article 4](https://gdpr-info.eu/art-4-gdpr/)).

### Inferences
- Most vendors in the owner's list (PointClickCare, Canvas Medical, Ellkay, Merative) sell to providers or payers, so they are usually business associates of their customers. The interview answer that lands is "we are the business associate, so our duties come through the BAA and the Security Rule", not "the hospital handles HIPAA". This is an inference from the definitions above; no source states each company's status.
- For engineers, the most likely HIPAA follow-ups are about where PHI ends up: logs, push payloads, tickets, analytics copies, and third-party tools (including LLM APIs), and whether each vendor has a BAA. HC7 and both AI-generated pages point the same way.
- Breach deadlines are cheap to learn and are a natural follow-up to "what would you do if PHI leaked", so learn "60 days at most, report to the privacy team at once, the clock starts at discovery" even though no report asks it.

#### Draft 60-second answers
Each is about 150 words. Replace [brackets] with the owner's own true example or leave the sentence out.

Q1. "What do you know about HIPAA?" (More important)
> HIPAA is the federal law whose Privacy, Security and Breach Notification Rules protect health information. It covers health plans, clearinghouses and providers that bill electronically, and their business associates, which are vendors that handle patient data for them under a written business associate agreement. A software company that hosts or processes patient data for providers is usually a business associate. PHI is any health, care or payment information that can identify a person, in any form, so a name next to a visit date counts. Day to day that means three habits for me. Use the minimum necessary data, so I pull only the rows and columns the task needs. Keep access role-based and logged. And keep PHI out of places it does not belong, such as logs, tickets, screenshots and any outside tool without a BAA. If something leaks, I tell the privacy or security team the same day, because the deadlines run from discovery. [I have not worked under HIPAA yet, but I handled customer PII with the same controls when ...]

Q2. "What is the minimum necessary standard, and how does it change how you query and share data?" (More important)
> Minimum necessary means a covered entity or business associate must make reasonable efforts to use, share or request only the PHI needed for the purpose. In practice, as a data person, I select named columns instead of SELECT star, filter to the patients and dates the question is about, and aggregate or drop identifiers before anything leaves the secure environment. Access is set by role, so an analyst gets the views their role needs, not the raw tables. For a recurring report I would build a standard extract once, reviewed by the privacy team, instead of ad hoc pulls. A few uses are exempt, mainly sharing with a provider for treatment, sharing with the patient, and uses the patient authorized, but I would not decide an exemption myself; I would ask the privacy officer. If a request seems broader than its purpose, I ask what decision it supports and offer a narrower or de-identified version.

Q3. "Design a pipeline (or feature) that handles PHI. What changes?" (More important for engineers)
> I start by mapping where PHI enters, where it is stored and who reads it, then cut that list down. Every vendor that touches PHI, such as the cloud provider, a message queue, a notification service or an LLM API, needs a BAA, or it gets no PHI. Data is encrypted in transit and at rest, and access is role-based with unique user IDs. Reads and changes of PHI are recorded in audit logs, because the Security Rule asks for audit controls, and those logs hold record IDs, not the clinical text itself. Application logs and error trackers get IDs only; I scrub payloads before they are logged. Analytics and test environments get de-identified or synthetic data. For something like a push notification, the payload says "you have a new message" and the details appear only after sign-in, which also handles the shared-device problem. Finally, I name the specific risk and the matching control instead of just saying "we encrypt it".

Q7 (data roles). "How would you de-identify a dataset for an outside analytics partner?" (Less important)
> HIPAA gives two ways. Safe Harbor is the checklist: remove 18 kinds of identifiers, such as names, street-level geography, all date parts except the year, ages over 89, contact details, record and account numbers, device IDs, IP addresses and photos, keep only 3-digit ZIP codes for areas over 20,000 people, and make sure we have no actual knowledge that the rest could identify someone. Expert determination is a statistician showing, in writing, that re-identification risk is very small; it keeps more detail, such as full dates, but costs time. If the partner needs dates for something like readmission timing, I would ask whether a limited data set under a data use agreement, or an expert determination, fits better. If we need to link results back, we can keep a random code that is not derived from the patient's data. I would also check the result, for example counting rare combinations, before sending.

### Gaps
- hhs.gov guidance pages could not be read (HTTP 403), so HHS's own plain-language summaries and FAQs were not compared with the regulation text.
- 45 CFR 164.306(d) (what "addressable" requires) was not opened. The usual reading is "assess it, then implement it or document why an equal alternative is reasonable", but that is from general knowledge and should be checked before it is put on the site.
- The HIPAA Security Rule update that HHS proposed around the start of 2025, and its status in 2026, was not researched.
- That GDPR treats pseudonymised data as still personal data (Recital 26) was not opened in this run.
- No candidate report asked about state health privacy laws, 42 CFR Part 2 (substance use records) or the FTC Health Breach Notification Rule; HC7 replies mention state consent laws and extra protection for mental health and substance use records, without detail.

## A2. Healthcare: what interviewers ask about HL7 v2, FHIR, EHRs, claims data, and payers vs providers

### Takeaway
HL7 and FHIR questions have the most candidate support of any healthcare topic (5 Glassdoor reports, 5 prep or hiring sources), mostly "which versions do you know", "what is FHIR and how is it different from HL7 v2", and FHIR API scenarios. Claims questions (837, 835, claim lag, duplicate claims, cost per member per month) appear in analyst prep guides and payer data postings rather than in candidate reports. EHR vendor questions are asked, but a non-specialist is not expected to know Epic and Cerner data models.

### Cited Findings

#### Question frequency table (healthcare data standards)

| # | Question | Candidate reports | Prep or hiring sources | Tag |
|---|---|---|---|---|
| 1 | "What is FHIR, and how is it different from older HL7 messaging?" / "Which HL7 versions do you know?" | 3 (HC3, HC4, HC5) | 4 (HP1 question 10, HP3, HP6, HP7) | More important |
| 2 | "Do you know the FHIR API?" / FHIR API scenario (errors, auth, paging) | 2 (HC4, HC6) | 1 (HP5 recommends asking what happened when data was rejected) | More important for support and solutions at FHIR-based companies (Canvas Medical names the FHIR API) |
| 3 | "Walk through how you built a pipeline for large healthcare datasets" / data quality and conflicting numbers | 1 (HC1) | 1 (HP1 says healthcare interviewers "almost always ask a question about conflicting data") | More important for data roles |
| 4 | Claims data: date of service vs date of payment, duplicate claims, cost per member per month | 0 | 1 (HP1 questions 2, 5, 6) | More important for data roles at payers (Optum); Less important for support |
| 5 | 837 and 835 transactions | 0 | 0 (a Sift Healthcare EDI posting asks for 837 I and P and 835 experience) | Less important |
| 6 | "Which EHRs have you used? Epic vs Cerner data models?" | 0 | 3 (HP1 question 14, HP4, Jobya) | Less important for a non-specialist (say none, explain how you learn a schema) |
| 7 | ICD-10 vs CPT codes; HEDIS | 0 | 1 (HP1 questions 3, 11, 13) | Less important |
| 8 | Payer vs provider | 0 | 1 (HP1 separates payer and provider interview tracks) | Less important as a question; know the one-line difference |

- HP1 says most health systems run one EHR platform, so mastery of both Epic and Cerner is "not typically expected" ([Final Round AI healthcare analyst guide](https://www.finalroundai.com/blog/data-analyst-interview-questions-healthcare)).
- HP5 (updated 2026-08-21) argues "Do you have HL7 experience?" is usually the wrong question because HL7 v2 and FHIR "are not the same job". It recommends five questions: what systems you integrated, whether you read or wrote back, real-time or batch, how you handled mapping and validation, and what happened when data was rejected. It says HL7 v2 "remains deeply embedded in existing hospital interface engines" while FHIR is "the standard behind most new patient-facing and API-based integrations", and the two usually run side by side ([Peerbits](https://www.peerbits.com/blog/hl7-v2-vs-fhir-engineering-skills-hiring.html)).
- Canvas Medical's support posting asks for SQL, REST APIs "requests, docs, HTTP status codes and JSON", Elastic and Sentry, healthcare technology and "FHIR, HL7 or CCDA", and healthcare billing (claims, eligibility); one duty is to guide developers on the FHIR API (local note `group-4-canvas-capital-one-carrot-chainguard-chooch.md`, section 1.2, posting read 2026-12-22).
- A Sift Healthcare data integrity engineer posting asks for "Healthcare EDI transactions: 837 (I and P); 835" and describes matching claim submissions with remittances ([Sift Healthcare posting](https://job-boards.greenhouse.io/sifthealthcare/jobs/4956884008), search summary).

#### Minimum facts: FHIR
- The resource is FHIR's "basic building block"; all exchangeable content is a resource with common metadata and a human-readable part, and use cases combine resources through references. Resources map to HL7 v2, v3, CDA and DICOM. FHIR R4 is version 4.0.1 ([FHIR R4 overview](https://hl7.org/fhir/R4/overview.html)).
- The current published version on hl7.org is FHIR R5, v5.0.0, status STU ([hl7.org/fhir](https://hl7.org/fhir/)).
- REST interactions ([FHIR R4 RESTful API](https://hl7.org/fhir/R4/http.html)):
  - read `GET [base]/[type]/[id]`; vread `GET [base]/[type]/[id]/_history/[vid]`; create `POST [base]/[type]`; update `PUT [base]/[type]/[id]`; patch `PATCH`; delete `DELETE` (later reads return 410 Gone);
  - search `GET [base]/[type]?params`, which returns a Bundle of type `searchset`;
  - capabilities `GET [base]/metadata`, which returns the server's CapabilityStatement;
  - batch or transaction `POST [base]` with a Bundle; a transaction succeeds or fails as a whole.
- Error codes named on that page: 400 (could not parse or failed basic validation), 401 ("authorization is required"), 404 (resource type not supported or not a FHIR endpoint), 410 (deleted), 412 (version conflict), 422 ("violated applicable FHIR profiles or server business rules"). Errors may carry an OperationOutcome resource with details. The page does not discuss 403 ([FHIR R4 RESTful API](https://hl7.org/fhir/R4/http.html)).
- SMART on FHIR combines FHIR with OAuth 2 and OpenID Connect so one app can work across EHRs ([MITRE FHIR for Research, SMART intro](https://mitre.github.io/fhir-for-research/modules/smart-on-fhir-intro), search summary). Oracle Health's FHIR FAQ tells apps to handle paging for all resources ([Oracle Health FHIR FAQ](https://docs.oracle.com/en/industries/health/millennium-platform-apis/fhir-faqs-common-issues), search summary).

#### Minimum facts: HL7 v2 (secondary sources; the HL7 standard text was not opened)
- Every message starts with an MSH header; MSH-9 holds the message type as code, trigger event and structure, for example ADT^A01 (admit), ORM^O01 (order), ORU^R01 (result), ACK; MSH-10 is a control ID the receiver echoes in its acknowledgment ([Microsoft BizTalk HL7 message structure](https://learn.microsoft.com/en-us/biztalk/adapters-and-accelerators/accelerator-hl7/hl7-message-structure), search summary).
- PID holds patient demographics; PV1 holds the visit; OBR and OBX carry orders and results (OBX holds lab values and vital signs); an ACK holds MSH, MSA and optionally ERR. Field use varies by version and by each site's implementation guide ([HL7 v2.4 chapter 3, hl7.eu](https://hl7.eu/HL7v2x/v24/std24/ch03.htm); [AHRQ HCUP HL7 v2 templates](https://hcup-us.ahrq.gov/datainnovations/clinicaldata/TemplatesforusingHL7v2.jsp), search summaries).

#### Minimum facts: claims (checked in 45 CFR 162)
- Claims use ASC X12 837 version 005010: 837P professional (005010X222), 837I institutional (005010X223, with errata A1), 837D dental (005010X224, with errata A1). Retail pharmacy claims use NCPDP Telecommunication D.0, not X12. The regulation text dates this set "January 1, 2012 through August 14, 2027" ([45 CFR 162.1102](https://www.law.cornell.edu/cfr/text/45/162.1102)).
- Payment and remittance advice is the X12 835, 005010X221 ([45 CFR 162.1602](https://www.law.cornell.edu/cfr/text/45/162.1602)).
- A final rule published 2026-03-24 adopts X12 275 and 277 version 6020 and HL7 C-CDA attachment templates for claims attachments, with electronic signatures; effective 2026-05-26, compliance by 2028-05-26. It does not adopt an attachments standard for prior authorization (278) "at this time" ([Federal Register, 2026-03-24](https://www.govinfo.gov/content/pkg/FR-2026-03-24/html/2026-05676.htm), first quarter of the text read).

#### Key terms (healthcare data), one line each
- FHIR resource: one typed record, such as Patient or Observation, exchanged as JSON or XML over a REST API ([FHIR R4 overview](https://hl7.org/fhir/R4/overview.html); [FHIR R4 RESTful API](https://hl7.org/fhir/R4/http.html)).
- HL7 v2 message: a pipe-delimited text message made of segments (MSH, PID, PV1, OBX) sent between hospital systems when an event happens, such as an admission or a lab result ([Microsoft BizTalk HL7 message structure](https://learn.microsoft.com/en-us/biztalk/adapters-and-accelerators/accelerator-hl7/hl7-message-structure)).
- 837 and 835: the standard electronic claim a provider sends to a payer, and the payer's payment and remittance explanation sent back ([45 CFR 162.1102](https://www.law.cornell.edu/cfr/text/45/162.1102); [45 CFR 162.1602](https://www.law.cornell.edu/cfr/text/45/162.1602)).

### Inferences
- Payer vs provider, in one line: a provider (hospital, clinic, nursing facility) delivers care and sends claims; a payer (health plan or insurer) receives claims and pays them. Covered entity definitions list both ([45 CFR 160.103](https://www.law.cornell.edu/cfr/text/45/160.103)); the one-line framing is mine.
- Claim lag (from HP1): recent months look low because claims arrive and get paid weeks or months after the date of service, so a data person filters and reports by date of service and marks recent periods as incomplete. HP1 names the topic; the explanation is a standard inference.
- For the owner, the transferable story is "I have built pipelines over messy JSON and relational data with validation and retries; HL7 v2 and FHIR are two more formats with validation rules and rejection paths". HP5's five questions are a good structure for that story.

#### Draft 60-second answers

Q4. "What is FHIR, and how is it different from HL7 v2?" (More important)
> Both come from HL7 and both move clinical data between systems, but they work differently. HL7 v2 is the older messaging standard that most hospital interface engines still run on. A system sends a pipe-delimited text message when something happens, such as an ADT admit or an ORU lab result, made of segments like MSH for the header, PID for the patient and OBX for each result, and the receiver answers with an ACK. Every site customizes it a little, so mapping and validation are most of the work. FHIR is the newer, web-style standard. Data is split into resources such as Patient, Encounter and Observation, sent as JSON over a REST API: GET Patient by ID, search with query parameters that return a Bundle, and a metadata endpoint that says what the server supports. Errors come back as HTTP status codes with an OperationOutcome. New app and API integrations mostly use FHIR, but the two run side by side. I have not built an HL7 interface, but I have built and debugged REST and JSON integrations [example].

Q5. "A developer gets a 401 or 422 from our FHIR API. How do you help?" (More important at FHIR-based vendors; inferred from the Canvas Medical posting, not reported)
> First I get the exact request and response: endpoint, method, headers without the token value, body, status code, and the OperationOutcome if one came back. A 401 means authorization is missing or failed, so I check whether the token is expired, issued for the right environment, and has the scopes for that resource; under SMART on FHIR that is an OAuth 2 token. A 422 means the server parsed the resource but it broke a profile or a business rule, so the OperationOutcome usually names the field, for example a required identifier or a code from the wrong value set. I reproduce it against our sandbox with test data, never a real patient, and compare with the documented example. If our docs or the error message caused the confusion, I fix the knowledge base article. If it looks like our bug, I escalate with the request, the response and the steps to reproduce, with no PHI in the ticket.

Q6. "What is an 837 and an 835, and what goes wrong with claims data?" (More important for data roles at payers; Less important elsewhere)
> An 837 is the standard electronic claim a provider sends a payer, in professional, institutional and dental versions; pharmacy claims use a separate NCPDP standard. An 835 is the payer's electronic remittance: what it paid, adjusted or denied and why. As a data person I watch for three things. Claim lag: claims arrive and get paid weeks after the date of service, so recent months look low and I report by date of service with the recent period marked incomplete. Duplicates and adjustments: a claim can be resubmitted, voided or adjusted, so I keep the latest version per claim and line rather than summing every row. And joins: matching 835 payments back to 837 claims and to member eligibility files is where totals break, so I reconcile counts and dollars at each step. [I have done similar reconciliation on ... data.]

### Gaps
- Which FHIR version US rules require (US Core and CMS interoperability APIs are generally built on R4) was not checked in this run.
- Why the 837 regulation text ends the 005010 period on 2027-08-14 was not found. The 2026-03-24 attachments rule (first part read) did not mention it. Before telling an interviewer "5010 is current", check the rest of that rule or the CMS adopted standards page.
- No 2025 or 2026 candidate report was found that asks about 837 or 835 by number.
- The HL7 v2 facts rest on secondary sources (Microsoft, AHRQ, an hl7.eu copy of v2.4), not the HL7 standard as published by HL7 International.

## A3. Healthcare scenario questions: PHI in a support ticket, logging PHI, a third-party data request

### Takeaway
No candidate report was found for any of the three scenarios the owner asked about. They are still reasonable to prepare because the job duties make them likely (Canvas Medical support works tickets and reads customer data with SQL) and because answering them uses only the facts in A1. Tag all three Less important by evidence, with short prepared answers.

### Cited Findings
- Support teams in practice: one vendor's support policy says that, depending on how much PHI is involved, the team may securely delete the email or ticket and ask the customer to resend with the PHI removed ([Xtract support article](https://xtract.freshdesk.com/support/solutions/articles/67000682745-information-to-include-and-not-include-in-support-tickets), search summary). A dental benefits help page asks customers to open a ticket without patient data and send patient details through a separate secure channel ([Priority Dental Health help article](https://prioritydh.freshdesk.com/support/solutions/articles/80001073310-sharing-sensitive-data), search summary). A customer story notes a single screenshot can carry a member's name, employer and diagnosis ([Files.com Connexure story](https://www.files.com/customer-stories/connexure-formerly-young-consulting-keeps-phi-jira-handoff), search summary).
- An AI help desk vendor notes that AI assistants read ticket content, which in healthcare "is frequently PHI" ([Giva](https://www.givainc.com/blog/help-desk-ai-hipaa-compliance/), search summary).
- Logging: audit controls must record and examine activity in systems that hold ePHI ([45 CFR 164.312(b)](https://www.law.cornell.edu/cfr/text/45/164.312)). HC7 replies said access logging is mandatory and "read logging affects caching decisions" ([Final Round AI community post](https://www.finalroundai.com/community/t/first-onsite-at-a-series-c-healthtech-startup-the-technical-interview-mixed-system-design-with-hipaa-compliance-questions-and-i-was-not-prepared-for-the-compliance-angle/390)).
- Third-party requests: verify the identity and authority of a requester who is not known ([45 CFR 164.514(h)](https://www.law.cornell.edu/cfr/text/45/164.514)); apply minimum necessary, with exceptions such as treatment and the patient's own request ([45 CFR 164.502(b)](https://www.law.cornell.edu/cfr/text/45/164.502)); a business associate may use or disclose PHI only as its contract allows ([45 CFR 164.502(e)](https://www.law.cornell.edu/cfr/text/45/164.502)).
- Whether an exposure is a reportable breach is decided by the four-factor risk assessment, with a presumption of breach ([45 CFR 164.402](https://www.law.cornell.edu/cfr/text/45/164.402)).

| Scenario | Candidate reports | Tag |
|---|---|---|
| Customer puts PHI in a support ticket or screenshot | 0 | Less important (prepare the 60-second answer anyway) |
| Logs or error trackers contain PHI | 0 direct; 1 related (HC7, access logging) | Less important for analysts; More important for engineers in design rounds |
| A third party (partner, researcher, lawyer, another vendor) asks for patient data | 0 | Less important |

### Inferences

#### Draft 60-second answers

Q8. "A customer pastes a patient's chart into a support ticket. What do you do?" (Less important by evidence; likely in healthcare support)
> I treat it as PHI in the wrong place. First, I limit the spread: I do not forward or quote it, and I follow our process to redact or delete it from the ticket, including attachments and any copies in Slack or the AI assistant if it read the ticket. Second, I tell our privacy or security contact right away with the ticket number, what was exposed and who could see it, because whether it counts as a breach is their call, made with a documented risk assessment, and the deadlines run from discovery. I do not decide that myself. Third, I reply to the customer kindly: thanks, we removed it, please send identifiers only through our secure channel next time, or give us a record ID instead. Then I work the actual issue using record IDs. Afterwards, if this keeps happening, I would suggest a warning on the ticket form or automatic PHI detection.

Q9. "You find patient names in application logs. What do you do?" (More important for engineers)
> I report it to security and the privacy team first, since logs often go to more people and vendors than the database does, and they will decide whether it is a reportable incident. Then I contain it: restrict who can read those logs, check where they were shipped, such as the log platform, error tracker or a data lake, and check that each of those vendors has a BAA. With the security team's approval, I purge or redact the affected entries according to retention policy. Then I fix the cause: log record IDs instead of payloads, add a scrubbing step in the logger for known fields, and add a test or a scanner that fails the build when a log line matches patient fields. I keep the separate audit log of who accessed which record, because HIPAA expects audit controls, but it stores IDs and actions, not clinical text.

Q10. "A partner company emails asking for a patient list for a study. What do you do?" (Less important)
> I do not send anything yet. First, is this allowed at all? As a vendor we are usually a business associate, so we can only use or disclose PHI as our BAA with the customer allows, and the customer, not us, usually decides. So I route the request to the account owner and the privacy officer. Second, who is asking? HIPAA requires verifying the identity and authority of a requester we do not know, so an email alone is not enough. Third, what exactly do they need? Minimum necessary applies, so if the purpose is a study, the right answer may be de-identified data, or a limited data set under a data use agreement, or the patients' own authorization. If it is approved, I send it through a secure, logged channel, never plain email, and keep a record of what went where.

### Gaps
- No employer's published support policy for PHI in tickets was found among the owner's target employers (PointClickCare, Canvas Medical, Ellkay, Optum, Merative); the answers above follow the regulation and two other vendors' policies.

## B1. Ad tech: what interviewers ask about programmatic basics (SSP, DSP, exchange, header bidding, Prebid.js, OpenRTB, metrics, ads.txt, sellers.json, VAST), and how often

### Takeaway
The questions with the most support are "explain programmatic advertising" (what happens between the page and the advertiser), "what is your ad tech exposure", and metric math (CPM, eCPM, fill rate). Header bidding and Prebid matter most for publisher-side jobs such as Freestar. OpenRTB fields, ads.txt, sellers.json and VAST were not found in any candidate report; they appear in postings and sample answers, so learn them to the one-line level. Candidate reports for ad tech support and data roles are old and few; the 2025 and 2026 OpenX reports mention only coding and general technical rounds.

### Cited Findings

#### Question frequency table (ad tech concepts)

| # | Question | Candidate reports | Prep guides | Postings that name it | Tag |
|---|---|---|---|---|---|
| 1 | "Explain programmatic advertising" / "Describe your experience with programmatic and real-time bidding" | up to 2 (AC5; the search summary did not say which Glassdoor page held "Explain programmatic advertising in detail") | 1 (AP1 question 9) | FreeWheel Buyer Cloud (DSP) | More important |
| 2 | "Do you have any exposure to ad tech?" | 1 (AC1, 2022) | 0 | Freestar Data Support Engineer (may say it can be learned on the job) | More important (have an honest answer) |
| 3 | Who does what: SSP, DSP, exchange, ad server | 0 | 1 (AP6) | Freestar (SSP and DSP data flows), FreeWheel | More important |
| 4 | CPM, eCPM, fill rate math | 0 | 2 (AP5; AP6 search summary "a two-line calculation to explain fill rate and CPM") | Freestar yield roles | More important |
| 5 | Header bidding and Prebid.js | 0 | 1 (AP2, header bidding and yield management) | Freestar (header bidding, Prebid.js, Google Ad Manager, AdX, Amazon TAM); PubMatic solutions engineer (Prebid and OpenWrap); a technical account manager posting (how Prebid.js affects deal priority) | More important for Freestar and publisher-side roles; Less important for FreeWheel |
| 6 | Privacy in ad tech: GDPR consent, CCPA opt-out, cookieless, Apple iOS tracking limits | 1 (AC4, iOS question, undated) | 1 (AP2) | none seen | Less important |
| 7 | OpenRTB bid request and response fields | 0 | 0 | a technical account manager posting asks for bidstream familiarity | Less important (know the outline) |
| 8 | ads.txt and sellers.json | 0 | 0 (appears only inside a sample answer in an ad ops guide) | none seen | Less important |
| 9 | VAST for video | 0 | 0 (appears only inside AP1's sample answers) | none seen | Less important |

- AP1 (titled 2025) says it covers "the 25 questions adtech teams ask most"; its ad tech questions are troubleshooting non-delivery, programmatic and RTB experience, and reporting discrepancies; SSP, DSP, header bidding, Prebid, fill rate, CPM, ads.txt and VAST appear only in its sample answers ([Final Round AI ad ops guide](https://www.finalroundai.com/blog/ad-operations-specialist-interview-questions)).
- Freestar Data Support Engineer (aggregator mirror, search summary): the team investigates revenue and performance data discrepancies; it asks for Airflow, Dataflow or dbt-style modeling, and ad tech knowledge of header bidding, Prebid.js, Google Ad Manager and AdX, Amazon TAM and A9, and SSP and DSP data flows; one line appears to say this "can be learned on the job", but which item it refers to is unclear ([Jooble mirror](https://sa.jooble.org/jdp/-5924310572024930831); [Danish mirror](https://dk.jooble.org/jdp/3603856501837219696)).
- Freestar Senior Yield Data Analyst (Built In, search summary): "Deep familiarity with header bidding, Prebid, SSPs, DSPs, ad serving, Google Ad Manager", Excel and Google Sheets, and SQL in another version ([Built In Freestar](https://builtin.com/job/senior-yield-data-analyst-ad-tech-experience-required/8531105)).
- PubMatic header bidding solutions engineer postings: onboarding publishers and deploying OpenWrap and Prebid, JavaScript customization, Python automation ([PubMatic posting](https://www.smartrecruiters.com/PubMatic/743999926565773), search summary).
- FreeWheel Data Engineer 2 (Reston): Buyer Cloud is FreeWheel's demand-side platform; the platform processes billions of ad events a day and delivers real-time and batch logs and troubleshooting products (local note `group-5-circleci-coinbase-comcast-confiant.md`, section 5, posting read 2026-12-15).

#### Minimum facts: OpenRTB 2.6 (IAB Tech Lab spec, checked)
All from the spec ([OpenRTB 2.6](https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md)):
- BidRequest: `id` and `imp` (at least one Imp) are required; `site` or `app`, `device` and `user` are recommended; `tmax`, `at`, `bcat`, `cur` and `source` (which can carry `schain`) are common.
- `at` is the auction type: 1 is first price, 2 is second price plus (the default).
- Imp: `id` is required, plus at least one of `banner`, `video`, `audio`, `native`; `bidfloor` is a CPM floor, `bidfloorcur` defaults to USD; private deals are in `pmp.deals`.
- BidResponse: `id` (of the request) and `seatbid`; each Bid needs `id`, `impid` and `price` (CPM). `nbr` gives a no-bid reason. HTTP 204 No Content is the usual no-bid reply.
- Notices: `nurl` is the win notice and does not by itself mean the ad was shown or billed; `burl` is the billing notice when the win becomes billable under exchange policy; `lurl` is the loss notice. `${AUCTION_PRICE}` is replaced with the clearing price.
- Privacy signals: `regs.gdpr` (0 or 1), `regs.us_privacy`, `regs.gpp` and `regs.gpp_sid`; `user.consent` holds the TCF consent string when GDPR applies.
- SupplyChain (`schain`): `ver`, `complete` and `nodes` ordered from seller to buyer; each node has `asi` (the domain of the SSP or exchange), `sid` (the seller's account ID in that system) and `hp` (1 if in the payment flow).

#### Minimum facts: ads.txt, app-ads.txt, sellers.json (IAB Tech Lab, checked)
- ads.txt lets publishers "publicly declare the companies they authorize to sell their digital inventory"; the current version is 1.1 (August 2022), which added OWNERDOMAIN and MANAGERDOMAIN; app-ads.txt 1.0 extends it to apps and connected TV stores ([IAB Tech Lab ads.txt](https://iabtechlab.com/ads-txt/)).
- Each record has the advertising system's domain, the publisher's account ID in that system, the relationship DIRECT (the seller owns the inventory) or RESELLER (sells someone else's), and an optional certification authority ID, such as a TAG ID ([Meta Audience Network authorized sellers doc](https://developers.facebook.com/documentation/audience-network/optimization/best-practices/authorized-sellers); [Microsoft Xandr ads.txt doc](https://learn.microsoft.com/en-us/xandr/industry-reference/xandr-support-for-ads-txt-and-app-ads-txt); [IAB ads.txt 1.0 spec, 2017](https://unruly.co/wp-content/uploads/2017/08/IABOpenRTBAds.txtSpecification_Version1_Final.pdf), all search summaries).
- sellers.json is posted by SSPs and exchanges so buyers can discover who sells or resells inventory; it complements ads.txt, and buyers use it to look up the identities of the nodes in the SupplyChain object ([IAB Tech Lab sellers.json](https://iabtechlab.com/sellers-json/)).

#### Minimum facts: header bidding and Prebid (prebid.org, checked)
- Header bidding collects bids from chosen demand partners before the ad server runs, so those bids compete with the ad server's direct and guaranteed campaigns; Prebid suggests "pre-ad server bidding" as a more accurate name. Steps: page loads, Prebid.js asks partners for bids, bids come back, the ad server is called with bids attached as key-values, the ad server picks the winner. Ad ops must create line items that match the key-values, or header bids are not considered ([Prebid intro to header bidding](https://docs.prebid.org/overview/intro-to-header-bidding.html)).
- Keys: `hb_pb` holds the price bucket, `hb_size` the creative size, `hb_adid` the ad ID; "send all bids" adds a bidder suffix to each key (for example `hb_pb_BidderA`) for per-partner reporting, while "send top price" sends one set ([Prebid send all vs top price](https://docs.prebid.org/adops/send-all-vs-top-price.html)).
- Troubleshooting: add `pbjs_debug=true` to the URL; check `pbjs.getConfig()` for timeout and price granularity; `pbjs.adUnits`; `pbjs.getBidResponses()` and `pbjs.getAllWinningBids()`; `pbjs.getAdserverTargeting()`; open the ad server console (`googletag.openConsole()` for Google Ad Manager); delay the ad server call (`disableInitialLoad()`) so key-values are set first; bids that return after the timeout are not sent to the ad server; missing line items for a price granularity cause bids to be rounded down; a `renderAd` event shows the bid won both auctions ([Prebid troubleshooting guide](https://docs.prebid.org/troubleshooting/troubleshooting-guide.html)).

#### Minimum facts: VAST (IAB Tech Lab, checked)
- VAST is "a universal XML schema for serving ads to digital video players"; the latest is 4.4.1 (responses declare version 4.4); VAST 4.3 was released December 2022; VPAID is deprecated and replaced by SIMID; VAST 4.1 added ad verification with Open Measurement ([IAB Tech Lab VAST](https://iabtechlab.com/standards/vast/)).
- An InLine response "contains the ad creative necessary to execute ad playback"; a Wrapper "points to a secondary server for another VAST response". The player fires all Impression URIs when the impression occurs. The Error element holds a URI with an `[ERRORCODE]` macro. Useful codes: 100 XML parsing error, 101 schema validation error, 301 timeout of a Wrapper's VAST URI, 302 wrapper limit reached, 303 no VAST response after one or more Wrappers, 401 media file not found, 402 media file timeout, 403 no supported media file, 405 problem displaying the media file, 900 undefined ([VAST 4.4 spec](https://github.com/InteractiveAdvertisingBureau/VAST/blob/master/VAST_4.4_spec.md)).

#### Minimum facts: metrics
- OpenRTB prices and floors are CPM, meaning price per 1,000 impressions ([OpenRTB 2.6](https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md)).
- Google Ad Manager distinguishes Ad Request eCPM (revenue per request, so it includes the effect of fill rate) from Matched eCPM (which removes fill rate), now the default in Ad Exchange ([Google Ad Manager help](https://support.google.com/admanager/answer/6334268?hl=en), search summary).
- Fill rate tells what share of requests became impressions ([AI Digital, eCPM, rCPM and fill rate](https://www.aidigital.com/blog/ecpm-rcpm-and-fill-rate), search summary). PracHub states it as "impressions divided by eligible ad opportunities" ([PracHub fill rate](https://prachub.com/interview-questions/find-the-cause-of-a-10-percent-decline-in-ad-fill-rate)).

#### Key terms (ad tech), one line each
- SSP and DSP: the SSP sells a publisher's ad space into auctions; the DSP bids on that space for advertisers. FreeWheel Buyer Cloud is a DSP (local note `group-5-circleci-coinbase-comcast-confiant.md`); PracHub frames the exchange or SSP as connecting eligible bids and DSPs as bidding for advertisers ([PracHub DSP](https://prachub.com/interview-questions/core-algorithms-inside-a-demand-side-platform-bidding-prediction-pacing-and-fraud), search summary).
- Header bidding: collecting bids from several demand partners before the ad server decides, so they compete with direct deals ([Prebid intro](https://docs.prebid.org/overview/intro-to-header-bidding.html)).
- OpenRTB bid request: the JSON message an exchange sends to bidders describing one or more ad slots, the site or app, the device, the user and privacy signals ([OpenRTB 2.6](https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md)).
- CPM and eCPM: price per 1,000 impressions, and actual revenue per 1,000 impressions (or per 1,000 requests, in Ad Request eCPM) ([OpenRTB 2.6](https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md); [Google Ad Manager help](https://support.google.com/admanager/answer/6334268?hl=en)).
- Fill rate: impressions served divided by ad requests or eligible opportunities ([PracHub fill rate](https://prachub.com/interview-questions/find-the-cause-of-a-10-percent-decline-in-ad-fill-rate)).
- ads.txt and sellers.json: the publisher's public list of who may sell its inventory, and the SSP's public list of who its sellers are ([IAB Tech Lab ads.txt](https://iabtechlab.com/ads-txt/); [IAB Tech Lab sellers.json](https://iabtechlab.com/sellers-json/)).

### Inferences
- Metric arithmetic (standard definitions; not checked against one primary source in this run): CPM cost = spend / impressions x 1,000; eCPM = revenue / impressions x 1,000; fill rate = impressions / requests. Example to say aloud: 2,000,000 requests, 1,500,000 impressions, $3,000 revenue gives a 75% fill rate and a $2.00 eCPM, or $1.50 revenue per 1,000 requests.
- For OpenX support (a sell-side role) and Freestar data support, the most useful depth is: the request path from page to Prebid to SSP to DSP and back, what a bid request carries, and why counts differ. For the FreeWheel Buyer Cloud data engineer job, the posting and reports point to streaming logs, SQL and Spark first; ad tech terms are context.
- Many interviewers will accept "I have not worked in ad tech; here is how I understand the flow", followed by a correct 60-second walk-through. AC1 shows the question is asked directly.

#### Draft 60-second answers

T1. "Explain programmatic advertising. What happens when a page loads an ad?" (More important)
> When a page with an ad slot loads, the publisher's code, often Prebid.js for header bidding, sends bid requests to several demand partners at once, usually SSPs and exchanges. Each SSP turns the slot into an OpenRTB bid request: a JSON message with the slot size, the site or app, the device, a user ID if allowed, consent signals and a floor price, and sends it to DSPs. A DSP works for advertisers; it decides in a few hundred milliseconds whether this impression fits a campaign and what to bid, as a CPM price. The best bids return to the page as key-values, the publisher's ad server, such as Google Ad Manager, compares them with its direct deals and picks a winner, and the creative renders. Then come the notices: win, billing, impression pixels. Along the way ads.txt and sellers.json let buyers check the seller is authorized, and the supply chain object lists every hop.

T4. "What is header bidding and how does Prebid fit with the ad server?" (More important for Freestar and publisher-side roles)
> Header bidding means asking several demand partners for bids before the ad server decides, so programmatic demand competes fairly with direct deals instead of only getting leftovers. Prebid.js is the open-source library most sites use for it. Each partner has an adapter; Prebid sends the requests in parallel, waits up to a timeout, and drops late bids. It then sets key-values on the ad request, such as hb_pb for the price bucket, hb_adid and hb_size, and the ad server needs matching line items for each price bucket. If a bucket has no line item, the bid is rounded down or lost. When Prebid's bid wins in the ad server, the Prebid creative renders the ad. Prebid Server moves the auction to a server, which helps page speed and apps. To debug, I would add pbjs_debug=true and check getBidResponses and getAdserverTargeting in the console.

T5. "Do you have ad tech experience?" (More important; reported once)
> Not in ad tech itself. What I bring is the data side your team works on: I have built pipelines that [ingest, deduplicate and reconcile event data at volume], written SQL to find where two sources disagree, and debugged systems end to end from logs. To prepare, I learned the flow from page to Prebid to SSP to DSP and back, read the OpenRTB request and response objects, and how ads.txt, sellers.json and the supply chain object let buyers check sellers. Where I would ramp up fastest is your reporting and log data, because discrepancy work is mostly careful joins on time zones, IDs and counting rules. Where I would need help early is your partners' specific setups and terminology, and I would ask for the runbooks and past tickets to learn from.

### Gaps
- No 2025 or 2026 report was found from an OpenX, Freestar, Magnite, PubMatic, Index Exchange or Trade Desk support, solutions or data role that names ad tech domain questions; the searches returned only software engineer reviews, coding rounds and aggregate ratings ([Glassdoor Magnite](https://www.glassdoor.com/Interview/Magnite-Interview-Questions-E4576454.htm); [Glassdoor PubMatic](https://www.glassdoor.com/Interview/PubMatic-Interview-Questions-E256835.htm)).
- VAST quartile tracking events (start, firstQuartile, midpoint, thirdQuartile, complete) are in section 3.14 of the VAST 4.4 spec, which was not reached in this run.
- The exact ads.txt line format was confirmed only through implementer docs and the 2017 version 1.0 spec, not the 1.1 spec text.
- Prebid Server details (how it differs from client-side, stored requests) were not checked.

## B2. Ad tech troubleshooting scenarios: discrepancies between two systems, fill rate drops, ads not delivering

### Takeaway
Troubleshooting is the most consistently named ad tech theme across prep guides (4 of 7) and it is the stated job of the Freestar Data Support Engineer role. The three scenarios are: two systems disagree on impressions or revenue, an ad or campaign is not delivering, and fill rate or revenue dropped. Google's own guidance gives the causes and steps for discrepancies; Prebid's guide gives the steps for a header bid that does not show.

### Cited Findings

| # | Scenario | Candidate reports | Prep guides | Postings | Tag |
|---|---|---|---|---|---|
| 1 | "Two platforms report different impression or revenue counts. What do you do?" | 0 | 1 (AP1 question 16) | Freestar Data Support Engineer ("revenue and performance data discrepancies") | More important |
| 2 | "An ad is not delivering. What do you check first?" / "Troubleshoot our platform" | 0 | 3 (AP1 questions 4 and intro; AP3; AP4 "under-delivering by 30%") | none | More important |
| 3 | "Fill rate dropped 10%. Find the cause." | 0 | 1 (AP5, data scientist, December 2026) | Freestar yield roles | More important for data and yield roles |
| 4 | "Tell me about a technical problem you solved" (ad tech flavored) | 1 (AC4, AppNexus) | 1 (AP7, RTB caching latency example) | none | More important (behavioral with technical depth) |

- Google Ad Manager lists these discrepancy causes: creative setup and macros, different impression counting and invalid traffic filtering, different IP-to-geography mapping, latency (users leave before a third-party creative loads), third-party outages, ad blockers, low impression goals (a small gap becomes a large percentage), passbacks and chained ad servers, third-party day or time targeting, third-party frequency capping, and multi-use creatives ([Google Ad Manager, investigate report discrepancies](https://support.google.com/admanager/answer/6160380?hl=en)).
- Google's thresholds: under 20% is acceptable for third-party creative types, and each extra third-party server in a chain can add up to 20%; under 2% for Campaign Manager 360 tags ([Google Ad Manager, investigate report discrepancies](https://support.google.com/admanager/answer/6160380?hl=en)). A vendor blog cited in search results says "According to the IAB, any discrepancy below 10% is acceptable" ([Setupad](https://setupad.com/blog/ad-discrepancy-tracking/), search summary); the IAB source behind that figure was not found, so treat 10% as an industry rule of thumb and 20% as Google's documented figure.
- Google's steps: confirm both reports cover the same date range, time zone and line items and exclude unfilled impressions; investigate while the line item is still live; check creative setup and macros; review counting, geography, targeting and frequency capping differences; prepare date-level reports from both systems and a live or test page (or a Charles proxy session for apps) before contacting support; if unresolved, agree acceptable terms with the advertiser in advance ([Google Ad Manager, investigate report discrepancies](https://support.google.com/admanager/answer/6160380?hl=en)).
- A GumGum engineering post traced a DSP discrepancy to the DSP's tracker firing inside creative markup that sometimes did not load, and used debug pixels at checkpoints in the render flow to find it; the post notes the DSP paid for fewer impressions than GumGum paid publishers for ([GumGum tech blog](https://medium.com/gumgum-tech/how-updating-legacy-iframe-creation-saved-gumgum-thousands-in-lost-revenue-due-to-dsp-discrepancies-3feb7ca8bb11), search summary, date not checked).
- OpenRTB's win notice does not by itself mean the ad was delivered, viewed or billed, and billing is signaled separately by `burl` ([OpenRTB 2.6](https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md)). This is a common root of "the exchange counted a win, the advertiser counted no impression".
- Prebid's checklist for a header bid that does not show: timeouts, price granularity line items, ad server call delayed until key-values are set, order active, higher-priority campaigns, and the `renderAd` event ([Prebid troubleshooting guide](https://docs.prebid.org/troubleshooting/troubleshooting-guide.html)).
- For video, VAST error codes 301, 302 and 303 point at wrapper chains (timeouts, too many hops, no ad at the end), and 401 to 405 at the media file ([VAST 4.4 spec](https://github.com/InteractiveAdvertisingBureau/VAST/blob/master/VAST_4.4_spec.md)).

### Inferences

#### Draft 60-second answers

T2. "Our numbers and a partner's numbers differ by 15%. How do you investigate?" (More important)
> First I check whether 15% is unusual. Some gap is normal because systems count at different points: an ad server may count when it sends the ad, the other side when the creative renders, and each filters invalid traffic its own way. Google, for example, treats under 20% as normal for third-party creatives. Then I make the comparison fair: same date range, same time zone, same line items or deal IDs, unfilled impressions excluded. Next I break the gap down by day, hour, device, browser, geography, creative and partner, because a real problem usually sits in one slice, such as one browser, one app version or one wrapper chain. Then I test that slice: load a live page with network tools and check which pixels fire, check tag macros, ad blockers and passbacks. I write up the evidence, with date-level reports from both sides, and agree a tolerance with the partner so the next gap is caught early.

T3. "Fill rate dropped 10% yesterday. Find the cause." (More important for data and yield roles)
> I first confirm it is real and not measurement: did the dashboard, the definition, or the time zone change, and did both requests and impressions move, or only one? Fill rate is impressions over requests, so a jump in requests, for example from new low-quality traffic or a new ad unit, lowers it without losing any revenue. Then I split by the usual dimensions: demand partner, ad unit, geography, device, browser and app version, and compare with the same day last week. A drop concentrated in one partner points at their side, such as a bidder adapter error, a timeout, or a blocked account, so I check ads.txt and the partner's status. Concentrated in one browser or app version points at a code or privacy change. Across everything points at our side: a deploy, a floor price change, a Prebid timeout change or the ad server setup. I would check the deploy and config logs for that time and work forward from there.

T6. "An advertiser says their campaign is not delivering. What do you check first?" (More important)
> I start with the simple blockers before the clever ones. Is the line item or deal active, with flight dates that include today, and is there budget left? Is the targeting so narrow that little inventory matches, for example one city on one device, or does a frequency cap or brand-safety block stop it? Is the bid below the floor for the inventory it targets? Are creatives approved, the right sizes and formats, and do their tags load without errors? For a programmatic deal, is the deal ID set up the same on both sides and is the DSP actually bidding on it; the bid logs show whether we sent requests and what came back, including no-bid reasons. If all of that looks right, I compare forecasted against actual requests to see whether the inventory simply is not there, and I tell the customer what I found, what I changed and when I will check again.

### Gaps
- The IAB or MRC document behind "under 10% is acceptable" was not found or checked; nor were the IAB and MRC impression measurement guidelines on when an impression counts (served vs begun to render).
- No candidate report from 2025 or 2026 describes a live ad tech troubleshooting exercise in a support or data interview; the scenarios above come from prep guides, Google's and Prebid's documentation, and the Freestar posting.

# audits: working note (2026-12-23)

Key `audits`, subjects `audit-controls` ("Audits and controls: SOX, SOC reports and audit data") and `fin-records` ("Records rules at financial firms: capture, archive and legal holds"). The draft is `drafts/audits.json` in the coordinator's scratch folder. Question ids ghr-65 to ghr-76; ghr-77 and ghr-78 are unused.

## What the draft holds

| Section id | Subject | Title | Tags |
| --- | --- | --- | --- |
| ghr-sox-itgc | audit-controls | SOX IT general controls: what auditors test | pm More important, devops Less important |
| ghr-soc-reports | audit-controls | SOC reports: SOC 1, SOC 2, Type I and Type II | pm Less important |
| ghr-audit-data | audit-controls | Audit data basics: trial balance, mapping and control matrix | solutions Less important, pm Less important |
| ghr-comms-records | fin-records | Records rules for messages: SEC 17a-4, FINRA 3110, CFTC 1.35 | solutions More important |

Questions: ghr-65 to ghr-67 (SOX ITGCs), ghr-68 to ghr-70 (SOC reports), ghr-71 to ghr-73 (audit data), ghr-74 to ghr-76 (communications records).

Terms added (20; none existed when checked): it-general-controls, privileged-access, soc-1-report, soc-type-1-type-2, complementary-user-entity-controls, carve-out-method, bridge-letter, trial-balance, chart-of-accounts-mapping, risk-and-control-matrix, pbc-list, material-weakness, significant-deficiency, sec-rule-17a-4, worm-storage, finra-rule-3110, cftc-rule-1-35, legal-hold, ediscovery, off-channel-communications.

Not added because the site already has them: `separation-of-duties` and `access-review` (both added on 2026-12-23 by the gaps-infra session in `site/data/t/gaps-infra.js`; I had drafted my own and dropped them when the render check flagged the clash), `soc-2-report`, `audit-log`, `cab`, `general-ledger`, `journal-entry`, `field-mapping`, `least-privilege-agent`, `scim`, `discovery`, `privilege-creep`. My cards name them in `see`.

## Sources read

Dates are the publication date where known, then the date read (all read 2026-12-23 unless noted).

SOX and internal control over financial reporting
- https://www.law.cornell.edu/uscode/text/15/7262 (15 U.S.C. 7262, SOX section 404): 404(a) management's yearly assessment of ICFR; 404(b) auditor attestation under PCAOB standards, not for emerging growth companies; 404(c) exemption for issuers that are neither accelerated nor large accelerated filers.
- https://www.law.cornell.edu/cfr/text/17/240.13a-15 (17 CFR 240.13a-15): the definition of ICFR in (f) (records that accurately reflect transactions, recording to permit the statements, spending only with authorization, timely prevention or detection of unauthorized use of assets); the yearly evaluation.
- https://www.law.cornell.edu/cfr/text/17/229.308 (Regulation S-K Item 308): management must disclose material weaknesses and is not permitted to conclude ICFR is effective with one or more.
- https://www.sec.gov/rules/interp/2007/33-8810.pdf (SEC interpretive release 33-8810, 2007, effective 2007-06-27), section on IT general controls: the areas "program development, program changes, computer operations, and access to programs and data"; evaluate only the ITGCs needed for the other controls that address financial reporting risks; ITGCs alone ordinarily do not address those risks.
- https://pcaobus.org/oversight/standards/auditing-standards/details/AS2201 (PCAOB AS 2201): Appendix A definitions of deficiency, significant deficiency and material weakness; .02 (ICFR not effective with a material weakness); walk-throughs (.37 to .38); design test (.42) and its note on smaller companies with limited chances to segregate duties and alternative controls; operating test (.44, .45); interim testing and roll-forward (.55, .56); communications (.78 material weaknesses to management and the audit committee in writing, .80 significant deficiencies to the audit committee, .81 all deficiencies to management); adverse opinion for a material weakness; Appendix B on service organizations (reports on controls and operating effectiveness, time between the report and the assessment date).
- https://pcaobus.org/oversight/standards/auditing-standards/details/AS1105 (PCAOB AS 1105): .10 test the accuracy and completeness of information the company produces, or the controls over it; inquiry alone is not sufficient evidence (note to .17).
- https://www.sec.gov/Archives/edgar/data/1459200/000145920026000005/alrm-20251231.htm (Alarm.com Form 10-K for 2025, filed 2026): cover page marks it a large accelerated filer and checks the box for the auditor's attestation on ICFR. Item 9A was not reached (the fetched text was cut off), so the draft uses only the cover page.
- Verisign's 10-K for 2025 (filed 2026-02-05) is listed in the Verisign card's sources; I used it only for "Verisign files a 10-K too".

SOC reports
- https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-1 (no date on the page): SOC 1 is meant for user entities and the CPAs who audit their financial statements, on controls relevant to their ICFR.
- https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2 (no date): the five categories, from the title of the SOC 2 guide.
- https://www.aicpa-cima.com/resources/article/explore-soc-for-service-organizations-information-for-cpas (2021-10-18, preview only): SOC 1 (ICFR), SOC 2 (Trust Services Criteria) and SOC 3 (Trust Services Criteria for General Use Report).
- https://www.aicpa-cima.com/resources/download/2017-trust-services-criteria-with-revised-points-of-focus-2022 (2023-09-30): the five categories. It does not say whether security must be in every SOC 2, so the draft does not say so.
- https://www.aicpa-cima.com/news/article/aicpa-proposes-update-of-soc-2-r-trust-services-criteria-to-enhance-the-relevance-usability-and-value-of-cpas-reports (2026-10-28): read to check the existing `ind-saas` line on the 2027 draft criteria; it is right (comments to 2027-01-15, for engagements beginning on or after 2027-12-31).
- https://www.gao.gov/assets/gao-25-107705.pdf (GAO and CIGIE Financial Audit Manual, Volume 1, June 2025), glossary: Type 1 report (as of a specified date), Type 2 report (throughout a specified period), complementary user entity controls, compensating control.
- https://www.gao.gov/assets/gao-26-107706.pdf (Volume 2, June 2026), section 640 and tool 640 A: Type 1 and Type 2 reports issued under AT-C 320; inclusive and carve-out methods quoting AT-C 320.08; for carved-out subservice organizations the user auditor must get evidence another way (AU-C 402.18); for a period gap, reviewing a bridge or gap letter, a report for another period, or testing controls, plus asking management about changes; checking exceptions, CUECs and subservice organization controls, then compensating controls.
- https://learn.microsoft.com/en-us/compliance/regulatory/offering-soc-2 (updated 2026-06-02): SOC 2 Type 2 under SSAE No. 18 (AT-C 105 and 205), the AICPA SOC 2 guide and TSP section 100; October 1 to September 30 report periods; Type 1 mid-year for new services; reports a few months after the period; bridge letters each quarter, "self-attestations by Microsoft, not reports based on examinations by the auditor".

Coinbase (coinbase.com refuses automated reads with HTTP 403; see "Left out")
- https://www.coinbase.com/prime/custody, seen as a search summary: Coinbase Custody Trust Company maintains SOC 1 Type II and SOC 2 Type II audits by Deloitte & Touche. The card's source [8] (Help Center, also a search summary) says the same.
- https://www.coinbase.com/blog/announcing-soc-2-type-1-for-coinbase-staking, seen as a search summary: dated 2025-04-02, updated 2025-07-29, SOC 2 Type 1 for staking, by Deloitte.
- https://www.coinbase.com/blog/coinbase-inc-completes-initial-prime-broker-prime-soc-1-and-soc-2-type-2, title seen in search results; CoinDesk (2022-12-13, secondary) dates it and names Deloitte. Used only for "initial SOC 1 and SOC 2 Type 2 reports for Prime".
- A 2020 Cointelegraph article in the same search names Grant Thornton for Custody's first reports. Older and secondary; not used.

Audit data (Fieldguide)
- https://help.fieldguide.io/en/articles/9648336-set-up-a-trial-balance-sheet (the page said "updated over 3 weeks ago"): required columns, account types, unique account numbers, the optional Group Number column, AI group suggestions from the firm's chart of accounts, Finalize Import disabled until every account has a group, "Unbalanced" when the values do not add up to 0 (import still allowed), 6,000-row cap.
- https://help.fieldguide.io/en/articles/7207218-import-a-sheet (updated 2026-10-22): the risk control matrix sheet holds controls, tests and other control data; Control Activity and Section required; blank Control Key gets an automatic unique key; one CSV template per sheet; imports only into a sheet with no rows; preview with a count of rows with warnings.
- https://changelog.fieldguide.io/prepared-by-client-a-dedicated-folder-for-client-request-files-341588, seen as a search summary: PBC means prepared by client; new requests default to that folder.
- The posting (https://jobs.ashbyhq.com/fieldguide/90964e57-fed2-457b-9119-dd09f4249d35), through the saved copy `career-data/jds/037-2026-12-18_fieldguide_implementation-analyst.md`: "importing trial balances, control matrices, mapping fields, validating configurations".

Records rules
- https://www.law.cornell.edu/cfr/text/17/240.17a-4 (17 CFR 240.17a-4): (b)(4) communications for not less than 3 years, the first 2 easily accessible; (a) certain 17a-3 records 6 years; (f)(2)(i)(A) the time-stamped audit trail, (f)(2)(i)(B) non-rewriteable, non-erasable format, (f)(2)(ii) automatic verification, (f)(2)(iv) download and transfer with the audit trail in human-readable and reasonably usable electronic format, (f)(2)(v) backup, (f)(3)(v) undertakings by a designated executive officer or designated third party; (j) prompt production.
- https://www.sec.gov/newsroom/press-releases/2022-187 (2022-10-12): the amendments add an audit-trail alternative to WORM, for broker-dealers and security-based swap entities.
- https://www.sec.gov/files/34-96034-fact-sheet.pdf (2022-10-12): recreation of an altered, overwritten or erased original; designated executive officer; notice to the examining authority dropped.
- https://www.sec.gov/rules-regulations/staff-guidance/trading-markets-frequently-asked-questions/rule-amendments-broker (last reviewed 2026-01-06): effective 2023-01-03, compliance date 2023-05-03.
- https://www.finra.org/rules-guidance/rulebooks/finra-rules/3110: (b)(4) review of correspondence and internal communications by a registered principal, evidenced in writing; supplementary material on risk-based review, what the evidence must show, "merely opening a communication is not sufficient review", delegation, retention under SEA Rule 17a-4(b).
- https://www.finra.org/rules-guidance/rulebooks/finra-rules/4511: 6 years where no period is set; format under 17a-4.
- https://www.finra.org/rules-guidance/rulebooks/finra-rules/2210: correspondence is a message to 25 or fewer retail investors within any 30 calendar-day period.
- https://www.law.cornell.edu/cfr/text/17/1.35 (read twice on 2026-12-23): (a)(1) FCMs, RFEDs and introducing brokers with more than $5 million in aggregate gross revenues over the preceding three years; (a)(1)(iii) oral and written communications that lead to execution, and the channels; (a)(2), (a)(3) and (a)(6) members and other introducing brokers keep written ones only or transaction records only; (a)(4) floor brokers keep oral pre-trade communications; (a)(5) identifiable by transaction; (a)(8) retention under 1.31.
- https://www.law.cornell.edu/cfr/text/17/1.31: (b)(2) oral communications at least 1 year; (b)(3) other records at least 5 years; (b)(4) electronic records readily accessible for the whole period; (c) authenticity; (d) production.

Off-channel cases and the December 2026 proposal
- https://www.sec.gov/news/press-release/2021-262 (2021-12-17): J.P. Morgan Securities, $125 million; texts, WhatsApp and personal email from at least January 2018 to November 2020; managing directors among the users.
- https://www.cftc.gov/PressRoom/PressReleases/8470-21 (2021-12-17): JPMorgan entities, $75 million.
- https://www.sec.gov/news/press-release/2022-174 (2022-09-27): 16 firms (15 broker-dealers, 1 adviser), combined penalties of more than $1.1 billion.
- https://www.cftc.gov/PressRoom/PressReleases/8599-22 (2022-09-27): 11 firms, "over $710 million" (the listed amounts add to $711 million); personal texts, WhatsApp, Signal.
- https://www.sec.gov/newsroom/press-releases/2024-186 (2024-11-22): fiscal year 2024, more than $600 million against more than 70 firms; more than 100 firms and more than $2 billion since December 2021.
- https://www.sec.gov/newsroom/press-releases/2025-6 (2025-01-13): 12 firms (9 advisers, 3 broker-dealers), $63.1 million.
- https://www.sec.gov/files/litigation/opinions/2025/34-102860.pdf (2025-04-14): the Commission denied motions by firms under 16 settled orders to change their undertakings. Read for context; not used in the draft.
- https://www.sec.gov/newsroom/press-releases/2026-34 (2026-04-07): since fiscal year 2022, 95 actions and $2.3 billion in penalties; "no direct investor harm"; "a misallocation of Commission resources".
- https://www.sec.gov/newsroom/press-releases/2026-127-sec-proposes-amendments-modernize-investment-adviser-recordkeeping-rule-address-channel (2026-12-10), https://www.sec.gov/files/34-107098-fact-sheet.pdf (2026-12-10) and https://www.sec.gov/rules-regulations/2026/12/s7-2026-42: the proposal is confirmed on sec.gov. Releases 34-107098 and IA-7044, file S7-2026-42, comments due 2027-02-12, status Proposed. The fact sheet lists three conditions for the safe harbor: written policies and procedures reasonably designed to detect and prevent unapproved communications; a review at least annually with prompt action on deficiencies; records of the policies, the reviews and compliance. Covered entities: advisers, broker-dealers, security-based swap dealers, major security-based swap participants, municipal advisors and NRSROs.

Legal hold, eDiscovery and the employer
- https://www.law.cornell.edu/rules/frcp/rule_37: 37(e) lost electronically stored information; measures no greater than needed to cure prejudice; on intent to deprive, a presumption, an adverse-inference instruction, dismissal or default.
- https://www.law.cornell.edu/rules/frcp/rule_34: requests for electronically stored information; production as ordinarily maintained or in a reasonably usable form.
- https://www.niceactimize.com/compliance/communication-compliance.html: Compliance Assurance (scheduled automated tests of network, gateway, PBX, recording, audio quality, archiving and retention, with notifications), Retention Management (bulk litigation holds, up to 6 million a day), Teams, mobile, WhatsApp and WeChat capture. The page names no regulation and does not mention WORM or eDiscovery export.
- https://www.nice.com/press-releases/nice-actimize-launches-archivex-a-comprehensive-communications-archiving-and-records-management (2024-03-05): more than 100 communication types, WORM-compliant archiving, retention limits per type, 99.99% availability SLA, buy-side, sell-side, trading platforms, insurance and wealth management.

## Why each item has its tags

Sections
- ghr-sox-itgc. pm More important: Alarm.com (#69), Program Manager, Corporate IT, is open (Applied); the card's panel or final round (More important) lists "change control in an audited company (SOX, SOC 2)" as a likely question inferred from the posting, the posting prefers SOX, SOC 2 and ISO 27001 experience, and the card's Missing list names SOX IT general controls. devops Less important: Verisign (#39) is a public company and its posting names maintenance under change management and access provisioning; the card's hiring manager round may ask about onboarding and removing access, but nothing points to SOX itself. support was in my first draft for Sardine (#168) and is now left out: Sardine is not under SOX, and the access lifecycle and offboarding record it needs are now in the subject `access-life` ("Access lifecycle: joiners, movers and leavers", added by gaps-infra on 2026-12-23), which the section links. I also dropped my follow-up on the offboarding record for the same reason.
- ghr-soc-reports. pm Less important: Coinbase (#138) is open; its card lists what a SOC 1 Type II on a custodian means as missing, but the posting names controls and no audit, and no round is known to test it (the card's `ind-sec` line says the same). Alarm.com (#69) is named as a further use because a SOX auditor can rely on vendors' SOC 1 reports (AS 2201 Appendix B).
- ghr-audit-data. solutions Less important: Fieldguide (#37) named the work, but its posting closed (HTTP 404 on 2026-12-23), so it cannot be More important. pm Less important: Alarm.com (#69), where the auditors' control matrix and request list shape what Corporate IT must produce; no round tests it.
- ghr-comms-records. solutions More important: NICE (#184) is open; the card's hiring manager conversation (More important) expects an off-channel question and its strong answer cites Rule 17a-4 and FINRA Rule 3110; the demo (More important) storyboard shows capture, archive, review, search and export, and a legal hold; the posting makes SEC, FINRA and CFTC rules and the off-channel focus a core duty.

Questions take the tags of their section for the roles they test: ghr-65 pm More important; ghr-66 and ghr-67 pm More important, devops Less important; ghr-68 to ghr-70 pm Less important; ghr-71 to ghr-73 solutions and pm Less important; ghr-74 to ghr-76 solutions More important. Types: definition (ghr-65, ghr-68, ghr-72), calculation (ghr-66, ghr-70, ghr-71, ghr-74), case or "check first" (ghr-67, ghr-73), trap (ghr-69, ghr-75, ghr-76).

Terms take the tag of the section that uses them most: it-general-controls and privileged-access pm More important and devops Less important; material-weakness pm More important; significant-deficiency pm Less important; the SOC terms (soc-1-report, complementary-user-entity-controls, carve-out-method, bridge-letter) pm Less important, and soc-type-1-type-2 also solutions Less important, because `design-access` (a solutions subject) uses "Type 1 report" and "Type 2 report"; the audit data terms solutions Less important (and pm for trial-balance, risk-and-control-matrix and pbc-list); the six records terms solutions More important. `local: true` is set for carve-out-method ("carve-out" is common in legal text) and chart-of-accounts-mapping ("chart of accounts" appears in accounting texts elsewhere). I did not use "RCM" as a match word, because healthcare texts use it for revenue cycle management, or "SoD" and "TB".

## Left out, and why

- PCI DSS, HITRUST, CMMC, FedRAMP and evidence from infrastructure work: the sec-frameworks writer's subject; ghr-sox-itgc links it. SIPREC and voice capture technology: not this brief.
- The access lifecycle as a process (joiners, movers, leavers, access reviews): now in `access-life`; linked, not repeated.
- Sample sizes for control tests: no primary source gives numbers; audit firms set their own. The draft gives none and the example uses a sample of 25 only as an illustration.
- Whether security must be in every SOC 2, and what a qualified or adverse SOC opinion says in detail: not confirmed from free AICPA pages, so not stated. The draft says only to read which objectives a modified opinion names.
- The AT-C 320 text itself: AICPA standards are behind a sign-in. GAO's manual quotes AT-C 320.08, and that quote is used.
- Coinbase's own pages: coinbase.com refused automated reads (HTTP 403), the fetch tool cannot open web.archive.org, and a direct download of the archived copies was blocked by this session's permission check, so I did not try another way. The Coinbase facts come from search summaries of Coinbase's pages and from the card, and the draft says so.
- Alarm.com's Item 9A (management's ICFR conclusion and the auditor's report) was not reached; only the cover page is used.
- FINRA's own off-channel cases, the CFTC's total since 2021, and the SEC's 2024 action against 26 firms (seen only in a search summary): not used. The draft gives the SEC's own total and two CFTC orders.
- Other recording rules a NICE buyer may have, such as the CFTC's swap dealer rules, FINRA Rule 3170 (the taping rule) and MiFID II: not checked, so left out. Rule 204-2 for advisers is only named.
- Fieldguide's behavior when a trial balance is replaced: not read, so the draft gives general advice only.

## Errors and issues in existing texts

- No factual errors found in the texts read for this topic: `industry#sec-rules` and its spoken answer (`ind-sec`), `design#security` (`design-access`), `industry#saas-rules` (`ind-saas`, including the 2027 criteria dates, checked against the AICPA release of 2026-10-28) and the Microsoft 365 recovery text in `it-desk`.
- Wording, minor: `industry#sec-rules`, table row "SOC 2 Type II: an auditor's report that proves controls worked over months". An auditor's report gives reasonable assurance; "proves" overstates it.
- What the existing cards lack: `access-review` does not say that the list being reviewed must come from the system itself, or the review is not evidence; `separation-of-duties` does not cover the build and deploy split or the compensating control when a small team cannot split duties (AS 2201's note on smaller companies). ghr-sox-itgc covers both.
- Not a site text: the NICE card (`nice-product-solution-consultant.md`, "News to use") lists "training" among the safe harbor's conditions, citing WilmerHale. The SEC fact sheet lists three conditions and does not mention training; the proposing release may, but I did not read it.
- Not a site text: the sec-frameworks draft links `subject.html?id=audit-controls` with the text "SOX IT general controls: what auditors test", which is my section's title, not the subject's name.

## Checks run

- `node -e 'JSON.parse(...)' drafts/audits.json`: parses. Em and en dash count in the draft: 0. `node render.js --check`: exit 0 on the final draft; it first flagged my `separation-of-duties` and `user-access-review` cards against the new gaps-infra cards, and both were dropped.
- Every question has 4 options, one right answer with an empty `w`, and a reason for each wrong option.
- Numbers recomputed with node: change test 2 / 25 = 8%, 1 / 25 = 4%, 4 / 180 = 2.2%, 2 / 180 = 1.1%, 180 - 176 = 4 (the example first used 240 deploys and was changed to 180 so it would not repeat the sec-frameworks example's 240 changes and 25 samples); SOC coverage 9 of 12 months = 75%, gap 3 months, 1 / 40 = 2.5%; trial balance 120,000 - 15,000 - 50,000 + 200,000 + 145,000 = 400,000, corrected sum 0, debits and credits 265,000 each, net income 55,000, 15,000 + 50,000 + 55,000 = 120,000; quiz trial balance sum 30,000, corrected 0, debits and credits 110,000 each, other wrong signs 104,000, 190,000 and 80,000; dates 2026-03-16 plus 1, 2 and 3 years = 2027-03-16, 2028-03-16 and 2029-03-16; J.P. Morgan $125 million + $75 million = $200 million.

# Privacy beyond HIPAA: working note for the key `privacy` (2026-12-23)

Writer's note for the session "gaps-health-risk". The draft is `drafts/privacy.json` in the coordinator's scratch folder, outside the repository; the coordinator renders it into the site. Subject: `privacy-laws`, "Privacy beyond HIPAA: employee data and consumer health data".

## What the draft holds

| Kind | Ids | Tags |
|---|---|---|
| Section | `ghr-employee-privacy`, "Employee data across countries: GDPR, works councils and US laws" | data-ai More important, analyst Less important; display tag More important |
| Section | `ghr-consumer-health`, "Consumer health data in marketing, outside HIPAA" | analyst More important |
| Questions | ghr-93, ghr-94, ghr-95 (employee data); ghr-96, ghr-97, ghr-98 (consumer health data) | same as their section |
| Terms | gdpr, ccpa, lawful-basis, works-council, eu-us-data-privacy-framework, standard-contractual-clauses, data-subject-access-request, consumer-health-data, my-health-my-data-act, health-breach-notification-rule, tracking-pixel, server-side-tagging, sensitive-personal-information | see "Why each item has its tags" |

Ids ghr-99 to ghr-102 are unused.

## Why each item has its tags

- `ghr-employee-privacy`, data-ai More important: vCluster Labs, People Engineer (AI Engineer for HR) (#64, `vcluster-labs-people-engineer.md`). The posting makes access controls and privacy for sensitive employee information a duty ("Trust and Discretion"), and the company is growing across more than 20 countries with employer of record models (posting, `jds/064-...`). The card's panel round, marked More important, lists designing the HR answer bot, including how it avoids leaking someone's pay or leave, and its prep for The Challenge asks for a one-page design of that bot (both marked inferred from the posting). The card's "Missing from the site" list names this gap.
- Same section, analyst Less important: Deepgram, People AI Operations Specialist (#158, `deepgram-people-ai-operations-specialist.md`). The site files this title under bizops as well as ai-eng. The posting names protecting sensitive employee data and safeguards for sensitive People workflows; the card expects a question on how pay and equity data stay protected (inferred). No round is known to test the law itself, and the brief caps it at Less important.
- `ghr-consumer-health`, analyst More important: RVO Health, Data Analyst (Optum Perks) (#50, `rvo-health-data-analyst.md`). The card's list of site topics marks "the consumer health privacy laws beyond HIPAA" as More important, its "Missing from the site" list names this gap, and the posting asks the analyst to set up tracking upstream. The card's team interview (no reports) is expected to ask about tracking requests and testing (inferred).
- Questions take their section's tags. Terms: the employee-data terms (gdpr, lawful-basis, works-council, eu-us-data-privacy-framework, standard-contractual-clauses, data-subject-access-request) take data-ai More important and analyst Less important. The consumer-health terms (consumer-health-data, my-health-my-data-act, health-breach-notification-rule, tracking-pixel, server-side-tagging) take analyst More important. `ccpa` and `sensitive-personal-information` serve both sections, so data-ai More important and analyst More important.
- Not tagged: Lattice, GTM Engineer (#178): its posting names no privacy duty and no round is known. Carrot, BI and Analytics Engineer (#55): its privacy policy says it acts as a HIPAA business associate to benefit plans, which `health` already covers, and it has no consumer health data section. Optum (#47) has closed.

## Match words chosen to avoid clashes

- `standard-contractual-clauses` matches only the full phrase. "SCC" already means Virginia's State Corporation Commission in `industry#dc-rules` and `industry#dc-new`.
- `sensitive-personal-information` does not match "SPI", which is the schedule performance index in `pm-cost`, `pm-p6`, `pm-forecast` and the term `spi`.
- `tracking-pixel` matches "tracking pixel", "Meta Pixel" and "web beacon", never "pixel" alone, which `industry#ad-money` uses for ad viewability.
- `server-side-tagging` is local (the brief asked for it); "server container" could appear in container texts.
- `data-subject-access-request` does not match "right of access", which HIPAA texts also use.
- `gdpr` and `ccpa` had no cards (checked in `all-terms.txt`), so I added them. Another writer may add the same ids; keep one.

## Sources read

Employee data (section `ghr-employee-privacy`):

| Source | Date | Fact it supports |
|---|---|---|
| EUR-Lex, Regulation (EU) 2016/679 (GDPR), https://eur-lex.europa.eu/eli/reg/2016/679/oj (read through the Publications Office copy, CELEX 32016R0679) | 2016-04-27 | Recital 43 and Article 7(4): consent not free where there is a clear imbalance; Article 88 and Recital 155: national employment rules and works agreements; Article 9(2)(b); Article 5(1)(c) and (e); Article 12(3): one month, two more months if the person is told within the first; Article 15(3) and (4): copy, not to hurt others' rights |
| EDPB Guidelines 05/2020 on consent, https://www.edpb.europa.eu/documents/guideline/guidelines-052020-on-consent-under-regulation-2016679_en | adopted 2020-05-04 | Paragraphs 21 to 23: most processing at work cannot and should not rest on employee consent; paragraph 30: the contract covers salary and bank details |
| EDPB Guidelines 01/2022 on the right of access, https://www.edpb.europa.eu/documents/guidelines/guidelines-012022-on-data-subject-rights-right-of-access_en | version 2.0 adopted 2023-03-28; version 2.1 of 2024-05-30 made minor corrections | Examples 32 and 33: a request on 5 March is due 5 April; a request on 31 August is due 30 September; counting under Regulation 1182/71 |
| CJEU C-65/23, MK v K GmbH, CELEX 62023CJ0065 | 2024-12-19 | Works agreements under Article 88 must still meet Articles 5, 6(1) and 9; courts may review necessity; the facts: Workday test from 2017, 10 fields in Annex 2 of the works agreement of 2017-07-03, dummy data argument |
| CJEU C-34/21, CELEX 62021CJ0034 | 2023-03-30 | National employee data rules that miss Article 88(2) must be disregarded (background only, not in the draft) |
| Bundesarbeitsgericht press release 20/25 on 8 AZR 209/21, https://www.bundesarbeitsgericht.de/en/presse/schadenersatz-nach-datenschutz-grundverordnung-dsgvo-betriebsvereinbarung-workday | 2025-05-08 | EUR 200 awarded, EUR 3,000 claimed; extra data "such as" salary, home address, date of birth, marital status, social security number, tax ID; not necessary under Article 6(1)(f); the harm is the loss of control |
| Works Constitution Act, English translation by the Federal Ministry of Labour's language service, https://www.gesetze-im-internet.de/englisch_betrvg/englisch_betrvg.html | read 2026-12-23; includes amendments to 2024-07-19 | Section 1(1): five or more permanent employees with voting rights; section 87(1) no. 6 and 87(2); section 76: equal members and an independent chair; section 80(3): an expert is deemed necessary for AI; section 90(1) no. 3: AI in working procedures; section 95(2a) |
| Bundesarbeitsgericht 1 ABR 16/23, https://www.bundesarbeitsgericht.de/wp-content/uploads/2024/11/1-ABR-16-23.pdf | 2024-07-16 | A device is "designed to" monitor when it is objectively suitable ("objektiv geeignet"); intent does not matter |
| Commission Implementing Decision (EU) 2023/1795 (DPF), CELEX 32023D1795 | 2023-07-10 | Adequacy for certified US organisations; HR data needs the HR commitment in the self-certification and cooperation with EU data protection authorities |
| Commission page on EU-US data transfers, https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/eu-us-data-transfers_en | read 2026-12-23 | US safeguards apply to transfers whatever the tool; the page names no court ruling |
| Commission report COM(2024) 451, CELEX 52024DC0451 | 2024-10-09 | First periodic review of the DPF (background, not in the draft) |
| General Court T-553/23, Latombe v Commission, CELEX 62023TJ0553 | 2025-09-03 | Action dismissed |
| Official Journal C/2025/6610, appeal C-703/25 P, https://eur-lex.europa.eu/eli/C/2025/6610/oj | published 2025-12-22 | Appeal lodged 2025-10-31; the Publications Office had no judgment, opinion or order (CELEX 62025CJ0703, 62025CC0703 and 62025CO0703 returned 404) on 2026-12-23 |
| Commission Implementing Decision (EU) 2021/914 (SCCs), CELEX 32021D0914 | 2021-06-04 | Four modules; Clause 14 local laws assessment |
| GOV.UK, UK-US data bridge factsheet, https://www.gov.uk/government/publications/uk-us-data-bridge-supporting-documents/uk-us-data-bridge-factsheet-for-uk-organisations | read 2026-12-23 | Transfers from 2023-10-12 to companies on the UK Extension; HR data must be shown on the certification; otherwise the IDTA or the UK Addendum |
| The Data Protection (Adequacy) (United States of America) Regulations 2023, https://www.legislation.gov.uk/uksi/2023/1028/contents/made | in force 2023-10-12 | Legal basis of the data bridge |
| CPPA FAQ, https://cppa.ca.gov/faq.html | read 2026-12-23 | Employees and job applicants have rights; the employment exemption expired 2022-12-31 |
| CPPA CPI adjustments, https://cppa.ca.gov/regulations/cpi_adjustment.html | read 2026-12-23 | Threshold $26,625,000 for 2025 to 2026; $28,488,750 from 2027-01-01 |
| CCPA statute text, https://cppa.ca.gov/pdf/20260101_ccpa_statute.pdf | as of 2026-01-01 | Section 1798.140(ae) list of sensitive personal information, including health and union membership; section 1798.121 right to limit |
| CPPA approved regulations, https://cppa.ca.gov/regulations/pdf/ccpa_updates_cyber_risk_admt_appr_text.pdf | approved 2025-09-22, effective 2026-01-01 | Section 7001(ddd): significant decisions include hiring, allocation of work and compensation, promotion, demotion, suspension and termination, not advertising; section 7200(b): compliance by 2027-01-01 |
| California Civil Rights Department release, https://calcivilrights.ca.gov/2025/06/30/civil-rights-council-secures-approval-for-regulations-to-protect-against-employment-discrimination-related-to-artificial-intelligence/ | 2025-06-30 | Rules on automated decision systems effective 2025-10-01; records kept four years |
| Colorado SB 24-205, SB 25B-004 and SB 26-189 pages, https://leg.colorado.gov/bills/sb26-189 | SB 26-189 signed 2026-05-14 | The 2024 law was delayed to 2026-06-30 and then replaced; SB 26-189 duties from 2027-01-01 (matches the existing `industry#saas-rules` row) |
| Illinois Public Act 103-0804, https://www.ilga.gov/Legislation/PublicActs/View/103-0804 | effective 2026-01-01 | Civil rights violations: discriminatory AI in employment decisions, ZIP codes as a proxy, no notice |
| JCAR Flinn Report, volume 50, issue 20, https://ilga.gov/documents/commission/jcar/flinn/20260515_May%2015,%202026%20-%20Issue%2020.pdf | 2026-05-15 | Proposed notice rules (56 IAC 2520; 50 Ill Reg 6794); notice 30 days before a new AI system; comments to 2026-06-29 |
| NYC DCWP, automated employment decision tools, https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page | read 2026-12-23 | Enforcement from 2023-07-05; bias audit within one year before use; notice 10 business days before use |
| Directive (EU) 2023/970, CELEX 32023L0970 | 2023-05-10 | Articles 3(1)(c), 5, 7, 9, 10 (all three conditions for a joint pay assessment, including at least 5 percent), 12 and 34 |
| Commission December infringements package, https://europa.eu/newsroom/ecpc-failover/pdf/inf-26-2491_en.pdf | 2026-12-16 | Letters of formal notice to Denmark, Croatia, Cyprus, Luxembourg, Hungary, the Netherlands and Portugal; two months to answer |
| Regulation (EU) 2024/1689 (AI Act), CELEX 32024R1689 | 2024-06-13 | Annex III point 4; Article 5(1)(f) from 2025-02-02; Article 26(7) |
| Regulation (EU) 2026/1744 (Digital Omnibus on AI), CELEX 32026R1744 | 2026-07-08, in force 2026-07-27 | Annex III high-risk rules from 2027-12-02, Annex I from 2028-08-02 |
| Posting 064 and card for vCluster Labs; posting 158 and card for Deepgram | read 2026-12-23 | Tags and the HR assistant context |

Consumer health data (section `ghr-consumer-health`):

| Source | Date | Fact it supports |
|---|---|---|
| Chapter 19.373 RCW, https://app.leg.wa.gov/RCW/default.aspx?cite=19.373&full=true | read 2026-12-23 | 19.373.010: consent (and what does not count), consumer (no employment context), consumer health data and its 13 categories, geofence of 2,000 feet or less, health care services; .030: consent to collect and to share, and what the request must disclose; .040: rights, 45 days plus 45; .070: signed authorization, one year; .080: geofence ban; .090: Consumer Protection Act; .100: HIPAA exemption |
| Washington AG, https://www.atg.wa.gov/protecting-washingtonians-personal-health-data-and-privacy | read 2026-12-23 | Section 10 from 2023-07-23; sections 4 to 9 from 2024-03-31 (2024-06-30 for small businesses); AG and private enforcement; toilet paper and deodorant are not consumer health data; a pregnancy prediction score is |
| NRS 603A.400 to 603A.550, https://www.leg.state.nv.us/NRS/NRS-603A.html | read 2026-12-23 | 603A.540: no geofence within 1,750 feet of health care places; 603A.550: deceptive trade practice, no private right of action |
| Nevada SB 370 (2023), https://www.leg.state.nv.us/Session/82nd2023/Bills/SB/SB370_EN.pdf | 2023 | Section 36: effective 2024-03-31 |
| Connecticut AG, https://portal.ct.gov/ag/sections/privacy/the-connecticut-data-privacy-act | read 2026-12-23 | CTDPA from 2023-07-01; consent for consumer health data; no sale without consent; geofence ban near mental, reproductive or sexual health facilities; consumer health data controllers covered regardless of size; AG only, no private action |
| Code of Virginia 59.1-575 and 59.1-578, https://law.lis.virginia.gov/vacode/title59.1/chapter53/section59.1-578/ | read 2026-12-23 | Sensitive data includes a mental or physical health diagnosis; no processing without consent; consumer excludes the employment context |
| Federal Register 2024-10855, https://www.federalregister.gov/documents/2024/05/30/2024-10855/health-breach-notification-rule | published 2024-05-30, effective 2024-07-29 | Dates of the HBNR update (checked through the Federal Register API) |
| FTC press release, https://www.ftc.gov/news-events/news/press-releases/2024/04/ftc-finalizes-changes-health-breach-notification-rule | 2024-04-26 | 3 to 2 vote; unauthorized disclosure is a breach; health apps covered |
| eCFR 16 CFR part 318, https://www.ecfr.gov/current/title-16/chapter-I/subchapter-C/part-318 | read 2026-12-23 | Definitions; 60 calendar days; FTC at the same time for 500 or more; media for 500 or more residents of a state; yearly log for fewer than 500 |
| eCFR 16 CFR 1.98, https://www.ecfr.gov/current/title-16/chapter-I/subchapter-A/part-1/subpart-L/section-1.98 | read 2026-12-23 | $53,088 under section 5(m)(1)(A), the amounts of 2025-01-17 |
| FTC, GoodRx, https://www.ftc.gov/news-events/news/press-releases/2023/02/ftc-enforcement-action-bar-goodrx-sharing-consumers-sensitive-health-info-advertising | 2023-02-01 | First HBNR case; $1.5 million; recipients; ban on sharing for advertising |
| FTC, BetterHelp, https://www.ftc.gov/news-events/news/press-releases/2023/03/ftc-ban-betterhelp-revealing-consumers-data-including-sensitive-mental-health-information-facebook | 2023-03-02 | $7.8 million for refunds; data and recipients; ban |
| FTC Office of Technology blog, https://www.ftc.gov/policy/advocacy-research/tech-at-ftc/2023/03/lurking-beneath-surface-hidden-impacts-pixel-tracking | 2023-03-16 | Pixels can send form entries; hashing may be inadequate; pixels can work without cookies |
| AHA v. Becerra, N.D. Tex. 4:23-cv-01110, https://www.govinfo.gov/app/details/USCOURTS-txnd-4_23-cv-01110 | 2024-06-20 | Bulletins of December 2022 and 2024-03-18; the "Proscribed Combination" vacated; footnote 8 limits the ruling |
| AHA news, https://www.aha.org/news/headline/2024-08-29-hhs-will-not-appeal-aha-court-victory-online-tracking-case | 2024-08-29 | The plaintiff's report that HHS will not appeal (see "Left out and open") |
| Google, server-side tagging, https://developers.google.com/tag-platform/tag-manager/server-side/intro | read 2026-12-23 | A server you control; you decide how data is shaped and routed |
| Google, consent mode, https://developers.google.com/tag-platform/security/concepts/consent-mode | read 2026-12-23 | Basic: no data without consent; advanced: measurements without cookies while denied; with ad_storage denied, IP addresses truncated and full page URLs still collected |
| RVO Health privacy notice, https://rvohealth.com/legal/privacy (text served from its OneTrust notice file) | last updated 2025-08-27 | Consumer health data section; pixels, tags, web beacons, cookies; GPC honored as an opt-out of targeted ads; 2024 California counts: 3,074,957 do-not-sell-or-share requests (including GPC), 5 access requests |

## Numbers checked (node, 2026-12-23)

- Workday example: 10 + 6 = 16 fields; 6 / 16 = 37.5 percent; 200 / 3,000 = 6.67 percent.
- Pay gap question: (65,000 minus 61,750) / 65,000 = 5.00 percent; the wrong base, 3,250 / 61,750 = 5.26 percent.
- HBNR question: 2026-03-10 plus 60 days = 2026-05-09.
- Event audit: 300,000 / 1,200,000 = 25.0 percent; 42,000 / 300,000 = 14.0 percent; 42,000 / 1,200,000 = 3.5 percent; 3,150 / 42,000 = 7.5 percent; 300,000 minus 42,000 = 258,000.
- MHMDA answers: 45 + 45 = 90 days at most.

The Workday example's field counts use the 6 fields the court's press release names ("such as"), so there may have been more; the text says so.

## Left out, and open points

- Not mine and linked instead: HIPAA, PHI and de-identification (`health`); the GDPR from a vendor's side, data processing agreements, the AI Act timeline and Colorado (`ind-saas`); bias audits (`ai-biz`); consent strings and GPC (`ind-ad`); access control in retrieval (`rag`); masking and least privilege (`agents`).
- Illinois notice rules: proposed 2026-05-15 (primary). A law firm update (Seyfarth, 2026-06-08) says the Department withdrew them for now; I found no primary notice of that and no final rule, so the site text says only "proposed, no final rule found as of December 23, 2026".
- HHS's tracking guidance page refused automated access (403 for both fetch tools). The court opinion is the primary source for what was vacated. That HHS dropped its appeal rests on the plaintiff's own report of 2024-08-29, and the text attributes it.
- ICO pages refused access (403), so the IDTA and UK Addendum dates are not given; the GOV.UK factsheet names both tools.
- The UK Data (Use and Access) Act 2025 (new "not materially lower" test for transfers, in force 2026-02-05 by SI 2026/82): true but not needed for the HR assistant answer.
- Connecticut's geofence radius: the AG page does not state it, so the text gives none. The 2025 Connecticut amendments are not named on that page and were not checked.
- New York's Health Information Privacy Act: its status could not be read (nysenate.gov returned 403), so it is left out.
- Lawsuits under MHMDA: only secondary reports, not used.
- CPPA risk assessments and cybersecurity audits (first due 2028-04-01), and AI Act changes outside employment (AI literacy, new bans from 2026-12-02): not needed for these jobs.
- vCluster Labs' own privacy policy could not be found (three likely paths returned 404), so the text does not say which transfer tool vCluster uses.

## Existing site texts checked

No errors found. Checked and correct: `industry#saas-rules` on the AI Act dates (stand-alone high-risk uses from December 2, 2027) and Colorado SB 26-189 (signed May 14, 2026, from January 1, 2027, Attorney General only); `industry#saas-new` on Regulation (EU) 2026/1744 (July 8, published July 24, in force July 27, 2026); `industry#hc-rules` on the My Health My Data Act (in force March 31, 2024 for most businesses; consumers can sue).

Noticed but not checked, outside this scope: `aieng#ps-govern` says NIST released a draft "Super Intelligence Risk Management Framework (SI RMF 2.0)" on 2026-12-09. I did not look for a NIST source.

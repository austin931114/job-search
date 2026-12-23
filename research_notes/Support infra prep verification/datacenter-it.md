# Data center technician and county IT prep: verification notes, 2026-12-23

Scope: check the facts, coverage, importance tags and ease of study of the data center technician material, and add what county IT Technician and IT Analyst interviews need. The two county postings in scope are the Loudoun County IT Technician posting (job 27-00991) and the Prince William County IT Analyst posting (job 202611035). US jobs, Northern Virginia first, current as of December 2026.

Files changed (this slice only): `site/data/guide/dc-tech.js`, `site/data/q/hardware.js`, `diag.js`, `safety.js`, `storage.js`, `rack.js`, `power.js`, the term files with the same names in `site/data/t/`, the new `site/data/q/itsupport.js` and `site/data/t/itsupport.js`, and `research/15-datacenter-technician-hiring.md`.

Source keys used below. P means a primary source (an employer page, posting or law), S a secondary report, G a generic prep guide. An asterisk means it was seen only as search-result text. Glassdoor review pages were never opened: every Glassdoor finding comes from search summaries. Reddit was blocked for the search tool.

## Counts

| Measure | Count |
|---|---|
| Facts checked | 76: 37 claims in the data center material, 39 facts behind the new IT material |
| Facts fixed | 7 (table under key question 1) |
| Topics added | 1 new topic id (`itsupport`); 6 new guide sections with 21 tagged parts; 2 new parts in data center sections; 28 new quiz questions (10 data center, 18 IT); 28 new term cards (8 data center, 20 IT) |
| Tags added | 157: 55 part tags in the guide (34 data center, 21 IT) and 102 question tags (84 data center, 18 IT). No part or question in these files had a tag before this pass |
| Tags changed | 2 applied (sf-02 and rk-01, More important to Less important), 3 proposed in shared files |
| Sections with a 60-second answer and Key terms | 13 of 13, with 20 sixty-second answers and 20 Key terms lines. All 19 More important parts have both inside the part. Before this pass: 0 of 7 sections |
| Sections with a one-minute summary | 13 of 13. Before: 5 of 7 (Linux and network commands and How hiring works had none) |

## Key question 1: Which data center claims are wrong or outdated?

### Takeaway

Most claims held. Seven needed a fix: two were wrong (the connector rating and degaussing an SSD), and five were imprecise or out of date (drive form factors, the lockout/tagout exception, CompTIA exam facts, and the candidate reports, which were thin and marked "forum only" without counts).

### Cited Findings

- IEC C13 and C14 are rated 10 A under IEC and 15 A under UL in North America; C19 and C20 are 16 A under IEC and 20 A in North America [Source](https://www.interpower.com/ic/designers/in-depth-product-line-information/More-Information-on-IEC-60320-C13-Connectors.html).
- NIST SP 800-88 Rev. 2 lists degaussing as a purge method for magnetic media only, and says multiple overwrite passes are not needed [Source](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r2.pdf).
- U.3 is a bay and connector design (SFF-TA-1001) and E1.S an EDSFF form factor, not interfaces [Source](https://www.storagereview.com/news/evolving-storage-with-sff-ta-1001-u-3-universal-drive-bays), [Source](https://www.storagereview.com/what-is-edsff-form-factor) (secondary).
- OSHA 1910.147 does not cover work on cord-and-plug equipment when unplugging controls the hazard and the plug stays under the exclusive control of the worker [Source](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147).
- A+ V15 (220-1201 and 220-1202) launched March 25, 2025, with a maximum of 90 questions in 90 minutes [Source](https://www.comptia.org/en-us/certifications/a/core-1-v15/). Server+ SK0-005 launched May 18, 2021 [Source](https://www.comptia.org/en-us/certifications/server/). CompTIA's announcement of the next Server+ gives the beta dates November 12, 2026 to February 4, 2027, a summer 2027 launch, and the new code both as SK0-006 and SK1-006 [Source](https://www.comptia.org/en/blog/help-shape-the-next-comptia-server-certification/).
- Amazon's interview loop page says each interviewer assesses different parts of your skills and experience, and tells candidates to prepare the Leadership Principles and STAR answers [Source](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop). A research input said Amazon's old in-person interview page judges "every candidate" on the Leadership Principles; that page now redirects to atoz.amazon, and the claim could not be confirmed there, so it is not on the site [Source](https://atoz.amazon/en-us/jobs/hiring-process).
- Checked and correct, no change: 1U = 1.75 inches [Source](https://opencompute.org/documents/open-rack-base-specification-version-3-pdf), [Source](https://en.wikipedia.org/wiki/Rack_unit); ASHRAE 18 to 27 C, the 80 percent rule, fiber cleaning and Rx power near -40 dBm as no light (sources in the Rack, power, and cabling section); RAID levels, mdadm and smartctl [Source](https://www.redhat.com/sysadmin/raid-intro), [Source](https://man.archlinux.org/man/mdadm.8.en), [Source](https://linux.die.net/man/8/smartctl); the ESD facts and the 1 megohm strap [Source](https://www.esda.org/assets/Documents/FundamentalsPart1.pdf); OSHA 1910.333 on qualified persons [Source](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.333); the Uptime 2026 human error figures [Source](https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/2026.AnnualOutageAnalysis.pdf); the Server+ troubleshooting steps [Source](https://lecbyo.files.cmp.optimizely.com/download/1eba6d54bef111ef9480da43816a42bf); the Lenovo replacement limits, the HPE two-person rule, the BMC names, IPMI and the memory population rules (sources in the Server hardware section); Redfish [Source](https://www.dmtf.org/sites/default/files/standards/documents/DSP2044_1.0.4.pdf).

### Fact-fix table

| File and item | Old claim | New claim | Primary source |
|---|---|---|---|
| `q/rack.js` rk-06 (explanation, option note, source), `guide/dc-tech.js` dct-rack, `t/rack.js` new card iec-c13-c19, research note 15 | "C13 and C14 are 10 A"; North American C19 cords "often rated 20 A"; source a NetApp KB | 10 A and 16 A under IEC; 15 A for C13 and 20 A for C19 under UL in North America | [Interpower](https://www.interpower.com/ic/designers/in-depth-product-line-information/More-Information-on-IEC-60320-C13-Connectors.html) |
| `guide/dc-tech.js` dct-safe, `t/safety.js` sanitize, `q/safety.js` new sf-14 | "purge (degauss, crypto erase)" with no limit on the media | Degaussing is purge for magnetic media only and does nothing to an SSD | [NIST SP 800-88r2](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r2.pdf) |
| `t/safety.js` sanitize | (not stated) | Rev. 2 says multi-pass overwrites are not needed | [NIST SP 800-88r2](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r2.pdf) |
| `t/storage.js` drive | "Interfaces: SATA, SAS, NVMe (U.2, U.3, E1.S)" | U.2, U.3 and E1.S are form factors, not interfaces | [StorageReview, U.3](https://www.storagereview.com/news/evolving-storage-with-sff-ta-1001-u-3-universal-drive-bays) (secondary; SNIA's specifications are the primary) |
| `t/safety.js` loto (vs) | "Unplugging a cord-and-plug server you control is covered by an exception" | Outside the standard only while the plug stays under your exclusive control | [OSHA 1910.147](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147) |
| `guide/dc-tech.js` dct-hire | "Forum only: candidates describe a screen, then technical and behavioral interviews ... roughly half each" | Counted reports by topic and employer, Amazon's interview loop page, and the formats of four employers | [Amazon](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop); counts in key question 2 |
| `guide/dc-tech.js` dct-hire, research note 15 | "90 questions"; "SK0-006 is in beta" | Up to 90 questions; beta November 12, 2026 to February 4, 2027; code given as SK0-006 and SK1-006 | [CompTIA A+](https://www.comptia.org/en-us/certifications/a/core-1-v15/), [CompTIA blog](https://www.comptia.org/en/blog/help-shape-the-next-comptia-server-certification/) |

The old words were searched in `site/data`, `research/` and `reports/`. They stood only in this slice's files and in research note 15, all fixed. `research/17-knowledge-verification-2026-12-16.md` keeps a dated record of the old Server+ sentence; it is a log of an earlier check and was left as it is. There is no `private/` folder on this computer, so nothing there was checked.

Also corrected in the new material during this pass: the first draft of the county hiring section described the Prince William County IT Analyst posting of July 2026 (job 202610660, Parks, RecTrac and Tier 2 support). The posting in scope is the one that opened December 18, 2026 (job 202611035, Oracle HCM). The section now describes that one [Source](https://www.governmentjobs.com/careers/pwcgov/jobs/newprint/5585758).

### Inferences

- The two errors would have cost points in an interview: a technician who says a C13 cord carries 10 A in a US rack, or that an SSD can be degaussed, gives a wrong answer to a direct question.
- The other fixes are about precision. They matter less in an interview and more in the work.

### Gaps

- SNIA's SFF specifications were not opened; the form factor fix rests on StorageReview.
- Amazon's assessments page loaded only its headings, so the assessment type for data center jobs is unknown [Source](https://atoz.amazon/en-us/jobs/hiring-process/assessments).
- The new data center term cards have no Mandarin term, unlike the older cards of this track.

## Key question 2: What do the interviews test, what is missing, and what is over-tagged?

### Takeaway

Data center technician interviews center on a troubleshooting scenario (8 to 10 sources) and behavioral stories (8 or more), then Linux (5 to 8) and server parts (4 to 5). Safety is in the postings but asked in 1 source. County IT interviews are panels (7 sources), after an application that is scored on its supplemental answers (6); no county page says that every candidate gets the same prepared questions or how answers are scored, which is how OPM defines a structured interview (corrected 2026-12-23). Their technical topics are Active Directory (8), user and group management (6) and PC troubleshooting (5). The Prince William IT Analyst job is a different job: it runs Oracle HCM, so SQL reports, account audits, testing and records requests matter there. Before this pass the site had no county IT material at all, and nothing on Active Directory beyond one part of Operating system basics.

### Cited Findings

Data center technician sources. GD-AMZ: Glassdoor reviews of Amazon and AWS, for example [Source](https://www.glassdoor.co.uk/Interview/Amazon-Web-Services-Interview-E7470741-RVW85157134.htm), [Source](https://www.glassdoor.com/Interview/Amazon-Interview-E6036-RVW103358870.htm) and 21 more. GD-MS: Microsoft, for example [Source](https://www.glassdoor.co.uk/Interview/Microsoft-Interview-E1651-RVW94173123.htm) and 7 more. GD-G: Google, for example [Source](https://www.glassdoor.com/Interview/Google-Interview-E9079-RVW96808468.htm) and 9 more. GD-EQ: Equinix, for example [Source](https://www.glassdoor.com/Interview/Equinix-Interview-E11296-RVW24158347.htm) and 8 more. BLOG: a prep company's page that says it draws on candidate reports and postings [Source](https://www.aced.io/blog/data-center-technician-interview-questions). Counts are distinct candidate accounts as the search summaries described them, so they are approximate.

| Topic | Sources | Who | Site |
|---|---|---|---|
| Troubleshooting scenario: no power, no display, a server offline, boot problems | 8 to 10 | GD-AMZ 3 to 4, GD-MS 2, GD-G 1 to 2, GD-EQ 1, BLOG | Yes: Fault diagnosis |
| Behavioral questions in STAR form | 8 or more | GD-AMZ 3+, GD-MS 2, GD-G 1, GD-EQ 1, BLOG | Yes: behavioral drill |
| Linux: commands, file systems, log locations | 5 to 8 | GD-AMZ 2 to 3, GD-G 2 to 4, BLOG | Yes: Linux and network commands, Linux guide |
| Server components | 4 to 5 (hot-swap by name: 0) | GD-AMZ, GD-MS, GD-G, BLOG | Yes: Server hardware |
| Amazon Leadership Principles | 3 to 4, plus Amazon's loop page | GD-AMZ, BLOG, [Amazon](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop) | Yes: shared behavioral pages |
| RAID | 3 | GD-AMZ, GD-G, BLOG | Yes: Drives and RAID |
| DNS and DHCP | 3 | GD-AMZ 2, BLOG | Yes: network guide |
| Fiber and optics | 3, plus 2 on cabling | GD-AMZ, GD-G, BLOG, GD-MS, GD-EQ | Yes: Rack, power, and cabling |
| Networking beyond the OSI model: switch or router, STP, TTL | 3 | GD-AMZ, GD-G, GD-EQ | Added: Spanning tree and TTL (was partial: STP was nowhere on the site) |
| Power and cooling: an outage from the UPS, N+1, 2N, PUE | 3 | GD-AMZ, GD-EQ, BLOG | Partial: Power and cooling subject; DCEO depth (generators, switchgear, BMS) is not covered |
| Basic IP | 2 | GD-AMZ, GD-EQ | Yes: network guide |
| Copper cable categories | 1, plus 1 | GD-G, GD-AMZ | Added: Cat6A card and rk-16 |
| OSI model | 1, plus 1 partial | GD-G, BLOG; the Stevensburg posting names it ([amazon.jobs search](https://www.amazon.jobs/en/search.json)) | Yes: network guide |
| Planning a rack installation | 1 | GD-AMZ | Yes: Rack, power, and cabling |
| Safety | 1 (ESD only) | BLOG | Yes: Safety and procedure |
| A concrete hands-on test | 0 | | Not needed |

Postings: the ten newest Amazon jobs in Virginia (amazon.jobs search API, 121 hits, read 2026-12-23) state lifts of 40 or 49 lb, day and evening or 24/7 shifts, and pay of $27.98 to $68.41 an hour; Louisa and Stevensburg jobs require TS/SCI; the Herndon operations technician job names Linux and "strict safety protocols"; none names RAID, a BMC, ESD, lockout/tagout, arc flash, OSHA or Server+ [Source](https://www.amazon.jobs/en/search.json).

Formats reported: Amazon, a first round of about an hour, then a loop of 3 or 4 interviews of 45 to 60 minutes, 2 to 5 weeks in all; Google, a phone screen, then about 3 interviews of 45 minutes; Microsoft, two parts, one mostly behavioral; Equinix, a HireVue video screen (Ashburn, 2019) and a 30-minute panel (UK). Sources: GD-AMZ, GD-G, GD-MS, GD-EQ above.

County IT Technician sources. P1 Loudoun IT Technician [Source](https://www.governmentjobs.com/careers/loudoun/jobs/newprint/5583384); P2 Prince William IT Analyst, Parks, July 2026 [Source](https://www.governmentjobs.com/careers/pwcgov/jobs/newprint/5399944); P3 Prince William IT Analyst, HCM, August 2026 [Source](https://www.governmentjobs.com/careers/pwcgov/jobs/newprint/5445528); P4 Prince William job portal FAQ [Source](https://pwcva.gov/department/human-resources/job-portal-faqs-neogov); P5 Fairfax hiring process [Source](https://www.fairfaxcounty.gov/hr/hiring-process-overview); P6 Montgomery County MD desktop support [Source](https://www.career.com/job/montgomery-county-government/desktop-support-information-technology-specialist-ii-grade-23/j202511262103191145328); P7* Fairfax Lead IT Support Technician [Source](https://www.careerbuilder.com/job-details/lead-it-support-technician-network-telecom-analyst-ii-fairfax-va--4fa5bab5-db75-49ba-8ad5-4af7414633a9); P8* a Loudoun recruitment posting that names panel interviews [Source](https://www.governmentjobs.com/careers/loudoun/jobs/newprint/5543317); P9* Prince William IT Specialist [Source](https://jobs.weekday.works/prince-william-county-government%2C-va-it-specialist); P10* Maryland courts IT Specialist II [Source](https://www.mdcourts.gov/sites/default/files/import/careers/otherjobs/itspecialist20210610.pdf); P11 Prince William IT Analyst, HCM, December 2026 [Source](https://www.governmentjobs.com/careers/pwcgov/jobs/newprint/5585758). S1* and S2* Prince William reviews [Source](https://www.glassdoor.ca/Interview/Prince-William-County-Virginia-Interview-E144688-RVW99471750.htm), [Source](https://www.glassdoor.ca/Interview/Prince-William-County-Virginia-Interview-E144688-RVW101053877.htm); S3* its overview [Source](https://www.glassdoor.ca/Interview/Prince-William-County-Virginia-Interview-Questions-E144688.htm); S4* Allegan County [Source](https://www.glassdoor.com/Interview/Allegan-County-Interview-E1099252-RVW8471487.htm); S5* Milwaukee County [Source](https://www.glassdoor.com/Interview/Milwaukee-County-Interview-E337507-RVW90177958.htm); S7* Glassdoor help desk question pages, employers unknown, for example [Source](https://static-pc.glassdoor.fr/Interview/it-help-desk-interview-questions-SRCH_KO0,12_IP22.htm); S8* a third-party Loudoun FAQ [Source](https://www.jobzmall.com/loudoun-county/faqs). G1 to G3 generic guides [Source](https://www.foundit.in/career-advice/?p=9422), [Source](https://blog.theinterviewguys.com/desktop-support-technician-interview-questions/), [Source](https://www.adaface.com/blog/it-technician-interview-questions/); G4 a shared document by an unknown author, not linked here.

| Topic | Reports | Postings and HR pages | Guides | Total | Site |
|---|---|---|---|---|---|
| Active Directory | 4 (S4, S7) | 2 (P7*, P10*) | 2 | 8 | Added: User accounts |
| Panel interview with set questions | 4 (S1, S2, S3, S8) | 3 (P5, P7*, P8*) | 0 | 7 | Added: County IT jobs |
| Supplemental questionnaire screening | 0 | 6 (P1 to P6) | 0 | 6 | Added: County IT jobs |
| User and group management | 1 (S7) | 3 (P7*, P2, P3) | 2 | 6 | Added: User accounts |
| PC hardware troubleshooting | 2 (S4, S5) | 2 (P1, P6) | 1 | 5 | Added: Desktops, laptops, printers and devices |
| Password reset and unlock | 0 | 1 (P1) | 3 | 4 | Added: User accounts |
| New PC setup and retirement | 0 | 4 (P1, P6, P7*, P9*) | 0 | 4 | Added: Desktops, laptops, printers and devices (Windows 11, Autopilot) |
| Microsoft 365 | 0 | 4 (P6, P1, P2, P7*) | 0 | 4 | Added: Microsoft 365, Entra ID and Intune |
| Tickets and SLAs | 0 | 4 (P1, P6, P2, P7*) | 0 | 4 | Added: Tickets, priorities and changes |
| Customer service, a frustrated user | 1 (S7) | 3 (P1, P2, P6) | 0 | 4 | Added (panel story), and the shared customer pages |
| Hands-on, written or typing test | 0 | 4 (P5, P4, P7*, P6) | 0 | 4 | Added: County IT jobs (what is known; contents unknown) |
| Background checks | 0 | 4 (P1, P2, P3, P5) | 0 | 4 | Added |
| Training and documentation | 0 | 4 (P1, P2, P3, P6) | 0 | 4 | Added: tickets and knowledge base articles |
| References and employment verification | 0 | 3 (P2, P3, P5) | 0 | 3 | Added |
| Printers | 1 (S7) | 2 (P1, P6) | 0 | 3 | Added |
| Networking basics: LAN, Wi-Fi, VPN | 0 | 2 (P1, P6) | 1 | 3 | Partial: network guide; no Wi-Fi or VPN client troubleshooting for desks |
| Department applications (RecTrac, Oracle HCM) | 0 | 3 (P1, P2, P3) | 0 | 3 | Added: how to talk about an unknown system; Oracle HCM words |
| "Tell me about a time" | 2 (S7) | 1 (P6) | 0 | 3 | Yes: behavioral drill; added the panel story |
| Group Policy | 0 | 0 | 2 | 2 | Added (Less important) |
| Security and compliance | 0 | 2 (P6, P7*) | 0 | 2 | Partial: identity checks, BitLocker; no HIPAA |
| Mobile devices | 0 | 2 (P1, P6) | 0 | 2 | Partial: MDM and MAM only |
| Windows 10 or 11 by name | 0 | 2 (P6, P7*) | 0 | 2 | Added |
| Remote support tools | 0 | 1 (P2) | 0 | 1 | Partial: named in the 60-second answer only |
| Point-of-sale devices | 0 | 1 (P1) | 0 | 1 | Added (one bullet) |
| Why government | 1 (S7) | 0 | 0 | 1 | Added: one line in What to prepare |
| DNS and DHCP; IP, ping and ipconfig | 0 | 0 | 0 | 0 | Yes: already in the network guide |
| MFA; ITIL; Intune; Entra ID | 0 | 0 | 0 | 0 | Added, tagged Less important (MAM Can skip) |

County IT Analyst (application analyst) sources: P2, P3 and P11, the three Prince William IT Analyst postings, and no candidate report.

| Topic | Postings | Site |
|---|---|---|
| Reports and SQL | 3 (P2 Power BI; P3 and P11 Oracle SQL, complex reports) | Added: Application analyst jobs, linking the SQL subject |
| Support of the system's users (Tier 2 or 3) | 3 | Yes: tickets, accounts, the customer pages |
| User account audits | 2 (P3, P11) | Added |
| Records requests under FOIA | 2 (P3, P11) | Added, from the Code of Virginia [Source](https://law.lis.virginia.gov/vacode/title2.2/chapter37/section2.2-3704/) |
| Test cases, test scripts, user guides | 2 (P3, P11) | Added: the 60-second answer on testing a change |
| HR system support: Oracle HCM, UKG, Workday, SAP, ADP | 2 (P3, P11) | Added: OTBI, BI Publisher, Fast Formula, HCM Data Loader [Source](https://docs.oracle.com/en/cloud/saas/human-resources/fahca/hcm-subject-areas-for-transactional-business-intelligence.html), [Source](https://docs.oracle.com/en/cloud/saas/human-resources/fapuk/overview-of-using-fast-formulas.html), [Source](https://docs.oracle.com/en/cloud/saas/human-resources/fahdl/hcm-data-loader-data-and-zip-files.html) |
| Power Platform; RecTrac; Jira and Planner | 1 (P2) | No (Power BI is in the BI role's material) |

How the counties hire: Fairfax interviews at least half plus one of a referred list of 10 to 15, usually with a panel of three or more, may add an exercise or a written, oral or performance test, checks references before the offer and runs the background check after it, and takes 6 to 8 weeks [Source](https://www.fairfaxcounty.gov/hr/hiring-process-overview). Prince William's HR analysts rank the applications, the department usually contacts the people it will interview within one to three weeks of the closing date, and a typing test goes only to people invited to interview [Source](https://pwcva.gov/department/human-resources/job-portal-faqs-neogov). Prince William credits only supplemental answers that the work history backs, verifies employment for three years with a reference, and runs criminal and credit checks [Source](https://www.governmentjobs.com/careers/pwcgov/jobs/newprint/5585758). Loudoun does not consider "See resume" answers and requires fingerprint, criminal, credit and DMV checks [Source](https://www.governmentjobs.com/careers/loudoun/jobs/newprint/5583384). The OPM describes a structured interview as the same prepared questions for every candidate, scored against set benchmarks [Source](https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/structured-interviews/).

### Inferences

- Missing before this pass, now added: everything county specific (the panel, the application, the checks), Active Directory accounts and groups in depth, Group Policy, desk PC and printer work, Microsoft 365 and Intune words, tickets and ITIL words, the application analyst work, and spanning tree and TTL for data center technicians.
- Still missing or partial: what a county written or hands-on test contains; Wi-Fi and VPN client problems at a desk; HIPAA and other compliance; Power Platform; DCEO facilities depth (generators, switchgear, building management systems).
- Over-tagged before this pass: nothing was tagged, so nothing was over-tagged. In this pass's first tagging, two items were tagged too high and were lowered (see Tag changes). The sheet of the data center job family still ranks Linux as Less important although it is the third most reported topic (proposal below), and ranks safety with racks and cabling as More important, which the fiber and cabling evidence supports even though safety alone has 1 source.
- The county IT items tagged More important rest on 4 or more sources each, with one exception: the identity check before a reset (its-01) rests on CISA's advisory on help desk social engineering [Source](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a), not on interview counts. It is a judgment that a panel will reward it.

### Gaps

- No candidate report for the Loudoun IT Technician or the Prince William IT Analyst job. The two Prince William reviews do not name the role.
- Glassdoor only through search summaries; Reddit blocked; Indeed and YouTube not searched.
- The full text of the Loudoun IT Technician I posting (Department of Information Technology, Customer Support) was not retrieved.
- No postings or interview reports from colocation operators (Digital Realty, CyrusOne, QTS, Vantage, Iron Mountain).
- Arlington County and the City of Alexandria were searched once, with no result.

## Key question 3: Does every More important topic have a 60-second answer, a Key terms line and a one-sheet summary?

### Takeaway

Now yes. Before this pass, none of the 7 data center sections had a 60-second answer or a Key terms line, and 2 of them had no one-minute summary. Now all 13 sections have a one-minute summary, and all 19 More important parts have their own 60-second answer and Key terms line.

### Cited Findings

Counted in `site/data/guide/dc-tech.js` with a script on 2026-12-23 (the old counts from the version of 2026-12-16 in git).

| Section | One-minute summary | 60-second answers | Key terms lines | Parts: More, Less, Can skip |
|---|---|---|---|---|
| Server hardware (dct-hw) | yes | 2 | 2 | 2, 2, 1 |
| Fault diagnosis (dct-diag) | yes | 3 | 3 | 3, 1, 1 |
| Safety and procedure (dct-safe) | yes | 2 | 2 | 2, 4, 1 |
| Drives and RAID (dct-stor) | yes | 2 | 2 | 2, 2, 1 |
| Rack, power, and cabling (dct-rack) | yes | 3 | 3 | 3, 3, 0 |
| Linux and network commands (dct-cli) | added | 1 | 1 | 1, 2, 0 |
| How hiring works (dct-hire) | added | 1 | 1 | 1, 2, 0 |
| County IT jobs (it-hire) | new | 1 | 1 | 1, 3, 0 |
| User accounts (it-accounts) | new | 1 | 1 | 1, 2, 0 |
| Desktops, laptops, printers and devices (it-pc) | new | 1 | 1 | 1, 3, 0 |
| Microsoft 365, Entra ID and Intune (it-m365) | new | 1 | 1 | 0, 3, 0 |
| Tickets, priorities and changes (it-tickets) | new | 1 | 1 | 1, 2, 0 |
| Application analyst jobs (it-apps) | new | 1 | 1 | 1, 3, 0 |

### Inferences

- The 60-second answers are spoken answers in the first person, with brackets where the owner's own example goes. The behavioral one in County IT jobs is a template, because a true story cannot be written for the owner.
- Ease of study: each section now opens with what to remember, then the parts in order of importance, then a three-question recall card and a quiz button. Terms that may be new are cards that open on tap.

### Gaps

- No reading on an iPad was done in this pass. The sections reuse the existing classes (`callout`, `tw` tables, `recall` cards), and a script confirmed that every section's HTML tags are balanced.

## Added topics

- New topic id `itsupport`, "Windows, Active Directory and the IT service desk" (proposed below for `topics.js`).
- New guide sections in `site/data/guide/dc-tech.js`, all for the role `support`, and `it-tickets` also for `dc-tech`:
  - `it-hire` County IT jobs: the application, the panel and the checks (topic `hiring`): The panel interview (More); The application and the supplemental questions (Less); References, background checks and the wait (Less); What two county postings ask for (Less).
  - `it-accounts` User accounts: sign-in problems, password resets and groups: Someone cannot sign in (More); Groups: who may open what (Less); Group Policy: why a setting did not arrive (Less).
  - `it-pc` Desktops, laptops, printers and devices: A computer will not start, or is slow (More); Printers and other devices (Less); BitLocker recovery (Less); Windows 11, and setting up new PCs (Less).
  - `it-m365` Microsoft 365, Entra ID and Intune: Accounts in the cloud: Entra ID and the sync (Less); Self-service password reset and MFA (Less); Intune: managed devices and apps (Less).
  - `it-tickets` Tickets, priorities and changes: A ticket that the next person can use (More); ITIL words: incident, request, problem and change (Less); Changes: approval before the work (Less).
  - `it-apps` Application analyst jobs: reports, account audits, testing and records requests: What the posting asks for (More); Oracle HCM words to know (Less); User account audits (Less); Records requests under Virginia's FOIA (Less).
- New parts in data center sections: Certifications: A+, Network+ and Server+ (Less, in How hiring works); Spanning tree and TTL (Less, in Linux and network commands).
- New quiz questions: hw-13, hw-14, dg-13, dg-14, sf-13, sf-14, st-13, st-14, rk-16, rk-17, and its-01 to its-18.
- New term cards: redfish, minimum-config, beep-code, nvme, sas-sata, iec-c13-c19, cat6a, mpo; and entra-id, entra-connect, sspr, mfa, conditional-access, intune, autopilot, bitlocker, tpm, account-lockout, ou, ad-security-group, service-request, itil, cab, kb-article, test-environment, otbi, fast-formula, foia. Cards whose spelling another topic uses differently are local to `itsupport` (tpm, bitlocker, autopilot, ad-security-group, service-request, cab, kb-article, test-environment, account-lockout). account-lockout also lists `osbasics`, so that "lockout" in Operating system basics shows it instead of the lockout/tagout card for a support reader.

## Tag changes

Every part and question tag in these files is new: none had a tag before this pass. The rules used: More important when 3 or more sources name the topic or it settles a common diagnosis; Less important when it is named by 1 or 2 sources or is a detail behind a More important part; Can skip for vendor-specific trivia (LED blink codes of one board, one vendor's color code, ipmitool defaults).

| Item | Old | New | Reason | Evidence |
|---|---|---|---|---|
| Data center parts (34) and questions (84) | none | 14 More, 16 Less, 4 Can skip parts; per file in the next rows | First tagging | Counts in key question 2 |
| hardware.js | none | More hw-04, hw-05, hw-10, hw-14; Less hw-03, 06, 07, 08, 09, 12, 13; Can skip hw-01, 02, 11 | Server parts in 4 to 5 sources; vendor tiers and slot order are trivia | GD-AMZ, GD-MS, GD-G, BLOG |
| diag.js | none | More dg-02, 04, 05, 09, 12, 13, 14; Less dg-01, 08, 10; Can skip dg-03, 06, 07, 11 | Troubleshooting is the most reported topic, 8 to 10 sources | same |
| safety.js | none | More sf-01, 03, 05; Less sf-02, 04, 07, 08, 10, 12, 13, 14; Can skip sf-06, 09, 11 | Safety asked in 1 source; ESD and the qualified-person rule kept for the work | BLOG; postings |
| storage.js | none | More dct-st-01, 02, 03, 04, 10, st-14; Less dct-st-05, 07, 09, st-12, st-13; Can skip dct-st-06, 08, st-11 | RAID in 3 sources | GD-AMZ, GD-G, BLOG |
| rack.js | none | More rk-02, 03, 08, 09, 10, 15; Less rk-01, 06, 11, 12, 13, 14, 16, 17 | Fiber in 3 sources, rack planning in 1 | GD-AMZ, GD-G, BLOG |
| power.js | none | dc-tech: More pw-12, Less pw-04; dc-capacity: More 9, Less 3 | Power and cooling in 3 sources | GD-AMZ, GD-EQ, BLOG |
| sf-02 (latent ESD defect) | More (first tagging) | Less | Repeats sf-01, which tests the same idea through a case | ESD asked in 1 source |
| rk-01 (1U = 1.75 inches) | More (first tagging) | Less | The number is trivia; the unit itself is in the More important part | Rack planning in 1 source |
| IT parts (21) and questions (18) | none | 5 More, 16 Less parts; More its-01, 02, 03, 07, 10, 16; Less its-04, 05, 06, 08, 09, 11, 12, 13, 15, 17, 18; Can skip its-14 | Accounts (8), users and groups (6), PC faults (5), tickets (4); 0 sources for MFA, ITIL, Intune, Entra | County tables above |
| Proposed: roles/dc-tech.js topic linuxnet | Less | More | Third most reported topic | 5 to 8 sources |
| Proposed: paths.js dc-tech round tech, subject linux-short | Less | More | same | same |
| Proposed: roles/support.js topic itsupport | not listed | Less | Needed for county IT; not for the AWS loop | County tables above |

## Top 5 topics to study first

1. County IT jobs, "The panel interview": the panel is the best-supported fact about county interviews (7 sources), so four true STAR stories carry the most points. (Corrected 2026-12-23: no county page says every candidate gets the same scored questions.)
2. User accounts, "Someone cannot sign in": Active Directory is the most named technical topic for county IT (8 sources), and the four account states with their fixes are a likely panel question.
3. Desktops, laptops, printers and devices, "A computer will not start, or is slow": PC troubleshooting (5 sources) and printers (3) are on the Loudoun duty list. For a data center interview, the same skill is Fault diagnosis, the most reported topic there (8 to 10).
4. Application analyst jobs, "What the posting asks for", with SQL: the Prince William IT Analyst posting scores years of SQL reports and asks for SQL, testing and user guides.
5. Tickets, priorities and changes, "A ticket that the next person can use": tickets and SLAs are in 4 postings, and Loudoun asks for status updates, tip sheets and FAQs.

## Shared file changes for the coordinator

All of these were tested together in a scratch copy of the site on 2026-12-23: with them, `node tools/subject-picks.js` wrote 156 subjects, and `node check-data.js` reported no problem in this slice's files (its only problems came from another session's files in that snapshot).

1. `site/data/topics.js`, after the entry `osbasics`:

   ```
   {
     "id": "itsupport",
     "name": "Windows, Active Directory and the IT service desk"
   },
   ```

2. `site/data/files.js`: add `"data/q/itsupport.js",` after `"data/q/rack.js",` in the questions list, and `"data/t/itsupport.js",` after `"data/t/rack.js",` in the terms list.

3. `site/data/subjects.js`:
   - In the group with `rounds-dc`, after it:

     ```
     { id: 'rounds-it', name: 'County IT interviews: the application, the panel and the checks', can: 'Know how a county screens the application, runs the panel and checks references, and prepare for each.',
       read: 'it-hire' }
     ```

   - In the group with `os`, after it:

     ```
     { id: 'it-desk', name: 'Windows accounts, PCs and the IT service desk', can: 'Say why a user cannot sign in, what you check when a PC will not start, and which ticket comes first.',
       read: 'it-accounts it-pc it-tickets', deeper: 'it-m365', rest: 'itsupport' },
     { id: 'it-analyst', name: 'Application analyst work: reports, audits, testing and records requests', can: 'Say how you test a change before release, what an account audit looks for, and how fast a records request must be answered.',
       read: 'it-apps', q: 'its-16 its-17 its-18', term: 'test-environment otbi fast-formula foia' }
     ```

4. `site/data/paths.js`:
   - In `groups`, change the first group to `jobs: ['aws-support', 'it-gov', 'support', 'devops', 'dc-tech']`.
   - In `jobs`, right before the entry `support` (so that it is tried first):

     ```
     { id: 'it-gov', name: 'IT technician or IT analyst, as at a county', short: 'IT technician or analyst', role: 'support',
       match: '\\bIT (technician|specialist|analyst)|desktop support|service desk|computer support|help ?desk|\\bIT support (technician|specialist)',
       also: ['IT Technician', 'IT Analyst', 'Desktop Support Technician', 'IT Specialist'],
       about: 'You support the staff of one organization: their accounts, PCs, printers and devices, or one business system such as an HR and payroll system.',
       sure: 'From the hiring pages of Fairfax and Prince William counties, four county postings, and two candidate reviews read only as search summaries. No report gives the questions of these jobs. (Research note 15)',
       rounds: [
         { id: 'apply', name: 'Application and supplemental questions', short: 'Application', time: 'before any call', what: 'HR scores the application and the supplemental answers, and credits an answer only when the work history backs it. Fairfax refers 10 to 15 applicants and interviews at least half plus one of them.', more: ['rounds-it'] },
         { id: 'panel', name: 'Panel interview', short: 'Panel', time: 'about an hour', what: 'Usually a panel of three or more, with the same prepared questions for every candidate, scored against set answers. Two Prince William County reviews describe a panel of three, each asking about five questions, in about an hour.',
           more: ['it-desk', 'stories', 'roleplay', 'why', ['it-analyst', 'More important if the job runs one business system, such as Oracle HCM.']], less: ['net-short', 'ip', 'reply', 'os', 'sql', 'questions'] },
         { id: 'test', name: 'Exercise, typing or skills test', short: 'Test', what: 'Possible, not certain. Fairfax may add an exercise, a written test or a performance test. Prince William gives a typing test only to people invited to interview.', more: ['it-desk'], less: ['tests'] }
       ] },
     ```

     Corrected on the site on 2026-12-23: the panel round's `what` no longer says that every candidate gets the same prepared questions, scored against set answers; no county page says so.

     The `support` entry's match then no longer catches help desk and IT titles, which is the point: its rounds are those of software support.
   - In the `dc-tech` entry: in the round `tech`, move `'linux-short'` from `less` to `more` (Linux in 5 to 8 sources), and replace its `what` with: `'Candidate reports describe a troubleshooting scenario most often (8 to 10 of them), then behavioral questions, Linux and server parts. Amazon runs a first round of about an hour and then 3 or 4 interviews of 45 to 60 minutes, each on one area.'` Replace its `sure` with: `'Counted in candidate reports read as search summaries (Amazon, Microsoft, Google, Equinix) and in Amazon postings in Virginia. No employer publishes its questions. (Research note 15)'`

5. `site/roles/support.js`:
   - In `topics`, after `osbasics`: `{ "id": "itsupport", "name": "Windows, Active Directory and the IT service desk", "tier": "less", "minutes": 150, "guide": "it-accounts", "guides": ["it-hire", "it-pc", "it-m365", "it-tickets", "it-apps"] }`. Whether `it-hire`, whose topic is `hiring`, shows on the support guide page through this list needs a look in `guide.html`.
   - In `plan`, a step `{ "key": "itdesk", "tier": "less", "minutes": 150, "name": "County IT jobs: accounts, PCs, tickets and the panel", "why": "For IT Technician and IT Analyst jobs at counties: Active Directory came up in 8 sources and a panel with set questions in 7.", "links": [["Guide", "guide.html#it-hire"], ["Quiz, More important", "quiz.html?topics=itsupport&imp=more&count=all&start=1"], ["Quiz, all", "quiz.html?topics=itsupport&count=all&start=1"], ["Terms", "terms.html?topic=itsupport&brief=1"]], "topics": ["itsupport"] }`, and add `itsupport` to the topics of the "redo your misses" quiz link.
   - A separate role for county IT would let the importance tags differ from the AWS track. The tags in `q/itsupport.js` rank the questions for county interviews.

6. `site/roles/dc-tech.js`:
   - Topic `linuxnet`: tier `less` to `more`, and plan step `cli`: tier `less` to `more`. Keep its place in the plan, after the hardware topics, because the owner knows Linux already.
   - In `background`, replace the row "Candidate reports ... Forum only" with: `<tr><td>Candidate reports</td><td>Counted in December 2026: a troubleshooting scenario in 8 to 10 reports, behavioral questions in 8 or more, Linux in 5 to 8, server parts in 4 to 5, then RAID, DNS and DHCP, fiber, networking and power in about 3 each. Safety came up once. No report describes a hands-on test.</td><td><span class="tag src-advice">Candidate reports</span></td></tr>`.
   - Add `itsupport` to `topics` only if the coordinator wants `it-tickets` in the technician's plan; it is Less important there.

7. `site/data/guide/support-interviews.js` (another slice), section `sup-osbasics`, part "Help desk and IT jobs: accounts, policies and PCs": add one sentence at its end: `For county IT jobs, the deeper versions are <a href="guide.html#it-accounts">User accounts: sign-in problems, password resets and groups</a>, <a href="guide.html#it-pc">Desktops, laptops, printers and devices</a> and <a href="guide.html#it-hire">County IT jobs: the application, the panel and the checks</a>.`

8. After applying them: `node tools/subject-picks.js`, then `node check-data.js`.

## check-data results

`node check-data.js` in the repository on 2026-12-23, after the last edit, reports 18 problems from this slice, all expected until the shared changes above are made:

- `data/q/itsupport.js` and `data/t/itsupport.js`: not listed in data/files.js (change 2).
- `guide it-accounts`, `it-pc`, `it-m365`, `it-tickets`, `it-apps`: topic itsupport is not in data/topics.js, and link to missing topic itsupport (change 1).
- `subjects`: it-hire, it-accounts, it-pc, it-m365, it-tickets, it-apps belong to no subject (change 3).
- `data/picks.js` is out of date because of the new questions and terms; check-data reports this only once the other problems are gone (change 8).

The other 14 problems in that run (32 in all) come from another session's files: `dcc-*` sections without a subject, and links to subjects that do not exist yet. An earlier run the same day also showed `pm-*` sections without a subject and unused sources in the `se` guide; those were fixed by their sessions.

## Other notes

- No private findings, and nothing was written to a private folder.
- No uncleared interview details, no recruiter details and no leaked test questions are used. All quiz items are original and cite a public source.
- The new data center term cards have no Mandarin translation; the older cards of this track do.
- The research note `research/15-datacenter-technician-hiring.md` has a new dated section with these findings, and its two outdated lines (C13 and C19, CompTIA) are corrected in place.

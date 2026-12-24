# What data center technician hiring tests: research, 2026-12-16

A research run on 2026-12-16 asked what entry-level data center technician and server break-fix roles in Northern Virginia test in hiring, for the EZSVS USA Server Break-Fix Technician posting in Ashburn ($53,000 to $80,000, new graduates welcome, Mandarin preferred), the EZSVS Data Center Technician posting on Handshake ($50,000 to $52,000), and comparable postings at large operators. Seven research passes read employer pages and postings, CompTIA exam objectives, vendor service manuals (Lenovo, Supermicro, HPE, Dell, OCP), OSHA, ESDA, NIST and HSE pages, Linux man pages, and Chinese-language vendor manuals for terminology. No real interview or exam questions were searched for or used. Candidate reports informed topics and difficulty only and are marked "forum only" below.

## How the pages use this

- **Track.** `technician-prep/` holds a start page with a study plan, a study guide with 8 diagrams, a 75-question quiz, 17 scenario items, 51 term cards (36 with a Mandarin term, 23 of those with a vendor source link) and a 12-prompt behavioral drill. All items are original.
- **Order.** Hardware, diagnosis and safety come first, because every posting read asks for hardware basics and safe work, and the owner has no hands-on hardware experience. Linux and networking come last, because the owner already knows them.
- **Sources.** Every quiz question links a source. A separate fact-check on 2026-12-16 read each source and found 12 wording problems, all fixed; every marked answer was confirmed. One source (Belden, for APC and UPC connectors) returned 403 and was not read.
- **Scenarios.** Log exhibits are composed examples, labelled as such. The model handover note follows HSE's handover guidance.

## The answer in brief

No employer in this set publishes its technician interview content. EZSVS publishes no hiring steps at all, and the two named EZSVS postings were not found online. What can be said with evidence:

1. **Stages.** AWS lists online application, assessments, phone screening and an interview loop ([Amazon](https://atoz.amazon/en-us/jobs/hiring-process)). Candidate reports (forum only) describe a recruiter or phone screen, then technical and behavioral interviews of about 45 to 60 minutes, roughly half technical and half behavioral. No first-hand report of a physical hands-on test in Northern Virginia was found. The second pass on 2026-12-23 counted the reports by topic: see the last section.
2. **Knowledge tested.** Postings ask for basic knowledge of server components, install and replacement of parts, troubleshooting, cabling and basic networking. The closest public topic maps are CompTIA A+ (220-1201/1202) and Server+ (SK0-005). Depth is entry level: name the parts, know which are hot-swap, read LEDs and logs, know RAID levels, follow a replacement procedure safely, clean and connect fiber.
3. **Behavior.** Postings name following written and verbal instructions, safety culture, documentation, escalation, teamwork, and willingness to work 12-hour or 24/7 shifts with nights and weekends. Uptime Institute's 2026 outage report gives the reason: human error is a factor in about nine of ten outages, and 59% of respondents named staff failing to follow procedures.

## 1. Hiring stages and employers

### EZSVS USA

- Singapore-headquartered, founded 2017, "end-to-end AIDC (AI data center) lifecycle services"; US worksite in Sterling, VA. Names no clients, partners or server brands ([EZSVS](https://www.ezsvs.com), [careers](https://www.ezsvs.com/careers/)).
- The careers page lists no hiring steps. It values learning agility, communication, customer focus and cross-team work.
- Neither named posting was found. An expired Sterling posting (posted 11/25/2024, closed 1/3/2025) gives: full time, 12-hour shifts, "From $66,913.00 per year", server and component installation, troubleshooting, L1 to L7 and TCP/IP basics, power and airflow knowledge as an asset, A+ and CCNA as an asset, bachelor's degree, "Fluent English is required. Mandarin is preferred." ([career.com mirror](https://www.career.com/job/ezsvs-usa-inc/data-center-technician/j202409080203322593649)).
- Search snippets only: EZSVS Indonesia interviews for some roles were held in Mandarin; other EZSVS USA listings in Chicago and DeKalb GA. Glassdoor rating about 3.0 (page blocked; forum only).

### Comparable employers

| Employer | What the posting or page says | Source type |
|---|---|---|
| AWS | Stages: application, assessments, phone screen, loop. Ashburn technician: lift up to 40 lb, group lift above, 24/7 shifts, rack installs, break-fix, escalation, documentation | Employer page; job mirror |
| Microsoft | High school diploma plus basic computer hardware knowledge; 3+ years preferred; lift 25 lb unassisted, 25 to 50 lb assisted; 12-hour shifts; background checks; ask questions when information is missing; report near-misses | Job mirror ([anitab](https://jobs.anitab.org/companies/microsoft-2/jobs/85018466-data-center-technician)) |
| Google | Reston: component-level repair, about 1 year preferred, 50 lb lift, $67,000 to $94,500 | Job mirror |
| Equinix | $58,000 to $88,000; 2 to 4 years typical | Search snippet only |
| Oracle, Milestone, Astreya, TEKsystems, Insight Global | Linux, cabling, ticketing; some ask 50 lb lift and years of break-fix | Search snippets only |

- NOVA offers a one-year Data Center Operations Career Studies Certificate at the Loudoun campus (search snippet). Microsoft runs a NoVA scholars program with the Virginia community colleges ([Microsoft](https://local.microsoft.com/blog/providing-a-pathway-into-datacenter-operations-careers-for-northern-virginia-residents/)).

### Candidate reports (forum only)

- Amazon: a first round of about an hour mixing behavioral and basic technical topics (components, storage redundancy, OS, networking, troubleshooting), then a loop of about 3 to 4 hours.
- Google: recruiter screen, then OS, networking and team-fit interviews of about 45 minutes each.
- Digital Realty and Insight Global reports call the process easy and not very technical.
- These came through search summaries of Glassdoor and guide pages. Reddit was not reached.

## 2. Knowledge tested, by topic and depth

| Topic | Depth expected | Main sources |
|---|---|---|
| Server parts | Name parts; hot-swap versus cold-swap; Lenovo tiers CRU, FRU, consumable; replacement steps and limits (fan 30 s, empty bay 2 min, DIMM wait 20 s) | [Lenovo SR650 V3](https://pubs.lenovo.com/sr650-v3/hardware_replacement_procedures), [Lenovo parts list](https://pubs.lenovo.com/sr665/parts_list), [Server+ SK0-005](https://lecbyo.files.cmp.optimizely.com/download/1eba6d54bef111ef9480da43816a42bf) |
| Diagnosis | Read LEDs and the BMC event log; corrected versus uncorrected memory errors; swap test; Server+ 8-step method | [Lenovo LEDs](https://pubs.lenovo.com/sr650-v3/server_front_panel_leds), [Supermicro X14DBT](https://www.supermicro.com/en/support/manuals/product/motherboard/x14dbt-flap/Content/led-indicators/control-panel-led-x14dbt-fap.htm), [kernel EDAC](https://docs.kernel.org/driver-api/edac.html), [ipmitool](https://linux.die.net/man/1/ipmitool) |
| Safety | ESD (below 100 V damage, 1 megohm strap, daily test); qualified persons only on live parts; lifting; noise; ladders; media sanitization | [ESDA part 1](https://www.esda.org/assets/Documents/FundamentalsPart1.pdf), [ESDA part 3](https://esda.org/assets/Documents/Fundamentals-of-ESD-Part-3-Basic-ESD-Control-Procedures-and-Materials.pdf), [OSHA 1910.333](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.333), [NIST SP 800-88r2](https://csrc.nist.gov/pubs/sp/800/88/r2/final) |
| Drives and RAID | RAID 0, 1, 5, 6, 10 minimums and failures survived; degraded and rebuild; mdadm, StorCLI, smartctl basics | [Red Hat](https://www.redhat.com/sysadmin/raid-intro), [mdadm](https://man.archlinux.org/man/mdadm.8.en), [StorCLI](https://docs.broadcom.com/doc/12352476) |
| Rack, power, cabling | 1U = 1.75 in; heavy at the bottom; one device extended at a time; A and B feeds; 80 percent rule; IEC C13 and C19 (10 A and 16 A under IEC, 15 A and 20 A under UL in North America, per [Interpower](https://www.interpower.com/ic/designers/in-depth-product-line-information/More-Information-on-IEC-60320-C13-Connectors.html), corrected 2026-12-23); ASHRAE 18 to 27 C; fiber types, cleaning, reach, APC versus UPC, DOM readings, labels | [OCP Open Rack V3](https://opencompute.org/documents/open-rack-base-specification-version-3-pdf), [IBM rack safety](https://www.ibm.com/docs/en/STAKKZ/safety_rack.html), [Cisco fiber cleaning](https://www.cisco.com/c/en/us/support/docs/optical/synchronous-digital-hierarchy-sdh/51834-cleanfiber2.html), [FOA](https://thefoa.org/tech/ref/termination/cleaning.html) |
| Linux and network | `ip link`, `ethtool`, `lsblk`, `lspci`, `dmesg`, `ipmitool` | man7.org and man.archlinux.org pages |

CompTIA facts as of 2026-12-16, rechecked 2026-12-23: A+ 220-1201 and 220-1202 launched 2025-03-25, up to 90 questions and 90 minutes each, pass 675 and 700 on a scale of 100 to 900. Server+ SK0-005 launched 2021-05-18, pass 750. The next Server+ is in beta from 2026-11-12 to 2027-02-04 and launches in summer 2027; CompTIA's announcement gives its code both as SK0-006 and as SK1-006, and the site says so ([Server+](https://www.comptia.org/en-us/certifications/server/), [CompTIA blog](https://www.comptia.org/en/blog/help-shape-the-next-comptia-server-certification/)). Server+ objective 4.1 is the only CompTIA list that tests the troubleshooting method and the only one with a root cause step.

## 3. Behavior employers want

- Follow written instructions and procedures, and ask when information is missing (Microsoft, Google postings).
- Safety culture: report near-misses, attend safety briefings, task hazard analyses (Microsoft).
- Documentation and escalation; hand off ticketed work across shifts (AWS, Microsoft).
- Reliability on 12-hour and 24/7 rotations, including nights, weekends and holidays (all).
- Handover: HSE says face to face, two-way, written plus verbal, with preparation, exchange and cross-check ([HSE](https://www.hse.gov.uk/humanfactors/topics/shift-handover.htm)).
- Why it matters: Uptime 2026 reports failure to follow procedures (59%) and incorrect procedures (36%) as the top human-error factors ([Uptime](https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/2026.AnnualOutageAnalysis.pdf)).

## 4. Mandarin terminology

- Lenovo's SR650 V3 manual in zh-CN and zh-TW, the H3C iBMC alarm handbook, the H3C optics page, Cisco and Juniper Chinese pages and Huawei Cloud were read. About 55 of 129 requested terms have a page source; the rest are marked "common usage, not sourced" on the term cards.
- Vendors differ: power supply is 电源模块 at Lenovo and 电源设备单元 at Dell (snippet); alarm is 告警 at Huawei and H3C, 警报 at Lenovo. H3C alarm levels are 轻微, 严重 and 紧急, so "critical" is 紧急, not 严重.
- Mainland and Taiwan differ on the same Lenovo manual: 转接卡 / 擴充卡 (riser), 电源模块 / 電源供應器, 热插拔 / 熱抽換, 内存 / 記憶體.
- BMC, POST, RAID, LED, PCIe and GPU stay in English inside Chinese vendor text.

## Not answered

- The two named EZSVS postings: duties, shift, lift limit, certifications and exact Mandarin wording were not found. EZSVS hiring stages, clients and server brands are not public.
- Whether any Northern Virginia employer gives a hands-on hardware test. No first-hand report was found.
- AWS "Hardware Interview Prep" page contents, Google's technician interview guidance, Equinix and Digital Realty stages.
- Primary text of EIA-310, TIA-568, TIA-606, TIA-942, IEEE 802.3, NEC and NFPA 70E (paywalled; secondary summaries used).
- Dell and HPE ProLiant lift-label weight bands; HPE and Dell LED tables were read only through search summaries.
- Chinese terms from Huawei, Dell, Inspur and GB 50174 pages, which could not be opened.
- Reddit candidate reports, which could not be reached.

## Second pass, 2026-12-23: facts rechecked, reports counted, county IT jobs

This pass checked the data center technician pages (`site/data/guide/dc-tech.js` and the quiz and term files hardware, diag, safety, storage, rack and power) against primary sources, counted the interview evidence by topic, and added study material for county IT Technician and IT Analyst jobs. The tables in full are in `research_notes/Support infra prep verification/datacenter-it.md`.

### Facts corrected

- **C13 and C19:** 10 A and 16 A are the IEC ratings. Under UL in North America they are 15 A and 20 A ([Interpower](https://www.interpower.com/ic/designers/in-depth-product-line-information/More-Information-on-IEC-60320-C13-Connectors.html)).
- **Degaussing:** a purge method for magnetic media only. It does nothing to the flash memory of an SSD. Rev. 2 also says multi-pass overwrites are not needed ([NIST SP 800-88r2](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r2.pdf)).
- **Drives:** U.2, U.3 and E1.S are form factors (shape and connector), not interfaces; the interfaces are SATA, SAS and NVMe (StorageReview on [U.3](https://www.storagereview.com/news/evolving-storage-with-sff-ta-1001-u-3-universal-drive-bays) and [EDSFF](https://www.storagereview.com/what-is-edsff-form-factor), secondary).
- **Lockout/tagout:** unplugging cord-and-plug equipment falls outside OSHA 1910.147 when the plug stays under the worker's exclusive control ([OSHA 1910.147](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147)).
- **Amazon:** the old amazon.jobs in-person interview page now redirects to atoz.amazon. A search summary said that page judges every candidate on the Leadership Principles; the page itself could not be read to confirm it, so the site cites Amazon's interview loop page instead ([Amazon](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop)).
- **CompTIA:** "90 questions" became "up to 90 questions"; the next Server+ code is given two ways (see section 2).

### Interview evidence, counted

Data center technician. The counts are distinct candidate accounts as search summaries of Glassdoor review pages for Amazon, AWS, Microsoft, Google and Equinix described them, plus one interview prep blog. The pages themselves were not opened and Reddit was blocked, so the counts are approximate.

| Topic | Sources | Site |
|---|---|---|
| Troubleshooting scenario: no power, no display, a server offline | 8 to 10 | Yes |
| Behavioral questions in STAR form | at least 8 | Yes |
| Linux: commands, file systems, logs | 5 to 8 | Yes, but tagged Less important on the sheet |
| Server components | 4 to 5 (hot-swap by name: 0) | Yes |
| Amazon Leadership Principles | 3 to 4 | Yes, in the shared behavioral pages |
| RAID; DNS and DHCP; fiber; networking beyond the OSI model; power and cooling | 3 each | Yes |
| Basic IP; copper cable categories | 2 | Yes |
| OSI model | 1, plus the Stevensburg posting | Yes |
| Rack install planning; why this company | 1 each | Yes |
| Safety (ESD only) | 1, the blog | Yes |
| A concrete hands-on test | 0 | Not needed |

Formats reported: Amazon, a first round of about an hour, then a loop of 3 or 4 interviews of 45 to 60 minutes; Google, a phone screen and then about 3 interviews; Microsoft, two parts; Equinix, a HireVue video screen (Ashburn, 2019) and a 30-minute panel (UK). The ten newest Amazon postings in Virginia (amazon.jobs search, 2026-12-23) state lifts of 40 or 49 lb and shifts of 12 hours or 24/7; one names "OSI model knowledge" (Stevensburg, job 10607396) and one "strict safety protocols" (Herndon, job 10631372). None names RAID, a BMC, ESD, lockout/tagout, arc flash, OSHA or Server+.

Inference: the interview spends most of its time on troubleshooting scenarios and stories, and Linux comes up more often than the sheet assumes. Safety is in the postings but rarely asked. Its More important items stay, because a wrong step can hurt someone, and a safety story makes a good behavioral answer.

County IT Technician and IT Analyst. Sources: the Loudoun County IT Technician posting (job 27-00991), three Prince William County IT Analyst postings, a Montgomery County MD desktop support posting, the hiring pages of Fairfax and Prince William counties, and Glassdoor search summaries.

| Topic | Sources | Site |
|---|---|---|
| Active Directory | 8 | Added: User accounts |
| Panel interview with set questions | 7 | Added: County IT jobs |
| Supplemental questionnaire | 6 | Added: County IT jobs |
| User and group management | 6 | Added: User accounts |
| PC hardware troubleshooting | 5 | Added: Desktops, laptops, printers and devices |
| Password reset and unlock; new PC setup; Microsoft 365; tickets and SLAs; customer service; tests; background checks; training and documentation | 4 each | Added |
| References; printers; networking basics; department applications; "tell me about a time" | 3 each | Added, or already in the shared pages |
| Group Policy; security and compliance; mobile devices; Windows 10 or 11 by name | 2 each | Added |
| Remote support tools; point-of-sale devices; why government | 1 each | Added |
| DNS and DHCP; IP and ping; MFA; ITIL | 0 | Basics already on the site; MFA and ITIL added as Less important |

How the counties hire: Fairfax County refers 10 to 15 applicants, interviews at least half plus one of them, usually with a panel of three or more, may add an exercise or a test, checks references before the offer and runs the background check after it; the review of applications takes 10 business days and the selection 6 to 8 weeks, and the page names no total ([Fairfax](https://www.fairfaxcounty.gov/hr/hiring-process-overview)). Prince William County's HR analysts rank the applications, the department contacts the people it will interview usually within one to three weeks of the closing date, and a typing test goes only to people invited to interview ([Prince William](https://pwcva.gov/department/human-resources/job-portal-faqs-neogov)). The Prince William IT Analyst job open in December 2026 (job 202611035) is an application analyst job on Oracle HCM: account audits, FOIA data requests, complex reports, SQL and Fast Formula, user guides and test scripts ([posting](https://www.governmentjobs.com/careers/pwcgov/jobs/newprint/5585758)). Its July 2026 Parks posting (job 202610660) was a Tier 2 support job with RecTrac.

Added to the site: six guide sections (`it-hire`, `it-accounts`, `it-pc`, `it-m365`, `it-tickets`, `it-apps`), 18 quiz questions in `site/data/q/itsupport.js` and 20 term cards in `site/data/t/itsupport.js`, under a new topic `itsupport`.

### Not answered in the second pass

- No candidate report for the Loudoun IT Technician or the Prince William IT Analyst job. Glassdoor was read only through search summaries, and Reddit was blocked.
- What a county written or hands-on test contains.
- The full text of Loudoun's IT Technician I posting (Department of Information Technology, Customer Support).
- Interviews at colocation operators (Digital Realty, CyrusOne, QTS, Vantage, Iron Mountain).
- Which assessment Amazon gives data center applicants: its assessments page loaded only its headings.

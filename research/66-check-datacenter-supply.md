# Fact check and missing topics: data center, buying, industry, employers (2026-12-24)

This report covers four areas of the study site: `dc`, `buying`, `industry` and `market`. The jobs are data center technician, data center operations, supply chain, purchasing and planning. Part 1 lists wrong facts, Part 2 missing topics. Quotes and line numbers were checked by script at commit `f31af2b5` of December 24, 2026. Paths start at `site/data/`. The check itself changed nothing on the site.

## What was done with it (2026-12-24)

- **All 29 errors are corrected** on the site. The line numbers below are from before the correction.
- **In four places the site does not have the words of this report:**
  - Number 1 says "data centers in Virginia pay", not "every data center". The tax law leaves out facilities whose main purpose is internet access or communications service.
  - Number 2: the answer to "Which tariffs touch our equipment?" is short and names the main groups. The full list is the table in `gi-tr-export`.
  - Number 4: the right option of quiz `sf-14` is now "Physical destruction, such as melting".
  - Number 26: the option in quiz `q/vendors.js:244` stayed, because it is about the usual case. Its explanation names the exception.
- **Number 21 stood in one more place,** `q/gaps-industries.js:1887`. It is corrected too.
- **Notes corrected:** `research/41-industry-knowledge-2026-12-23.md` (numbers 7 and 14, and its lists of sources) and `research_notes/Program and behavioral prep check/supply-family-coverage.md` (number 19). `research_notes/Industry knowledge review/findings.md` has a line at the top that points here.
- **Notes not corrected:** the raw notes in [`research_notes/Industry knowledge for interviews/`](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Industry%20knowledge%20for%20interviews) and the long version in `reports/`. Both were deleted on 2026-12-24. Their last version, at commit `1d7f9c79`, still says the old things about numbers 6 to 10, 13 and 14.
- **Nine points of Part 2 are done:** the plan for data center operations (G1), the questions on the UPS (G2), the generator (G3), the chilled water plant (G4), alarms (G5), fire systems (G6) and breakers (G7), the order of the technician plan (R1), and the job titles (R2). `research/74-data-center-operations-plan.md` says how, with the counts and the sources.
- **The answers on alarms and breakers say more than G5 and G7 below,** because a second reader corrected them. Only large breakers have the four settings. After an unknown cause a qualified person tests too. And the first alarm points to the cause only when the clocks of the systems agree.
- **Category strategy (G8), how savings are measured (G9) and the technician half of R3** (cross-connects, remote hands, returned parts) are on the site too. `research/82-buyer-and-technician-questions-2026-12-24.md` says how, and where the answers differ from the drafts below.
- **The list "Useful" of Part 2 is done.**
  - Two other passes added the questions on VLANs, a new switch, starting a server over the network, spare parts, taking racks out of service and shifts (technicians), and on spend analysis, should-cost and old stock (buyers).
  - As follow-up questions of answers that exist: SOP, MOP and EOP in `dct-safe`; the single-line diagram, and delta and wye, in `dcc-power`; the cooling that fails in `dco-chill`; a government contract in `dcc-proc`; the exchange rate in `dcc-negotiate`; the master schedule, and a delivery that fails the check, in `dcc-mrp`; late bills for demurrage in `dcc-supply`; Virginia's rules on water and noise in `industry#dc-rules`.
  - The task that joins the steps of a new server is `dct-r05`, "Put a new server into service". Its order is from [Lenovo's checklist for the setup](https://pubs.lenovo.com/sr650-v3/server_setup_checklist), and [Lenovo's page on the rack](https://pubs.lenovo.com/sr650-v3/install_the_server_to_rail) asks for three people. The way out of the rack is the question `dct-decom`.
- **The four additions under "Safety statements"** are in `dct-safe` and in the task `dct-r04`.
- **"Optional":** the lead times of August 2026 stand beside the older ones (`dcc-supply`, the word Long-lead equipment, `industry#con-new`), and quiz `su-01` no longer asks for their order. The drawing, the year with 366 days and the word Webhook are corrected.
- **The other half of R3:** the topic on supplier risk stands in the plans of buyers and of logistics. Its note for buyers named only export rules. Now it also names the suppliers of your suppliers.
- **Second reading:** the new texts were compared with their sources once more on the same day. That corrected the safety texts of this report too: who is told about a lockout, when the meter is checked, and that a MOP is not a rule for work on live parts. The lead time of 68 to 113 weeks is for pad-mounted transformers only.
- **Still open:** four points under "Not confirmed". A second try settled the others.

## Result

- **The facts hold up well.** 648 statements were compared with a source. 29 points need a change: 2 high, 9 medium, 18 low. None of the 259 quiz questions that were read has a wrong answer key.
- **Two things in force today are missing.** Virginia has taxed the electricity of data centers since July 1, 2026. And the table of import duties leaves out steel, aluminum and copper goods, China, and Canada.
- **Two technician answers need new text:** what to do when a breaker trips, and what happens to failed drives.
- **The biggest gap is a whole job.** Data center operations (power, cooling and fire systems) has no plan. 65 of 77 open operations postings in Virginia name fire systems, and the site does not explain them.
- **The technician plan starts with the wrong questions.** RAID, Linux, networks and server parts come at places 34 to 42 of 220.

## Part 1: facts to correct

How serious an error is in an interview:

- **High:** you say something wrong, or miss something, that the interviewer works with every week.
- **Medium:** a person from the trade would notice and correct you.
- **Low:** small, outdated or loosely worded. It rarely comes up.

### High

**1. Virginia's electricity tax on data centers is missing** (`interview/industry-dc.js`, question `industry#dc-rules`, after line 195, and the table of changes after line 217)

- **Now:** nothing. The whole site was searched for the words, the rate and the law's item number.
- **Correct:** "Since July 1, 2026, and until June 30, 2028, every data center in Virginia pays $0.011 for each kilowatt-hour it uses, on top of the power bill. It is a line of its own on the bill. A steady 100 MW costs about $9.6 million a year. The first collection was in September 2026. The state's general fund keeps at most $600 million a year, and the rest is paid back in proportion."
- **Source:** [Item 3-5.24 of House Bill 30, 2026 Special Session I](https://budget.lis.virginia.gov/item/2026/2/HB30/Chapter/3/3-5.24/); [Senate finance committee slides, August 19, 2026](https://sfac.virginia.gov/pdf/Tax%20Policy/2026/08192026_No2_Overview%20Jt.%20Tax%20Sub%20Data%20Center.pdf). 100,000 kW x 8,760 hours x $0.011 = $9,636,000.
- **Serious:** high for capacity, planning, purchasing and operations jobs in Northern Virginia. It is the newest cost of running a data center there, and a good one to raise yourself.

**2. Import duties: three groups in force are missing** (`guide/gaps-industries.js:3434`, table "Deep dive: US import duties in 2026, as of December 2026", question `gi-tr-export`; `interview/industry-dc.js:240`; `t/gaps-industries.js:2526`, word Section 301)

- **Now, the table:** five rows (emergency powers, Section 122, chips, forced labor, excess capacity). Each row is right.
- **Now, the answer to "Which tariffs touch our equipment?":** "Mainly the Section 232 tariffs on steel, aluminum and copper [[dc_p11021]]. \"Steel racks\" were listed on June 8, 2026, but whether that means server racks could not be checked, so check the list before you quote [[dc_p11032]]."
- **Now, the word:** "since July 24, 2026 they cover most goods from 60 economies that lack an enforced ban on imports made with forced labor."
- **Correct, three new rows for the table:**

  | Measure | Dates | State in December 2026 |
  |---|---|---|
  | Section 232 duties on steel, aluminum and copper goods | On the full value since April 6, 2026; lists changed on June 8, 2026 | In force. 50% on the metals. 25% on many goods made of them, such as liquid-filled transformers up to 10,000 kVA, dry ones up to 500 kVA, power cable, gas generator sets and steel storage racks. 15% in all through 2027 on larger transformers. Not listed: switchgear, diesel generator sets, UPS, batteries, servers, empty server cabinets |
  | Older Section 301 duties on goods from China | Since 2018; the US Trade Representative confirmed them on October 7, 2026 | In force. Some exclusions run through January 9, 2027 |
  | Section 338 duty of 50% on listed goods from Canada | Since August 22, 2026; list changed on October 30, 2026 | In force. The list has network gear, electrical panels, fiber cable and steel structures, but no servers and no transformers |

- **Correct, the answer:** "It depends on the part and on the country it comes from. Large transformers pay 15 percent in all, and smaller ones and power cable pay 25 percent. That is the metal duty. Switchgear, UPS, batteries, diesel generator sets and empty cabinets are not on the metal lists, so most of them pay the forced labor duty of 10 or 12.5 percent. That duty spares servers, drives, server parts, network gear and chips, and goods that enter duty-free from Mexico or Canada under the USMCA trade agreement. No item pays both. Goods from China also pay the older duties, and some panels and network gear from Canada pay 50 percent. Before I quote, I confirm the code and the country of origin with the customs broker."
- **The open question about racks has an answer:** the listed "steel racks" are storage racks (9403.20.0082). Customs puts empty server cabinets under 9403.10.0040, which is not listed.
- **Correct, the word:** "Two sets are in force: on goods from China since 2018, and since July 24, 2026 on most goods from 60 economies that lack an enforced ban on imports made with forced labor."
- **Source, metals:** [91 FR 18201, April 9, 2026](https://www.govinfo.gov/content/pkg/FR-2026-04-09/html/2026-06960.htm); [91 FR 34085, June 4, 2026](https://www.govinfo.gov/content/pkg/FR-2026-06-04/html/2026-11314.htm); [customs list of June 5, 2026](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/41aa83d). **China:** [91 FR 64212, October 7, 2026](https://www.govinfo.gov/content/pkg/FR-2026-10-07/html/2026-20510.htm); [91 FR 72610, November 10, 2026](https://www.govinfo.gov/content/pkg/FR-2026-11-10/html/2026-22925.htm). **Canada:** [91 FR 68861, October 30, 2026](https://www.govinfo.gov/content/pkg/FR-2026-10-30/html/2026-22292.htm). **Forced labor:** [customs message, July 2026](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/421d887); [91 FR 47318, July 28, 2026](https://www.govinfo.gov/content/pkg/FR-2026-07-28/html/2026-15181.htm). **Cabinets:** rulings [N362389, July 8, 2026](https://open-gov.usebase.io/rulings/N362389) and [N361684, June 2, 2026](https://open-gov.usebase.io/rulings/N361684), read on a mirror because the customs site refuses scripts.
- **Serious:** high for purchasing and planning. It is the most likely question about trade, and an interviewer thinks of steel and China first.

### Medium

**3. What to do when a breaker trips** (`guide/dc-tech.js:368`, question `dct-rack`; the same in the table of line 393)

- **Now:** "I report it, find the overload, and follow the site's procedure. After an overload it trips again, and on a single-corded server a reset is an outage."
- **What is wrong:** for a server with one cord, the trip itself is the outage, not the reset. And a trip is not always an overload. It can be a fault, and then the safety rule counts.
- **Correct:** "The breaker has cut the power, so first I see what lost it: servers with one cord are down, servers with two cords run on the other side. I report it, and nobody switches it back on yet. I look for the cause: too much load, or a fault, such as a burnt smell or one device that trips it. When the circuit is known to be safe, the person who is allowed to do it resets it by the site's procedure. If it trips again, I stop and call for help."
- **Source:** [29 CFR 1910.334(b)(2)](https://www.ecfr.gov/current/title-29/section-1910.334), read as of December 22, 2026: a circuit that a protective device has opened may not be switched on again until it is known to be safe. If it is clear that an overload and not a fault opened it, no examination is needed first.
- **Serious:** medium, and a safety question. It stands on a [list based on candidate reports](https://www.tryexponent.com/blog/data-center-technician-interview-questions) (updated December 2026).

**4. Shredding is no longer the standard answer for a failed drive** (`t/safety.js:161`, word Media sanitization; `q/safety.js:464` and `:474`, quiz `sf-14`)

- **Now, the word:** "A failed drive is tagged and locked in a cage until it is purged or shredded."
- **Now, the quiz:** the option "Physical destruction, such as shredding" with the note "Destroy works when it breaks the memory chips themselves, though it also ends the drive's life."
- **Correct:** "A failed drive is tagged and locked in a cage until it is purged, or destroyed by a method that the site's standard allows." Add to the note: "NIST advises against shredding for all but the least sensitive data, because a small piece of a modern chip can still hold data. For an SSD it names melting or burning." The right answer of the quiz (a magnet does not erase an SSD) stays.
- **Source:** [NIST SP 800-88 Rev. 2, September 2025](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r2.pdf), section 3.1.3; [NIST's questions and answers, July 16, 2026](https://csrc.nist.gov/files/pubs/sp/800/88/r2/final/docs/sp800-88r2-faq.pdf), Q10 and Q11.
- **Serious:** medium. "What happens to failed drives?" is a normal technician question. Many sites still shred, so name the site's own standard.

**5. The drawing on stranded capacity has numbers that cannot be true** (`diagrams.js:710`, `:714` and `:722`, drawing `capacity-limits`)

- **Now:** "720 of 1,000 kW" of power, "940 of 1,000 kW of heat rejection", and "Stranded here: 280 kW of power and 80 cabinet positions that cannot be used until cooling is added."
- **What is wrong:** nearly all power becomes heat, as the site says itself, so 720 kW of power cannot make 940 kW of heat. And the cooling that is left can still carry some load.
- **Correct:** "720 of 766 kW of heat rejection" and "Stranded until cooling is added: 234 of the 280 kW and 73 of the 80 positions that are free." In the caption: "so most of the free floor space and most of the free power cannot be used".
- **Source:** arithmetic. 766 - 720 = 46 kW of cooling left, 280 - 46 = 234 kW. At 6 kW a cabinet, 46 kW is 7 more cabinets. The site's own example in quiz `dc-14` counts it the same way.
- **Serious:** medium for capacity and planning jobs, because the follow-up is a calculation.

**6. Earned value: the Defense Department raised its limits** (`interview/industry-build.js:190` and `:200`, question `industry#con-rules`)

- **Now, line 190:** "Defense cost or incentive contracts of $20 million or more need an earned value system that complies with it".
- **Now, line 200:** "Defense cost or incentive contracts and subcontracts of $20 million or more need a system that complies with it, and at $50 million or more one that the agency has found compliant; below $20 million it is optional".
- **Correct:** "Since February 1, 2026, Defense cost or incentive contracts of $50 million or more need a system that follows EIA-748. At $100 million or more the agency must have found the system compliant. Below $50 million it is optional." Add that the printed rule, DFARS 234.201, still shows the old numbers.
- **Source:** class deviation 2026-O0011: [first version, in effect February 1, 2026](https://www.acquisition.gov/sites/default/files/page_file_uploads/DoD_RFO_Deviation_Part-34.pdf); [revision of August 2026](https://www.acq.osd.mil/dpap/dars/classdev/DFARS_RFO/Part-234/2026-O0011_Rev1_TAB_A_Deviation_Memo.pdf).
- **Serious:** medium. A project controls interviewer at a defense contractor works with the new numbers.

**7. The 43-day shutdown is no longer the longest** (`interview/industry-gov.js:211`, `:213`, `:247`, `:248` and `:63`, question `industry#gov-new`)

- **Now:** "The longest shutdown on record, 43 days", "after the longest shutdown on record, 43 days, in 2025", "after a record 43-day shutdown in 2025" and "After the record 43-day shutdown (October 1 to November 12, 2025)".
- **Correct:** "a 43-day shutdown of the whole government in 2025, and a 76-day one at Homeland Security in 2026 (February 14 to April 30), the longest on record". For the Border Patrol and ICE it lasted 116 days, until June 10, 2026.
- **Source:** [Congressional Research Service, R49105, August 7, 2026](https://www.everycrsreport.com/reports/R49105.html).
- **Serious:** medium at federal contractors, above all for work with Homeland Security.

**8. The metal duty in the construction topic** (`interview/industry-build.js:230`, question `industry#con-new`; its source is line 65)

- **Now:** "50% or 25% depending on the list, 10% if the metal was melted or smelted in the US, and 15% in all through 2027 for the goods in Annex III [[build_232_apr26]], which Wikipedia says include electrical grid equipment (the annex itself was not read)".
- **Correct:** "50% or 25% depending on the list. 10% for copper goods and for goods made of steel or aluminum if at least 85% of the metal is from the US, but not for basic steel and aluminum products. 15% in all through 2027 for the goods in Annex III, which include liquid-filled transformers over 10,000 kVA, dry ones over 500 kVA, and transformer parts. Switchgear is on no list." Replace Wikipedia with the customs list.
- **Source:** [customs list of June 5, 2026](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/41aa83d); [91 FR 34085, June 4, 2026](https://www.govinfo.gov/content/pkg/FR-2026-06-04/html/2026-11314.htm) (85% since June 8, 2026, before that 95%).
- **Serious:** medium. Electrical gear is what a data center builder is asked about.

**9. Virginia's sales tax exemption: the value is three years old** (`interview/industry-dc.js:195`, question `industry#dc-rules`)

- **Now:** "the exemption runs through June 30, 2035 [[dc_salestax]]. JLARC, the legislature's audit agency, put the tax savings at $928 million in fiscal 2023".
- **Correct:** "the exemption runs through June 30, 2035. A company that invests $35 billion and creates 1,000 jobs can keep it to 2040, and one with $100 billion and 2,500 jobs to 2050. Its value was $1.94 billion in fiscal 2025, state and local tax together, up from $903.5 million in fiscal 2023."
- **Source:** [Senate finance committee slides, August 19, 2026](https://sfac.virginia.gov/pdf/Tax%20Policy/2026/08192026_No2_Overview%20Jt.%20Tax%20Sub%20Data%20Center.pdf), slides 5 to 7; [Code of Virginia 58.1-609.3](https://law.lis.virginia.gov/vacode/title58.1/chapter6/section58.1-609.3/).
- **Serious:** medium. The exemption is the main political question about data centers in Virginia, and the site's number is half of the new one.

**10. The chip duty does not spare every US data center** (`interview/industry-dc.js:215`; `q/industry.js:260`, note in quiz `ind-11`)

- **Now:** "A 25% tariff on certain advanced chips; chips for US data centers are exempt" and "That tariff, of January 2026, leaves out chips for US data centers."
- **Correct:** "A 25% tariff on advanced chips in two narrow ranges of performance; chips for US data centers with more than 100 MW of new load for AI are exempt". The table in `gi-tr-export` already has it right.
- **Source:** [customs message CSMS 67400472, January 14, 2026](https://content.govdelivery.com/accounts/USDHSCBP/bulletins/4047318).
- **Serious:** medium for buyers. An ordinary data center is not exempt because it is a data center.

**11. Live electrical work: the 2027 edition of NFPA 70E adds a second person** (`guide/pm.js:5003`, question `pm-dcbuild`)

- **Now:** "adds a written justification approved by the person with authority and the protective equipment named on the arc flash label."
- **Correct:** keep it and add: "The 2027 edition, published in 2026, also asks for one more person, trained for an emergency, to be present when the permit calls for protective equipment against shock or arc flash." The technician question `dct-safe` should have this too.
- **Source:** [NFPA, June 11, 2026](https://community.nfpa.org/news/11532318); [NFPA committee text of 130.2(A)(2), August 26, 2025, page 80](https://docinfofiles.nfpa.org/files/AboutTheCodes/70E/70E_A2026_EEW_AAA_SD_SRStatements.pdf). The printed edition was not read, and its first day in force was found only in secondary sources, so don't name a date.
- **Serious:** medium, because it is a safety statement. NFPA 70E is an industry standard, not a law.

### Low

**12. Another person's lock** (`guide/dc-tech.js:215` and `:235`, `t/safety.js:82`)

- **Now:** "Only the authorized employee applies the lock, and nobody removes another person's lock." and "Never remove or work around someone else's lock or tag."
- **Correct:** keep it as your own rule and add the exception: "If the person went home, only the employer can have the lock removed, by a written procedure: check that the person is not on site, try to reach them, and tell them before they start work again."
- **Source:** [29 CFR 1910.147(e)(3)](https://www.ecfr.gov/current/title-29/section-1910.147), read as of December 22, 2026. **Serious:** low, but it is the usual follow-up.

**13. The rule on generator emissions is a state law now** (`interview/industry-dc.js:196`)

- **Now:** "since July 1, 2026, new or changed generators at Virginia data centers must meet Tier 4 emission levels, an engine standard, per Loudoun's summary of state guidance".
- **Correct:** "for a data center that applies for an air permit on or after July 1, 2026, Virginia law asks that each generator's emission limit is at or below that of a Tier 4 equivalent engine."
- **Source:** [Code of Virginia 10.1-1322.6 (2026, chapter 397)](https://law.lis.virginia.gov/vacode/title10.1/chapter13/section10.1-1322.6/); [9VAC5-50-610, in effect November 4, 2026](https://law.lis.virginia.gov/admincode/title9/agency5/chapter50/section610/). **Serious:** low to medium for a buyer of generators.

**14. The four PJM auctions at the cap were base auctions** (`t/industry-dc.js:37`; `interview/industry-dc.js:77`, `:143`, `:145`, `:161` and `:189`)

- **Now:** "There is one auction per delivery year, and four were held from July 2025 to December 2026."
- **Correct:** "There is one base auction per delivery year, and smaller incremental auctions can follow. Four base auctions were held from July 2025 to December 2026." In the other five places add the word "base".
- **Source:** [PJM, third incremental auction for 2026/2027, March 9, 2026](https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2026-2027/2026-2027-3ia-report.pdf): $164.70 per MW-day, half the base price of $329.17. **Serious:** low.

**15. Programs to cut load at peak times** (`interview/industry-dc.js:193`)

- **Now:** "must file voluntary programs that pay customers of 25 MW or more to cut their load at peak times by January 15, 2027".
- **Correct:** "must file, by January 15, 2027, voluntary programs in which customers of 25 MW or more, with a load factor of 75% or more, cut their load at peak times. Payment is optional."
- **Source:** [Code of Virginia 56-596.7 (2026)](https://law.lis.virginia.gov/vacode/title56/chapter23/section56-596.7/). The state commission decides by November 30, 2027. **Serious:** low.

**16. When a RAID set is "degraded"** (`diagrams.js:1102`, drawing on RAID levels)

- **Now:** "An array that has lost as many drives as it can survive is degraded: it still works, but one more failure, or pulling the wrong drive, loses the data."
- **Correct:** "An array is degraded as soon as one drive has failed. It still works. RAID 5 is then one failure away from losing the data; RAID 6 survives one more."
- **Source:** [Linux kernel documentation on software RAID](https://docs.kernel.org/admin-guide/md.html), opened December 24, 2026: one failed or missing drive counts as degraded by 1. The site's own text `dct-stor` agrees. **Serious:** low to medium for technicians, because pulling the wrong drive is the classic mistake to talk about.

**17. Static electricity** (`t/safety.js:16`)

- **Now:** "ESDA: many parts are damaged below 100 V; people feel a discharge only at a few thousand volts."
- **Correct:** "ESDA: many parts are damaged below 100 V. In a study with 11 people, most felt a discharge at 2,000 V." Only the first half stands in the ESDA text. The second comes from a small study with 11 people. Many guides say 3,000 V or more, and the study calls such numbers often overstated.
- **Source:** [ESD Association, Fundamentals, part 1, 2013](https://www.esda.org/assets/Documents/FundamentalsPart1.pdf); [study at the Electrostatics conference, November 2025](https://aidic.it/electrostatics2025/programma/Viheriaekoski%201st.pdf). **Serious:** low.

**18. Executive Order 14402** (`interview/industry-gov.js:214`)

- **Now:** "a contract that is not fixed price needs agency head approval at $10 million or more, or $100 million at DoD".
- **Correct:** add "$35 million at NASA and $25 million at Homeland Security".
- **Source:** [91 FR 24325, May 5, 2026](https://www.govinfo.gov/content/pkg/FR-2026-05-05/html/2026-08900.htm). **Serious:** low; the row names Leidos, which sells to Homeland Security.

**19. ITAR definitions** (`t/procurement.js:628`)

- **Now:** "The definitions are in 22 CFR part 120, subpart B". **Correct:** "subpart C".
- **Source:** [eCFR, title 22 part 120, December 22, 2026](https://www.ecfr.gov/current/title-22/chapter-I/subchapter-M/part-120). **Serious:** low.

**20. The end of SAP ECC maintenance** (`guide/changes.js:3342`; short lines at 3294, 3301, 3308, 3309 and 3360)

- **Now:** "SAP ECC's mainstream maintenance ends at the end of 2027 and extended maintenance at the end of 2030."
- **Correct:** say once that this holds for SAP ECC 6.0 "with its latest three enhancement packages".
- **Source:** [SAP's maintenance page, opened December 24, 2026](https://support.sap.com/en/release-upgrade-maintenance/maintenance-information/maintenance-strategy/s4hana-business-suite7.html). **Serious:** low.

**21. The customs code does not set the duty alone** (`t/supply.js:353` and `:355`, `q/supply.js:401`, `guide/dc-capacity.js:478`)

- **Now:** "The classification number for imported goods that sets the duty rate." and "The code sets the duty rate, so a wrong code changes landed cost."
- **Correct:** "The code sets the normal duty. The extra duties of 2025 and 2026 also depend on the country of origin."
- **Source:** the customs message on the forced labor duty in number 2, with a rate for each economy. **Serious:** low; the natural follow-up is "And where does it come from?"

**22. Small parcels: the date for mail** (`guide/gaps-industries.js:5997` and `:6115`, `t/gaps-industries.js:4158`)

- **Now:** "a customs (CBP) rule made it indefinite from 2026-06-24". **Correct:** "two customs rules made it indefinite, from 2026-06-24 and, for international mail, from 2026-07-24".
- **Source:** [91 FR 37789](https://www.govinfo.gov/content/pkg/FR-2026-06-24/html/2026-12670.htm) and [91 FR 37801](https://www.federalregister.gov/documents/2026/06/24/2026-12669/indefinite-suspension-of-the-de-minimis-exemption-for-mail-shipments-and-new-postal-informal-entry), June 24, 2026. **Serious:** low.

**23. More economies ban goods made with forced labor** (`guide/gaps-industries.js:3114`)

- **Now:** "Canada, Ecuador, the European Union, Indonesia, Mexico and Pakistan have such import bans but do not enforce them well".
- **Correct:** add "Cambodia, Guatemala, Honduras, India, Sri Lanka, and Trinidad and Tobago had also passed such bans by July 28, 2026".
- **Source:** [91 FR 47318, July 28, 2026](https://www.govinfo.gov/content/pkg/FR-2026-07-28/html/2026-15181.htm). **Serious:** low.

**24. Freight classes changed again** (`t/supply.js:257`; also `q/supply.js:265` and `guide/dc-capacity.js:1036`)

- **Now:** "Since July 19, 2025 (NMFC Docket 2025-1), many more items are classed by density alone, on a 13-step density scale."
- **Correct:** add "Later updates moved more items: December 6, 2025, May 23, 2026 and December 12, 2026."
- **Source:** [Old Dominion, a carrier, updated December 22, 2026](https://www.odfl.com/us/en/resources/freight-knowledge/odfl-blog/nmfc-class-changes.html). **Serious:** low.

**25. AACE estimate classes** (`interview/industry-build.js:171`)

- **Now:** "at 65% to 100% in AACE's own table for process plants (18R-97)", from the edition of 2011.
- **Correct:** add "Buildings have their own version, 56R-08, of August 7, 2020." Its percentages were not read, because the document costs money.
- **Source:** [AACE's list of recommended practices, opened December 24, 2026](https://www.pathlms.com/aace/courses/2928). **Serious:** low; an estimator may ask which version fits a data center.

**26. The 20-day rule has an exception** (`guide/pm.js:562`, `t/vendors.js:412`, `q/vendors.js:244` and `:251`)

- **Now:** "costs incurred more than 20 days before that notice are not covered". **Correct:** add "except where the government's own specifications were defective".
- **Source:** [FAR 52.243-4(d), eCFR December 22, 2026](https://www.ecfr.gov/current/title-48/section-52.243-4). **Serious:** low.

**27. CoreWeave's backlog** (`interview/industry-dc.js:101`, row "Backlog (remaining performance obligations)")

- **Now:** "CoreWeave about $132.5 billion, same date". **Correct:** add "which also counts other committed amounts".
- **Source:** [CoreWeave, November 10, 2026](https://investors.coreweave.com/news/news-details/2026/CoreWeave-Reports-Strong-Third-Quarter-2026-Results/default.aspx), its footnote on backlog, read in a search summary. **Serious:** low.

**28. Equinix: a newer year exists** (`guide/dc-capacity.js:315`, twice; `q/capacity.js:231`; `t/capacity.js:569`)

- **Now:** "interconnection was 19% of recurring revenue in 2024". **Correct:** change 2024 to 2025. It is still 19% ($1,655 million of $8,739 million).
- **Source:** [Equinix, February 11, 2026](https://investor.equinix.com/sec-filings/all-sec-filings/content/0001101239-26-000030/february112026pressrelease-.htm). **Serious:** low.

**29. A sentence lost its end** (`guide/gaps-markets.js:4271`, LaunchMetrics)

- **Now:** "then compare rivals in the same week, as in Business cases". **Correct:** name the question it points to, or end after "week". **Serious:** low, only confusing.

### Safety statements

46 statements on safety and hardware were compared with OSHA's rules, NIST, NFPA and the makers. None of them tells the reader to do something dangerous. Numbers 3, 4, 11 and 12 above are the ones to correct. Four additions are worth one sentence each in `dct-safe` or `dct-rack`:

- **Tell people.** Those who use the equipment or work in that area are told before the locks go on, and again after they come off, before the power is back ([29 CFR 1910.147(b), (c)(9) and (e)(2)(ii)](https://www.ecfr.gov/current/title-29/section-1910.147)).
- **Test before you touch.** A qualified person tests the parts with a meter. The meter is checked on a known live source right before and right after the test. NFPA 70E, section 120.6(7), asks for it at every voltage ([Panduit, February 4, 2026](https://www.panduit.com/en/about/blog/nfpa-70e-technical-committee.html), [Fluke](https://www.fluke.com/en-us/learn/blog/electrical/part-1-electrical-testing-safety-preparing-for-absence-of-voltage-testing)), OSHA only above 600 volts ([29 CFR 1910.333(b)(2)(iv)(B)](https://www.ecfr.gov/current/title-29/section-1910.333)).
- **Make sure that no light is in the fiber** before you look at its end with a handheld scope, because the scope focuses the light into your eye. Turn the source off or unplug the far end, and check with a power meter (task `dct-r04`, question `dct-rack`). Source: [Fiber Optic Association](https://www.thefoa.org/tech/ref/safety/safe.html), opened December 24, 2026.
- **A degausser must be strong enough for the drive** ([NIST's questions and answers, July 16, 2026](https://csrc.nist.gov/files/pubs/sp/800/88/r2/final/docs/sp800-88r2-faq.pdf), Q8).

### Optional

- **Lead times** (quiz `su-01`, `q/supply.js:19`; also `guide/dc-capacity.js:478`, `t/supply.js:15`, `interview/industry-build.js:231`): the quiz asks for the order of one primer that gives no source for these numbers. A newer guide has another order: pad-mounted transformers 68 to 113 weeks, generators 60 to 100, switchgear 38 to 63 ([trade press on Cushman & Wakefield, August 27, 2026](https://www.credaily.com/briefs/data-center-construction-costs-jump-21-since-2024/)). A better question: "What do you do when the transformer takes 100 weeks?"
- **Drawing "Four numbers that are all called capacity"** (`diagrams.js:701`): write "usable minus contracted, before any safety margin".
- **$333.44 x 365** (`t/industry-dc.js:40`, `interview/industry-dc.js:268`): that delivery year has 366 days, so about $122,000.
- **Shortfall of the 2027/2028 auction** (`interview/industry-dc.js:189`): the site's 6,623 MW is right. It stands in [PJM's press release of December 17, 2025](https://www.pjm.com/-/media/DotCom/about-pjm/newsroom/2025-releases/20251217-pjm-auction-procures-134479-mw-of-generation-resources.pdf). PJM's [report of the same day](https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2027-2028/2027-2028-bra-report.pdf) takes off 106.5 MW of customers who cut their use when prices rise, and gives 6,516.6 MW. So you may also hear "about 6,500".
- **Webhooks:** `gi-sh-lastmile` says to save the event first and then answer, the word Webhook says to answer first. One sentence fits both: "Save or queue the event, answer 2xx, then process it."

### Not confirmed

**Second try on December 24, 2026.** Many pages that refuse a script opened for another reader, so most points are settled.

- **Confirmed: Shopify.** Its own filing ends with [sales through December 31, 2026](https://help.shopify.com/en/manual/taxes/shopify-tax/automated-filing/filing-partners), in New York with the quarter to February 2027. It collects and files the tax of its [Shop channel](https://help.shopify.com/en/manual/online-sales-channels/shop/sales-tax) since January 1, 2025.
- **Confirmed: construction and labor.** [Injury rates of 2024](https://www.bls.gov/web/osh/table-1-industry-rates-national.htm), [electricians' pay](https://www.bls.gov/ooh/construction-and-extraction/electricians.htm), [CBRE's 2,420.2 MW](https://www.cbre.com/insights/books/north-america-data-center-trends-h1-2026) and the [$2,000 of Davis-Bacon](https://www.dol.gov/agencies/whd/government-contracts/construction).
- **Confirmed: tax and banks.** The [FDIC rule](https://www.fdic.gov/news/press-releases/2026/fdic-board-approves-final-rule-implementing-genius-act) takes effect on January 18, 2027. Search results of [Utah's tax office](https://tax.utah.gov/sales/remote-sellers) say that the count of 200 sales ended on July 1, 2025.
- **Confirmed: companies.** [Leidos](https://www.sec.gov/Archives/edgar/data/1336920/000133692026000290/ldos100226q3pressreleaseex.htm), [American Tower's 53%](https://www.sec.gov/Archives/edgar/data/1053507/000105350726000154/pressreleaseq32026.htm), [Affirm](https://www.sec.gov/Archives/edgar/data/1820953/000162828026071005/affirmfq127shareholderle.htm), Hilton's [9,158 properties, 46 of them its own](https://www.sec.gov/Archives/edgar/data/1585689/000158568926000007/hlt-20251231.htm), Exiger's posting, and [Databento's 2.9%](https://databento.com/docs/portal/live-data).
- **Confirmed: technical.** [OSHA's letter of 2006](https://www.osha.gov/laws-regs/standardinterpretations/2006-12-19), [GAO-17-768](https://www.gao.gov/products/gao-17-768), [INFICON's formula](https://www.inficon.com/en/news/the-three-fundamental-drivers-of-fab-cycle-time), which gives the numbers for one tool, and [Tuesday](https://www.eia.gov/ask/faq.php?id=2&t=9) as the day of the diesel prices.
- **Corrected: TIA-568.0-D** in the word Bend radius. Edition E took its place in March 2020. The word names no edition now, and says that the maker's own value counts first.
- **Still open:** France's "no penalties for 2026"; Hilton's 95% and $2,780 million; Deltek's multiplier of 3.11 (its page shows only the 16.7%); IBM's rack page.
- **Events without a result yet:** the petition on the Digital Gateway case at the Supreme Court of Virginia; the result of the state tax subcommittee of December 2026; a supplement on AI to TIA-942-C.

## Part 2: missing topics

**Why `research/48` did not show these gaps.** It marks server hardware and data center operations, supply chain, and vendor management as Covered. But it counted 170 saved postings: 4 for purchasing, 1 for logistics, and none for data center technicians or data center capacity. Covered there means that the site names a skill often enough, not that it answers the question.

**How the ranking works.** Must have: asked in at least two independent interview reports, or named in most postings of a job, and the site cannot answer it. Useful: a likely follow-up, or evidence from one employer only. Every topic was searched on the whole site under several names first.

**Evidence.** 126 postings were read, 103 of them in Virginia or remote: 59 for operations, 22 for technicians, 21 for purchasing, 12 for supply chain and 12 for planning. Counts such as "5 of 22" below use these. Two larger counts were made by script on December 24, 2026: 77 open operations postings in Virginia (53 from Amazon, which uses one template, so its counts are not independent) and 42 purchasing postings (36 from Amazon). "Summary" marks an interview report that was read only in a search engine's summary, because Glassdoor and Taro refuse scripts.

### Must have

**G1. A plan for data center operations** (area `dc`, `paths.js`)

- **Evidence:** of the 77 postings, 71 name cooling, 66 shifts or on-call work, 65 fire systems, 64 generators, 64 alarms or building management, 60 written procedures, 59 UPS or batteries. 56 of 59 job titles find no plan. The other three open the plan of the server technician.
- **What it needs:** one more job with the titles engineering operations technician, critical facilities or operations technician, critical environment technician or operator, facilities technician, facility manager, chief engineer, site engineer and controls technician.
- **What is there already:** `dcc-power`, `dcc-cooling`, `dct-safe`, `pm-commissioning`, `ginf-dcdata` and `psk-cmms`. G2 to G7 are the new parts.
- **A free outline:** [Amazon's own course for this job](https://www.coursera.org/learn/aws-data-center-engineering-operations-technician), updated December 2026, 15 modules (opened).

**G2. How a UPS works, and what "on bypass" means** (area `dc`, topic Power and cooling)

- **Evidence:** 59 of 77 postings. Asked at Microsoft in September 2025, how UPS, transfer switch and generator work together ([this page](https://www.glassdoor.com.au/Interview/Microsoft-Interview-E1651-RVW103295862.htm) or [this one](https://www.glassdoor.ie/Interview/Microsoft-Interview-E1651-RVW100253931.htm), summary), and at [Amazon](https://www.glassdoor.ie/Interview/Amazon-Web-Services-Interview-E7470741-RVW97490632.htm) (types and parts, summary).
- **On the site:** only that the inverter is always on, and a maintenance bypass. The words rectifier, static bypass and the kinds of batteries are missing.
- **Short answer:** "The rectifier turns the utility's AC into DC. The DC feeds the inverter, which makes clean AC for the servers, and it charges the batteries. When the utility fails, the batteries feed the inverter, so the servers see no break. If the inverter fails or is overloaded, a static switch moves the load to bypass. Then the servers run on plain utility power with no battery behind them, so I treat 'on bypass' as urgent. For service, a maintenance bypass takes the whole UPS out."
- **Batteries:** "Most are lead-acid or lithium-ion. Lead-acid can give off hydrogen, so the room needs ventilation, and a place to wash eyes and skin where acid is open. Both kinds can go into thermal runaway: a cell makes heat faster than it can lose it. A lithium-ion cell then gives off gas that burns, and can set off the next one. If I see swelling, heat, smoke or a smell, I leave, warn others and start the emergency procedure."
- **Source:** [Vertiv, Liebert NXL manual, 2008, section 1.2](https://www.vertiv.com/48ee15/globalassets/products/critical-power/uninterruptible-power-supplies-ups/liebert-nxl-operation-and-maintenance-manual_00.pdf); [29 CFR 1910.151(c)](https://www.ecfr.gov/current/title-29/section-1910.151) (a place to wash eyes and skin) and [1910.305(j)(7)](https://www.ecfr.gov/current/title-29/section-1910.305) (ventilation), December 1, 2026; 1926.441, named here before, is a rule for construction; [Battcon 2010, sealed lead-acid batteries in thermal runaway](https://www.vertiv.com/48dfba/globalassets/documents/battcon-static-assets/2010/when-thermal-runaway-strikes-what-should-you-do.pdf); [FM, UPS battery safety, April 2026](https://www.fm.com/-/media/project/publicwebsites/fm/files/resources/research-technical-reports/ups-battery-safety_fire-and-explosion-hazard-assessment-and-mitigation.pdf).

**G3. The generator: how it makes power, how it is tested, why it does not start** (area `dc`, topic Power and cooling)

- **Evidence:** 64 of 77 postings. Microsoft and Amazon, the same reports as in G2 (summary).
- **On the site:** the start, the transfer, the fuel. No regular test, and not how the machine works.
- **Short answer:** "A diesel engine turns the rotor, which carries a magnetic field. The field moves past the coils of the stator and makes a voltage in them. Speed and number of poles set the frequency: 4 poles at 1,800 turns a minute give 60 hertz. When the utility fails, the transfer switch calls for a start, and the UPS carries the load until the generator is ready. NFPA 110, the standard for emergency generators, asks for a test at least once a month: 30 minutes at 30 percent of the nameplate load, or at the exhaust temperature that the maker recommends. With too little load, a diesel collects unburned fuel in its exhaust, called wet stacking. If it does not start, I check the starting battery first, then whether it stands on automatic, the breaker, and the fuel."
- **Safety:** a generator on automatic can start at any moment, so nobody works on it without lockout ([29 CFR 1910.147](https://www.ecfr.gov/current/title-29/section-1910.147)).
- **Hours:** the national rule allows an emergency generator 100 hours a year for tests and maintenance, and sets no limit for a real emergency ([40 CFR 60.4211(f)](https://www.ecfr.gov/current/title-40/section-60.4211)). Virginia also allows at most 500 hours a year for all purposes, and no scheduled tests from 7 a.m. to 5 p.m. between May 1 and September 30.
- **Source:** [Energy Department handbook 1011, June 1992, volume 3, equation 10-1](https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1011-92_VOL3.pdf); [NFPA 110 committee text of October 2019](https://docinfofiles.nfpa.org/files/AboutTheCodes/110/110_A2021_EPS_AAA_FD_FRStatements.pdf); [EC&M, nine reasons generators fail to start, April 2007](https://www.ecmweb.com/maintenance-repair-operations/article/20888304/top-nine-reasons-generators-fail-to-start); [Virginia environmental agency, August 19, 2026](https://sfac.virginia.gov/pdf/Tax%20Policy/2026/08192026_No4_DEQ_Data%20Center%20Presentation.pdf).

**G4. The chilled water plant as one walk** (area `dc`, question `dcc-cooling`)

- **Evidence:** 71 of 77 postings name cooling. The refrigeration cycle was asked at Microsoft (September 2025, see G2), at [T5 (May 2022)](https://www.glassdoor.it/Colloquio/T5-Data-Centers-Colloquio-E802938-RVW80948255.htm) and at Amazon (summary).
- **On the site:** chillers, cooling towers, economizers and the refrigeration cycle. But the cycle is marked "Less important", because the site knew only "two undated reports". Missing: the three loops as one story, what wet bulb means (it is named once), and water care.
- **Short answer:** "A water-cooled plant has three loops. Chilled water carries the heat from the air handlers to the chiller. In the chiller, the refrigerant takes the heat and hands it to the condenser water. The condenser water carries it to the cooling tower, where some of the water evaporates and takes the heat into the air. Because the tower cools by evaporation, its limit is the wet-bulb temperature, the lowest that evaporation alone can reach in that air. The water that evaporates leaves its minerals behind. So some water is drained and replaced, called blowdown, to keep scale and corrosion down."
- **Source:** [EPA, chilled water systems, October 2012](https://www.epa.gov/system/files/documents/2023-05/ws-commercial-watersense-at-work_Section_6.4_Chilled_Water_Systems.pdf); [Energy Department on cooling towers, updated May 26, 2026](https://www.energy.gov/cmei/femp/best-management-practice-10-cooling-tower-management); [Energy Department tip sheet on wet bulb, no date](https://betterbuildingssolutioncenter.energy.gov/sites/default/files/resources_BP/Tipsheet%201%20-%20Replace%20Once%20Through%20Cooling.pdf).

**G5. An alarm comes in: what do you do?** (area `dc`, topic Safety and procedure)

- **Evidence:** 64 of 77 postings; 12 of 13 employers name a monitoring system. Module 12 of Amazon's course. No candidate report was found.
- **On the site:** what the systems record (`ginf-dcdata`), not what a person does.
- **Short answer:** "I read it first: which equipment, how serious, since when. I acknowledge it, which tells the others that I have it. It fixes nothing. If many alarms come at once, I look for the first one, because one failure can raise many. I check the equipment if it is safe, follow the emergency procedure, and call the next person early. People come first, then the critical load, then the equipment. The root cause comes last. Then I write down the times and what I did, and hand it over at the end of the shift."
- **Source:** the course above; a [CyrusOne posting, December 8, 2026](https://cyrusone.wd1.myworkdayjobs.com/CyrusOneCareerPortal/job/Sterling-VA/Critical-Environments-Operator-II_R0008501) (first the critical load, then damage to equipment, then root cause); a [Digital Realty posting, December 18, 2026](https://hdep.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_2003/job/9259) (alarm escalation and acknowledgement). "People first" follows the course.

**G6. Fire systems in a data hall** (area `dc`, topic Safety and procedure)

- **Evidence:** 65 of 77 postings; module 8 of the course. One candidate report was found later ([Oracle, August 2021](https://www.glassdoor.ca/Interview/Oracle-Data-Center-Engineer-Interview-Questions-EI_IE1737.0,6_KO7,27.htm), summary).
- **On the site:** sprinklers and fire alarms are only named, in lists about construction and moving into a building (`pm-capital`, `gi-cap-workplace`). Nothing explains pre-action pipes, clean agent gas, early smoke detection or the signals of the fire panel.
- **Short answer:** "First, early smoke detection. Second, water, usually as a pre-action system: the pipes stay dry. With a single interlock, a detector alone lets water into the pipe, and a sprinkler head must still open. With a double interlock, it needs both a detector and an open head, so one broken head or one false alarm floods nothing. Third, some rooms use a gas that leaves nothing on the equipment. If its concentration is not safe for people, an alarm must give them time to leave first. The fire panel knows three signals. Alarm means danger now. Supervisory usually means that a fire system is not ready, for example a closed sprinkler valve. A smoke detector in an air duct often gives this signal too, so I have the place checked. Trouble means a fault in the alarm system itself. When the release alarm sounds, I leave. I never switch a system off without the site's permit."
- **Source:** [Viking, pre-action manual with the definitions of NFPA 13, February 2010](https://www.vikinggroupinc.com/sites/default/files/documents/Preaction%20System%20Manual.pdf); [Consulting-Specifying Engineer on data centers, May 2008](https://www.csemag.com/data-center-fire-suppression/); [29 CFR 1910.162(b)(5)](https://www.ecfr.gov/current/title-29/section-1910.162), December 22, 2026; [NFPA fact sheet on fire alarms, January 2022](https://www.villageofpennyan.gov/uploads/1/2/3/8/123892065/nfpa-fire-alarm-basics-fact-sheet.pdf).

**G7. Breaker settings: L, S, I and G** (area `dc`, topic Power and cooling). Must have before an Amazon interview, useful elsewhere.

- **Evidence:** two Amazon reports: the group in G2, and [Frankfurt, June 2024](https://www.jointaro.com/interviews/companies/amazon/experiences/engineering-and-operations-technician-eot-frankfurt-am-main-june-1-2024-no-offer-neutral-9fbdf7eb) (summary).
- **Short answer:** "L, long time: an overload, after a delay. S, short time: a short circuit, after a short delay, so that the breaker closest to the fault can open first. I, instantaneous: a very large fault current, at once. G, ground fault: current that leaks to ground. An engineer sets them from a coordination study, so that a fault in one rack does not open the main breaker. I never change a setting on my own."
- **Source:** [Schneider Electric, MasterPact catalog, 2020](https://www.productinfo.schneider-electric.com/0613ct0001mp/0613ct0001-masterpact-nt-and-nw-catalog/English/0613CT0001%20MasterPact%20NT-NW%20Universal%20Power%20Circuit%20Breaker%20Catalog%20%28boolkmap%29_0000457284.xml/$/OverviewOfMicrologicTripSystems-F302C81E) (the four functions; settings by a qualified engineer; a coordination study is recommended). The reason for the short delay: [Eaton](https://www.eaton.com/content/dam/eaton/products/electrical-circuit-protection/molded-case-circuit-breakers/selective-coordination-application-paper-ia01200002e.pdf) (summary).

**G8. Category strategy** (area `buying`, topic Vendors and procurement)

- **Evidence:** 31 of 42 purchasing postings name category managers or category management, and 13 ask for a category strategy. One [undated list of questions](https://clear.glassdoor.nl/Interview/procurement-category-manager-interview-questions-SRCH_KO0,28_IP3.htm) asks how you would approach a category (summary). No report names the Kraljic matrix, so use it as a tool, not as a word to drop.
- **Short answer:** "A category is a group of things we buy from the same market, such as switchgear. I look at what we spend, what the engineers really need, and who can make it. Then I ask two questions: how much does it matter to our result, and how risky is the supply? Matters a lot and easy to get, such as racks: suppliers compete. Matters a lot and hard to get, such as transformers: few suppliers, long agreements, reserved capacity. Matters little but hard to get, such as one special spare part: stock and a second source. Matters little and easy: simple ordering."
- **Source:** [CIPS on the Kraljic matrix, opened December 24, 2026](https://www.cips.org/intelligence-hub/supplier-relationship-management/kraljic-matrix). The examples are ours.

**G9. How do you measure savings?** (area `buying`, topic Vendors and procurement)

- **Evidence:** 23 of 42 purchasing postings name savings. The site's own bank has the question how to save money and keep the quality (SUP-U36). The site explains savings only for freight.
- **Short answer:** "I keep two numbers apart. A cost reduction is money that leaves the budget: the same thing cost 100 last year and costs 92 now, and finance can see it. Cost avoidance is an increase that did not happen, or more for the same money: the supplier asked for 8 percent more and I agreed 3. Both count, but I never add them together. I agree the starting price with finance before I negotiate."
- **Watch out:** companies draw the line differently. The US General Services Administration counts paying less, using less, and getting more for the same cost all as avoidance. Ask which definition they use.
- **Source:** [GAO-25-107398](https://files.gao.gov/reports/GAO-25-107398/index.html) (summary).

### Three repairs that are as urgent as a must-have topic

**R1. The technician plan starts with the wrong questions** (`asked.js`, `research_notes/Asked questions by job/`)

- **Now:** in the technical round, set 1 is `dcc-power`, `hire#manager`, `se#manager`, `hire#intro` and `se#p-story`. RAID is at place 34, Linux at 35 and 36, networks at 38 to 40, racks at 41 and server parts at 42 of 220. Only the first 15 are "enough".
- **Why:** the bank has 9 rows for this job, and most of them come from other jobs (three from a facilities job, one from a project manager, two from other Amazon jobs). The reports that `research/35-support-infra-verification-2026-12-23.md` counted were never entered: troubleshooting 8 to 10, Linux 5 to 8, server parts 4 to 5, RAID, DNS and DHCP, and fiber 3 each.
- **Fix:** enter those reports as rows, each with its link and year. Move the rows of the facilities job (CTL-C88, C91, C92) to the new plan of G1. Then run `node tools/build-asked.mjs`.

**R2. Job titles that open nothing, or the wrong plan** (`match` in `paths.js`)

- **Technician:** 7 of 22 titles open nothing: Installation Technician, InfraDelivery Technician, DCO Tech, Service Delivery Technician I and II, Data Center Infrastructure Technician, Data Center Customer Operations Technician.
- **Planning:** Material Planning Manager, Demand Planning Manager, Production Planner, Spares Planner, Instock Manager and Data Center Planning open nothing. "Master Scheduler" opens construction controls. Amazon's "NW Deployment Planner" jobs open software implementation, because their full title has the word Implementation in it.
- **Supply chain:** Supply Chain Risk Manager and Supplier Quality Engineer open nothing. "Site Engineer" opens DevOps.
- **One warning for the technician plan:** at NTT and QTS a "Data Center Technician" looks after power and cooling, not servers. Ask the recruiter which one it is.

**R3. Topics that exist, but not in the plan of the job:** cross-connects, remote hands and returns (RMA) for technicians; risk from the suppliers of your suppliers (`gi-tr-suppliers`) for supply chain. In the purchasing plan the note on that topic speaks only of export rules.

### Useful

| Gap | Area | Evidence | Short, checked explanation |
|---|---|---|---|
| **SOP, MOP, EOP side by side** | `dc`, Safety and procedure | 60 of 77 postings name procedures | SOP: a normal task, always the same way. MOP: one planned job on critical equipment, with a check after each step and a way back. EOP: one kind of emergency. A site should have at least its 10 to 20 most important ones, and practice them ([Facilitiesnet, August 13, 2014](https://facilitiesnet.com/datacenters/article.aspx?id=15190)) |
| **Reading a single-line diagram** | `dc`, Power and cooling | 35 of 77 postings; module 4 of the course | One line stands for all three phases. Read from the utility down to the rack. What feeds this device, what does this breaker feed, and what goes dark if I open it? ([Energy Department handbook 1011, June 1992, volume 4](https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1011-92_VOL4.pdf)) |
| **The cooling is lost** | `dc`, as a task | Trade guides only; today only a wrong answer in quiz `cl-05` | The servers keep making heat, because they run on the UPS. See how far it goes: one unit, one loop or the plant. Tell the lead, follow the EOP, watch the inlet temperatures. Common practice, no source |
| **Delta and wye** | `dc`, Power and cooling | Two undated lists of questions | In a wye the line voltage is 1.73 times the phase voltage (480 and 277, 208 and 120). In a delta they are the same ([Energy Department handbook 1011, June 1992, volume 3](https://www.energy.gov/sites/default/files/2026-04/DOE-HDBK-1011-92_VOL3.pdf)) |
| **Virginia's other new rules for data centers** | `industry`, Data center industry | The 2026 budget | New data centers in the Eastern Virginia groundwater area, and all in areas short of cooling water, must show that they keep water use for cooling low. The state must write noise rules, and collects data on energy, water and generators ([Senate slides, August 19, 2026, page 3](https://sfac.virginia.gov/pdf/Tax%20Policy/2026/08192026_No2_Overview%20Jt.%20Tax%20Sub%20Data%20Center.pdf); the budget items were not opened) |
| **The link light is on, but nothing passes** | `dc`, Server hardware, or networking | [Guide based on candidate reports](https://www.tryexponent.com/blog/data-center-technician-interview-questions) (opened); 6 of 22 technician postings name cable testers | The light proves only the physical link. The usual cause is the wrong VLAN on the port. Then: is the port shut down, do speed and duplex match, is it the right port? ([University of Michigan](https://documentation.its.umich.edu/node/3887), summary) |
| **Installing the operating system over the network** | `dc`, Server hardware | 5 of 22 technician postings, 4 of 8 employers | PXE: the server's firmware asks the network for an address and a small boot program, loads it, and starts the installer. If it fails: boot order, cable, VLAN ([Microsoft](https://learn.microsoft.com/en-us/troubleshoot/mem/configmgr/os-deployment/understand-pxe-boot)) |
| **Deploy and remove a rack, start to finish** | `dc`, as a task | 7 of 22 technician postings, 5 of 8 employers | The parts are there (`dct-rack`, `dct-safe`, `gi-sh-track`). One task that joins them is missing |
| **Buying under a government contract** | `buying`, or `industry` Federal buying | [BAE, 2021](https://www.glassdoor.com.au/Interview/BAE-Systems-USA-Interview-E18934-RVW6284164.htm) and [Lockheed Martin, 2017](https://www.glassdoor.ie/Interview/Lockheed-Martin-Interview-E404-RVW14657061.htm) (summary) | Price analysis looks at the whole price, cost analysis at its parts: labor, material, overhead, profit. Limits: micro-purchase $15,000, simplified acquisition $350,000 ([FAR 2.101](https://www.ecfr.gov/current/title-48/section-2.101), December 22, 2026). Certified cost data: above $10 million for Defense contracts made after June 30, 2026 ([10 U.S.C. 3702](https://www.law.cornell.edu/uscode/text/10/3702)); the printed FAR 15.403-4 still says $2.5 million |
| **Should-cost** | `buying`, Vendors and procurement | 10 of 21 purchasing postings, 2 of 5 employers; one undated list | Build the price from the bottom: material, labor, factory, freight, a fair profit. Use it to ask better questions ([FAR 15.407-4](https://www.ecfr.gov/current/title-48/section-15.407-4)) |
| **A supplier delivers bad parts** | `buying`, Vendors and procurement | The site's own bank (SUP-U55, SUP-U56) | Stop the lot and check what is already installed. Ask for the cause, a fix and proof, with dates. Check the next deliveries more closely. Common practice, no source |
| **Exchange rate risk** | `buying`, Vendors and procurement | The site's own bank (SUP-U4); no posting | You owe 100,000 euros in 90 days. If the euro rises, you pay more dollars. Agree a price in dollars, share the risk in a clause, or fix the rate with a forward contract ([trade.gov](https://www.trade.gov/foreign-exchange-risk), written for exporters) |
| **Late bills for demurrage and detention** | `buying`, Shipping | The site explains the charges, not the rule on bills | A bill that comes more than 30 days after the last charge does not have to be paid. You have at least 30 days to dispute one ([46 CFR 541.7 and 541.8](https://www.ecfr.gov/current/title-46/part-541), December 22, 2026) |
| **The master schedule next to MRP** | `dc`, Supply for data centers | One undated list; 2 of 12 planning postings | The master schedule says what we finish, how many and when. MRP takes it, the parts list and the stock, and works out what to order and when ([Oracle](https://docs.oracle.com/en/applications/jd-edwards/supply-chain-manufacturing/9.2/eoarp/master-production-scheduling-and-material-requirements-planning.html)) |
| **Old stock: sell now or wait** | `dc`, Supply for data centers | The site's own bank (SUP-U5, 2019) | Compare what you get now with what you expect later, less the cost to keep it. What you paid no longer counts. Tell finance: stock is written down when it will sell for less than it cost ([Journal of Accountancy, July 23, 2015](https://www.journalofaccountancy.com/news/2015/jul/fasb-inventory-measurement-guidance-201512693/)) |

### Skip, and why

- **Bullwhip effect, vendor-managed stock, consignment, blanket orders:** no posting and no report. The site has the words.
- **Names of planning software:** almost never named in postings.
- **High voltage switching and refrigerant repair:** work for certified specialists.
- **Water chemistry in depth:** 2 of 13 employers. The sentence in G4 is enough.
- **Controls programming:** a job of its own.
- **Thermal cameras, vibration tests, liquid cooling leaks, permits and confined spaces:** one line each at most.

### Searched for, and already there

- **Technician:** server parts, no power or no start screen, RAID, static, media handling, fiber types and cleaning, several tickets at once, shift handover.
- **Power and cooling:** power path, redundancy, Tiers, refrigeration cycle, containment, liquid cooling.
- **Under another name:** remote hands and cross-connects (`dcc-capacity`), returns (`gi-sh-track`), maintenance systems (`psk-cmms`), BACnet and Modbus (`ginf-dcdata`), "a quotation is not an offer" (`pm-vendors`).
- **Buying and planning:** bids, total cost, negotiation, single and dual source, MRP, safety stock, forecasts, sales and operations planning.

## What was checked

| Part | What was read | Compared with a source | Result |
|---|---|---|---|
| Power, capacity, construction, operating data, GPU, data center industry, Micron | All 12 texts, 79 quiz questions, 91 words, 12 tasks | 263, plus 43 calculations | 12 points to change |
| Buying, supply, tax, construction industry, federal buying, government | 135 quiz questions, all texts for facts | 253, plus about 110 calculations | 16 points to change |
| Server hardware, safety and procedure | All texts and words, about 45 of 75 quiz questions, 17 tasks | 46 | Numbers 3, 4, 12, 16, 17 |
| All drawings of these areas | 24 | Arithmetic and text | 2 wrong (numbers 5 and 16) |
| Industry and employers, dated facts by hand | 58 | 58 | In the list above |
| Industry and employers, random sample | 30 drawn, 28 different | 28 | 24 agree, 0 disagree, 4 without a page that could be read |
| Numbers against the page that the site cites, by script | 499 statements | 398 with a page that loaded, 687 numbers | 596 found word for word. Most others are written another way or stand on pages built by a script |

- **648** is the sum of 263, 253, 46, 58 and 28. A few statements were compared twice. The areas hold about 4,360 sentences with a date, law, price or figure, so most were not checked one by one.
- **Charts:** none of the 192 charts in `charts/` belongs to these areas.
- **Start:** text added or changed after `research/62-answer-review-2026-12-23.md` came first, then facts that change, then samples.
- **Every error was checked a second time at its source** (number 27 only in a search summary). One point fell away in that check, because the site's number was right.
- The work was split among three researchers and one main reviewer.

## What was not checked

- **Buying, supply and industry:** most words there, and about 190 of the 446 quiz questions in the four areas.
- **Employers:** the figures of most of the 22 employers were only tested by script or by sample. 34 links to the SEC's site could not be tested, because it refuses scripts.
- **GPU and tools:** Slurm, Kueue, RoCE and vLLM statements; what the makers say about Maximo, AVEVA, OPC UA, Sunbird, Nlyte and Procore.
- **Paid documents:** the current editions of NFPA 13, 70E, 72, 75 and 110, the electrical code, TIA-942-C, ISO 14644 and AACE 56R-08. Committee papers or secondary texts were used instead.
- **Interview reports:** on Glassdoor and Taro only search summaries were read. No report was found for facilities jobs at Google, STACK, Vantage, Aligned, NTT or Iron Mountain. For alarms (G5) the evidence is postings and Amazon's course, not candidates. For fire systems (G6) one report was found later.
- **Postings:** 16 at GDIT, Booz Allen and Northrop sit behind a bot check and were not counted. Meta, CoreSite, JLL, CBRE, Lockheed, SAIC and others had no readable or fitting posting.
- **Career advice, sample stories and salary ranges** were not judged.

## When you correct the site

- **The same old facts stood in research notes** (what was done with them stands at the top): [`research_notes/Industry knowledge for interviews/cloud-datacenter.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Industry%20knowledge%20for%20interviews/cloud-datacenter.md) and `research_notes/Industry knowledge review/findings.md` (numbers 9, 10, 13, 14); `construction.md` in the first folder and the same `findings.md` (number 6); `public-sector.md` in the first folder and `research/41-industry-knowledge-2026-12-23.md` (number 7); `research_notes/Program and behavioral prep check/supply-family-coverage.md` (number 19).
- **After a change** run `node tools/subject-picks.js`, `node tools/build-asked.mjs`, `node tools/build-search.js`, `node check-data.js` and the tests in `tests/`.

The evidence, with every statement that was compared and every posting that was read, is in `research_notes/Data center and supply check/`.

## The 10 most important fixes

1. **Import duties:** add metals, China and Canada to the table, and give "Which tariffs touch our equipment?" a real answer (number 2).
2. **Virginia's electricity tax on data centers:** add it (number 1).
3. **The tripped breaker:** new answer with the safety rule (number 3).
4. **Data center operations:** make a plan for this job, with its job titles (G1).
5. **Fire systems and alarms:** two new questions. Most operations postings name them, and the site does not explain them (G5, G6).
6. **UPS, generator and chilled water:** say how they work, how they are tested and how they fail (G2, G3, G4).
7. **The technician plan:** enter the reports of `research/35`, so that hardware, RAID, Linux and networks come first (R1).
8. **Purchasing:** add how savings are measured, and category strategy (G8, G9).
9. **Safety and data statements:** shredding, the second person at live work, another person's lock (numbers 4, 11, 12).
10. **Old or impossible numbers:** the stranded capacity drawing, earned value limits, the longest shutdown, the sales tax exemption, the chip duty (numbers 5, 6, 7, 9, 10).

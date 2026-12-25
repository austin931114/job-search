# Data center topics: every statement that was compared

Working notes behind `research/66-check-datacenter-supply.md`, December 24, 2026. Where the two differ, the report counts. Paths start at `site/data/`.

Checked on December 24, 2026. Line numbers were tested against the files at site commit 86fd37a1 (December 24, 2026, 14:55). Paths are under `site/data/`.

Topics: dc-power, dc-capacity, dc-build, dc-data, gpu (area dc), ind-dc (industry), market-micron (market).
Not covered here: hw and hw-safety (see main-checks.md), dc-supply (see buying-trade-government-facts.md).

**Later correction by the main reviewer:** number 10 below (the 2027/2028 auction, 6,623 MW short) is no error. PJM's press release of December 17, 2025 has exactly this number. The report lists it as optional.

Contents: 1 errors, 2 not confirmed, 3 not checked, 4 counts, 5 every fact compared (one per line), 6 pointers for missing topics.

## 1. Errors

Order: most important first. No quiz has a wrong key. One statement is a safety statement (number 2).

### 1. Virginia's data center electricity tax is missing. MEDIUM
- Where: nowhere on the site (searched for the words, the rate and the item number). It belongs in `interview/industry-dc.js`, after line 195 (rules), and in the table of changes, between the rows "April 6, 2026" (line 217) and "October 28 and 29, 2026" (line 218).
- Current text: none.
- Correct text, rule: `"**Virginia's data center electricity tax (More important):** from July 1, 2026 to June 30, 2028, each data center pays $0.011 for every kilowatt-hour it uses. It is a separate line on the utility bill, and the State Corporation Commission collects it. A site that draws 100 MW around the clock pays about $9.6 million a year.",`
- Correct text, table row: `["July 1, 2026", "Virginia's data center electricity tax began: $0.011 per kilowatt-hour, until June 30, 2028", "100 MW around the clock costs about $9.6 million a year"],`
- Details: Item 3-5.24, HB 30, Chapter 1, 2026 Special Session I. First collection September 2026. Up to $600 million a fiscal year goes to the general fund, the rest is refunded pro rata. The person responsible for the utility account pays. My reading, without a source: in colocation that is normally the operator, and passing the tax on depends on the customer contract.
- Arithmetic: 100,000 kW x 8,760 h x $0.011 = $9,636,000.
- Sources: https://budget.lis.virginia.gov/item/2026/2/HB30/Chapter/3/3-5.24/ (law, 2026); https://sfac.virginia.gov/pdf/Tax%20Policy/2026/08192026_No2_Overview%20Jt.%20Tax%20Sub%20Data%20Center.pdf (Senate finance committee slides, August 19, 2026); secondary: https://www.hklaw.com/en/insights/publications/2026/08/virginia-preserves-data-center-tax-incentive (August 20, 2026).
- Why it matters: capacity, billing and operations jobs in Northern Virginia deal with the cost of power, and this is the newest state rule on it.

### 2. Live electrical work: the 2027 NFPA 70E adds a second person. MEDIUM (safety, outdated)
- Where: `guide/pm.js:5003` (dc-build). No other place says it or contradicts it.
- Current text: `**If work truly must be done live**: OSHA requires qualified persons, other safe work practices and suitable protective equipment. The site's energized work procedure, usually built on the NFPA 70E standard, adds a written justification approved by the person with authority and the protective equipment named on the arc flash label.`
- Correct text: keep it and add at the end: `The 2027 edition of NFPA 70E, published in 2026, adds one more rule: when the permit calls for shock or arc flash protective equipment, at least one more person trained in emergency response must be present, outside the limited approach boundary or the arc flash boundary, whichever is greater.`
- Rule: 130.2(A)(2), training under 110.4(C)(1). 70E is a consensus standard and not an OSHA rule, so keep the word "standard".
- Sources: NFPA, Second Revision No. 51, page 80 of https://docinfofiles.nfpa.org/files/AboutTheCodes/70E/70E_A2026_EEW_AAA_SD_SRStatements.pdf (August 26, 2025); NFPA post of June 11, 2026, https://community.nfpa.org/news/11532318 ; secondary, with the section number: https://www.graceport.com/blog/nfpa-70e-2027-what-changed-and-what-it-means-for-your-electrical-safety-program (updated December 22, 2026).
- Limit: I read the committee's text and two articles, not the printed 2027 edition. Secondary sources give April 16, 2026 (issued) and May 6, 2026 (in effect), so the text above names only the year.

### 3. Drawing "The limit that binds first sets the capacity". MEDIUM (wrong numbers; found by the main reviewer, checked by me)
- Where: `diagrams.js:714`, `:722`, caption `:710`.
- Current text, 714: `['Cooling', 0.94, 'red', '940 of 1,000 kW of heat rejection', '!binds first']` beside `['Power', 0.72, 'blue', '720 of 1,000 kW', '']` and `['Space', 0.6, 'green', '120 of 200 cabinet positions', '']`.
- Current text, 722: `'*Stranded here: 280 kW of power and 80 cabinet positions that cannot be used until cooling is added.'`
- Correct text, 714: `['Cooling', 0.94, 'red', '720 of 766 kW of heat rejection', '!binds first']`
- Correct text, 722: `'*Stranded until cooling is added: 234 of the 280 kW and 73 of the 80 positions that are free.'`
- Correct text, caption 710: "so most of the free floor space and most of the free power cannot be used".
- Why: nearly all power becomes heat, as the site says itself, so 720 kW of power cannot make 940 kW of heat. 720 of 766 kW is 94%. The 46 kW of cooling that is left can still carry load: 280 - 46 = 234 kW. At the hall's own 6 kW per cabinet (720 / 120) that is 7 more cabinets, so 73 of the 80 positions are stranded.
- Source: the site's own worked example (62 cabinets, 38 positions and 104 kW stranded, `q/datacenter.js` dc-14) and arithmetic.
- No change needed elsewhere: quiz cp-01 and the guide text (`guide/dc-capacity.js:243`, `:315`) say that free power is "stranded" at 94% cooling load. That is fine as a short form, because with the usual 10% to 20% margin 94% counts as full. Only the drawing gives exact kilowatts.

### 4. Chip tariff: the exemption is much narrower. MEDIUM (imprecise, 2 places)
- Where: `interview/industry-dc.js:215` and `q/industry.js:260` (note to a wrong answer of ind-11). Right elsewhere: `guide/gaps-industries.js:3456`, `t/gaps-industries.js:2528`.
- Current text, 215: `["January 15, 2026", "A 25% tariff on certain advanced chips; chips for US data centers are exempt [[dc_p11002]]", "Check the use before pricing chips"],`
- Correct text, 215: `["January 15, 2026", "A 25% tariff on advanced chips in two narrow performance ranges; chips for US data centers with more than 100 MW of new AI load are exempt [[dc_p11002]]", "Check the chip, the site and the use before pricing"],`
- Current text, 260: `"That tariff, of January 2026, leaves out chips for US data centers.",`
- Correct text, 260: `"That tariff, of January 2026, covers only chips in two narrow performance ranges, and chips for large AI data centers are exempt.",`
- Source: US Customs and Border Protection, CSMS 67400472, January 14, 2026, https://content.govdelivery.com/accounts/USDHSCBP/bulletins/4047318 . The proclamation: https://www.govinfo.gov/content/pkg/FR-2026-01-20/html/2026-01052.htm (January 20, 2026).

### 5. Virginia's sales tax exemption: old value, extension left out. MEDIUM (outdated)
- Where: `interview/industry-dc.js:195`.
- Current text: `"**Virginia's sales tax exemption (Less important):** a qualifying data center pays no state sales tax on computer equipment, chillers and backup generators. The standard test is $150 million of new investment and 50 new jobs, and the exemption runs through June 30, 2035 [[dc_salestax]]. JLARC, the legislature's audit agency, put the tax savings at $928 million in fiscal 2023 [[dc_jlarc]].",`
- Correct text: `"**Virginia's sales tax exemption (Less important):** a qualifying data center pays no state or local sales tax on computer equipment, chillers and backup generators. The standard test is $150 million of new investment and 50 new jobs, and the exemption runs through June 30, 2035. An operator that invests $35 billion and creates 1,000 jobs can keep it to 2040, and one with $100 billion and 2,500 jobs to 2050 [[dc_salestax]]. Virginia Tax put its value at $1.94 billion in fiscal 2025, up from $903.5 million in fiscal 2023.",`
- Figures, state and local tax together, in millions: 673.5 (fiscal 2022), 903.5 (2023), 1,292.5 (2024), 1,941.4 (2025). JLARC's $928 million for fiscal 2023 is a correct quote (December 2024), only no longer the newest.
- Sources: Senate finance committee slides, August 19, 2026 (link in number 1); Code of Virginia 58.1-609.3 (18) and (19), https://law.lis.virginia.gov/vacode/title58.1/chapter6/section58.1-609.3/

### 6. Generators: it is a state law now, tied to the permit date. LOW (imprecise)
- Where: `interview/industry-dc.js:196`.
- Current text: `"**Generator Tiers are not Uptime tiers (Less important):** since July 1, 2026, new or changed generators at Virginia data centers must meet Tier 4 emission levels, an engine standard, per Loudoun's summary of state guidance [[dc_lcair]].",`
- Correct text: `"**Generator Tiers are not Uptime tiers (Less important):** for a data center that applies for an air permit on or after July 1, 2026, Virginia law requires each generator's emission limit to be at or below that of a Tier 4 equivalent engine. Tier 4 is an engine emission standard.",`
- Sources: Code of Virginia 10.1-1322.6 (2026 Acts, chapter 397), https://law.lis.virginia.gov/vacode/title10.1/chapter13/section10.1-1322.6/ ; 9VAC5-50-610 and 9VAC5-50-630 (in effect since November 4, 2026).
- Worth adding for operations jobs: `An emergency generator in Virginia may run 500 hours a year for all purposes, and scheduled tests are not allowed from 7 a.m. to 5 p.m. between May 1 and September 30.` Source: Virginia DEQ slides, August 19, 2026, https://sfac.virginia.gov/pdf/Tax%20Policy/2026/08192026_No4_DEQ_Data%20Center%20Presentation.pdf . Their example of a test plan is 33 hours a year.

### 7. PJM: the four auctions at the cap were base auctions. LOW (imprecise, 6 places)
- Where and correct text (only the word "base" is new, except in the last one):
  - `interview/industry-dc.js:77`: "PJM's capacity auctions cleared at the price cap four times in a row" becomes "PJM's base capacity auctions cleared at the price cap four times in a row".
  - `interview/industry-dc.js:143`: "cleared four capacity auctions in a row at the price cap" becomes "cleared four base capacity auctions in a row at the price cap".
  - `interview/industry-dc.js:145`: "PJM's last four capacity auctions cleared at the price cap" becomes "PJM's last four base capacity auctions cleared at the price cap".
  - `interview/industry-dc.js:161`: "Four auctions in a row cleared at the price cap" becomes "Four base auctions in a row cleared at the price cap".
  - `interview/industry-dc.js:189`: "**The four auctions at the cap:**" becomes "**The four base auctions at the cap:**".
  - `t/industry-dc.js:37` (word capacity-auction): "There is one auction per delivery year, and four were held from July 2025 to December 2026." becomes "There is one base auction per delivery year, and smaller incremental auctions can follow. Four base auctions were held from July 2025 to December 2026."
- Why: the third incremental auction for 2026/2027 cleared at $164.70 per MW-day, half of the base price of $329.17.
- Source: PJM, 2026/2027 Third Incremental Auction Results, March 9, 2026, https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2026-2027/2026-2027-3ia-report.pdf

### 8. Demand flexibility programs: the law does not promise payment. LOW (imprecise)
- Where: `interview/industry-dc.js:193`, second sentence.
- Current text: `Dominion and Appalachian Power must file voluntary programs that pay customers of 25 MW or more to cut their load at peak times by January 15, 2027 [[dc_flex]].`
- Correct text: `By January 15, 2027, Dominion and Appalachian Power must file voluntary programs in which customers of 25 MW or more, with a load factor of 75% or more, cut their load at peak times. Incentives are optional [[dc_flex]].`
- Source: Code of Virginia 56-596.7 (2026), https://law.lis.virginia.gov/vacode/title56/chapter23/section56-596.7/ . The State Corporation Commission has to decide by November 30, 2027.

### 9. Drawing "Four numbers that are all called capacity". LOW (leaves out the margin)
- Where: `diagrams.js:701`.
- Current text: `'*Available to sell: 150 kW'` with `'usable minus contracted'`.
- Correct text, second label: `'usable minus contracted, before any safety margin'`. Leave the numbers: quiz cp-11 uses the same ones and names the margin.
- Why: the site's own rule (`guide/dc-capacity.js:315`) is usable minus safety margin minus contracted. With the site's 15% margin this hall has 1,000 - 150 - 850 = 0 kW to sell.

### 10. The 2027/2028 shortfall. LOW
- Where: `interview/industry-dc.js:189`. Current text: `2027/2028 at $333.44, 6,623 MW short (December 17, 2025)`. Correct text: `2027/2028 at $333.44, about 6,500 MW short (December 17, 2025)`.
- Why: 6,623 stood in PJM's post of that day. PJM's report says 6,516.6 MW after 106.5 MW of price responsive demand, and its release of December 22, 2026 says about 6,500 MW.
- Source: https://www.pjm.com/-/media/DotCom/markets-ops/rpm/rpm-auction-info/2027-2028/2027-2028-bra-report.pdf (December 17, 2025).

### 11. CoreWeave's backlog has a wider definition than the row label. LOW
- Where: `interview/industry-dc.js:101`, row "Backlog (remaining performance obligations)". Current text: `CoreWeave about $132.5 billion, same date [[dc_crwv]]`. Correct text: `CoreWeave about $132.5 billion, same date, which also counts other committed amounts [[dc_crwv]]`. Line 79 says only "backlog" and is right.
- Source: CoreWeave release, November 10, 2026, https://investors.coreweave.com/news/news-details/2026/CoreWeave-Reports-Strong-Third-Quarter-2026-Results/default.aspx

### 12. Equinix interconnection share: a newer year exists. LOW (outdated, 4 places)
- Where: `guide/dc-capacity.js:315` (twice: "19% of recurring revenue in 2024", "19 percent of recurring revenue in 2024"), `q/capacity.js:231`, `t/capacity.js:569`. Correct text: change 2024 to 2025; the share stays 19%.
- Figures: 2025: 1,655 of 8,739 = 18.9%. 2024: 1,519 of 8,184 = 18.6%.
- Source: Equinix release, February 11, 2026, https://investor.equinix.com/sec-filings/all-sec-filings/content/0001101239-26-000030/february112026pressrelease-.htm

### 13. A leap day in the price per MW-year. LOW (trivial, 2 places)
- Where: `t/industry-dc.js:40` and `interview/industry-dc.js:268`: "$333.44 x 365 = about $121,700". The delivery year June 2027 to May 2028 has 366 days, so about $122,000.

### Passed on (not in my topics)
- **Lead times, LOW, a second and newer source.** `q/supply.js:17` to `27`, `guide/dc-capacity.js:478`, `t/supply.js:15` give one primer (transformers 70 to 100 weeks, switchgear 52 to 70, generators 40 to 52) that gives no source for these numbers. Cushman & Wakefield's 2026 cost guide, as CRE Daily reports it (August 27, 2026, trade press, https://www.credaily.com/briefs/data-center-construction-costs-jump-21-since-2024/ ), has pad-mounted transformers at 68 to 113 weeks, generators at 60 to 100 and medium-voltage switchgear at 38 to 63. There, generators take longer than switchgear, so the order asked for in the quiz depends on the source.
- **"Steel racks", LOW.** `interview/industry-dc.js:240` says it "could not be checked" whether they mean server racks. The main reviewer has the answer: the list means storage racks (9403.20), and customs rulings put empty server cabinets in 9403.10.0040, which is not listed. I did not check this myself.

### Not errors, optional (all LOW)
- `guide/pm.js` leaves out OSHA's exception for parts under 50 volts to ground (29 CFR 1910.333(a)(1)).
- NEC feeder sections 215.2 and 215.3 fit the 2020 edition (Virginia) and the 2023 edition. NFPA's committee papers for 2026 cite 215.4 and 215.5.
- Loudoun's rule of March 18, 2025 spares applications accepted before February 12, 2025.
- Since March 31, 2024 Equinix sells only single-mode fiber cross connects (not on the site).

## 2. Not confirmed

Statements on the site:
1. `guide/pm.js:5001`: "OSHA has written that a shutdown that would only interrupt production does not make deenergizing infeasible" (letter of December 19, 2006). osha.gov refuses scripts. Search summaries confirm only that OSHA said the panel in question was not part of a continuous industrial process. The rule itself (1910.333) supports the statement in spirit.
2. `interview/industry-dc.js:99`: American Tower's "53% operating margin" for its data centers. The filing did not open. The revenue ($313 million, up 17.4%) is confirmed by a search summary only.

Limits of my corrections:
- NFPA 70E 2027 and the 2026 NEC: read in NFPA's committee papers, not in the printed books.
- Cushman & Wakefield's guide opens only as pictures, so its lead times come from the trade press.

Open events (the site is right as written, but watch them):
- The Digital Gateway case: a data center company asked the Supreme Court of Virginia to hear it. No result found.
- The tax subcommittee of December 16, 2026: a press report of December 18 says it passed a summary of policy options 11 to 0. No change of law found, and the committee's page shows no document.
- An addendum on AI to TIA-942-C: a project exists, no publication found.
- Permanent daylight time passed the House on July 14, 2026. No Senate vote found, so the clock changes on the site stand (search summary).

## 3. Not checked

- Slurm commands, Kueue, RoCE and priority flow control, Kubernetes extended resources and time-slicing, the `nvidia-smi` options, H100 MIG profile names, vLLM, and that DCGM diagnostics need the GPU to themselves. No page on these was opened.
- Vendor statements on AVEVA PI, BACnet, OPC UA, Maximo, eMaint, Sunbird, Nlyte, Procore, and Ignition apart from its tag history. Also Green Button, LG&E and KU, AIA, TechTarget, Penn State and NASA pages, and ISO/IEC 22237.
- Statements about job postings and interview reports, and the site's own counts, such as "10 of the 15".
- General project management text in dc-build (BIM clashes, owner-furnished equipment, change orders).
- The tariffs on metals and the emergency powers ruling in ind-dc: the buying notes and the main reviewer have them.
- The drawings, except the two above: the main reviewer read them.
- hw, hw-safety, dc-supply.
- No gap search. My topics say nothing on emergency power off, coolant leaks, battery hazards, fire suppression or refrigerant rules (searched by word). See section 6.

## 4. Counts

| Topic | Right, source page read | Right, search summary only | Calculations, right | Faulty | Not confirmed | Total |
|---|---|---|---|---|---|---|
| Power and cooling | 48 | 4 | 22 | 0 | 0 | 74 |
| Capacity | 18 | 1 | 16 | 3 | 0 | 38 |
| Construction and commissioning | 18 | 0 | 0 | 1 | 1 | 20 |
| Operating data | 9 | 0 | 3 | 0 | 0 | 12 |
| GPU clusters | 34 | 0 | 0 | 0 | 0 | 34 |
| Data center industry | 78 | 5 | 1 | 9 | 1 | 94 |
| Micron | 33 | 2 | 1 | 0 | 0 | 36 |
| **All** | **238** | **12** | **43** | **13** | **2** | **308** |

So 293 of 308 are right, 13 are faulty, 2 are not confirmed. The 13 faulty points stand in 22 places. None is HIGH, 5 are MEDIUM (numbers 1 to 5), 8 are LOW (6 to 13). One is a missing rule, 3 are outdated (2, 5, 12), one is a drawing with wrong numbers (3), 8 are imprecise. No quiz key is wrong. (My progress notes said "about 355". That was an estimate that counted some statements twice. 308 is the count of the list in section 5.) Web searches used: 40.

How counted: one line in section 5 is one statement of the site, compared once, however often the site repeats it. Every topic was read in full (12 guide texts, 79 quiz questions, 91 words, 12 tasks). Every quiz key and every calculation was worked again. On December 24, 2026 the numbers were tested a second time by script against the saved pages.

## 5. Every statement compared

Codes: R right, source page read. S right, search summary only. C calculation or quiz arithmetic, worked again, right. E faulty (number of the error). N not confirmed.

### Power and cooling (dc-power)
R | No downtime or availability figures in the Tier Standard since 2009 | Uptime Institute article, April 2021
R | No fractional Tiers; the standard calls them misleading | Tier Standard: Topology
R | Tier I basic, II redundant components, III concurrently maintainable, IV fault tolerant | Tier Standard
R | A site's Tier is that of its lowest subsystem | Tier Standard
R | Tier III has one active and one alternate path, Tier IV two active ones | Tier Standard
R | Tier IV needs compartmentalization | Tier Standard
R | Tier IV needs continuous cooling | Tier Standard
R | Every Tier needs on-site power with 12 hours of fuel | Tier Standard
S | TIA-942-C, May 2024, Rated-1 to Rated-4 | TIA
R | Continuous load of 3 hours or more, breaker at 125% (210.20(A)), exception for assemblies listed for 100% | NFPA panel 2, Second Revision 7674
S | Conductors 210.19(A), feeders 215.2 and 215.3 | NFPA panel 2 papers
R | 2026 NEC: no 125% in load calculations, 120.5(E) | EC&M, July 7, 2026 (trade press)
R | 2026 NEC: breaker sizing keeps the 125% | NFPA Second Revision 7674
R | 2N: each side at half load or less | Schneider white paper 75
R | Distributed redundant: three or more modules | Schneider white paper 75
R | A static transfer switch moves the load in about 4 to 8 ms | Schneider white paper 75
R | Closed transition overlaps two live sources for under 100 ms | Siemens, Russelectric RTS-03
R | Generators, switchgear, transformers, panelboards last 20 years or more | ASHRAE TC 9.9 power paper, June 2016
R | Large central UPS 15 to 20 years | same
R | Room PDUs and RPPs 8 to 20 years | same
R | Rack PDUs 8 to 12 years | same
R | Servers 3 to 8 years | same
R | Recommended inlet air 18 to 27 °C for A1 to A4 | ASHRAE reference card, 5th edition, 2021
R | A1 allowable 15 to 32 °C | same
R | A2 allowable 10 to 35 °C | same
R | A3 allowable 5 to 40 °C | same
R | A4 allowable 5 to 45 °C | same
R | H1 recommended 18 to 22 °C | same
R | H1 allowable 15 to 25 °C | same
R | W17 to W+ name the facility water temperature | same
R | W32 and W40 mostly run without chillers, W17 and W27 usually with | same
R | A3 and A4 were created to support economization | ASHRAE power paper, 2016
R | Many places can economize up to half the hours of a year | ASHRAE power paper, 2016
R | Water-side economizer: wet-bulb below 55 °F for 3,000 hours or more | US DOE guide, July 2024
R | Hybrid liquid cooling: the liquid takes most of the heat, air the rest | US DOE guide
R | CRAC is direct expansion, CRAH uses chilled water | US DOE guide
R | Hot and cold aisles and containment stop hot and cool air from mixing | US DOE guide
R | PUE over a full year, or at least a month of typical load | The Green Grid, white paper 49
R | DCiE is the inverse of PUE | The Green Grid, white paper 49
S | ISO/IEC 30134-2, second edition, January 2026 | ISO and IEC catalogs
R | Average PUE 1.52 in 2026 | Uptime Institute survey, July 2026
R | 1.54 in 2025 | same
R | Nearly flat for seven years | same
R | New builds often reach 1.3 or better | same
R | Dominion GS-4: highest 30-minute average | Dominion tariff, 2026
R | GS-4 distribution demand: highest of the current and previous 11 months | same
R | GS-4 distribution demand: at least 500 kW | same
R | GS-4 version in force from January 1, 2026 | same
R | PG&E B-19: 15-minute averages | PG&E tariff
R | DGX B200 draws up to 14.3 kW | NVIDIA DGX B200 user guide
R | DGX B200 airflow 1,550 CFM | same
S | Clocks change on the second Sunday of March and the first Sunday of November | 15 U.S.C. 260a
C | 2N hall with 2,000 kW installed: 1,000 kW usable
C | 30 A breaker: 24 A; 208 V three-phase: 8.6 kVA, 8.2 kW at 0.95 (pw-03)
C | 100 kVA at 0.8: 80 kW (dc-02); 500 kVA at 0.9: 450 kW
C | 6 kW for 30 days: 4,320 kWh (dc-03)
C | 8 kW for a year: 70,080 kWh
C | N+1 with four 500 kW modules for 1,500 kW (pw-05)
C | Three N+1 modules: 67%, 100% after a failure, 75% with four smaller ones (pw-07)
C | Distributed redundant with three blocks: 67%, 667 kW each
C | 2(N+1) with N = 3: 3 of 8 modules
C | PUE 13,140 / 8,760 = 1.5; DCiE 67%
C | PUE 8,760 / 6,000 = 1.46; DCiE 68.5% (dc-09)
C | Three DGX B200: 42.9 kW against 30 kW (ginf-gpu-05)
C | 885 kWh in 30 minutes: 1,770 kW; 455 kWh in 15 minutes: 1,820 kW (ginf-dcdata-02)
C | Three-phase factor left out: 42% too low
C | 8.6 kVA at 0.9: about 7.8 kW
C | WUE: 30 million liters / 20 million kWh = 1.5
C | Task dcc-c01: 10 servers per circuit
C | Task dcc-c02: 130 kW
C | Task dcc-c04: 12,264,000 kWh, $981,120, $280,320, $70,080 per 0.1 of PUE
C | Task pm-m05: key
C | Task ginf-dcdata-s1: 453,900 kWh, 39.4% of a month
C | Task ginf-dcdata-s2: 721 hours, one hour is 0.14%

### Capacity (dc-capacity)
R | Average of the most common rack density above 11 kW | Uptime Institute survey, July 2026
R | 9 kW in 2025 | same
R | 7.8 kW without a few dense sites | same
R | 4 to 5 kW is still the most common band | same
R | 24% of operators have racks of 30 kW or more, 19% in 2025 | same
R | Some sites have racks above 100 kW | same
R | Safety margin of 10% to 20% is typical | Schneider white paper 150
R | 30% or more where change control is weak | same
R | Four forms of excess capacity: spare, idle, safety margin, stranded | same
R | Capacity is measured and budgeted at the rack | same
R | A typical site could hold up to 30% more IT equipment | same
R | Wholesale: 5 to 40 MW, 5 to 10 years, $150 to $250 per kW a month | CREFC primer, 2026
R | Retail: 1 to 10 MW, 1 to 3 years, $200 to $400 | same
R | Hyperscale: 40 to 100+ MW | same
R | Vacancy in Northern Virginia 0.24%, first half of 2026 | CBRE
R | Capacity delivering in 2026 already committed, preleasing into 2027 and later | CBRE
R | Power delivery timelines hold back supply | CBRE
R | Colocation is priced as space, power, connectivity and services | CoreSite
S | An extended cross connect needs a letter of authorization | Equinix documentation
E | Equinix interconnection share, year 2024 | error 12
E | Drawing capacity-limits | error 3
E | Drawing capacity-stack | error 9
C | 2,000 kW in 2N, 15% margin, 700 kW contracted: 150 kW sellable
C | 240 kW at 30, 20 and 40 kW a month: 8, 12 and 6 months; decide by month 2
C | 100 positions, 600 kW, 500 kW of cooling at 8 kW: 62 cabinets, 38 positions and 104 kW stranded (dc-14)
C | 8 kW cabinet, 0.65 kW servers: 12 by power (dc-05)
C | Break-even 3 kW; at 4 kW 300 cabinets and 100 stranded; at 2.5 kW 200 kW stranded
C | 600 kW and 200 cabinets at 10 a month: 15 and 20 months
C | 2 MW at $150: $300,000 a month (cp-08)
C | Flat rate: 50 kW billed in both months (cp-06)
C | 2N, 850 kW contracted: 150 kW (cp-11)
C | 2,000 kW, 500 cabinets at 5 kW: 400 cabinets, 100 stranded (cp-14)
C | 450 kW and 120 cabinets: 15 and 20 months (cp-15)
C | Task dcc-c03: 240 kW, 8 months
C | Task pm-m03: 25 racks, limited by power
C | Task dcc-m03: hall 2 first, then hall 3, then hall 1
C | Task dcc-w02: full in 7 months, fix takes 9
C | Utilization 85%; service credit 30% of $20,000 = $6,000

### Construction and commissioning (dc-build)
R | Approval of shop drawings does not relieve the contractor of errors or omissions | FAR 52.236-21
R | The contractor keeps an inspection system and records | FAR 52.246-12
R | Government inspections do not take that duty away | FAR 52.246-12
R | Rejected work is corrected at the contractor's cost | FAR 52.246-12
R | Live parts must be deenergized, with two exceptions | 29 CFR 1910.333(a)(1), eCFR December 22, 2026
R | OSHA's examples of added hazards | same
R | OSHA's examples of infeasibility | same
N | OSHA's letter of December 19, 2006 on interrupted production | osha.gov refuses scripts
R | Construction: deenergize and ground the circuit, or guard it | 29 CFR 1926.416(a)(1), eCFR December 22, 2026
R | Live work only by qualified persons | 29 CFR 1910.333(c)(2)
R | Energized work permit: justification and protective equipment | NFPA 70E 130.3(B), Second Revision 52
E | Second person during live work | error 2
R | Level 1 factory tests to Level 5 integrated systems test | JLL, IFMA
R | Seven stages, 0 to 6 | JLL, IFMA
R | GSA reviews the design at concept, about 50 and about 95 percent | GSA Commissioning Guide, September 2020
R | Functional testing takes over where the construction checklists end | same
R | The specification says who pays for retests | same
R | Training of the operations staff belongs to commissioning | same
R | Warranty review at month 10 of 12 | same
R | Chiller restart 10 to 15 minutes, 4 to 5 with quick start | Schneider white paper 179

### Operating data (dc-data)
R | NIST SP 800-82 Rev. 3, September 2023 | NIST
R | It refers to ISA/IEC 62443 | NIST
R | Definition of a data historian | NIST
R | Ignition stores a value on change, with a deadband | Ignition 8.3 manual
R | Modbus: four data tables, 16-bit registers, big-endian | Modbus specification, April 26, 2012
R | GSA submittals: three concept stages, design development 100, construction documents 65, 95 and final | GSA P100 matrix, 2024
R | The matrix lists a cost estimate | same
R | Vantage: PUE of 1.36 for 2025 | Vantage
R | Equinix's power report marks the readings used for billing | Equinix documentation
C | 2,884 intervals in November 2026, 2,972 in March 2026
C | 92 intervals on March 8, 100 on November 1 (ginf-dcdata-01)
C | Query result: 2,881 rows with three missing intervals

### GPU clusters (gpu)
R | Xid 79, fallen off the bus: CONTACT_SUPPORT | NVIDIA Xid catalog, December 22, 2026
R | Xid 13 and 94: RESTART_APP | same
R | Xid 43: IGNORE, or REPORT_ISSUE when investigated | same
R | Xid 48 with 63 or 64: drain and reset, or return to the provider | same
R | Xid 63: RESET_GPU_DEFERRED | same
R | Xid 64: RESET_GPU, or RETURN_TO_PROVIDER after Xid 48 | same
R | Xid 74 on A100 and H100, Xid 144 to 150 on newer GPUs | same
R | Xid 92: IGNORE, or CONTACT_SUPPORT when investigated | same
R | Xid 95: RESET_GPU | same
R | Xid 154: follow the action it names | same
R | Xid 79: drain, then report | NVIDIA node triage, November 11, 2026
R | The field diagnostic is usually required before an RMA | same
R | Send the bug report, Fabric Manager and DCGM logs | same
R | A row remap needs a GPU reset and then persists | NVIDIA memory error page
R | What sets the remapping failure flag, with the limit of 512 | same
R | RMA criterion: the failure flag, confirmed by the field diagnostic | same
R | DCGM level 3 adds stress, power, NVBandwidth and NCCL tests | NVIDIA DCGM diagnostics
R | NVLink 1.8 TB/s per Blackwell GPU | NVIDIA NVLink page
R | 3 TB/s per Rubin GPU, preliminary | NVIDIA NVLink page
R | NVL72 joins 72 GPUs | NVIDIA NVLink page
R | Eight 400 Gb/s compute links per DGX B200 | NVIDIA DGX B200 user guide
R | Rail-aligned: one hop within a rail, the spine between rails | NVIDIA SuperPOD B200 design
R | 32 servers per unit; the one-unit build has 31 servers, 248 GPUs, 8 leaf and 4 spine switches | same
R | 252 compute and UFM cables, 256 spine-leaf cables | same
R | Storage fabric near 4:3 | same
R | Storage per unit: 40 and 20 GBps, up to 125 and 62 | same, storage page
R | Plan writes at half the read speed or more | same, storage page
R | Checkpoints stop the training while they are written | same, storage page
R | 4 GBps per GPU for vision data sets above 30 TB | same, storage page
R | GPU Operator v26.7 | NVIDIA release notes
R | Its parts: toolkit, device plugin, DCGM, feature discovery, MIG manager | NVIDIA release notes
R | MIG: up to seven instances with separate memory paths | NVIDIA MIG guide
R | TGI is in maintenance mode and names vLLM, SGLang, llama.cpp and MLX | Hugging Face
R | Dynamic resource allocation is stable since Kubernetes 1.34 | Kubernetes blog, September 1, 2025

### Data center industry (ind-dc)
R | 80.4% of capacity under construction in the main markets committed | CBRE, first half of 2026
R | North America vacancy 1%, midyear 2026 | JLL
S | American Tower data centers: $313 million | third quarter of 2026
S | up 17.4% | third quarter of 2026
N | at a 53% operating margin | filing did not open
R | Nebius list price: H100 $4.50 an hour | Nebius price page
R | Nebius list price: B200 $8.50 an hour | Nebius price page
S | Amazon backlog about $578 billion | call of October 29, 2026
E | CoreWeave backlog $132.5 billion under the label "remaining performance obligations" | error 11
R | Micron: $172 billion and 29 take-or-pay agreements | Micron remarks, December 17, 2026
R | Amazon: about $220 billion of cash capital spending in 2026 | Amazon release, October 29, 2026
R | Microsoft: about $170 billion for calendar 2026 | Microsoft call, October 28, 2026
R | lowered, because leased capacity was late (about $175 billion in July) | Microsoft calls, July and October 2026
R | Azure grew 48% | Microsoft call, October 28, 2026
R | Meta: $135 billion to $145 billion | Meta release
R | DRAM 73% of Micron's quarter, $46.5 billion | Micron remarks
R | NAND 26%, $16.6 billion | Micron remarks
R | CoreSite: 11 US markets | CoreSite
R | AWS 400G Direct Connect in Chicago | CoreSite
R | Vantage: campuses of 64 MW to over 1 GW | Vantage
S | Nebius and Microsoft: $17.4 billion through 2031, up to $19.4 billion, Vineland | press on the filing, September 2025
R | OVHcloud: public cloud up 18.9% in fiscal 2026 | OVHcloud release, October 20, 2026
R | OVHcloud: prices adjusted for memory costs | same
R | OVHcloud: parts secured for fiscal 2027 | same
R | Lumen: over $13.5 billion of fiber deals | Lumen release, November 4, 2026
R | Lumen sold its consumer fiber for $5.75 billion on February 2, 2026 | Lumen release
R | Backblaze: $6.95 per TB a month | Backblaze price page
R | Free downloads up to three times the data stored | Backblaze price page
R | B2 revenue up 47% in the third quarter | Backblaze release
R | Price raised from May 1, 2026 | Backblaze release
R | Legrand: data center sales up close to 40%, organic | Legrand release, nine months of 2026
R | Legrand bought Girtz, maker of power pods and generator systems, June 10, 2026 | Legrand release
R | AWS sales $46.0 billion, up 39% | Amazon release, October 29, 2026
R | AWS operating income $17.8 billion, from $11.4 billion | same
R | Loudoun's data centers draw at least 3 GW | Loudoun County
R | Since March 18, 2025 a new data center needs a board vote | Loudoun County
R | Votes paused on November 17, 2026 for up to 12 months | Loudoun County
R | until new standards pass, expected in summer 2027 | Loudoun County
R | retroactive to September 15, 2026 | Loudoun County
R | 33 active applications | Loudoun County
R | $1.2 billion of property tax and 39% of the budget, fiscal 2026 | Loudoun County dashboard
R | PJM 2026/2027 base price $329.17, posted July 22, 2025 | PJM
R | 2027/2028 at $333.44, December 17, 2025 | PJM
E | 2027/2028: 6,623 MW short | error 10
R | 2028/2029 at $325, 6,831 MW short, July 14, 2026 | PJM
R | 2029/2030 at $337.83, December 22, 2026 | PJM
R | 16,313 MW short | PJM
R | reserve margin 7.1% against 20.4% | PJM
E | four auctions in a row, one auction a year | error 7
E | $333.44 x 365 | error 13
R | PJM serves 13 states | PJM
R | Backstop purchase of about 6,800 MW, up to 15 years, results due May 10, 2027 | PJM
R | It needs FERC's approval for a March start | PJM
R | Board plan of January 16, 2026 for large loads | PJM
R | Rules filed November 16, 2026: loads of 50 MW or more ride through, from January 16, 2027 | PJM
R | 3.9 GW of data centers switched to generators on July 22 | PJM
R | 10 GW of large computing load today, up to 30 GW more by 2030 | PJM
R | GS-5: 25 MW or more, load factor 75% or more | SCC, court opinion
R | GS-5: 85% for transmission and distribution, 60% for generation | SCC release, November 25, 2025
R | GS-5 starts January 1, 2027 | SCC
R | It covers existing customers, except service from before 2016 | SCC fact sheet, February 24, 2026
R | 14-year contracts for new customers only | SCC fact sheet
R | The Supreme Court of Virginia upheld it on December 23, 2026 | court opinion, Record No. 260277
R | A witness used 80%, the order says 85% | court opinion
R | Over 40 GW requested by July 2025, more than twice the system's need | court opinion
R | About $40 billion of infrastructure in five years | court opinion
R | Customers above 5 MW may buy from another supplier | court opinion
R | Site assessment from 100 MW, with sound at homes and schools within 500 feet | Code of Virginia 15.2-2209.5
E | Programs that "pay" customers | error 8
R | 25 MW and January 15, 2027 for these programs | Code of Virginia 56-596.7
R | Executive Order 22, September 18, 2026: no new secrecy agreements that hide material facts | executive order
R | No site-readiness or fast-permit help from 25 MW | executive order
R | Other parts are studies and rules due in 2027 | executive order
R | Sales tax test: $150 million and 50 jobs | Code of Virginia 58.1-609.3
E | Exemption: extension left out, value of fiscal 2023 | error 5
E | Generator Tier 4 rule | error 6
E | Electricity tax missing | error 1
R | Court of Appeals, March 31, 2026: rezonings for up to 37 data centers void from the start, because of the notice | court opinion
R | Order of July 29, 2026: the old zoning is back | Prince William County
S | 2020 NEC through the 2021 building code since January 18, 2024 | Virginia DHCD
E | Chip tariff exemption | error 4
R | SOC 2: draft 2027 criteria, November 16, 2026 | AICPA
R | NextEra and Dominion: final order due January 11 | SCC page, December 8, 2026
R | Micron: $63.61 billion, up 366% | Micron, December 17, 2026
R | HBM sold out for 2027 | Micron remarks
R | HBM takes about three times the wafers, nearing four | Micron remarks
R | Manassas: more than $2 billion, 1-alpha DRAM started, May 22, 2026 | Micron release
R | Apple: about $8.5 billion for LPDDR5X from Manassas from 2028 | Micron remarks
R | Nebius: $980.8 million in the quarter, up 571% | Nebius release, November 12, 2026
R | Nebius: $15.43 billion of capital spending in nine months | same
R | CoreWeave: revenue of $3.66 billion | CoreWeave release, November 10, 2026
R | CoreWeave: 1.7 GW active, 4.6 GW contracted | same
R | CoreWeave: $37 billion to $39 billion of capital spending in 2026 | same
C | 100 MW contracted, 50 MW drawn: billed on 85 MW and 60 MW (ind-09)

### Micron (market-micron)
R | Revenue of $133.2 billion in fiscal 2026, $37.4 billion in 2025 | Micron 10-K for fiscal 2026
R | DRAM and NAND: about $1 trillion in 2026, over half of chip sales | Micron remarks, December 17, 2026
R | DRAM $100.7 billion, NAND $31.8 billion | 10-K
R | DRAM shares 37.8, 28.7, 20.6 | TrendForce, December 1, 2026
R | NAND shares 27.9, 15, 14.5, 11.0 | TrendForce, December 2, 2026
R | DRAM market up 24.5%, NAND up 25.2% in the quarter | TrendForce
R | HBM shipments 46, 31, 22 | Counterpoint, December 21, 2026
S | Fiscal 2023: $15.54 billion, loss of $5.83 billion | Micron release, September 27, 2023
R | Prices up about 180% (DRAM) and 200% (NAND) | 10-K
R | Bit shipments up in the mid-20s percent | 10-K
R | Sales up 252% and 274% | 10-K
R | Prices ranged from about +200% to about -50% a year over five years | 10-K
R | About half of revenue from the ten largest customers | 10-K
R | Contract prices are fixed or negotiated, take-or-pay deals have price bands | 10-K
R | Competitors | 10-K
R | Up to $6.4 billion of CHIPS grants | 10-K
R | Cloud Memory $43.1 billion | 10-K
R | Core Data Center $37.6 billion | 10-K
R | Mobile and Client $36.6 billion | 10-K
R | Automotive and Embedded $15.9 billion | 10-K
R | Business units by customer since 2025 | Micron, April 17, 2025
R | Crucial consumer business: exit announced December 3, 2025, shipments to February 2026, warranty continues | Micron
R | Guidance of $68 billion, plus or minus $1.5 billion | Micron remarks
R | HBM market near $200 billion in 2027 | Micron remarks
R | HBM4 passes HBM3E in early 2027 | Micron remarks
R | Supply stays tight through 2028 | Micron remarks
R | Idaho wafers from mid-2027, New York from 2030 | Micron remarks
R | $25 billion for packaging in Marcy, from about 2031 | Micron remarks
R | AI spending paid back over 10 times | Micron remarks
R | NAND prices up in the low-20s percent in the quarter | Micron remarks
R | G9 NAND has 276 layers | Micron remarks
R | Over $250 billion in the US through 2035 | Micron, July 9, 2026
R | NAND contract prices fall from early 2027 | TrendForce, November 19, 2026
R | DRAM contract prices at risk from early 2028 | TrendForce, November 27, 2026
S | Gap of more than 20% between NAND spot and contract prices, November 18, 2026 | press on the TrendForce report
C | 3.6 times the revenue of the year before; 76% and 24% (mkt-micron-1)

## 6. Pointers for missing topics

From pages I had open, for the gap search:
- **Virginia's other 2026 budget rules for data centers. Nothing on the site (searched).** The same budget as the electricity tax has three more. Water: new data centers in the Eastern Virginia Groundwater Management Area, and all data centers in areas short of cooling water, must show the state environmental agency (DEQ) that they use as little water for cooling as possible, and may use direct evaporative cooling only together with a technology that DEQ has approved. Noise: DEQ must write noise standards for data centers. Reporting: the State Corporation Commission collects data on each data center's energy, water and generator use. Useful for operations and facilities jobs, next to error 1. Source: Senate finance committee slides, August 19, 2026, page 3 (link in error 1). I read the slides, not the budget items themselves.
- UPS batteries: flooded lead acid 15 to 20 years and hydrogen gas, sealed lead acid 3 to 10 years, lithium-ion 6 to 20 (ASHRAE power paper, 2016).
- Virginia's limits on running and testing generators (error 6).
- Outages, Uptime Institute survey, July 2026: power caused 56% of the worst outages (45% in 2025). Of the power causes, UPS 39%, transfer switch 34%, generator 28%. 71% cost at least $100,000. 47% of operators had an outage in three years. 89% call the last one avoidable. 44% use 2N and 40% N+1.
- 800 V DC distribution, fire suppression, refrigerant rules, coolant leaks and emergency power off: not in my topics.

# dcdata: Data center facility data and design stages (notes for the lead)

Draft: `drafts/dcdata.json`. Validator: `OK: 5 questions, 8 terms, 2 exercises, quick review 557 words, deep dive 1998 words.` No em dashes, en dashes or curly quotes. Minutes: 14.

## Changes after the site merge

The site gained this draft as it stood at 18:25 on 2026-12-23 (subject `dc-data`, questions, terms, exercise s1). After that I changed the draft, so please merge it again:

- `subject.fit` is now `dc-data`, because the validator now reports "subject id dc-data exists". Nothing else in the subject changed.
- New exercise `gi-dcdata-s2` (mc): the utility meters read 28 percent more than the customer meters; the gap is the facility's own load, and the ratio is the month's PUE. Source: The Green Grid White Paper 49.
- `gi-dcdata-03`: the option "DCIM" is now "The utility's 15-minute interval data". The site's own `dcim` term says DCIM collects readings from meters and sensors, so the old reason ("not electrical event capture") was too strong.
- `gi-dcdata-02` and the term `billing-demand`: `imp` for dc-capacity is now `less`, not `more`. No open dc-capacity posting names demand charges.
- Worked example: added query 4, which lists the duplicates in the raw table, and its output. The text already said the queries found the duplicate.
- Wording: the tiers for data-ai and dc-tech; one sentence in `deep.why` (the card reports a technical interview with a case study, likely on the job's own data); the colocation part (Equinix "Used for Billing": a circuit covered by a billing meter shows No); the GSA submittal names; "US Eastern time" instead of "a site in New York"; the `bms` term's `vs` line on DCIM; short trims to keep the deep dive under 2,000 words.
- `cloudcost.json`: only `subject.fit`, now `cloud-cost`, for the same reason. Its content did not change.

## Sources opened (all read 2026-12-23)

Listed in `sources` (12):
- NIST SP 800-82 Rev. 3, Guide to Operational Technology (OT) Security, September 2023 (PDF). Backs: building automation system functions, SCADA control center parts, data historian definition, the reference to ISA/IEC 62443. Also opened the NIST glossary pages for SCADA and data historian.
- OPC 30030 (OPC UA for BACnet) v2.00.1, sections 7.4, 7.21, 7.22. Backs: Present_Value in engineering units, Status_Flags, COV_Increment, Trend Log (one property, timestamp, buffer; periodic, triggered or change of value).
- MODBUS Application Protocol Specification V1.1b3 (April 26, 2012). Backs: the four tables and big-endian order.
- Ignition 8.3 docs, Configuring Tag History. Backs: On Change, Periodic and Tag Group sample modes; Auto, Analog and Discrete deadband styles; Max Time Between Samples; interpolation across gaps. Also opened the 8.1 page on how the historian stores data in partitioned tables.
- AVEVA World 2023 presentation, "Exception, Compression, and their Impacts on AVEVA PI System Performance" (PDF), and the AVEVA PI System product page. Backs: the exception deadband at the interface, swinging door compression. The docs.aveva.com pages need JavaScript and showed nothing.
- US DOE Green Button page (updated May 14, 2026); also the Green Button Alliance page. Backs: 15-minute to monthly intervals, XML, ESPI from NAESB, Download My Data and Connect My Data.
- Dominion Energy Virginia Schedule GS-4 (filed 12-09-25, for usage on and after 01-01-26). Backs: 30-minute demand, the 11-month look-back, the 500 kW floor. The www2 address blocks scripts; the www.dominionenergy.com large-business address in `sources` works.
- PG&E Electric Schedule B-19. Backs: the highest 15-minute average in the month for customers above 499 kW.
- LG&E and KU, Meter Multiplier. Backs: usage = (current reading - previous reading) x multiplier. Also the source of exercise s1.
- Equinix docs, Power Consumption Report column definitions (no date; copyright 2026). Backs: Used for Billing, Metered At, Pri / Red, daily kWh per circuit, a cage's Total kWh summed across primary and redundant circuits and meters.
- AIA Best Practice, Defining the architect's basic services (November 30, 2023). Backs the design phase table; I opened it again today to confirm "program", "spatial relationships, scale, and form", "Costs are estimated based on overall project volume" and "specifications for construction details and materials".
- GSA 2024 P100 Submittal Matrix, Version 2.0 (PDF). Backs: Preliminary Concept, Concept Development, Final Concept, DD 100 percent, CD 65 percent, 95 percent and final.

Opened and used, but not in `sources` (the brief allows 12). If you allow more, add Siemens and PostgreSQL first:
- Siemens, BMS and EPMS integration for data centers. Backs the EPMS row (millisecond events, faster than a BMS) and question 03, which cites it.
- 15 U.S.C. 260a on Cornell LII (uscode.house.gov returned 404). Backs the daylight saving dates; question 01 cites it.
- PostgreSQL 16 docs, Date/Time Functions and Operators. Backs date_bin, AT TIME ZONE, and "adding 1 day can differ from adding 24 hours across daylight saving".
- The Green Grid White Paper 49, PUE: A Comprehensive Examination of the Metric (2012, PDF). Backs exercise s2: PUE definition, what total facility energy includes, measurement at the utility meters and at the PDU outputs.
- bacnet.org home and About pages. Backs "ANSI/ASHRAE Standard 135, also an ISO standard" (EN ISO 16484-5; 135-2024 published 2024-12-31).
- Inductive Automation Ignition product page. Backs "built on SQL, Python, OPC UA and MQTT" and "talks to SQL databases" (the Points bullet and the `scada` term).
- Schneider Electric EcoStruxure Power Monitoring Expert page. Backs one line in the `epms` term.
- Equinix colocation power page (redundant pairs; Draw Cap) and the Equinix Community notice of 2022-11-22 on metered power invoices (lines Usage, Min Commit and Billable Usage, all in kWh).
- Vantage home page and power features page. Backs "annualized PUE under 1.3".
- AIA Contract Documents help page on B101-2017. Backs "Procurement" as the B101-2017 name for bidding.

Repository files read (not cited as web sources): Vantage posting #3 and its card, Vultr posting #26 and its card, CoreSite #1, Hilton #92 (posting line on coordinating design with architects), the Holder #16 card, `open-apps.txt`.

## What the site already had

- `dc-capacity` (Capacity planning): flat-rate against metered power, MRC and NRC, a one-line PUE definition.
- Term `metered-power`: wholesale leases pass energy through at cost, sometimes with a PUE factor. Term `dcim`: inventory of space, power, cooling and connections, and it collects readings from meters and sensors.
- `dc-power`: the power path and PUE. `pm-commissioning`: OPR, basis of design, a BMS point for every value a sequence uses, trends during tests. `dc-build`: RFIs, submittals, the five commissioning levels. `ind-dc`: Dominion's GS-5 minimum demand charges from 2027-01-01 and load factor. `pm-capital`: OAC meetings, pay applications, change orders, closeout.
- Terms `kwh`, `kw`, `mqtt`, `pue`, `minimum-demand-charge`, `construction-rfi`, `submittal`.
- Nothing on what BMS, EPMS and SCADA each do, points and protocols, historians, checking interval data, or the SD, DD and CD phases.

## What I added

- Quick review, deep dive (8 parts, all More important), the worked SQL example, 5 questions, 8 terms (`bms`, `epms`, `scada`, `historian`, `interval-data`, `billing-demand`, `bms-point`, `design-phases`), 2 exercises.
- Worked example: run in PostgreSQL 16.14 on test data in my scratch folder (server stopped afterward). Results: M-101 missing 2026-11-14 02:15, 02:30 and 02:45 (UTC-5); M-101 2,881 intervals with a 15-minute peak of 1,820 kW at 14:45 on November 18; M-102 2,884 intervals, peak 1,160 kW; 30-minute peaks 1,770 and 1,120 kW; M-102 duplicate at 2026-11-05 09:00. Python zoneinfo gave the same counts: November 2026 has 2,884 intervals in America/New_York, March 2026 has 2,972, October and December 2,976.
- Exercise s1 numbers: 8,473,100 - 8,450,700 = 22,400 and 492,300 - 476,300 = 16,000, so 38,400 kWh for the day; the reset rule billed 492,300, which is 453,900 too many, about 39 percent of a 30-day month at 38,400 a day.
- Exercise s2 numbers: 2,560,000 / 2,000,000 = 1.28; November 2026 has 721 hours on Eastern time, so one hour is about 0.14 percent.
- Subject `dc-data`, group `dc`. Sheets: data-eng/tech More, data-eng/sqlpy More, pm/tech More, dc-capacity/tech Less.
- Right answers sit at positions 1, 3, 0, 2, 3 in the questions and 2, 1 in the exercises.

## Tier choices

- data-ai More: the Vantage posting (#3, open) is this work, and its card reports a technical interview with a case study.
- pm More: the Vultr TPM posting (#26, open) prefers familiarity with data center design processes; Hilton (#92, open) coordinates design with architects. Only the design parts are More for pm; the `tiers` text says so.
- dc-capacity Less: CoreSite (#1) names drawings and DCIM, not BMS or meter data.
- dc-tech Less: `open-apps.txt` has no technician application at all, open or closed.
- No controls sheet: the Holder card (#16) has no design phase or BMS wording. The two M.C. Dean postings in `jds/` (#104 scheduler, #109 procurement) are not in the open applications and do not name either.

## Not confirmed

- Whether a very large site in Virginia is billed under GS-4 or the new GS-5 from 2027. Question 02 states GS-4 as given; I did not read GS-5's demand interval.
- Rolling or fixed half hours: GS-4 says "any 30-minute interval" without saying which. The SQL uses clock half hours, and the text says to confirm.
- How Equinix combines Usage and Min Commit into Billable Usage: the notice lists the lines without a formula.
- Whether a meter stamps an interval at its start or its end is device and utility specific; the text says to find out, and the example uses the end.
- BMS and building automation system are treated as one thing: NIST says BAS, Siemens says BMS.
- Joining two Modbus registers into one value is set by each device's register map; the spec defines only 16-bit registers. The text words it that way.

## Left out

- Liquibase and Azure DevOps database releases (Vantage card): another section's topic.
- GPU cluster design inputs, hardware BOMs, Smartsheet and Jira Plans, and intake for a pooled team (Vultr card): not this section.
- Project Haystack and Brick tagging schemas: not opened.
- How Vantage bills its own customers (statement dates, PUE factors in its leases): not published.
- Securing OT systems: one line pointing to NIST SP 800-82 Rev. 3 and ISA/IEC 62443.
- BACnet edition numbers, Modbus function codes and register addresses: trivia for this job.

# Hologram: market primer notes (cellular connectivity for IoT devices)

Slug `hologram`, section `mkt-hologram`, order 70, role `solutions`. Draft: `/private/tmp/claude-501/s/370064233726/scratchpad/primers/hologram.json` (validator clean, no warnings, 2026-12-23).
Job: Solutions Engineer I (tracker #163), remote in the US.

## What I read (all on 2026-12-23)

Repository:
- Interview card `career-data/interview-prep/hologram-solutions-engineer-i.md` (header, 15-minute version, company facts, missing from the site, sources).
- Tracker row #163 in `career-data/data/applications.md`.
- Site texts: the subjects "TCP, UDP and ports" and "Queues, events and workflows" (MQTT, under AWS IoT Core), named in the primer and not explained again; `site/data/interview/industry-saas.js`, which lists Hologram once under IoT SIM connectivity. A word search of `site/data` finds "eUICC", "SGP.32", "LTE-M" and "NB-IoT" only in the Hologram card, and no "MVNO" or "eSIM".
- `scratchpad/primers/existing-terms.txt`: no term card for any SIM, cellular or IoT word. "APN" was not made a term card: its plural would also match "APNs" (Apple's push service) in `site/data/interview/web-topics-3.js`.

Web pages opened (read 2026-12-23 unless a date is given):
- Posting, https://job-boards.greenhouse.io/hologram/jobs/8233166003: open, with an Apply button and no closed notice. United States, $100,000 to $120,000 plus RSUs. Post-sales: onboarding, SIM provisioning, device configuration, troubleshooting, Level 2 escalations, runbooks, Help Center articles, support tooling. Over 5 billion transactions a month.
- Greenhouse job record, https://boards-api.greenhouse.io/v1/boards/hologram/jobs/8233166003: department "Customer Solutions Engineering", office United States, first published and updated 2026-12-11.
- Hologram pricing, https://www.hologram.io/pricing/: self-service plan $0.03 per MB, $1 a month per SIM, $3 per SIM card, $0.19 per outbound SMS, free test data. Custom plan through sales, prices not published: volume discounts, data pools, multi-year prepaid, zero fees for inactive SIMs. 550+ networks, 190+ countries and territories.
- Hologram about, https://www.hologram.io/about/: "over 8,000 customers worldwide", more than 3 TB a day across 190+ countries, a 99.95% uptime guarantee, over 550 carrier partners. No founding year, funding or names on the page.
- Hologram Docs, SIM connectivity overview, https://docs.hologram.io/guides/get-started/sim-connectivity-overview (undated): ICCID identifies a profile on a SIM and changes when a multi-core SIM switches profile; IMSI identifies a profile; IMEI is the device's 15-digit number, its prefix (TAC) gives the modem type; EID identifies the SIM. Default APN `hologram`. Outage Protection moves a multi-core SIM to a backup profile, fallback timer 15 minutes by default.
- Hologram Docs, Conductor, https://docs.hologram.io/guides/sims/conductor (undated): alpha, with Hyper SIMs; rules-based failover, API-driven profile switches, bulk moves; SGP.32 Hyper SIMs in limited quantities; full API support "this summer" and a dashboard "later in 2026" (wording not updated by 2026-12-23).
- Hologram Docs, troubleshooting connecting to the network, https://docs.hologram.io/guides/troubleshooting/troubleshooting-connecting-to-the-hologram-network (undated): eleven steps in order; roaming "is what allows us to connect to 550+ networks"; an SMS test works because SMS does not need the APN; the modem diagnostic uses AT commands, none named.
- Hologram Docs, Cat-M1 and NB-IoT coverage, https://docs.hologram.io/guides/get-started/catm1-and-nbiot-coverage (undated): no carriers or dates; carriers may give low-power IoT traffic lower priority.
- Hologram blog index, https://www.hologram.io/blog/: twelve posts, nine dated December 2026.
- Hologram, "Why SGP.32 could become the new standard for IoT deployments in 2027", https://www.hologram.io/blog/sgp-32-new-standard-iot-deployments/, 2026-12-21: cites GSMA's list: SGP.32 v1.0.1 2023-07-04, v1.2 2024-06-27, v1.3 2026-05-22 (v1.2 and v1.3 active); test spec SGP.33-1 v1.2 2025-01-27; GCF and PTCRB certification for IoT devices "not yet available"; commercial end-to-end solutions launched March 2026. Analyst estimates quoted: Kaleido expects a ramp from 2027 and nearly a quarter of IoT eSIM activations on SGP.32 by 2029; ABI Research 194 million profile downloads by 2029. SGP.02 (older M2M) ties the fleet to the provider's platform; SGP.22 (consumer) assumes a user and a screen. It is Hologram's own marketing article.
- Hologram, "MNO vs MVNO vs MVNA", https://www.hologram.io/blog/mobile-network-operator/, 2026-12-02: definitions; Hologram is "an IoT-focused MVNO" with 550+ carriers in 190+ countries behind one SIM; some MVNOs rely on permanent roaming, others on in-country deals.
- Hologram, "Multi-IMSI vs eSIM vs multi-core SIMs", https://www.hologram.io/blog/connectivity-face-off-multi-imsi-vs-multi-core-sims/, 2026-12-11: multi-IMSI profiles are loaded at manufacture; an eUICC downloads, updates or deletes profiles over the air; Outage Protection SIMs use "two completely independent mobile core networks"; eSIM devices last 5 to 10 years or more; a BEREC report found about 60% of surveyed access providers allow permanent roaming for M2M and IoT.
- Hologram, "9 IoT connectivity technologies", https://www.hologram.io/blog/iot-connectivity-technologies/, 2026-12-03: LTE-M hands off between towers (trackers); NB-IoT suits stationary assets; GSMA data: NB-IoT and LTE-M reached one billion active connections at the end of 2025.
- Hologram, "How to select hardware for an IoT device", https://www.hologram.io/blog/iot-device-hardware/, 2026-12-15: GSMA lists 129 LTE-M and 140 NB-IoT commercial networks (November 2025); avoid 2G-only or 3G-only modules; GSA counts 303 2G and 3G switch-offs (December 2025); confirm the module can set a custom APN with standard AT commands.
- Hologram, "Cellular IoT trends", https://hologram.io/blog/cellular-iot-trends/, 2026-05-06: 37 operators phasing out 2G and 39 retiring 3G during 2025 and 2026 (GSA data); some European and Asian markets keep 2G into 2027; North America favors LTE-M, Europe and Asia lean to NB-IoT for stationary uses.
- Hologram, "Hologram product update", https://www.hologram.io/blog/hologram-product-update/, 2026-05-04: alerts and usage limits, theft alerts on hardware or modem changes, simpler billing, coverage and pricing per SIM, pausing SIMs and data limits.
- Hologram, 3G sunset planning guide, https://www.hologram.io/blog/3g-sunset-att-rogers-telstra-vodafone-orange-iot/, 2022-02-24: US 3G dates AT&T February 2022, Sprint 2022-03-31, T-Mobile 2022-07-01, Verizon 2022-12-31; replacements LTE Cat-1 (up to 10/5 Mbps, voice), LTE-M (Cat-M1 1 Mbps), NB-IoT.
- Hologram IoT glossary, https://www.hologram.io/iot-glossary/: short definitions of APN, ICCID (19 or 20 digits), IMSI (15 digits), IMEI ("14-digit", which disagrees with the docs' 15), eUICC, LTE-M, NB-IoT, multi-IMSI.
- IoT M2M Council, Conductor article, https://iotm2mcouncil.org/iot-library/news/iot-newsdesk/hologram-conductor-helps-iot-teams-manage-fleets/, 2026-04-29 (press): Conductor in alpha; 6,000+ businesses, 190 countries, 550 networks, 3 TB a day, 99.95% SLA; Verkada avoided downtime during AT&T and Verizon outages in 2026; Farmer's Fridge cut connectivity cost 50% across 2,000 fridges.
- Ericsson Mobility Report, IoT connections outlook, https://www.ericsson.com/en/reports-and-papers/mobility-report/dataforecasts/iot-connections-outlook, November 2026 edition (page modified 2026-11-30): cellular IoT connections expected to pass 5 billion at the end of 2026, 8.4 billion by 2032, about 9% a year; broadband IoT about 65%; 4G and 5G broadband and critical IoT 3.2 billion at the end of 2026; by August 2026, 102 providers had finished 3G shutdowns, 56 had fully turned off 2G and 27 had retired both; 2G lasts longer for voice and legacy IoT.
- GSA, "2G-3G Switch-Off December 2025", https://gsacom.com/paper/2g-3g-switch-off-december-2025/, 2025-12-16 (industry body): 303 completed, planned or in-progress switch-offs in 88 countries and territories; 2G: 136 operators in 68 markets, 46 done; 3G: 167 operators in 67 markets, 80 done; North America 7% of cases; no US detail.
- KORE home page, https://www.korewireless.com/: 23M+ connected devices, 215+ countries, 40+ carrier partnerships, Super SIM, OmniSIM and SGP.32 eSIM; no dated news.
- Twilio IoT page, https://www.twilio.com/en-us/iot: answers with a permanent redirect (301) to KORE's Super SIM page, https://www.korewireless.com/super-sim-card ("over 400 networks", last updated 2026-10-06, no mention of Twilio).
- 1NCE, https://1nce.com/en-us/: "Connectivity for 10 years for just $14" (Lifetime Flat); more than 30,000 customers; a customer quote says Deutsche Telekom is behind it; links an undated $60 million funding release.
- emnify, https://www.emnify.com/: 190+ countries, SGP.32 Bootstrap Connectivity, IDC MarketScape 2026 to 2027 "Major Player"; emnify GmbH; no owner or funding stated.
- Soracom, https://soracom.io/: 200+ countries, pay-as-you-go, an SGP.32 tool (Connectivity Hypervisor); "Soracom-KDDI" named a Leader in Gartner's 2026 Magic Quadrant for managed IoT connectivity.
- Onomondo, https://onomondo.com/: 680+ networks, 180+ countries, data from 0.003 euros per MB, no charge for inactive SIMs, an eSIM IoT remote manager (eIM) shown as live; Onomondo ApS, Copenhagen.
- Particle, https://www.particle.io/: banner says Particle "has been acquired by Digi"; EtherSIM over 350+ carriers.
- Digi International press releases, https://www.digi.com/company/press-releases: "Digi International Acquires Particle ...", 2026-01-27; value not shown in the listing.

Blocked or failed: GSMA's SGP.32 page (HTTP 403), the FCC 3G guide (403), T-Mobile's network evolution page (403), KORE's investor site (certificate error). The 3GPP page for TS 27.007, the AT command standard, redirected to the 3GPP portal and was not opened.

## Facts used, with dates

- Hologram: 550+ networks, 190+ countries, self-service prices (pricing page, read 2026-12-23); over 8,000 customers, 3 TB a day, 99.95% uptime guarantee (about page, read 2026-12-23); an IoT-focused MVNO (2026-12-02); Outage Protection with two independent cores (2026-12-11); Conductor in alpha (docs, read 2026-12-23).
- Market size: Ericsson, November 2026 (5 billion at the end of 2026, 8.4 billion by 2032). LTE-M and NB-IoT counts are GSMA figures as cited by Hologram, labelled so.
- Shutdowns: Ericsson counts as of August 2026; US 3G dates from Hologram's 2022 guide (written before the closures; the closures themselves are well known but were not re-checked against carrier pages, which were blocked).
- SGP.32: version dates and certification status from Hologram's 2026-12-21 article citing GSMA's list, labelled "Hologram, citing GSMA".
- Competitors: list prices and claims as read on their home pages on 2026-12-23; Particle to Digi from Digi's release list (2026-01-27); KORE and Twilio from the redirect.
- AT command examples (`AT+CSQ`, `AT+CEREG?`, `AT+CGDCONT?`) are the standard 3GPP TS 27.007 commands; I did not open a source page for them in this session.

## What I could not confirm

- The web search budget for this run was used up before Hologram, so I could only open pages whose addresses I knew or saw on other pages. That kept me from checking: Hologram's funding (the card's $65 million Series B in 2021) and any 2025 or 2026 funding, layoffs or deals; when KORE bought Twilio's IoT business and whether KORE's ownership changed in 2025 or 2026; who owns 1NCE and emnify; Soracom's stock listing; GSMA Intelligence numbers; and what is left of 2G in the US (T-Mobile's page was blocked). None of these is stated in the primer as fact, except KORE now selling Twilio's former SIMs, which rests on the redirect.
- Whether Hologram's 99.95% figure covers every SIM or only Outage Protection SIMs: the product update says Outage Protection SIMs; the about page says only "99.95% uptime guarantee". The primer ties it to Outage Protection in the key point.
- The Particle deal value.

## Left out, and why

- MQTT on unreliable links (card item): not a market item; the term card `mqtt` exists and "Queues, events and workflows" covers MQTT under AWS IoT Core.
- The card's troubleshooting case ("connected but sends no data") and customer stories (Verkada, Farmer's Fridge): already on the card's page, so not repeated.
- 5G RedCap, satellite IoT and iSIM: real trends in Hologram's posts, left out for length.
- Staff names: none used.

## Differences from the card

- Customers: the card says more than 6,000 businesses (IoT M2M Council, 2026-04-29); Hologram's about page says over 8,000 customers (read 2026-12-23). Different dates, and possibly different counting.
- Team: the card says Customer Solutions Engineering under Revenue; the Greenhouse job record shows the department "Customer Solutions Engineering" with no parent named.
- Conductor: still alpha on 2026-12-23, as the card says; the docs still promise full API support "this summer", so the wording is out of date and the real status is unknown.
- SGP.32 versions to v1.3 (2026-05-22): the card had this from a search summary; Hologram's 2026-12-21 article gives the same dates, citing GSMA.
- Hologram's own pages disagree on the IMEI length (glossary 14 digits, docs 15). The IMEI has 15 digits with its check digit, 14 without.

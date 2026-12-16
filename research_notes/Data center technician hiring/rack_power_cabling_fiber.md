# Rack, power, airflow, copper and fiber facts for an entry-level data center technician

Method note: about 35 searches/fetches. Search results were summaries from the search tool; I fetched pages where possible. PDFs (OCP, ASHRAE, Interpower) and several vendor sites (racksolutions, Dell PDF, Vertiv, Arista, thefoa colour page) did not return readable text, so those claims rest on search summaries and are flagged "(search summary only)". Primary standards (EIA-310, TIA-568/606/942, IEEE 802.3, IEC 60320, NEC) are paywalled; nothing here was read from the standard text. Items marked [VENDOR] come from vendor or reseller material; [FORUM] from community posts.

## 1. Racks (EIA-310, OCP Open Rack, safety)

### Takeaway
The 19-inch rack uses 1.75 in (44.45 mm) units with a 3-hole repeating pattern; vendors (IBM, Dell/HP via search) say load heavy gear at the bottom, fit stabilizers and extend only one unit at a time. Open Rack uses a 21 in bay and a 48 mm OpenU.

### Cited Findings
- 1U = 1.75 in (44.45 mm), typically 3 mounting holes. Hole spacing alternates 1/2 in, 5/8 in, 5/8 in (15.9, 15.9, 12.7 mm as given in one source); a U starts and stops mid-way through the 1/2 in gap. Horizontal hole-to-hole spacing 18 5/16 in (465.1 mm). Opening between rails about 17.72 in (450 mm) minimum in one source, 17.75 in in another (sources disagree). (search summary only; secondary [VENDOR] rack-reseller pages) — [RackSolutions EIA-310](https://www.racksolutions.com/news/data-center-optimization/eia-310-definition/), [Wikipedia 19-inch rack](https://en.wikipedia.org/wiki/19-inch_rack)
- Revision letter conflicts: one source says EIA-310-D, Tripp Lite datasheets list EIA/ECA-310-E. One source says a 1992 revision set U at 1.752 in (44.50 mm); treat 1.75 in / 44.45 mm as the exam-safe value. (search summary only) — [RackSolutions](https://help.racksolutions.com/hc/en-us/articles/10431608060692-What-is-EIA-310)
- Open Rack: OpenU (OU) = 48 mm versus 44.5 mm traditional U (OCP's own description per search summary); equipment width 21 in (537 mm in one source, 533 mm in another); rack external width 600 mm in the original 1.0 coverage (24 in / 610 mm in another source). The OCP v2.0 overview PDF could not be parsed. (search summary only) — [OCP OpenRack v2.0 overview](https://www.opencompute.org/documents/openrack-standard-v20-overview/), [OCP blog Introducing the Open Rack](https://www.opencompute.org/index.php/blog/introducing-the-open-rack), [Data Center Knowledge](https://www.datacenterknowledge.com/archives/2012/08/29/open-rack-design-guide-is-released)
- ATEN 48OU ORV3 rack: follows Open Rack V3 base spec, 21 in internal width (reseller) — [ATEN](https://www.aten.com/gb/en/products/racks/ocp-racks/rc8100/)
- IBM rack safety: "always install the heaviest devices in the bottom of the rack cabinet"; "Always install stabilizer brackets on the rack cabinet"; "Do not pull out more than one drawer at a time." (fetched) — [IBM rack safety](https://www.ibm.com/docs/en/STAKKZ/safety_rack.html)
- HP X5000 G2 manual: "Extend only one rack component at a time. Racks can become unstable if more than one component is extended." HP DL580 manual: heaviest item at bottom, populate bottom-up. Dell guide notes combined weight of more than one extended system could tip rack. (search summary only; third-party manual host) — [ManualsLib HP rack stability](https://www.manualslib.com/manual/642266/Hp-X5000-G2.html?page=129), [HP DL580 manual](https://manuals.online/hp/rack-and-stand/proliant-dl580/user-manual/2ggci)
- Dell rail guidance: sliding rails let you service a server with another above; static rails suit servers not moved. ReadyRails 2U kit is tool-less in square or unthreaded round holes, tooled in threaded holes. Minimum clearance front mounting plane to rear door for R-series: 800 mm with cable management arm, 700 mm without. Verify slide-rail locks engaged before continuing. (search summary only) — [Dell R550/R750xs rack install guide](https://dl.dell.com/manuals/common/rack_install_guide_r550_r750xs_sg5_en-us.pdf), [Dell ReadyRails](https://www.dell.com/en-hk/shop/dell-readyrails-sliding-rails-without-cable-management-arm/apd/770-bebs/wifi-and-networking)

### Inferences
- 42U x 1.75 in = 73.5 in of mounting space (arithmetic from the 1.75 in figure).
- Common heights 42U/45U/48U, bottom-up U numbering, and cage nuts were not confirmed by a standards/vendor page (see Not answered).

### Gaps
- See Not answered.

## 2. Airflow, aisles, ASHRAE

### Takeaway
ASHRAE recommended inlet range is 18 to 27 C (64.4 to 80.6 F) for classes A1 to A4, measured at the server inlet; missing blanking panels cause bypass and recirculation.

### Cited Findings
- Recommended 18 to 27 C (64.4 to 80.6 F), identical for A1 to A4; allowable ranges vary by class; measured at server inlet. (secondary: TechTarget, GreenCalculus) — [TechTarget](https://www.techtarget.com/searchDataCenter/tip/Data-center-temperature-and-humidity-guidelines), [GreenCalculus](https://greencalculus.com/standards/ashrae-tc-9-9-thermal-gu), [ASHRAE public policy PDF](https://www.ashrae.org/file%20library/about/government%20affairs/public%20policy%20resources/operating-temperature-of-data-centers.pdf), [LBNL copy of ASHRAE guidelines deck (unparsed)](https://datacenters.lbl.gov/sites/default/files/ASHRAE%20Thermal%20Guidelines_%20SVLG%202015.pdf)
- 2021 fifth edition: class H1 (high density) recommended 18 to 22 C (71.6 F top). (secondary, DCD) — [Data Center Dynamics](https://www.datacenterdynamics.com/en/opinions/new-ashrae-guidelines-challenge-efficiency-drive/)
- First edition (2004) recommended upper limit 77 F (25 C). (secondary) — [Data Center Knowledge](https://www.datacenterknowledge.com/business/ashrae-warmer-data-centers-good-for-some-not-all)
- Bypass = cold supply air returning to cooling unit without cooling any server; recirculation = hot exhaust reaching server intakes. Missing blanking panel gives both. CFD study: gapped blanking panels cut recirculation to 19 percent, gap-free panels to 0 percent; average intake temperature fell 37 percent with gap-free panels (model results, not field data). — [Upsite CFD study PDF](https://www.upsite.com/wp-content/uploads/2017/08/Two-Dimensional-Computational-Fluid-Dynamics-Analysis-of-Blanking-Panel-Solutions.pdf), [Legrand containment FAQ](https://www.legrand.com/datacenter/fr-en/faq/how-does-containment-reduce-bypass-air-and-recirculation) [VENDOR]
- Containment needs sealed gaps (cable openings, rack tops, joints) with brush strips, panels or foam. [VENDOR] — [Legrand](https://www.legrand.com/datacenter/fr-en/faq/how-does-containment-reduce-bypass-air-and-recirculation)

### Gaps
- ASHRAE humidity/dew-point limits not retrieved. Front-to-back vs back-to-front airflow wording not found from a vendor source.

## 3. Rack power

### Takeaway
Basic, metered, monitored and switched PDUs are cumulative feature tiers; IEC C13/C14 are 10 A and C19/C20 16 A (IEC), with North American ratings different; the "80 percent rule" derates continuous load.

### Cited Findings
- PDU tiers (Tripp Lite/Eaton): Metered = Basic plus current monitoring; Monitored adds network interface/alerts; Switched adds per-outlet control. ATS PDUs have dual inputs for redundant A/B feeding of single-cord equipment. [VENDOR] — [Tripp Lite PDU overview](https://blog.tripplite.com/pages/power-distribution-units-overview?tab=1), [Tripp Lite PDU types](https://tripplite.eaton.com/products/pdu-types), [Vertiv what is a rack PDU](https://www.vertiv.com/en-us/insights/articles/educational-articles/what-is-a-rack-pdu/)
- IEC 60320: C13/C14 10 A 250 V; C19/C20 16 A 250 V (IEC maximum ratings; device or circuit may be lower). North America: C19/C20 cordsets rated 20 A (65 C) vs 16 A European; McMaster lists C20 20 A UL / 16 A IEC. C13/C14 cannot mate with C19/C20 (keying). — [NetApp KB](https://kb.netapp.com/on-prem/ontap/OHW/OHW-KBs/What_are_AC_power_cables_and_common_IEC_60320_connector_types), [Interpower](https://www.interpower.com/ic/designers/in-depth-product-line-information/p30.html), [Interpower coupler sheet (unparsed)](https://www.interpower.com/docs/iec_60320_coupler_sheet.pdf), [McMaster](https://www.mcmaster.com/products/power-connectors/ratings-body~ul/)
- NEMA L6-30 is a hot-hot-ground locking plug, up to 250 V and 30 A, no neutral; supplies 208 V or 240 V depending on service. [VENDOR] — [McMaster NEMA L6-30](https://www.mcmaster.com/nema-l6-30-plugs), [World Cordsets](https://shop.worldcordsets.com/shop/product-lines/NEMA-L630P-C19-Power-Cords-BLACK)
- 3-phase 208 V PDUs use L15-30P or L21-30P plugs (product listings: Tripp Lite L15-30P and L21-30P 10 kW models); 30 A input derated to 24 A continuous; breakers per output phase (e.g. three 20 A breakers); per-phase current meters. A 415 V 3-phase input / 240 V output 16 A unit uses an L22-20P plug in one listing; other 380 to 415 V units use IEC 60309. [VENDOR] — [Tripp Lite PDU3VSR3G30 datasheet](https://assets.tripplite.com/product-pdfs/en/pdu3vsr3g30.pdf), [Tripp Lite PDU3MV6L2130A](https://assets.tripplite.com/product-pdfs/en/PDU3MV6L2130A.pdf), [CDW L15-30P listing](https://www.cdw.ca/product/Tripp-Lite-PDU-3-Phase-Monitored-208V-10-kW-L15-30P-42-C13-6-C19-0URM-TAA/3834185)
- 80 percent rule: NEC 210.20(A) overcurrent device not less than noncontinuous load plus 125 percent of continuous load; continuous = 3 hours or more; 80% is the inverse of 125%; exception for assemblies listed for 100% use. (quoting 2011 NEC via Cummins; edition varies) — [Cummins](https://mart.cummins.com/imagelibrary/data/assetfiles/0056625.pdf), [Schneider FA173063](https://www.se.com/uk/en/faqs/FA173063)
- APC/Schneider: UL guidelines require breaker continuous loading not exceed 80% of rated current in rack PDUs; 100%-rated breakers exist but are too large for rack PDUs. (search summary only; page redirect fetch failed) — [Schneider FA156189](https://www.se.com/us/en/faqs/FA156189)
- Redundancy: N = capacity needed; N+1 = one spare; 2N = two independent systems each carrying 100% of load; 2N+1 adds a spare. 2N is associated with dual-corded IT on independent A and B paths. [VENDOR; Uptime Institute text not retrieved] — [CoreSite](https://www.coresite.com/blog/data-center-redundancy-n-1-vs-2n-1), [Vertiv N+1](https://www.vertiv.com/en-us/insights/articles/educational-articles/how-n1-redundancy-supports-continuous-data-center-cooling/)
- UPS bridges the generator start gap, typically 10 to 15 seconds [VENDOR Legrand]; Schneider: interruption over 20 ms can crash IT systems. — [Legrand](https://www.legrand.com/datacenter/es-en/news/building-resilient-emergency-power-architectures-for-continuous-data-center-operation), [Schneider blog](https://blog.se.com/datacenter/2020/07/20/design-considerations-deployment-ups-systems-in-data-centers), [Eaton UPS basics](https://www.eaton.com/content/dam/eaton/markets/buildings/critical-power/documents/eaton-ups-basics-whitepaper-WP153005EN-en-gb.pdf)

### Inferences
- A dual-PSU server should have one cord per feed (A and B); if one cord is unplugged, load shifts to the other PSU, so confirm the other feed is live and the PSU shows healthy before pulling a cord. This is general practice; no single source retrieved states the checklist.
- 120 V vs 208 V vs 415/240 V common voltages: only partly supported (L6-30 208/240; 415 V product listing). No source states "common voltages" generally.

### Gaps
- Uptime Institute tier definitions; checking "what to check before unplugging" from a vendor doc.

## 4. Copper

### Takeaway
Cat6A is characterised to 500 MHz and carries 10GBASE-T to 100 m; Cat8 is 2000 MHz but only a 30 m channel; UTP minimum bend radius is 4x diameter per TIA-568.0-D (secondary).

### Cited Findings
- Cat5e 100 MHz; Cat6 250 MHz; Cat6A 500 MHz; Cat6 limited to about 55 m for 10GBASE-T. [VENDOR/secondary] — [CommScope Cat 6A fact file](https://commscope.com/insights/the-enterprise-source/cat6a-the-fact-file), [Wikipedia Cat 6](https://en.wikipedia.org/wiki/Category_6_cable)
- Cat8 (ANSI/TIA-568-C.2-1): 2000 MHz; 30 m channel, up to 24 m horizontal + 6 m cords; two RJ45-style connections; designed for 40GBASE-T (IEEE 802.3bq); direct-attach channel max 5 m. (fetched) — [Cabling Installation and Maintenance](https://cablinginstall.com/connectivity/article/16465262/inside-the-specifications-of-the-new-category-8-cabling-standard); CommScope says 25G/40GBASE-T at 30 m [VENDOR] [CommScope Cat8 white paper](https://commscope.com/globalassets/digizuite/2158-cat8-cabling-supporting-applications-beyond-10gb-s-wp-110474-en.pdf?r=1)
- Channel 100 m = 90 m horizontal permanent link + up to 10 m cords (one source: 5 m each end). [VENDOR/secondary] — [L-com](https://www.l-com.com/resources/blog/cat6a-cabling-10gbase-t-data-center)
- Bend radius: TIA-568.0-D minimum inside radius for balanced UTP 4x overall diameter; worked example 0.57 in cable gives 2.28 in; manufacturers may publish their own values; 25 mm (1 in) for fiber cord cable per TIA-568.0-D. Elliott Electric (single source) gives fiber 10x / 20x under tension; unverified. — [Cabling Installation and Maintenance](https://cablinginstall.com/design-install/article/16466578/practical-impacts-of-bend-radius-on-twistedpair-cable-installation), [Cables Plus USA](https://store.cablesplususa.com/cabling-insider-blog/cat-6-and-cat-6a-cable-installation-guide/), [Elliott Electric](https://www.elliottelectric.com/StaticPages/ElectricalReferences/DataComm/minimum_bending.aspx)
- T568A vs T568B: TIA-568 recommends T568A for horizontal cabling; same standard both ends = straight-through; A on one end and B on the other = crossover; Auto MDI-X makes crossover cables largely obsolete. T568A pin 1 white/green, 2 green, 7 white/brown, 8 brown. [VENDOR Monoprice] — [Monoprice T568A/B guide](https://www.monoprice.com/p/resources/cat6-wire-order-t568a-and-t568b-pinout-guide). The FOA terminations page ([thefoa.org term](https://www.foa.org/tech/ref/premises/term.html)) was in results but not read.
- DAC: Cisco 10G SFP+ twinax passive 1, 1.5, 2, 2.5, 3, 5 m (SFP-H10GB-CU5M, 24 AWG); active twinax 7 and 10 m (SFP-H10GB-ACU7M, 30 AWG); AOC 1, 2, 3, 5, 7, 10 m. 25G passive copper 1 to 5 m. (search summary of older revision) — [Cisco 10GBASE SFP+ data sheet](https://cisco.com/en/US/prod/collateral/modules/ps5455/data_sheet_c78-455693.html), [Cisco SFP28 data sheet](https://cisco.com/go/sfp28)

### Gaps
- RJ45 serial console cable (rollover pinout, 9600 8N1): not researched. Cat5e/Cat6 speed per IEEE 802.3 not from IEEE directly.

## 5. Fiber types, optics and reach

### Takeaway
Single-mode 9/125 (yellow) vs multimode 50/125 (OM2 to OM5) or 62.5/125 (OM1); standard reaches are 10GBASE-SR 300/400 m, LR 10 km, 40GBASE-SR4 100/150 m, 100GBASE-SR4 70/100 m.

### Cited Findings
- Singlemode core about 9 micron (8 to 10), 125 micron cladding; multimode 50 or 62.5 micron. Wavelengths: multimode 850 and 1300 nm; singlemode 1310 and 1550 nm. OM1 62.5/125 (160 to 200 MHz-km at 850), OM2 500, OM3 1500, OM4 3500, OM5 3500 MHz-km (wideband, 850 to 950 nm WDM). (fetched) — [FOA fiber basics](https://www.thefoa.org/tech/ref/basic/fiber.html)
- Jacket colours (TIA-598): OM3 and OM4 aqua (some vendors use violet/erika violet for OM4, vendor practice); OM5 lime green (approved 2017; addendum 2018); single-mode yellow (OS1 and OS2); OM1 orange per FOA, OM2 orange (early) or grey per Leviton; military slate. Conflict noted. (search summary only) — [FOA colour codes](https://www.thefoa.org/tech/ColCodes.htm), [FOA OM](https://thefoa.org/tech/OM.html), [Leviton](https://leviton.com/support/literature/blogs/recognizing-multimode-fiber-types-color), [Prysmian color guide](https://na.prysmian.com/sites/na.prysmian.com/files/2025-10/Prysmian%20Color%20Code%20Guide%20for%20Fiber%20Optic%20Specifications.pdf)
- Reach: 10GBASE-SR 300 m OM3 / 400 m OM4; 10GBASE-LR 10 km; 40GBASE-SR4 100 m OM3 / 150 m OM4 (802.3ba); 100GBASE-SR4 70 m OM3 / 100 m OM4 (802.3bm); 100GBASE-LR4 10 km; 100GBASE-DR 500 m SMF. H3C table lists lower 40G figures and appears wrong. — [Ethernet Alliance](https://ethernetalliance.org/blog/2012/06/13/10gbe-standardized-to-400-meters-on-om4-fiber/), [Arista transceivers](https://www.arista.com/en/products/transceivers-cables/in-detail), [UW KB](https://kb.wisc.edu/7829), [Corning](https://www.corning.com/data-center/emea/en/home/knowledge-center/40-100g-multimode-fiber-connectivity-data-center.html)
- Form factors: SFP single lane; SFP+ 10G; SFP28 25G; QSFP+ 4 lanes 40G; QSFP28 4 lanes 100G; QSFP-DD 8 lanes 400G+ (same size cage as QSFP); OSFP 8 lanes, slightly larger, about 15 W vs about 12 W for QSFP-DD, not backward compatible with QSFP. SFP28 cages accept SFP+ optics at 10G. (search summary; vendor/blog) — [NVIDIA interconnect](https://networking-docs.nvidia.com/interconnect), [FS.com](https://community.FS.COM/article/sfp-vs-sfp-vs-sf-p28-vs-qsfp-vs-qsf-p28-what-are-the-differences.html), [Wikipedia SFP](https://en.wikipedia.org/wiki/Small_Form-factor_Pluggable)
- NVIDIA lists splitter cables (e.g. QSFP28 100GbE to 4x25GbE SFP28 DAC), active copper (ACC), AOC. (fetched) — [NVIDIA](https://networking-docs.nvidia.com/interconnect)
- APC green 8 degree angle; UPC blue; never mate APC to UPC (damage and loss); APC is keyed; return loss UPC about -50 dB, APC about -60 dB; multimode is almost always UPC/PC. [VENDOR] — [Belden](https://www.belden.com/blog/upc-or-apc), [L-com](https://www.l-com.com/resources/blog/apc-vs-upc-fiber-connectors), [Cable Plus USA](https://store.cablesplususa.com/cabling-insider-blog/fiber-end-faces-guide/), [Cisco clean fiber](https://www.cisco.com/c/en/us/support/docs/optical/synchronous-digital-hierarchy-sdh/51834-cleanfiber2.html) (APC 8 degree)
- MPO/MTP polarity: TIA-568.3-D Types A, B, C trunks; duplex patch cords A-to-A and A-to-B; vendors disagree on Method A cord mix; Type C does not support parallel 8-fibre 40G/100G. (vendor summaries) — [FS polarity PDF](https://img-en.fs.com/file/white_paper/understanding-fiber-polarity.pdf), [Belden](https://www.belden.com/blog/maintaining-polarity-not-so-simple-necessity)

### Gaps
- LC, SC, MPO connector descriptions (duplex LC, 12-fibre MPO) not sourced. Standard IEEE 802.3 clauses not read.

## 6. Fiber handling, cleaning, testing, safety

### Takeaway
Inspect, clean (dry first), re-inspect before every mating; never look into a fiber; read DOM Tx/Rx dBm against warn/alarm thresholds.

### Cited Findings
- Cisco: inspect, clean, re-inspect before any connection; 1 micrometre dust particle on a single-mode core can block up to 1% of light (about 0.05 dB); 9 micrometre speck can fully block the core; hair 50 to 75 micrometres; fiberscope at least 200x; dry clean first, 99% IPA wet as fallback followed immediately by dry wipe (slow-evaporating alcohol leaves residue); never reuse a wipe; keep caps on unplugged connectors; handle by connector housing; never look into a fiber with lasers on; no unfiltered magnifiers. (fetched) — [Cisco clean fiber](https://www.cisco.com/c/en/us/support/docs/optical/synchronous-digital-hierarchy-sdh/51834-cleanfiber2.html)
- FOA: clean before every mating; reagent-grade 99% IPA with lint-free pads; never cotton swabs or cloth; keep caps on all connectors/bulkheads; never use compressed air from a hose; do not blow on connectors; plastic sleeves dirty a ferrule within about 10 insertions. (fetched; FOA is more accepting of wet cleaning than Cisco, Fluke warns IPA can leave a halo) — [FOA cleaning](https://thefoa.org/tech/ref/termination/cleaning.html), [Fluke cleaning blog](https://de.flukenetworks.com/blog/cabling-chronicles/best-practices-cleaning-your-fiber-cleaning)
- IEC 61300-3-35: 2009 first, 2015 second, 2022 third edition; zones A core, B cladding (outer edge 110 micrometre in 2022 per search), C adhesive and D contact removed from pass/fail in 2022; a connector failing inspection but passing insertion/return loss may still be used; MPO whole-ferrule view at least 6.4 x 2.5 mm. (fetched Fluke blog, not the standard) — [Fluke](https://www.flukenetworks.com/blog/cabling-chronicles/easier-fiber-end-face-inspection), [IEC webstore](https://webstore.iec.ch/en/publication/64254)
- Laser safety: fibre systems fall under IEC 60825-2; plug-in transceivers listed as Class 1 by Viavi/Nokia (search summary); invisible radiation; fibre scraps are near-invisible glass needles; Nokia: never scan a fiber with a test set without confirming all lasers off. Class 1M threshold values from Kingfisher are illustrative, not normative. — [Kingfisher](https://kingfisherfiber.com/support/instrument-conformance/optical-safety-standards/), [Nokia](https://documentation.nokia.com/html/365-312-802R7.2/1643AMS/IG/webdocs-enus/365-312-802R7.2/laser-safety.html), [ECM](https://www.ecmweb.com/content/dont-ignore-hazards-associated-fiber-optics), [Ross Video](https://help.rossvideo.com/ultra-60/Boiler/LaserSafety.html)
- Test tools: power meter reads dBm (typically 0 to -50 dBm); loss in dB is the difference of two power readings, needs source plus meter; VFL (visible red laser) finds tight bends, breaks, bad connectors, checks continuity/polarity, no distance or loss; OTDR uses backscatter, locates faults and measures length, has dead zone near launch. — [FOA instruments](https://www.thefoa.org/tech/ref/testing/Instruments/instr.html), [FOA OSP test](https://www.thefoa.org/tech/ref/OSP/test.html), [Fluke fiber testing](https://flukenetworks.com/expertise/learn-about/fiber-testing)
- Cisco DOM: `show interfaces transceiver detail` gives Tx and Rx in dBm with High/Low Warn and Alarm thresholds. Example thresholds shown: Rx High Alarm 2.0, High Warn -1.0, Low Warn -9.9, Low Alarm -13.9 dBm (example optic only, not universal). A reading of -40.0 dBm in the guide's example is the floor/no-signal value (guide does not explain it). Isolation order: identify optic, check compatibility matrix, logs, power levels, neighbor, swap SFP/port/cable. Community threads say re-patch, clean each connector, re-check Rx after each change [FORUM]. — [Cisco IOS XE transceiver troubleshooting](https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/ios-xe-17/226619-troubleshoot-transceivers-in-cisco-ios.html), [Cisco community DOM](https://community.cisco.com/t5/networking-knowledge-base/digital-optical-monitoring-dom/ta-p/3120342), [Dell Connectrix Rx/Tx KB](https://www.dell.com/support/kbdoc/en-qa/000028053/Link%20Error%20emc270324-use-cases-for-fibre-inspection-and-cleaning-kit-deployment)

### Gaps
- Shard disposal procedure (FOA page not found); 850/1310/1550 nm eye-safety classes from IEC text.

## 7. Structured cabling, labelling

### Takeaway
TIA-942 areas: entrance room, MDA, HDA, optional ZDA, EDA; TIA-606 requires labels at both ends identifying both termination points.

### Cited Findings
- ER = where outside providers connect; MDA = main cross-connect and core switches/routers, the one required area; HDA = horizontal cross-connect and switches (at least one per floor in multi-floor sites); ZDA optional interconnection point, no active equipment or cross-connects; EDA = racks/cabinets where horizontal cables terminate in patch panels; optional IDA. (secondary: trade press, Siemon, study guide) — [Cabling Installation and Maintenance](https://cablinginstall.com/home/article/16467062/a-standardsbased-design-in-the-data-center), [Siemon blog](https://blog.siemon.com/infrastructure/author/carriehigbie/page/2), [IEEE 802 tutorial](https://grouper.ieee.org/groups/802/802_tutorials/03-July/tutorial_1_0703.pdf)
- TIA-606: each cable labelled at each end, label identifies both termination points, legible and permanent; Panduit near-end/far-end identifier = cabinet, panel, port; 48-port panel numbered 01 to 48. Revision conflict (606-B/C/D cited by different sources). — [Panduit](https://www.panduit.com/content/dam/panduit/en/website/solutions/documents/data-center-id-infrastructure0.pdf), [Brady TIA-606-C](https://www.bradyid.com/resources/tia-606-c), [DuraLabel](https://resources.duralabel.com/articles/ansi-tia-606-b-cable-labeling-standards)

### Gaps
- Hook-and-loop vs zip ties, power/data separation distances, "trace before removing": no source retrieved.

## 8. Link fault isolation

### Takeaway
Only Cisco's ordered checklist and community practice retrieved; change one thing at a time is not explicitly sourced.

### Cited Findings
- Cisco order of checks: identify optic, compatibility, logs, power levels vs thresholds, neighbor, known-good SFP/port/cable, loopback. — [Cisco](https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/ios-xe-17/226619-troubleshoot-transceivers-in-cisco-ios.html)
- Dell/NetApp KBs: low Rx that returns to normal after moving cable points at that connector/SFP; low Rx can originate at the far transmitter. — [Dell KB](https://www.dell.com/support/kbdoc/en-qa/000028053/Link%20Error%20emc270324-use-cases-for-fibre-inspection-and-cleaning-kit-deployment), [NetApp KB](https://kb.netapp.com/on-prem/ontap/da/SAN/SAN-KBs/P_FC_port_shows_low_receive_power_RX_value)

### Inferences
- Flapping, CRC, wrong wavelength, reversed polarity, distance exceeded are standard causes but no retrieved source ties them to specific symptoms; present as general knowledge, not cited.

## Not answered
- Primary text of EIA/ECA-310, ANSI/TIA-568, TIA-942, TIA-606, IEEE 802.3, NEC and IEC 60320 (paywalled; only secondary summaries).
- Common rack heights 42U/45U/48U, square holes/cage nuts, bottom-up U numbering, top-of-rack switch definition, anti-tip wording from Dell/HPE (HP/IBM only).
- ASHRAE document text (PDF unparsed), humidity limits; hot/cold aisle definition from ASHRAE/Uptime.
- Common voltages 120 V / 208 V / 415/240 V as a sourced list; reading PDU amps per phase beyond Tripp Lite descriptions; pre-unplug checklist; Uptime tier text.
- Cat5e/Cat6 speeds as defined by IEEE 802.3 (1000BASE-T etc.); RJ45 console cable pinout.
- LC/SC/MPO definitions; SFP-family speeds from MSA/SFF specs (vendor/blog only); AOC/breakout lengths beyond Cisco 10G/25G.
- Fibre shard disposal; fibre bend radius for installed cable (10x/20x unverified).
- Hook-and-loop ties, power/data separation, trace-before-remove, one-change-at-a-time.
- Reach figures not read from the IEEE text; H3C table conflicts with Arista/Ethernet Alliance on 40G.

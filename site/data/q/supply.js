// Quiz questions, primary topic Lead times, inventory, and logistics. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "su-01",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "A 2026 industry primer lists typical lead times for data center equipment. Which order, longest first, matches it?",
    "o": [
      "Generators, switchgear, transformers",
      "Transformers (70 to 100 weeks), switchgear (52 to 70), generators (40 to 52)",
      "All three are under 12 weeks",
      "Switchgear, generators, transformers"
    ],
    "a": [
      1
    ],
    "e": "The CRE Finance Council data center primer lists transformers at 70 to 100 weeks, switchgear at 52 to 70 weeks, generators at 40 to 52 weeks, and advanced cooling at 35 to 40 weeks. The primer gives no source for these ranges, and lead times change with the market, so quote them with their date.",
    "w": [
      "Generators are the shortest of the three in the primer.",
      "",
      "All three take most of a year or more.",
      "Transformers are listed as the longest."
    ],
    "s": "https://www.crefc.org/common/Uploaded%20files/Learn/DataCenters-Eprimer_Final.pdf",
    "from": [
      "datacenter-ops-prep:su-01"
    ]
  },
  {
    "id": "su-02",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "A hall must be energized in week 96. Switchgear takes 60 weeks from order to delivery, then 10 weeks of installation and 6 weeks of commissioning. What is the latest week to place the order?",
    "o": [
      "Week 36",
      "Week 20",
      "Week 30",
      "Week 26"
    ],
    "a": [
      1
    ],
    "e": "Back-schedule from the need date: 96 − 6 (commissioning) − 10 (installation) − 60 (lead time) = week 20. Any slip after that comes out of the energization date unless a step is shortened. Here the lead time runs from placing the order to delivery. APICS defines lead time more broadly, from recognizing the need for an order to receiving the goods.",
    "w": [
      "That subtracts only the lead time, ignoring installation and commissioning.",
      "",
      "That subtracts lead time and commissioning but not installation.",
      "That subtracts lead time and installation but not commissioning."
    ],
    "s": "https://scm.ncsu.edu/scm-articles/article/lead-times-cycle-times",
    "from": [
      "datacenter-ops-prep:su-02"
    ]
  },
  {
    "id": "su-03",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "Spare rack PDUs are used at 6 a day on average; the supplier's lead time is 10 days; you keep 20 units of safety stock. What is the reorder point?",
    "o": [
      "60",
      "80",
      "26",
      "200"
    ],
    "a": [
      1
    ],
    "e": "Reorder point = demand during lead time + safety stock = 6 × 10 + 20 = 80. When stock falls to 80, order. Safety stock is extra inventory beyond what is needed to meet average demand during the lead time; it covers variation in demand or lead time.",
    "w": [
      "60 is demand during lead time without the safety stock.",
      "",
      "26 adds the daily demand to the safety stock instead of multiplying by lead time.",
      "200 multiplies lead time by safety stock, which has no meaning."
    ],
    "s": "https://scm.ncsu.edu/scm-articles/article/safety-stock",
    "from": [
      "datacenter-ops-prep:su-03"
    ]
  },
  {
    "id": "su-04",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "Annual demand is 250,000 units, each order costs $150 to place, and holding one unit for a year costs $12. What is the economic order quantity?",
    "o": [
      "1,250",
      "2,500",
      "5,000",
      "25,000"
    ],
    "a": [
      1
    ],
    "e": "EOQ = √(2DS ÷ H) = √(2 × 250,000 × 150 ÷ 12) = √6,250,000 = 2,500. That is 100 orders a year. At the EOQ, annual ordering cost (100 × $150 = $15,000) equals annual holding cost (2,500 ÷ 2 × $12 = $15,000). The model assumes steady demand, constant lead time, and a fixed cost per order.",
    "w": [
      "That is half the EOQ: the average inventory, not the order size.",
      "",
      "That doubles the EOQ.",
      "That is wrong by a factor of 10."
    ],
    "s": "https://ecampusontario.pressbooks.pub/fundamentalsopsmgmt/chapter/8-5-inventory-models-for-certain-demand-economic-order-quantity-eoq-model/",
    "from": [
      "datacenter-ops-prep:su-04"
    ]
  },
  {
    "id": "su-05",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "How many rules are in Incoterms 2020, and how are they split?",
    "o": [
      "13: all for sea transport",
      "11: seven for any mode of transport and four for sea and inland waterway",
      "11: all for any mode",
      "9: five for road and four for air"
    ],
    "a": [
      1
    ],
    "e": "Incoterms 2020 has 11 rules issued by the International Chamber of Commerce. Seven work for any mode: EXW, FCA, CPT, CIP, DAP, DPU, DDP. Four are for sea and inland waterway: FAS, FOB, CFR, CIF. DPU replaced the old DAT rule and requires the seller to unload.",
    "w": [
      "Incoterms 2020 has 11 rules, and they cover all modes, not only sea.",
      "",
      "FAS, FOB, CFR, and CIF are for sea and inland waterway only.",
      "Incoterms has no road-only or air-only rules."
    ],
    "s": "https://www.trade.gov/know-your-incoterms",
    "from": [
      "datacenter-ops-prep:su-05"
    ]
  },
  {
    "id": "su-06",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "A contract uses DAP Ashburn (Incoterms 2020). What does the Incoterm not decide?",
    "o": [
      "Where the seller delivers",
      "Who bears risk in transit",
      "When ownership (title) passes and how the buyer pays",
      "Who arranges the main carriage"
    ],
    "a": [
      2
    ],
    "e": "Incoterms define tasks, costs, and the point where risk passes between seller and buyer. They do not decide when title passes, the price, the method or timing of payment, or liability for nonconforming or late goods. The sales contract must cover those separately.",
    "w": [
      "DAP names the place of delivery.",
      "Risk passing is the core of every Incoterm.",
      "",
      "Under DAP the seller arranges carriage to the named place."
    ],
    "s": "https://www.trade.gov/know-your-incoterms",
    "from": [
      "datacenter-ops-prep:su-06"
    ]
  },
  {
    "id": "su-07",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "Under Incoterms 2020, which rule puts the most obligation on the seller, including import clearance and duties?",
    "o": [
      "EXW",
      "FCA",
      "DDP",
      "FOB"
    ],
    "a": [
      2
    ],
    "e": "DDP, delivered duty paid, has the seller deliver to the named place cleared for import, with duties paid. EXW, ex works, is the opposite: the buyer collects at the seller's premises and handles nearly everything.",
    "w": [
      "EXW puts the least obligation on the seller.",
      "FCA has the seller deliver to a carrier the buyer names; the buyer handles import.",
      "",
      "FOB is for sea transport; risk passes once the goods are on board at the port of shipment."
    ],
    "s": "https://www.trade.gov/know-your-incoterms",
    "from": [
      "datacenter-ops-prep:su-07"
    ]
  },
  {
    "id": "su-08",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "Which four characteristics set an item's NMFC freight class?",
    "o": [
      "Price, color, brand, and origin",
      "Density, handling, stowability, and liability",
      "Weight, distance, fuel, and season",
      "Pallet count, carrier, lane, and tariff"
    ],
    "a": [
      1
    ],
    "e": "NMFTA assigns each commodity a freight class from 50 to 500 based on four transportation characteristics: density, handling, stowability, and liability. Lower classes are usually dense, easy-to-handle freight and cost less per pound. Misclassified freight can be reclassified and rebilled.",
    "w": [
      "None of these are classification factors.",
      "",
      "Distance and fuel affect the rate, but not the class.",
      "These affect a quote, but the class comes from the commodity's characteristics."
    ],
    "s": "https://help.nmfta.org/hc/en-us/articles/38930897853851-Classification-FAQ-What-is-a-freight-class",
    "from": [
      "datacenter-ops-prep:su-08"
    ]
  },
  {
    "id": "su-09",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "You ship 3 pallets of spare parts to a site. Which mode fits best, and why?",
    "o": [
      "Full truckload, because it is always cheaper",
      "Less-than-truckload (LTL): several shippers share the trailer, and 1 to 6 pallets is the usual LTL range",
      "Ocean freight",
      "Parcel, because pallets ship as parcels"
    ],
    "a": [
      1
    ],
    "e": "NMFTA says shipments of one to six pallets are generally LTL. In full truckload, one trailer is contracted to a single shipper. LTL costs less for small loads but adds handling at terminals and usually more transit time.",
    "w": [
      "For 3 pallets you would pay for a whole trailer you do not fill.",
      "",
      "Ocean freight is for international moves, not a domestic site delivery.",
      "Parcel carriers handle boxes, not freight pallets."
    ],
    "s": "https://nmfta.org/ltl-vs-full-truckload-shipping-whats-the-difference/",
    "from": [
      "datacenter-ops-prep:su-09"
    ]
  },
  {
    "id": "su-10",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "A freight invoice includes liftgate, inside delivery, and residential delivery fees above the line-haul rate. What are these charges called?",
    "o": [
      "Accessorial charges",
      "Demurrage",
      "Duty",
      "Freight class"
    ],
    "a": [
      0
    ],
    "e": "Accessorial charges are fees for services beyond standard pickup and delivery, such as a liftgate, inside delivery, limited access, or appointments. They are a common source of overbilling: check them against what the site actually needed. Legrand's Logistics Analyst posting names accessorial analysis.",
    "w": [
      "",
      "Demurrage is a charge for a container staying at a marine terminal beyond free time.",
      "Duty is a tax on imports.",
      "Freight class is a classification, not a charge."
    ],
    "s": "https://odfl.com/us/en/resources/freight-knowledge/odfl-blog/what-your-accessorial-charges-mean.html",
    "from": [
      "datacenter-ops-prep:su-10"
    ]
  },
  {
    "id": "su-11",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "An imported container of busway sits at the port terminal past its free time, and the trucker then keeps the empty container for extra days. Which charges apply, per the Federal Maritime Commission?",
    "o": [
      "Detention at the terminal, then demurrage for the container",
      "Demurrage for time on the marine terminal, then detention for extended use of the container",
      "Only freight class surcharges",
      "Neither; free time never ends"
    ],
    "a": [
      1
    ],
    "e": "The FMC says demurrage accrues when a container exceeds free time on a marine terminal, and detention is charged for extended use of intermodal equipment. Its 2020 rule defines them by the asset that is the source of the charge, land or container.",
    "w": [
      "The two are reversed.",
      "",
      "Freight class applies to LTL pricing, not port charges.",
      "Free time is limited; that is why the charges exist."
    ],
    "s": "https://www.fmc.gov/detention-and-demurrage/",
    "from": [
      "datacenter-ops-prep:su-11"
    ]
  },
  {
    "id": "su-12",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "A US import of switchgear must be classified for duty. Which statement about the codes is correct?",
    "o": [
      "Every country uses the same 10-digit code",
      "The first 6 digits follow the international Harmonized System; the US adds digits to reach a 10-digit number",
      "The code is chosen by the carrier",
      "Codes apply only to exports"
    ],
    "a": [
      1
    ],
    "e": "The International Trade Administration says the US expands the Harmonized System's 6-digit level to a 10-digit number to classify imports and exports. Imports use the Harmonized Tariff Schedule; exports use Schedule B. The code sets the duty rate, so a wrong code changes landed cost.",
    "w": [
      "Only the first 6 digits are shared internationally.",
      "",
      "The importer is responsible for classification, not the carrier.",
      "Imports are classified in the HTS; exports use Schedule B."
    ],
    "s": "https://www.trade.gov/harmonized-system-hs-codes",
    "from": [
      "datacenter-ops-prep:su-12"
    ]
  },
  {
    "id": "su-13",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "q": "Which document is a carrier's receipt for freight and must list the shipper, consignee, origin, destination, and a description of the goods?",
    "o": [
      "Purchase order",
      "Bill of lading",
      "Commercial invoice",
      "Request for quotation"
    ],
    "a": [
      1
    ],
    "e": "Federal rules require every for-hire motor carrier to issue a receipt or bill of lading for property it accepts, showing the consignor, consignee, origin, destination, number of packages, and a description of the freight. Check it against the PO at receipt and note damage before signing.",
    "w": [
      "The buyer issues the PO to the supplier, not the carrier.",
      "",
      "The commercial invoice states the sale value for customs; it is not the carrier's receipt.",
      "An RFQ asks for prices."
    ],
    "s": "https://www.ecfr.gov/current/title-49/subtitle-B/chapter-III/subchapter-B/part-373/subpart-A/section-373.101",
    "from": [
      "datacenter-ops-prep:su-13"
    ]
  }
]);

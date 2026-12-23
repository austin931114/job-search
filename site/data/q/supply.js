// Quiz questions, primary topic Lead times, inventory, and logistics. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, imp (more, less or skip per role), q, x (exhibit), o (options), a (right option indexes), e (explanation),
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
    "imp": {
      "dc-capacity": "less"
    },
    "q": "A 2026 industry primer lists typical lead times for data center equipment. Which order, longest first, matches it?",
    "o": [
      "Generators (70 to 100 weeks), switchgear (52 to 70), transformers (40 to 52)",
      "Transformers (70 to 100 weeks), switchgear (52 to 70), generators (40 to 52)",
      "All three in under 12 weeks, so long-lead planning is not needed",
      "Switchgear (70 to 100 weeks), generators (52 to 70), transformers (40 to 52)"
    ],
    "a": [
      1
    ],
    "e": "The CRE Finance Council data center primer lists transformers at 70 to 100 weeks, switchgear at 52 to 70 weeks, generators at 40 to 52 weeks, and advanced cooling at 35 to 40 weeks. The primer gives no source for these ranges, and lead times change with the market, so quote them with their date.",
    "w": [
      "Generators are the shortest of the three in the primer, and transformers the longest.",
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
    "imp": {
      "dc-capacity": "more"
    },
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
    "imp": {
      "dc-capacity": "more"
    },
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
    "imp": {
      "dc-capacity": "less"
    },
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
    "imp": {
      "dc-capacity": "less"
    },
    "q": "How many rules are in Incoterms 2020, and how are they split?",
    "o": [
      "13: all of them written for sea and inland waterway transport",
      "11: seven for any mode and four for sea and inland waterway",
      "11: all of them for any mode of transport, including sea",
      "9: five for road transport and four for air transport only"
    ],
    "a": [
      1
    ],
    "e": "Incoterms 2020 has 11 rules issued by the International Chamber of Commerce. Seven work for any mode: EXW, FCA, CPT, CIP, DAP, DPU, DDP. Four are for sea and inland waterway: FAS, FOB, CFR, CIF. DPU replaced the old DAT rule and requires the seller to unload. Incoterms 2020 is still the current edition. In 2026 the ICC began the revision that will lead to Incoterms 2030, so always name the edition in a contract.",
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
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A contract uses DAP Ashburn (Incoterms 2020). What does the Incoterm not decide?",
    "o": [
      "Where the seller delivers the goods to the buyer",
      "Who bears the risk of loss or damage while in transit",
      "When title passes and how the buyer pays",
      "Who arranges and pays for the main carriage"
    ],
    "a": [
      2
    ],
    "e": "Incoterms define tasks, costs, and the point where risk passes between seller and buyer. They do not decide when title passes, the price, the method or timing of payment, or liability for nonconforming or late goods. The sales contract must cover those separately.",
    "w": [
      "DAP names the place of delivery.",
      "Risk passing is the core of every Incoterm.",
      "",
      "Under DAP the seller arranges and pays for carriage to the named place."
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
    "imp": {
      "dc-capacity": "more"
    },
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
    "imp": {
      "dc-capacity": "less"
    },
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
    "e": "NMFTA assigns each commodity a freight class from 50 to 500 based on four transportation characteristics: density, handling, stowability, and liability. Lower classes are usually dense, easy-to-handle freight and cost less per pound. Misclassified freight can be reclassified and rebilled. On July 19, 2025, NMFC Docket 2025-1 moved about 2,000 items to density-based classes on a new 13-step density scale, so check the current NMFC item before you quote a class.",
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
    "imp": {
      "dc-capacity": "more"
    },
    "q": "You ship 3 pallets of spare parts to a site. Which mode fits best, and why?",
    "o": [
      "Full truckload, because a whole trailer is always cheaper per pallet",
      "LTL, because 1 to 6 pallets usually ship less than truckload",
      "Ocean freight, because it has the lowest cost per pound",
      "Parcel, because pallets can ship as parcels at parcel rates"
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
    "imp": {
      "dc-capacity": "more"
    },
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
    "imp": {
      "dc-capacity": "less"
    },
    "q": "An imported container of busway sits at the port terminal past its free time, and the trucker then keeps the empty container for extra days. Which charges apply, per the Federal Maritime Commission?",
    "o": [
      "Detention for time on the marine terminal, then demurrage for the container",
      "Demurrage at the terminal, then detention for keeping the container",
      "Only freight class surcharges for the extra days at the port",
      "Neither, because free time at a terminal never runs out"
    ],
    "a": [
      1
    ],
    "e": "The FMC says demurrage accrues when a container exceeds free time on a marine terminal, and detention is charged for extended use of intermodal equipment. Its 2020 interpretive rule treats the two terms together: any charges, including per diem, for the use of marine terminal space (land) or shipping containers, not including freight charges.",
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
    "imp": {
      "dc-capacity": "less"
    },
    "q": "A US import of switchgear must be classified for duty. Which statement about the codes is correct?",
    "o": [
      "Every country uses the same 10-digit code for the same product",
      "The first 6 digits are international; the US adds 4 more",
      "The carrier chooses the code when it books the shipment",
      "The codes apply only to exports, not to imports into the US"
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
    "imp": {
      "dc-capacity": "less"
    },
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
    "e": "Federal rules require every for-hire, non-exempt motor carrier to issue a receipt or bill of lading for property tendered to it in interstate or foreign commerce, showing the consignor, consignee, origin, destination, number of packages, and a description of the freight. Check it against the PO at receipt and note damage before signing.",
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
  },
  {
    "id": "su-14",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "A board uses 2 connectors. The plan builds 150 boards in week 6. You have 60 connectors on hand that nothing else needs, and an order of 40 is due in week 5. The supplier's lead time is 2 weeks. What does MRP plan?",
    "o": [
      "200 connectors, with the order released in week 6",
      "200 connectors, with the order released in week 4",
      "240 connectors, with the order released in week 4",
      "300 connectors, with the order released in week 4"
    ],
    "a": [
      1
    ],
    "e": "Gross requirement: 150 boards × 2 = 300 connectors. Net requirement: 300 − 60 on hand − 40 scheduled receipt = 200. Offset by the 2-week lead time, the planned order of 200 is released in week 4, to arrive in week 6.",
    "w": [
      "Week 6 is when the parts are needed. The order must go out one lead time earlier, in week 4.",
      "",
      "240 subtracts only the 60 on hand. The 40 already due in week 5 is a scheduled receipt and counts too.",
      "300 is the gross requirement. MRP subtracts the stock on hand and the scheduled receipt first."
    ],
    "s": "https://ocw.mit.edu/courses/2-854-introduction-to-manufacturing-systems-fall-2016/4eec617bb52d64f4ea1bed6d9905bc00_MIT2_854F16_MatrialRequire.pdf",
    "from": [
      "supply-2026-12-23:su-14"
    ]
  },
  {
    "id": "su-15",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "q": "In an MRP record, what is a scheduled receipt?",
    "o": [
      "An order that MRP suggests but that no one has placed yet",
      "An order already placed with a supplier and due to arrive",
      "The stock counted on the shelf at the start of the planning week",
      "The date the production line will use the part"
    ],
    "a": [
      1
    ],
    "e": "A scheduled receipt is an open order, already released to a supplier or the shop, with a due date. MRP subtracts it, with the projected stock on hand, from the gross requirement to get the net requirement. A planned order is the system's suggestion, and becomes a scheduled receipt once it is released.",
    "w": [
      "That is a planned order. It becomes a scheduled receipt only once it is released as a real order.",
      "",
      "That is the stock on hand. A scheduled receipt has not arrived yet.",
      "That is the need date of the gross requirement."
    ],
    "s": "https://en.wikiversity.org/wiki/Materials_Requirements_Planning",
    "from": [
      "supply-2026-12-23:su-15"
    ]
  },
  {
    "id": "su-16",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Each week you send three LTL shipments on one lane, at about $450 each. A truckload on the same lane costs $1,000 and could carry all three if the first two wait a day or two. What is the trade-off?",
    "o": [
      "$1,350 a week saved, since the LTL shipments would stop",
      "$350 a week saved, but the first two loads arrive later",
      "No saving, because a truckload always costs more than LTL",
      "$350 a week saved, with delivery times exactly as before"
    ],
    "a": [
      1
    ],
    "e": "Three LTL shipments cost 3 × $450 = $1,350 a week. One truckload costs $1,000, so consolidation saves $350 a week, about $18,000 a year over 52 weeks. The price is service: the first two shipments wait for the third. Give each saving a dollar figure and a service risk.",
    "w": [
      "The truckload still costs $1,000, so the saving is $1,350 − $1,000 = $350 a week.",
      "",
      "Per shipment it does, but here one truckload replaces three LTL shipments that cost $1,350.",
      "The first two shipments wait for the third, so they arrive later. That is the cost of the saving."
    ],
    "s": "https://nmfta.org/ltl-vs-full-truckload-shipping-whats-the-difference/",
    "from": [
      "supply-2026-12-23:su-16"
    ]
  },
  {
    "id": "su-17",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "A lane's primary carrier in your routing guide now accepts only 70% of the loads you tender to it. What usually happens to the other 30%, and what should you do?",
    "o": [
      "They still ship on the primary carrier, at the same rate as before",
      "They go to backups or the spot market, so rebid the lane",
      "They are cancelled, so cut the volume you plan to ship",
      "Nothing changes, since 70% is above the usual standard"
    ],
    "a": [
      1
    ],
    "e": "When the primary carrier rejects a tender, the load goes to the next carrier in the routing guide and, if none accepts, to the spot market, usually at a higher price. A low primary acceptance rate is a sign to rebid the lane or change the primary carrier. One large broker calls 90% primary acceptance the industry standard.",
    "w": [
      "A rejected tender is not carried by that carrier. The load must find another truck.",
      "",
      "The loads still need to move. They go down the routing guide, usually at a higher cost.",
      "One large broker calls 90% the industry standard for primary acceptance, so 70% is low."
    ],
    "s": "https://rxo.com/resources/shipper/freight-routing-guide/",
    "from": [
      "supply-2026-12-23:su-17"
    ]
  },
  {
    "id": "su-18",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "In your rolling delivery forecast, a rack order is on the vendor's books, but the vendor has not yet confirmed a ship date. How do you classify the gap?",
    "o": [
      "A shortage with no supply",
      "A late ETA",
      "A missing confirmation",
      "A quantity mismatch"
    ],
    "a": [
      2
    ],
    "e": "The four kinds of supply gap in a logistics planning posting are no supply, late ETA, quantity mismatch and missing confirmation. An order the vendor has not confirmed is a missing confirmation: ask the vendor's logistics team for a ship date, and escalate it if it is overdue.",
    "w": [
      "There is supply: the order exists. What is missing is the vendor's confirmed date.",
      "There is no ETA yet that could be late. The ship date has not been confirmed.",
      "",
      "Nothing says the quantity differs from the demand."
    ],
    "s": "https://careers.nebius.com/job?gh_jid=5032878101",
    "from": [
      "supply-2026-12-23:su-18"
    ]
  },
  {
    "id": "su-19",
    "t": "supply",
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "q": "Each week you compare last week's delivery forecast with what arrived. What is the main purpose of the comparison?",
    "o": [
      "To score the forecast, so the number can go in a monthly report",
      "To find which vendor to blame for each late delivery",
      "To record the cause of each miss and fix the ones that repeat",
      "To replace the forecast with the actual arrivals each week"
    ],
    "a": [
      2
    ],
    "e": "A logistics planning posting asks the planner to compare the forecast with actual arrivals and record the root causes. Causes that repeat, such as customs holds, late vendor ship dates or wrong quantities, point to the fix: earlier customs papers, an earlier confirmation, or a check of the order quantity.",
    "w": [
      "A score alone does not improve the next forecast. The causes of the misses do.",
      "The aim is to fix the process, and many causes are not the vendor's, such as customs holds or wrong quantities.",
      "",
      "Actual arrivals tell you about the past. The forecast is still needed for the weeks ahead."
    ],
    "s": "https://careers.nebius.com/job?gh_jid=5032878101",
    "from": [
      "supply-2026-12-23:su-19"
    ]
  }
]);

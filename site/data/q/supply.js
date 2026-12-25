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
    "q": "Your hall needs a transformer. A primer of early 2026 lists lead times of 70 to 100 weeks, and a guide of August 2026 says 68 to 113 for pad-mounted ones. What goes into your plan?",
    "o": [
      "113 weeks, the longest published number, so that nothing can go wrong",
      "The date that the factory confirms for this unit, plus a buffer, checked again every week",
      "About 88 weeks, the middle of the two ranges",
      "68 weeks, because the supplier will hurry for a good customer"
    ],
    "a": [
      1
    ],
    "e": "Published ranges move with the market, and they don't know your unit. They tell you one thing: ask early. With 113 weeks for delivery, 10 for installation and 6 for commissioning, the order goes out two and a half years before the hall must run. Then get the date in writing, add a buffer for approvals and shipping, and check it every week. The two ranges are from the CRE Finance Council, whose primer gives no source for its range, and from Cushman & Wakefield, as CRE Daily reported on August 27, 2026.",
    "w": [
      "The longest published number is no promise. Your unit can still take longer.",
      "",
      "The middle of two published ranges says nothing about your unit.",
      "Nobody has promised to hurry. A plan needs a date that the factory has confirmed."
    ],
    "s": "https://www.credaily.com/briefs/data-center-construction-costs-jump-21-since-2024/",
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
    "s": "https://scm.ncsu.edu/scm-articles/article/safety-stock-analysis-inventory-management-models-a-tutorial",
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
    "e": "NMFTA assigns each commodity a freight class from 50 to 500 based on four transportation characteristics: density, handling, stowability, and liability. Lower classes are usually dense, easy-to-handle freight and cost less per pound. Misclassified freight can be reclassified and rebilled. On July 19, 2025, NMFC Docket 2025-1 moved about 2,000 items to density-based classes on a new 13-step density scale. Updates in December 2025, May 2026 and December 2026 moved more items, so check the current NMFC item before you quote a class.",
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
    "e": "The International Trade Administration says the US expands the Harmonized System's 6-digit level to a 10-digit number to classify imports and exports. Imports use the Harmonized Tariff Schedule; exports use Schedule B. The code sets the normal duty, so a wrong code changes landed cost. The extra duties of 2025 and 2026 also depend on the country of origin.",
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
  },
  {
    "id": "su-20",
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
    "q": "Demand averages 30 a day with a standard deviation of 8 a day. The lead time is a fixed 16 days. What safety stock gives a 95% cycle service level (z = 1.65)?",
    "o": [
      "About 53 units",
      "About 211 units",
      "About 13 units",
      "About 480 units"
    ],
    "a": [
      0
    ],
    "e": "Safety stock = z × σd × √L = 1.65 × 8 × √16 = 1.65 × 8 × 4 = 52.8, so about 53. The reorder point is 30 × 16 + 53 = 533. If the spread that you are given is already for the whole lead time, do not multiply by √L again.",
    "w": [
      "",
      "That uses L instead of √L: 1.65 × 8 × 16. The spread over the lead time grows with the square root of its length.",
      "That leaves out the lead time and uses z × σd ÷ 1: about 13 covers only one day.",
      "That is the average demand over the lead time, 30 × 16, not the safety stock."
    ],
    "s": "https://scm.ncsu.edu/scm-articles/article/safety-stock-analysis-inventory-management-models-a-tutorial",
    "from": [
      "supply-gaps-2026-12-23:su-20",
      "pm-prep:cost-10"
    ]
  },
  {
    "id": "su-21",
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
    "q": "Demand averages 100 a day (σ 20 a day). The lead time averages 4 days with a standard deviation of 2 days. Which change cuts safety stock the most?",
    "o": [
      "Halving the day-to-day spread of demand",
      "Making the supplier ship far more steadily",
      "Raising the service level from 95% up to 99%",
      "Ordering twice as often in smaller lots"
    ],
    "a": [
      1
    ],
    "e": "The spread over the lead time is √(L × σd² + d² × σL²) = √(4 × 400 + 10,000 × 4) = √41,600. The lead time term, 40,000, dwarfs the demand term, 1,600, so a steadier supplier cuts safety stock far more than steadier demand.",
    "w": [
      "Halving σd cuts the demand term from 1,600 to 400, which barely moves √41,600.",
      "",
      "A higher service level raises safety stock; it does not cut it.",
      "Smaller, more frequent orders cut cycle stock, not the safety stock that covers the lead time."
    ],
    "s": "https://web.stanford.edu/class/msande262/coursework/LectureNotes_14April2004.pdf",
    "from": [
      "supply-gaps-2026-12-23:su-21"
    ]
  },
  {
    "id": "su-22",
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
    "q": "What does a 95% cycle service level mean?",
    "o": [
      "95% of all units ordered are shipped from stock",
      "In 95% of cycles, stock does not run out before the order arrives",
      "Stock is checked against the records 95% of the time",
      "The supplier delivers on time in 95% of all of the replenishment cycles"
    ],
    "a": [
      1
    ],
    "e": "Cycle service level is the probability of not running out during a replenishment cycle. The share of demand filled from stock is a different measure, the fill rate, and the same stock gives different numbers on the two.",
    "w": [
      "That describes the fill rate, the share of demand met from stock on hand.",
      "",
      "That is about record accuracy, which cycle counting checks.",
      "Supplier on-time delivery is a supplier measure, not your service level."
    ],
    "s": "https://courses.edx.org/asset-v1:MITx+CTL.SC1x_2+1T2016+type@asset+block/SC1x_KeyConceptDocument_v5_1_Complete.pdf",
    "from": [
      "supply-gaps-2026-12-23:su-22"
    ]
  },
  {
    "id": "su-23",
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
    "q": "You raise an item from a 95% to a 99% cycle service level, so z goes from 1.65 to 2.33. What happens to safety stock?",
    "o": [
      "It rises by about 4%",
      "It rises by about 41%",
      "It stays the same",
      "It exactly doubles in size"
    ],
    "a": [
      1
    ],
    "e": "Safety stock is proportional to z, so it rises by 2.33 ÷ 1.65 = 1.41, about 41%. The last few percent of service cost the most stock, so keep 99% for items whose stockout stops a line or a customer.",
    "w": [
      "4% is the change in the service level, not in the stock it needs.",
      "",
      "Safety stock = z × σ, so a higher z always means more stock.",
      "It would double only if z doubled, from 1.65 to 3.30."
    ],
    "s": "https://scm.ncsu.edu/scm-articles/article/safety-stock-analysis-inventory-management-models-a-tutorial",
    "from": [
      "supply-gaps-2026-12-23:su-23"
    ]
  },
  {
    "id": "su-24",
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
    "q": "Last week's forecast was 200 and actual demand was 240. With exponential smoothing at α = 0.2, what is the next forecast?",
    "o": [
      "208",
      "232",
      "240",
      "220"
    ],
    "a": [
      0
    ],
    "e": "New forecast = α × actual + (1 − α) × old forecast = 0.2 × 240 + 0.8 × 200 = 48 + 160 = 208. A small α moves the forecast only part of the way toward the latest actual.",
    "w": [
      "",
      "That puts the 0.8 on the actual: 0.8 × 240 + 0.2 × 200. α = 0.2 weights the newest actual by 0.2.",
      "That is the naive forecast, last actual only, which is α = 1.",
      "That is the plain average of 200 and 240, which is α = 0.5."
    ],
    "s": "https://www.itl.nist.gov/div898/handbook/pmc/section4/pmc431.htm",
    "from": [
      "supply-gaps-2026-12-23:su-24"
    ]
  },
  {
    "id": "su-25",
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
    "q": "Over 10 weeks, the errors (actual minus forecast) add up to +60 and the MAD is 10. What does the tracking signal say?",
    "o": [
      "It is 0.6, so the forecast is fine",
      "It is 6, so the forecast runs too low",
      "It is 6, so the forecast runs too high",
      "It is 600, so the data has an error"
    ],
    "a": [
      1
    ],
    "e": "Tracking signal = sum of errors ÷ MAD = 60 ÷ 10 = 6, outside the usual −4 to 4. With error = actual − forecast, a positive sum means actuals keep beating the forecast, so it is biased low.",
    "w": [
      "60 ÷ 10 is 6, not 0.6.",
      "",
      "With error defined as actual − forecast, a positive sum means the forecast is too low, not too high.",
      "The signal divides the sum by the MAD, it does not multiply."
    ],
    "s": "https://scm.ncsu.edu/scm-articles/article/measuring-forecast-accuracy-approaches-to-forecasting-a-tutorial",
    "from": [
      "supply-gaps-2026-12-23:su-25"
    ]
  },
  {
    "id": "su-26",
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
    "q": "Many of your items have weeks with zero demand. Which error measure still works across all of them?",
    "o": [
      "MAPE, the average of each week's percentage error",
      "Weighted MAPE, total absolute error ÷ total actual",
      "The bias, the average of the errors with their signs",
      "The largest single error seen in any week"
    ],
    "a": [
      1
    ],
    "e": "Weighted MAPE divides the total absolute error by the total actual demand, so a zero week does not break it and big items count most. Plain MAPE divides by each week's actual and is undefined at zero.",
    "w": [
      "MAPE divides by the actual, so a zero week makes it undefined and small weeks make it extreme.",
      "",
      "Bias shows the direction, but errors of opposite sign cancel, so it hides the size.",
      "One largest error says nothing about typical accuracy."
    ],
    "s": "https://help.sap.com/doc/f34f13519204438c95bf0631a85ac4da/1908/en-US/89eed15489e16374e10000000a44538d.html",
    "from": [
      "supply-gaps-2026-12-23:su-26"
    ]
  },
  {
    "id": "su-27",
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
    "q": "At what level should you measure forecast accuracy for replenishment decisions?",
    "o": [
      "The total for the whole company each year",
      "Each item at each location, in the period you order",
      "Each product family for each month",
      "Whatever level of detail gives the best-looking number"
    ],
    "a": [
      1
    ],
    "e": "Measure at the level of the decision. Replenishment orders an item for a location, so measure there. Family-month accuracy fits S&OP and capacity, and it usually looks better because errors partly cancel when you add items up.",
    "w": [
      "A company total hides the item errors that cause stockouts and excess.",
      "",
      "Family by month suits S&OP, not the order for one item at one site.",
      "Choosing the level that flatters the number hides the errors that matter."
    ],
    "s": "https://courses.edx.org/asset-v1:MITx+CTL.SC1x_2+1T2016+type@asset+block/SC1x_KeyConceptDocument_v5_1_Complete.pdf",
    "from": [
      "supply-gaps-2026-12-23:su-27"
    ]
  },
  {
    "id": "su-28",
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
    "q": "In S&OP, which step reconciles the demand and supply plans with the financial targets?",
    "o": [
      "The demand review with sales and marketing",
      "The supply review with operations",
      "The financial review, or pre-S&OP meeting",
      "The weekly MRP run"
    ],
    "a": [
      2
    ],
    "e": "The financial review, often called the pre-S&OP meeting, puts money on the consensus demand and supply plans and prepares options for the gaps. The executive meeting then decides and approves one plan.",
    "w": [
      "The demand review produces the consensus forecast.",
      "The supply review checks whether the business can meet the demand and lists the gaps.",
      "",
      "MRP plans orders for parts; it is not a step of S&OP."
    ],
    "s": "https://docs.oracle.com/cd/E18727_01/doc.121/e10533/T506362T506365.htm",
    "from": [
      "supply-gaps-2026-12-23:su-28"
    ]
  },
  {
    "id": "su-29",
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
    "q": "A case says a distribution center shipped 9,000 orders a day at peak. Why ask whether that is orders received or orders shipped?",
    "o": [
      "Shipped orders stop at capacity and can hide real demand",
      "Orders received are always far lower than the orders shipped",
      "The two are always the same number in practice",
      "Only the finance team uses orders received"
    ],
    "a": [
      0
    ],
    "e": "A site cannot ship more than it can handle, so shipped orders stop at its capacity and the rest becomes backlog or lost sales. Orders received show the real gap. Saying what the data cannot show is one of the things panels say candidates miss.",
    "w": [
      "",
      "Received can be higher than shipped when the site is full; the gap is the backlog.",
      "They differ exactly when the site is over capacity, which is the case being asked about.",
      "Planners use received orders to size capacity; it is not a finance-only number."
    ],
    "s": "https://courses.edx.org/asset-v1:MITx+CTL.SC1x_2+1T2016+type@asset+block/SC1x_KeyConceptDocument_v5_1_Complete.pdf",
    "from": [
      "supply-gaps-2026-12-23:su-29"
    ]
  },
  {
    "id": "su-30",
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
    "q": "A site is short 500 orders a day for 50 peak days. A third shift costs $1.20 more per order; an outside warehouse $3.00 more. What is the third shift's yearly extra cost?",
    "o": [
      "$30,000",
      "$75,000",
      "$600",
      "$25,000"
    ],
    "a": [
      0
    ],
    "e": "500 × 50 = 25,000 orders a year. At $1.20 more each, the third shift adds $30,000; the outside warehouse would add $75,000, plus any extra transit time.",
    "w": [
      "",
      "That is the outside warehouse: 25,000 × $3.00.",
      "That is one day of the third shift: 500 × $1.20.",
      "That is the number of orders, 25,000, not dollars."
    ],
    "s": "https://courses.edx.org/asset-v1:MITx+CTL.SC1x_2+1T2016+type@asset+block/SC1x_KeyConceptDocument_v5_1_Complete.pdf",
    "from": [
      "supply-gaps-2026-12-23:su-30"
    ]
  },
  {
    "id": "su-31",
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
    "q": "Which planner KPI shows most directly whether suppliers deliver when they promised?",
    "o": [
      "Inventory turns",
      "Supplier on-time delivery to the confirmed date",
      "Forecast accuracy",
      "Excess and obsolete stock as a share of all stock"
    ],
    "a": [
      1
    ],
    "e": "Supplier on-time delivery counts the lines received by the confirmed date out of all lines due. Agree whether the confirmed or the requested date counts, and watch past-due orders by age beside it.",
    "w": [
      "Turns measure how fast stock moves, not supplier timing.",
      "",
      "Forecast accuracy measures demand, not supply.",
      "Excess stock comes mostly from forecast bias and early orders."
    ],
    "s": "https://www.mty.ascm.org/s/CPIM-8-ECM.pdf",
    "from": [
      "supply-gaps-2026-12-23:su-31"
    ]
  },
  {
    "id": "su-32",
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
    "q": "Cost of goods sold is $18 million a year and average inventory at cost is $3 million. What are the turns and the days of supply?",
    "o": [
      "6 turns, about 61 days",
      "3 turns, about 122 days",
      "6 turns, about 30 days",
      "0.17 turns, about 2,190 days"
    ],
    "a": [
      0
    ],
    "e": "Turns = cost of goods sold ÷ average inventory = 18 ÷ 3 = 6. Days of supply = 365 ÷ 6 = about 61.",
    "w": [
      "",
      "That divides by $6 million. 18 ÷ 3 is 6 turns.",
      "The turns are right, but 365 ÷ 6 is about 61 days, not 30.",
      "That divides inventory by cost of goods sold, upside down."
    ],
    "s": "https://openstax.org/books/principles-financial-accounting/pages/10-5-examine-the-efficiency-of-inventory-management-using-financial-ratios",
    "from": [
      "supply-gaps-2026-12-23:su-32"
    ]
  },
  {
    "id": "su-33",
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
    "q": "A spare part is used in 3 of 52 weeks, 1 or 2 units each time. Why is safety stock = z × σ × √L a poor guide for it?",
    "o": [
      "The formula only works for items that cost under $100",
      "It assumes steady demand, which this item lacks",
      "Spare parts never need any safety stock",
      "The lead time is always zero for spares"
    ],
    "a": [
      1
    ],
    "e": "The formula treats demand as steady and roughly normal. Lumpy demand, mostly zeros, breaks that. Forecast the size and the gap separately, as Croston's method does, and for a critical spare decide from the cost of being without it.",
    "w": [
      "Price has nothing to do with whether the formula fits.",
      "",
      "A critical spare may need stock precisely because it is rare and slow to get.",
      "Spares have lead times like any other part, often long ones."
    ],
    "s": "https://otexts.com/fpp3/practical.html#sec-counts",
    "from": [
      "supply-gaps-2026-12-23:su-33"
    ]
  },
  {
    "id": "su-34",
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
    "q": "A new warehouse will ship 4,800 order lines a day. A picker does about 80 lines an hour on an 8-hour shift. How many pickers on one shift, before breaks and absence?",
    "o": [
      "6",
      "8",
      "60",
      "7"
    ],
    "a": [
      1
    ],
    "e": "4,800 ÷ 80 = 60 picker hours. 60 ÷ 8 = 7.5, rounded up to 8 pickers.",
    "w": [
      "6 pickers give only 48 hours, 3,840 lines.",
      "",
      "60 is the picker hours, not the people.",
      "7.5 rounds up, not down: 7 pickers give only 56 hours."
    ],
    "s": "https://courses.edx.org/asset-v1:MITx+CTL.SC1x_2+1T2016+type@asset+block/SC1x_KeyConceptDocument_v5_1_Complete.pdf",
    "from": [
      "supply-gaps-2026-12-23:su-34"
    ]
  },
  {
    "id": "su-35",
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
    "q": "A full trailer of packaged goods moves every week from Los Angeles to Chicago, and it can arrive a day later than a truck would. Which mode is most likely to cut cost?",
    "o": [
      "Intermodal rail with a truck at each end",
      "Air freight on a regular weekly schedule",
      "LTL, split into several smaller shipments",
      "Parcel, with the goods packed in boxes"
    ],
    "a": [
      0
    ],
    "e": "Intermodal moves the container or trailer by rail for the long haul, with drayage at each end. It suits long, dense lanes such as Los Angeles to Chicago, is generally not competitive under about 500 miles, and takes about a day longer than a truck.",
    "w": [
      "",
      "Air costs far more and is for freight where waiting costs more than the freight.",
      "Splitting a full trailer into LTL shipments adds handling and costs more per pound.",
      "A trailer's worth of goods in parcels would cost far more and take more handling."
    ],
    "s": "https://freightwaves.com/news/what-is-rail-intermodal",
    "from": [
      "supply-gaps-2026-12-23:su-35"
    ]
  },
  {
    "id": "su-36",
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
    "q": "A pallet is 48 × 40 × 48 inches and weighs 700 pounds. On the 2025 density scale, what is its freight class?",
    "o": [
      "Class 85",
      "Class 92.5",
      "Class 70",
      "Class 100"
    ],
    "a": [
      0
    ],
    "e": "Cubic feet = 48 × 40 × 48 ÷ 1,728 = 53.3. Density = 700 ÷ 53.3 = 13.1 pounds per cubic foot, which falls in 12 to under 15: class 85.",
    "w": [
      "",
      "Class 92.5 is for 10 to under 12 pounds per cubic foot; this pallet is 13.1.",
      "Class 70 needs 15 to under 22.5 pounds per cubic foot.",
      "Class 100 is for 8 to under 10 pounds per cubic foot."
    ],
    "s": "https://www.odfl.com/us/en/resources/freight-knowledge/odfl-blog/nmfc-class-changes.html",
    "from": [
      "supply-gaps-2026-12-23:su-36"
    ]
  },
  {
    "id": "su-37",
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
    "q": "The base linehaul is $1,000, your discount is 60%, and the carrier applies a 30% fuel surcharge to the net linehaul after the discount. What do you pay before accessorials?",
    "o": [
      "$520",
      "$700",
      "$430",
      "$1,300"
    ],
    "a": [
      0
    ],
    "e": "Net linehaul = $1,000 × (1 − 0.60) = $400. Fuel = 30% × $400 = $120. Total $520. Check which amount your carrier's tariff applies the surcharge to.",
    "w": [
      "",
      "That puts the 30% on the $1,000 before the discount: $400 + $300.",
      "That adds only 30 dollars, not 30% of the net linehaul.",
      "That ignores the discount and adds fuel to the full $1,000."
    ],
    "s": "https://www.oakh.com/page/fuelsurchargesched",
    "from": [
      "supply-gaps-2026-12-23:su-37"
    ]
  },
  {
    "id": "su-38",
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
    "q": "One carrier quotes per pound with a minimum charge; another quotes per pallet with fuel included. How do you find which is cheaper for you?",
    "o": [
      "Pick the quote with the lower minimum charge",
      "Re-rate a sample of your own shipments with each",
      "Compare the per-pound and per-pallet prices directly",
      "Pick the carrier with the larger discount"
    ],
    "a": [
      1
    ],
    "e": "Quotes of different shapes can only be compared on your own freight. Re-rate a sample of real shipments on the lane with each quote, including minimums, fuel and the accessorials you use, and compare the totals.",
    "w": [
      "The minimum matters only for small shipments; it does not show the total.",
      "",
      "The units differ, so the numbers cannot be compared without your weights and pallet counts.",
      "Discounts come off different base rates, so a larger discount can still cost more."
    ],
    "s": "https://www.oakh.com/page/fuelsurchargesched",
    "from": [
      "supply-gaps-2026-12-23:su-38"
    ]
  },
  {
    "id": "su-39",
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
    "q": "An overseas part costs $40.00. Freight is $4.00 a unit, duty is 5% of the product price, and broker fees are $0.40 a unit. What is the landed cost per unit?",
    "o": [
      "$44.00",
      "$46.40",
      "$46.60",
      "$42.40"
    ],
    "a": [
      1
    ],
    "e": "$40.00 + $4.00 freight + $2.00 duty (5% of $40) + $0.40 fees = $46.40. Call it estimated, because tariffs and fees can change.",
    "w": [
      "That leaves out the duty and the fees.",
      "",
      "That charges duty on price plus freight, 5% of $44. Here duty is on the product price, as in the US.",
      "That leaves out the freight."
    ],
    "s": "https://www.trade.gov/determine-total-export-price",
    "from": [
      "supply-gaps-2026-12-23:su-39"
    ]
  },
  {
    "id": "su-40",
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
    "q": "An order was ready to ship on time and was picked up on time, but took 4 days on a lane with a 2-day transit standard. Where do you look first?",
    "o": [
      "The carrier's transit time on that lane",
      "The warehouse's picking and packing time",
      "The order entry time in customer service",
      "The pickup appointment time at the dock"
    ],
    "a": [
      0
    ],
    "e": "Split the time into parts: ready on time and picked up on time clear the warehouse and the pickup. Four days in transit against a 2-day standard points to the carrier's transit on that lane.",
    "w": [
      "",
      "The order was ready on time, so the warehouse did its part.",
      "Order entry comes before ready to ship, which was on time.",
      "Pickup was on time, so the appointment was met."
    ],
    "s": "https://help.sap.com/doc/sap-business-network-x12-qm214-4010-inbound/cloud/en-US/SAP%20Business%20Network%20X12%20QM214%204010%20Inbound.pdf",
    "from": [
      "supply-gaps-2026-12-23:su-40"
    ]
  },
  {
    "id": "su-41",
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
    "q": "Shipment records show PRO \"123-456-789\"; the carrier invoice shows \"123456789\". What is the best first step to match them?",
    "o": [
      "Match on the invoice amount instead",
      "Clean both keys to one format, then match",
      "Match only rows where the text is identical",
      "Ask the carrier to send a new invoice file"
    ],
    "a": [
      1
    ],
    "e": "Store keys as text and remove spaces and dashes on both sides, then match on the PRO number, then the bill of lading, then date, lane and weight. Count matched and unmatched rows on both sides.",
    "w": [
      "Amounts are what you are checking; they cannot be the key.",
      "",
      "Exact text matching would miss this pair and many like it.",
      "The data already holds the match; cleaning the keys is faster than waiting."
    ],
    "s": "https://help.sap.com/doc/sap-business-network-x12-qm214-4010-inbound/cloud/en-US/SAP%20Business%20Network%20X12%20QM214%204010%20Inbound.pdf",
    "from": [
      "supply-gaps-2026-12-23:su-41"
    ]
  },
  {
    "id": "su-42",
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
    "q": "Carrier A charges $1,000 a load and accepts 95% of tenders. Carrier B charges $950 and accepts 70%. Rejected loads go to spot at $1,400. With spot as the only backup, which primary costs less per load?",
    "o": [
      "B, at $950 a load",
      "A, at about $1,020 a load",
      "B, at about $1,085 a load",
      "They cost the same"
    ],
    "a": [
      1
    ],
    "e": "A: 0.95 × $1,000 + 0.05 × $1,400 = $1,020. B: 0.70 × $950 + 0.30 × $1,400 = $1,085. The cheaper rate loses once rejections go to spot.",
    "w": [
      "$950 ignores the 30% of loads that B rejects and that go to spot at $1,400.",
      "",
      "$1,085 is B's expected cost, which is higher than A's.",
      "The expected costs differ by $65 a load."
    ],
    "s": "https://rxo.com/resources/shipper/freight-routing-guide/",
    "from": [
      "supply-gaps-2026-12-23:su-42"
    ]
  },
  {
    "id": "su-43",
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
    "q": "A part arrives by ocean on day 20; the line runs out on day 12. A stopped line costs $25,000 a day. Air for the whole order costs $8,000 more. What is the best move?",
    "o": [
      "Wait for the ship, since air costs $8,000",
      "Fly enough to cover the 8-day gap",
      "Fly the whole order by air at once",
      "Stop the line and wait for the ship"
    ],
    "a": [
      1
    ],
    "e": "The gap is 8 days, worth $200,000 of stopped line, far more than the premium. Cheapest is to fly only the quantity that covers the gap and leave the rest on the ship.",
    "w": [
      "$8,000 is small against $200,000 of lost production.",
      "",
      "Flying everything works but costs more than flying only what covers the gap.",
      "A stopped line costs $25,000 a day, far more than expediting."
    ],
    "s": "https://www.mty.ascm.org/s/CPIM-8-ECM.pdf",
    "from": [
      "supply-gaps-2026-12-23:su-43"
    ]
  },
  {
    "id": "su-44",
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
    "q": "Your 3PL's storage agreement caps its liability at $0.50 a pound. You will store servers worth about $200 a pound. What should you do?",
    "o": [
      "Nothing, since a warehouse must pay full value",
      "Ask for a higher limit in writing, or insure",
      "Rely on the carrier's liability for the stored goods",
      "Store the servers without telling the 3PL their value"
    ],
    "a": [
      1
    ],
    "e": "A warehouse may cap its liability in the receipt or storage agreement (UCC 7-204). On a written request it can raise the limit, usually at a higher rate; otherwise insure the gap.",
    "w": [
      "A warehouse may limit its liability by agreement, so full value is not owed.",
      "",
      "Carrier liability covers goods in transit, not goods in storage.",
      "Hiding the value leaves the cap in place and the risk with you."
    ],
    "s": "https://www.law.cornell.edu/ucc/7/7-204",
    "from": [
      "supply-gaps-2026-12-23:su-44"
    ]
  },
  {
    "id": "su-45",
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
    "q": "Under US law, what is the shortest period a motor carrier may allow for filing a loss or damage claim?",
    "o": [
      "120 days",
      "9 months",
      "2 years",
      "6 months"
    ],
    "a": [
      1
    ],
    "e": "49 U.S.C. 14706 bars carriers from allowing less than 9 months to file a claim, and less than 2 years to sue after a claim is disallowed. Note damage on the delivery receipt and file in writing.",
    "w": [
      "Carriers may not set a period that short.",
      "",
      "Two years is the minimum period for a lawsuit after the claim is disallowed, not for the claim.",
      "Carriers may not set a period that short."
    ],
    "s": "https://www.law.cornell.edu/uscode/text/49/14706",
    "from": [
      "supply-gaps-2026-12-23:su-45"
    ]
  },
  {
    "id": "su-46",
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
    "q": "Total freight spend fell 8% this year. What best shows whether your changes saved money?",
    "o": [
      "The 8% fall in total freight spend this year",
      "Cost per cwt on the same lanes, fuel apart",
      "The number of carriers you now use on each lane",
      "The share of loads that now move as truckload"
    ],
    "a": [
      1
    ],
    "e": "Total spend moves with volume and fuel prices. Cost per hundredweight on the same lanes before and after, with the fuel surcharge apart, shows what your changes did, as long as shipment sizes stayed about the same; if they changed, re-rate this year's shipments at last year's rates.",
    "w": [
      "A fall in volume or diesel prices can cut total spend with no saving at all.",
      "",
      "Fewer carriers can be cheaper or dearer; the count is not a cost.",
      "More truckload may save money, but the share alone does not show it."
    ],
    "s": "https://www.eia.gov/ask/faq.php?id=2&t=9",
    "from": [
      "supply-gaps-2026-12-23:su-46"
    ]
  },
  {
    "id": "su-47",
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
    "q": "You have parts on the shelf that cost $100 each. A dealer pays $60 today. In six months you might get $65. Keeping one part costs $2 a month. What is best?",
    "o": [
      "Wait, because $65 is more than $60",
      "Sell them today for $60",
      "Keep them, because both prices are below $100",
      "Sell half today and half in six months"
    ],
    "a": [
      1
    ],
    "e": "Waiting brings $65 less 6 × $2, so $53. That is less than $60. The $100 are gone, whatever you do.",
    "w": [
      "Six months on the shelf cost $12, so only $53 are left. And the $65 are not sure.",
      "",
      "The $100 were paid long ago. Keeping the parts doesn't bring them back.",
      "Each part that waits brings $53 in place of $60, so half of them lose money."
    ],
    "s": "https://quickbooks.intuit.com/r/growing-complex-businesses/carrying-costs/",
    "from": [
      "plan-review-2026-12-24:su-47"
    ]
  },
  {
    "id": "su-48",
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
    "q": "Which cost doesn't count when you decide what to do with old stock?",
    "o": [
      "The rent for the space until it is sold",
      "The freight to the buyer",
      "The insurance for the next six months",
      "The price that you paid for it"
    ],
    "a": [
      3
    ],
    "e": "The price was paid, whatever you decide now. Only costs that are still to come can be different from one choice to the other.",
    "w": [
      "You save this rent if you sell today, so it counts.",
      "You pay it only if you sell, so it counts.",
      "You save it if you sell today, so it counts.",
      ""
    ],
    "s": "https://quickbooks.intuit.com/r/growing-complex-businesses/carrying-costs/",
    "from": [
      "plan-review-2026-12-24:su-48"
    ]
  },
  {
    "id": "su-49",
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
    "q": "1,200 pieces are on the shelf, and you use 100 a month. You want to keep enough for four months. How many are too many?",
    "o": [
      "800",
      "400",
      "1,000",
      "1,100"
    ],
    "a": [
      0
    ],
    "e": "Four months are 4 × 100 = 400 pieces. 1,200 − 400 = 800.",
    "w": [
      "",
      "That is what you want to keep.",
      "That would leave enough for two months only.",
      "That would leave enough for one month only."
    ],
    "s": "https://www.shopify.com/retail/obsolete-inventory",
    "from": [
      "plan-review-2026-12-24:su-49"
    ]
  },
  {
    "id": "su-50",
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
    "q": "You hold parts worth $500,000 that nobody uses. Keeping stock costs 24% of its value in a year. What do these parts cost you in six months?",
    "o": [
      "$120,000",
      "$10,000",
      "$60,000",
      "$20,000"
    ],
    "a": [
      2
    ],
    "e": "24% of $500,000 is $120,000 for a year, and half of that for six months. It is money for space, insurance, money that is tied up, and parts that lose their value.",
    "w": [
      "That is a whole year.",
      "That is one month.",
      "",
      "That is two months."
    ],
    "s": "https://quickbooks.intuit.com/r/growing-complex-businesses/carrying-costs/",
    "from": [
      "plan-review-2026-12-24:su-50"
    ]
  },
  {
    "id": "su-51",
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
    "q": "A product changes, and an old part isn't needed for it any more. 300 pieces are in stock. What do you do first?",
    "o": [
      "Recycle them to have free shelves",
      "Wait until somebody asks for them",
      "Ask if another site or product can use them",
      "Lower the price until somebody buys them"
    ],
    "a": [
      2
    ],
    "e": "Using them somewhere else brings the full value. Next come the supplier who may take them back, and a buyer. Recycling is the last step.",
    "w": [
      "That is the last step, when nobody can use or buy them.",
      "Each month costs money, and the parts lose value.",
      "",
      "Perhaps later. A sale usually brings less than using them yourself."
    ],
    "s": "https://www.shopify.com/retail/obsolete-inventory",
    "from": [
      "plan-review-2026-12-24:su-51"
    ]
  }
]);

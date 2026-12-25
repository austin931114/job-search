// Term cards, primary topic Lead times, inventory, and logistics. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "long-lead",
    "term": "Long-lead equipment",
    "full": "",
    "topic": "supply",
    "match": [
      "long-lead",
      "long lead",
      "lead times"
    ],
    "short": "Equipment whose time from order to delivery is long enough to set the project schedule.",
    "more": "A 2026 CRE Finance Council primer lists transformers at 70 to 100 weeks, switchgear 52 to 70, generators 40 to 52, and advanced cooling 35 to 40. A guide of August 2026 has 60 to 100 weeks for generators, so ask the factory for a date.",
    "ex": "A hall due in week 96 needs switchgear ordered by week 20.",
    "vs": "Lead time runs from order to delivery; it does not include installation.",
    "test": "Work back from the need date by every step, not only the lead time.",
    "see": [
      "ofci",
      "back-schedule"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "datacenter-ops-prep:long-lead"
    ]
  },
  {
    "id": "back-schedule",
    "term": "Back-scheduling",
    "full": "",
    "topic": "supply",
    "match": [
      "back-schedule",
      "back schedule",
      "back-scheduling",
      "need date"
    ],
    "short": "Planning backwards from the date something is needed, subtracting each step to find the latest start.",
    "more": "The latest order date = need date − commissioning − installation − lead time − any buffer.",
    "ex": "96 − 6 − 10 − 60 = order by week 20.",
    "vs": "Forward scheduling starts from today and finds the earliest finish.",
    "test": "Show the buffer separately so everyone sees it.",
    "see": [
      "long-lead"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:back-schedule"
    ]
  },
  {
    "id": "reorder-point",
    "term": "Reorder point",
    "full": "ROP",
    "topic": "supply",
    "match": [
      "reorder point",
      "ROP"
    ],
    "short": "The stock level at which the next order should be placed.",
    "more": "ROP = demand during lead time + safety stock.",
    "ex": "6 units a day × 10 days + 20 safety stock = 80.",
    "vs": "EOQ says how much to order; ROP says when.",
    "test": "Use the lead time you actually get, not the one quoted.",
    "see": [
      "safety-stock",
      "eoq"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:reorder-point"
    ]
  },
  {
    "id": "eoq",
    "term": "EOQ",
    "full": "economic order quantity",
    "topic": "supply",
    "match": [
      "EOQ",
      "economic order quantity"
    ],
    "short": "The order size that minimizes the total of ordering and holding costs: √(2DS ÷ H).",
    "more": "D is annual demand, S the cost per order, H the yearly holding cost per unit. It assumes steady demand and a constant lead time.",
    "ex": "D 250,000, S $150, H $12: EOQ 2,500, 100 orders a year.",
    "vs": "The reorder point sets the timing, not the size.",
    "test": "At EOQ, yearly ordering cost equals yearly holding cost.",
    "see": [
      "reorder-point",
      "safety-stock"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:eoq"
    ]
  },
  {
    "id": "abc",
    "term": "ABC analysis",
    "full": "",
    "topic": "supply",
    "match": [
      "ABC analysis",
      "ABC classification"
    ],
    "short": "Sorting items by annual spend or value so that the few A items get the most control.",
    "more": "A typical split: A items are 10% to 20% of items and 50% to 70% of spend.",
    "ex": "UPS batteries and breakers are A items; cable ties are C items.",
    "vs": "Not a quality grade.",
    "test": "Count and review A items more often.",
    "see": [
      "cycle-count"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:abc"
    ]
  },
  {
    "id": "cycle-count",
    "term": "Cycle counting",
    "full": "",
    "topic": "supply",
    "match": [
      "cycle count",
      "cycle counting"
    ],
    "short": "Counting a part of the inventory on a rolling schedule instead of all of it once a year.",
    "more": "A items are counted most often. Differences are investigated and corrected.",
    "ex": "Each week the team counts 50 bin locations; all A items are counted monthly.",
    "vs": "A full physical inventory counts everything at once.",
    "test": "Accuracy matters more than the count: find the cause of each error.",
    "see": [
      "abc"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:cycle-count"
    ]
  },
  {
    "id": "fob",
    "term": "FOB",
    "full": "free on board",
    "topic": "supply",
    "match": [
      "FOB",
      "free on board",
      "FOB origin",
      "FOB destination",
      "FOB shipping point"
    ],
    "short": "In US domestic sales under the UCC: FOB shipping point puts risk on the buyer once the goods are with the carrier; FOB destination keeps it on the seller until delivery.",
    "more": "Incoterms FOB is a different, sea-only rule: risk passes when the goods are on board the vessel.",
    "ex": "FOB origin from a factory in Ohio: damage in transit is the buyer's claim.",
    "vs": "Do not mix UCC FOB with Incoterms FOB.",
    "test": "Ask which set of rules the contract uses.",
    "see": [
      "incoterms"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:fob"
    ]
  },
  {
    "id": "ltl",
    "term": "LTL",
    "full": "less-than-truckload",
    "topic": "supply",
    "match": [
      "LTL",
      "less-than-truckload",
      "less than truckload",
      "FTL",
      "full truckload",
      "truckload"
    ],
    "short": "Freight from several shippers shares one trailer; usually 1 to 6 pallets. FTL contracts one trailer to one shipper.",
    "more": "LTL is priced by freight class, weight, and lane, and moves through terminals.",
    "ex": "3 pallets of spares go LTL; a generator goes as a dedicated or flatbed load.",
    "vs": "Parcel carriers handle boxes, not pallets.",
    "test": "Legrand names parcel, LTL, truckload, intermodal, air, and ocean.",
    "see": [
      "freight-class",
      "accessorial"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:ltl"
    ]
  },
  {
    "id": "freight-class",
    "term": "Freight class",
    "full": "NMFC class",
    "topic": "supply",
    "match": [
      "freight class",
      "NMFC",
      "NMFC class"
    ],
    "short": "The NMFC classification of a commodity for LTL pricing, from 50 to 500.",
    "more": "Set by four characteristics: density, handling, stowability, and liability. Lower classes usually cost less per pound. Since July 19, 2025 (NMFC Docket 2025-1), many more items are classed by density alone, on a 13-step density scale. Later updates moved more items: December 6, 2025, May 23, 2026 and December 12, 2026.",
    "ex": "Dense steel parts may be class 50 to 70; light bulky items rate higher.",
    "vs": "Not the same as a hazardous materials class.",
    "test": "Misclassified freight is reclassified and rebilled.",
    "see": [
      "ltl"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "datacenter-ops-prep:freight-class"
    ]
  },
  {
    "id": "accessorial",
    "term": "Accessorial charges",
    "full": "",
    "topic": "supply",
    "match": [
      "accessorial",
      "accessorials",
      "accessorial charges",
      "liftgate"
    ],
    "short": "Fees for services beyond standard pickup and delivery: liftgate, inside delivery, limited access, appointment, residential.",
    "more": "A common source of overbilling. Check them against what each site really needs.",
    "ex": "Liftgate billed at a site with a loading dock.",
    "vs": "Line-haul is the base transport charge.",
    "test": "Legrand names accessorial analysis in its posting.",
    "see": [
      "ltl",
      "demurrage"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:accessorial"
    ]
  },
  {
    "id": "demurrage",
    "term": "Demurrage and detention",
    "full": "",
    "topic": "supply",
    "match": [
      "demurrage",
      "detention"
    ],
    "short": "Ocean freight charges for holding past free time: demurrage for a container at the marine terminal, detention for extended use of the container or equipment.",
    "more": "FMC rules treat the two together as charges for the use of marine terminal space (land) or shipping containers, not including freight.",
    "ex": "Customs holds a container 5 days past free time: demurrage; the trucker returns the empty late: detention.",
    "vs": "Accessorials are road freight service fees.",
    "test": "Plan customs paperwork early to avoid them.",
    "see": [
      "hts",
      "accessorial"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "datacenter-ops-prep:demurrage"
    ]
  },
  {
    "id": "hts",
    "term": "HTS code",
    "full": "Harmonized Tariff Schedule",
    "topic": "supply",
    "match": [
      "HTS",
      "HS code",
      "Harmonized Tariff Schedule",
      "Harmonized System",
      "Schedule B"
    ],
    "short": "The classification number for imported goods that sets the normal duty rate. The first 6 digits follow the international Harmonized System; the US uses 10 digits.",
    "more": "Imports use the HTS; exports use Schedule B. The importer is responsible for the classification. The extra duties of 2025 and 2026 also depend on the country of origin.",
    "ex": "Imported switchgear gets a 10-digit HTS code that sets its normal duty.",
    "vs": "Freight class is for LTL pricing, not customs.",
    "test": "A wrong code changes landed cost and can bring penalties.",
    "see": [
      "incoterms",
      "demurrage"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "datacenter-ops-prep:hts"
    ]
  },
  {
    "id": "bill-of-lading",
    "term": "Bill of lading",
    "full": "BOL",
    "topic": "supply",
    "match": [
      "bill of lading",
      "BOL",
      "bills of lading"
    ],
    "short": "The carrier's receipt for freight, listing the shipper, consignee, origin, destination, packages, and description.",
    "more": "Federal rules require for-hire, non-exempt motor carriers to issue one.",
    "ex": "The dock checks the BOL against the PO and notes damage before signing.",
    "vs": "The commercial invoice states sale value for customs.",
    "test": "Note exceptions on the BOL at delivery, or a damage claim is harder.",
    "see": [
      "purchase-order",
      "ltl"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "datacenter-ops-prep:bill-of-lading"
    ]
  },
  {
    "id": "mrp",
    "term": "MRP",
    "full": "material requirements planning",
    "topic": "supply",
    "match": [
      "MRP",
      "material requirements planning",
      "materials requirements planning"
    ],
    "short": "A planning method that works out what to order and when, from the build plan, the bill of materials, stock and lead times.",
    "more": "It nets: the gross requirement minus stock on hand minus scheduled receipts gives the net requirement. Then it offsets: the order is released one lead time before the need date. It runs inside the ERP system.",
    "ex": "150 boards × 2 connectors = 300; minus 60 on hand and 40 due gives 200, released in week 4 for week 6.",
    "test": "Walk through gross, net and offset, in that order.",
    "see": [
      "net-requirement",
      "scheduled-receipt",
      "shortage-report"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "supply-2026-12-23:mrp"
    ]
  },
  {
    "id": "net-requirement",
    "term": "Net requirement",
    "full": "",
    "topic": "supply",
    "match": [
      "net requirement",
      "net requirements"
    ],
    "short": "What MRP still has to order: the gross requirement minus projected stock on hand minus scheduled receipts.",
    "more": "If it is zero or less, no new order is planned for that week.",
    "ex": "300 needed, 60 on hand and 40 due: the net requirement is 200.",
    "test": "Subtract both the stock and the orders already placed.",
    "see": [
      "mrp",
      "scheduled-receipt"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "supply-2026-12-23:net-requirement"
    ]
  },
  {
    "id": "scheduled-receipt",
    "term": "Scheduled receipt",
    "full": "",
    "topic": "supply",
    "match": [
      "scheduled receipt",
      "scheduled receipts"
    ],
    "short": "An order already placed and due to arrive.",
    "more": "MRP counts it as supply. A planned order is only the system's suggestion until it is released, when it becomes a scheduled receipt.",
    "ex": "An open purchase order for 40 connectors due in week 5.",
    "vs": "A planned order has not been placed yet.",
    "test": "Tell a scheduled receipt from a planned order.",
    "see": [
      "mrp",
      "net-requirement"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "supply-2026-12-23:scheduled-receipt"
    ]
  },
  {
    "id": "shortage-report",
    "term": "Shortage report",
    "full": "",
    "topic": "supply",
    "match": [
      "shortage report",
      "shortage reports"
    ],
    "short": "The ERP list of parts whose supply does not cover demand.",
    "more": "Buyers work it every day, starting with the part that would stop a line first: get a confirmed date, ask for a partial shipment or faster freight, check approved alternates, and tell planning early.",
    "ex": "A connector runs out in week 6 and the next delivery is in week 8, so it tops the shortage report.",
    "test": "Say who decides a schedule change: planning, with your options and their cost.",
    "see": [
      "mrp",
      "expediting"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "supply-2026-12-23:shortage-report"
    ]
  },
  {
    "id": "expediting",
    "term": "Expediting",
    "full": "",
    "topic": "supply",
    "match": [
      "expediting",
      "expedite"
    ],
    "short": "Pushing an order to arrive sooner, for example by faster freight or a partial shipment.",
    "more": "It costs money, so price it against the cost of the delay, and record the cause so that repeat problems reach the supplier's scorecard.",
    "ex": "Air freight for 200 connectors costs less than a one-week stop of the line.",
    "test": "Give the cost of expediting next to the cost of waiting.",
    "see": [
      "shortage-report",
      "supplier-scorecard"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "supply-2026-12-23:expediting"
    ]
  },
  {
    "id": "routing-guide",
    "term": "Routing guide",
    "full": "",
    "topic": "supply",
    "match": [
      "routing guide",
      "routing guides"
    ],
    "short": "The shipper's ordered list of carriers for each lane, primary carrier first.",
    "more": "It is built from a freight bid. When the primary carrier rejects a load, the next carrier gets it, and when the guide runs out, the load goes to the spot market, usually at a higher price.",
    "ex": "One lane: primary carrier A, backups B and C, then the spot market.",
    "test": "Say what a falling acceptance rate costs on a lane.",
    "see": [
      "tender-acceptance",
      "ltl"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "supply-2026-12-23:routing-guide"
    ]
  },
  {
    "id": "tender-acceptance",
    "term": "Tender acceptance",
    "full": "",
    "topic": "supply",
    "match": [
      "tender acceptance",
      "primary acceptance",
      "tender rejection"
    ],
    "short": "The share of the loads offered to a carrier that it accepts.",
    "more": "Primary acceptance is the share the lane's primary carrier accepts. One large broker calls 90% the industry standard; a lower rate pushes loads to backups and the spot market.",
    "ex": "A primary carrier accepts 70 of 100 tenders: 70% primary acceptance.",
    "test": "Treat a low rate as a reason to rebid the lane.",
    "see": [
      "routing-guide"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "supply-2026-12-23:tender-acceptance"
    ]
  },
  {
    "id": "freight-audit",
    "term": "Freight audit",
    "full": "",
    "topic": "supply",
    "match": [
      "freight audit",
      "freight bill audit"
    ],
    "short": "Checking carrier invoices against the agreed rates and the real shipments before payment.",
    "more": "Duplicate and wrong charges, such as accessorials the site did not need, are the quickest freight savings.",
    "ex": "An invoice bills a liftgate at a site with a loading dock: dispute the charge.",
    "test": "Audit before you analyze, or wrong charges distort every total.",
    "see": [
      "accessorial",
      "ltl"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "supply-2026-12-23:freight-audit"
    ]
  },
  {
    "id": "rolling-forecast",
    "term": "Rolling forecast",
    "full": "",
    "topic": "supply",
    "match": [
      "rolling forecast",
      "rolling forecasts",
      "rolling delivery forecast"
    ],
    "short": "A forecast republished on a fixed cycle that always looks the same distance ahead.",
    "more": "One logistics planning posting asks for a 2 to 8 week delivery forecast by site and week, published weekly, then compared with actual arrivals, with the cause of each miss recorded.",
    "ex": "Every Monday: deliveries for weeks 2 to 8 by data center and item family.",
    "test": "Compare last week's forecast with what arrived, and fix the causes that repeat.",
    "see": [
      "supply-gap"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "supply-2026-12-23:rolling-forecast"
    ]
  },
  {
    "id": "supply-gap",
    "term": "Supply gap",
    "full": "",
    "topic": "supply",
    "match": [
      "supply gap",
      "supply gaps"
    ],
    "short": "Demand that supply does not cover.",
    "more": "One logistics planning posting sorts gaps into four kinds: no supply, a late ETA, a quantity mismatch and a missing confirmation. Each gap goes to the weekly supply and demand review with options, an owner and a date.",
    "ex": "A rack order the vendor has not confirmed is a missing confirmation.",
    "test": "Name the kind of gap before you propose a fix.",
    "see": [
      "rolling-forecast",
      "shortage-report"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "supply-2026-12-23:supply-gap"
    ]
  },
  {
    "id": "bullwhip-effect",
    "term": "Bullwhip effect",
    "topic": "supply",
    "match": [
      "bullwhip effect",
      "bullwhip",
      "whiplash effect",
      "whipsaw effect",
      "Forrester effect"
    ],
    "short": "The tendency of orders to swing more with each step up the supply chain, away from the end customer, even when sales hardly change.",
    "more": "A company tends to read a larger order from its customer as a sign of more demand, and to order even more to raise its own stock. Lee, Padmanabhan and Whang (1997) name four causes: forecasts updated from orders, orders placed in batches, changing prices, and customers who order too much when goods are short. Sharing sales data, smaller and more frequent orders, steadier prices and shorter lead times reduce the effect. A study of 4,689 US companies from 1974 to 2008 found the effect in about two thirds of them.",
    "ex": "Weekly sales in a shop rise from 100 to 110, and the shop keeps two weeks of sales in stock. So it orders 130, and its wholesaler, with the same rule, orders 190. The shop replaces the 110 that it sold, and raises its stock from 200 to 220. The wholesaler replaces 130, and raises its stock from 200 to 260. Sales rose by 10%, the wholesaler's orders by 90%.",
    "vs": "Seasonal demand is a swing in what customers really buy, and the bullwhip effect is an extra swing in the orders between companies.",
    "test": "A factory can see wild orders although shoppers buy at an almost steady rate.",
    "see": [
      "safety-stock",
      "forecast-error",
      "reorder-point"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "missing-concepts-2026-12-24:bullwhip-effect"
    ],
    "imp": {
      "dc-capacity": "more"
    }
  },
  {
    "id": "inventory-turns",
    "term": "Inventory turns",
    "topic": "supply",
    "match": [
      "inventory turns",
      "inventory turn",
      "inventory turnover",
      "stock turn",
      "stock turnover"
    ],
    "short": "How many times a company sells and replaces its average stock in a period, usually one year.",
    "more": "Inventory turns are the cost of goods sold divided by the average inventory. The formula uses cost and not sales, because stock is valued at cost too, while sales include the margin. More turns tie up less money, but too little stock can lead to stockouts and lost sales. Turns that go down can mean too much stock, or goods that sell slowly.",
    "ex": "A company sells goods that cost $12 million in a year, and holds $2 million of stock on average: 6 turns, or about 61 days (365 / 6). With sales of $18 million, dividing sales by the stock would give 9, which makes the stock look faster than it is.",
    "vs": "Days of supply, as a yearly average, are 365 divided by the inventory turns. Some industry data divide sales, not cost, by the stock, so compare only numbers that use the same formula.",
    "test": "A supermarket turns its stock fast, because many of its products are perishable, and a builder of expensive sailboats turns it slowly. The highest number isn't always the best: a very small stock can cost sales.",
    "see": [
      "safety-stock",
      "eoq",
      "gross-margin"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "missing-concepts-2026-12-24:inventory-turns"
    ],
    "imp": {
      "dc-capacity": "more"
    }
  },
  {
    "id": "carrying-cost",
    "term": "Carrying cost",
    "topic": "supply",
    "match": [
      "carrying cost",
      "carrying costs",
      "holding cost",
      "holding costs"
    ],
    "short": "What it costs to keep stock, usually given as a share of its value for one year.",
    "more": "It has four parts: the money that is tied up, the space, services such as insurance, and the risk that goods get lost or too old. Often it is 15% to 30% of the value of the stock in a year.",
    "ex": "$500,000 of parts at 24% a year cost $120,000 in a year, so $10,000 a month.",
    "vs": "The purchase price is paid once. The carrying cost comes again every month.",
    "test": "\"It is paid for\" is no reason to keep parts that nobody uses: they still cost money every month.",
    "see": [
      "eoq",
      "safety-stock",
      "inventory-turns",
      "excess-stock"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "plan-review-2026-12-24:carrying-cost"
    ],
    "imp": {
      "dc-capacity": "more"
    }
  },
  {
    "id": "excess-stock",
    "term": "Excess stock",
    "topic": "supply",
    "match": [
      "excess stock",
      "excess inventory",
      "obsolete stock",
      "obsolete inventory",
      "dead stock"
    ],
    "short": "More stock than you will use or sell in a sensible time.",
    "more": "Obsolete stock goes further: nobody will use or buy it any more, for example because the product changed. What you paid for it no longer counts (this is called a sunk cost). Compare what you get today with what you expect later, less the cost of keeping it until then.",
    "ex": "1,200 parts are on the shelf, 100 are used each month, and enough for four months is the goal. So 800 are too many.",
    "vs": "Safety stock is kept on purpose, for more demand or later deliveries than planned.",
    "test": "Nobody has touched a part for a year: ask the engineers if it is a spare part or dead stock.",
    "see": [
      "safety-stock",
      "inventory-turns",
      "carrying-cost"
    ],
    "topics": [
      "supply"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "plan-review-2026-12-24:excess-stock"
    ],
    "imp": {
      "dc-capacity": "more"
    }
  }
]);

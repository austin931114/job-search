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
    "more": "A 2026 CRE Finance Council primer lists transformers at 70 to 100 weeks, switchgear 52 to 70, generators 40 to 52, and advanced cooling 35 to 40.",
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
    "more": "Set by four characteristics: density, handling, stowability, and liability. Lower classes usually cost less per pound.",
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
    "more": "The FMC defines them by the asset that is the source of the charge: land or container.",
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
    "short": "The classification number for imported goods that sets the duty rate. The first 6 digits follow the international Harmonized System; the US uses 10 digits.",
    "more": "Imports use the HTS; exports use Schedule B. The importer is responsible for the classification.",
    "ex": "Imported switchgear gets a 10-digit HTS code that sets its duty.",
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
    "more": "Federal rules require for-hire motor carriers to issue one.",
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
    "from": [
      "datacenter-ops-prep:bill-of-lading"
    ]
  }
]);

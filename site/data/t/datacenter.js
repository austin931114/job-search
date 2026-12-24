// Term cards, primary topic Data center and colocation basics. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "kwh",
    "term": "Kilowatt-hour",
    "full": "kWh",
    "topic": "datacenter",
    "match": [
      "kilowatt-hour",
      "kilowatt-hours",
      "kWh",
      "MWh"
    ],
    "short": "A unit of energy: power in kW multiplied by hours.",
    "more": "kW is a snapshot of power at one moment; kWh is energy over a period. PUE is best computed from energy, ideally over a year.",
    "ex": "6 kW for a 30-day month is 6 x 720 = 4,320 kWh.",
    "vs": "kW is power capacity; kWh is energy used.",
    "test": "Expect a quick unit conversion. Multiply by hours, not days.",
    "see": [
      "power-factor",
      "pue"
    ],
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:kwh"
    ]
  },
  {
    "id": "n-plus-1",
    "term": "N+1 redundancy",
    "topic": "datacenter",
    "match": [
      "N+1"
    ],
    "short": "Installed capacity of N units needed for full load plus one spare.",
    "more": "It survives one unit out, for failure or maintenance, but not two at once. N+1 components alone do not create separate distribution paths.",
    "ex": "Full load needs 4 UPS modules; N+1 installs 5.",
    "vs": "2N duplicates the whole set and can survive an entire set being down.",
    "test": "Explain what happens when one unit is in maintenance and another fails.",
    "see": [
      "two-n",
      "tier",
      "n"
    ],
    "topics": [
      "datacenter",
      "power"
    ],
    "roles": [
      "pm",
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "pm-prep:n-plus-1",
      "datacenter-ops-prep:n-plus-1"
    ],
    "also": [
      {
        "from": "datacenter-ops-prep:n-plus-1",
        "term": "N+1",
        "short": "Enough capacity for the load plus one spare unit.",
        "more": "One unit can fail or be serviced without dropping load. Units must be identical and share a common bus in a parallel redundant UPS system.",
        "ex": "Four 500 kW modules for a 1,500 kW load.",
        "vs": "N+1 has one shared path; 2N has two separate systems.",
        "test": "N+1 is the Tier II capacity requirement; Tier III adds a second path."
      }
    ]
  },
  {
    "id": "concurrently-maintainable",
    "term": "Concurrently maintainable",
    "topic": "datacenter",
    "match": [
      "concurrently maintainable",
      "concurrent maintainability",
      "concurrently maintain"
    ],
    "short": "Every capacity component and distribution element can be removed for planned work without affecting IT.",
    "more": "This is the Tier III requirement. An unplanned failure may still affect IT.",
    "ex": "Facilities can shut down UPS module 3 and its switchboard on a Tuesday while all servers keep running.",
    "vs": "Fault tolerant (Tier IV) also survives an unplanned single failure.",
    "test": "Explain the planned versus unplanned difference in one sentence.",
    "see": [
      "fault-tolerant",
      "tier"
    ],
    "topics": [
      "datacenter",
      "power"
    ],
    "roles": [
      "pm",
      "dc-capacity"
    ],
    "from": [
      "pm-prep:concurrently-maintainable",
      "datacenter-ops-prep:concurrent-maint"
    ],
    "also": [
      {
        "from": "datacenter-ops-prep:concurrent-maint",
        "term": "Concurrently maintainable",
        "short": "Every component and distribution path can be shut down for planned work without shutting down IT. The Tier III definition.",
        "more": "It needs redundant components and a second delivery path.",
        "ex": "Engineers replace a switchboard on path B while path A carries the load.",
        "vs": "Fault tolerance (Tier IV) covers unplanned failures, not only planned work.",
        "test": "Planned versus unplanned is the key word."
      }
    ]
  },
  {
    "id": "fault-tolerant",
    "term": "Fault tolerant",
    "topic": "datacenter",
    "match": [
      "fault tolerant",
      "fault tolerance",
      "fault-tolerant"
    ],
    "short": "A single failure of any capacity system, component or distribution element does not affect IT.",
    "more": "This is the Tier IV requirement. It needs two simultaneously active paths, compartmentalization so one event cannot hit both, and continuous cooling.",
    "ex": "A fire in one electrical room takes out path A; path B, in a separate room, carries all load.",
    "vs": "Concurrently maintainable (Tier III) covers planned work, not unplanned failures.",
    "test": "Name what Tier IV adds over Tier III: fault tolerance, compartmentalization and continuous cooling.",
    "see": [
      "concurrently-maintainable",
      "tier",
      "two-n"
    ],
    "topics": [
      "datacenter",
      "power"
    ],
    "roles": [
      "pm",
      "dc-capacity"
    ],
    "from": [
      "pm-prep:fault-tolerant",
      "datacenter-ops-prep:fault-tolerance"
    ],
    "also": [
      {
        "from": "datacenter-ops-prep:fault-tolerance",
        "term": "Fault tolerant",
        "short": "A single unplanned failure of equipment or a path does not affect IT. The Tier IV definition.",
        "more": "It needs automatic response, compartmentalization, and dual-corded loads.",
        "ex": "A switchboard fails on path A and the load rides through on path B with no operator action.",
        "vs": "Concurrently maintainable covers planned shutdowns only.",
        "test": "Tier IV builds on Tier III by adding fault tolerance."
      }
    ]
  },
  {
    "id": "rack-unit",
    "term": "Rack unit",
    "full": "U or RU",
    "topic": "datacenter",
    "match": [
      "rack unit",
      "rack units",
      "42U",
      "1U",
      "2U"
    ],
    "short": "The standard height unit for rack-mounted equipment: 1U = 1.75 inches.",
    "more": "A full-size cabinet is commonly 42U, or 73.5 inches of mounting space.",
    "ex": "A 42U cabinet with 3U of network gear has room for 19 servers of 2U each, before checking power.",
    "test": "Check space and power both; the cabinet is often power-limited before it is full.",
    "see": [
      "power-density",
      "stranded-capacity",
      "blanking"
    ],
    "topics": [
      "datacenter",
      "rack"
    ],
    "roles": [
      "pm",
      "dc-tech"
    ],
    "from": [
      "pm-prep:rack-unit",
      "technician-prep:ru"
    ],
    "also": [
      {
        "from": "technician-prep:ru",
        "term": "Rack unit (U)",
        "short": "The height unit for rack equipment: 1.75 in (44.45 mm).",
        "more": "A 42U rack has 73.5 in of mounting space. OCP Open Rack uses a 48 mm OpenU. Sites usually number U from the bottom.",
        "ex": "Ticket location: rack 14, U22.",
        "vs": "Rack width (19 in) is a separate standard dimension.",
        "test": "A 2U server is 3.5 in tall."
      }
    ]
  },
  {
    "id": "cage",
    "term": "Cabinet, cage and suite",
    "topic": "datacenter",
    "match": [
      "cage",
      "cages",
      "colocation cage",
      "colocation suite"
    ],
    "short": "Colocation space units: a cabinet is one lockable rack, a cage is a dedicated enclosed area with mesh walls, and a suite is larger and may hold several cages or private rooms.",
    "more": "Customers usually buy space together with a power commitment per cabinet or for the cage.",
    "ex": "A private cage of 12 cabinets with A and B circuits to each cabinet.",
    "test": "Explain how you would size a colocation order: space, power per cabinet, cross connects and remote hands.",
    "see": [
      "cross-connect",
      "remote-hands"
    ],
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:cage"
    ]
  },
  {
    "id": "letter-of-authorization",
    "term": "Letter of authorization",
    "full": "LOA",
    "topic": "datacenter",
    "match": [
      "letter of authorization",
      "letters of authorization",
      "LOA"
    ],
    "short": "A document from the party at the far end that authorizes a cross connect to land on its panel and port.",
    "more": "Equinix requires an LOA for extended cross connects to a third-party building.",
    "ex": "The carrier issues an LOA naming its panel and ports; you attach it to the cross connect order.",
    "test": "Name the LOA as the usual blocker for a delayed cross connect.",
    "see": [
      "cross-connect",
      "cage"
    ],
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:letter-of-authorization"
    ]
  },
  {
    "id": "remote-hands",
    "term": "Remote hands",
    "topic": "datacenter",
    "match": [
      "remote hands",
      "smart hands"
    ],
    "short": "On-site technician services a colocation provider performs for a customer, such as racking, cabling or swapping a part.",
    "more": "It is usually ordered through the provider portal and billed per task or under a support plan.",
    "ex": "Ask remote hands to reseat a fiber and send a photo of the link lights.",
    "test": "Explain when remote hands saves a trip and what clear instructions it needs.",
    "see": [
      "cage",
      "cross-connect"
    ],
    "topics": [
      "datacenter"
    ],
    "roles": [
      "pm"
    ],
    "from": [
      "pm-prep:remote-hands"
    ]
  },
  {
    "id": "alarm-ack",
    "term": "Acknowledge an alarm",
    "full": "",
    "topic": "datacenter",
    "local": true,
    "match": [
      "acknowledge",
      "acknowledged",
      "acknowledges",
      "acknowledging"
    ],
    "short": "To mark an alarm as taken, so that the others know that somebody works on it.",
    "more": "It repairs nothing. The alarm clears when the value is back to normal, on some equipment only after a reset by hand. When nobody acknowledges an alarm, many systems send it again, or to the next person.",
    "ex": "You acknowledge \"UPS A: on battery\" at 02:14, and then you go and look.",
    "vs": "Shelving hides an alarm for a set time, for example during maintenance.",
    "test": "An alarm can be acknowledged and still active.",
    "see": [
      "nuisance-alarm",
      "bms",
      "epms"
    ],
    "topics": [
      "datacenter",
      "power"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "from": [
      "dc-ops-2026-12-24:alarm-ack"
    ]
  },
  {
    "id": "nuisance-alarm",
    "term": "Nuisance alarm",
    "full": "",
    "topic": "datacenter",
    "match": [
      "nuisance alarm",
      "nuisance alarms"
    ],
    "short": "An alarm that comes again and again, although nobody has to do anything.",
    "more": "People get used to it, and then they miss a real one. What helps is a repaired sensor, a short delay, or a deadband: the value has to go back a bit further before the alarm clears.",
    "ex": "A temperature moves around its limit, and the alarm comes ten times a night.",
    "vs": "Switching the alarm off would also hide a real one.",
    "test": "Report it to the person who is responsible for the settings.",
    "see": [
      "alarm-ack",
      "bms"
    ],
    "topics": [
      "datacenter",
      "power"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "from": [
      "dc-ops-2026-12-24:nuisance-alarm"
    ]
  }
]);

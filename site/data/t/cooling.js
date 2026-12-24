// Term cards, primary topic Cooling and efficiency. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "crac",
    "term": "CRAC",
    "full": "computer room air conditioner",
    "topic": "cooling",
    "match": [
      "CRAC",
      "computer room air conditioner"
    ],
    "short": "A cooling unit with its own compressor and refrigerant circuit (direct expansion) that cools room air and rejects heat to a condenser outside.",
    "more": "Common in smaller rooms. Each unit is a self-contained refrigeration system.",
    "ex": "A 30 kW DX CRAC with a rooftop condenser cools a network room.",
    "vs": "A CRAH has no compressor; it uses chilled water from a central plant.",
    "test": "Use the right word: chilled water plants use CRAHs.",
    "see": [
      "crah",
      "dx"
    ],
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:crac"
    ]
  },
  {
    "id": "crah",
    "term": "CRAH",
    "full": "computer room air handler",
    "topic": "cooling",
    "match": [
      "CRAH",
      "CRAHs",
      "computer room air handler"
    ],
    "short": "A cooling unit with fans and a chilled water coil; it moves room air over the coil and sends the heat away in the water.",
    "more": "The cold water comes from a central chiller plant. Vantage lists CRAHs among the equipment its procurement team buys.",
    "ex": "Twelve 150 kW CRAH units line the walls of a data hall fed by a chilled water loop.",
    "vs": "A CRAC makes its own cold with a compressor.",
    "test": "Ask whether the hall is chilled water (CRAH) or DX (CRAC) when you talk about cooling capacity.",
    "see": [
      "crac",
      "chiller",
      "chilled-water"
    ],
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:crah"
    ]
  },
  {
    "id": "dx",
    "term": "DX",
    "full": "direct expansion",
    "topic": "cooling",
    "match": [
      "DX",
      "direct expansion"
    ],
    "short": "Refrigeration where the refrigerant cools the air directly in the unit's coil, as in a CRAC.",
    "more": "No water loop between the room and the compressor.",
    "ex": "A DX CRAC with an outdoor condenser.",
    "vs": "Chilled water systems cool water first, then air.",
    "test": "DX is the \"CRAC\" side of the CRAC and CRAH distinction.",
    "see": [
      "crac"
    ],
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:dx"
    ]
  },
  {
    "id": "chiller",
    "term": "Chiller",
    "full": "",
    "topic": "cooling",
    "match": [
      "chiller",
      "chillers"
    ],
    "short": "A machine with compressors that removes heat from a water loop and sends it to a cooling tower or the outside air.",
    "more": "Chillers are large, expensive, and long-lead. They run less when economizers can do the work.",
    "ex": "Four 1,500 ton chillers in N+1 serve a campus.",
    "vs": "A cooling tower rejects heat to air; a chiller moves heat between loops.",
    "test": "Chillers are one of the equipment classes procurement buys for a new building.",
    "see": [
      "crah",
      "chilled-water",
      "economizer",
      "cooling-tower"
    ],
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:chiller"
    ]
  },
  {
    "id": "chilled-water",
    "term": "Chilled water",
    "full": "",
    "topic": "cooling",
    "match": [
      "chilled water",
      "chilled-water"
    ],
    "short": "Cold water pumped from a chiller plant to air handlers and back, carrying heat out of the data hall.",
    "more": "Typical supply is somewhere from 7 °C to 18 °C depending on the design; warmer water allows more economizer hours.",
    "ex": "Water leaves the plant at 15 °C and returns at 25 °C.",
    "vs": "Facility water for liquid cooling is often much warmer, as in ASHRAE classes W32 and W40.",
    "test": "The loop goes from the coil of the air handler through the pumps to the chiller, and back. The heat leaves over the condenser, often through a cooling tower.",
    "see": [
      "chiller",
      "crah",
      "w-class"
    ],
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:chilled-water"
    ]
  },
  {
    "id": "cooling-tower",
    "term": "Cooling tower",
    "full": "",
    "topic": "cooling",
    "match": [
      "cooling tower"
    ],
    "short": "Equipment that rejects heat to the air by evaporating a small part of the water passing through it.",
    "more": "It uses water, which is why water usage effectiveness (WUE) matters at sites with towers.",
    "ex": "Condenser water at 30 °C is cooled to 24 °C in the tower and goes back to the chiller.",
    "vs": "A dry cooler rejects heat without evaporation and uses little water.",
    "test": "The wet bulb of the outside air is the limit: the tower can't make its water colder than that.",
    "see": [
      "chiller",
      "wue"
    ],
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:cooling-tower"
    ]
  },
  {
    "id": "economizer",
    "term": "Economizer",
    "full": "free cooling",
    "topic": "cooling",
    "match": [
      "economizer",
      "economizers",
      "economization",
      "free cooling"
    ],
    "short": "Cooling with outdoor air or water directly when it is cool enough, so compressors run less or not at all.",
    "more": "ASHRAE names air-side, water-side, and refrigerant economizers, and says many places can economize for up to half the hours in a year within the recommended range.",
    "ex": "In winter the site runs on a water-side economizer and the chillers stay off.",
    "vs": "Not a backup unit and not a brand of chiller.",
    "test": "Warmer set points mean more economizer hours and a lower PUE.",
    "see": [
      "ashrae-range",
      "pue"
    ],
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:economizer"
    ]
  },
  {
    "id": "containment",
    "term": "Containment",
    "full": "aisle containment",
    "topic": "cooling",
    "match": [
      "containment",
      "hot aisle containment",
      "cold aisle containment"
    ],
    "short": "A physical barrier around the hot aisle or the cold aisle so that hot exhaust and cool supply air do not mix.",
    "more": "It lets cooling units run with warmer return air and less fan power, and it allows higher rack density.",
    "ex": "Doors and a roof close off a cold aisle; servers draw only contained cool air.",
    "vs": "Blanking panels close gaps inside a rack; containment closes the aisle.",
    "test": "Mixing air wastes cooling capacity: a contained room cools more kW with the same units.",
    "see": [
      "hot-aisle"
    ],
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:containment"
    ]
  },
  {
    "id": "hot-aisle",
    "term": "Hot aisle and cold aisle",
    "full": "",
    "topic": "cooling",
    "match": [
      "hot aisle",
      "cold aisle",
      "hot aisles",
      "cold aisles",
      "aisle containment",
      "blanking panels"
    ],
    "short": "Rows of racks face front to front across a cold aisle and back to back across a hot aisle.",
    "more": "Fronts draw cool air from the cold aisle; backs exhaust hot air into the hot aisle. Power gear in the hot aisle, such as rack PDUs, must be rated for warm air.",
    "ex": "Row A faces row B across cold aisle 1; row B backs onto row C across hot aisle 1.",
    "vs": "The hot aisle is not a mistake to fix; it is where the exhaust should go.",
    "test": "Containment is the next step after the hot and cold aisle layout.",
    "see": [
      "containment",
      "rack-pdu",
      "ashrae-range",
      "stranded-capacity",
      "blanking"
    ],
    "topics": [
      "cooling",
      "datacenter",
      "rack"
    ],
    "roles": [
      "dc-capacity",
      "pm",
      "dc-tech"
    ],
    "from": [
      "datacenter-ops-prep:hot-aisle",
      "pm-prep:hot-cold-aisle",
      "technician-prep:aisle"
    ],
    "also": [
      {
        "from": "pm-prep:hot-cold-aisle",
        "term": "Hot aisle and cold aisle containment",
        "short": "A layout where rack fronts face each other across a cold aisle and backs face each other across a hot aisle, often with barriers to stop air mixing.",
        "more": "Vacant rack slots are blocked off on the intake side and cable openings sealed to stop hot exhaust recirculating to server inlets.",
        "ex": "Strip curtains and a ceiling plenum return hot aisle air directly to the cooling units.",
        "test": "Diagnose hot inlets at the top of racks: likely recirculation through gaps or over the rack tops."
      },
      {
        "from": "technician-prep:aisle",
        "term": "Hot and cold aisle",
        "short": "Rows of racks face each other so cold air enters the fronts and hot air leaves the backs into a separate aisle.",
        "more": "Inlet temperature is measured at the server front, in the cold aisle.",
        "ex": "Server fronts face the cold aisle.",
        "vs": "Containment adds doors or roofs to keep the two airstreams apart.",
        "test": "A server mounted backwards blows hot air into the cold aisle."
      }
    ],
    "zh": "冷通道",
    "py": "lěng tōngdào"
  },
  {
    "id": "rdhx",
    "term": "Rear-door heat exchanger",
    "full": "RDHx",
    "topic": "cooling",
    "match": [
      "rear-door heat exchanger",
      "rear door heat exchanger",
      "RDHx"
    ],
    "short": "A water coil mounted as the back door of a rack that removes heat from the exhaust air before it enters the room.",
    "more": "It supports higher rack density in an air-cooled room without changing the servers.",
    "ex": "A 35 kW rack gets a rear door coil so the room sees only a few kW of heat.",
    "vs": "Direct-to-chip cooling takes heat from the processors themselves, not from the exhaust air.",
    "test": "A step between room air cooling and full liquid cooling.",
    "see": [
      "liquid-cooling",
      "power-density"
    ],
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:rdhx"
    ]
  },
  {
    "id": "liquid-cooling",
    "term": "Liquid cooling",
    "full": "direct-to-chip and immersion",
    "topic": "cooling",
    "match": [
      "liquid cooling",
      "direct-to-chip",
      "direct to chip",
      "immersion",
      "immersion cooling",
      "cold plate"
    ],
    "short": "Cooling that carries heat away in a liquid at the rack or the chip, as cold plates on processors or servers immersed in a fluid.",
    "more": "Needed for the highest AI rack densities. ASHRAE classes W17 to W+ name the facility water temperature.",
    "ex": "GPU servers with cold plates connect to a coolant distribution unit at the end of the row.",
    "vs": "A rear-door heat exchanger still cools air; direct-to-chip cools the component.",
    "test": "Oracle's AI infrastructure TPM posting lists liquid cooling as a preferred area.",
    "see": [
      "w-class",
      "rdhx",
      "power-density"
    ],
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "from": [
      "datacenter-ops-prep:liquid-cooling"
    ]
  },
  {
    "id": "ashrae-range",
    "term": "ASHRAE recommended range",
    "full": "ASHRAE TC 9.9 thermal guidelines",
    "topic": "cooling",
    "match": [
      "ASHRAE",
      "recommended range",
      "allowable range",
      "TC 9.9",
      "ASHRAE recommended",
      "ASHRAE allowable"
    ],
    "short": "ASHRAE TC 9.9 recommends 18 to 27 °C at the IT equipment inlet for classes A1 to A4. Allowable ranges are wider: A1 15 to 32, A2 10 to 35, A3 5 to 40, A4 5 to 45 °C.",
    "more": "Facilities should be designed to the recommended range. The allowable range is what equipment is tested to function in, not a reliability statement. Class H1 for high density recommends 18 to 22 °C.",
    "ex": "A hall runs at 24 °C inlet: inside the recommended range, with more economizer hours than at 20 °C.",
    "vs": "Measured at the equipment inlet, not at the cooling unit return.",
    "test": "Quote 18 to 27 °C; know that the allowable range is not a design target.",
    "see": [
      "economizer",
      "w-class",
      "hot-aisle"
    ],
    "topics": [
      "cooling",
      "datacenter"
    ],
    "roles": [
      "dc-capacity",
      "pm"
    ],
    "imp": {
      "dc-capacity": "less"
    },
    "from": [
      "datacenter-ops-prep:ashrae-range",
      "pm-prep:ashrae-recommended-range"
    ],
    "also": [
      {
        "from": "pm-prep:ashrae-recommended-range",
        "term": "ASHRAE recommended range",
        "short": "The server inlet air temperature range of 18 to 27 C that ASHRAE TC 9.9 says facilities should design and operate to.",
        "more": "Allowable ranges are wider, for example 15 to 32 C for Class A1, and show where vendors test that equipment functions. They are not design targets.",
        "ex": "An inlet reading of 29 C in an A1 room is outside recommended but inside allowable: investigate, but it is not an outage.",
        "test": "State the recommended range and that it is measured at the IT inlet, not the room return."
      }
    ]
  },
  {
    "id": "w-class",
    "term": "W classes",
    "full": "ASHRAE liquid cooling classes",
    "topic": "cooling",
    "match": [
      "W17",
      "W27",
      "W32",
      "W40",
      "W45",
      "W+"
    ],
    "short": "ASHRAE liquid cooling classes named for the facility water supply temperature in °C: W17, W27, W32, W40, W45, and W+ (above 45).",
    "more": "W17 and W27 typically need a chiller; W32 and W40 typically run without chillers in most places.",
    "ex": "A W32 system takes 32 °C water from cooling towers year-round.",
    "vs": "Not a rack power rating.",
    "test": "Warmer water classes mean less chiller energy.",
    "see": [
      "liquid-cooling",
      "chiller"
    ],
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "skip"
    },
    "from": [
      "datacenter-ops-prep:w-class"
    ]
  },
  {
    "id": "pue",
    "term": "PUE",
    "full": "power usage effectiveness",
    "topic": "cooling",
    "match": [
      "PUE",
      "power usage effectiveness",
      "DCiE",
      "data center infrastructure efficiency"
    ],
    "short": "Total facility energy divided by the energy delivered to IT equipment. 1.0 would mean zero overhead.",
    "more": "Defined by The Green Grid and standardized in ISO/IEC 30134-2 (second edition, January 2026), with the annual figure as the reference. Overhead is cooling, power losses, and lighting. Uptime Institute's 2026 survey put the industry average at 1.52.",
    "ex": "13,140 MWh total ÷ 8,760 MWh IT = PUE 1.50.",
    "vs": "DCiE is the inverse (IT ÷ total), shown as a percent.",
    "test": "Ask for the period and the measurement points when someone quotes a very low PUE.",
    "see": [
      "wue",
      "cue",
      "economizer",
      "kwh",
      "pdu"
    ],
    "topics": [
      "cooling",
      "datacenter"
    ],
    "roles": [
      "dc-capacity",
      "pm"
    ],
    "imp": {
      "dc-capacity": "more"
    },
    "from": [
      "datacenter-ops-prep:pue",
      "pm-prep:pue"
    ],
    "also": [
      {
        "from": "pm-prep:pue",
        "term": "Power usage effectiveness",
        "short": "Total facility energy divided by IT equipment energy; 1.0 is the ideal.",
        "more": "DCiE is the inverse, IT divided by total, as a percentage. PUE is best for trending one facility over time, and lowering IT load can make PUE look worse.",
        "ex": "8,760 MWh total / 6,000 MWh IT = PUE 1.46, DCiE 68.5%.",
        "vs": "PUE measures how well energy reaches IT, not how productive the IT is.",
        "test": "Compute PUE from two numbers and explain why virtualization can raise it."
      }
    ]
  },
  {
    "id": "wue",
    "term": "WUE",
    "full": "water usage effectiveness",
    "topic": "cooling",
    "match": [
      "WUE",
      "water usage effectiveness"
    ],
    "short": "Site water use divided by IT energy, in liters per kWh.",
    "more": "A metric from The Green Grid. Cooling towers drive most of it.",
    "ex": "30 million liters a year ÷ 20 million kWh of IT energy = 1.5 L/kWh.",
    "vs": "PUE measures energy overhead; WUE measures water.",
    "test": "Lower is better. Dry coolers and air economizers lower WUE but may raise PUE in hot weather.",
    "see": [
      "pue",
      "cooling-tower"
    ],
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "skip"
    },
    "from": [
      "datacenter-ops-prep:wue"
    ]
  },
  {
    "id": "cue",
    "term": "CUE",
    "full": "carbon usage effectiveness",
    "topic": "cooling",
    "match": [
      "CUE",
      "carbon usage effectiveness"
    ],
    "short": "Carbon emissions from the data center's energy divided by IT energy, in kg CO2e per kWh.",
    "more": "A metric from The Green Grid. It equals the carbon intensity of the energy times PUE.",
    "ex": "Grid power at 0.4 kg CO2e/kWh and PUE 1.5 gives CUE 0.6.",
    "vs": "PUE ignores where the power comes from; CUE does not.",
    "test": "Mention it with renewable energy purchases.",
    "see": [
      "pue",
      "wue"
    ],
    "topics": [
      "cooling"
    ],
    "roles": [
      "dc-capacity"
    ],
    "imp": {
      "dc-capacity": "skip"
    },
    "from": [
      "datacenter-ops-prep:cue"
    ]
  },
  {
    "id": "refrigeration-cycle",
    "term": "Refrigeration cycle",
    "full": "",
    "topic": "cooling",
    "match": [
      "refrigeration cycle"
    ],
    "short": "Four steps that carry heat from a cold place to a warm one: compressor, condenser, expansion valve, evaporator.",
    "more": "The refrigerant takes up heat when it boils in the evaporator, and gives it off when it turns into a liquid in the condenser. The energy goes in at the compressor.",
    "ex": "A chiller runs this cycle to make cold water, and a CRAC runs it inside its own box.",
    "vs": "Evaporative cooling needs no refrigerant and no compressor: water evaporates and takes the heat with it.",
    "test": "Heat goes in at the evaporator and out at the condenser.",
    "see": [
      "chiller",
      "crac",
      "wet-bulb"
    ],
    "topics": [
      "cooling",
      "datacenter"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "from": [
      "dc-ops-2026-12-24:refrigeration-cycle"
    ]
  },
  {
    "id": "wet-bulb",
    "term": "Wet bulb temperature",
    "full": "",
    "topic": "cooling",
    "match": [
      "wet bulb",
      "wet-bulb",
      "wet bulb temperature"
    ],
    "short": "The lowest temperature that evaporation alone can reach in the air of that moment.",
    "more": "A thermometer with a wet cloth around it shows it. The drier the air, the further it is below the dry bulb.",
    "ex": "At 90 °F and 50% humidity the wet bulb is about 75 °F, so a cooling tower can't make its water colder than that.",
    "vs": "Dry bulb is what a normal thermometer shows.",
    "test": "At 100% humidity the two are the same, and evaporation cools nothing.",
    "see": [
      "cooling-tower",
      "economizer",
      "refrigeration-cycle"
    ],
    "topics": [
      "cooling",
      "datacenter"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "from": [
      "dc-ops-2026-12-24:wet-bulb"
    ]
  },
  {
    "id": "blowdown",
    "term": "Blowdown",
    "full": "",
    "topic": "cooling",
    "match": [
      "blowdown"
    ],
    "short": "Water that a cooling tower drains on purpose, because its minerals have become too strong.",
    "more": "When water evaporates, the minerals stay behind. Too strong, they form scale on the tubes and cause corrosion. Fresh water, called make-up, takes the place of what is drained.",
    "ex": "A controller measures the conductivity of the water, and opens the drain when it is above the set point.",
    "vs": "Evaporation takes the heat away. Blowdown only keeps the water clean.",
    "test": "Fewer blowdowns save water, but only as far as the water treatment allows.",
    "see": [
      "cooling-tower",
      "wue"
    ],
    "topics": [
      "cooling",
      "datacenter"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "from": [
      "dc-ops-2026-12-24:blowdown"
    ]
  }
]);

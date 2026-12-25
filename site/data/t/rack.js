// Term cards, primary topic Rack, power, and cabling. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "ab-feed",
    "term": "A and B feeds",
    "topic": "rack",
    "match": [
      "A and B feeds",
      "A/B feed",
      "A feed",
      "B feed"
    ],
    "short": "Two independent power paths to each rack, so one can fail without dropping servers.",
    "more": "In 2N each path can carry the full load. A server's two power supplies go one to each feed.",
    "ex": "PSU 1 on PDU A, PSU 2 on PDU B.",
    "vs": "N+1 has one spare unit; 2N duplicates the whole path.",
    "test": "Both cords on one PDU defeats the redundancy.",
    "see": [
      "rack-pdu"
    ],
    "zh": "双路供电",
    "py": "shuānglù gōngdiàn",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:ab-feed"
    ]
  },
  {
    "id": "blanking",
    "term": "Blanking panel",
    "topic": "rack",
    "local": true,
    "match": [
      "blanking panel",
      "blanking panels",
      "filler",
      "fillers"
    ],
    "short": "A plate that closes an empty U so hot exhaust does not recirculate to the front.",
    "more": "Missing panels cause bypass and recirculation and raise inlet temperature. Drive bays and power supply bays use fillers for the same reason.",
    "ex": "After removing a server, fit a blank in the gap.",
    "vs": "Containment seals whole aisles; blanking seals one rack.",
    "test": "ASHRAE recommended inlet: 18 to 27 C.",
    "see": [
      "hot-aisle"
    ],
    "zh": "盲板",
    "py": "mángbǎn",
    "topics": [
      "rack",
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:blanking"
    ]
  },
  {
    "id": "optic",
    "term": "Optic (transceiver)",
    "topic": "rack",
    "match": [
      "optic",
      "optics",
      "transceiver",
      "transceivers",
      "SFP",
      "SFP+",
      "SFP28",
      "QSFP28"
    ],
    "short": "A plug-in module that turns electrical signals into light for fiber.",
    "more": "SFP+ 10G, SFP28 25G, QSFP28 100G (4 lanes), QSFP-DD and OSFP 400G and up. DOM reports Tx and Rx power in dBm.",
    "ex": "Rx -40 dBm means no light arrives.",
    "vs": "A DAC is copper twinax with the ends built on; it has no separate optic.",
    "test": "Never look into an optic or fiber end.",
    "see": [
      "fiber"
    ],
    "zh": "光模块",
    "py": "guāng mókuài",
    "zhSrc": "https://www.h3c.com/cn/d_202208/1666054_30005_0.htm",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:optic"
    ]
  },
  {
    "id": "fiber",
    "term": "Fiber types",
    "topic": "rack",
    "match": [
      "fiber",
      "single-mode",
      "multimode",
      "OM3",
      "OM4"
    ],
    "short": "Single-mode (9 micron core, yellow) for long reach; multimode (50 micron, aqua for OM3 and OM4) for short reach.",
    "more": "10GBASE-SR: 300 m OM3, 400 m OM4. 10GBASE-LR: 10 km single-mode. APC connectors are green, UPC are blue; never mate them.",
    "ex": "Inspect, clean, re-inspect before every connection.",
    "vs": "Copper Cat6A carries 10GBASE-T to 100 m.",
    "test": "Never use cotton swabs; keep dust caps on.",
    "see": [
      "optic"
    ],
    "zh": "光纤",
    "py": "guāngxiān",
    "zhTw": "光纖",
    "zhSrc": "https://www.cisco.com/c/zh_cn/support/docs/optical/synchronous-digital-hierarchy-sdh/51834-cleanfiber2.html",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:fiber"
    ]
  },
  {
    "id": "patch-cord",
    "term": "Patch cord",
    "topic": "rack",
    "match": [
      "patch cord",
      "patch cords",
      "patch cable",
      "patch cables"
    ],
    "short": "A short cable between a device port and a patch panel or another device.",
    "more": "Label both ends with both termination points (TIA-606 practice).",
    "ex": "Label: C14-PP2-17 / C14-SW1-07.",
    "vs": "Permanent links run inside walls or trays between panels.",
    "test": "Trace both ends before you remove a cable.",
    "see": [
      "fiber"
    ],
    "zh": "跳线",
    "py": "tiàoxiàn",
    "zhSrc": "https://www.h3c.com/cn/d_202208/1666054_30005_0.htm",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:patch-cord"
    ]
  },
  {
    "id": "bend-radius",
    "term": "Bend radius",
    "topic": "rack",
    "match": [
      "bend radius"
    ],
    "short": "The tightest curve a cable may take without damage or loss.",
    "more": "TIA-568, the cabling standard: UTP at least 4 times its diameter, unless the maker gives another value. Fiber is more sensitive; tight bends cause loss that a visual fault locator can show.",
    "ex": "A fiber pinched in a rack door shows high loss.",
    "vs": "Cable length limits are separate from bend limits.",
    "test": "Do not zip-tie fiber tightly.",
    "see": [
      "fiber"
    ],
    "zh": "弯曲半径",
    "py": "wānqū bànjìng",
    "zhSrc": "https://networkingdocs.hpe.com/documentation/cn/zh/hardware/100g-optics-cables-guide/optics/topics/task/maintaining-fiber-optic-cables.html",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:bend-radius"
    ]
  },
  {
    "id": "iec-c13-c19",
    "term": "C13 and C19 connectors",
    "full": "IEC 60320 appliance couplers",
    "topic": "rack",
    "local": true,
    "match": [
      "C13",
      "C14",
      "C19",
      "C20"
    ],
    "short": "The standard power connectors between servers and rack PDUs: C13 and C14 for most servers, C19 and C20 for high-power ones.",
    "more": "C13 and C19 are the female ends; C14 and C20 are the male inlets they plug into. Under IEC ratings, C13 carries 10 A and C19 16 A. Under UL ratings in North America, C13 carries 15 A and C19 20 A. The two pairs are keyed differently and do not mate.",
    "ex": "A jumper cord with a C14 plug at one end and a C13 at the other links a PDU's C13 outlet to a server's C14 inlet.",
    "vs": "C19 and C20 are larger and carry more current, so a C13 cord will not fit a C20 inlet.",
    "test": "C13 is 10 A or 15 A and C19 is 16 A or 20 A, depending on which standard rates them.",
    "see": [
      "ab-feed"
    ],
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "dc-it-2026-12-23:iec-c13-c19"
    ]
  },
  {
    "id": "cat6a",
    "term": "Cat6 and Cat6A",
    "full": "Category 6 and Category 6A twisted-pair copper cable",
    "topic": "rack",
    "match": [
      "Cat6A",
      "Cat6"
    ],
    "short": "Copper Ethernet cable categories. Cat6A carries 10GBASE-T over the full 100 m channel; Cat6 only about 55 m.",
    "more": "A channel is at most 100 m: a 90 m permanent link plus patch cords. Cat6 carries 10 Gb/s for about 55 m, or 37 m in bundles with heavy alien crosstalk (noise picked up from neighboring cables). Wire both ends to the same scheme, T568A or T568B.",
    "ex": "A 10GBASE-T run of 80 m through the cable tray needs Cat6A.",
    "vs": "Fiber carries 10 Gb/s and more much farther, and electrical noise does not affect it.",
    "test": "Know the 100 m channel limit, and that Cat6 falls short at 10 Gb/s.",
    "see": [
      "patch-cord",
      "fiber"
    ],
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "dc-it-2026-12-23:cat6a"
    ]
  },
  {
    "id": "mpo",
    "term": "MPO",
    "full": "Multi-fiber push-on connector (MTP is a brand of MPO)",
    "topic": "rack",
    "match": [
      "MPO",
      "MTP"
    ],
    "short": "A fiber connector that holds 12, 16 or 24 fibers, used for parallel optics and trunk cables.",
    "more": "Parallel optics from 40G to 400G send and receive on several fibers at once through one MPO. Trunk cables between patch panels use it too. Polarity must line up each transmit fiber with a receive fiber at the far end. Inspect and clean the end face like any other fiber.",
    "ex": "A 100G short-reach optic that uses parallel fibers takes one 12-fiber MPO instead of an LC pair.",
    "vs": "An LC duplex connector carries two fibers, one for each direction.",
    "test": "An MPO link that stays down after cleaning may have the wrong polarity, not a bad optic.",
    "see": [
      "fiber",
      "optic"
    ],
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "dc-it-2026-12-23:mpo"
    ]
  },
  {
    "id": "structured-cabling",
    "term": "Structured cabling",
    "topic": "rack",
    "match": [
      "structured cabling"
    ],
    "short": "A planned cable system for a building or data center: fixed cables end at patch panels or outlets, and short patch cords make the last connection.",
    "more": "The fixed cables stay in place, and changes are made with the patch cords at their ends. With Category 6A (Cat6A) copper cable, the fixed part (the permanent link) is at most 90 m, and the whole path with its cords (the channel) at most 100 m. Horizontal cabling runs to the outlets or server racks, and backbone cabling connects the rooms or areas that hold the patch panels. In a data center, the main distribution area holds the core switches, and horizontal distribution areas usually connect the servers to them.",
    "ex": "A Cat6A channel is 95 m long: 85 m of fixed cable between two patch panels, plus a 5 m patch cord at each end. When the server needs another switch port, a technician moves one patch cord, and the 85 m of fixed cable stay in place.",
    "vs": "Point-to-point cabling runs one cable directly from device to device, with no patch panel between them. A direct cable is simple for devices in the same rack or in two neighboring racks, but it often can't be reused when equipment moves.",
    "test": "Good patch cords can hide a bad permanent link, so technicians test the fixed part on its own.",
    "see": [
      "patch-cord",
      "cat6a",
      "fiber"
    ],
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "missing-concepts-2026-12-24:structured-cabling"
    ]
  }
]);

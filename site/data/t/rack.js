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
      "rack"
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
    "zhSrc": "https://h3c.com/cn/d_202208/1666054_30005_0.htm",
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
    "zhSrc": "https://h3c.com/cn/d_202208/1666054_30005_0.htm",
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
    "more": "TIA-568.0-D: UTP at least 4 times its diameter. Fiber is more sensitive; tight bends cause loss that a visual fault locator can show.",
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
  }
]);

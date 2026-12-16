// Quiz questions, primary topic Rack, power, and cabling. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "rk-01",
    "t": "rack",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "q": "How tall is one rack unit (1U) in a standard 19-inch rack?",
    "o": [
      "1 in (25.4 mm)",
      "1.75 in (44.45 mm)",
      "2 in (50.8 mm)",
      "48 mm"
    ],
    "a": [
      1
    ],
    "e": "The EIA-310 rack unit is 1.75 in, or 44.45 mm. The OCP Open Rack V3 specification supports both this EIA-310-D unit and its own 48 mm OpenU. A 2U server is 3.5 in tall.",
    "w": [
      "1 in is too small.",
      "",
      "2 in is too large.",
      "48 mm is the OCP OpenU, not the EIA rack unit."
    ],
    "s": "https://opencompute.org/documents/open-rack-base-specification-version-3-pdf",
    "from": [
      "technician-prep:rk-01"
    ]
  },
  {
    "id": "rk-02",
    "t": "rack",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "q": "You are filling an empty rack. Where do the heaviest devices go?",
    "o": [
      "At the top, so they are easy to reach",
      "At the bottom of the rack",
      "In the middle",
      "Anywhere, weight does not matter"
    ],
    "a": [
      1
    ],
    "e": "IBM's rack safety notice says to always install the heaviest devices at the bottom of the rack and to install stabilizer brackets. A top-heavy rack can tip when a server is pulled out on its rails.",
    "w": [
      "Heavy gear at the top raises the centre of gravity and the tip risk.",
      "",
      "The bottom is lowest and most stable.",
      "Weight distribution decides whether a rack tips."
    ],
    "s": "https://www.ibm.com/docs/en/STAKKZ/safety_rack.html",
    "from": [
      "technician-prep:rk-02"
    ]
  },
  {
    "id": "rk-03",
    "t": "rack",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "q": "You need to service two servers in the same rack. Both are on sliding rails. What is the rule?",
    "o": [
      "Pull both out at once to save time",
      "Extend only one device at a time",
      "Remove the stabilizer first",
      "Pull the top one out first, then the bottom one, together"
    ],
    "a": [
      1
    ],
    "e": "IBM says not to pull out more than one drawer at a time, and HP manuals say the rack can become unstable if more than one component is extended. Slide one out, service it, slide it back, then do the next.",
    "w": [
      "Two extended devices shift weight forward and can tip the rack.",
      "",
      "The stabilizer is what keeps the rack from tipping.",
      "Any two extended at once is the danger."
    ],
    "s": "https://www.ibm.com/docs/en/STAKKZ/safety_rack.html",
    "from": [
      "technician-prep:rk-03"
    ]
  },
  {
    "id": "rk-06",
    "t": "rack",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "q": "Which IEC 60320 connector pair is rated 16 A (IEC) and is common on high-power servers and PDUs?",
    "o": [
      "C13 and C14",
      "C19 and C20",
      "C7 and C8",
      "C5 and C6"
    ],
    "a": [
      1
    ],
    "e": "C13/C14 are rated 10 A and C19/C20 are rated 16 A under IEC. North American C19/C20 cordsets are often rated 20 A. The two pairs are keyed differently and do not mate.",
    "w": [
      "C13 and C14 are 10 A.",
      "",
      "C7 and C8 are small figure-8 connectors for low power.",
      "C5 and C6 are small cloverleaf connectors for low power."
    ],
    "s": "https://kb.netapp.com/on-prem/ontap/OHW/OHW-KBs/What_are_AC_power_cables_and_common_IEC_60320_connector_types",
    "from": [
      "technician-prep:rk-06"
    ]
  },
  {
    "id": "rk-08",
    "t": "rack",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "q": "A server has two power supplies on A and B feeds. Both supplies need replacing. What does the Lenovo procedure say?",
    "o": [
      "Pull both, then install both new ones",
      "Replace one at a time; do not disconnect the second until the first new supply's output LED is lit",
      "Shut down the whole rack first",
      "Unplug the B feed at the PDU"
    ],
    "a": [
      1
    ],
    "e": "With two supplies, one can carry the load while you swap the other. Lenovo says to replace them one at a time and wait for the replaced unit's output LED to light before disconnecting the other. Pulling both drops the server.",
    "w": [
      "Pulling both removes all power and drops the server.",
      "",
      "One at a time keeps the server and its neighbours running.",
      "Cutting a feed at the PDU affects every server on that feed."
    ],
    "s": "https://pubs.lenovo.com/sr650-v3/remove_a_hot-swap_power_supply",
    "from": [
      "technician-prep:rk-08"
    ]
  },
  {
    "id": "rk-09",
    "t": "rack",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "q": "What is Cisco's rule before you connect a fiber connector?",
    "o": [
      "Blow on it",
      "Inspect, clean, re-inspect, then connect",
      "Connect it, then clean if errors appear",
      "Wipe it on your shirt"
    ],
    "a": [
      1
    ],
    "e": "Cisco says to inspect, clean and re-inspect every connector before connecting it. A 1 micrometre particle on a single-mode core can block about 1 percent of the light. Clean dry first and use a fresh part of the wipe each time.",
    "w": [
      "Breath adds moisture and contamination.",
      "",
      "Mating a dirty connector can transfer dirt and scratch both ends.",
      "Cloth adds lint and oil."
    ],
    "s": "https://www.cisco.com/c/en/us/support/docs/optical/synchronous-digital-hierarchy-sdh/51834-cleanfiber2.html",
    "from": [
      "technician-prep:rk-09"
    ]
  },
  {
    "id": "rk-10",
    "t": "rack",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "q": "A link light is off and someone suggests looking into the optic to see if it is lit. What is the correct response?",
    "o": [
      "Look quickly with one eye",
      "Never look into a fiber or optic port; check light with the switch DOM readings or a power meter",
      "Use a magnifier to see better",
      "Look only at single-mode optics"
    ],
    "a": [
      1
    ],
    "e": "Fiber lasers can be invisible. Cisco says never to look into a fiber while the system lasers are on, and warns against unfiltered magnifiers. Use the transceiver readings (`show interfaces transceiver detail` on Cisco IOS XE) or a power meter.",
    "w": [
      "There is no safe quick look; the light may be invisible.",
      "",
      "Magnifiers concentrate the light and raise the risk.",
      "Single-mode lasers are not safer to look at."
    ],
    "s": "https://www.cisco.com/c/en/us/support/docs/optical/synchronous-digital-hierarchy-sdh/51834-cleanfiber2.html",
    "from": [
      "technician-prep:rk-10"
    ]
  },
  {
    "id": "rk-11",
    "t": "rack",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "q": "What should you never use to clean a fiber connector, according to the FOA?",
    "o": [
      "Lint-free wipes",
      "Cotton swabs or cloth",
      "A purpose-made click cleaner",
      "Reagent-grade isopropyl alcohol with a lint-free pad"
    ],
    "a": [
      1
    ],
    "e": "The FOA says never to use cotton swabs or cloth, which leave fibres and residue, and to keep dust caps on every unused connector. Use lint-free wipes or cleaners made for the job.",
    "w": [
      "Lint-free wipes are the right tool.",
      "",
      "Click cleaners are made for this.",
      "FOA allows 99 percent IPA with lint-free pads."
    ],
    "s": "https://thefoa.org/tech/ref/termination/cleaning.html",
    "from": [
      "technician-prep:rk-11"
    ]
  },
  {
    "id": "rk-12",
    "t": "rack",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "q": "A fiber connector has a green body. Another has a blue body. Can you mate them?",
    "o": [
      "Yes, colour does not matter",
      "No; green is APC (8 degree angle) and blue is UPC, and mating them damages the end faces and causes loss",
      "Yes, if you clean them first",
      "Only for multimode"
    ],
    "a": [
      1
    ],
    "e": "APC connectors are green with an 8 degree angled end face, and UPC connectors are blue with a flat end face. Connector vendor guides say never to mate APC with UPC: the air gap causes high loss and can damage the ends.",
    "w": [
      "The colour shows the end face type.",
      "",
      "Cleaning does not fix the angle mismatch.",
      "Multimode is almost always UPC; the rule holds everywhere."
    ],
    "s": "https://www.l-com.com/resources/blog/apc-vs-upc-fiber-connectors",
    "from": [
      "technician-prep:rk-12"
    ]
  },
  {
    "id": "rk-13",
    "t": "rack",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "q": "What is the standard reach of 10GBASE-SR on OM4 multimode fiber?",
    "o": [
      "33 m",
      "400 m",
      "10 km",
      "40 km"
    ],
    "a": [
      1
    ],
    "e": "10GBASE-SR reaches 300 m on OM3 and 400 m on OM4. The older OM1 fiber reaches only 33 m. Longer runs use single-mode fiber with an LR optic.",
    "w": [
      "33 m is the old OM1 figure.",
      "",
      "10 km is 10GBASE-LR on single-mode.",
      "40 km is an extended-reach single-mode optic."
    ],
    "s": "https://ethernetalliance.org/blog/2012/06/13/10gbe-standardized-to-400-meters-on-om4-fiber/",
    "from": [
      "technician-prep:rk-13"
    ]
  },
  {
    "id": "rk-14",
    "t": "rack",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "q": "TIA-606 labelling: where should a patch cable be labelled?",
    "o": [
      "Only at the switch end",
      "At both ends, with a label that identifies both termination points",
      "Only on the reel",
      "Labels are optional"
    ],
    "a": [
      1
    ],
    "e": "TIA-606 practice is a permanent, legible label at each end, naming both ends (for example cabinet, panel and port). Then a technician can trace a cable from either end without pulling it.",
    "w": [
      "A label at one end leaves the other end unknown.",
      "",
      "Reel labels are gone once the cable is cut.",
      "Panduit notes the standard calls patch cord labels optional, but best practice and most sites require them, because an unlabelled cable cannot be traced."
    ],
    "s": "https://www.panduit.com/content/dam/panduit/en/website/solutions/documents/data-center-id-infrastructure0.pdf",
    "from": [
      "technician-prep:rk-14"
    ]
  },
  {
    "id": "rk-15",
    "t": "rack",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "q": "A Cisco transceiver reading shows Rx power of -40.0 dBm. What does that most likely mean?",
    "o": [
      "Strong signal",
      "No light is being received",
      "Normal for single-mode",
      "The optic is too hot"
    ],
    "a": [
      1
    ],
    "e": "Rx power is the light reaching the receiver, in dBm. In Cisco's example output for `show interfaces transceiver detail`, -40.0 dBm sits far below the low alarm threshold of -13.9 dBm, which means no usable light arrives. Check the far-end Tx, the patching, polarity and cleanliness, one change at a time.",
    "w": [
      "Strong signal is near 0 dBm or slightly below.",
      "",
      "Normal single-mode Rx is a few dBm below 0, well above the alarm threshold.",
      "Temperature is a separate DOM reading."
    ],
    "s": "https://www.cisco.com/c/en/us/support/docs/ios-nx-os-software/ios-xe-17/226619-troubleshoot-transceivers-in-cisco-ios.html",
    "from": [
      "technician-prep:rk-15"
    ]
  }
]);

// Quiz questions, primary topic Rack, power, and cabling. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, imp (more, less or skip per role), q, x (exhibit), o (options), a (right option indexes), e (explanation),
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
    "imp": {
      "dc-tech": "less"
    },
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
    "imp": {
      "dc-tech": "more"
    },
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
    "imp": {
      "dc-tech": "more"
    },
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
    "imp": {
      "dc-tech": "less"
    },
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
    "e": "Under IEC, C13/C14 are rated 10 A and C19/C20 16 A. North American (UL) ratings are higher: 15 A for C13 and 20 A for C19. The two pairs are keyed differently and do not mate.",
    "w": [
      "C13 and C14 are rated 10 A under IEC, 15 A in North America.",
      "",
      "C7 and C8 are small figure-8 connectors for low power.",
      "C5 and C6 are small cloverleaf connectors for low power."
    ],
    "s": "https://www.interpower.com/ic/designers/in-depth-product-line-information/More-Information-on-IEC-60320-C13-Connectors.html",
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
    "imp": {
      "dc-tech": "more"
    },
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
    "imp": {
      "dc-tech": "more"
    },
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
    "imp": {
      "dc-tech": "more"
    },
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
    "imp": {
      "dc-tech": "less"
    },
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
    "imp": {
      "dc-tech": "less"
    },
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
    "imp": {
      "dc-tech": "less"
    },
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
    "imp": {
      "dc-tech": "less"
    },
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
    "imp": {
      "dc-tech": "more"
    },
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
    "e": "Rx power is the light reaching the receiver, in dBm. In Cisco's example, the low alarm threshold is -13.9 dBm. A value of -40.0 dBm is far below it, which means no usable light arrives. Check the far-end Tx, the patching, polarity and cleanliness, one change at a time.",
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
  },
  {
    "id": "rk-16",
    "t": "rack",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "A new 10GBASE-T copper link must run 90 m through the cable tray, plus patch cords. Which cable category supports 10 Gb/s over that whole channel?",
    "o": [
      "Cat6A",
      "Cat6",
      "Cat5e",
      "Any category, if the patch cords are short"
    ],
    "a": [
      0
    ],
    "e": "A copper Ethernet channel is at most 100 m: a 90 m permanent link plus patch cords. Cat6A carries 10GBASE-T over the full 100 m. Cat6 carries it only about 55 m, and as little as 37 m in bundles with heavy alien crosstalk, so a 90 m run needs Cat6A.",
    "w": [
      "",
      "Cat6 reaches only about 55 m at 10 Gb/s.",
      "Cat5e is meant for 1 Gb/s, not 10GBASE-T over this distance.",
      "The category of the permanent link limits the speed, whatever the patch cords are."
    ],
    "s": "https://www.panduit.com/content/dam/panduit/en/copper-systems/documents/coat9-sa-eng-extending-reach-copper-cabling-white-paper/extending-reach-copper-cabling-white-paper-coat9-sa-eng.pdf",
    "from": [
      "dc-it-2026-12-23:rk-16"
    ]
  },
  {
    "id": "rk-17",
    "t": "rack",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "A 100G optic in a switch takes one connector that holds 12 fibers, instead of a pair of LC fibers. What is that connector?",
    "o": [
      "MPO, also sold as MTP",
      "SC",
      "RJ45",
      "ST"
    ],
    "a": [
      0
    ],
    "e": "MPO connectors hold 12, 16 or 24 fibers. Parallel optics from 40G to 400G send and receive on several fibers at once, and trunk cables between patch panels use MPO too. Polarity matters: each transmit fiber has to reach a receive fiber at the other end. Inspect and clean MPO end faces like any other fiber.",
    "w": [
      "",
      "SC is a single-fiber push-pull connector, larger than LC.",
      "RJ45 is the copper Ethernet jack, not a fiber connector.",
      "ST is an older single-fiber connector with a twist lock."
    ],
    "s": "https://networkingdocs.hpe.com/documentation/us/en/hardware/400g-optics-cables-guide/optics/topics/concept/400g-connector-types.html",
    "from": [
      "dc-it-2026-12-23:rk-17"
    ]
  },
  {
    "id": "rk-18",
    "t": "rack",
    "topics": [
      "rack",
      "datacenter"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "The order for a cross-connect and its letter of authorization (LOA) name port 12 on the other party's panel. A cable is already in port 12. What do you do?",
    "o": [
      "Unplug the cable, because the letter names this port",
      "Use port 13, which is free, and note it in the ticket",
      "Leave it, put the order on hold and ask for a free port",
      "Plug in the new cable as soon as the old link shows no light"
    ],
    "a": [
      2
    ],
    "e": "The cable may carry somebody's traffic. The letter is good for the port that it names, so the other party has to name a free one, and the letter has to show it. Write down what you found, with the label on the cable.",
    "w": [
      "The letter lets your customer use the port. It doesn't let you cut off somebody else.",
      "The letter doesn't cover port 13, and it can be reserved for another customer.",
      "",
      "No light can mean a device that is switched off, or a second path that waits."
    ],
    "s": "https://docs.equinix.com/digital-loa/xc-loa-create/",
    "from": [
      "research/66-check-datacenter-supply.md#R3"
    ]
  },
  {
    "id": "rk-19",
    "t": "rack",
    "topics": [
      "rack",
      "datacenter"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "A new cross-connect is in. From panel to panel the light is good, and transmit reaches receive. But the customer's link stays down. Where is the fault most likely?",
    "o": [
      "In the cable between the two panels, so you pull a new one",
      "Behind one of the panels: a patch cord, an optic, or a port that is off",
      "In the letter of authorization, which has run out by now",
      "In the label, which names the wrong customer"
    ],
    "a": [
      1
    ],
    "e": "The test shows that the part between the panels works. What is left is behind them: the patch cord (the short cable to the device), the optic (the small module that sends the light), or a port that is not switched on. That part belongs to the customer or to the other party, so tell them what you measured.",
    "w": [
      "The test has just shown that light gets through this cable.",
      "",
      "The letter is a permission. It doesn't change what the light does.",
      "A wrong label leads to wrong work later. It doesn't stop a link."
    ],
    "s": "https://docs.equinix.com/cross-connect/",
    "from": [
      "research/66-check-datacenter-supply.md#R3"
    ]
  },
  {
    "id": "rk-20",
    "t": "rack",
    "topics": [
      "rack",
      "datacenter"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "A drive in a customer's server has failed. The maker has sent a new one and wants the old one back. What do you do first with the old drive?",
    "o": [
      "Ship it today, so that the maker doesn't send a bill",
      "Lock it up, and ask whether it may leave the building",
      "Format it in another server, and ship it after that",
      "Throw it away, because it is broken anyway"
    ],
    "a": [
      1
    ],
    "e": "A failed drive can still hold the customer's data, and some support contracts let the customer keep it. So lock it up, ask, and write the answer into the ticket with both serial numbers. Then watch the date: under its basic warranty, Dell can charge if the old part is not back 10 days after the new one came.",
    "w": [
      "A bill for a late part does less harm than customer data that leaves the building.",
      "",
      "A failed drive often can't be erased, and another server is not the place to try it.",
      "Somebody could read the data, and the maker expects the drive back."
    ],
    "s": "https://www.dell.com/en-us/legal/lp/art-limited-hardware-warranties",
    "from": [
      "research/66-check-datacenter-supply.md#R3"
    ]
  },
  {
    "id": "rk-21",
    "t": "rack",
    "topics": [
      "rack",
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "A pallet of servers arrives. One box is crushed, and the driver wants your signature. What do you do?",
    "o": [
      "Sign, and call the carrier tomorrow",
      "Send the whole pallet back",
      "Write the damage on the delivery paper, take photos, and then sign",
      "Carry the box into the data hall and test the server first"
    ],
    "a": [
      2
    ],
    "e": "The note on the delivery paper and the photos are your proof that the box was damaged when it arrived. Then check what is inside, and report the damage the same day.",
    "w": [
      "A signature without a note says that everything arrived in good condition.",
      "The other servers can be fine. One crushed box is noted and checked.",
      "",
      "The note on the paper comes first. And packaging stays out of the data hall."
    ],
    "s": "https://www.manualslib.com/manual/457142/Hp-Rp7420.html?page=31",
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "rk-22",
    "t": "rack",
    "topics": [
      "rack",
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "The shock label on a box has turned red. What do you do?",
    "o": [
      "Refuse the delivery, because the server is broken",
      "Note it on the delivery paper, accept the box, and check what is inside",
      "Nothing, because these labels turn red by themselves",
      "Let the box cool down before you open it"
    ],
    "a": [
      1
    ],
    "e": "The maker of the label says: don't refuse the shipment, note it on the delivery receipt, and look for damage. If something is broken, keep the packaging and call the carrier.",
    "w": [
      "The label shows a hard hit. It doesn't show what happened inside.",
      "",
      "They turn red after a hard hit, so it is worth a look.",
      "The label reacts to a hit, and not to heat."
    ],
    "s": "https://spotsee.io/wp-content/uploads/2018/08/shockwatch-label-mounting-instructions-1.pdf",
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "rk-23",
    "t": "rack",
    "topics": [
      "rack",
      "supply"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "The record says that 4 power supplies are on the shelf. You count 3. What do you do first?",
    "o": [
      "Change the record to 3",
      "Order one more",
      "Nothing, because one part doesn't matter",
      "Look for the reason, such as a repair that nobody booked"
    ],
    "a": [
      3
    ],
    "e": "Look at what was taken last: a repair, a move to another shelf, a return. When the reason is clear, correct the record and note why.",
    "w": [
      "Then the number is right today, but the same mistake happens again.",
      "Maybe it lies on another shelf, or a colleague is using it right now.",
      "The next repair may count on it.",
      ""
    ],
    "s": "https://www.shopify.com/blog/cycle-count",
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "rk-24",
    "t": "rack",
    "topics": [
      "rack",
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "A rack goes out of service. One server in it has no owner, and nobody knows what it does. Your lead agrees to a test. What is the safest one?",
    "o": [
      "Switch it off, leave it in the rack for an agreed time, and see if anybody misses it",
      "Take it out today, because nobody claims it",
      "Erase its drives, and leave it switched on",
      "Leave the whole rack running until the owner is found"
    ],
    "a": [
      0
    ],
    "e": "If somebody complains, the server goes on again, and you know the owner. Microsoft did the same with servers that looked unused, and calls it a scream test.",
    "w": [
      "",
      "If somebody needs it after all, it is gone.",
      "If somebody needs it, the data is gone.",
      "That can take years. The other servers can go in the meantime."
    ],
    "s": "https://www.microsoft.com/insidetrack/blog/microsoft-uses-a-scream-test-to-silence-its-unused-servers/",
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "rk-25",
    "t": "rack",
    "topics": [
      "rack",
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "You empty a rack that is full of servers. In which order do you take them out?",
    "o": [
      "From the bottom up, because it is easier to reach",
      "All of them out on their rails first, then lift them off one by one",
      "From the top down, one at a time",
      "The oldest first, wherever they are"
    ],
    "a": [
      2
    ],
    "e": "The weight has to stay low, so the top goes first. Only one device is pulled out at a time, and heavy ones take two people or a lift.",
    "w": [
      "Then the weight stays at the top, and the rack can tip over.",
      "Several devices that are pulled out at once can tip the rack over.",
      "",
      "The age doesn't matter for the balance of the rack."
    ],
    "s": "https://www.ibm.com/docs/en/STAKKZ/safety_rack.html",
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "rk-26",
    "t": "rack",
    "topics": [
      "rack",
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "Your shift ends, and a repair is half done. What does a good handover look like?",
    "o": [
      "A line in the ticket: \"in progress\"",
      "What is done, what is open and what nobody may touch, said face to face and written down",
      "A call from home later, when you had time to think",
      "None, if the next shift has experience"
    ],
    "a": [
      1
    ],
    "e": "A safe handover is face to face, spoken and written, and both sides are responsible for it. The other person asks questions and says the important points back.",
    "w": [
      "The next person doesn't learn what is unplugged, or what to expect.",
      "",
      "Until then, somebody can touch the wrong thing.",
      "Experience doesn't tell them what you did in the last hour."
    ],
    "s": "https://www.hse.gov.uk/humanfactors/topics/shift-handover.htm",
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "rk-27",
    "t": "rack",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "A carrier offers you dark fiber. What do you get?",
    "o": [
      "A fiber that is damaged and gives no light",
      "A link with a fixed speed that the carrier runs for you",
      "A cable with a black jacket, for use outdoors",
      "Strands of fiber without the equipment that sends light: you bring your own"
    ],
    "a": [
      3
    ],
    "e": "Dark fiber is in the ground, but nothing sends light through it yet. You put your own optics at both ends, so you decide on the speed. With lit service, the carrier does that.",
    "w": [
      "It works. It only isn't in use yet.",
      "This is lit service: the carrier supplies the equipment and sells a speed.",
      "The name has nothing to do with the color of the cable.",
      ""
    ],
    "s": "https://www.law.cornell.edu/cfr/text/47/51.319",
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "rk-28",
    "t": "rack",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "In a rack, U10 to U20 are free, and U1 is at the bottom. A heavy storage unit (4U) and a lighter server (2U) go in, from U10 up and without a gap. Where do they go?",
    "o": [
      "Storage in U10 to U13, server in U14 to U15",
      "Server in U10 to U11, storage in U12 to U15",
      "Storage in U10 to U14, server in U15 to U16",
      "Server in U10 to U12, storage in U13 to U16"
    ],
    "a": [
      0
    ],
    "e": "The heavier one goes below. Count the first unit too: 4U from U10 are U10, U11, U12 and U13. If the site has a plan of the rack, the plan decides.",
    "w": [
      "",
      "The count is right, but the heavy unit is on top.",
      "U10 to U14 are five units, not four.",
      "U10 to U12 are three units, and the heavy unit is on top."
    ],
    "s": "https://www.ibm.com/docs/en/STAKKZ/safety_rack.html",
    "from": [
      "research/88-technician-online-test-2026-12-28.md"
    ]
  },
  {
    "id": "rk-29",
    "t": "rack",
    "topics": [
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "You have to change the same part in 1,200 servers. Why do you begin with ten of them?",
    "o": [
      "To find problems and the real time per server while only a few are at risk",
      "Because the first ten don't need a check",
      "Because ten servers fit in one rack",
      "To finish the easy ones before the deadline"
    ],
    "a": [
      0
    ],
    "e": "If the new part has a fault, ten servers show it, and not all of them. The first group also shows how long one server really takes, so the plan gets honest numbers.",
    "w": [
      "",
      "They need the most careful check of all.",
      "The size of the group has nothing to do with the rack.",
      "The group should be like the others, or it proves little."
    ],
    "s": "https://sre.google/workbook/canarying-releases/",
    "from": [
      "research/89-technician-learning-kit-2026-12-28.md"
    ]
  }
]);

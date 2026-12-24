// Term cards, primary topic Safety and procedure. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "esd",
    "term": "ESD",
    "full": "Electrostatic discharge",
    "topic": "safety",
    "local": true,
    "match": [
      "ESD",
      "electrostatic discharge",
      "static"
    ],
    "short": "A sudden flow of static charge that can damage chips.",
    "more": "ESDA: many parts are damaged below 100 V. People feel a discharge only from about 2,000 V. Damage is catastrophic (dead) or latent (weakened, fails later).",
    "ex": "Ground yourself with a tested wrist strap and keep parts in their bags until needed.",
    "vs": "Electrical shock is a hazard to you; ESD is mainly a hazard to the part.",
    "test": "\"I felt nothing\" does not mean no damage.",
    "see": [
      "wrist-strap"
    ],
    "zh": "静电释放",
    "py": "jìngdiàn shìfàng",
    "zhTw": "靜電放電",
    "zhSrc": "https://pubs.lenovo.com/sr650-v3/zh-CN/installation_guidelines",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:esd"
    ]
  },
  {
    "id": "wrist-strap",
    "term": "Wrist strap",
    "topic": "safety",
    "match": [
      "wrist strap",
      "wrist straps",
      "ESD strap"
    ],
    "short": "A band and ground cord that drain static from your body to a common ground point.",
    "more": "The cord has a current-limiting resistor, most often 1 megohm. Test it daily unless it is continuously monitored. Do not use near circuits of 250 V or more.",
    "ex": "Test at the station by the door before the first job of the shift.",
    "vs": "ESD flooring plus footwear is the other way to ground a person.",
    "test": "Why the resistor? To limit current if you touch something live.",
    "see": [
      "esd"
    ],
    "zh": "静电释放腕带",
    "py": "jìngdiàn shìfàng wàndài",
    "zhTw": "靜電放電腕帶",
    "zhSrc": "https://pubs.lenovo.com/sr650-v3/zh-CN/installation_guidelines",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:wrist-strap"
    ]
  },
  {
    "id": "loto",
    "term": "Lockout/tagout",
    "full": "LOTO",
    "topic": "safety",
    "match": [
      "lockout/tagout",
      "lockout",
      "LOTO"
    ],
    "short": "Locking and tagging an energy source off so nobody turns it on while someone works.",
    "more": "OSHA 1910.147 sets the program: preparation, shutdown, isolation, apply locks or tags, release stored energy, verify. Only authorized employees apply locks.",
    "ex": "Facilities lock out a breaker before work on a PDU feed.",
    "vs": "Unplugging a cord-and-plug server falls outside the standard when the plug stays under your exclusive control while you work.",
    "test": "Never remove or work around someone else's lock or tag. If the person has gone home, only the employer can have it removed, by a written procedure.",
    "see": [
      "qualified"
    ],
    "zh": "上锁挂牌",
    "py": "shàngsuǒ guàpái",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:loto"
    ]
  },
  {
    "id": "qualified",
    "term": "Qualified person",
    "topic": "safety",
    "match": [
      "qualified person",
      "qualified persons"
    ],
    "short": "Under OSHA, someone trained to work on or near exposed energized parts.",
    "more": "1910.333 says only qualified persons may work on parts that are not deenergized. Server technicians are usually not qualified electrical workers.",
    "ex": "A request to open a PDU or a breaker panel goes to a qualified electrician.",
    "vs": "Swapping a hot-swap power supply under a vendor procedure is not work on exposed live parts.",
    "test": "Decline, explain, escalate.",
    "see": [
      "loto"
    ],
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:qualified"
    ]
  },
  {
    "id": "arc-flash",
    "term": "Arc flash boundary",
    "topic": "safety",
    "match": [
      "arc flash"
    ],
    "short": "The distance from electrical equipment inside which an arc could cause a second-degree burn.",
    "more": "NFPA 70E sets it where incident energy reaches 1.2 cal/cm2. Arc temperatures can exceed 35,000 F.",
    "ex": "Switchgear labels show the arc flash boundary and the PPE required.",
    "vs": "Shock boundaries (limited and restricted approach) are separate.",
    "test": "Unqualified workers never cross the restricted approach boundary.",
    "see": [
      "qualified"
    ],
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:arc-flash"
    ]
  },
  {
    "id": "sanitize",
    "term": "Media sanitization",
    "topic": "safety",
    "match": [
      "sanitization",
      "sanitize",
      "degauss",
      "degaussing"
    ],
    "short": "Making data on a drive unrecoverable before it leaves control.",
    "more": "NIST SP 800-88 Rev. 2 (Sept 2025): clear (logical overwrite), purge (lab recovery infeasible; degaussing, crypto erase) and destroy (purge plus the media cannot store data). Degaussing works only on magnetic media, never on an SSD. Rev. 2 also says multi-pass overwrites are not needed.",
    "ex": "A failed drive is tagged and locked in a cage until it is purged, or destroyed by a method that the site's standard allows.",
    "vs": "Deleting files or formatting is not sanitization.",
    "test": "Degaussing is purge, not destroy, and only for magnetic media.",
    "see": [
      "rma"
    ],
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:sanitize"
    ]
  },
  {
    "id": "mop",
    "term": "MOP",
    "full": "Method of procedure",
    "topic": "safety",
    "match": [
      "MOP",
      "method of procedure",
      "SOP",
      "standard operating procedure"
    ],
    "short": "Step-by-step written instructions for one specific job, usually on live systems.",
    "more": "An SOP covers routine work in normal operation; an EOP covers emergencies. Uptime's data shows failure to follow procedures is the top human-error cause of outages.",
    "ex": "A MOP for a PDU swap lists checks, steps, rollback and who to call.",
    "vs": "A ticket says what to do; a MOP says exactly how.",
    "test": "If the hardware does not match the MOP, stop and ask.",
    "see": [
      "handover"
    ],
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:mop"
    ]
  },
  {
    "id": "handover",
    "term": "Shift handover",
    "topic": "safety",
    "match": [
      "handover",
      "shift handover",
      "handoff"
    ],
    "short": "Passing open work and risks to the next shift.",
    "more": "HSE: prepare, exchange two-way, cross-check; face to face, written plus verbal, with time to ask questions. Many accidents trace to handover failures.",
    "ex": "Ticket 48213: rebuild at 61%, do not reboot until 100%.",
    "vs": "A ticket update records the job; the handover makes sure a person picks it up.",
    "test": "State half-done work exactly: what is unplugged, drained or running.",
    "see": [
      "mop"
    ],
    "zh": "交接班",
    "py": "jiāojiēbān",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:handover"
    ]
  },
  {
    "id": "rma",
    "term": "RMA",
    "full": "Return merchandise authorization",
    "topic": "safety",
    "match": [
      "RMA",
      "return merchandise authorization"
    ],
    "short": "The vendor's approval and number for returning a failed part.",
    "more": "The failed part is tagged with the ticket and RMA numbers. Data-bearing parts may be kept and destroyed instead of returned, by contract.",
    "ex": "Old DIMM tagged with ticket 51077 and placed in the RMA cage.",
    "vs": "DOA (dead on arrival) is a new part that fails at first power-up; vendors have their own rules.",
    "test": "Record old and new serial numbers in every swap.",
    "see": [
      "sanitize",
      "bill-of-lading"
    ],
    "zh": "返修",
    "py": "fǎnxiū",
    "topics": [
      "safety",
      "supply"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "from": [
      "technician-prep:rma",
      "datacenter-ops-prep:rma"
    ],
    "also": [
      {
        "from": "datacenter-ops-prep:rma",
        "term": "RMA",
        "short": "The supplier's approval and tracking number for returning a failed or wrong item.",
        "more": "Ties the return shipment, the replacement, and any credit together.",
        "ex": "A failed UPS module ships back under RMA 55123; the replacement ships the same day.",
        "vs": "A credit memo is the accounting result, not the return approval.",
        "test": "Nebius names RMA in its logistics posting."
      }
    ]
  }
]);

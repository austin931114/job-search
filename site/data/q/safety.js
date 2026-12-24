// Quiz questions, primary topic Safety and procedure. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, imp (more, less or skip per role), q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "sf-01",
    "t": "safety",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "A coworker says: \"I touched the board and felt no shock, so there was no ESD damage.\" Why is this wrong?",
    "o": [
      "ESD only damages power supplies",
      "Many parts are damaged by less than 100 V, far below the level a person can feel",
      "ESD cannot happen in a data center",
      "Only a shock you can see causes damage"
    ],
    "a": [
      1
    ],
    "e": "ESDA says many devices are damaged below 100 V, and many disk drive parts below 10 V. People usually feel a discharge only at a few thousand volts (secondary sources give about 3,000 V). So a discharge you never felt can still kill or weaken a part.",
    "w": [
      "Boards, DIMMs, CPUs and drives are all sensitive.",
      "",
      "Charge builds up in any room where people walk and handle plastic.",
      "A visible spark needs far more voltage than it takes to damage a chip."
    ],
    "s": "https://www.esda.org/assets/Documents/FundamentalsPart1.pdf",
    "from": [
      "technician-prep:sf-01"
    ]
  },
  {
    "id": "sf-02",
    "t": "safety",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "What is a latent ESD defect?",
    "o": [
      "A part that is dead on arrival",
      "A part that was weakened by a discharge, still works, but may fail early",
      "A part with a missing label",
      "A failure caused by heat"
    ],
    "a": [
      1
    ],
    "e": "ESDA classes damage as catastrophic (the part stops working, usually caught at test) or latent (the part is degraded but still works, and its life may be shorter). Latent damage is hard to detect, which is why you handle parts correctly even when the server seems fine afterward.",
    "w": [
      "A dead part is catastrophic damage, not latent.",
      "",
      "Labels have nothing to do with ESD damage.",
      "Heat damage is a different failure mode."
    ],
    "s": "https://www.esda.org/assets/Documents/FundamentalsPart1.pdf",
    "from": [
      "technician-prep:sf-02"
    ]
  },
  {
    "id": "sf-03",
    "t": "safety",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "Why does a wrist strap ground cord have a resistor, most often 1 megohm, in it?",
    "o": [
      "To make the strap more comfortable",
      "To limit current through your body if you touch a live circuit",
      "To make static build up faster",
      "To measure your heart rate"
    ],
    "a": [
      1
    ],
    "e": "ESDA says most cords have a current-limiting resistor, most commonly 1 megohm. It still drains static, but it limits current if you touch something live. ESDA also says not to use wrist straps near circuits of 250 V or more.",
    "w": [
      "Comfort is not the reason.",
      "",
      "The cord drains static. It does not build it up.",
      "A wrist strap does not measure anything."
    ],
    "s": "https://esda.org/assets/Documents/Fundamentals-of-ESD-Part-3-Basic-ESD-Control-Procedures-and-Materials.pdf",
    "from": [
      "technician-prep:sf-03"
    ]
  },
  {
    "id": "sf-04",
    "t": "safety",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "How often should a wrist strap that you wear every day be tested, if there is no continuous monitor?",
    "o": [
      "Once a year",
      "Daily",
      "Only when it looks damaged",
      "Never"
    ],
    "a": [
      1
    ],
    "e": "ESDA says wrist straps used daily should be tested daily, at a test station, unless a continuous monitor is used. A broken cord looks the same as a good one, so the test is the only way to know.",
    "w": [
      "A year leaves months of unprotected work if the cord breaks.",
      "",
      "A broken conductor inside the cord is invisible.",
      "Untested straps give false confidence."
    ],
    "s": "https://esda.org/assets/Documents/Fundamentals-of-ESD-Part-3-Basic-ESD-Control-Procedures-and-Materials.pdf",
    "from": [
      "technician-prep:sf-04"
    ]
  },
  {
    "id": "sf-05",
    "t": "safety",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "A customer asks you to open the rack PDU and replace a breaker because the electrician is busy. You are a server technician. What do you do?",
    "o": [
      "Do it carefully with insulated gloves",
      "Decline, explain it needs a qualified electrical worker, and escalate to your lead",
      "Do it with the PDU still powered so servers stay up",
      "Ask a coworker to hold the panel while you do it"
    ],
    "a": [
      1
    ],
    "e": "OSHA 1910.333 says only qualified persons may work on parts that are not deenergized, and live parts must be deenergized and locked out before work. Server technicians swap cord-connected parts under vendor procedures. PDU internals, breakers, UPS and switchgear are for qualified electrical staff.",
    "w": [
      "Gloves do not make you a qualified person or make the work allowed.",
      "",
      "Working live is the most dangerous choice and needs a qualified person.",
      "A second unqualified person does not reduce the hazard."
    ],
    "s": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.333",
    "from": [
      "technician-prep:sf-05"
    ]
  },
  {
    "id": "sf-06",
    "t": "safety",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "skip"
    },
    "q": "Before working near exposed energized parts, what does OSHA 1910.333 say about rings and watches?",
    "o": [
      "Nothing",
      "Conductive jewelry and clothing may not be worn if they might contact exposed energized parts",
      "Only gold jewelry is allowed",
      "Watches are fine if they are waterproof"
    ],
    "a": [
      1
    ],
    "e": "1910.333(c)(8) bans conductive articles of jewelry and clothing, such as rings, watch bands, key chains and necklaces, where they might contact exposed energized parts. A ring can also catch on a rail. Many sites ask you to remove jewelry before rack work.",
    "w": [
      "The standard has a specific rule for this.",
      "",
      "Gold conducts electricity.",
      "Water resistance has nothing to do with electrical conduction."
    ],
    "s": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.333",
    "from": [
      "technician-prep:sf-06"
    ]
  },
  {
    "id": "sf-07",
    "t": "safety",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "Does OSHA set a maximum weight that one worker may lift?",
    "o": [
      "Yes, 50 lb",
      "Yes, 35 lb",
      "No; OSHA has no lifting limit standard, and the NIOSH equation (load constant 51 lb) is voluntary guidance",
      "Yes, 100 lb with a back belt"
    ],
    "a": [
      2
    ],
    "e": "An OSHA interpretation letter from 2013 says OSHA has no standard limiting how much a person may lift. The letter notes the NIOSH lifting equation gives a maximum load of 51 lb, which is then reduced for distance, height, twisting and frequency. Employers set their own limits: postings in this area use 25 lb to 50 lb for one person.",
    "w": [
      "50 lb appears in some job postings, but it is not an OSHA rule.",
      "This is not an OSHA rule.",
      "",
      "There is no such rule, and belts do not raise a limit."
    ],
    "s": "https://www.osha.gov/laws-regs/standardinterpretations/2013-06-04-0",
    "from": [
      "technician-prep:sf-07"
    ]
  },
  {
    "id": "sf-08",
    "t": "safety",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "According to the HPE ProLiant service guide, how many people are required to install a server into a rack?",
    "o": [
      "One, if it is a 1U server",
      "At least two for all rack server installations",
      "Three for all servers",
      "None; use the rails alone"
    ],
    "a": [
      1
    ],
    "e": "HPE says a minimum of two people are required for all rack server installations, and a third may be needed if the server goes above chest height. The server is unstable until it is fastened to the rails.",
    "w": [
      "HPE says two for all rack server installs, whatever the height.",
      "",
      "Three may be needed above chest height, but two is the minimum.",
      "Someone must lift and guide the server onto the rails."
    ],
    "s": "https://support.hpe.com/hpesc/public/api/document/c04504814",
    "from": [
      "technician-prep:sf-08"
    ]
  },
  {
    "id": "sf-09",
    "t": "safety",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "skip"
    },
    "q": "Data halls are loud. Under OSHA 1910.95, at what 8-hour average noise level must an employer run a hearing conservation program?",
    "o": [
      "70 dBA",
      "85 dBA",
      "90 dBA",
      "110 dBA"
    ],
    "a": [
      1
    ],
    "e": "85 dBA as an 8-hour time-weighted average is the action level for a hearing conservation program, including free hearing protection. 90 dBA for 8 hours is the permissible exposure limit. Wear the hearing protection your site provides.",
    "w": [
      "70 dBA is below the action level.",
      "",
      "90 dBA is the permissible exposure limit, not the action level.",
      "110 dBA is far above both levels."
    ],
    "s": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.95",
    "from": [
      "technician-prep:sf-09"
    ]
  },
  {
    "id": "sf-10",
    "t": "safety",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "Under NIST SP 800-88 Rev. 2, degaussing a hard drive is which kind of sanitization?",
    "o": [
      "Clear",
      "Purge",
      "Destroy",
      "It is not sanitization"
    ],
    "a": [
      1
    ],
    "e": "NIST defines clear (logical overwrite, protects against simple recovery), purge (recovery infeasible even with lab techniques) and destroy (purge plus the media can no longer store data). NIST's FAQ says degaussing is a physical purge technique, not destroy. Failed drives stay in custody until they are sanitized or destroyed under your site process.",
    "w": [
      "Clear uses normal read and write commands.",
      "",
      "Destroy also makes the media unusable. Degaussing is listed as purge.",
      "It is a recognized purge method."
    ],
    "s": "https://csrc.nist.gov/files/pubs/sp/800/88/r2/final/docs/sp800-88r2-faq.pdf",
    "from": [
      "technician-prep:sf-10"
    ]
  },
  {
    "id": "sf-11",
    "t": "safety",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "skip"
    },
    "q": "You climb a stepladder to reach overhead cable tray. What does OSHA 1910.23 require?",
    "o": [
      "Carry tools in both hands",
      "Face the ladder and keep at least one hand on it while climbing; do not stand on the top cap",
      "Stand on the top cap for extra height",
      "Lean the ladder on a rack"
    ],
    "a": [
      1
    ],
    "e": "1910.23 says to face the ladder, use at least one hand to grasp it when going up or down, not carry objects that make you lose balance, and not use the top step or cap of a stepladder. Inspect the ladder before use.",
    "w": [
      "You need a hand free for the ladder.",
      "",
      "The top step and cap are not for standing.",
      "A rack is not a ladder support and may move."
    ],
    "s": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.23",
    "from": [
      "technician-prep:sf-11"
    ]
  },
  {
    "id": "sf-12",
    "t": "safety",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "Uptime Institute's 2026 outage report looked at outages where human error played a part. Which cause did the most respondents name?",
    "o": [
      "Staff failing to follow procedures",
      "Cosmic rays",
      "Software licensing",
      "Too many technicians on shift"
    ],
    "a": [
      0
    ],
    "e": "In the 2026 report, 59% of respondents named staff failing to follow procedures, and 36% named incorrect procedures. Uptime treats human error as a factor in about nine out of ten outages. This is why interviewers test whether you follow the written procedure and stop when it does not match.",
    "w": [
      "",
      "This is not in the report.",
      "This is not in the report.",
      "Insufficient staff (25%) was named, which is the opposite of this."
    ],
    "s": "https://datacenter.uptimeinstitute.com/rs/711-RIA-145/images/2026.AnnualOutageAnalysis.pdf",
    "from": [
      "technician-prep:sf-12"
    ]
  },
  {
    "id": "sf-13",
    "t": "safety",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "You are about to replace a DIMM in a server. Does OSHA's lockout/tagout standard (1910.147) require you to put a lock on its power?",
    "o": [
      "Not if you unplug the cords and keep the plugs under your exclusive control while you work",
      "Yes: every piece of electrical equipment needs a lock, even when it is unplugged",
      "Only if the server has two power supplies",
      "No, because the parts inside a server run on low voltage"
    ],
    "a": [
      0
    ],
    "e": "OSHA 1910.147 does not cover work on cord-and-plug equipment when unplugging it controls the hazard and the plug stays under the exclusive control of the employee doing the work. So unplugging both cords and keeping them under your control is how a server is made safe. Lockout/tagout is for energy that cannot be controlled that way, such as hard-wired equipment, and only authorized employees apply the locks.",
    "w": [
      "",
      "The standard itself leaves out cord-and-plug equipment when unplugging controls the hazard and the plug stays under the worker's exclusive control.",
      "The number of power supplies does not decide it. With two supplies, both cords must come out, or the server is still live.",
      "The power supplies take line voltage, and the rule is about controlling the energy source, not its voltage inside."
    ],
    "s": "https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147",
    "from": [
      "dc-it-2026-12-23:sf-13"
    ]
  },
  {
    "id": "sf-14",
    "t": "safety",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "A failed SSD must be sanitized before it leaves the site, and it still accepts commands. Which method does NIST SP 800-88 Rev. 2 say does not work on it?",
    "o": [
      "Degaussing",
      "The drive's own sanitize command",
      "Cryptographic erase",
      "Physical destruction, such as melting"
    ],
    "a": [
      0
    ],
    "e": "Degaussing erases magnetic media with a strong magnetic field, so NIST counts it as purge only for magnetic drives. It does nothing to the flash memory in an SSD. For an SSD, purge uses the drive's own sanitize commands, such as a block erase or a cryptographic erase, and destroy means a method such as melting or burning. NIST advises against shredding for all but the least sensitive data, because a small piece of a modern chip can still hold data. Rev. 2 also says that multi-pass overwrites are not needed.",
    "w": [
      "",
      "The drive's sanitize command is a purge method for SSDs.",
      "Cryptographic erase is a purge method when the drive encrypts all its data and the key is destroyed.",
      "Destroy works when it ruins the memory chips themselves, as melting does, though it also ends the drive's life."
    ],
    "s": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-88r2.pdf",
    "from": [
      "dc-it-2026-12-23:sf-14"
    ]
  },
  {
    "id": "sf-15",
    "t": "safety",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "imp": {
      "dc-tech": "more",
      "dc-capacity": "less"
    },
    "q": "The fire panel shows a supervisory signal. What does it mean?",
    "o": [
      "Something needs a check, most often a fire system that is not ready, such as a closed sprinkler valve",
      "There is a fire, and everybody has to leave at once",
      "A part of the alarm system has a fault, such as a broken wire",
      "The panel tests itself, so nobody has to do anything"
    ],
    "a": [
      0
    ],
    "e": "Something that the panel watches is not as it should be. Most often a fire system is not ready, so it may not work in a fire. Read which device it is, tell your lead, and have the place checked.",
    "w": [
      "",
      "That is what an alarm says. But have the place checked: a smoke detector in an air duct often gives a supervisory signal too.",
      "That is a trouble signal.",
      "A supervisory signal always has a cause, and somebody has to find it."
    ],
    "s": "https://www.villageofpennyan.gov/uploads/1/2/3/8/123892065/nfpa-fire-alarm-basics-fact-sheet.pdf",
    "from": [
      "dc-ops-2026-12-24:sf-15"
    ]
  },
  {
    "id": "sf-16",
    "t": "safety",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "imp": {
      "dc-tech": "less",
      "dc-capacity": "less"
    },
    "q": "A data hall has pre-action sprinklers with a double interlock. A ladder breaks a sprinkler head, and no detector has tripped. What happens?",
    "o": [
      "No water enters the pipe, and the panel shows a signal",
      "Water comes out of the broken head at once",
      "Water comes out of all heads in the hall",
      "Gas floods the room instead"
    ],
    "a": [
      0
    ],
    "e": "With a double interlock, water enters the pipe only when a detector has tripped and a head has opened. Here the pipe only loses its air, and the panel reports that.",
    "w": [
      "",
      "That happens in a wet pipe system, where the pipes are always full.",
      "Each head opens alone, by heat. Only an open head lets water out.",
      "A gas system has its own detectors. A broken sprinkler head does not start it."
    ],
    "s": "https://www.vikinggroupinc.com/sites/default/files/documents/Preaction%20System%20Manual.pdf",
    "from": [
      "dc-ops-2026-12-24:sf-16"
    ]
  },
  {
    "id": "sf-17",
    "t": "safety",
    "topics": [
      "safety"
    ],
    "roles": [
      "dc-tech",
      "dc-capacity"
    ],
    "imp": {
      "dc-tech": "more",
      "dc-capacity": "less"
    },
    "q": "You replace a drive, and the alarm for a gas release sounds in the hall. What do you do?",
    "o": [
      "Leave at once, and take the others with you",
      "Finish the drive first, because the gas does not harm equipment",
      "Look for the fire first, and leave when you see flames",
      "Wait at your rack until somebody gives an order"
    ],
    "a": [
      0
    ],
    "e": "The alarm sounds before the gas comes, so that people can get out. Go back in only when the person in charge says that it is safe.",
    "w": [
      "",
      "The alarm is for people. It gives them time to get out before the gas comes.",
      "You don't know how much time is left before the release. Leave first.",
      "The alarm is the order to leave."
    ],
    "s": "https://www.ecfr.gov/current/title-29/section-1910.160",
    "from": [
      "dc-ops-2026-12-24:sf-17"
    ]
  }
]);

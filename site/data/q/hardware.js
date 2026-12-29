// Quiz questions, primary topic Server hardware and parts. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, imp (more, less or skip per role), q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "hw-01",
    "t": "hardware",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "skip"
    },
    "q": "On a Lenovo ThinkSystem server, a part has orange colour on it or next to it. What does the orange mark tell you?",
    "o": [
      "The part has failed and must be replaced",
      "The part can be hot-swapped while the server runs, if the server and operating system support it",
      "The part is a hazard and must never be touched",
      "Only the vendor may remove the part"
    ],
    "a": [
      1
    ],
    "e": "Lenovo marks hot-swap parts in orange. You can remove or install them with the server running, when the server and the operating system support hot-swap for that part. A hot-swap part still needs the right procedure, for example confirming the target first.",
    "w": [
      "Fault status comes from LEDs and logs, not from the colour of the plastic. An orange tab is there whether the part is healthy or not.",
      "",
      "Hazards are marked with safety labels and statements, not with orange touch points.",
      "Who may replace a part is set by its service tier in the parts list (CRU or FRU), not by the orange colour."
    ],
    "s": "https://pubs.lenovo.com/sr650-v3/installation_guidelines",
    "from": [
      "technician-prep:hw-01"
    ]
  },
  {
    "id": "hw-02",
    "t": "hardware",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "skip"
    },
    "q": "A Lenovo parts list marks the system board as \"F\" (FRU). What does that tier mean?",
    "o": [
      "The customer must replace it",
      "The customer may choose to replace it",
      "It must be installed only by trained service technicians",
      "It is a consumable part such as a battery"
    ],
    "a": [
      2
    ],
    "e": "Lenovo uses four tiers. Tier 1 CRU is the customer's job, Tier 2 CRU is optional for the customer, F (FRU) must be installed only by trained service technicians, and C is a consumable. The processor, heat sink and system board are FRUs on the SR665.",
    "w": [
      "That is Tier 1 CRU, used for parts like drives, power supplies, DIMMs and fans.",
      "That is Tier 2 CRU.",
      "",
      "Consumables are tier C. The CMOS battery is an example."
    ],
    "s": "https://pubs.lenovo.com/sr665/parts_list",
    "from": [
      "technician-prep:hw-02"
    ]
  },
  {
    "id": "hw-03",
    "t": "hardware",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "You are replacing a DIMM in a Lenovo SR650 V3. You have shut the server down and unplugged both power cords. What does the procedure say to do before you open the cover?",
    "o": [
      "Nothing, start at once",
      "Wait about 20 seconds after disconnecting the power cords",
      "Wait 30 minutes for the memory to cool",
      "Press the power button five times"
    ],
    "a": [
      1
    ],
    "e": "DIMMs are not hot-swap. The Lenovo procedure says to power off, disconnect the power cords and wait about 20 seconds before removing a memory module, as a fixed safety step. Then you wear an ESD strap and handle the module by the edges.",
    "w": [
      "Starting at once skips the drain time the procedure asks for.",
      "",
      "The procedure gives seconds, not minutes, and the reason is stored power, not heat.",
      "This is not part of the Lenovo procedure. Follow the written step, not a habit."
    ],
    "s": "https://pubs.lenovo.com/sr650-v3/remove_a_memory_module",
    "from": [
      "technician-prep:hw-03"
    ]
  },
  {
    "id": "hw-04",
    "t": "hardware",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "After you press a new DIMM into its slot, you see a small gap between the module and one retaining clip. What does that mean?",
    "o": [
      "It is normal; the clips never close fully",
      "The module is not seated; take it out and reinstall it",
      "The DIMM is the wrong speed",
      "The slot is faulty and the board must be replaced"
    ],
    "a": [
      1
    ],
    "e": "Lenovo says that if there is a gap between the module and the clips, the module is not correctly inserted. Open the clips, remove the module and reinsert it, pressing both ends firmly until both clips lock. A badly seated DIMM can cause POST memory errors.",
    "w": [
      "Both clips should close fully when the module is seated.",
      "",
      "Speed mismatch does not stop the clip from locking. The gap is a seating problem.",
      "Do not jump to a board replacement. Reseat first and test."
    ],
    "s": "https://pubs.lenovo.com/sr650-v3/install_a_memory_module",
    "from": [
      "technician-prep:hw-04"
    ]
  },
  {
    "id": "hw-05",
    "t": "hardware",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "A Lenovo server has only one power supply installed, and that power supply failed. Can you hot-swap it?",
    "o": [
      "Yes, power supplies are always hot-swap",
      "No; with a single power supply it is not hot-swap, so the server must be powered off first",
      "Yes, if you work in under 30 seconds",
      "Only if the second bay has a filler"
    ],
    "a": [
      1
    ],
    "e": "A power supply is hot-swap only when another power supply carries the load. Lenovo says that if only one power supply is installed, it is non-hot-swap, and you must turn the server off before removing it. Schedule the downtime with the owner of the server.",
    "w": [
      "Hot-swap needs redundancy. With one unit, pulling it removes all power.",
      "",
      "The 30 second limit belongs to the fan procedure, and no time limit makes a single power supply safe to pull.",
      "A filler keeps airflow right but does not supply power."
    ],
    "s": "https://pubs.lenovo.com/sr650-v3/remove_a_hot-swap_power_supply",
    "from": [
      "technician-prep:hw-05"
    ]
  },
  {
    "id": "hw-06",
    "t": "hardware",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "You are replacing a hot-swap fan in a Lenovo SR650 V3 while the server is running. What time limit does the procedure set?",
    "o": [
      "Complete the swap within 30 seconds",
      "Complete the swap within 10 minutes",
      "There is no limit while other fans run",
      "Complete the swap within 2 hours"
    ],
    "a": [
      0
    ],
    "e": "Lenovo says that when replacing a fan with the power on, complete the replacement within 30 seconds to keep the server cooled. Have the new fan out of its packaging and ready before you pull the old one.",
    "w": [
      "",
      "Ten minutes is far too long. The server can overheat.",
      "The procedure does set a limit, because cooling is reduced while the bay is empty.",
      "Two hours would risk a thermal shutdown."
    ],
    "s": "https://pubs.lenovo.com/sr650-v3/remove_the_system_fan",
    "from": [
      "technician-prep:hw-06"
    ]
  },
  {
    "id": "hw-07",
    "t": "hardware",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "You replace the CMOS battery in a Lenovo SR650 V3. What must you do after the server is back on?",
    "o": [
      "Nothing; settings are stored on the battery",
      "Reset the date and time, and check the UEFI settings",
      "Rebuild the RAID array",
      "Replace the system board"
    ],
    "a": [
      1
    ],
    "e": "The CMOS battery (a CR2032 coin cell on this server) keeps the real-time clock running when the server has no power. After a swap the date and time may be lost, so Lenovo tells you to set the date and time again. A clock that resets after every power loss is the classic sign of a dead CMOS battery.",
    "w": [
      "The battery powers the clock; it does not store your settings for you.",
      "",
      "The CMOS battery has nothing to do with the RAID array.",
      "A board swap is not needed for a coin cell change."
    ],
    "s": "https://pubs.lenovo.com/sr650-v3/install_the_cmos",
    "from": [
      "technician-prep:hw-07"
    ]
  },
  {
    "id": "hw-08",
    "t": "hardware",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "During a processor replacement, which rule from the Lenovo procedure applies to the processor socket?",
    "o": [
      "Clean the socket pins with your finger",
      "Do not touch the processor socket or the processor contacts",
      "Spray compressed air directly into the socket pins",
      "Apply thermal grease to the socket"
    ],
    "a": [
      1
    ],
    "e": "Lenovo says do not touch the processor socket or processor contacts, because contaminants such as skin oil can cause connection failures. Thermal grease goes between the processor top and the heat sink, never on the contacts. Processor work is a FRU task for trained technicians.",
    "w": [
      "Skin oil on the pins can cause a connection failure.",
      "",
      "This is not part of the procedure and can bend pins.",
      "Grease belongs on the top of the processor under the heat sink, never on the socket."
    ],
    "s": "https://pubs.lenovo.com/sr650-v3/install_the_microprocessor",
    "from": [
      "technician-prep:hw-08"
    ]
  },
  {
    "id": "hw-09",
    "t": "hardware",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "A server is hung and the operating system does not answer. Which component lets you power cycle it from the network without going to the rack?",
    "o": [
      "The RAID controller",
      "The baseboard management controller (BMC), such as iDRAC, iLO or XCC",
      "The TPM",
      "The CMOS battery"
    ],
    "a": [
      1
    ],
    "e": "The BMC is a small separate controller with its own network port. It works while the host OS is down and gives out-of-band power control, sensors, the event log and a remote console. With ipmitool you can run `chassis power status` or `chassis power cycle` against it.",
    "w": [
      "The RAID controller manages drives, not host power.",
      "",
      "The TPM stores keys and measurements, not power control.",
      "The coin cell only keeps the clock running."
    ],
    "s": "https://linux.die.net/man/1/ipmitool",
    "from": [
      "technician-prep:hw-09"
    ]
  },
  {
    "id": "hw-10",
    "t": "hardware",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "CompTIA Server+ lists hot-swappable hardware. Which item is NOT normally hot-swappable?",
    "o": [
      "Drives",
      "Power supplies",
      "Fans",
      "Processors"
    ],
    "a": [
      3
    ],
    "e": "Server+ SK0-005 objective 1.3 lists hot-swappable hardware as drives, cages, cards, power supplies and fans. Processors are replaced with the server powered off and unplugged, and on most vendor lists they are a FRU for trained technicians.",
    "w": [
      "Drives are the most common hot-swap part.",
      "Redundant power supplies are hot-swap when another unit carries the load.",
      "Many server fans are hot-swap, with a short time limit.",
      ""
    ],
    "s": "https://lecbyo.files.cmp.optimizely.com/download/1eba6d54bef111ef9480da43816a42bf",
    "from": [
      "technician-prep:hw-10"
    ]
  },
  {
    "id": "hw-11",
    "t": "hardware",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "skip"
    },
    "q": "On a Supermicro X13 board, the memory guide says to populate which slots first?",
    "o": [
      "The black slots",
      "The blue slots",
      "Any slot, order does not matter",
      "The slots farthest from the processor"
    ],
    "a": [
      1
    ],
    "e": "Supermicro's X13 memory guide says to install DIMMs in the blue slots first. Vendors differ: Dell and HPE say white slots or tabs first. Always read the memory population rules for the exact board, because a wrong order can lower performance or stop POST.",
    "w": [
      "The guide says blue first, then the others.",
      "",
      "Order matters for channel balance and sometimes for booting.",
      "The guide gives slot names and colours, not distance from the processor."
    ],
    "s": "https://www.supermicro.com/support/resources/memory/X13_B13_memory_config_guide.pdf",
    "from": [
      "technician-prep:hw-11"
    ]
  },
  {
    "id": "hw-12",
    "t": "hardware",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "You remove a failed drive from a Lenovo server and the replacement has not arrived. What does the procedure warn about the empty bay?",
    "o": [
      "Leave it empty until the part arrives",
      "Do not run the server more than two minutes with a bay empty; install a filler or a drive",
      "Put tape over the bay",
      "Empty bays improve airflow"
    ],
    "a": [
      1
    ],
    "e": "Lenovo warns not to leave a drive bay empty for more than two minutes while the server runs. Install a filler or a drive. Fillers keep air moving over the right parts; an open bay lets air bypass the components and can overheat the server.",
    "w": [
      "An empty bay disturbs cooling. The procedure gives a two minute limit.",
      "",
      "Tape is not a filler and does not direct airflow.",
      "Empty bays let air bypass the parts it should cool, which makes cooling worse."
    ],
    "s": "https://pubs.lenovo.com/sr650-v3/remove_a_hot-swap_drive",
    "from": [
      "technician-prep:hw-12"
    ]
  },
  {
    "id": "hw-13",
    "t": "hardware",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "Your team wants to script BMC tasks, such as reading sensors or powering servers on, across many servers over the network. Which interface is the newer standard for this?",
    "o": [
      "Redfish: a REST interface over HTTPS that returns JSON",
      "IPMI over LAN: a REST interface that returns XML",
      "SNMP traps sent by the operating system",
      "The serial console on the crash cart"
    ],
    "a": [
      0
    ],
    "e": "Redfish is the DMTF's standard for managing servers through the BMC. A client sends HTTPS requests and gets JSON back, and the DMTF describes Redfish as a secure replacement for IPMI over the network. IPMI, used with ipmitool, is the older standard and still common.",
    "w": [
      "",
      "IPMI is an older binary protocol, not a REST interface, and it does not return XML.",
      "SNMP traps report events. They are not the newer standard for scripting BMC tasks, and they come from the operating system only when it is up.",
      "A serial console reaches one server at a time, and someone has to be at the rack."
    ],
    "s": "https://www.dmtf.org/sites/default/files/standards/documents/DSP2044_1.0.4.pdf",
    "from": [
      "dc-it-2026-12-23:hw-13"
    ]
  },
  {
    "id": "hw-14",
    "t": "hardware",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "Three drives in the same server go offline within the same minute. What should you suspect first?",
    "o": [
      "A part they share, such as the backplane, the RAID controller or a cable between them",
      "Three unrelated drive failures",
      "The operating system's file system",
      "The network switch"
    ],
    "a": [
      0
    ],
    "e": "Drives rarely fail together by chance. When several drop at once, look at what they share: the backplane they plug into, the RAID controller or HBA, and the cables between them. CompTIA Server+ lists backplane failure and controller failure among the causes of hardware and storage problems. Read the controller log and the SEL before you replace any drive.",
    "w": [
      "",
      "Three failures in one minute by chance is far less likely than one shared fault.",
      "A file system problem does not take drives offline at the controller.",
      "The switch carries network traffic, not the link between the drives and their controller."
    ],
    "s": "https://lecbyo.files.cmp.optimizely.com/download/1eba6d54bef111ef9480da43816a42bf",
    "from": [
      "dc-it-2026-12-23:hw-14"
    ]
  },
  {
    "id": "hw-15",
    "t": "hardware",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "The power of a server fails without a warning. Which of these still has its content afterwards?",
    "o": [
      "The memory modules (DIMMs)",
      "An SSD",
      "The cache inside the processor",
      "None of them"
    ],
    "a": [
      1
    ],
    "e": "Memory that loses its content without power is called volatile. Drives, SSDs and other flash memory are non-volatile, so they keep it.",
    "w": [
      "Working memory is volatile: without power, its content is gone.",
      "",
      "It is volatile too, like the working memory.",
      "Drives keep their content without power. That is what they are for."
    ],
    "s": "https://csrc.nist.gov/glossary/term/volatile_memory",
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "hw-16",
    "t": "hardware",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "The air at the front of a server is cool, all fans turn fast, and one of its two processors is much too hot. What is the most likely cause?",
    "o": [
      "The heat sink of that processor does not sit well",
      "The cooling of the room has failed",
      "One power supply has failed",
      "A blanking panel is missing in the rack"
    ],
    "a": [
      0
    ],
    "e": "Cool air comes in and the fans turn, so the heat does not get from this one chip into the air. The heat sink, its thermal paste and the air baffle are the suspects.",
    "w": [
      "",
      "Then the air at the front would be warm, and the neighbors would be hot too.",
      "That doesn't heat one processor.",
      "That warms the air at the front."
    ],
    "s": "https://docs.oracle.com/en/servers/x86/x9-2/exa-database/troubleshooting-system-cooling-issues.html",
    "from": [
      "research/89-technician-learning-kit-2026-12-28.md"
    ]
  },
  {
    "id": "hw-17",
    "t": "hardware",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "You replaced a system board, and the server starts. What is still missing before you close the ticket?",
    "o": [
      "The serial number and the settings of the board, and a check that every part is seen",
      "Nothing, because the server starts",
      "A new power supply",
      "A new RAID array"
    ],
    "a": [
      0
    ],
    "e": "A new board doesn't know the serial number, the address of the BMC or the license. Then count the memory, drives, cards and power supplies, and read the log.",
    "w": [
      "",
      "A server can start and still miss a module or a card.",
      "The power supply moves to the new board, if it is good.",
      "Never create a new array on drives with data. That can destroy the data."
    ],
    "s": "https://pubs.lenovo.com/sr650-v3/install_the_processor_board",
    "from": [
      "research/89-technician-learning-kit-2026-12-28.md"
    ]
  }
]);

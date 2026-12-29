// Term cards, primary topic Server hardware and parts. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "server",
    "term": "Rack server",
    "topic": "hardware",
    "match": [
      "rack server",
      "rack servers"
    ],
    "short": "A server built to mount on rails in a 19-inch rack, sized in rack units such as 1U or 2U.",
    "more": "Inside: drives and backplane at the front, fans in the middle, processors and DIMMs, then risers, power supplies and ports at the rear. Air flows front to back.",
    "ex": "A 2U server holds up to 24 small drives at the front and two hot-swap power supplies at the rear.",
    "vs": "A blade server slides into a shared chassis that provides power and cooling; a tower stands on the floor.",
    "test": "Name the hot-swap parts (drives, power supplies, often fans) and the cold-swap parts (DIMMs, processors, system board).",
    "see": [
      "hot-swap",
      "rack-unit"
    ],
    "zh": "服务器",
    "py": "fúwùqì",
    "zhTw": "伺服器",
    "zhSrc": "https://pubs.lenovo.com/sr650-v3/zh-CN/hardware_replacement_procedures",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:server"
    ]
  },
  {
    "id": "hot-swap",
    "term": "Hot-swap",
    "topic": "hardware",
    "match": [
      "hot-swap",
      "hot swap",
      "hot-swappable",
      "hot-swapped"
    ],
    "short": "Removing or installing a part while the server keeps running.",
    "more": "Only some parts allow it, and only when the server and OS support it. A single power supply is never hot-swap, because nothing else carries the load. Lenovo marks hot-swap parts in orange.",
    "ex": "Swapping a failed drive in a RAID 6 array while the host keeps serving traffic.",
    "vs": "Cold swap means power off and unplug first, as for DIMMs and processors.",
    "test": "Hot-swap still has rules: confirm the target, and respect time limits (Lenovo: a fan within 30 seconds, an empty drive bay no longer than 2 minutes).",
    "see": [
      "fru",
      "psu"
    ],
    "zh": "热插拔",
    "py": "rèchābá",
    "zhTw": "熱抽換",
    "zhSrc": "https://pubs.lenovo.com/sr650-v3/zh-CN/installation_guidelines",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:hot-swap"
    ]
  },
  {
    "id": "fru",
    "term": "FRU",
    "full": "Field replaceable unit",
    "topic": "hardware",
    "match": [
      "FRU",
      "FRUs",
      "field replaceable unit"
    ],
    "short": "A part a service technician replaces on site as a whole unit.",
    "more": "Lenovo tiers parts: Tier 1 CRU (customer replaces), Tier 2 CRU (optional), F (FRU, trained technicians only), C (consumable). The BMC also keeps FRU inventory data: serial and part numbers.",
    "ex": "`ipmitool fru print` shows the serial and part numbers of the board and power supplies.",
    "vs": "A CRU is a customer replaceable unit, such as a drive or a power supply.",
    "test": "Processor, heat sink and system board are FRUs on Lenovo servers.",
    "see": [
      "hot-swap",
      "bmc"
    ],
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:fru"
    ]
  },
  {
    "id": "dimm",
    "term": "DIMM",
    "full": "Dual inline memory module",
    "topic": "hardware",
    "match": [
      "DIMM",
      "DIMMs",
      "memory module",
      "memory modules"
    ],
    "short": "A memory stick. Servers use ECC registered DIMMs (RDIMMs).",
    "more": "Install by the vendor population order (Supermicro X13: blue slots first; Dell and HPE: white first). Press both ends until both clips lock. Never touch the gold contacts.",
    "ex": "Slot A1 on CPU 1. The BMC log names the slot when it reports a memory error.",
    "vs": "A slot fault stays with the slot; a DIMM fault follows the module when you swap it.",
    "test": "DIMMs are cold swap: power off, unplug all cords, wait (Lenovo: 20 seconds), wear an ESD strap.",
    "see": [
      "ecc",
      "esd"
    ],
    "zh": "内存条",
    "py": "nèicún tiáo",
    "zhTw": "記憶體模組",
    "zhSrc": "https://pubs.lenovo.com/sr650-v3/zh-CN/memory_module_replacement",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:dimm"
    ]
  },
  {
    "id": "cpu",
    "term": "Processor",
    "topic": "hardware",
    "match": [
      "processor",
      "processors",
      "CPU",
      "CPUs"
    ],
    "short": "The main chip that runs code. Servers often have two, each with its own DIMM slots.",
    "more": "Replacement is a FRU job. Do not touch the socket or contacts. Thermal grease goes between the processor and the heat sink. Lenovo uses a Torx T30 driver and a set nut order.",
    "ex": "A DIMM in a slot that belongs to an empty processor socket is not used.",
    "vs": "The heat sink is the metal block that cools it; the processor is the chip under it.",
    "test": "Socket pins bend easily. Bent pins mean a board replacement.",
    "see": [
      "heatsink",
      "fru"
    ],
    "zh": "处理器",
    "py": "chǔlǐqì",
    "zhTw": "處理器",
    "zhSrc": "https://pubs.lenovo.com/sr650-v3/zh-CN/hardware_replacement_procedures",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:cpu"
    ]
  },
  {
    "id": "heatsink",
    "term": "Heat sink",
    "topic": "hardware",
    "match": [
      "heat sink",
      "heat sinks",
      "heatsink",
      "heatsinks"
    ],
    "short": "The finned metal block on a processor that moves heat into the airflow.",
    "more": "It needs a thin, even layer of thermal grease. A badly seated heat sink causes overheating and throttling.",
    "ex": "Lenovo's guide: when you fit a new processor to a reused heat sink, put four dots of grease on top of the processor, each about 0.1 ml. A new heat sink comes with grease already applied.",
    "vs": "Fans move the air; the heat sink transfers the heat into it.",
    "test": "Server+ lists an improperly seated heat sink as a cause of overheating.",
    "see": [
      "cpu"
    ],
    "zh": "散热器",
    "py": "sànrèqì",
    "zhTw": "散熱槽",
    "zhSrc": "https://pubs.lenovo.com/sr650-v3/zh-CN/hardware_replacement_procedures",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:heatsink"
    ]
  },
  {
    "id": "backplane",
    "term": "Backplane",
    "topic": "hardware",
    "match": [
      "backplane",
      "backplanes"
    ],
    "short": "The board behind the drive bays that the drives plug into.",
    "more": "It connects drives to the RAID controller or HBA and powers them. A backplane fault can make several drives drop at once.",
    "ex": "Three drives on one backplane go offline together: suspect the backplane or its cable before three drives.",
    "vs": "The controller manages the array; the backplane only connects the drives.",
    "test": "Several drive failures at once point at a shared part.",
    "see": [
      "raid-controller"
    ],
    "zh": "背板",
    "py": "bèibǎn",
    "zhTw": "背板",
    "zhSrc": "https://pubs.lenovo.com/sr650-v3/zh-CN/hardware_replacement_procedures",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:backplane"
    ]
  },
  {
    "id": "riser",
    "term": "Riser card",
    "topic": "hardware",
    "match": [
      "riser",
      "risers",
      "riser card",
      "riser cards"
    ],
    "short": "A board that turns a slot on the system board sideways, so PCIe cards fit in a low server.",
    "more": "A card that is not detected may be on a riser that is not seated.",
    "ex": "A NIC on riser 1 does not show in `lspci`: reseat the riser.",
    "vs": "The PCIe card is the device; the riser only carries it.",
    "test": "Mainland and Taiwan words differ here: 转接卡 and 擴充卡.",
    "see": [
      "nic"
    ],
    "zh": "转接卡",
    "py": "zhuǎnjiēkǎ",
    "zhTw": "擴充卡",
    "zhSrc": "https://pubs.lenovo.com/sr650-v3/zh-CN/hardware_replacement_procedures",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:riser"
    ]
  },
  {
    "id": "psu",
    "term": "Power supply",
    "full": "Power supply unit (PSU)",
    "topic": "hardware",
    "match": [
      "power supply",
      "power supplies",
      "PSU",
      "PSUs"
    ],
    "short": "The unit that turns AC from the PDU into the DC the server uses. Servers usually have two.",
    "more": "Each supply has its own cord, ideally on separate A and B feeds. Lenovo LEDs: input green = AC present, output green = normal, error yellow = fault.",
    "ex": "Input LED off: no AC reaches the supply. Check the cord and feed first.",
    "vs": "The PDU distributes power in the rack; the PSU is inside the server.",
    "test": "Replace one at a time. With a single supply, it is not hot-swap.",
    "see": [
      "rack-pdu",
      "ab-feed"
    ],
    "zh": "电源模块",
    "py": "diànyuán mókuài",
    "zhTw": "電源供應器",
    "zhSrc": "https://pubs.lenovo.com/sr650-v3/zh-CN/server_rear_view",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:psu"
    ]
  },
  {
    "id": "cmos",
    "term": "CMOS battery",
    "topic": "hardware",
    "match": [
      "CMOS battery",
      "coin cell",
      "CMOS"
    ],
    "short": "A coin cell (often CR2032) that keeps the clock running when the server has no power.",
    "more": "When it dies, the date resets after each power loss. Lenovo lists it as a consumable. Lithium batteries need correct disposal.",
    "ex": "After a CMOS battery swap, set the date, the time and any passwords again.",
    "vs": "The RAID cache battery protects write cache; the CMOS battery only keeps the clock.",
    "test": "Clock resets after power loss: think CMOS battery.",
    "see": [
      "fru"
    ],
    "zh": "CMOS 电池",
    "py": "CMOS diànchí",
    "zhTw": "CMOS 電池",
    "zhSrc": "https://pubs.lenovo.com/sr650-v3/zh-CN/hardware_replacement_procedures",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:cmos"
    ]
  },
  {
    "id": "nic",
    "term": "NIC",
    "full": "Network interface card",
    "topic": "hardware",
    "match": [
      "NIC",
      "NICs",
      "network card"
    ],
    "short": "The card or chip that connects the server to the network.",
    "more": "Server NICs often take SFP28 or QSFP28 optics or DAC cables. `ethtool` shows link and speed in Linux.",
    "ex": "`ethtool -p eth3` blinks the port LED to find it.",
    "vs": "The BMC has its own management port, separate from the data NICs.",
    "test": "Card not in `lspci`: hardware or seating. In `lspci` but no interface: driver or firmware.",
    "see": [
      "optic",
      "bmc"
    ],
    "zh": "网卡",
    "py": "wǎngkǎ",
    "zhSrc": "https://support.huaweicloud.com/bms_faq/bms_faq_0001.html",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:nic"
    ]
  },
  {
    "id": "bmc",
    "term": "BMC",
    "full": "Baseboard management controller",
    "topic": "hardware",
    "match": [
      "BMC",
      "BMCs",
      "iDRAC",
      "iLO",
      "XCC",
      "iBMC"
    ],
    "short": "A small computer on the system board that manages the server out of band, even when the OS is down.",
    "more": "Vendors name it iDRAC (Dell), iLO (HPE), XCC (Lenovo), iBMC (Huawei, xFusion). It gives remote power control, sensors, the event log and a remote console, over IPMI or Redfish.",
    "ex": "`ipmitool -I lanplus -H <bmc-address> -U <user> chassis power status`",
    "vs": "The BIOS or UEFI starts the host; the BMC runs separately all the time.",
    "test": "Chinese vendors keep \"BMC\" in English in Chinese text.",
    "see": [
      "sel",
      "ipmi"
    ],
    "zh": "BMC",
    "py": "BMC",
    "zhSrc": "https://pubs.lenovo.com/sr655/zh-CN/bmc_error_messages",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:bmc"
    ]
  },
  {
    "id": "uid",
    "term": "UID LED",
    "full": "Unit identification LED",
    "topic": "hardware",
    "match": [
      "UID",
      "identify LED",
      "locate LED",
      "system ID LED"
    ],
    "short": "A blue light you or a remote engineer turn on to find one server among many.",
    "more": "Turned on by a button, the BMC web page or `ipmitool chassis identify`. Drive locate LEDs do the same for one bay.",
    "ex": "`ipmitool chassis identify force` keeps it on until you turn it off.",
    "vs": "The error LED shows a fault; the UID only says \"this one\".",
    "test": "Use the UID plus the serial number to confirm the target before you touch anything.",
    "see": [
      "bmc"
    ],
    "zh": "UID 灯",
    "py": "UID dēng",
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:uid"
    ]
  },
  {
    "id": "redfish",
    "term": "Redfish",
    "topic": "hardware",
    "match": [
      "Redfish"
    ],
    "short": "The DMTF's standard for managing servers through the BMC: HTTPS requests that return JSON.",
    "more": "Redfish gives scripts and tools one interface for power control, sensors, logs, firmware and inventory across vendors. The DMTF describes it as a secure replacement for IPMI over the network. Current Dell, HPE and Lenovo BMCs support it.",
    "ex": "`curl -k -u <user> https://<bmc-address>/redfish/v1/Systems` lists the systems that the BMC manages.",
    "vs": "IPMI, used with ipmitool, is the older binary protocol; Redfish is a REST interface with JSON.",
    "test": "Know what it is for. A technician interview does not ask you to write Redfish calls.",
    "see": [
      "bmc",
      "ipmi"
    ],
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "dc-it-2026-12-23:redfish"
    ]
  },
  {
    "id": "volatile-memory",
    "term": "Volatile memory",
    "full": "",
    "topic": "hardware",
    "match": [
      "volatile memory",
      "non-volatile memory"
    ],
    "short": "Memory that loses its content when the power goes off, such as the DIMMs of a server.",
    "more": "Drives, SSDs and other flash memory are non-volatile: they keep their content without power.",
    "ex": "After a power failure, the files on the SSD are still there. What was only in memory is gone.",
    "vs": "Memory (volatile) is fast and holds what the server works on. Storage (non-volatile) keeps it.",
    "test": "A RAID controller protects its write cache with a battery or with flash memory, because the cache is volatile.",
    "see": [
      "dimm",
      "drive",
      "nvme"
    ],
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "fpga",
    "term": "FPGA",
    "full": "Field-programmable gate array",
    "topic": "hardware",
    "match": [
      "FPGA",
      "FPGAs"
    ],
    "short": "A chip whose circuits are set by a program after it was made, and can be changed again.",
    "more": "A company can build a function of its own into it, for example for network traffic. In a server it usually sits on a card.",
    "ex": "A network card with an FPGA filters traffic before it gets to the processor.",
    "vs": "A processor runs one instruction after the other. In an FPGA, the function is the circuit itself.",
    "test": "For a technician it is a card like others: slot, power, airflow, firmware.",
    "see": [
      "cpu",
      "nic"
    ],
    "topics": [
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  }
]);

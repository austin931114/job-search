// Term cards, primary topic Fault diagnosis. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "sel",
    "term": "SEL",
    "full": "System event log",
    "topic": "diag",
    "match": [
      "SEL",
      "system event log"
    ],
    "short": "The BMC's log of hardware events: memory errors, power loss, temperature alarms, boots.",
    "more": "Each entry has a time, a sensor and an event. Read it with `ipmitool sel elist`. Save it before anyone clears it.",
    "ex": "Several correctable ECC entries on DIMM A3, then an uncorrectable one right before a reboot.",
    "vs": "The OS log (`journalctl`) shows the OS view; the SEL works even when the OS cannot start.",
    "test": "Never clear the SEL until the evidence is saved in the ticket.",
    "see": [
      "bmc",
      "ecc"
    ],
    "zh": "系统事件日志",
    "py": "xìtǒng shìjiàn rìzhì",
    "zhTw": "系統事件日誌",
    "zhSrc": "https://pubs.lenovo.com/sr655/zh-CN/bmc_error_messages",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:sel"
    ]
  },
  {
    "id": "ipmi",
    "term": "IPMI",
    "full": "Intelligent Platform Management Interface",
    "topic": "diag",
    "match": [
      "IPMI",
      "ipmitool"
    ],
    "short": "The older standard way to talk to a BMC; `ipmitool` is the common client.",
    "more": "Over the network use `-I lanplus`. Avoid `-P` on the command line because other users can see it. Redfish is the newer REST API.",
    "ex": "`ipmitool sdr type Temperature` lists temperature sensors and readings.",
    "vs": "Redfish does the same jobs over HTTPS with JSON.",
    "test": "Thresholds: lnr, lcr, lnc below; unc, ucr, unr above.",
    "see": [
      "bmc",
      "sel"
    ],
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:ipmi"
    ]
  },
  {
    "id": "ecc",
    "term": "ECC",
    "full": "Error-correcting code memory",
    "topic": "diag",
    "match": [
      "ECC",
      "correctable error",
      "correctable errors",
      "uncorrectable error",
      "uncorrectable errors"
    ],
    "short": "Memory that detects errors and fixes the small ones, at least every single-bit error, as they happen.",
    "more": "Corrected errors were fixed and the system ran on. Uncorrected errors could not be fixed: data was lost or the system may halt. A rising corrected count on one DIMM is a warning: often a planned restart lets the memory repair itself, and if not, the DIMM is replaced.",
    "ex": "`ras-mc-ctl --error-count` shows corrected and uncorrected counts per DIMM.",
    "vs": "A swap test separates a DIMM fault from a slot fault.",
    "test": "Read the maker's step for the message before you move the DIMM. The repair is planned for the slot where it is now.",
    "see": [
      "dimm",
      "sel"
    ],
    "zh": "可纠正错误",
    "py": "kě jiūzhèng cuòwù",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:ecc"
    ]
  },
  {
    "id": "post",
    "term": "POST",
    "full": "Power-on self-test",
    "topic": "diag",
    "local": true,
    "match": [
      "POST"
    ],
    "short": "The checks firmware runs at power-on before it loads the OS.",
    "more": "POST finds missing memory, failed processors or missing boot devices, and reports codes on a screen, LEDs or the BMC.",
    "ex": "An H3C alarm reads \"系统POST检测到无内存\": POST found no memory.",
    "vs": "An OS crash happens after POST, during or after boot.",
    "test": "After any part swap, watch POST before you hand the server back.",
    "see": [
      "dimm"
    ],
    "zh": "POST",
    "py": "POST",
    "zhSrc": "https://www.h3c.com/cn/d_202104/1397764_30005_0.htm",
    "topics": [
      "diag",
      "itsupport",
      "hiring"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:post"
    ]
  },
  {
    "id": "alarm",
    "term": "Alarm severity",
    "topic": "diag",
    "local": true,
    "match": [
      "critical alarm",
      "alarm",
      "alarms"
    ],
    "short": "How serious a BMC alert is.",
    "more": "H3C uses three levels: minor (轻微), major (严重) and critical (紧急). Huawei and H3C say 告警 for alarm; Lenovo says 警报.",
    "ex": "A fan failure may raise a major alarm; a power loss on both supplies raises a critical one.",
    "vs": "In H3C wording 严重 is the middle level, not the top.",
    "test": "\"Critical alarm\" in Chinese is 紧急告警 for H3C.",
    "see": [
      "sel"
    ],
    "zh": "告警",
    "py": "gàojǐng",
    "zhSrc": "https://www.h3c.com/cn/d_202104/1397764_30005_0.htm",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:alarm"
    ]
  },
  {
    "id": "firmware",
    "term": "Firmware",
    "topic": "diag",
    "match": [
      "firmware"
    ],
    "short": "Software stored on a device: BIOS or UEFI, BMC, RAID controller, NIC, drive.",
    "more": "Firmware mismatches cause odd faults. Updates follow a change process because a failed update can brick a part.",
    "ex": "A Dell power supply LED blinking green during a firmware update means do not unplug it.",
    "vs": "Drivers run in the OS; firmware runs on the device.",
    "test": "Never pull power during a firmware update.",
    "see": [
      "bmc"
    ],
    "zh": "固件",
    "py": "gùjiàn",
    "zhTw": "韌體",
    "zhSrc": "https://www.h3c.com/cn/d_202104/1397764_30005_0.htm",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:firmware"
    ]
  },
  {
    "id": "troubleshoot",
    "term": "Troubleshooting method",
    "topic": "diag",
    "match": [
      "troubleshooting method",
      "troubleshooting methodology"
    ],
    "short": "The ordered steps CompTIA teaches for fixing a fault.",
    "more": "Server+ SK0-005: identify the problem and scope, theory, test, plan, implement or escalate (one change at a time), verify, root cause analysis, document.",
    "ex": "Swapping two DIMMs to see if the errors follow the module is \"test the theory\".",
    "vs": "A+ uses a six-step version without a separate root cause step.",
    "test": "One change at a time, and reverse a change that did not help.",
    "see": [
      "ecc"
    ],
    "zh": "故障诊断",
    "py": "gùzhàng zhěnduàn",
    "zhSrc": "https://pubs.lenovo.com/sr650-v3/zh-CN/problem_determination",
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:troubleshoot"
    ]
  },
  {
    "id": "minimum-config",
    "term": "Minimum configuration",
    "topic": "diag",
    "match": [
      "minimum configuration",
      "minimum config"
    ],
    "short": "The fewest parts a server needs to power on and finish POST, used to find a failing part.",
    "more": "Remove everything else and see whether the server POSTs, then add parts back one at a time. The last part added before the fault returns is the suspect. Dell's manuals list it for each model, for example one processor in socket 1, one DIMM in slot A1, one power supply and the system board.",
    "ex": "A server with eight new DIMMs will not POST. With one DIMM in A1 it POSTs, and it fails again when the fifth DIMM goes back in.",
    "vs": "A swap test moves one suspect part to see whether the fault follows it; a minimum configuration starts from almost nothing.",
    "test": "Read the SEL and the LEDs first. Strip the server down only when they do not name the part.",
    "see": [
      "post",
      "troubleshoot"
    ],
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "dc-it-2026-12-23:minimum-config"
    ]
  },
  {
    "id": "beep-code",
    "term": "Beep code and POST code",
    "topic": "diag",
    "match": [
      "beep code",
      "POST code"
    ],
    "short": "A pattern of beeps, or a code on the screen or on a small display on the board, that firmware gives when POST stops.",
    "more": "The firmware vendor sets the codes, so they differ between vendors and between firmware generations. Write down the exact pattern or code and look it up in the manual for that server or board. Servers also report POST errors on LEDs, on an LCD panel or in the BMC log.",
    "ex": "Supermicro publishes a guide to the AMI POST codes on its boards.",
    "vs": "An entry in the SEL is stored and can be read later; a beep pattern is heard only while it plays.",
    "test": "Never read a code from another vendor's chart.",
    "see": [
      "post",
      "sel"
    ],
    "topics": [
      "diag"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "dc-it-2026-12-23:beep-code"
    ]
  }
]);

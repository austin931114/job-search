// Term cards, primary topic Drives and RAID. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "raid",
    "term": "RAID",
    "full": "Redundant array of independent disks",
    "topic": "storage",
    "match": [
      "RAID",
      "RAID 0",
      "RAID 1",
      "RAID 5",
      "RAID 6",
      "RAID 10"
    ],
    "short": "Combining drives so the array survives drive failures, runs faster, or both.",
    "more": "RAID 0: no redundancy. RAID 1: mirror. RAID 5: 3 drives minimum, survives 1. RAID 6: 4 minimum, survives 2. RAID 10: 4 minimum, half the capacity.",
    "ex": "Eight 4 TB drives in RAID 10 give 16 TB usable.",
    "vs": "RAID is not a backup: deleting a file deletes it on every member.",
    "test": "In a degraded RAID 5, pulling the wrong drive loses the array.",
    "see": [
      "degraded",
      "rebuild"
    ],
    "zh": "RAID",
    "py": "RAID",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:raid"
    ]
  },
  {
    "id": "degraded",
    "term": "Degraded array",
    "topic": "storage",
    "local": true,
    "match": [
      "degraded"
    ],
    "short": "An array still serving data after a drive failure, but with less or no redundancy left.",
    "more": "Replace the failed drive soon. In Linux `/proc/mdstat` shows `[U_]`; `mdadm --detail --test` exits 1.",
    "ex": "`md0 : active raid1 sdb1[1](F) sda1[0]`",
    "vs": "A failed (offline) array no longer serves data.",
    "test": "Confirm the target twice before pulling a drive from a degraded array.",
    "see": [
      "raid",
      "rebuild"
    ],
    "zh": "降级",
    "py": "jiàngjí",
    "topics": [
      "storage",
      "safety"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:degraded"
    ]
  },
  {
    "id": "rebuild",
    "term": "Rebuild",
    "topic": "storage",
    "local": true,
    "match": [
      "rebuild",
      "rebuilding",
      "resync",
      "recovery"
    ],
    "short": "The array copying or recalculating data onto a replacement drive.",
    "more": "The array is still exposed during the rebuild. Large drives take hours. Wait until it reaches 100% before rebooting.",
    "ex": "Supermicro SYS-822GA-NGR3: red LED blinking 1 Hz means rebuild (drives with RSTe support).",
    "vs": "A hot spare starts a rebuild on its own without a technician.",
    "test": "Do not reboot or pull drives during a rebuild.",
    "see": [
      "hot-spare"
    ],
    "zh": "重建",
    "py": "chóngjiàn",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:rebuild"
    ]
  },
  {
    "id": "hot-spare",
    "term": "Hot spare",
    "topic": "storage",
    "match": [
      "hot spare",
      "hot spares"
    ],
    "short": "An idle drive the controller uses at once to rebuild when a member fails.",
    "more": "After the rebuild onto the spare, the replaced drive may become the new spare.",
    "ex": "A RAID 6 array with one hot spare.",
    "vs": "A cold spare sits on the shelf and needs a person to install it.",
    "test": "Know which bay holds the spare before you pull anything.",
    "see": [
      "rebuild"
    ],
    "zh": "热备盘",
    "py": "rèbèi pán",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:hot-spare"
    ]
  },
  {
    "id": "raid-controller",
    "term": "RAID controller",
    "topic": "storage",
    "match": [
      "RAID controller",
      "RAID card",
      "HBA",
      "StorCLI"
    ],
    "short": "The card that runs hardware RAID and presents arrays to the OS.",
    "more": "Broadcom StorCLI: `/c0/eall/sall show` lists drives, `start locate` blinks a bay, `show rebuild` shows progress. An HBA passes drives through without RAID.",
    "ex": "`storcli /c0/e252/s3 start locate`",
    "vs": "Software RAID (Linux md) runs in the OS.",
    "test": "Never run delete or factory-reset commands to \"check\" something.",
    "see": [
      "raid"
    ],
    "zh": "RAID 控制卡",
    "py": "RAID kòngzhìkǎ",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:raid-controller"
    ]
  },
  {
    "id": "smart",
    "term": "S.M.A.R.T.",
    "full": "Self-Monitoring, Analysis and Reporting Technology",
    "topic": "storage",
    "match": [
      "SMART",
      "S.M.A.R.T.",
      "smartctl"
    ],
    "short": "The drive's own health counters and verdict.",
    "more": "`smartctl -H` gives a health verdict. Attributes 5 (reallocated), 197 (pending) and 198 (offline uncorrectable) rising are early warnings even when the verdict says PASSED.",
    "ex": "`smartctl -a /dev/sdd`",
    "vs": "Interface CRC errors (attribute 199) point at the cable, not the media.",
    "test": "A failing verdict means failed or failing within 24 hours.",
    "see": [
      "degraded"
    ],
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:smart"
    ]
  },
  {
    "id": "drive",
    "term": "Drive",
    "topic": "storage",
    "match": [
      "HDD",
      "SSD",
      "hard drive",
      "hard drives"
    ],
    "short": "A hard disk (HDD) or solid-state drive (SSD) in a carrier in a front bay.",
    "more": "Interfaces: SATA, SAS and NVMe. U.2, U.3 and E1.S are form factors, the shape and connector of a drive, not interfaces. Leave no bay empty longer than the vendor allows; use a filler.",
    "ex": "Match the serial on the carrier label to `lsblk -o NAME,SERIAL`.",
    "vs": "The carrier (tray) is the frame; the drive is inside it.",
    "test": "A failed drive is data-bearing media and stays in custody.",
    "see": [
      "smart",
      "sanitize"
    ],
    "zh": "硬盘",
    "py": "yìngpán",
    "zhTw": "硬碟",
    "zhSrc": "https://pubs.lenovo.com/sr650-v3/zh-CN/hardware_replacement_procedures",
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "technician-prep:drive"
    ]
  },
  {
    "id": "nvme",
    "term": "NVMe",
    "full": "Non-Volatile Memory Express",
    "topic": "storage",
    "match": [
      "NVMe"
    ],
    "short": "The protocol fast SSDs use over PCIe lanes, instead of the SAS or SATA protocols.",
    "more": "Server NVMe drives come in several form factors: U.2 and U.3 (2.5-inch drives in front bays), E1.S (an EDSFF form factor made for 1U servers) and M.2 (small boot drives on the board or a riser). A U.3 bay with a tri-mode controller also takes SAS and SATA drives.",
    "ex": "`nvme list` shows the NVMe drives with their serial numbers.",
    "vs": "SAS and SATA drives talk to a SAS or SATA controller; NVMe drives use PCIe.",
    "test": "U.2, E1.S and M.2 name the shape and the connector; NVMe names the protocol.",
    "see": [
      "drive",
      "sas-sata"
    ],
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "dc-it-2026-12-23:nvme"
    ]
  },
  {
    "id": "sas-sata",
    "term": "SAS and SATA",
    "full": "Serial Attached SCSI and Serial ATA",
    "topic": "storage",
    "local": true,
    "match": [
      "SAS",
      "SATA"
    ],
    "short": "The two older drive interfaces in servers. SAS is built for servers; SATA is cheaper and simpler.",
    "more": "A SAS controller or backplane accepts SATA drives, but a SATA controller cannot run SAS drives. Whether one array may mix the two is set by the controller and the vendor, so replace a failed drive with one of the same interface, size and speed.",
    "ex": "A SAS RAID controller runs two SATA boot drives and twelve SAS data drives.",
    "vs": "NVMe drives use PCIe instead of either one.",
    "test": "SAS accepts SATA, not the reverse.",
    "see": [
      "drive",
      "nvme",
      "raid-controller"
    ],
    "topics": [
      "storage"
    ],
    "roles": [
      "dc-tech"
    ],
    "from": [
      "dc-it-2026-12-23:sas-sata"
    ]
  }
]);

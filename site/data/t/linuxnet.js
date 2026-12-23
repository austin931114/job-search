// Term cards, primary topic Linux and network commands. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "ethtool",
    "term": "ethtool",
    "topic": "linuxnet",
    "code": true,
    "match": [
      "ethtool"
    ],
    "short": "The Linux tool to query and control NIC settings.",
    "more": "`ethtool eth0` link and speed; `-S` counters; `-m` optic EEPROM and power; `-p` blinks the port LED; `-i` driver and firmware.",
    "ex": "`ethtool eth0 | grep \"Link detected\"`",
    "vs": "`ip link` shows the interface state; ethtool shows the physical layer detail.",
    "test": "`-r` and `-s` change the link and can drop traffic.",
    "see": [
      "nic"
    ],
    "topics": [
      "linuxnet"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "from": [
      "technician-prep:ethtool"
    ]
  },
  {
    "id": "ip-link",
    "term": "ip link",
    "topic": "linuxnet",
    "code": true,
    "match": [
      "ip link"
    ],
    "short": "Shows and changes network interface state in Linux.",
    "more": "UP in the flags = enabled; NO-CARRIER and state DOWN = no physical link.",
    "ex": "`ip link show eth0`",
    "vs": "`ip addr` shows addresses; `ip route` shows routes.",
    "test": "NO-CARRIER points at layer 1: cable, optic, port.",
    "see": [
      "ethtool"
    ],
    "topics": [
      "linuxnet"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "from": [
      "technician-prep:ip-link"
    ]
  },
  {
    "id": "lspci",
    "term": "lspci",
    "topic": "linuxnet",
    "code": true,
    "match": [
      "lspci"
    ],
    "short": "Lists devices on the PCI bus: NICs, RAID controllers, GPUs.",
    "more": "Not listed: seating, riser or BIOS. Listed with no interface: driver or firmware.",
    "ex": "`lspci | grep -i ethernet`",
    "vs": "`lsblk` lists drives.",
    "test": "Check after a card install.",
    "see": [
      "nic",
      "riser"
    ],
    "topics": [
      "linuxnet"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "from": [
      "technician-prep:lspci"
    ]
  },
  {
    "id": "mdstat",
    "term": "/proc/mdstat",
    "topic": "linuxnet",
    "code": true,
    "match": [
      "/proc/mdstat",
      "mdadm"
    ],
    "short": "Shows Linux software RAID arrays and their state.",
    "more": "`[2/1] [U_]` means one of two members is up. `(F)` marks a failed member. `mdadm --fail`, `--remove`, `--add` replace a member.",
    "ex": "`cat /proc/mdstat`",
    "vs": "Hardware RAID is read with the controller tool, such as StorCLI.",
    "test": "`mdadm --detail --test`: 0 OK, 1 degraded, 2 unusable.",
    "see": [
      "degraded"
    ],
    "topics": [
      "linuxnet"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "from": [
      "technician-prep:mdstat"
    ]
  }
]);

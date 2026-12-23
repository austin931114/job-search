// Quiz questions, primary topic Linux and network commands. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "dct-cl-01",
    "t": "linuxnet",
    "topics": [
      "linuxnet"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "`ip link show eth0` prints `<NO-CARRIER,BROADCAST,MULTICAST,UP>` and `state DOWN`. What does this tell you?",
    "o": [
      "The interface is disabled in software",
      "The interface is enabled, but there is no physical link: check the cable, optic and switch port",
      "The IP address is wrong",
      "Everything is fine"
    ],
    "a": [
      1
    ],
    "e": "UP in the flags means the interface is administratively up. NO-CARRIER and state DOWN mean the NIC sees no link partner. That points at layer 1: cable, optic, patching or the switch port.",
    "w": [
      "If it were disabled, the UP flag would be missing.",
      "",
      "An IP problem does not cause NO-CARRIER.",
      "state DOWN means there is no link."
    ],
    "s": "https://docs.kernel.org/networking/operstates.html",
    "from": [
      "technician-prep:cl-01"
    ]
  },
  {
    "id": "dct-cl-02",
    "t": "linuxnet",
    "topics": [
      "linuxnet"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "Which command shows a NIC's negotiated speed, duplex and \"Link detected\" status?",
    "o": [
      "`ethtool eth0`",
      "`lsblk`",
      "`df -h`",
      "`uptime`"
    ],
    "a": [
      0
    ],
    "e": "`ethtool eth0` with no options prints link settings, including speed, duplex and whether a link is detected. A link at 1000 Mb/s on a 25 Gb/s port suggests the wrong cable or optic.",
    "w": [
      "",
      "`lsblk` lists block devices.",
      "`df -h` shows disk space.",
      "`uptime` shows how long the system has run."
    ],
    "s": "https://man.archlinux.org/man/ethtool.8.en",
    "from": [
      "technician-prep:cl-02"
    ]
  },
  {
    "id": "dct-cl-03",
    "t": "linuxnet",
    "topics": [
      "linuxnet"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "You need to find which physical port is `eth3` on a server with eight ports. Which command helps?",
    "o": [
      "`ethtool -p eth3`",
      "`ip addr flush eth3`",
      "`ethtool -s eth3 speed 10`",
      "`ifdown eth3`"
    ],
    "a": [
      0
    ],
    "e": "`ethtool -p` (identify) blinks the LED on that port so you can see it on the back of the server. The other commands change the interface and could cut traffic.",
    "w": [
      "",
      "This removes addresses and cuts traffic.",
      "This forces a speed change and may drop the link.",
      "This takes the interface down."
    ],
    "s": "https://man.archlinux.org/man/ethtool.8.en",
    "from": [
      "technician-prep:cl-03"
    ]
  },
  {
    "id": "dct-cl-04",
    "t": "linuxnet",
    "topics": [
      "linuxnet"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "You suspect a dirty fiber is causing errors on a link that is up. Which ethtool option shows NIC counters such as CRC errors?",
    "o": [
      "`ethtool -S eth0`",
      "`ethtool -p eth0`",
      "`ethtool -i eth0`",
      "`ethtool -r eth0`"
    ],
    "a": [
      0
    ],
    "e": "`-S` prints NIC- and driver-specific statistics, where error counters such as CRC or receive errors appear. Rising errors on a link that is up point at the physical layer: cleanliness, a damaged cable or a bad optic.",
    "w": [
      "",
      "`-p` blinks the port LED.",
      "`-i` shows the driver and firmware version.",
      "`-r` restarts autonegotiation and can drop the link."
    ],
    "s": "https://man.archlinux.org/man/ethtool.8.en",
    "from": [
      "technician-prep:cl-04"
    ]
  },
  {
    "id": "dct-cl-05",
    "t": "linuxnet",
    "topics": [
      "linuxnet"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "Which ethtool option reads the plug-in optic's EEPROM, including optical power readings if the module supports them?",
    "o": [
      "`ethtool -m eth0`",
      "`ethtool -k eth0`",
      "`ethtool -a eth0`",
      "`ethtool -g eth0`"
    ],
    "a": [
      0
    ],
    "e": "`-m` (module-info) dumps the transceiver EEPROM: vendor, part number, wavelength and, where supported, diagnostic readings such as Tx and Rx power. It is the Linux side of the switch's DOM view.",
    "w": [
      "",
      "`-k` shows offload features.",
      "`-a` shows pause frame settings.",
      "`-g` shows ring buffer sizes."
    ],
    "s": "https://man.archlinux.org/man/ethtool.8.en",
    "from": [
      "technician-prep:cl-05"
    ]
  },
  {
    "id": "dct-cl-06",
    "t": "linuxnet",
    "topics": [
      "linuxnet"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "After a drive swap, which command lists block devices with their size and tree of partitions, so you can see if the new drive appears?",
    "o": [
      "`lsblk`",
      "`lspci`",
      "`free -h`",
      "`ip route`"
    ],
    "a": [
      0
    ],
    "e": "`lsblk` lists block devices as a tree with names, sizes and mount points. `lsblk -o NAME,SIZE,SERIAL` adds the serial, which you can match to the label on the new drive.",
    "w": [
      "",
      "`lspci` lists PCI devices such as NICs and controllers, not drives.",
      "`free -h` shows memory.",
      "`ip route` shows the routing table."
    ],
    "s": "https://man7.org/linux/man-pages/man8/lsblk.8.html",
    "from": [
      "technician-prep:cl-06"
    ]
  },
  {
    "id": "cl-07",
    "t": "linuxnet",
    "topics": [
      "linuxnet"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "A new NIC is installed but no new interface appears. Which command shows whether the operating system sees the card on the PCI bus?",
    "o": [
      "`lspci`",
      "`lsblk`",
      "`hostname`",
      "`who`"
    ],
    "a": [
      0
    ],
    "e": "`lspci` lists PCI devices. If the card is not listed, suspect seating, the riser or slot, or a BIOS setting. If it is listed but has no interface, suspect the driver or firmware.",
    "w": [
      "",
      "`lsblk` lists block devices.",
      "`hostname` prints the system name.",
      "`who` lists logged-in users."
    ],
    "s": "https://man7.org/linux/man-pages/man8/lspci.8.html",
    "from": [
      "technician-prep:cl-07"
    ]
  },
  {
    "id": "dct-cl-08",
    "t": "linuxnet",
    "topics": [
      "linuxnet"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "Which command shows kernel messages, such as a NIC link going down or disk I/O errors, from the current boot?",
    "o": [
      "`dmesg` or `journalctl -k`",
      "`ls -l`",
      "`passwd`",
      "`top`"
    ],
    "a": [
      0
    ],
    "e": "`dmesg` prints the kernel ring buffer. `journalctl -k` shows kernel messages from the journal for the current boot. Look for link up and down lines, I/O errors and machine check messages, with times.",
    "w": [
      "",
      "`ls -l` lists files.",
      "`passwd` changes a password.",
      "`top` shows running processes and load."
    ],
    "s": "https://man7.org/linux/man-pages/man1/journalctl.1.html",
    "from": [
      "technician-prep:cl-08"
    ]
  },
  {
    "id": "dct-cl-09",
    "t": "linuxnet",
    "topics": [
      "linuxnet"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "You connect to a remote server's BMC with ipmitool. Which form does the man page describe for an IPMI v2.0 LAN connection?",
    "o": [
      "`ipmitool -I lanplus -H <bmc-address> -U <user> chassis power status`",
      "`ipmitool --ssh <host>`",
      "`ipmitool -I usb chassis on`",
      "`ipmitool power reboot now`"
    ],
    "a": [
      0
    ],
    "e": "`-I lanplus` selects the IPMI v2.0 RMCP+ LAN interface. `-H` is the BMC address and `-U` the user. The man page warns that `-P` puts the password on the command line, where other users may see it; use `-E` or `-f` instead.",
    "w": [
      "",
      "ipmitool has no SSH option.",
      "This is not a valid ipmitool interface and command form.",
      "This is not ipmitool syntax."
    ],
    "s": "https://linux.die.net/man/1/ipmitool",
    "from": [
      "technician-prep:cl-09"
    ]
  },
  {
    "id": "dct-cl-10",
    "t": "linuxnet",
    "topics": [
      "linuxnet"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "less"
    },
    "q": "You need the serial and part numbers of a server's boards and power supplies from the BMC. Which ipmitool command shows them?",
    "o": [
      "`ipmitool fru print`",
      "`ipmitool sel clear`",
      "`ipmitool chassis power off`",
      "`ipmitool mc reset cold`"
    ],
    "a": [
      0
    ],
    "e": "`fru print` reads the FRU inventory: manufacturer, product, part number and serial number for each FRU the BMC knows. The other commands change state: clearing the log destroys evidence, and power off or a BMC reset are not inventory steps.",
    "w": [
      "",
      "This deletes the event log. Never clear it before the evidence is saved.",
      "This turns the server off.",
      "This reboots the BMC."
    ],
    "s": "https://linux.die.net/man/1/ipmitool",
    "from": [
      "technician-prep:cl-10"
    ]
  },
  {
    "id": "dct-cl-11",
    "t": "linuxnet",
    "topics": [
      "linuxnet"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "Which ipmitool command lists the system event log with sensor names added?",
    "o": [
      "`ipmitool sel elist`",
      "`ipmitool sel clear`",
      "`ipmitool lan set 1 ipaddr`",
      "`ipmitool user list`"
    ],
    "a": [
      0
    ],
    "e": "`sel list` prints the event log. `sel elist` adds the sensor names from the SDR, which makes entries easier to read. Read and save the log before anyone clears it.",
    "w": [
      "",
      "This erases the log.",
      "This changes the BMC network address.",
      "This lists BMC user accounts."
    ],
    "s": "https://linux.die.net/man/1/ipmitool",
    "from": [
      "technician-prep:cl-11"
    ]
  }
]);

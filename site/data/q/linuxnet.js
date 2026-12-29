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
  },
  {
    "id": "dct-cl-12",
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
    "q": "Server A (10.0.5.10/24) and server B (10.0.5.20/24) are plugged into the same switch. The port of A is in VLAN 10, the port of B in VLAN 20. A pings B. What happens?",
    "o": [
      "It works, because both are on the same switch",
      "It works, because both addresses are in the same range",
      "Nothing comes back, because the question for B's address stays inside VLAN 10",
      "It works, because the router passes the ping on"
    ],
    "a": [
      2
    ],
    "e": "Both addresses are in the same range, so A looks for B in its own network. This question, ARP, goes to every machine in the VLAN, and B is not in it. Put both ports into one VLAN, or give each VLAN its own range and a router.",
    "w": [
      "The switch keeps its VLANs apart, as if they were two switches.",
      "The range alone is not enough. The question for the address of B has to reach B.",
      "",
      "A sends only the traffic for other ranges to its router."
    ],
    "s": "https://networkingdocs.hpe.com/documentation/us/en/software/junos/multicast-l2/topics/topic-map/bridging-and-vlans.html",
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "dct-cl-13",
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
    "q": "A trunk joins two switches. Traffic of VLAN 10 gets through, traffic of VLAN 30 does not. What is the most likely cause?",
    "o": [
      "VLAN 30 is missing on the trunk",
      "The cable of the trunk is damaged",
      "The trunk runs at the wrong speed",
      "The servers in VLAN 30 use fiber, and the trunk is copper"
    ],
    "a": [
      0
    ],
    "e": "A trunk carries several VLANs over one cable, and a tag in each frame says which one it belongs to. VLAN 10 shows that the cable works. So look at the list of VLANs on both ends of the trunk.",
    "w": [
      "",
      "Damage doesn't choose a VLAN. VLAN 10 would have trouble too.",
      "The speed is the same for all VLANs on this cable.",
      "The cable of a server ends at its own port. It doesn't matter to the trunk."
    ],
    "s": "https://networkingdocs.hpe.com/documentation/us/en/software/junos/multicast-l2/topics/topic-map/bridging-and-vlans.html",
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "dct-cl-14",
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
    "q": "You plugged in a new server. The link light is on at both ends, and its address is right, but it can't reach its router. The server next to it, in the same network, can. What do you check first?",
    "o": [
      "If the router is switched on",
      "If the connectors of the cable are clean",
      "If both power supplies have power",
      "In which VLAN the switch port of the new server is"
    ],
    "a": [
      3
    ],
    "e": "The link light shows that the two ports have a link. The other server shows that the router works. What is left is the setting of this one switch port, above all its VLAN.",
    "w": [
      "The other server reaches it, so it works.",
      "The link is up at both ends. Dirt is possible, but it is not the first guess.",
      "The server runs, and its power has nothing to do with the network.",
      ""
    ],
    "s": "https://networkingdocs.hpe.com/documentation/us/en/software/junos/multicast-l2/topics/topic-map/bridging-and-vlans.html",
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "dct-cl-15",
    "t": "linuxnet",
    "topics": [
      "linuxnet",
      "rack"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "Your laptop is connected to the console port of a switch. Strange characters appear on the screen. What is the most likely cause?",
    "o": [
      "The switch has no IP address yet",
      "The speed in the terminal program doesn't match the switch",
      "You typed the wrong password",
      "The console port is in the wrong VLAN"
    ],
    "a": [
      1
    ],
    "e": "Both sides have to use the same settings, above all the same speed. Many Cisco devices use 9600 bits per second, others 115200. Try the other speeds.",
    "w": [
      "The console port works without an address.",
      "",
      "Then you could read the text, and it would say that the login failed.",
      "The console port is not part of the network, so it has no VLAN."
    ],
    "s": "https://www.cisco.com/c/en/us/support/docs/dial-access/asynchronous-connections/9321-terminal-settings.html",
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "dct-cl-16",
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
    "q": "On a Cisco switch, `show interfaces status` shows a port as err-disabled. What do you do?",
    "o": [
      "Turn the port on again, and see if it stays up",
      "Replace the cable, because this state means \"no link\"",
      "Move the cable to the next free port",
      "Find out why the switch turned it off, fix that, and then turn it on again"
    ],
    "a": [
      3
    ],
    "e": "The switch turns a port off by itself when something is wrong, such as a loop or a link that goes up and down all the time. Cisco says: first find and correct the cause, then turn the port on again.",
    "w": [
      "As long as the cause is there, the switch turns it off again.",
      "No link is shown as notconnect. Here, the switch turned the port off by itself.",
      "That port can be in another VLAN or belong to another customer, and a loop moves with the cable.",
      ""
    ],
    "s": "https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/69980-errdisable-recovery.html",
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "dct-cl-17",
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
    "q": "In a spine-leaf network, a server in rack 1 sends data to a server in rack 9. Which way does the data take?",
    "o": [
      "From the leaf of rack 1 over one spine to the leaf of rack 9",
      "Straight from the leaf of rack 1 to the leaf of rack 9",
      "Over all the spines, one after the other",
      "Over the leaves of racks 2 to 8"
    ],
    "a": [
      0
    ],
    "e": "The servers are plugged into the leaves, and every leaf has a cable to every spine. So the way between two racks is always leaf, spine, leaf. With several spines, there are several such ways.",
    "w": [
      "",
      "Each leaf has its cables to the spines, and reaches the other leaves through them.",
      "One spine is enough, because each spine is connected to every leaf.",
      "Racks next to each other don't form a chain. Every leaf goes to the spines."
    ],
    "s": "https://www.cisco.com/c/en/us/products/collateral/switches/nexus-9000-series-switches/white-paper-c11-743245.html",
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "dct-cl-18",
    "t": "linuxnet",
    "topics": [
      "linuxnet",
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "A new server tries to start from the network. The screen says \"Media test failure, check cable\". What does it mean?",
    "o": [
      "The DHCP server doesn't answer",
      "The network card sees no link",
      "The boot file doesn't exist",
      "The disk is broken"
    ],
    "a": [
      1
    ],
    "e": "The card sees no link. Check the cable, the optic and the switch port. The questions about the address and the boot file come later.",
    "w": [
      "The server hasn't asked it yet. Without a link, nothing leaves the card.",
      "",
      "Then the server would have an address already, and the message would name the file.",
      "\"Media\" means the network cable here, and not the disk."
    ],
    "s": "https://cs.uwaterloo.ca/~brecht/servers/docs/PowerEdge-2600/en/IntelNIC/bootagnt/ba_msgs.htm",
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "dct-cl-19",
    "t": "linuxnet",
    "topics": [
      "linuxnet",
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "Network boot: the server gets an IP address, but then it stops, because no boot file arrives. Where do you look?",
    "o": [
      "At the cable between the server and the switch",
      "At the RAID level of the disks",
      "At the name of the boot file, and at the TFTP server that delivers it",
      "At the DHCP server, because it is switched off"
    ],
    "a": [
      2
    ],
    "e": "The order is: address, name of the boot file, file. The address is there. So check whether DHCP, or the separate PXE server, names the right file, whether the TFTP server has it, and whether a firewall blocks TFTP.",
    "w": [
      "The address came over this cable, so it works.",
      "The disks are not used at this point.",
      "",
      "It gave out the address, so it is on."
    ],
    "s": "https://learn.microsoft.com/en-us/troubleshoot/mem/configmgr/os-deployment/understand-pxe-boot",
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "dct-cl-20",
    "t": "linuxnet",
    "topics": [
      "linuxnet",
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "You are about to start an installation on a server, over its management port. What do you do right before that?",
    "o": [
      "Compare the serial number on the screen with the ticket",
      "Put the network first in the boot order for good",
      "Take the drives out, so that nothing gets lost",
      "Restart the server a few times, to see if it is stable"
    ],
    "a": [
      0
    ],
    "e": "The installer erases the disks. Over the management port you don't see the server, so the serial number is the only proof that it is the right one.",
    "w": [
      "",
      "After a later restart, the installer could start again and erase the server.",
      "Without drives, there is nothing to install on.",
      "This doesn't tell you if it is the right server."
    ],
    "s": "https://www.dell.com/support/kbdoc/en-us/000124001/using-the-virtual-media-function-on-idrac-6-7-8-and-9",
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "dct-cl-21",
    "t": "linuxnet",
    "topics": [
      "linuxnet",
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "A server and its switch both support 1 Gb/s over copper and choose the speed by themselves. The link is up, but only at 100 Mb/s. What do you try first?",
    "o": [
      "Reinstall the network driver of the server",
      "Swap in a patch cable that is known to be good",
      "Give the server a new IP address",
      "Replace the switch with a new one"
    ],
    "a": [
      1
    ],
    "e": "Copper Ethernet needs all four pairs of wires for 1 Gb/s. When only two pairs connect, some network chips fall back to 100 Mb/s. So one broken wire or a bad plug can make a link slow without cutting it. Other devices show no link at all in this case. When a good cable changes nothing, check the speed setting of the port.",
    "w": [
      "Possible, but a cable takes a minute, and it breaks more often.",
      "",
      "The address has nothing to do with the speed of the link.",
      "This cuts off every server on it, for a fault on one link."
    ],
    "s": "https://ti.com/document-viewer/DP83867E/datasheet/GUID-D620BDEB-08CB-40F0-ACCE-CEEE3FAFA4EB",
    "from": [
      "research/88-technician-online-test-2026-12-28.md"
    ]
  },
  {
    "id": "dct-cl-22",
    "t": "linuxnet",
    "topics": [
      "linuxnet",
      "networking"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "q": "Many servers on a switch are slow. The log shows the same MAC address, the hardware address of a network card, on two ports. What do you do?",
    "x": "14:02:01.1  address ends 7A:10  port 5\n14:02:01.4  address ends 7A:10  port 17\n14:02:01.8  address ends 7A:10  port 5\n14:02:02.1  address ends 7A:10  port 17",
    "o": [
      "Nothing, because addresses move between ports all the time",
      "Unplug port 17 at once, to see if it helps",
      "Restart the server that has this address",
      "Report a possible network loop, and name both ports"
    ],
    "a": [
      3
    ],
    "e": "A switch notes on which port it sees each address. When one address jumps between two ports several times a second, traffic may be going round in a circle: a loop. Two links that should work as one group, but are not set up that way, look the same. Somebody has to find out what is on both ports before one is shut.",
    "w": [
      "An address moves when a cable or a virtual machine moves, not several times a second.",
      "It could stop a loop. But the port may carry other traffic, and you have no approval.",
      "The address is only what the switch sees twice. The server may be fine.",
      ""
    ],
    "s": "https://www.cisco.com/c/en/us/support/docs/ip/syslog/221140-troubleshoot-mac-address-flap-notificati.html",
    "from": [
      "research/88-technician-online-test-2026-12-28.md"
    ]
  },
  {
    "id": "dct-cl-23",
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
    "q": "What does the name QSFP28 tell you?",
    "o": [
      "Four lanes of 25 gigabit, so 100 gigabit",
      "One lane of 28 gigabit",
      "28 fibers in one plug",
      "A copper cable of 28 meters"
    ],
    "a": [
      0
    ],
    "e": "The Q stands for quad, which means four. SFP28 is one lane of 25 gigabit, and QSFP28 has four of them.",
    "w": [
      "",
      "One lane of 25 gigabit is SFP28.",
      "The number is about the speed of a lane, not about fibers.",
      "The number is not a length."
    ],
    "s": "https://networking-docs.nvidia.com/cablemanagfaq/cable-and-connector-definitions",
    "from": [
      "research/89-technician-learning-kit-2026-12-28.md"
    ]
  },
  {
    "id": "dct-cl-24",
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
    "q": "Both optics receive good light, but the link of 25 gigabit stays down. What do you check next?",
    "o": [
      "The settings: speed and FEC at both ends",
      "The color of the patch cord",
      "The memory of the server",
      "The blanking panels"
    ],
    "a": [
      0
    ],
    "e": "Good light means that the path is fine. Both ends also need the same speed and the same FEC, a way to correct errors on fast links.",
    "w": [
      "",
      "The color shows the type of fiber. With a wrong type, the light would usually be weak or missing.",
      "The memory has no part in the link.",
      "They are about air."
    ],
    "s": "https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9500-series-switches/218397-troubleshoot-port-flaps-on-catalyst-9000.html",
    "from": [
      "research/89-technician-learning-kit-2026-12-28.md"
    ]
  },
  {
    "id": "dct-cl-25",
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
    "q": "A cable splits one port of 100 gigabit into four of 25. None of the four links comes up. What is the first thing to ask the network team?",
    "o": [
      "Is the switch port set to split mode?",
      "Is the server in the right rack?",
      "Is spanning tree switched off?",
      "Is the cable labeled?"
    ],
    "a": [
      0
    ],
    "e": "The switch has to treat the port as four ports. Until it is set to split mode, no link comes up.",
    "w": [
      "",
      "The place of the server makes no difference to the port.",
      "Spanning tree stays on. It prevents loops.",
      "A label helps people, but it doesn't bring up a link."
    ],
    "s": "https://networking-docs.nvidia.com/cablemanagfaq/cable-and-connector-definitions",
    "from": [
      "research/89-technician-learning-kit-2026-12-28.md"
    ]
  }
]);

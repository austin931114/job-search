// Quiz questions, primary topic Networking in depth. Original practice questions written from the source in s.
// Fields: as in the other question files, plus imp (how important the item is for a role: more, less or skip).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "nd-01",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An IPsec VPN does not pass traffic. The firewall log shows that phase 1 (the IKE SA) is up, and then `NO_PROPOSAL_CHOSEN` for the Child SA in phase 2. What do you compare on the two sides?",
    "o": [
      "The phase 2 settings, such as encryption and integrity",
      "The pre-shared key",
      "The route tables behind each firewall",
      "The public IP addresses of the two firewalls"
    ],
    "a": [
      0
    ],
    "e": "Work through a VPN in layers. Phase 1 proves who the other side is and builds a protected control channel. Phase 2 agrees how to encrypt the data. Then check the tunnel interface, and then routes and filters. `NO_PROPOSAL_CHOSEN` means that the two sides have no set of security settings in common for that phase. With IKEv2, a wrong key exchange group in phase 2 (PFS) often shows only later, when the keys are renewed.",
    "w": [
      "",
      "A wrong key fails in phase 1. Phase 1 is up, so the key matches.",
      "Routes matter once the tunnel can carry data. Here phase 2 has not come up.",
      "The two sides reached each other and finished phase 1, so the addresses are right."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc7296.html#section-1.2",
    "from": [
      "support-interview:nd-01"
    ]
  },
  {
    "id": "nd-02",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A new VPN tunnel never gets through phase 1. The peer answers with `AUTHENTICATION_FAILED`. Both sides use a pre-shared key. What is the most likely cause?",
    "o": [
      "The pre-shared key is not the same on both sides",
      "The route to the remote network is missing",
      "The largest packet size is too big for the tunnel",
      "UDP port 500 is blocked between the peers"
    ],
    "a": [
      0
    ],
    "e": "The type of answer tells you where to look. No answer points to the address, the firewall or UDP 500. `AUTHENTICATION_FAILED` means that the packets arrive but the identity check fails, so compare the key and the peer identity.",
    "w": [
      "",
      "A missing route does not stop phase 1. It shows as a tunnel that is up without traffic.",
      "That breaks large transfers after the tunnel is up.",
      "Then there would be no answer at all, but the peer did answer."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc7296.html#section-2.21.2",
    "from": [
      "support-interview:nd-02"
    ]
  },
  {
    "id": "nd-03",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A Site-to-Site VPN shows its tunnel as up. Office network `10.20.0.0/24` reaches the VPC, but the new office network `10.20.8.0/24` does not. What do you check first?",
    "o": [
      "Whether the routes and the tunnel's traffic selectors include the new network",
      "Whether the pre-shared key has expired",
      "Whether the VPC has an internet gateway",
      "Whether the instances have public IP addresses"
    ],
    "a": [
      0
    ],
    "e": "One network works, so the tunnel, the key and the encryption are good. What differs is the new range. It must be in the static routes or announced with BGP, in the VPC route table, and in the traffic selectors (the list of ranges that may use the tunnel). AWS allows only one pair of selectors for each tunnel, so do not add the new range as a second pair. Use one range that covers both networks, such as `10.20.0.0/20`. Then check that security groups and network ACLs allow it.",
    "w": [
      "",
      "The first network works through the same tunnel, so the key is fine.",
      "VPN traffic does not use the internet gateway of the VPC.",
      "Traffic over the VPN uses private addresses."
    ],
    "s": "https://repost.aws/knowledge-center/vpn-cgw-vpg-traffic",
    "from": [
      "support-interview:nd-03"
    ]
  },
  {
    "id": "nd-04",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A customer lost their AWS Site-to-Site VPN for some minutes during AWS maintenance. They had set up only one of the two tunnels on their device. What do you recommend?",
    "o": [
      "Set up both tunnels, so that traffic can move to the second one",
      "Create a second VPC, and copy the servers into it",
      "Ask AWS to stop maintenance on this connection",
      "Raise the idle timeout on the customer's device"
    ],
    "a": [
      0
    ],
    "e": "Each Site-to-Site VPN connection has two tunnels that end in different Availability Zones. AWS replaces tunnel endpoints one at a time. With both configured, traffic can move to the other one. BGP helps, because it notices a dead tunnel by itself. The device must also accept traffic that leaves on one tunnel and comes back on the other.",
    "w": [
      "",
      "The VPN lost its only tunnel. The VPC was not the problem.",
      "Maintenance is part of the service. Two tunnels exist for this reason.",
      "The endpoint was being replaced. A longer timeout does not keep it up."
    ],
    "s": "https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html",
    "from": [
      "support-interview:nd-04"
    ]
  },
  {
    "id": "nd-05",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A VPN connection uses BGP. The customer's device shows IPsec as up, but the AWS console shows the tunnel as `DOWN`. What explains both?",
    "o": [
      "The BGP session is not up, and AWS then shows the tunnel as down",
      "The console shows yesterday's status until the page is refreshed",
      "The tunnel is up in one direction only, from the customer to AWS",
      "AWS shows a tunnel as down until a security group is attached"
    ],
    "a": [
      0
    ],
    "e": "For a VPN with dynamic routing, AWS reports the tunnel as up only if BGP is also established. Check the BGP neighbor address, the AS numbers, and whether TCP port 179 is allowed inside the tunnel.",
    "w": [
      "",
      "The status does not lag by a day.",
      "IPsec being up means that both directions were agreed.",
      "Security groups belong to network interfaces, not to VPN tunnels."
    ],
    "s": "https://repost.aws/knowledge-center/vpn-on-premises-connection-issues",
    "from": [
      "support-interview:nd-05"
    ]
  },
  {
    "id": "nd-06",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A customer's VPN device sits behind a router that does NAT. The firewall allows UDP 500 and ESP, but the tunnel fails. What else must be allowed?",
    "o": [
      "UDP 4500, because IPsec data is wrapped in UDP when there is NAT",
      "TCP 443, because IPsec moves to HTTPS when there is NAT",
      "TCP 179, because BGP must run before the tunnel starts",
      "ICMP, because IPsec tests the path with ping first"
    ],
    "a": [
      0
    ],
    "e": "ESP, the protocol that carries IPsec data, has no port numbers, so many NAT devices cannot track it. When the two sides find a NAT between them, they put ESP inside UDP on port 4500. This is called NAT traversal. It is one of the few cases where knowing a port number settles the diagnosis.",
    "w": [
      "",
      "IPsec does not change to HTTPS. AWS Client VPN, a different product, uses TLS.",
      "BGP runs inside the tunnel, after it is up.",
      "IPsec does not need ping to start."
    ],
    "s": "https://docs.aws.amazon.com/vpn/latest/s2svpn/FirewallRules.html",
    "from": [
      "support-interview:nd-06"
    ]
  },
  {
    "id": "nd-07",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A bank moves from a VPN to AWS Direct Connect. Its auditor asks whether data on the new link is encrypted. What is the correct answer?",
    "o": [
      "Not by default. Run a VPN over the link, or use MACsec where it is supported.",
      "Yes. Direct Connect is a private line, so all traffic on it is encrypted.",
      "Yes. AWS encrypts the link with the default KMS key of the account.",
      "No, and it cannot be. Only traffic over the internet can be encrypted."
    ],
    "a": [
      0
    ],
    "e": "Direct Connect gives a private path with steadier performance, but it does not encrypt traffic by itself. Options are a Site-to-Site VPN over the link, MACsec on connections that support it, and TLS in the applications.",
    "w": [
      "",
      "Private means that it does not cross the public internet. It does not mean encrypted.",
      "KMS keys protect stored data. They are not used on this link by default.",
      "You can add encryption with a VPN, MACsec or TLS in the application."
    ],
    "s": "https://docs.aws.amazon.com/directconnect/latest/UserGuide/encryption-in-transit.html",
    "from": [
      "support-interview:nd-07"
    ]
  },
  {
    "id": "nd-08",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Two VPCs are peered, and the connection is `active`. An instance in VPC A still times out when it connects to one in VPC B. What is most often missing?",
    "o": [
      "Routes to the other VPC's range in the route tables on both sides",
      "A NAT gateway in each VPC, to translate the private addresses",
      "An internet gateway in VPC B, to accept the traffic",
      "A second peering connection for the traffic back to VPC A"
    ],
    "a": [
      0
    ],
    "e": "An active peering connection does not send any traffic by itself. Each side needs a route to the other side's range that points to the peering connection. The security groups and network ACLs must allow the traffic too. Without the route back, the reply is lost, and that also looks like a timeout.",
    "w": [
      "",
      "Peering uses private addresses directly. No translation is needed.",
      "Peered traffic does not go through an internet gateway.",
      "One connection carries both directions."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html",
    "from": [
      "support-interview:nd-08"
    ]
  },
  {
    "id": "nd-09",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Servers in an office reach a VPC over Direct Connect. The VPC has an S3 gateway endpoint, but the office servers cannot reach S3 through it. What is the right fix?",
    "o": [
      "Use an S3 interface endpoint, which can be reached from outside the VPC",
      "Add the office range to the policy of the gateway endpoint",
      "Add a second gateway endpoint in the same VPC",
      "Turn on DNS hostnames in the VPC, and then try again"
    ],
    "a": [
      0
    ],
    "e": "A gateway endpoint is an entry in the VPC's route tables, so only traffic that starts in that VPC can use it. An interface endpoint is a network interface with a private IP address, so an office can reach it over a VPN or Direct Connect.",
    "w": [
      "",
      "A gateway endpoint works only for resources in its own VPC, whatever the policy says.",
      "It would have the same limit.",
      "DNS settings do not make a gateway endpoint reachable from an office."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html",
    "from": [
      "support-interview:nd-09"
    ]
  },
  {
    "id": "nd-10",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A team creates an interface endpoint for an AWS service, so that instances in a private subnet can call its API without internet access. The calls now time out. The service name resolves to a private IP address. What do you check first?",
    "o": [
      "Whether the endpoint's security group allows HTTPS from the instances",
      "Whether the private subnet has a route to a NAT gateway",
      "Whether the instances have public IP addresses",
      "Whether the VPC allows DNS lookups"
    ],
    "a": [
      0
    ],
    "e": "An interface endpoint is a network interface with its own security group. If that group does not allow inbound TCP 443 from the instances, packets are dropped, and the client sees a timeout. If the name had resolved to a public address instead, you would check private DNS and the VPC's two DNS settings.",
    "w": [
      "",
      "The endpoint exists so that no NAT gateway is needed, and the name already resolves to a private address.",
      "Traffic to an interface endpoint stays on private addresses.",
      "The name resolves to the endpoint's private address, so DNS works."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/privatelink/create-interface-endpoint.html",
    "from": [
      "support-interview:nd-10"
    ]
  },
  {
    "id": "nd-11",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A router knows two routes that match the destination `10.1.5.9`: `10.1.5.0/24` with a long AS path, and `10.1.0.0/16` with a short AS path. Which route does it use?",
    "o": [
      "`10.1.5.0/24`, because the most specific matching route wins first",
      "`10.1.0.0/16`, because the shortest AS path wins first",
      "`10.1.0.0/16`, because the larger network is more reliable",
      "Both in turn, because both routes match the address"
    ],
    "a": [
      0
    ],
    "e": "The longest matching prefix decides first. BGP attributes such as AS path length only break ties between routes to the same prefix. This explains surprises such as traffic that moves to a slow backup link: the backup is announcing a more specific route.",
    "w": [
      "",
      "AS path length only decides between routes to the same prefix.",
      "The size of a network says nothing about reliability, and routers do not use it that way.",
      "Load is shared only between equal routes, and these have different prefixes."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc1812.html#section-5.2.4.3",
    "from": [
      "support-interview:nd-11"
    ]
  },
  {
    "id": "nd-12",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "skip"
    },
    "q": "A VPC uses `10.0.0.0/16`. An office announces `10.0.5.0/24` to it over a VPN with route propagation. An instance in the VPC sends a packet to `10.0.5.9`. Where does it go?",
    "o": [
      "It stays in the VPC, because the local route wins over the propagated one",
      "To the office, because the /24 route is more specific",
      "Nowhere, because overlapping routes cancel each other",
      "To both, because the VPC copies the packet"
    ],
    "a": [
      0
    ],
    "e": "This is an AWS exception to the rule that the most specific route wins. A route that is propagated from a VPN or Direct Connect connection does not override the VPC's local route. The lesson for planning: do not use overlapping address ranges.",
    "w": [
      "",
      "That is the normal rule, but in a VPC the local route wins over propagated VPN routes that overlap it.",
      "One of the routes is always chosen.",
      "Routers do not copy such packets to two places."
    ],
    "s": "https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html",
    "from": [
      "support-interview:nd-12"
    ]
  },
  {
    "id": "nd-13",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A BGP session over a VPN to a virtual private gateway was stable for months. After the company added many new sites, it dropped to `Idle` and stays there. What do you suspect?",
    "o": [
      "The device now announces more routes than the gateway accepts",
      "The pre-shared key ran out when the sites were added",
      "The new sites use private addresses, which BGP cannot carry",
      "The new sites have made the AS path too short"
    ],
    "a": [
      0
    ],
    "e": "A virtual private gateway accepts 100 dynamic routes for each VPN connection, and going over that limit closes the BGP session. Combine the site ranges into a few larger ones, or announce a default route. A transit gateway accepts more routes. The general lesson: ask what changed just before the failure.",
    "w": [
      "",
      "Pre-shared keys do not run out because of new sites.",
      "BGP inside a VPN carries private ranges every day.",
      "A short AS path does not close a session."
    ],
    "s": "https://repost.aws/knowledge-center/troubleshoot-bgp-vpn",
    "from": [
      "support-interview:nd-13"
    ]
  },
  {
    "id": "nd-14",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Over a VPN, `ping` works, SSH logins work, and small web pages load. Copying a large file with `scp` hangs every time. What is the most likely cause?",
    "o": [
      "Large packets do not fit the path, and the message that reports this is blocked",
      "The remote server's disk is full, so it cannot save the file",
      "The DNS server is slow, so large transfers run out of time",
      "The security group allows only small packets on port 22"
    ],
    "a": [
      0
    ],
    "e": "Each path has a largest packet size, the MTU. A VPN lowers it, because it adds its own headers. When a packet is too big and may not be split, a router should send back the ICMP message \"fragmentation needed\". If a firewall blocks all ICMP, the sender never finds out and sends the same large packet again and again. Small traffic works and large traffic hangs: that pattern is the clue.",
    "w": [
      "",
      "A full disk gives an error message. It does not make the copy hang.",
      "The name is resolved once, at the start, and SSH to the same server works.",
      "Security groups filter by protocol, port and address, not by packet size."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc2923.html#page-3",
    "from": [
      "support-interview:nd-14"
    ]
  },
  {
    "id": "nd-15",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "You have confirmed that large packets are lost on the way through a VPN. Which two changes can fix it? (Select 2)",
    "o": [
      "Allow the ICMP \"fragmentation needed\" message through the firewalls",
      "Lower the TCP segment size on the VPN device (MSS clamping)",
      "Set the servers' network interfaces to an MTU of 9001",
      "Allow ICMP echo request, so that `ping` works"
    ],
    "a": [
      0,
      1
    ],
    "e": "The first change lets the sender learn the right size by itself (path MTU discovery). The second makes both ends agree on smaller TCP segments during the handshake, so the packets fit from the start. It helps only TCP. AWS Site-to-Site VPN does not support path MTU discovery, so MSS clamping is the usual fix there. To test, send pings of different sizes that may not be split, with `ping -M do -s <size>` on Linux.",
    "w": [
      "",
      "",
      "Larger packets make the problem worse.",
      "`ping` uses a different ICMP message. Allowing it does not report packets that are too big."
    ],
    "s": "https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html#vpn-quotas-mtu",
    "from": [
      "support-interview:nd-15"
    ]
  },
  {
    "id": "nd-16",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A client at `198.51.100.7` cannot load a site on `10.0.1.25`. The flow log of the server's network interface shows these two lines (only the main fields). What is blocking the traffic?",
    "x": "srcaddr | dstaddr | srcport | dstport | protocol | action\n198.51.100.7 | 10.0.1.25 | 51532 | 443 | 6 | ACCEPT\n10.0.1.25 | 198.51.100.7 | 443 | 51532 | 6 | REJECT",
    "o": [
      "The subnet's network ACL, which does not allow the reply out",
      "The security group, which does not allow the request in",
      "The security group, which does not allow the reply out",
      "The web server, which refuses the connection"
    ],
    "a": [
      0
    ],
    "e": "Line 1 is the request, and it was accepted. Line 2 is the reply from port 443 to the client's temporary port, and it was rejected. Security groups are stateful, so they let replies through. Network ACLs are stateless, so the reply needs an outbound rule of its own for temporary ports (1024 to 65535 covers all clients).",
    "w": [
      "",
      "The first line says `ACCEPT` for the request on port 443.",
      "A security group remembers the connection and allows its replies by itself.",
      "A refusal by the server is a normal reply packet, so it is not logged as `REJECT`. Here `REJECT` means that a security group or network ACL blocked the packet."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html",
    "from": [
      "support-interview:nd-16"
    ]
  },
  {
    "id": "nd-17",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "VPC Reachability Analyzer says that a path from a client to port 8080 on an instance is reachable. The client still gets \"Connection refused\". What does that tell you?",
    "o": [
      "The AWS network settings are fine, so check the service on the instance",
      "The tool sent a packet and got an answer, so the client is wrong",
      "The security group blocks port 8080, and the tool missed it",
      "The analysis is out of date, because it is run once a day"
    ],
    "a": [
      0
    ],
    "e": "Reachability Analyzer reads the configuration: routes, security groups, network ACLs and gateways. It does not test whether a program is listening or whether the host's own firewall allows the port. \"Connection refused\" also means that packets arrive. On the instance, run `ss -ltnp` to see what is listening.",
    "w": [
      "",
      "It sends no packets. It works out the path from the configuration.",
      "The tool does check security groups. A block there gives a timeout, not a refusal.",
      "It runs when you start it, on the current settings."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/reachability/how-reachability-analyzer-works.html",
    "from": [
      "support-interview:nd-17"
    ]
  },
  {
    "id": "nd-18",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A host is set to `10.0.1.10` with the mask `/16`, but its network is really `10.0.1.0/24`. It reaches the internet and hosts in `10.0.1.x`. It cannot reach `10.0.2.20`, although other hosts can. Why?",
    "o": [
      "It treats `10.0.2.20` as local, so it never sends the packet to the gateway",
      "It has no default gateway, so it cannot leave its own network",
      "`10.0.2.20` blocks every host with a /16 mask",
      "Its DNS server returns the wrong address for `10.0.2.20`"
    ],
    "a": [
      0
    ],
    "e": "A host uses its own mask to decide whether a destination is local. With `/16`, everything in `10.0.x.x` looks local. The host asks for the hardware address of `10.0.2.20` with ARP, a broadcast that stays in the local network, and nobody answers. With the right mask, `/24`, it sends the packet to the gateway. Check with `ip addr` and `ip route get 10.0.2.20`.",
    "w": [
      "",
      "It reaches the internet, so the gateway works.",
      "The mask is not sent in packets. Other hosts cannot see it.",
      "This is already an IP address, so DNS is not used."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc1122.html#page-47",
    "from": [
      "support-interview:nd-18"
    ]
  },
  {
    "id": "nd-19",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A host at `10.0.1.10` sends a packet to `10.0.9.9` through its gateway, `10.0.1.1`. Which destination addresses are on the packet when it leaves the host?",
    "o": [
      "The gateway's MAC address and the IP address `10.0.9.9`",
      "The gateway's MAC address and the gateway's IP address",
      "The MAC address of `10.0.9.9` and the IP address `10.0.9.9`",
      "The MAC address of `10.0.9.9` and the gateway's IP address"
    ],
    "a": [
      0
    ],
    "e": "The MAC address takes the packet to the next device. The IP address says where it finally goes. Each router on the way puts new MAC addresses on it. This is why an ARP problem shows only between neighbors: a host that cannot get the gateway's MAC address loses everything outside its own network.",
    "w": [
      "",
      "The IP destination stays the final host. Otherwise the router would not know where to send it.",
      "The host cannot learn that MAC address, because ARP does not go beyond the local network.",
      "Both are wrong. This is the opposite of what happens."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc1180.html#section-5.2",
    "from": [
      "support-interview:nd-19"
    ]
  },
  {
    "id": "nd-20",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "`ss -tan` on an application server shows 9,000 connections in `CLOSE-WAIT` (`netstat` writes it `CLOSE_WAIT`), and the number grows until the application reports \"Too many open files\". Where is the fault?",
    "o": [
      "In the application, which does not close connections that the other side has closed",
      "In the kernel, which keeps closed connections for too long",
      "In the network, which drops the last packets of each connection",
      "In the clients, which open connections and never close them"
    ],
    "a": [
      0
    ],
    "e": "`CLOSE_WAIT` means that the other side has finished and the system is waiting for the local program to close its socket. The state has no time limit, so the count grows if the code forgets. Each open socket also uses a file descriptor. Restarting the program clears them for now. The fix is in the code, for example connections that are not returned to a pool after an error.",
    "w": [
      "",
      "That describes `TIME_WAIT`, which is normal and ends by itself.",
      "`CLOSE_WAIT` means that the other side's close did arrive.",
      "The clients have closed their side. That is what this state means."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc9293.html#section-3.3.2",
    "from": [
      "support-interview:nd-20"
    ]
  },
  {
    "id": "nd-21",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A job in a private subnet opens a database connection through a NAT gateway, calculates for 10 minutes without using it, and then gets \"Connection reset by peer\". What is the best fix?",
    "o": [
      "Send TCP keepalives on the connection more often than every 350 seconds",
      "Raise the idle timeout of the NAT gateway to 15 minutes",
      "Add an inbound rule to the job's security group for the reply",
      "Turn on keepalive in Linux with its default timing"
    ],
    "a": [
      0
    ],
    "e": "A NAT gateway forgets a connection that has been idle for 350 seconds. When the client uses it again, the gateway answers with a reset (RST). Keepalives are small packets that count as traffic. Turn them on in the database driver, or in the application with a short interval. Opening a new connection after the long step also works.",
    "w": [
      "",
      "The NAT gateway's idle timeout cannot be changed.",
      "Replies are allowed by themselves, and the connection worked at the start.",
      "The default waits 2 hours before the first keepalive. That is far too late."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html#nat-gateway-troubleshooting-timeout",
    "from": [
      "support-interview:nd-21"
    ]
  },
  {
    "id": "nd-22",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Hundreds of instances use one NAT gateway. Connections to one partner API fail at busy times, while other sites work. The `ErrorPortAllocation` metric is above zero. What does that mean?",
    "o": [
      "The gateway has used up its source ports for that one destination",
      "The gateway has reached its bandwidth limit for all traffic",
      "The partner API has blocked the gateway's IP address",
      "The instances have run out of memory for new connections"
    ],
    "a": [
      0
    ],
    "e": "A NAT gateway supports up to 55,000 connections at the same time to each unique destination, for each of its IP addresses. A destination is an IP address, port and protocol together. Fixes: reuse connections, close idle ones, add more IP addresses to the gateway, or divide the instances over several gateways. If the busy destination is S3 or DynamoDB, a gateway endpoint takes that traffic away from the NAT gateway.",
    "w": [
      "",
      "Then other sites would be slow too.",
      "A block would not raise this metric, which counts ports that the gateway could not assign.",
      "The metric belongs to the gateway, not to the instances."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/metrics-dimensions-nat-gateway.html",
    "from": [
      "support-interview:nd-22"
    ]
  },
  {
    "id": "nd-23",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "Lookups for two names fail. `dig app.example.com` ends in `NXDOMAIN`, and `dig shop.example.org` ends in `SERVFAIL`. What does each tell you?",
    "o": [
      "`NXDOMAIN`: the name does not exist. `SERVFAIL`: the resolver could not get a valid answer.",
      "`NXDOMAIN`: the DNS server is down. `SERVFAIL`: the name does not exist.",
      "`NXDOMAIN`: the name has no IPv6 address. `SERVFAIL`: it has no IPv4 address.",
      "Both: the client's firewall blocks DNS traffic"
    ],
    "a": [
      0
    ],
    "e": "`NXDOMAIN` is a clear answer: check the spelling, the zone and whether the record was created. `SERVFAIL` means that something went wrong on the way to the answer: the domain's name servers do not respond, the delegation is broken, or DNSSEC checks fail. There is also a third case: `NOERROR` with no answer means that the name exists, but not with this record type.",
    "w": [
      "",
      "It is the other way around, and a server that is down gives a timeout.",
      "A name without a record of the type you asked for gives `NOERROR` with an empty answer.",
      "Then no answer would come back. Here a server answered both."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc1035.html#section-4.1.1",
    "from": [
      "support-interview:nd-23"
    ]
  },
  {
    "id": "nd-24",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An engineer looks up `new.example.com`, sees that it does not exist, and then creates the record. An hour later it works for colleagues in other offices, but it still fails for the engineer. Why?",
    "o": [
      "The engineer's resolver has cached the answer that the name does not exist",
      "The record's own TTL is too long, so the resolver keeps an old address",
      "The engineer must be given permission to read the new record",
      "The record was created in the wrong zone"
    ],
    "a": [
      0
    ],
    "e": "Resolvers also cache negative answers. How long depends on the zone's SOA record, not on the new record's TTL. Create a record before you test it. To see the current state, ask one of the zone's name servers directly: `dig @<name server> new.example.com`.",
    "w": [
      "",
      "There was no old address. The name did not exist before.",
      "Public DNS records can be read by anyone.",
      "Then it would not work for the colleagues either."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc2308.html#section-5",
    "from": [
      "support-interview:nd-24"
    ]
  },
  {
    "id": "nd-25",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A company creates a Route 53 private hosted zone for `example.com` and links it to its VPC. It adds one record, `db.example.com`. Now instances in the VPC cannot resolve `www.example.com`, which works from the internet. Why?",
    "o": [
      "The private zone now answers for the whole domain, and it has no `www` record",
      "The VPC has reached its limit of one hosted zone",
      "The public zone is deleted when a private zone has the same name",
      "The instances have no route to the internet"
    ],
    "a": [
      0
    ],
    "e": "When a private hosted zone matches the name, the VPC resolver looks only there. If the record is missing, it returns `NXDOMAIN` and, by default, does not ask public DNS. Add the public names that the instances need to the private zone, or use a narrower zone such as `internal.example.com`. Giving inside and outside users different answers for one name is called split-horizon DNS.",
    "w": [
      "",
      "A VPC can use many private hosted zones.",
      "Both zones can exist at the same time.",
      "They ask the VPC's own resolver, and other public names still work."
    ],
    "s": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-considerations.html",
    "from": [
      "support-interview:nd-25"
    ]
  },
  {
    "id": "nd-26",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Servers in an office, connected by VPN, must resolve names in a Route 53 private hosted zone. What do you set up?",
    "o": [
      "A Resolver inbound endpoint in the VPC, and a forwarding rule on the office DNS server",
      "A Resolver outbound endpoint in the VPC, and nothing in the office",
      "A public copy of the zone, so that the office can use the internet",
      "The VPC's own DNS address, set directly on each office server"
    ],
    "a": [
      0
    ],
    "e": "Name the direction from the point of view of the VPC. Inbound: queries come into AWS from the office. Outbound: queries leave the VPC for the office's DNS servers, with a rule that says which domains to forward. AWS now calls this service Route 53 VPC Resolver.",
    "w": [
      "",
      "Outbound is for the other direction: the VPC asks the office.",
      "This would publish internal names.",
      "Queries from outside the VPC to that address are not supported."
    ],
    "s": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html",
    "from": [
      "support-interview:nd-26"
    ]
  },
  {
    "id": "nd-27",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "`dig shop.example.com` returns an old address. `dig +trace shop.example.com` returns the new one. Where is the problem?",
    "o": [
      "At the resolver, which still has the old answer in its cache",
      "At the domain's name servers, which have the old record",
      "At the root servers, which have not been updated yet",
      "At the web server, which reports its old address to DNS"
    ],
    "a": [
      0
    ],
    "e": "`dig +trace` starts at the root servers and follows the chain itself, so it does not use your resolver's cached answer. If it is right and the normal lookup is wrong, the zone is fine and the resolver is behind, or it forwards queries somewhere else. Wait for the TTL to end, or clear the cache. `+trace` follows public DNS, so it does not show what a private hosted zone returns.",
    "w": [
      "",
      "`+trace` asks those servers directly, and they gave the new address.",
      "The root servers do not hold the addresses of `example.com`.",
      "A web server does not report addresses to DNS."
    ],
    "s": "https://bind9.readthedocs.io/en/v9.20.0/manpages.html#cmdoption-dig-arg-trace",
    "from": [
      "support-interview:nd-27"
    ]
  },
  {
    "id": "nd-28",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Every target behind an Application Load Balancer fails its health check, because the health check path was mistyped. The application itself works. What do users see?",
    "o": [
      "The site still works, because the load balancer sends requests to all targets",
      "HTTP 503 on every request, because there is no healthy target",
      "HTTP 504 on every request, because the health check timed out",
      "A DNS error, because the load balancer removes its own name"
    ],
    "a": [
      0
    ],
    "e": "When all registered targets are unhealthy, an Application Load Balancer sends requests to all of them. AWS calls this fail open. The risk is that the mistake stays hidden until one target really fails. Look at the healthy host count even when the site seems fine.",
    "w": [
      "",
      "503 means that no target can be used: none is registered, or all are stopped. When targets are only unhealthy, the load balancer uses them all.",
      "504 means that a target did not accept the connection or did not answer in time. Here the application works.",
      "The DNS name stays."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html",
    "from": [
      "support-interview:nd-28"
    ]
  },
  {
    "id": "nd-29",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "One HTTPS listener has certificates for `a.example.com` (the default) and `b.example.com`. Modern browsers work on both sites. An old device that opens `b.example.com` gets the certificate for `a.example.com`. Why?",
    "o": [
      "The device does not send the host name in the TLS hello (SNI)",
      "The device has the wrong time, so it gets the default certificate",
      "The certificate for `b.example.com` is not signed by a trusted authority",
      "The load balancer sends each certificate in turn"
    ],
    "a": [
      0
    ],
    "e": "One IP address can serve many certificates because the client names the site in its first TLS message. This is Server Name Indication (SNI). Without it, the load balancer can only send the default certificate. Update the device, or make `b.example.com` the default or give it its own load balancer.",
    "w": [
      "",
      "A wrong time makes a certificate look expired. It does not change which one is sent.",
      "Browsers accept it, and the device received a different certificate.",
      "The choice depends on the host name, not on turns."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/https-listener-certificates.html",
    "from": [
      "support-interview:nd-29"
    ]
  },
  {
    "id": "nd-30",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A Java client cannot connect to `https://api.example.com`. You run `openssl s_client` and get this output. What is wrong on the server?",
    "x": "Certificate chain\n 0 s:CN = api.example.com\n   i:C = US, O = Example Trust, CN = Example Issuing CA 2\n---\nVerify return code: 21 (unable to verify the first certificate)",
    "o": [
      "It sends only its own certificate and leaves out the intermediate one",
      "Its certificate has expired",
      "Its certificate is for a different host name",
      "It supports only TLS versions that the client has turned off"
    ],
    "a": [
      0
    ],
    "e": "A client trusts the root authority, but it needs the intermediate certificate to link the server's certificate to that root. The server must send the intermediate along with its own. Only one certificate (`0`) is listed in the chain, which confirms the gap. Install the full chain file on the server. Do not turn off certificate checks in the client.",
    "w": [
      "",
      "That gives \"certificate has expired\", with verify code 10.",
      "The name matches here. `openssl s_client` also does not check the name unless you add `-verify_hostname`.",
      "Then the handshake would fail before any certificate is shown."
    ],
    "s": "https://docs.openssl.org/3.4/man3/X509_STORE_CTX_get_error/",
    "from": [
      "support-interview:nd-30"
    ]
  },
  {
    "id": "nd-31",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A customer will move a website to a new IP address on Saturday at 10:00. Its DNS record has a TTL of 24 hours. What should they do so that users move within minutes?",
    "o": [
      "Lower the TTL to 60 seconds on Thursday, more than 24 hours ahead, and then change the address on Saturday",
      "Lower the TTL to 60 seconds and change the address together on Saturday",
      "Raise the TTL to 48 hours, so that resolvers check more carefully",
      "Delete the record on Friday, and create it again on Saturday"
    ],
    "a": [
      0
    ],
    "e": "A resolver keeps a record for the TTL it had when it was fetched. So the lower TTL must be in place for at least one old TTL (24 hours) before the change. Keep the old server running for a while, watch its traffic fall, and then raise the TTL again. Write the way back before you start: with a low TTL, changing back is quick too.",
    "w": [
      "",
      "Resolvers that cached the old record keep it for up to 24 hours from the time they asked.",
      "A longer TTL makes resolvers keep the old address for longer.",
      "The site would be down, and resolvers would also cache that the name does not exist."
    ],
    "s": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/migrate-dns-domain-in-use.html#migrate-dns-wait-for-ttl",
    "from": [
      "support-interview:nd-31"
    ]
  },
  {
    "id": "nd-32",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "Two companies merge. Both VPCs use `10.0.0.0/16`. Application A must call one service in VPC B. They want no address changes. What works?",
    "o": [
      "AWS PrivateLink, which offers the service through an endpoint in VPC A",
      "VPC peering, with routes for only the addresses that are needed",
      "A transit gateway, which chooses the right VPC for each packet",
      "A larger subnet mask in both VPCs"
    ],
    "a": [
      0
    ],
    "e": "With PrivateLink, application A connects to an endpoint that has an address in its own VPC, so the ranges never meet. Connections can start only from the consumer side. If many services must talk in both directions, use a private NAT gateway with extra ranges, or plan new addresses.",
    "w": [
      "",
      "Peering cannot be created between VPCs with overlapping ranges, even for part of them.",
      "A router cannot tell two identical ranges apart.",
      "The ranges would still overlap."
    ],
    "s": "https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/aws-privatelink.html",
    "from": [
      "support-interview:nd-32"
    ]
  },
  {
    "id": "nd-33",
    "t": "netdeep",
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "skip"
    },
    "q": "A company firewall allows outbound TCP 443 but blocks UDP 443. What happens to a site that offers HTTP/3?",
    "o": [
      "HTTP/3 cannot be used, but the site can still load over HTTP/2 on TCP",
      "The site cannot load, because new browsers use only HTTP/3",
      "HTTP/3 moves to TCP by itself and keeps working",
      "Nothing changes, because HTTP/3 also uses TCP"
    ],
    "a": [
      0
    ],
    "e": "HTTP/1.1 and HTTP/2 run over TCP. HTTP/3 runs over QUIC, which uses UDP, so one lost packet does not hold up the other requests. Know that difference. The other details of QUIC can wait.",
    "w": [
      "",
      "Browsers support the TCP versions as well.",
      "HTTP/3 needs QUIC, and QUIC runs over UDP.",
      "HTTP/3 uses QUIC over UDP."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc9114.html#section-3.1",
    "from": [
      "support-interview:nd-33"
    ]
  }
]);

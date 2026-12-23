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
      "Whether routes and traffic selectors cover the new network",
      "Whether the pre-shared key expired when the new network was added",
      "Whether the VPC has an internet gateway that the new network can use",
      "Whether the instances have public IP addresses that the new network can reach"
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
      "It stays in the VPC, because the local route wins",
      "It goes to the office, because the /24 route is more specific",
      "It goes nowhere, because overlapping routes cancel each other",
      "It goes to both, because the VPC copies it to each matching route"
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
      "The VPN lowers the MTU, so large packets get lost without an error",
      "The disk of the remote server is full, so it cannot save the large file",
      "The DNS server answers slowly over the VPN, so large transfers time out",
      "The security group limits the size of the packets that port 22 accepts"
    ],
    "a": [
      0
    ],
    "e": "Each path has a largest packet size, the MTU. A VPN lowers it, because it adds its own headers. When a packet is too big and may not be split, a router should send back the ICMP message \"fragmentation needed\". If this message is blocked on its way back, the sender never finds out and sends the same large packet again and again, even though `ping` gets through. Small traffic works and large traffic hangs: that pattern is the clue.",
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
      "In the application, which does not close its side of the connections",
      "In the kernel, which keeps closed connections for too long",
      "In the network, which drops the last packets of each connection",
      "In the clients, which open connections to the application and never close them"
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
      "A Resolver inbound endpoint that the office DNS forwards to",
      "A Resolver outbound endpoint that the office DNS forwards to",
      "A public copy of the zone that the office reads over the internet",
      "The VPC's own DNS address, set directly on each office server"
    ],
    "a": [
      0
    ],
    "e": "Name the direction from the point of view of the VPC. Inbound: queries come into AWS from the office. The inbound endpoint sits in the VPC, and a forwarding rule on the office DNS server points to it. Outbound: queries leave the VPC for the office's DNS servers, with a rule that says which domains to forward. AWS now calls this service Route 53 VPC Resolver.",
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
      "Lower the TTL to 60 seconds on Thursday, then move the site on Saturday",
      "Lower the TTL to 60 seconds and change the address at the same time on Saturday",
      "Raise the TTL to 48 hours on Thursday, so that the change has time to spread",
      "Delete the record on Friday and create it with the new address on Saturday"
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
  },
  {
    "id": "nd-34",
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
    "q": "A laptop joins the office network and opens `https://www.example.com` for the first time. Its DNS server is in another network. Which order is right?",
    "o": [
      "DHCP, then ARP for the router, then DNS, then TCP, TLS and HTTP",
      "DNS, then DHCP, then ARP for the router, then TCP, HTTP and TLS",
      "DHCP, then TCP and TLS, then ARP for the router, then DNS and HTTP",
      "ARP for the address of the website, then DHCP, then DNS, then HTTP"
    ],
    "a": [
      0
    ],
    "e": "DHCP gives the laptop its address, its router and its DNS server. To send anything to another network, it needs the hardware address of the router, and ARP finds it. Then DNS turns the name into an address, TCP opens the connection, TLS encrypts it, and HTTP carries the request. If an interviewer stops you at one step, you know where you are.",
    "w": [
      "",
      "Without DHCP the laptop does not know any DNS server yet.",
      "TCP needs an address to connect to, so DNS comes before it. And nothing leaves the network before ARP has found the router.",
      "ARP works only inside the local network. The website is far away, so the laptop asks for the address of the router."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc2131.html#section-3.1",
    "from": [
      "support-interview:nd-34"
    ]
  },
  {
    "id": "nd-35",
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
    "q": "You plan a subnet for 100 instances, and every instance needs one address. Which is the smallest subnet that works in AWS?",
    "o": [
      "`/25`",
      "`/26`",
      "`/24`",
      "`/27`"
    ],
    "a": [
      0
    ],
    "e": "A `/25` has 128 addresses. AWS keeps 5 in each subnet, so 123 are left. The way to count: 2 to the power of (32 minus the number), then minus 5. In real life leave room to grow, because load balancers, endpoints and new versions of an app take addresses too.",
    "w": [
      "",
      "It has 64 addresses, and you can use 59.",
      "It works, with 251 addresses for you, but it is not the smallest.",
      "It has 32 addresses, and you can use 27."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html",
    "from": [
      "support-interview:nd-35"
    ]
  },
  {
    "id": "nd-36",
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
    "q": "VPC A uses `10.0.0.0/22`. VPC B uses `10.0.3.0/24`. The customer cannot create a peering connection between them. Why?",
    "o": [
      "The two ranges overlap: B lies inside A",
      "The two VPCs need ranges of the same size",
      "A peering connection needs public addresses",
      "`10.0.3.0/24` is not a private range"
    ],
    "a": [
      0
    ],
    "e": "A `/22` is as big as four `/24` ranges: 10.0.0, 10.0.1, 10.0.2 and 10.0.3. So all of B lies inside A, and a router could not tell the two apart. Peering needs ranges without overlap. If nobody can change the addresses, AWS PrivateLink can offer one service from one VPC to the other.",
    "w": [
      "",
      "The size does not matter. Only an overlap does.",
      "Peering uses private addresses.",
      "Everything that starts with 10 is private."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html",
    "from": [
      "support-interview:nd-36"
    ]
  },
  {
    "id": "nd-37",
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
    "q": "App servers come and go with Auto Scaling, and their addresses change. The database must accept only them, on port 5432. Which rule fits best in the security group of the database?",
    "o": [
      "Allow 5432 from the security group of the app servers",
      "Allow 5432 from `0.0.0.0/0`, because the addresses change",
      "Allow 5432 from the current address of each app server",
      "Allow 5432 from the security group of the database itself"
    ],
    "a": [
      0
    ],
    "e": "A rule can name another security group as its source. Then every server with that group gets in, however often the addresses change. One trap: this works with private addresses. If the app connects to the public address of the database, the rule does not match.",
    "w": [
      "",
      "This opens the database to everyone who has a path to it.",
      "It works today and breaks when the next server starts.",
      "This lets the database servers talk to each other. The app servers are not in this group."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html",
    "from": [
      "support-interview:nd-37"
    ]
  },
  {
    "id": "nd-38",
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
    "q": "An ECS service runs on EC2 instances in a public subnet, in `awsvpc` network mode. Its tasks cannot reach the internet. The instances themselves can. Why?",
    "o": [
      "Each task has its own network interface, without a public IP address",
      "The security group of the instances blocks the outgoing traffic of the tasks",
      "An internet gateway does not work with containers",
      "The tasks need an execution role before they can use the network"
    ],
    "a": [
      0
    ],
    "e": "In `awsvpc` mode a task does not share the network of its host. It has its own interface, and on EC2 instances this interface gets no public address. An internet gateway is then of no use. Put the tasks into a private subnet with a NAT gateway, or use VPC endpoints for AWS services.",
    "w": [
      "",
      "In this mode a task has its own security group.",
      "It does. It only needs a public address behind it.",
      "This role lets ECS pull the image and write logs. It does not open a network path."
    ],
    "s": "https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking-awsvpc.html",
    "from": [
      "support-interview:nd-38"
    ]
  },
  {
    "id": "nd-39",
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
    "q": "An EKS cluster has enough processor and memory, but new pods do not start. The subnets of its nodes have almost no free addresses. What is the link?",
    "o": [
      "By default, each pod needs its own IP address from the VPC",
      "Each pod needs its own public IP address",
      "The cluster stops all pods when a subnet is nearly full",
      "Pods use the address of their node, so the subnets are not the cause"
    ],
    "a": [
      0
    ],
    "e": "The network plugin of EKS gives each pod a real address from the VPC. So a subnet can run out of addresses while the machines are still half idle. Look at the free addresses with `aws ec2 describe-subnets`. The way out is more room: new subnets, or one more address range for the VPC.",
    "w": [
      "",
      "Pods use private addresses.",
      "There is no such rule. Running pods keep their addresses.",
      "Only pods that share the network of the host do this. It is not the default."
    ],
    "s": "https://docs.aws.amazon.com/eks/latest/best-practices/ip-opt.html",
    "from": [
      "support-interview:nd-39"
    ]
  },
  {
    "id": "nd-40",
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
    "q": "A CodeDeploy deployment to EC2 instances in a new private subnet fails. Every lifecycle event is marked as skipped, so no script ran. What do you check first?",
    "o": [
      "If the CodeDeploy agent runs and has a way out to AWS",
      "If one of the scripts in the AppSpec file has an error",
      "If the load balancer can reach the instances on port 80",
      "If the instances allow SSH from CodeDeploy"
    ],
    "a": [
      0
    ],
    "e": "When all events are skipped, the instance never started the work. The agent on the instance asks CodeDeploy for work, over HTTPS on port 443. In a private subnet it needs a way out: a NAT gateway or VPC endpoints. A wrong clock on the instance also breaks it, with the message `Signature expired`.",
    "w": [
      "",
      "A script error fails at one event. Here no event started.",
      "That matters later, when the instances get traffic again.",
      "CodeDeploy never logs in. The agent opens the connection from the inside."
    ],
    "s": "https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html#troubleshooting-skipped-lifecycle-events",
    "from": [
      "support-interview:nd-40"
    ]
  },
  {
    "id": "nd-41",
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
    "q": "An app on an EC2 instance gets its permissions from the role of the instance. The same app in a Docker container on this instance finds no credentials. What is the usual cause?",
    "o": [
      "The hop limit of the metadata service is too low for a container",
      "The role of an instance is not valid for software in containers",
      "The security group blocks the address of the metadata service",
      "The container needs its own public IP address to ask for keys"
    ],
    "a": [
      0
    ],
    "e": "The app asks the metadata service at `169.254.169.254` for its keys. In the newer version, IMDSv2, the answer has a hop limit. The usual default is 1, and Amazon Linux 2023 starts with 2. The bridge network of Docker counts as one more hop, so the answer never arrives. For containers, AWS suggests a hop limit of 2. You change it with `aws ec2 modify-instance-metadata-options`.",
    "w": [
      "",
      "It is. A program in a container may use these keys, if it can reach the metadata service.",
      "Security groups do not filter traffic to the metadata service.",
      "The metadata service answers at a local address. It needs no internet."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instancedata-data-retrieval.html#imds-considerations",
    "from": [
      "support-interview:nd-41"
    ]
  },
  {
    "id": "nd-42",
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
    "q": "AWS CLI calls work on one server. On the next server, with the same role, every call fails with `Signature expired`. What do you check?",
    "o": [
      "The clock of the server that fails",
      "The security group of the server that fails",
      "The certificate of the AWS endpoint",
      "The permissions of the role"
    ],
    "a": [
      0
    ],
    "e": "Each call is signed with the current time. If the clock of the server is too far off, AWS refuses the call. The network is fine, because AWS answered. Compare `date -u` on both servers. On EC2, a time service is at `169.254.169.123`.",
    "w": [
      "",
      "A blocked path gives a timeout, not an answer from AWS.",
      "A certificate problem ends the connection before AWS can read the call.",
      "A missing permission gives `AccessDenied`. And the same role works on the other server."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/set-time.html",
    "from": [
      "support-interview:nd-42"
    ]
  },
  {
    "id": "nd-43",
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
    "q": "A web shop ran on one server. Now there are two behind an Application Load Balancer, and users lose their login again and again. What is the most likely cause?",
    "o": [
      "Each server knows only the sessions in its own memory",
      "The load balancer deletes the cookies of the app",
      "The health check logs the users out",
      "The DNS record of the shop points to only one server"
    ],
    "a": [
      0
    ],
    "e": "The next request can land on the other server, and that server does not know the user. The quick help is sticky sessions: the load balancer sets the cookie `AWSALB` and sends the user back to the same server. The lasting fix is one shared place for the sessions, such as a cache or a database.",
    "w": [
      "",
      "It passes them on.",
      "A health check only asks a server for a page. It has nothing to do with users.",
      "It points to the load balancer. With only one server, the problem would be gone."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html#sticky-sessions",
    "from": [
      "support-interview:nd-43"
    ]
  },
  {
    "id": "nd-44",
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
    "q": "A chat page uses a WebSocket (a connection that stays open) through an Application Load Balancer. Only users who are silent for a minute lose the connection. What is happening?",
    "o": [
      "The load balancer closes a connection without data after 60 seconds",
      "A WebSocket may stay open for only 60 seconds, then it must start again",
      "The security group forgets an open connection after one minute",
      "The DNS record has a TTL of 60 seconds"
    ],
    "a": [
      0
    ],
    "e": "If something fails only after silence, think of an idle timeout. For an Application Load Balancer the default is 60 seconds. Let the app send a small message more often than that, or raise the value.",
    "w": [
      "",
      "It can stay open for a long time, as long as data flows. Active users prove it.",
      "It has a timeout too, but for an open connection it is longer than one minute.",
      "The TTL says how long a name may be cached. An open connection does not ask DNS again."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html#connection-idle-timeout",
    "from": [
      "support-interview:nd-44"
    ]
  },
  {
    "id": "nd-45",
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
    "q": "An Application Load Balancer ends HTTPS and speaks HTTP to the app. The app redirects every HTTP request to HTTPS. Users see `ERR_TOO_MANY_REDIRECTS`. What is the fix?",
    "o": [
      "Let the app read `X-Forwarded-Proto` before it redirects",
      "Give the load balancer a longer idle timeout",
      "Turn on sticky sessions for the target group",
      "Open port 443 in the security group of the app servers"
    ],
    "a": [
      0
    ],
    "e": "To the app, every request looks like HTTP, because the load balancer speaks HTTP to it. So it redirects, the browser comes back with HTTPS, and the app sees HTTP again. The header says how the user really connected. A simpler way: let the load balancer do the redirect, and take it out of the app.",
    "w": [
      "",
      "Every answer is fast here. There are just too many of them.",
      "Each server gives the same wrong answer.",
      "The app speaks HTTP. The redirect proves that the request reaches it."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/x-forwarded-headers.html#x-forwarded-proto",
    "from": [
      "support-interview:nd-45"
    ]
  },
  {
    "id": "nd-46",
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
    "q": "Small photos upload without a problem. Big ones fail at once with HTTP 413. The app runs on EC2 with nginx in front, behind an Application Load Balancer. Where do you look first?",
    "o": [
      "At `client_max_body_size` in nginx",
      "At the MTU of the instance",
      "At the security group of the load balancer",
      "At the health check of the target group"
    ],
    "a": [
      0
    ],
    "e": "413 means that the request is too big for the one who answers. So somebody on the path has a limit. If nobody changed it, nginx refuses a body of more than 1 MB. For really big files, let the client send them straight to Amazon S3.",
    "w": [
      "",
      "Packets that are too big end in silence and a timeout, not in a clear answer.",
      "It allows or drops packets. It knows nothing about the size of a file.",
      "A health check only decides which servers get requests. It does not look at the size of a request."
    ],
    "s": "https://nginx.org/en/docs/http/ngx_http_core_module.html#client_max_body_size",
    "from": [
      "support-interview:nd-46"
    ]
  },
  {
    "id": "nd-47",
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
    "q": "A team creates a VPC endpoint for its new private API in API Gateway and turns private DNS on. Now calls from this VPC to a partner's public API Gateway address in the same Region fail. Everywhere else they work. Why?",
    "o": [
      "Inside the VPC, the name of the public API now leads to the endpoint",
      "The endpoint used up the last free addresses of the subnet",
      "The partner must allow the range of the VPC in a security group",
      "The endpoint works in one zone, and the calls come from another"
    ],
    "a": [
      0
    ],
    "e": "Private DNS changes what a name means inside this VPC. The default names of all API Gateway APIs in this Region now lead to the endpoint, and it does not serve public APIs. The proof: `dig` gives a private address inside the VPC and a public one outside. To reach the public API again, turn private DNS off and call the private API in another way, for example with its own DNS records.",
    "w": [
      "",
      "Then new servers would fail to start. Names would not change.",
      "A public API has no security group.",
      "A call can reach an endpoint in another zone. And this call is not meant for the endpoint at all."
    ],
    "s": "https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-private-apis.html",
    "from": [
      "support-interview:nd-47"
    ]
  },
  {
    "id": "nd-48",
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
    "q": "`mtr` to a server shows 60% loss at step 4 and 0% loss at every later step, also at the server. What does this mean?",
    "o": [
      "Nothing is lost. Router 4 just does not answer every test",
      "Router 4 drops 60% of all traffic that passes through it",
      "The server at the end is overloaded and drops packets",
      "The network of the customer is broken"
    ],
    "a": [
      0
    ],
    "e": "mtr counts who answers a test packet. A router may limit such answers, because it has more important work. So read the last line first. Loss is real if it starts at one step and stays until the end.",
    "w": [
      "",
      "Then the loss would show at every later step too.",
      "The last line shows the server, and it has no loss.",
      "Then the loss would start at the first steps."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc1812.html#section-4.3.2.8",
    "from": [
      "support-interview:nd-48"
    ]
  },
  {
    "id": "nd-49",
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
    "q": "Two laptops in one office open the same website at the same time. The website sees one and the same sender address. How does each reply find the right laptop?",
    "o": [
      "The office router gave each connection its own port",
      "The website writes the name of the laptop into each reply",
      "The router sends every reply to both laptops",
      "Each laptop has its own public IP address"
    ],
    "a": [
      0
    ],
    "e": "This is NAT with ports, also called port address translation (PAT). On the way out, the router changes the address and the port of the sender, and it remembers which laptop they belong to. A NAT gateway in AWS does the same. Its ports are limited: 55,000 connections at the same time for each of its addresses to one destination.",
    "w": [
      "",
      "The website knows only the address and the port of the router.",
      "A reply goes to one laptop. The router keeps a table that says which one.",
      "Then the website would see two addresses."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc3022.html#section-2.2",
    "from": [
      "support-interview:nd-49"
    ]
  },
  {
    "id": "nd-50",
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
    "q": "A VPC gets a new DHCP option set with a new DNS server. An hour later, some running instances still ask the old DNS server. What is going on?",
    "o": [
      "They keep the old settings until they renew their lease",
      "A new option set works only for new instances",
      "The option set must first be added to each route table",
      "The instances must be stopped and started before they change"
    ],
    "a": [
      0
    ],
    "e": "An instance asks for its network settings only from time to time. AWS says that a change arrives within a few hours. To be faster, renew the lease in the operating system. You cannot edit an option set. You create a new one and link it to the VPC.",
    "w": [
      "",
      "Running instances take it too, a bit later.",
      "An option set belongs to the VPC, not to a route table.",
      "AWS says that no restart is needed."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/DHCPOptionSet.html",
    "from": [
      "support-interview:nd-50"
    ]
  },
  {
    "id": "nd-51",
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
    "q": "An old cluster program finds its partners with a message to everyone in the network, a broadcast. It works in the office and fails in a VPC. Why?",
    "o": [
      "A VPC does not support broadcast",
      "The security group must allow the broadcast address",
      "The servers must be in the same Availability Zone",
      "The subnet is too small for a broadcast"
    ],
    "a": [
      0
    ],
    "e": "In an office, a switch passes a broadcast on to every machine in the same network. A VPC looks like such a network, but AWS does not support broadcast in it. Give the program a fixed list of its partners, or DNS names.",
    "w": [
      "",
      "No rule can help, because the VPC does not deliver such a message.",
      "Even in one subnet it does not work.",
      "The size does not matter."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html",
    "from": [
      "support-interview:nd-51"
    ]
  },
  {
    "id": "nd-52",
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
    "q": "A packet capture shows a complete three-way handshake. Then the server sends the same large packet again and again, and no ACK comes back. What do you check next?",
    "o": [
      "The packet size along the path, because only small packets arrive",
      "The port of the client, because nothing seems to listen on it",
      "The DNS name, because it seems to point to the wrong server",
      "The app on the server, because it seems to have crashed"
    ],
    "a": [
      0
    ],
    "e": "A packet that is sent again is a retransmission: no confirmation came in time. The handshake uses tiny packets, and they arrived. If only the big ones get lost, think of the MTU, and of a firewall that drops the message about it. If small ones get lost too, think of a bad line.",
    "w": [
      "",
      "A closed port ends the attempt during the handshake.",
      "The client found a server, or there would be no connection.",
      "TCP in the operating system repeats the packet, not the app. What is missing is the ACK from the client."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc2923.html#section-2",
    "from": [
      "support-interview:nd-52"
    ]
  },
  {
    "id": "nd-53",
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
    "q": "Two AWS accounts each start a server in `us-east-1a`, to keep them close together. The delay between them is higher than expected. What can be the reason?",
    "o": [
      "The same zone name can be a different place in each account",
      "Traffic between two accounts always leaves the Region",
      "`us-east-1a` is the name of a whole Region",
      "Servers of two accounts can only talk over the internet"
    ],
    "a": [
      0
    ],
    "e": "In older Regions such as us-east-1, accounts from before November 2025 each have their own mapping of the letters. Compare the zone ID, for example `use1-az1`. It means the same place in every account.",
    "w": [
      "",
      "It can stay inside the Region, for example over VPC peering.",
      "The Region is `us-east-1`. The letter stands for a zone in it.",
      "Peering, a transit gateway or a shared VPC connect them privately."
    ],
    "s": "https://docs.aws.amazon.com/global-infrastructure/latest/regions/az-ids.html",
    "from": [
      "support-interview:nd-53"
    ]
  },
  {
    "id": "nd-54",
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
    "q": "A user connects to AWS Client VPN without an error. They reach the servers in the VPC, but nothing in a peered VPC. What do you compare first?",
    "o": [
      "The routes and authorization rules for the peered range",
      "The password of the user, and the group they belong to",
      "The certificate of the endpoint, and who signed it",
      "The pre-shared key of the tunnel on both sides"
    ],
    "a": [
      0
    ],
    "e": "For each target range, Client VPN needs two things: a route, and an authorization rule that says who may go there. One range works here, so the connection itself is fine. After that, check the security groups and the way back from the peered VPC.",
    "w": [
      "",
      "The sign-in works, because the user is connected. The group can matter, but only through an authorization rule.",
      "With a bad certificate, there would be no connection.",
      "A pre-shared key belongs to Site-to-Site VPN. Client VPN uses certificates or a sign-in."
    ],
    "s": "https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/cvpn-working-routes.html",
    "from": [
      "support-interview:nd-54"
    ]
  },
  {
    "id": "nd-55",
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
    "q": "The customers of a company must put the addresses of a web service on their firewall list. The service runs behind Application Load Balancers in two Regions. What gives them fixed addresses?",
    "o": [
      "AWS Global Accelerator in front of both Regions",
      "An Elastic IP address on each Application Load Balancer",
      "A Route 53 record that points to both load balancers",
      "A longer TTL on the DNS record of the service"
    ],
    "a": [
      0
    ],
    "e": "The addresses of an Application Load Balancer can change, so nobody should put them on a list. Global Accelerator gives two fixed IPv4 addresses and leads each user to a healthy Region nearby.",
    "w": [
      "",
      "You cannot attach one. A Network Load Balancer can have them.",
      "The name stays the same, but the addresses behind it can change.",
      "It only makes an old address live longer."
    ],
    "s": "https://docs.aws.amazon.com/global-accelerator/latest/dg/introduction-components.html",
    "from": [
      "support-interview:nd-55"
    ]
  },
  {
    "id": "nd-56",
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
    "q": "A busy server looks up many names. At peak times some lookups get no answer, and the others work. Processor and memory are fine. Which limit fits?",
    "o": [
      "DNS packets per second from one network interface",
      "The number of records in one Route 53 hosted zone",
      "The number of open connections of the server",
      "The number of lookups for one name within its TTL"
    ],
    "a": [
      0
    ],
    "e": "One network interface can send 1,024 packets per second to the DNS resolver of the VPC. Questions above this limit get no answer, and the app calls it \"sometimes\". AWS does not raise the limit. The help is a small DNS cache on the server, so that it asks less often.",
    "w": [
      "",
      "A full zone would not come and go with the traffic.",
      "Then other connections would fail too, not only lookups.",
      "The TTL says how long an answer may be kept. It does not limit the number of questions."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html#vpc-limits-dns",
    "from": [
      "support-interview:nd-56"
    ]
  },
  {
    "id": "nd-57",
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
    "q": "Your laptop asks its DNS resolver for `www.example.com`. How is this question different from the questions that the resolver then asks?",
    "o": [
      "The laptop wants the final answer, and the resolver collects hints",
      "The laptop asks over TCP, and the resolver asks over UDP",
      "The laptop asks the root servers, and the resolver asks only its cache",
      "There is no difference, both ask the servers of example.com"
    ],
    "a": [
      0
    ],
    "e": "The question of the laptop is recursive: do the whole work and give me the result. The resolver asks in an iterative way. A root server says who knows `.com`, the `.com` server says who knows `example.com`, and that server has the record. If the answer is in the cache, the resolver asks nobody.",
    "w": [
      "",
      "Both mostly use UDP.",
      "It is the other way around. The laptop asks only its resolver.",
      "The laptop never talks to them directly."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc1034.html#section-4.3.1",
    "from": [
      "support-interview:nd-57"
    ]
  },
  {
    "id": "nd-58",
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
    "q": "TLS uses a key pair (one public key, one secret key) and also one shared key. What is each of them for?",
    "o": [
      "The key pair proves who the server is, and the shared key encrypts the data",
      "The key pair encrypts all the data, and the shared key is only a spare",
      "The shared key proves who the client is, and the key pair encrypts the data",
      "The key pair is for old browsers, and the shared key is for new ones"
    ],
    "a": [
      0
    ],
    "e": "Encryption with a key pair is called asymmetric. It is good for a proof: the server shows a certificate with the public key and proves that it has the secret one. Encryption with one shared key is called symmetric, and it is faster. Both sides agree on this key in the handshake.",
    "w": [
      "",
      "The data is encrypted with the shared key, because that is faster.",
      "It is the other way around, and it is about the server. A normal website does not check who the client is with a key.",
      "Every TLS connection to a website uses both."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc9846.html#section-2",
    "from": [
      "support-interview:nd-58"
    ]
  },
  {
    "id": "nd-59",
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
    "q": "A POST with a JSON body gets the answer `415`. The same call works in another tool. Which part of the request do you compare first?",
    "o": [
      "The header `Content-Type`",
      "The header `Host`",
      "The path in the request line",
      "The port on the side of the client"
    ],
    "a": [
      0
    ],
    "e": "An HTTP request has a request line, headers and an empty line, and often a body. `Content-Type` tells the server how to read the body, and 415 means that the server does not accept this type. A typical case: `curl -d` calls its data a web form, so JSON needs the extra header `Content-Type: application/json`.",
    "w": [
      "",
      "A wrong host leads you to another site. You would see a 404 or a strange page.",
      "A wrong path normally gives a 404. API Gateway can give a 403 for it.",
      "The system picks it by chance for each connection. The server does not care."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc9110.html#section-15.5.16",
    "from": [
      "support-interview:nd-59"
    ]
  },
  {
    "id": "nd-60",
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
    "q": "Two instances stand in different Availability Zones. One `iperf3` connection between them reaches about 5 Gbps. With `-P 10`, ten connections together reach three times as much. What does this tell you?",
    "o": [
      "The path has room, and a single connection has its own limit",
      "The network between the two zones has a fault",
      "The security group slows down the first connection",
      "The instance has used up its network credits"
    ],
    "a": [
      0
    ],
    "e": "Between two zones, AWS normally limits one single connection to 5 Gbps. An app that needs more opens several connections at the same time. ENA Express, an option of some instance types that must be turned on at both ends, can raise the limit to 25 Gbps inside one Region. `iperf3` is a clean test, because no disk and no app are part of it.",
    "w": [
      "",
      "About 5 Gbps is the normal limit of one connection, so nothing here points to a fault. With lost packets, one connection would usually stay far below it.",
      "A security group allows traffic or blocks it. It does not limit the speed.",
      "Then ten connections would be slow too."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ena-express.html",
    "from": [
      "support-interview:nd-60"
    ]
  },
  {
    "id": "nd-61",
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
    "q": "On an EC2 instance, a container was started with `-p 127.0.0.1:8080:80`. `curl http://localhost:8080` works there, but nobody outside can open the page. What is the reason?",
    "o": [
      "Docker opened the port only for the machine itself",
      "The app in the container listens on the wrong port",
      "The container must use the network mode `host`",
      "The security group must allow port 80"
    ],
    "a": [
      0
    ],
    "e": "With `-p 8080:80`, Docker opens the port on all addresses of the machine. With `127.0.0.1` in front, only the machine itself can use it. `docker ps` shows the difference: `0.0.0.0:8080->80/tcp` or `127.0.0.1:8080->80/tcp`.",
    "w": [
      "",
      "Then `curl` on the machine would fail too.",
      "Not needed. A published port is enough, if it is open on the other addresses of the machine too.",
      "It must allow 8080, the port of the machine. But as long as Docker listens only on 127.0.0.1, no rule helps."
    ],
    "s": "https://docs.docker.com/engine/network/port-publishing/",
    "from": [
      "support-interview:nd-61"
    ]
  },
  {
    "id": "nd-62",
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
    "q": "On one Linux laptop, www.example.com leads to an old server, even after a restart. All other laptops are fine. `dig www.example.com @DNS-SERVER` asks the DNS server of the office directly and shows the new address. Where does the old address most likely come from?",
    "o": [
      "From the hosts file of this laptop",
      "From the DNS server of the office",
      "From a long TTL of the DNS record",
      "From the route table of the laptop"
    ],
    "a": [
      0
    ],
    "e": "Programs can read the hosts file before they ask DNS. `dig` with an `@` asks only that DNS server. So the two can disagree. `getent ahosts www.example.com` shows what programs on this laptop really use.",
    "w": [
      "",
      "`dig` asked exactly this server and got the new address.",
      "The other laptops would see the old address too, and `dig` would show it.",
      "Routes decide on the way to an address. They do not turn a name into an address."
    ],
    "s": "https://man7.org/linux/man-pages/man5/hosts.5.html",
    "from": [
      "support-interview:nd-62"
    ]
  },
  {
    "id": "nd-63",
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
    "q": "A program sends ten messages to SQS in one batch call and gets the code 200. Only eight messages arrive. What did the program not look at?",
    "o": [
      "The list of failed messages in the body of the answer",
      "The 5xx code that SQS sends for each lost message",
      "The timeout of the connection to SQS",
      "The route to SQS through the NAT gateway"
    ],
    "a": [
      0
    ],
    "e": "In a batch call, some messages can succeed and others can fail. SQS reports each one in the body and can still answer 200. So read the list `Failed`: it names the reason for each message. Repair what is wrong, and send only those messages again.",
    "w": [
      "",
      "There is one code for the whole call, and it was 200.",
      "The answer came, so the call did not time out.",
      "The call reached SQS and got an answer. The network worked."
    ],
    "s": "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SendMessageBatch.html",
    "from": [
      "support-interview:nd-63"
    ]
  },
  {
    "id": "nd-64",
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
    "q": "A Site-to-Site VPN has two tunnels, and both are up. In the office, both end on the same router. Which failure still cuts off the office?",
    "o": [
      "The router in the office breaks",
      "AWS replaces the endpoint of one tunnel",
      "One Availability Zone in AWS has a problem",
      "One of the two tunnels goes down"
    ],
    "a": [
      0
    ],
    "e": "Two tunnels help against a failure on the AWS side. The router and the internet line of the office still exist only once. A second router, and better a second provider, closes this gap.",
    "w": [
      "",
      "The second tunnel can carry the traffic in this time.",
      "The two tunnels end in different zones.",
      "This is what the second tunnel is for."
    ],
    "s": "https://docs.aws.amazon.com/wellarchitected/latest/framework/rel02-bp02.html",
    "from": [
      "support-interview:nd-64"
    ]
  },
  {
    "id": "nd-65",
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
    "q": "In Kubernetes, three pods of an app are ready, and each one answers on its own address. A call to the Service of the app fails. `kubectl get endpointslices` shows no address for this Service. What do you fix first?",
    "o": [
      "The labels that the Service looks for",
      "The `targetPort` of the Service",
      "The Ingress in front of the Service",
      "The health check of the pods"
    ],
    "a": [
      0
    ],
    "e": "A Service finds its pods by labels. If no pod has the label that it looks for, the list of addresses stays empty, and the call has nowhere to go. Compare the selector of the Service with the labels of the pods. Often it is a typing mistake.",
    "w": [
      "",
      "A wrong port gives an error too, but the addresses of the pods would be in the list.",
      "The call goes straight to the Service. The Ingress is not on this way.",
      "The pods are ready, so this check passes."
    ],
    "s": "https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/",
    "from": [
      "support-interview:nd-65"
    ]
  },
  {
    "id": "nd-66",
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
    "q": "You create an Ingress in a new Kubernetes cluster. The command succeeds, but no load balancer appears, and nobody can open the site. What is most likely missing?",
    "o": [
      "An Ingress controller",
      "The DNS service of the cluster",
      "A network policy that allows the Ingress",
      "A second pod for the app"
    ],
    "a": [
      0
    ],
    "e": "An Ingress is only a set of rules. A controller has to carry them out. In EKS, the AWS Load Balancer Controller creates an Application Load Balancer for each Ingress.",
    "w": [
      "",
      "It answers name lookups inside the cluster. It does not create load balancers.",
      "Without any policy, everything is allowed. Nothing has to be opened.",
      "More pods help against failures. They do not create a load balancer."
    ],
    "s": "https://kubernetes.io/docs/concepts/services-networking/ingress/",
    "from": [
      "support-interview:nd-66"
    ]
  },
  {
    "id": "nd-67",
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
    "q": "A company opens a new floor with its own subnet. Every device there ends up with a `169.254.x.x` address. The DHCP server is in another subnet and works for the other floors. What is missing?",
    "o": [
      "A DHCP relay on the new floor's router",
      "A second IP address on the DHCP server",
      "A DNS record that points to the DHCP server",
      "A longer lease time"
    ],
    "a": [
      0
    ],
    "e": "The first DHCP message is a broadcast, and a router doesn't pass broadcasts on to another subnet. The relay agent, usually on the router, sends it to the server. The server also needs a range of addresses for the new subnet. So check both: the relay and the range.",
    "w": [
      "",
      "It could answer, but the question never reaches it.",
      "A device without an address can't use DNS.",
      "The devices never get an address in the first place."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc2131.html",
    "from": [
      "support-reports:nd-67"
    ]
  },
  {
    "id": "nd-68",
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
    "q": "The DHCP server stops at 9:00. At 9:05 everyone still works. During the day, one device after another loses its address. Why not all at once?",
    "o": [
      "Each device keeps its address until its own lease ends",
      "The devices share the last address among themselves",
      "The router takes over and hands out addresses for a while",
      "The DHCP server stops slowly"
    ],
    "a": [
      0
    ],
    "e": "A lease is an address on loan. A device first asks for more time when half of the lease is over, and it keeps trying. With a lease of 8 hours, a device that renewed at 8:50 works until 16:50. So \"it started at a different time for everyone\" can point to a DHCP server that died hours ago.",
    "w": [
      "",
      "Two devices can't use the same address without trouble.",
      "It does so only if it runs a DHCP server, and then nothing would stop.",
      "It stopped at 9:00. The devices don't notice until they ask."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc2131.html",
    "from": [
      "support-reports:nd-68"
    ]
  },
  {
    "id": "nd-69",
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
    "q": "A printer with a fixed address drops off the network now and then, always when a certain laptop is in the office. What do you suspect?",
    "o": [
      "Both have the same IP address at times",
      "The laptop uses up the bandwidth of the network",
      "The printer's cable is broken",
      "The laptop has a virus that attacks printers"
    ],
    "a": [
      0
    ],
    "e": "The DHCP server gave the printer's address to the laptop. The other devices then send to whichever of the two answered last. Look at the ARP table: the MAC address behind this IP changes. Move the printer out of the range, or reserve the address for it.",
    "w": [
      "",
      "Then other devices would suffer too, not only the printer.",
      "The cable doesn't know when the laptop is there.",
      "Look for a simple cause first."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc5227.html",
    "from": [
      "support-reports:nd-69"
    ]
  },
  {
    "id": "nd-70",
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
    "q": "A client sends 500 bytes of data in a TCP segment with the sequence number 1000. All of it arrives. Which acknowledgment number comes back?",
    "o": [
      "1500",
      "1000",
      "1001",
      "500"
    ],
    "a": [
      0
    ],
    "e": "The number names the next byte that the receiver expects. Bytes 1000 to 1499 have arrived, so it asks for 1500. In the handshake, a SYN counts as one: a SYN with 1000 is acknowledged with 1001.",
    "w": [
      "",
      "That would say: \"I am still waiting for byte 1000.\"",
      "That would be right after a single byte, or after a SYN with the number 1000.",
      "The number is a position in the stream, not an amount."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc9293.html",
    "from": [
      "support-reports:nd-70"
    ]
  },
  {
    "id": "nd-71",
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
    "q": "In a packet capture, the client sends the acknowledgment number 1500 four times in a row, while more data from the server keeps arriving. What does that tell the server?",
    "o": [
      "The part that starts at 1500 hasn't arrived",
      "All the data that was sent so far has arrived",
      "The client is too busy to take any more data",
      "The client wants to close the connection now"
    ],
    "a": [
      0
    ],
    "e": "The number names the next byte that the client waits for. Later data has arrived, but the client can't confirm it past the gap. After three such repeats, the server sends the missing part again without waiting for its timer (fast retransmit). A few of these are normal. Many mean that the path loses packets or delivers them out of order.",
    "w": [
      "",
      "Then the number would rise with every new segment.",
      "It would say that with a window of 0.",
      "That takes a FIN."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc5681.html",
    "from": [
      "support-reports:nd-71"
    ]
  },
  {
    "id": "nd-72",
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
    "q": "A download starts fast and then stops. In the capture, the client keeps sending `win 0`. Who is the slow one?",
    "o": [
      "The client's program, which reads too slowly",
      "The server, which has no more data to send now",
      "The network, which loses packets",
      "The DNS server"
    ],
    "a": [
      0
    ],
    "e": "In every segment, the receiver says how much more it can take. `win 0` means that its buffer is full: stop for now. Look at the client: its disk may be slow, or the program may be busy with something else. The network and the server are fine.",
    "w": [
      "",
      "The server is waiting for permission to send.",
      "Then you would see segments that are sent again.",
      "The connection has been open for a while."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc9293.html",
    "from": [
      "support-reports:nd-72"
    ]
  },
  {
    "id": "nd-73",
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
    "q": "A copy between two continents runs at about 5 Mbit/s, on a line with 1 Gbit/s. The round trip takes 100 ms. Four copies at the same time run at 5 Mbit/s each. What limits a single copy?",
    "o": [
      "The TCP window, which is only 64 KB",
      "The line between the continents, which is full",
      "The server's disk",
      "Packet loss on the line"
    ],
    "a": [
      0
    ],
    "e": "64 KB every 100 ms is about 5 Mbit/s, whatever the line can do. Modern systems use larger windows (window scaling), so ask which device or old setting turns this off. A program that opens several connections, or a copy of the data closer to the reader, helps too.",
    "w": [
      "",
      "Then four copies would share the 5 Mbit/s.",
      "Four copies together read four times as fast.",
      "Loss is possible, but the exact number points to the window."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc7323.html",
    "from": [
      "support-reports:nd-73"
    ]
  },
  {
    "id": "nd-74",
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
    "q": "`ss` on a proxy shows 15,000 connections in `TIME-WAIT`. The customer thinks this is a leak. What do you say?",
    "o": [
      "It's normal after many short connections",
      "It's a leak in the program, which forgets to close connections",
      "An attack is running, so block the clients",
      "The server needs more memory"
    ],
    "a": [
      0
    ],
    "e": "The side that closes first keeps the connection in this state for a while, so that late packets don't end up in a new connection. It becomes a problem only if a client opens so many connections to one server that it runs out of ports. Then reuse connections: keep-alive, or a pool.",
    "w": [
      "",
      "That state is `CLOSE-WAIT`.",
      "A half-open attack shows as `SYN-RECV`.",
      "These entries are small."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc9293.html",
    "from": [
      "support-reports:nd-74"
    ]
  },
  {
    "id": "nd-75",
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
    "q": "Two computers are plugged into the same switch. They have addresses in different subnets and are in different VLANs. What do they need to talk to each other?",
    "o": [
      "A router, or a switch that can also route",
      "Nothing, because the same switch connects them",
      "A longer network cable",
      "A DNS server"
    ],
    "a": [
      0
    ],
    "e": "A switch passes frames on by MAC address, inside one network. A router passes packets on by IP address, between networks. A VLAN is a separate network on the same switch. A hub, the old kind of box, sent everything to every port.",
    "w": [
      "",
      "A VLAN splits one switch into several separate ones.",
      "The cable has nothing to do with the VLAN.",
      "DNS turns names into addresses. It doesn't carry traffic."
    ],
    "s": "https://docs.openstack.org/neutron/latest/admin/intro-basic-networking.html",
    "from": [
      "support-reports:nd-75"
    ]
  },
  {
    "id": "nd-76",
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
    "q": "Which of these works at layer 7, so that it can choose a server by the address in the web request?",
    "o": [
      "An Application Load Balancer",
      "A switch with several VLANs",
      "A router between two networks",
      "A Network Load Balancer"
    ],
    "a": [
      0
    ],
    "e": "The layers are most useful as a way to look for a fault from the bottom up: is there a link, an address, a route, an open port, a TLS connection, an HTTP answer? Name the first layer that fails, and you know which tool and which team you need.",
    "w": [
      "",
      "It works at layer 2, with MAC addresses.",
      "It works at layer 3, with IP addresses.",
      "It works at layer 4, with IP addresses and ports. It doesn't read the web request."
    ],
    "s": "https://aws.amazon.com/elasticloadbalancing/features/",
    "from": [
      "support-reports:nd-76"
    ]
  },
  {
    "id": "nd-77",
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
    "q": "A user is 200 ms away from a server (there and back). The browser opens a new HTTPS connection over TCP, with TLS 1.3, for the first time. How long does it take, at the least, until the first byte of the page arrives?",
    "o": [
      "About 600 ms",
      "About 200 ms",
      "About 400 ms",
      "About 1,200 ms"
    ],
    "a": [
      0
    ],
    "e": "One trip for TCP, one for TLS 1.3, one for the request and its answer: 3 x 200 ms. DNS comes on top. TLS 1.2 needs one more trip. That's why open connections are reused, and why a CDN near the user helps even if the page itself can't be cached.",
    "w": [
      "",
      "That would be enough only if the connection were already open.",
      "That leaves out the handshake of TCP or of TLS. Only HTTP/3 does both in one trip.",
      "That would be six trips. TLS 1.3 needs fewer."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc9846.html",
    "from": [
      "support-reports:nd-77"
    ]
  },
  {
    "id": "nd-78",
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
    "q": "A firewall allows DNS over UDP port 53 only. Most names work. A few names with very long answers never resolve. Why?",
    "o": [
      "Long answers need TCP, and that is blocked",
      "Long answers need a faster internet line",
      "The DNS server has deleted these names",
      "UDP works only for names inside the company"
    ],
    "a": [
      0
    ],
    "e": "The server marks an answer as cut short, and the client then asks again over TCP. Test it with `dig +tcp name`. Open port 53 for both. \"Works for most names, fails for some\" is a good reason to think of the size of the answer.",
    "w": [
      "",
      "The size is usually a few kilobytes.",
      "It answers, but the answer is cut short.",
      "UDP carries any DNS question."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc7766.html",
    "from": [
      "support-reports:nd-78"
    ]
  },
  {
    "id": "nd-79",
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
    "q": "On one Linux server, every new connection to a name takes 5 seconds longer than on the others. After that it's fast. `/etc/resolv.conf` lists two DNS servers. What do you check?",
    "o": [
      "Whether the first DNS server in the list answers",
      "Whether the website is slow",
      "Whether the disk is full",
      "Whether the certificate of the website is still valid"
    ],
    "a": [
      0
    ],
    "e": "Linux asks the first server, waits 5 seconds by default, and then asks the second one. So everything works, only late. Test each one with `dig @ADDRESS example.com`, and remove or replace the dead one. A delay with a round number is nearly always a timeout.",
    "w": [
      "",
      "The other servers reach the same website quickly.",
      "That gives an error, not an even 5 seconds.",
      "A bad certificate fails. It doesn't wait."
    ],
    "s": "https://man7.org/linux/man-pages/man5/resolv.conf.5.html",
    "from": [
      "support-reports:nd-79"
    ]
  },
  {
    "id": "nd-81",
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
    "q": "A new app on EC2 can call web APIs, but it can't send email directly to other mail servers. The connections to port 25 time out. The security group allows all outbound traffic. Why?",
    "o": [
      "AWS blocks port 25 to the internet by default",
      "The other mail servers are down",
      "Email needs a public DNS name for each user",
      "The app needs an inbound rule for port 25 as well"
    ],
    "a": [
      0
    ],
    "e": "This limits spam. Send through Amazon SES or another mail service on one of its other ports, or ask AWS to lift the block. When a security group and the routes are right and one port still fails, look for a rule of the provider.",
    "w": [
      "",
      "All of them at once is unlikely.",
      "A user needs an address. The server is what needs a name.",
      "It opens the connections itself, and answers are let in."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-resource-limits.html",
    "from": [
      "support-reports:nd-81"
    ]
  },
  {
    "id": "nd-82",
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
    "q": "An old program can sign in to an FTP server, but listing the files hangs. A firewall is in front of the client. What do you try?",
    "o": [
      "Passive mode for the data connection",
      "A new password",
      "A larger window for TCP",
      "Port 443 instead of port 21 for the sign-in"
    ],
    "a": [
      0
    ],
    "e": "FTP uses one connection for commands and another one for data. In active mode, the server calls the client back, and the client's firewall drops that. In passive mode, the client opens both. SFTP needs only one connection, over SSH, and is encrypted.",
    "w": [
      "",
      "The sign-in works.",
      "Not a single byte of the list arrives.",
      "FTP servers don't listen there."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc1579.html",
    "from": [
      "support-reports:nd-82"
    ]
  },
  {
    "id": "nd-83",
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
    "q": "A network team says: \"We use OSPF inside the company and BGP to our providers.\" Why two protocols?",
    "o": [
      "OSPF is for paths in one network, BGP for paths between networks",
      "OSPF is for IPv4 addresses, and BGP is for IPv6 addresses only",
      "OSPF is the old version of BGP, and the team hasn't replaced it yet",
      "OSPF encrypts what it carries, and BGP doesn't"
    ],
    "a": [
      0
    ],
    "e": "With OSPF, all routers in one area of the network know the same map and work out the shortest paths from it. BGP runs between organizations. Each has a number (an AS number), and BGP says which networks can be reached through whom, so that each side can apply its own rules. AWS uses BGP for Direct Connect and for VPNs with dynamic routing.",
    "w": [
      "",
      "Both exist for IPv4 and for IPv6.",
      "They are two protocols for two jobs, and both are in use.",
      "Neither encrypts your data. They only exchange routes."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc2328.html",
    "from": [
      "support-reports:nd-83"
    ]
  },
  {
    "id": "nd-84",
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
    "q": "A company's router sends traffic for AWS into VPN tunnel 1. The route was typed in by hand (a static route). Tunnel 1 breaks, and the traffic still goes there. What would have moved it to tunnel 2 without a person?",
    "o": [
      "Dynamic routing with BGP on both tunnels",
      "A second static route with exactly the same priority",
      "A shorter TTL on the DNS record of the servers",
      "A larger subnet on the company's side"
    ],
    "a": [
      0
    ],
    "e": "With BGP, both sides keep checking that the other one answers. When a tunnel dies, its routes go away, and the router uses those of the second tunnel. A plain static route stays until someone changes it. AWS recommends devices that support BGP for this reason.",
    "w": [
      "",
      "The router still doesn't notice that tunnel 1 is dead. Part of the traffic would go on getting lost.",
      "DNS gives the address of a server. It doesn't choose the tunnel.",
      "The size of the subnet has no influence on the path."
    ],
    "s": "https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-static-dynamic.html",
    "from": [
      "support-reports:nd-84"
    ]
  },
  {
    "id": "nd-85",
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
    "q": "In IPv6, which messages do the job that ARP does in IPv4?",
    "o": [
      "Neighbor Solicitation and Neighbor Advertisement, which are ICMPv6 messages",
      "ARP requests sent to the all-nodes address FF02::1",
      "DHCPv6 requests and replies",
      "DNS lookups for AAAA records"
    ],
    "a": [
      0
    ],
    "e": "IPv6 replaces ARP with Neighbor Discovery. A host sends a Neighbor Solicitation to a multicast address made from the target's address, and the target answers with a Neighbor Advertisement that carries its hardware address. The same protocol also has Router Solicitation and Router Advertisement, which let a host find its router.",
    "w": [
      "",
      "IPv6 has no ARP at all. And a solicitation goes to a small multicast group, not to every node.",
      "DHCPv6 hands out addresses and settings. It does not map an address to a hardware address.",
      "An AAAA record turns a name into an IPv6 address. It says nothing about which hardware address on the local link owns it."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc4861.html",
    "from": [
      "question-bank-2026-12-23:nd-85"
    ]
  },
  {
    "id": "nd-86",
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
    "q": "Under heavy load, new clients of a Linux server sometimes need one or more extra seconds to connect, or time out and try again, while existing users are fine and the CPU is calm. The app takes new connections from its socket slowly. What is the likely cause?",
    "o": [
      "The queue of connections waiting for the app to accept them is full",
      "A security group blocks the new clients",
      "The DNS record of the server has too long a TTL",
      "The MTU on the server's network card is too small"
    ],
    "a": [
      0
    ],
    "e": "A listening socket keeps a queue of connections that finished the handshake but that the app has not accepted yet. Its length is the backlog that the app passes to `listen`, capped by `net.core.somaxconn`. When the queue is full, Linux by default does not refuse a new TCP client: it ignores the request, the client sends it again a second or more later, and that later try may get in. That is the wait the clients see. The lasting fix is an app that accepts faster, then a larger backlog.",
    "w": [
      "",
      "A blocking rule would stop those clients every time, not only under load.",
      "A TTL decides how long others keep the DNS answer. The clients already reached the server.",
      "An MTU problem makes large packets vanish. It does not depend on how many clients connect at once."
    ],
    "s": "https://man7.org/linux/man-pages/man2/listen.2.html",
    "from": [
      "question-bank-2026-12-23:nd-86"
    ]
  },
  {
    "id": "nd-87",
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
    "q": "Requests to a service take anywhere from 10 milliseconds to 30 seconds. With round robin, some servers pile up long requests while others sit idle. Which balancing method fits better?",
    "o": [
      "Least connections: send each new request to the server with the fewest open connections",
      "Round robin with equal weights on every server",
      "A hash on the client's IP address",
      "More servers behind the same round robin"
    ],
    "a": [
      0
    ],
    "e": "Round robin hands out requests in turn and does not look at how busy a server is. Least connections counts the open connections, so a server stuck with long requests gets fewer new ones. nginx offers it as `least_conn`, and it still respects the weights.",
    "w": [
      "",
      "Equal weights are what round robin already does here. It still ignores how long each request takes.",
      "A hash keeps each client on one server. It helps with sessions, not with uneven request lengths.",
      "More servers spread the load thinner, but round robin still sends work to a server that is already full."
    ],
    "s": "https://nginx.org/en/docs/http/ngx_http_upstream_module.html",
    "from": [
      "question-bank-2026-12-23:nd-87"
    ]
  },
  {
    "id": "nd-88",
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
    "q": "A Client VPN endpoint uses split tunnel. Users reach servers in 10.1.0.0/16, but not those in 10.2.0.0/16, which sits behind the same VPC. Their internet works. What is the most likely cause?",
    "o": [
      "The endpoint's route table has no route for 10.2.0.0/16, so that traffic does not enter the tunnel",
      "Split tunnel sends all traffic into the tunnel, so the internet should fail too",
      "The users' DNS cache still holds old answers",
      "The VPN tunnel is down"
    ],
    "a": [
      0
    ],
    "e": "With split tunnel, the endpoint pushes only the routes in its route table to the clients, and only traffic for those networks goes through the tunnel. A network that is missing from the table goes out over the user's normal internet connection and never arrives. Add the route to the endpoint's route table. Note that a change to that table resets the users' connections.",
    "w": [
      "",
      "That is the default without split tunnel. With split tunnel, only the listed networks go through the tunnel.",
      "Old DNS answers would hit single names. Here a whole address range fails while its neighbour works, which points to a route.",
      "Servers in 10.1.0.0/16 still answer through the same tunnel."
    ],
    "s": "https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/split-tunnel-vpn.html",
    "from": [
      "question-bank-2026-12-23:nd-88"
    ]
  }
]);

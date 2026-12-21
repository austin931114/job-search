// Term cards, primary topic Networking in depth. Their sources are in the study guide section of the topic.
// Fields: as in the other term files, plus imp (how important the item is for a role: more, less or skip).
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "ipsec-vpn",
    "term": "IPsec VPN",
    "topic": "netdeep",
    "match": [
      "IPsec",
      "Site-to-Site VPN",
      "IKE"
    ],
    "short": "An encrypted tunnel between two networks over the internet, set up in two phases.",
    "more": "Phase 1 (the IKE SA) proves who the other side is. Phase 2 (the Child SA) agrees how to encrypt the data. Then routes decide what uses the tunnel.",
    "ex": "Phase 1 is up but phase 2 fails: the key is right, so compare the encryption settings.",
    "vs": "AWS Client VPN connects single users and uses TLS, not IPsec.",
    "test": "Check in order: phase 1, phase 2, tunnel address, routes, filters. \"Tunnel up, no traffic\" is usually a route or a filter.",
    "see": [
      "vpn-traffic-selector",
      "bgp",
      "direct-connect"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:ipsec-vpn"
    ]
  },
  {
    "id": "vpn-traffic-selector",
    "term": "Traffic selector",
    "topic": "netdeep",
    "match": [
      "traffic selector",
      "traffic selectors",
      "encryption domain"
    ],
    "short": "The list of address ranges that may use a VPN tunnel.",
    "more": "If it does not cover a network, packets from that network are dropped, although the tunnel is up.",
    "ex": "A new office network cannot reach the VPC, while the old one can. The selector lists only the old range.",
    "vs": "A route sends packets to the tunnel. A selector decides whether the tunnel accepts them.",
    "test": "Some networks work and one does not: compare the selectors and the routes for that range. AWS allows one pair of selectors per tunnel, so widen it instead of adding a second.",
    "see": [
      "ipsec-vpn",
      "longest-prefix-match"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-interview:vpn-traffic-selector"
    ]
  },
  {
    "id": "direct-connect",
    "term": "AWS Direct Connect",
    "topic": "netdeep",
    "match": [
      "Direct Connect"
    ],
    "short": "A private network line from a customer's site to AWS that does not cross the public internet.",
    "more": "It gives steadier performance than a VPN. It is not encrypted by default: run a VPN over it, or use MACsec where it is supported.",
    "ex": "A bank uses Direct Connect as its main link, with a VPN as a backup.",
    "vs": "A Site-to-Site VPN goes over the internet, is encrypted, and is quick to set up.",
    "test": "\"Private\" does not mean \"encrypted\".",
    "see": [
      "ipsec-vpn",
      "bgp"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:direct-connect"
    ]
  },
  {
    "id": "bgp",
    "term": "BGP",
    "full": "Border Gateway Protocol",
    "topic": "netdeep",
    "match": [
      "BGP",
      "AS path"
    ],
    "short": "The protocol that networks use to tell each other which addresses they can reach.",
    "more": "It runs over TCP port 179. If two routes are for the same prefix, the shorter AS path (fewer networks to cross) usually wins.",
    "ex": "An office adds a network, and BGP announces it to AWS without anyone typing a route.",
    "vs": "A static route is typed in by hand and does not notice a dead path.",
    "test": "BGP went down after new sites were added: count the announced routes. A virtual private gateway accepts 100.",
    "see": [
      "longest-prefix-match",
      "ipsec-vpn",
      "direct-connect"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:bgp"
    ]
  },
  {
    "id": "longest-prefix-match",
    "term": "Longest prefix match",
    "topic": "netdeep",
    "match": [
      "longest prefix",
      "longest prefix match",
      "most specific route"
    ],
    "short": "The rule that the most specific route that matches a destination wins.",
    "more": "`/24` is more specific than `/16`. Path length and other details only decide between routes to the same prefix.",
    "ex": "`10.1.5.0/24` and `10.1.0.0/16` both match `10.1.5.9`. The packet takes the `/24`.",
    "vs": "The shortest AS path is a later step, for equal prefixes only.",
    "test": "Traffic takes an odd path: look for a more specific route. On Linux, `ip route get <address>` shows the choice.",
    "see": [
      "bgp",
      "cidr"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:longest-prefix-match"
    ]
  },
  {
    "id": "mtu",
    "term": "MTU",
    "full": "Maximum transmission unit",
    "topic": "netdeep",
    "match": [
      "MTU"
    ],
    "short": "The size of the largest packet that a network link can carry.",
    "more": "1500 bytes is usual on Ethernet and the internet. A VPN has less room, because it adds its own headers.",
    "ex": "Logins over a VPN work, but copying a file hangs. The large packets do not fit.",
    "vs": "MSS is the largest amount of data in one TCP segment. It is smaller than the MTU by the size of the headers.",
    "test": "Small traffic works and large traffic hangs: think of MTU first. Test with `ping -M do -s <size>`.",
    "see": [
      "path-mtu-discovery",
      "mss-clamping",
      "ipsec-vpn"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:mtu"
    ]
  },
  {
    "id": "path-mtu-discovery",
    "term": "Path MTU discovery",
    "topic": "netdeep",
    "match": [
      "path MTU discovery",
      "fragmentation needed"
    ],
    "short": "How a sender finds the largest packet size that fits the whole path.",
    "more": "A router that cannot pass a packet on sends back the ICMP message \"fragmentation needed\". The sender then uses smaller packets.",
    "ex": "A firewall blocks all ICMP. The message never arrives, and large transfers hang.",
    "vs": "`ping` uses other ICMP messages. A working `ping` does not show that this message gets through.",
    "test": "Do not block all ICMP. Allow type 3 code 4, also in network ACLs.",
    "see": [
      "mtu",
      "mss-clamping",
      "network-acl"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-interview:path-mtu-discovery"
    ]
  },
  {
    "id": "mss-clamping",
    "term": "MSS clamping",
    "topic": "netdeep",
    "match": [
      "MSS clamping",
      "MSS"
    ],
    "short": "A router setting that lowers the segment size in TCP handshakes, so that packets fit a smaller path.",
    "more": "It is a common fix on VPN devices. It works for TCP only, not for UDP.",
    "ex": "After the VPN device clamps the MSS, file copies stop hanging.",
    "vs": "Path MTU discovery lets the sender find the size itself, and it needs ICMP.",
    "test": "AWS Site-to-Site VPN does not support path MTU discovery, so clamping is the usual fix there.",
    "see": [
      "mtu",
      "path-mtu-discovery"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-interview:mss-clamping"
    ]
  },
  {
    "id": "arp",
    "term": "ARP",
    "full": "Address Resolution Protocol",
    "topic": "netdeep",
    "match": [
      "ARP"
    ],
    "short": "How a host finds the hardware (MAC) address that belongs to an IP address in its own network.",
    "more": "The question is a broadcast, so it does not leave the local network. For other networks, the host asks for the gateway's address instead.",
    "ex": "A host with the mask `/16` instead of `/24` sends ARP for a server in another network, and nobody answers.",
    "vs": "DNS turns names into IP addresses. ARP turns IP addresses into MAC addresses.",
    "test": "`ip neigh` shows the table. `FAILED` or `INCOMPLETE` for the gateway means that nothing outside the network will work.",
    "see": [
      "cidr",
      "longest-prefix-match"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:arp"
    ]
  },
  {
    "id": "close-wait",
    "term": "CLOSE_WAIT",
    "topic": "netdeep",
    "match": [
      "CLOSE_WAIT"
    ],
    "short": "The state of a TCP connection that the other side has closed and the local program has not.",
    "more": "It has no time limit. It ends when the program closes its socket.",
    "ex": "An application has 9,000 connections in this state and then reports \"Too many open files\".",
    "vs": "`TIME_WAIT` is on the side that closed first, is normal, and ends by itself.",
    "test": "A growing number is a bug in the local application, not in the network or the kernel.",
    "see": [
      "time-wait",
      "file-descriptor"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:close-wait"
    ]
  },
  {
    "id": "time-wait",
    "term": "TIME_WAIT",
    "topic": "netdeep",
    "match": [
      "TIME_WAIT"
    ],
    "short": "A short waiting state after a TCP connection has closed, on the side that closed first.",
    "more": "It makes sure that late packets do not end up in a new connection.",
    "ex": "A busy proxy shows thousands of these. It is usually harmless.",
    "vs": "`CLOSE_WAIT` means that the local program forgot to close.",
    "test": "Reuse connections before you change kernel settings.",
    "see": [
      "close-wait",
      "ephemeral-port"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-interview:time-wait"
    ]
  },
  {
    "id": "tcp-keepalive",
    "term": "TCP keepalive",
    "topic": "netdeep",
    "match": [
      "TCP keepalive",
      "TCP keepalives"
    ],
    "short": "Small packets on a quiet connection that keep it known to the devices on the path.",
    "more": "The program must turn it on. Linux waits 2 hours by default before the first one.",
    "ex": "A connection through a NAT gateway is quiet for 10 minutes, and its next use gets a reset.",
    "vs": "HTTP keep-alive reuses one connection for many requests. TCP keepalive checks a quiet one.",
    "test": "NAT gateways forget a connection after 350 idle seconds, so send keepalives more often than that.",
    "see": [
      "nat-gateway",
      "http-keep-alive"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:tcp-keepalive"
    ]
  },
  {
    "id": "nxdomain",
    "term": "NXDOMAIN",
    "topic": "netdeep",
    "match": [
      "NXDOMAIN"
    ],
    "short": "The DNS answer that says the name does not exist.",
    "more": "If the name exists but has no record of the type you asked for, the answer is `NOERROR` with nothing in it.",
    "ex": "A typing mistake in a host name, or a record that is missing from a private hosted zone.",
    "vs": "`SERVFAIL` means that the server could not get an answer, so you do not know whether the name exists.",
    "test": "Check the spelling, then which zone answered, then whether an old \"does not exist\" answer is cached.",
    "see": [
      "servfail",
      "negative-caching",
      "split-horizon-dns"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:nxdomain"
    ]
  },
  {
    "id": "servfail",
    "term": "SERVFAIL",
    "topic": "netdeep",
    "match": [
      "SERVFAIL"
    ],
    "short": "The DNS answer that says the server failed to work out a result.",
    "more": "Common causes: the domain's name servers do not respond, the delegation is broken, or a DNSSEC check fails.",
    "ex": "A domain fails for everyone after its DNSSEC keys were changed in the wrong order.",
    "vs": "`NXDOMAIN` is a clear \"this name does not exist\".",
    "test": "Ask each of the domain's name servers directly with `dig @<server>`.",
    "see": [
      "nxdomain",
      "recursive-resolver"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:servfail"
    ]
  },
  {
    "id": "negative-caching",
    "term": "Negative caching",
    "topic": "netdeep",
    "match": [
      "negative caching",
      "negative answer"
    ],
    "short": "Resolvers also remember the answer that a name does not exist.",
    "more": "How long depends on the zone's SOA record, not on the TTL of the record you create later.",
    "ex": "You test a name, create it afterwards, and it still fails for you but works for others.",
    "vs": "Normal caching keeps an address. Negative caching keeps a \"no\".",
    "test": "Create the record first and test it second.",
    "see": [
      "nxdomain",
      "ttl"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-interview:negative-caching"
    ]
  },
  {
    "id": "split-horizon-dns",
    "term": "Split-horizon DNS",
    "topic": "netdeep",
    "match": [
      "split-horizon DNS",
      "split-horizon",
      "split horizon"
    ],
    "short": "Giving a different DNS answer for the same name, depending on who asks.",
    "more": "In AWS, a private hosted zone answers inside its VPCs, and the public zone answers everyone else.",
    "ex": "`www.example.com` works from home but not in the VPC, because the private zone has no `www` record.",
    "vs": "A cached old answer is a matter of time. Here the difference is the place.",
    "test": "By default, a name that is missing from the private zone returns `NXDOMAIN` and is not looked up in public DNS.",
    "see": [
      "nxdomain",
      "resolver-endpoint"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:split-horizon-dns"
    ]
  },
  {
    "id": "resolver-endpoint",
    "term": "Resolver endpoint",
    "topic": "netdeep",
    "match": [
      "Resolver endpoint",
      "inbound endpoint",
      "outbound endpoint"
    ],
    "short": "A way to pass DNS queries between a VPC and an office network.",
    "more": "It belongs to Route 53 VPC Resolver, which was called Route 53 Resolver. Inbound: the office asks AWS. Outbound, with a forwarding rule: the VPC asks the office.",
    "ex": "Office servers resolve a private hosted zone through an inbound endpoint.",
    "vs": "A VPC endpoint carries traffic to a service. A Resolver endpoint carries DNS queries.",
    "test": "Name the direction as seen from the VPC.",
    "see": [
      "split-horizon-dns",
      "recursive-resolver"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-interview:resolver-endpoint"
    ]
  },
  {
    "id": "sni",
    "term": "SNI",
    "full": "Server Name Indication",
    "topic": "netdeep",
    "match": [
      "SNI",
      "Server Name Indication"
    ],
    "short": "The host name that a client sends in its first TLS message, so that the server can pick the right certificate.",
    "more": "It lets one IP address serve many HTTPS sites.",
    "ex": "An old device sends no SNI and gets the default certificate, which is for another site.",
    "vs": "The `Host` header names the site too, but only after TLS is set up.",
    "test": "Wrong certificate for some clients only: test with `openssl s_client -servername`.",
    "see": [
      "certificate",
      "tls"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-interview:sni"
    ]
  },
  {
    "id": "privatelink",
    "term": "AWS PrivateLink",
    "topic": "netdeep",
    "match": [
      "PrivateLink",
      "interface endpoint"
    ],
    "short": "A private way to offer or reach one service through an endpoint in your own VPC.",
    "more": "The endpoint is a network interface with its own security group. Only the consumer can start connections.",
    "ex": "Two companies use the same address range, so peering is impossible. PrivateLink still connects the one service they need.",
    "vs": "VPC peering connects whole networks and does not allow overlapping ranges.",
    "test": "Calls to a new endpoint time out: check that its security group allows HTTPS.",
    "see": [
      "vpc-endpoint",
      "vpc-peering"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "from": [
      "support-interview:privatelink"
    ]
  }
]);

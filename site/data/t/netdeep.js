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
    "ex": "Phase 1 is up but phase 2 fails: the key is right, so compare the encryption settings and the address ranges.",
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
    "more": "It makes sure that late packets do not end up in a new connection, and that the last ACK can be sent again if it got lost. The TCP standard says to wait twice the longest packet lifetime (2 x 2 minutes). Linux waits 60 seconds. If the client closed first, it cannot use that temporary port again for the same server during the wait, so very many short connections can run out of ports.",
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
    "ex": "After its DNSSEC keys were changed in the wrong order, a domain fails for everyone whose resolver checks the signatures.",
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
    "test": "Wrong certificate for some clients only: compare `openssl s_client` with `-servername NAME` and with `-noservername`. The openssl of macOS does not know the second option: there, leave out `-servername`.",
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
      "netdeep",
      "design"
    ],
    "roles": [
      "support",
      "solutions"
    ],
    "imp": {
      "support": "less",
      "solutions": "less"
    },
    "from": [
      "support-interview:privatelink"
    ]
  },
  {
    "id": "eni",
    "term": "Elastic network interface",
    "topic": "netdeep",
    "match": [
      "ENI",
      "network interfaces",
      "network interface"
    ],
    "short": "The virtual network card of an instance, a load balancer, an endpoint or a task.",
    "more": "It holds the private address, the security groups and sometimes a public address. Each line of a flow log belongs to one network interface and shows its ID.",
    "ex": "A Lambda function in a VPC has network interfaces in your subnets, and they have only private addresses.",
    "vs": "An Elastic IP address is a fixed public address. It can be attached to a network interface.",
    "test": "In doubt, find the network interface first. It shows the subnet, the addresses and the security groups in one place.",
    "see": [
      "elastic-ip",
      "security-group",
      "awsvpc-mode"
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
      "support-interview:eni"
    ]
  },
  {
    "id": "awsvpc-mode",
    "term": "awsvpc network mode",
    "topic": "netdeep",
    "match": [
      "awsvpc"
    ],
    "short": "An ECS network mode in which every task has its own network interface and its own private address.",
    "more": "So a task has its own security group, and its target group uses the target type `ip`. Fargate always works in this way.",
    "ex": "Tasks on EC2 in a public subnet cannot reach the internet, because their interface gets no public address.",
    "vs": "In bridge mode the tasks share the address of the host and get different ports.",
    "test": "Task has no internet in `awsvpc` mode on EC2: private subnet plus NAT gateway, or VPC endpoints.",
    "see": [
      "eni",
      "target-group"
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
      "support-interview:awsvpc-mode"
    ]
  },
  {
    "id": "sticky-session",
    "term": "Sticky session",
    "topic": "netdeep",
    "match": [
      "Sticky sessions",
      "session affinity"
    ],
    "short": "A load balancer setting that sends the same user to the same server each time.",
    "more": "An Application Load Balancer remembers the server with the cookie `AWSALB`.",
    "ex": "Users lose their login after a second server is added. Sticky sessions help at once.",
    "vs": "A shared session store is the lasting fix: any server can then serve any user.",
    "test": "If the one server fails, its users still lose their session. So sticky sessions are a quick help, not a cure.",
    "see": [
      "target-group",
      "alb-idle-timeout"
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
      "support-interview:sticky-session"
    ]
  },
  {
    "id": "imds",
    "term": "Instance metadata service",
    "topic": "netdeep",
    "match": [
      "IMDS",
      "IMDSv2",
      "metadata service"
    ],
    "short": "A small AWS service that every EC2 instance can reach at 169.254.169.254. It gives an app the keys of the instance's role.",
    "more": "IMDSv2 is the newer version. It asks for a token first. Its answer has a hop limit. The usual default is 1, and Amazon Linux 2023 starts with 2.",
    "ex": "An app finds its keys on the host, but not in a Docker container: the container is one hop further away. Set the hop limit to 2.",
    "vs": "User data is the script that runs at the first start. You can read it here too, but it gives no keys.",
    "test": "\"Unable to locate credentials\" in a container on EC2: think of the hop limit.",
    "see": [
      "link-local-address"
    ],
    "topics": [
      "netdeep",
      "linux"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "from": [
      "support-interview:imds",
      "linux-interview:imds"
    ]
  },
  {
    "id": "redirect-loop",
    "term": "Redirect loop",
    "topic": "netdeep",
    "match": [
      "too many redirects",
      "ERR_TOO_MANY_REDIRECTS"
    ],
    "short": "The browser is redirected again and again until it gives up.",
    "more": "Often a load balancer or CDN ends HTTPS and speaks HTTP to the app, and the app redirects HTTP to HTTPS.",
    "ex": "`curl -sIL --max-redirs 5 URL` shows the same `Location` again and again.",
    "vs": "A single redirect is normal, for example from http to https.",
    "test": "Let one place do the redirect. Behind a load balancer, let the app read `X-Forwarded-Proto`. With a CDN in front, let the CDN connect to your server with HTTPS.",
    "see": [
      "x-forwarded-for"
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
      "support-interview:redirect-loop"
    ]
  },
  {
    "id": "dhcp-option-set",
    "term": "DHCP option set",
    "topic": "netdeep",
    "match": [
      "DHCP options set",
      "DHCP option sets"
    ],
    "short": "The network settings that a VPC hands to its instances, above all the DNS server.",
    "more": "You cannot edit one. You create a new one and link it to the VPC. Running instances take it when they renew their lease, within a few hours.",
    "ex": "A company sets its own DNS server here. After a typing mistake, no instance can resolve names.",
    "vs": "Route 53 VPC Resolver rules send only some names to another DNS server.",
    "test": "Names fail in the whole VPC, but `dig @169.254.169.253` works: look at the DHCP option set.",
    "see": [
      "dhcp",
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
      "support-interview:dhcp-option-set"
    ]
  },
  {
    "id": "asymmetric-routing",
    "term": "Asymmetric routing",
    "topic": "netdeep",
    "match": [],
    "short": "The reply takes another way than the request.",
    "more": "A firewall on one of the two ways sees only half of the conversation and drops it.",
    "ex": "Two VPN tunnels are up. The office sends a request through one, and AWS answers through the other. The firewall in the office drops the answer.",
    "vs": "A missing return route is simpler: the reply has no way at all.",
    "test": "The request arrives, the server answers, and the client gets nothing: compare the way there with the way back.",
    "see": [
      "stateful-firewall",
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
      "support-interview:asymmetric-routing"
    ]
  },
  {
    "id": "blackhole-route",
    "term": "Blackhole route",
    "topic": "netdeep",
    "match": [
      "blackhole"
    ],
    "short": "A route whose target cannot be used. It was deleted or detached, or the peering connection is not accepted yet. All packets for it are lost.",
    "more": "AWS shows the status `blackhole` in the route table, for example after somebody deleted a NAT gateway or a peering connection.",
    "ex": "Private instances time out since this morning, and 0.0.0.0/0 has the status `blackhole`.",
    "vs": "A missing route gives a similar timeout, but there is no line for it in the table.",
    "test": "After every cleanup, look for `blackhole` in the route tables.",
    "see": [
      "route-table",
      "nat-gateway"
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
      "support-interview:blackhole-route"
    ]
  },
  {
    "id": "client-vpn",
    "term": "AWS Client VPN",
    "topic": "netdeep",
    "match": [
      "Client VPN"
    ],
    "short": "A VPN for single users: an app on a laptop connects it to a VPC.",
    "more": "For each target range it needs a route and an authorization rule, which says who may go there.",
    "ex": "A user is connected and reaches one VPC, but not the peered one. The route or the rule for it is missing.",
    "vs": "Site-to-Site VPN connects a whole office. It uses IPsec, and Client VPN uses TLS.",
    "test": "Connected, but nothing works: check the authorization rule, the route, then the security group.",
    "see": [
      "ipsec-vpn",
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
      "support-interview:client-vpn"
    ]
  },
  {
    "id": "retransmission",
    "term": "Retransmission",
    "topic": "netdeep",
    "match": [
      "retransmissions"
    ],
    "short": "TCP sends a packet again, because no confirmation came in time.",
    "more": "A few are normal. Many of them make a connection slow or let it hang.",
    "ex": "In `tcpdump` you see the same SYN three times and no answer: something drops it.",
    "vs": "A reset (RST) is a clear end. A retransmission is a new try.",
    "test": "Repeated SYN: a firewall or a route. Repeated large packets after a good handshake: packet size.",
    "see": [
      "handshake",
      "mtu"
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
      "support-interview:retransmission"
    ]
  },
  {
    "id": "port-address-translation",
    "term": "Port address translation",
    "topic": "netdeep",
    "match": [],
    "short": "NAT that also changes the port, so that many machines can share one public address. Short: PAT.",
    "more": "The gateway keeps a table: this port belongs to that machine. A NAT gateway has 55,000 ports for each address and destination.",
    "ex": "Two laptops open the same site through one office router. Each connection has its own port there.",
    "vs": "An Elastic IP address on one instance needs no port change: one machine, one address.",
    "test": "New connections to one busy target fail at peak times: the gateway may be out of ports.",
    "see": [
      "nat",
      "nat-gateway",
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
      "support-interview:port-address-translation"
    ]
  },
  {
    "id": "global-accelerator",
    "term": "AWS Global Accelerator",
    "topic": "netdeep",
    "match": [
      "Global Accelerator"
    ],
    "short": "Two fixed public IPv4 addresses that lead users into the AWS network close to them, and then to a healthy Region.",
    "more": "It works at layer 4 and caches nothing.",
    "ex": "Customers must put fixed addresses on their firewall list, and the app runs in two Regions.",
    "vs": "CloudFront caches content and works with HTTP. Global Accelerator carries any TCP or UDP traffic.",
    "test": "Fixed addresses or fast failover between Regions: Global Accelerator. Caching: CloudFront.",
    "see": [
      "network-load-balancer",
      "route-53"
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
      "support-interview:global-accelerator"
    ]
  },
  {
    "id": "gateway-load-balancer",
    "term": "Gateway Load Balancer",
    "topic": "netdeep",
    "match": [
      "GWLB"
    ],
    "short": "A load balancer that sends traffic through a group of firewall machines before it goes on.",
    "more": "It works at layer 3. It wraps the packets in a protocol called GENEVE, on UDP port 6081.",
    "ex": "A company wants every packet to pass its own firewall product, and several copies of it for safety.",
    "vs": "An Application or Network Load Balancer is for your app. This one is for firewalls.",
    "test": "You will hardly be asked for details. Know what it is for.",
    "see": [
      "load-balancer",
      "network-load-balancer"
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
      "support-interview:gateway-load-balancer"
    ]
  },
  {
    "id": "cross-zone",
    "term": "Cross-zone load balancing",
    "topic": "netdeep",
    "match": [
      "cross-zone"
    ],
    "short": "The load balancer spreads requests over the targets in all zones, not only in its own zone.",
    "more": "It is on for an Application Load Balancer. For a Network Load Balancer it is off, until you turn it on.",
    "ex": "One zone has 2 targets and the other has 8. Without cross-zone, each of the 2 gets four times the work.",
    "vs": "Multi-AZ only means that targets exist in several zones.",
    "test": "Uneven load behind a Network Load Balancer: ask for the number of targets per zone.",
    "see": [
      "availability-zone",
      "network-load-balancer"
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
      "support-interview:cross-zone"
    ]
  },
  {
    "id": "broadcast-domain",
    "term": "Broadcast domain",
    "topic": "netdeep",
    "match": [],
    "short": "All machines that hear each other's messages to everyone. It ends at the router.",
    "more": "A switch passes a broadcast on, and a router does not. A VPC does not support broadcast at all.",
    "ex": "A cluster program finds its partners by broadcast. In a VPC it needs a list or DNS names.",
    "vs": "A subnet is a range of addresses. In an office, the two are often the same.",
    "test": "Asked now and then as a basic question. One sentence is enough.",
    "see": [
      "router",
      "mac-address",
      "arp"
    ],
    "topics": [
      "netdeep"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "skip"
    },
    "from": [
      "support-interview:broadcast-domain"
    ]
  },
  {
    "id": "http-request",
    "term": "HTTP request",
    "topic": "netdeep",
    "match": [
      "request line",
      "HTTP requests"
    ],
    "short": "What a client sends to a web server: a request line, headers, an empty line and often a body.",
    "more": "The request line holds the method, the path and the version. The headers say which site you want, who you are, and what kind of data you send.",
    "ex": "`POST /orders HTTP/1.1`, then headers such as `Host: api.example.com`, `Content-Type: application/json` and `Content-Length: 11`, then an empty line, then the JSON `{\"item\": 5}`.",
    "vs": "The answer has the same form, but it starts with a status line such as `HTTP/1.1 200 OK`.",
    "test": "An API call fails: compare the method, the path, `Authorization` and `Content-Type` with a call that works.",
    "see": [
      "request-id"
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
      "support-interview:http-request"
    ]
  },
  {
    "id": "host-firewall",
    "term": "Host firewall",
    "topic": "netdeep",
    "match": [
      "iptables",
      "firewalld",
      "Windows Firewall"
    ],
    "short": "A firewall inside the machine itself, such as iptables on Linux or the Windows Firewall.",
    "more": "AWS does not show it. The security group can allow a port, and the machine still drops the packet.",
    "ex": "Security group, network ACL and routes are right, and port 443 still times out. On the machine, `sudo iptables -L -n -v` or `sudo nft list ruleset` shows a rule that drops the packets.",
    "vs": "A security group works outside the machine, and you see its rules in the console.",
    "test": "All AWS rules are right and it still times out: look inside the machine, and test from another network too.",
    "see": [
      "security-group",
      "stateful-firewall"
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
      "support-interview:host-firewall"
    ]
  },
  {
    "id": "iperf3",
    "term": "iperf3",
    "topic": "netdeep",
    "match": [
      "iperf"
    ],
    "short": "A tool that measures how much data a path can carry between two machines.",
    "more": "One machine runs `iperf3 -s`, the other one `iperf3 -c HOST`. With `-P 10` it uses ten connections at once.",
    "ex": "One connection reaches 5 Gbps and ten reach more. So the path has room, and in AWS this is the normal limit of one connection.",
    "vs": "`ping` shows the delay, not the bandwidth.",
    "test": "\"The network is slow\": measure the delay with `ping` and the bandwidth with `iperf3`.",
    "see": [
      "retransmission"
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
      "support-interview:iperf3"
    ]
  },
  {
    "id": "lan-wan",
    "term": "LAN and WAN",
    "topic": "netdeep",
    "match": [
      "local area network",
      "wide area network"
    ],
    "short": "A LAN is the network in one place, such as an office. A WAN joins places that are far apart.",
    "more": "Inside a LAN, switches pass the data on. Between LANs, routers do it, often over a provider or a VPN.",
    "ex": "The office in Berlin is one LAN. Its line to the office in London is a WAN link.",
    "vs": "A VPC feels like a LAN, but it has no broadcast, and you cannot log in to its router. You control the traffic with route tables, security groups and network ACLs.",
    "test": "Fast inside the office and slow to the other city: look at the WAN link.",
    "see": [
      "router",
      "ipsec-vpn"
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
      "support-interview:lan-wan"
    ]
  },
  {
    "id": "published-port",
    "term": "Published port",
    "topic": "netdeep",
    "match": [
      "port mapping",
      "published ports"
    ],
    "short": "A port of the machine that leads to a port inside a container.",
    "more": "In `-p 8080:80`, 8080 is the port of the machine, and 80 is the port in the container. The security group must allow the port of the machine.",
    "ex": "`docker ps` shows `0.0.0.0:8080->80/tcp`: everybody who may reach the machine can use port 8080.",
    "vs": "`127.0.0.1:8080->80/tcp` is open only for the machine itself.",
    "test": "It works on the machine but not from outside: read the ports in `docker ps`.",
    "see": [
      "security-group",
      "docker-bridge"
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
      "support-interview:published-port"
    ]
  },
  {
    "id": "docker-bridge",
    "term": "Bridge network (Docker)",
    "topic": "netdeep",
    "match": [
      "bridge mode",
      "Docker bridge"
    ],
    "short": "The normal Docker network: each container gets an address that works only inside the machine.",
    "more": "To let users in, publish a port. In a network that you create yourself, containers also find each other by name.",
    "ex": "A web container and a database container in one network of your own: the web app connects to the name `db`.",
    "vs": "With the mode `host`, the container uses the address of the machine. With `awsvpc` in ECS, it has its own address in the VPC.",
    "test": "On a Docker machine, an address such as 172.17.0.2 is most likely a container. If the VPC or the office uses 172.17.0.0/16 too, the two ranges collide.",
    "see": [
      "published-port",
      "awsvpc-mode"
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
      "support-interview:docker-bridge"
    ]
  },
  {
    "id": "soap",
    "term": "SOAP",
    "topic": "netdeep",
    "match": [
      "SOAP API"
    ],
    "short": "An older way to build APIs: every message is XML in a fixed envelope.",
    "more": "A file called WSDL describes what the service can do. Many big companies still run SOAP services.",
    "ex": "A bank offers a payment service with SOAP. Your program sends an XML message and gets an XML message back.",
    "vs": "REST uses normal web addresses and methods, and the data is often JSON.",
    "test": "A customer talks about WSDL or an envelope: it is SOAP.",
    "see": [
      "rest-api"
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
      "support-interview:soap"
    ]
  },
  {
    "id": "k8s-service",
    "term": "Service (Kubernetes)",
    "topic": "netdeep",
    "match": [
      "Kubernetes Service",
      "ClusterIP"
    ],
    "short": "One fixed name and address in front of a group of pods.",
    "more": "It finds its pods by labels. The type `ClusterIP` works only inside the cluster. `LoadBalancer` orders a load balancer from the cloud.",
    "ex": "The app `shop` calls `http://orders`. The Service `orders` sends the call to one of three pods.",
    "vs": "A pod has an address too, but it changes when the pod is replaced.",
    "test": "The pods are ready, but the call to the Service fails: look at the labels and at `targetPort`.",
    "see": [
      "pod",
      "k8s-ingress"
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
      "support-interview:k8s-service"
    ]
  },
  {
    "id": "k8s-ingress",
    "term": "Ingress (Kubernetes)",
    "topic": "netdeep",
    "match": [
      "Ingress controller",
      "Ingress"
    ],
    "short": "Rules that send web traffic from outside to a Service, by host name and path.",
    "more": "It needs a controller, a program that carries out the rules. In EKS, the AWS Load Balancer Controller creates an Application Load Balancer for it.",
    "ex": "`shop.example.com/api` goes to the Service `api`, and all other paths go to the Service `web`.",
    "vs": "A Service of the type `LoadBalancer` works for every kind of TCP traffic. An Ingress is for web traffic.",
    "test": "You create an Ingress and nothing happens: the controller is missing. Kubernetes recommends the newer Gateway API for new setups.",
    "see": [
      "k8s-service",
      "alb"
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
      "support-interview:k8s-ingress"
    ]
  },
  {
    "id": "k8s-network-policy",
    "term": "Network policy (Kubernetes)",
    "topic": "netdeep",
    "match": [
      "NetworkPolicy"
    ],
    "short": "Firewall rules for pods.",
    "more": "Without a policy, every pod may talk to every pod. As soon as a policy for incoming traffic selects a pod, only the allowed callers get in. The network plugin of the cluster must support it, and in EKS you must switch it on first.",
    "ex": "Only the pods of `shop` may reach the database pods on port 5432.",
    "vs": "A security group works on machines and network interfaces in AWS. A network policy works on pods, by labels.",
    "test": "After a new policy, one app gets timeouts and the others work: read the policy.",
    "see": [
      "k8s-service",
      "security-group"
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
      "support-interview:k8s-network-policy"
    ]
  },
  {
    "id": "bastion-host",
    "term": "Bastion host",
    "topic": "netdeep",
    "match": [
      "jump host",
      "jump box"
    ],
    "short": "A machine with a public address that you log in to first, to reach private machines from there.",
    "more": "It is one more machine to protect and to patch. With Session Manager you need no such machine and no open port for incoming traffic. The private machine then needs a way out on port 443.",
    "ex": "You open SSH to the bastion host in the public subnet. From there you open SSH to the server in the private subnet.",
    "vs": "A NAT gateway lets private machines out. A bastion host lets people in.",
    "test": "SSH to the bastion host works, but not from there to the server: check the security group of the server.",
    "see": [
      "security-group",
      "loopback-address"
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
      "support-interview:bastion-host"
    ]
  },
  {
    "id": "subnet-mask",
    "term": "Subnet mask",
    "topic": "netdeep",
    "match": [
      "netmask"
    ],
    "short": "The number after the slash of a range, written as four numbers: /24 is 255.255.255.0.",
    "more": "It tells a machine which addresses are in its own network. All others go to the router.",
    "ex": "/26 is 255.255.255.192. The last number is 256 minus 64, because each /26 has 64 addresses.",
    "vs": "It says the same as the number after the slash in CIDR.",
    "test": "One machine reaches the internet but not some machines nearby: compare its mask with the others.",
    "see": [
      "cidr",
      "default-gateway"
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
      "support-interview:subnet-mask"
    ]
  },
  {
    "id": "round-trip-time",
    "term": "Round trip time",
    "topic": "netdeep",
    "match": [
      "round trip time",
      "round trip",
      "RTT"
    ],
    "short": "The time that a packet needs to reach the other side, plus the time for the answer to come back.",
    "more": "A new HTTPS connection costs round trips before the request can even go out: one for the TCP handshake, and one more for a TLS 1.3 handshake. So a far server is slow to start, even when it answers at once.",
    "ex": "`ping` prints `time=78.2 ms` for each answer: that is the round trip time to this host.",
    "vs": "Bandwidth is how much data a line carries each second. More bandwidth does not make the round trip shorter.",
    "test": "Slow for users far away, fast nearby: compare `time_namelookup` and `time_connect` from `curl -w` in both places. The gap between the two is about one round trip.",
    "see": [
      "handshake",
      "ping",
      "time-to-first-byte"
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
      "support-interview:round-trip-time"
    ]
  },
  {
    "id": "time-to-first-byte",
    "term": "Time to first byte",
    "topic": "netdeep",
    "match": [
      "time to first byte",
      "first byte",
      "TTFB"
    ],
    "short": "The time from the start of a request until the first byte of the answer arrives.",
    "more": "It holds the name lookup, the connection, the TLS handshake, and the time that the server needs to work out the answer. curl calls it `time_starttransfer`.",
    "ex": "`curl -s -o /dev/null -w '%{time_connect} %{time_appconnect} %{time_starttransfer}' https://www.example.com` prints `0.071000 0.140000 0.912000`. TLS was done after 140 ms, and the first byte came about 770 ms later: the server is slow.",
    "vs": "The total time also counts the download of the whole answer. A fast first byte with a slow total means a big answer or a slow line.",
    "test": "The first byte is late, but the connection was quick: look at the app and what it waits for, such as a database, not at the network.",
    "see": [
      "curl",
      "round-trip-time",
      "tls"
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
      "support-interview:time-to-first-byte"
    ]
  },
  {
    "id": "public-ip",
    "term": "Public IP address",
    "topic": "netdeep",
    "match": [
      "public IP address",
      "public IPv4 address",
      "public IP",
      "public address"
    ],
    "short": "An address that can be reached from the internet. On EC2 the public IPv4 address is not on the machine itself: the operating system knows only the private address.",
    "more": "The internet gateway swaps the private address for the public one on the way out, and back on the way in. AWS releases an ordinary public IPv4 address when the instance stops, and gives it a new one when it starts again.",
    "ex": "`ip addr` on the instance shows only `10.0.1.20`. The EC2 console shows the public address `203.0.113.25` for the same instance. Both are right.",
    "vs": "An Elastic IP address is public too, but it stays with your account until you release it, so a stop and start does not change it.",
    "test": "An app can't listen on the public address, because the machine doesn't have it. It listens on `0.0.0.0` or on the private address.",
    "see": [
      "elastic-ip",
      "internet-gateway",
      "private-ip-range",
      "nat"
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
      "support-interview:public-ip"
    ]
  },
  {
    "id": "virtual-private-gateway",
    "term": "Virtual private gateway",
    "topic": "netdeep",
    "match": [
      "virtual private gateway",
      "VGW"
    ],
    "short": "The end of a Site-to-Site VPN on the AWS side, attached to one VPC.",
    "more": "A VPC can have only one attached at a time. Each VPN connection on it has two tunnels to the device in the office. The subnets reach the office through a route to it, written by hand or added by route propagation.",
    "ex": "The route table of the private subnet sends `192.168.0.0/16`, the range of the office, to the virtual private gateway.",
    "vs": "A transit gateway can end the same kind of VPN and share it with many VPCs.",
    "test": "The tunnels are up, but the VPC never answers the office: the subnet's route table has no route to the virtual private gateway, and route propagation is off.",
    "see": [
      "ipsec-vpn",
      "customer-gateway",
      "transit-gateway",
      "route-table"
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
      "support-interview:virtual-private-gateway"
    ]
  },
  {
    "id": "customer-gateway",
    "term": "Customer gateway",
    "topic": "netdeep",
    "match": [
      "customer gateway",
      "customer gateway device"
    ],
    "short": "The entry in AWS that describes the VPN device in the customer's office: the fixed IP address of its outside interface and, for BGP, its AS number (the number that names its network).",
    "more": "It only describes the device and changes nothing on it. The customer sets up the device itself, with the settings that AWS gives for the VPN connection.",
    "ex": "The customer gateway names `198.51.100.7`, the outside address of the office firewall. If the firewall sits behind NAT, it names the address of the NAT device.",
    "vs": "The virtual private gateway or the transit gateway is the AWS end of the tunnels. The customer gateway stands for the office end.",
    "test": "Both tunnels stay down after the setup: by default the device in the office must start them, by sending traffic. Ask for the device type and its VPN log.",
    "see": [
      "ipsec-vpn",
      "virtual-private-gateway",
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
      "support-interview:customer-gateway"
    ]
  },
  {
    "id": "endpoint-private-dns",
    "term": "Private DNS (interface endpoint)",
    "topic": "netdeep",
    "local": true,
    "match": [
      "private DNS",
      "private DNS name"
    ],
    "short": "A setting of an interface endpoint: the normal name of the AWS service then leads to the endpoint's private addresses inside the VPC.",
    "more": "AWS makes a hidden private hosted zone for it, so code that calls the normal name needs no change. It works only when both DNS settings of the VPC are on: DNS support and DNS hostnames.",
    "ex": "With private DNS on, `dig +short sqs.us-east-1.amazonaws.com` inside the VPC prints `10.0.3.45`, the endpoint. Outside the VPC the same name gives a public address.",
    "vs": "A gateway endpoint for S3 or DynamoDB changes routes, not DNS.",
    "test": "Somebody made an endpoint for API Gateway with private DNS on. Now public APIs in API Gateway can't be reached from that VPC at their default `execute-api` names, because those names lead to the endpoint.",
    "see": [
      "vpc-endpoint",
      "privatelink",
      "hosted-zone",
      "vpc-resolver"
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
      "support-interview:endpoint-private-dns"
    ]
  },
  {
    "id": "vpc-resolver",
    "term": "Route 53 VPC Resolver",
    "topic": "netdeep",
    "match": [
      "Route 53 VPC Resolver",
      "Route 53 Resolver",
      "VPC Resolver",
      "Amazon DNS server",
      "AmazonProvidedDNS"
    ],
    "short": "The DNS server that every VPC has, at `169.254.169.253` and at the VPC's base address plus two, such as `10.0.0.2`.",
    "more": "It answers for the VPC's own names, for the private hosted zones linked to the VPC, and for public names. It was called Route 53 Resolver, and the VPC guide also calls it the Amazon DNS server. It answers only while the VPC setting DNS support is on, which is the default.",
    "ex": "`dig @169.254.169.253 db.corp.internal` asks it directly, even if `/etc/resolv.conf` names another server.",
    "vs": "A Resolver endpoint carries DNS queries between the VPC and an office network. The VPC Resolver itself answers only inside the VPC.",
    "test": "Private names fail in a new VPC: DNS hostnames is off by default in a VPC that you create, and private hosted zones need both DNS settings on.",
    "see": [
      "dhcp-option-set",
      "resolver-endpoint",
      "hosted-zone",
      "resolv-conf"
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
      "support-interview:vpc-resolver"
    ]
  },
  {
    "id": "neighbor-discovery",
    "term": "Neighbor Discovery",
    "full": "Neighbor Discovery for IPv6 (NDP)",
    "topic": "netdeep",
    "match": [
      "Neighbor Discovery",
      "Neighbor Solicitation"
    ],
    "short": "The IPv6 way to find the hardware address of a neighbour and the local router. It replaces ARP.",
    "more": "It uses ICMPv6 messages: Neighbor Solicitation and Neighbor Advertisement for addresses, Router Solicitation and Router Advertisement for routers. A solicitation goes to a small multicast group made from the target's address, not to every host.",
    "ex": "A host wants to reach its neighbour 2001:db8::5. It sends a Neighbor Solicitation, and the neighbour answers with a Neighbor Advertisement that carries its MAC address.",
    "vs": "ARP does the same job for IPv4, with a broadcast to everyone on the network.",
    "test": "`ip -6 neigh` shows the neighbours that a Linux host has found. FAILED for the router means that nothing outside the local network will work.",
    "see": [
      "arp"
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
      "question-bank-2026-12-23:neighbor-discovery"
    ]
  },
  {
    "id": "split-tunnel",
    "term": "Split tunnel",
    "topic": "netdeep",
    "match": [
      "split tunnel",
      "split-tunnel"
    ],
    "short": "A VPN setting that sends only the traffic for the company's networks through the tunnel. Everything else uses the user's own internet connection.",
    "more": "On AWS Client VPN, the endpoint then pushes only the routes in its route table to the client. Without split tunnel, all of the client's traffic goes into the tunnel.",
    "ex": "Users reach servers in 10.1.0.0/16 but not in 10.2.0.0/16. The second network is missing from the endpoint's route table, so its traffic never enters the tunnel.",
    "vs": "A full tunnel sends everything through the VPN, web browsing included.",
    "test": "Compare the networks the client sends into the tunnel with the endpoint's route table. A network that is missing there goes out to the internet and gets lost.",
    "see": [
      "client-vpn"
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
      "question-bank-2026-12-23:split-tunnel"
    ]
  }
]);

// Term cards, primary topic Networking. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "dns",
    "term": "DNS",
    "full": "Domain Name System",
    "topic": "networking",
    "match": [
      "DNS",
      "Domain Name System"
    ],
    "short": "The system that turns a name such as www.example.com into the IP address a computer connects to.",
    "more": "Your computer asks a recursive resolver. Without a cached answer, the resolver asks a root server, then a TLD server (.com), then the domain's authoritative name server, and caches the reply.",
    "ex": "`dig app.example.com +short` prints `203.0.113.10`, so DNS works. `curl: (6) Could not resolve host: app.example.com` means DNS failed, so no connection was even tried.",
    "vs": "DNS only finds the address. If the name resolves to the right address but the site fails, the fault is later: TCP, TLS, or HTTP.",
    "test": "DNS uses UDP 53, plus TCP 53 for large answers. Old answers after a change come from resolver caches, which keep a record until its TTL expires.",
    "see": [
      "recursive-resolver",
      "ttl",
      "dig",
      "name-resolution-error"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:dns"
    ]
  },
  {
    "id": "tcp",
    "term": "TCP",
    "full": "Transmission Control Protocol",
    "topic": "networking",
    "match": [
      "TCP"
    ],
    "short": "The transport protocol that carries most traffic between two programs on a network, such as web pages, SSH sessions, and database queries.",
    "more": "It gives the two programs a reliable, ordered stream of bytes: a connection opens with the three-way handshake, the receiver acknowledges what arrives, and the sender resends whatever is lost.",
    "ex": "`curl -v https://app.example.com` prints `Trying 203.0.113.10:443...` while TCP connects. If it hangs there and times out, TCP never connected, so TLS and HTTP never started.",
    "vs": "UDP has no connection and no resending. TLS does not replace TCP: it runs inside a TCP connection and encrypts it.",
    "test": "`Connection timed out`: the SYN got no answer, usually because a filter dropped it (security group, network ACL, firewall) or a route is wrong. `Connection refused`: the host replied with a reset, so it is up, and usually nothing listens there.",
    "see": [
      "handshake",
      "udp",
      "port",
      "tcp-reset"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:tcp"
    ]
  },
  {
    "id": "udp",
    "term": "UDP",
    "full": "User Datagram Protocol",
    "topic": "networking",
    "match": [
      "UDP"
    ],
    "short": "The other main transport protocol beside TCP, used for DNS queries and for live voice and video.",
    "more": "It sends each message, a datagram, on its own: no connection, no handshake, no delivery check, and no resending. If a datagram is lost, the application must ask again, which suits small, quick exchanges such as DNS.",
    "ex": "A DNS lookup is one UDP datagram to port 53 and one reply. If the reply is lost, the client simply asks again after a moment.",
    "vs": "TCP opens a connection and guarantees order and delivery. TCP 53 and UDP 53 are separate ports: allowing one does not allow the other.",
    "test": "Connectionless, no retransmission: UDP. Think UDP for DNS queries, voice, and video; TCP for web, SSH, and databases. A rule for TCP 53 does not allow UDP 53.",
    "see": [
      "tcp",
      "dns",
      "port",
      "handshake"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:udp"
    ]
  },
  {
    "id": "tls",
    "term": "TLS",
    "full": "Transport Layer Security",
    "topic": "networking",
    "match": [
      "TLS",
      "SSL",
      "TLS handshake"
    ],
    "short": "The encryption layer under HTTPS: it encrypts a TCP connection and proves the server's identity with a certificate.",
    "more": "After TCP connects, the TLS handshake runs: client and server agree on a version and cipher suite, the server sends its certificate, the client checks it, and both derive session keys. SSL is the old name; today it is TLS 1.2 or 1.3. Since 2025, new systems such as OpenSSL 3.5 and iOS 26 offer a post-quantum key exchange in TLS 1.3, X25519MLKEM768, meant to resist future quantum computers. A server that doesn't support it simply picks another option, but some old servers fail because they can't read the larger first message.",
    "ex": "`openssl s_client -connect app.example.com:443 -servername app.example.com` ends with `Verify return code: 0 (ok)` when the certificate checks out, or names the problem, such as `10 (certificate has expired)`.",
    "vs": "Not TTL, a cache lifetime. TCP delivers the bytes and TLS protects them, so a TLS problem appears only after TCP connects, as a certificate warning or handshake error.",
    "test": "Certificate warning: expired, not trusted (often a missing intermediate), or the hostname is not in the certificate. Failure only for old clients: no TLS version or cipher in common. Either way TCP worked; the problem is TLS.",
    "see": [
      "certificate",
      "https",
      "cipher-suite",
      "openssl-s-client"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:tls"
    ]
  },
  {
    "id": "https",
    "term": "HTTPS",
    "full": "HTTP over TLS",
    "topic": "networking",
    "match": [
      "HTTPS"
    ],
    "short": "HTTP sent inside a TLS-encrypted connection, normally on TCP port 443.",
    "more": "The client opens TCP to port 443, runs the TLS handshake, then sends normal HTTP through the encrypted channel. A load balancer or CloudFront often ends TLS and forwards the request to the targets.",
    "ex": "An ALB listener on 443 uses an AWS Certificate Manager (ACM) certificate for app.example.com. Browsing to the ALB's own `elb.amazonaws.com` name gives a certificate warning: that name is not in the certificate.",
    "vs": "HTTP on port 80 is plain text. HTTPS adds encryption and server identity; methods, headers, and status codes stay the same.",
    "test": "A certificate warning is a TLS problem, not an HTTP one. CloudFront needs its ACM certificate in us-east-1; a load balancer needs one in its own Region.",
    "see": [
      "tls",
      "certificate",
      "http",
      "alb"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:https"
    ]
  },
  {
    "id": "http",
    "term": "HTTP",
    "full": "Hypertext Transfer Protocol",
    "topic": "networking",
    "match": [
      "HTTP"
    ],
    "short": "The request and response protocol of the web: the client sends a method, path, and headers; the server answers with a status code, headers, and a body.",
    "more": "HTTP runs over TCP on port 80, or inside TLS as HTTPS on 443. HTTP/1.1 and HTTP/2 use TCP; HTTP/3 uses UDP. In 2025, 50% of requests to Cloudflare used HTTP/2, 29% HTTP/1.x and 21% HTTP/3.",
    "ex": "`curl -v http://app.example.com/health` shows the request `GET /health HTTP/1.1` and the reply `HTTP/1.1 200 OK`. Any status line proves that DNS and TCP already worked.",
    "vs": "HTTPS is the same protocol inside TLS. After a connection error (timeout, refused, reset), no HTTP answer came, so there is no status code to read.",
    "test": "HTTP is layer 7. A status code means that the path to the server that answered works: look at the application, load balancer, or permissions. 4xx points at the request, 5xx at the server side.",
    "see": [
      "https",
      "http-status-code",
      "tcp",
      "curl"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:http"
    ]
  },
  {
    "id": "handshake",
    "term": "Three-way handshake",
    "full": "How TCP opens a connection",
    "topic": "networking",
    "match": [
      "three-way handshake",
      "TCP handshake",
      "handshake",
      "SYN-ACK",
      "SYN",
      "ACK"
    ],
    "short": "The opening exchange of messages that sets up a connection before any data flows; TCP has one, and TLS runs its own on top.",
    "more": "TCP's three-way handshake: the client sends SYN, the server answers SYN-ACK, and the client replies ACK; SYN and ACK are flags in the TCP header. If nothing listens on the port, the server answers the SYN with RST (reset); if a filter drops the SYN, the client hears nothing and times out.",
    "ex": "`tcpdump -nn port 443` shows `Flags [S]` from the client, `[S.]` (SYN-ACK) from the server, then `[.]` (ACK). Repeated `[S]` lines with no answer mean the packets are dropped.",
    "vs": "The TLS handshake is a separate exchange that runs after this one to set up encryption. UDP has no handshake.",
    "test": "Order: SYN, SYN-ACK, ACK. SYN with no reply: usually dropped on the way, so the client times out. SYN answered by RST: `Connection refused`, the host is up, and usually nothing listens there.",
    "see": [
      "tcp",
      "tcp-reset",
      "tcpdump",
      "connection-timed-out"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:handshake"
    ]
  },
  {
    "id": "tcp-reset",
    "term": "RST (reset)",
    "full": "TCP reset",
    "topic": "networking",
    "local": true,
    "match": [
      "RST",
      "TCP reset",
      "reset"
    ],
    "short": "A TCP packet with the RST flag set, which ends a connection at once or turns down a new one.",
    "more": "A reset is an answer, so the packet reached a live host or a device in front of it. A new connection gets one when nothing listens on the port; in the middle of a connection, it means that one side ended it at once, or that a device on the way had already forgotten it.",
    "ex": "`curl -v` shows `Connection refused` at once: the server's operating system answered the SYN with RST because the web server is stopped. `tcpdump` shows it as `Flags [R.]`.",
    "vs": "A normal close uses FIN, an orderly goodbye. A timeout is the opposite of a reset: no answer at all.",
    "test": "Fast failure (RST, refused): the host is reachable, so check that the service runs and listens on the right port. Slow failure (timeout): usually a filter or a wrong route. An ALB returns 502 when a target answers with RST.",
    "see": [
      "connection-refused",
      "handshake",
      "tcp",
      "http-502"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:tcp-reset"
    ]
  },
  {
    "id": "ttl",
    "term": "TTL",
    "full": "Time to live",
    "topic": "networking",
    "match": [
      "TTL",
      "time to live"
    ],
    "short": "Time to live: a limit attached to data, counted in seconds for DNS records and in router hops for IP packets.",
    "more": "Every DNS record has a TTL, such as 300 seconds. Until it expires, resolvers answer from their cache, so a change reaches users only as old copies expire.",
    "ex": "`dig app.example.com` prints `app.example.com. 287 IN A 203.0.113.10`: this resolver will serve its cached copy for 287 more seconds. Run it again and the number counts down.",
    "vs": "Not TLS, which is encryption. In an IP packet, TTL is a hop counter: each router lowers it by 1 and drops the packet at 0, which traceroute uses.",
    "test": "Changed a record and some users still get the old address: resolvers cache it until the TTL expires (TTL 3600 means up to an hour). Lower the TTL at least one old TTL before a planned change.",
    "see": [
      "dns",
      "recursive-resolver",
      "traceroute",
      "soa-record"
    ],
    "topics": [
      "networking",
      "design"
    ],
    "roles": [
      "support",
      "devops",
      "solutions"
    ],
    "imp": {
      "solutions": "less"
    },
    "from": [
      "aws-support-prep:ttl"
    ]
  },
  {
    "id": "port",
    "term": "Port",
    "topic": "networking",
    "match": [
      "port",
      "port number"
    ],
    "short": "A number from 0 to 65535 that picks which program on a host gets the traffic: the IP address finds the machine, the port finds the service.",
    "more": "A server listens on a fixed, well-known port. The client connects from a temporary ephemeral port, and replies return to it. TCP and UDP ports are separate.",
    "ex": "A security group allows TCP 22 but not 443. `nc -zv 203.0.113.10 22` succeeds and `nc -zv 203.0.113.10 443` times out: the port is filtered, the host is not down.",
    "test": "Learn ports as checks, not a list: SSH 22 and RDP 3389 for logins, HTTP 80 and HTTPS 443 for web, DNS 53, MySQL 3306, PostgreSQL 5432, SQL Server 1433. A timeout on one port while another works points to a rule for that port.",
    "see": [
      "ephemeral-port",
      "tcp",
      "udp",
      "security-group"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:port"
    ]
  },
  {
    "id": "ephemeral-port",
    "term": "Ephemeral port",
    "topic": "networking",
    "match": [
      "ephemeral port"
    ],
    "short": "The temporary high port a client's operating system picks for its side of a connection; the server's replies go back to it.",
    "more": "The Linux kernel's default is 32768-60999 (AWS's page still gives 32768-61000, the default of older kernels). AWS lists Windows Server 2008 and later at 49152-65535, and Elastic Load Balancing, NAT gateways, and Lambda at 1024-65535.",
    "ex": "A Windows client connects from port 50712 to port 443. The reply returns to 50712, so the server subnet's network ACL must allow outbound 49152-65535 or wider.",
    "vs": "A listening port such as 443 is fixed and known. An ephemeral port changes with every connection, so return rules must allow a range.",
    "test": "Network ACLs are stateless, so return traffic needs a rule for the ephemeral range, usually 1024-65535. Requests arrive but replies never do: check that rule. Security groups are stateful and need none.",
    "see": [
      "network-acl",
      "port",
      "stateful-firewall",
      "security-group"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:ephemeral-port"
    ]
  },
  {
    "id": "packet",
    "term": "Packet",
    "topic": "networking",
    "match": [
      "packet",
      "TCP segment",
      "datagram"
    ],
    "short": "A small unit of data sent across a network: a header with the addresses, then the data.",
    "more": "Each layer has its own name: frame (Ethernet, layer 2), packet (IP, layer 3), segment (TCP) or datagram (UDP) at layer 4. In everyday speech, packet covers them all.",
    "ex": "`tcpdump` prints one line per packet: time, source and destination address and port, TCP flags, and length. The same data sent twice is a retransmission, a sign of loss.",
    "vs": "A packet is one unit on the wire. A TCP connection is the whole conversation, made of many packets.",
    "test": "TCP resends lost segments; UDP does not resend lost datagrams. Frame = layer 2, packet = layer 3, segment or datagram = layer 4.",
    "see": [
      "tcp",
      "udp",
      "osi-model",
      "tcpdump"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:packet"
    ]
  },
  {
    "id": "osi-model",
    "term": "OSI model",
    "full": "Open Systems Interconnection model",
    "topic": "networking",
    "match": [
      "OSI model",
      "OSI",
      "layer 2",
      "layer 3",
      "layer 4",
      "layer 7"
    ],
    "short": "A seven-layer model of networking, from the physical signal (layer 1) to the application (layer 7), used to say where a protocol or problem sits.",
    "more": "1 physical, 2 data link (Ethernet, MAC addresses), 3 network (IP, routing), 4 transport (TCP, UDP, ports), 5 session, 6 presentation, 7 application (HTTP, DNS).",
    "ex": "An Application Load Balancer works at layer 7: it reads HTTP paths and headers. A Network Load Balancer works at layer 4: it forwards TCP and UDP by address and port.",
    "vs": "Real networks follow the simpler four-layer TCP/IP model, but test questions use the OSI numbers.",
    "test": "Know where each sits: 2 = Ethernet and MAC addresses, 3 = IP and routers, 4 = TCP and UDP ports, 7 = HTTP and DNS. A device sees only up to its own layer: only a layer 7 device can route by URL path.",
    "see": [
      "ip-address",
      "tcp",
      "http",
      "mac-address"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:osi-model"
    ]
  },
  {
    "id": "icmp",
    "term": "ICMP",
    "full": "Internet Control Message Protocol",
    "topic": "networking",
    "match": [
      "ICMP"
    ],
    "short": "The network's control and error messages, such as the echo request and reply used by ping, and the reports that a host is unreachable.",
    "more": "ICMP rides directly on IP and has no ports. Routers send time exceeded when a packet's TTL runs out, which traceroute relies on.",
    "ex": "A customer cannot ping an EC2 instance, but SSH works. The security group allows TCP 22 and has no inbound ICMP rule, so ping fails while the instance is fine.",
    "vs": "ICMP is neither TCP nor UDP. Allowing TCP 443 does not allow ping, and blocking ping does not block the web port.",
    "test": "A failed ping does not prove a host is down: ICMP is often blocked. To ping an EC2 instance, its security group needs an inbound ICMP Echo Request rule.",
    "see": [
      "ping",
      "traceroute",
      "security-group",
      "ttl"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:icmp"
    ]
  },
  {
    "id": "recursive-resolver",
    "term": "Recursive resolver",
    "full": "DNS resolver",
    "topic": "networking",
    "match": [
      "recursive resolver",
      "resolver",
      "DNS resolver"
    ],
    "short": "The DNS server your computer asks, which finds the answer by querying other servers and caches it for the record's TTL.",
    "more": "Examples: your provider's resolver, public ones such as 8.8.8.8, and in a VPC the Route 53 VPC Resolver at the VPC base address plus two (10.0.0.2 in 10.0.0.0/16). Linux lists its resolvers in `/etc/resolv.conf`.",
    "ex": "Users on one network see the old address and others the new one: their resolvers cached the record at different times. `dig @8.8.8.8 app.example.com` shows one resolver's current answer.",
    "vs": "An authoritative name server holds the records. A resolver holds none permanently: it looks answers up and caches them.",
    "test": "Without a cache: resolver asks a root server, then a TLD server, then the authoritative name server. Stale answers come from resolver caches.",
    "see": [
      "authoritative-name-server",
      "root-server",
      "ttl",
      "dig"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:recursive-resolver"
    ]
  },
  {
    "id": "root-server",
    "term": "Root server",
    "full": "Root name server",
    "topic": "networking",
    "match": [
      "root server",
      "root name server"
    ],
    "short": "The DNS servers for the root zone, the top of the DNS name tree, run for the whole internet by a small set of operators.",
    "more": "A root server does not know www.example.com, but it knows the servers for every top-level domain, such as .com, and refers the resolver there. There are 13 root server names, each run as many copies worldwide, and resolvers have their addresses built in.",
    "ex": "`dig +trace www.example.com` lists the root servers first, then the .com servers they refer to, then example.com's own name servers with the final answer.",
    "vs": "A TLD server is one level down and knows each domain's name servers. Only the authoritative name server has the final address.",
    "test": "Order: root server, TLD server, authoritative name server. Root and TLD servers answer with referrals (who to ask next), not the final address.",
    "see": [
      "tld",
      "authoritative-name-server",
      "recursive-resolver",
      "dns-delegation"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:root-server"
    ]
  },
  {
    "id": "tld",
    "term": "TLD",
    "full": "Top-level domain",
    "topic": "networking",
    "match": [
      "TLD",
      "TLD server",
      "top-level domain"
    ],
    "short": "Top-level domain: the last part of a domain name, such as .com or .uk, and the DNS servers that run it.",
    "more": "The TLD's servers know which name servers handle each domain under it: when you register a domain, the registrar publishes its name servers (NS records) in the TLD zone. That is how resolvers find your authoritative name servers.",
    "ex": "A customer moved DNS to Route 53, but the site still resolves to the old host: the registrar still lists the old provider's name servers, so the .com servers send resolvers there.",
    "vs": "A registrar is the company you buy the domain from; it passes your name servers to the TLD registry.",
    "test": "After moving a domain to Route 53, the registrar must list the hosted zone's four name servers, or the internet keeps asking the old provider.",
    "see": [
      "root-server",
      "ns-record",
      "dns-delegation",
      "route-53"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:tld"
    ]
  },
  {
    "id": "authoritative-name-server",
    "term": "Authoritative name server",
    "topic": "networking",
    "match": [
      "authoritative name server",
      "authoritative server"
    ],
    "short": "A DNS server that holds the records of a zone, such as example.com, and answers from its own data rather than from a cache.",
    "more": "It gives the final answer at the end of a lookup. Each domain has several, listed in its NS records, and `dig` marks their replies with the `aa` (authoritative answer) flag. Route 53 gives every public hosted zone four.",
    "ex": "To check a change without caches, ask the source: `dig @ns-2048.awsdns-64.com www.example.com`. If it shows the new address but users see the old one, their resolvers are serving a cached copy.",
    "vs": "A recursive resolver looks answers up and caches them, so it can be out of date. The authoritative server's answer is current.",
    "test": "Right at the authoritative server but wrong for users: caching (TTL). Wrong at the authoritative server: the record itself, or the registrar points elsewhere.",
    "see": [
      "recursive-resolver",
      "ns-record",
      "dns-record",
      "route-53"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:authoritative-name-server"
    ]
  },
  {
    "id": "name-server",
    "term": "Name server",
    "full": "DNS server",
    "topic": "networking",
    "match": [
      "name server",
      "nameserver"
    ],
    "short": "Any server that answers DNS queries: either a recursive resolver that looks answers up, or an authoritative name server that holds the records.",
    "more": "Context tells you which. A `nameserver 10.0.0.2` line in `/etc/resolv.conf` names a resolver; the name servers in a domain's NS record are authoritative.",
    "ex": "`dig @8.8.8.8 example.com MX` sends the query to one chosen name server, here Google's public resolver, instead of the default in `/etc/resolv.conf`.",
    "test": "Two kinds: a resolver looks answers up for clients and caches them; an authoritative name server holds a zone's records. The name servers the registrar lists decide which authoritative servers the world asks.",
    "see": [
      "recursive-resolver",
      "authoritative-name-server",
      "dig",
      "ns-record"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:name-server"
    ]
  },
  {
    "id": "dns-record",
    "term": "DNS record",
    "full": "Resource record",
    "topic": "networking",
    "match": [
      "DNS record",
      "record type",
      "resource record"
    ],
    "short": "One entry in a domain's DNS zone: a name, a TTL, a type, and a value, such as `www.example.com 300 IN A 203.0.113.10`.",
    "more": "The type says what the value is: A (IPv4 address), AAAA (IPv6), CNAME (another name), MX (mail servers), TXT (text), NS (name servers), SOA (zone settings), PTR (name for an address).",
    "ex": "`dig example.com MX` asks for one record type. The answer `example.com. 300 IN MX 10 mail.example.com.` reads: name, TTL, class, type, value.",
    "vs": "A zone is the whole set of records that one set of authoritative name servers answers for. A record is one line in it.",
    "test": "IPv4 = A, IPv6 = AAAA, alias to another name = CNAME (never at the zone apex), mail = MX, text and verification = TXT, reverse lookup = PTR.",
    "see": [
      "a-record",
      "cname",
      "mx-record",
      "ttl"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:dns-record"
    ]
  },
  {
    "id": "a-record",
    "term": "A and AAAA records",
    "topic": "networking",
    "local": true,
    "cased": true,
    "match": [
      "A record",
      "AAAA",
      "AAAA record"
    ],
    "short": "The DNS records that map a name to an address: an A record holds an IPv4 address, an AAAA record an IPv6 address.",
    "more": "A name can have several A records, and clients pick among them. AAAA has four letters because an IPv6 address is four times as long.",
    "ex": "`dig app.example.com A +short` prints `203.0.113.10`; `dig app.example.com AAAA +short` prints `2001:db8::10`. An empty AAAA answer just means no IPv6 address.",
    "vs": "A CNAME points a name to another name, not to an address. A PTR record goes the other way, from address to name.",
    "test": "IPv4 = A, IPv6 = AAAA. To point a name at an Application Load Balancer or CloudFront, use a Route 53 alias record, never a fixed IP address: those addresses change.",
    "see": [
      "dns-record",
      "ipv6",
      "alias-record",
      "cname"
    ],
    "topics": [
      "networking",
      "netdeep",
      "webbase",
      "web",
      "linuxnet",
      "aws-core",
      "osbasics",
      "itsupport"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:a-record"
    ]
  },
  {
    "id": "cname",
    "term": "CNAME",
    "full": "Canonical name record",
    "topic": "networking",
    "match": [
      "CNAME",
      "CNAME record"
    ],
    "short": "A DNS record that makes one name an alias of another name; the resolver then looks up the target name to get the address.",
    "more": "A CNAME must be the only record at its name. The zone apex always holds NS and SOA records, so it can never be a CNAME.",
    "ex": "`www.example.com CNAME my-alb-1234567890.us-east-1.elb.amazonaws.com` works. The same CNAME for `example.com` is rejected, so in Route 53 the customer uses an alias record.",
    "vs": "A Route 53 alias record also points at another name, but works at the apex and is free for AWS targets; Route 53 charges for CNAME queries.",
    "test": "CNAME at the zone apex: not allowed, use an alias record. AWS Certificate Manager (ACM) proves domain ownership with a CNAME record; deleting it can make automatic renewal fail.",
    "see": [
      "alias-record",
      "zone-apex",
      "dns-record",
      "certificate"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:cname"
    ]
  },
  {
    "id": "zone-apex",
    "term": "Zone apex",
    "full": "The bare domain, such as example.com",
    "topic": "networking",
    "local": true,
    "match": [
      "zone apex",
      "apex"
    ],
    "short": "The domain name itself without a prefix, such as example.com rather than www.example.com; also called the root or naked domain.",
    "more": "The apex always holds the zone's NS and SOA records. A CNAME may not share its name with other records, so the apex can never be a CNAME.",
    "ex": "A customer wants example.com, not only www, to reach a load balancer. A CNAME is not allowed there, so they create a Route 53 alias A record for example.com.",
    "test": "Apex pointing to an AWS resource (load balancer, CloudFront, S3 website): Route 53 alias record. Apex plus CNAME: not allowed.",
    "see": [
      "cname",
      "alias-record",
      "ns-record",
      "soa-record"
    ],
    "topics": [
      "networking",
      "netdeep"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:zone-apex"
    ]
  },
  {
    "id": "alias-record",
    "term": "Alias record",
    "full": "Route 53",
    "topic": "networking",
    "match": [
      "alias record"
    ],
    "short": "A Route 53 record that points a name at an AWS resource, such as a load balancer, or at another record in the same zone.",
    "more": "Route 53 resolves the alias itself and answers with the target's current addresses as a plain A or AAAA record, so it keeps up when a load balancer's addresses change. Unlike a CNAME, it can sit at the zone apex.",
    "ex": "`dig example.com` on an alias to CloudFront shows ordinary A records with CloudFront addresses; nothing in DNS reveals the alias.",
    "vs": "A CNAME returns another name for the resolver to look up again. It is not allowed at the apex, and Route 53 charges for its queries.",
    "test": "Apex to an AWS resource: alias, not CNAME. An alias answers only queries of its own type, so a dualstack load balancer needs an alias A record and an alias AAAA record.",
    "see": [
      "cname",
      "zone-apex",
      "route-53",
      "a-record"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:alias-record"
    ]
  },
  {
    "id": "route-53",
    "term": "Route 53",
    "full": "Amazon Route 53, the AWS DNS service",
    "topic": "networking",
    "match": [
      "Route 53"
    ],
    "short": "The AWS DNS service: it registers domains, serves as the authoritative name servers for them, and can route traffic using health checks.",
    "more": "Records live in a hosted zone; each public hosted zone gets four name servers, which the domain's registrar must list. The separate Route 53 VPC Resolver answers DNS queries inside VPCs.",
    "ex": "Instances cannot resolve a name in a Route 53 private hosted zone. The VPC has `enableDnsHostnames` off: private zones need it and `enableDnsSupport` both turned on.",
    "vs": "Public hosted zones are authoritative DNS for the internet. Route 53 VPC Resolver is the recursive resolver inside each VPC.",
    "test": "Domain moved to Route 53 but not resolving: compare the registrar's name servers with the hosted zone's NS record. Private hosted zone not resolving: check the VPC's two DNS settings.",
    "see": [
      "hosted-zone",
      "alias-record",
      "ns-record",
      "domain-registrar"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:route-53"
    ]
  },
  {
    "id": "hosted-zone",
    "term": "Hosted zone",
    "full": "Route 53",
    "topic": "networking",
    "match": [
      "hosted zone",
      "public hosted zone",
      "private hosted zone"
    ],
    "short": "The container in Route 53 that holds the DNS records for one domain, such as example.com, and answers queries for them.",
    "more": "A public hosted zone answers for the internet; Route 53 gives it four name servers, listed in its NS record. A private hosted zone answers only inside the VPCs you associate with it.",
    "ex": "A customer creates a hosted zone for example.com with an A record for www. Until the domain's registrar lists the zone's four name servers, no resolver on the internet asks this zone.",
    "vs": "The registrar holds the domain registration and the list of name servers; the hosted zone holds the records. They can be at different companies.",
    "test": "Records in a public hosted zone take effect only once the registrar lists that zone's name servers. Compare the hosted zone's NS record with the name servers the registrar shows.",
    "see": [
      "route-53",
      "ns-record",
      "domain-registrar",
      "dns-record"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:hosted-zone"
    ]
  },
  {
    "id": "domain-registrar",
    "term": "Domain registrar",
    "topic": "networking",
    "match": [
      "domain registrar",
      "registrar"
    ],
    "short": "The company through which a domain name such as example.com is registered and renewed.",
    "more": "It also publishes which name servers answer for the domain, by placing NS records in the top-level domain's zone, such as .com. Route 53 can be the registrar, the DNS host, or both.",
    "ex": "A domain is registered at one company while its records live in a Route 53 hosted zone. At that company, the domain's name server list must show the four `awsdns` name servers of the hosted zone.",
    "vs": "The registrar records who owns the domain and where its DNS is hosted. The DNS host, such as a Route 53 hosted zone, holds the records themselves.",
    "test": "After moving DNS, change the name servers at the registrar, or nothing changes. The name server records it publishes typically have a TTL of 24 to 48 hours, so allow up to two days.",
    "see": [
      "hosted-zone",
      "ns-record",
      "tld",
      "dns-delegation"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:domain-registrar"
    ]
  },
  {
    "id": "mx-record",
    "term": "MX record",
    "full": "Mail exchanger record",
    "topic": "networking",
    "match": [
      "MX",
      "MX record"
    ],
    "short": "The DNS record that names a domain's mail servers, each with a preference number; senders try the lowest number first.",
    "more": "An MX value is a host name, never an IP address, and that name needs its own A or AAAA record. Several MX records give backup servers.",
    "ex": "`dig example.com MX +short` prints `10 mail1.example.com.` and `20 mail2.example.com.`. Senders deliver to mail1 and fall back to mail2 if it does not answer.",
    "vs": "MX says where mail for the domain is delivered. SPF, in a TXT record, says which servers may send mail as the domain.",
    "test": "MX = where to deliver email for the domain, lowest preference number first. Its value is a host name with its own A record, never an IP address.",
    "see": [
      "dns-record",
      "txt-record",
      "a-record",
      "dig"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:mx-record"
    ]
  },
  {
    "id": "txt-record",
    "term": "TXT record",
    "full": "Text record",
    "topic": "networking",
    "match": [
      "TXT",
      "TXT record",
      "SPF",
      "domain verification"
    ],
    "short": "A DNS record that holds free text, used to prove you own a domain and to publish email policies such as SPF.",
    "more": "SPF (Sender Policy Framework) is a TXT value starting `v=spf1` that lists the servers allowed to send mail for the domain. Many services also verify ownership with a TXT value they give you.",
    "ex": "`dig example.com TXT +short` shows `v=spf1 include:_spf.example.net ~all`. Receiving servers treat mail from servers outside that list as suspicious.",
    "test": "Free text, SPF, or a domain-ownership check: TXT. Exception worth knowing: AWS Certificate Manager validates domains with CNAME records, not TXT.",
    "see": [
      "dns-record",
      "mx-record",
      "cname",
      "dig"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:txt-record"
    ]
  },
  {
    "id": "ns-record",
    "term": "NS record",
    "full": "Name server record",
    "topic": "networking",
    "match": [
      "NS",
      "NS record"
    ],
    "short": "The DNS record that lists the name servers that answer for a zone.",
    "more": "The .com servers hold NS records for example.com that point to its name servers; that hand-off is delegation. A Route 53 hosted zone's NS record lists four name servers.",
    "ex": "`dig NS example.com +short` prints the four `awsdns` name servers of the hosted zone. If the registrar lists different ones, the internet never sees the new records.",
    "vs": "The SOA record holds the zone's settings; NS lists who answers for the zone. Both always sit at the zone apex.",
    "test": "A mismatch between the registrar's name servers and the hosted zone's NS record is a classic cause of a domain that stops resolving after a migration.",
    "see": [
      "authoritative-name-server",
      "dns-delegation",
      "domain-registrar",
      "soa-record"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:ns-record"
    ]
  },
  {
    "id": "soa-record",
    "term": "SOA record",
    "full": "Start of authority",
    "topic": "networking",
    "match": [
      "SOA",
      "SOA record",
      "start of authority"
    ],
    "short": "The record at the top of every zone holding its settings: primary name server, admin email, serial number, timers, and negative-caching time.",
    "more": "The last field sets how long resolvers may cache `NXDOMAIN` (the name does not exist). In Route 53, that is the lesser of this value and the SOA's own TTL, 900 seconds by default.",
    "ex": "A customer looked up app.example.com before creating it. For up to 15 minutes afterward, some users still get `NXDOMAIN`, because their resolvers cached the negative answer.",
    "vs": "NS lists the zone's name servers; SOA describes the zone itself. Both sit at the apex, which is why a CNAME cannot.",
    "test": "A record created after a failed lookup can stay invisible until the cached negative answer expires. Every zone has exactly one SOA, at its apex.",
    "see": [
      "ns-record",
      "name-resolution-error",
      "zone-apex",
      "ttl"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:soa-record"
    ]
  },
  {
    "id": "ptr-record",
    "term": "PTR record",
    "full": "Pointer record, for reverse DNS",
    "topic": "networking",
    "match": [
      "PTR",
      "PTR record",
      "reverse lookup",
      "reverse DNS"
    ],
    "short": "The DNS record for reverse lookup: it maps an IP address back to a name, the opposite of an A record.",
    "more": "Reverse records live in a special zone: 203.0.113.10 becomes `10.113.0.203.in-addr.arpa`. The owner of the address block controls them, and mail servers often check them.",
    "ex": "`dig -x 203.0.113.10 +short` prints `mail.example.com.`. On EC2 you set this for an Elastic IP address with Update reverse DNS, after creating an A record that points to it.",
    "test": "Reverse lookup = PTR. On EC2, reverse DNS for an Elastic IP address needs a forward A record that resolves to that address first; it helps outgoing mail avoid spam filters.",
    "see": [
      "a-record",
      "elastic-ip",
      "dns-record",
      "dig"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:ptr-record"
    ]
  },
  {
    "id": "dns-delegation",
    "term": "Delegation",
    "full": "DNS",
    "topic": "networking",
    "local": true,
    "match": [
      "delegation"
    ],
    "short": "How DNS hands part of the namespace to other servers: a parent zone publishes NS records that point to the child zone's name servers.",
    "more": "The root delegates .com to the .com servers, and .com delegates example.com to its own name servers. Resolvers follow these referrals until a server holds the answer.",
    "ex": "`dig +trace www.example.com` prints each step: root servers, .com servers, example.com's name servers, and the final A record. The step that fails shows where resolution breaks.",
    "test": "A registrar that lists the wrong name servers sends every resolver to the wrong zone, so changes in the new zone have no effect. `dig NS` on the domain shows which name servers the world is using.",
    "see": [
      "ns-record",
      "root-server",
      "tld",
      "dig"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:dns-delegation"
    ]
  },
  {
    "id": "name-resolution-error",
    "term": "Name resolution error",
    "full": "DNS failure",
    "topic": "networking",
    "match": [
      "name resolution error",
      "NXDOMAIN",
      "SERVFAIL",
      "could not resolve host"
    ],
    "short": "A failure to turn a name into an IP address, so no connection to the site is even attempted.",
    "more": "`NXDOMAIN` means the name does not exist. `SERVFAIL` means the resolver could not get a usable answer. No reply at all means the client cannot reach its resolver.",
    "ex": "`curl: (6) Could not resolve host: app.example.com`, or `ping: app.example.com: Name or service not known`. `dig app.example.com` then shows `status: NXDOMAIN`: a missing record or a typo.",
    "vs": "A timeout or refusal happens after DNS worked, when the client connects. A certificate warning comes later still, during TLS.",
    "test": "Check the record with `dig`, then the resolver settings (`/etc/resolv.conf`; in a VPC, DNS resolution turned on), then the registrar's name servers.",
    "see": [
      "dns",
      "dig",
      "soa-record",
      "recursive-resolver"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:name-resolution-error"
    ]
  },
  {
    "id": "connection-timed-out",
    "term": "Connection timed out",
    "topic": "networking",
    "match": [
      "connection timed out"
    ],
    "short": "The error a client such as curl or ssh prints when it gives up waiting for a connection to a host and port to open.",
    "more": "The client resends its SYN a few times, then gives up. Silence means a filter dropped the packets, a route is missing, or the host is off or has no reachable address.",
    "ex": "`ssh: connect to host 203.0.113.10 port 22: Connection timed out`. The security group allows SSH only from the office network, and the engineer is working from home.",
    "vs": "`Connection refused` comes back fast: the host is reachable but nothing listens. A timeout is silence.",
    "test": "Check in order: security group, network ACL (including ephemeral ports for the reply), route table (internet or NAT gateway), public IP address, host firewall. The application never saw the request.",
    "see": [
      "connection-refused",
      "security-group",
      "network-acl",
      "route-table"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:connection-timed-out"
    ]
  },
  {
    "id": "connection-refused",
    "term": "Connection refused",
    "topic": "networking",
    "local": true,
    "match": [
      "connection refused",
      "refusal"
    ],
    "short": "The error a client such as ssh or nc prints when its attempt to open a connection to a host and port is rejected.",
    "more": "The host answered the connection request with a reset (RST), so it is reachable, but usually nothing accepts connections on that port. It comes back almost at once. Usual causes: the service is stopped or crashed, listens on another port, or listens only on 127.0.0.1 (localhost).",
    "ex": "`ssh: connect to host 203.0.113.10 port 22: Connection refused` right after a reboot: `sshd` has not started yet. On the instance, `ss -tlnp` lists the ports with a listening process.",
    "vs": "A timeout is silence: packets dropped on the path. Security groups never send refusals; they only drop.",
    "test": "Refused means the network path works, so stop checking security groups and network ACLs. Check that the process runs and listens on the right port and address.",
    "see": [
      "tcp-reset",
      "connection-timed-out",
      "port",
      "process"
    ],
    "topics": [
      "networking",
      "netdeep",
      "linux",
      "k8s",
      "databases",
      "customers",
      "webbase",
      "web"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:connection-refused"
    ]
  },
  {
    "id": "certificate",
    "term": "Certificate",
    "full": "TLS certificate (X.509)",
    "topic": "networking",
    "match": [
      "certificate",
      "TLS certificate",
      "SSL certificate",
      "certificate warning",
      "certificates",
      "CA certificate"
    ],
    "short": "A file signed by a trusted issuer that proves a server's identity, so a client can check it is talking to the real server.",
    "more": "It lists the names it covers, its validity dates, and the issuer's signature. Clients trust it only if it is in date, covers the name, and chains to a trusted certificate authority.",
    "ex": "A browser warns on app.example.com, and `openssl s_client` reports `Verify return code: 10 (certificate has expired)`. The certificate was imported into AWS Certificate Manager (ACM), which renews only certificates it issued.",
    "vs": "The certificate is public and goes to every client. The private key stays on the server and proves ownership.",
    "test": "Three causes of a certificate warning: expired, not trusted (unknown issuer or missing intermediate), or name mismatch. CloudFront needs its ACM certificate in us-east-1.",
    "see": [
      "tls",
      "certificate-authority",
      "certificate-chain",
      "subject-alternative-name",
      "curl-verbose",
      "bearer-token",
      "ip-allowlist"
    ],
    "topics": [
      "networking",
      "api"
    ],
    "roles": [
      "support",
      "solutions",
      "devops"
    ],
    "from": [
      "aws-support-prep:certificate",
      "solutions-prep:tls-certificate"
    ],
    "also": [
      {
        "from": "solutions-prep:tls-certificate",
        "term": "TLS certificate",
        "short": "The file a server presents to prove its identity during an HTTPS connection, signed by a certificate authority (CA) the client trusts.",
        "more": "curl checks that a trusted CA signed it and that it was issued for the host name in the URL. Failures come from a self-signed certificate, a CA missing from the client's store, a host name mismatch, or an impostor. `-k` skips the check and should never be used in production.",
        "ex": "`curl --cacert ./staging-ca.pem https://api.staging.example.com/health`",
        "vs": "Encryption alone does not prove who is on the other end. Verification is what tells the real server from an impostor.",
        "test": "For a self-signed or private CA, give curl that CA file with `--cacert`. Never accept `-k` as the fix in production."
      }
    ]
  },
  {
    "id": "certificate-authority",
    "term": "Certificate authority",
    "full": "CA",
    "topic": "networking",
    "match": [
      "certificate authority",
      "trusted authority"
    ],
    "short": "An organization that issues certificates after checking that the requester controls the domain, and signs them so clients can verify them.",
    "more": "Browsers and operating systems ship a trust store, a list of root authorities they trust. Amazon Trust Services, which issues ACM certificates, Let's Encrypt, and DigiCert are public examples.",
    "ex": "An internal site uses a certificate from the company's private CA. Clients without that root fail, and `openssl s_client` shows `Verify return code: 20 (unable to get local issuer certificate)`, 19 if the server sends that root too, or 21 if it sends only its own certificate.",
    "vs": "AWS Private Certificate Authority issues certificates that only clients you configure trust. Public ACM certificates are trusted by browsers by default.",
    "test": "Not trusted means the chain does not lead to a root in the client's trust store: a private CA, a self-signed certificate, or a missing intermediate.",
    "see": [
      "certificate",
      "certificate-chain",
      "tls",
      "openssl-s-client"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:certificate-authority"
    ]
  },
  {
    "id": "certificate-chain",
    "term": "Certificate chain",
    "full": "Chain of trust",
    "topic": "networking",
    "match": [
      "certificate chain",
      "trust chain",
      "chain of trust",
      "intermediate certificate"
    ],
    "short": "The line of signatures from a server's certificate up to a trusted root: server certificate, one or more intermediates, then the root.",
    "more": "The server must send its certificate plus the intermediates; the client already has the root. With an intermediate missing, some clients fill the gap and others fail.",
    "ex": "`openssl s_client` ends with `Verify return code: 21 (unable to verify the first certificate)`: the server did not send its intermediate certificate. The fix is to install the full chain.",
    "test": "Works in one browser but fails in `curl` or another client: suspect a missing intermediate certificate. The fix is on the server.",
    "see": [
      "certificate-authority",
      "certificate",
      "openssl-s-client",
      "tls"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:certificate-chain"
    ]
  },
  {
    "id": "subject-alternative-name",
    "term": "Subject alternative name",
    "full": "SAN",
    "topic": "networking",
    "match": [
      "subject alternative name"
    ],
    "short": "The list of hostnames a certificate is valid for, which the client checks against the name it requested.",
    "more": "A wildcard such as `*.example.com` covers one level only: www.example.com and api.example.com, but not example.com or a.b.example.com. Browsers check this list, not the old Common Name field.",
    "ex": "An ALB certificate covers www.example.com only. Visitors who type example.com get `NET::ERR_CERT_COMMON_NAME_INVALID` in Chrome. The fix: a certificate that lists both names.",
    "vs": "Expired fails on dates and untrusted on the issuer. A name mismatch fails even with a valid, unexpired certificate from a trusted authority.",
    "test": "Valid certificate but still a warning: the hostname is not in the SAN list. The load balancer's own `elb.amazonaws.com` name always warns, because no public certificate can cover it.",
    "see": [
      "certificate",
      "tls",
      "certificate-authority",
      "alternate-domain-name"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:subject-alternative-name"
    ]
  },
  {
    "id": "cipher-suite",
    "term": "Cipher suite",
    "topic": "networking",
    "match": [
      "cipher suite",
      "cipher"
    ],
    "short": "A named set of algorithms that a TLS connection uses to agree on keys, encrypt data, and detect tampering.",
    "more": "The client offers the suites it supports and the server picks one. With none in common, the handshake fails before any HTTP. On an AWS load balancer, the listener's security policy sets the allowed versions and ciphers.",
    "ex": "A client that supports only TLS 1.0 cannot connect to a listener whose security policy requires TLS 1.2 or later: the handshake fails.",
    "vs": "The certificate proves identity; the cipher suite decides how data is encrypted. A certificate problem gives a warning; a cipher mismatch gives a handshake failure.",
    "test": "Old clients fail after a security policy change: a version or cipher mismatch, not a network problem. TCP connected; TLS could not agree.",
    "see": [
      "tls",
      "session-key",
      "certificate",
      "load-balancer"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:cipher-suite"
    ]
  },
  {
    "id": "session-key",
    "term": "Session key",
    "full": "TLS",
    "topic": "networking",
    "match": [
      "session key"
    ],
    "short": "The shared secret that both sides of a TLS connection derive during the handshake and use to encrypt everything after it.",
    "more": "Public-key cryptography is slow, so TLS uses it only to prove identity and agree on keys. The data uses fast symmetric encryption, one shared key per connection, never sent across the network.",
    "ex": "Two users load the same page at once. Each connection derives its own session keys, so capturing one connection reveals nothing about the other.",
    "vs": "The certificate's private key stays on the server and proves identity. Session keys are temporary, one set per connection.",
    "test": "TLS in order: agree on version and cipher, server sends its certificate, client verifies it, both derive session keys, then encrypted HTTP flows.",
    "see": [
      "tls",
      "cipher-suite",
      "certificate",
      "handshake"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:session-key"
    ]
  },
  {
    "id": "http-status-code",
    "term": "HTTP status code",
    "topic": "networking",
    "match": [
      "status code",
      "HTTP status code",
      "4xx",
      "5xx",
      "2xx",
      "3xx",
      "status codes",
      "HTTP status"
    ],
    "short": "The three-digit number at the start of every HTTP response; the first digit gives the class of result.",
    "more": "2xx success, 3xx redirect or use the cached copy, 4xx a problem with the request (input, credentials, permission, rate), 5xx a problem on the server side or behind a proxy.",
    "ex": "`curl -sI https://app.example.com` prints `HTTP/2 403`. The site is reachable, so the next step is permissions: an AWS WAF (web application firewall) rule, a bucket policy, or the application.",
    "vs": "A connection error (timeout, refused, name not resolved) means there is no status code at all.",
    "test": "4xx: fix the request or permissions; retrying unchanged rarely helps, except after a 429, or after a 400 with which DynamoDB reports throttling. 5xx: the server side, often worth a retry. ALB metrics split them: `HTTPCode_ELB_5XX_Count` (load balancer) and `HTTPCode_Target_5XX_Count` (targets).",
    "see": [
      "http",
      "http-403",
      "http-502",
      "http-429",
      "rest-api",
      "retry-after",
      "bearer-token"
    ],
    "topics": [
      "networking",
      "web",
      "netdeep",
      "webbase",
      "obs",
      "api",
      "scripts",
      "livecoding",
      "aws-core",
      "deployops",
      "deploy",
      "customers",
      "aiml",
      "products",
      "cicd",
      "linux",
      "k8s",
      "deploytrouble",
      "serverless",
      "health",
      "ipaas",
      "llm",
      "sql",
      "sre",
      "websec",
      "support",
      "seloop",
      "design",
      "itsupport"
    ],
    "roles": [
      "support",
      "solutions",
      "devops"
    ],
    "from": [
      "aws-support-prep:http-status-code",
      "solutions-prep:http-status-code"
    ],
    "also": [
      {
        "from": "solutions-prep:http-status-code",
        "term": "HTTP status code",
        "short": "The three digit number at the start of every HTTP response that says whether the request worked and, if not, roughly whose problem it is.",
        "more": "2xx means success, 3xx a redirect, 4xx a problem with the request, and 5xx a problem on the server or a gateway. 401 means the client must authenticate; 403 means the server knows who you are and still refuses. 502 and 504 come from a gateway or proxy that got a bad answer or no answer in time from the server behind it.",
        "ex": "`HTTP/1.1 409 Conflict` when creating a user whose `userName` already exists.",
        "vs": "The status line tells the class of problem; the response body usually tells the exact cause. Read both.",
        "test": "Map the code to the owner of the fix: 4xx usually means the caller changes the request, 5xx means the provider or the network path needs a look."
      }
    ],
    "local": true
  },
  {
    "id": "http-400",
    "term": "HTTP 400",
    "full": "Bad Request",
    "topic": "networking",
    "match": [
      "Bad request",
      "HTTP 400"
    ],
    "short": "The HTTP status code named Bad Request: the server will not process the request as it was sent.",
    "more": "Usual causes: malformed syntax, missing or invalid parameters, or a body it cannot parse. Resending the same request gives the same result. AWS APIs return 400 with a specific error code; most mean fix the request, but `ThrottlingException` also uses 400 and means slow down.",
    "ex": "`aws dynamodb put-item` fails with `ValidationException`, HTTP 400: the item lacks the table's partition key. Adding the key attribute fixes it; retrying unchanged never will.",
    "vs": "401 and 403 are about identity and permission. 404 means the request was fine but the resource does not exist.",
    "test": "400 = fix the request. In AWS, read the error code with it: `ThrottlingException` is the exception, retried with exponential backoff.",
    "see": [
      "http-status-code",
      "http-429",
      "exponential-backoff",
      "partition-key"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:http-400"
    ]
  },
  {
    "id": "http-401",
    "term": "HTTP 401",
    "full": "Unauthorized",
    "topic": "networking",
    "local": true,
    "match": [
      "401"
    ],
    "short": "The HTTP status code named Unauthorized, returned when a request lacks valid credentials, such as a missing or expired token.",
    "more": "Despite the name, it means the server does not know who you are. The response includes a `WWW-Authenticate` header saying how to authenticate; sending valid credentials and retrying can succeed.",
    "ex": "An API Gateway method uses an Amazon Cognito authorizer. A client sends an expired login token and gets 401; after it signs in again, the same call works.",
    "vs": "403 Forbidden: the server knows who you are and still refuses. 401: log in again. 403: get permission.",
    "test": "401 = missing or invalid authentication; 403 = authenticated but not allowed. Many AWS APIs answer bad credentials or signatures with 403 instead, so read the error code too.",
    "see": [
      "http-403",
      "http-status-code",
      "api-gateway",
      "iam"
    ],
    "topics": [
      "networking",
      "netdeep",
      "webbase",
      "web",
      "serverless",
      "scripts",
      "websec",
      "deploy",
      "deploytrouble",
      "customers",
      "livecoding",
      "api",
      "aws-core",
      "llm",
      "containers",
      "health",
      "python"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:http-401"
    ]
  },
  {
    "id": "http-403",
    "term": "HTTP 403",
    "full": "Forbidden",
    "topic": "networking",
    "local": true,
    "match": [
      "403",
      "HTTP 403"
    ],
    "short": "The HTTP status code named Forbidden: the server understood the request but refuses to carry it out.",
    "more": "Usually the caller is known but lacks permission. In AWS, 403 is common: S3 `AccessDenied`, an explicit deny in a policy, a missing KMS key permission, an AWS WAF block, or API Gateway's `Missing Authentication Token`.",
    "ex": "`aws s3 cp s3://my-bucket/report.csv .` fails with `An error occurred (403) when calling the HeadObject operation: Forbidden`: the role lacks `s3:GetObject`, or a bucket policy denies it.",
    "vs": "401 means not authenticated; 403 means authenticated but not allowed. S3 also returns 403 instead of 404 for a missing object when you lack `s3:ListBucket`.",
    "test": "403 = permissions: IAM policy, bucket or other resource policy, explicit deny, KMS key policy, or a WAF rule. Some AWS services also use 403 for bad credentials.",
    "see": [
      "http-401",
      "explicit-deny",
      "bucket-policy",
      "api-gateway"
    ],
    "topics": [
      "networking",
      "netdeep",
      "webbase",
      "web",
      "serverless",
      "scripts",
      "websec",
      "deploy",
      "deploytrouble",
      "customers",
      "livecoding",
      "api",
      "aws-core",
      "aiml",
      "ops",
      "design",
      "containers",
      "python"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:http-403"
    ]
  },
  {
    "id": "http-404",
    "term": "HTTP 404",
    "full": "Not Found",
    "topic": "networking",
    "local": true,
    "match": [
      "404"
    ],
    "short": "The status code for a path where the server that answered has nothing, or does not want to say that it has.",
    "more": "Usual causes: a typo in the path, a wrong API stage or route, a deleted object, or a listener rule that sends the path to the wrong target group.",
    "ex": "`aws s3api head-object` on a missing key returns 404 only if the caller has `s3:ListBucket` on the bucket. Without it, S3 returns 403 for the same key.",
    "test": "404 = wrong path or missing resource, not a network problem. In S3, a missing object gives 404 with list permission and 403 without it.",
    "see": [
      "http-403",
      "http-status-code",
      "s3",
      "target-group"
    ],
    "topics": [
      "networking",
      "netdeep",
      "webbase",
      "web",
      "serverless",
      "scripts",
      "websec",
      "deploy",
      "deploytrouble",
      "customers",
      "livecoding",
      "api",
      "aws-core",
      "design",
      "k8s",
      "python",
      "looker"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:http-404"
    ]
  },
  {
    "id": "http-429",
    "term": "HTTP 429",
    "full": "Too Many Requests",
    "topic": "networking",
    "local": true,
    "match": [
      "429",
      "HTTP 429",
      "rate limiting"
    ],
    "short": "The HTTP status code named Too Many Requests: the client sent more requests in a period than the server accepts.",
    "more": "The client is rate limited and should slow down. The response may include `Retry-After`. Retry with exponential backoff and jitter (a random spread), not in a tight loop. API Gateway returns 429 when a throttle limit or quota is exceeded.",
    "ex": "A batch job calls an API faster than its throttle limit and gets 429 Too Many Requests. Backoff spreads the retries; for steady higher load, request a higher limit.",
    "vs": "503 means the server cannot serve anyone right now; 429 is about this client's rate. Both deserve backoff.",
    "test": "429 = rate limiting or throttling: back off with jitter, then request a quota increase if the load is real. Retrying at once makes it worse.",
    "see": [
      "throttling",
      "exponential-backoff",
      "service-quota",
      "http-503"
    ],
    "topics": [
      "networking",
      "netdeep",
      "webbase",
      "web",
      "serverless",
      "scripts",
      "websec",
      "deploy",
      "deploytrouble",
      "customers",
      "livecoding",
      "api",
      "aws-core",
      "aiml",
      "llm",
      "design",
      "crmadmin",
      "seloop",
      "ipaas"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:http-429"
    ]
  },
  {
    "id": "http-500",
    "term": "HTTP 500",
    "full": "Internal Server Error",
    "topic": "networking",
    "local": true,
    "match": [
      "500",
      "HTTP 500"
    ],
    "short": "The HTTP status code named Internal Server Error, the generic code for a failure the server did not handle.",
    "more": "The cause is in the application or its dependencies: an exception, a failed database call, a bad deployment. The application's logs hold the details.",
    "ex": "Behind an ALB, `HTTPCode_Target_5XX_Count` rises while `HTTPCode_ELB_5XX_Count` stays flat: the application on the targets returns the 500s, and its logs show an exception after a deploy.",
    "vs": "502, 503, and 504 usually come from a proxy or load balancer describing trouble upstream. A 500 usually comes from the application itself.",
    "test": "500 = a bug or failure inside the server application: read its logs. Behind an ALB, compare the target and ELB 5xx metrics to see which one produced the error.",
    "see": [
      "http-502",
      "http-status-code",
      "load-balancer",
      "cloudwatch"
    ],
    "topics": [
      "networking",
      "netdeep",
      "webbase",
      "web",
      "serverless",
      "scripts",
      "websec",
      "deploy",
      "deploytrouble",
      "customers",
      "livecoding",
      "api"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:http-500"
    ]
  },
  {
    "id": "http-502",
    "term": "HTTP 502",
    "full": "Bad Gateway",
    "topic": "networking",
    "local": true,
    "match": [
      "502",
      "HTTP 502"
    ],
    "short": "The HTTP status code named Bad Gateway, returned by a proxy or load balancer about the server behind it.",
    "more": "The server behind it sent an invalid response or closed the connection. AWS lists causes for an ALB: a TCP RST from the target, the target closing the connection mid-request, a malformed response, a failed TLS handshake to the target, or a Lambda error.",
    "ex": "An ALB returns occasional 502s. The app closes idle connections after 5 seconds; the ALB keeps them 60. Setting the app's keep-alive above the ALB idle timeout fixes it.",
    "vs": "504: no answer in time. 502: a broken answer or a cut connection. 503: nothing available to answer.",
    "test": "A target keep-alive shorter than the ALB idle timeout is a classic 502 cause. CloudFront returns 502 when TLS to the origin fails, such as a certificate name mismatch.",
    "see": [
      "http-504",
      "alb-idle-timeout",
      "http-keep-alive",
      "tcp-reset"
    ],
    "topics": [
      "networking",
      "netdeep",
      "webbase",
      "web",
      "serverless",
      "scripts",
      "websec",
      "deploy",
      "deploytrouble",
      "customers",
      "livecoding",
      "api",
      "aws-core",
      "deployops",
      "linux",
      "k8s"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:http-502"
    ]
  },
  {
    "id": "http-503",
    "term": "HTTP 503",
    "full": "Service Unavailable",
    "topic": "networking",
    "local": true,
    "match": [
      "503",
      "HTTP 503"
    ],
    "short": "The HTTP status code named Service Unavailable, returned by a server or by the load balancer in front of it.",
    "more": "The server cannot handle requests right now: overloaded, in maintenance, or with nothing behind it. Usually temporary, so retry with backoff. An ALB returns 503 when the target group has no registered targets; S3 returns 503 Slow Down while it scales.",
    "ex": "Every request to a new ALB returns 503. Its target group is empty: no instances were ever registered. Registering them fixes it.",
    "vs": "502: a broken response from a target that exists. 504: a target that is too slow or can't be reached. 503: no capacity, or no target at all.",
    "test": "503 from an ALB: first check that the target group has registered targets. 503 Slow Down from S3: spread requests over more key prefixes and retry with backoff.",
    "see": [
      "load-balancer",
      "target-group",
      "http-502",
      "http-429"
    ],
    "topics": [
      "networking",
      "netdeep",
      "webbase",
      "web",
      "serverless",
      "scripts",
      "websec",
      "deploy",
      "deploytrouble",
      "customers",
      "livecoding",
      "api",
      "aws-core",
      "deployops",
      "aiml",
      "llm",
      "design",
      "k8s",
      "oatests"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:http-503"
    ]
  },
  {
    "id": "http-504",
    "term": "HTTP 504",
    "full": "Gateway Timeout",
    "topic": "networking",
    "local": true,
    "match": [
      "504",
      "HTTP 504"
    ],
    "short": "The HTTP status code named Gateway Timeout, returned by a proxy or load balancer about the server behind it.",
    "more": "The server behind it did not answer in time. For an ALB: no connection to the target within 10 seconds, or no response before the idle timeout (default 60 seconds). Network ACLs that block the replies cause it too. API Gateway returns it when it stops waiting for the backend, by default after 29 seconds on a REST API.",
    "ex": "A report endpoint behind an ALB needs 90 seconds and always fails with 504 after 60. Raise the idle timeout above 90 seconds, or make the work asynchronous.",
    "vs": "502: the server behind sent a bad reply or closed the connection. 504: it did not answer in time. 503: there was nothing to send the request to.",
    "test": "Failing at exactly 60 seconds points to the ALB's default idle timeout. Otherwise check target latency, then security groups and network ACLs between load balancer and targets.",
    "see": [
      "upstream",
      "http-502",
      "load-balancer",
      "alb-idle-timeout"
    ],
    "topics": [
      "networking",
      "netdeep",
      "webbase",
      "web",
      "serverless",
      "scripts",
      "websec",
      "deploy",
      "deploytrouble",
      "customers",
      "livecoding",
      "api",
      "aws-core",
      "deployops",
      "linux",
      "k8s",
      "design",
      "databases"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:http-504"
    ]
  },
  {
    "id": "upstream",
    "term": "Upstream",
    "full": "The server behind a proxy",
    "topic": "networking",
    "local": true,
    "match": [
      "upstream"
    ],
    "short": "The server that a proxy or load balancer forwards a request to and waits on, such as the targets behind a load balancer.",
    "more": "A request can pass several hops: client, CDN (such as CloudFront), load balancer, application, database. Each is upstream of the one before it.",
    "ex": "CloudFront returns 504. CloudFront's upstream is the ALB, whose upstream is the targets. Each hop's logs show which upstream was slow.",
    "vs": "Downstream is the other direction, toward the client.",
    "test": "502 and 504 from a proxy point upstream: look at the server behind it, not at the client or DNS.",
    "see": [
      "proxy",
      "load-balancer",
      "http-502",
      "http-504"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:upstream"
    ]
  },
  {
    "id": "api-gateway",
    "term": "API Gateway",
    "full": "Amazon API Gateway",
    "topic": "networking",
    "match": [
      "API Gateway",
      "Missing Authentication Token"
    ],
    "short": "The AWS service that publishes APIs: it receives client calls, checks authorization and throttling, and forwards them to Lambda or other backends.",
    "more": "On a REST API it returns its own errors: 403 `Missing Authentication Token` for a path or method that does not exist, or an unsigned call to an IAM-protected method; 429 when throttled; 504 when the backend times out.",
    "ex": "A customer calls `GET https://abc123.execute-api.us-east-1.amazonaws.com/prod/user` and gets 403 `Missing Authentication Token`. The resource is `/users`, so this path does not exist.",
    "vs": "Despite its name, `Missing Authentication Token` often means a wrong URL or method, not bad credentials.",
    "test": "403 `Missing Authentication Token`: check the path, stage, and method first. 429: throttling. 504: the backend was too slow.",
    "see": [
      "http-403",
      "http-429",
      "http-504",
      "lambda"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:api-gateway"
    ]
  },
  {
    "id": "load-balancer",
    "term": "Load balancer",
    "topic": "networking",
    "match": [
      "load balancer"
    ],
    "short": "A service that receives client traffic at one address and spreads it across several servers, called targets, sending requests only to healthy ones.",
    "more": "Elastic Load Balancing offers the Application Load Balancer for HTTP and HTTPS (layer 7, routes by path and host) and the Network Load Balancer for TCP and UDP (layer 4). Health checks decide which targets get traffic.",
    "ex": "After a release, every target is unhealthy: the health check requests `/health`, which the new version removed, so it returns 404. Restoring the path fixes it.",
    "vs": "A reverse proxy such as nginx does the same job on a server you manage.",
    "test": "ALB errors: 502 = bad response from a target, 503 = no registered targets, 504 = target too slow or unreachable. Behind an ALB, the targets' security groups must allow traffic from the load balancer.",
    "see": [
      "alb",
      "network-load-balancer",
      "target-group",
      "health-check"
    ],
    "topics": [
      "networking",
      "design"
    ],
    "roles": [
      "support",
      "devops",
      "solutions"
    ],
    "imp": {
      "solutions": "more"
    },
    "from": [
      "aws-support-prep:load-balancer"
    ]
  },
  {
    "id": "network-load-balancer",
    "term": "Network Load Balancer",
    "full": "Elastic Load Balancing, layer 4",
    "topic": "networking",
    "match": [
      "Network Load Balancer",
      "NLB"
    ],
    "short": "The Elastic Load Balancing type for TCP and UDP traffic, built for very high connection rates and fixed IP addresses.",
    "more": "It works at layer 4: it forwards each connection to one target by address and port, without reading the data inside, so it cannot route by URL path or header. It can keep a static IP address in each Availability Zone, optionally an Elastic IP address.",
    "ex": "A game server takes UDP traffic on port 7777, which an Application Load Balancer cannot carry. A Network Load Balancer forwards it, and partners allowlist its fixed IP addresses.",
    "vs": "An Application Load Balancer works at layer 7: it reads each HTTP request and routes by path, host, or header. A Network Load Balancer sees only addresses and ports.",
    "test": "Routing by URL path or host name: Application Load Balancer. TCP or UDP, fixed IP addresses, or very high connection rates: Network Load Balancer.",
    "see": [
      "load-balancer",
      "alb",
      "osi-model",
      "tcp"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:network-load-balancer"
    ]
  },
  {
    "id": "proxy",
    "term": "Proxy",
    "topic": "networking",
    "local": true,
    "match": [
      "proxy",
      "reverse proxy"
    ],
    "short": "A server between client and server that receives a request and passes it on over its own, separate connection.",
    "more": "A forward proxy acts for clients, such as a corporate proxy for all outbound web traffic. A reverse proxy acts for servers: nginx, a load balancer, or CloudFront. The server sees the proxy's IP address, not the client's.",
    "ex": "An application logs the load balancer's private IP address for every visitor. The real client address is in the `X-Forwarded-For` header that the ALB adds.",
    "vs": "NAT rewrites addresses in packets without ending the connection. A proxy ends the client's connection and opens a new one, so it can read HTTP.",
    "test": "502 and 504 come from proxies about their upstream. Behind a proxy, find the client IP in `X-Forwarded-For`.",
    "see": [
      "load-balancer",
      "upstream",
      "nat",
      "x-forwarded-for"
    ],
    "topics": [
      "networking",
      "netdeep",
      "webbase",
      "web",
      "serverless",
      "scripts",
      "k8s",
      "llm",
      "api",
      "events",
      "linuxnet",
      "aws-core",
      "websec"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:proxy"
    ]
  },
  {
    "id": "x-forwarded-for",
    "term": "X-Forwarded-For",
    "full": "HTTP request header",
    "topic": "networking",
    "match": [
      "X-Forwarded-For"
    ],
    "short": "An HTTP request header that load balancers and proxies add to each request they forward.",
    "more": "A load balancer opens its own connection to the target, so the target sees the load balancer's address as the source. The header carries the original client's IP address; each proxy on the way appends the address it received the request from. Application Load Balancers add it automatically.",
    "ex": "Every line in an nginx access log shows `10.0.3.17`, an address of the load balancer. Logging the `X-Forwarded-For` header instead shows the real client, such as `198.51.100.24`.",
    "vs": "NAT rewrites the source address inside each packet, and the original is gone. A proxy ends the client's connection and passes the client's address along in this header instead.",
    "test": "Server logs show one private address for every visitor: the requests come through a load balancer or proxy. Read or log `X-Forwarded-For` to find the client.",
    "see": [
      "proxy",
      "load-balancer",
      "private-ip-range",
      "alb"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:x-forwarded-for"
    ]
  },
  {
    "id": "ip-address",
    "term": "IP address",
    "full": "Internet Protocol address",
    "topic": "networking",
    "match": [
      "IP address",
      "IP",
      "IPv4",
      "IPv4 address"
    ],
    "short": "The number that identifies a host's network interface so packets can be routed to it, written for IPv4 as four numbers such as 203.0.113.10.",
    "more": "IP, the Internet Protocol, works at layer 3: it carries packets between networks by address, while ports pick the program.",
    "ex": "An EC2 instance has private address 10.0.1.25 and public address 203.0.113.10. From the internet you connect to 203.0.113.10; inside the VPC, instances use 10.0.1.25.",
    "vs": "A MAC address names a network card and only works on the local link. A hostname is a name that DNS turns into an IP address.",
    "test": "An EC2 instance reachable from the internet needs a public IP address and a route to an internet gateway. Know the private ranges: 10/8, 172.16/12, 192.168/16.",
    "see": [
      "cidr",
      "private-ip-range",
      "ipv6",
      "osi-model"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:ip-address"
    ]
  },
  {
    "id": "ipv6",
    "term": "IPv6",
    "full": "Internet Protocol version 6",
    "topic": "networking",
    "match": [
      "IPv6",
      "IPv6 address"
    ],
    "short": "The newer version of IP, with 128-bit addresses written in hexadecimal groups such as 2001:db8::10, created because IPv4 addresses were running out.",
    "more": "`::` stands for a run of zero groups. In AWS, IPv6 addresses are globally unique and public by default; an egress-only internet gateway allows outbound IPv6 while blocking inbound connections.",
    "ex": "A dual-stack instance answers over IPv4 but not IPv6. Its security group allows 0.0.0.0/0 on 443 but has no `::/0` rule, and IPv4 rules do not cover IPv6.",
    "vs": "IPv4 uses 32-bit dotted addresses and relies on NAT for private networks. IPv6 needs no NAT; rules provide the protection.",
    "test": "AAAA records hold IPv6 addresses. Security groups, network ACLs, and route tables need separate IPv6 entries, such as `::/0`.",
    "see": [
      "ip-address",
      "a-record",
      "cidr",
      "nat"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:ipv6"
    ]
  },
  {
    "id": "mac-address",
    "term": "MAC address",
    "full": "Media Access Control address",
    "topic": "networking",
    "match": [
      "MAC address"
    ],
    "short": "The hardware address of a network interface, such as 0a:1b:2c:3d:4e:5f, which Ethernet uses to deliver frames on the local network (layer 2).",
    "more": "MAC addresses never leave the local link: at each router the frame is rebuilt with new MAC addresses, while the IP addresses stay the same.",
    "ex": "On an EC2 instance, `ip link` shows each network interface's MAC address. An elastic network interface, a virtual network card, keeps its MAC address when moved to another instance.",
    "vs": "An IP address is layer 3 and routed across networks. A MAC address is layer 2 and means something only locally.",
    "test": "Layer 2 = Ethernet and MAC addresses. Distant routers never see your MAC address, so any answer about tracking MAC addresses across the path is wrong.",
    "see": [
      "osi-model",
      "ip-address",
      "router",
      "packet"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:mac-address"
    ]
  },
  {
    "id": "cidr",
    "term": "CIDR",
    "full": "Classless Inter-Domain Routing",
    "topic": "networking",
    "match": [
      "CIDR",
      "CIDR block",
      "host bits"
    ],
    "short": "Notation for an address range as a base address and a prefix length, such as 10.0.0.0/16; the prefix counts the fixed leading bits.",
    "more": "The remaining bits are host bits: a block holds 2 to the power of (32 minus prefix) IPv4 addresses. A smaller prefix means a bigger block. 0.0.0.0/0 is every IPv4 address.",
    "ex": "A /26 leaves 6 host bits: 2^6 = 64 addresses, such as 10.0.1.0 to 10.0.1.63. AWS reserves 5 in each subnet, leaving 59 for instances.",
    "vs": "The subnet mask 255.255.255.0 means the same as /24. A subnet is the network; CIDR is how its size is written.",
    "test": "Each extra prefix bit halves the block: /16 = 65,536 addresses, /24 = 256, /28 = 16. To check an address against a /24, compare its first three numbers. AWS subnets range from /16 to /28, minus 5 reserved addresses each.",
    "see": [
      "subnet",
      "ip-address",
      "private-ip-range",
      "vpc"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:cidr"
    ]
  },
  {
    "id": "subnet",
    "term": "Subnet",
    "topic": "networking",
    "match": [
      "subnet"
    ],
    "short": "A slice of a network's address range, such as 10.0.1.0/24 inside a VPC's 10.0.0.0/16; in AWS, each subnet lives in one Availability Zone.",
    "more": "Its route table decides what it can reach. A public subnet routes to an internet gateway; a private subnet does not and reaches the internet, if at all, through a NAT gateway.",
    "ex": "An internet-facing ALB placed in private subnets never receives client traffic. It needs public subnets, whose route table sends 0.0.0.0/0 to the internet gateway.",
    "vs": "Public and private describe routing, not the addresses inside.",
    "test": "Public subnet = route table sends 0.0.0.0/0 to an internet gateway. AWS reserves the first four addresses and the last one in every subnet.",
    "see": [
      "cidr",
      "route-table",
      "public-subnet",
      "availability-zone"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:subnet"
    ]
  },
  {
    "id": "private-ip-range",
    "term": "Private IP range",
    "full": "RFC 1918 addresses",
    "topic": "networking",
    "match": [
      "private IPv4 range",
      "private range",
      "RFC 1918",
      "private address",
      "private IP address"
    ],
    "short": "IPv4 address ranges set aside for use inside private networks and never routed on the public internet.",
    "more": "They are 10.0.0.0/8, 172.16.0.0/12, and 192.168.0.0/16. Anyone may reuse them, so networks often overlap, and hosts with private addresses reach the internet through NAT. AWS recommends these ranges for VPCs.",
    "ex": "172.20.14.9 is private, because 172.16.0.0/12 runs from 172.16.0.0 to 172.31.255.255. 172.32.10.5 and 192.169.1.20 look similar but are public.",
    "vs": "Link-local addresses such as 169.254.169.254, the EC2 instance metadata service, are a different reserved range, valid only on the local link.",
    "test": "Learn the edges: 10.x.x.x; 172.16 to 172.31 only; 192.168.x.x. A private address in a server's log belongs to something inside the network, such as a load balancer. Overlapping VPC ranges cannot be peered.",
    "see": [
      "cidr",
      "nat",
      "link-local-address",
      "vpc-peering"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:private-ip-range"
    ]
  },
  {
    "id": "link-local-address",
    "term": "Link-local address",
    "topic": "networking",
    "match": [
      "link-local address",
      "link-local"
    ],
    "short": "An address that is valid only on the local network segment; routers never forward traffic to or from it.",
    "more": "In IPv4 the range is 169.254.0.0/16. Windows and macOS take an address from it on their own when no DHCP server answers, so the host can reach neighbours on the same link but nothing beyond. Windows calls this APIPA, Automatic Private IP Addressing.",
    "ex": "`ipconfig` on an office laptop shows `169.254.37.12`: no DHCP server answered, so the laptop picked its own address. On EC2, the instance metadata service answers at the link-local address 169.254.169.254, which is normal.",
    "vs": "Private ranges such as 10.0.0.0/8 are assigned on purpose and routed inside a network. Link-local addresses are never routed at all.",
    "test": "A laptop or server with a 169.254.x.x address of its own: no DHCP server answered, so check the DHCP server and the path to it. 169.254.169.254 on EC2 is the metadata service and is expected.",
    "see": [
      "dhcp",
      "private-ip-range",
      "ip-address"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:link-local-address"
    ]
  },
  {
    "id": "dhcp",
    "term": "DHCP",
    "full": "Dynamic Host Configuration Protocol",
    "topic": "networking",
    "match": [
      "DHCP",
      "Dynamic Host Configuration Protocol"
    ],
    "short": "The protocol that gives a device its network settings automatically when it joins a network: an IP address, the subnet mask, the default gateway, and DNS servers.",
    "more": "It takes four messages, often remembered as DORA: the client broadcasts Discover, a server answers with Offer, the client sends Request, and the server confirms with Acknowledge. The address is a lease, tied to the client's MAC address, which the client renews before it expires.",
    "ex": "A laptop joins the office network and gets 192.168.1.57, gateway 192.168.1.1, and a DNS server from the router's DHCP server. In a VPC, AWS does this for you: the VPC's DHCP option set says which DNS servers the instances use.",
    "vs": "DNS turns names into addresses for any host; DHCP gives a host its own address. A static address is typed in by hand and needs no DHCP server.",
    "test": "Know the four steps in order: Discover, Offer, Request, Acknowledge. A host showing a 169.254.x.x address asked for one and got no answer from any DHCP server.",
    "see": [
      "link-local-address",
      "default-gateway",
      "ip-address",
      "mac-address"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:dhcp"
    ]
  },
  {
    "id": "nat",
    "term": "NAT",
    "full": "Network address translation",
    "topic": "networking",
    "match": [
      "NAT",
      "network address translation",
      "NAT device"
    ],
    "short": "Rewriting the addresses in packets as they pass a device, most often so that many hosts with private addresses can share one public address.",
    "more": "The device swaps each private source address and port for its own, remembers the mapping, and translates replies back. Outside hosts cannot start a connection inward, because no mapping exists.",
    "ex": "An instance in a private subnet downloads updates through a NAT gateway. The update server sees the NAT gateway's Elastic IP address, not the instance's private address.",
    "vs": "An internet gateway gives an instance with a public IP two-way internet access; a NAT gateway allows only connections started from inside.",
    "test": "No internet from a private subnet: check its route to the NAT gateway, and that a zonal NAT gateway sits in a public subnet. A regional NAT gateway needs no public subnet. A NAT gateway never accepts connections started from outside; to serve users, use a load balancer.",
    "see": [
      "nat-gateway",
      "internet-gateway",
      "private-ip-range",
      "elastic-ip"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:nat"
    ]
  },
  {
    "id": "router",
    "term": "Router",
    "topic": "networking",
    "match": [
      "router",
      "router hop",
      "hop"
    ],
    "short": "A device that forwards packets between networks, choosing the next step from its route table; each router passed is one hop.",
    "more": "A router reads the destination IP address (layer 3) and uses the most specific matching route. Each router lowers the packet's TTL by 1, which is how traceroute finds the hops.",
    "ex": "`traceroute` lists hops 1 to 12 with times, then only stars from hop 13 on: the path works to hop 12, and beyond it probes are dropped or not answered.",
    "vs": "A switch forwards frames inside one local network by MAC address (layer 2). A router joins networks by IP address (layer 3).",
    "test": "Routing is layer 3. In AWS, the VPC router follows your route tables, and the most specific route (longest prefix) wins.",
    "see": [
      "route-table",
      "default-gateway",
      "traceroute",
      "ttl"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:router"
    ]
  },
  {
    "id": "default-gateway",
    "term": "Default gateway",
    "topic": "networking",
    "match": [
      "default gateway"
    ],
    "short": "The router a host sends traffic to whenever the destination is outside its own subnet.",
    "more": "A host compares each destination with its own subnet: local addresses are reached directly, and everything else goes to the gateway, which routes it onward. The gateway's address usually comes from DHCP.",
    "ex": "A laptop at 192.168.1.57/24 opens a website at 203.0.113.10. That address is outside 192.168.1.0/24, so the laptop sends the packets to its default gateway, the office router at 192.168.1.1.",
    "vs": "In a VPC, an instance's default gateway is the VPC router at the subnet's base address plus one, and the subnet's route table decides where traffic goes from there.",
    "test": "Hosts on the same subnet answer but nothing beyond it does: check the default gateway, or in AWS the subnet's route table.",
    "see": [
      "router",
      "route-table",
      "dhcp",
      "subnet"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:default-gateway"
    ]
  },
  {
    "id": "firewall",
    "term": "Firewall",
    "topic": "networking",
    "match": [
      "firewall",
      "host firewall",
      "iptables",
      "firewalld"
    ],
    "short": "Software or a device that allows or blocks traffic by rules on addresses, protocols, and ports; a host firewall runs on the server itself.",
    "more": "Linux uses iptables or nftables, often managed with `firewalld` or `ufw`; Windows has Windows Defender Firewall. In AWS, inbound traffic passes the network ACL, then the security group, then the host firewall.",
    "ex": "The security group and network ACL allow port 8080, yet connections time out. `sudo iptables -L -n` on the instance shows a DROP rule for 8080.",
    "vs": "A security group is a firewall AWS runs outside the instance. The host firewall is inside the operating system, invisible to AWS.",
    "test": "A firewall that drops causes a timeout; one that rejects causes an error at once, such as a refusal. When every AWS rule looks right, check the host firewall.",
    "see": [
      "security-group",
      "network-acl",
      "stateful-firewall",
      "connection-timed-out"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:firewall"
    ]
  },
  {
    "id": "stateful-firewall",
    "term": "Stateful firewall",
    "topic": "networking",
    "local": true,
    "match": [
      "stateful firewall",
      "stateless firewall",
      "stateful",
      "stateless"
    ],
    "short": "A firewall that tracks connections, so a reply to an allowed request gets back automatically; a stateless one judges every packet alone.",
    "more": "A stateless filter needs a rule in each direction, including the ephemeral ports replies use. In AWS, security groups are stateful and network ACLs are stateless.",
    "ex": "A network ACL allows inbound TCP 443, yet clients time out. It is stateless, so replies to the clients' ephemeral ports (1024-65535) also need an outbound rule.",
    "vs": "Stateful versus stateless is about remembering connections, not allow versus deny. Security groups allow only; network ACLs allow and deny.",
    "test": "Security group: stateful, return traffic allowed automatically. Network ACL: stateless, allow both directions. Requests arrive but replies never do: a stateless rule is missing.",
    "see": [
      "security-group",
      "network-acl",
      "ephemeral-port",
      "firewall"
    ],
    "topics": [
      "networking",
      "netdeep",
      "aws-core",
      "linux",
      "ops"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:stateful-firewall"
    ]
  },
  {
    "id": "security-group",
    "term": "Security group",
    "full": "AWS virtual firewall",
    "topic": "networking",
    "match": [
      "security group"
    ],
    "short": "A virtual firewall that AWS applies to a network interface, such as an EC2 instance's, with rules for the traffic it lets in and out.",
    "more": "It is stateful: replies to allowed traffic pass automatically. Rules only allow; there are no deny rules. A new security group allows no inbound traffic and all outbound traffic. Each rule names a protocol, a port range, and a source: a CIDR block or another security group.",
    "ex": "Web servers allow 443 only from the load balancer's security group, not from 0.0.0.0/0. The database allows 3306 only from the web servers' security group.",
    "vs": "A network ACL works at the subnet edge, is stateless, and can deny. To block one specific IP address, use a network ACL.",
    "test": "Stateful, allow only. Blocked traffic is dropped silently, so the symptom is a timeout, never `Connection refused`. Ping needs an inbound ICMP rule.",
    "see": [
      "network-acl",
      "stateful-firewall",
      "connection-timed-out",
      "icmp"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:security-group"
    ]
  },
  {
    "id": "network-acl",
    "term": "Network ACL",
    "full": "Network access control list",
    "topic": "networking",
    "match": [
      "network ACL",
      "NACL",
      "network access control list"
    ],
    "short": "A firewall at the edge of a VPC subnet, with numbered rules that allow or deny traffic.",
    "more": "It is stateless: inbound and outbound traffic are checked separately, so replies need rules of their own. Rules are checked from the lowest number up, and the first match decides; a final `*` rule denies the rest. The default network ACL allows everything; a new custom one denies everything.",
    "ex": "A customer attaches a custom network ACL that allows inbound 443, and the site stops: the replies to clients' ephemeral ports hit the outbound `*` deny.",
    "vs": "A security group is stateful, allow-only, and attached to network interfaces. A network ACL covers the whole subnet.",
    "test": "Stateless: allow return traffic on ephemeral ports (1024-65535). Lowest rule number wins, so a deny placed after a broader allow never applies.",
    "see": [
      "security-group",
      "ephemeral-port",
      "stateful-firewall",
      "subnet"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:network-acl"
    ]
  },
  {
    "id": "route-table",
    "term": "Route table",
    "topic": "networking",
    "match": [
      "route table",
      "missing route"
    ],
    "short": "The set of rules that decides where traffic from a subnet goes next, based on the destination address.",
    "more": "Each subnet uses one route table, and every VPC route table has a `local` route for traffic inside the VPC. Other routes send a CIDR block to a target, such as an internet gateway.",
    "ex": "An instance in a new subnet times out from the internet. Its route table holds only the `local` route; adding `0.0.0.0/0` to the internet gateway fixes it.",
    "vs": "Security groups and network ACLs decide whether traffic is allowed; the route table decides where it goes. A missing route also looks like a timeout.",
    "test": "Public subnet: `0.0.0.0/0` to an internet gateway. Private subnet with internet: `0.0.0.0/0` to a NAT gateway. The longest prefix wins: 10.0.1.0/24 beats 10.0.0.0/16.",
    "see": [
      "subnet",
      "internet-gateway",
      "nat-gateway",
      "router"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:route-table"
    ]
  },
  {
    "id": "rdp",
    "term": "RDP",
    "full": "Remote Desktop Protocol",
    "topic": "networking",
    "match": [
      "RDP",
      "Remote Desktop",
      "Remote Desktop Protocol"
    ],
    "short": "Microsoft's protocol for a remote graphical desktop, mostly used to manage Windows machines; the Windows counterpart of SSH.",
    "more": "To connect to a Windows EC2 instance, its security group needs inbound TCP 3389 from your address. Allow it only from known addresses, not 0.0.0.0/0.",
    "ex": "Remote Desktop cannot reach a Windows instance. `Test-NetConnection 203.0.113.10 -Port 3389` in PowerShell shows `TcpTestSucceeded : False`: the port is blocked before Windows is involved.",
    "vs": "SSH (port 22) gives a text shell, usually on Linux. RDP (3389) gives a full desktop, usually on Windows.",
    "test": "Remote Desktop times out: look for an inbound TCP 3389 rule from the user's address; a rule for 22, the SSH port, does not help. Allow both only from known addresses.",
    "see": [
      "ssh",
      "port",
      "security-group",
      "tcp"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:rdp"
    ]
  },
  {
    "id": "ping",
    "term": "ping",
    "full": "ICMP reachability test",
    "topic": "networking",
    "match": [
      "ping"
    ],
    "short": "A tool that sends ICMP echo requests to a host and reports each reply with its round-trip time.",
    "more": "Each reply line shows the sequence number, TTL, and time; the summary shows packet loss. Many hosts and security groups block ICMP, so silence does not mean the host is down.",
    "ex": "`ping -c 4 203.0.113.10` prints lines such as `64 bytes from 203.0.113.10: icmp_seq=1 ttl=54 time=11.2 ms`, or ends with `100% packet loss` when nothing answers.",
    "vs": "`nc -zv host 443` or `curl` tests the real service port. ping tests only ICMP, not the TCP your application uses.",
    "test": "Ping works but the site does not: the web port is filtered or the service is down. Ping fails but the site works: ICMP is blocked. Ping never proves a TCP port is open.",
    "see": [
      "icmp",
      "traceroute",
      "nc",
      "security-group"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:ping"
    ]
  },
  {
    "id": "traceroute",
    "term": "traceroute",
    "full": "Path tracing tool (tracert on Windows)",
    "topic": "networking",
    "match": [
      "traceroute",
      "tracert"
    ],
    "short": "A tool that lists each router hop on the path to a host, with response times, to show where packets stop or slow down.",
    "more": "It sends probes with TTL 1, 2, 3, and so on; each router that discards one replies with ICMP time exceeded. Linux uses UDP probes by default, `-I` for ICMP, `-T` for TCP; Windows `tracert` uses ICMP.",
    "ex": "`sudo traceroute -T -p 443 203.0.113.10` shows replies up to hop 9, then `* * *` to the end: traffic dies after hop 9, often at a firewall or missing route.",
    "vs": "`mtr` repeats traceroute continuously and adds loss per hop.",
    "test": "Use it to find where on the path traffic stops. `* * *` at one middle hop that recovers later is normal: many routers ignore probes.",
    "see": [
      "mtr",
      "router",
      "ttl",
      "icmp"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:traceroute"
    ]
  },
  {
    "id": "mtr",
    "term": "mtr",
    "full": "Continuous traceroute with loss figures",
    "topic": "networking",
    "match": [
      "mtr"
    ],
    "short": "A tool that combines traceroute and ping, probing every hop continuously and showing loss and latency for each.",
    "more": "`mtr -r -c 100 host` sends 100 rounds and prints a report, good to attach to a support case. Real loss continues to every later hop.",
    "ex": "A report shows 0% loss to hop 6, then 30% at hop 7 and every hop after it, including the destination: the problem starts at hop 7.",
    "vs": "traceroute runs once and shows one snapshot; mtr keeps running and catches loss that comes and goes.",
    "test": "Read mtr from the end: if the destination shows no loss, middle-hop loss is harmless (rate-limited replies). Loss that starts at one hop and continues to the end marks the problem.",
    "see": [
      "traceroute",
      "ping",
      "router",
      "icmp"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:mtr"
    ]
  },
  {
    "id": "dig",
    "term": "dig",
    "full": "DNS lookup tool",
    "topic": "networking",
    "code": true,
    "match": [
      "dig"
    ],
    "short": "The standard command-line DNS lookup tool, showing the records, their TTLs, the response status, and which server answered.",
    "more": "`dig name type` asks your resolver; `dig @server name type` asks a chosen server. `+short` prints only values, `+trace` follows the delegation from the root, and `-x` does a reverse lookup.",
    "ex": "`dig @8.8.8.8 example.com MX` asks Google's resolver for mail records. The header shows `status: NOERROR` or `status: NXDOMAIN`; each answer line shows the record and its remaining TTL.",
    "vs": "`nslookup` does similar lookups with less detail and is built into Windows.",
    "test": "Reach for dig when the question is DNS: does the name resolve, to which address, from which server, and with what TTL. If dig returns the right address but the site still fails, look past DNS at TCP, TLS, or HTTP.",
    "see": [
      "nslookup",
      "dns",
      "name-resolution-error",
      "recursive-resolver"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:dig"
    ]
  },
  {
    "id": "nslookup",
    "term": "nslookup",
    "full": "DNS lookup tool",
    "topic": "networking",
    "match": [
      "nslookup"
    ],
    "short": "An older DNS lookup tool, built into Windows as well as Linux and macOS, that shows which server answered and the addresses for a name.",
    "more": "`nslookup example.com 8.8.8.8` asks a chosen server; `nslookup -type=MX example.com` asks for a record type.",
    "ex": "On a Windows instance, `nslookup app.example.com` prints `Non-authoritative answer:` and the addresses: a resolver answered, not the domain's own name server.",
    "vs": "`dig` gives more detail (TTL, status, `+trace`) and is the usual Linux choice. Both test DNS only, not the connection.",
    "test": "On a Windows instance without dig, use nslookup or PowerShell's `Resolve-DnsName`.",
    "see": [
      "dig",
      "dns",
      "recursive-resolver"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:nslookup"
    ]
  },
  {
    "id": "curl",
    "term": "curl",
    "full": "Command-line HTTP client",
    "topic": "networking",
    "match": [
      "curl"
    ],
    "short": "A command-line tool that sends a request to a URL and prints the response; with `-v` it also prints the details of each step.",
    "more": "With `-v` it prints what happens in order: the address it is `Trying`, the TLS handshake and certificate checks for HTTPS, then the request headers it sends (`>`) and the response headers it receives (`<`). Where the output stops shows which step failed.",
    "ex": "`curl -v https://app.example.com` stops at `Trying 203.0.113.10:443...` and times out: TCP never connected. A certificate error points to TLS instead; a status line such as `HTTP/1.1 502` points to the server side.",
    "vs": "`nc -zv` tests only the TCP port, and `dig` only DNS. curl runs the whole request, so it shows which step fails.",
    "test": "Where `curl -v` stops names the failing layer: no resolve = DNS, stuck at `Trying` = TCP (usually a filter or a wrong route), certificate error = TLS, status code = HTTP.",
    "see": [
      "http",
      "tls",
      "dig",
      "nc"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:curl"
    ]
  },
  {
    "id": "nc",
    "term": "nc",
    "full": "netcat",
    "topic": "networking",
    "match": [
      "nc",
      "netcat"
    ],
    "short": "A small tool that opens raw TCP or UDP connections, used as `nc -zv host port` to check whether a port accepts connections.",
    "more": "`-z` tests without sending data, `-v` prints the result, and `-w 3` gives up after 3 seconds.",
    "ex": "From an app server, `nc -zv -w 3 mydb.cluster-abc123.us-east-1.rds.amazonaws.com 5432` times out: the database's security group does not allow 5432 from this server.",
    "vs": "`telnet host port` gives the same answer but is often not installed. ping tests ICMP, not the port.",
    "test": "Succeeded = open. Refused = host up, nothing listening. No answer until timeout = filtered by a security group, network ACL, route, or firewall.",
    "see": [
      "telnet",
      "connection-refused",
      "connection-timed-out",
      "port"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:nc"
    ]
  },
  {
    "id": "telnet",
    "term": "telnet",
    "full": "Old remote terminal tool",
    "topic": "networking",
    "match": [
      "telnet"
    ],
    "short": "An old, unencrypted remote login tool, now used mostly to test whether a TCP port accepts connections.",
    "more": "`telnet host port` connects, fails at once with connection refused, or hangs until it times out. Never log in with it: passwords cross the network as plain text.",
    "ex": "`telnet 203.0.113.10 443` prints `Connected to 203.0.113.10`: the port accepts connections. `Connection refused` means nothing listens there; no output until a timeout means a filter drops the packets.",
    "vs": "`nc -zv` does the same test with a timeout. SSH replaced telnet for logins because it encrypts.",
    "test": "telnet and nc answer the same question, whether a TCP port accepts connections: open, refused, or timeout.",
    "see": [
      "nc",
      "port",
      "ssh",
      "connection-refused"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:telnet"
    ]
  },
  {
    "id": "tcpdump",
    "term": "tcpdump",
    "full": "Command-line packet capture",
    "topic": "networking",
    "match": [
      "tcpdump"
    ],
    "short": "A command-line tool that captures and prints the packets on a network interface, showing exactly what is sent and what comes back.",
    "more": "Filters narrow it: `sudo tcpdump -i any -nn host 203.0.113.10 and port 443`. Flags print as `[S]` SYN, `[S.]` SYN-ACK, `[.]` ACK, `[R]` reset, `[F]` FIN. `-w file.pcap` saves for Wireshark.",
    "ex": "On the server, `Flags [S]` arrives and nothing goes back: the host firewall drops it. If no `[S]` arrives at all, something before the instance drops it, such as a security group.",
    "vs": "Wireshark shows the same captures in a graphical window. tcpdump runs on any server over SSH.",
    "test": "SYN with no reply = dropped; SYN answered by RST = nothing listening. Capture on both ends to see where packets disappear.",
    "see": [
      "wireshark",
      "handshake",
      "tcp-reset",
      "packet"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:tcpdump"
    ]
  },
  {
    "id": "wireshark",
    "term": "Wireshark",
    "full": "Graphical packet analyzer",
    "topic": "networking",
    "match": [
      "Wireshark"
    ],
    "short": "A graphical tool that captures packets or opens saved captures and decodes every protocol layer.",
    "more": "Display filters find problems fast: `tcp.flags.reset == 1` shows resets, `tcp.analysis.retransmission` shows resent packets. Customers often send a `.pcap` file captured with tcpdump.",
    "ex": "A customer sends a capture of slow uploads. The filter `tcp.analysis.retransmission` shows many resent segments: packet loss on the path, not a slow server.",
    "test": "tcpdump and Wireshark capture packets; traceroute maps the path; curl shows the request from one end. A capture shows handshakes, resets, and retransmissions, so you can see which side stops answering.",
    "see": [
      "tcpdump",
      "packet",
      "tcp-reset"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support"
    ],
    "from": [
      "aws-support-prep:wireshark"
    ]
  },
  {
    "id": "openssl-s-client",
    "term": "openssl s_client",
    "full": "TLS connection test command",
    "topic": "networking",
    "match": [
      "openssl s_client"
    ],
    "short": "An OpenSSL command that opens a TLS connection and prints the server's certificate chain, the negotiated version and cipher, and the verification result.",
    "more": "Pass `-servername` with the hostname: servers that host several sites pick the certificate by that name (SNI, Server Name Indication). It does not check the hostname unless you add `-verify_hostname`.",
    "ex": "`openssl s_client -connect app.example.com:443 -servername app.example.com` ends with `Verify return code: 0 (ok)`. Code 10 means expired, 19 a root that is not trusted, 20 an unknown issuer, and 21 usually a missing intermediate.",
    "vs": "`curl -v` shows TLS as part of a full HTTP request. openssl s_client stops at TLS, so it isolates certificate problems.",
    "test": "Use it for expiry dates, the chain, and the names covered. `0 (ok)` means the chain is trusted, not that the hostname matches.",
    "see": [
      "certificate-chain",
      "certificate",
      "tls",
      "curl"
    ],
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "from": [
      "aws-support-prep:openssl-s-client"
    ]
  },
  {
    "id": "vlan",
    "term": "VLAN",
    "full": "Virtual LAN",
    "topic": "networking",
    "match": [
      "VLAN",
      "VLANs",
      "virtual LAN"
    ],
    "short": "A separate network inside a switch, with a number of its own.",
    "more": "A message to everyone (a broadcast) stays inside it. Traffic to another VLAN goes through a router, or through a switch that can route.",
    "ex": "Customer A is in VLAN 10 and customer B in VLAN 20. Both use the same switch, and neither hears the other.",
    "vs": "A subnet is a range of addresses. A VLAN decides which ports hear each other. Usually each VLAN has a subnet of its own.",
    "test": "A server has a link light, but reaches nothing: check the VLAN of its switch port.",
    "see": [
      "trunk-port",
      "subnet",
      "mac-address",
      "router"
    ],
    "topics": [
      "networking",
      "linuxnet"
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
    "id": "trunk-port",
    "term": "Access port and trunk port",
    "full": "",
    "topic": "networking",
    "match": [
      "trunk port",
      "trunk ports",
      "access port",
      "access ports"
    ],
    "short": "An access port belongs to one VLAN. A trunk port carries several VLANs over one cable.",
    "more": "On a trunk, a tag in each frame says which VLAN it belongs to. The server behind an access port doesn't notice the VLAN.",
    "ex": "The cable between two switches is a trunk with VLANs 10, 20 and 30.",
    "vs": "Link aggregation joins several cables into one link. A trunk puts several networks on one cable.",
    "test": "One VLAN doesn't get through and the others do: it is missing on the trunk.",
    "see": [
      "vlan"
    ],
    "topics": [
      "networking",
      "linuxnet"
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
    "id": "lldp",
    "term": "LLDP",
    "full": "Link Layer Discovery Protocol",
    "topic": "networking",
    "match": [
      "LLDP"
    ],
    "short": "Devices tell the other end of the cable who they are: name and port.",
    "more": "On a Linux server with this service, `lldpctl` shows the switch and the port that it is plugged into. It works only if the switch announces itself.",
    "ex": "`lldpctl` shows the name of the switch and \"Ethernet1/14\", so you know where the cable ends without pulling it.",
    "vs": "CDP does the same on Cisco devices.",
    "test": "It shows where a cable really ends. The record shows where it should end.",
    "see": [
      "mac-address",
      "vlan"
    ],
    "topics": [
      "networking",
      "linuxnet"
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
    "id": "console-port",
    "term": "Console port",
    "full": "",
    "topic": "networking",
    "match": [
      "console port",
      "console ports",
      "console server",
      "console cable"
    ],
    "short": "A port to log in to a switch or router directly, without a network.",
    "more": "You need a console cable, a terminal program and the right settings, at many Cisco devices 9600 bits per second, 8 data bits, no parity, 1 stop bit. A console server connects many console ports, so that you reach them from far away.",
    "ex": "A new switch has no address yet. You plug your laptop into its console port and give it one.",
    "vs": "A management port is a network port: it needs an address.",
    "test": "Strange characters on the screen: the speed doesn't match.",
    "see": [
      "bmc",
      "ssh"
    ],
    "topics": [
      "networking",
      "linuxnet",
      "rack"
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
    "id": "spine-leaf",
    "term": "Spine and leaf",
    "full": "",
    "topic": "networking",
    "match": [
      "spine-leaf",
      "spine and leaf",
      "leaf-spine",
      "leaf switch",
      "leaf switches",
      "spine switch",
      "spine switches"
    ],
    "short": "A network with two layers: servers plug into leaf switches, and every leaf is connected to every spine switch.",
    "more": "So the way between two racks is always leaf, spine, leaf, and there is one such way through each spine.",
    "ex": "Four spines and 40 racks with one leaf each: every leaf has four cables upward, one to each spine.",
    "vs": "In the older tree with three layers, some racks are closer to each other than others.",
    "test": "The leaf is the switch that the servers are plugged into, often at the top of the rack.",
    "see": [
      "vlan",
      "optic"
    ],
    "topics": [
      "networking",
      "linuxnet",
      "rack"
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
    "id": "dark-fiber",
    "term": "Dark fiber",
    "full": "",
    "topic": "networking",
    "match": [
      "dark fiber"
    ],
    "short": "Fiber that is in the ground, but without the equipment that sends light through it.",
    "more": "The customer rents the strands, puts its own optics at both ends and decides on the speed.",
    "ex": "A company rents two strands between its two data centers and runs 100 gigabit over them with its own optics.",
    "vs": "With lit service, the carrier supplies the equipment and sells a speed. DS1 (T1, 1.5 megabits per second) and DS3 (45) are older lines of this kind.",
    "test": "Dark means \"not in use yet\", not \"broken\".",
    "see": [
      "fiber",
      "optic",
      "cross-connect"
    ],
    "topics": [
      "networking",
      "rack"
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

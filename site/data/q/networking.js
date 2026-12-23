// Quiz questions, primary topic Networking. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "net-01",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "more",
      "support": "more"
    },
    "q": "A user types a hostname into a browser. No cache holds the answer. In what order does a recursive resolver query DNS servers?",
    "o": [
      "Root server, then TLD server, then authoritative server",
      "Authoritative server, then TLD server, then root server",
      "TLD server, then root server, then authoritative server",
      "Root server, then authoritative server, then TLD server"
    ],
    "a": [
      0
    ],
    "e": "DNS is a tree that the resolver walks from the top. A root server refers it to the TLD servers (for example .com), and a TLD server refers it to the domain's authoritative name servers, which hold the record; each server only knows the next step down.",
    "w": [
      "",
      "Nothing tells the resolver where the authoritative servers are until the TLD server names them, so they come last.",
      "The resolver learns where the .com servers are from a root server, so the root comes first.",
      "A root server knows only the TLD servers; the TLD server is the one that names the domain's authoritative servers."
    ],
    "s": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/welcome-dns-service.html",
    "from": [
      "aws-support-prep:net-01"
    ]
  },
  {
    "id": "net-25",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less",
      "support": "less"
    },
    "q": "`www.example.com` points to a dualstack Application Load Balancer, which has both IPv4 and IPv6 addresses. `dig A www.example.com` returns addresses, but `dig AAAA www.example.com` returns none. The hosted zone has one alias A record for the name. What is missing?",
    "o": [
      "An alias record of type AAAA for `www.example.com` that points to the load balancer",
      "A second A record that holds the load balancer's IPv6 address",
      "A shorter TTL on the existing alias A record",
      "A security group rule that allows HTTPS from IPv6 addresses (`::/0`)"
    ],
    "a": [
      0
    ],
    "e": "Each DNS query asks for one record type: A for an IPv4 address, AAAA for an IPv6 address. Route 53 answers an alias record only for the type it was created with, so a dualstack load balancer needs an alias A record and an alias AAAA record.",
    "w": [
      "",
      "An A record can only hold an IPv4 address; IPv6 addresses go in AAAA records, and this query asks for AAAA.",
      "You can't set a TTL on an alias record that points to an AWS resource: Route 53 uses the resource's own TTL. And a TTL only sets how long answers are cached; no TTL makes an A record answer a query for AAAA.",
      "IPv6 clients will need that rule once they get an address, but DNS returns none, so they never try to connect."
    ],
    "s": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html",
    "from": [
      "aws-support-prep:net-25"
    ]
  },
  {
    "id": "net-26",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less",
      "support": "less"
    },
    "q": "A customer wants `example.com`, the zone apex, to point to their Application Load Balancer. Route 53 rejects the CNAME record they try to create there. What should they create instead?",
    "o": [
      "An alias A record for `example.com` that points to the load balancer",
      "An A record that holds one of the load balancer's current IP addresses",
      "An NS record for `example.com` that names the load balancer",
      "The same CNAME record with a shorter TTL"
    ],
    "a": [
      0
    ],
    "e": "A CNAME must be the only record at its name, and the zone apex always holds the zone's NS and SOA records, so DNS forbids a CNAME there. A Route 53 alias record can sit at the apex: Route 53 answers it with the load balancer's current addresses and follows them when they change.",
    "w": [
      "",
      "Load balancer addresses change over time; a fixed A record breaks when they do, while an alias follows the changes.",
      "NS records say which servers answer DNS queries for a zone; they never give the address of a website or load balancer.",
      "No CNAME is allowed at the apex whatever its TTL, because the zone's NS and SOA records already sit there."
    ],
    "s": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html",
    "from": [
      "aws-support-prep:net-26"
    ]
  },
  {
    "id": "net-04",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "more",
      "support": "more"
    },
    "q": "A customer changed an A record 10 minutes ago. Some users still reach the old IP address. The record TTL is 3600. What is the most likely cause?",
    "o": [
      "The authoritative server rejected the change",
      "Resolvers still hold the old answer in cache until the TTL of 3600 seconds expires",
      "The registrar lists name servers that do not match the hosted zone",
      "DNS changes always take 48 hours"
    ],
    "a": [
      1
    ],
    "e": "Resolvers cache each answer for the record's TTL. A resolver that cached the old address just before the change can keep returning it for up to 3600 seconds, one hour; lowering the TTL now does not help, because the old TTL already applies.",
    "w": [
      "A rejected change would leave every user on the old address; users already reaching the new one show the change is live.",
      "",
      "Then nobody would see the new address, because resolvers would never ask the hosted zone; here some users already do.",
      "Record changes follow the record's TTL; 48 hours is a common TTL for the name servers a registrar lists, not for records."
    ],
    "s": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html",
    "from": [
      "aws-support-prep:net-04"
    ]
  },
  {
    "id": "net-27",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less",
      "support": "less"
    },
    "q": "A customer moved DNS for `example.com` to Route 53 by creating a hosted zone with records for their new server. A week later every user still reaches the old server, and `dig NS example.com` lists the old DNS provider's name servers. What is the fix?",
    "o": [
      "Enter the hosted zone's four name servers at the domain registrar",
      "Lower the TTL of the records in the hosted zone to 60 seconds",
      "Wait a few more days until the cached name servers expire",
      "Allow UDP and TCP port 53 in the security group of the new web server"
    ],
    "a": [
      0
    ],
    "e": "Resolvers find a domain's records through the name servers that the registrar lists for it, which is the NS delegation. While those still belong to the old DNS service, no resolver ever asks the Route 53 hosted zone, so its records have no effect, whatever their TTL.",
    "w": [
      "",
      "The hosted zone is never queried while the registrar points elsewhere, so the TTL of its records changes nothing.",
      "Name server caches last up to two days; after a week, the delegation itself is still wrong, and waiting will not fix it.",
      "The web server never answers DNS queries; Route 53 does, and it is never asked while the old name servers are listed."
    ],
    "s": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html",
    "from": [
      "aws-support-prep:net-27"
    ]
  },
  {
    "id": "net-05",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "more",
      "support": "more"
    },
    "q": "What is the correct order of the TCP three-way handshake?",
    "o": [
      "SYN, ACK, SYN-ACK",
      "SYN, SYN-ACK, ACK",
      "ACK, SYN, SYN-ACK",
      "SYN, SYN, ACK"
    ],
    "a": [
      1
    ],
    "e": "The client's SYN asks to open a connection, the server's SYN-ACK accepts and sends its own SYN, and the client's ACK confirms it. Only then does data flow; for HTTPS, the first data is the TLS handshake.",
    "w": [
      "The server's SYN-ACK answers the client's SYN, so it comes second; the client's ACK confirms it last.",
      "",
      "There is nothing to acknowledge before the first SYN, so a connection never starts with ACK.",
      "The server sends its own SYN and its acknowledgement of the client's SYN together, as one SYN-ACK."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc9293",
    "from": [
      "aws-support-prep:net-05"
    ]
  },
  {
    "id": "net-06",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less",
      "support": "more"
    },
    "q": "Which statement about TCP and UDP is correct?",
    "o": [
      "UDP guarantees ordered delivery, TCP does not",
      "TCP retransmits lost segments, UDP does not",
      "Both TCP and UDP start with a three-way handshake",
      "TCP uses port numbers, UDP addresses just the host"
    ],
    "a": [
      1
    ],
    "e": "TCP is connection-oriented: it sets up a connection with a handshake, delivers data in order, and resends what is lost. UDP is connectionless: it sends independent datagrams with no handshake and no delivery guarantee, which suits small, fast exchanges such as DNS queries, where the client simply asks again.",
    "w": [
      "It is the other way round: TCP delivers data in order, while UDP may deliver datagrams out of order or not at all.",
      "",
      "Only TCP has a handshake; UDP just sends each datagram, which is why it starts faster.",
      "Both use port numbers: a DNS server, for example, listens on UDP port 53 and on TCP port 53."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc1122",
    "from": [
      "aws-support-prep:net-06"
    ]
  },
  {
    "id": "net-28",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less",
      "support": "less"
    },
    "q": "A team runs its own DNS server on an EC2 instance. The service is running, and the security group allows inbound TCP port 53 from the VPC. Lookups from other instances time out. What is missing?",
    "o": [
      "An inbound rule for UDP port 53, because ordinary DNS queries travel over UDP",
      "An outbound rule for UDP port 53, so that the answers can leave",
      "An inbound rule for ICMP, which DNS uses to send its queries",
      "A shorter TTL on the records the server holds"
    ],
    "a": [
      0
    ],
    "e": "DNS uses port 53 over both transport protocols: ordinary queries go over UDP, and TCP is used mainly when an answer is too large for UDP. A rule for TCP 53 alone drops the UDP queries, so clients wait and time out; the AWS rules for a DNS server allow both.",
    "w": [
      "",
      "Security groups are stateful, so answers to allowed queries leave without an outbound rule; the queries themselves are dropped.",
      "DNS queries are UDP or TCP messages to port 53; ICMP carries ping and error reports, not DNS.",
      "TTL controls how long answers are cached; these queries never reach the server, so no answer comes back at all."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-rules-reference.html#sg-rules-dns",
    "from": [
      "aws-support-prep:net-28"
    ]
  },
  {
    "id": "net-07",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "more",
      "support": "more"
    },
    "q": "A client runs `curl` against a server and gets \"Connection refused\" right away. What does this usually mean?",
    "o": [
      "The port is open, but a firewall silently dropped the packets",
      "The host is up, but nothing listens on that port",
      "The host is up, but DNS could not resolve its name",
      "The TLS certificate has expired, so curl closed the connection"
    ],
    "a": [
      1
    ],
    "e": "\"Connection refused\" means the SYN reached the host and the host answered at once with a reset (RST), usually because no process listens on that port, or because a host firewall rejects rather than drops. Check that the service runs and listens on the expected port and address, for example with `ss -tlnp`.",
    "w": [
      "A silent drop sends nothing back, so the client waits and reports a timeout, not an immediate refusal.",
      "",
      "A name that does not resolve stops curl before any connection attempt, with \"Could not resolve host\".",
      "Certificates are checked in the TLS handshake, after the TCP connection opens; a refused connection never opened."
    ],
    "s": "https://man7.org/linux/man-pages/man2/connect.2.html",
    "from": [
      "aws-support-prep:net-07"
    ]
  },
  {
    "id": "net-08",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "more",
      "support": "more"
    },
    "q": "A client gets \"Connection timed out\" when it connects to port 443 on an EC2 instance. Which cause fits best?",
    "o": [
      "The web server process took the request and returned HTTP 500",
      "The security group or a network ACL drops the packets",
      "The instance sent a TLS certificate for the wrong host name",
      "The web server is not running, and the host sent a TCP reset"
    ],
    "a": [
      1
    ],
    "e": "A timeout means no answer of any kind came back, so the packets were dropped on the way, most often by a security group, a network ACL, a missing route, or a host firewall. A stopped web server on a reachable host would answer with a reset, which the client reports as \"Connection refused\".",
    "w": [
      "An HTTP 500 is a reply, which needs an open connection; a timeout means nothing came back at all.",
      "",
      "A certificate problem shows as a TLS error after the connection opens, not as a timeout before it.",
      "A reset reaches the client at once, and the client reports \"Connection refused\", not a timeout."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html",
    "from": [
      "aws-support-prep:net-08"
    ]
  },
  {
    "id": "net-17",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "more",
      "support": "more"
    },
    "q": "A customer says \"the website is down\". `ping` to the server works. `curl -v https://site` hangs at \"Trying 203.0.113.10:443...\". What have you learned?",
    "o": [
      "DNS is broken and `curl` cannot find the server",
      "The host answers ICMP, but TCP port 443 is filtered",
      "The TLS certificate is not valid, so the connection cannot open",
      "The application is up, but it answers with a 500 error"
    ],
    "a": [
      1
    ],
    "e": "`ping` uses ICMP, so it proves nothing about TCP port 443. curl stuck at \"Trying\" has sent its SYN and heard nothing back, so something drops traffic to 443. A TLS or HTTP error could only appear after the connection opens. Next, check the rules for port 443 in the security group, the network ACL, and the host firewall.",
    "w": [
      "curl already shows the IP address it is trying, so the name resolved; DNS has done its part.",
      "",
      "The certificate is checked only after the TCP connection opens; curl is still waiting for that connection.",
      "A 500 is an HTTP reply, which needs an open connection; curl never got past connecting."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html",
    "from": [
      "aws-support-prep:net-17"
    ]
  },
  {
    "id": "net-29",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less",
      "support": "less"
    },
    "q": "Clients time out connecting to port 443 on a Linux instance. `tcpdump` on the instance shows each client SYN arriving, and nothing sent back. Where are the packets dropped?",
    "o": [
      "In a firewall inside the instance, such as `iptables` or `firewalld`",
      "In the security group or network ACL in front of the instance",
      "Nowhere: no process listens on port 443",
      "In the TLS layer, because the certificate has expired"
    ],
    "a": [
      0
    ],
    "e": "A SYN should get a SYN-ACK back, or a reset (RST) if no process listens. Security groups and network ACLs filter before traffic reaches the instance, so a SYN that tcpdump sees has passed them; if the instance then sends nothing at all, its own operating system is discarding the packet, most often through a host firewall rule.",
    "w": [
      "",
      "Both filter outside the instance, so a SYN they block never arrives and never appears in a capture on the instance.",
      "With nothing listening, the instance answers the SYN at once with a reset, and clients see \"Connection refused\", not a timeout.",
      "TLS starts only after the TCP handshake completes; here even the first SYN gets no reply."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html",
    "from": [
      "aws-support-prep:net-29"
    ]
  },
  {
    "id": "net-30",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A customer cannot connect to a new Windows instance with Remote Desktop: the client times out. The security group allows inbound TCP port 22 from the customer's IP address. What should they change?",
    "o": [
      "Add an inbound rule for TCP port 3389 from the customer's IP address",
      "Add an outbound rule for TCP port 3389",
      "Set the key pair file's permissions to `400`",
      "Add an inbound ICMP rule so that the instance answers `ping`"
    ],
    "a": [
      0
    ],
    "e": "Remote Desktop (RDP) listens on TCP port 3389, while port 22 is SSH, the usual login for Linux. Packets to 3389 are dropped, which the client sees as a timeout, so the fix is an inbound rule for 3389, limited to the customer's address.",
    "w": [
      "",
      "Security groups are stateful, so replies to an allowed inbound connection go out without an outbound rule; the inbound packets are the problem.",
      "Key file permissions matter to an SSH client on Linux or macOS; here no connection opens at all, so credentials never come into it.",
      "An ICMP rule only lets `ping` through; Remote Desktop still needs TCP port 3389."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-rules-reference.html#sg-rules-local-access",
    "from": [
      "aws-support-prep:net-30"
    ]
  },
  {
    "id": "net-31",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "more",
      "support": "more"
    },
    "q": "`curl https://shop.example.com` fails with `SSL certificate problem: certificate has expired`. Which steps of the request worked?",
    "o": [
      "DNS and the TCP handshake worked; TLS failed, so no HTTP request was sent",
      "DNS worked; the TCP handshake failed",
      "DNS, TCP and TLS worked; the server answered with an HTTP error",
      "Everything but TLS worked, and curl sent the request unencrypted instead"
    ],
    "a": [
      0
    ],
    "e": "Opening an HTTPS URL runs four steps in order: DNS turns the name into an address, TCP opens a connection to port 443, TLS checks the certificate and sets up encryption, and only then does HTTP send the request. The server sends its certificate over the open TCP connection, so a certificate error means DNS and TCP worked and no request was sent.",
    "w": [
      "",
      "The certificate arrives over the TCP connection, so curl could not judge it unless the TCP handshake had completed.",
      "HTTP is sent only after TLS succeeds; a certificate error stops curl before any request leaves.",
      "Clients never fall back to plain HTTP when TLS fails; curl stops, and nothing is sent."
    ],
    "s": "https://curl.se/docs/manpage.html#-k",
    "from": [
      "aws-support-prep:net-31"
    ]
  },
  {
    "id": "net-19",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "more",
      "support": "more"
    },
    "q": "A browser shows a certificate warning for `https://example.com`, while `https://www.example.com` on the same load balancer loads fine. The certificate has not expired. Which cause is most likely?",
    "o": [
      "The certificate lists `www.example.com` but not `example.com` among its names",
      "The certificate chain does not lead to a trusted authority",
      "The alias record for `example.com` has a long TTL",
      "The security group blocks HTTPS for `example.com`"
    ],
    "a": [
      0
    ],
    "e": "In the TLS handshake the browser checks that the certificate is in date, chains to a trusted authority, and lists the exact name it asked for among its subject alternative names. A certificate for `www.example.com` does not cover `example.com`, so the fix is a certificate that lists both names.",
    "w": [
      "",
      "A broken chain would make both names warn; a warning for only one name points to the names on the certificate.",
      "An alias record that points to a load balancer has no TTL you can set: Route 53 uses the load balancer's own TTL. And DNS only finds the server; the warning comes later, when the browser compares the name it asked for with the certificate.",
      "A blocked port gives a timeout before any certificate is shown; a name warning means TLS got far enough to present one."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html#https-cert-invalid",
    "from": [
      "aws-support-prep:net-19"
    ]
  },
  {
    "id": "net-32",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less",
      "support": "less"
    },
    "q": "A customer switched their Application Load Balancer's HTTPS listener to a security policy that allows only TLS 1.2 and 1.3. Browsers still work, but a payment terminal that has not been updated for years now fails, and `ClientTLSNegotiationErrorCount` rises. What happened?",
    "o": [
      "The terminal supports only TLS versions before 1.2",
      "The TLS certificate no longer lists the name the terminal connects to",
      "The security group stopped allowing port 443 from the terminal",
      "The targets started to answer the terminal with HTTP 502"
    ],
    "a": [
      0
    ],
    "e": "In the TLS handshake, which runs after the TCP handshake and before any HTTP, client and server must agree on a protocol version and a cipher. A policy that allows only TLS 1.2 and 1.3 leaves nothing in common with a client that speaks only TLS 1.0 or 1.1; update the client, or choose a policy that still allows its version.",
    "w": [
      "",
      "The certificate did not change, and browsers using the same name accept it; the failures began with the policy change.",
      "A blocked port would make the TCP connection time out; a TLS negotiation error means TCP connected and the handshake then failed.",
      "A 502 is an HTTP response, which needs a finished TLS handshake; this client never gets that far."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html",
    "from": [
      "aws-support-prep:net-32"
    ]
  },
  {
    "id": "net-13",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "more",
      "support": "more"
    },
    "q": "A customer reports HTTP 403 from an API. Their token is valid, and the same request sent without a token gets 401 instead. What does the 403 mean?",
    "o": [
      "The token is missing or invalid, so the user must sign in again",
      "The server knows who is calling, but the caller is not allowed to do this",
      "The resource does not exist at that URL",
      "The server behind the API failed while handling the request"
    ],
    "a": [
      1
    ],
    "e": "401 is about authentication: the server could not tell who is calling, and valid credentials would fix it. 403 is about authorization: the caller is known but lacks permission, so the fix is in the permissions, for example an IAM policy with no allow or with an explicit deny.",
    "w": [
      "That is 401, an authentication failure; here the token is valid, so the server already knows who is calling.",
      "",
      "That is 404 Not Found; a 403 says the server understood the request and refuses it.",
      "Server-side failures return 5xx codes; a 4xx code points at the request or the caller's permissions."
    ],
    "s": "https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/403",
    "from": [
      "aws-support-prep:net-13"
    ]
  },
  {
    "id": "net-33",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "more",
      "support": "more"
    },
    "q": "A customer's client retries every failed API call. Which two responses are worth retrying with backoff, because the same request can succeed later? (Select 2)",
    "o": [
      "429 Too Many Requests",
      "503 Service Unavailable",
      "400 Bad Request",
      "403 Forbidden"
    ],
    "a": [
      0,
      1
    ],
    "e": "Retry only what can succeed unchanged: 429 means the caller is throttled and 503 means the server is briefly overloaded or unavailable, so both clear when the load drops; retry them with exponential backoff and jitter. 400 and 403 come from the request or its permissions, so they fail the same way until someone fixes the request or the policy.",
    "w": [
      "",
      "",
      "A malformed request fails the same way on every attempt; fix the request instead of retrying it.",
      "A missing permission does not fix itself; retrying repeats the denial until the policy changes."
    ],
    "s": "https://docs.aws.amazon.com/sdkref/latest/guide/feature-retry-behavior.html",
    "from": [
      "aws-support-prep:net-33"
    ]
  },
  {
    "id": "net-34",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "more",
      "support": "more"
    },
    "q": "Users get HTTP 500 errors from a site behind an Application Load Balancer. In CloudWatch, `HTTPCode_Target_5XX_Count` rises with the errors, while `HTTPCode_ELB_5XX_Count` stays at zero. Where should you look first?",
    "o": [
      "At the application on the targets: it returned the 500",
      "At the load balancer: it could not reach a healthy target",
      "At the client: a 500 means the request was malformed",
      "At the security groups: they keep the load balancer from the targets"
    ],
    "a": [
      0
    ],
    "e": "An Application Load Balancer counts the 5xx codes it creates itself, such as 502, 503 and 504, in `HTTPCode_ELB_5XX_Count`, and the 5xx codes its targets return in `HTTPCode_Target_5XX_Count`. Only the target count rises here, so the application produced the 500 errors: read its logs for the failing requests.",
    "w": [
      "",
      "Errors the load balancer creates itself, such as 503 when it has no target to send to, are counted in `HTTPCode_ELB_5XX_Count`, which stays at zero.",
      "A malformed request gets a 4xx code such as 400; a 5xx code reports a failure on the server side.",
      "If traffic were blocked, targets could not answer, and the load balancer would return its own 504, counted in `HTTPCode_ELB_5XX_Count`."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html",
    "from": [
      "aws-support-prep:net-34"
    ]
  },
  {
    "id": "net-16",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less",
      "support": "more"
    },
    "q": "Users in one branch office say a website is slow, while other offices are fine. Which tool shows each router hop on the path from that office and where the delay or loss begins?",
    "o": [
      "`ping example.com`",
      "`traceroute example.com`",
      "`dig +trace example.com`",
      "`curl -v https://example.com`"
    ],
    "a": [
      1
    ],
    "e": "`traceroute` sends probes with a rising TTL, the hop counter in each IP packet, so each router on the path answers in turn. It measures the round-trip time to each one, and prints `*` when no answer comes in time; `mtr` repeats this continuously and adds loss for each hop. The hop where delay or loss starts and persists to the end is where to look.",
    "w": [
      "`ping` measures delay and loss to the destination as a whole. It cannot show which hop adds them.",
      "",
      "`dig +trace` follows the DNS delegation from the root servers down. It shows nothing about the routers between the office and the site.",
      "`curl -v` shows the connection and HTTP exchange from one end. It cannot point at a hop on the path."
    ],
    "s": "https://man7.org/linux/man-pages/man8/traceroute.8.html",
    "from": [
      "aws-support-prep:net-16"
    ]
  },
  {
    "id": "net-21",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less",
      "support": "less"
    },
    "q": "Which two tools capture or display raw packets so you can see a TCP handshake fail? (Select 2)",
    "o": [
      "`tcpdump`",
      "Wireshark",
      "`traceroute`",
      "`curl -v`"
    ],
    "a": [
      0,
      1
    ],
    "e": "Packet capture tools record every packet on an interface, including TCP flags such as SYN, SYN-ACK and RST, so you can see which side stops answering. `tcpdump` captures on the command line, often on a server, and Wireshark shows a capture in a graphical view.",
    "w": [
      "",
      "",
      "`traceroute` shows the routers on the path to a host; it does not record the packets of a connection.",
      "`curl -v` prints what curl itself sends and receives at the TLS and HTTP level; it does not show TCP packets."
    ],
    "s": "https://www.tcpdump.org/manpages/tcpdump.1.html",
    "from": [
      "aws-support-prep:net-21"
    ]
  },
  {
    "id": "net-35",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less",
      "support": "less"
    },
    "q": "Users reach a website from the internet, yet the web server's access log shows every request coming from `10.0.3.17`. Which explanation fits?",
    "o": [
      "The address belongs to a load balancer inside the VPC",
      "The users share one public NAT address, and `10.0.3.17` is that address",
      "The VPC's NAT gateway replaces the users' addresses on the way in",
      "The security group rewrites client addresses as it filters them"
    ],
    "a": [
      0
    ],
    "e": "10.0.0.0/8, 172.16.0.0/12 (172.16 to 172.31) and 192.168.0.0/16 are private ranges that are never routed on the internet, so `10.0.3.17` must belong to something inside the VPC. A load balancer opens its own connection to the target, so the server sees the load balancer's address, and the client's address travels in the `X-Forwarded-For` header.",
    "w": [
      "",
      "10.0.0.0/8 is a private range that never appears as a source on the internet, so it cannot be a public NAT address.",
      "A NAT gateway carries connections that private instances start outward; incoming user requests never pass through it.",
      "Security groups only allow or drop traffic; they never change the addresses in a packet."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/x-forwarded-headers.html",
    "from": [
      "aws-support-prep:net-35"
    ]
  },
  {
    "id": "net-36",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "more",
      "support": "more"
    },
    "q": "A database's security group allows inbound TCP 3306 from `10.0.1.0/24`. An application server at `10.0.1.20` connects to the MySQL database, but one at `10.0.2.15` times out. Why?",
    "o": [
      "A /24 fixes the first three numbers, so the rule covers only `10.0.1.0` to `10.0.1.255`, and `10.0.2.15` is outside it",
      "A /24 covers `10.0.0.0` to `10.0.255.255`, so `10.0.2.15` is allowed and the problem lies elsewhere",
      "MySQL listens on port 5432, so the rule names the wrong port",
      "A security group rule can only allow addresses in the database's own subnet"
    ],
    "a": [
      0
    ],
    "e": "The number after the slash counts the fixed leading bits: a /24 fixes the first three numbers of the address and covers 256 addresses, and a /16 fixes two and covers 65,536. So `10.0.1.0/24` ends at 10.0.1.255; add the second subnet's range, or better, allow the application servers' security group as the source.",
    "w": [
      "",
      "That is a /16, which fixes only the first two numbers; a /24 fixes three, so no 10.0.2.x address is inside it.",
      "MySQL uses 3306 and PostgreSQL 5432; the server at 10.0.1.20 already connects through this same 3306 rule.",
      "A rule can allow any address range or security group, in any subnet; this rule's range just does not include 10.0.2.15."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html",
    "from": [
      "aws-support-prep:net-36"
    ]
  },
  {
    "id": "net-37",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An office laptop shows the IPv4 address `169.254.37.12` and cannot reach anything, while other laptops on the same network work. What happened?",
    "o": [
      "No DHCP server answered its requests, so it gave itself a link-local address",
      "The DHCP server gave it a private address, so the problem lies elsewhere",
      "Its DNS server is down, so it could not look up an address",
      "The default gateway is down"
    ],
    "a": [
      0
    ],
    "e": "DHCP gives a host its address in four messages: the client broadcasts Discover, a server answers with Offer, the client sends Request, and the server confirms with Acknowledge. When no Offer arrives, Windows and macOS give themselves an address in 169.254.0.0/16, which works only on the local link, so check the DHCP server and the path to it.",
    "w": [
      "",
      "DHCP servers do not hand out 169.254.x.x addresses; that range is what a laptop gives itself when no DHCP server answers.",
      "DNS turns names into addresses; it plays no part in giving the laptop its own IP address.",
      "Other laptops on the same network work, so the gateway is up; the 169.254 address shows this laptop never got a DHCP lease."
    ],
    "s": "https://learn.microsoft.com/en-us/windows-server/troubleshoot/how-to-use-automatic-tcpip-addressing-without-a-dh",
    "from": [
      "aws-support-prep:net-37"
    ]
  },
  {
    "id": "net-38",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less",
      "support": "more"
    },
    "q": "A customer wants requests for `/api/*` to go to one group of servers and requests for `/images/*` to another. Which component can do this, and why?",
    "o": [
      "An Application Load Balancer, because it works at layer 7 and reads the path",
      "A Network Load Balancer, because it works at layer 4 and routes by port",
      "A route table, because it works at layer 3 and routes by destination IP address",
      "A security group, because it works at layer 7 and filters by URL"
    ],
    "a": [
      0
    ],
    "e": "The OSI layer a device works at decides what it can see. A layer 7 device such as an Application Load Balancer reads the HTTP request, including its path and headers; a layer 4 device sees only IP addresses and TCP or UDP ports, and a layer 3 router sees only IP addresses.",
    "w": [
      "",
      "Layer 4 sees addresses and ports only; the URL path travels inside the HTTP request, which a Network Load Balancer does not read.",
      "A route table picks the next hop by destination IP address; it never sees a URL.",
      "Security groups filter by protocol, port and source address; they cannot see a URL path."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/introduction.html",
    "from": [
      "aws-support-prep:net-38"
    ]
  },
  {
    "id": "net-39",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less",
      "support": "more"
    },
    "q": "A web server's security group allows inbound HTTPS from anywhere, and someone has deleted all of its outbound rules. Do clients still get responses?",
    "o": [
      "Yes: a security group is stateful, so replies to allowed traffic may go out",
      "No: replies go to ephemeral ports (1024 to 65535), so they need an outbound rule",
      "No: the security group needs an outbound rule for TCP port 443",
      "Yes, but only for clients inside the VPC, which use the local route"
    ],
    "a": [
      0
    ],
    "e": "A security group is stateful: it tracks each allowed connection and lets its replies through whatever the rules in the other direction say. A network ACL is stateless and checks each packet on its own, so it is the one that needs an outbound rule for the clients' ephemeral ports.",
    "w": [
      "",
      "That is how a network ACL behaves, because it is stateless; a security group tracks the connection and lets the reply out.",
      "Replies go to the client's ephemeral port, not to 443, and a stateful security group lets them out anyway.",
      "Connection tracking works the same for every allowed source; where the client sits makes no difference."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-security-groups.html",
    "from": [
      "aws-support-prep:net-39"
    ]
  },
  {
    "id": "net-40",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less",
      "support": "less"
    },
    "q": "A customer moved their web servers into a private subnet that reaches the internet through a NAT gateway. Users who browse to the NAT gateway's Elastic IP address get no response. Why, and what should they use instead?",
    "o": [
      "The NAT gateway accepts no inbound connections. Use an internet-facing load balancer",
      "The NAT gateway's security group does not allow inbound HTTPS. Add a rule for port 443",
      "The NAT gateway has port forwarding turned off. Use a forwarding rule for port 443",
      "The NAT gateway sits in the wrong subnet. Use a second one in the servers' private subnet"
    ],
    "a": [
      0
    ],
    "e": "A NAT gateway rewrites the source address of connections that private instances start and maps the replies back. A connection that starts outside matches nothing, so it is dropped. To serve users, use an entry point that accepts inbound connections, such as an internet-facing load balancer in public subnets, which reaches the servers by their private addresses.",
    "w": [
      "",
      "A NAT gateway cannot have a security group at all, and no rule could make it accept connections that start outside.",
      "NAT gateways offer no port forwarding: connections through them must always start from inside the VPC.",
      "A zonal public NAT gateway sits in a public subnet, and a regional one needs no subnet at all; wherever it sits, it never accepts connections that start outside."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-gateway.html",
    "from": [
      "aws-support-prep:net-40"
    ]
  },
  {
    "id": "net-41",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A laptop that has no IP address yet sends its first DHCP message. Which source and destination IP addresses does that packet carry?",
    "o": [
      "From 0.0.0.0 to 255.255.255.255",
      "From 169.254.1.1 to the DHCP server's address",
      "From the router's address to 255.255.255.255",
      "From 127.0.0.1 to the router's address"
    ],
    "a": [
      0
    ],
    "e": "The laptop has no address and does not know where the DHCP server is. So it sends from 0.0.0.0, which means \"no address yet\", to 255.255.255.255, the broadcast for the local network. The message is UDP to port 67, the server's port, and the server answers to port 68.",
    "w": [
      "",
      "A 169.254 address is what the laptop gives itself after no server answered, not what it uses for its first question. And it does not know the server's address yet.",
      "The router's address belongs to the router. A laptop never sends with another device's address as its own.",
      "127.0.0.1 never leaves the machine, so no DHCP server could hear it."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc2131.html",
    "from": [
      "question-bank-2026-12-23:net-41"
    ]
  },
  {
    "id": "net-42",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A Windows user says they have no internet. Which command shows, in one output, the IP address, the default gateway, the DNS servers and whether the address came from DHCP?",
    "o": [
      "`ipconfig /all`",
      "`ipconfig /flushdns`",
      "`ping 8.8.8.8`",
      "`tracert example.com`"
    ],
    "a": [
      0
    ],
    "e": "`ipconfig` without options shows the address, the mask and the gateway of each adapter. With `/all` it shows the full setup: the DHCP server, the lease, the DNS servers and the hardware address too. An address that starts with 169.254 there means that no DHCP server answered.",
    "w": [
      "",
      "`/flushdns` empties the saved DNS answers. It changes something and shows no settings.",
      "A ping tests whether one address answers. It shows none of the laptop's own settings.",
      "`tracert` lists the routers on the way to a target. It does not show the laptop's settings."
    ],
    "s": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig",
    "from": [
      "question-bank-2026-12-23:net-42"
    ]
  },
  {
    "id": "net-43",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less",
      "support": "more"
    },
    "q": "During a traceroute, a probe's TTL reaches zero at the third router. What does that router send back, which gives traceroute its third line?",
    "o": [
      "An ICMP Time Exceeded message",
      "An ICMP Echo Reply",
      "A TCP reset",
      "An ICMP Port Unreachable message"
    ],
    "a": [
      0
    ],
    "e": "Each router lowers the TTL by one. A router that brings it to zero drops the packet and reports back with ICMP Time Exceeded, so its address appears as one line. traceroute raises the TTL by one for each step. On Linux, the target itself answers with Port Unreachable, because the probes go to unlikely UDP ports, and that ends the trace.",
    "w": [
      "",
      "An Echo Reply is the answer to a ping. With Windows `tracert`, only the target sends it, not the routers on the way.",
      "A router that drops a packet for its TTL does not answer for the target's port. A reset comes from the target, with `traceroute -T`.",
      "Port Unreachable comes from the target at the end of the trace, not from a router in the middle."
    ],
    "s": "https://man7.org/linux/man-pages/man8/traceroute.8.html",
    "from": [
      "question-bank-2026-12-23:net-43"
    ]
  },
  {
    "id": "net-44",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A PC with the address 10.0.1.20/24 pings 10.0.2.30. Which MAC address does the PC write as the destination of the frame that carries the ping?",
    "o": [
      "The MAC address of its default gateway, the router",
      "The MAC address of 10.0.2.30",
      "The broadcast address ff:ff:ff:ff:ff:ff",
      "No MAC address, because ping works at the IP layer"
    ],
    "a": [
      0
    ],
    "e": "10.0.2.30 is not in the PC's own /24, so the PC hands the packet to its router. It uses ARP to learn the router's MAC address and puts that on the frame. The IP destination stays 10.0.2.30. Each router on the way writes new MAC addresses for the next link, and the last one uses ARP for the target.",
    "w": [
      "",
      "The PC cannot learn that address with ARP, because ARP works only inside its own network, and the target is in another one.",
      "Broadcast is used for the ARP question, not for the ping itself.",
      "Every IP packet on Ethernet travels inside a frame, and the frame needs a destination MAC address."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc1122.html",
    "from": [
      "question-bank-2026-12-23:net-44"
    ]
  },
  {
    "id": "net-45",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "devops": "less",
      "support": "more"
    },
    "q": "A team builds a live video call feature. Which transport fits the audio and video best, and why?",
    "o": [
      "UDP, because a late packet is useless and waiting for a resend would freeze the picture",
      "TCP, because every frame of the call must arrive",
      "UDP, because it encrypts the media and TCP does not",
      "TCP, because it has less overhead than UDP"
    ],
    "a": [
      0
    ],
    "e": "Live media usually runs as RTP on top of UDP. A small loss shows as a short glitch, while TCP would hold all later data until the lost piece arrives again, which a person hears as a freeze. Recorded video is different: players fetch it in pieces over HTTP, so it rides on TCP or QUIC.",
    "w": [
      "",
      "For a live call, a frame that arrives late is worth nothing. Waiting for it delays every frame after it.",
      "UDP itself encrypts nothing. Encryption is added on top, with either transport.",
      "TCP has more overhead than UDP: a handshake, acknowledgements and resends."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc3550.html",
    "from": [
      "question-bank-2026-12-23:net-45"
    ]
  },
  {
    "id": "net-46",
    "t": "networking",
    "topics": [
      "networking"
    ],
    "roles": [
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "One user's Windows laptop drops off the Wi-Fi every few minutes. Colleagues in the same room on the same network have no trouble. Which first step fits best?",
    "o": [
      "Check that laptop's Wi-Fi adapter: its power saving setting and its driver",
      "Restart the office access point for everyone",
      "Ask the internet provider to check the line",
      "Change the DNS servers for the whole office"
    ],
    "a": [
      0
    ],
    "e": "The network works for everyone else, so start with what is different: this one device. Power saving can switch the Wi-Fi adapter off, and an old driver can drop the link. Microsoft's own list also suggests forgetting the network and joining again, and trying the other band, 2.4 or 5 GHz.",
    "w": [
      "",
      "The access point serves the colleagues well. Restarting it interrupts everyone and does not touch the laptop.",
      "The line is shared by the whole room, and the others have no trouble.",
      "DNS turns names into addresses. It does not make a laptop lose the Wi-Fi link."
    ],
    "s": "https://support.microsoft.com/en-us/windows/fix-wi-fi-connection-issues-in-windows-9424a1f7-6a3b-65a6-4d78-7f07eee84d2c",
    "from": [
      "question-bank-2026-12-23:net-46"
    ]
  }
]);

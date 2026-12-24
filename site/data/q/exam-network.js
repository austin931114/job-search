// Quick quiz questions from certification objectives, course topics and the questions that learners ask most, 2026-12-23.
// Networking: TCP, TLS, DNS, load balancers, NAT, HTTP caching and the troubleshooting method.
// All original wording. Each fact was checked on the page in s. The ranking behind the choice: research/59-exam-and-course-questions-2026-12-23.md
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "xnet-01",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "A copy to a server on another continent is slow. The receiver offers a window of 4 MB, but the sender never has more than 60 KB on the way, and packets get lost now and then. What holds the sender back?",
    "o": [
      "The MTU, which limits each packet to 1,500 bytes",
      "The port, which can carry one packet at a time",
      "The receive window, which is too small for the path",
      "The congestion window, which shrinks after losses"
    ],
    "a": [3],
    "e": "TCP keeps two limits and uses the smaller one. The receive window protects the receiver. The congestion window protects the network: it grows while answers come back, and it drops after a loss. On a long path it also takes long to grow again.",
    "w": [
      "The MTU limits one packet. It doesn't limit how many packets are on the way.",
      "A port is only a number in the header. TCP sends many packets before it waits for an answer.",
      "The receiver offers 4 MB, and the sender uses only 60 KB of it.",
      ""
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc5681.html",
    "from": ["exam-course-2026-12-23:xnet-01"]
  },
  {
    "id": "xnet-02",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "A web server listens on one port, 443. A colleague says: \"Then only one client at a time can use it.\" Why is that wrong?",
    "o": [
      "HTTPS runs over UDP, where clients can share a port",
      "A connection is known by both addresses and both ports",
      "The server moves each client to a new port of its own",
      "The load balancer gives each client a server of its own"
    ],
    "a": [1],
    "e": "TCP tells connections apart by four values: client address, client port, server address and server port. Two clients differ in at least one of them. What limits the number in practice is memory and open file descriptors, not the port number.",
    "w": [
      "HTTPS normally runs over TCP. Only HTTP/3 uses UDP, and that isn't why a port can be shared.",
      "",
      "The server's side stays 443 for every client. `ss -tn` shows it.",
      "One server handles thousands of clients, with or without a load balancer."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc9293.html",
    "from": ["exam-course-2026-12-23:xnet-02"]
  },
  {
    "id": "xnet-03",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "In the middle of a download, an app logs `Connection reset by peer`. What does this message tell you?",
    "o": [
      "No answer came back before the time limit was over",
      "Nothing listens on that port of the server",
      "The other side or a device between sent a reset",
      "The app itself closed the connection too early"
    ],
    "a": [2],
    "e": "A reset (RST) ends a connection at once, without the normal goodbye. Usual causes: the server process crashed or was restarted, or a proxy or firewall dropped a connection that was idle for too long. Look at the server's log for that second.",
    "w": [
      "That is `Connection timed out`.",
      "That is `Connection refused`, and it comes at the start, not in the middle of a download.",
      "",
      "Then the app would know. `By peer` means that the reset came in from the network."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc9293.html",
    "from": ["exam-course-2026-12-23:xnet-03"]
  },
  {
    "id": "xnet-04",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "You open `https://shop.example.com/cart?id=17` in a hotel. What can the owner of the Wi-Fi normally see?",
    "o": [
      "The server's IP address, and usually the host name",
      "The cookies, but not the text of the page",
      "Nothing at all, not even which site you visit",
      "The full address, with `/cart?id=17`, but not the page"
    ],
    "a": [0],
    "e": "TLS encrypts the whole HTTP request: path, headers, cookies and body. The host name usually shows in two places: in the DNS lookup, and at the start of the TLS handshake (SNI). Encrypted DNS and Encrypted Client Hello can hide it.",
    "w": [
      "",
      "Cookies are headers, and TLS encrypts all headers.",
      "Packets need a readable IP address, and the host name usually shows too.",
      "The path and the values after `?` travel inside the encrypted request."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc9849.html",
    "from": ["exam-course-2026-12-23:xnet-04"]
  },
  {
    "id": "xnet-05",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "An Application Load Balancer has an HTTPS listener. Its target group uses HTTP on port 80. An auditor asks whether the traffic is encrypted all the way to the servers. What is the right answer?",
    "o": [
      "Only if the servers have the same certificate as the listener",
      "Yes. The certificate on the listener covers the whole way",
      "Only up to the load balancer. It needs an HTTPS target group",
      "Yes. The load balancer hands the encrypted bytes through"
    ],
    "a": [2],
    "e": "An Application Load Balancer decrypts, reads the request, and opens its own connection to a server. For encryption on that part too, make a new target group with the protocol HTTPS, and put a certificate on the servers. It may be self-signed, because the load balancer doesn't check it.",
    "w": [
      "The servers may use another certificate. What counts is the protocol of the target group.",
      "The load balancer ends TLS and opens a second connection, here in plain HTTP.",
      "",
      "A Network Load Balancer with a TCP listener does that. An Application Load Balancer has to read the request."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-target-groups.html",
    "from": ["exam-course-2026-12-23:xnet-05"]
  },
  {
    "id": "xnet-06",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "less" },
    "q": "The company now sends its invoices through a new mail service. Many customers find them in the spam folder. Which DNS record do you check first?",
    "o": [
      "The TXT record with the SPF list of allowed senders",
      "The MX record, which names the servers that receive mail",
      "The A record, which holds the address of the website",
      "The CNAME record, which gives `www` a second name"
    ],
    "a": [0],
    "e": "SPF is a TXT record that lists the servers that may send mail for the domain. The new service has to be in it. Most services also give you DKIM records for a signature. Without them, receivers treat the mail as possibly forged.",
    "w": [
      "",
      "MX is for incoming mail. Here, outgoing mail is the problem.",
      "Receivers don't judge a mail by the address of the website.",
      "It belongs to the website and says nothing about mail."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc7208.html",
    "from": ["exam-course-2026-12-23:xnet-06"]
  },
  {
    "id": "xnet-07",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "By law, users in Germany must get the German version of a site. The site runs in Frankfurt and in Ireland, behind Route 53. Which routing policy fits?",
    "o": [
      "Weighted, with most of the weight on Frankfurt",
      "Geolocation, which goes by the user's place",
      "Failover, with Frankfurt as the primary Region",
      "Latency, which answers with the fastest Region"
    ],
    "a": [1],
    "e": "Geolocation routing picks the answer by country, continent or US state. Add a default record too, for users whose place Route 53 can't tell. Latency routing is about speed, and its answer can change.",
    "w": [
      "Weights split the traffic by chance, so some users in Germany get Ireland.",
      "",
      "That sends everybody to Frankfurt while it is healthy, and Germans to Ireland when it isn't.",
      "For some users in Germany, Ireland can be the faster one. The law asks for the place, not for speed."
    ],
    "s": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geo.html",
    "from": ["exam-course-2026-12-23:xnet-07"]
  },
  {
    "id": "xnet-08",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "less" },
    "q": "The name `api.example.com` leads to an internal server at 10.0.4.12. A public Route 53 health check of this name always says unhealthy, but the server answers inside the VPC. What do you change?",
    "o": [
      "Put the server behind an internal load balancer first",
      "Lower the TTL of the record, so that the check runs more often",
      "Use a private endpoint health check, which runs from the VPC",
      "Allow port 53 from anywhere in the server's security group"
    ],
    "a": [2],
    "e": "The ordinary checkers come from the internet and can't reach a private address. The private kind runs from a source that you create in your own VPC. The older way is a health check that follows a CloudWatch alarm on the server's state.",
    "w": [
      "Its addresses are private too, so the public check can't reach it either.",
      "A TTL says how long a DNS answer may be kept. The check has its own interval.",
      "",
      "The check opens the port of the app, not a DNS port, and it never gets to this server."
    ],
    "s": "https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-private-endpoints.html",
    "from": ["exam-course-2026-12-23:xnet-08"]
  },
  {
    "id": "xnet-09",
    "t": "netdeep",
    "topics": ["netdeep"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "A Network Load Balancer has 2 targets in zone A and 8 targets in zone B. All ten are healthy, but the two in zone A are overloaded. What explains it?",
    "o": [
      "Each zone gets half, because cross-zone balancing is off",
      "New clients always go to the zone that was added first",
      "The load balancer sends traffic to the least busy zone",
      "Targets in zone B are too new to take their full share"
    ],
    "a": [0],
    "e": "On a Network Load Balancer, cross-zone load balancing is off by default. Each zone shares its half among its own targets: 25 percent for each of the two, and 6.25 percent for each of the eight. Turn it on, or put the same number of targets in each zone.",
    "w": [
      "",
      "There is no such rule. DNS hands out the addresses of both zones.",
      "It doesn't know the load of the targets. It picks a target from the connection's addresses and ports.",
      "Slow start is a setting of target groups for Application Load Balancers, and it ends after minutes."
    ],
    "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html",
    "from": ["exam-course-2026-12-23:xnet-09"]
  },
  {
    "id": "xnet-10",
    "t": "networking",
    "topics": ["networking"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "Private subnets in three zones all use one zonal NAT gateway, in zone A. Zone A fails. What happens to the servers in zones B and C?",
    "o": [
      "They keep running, but lose their way to the internet",
      "They stop, because their subnets belong to zone A too",
      "Users can't reach them through the load balancer now",
      "Nothing changes, because a NAT gateway covers all zones"
    ],
    "a": [0],
    "e": "A zonal NAT gateway lives in one Availability Zone. Create one in each zone, and send each private subnet to the one in its own zone. A regional NAT gateway spreads over the zones by itself.",
    "w": [
      "",
      "A subnet lies in exactly one zone, here B or C.",
      "Traffic that comes in through a load balancer doesn't pass the NAT gateway.",
      "Only a regional NAT gateway does that. A zonal one fails with its zone."
    ],
    "s": "https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html",
    "from": ["exam-course-2026-12-23:xnet-10"]
  },
  {
    "id": "xnet-11",
    "t": "webbase",
    "topics": ["webbase"],
    "roles": ["support", "data-ai"],
    "imp": { "support": "less", "data-ai": "less" },
    "q": "A bank wants no copy of the account page to stay in the browser after the user signs out. Which header does the page need?",
    "o": [
      "`Cache-Control: private`",
      "`Cache-Control: no-cache`",
      "`Cache-Control: no-store`",
      "`Cache-Control: max-age=0`"
    ],
    "a": [2],
    "e": "`no-store` tells every cache, also the one in the browser, not to keep the answer. The name `no-cache` misleads: a copy may be kept, but it has to be checked with the server before each use.",
    "w": [
      "This keeps the answer out of shared caches, such as a CDN. The browser may keep it.",
      "The browser may keep the copy. It only has to ask the server before it uses it again.",
      "",
      "The copy is out of date at once, but it may still be kept."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc9111.html",
    "from": ["exam-course-2026-12-23:xnet-11"]
  },
  {
    "id": "xnet-12",
    "t": "networking",
    "topics": ["networking"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "From your laptop, `curl http://203.0.113.20` gets the page of an EC2 instance. `ping 203.0.113.20` gets no answer. What is the most likely reason?",
    "o": [
      "The server is down, and the page is an old copy",
      "The route table has no way back to your laptop",
      "The security group allows port 80, but not ICMP",
      "The instance has no public address of its own"
    ],
    "a": [2],
    "e": "Ping uses ICMP, not TCP. A security group lets in only what its rules name, so a server can work while ping gets nothing. Test the port that the app uses, for example with `curl` or `nc -vz`.",
    "w": [
      "`curl` doesn't keep copies. The server answered just now.",
      "Then the page wouldn't come either. Both answers take the same way back.",
      "",
      "The page came from that address, so it is reachable."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html",
    "from": ["exam-course-2026-12-23:xnet-12"]
  },
  {
    "id": "xnet-13",
    "t": "netdeep",
    "topics": ["netdeep", "websec"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "A web server stops answering new visitors. You count its connections by state and get this. What is going on?",
    "x": "$ ss -Htan | awk '{print $1}' | sort | uniq -c\n     38 ESTAB\n      4 LISTEN\n   9812 SYN-RECV",
    "o": [
      "The app forgets to close its finished connections",
      "The database is slow, so the requests are waiting",
      "Thousands of handshakes were never finished",
      "Many visitors are connected, as in a normal peak"
    ],
    "a": [2],
    "e": "`SYN-RECV` means: the server answered the first packet and waits for the last step of the handshake. So many of them, with few real connections, point to a SYN flood from forged addresses. SYN cookies let Linux answer without keeping an entry for each one.",
    "w": [
      "Those would pile up in `CLOSE-WAIT`.",
      "A waiting request has a finished handshake, so it would show as `ESTAB`.",
      "",
      "Real visitors would show as `ESTAB`, and there are only 38."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc4987.html",
    "from": ["exam-course-2026-12-23:xnet-13"]
  },
  {
    "id": "xnet-14",
    "t": "networking",
    "topics": ["networking"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "A site is slow. A colleague changes the DNS server, restarts the app and adds memory, all in the same minute. The site is fast again. What is the main problem with this?",
    "o": [
      "A restart takes back the two other changes",
      "Nothing, because the customer has a fast site again",
      "Three changes need three tickets in most companies",
      "Nobody knows which change helped, or what was wrong"
    ],
    "a": [3],
    "e": "Test one idea at a time: change one thing, look at the result, and undo it if it didn't help. In a big outage, bring the service back first, but save the logs and the state before you do, and look for the cause afterwards.",
    "w": [
      "DNS settings and memory stay as they were set.",
      "It can come back tomorrow, and two changes that weren't needed stay in the system.",
      "Paperwork isn't the point. The missing knowledge is.",
      ""
    ],
    "s": "https://sre.google/sre-book/effective-troubleshooting/",
    "from": ["exam-course-2026-12-23:xnet-14"]
  }
]);

// Networking interview guide, part 3a: the basics, names and web requests, and the inside of a VPC.
// basis: 'work' ties the answer to real experience, 'bridge' says honestly that it is not done yet, 'know' is plain knowledge.
(function () {
  var G = window.INTERVIEW.network;
  G.topicGroups = [
    { id: "found", title: "Network basics" },
    { id: "web", title: "Names, certificates and web requests" },
    { id: "vpc", title: "Inside a VPC" },
    { id: "conn", title: "Endpoints and connected networks" },
    { id: "r53", title: "Route 53" },
    { id: "lb", title: "Load balancers, CloudFront and APIs" },
    { id: "run", title: "Lambda, containers and deployments" },
    { id: "see", title: "See the traffic, and find risks early" },
    { id: "tools", title: "Commands" },
    { id: "talk", title: "How to talk in the interview" }
  ];
  G.topics = (G.topics || []).concat([
    {
      id: "open",
      group: "found",
      imp: "more",
      title: "What happens when you open a website",
      terms: ["dns", "default-gateway", "handshake", "tls", "http-request", "http-status-code"],
      diagram: "net-request",
      what: "The browser needs an address, a connection, a secure channel and then the page, in this order.",
      why: "Many cases start with \"the site does not load\", and the error points to one step on this path. In the interview research, 7 of 20 reports name this question, and interviewers often stop you at a step and go deeper.",
      table: {
        head: ["Step", "What happens", "You see it with"],
        rows: [
          ["1. Name", "DNS turns the name into an IP address", "`dig`"],
          ["2. Way out", "Your device sends the packet to its router", "`ip route`"],
          ["3. Connection", "The TCP handshake on port 443", "`nc -vz`"],
          ["4. Encryption", "TLS: the certificate and the keys", "`curl -v`"],
          ["5. Request", "HTTP: `GET /` and the name of the site", "`curl -v`"],
          ["6. Answer", "Load balancer, app, database, and back", "Status code, logs"],
          ["7. Page", "The browser loads pictures, styles and scripts", "Browser tools"]
        ]
      },
      ex: {
        label: "Example",
        code: "curl -s -o /dev/null -w \"name %{time_namelookup}  tcp %{time_connect}  tls %{time_appconnect}  first byte %{time_starttransfer}\\n\" https://www.example.com"
      },
      breaks: [
        "Each step has its own error. \"Could not resolve host\": the name, DNS. A timeout while connecting: a route or a firewall. A certificate warning: TLS. A 403 or a 502: something answered, so the way there works.",
        "The second try can skip steps, because the address is saved or the connection is still open. So \"now it works\" does not prove that the first steps are fine."
      ],
      checks: ["This command shows where the time goes. Every time counts from the start:"],
      next: [
        { q: "Before it asks DNS, where does the computer look?", a: "In saved answers first. The operating system keeps a cache, and it also reads the hosts file, a short list of names and addresses on the machine itself. On Windows, `ipconfig /displaydns` shows that cache, with the lines from the hosts file in it. So one wrong line in the hosts file can send one laptop to an old server while everyone else is fine. [[man-ipconfig man-hosts]]" },
        { q: "Which system calls does the browser make to get the page?", a: "It asks for the address with `getaddrinfo`, which is a library function, not a system call. Then it makes a socket and calls `connect` with that address and port 443, and the kernel runs the TCP handshake for it. After that the program writes the request into the socket and reads the answer from it. If nothing listens, `connect` fails with \"connection refused\", and if no answer comes, with a timeout. [[man-getaddrinfo man-connect rfc-9293]]" },
        { q: "And below that? How does the answer get from the network card to the program?", a: "When packets arrive, the network card raises an interrupt. On Linux, the driver keeps that interrupt switched off for a moment, and the kernel collects the waiting packets by polling, which is called NAPI. The data then goes up through IP and TCP to the socket, and the program's read call returns it. Say this much, and say where your knowledge stops. [[k-napi]]" },
        { q: "Which tools do you use to troubleshoot a connection, and what does each one show?", a: "I pick the tool for the step that I want to test. `dig` for the name: the answer, the TTL and which server replied. `traceroute` or `mtr` for the path: each router, and where the loss begins. `nc -zv host port` for one port. `curl -v` for a whole request: address, connection, certificate, status and headers. On the server, `ss -tlnp` shows which program listens on which port, and `tcpdump` shows whether packets arrive and what goes back. I don't trust ping alone, because it proves only that ICMP gets through." }
      ],
      deep: [
        "TLS 1.3 needs one round trip before the request can go, and TLS 1.2 needs two. Far from the server, you feel the difference. [[rfc-8446]]"
      ],
      q: "I type https://www.example.com and press Enter. What happens, step by step?",
      a: "First the browser needs an address. It looks in its own saved answers. Then the system asks a DNS resolver and gets an IP address with a TTL. Next comes the connection. The address is not in my own network, so my laptop sends the packet to its router, and the routers pass it on. Then the TCP handshake on port 443: SYN, SYN-ACK, ACK. Then TLS. The browser says which site it wants. The server shows its certificate, and the browser checks the name, the dates and who signed it. Both sides also agree on keys, so everything that follows is encrypted. Now the browser sends the HTTP request: the method GET, the path and the host name. In AWS, a load balancer often takes it and passes it to a healthy target. The app may ask a database. The answer comes back with a status code, such as 200. The browser reads the page and loads the pictures and scripts in the same way. I use the same list for support cases. The error message tells me at which step it stopped. The site I work on at Proptimal has Cloudflare in front. So there the browser talks to the CDN first.",
      basis: "work",
      short: "First DNS turns the name into an IP address. The address is not local, so the packet goes to my router. Then the TCP handshake on port 443, and TLS: the server shows its certificate and both sides agree on keys. Then the HTTP request. A load balancer passes it to the app, and the answer comes back with a status code. The error message tells me at which step it stopped.",
      points: [
        "DNS first: the name becomes an IP address, kept for its TTL.",
        "The packet goes to the default gateway, the router.",
        "TCP handshake on port 443, then the TLS certificate check.",
        "The HTTP request carries the method, the path and the host name.",
        "Each step has its own error, which shows where it stopped."
      ],
      s: "rfc-1034 rfc-1122 rfc-9293 rfc-8446 rfc-9110 alb-introduction man-curl youtube-watch aws-what-happens-when-you-type-a-url-into-your-b"
    },
    {
      id: "layers",
      group: "found",
      imp: "more",
      title: "Network layers (OSI and TCP/IP)",
      terms: ["osi-model", "ip-address", "port", "connection-timed-out", "connection-refused", "http-status-code"],
      what: "A layer model splits a connection into steps, and each step has its own job. The OSI model has seven layers and the TCP/IP model has four, but for troubleshooting you only need their order.",
      why: "The OSI model is named in 12 of 24 AWS cloud support postings and 10 of 20 interview reports in the research. In a case it saves time: once you know the layer, you stop checking security groups when the app has already answered.",
      table: {
        head: ["Layer", "It handles", "Test it with"],
        rows: [
          ["Link (OSI 2)", "Machines in the same network", "`ip neigh`"],
          ["Network (OSI 3)", "IP addresses and routes", "`ping`, `traceroute`"],
          ["Transport (OSI 4)", "TCP, UDP and ports", "`nc`, `ss`"],
          ["Application (OSI 5 to 7)", "Names, encryption, web requests", "`dig`, `curl`"]
        ]
      },
      breaks: [
        "**Looking in the wrong half.** A timeout while connecting comes from below, from a route or a firewall. With a 403 or a 502, a server has answered, so the way there works. Look at the app.",
        "Network layer: no route. You see a timeout.",
        "Transport layer: nothing listens on the port. You see \"connection refused\".",
        "Application layer: an answer arrives, but it is an error such as 403 or 502."
      ],
      checks: ["Start in the middle: `nc -vz host 443`. If it connects, the lower layers work and you look up. If not, you look down."],
      next: [
        { q: "What does each of the seven layers do?", a: "From the bottom: physical is the signal on the cable or the radio. Data link carries frames between hardware addresses in one network. Network finds the path by IP address. Transport carries the data between two programs, with TCP or UDP. Session opens and closes the conversation, presentation takes care of format and encryption, and application is what the programs speak, such as HTTP. The internet's own model, TCP/IP, folds them into four: link, internet, transport and application. [[man-osiwin rfc-1122]]" },
        { q: "Where does TLS sit?", a: "Between TCP and HTTP. TLS needs a reliable stream below it, which TCP gives, and HTTP runs inside it. People place it at layer 5 or 6 of the OSI picture. Do not argue about the number. Say what sits below it and what sits above it. [[rfc-8446]]" },
        { q: "At which layer do a switch, a router and a load balancer work?", a: "A switch works at layer 2 with MAC addresses, and a router at layer 3 with IP addresses. A Network Load Balancer works at layer 4, and an Application Load Balancer at layer 7, because it reads the HTTP request. That tells you which errors each one can make: only a layer 7 device can answer with a 502. [[man-kbridge rfc-1812 nlb-introduction alb-introduction]]" }
      ],
      q: "Explain the OSI model, and how you use it to troubleshoot.",
      a: "The OSI model splits a connection into seven layers. From the bottom: physical, data link, network, transport, session, presentation and application. So the cable is at the bottom, and the web request is at the top. I use it to cut the problem in half. I test the port first, because that is the middle. If the port connects, the addresses, the routes and the firewalls are fine. Then I look at the certificate, the web answer and the app. If the port does not connect, I look at the route and the firewalls. It also helps me to read errors. A timeout while connecting belongs to the lower layers. A 403 or a 502 belongs to the top. So I do not waste time on security groups when the server has already answered. I learned the website path in this order: DNS, load balancer, network ACL and security group, instance, web server, app, database. That is the same idea with AWS names.",
      basis: "know",
      short: "Seven layers, from the bottom: physical, data link, network, transport, session, presentation and application. I use them to cut a problem in half. I test the port first, because that's the middle. If it connects, addresses, routes and firewalls are fine, so I look up: the certificate, the HTTP answer, the app. If it doesn't, I look down at routes and firewalls. A timeout while connecting is low, and a 403 or a 502 comes from the top.",
      points: [
        "Name the seven layers once, then use them to split the problem.",
        "Test the port first, because it sits in the middle.",
        "A timeout while connecting points to the lower layers.",
        "A 403 or 502 means a server already answered.",
        "Switch is layer 2, router layer 3, ALB layer 7."
      ],
      s: "rfc-1122 alb-introduction nlb-introduction youtube-watch-7"
    },
    {
      id: "ip",
      group: "found",
      imp: "more",
      title: "IP addresses, private and public",
      terms: ["ip-address", "private-ip-range", "public-ip", "elastic-ip", "internet-gateway", "link-local-address"],
      what: "An IP address is the number that packets are sent to, such as 10.0.1.20. Private addresses work only inside private networks, and public addresses work on the whole internet.",
      why: "Customers often expect to see the public address on the machine, or bind an app to it, and then it fails. Knowing which address lives where also explains why a stop and start changes the public address.",
      more: ["The private ranges are 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16."],
      breaks: [
        "An instance has only a private address, so nobody on the internet can reach it directly.",
        "A public address changes after stop and start, unless it is an Elastic IP (a fixed public address).",
        "A laptop shows 169.254.x.x, a **link-local** address. It got no real one from **DHCP**, the service that hands out addresses."
      ],
      checks: [
        "Console: EC2, Instances, Networking tab.",
        "`aws ec2 describe-instances --instance-ids i-0abc --query \"Reservations[].Instances[].[PrivateIpAddress,PublicIpAddress]\"`"
      ],
      next: [
        { q: "An instance has a public IP. But on the machine itself you see only a private one. Is something wrong?", a: "That's normal. The instance only knows its private address. The public one lives at the internet gateway, which swaps the addresses as packets go out and come in. So an app can't listen on the public address; it should listen on all its own addresses or the private one. Inside the VPC, machines should talk by private address, so traffic stays inside and security group rules that name a group work." },
        { q: "A server has a public IP. Is that insecure by itself?", a: "Not by itself. The risk is what answers on that address. A firewall, such as a security group, should open only the ports the service needs, to the addresses that need them. Keep SSH, remote desktop and file shares closed to the whole internet, and reach them over a VPN or a private path. The real danger is an open port with old software behind it, so patching matters as much as the rule. [[vpc-security-group-rules ec2-security-group-rules-reference]]" },
        { q: "How do you know if an address is private?", a: "Three ranges are private: 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. Routers on the internet do not carry them, so the same address can exist in many companies. An address that starts with 169.254 is link-local: a device gives it to itself when no DHCP server answers. [[rfc-1918 rfc-3927]]" },
        { q: "What is the difference between a static and a dynamic address?", a: "A dynamic address is lent by DHCP for a time and can change. A static one is set by hand, or the DHCP server is told to give the same device the same address every time. Servers and printers get fixed addresses, so that others can find them. In AWS, an Elastic IP is the fixed public address. [[rfc-2131 ec2-using-instance-addressing]]" }
      ],
      q: "What is an IP address, and what is the difference between a private and a public one?",
      a: "An IP address is the number that packets are sent to, such as 10.0.1.20. A private address works only inside a private network, and a public one works on the whole internet. NAT connects the two: it swaps the private address for a public one on the way out, and back again for the answer. In AWS that explains why an instance with a public IP shows only a private one. That is normal: the instance only knows its private address. The public one lives at the internet gateway. When a packet leaves, the gateway puts the public address on it. When a packet comes in, it does the reverse. This matters in practice. An app cannot listen on the public address, because the machine does not have it. It should listen on all its own addresses, or on the private one. And inside the VPC, machines should talk to each other by private address or private name. Then the traffic stays inside, and security group rules that name another group work. I ran a web service in containers on an EC2 instance. There, too, the machine itself knows only its private address.",
      basis: "work",
      short: "An IP address is the number that packets are sent to, such as 10.0.1.20. A private address, such as one that starts with 10 or 192.168, works only inside a private network, so many networks can use the same ones. A public address works on the whole internet. NAT connects the two: it swaps the private address for a public one on the way out, and back again for the answer.",
      points: [
        "An IP address is the number that packets are sent to.",
        "A private address works only inside its own network, a public one everywhere.",
        "NAT swaps the private address for a public one, and back for the answer.",
        "An instance in AWS sees only its private IP address, and that is normal.",
        "Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16."
      ],
      s: "rfc-1918 vpc-vpc-internet-gateway ec2-using-instance-addressing vpc-security-group-rules rfc-3927"
    },
    {
      id: "cidr",
      group: "found",
      imp: "more",
      title: "CIDR and subnet math",
      terms: ["cidr", "subnet-mask", "subnet", "private-ip-range", "vpc-peering"],
      what: "CIDR writes an address range as a start and a number, such as 10.0.0.0/16. The number says how many of the 32 bits are fixed, so a bigger number means a smaller range.",
      why: "Subnet math comes up when a subnet runs out of addresses, when a load balancer can't scale, or when two networks can't be peered because their ranges overlap. Subnets are named in 5 of 20 interview reports in the research.",
      table: {
        head: ["Range", "Addresses", "You can use in AWS"],
        rows: [
          ["/28", "16", "11"],
          ["/27", "32", "27"],
          ["/26", "64", "59"],
          ["/25", "128", "123"],
          ["/24", "256", "251"],
          ["/20", "4,096", "4,091"],
          ["/16", "65,536", "65,531"]
        ]
      },
      more: [
        "**The rule.** Addresses = 2 to the power of (32 minus the number). In AWS take away 5, because AWS keeps the first four and the last one. Each step down in the number doubles the size.",
        "**The shortcut.** The step in the last number is 256 divided by the count of parts: /25 is 128, /26 is 64, /27 is 32, /28 is 16. For /20 the step is 16 in the third number, and for /22 it is 4."
      ],
      ex: {
        label: "Four worked examples",
        code: "How many instances fit in 10.0.1.0/26?\n  32 minus 26 is 6. 2 to the power of 6 is 64. Take away 5: 59.\n  AWS keeps .0, .1, .2, .3 and .63.\n\nSplit 10.0.0.0/24 into four equal parts.\n  Four parts need 2 more bits, so /26. The step is 64:\n  10.0.0.0/26   10.0.0.64/26   10.0.0.128/26   10.0.0.192/26\n\nIs 10.0.5.200 inside 10.0.5.128/25?\n  A /25 has 128 addresses, so it runs from .128 to .255. Yes.\n\nDo 10.0.0.0/22 and 10.0.3.0/24 overlap?\n  A /22 is as big as four /24. It runs from 10.0.0.0 to 10.0.3.255. Yes."
      },
      breaks: [
        "The subnet is too small and runs out of addresses. A load balancer (ALB) needs at least 8 free ones to grow.",
        "Two ranges overlap, so the networks cannot be joined by peering.",
        "A machine has the wrong mask (its idea of the range). It then looks for far machines next door and never asks the router.",
        "A security group rule allows 10.0.1.0/24, and a server with 10.0.2.15 times out. That range runs from 10.0.1.0 to 10.0.1.255, so the next subnet is outside it."
      ],
      checks: [
        "`aws ec2 describe-subnets --filters Name=vpc-id,Values=vpc-0abc --query \"Subnets[].[SubnetId,CidrBlock,AvailableIpAddressCount]\" --output table`"
      ],
      next: [
        { q: "What is the mask of a /26, written the old way?", a: "255.255.255.192. A /26 fixes 26 bits, so 6 bits are left, and 2 to the power of 6 is 64 addresses. 256 minus 64 is 192. Windows still shows the mask in this form, for example in `ipconfig`. [[rfc-4632 man-ipconfig]]" },
        { q: "Outside AWS, how many addresses can you use in a /24?", a: "254. The first address names the network and the last one is the broadcast for it, so an ordinary network loses two. AWS keeps three more in each subnet, for its router, its DNS and later use, so there you lose five. [[rfc-1122 vpc-subnet-sizing]]" },
        { q: "Why split a network into subnets at all?", a: "To give each group its own rules. In AWS, each subnet has its own route table and network ACL, so the load balancer can sit in a public subnet and the database in a private one. In an office, the router between subnets also stops broadcasts, so a noisy floor stays on its own floor. [[vpc-configure-subnets rfc-1812]]" }
      ],
      deep: [
        "AWS subnets run from /16, the biggest, to /28, the smallest."
      ],
      q: "You need a subnet for 100 instances. Which size do you choose, and why?",
      a: "I count in powers of two. A /26 has 64 addresses, so it is too small. A /25 has 128. AWS keeps 5 of them in every subnet, so 123 are left. That fits 100 instances. But I would ask about growth. Load balancers, endpoints and Lambda also take addresses from the subnet. So I would rather take a /24, with 251 usable addresses, if the VPC has room. I would also check that the range does not overlap with another VPC or the office. Two VPCs with the same range cannot be peered. And with a VPN to the office, the VPC's own range always wins, so some traffic would never leave.",
      basis: "know",
      short: "I count in powers of two. A /26 has 64 addresses, so it's too small. A /25 has 128, and AWS keeps 5 in every subnet, so 123 are left. That fits 100 instances, but load balancers, endpoints and Lambda take addresses too. So I'd rather take a /24, with 251 usable, if the VPC has room. And I'd check that the range doesn't overlap another VPC or the office.",
      points: [
        "Addresses = 2 to the power of (32 minus the prefix).",
        "AWS keeps 5 addresses in every subnet.",
        "A /25 gives 123 usable addresses, a /24 gives 251.",
        "Leave room for load balancers, endpoints and Lambda.",
        "Check that the range overlaps no other VPC or office network."
      ],
      s: "vpc-subnet-sizing rfc-4632 alb-application-load-balancers peer-vpc-peering-basics vpn-vpn-route-priority lam-configuration-vpc youtube-watch-6"
    },
    {
      id: "tcpudp",
      group: "found",
      imp: "more",
      title: "TCP and UDP",
      terms: ["tcp", "udp", "handshake", "connection-refused", "connection-timed-out", "dns"],
      what: "TCP first sets up a connection, and then makes sure that all data arrives in the right order. UDP just sends packets without setup or checks, so it starts faster but can lose data.",
      why: "TCP/IP is one of the two topics named most in the research: 16 of 24 AWS cloud support postings and 13 of 20 interview reports. In a case, the difference decides how you test, and a firewall rule for TCP does not open UDP.",
      breaks: [
        "TCP tells you that it failed: refused or timeout. With UDP you often hear nothing at all.",
        "A rule for TCP does not open UDP. DNS needs both on port 53, because long answers move to TCP.",
        "HTTP/3, the newest web protocol, runs over UDP. If a firewall blocks it, browsers go back to TCP."
      ],
      checks: ["TCP: `nc -vz host 443`. UDP: test with the real app, such as `dig example.com @10.0.0.2`."],
      next: [
        { q: "Does video streaming use TCP or UDP?", a: "It depends on the kind. A film or a recorded video is usually sent over HTTP, as a list of short pieces that the player fetches one after another, so it rides on TCP, or on QUIC with HTTP/3. A video call or a phone call uses UDP, often with RTP, because a late packet is useless and waiting for a resend would freeze the picture. [[rfc-8216 rfc-9114 rfc-3550]]" },
        { q: "Why does DNS use UDP, and when does it switch to TCP?", a: "A question and its answer are small, so one packet each way is enough, with no handshake. If the answer does not fit, the server sends a shortened one with a flag that says so, and the client asks again over TCP. AWS notes that answers over 512 bytes make many resolvers retry over TCP. Copies of whole zones between servers always use TCP. [[rfc-1035 rfc-1034 r53-best-practices-dns]]" },
        { q: "UDP has no handshake. How does an app on UDP know that data arrived?", a: "UDP itself does not tell it. The app adds its own checks: a DNS client asks again after a timeout, and a video call simply skips a lost packet. QUIC builds its own repairs on top of UDP, which is why HTTP/3 is reliable although it runs over UDP. [[rfc-768 rfc-1035 rfc-9114]]" }
      ],
      deep: [
        "**TCP sets up first.** The client sends SYN, the server answers SYN-ACK, and the client sends ACK. Only then does data flow. [[rfc-9293]]",
        "**TCP numbers every byte.** The receiver confirms what arrived. If no confirmation comes in time, the sender sends the data again. [[rfc-9293]]",
        "**UDP just sends.** Its header has only four fields: source port, destination port, length and checksum. RFC 768 says plainly that delivery and duplicate protection are not guaranteed. [[rfc-768]]",
        "**On UDP, the app does the repairs.** A DNS client asks again after a timeout. QUIC, under HTTP/3, builds its own repairs on top of UDP. [[rfc-1035 rfc-9114]]"
      ],
      q: "What is the difference between TCP and UDP, and why does it matter when you troubleshoot?",
      a: "TCP is like a phone call. Both sides say hello first, and lost words are repeated. UDP is like a postcard. You send it and hope. For troubleshooting this means: with TCP, I can test the port and get a clear result. Connected, refused or timeout. With UDP there is no hello, so an open port and a blocked port can look the same. Then I test with the real program. DNS is the best example. Most questions go over UDP. Long answers move to TCP. If a firewall allows UDP but blocks TCP, short answers work and long ones do not. That looks like a strange, random error, but it is a rule. At Volvo Cars I supported users with VPN problems. I keep in mind that a VPN needs its own ports and protocols open, before anything inside it can work.",
      basis: "work",
      short: "TCP is like a phone call: both sides say hello first, and lost words are repeated. UDP is a postcard: you send it and hope. With TCP I can test a port and get a clear result: connected, refused or timeout. With UDP an open port and a blocked one can look the same, so I test with the real program. DNS uses both: most questions over UDP, long answers over TCP.",
      points: [
        "TCP sets up a connection and repairs losses; UDP does neither.",
        "TCP gives clear errors: refused or timeout.",
        "UDP often gives silence, so test with the real app.",
        "DNS needs port 53 open for both UDP and TCP.",
        "HTTP/3 runs over UDP, with its own repairs in QUIC."
      ],
      s: "rfc-9293 rfc-768 rfc-1035 rfc-1123 r53-best-practices-dns rfc-9114"
    },
    {
      id: "handshake",
      group: "found",
      imp: "more",
      title: "The TCP handshake",
      terms: ["handshake", "tcp-reset", "connection-refused", "connection-timed-out", "security-group", "network-acl"],
      diagram: "net-triage",
      what: "Before any data flows, the client sends **SYN**, the server answers **SYN-ACK**, and the client sends **ACK**. After these three steps, the **three-way handshake**, both sides know that the other one is there.",
      why: "\"Connection refused\" or a timeout is how many network cases begin, and telling them apart separates a network problem from a server problem in the first minute. A 2022 report on a Microsoft support interview in the research names the TCP handshake.",
      breaks: [
        "SYN gets no answer: a timeout. Look at routes and firewalls.",
        "SYN gets a **RST** (reset): \"connection refused\". Nothing listens on that port.",
        "The handshake works, then silence: look at the certificate step, the packet size or a slow app.",
        "Many connections in CLOSE-WAIT: the other side hung up, and your app forgot to. That is a bug in the app.",
        "A timeout can also mean that the machine is off or overloaded. And in rare cases a firewall on the server refuses the connection, which looks as if nothing listens."
      ],
      checks: [
        "`curl -v` prints \"Connected to\" when the handshake is done. Newer versions print \"Established connection to\".",
        "`ss -tan` shows the state of each connection.",
        "Flow logs with the field `tcp-flags`: 2 is a SYN, 18 is a SYN-ACK."
      ],
      next: [
        { q: "One client gets \"connection refused\", another gets a timeout. What is the difference?", a: "Refused is an answer: the SYN reached the machine, and it sent back a reset, usually because nothing listens on that port. So the route is fine, and I check the app and its port. A timeout is silence: the packet or the reply was dropped on the way. So I check routes, the security group and the network ACL. A security group never answers, so a missing rule looks like a timeout." },
        { q: "After your checks, the cause is in TCP. What could it be, and how do you tell?", a: "I look for four things. Resets: something ends the connection at once, the app or a device on the way. Retransmissions: packets get lost, so everything is slow. A full queue: the app takes new connections too slowly. No free ports: thousands of short connections in TIME-WAIT. `ss -tan` shows the states, `ss -ti` the round-trip time, and a short tcpdump shows resets and repeated SYNs. [[man-ss man-tcpdump man-listen rfc-9293]]" },
        { q: "How do you fix a full queue of new connections?", a: "Each listening socket keeps a queue of finished handshakes that the app hasn't taken yet. Its length is the backlog that the app passes to `listen`, capped by `net.core.somaxconn`: 4096 by default since Linux 5.4, and 128 before. When it's full, Linux by default ignores new clients, so they wait and try again while the server looks calm. Fix the slow part first, with more workers or faster code. Then raise both limits. [[man-listen man-ipsysctl]]" },
        { q: "Why do many TIME-WAIT connections matter?", a: "The side that closes first keeps the connection in TIME-WAIT for a while, so that late packets cannot mix with a new connection on the same ports. That is normal. But with thousands of short connections to one server, the client can run out of temporary ports. Reuse connections with keep-alive or a pool instead of opening a new one for each request. [[rfc-9293 man-ss]]" },
        { q: "Which fields are in a TCP header, and how do the numbers work?", a: "The two ports say which programs talk. TCP numbers every byte: the sequence number says which byte this packet starts with, and the acknowledgment number says which byte this side expects next. Flags such as SYN, ACK, FIN and RST open, confirm, close or abort. The window says how many more bytes this side can take, and a checksum finds damaged data. The rest are the header's length, an urgent pointer and options. An example: the client's SYN has the number 1000. The server acknowledges 1001, because a SYN counts as one. The client then sends 87 bytes, and the server acknowledges 1088. [[rfc-9293]]" }
      ],
      deep: [
        "**SYN.** The client takes a temporary port and sends a SYN, with its first sequence number, to the server's port. [[rfc-9293]]",
        "**SYN-ACK, or a reset.** If a program listens, the server answers with its own SYN and confirms the client's number. If nothing listens, it answers with a reset (RST), and `connect` fails with \"connection refused\". [[rfc-9293 man-connect]]",
        "**ACK.** The client confirms the server's number. Both sides are now ESTABLISHED, and data can flow. [[rfc-9293]]",
        "**If nothing comes back,** the client sends the SYN again a few times and then gives up with a timeout. From the client, a lost SYN and a lost SYN-ACK look the same. [[rfc-9293 man-connect]]"
      ],
      q: "Walk me through the TCP three-way handshake.",
      a: "TCP opens a connection with three packets. The client sends a SYN, the server answers with a SYN-ACK, and the client sends an ACK. Each side picks a starting number, so every byte can be confirmed, or sent again. Two errors show where it stops. Refused is an answer. The client's first packet reached the machine, and the machine said no, almost always because nothing listens on that port. So the route is fine. A security group is not the reason either, because it never answers. Some other firewalls can be set to refuse, but that is rare. I go to the server and check if the app is running, on the right port and on the right address. A timeout is silence. The packet was dropped on the way, or the reply was. So I check the route, the security group and the network ACL. In AWS, a security group drops packets without an answer. So a missing rule looks like a timeout, not like a refusal. If two clients see different errors for the same server, I compare their paths. One gets through to the machine, and the other does not. At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. This one question already separates a network problem from a server problem.",
      basis: "work",
      short: "TCP sets up a connection with three packets before it sends any data. The client sends a SYN with a starting sequence number. The server answers with a SYN-ACK: it confirms that number and sends its own. The client sends an ACK, and data can flow both ways. If a reset comes back instead, the client reports \"connection refused\": usually nothing listens on that port. If nothing comes back, it tries again a few times and reports a timeout.",
      points: [
        "SYN, SYN-ACK, ACK opens every TCP connection.",
        "Each side sends its own starting number, and the other one confirms it.",
        "Refused means a reset: the machine answered, but usually nothing listens.",
        "A timeout means silence: usually a route or a firewall dropped it.",
        "A security group drops silently, so it causes timeouts."
      ],
      s: "rfc-9293 man-curlerr b-curlconnect vpc-flow-log-records ec2-troubleshootinginstancesconnecting youtube-watch-3 youtube-watch-9 learn-three-way-handshake-via-tcpip"
    },
    {
      id: "close",
      group: "found",
      imp: "less",
      title: "How a connection ends, and how TCP repairs losses",
      what: "A normal end is polite: each side says \"I am done\" with a **FIN**, and the other side confirms it. A **reset** (RST) ends the connection at once.",
      why: "\"It's slow, but it never fails\" is a common complaint, and TCP's repairs are why nothing shows up as an error. Knowing FIN, reset, CLOSE-WAIT and TIME-WAIT also lets you read `ss` output on a customer's server.",
      more: [
        "While the connection is open, TCP also repairs. It gives every byte a number, the **sequence number**. The receiver confirms what arrived. This is the **acknowledgement**. If it does not come in time, the sender sends the data again, and this is a **retransmission**. The receiver also says how much it can take at the moment, the **window**."
      ],
      breaks: [
        "\"Connection reset by peer\": the other side ended it at once. The app crashed, or a device on the way had already forgotten the connection.",
        "Many connections in CLOSE-WAIT: the other side said goodbye, and your app did not. This is a bug in the app.",
        "Many connections in TIME-WAIT: many short connections. The side that closes first waits for a while. This is normal, but it can use up the temporary ports.",
        "Many retransmissions: packets get lost. Nothing fails, but everything is slow.",
        "The window is zero: the network is fine, and the receiving app is too slow."
      ],
      checks: [
        "`ss -tan` shows the state of each connection. `ss -ti` adds details, such as the round-trip time.",
        "In tcpdump, `[F.]` is a FIN and `[R]` is a reset.",
        "In AWS, **Network Flow Monitor** in CloudWatch shows retransmissions and round-trip times. It needs a small agent on the instances."
      ],
      next: [
        { q: "What is the difference between a FIN and a reset?", a: "A FIN is a polite end, and a reset is an abort. With a FIN, one side says it has nothing more to send, the other side confirms, and data already sent is still delivered. A reset ends the connection at once, and the app is told that it was aborted, which it reports as \"connection reset by peer\". [[rfc-9293]]" },
        { q: "Many connections sit in CLOSE-WAIT on a server. What does that tell you?", a: "The app has a bug: the other side closed, and the app never closed its own end. CLOSE-WAIT means that the FIN has arrived and TCP waits for the program to close. A restart hides it for a while, but the fix is in the code. [[rfc-9293 man-ss]]" },
        { q: "What is the TCP window?", a: "How much data the receiver can take right now. It sends this number in every segment, and at zero the sender must wait. On long paths, the window scale option allows a bigger window, so one connection can keep the line busy. [[rfc-9293 rfc-7323]]" }
      ],
      deep: [
        "Linux keeps a connection in TIME-WAIT for 60 seconds; the TCP standard says 4 minutes. CLOSE-WAIT has no time limit. `ss -tanp` shows which program holds the connections."
      ],
      q: "A download is very slow, but it never fails. How do you find out if the network loses packets?",
      a: "TCP hides lost packets. It sends the lost part again, so nothing fails, but it takes longer. So I do not look for errors. I look for repairs. The number to watch is the retransmissions. In AWS, Network Flow Monitor in CloudWatch shows them together with the round-trip time. On the machine itself, a tcpdump file opened in Wireshark shows them too. If many packets are sent again, I look for the place where they get lost, with mtr from both sides. If there are almost none, I think of two other reasons. The receiver may be too slow, and then its window is small. Or the way is long. A connection can send only a limited amount before it must wait for a confirmation. So a long distance makes a single connection slow, even on a perfect line. And I compare. Is it slow for everyone, or only from one place? Is a small file slow too? The idea that I keep is this: slow without an error often means that TCP is repairing something.",
      basis: "know",
      short: "TCP hides losses: it sends the lost part again, so nothing fails, it just takes longer. So I look for repairs, not errors. The number to watch is retransmissions. Network Flow Monitor in CloudWatch shows them with the round-trip time, and a tcpdump file in Wireshark shows them too. Many of them: I find where with mtr from both sides. Almost none: the receiver may be slow, or the path is long.",
      points: [
        "Slow without errors often means TCP is repairing losses.",
        "Watch retransmissions and the round-trip time.",
        "Network Flow Monitor or a tcpdump capture shows them.",
        "A small window can mean the receiving app is slow.",
        "A long path slows one connection even on a clean line."
      ],
      s: "rfc-9293 man-ss man-tcpdump vpc-nat-gateway-troubleshooting amazoncloudwatch-monitoring-cloudwatch-networkflowmonitor-what-is-networkflowmonitor"
    },
    {
      id: "ports",
      group: "found",
      imp: "more",
      title: "Ports and ephemeral ports",
      terms: ["port", "ephemeral-port", "stateful-firewall", "security-group", "network-acl"],
      what: "A port is a number that tells a machine which program gets the packet. The client uses a temporary port for itself, the ephemeral port, and the reply goes back to that one.",
      why: "\"It fails sometimes\" can come from a network ACL that opens only part of the temporary range. Ports are named in 8 of 20 interview reports in the research, and a wrong port is behind many refused connections and unhealthy targets.",
      breaks: [
        "The app listens only on 127.0.0.1, which means \"this machine only\". Nobody else can reach it.",
        "The app listens on 8080, but the rule or the target group says 80.",
        "A network ACL blocks ports 1024 to 65535, so replies never arrive."
      ],
      checks: ["On the server: `ss -ltnp`. Look at the address in front of the port.", "From outside: `nc -vz host 8080`."],
      next: [
        { q: "Many clients use port 443 on one server at the same time. How does the server keep them apart?", a: "A connection is known by four numbers: the client's address and port, and the server's address and port. Each client connection has its own temporary port, so no two are the same, even though all of them end at 443. [[rfc-9293]]" },
        { q: "A new program will not start, because its port is taken. What do you do?", a: "Find who holds it: `sudo ss -ltnp` shows the program and its process ID next to each listening port. Often it is an old copy of the same program that never stopped. Stop that one, or move one of them to another port and change the rules to match. [[man-ss]]" }
      ],
      deep: [
        "**The server listens.** A program opens a socket on a known port, such as 443, and waits. `ss -ltn` lists these listening ports. [[man-ss man-listen]]",
        "**The client takes a temporary port.** The kernel picks a free one from its local range. On Linux, `net.ipv4.ip_local_port_range` sets it, 32768 to 60999 by default. [[man-ipsysctl]]",
        "**Four numbers name the connection:** the client's address and port, and the server's address and port. So many clients, and many tabs of one client, can use port 443 at the same time. [[rfc-9293]]",
        "**The reply reverses them.** It goes from port 443 back to the client's temporary port. A security group matches it to the open connection. A network ACL needs an allow rule for that port range, or its last rule, numbered with an asterisk, denies it. [[ec2-security-group-connection-tracking vpc-custom-network-acl]]",
        "Ports worth knowing: SSH 22, Remote Desktop 3389, HTTP 80, HTTPS 443, DNS 53, MySQL 3306, PostgreSQL 5432, SQL Server 1433. DNS uses UDP for ordinary queries and TCP for large answers, so a DNS server needs both.",
        "Windows Server 2008 and later use ports 49152 to 65535. To close one port inside 1024 to 65535 in a network ACL, add a deny rule with a lower number, so that it is checked first. [[vpc-custom-network-acl]]",
        "**Ports of mail and files.** SMTP uses 25 between mail servers, 587 when a program hands in a message, and 465 for the same with TLS from the start. EC2 blocks 25 to the internet by default. FTP uses 21. SFTP runs inside SSH, so it uses 22. [[rfc-5321 rfc-6409 rfc-8314 ec2-resource-limits rfc-959 man-sftp]]"
      ],
      q: "Why does a network ACL need a rule for ports 1024 to 65535?",
      a: "Because of the reply. When a client connects to port 443, it uses a temporary port on its own side. The server sends the answer to that temporary port. A security group remembers the connection and lets the answer through. A network ACL does not remember anything, so the answer needs its own rule. The exact range depends on the client. Linux uses 32768 to 60999 by default. AWS's page still gives 61000, the default of older kernels. Load balancers, NAT gateways and Lambda use 1024 to 65535. So the safe choice for replies is 1024 to 65535. If only a part of the range is open, some connections work and some do not. That is why I ask about network ACLs when I hear \"it fails sometimes\". I have not managed network ACLs in production. At Volvo Cars I worked with Azure Kubernetes. The question there is the same: which port does the app really use?",
      basis: "know",
      short: "Because of the reply. A client that connects to port 443 uses a temporary port on its own side, and the server answers to that port. A security group remembers the connection and lets the answer through. A network ACL remembers nothing, so the answer needs its own rule. The range depends on the client: Linux uses 32768 to 60999, and load balancers, NAT gateways and Lambda use 1024 to 65535.",
      points: [
        "The client uses a temporary port, the ephemeral port, for each connection.",
        "Replies go back to that temporary port.",
        "Security groups let replies through; network ACLs do not.",
        "Open 1024 to 65535 for replies in network ACLs.",
        "Part of the range open means some connections fail."
      ],
      s: "vpc-custom-network-acl vpc-infrastructure-security rfc-1122 man-ss man-ipsysctl k-portrange41"
    },
    {
      id: "switch",
      group: "found",
      imp: "less",
      title: "Switch, router and MAC address",
      what: "A **switch** connects the machines inside one network and uses their hardware address, the **MAC address**. A **router** connects different networks and uses the IP address.",
      why: "Routing, switching and ARP are named in 13 of 24 AWS cloud support postings in the research. In troubleshooting it tells you where to look: a machine that reaches its neighbors but nothing else points to the router.",
      table: {
        head: ["Question", "MAC address", "IP address"],
        rows: [
          ["Who reads it?", "The switch", "The router"],
          ["What does it say?", "Who gets the packet next", "Where the packet goes in the end"],
          ["Does it change on the way?", "Yes, at every router", "No, except when NAT changes it"]
        ]
      },
      more: [
        "All machines that hear each other's messages to everyone (a **broadcast**) form one **broadcast domain**. It ends at the router. A VPC has no broadcast, and you never see its switches. You control only its router, with route tables.",
        "The network in one place, such as an office, is called a **LAN** (local area network). A network that joins places far apart is a **WAN** (wide area network)."
      ],
      breaks: [
        "One machine fails and its neighbours work: look at its cable, its Wi-Fi or its port on the switch.",
        "Everybody in one room fails: look at the switch or the router.",
        "Some old programs look for a server with a broadcast. In a VPC they find nothing."
      ],
      checks: [
        "`ip addr` shows the MAC address after `link/ether`. `ip route` shows the router after `default via`.",
        "`ip neigh` shows which MAC address belongs to which IP address."
      ],
      next: [
        { q: "Two routers are plugged into one switch. How do they talk to each other?", a: "Like any two machines in one network. The two ports that face the switch need addresses in the same subnet. Router A uses ARP to learn the MAC address of router B, and the switch passes the frames on by that address. To send traffic for the networks behind B, A also needs a route that names B as the next step, typed in by hand or learned with a routing protocol such as BGP. [[rfc-826 man-kbridge rfc-1812 rfc-4271]]" },
        { q: "How does the switch know which port leads to which machine?", a: "It learns. For each frame that comes in, it notes the source MAC address and the port, and keeps that pair in a table for a while. A frame for a known address goes out on that one port. A frame for an unknown address, and a broadcast, goes out on every other port. [[man-kbridge]]" },
        { q: "The line quality is poor and frames arrive damaged. How would you see it?", a: "Error checking belongs to the data link layer: each frame carries a checksum, the CRC, and a frame that fails it is counted as a bad packet, not passed on as a good one. On Linux, `ip -s -s link`, with the option twice, shows these counters, with CRC errors among them. On a switch, look at the error counters of the port. TCP then sends the lost data again, so users see slowness, not an error. Rising CRC errors on one port point to the cable, the plug or the port. [[man-osiwin k-stats rfc-9293]]" },
        { q: "Two machines on the same switch have addresses in the same subnet, but they can't reach each other. What could it be?", a: "First I look at `ip neigh`. If it shows a MAC address for the other machine, the two can hear each other, and I check its firewall. `INCOMPLETE` or `FAILED` means that nobody answered the ARP question: the machine is off, its cable is out, or the two ports are in different VLANs. A VLAN splits one switch into separate networks, and a broadcast such as the ARP question stays inside its VLAN. So I compare the two ports on the switch. The port of a machine, the access port, belongs to one VLAN. The cable between two switches is a trunk: it carries several VLANs, and a tag in each frame says which one. If a VLAN is missing there, only that one is cut off. Each VLAN has its own subnet, and two of them talk only through a router, or through a switch that can route. [[man-ipneigh man-kbridge jun-vlan]]" },
        { q: "Two cables connect two switches, and one of the two ports passes no traffic. Is it broken?", a: "Probably not. Two cables between the same two switches make a loop. A broadcast would go round in it for ever, because a frame has no counter that ends its trip, as the TTL does for a packet. The spanning tree protocol finds the loop and blocks one port. If the other cable fails, it opens the blocked port, which takes about 30 seconds in the classic version. To use both cables at once, you join them into one link. That is called link aggregation. [[man-kbridge jun-stp jun-lag]]" }
      ],
      q: "What is the difference between a switch and a router?",
      a: "A switch works inside one network. It reads the MAC address, the hardware address of the network card, and passes the data to the right machine. A router connects networks. It reads the IP address, looks into its route table and sends the packet to the next network. Both addresses travel with the packet. The IP address says where it goes in the end. The MAC address says only who gets it next. So the MAC address changes at every router, and the IP address stays the same, unless NAT changes it. ARP connects the two. It asks in the local network who has a certain IP address, and the answer is a MAC address. For troubleshooting I use it like this. If a machine reaches its neighbours but nothing else, I look at the router. If it does not even reach its neighbours, I look at the cable, the Wi-Fi or the switch. In AWS I would not see a switch at all. A VPC has a router, and I control it with route tables. So I keep one thing in mind: what each address is for. That shows me where to look.",
      basis: "know",
      short: "A switch works inside one network. It reads the MAC address, the hardware address of the network card, and passes the frame to the right port. A router connects networks. It reads the IP address and uses its route table to send the packet on. The MAC address changes at every router; the IP address stays, unless NAT changes it. ARP links the two. In a VPC I only control the router, with route tables.",
      points: [
        "A switch works inside one network, by MAC address.",
        "A router joins networks, by IP address and route table.",
        "On its way, a packet's MAC address changes at every router; its IP address changes only with NAT.",
        "ARP finds the MAC address for a local IP address.",
        "In a VPC you control only the router, with route tables."
      ],
      s: "man-kbridge rfc-1812 rfc-826 vpc-subnet-route-tables vpc-subnet-sizing man-ipaddr man-ipneigh"
    },
    {
      id: "arp",
      group: "found",
      imp: "less",
      title: "ARP",
      what: "ARP finds the hardware address (the MAC address) of a machine in the same network when you know only its IP address. It asks everyone nearby \"who has this address?\", and the owner answers.",
      why: "ARP is part of \"routing, switching, ARP\", which 13 of 24 AWS cloud support postings in the research name. It explains odd faults in an office network where only one address range fails, and why VPC Flow Logs never show it.",
      breaks: [
        "Wrong mask: the machine thinks that a far address is nearby. It asks with ARP, and nobody answers.",
        "Two machines have the same IP address. Traffic goes to one or the other."
      ],
      checks: ["`ip neigh` on Linux. INCOMPLETE or FAILED means that nobody answered.", "VPC Flow Logs do not record ARP."],
      next: [
        { q: "Walk me through ARP in detail.", a: "Machine A wants to reach 10.0.0.5 in its own network. It looks in its ARP cache first. If the address is not there, it sends a request to everyone, as a broadcast: who has 10.0.0.5? Only the owner answers, straight to A, with its MAC address. Both sides keep the pair for a while, so the next packets need no question. [[rfc-826 man-ipneigh]]" },
        { q: "Follow one ping to a machine in another network, there and back.", a: "A sees that the target is not in its subnet, so it sends the echo request to its router: it uses ARP for the router's MAC address, not for the target's. The router lowers the TTL by one, looks up its route, and sends the packet on with new MAC addresses for the next link. This repeats until the last router uses ARP for the target. The target sends an echo reply, which travels back the same way, though not always along the same path. [[rfc-792 rfc-826 rfc-1812]]" },
        { q: "How does this work in IPv6?", a: "IPv6 has no ARP. Neighbor Discovery does the job with ICMPv6 messages. A Neighbor Solicitation goes to a multicast address made from the target's address, not to everyone, and the target answers with a Neighbor Advertisement. Routers announce themselves and their prefixes with Router Advertisements, so a host finds its router, and often builds its own address, without DHCP. [[rfc-4861]]" }
      ],
      deep: [
        "**Look in the cache.** The machine checks its neighbor table, which `ip neigh` shows, for the IP address it needs. [[man-ipneigh]]",
        "**Ask everyone.** If the entry is missing, it sends an ARP request as a broadcast: who has 10.0.0.5? [[rfc-826]]",
        "**The owner answers directly.** Only the machine with that address replies, and it sends the reply straight to the asker, not as a broadcast. [[rfc-826]]",
        "**Both sides keep the pair.** The target already saved the asker's address and MAC address from the request, and the asker saves the reply. The next packets need no question. [[rfc-826 man-ipneigh]]"
      ],
      q: "When does a machine use ARP, and when does it use its router?",
      a: "The machine first asks: is this address in my own network? It uses its mask to decide. If yes, it uses ARP to find the hardware address and sends the packet directly. If no, it sends the packet to its router, the default gateway. It uses ARP only to find the router. So a wrong mask gives a strange picture. The internet works, but some machines that should go through the router do not, because my machine looks for them nearby. In AWS you rarely need this. But for an on-premises customer it is a good check when only one address range fails. I have not solved an ARP problem at work. I know it as the last step at the bottom of the path.",
      basis: "know",
      short: "The machine first asks: is this address in my own network? Its mask decides. If yes, it uses ARP to find the target's MAC address, its hardware address, and sends the packet directly. If no, it sends the packet to its router, the default gateway, and uses ARP only to find the router. So a wrong mask makes some far addresses fail: the machine looks for them nearby, and nobody answers.",
      points: [
        "The mask decides if an address is local or remote.",
        "Local: ARP for the target's MAC address, then send directly.",
        "Remote: ARP for the router's MAC address, then send to the router.",
        "A wrong mask makes far machines look local.",
        "IPv6 uses Neighbor Discovery instead of ARP."
      ],
      s: "rfc-826 rfc-1122 man-ipneigh vpc-flow-logs-limitations"
    },
    {
      id: "dhcp",
      group: "found",
      imp: "more",
      title: "DHCP: how a device gets its address",
      terms: ["dhcp", "subnet-mask", "default-gateway", "arp", "link-local-address"],
      what: "DHCP gives a device its network settings when it joins a network: an IP address, the mask, the router and the DNS server. The device and the server exchange four messages: **discover**, **offer**, **request** and **acknowledge**.",
      why: "DHCP is named in 7 of 20 interview reports in the research. In support, one look at `ipconfig /all` often settles the case: a 169.254 address or a wrong DNS server shows where the fault is.",
      table: {
        head: ["Step", "What happens"],
        rows: [
          ["1. Discover", "The device asks everyone in the local network for a DHCP server. It has no address yet, so this message is a broadcast."],
          ["2. Offer", "A server offers an address."],
          ["3. Request", "The device says which offer it takes."],
          [
            "4. Acknowledge",
            "The server confirms. The device may keep the address for a certain time, the **lease**. When half of that time is over, it asks for more."
          ]
        ]
      },
      more: ["In a VPC, AWS does this for you. The **DHCP option set** of the VPC says which DNS server the instances use."],
      breaks: [
        "No server answers. Many devices then give themselves an address that starts with 169.254. It works only in the local network.",
        "The settings name a wrong DNS server. It works by IP address, but not by name.",
        "The DHCP server is in another network. The first message does not cross a router, unless the router passes it on. This helper is called a **relay agent**.",
        "You gave a VPC a new option set. Running instances take it only when they renew their lease, within a few hours."
      ],
      checks: [
        "Windows: `ipconfig /all`. To ask again: `ipconfig /renew`.",
        "Linux: `ip addr`, `ip route` and `resolvectl status`.",
        "VPC: `aws ec2 describe-dhcp-options`"
      ],
      next: [
        { q: "The laptop has no address yet. Which addresses does its first message use?", a: "It sends from 0.0.0.0, because it has no address, to 255.255.255.255, the broadcast for the local network. The message is UDP, sent to port 67, the server's port. The server answers to port 68, the client's port. [[rfc-2131]]" },
        { q: "How does the DHCP server know which device is asking?", a: "By the client identifier, if the device sends one. If not, by the hardware address in the message, the MAC address. A reservation works the same way: the server always gives the same address to the same identifier. [[rfc-2131]]" },
        { q: "New devices get no address, but the old ones work. What is wrong?", a: "Often the pool is used up: every address in the range is lent out. Old devices keep their leases, and new ones get no offer. Check the free addresses on the server, then make the range larger, shorten the lease time, or remove old reservations. If there are free addresses, the new devices may be in the wrong VLAN, or the router doesn't pass the requests on to a server in another network. [[rfc-2131 rfc-3927]]" }
      ],
      q: "How does a device get its IP address with DHCP?",
      a: "The laptop has no address yet, so it asks for one. It sends a DHCP discover message to everyone in the local network. A server offers an address, the laptop requests it, and the server acknowledges it. With the address come the mask, the router and the DNS server. All of this is lent for a certain time, the lease. Now the laptop can look up the name of the website. If the DNS server is in another network, the laptop needs its router first. It uses ARP to find the router's hardware address. Then the DNS question goes out, and after that the connection to the website. If this fails, I look at the address first. If it starts with 169.254, no DHCP server answered. Then I check the cable, the Wi-Fi and the DHCP server. If the address is fine but names do not work, I check which DNS server the laptop got. At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. In a case like that, a good first question is: which address and which DNS server does this laptop have right now?",
      basis: "work",
      short: "A new device has no address, so it sends a DHCP discover to everyone in the local network. A server offers an address, the device requests it, and the server acknowledges. With the address come the mask, the router and the DNS server, all lent for a time, the lease. Then it uses ARP to find the router, asks DNS for the site's name, and connects. If no DHCP server answers, a Windows laptop shows an address that starts with 169.254. A Linux server often shows none.",
      points: [
        "Four messages: discover, offer, request, acknowledge.",
        "DHCP gives the address, mask, router and DNS server.",
        "The address is lent for a lease and renewed at half time.",
        "169.254.x.x means no DHCP server answered. A Linux server often shows no address instead.",
        "Then ARP for the router, a DNS lookup, and the connection."
      ],
      s: "rfc-2131 rfc-3927 rfc-826 man-ipconfig man-resolvectl vpc-dhcpoptionsetconcepts vpc-dhcpoptionset"
    },
    {
      id: "usernet",
      group: "found",
      imp: "more",
      title: "A user has no internet, no Wi-Fi or no VPN",
      terms: ["dhcp", "link-local-address", "default-gateway", "dns", "nslookup"],
      what: "Help desk and IT support interviews often start here: one person cannot get online, or the VPN connects and nothing inside works. Work from the device outward: the link, the address, the router, then names. Ask early whether other people have the same problem, because that decides where you look.",
      why: "Help desk and IT support interviews often start with this case, and the same order works for a VPN user who connects but reaches nothing inside. An AWS interviewer quoted in the research also asks candidates to explain things to someone who doesn't know the subject, which this case tests.",
      table: {
        head: ["Check", "On Windows", "What it tells you"],
        rows: [
          ["Is it only this user?", "Ask, or try a second device", "One user: the device. Everyone: the network"],
          ["The link", "Wi-Fi on, airplane mode off, cable in", "No link, and nothing above it can work"],
          ["The address", "`ipconfig /all`", "169.254.x.x: no DHCP answer. It also shows the mask, the gateway, the DNS servers and the lease"],
          ["The router", "`ping` the default gateway", "No reply: the problem is between the device and the router"],
          ["Names", "`nslookup example.com`", "Works by IP address but not by name: DNS"]
        ]
      },
      breaks: [
        "Only one user has no Wi-Fi: the saved network, the password, the driver, or power saving on the adapter. Forget the network and join it again. [[man-wifiwin]]",
        "Wi-Fi drops at random: power saving on the adapter, an old driver, or a crowded band. Try the other band, 2.4 or 5 GHz. [[man-wifiwin]]",
        "Connected to Wi-Fi, but no internet: read the address. 169.254.x.x means that no DHCP server answered. [[rfc-3927 man-ipconfig]]",
        "On the VPN, internal sites fail by name but open by IP address: the laptop still asks a DNS server that does not know the internal names.",
        "On the VPN, internal addresses fail too: the route for that network is missing. With split tunnel, only the networks on the VPN's list go into the tunnel. [[cvpn-split-tunnel-vpn]]"
      ],
      checks: [
        "`ipconfig /all` shows the full setup of every adapter: address, mask, default gateway, DHCP server, DNS servers and the lease. [[man-ipconfig]]",
        "`ipconfig /release` and then `ipconfig /renew` ask DHCP again. `ipconfig /flushdns` empties the saved DNS answers. [[man-ipconfig]]",
        "`Resolve-DnsName NAME -Server 10.0.0.2` in PowerShell asks one DNS server directly, for example the company's server behind the VPN. [[man-resolvedns]]"
      ],
      next: [
        { q: "Only this one user has no Wi-Fi. Others in the room are fine. What next?", a: "The network works, so it is this device or its settings. Check that Wi-Fi is on and airplane mode off, then forget the network and join it again with the password. If it still fails, try the device on another network, update or reinstall the adapter's driver, and as the last step run a network reset. [[man-wifiwin]]" },
        { q: "The Wi-Fi drops every few minutes, at random. What do you look at?", a: "Power saving on the Wi-Fi adapter, which can switch it off, and the driver. Then the radio: a weak signal far from the access point, or a crowded channel. Moving to the other band, 2.4 or 5 GHz, is a quick test. [[man-wifiwin]]" },
        { q: "On the VPN, the user reaches nothing inside. How do you tell routing, DNS and split tunnel apart?", a: "Try an internal server by IP address first. If the address works and the name doesn't, it's DNS: the laptop's DNS server doesn't know internal names. If the address fails too, it's routing: with split tunnel, only the networks on the VPN's list go into the tunnel, so a missing one gets lost on the internet. If the user also loses the internet, the VPN probably takes all traffic and gives it no way out. [[cvpn-split-tunnel-vpn cvpn-no-internet-access]]" },
        { q: "How would you explain the DNS part to a user who is not technical?", a: "The VPN opens the door to the office, but your laptop still asks the home phone book for office names, and that book does not have them. We will tell the laptop to use the office phone book while the VPN is on." },
        { q: "The internet is slow for one user. Where do you start?", a: "Compare. Is it slow on a cable too, and on another device? A ping to the gateway with times that jump around points to Wi-Fi. A long pause before every site starts points to DNS. If only one site is slow, look at that site or the way to it. [[man-wifiwin man-ping]]" }
      ],
      q: "A user calls: \"I have no internet.\" Walk me through it.",
      a: "First I ask if anyone near them has the same problem, because that decides where I look. If the whole office is down, it is the network, and I check the router and the provider's line. If it is only this user, I work from the device outward. Is Wi-Fi on, airplane mode off, the cable in? Then I have them run ipconfig with the option all, and read the address back to me. An address that starts with 169.254 means that no DHCP server answered, so I renew the lease and check the Wi-Fi or the port. A normal address with a gateway means that I ping the gateway next. No reply means the problem sits between the laptop and the router. If the gateway answers, I try a name. If an IP address works but a name does not, it is DNS, and I read the DNS servers in the same output. I say each step in plain words, and I tell the user what I found before I move on, so they know what is happening.",
      basis: "know",
      short: "First I ask if anyone near them has the same problem. Everyone means the network; one user means the device. Then I work outward. Wi-Fi on, airplane mode off, cable in? Then ipconfig /all. A 169.254 address means no DHCP answer, so I renew the lease. A normal address means I ping the gateway. If it answers, I try a name. If an IP address works but a name doesn't, it's DNS.",
      points: [
        "Ask first: only this user, or everyone?",
        "Work from the device outward: link, address, router, names.",
        "ipconfig /all shows the address, gateway and DNS servers.",
        "169.254.x.x means that no DHCP server answered.",
        "An IP address works but a name fails: DNS."
      ],
      s: "man-ipconfig rfc-2131 rfc-3927 man-wifiwin man-ping man-resolvedns cvpn-split-tunnel-vpn"
    },
    {
      id: "mtu",
      group: "found",
      imp: "less",
      title: "MTU and fragmentation",
      what: "MTU (maximum transmission unit) is the biggest packet that a link can carry, in bytes. A packet that is too big is cut into pieces, called fragments, or it is dropped.",
      why: "\"Small things work, big things hang\" shows up with VPNs and with internet traffic, where the limit drops from 9001 to 1500 or less. MTU is named in 2 of 20 interview reports in the research, so it's less common, but quick to spot once you know the pattern.",
      more: [
        "Inside a VPC it is 9001. Through a transit gateway or peering between Regions it is 8500. Through an internet gateway it is 1500. In a Site-to-Site VPN it is 1446."
      ],
      breaks: [
        "A router drops a big packet and reports it with ICMP. A firewall blocks that report. The sender never learns, and big transfers hang.",
        "A VPN adds its own header, so less room is left for data.",
        "A NAT gateway does not pass on pieces of TCP or ICMP packets."
      ],
      checks: [
        "`ping -M do -s 1472 host` on Linux. 1472 plus 28 bytes of headers is 1500. `-M do` means: never split.",
        "`tracepath host` shows the packet size along the path.",
        "Fix: on an AWS Site-to-Site VPN, lower the segment size (MSS) on the VPN device to 1406 or less. On other paths, allow ICMP type 3 code 4 (\"too big\").",
        "`ip link show ens5` shows the packet size of the interface, and the last line of `tracepath -n example.com` shows the size that the path carries, for example `pmtu 1500`. [[ec2-network-mtu]]",
        "Through an AWS VPN, `ping -c 1 -M do -s 1418 10.0.1.25` should pass, because 1418 plus 28 is 1446, and `-s 1419` should fail. `sudo tcpdump -nn -c 3 -i ens5 'tcp[tcpflags] & tcp-syn != 0'` shows the MSS in the first packet of each new connection, so you see whether the office device lowered it. [[vpn-cgw-best-practice]]"
      ],
      next: [
        { q: "What is the difference between MTU and MSS?", a: "MTU is the biggest whole packet a link carries, and MSS is the biggest piece of TCP data in one segment. So the MSS should be the MTU minus the IP and TCP headers, 40 bytes for IPv4 without options: 1460 for a 1500-byte MTU. Each side announces its MSS only in its SYN, which is why a VPN device can lower it to fit the tunnel. [[rfc-9293]]" },
        { q: "Why is 1472 the test size for a 1500-byte path?", a: "Because ping adds 28 bytes of headers: 20 for IPv4 and 8 for ICMP. 1472 plus 28 is 1500, one full packet. With `-M do`, a packet that is too big fails instead of being split. [[man-ping rfc-791 rfc-792]]" },
        { q: "Inside a VPC the MTU is 9001. Why does internet traffic use 1500?", a: "An internet gateway forwards packets up to 1500 bytes only, so AWS recommends 1500 for internet traffic. Path MTU Discovery normally makes the sender adapt, but it needs the ICMP \"too big\" message to come back. A network ACL that denies ICMP can block it even when the security group allows it. [[ec2-network-mtu vpc-path-mtu-discovery]]" },
        { q: "`SELECT 1` works, but a bigger query hangs, and only over the VPN. What do you suspect?", a: "The same thing. The answer of `SELECT 1` fits in one small packet, and a big result fills whole packets. Test it with a long text that reads no table: `psql ... -c \"select repeat('x', 100000)\"`. If that hangs too, the tables and the query plan are innocent. If the session in the database waits to send to the client, the query isn't the slow part." }
      ],
      deep: [
        "AWS Site-to-Site VPN does not support path MTU discovery, so waiting for the ICMP message does not help there. Only the smaller segment size does.",
        "The 1446 and 1406 bytes of an AWS VPN are for its default settings. Other encryption settings and NAT traversal leave less room, down to packets of 1406 and an MSS of 1366. So the right MSS depends on the settings of the tunnel.",
        "AWS recommends that the office device splits a packet that is too big before it encrypts it, and that it clears the \"don't fragment\" flag, because some programs do not handle the ICMP message.",
        "Database traffic normally marks its packets \"don't fragment\", so a packet that is too big is dropped and not split. [[ec2-network-mtu]]"
      ],
      q: "Login works, but big downloads hang. What is your theory, and how do you prove it?",
      a: "My theory is packet size. The handshake and a login use small packets. A download uses full ones. If one link on the way is smaller, the full packets are dropped. Normally a router sends back \"too big\", and the sender adapts. If a firewall blocks that message, the sender keeps trying, and the download hangs. I prove it with ping. I send a packet of 1500 bytes that may not be split. If it fails, I go down until it passes. That number is the real limit of the path. Then I fix the cause. On an AWS Site-to-Site VPN, I set a smaller segment size on the VPN device, because this VPN does not support the \"too big\" message. On other paths, I allow that message in the firewall. I supported VPN users at Volvo Cars. I cannot say that I solved this fault there. But I know where it hides: in tunnels, because they leave less room.",
      basis: "work",
      short: "My theory is packet size. A login uses small packets; a download uses full ones. If one link on the path is smaller, full packets get dropped. A router should send back \"too big\", but if a firewall blocks that ICMP message, the sender never learns. I prove it with ping, don't fragment, size 1472, and go down until it passes. Then I lower the segment size on the VPN, or allow the message.",
      points: [
        "Small packets work, and full-size packets get dropped.",
        "A blocked ICMP \"too big\" message breaks path MTU discovery.",
        "Test with ping, don't fragment, size 1472, then go down.",
        "Tunnels such as VPNs leave less room for data.",
        "Fix: lower the MSS, or allow ICMP type 3 code 4."
      ],
      s: "ec2-network-mtu vpc-path-mtu-discovery rfc-1191 vpn-vpn-limits tgw-transit-gateway-quotas vpc-nat-gateway-troubleshooting man-ping"
    },
    {
      id: "deeper",
      group: "found",
      imp: "more",
      title: "When they stop you and go deeper",
      terms: ["handshake", "ephemeral-port", "round-trip-time", "sni", "cipher-suite", "time-to-first-byte"],
      what: "After \"what happens when you open a website\", the interviewer often picks one step and asks for more. They ask until you no longer know, and that is normal. Practice the main answer in three lengths: one minute, three minutes with one detail for each step, and one step in depth.",
      why: "Interviewers often go deeper until you stop: ten people in the research describe it, eight of them for Amazon or AWS jobs. \"I don't know this part, and here is how I'd find out\" is a good answer; a confident wrong one is not.",
      table: {
        head: ["They ask", "Short answer"],
        rows: [
          ["Why does DNS mostly use UDP?", "One short question, one short answer. No handshake is needed. Long answers move to TCP."],
          ["How does the laptop know its router?", "From its network settings, which it got from DHCP. ARP then finds the router's hardware address."],
          ["What does the browser check in the certificate?", "The name, the dates, and a chain that ends at a company the device trusts."],
          [
            "Why does TLS use two kinds of keys?",
            "A key pair proves who the server is. One shared key then encrypts the data, because that is faster."
          ],
          [
            "One server has many sites. How does it know which one you want?",
            "The client says the name twice: at the start of TLS (SNI) and in the request (the `Host` header)."
          ],
          [
            "Two tabs open the same site. Do they use the same port?",
            "On the server, yes: 443. On your side, each connection has its own temporary port. With HTTP/2, many requests can also share one connection."
          ],
          [
            "What if you type http and not https?",
            "Firefox and Chrome now try https on port 443 first. If that fails, Firefox uses port 80. Chrome asks the user first, since version 154. A tool like `curl` goes to port 80 at once. There, many sites answer with a redirect, such as 301, to the https address."
          ],
          ["Why is the second visit faster?", "The address, the connection and many files are still there."]
        ]
      },
      breaks: [
        "You guess. Then the next question shows it. Say \"I do not know this part. I would look it up in ..., or test it with ...\"",
        "You recite all seven layers. They want to see how you use them."
      ],
      checks: ["Say the whole path out loud in 90 seconds. Then let somebody stop you at any step."],
      next: [
        { q: "HTTP forgets everything between requests. So how does the site know that you are signed in?", a: "With a cookie. The server sends a `Set-Cookie` header in its answer, the browser keeps the value, and it sends it back in a `Cookie` header with later requests to that site. A cookie marked `Secure` goes only over https, and one marked `HttpOnly` is hidden from the page's scripts. [[rfc-6265 rfc-9110]]" },
        { q: "The first byte has arrived. What does the browser do with the page?", a: "It reads the HTML and finds the other files it names: styles, scripts and pictures. It asks for each one, and with HTTP/2 these requests share one connection side by side, so they do not wait for each other. Files it saved on the last visit may need no request at all. [[rfc-9113 rfc-9110]]" }
      ],
      q: "You said that the browser opens a connection to port 443. Go deeper: what happens between the first packet and the first byte of the page?",
      a: "First the TCP handshake. My side sends a SYN from a temporary port to port 443. The server answers with SYN-ACK, and my side confirms with an ACK. That costs one round trip, so a far server is slower here. Then TLS. My browser sends the name of the site and the encryption methods that it knows. The server chooses one and sends its certificate. My browser checks the name, the dates and who signed it. Both sides now have the same keys. With TLS 1.3 this costs one more round trip. After that, the browser sends the HTTP request. From here the time belongs to the server: a load balancer, the app and perhaps a database. When their answer starts to arrive, that is the first byte. curl can print the time of each step. So if somebody says that a site is slow, I do not guess. I look at which step takes the time: the name, the connection, the certificate or the app.",
      basis: "know",
      short: "First the TCP handshake, from a temporary port to 443. That's one round trip, so a far server is slower here. Then TLS: the browser sends the site name and the methods it knows, the server picks one and sends its certificate, and both sides agree on keys. With TLS 1.3 that's one more round trip. Then the HTTP request. From there the time belongs to the server, until the first byte arrives.",
      points: [
        "The TCP handshake costs one round trip.",
        "TLS 1.3 adds one more round trip.",
        "The browser sends the site name (SNI) and checks the certificate.",
        "After the request, the time belongs to the server.",
        "curl's timings show which step is slow."
      ],
      s: "rfc-9293 rfc-8446 rfc-1035 rfc-2131 rfc-826 rfc-6066 rfc-9110 rfc-9113 man-curl b-firefox136 b-chrome154"
    },
    {
      id: "dns",
      group: "web",
      imp: "more",
      title: "DNS: from a name to an address",
      terms: ["dns", "recursive-resolver", "root-server", "tld", "authoritative-name-server", "ttl"],
      what: "DNS turns a name such as www.example.com into an IP address. Your device asks a **resolver**, and the resolver asks the root servers, then the servers for .com, and then the name servers of example.com.",
      why: "DNS is one of the two topics named most: 16 of 24 AWS cloud support postings and 12 of 20 interview reports in the research. Blaming the app when DNS is set up wrongly is a classic mistake that an AWS support insider names.",
      more: [
        "The name servers that hold the real records are called **authoritative**. A resolver only keeps copies.",
        "Your device asks a **recursive** question: \"Give me the final answer.\" The resolver asks the others in an **iterative** way: each one only says whom to ask next."
      ],
      breaks: [
        "**NXDOMAIN**: the name does not exist, at least not in the zone that was asked. Look for a typing error or a missing record.",
        "**SERVFAIL**: the resolver could not get a good answer from the domain's name servers.",
        "**An empty answer**: the name exists, but not with this record type.",
        "**No answer**: the DNS server cannot be reached. Check port 53, UDP and TCP."
      ],
      checks: [
        "`dig www.example.com` shows the status, the answer and the TTL.",
        "`dig +trace www.example.com` walks the path from the root servers by itself."
      ],
      next: [
        { q: "What do you read in the output of dig?", a: "The status first: NOERROR, NXDOMAIN or SERVFAIL. Then the answer section, with the address and the TTL in seconds. The line SERVER says who answered. The flag `aa` means that the answer came from a server that holds the zone itself, not from a saved copy. [[man-dig rfc-1035]]" },
        { q: "The name works for you, but not for one user. Where do you look?", a: "At their side, because the record itself is fine. Which resolver does their device ask, and does it have an old copy? Is there a line for the name in their hosts file? Is it a company name that only the internal DNS knows? I compare `dig name @their-resolver` with `dig name @authoritative-server`. [[man-dig man-hosts rfc-1034]]" },
        { q: "People say a DNS change needs time to propagate. What really happens?", a: "Nothing is pushed out to the world. First the provider's own name servers get the change, which at Route 53 usually takes less than a minute. After that, every resolver that saved the old answer keeps using it until its TTL runs out. So the old TTL decides how long the change takes. [[r53-best-practices-dns rfc-1034]]" },
        { q: "What is anycast, and why do DNS servers use it?", a: "Many sites announce the same address, and routing sends each user to one of them. The 13 root server names are served by more than 2,000 such sites. The catch: a routing change can move a user to another site, and that can break a long TCP connection. [[root-servers-root-servers]]" },
        { q: "What are primary and secondary DNS servers?", a: "They serve the same zone. The primary server has the original records, and the secondary servers copy them, so the domain still works when one server is down. Copying is called a zone transfer. The serial number in the SOA record tells a secondary server whether the zone changed. The primary can tell it at once with a NOTIFY message; without it, the secondary checks when the refresh time in the SOA record is up. AXFR copies the whole zone, and IXFR only the changes. In the network settings of a laptop, the words mean something else: the second DNS server is asked only when the first one does not answer." }
      ],
      deep: [
        "**An employer that runs DNS itself may ask about the root key, which changed in 2026.** Each resolver that checks signatures keeps a copy of the root zone's top key, the trust anchor. The new key, KSK-2024 (key tag 38696), has signed the root zone since October 11, 2026. A resolver that still trusts only the old one, KSK-2017, answers SERVFAIL, even for names that are not signed. Resolvers with automatic updates (RFC 5011) took the new key by themselves. The old key is to be marked as revoked on January 11, 2027 and removed on March 22, 2027 (as of December 2026). PTI, an affiliate of ICANN, holds the top key (KSK). Verisign holds the zone signing key (ZSK), maintains the root zone, and runs the .com registry and two of the 13 root server names. [[rfc-editor-rfc5011]]"
      ],
      q: "How does DNS turn a name into an address, all the way from the root servers?",
      a: "The browser first looks in its own saved answers, and the operating system does the same. If there is nothing, the device asks a resolver, usually the one from the company or the internet provider. If the resolver has no copy, it asks step by step. A root server names the servers for .com. Those name the servers for my domain. My name servers give the real address, together with a TTL, the time that others may keep it. The resolver saves the answer and passes it on. Then the browser opens a TCP connection to that address. So when a name fails, I ask who gave the wrong answer: my name servers, or somebody with an old copy. The site I work on at Proptimal uses Cloudflare for DNS, with the CDN in front. So the address that users get is not the one of my app. It is important to know that before you test.",
      basis: "work",
      short: "The browser and the operating system check their saved answers first. If there's nothing, the device asks a resolver, usually the company's or the provider's. With no copy, the resolver asks step by step: a root server names the .com servers, those name my domain's name servers, and those give the address with a TTL. The resolver saves it and passes it on. Then the browser opens a TCP connection.",
      points: [
        "Browser and operating system caches come first.",
        "The device asks a recursive resolver for the final answer.",
        "The resolver asks the root, then .com, then the domain's own servers.",
        "The answer comes with a TTL, and copies are kept that long.",
        "When a name fails, ask who gave the wrong answer."
      ],
      s: "rfc-1034 rfc-1035 rfc-2308 r53-welcome-dns-service man-dig youtube-watch-2"
    },
    {
      id: "records",
      group: "web",
      imp: "less",
      title: "DNS record types",
      what: "A DNS record is one entry in a zone, the list of names for one domain. Its type says what it holds: an address, another name, a mail server and so on.",
      why: "Customers who point a bare domain at a load balancer hit the CNAME rule at once. Name servers at the registrar that don't match the zone explain many \"my DNS change has no effect\" cases.",
      table: {
        head: ["Type", "It holds", "Watch out"],
        rows: [
          ["A, AAAA", "An IPv4 or IPv6 address", "If AAAA exists, clients try IPv6"],
          ["CNAME", "Another name", "Not allowed at the top of a domain"],
          ["Alias", "An AWS resource (Route 53 only)", "Allowed at the top of a domain"],
          ["NS", "The name servers of the zone", "Must match the registrar"],
          ["MX, TXT", "Mail servers, free text", "TXT often proves who owns a domain"],
          ["SOA, PTR", "Zone settings, address to name", "SOA says how long \"no such name\" is kept"]
        ]
      },
      breaks: [
        "A CNAME for example.com itself, without www, is refused.",
        "The NS records at the registrar do not match the zone that you edit. Your changes then have no effect."
      ],
      checks: ["`dig NS example.com`, `dig CNAME www.example.com`", "`aws route53 list-resource-record-sets --hosted-zone-id Z123`", "After a move to Route 53, compare two lists: the zone's four name servers, `aws route53 get-hosted-zone --id Z0123456789ABC --query DelegationSet.NameServers --output text`, and the ones that the .com servers name for the domain, `dig +trace www.example.com`. If they differ, correct the list at the registrar. [[r53-troubleshooting-domain-unavailable]]"],
      next: [
        { q: "A customer wants example.com, without www, to point to a load balancer. A CNAME is refused. What do you suggest?", a: "I'd suggest a Route 53 alias record. The top of the domain, the zone apex, already has records such as the name servers, and a CNAME can't stand next to other records. That's a DNS rule, not an AWS one. An alias points to an AWS resource, such as a load balancer or CloudFront, and returns its current addresses. It's allowed at the apex, free for these targets, and follows the load balancer's changes." },
        { q: "How is an alias different from a CNAME for the client?", a: "With an alias, Route 53 answers directly with the target's addresses; with a CNAME, the resolver must ask again. In `dig`, an alias shows up as an A or AAAA record, and a CNAME as a CNAME. Route 53 charges for CNAME queries, and a CNAME to another Route 53 record counts as two queries. [[r53-resource-record-sets-choosing-alias-non-alias]]" },
        { q: "The domain is registered elsewhere. How does Route 53 become its DNS?", a: "At the registrar, set the four name servers that Route 53 lists for the hosted zone. Until then, edits in Route 53 change nothing, because the world still asks the old servers. Resolvers often keep the old name servers for 24 to 48 hours, so plan for that. [[r53-troubleshooting-domain-unavailable r53-troubleshooting-new-dns-settings-not-in-effect]]" },
        { q: "Can you set the TTL of an alias record?", a: "Not when it points to an AWS resource. Route 53 then uses that resource's default TTL. An alias to another record in the same zone uses the TTL of that record. [[r53-resource-record-sets-choosing-alias-non-alias]]" },
        { q: "A customer moved their DNS to Route 53 yesterday. Today the site does not load for many users. Where do you look?", a: "I find out which name servers the internet uses for the domain, and compare them with the four of the hosted zone. If they differ, the registrar still names the old DNS service, or another hosted zone with the same name, which happens easily when there are two. If they match, I ask one of the four directly. A right answer there, while some resolvers still give the old one, means saved copies, and only waiting helps: resolvers keep the name servers of a domain for up to 2 days. [[r53-troubleshooting-domain-unavailable]]" }
      ],
      deep: [
        "One more type is CAA: it says who may issue certificates for the domain. Outside AWS, some DNS providers have their own way around the CNAME rule for the bare domain, called flattening."
      ],
      q: "Which DNS record types do you know, and what is each one for?",
      a: "A and AAAA hold the IPv4 and the IPv6 address of a name. A CNAME points one name to another name. NS lists the name servers of the zone. MX names the mail servers, and TXT holds free text, often to prove who owns the domain. A typical case: a customer wants example.com, without www, to point to a load balancer, and a CNAME is refused. I would suggest an alias record. The top of a domain, also called the zone apex, already has other records, such as the name servers. A CNAME says \"this name is only another name for that one\", so it cannot stand next to them. That is a rule of DNS, not of AWS. An alias is a special record in Route 53. It points to an AWS resource, such as a load balancer or CloudFront, and gives back its current addresses. It is allowed at the top of the domain. It also costs nothing for these targets, and it follows when the load balancer changes its addresses. So nobody should write those addresses down by hand. For www, both a CNAME and an alias work. I have worked with Cloudflare for DNS, not with Route 53 in production. But the rule about the top of the domain is the same everywhere.",
      basis: "know",
      short: "A and AAAA hold the IPv4 and the IPv6 address of a name. A CNAME points one name to another name. NS lists the name servers of the zone, and they must match the ones at the registrar. MX names the mail servers. TXT holds free text, often to prove who owns the domain. A CNAME isn't allowed at the top of a domain, so for example.com itself I use a Route 53 alias to the load balancer.",
      points: [
        "A and AAAA: the IPv4 and the IPv6 address of a name.",
        "CNAME: another name. NS: the name servers of the zone.",
        "MX: the mail servers. TXT: free text, often to prove who owns the domain.",
        "A CNAME can't exist at the zone apex.",
        "A Route 53 alias record can, and points to an AWS resource."
      ],
      s: "r53-resourcerecordtypes r53-resource-record-sets-choosing-alias-non-alias rfc-2308 rfc-1034"
    },
    {
      id: "ttl",
      group: "web",
      imp: "more",
      title: "DNS TTL and caching",
      terms: ["ttl", "dns-record", "a-record", "recursive-resolver", "curl"],
      what: "TTL (time to live) is the number of seconds for which others may keep a DNS answer. Until it runs out, resolvers, devices and browsers can go on with the old answer.",
      why: "\"I changed DNS, but users still reach the old server\" is common enough that AWS has a troubleshooting page for it, and an old saved answer is one of the main reasons. Negative caching also explains why a brand new name can stay missing for a while.",
      breaks: [
        "After a change, some users reach the old address until the TTL has run out.",
        "\"No such name\" is kept as well. This is called **negative caching**. If you look up a name before you create it, it stays missing for a while.",
        "Some programs keep an address much longer. Java has its own DNS cache, and AWS recommends 5 seconds there.",
        "Somebody wrote down the IP address of a load balancer. Those addresses change.",
        "Only the A record was changed, and the AAAA record was forgotten. Then users with IPv6 still go to the old server."
      ],
      checks: ["Run `dig` twice. If the TTL counts down, you see a saved copy.", "Compare it with `dig www.example.com @<authoritative server>`."],
      next: [
        { q: "Which TTL would you choose for a record?", a: "It is a trade-off. A short TTL means that changes reach users fast, but resolvers ask more often, which costs more queries. A long one is faster and cheaper for users, but a change takes longer. AWS names 60 or 120 seconds for records that must move fast in a failover, and an hour to a day for records that rarely change, such as NS and MX. [[r53-best-practices-dns]]" },
        { q: "You lowered the TTL in time, but a few users still reach the old server. Why?", a: "Something on their side keeps the answer longer. A program can have its own cache; Java is the known case, and AWS says to set its TTL by hand. Or the user has the old address in the hosts file. Ask the user to empty the saved answers, test with `dig`, and look at the hosts file. [[sdk-for-java-developer-guide-jvm-ttl-dns man-hosts man-dig]]" },
        { q: "How do you empty the DNS cache on a computer?", a: "On Windows, `ipconfig /flushdns`. On Linux with systemd-resolved, `resolvectl flush-caches`. The browser may keep its own copy, so test again in a new window or with `curl`. [[man-ipconfig man-resolvectl]]" },
        { q: "A customer added app.example.com an hour ago with a TTL of 60 seconds. It works for you, but they get \"no such name\". Why?", a: "They looked the name up before it existed, so their resolver keeps the \"no\". Its time is the smaller of the SOA record's TTL and its minimum field, not the TTL of the new record. `dig` against their resolver shows the SOA record in the NXDOMAIN reply, with the seconds that are left. 2,400 seconds are 40 minutes. They wait, or use another resolver meanwhile. Next time, create the record before anybody looks it up." }
      ],
      deep: [
        "**The zone owner sets the TTL.** Every record carries a TTL in seconds, chosen by whoever manages the zone. [[rfc-1034]]",
        "**Resolvers keep a copy for that long.** A second `dig` to the same resolver often shows a smaller TTL: the time its saved copy has left. [[rfc-1034 man-dig]]",
        "**At zero the copy is dropped,** and the next question goes to the domain's own name servers again. Until then, users of that resolver don't see a change. [[rfc-1034]]",
        "**\"No such name\" is kept too.** Its time comes from the zone's SOA record: the smaller of the SOA's own TTL and its minimum field. [[rfc-2308]]",
        "**Programs can keep their own copy.** The JVM has its own DNS cache, so AWS says to set its TTL by hand. [[sdk-for-java-developer-guide-jvm-ttl-dns]]",
        "With the default SOA record of Route 53, \"no such name\" is kept for up to 15 minutes."
      ],
      q: "You will move a site to a new IP address on Saturday at 10:00. How do you prepare DNS?",
      a: "I start days before. I look at the TTL. If it is one day, I lower it to 60 seconds at least one day before the move. The old TTL has to run out first, so that everyone has picked up the short one. On Saturday I check that the new server works. I use curl with the resolve option, so that I test the real name against the new address before users see it. Then I change the record. Within a minute or two most users are on the new server. I keep the old server running, because some programs keep addresses longer than they should. I watch its log. When nobody comes any more, I turn it off and raise the TTL again. At Proptimal I use Cloudflare for DNS, so I would do the same steps there.",
      basis: "work",
      short: "Days before, I check the TTL. If it's one day, I lower it to 60 seconds at least a day ahead, so the old TTL runs out and everyone has the short one. On Saturday I test the new server with curl and the resolve option, the real name against the new address. Then I change the record. I keep the old server running and watch its log, and raise the TTL again later.",
      points: [
        "Lower the TTL at least one old TTL before the change.",
        "Test the new server with curl --resolve first.",
        "Keep the old server until its traffic stops.",
        "Some programs, such as Java, keep addresses longer than the TTL.",
        "Raise the TTL again afterwards."
      ],
      s: "r53-best-practices-dns rfc-2308 r53-troubleshooting-new-dns-settings-not-in-effect elb-how-elastic-load-balancing-works sdk-for-java-developer-guide-jvm-ttl-dns man-curl"
    },
    {
      id: "tls",
      group: "web",
      imp: "more",
      title: "TLS and certificates",
      terms: ["tls", "certificate", "certificate-authority", "certificate-chain", "subject-alternative-name", "cname"],
      what: "TLS encrypts the connection and proves that the server is the one you asked for. The proof is a **certificate**: a file with the server's names, signed by an authority that your device trusts.",
      why: "Certificates are named in 7 of 20 interview reports in the research. A certificate error tells you that the connection itself worked, and public certificate lifetimes are getting shorter, so renewal has to be automatic.",
      more: [
        "**Why two kinds of keys?** The certificate belongs to a key pair: one key is public, and the other one stays secret on the server. With it, the server proves who it is. This is called **asymmetric**. The data itself is encrypted with one key that both sides share. They agree on it in the handshake. This is called **symmetric**, and it is faster.",
        "**Post-quantum key exchange.** New systems now add X25519MLKEM768 to TLS 1.3, a way to agree on the key that a future quantum computer can't break: OpenSSL since 3.5 (April 2025), and Apple's systems since iOS 26 and macOS Tahoe 26. A server that does not support it simply picks another option. Some old servers fail, because their TLS code cannot read the larger first message. So when only the newest phones or laptops fail to connect, suspect this first. [[man-opensslnews man-applepq]]"
      ],
      breaks: [
        "The certificate has expired.",
        "The name is not on its list, the **SAN** (subject alternative name). `*.example.com` covers www.example.com, but not example.com or a.b.example.com.",
        "The chain is not complete. The server forgot to send the certificate in the middle, so some clients cannot check it.",
        "The two sides share no TLS version or **cipher suite**, a set of encryption methods. The handshake fails.",
        "An old client does not say which name it wants (**SNI**, server name indication). It then gets the default certificate.",
        "One server says that every certificate is bad: its clock is wrong, or its list of trusted authorities is too old. `timedatectl` shows the clock.",
        "The certificate was renewed, but the server was not reloaded and still sends the old one. Compare the end date in the file with the end date that the server sends.",
        "The name stands only in the old common name field. Clients read only the list of subject alternative names. [[rfc-editor-rfc9525]]",
        "HSTS: once a browser has seen this header, it does not let the user click past a certificate error. [[developer-strict-transport-security]]",
        "The wildcard fits, and one host name still fails: that name may point to an old server with another certificate. Check the address first."
      ],
      checks: [
        "`openssl s_client -connect www.example.com:443 -servername www.example.com </dev/null | openssl x509 -noout -text`. Look for \"Not After\" and \"Subject Alternative Name\".",
        "Console: Certificate Manager (ACM), status and renewal. As of December 2026, a public certificate from ACM is valid for 198 days. The public limit falls to 100 days on March 15, 2027, and ACM had announced no change for that by December 23, 2026. [[man-acm198 man-acmhistory man-cabsc081]] `aws acm describe-certificate --certificate-arn <arn>`"
      ],
      next: [
        { q: "Walk me through the TLS 1.3 handshake.", a: "In TLS 1.3, the client sends a Client Hello: its TLS versions and cipher suites, its half of the key exchange, and the site name (SNI). The server answers with its choice and its half of the key (Server Hello). Everything after that is encrypted: its certificate, a signature that proves it holds the private key, and a Finished message. The client checks all three and sends its own Finished: one round trip before the request. [[rfc-8446 rfc-6066]]" },
        { q: "Users get a certificate warning. If they click it away, the site works. Where do you look?", a: "If it works after the click, the network, server and app are fine: only the proof of identity fails. I check three things on the certificate users really get: the dates, the name and the chain. A wildcard covers one level, so star dot example.com doesn't cover example.com. A missing middle certificate fails on some devices. Then I ask who shows it: with a CDN or load balancer in front, it's theirs." },
        { q: "A browser accepts the certificate, but a script on a server says \"unable to get local issuer certificate\". Why?", a: "The script cannot build the chain to an authority it trusts. Most often the server does not send the certificate in the middle, and the script does not go and find it. Or the server's list of trusted authorities is old. `openssl s_client -showcerts` shows what the server really sends. Fix the chain on the server, not the check in the script. [[man-openssl man-opensslerr]]" },
        { q: "What is mutual TLS?", a: "Normally only the server shows a certificate. With mutual TLS, the server also asks the client for one and checks it, so both sides prove who they are. It is used between services and for partner APIs. A failure then often means that the client sent no certificate, or one that the server does not trust. [[rfc-8446]]" },
        { q: "What does HTTPS give you that plain HTTP does not?", a: "Three things. Proof of who answers: the server always proves its identity, and the client only if the server asks for it. Secrecy: people on the path, such as others in a public Wi-Fi, cannot read the data. Integrity: nobody can change the data on the way without being noticed. Plain HTTP has none of these." },
        { q: "In plain words, what does a certificate prove?", a: "That an authority which the client trusts has checked that whoever runs this server controls this name. It says nothing about whether the business is honest." },
        { q: "A customer asks how to turn off certificate checks in a script. What do you say?", a: "Python's `verify=False` accepts any certificate, so somebody in the middle can read the traffic. I use it once to confirm the cause, never as the fix. The fix is on the server: the full chain file, with the server's own certificate first, and a reload. If the certificate comes from a private authority, the script gets the right CA bundle. [[requests-advanced nginx-configuring-https-servers]]" }
      ],
      deep: [
        "How each fault looks. Expired: curl says \"certificate has expired\", and Chrome shows CERT_DATE_INVALID. Wrong name: Chrome shows CERT_COMMON_NAME_INVALID. Self-signed or unknown root: Chrome shows CERT_AUTHORITY_INVALID. curl ends with exit code 60 in these three cases. Incomplete chain: Python says \"unable to get local issuer certificate\", while a desktop browser and curl on a Mac often work."
      ],
      q: "How do certificates and the TLS handshake work?",
      a: "TLS encrypts a connection and proves who the server is. The client says which versions it knows, names the site, and sends its half of a key exchange. The server answers with its half, its certificate, and a signature that proves it holds the private key. From the two halves, both sides work out the same key. The client checks the signature, the dates, the name, and the chain to an authority that it trusts. Then the HTTP request goes out encrypted. When users get a warning, the connection itself works, and only the proof of identity fails. There are three main causes: the date, the name and the chain. I look at the certificate that users really get. Has it expired? Is the exact name on it? A wildcard covers only one level, so star dot example.com does not cover example.com itself. Does the server send the full chain? If not, only some devices accept it. Then I ask who shows it. With a CDN or a load balancer in front, it's not the one on the web server. If ACM should have renewed it, I check if the CNAME record for the proof is still in DNS. Once it has expired, I need a new one. The site I work on at Proptimal is behind Cloudflare's CDN, so I'd start with that certificate.",
      basis: "work",
      short: "TLS encrypts a connection and proves who the server is. The client says which versions and ciphers it knows, names the site, and sends its half of a key exchange. The server answers with its half, its certificate, and a signature that proves it holds the private key. From the two halves, both sides work out the same key. The client checks the signature, the dates, the name, and the chain to a trusted authority. Then the HTTP request goes out encrypted.",
      points: [
        "The client sends its TLS versions, the site's name and half of a key.",
        "The server answers with its half, its certificate and a signature made with its private key.",
        "From the two halves, both sides work out the same key.",
        "The client checks the signature, the dates, the name and the chain.",
        "So HTTPS proves who answers, and nobody on the way can read or change the data."
      ],
      s: "rfc-8446 kms-developerguide-kms-cryptography alb-https-listener-certificates acm-acm-concepts acm-troubleshooting-renewal alb-load-balancer-troubleshooting youtube-watch-4 cloudflare-what-happens-in-a-tls-handshake"
    },
    {
      id: "http",
      group: "web",
      imp: "more",
      title: "HTTP, HTTPS and status codes",
      terms: ["http-status-code", "https", "http-401", "http-403", "http-502", "http-504"],
      what: "HTTP is the language of the web: the client sends a request, and the server sends an answer with a status code. HTTPS is the same language inside an encrypted TLS connection.",
      why: "HTTP is named in 12 of 24 AWS cloud support postings and 8 of 20 interview reports in the research. Status codes are the fastest clue in a web case, and CloudWatch separates errors made by the load balancer from errors made by the app.",
      table: {
        head: ["Code", "Plain meaning", "Look at"],
        rows: [
          ["400", "I cannot read this request", "Headers, format"],
          ["401", "Who are you?", "Sign-in, token"],
          ["403", "I understood you, and I refuse", "Permissions, web firewall"],
          ["404", "This path does not exist", "Path, routing rule"],
          ["429", "Too many requests", "Limits, retries"],
          ["500", "The app failed", "App log"],
          ["502", "The middleman got a bad answer", "App crash, port, timeouts"],
          ["503", "Nobody can take this now", "Targets, capacity"],
          ["504", "The middleman waited too long", "Firewall, slow app"]
        ]
      },
      breaks: [
        "4xx means that the request is the problem. 5xx means that the server side is the problem.",
        "Two machines can create a 5xx: the load balancer or the app. Find out which one.",
        "**Trusting a 200.** The body can still hold an error, for example with GraphQL. [[aws-troubleshooting-and-common-mistakes aws-handle-errors-in-lambda-integration]]",
        "**Reading a 403 from S3 as a permission problem only.** If the caller may not list the bucket, a missing file also comes back as 403. [[amazons3-api-api-getobject]]",
        "A redirect (301 or 302) that goes round in a loop, or that loses the sign-in on the way, looks like a sign-in bug."
      ],
      checks: [
        "`curl -v https://www.example.com/path`",
        "CloudWatch: `HTTPCode_ELB_5XX_Count` is made by the load balancer, `HTTPCode_Target_5XX_Count` by the app."
      ],
      next: [
        { q: "HTTP is called stateless. What does that mean?", a: "Each request stands on its own, and the server does not have to remember the one before. So for a sign-in or a cart to last, every request must show whose it is: with a session ID in a cookie, or with a token in the `Authorization` header. [[rfc-9110 rfc-6265]]" },
        { q: "What changed with HTTP/2 and HTTP/3?", a: "HTTP/1.1 sends one answer after another on a connection, so browsers open several connections at once. HTTP/2 sends many requests side by side over one TCP connection, as binary frames. But one lost packet then stalls all of them, because TCP repairs the stream in order. HTTP/3 runs over QUIC on UDP, which repairs each stream on its own, and its setup needs fewer round trips. [[rfc-9112 rfc-9113 rfc-9114]]" },
        { q: "What do 301, 302 and 304 mean?", a: "A 301 says that the page has moved for good, and browsers and caches may remember that. A 302 says that it is somewhere else for now, so the client should keep using the old address. A 304 is not a move: the client asked \"has it changed?\", and the server says no, use your saved copy. [[rfc-9110]]" },
        { q: "You get a 502 from three possible places. How do you tell who made it?", a: "Read the reply's headers: `server`, `via`, `x-cache`, `x-amzn-requestid`. Then call each layer directly, starting next to the app." },
        { q: "Which codes may a client retry?", a: "429, 500, 502, 503 and 504, with growing waits, and a POST only with a unique key. Not 400, 401, 403 or 404, because the answer won't change. One exception: DynamoDB reports throttling as a 400, and that one you retry. [[sdkref-guide-feature-retry-behavior aws-programming-errors]]" },
        { q: "Is a 404 always the customer's mistake?", a: "No. The route may not be deployed, or a cache may keep an old 404. And for a route that it does not know, a REST API in API Gateway answers 403 \"Missing Authentication Token\", not 404. [[apigw-supported-gateway-response-types]]" },
        { q: "What are the main HTTP methods, and which ones may you send twice?", a: "GET reads, POST hands over data, often to create something, PUT puts a whole new version there, PATCH changes a part, and DELETE removes. GET, HEAD and OPTIONS change nothing, so they are safe. PUT and DELETE are idempotent: two identical requests have the same effect as one, even if the second DELETE answers 404. POST and PATCH are not, so two POSTs can make two orders. [[rfc-9110 rfc-5789]]" },
        { q: "Creating an invoice works in staging. Production answers 405 Method Not Allowed. What happened?", a: "`curl -v -L` shows two requests: a POST to `http://`, a 301, and then a GET to `https://`. The production settings have `http://` in the base address. After a 301 or a 302, a client may turn a POST into a GET, and this address has no GET. The fix is `https://` in the settings. On the server, a redirect with 308 keeps the method; 307 does the same for a move that is not for good." }
      ],
      deep: [
        "Two more codes. 422: the format is fine, but a value is wrong; FastAPI, a Python web framework, sends it when a field has the wrong type. 503: look for the header `Retry-After`, which says when to try again. [[fastapi-handling-errors]]",
        "Behind API Gateway with Lambda, a 502 usually means that the function crashed or replied in the wrong shape, so read the function's log.",
        "Codes that say more than their first digit. 201: created, and the new address is often in `Location`. 202: accepted, not finished. 204: it worked, and the body is empty. 409: it clashes with what is already there, such as a duplicate. 413: the body is too big. 415: the wrong body format. 499: nginx's own code in its log, the client hung up first. [[raw-ngx-http-request]]",
        "A 404 can be cached even without cache headers; Cloudflare keeps one for 3 minutes by default, so an old 404 can stay after the fix. A 401 must come with the header `WWW-Authenticate`, and a 405 with `Allow`. [[rfc-6585 rfc-9110 developers-default-cache-behavior]]",
        "A 404 can hide a refusal. GitHub answers 404 for a private item when you are not signed in, and GitLab when an IP rule blocks you. So check the sign-in and the allowlist too."
      ],
      q: "What is the difference between a 401 and a 403? And between a 502 and a 504?",
      a: "A 401 means that the server does not know who I am. The sign-in is missing or wrong. A 403 means that it understood me and still says no. So for a 401 I check the token, and for a 403 I check the permissions first and then the web firewall. A 502 and a 504 come from a middleman, such as a load balancer. With a 502, the server behind it gave a broken answer or hung up. With a 504, no answer came in time. So for a 502 I look for a crash or a wrong port. For a 504 I first check if the load balancer can reach the server at all, and then if the app is slow. All four tell me one more thing: the network up to the machine that answered works. At Volvo Cars I helped users with sign-in and network problems. To separate these two is exactly what the codes help with.",
      basis: "work",
      short: "A 401 means the server doesn't know who I am: the sign-in is missing or wrong, so I check the token. A 403 means it understood the request and still refuses, so I check permissions, then the web firewall. A 502 and a 504 come from a middleman, such as a load balancer. With a 502, the server behind it gave a bad answer or hung up. With a 504, no answer came in time.",
      points: [
        "401: who are you? Check the token.",
        "403: understood, but refused. Check the permissions, then the web firewall.",
        "502: the server behind gave a bad answer or hung up.",
        "504: the server behind did not answer in time.",
        "Any status code proves the path to that machine works."
      ],
      s: "rfc-9110 rfc-6585 alb-load-balancer-troubleshooting alb-load-balancer-cloudwatch-metrics youtube-watch-5 developer-status"
    },
    {
      id: "req",
      group: "web",
      imp: "more",
      title: "What is inside an HTTP request",
      terms: ["http-request", "content-type", "bearer-token", "http-status-code", "request-id"],
      what: "An HTTP request has a request line, headers and an empty line, and often a body with data. If you can read these parts, you can explain most failed API calls.",
      why: "AWS's posting for Developer and Mobile Services names the parts of an HTTP request and troubleshooting API calls, as the research notes. Most failed calls come down to one wrong header or a bad body.",
      table: {
        head: ["Part", "Example"],
        rows: [
          ["Request line: method, path, version", "`POST /orders HTTP/1.1`"],
          ["Header: which site I want", "`Host: api.example.com`"],
          ["Header: who I am", "`Authorization: Bearer abc`"],
          ["Header: what kind of body I send", "`Content-Type: application/json`"],
          ["Empty line: the headers end here", "(nothing)"],
          ["Body: the data", "`{\"item\": 5}`"]
        ]
      },
      more: [
        "A GET normally has no body. The answer looks the same, but it starts with a status line, for example `HTTP/1.1 200 OK`. HTTP/2 sends the same information in another form: the method and the path are special headers (`:method` and `:path`), and `:authority` takes the place of `Host`."
      ],
      breaks: [
        "The `Authorization` header is missing, or the token is too old: 401 or 403.",
        "The body is JSON, but the `Content-Type` header is missing or says something else: often 415.",
        "The header says JSON, but the body is not valid JSON: 400.",
        "The `Host` header is wrong: you get another site on the same server."
      ],
      checks: [
        "`curl -v -X POST -H \"Content-Type: application/json\" -d '{\"item\": 5}' https://api.example.com/orders`. Lines with `>` are headers that you sent. Lines with `<` are headers that came back.",
        "Browser: developer tools, Network. Compare the failed request with one that works."
      ],
      next: [
        { q: "Which headers in the answer help you most?", a: "`Content-Type` says what the body is, so an HTML error page instead of JSON tells you that a middleman answered. `Retry-After`, with a 429 or a 503, says how long to wait. A request ID, such as `x-amz-request-id` at AWS, lets support find this one call in their logs. [[rfc-9110 rfc-6585 s3-get-request-ids]]" },
        { q: "Can you put an API key in the query string, after the question mark?", a: "Avoid it. The address is often written into logs by servers, proxies and browsers, and shown on screens, so a key there leaks easily. Send it in a header, such as `Authorization`, and keep it out of the logs you write yourself. [[rfc-9110]]" }
      ],
      deep: [
        "Lines with `*` are curl's own notes. `-d` labels the body as form data, so a JSON API can answer 415. `--json` sets `Content-Type` and `Accept` to `application/json`."
      ],
      q: "An API call fails. You see the request and the answer. What do you read, and in which order?",
      a: "I read from the top. The first line has the method and the path. Is it the right method, and is the path spelled correctly? Then the headers. Host says which site I want. Authorization says who I am. Content-Type says what kind of data I send. Many failed calls have a small mistake here: no token, an old token, or JSON in the body and another type in the header. Then the body, after the empty line. Is it valid JSON, and is every needed field there? The answer has the same form. Its status code tells me where to look. 4xx means that something in my request is wrong. 5xx means that the server side failed. The body of the answer often names the exact reason, so I always read it. I also save the request ID, if there is one. AWS puts it into its answers, and support can find this one call with it. At Volvo Cars I helped users with sign-in problems. There I would read one header first: does the request say who I am?",
      basis: "work",
      short: "I read from the top. The first line: right method, right path? Then the headers: Host says which site, Authorization says who I am, Content-Type says what the body is. Many failures are here: no token, an old token, or JSON sent with another type. Then the body: valid JSON, every field there? In the answer, 4xx means my request and 5xx the server. I read its body and save the request ID.",
      points: [
        "The request line: method, path and version.",
        "Headers: Host, Authorization, Content-Type.",
        "The body comes after an empty line: is it valid and complete?",
        "4xx points to the request, 5xx to the server side.",
        "Save the request ID, so support can find the call."
      ],
      s: "rfc-9112 rfc-9110 rfc-9113 man-curl s3-get-request-ids"
    },
    {
      id: "proxy",
      group: "web",
      imp: "more",
      title: "Proxies",
      what: "A proxy is a server that passes on requests for someone else. A **forward proxy** stands in front of users, for example in a company network, and a **reverse proxy** stands in front of servers, like a load balancer or a CDN.",
      why: "\"It works in the browser but not in my script\" and \"it works at home but not at the office\" are both proxy patterns. Reverse proxies, such as CDNs and load balancers, also change which address the server sees, which matters when you read its logs.",
      breaks: [
        "The browser knows the proxy, but a script does not. So the browser works and the script fails.",
        "The proxy wants a sign-in. You see code 407.",
        "A company proxy that opens encrypted traffic shows its own certificate. Tools that do not trust it refuse.",
        "Behind a reverse proxy, the server's log shows only the proxy's address.",
        "\"The app has no log of the request\" fits a reverse proxy: the CDN or the load balancer answered by itself."
      ],
      checks: ["`env | grep -i proxy` shows proxy settings on Linux.", "`curl -v` prints which address it really connects to.", "Skip the CDN and test the origin with the same name: `curl -svo /dev/null https://www.example.com/ --connect-to ::203.0.113.34`. [[developers-gathering-information-for-troubleshoo]]"],
      next: [
        { q: "A CDN such as Cloudflare is a reverse proxy. What does it do for the site?", a: "Users connect to the CDN, not to the site's own server, which is called the origin. The CDN can answer from its cache, close to the user. It filters attacks, including floods at layers 3, 4 and 7, which it detects and blocks by itself. And because the DNS name points to the CDN, the origin's own address stays hidden. [[man-cfddos man-cforigin]]" },
        { q: "A site behind Cloudflare shows error 521, 522 or 524. What does each one tell you?", a: "All three mean that Cloudflare works and the trouble lies between it and the origin. 521: the origin refused the connection, so the web server is down or blocks Cloudflare. 522: Cloudflare timed out reaching the origin, most often because a firewall blocks Cloudflare's addresses. 524: the connection worked, but no answer came within 125 seconds, the default. A 525 means that the TLS handshake with the origin failed. [[man-cf5xx man-cf521 man-cf522 man-cf524 man-cf525]]" },
        { q: "How do you stop attackers from going around the CDN, straight to the origin?", a: "Let the origin's firewall accept only the CDN's address ranges. Cloudflare adds that an address from its range does not prove that your own rules ran, so its guide puts more checks on top. Also make sure nothing gives the origin's address away: a DNS record that is not proxied, such as one for a mail server, can show it. [[man-cforigin]]" },
        { q: "One report runs for five minutes and always ends in a 524. What do you suggest?", a: "Do not make the user wait on one request. Start the job, answer at once with an ID, and let the page ask for the status now and then. Cloudflare suggests that, or putting the long call on a subdomain that does not go through its proxy. On the Enterprise plan the timeout can also be raised. [[man-cf524]]" }
      ],
      deep: [
        "**The client talks to the proxy.** With a forward proxy set, the client connects to the proxy, not to the site. [[rfc-9110]]",
        "**For https, it asks for a tunnel.** The client sends `CONNECT host:443`, always with the port. After a 2xx answer, the proxy only passes bytes both ways, so TLS runs end to end through it. [[rfc-9110]]",
        "**A reverse proxy works the other way round.** Users connect to it as if it were the site, and it opens its own connection to the server behind it, the origin. [[man-cforigin alb-application-load-balancers]]",
        "**So the server sees the proxy.** Its log shows the proxy's address, unless the proxy passes the client's address on, as a load balancer does in `X-Forwarded-For`. [[alb-application-load-balancers]]",
        "More Cloudflare codes. 520: the origin sent an empty or unexpected reply. 523: no route to the origin. 526: the origin's certificate is invalid. CloudFront shows a 502 both for a failed handshake with the origin and for an invalid certificate. [[man-cf525 cf-http-502-bad-gateway developers-error-526]]",
        "Who answered? Read the headers `Server`, `Via`, `cf-ray` and `cf-cache-status`. HIT came from the cache, MISS from the origin, EXPIRED was too old and fetched again, and BYPASS means that the origin's reply forbids keeping it. Cloudflare does not keep HTML and JSON by default. [[developers-cache-responses developers-default-cache-behavior]]"
      ],
      q: "At the office, a site opens in the browser. A script on the same laptop times out. What could a proxy have to do with it?",
      a: "The browser probably uses the company's proxy, and the script does not. The company blocks direct connections to the internet. So the browser gets out through the proxy, and the script runs into the firewall. I check it in two steps. I look at the proxy settings of the script, usually the variables http_proxy and https_proxy. I write them in small letters, because curl ignores HTTP_PROXY in capitals. Then I run curl once without and once with the proxy. If only the second one works, I have the cause. If I then get a certificate error, the proxy probably opens the encrypted traffic. The script must trust the company's own authority. At home, without the VPN, the same script may work. That is this pattern again: works here, fails there. At Volvo Cars I supported platform users with VPN and network problems. So my first question would be: where are you sitting right now?",
      basis: "work",
      short: "The browser probably uses the company's proxy, and the script doesn't. Direct connections to the internet are blocked, so the browser gets out through the proxy and the script runs into the firewall. I check the script's proxy settings, usually http_proxy and https_proxy in small letters, because curl ignores HTTP_PROXY in capitals. Then I run curl without and with the proxy. If only the second works, that's the cause.",
      points: [
        "A forward proxy stands in front of users, a reverse proxy in front of servers.",
        "Browsers may use a proxy that scripts don't know about.",
        "curl reads http_proxy in small letters, not HTTP_PROXY.",
        "A proxy that opens encrypted traffic needs its own authority trusted.",
        "A 407 means the proxy wants a sign-in."
      ],
      s: "rfc-9110 man-curl elb-how-elastic-load-balancing-works"
    },
    {
      id: "path",
      group: "vpc",
      imp: "more",
      title: "The path of a request, said out loud",
      terms: ["internet-gateway", "network-acl", "security-group", "target-group", "http-502", "http-504"],
      what: "Before your app sees a request, it passes the internet gateway, firewalls and a load balancer. Each stop fails in its own way, so the error tells you how far the request came.",
      why: "\"The site is down\" with nothing else is a common way for a case to start, and the error tells you how far the request got. Many faults inside a VPC come from security groups, network ACLs and route tables.",
      table: {
        head: ["Stop", "What happens there", "If it fails, you see"],
        rows: [
          ["Name lookup (DNS)", "The browser asks for the IP address behind the name.", "\"Could not resolve host\""],
          [
            "CloudFront, if you use it",
            "A server near the user answers from its saved copy, or asks your load balancer.",
            "An error page made by CloudFront, such as 504 if something behind it blocks"
          ],
          ["Internet gateway", "The door between the internet and the VPC.", "Timeout"],
          ["Network ACL", "The firewall of the public subnet. It checks every packet, in and out.", "Timeout"],
          ["Security group of the load balancer", "It must allow port 443 from the users.", "Timeout"],
          [
            "Load balancer",
            "It shows the certificate, reads the request and picks a healthy target.",
            "Certificate warning, or 503 if there is no target"
          ],
          ["Network ACL", "The private subnet has its own rules, in and out.", "504"],
          ["Security group of the instance", "It must allow the app's port from the load balancer's security group.", "Unhealthy target, 504"],
          ["The app", "It must run and listen on that port.", "502 if it refuses or hangs up, 504 if it is slow"],
          ["The database", "It must allow the database port from the app's security group.", "500 from the app, or 504 if the app waits too long"]
        ]
      },
      more: [
        "**The way back.** The reply takes the same path in reverse. Security groups let it through by themselves. Network ACLs do not. Each subnet needs an outbound rule for ports 1024 to 65535. The public subnet also needs an inbound rule for them, because the reply from the app comes in there.",
        "**Between the stops.** The route table of each subnet decides where a packet goes next. Inside the VPC the local route does this for you."
      ],
      breaks: [
        "The request does not get in: a route is missing, or a firewall drops it. You see a timeout.",
        "It gets to the load balancer, but not to a healthy app. You see a 502, 503 or 504.",
        "The reply gets lost: a network ACL has no rule for ports 1024 to 65535. Between the user and the load balancer you see a timeout. Behind the load balancer you see a 504.",
        "CloudFront writes errors too: a 502 when it cannot connect to the origin properly, for example because the TLS handshake fails, and a 504 when the origin is blocked or too slow. [[cf-http-502-bad-gateway]]"
      ],
      checks: ["`curl -v https://www.example.com` shows how far you get from outside.", "VPC Flow Logs show ACCEPT or REJECT at each network interface."],
      next: [
        { q: "You only hear \"the site is down\". Where do you start?", a: "From outside, with `curl -v`, because it shows how far I get: no name, a timeout, a certificate error, or a status code. Then the load balancer's view: are the targets healthy? Then the server itself: does the app listen on its port (`ss -ltnp`), and does a request to localhost work there? Each answer cuts the path in half. [[man-curl alb-target-group-health-checks man-ss]]" },
        { q: "How do you prove at which stop the packets are dropped?", a: "Two tools. VPC Flow Logs record each flow at a network interface with ACCEPT or REJECT, so I see where traffic arrives and where it stops. Reachability Analyzer builds a model from the settings and names the route, firewall or rule that blocks a path. It sends no packets, so it cannot see an app that is down. [[vpc-flow-log-records ra-how-reachability-analyzer-works]]" },
        { q: "The user gets a 502. Which stop wrote it?", a: "I ask each stop directly and move inward. First `curl -v` for the full request. Then the load balancer alone, without CloudFront: `dig +short` with the load balancer's DNS name gives its addresses, and `curl -sv -o /dev/null --resolve www.example.com:443:203.0.113.20 https://www.example.com/` sends the request to one of them, with the right name for TLS. If the load balancer's certificate is for another name, such as origin.example.com, I use that name. Then the target, from inside the VPC. The first stop that fails is the one to look at. [[alb-target-group-health-checks cf-http-502-bad-gateway]]" }
      ],
      q: "A user opens a website that runs in your VPC. Name the stops on the way to the app. How does each one fail?",
      a: "First the name. DNS turns it into an address. If that fails, there is no connection at all. Then the request comes to AWS, through CloudFront if there is one, and then through the internet gateway of the VPC. Now two firewalls check it: the network ACL of the public subnet and the security group of the load balancer. If one of them blocks, or a route is missing, the user waits and gets a timeout. With CloudFront in front, the user gets a 504 from CloudFront instead. The load balancer shows the certificate and picks a healthy server. If there is no server in the group, it answers 503. From there the request goes into the private subnet. Again there is a network ACL and a security group, and then the app. If the app refuses or hangs up, I see a 502. If the way is blocked or the app is too slow, I see a 504. If the database does not answer, the app often returns a 500. The reply takes the same way back. So the error tells me how far the request came, and I start there. The site I work on at Proptimal has Cloudflare in front, so there the CDN is one more stop.",
      basis: "work",
      short: "First DNS turns the name into an address. Then CloudFront, if there is one, and the internet gateway. Then the public subnet's network ACL and the load balancer's security group: a block there means a timeout. The load balancer shows the certificate and picks a healthy target, or answers 503 if none is registered. Then the private subnet's ACL, the instance's security group and the app: 502 if it refuses, 504 if blocked or slow.",
      points: [
        "DNS, internet gateway, network ACL, security group, load balancer, app.",
        "Blocked before the load balancer: a timeout.",
        "No registered target: a 503.",
        "App refuses or hangs up: 502. Blocked or slow: 504.",
        "Network ACLs need rules for the reply as well."
      ],
      s: "vpc-configure-subnets vpc-infrastructure-security alb-load-balancer-troubleshooting cf-howcloudfrontworks cf-http-504-gateway-timeout"
    },
    {
      id: "nat",
      group: "vpc",
      imp: "more",
      title: "NAT",
      terms: ["nat", "nat-gateway", "port-address-translation", "elastic-ip", "availability-zone", "ip-allowlist"],
      what: "NAT (network address translation) changes the address on a packet when it passes a gateway. Many private machines can share one public address, because the gateway keeps a table and sends each reply to the right machine.",
      why: "Private addresses and NAT are named in 4 of 20 interview reports in the research. Partner allow lists and \"it fails sometimes\" from one zone are typical NAT cases, and running out of ports explains failures under heavy load.",
      more: [
        "When many machines share one address, the gateway also changes the port. Each connection to the same destination gets its own port on the gateway, and this is how a reply finds the right machine. The usual name for this is **PAT** (port address translation). It is also the reason why a NAT gateway can run out of ports."
      ],
      breaks: [
        "The other side sees only the gateway's address. An allow list with another address blocks you.",
        "The table is full: too many connections to one destination.",
        "A quiet connection is removed from the table and breaks later.",
        "Nobody outside can start a connection to the private machine."
      ],
      checks: [
        "Console: VPC, NAT gateways. The Elastic IP there is the address that the world sees.",
        "Flow logs: `pkt-srcaddr` and `pkt-dstaddr` show the original addresses."
      ],
      next: [
        { q: "Why can nobody outside start a connection to a machine behind NAT?", a: "The gateway only knows the connections that started inside. An incoming packet that matches no line in its table has no private address to go to, so it is dropped. To let traffic in, you need a public address on the machine, a load balancer, or a rule on the gateway that forwards one port. [[rfc-3022]]" },
        { q: "What is the difference between NAT and a proxy?", a: "NAT changes the addresses and ports on packets, and the connection stays the same end to end. It does not read the request. A proxy ends the client's connection and opens a new one of its own. So it can read HTTP, ask for a sign-in, or log each address that is visited. [[rfc-3022 rfc-9110]]" },
        { q: "How does a home router use NAT?", a: "The provider gives it one public address. The router hands private addresses to the devices at home with DHCP, and changes the address and port on everything that goes out. That is why a whole family appears as one address to every website. [[rfc-3022 rfc-1918 rfc-2131]]" }
      ],
      q: "A partner wants to allow our traffic in their firewall. Which address do you give them?",
      a: "Not the private address of the server. The partner never sees it. Our traffic leaves through the NAT gateway, and the NAT gateway puts its own public address on each packet. So I give them that one. If we have one NAT gateway in each zone, there are several addresses, and the partner must allow all of them. If somebody forgets one, it works from one zone and fails from another. That is a typical \"it fails sometimes\". I also tell the team: if we replace the NAT gateway with a new address, the partner has to know before the change. We can keep the same Elastic IP, the fixed address. But we must delete the old NAT gateway first to free it, so I plan a short maintenance window. I supported VPN users at Volvo Cars. With allow lists, the same question fits there: which address does the other side really see?",
      basis: "work",
      short: "Not the server's private address; the partner never sees it. Our traffic leaves through the NAT gateway, which puts its own public address, its Elastic IP, on each packet. So I give them that. With one NAT gateway in each zone there are several addresses, and the partner must allow all of them, or it fails from one zone only. And they must hear before we change the address.",
      points: [
        "The outside world sees the NAT gateway's Elastic IP.",
        "One NAT gateway per zone means several addresses.",
        "A missing address makes it fail from one zone only.",
        "PAT lets many machines share one address, by port.",
        "Nobody outside can start a connection through NAT."
      ],
      s: "rfc-3022 vpc-vpc-nat vpc-vpc-nat-gateway vpc-nat-gateway-basics vpc-nat-gateways-regional vpc-nat-gateway-troubleshooting vpc-flow-log-records"
    },
    {
      id: "vpc",
      group: "vpc",
      imp: "more",
      title: "VPC",
      terms: ["vpc", "availability-zone", "public-subnet", "private-subnet", "nat-gateway", "security-group"],
      diagram: "aws-vpc",
      what: "A VPC (virtual private cloud) is your own private network inside one AWS Region. You choose its address range, cut it into subnets, and decide what goes in and out.",
      why: "Many network cases in AWS happen inside a VPC, so this picture is the map you troubleshoot on. A VPC you create starts without an internet gateway, unlike the default one, and that explains many \"it works there, not here\" cases.",
      more: [
        "Every Region starts with a **default VPC** that has public subnets, so things work there at once. In a VPC that you build, you must make the way out yourself. Remember this when something works in one VPC and fails in a new one."
      ],
      breaks: [
        "The address range overlaps with another network of the company. Then the two can't be connected (peered) later.",
        "A VPC that you make yourself has no internet gateway at first. Nothing gets out.",
        "**VPC Block Public Access** is on for the account. It blocks internet traffic even when all routes and rules are right."
      ],
      checks: ["Console: VPC, Your VPCs, tab \"Resource map\". It draws the subnets, route tables and gateways.", "`aws ec2 describe-vpcs`"],
      next: [
        { q: "Why at least two Availability Zones?", a: "So that one zone can fail and the app keeps running. Each subnet sits in one zone, so subnets in two zones give two copies of each layer. An Application Load Balancer also needs subnets in at least two zones. [[vpc-what-is-amazon-vpc alb-application-load-balancers]]" },
        { q: "What does a default VPC have that a new VPC lacks?", a: "A way to the internet. A default VPC comes with a public subnet in each zone, an internet gateway, a route to it for IPv4, and DNS settings turned on. A VPC you create has no internet gateway and no such route, and its subnets give instances no public address. [[vpc-default-vpc vpc-vpc-internet-gateway]]" },
        { q: "How can private instances reach S3 without the NAT gateway?", a: "With a gateway endpoint for S3. It is a route in the subnet's route table, the traffic stays off the internet, and it costs nothing extra. Most other AWS services use interface endpoints instead. [[pl-gateway-endpoints pl-privatelink-access-aws-services]]" }
      ],
      q: "Describe a simple VPC for a web app.",
      a: "I take one VPC with a range that nobody else in the company uses. I use at least two Availability Zones, so that one can fail. In each zone I make a public and a private subnet. The public subnets have a route to the internet gateway. The load balancer lives there, and the NAT gateways too. The app servers live in the private subnets, and the database as well. Nobody on the internet can start a connection to them. If they need updates, they go out through the NAT gateway. The security groups build on each other. The load balancer accepts port 443 from everyone. The app accepts its port only from the load balancer's group. The database accepts its port only from the app's group. I have run a web service in containers on one EC2 instance. This design is the next step from there: no single machine that everything depends on.",
      basis: "work",
      short: "A VPC is a private network in AWS. I spread it over two Availability Zones, each with its own data centers, so one can fail. Each has a public subnet, with a route to the internet gateway. It holds the load balancer and the NAT gateway, the way out for the rest. The app and the database are in private subnets, so nobody reaches them directly from outside. Security groups, the firewall rules, form a chain: the app accepts only the load balancer, and the database only the app.",
      points: [
        "A range that overlaps no other network.",
        "At least two Availability Zones.",
        "Public subnets: a route to the internet gateway, the load balancer and the NAT gateways.",
        "Private subnets: the app servers and the database.",
        "Security groups refer to each other in a chain."
      ],
      s: "vpc-what-is-amazon-vpc peer-vpc-peering-basics vpc-default-vpc vpc-configure-subnets vpc-vpc-internet-gateway vpc-view-vpc-resource-map vpc-security-vpc-bpa elb-how-elastic-load-balancing-works"
    },
    {
      id: "subnet",
      group: "vpc",
      imp: "more",
      title: "Subnets, public and private",
      terms: ["subnet", "public-subnet", "private-subnet", "route-table", "internet-gateway", "public-ip"],
      what: "A subnet is a part of the VPC's address range, and it lives in one Availability Zone. It is public if its route table leads to an internet gateway, and private if it does not.",
      why: "\"My instance is in the public subnet, but I can't reach it\" has a short checklist for an answer. Subnets are named in 5 of 20 interview reports in the research.",
      breaks: [
        "\"Public\" is only in the name of the subnet. The route is missing.",
        "The instance is in a public subnet but has no public IP address.",
        "The instance has a public IP address but sits in a private subnet. That does not help either.",
        "No free addresses are left. AWS keeps 5 in each subnet for itself."
      ],
      checks: [
        "Console: VPC, Subnets, tab \"Route table\".",
        "`aws ec2 describe-route-tables --filters Name=association.subnet-id,Values=subnet-0abc`. If the list is empty, the subnet uses the main route table."
      ],
      next: [
        { q: "Is a new EC2 instance public by default?", a: "It depends on the subnet. In the default VPC, each default subnet is public: the main route table sends internet traffic (0.0.0.0/0) to the internet gateway, and an instance launched there gets a public and a private IPv4 address. In other subnets, even in the default VPC, it gets no public one. Each subnet has a setting for this that you can change. Without the route to the internet gateway, a default subnet becomes private. [[vpc-default-subnet]]" }
      ],
      deep: [
        "**A subnet is a range of addresses in the VPC,** and it sits in exactly one Availability Zone. [[vpc-what-is-amazon-vpc]]",
        "**Each subnet uses one route table.** If you link none, it uses the VPC's main route table, which in a new VPC has only the local route. [[vpc-subnet-route-tables]]",
        "**The route decides public or private.** A route to an internet gateway makes the subnet public. Without one it is private, and a route to a NAT gateway still lets it open connections out. [[vpc-vpc-internet-gateway vpc-vpc-nat-gateway]]",
        "**Each subnet has a setting for public IPv4 addresses.** It decides if new network interfaces, and so new instances, get one. Default subnets have it on. [[ec2-using-eni vpc-default-subnet]]",
        "**AWS keeps five addresses in each subnet:** the first four and the last one, for the network, the VPC router, DNS and later use. [[vpc-subnet-sizing]]"
      ],
      q: "What makes a subnet public?",
      a: "Only one thing: its route table has a route to an internet gateway. The name of the subnet does not matter, and there is no switch called \"public\". But the subnet alone is not enough. An instance also needs a public IP address, or it cannot talk to the internet through that gateway. And the security group and the network ACL must allow the traffic. So when a customer says \"my instance is in the public subnet, but I cannot reach it\", I check four things in this order. The route to the internet gateway. The public address. The security group. The network ACL. Then I look at the app itself. I have run a web service on an EC2 instance. There I would check the same things: address, open port, running service.",
      basis: "work",
      short: "Only one thing: its route table has a route to an internet gateway. The name doesn't matter, and there's no switch called public. But an instance there also needs a public IP address, and the security group and the network ACL must allow the traffic. So when someone can't reach an instance in a public subnet, I check the route, the public address, the security group, the network ACL, then the app.",
      points: [
        "Public means a route to an internet gateway.",
        "The subnet's name proves nothing.",
        "The instance also needs a public IP address.",
        "Then the security group and the network ACL.",
        "AWS keeps 5 addresses in every subnet."
      ],
      s: "vpc-configure-subnets vpc-vpc-internet-gateway vpc-subnet-sizing"
    },
    {
      id: "route",
      group: "vpc",
      imp: "more",
      title: "Route tables",
      terms: ["route-table", "longest-prefix-match", "blackhole-route", "vpc-peering", "transit-gateway", "bgp"],
      what: "A route table is a list of directions: \"for this address range, send the packet to this target\". Each subnet uses exactly one, and if you do not choose one, it uses the VPC's main route table.",
      why: "Routing is named in 13 of 24 AWS cloud support postings in the research. A forgotten specific route or a blackhole is behind many cases where one destination fails and everything else works.",
      breaks: [
        "A smaller range that you forgot takes the traffic. A route for /24 beats one for /16.",
        "The state of a route is **blackhole**: its target was deleted or is not ready.",
        "0.0.0.0/0 does not cover IPv6. That needs its own route for ::/0.",
        "Routes that should come from a VPN are missing, because route propagation (automatic learning) is off."
      ],
      checks: ["`aws ec2 describe-route-tables --filters Name=vpc-id,Values=vpc-0abc`. Read the destination, the target and the state.", "Which table does this subnet really use? `aws ec2 describe-route-tables --filters Name=association.subnet-id,Values=subnet-0abc --query \"RouteTables[].Routes[].[DestinationCidrBlock,GatewayId,VpcPeeringConnectionId,Origin,State]\" --output text`. An empty answer means that the subnet has no table of its own and uses the main route table. [[aws-routetables aws-api-route]]"],
      deep: [
        "**Each subnet has one route table.** A subnet without its own uses the main route table. [[vpc-subnet-route-tables]]",
        "**Every table has the local route,** one for each range of the VPC, so traffic inside the VPC stays inside. [[vpc-subnet-route-tables]]",
        "**For each packet, the table finds every route that covers the destination** and takes the most specific one, the longest prefix. IPv4 and IPv6 routes are separate. [[vpc-route-tables-priority]]",
        "**Ties go to static routes.** If a static route and a propagated route have the same range, the static one wins. [[vpc-route-tables-priority]]",
        "**The target gets the packet:** an internet gateway, a NAT gateway, a peering connection, a transit gateway or a network interface. [[vpc-subnet-route-tables vpc-route-tables-priority]]",
        "The field `Origin` says who made a route. `CreateRouteTable`: the local route that came with the table. `CreateRoute`: added by hand or by a tool. `EnableVgwRoutePropagation`: learned from the VPN or Direct Connect. [[aws-api-route]]",
        "Exceptions to \"traffic inside the VPC stays inside\": a route for the whole range of a subnet can send its traffic to a NAT gateway, a network interface or a Gateway Load Balancer endpoint, for example to inspect it. The target of the local route can also be replaced. [[aws-routetables]]"
      ],
      next: [
        { q: "What is route propagation?", a: "A setting that lets a virtual private gateway add its VPN routes to a route table by itself. With it on, you don't add or remove those routes by hand. With it off, traffic for the office has no route unless someone typed one. [[vpc-workwithroutetables vpc-route-tables-priority]]" },
        { q: "Do subnets in one VPC need routes to reach each other?", a: "No. Every route table has a local route for the VPC's range, added by default, so subnets reach each other. Limit that traffic with security groups and network ACLs. [[vpc-subnet-route-tables]]" },
        { q: "You change a subnet's route table. What happens to open connections?", a: "They can drop. Existing connections in the subnet are dropped unless the new table has a route for the same traffic to the same target. Plan such a change for a quiet time. [[vpc-workwithroutetables]]" },
        { q: "The office uses 10.0.8.0/24, which is inside the VPC's range 10.0.0.0/16, and the VPN announces it. Why does traffic never get to the office?", a: "The local route wins over a learned route that overlaps it, even when the learned one is more specific. So packets for 10.0.8.0/24 stay inside the VPC. Routes cannot repair this: the two networks need ranges that do not overlap. `aws ec2 describe-vpcs --vpc-ids vpc-0abc --query \"Vpcs[].CidrBlockAssociationSet[].CidrBlock\" --output text` lists the ranges of the VPC, so I compare them with the ranges of the office. [[aws-routetables]]" }
      ],
      q: "Two routes match the same address. Which one does AWS use?",
      a: "The most specific one, which is the one with the smaller range. If I have 10.0.0.0/16 to a transit gateway and 10.0.5.0/24 to a peering connection, then a packet to 10.0.5.9 goes to the peering connection. If two routes have the same range, a route that somebody wrote by hand wins over one that was learned from a VPN or Direct Connect. And the VPC's own local range always wins over a range that is learned from a VPN, even if the learned one is smaller. This explains many odd cases. One server is not reachable, and all the others are. Then I look for a small, forgotten route that covers only this one. I have not managed large route tables. But the rule is short, and I can apply it out loud with the customer's own addresses.",
      basis: "know",
      short: "The most specific one, with the smaller range. With 10.0.0.0/16 to a transit gateway and 10.0.5.0/24 to a peering connection, a packet to 10.0.5.9 takes the peering. If two routes have the same range, one typed by hand wins over one learned from a VPN or Direct Connect. So when one server is unreachable and others work, I look for a small, forgotten route that covers only it.",
      points: [
        "Longest prefix match: the smaller range wins.",
        "Same range: a static route beats a propagated one.",
        "The VPC's local range beats a learned VPN route.",
        "A blackhole route has a target that is gone or not ready.",
        "0.0.0.0/0 does not cover IPv6; that needs ::/0."
      ],
      s: "vpc-route-tables-priority vpc-subnet-route-tables vpn-vpn-route-priority peer-vpc-peering-routing"
    },
    {
      id: "igw",
      group: "vpc",
      imp: "more",
      title: "Internet gateway",
      terms: ["internet-gateway", "route-table", "public-ip", "security-group", "network-acl", "ephemeral-port"],
      what: "An internet gateway is the door between a VPC and the internet. It also swaps the private address of an instance for its public one, and back again.",
      why: "\"My instance can't reach the internet\" is a basic VPC case, and the checks run in the same order every time. Block Public Access is newer and easy to forget, so naming it shows current knowledge.",
      breaks: ["It exists, but it is not attached to the VPC.", "The subnet has no route 0.0.0.0/0 to it.", "The instance has no public IP address."],
      checks: ["`aws ec2 describe-internet-gateways --filters Name=attachment.vpc-id,Values=vpc-0abc`"],
      deep: [
        "**Attach it.** An internet gateway does nothing until it is attached to the VPC. [[vpc-vpc-internet-gateway]]",
        "**Route to it.** The subnet's route table needs 0.0.0.0/0, and ::/0 for IPv6, with the gateway as target. This route is what makes the subnet public. [[vpc-vpc-internet-gateway]]",
        "**Give the instance a public address:** a public IPv4 address, an Elastic IP, or an IPv6 address. [[vpc-vpc-internet-gateway]]",
        "**Going out,** the gateway puts the public IPv4 address on the packet. **Coming back,** it puts the private address back and delivers the packet into the VPC. IPv6 addresses are already public, so they are not changed. [[vpc-vpc-internet-gateway]]",
        "**The firewalls still apply** on the way: the network ACL of the subnet and the security group of the instance. [[vpc-infrastructure-security]]"
      ],
      next: [
        { q: "What does the internet gateway do to the addresses?", a: "It does one-to-one NAT for IPv4. Going out, it puts the instance's public address on the packet in place of the private one; coming in, it swaps them back. The instance itself only knows its private address. [[vpc-vpc-internet-gateway]]" },
        { q: "Is an internet gateway a bottleneck or a single point of failure?", a: "No. AWS describes it as horizontally scaled, redundant and highly available, and says that it causes no availability risk or bandwidth limit. It also costs nothing, though data transfer does. [[vpc-vpc-internet-gateway]]" },
        { q: "Can an instance with a public IP address in a private subnet reach the internet?", a: "No. Without a route to the internet gateway, the public address is useless. Both the route and the address are needed. [[vpc-vpc-internet-gateway]]" }
      ],
      q: "An instance has a public IP address but cannot reach the internet. What do you check?",
      a: "I go from the gateway back to the instance. Is an internet gateway attached to the VPC? Does the subnet's route table send 0.0.0.0/0 to it? A public address in a subnet without that route is useless. Then the firewalls. The security group must allow the traffic out. The network ACL must allow it out, and it must allow the reply back in on the temporary ports, 1024 to 65535. If all of this is right, I check two more things. Does the name resolve, or is it only a DNS problem? And is VPC Block Public Access turned on for the account? That setting stops internet traffic, whatever the routes say. I have run a web service in containers on an EC2 instance. A public address alone does not make such a service reachable.",
      basis: "work",
      short: "I go from the gateway back to the instance. Is an internet gateway attached to the VPC? Does the subnet's route table send 0.0.0.0/0 to it? Then the firewalls: the security group must allow the traffic out, and the network ACL must allow it out and the reply back in, on 1024 to 65535. Then two more: does the name resolve, and is VPC Block Public Access on for the account?",
      points: [
        "The gateway must be attached to the VPC.",
        "The subnet needs a route for 0.0.0.0/0 to it.",
        "Security group out; network ACL out and back in.",
        "Check DNS apart from the path.",
        "VPC Block Public Access wins over routes and rules."
      ],
      s: "vpc-vpc-internet-gateway vpc-custom-network-acl vpc-security-vpc-bpa"
    },
    {
      id: "natgw",
      group: "vpc",
      imp: "more",
      title: "NAT gateway",
      terms: ["nat-gateway", "private-subnet", "public-subnet", "route-table", "elastic-ip", "network-acl"],
      what: "A NAT gateway lets instances in a private subnet open connections to the internet, while nobody on the internet can open one to them. The normal kind lives in one Availability Zone, in a public subnet, and has an Elastic IP (a fixed public address).",
      why: "Private instances that can't download updates are a basic VPC case, and AWS publishes a troubleshooting page for NAT gateways. Port allocation errors and the idle timeout explain failures that show up only under load or on quiet connections.",
      breaks: [
        "It sits in a private subnet, so it has no way out itself.",
        "The private subnet has no route 0.0.0.0/0 to it.",
        "More than 55,000 connections at one time from one address to one destination.",
        "A connection is quiet for 350 seconds.",
        "Its zone fails, and the other zones used it too.",
        "Large pings fail behind it, for example `ping -s 10000 example.com`, because it drops fragments of ICMP and TCP. Fragments of UDP pass. Normal TCP traffic is not affected. An app that must send TCP in fragments needs a NAT instance. [[vpc-nat-gateway-troubleshooting vpc-vpc-nat-comparison]]"
      ],
      checks: [
        "Its state must be \"Available\". `aws ec2 describe-nat-gateways --filter Name=vpc-id,Values=vpc-0abc`",
        "CloudWatch: `ErrorPortAllocation`, `PacketsDropCount`, `IdleTimeoutCount`.",
        "Do not ping it. A NAT gateway never answers.",
        "Does the traffic really use the NAT gateway? `sudo traceroute -T -p 443 example.com` on the private instance: the first line should show the private address of the NAT gateway. If it does not, another route takes the traffic. [[vpc-nat-gateway-troubleshooting]]"
      ],
      next: [
        { q: "Why one NAT gateway in each Availability Zone?", a: "Because a normal NAT gateway lives in one zone. If that zone goes down, resources in other zones that share it lose internet access. AWS suggests one per zone, with each zone's subnets routed to their own. [[vpc-nat-gateway-basics]]" },
        { q: "What does ErrorPortAllocation mean, and how do you fix it?", a: "The NAT gateway could not find a free port for a new connection. Each of its IPv4 addresses supports up to 55,000 connections at once to one destination, meaning one address, port and protocol. Add secondary addresses, up to 8 in all (a public NAT gateway starts with a quota of 2 Elastic IPs), spread clients over more NAT gateways, or limit the connections. [[vpc-nat-gateway-basics vpc-nat-gateway-troubleshooting vpc-metrics-dimensions-nat-gateway]]" },
        { q: "What is the difference between a public and a private NAT gateway?", a: "A public one reaches the internet, and a private one reaches only other VPCs or your own network. A public NAT gateway has an Elastic IP and sends traffic through the internet gateway. A private one has no Elastic IP and sends traffic through a transit gateway or a virtual private gateway. [[vpc-vpc-nat-gateway]]" },
        { q: "From a private instance, ping 8.8.8.8 fails, but curl to a website works. Is the NAT gateway broken?", a: "No. Ping uses ICMP and a website uses TCP. For ping through a NAT gateway, the security group must allow ICMP out, and the network ACLs must allow it in and out. Many setups allow only TCP. I test what the app needs: `curl -sS -o /dev/null -w '%{http_code}' https://example.com`. A status code proves that DNS, the route, the NAT gateway and port 443 work. [[vpc-nat-gateway-troubleshooting]]" },
        { q: "What is a regional NAT gateway, and how is it different from the older kind?", a: "It is one gateway that covers all zones and needs no public subnet (November 2025). It has one ID and its own route table, which already points to the internet gateway. The older kind lives in one zone, in a public subnet, so a team usually needs one for each zone and can forget one. The regional kind is still billed by the hour for each zone it runs in: three zones, three charges. When work starts in a new zone, it can take up to 60 minutes to expand there, and until then that traffic crosses zones. It cannot do private NAT. [[vpc-nat-gateways-regional]]" }
      ],
      q: "Instances in a private subnet cannot download updates. A NAT gateway exists. What do you check, in order?",
      a: "I follow the packet. First the private subnet: does its route table send 0.0.0.0/0 to the NAT gateway? Is there a more specific route that sends this traffic somewhere else? Then the NAT gateway: is it available, and does it sit in a public subnet? That subnet needs its own route to the internet gateway. Then the firewalls. The instance's security group must allow the traffic out. A NAT gateway has no security group, but both subnets have a network ACL. Both must let the request out and the reply back in. Then I test on the instance with curl. If the name does not resolve, it is DNS. If it hangs at \"trying\", it is still the path. I have not run a NAT gateway in production. This order comes from the AWS troubleshooting page, and it follows the way of the packet, so I can remember it.",
      basis: "know",
      short: "I follow the packet. Does the private subnet's route table send 0.0.0.0/0 to the NAT gateway, with no more specific route taking it elsewhere? Is the NAT gateway available, in a public subnet that routes to the internet gateway? Then the firewalls: the instance's security group out, and the network ACLs of both subnets for the request and the reply. Then curl on the instance: no name means DNS, a hang means the path.",
      points: [
        "The private subnet sends 0.0.0.0/0 to the NAT gateway.",
        "The NAT gateway sits in a public subnet with a route to the internet gateway.",
        "Its state must be Available.",
        "Check both subnets' network ACLs, in both directions.",
        "A NAT gateway has no security group and never answers ping."
      ],
      s: "vpc-vpc-nat-gateway vpc-nat-gateway-troubleshooting vpc-nat-gateway-basics vpc-nat-gateways-regional vpc-metrics-dimensions-nat-gateway"
    },
    {
      id: "sgnacl",
      group: "vpc",
      imp: "more",
      title: "Security groups and network ACLs",
      terms: ["security-group", "network-acl", "stateful-firewall", "vpc-flow-logs", "reachability-analyzer", "eni"],
      what: "A security group is a stateful firewall on the network card of an instance: it has only \"allow\" rules, and it lets replies through by itself. A network ACL is a stateless firewall around a subnet: it has \"allow\" and \"deny\" rules, and it needs a rule for each direction.",
      why: "Candidates for support and cloud jobs report this question, and many faults inside a VPC come from these two. An AWS posting for security support names security groups (job 10636315), and firewalls in general are named in 9 of 24 AWS cloud support postings.",
      table: {
        head: ["", "Security group", "Network ACL"],
        rows: [
          ["Where", "Around one instance", "Around the subnet"],
          ["Remembers connections", "Yes", "No"],
          ["Rules", "Allow only", "Allow and deny"],
          ["Order", "All rules count", "Lowest number first, first match wins"],
          ["If no rule matches", "Blocked", "Blocked"]
        ]
      },
      breaks: [
        "Security group: the source is too narrow, or it names a group that the client is not in.",
        "Network ACL: the rule for the replies is missing, or a \"deny\" has a lower number.",
        "You remove a security group rule, but open connections go on, because they are remembered. Exception: if the rule was open to everyone and all outgoing traffic is allowed, they are not remembered, and they stop at once.",
        "The machine can have its own firewall too, such as iptables on Linux or the Windows Firewall. AWS does not show it. Look there if all AWS rules are right and it still times out."
      ],
      checks: [
        "Flow logs: ACCEPT for the request and REJECT for the reply points to the network ACL.",
        "Inside a Linux machine: `sudo iptables -L -n -v` lists the rules and counts the packets of each one. Many newer systems use nftables, and there `sudo nft list ruleset` shows all rules. A standard Amazon Linux 2023 machine comes without both commands.",
        "`aws ec2 describe-security-group-rules --filters Name=group-id,Values=sg-0abc`",
        "`aws ec2 describe-network-acls --filters Name=association.subnet-id,Values=subnet-0abc`"
      ],
      next: [
        { q: "Can a security group rule name another security group?", a: "Yes, and that is the usual way between layers. The database can allow its port from the app's security group, so every instance in that group gets in, whatever its address. That only works when the traffic uses private addresses. [[vpc-security-group-rules]]" },
        { q: "How do you block one bad IP address?", a: "With a deny rule in the network ACL, because a security group has no deny rules. Give it a lower number than the allow rules, since the first match wins. [[vpc-vpc-network-acls vpc-custom-network-acl]]" },
        { q: "What does a new custom network ACL allow?", a: "Nothing. Each network ACL ends with a rule numbered with an asterisk that denies anything no other rule matched, and a new one has no other rules. So every allow rule needs a matching rule for the reply. [[vpc-custom-network-acl]]" },
        { q: "You removed the SSH rule from the security group, but an open SSH session keeps working. How do you cut it now?", a: "The security group remembers the open connection, so it goes on until it ends. To stop it at once, I use the network ACL: a deny rule for that source, with a low number. [[ec2-security-group-connection-tracking]]" },
        { q: "How do you keep workloads apart in a network on AWS?", a: "Go from big to small. Each workload gets its own VPC, because two VPCs can't use each other's private addresses until someone connects them. Inside, the web, app and database tiers get their own subnets, and what the internet must not reach goes into private ones. Then security groups allow only what is needed, such as the database port for the app's group. [[vpc-infrastructure-security peer-what-is-vpc-peering]]" }
      ],
      deep: [
        "Limits, as of December 2026. A security group has 60 inbound and 60 outbound rules by default, and a network interface takes 5 security groups by default, 16 at most. A network ACL has 20 rules in each direction by default, 40 at most. A rule over the limit is refused when you add it. Since December 18, 2026, a security group can have its own limit (`MaxRules`). Then all rules on one network interface must stay within 300 by default, and up to 1,000. [[vpc-amazon-vpc-limits]]"
      ],
      q: "What is the difference between a security group and a network ACL, and how do you find out which one blocks?",
      a: "A security group sits around the instance and remembers connections. If I allow a request in, the reply may leave without its own rule. A network ACL sits around the subnet and remembers nothing. So I need a rule for the request and a rule for the reply. To find out which one blocks, I look at the flow logs of the network interface. If the request is accepted and the reply is rejected, it must be the network ACL, because a security group would have let the reply out. If the request itself is rejected, it can be either one, so I read the rules of both. The Reachability Analyzer can also name the one that blocks. Most teams use security groups for the fine control and keep the network ACL simple. At Volvo Cars I worked with Azure Kubernetes. The names are different, but the first question is the same: which rule allows this?",
      basis: "work",
      short: "A security group sits on the instance's network interface and remembers connections, so replies pass without their own rule. It has only allow rules. A network ACL sits on the subnet, remembers nothing, has allow and deny rules, and needs a rule each way. To find which one blocks, I read the flow logs: request accepted, reply rejected means the network ACL. Reachability Analyzer can also name the blocker.",
      points: [
        "Security group: stateful, allow rules only, on the interface.",
        "Network ACL: stateless, allow and deny, on the subnet.",
        "ACL rules run from the lowest number, and the first match wins.",
        "Flow logs with ACCEPT, then REJECT, point to the network ACL.",
        "The machine's own firewall can block too, and AWS can't see it."
      ],
      s: "vpc-infrastructure-security vpc-vpc-network-acls vpc-flow-logs-records-examples ec2-security-group-connection-tracking vpc-security-group-rules man-iptables man-xtablesnft aws-linux-al2023-ug-amzn2-al2023-ami ec2-troubleshoot-connect-windows-instance"
    },
    {
      id: "eip",
      group: "vpc",
      imp: "less",
      title: "Elastic IP addresses",
      what: "An Elastic IP is a fixed public IPv4 address that belongs to your account until you give it back. You can move it from one instance to another in the same Region.",
      why: "\"Nothing changed, but now nobody can reach it\" after a stop and start is a typical EC2 case. Elastic IPs also come up with partner allow lists, the default quota of 5 per Region, and the charge for every public IPv4 address.",
      breaks: [
        "Without one, the public address changes after stop and start. DNS records and allow lists are then wrong.",
        "The default quota is 5 for each Region.",
        "It does not help an instance in a private subnet. The route is still missing."
      ],
      checks: ["`aws ec2 describe-addresses`"],
      next: [
        { q: "Can Route 53 point a domain name at that one EC2 server? With which record?", a: "Yes. In the domain's hosted zone I create an A record, which holds an IPv4 address, with the server's Elastic IP as its value. AWS recommends the Elastic IP, because then the server's address never changes. The console's default TTL is 300 seconds, and changes generally reach all Route 53 servers within 60 seconds. If I later release the Elastic IP, I delete the record too. Otherwise it is a dangling record, which someone else can take over. [[r53-routing-to-ec2-instance]]" }
      ],
      deep: [
        "**Allocate.** You take an Elastic IP into your account in one Region, from Amazon's pool or from a range you brought to AWS. It can't move to another Region. [[ec2-elastic-ip-addresses-eip]]",
        "**Associate.** You attach it to an instance or a network interface. The instance's normal public address is released for good, and the Elastic IP takes its place. [[ec2-elastic-ip-addresses-eip]]",
        "**It stays through stop and start,** because it belongs to your account, not to the instance. [[ec2-elastic-ip-addresses-eip ec2-using-instance-addressing]]",
        "**Move it** to another instance to hide a failure, without a DNS change. Close open connections first. [[ec2-elastic-ip-addresses-eip]]",
        "**Release it** when you no longer need it. AWS charges for every Elastic IP in the account, used or idle. [[ec2-elastic-ip-addresses-eip]]",
        "A stop, a hibernation and a termination release the normal public address. The instance itself does not see its public address; it can ask the instance metadata service: `curl -s -H \"X-aws-ec2-metadata-token: $TOKEN\" http://169.254.169.254/latest/meta-data/public-ipv4`, with a token from `/latest/api/token`.",
        "Each public IPv4 address costs $0.005 per hour, in use or idle (as of December 2026). If a customer sees a charge that they did not expect, count the public addresses that the account holds. [[aws-pricing]]"
      ],
      q: "Somebody stopped and started a server at the weekend. Now nobody can reach it, and all settings look the same. What happened?",
      a: "Probably the public IP address changed. A normal public address is given back when the instance stops, and it gets a new one when it starts. The DNS record still points to the old address. So users go to an address that does not belong to us any more. I compare two things: the address that DNS gives, and the address that the instance has now. If they differ, I update the record so that users can come back. A simple reboot does not do this. Only stop and start does. For the long term, I use an Elastic IP, which stays the same. Even better is a load balancer with a DNS name, because then no single server address matters. I have run a web service on an EC2 instance, so I would check this first after every stop and start.",
      basis: "work",
      short: "Probably the public IP address changed. A normal public address is released when the instance stops, and it gets a new one when it starts. DNS still points to the old one. I compare the address that DNS gives with the address the instance has now, and update the record. A reboot doesn't do this; only stop and start does. Long term, an Elastic IP stays fixed, and a load balancer is better still.",
      points: [
        "A normal public IP address changes on stop and start.",
        "A reboot keeps the address.",
        "Compare the DNS answer with the instance's current address.",
        "An Elastic IP stays yours until you release it.",
        "Better still: a load balancer with a DNS name."
      ],
      s: "ec2-elastic-ip-addresses-eip ec2-using-instance-addressing vpc-amazon-vpc-limits vpc-vpc-internet-gateway"
    },
    {
      id: "eni",
      group: "vpc",
      imp: "less",
      title: "Network interfaces (ENI)",
      what: "An elastic network interface (ENI) is the virtual network card of an instance or a service. It holds the private address, the public address and the security groups, and it stays in one Availability Zone.",
      why: "Flow logs and security groups work on network interfaces, so turning an address into an owner is an early step in many VPC cases. Services such as load balancers, Lambda and endpoints also take addresses from the subnet and can use it up.",
      breaks: [
        "An instance has two of them, and the rule is on the wrong one.",
        "**Source/destination check**: a machine that forwards traffic for others, such as a firewall, drops it until you turn this check off.",
        "Lambda functions and endpoints create interfaces too. A small subnet can run out of addresses."
      ],
      checks: ["`aws ec2 describe-network-interfaces --filters Name=addresses.private-ip-address,Values=10.0.1.20` tells you who owns an address."],
      deep: [
        "**Every instance has a primary interface,** and you can't detach it. You can add secondary ones, up to a limit set by the instance type. [[ec2-using-eni]]",
        "**The interface carries the network identity:** private IPv4 addresses, a public IPv4 address or Elastic IPs, IPv6 addresses, security groups, a MAC address, the source/destination check flag and a description. [[ec2-using-eni]]",
        "**It lives in one subnet,** so in one Availability Zone, and takes its addresses from that subnet. [[ec2-using-eni]]",
        "**AWS services create their own,** called requester-managed interfaces. You can see them, but you can't manage them. A NAT gateway's interface, for example, has the gateway's ID in its description. [[ec2-using-eni vpc-nat-gateway-basics]]",
        "**Flow logs attach here,** so every log line belongs to one interface. [[ec2-using-eni vpc-flow-logs-basics]]"
      ],
      next: [
        { q: "What does the source/destination check do?", a: "It makes sure the instance is the source or the destination of all traffic it gets. It is on by default. Turn it off for an instance that does NAT, routing or firewall work for others. [[ec2-using-eni]]" },
        { q: "Can you move a network interface to another instance?", a: "Yes, a secondary one, to an instance in the same Availability Zone. Its attributes, such as its addresses and security groups, move with it, and traffic follows. The primary interface can't be detached. [[ec2-using-eni]]" },
        { q: "Why does a subnet run out of addresses with only a few instances?", a: "Other services create interfaces in it too: load balancers, interface endpoints, Lambda functions in the VPC. Each takes an address, and AWS keeps five per subnet. An Application Load Balancer needs at least eight free addresses in each of its subnets to scale. [[lam-configuration-vpc pl-create-interface-endpoint vpc-subnet-sizing alb-application-load-balancers]]" }
      ],
      q: "A flow log shows a private address that nobody knows. How do you find out what it is?",
      a: "Every private address in a VPC belongs to a network interface. So I search for the interface with this address, in the console or with the command line. The result shows a description, the security groups and the owner. Often it is not an instance at all. It is a load balancer, a NAT gateway, a Lambda function or an endpoint. AWS creates interfaces for them in my subnet. If I find nothing, the address may belong to another network: a peered VPC, the office, or a VPN user. Then I check which range it is in. If the interface was deleted, I look in CloudTrail, the record of actions in the account. This is a small step, but it turns a number into a name. After that, the log makes sense. I have not done this on AWS yet. But it is a question for every network case: whose address is this?",
      basis: "know",
      short: "Every private address in a VPC belongs to a network interface. So I search for the interface with that address, in the console or with describe-network-interfaces. The result shows its description, security groups and owner. Often it's not an instance but a load balancer, a NAT gateway, a Lambda function or an endpoint. If nothing matches, it may be a peered VPC, the office or a VPN user. CloudTrail shows deleted interfaces.",
      points: [
        "Every private IP address belongs to a network interface.",
        "Search the interfaces by address to find the owner.",
        "Many interfaces belong to AWS services, not to instances.",
        "No match: another network, such as peering or a VPN.",
        "CloudTrail shows interfaces that were deleted."
      ],
      s: "ec2-using-eni cli-reference-ec2-describe-network-interfaces lam-configuration-vpc pl-create-interface-endpoint"
    },
    {
      id: "vpcdns",
      group: "vpc",
      imp: "more",
      title: "DNS inside a VPC",
      terms: ["vpc-resolver", "hosted-zone", "dhcp-option-set", "resolver-endpoint", "split-horizon-dns"],
      what: "Every VPC has its own DNS server, the Route 53 VPC Resolver, at 169.254.169.253 and at the VPC's first address plus two, such as 10.0.0.2. Two settings of the VPC control it: DNS support (`enableDnsSupport`) and DNS hostnames (`enableDnsHostnames`).",
      why: "Private names that work in one VPC and fail in another usually come down to one setting, a missing zone link, or other DNS servers in the DHCP option set. Security groups and network ACLs can't block the VPC Resolver, so knowing that saves time.",
      breaks: [
        "One of the two settings is off. Private hosted zones and the private names of endpoints then stop working.",
        "The VPC's **DHCP option set** names other DNS servers, and they do not know the private names.",
        "One network interface sends more than 1,024 packets per second to it. Some lookups are lost."
      ],
      checks: [
        "`aws ec2 describe-vpc-attribute --vpc-id vpc-0abc --attribute enableDnsHostnames`",
        "On the instance: `cat /etc/resolv.conf`, then `dig name @169.254.169.253`",
        "Security groups and network ACLs cannot block this server. So do not search there."
      ],
      deep: [
        "**Where it answers.** The VPC Resolver is built into each Availability Zone. It answers at 169.254.169.253, at fd00:ec2::253 for IPv6, and at the VPC's first address plus two. [[vpc-amazondns-concepts]]",
        "**How instances find it.** The VPC's DHCP option set names AmazonProvidedDNS by default, so instances use it, and it ends up in files such as `/etc/resolv.conf`. [[vpc-dhcpoptionsetconcepts man-resolvconf]]",
        "**What it answers.** Private hosted zones linked to the VPC, the private names of instances, Resolver rules, and public names. It takes only recursive questions. [[vpc-amazondns-concepts r53-resolver]]",
        "**What the two settings do.** `enableDnsSupport` turns the resolver on. `enableDnsHostnames` gives instances with public addresses public names. Private hosted zones and private names for endpoints need both. [[vpc-amazondns-concepts]]",
        "**What does not filter it.** Security groups and network ACLs can't block its traffic, but the limit of 1,024 packets per second applies. [[vpc-amazondns-concepts vpc-vpc-network-acls]]"
      ],
      next: [
        { q: "How do servers in the office look up names in a private hosted zone?", a: "Through an inbound Resolver endpoint. It gives the VPC Resolver addresses in your VPC, and the office DNS servers forward the private names to them over the VPN or Direct Connect. [[r53-resolver-overview-dsn-queries-to-vpc]]" },
        { q: "And the other way: servers in the VPC looking up office names?", a: "With an outbound Resolver endpoint and a forwarding rule. The rule names the office domain and the office DNS servers, and it is linked to the VPC. The endpoint's security group must allow TCP and UDP on port 53 out. [[r53-resolver-overview-forward-vpc-to-network]]" },
        { q: "Why might an instance lose DNS lookups under load?", a: "For each network interface, services at link-local addresses share a limit of 1,024 packets per second. It counts DNS questions, instance metadata requests and time requests together, and it can't be raised. Above it, the Route 53 Resolver rejects traffic. [[vpc-amazondns-concepts]]" }
      ],
      q: "Private names work in the old VPC but not in a new one. What do you compare?",
      a: "I compare three things. First, the two DNS settings of the VPC. DNS support is on by default. DNS hostnames is off by default in a VPC that you make yourself. Both must be on for private hosted zones. That is my first guess with a new VPC. Second, the private zone itself. It must be linked to the new VPC. A zone answers only in the VPCs on its list. Third, the DHCP option set. It tells the instances which DNS server to use. If the new VPC uses the company's own servers, they must send these names back to AWS. A server inside the VPC can ask the Amazon one. A server in the office needs an inbound Resolver endpoint. To prove it, I ask the Amazon DNS server directly from an instance in the new VPC. If that works and the normal lookup does not, the instance uses another DNS server. I have not set up private zones on AWS. My DNS experience is with Cloudflare, for the site I work on at Proptimal.",
      basis: "know",
      short: "Three things. First, the VPC's two DNS settings: DNS support is on by default, but DNS hostnames is off in a VPC you create, and private hosted zones need both. Second, the private zone must be linked to the new VPC. Third, the DHCP option set: if it names the company's DNS servers, they must send these names to AWS. To prove it, I ask the Amazon DNS server directly from an instance.",
      points: [
        "enableDnsSupport and enableDnsHostnames must both be on.",
        "DNS hostnames is off by default in a VPC you create.",
        "The private zone must be linked to the VPC.",
        "The DHCP option set may name other DNS servers.",
        "Test with dig against 169.254.169.253."
      ],
      s: "vpc-amazondns-concepts vpc-vpc-dns-updating vpc-dhcpoptionsetconcepts r53-hosted-zone-private-considerations r53-resolver-overview-dsn-queries-to-vpc"
    },
    {
      id: "ipv6",
      group: "vpc",
      imp: "less",
      title: "IPv6 in a VPC",
      what: "IPv6 addresses are longer than IPv4 addresses, and in AWS they are public by default. A private subnet uses an **egress-only internet gateway** for them, which lets connections out but not in.",
      why: "IPv6 faults often look like \"some clients fail\": an AAAA record exists, so some clients try IPv6, but a route or a rule for it is missing. Treating IPv4 and IPv6 as two separate networks is the habit that catches it.",
      breaks: [
        "The route for ::/0 is missing. 0.0.0.0/0 covers only IPv4.",
        "Security groups and network ACLs have no IPv6 rules.",
        "An AAAA record exists before the path is ready."
      ],
      checks: ["`curl -6 -v https://www.example.com`", "Route table: is there a line for ::/0, and where does it go?"],
      deep: [
        "**The VPC gets an IPv6 range,** from Amazon or your own, and each subnet gets a part of it, such as a /64. AWS adds a local route for it. [[vpc-vpc-migrate-ipv6-add vpc-subnet-sizing]]",
        "**Instances get IPv6 addresses** from their subnet's range. These are globally unique, so they are public. [[vpc-vpc-internet-gateway vpc-vpc-migrate-ipv6-add]]",
        "**A public subnet** sends ::/0 to the internet gateway, so traffic can start from both sides. [[vpc-vpc-migrate-ipv6-add vpc-vpc-internet-gateway]]",
        "**A private subnet** sends ::/0 to an egress-only internet gateway, which lets connections out and responses back, and stops connections that start outside. [[vpc-egress-only-internet-gateway]]",
        "**Rules are separate.** IPv4 rules in network ACLs don't apply to IPv6, so security groups and custom network ACLs need IPv6 rules too. [[vpc-custom-network-acl vpc-vpc-migrate-ipv6-add]]"
      ],
      next: [
        { q: "Why not a NAT gateway for IPv6?", a: "Because IPv6 addresses are public, so there is nothing to translate. The egress-only internet gateway keeps the address and only stops connections that start outside. A NAT gateway can do NAT64, so that IPv6 workloads reach IPv4 services, but that is a different job. [[vpc-egress-only-internet-gateway vpc-nat-gateway-basics]]" },
        { q: "Does an egress-only internet gateway keep state?", a: "Yes, it is stateful: it sends traffic out and sends the response back to the instance. It has no security group. The subnet's network ACL still applies and is stateless, so it needs rules for the replies. [[vpc-egress-only-internet-gateway]]" },
        { q: "How do you add IPv6 to an existing VPC?", a: "In four steps: give the VPC an IPv6 range and each subnet a part of it, such as a /64, add ::/0 routes, add IPv6 rules to security groups and custom network ACLs, and give the instances IPv6 addresses. [[vpc-vpc-migrate-ipv6-add]]" }
      ],
      q: "How do private instances reach the internet over IPv6 without being reachable themselves?",
      a: "With IPv4, I would use a NAT gateway. With IPv6 there is no need to hide addresses, because each address is public and unique. But I still do not want strangers to open connections to my servers. That is what the egress-only internet gateway is for. It lets my instances start connections, lets the replies back in, and stops everything that starts outside. In the route table of the private subnet, I send colon colon slash zero to it. That means \"all IPv6 addresses\". The security groups need IPv6 rules as well, because the IPv4 rules do not count for IPv6. I have not run IPv6 in a VPC. The point that I would keep in mind is that IPv4 and IPv6 are two separate networks on the same wire. So I check everything twice.",
      basis: "know",
      short: "With IPv6, every address is public and unique, so there's nothing to hide behind NAT. But I still don't want strangers opening connections to my servers. An egress-only internet gateway lets instances start connections and get replies, and stops anything that starts outside. In the private subnet's route table, I send ::/0 to it. And the security groups need IPv6 rules, because IPv4 rules don't count for IPv6.",
      points: [
        "IPv6 addresses in AWS are public and unique.",
        "An egress-only internet gateway lets connections out and replies in.",
        "Route ::/0 to it from the private subnet.",
        "Security groups and network ACLs need their own IPv6 rules.",
        "0.0.0.0/0 covers only IPv4."
      ],
      s: "vpc-egress-only-internet-gateway vpc-vpc-migrate-ipv6-add vpc-vpc-migrate-ipv6 vpc-subnet-route-tables vpc-vpc-internet-gateway"
    }
  ]);
})();

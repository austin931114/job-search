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
  G.topics = [
    {
      id: "open",
      group: "found",
      imp: "more",
      title: "What happens when you open a website",
      terms: ["dns", "default-gateway", "handshake", "tls", "http-request", "http-status-code"],
      diagram: "net-request",
      what: "The browser needs an address, a connection, a secure channel and then the page, in this order. Interviewers like this question, because they can stop you at any step and ask for more.",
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
        "Each step has its own error. \"Could not resolve host\" is step 1. A timeout is step 2 or 3. A certificate warning is step 4. A 403 or a 502 is step 6.",
        "The second try can skip steps, because the address is saved or the connection is still open. So \"now it works\" does not prove that the first steps are fine."
      ],
      checks: ["This command shows where the time goes. Every time counts from the start:"],
      next: [
        { q: "Before it asks DNS, where does the computer look?", a: "In saved answers first. The operating system keeps a cache, and it also reads the hosts file, a short list of names and addresses on the machine itself. On Windows, `ipconfig /displaydns` shows that cache, with the lines from the hosts file in it. So one wrong line in the hosts file can send one laptop to an old server while everyone else is fine. [[man-ipconfig man-hosts]]" },
        { q: "Which system calls does the browser make to get the page?", a: "It asks for the address with `getaddrinfo`, which is a library function, not a system call. Then it makes a socket and calls `connect` with that address and port 443, and the kernel runs the TCP handshake for it. After that the program writes the request into the socket and reads the answer from it. If nothing listens, `connect` fails with \"connection refused\", and if no answer comes, with a timeout. [[man-getaddrinfo man-connect rfc-9293]]" },
        { q: "And below that? How does the answer get from the network card to the program?", a: "When packets arrive, the network card raises an interrupt. On Linux, the driver keeps that interrupt switched off for a moment, and the kernel collects the waiting packets by polling, which is called NAPI. The data then goes up through IP and TCP to the socket, and the program's read call returns it. Say this much, and say where your knowledge stops. [[k-napi]]" }
      ],
      q: "I type https://www.example.com and press Enter. What happens, step by step?",
      a: "First the browser needs an address. It looks in its own saved answers. Then the system asks a DNS resolver and gets an IP address with a TTL. Next comes the connection. The address is not in my own network, so my laptop sends the packet to its router, and the routers pass it on. Then the TCP handshake on port 443: SYN, SYN-ACK, ACK. Then TLS. The browser says which site it wants. The server shows its certificate, and the browser checks the name, the dates and who signed it. Both sides also agree on keys, so everything that follows is encrypted. Now the browser sends the HTTP request: the method GET, the path and the host name. In AWS, a load balancer often takes it and passes it to a healthy target. The app may ask a database. The answer comes back with a status code, such as 200. The browser reads the page and loads the pictures and scripts in the same way. I use the same list for support cases. The error message tells me at which step it stopped. The site I work on at Proptimal has Cloudflare in front. So there the browser talks to the CDN first.",
      basis: "work",
      s: "rfc-1034 rfc-1122 rfc-9293 rfc-8446 rfc-9110 alb-introduction man-curl"
    },
    {
      id: "layers",
      group: "found",
      imp: "more",
      title: "Network layers (OSI and TCP/IP)",
      terms: ["osi-model", "ip-address", "port", "connection-timed-out", "connection-refused", "http-status-code"],
      what: "A layer model splits a connection into steps, and each step has its own job. The OSI model has seven layers and the TCP/IP model has four, but for troubleshooting you only need their order.",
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
        "Network layer: no route. You see a timeout.",
        "Transport layer: nothing listens on the port. You see \"connection refused\".",
        "Application layer: an answer arrives, but it is an error such as 403 or 502."
      ],
      checks: ["Start in the middle: `nc -vz host 443`. If it connects, the lower layers work and you look up. If not, you look down."],
      next: [
        { q: "Name the seven layers.", a: "From the bottom: physical (the signal on the cable or radio), data link (frames between hardware addresses), network (IP and the path), transport (TCP and UDP), then session, presentation and application. The internet's own model, TCP/IP, folds them into four: link, internet, transport and application. [[man-osiwin rfc-1122]]" },
        { q: "Where does TLS sit?", a: "Between TCP and HTTP. TLS needs a reliable stream below it, which TCP gives, and HTTP runs inside it. People place it at layer 5 or 6 of the OSI picture. Do not argue about the number. Say what sits below it and what sits above it. [[rfc-8446]]" },
        { q: "At which layer do a switch, a router and a load balancer work?", a: "A switch works at layer 2 with MAC addresses, and a router at layer 3 with IP addresses. A Network Load Balancer works at layer 4, and an Application Load Balancer at layer 7, because it reads the HTTP request. That tells you which errors each one can make: only a layer 7 device can answer with a 502. [[man-kbridge rfc-1812 nlb-introduction alb-introduction]]" }
      ],
      q: "How do you use the OSI model when you troubleshoot?",
      a: "I do not recite it. I use it to cut the problem in half. I test the port first, because that is the middle. If the port connects, the addresses, the routes and the firewalls are fine. Then I look at the certificate, the web answer and the app. If the port does not connect, I look at the route and the firewalls. It also helps me to read errors. A timeout belongs to the lower layers. A 403 or a 502 belongs to the top. So I do not waste time on security groups when the server has already answered. I learned the website path in this order: DNS, load balancer, network ACL and security group, instance, web server, app, database. That is the same idea with AWS names.",
      basis: "know",
      s: "rfc-1122 alb-introduction nlb-introduction"
    },
    {
      id: "ip",
      group: "found",
      imp: "more",
      title: "IP addresses, private and public",
      terms: ["ip-address", "private-ip-range", "public-ip", "elastic-ip", "internet-gateway", "link-local-address"],
      what: "An IP address is the number that packets are sent to, such as 10.0.1.20. Private addresses work only inside private networks, and public addresses work on the whole internet.",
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
        { q: "A server has a public IP. Is that insecure by itself?", a: "Not by itself. The risk is what answers on that address. A firewall, such as a security group, should open only the ports the service needs, to the addresses that need them. Keep management doors, such as SSH, remote desktop or a file share, closed to the whole internet, and reach them over a VPN or a private path. An open port with old software behind it is the real danger, so patching matters as much as the rule. [[vpc-security-group-rules ec2-security-group-rules-reference]]" },
        { q: "How do you know if an address is private?", a: "Three ranges are private: 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. Routers on the internet do not carry them, so the same address can exist in many companies. An address that starts with 169.254 is link-local: a device gives it to itself when no DHCP server answers. [[rfc-1918 rfc-3927]]" },
        { q: "What is the difference between a static and a dynamic address?", a: "A dynamic address is lent by DHCP for a time and can change. A static one is set by hand, or the DHCP server is told to give the same device the same address every time. Servers and printers get fixed addresses, so that others can find them. In AWS, an Elastic IP is the fixed public address. [[rfc-2131 ec2-using-instance-addressing]]" }
      ],
      q: "An instance has a public IP. But on the machine itself you see only a private one. Is something wrong?",
      a: "No, this is normal. The instance only knows its private address. The public one lives at the internet gateway. When a packet leaves, the gateway puts the public address on it. When a packet comes in, it does the reverse. This matters in practice. An app cannot listen on the public address, because the machine does not have it. It should listen on all its own addresses, or on the private one. And inside the VPC, machines should talk to each other by private address or private name. Then the traffic stays inside, and security group rules that name another group work. I ran a web service in containers on an EC2 instance. There, too, the machine itself knows only its private address.",
      basis: "work",
      s: "rfc-1918 vpc-vpc-internet-gateway ec2-using-instance-addressing vpc-security-group-rules rfc-3927"
    },
    {
      id: "cidr",
      group: "found",
      imp: "more",
      title: "CIDR and subnet math",
      terms: ["cidr", "subnet-mask", "subnet", "private-ip-range", "vpc-peering"],
      what: "CIDR writes an address range as a start and a number, such as 10.0.0.0/16. The number says how many of the 32 bits are fixed, so a bigger number means a smaller range.",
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
        "A machine has the wrong mask (its idea of the range). It then looks for far machines next door and never asks the router."
      ],
      checks: [
        "`aws ec2 describe-subnets --filters Name=vpc-id,Values=vpc-0abc --query \"Subnets[].[SubnetId,CidrBlock,AvailableIpAddressCount]\" --output table`"
      ],
      next: [
        { q: "What is the mask of a /26, written the old way?", a: "255.255.255.192. A /26 fixes 26 bits, so 6 bits are left, and 2 to the power of 6 is 64 addresses. 256 minus 64 is 192. Windows still shows the mask in this form, for example in `ipconfig`. [[rfc-4632 man-ipconfig]]" },
        { q: "Outside AWS, how many addresses can you use in a /24?", a: "254. The first address names the network and the last one is the broadcast for it, so an ordinary network loses two. AWS keeps three more in each subnet, for its router, its DNS and later use, so there you lose five. [[rfc-1122 vpc-subnet-sizing]]" },
        { q: "Why split a network into subnets at all?", a: "To give each group its own rules. In AWS, each subnet has its own route table and network ACL, so the load balancer can sit in a public subnet and the database in a private one. In an office, the router between subnets also stops broadcasts, so a noisy floor stays on its own floor. [[vpc-configure-subnets rfc-1812]]" }
      ],
      q: "You need a subnet for 100 instances. Which size do you choose, and why?",
      a: "I count in powers of two. A /26 has 64 addresses, so it is too small. A /25 has 128. AWS keeps 5 of them in every subnet, so 123 are left. That fits 100 instances. But I would ask about growth. Load balancers, endpoints and Lambda also take addresses from the subnet. So I would rather take a /24, with 251 usable addresses, if the VPC has room. I would also check that the range does not overlap with another VPC or the office. Two VPCs with the same range cannot be peered. And with a VPN to the office, the VPC's own range always wins, so some traffic would never leave.",
      basis: "know",
      s: "vpc-subnet-sizing rfc-4632 alb-application-load-balancers peer-vpc-peering-basics vpn-vpn-route-priority lam-configuration-vpc"
    },
    {
      id: "tcpudp",
      group: "found",
      imp: "more",
      title: "TCP and UDP",
      terms: ["tcp", "udp", "handshake", "connection-refused", "connection-timed-out", "dns"],
      what: "TCP first sets up a connection, and then makes sure that all data arrives in the right order. UDP just sends packets without setup or checks, so it starts faster but can lose data.",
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
      q: "What is the difference between TCP and UDP, and why does it matter when you troubleshoot?",
      a: "TCP is like a phone call. Both sides say hello first, and lost words are repeated. UDP is like a postcard. You send it and hope. For troubleshooting this means: with TCP, I can test the port and get a clear result. Connected, refused or timeout. With UDP there is no hello, so an open port and a blocked port can look the same. Then I test with the real program. DNS is the best example. Most questions go over UDP. Long answers move to TCP. If a firewall allows UDP but blocks TCP, short answers work and long ones do not. That looks like a strange, random error, but it is a rule. At Volvo Cars I supported users with VPN problems. I keep in mind that a VPN needs its own ports and protocols open, before anything inside it can work.",
      basis: "work",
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
      breaks: [
        "SYN gets no answer: a timeout. Look at routes and firewalls.",
        "SYN gets a **RST** (reset): \"connection refused\". Nothing listens on that port.",
        "The handshake works, then silence: look at the certificate step, the packet size or a slow app.",
        "Many connections in CLOSE-WAIT: the other side hung up, and your app forgot to. That is a bug in the app."
      ],
      checks: [
        "`curl -v` prints \"Connected to\" when the handshake is done. Newer versions print \"Established connection to\".",
        "`ss -tan` shows the state of each connection.",
        "Flow logs with the field `tcp-flags`: 2 is a SYN, 18 is a SYN-ACK."
      ],
      next: [
        { q: "After your checks, the cause is in TCP. What could it be, and how do you tell?", a: "I look for four things. Resets: something ends the connection at once, the app or a device on the way. Retransmissions: packets get lost, so everything is slow. A full queue: the app takes new connections too slowly. No free ports: thousands of short connections in TIME-WAIT. `ss -tan` shows the states, `ss -ti` the round-trip time, and a short tcpdump shows resets and repeated SYNs. [[man-ss man-tcpdump man-listen rfc-9293]]" },
        { q: "How do you fix a full queue of new connections?", a: "Each listening socket keeps a queue of finished handshakes that the app has not taken yet. Its length is the backlog that the app passes to `listen`, and Linux caps it at `net.core.somaxconn`, 4096 by default since Linux 5.4 and 128 before it. When it is full, Linux by default ignores new clients instead of refusing them, so they wait and send again, while the server looks calm. Fix the slow part first, with more workers or faster code, then raise the backlog and the cap. [[man-listen man-ipsysctl]]" },
        { q: "Why do many TIME-WAIT connections matter?", a: "The side that closes first keeps the connection in TIME-WAIT for a while, so that late packets cannot mix with a new connection on the same ports. That is normal. But with thousands of short connections to one server, the client can run out of temporary ports. Reuse connections with keep-alive or a pool instead of opening a new one for each request. [[rfc-9293 man-ss]]" }
      ],
      q: "One client gets \"connection refused\", another gets a timeout. What is the difference?",
      a: "Refused is an answer. The client's first packet reached the machine, and the machine said no, because nothing listens on that port. So the route and the firewalls are fine. I go to the server and check if the app is running, on the right port and on the right address. A timeout is silence. The packet was dropped on the way, or the reply was. So I check the route, the security group and the network ACL. In AWS, a security group drops packets without an answer. So a missing rule looks like a timeout, not like a refusal. If two clients see different errors for the same server, I compare their paths. One gets through to the machine, and the other does not. At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. This one question already separates a network problem from a server problem.",
      basis: "work",
      s: "rfc-9293 man-curlerr b-curlconnect vpc-flow-log-records ec2-troubleshootinginstancesconnecting"
    },
    {
      id: "close",
      group: "found",
      imp: "less",
      title: "How a connection ends, and how TCP repairs losses",
      what: "A normal end is polite: each side says \"I am done\" with a **FIN**, and the other side confirms it. A **reset** (RST) ends the connection at once.",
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
      q: "A download is very slow, but it never fails. How do you find out if the network loses packets?",
      a: "TCP hides lost packets. It sends the lost part again, so nothing fails, but it takes longer. So I do not look for errors. I look for repairs. The number to watch is the retransmissions. In AWS, Network Flow Monitor in CloudWatch shows them together with the round-trip time. On the machine itself, a tcpdump file opened in Wireshark shows them too. If many packets are sent again, I look for the place where they get lost, with mtr from both sides. If there are almost none, I think of two other reasons. The receiver may be too slow, and then its window is small. Or the way is long. A connection can send only a limited amount before it must wait for a confirmation. So a long distance makes a single connection slow, even on a perfect line. And I compare. Is it slow for everyone, or only from one place? Is a small file slow too? The idea that I keep is this: slow without an error often means that TCP is repairing something.",
      basis: "know",
      s: "rfc-9293 man-ss man-tcpdump vpc-nat-gateway-troubleshooting amazoncloudwatch-monitoring-cloudwatch-networkflowmonitor-what-is-networkflowmonitor"
    },
    {
      id: "ports",
      group: "found",
      imp: "more",
      title: "Ports and ephemeral ports",
      terms: ["port", "ephemeral-port", "stateful-firewall", "security-group", "network-acl"],
      what: "A port is a number that tells a machine which program gets the packet. The client uses a temporary port for itself, the ephemeral port, and the reply goes back to that one.",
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
      q: "Why does a network ACL need a rule for ports 1024 to 65535?",
      a: "Because of the reply. When a client connects to port 443, it uses a temporary port on its own side. The server sends the answer to that temporary port. A security group remembers the connection and lets the answer through. A network ACL does not remember anything, so the answer needs its own rule. The exact range depends on the client. Linux uses 32768 to 60999 by default. AWS's page still gives 61000, the default of older kernels. Load balancers, NAT gateways and Lambda use 1024 to 65535. So the safe choice for replies is 1024 to 65535. If only a part of the range is open, some connections work and some do not. That is why I ask about network ACLs when I hear \"it fails sometimes\". I have not managed network ACLs in production. At Volvo Cars I worked with Azure Kubernetes. The question there is the same: which port does the app really use?",
      basis: "bridge",
      s: "vpc-custom-network-acl vpc-infrastructure-security rfc-1122 man-ss man-ipsysctl k-portrange41"
    },
    {
      id: "switch",
      group: "found",
      imp: "less",
      title: "Switch, router and MAC address",
      what: "A **switch** connects the machines inside one network and uses their hardware address, the **MAC address**. A **router** connects different networks and uses the IP address.",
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
        { q: "How does the switch know which port leads to which machine?", a: "It learns. For each frame that comes in, it notes the source MAC address and the port, and keeps that pair in a table for a while. A frame for a known address goes out on that one port. A frame for an unknown address, and a broadcast, goes out on every port. [[man-kbridge]]" },
        { q: "The line quality is poor and frames arrive damaged. How would you see it?", a: "Error checking belongs to the data link layer: each frame carries a checksum, the CRC, and a frame that fails it is counted as a bad packet, not passed on as a good one. On Linux, `ip -s -s link`, with the option twice, shows these counters, with CRC errors among them. On a switch, look at the error counters of the port. TCP then sends the lost data again, so users see slowness, not an error. Rising CRC errors on one port point to the cable, the plug or the port. [[man-osiwin k-stats rfc-9293]]" }
      ],
      q: "What is the difference between a switch and a router?",
      a: "A switch works inside one network. It reads the MAC address, the hardware address of the network card, and passes the data to the right machine. A router connects networks. It reads the IP address, looks into its route table and sends the packet to the next network. Both addresses travel with the packet. The IP address says where it goes in the end. The MAC address says only who gets it next. So the MAC address changes at every router, and the IP address stays the same, unless NAT changes it. ARP connects the two. It asks in the local network who has a certain IP address, and the answer is a MAC address. For troubleshooting I use it like this. If a machine reaches its neighbours but nothing else, I look at the router. If it does not even reach its neighbours, I look at the cable, the Wi-Fi or the switch. In AWS I would not see a switch at all. A VPC has a router, and I control it with route tables. So I keep one thing in mind: what each address is for. That shows me where to look.",
      basis: "know",
      s: "man-kbridge rfc-1812 rfc-826 vpc-subnet-route-tables vpc-subnet-sizing man-ipaddr man-ipneigh"
    },
    {
      id: "arp",
      group: "found",
      imp: "less",
      title: "ARP",
      what: "ARP finds the hardware address (the MAC address) of a machine in the same network when you know only its IP address. It asks everyone nearby \"who has this address?\", and the owner answers.",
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
      q: "When does a machine use ARP, and when does it use its router?",
      a: "The machine first asks: is this address in my own network? It uses its mask to decide. If yes, it uses ARP to find the hardware address and sends the packet directly. If no, it sends the packet to its router, the default gateway. It uses ARP only to find the router. So a wrong mask gives a strange picture. The internet works, but some machines that should go through the router do not, because my machine looks for them nearby. In AWS you rarely need this. But for an on-premises customer it is a good check when only one address range fails. I have not solved an ARP problem at work. I know it as the last step at the bottom of the path.",
      basis: "bridge",
      s: "rfc-826 rfc-1122 man-ipneigh vpc-flow-logs-limitations"
    },
    {
      id: "dhcp",
      group: "found",
      imp: "more",
      title: "DHCP: how a device gets its address",
      terms: ["dhcp", "subnet-mask", "default-gateway", "arp", "link-local-address"],
      what: "DHCP gives a device its network settings when it joins a network: an IP address, the mask, the router and the DNS server. The device and the server exchange four messages: **discover**, **offer**, **request** and **acknowledge**.",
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
        { q: "New devices get no address, but the old ones work. What is wrong?", a: "Most likely the pool is used up: every address in the range is lent out. Old devices keep their leases, new ones get no offer, and they fall back to 169.254.x.x. Check the free addresses on the server, then make the range larger, shorten the lease time, or remove old reservations. If the server sits in another network, also check that the router still passes the requests on. [[rfc-2131 rfc-3927]]" }
      ],
      q: "You connect a new laptop to the office network. What happens before it can open a website?",
      a: "The laptop has no address yet, so it asks for one. It sends a DHCP discover message to everyone in the local network. A server offers an address, the laptop requests it, and the server acknowledges it. With the address come the mask, the router and the DNS server. All of this is lent for a certain time, the lease. Now the laptop can look up the name of the website. If the DNS server is in another network, the laptop needs its router first. It uses ARP to find the router's hardware address. Then the DNS question goes out, and after that the connection to the website. If this fails, I look at the address first. If it starts with 169.254, no DHCP server answered. Then I check the cable, the Wi-Fi and the DHCP server. If the address is fine but names do not work, I check which DNS server the laptop got. At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. In a case like that, a good first question is: which address and which DNS server does this laptop have right now?",
      basis: "work",
      s: "rfc-2131 rfc-3927 rfc-826 man-ipconfig man-resolvectl vpc-dhcpoptionsetconcepts vpc-dhcpoptionset"
    },
    {
      id: "usernet",
      group: "found",
      imp: "more",
      title: "A user has no internet, no Wi-Fi or no VPN",
      terms: ["dhcp", "link-local-address", "default-gateway", "dns", "nslookup"],
      what: "Help desk and IT support interviews often start here: one person cannot get online, or the VPN connects and nothing inside works. Work from the device outward: the link, the address, the router, then names. Ask early whether other people have the same problem, because that decides where you look.",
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
        { q: "On the VPN, the user reaches nothing inside. How do you tell routing, DNS and split tunnel apart?", a: "Try an internal server by IP address first. If the IP address works and the name does not, it is DNS: the laptop asks a server that does not know internal names. If the IP address fails too, it is routing: with split tunnel, only the networks on the VPN's list go into the tunnel, so a missing one goes out to the internet and gets lost. If the user also loses the internet, the VPN probably sends all traffic into the tunnel, and the other side gives it no way out. [[cvpn-split-tunnel-vpn cvpn-no-internet-access]]" },
        { q: "How would you explain the DNS part to a user who is not technical?", a: "The VPN opens the door to the office, but your laptop still asks the home phone book for office names, and that book does not have them. We will tell the laptop to use the office phone book while the VPN is on." },
        { q: "The internet is slow for one user. Where do you start?", a: "Compare. Is it slow on a cable too, and on another device? A ping to the gateway with times that jump around points to Wi-Fi. A long pause before every site starts points to DNS. If only one site is slow, look at that site or the way to it. [[man-wifiwin man-ping]]" }
      ],
      q: "A user calls: \"I have no internet.\" Walk me through it.",
      a: "First I ask if anyone near them has the same problem, because that decides where I look. If the whole office is down, it is the network, and I check the router and the provider's line. If it is only this user, I work from the device outward. Is Wi-Fi on, airplane mode off, the cable in? Then I have them run ipconfig with the option all, and read the address back to me. An address that starts with 169.254 means that no DHCP server answered, so I renew the lease and check the Wi-Fi or the port. A normal address with a gateway means that I ping the gateway next. No reply means the problem sits between the laptop and the router. If the gateway answers, I try a name. If an IP address works but a name does not, it is DNS, and I read the DNS servers in the same output. I say each step in plain words, and I tell the user what I found before I move on, so they know what is happening.",
      basis: "know",
      s: "man-ipconfig rfc-2131 rfc-3927 man-wifiwin man-ping man-resolvedns cvpn-split-tunnel-vpn"
    },
    {
      id: "mtu",
      group: "found",
      imp: "less",
      title: "MTU and fragmentation",
      what: "MTU (maximum transmission unit) is the biggest packet that a link can carry, in bytes. A packet that is too big is cut into pieces, called fragments, or it is dropped.",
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
        "Fix: on an AWS Site-to-Site VPN, lower the segment size (MSS) on the VPN device to 1406 or less. On other paths, allow ICMP type 3 code 4 (\"too big\")."
      ],
      q: "Login works, but big downloads hang. What is your theory, and how do you prove it?",
      a: "My theory is packet size. The handshake and a login use small packets. A download uses full ones. If one link on the way is smaller, the full packets are dropped. Normally a router sends back \"too big\", and the sender adapts. If a firewall blocks that message, the sender keeps trying, and the download hangs. I prove it with ping. I send a packet of 1500 bytes that may not be split. If it fails, I go down until it passes. That number is the real limit of the path. Then I fix the cause. On an AWS Site-to-Site VPN, I set a smaller segment size on the VPN device, because this VPN does not support the \"too big\" message. On other paths, I allow that message in the firewall. I supported VPN users at Volvo Cars. I cannot say that I solved this fault there. But I know where it hides: in tunnels, because they leave less room.",
      basis: "work",
      s: "ec2-network-mtu vpc-path-mtu-discovery rfc-1191 vpn-vpn-limits tgw-transit-gateway-quotas vpc-nat-gateway-troubleshooting man-ping"
    },
    {
      id: "deeper",
      group: "found",
      imp: "more",
      title: "When they stop you and go deeper",
      terms: ["handshake", "ephemeral-port", "round-trip-time", "sni", "cipher-suite", "time-to-first-byte"],
      what: "After \"what happens when you open a website\", the interviewer often picks one step and asks for more. They ask until you no longer know, and that is normal. Practice the main answer in three lengths: one minute, three minutes with one detail for each step, and one step in depth.",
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
      s: "rfc-9293 rfc-8446 rfc-1035 rfc-2131 rfc-826 rfc-6066 rfc-9110 rfc-9113 man-curl b-firefox136 b-chrome154"
    },
    {
      id: "dns",
      group: "web",
      imp: "more",
      title: "DNS: from a name to an address",
      terms: ["dns", "recursive-resolver", "root-server", "tld", "authoritative-name-server", "ttl"],
      what: "DNS turns a name such as www.example.com into an IP address. Your device asks a **resolver**, and the resolver asks the root servers, then the servers for .com, and then the name servers of example.com.",
      more: [
        "The name servers that hold the real records are called **authoritative**. A resolver only keeps copies.",
        "Your device asks a **recursive** question: \"Give me the final answer.\" The resolver asks the others in an **iterative** way: each one only says whom to ask next."
      ],
      breaks: [
        "**NXDOMAIN**: the name does not exist in the zone that was asked.",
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
        { q: "People say a DNS change needs time to propagate. What really happens?", a: "Nothing is pushed out to the world. First the provider's own name servers get the change, which at Route 53 usually takes less than a minute. After that, every resolver that saved the old answer keeps using it until its TTL runs out. So the old TTL decides how long the change takes. [[r53-best-practices-dns rfc-1034]]" }
      ],
      q: "A user types your domain name. What happens until the first packet reaches your server?",
      a: "The browser first looks in its own saved answers, and the operating system does the same. If there is nothing, the device asks a resolver, usually the one from the company or the internet provider. If the resolver has no copy, it asks step by step. A root server names the servers for .com. Those name the servers for my domain. My name servers give the real address, together with a TTL, the time that others may keep it. The resolver saves the answer and passes it on. Then the browser opens a TCP connection to that address. So when a name fails, I ask who gave the wrong answer: my name servers, or somebody with an old copy. The site I work on at Proptimal uses Cloudflare for DNS, with the CDN in front. So the address that users get is not the one of my app. It is important to know that before you test.",
      basis: "work",
      s: "rfc-1034 rfc-1035 rfc-2308 r53-welcome-dns-service man-dig"
    },
    {
      id: "records",
      group: "web",
      imp: "less",
      title: "DNS record types",
      what: "A DNS record is one entry in a zone, the list of names for one domain. Its type says what it holds: an address, another name, a mail server and so on.",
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
      checks: ["`dig NS example.com`, `dig CNAME www.example.com`", "`aws route53 list-resource-record-sets --hosted-zone-id Z123`"],
      q: "A customer wants example.com, without www, to point to a load balancer. A CNAME is refused. What do you suggest?",
      a: "I would suggest an alias record. The top of a domain, also called the zone apex, already has other records, such as the name servers. A CNAME says \"this name is only another name for that one\", so it cannot stand next to them. That is a rule of DNS, not of AWS. An alias is a special record in Route 53. It points to an AWS resource, such as a load balancer or CloudFront, and gives back its current addresses. It is allowed at the top of the domain. It also costs nothing for these targets, and it follows when the load balancer changes its addresses. So nobody should write those addresses down by hand. For www, both a CNAME and an alias work. I have worked with Cloudflare for DNS, not with Route 53 in production. But the rule about the top of the domain is the same everywhere.",
      basis: "know",
      s: "r53-resourcerecordtypes r53-resource-record-sets-choosing-alias-non-alias rfc-2308 rfc-1034"
    },
    {
      id: "ttl",
      group: "web",
      imp: "more",
      title: "DNS TTL and caching",
      terms: ["ttl", "dns-record", "a-record", "recursive-resolver", "curl"],
      what: "TTL (time to live) is the number of seconds for which others may keep a DNS answer. Until it runs out, resolvers, devices and browsers can go on with the old answer.",
      breaks: [
        "After a change, some users reach the old address until the TTL has run out.",
        "\"No such name\" is kept as well. This is called **negative caching**. If you look up a name before you create it, it stays missing for a while.",
        "Some programs keep an address much longer. Java has its own DNS cache, and AWS recommends 5 seconds there.",
        "Somebody wrote down the IP address of a load balancer. Those addresses change."
      ],
      checks: ["Run `dig` twice. If the TTL counts down, you see a saved copy.", "Compare it with `dig www.example.com @<authoritative server>`."],
      next: [
        { q: "Which TTL would you choose for a record?", a: "It is a trade-off. A short TTL means that changes reach users fast, but resolvers ask more often, which costs more queries. A long one is faster and cheaper for users, but a change takes longer. AWS names 60 or 120 seconds for records that must move fast in a failover, and an hour to a day for records that rarely change, such as NS and MX. [[r53-best-practices-dns]]" },
        { q: "You lowered the TTL in time, but a few users still reach the old server. Why?", a: "Something on their side keeps the answer longer. A program can have its own cache; Java is the known case, and AWS says to set its TTL by hand. Or the user has the old address in the hosts file. Ask the user to empty the saved answers, test with `dig`, and look at the hosts file. [[sdk-for-java-developer-guide-jvm-ttl-dns man-hosts man-dig]]" },
        { q: "How do you empty the DNS cache on a computer?", a: "On Windows, `ipconfig /flushdns`. On Linux with systemd-resolved, `resolvectl flush-caches`. The browser may keep its own copy, so test again in a new window or with `curl`. [[man-ipconfig man-resolvectl]]" }
      ],
      q: "You will move a site to a new IP address on Saturday at 10:00. How do you prepare DNS?",
      a: "I start days before. I look at the TTL. If it is one day, I lower it to 60 seconds at least one day before the move. The old TTL has to run out first, so that everyone has picked up the short one. On Saturday I check that the new server works. I use curl with the resolve option, so that I test the real name against the new address before users see it. Then I change the record. Within a minute or two most users are on the new server. I keep the old server running, because some programs keep addresses longer than they should. I watch its log. When nobody comes any more, I turn it off and raise the TTL again. At Proptimal I use Cloudflare for DNS, so I would do the same steps there.",
      basis: "work",
      s: "r53-best-practices-dns rfc-2308 r53-troubleshooting-new-dns-settings-not-in-effect elb-how-elastic-load-balancing-works sdk-for-java-developer-guide-jvm-ttl-dns man-curl"
    },
    {
      id: "split",
      group: "web",
      imp: "less",
      title: "Split-horizon DNS",
      what: "Split-horizon DNS means that one name has two answers, one inside and one outside. Inside the VPC the name leads to a private address, and on the internet it leads to a public one.",
      breaks: [
        "A name is missing in the inside zone. It then fails inside, although it works outside.",
        "A VPN user asks a public DNS server and gets the public address, or none.",
        "Somebody changes one side and forgets the other one."
      ],
      checks: ["Ask both sides: `dig app.example.com` inside, and `dig app.example.com @8.8.8.8` for the public answer."],
      q: "Why would you give one name two answers, and what can go wrong?",
      a: "The reason is a short and private way. Users outside reach the app through the public load balancer. Servers inside use the same name but get a private address, so the traffic stays in the VPC. Nobody has to remember two names. What goes wrong is nearly always a difference between the two lists. A new name is added outside and forgotten inside. Then it works on every laptop and fails in the VPC. Or a VPN user asks the wrong DNS server and gets the answer for outside. So my first question is: where are you, and which DNS server answered you? Then I compare the two answers. At Volvo Cars I helped users with VPN problems. There the same test helps: same name, two places.",
      basis: "work",
      s: "r53-hosted-zone-private-considerations r53-resolver"
    },
    {
      id: "tls",
      group: "web",
      imp: "more",
      title: "TLS and certificates",
      terms: ["tls", "certificate", "certificate-authority", "certificate-chain", "subject-alternative-name", "cname"],
      what: "TLS encrypts the connection and proves that the server is the one you asked for. The proof is a **certificate**: a file with the server's names, signed by an authority that your device trusts.",
      more: [
        "**Why two kinds of keys?** The certificate belongs to a key pair: one key is public, and the other one stays secret on the server. With it, the server proves who it is. This is called **asymmetric**. The data itself is encrypted with one key that both sides share. They agree on it in the handshake. This is called **symmetric**, and it is faster.",
        "**Shorter lifetimes.** Since March 15, 2026, a public certificate lasts at most 200 days. The limit falls to 100 days on March 15, 2027 and to 47 days on March 15, 2029, so renewal must be automatic. [[man-cabsc081]]",
        "**Post-quantum key exchange.** New systems now add X25519MLKEM768 to TLS 1.3, a way to agree on the key that a future quantum computer can't break: OpenSSL since 3.5 (April 2025), and Apple's systems since iOS 26 and macOS Tahoe 26. A server that does not support it simply picks another option. Some old servers fail, because their TLS code cannot read the larger first message. So when only the newest phones or laptops fail to connect, suspect this first. [[man-opensslnews man-applepq]]"
      ],
      breaks: [
        "It has expired.",
        "The name is not on its list, the **SAN** (subject alternative name). `*.example.com` covers www.example.com, but not example.com or a.b.example.com.",
        "The chain is not complete. The server forgot to send the certificate in the middle, so some clients cannot check it.",
        "The two sides share no TLS version or **cipher suite**, a set of encryption methods. The handshake fails.",
        "An old client does not say which name it wants (**SNI**, server name indication). It then gets the default certificate."
      ],
      checks: [
        "`openssl s_client -connect www.example.com:443 -servername www.example.com </dev/null | openssl x509 -noout -text`. Look for \"Not After\" and \"Subject Alternative Name\".",
        "Console: Certificate Manager (ACM), status and renewal. As of December 2026, a public certificate from ACM is valid for 198 days. The public limit falls to 100 days on March 15, 2027, and ACM had announced no change for that by December 23, 2026. [[man-acm198 man-acmhistory man-cabsc081]] `aws acm describe-certificate --certificate-arn <arn>`"
      ],
      next: [
        { q: "Walk me through the TLS 1.3 handshake.", a: "The client sends a Client Hello: the TLS versions and cipher suites it knows, its half of the key exchange, and the site name (SNI). The server answers with a Server Hello: its choice and its half of the key. From here on everything is encrypted. The server sends its certificate, a signature that proves it holds the private key, and a Finished message. The client checks all three and sends its own Finished. That is one round trip before the request can go. [[rfc-8446 rfc-6066]]" },
        { q: "A browser accepts the certificate, but a script on a server says \"unable to get local issuer certificate\". Why?", a: "The script cannot build the chain to an authority it trusts. Most often the server does not send the certificate in the middle, and the script does not go and find it. Or the server's list of trusted authorities is old. `openssl s_client -showcerts` shows what the server really sends. Fix the chain on the server, not the check in the script. [[man-openssl man-opensslerr]]" },
        { q: "What is mutual TLS?", a: "Normally only the server shows a certificate. With mutual TLS, the server also asks the client for one and checks it, so both sides prove who they are. It is used between services and for partner APIs. A failure then often means that the client sent no certificate, or one that the server does not trust. [[rfc-8446]]" }
      ],
      q: "Users get a certificate warning. If they click it away, the site works. Where do you look?",
      a: "The site works after the click, so the network, the server and the app are fine. Only the proof of identity fails. There are three main causes: the date, the name and the chain. I look at the certificate that users really get. Has it expired? Is the exact name on it? A wildcard covers only one level. So star dot example.com does not cover example.com itself. Does the server send the full chain? If not, some devices accept it and others do not. Then I ask who shows the certificate. With a CDN or a load balancer in front, it is not the one on the web server. If ACM should have renewed it, I check if the CNAME record for the proof is still in DNS. Once it has expired, I need a new certificate. The site I work on at Proptimal is behind Cloudflare's CDN. So I would start with the certificate that the CDN shows.",
      basis: "work",
      s: "rfc-8446 kms-developerguide-kms-cryptography alb-https-listener-certificates acm-acm-concepts acm-troubleshooting-renewal alb-load-balancer-troubleshooting"
    },
    {
      id: "http",
      group: "web",
      imp: "more",
      title: "HTTP, HTTPS and status codes",
      terms: ["http-status-code", "https", "http-401", "http-403", "http-502", "http-504"],
      what: "HTTP is the language of the web: the client sends a request, and the server sends an answer with a status code. HTTPS is the same language inside an encrypted TLS connection.",
      table: {
        head: ["Code", "Plain meaning", "Look at"],
        rows: [
          ["400", "I cannot read this request", "Headers, format"],
          ["401", "Who are you?", "Sign-in, token"],
          ["403", "I know you, but you may not", "Permissions, web firewall"],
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
        "Two machines can create a 5xx: the load balancer or the app. Find out which one."
      ],
      checks: [
        "`curl -v https://www.example.com/path`",
        "CloudWatch: `HTTPCode_ELB_5XX_Count` is made by the load balancer, `HTTPCode_Target_5XX_Count` by the app."
      ],
      next: [
        { q: "HTTP is called stateless. What does that mean?", a: "Each request stands on its own, and the server does not have to remember the one before. So anything that must last, such as a sign-in or a cart, travels with every request: in a cookie or in a token in the `Authorization` header. [[rfc-9110 rfc-6265]]" },
        { q: "What changed with HTTP/2 and HTTP/3?", a: "HTTP/1.1 sends one answer after another on a connection, so browsers open several connections at once. HTTP/2 sends many requests side by side over one TCP connection, as binary frames. But one lost packet then stalls all of them, because TCP repairs the stream in order. HTTP/3 runs over QUIC on UDP, which repairs each stream on its own, and its setup needs fewer round trips. [[rfc-9112 rfc-9113 rfc-9114]]" },
        { q: "What do 301, 302 and 304 mean?", a: "A 301 says that the page has moved for good, and browsers and caches may remember that. A 302 says that it is somewhere else for now, so the client should keep using the old address. A 304 is not a move: the client asked \"has it changed?\", and the server says no, use your saved copy. [[rfc-9110]]" }
      ],
      q: "What is the difference between a 401 and a 403? And between a 502 and a 504?",
      a: "A 401 means that the server does not know who I am. The sign-in is missing or wrong. A 403 means that it understood me and still says no. So for a 401 I check the token, and for a 403 I check the permissions. A 502 and a 504 come from a middleman, such as a load balancer. With a 502, the server behind it gave a broken answer or hung up. With a 504, no answer came in time. So for a 502 I look for a crash or a wrong port. For a 504 I first check if the load balancer can reach the server at all, and then if the app is slow. All four tell me one more thing: the network up to the machine that answered works. At Volvo Cars I helped users with sign-in and network problems. To separate these two is exactly what the codes help with.",
      basis: "work",
      s: "rfc-9110 rfc-6585 alb-load-balancer-troubleshooting alb-load-balancer-cloudwatch-metrics"
    },
    {
      id: "req",
      group: "web",
      imp: "more",
      title: "What is inside an HTTP request",
      terms: ["http-request", "content-type", "bearer-token", "http-status-code", "request-id"],
      what: "An HTTP request has a request line, headers and an empty line, and often a body with data. If you can read these parts, you can explain most failed API calls.",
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
      q: "An API call fails. You see the request and the answer. What do you read, and in which order?",
      a: "I read from the top. The first line has the method and the path. Is it the right method, and is the path spelled correctly? Then the headers. Host says which site I want. Authorization says who I am. Content-Type says what kind of data I send. Many failed calls have a small mistake here: no token, an old token, or JSON in the body and another type in the header. Then the body, after the empty line. Is it valid JSON, and is every needed field there? The answer has the same form. Its status code tells me where to look. 4xx means that something in my request is wrong. 5xx means that the server side failed. The body of the answer often names the exact reason, so I always read it. I also save the request ID, if there is one. AWS puts it into its answers, and support can find this one call with it. At Volvo Cars I helped users with sign-in problems. There I would read one header first: does the request say who I am?",
      basis: "work",
      s: "rfc-9112 rfc-9110 rfc-9113 man-curl s3-get-request-ids"
    },
    {
      id: "methods",
      group: "web",
      imp: "more",
      title: "HTTP methods, and what you may repeat",
      terms: ["idempotent", "idempotency-key", "cors", "preflight", "web-waf", "http-403"],
      what: "The method says what a request wants to do: read, create, change or delete. In support this matters, because one method can be allowed while another one is blocked.",
      table: {
        head: ["Method", "It means", "May you repeat it?"],
        rows: [
          ["GET", "Read", "Yes"],
          ["HEAD", "Read only the headers", "Yes"],
          ["OPTIONS", "Ask what is allowed", "Yes"],
          ["PUT", "Put this version there", "Yes"],
          ["DELETE", "Remove", "Yes"],
          ["POST", "Hand over data, often to create something", "Careful"],
          ["PATCH", "Change a part", "Careful"]
        ]
      },
      more: [
        "If two identical requests have the same effect as one, the method is **idempotent**. A POST is not. So a timeout on a POST is difficult: perhaps the server did the work, and only its answer got lost."
      ],
      breaks: [
        "GET works and POST fails: CloudFront can be set up to pass on only GET and HEAD.",
        "API Gateway answers 403 \"Missing Authentication Token\": often the path or the method does not exist in the API.",
        "405: the server knows the method, but it does not allow it on this path.",
        "Small requests work and big ones fail with a 413: a size limit. API Gateway takes at most 10 MB."
      ],
      checks: [
        "`curl -v https://api.example.com/orders`",
        "`curl -v -X POST -H \"Content-Type: application/json\" -d '{\"test\": true}' https://api.example.com/orders`"
      ],
      next: [
        { q: "What is the difference between PUT, PATCH and POST?", a: "PUT sends the whole new version of the thing at that address, so sending it twice leaves the same result. PATCH sends only the changes to one part. POST hands data to the server to work on, often to create something new, so two POSTs can make two orders. [[rfc-9110 rfc-5789]]" },
        { q: "A POST timed out. The client wants to send it again. What do you tell them?", a: "Not blindly, because the first one may have worked and only the answer got lost. A GET, PUT or DELETE may be repeated, a POST may not. Check first whether the order exists. Better still, the API takes a unique request ID from the client: a repeat with the same ID is seen as the same request, so it creates nothing new. EC2 calls this the ClientToken. [[rfc-9110 b-idem]]" },
        { q: "What is a preflight request?", a: "A check that the browser makes before some calls to another site, for example a POST with JSON. It sends an OPTIONS request and asks if this method and these headers are allowed. If the answer lacks the right `Access-Control-Allow` headers, the browser blocks the real call. That is why curl works and the web page fails: curl makes no such check. [[man-cors]]" }
      ],
      q: "Reading from an API works, but every POST fails. It is the same user and the same host. Where do you look?",
      a: "The name, the connection and the certificate are the same for both calls. So I do not start with the network. I look at what is different in a POST: the method, the body and the right to write. I run the failing call with curl and the v option, and I read the status and the text. If it works with curl and fails only in the browser, I look at CORS. Before a POST with JSON to another address, the browser sends an OPTIONS request, and the API must answer it. A 403 can come from several places. The CDN may let only GET through. A web firewall may not like the body. The user may read but not write. API Gateway says \"Missing Authentication Token\" when the path or the method does not exist, or when the call needs an AWS signature and has none. A 405 says it directly: this method is not allowed here. A 413 means that the body is too big. A 400 means that the server cannot read it. Then I check in the app's log if the POST arrived at all. One warning: a POST can create something each time. So after a timeout I check if the order already exists before I send it again.",
      basis: "know",
      s: "rfc-9110 rfc-5789 man-cors apigw-how-to-cors iam-reference-sigv-troubleshooting cf-downloaddistvaluescachebehavior apigw-supported-gateway-response-types apigw-api-gateway-execution-service-limits-table"
    },
    {
      id: "lb47",
      group: "web",
      imp: "more",
      title: "Load balancing at layer 4 and layer 7",
      terms: ["load-balancer", "osi-model", "alb", "network-load-balancer", "http-502"],
      what: "A load balancer spreads traffic over several servers and leaves out the broken ones. At layer 4 it looks only at addresses and ports, and at layer 7 it reads the web request itself.",
      breaks: [
        "Layer 7 makes its own errors: 502, 503 and 504. Layer 4 cannot, so you see a reset or a timeout.",
        "Layer 7 opens a new connection to the server. The server sees the load balancer's address, and the real client is in the header `X-Forwarded-For`.",
        "Layer 4 keeps one long connection on one server, so the load can be uneven."
      ],
      checks: ["`aws elbv2 describe-load-balancers --query \"LoadBalancers[].[LoadBalancerName,Type,State.Code]\" --output table`"],
      next: [
        { q: "How does a load balancer choose a server?", a: "The simple way is round robin: one after another, perhaps with weights so a bigger server gets more. Least connections sends the next request to the server with the fewest open connections, which helps when some requests take much longer than others. A hash on the client's address, or on another key, sends the same client to the same server each time. nginx offers all three. [[man-nginxup]]" },
        { q: "How does it know that a server is broken?", a: "Two ways. An active check: it calls a path on each server again and again, and takes out a server that fails, which is how AWS target groups work. A passive check: it notices failed requests. In nginx, by default, one failure takes a server out for 10 seconds. [[alb-target-group-health-checks man-nginxup]]" },
        { q: "What are sticky sessions, and what goes wrong with them?", a: "They keep one client on one server, so a session stored in that server's memory is found again. If that server dies, those users lose their session. The load can also become uneven: a whole office behind one address lands on one server, and nginx's `ip_hash` even uses only the first three parts of an IPv4 address. A shared store for sessions avoids both. [[man-nginxup]]" }
      ],
      q: "When do you choose layer 4, and when layer 7?",
      a: "If the traffic is a website or an API, I choose layer 7. It can read the host name and the path. So it can send slash api to one group and slash images to another. It also gives clear errors, and it works with a web firewall. If the traffic is not HTTP, for example a database protocol, or if the customer needs fixed IP addresses, I choose layer 4. It does not read the content, it only forwards the connection. For support work the difference matters in the first minute. A 502 can only come from something that speaks HTTP. If the customer has a layer 4 load balancer and sees a 502, then the app or something else made it. The site I work on at Proptimal is behind Cloudflare's CDN, which also works at layer 7. It reads the request and can answer it alone.",
      basis: "work",
      s: "alb-introduction nlb-introduction elb-how-elastic-load-balancing-works alb-load-balancer-troubleshooting"
    },
    {
      id: "proxy",
      group: "web",
      imp: "more",
      title: "Proxies",
      what: "A proxy is a server that passes on requests for someone else. A **forward proxy** stands in front of users, for example in a company network, and a **reverse proxy** stands in front of servers, like a load balancer or a CDN.",
      breaks: [
        "The browser knows the proxy, but a script does not. So the browser works and the script fails.",
        "The proxy wants a sign-in. You see code 407.",
        "A company proxy that opens encrypted traffic shows its own certificate. Tools that do not trust it refuse.",
        "Behind a reverse proxy, the server's log shows only the proxy's address."
      ],
      checks: ["`env | grep -i proxy` shows proxy settings on Linux.", "`curl -v` prints which address it really connects to."],
      next: [
        { q: "A CDN such as Cloudflare is a reverse proxy. What does it do for the site?", a: "Users connect to the CDN, not to the site's own server, which is called the origin. The CDN can answer from its cache, close to the user. It filters attacks, including floods at layers 3, 4 and 7, which it detects and blocks by itself. And because the DNS name points to the CDN, the origin's own address stays hidden. [[man-cfddos man-cforigin]]" },
        { q: "A site behind Cloudflare shows error 521, 522 or 524. What does each one tell you?", a: "All three mean that Cloudflare works and the trouble is between it and the origin. 521: the origin refused the connection, so the web server is down or blocks Cloudflare. 522: Cloudflare timed out reaching the origin: no SYN-ACK within 19 seconds, or no data within 90 seconds after the connection opened, most often because a firewall blocks Cloudflare's addresses. 524: the connection worked, but no answer came within 125 seconds, the default. A 525 means that the TLS handshake with the origin failed. [[man-cf5xx man-cf521 man-cf522 man-cf524 man-cf525]]" },
        { q: "How do you stop attackers from going around the CDN, straight to the origin?", a: "Let the origin's firewall accept only the CDN's address ranges. Cloudflare adds that an address from its range does not prove that your own rules ran, so its guide puts more checks on top. Also make sure nothing gives the origin's address away: a DNS record that is not proxied, such as one for a mail server, can show it. [[man-cforigin]]" },
        { q: "One report runs for five minutes and always ends in a 524. What do you suggest?", a: "Do not make the user wait on one request. Start the job, answer at once with an ID, and let the page ask for the status now and then. Cloudflare suggests that, or putting the long call on a subdomain that does not go through its proxy. On the Enterprise plan the timeout can also be raised. [[man-cf524]]" }
      ],
      q: "At the office, a site opens in the browser. A script on the same laptop times out. What could a proxy have to do with it?",
      a: "The browser probably uses the company's proxy, and the script does not. The company blocks direct connections to the internet. So the browser gets out through the proxy, and the script runs into the firewall. I check it in two steps. I look at the proxy settings of the script, usually the variables http_proxy and https_proxy. I write them in small letters, because curl ignores HTTP_PROXY in capitals. Then I run curl once without and once with the proxy. If only the second one works, I have the cause. If I then get a certificate error, the proxy probably opens the encrypted traffic. The script must trust the company's own authority. At home, without the VPN, the same script may work. That is this pattern again: works here, fails there. At Volvo Cars I supported platform users with VPN and network problems. So my first question would be: where are you sitting right now?",
      basis: "work",
      s: "rfc-9110 man-curl elb-how-elastic-load-balancing-works"
    },
    {
      id: "path",
      group: "vpc",
      imp: "more",
      title: "The path of a request, said out loud",
      terms: ["internet-gateway", "network-acl", "security-group", "target-group", "http-502", "http-504"],
      what: "Before your app sees a request, it passes the internet gateway, firewalls and a load balancer. Each stop fails in its own way, so the error tells you how far the request came.",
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
        "The reply gets lost: a network ACL has no rule for ports 1024 to 65535. Between the user and the load balancer you see a timeout. Behind the load balancer you see a 504."
      ],
      checks: ["`curl -v https://www.example.com` shows how far you get from outside.", "VPC Flow Logs show ACCEPT or REJECT at each network interface."],
      next: [
        { q: "You only hear \"the site is down\". Where do you start?", a: "From outside, with `curl -v`, because it shows how far I get: no name, a timeout, a certificate error, or a status code. Then the load balancer's view: are the targets healthy? Then the server itself: does the app listen on its port (`ss -ltnp`), and does a request to localhost work there? Each answer cuts the path in half. [[man-curl alb-target-group-health-checks man-ss]]" },
        { q: "How do you prove at which stop the packets are dropped?", a: "Two tools. VPC Flow Logs record each flow at a network interface with ACCEPT or REJECT, so I see where traffic arrives and where it stops. Reachability Analyzer builds a model from the settings and names the route, firewall or rule that blocks a path. It sends no packets, so it cannot see an app that is down. [[vpc-flow-log-records ra-how-reachability-analyzer-works]]" }
      ],
      q: "A user opens a website that runs in your VPC. Name the stops on the way to the app. How does each one fail?",
      a: "First the name. DNS turns it into an address. If that fails, there is no connection at all. Then the request comes to AWS, through CloudFront if there is one, and then through the internet gateway of the VPC. Now two firewalls check it: the network ACL of the public subnet and the security group of the load balancer. If one of them blocks, or a route is missing, the user waits and gets a timeout. With CloudFront in front, the user gets a 504 from CloudFront instead. The load balancer shows the certificate and picks a healthy server. If there is no server in the group, it answers 503. From there the request goes into the private subnet. Again there is a network ACL and a security group, and then the app. If the app refuses or hangs up, I see a 502. If the way is blocked or the app is too slow, I see a 504. If the database does not answer, the app often returns a 500. The reply takes the same way back. So the error tells me how far the request came, and I start there. The site I work on at Proptimal has Cloudflare in front, so there the CDN is one more stop.",
      basis: "work",
      s: "vpc-configure-subnets vpc-infrastructure-security alb-load-balancer-troubleshooting cf-howcloudfrontworks cf-http-504-gateway-timeout"
    },
    {
      id: "nat",
      group: "vpc",
      imp: "more",
      title: "NAT",
      terms: ["nat", "nat-gateway", "port-address-translation", "elastic-ip", "availability-zone", "ip-allowlist"],
      what: "NAT (network address translation) changes the address on a packet when it passes a gateway. Many private machines can share one public address, because the gateway keeps a table and sends each reply to the right machine.",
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
      more: [
        "Every Region starts with a **default VPC** that has public subnets, so things work there at once. In a VPC that you build, you must make the way out yourself. Remember this when something works in one VPC and fails in a new one."
      ],
      breaks: [
        "The range overlaps with another network. You cannot peer the two later.",
        "A VPC that you make yourself has no internet gateway at first. Nothing gets out.",
        "**VPC Block Public Access** is on for the account. It blocks internet traffic even when all routes and rules are right."
      ],
      checks: ["Console: VPC, Your VPCs, tab \"Resource map\". It draws the subnets, route tables and gateways.", "`aws ec2 describe-vpcs`"],
      q: "Describe a simple VPC for a web app.",
      a: "I take one VPC with a range that nobody else in the company uses. I use at least two Availability Zones, so that one can fail. In each zone I make a public and a private subnet. The public subnets have a route to the internet gateway. The load balancer lives there, and the NAT gateways too. The app servers live in the private subnets, and the database as well. Nobody on the internet can start a connection to them. If they need updates, they go out through the NAT gateway. The security groups build on each other. The load balancer accepts port 443 from everyone. The app accepts its port only from the load balancer's group. The database accepts its port only from the app's group. I have run a web service in containers on one EC2 instance. This design is the next step from there: no single machine that everything depends on.",
      basis: "work",
      s: "vpc-what-is-amazon-vpc peer-vpc-peering-basics vpc-default-vpc vpc-configure-subnets vpc-vpc-internet-gateway vpc-view-vpc-resource-map vpc-security-vpc-bpa elb-how-elastic-load-balancing-works"
    },
    {
      id: "subnet",
      group: "vpc",
      imp: "more",
      title: "Subnets, public and private",
      terms: ["subnet", "public-subnet", "private-subnet", "route-table", "internet-gateway", "public-ip"],
      what: "A subnet is a part of the VPC's address range, and it lives in one Availability Zone. It is public if its route table leads to an internet gateway, and private if it does not.",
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
        { q: "Is a new EC2 instance public by default?", a: "It depends on the subnet. In the default VPC, each default subnet is public, because the main route table sends internet traffic (0.0.0.0/0) to the internet gateway, and an instance launched there gets both a public and a private IPv4 address. An instance launched into a nondefault subnet, even in the default VPC, gets no public IPv4 address. Each subnet has a setting for this, and you can change it. If you remove the route to the internet gateway, a default subnet becomes private, and no instance in it can reach the internet. [[vpc-default-subnet]]" }
      ],
      q: "What makes a subnet public?",
      a: "Only one thing: its route table has a route to an internet gateway. The name of the subnet does not matter, and there is no switch called \"public\". But the subnet alone is not enough. An instance also needs a public IP address, or it cannot talk to the internet through that gateway. And the security group and the network ACL must allow the traffic. So when a customer says \"my instance is in the public subnet, but I cannot reach it\", I check four things in this order. The route to the internet gateway. The public address. The security group. The network ACL. Then I look at the app itself. I have run a web service on an EC2 instance. There I would check the same things: address, open port, running service.",
      basis: "work",
      s: "vpc-configure-subnets vpc-vpc-internet-gateway vpc-subnet-sizing"
    },
    {
      id: "route",
      group: "vpc",
      imp: "more",
      title: "Route tables",
      terms: ["route-table", "longest-prefix-match", "blackhole-route", "vpc-peering", "transit-gateway", "bgp"],
      what: "A route table is a list of directions: \"for this address range, send the packet to this target\". Each subnet uses exactly one, and if you do not choose one, it uses the VPC's main route table.",
      breaks: [
        "A smaller range that you forgot takes the traffic. A route for /24 beats one for /16.",
        "The state of a route is **blackhole**: its target was deleted or is not ready.",
        "0.0.0.0/0 does not cover IPv6. That needs its own route for ::/0.",
        "Routes that should come from a VPN are missing, because route propagation (automatic learning) is off."
      ],
      checks: ["`aws ec2 describe-route-tables --filters Name=vpc-id,Values=vpc-0abc`. Read the destination, the target and the state."],
      q: "Two routes match the same address. Which one does AWS use?",
      a: "The most specific one, which is the one with the smaller range. If I have 10.0.0.0/16 to a transit gateway and 10.0.5.0/24 to a peering connection, then a packet to 10.0.5.9 goes to the peering connection. If two routes have the same range, a route that somebody wrote by hand wins over one that was learned from a VPN or Direct Connect. And the VPC's own local range always wins over a range that is learned from a VPN, even if the learned one is smaller. This explains many odd cases. One server is not reachable, and all the others are. Then I look for a small, forgotten route that covers only this one. I have not managed large route tables. But the rule is short, and I can apply it out loud with the customer's own addresses.",
      basis: "bridge",
      s: "vpc-route-tables-priority vpc-subnet-route-tables vpn-vpn-route-priority peer-vpc-peering-routing"
    },
    {
      id: "igw",
      group: "vpc",
      imp: "more",
      title: "Internet gateway",
      terms: ["internet-gateway", "route-table", "public-ip", "security-group", "network-acl", "ephemeral-port"],
      what: "An internet gateway is the door between a VPC and the internet. It also swaps the private address of an instance for its public one, and back again.",
      breaks: ["It exists, but it is not attached to the VPC.", "The subnet has no route 0.0.0.0/0 to it.", "The instance has no public IP address."],
      checks: ["`aws ec2 describe-internet-gateways --filters Name=attachment.vpc-id,Values=vpc-0abc`"],
      q: "An instance has a public IP address but cannot reach the internet. What do you check?",
      a: "I go from the gateway back to the instance. Is an internet gateway attached to the VPC? Does the subnet's route table send 0.0.0.0/0 to it? A public address in a subnet without that route is useless. Then the firewalls. The security group must allow the traffic out. The network ACL must allow it out, and it must allow the reply back in on the temporary ports, 1024 to 65535. If all of this is right, I check two more things. Does the name resolve, or is it only a DNS problem? And is VPC Block Public Access turned on for the account? That setting stops internet traffic, whatever the routes say. I have run a web service in containers on an EC2 instance. A public address alone does not make such a service reachable.",
      basis: "work",
      s: "vpc-vpc-internet-gateway vpc-custom-network-acl vpc-security-vpc-bpa"
    },
    {
      id: "natgw",
      group: "vpc",
      imp: "more",
      title: "NAT gateway",
      terms: ["nat-gateway", "private-subnet", "public-subnet", "route-table", "elastic-ip", "network-acl"],
      what: "A NAT gateway lets instances in a private subnet open connections to the internet, while nobody on the internet can open one to them. The normal kind lives in one Availability Zone, in a public subnet, and has an Elastic IP (a fixed public address).",
      more: ["There is also a newer **regional** NAT gateway (November 2025). It covers all zones with one ID, needs no public subnet, and comes with its own route table that already points to the internet gateway. It can take up to 60 minutes to expand into a new zone, and it can't do private NAT."],
      breaks: [
        "It sits in a private subnet, so it has no way out itself.",
        "The private subnet has no route 0.0.0.0/0 to it.",
        "More than 55,000 connections at one time from one address to one destination.",
        "A connection is quiet for 350 seconds.",
        "Its zone fails, and the other zones used it too."
      ],
      checks: [
        "Its state must be \"Available\". `aws ec2 describe-nat-gateways --filter Name=vpc-id,Values=vpc-0abc`",
        "CloudWatch: `ErrorPortAllocation`, `PacketsDropCount`, `IdleTimeoutCount`.",
        "Do not ping it. A NAT gateway never answers."
      ],
      q: "Instances in a private subnet cannot download updates. A NAT gateway exists. What do you check, in order?",
      a: "I follow the packet. First the private subnet: does its route table send 0.0.0.0/0 to the NAT gateway? Is there a more specific route that sends this traffic somewhere else? Then the NAT gateway: is it available, and does it sit in a public subnet? That subnet needs its own route to the internet gateway. Then the firewalls. The instance's security group must allow the traffic out. A NAT gateway has no security group, but both subnets have a network ACL. Both must let the request out and the reply back in. Then I test on the instance with curl. If the name does not resolve, it is DNS. If it hangs at \"trying\", it is still the path. I have not run a NAT gateway in production. This order comes from the AWS troubleshooting page, and it follows the way of the packet, so I can remember it.",
      basis: "bridge",
      s: "vpc-vpc-nat-gateway vpc-nat-gateway-troubleshooting vpc-nat-gateway-basics vpc-nat-gateways-regional vpc-metrics-dimensions-nat-gateway"
    },
    {
      id: "sgnacl",
      group: "vpc",
      imp: "more",
      title: "Security groups and network ACLs",
      terms: ["security-group", "network-acl", "stateful-firewall", "vpc-flow-logs", "reachability-analyzer", "eni"],
      what: "A security group is a stateful firewall on the network card of an instance: it has only \"allow\" rules, and it lets replies through by itself. A network ACL is a stateless firewall around a subnet: it has \"allow\" and \"deny\" rules, and it needs a rule for each direction.",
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
      q: "What is the difference between a security group and a network ACL, and how do you find out which one blocks?",
      a: "A security group sits around the instance and remembers connections. If I allow a request in, the reply may leave without its own rule. A network ACL sits around the subnet and remembers nothing. So I need a rule for the request and a rule for the reply. To find out which one blocks, I look at the flow logs of the network interface. If the request is accepted and the reply is rejected, it must be the network ACL, because a security group would have let the reply out. If the request itself is rejected, it can be either one, so I read the rules of both. The Reachability Analyzer can also name the one that blocks. Most teams use security groups for the fine control and keep the network ACL simple. At Volvo Cars I worked with Azure Kubernetes. The names are different, but the first question is the same: which rule allows this?",
      basis: "work",
      s: "vpc-infrastructure-security vpc-vpc-network-acls vpc-flow-logs-records-examples ec2-security-group-connection-tracking vpc-security-group-rules man-iptables man-xtablesnft aws-linux-al2023-ug-amzn2-al2023-ami ec2-troubleshoot-connect-windows-instance"
    },
    {
      id: "eip",
      group: "vpc",
      imp: "less",
      title: "Elastic IP addresses",
      what: "An Elastic IP is a fixed public IPv4 address that belongs to your account until you give it back. You can move it from one instance to another in the same Region.",
      breaks: [
        "Without one, the public address changes after stop and start. DNS records and allow lists are then wrong.",
        "The default quota is 5 for each Region.",
        "It does not help an instance in a private subnet. The route is still missing."
      ],
      checks: ["`aws ec2 describe-addresses`"],
      next: [
        { q: "Can Route 53 point a domain name at that one EC2 server? With which record?", a: "Yes. In the domain's hosted zone I create an A record, which holds an IPv4 address, with the server's Elastic IP as its value. AWS recommends the Elastic IP, because then the server's address never changes. The console's default TTL is 300 seconds, and changes generally reach all Route 53 servers within 60 seconds. If I later release the Elastic IP, I delete the record too. Otherwise it is a dangling record, which someone else can take over. [[r53-routing-to-ec2-instance]]" }
      ],
      q: "Somebody stopped and started a server at the weekend. Now nobody can reach it, and all settings look the same. What happened?",
      a: "Probably the public IP address changed. A normal public address is given back when the instance stops, and it gets a new one when it starts. The DNS record still points to the old address. So users go to an address that does not belong to us any more. I compare two things: the address that DNS gives, and the address that the instance has now. If they differ, I update the record so that users can come back. A simple reboot does not do this. Only stop and start does. For the long term, I use an Elastic IP, which stays the same. Even better is a load balancer with a DNS name, because then no single server address matters. I have run a web service on an EC2 instance, so I would check this first after every stop and start.",
      basis: "work",
      s: "ec2-elastic-ip-addresses-eip ec2-using-instance-addressing vpc-amazon-vpc-limits vpc-vpc-internet-gateway"
    },
    {
      id: "eni",
      group: "vpc",
      imp: "less",
      title: "Network interfaces (ENI)",
      what: "An elastic network interface (ENI) is the virtual network card of an instance or a service. It holds the private address, the public address and the security groups, and it stays in one Availability Zone.",
      breaks: [
        "An instance has two of them, and the rule is on the wrong one.",
        "**Source/destination check**: a machine that forwards traffic for others, such as a firewall, drops it until you turn this check off.",
        "Lambda functions and endpoints create interfaces too. A small subnet can run out of addresses."
      ],
      checks: ["`aws ec2 describe-network-interfaces --filters Name=addresses.private-ip-address,Values=10.0.1.20` tells you who owns an address."],
      q: "A flow log shows a private address that nobody knows. How do you find out what it is?",
      a: "Every private address in a VPC belongs to a network interface. So I search for the interface with this address, in the console or with the command line. The result shows a description, the security groups and the owner. Often it is not an instance at all. It is a load balancer, a NAT gateway, a Lambda function or an endpoint. AWS creates interfaces for them in my subnet. If I find nothing, the address may belong to another network: a peered VPC, the office, or a VPN user. Then I check which range it is in. If the interface was deleted, I look in CloudTrail, the record of actions in the account. This is a small step, but it turns a number into a name. After that, the log makes sense. I have not done this on AWS yet. But it is a question for every network case: whose address is this?",
      basis: "bridge",
      s: "ec2-using-eni cli-reference-ec2-describe-network-interfaces lam-configuration-vpc pl-create-interface-endpoint"
    },
    {
      id: "vpcdns",
      group: "vpc",
      imp: "more",
      title: "DNS inside a VPC",
      terms: ["vpc-resolver", "hosted-zone", "dhcp-option-set", "resolver-endpoint", "split-horizon-dns"],
      what: "Every VPC has its own DNS server, the Route 53 VPC Resolver, at 169.254.169.253 and at the VPC's first address plus two, such as 10.0.0.2. Two settings of the VPC control it: DNS support (`enableDnsSupport`) and DNS hostnames (`enableDnsHostnames`).",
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
      q: "Private names work in the old VPC but not in a new one. What do you compare?",
      a: "I compare three things. First, the two DNS settings of the VPC. DNS support is on by default. DNS hostnames is off by default in a VPC that you make yourself. Both must be on for private hosted zones. That is my first guess with a new VPC. Second, the private zone itself. It must be linked to the new VPC. A zone answers only in the VPCs on its list. Third, the DHCP option set. It tells the instances which DNS server to use. If the new VPC uses the company's own servers, they must send these names back to AWS. A server inside the VPC can ask the Amazon one. A server in the office needs an inbound Resolver endpoint. To prove it, I ask the Amazon DNS server directly from an instance in the new VPC. If that works and the normal lookup does not, the instance uses another DNS server. I have not set up private zones on AWS. My DNS experience is with Cloudflare, for the site I work on at Proptimal.",
      basis: "bridge",
      s: "vpc-amazondns-concepts vpc-vpc-dns-updating vpc-dhcpoptionsetconcepts r53-hosted-zone-private-considerations r53-resolver-overview-dsn-queries-to-vpc"
    },
    {
      id: "ipv6",
      group: "vpc",
      imp: "less",
      title: "IPv6 in a VPC",
      what: "IPv6 addresses are longer than IPv4 addresses, and in AWS they are public by default. A private subnet uses an **egress-only internet gateway** for them, which lets connections out but not in.",
      breaks: [
        "The route for ::/0 is missing. 0.0.0.0/0 covers only IPv4.",
        "Security groups and network ACLs have no IPv6 rules.",
        "An AAAA record exists before the path is ready."
      ],
      checks: ["`curl -6 -v https://www.example.com`", "Route table: is there a line for ::/0, and where does it go?"],
      q: "How do private instances reach the internet over IPv6 without being reachable themselves?",
      a: "With IPv4, I would use a NAT gateway. With IPv6 there is no need to hide addresses, because each address is public and unique. But I still do not want strangers to open connections to my servers. That is what the egress-only internet gateway is for. It lets my instances start connections, lets the replies back in, and stops everything that starts outside. In the route table of the private subnet, I send colon colon slash zero to it. That means \"all IPv6 addresses\". The security groups need IPv6 rules as well, because the IPv4 rules do not count for IPv6. I have not run IPv6 in a VPC. The point that I would keep in mind is that IPv4 and IPv6 are two separate networks on the same wire. So I check everything twice.",
      basis: "bridge",
      s: "vpc-egress-only-internet-gateway vpc-vpc-migrate-ipv6-add vpc-vpc-migrate-ipv6 vpc-subnet-route-tables vpc-vpc-internet-gateway"
    }
  ];
})();

// Networking interview guide, part 2: the one-page quick review, how to answer, and the commands by question.
// Text markup: `code`, **bold**, and [[key other-key]] for sources (keys of network-sources.js).
(function () {
  var G = window.INTERVIEW.network;
  G.ideas = [
    {
      same: "network#down", imp: "more",
      t: "Follow the path from the name to the app.",
      d: "Check in this order: name, route, firewall, port, certificate, HTTP answer, app. When a test passes, every step before it works too. So one good test can rule out half of the problem. [[rfc-1122 ec2-troubleshootinginstancesconnecting]]"
    },
    {
      same: "network#layers", imp: "more",
      t: "The error tells you which layer failed.",
      d: "A **timeout** means nobody answered: a route is missing, or a firewall dropped the packet. **Connection refused** means the machine answered, but nothing listens on that port. **403** means the network works and a permission said no. [[rfc-9293 ec2-troubleshootinginstancesconnecting rfc-9110]]"
    },
    {
      same: "network#subnet", imp: "more",
      t: "A subnet is public because of its route.",
      d: "A **VPC** (virtual private cloud) is your own private network in AWS. A **subnet** is one part of its addresses. A **route table** is its list of directions. A subnet is public only if its route table leads to an **internet gateway**, the VPC's door to the internet. The instance (your virtual server) also needs a public IP address. [[vpc-configure-subnets vpc-vpc-internet-gateway]]"
    },
    {
      same: "network#natgw", imp: "more",
      t: "Private subnets go out through a NAT gateway.",
      d: "**NAT** (network address translation) swaps a private address for a public one and brings the replies back. Nobody on the internet can start a connection through it. A normal NAT gateway must sit in a public subnet. If it does not, it has no way out itself. [[vpc-vpc-nat-gateway vpc-nat-gateway-troubleshooting]]"
    },
    {
      same: "network#sgnacl", imp: "more",
      t: "Security groups remember. Network ACLs do not.",
      d: "A **security group** is the firewall around one instance. It is stateful: it remembers a connection and lets the reply through. A **network ACL** (access control list) is the firewall around a whole subnet. It is stateless: the reply needs its own rule. [[vpc-infrastructure-security vpc-vpc-network-acls]]"
    },
    {
      same: "network#ports", imp: "more",
      t: "Replies go to ephemeral ports.",
      d: "A **port** is a number that says which program a packet is for. The client picks a temporary one for itself, the **ephemeral port**, and the reply goes there. So a network ACL must allow ports 1024 to 65535 on the way back. If only a part of that range is open, some connections fail and some work. [[vpc-custom-network-acl lam-troubleshooting-networking]]"
    },
    {
      same: "network#route", imp: "more",
      t: "The most specific route wins.",
      d: "An address range is written like 10.0.0.0/16. This is **CIDR** notation. A bigger number after the slash means a smaller range. If two routes match, the smaller range wins. So /24 beats /16, and 0.0.0.0/0, which means \"everything\", comes last. [[vpc-route-tables-priority rfc-4632]]"
    },
    {
      same: "network#peer", imp: "more",
      t: "Traffic needs a route there and a route back.",
      d: "This matters each time you join networks: with **peering** (a direct link between two VPCs), a **transit gateway** (a central router) or a **VPN** (an encrypted tunnel). Both sides need a route. Peering also does not pass traffic on: if A is linked to B, and B to C, A still cannot reach C. [[peer-vpc-peering-routing peer-vpc-peering-basics tgw-how-transit-gateways-work]]"
    },
    {
      same: "network#ttl", imp: "more",
      t: "DNS answers are kept for a while.",
      d: "**DNS** turns a name into an IP address. Each answer has a **TTL** (time to live): the seconds that others may keep it. After a change, some users still have the old answer. Lower the TTL before a change. Afterwards it is too late for the copies that are already out there. [[r53-best-practices-dns r53-troubleshooting-new-dns-settings-not-in-effect]]"
    },
    {
      same: "network#phz", imp: "more",
      t: "A private zone hides the public one.",
      d: "A **private hosted zone** is a list of DNS names that only your VPC can see. If it covers example.com and a name is missing in it, the VPC gets **NXDOMAIN**, which means \"no such name\". By default it does not ask public DNS next. [[r53-hosted-zone-private-considerations r53-hosted-zone-private-public-dns-fallback]]"
    },
    {
      same: "network#5xx", imp: "more",
      t: "502, 503 and 504 are three different stories.",
      d: "A **load balancer** spreads requests over several servers, its **targets**. **502**: the target refused, hung up or sent a broken answer. **503**: there is no target to send to. **504**: the target could not be reached in time, or it was too slow. [[alb-load-balancer-troubleshooting]]"
    },
    {
      same: "network#tg", imp: "more",
      t: "Read the health reason before you guess.",
      d: "A load balancer tests its targets all the time. For an unhealthy one it gives a reason. **Target.Timeout** means no answer: check the security group, the network ACL and a slow app. **Target.FailedHealthChecks** can mean that nothing listens on the port. **Target.ResponseCodeMismatch** means the app answered with the wrong code: check the path and the app. [[alb-target-group-health-checks]]"
    },
    {
      same: "network#mtu", imp: "more",
      t: "Small works, big hangs: think of packet size.",
      d: "**MTU** (maximum transmission unit) is the biggest packet a link can carry. It is 9001 bytes inside a VPC, but 1500 through an internet gateway. A router reports \"too big\" with **ICMP**, the protocol for network messages and for ping. If a firewall blocks that message, big transfers hang. [[ec2-network-mtu vpc-path-mtu-discovery]]"
    },
    {
      same: "network#up", imp: "more",
      t: "A tunnel that is up is only a pipe.",
      d: "A VPN can show \"up\" while no traffic flows. Check the routes on both sides, then the firewalls on both sides, then which address ranges the customer's device sends into the tunnel. [[vpn-vpnroutingtypes vpn-generic-troubleshooting vpn-tunnel-configure]]"
    },
    {
      same: "network#p-here", imp: "more",
      t: "Compare a good case with a bad case.",
      d: "This solves \"it fails sometimes\" and \"it works here but not there\". List what differs: source, subnet, target, name, size, time, identity. Then change one thing at a time."
    }
  ];
  G.patternLines = [
    {
      t: "It stopped halfway.",
      d: "What was changed, what was not, and what is half done? Then go forward or go back, whichever is quick and easy to undo."
    },
    {
      t: "It fails sometimes.",
      d: "Get numbers and split the failures: by target, zone, client, size and time. The group that fails points to the cause."
    },
    { t: "It works here but fails there.", d: "Put the two cases side by side. List what differs, and change one thing at a time." }
  ];
  G.symptoms = [
    {
      same: "network#handshake", imp: "more",
      see: "Connection timed out",
      check: "The route, then the security group, then the network ACL. The packet was dropped. Nobody answered.",
      cmd: "nc -vz HOST 443",
      s: "ec2-troubleshootinginstancesconnecting"
    },
    {
      same: "network#handshake", imp: "more",
      see: "Connection refused",
      check: "Is the app listening on that port? The machine itself said no, so the path works.",
      cmd: "sudo ss -ltnp",
      s: "rfc-9293"
    },
    {
      at: "open", imp: "more",
      see: "Could not resolve host",
      check: "`dig` the name. Which DNS server answers? Nothing was sent to the app yet.",
      cmd: "dig NAME",
      s: "man-curlerr"
    },
    {
      same: "network#dig", imp: "more",
      see: "NXDOMAIN",
      check: "The spelling, the zone, a private zone that hides the name. The DNS server says that the name does not exist.",
      cmd: "dig NAME @NAME_SERVER",
      s: "rfc-2308 r53-hosted-zone-private-considerations"
    },
    {
      same: "network#dig", imp: "more",
      see: "SERVFAIL",
      check: "The name servers of the domain. The DNS server had a problem getting an answer.",
      cmd: "dig +trace NAME",
      s: "rfc-1035"
    },
    {
      same: "network#p-here", imp: "more",
      see: "Works by IP, not by name",
      check: "The DNS settings of the client and the VPC. The path is fine. Only the name step fails.",
      cmd: "cat /etc/resolv.conf",
      s: "vpc-amazondns-concepts"
    },
    {
      same: "network#tls", imp: "more",
      see: "Certificate warning about the name",
      check: "Which names the certificate covers. The connection works. The name does not match.",
      cmd: "openssl s_client -connect HOST:443 -servername NAME",
      s: "alb-load-balancer-troubleshooting"
    },
    {
      same: "network#http", imp: "more",
      see: "403 Forbidden",
      check: "Permissions: IAM (AWS access rules), bucket policy, endpoint policy, web firewall. The request arrived and was refused.",
      cmd: "curl -v URL",
      s: "iam-troubleshoot-access-denied"
    },
    {
      same: "network#5xx", imp: "more",
      see: "502 from the load balancer",
      check: "Did the app crash, refuse or hang up too early? The target gave no valid answer.",
      cmd: "CloudWatch: HTTPCode_ELB_5XX_Count next to HTTPCode_Target_5XX_Count",
      s: "alb-load-balancer-troubleshooting"
    },
    {
      at: "lb", imp: "more",
      see: "503 from the load balancer",
      check: "Are any targets registered? There is nothing to send the request to.",
      cmd: "aws elbv2 describe-target-health --target-group-arn ARN",
      s: "alb-load-balancer-troubleshooting"
    },
    {
      at: "lb", imp: "more",
      see: "504 from the load balancer",
      check: "Can it reach the target? Then: is the app slow? No answer came in time.",
      cmd: "curl -v http://TARGET_IP:PORT/",
      s: "alb-load-balancer-troubleshooting"
    },
    {
      same: "network#tg", imp: "more",
      see: "Target is unhealthy",
      check: "The reason code. It separates \"no answer\" from \"wrong answer\".",
      cmd: "aws elbv2 describe-target-health --target-group-arn ARN",
      s: "alb-target-group-health-checks"
    },
    {
      same: "network#p-sometimes", imp: "more",
      see: "Fails some of the time",
      check: "Split the failures by target, zone, client, size and time. The group that fails points to the cause.",
      cmd: "CloudWatch: the error metrics, split by zone and target group",
      s: ""
    },
    {
      same: "network#p-sometimes", imp: "more",
      see: "Fails only at busy times",
      check: "Limits: NAT ports, DNS queries, throttling. A limit is reached only under load.",
      cmd: "CloudWatch: ErrorPortAllocation of the NAT gateway, Throttles of the function",
      s: "vpc-nat-gateway-basics vpc-amazondns-concepts lam-monitoring-metrics-types"
    },
    {
      same: "network#p-sometimes", imp: "more",
      see: "Fails after quiet minutes",
      check: "Idle timeouts. A NAT gateway drops a quiet connection after 350 seconds. The connection was forgotten on the way.",
      cmd: "CloudWatch: IdleTimeoutCount of the NAT gateway",
      s: "vpc-nat-gateway-troubleshooting"
    },
    {
      same: "network#mtu", imp: "more",
      see: "Login works, big copy hangs",
      check: "Packet size (MTU) and blocked ICMP. Big packets are dropped in silence.",
      cmd: "ping -M do -s 1472 HOST",
      s: "vpc-path-mtu-discovery"
    },
    {
      same: "network#p-here", imp: "more",
      see: "Works with `curl`, not in the browser",
      check: "CORS: does the API allow the address of the page? The browser has a rule that `curl` does not have.",
      cmd: "Browser: developer tools, Console and Network",
      s: "man-cors"
    },
    {
      same: "network#p-here", imp: "more",
      see: "\"Signature expired\"",
      check: "The clock of the machine. The network is fine. The time in the request is too old for AWS.",
      cmd: "date -u",
      s: "iam-reference-sigv-troubleshooting ec2-set-time"
    },
    {
      at: "ip", imp: "more",
      see: "The machine's own address starts with 169.254",
      check: "DHCP. No DHCP server answered. AWS service addresses also start like this, and they are normal.",
      cmd: "ip addr",
      s: "rfc-3927 ec2-using-instance-addressing"
    },
    {
      at: "lb", imp: "more",
      see: "Too many redirects",
      check: "Who ends HTTPS, and what the app sees. The app sends HTTP to HTTPS again and again.",
      cmd: "curl -sIL --max-redirs 5 URL",
      s: "alb-x-forwarded-headers"
    },
    {
      at: "firewalls", imp: "more",
      see: "Flow log: ACCEPT in, REJECT out",
      check: "The outbound rules of the network ACL. A security group would have let the reply out.",
      cmd: "aws ec2 describe-network-acls",
      s: "vpc-flow-logs-records-examples"
    },
    {
      at: "hybrid", imp: "more",
      see: "VPN is up, no traffic",
      check: "Routes on both sides. The tunnel is only the pipe.",
      cmd: "aws ec2 describe-route-tables",
      s: "vpn-vpnroutingtypes vpn-generic-troubleshooting"
    },
    {
      at: "hybrid", imp: "more",
      see: "Peering is active, no traffic",
      check: "Route tables on both sides. The link exists, but the directions are missing.",
      cmd: "aws ec2 describe-route-tables",
      s: "peer-troubleshoot-vpc-peering-connections"
    }
  ];
  G.method = {
    intro: "One method fits every troubleshooting question. Say your steps out loud, because the interviewer wants to hear how you think.",
    steps: [
      { imp: "more", t: "Scope it.", d: "Who is affected, from where, and since when? What changed just before?" },
      { imp: "more", t: "Compare.", d: "Does anything still work? What is different there?" },
      {
        imp: "more",
        t: "Cut the path in half.",
        d: "Test one point in the middle, for example the port. If it works, the fault is after it. If not, the fault is before it."
      },
      { imp: "more", t: "Prove it.", d: "Name the tool and the result that you expect. One fact beats three guesses." },
      {
        imp: "more",
        t: "Fix, check, prevent.",
        d: "Make the smallest safe change. Repeat the exact test that failed. Check that everything that must stay blocked is still blocked. Say how to stop it from coming back."
      }
    ],
    table: {
      title: "A good update in writing",
      head: ["Part", "Example"],
      rows: [
        ["What you see", "\"Since 14:10 UTC, about 3 of 10 requests to shop.example.com end with a 504.\""],
        ["What we know", "\"The load balancer works. Two of six servers do not answer. Both are in the same zone.\""],
        [
          "What we think",
          "\"The new route table of this zone has no route to the second VPC, where the database runs. We have not proven this yet.\""
        ],
        ["What you can do now", "\"Take these two servers out of the target group. The other four can carry the load.\""],
        ["What comes next", "\"I will write again at 15:00 UTC, even if there is nothing new.\""]
      ]
    },
    phrases: [
      "First I would check X, because Y. If that is fine, I would look at Z.",
      "This test cuts the problem in half.",
      "The error tells me that the packet arrived. So I stop looking at the network.",
      "What is different between the case that works and the case that fails?",
      "I have not used this service in production. This is how I would find out.",
      "Shall I go deeper into one of these steps?"
    ],
    tip: "Speak for 30 to 90 seconds, then stop. Keep facts and guesses apart, and give exact times with the time zone. Do not promise a time for the repair that you do not know: promise the time of your next message. Many answers here have a sentence like \"I have not run this myself\". In the interview, say it once for a topic, not after every answer, and then go straight to what you know."
  };
  G.commands = [
    {
      q: "Does the name give the right address?",
      rows: [
        { same: "network#dig", c: "dig NAME", imp: "more", m: "The status, the address and the TTL. `NXDOMAIN` means that the name does not exist. [[man-dig]]" },
        {
          same: "network#dig", c: "dig NAME @8.8.8.8",
          imp: "more",
          m: "The same question to a public resolver. Two different answers can mean an old copy, a private zone, or a CDN that gives each place its own address. [[man-dig]]"
        },
        { same: "network#dig", c: "dig +trace NAME", imp: "less", m: "Walks from the root servers down to the name servers of the domain. [[man-dig]]" },
        {
          same: "linux#dns", c: "getent ahosts NAME",
          imp: "less",
          m: "What programs on this Linux machine really use. It also reads the hosts file. Compare it with `dig NAME @DNS-SERVER`. [[man-getent]]"
        },
        { same: "network#nslookup", c: "nslookup NAME", imp: "less", m: "A simple check that also works on Windows. [[man-dig]]" }
      ]
    },
    {
      q: "Is the port open?",
      rows: [
        { same: "network#nc", c: "nc -vz HOST 443", imp: "more", m: "Connected, refused or timeout. This is the test in the middle of the path. [[man-nc]]" },
        {
          same: "network#ping", c: "ping HOST",
          imp: "less",
          m: "Tests only the machine, not the port. No answer proves nothing, because many firewalls block it. [[man-ping]]"
        }
      ]
    },
    {
      q: "What does the server answer, and where is the time lost?",
      rows: [
        { same: "network#curl", c: "curl -v URL", imp: "more", m: "The address, the connection, the certificate and the status code in one go. [[man-curl]]" },
        {
          same: "network#curl", c: "curl -s -o /dev/null -w \"name %{time_namelookup} tcp %{time_connect} tls %{time_appconnect} first byte %{time_starttransfer}\\n\" URL",
          imp: "more",
          m: "The time of each step, counted from the start. [[man-curl]]"
        },
        { same: "network#openssl", c: "openssl s_client -connect HOST:443 -servername NAME", imp: "less", m: "The certificate that the server really shows. [[man-openssl]]" }
      ]
    },
    {
      q: "Who listens on this server, and who is connected?",
      rows: [
        {
          same: "network#ss", c: "sudo ss -ltnp",
          imp: "more",
          m: "The open ports, their address and the program. `127.0.0.1` means that nobody from outside can connect. [[man-ss]]"
        },
        {
          same: "network#docker", c: "docker ps",
          imp: "less",
          m: "The published ports of each container. `0.0.0.0:8080->80/tcp`: port 8080 of the machine leads to port 80 of the container. [[man-dockerports]]"
        },
        {
          same: "network#sgnacl", c: "sudo iptables -L -n -v",
          imp: "less",
          m: "The firewall inside the machine. AWS does not show it. On newer systems use `sudo nft list ruleset`. [[man-iptables]]"
        },
        { same: "network#ss", c: "ss -tan", imp: "less", m: "The state of each connection. Many in `CLOSE-WAIT` point to a bug in the app. [[man-ss rfc-9293]]" }
      ]
    },
    {
      q: "Which way do the packets take?",
      rows: [
        { same: "network#switch", c: "ip route", imp: "more", m: "The routes of this machine. `default via` names its router. [[man-iproute]]" },
        {
          same: "network#trace", c: "mtr -rw HOST",
          imp: "less",
          m: "Loss and delay at each step. Read the last line first. Loss is real if it starts at one step and stays until the end. [[man-mtr]]"
        },
        {
          same: "network#iperf", c: "iperf3 -c HOST -P 10",
          imp: "less",
          m: "How much data fits through, with ten connections. On the other machine run `iperf3 -s`. [[man-iperf]]"
        },
        {
          same: "network#trace", c: "sudo traceroute -T -p 443 HOST",
          imp: "less",
          m: "The way to the real port, when a firewall blocks the normal test. [[man-traceroute]]"
        }
      ]
    },
    {
      q: "Does the packet arrive at all?",
      rows: [
        {
          same: "network#tcpdump", c: "sudo tcpdump -ni any port 443",
          imp: "less",
          m: "`[S]` without `[S.]`: the packet arrives, and the machine stays silent. [[man-tcpdump]]"
        }
      ]
    },
    {
      q: "What do the AWS settings say?",
      rows: [
        {
          same: "network#subnet", c: "aws ec2 describe-route-tables --filters Name=association.subnet-id,Values=SUBNET_ID",
          imp: "more",
          m: "The route table of one subnet. An empty answer means that the subnet uses the main table. [[vpc-subnet-route-tables]]"
        },
        { at: "firewalls", c: "aws ec2 describe-security-groups --group-ids SG_ID", imp: "more", m: "The rules around the instance. [[vpc-security-group-rules]]" },
        {
          same: "network#sgnacl", c: "aws ec2 describe-network-acls --filters Name=association.subnet-id,Values=SUBNET_ID",
          imp: "more",
          m: "The rules around the subnet, in both directions. [[vpc-vpc-network-acls]]"
        },
        {
          same: "network#tg", c: "aws elbv2 describe-target-health --target-group-arn ARN",
          imp: "more",
          m: "The state of each target, with a reason code. [[alb-check-target-health]]"
        }
      ]
    }
  ];
  G.drill = [
    {
      title: "Names",
      rows: [
        {
          at: "dns", q: "Which address does DNS give for a name, and how long may it be kept?",
          imp: "more",
          c: "dig NAME",
          m: "The number between the name and `IN` is the TTL, in seconds. [[man-dig rfc-1035]]"
        },
        {
          at: "net-tools", q: "Ask one certain DNS server, not the usual one.",
          imp: "more",
          c: "dig NAME @8.8.8.8",
          m: "Compare the two answers. Inside a VPC, `@169.254.169.253` asks the DNS server of the VPC. [[man-dig vpc-amazondns-concepts]]"
        },
        {
          at: "net-tools", q: "Which DNS server does this Linux machine ask?",
          imp: "more",
          c: ["cat /etc/resolv.conf", "resolvectl status"],
          m: "If the file shows 127.0.0.53, a small service on the machine answers first. The second command then shows the real server. [[man-resolvconf man-resolvectl man-resolvedsvc]]"
        },
        {
          at: "net-tools", q: "Which address do the programs on this Linux machine really use?",
          imp: "less",
          c: "getent ahosts NAME",
          m: "It reads the hosts file too. So it can differ from the answer of the DNS server. [[man-getent man-hosts]]"
        },
        {
          at: "net-tools", q: "Follow the question from the root servers down to the servers of the domain.",
          imp: "less",
          c: "dig +trace NAME",
          m: "If this answer is new and the normal one is old, a cache still holds the old one. Some networks block this test. [[man-dig]]"
        },
        {
          at: "net-tools", q: "Which name belongs to this address?",
          imp: "less",
          c: "dig -x 203.0.113.20",
          m: "It asks for the PTR record. Many addresses have none. [[man-dig]]"
        }
      ]
    },
    {
      title: "Ports and connections",
      rows: [
        {
          at: "net-tools", q: "Can this machine reach port 5432 on another machine?",
          imp: "more",
          c: "nc -vz -w 5 HOST 5432",
          m: "Open, \"refused\", or nothing for 5 seconds. Nothing means a route or a firewall. [[man-nc]]"
        },
        {
          at: "net-tools", q: "Which program listens on port 443 here?",
          imp: "more",
          c: "sudo ss -ltnp | grep :443",
          m: "Look at the address too. `127.0.0.1` means that only this machine can connect. [[man-ss]]"
        },
        {
          at: "net-tools", q: "Show all TCP connections with their state.",
          imp: "more",
          c: "ss -tan",
          m: "Many in `SYN-SENT`: the other side does not answer. Many in `CLOSE-WAIT`: the app here does not close its connections. [[man-ss rfc-9293]]"
        },
        {
          at: "net-tools", q: "How many connections does this machine have in total?",
          imp: "less",
          c: "ss -s",
          m: "A short summary. Good on a busy machine. [[man-ss]]"
        },
        {
          at: "net-tools", q: "How long does a round trip take on a connection that is open now?",
          imp: "less",
          c: "ss -ti",
          m: "Read `rtt`, in milliseconds. [[man-ss]]"
        }
      ]
    },
    {
      title: "Web and certificates",
      rows: [
        {
          at: "net-tools", q: "Show every step of a web request.",
          imp: "more",
          c: "curl -v https://www.example.com",
          m: "Address, connection, certificate, answer. The first step that fails names the layer. [[man-curl]]"
        },
        {
          at: "net-tools", q: "Show only the status code and the headers.",
          imp: "more",
          c: "curl -sI https://www.example.com",
          m: "It sends a HEAD request, so no body comes back. [[man-curl rfc-9110]]"
        },
        {
          at: "net-tools", q: "A page is slow. Which step takes the time?",
          imp: "more",
          c: "curl -s -o /dev/null -w \"name %{time_namelookup} tcp %{time_connect} tls %{time_appconnect} first byte %{time_starttransfer}\\n\" URL",
          m: "Each number counts from the start, so look for the big jump between two numbers. [[man-curl]]"
        },
        {
          at: "net-tools", q: "Until when is the certificate of a site valid?",
          imp: "more",
          c: "openssl s_client -connect HOST:443 -servername NAME </dev/null | openssl x509 -noout -enddate",
          m: "Read `notAfter`. On Linux, add `-ext subjectAltName` to see the names. [[man-openssl man-opensslx509]]"
        },
        {
          at: "net-tools", q: "Test a new server before you change the DNS record.",
          imp: "less",
          c: "curl -v --resolve www.example.com:443:203.0.113.20 https://www.example.com",
          m: "For this one call, curl uses your address for the name. [[man-curl]]"
        }
      ]
    },
    {
      title: "The way and the packets",
      rows: [
        {
          at: "ip", q: "Which addresses does this machine have, and which router does it use?",
          imp: "more",
          c: ["ip addr", "ip route"],
          m: "`default via` names the router. If the machine has only an address that starts with 169.254, usually no DHCP server answered. [[man-ipaddr man-iproute rfc-3927]]"
        },
        {
          at: "net-tools", q: "Where on the way to a site does it stop? A firewall blocks the normal test.",
          imp: "more",
          c: "sudo traceroute -T -p 443 HOST",
          m: "It uses TCP to port 443, which the site needs anyway. Stars in one line prove nothing if later lines answer. [[man-traceroute]]"
        },
        {
          at: "net-tools", q: "Do the packets of one client arrive at this machine?",
          imp: "more",
          c: "sudo tcpdump -ni any host CLIENT_IP and port 443",
          m: "`[S]` and then `[S.]`: the machine answers. Only `[S]`, again and again: it stays silent. Nothing at all: the packets do not arrive. [[man-tcpdump man-pcapfilter]]"
        },
        {
          at: "net-tools", q: "Save the packets in a file, to open it later in Wireshark.",
          imp: "less",
          c: "sudo tcpdump -ni any -w case.pcap port 443",
          m: "Stop it with Ctrl+C. The file can hold private data, so ask the customer first. [[man-tcpdump]]"
        },
        {
          at: "linux-net", q: "Which way does this machine take to one certain address?",
          imp: "less",
          c: "ip route get 10.0.9.9",
          m: "It names the router, the network interface and the sender address. [[man-iproute]]"
        },
        {
          at: "net-tools", q: "Where do packets get lost, measured over many packets?",
          imp: "less",
          c: "mtr -rw HOST",
          m: "Read the last line first. Loss in the middle that does not go on to the end is usually harmless. [[man-mtr]]"
        },
        {
          at: "ip", q: "Does a packet of 1500 bytes fit through without being cut?",
          imp: "less",
          c: "ping -M do -s 1472 HOST",
          m: "1472 bytes of data and 28 bytes of headers make 1500. [[man-ping]]"
        },
        {
          at: "ip", q: "Which hardware address belongs to an address in the same network?",
          imp: "less",
          c: "ip neigh",
          m: "This is the ARP table. `FAILED` means that nobody answered. [[man-ipneigh]]"
        }
      ]
    },
    {
      title: "AWS",
      rows: [
        {
          at: "api-fault", q: "Which user or role are you for AWS right now?",
          imp: "more",
          c: "aws sts get-caller-identity",
          m: "It needs no permission. Run it on both sides when a call works here and not there. [[sts-apireference-api-getcalleridentity]]"
        },
        {
          at: "lb", q: "Which targets of a load balancer are unhealthy, and why?",
          imp: "more",
          c: "aws elbv2 describe-target-health --target-group-arn ARN",
          m: "Read the reason code, for example `Target.Timeout`. [[alb-check-target-health alb-target-group-health-checks]]"
        },
        {
          at: "vpc", q: "Which route table does this subnet use?",
          imp: "more",
          c: "aws ec2 describe-route-tables --filters Name=association.subnet-id,Values=SUBNET_ID",
          m: "An empty list means that the subnet uses the main route table. [[vpc-subnet-route-tables]]"
        }
      ]
    }
  ];
})();

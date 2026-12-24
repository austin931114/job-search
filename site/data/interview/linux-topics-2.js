// Linux interview guide, part 3b: topics on networking, logs, EC2 and containers.
(function () {
  var G = window.INTERVIEW.linux;
  G.topics = G.topics.concat([
    // ------------------------------------------------------------ networking on the server
    { id: "ip", group: "net", imp: "more", title: "IP addresses, interfaces and routes",
      terms: ["ip-address", "ip-link", "default-gateway", "route-table", "docker-bridge", "public-ip"],
      why: "More important: an AWS support associate report (2020) had an address problem at the sender, the gateway and the destination, and a Couchbase support report (2024) and a Meta Linux round (2025) name networking too. A prep site's 2026 list for IT support asks how to tell a routing fault from a DNS fault over a VPN.",
      what: "An interface is a network card, real or virtual, and it has one or more IP addresses. The route table of the server decides which interface and which gateway (the next step) each packet uses. [[m-ipaddress m-iproute]]",
      short: "I ask the server which way it would send the packet: `ip route get` with the address shows the interface and the gateway. If it goes to a Docker network, that network uses the same range as the office. If it goes to the normal gateway, the server is fine, and I look at the route table of the subnet in AWS. Then I test the port, and think about the route back.",
      points: ["`ip route get ADDRESS` shows the interface and the gateway that the server would use.", "If the packet goes to a Docker network, that network has taken the same range as the office.", "If it goes to the normal gateway, look at the route table of the subnet.", "If the route is right, test the port with `nc` or `curl`: a timeout points to a security group, a network ACL or a firewall on the office side.", "Check the way back, because the other side needs a route to your server too."],
      breaks: [
        "There is no default route, so the server reaches only its own subnet (its part of the network). [[m-iproute]]",
        "You look for the public IP address on the server and do not find it. That is normal on EC2: the instance knows only its private address, and the internet gateway translates. [[v-igw]]",
        "A Docker network uses the same address range as the company network or the VPC (your private network in AWS). Packets for that range never leave the server. [[d-network]]"
      ],
      cmds: [
        { c: "ip addr", m: "The interfaces and their addresses. `state UP` is good. [[m-ipaddress]]" },
        { c: "ip route", m: "The route table. `default via` is the way out. [[m-iproute]]" },
        { c: "ip route get 10.20.0.5", m: "The interface and gateway for this one address. [[m-iproute]]" },
        { c: "ip -s link", m: "Counters for errors and dropped packets. [[m-ip]]" }
      ],
      next: [
        { q: "Two routes match the same address. Which one wins?", a: "The more specific one. For 10.0.1.5, the route `10.0.1.0/24` wins over `10.0.0.0/16`, and both win over the default route `0.0.0.0/0`. This is true for Linux and for a VPC route table. [[n-fibtrie n-vpcprio]]" }
      ],
      deep: [
        "**What does the `/24` mean?** The first 24 of 32 bits are the network. The other 8 bits are for the servers, so there are 256 addresses. In a VPC subnet AWS keeps 5 of them. [[n-subnetsize]]"
      ],
      q: "A server can reach the internet, but not one private address, for example an office system behind a VPN. How do you check it?",
      a: "I ask the server which way it would send the packet. The command is ip route get, with the address. It shows the interface and the gateway. If the packet goes to a Docker network, I have found a typical mistake: Docker chooses private ranges for its own networks, and one of them can be the same as the office range. If the packet goes to the normal gateway, the server is fine, and on AWS I look at the route table of the subnet. If the route is right, I test the port with nc or curl. A timeout points to a security group, a network ACL or a firewall on the office side. And I always think about the way back, because the other side needs a route to my server too. I helped users with VPN and network problems at Volvo Cars. A good first question there is: what can you reach, and what can't you reach?",
      basis: "work", s: "m-iproute d-network t-routes" },

    { id: "dns", group: "net", imp: "more", title: "DNS: names and /etc/resolv.conf",
      terms: ["resolv-conf", "systemd-resolved", "etc-hosts", "dig", "vpc-resolver", "dhcp-option-set"],
      why: "More important: DNS is named in 12 of the 20 interview reports and 16 of the 24 AWS postings that we counted. A prep site's list for AWS cloud support has nearly this case: an instance reaches the internet but can't resolve public names. Confluent (2026) and Microsoft (2024) asked support candidates about DNS too.",
      what: "DNS turns a name such as `db.example.com` into an IP address. The file `/etc/resolv.conf` tells programs which DNS server to ask; on Amazon Linux 2023 and Ubuntu, a local service called systemd-resolved manages it. [[m-resolvconf kc-dns]]",
      short: "The network works, so the problem is turning the name into an address. First I ask if one name fails or all names: one name points to its DNS record or an old line in the hosts file, all names to the server's DNS settings. Then I run `dig`, look at `resolvectl status`, and ask the VPC DNS server at 169.254.169.253. If that works, my server asks a DNS server that's wrong or down.",
      points: ["An IP address that answers proves the network works, so the fault is in turning the name into an address.", "Ask if one name fails or all names: one name points to its record or the hosts file, all names to the DNS settings.", "If `dig` times out, the server can't reach its DNS server, and `resolvectl status` shows which one it uses.", "Ask the VPC DNS server directly at 169.254.169.253: if that works, the server asks a DNS server that is wrong or down.", "Don't edit `resolv.conf` by hand, because systemd-resolved writes it again."],
      breaks: [
        "The DNS server in the settings is wrong or not reachable. All names fail, but IP addresses work. [[m-resolvconf]]",
        "Somebody edited `/etc/resolv.conf` by hand, and the change is gone after a restart. On Amazon Linux 2023, put it into a file in `/etc/systemd/resolved.conf.d/`. On Ubuntu, put it into a netplan file in `/etc/netplan/`. [[kc-dns u-netcfg]]",
        "An old line in `/etc/hosts` wins over DNS. [[u-netcfg]]",
        "Some lookups fail under heavy load. One network interface may send only 1,024 packets per second to the local AWS services. DNS shares this limit with instance metadata and time, and it can't be raised. [[vpc-dns r53-scaling]]"
      ],
      cmds: [
        { c: "getent hosts NAME", m: "The address that programs on this server really get, `/etc/hosts` included. [[x-getent]]" },
        { c: "dig NAME", m: "`NOERROR` with an answer is good. `NXDOMAIN`: the name does not exist. `SERVFAIL`: the DNS server had a problem. A timeout: no DNS server answered. [[u-dig2]]" },
        { c: "dig @169.254.169.253 NAME", m: "Asks the VPC DNS server directly. If this works and plain `dig` fails, the server asks another DNS server that is wrong or down. That address comes from the settings on the server, or from the DHCP options of the VPC (the network settings that each instance gets at the start). [[vpc-dns kc-dns]]" },
        { c: "resolvectl status", m: "Which DNS servers are used, for each interface. [[m-resolvectl]]" }
      ],
      next: [
        { q: "`dig` gives the right address, but the app uses a wrong one. How is that possible?", a: "`dig` asks a DNS server. Most programs ask the system, which normally reads `/etc/hosts` first and then DNS. The order is in `/etc/nsswitch.conf`. `getent hosts NAME` shows what the programs see. On Ubuntu, `dig` asks a local resolver that also reads `/etc/hosts`. There, name the real DNS server: `dig @SERVER NAME`. [[u-dig2 m-nsswitch x-getent m-resolved]]" }
      ],
      deep: [
        "**You changed a DNS record, but some users still reach the old server. Why?** Answers are kept for the time of the TTL (time to live). Until it ends, a resolver may give the old address. Lower the TTL some time before a planned change. [[n-route53ttl]]"
      ],
      q: "From a server you can ping an IP address, but not a name. What do you check?",
      a: "The network works, because the IP address answers. So the problem is the step before: turning the name into an address. First I ask: does one name fail, or do all names fail? One name points to its DNS record, or to an old line in the hosts file. All names point to the DNS settings of the server. Then I use dig. If dig times out, the server can't reach its DNS server. I look at resolvectl status to see which server it uses, and then I ask the VPC DNS server directly, at 169.254.169.253. If that works, my server asks a DNS server that is wrong or down. That address comes from the settings on the server, or from the DHCP options of the VPC, the network settings that every instance gets at the start. I would not edit resolv.conf by hand, because systemd-resolved writes it again. At Volvo Cars I helped users with VPN and network problems. A name that works only inside the VPN is a good example: the name is right, but the computer asks the wrong DNS server.",
      basis: "work", s: "kc-dns vpc-dns u-dig2 m-resolvectl" },

    { id: "ports", group: "net", imp: "more", title: "Ports and listening services",
      terms: ["port", "socket", "ss", "loopback-address", "connection-refused", "host-firewall", "listen-backlog"],
      why: "More important: a Confluent support interview (2026) asked how you check that a service runs on a given port, and ports are in 3 of 16 AWS support reports. In a hands-on Linux round (2022), a candidate with a strong resume was turned down because they couldn't see what was running on port 80.",
      what: "A port is a number that says which program on a server gets the traffic. The program must listen on the port, and on the right address: `127.0.0.1` takes only local connections, and `0.0.0.0` takes connections on every IPv4 address of the server. [[m-ip7 m-ss]]",
      short: "Most likely the app listens only on 127.0.0.1, so it takes only local connections. The app runs, because it answers on the server, and the others do reach the server, because \"refused\" is an answer; a closed security group would give a timeout. I check with `ss -tlnp`, and fix it in the app's settings: listen on 0.0.0.0 or on the server's private address.",
      points: ["The app runs, because it answers on the server itself.", "\"Refused\" is an answer, so the other machines reach the server, and a closed security group would give a timeout instead.", "The likely reason is the address: an app that listens on 127.0.0.1 takes only local connections.", "`ss -tlnp` shows the address and the port, and the fix is to listen on 0.0.0.0 or the private address.", "If it already shows 0.0.0.0, check the local firewall, because a rule can refuse a connection too."],
      breaks: [
        "The app listens only on `127.0.0.1`. It works on the server, and everybody else gets `Connection refused`. [[m-ip7 m-connect]]",
        "Another program already uses the port: `Address already in use`. [[x-bind]]",
        "The app wants a port below 1024, such as 80, but does not run as root: `Permission denied`. [[m-ip7]]",
        "The app is running, but it is still starting, so nothing listens yet."
      ],
      cmds: [
        { c: "sudo ss -tlnp", m: "Address, port and program. No line for your port: nobody listens. [[m-ss]]" },
        { c: "curl -v http://localhost:8080/", m: "Tests the app on the server itself. [[m-curl]]" },
        { c: "nc -zv SERVER 8080", m: "Tests the port from another machine. The standard Amazon Linux 2023 image has no `nc`. There, `curl -v http://SERVER:8080/` shows the same: connected, refused or a timeout. [[u-nc2 w-alimage]]" },
        { c: "sudo lsof -i :8080", m: "Which process holds the port. [[m-lsof]]" }
      ],
      next: [
        { q: "What happens when a TCP connection opens?", a: "Three packets: the client sends SYN, the server answers SYN and ACK, the client sends ACK. No answer to the SYN is a timeout. An answer with RST is \"refused\". [[n-rfc9293 m-connect]]" },
        { q: "`ss` shows thousands of CLOSE-WAIT. What does that mean?", a: "The other side has closed the connection, but our program has not. That is mostly a mistake in the program, and one day it runs out of open files. TIME-WAIT is different: it is normal after a connection closes. [[m-netstat n-rfc9293]]" },
        { q: "A new connection sometimes needs a bit more than 1 second, or 2, or 3. What does this number tell you?", a: "The first packet got no answer. TCP sends it again after 1 second. From kernel 6.5 on, the first four retries come 1 second apart (`tcp_syn_linear_timeouts`, default 4), and then the wait doubles. Kernels before 6.5 double it each time: 1, then 2, then 4 seconds. So I look for lost packets, for a limit, or for a program that accepts new connections too slowly. [[k-ipsysctl x-tcp7 x-listen]]" },
        { q: "A busy server drops new connections, but the CPU is fine. Which Linux limits do you check?", a: "First the listen queue: connections that finished the handshake wait there until the app calls `accept`. When it is full, Linux by default ignores new connections instead of refusing them, and clients retry later. Its length is the backlog the app asked for, capped at `net.core.somaxconn`. Next the app's open file limit, because each connection is a file descriptor. On a server with many outgoing connections, also the range of local ports, `net.ipv4.ip_local_port_range`. [[x-listen k-ipsysctl v-proclimits]]" }
      ],
      deep: [
        "**A hundred users are connected to port 443. How does the server tell them apart?** By four values: the address and the port of the client, and the address and the port of the server. Every client has another address or another port. [[n-rfc9293]]",
        "**What are the default values of the listen queue and of the local port range?** `net.core.somaxconn`, the cap on the queue, is 4096 on kernels since 5.4 and 128 before. `net.ipv4.ip_local_port_range` is 32768 to 60999. [[x-listen k-ipsysctl]]"
      ],
      q: "curl to localhost works on the server, but other machines get \"Connection refused\". What is the reason?",
      a: "The app runs, because it answers on the server itself. The other machines reach the server, because \"refused\" is an answer. A closed security group would give a timeout. So the most likely reason is the address on which the app listens. I check it with ss minus t l n p. If it shows 127.0.0.1 and the port, the app takes only local connections. The fix is in the app settings: listen on 0.0.0.0, or on the private address of the server. If it already shows 0.0.0.0, I look at the local firewall, because a firewall rule can refuse a connection too. I use Docker every day, and there it is the same: if an app in a container listens only on localhost, the published port does not help. One safety point: before I open the app to the network, I check who should reach it, and I set the security group for that.",
      basis: "work", s: "m-ip7 m-ss m-connect kc-sshconn" },

    { id: "tcpdump", group: "net", imp: "more", title: "tcpdump: see the packets",
      why: "More important: 3 of 35 saved support and infrastructure postings name it or packet analysis, and one of them requires that you can read a packet capture. An undated question page for Amazon's Cloud Support Engineer II and a Facebook production engineer report (2019 to 2020) name it. `ss` and `curl` come first, so learn when you need it.",
      what: "`tcpdump` shows the network packets that really arrive at the server and leave it. It answers the question if the problem is in the network or in the app. [[n-tcpdump]]",
      short: "I look at the packets on the server itself with `tcpdump`, filtered by port, while somebody sends one request. If I see nothing, it never arrived: a security group, a network ACL, a route or a wrong address. Only SYN again and again points to the firewall on the server, and a SYN followed by a reset means nothing listens there. If the connection opens normally, I look at the app.",
      points: ["Look at the packets on the server with `tcpdump`, filtered by port, while somebody sends one request.", "Nothing at all means it never arrived: a security group, a network ACL, a route or a wrong address.", "Only the SYN, again and again, points to the firewall on the server.", "The server's answer again and again means that the answer gets lost on the way back.", "A reset means nothing listens on the port, and a normal connection means you look at the app."],
      table: { head: ["What you see", "What it means", "Where to look next"], rows: [
        ["nothing at all", "The packet does not reach this server.", "security group, network ACL, route, wrong address"],
        ["only `[S]`, again and again", "The request is there, but the server does not answer.", "the firewall on the server"],
        ["`[S]` and `[S.]`, again and again", "The server answers, but its answer gets lost.", "the way back: network ACL, route"],
        ["`[S]`, then `[R.]`", "The server refuses. Nothing listens on this port.", "the service"],
        ["`[S]`, `[S.]`, `[.]`", "The connection is open. [[n-tcpdump]]", "the app, or the certificate"]
      ] },
      ex: { label: "Watch the first 20 packets on the database port", code: "sudo tcpdump -nn -i any -c 20 port 5432",
        note: "`-nn` shows numbers and not names, `-i any` listens on all interfaces, `-c 20` stops after 20 packets. [[n-tcpdump]]" },
      breaks: [
        "No filter: thousands of lines run over the screen. Always give a host or a port. [[n-pcapfilter]]",
        "The packets can hold customer data. Ask before you record them, and delete the file afterwards.",
        "HTTPS is encrypted. You see that data flows, but not what is in it."
      ],
      cmds: [
        { c: "sudo tcpdump -nn -i any host 10.0.1.5 and port 443", m: "Only the packets from and to one address, on one port. [[n-tcpdump n-pcapfilter]]" },
        { c: "sudo tcpdump -i any -c 1000 -w /tmp/case.pcap port 443", m: "Writes 1,000 packets to a file, to open it later in Wireshark (a program that shows packets). [[n-tcpdump]]" }
      ],
      next: [
        { q: "A security group blocks the port. Do you see the packet in `tcpdump`?", a: "No. The security group stops it before it reaches the instance. If VPC Flow Logs are switched on, they show it as `REJECT`. [[vpc-sg n-vpcflow]]" }
      ],
      deep: [
        "**What do `S`, `S.`, `R` and `F` mean?** They are the flags of TCP. `S` (SYN) opens a connection, `S.` is the answer to it, `R` (RST) breaks it off, and `F` (FIN) closes it normally. The dot means ACK: received. [[n-tcpdump]]"
      ],
      q: "The app team says that the request never reaches the server. The network team says that it does. How do you find out who is right?",
      a: "I would not take sides. I look at the packets on the server itself, with tcpdump. I filter for the port first, because behind a load balancer I do not see the address of the client. Then I ask somebody to send one request. There are five cases. If I see nothing, the packet never reached the server. Then the reason is in front of it: a security group, a network ACL, a route or a wrong address. If I see only the first packet, the SYN, again and again, I check the firewall on the server. If I also see the server's answer again and again, the answer gets lost, and I check the way back. If I see a SYN and then a reset, the server refuses, because no program listens on that port. And if the connection opens normally, the network is fine, and I look at the app. After that, both teams look at the same facts. At Volvo Cars I helped users with VPN and network problems, but I have not used tcpdump in production. So I would test the filter first. And I would ask for permission, because the packets can hold customer data.",
      basis: "work", s: "n-tcpdump vpc-sg f-xff" },

    { id: "firewall", group: "net", imp: "less", title: "The local firewall",
      why: "Less important: 9 of 24 AWS postings and 2 of 20 interview reports name firewalls, but the standard Amazon Linux 2023 image has no local one, and many teams on EC2 use only security groups. So it's easy to forget: check it when a timeout stays after the security group, the network ACL and the route are right.",
      what: "A local firewall filters traffic on the server itself, in addition to the security group. `nftables` and `iptables` write the rules into the kernel, and `firewalld` (Red Hat type systems) and `ufw` (Ubuntu) are easier tools on top. [[x-fwbackend x-nftman m-iptables u-ufw]]",
      short: "The local firewall: a timeout means that something drops the packets, while a missing program would give \"refused\". First I check the network ACL and the route, because they cause timeouts too. Then I list the rules, with `ufw` on Ubuntu, `firewalld` on Red Hat, or `iptables` or `nftables` below them. If the counter of a drop rule grows while the client tries, I've found it.",
      points: ["A timeout means that something drops the packets, while a missing program would give \"refused\".", "Check the network ACL and the route first, because they cause timeouts too.", "The tool depends on the system: `ufw` on Ubuntu, `firewalld` on Red Hat, and `iptables` or `nftables` below them.", "A counter that grows on a drop rule while the client tries is the proof.", "Add a rule for 443 and make it permanent, because with firewalld a normal change is gone after a reload."],
      breaks: [
        "The security group is open, but a `DROP` rule on the server throws the packets away. The client sees a timeout. [[m-iptables]]",
        "`firewall-cmd` without `--permanent` changes only the running rules. After a reload or a reboot they are gone. [[x-fwrun]]",
        "Somebody switches on `ufw` without a rule for SSH and is locked out. Allow SSH first. [[u-ufw]]",
        "Ports that Docker publishes go around the `ufw` rules. [[d-runcli]]"
      ],
      cmds: [
        { c: "sudo firewall-cmd --list-all", m: "The open services and ports in firewalld. [[x-fwcmd]]" },
        { c: "sudo ufw status verbose", m: "The rules on Ubuntu. `inactive` is the default. [[u-ufw]]" },
        { c: "sudo nft list ruleset", m: "All nftables rules in the kernel. [[x-nftman]]" },
        { c: "sudo iptables -L -n -v", m: "The rules with packet counters. A counter that grows on a `DROP` rule is your proof. [[m-iptables]]" }
      ],
      q: "The security group allows port 443, but clients still time out. What can block the traffic on the server itself?",
      a: "A timeout tells me that something drops the packets. If only the program were missing, the client would see \"refused\". So first I check the outside again, the network ACL and the route, because they cause timeouts too. If that is fine, I look at the local firewall. The tool depends on the system: ufw on Ubuntu, firewalld on Red Hat, and iptables or nftables below them. The standard Amazon Linux 2023 image has none of them, so there a local firewall exists only if somebody installed one. The list of rules shows packet counters. If the counter of a drop rule grows while the client tries, I have found it. Then I add a rule for 443 and make it permanent, because with firewalld a normal change is gone after a reload. On EC2, many teams use only security groups, so a local firewall is easy to forget. I have not managed firewall rules on a server at work. So I would change one rule at a time and keep a second session open, so that I don't lock myself out.",
      next: [
        { q: "You add a rule with `firewall-cmd`, and after a reboot it is gone. Why?", a: "Without `--permanent`, it changes only the running rules. A reload or a reboot removes them. [[x-fwrun]]" },
        { q: "How do you switch on `ufw` without locking yourself out?", a: "Allow SSH first, then switch it on. Change one rule at a time and keep a second session open. [[u-ufw]]" },
        { q: "`ufw` has no rule for a port, but a Docker container still answers on it. Why?", a: "Ports that Docker publishes go around the `ufw` rules. [[d-runcli]]" }
      ],
      basis: "bridge", s: "m-iptables x-fwrun u-ufw m-ss" },

    // ------------------------------------------------------------ logs and scheduled jobs
    { id: "logs", group: "logs", imp: "more", title: "Logs: journalctl, /var/log and app logs",
      terms: ["journald", "journalctl", "dmesg", "oom-killer", "kernel-panic", "tail-follow"],
      why: "More important: 12 of the 32 saved support and infrastructure postings name logs, and an AWS support internship report (published 2024) asked how you found the cause of a crashed system. Logs and text tools are in 4 of the 33 interview reports that we counted.",
      what: "systemd collects the messages of the kernel and of all services in the journal, and you read it with `journalctl`. Many programs also write files in `/var/log`, and your own app may log somewhere else. [[x-journaldsvc m-journalctl m-hier]]",
      short: "I start with the time it failed. Then I read the logs around it in order and look for the first error, because the last ones are often only a result. On Linux that's `journalctl` for the service and the kernel log, which shows things the app can't see, such as the OOM killer. Then I compare with what changed, and before I fix anything I want one line that explains it.",
      points: ["Start with the exact time of the failure, and read the logs around it in order.", "Look for the first error, because the last ones are often only a result.", "Use `journalctl` with the service name and a time range.", "Read the kernel log too, because it shows what the app can't see, such as the OOM killer.", "Compare with what changed, and find one log line that explains the failure before you change anything."],
      breaks: [
        "You look for `/var/log/messages`, but Amazon Linux 2023 does not have it by default. Use `journalctl`. [[al-journald]]",
        "The entries from before the reboot are gone, because the journal was kept only in memory. [[m-journaldconf]]",
        "A very noisy service loses lines. The journal has a limit for each service: 10,000 messages in 30 seconds by default, and more when the disk has a lot of free space. It drops the rest. [[m-journaldconf]]",
        "The app writes to its own file, so the journal is empty. Look in the app settings for the path."
      ],
      cmds: [
        { c: "journalctl -u NAME --since \"1 hour ago\"", m: "One service, one time window. [[m-journalctl]]" },
        { c: "sudo journalctl -k", m: "Only the kernel: disk errors, OOM killer, drivers. [[m-journalctl]]" },
        { c: "journalctl -b -1 -n 100", m: "The last 100 lines before the last reboot. [[m-journalctl]]" },
        { c: "tail -F /path/app.log", m: "Follows a log file live. [[m-tail]]" },
        { c: "grep -i -n -C 3 \"error\" FILE", m: "Every error, with the lines around it. [[m-grep]]" }
      ],
      table: { head: ["The log says", "What it means", "Look at next"], rows: [
        ["`invoked oom-killer`, `Out of memory: Killed process`", "The memory was full, and the kernel ended a process. [[n-rloom k-oom]]", "`free -h`, and which program grows"],
        ["`task ... blocked for more than 120 seconds`", "A process waits very long for the disk. [[n-hung]]", "`iostat -xz 1`, and the limits of the volume"],
        ["`soft lockup`", "A CPU was too busy to answer in time. [[n-soft]]", "the CPU load. If it comes again without load, look for a bug"],
        ["`table full, dropping packet`", "The connection table of the firewall is full. New connections fail, open ones go on. [[n-rlconn]]", "the number of connections, and `nf_conntrack_max`"],
        ["`Dependency failed for Local File Systems`", "A disk from `/etc/fstab` did not come. The boot stops. [[kc-emergency]]", "`/etc/fstab`"],
        ["`Kernel panic`, `Unable to mount root fs`", "The kernel can't read the root disk. [[kc-panic]]", "the last kernel update, the initramfs"],
        ["`segfault at`", "A program touched memory that is not its own, and it was ended. This is a bug in the program. [[m-signal]]", "the version of the program, what changed"],
        ["`Start request repeated too quickly`", "The service crashed at every start, and systemd gave up. [[y-sysconf]]", "the lines before it: the first error"]
      ] },
      next: [
        { q: "After a reboot, the old journal is gone. Why?", a: "The journal was only in memory. With `Storage=auto`, the default before systemd 259, journald writes to the disk only if the folder `/var/log/journal` exists. Ubuntu 26.04 has 259, so there it writes to the disk by default, unless a setting such as `Storage=volatile` turns that off. [[m-journaldconf sd-259]]" }
      ],
      deep: [
        "**The journal says that messages were suppressed. What is that?** A limit. If one service writes too much in a short time, journald drops the rest. The default is 10,000 messages in 30 seconds, and several times more when the disk has much free space. So the line you need may be missing. [[m-journaldconf]]"
      ],
      q: "How do you use logs to find the cause of a crash?",
      a: "I start with the time. When exactly did it fail? Then I read the logs around that time, in order, and I look for the first error, not the last one. The last errors are often only a result. On a Linux server I use journalctl with the service name and a time range. I also read the kernel log, because it shows things that the app can't see, such as the OOM killer. Then I compare with what changed: a deployment, an update, more traffic. At Proptimal, where I was the freelance tech lead, we had a crash in production, and I debugged it from the logs. The app ran in containers on Render, not on a Linux server that I managed, but the method is the same. Before I change anything, I want to have one log line that explains the failure. If there is no such line, I add better logging first, because then the next crash will explain itself.",
      basis: "work", own: "What the first useful log line said, what the cause was, and what you changed so it does not come back.", s: "m-journalctl k-oom" },

    { id: "textlogs", group: "logs", imp: "more", title: "Find the pattern in a big log",
      terms: ["grep", "awk", "sort-uniq", "regular-expression", "zgrep", "logrotate"],
      why: "More important: an Amazon support engineer loop (2020) gave a log file to work through, and so did a console round at a large cloud provider (2024), a junior DevOps interview (2025) and an Etsy SRE round (2025). A newer AWS support report, read only as search text, says the same. 12 of 32 saved postings name logs too.",
      what: "A big log is too long to read. You filter lines with `grep`, take out one column with `awk`, and count equal values with `sort` and `uniq -c`. [[m-grep n-gawk n-uniq]]",
      short: "I don't read it from the top. I ask since when it's slow and for which page, and check that the log covers that time. Then I take one hour with `grep`, pull out one column with `awk`, such as the status code, and count the values with `sort` and `uniq -c`. I compare that with a good hour from yesterday, and read in full only the few lines that stand out.",
      points: ["Ask since when it is slow and for which page, and check that the log covers that time, because the older part can be in a rotated file.", "Filter the lines of one hour with `grep`.", "Take out one column with `awk`, such as the status code or the address, and count the values with `sort` and `uniq -c`.", "Compare the counts with a good hour from yesterday, and look at the slowest requests if the log has the response time.", "Read the small group that is left in full, together with the app's log at the same second."],
      ex: { label: "Two lines worth remembering, for the log of a web server", code: "# the 10 addresses with the most requests\nawk '{print $1}' access.log | sort | uniq -c | sort -rn | head\n\n# errors with 5xx per minute (column 9 is the status code)\nawk '$9 ~ /^5/ {print substr($4, 2, 17)}' access.log | sort | uniq -c",
        note: "The column numbers fit the default log format of nginx. `sort` must come before `uniq`, because `uniq` compares only neighbours. [[n-ngxlog n-uniq]]" },
      breaks: [
        "`uniq -c` without `sort` counts wrong. [[n-uniq]]",
        "The time you look for is in an older file, such as `access.log.1` on Ubuntu or `access.log-20261222` on Amazon Linux. Compressed files end in `.gz`: use `zgrep`. [[m-logrotate n-zgrep]]",
        "The log is in UTC, but the customer tells you the local time. Ask for the time zone."
      ],
      cmds: [
        { c: "grep -c \" 502 \" access.log", m: "How many lines contain it. [[m-grep]]" },
        { c: "grep -C 3 \"ERROR\" app.log", m: "Each hit with 3 lines before and after. [[m-grep]]" },
        { c: "journalctl -u NAME --since \"10:00\" --until \"10:05\"", m: "The log of one service, for five minutes. [[m-journalctl]]" },
        { c: "tail -F app.log | grep ERROR", m: "The errors in the last 10 lines, and then each new one. [[m-tail m-grep]]" }
      ],
      next: [
        { q: "How do you search the logs of 50 servers?", a: "Not one by one. An agent sends them to one place, for example CloudWatch Logs, and I search there. The logs also survive when a server is deleted. [[n-awslogs cwagent]]" }
      ],
      deep: [
        "**Why `sort` before `uniq`?** `uniq` only compares a line with the line before it. Equal lines must stand next to each other, and `sort` does that. [[n-uniq]]"
      ],
      q: "You get a log with two million lines. The website has been slow since this morning. How do you use the log?",
      a: "I do not read it from the top. First I ask since when it is slow, and for which page. I check that the log covers this time, because the older part can be in a rotated file. Then I filter. With grep I take only the lines of one hour. With awk I take out one column, for example the status code or the address. With sort and uniq minus c I count how often each value comes. This shows me quickly if the errors went up, when it started, and if one address or one page stands out. Then I compare with a good hour from yesterday. If the log has the response time, I look at the slowest requests. Now I have a small group of lines, and I read those in full, together with the log of the app at the same second. On a busy server I copy the log to another machine first, so that my search does not make it even slower. At Proptimal I debugged a production crash from the logs, so working from log lines is not new to me.",
      basis: "work", s: "m-grep n-gawk v-sort n-uniq n-ngxlog" },

    { id: "rotate", group: "logs", imp: "less", title: "Log rotation",
      why: "Less important: rotation is one part of a full disk, which 5 of 16 AWS support interview reports name, so read the topic \"Disk full and inodes full\" first. The method here, comparing the clocks, works for every failure at a fixed time.",
      what: "Log rotation renames an old log, starts a new one, and deletes the oldest ones, so that logs do not fill the disk. The program `logrotate` normally does this once a day, started by cron or by a systemd timer. [[m-logrotate]]",
      short: "Log rotation renames the old log and starts a new one, and the program has to notice, so the rotation job signals, reloads or restarts it. A full restart takes the service away for some seconds. I'd compare the times: `systemctl list-timers` shows when logrotate ran, and the journal shows if the service restarted then. The fix is a reload in `postrotate`, so the service opens the new file without stopping.",
      points: ["Rotation renames the old log and starts a new one, and the program must notice this.", "If the rule does a full restart, the service is away for some seconds every night.", "Prove it by comparing the times: `systemctl list-timers` for logrotate, and the journal of the service.", "Read the rule in `/etc/logrotate.d`, and prefer a reload to a restart in `postrotate`.", "If the times don't match, look at the other night jobs: backups, cron and automatic updates."],
      breaks: [
        "The app keeps writing to the old, renamed file, and the new log stays empty. The app needs a signal to open the new file. [[m-logrotate]]",
        "The rotation restarts the service, so users see a short failure every night. [[m-logrotate]]",
        "Your own app has no rotation rule, so its log grows until the disk is full.",
        "Docker's default log files have no size limit. Set `max-size` and `max-file`. [[d-jsonfile]]"
      ],
      cmds: [
        { c: "systemctl list-timers", m: "When each timer ran last. Look for `logrotate.timer`. [[m-systemctl m-logrotate]]" },
        { c: "cat /etc/logrotate.d/NAME", m: "The rule for one service. `postrotate` is what runs after the rotation. [[m-logrotate]]" },
        { c: "sudo logrotate -d /etc/logrotate.conf", m: "A dry run: shows what would happen and changes nothing. [[m-logrotate]]" }
      ],
      q: "A web service fails for a few seconds every night at the same time. How can log rotation be the reason?",
      a: "Log rotation renames the old log file and starts a new one. The program must notice this. So the rotation job often sends the service a signal, or it reloads or restarts it. If it does a full restart, the service is away for some seconds, every night at the same time. To prove it, I compare the times. Systemctl list-timers shows when logrotate ran, and the journal of the service shows if it restarted at that moment. Then I read the rule of the service in /etc/logrotate.d and look at the part called postrotate. A reload is better than a restart, because the service opens the new file without stopping. If the times don't match, I look at the other night jobs: backups, cron and automatic updates. I have not had this case at work. But the method is the same for every failure at a fixed time: list what is scheduled, and compare the clocks.",
      next: [
        { q: "After the rotation, the new log stays empty. What happened?", a: "The app still writes to the old, renamed file. It needs a signal to open the new one, which `postrotate` can send. [[m-logrotate]]" },
        { q: "How do you test a rotation rule without changing anything?", a: "`sudo logrotate -d /etc/logrotate.conf` is a dry run: it shows what would happen and changes nothing. [[m-logrotate]]" },
        { q: "Container logs fill the disk of a Docker host. What do you set?", a: "`max-size` and `max-file`, because Docker's default log files have no size limit. [[d-jsonfile]]" }
      ],
      basis: "bridge", s: "m-logrotate m-systemctl m-journalctl" },

    { id: "cron", group: "logs", imp: "more", title: "Scheduled jobs: cron and systemd timers",
      terms: ["cron", "systemd-timer", "path-variable", "environment-variable", "redirection", "shell"],
      why: "More important: a 2026 prep guide lists a cron job that failed without an error in its log among the questions Google SRE candidates reported, and a junior DevOps interview (2025) asked how you would schedule a script. Two of 16 AWS support reports name cron too.",
      what: "Cron runs commands at fixed times from a list called a crontab. systemd timers do the same job, and Amazon Linux 2023 uses them by default instead of cron. [[m-crontab5 m-systemdtimer al-crontimers]]",
      short: "My login shell loads my settings, such as the PATH, the variables and maybe a Python environment. Cron loads none of that: it runs the script with `/bin/sh` and its own PATH. So I check that cron started it, which user owns the job, that all paths are full, and where the output goes. Then I repeat the problem by hand in an empty environment, using `env -i`.",
      points: ["Cron doesn't load your login settings: it uses `/bin/sh` and its own PATH.", "Check that cron started the job (the journal of `crond` tells you), and which user owns it.", "Write all commands and files with their full path.", "Send the output and the errors to a log file, so you can see why it fails.", "Repeat it by hand with an empty environment, `env -i`, to see the same failure."],
      ex: { label: "A cron line that you can debug", code: "0 2 * * *  /opt/jobs/backup.sh >> /var/log/backup.log 2>&1",
        note: "Minute, hour, day of month, month, day of week. This one runs at 02:00 every day and writes normal output and errors to one log. [[m-crontab5]] A normal user may not write into `/var/log`. Then the shell can't open the log, and the script does not even start, so use a folder of that user. [[m-bash]]" },
      breaks: [
        "The job works by hand but not in cron. Cron uses `/bin/sh` and its own PATH, and does not read your login settings. [[m-crontab5 m-cron]]",
        "The command has a `%`. In a crontab this means a new line. Write `\\%`. [[m-crontab5]]",
        "Day of month and day of week are both set. Then the job runs when either one matches. [[m-crontab5]]",
        "The job takes longer than its interval, and two copies run at the same time. `flock -n` prevents this. [[m-flock]]"
      ],
      cmds: [
        { c: "crontab -l", m: "The jobs of the current user. Every user has a separate list. [[m-crontab1]]" },
        { c: "journalctl -u crond --since today", m: "Did cron start the job? On Ubuntu the service is called `cron`. [[m-cron v-cronfiles]]" },
        { c: "systemctl list-timers", m: "The systemd timers: last run and next run. [[m-systemctl]]" },
        { c: "env -i HOME=\"$HOME\" LOGNAME=\"$USER\" PATH=/usr/bin:/bin /bin/sh -c '/opt/jobs/backup.sh'", m: "Runs the script with almost no settings, close to what cron does. Do this as the user of the job. [[t-env m-crontab5]]" }
      ],
      next: [
        { q: "The job runs every five minutes, but sometimes it needs ten. What happens?", a: "Cron starts a second copy, and both work on the same data. `flock -n /tmp/job.lock COMMAND` lets only one run at a time. [[m-cron m-flock]]" }
      ],
      deep: [
        "**The server was off when the job should run. Does it run later?** With a line in a crontab, no. A systemd timer with `Persistent=true` runs the missed job as soon as the timer is active again. The tool `anacron` also catches up, but only for daily, weekly or monthly jobs. [[m-systemdtimer n-anacron]]"
      ],
      q: "A script works when you run it yourself, but not from cron. Why?",
      a: "When I run it myself, my login shell has loaded my settings: the PATH, the variables, maybe a Python environment. Cron loads none of that. It starts the script with /bin/sh and its own PATH. So I check five things. One: did cron start it at all? The journal of crond tells me. Two: which user owns the job? Three: are all commands and files written with their full path? Four: where does the output go? I send it to a log file, with the errors too. Five: special characters, because a percent sign means a new line in a crontab. Then I repeat the problem by hand with an empty environment: env minus i, and then the command. I work with Python every day, so I would also look at the virtual environment. In cron I call the Python inside that environment with its full path.",
      basis: "work", s: "m-crontab5 m-cron t-env m-journalctl" },

    { id: "script", group: "logs", imp: "more", title: "A small shell script that fails safely",
      terms: ["shebang", "exit-status", "pipefail"],
      why: "More important: 15 of 32 saved postings name scripting, and 9 name Bash or another shell. An Amazon support engineer loop (2020) had two small shell scripts, one to list the largest folders, and a junior DevOps interview (2025) had one that restarts a service. An undated Amazon cloud support question (a search snippet) is about a script's first line.",
      what: "A shell script is a text file with commands that run from top to bottom. The first line, for example `#!/bin/bash`, says which program reads it. [[m-execve m-bash]]",
      short: "I'd loop over the lines of `df -P`, which gives one line for each file system, and compare the percentage with a limit such as 80. Above it, the script prints a clear message with the folder and the number, and the exit code says there was a problem. I'd stop at the first error, put quotes around every variable, and test with limits of 1 and 100.",
      points: ["Read `df -P`, which gives one line for each file system, and compare the percentage with a limit such as 80.", "Print a clear message with the folder and the number, and set the exit code so that another program can react.", "Stop at the first error with `set -e`, and put quotes around every variable.", "Test it: with a limit of 1 percent it must warn, and with 100 it must be silent.", "Run it with cron or a systemd timer, or use the CloudWatch agent with an alarm instead."],
      ex: { label: "Warn when a file system is more than 80 percent full", code: "#!/bin/bash\nset -euo pipefail\nlimit=80\nstatus=0\nlist=$(df -P -x tmpfs -x devtmpfs -x squashfs | tail -n +2)\nwhile read -r fs blocks used avail pct mount; do\n  if [ \"${pct%\\%}\" -gt \"$limit\" ]; then\n    echo \"WARNING: $mount is $pct full\"\n    status=1\n  fi\ndone <<< \"$list\"\nexit \"$status\"",
        note: "`set -euo pipefail` stops at an error, at a name that is not set, and at an error inside a pipe. `${pct%\\%}` cuts off the percent sign. [[m-bash]]" },
      breaks: [
        "No quotes: `$file` with a space in the name becomes two words. Write `\"$file\"`. [[n-shellcheck]]",
        "The script goes on after an error and does damage. `set -e` stops it. [[m-bash]]",
        "The first line says `#!/bin/sh`, but the script uses features of bash. On Ubuntu, `sh` is the smaller shell dash, and it fails. [[z-ubsh]]"
      ],
      cmds: [
        { c: "bash -n script.sh", m: "Reads the script and finds syntax errors, but does not run it. [[m-bash]]" },
        { c: "bash -x script.sh", m: "Shows every command before it runs. [[m-bash]]" }
      ],
      next: [
        { q: "When do you take Python and not a shell script?", a: "As soon as there is more than one page, or when I need lists, JSON or good error handling. A shell script is best for a few commands in a row." }
      ],
      deep: [
        "**What does `2>&1` mean?** Send the errors (channel 2) to the same place as the normal output (channel 1). In a cron line it must come after `>> FILE`. [[m-bash]]"
      ],
      q: "How would you write a small script that warns when a disk is nearly full?",
      a: "I start with df. The option capital P gives one line for each file system, which is easy to read for a script. I go through the lines, take the percentage and the folder, and compare the number with a limit, for example 80. If it is higher, the script prints a clear message with the folder and the number. Then I think about how it can fail. I let it stop at the first error, and I put quotes around every variable, because a name can have a space. The exit code says if there was a problem, so that another program can react to it. Then I test it. With a limit of one percent it must warn, and with 100 it must be silent. At the end, cron or a systemd timer runs it every ten minutes. For a customer on AWS I would also mention the CloudWatch agent with an alarm, because then nobody has to look after a script. I use the command line and Python every day, so small scripts like this are close to my daily work.",
      basis: "work", s: "m-bash m-df cwagent" },

    // ------------------------------------------------------------ Linux on EC2
    { id: "checks", group: "ec2", imp: "more", title: "EC2 status checks: system or instance",
      terms: ["status-check", "system-status-check", "instance-status-check", "stop-and-start", "instance-store", "ec2-system-log"],
      why: "More important: a prep site's question list for AWS cloud support has an unreachable instance that fails its status checks, and the boot, with a server that does not start, is the most named Linux theme in AWS support interviews (10 of 16 reports). The checks answer the first question: who has to act, AWS or the customer?",
      what: "AWS tests every running instance once a minute. The system check looks at the AWS side (the host, its power and its network), and the instance check looks at your side: does the operating system answer on the network? [[ec2-status]]",
      short: "The system check is about the AWS side: the host, its power, its network and its software. If it fails, I wait, or I stop and start the instance. The instance check is about my side: AWS sends a small network request and waits for an answer. If only that one fails, something in the operating system is wrong, such as fstab, memory or the kernel, and I read the system log.",
      points: ["The system check looks at the AWS side: the host, its power, its network and its software.", "If it fails, wait for AWS, or stop and start the instance, which usually brings it up on a healthy host.", "Before a stop, check for instance store disks, because their data is lost, and for a public IP that will change.", "The instance check looks at your side: does the operating system answer a small network request?", "If only the instance check fails, read the system log: fstab, the file system, memory, the kernel or a network setting."],
      breaks: [
        "System check failed: a problem on the AWS host. Wait for AWS, or stop and start an EBS-backed instance to move it. [[ec2-status]]",
        "Instance check failed: wrong network or startup settings, memory used up, a damaged file system, or a kernel that does not fit. You fix it. [[ec2-status]]",
        "Attached EBS check failed: the instance can't reach a volume or can't finish reads and writes. The check runs on every instance, but its metric exists only on Nitro types. [[ec2-status]]",
        "The instance check also fails for a short time during a normal reboot. Wait some minutes. [[ec2-status]]",
        "Both checks are fine, but the app is down. That is normal: the instance check only tests if the operating system answers on the network, not if your app works. An optional application status check can test the app over HTTP. [[ec2-status]]"
      ],
      cmds: [
        { c: "EC2 console: Status and alarms", m: "The result of each check for this instance. [[ec2-trouble-inst]]" },
        { c: "aws ec2 describe-instance-status --instance-ids ID", m: "The same on the command line. `impaired` is bad. [[t-descstatus]]" },
        { c: "EC2 console: Get system log", m: "Under Actions, Monitor and troubleshoot. For a failed instance check, read the last lines. [[ec2-trouble-inst]]" }
      ],
      next: [
        { q: "All checks are green, but the app is down. How can that be?", a: "The standard checks look at the host, the operating system and the disks, not at your app. Use the health check of the load balancer, or an application status check, which you must create yourself. [[ec2-status]]" }
      ],
      deep: [
        "**Can AWS repair a failed system check without you?** Often yes. Simplified automatic recovery is on by default for supported types. It moves the instance to healthy hardware and keeps its ID and its addresses. It does nothing for a failed instance check. There, a CloudWatch alarm can reboot the instance. [[ec2-recover n-cwactions]]"
      ],
      q: "What is the difference between the system status check and the instance status check?",
      a: "The system check is about the AWS side: the physical host, its power, its network and its software. If it fails, I can't repair it from inside the server. I wait, or I stop and start the instance, and it usually comes up on a healthy host. Before that, I check for instance store disks, because their data is lost, and I check if the public IP will change. The instance check is about my side. AWS sends a small network request to the instance and waits for an answer. If this check fails and the system check is fine, something in the operating system is wrong: a bad line in fstab, a corrupted file system, no memory, a kernel that doesn't fit, or a broken network setting. Then I read the system log. A third check, for the attached EBS volumes, runs on every instance too, and its metric exists only on Nitro instances. So the checks answer the most useful first question in support: who has to act, AWS or the customer?",
      basis: "know", s: "ec2-status ec2-trouble-inst ec2-lifecycle" },

    { id: "ways", group: "ec2", imp: "more", title: "Four ways into an instance",
      terms: ["ssh-key", "ec2-instance-connect", "session-manager", "ec2-serial-console", "rescue-instance", "instance-profile"],
      why: "More important: SSH that does not answer is named in 5 of 16 AWS support interview reports, and an Apple SRE round (2024) gave a server with broken SSH and a working console. Knowing each way in, and what it needs, helps with both.",
      what: "You can log in with SSH and a key, with EC2 Instance Connect (AWS adds a temporary key), with Session Manager (through an agent, no open port) or with the EC2 serial console (works without any network). Each one needs different things, so if one fails, try the next. [[ec2-connecting ec2-eic-pre ssm-sm ec2-serial]]",
      short: "Three, and I choose by what's broken. Session Manager needs the agent, an IAM role and a way out on port 443, but no open port and no key. EC2 Instance Connect needs port 22 open, and puts a temporary key on the instance for 60 seconds. If the network or the boot is broken, I use the serial console, which needs a Linux user with a password set before.",
      points: ["Session Manager needs the agent, an IAM role and a way out on port 443, but no open port and no key.", "EC2 Instance Connect needs port 22 open and puts a temporary public key on the instance for 60 seconds.", "The EC2 serial console works when the network or the boot is broken.", "The serial console needs a Linux user with a password that was set before, and an admin must switch it on for the account.", "If nothing works, attach the root volume to a helper instance."],
      table: { head: ["Way in", "Needs", "Best when"], rows: [
        ["SSH", "Port 22 open for you, the right user name, your private key [[ec2-connecting]]", "The normal case"],
        ["EC2 Instance Connect", "Port 22 open for the AWS range, the package on the instance, an IAM permission. The key works for 60 seconds [[ec2-eic-pre ec2-eic-methods]]", "You have no key file"],
        ["Session Manager", "The SSM Agent, an IAM role on the instance, a way out on port 443 [[ssm-prereq]]", "Port 22 is closed, or the key is lost"],
        ["Serial console", "Switched on for the account in this Region, a Nitro instance, a Linux user with a password that was set before [[ec2-serial-access ec2-serial-pre]]", "The network, the firewall or the boot is broken"]
      ] },
      breaks: [
        "Session Manager shows `TargetNotConnected`: the agent does not run, has no role, or can't reach the Systems Manager service on port 443. [[ssm-trouble ssm-prereq]]",
        "A full disk or no free memory can stop the agent too. [[ssm-trouble]]",
        "The serial console is off by default. An admin can switch it on for the account at any time. But to log in you need a Linux user with a password, and that password must be set before the emergency. In emergency mode, Amazon Linux wants the password of root, and Ubuntu lets you in when you press Enter. [[ec2-serial-access n-sulogin f-utilch]]"
      ],
      cmds: [
        { c: "aws ssm start-session --target INSTANCE_ID", m: "Opens a shell without SSH. Your computer needs the AWS CLI and the Session Manager plugin. Or use Connect in the EC2 console. [[t-startsess]]" },
        { c: "sudo systemctl status amazon-ssm-agent", m: "Is the agent running? On Ubuntu the agent is normally a snap package, and its service is called `snap.amazon-ssm-agent.amazon-ssm-agent.service`. [[ssm-trouble y-ssmagentpre]]" },
        { c: "ssh -v -i key.pem ec2-user@HOST", m: "Shows every step of the SSH login, and where it stops. [[ec2-connecting m-ssh]]" }
      ],
      next: [
        { q: "How does Session Manager work without an open port?", a: "The agent on the instance opens a connection from the inside to Systems Manager, on port 443. Your session uses this connection. So no incoming rule is needed, but the way out must be open. [[ssm-sm ssm-prereq]]" }
      ],
      deep: [
        "**Why do many companies prefer it to SSH?** There are no keys to lose and no open port. IAM decides who may connect, and the sessions can be logged. [[ssm-sm]]",
        "**The serial console wants a password, but no user has one. What can you do?** The runbook `AWSSupport-ResetLinuxUserPassword` sets one. It stops the instance, attaches its root volume to a temporary instance, sets the password, and puts the volume back. [[n-ssmpw]]",
        "**And on Oracle Cloud (OCI)?** The ideas are the same, with other names. Traffic rules sit in security lists, which apply to every network card in a subnet, and in network security groups (NSGs), which apply only to the cards you put in them; a packet is allowed if any of them allows it. The default security list has no rule for ping, so a ping that fails proves little until you add one (ICMP type 8). When the network or the boot is broken, an instance console connection gives you the serial console, for example from Cloud Shell. [[oci-rules oci-console]]"
      ],
      q: "You can't use SSH to reach an instance. What other ways in do you have, and what does each one need?",
      a: "I have three other ways, and I choose by what is broken. If only port 22 is closed or the key is lost, Session Manager is my first choice. It needs the Systems Manager agent on the instance, an IAM role, and a way out on port 443, but no open port and no key. If I have no key file but port 22 is open, EC2 Instance Connect works: AWS puts a temporary public key on the instance for 60 seconds. If the network or the boot itself is broken, both are useless. Then I use the EC2 serial console, which works like a screen and keyboard on the machine. One thing must be prepared before: a Linux user with a password. The console is also off by default, but an admin can switch it on for the account at any time. If nothing works, I attach the root volume to a helper instance. I have set up an EC2 instance myself, but I have not needed the serial console in an emergency yet. So for a customer I would check these points before there is a problem.",
      basis: "bridge", s: "ssm-prereq ec2-eic-methods ec2-serial ec2-serial-access" },

    { id: "pubkey", group: "ec2", imp: "more", title: "\"Permission denied (publickey)\" and a lost key",
      terms: ["ssh-permission-denied", "ssh-key", "authorized-keys", "session-manager", "ec2-instance-connect", "rescue-instance"],
      why: "More important: SSH that does not answer is named in 5 of 16 AWS support interview reports, and AWS has its own support runbooks for SSH, lost keys and password resets. The order matters in the answer: a way without a stop comes first.",
      what: "This message means that you reached the SSH server, but it did not accept your key. SSH uses a pair: the private key stays with you, and the public key is in the file `~/.ssh/authorized_keys` on the server. [[ec2-connecting m-sshd]]",
      short: "First a way without a stop: Session Manager opens a shell without any key, if the agent and a role are there, and the customer adds a new public key to `authorized_keys`. EC2 Instance Connect is the second way. If neither works, the runbook `AWSSupport-ResetAccess` makes a new key, or I attach the root volume to a helper instance and add the key there. Both need a stop, so I warn the customer.",
      points: ["Look for a way without a stop first: Session Manager opens a shell without any key.", "In that shell, the customer adds a new public key to `authorized_keys`.", "EC2 Instance Connect is the second way, if it is installed and port 22 is open.", "If neither works, use the runbook `AWSSupport-ResetAccess`, or attach the root volume to a helper instance and add the key there.", "Before any stop, warn the customer: instance store data is lost, and the public IP can change."],
      breaks: [
        "Wrong user name. Amazon Linux uses `ec2-user`, Ubuntu uses `ubuntu`, Debian uses `admin`. [[ec2-connecting]]",
        "Wrong private key, or its file is open to other users. `chmod 400 key.pem` fixes the second one. [[ec2-connecting]]",
        "Wrong rights on the server. The home folder, `.ssh` and `authorized_keys` must belong to the user, and nobody else may write to them. A safe repair is 700 for the two folders and 600 for the file. [[m-sshd ec2-connecting]]",
        "The private key is lost. Then you add a new public key through another way in. [[kc-key]]",
        "An old DSA key no longer works. OpenSSH 10.0 (April 2025) dropped DSA keys and uses a post-quantum key exchange by default (a way to agree on the session key that a future quantum computer can't break). Since 10.1 (October 2025), the client warns when the server can't do that; the fix is a newer OpenSSH on the server. Ubuntu 26.04 has OpenSSH 10.2. [[u-sshrel u-rel2604]]"
      ],
      cmds: [
        { c: "ssh -v -i key.pem USER@HOST", m: "Shows which key is offered and what the server answers. [[m-ssh ec2-connecting]]" },
        { c: "ssh-keygen -y -f key.pem", m: "Prints the public key of your private key. Compare it with the line on the server. [[t-keygen]]" },
        { c: "ls -ld ~ ~/.ssh ~/.ssh/authorized_keys", m: "On the server: owner and rights of the three places. [[t-ls]]" },
        { c: "sudo journalctl -u sshd -n 20", m: "On the server: the reason for the refusal. On Ubuntu the service is called `ssh`. [[m-journalctl v-sshunit]]" }
      ],
      next: [
        { q: "How does a login with a key work?", a: "The server has your public key, in `~/.ssh/authorized_keys`. Your computer signs data with the private key, and the server checks the signature with the public key. The private key never leaves your computer. [[m-ssh m-sshd]]" }
      ],
      deep: [
        "**SSH warns: `REMOTE HOST IDENTIFICATION HAS CHANGED`. What do you do?** The server shows another host key than last time. Often it is simply a new instance with the same address. But it can be an attack, so first ask if the server was replaced. Then remove the old entry with `ssh-keygen -R HOST`. [[m-ssh t-keygen]]",
        "**The key and the rights are right, but the server still says no. What do you check?** First the log: `journalctl -u sshd` names the reason. Then `sudo sshd -T | grep -i authorizedkeysfile`: it shows in which file the server really looks for keys. If the setting stands twice, the first line counts. [[m-sshd f-sshdconf]]"
      ],
      q: "A customer has lost the private key of a running instance. How do you get them back in?",
      a: "First I look for a way without a stop. If the instance has the Systems Manager agent and a role, Session Manager opens a shell without any key. Then the customer adds a new public key to authorized_keys, and it is done. EC2 Instance Connect is the second way, if it is installed and port 22 is open. If neither works, there is an AWS runbook, a ready-made script, called AWSSupport-ResetAccess. It makes a new key, but it stops the instance. The manual way is to attach the root volume to a helper instance in the same Availability Zone, add the new public key, and attach the volume again with the same device name. Before any stop I warn the customer: data on instance store disks is lost, and the public IP can change. I have not done this recovery at work. But I helped users with sign-in and access at Volvo Cars, and I would treat this customer the same way: the safest option first, and a clear warning before any downtime.",
      basis: "work", s: "kc-key ssm-runbook-reset ec2-connecting" },

    { id: "userdata", group: "ec2", imp: "more", title: "User data and cloud-init",
      terms: ["user-data", "cloud-init", "shebang", "instance-profile", "nat-gateway"],
      why: "More important: a user data script can fail while the instance still shows as running, so the customer sees a healthy server without the app. AWS's CloudFormation troubleshooting page sends you to the same cloud-init logs, and the answer joins three skills: reading a log, checking the network and checking permissions.",
      what: "User data is a script that you give an EC2 instance at launch. cloud-init, a program in the image, runs it as root, by default only at the first boot. [[ec2-userdata]]",
      short: "I log in and read what cloud-init did: `cloud-init status --long`, and then `/var/log/cloud-init-output.log`, because \"done\" doesn't prove that every command worked. I look for the first error: a missing first line, a command that waited for a yes, no way to the internet, or an AWS command without a role. By default the script runs only at the first boot, so after a fix I launch a new instance.",
      points: ["`cloud-init status --long` tells you if it finished, but `done` doesn't prove that every command worked.", "Read `/var/log/cloud-init-output.log` and find the first error.", "Usual reasons in the script: the first line is missing, or a command waited for a yes.", "Usual reasons around it: the subnet has no way to the internet, or an AWS command had no role.", "By default, user data runs only at the first boot, so launch a new instance after the fix."],
      breaks: [
        "The script fails in the middle, and the instance still shows as running. The reason is in `/var/log/cloud-init-output.log`. [[ec2-userdata]]",
        "The first line, `#!/bin/bash`, is missing. [[ec2-userdata]]",
        "You stop the instance, change the script and start it again. Nothing happens, because it ran already. [[ec2-userdata kc-userdata]]",
        "A command waits for an answer. Nobody can type one, so use options such as `-y`. [[ec2-userdata]]",
        "An AWS command in the script has no permission, because the instance has no role. [[ec2-userdata]]"
      ],
      cmds: [
        { c: "cloud-init status --long", m: "`done` means that cloud-init finished. It does not prove that every command in your script worked. With `error`, the details show what failed. [[s-cloudinit s-cloudfail]]" },
        { c: "sudo tail -n 100 /var/log/cloud-init-output.log", m: "The output of your script. Find the first error. [[ec2-userdata s-cloudinit]]" },
        { c: "sudo less /var/log/cloud-init.log", m: "What cloud-init did itself, step by step. [[s-cloudinit]]" }
      ],
      next: [
        { q: "Can the script run at every start, and not only the first time?", a: "Yes, but you must set it up. AWS shows a file with two parts, where cloud-init gets the setting `[scripts-user, always]`. For something that must always run, a systemd service is clearer. [[kc-userdata]]" }
      ],
      deep: [
        "**Can you put a password into user data?** No. It is not protected: every program on the instance can read it. Give the instance a role, and let the script read the secret from Secrets Manager. [[n-ec2meta]]"
      ],
      q: "You launch an instance with a user data script, but the app is not installed. What do you check?",
      a: "I log in and check cloud-init, because it runs the script. Cloud-init status with the long option tells me if it finished or if there was an error. But even if it says done, a command in the middle of my script can have failed. So I also read cloud-init-output.log, which has the output of my script, and I look for the first error. The usual reasons are: the first line with the shell is missing, a command waited for a yes, a package could not be downloaded because the subnet has no way to the internet, or an AWS command had no role. If I stopped the instance, changed the script and started it again, that is the reason, because user data runs only at the first boot. After the fix I launch a new instance instead of repairing the old one. Then I know that the script works from start to end. I set up an EC2 GPU instance with drivers and several containers, so I know that such a setup has many steps. So I would let the script stop at the first error.",
      basis: "work", s: "ec2-userdata s-cloudinit kc-userdata" },

    { id: "imds", group: "ec2", imp: "less", title: "Instance metadata (IMDSv2)",
      why: "Less important: a junior DevOps interview (2025) asked what an IAM role is and how you use one, and this service is how a server gets the role's keys. The hop limit is one level deeper, so learn the role first.",
      what: "Every instance can ask a small local web address, `169.254.169.254`, for facts about itself and for the temporary keys of its IAM role. Version 2 (IMDSv2) wants a token first. [[ec2-imds y-iamroles]]",
      short: "Both ask the instance metadata service for the temporary keys of the IAM role, and with version 2 they need a token first. The answer to that token request may cross only a limited number of network hops, and a container on a Docker network adds one. So with a limit of 1, the request just times out. I'd set the hop limit to 2, or give the container its own role.",
      points: ["Both ask the instance metadata service for the temporary keys of the IAM role.", "Version 2 wants a token first, and the answer may cross only a limited number of network hops.", "A container on a Docker network adds one hop, so with a limit of 1 the request times out.", "Set the hop limit to 2, or give the container its own role.", "Run the same token request on the host and in the container to compare."],
      ex: { label: "First the token, then the question", code: "TOKEN=$(curl -s -X PUT http://169.254.169.254/latest/api/token \\\n  -H \"X-aws-ec2-metadata-token-ttl-seconds: 300\")\ncurl -s -H \"X-aws-ec2-metadata-token: $TOKEN\" \\\n  http://169.254.169.254/latest/meta-data/instance-id",
        note: "The token is valid for 300 seconds here. [[ec2-imds]]" },
      breaks: [
        "An old script asks without a token and gets `401`. [[ec2-imds]]",
        "It works on the host, but not in a container. The answer may cross only a small number of network hops, and a container adds one. Set the hop limit to 2. [[ec2-imds-new ec2-imds-access]]",
        "The instance has no IAM role, so there are no keys to get. [[y-iamroles]]"
      ],
      cmds: [
        { c: "aws ec2 modify-instance-metadata-options --instance-id ID --http-put-response-hop-limit 2", m: "Lets containers on this instance reach the service. [[v-modmeta ec2-imds-options]]" },
        { c: "aws sts get-caller-identity", m: "Which user or role the AWS commands on this server use. [[t-sts]]" }
      ],
      next: [
        { q: "Why is version 2 safer?", a: "In version 1, one simple GET request was enough. Version 2 needs a token first, from a PUT request. An attacker who can only trick your app into opening a URL can't normally do this. [[ec2-imds n-ssrf]]" }
      ],
      q: "An app on EC2 gets its AWS keys without a problem, but in a container on the same instance it fails. Why?",
      a: "Both ask the instance metadata service for the temporary keys of the IAM role. With version 2, the program first asks for a token with a PUT request. The answer to this request may cross only a limited number of network hops. From the host it is one hop. From a container on a Docker network there is one more hop, so with a limit of 1 the answer never arrives, and the request just times out. The fix is to set the hop limit of the instance to 2, or to give the container its own role, for example with ECS tasks. On Amazon Linux 2023 the image already uses 2, so this often comes up on other images. To be sure, I run the same token request on the host and in the container and compare. I set up an EC2 GPU instance with several containers for an internal image service, and in such a setup this is one of the first things to check when a container gets no AWS access.",
      basis: "work", s: "ec2-imds-new ec2-imds-options al-imds ec2-imds-access" },

    { id: "distros", group: "ec2", imp: "more", title: "Amazon Linux or Ubuntu: what matters",
      terms: ["systemd", "package-manager", "ssh-permission-denied", "selinux", "apparmor", "journald"],
      why: "More important: a Canonical applicant (posted in 2025) had to repair a faulty Ubuntu server on AWS, and 13 of 32 saved postings name Linux. Amazon Linux 2 reached its end of support in June 2026, so customers who move to 2023 meet these differences.",
      what: "Both use the Linux kernel and systemd, so most commands are the same. The differences that cause support cases are the names, the package tools and the default settings.",
      short: "Most commands are the same, because both use systemd. The differences that cause trouble are names and defaults: the login user is `ec2-user` or `ubuntu`, the package tool `dnf` or `apt`, the SSH service `sshd` or `ssh`, and the security layer SELinux or AppArmor. Amazon Linux 2023 also has no cron and no `/var/log/messages` by default. So I first ask for `cat /etc/os-release`.",
      points: ["Both use systemd, so `systemctl` and `journalctl` work on both.", "The login user is `ec2-user` on Amazon Linux and `ubuntu` on Ubuntu, so a wrong name gives a publickey error.", "The package tools are `dnf` and `apt`, and the SSH service is `sshd` or `ssh`.", "The extra security layer is SELinux on Amazon Linux and AppArmor on Ubuntu.", "Amazon Linux 2023 has no cron and no `/var/log/messages` by default, so ask for `cat /etc/os-release` first."],
      table: { head: ["What", "Amazon Linux 2023", "Ubuntu 24.04 and 26.04"], rows: [
        ["Login user", "`ec2-user` [[ec2-connecting]]", "`ubuntu` [[ec2-connecting]]"],
        ["Packages", "`dnf` and `rpm` [[al-pkg]]", "`apt` and `dpkg` [[u-pkg]]"],
        ["Updates", "Locked to one release. You choose when to move [[al-determ]]", "Security updates every day by default [[u-unattended]]"],
        ["System log", "`journalctl` only [[al-journald]]", "`journalctl`, and text files in `/var/log` [[w-ubman26]]"],
        ["Cron", "Not installed by default [[al-crontimers]]", "Installed [[w-ubman26]]"],
        ["Extra security", "SELinux, permissive [[al-selinux]]", "AppArmor, on [[u-apparmor]]"],
        ["SSH service", "`sshd`", "`ssh` [[v-sshunit]]"],
        ["`/bin/sh`", "`bash`. Check with `ls -l /bin/sh` [[w-alimage]]", "`dash`, not bash [[z-ubsh]]"],
        ["`sudo`", "The original sudo [[w-alami]]", "24.04: the original sudo. 26.04: sudo-rs, a rewrite in Rust (the original is `sudo.ws`) [[u-rel2604 u-sudors]]"],
        ["Core commands such as `ls`", "GNU coreutils [[w-alami]]", "24.04: GNU coreutils. 26.04: Rust coreutils, but `cp`, `mv` and `rm` are still GNU, and `gnuls` runs the GNU `ls` [[u-rel2604]]"],
        ["Time sync", "chrony [[w-alami]]", "24.04: systemd-timesyncd. 26.04: chrony with NTS (Network Time Security), on new installs [[u-rel2604]]"],
        ["Journal after a reboot", "Kept if `/var/log/journal` exists (systemd older than 259) [[w-alami sd-259]]", "24.04: the same. 26.04: kept by default (systemd 259) [[sd-259 u-rel2604]]"],
        ["Tool that builds the initramfs (the boot image)", "dracut [[w-alami]]", "24.04: initramfs-tools. 26.04: dracut [[u-rel2604]]"]
      ] },
      breaks: [
        "Amazon Linux 2 reached its end of support on June 30, 2026. Customers who move to 2023 miss `crontab` and `/var/log/messages`. [[al2-faq al-crontimers al-journald]]",
        "On Amazon Linux 2023, `dnf upgrade` says `Nothing to do`, because the version is locked. Use `sudo dnf check-release-update`. [[al-determ-usage al-determ]]",
        "On Ubuntu 24.04 and later, an automatic update can restart services. [[u-rel2404]]",
        "Amazon Linux 2027 has been a preview since September 3, 2026, with no release date as of December 2026, so it is not for production yet. SELinux blocks by default there. [[al27-compare al27-news]]"
      ],
      cmds: [
        { c: "cat /etc/os-release", m: "Which Linux and which version. Always the first question. [[t-cat al-osrel]]" },
        { c: "sudo dnf check-release-update", m: "Is there a newer Amazon Linux 2023 release? [[al-determ]]" },
        { c: "apt list --upgradeable", m: "Which updates are waiting on Ubuntu. [[t-apt]]" }
      ],
      next: [
        { q: "A customer moved from Amazon Linux 2 to 2023, and their nightly job no longer runs. `crontab` is not found. What do you tell them?", a: "Amazon Linux 2023 does not install cron by default; AWS suggests systemd timers instead. The quick fix is `sudo dnf install cronie` and `sudo systemctl enable --now crond`, and the old crontab works again. For new jobs, use a systemd timer, as the AWS guide suggests. [[al-crontimers m-crontab5]]" },
        { q: "A script runs fine on Amazon Linux, but on Ubuntu it fails with a syntax error or a `not found` error. Why?", a: "Look at its first line. If it says `#!/bin/sh`, Ubuntu runs it with dash, a small shell without bash features such as arrays or the test in double square brackets. On Amazon Linux 2023, `/bin/sh` leads to bash, so the same script works there. `readlink -f /bin/sh` shows which shell a server really uses. Change the first line to `#!/bin/bash`, or remove the bash features. [[z-ubsh w-alimage]]" },
        { q: "A command is missing. How do you find the package that brings it, on each system?", a: "On Amazon Linux, `dnf provides /usr/bin/NAME` searches all packages, installed or not. On Ubuntu, `dpkg -S` searches only installed packages, so for a missing command use `apt-file search /usr/bin/NAME`, after `sudo apt install apt-file` and `sudo apt update`. For a file that is already there, `dpkg -S /path/file` on Ubuntu and `rpm -qf /path/file` on Amazon Linux name the package that owns it. Package names often differ between the two, so search instead of guessing. [[s-dnf u-aptfile u-dpkg m-rpm]]" }
      ],
      q: "Which differences between Amazon Linux and Ubuntu matter when you support a customer?",
      a: "The basics are the same. Both use systemd, so systemctl and journalctl work on both. A few differences cause most of the trouble. The login user is ec2-user on Amazon Linux and ubuntu on Ubuntu, so the wrong name gives a publickey error. The package tools are dnf and apt, and some packages have other names. The SSH service is called sshd on one and ssh on the other. The extra security layer is SELinux on Amazon Linux and AppArmor on Ubuntu. And Amazon Linux 2023 has no cron and no /var/log/messages by default. That surprises people who come from Amazon Linux 2, which has been out of support since June 2026. So the first thing I ask a customer for is the output of cat /etc/os-release. I use Docker every day, and there it is the same question: the base image decides which tools and names I have.",
      basis: "work", s: "ec2-connecting al-pkg al-selinux al-crontimers al-journald al2-faq u-apparmor" },

    // ------------------------------------------------------------ containers
    { id: "container", group: "box", imp: "more", title: "What a container really is",
      terms: ["linux-namespace", "cgroup", "kernel", "hypervisor", "container-image", "docker-volume"],
      why: "More important: an undated question page for Amazon's Cloud Support Engineer II asks how containers compare with virtual machines and how the kernel keeps them apart. A New Relic support report (2025), read only as a search snippet, asks what Docker does, and 8 of 32 saved postings name Docker or containers.",
      what: "A container is a normal Linux process that the kernel keeps apart from the others. Namespaces limit what it can see (processes, network, files), and cgroups limit how much memory and CPU it can use. [[m-namespaces m-cgroups d-overview]]",
      short: "A virtual machine is a whole computer in software, with its own operating system and kernel. A container is much lighter: it's a normal process on the host with two kinds of limits. Namespaces are like walls, so it sees only its own files, network and process list, and cgroups are like a budget for memory and CPU. It shares the host's kernel, which is why it starts fast.",
      points: ["A virtual machine has its own operating system and kernel, and a container is a normal process that shares the host's kernel.", "Namespaces are like walls: the process sees only its own files, network and process list.", "Cgroups are like a budget for memory and CPU.", "Because the kernel is shared, a container starts fast, but an image for one CPU type does not run on another.", "It lives only as long as its main process, and files inside it are lost when it is removed, unless they are on a volume."],
      breaks: [
        "The container uses the kernel of the host. An image for another CPU type fails with `exec format error`. [[d-multiplat m-execve]]",
        "By default a container has no memory limit. One container can use up the memory of the whole host. [[d-resource]]",
        "`localhost` inside a container is the container itself, not the host, because it has its own network. [[m-namespaces d-network]]"
      ],
      cmds: [
        { c: "docker stats --no-stream", m: "CPU and memory of each container, next to its limit. [[d-stats]]" },
        { c: "docker inspect NAME", m: "All settings: limits, network, folders from the host, last state. [[d-inspect]]" },
        { c: "ps aux", m: "On the host you see the processes of the containers too, because they are normal processes. [[m-ps d-container]]" }
      ],
      next: [
        { q: "Is a container as well separated as a virtual machine?", a: "No. All containers share the kernel of the host. So don't run the app as root, don't use `--privileged`, and keep the host updated. [[n-dockersec d-container]]" },
        { q: "Why is it special to be PID 1 in a container?", a: "When PID 1 ends, the kernel ends every other process in the container. It also gets only the signals that it has a handler for. So an app that has no handler for SIGTERM is killed after the waiting time: 10 seconds by default on Linux. [[x-pidns d-stop]]" }
      ],
      deep: [
        "**Which namespaces are there?** The important ones: PID (its own process list), network (its own addresses and ports), mount (its own files), user, and UTS (its own host name). [[m-namespaces]]",
        "**How do you see if you are in a container, in a virtual machine or on real hardware?** `systemd-detect-virt` prints `docker` in a Docker container, `amazon` on a Nitro instance, and `none` on real hardware. `hostnamectl` shows the same in the line Virtualization. [[n-detectvirt n-hostnamectl]]"
      ],
      q: "Explain what a container is to a customer who knows only virtual machines.",
      a: "A virtual machine is like a whole computer in software. It has its own operating system with its own kernel. A container is much lighter. It is a normal process on the host, with two kinds of limits. Namespaces are like walls: the process sees only its own files, its own network and its own process list. Cgroups are like a budget: how much memory and CPU it may use. All containers on one host share the same kernel. That is why they start fast, and also why an image for one CPU type does not run on another. For a customer, two practical points are important. The container lives only as long as its main process. And files written inside it are lost when it is removed, unless they are on a volume. I use Docker every day. At Proptimal, the back end and the front end ran in containers, and at Volvo Cars I worked on a data platform with Spark on Kubernetes.",
      basis: "work", s: "m-namespaces m-cgroups d-container d-storage" },

    { id: "image", group: "box", imp: "more", title: "Image or container",
      why: "More important: a Chainguard support interview (2024), read only as search text, had this question, and 8 of 32 saved postings name Docker or containers. It's one definition, so it's quick to learn. DevOps interviews at IBM (2025) and Siemens (2026) went deeper: see \"Images, layers and the build cache\" and \"A container that stops: read the exit code\".",
      what: "An image is the template: the program and everything it needs, in layers that do not change. A container is a running copy of an image, with a thin layer on top where it can write. [[d-image d-overview d-storagedrv]]",
      short: "An image is the template: the program, its libraries and its files, in layers that don't change. A container is a running copy of it, with a thin layer on top where it can write. One image can start many containers, and removing a container deletes its own layer but not the image. So I never fix only the running container, and data that must survive goes to a volume or a database.",
      points: ["An image is the template: the program, its libraries and its files, in layers that don't change.", "A container is a running copy of an image, with a thin layer on top where it can write.", "One image can start many containers.", "Don't repair only the running container: change the Dockerfile, build a new image and start a new container.", "Data that must survive goes to a volume or a database, because the container's own layer is gone when it is removed."],
      breaks: [
        "You fix something inside a running container. After the next deployment the fix is gone, because the new container starts from the image. [[d-storage]]",
        "You change the Dockerfile but do not build a new image, or you do not replace the old container. The old version keeps running. [[d-image]]",
        "Data is written into the container instead of a volume, and it is lost when the container is removed. [[d-storage]]"
      ],
      cmds: [
        { c: "docker image ls", m: "The images on this machine, with name, tag and size. [[d-storagedrv]]" },
        { c: "docker ps", m: "The running containers, and the image each one uses. [[d-ps]]" },
        { c: "docker system df", m: "How much disk space images, containers and volumes use. [[d-df]]" }
      ],
      q: "What is the difference between an image and a container?",
      a: "An image is the template. It holds the program, its libraries and its files, in layers that do not change. A container is a running copy of that image, with a thin layer on top where it can write. From one image I can start many containers. When I remove a container, its own layer is gone, but the image stays. This has two results for daily work. First, I never repair only the running container. I change the Dockerfile, build a new image and start a new container. Second, data that must survive goes to a volume or a database, not into the container. I worked with this at Proptimal, where the front end and the back end were Docker containers on Render, with Postgres as the database.",
      next: [
        { q: "You fixed a file inside a running container, and after the next deployment the fix is gone. Why?", a: "The new container starts from the image, and the fix was only in the old container. Change the Dockerfile and build a new image instead. [[d-storage d-image]]" },
        { q: "You changed the Dockerfile, but the old version still runs. What did you forget?", a: "To build a new image, or to replace the old container. `docker ps` shows the image that each running container uses. [[d-image d-ps]]" },
        { q: "How do you see how much disk space Docker uses?", a: "`docker system df` shows the space of images, containers and volumes. [[d-df]]" }
      ],
      basis: "work", s: "d-image d-overview d-storage" },

    { id: "exits", group: "box", imp: "more", title: "Why a container exits: ps, logs, exec",
      terms: ["exit-status", "sigkill", "oomkilled", "restart-policy", "dockerfile", "environment-variable"],
      why: "More important: a PwC DevOps interview (2025) asked what you do when a container starts and exits at once, a prep site's list for Amazon cloud support has seven containers of which two stop, and a 2026 prep guide lists exit code 137 among the questions Google SRE candidates reported.",
      what: "A container runs only as long as its main process runs. When this process ends, the container exits, and the exit code tells you how. [[d-run]]",
      short: "Three things in order: `docker ps -a` for the exit code, `docker logs` for the last lines, and `docker inspect` for the settings. The code gives the direction: 0 means the command finished, 1 is an error in the app, 127 means the start command wasn't found, and 137 means it was killed, often for memory. If the logs are empty, I start the image with a shell and run the command by hand.",
      points: ["`docker ps -a` shows the exit code.", "`docker logs` shows the last lines, also after the container stopped.", "`docker inspect` shows the settings and if it was killed for memory.", "The code gives the direction: 0 finished, 1 an error in the app, 127 command not found, 137 killed.", "If the logs are empty, start the same image with a shell and run the start command by hand."],
      table: { head: ["Exit code", "Meaning", "Look at"], rows: [
        ["0", "The command finished normally. Maybe it was never a long-running service", "The start command"],
        ["1 or another small number", "The app stopped with its own error [[d-run]]", "`docker logs`"],
        ["126 or 127", "The command can't be run, or was not found [[d-run]]", "Path, rights and spelling in the start command"],
        ["137", "Killed by signal 9: memory limit, or it did not stop in time [[m-bash d-stop]]", "`OOMKilled`, memory limit"],
        ["143", "Stopped by signal 15, a normal stop [[m-bash d-stop]]", "Who stopped it: a deployment or a health check"]
      ] },
      breaks: [
        "A setting or a password is missing, so the app stops at the start. The reason is in the last log lines. [[d-logs]]",
        "The app writes its log to a file inside the container, so `docker logs` is empty. It shows only the normal output and the error output. [[d-viewlogs]]",
        "A restart policy such as `always` hides the crash: `docker ps` shows `Up`, but the container started only a minute ago. [[d-restart]]"
      ],
      cmds: [
        { c: "docker ps -a", m: "Status and exit code, also for stopped containers. [[d-ps]]" },
        { c: "docker logs --tail 50 NAME", m: "The last output, also after the container stopped. [[d-logs]]" },
        { c: "docker inspect -f \"{{.State.ExitCode}} {{.State.OOMKilled}} {{.RestartCount}}\" NAME", m: "Exit code, killed for memory or not, number of restarts. If the container runs again, the first two start again at 0 and `false`. Then `docker events --since 24h` still shows the old code. [[y-dockerevents w-swagger d-inspect d-restart]]" },
        { c: "docker exec -it NAME sh", m: "A shell inside a running container. [[d-exec]]" },
        { c: "docker run --rm -it --entrypoint sh IMAGE", m: "Starts the image with a shell, to look around when the app stops at once. [[d-runcli]]" }
      ],
      next: [
        { q: "The exit code is 137, but `OOMKilled` is `false`. What was it?", a: "137 is 128 plus 9, so something sent SIGKILL. For example `docker stop` after its waiting time, `docker kill`, or a platform that found the container unhealthy. If the whole host ran out of memory, look in the kernel log of the host. [[d-stop w-swagger m-journalctl]]" }
      ],
      deep: [
        "**The container has no shell. How do you look inside?** Many small images have none. Use `docker logs` and `docker inspect`, copy files out with `docker cp`, or start a second container with tools in the same network: `docker run -it --network container:NAME IMAGE`. [[d-logs d-inspect d-network d-runcli]]"
      ],
      q: "A container exits right after it starts. What do you do?",
      a: "I do three things in order. First, docker ps minus a, to see the exit code. Second, docker logs, to read the last lines. Third, docker inspect, to see the settings and if it was killed for memory. The code tells me the direction. Zero means that the command finished, so maybe the container has no long-running process. One is an error in the app, very often a missing variable or a database that it can't reach. 127 means that the start command was not found, for example a wrong path in the Dockerfile. 137 means that it was killed, often because of the memory limit. If the logs are empty, I start the same image with a shell instead of the app, and I run the start command by hand. Then I see the error directly. I use Docker every day, and at Proptimal the back end and the front end ran as containers on Render, so this order is close to my daily work.",
      basis: "work", s: "d-run d-ps d-logs d-inspect" }
  ]);
})();

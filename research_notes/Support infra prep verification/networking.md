# Networking interview prep: verification of 2026-12-23

Scope: the networking material for cloud support, technical support, DevOps and SRE jobs. Checked and changed in place:

- `site/data/guide/support.js`, only the sections `sup-net`, `sup-netdeep` and `sup-netfirst` (changed)
- `site/data/q/networking.js` (tags), `site/data/q/netdeep.js` (item `nd-60`)
- `site/data/t/netdeep.js` (term `time-wait`); `site/data/t/networking.js` (checked, no change)
- `site/data/interview/network-*.js` (checked, no change)
- `research/25-support-interviews-networking-2026-12-22.md` (an update paragraph under the counts)
- `private/networking-guide/` does not exist on this computer, so nothing was mirrored there. No wrong fact was found that would need mirroring.

## Counts

| What | Count |
|---|---|
| Claims checked against a primary source (AWS docs, RFCs, man pages, Linux source, root-servers.org, IANA) | 92 |
| Claims checked only against the 2026-12-22 fact-check record or by arithmetic | 15 |
| Wrong statements found | 0 |
| Outdated statements fixed | 1 (counts in research note 25) |
| Lines made more exact or more complete | 7 |
| Topics added | 1 (`sup-net`: "DNS at a company that runs DNS", Less important) |
| Tags added | 34: 27 support tags on Networking quiz items, 6 topic tags in `sup-net`, 1 on the new topic |
| Tags changed | 2 (`sup-netfirst` "Why these topics" More to Less; `net-05` devops less to more) |
| Sections given 60-second answers and Key terms | 3 sections, 12 topics: `sup-net` 5, `sup-netdeep` 5, `sup-netfirst` 2. Answers are 149 to 162 words, Key terms lines have 4 or 5 terms |
| "In one minute" callouts rewritten to list the More important points | 3 |

## Which networking claims that matter in interviews are wrong or outdated?

### Takeaway

None of the 92 checked claims is wrong. The fact check of 2026-12-22 (185 problems, all fixed) left the material in good shape. One item I first took for an error, `nd-60` on ENA Express, is right by the dedicated AWS page. Another AWS page still describes the older rule, so the two disagree. The real gaps were missing numbers that interviews like to ask: how long `TIME_WAIT` lasts, how long a "no such name" answer is cached, and how many round trips TLS 1.3 and 1.2 take. These are now in the text. One research note had stale counts.

### Cited Findings

DNS
- A resolver keeps a "no such name" answer for "the minimum of the SOA.MINIMUM field and SOA's TTL". NXDOMAIN is the name error, NODATA a name without records of that type. Values of one to three hours work well, more than a day is a problem [Source](https://www.rfc-editor.org/rfc/rfc2308.html).
- Route 53's default SOA is `1 7200 900 1209600 86400` with an SOA TTL of 900, so a "no such name" answer is cached for 900 seconds, 15 minutes [Source](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/SOA-NSrecords.html).
- On Linux, "The order of the services on the line determines the order in which those services will be queried", so the `hosts:` line decides whether the hosts file or DNS comes first. The man page's own example puts dns first [Source](https://man7.org/linux/man-pages/man5/nsswitch.conf.5.html). The site therefore says "can answer from its hosts file" and no longer says "usually the file first".
- Route 53 VPC Resolver "was previously called Route 53 Resolver", renamed when Route 53 Global Resolver came [Source](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html).
- Route 53 has nine routing policies, among them a new AZ-affinity routing policy. Multivalue answers return up to 8 healthy records [Source](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html).
- AWS recommends a JVM DNS TTL of 5 seconds [Source](https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/jvm-ttl-dns.html).

TCP
- MSL is 2 minutes, `TIME-WAIT` lasts 2 x MSL on the side that closes first, a SYN that matches no connection gets a reset, and the retransmission timer follows RFC 6298 [Source](https://www.rfc-editor.org/rfc/rfc9293.html).
- Linux: `#define TCP_TIMEWAIT_LEN (60*HZ)`, "about 60 seconds" [Source](https://github.com/torvalds/linux/blob/master/include/net/tcp.h).
- Linux defaults: `ip_local_port_range` 32768 to 60999; `tcp_syn_retries` 6 with linear timeouts, last retransmission at 67 seconds and timeout at 131 seconds; `tcp_synack_retries` 5; `tcp_fin_timeout` 60; keepalive after 7200 seconds, then every 75 seconds, 9 probes; `tcp_tw_reuse` 2 (loopback only); `tcp_retries2` 15, about 924.6 seconds [Source](https://docs.kernel.org/networking/ip-sysctl.html).
- A host firewall can refuse: REJECT defaults to `icmp-port-unreachable`, and `tcp-reset` "causes a TCP RST packet to be sent back" [Source](https://man7.org/linux/man-pages/man8/iptables-extensions.8.html).

TLS
- TLS 1.3 full handshake: ClientHello, then the server's flight up to Finished, then the client's Finished with its first application data, so one round trip. Everything after ServerHello is encrypted, there is 0-RTT data, and every key exchange gives forward secrecy [Source](https://www.rfc-editor.org/rfc/rfc8446.html).
- TLS 1.2 full handshake has four flights, and application data starts after the server's Finished, so two round trips [Source](https://www.rfc-editor.org/rfc/rfc5246.html).

MTU, MSS, ICMP, VPN
- Site-to-Site VPN: MTU 1446, MSS 1406, no path MTU discovery, no jumbo frames; a standard tunnel carries up to 1.25 Gbps and 140,000 packets per second, a large one 5 Gbps; ECMP only on a transit gateway; 100 dynamic routes to a virtual private gateway (fixed), 1,000 to a transit gateway [Source](https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html).
- Customer gateway MSS values run from 1406 down to 1366 (IPv4) or 1346 (IPv6 in IPv4); IKEv2 is recommended [Source](https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-best-practice.html).
- Route priority: longest prefix match; the local route wins "even if the propagated routes are more specific"; a static route beats a propagated route with the same prefix; on a virtual private gateway, Direct Connect BGP routes beat static VPN routes, which beat BGP VPN routes, then the shortest AS PATH, then the lowest MED; one tunnel is used, and ECMP needs a transit gateway [Source](https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html).

VPC, subnets, filters
- IPv4 subnets are /16 to /28, IPv6 /44 to /64; AWS reserves 5 addresses (network, .1 router, .2 DNS, .3 future, last) [Source](https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html).
- Quotas: 60 inbound and 60 outbound rules per security group; 5 groups per interface, up to 16; network ACLs 20 rules each way, up to 40; 500 static routes per table (up to 1,000) and 100 propagated; 5 NAT gateways per zone; 1,024 packets per second per interface to the .2 resolver [Source](https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html).
- Network ACLs: rules run from the lowest number, `*` denies the rest; AWS still writes that many Linux kernels use 32768 to 61000, ELB, NAT gateway and Lambda use 1024 to 65535, Windows 49152 to 65535, and recommends opening 1024 to 65535 [Source](https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html).
- Security group tracking: established TCP times out after 432,000 seconds, 350 on Nitro v6; a rule change keeps tracked connections; security groups do not filter traffic to the VPC Resolver [Source](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html).
- NAT gateway: TCP, UDP and ICMP; 5 to 100 Gbps; 55,000 connections per address to each destination, up to 8 addresses; no security groups; ports 1024 to 65535; MTU 8500 with PMTUD and MSS clamping; not usable through peering or a virtual private gateway [Source](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html).
- NAT gateway idle connections end after 350 seconds with an RST; no IPsec, use NAT-T; it does not answer ping itself [Source](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html).
- Peering: not transitive, no edge-to-edge routing, no overlapping ranges, routes on both sides, MTU 9001 in a Region and 8500 between Regions [Source](https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html).
- Transit gateway: MTU 8500 (VPN 1500), up to 100 Gbps per VPC attachment per zone, 5,000 attachments, 10,000 routes, PMTUD only for traffic that enters through VPC and Connect attachments [Source](https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-quotas.html).

Load balancers, bandwidth, other
- ALB: 502 for a reset or a bad reply from the target or a keep-alive shorter than the idle timeout; 503 for no registered targets; 504 for no connection within 10 seconds or no answer within the idle timeout; 460 and 463; the two 5XX metrics [Source](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html).
- One flow gets 5 Gbps outside a cluster placement group and 10 Gbps inside one; through an internet gateway, 5 Gbps below 32 vCPUs [Source](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html).
- ENA Express raises one flow "from 5 Gbps up to 25 Gbps within the same Region", in one zone or across zones (not across zones in Sao Paulo, Bahrain and UAE), and both instances must have it on [Source](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ena-express.html).
- Lambda's timeout is 3 seconds by default and 1,800 seconds at most [Source](https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html).
- Accounts created from November 2025 get the same zone mapping in the oldest Regions [Source](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-availability-zones.html).

DNS at a DNS company (new topic)
- DNSSEC signs record sets, the DS record in the parent holds a hash of the child's key, a resolver needs a trust anchor, a failed check is answered with RCODE 2 (SERVFAIL), and DNSSEC "does not provide confidentiality" [Source](https://www.rfc-editor.org/rfc/rfc4033.html).
- Anycast offers one address in many places, "the routing system decides which node is used", and long flows can fail when the topology changes [Source](https://www.rfc-editor.org/rfc/rfc4786.html).
- NOTIFY tells secondaries that a zone changed; they then compare the SOA serial; without it they wait for the refresh time [Source](https://www.rfc-editor.org/rfc/rfc1996.html). IXFR "transfers only the changed portion(s) of a zone" [Source](https://www.rfc-editor.org/rfc/rfc1995.html); AXFR transfers "the contents of a zone" [Source](https://www.rfc-editor.org/rfc/rfc5936.html).
- 13 root server names, 12 operators, Verisign runs A and J, 2,060 instances on 2026-12-23 [Source](https://root-servers.org/). Verisign manages .com [Source](https://www.iana.org/domains/root/db/com.html).

Conflicts between sources
- The EC2 bandwidth page still says "Configure ENA Express for eligible instances within the same Availability Zone" [Source](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html), while the ENA Express page allows traffic across zones in one Region [Source](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ena-express.html). The site follows the dedicated page.
- AWS writes 32768 to 61000 for Linux, the kernel documents 32768 to 60999. The site quotes AWS and tells readers to open 1024 to 65535, so nothing breaks.

### Inferences

- The material is safe to study as it stands. The value of this pass was in adding the numbers that follow-up questions go after, not in correcting errors.
- The two AWS pages on ENA Express should be watched. If an interviewer cites the older rule, the answer is "both instances need it on; AWS now documents it across zones too, except in three Regions".

### Gaps

- The 15 claims in the second row of the counts were not reopened today: nginx keepalive 75 seconds and body limit 1 MB, Auto Scaling and ECS grace periods, deregistration delay 300 seconds, Route 53 health check timing, fail open and certificate handling, ALB fail open, DHCP renewal at half the lease, fast retransmit after three duplicate ACKs, the window arithmetic, port 25 blocked by default, ping 1472 plus 28. The 2026-12-22 record lists them as checked.
- The interview guide's 377 sources were not all reopened. I checked the claims in it that touch the focus list above.

## Fact fixes

No claim was wrong. These are the outdated count and the seven lines that became more exact.

| File and item | Old claim | New claim | Primary source |
|---|---|---|---|
| `research/25-...md`, counts paragraph | "33 quiz questions and 27 term cards in the topic Networking in depth" | Kept as history, with an update: 83 questions and 46 terms in Networking in depth, 27 questions and 86 terms in Networking, all 27 tagged for support | Counted from the site data on 2026-12-23 |
| `q/netdeep.js` `nd-60` (explanation) | "ENA Express, an option of some instance types, can raise the limit to 25 Gbps" | Adds: it must be turned on at both ends, and works inside one Region | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ena-express.html |
| `support.js` `sup-net`, step DNS | "The browser and operating system check their caches" | Adds the hosts file, and that the `hosts:` line of `/etc/nsswitch.conf` sets whether the file or DNS comes first | https://man7.org/linux/man-pages/man5/nsswitch.conf.5.html |
| `support.js` `sup-net`, step TLS | No round-trip count | "TLS 1.3 does this in one round trip, TLS 1.2 in two" | https://www.rfc-editor.org/rfc/rfc8446.html , https://www.rfc-editor.org/rfc/rfc5246.html |
| `support.js` `sup-net`, row "Connection refused" | "Nothing listens on the port" | Adds: or the service listens only on 127.0.0.1, or a host firewall rejects | https://www.rfc-editor.org/rfc/rfc9293.html , https://man7.org/linux/man-pages/man8/iptables-extensions.8.html |
| `support.js` `sup-netdeep`, Connections and TLS | "`TIME_WAIT`: a normal, short wait after closing" | On the side that closed first; Linux 60 seconds; the standard 2 x MSL, 4 minutes | https://www.rfc-editor.org/rfc/rfc9293.html , https://github.com/torvalds/linux/blob/master/include/net/tcp.h |
| `support.js` `sup-netdeep`, DNS answers | "Resolvers also cache 'does not exist'" | For the lower of the SOA TTL and the SOA minimum; 15 minutes with Route 53 defaults | https://www.rfc-editor.org/rfc/rfc2308.html , https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/SOA-NSrecords.html |
| `t/netdeep.js` `time-wait` (more) | "It makes sure that late packets do not end up in a new connection" | Adds: the last ACK can be sent again; 2 x 2 minutes in the standard, 60 seconds on Linux; a client that closed first cannot reuse that port for the same server meanwhile | https://www.rfc-editor.org/rfc/rfc9293.html , https://github.com/torvalds/linux/blob/master/include/net/tcp.h |

Searches for the old words: "ENA Express" appears only in `nd-60` (site/data, research, no private folder). No other file in the family states a `TIME_WAIT` length or a negative-cache length, so nothing else needed a change. Nothing was found in bi, se, design, analyst, pm, solutions or data-ai files.

## What do cloud support, technical support, DevOps and SRE interviews ask about networking, what is missing, and what is tagged More important without evidence?

### Takeaway

The same core comes up for every role type: TCP (the handshake, refused against timeout), DNS (lookup, caching, reading `dig`), the way from an address to a page, HTTP status codes, TLS certificates, and the tools. AWS support adds the VPC (subnets, routes, security groups, NAT). SRE loops go deeper on TCP states such as `TIME_WAIT` and on the full request path. DNS companies ask about zone transfers and DNSSEC. The site covered all of this except the DNS-company depth, which is now a Less important topic. The More important tags match the evidence. Two tags were changed, and the 27 Networking quiz items had no support tags at all.

### Cited Findings

- AWS support, 20 reports and 24 AWS postings, counted on 2026-12-22: TCP/IP 13 and 16, DNS 12 and 16, OSI 10 and 12, HTTP 8 and 12, ports 8 and 0, TLS 7 and 3, the way to a website 7 and 0, DHCP 7 and 3, tools 7 and 9, subnets 5 and 3, routing 5 and 13, NAT 4 and 3, VPN 3 and 2, firewalls 2 and 9, load balancers 2 and 1 ([research note 25](../../research/25-support-interviews-networking-2026-12-22.md), table in `sup-netfirst`).
- Search text of AWS cloud support reviews names the OSI layers and TCP against UDP in a first technical hour, subnetting an address, the DNS process, DHCP in detail, troubleshooting a DNS server, a slow site and an SSH failure, and one loop with a networking round and an operating systems round [Source](https://www.glassdoor.com/Interview/Amazon-Web-Services-Interview-E7470741-RVW81630048.htm), [Source](https://static.glassdoor.ca/Interview/Amazon-Web-Services-Cloud-Support-Associate-Interview-Questions-EI_IE7470741.0,19_KO20,43.htm). These overlap with the 20 reports above, so they are not added to the count. The snippets could not all be tied to one review page.
- Support jobs elsewhere: networking in 11 of 15 accounts ([research note 29](../../research/29-support-interview-experiences-2026-12-22.md)). Seven short reviews seen today as search text: DNS in 6 (Fastly, Sectigo with record types and PTR, Airwallex with DNS troubleshooting and an SSL certificate on Linux, a report with DNS, HTTPS, TCP/IP, SSL and the URL question, one with DNS, HTTPS and TLS, one list with an SSL process and DNS), TLS in 4, TCP/IP in 1, the way to a website in 1 [Source](https://www.glassdoor.com.au/Interview/Fastly-Interview-E814479-RVW50498285.htm), [Source](https://www.glassdoor.com.au/Interview/Sectigo-Interview-E2544320-RVW53247088.htm), [Source](https://static.glassdoor.it/Interview/technical-support-engineer-interview-questions-SRCH_KO0,26_IP940.htm), [Source](https://static.glassdoor.at/Interview/product-support-interview-questions-SRCH_KO0,15_IP212.htm).
- DevOps: networking in 4 of 12 experienced accounts, 5 of 7 early career accounts, and 53% of postings ([research note 30](../../research/30-devops-interview-experiences-2026-12-22.md)). Search text today: "how many subnets a /24 can hold", "Explain CIDR block", and a 2019 report with the three-way handshake [Source](https://static.glassdoor.com.br/Interview/cloud-devops-engineer-interview-questions-SRCH_KO0,21_IP18.htm), [Source](https://static.glassdoor.fr/Interview/infrastructure-en-cloud-interview-questions-SRCH_KO0,23.htm).
- SRE: one Google SRE account read in full: the recruiter offered Linux or networking for the deep round, and the URL question went into DNS resolution and how sockets send packets, plus QUIC [Source](https://www.aced.io/experiences/google-site-reliability-engineer-interview-3f10d4). Six short SRE reviews as search text: "mostly related to TCP, DNS, Microservices", "What is TIME_WAIT for", the handshake and the TCP close, "Networking, security", network and OS "quite deep", load balancers [Source](https://static-pc.glassdoor.fr/Interview/site-reliability-interview-questions-SRCH_KO0,16_IP236.htm), [Source](https://static.glassdoor.de/Interview/sre-interview-questions-SRCH_KO0,3_IP64.htm), [Source](https://static.glassdoor.ch/Interview/sre-interview-questions-SRCH_KO0,3_IP33.htm). A prep guide (not a report) lists the TCP connection at packet level, `TIME_WAIT`, DNS, and SYNs without SYN-ACK [Source](https://prepfully.com/interview-guides/google-site-reliability-engineer).
- DNS company: search text of Verisign reviews: one Software Engineer II interview on a DNS platform went from DNS basics to zone transfers, DNSSEC, key rotation and caching; others asked how DNS and a resolver work [Source](https://www.glassdoor.ie/Interview/Verisign-Interview-E7492-RVW93788374.htm). I could not tie each snippet to one review page.
- Prep guides that were read but not counted as evidence: PracHub lists DNS caching and SERVFAIL, TCP timeouts and resets, `TIME_WAIT` and port exhaustion, TLS chains and SNI, load balancer health checks and draining, MTU [Source](https://prachub.com/resources/networking-interview-questions-for-sre-and-backend-engineers-dns-tcp-tls-and-load-balancing). A DesignGurus page works out that 28,232 ports and a 60-second `TIME_WAIT` allow about 470 new connections per second to one destination, which matches the kernel defaults above [Source](https://www.designgurus.io/course-play/grokking-devops-and-sre-interviews/doc/tcp-connections-and-ports).

### Inferences

- For the owner's AWS Support Engineer II loop, the order in `sup-netfirst` holds. The new evidence from other employers points the same way, so no More important topic lost its support.
- `TIME_WAIT` is asked mostly in SRE loops. For support it stays Less important as a quiz item (`nd-74`), but its length is now in the More important topic "Connections and TLS", because it is the natural follow-up to `CLOSE_WAIT`.
- For an SRE job at a DNS company, the new Less important topic should be read as More important.

### Gaps

- Glassdoor, Blind and LeetCode refuse automated readers, so all short reviews are search text, and some cannot be tied to one page. Every count here is a minimum.
- No full account of a US Support Engineer II loop exists in public, and no full account of an SRE loop at a DNS company was found.
- DevOps and SRE accounts are few and lean to very large companies.

## Coverage table

Columns: AWS support (reports of 20, AWS postings of 24, from note 25); other support (short reviews of 7 read today; note 29 has networking in 11 of 15 accounts without a topic split); DevOps (search text today, plus note 30); SRE (1 full account and 6 short reviews today, plus 3 Verisign snippets).

| Topic | AWS support | Other support | DevOps | SRE | Site |
|---|---|---|---|---|---|
| TCP handshake, refused or timeout | 13, 16 | 1 | 1 | 3 | Yes. 60-second answers added in `sup-netfirst` and `sup-net` |
| DNS lookup, caching, TTL | 12, 16 | 6 | 0 | 3, and 3 Verisign | Yes. 60-second answer added (`sup-net`) |
| Reading `dig`: NXDOMAIN, NODATA, SERVFAIL | part of DNS | part of DNS | 0 | 1 guide | Yes. 60-second answer added (`sup-netdeep`) |
| Zone transfers, DNSSEC, anycast | 0 | 0 | 0 | 1 Verisign | Added, Less important (`sup-net`) |
| OSI layers as a tool | 10, 12 | 0 | 0 | 0 | Yes. In the `sup-net` Numbers answer |
| HTTP requests and status codes, load balancer 5xx | 8, 12 | 1 | guides only | 0 | Yes. 60-second answer added |
| TLS and certificates | 7, 3 | 4 | 0 | 0 | Yes |
| The way from an address to a page | 7, 0 | 1 | 0 | 1 | Yes. 60-second answer added |
| DHCP | 7, 3 | 0 | 0 | 0 | Yes (`net-37` now More) |
| Tools: traceroute, dig, curl, iperf | 7, 9 | 0 | 0 | 0 | Yes. 60-second answer added |
| Subnets and CIDR math | 5, 3 | 0 | 2 | 0 | Yes. 60-second answer added |
| Routing and switching | 5, 13 | 0 | 0 | 0 | Yes. 60-second answer added (`sup-netdeep`) |
| NAT and NAT gateway | 4, 3 | 0 | 0 | 0 | Yes |
| VPN, IPsec, BGP basics | 3, 2 (BGP 1) | 0 | 0 | 0 | Yes. 60-second answer added |
| Firewalls, security group or network ACL | 2, 9 | 0 | guides only | 0 | Yes. 60-second answer added (`sup-netfirst`) |
| Load balancers: layer 4 or 7, health checks, idle timeouts | 2, 1 | 0 | guides only | 1 | Yes |
| `TIME_WAIT`, port exhaustion | 0 | 0 | 0 | 2 | Yes. Length added |
| MTU and path MTU discovery | 0 | 0 | 0 | 1 guide | Yes. 60-second answer added (`sup-netdeep`). The symptom stays More important as it was tagged before this pass, and AWS documents the VPN packet limits; no report counts it, so this is a judgment |
| Docker and Kubernetes networking | 0 | 0 | note 30: 4 of 12 accounts | 0 | Yes (interview guide `#t-docker`, `#t-k8s`) |
| QUIC and HTTP/3 | 0 | 0 | 0 | 1 | Can skip, as before (`nd-33`, "Leave these") |
| Sockets and system calls behind a request | 0 | 0 | 0 | 1 | No. It belongs to the Linux guide. Left out for support |

## Added topics and tag changes

Added topic
- `sup-net`, "DNS at a company that runs DNS", Less important: authoritative or recursive, zone transfers (SOA serial, NOTIFY, AXFR, IXFR), negative caching, DNSSEC (RRSIG, DNSKEY, DS, SERVFAIL, no encryption), anycast (13 names, more than 2,000 instances). Reason: one Verisign snippet, and SRE at a DNS company is one of the target role types. Sources are listed in the topic itself.

Tags added on topics (`sup-net` had none)

| Topic | Tag | Evidence |
|---|---|---|
| What happens when you open https://www.example.com | More | The way to a website 7 of 20; DNS 12, TCP 13, TLS 7 |
| DNS records | Less | Record types are reference; the interview guide tags `#t-records` Less |
| Connection errors | More | TCP 13 of 20; refused or timeout is the basic diagnosis |
| HTTP status codes | More | HTTP 8 of 20, 12 of 24 postings |
| Numbers (ports, ephemeral ports, ranges, CIDR, OSI) | More | OSI 10 of 20, subnets 5 of 20, ports 8 of 20, 2 DevOps CIDR reports |
| Tools | More | Tools 7 of 20, 9 of 24 postings name traceroute |

Tags added on the 27 Networking quiz items (support role; none had one)

| Tag | Items | Reason |
|---|---|---|
| More (17) | `net-01` resolver order, `net-04` TTL, `net-05` handshake, `net-06` TCP or UDP, `net-07` refused, `net-08` timeout, `net-17` ping works but curl hangs, `net-31` expired certificate, `net-19` name not in certificate, `net-13` 401 or 403, `net-33` what to retry, `net-34` ELB or target 5xx, `net-16` traceroute, `net-36` CIDR and a security group rule, `net-37` 169.254 and DHCP, `net-38` layer 7 path routing, `net-39` security groups are stateful | Each is one of the counted topics above (TCP 13, DNS 12, OSI 10, HTTP 8, TLS 7, DHCP 7, tools 7, subnets 5). `net-39` is a judgment that matches `#t-sgnacl` |
| Less (10) | `net-25` dual-stack AAAA, `net-26` apex alias, `net-27` registrar name servers, `net-28` DNS needs UDP 53, `net-29` SYN arrives and nothing goes back, `net-30` RDP port, `net-32` TLS policy and an old client, `net-21` packet capture tools, `net-35` private address in the logs, `net-40` NAT gateway is outbound only | Narrower AWS cases that no report names |

Tags changed

| Item | Old | New | Reason and evidence |
|---|---|---|---|
| `sup-netfirst` "Why these topics" | More | Less | It explains the order with counts. Nothing in it is asked in an interview |
| `net-05` handshake order, devops role | less | more | Three short SRE and DevOps reviews name the handshake; it is the most counted topic for support too |

Reviewed and left as they are: the 83 `netdeep` items (45 More, 36 Less, 2 Can skip) and the 84 topics of the interview guide. Their tags fit the counts. `nd-12` (the local route beats a more specific propagated route) stays Can skip: AWS confirms the rule, but no report asks it.

## Does every More important topic have a 60-second answer, Key terms and a one-sheet?

### Takeaway

Now yes, for all three sections. Before this pass none of the 13 More important topics in `sup-net`, `sup-netdeep` and `sup-netfirst` had a 60-second answer or a Key terms line, `sup-net` had no tags, and the "In one minute" callouts listed three general points each. The interview guide has a spoken model answer for every topic, but no Key terms.

### Cited Findings

- `sup-net`: 5 answers (the way to a website, refused or timeout, status codes, a /26 in AWS, the tools) and 5 Key terms lines. The callout now has 7 points, one per More important idea.
- `sup-netdeep`: 5 answers (large copies hang over a VPN, a VPN that is up but passes nothing, which route wins, reading `dig`, `CLOSE_WAIT` or `TIME_WAIT`) and 5 Key terms lines. The callout now has 6 points.
- `sup-netfirst`: 2 answers (the TCP handshake; a short question in four parts, on security groups) and 2 Key terms lines. The callout now lists the practice order and the most likely process.
- All 12 answers are 149 to 162 words, about one minute out loud. All define 4 or 5 terms in plain words.
- Interview guide: all 84 topics have a model answer of 113 to 215 words and a tag, but none has the `terms` field that the page shows as "Key terms", and none has the `why` field.

### Inferences

- The three sections can now be reviewed from their callouts alone, and each More important topic can be practiced out loud from the page.
- The interview guide would need `terms` lists to pass the same check. That is more than a fact or tag fix, so it is left as a proposal.

### Gaps

- The answers were not timed by a person. The estimate is 150 words a minute.

## Top 5 topics to study first

1. The TCP handshake, and "refused" against "timeout" (`sup-netfirst`, `sup-net` Connection errors). Most counted: 13 of 20 AWS reports, 16 of 24 postings, and in SRE and DevOps reviews.
2. DNS: the lookup, caching and TTL, and reading `dig` (`sup-net` first topic, `sup-netdeep` DNS answers). 12 of 20 reports, 6 of 7 support reviews, and every SRE source.
3. What happens when you open a website, cut by the OSI layers (`sup-net` first topic and Numbers). It ties the first two together; the way to a website 7 of 20, OSI 10 of 20.
4. HTTP status codes from a load balancer: 401 or 403, 502, 503 or 504, and who sent them (`sup-net` HTTP status codes). 8 of 20 reports, 12 of 24 postings.
5. The VPC path: security group or network ACL, routes and NAT, and subnet math (`sup-net` Numbers, interview guide `#t-path` and `#t-sgnacl`). Firewalls are in 9 of 24 postings, and most VPC cases end here.

## check-data result

`node check-data.js` on 2026-12-23 reports 15 problems, all in `interview devops` (sources that are not used yet), which is another slice's file. None is in my files. Because those problems exist, the checker skips its `picks.js` test. Run by hand without writing, `tools/subject-picks.js` shows that `picks.js` is out of date: my tags change the counts of the subject `net-short` (More 9 to 12, Less 12 to 30), and other slices' edits change other subjects.

## Shared file changes for the coordinator

1. `site/data/picks.js`: after all slices are done, run `node tools/subject-picks.js`, then `node check-data.js`. My tag changes alter the More and Less counts of `net-short`; no question, term or section moved to another subject.
2. Optional, `site/data/subjects.js`, subject `dns`: add a link so the new Less important topic can be found from the DNS page, which shows only interview-guide topics. Add to that entry: `links: [['DNS at a company that runs DNS: zone transfers, DNSSEC, anycast', 'guide.html#sup-net']]`. The checker accepts `guide.html#sup-net` because the section exists.
3. No new subject is needed. The new topic is an `h3` inside `sup-net`, which the subject `net-short` already shows.

## Follow-ups not done

- Interview guide (`site/data/interview/network-topics-*.js`): add a `terms` list of 3 to 6 term ids to each of the 56 More important topics, and a `why` line with the evidence count. Not done because this task allowed only fact and tag fixes there.
- `private/networking-guide/` is not on this computer. On the computer that has it, add the same three numbers if its text lacks them: `TIME_WAIT` 60 seconds on Linux, the negative-cache rule (lower of SOA TTL and minimum, 15 minutes in Route 53), and that ENA Express needs both ends.
- `net-06` (TCP or UDP) stays devops less: only prep guides, no DevOps report, name it.

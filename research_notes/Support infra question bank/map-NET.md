# Map: NET family (networking, web, APIs, sign-in and security), 2026-12-23

Scope: the 61 rows of bank-NET.tsv. Before scores were written first, then the site was filled, then every row was scored again.

## 1. Summary

- Rows scored: 61.
- Before: 25 Covered, 27 Shallow, 9 Missing.
- After: 54 Covered, 3 Shallow, 4 Missing.
- Follow-up chains (`next`): 34 new chains with 99 rows in all.
  - Network guide: 32 existing topics got their first chain (89 rows), and the new topic has 5 more rows.
  - Web guide: `web-headers` got its first chain (3 rows), and `web-cache` and `web-rest` got 1 row each.
  - More important network topics with no chain: 54 before, 19 after. All 19 left are AWS-only topics, which another session owns (vpc, subnet, route, igw, natgw, sgnacl, vpcdns, gwe, ife, peer, s2s, up, elb, tg, 5xx, cf, apigw, lambda, flow).
  - Second pass, asked for by the coordinator: 27 more rows in 9 more chains. Network docker, ctr, k8s, depnet, review, numbers and stories got 3 rows each (21), and web api-compare and api-codes got 3 each (6). With them, every More important topic in this family's files has a chain except the AWS-only ones. Totals for the family: 43 new chains, 126 rows.
- Topics added: 1 interview topic (`network#usernet`, "A user has no internet, no Wi-Fi or no VPN") and 2 scenarios (`network#nsc-51`, `network#nsc-52`).
- Quiz items added: 12 (net-41 to net-46, nd-85 to nd-88, web-34, web-35).
- Terms added: 3 (neighbor-discovery, split-tunnel, vary-header).
- Sources added: 22 network keys (21 in the first pass, `codedeploy-agent-config` in the second) and 2 web keys. Every fact was checked against the page on 2026-12-23.
- Tags changed: 2, both from Less important to More important (`network#proxy`, and the "CDNs, proxies and load balancers" h3 in `sup-web-path`). New items were tagged by frequency: `usernet` More, and quiz items net-43 and net-45 More for support.

## 2. Topic table (sorted by row count)

| Topic | Rows | Main role groups | Before C/S/M | After C/S/M | Site items after | Tag before / after |
|---|---|---|---|---|---|---|
| Office network down, user without internet, Wi-Fi, VPN | IT-01, IT-08, IT-18, IT-40, IT-41, TSEC-18 | IT, TSE | 0/4/2 | 6/0/0 | network#usernet (new, 5 next), network#down next, nsc-51, nsc-52, net-46, nd-88, term split-tunnel | none / More (new topic) |
| Proxies, CDNs and load balancing | SRE-89, SRE-90, SRE-91, TSEA-02, TSEA-09, TSEC-33 | SRE, TSE | 2/2/2 | 4/0/2 | network#proxy (4 next), network#lb47 (3 next), sup-web-path h3, nd-87, web-35 | proxy Less / More; h3 Less / More |
| Switch, ARP, ping path, IPv6 (one chain from one report) | SRE-44, SRE-45, SRE-46, SRE-47, SRE-49 | SRE | 0/3/2 | 4/1/0 | network#switch (3 next), network#arp (3 next), net-44, nd-85, term neighbor-discovery | Less / Less (one source) |
| DNS basics | IT-03, TSEA-04, TSEC-04, TSEC-05 | IT, TSE | 4/0/0 | 4/0/0 | network#dns, #ttl, #dig (3 next each) | More / More |
| TCP and UDP | SRE-70, TSEA-03, TSED-22, TSED-40 | SRE, TSE | 4/0/0 | 4/0/0 | network#tcpudp (3 next), net-45 | More / More |
| Open a URL, deep | SRE-10, SRE-62, TSED-27 | SRE, TSE | 1/2/0 | 3/0/0 | network#open, #deeper, #tls, #http (next on each) | More / More |
| Slow network or latency | TSEA-41, TSEA-52, TSEC-37 | TSE | 0/3/0 | 3/0/0 | network#curl next (one city), #ss next, #usernet next (slow for one user) | More / More |
| APIs | TSEA-12, TSEA-26, TSEC-27 | TSE | 2/1/0 | 3/0/0 | web#web-rest next (SDK vs API), network#methods next | More / More |
| General networking breadth | DEV-57, TSEC-02 | DevOps, TSE | 2/0/0 | 2/0/0 | whole network guide, network#openq next | More / More |
| ipconfig and the IP settings | IT-22, IT-42 | IT | 0/2/0 | 2/0/0 | network#usernet table and checks, net-42 | none / More (in usernet) |
| DHCP | IT-43, TSEA-42 | IT, TSE | 0/2/0 | 2/0/0 | network#dhcp (3 next), net-41 | More / More |
| Public IP and exposure | DEV-25, TSED-52 | DevOps, TSE | 0/1/1 | 1/1/0 | network#ip next "public IP insecure by itself?" | More / More |
| Firewalls outside AWS | IT-11, TSEC-59 | IT, TSE | 0/2/0 | 2/0/0 | network#nc next (firewall another team runs; any cloud) | More / More |
| Sign-in: OAuth, OIDC, SAML | TAM-02, TSEA-11 | TAM, TSE | 2/0/0 | 2/0/0 | web#web-oauth, web#sso, sup-auth (unchanged) | More / More |
| OSI model | TSEA-06, TSEC-03 | TSE | 1/1/0 | 2/0/0 | network#layers (3 next) | More / More |
| HTTP | TSEA-08, TSEC-34 | TSE | 1/1/0 | 2/0/0 | network#http, #req, #methods (next on each) | More / More |
| traceroute and ICMP | TSED-31, TSED-32 | TSE | 1/1/0 | 2/0/0 | network#trace (3 next), network#ping (2 next), net-43 | More / More |
| Port and reachability checks | TSED-28, TSED-29 | TSE | 2/0/0 | 2/0/0 | network#nc, #ss, #ping (next on each) | More / More |
| TCP handshake and TCP faults | SRE-48 | SRE | 0/1/0 | 1/0/0 | network#handshake (3 next), nd-86 | More / More |
| NAT | DEV-06 | DevOps | 1/0/0 | 1/0/0 | network#nat (3 next) | More / More |
| Encryption and TLS | TAM-01 | TAM | 1/0/0 | 1/0/0 | web#crypto, network#tls next | More / More |
| DDoS | TSEA-05 | TSE | 1/0/0 | 1/0/0 | web#web-attacks, sup-websec, network#proxy next | unchanged |
| Security incident | TSEA-38 | TSE | 0/1/0 | 1/0/0 | sup-websec (Level 2 block added later, see map-HANDED) | unchanged |
| Product: Workday | IT-16 | IT | 0/0/1 | 0/0/1 | none | none |
| Product: Salesforce Apex | TSEA-27 | TSE | 0/0/1 | 0/0/1 | none | none |

## 3. Row table

| ID | Question (short) | Topic | Site item before | Before | Site item after | After |
|---|---|---|---|---|---|---|
| DEV-06 | Private network reaches outside | NAT | network#nat, #natgw, nsc-1 | C | same, plus network#nat next | C |
| DEV-25 | Public IP on a server: insecure? | Public IP and exposure | network#ip, #sgnacl | S | network#ip next "A server has a public IP. Is that insecure by itself?" | C |
| DEV-57 | Many networking questions, then Terraform | General breadth | whole network guide | C | same, plus 34 chains | C |
| IT-01 | Network outage: first thing | Office network, Wi-Fi, VPN | network#down (website only) | S | network#usernet, network#down next "whole office", nsc-51 | C |
| IT-03 | What is DNS | DNS basics | network#dns | C | network#dns next, network#explain next | C |
| IT-08 | PC with no internet | Office network, Wi-Fi, VPN | network#dhcp answer | S | network#usernet (model answer for this case), nsc-51 | C |
| IT-11 | Cisco firewall problem | Firewalls outside AWS | network#sgnacl (AWS only) | S | network#nc next "A firewall that another team runs" (vendor commands not covered) | C |
| IT-16 | Workday security roles | Product: Workday | none | M | none (product, out of this family's files) | M |
| IT-18 | Office internet outage | Office network, Wi-Fi, VPN | network#down (website only) | S | network#down next "whole office", network#usernet | C |
| IT-22 | What is ipconfig | ipconfig | network#dhcp checks line | S | network#usernet table and checks, net-42, network#ttl next (flushdns) | C |
| IT-40 | VPN: routing vs DNS vs split tunnel | Office network, Wi-Fi, VPN | network#cvpn, nsc-43 (AWS Client VPN) | S | network#usernet next (VPN row), nsc-52, nd-88, term split-tunnel | C |
| IT-41 | One user has no Wi-Fi | Office network, Wi-Fi, VPN | none | M | network#usernet next (one user, Wi-Fi), net-46 | C |
| IT-42 | No internet; command for full IP config | ipconfig | network#dhcp checks line | S | network#usernet, net-42 | C |
| IT-43 | DHCP scope issues, how DHCP identifies a device | DHCP | network#dhcp | S | network#dhcp next (identifier or MAC; pool used up) | C |
| SRE-10 | URL down to system calls, interrupts, sockets | Open a URL, deep | network#open, #deeper | S | network#open next (getaddrinfo, socket, connect, NAPI) | C |
| SRE-44 | Two routers on one switch | Switch, ARP chain | network#switch | S | network#switch next "Two routers are plugged into one switch" | C |
| SRE-45 | ARP in depth | Switch, ARP chain | network#arp | S | network#arp next "Walk me through ARP in detail" | C |
| SRE-46 | Path of a ping there and back | Switch, ARP chain | network#ping | S | network#arp next "Follow one ping", net-44, network#ping next | C |
| SRE-47 | Same setup with IPv6 | Switch, ARP chain | network#ipv6 (AWS VPC only) | M | network#arp next "How does this work in IPv6?", nd-85, term neighbor-discovery | C |
| SRE-48 | Cause is in TCP: how do you fix it | TCP faults | network#handshake, #close | S | network#handshake next (resets, loss, full queue, TIME-WAIT), nd-86 | C |
| SRE-49 | Switch and poor packet quality (a named protocol) | Switch, ARP chain | none | M | network#switch next "frames arrive damaged" (CRC counters); the protocol the report names is unknown | S |
| SRE-62 | TCP, TLS, HTTP, DNS deep dive on one request | Open a URL, deep | network#open, #deeper, #tls | S | network#tls next (TLS 1.3 handshake), #http next (HTTP/2, HTTP/3), #deeper next | C |
| SRE-70 | TCP vs UDP, DNS basics | TCP and UDP | network#tcpudp, #dns | C | same, plus next | C |
| SRE-89 | Put a transparent proxy in between (coding) | Proxies, CDNs, LB | network#proxy (concept only) | M | network#proxy next (concept); no coding practice of this kind | M |
| SRE-90 | Load balancer over several backends (coding) | Proxies, CDNs, LB | network#lb47 (concept only) | M | network#lb47 next (methods, health checks); no coding practice of this kind | M |
| SRE-91 | Compare balancing algorithms | Proxies, CDNs, LB | term round-robin only | S | network#lb47 next (round robin, least connections, hash, sticky), nd-87 | C |
| TAM-01 | Types of encryption | Encryption and TLS | web#crypto | C | same, plus network#tls next | C |
| TAM-02 | OAuth 2.0 and OIDC | Sign-in | web#web-oauth, sup-auth | C | unchanged | C |
| TSEA-02 | Cloudflare products and how it works | Proxies, CDNs, LB | sup-web-path (52x codes), support#s-522 | S | network#proxy next (CDN as reverse proxy, 521/522/524/525, DDoS, origin), web-35, h3 now More | C |
| TSEA-03 | TCP vs UDP | TCP and UDP | network#tcpudp | C | same, plus next and net-45 | C |
| TSEA-04 | DNS and IP basics | DNS basics | network#dns, #ip | C | same, plus next | C |
| TSEA-05 | What is a DDoS attack | DDoS | web#web-attacks, sup-websec | C | same, plus network#proxy next | C |
| TSEA-06 | Walk through the OSI model | OSI model | network#layers | S | network#layers next (seven layers, TLS, device layers) | C |
| TSEA-08 | Everything about HTTP | HTTP | network#http, #req, #methods | S | next on all three (stateless, versions, redirects, headers, PUT/PATCH/POST, preflight) | C |
| TSEA-09 | Follow-up: explain proxies | Proxies, CDNs, LB | network#proxy | C | same, plus next | C |
| TSEA-11 | SSO questions | Sign-in | web#sso, sup-auth | C | unchanged | C |
| TSEA-12 | Questions on APIs | APIs | web#web-rest, sup-api | C | same, plus web-rest next | C |
| TSEA-26 | SOAP vs REST | APIs | web#web-rest | C | unchanged | C |
| TSEA-27 | HTTP callout from Apex | Product: Salesforce Apex | none | M | none (product) | M |
| TSEA-38 | Account breach suspected: first steps | Security incident | sup-websec | S | sup-websec, card "Guessed and stolen sign-ins": Level 2 first steps in order (added later, see map-HANDED) | C |
| TSEA-41 | Customer's slow network | Slow network | network#close, #curl, #trace | S | network#curl next, #ss next (`ss -ti` retransmissions), #handshake next | C |
| TSEA-42 | DHCP source IP and the four messages | DHCP | network#dhcp | S | network#dhcp next (0.0.0.0 to 255.255.255.255, UDP 67 and 68), net-41 | C |
| TSEA-52 | Root cause of a user's slow internet | Slow network | network#close, #curl | S | network#usernet next "The internet is slow for one user" | C |
| TSEC-02 | Work a customer's networking issue | General breadth | network scenarios and patterns | C | same, plus nsc-51, nsc-52 | C |
| TSEC-03 | General networking questions | OSI model | network#layers | C | same, plus next | C |
| TSEC-04 | DNS, DHCP, TCP and SSL basics | DNS basics | network#dns, #dhcp, #tcpudp, #tls | C | same, plus next on each | C |
| TSEC-05 | What do you know about DNS | DNS basics | network#dns, #ttl, #records | C | same, plus network#openq next "everything about DNS" | C |
| TSEC-18 | Device drops Wi-Fi at random | Office network, Wi-Fi, VPN | none | M | network#usernet next "The Wi-Fi drops every few minutes", net-46 | C |
| TSEC-27 | SDK vs API | APIs | web#sdk-retry, web#sdk-creds (AWS only) | S | web#web-rest next "What is the difference between an SDK and an API?" | C |
| TSEC-33 | What is a proxy | Proxies, CDNs, LB | network#proxy | C | same, plus next | C |
| TSEC-34 | Ticket: internal server error | HTTP | network#http, web#web-status | C | same, plus next | C |
| TSEC-37 | Users in one city see latency | Slow network | network#curl, nsc-42 | S | network#curl next "slow only for users in one city" | C |
| TSEC-59 | Two instances in one non-AWS cloud network cannot talk | Firewalls outside AWS | nsc-9 (AWS) | S | network#nc next "Two machines in the same cloud network cannot talk" | C |
| TSED-22 | TCP/IP questions | TCP and UDP | network#tcpudp, #handshake | C | same, plus next | C |
| TSED-27 | Open google.com, and DNS resolution | Open a URL, deep | network#open, #dns | C | same, plus next | C |
| TSED-28 | Check a service on a port | Port checks | network#ss, #nc | C | same, plus next | C |
| TSED-29 | Reachability commands: ping, telnet | Port checks | network#nc, #ping | C | same, plus next | C |
| TSED-31 | How traceroute works | traceroute and ICMP | network#trace | C | same, plus next and net-43 | C |
| TSED-32 | What ICMP is, how traceroute uses it | traceroute and ICMP | network#trace (no ICMP names) | S | network#trace next (Time Exceeded, Port Unreachable, tracert, why not block ICMP), net-43 | C |
| TSED-40 | Networking questions | TCP and UDP | network#tcpudp | C | same, plus next | C |
| TSED-52 | WebNFS exposed on a public site | Public IP and exposure | none | M | network#ip next (management doors and file shares closed to the internet); WebNFS itself not explained | S |

## 4. Every edit

Network guide, `site/data/interview/network-sources.js`: 21 new keys after `man-traceroute`: man-tracert, man-listen, man-connect, man-getaddrinfo, k-napi, rfc-4861, rfc-3550, rfc-8216, man-nginxup, man-cf5xx, man-cf521, man-cf522, man-cf524, man-cf525, man-cforigin, man-cfddos, man-wifiwin, man-osiwin, rfc-6265, b-idem, k-stats.

`site/data/interview/network-topics-1.js`:

| Item | Added or changed | Source keys |
|---|---|---|
| open | next, 3 rows: hosts file and cache; getaddrinfo, socket, connect; interrupt and NAPI | man-ipconfig man-hosts man-getaddrinfo man-connect rfc-9293 k-napi |
| layers | next, 3 rows: the seven layers; where TLS sits; which layer a switch, router and load balancer use | man-osiwin rfc-1122 rfc-8446 man-kbridge rfc-1812 nlb-introduction alb-introduction |
| ip | next, 3 rows: is a public IP insecure; private ranges and 169.254; static and dynamic | vpc-security-group-rules ec2-security-group-rules-reference rfc-1918 rfc-3927 rfc-2131 ec2-using-instance-addressing |
| cidr | next, 3 rows: /26 as a mask; usable addresses in a /24; why subnets | rfc-4632 man-ipconfig rfc-1122 vpc-subnet-sizing vpc-configure-subnets rfc-1812 |
| tcpudp | next, 3 rows: streaming (HLS over HTTP, calls over RTP and UDP); DNS over UDP and TCP; reliability on UDP | rfc-8216 rfc-9114 rfc-3550 rfc-1035 rfc-1034 r53-best-practices-dns rfc-768 |
| handshake | next, 3 rows: TCP fault causes and checks; full listen queue; TIME-WAIT | man-ss man-tcpdump man-listen rfc-9293 |
| ports | next, 2 rows: four numbers of a connection; port already taken | rfc-9293 man-ss |
| switch | next, 3 rows: two routers on one switch; MAC learning and flooding; damaged frames and CRC counters | rfc-826 man-kbridge rfc-1812 rfc-4271 man-osiwin k-stats rfc-9293 |
| arp | next, 3 rows: ARP in detail; one ping there and back; IPv6 Neighbor Discovery | rfc-826 man-ipneigh rfc-792 rfc-1812 rfc-4861 |
| dhcp | next, 3 rows: addresses of the first message; how the server identifies a device; pool used up | rfc-2131 rfc-3927 |
| usernet | new topic, group found, imp more, basis know: what, table, 5 breaks, 3 checks, 5 next rows, model answer (179 words) | man-ipconfig rfc-2131 rfc-3927 man-wifiwin man-ping man-resolvedns cvpn-split-tunnel-vpn cvpn-no-internet-access |
| deeper | next, 2 rows: cookies; what the browser does after the first byte | rfc-6265 rfc-9110 rfc-9113 |
| dns | next, 3 rows: reading dig output (aa flag); works for you but not one user; propagation | man-dig rfc-1035 man-hosts rfc-1034 r53-best-practices-dns |
| ttl | next, 3 rows: choosing a TTL; users still on the old server; emptying a DNS cache | r53-best-practices-dns sdk-for-java-developer-guide-jvm-ttl-dns man-hosts man-dig man-ipconfig man-resolvectl |
| tls | next, 3 rows: TLS 1.3 handshake; "unable to get local issuer certificate"; mutual TLS | rfc-8446 rfc-6066 man-openssl man-opensslerr |
| http | next, 3 rows: stateless; HTTP/2 and HTTP/3; 301, 302, 304 | rfc-9110 rfc-6265 rfc-9112 rfc-9113 rfc-9114 |
| req | next, 2 rows: helpful reply headers; API key in the query string | rfc-9110 rfc-6585 s3-get-request-ids |
| methods | next, 3 rows: PUT, PATCH, POST; repeating a POST after a timeout; preflight | rfc-9110 rfc-5789 b-idem man-cors |
| lb47 | next, 3 rows: how a server is chosen; health checks; sticky sessions | man-nginxup alb-target-group-health-checks |
| proxy | imp less to more; next, 4 rows: CDN as a reverse proxy; Cloudflare 521, 522, 524, 525; protecting the origin; a 524 on a long report | man-cfddos man-cforigin man-cf5xx man-cf521 man-cf522 man-cf524 man-cf525 |
| path | next, 2 rows: "the site is down", where to start; Flow Logs and Reachability Analyzer | man-curl alb-target-group-health-checks man-ss vpc-flow-log-records ra-how-reachability-analyzer-works |
| nat | next, 3 rows: no inbound connections; NAT vs proxy; home router | rfc-3022 rfc-9110 rfc-1918 rfc-2131 |

`site/data/interview/network-topics-3.js`:

| Item | Added | Source keys |
|---|---|---|
| curl | next, 3 rows: slow in one city; token and JSON with curl; curl works, app fails | man-curl man-dig man-mtr sdk-for-java-developer-guide-jvm-ttl-dns |
| dig | next, 3 rows: dig +trace; reverse lookup; dig right, app wrong | man-dig rfc-1034 rfc-1035 man-getent man-hosts |
| nc | next, 4 rows: stand-in listener; UDP; a firewall another team runs; two machines in any cloud | man-nc rfc-768 man-dig man-tcpdump man-iptables vpc-security-group-rules |
| ss | next, 2 rows: filter by port; `ss -ti` and `ss -to` | man-ss |
| ping | next, 2 rows: what ping sends; gateway answers, internet does not | rfc-792 man-ping man-wifiwin |
| trace | next, 3 rows: what traceroute sends and gets back; tracert and pathping; why not block all ICMP | man-traceroute rfc-792 man-tracert rfc-1191 |
| down | next, 3 rows: down for some users; whole office; the message to the customer | man-dig rfc-1034 man-ipconfig man-ping |
| explain | next, 3 rows: DNS in plain words; timeout vs refused in plain words; customer blames your side | rfc-1034 rfc-9293 |
| roleplay | next, 2 rows: annoyed customer; a fact that does not fit | (method, no new facts) |
| limit | next, 2 rows: correcting an earlier answer; something you never used | rfc-1035 |
| openq | next, 2 rows: everything about DNS; everything about TCP | rfc-1034 rfc-2308 man-dig rfc-9293 man-nc man-ss man-tcpdump |

Second pass (coordinator follow-up), `site/data/interview/network-topics-3.js`, and one new source key `codedeploy-agent-config` (CodeDeploy agent configuration reference) in `network-sources.js`:

| Item | Added | Source keys |
|---|---|---|
| docker | next, 3 rows: two containers on one machine (a user-defined network, names, open ports); `--network host`; published ports open on every address by default | man-dockerbridge man-dockerhost man-dockerports |
| ctr | next, 3 rows: Fargate task networking; endpoints to pull an image without NAT (ecr.api, ecr.dkr, S3 gateway, CloudWatch Logs); EKS nodes out of pod addresses | amazonecs-developerguide-fargate-task-networking amazonecs-developerguide-task-networking-awsvpc amazonecr-userguide-vpc-endpoints amazonecs-developerguide-task-cannot-pull-image amazonecs-developerguide-resource-initialization-error eks-userguide-cni-increase-ip-addresses |
| k8s | next, 3 rows: testing a Service from a pod inside the cluster; liveness vs readiness probes; a new network policy makes other callers time out | man-kdebugsvc man-kdns man-kpodlife man-knetpol |
| depnet | next, 3 rows: NAT gateway or endpoints; an interface endpoint that still times out (private DNS, its security group); a company proxy and the agent's `:proxy_uri:` | pl-gateway-endpoints pl-privatelink-access-aws-services vpc-nat-gateway-basics pl-create-interface-endpoint codedeploy-agent-config codedeploy-userguide-troubleshooting-deployments |
| review | next, 3 rows: one NAT gateway for three zones; enough addresses for ten times the load; running a game day | vpc-nat-gateway-basics vpc-nat-gateways-regional amazonecs-developerguide-task-networking-awsvpc eks-userguide-cni-increase-ip-addresses vpc-subnet-sizing wellarchitected-framework-rel12-bp05 |
| numbers | next, 3 rows: measuring the number; a quiet connection lost after 350 seconds (keepalive); exactly 5 seconds more at the start (resolv.conf) | man-curl vpc-nat-gateway-troubleshooting man-ipsysctl man-resolvconf man-dig |
| stories | next, 3 rows: "what would you do differently"; a number you do not remember; your part and the team's part (method only, no story of the owner's work) | (method, no new facts) |

Second pass, `site/data/interview/web-topics-2.js`:

| Item | Added | Source keys |
|---|---|---|
| api-compare | next, 3 rows: both calls work in curl, only the browser fails; what to ask the customer for (no live tokens); a check after each deployment | w_cors w_corserr g_net |
| api-codes | next, 3 rows: `$context.status` vs `$context.integration.status`; which codes a client may retry; a 429 with few calls (account, stage, method, API key limits, rate and burst) | a_restvars a_logvars w_retryafter b_retry k_retry a_throttle a_plans |

`site/data/interview/network-scenarios.js`: nsc-51 "A user's laptop has no internet" (group remote, More; man-ipconfig rfc-3927 man-ping man-wifiwin); nsc-52 "On the VPN, internal sites do not open" (group remote, Less; cvpn-split-tunnel-vpn cvpn-no-internet-access man-resolvedns).

Web guide:

| File | Item | Added | Source keys |
|---|---|---|---|
| web-sources.js | w_vary, w_accept | new keys after w_cc | MDN Vary, MDN Accept |
| web-topics-1.js | web-headers | next, 3 rows: Accept vs Content-Type; signed out after every click (Set-Cookie); browser call blocked by CORS | w_accept mdn_415 w_setcookie w_cookies w_cors w_corserr |
| web-topics-1.js | web-cache | 1 next row: what Vary does | w_vary |
| web-topics-1.js | web-rest | 1 next row: SDK vs API | sigv4 k_creds k_retry k_cli |

Support guide, `site/data/guide/support-interviews.js`, section sup-web-path: the h3 "CDNs, proxies and load balancers" tier Less to More, and its small muted line rewritten to give the new evidence (6 rows of the bank, three sources) next to the old counts (7 of 47 reports for load balancing, 1 each for CDNs and proxies).

Quiz, all with `from` "question-bank-2026-12-23:<id>":

| File | Id | Question in short | Roles and imp | Source |
|---|---|---|---|---|
| q/networking.js | net-41 | First DHCP message: source and destination | support less | RFC 2131 |
| q/networking.js | net-42 | Windows command for the full IP setup | support less | Microsoft ipconfig |
| q/networking.js | net-43 | What a router sends back in a traceroute | support more, devops less | traceroute(8) |
| q/networking.js | net-44 | Destination MAC of a ping to another network | support less | RFC 1122 |
| q/networking.js | net-45 | Transport for a live video call | support more, devops less | RFC 3550 |
| q/networking.js | net-46 | One laptop drops Wi-Fi, others fine | support less | Microsoft Wi-Fi fixes |
| q/netdeep.js | nd-85 | What replaces ARP in IPv6 | support less | RFC 4861 |
| q/netdeep.js | nd-86 | Refused under load, calm CPU: full listen queue | support less | listen(2) |
| q/netdeep.js | nd-87 | Uneven request lengths: least connections | support less | nginx upstream |
| q/netdeep.js | nd-88 | Split tunnel: one network missing from the routes | support less | AWS Client VPN split tunnel |
| q/webbase.js | web-34 | Shared cache mixes languages: Vary | support less | MDN Vary |
| q/webbase.js | web-35 | Cloudflare 522: check the origin firewall | support less | Cloudflare error 522 |

Terms: t/netdeep.js neighbor-discovery and split-tunnel; t/webbase.js vary-header (all support, less). `node tools/subject-picks.js` shows that they land in the subjects net-short, hybrid and http, and that every new quiz item lands in at least one subject (ip, tcp, net-tools, cdn, http, hybrid, net-short, dns, browser).

## 5. Tag changes with evidence

| Item | Old | New | Rows | Why |
|---|---|---|---|---|
| network#proxy | Less | More | TSEA-02 (Cloudflare, 2024), TSEA-09 (Cloudflare, 2026), TSEC-33 (Microsoft, 2024), SRE-89, SRE-90, SRE-91 (Media.net, 2026) | 6 rows from 3 employers in 2 role groups: above the bar of 3 rows across 2 sources. |
| sup-web-path h3 "CDNs, proxies and load balancers" | Less | More | the same 6 rows | Same evidence. The muted line now gives both counts. |
| network#usernet (new) | none | More | IT-01, IT-08, IT-18, IT-22, IT-40, IT-41, IT-42, TSEC-18 | 8 rows, IT and TSE role groups; the depth file calls Wi-Fi and DHCP IT technician depth. |
| net-43, net-45 (new quiz) | none | More for support | traceroute: TSED-31, TSED-32 plus the depth notes on traceroute then ICMP; TCP vs UDP: SRE-70, TSEA-03, TSED-22, TSED-40 | 3 or more rows across 2 or more sources. |

Not changed, on purpose: network#switch and network#arp stay Less. SRE-44 to SRE-49 are 5 rows, but all come from one report (one employer, one date), so they do not meet "at least 2 sources". network#dhcp stays More.

## 6. Top 5 to study first in this area

1. "A user has no internet, no Wi-Fi or no VPN" (`interview.html?guide=network#usernet`, case nsc-51): 8 rows, the most asked gap; it is the first case in IT and help desk rounds.
2. "Proxies" with its Cloudflare rows, then "Load balancing at layer 4 and layer 7" (`#proxy`, `#lb47`): 6 rows; now tagged More.
3. "The TCP handshake" and "TCP and UDP" (`#handshake`, `#tcpudp`): 5 rows, and SRE rounds go on to faults: resets, loss, a full queue, TIME-WAIT.
4. "What happens when you open a website" with "When they stop you and go deeper" and "TLS and certificates" (`#open`, `#deeper`, `#tls`): 3 rows that go deep, to system calls and the TLS 1.3 handshake.
5. "traceroute and mtr" and "ARP" (`#trace`, `#arp`): the ICMP messages and the path of one ping; asked by TSE and SRE rounds.

## 7. Shared file changes for the coordinator

1. `site/data/subjects.js`, subject `ip`, field `read`: add `network#usernet` after `network#dhcp`, so that the line reads:
   `read: 'network#layers network#ip network#cidr network#dhcp network#usernet network#mtu network#switch network#arp',`
   and add a field `cases: 'network#nsc-51'` to the same subject (it has no `cases` field yet).
2. `site/data/subjects.js`, subject `hybrid`, field `cases`: add `network#nsc-52` at the end, after `network#nsc-44`.
3. `site/data/subjects.js`, subject `it-desk`: add the field `also: 'network#usernet'`, so that IT service desk readers find the topic.
4. Then run `node tools/subject-picks.js` to write `site/data/picks.js` (it is out of date after these edits).

No new files, so no change to `site/data/files.js`.

## 8. check-data.js and open items

`node check-data.js` after all edits: the only problems in this family's files are the three items proposed above:

```
  subjects: network#usernet belongs to no subject
  subjects: network#nsc-51 belongs to no subject
  subjects: network#nsc-52 belongs to no subject
```

The other 19 problems in that run belong to other sessions' files (devops, linux, support and db items with no subject, and two files not yet in files.js). `node tools/subject-picks.js --check` says picks.js is out of date, as expected.

Left open:
- SRE-89 and SRE-90 ask for code (a transparent proxy, a load balancer). The concepts are now covered; there is no coding practice of that kind, and the brief says not to write one.
- SRE-49 names a protocol the bank does not record. The site now explains CRC errors on a link; the protocol itself is unknown.
- TSED-52 (WebNFS on a public site): the general rule is covered; WebNFS itself is not explained, as no primary source was read for it.
- TSEA-38 (suspected account breach) was not changed in this pass. Later closed: sup-websec now has the first steps in order (see map-HANDED), so it is Covered.
- IT-16 (Workday) and TSEA-27 (Salesforce Apex) are product questions outside these files.
- Not done: practice and review items for the new topic `usernet`.

Check after the second pass: `node check-data.js` reports 5 problems, none in this family's files: `guide/changes.js`, `aieng-review.js`, `aieng-sources.js`, `analytics-review.js` and `analytics-sources.js` are "not listed in data/files.js". The three subject problems listed above no longer appear in that run.

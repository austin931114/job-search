# Hand-over: AWS-only follow-up chains (writer "base"), 2026-12-23

Written for research/43 (the Amazon question gap audit). This note lists what was added, where it is shown, what was checked, and what looks wrong elsewhere on the site.

Scope, after coordinator update 2: only chains that are special to AWS. The general chains (the URL walk-through in general, DNS, TCP, TLS, HTTP, load balancers in general, curl, dig, traceroute, the Linux topics, scripts, the support method) belong to the other session (research/44). None of the ids sup-ch-url, sup-ch-dns, sup-ch-tcp, sup-ch-linux, sup-ch-server, sup-ch-scripts or sup-ch-method was written here. The Remote Desktop chain (bank row B147) was added at the coordinator's request.

## Files

- `site/data/guide/support-chains-base.js`: 4 guide sections, 17 chains, 46 follow-ups. Each chain has an opening question, a "Say it in 60 seconds" answer, 2 or 3 follow-ups (each with a command and what its output shows), a Key terms line and a Sources line. Each section starts with an "In one minute" list and a "Read first" line that links the existing texts by title.
- `site/data/q/chains-base.js`: 17 quiz questions, chb-01 to chb-17, all written as symptoms to diagnose.
- `site/data/subjects.js`: 4 one-line edits (below).
- `site/data/picks.js`: rebuilt with `node tools/subject-picks.js`.

## Sections and chains

Tags follow the report counts in `common_and_data_questions.md` section 5. Each tag line says that reports are short summaries and a low count does not show a topic is untested. The candidate's online assessment is not mentioned in any site text. Bank ids are from `bank_scores_before.md`.

### sup-ch-route: "Follow-up chains: VPC routing, firewalls, NAT and endpoints" (order 2.1, topics netdeep and networking, shown by subject vpc)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| Route tables and the longest prefix | One subnet sends office traffic the wrong way. How does a VPC decide where a packet goes? | 3 (a /16 against a /24, with Origin and State; the missing return route; an office range inside the VPC range, where the local route wins) | More important | B114, B111 |
| Security groups against network ACLs | Requests arrive, the clients get no answer. Which firewall, and why? | 3 (why 1024 to 65535; prove it with two flow log lines; a removed SSH rule and a session that goes on) | More important | B101 |
| A private subnet can't download patches | Package manager times out in a private subnet. Walk me through it. | 3 (traceroute -T to see the NAT gateway; ping fails, curl works; large pings fail behind a NAT gateway) | More important | B100, B099 |
| Internet gateway and public addresses | Unreachable after a stop and start. What happened? | 2 (where the public address lives, with IMDSv2; large downloads hang: 9001 against 1500 and path MTU discovery) | Less important | B114 |
| VPC endpoints, and the bucket policy that locks everyone out | An aws:SourceVpce Deny locks out everyone, even the console. How do they get back in? | 3 (gateway against interface endpoint; one instance still times out; private DNS returns public addresses) | Less important | B113 |

### sup-ch-hybrid: "Follow-up chains: VPN, Transit Gateway and hybrid DNS" (order 2.2, topic netdeep, shown by subject hybrid)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| A VPN that is up but carries nothing | The VPN shows UP, office servers can't reach the VPC. Where do you look? | 3 (one office subnet fails: static routes or BGP; breaks now and then: the main tunnel changes; small TunnelDataIn at night) | More important | B108 |
| MTU and MSS across a VPN | Ping and SSH work over the VPN, file copies hang. | 3 (measure with ping -M do -s 1418 and 1419; the AWS table of MTU and MSS; fragment before encryption and clear DF) | More important | B097 |
| Transit Gateway route tables | A and B are attached to one transit gateway, A can't reach B. | 3 (association against propagation; one Availability Zone fails; a blackhole route) | Less important | B108 (nearest) |
| DNS between the office and the VPC | The office can't resolve a name in a private hosted zone. | 2 (queries time out: SG for TCP and UDP 53; busy-time failures: 1500 qps per IP when tracked, 1024 pps to the Amazon DNS server) | More important | B090 (nearest) |

### sup-ch-aws-path: "Follow-up chains: a web request on AWS, stop by stop" (order 2.3, topics netdeep and networking, shown by subject open)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| The URL walk-through on AWS | Route 53, CloudFront, ALB, EC2: walk the request and say how each stop fails. | 2 (who wrote the 502: curl --resolve and the two ALB metrics; ALB 503 and fail open) | More important | B092, B079, B056 |
| Route 53: the name doesn't resolve | The DNS moved to Route 53 yesterday; the site fails for many users today. | 3 (compare name servers with get-hosted-zone and dig +trace; NXDOMAIN inside the VPC from a private zone; old answers and the TTL) | More important | B090, B091 |
| "Ping says the server is down" | The customer says the server is down because ping fails. | 3 (connected, refused, timed out; ping works but the site doesn't: 127.0.0.1:80; where packets stop: flow logs) | More important | B115, B110, B105 |

### sup-ch-ec2: "Follow-up chains: an EC2 instance that can't be reached" (order 5.1, topics linux and aws-core, shown by subject boot)

| chain | opening question | follow-ups | tag | bank |
|---|---|---|---|---|
| Unreachable after a reboot | After a reboot for patches, no SSH, and the instance check fails. | 2 (the system log is empty or old, and the screenshot; what the serial console needs) | More important | B143, B119, B120 |
| Repair the root volume from a helper instance | Emergency mode, no serial console, no Session Manager. Fix the file. | 3 (the mount fails: XFS nouuid; AWSSupport-ExecuteEC2Rescue and its costs; the wrong device name) | More important | B143, B119 |
| Unreachable after a change | Someone changed something yesterday. Find the change. | 3 (CloudTrail lookup-events; edited user data that never ran; a change to a Nitro type: ENA, NVMe and fstab) | Less important | B143, B141 |
| The system status check failed | A failed system check on production: what do you do and warn about? | 2 (why a stop and start, not a reboot; did automatic recovery run) | Less important | B143 |
| Remote Desktop to a Windows instance fails | The customer can't connect with Remote Desktop. Walk me through it. | 3 (no password yet: EC2Launch and the 15 minutes; RDP times out with the AWS side right: AWSSupport-TroubleshootRDP; reach the desktop with no open port: Fleet Manager and port forwarding) | Less important | B147 |

The password reset runbook follow-up (AWSSupport-ResetLinuxUserPassword) was dropped because it was not checked this session; Four ways into an instance already names it.

## Quiz questions (q/chains-base.js)

All have roles ["support"] and `from: ["chains-base:chb-NN"]`.

| id | symptom | t | imp | subjects that pick it |
|---|---|---|---|---|
| chb-01 | ping fails, HTTPS works: no ICMP Echo Request rule | networking | more | net-short, tcp, vpc, firewalls, net-tools |
| chb-02 | one subnet's S3 traffic still goes through the NAT gateway: its route table was not chosen for the gateway endpoint | networking | less | net-short, vpc, endpoints |
| chb-03 | SSH rule removed, the session goes on: tracked connection, cut it with a network ACL | networking | less | net-short, vpc, firewalls, linux-in |
| chb-04 | the NAT gateway sits in a subnet with only the local route (exhibit) | networking | more | net-short, vpc |
| chb-05 | ping -s 10000 fails behind a NAT gateway: no IP fragmentation | netdeep | less | tcp, vpc, net-run, net-tools |
| chb-06 | interface endpoint private DNS returns public addresses: the two DNS attributes | netdeep | less | dns, dns-aws, vpc, endpoints, net-tools |
| chb-07 | unreachable after a stop and start: new public IPv4 | networking | more | net-short, ip, dns, lb, vpc |
| chb-08 | aws:SourceVpce lock-out: the root user can delete the bucket policy | networking | less | net-short, http, vpc, endpoints |
| chb-09 | tunnel UP, TunnelDataIn rises, TunnelDataOut flat: AWS side | netdeep | more | vpc, firewalls, hybrid, watch |
| chb-10 | static VPN, a new office range is missing from the VPN connection | netdeep | less | ip, vpc, hybrid |
| chb-11 | ping -M do -s 1418 works, 1419 doesn't: clamp the MSS to 1406 | netdeep | more | tcp, hybrid, net-tools |
| chb-12 | transit gateway: B's range missing from the table A is associated with (exhibit) | netdeep | less | ip, vpc, hybrid |
| chb-13 | inbound Resolver endpoint allows only UDP 53: large answers over TCP fail | netdeep | more | tcp, dns, dns-aws, firewalls |
| chb-14 | instance check fails after a reboot: system log and screenshot first | linux | more | linux-short, boot, linux-in |
| chb-15 | serial console can't connect to a t2.micro: not Nitro | linux | less | linux-short, linux-in |
| chb-16 | edited user data did not run after a start: first boot only | linux | less | linux-short, boot |
| chb-17 | get-password-data empty 5 minutes after launch: wait up to 15 minutes | aws-core | less | linux-in, aws-core |

Every question is picked by its fitting subject through the subjects' find patterns, so no `q` lists were edited. chb-08 and chb-13 were worded to name "VPC endpoint" and "Route 53 Resolver" so that endpoints and dns-aws pick them.

Left out as duplicates of existing questions: the flow log NACL question (nd-16), the NAT gateway 350-second idle timeout (nd-21), ALB 503 and fail open (core-11, nd-28), the Route 53 name server move (net-27) and the RDP port 3389 rule (net-30).

## Subject edits (site/data/subjects.js, one line each, re-read before each edit)

- vpc: added `deeper: 'sup-ch-route'` (it had no deeper).
- hybrid: added `deeper: 'sup-ch-hybrid'` (it had no deeper).
- open: deeper is now `'sup-web sup-web-path sup-ch-web-basics sup-ch-aws-path'`. Another session had added sup-ch-web-basics in between; it was kept.
- boot: added `deeper: 'sup-ch-ec2'` (it had no deeper).

## Facts checked, with sources

Routing
- Longest prefix match; for the same prefix a static route beats a propagated one: https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html
- The local route is preferred even over a more specific propagated route; only prefixes known to the virtual private gateway (BGP or static) get traffic; AWS picks one of two tunnels as the main way out and this can change, so allow asymmetric routing: https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html
- The main route table controls subnets that are not linked to another table: https://docs.aws.amazon.com/vpc/latest/userguide/RouteTables.html
- Route Origin values (CreateRouteTable, CreateRoute, EnableVgwRoutePropagation) and State (active, blackhole): https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_Route.html
- Static and dynamic VPN routing: https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-static-dynamic.html

Transit Gateway
- One association per attachment, propagation to many tables, VPC CIDRs propagate, subnet routes must be added by hand, blackhole routes drop traffic, static beats propagated, only zones with an attachment subnet reach the transit gateway: https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html and https://docs.aws.amazon.com/vpc/latest/tgw/tgw-route-tables.html

VPN
- TunnelDataIn is bytes received from the customer gateway, TunnelDataOut bytes sent to it; metrics can show traffic when a tunnel is down (status checks, ARP, BGP): https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-cloudwatch-vpn.html
- VgwTelemetry has acceptedRouteCount, status UP or DOWN, outsideIpAddress: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_VgwTelemetry.html
- MTU 1446 and MSS 1406 maximum; the table by algorithm and NAT traversal (smallest 1406 and 1366); fragment before encryption; reset the DF flag: https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-best-practice.html
- VPN traffic, internet gateway traffic and traffic between Regions have an MTU limit of 1500; a security group passes path MTU discovery messages for tracked or untracked connections or with an inbound ICMP rule; a network ACL can still drop them; AWS recommends 1500 for internet traffic: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/network_mtu.html
- RFC 2923 (path MTU black holes), RFC 9293 (TCP and MSS), RFC 3948 (IPsec in UDP; cited as the standard, not fetched).

Hybrid DNS and Route 53
- Inbound and outbound endpoints and rules: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html
- Inbound endpoint SG must allow TCP and UDP 53; tracked connections can limit an endpoint to as low as 1500 qps per IP; at least two IPs: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-forwarding-inbound-queries-values.html
- Private zones: both DNS attributes; NXDOMAIN without retry to public DNS; the optional public DNS fallback; a Resolver rule takes precedence; custom DNS must forward to VPC+2: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-considerations.html
- Amazon DNS server: SG and NACL can't filter it; 1024 packets per second per interface; enableDnsHostnames off by default except in the default VPC: https://docs.aws.amazon.com/vpc/latest/userguide/AmazonDNS-concepts.html
- Name servers must match the hosted zone; resolvers cache name servers for 24 to 48 hours, which can't be sped up: https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-domain-unavailable.html
- Interface endpoint private DNS needs DNS hostnames and DNS resolution; AWS makes a hidden private hosted zone: https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-aws-services.html

Internet gateway, NAT, firewalls
- One-to-one NAT on the internet gateway; the instance knows only its private address: https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html
- Public IPv4 released at stop, hibernation or termination, new one at start; Elastic IP persistent; private IPv4 kept: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html
- A reboot keeps public and private addresses and instance store data: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-reboot.html
- NAT gateway in a public subnet; ping needs SG and NACL ICMP rules; the NAT gateway does not answer ping; no IP fragmentation for TCP or ICMP (ping -s 10000); traceroute without the NAT private IP means another gateway: https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html
- Tracked connections are not cut by a rule change; use a NACL; untracked flows; ICMP always tracked: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html
- Ephemeral ports by client (Linux, Windows 49152 to 65535, ELB, NAT gateway, Lambda 1024 to 65535); deny rules at lower numbers: https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html
- ip_local_port_range default 32768 60999: https://docs.kernel.org/networking/ip-sysctl.html
- Flow log default fields; ACCEPT then REJECT means the NACL: https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html
- ICMP Echo request rule for ping: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-rules-reference.html
- ss(8), traceroute(8), ping(8), connect(2) on man7.org; curl exit codes 7 and 28 (https://curl.se/libcurl/c/libcurl-errors.html) and --resolve (https://curl.se/docs/manpage.html); dig +trace (BIND manual).

Endpoints and S3
- Gateway endpoint route with a prefix list, only chosen route tables, other subnets use public endpoints, prefix lists per Region, SG can name the prefix list and NACL can't: https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html
- Not usable from on-premises, peered VPCs in other Regions, a transit gateway or Direct Connect: https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html
- aws:SourceVpce Deny blocks console access and can lock you out: https://docs.aws.amazon.com/AmazonS3/latest/userguide/example-bucket-policies-vpc-endpoint.html
- The bucket owner's root user can always Get, Put and Delete the bucket policy, except when blocked by a VPC endpoint policy or Organizations policies: https://docs.aws.amazon.com/AmazonS3/latest/API/API_DeleteBucketPolicy.html

Load balancers and CloudFront
- ALB 502, 503 (no registered targets or all unused), 504 causes; HTTPCode_ELB_5XX_Count against HTTPCode_Target_5XX_Count: https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html
- Fail open when all targets are unhealthy; unused reasons (Target.NotRegistered, NotInUse, InvalidState): https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html
- CloudFront 502 and 504 causes: https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html and https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-504-gateway-timeout.html
- "Ping to test port 80" as the wrong move, in an AWS Cloud Support Engineer's public tips, 2023 (no link: the address names a private person)

EC2 recovery
- Order of checks for a timeout; rescue with a temporary instance, mount -o nouuid, same device name: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html
- Console output for problems before SSH starts; buffered, --latest on Nitro, nothing during a serial session; screenshot not on bare metal or Graviton: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshoot-unreachable-instance.html
- Serial console prerequisites (Nitro and most bare metal, account access, running, password user, GRUB set up in advance): https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-serial-console-prerequisites.html
- T2 is not in the Nitro list; Nitro uses ENA and NVMe: https://docs.aws.amazon.com/ec2/latest/instancetypes/ec2-nitro-instances.html
- AWSSupport-ExecuteEC2Rescue: stops the instance, makes an AMI, instance store lost, public IP changes without an EIP, no encrypted root volumes, helper subnet in the same zone: https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-awssupport-executeec2rescue.html
- Simplified automatic recovery keeps ID, addresses, metadata, volumes; not for instance store at launch or metal; Health event names: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html
- Nitro type change: ENA, NVMe names, mount by UUID or label in fstab: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/resize-limitations.html
- User data runs only at first boot; after a change and a start it is visible but not run; 16 KB: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html
- CloudTrail lookup-events, 90 days, one attribute per call: https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events-cli.html
- xfs(5) nouuid: https://man7.org/linux/man-pages/man5/xfs.5.html

Remote Desktop (B147)
- RDP checks: public DNS name, public IPv4 or EIP, SG rule for 3389, status checks, route to the internet gateway, Windows Firewall (AWS recommends turning it off and using security groups), NLA, TermService, port 3389, remote connections allowed; AWSSupport-TroubleshootRDP reads by default and also works on instances not set up for Systems Manager, but there only offline, with Action=FixAll and AllowOffline=true (it stops the instance and makes an image first; checked December 24, 2026): https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshoot-connect-windows-instance.html
- Instance needs a few minutes to be ready; the first password is decrypted with the launch private key; GetPasswordData permission: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connect-rdp.html
- Password made at boot by EC2Launch (Windows Server 2016 and later) or EC2Config, usually only at first launch; empty string until ready; wait up to 15 minutes; EC2Config rebundled images need Ec2SetPassword: https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_GetPasswordData.html and https://docs.aws.amazon.com/cli/latest/reference/ec2/get-password-data.html
- Fleet Manager Remote Desktop: managed node, SSM Agent 3.0.222.0 or later, Session Manager prerequisites, no inbound ports needed, Windows credentials, key pair or IAM Identity Center, 60 minutes by default and 10 minutes idle: https://docs.aws.amazon.com/systems-manager/latest/userguide/fleet-manager-remote-desktop-connections.html
- Port forwarding with AWS-StartPortForwardingSession, portNumber 3389 for RDP, localPortNumber such as 56789: https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-sessions-start.html
- Session Manager needs SSM Agent, instance permissions and outbound 443 to the ssm, ssmmessages and ec2messages endpoints: https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-prerequisites.html

## Existing site facts that look wrong or incomplete (not edited)

- network#ports and AWS's network ACL page give the Linux ephemeral range as 32768 to 61000. The kernel default is 32768 to 60999 (docs.kernel.org ip-sysctl). Minor. The new chain says AWS rounds it.
- network#ttl says AWS recommends 5 seconds for the Java DNS cache. Not checked this session; it should be checked against the AWS SDK for Java documentation.
- network#phz says a private zone shadows the public one with NXDOMAIN. Still the default, but Route 53 now has an optional public DNS fallback for private zones (hosted-zone-private-considerations). The topic may want one line about it.
- network#5xx says an ALB 503 means no targets. Correct; AWS adds that targets that are all unhealthy fail open, which the topic could say next to it.
- Checked and correct: network#route says the local route wins over a more specific learned route. vpn-route-priority and the transit gateway page both say so.

## Last check-data output

```
Note: interview guide hire: 33 topics, 33 model answers, 0 scenarios, 45 practice questions, 145 sources
Note: study map: 198 subjects, 23 job families, 143 study sheets. On no sheet: db-server
No problems found.
```

The first run said `data/picks.js: out of date`; another session had changed data at the same time. After `node tools/subject-picks.js` ran again, the check passed.

## Corrections after the second review, 2026-12-23

- sup-ch-route: the local route is not always used for addresses inside the VPC. A route for a whole subnet's range can point to a NAT gateway, a network interface or a Gateway Load Balancer endpoint, and the local route's target can be replaced. Source: https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html
- sup-ch-ec2: three status checks run on every instance: system, instance and attached EBS (StatusCheckFailed_AttachedEBS, Nitro instances). Source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html
- "VPC endpoints, and the bucket policy that locks everyone out" is now More important, because endpoints are in study-first topic 13 of research/43.

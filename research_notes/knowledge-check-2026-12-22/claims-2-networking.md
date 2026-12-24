# Checked claims, part 2: networks in general and on AWS

Checked on December 22, 2026. Every claim was compared with the page in the last column. "Tested" means that it was also run on this machine.
The five texts that need a change are in findings_2.jsonl.

## Addresses, subnets and routes

| id | claim in short | result | source |
| --- | --- | --- | --- |
| network#t-cidr, network#t-subnet, network#t-numbers | AWS keeps 5 addresses in each subnet: the first four and the last one | holds | https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html |
| network#t-cidr | Usable addresses: /28 11, /27 27, /26 59, /25 123, /24 251, /20 4,091, /16 65,531 (also calculated with Python) | holds | https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html |
| network#t-cidr | Step size: /25 128, /26 64, /27 32, /28 16; /20 is 16 and /22 is 4 in the third number (calculated with Python) | holds | https://www.rfc-editor.org/rfc/rfc4632.html |
| network#t-cidr, network#t-elb | An ALB needs at least 8 free addresses in each subnet to grow | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html |
| network#t-cidr | Lambda functions, endpoints and load balancers take addresses from the subnet | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html |
| network#t-ip | Private ranges: 10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 | holds | https://www.rfc-editor.org/rfc/rfc1918.html |
| network#t-ip, network#t-dhcp, network/symptom 19, network/drill 1 (ip addr), network/pattern here/nq-w20 | 169.254.x.x is the address that a device gives itself when no DHCP server answers | holds | https://www.rfc-editor.org/rfc/rfc3927.html |
| network#t-ip, network#t-eip | The public address is given back at stop, and a new one comes at start. A reboot keeps it | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html , https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-reboot.html |
| network#t-ip, network#t-igw | The instance knows only its private address. The internet gateway swaps the address one to one | holds | https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html |
| network#t-eip | An Elastic IP stays until you give it back, and can move to another instance in the same Region | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html |
| network#t-eip | Default quota: 5 Elastic IPs for each Region | holds | https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html |
| network/idea 3, network#t-subnet | A subnet is public only through its route to an internet gateway, and the instance needs a public address | holds | https://docs.aws.amazon.com/vpc/latest/userguide/configure-subnets.html |
| network#t-subnet, network#t-route, network/pattern partial/nq-p1 | Each subnet uses one route table. Without its own, it uses the main one | holds | https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html |
| network#t-vpc | The console has the tab "Resource map" | holds | https://docs.aws.amazon.com/vpc/latest/userguide/view-vpc-resource-map.html |
| network#t-vpc | Every Region has a default VPC with public subnets and an internet gateway | holds | https://docs.aws.amazon.com/vpc/latest/userguide/default-vpc.html |
| network#t-vpc, network#t-igw | VPC Block Public Access stops internet traffic, whatever the routes and rules say | holds | https://docs.aws.amazon.com/vpc/latest/userguide/security-vpc-bpa.html |
| network/idea 7, network#t-route | The most specific route wins. With equal ranges, a static route wins over a learned one | holds | https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html |
| network#t-cidr, network#t-route, network#t-overlap | The VPC's own local route wins over a VPN or Direct Connect route, even a smaller one | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html |
| network#t-route, network#t-ipv6 | 0.0.0.0/0 does not cover IPv6. That needs ::/0 | holds | https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html |
| network#t-route | State "blackhole": the target was deleted or is not ready | holds | https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-routing.html |
| network#t-switch | A VPC does not support broadcast | holds | https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html |
| network#t-eni | The source/destination check is on by default. Turn it off for a machine that forwards traffic. An ENI stays in one zone | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html |
| network#t-ipv6 | IPv6 addresses are public by default. The egress-only internet gateway is stateful and lets connections out only | holds | https://docs.aws.amazon.com/vpc/latest/userguide/egress-only-internet-gateway.html |
| network/pattern here/nq-w1 | Inside one VPC all subnets reach each other over the local route | holds | https://docs.aws.amazon.com/vpc/latest/userguide/subnet-route-tables.html |
| network#t-route, network#t-up | Route propagation writes the routes of a virtual private gateway into the route table by itself | holds | https://docs.aws.amazon.com/vpc/latest/userguide/WorkWithRouteTables.html |
| network#t-vpc | A VPC that you make yourself has no internet gateway at first | holds | https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html |
| network#t-ip, network#t-subnet | Console: tab "Networking" of an instance, tab "Route table" of a subnet | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html |

## NAT

| id | claim in short | result | source |
| --- | --- | --- | --- |
| network/idea 4, network#t-natgw | A normal (zonal) NAT gateway must sit in a public subnet | holds | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html |
| network#t-natgw, network#t-numbers, network/pattern sometimes/nq-n1 | 55,000 connections at one time, for each address, to one destination | holds | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html |
| network/pattern sometimes/nq-n1 | Ways out: more addresses on the gateway, or one gateway in each zone | holds | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html |
| network/symptom 15, network#t-natgw, network#t-numbers, network/pattern sometimes/nq-n6 | A quiet connection is dropped after 350 seconds. The next packet gets a reset. Keepalive below 350 helps | holds | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html |
| network#t-natgw, network#t-ping, network/pattern here/nq-w11 | A NAT gateway never answers ping | holds | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html |
| network#t-natgw | A NAT gateway has no security group. The network ACLs of both subnets count | holds | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html |
| network#t-mtu | A NAT gateway does not pass on fragments of TCP or ICMP | holds | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html |
| network/symptoms 14 and 15, network#t-natgw, network/pattern sometimes/nq-n1 | Metrics ErrorPortAllocation, PacketsDropCount, IdleTimeoutCount | holds | https://docs.aws.amazon.com/vpc/latest/userguide/metrics-dimensions-nat-gateway.html |
| network#t-natgw, network#t-review, network#t-news | Regional NAT gateway: one ID, all zones, no public subnet | holds | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html |
| network#t-nat | To use the same Elastic IP again, delete the old NAT gateway first and plan a maintenance window | holds | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html |
| network#t-nat | Many machines share one address, and the gateway also changes the port (PAT) | holds | https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat.html |

## Security groups, network ACLs and flow logs

| id | claim in short | result | source |
| --- | --- | --- | --- |
| network/idea 5, network#t-sgnacl | Security group: stateful, only allow rules, all rules count | holds | https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html |
| network/idea 5, network#t-sgnacl, network/pattern partial/nq-p3 | Network ACL: stateless, allow and deny, lowest number first, the first match wins, the rest is denied | holds | https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html |
| network#t-sgnacl | After you remove a security group rule, tracked connections go on. Untracked ones (open to everyone, all traffic out) stop at once | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html |
| network/pattern partial/nq-p3 | Default: 20 rules for each direction of a network ACL | holds | https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html |
| network/pattern partial/nq-p3 | If you delete and add rules at the same time and go over the quota, the old ones go and the new ones are not added | holds | https://docs.aws.amazon.com/vpc/latest/userguide/nacl-rules.html |
| network/idea 6, network#t-ports, network/pattern sometimes/nq-n5 | Reply ports: Linux often 32768 to 61000. ELB, NAT gateway and Lambda 1024 to 65535. The safe rule is 1024 to 65535 | holds | https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html |
| network/pattern here/nq-w1, network#t-ip | A rule that names a group works by the private address of its members | holds | https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html |
| network#t-sgnacl | A standard Amazon Linux 2023 machine has neither iptables nor nft | holds | https://docs.aws.amazon.com/linux/al2023/ug/amzn2-al2023-ami.html |
| network/symptom 21, network#t-sgnacl, network#t-up, network#t-flow | ACCEPT for the request and REJECT for the reply points to the network ACL | holds | https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html |
| network#t-flow | The sample line: order of the fields, seconds, ACCEPT, and "OK" is only the state of the log | holds | https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-records-examples.html |
| network#t-flow | Protocol 6 is TCP, 17 is UDP, 1 is ICMP | holds | https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html |
| network#t-handshake | tcp-flags: 2 is SYN, 18 is SYN-ACK | holds | https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html |
| network#t-nat | pkt-srcaddr and pkt-dstaddr show the original addresses | holds | https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html |
| network#t-flow | Late packets after the end of a connection also show as REJECT | holds | https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html |
| network#t-flow | VPC Block Public Access shows as REJECT | holds | https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html |
| network#t-flow, network#t-arp | Questions to the Amazon DNS server and ARP are never recorded | holds | https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html |
| network#t-flow | Newer fields name the tag of the instance or the Kubernetes pod | holds | https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html |
| network#t-flow | The lines arrive some minutes later | holds | https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-basics.html |
| network/idea 1, network/symptom 1, network#t-down, network#t-nc | A timeout: look at the route, the security group and the network ACL | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html |
| network/symptom 8, network#t-http, network#t-methods | A 403 can come from IAM, a bucket policy, an endpoint policy or the web firewall | holds | https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_access-denied.html , https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html |

## DNS inside a VPC and Route 53

| id | claim in short | result | source |
| --- | --- | --- | --- |
| network#t-vpcdns, network/drill 2 (dig), network#t-dig | The VPC's DNS server is at 169.254.169.253 and at the first address plus two | holds | https://docs.aws.amazon.com/vpc/latest/userguide/AmazonDNS-concepts.html |
| network#t-vpcdns, network#t-phz | DNS support is on by default. DNS hostnames is off in a VPC that you make yourself. Private zones need both | holds | https://docs.aws.amazon.com/vpc/latest/userguide/AmazonDNS-concepts.html |
| network#t-vpcdns, network#t-numbers, network/symptom 14 | 1,024 packets per second for each network interface | holds | https://docs.aws.amazon.com/vpc/latest/userguide/AmazonDNS-concepts.html |
| network#t-vpcdns | Security groups and network ACLs cannot block this server | holds | https://docs.aws.amazon.com/vpc/latest/userguide/vpc-network-acls.html |
| network#t-dhcp | Running instances take a new option set at lease renewal, within a few hours | holds | https://docs.aws.amazon.com/vpc/latest/userguide/DHCPOptionSet.html |
| network/idea 10, network/symptom 4, network#t-phz, network/pattern here/nq-w13 | A name that is missing in the private zone gives NXDOMAIN, with no second try in public DNS | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-considerations.html |
| network/idea 10, network#t-phz, network#t-news, network/pattern here/nq-w13 | The newer setting (public DNS fallback) is off by default and needs the ADVANCED tier | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-public-dns-fallback.html |
| network#t-phz, network#t-news | An advanced hosted zone costs extra | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-tiers.html |
| network#t-res | A Resolver rule wins over a private zone with the same name | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-considerations.html |
| network#t-res, network#t-vpcdns, network#t-phz | Inbound endpoint: from the office into AWS. Outbound endpoint with rules: from the VPC to the office | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html |
| network#t-r53pol | Simple gives all values. Multivalue gives up to 8 healthy ones | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-simple.html , https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-multivalue.html |
| network#t-r53pol | Weighted: the share is the weight divided by the sum. Weight 0 stops the record | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-weighted.html |
| network#t-r53pol | Geolocation without a default record: some users get no answer | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geo.html |
| network#t-r53pol | The list of policies, with AZ affinity and IP-based | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html |
| network#t-r53hc | Every 10 or 30 seconds, code 2xx or 3xx, answer within 2 seconds after the connection, no check of the certificate | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html |
| network#t-r53hc | If everything is unhealthy, Route 53 treats all as healthy | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-problems.html |
| network#t-r53hc | AWS has a prefix list with the addresses of the checkers | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-router-firewall-rules.html |
| network#t-r53hc, network#t-news | Since November 2026: private health checks from inside the VPC, also for the office over VPN or Direct Connect | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-private-endpoints.html , https://aws.amazon.com/about-aws/whats-new/2026/11/route-53-private-endpoint-health-checks/ |
| network#t-news | The older way: a health check that follows a CloudWatch alarm | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html |
| network#t-split | One name with two answers: a public and a private zone with the same name | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-considerations.html |
| network#t-explain, network/pattern sometimes/nq-n3 | After a change, resolvers go on with the old answer until the TTL has run out | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/troubleshooting-new-dns-settings-not-in-effect.html |
| network#t-records | An alias is allowed at the top of a domain, a CNAME is not. An alias to an AWS target costs nothing | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resource-record-sets-choosing-alias-non-alias.html |
| network/pattern partial/nq-p6 | Resolvers can keep the old name servers for up to two days | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/migrate-dns-domain-in-use.html |
| network/idea 9, network#t-ttl, network/pattern sometimes/nq-n3 | Lower the TTL before a change. Old copies stay until they run out | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html |
| network#t-ttl | Java has its own DNS cache, and AWS recommends 5 seconds | holds | https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/jvm-ttl-dns.html |
| network#t-ttl | The addresses of a load balancer change | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html |
| network/symptom 6, network/pattern here/nq-w3 | Works by IP, not by name: DNS support is off, other DNS servers in the option set, or the zone is not linked | holds | https://docs.aws.amazon.com/vpc/latest/userguide/AmazonDNS-concepts.html , https://docs.aws.amazon.com/vpc/latest/userguide/DHCPOptionSetConcepts.html , https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-considerations.html |
| network#t-res | The outbound endpoint needs port 53 with TCP and UDP | holds | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver-overview-forward-vpc-to-network.html |

## Endpoints and PrivateLink

| id | claim in short | result | source |
| --- | --- | --- | --- |
| network#t-gwe, network#t-ife, network/pattern here/nq-w5 | Gateway endpoints exist only for S3 and DynamoDB, are free, and work as a route with a prefix list | holds | https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html |
| network#t-gwe | The same Region only. Not usable over VPN, peering, transit gateway or Direct Connect | holds | https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html |
| network#t-gwe | A security group that limits outgoing traffic must allow port 443 to the prefix list | holds | https://docs.aws.amazon.com/vpc/latest/privatelink/gateway-endpoints.html |
| network#t-gwe | The text of the 403 names the type of policy in your own account. For another account it may only say "Access Denied" | holds | https://docs.aws.amazon.com/AmazonS3/latest/userguide/troubleshoot-403-errors.html |
| network#t-ife, network/pattern here/nq-w5 | Interface endpoint: private address, security group with port 443, private DNS | holds | https://docs.aws.amazon.com/vpc/latest/privatelink/create-interface-endpoint.html |
| network#t-ife, network#t-ping | An interface endpoint does not answer ping | holds | https://docs.aws.amazon.com/vpc/latest/privatelink/create-interface-endpoint.html |
| network#t-ife | It costs money for each hour and for the data | holds | https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-aws-services.html |
| network#t-ife | "The endpoint exists in one zone only" stands as a cause of failure | wrong (misleading): it serves all zones until its own zone fails | https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-aws-services.html |
| network#t-ife | The office can reach S3 through an interface endpoint, but not through a gateway endpoint | holds | https://docs.aws.amazon.com/AmazonS3/latest/userguide/privatelink-interface-endpoints.html |
| network#t-overlap, network#t-elb | PrivateLink with a Network Load Balancer solves overlapping ranges for one service | holds | https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/aws-privatelink.html |
| network#t-overlap | A private NAT gateway plus a load balancer, one direction | holds | https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/private-nat-gateway.html |

## Peering and transit gateway

| id | claim in short | result | source |
| --- | --- | --- | --- |
| network/idea 8, network#t-peer | Peering is not transitive | holds | https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html |
| network#t-peer | A cannot use B's internet gateway, NAT gateway, VPN or gateway endpoint for S3 | holds | https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html |
| network#t-peer | A request ends after 7 days | holds | https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html |
| network#t-peer, network#t-cidr, network#t-vpc, network#t-overlap | Overlapping ranges cannot be peered | holds | https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html |
| network#t-peer | A rule can name a group in the other VPC only in the same Region | holds | https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-security-groups.html |
| network/idea 8, network/symptom 23, network#t-peer, network/pattern partial/nq-p4 | Both sides need a route | holds | https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-routing.html |
| network#t-tgw | AWS suggests peering for fewer than ten VPCs | holds | https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/vpc-peering.html |
| network#t-tgw | The transit gateway needs a subnet in each zone that you use | holds | https://docs.aws.amazon.com/vpc/latest/tgw/tgw-vpc-attachments.html |
| network#t-tgw | It has its own route tables. Appliance mode keeps a connection in one zone | holds | https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html |
| network#t-overlap, network#t-news | 1:1 NAT of the transit gateway gives each network a second range (new since October 22, 2026) | holds | https://docs.aws.amazon.com/vpc/latest/tgw/tgw-nat.html |
| network#t-overlap | "Two networks with the same range cannot talk through a transit gateway either" | outdated, and against row 3 of its own table | https://docs.aws.amazon.com/vpc/latest/tgw/tgw-nat.html |
| network#t-peer | Peering works between accounts and between Regions | holds | https://docs.aws.amazon.com/vpc/latest/peering/what-is-vpc-peering.html |

## Site-to-Site VPN, BGP, Direct Connect, Client VPN

| id | claim in short | result | source |
| --- | --- | --- | --- |
| network#t-s2s | Two tunnels that end in two different zones | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html |
| network#t-s2s | The entry "customer gateway" only describes the device | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/your-cgw.html |
| network#t-s2s | A standard tunnel carries up to 1.25 Gbps, a large one up to 5 Gbps (not on a virtual private gateway) | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html , https://docs.aws.amazon.com/vpn/latest/s2svpn/tunnel-configure.html |
| network#t-s2s | On a transit gateway several tunnels with BGP add up. On a virtual private gateway they do not | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html |
| network#t-up | TunnelState: static VPN is up when the tunnel is up. BGP VPN is up when BGP is established | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-cloudwatch-vpn.html |
| network#t-up, network#t-s2s | Direction of TunnelDataIn and TunnelDataOut. Small values are normal | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-cloudwatch-vpn.html |
| network#t-up | AWS may answer through the other tunnel (asymmetric routing) | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html |
| network#t-ike | By default the customer's device starts the talk | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/initiate-vpn-tunnels.html |
| network#t-ike, network#t-up | UDP 500, IP protocol 50 (ESP), UDP 4500 with NAT | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/FirewallRules.html |
| network#t-ike | A quiet tunnel can go down. A regular ping helps | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/initiate-vpn-tunnels.html |
| network#t-ike | The tunnel log goes to CloudWatch Logs, shows both phases, and says "No proposal chosen" or "TS_UNACCEPTABLE" | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-logs.html |
| network#t-ike | Two phases: first the safe channel, then the encryption and the traffic selectors | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-logs.html , https://docs.aws.amazon.com/vpn/latest/s2svpn/tunnel-configure.html |
| network#t-bgp | BGP uses TCP port 179 | holds | https://www.rfc-editor.org/rfc/rfc4271.html |
| network#t-bgp | More than 100 ranges to a virtual private gateway end the session | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html , https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-logs.html |
| network#t-bgp | Command and field AcceptedRouteCount | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-vpn-connections.html |
| network#t-bgp | OSPF is used inside one network | holds | https://www.rfc-editor.org/rfc/rfc1812.html |
| network#t-dx, network#t-bgp | With the same range, AWS prefers Direct Connect over the VPN | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html |
| network#t-dx | Private, public and transit virtual interfaces, each with its own VLAN | holds | https://docs.aws.amazon.com/directconnect/latest/UserGuide/WorkingWithVirtualInterfaces.html |
| network#t-dx, network#t-news | Default 100 IPv4 and 100 IPv6 routes, each up to 1,000. More than allowed: BGP goes down | holds | https://docs.aws.amazon.com/directconnect/latest/UserGuide/prefix-controls.html , https://docs.aws.amazon.com/directconnect/latest/UserGuide/limits.html |
| network#t-dx | Not encrypted by default. A VPN over the line or MACsec | holds | https://docs.aws.amazon.com/directconnect/latest/UserGuide/encryption-in-transit.html |
| network#t-cvpn | Everything is denied until there is an authorization rule | holds | https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/cvpn-working-rules.html |
| network#t-cvpn | A route is needed for each linked subnet, or access is only sometimes there | holds | https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/intermittent-access.html |
| network#t-cvpn | An expired server certificate or revocation list stops everybody | holds | https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/client-cannot-connect.html |
| network#t-cvpn, network#t-news | It can be linked to a transit gateway, and then the server sees the address of the user | holds | https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/cvpn-tgw.html |
| network/symptom 22, network/idea 14 | Tunnel up, no traffic: routes, security groups and network ACLs decide. The ranges in the tunnel must fit on both sides | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/tunnel-configure.html , https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html , https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-logs.html |
| network#t-s2s | It ends at a virtual private gateway or at a transit gateway | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/how_it_works.html |
| network#t-s2s, network#t-bgp | Console: the state of the tunnels is under "Tunnel details" | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-overview-vpn.html |
| network#t-cvpn | If names do not resolve, check the DNS servers of the endpoint | holds | https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/no-internet-access.html |
| network/pattern here/nq-w4 | With split tunnel, only the networks in the route table of the endpoint go through the VPN | holds | https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/split-tunnel-vpn.html |

## MTU

| id | claim in short | result | source |
| --- | --- | --- | --- |
| network/idea 13, network#t-mtu, network#t-numbers | 9001 inside a VPC, 1500 through an internet gateway | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/network_mtu.html |
| network#t-mtu, network#t-tgw, network#t-numbers | 8500 through a transit gateway and through peering between Regions | holds | https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-quotas.html , https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html |
| network#t-mtu, network#t-numbers, network/pattern sometimes/nq-n4 | Site-to-Site VPN: MTU 1446, segment size 1406, some algorithms need less, no path MTU discovery | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html |
| network/pattern sometimes/nq-n4, network#t-mtu | The fix is a smaller segment size on the VPN device | holds | https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-best-practice.html |
| network/idea 13, network#t-mtu | Allow ICMP type 3 code 4 | holds | https://docs.aws.amazon.com/vpc/latest/userguide/path_mtu_discovery.html |
| network#t-mtu | tracepath shows the packet size along the path | holds | https://man7.org/linux/man-pages/man8/tracepath.8.html |

## Load balancers

| id | claim in short | result | source |
| --- | --- | --- | --- |
| network/idea 11, network/symptom 9, network#t-5xx, network#t-http, network/pattern here/nq-w9 | 502: refused, closed too early, broken answer or header, failed TLS handshake | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html |
| network/idea 11, network/symptom 10, network#t-5xx | 503: no registered targets, or none in use | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html |
| network/idea 11, network/symptom 11, network#t-5xx, network#t-path, network/pattern here/nq-w9 | 504: no connection in 10 seconds, no answer in the idle timeout, or a network ACL blocks the replies | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html |
| network#t-5xx, network#t-numbers, network/pattern sometimes/nq-n6, network/pattern sometimes/nq-n7, network/pattern here/nq-w9 | The idle timeout of an ALB is 60 seconds by default | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html |
| network/pattern sometimes/nq-n7 | The app's keep-alive time should be longer than the idle timeout | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html |
| network#t-numbers, network/pattern sometimes/nq-n6 | An NLB drops a quiet TCP connection after 350 seconds by default | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/network/update-idle-timeout.html |
| network/idea 12, network#t-tg | Target.Timeout, Target.ResponseCodeMismatch, Target.FailedHealthChecks and what they mean | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html |
| network#t-tg | By default the ALB wants a 200 | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html |
| network#t-tg | If all targets are unhealthy, the ALB sends traffic to all of them (fail open) | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html |
| network#t-tg | Health check logs exist and are off by default | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-health-check-logs.html |
| network/symptom 9, network#t-http, network#t-5xx | HTTPCode_ELB_5XX_Count comes from the ALB, HTTPCode_Target_5XX_Count from the app | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html |
| network#t-5xx, network/pattern sometimes/nq-n2, network/pattern sometimes/nq-n7 | The access log is off by default. target_processing_time is -1 without an answer | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html |
| network#t-5xx, network#t-news | ALB logs can go to CloudWatch Logs too | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-logs.html |
| network#t-news | An ALB can rewrite the path and the host name | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-transforms.html |
| network#t-elb | Targets in a zone that is not turned on get no traffic | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html |
| network#t-elb, network/pattern sometimes/nq-n9 | Across zones: on for the ALB, off by default for NLB and GWLB | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html |
| network#t-elb | 2 targets against 8: 25 percent each against 6.25 percent each | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html |
| network#t-elb | An NLB made without a security group cannot get one later | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-security-groups.html |
| network#t-elb, network#t-lb47, network#t-openq | An NLB has one fixed address in each zone | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html |
| network#t-elb | The GWLB works at layer 3, for all IP traffic, through an endpoint | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html |
| network#t-lb47, network#t-proxy | X-Forwarded-For. One TCP connection stays on one target | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html |
| network/pattern sometimes/nq-n2 | Round robin is the default | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html |
| network/pattern partial/nq-p7 | Draining takes 300 seconds by default | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html |
| network/pattern sometimes/nq-n14 | Sticky sessions work with a cookie | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html |
| network#t-tls, network/pattern here/nq-w10 | A client without SNI gets the default certificate | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/https-listener-certificates.html |
| network/symptom 7 | Warning about the name: the name in the request is not on the certificate | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html |
| network/symptom 12, network/symptom 13 | The reason code separates no answer from a wrong answer. The error metrics can be split by zone and target group | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html , https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html |
| network/symptom 20 | X-Forwarded-Proto tells the app that the user came with https, so that its redirects are right | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/x-forwarded-headers.html |
| network#t-5xx | TargetResponseTime: the time until the target starts its answer | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html |
| network#t-lb47 | The web firewall (AWS WAF) works with an ALB. An NLB is not on its list | holds | https://docs.aws.amazon.com/waf/latest/developerguide/how-aws-waf-works-resources.html |

## CloudFront, API Gateway, Lambda

| id | claim in short | result | source |
| --- | --- | --- | --- |
| network#t-cf | A copy is kept for 24 hours by default | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html |
| network#t-cf | Causes of a 502: TLS, expired or wrong certificate, closed port, DNS | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html |
| network#t-cf, network#t-path | Causes of a 504: firewall or slow origin | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-504-gateway-timeout.html |
| network#t-cf | Causes of a 403: name not added, S3, web firewall | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-403-permission-denied.html |
| network#t-cf | The certificate must be in us-east-1 | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cnames-and-https-requirements.html |
| network#t-cf | AWS recommends versions in file names | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Invalidation.html |
| network#t-methods | CloudFront can be set to GET and HEAD only | holds | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesCacheBehavior.html |
| network#t-apigw, network#t-numbers | 29 seconds is the normal limit of a REST API integration | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html |
| network#t-methods | API Gateway takes at most 10 MB | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html |
| network#t-apigw, network#t-methods | 403 "Missing Authentication Token" also for an unknown path or method. Codes 401, 403, 413, 429, 504 | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/supported-gateway-response-types.html |
| network#t-apigw | 502 when the Lambda function fails or answers in a wrong format | holds | https://docs.aws.amazon.com/lambda/latest/dg/services-apigateway-errors.html |
| network#t-apigw | With private DNS on, the VPC cannot reach public APIs under their normal names | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-private-apis.html |
| network#t-apigw | For a Regional API, use an alias record and not a CNAME in this case | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-regional-api-custom-domain-create.html |
| network#t-apigw | VPC link to a load balancer | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-vpc-links-v2.html |
| network#t-apigw | Latency and IntegrationLatency | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-metrics-and-dimensions.html |
| network#t-lambda, network/pattern here/nq-w14 | A public subnet gives a function no internet and no public address | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html |
| network#t-lambda, network/pattern here/nq-w14 | The way out is a private subnet with a NAT gateway | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html |
| network#t-lambda | After 14 quiet days the function is inactive, and the next call fails | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc.html |
| network#t-lambda, network/idea 6 | The network ACL must allow 1024 to 65535 for Lambda | holds | https://docs.aws.amazon.com/lambda/latest/dg/troubleshooting-networking.html |
| network#t-numbers, network#t-news | Lambda: 3 seconds by default, 30 minutes at most | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html |
| network/symptom 14 | Lambda has the metric Throttles | holds | https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html |
| network#t-lambda, network#t-depnet | The log says "Task timed out after 3.01 seconds" | holds | https://docs.aws.amazon.com/lambda/latest/dg/configuration-vpc-internet.html |
| network#t-apigw | A private API needs a resource policy that lets the VPC or the endpoint in | holds | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-private-api-create.html , https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-private-apis.html |
| network/pattern here/nq-w16 | A CDN in front must pass on OPTIONS, Origin and the two Access-Control-Request headers | holds | https://docs.aws.amazon.com/AmazonS3/latest/userguide/cors-troubleshooting.html |
| network/pattern here/nq-w7 | A machine image must be copied to the new Region | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/CopyingAMIs.html |

## Containers and deployment

| id | claim in short | result | source |
| --- | --- | --- | --- |
| network#t-ctr | The grace period of an ECS service is 0 by default | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/troubleshoot-service-load-balancers.html |
| network#t-ctr | The console keeps a stopped task for one hour | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/stopped-task-errors.html |
| network#t-ctr, network#t-docker | awsvpc on EC2 machines: no public address, NAT gateway needed, target type ip | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task-networking-awsvpc.html |
| network#t-k8s | ClusterIP is the normal type. NodePort uses 30000 to 32767 | holds | https://kubernetes.io/docs/concepts/services-networking/service/ |
| network#t-k8s | An Ingress needs a controller | holds | https://kubernetes.io/docs/concepts/services-networking/ingress/ |
| network#t-k8s | Without a network policy everything is allowed. A policy has only allow rules | holds | https://kubernetes.io/docs/concepts/services-networking/network-policies/ |
| network#t-k8s | The short name works in the same namespace. From another one it is orders.shop | holds | https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/ |
| network#t-k8s | kubectl get endpointslices with the label kubernetes.io/service-name | holds | https://kubernetes.io/docs/tasks/debug/debug-application/debug-service/ |
| network#t-k8s | EKS: the controller makes an ALB for an Ingress and an NLB for a Service | holds | https://docs.aws.amazon.com/eks/latest/userguide/aws-load-balancer-controller.html |
| network#t-k8s | Target type instance is the default and uses the NodePort. Type ip goes to the pods | holds | https://docs.aws.amazon.com/eks/latest/userguide/alb-ingress.html |
| network#t-k8s | Without the controller, a Service of type LoadBalancer gets a Classic Load Balancer | holds | https://docs.aws.amazon.com/eks/latest/userguide/network-load-balancing.html |
| network#t-k8s | Network policies in EKS must be switched on | holds | https://docs.aws.amazon.com/eks/latest/userguide/cni-network-policy-configure.html |
| network#t-docker | Normal bridge network: containers find each other only by IP address. Own network: also by name | holds | https://docs.docker.com/engine/network/drivers/bridge/ |
| network#t-docker | -p 8080:80, and -p 127.0.0.1:8080:80 only for the machine itself | holds | https://docs.docker.com/engine/network/port-publishing/ |
| network#t-depnet | CodeDeploy: skipped steps, two endpoints, `:enable_auth_policy:` | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html , https://docs.aws.amazon.com/codedeploy/latest/userguide/vpc-endpoints.html |
| network#t-depnet | The names codedeploy-commands and codedeploy-commands-secure | holds | https://docs.aws.amazon.com/general/latest/gr/codedeploy.html |
| network#t-depnet | ResourceInitializationError and CannotPullContainer | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/resource-initialization-error.html , https://docs.aws.amazon.com/AmazonECS/latest/developerguide/task_cannot_pull_image.html |
| network#t-depnet | Pulling an image from ECR needs S3 too | holds | https://docs.aws.amazon.com/AmazonECR/latest/userguide/vpc-endpoints.html |
| network#t-depnet | NodeCreationFailure | holds | https://docs.aws.amazon.com/eks/latest/userguide/troubleshooting.html |
| network#t-depnet | Elastic Beanstalk: the wait condition fails | holds | https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/troubleshooting.html |
| network#t-depnet | cfn-signal: the signal does not arrive | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/troubleshooting.html |
| network/pattern partial/nq-p2 | User data runs only at the first boot by default | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html |
| network/pattern partial/nq-p2 | Terraform does not roll back. The replace option makes the object new | holds | https://developer.hashicorp.com/terraform/cli/commands/apply , https://developer.hashicorp.com/terraform/cli/state/taint |
| network/pattern partial/nq-p7 | A CodeDeploy rollback is a new deployment | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html |
| network#t-ctr | A node can run out of addresses, and then no more pods fit on it | holds | https://docs.aws.amazon.com/eks/latest/userguide/cni-increase-ip-addresses.html |
| network#t-ctr | The load balancer must cover the zones of the tasks | holds | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/troubleshoot-service-load-balancers.html |
| network#t-docker | Network mode host: no address of its own, the real port of the app | holds | https://docs.docker.com/engine/network/drivers/host/ |
| network#t-k8s | With EKS Auto Mode, AWS does the load balancer part | holds | https://docs.aws.amazon.com/eks/latest/userguide/network-load-balancing.html |
| network#t-depnet | CodeDeploy says "too many individual instances failed deployment" when all steps are skipped. The agent must know the proxy | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html |

## Certificates and TLS

| id | claim in short | result | source |
| --- | --- | --- | --- |
| network#t-tls, network#t-news | An ACM public certificate is valid for 198 days, before it was 395 | holds | https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html , https://aws.amazon.com/about-aws/whats-new/2026/02/aws-certificate-manager-updates-default/ |
| network#t-news | Email validation: no new ones after March 31, 2027, no renewals after September 30, 2027 | holds | https://aws.amazon.com/blogs/security/aws-certificate-manager-will-discontinue-email-validation-to-prove-domain-validation-for-certificates/ |
| network#t-tls | The CNAME for the proof must stay in DNS. An expired certificate is not renewed | holds | https://docs.aws.amazon.com/acm/latest/userguide/troubleshooting-renewal.html , https://docs.aws.amazon.com/acm/latest/userguide/check-certificate-renewal-status.html |
| network/pattern here/nq-w7 | ACM certificates belong to one Region | holds | https://docs.aws.amazon.com/acm/latest/userguide/managed-renewal.html |
| network#t-tls, network/pattern here/nq-w10 | A wildcard covers one level and not the top of the domain | holds | https://docs.aws.amazon.com/acm/latest/userguide/acm-concepts.html |
| network#t-deeper | TLS 1.3 needs one round trip | holds | https://www.rfc-editor.org/rfc/rfc8446.html |
| network#t-deeper | The client says the name in TLS (SNI) | holds | https://www.rfc-editor.org/rfc/rfc6066.html |
| network#t-openssl | s_client sends the name by itself, but not with an IP address or in old versions | holds | https://docs.openssl.org/master/man1/openssl-s_client/ |
| network#t-openssl | "unable to get local issuer certificate": chain not complete or authority not known | holds | https://docs.openssl.org/master/man3/X509_STORE_CTX_get_error/ |
| network/drill 4 (curl group), network#t-tls | x509 -enddate prints notAfter. -ext subjectAltName works on Linux (the macOS version has no -ext, tested) | holds | https://docs.openssl.org/master/man1/openssl-x509/ |
| network#t-deeper | Firefox tries https first and falls back to http | holds, but no source named in the text says it | https://www.firefox.com/en-US/firefox/136.0/releasenotes/ |
| network#t-deeper | Chrome asks before http by default since version 154 | holds, but no source named in the text says it | https://developer.chrome.com/release-notes/154 |

## TCP, UDP, DNS and HTTP rules

| id | claim in short | result | source |
| --- | --- | --- | --- |
| network#t-handshake, network/symptom 2, network/idea 2 | A closed port answers with a reset, which is "connection refused" | holds | https://www.rfc-editor.org/rfc/rfc9293.html |
| network#t-close, network#t-ss, network/drill 3 (ss) | What CLOSE-WAIT, TIME-WAIT and SYN-SENT mean. Window, sequence number | holds | https://www.rfc-editor.org/rfc/rfc9293.html |
| network#t-numbers | A lost first packet costs 1, 2 or 3 seconds more: SYN again after 1, 1, 1, 1, 1, 2, 4 seconds | holds | https://docs.kernel.org/networking/ip-sysctl.html |
| network#t-numbers | Linux waits 5 seconds before it asks the next DNS server | holds | https://man7.org/linux/man-pages/man5/resolv.conf.5.html |
| network#t-tcpudp, network#t-deeper | Long DNS answers move to TCP | holds | https://www.rfc-editor.org/rfc/rfc1035.html |
| network#t-tcpudp | "If a firewall allows only one of them, some names work and some do not" | wrong in one of the two cases: with TCP only, normal lookups fail | https://www.rfc-editor.org/rfc/rfc1123.html |
| network#t-tcpudp | HTTP/3 runs over UDP, and clients go back to TCP | holds | https://www.rfc-editor.org/rfc/rfc9114.html |
| network#t-layers | The TCP/IP model has four layers | holds | https://www.rfc-editor.org/rfc/rfc1122.html |
| network#t-dns | Recursive and iterative questions | holds | https://www.rfc-editor.org/rfc/rfc1034.html |
| network#t-ttl, network#t-records | "No such name" is kept too. The SOA record says how long | holds | https://www.rfc-editor.org/rfc/rfc2308.html |
| network#t-dhcp | Discover, offer, request, acknowledge. The device asks again at half of the lease | holds | https://www.rfc-editor.org/rfc/rfc2131.html |
| network#t-arp, network#t-switch | ARP finds the MAC address in the same network | holds | https://www.rfc-editor.org/rfc/rfc826.html |
| network#t-trace | Each router lowers the TTL by one | holds | https://www.rfc-editor.org/rfc/rfc791.html |
| network#t-http, network#t-methods, network#t-req, network/pattern here/nq-r3 | 401, 403, 405, 413, 415, and which methods are idempotent | holds | https://www.rfc-editor.org/rfc/rfc9110.html |
| network#t-http, network/pattern here/nq-r3 | 429 means too many requests | holds | https://www.rfc-editor.org/rfc/rfc6585.html |
| network#t-proxy | A proxy that wants a sign-in answers 407 | holds | https://www.rfc-editor.org/rfc/rfc9110.html |
| network/pattern partial/nq-p13 | 202 means accepted, but not finished | holds | https://www.rfc-editor.org/rfc/rfc9110.html |
| network#t-req | HTTP/2 uses :method, :path and :authority | holds | https://www.rfc-editor.org/rfc/rfc9113.html |
| network/symptom 17, network#t-methods, network/pattern here/nq-w16 | CORS: preflight with OPTIONS for DELETE or JSON, header Access-Control-Allow-Origin | holds | https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS |
| network/symptom 4, network#t-dns, network#t-dig, network/pattern here/nq-w3 | NXDOMAIN: the name does not exist. Empty answer: the name exists, but not with this type | holds | https://www.rfc-editor.org/rfc/rfc1035.html , https://www.rfc-editor.org/rfc/rfc2308.html |
| network/symptom 5, network#t-dns, network#t-dig | SERVFAIL: the server could not get an answer because of a problem with a name server (dig and nslookup also tested) | holds | https://www.rfc-editor.org/rfc/rfc1035.html |
| network#t-methods | PATCH is not idempotent | holds | https://www.rfc-editor.org/rfc/rfc5789.html |
| network#t-req | AWS puts a request ID into its answers, and support can find the call with it | holds | https://docs.aws.amazon.com/AmazonS3/latest/userguide/get-request-ids.html |
| network#t-close | "Connection reset by peer" is the text for a reset (text of the system also tested) | holds | https://www.rfc-editor.org/rfc/rfc9293.html |

## Tools

| id | claim in short | result | source |
| --- | --- | --- | --- |
| network#t-curl, network#t-open, network/symptom 3 | "Could not resolve host" is a DNS error. curl exit codes 6, 7, 28 and 60 (7 also tested) | holds | https://curl.se/libcurl/c/libcurl-errors.html |
| curl commands and drills, network#t-curl, network#t-ttl | --resolve, --max-redirs, -I sends HEAD, -k, and the -w fields count from the start (-w tested) | holds | https://curl.se/docs/manpage.html |
| network#t-proxy | curl ignores HTTP_PROXY in capitals | holds | https://curl.se/docs/manpage.html |
| network#t-handshake | "Connected to" in older curl, "Established connection to" in newer versions | holds | https://github.com/curl/curl/blob/master/lib/connect.c |
| nc commands and drills, network#t-nc | nc -vz, -w 5, -u, "succeeded" (also tested) | holds | https://man.openbsd.org/nc.1 |
| dig commands and drills, network#t-dig, network#t-nslookup | dig @server, +trace, +short, -x, and nslookup with a server at the end | holds | https://bind9.readthedocs.io/en/latest/manpages.html |
| network/drill 3 (dig group), network#t-dig | 127.0.0.53 is systemd-resolved, and it reads /etc/hosts too | holds | https://man7.org/linux/man-pages/man8/systemd-resolved.service.8.html |
| getent command and drill | getent ahosts uses the system's own lookup | holds | https://man7.org/linux/man-pages/man1/getent.1.html |
| ss commands and drills, network#t-ss | ss -ltnp, -tan, -s, -ti. rtt is in milliseconds | holds | https://man7.org/linux/man-pages/man8/ss.8.html |
| network/symptom 16, network/drill 7, network#t-mtu, network#t-ping | ping -M do -s 1472 plus 28 bytes is 1500 | holds | https://man7.org/linux/man-pages/man8/ping.8.html |
| traceroute command and drill, network#t-trace | traceroute -T -p 443 uses TCP | holds | https://man7.org/linux/man-pages/man8/traceroute.8.html |
| mtr command and drill, network#t-trace | mtr -rw. Loss at one step that does not go on is harmless | holds | https://github.com/traviscross/mtr |
| network#t-iperf, iperf3 command | Port 5201, -s, -c, -P 10, -t 30, -R | holds | https://software.es.net/iperf/invoking.html |
| network#t-tcpdump, tcpdump command and drills, network#t-close | [S], [S.], [F.], [R], -n, -i any, -c 20, -w file | holds | https://www.tcpdump.org/manpages/tcpdump.1.html |
| ip drills, network#t-arp, network#t-switch | ip neigh with FAILED and INCOMPLETE | holds | https://man7.org/linux/man-pages/man8/ip-neighbour.8.html |
| ip drills | ip route get names the router, the interface and the sender address | holds | https://man7.org/linux/man-pages/man8/ip-route.8.html |
| network#t-dhcp, network/drill 3 (dig group) | resolvectl status shows the real DNS server | holds | https://man7.org/linux/man-pages/man1/resolvectl.1.html |
| network#t-dhcp | ipconfig /all and /renew | holds | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig |
| network#t-tcpdump | Traffic Mirroring copies the packets of a network interface | holds | https://docs.aws.amazon.com/vpc/latest/mirroring/what-is-traffic-mirroring.html |
| network/command 1 (dig), network/command 2 (dig), network/command 3 (dig), network/drill 1 (dig), network/drill 2 (dig), network/drill 5 (dig), network/drill 6 (dig) | The status, the TTL between the name and IN, @server, +trace from the root servers, -x asks for the PTR record (tested with a small DNS server on this machine, +trace only read) | holds | https://bind9.readthedocs.io/en/latest/manpages.html |
| network#t-nslookup, network/command 5 (dig) | nslookup prints "Non-authoritative answer" and no TTL (tested) | holds | https://bind9.readthedocs.io/en/latest/manpages.html |

## AWS commands (flags, filters and fields)

| id | claim in short | result | source |
| --- | --- | --- | --- |
| network/command 1 (aws), network/drill 3 (aws), network#t-subnet, network#t-depnet | ec2 describe-route-tables, filter association.subnet-id. An empty list means the main table | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-route-tables.html |
| network/command 3 (aws), network#t-sgnacl | ec2 describe-network-acls, filter association.subnet-id | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-network-acls.html |
| network#t-natgw | ec2 describe-nat-gateways uses --filter (without s) | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-nat-gateways.html |
| network#t-igw | ec2 describe-internet-gateways, filter attachment.vpc-id | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-internet-gateways.html |
| network#t-sgnacl | ec2 describe-security-group-rules, filter group-id | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-security-group-rules.html |
| network#t-eni | ec2 describe-network-interfaces, filter addresses.private-ip-address | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-network-interfaces.html |
| network#t-vpcdns | ec2 describe-vpc-attribute --attribute enableDnsHostnames | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-vpc-attribute.html |
| network#t-cidr, network#t-review | ec2 describe-subnets, field AvailableIpAddressCount | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-subnets.html |
| network#t-overlap | ec2 describe-vpcs, field CidrBlockAssociationSet | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-vpcs.html |
| network#t-tgw | ec2 search-transit-gateway-routes, filter state=active | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/search-transit-gateway-routes.html |
| network#t-cvpn | ec2 describe-client-vpn-authorization-rules and describe-client-vpn-routes | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-client-vpn-authorization-rules.html , https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-client-vpn-routes.html |
| network#t-ra | ec2 create-network-insights-path and start-network-insights-analysis | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/create-network-insights-path.html , https://docs.aws.amazon.com/cli/latest/reference/ec2/start-network-insights-analysis.html |
| network#t-naa | ec2 start-network-insights-access-scope-analysis | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/start-network-insights-access-scope-analysis.html |
| network/symptoms 10 and 12, network/command 4 (aws), network/drill 2 (aws), network#t-tg | elbv2 describe-target-health with Target.Id, State and Reason | holds | https://docs.aws.amazon.com/cli/latest/reference/elbv2/describe-target-health.html |
| network#t-lb47, network#t-elb | elbv2 describe-load-balancers and describe-listeners | holds | https://docs.aws.amazon.com/cli/latest/reference/elbv2/describe-load-balancers.html , https://docs.aws.amazon.com/cli/latest/reference/elbv2/describe-listeners.html |
| network#t-dx | directconnect describe-virtual-interfaces and list-virtual-interface-routes | holds | https://docs.aws.amazon.com/cli/latest/reference/directconnect/describe-virtual-interfaces.html , https://docs.aws.amazon.com/cli/latest/reference/directconnect/list-virtual-interface-routes.html |
| network#t-r53pol, network#t-r53hc, network#t-records | route53 test-dns-answer, get-health-check-status, list-resource-record-sets | holds | https://docs.aws.amazon.com/cli/latest/reference/route53/test-dns-answer.html , https://docs.aws.amazon.com/cli/latest/reference/route53/get-health-check-status.html , https://docs.aws.amazon.com/cli/latest/reference/route53/list-resource-record-sets.html |
| network#t-phz | route53 list-hosted-zones-by-vpc needs --vpc-id and --vpc-region | holds | https://docs.aws.amazon.com/cli/latest/reference/route53/list-hosted-zones-by-vpc.html |
| network#t-res | route53resolver list-resolver-endpoints, list-resolver-rules, list-resolver-rule-associations | holds | https://docs.aws.amazon.com/cli/latest/reference/route53resolver/index.html |
| network#t-ga | globalaccelerator always needs --region us-west-2 | holds | https://docs.aws.amazon.com/cli/latest/reference/globalaccelerator/index.html |
| network#t-lambda | lambda get-function-configuration, field VpcConfig | holds | https://docs.aws.amazon.com/cli/latest/reference/lambda/get-function-configuration.html |
| network#t-ctr | ecs describe-services (events) and describe-tasks (stoppedReason) | holds | https://docs.aws.amazon.com/cli/latest/reference/ecs/describe-services.html , https://docs.aws.amazon.com/cli/latest/reference/ecs/describe-tasks.html |
| network/drill 1 (aws) | sts get-caller-identity needs no permission | holds | https://docs.aws.amazon.com/STS/latest/APIReference/API_GetCallerIdentity.html |
| network/pattern here/nq-w15 | aws configure list shows where the credentials come from | holds | https://docs.aws.amazon.com/cli/latest/reference/configure/list.html |
| network#t-ip | ec2 describe-instances, fields PrivateIpAddress and PublicIpAddress | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-instances.html |
| network/command 2 (aws) | ec2 describe-security-groups --group-ids | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-security-groups.html |
| network#t-dhcp, network#t-eip | ec2 describe-dhcp-options and describe-addresses | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-dhcp-options.html , https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-addresses.html |
| network#t-ife, network#t-depnet, network#t-peer | ec2 describe-vpc-endpoints and describe-vpc-peering-connections | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-vpc-endpoints.html , https://docs.aws.amazon.com/cli/latest/reference/ec2/describe-vpc-peering-connections.html |
| network#t-tls | acm describe-certificate --certificate-arn | holds | https://docs.aws.amazon.com/cli/latest/reference/acm/describe-certificate.html |

## AWS tools for finding faults, and the rest

| id | claim in short | result | source |
| --- | --- | --- | --- |
| network#t-ra | Reads the settings, sends no packets, IPv4 only, one Region, does not see the health of targets | holds | https://docs.aws.amazon.com/vpc/latest/reachability/how-reachability-analyzer-works.html |
| network#t-ra | Code ENI_SG_RULES_MISMATCH | holds | https://docs.aws.amazon.com/vpc/latest/reachability/explanation-codes.html |
| network#t-ra | Each run costs money | holds | https://docs.aws.amazon.com/vpc/latest/reachability/what-is-reachability-analyzer.html |
| network#t-naa | Network Access Analyzer sends no packets and does not show every path | holds | https://docs.aws.amazon.com/vpc/latest/network-access-analyzer/how-network-access-analyzer-works.html |
| network#t-close, network#t-mon | Network Flow Monitor needs an agent, and shows retransmissions, delay and "Degraded" | holds | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-NetworkFlowMonitor-What-is-NetworkFlowMonitor.html |
| network#t-mon | What the four monitors look at | holds | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-Network-Monitoring-Sections.html |
| network#t-mon | Infrastructure Performance shows the past delay between zones and Regions without a monitor | holds | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-InfrastructurePerformance-How-It-Works.html |
| network#t-iperf | One connection gets at most 5 Gbps in the normal case. Smaller types have credits for extra bandwidth | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html |
| network#t-ping | An RDS database does not answer ping | holds | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html |
| network#t-ping, network/pattern here/nq-w11 | A security group blocks ping until a rule allows it | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-rules-reference.html |
| network#t-ga | Global Accelerator gives two fixed addresses | holds | https://docs.aws.amazon.com/global-accelerator/latest/dg/introduction-how-it-works.html |
| network#t-review | Trusted Advisor: all checks only with Business Support+ or a higher plan | holds | https://docs.aws.amazon.com/awssupport/latest/user/trusted-advisor.html |
| network#t-review | Checks for NAT gateways, VPN tunnels and load balancers in one zone | holds | https://docs.aws.amazon.com/awssupport/latest/user/fault-tolerance-checks.html |
| network#t-review | A game day is planned, and everybody knows the time | holds | https://docs.aws.amazon.com/wellarchitected/latest/framework/rel12-bp05.html |
| network/pattern here/nq-w15 | IMDS: the hop limit 1 is a problem in containers, 2 is the fix | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-options.html |
| network/pattern here/nq-w17 | Amazon Time Sync is at 169.254.169.123 | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configure-ec2-ntp.html |
| network/symptom 18, network/pattern here/nq-w17 | "Signature expired" comes from a wrong clock | holds | https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_sigv-troubleshooting.html |
| network/pattern here/nq-w17 | S3 calls it RequestTimeTooSkewed | holds | https://docs.aws.amazon.com/AmazonS3/latest/API/API_Error.html |
| network/pattern here/nq-w17 | The CodeDeploy agent fails with a wrong clock, and the steps are skipped | holds | https://docs.aws.amazon.com/codedeploy/latest/userguide/troubleshooting-deployments.html |
| network/pattern here/nq-r3 | "expired credentials give a 403 too" | wrong for S3 (400). It holds for STS, Lambda and DynamoDB | https://docs.aws.amazon.com/AmazonS3/latest/API/API_Error.html |
| network/pattern here/nq-r3 | Listing a bucket and reading a file are two permissions | holds | https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html |
| network/pattern partial/nq-p13 | A copy in S3 can answer 200 and still carry an error in the body. The SDKs find it and try again | holds | https://docs.aws.amazon.com/AmazonS3/latest/API/API_CopyObject.html |
| network/pattern partial/nq-p13 | An SQS batch call can answer 200 although some messages failed | holds | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SendMessageBatch.html |
| network/pattern sometimes/nq-n14 | Each server has its own key for the login cookie, unless they share it | holds | https://learn.microsoft.com/en-us/aspnet/core/host-and-deploy/web-farm |
| network#t-ra | Console: Network Manager, Reachability Analyzer | holds | https://docs.aws.amazon.com/vpc/latest/reachability/getting-started.html |

## Statements about the interview

| id | claim in short | result | source |
| --- | --- | --- | --- |
| network#t-limit | A support candidate with an offer reported deeper and deeper questions in 2024 | holds | https://www.goodjob.life/experiences/6956558e8814aca60b5d6dac |
| network#t-review | The job posting asks for proactive reviews with the Well-Architected Framework | holds | https://atoz.amazon/en-us/jobs/job/10619181 |
| network#t-stories | Say "I" and not "we", and give numbers | holds | https://www.aboutamazon.com/news/workplace/amazon-interview-guide |
| network#t-stories | A candidate who was hired in 2025 was asked for the exact command and the name of a setting | unclear (not read, see below) | https://interview.tw/c/QOLX |
| network#t-stories | A candidate was told to prepare 12 to 16 different stories | unclear (not read, see below) | https://interview.tw/c/QOLX |

## True, but good to know

- "350 seconds" can have a third cause besides the NAT gateway and the Network Load Balancer. On the newest EC2 instance types (Nitro version 6 and later) the network interface itself also forgets a quiet connection after 350 seconds by default. https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html
- The 1,024 packets per second to the DNS server of the VPC are shared with requests for instance metadata, for the time and for Windows licenses. https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html
- A lost first packet: the row in network#t-numbers fits kernels that have tcp_syn_linear_timeouts. Kernels without it double the pause each time, so the extra time there is 1, 3 or 7 seconds. https://docs.kernel.org/networking/ip-sysctl.html
- "succeeded" is the word of the OpenBSD version of nc, and the nc on a Mac prints it too (tested). The package list of Amazon Linux 2023 has another version, nmap-ncat. It prints "Ncat: Connected to ..." for an open port. https://docs.aws.amazon.com/linux/al2023/release-notes/all-packages-AL2023.10.html and https://github.com/nmap/nmap/blob/master/ncat/ncat_connect.c
- 198 days is right for the normal public certificate of ACM. There is also a separate kind, the Amazon N2 certificate, with 395 or 98 days. https://docs.aws.amazon.com/acm/latest/userguide/acm-amazon-n2-characteristics.html
- True, but none of the links named in that place says it. Better links: network#t-vpc, overlapping ranges cannot be peered (https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html). network/pattern here/nq-w9, 60 seconds is the default (https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-load-balancer-attributes.html). network/symptom 14, the metric Throttles of a function (https://docs.aws.amazon.com/lambda/latest/dg/monitoring-metrics-types.html). network#t-ra, each run costs money (https://docs.aws.amazon.com/vpc/latest/reachability/what-is-reachability-analyzer.html). network#t-flow, 17 is UDP and 1 is ICMP (https://docs.aws.amazon.com/vpc/latest/userguide/security-group-rules.html). network#t-handshake, the words that curl prints (https://github.com/curl/curl/blob/master/lib/connect.c).
- Changes of 2025 and 2026: read in the document histories of VPC, transit gateway, VPN, Client VPN, Route 53, the load balancers, PrivateLink, Reachability Analyzer, API Gateway, CloudFront and EC2, and in the list of announcements on aws.amazon.com/new. Apart from the findings, nothing there makes a sentence of the text out of date.
- All 311 links in the text were opened and work, apart from example addresses and the three sites below.

## Parts that were not reached

- Everything was read, and every topic, idea, symptom, command, drill and pattern question has at least one row, with these exceptions: network/idea 15, the three pattern lines and network#t-roleplay. They give advice and contain no fact that can be looked up.
- Not every sentence has a row. Left out are general reasoning in the spoken answers, advice on how to talk to a customer, and simple sentences that follow from a row. The topics tagged (less) and (skip) have fewer rows than the others.
- The question "does the link named in the text prove the sentence?" was asked for every row of the topics, ideas, symptoms and pattern questions. It was not asked for the commands and drills, and not for the sentences without a row.
- What the AWS commands really print was compared with the examples in the reference. Names in the AWS console were compared with the documentation, not with the console.

## What could not be checked, and why

- interview.tw: its robots.txt does not allow this kind of reader. So these claims in network#t-stories are open: hired in 2025, asked for the exact command and the name of a setting, and 12 to 16 different stories.
- linkedin.com (an AWS interviewer's public advice, 2020, named in network#t-limit, network#t-openq and network#t-stories): the site forbids automatic access.
- teamblind.com (named in network#t-stories): its robots.txt does not allow this kind of reader. One file was loaded in the same step as the robots.txt. It was deleted unread.
- Code blocks and sample outputs that the extract leaves out: the curl command in network#t-open, the list after "Check in this order:" in network#t-up, the query for CloudWatch Logs Insights in network#t-flow, the samples for dig, ss and traceroute, and the picture after "Ways out, from small to big:" in network#t-overlap.
- The AWS commands and the commands that exist only on Linux were compared with their manuals, but not run. There is no account, and this machine is a Mac. Every option, filter name and field name of the AWS commands was looked up in the reference by a script. Run here: curl, nc, openssl, dig and nslookup (against a small DNS server on this machine), and Python for the address math.
- Sentences about the reader's own experience were not checked.
